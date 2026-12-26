(()=>{var Mp=0,af=1,Sp=2;var ks=1,bp=2,Ca=3,us=0,zn=1,ai=2,Ns=0,Ia=1,of=2,lf=3,cf=4,Ep=5;var Us=100,Tp=101,Ap=102,wp=103,Rp=104,Cp=200,Ip=201,Pp=202,Lp=203,hf=204,uf=205,Dp=206,kp=207,Np=208,Up=209,Fp=210,zp=211,Op=212,Bp=213,Gp=214,uc=0,fc=1,dc=2,pa=3,pc=4,mc=5,gc=6,xc=7,Yc=0,Hp=1,Vp=2,pr=0,ff=1,df=2,pf=3,Vo=4,mf=5,gf=6,xf=7;var yf=300,Fs=301,Pa=302,qc=303,Zc=304,ma=1e3,ar=1001,yc=1002,Xn=1003,Wp=1004;var Wo=1005;var ii=1006,Kc=1007;var Gr=1008;var ui=1009,_f=1010,vf=1011,La=1012,Jc=1013,Vi=1014,Di=1015,Wi=1016,$c=1017,jc=1018,zs=1020,Mf=35902,Sf=35899,bf=1021,Ef=1022,Xi=1023,Ur=1026,Hr=1027,Qc=1028,th=1029,fs=1030,eh=1031;var nh=1033,Xo=33776,Yo=33777,qo=33778,Zo=33779,ih=35840,rh=35841,sh=35842,ah=35843,oh=36196,lh=37492,ch=37496,hh=37488,uh=37489,Ko=37490,fh=37491,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,yh=37813,_h=37814,vh=37815,Mh=37816,Sh=37817,bh=37818,Eh=37819,Th=37820,Ah=37821,wh=36492,Rh=36494,Ch=36495,Ih=36283,Ph=36284,Jo=36285,Lh=36286;var fo=2300,_c=2301,cc=2302,Xu=2303,Yu=2400,qu=2401,Zu=2402;var Xp=3200;var $o=0,Yp=1,Vr="",Zn="srgb",po="srgb-linear",mo="linear",tn="srgb";var hc=7680;var qp=519,Zp=512,Kp=513,Jp=514,Tf=515,$p=516,jp=517,Af=518,wf=519,Rf=35044;var Cf="300 es",Pi=2e3,ga=2001;function ug(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qp(){let n=go("canvas");return n.style.display="block",n}var Fd={},xa=null;function xo(...n){let t="THREE."+n.shift();xa?xa("log",t,...n):console.log(t,...n)}function t0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Me(...n){n=t0(n);let t="THREE."+n.shift();if(xa)xa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ve(...n){n=t0(n);let t="THREE."+n.shift();if(xa)xa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function co(...n){let t=n.join(" ");t in Fd||(Fd[t]=!0,Me(...n))}function e0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var n0={[uc]:uc,[dc]:gc,[pc]:pc,[pa]:mc,[fc]:fc,[gc]:dc,[xc]:xc,[mc]:pa},or=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _u=Math.PI/180,vc=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toLowerCase()}function Ge(n,t,e){return Math.max(t,Math.min(e,n))}function dg(n,t){return(n%t+t)%t}function vu(n,t,e){return(1-e)*n+e*t}function i0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function r0(n,t){if(t.constructor===Float32Array)return n;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function s0(n,t){if(t.constructor===Float32Array)return n;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Nf=class Nf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nf.prototype.isVector2=!0;var St=Nf,Li=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],f=s[a+0],u=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==f||c!==u||h!==p){let g=l*f+c*u+h*p+d*y;g<0&&(f=-f,u=-u,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),A=Math.sin(M);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A,l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],f=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),f=l(i/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uf=class Uf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),h=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mu.copy(this).projectOnVector(t),this.sub(Mu)}reflect(t){return this.sub(Mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uf.prototype.isVector3=!0;var Y=Uf,Mu=new Y,zd=new Li,Ff=class Ff{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],y=r[0],g=r[3],m=r[6],M=r[1],A=r[4],b=r[7],I=r[2],v=r[5],x=r[8];return s[0]=a*y+o*M+l*I,s[3]=a*g+o*A+l*v,s[6]=a*m+o*b+l*x,s[1]=c*y+h*M+d*I,s[4]=c*g+h*A+d*v,s[7]=c*m+h*b+d*x,s[2]=f*y+u*M+p*I,s[5]=f*g+u*A+p*v,s[8]=f*m+u*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*s,u=c*s-a*l,p=e*d+i*f+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(r*c-h*i)*y,t[2]=(o*i-r*a)*y,t[3]=f*y,t[4]=(h*e-r*l)*y,t[5]=(r*s-o*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Su.makeScale(t,e)),this}rotate(t){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Su.makeRotation(-t)),this}translate(t,e){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Su.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ff.prototype.isMatrix3=!0;var we=Ff,Su=new we,Od=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pg(){let n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===tn&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tn&&(r.r=da(r.r),r.g=da(r.g),r.b=da(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vr?mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:t,whitePoint:i,transfer:mo,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:t,whitePoint:i,transfer:tn,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),n}var We=pg();function Nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,Mc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ks===void 0&&(Ks=go("canvas")),Ks.width=t.width,Ks.height=t.height;let r=Ks.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=go("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Nr(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Nr(e[i]/255)*255):e[i]=Nr(e[i]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mg=0,ya=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(bu(r[a].image)):s.push(bu(r[a]))}else s=bu(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function bu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var gg=0,Eu=new Y,ri=class n extends or{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ar,r=ar,s=ii,a=Gr,o=Xi,l=ui,c=n.DEFAULT_ANISOTROPY,h=Vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ds(),this.name="",this.source=new ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eu).x}get height(){return this.source.getSize(Eu).y}get depth(){return this.source.getSize(Eu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ma:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ma:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=yf;ri.DEFAULT_ANISOTROPY=1;var zf=class zf{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(u+1)/2,I=(m+1)/2,v=(h+f)/4,x=(d+y)/4,E=(p+g)/4;return A>b&&A>I?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=v/i,s=x/i):b>I?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=v/r,s=E/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=x/s,r=E/s),this.set(i,r,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-y)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this.w=Ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this.w=Ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zf.prototype.isVector4=!0;var yn=zf,Sc=class extends or{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new yn(0,0,t,e),this.scissorTest=!1,this.viewport=new yn(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ri({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ya(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Sc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yo=class extends ri{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends ri{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xc=class Xc{constructor(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g)}set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/Js.setFromMatrixColumn(t,0).length(),s=1/Js.setFromMatrixColumn(t,1).length(),a=1/Js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f+y*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xg,t,yg)}lookAt(t,e,i){let r=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),$r.crossVectors(i,_i),$r.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),$r.crossVectors(i,_i)),$r.normalize(),Nl.crossVectors(_i,$r),r[0]=$r.x,r[4]=Nl.x,r[8]=_i.x,r[1]=$r.y,r[5]=Nl.y,r[9]=_i.y,r[2]=$r.z,r[6]=Nl.z,r[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],y=i[6],g=i[10],m=i[14],M=i[3],A=i[7],b=i[11],I=i[15],v=r[0],x=r[4],E=r[8],O=r[12],D=r[1],C=r[5],U=r[9],z=r[13],L=r[2],H=r[6],W=r[10],F=r[14],K=r[3],j=r[7],at=r[11],lt=r[15];return s[0]=a*v+o*D+l*L+c*K,s[4]=a*x+o*C+l*H+c*j,s[8]=a*E+o*U+l*W+c*at,s[12]=a*O+o*z+l*F+c*lt,s[1]=h*v+d*D+f*L+u*K,s[5]=h*x+d*C+f*H+u*j,s[9]=h*E+d*U+f*W+u*at,s[13]=h*O+d*z+f*F+u*lt,s[2]=p*v+y*D+g*L+m*K,s[6]=p*x+y*C+g*H+m*j,s[10]=p*E+y*U+g*W+m*at,s[14]=p*O+y*z+g*F+m*lt,s[3]=M*v+A*D+b*L+I*K,s[7]=M*x+A*C+b*H+I*j,s[11]=M*E+A*U+b*W+I*at,s[15]=M*O+A*z+b*F+I*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],y=t[7],g=t[11],m=t[15],M=l*u-c*f,A=o*u-c*d,b=o*f-l*d,I=a*u-c*h,v=a*f-l*h,x=a*d-o*h;return e*(y*M-g*A+m*b)-i*(p*M-g*I+m*v)+r*(p*A-y*I+m*x)-s*(p*b-y*v+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],y=t[13],g=t[14],m=t[15],M=e*o-i*a,A=e*l-r*a,b=e*c-s*a,I=i*l-r*o,v=i*c-s*o,x=r*c-s*l,E=h*y-d*p,O=h*g-f*p,D=h*m-u*p,C=d*g-f*y,U=d*m-u*y,z=f*m-u*g,L=M*z-A*U+b*C+I*D-v*O+x*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/L;return t[0]=(o*z-l*U+c*C)*H,t[1]=(r*U-i*z-s*C)*H,t[2]=(y*x-g*v+m*I)*H,t[3]=(f*v-d*x-u*I)*H,t[4]=(l*D-a*z-c*O)*H,t[5]=(e*z-r*D+s*O)*H,t[6]=(g*b-p*x-m*A)*H,t[7]=(h*x-f*b+u*A)*H,t[8]=(a*U-o*D+c*E)*H,t[9]=(i*D-e*U-s*E)*H,t[10]=(p*v-y*b+m*M)*H,t[11]=(d*b-h*v-u*M)*H,t[12]=(o*O-a*C-l*E)*H,t[13]=(e*C-i*O+r*E)*H,t[14]=(y*A-p*I-g*M)*H,t[15]=(h*I-d*A+f*M)*H,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,f=s*c,u=s*h,p=s*d,y=a*h,g=a*d,m=o*d,M=l*c,A=l*h,b=l*d,I=i.x,v=i.y,x=i.z;return r[0]=(1-(y+m))*I,r[1]=(u+b)*I,r[2]=(p-A)*I,r[3]=0,r[4]=(u-b)*v,r[5]=(1-(f+m))*v,r[6]=(g+M)*v,r[7]=0,r[8]=(p+A)*x,r[9]=(g-M)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Js.set(r[0],r[1],r[2]).length(),o=Js.set(r[4],r[5],r[6]).length(),l=Js.set(r[8],r[9],r[10]).length();s<0&&(a=-a),zi.copy(this);let c=1/a,h=1/o,d=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=d,zi.elements[9]*=d,zi.elements[10]*=d,e.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=Pi,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),u=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===Pi)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===ga)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=Pi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),u=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===Pi)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===ga)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xc.prototype.isMatrix4=!0;var Ze=Xc,Js=new Y,zi=new Ze,xg=new Y(0,0,0),yg=new Y(1,1,1),$r=new Y,Nl=new Y,_i=new Y,Gd=new Ze,Hd=new Li,lr=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_g=0,Vd=new Y,$s=new Li,Rr=new Ze,Ul=new Y,Qa=new Y,vg=new Y,Mg=new Li,Wd=new Y(1,0,0),Xd=new Y(0,1,0),Yd=new Y(0,0,1),qd={type:"added"},Sg={type:"removed"},js={type:"childadded",child:null},Tu={type:"childremoved",child:null},pn=class n extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new lr,i=new Li,r=new Y(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ze},normalMatrix:{value:new we}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Wd,t)}rotateY(t){return this.rotateOnAxis(Xd,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return Vd.copy(t).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wd,t)}translateY(t){return this.translateOnAxis(Xd,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ul.copy(t):Ul.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(Qa,Ul,this.up):Rr.lookAt(Ul,Qa,this.up),this.quaternion.setFromRotationMatrix(Rr),r&&(Rr.extractRotation(r.matrixWorld),$s.setFromRotationMatrix(Rr),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qd),js.child=t,this.dispatchEvent(js),js.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sg),Tu.child=t,this.dispatchEvent(Tu),Tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qd),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,Mg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new Y(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},a0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Au(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=We.workingColorSpace){return this.r=t,this.g=e,this.b=i,We.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=We.workingColorSpace){if(t=dg(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Au(a,s,t+1/3),this.g=Au(a,s,t),this.b=Au(a,s,t-1/3)}return We.colorSpaceToWorking(this,r),this}setStyle(t,e=Zn){function i(s){s!==void 0&&parseFloat(s)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let i=a0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}copyLinearToSRGB(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return We.workingToColorSpace(Qn.copy(this),t),Math.round(Ge(Qn.r*255,0,255))*65536+Math.round(Ge(Qn.g*255,0,255))*256+Math.round(Ge(Qn.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.workingToColorSpace(Qn.copy(this),e);let i=Qn.r,r=Qn.g,s=Qn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=We.workingColorSpace){return We.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=Zn){We.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,i=Qn.g,r=Qn.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(jr),this.setHSL(jr.h+t,jr.s+e,jr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(jr),t.getHSL(Fl);let i=vu(jr.h,Fl.h,e),r=vu(jr.s,Fl.s,e),s=vu(jr.l,Fl.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new ee;ee.NAMES=a0;var ns=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new Y,Cr=new Y,wu=new Y,Ir=new Y,Qs=new Y,ta=new Y,Zd=new Y,Ru=new Y,Cu=new Y,Iu=new Y,Pu=new yn,Lu=new yn,Du=new yn,Dr=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Oi.subVectors(t,e),r.cross(Oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Oi.subVectors(r,e),Cr.subVectors(i,e),wu.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(Cr),l=Oi.dot(wu),c=Cr.dot(Cr),h=Cr.dot(wu),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-u-p,p,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Ir)===null?!1:Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ir.x),l.addScaledVector(a,Ir.y),l.addScaledVector(o,Ir.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Pu.setScalar(0),Lu.setScalar(0),Du.setScalar(0),Pu.fromBufferAttribute(t,e),Lu.fromBufferAttribute(t,i),Du.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Pu,s.x),a.addScaledVector(Lu,s.y),a.addScaledVector(Du,s.z),a}static isFrontFacing(t,e,i,r){return Oi.subVectors(i,e),Cr.subVectors(t,e),Oi.cross(Cr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),Cr.subVectors(this.a,this.b),Oi.cross(Cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;Qs.subVectors(r,i),ta.subVectors(s,i),Ru.subVectors(t,i);let l=Qs.dot(Ru),c=ta.dot(Ru);if(l<=0&&c<=0)return e.copy(i);Cu.subVectors(t,r);let h=Qs.dot(Cu),d=ta.dot(Cu);if(h>=0&&d<=h)return e.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Qs,a);Iu.subVectors(t,s);let u=Qs.dot(Iu),p=ta.dot(Iu);if(p>=0&&u<=p)return e.copy(s);let y=u*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ta,o);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return Zd.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(Zd,o);let m=1/(g+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(Qs,a).addScaledVector(ta,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bi):Bi.fromBufferAttribute(s,a),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(t.matrixWorld),this.union(zl)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(to),Ol.subVectors(this.max,to),ea.subVectors(t.a,to),na.subVectors(t.b,to),ia.subVectors(t.c,to),Qr.subVectors(na,ea),ts.subVectors(ia,na),Ts.subVectors(ea,ia);let e=[0,-Qr.z,Qr.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,Qr.z,0,-Qr.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-Qr.y,Qr.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!ku(e,ea,na,ia,Ol)||(e=[1,0,0,0,1,0,0,0,1],!ku(e,ea,na,ia,Ol))?!1:(Bl.crossVectors(Qr,ts),e=[Bl.x,Bl.y,Bl.z],ku(e,ea,na,ia,Ol))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pr=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Bi=new Y,zl=new hi,ea=new Y,na=new Y,ia=new Y,Qr=new Y,ts=new Y,Ts=new Y,to=new Y,Ol=new Y,Bl=new Y,As=new Y;function ku(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){As.fromArray(n,s);let o=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ln=new Y,Gl=new St,Eg=0,Tn=class extends or{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gl.fromBufferAttribute(this,e),Gl.applyMatrix3(t),this.setXY(e,Gl.x,Gl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):r0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):s0(t,this.array)}};var _o=class extends Tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vo=class extends Tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ce=class extends Tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tg=new hi,eo=new Y,Nu=new Y,Fr=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tg.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(eo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(Nu)),this.expandByPoint(eo.copy(t.center).sub(Nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ag=0,Ii=new Ze,Uu=new pn,ra=new Y,vi=new hi,no=new hi,Wn=new Y,hn=class n extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ug(t)?vo:_o)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new we().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return Uu.lookAt(t),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];no.setFromBufferAttribute(o),this.morphTargetsRelative?(Wn.addVectors(vi.min,no.min),vi.expandByPoint(Wn),Wn.addVectors(vi.max,no.max),vi.expandByPoint(Wn)):(vi.expandByPoint(no.min),vi.expandByPoint(no.max))}vi.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)Wn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Wn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wn.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(t,c),Wn.add(ra)),r=Math.max(r,i.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new Y,l[O]=new Y;let h=new Y,d=new Y,f=new Y,u=new St,p=new St,y=new St,g=new Y,m=new Y;function M(O,D,C){c[O]=c[D]=c[C]=1,h.fromBufferAttribute(i,O),d.fromBufferAttribute(i,D),f.fromBufferAttribute(i,C),u.fromBufferAttribute(s,O),p.fromBufferAttribute(s,D),y.fromBufferAttribute(s,C),d.sub(h),f.sub(h),p.sub(u),y.sub(u);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(U),o[O].add(g),o[D].add(g),o[C].add(g),l[O].add(m),l[D].add(m),l[C].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,D=A.length;O<D;++O){let C=A[O],U=C.start,z=C.count;for(let L=U,H=U+z;L<H;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new Y,I=new Y,v=new Y,x=new Y;function E(O){v.fromBufferAttribute(r,O),x.copy(v);let D=o[O];b.copy(D),b.sub(v.multiplyScalar(v.dot(D))).normalize(),I.crossVectors(x,D);let U=I.dot(l[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,U)}for(let O=0,D=i.count;O<D;++O)c[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let r=new Y,s=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,d=new Y;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Wn.fromBufferAttribute(t,e),Wn.normalize(),t.setXYZ(e,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new Tn(f,h,d)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rf,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Kd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ds()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ni=new Y,Ma=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Dh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):r0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):s0(t,this.data.array)}},Fu=new Y,wg=new Y,Rg=new we,Gi=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Fu.subVectors(i,e).cross(wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Fu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rg.getNormalMatrix(t),r=this.coplanarPoint(Fu).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cg=0,Hi=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Ia,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hf,this.blendDst=uf,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},is=class extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sa,io=new Y,aa=new Y,oa=new Y,la=new St,ro=new St,o0=new Ze,Hl=new Y,so=new Y,Vl=new Y,Jd=new St,zu=new St,$d=new St,Cs=class extends pn{constructor(t=new is){if(super(),this.isSprite=!0,this.type="Sprite",sa===void 0){sa=new hn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Mo(e,5);sa.setIndex([0,1,2,0,2,3]),sa.setAttribute("position",new Ma(i,3,0,!1)),sa.setAttribute("uv",new Ma(i,2,3,!1))}this.geometry=sa,this.material=t,this.center=new St(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),aa.setFromMatrixScale(this.matrixWorld),o0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),oa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&aa.multiplyScalar(-oa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Wl(Hl.set(-.5,-.5,0),oa,a,aa,r,s),Wl(so.set(.5,-.5,0),oa,a,aa,r,s),Wl(Vl.set(.5,.5,0),oa,a,aa,r,s),Jd.set(0,0),zu.set(1,0),$d.set(1,1);let o=t.ray.intersectTriangle(Hl,so,Vl,!1,io);if(o===null&&(Wl(so.set(-.5,.5,0),oa,a,aa,r,s),zu.set(0,1),o=t.ray.intersectTriangle(Hl,Vl,so,!1,io),o===null))return;let l=t.ray.origin.distanceTo(io);l<t.near||l>t.far||e.push({distance:l,point:io.clone(),uv:Dr.getInterpolation(io,Hl,so,Vl,Jd,zu,$d,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Wl(n,t,e,i,r,s){la.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(ro.x=s*la.x-r*la.y,ro.y=r*la.x+s*la.y):ro.copy(la),n.copy(t),n.x+=ro.x,n.y+=ro.y,n.applyMatrix4(o0)}var Lr=new Y,Ou=new Y,Xl=new Y,Yl=new Y,Sa=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Lr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Lr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Lr.copy(this.origin).addScaledVector(this.direction,e),Lr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Ou.copy(t).add(e).multiplyScalar(.5),Xl.copy(e).sub(t).normalize(),Yl.copy(this.origin).sub(Ou);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Xl),o=Yl.dot(this.direction),l=-Yl.dot(Xl),c=Yl.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=s*h,d>=0)if(f>=-p)if(f<=p){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ou).addScaledVector(Xl,f),u}intersectSphere(t,e){if(t.radius<0)return null;Lr.subVectors(t.center,this.origin);let i=Lr.dot(this.direction),r=Lr.dot(Lr)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Lr)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,M=i.y-a.y,A=i.z-a.z,b=Math.abs(l),I=Math.abs(c),v=Math.abs(h),x,E,O,D,C,U,z,L,H,W,F,K;if(b>=I&&b>=v?(O=l,U=d,H=p,K=m,l>=0?(x=c,E=h,D=f,C=u,z=y,L=g,W=M,F=A):(x=h,E=c,D=u,C=f,z=g,L=y,W=A,F=M)):I>=v?(O=c,U=f,H=y,K=M,c>=0?(x=h,E=l,D=u,C=d,z=g,L=p,W=A,F=m):(x=l,E=h,D=d,C=u,z=p,L=g,W=m,F=A)):(O=h,U=u,H=g,K=A,h>=0?(x=l,E=c,D=d,C=f,z=p,L=y,W=m,F=M):(x=c,E=l,D=f,C=d,z=y,L=p,W=M,F=m)),O===0)return null;let j=x/O,at=E/O,lt=1/O,Wt=D-j*U,Kt=C-at*U,st=z-j*H,dt=L-at*H,Mt=W-j*K,Lt=F-at*K,yt=Mt*dt-Lt*st,it=Wt*Lt-Kt*Mt,De=st*Kt-dt*Wt;if(r){if(yt<0||it<0||De<0)return null}else if((yt<0||it<0||De<0)&&(yt>0||it>0||De>0))return null;let oe=yt+it+De;if(oe===0)return null;let _e=lt*(yt*U+it*H+De*K);return(oe>0?_e<0:_e>0)?null:this.at(_e/oe,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new Ze,ws=new Sa,ql=new Fr,Qd=new Y,Zl=new Y,Kl=new Y,Jl=new Y,Bu=new Y,$l=new Y,tp=new Y,jl=new Y,de=class extends pn{constructor(t=new hn,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){$l.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Bu.fromBufferAttribute(d,t),a?$l.addScaledVector(Bu,h):$l.addScaledVector(Bu.sub(e),h))}e.add($l)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ws.copy(t.ray).recast(t.near),!(ql.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ql,Qd)===null||ws.origin.distanceToSquared(Qd)>(t.far-t.near)**2))&&(jd.copy(s).invert(),ws.copy(t.ray).applyMatrix4(jd),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],M=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let b=M,I=A;b<I;b+=3){let v=o.getX(b),x=o.getX(b+1),E=o.getX(b+2);r=Ql(this,m,t,i,c,h,d,v,x,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let M=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);r=Ql(this,a,t,i,c,h,d,M,A,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],M=Math.max(g.start,u.start),A=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let b=M,I=A;b<I;b+=3){let v=b,x=b+1,E=b+2;r=Ql(this,m,t,i,c,h,d,v,x,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let M=g,A=g+1,b=g+2;r=Ql(this,a,t,i,c,h,d,M,A,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Ig(n,t,e,i,r,s,a,o){let l;if(t.side===zn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===us,o),l===null)return null;jl.copy(o),jl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(jl);return c<e.near||c>e.far?null:{distance:c,point:jl.clone(),object:n}}function Ql(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,Zl),n.getVertexPosition(l,Kl),n.getVertexPosition(c,Jl);let h=Ig(n,t,e,i,Zl,Kl,Jl,tp);if(h){let d=new Y;Dr.getBarycoord(tp,Zl,Kl,Jl,d),r&&(h.uv=Dr.getInterpolatedAttribute(r,o,l,c,d,new St)),s&&(h.uv1=Dr.getInterpolatedAttribute(s,o,l,c,d,new St)),a&&(h.normal=Dr.getInterpolatedAttribute(a,o,l,c,d,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Y,materialIndex:0};Dr.getNormal(Zl,Kl,Jl,f.normal),h.face=f,h.barycoord=d}return h}var So=class extends ri{constructor(t=null,e=1,i=1,r,s,a,o,l,c=Xn,h=Xn,d,f){super(null,a,o,l,c,h,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ba=class extends Tn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ca=new Ze,ep=new Ze,tc=[],np=new hi,Pg=new Ze,ao=new de,oo=new Fr,Si=class extends de{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ca),np.copy(t.boundingBox).applyMatrix4(ca),this.boundingBox.union(np)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ca),oo.copy(t.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),t.ray.intersectsSphere(oo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ca),ep.multiplyMatrices(i,ca),ao.matrixWorld=ep,ao.raycast(t,tc);for(let a=0,o=tc.length;a<o;a++){let l=tc[a];l.instanceId=s,l.object=this,e.push(l)}tc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(r*this.count),r,this.count,Qc,Di));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new Fr,Lg=new St(.5,.5),ec=new Y,rs=class{constructor(t=new Gi,e=new Gi,i=new Gi,r=new Gi,s=new Gi,a=new Gi){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],y=s[9],g=s[10],m=s[11],M=s[12],A=s[13],b=s[14],I=s[15];if(r[0].setComponents(c-a,u-h,m-p,I-M).normalize(),r[1].setComponents(c+a,u+h,m+p,I+M).normalize(),r[2].setComponents(c+o,u+d,m+y,I+A).normalize(),r[3].setComponents(c-o,u-d,m-y,I-A).normalize(),i)r[4].setComponents(l,f,g,b).normalize(),r[5].setComponents(c-l,u-f,m-g,I-b).normalize();else if(r[4].setComponents(c-l,u-f,m-g,I-b).normalize(),e===Pi)r[5].setComponents(c+l,u+f,m+g,I+b).normalize();else if(e===ga)r[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=Lg.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(ec.x=r.normal.x>0?t.max.x:t.min.x,ec.y=r.normal.y>0?t.max.y:t.min.y,ec.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ip=new Ze,Ec=class n{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];ip.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new rs),i[r].setFromProjectionMatrix(ip,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new rs),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ea=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rp=new Ze,Ku=new Sa,nc=new Fr,ic=new Y,bo=class extends pn{constructor(t=new hn,e=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),nc.radius+=s,t.ray.intersectsSphere(nc)===!1)return;rp.copy(r).invert(),Ku.copy(t.ray).applyMatrix4(rp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,y=u;p<y;p++){let g=c.getX(p);ic.fromBufferAttribute(d,g),sp(ic,g,l,r,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,y=u;p<y;p++)ic.fromBufferAttribute(d,p),sp(ic,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function sp(n,t,e,i,r,s,a){let o=Ku.distanceSqToPoint(n);if(o<e){let l=new Y;Ku.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Eo=class extends ri{constructor(t=[],e=Fs,i,r,s,a,o,l,c,h){super(t,e,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Is=class extends ri{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zr=class extends ri{constructor(t,e,i=Vi,r,s,a,o=Xn,l=Xn,c,h=Ur,d=1){if(h!==Ur&&h!==Hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ya(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},To=class extends zr{constructor(t,e=Vi,i=Fs,r,s,a=Xn,o=Xn,l,c=Ur){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ao=class extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fn=class n extends hn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function p(y,g,m,M,A,b,I,v,x,E,O){let D=b/x,C=I/E,U=b/2,z=I/2,L=v/2,H=x+1,W=E+1,F=0,K=0,j=new Y;for(let at=0;at<W;at++){let lt=at*C-z;for(let Wt=0;Wt<H;Wt++){let Kt=Wt*D-U;j[y]=Kt*M,j[g]=lt*A,j[m]=L,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[m]=v>0?1:-1,h.push(j.x,j.y,j.z),d.push(Wt/x),d.push(1-at/E),F+=1}}for(let at=0;at<E;at++)for(let lt=0;lt<x;lt++){let Wt=f+lt+H*at,Kt=f+lt+H*(at+1),st=f+(lt+1)+H*(at+1),dt=f+(lt+1)+H*at;l.push(Wt,Kt,dt),l.push(Kt,st,dt),K+=6}o.addGroup(u,K,O),u+=K,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hr=class n extends hn{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=i*2+s,y=r+1,g=new Y,m=new Y;for(let M=0;M<=p;M++){let A=0,b=0,I=0,v=0;if(M<=i){let O=M/i,D=O*Math.PI/2;b=-h-t*Math.cos(D),I=t*Math.sin(D),v=-t*Math.cos(D),A=O*d}else if(M<=i+s){let O=(M-i)/s;b=-h+O*e,I=t,v=0,A=d+O*f}else{let O=(M-i-s)/i,D=O*Math.PI/2;b=h+t*Math.sin(D),I=t*Math.cos(D),v=t*Math.sin(D),A=d+f+O*d}let x=Math.max(0,Math.min(1,A/u)),E=0;M===0?E=.5/r:M===p&&(E=-.5/r);for(let O=0;O<=r;O++){let D=O/r,C=D*Math.PI*2,U=Math.sin(C),z=Math.cos(C);m.x=-I*z,m.y=b,m.z=I*U,o.push(m.x,m.y,m.z),g.set(-I*z,v,I*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(D+E,x)}if(M>0){let O=(M-1)*y;for(let D=0;D<r;D++){let C=O+D,U=O+D+1,z=M*y+D,L=M*y+D+1;a.push(C,U,z),a.push(U,L,z)}}}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ss=class n extends hn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new Y,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*r;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class n extends hn{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],f=[],u=[],p=0,y=[],g=i/2,m=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(u,2));function M(){let b=new Y,I=new Y,v=0,x=(e-t)/i;for(let E=0;E<=s;E++){let O=[],D=E/s,C=D*(e-t)+t;for(let U=0;U<=r;U++){let z=U/r,L=z*l+o,H=Math.sin(L),W=Math.cos(L);I.x=C*H,I.y=-D*i+g,I.z=C*W,d.push(I.x,I.y,I.z),b.set(H,x,W).normalize(),f.push(b.x,b.y,b.z),u.push(z,1-D),O.push(p++)}y.push(O)}for(let E=0;E<r;E++)for(let O=0;O<s;O++){let D=y[O][E],C=y[O+1][E],U=y[O+1][E+1],z=y[O][E+1];(t>0||O!==0)&&(h.push(D,C,z),v+=3),(e>0||O!==s-1)&&(h.push(C,U,z),v+=3)}c.addGroup(m,v,0),m+=v}function A(b){let I=p,v=new St,x=new Y,E=0,O=b===!0?t:e,D=b===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,g*D,0),f.push(0,D,0),u.push(.5,.5),p++;let C=p;for(let U=0;U<=r;U++){let L=U/r*l+o,H=Math.cos(L),W=Math.sin(L);x.x=O*W,x.y=g*D,x.z=O*H,d.push(x.x,x.y,x.z),f.push(0,D,0),v.x=H*.5+.5,v.y=W*.5*D+.5,u.push(v.x,v.y),p++}for(let U=0;U<r;U++){let z=I+U,L=C+U;b===!0?h.push(L,L+1,z):h.push(L+1,L,z),E+=3}c.addGroup(m,E,b===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},on=class n extends bn{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wo=class n extends hn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new Y,b=new Y,I=new Y;for(let v=0;v<e.length;v+=3)u(e[v+0],A),u(e[v+1],b),u(e[v+2],I),l(A,b,I,M)}function l(M,A,b,I){let v=I+1,x=[];for(let E=0;E<=v;E++){x[E]=[];let O=M.clone().lerp(b,E/v),D=A.clone().lerp(b,E/v),C=v-E;for(let U=0;U<=C;U++)U===0&&E===v?x[E][U]=O:x[E][U]=O.clone().lerp(D,U/C)}for(let E=0;E<v;E++)for(let O=0;O<2*(v-E)-1;O++){let D=Math.floor(O/2);O%2===0?(f(x[E][D+1]),f(x[E+1][D]),f(x[E][D])):(f(x[E][D+1]),f(x[E+1][D+1]),f(x[E+1][D]))}}function c(M){let A=new Y;for(let b=0;b<s.length;b+=3)A.x=s[b+0],A.y=s[b+1],A.z=s[b+2],A.normalize().multiplyScalar(M),s[b+0]=A.x,s[b+1]=A.y,s[b+2]=A.z}function h(){let M=new Y;for(let A=0;A<s.length;A+=3){M.x=s[A+0],M.y=s[A+1],M.z=s[A+2];let b=g(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;a.push(b,1-I)}p(),d()}function d(){for(let M=0;M<a.length;M+=6){let A=a[M+0],b=a[M+2],I=a[M+4],v=Math.max(A,b,I),x=Math.min(A,b,I);v>.9&&x<.1&&(A<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),I<.2&&(a[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function u(M,A){let b=M*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function p(){let M=new Y,A=new Y,b=new Y,I=new Y,v=new St,x=new St,E=new St;for(let O=0,D=0;O<s.length;O+=9,D+=6){M.set(s[O+0],s[O+1],s[O+2]),A.set(s[O+3],s[O+4],s[O+5]),b.set(s[O+6],s[O+7],s[O+8]),v.set(a[D+0],a[D+1]),x.set(a[D+2],a[D+3]),E.set(a[D+4],a[D+5]),I.copy(M).add(A).add(b).divideScalar(3);let C=g(I);y(v,D+0,M,C),y(x,D+2,A,C),y(E,D+4,b,C)}}function y(M,A,b,I){I<0&&M.x===1&&(a[A]=M.x-1),b.x===0&&b.z===0&&(a[A]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ur=class n extends wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,u=(a-h)/f;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new St:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new Y,r=[],s=[],a=[],o=new Y,l=new Ze;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new Y)}s[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ge(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Ge(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ta=class extends bi{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends Ta{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,r(a,o,f,u)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var ap=new Y,op=new Y,Gu=new If,Hu=new If,Vu=new If,Ac=class extends bi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new Y){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(op.subVectors(r[0],r[1]).add(r[0]),c=op);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(ap.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ap),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Gu.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,y,g),Hu.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,y,g),Vu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Gu.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Hu.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Vu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Gu.calc(l),Hu.calc(l),Vu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Y().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lp(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function Dg(n,t){let e=1-n;return e*e*t}function kg(n,t){return 2*(1-n)*n*t}function Ng(n,t){return n*n*t}function ho(n,t,e,i){return Dg(n,t)+kg(n,e)+Ng(n,i)}function Ug(n,t){let e=1-n;return e*e*e*t}function Fg(n,t){let e=1-n;return 3*e*e*n*t}function zg(n,t){return 3*(1-n)*n*n*t}function Og(n,t){return n*n*n*t}function uo(n,t,e,i,r){return Ug(n,t)+Fg(n,e)+zg(n,i)+Og(n,r)}var Ro=class extends bi{constructor(t=new St,e=new St,i=new St,r=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new St){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(uo(t,r.x,s.x,a.x,o.x),uo(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wc=class extends bi{constructor(t=new Y,e=new Y,i=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Y){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(uo(t,r.x,s.x,a.x,o.x),uo(t,r.y,s.y,a.y,o.y),uo(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends bi{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends bi{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends bi{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ho(t,r.x,s.x,a.x),ho(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends bi{constructor(t=new Y,e=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Y){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ho(t,r.x,s.x,a.x),ho(t,r.y,s.y,a.y),ho(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(lp(o,l.x,c.x,h.x,d.x),lp(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new St().fromArray(r))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Ac,CubicBezierCurve:Ro,CubicBezierCurve3:wc,EllipseCurve:Ta,LineCurve:Co,LineCurve3:Rc,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Cc,SplineCurve:Po}),Ic=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Ju[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Lo=class extends Ic{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Co(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Io(this.currentPoint.clone(),new St(t,e),new St(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){let o=new Ro(this.currentPoint.clone(),new St(t,e),new St(i,r),new St(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Po(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){let c=new Ta(t,e,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Or=class extends Lo{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Lo().fromJSON(r))}return this}};function Bg(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=l0(n,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Xg(n,t,s,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<r;f+=e){let u=n[f],p=n[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Do(s,a,e,o,l,c,0),a}function l0(n,t,e,i,r){let s;if(r===nx(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=cp(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=cp(a/i|0,n[a],n[a+1],s);return s&&Aa(s,s.next)&&(No(s),s=s.next),s}function Ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Aa(e,e.next)||Sn(e.prev,e,e.next)===0)){if(No(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Do(n,t,e,i,r,s,a){if(!n)return;!a&&s&&Jg(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Hg(n,i,r,s):Gg(n)){t.push(l.i,n.i,c.i),No(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Vg(Ps(n),t),Do(n,t,e,i,r,s,2)):a===2&&Wg(n,t,e,i,r,s):Do(Ps(n),t,e,i,r,s,1);break}}}function Gg(n){let t=n.prev,e=n,i=n.next;if(Sn(t,e,i)>=0)return!1;let r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),u=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&lo(r,o,s,l,a,c,p.x,p.y)&&Sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hg(n,t,e,i){let r=n.prev,s=n,a=n.next;if(Sn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),y=Math.max(o,l,c),g=Math.max(h,d,f),m=$u(u,p,t,e,i),M=$u(y,g,t,e,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=m&&b&&b.z<=M;){if(A.x>=u&&A.x<=y&&A.y>=p&&A.y<=g&&A!==r&&A!==a&&lo(o,h,l,d,c,f,A.x,A.y)&&Sn(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=u&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&lo(o,h,l,d,c,f,b.x,b.y)&&Sn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=m;){if(A.x>=u&&A.x<=y&&A.y>=p&&A.y<=g&&A!==r&&A!==a&&lo(o,h,l,d,c,f,A.x,A.y)&&Sn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=M;){if(b.x>=u&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&lo(o,h,l,d,c,f,b.x,b.y)&&Sn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Vg(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Aa(i,r)&&h0(i,e,e.next,r)&&ko(i,r)&&ko(r,i)&&(t.push(i.i,e.i,r.i),No(e),No(e.next),e=n=r),e=e.next}while(e!==n);return Ps(e)}function Wg(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qg(a,o)){let l=u0(a,o);a=Ps(a,a.next),l=Ps(l,l.next),Do(a,t,e,i,r,s,0),Do(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Xg(n,t,e,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=l0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(jg(c))}r.sort(Yg);for(let s=0;s<r.length;s++)e=qg(r[s],e);return e}function Yg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function qg(n,t){let e=Zg(n,t);if(!e)return t;let i=u0(e,n);return Ps(i,i.next),Ps(e,e.next)}function Zg(n,t){let e=t,i=n.x,r=n.y,s=-1/0,a;if(Aa(n,e))return e;do{if(Aa(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&c0(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let d=Math.abs(r-e.y)/(i-e.x);ko(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Kg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Kg(n,t){return Sn(n.prev,n,t.prev)<0&&Sn(t.next,n,n.next)<0}function Jg(n,t,e,i){let r=n;do r.z===0&&(r.z=$u(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,$g(r)}function $g(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,e*=2}while(t>1);return n}function $u(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function c0(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function lo(n,t,e,i,r,s,a,o){return!(n===a&&t===o)&&c0(n,t,e,i,r,s,a,o)}function Qg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!tx(n,t)&&(ko(n,t)&&ko(t,n)&&ex(n,t)&&(Sn(n.prev,n,t.prev)||Sn(n,t.prev,t))||Aa(n,t)&&Sn(n.prev,n,n.next)>0&&Sn(t.prev,t,t.next)>0)}function Sn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Aa(n,t){return n.x===t.x&&n.y===t.y}function h0(n,t,e,i){let r=sc(Sn(n,t,e)),s=sc(Sn(n,t,i)),a=sc(Sn(e,i,n)),o=sc(Sn(e,i,t));return!!(r!==s&&a!==o||r===0&&rc(n,e,t)||s===0&&rc(n,i,t)||a===0&&rc(e,n,i)||o===0&&rc(e,t,i))}function rc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sc(n){return n>0?1:n<0?-1:0}function tx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&h0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ko(n,t){return Sn(n.prev,n,n.next)<0?Sn(n,t,n.next)>=0&&Sn(n,n.prev,t)>=0:Sn(n,t,n.prev)<0||Sn(n,n.next,t)<0}function ex(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function u0(n,t){let e=ju(n.i,n.x,n.y),i=ju(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function cp(n,t,e,i){let r=ju(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function No(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ju(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nx(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Qu=class{static triangulate(t,e,i=2){return Bg(t,e,i)}},kr=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];hp(t),up(i,t);let a=t.length;e.forEach(hp);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,up(i,e[l]);let o=Qu.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function hp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function up(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ls=class n extends hn{constructor(t=new Or([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ce(r,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:ix,A,b=!1,I,v,x,E;if(m){A=m.getSpacedPoints(h),b=!0,f=!1;let mt=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,mt),v=new Y,x=new Y,E=new Y}f||(g=0,u=0,p=0,y=0);let O=o.extractPoints(c),D=O.shape,C=O.holes;if(!kr.isClockWise(D)){D=D.reverse();for(let mt=0,wt=C.length;mt<wt;mt++){let Tt=C[mt];kr.isClockWise(Tt)&&(C[mt]=Tt.reverse())}}function z(mt){let Tt=10000000000000001e-36,Xt=mt[0];for(let kt=1;kt<=mt.length;kt++){let le=kt%mt.length,Jt=mt[le],ue=Jt.x-Xt.x,ne=Jt.y-Xt.y,fe=ue*ue+ne*ne,q=Math.max(Math.abs(Jt.x),Math.abs(Jt.y),Math.abs(Xt.x),Math.abs(Xt.y)),Et=Tt*q*q;if(fe<=Et){mt.splice(le,1),kt--;continue}Xt=Jt}}z(D),C.forEach(z);let L=C.length,H=D;for(let mt=0;mt<L;mt++){let wt=C[mt];D=D.concat(wt)}function W(mt,wt,Tt){return wt||ve("ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(wt,Tt)}let F=D.length;function K(mt,wt,Tt){let Xt,kt,le,Jt=mt.x-wt.x,ue=mt.y-wt.y,ne=Tt.x-mt.x,fe=Tt.y-mt.y,q=Jt*Jt+ue*ue,Et=Jt*fe-ue*ne;if(Math.abs(Et)>Number.EPSILON){let re=Math.sqrt(q),Te=Math.sqrt(ne*ne+fe*fe),Pt=wt.x-ue/re,qe=wt.y+Jt/re,ie=Tt.x-fe/Te,ge=Tt.y+ne/Te,N=((ie-Pt)*fe-(ge-qe)*ne)/(Jt*fe-ue*ne);Xt=Pt+Jt*N-mt.x,kt=qe+ue*N-mt.y;let _=Xt*Xt+kt*kt;if(_<=2)return new St(Xt,kt);le=Math.sqrt(_/2)}else{let re=!1;Jt>Number.EPSILON?ne>Number.EPSILON&&(re=!0):Jt<-Number.EPSILON?ne<-Number.EPSILON&&(re=!0):Math.sign(ue)===Math.sign(fe)&&(re=!0),re?(Xt=-ue,kt=Jt,le=Math.sqrt(q)):(Xt=Jt,kt=ue,le=Math.sqrt(q/2))}return new St(Xt/le,kt/le)}let j=[];for(let mt=0,wt=H.length,Tt=wt-1,Xt=mt+1;mt<wt;mt++,Tt++,Xt++)Tt===wt&&(Tt=0),Xt===wt&&(Xt=0),j[mt]=K(H[mt],H[Tt],H[Xt]);let at=[],lt,Wt=j.concat();for(let mt=0,wt=L;mt<wt;mt++){let Tt=C[mt];lt=[];for(let Xt=0,kt=Tt.length,le=kt-1,Jt=Xt+1;Xt<kt;Xt++,le++,Jt++)le===kt&&(le=0),Jt===kt&&(Jt=0),lt[Xt]=K(Tt[Xt],Tt[le],Tt[Jt]);at.push(lt),Wt=Wt.concat(lt)}let Kt;if(g===0)Kt=kr.triangulateShape(H,C);else{let mt=[],wt=[];for(let Tt=0;Tt<g;Tt++){let Xt=Tt/g,kt=u*Math.cos(Xt*Math.PI/2),le=p*Math.sin(Xt*Math.PI/2)+y;for(let Jt=0,ue=H.length;Jt<ue;Jt++){let ne=W(H[Jt],j[Jt],le);it(ne.x,ne.y,-kt),Xt===0&&mt.push(ne)}for(let Jt=0,ue=L;Jt<ue;Jt++){let ne=C[Jt];lt=at[Jt];let fe=[];for(let q=0,Et=ne.length;q<Et;q++){let re=W(ne[q],lt[q],le);it(re.x,re.y,-kt),Xt===0&&fe.push(re)}Xt===0&&wt.push(fe)}}Kt=kr.triangulateShape(mt,wt)}let st=Kt.length,dt=p+y;for(let mt=0;mt<F;mt++){let wt=f?W(D[mt],Wt[mt],dt):D[mt];b?(x.copy(I.normals[0]).multiplyScalar(wt.x),v.copy(I.binormals[0]).multiplyScalar(wt.y),E.copy(A[0]).add(x).add(v),it(E.x,E.y,E.z)):it(wt.x,wt.y,0)}for(let mt=1;mt<=h;mt++)for(let wt=0;wt<F;wt++){let Tt=f?W(D[wt],Wt[wt],dt):D[wt];b?(x.copy(I.normals[mt]).multiplyScalar(Tt.x),v.copy(I.binormals[mt]).multiplyScalar(Tt.y),E.copy(A[mt]).add(x).add(v),it(E.x,E.y,E.z)):it(Tt.x,Tt.y,d/h*mt)}for(let mt=g-1;mt>=0;mt--){let wt=mt/g,Tt=u*Math.cos(wt*Math.PI/2),Xt=p*Math.sin(wt*Math.PI/2)+y;for(let kt=0,le=H.length;kt<le;kt++){let Jt=W(H[kt],j[kt],Xt);it(Jt.x,Jt.y,d+Tt)}for(let kt=0,le=C.length;kt<le;kt++){let Jt=C[kt];lt=at[kt];for(let ue=0,ne=Jt.length;ue<ne;ue++){let fe=W(Jt[ue],lt[ue],Xt);b?it(fe.x,fe.y+A[h-1].y,A[h-1].x+Tt):it(fe.x,fe.y,d+Tt)}}}Mt(),Lt();function Mt(){let mt=r.length/3;if(f){let wt=0,Tt=F*wt;for(let Xt=0;Xt<st;Xt++){let kt=Kt[Xt];De(kt[2]+Tt,kt[1]+Tt,kt[0]+Tt)}wt=h+g*2,Tt=F*wt;for(let Xt=0;Xt<st;Xt++){let kt=Kt[Xt];De(kt[0]+Tt,kt[1]+Tt,kt[2]+Tt)}}else{for(let wt=0;wt<st;wt++){let Tt=Kt[wt];De(Tt[2],Tt[1],Tt[0])}for(let wt=0;wt<st;wt++){let Tt=Kt[wt];De(Tt[0]+F*h,Tt[1]+F*h,Tt[2]+F*h)}}i.addGroup(mt,r.length/3-mt,0)}function Lt(){let mt=r.length/3,wt=0;yt(H,wt),wt+=H.length;for(let Tt=0,Xt=C.length;Tt<Xt;Tt++){let kt=C[Tt];yt(kt,wt),wt+=kt.length}i.addGroup(mt,r.length/3-mt,1)}function yt(mt,wt){let Tt=mt.length;for(;--Tt>=0;){let Xt=Tt,kt=Tt-1;kt<0&&(kt=mt.length-1);for(let le=0,Jt=h+g*2;le<Jt;le++){let ue=F*le,ne=F*(le+1),fe=wt+Xt+ue,q=wt+kt+ue,Et=wt+kt+ne,re=wt+Xt+ne;oe(fe,q,Et,re)}}}function it(mt,wt,Tt){l.push(mt),l.push(wt),l.push(Tt)}function De(mt,wt,Tt){_e(mt),_e(wt),_e(Tt);let Xt=r.length/3,kt=M.generateTopUV(i,r,Xt-3,Xt-2,Xt-1);Se(kt[0]),Se(kt[1]),Se(kt[2])}function oe(mt,wt,Tt,Xt){_e(mt),_e(wt),_e(Xt),_e(wt),_e(Tt),_e(Xt);let kt=r.length/3,le=M.generateSideWallUV(i,r,kt-6,kt-3,kt-2,kt-1);Se(le[0]),Se(le[1]),Se(le[3]),Se(le[1]),Se(le[2]),Se(le[3])}function _e(mt){r.push(l[mt*3+0]),r.push(l[mt*3+1]),r.push(l[mt*3+2])}function Se(mt){s.push(mt.x),s.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return rx(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ju[r.type]().fromJSON(r)),new n(i,t.options)}},ix={generateTopUV:function(n,t,e,i,r){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new St(s,a),new St(o,l),new St(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[r*3],u=t[r*3+1],p=t[r*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new St(a,1-l),new St(c,1-d),new St(f,1-p),new St(y,1-m)]:[new St(o,1-l),new St(h,1-d),new St(u,1-p),new St(g,1-m)]}};function rx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Uo=class n extends wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ds=class n extends hn{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Ge(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new Y,f=new St,u=new Y,p=new Y,y=new Y,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-g,u.z=m*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(p)}for(let M=0;M<=e;M++){let A=i+M*h*r,b=Math.sin(A),I=Math.cos(A);for(let v=0;v<=t.length-1;v++){d.x=t[v].x*b,d.y=t[v].y,d.z=t[v].x*I,a.push(d.x,d.y,d.z),f.x=M/e,f.y=v/(t.length-1),o.push(f.x,f.y);let x=l[3*v+0]*b,E=l[3*v+1],O=l[3*v+0]*I;c.push(x,E,O)}}for(let M=0;M<e;M++)for(let A=0;A<t.length-1;A++){let b=A+M*t.length,I=b,v=b+t.length,x=b+t.length+1,E=b+1;s.push(I,v,E),s.push(x,E,v)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Yn=class n extends hn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let M=m*f-a;for(let A=0;A<c;A++){let b=A*d-s;p.push(b,-M,0),y.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let A=M+c*m,b=M+c*(m+1),I=M+1+c*(m+1),v=M+1+c*m;u.push(A,b,v),u.push(b,I,v)}this.setIndex(u),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Br=class n extends hn{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/r,u=new Y,p=new St;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){let m=s+g/i*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let y=0;y<r;y++){let g=y*(i+1);for(let m=0;m<i;m++){let M=m+g,A=M,b=M+i+1,I=M+i+2,v=M+1;o.push(A,b,v),o.push(b,I,v)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var mn=class n extends hn{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new Y,f=new Y,u=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let M=[],A=m/i,b=a+A*o,I=t*Math.cos(b),v=Math.sqrt(t*t-I*I),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let O=E/e,D=r+O*s;d.x=-v*Math.cos(D),d.y=I,d.z=v*Math.sin(D),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(O+x,1-A),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let A=h[m][M+1],b=h[m][M],I=h[m+1][M],v=h[m+1][M+1];(m!==0||a>0)&&u.push(A,b,v),(m!==i-1||l<Math.PI)&&u.push(b,I,v)}this.setIndex(u),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class n extends hn{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=new Y,u=new Y,p=new Y;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=r;m++){let M=m/r*s;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(m/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){let m=(r+1)*y+g-1,M=(r+1)*(y-1)+g-1,A=(r+1)*(y-1)+g,b=(r+1)*y+g;l.push(m,M,b),l.push(M,A,b)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(fp(r))r.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(fp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function ti(n){let t={};for(let e=0;e<n.length;e++){let i=Os(n[e]);for(let r in i)t[r]=i[r]}return t}function fp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var f0={clone:Os,merge:ti},ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fr=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ax,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=sx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(r.value);break;case"v2":this.uniforms[i].value=new St().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new we().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pc=class extends fr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dr=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var si=class extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lc=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dc=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ha(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ac(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var as=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends as{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qu:s=t,o=2*e-i;break;case Zu:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:a=t,l=2*i-e;break;case Zu:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,M=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,A=(-1-u)*g+(1.5+u)*y+.5*p,b=u*g-u*y;for(let I=0;I!==o;++I)s[I]=m*a[h+I]+M*a[c+I]+A*a[l+I]+b*a[d+I];return s}},Nc=class extends as{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(r-e),d=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*h;return s}},Uc=class extends as{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Fc=class extends as{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(r-e),y=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*y+a[l+g]*p;return s}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=u*f+p*2,M=d[m],A=d[m+1],b=t*f+p*2,I=h[b],v=h[b+1],x=cx(i,e,M,I,r);s[p]=d0(x,y,A,v,g)}return s}};function d0(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function lx(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function cx(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=d0(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=lx(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ei=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),ac(t.settings)&&(i.settings={inTangents:ha(t.settings.inTangents,Array),outTangents:ha(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case _c:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break;case Xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;ac(this.settings)&&(dp(this.settings.inTangents,t),dp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;ac(this.settings)&&(pp(this.settings.inTangents,t),pp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ve("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&fg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cc,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,ac(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function dp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function pp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=_c;var os=class extends Ei{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=fo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Ei{constructor(t,e,i,r){super(t,e,i,r)}};zc.prototype.ValueTypeName="color";var Oc=class extends Ei{constructor(t,e,i,r){super(t,e,i,r)}};Oc.prototype.ValueTypeName="number";var Bc=class extends as{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Li.slerpFlat(s,0,a,c-o,a,c,l);return s}},Fo=class extends Ei{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Ei{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=fo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Ei{constructor(t,e,i,r){super(t,e,i,r)}};Gc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},p0=new Hc,Vc=class{constructor(t){this.manager=t!==void 0?t:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},cs=class extends wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wu=new Ze,mp=new Y,gp=new Y,zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(mp),gp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wu,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===ga||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=new Y,lc=new Li,sr=new Y,Oo=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oc,lc,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,lc,sr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(oc,lc,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,lc,sr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new Y,xp=new St,yp=new St,Dn=class extends Oo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_u*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(_u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,xp,yp),e.subVectors(yp,xp)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_u*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tf=class extends zo{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},Bo=class extends wa{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Go=class extends Oo{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ef=class extends zo{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new ef}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ua=-90,fa=1,Ra=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dn(ua,fa,t,e);r.layers=this.layers,this.add(r);let s=new Dn(ua,fa,t,e);s.layers=this.layers,this.add(s);let a=new Dn(ua,fa,t,e);a.layers=this.layers,this.add(a);let o=new Dn(ua,fa,t,e);o.layers=this.layers,this.add(o);let l=new Dn(ua,fa,t,e);l.layers=this.layers,this.add(l);let c=new Dn(ua,fa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lf="\\[\\]\\.:\\/",hx=new RegExp("["+Lf+"]","g"),Df="[^"+Lf+"]",ux="[^"+Lf.replace("\\.","")+"]",fx=/((?:WC+[\/:])*)/.source.replace("WC",Df),dx=/(WCOD+)?/.source.replace("WCOD",ux),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Df),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Df),gx=new RegExp("^"+fx+dx+px+mx+"$"),xx=["material","materials","bones","map"],nf=class{constructor(t,e,i){let r=i||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},dn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hx,"")}static parseTrackName(t){let e=gx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);xx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=nf;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AS=new Float32Array(1);var _p=new Ze,Ho=class{constructor(t,e,i=0,r=1/0){this.ray=new Sa(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new _a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _p.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_p),this}intersectObject(t,e=!0,i=[]){return rf(t,this,i,e),i.sort(vp),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)rf(t[r],this,i,e);return i.sort(vp),i}};function vp(n,t){return n.distance-t.distance}function rf(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)rf(s[a],t,e,!0)}}var Of=class Of{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};Of.prototype.isMatrix2=!0;var sf=Of;function kf(n,t,e,i){let r=yx(i);switch(e){case bf:return n*t;case Qc:return n*t/r.components*r.byteLength;case th:return n*t/r.components*r.byteLength;case fs:return n*t*2/r.components*r.byteLength;case eh:return n*t*2/r.components*r.byteLength;case Ef:return n*t*3/r.components*r.byteLength;case Xi:return n*t*4/r.components*r.byteLength;case nh:return n*t*4/r.components*r.byteLength;case Xo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rh:case ah:return Math.max(n,16)*Math.max(t,8)/4;case ih:case sh:return Math.max(n,8)*Math.max(t,8)/2;case oh:case lh:case hh:case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ch:case Ko:case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wh:case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ih:case Ph:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jo:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yx(n){switch(n){case ui:case _f:return{byteLength:1,components:1};case La:case vf:case Wi:return{byteLength:2,components:1};case $c:case jc:return{byteLength:2,components:4};case Vi:case Jc:case Di:return{byteLength:4,components:1};case Mf:case Sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function U0(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Ex(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],y=d[u];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let y=d[u];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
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
#endif`,wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Px=`#ifdef USE_AOMAP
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
#endif`,Lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dx=`#ifdef USE_BATCHING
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
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ox=`#ifdef USE_BUMPMAP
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,Kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,my=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gy=`#ifdef USE_ENVMAP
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
#endif`,xy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,My=`PhysicalMaterial material;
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
#endif`,Sy=`uniform sampler2D dfgLUT;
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
}`,by=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ty=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,Ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`#ifdef USE_MORPHTARGETS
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
#endif`,Gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qy=`#ifdef USE_NORMALMAP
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
#endif`,Zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$y=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform float backgroundBlurriness;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,F_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,G_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,X_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,Z_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,J_=`#define TOON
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
}`,$_=`#define TOON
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
}`,j_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Tx,alphahash_pars_fragment:Ax,alphamap_fragment:wx,alphamap_pars_fragment:Rx,alphatest_fragment:Cx,alphatest_pars_fragment:Ix,aomap_fragment:Px,aomap_pars_fragment:Lx,batching_pars_vertex:Dx,batching_vertex:kx,begin_vertex:Nx,beginnormal_vertex:Ux,bsdfs:Fx,iridescence_fragment:zx,bumpmap_pars_fragment:Ox,clipping_planes_fragment:Bx,clipping_planes_pars_fragment:Gx,clipping_planes_pars_vertex:Hx,clipping_planes_vertex:Vx,color_fragment:Wx,color_pars_fragment:Xx,color_pars_vertex:Yx,color_vertex:qx,common:Zx,defaultnormal_vertex:Kx,displacementmap_pars_vertex:Jx,displacementmap_vertex:$x,emissivemap_fragment:jx,emissivemap_pars_fragment:Qx,colorspace_fragment:ty,colorspace_pars_fragment:ey,envmap_fragment:ny,envmap_common_pars_fragment:iy,envmap_pars_fragment:ry,envmap_pars_vertex:sy,envmap_physical_pars_fragment:gy,envmap_vertex:ay,fog_vertex:oy,fog_pars_vertex:ly,fog_fragment:cy,fog_pars_fragment:hy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:fy,lights_lambert_fragment:dy,lights_lambert_pars_fragment:py,lights_pars_begin:my,lights_toon_fragment:xy,lights_toon_pars_fragment:yy,lights_phong_fragment:_y,lights_phong_pars_fragment:vy,lights_physical_fragment:My,lights_physical_pars_fragment:Sy,lights_fragment_begin:by,lights_fragment_maps:Ey,lights_fragment_end:Ty,lightprobes_pars_fragment:Ay,logdepthbuf_fragment:wy,logdepthbuf_pars_fragment:Ry,logdepthbuf_pars_vertex:Cy,logdepthbuf_vertex:Iy,map_fragment:Py,map_pars_fragment:Ly,map_particle_fragment:Dy,map_particle_pars_fragment:ky,metalnessmap_fragment:Ny,metalnessmap_pars_fragment:Uy,morphinstance_vertex:Fy,morphcolor_vertex:zy,morphnormal_vertex:Oy,morphtarget_pars_vertex:By,morphtarget_vertex:Gy,normal_fragment_begin:Hy,normal_fragment_maps:Vy,normal_pars_fragment:Wy,normal_pars_vertex:Xy,normal_vertex:Yy,normalmap_pars_fragment:qy,clearcoat_normal_fragment_begin:Zy,clearcoat_normal_fragment_maps:Ky,clearcoat_pars_fragment:Jy,iridescence_pars_fragment:$y,opaque_fragment:jy,packing:Qy,premultiplied_alpha_fragment:t_,project_vertex:e_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:o_,shadowmap_vertex:l_,shadowmask_pars_fragment:c_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:f_,skinnormal_vertex:d_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:x_,transmission_fragment:y_,transmission_pars_fragment:__,uv_pars_fragment:v_,uv_pars_vertex:M_,uv_vertex:S_,worldpos_vertex:b_,background_vert:E_,background_frag:T_,backgroundCube_vert:A_,backgroundCube_frag:w_,cube_vert:R_,cube_frag:C_,depth_vert:I_,depth_frag:P_,distance_vert:L_,distance_frag:D_,equirect_vert:k_,equirect_frag:N_,linedashed_vert:U_,linedashed_frag:F_,meshbasic_vert:z_,meshbasic_frag:O_,meshlambert_vert:B_,meshlambert_frag:G_,meshmatcap_vert:H_,meshmatcap_frag:V_,meshnormal_vert:W_,meshnormal_frag:X_,meshphong_vert:Y_,meshphong_frag:q_,meshphysical_vert:Z_,meshphysical_frag:K_,meshtoon_vert:J_,meshtoon_frag:$_,points_vert:j_,points_frag:Q_,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},qt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},gr={basic:{uniforms:ti([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:ti([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:ti([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:ti([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:ti([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:ti([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:ti([qt.points,qt.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:ti([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:ti([qt.common,qt.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:ti([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:ti([qt.sprite,qt.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:ti([qt.common,qt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:ti([qt.lights,qt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};gr.physical={uniforms:ti([gr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var kh={r:0,b:0,g:0},rv=new Ze,F0=new we;F0.set(-1,0,0,0,1,0,0,0,1);function sv(n,t,e,i,r,s){let a=new ee(0),o=r===!0?0:1,l,c,h=null,d=0,f=null;function u(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let b=M.backgroundBlurriness>0;A=t.get(A,b)}return A}function p(M){let A=!1,b=u(M);b===null?g(a,o):b&&b.isColor&&(g(b,1),A=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(M,A){let b=u(A);b&&b.isCubeTexture?(c===void 0&&(c=new de(new Fn(1,1,1),new fr({name:"BackgroundCubeMaterial",uniforms:Os(gr.backgroundCube.uniforms),vertexShader:gr.backgroundCube.vertexShader,fragmentShader:gr.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,v,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(F0),c.material.toneMapped=We.getTransfer(b.colorSpace)!==tn,(h!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new de(new Yn(2,2),new fr({name:"BackgroundMaterial",uniforms:Os(gr.background.uniforms),vertexShader:gr.background.vertexShader,fragmentShader:gr.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=We.getTransfer(b.colorSpace)!==tn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,A){M.getRGB(kh,Pf(n)),e.buffers.color.setClear(kh.r,kh.g,kh.b,A,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:p,addToRenderList:y,dispose:m}}function av(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(C,U,z,L,H){let W=!1,F=d(C,L,z,U);s!==F&&(s=F,c(s.object)),W=u(C,L,z,H),W&&p(C,L,z,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(C,U,z,L),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function d(C,U,z,L){let H=L.wireframe===!0,W=i[U.id];W===void 0&&(W={},i[U.id]=W);let F=C.isInstancedMesh===!0?C.id:0,K=W[F];K===void 0&&(K={},W[F]=K);let j=K[z.id];j===void 0&&(j={},K[z.id]=j);let at=j[H];return at===void 0&&(at=f(l()),j[H]=at),at}function f(C){let U=[],z=[],L=[];for(let H=0;H<e;H++)U[H]=0,z[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:L,object:C,attributes:{},index:null}}function u(C,U,z,L){let H=s.attributes,W=U.attributes,F=0,K=z.getAttributes();for(let j in K)if(K[j].location>=0){let lt=H[j],Wt=W[j];if(Wt===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(Wt=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(Wt=C.instanceColor)),lt===void 0||lt.attribute!==Wt||Wt&&lt.data!==Wt.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function p(C,U,z,L){let H={},W=U.attributes,F=0,K=z.getAttributes();for(let j in K)if(K[j].location>=0){let lt=W[j];lt===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor));let Wt={};Wt.attribute=lt,lt&&lt.data&&(Wt.data=lt.data),H[j]=Wt,F++}s.attributes=H,s.attributesNum=F,s.index=L}function y(){let C=s.newAttributes;for(let U=0,z=C.length;U<z;U++)C[U]=0}function g(C){m(C,0)}function m(C,U){let z=s.newAttributes,L=s.enabledAttributes,H=s.attributeDivisors;z[C]=1,L[C]===0&&(n.enableVertexAttribArray(C),L[C]=1),H[C]!==U&&(n.vertexAttribDivisor(C,U),H[C]=U)}function M(){let C=s.newAttributes,U=s.enabledAttributes;for(let z=0,L=U.length;z<L;z++)U[z]!==C[z]&&(n.disableVertexAttribArray(z),U[z]=0)}function A(C,U,z,L,H,W,F){F===!0?n.vertexAttribIPointer(C,U,z,H,W):n.vertexAttribPointer(C,U,z,L,H,W)}function b(C,U,z,L){y();let H=L.attributes,W=z.getAttributes(),F=U.defaultAttributeValues;for(let K in W){let j=W[K];if(j.location>=0){let at=H[K];if(at===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(at=C.instanceColor)),at!==void 0){let lt=at.normalized,Wt=at.itemSize,Kt=t.get(at);if(Kt===void 0)continue;let st=Kt.buffer,dt=Kt.type,Mt=Kt.bytesPerElement,Lt=dt===n.INT||dt===n.UNSIGNED_INT||at.gpuType===Jc;if(at.isInterleavedBufferAttribute){let yt=at.data,it=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,De=at.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let oe=0;oe<j.locationSize;oe++)m(j.location+oe,yt.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let oe=0;oe<j.locationSize;oe++)g(j.location+oe);n.bindBuffer(n.ARRAY_BUFFER,st);for(let oe=0;oe<j.locationSize;oe++)A(j.location+oe,Wt/j.locationSize,dt,lt,it*Mt,(De+Wt/j.locationSize*oe)*Mt,Lt)}else{if(at.isInstancedBufferAttribute){for(let yt=0;yt<j.locationSize;yt++)m(j.location+yt,at.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let yt=0;yt<j.locationSize;yt++)g(j.location+yt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let yt=0;yt<j.locationSize;yt++)A(j.location+yt,Wt/j.locationSize,dt,lt,Wt*Mt,Wt/j.locationSize*yt*Mt,Lt)}}else if(F!==void 0){let lt=F[K];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(j.location,lt);break;case 3:n.vertexAttrib3fv(j.location,lt);break;case 4:n.vertexAttrib4fv(j.location,lt);break;default:n.vertexAttrib1fv(j.location,lt)}}}}M()}function I(){O();for(let C in i){let U=i[C];for(let z in U){let L=U[z];for(let H in L){let W=L[H];for(let F in W)h(W[F].object),delete W[F];delete L[H]}}delete i[C]}}function v(C){if(i[C.id]===void 0)return;let U=i[C.id];for(let z in U){let L=U[z];for(let H in L){let W=L[H];for(let F in W)h(W[F].object),delete W[F];delete L[H]}}delete i[C.id]}function x(C){for(let U in i){let z=i[U];for(let L in z){let H=z[L];if(H[C.id]===void 0)continue;let W=H[C.id];for(let F in W)h(W[F].object),delete W[F];delete H[C.id]}}}function E(C){for(let U in i){let z=i[U],L=C.isInstancedMesh===!0?C.id:0,H=z[L];if(H!==void 0){for(let W in H){let F=H[W];for(let K in F)h(F[K].object),delete F[K];delete H[W]}delete z[L],Object.keys(z).length===0&&delete i[U]}}}function O(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:O,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:v,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function ov(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function lv(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Xi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ui&&x!==Di&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:I,samples:v}}function cv(n){let t=this,e=null,i=0,r=!1,s=!1,a=new Gi,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||r;return r=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let M=s?0:i,A=M*4,b=m.clippingState||null;l.value=b,b=h(p,f,A,u);for(let I=0;I!==A;++I)b[I]=e[I];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=u+y*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,b=u;A!==y;++A,b+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var tl=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Eo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fn(5,5,5),s=new fr({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Ns});s.uniforms.tEquirect.value=e;let a=new de(r,s),o=e.minFilter;return e.minFilter===Gr&&(e.minFilter=ii),new Ra(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},m0=256,hv=3,uv=20,z0=256,O0=16,fv=3,dv=new Y,pv=new ee,ka=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ra(1,10,null),this._boxMesh=new de(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=dv}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(pv));let g=new Ra(i,r,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(m0,i0(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===Pa?this._setSize(t.image.length===0?m0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=g0(t,!1,!1),i=Math.log2(t)-hv;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=g0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Fs||t.mapping===Pa?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/O0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-fv)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(z0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xv());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function g0(n,t,e){return new tl(n,{minFilter:Gr,generateMipmaps:t,type:Wi,colorSpace:po,depthBuffer:e})}function el(n,t,e){return new fr({name:n,uniforms:t,vertexShader:Ue.cube_vert,fragmentShader:e,side:zn,blending:Ns,depthTest:!1,depthWrite:!1})}function mv(){return el("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z0}u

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
	`)}function gv(){return el("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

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
	`)}function xv(){return el("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uv}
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
	`)}function x0(){return el("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function y0(){return el("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yv(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,u=!1){return f==null?null:u?a(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===qc||u===Zc)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new tl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===qc||u===Zc,y=u===Fs||u===Pa;if(p||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new ka(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return p&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new ka(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===qc?f.mapping=Fs:u===Zc&&(f.mapping=Pa),f}function l(f){let u=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function _v(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&co("WebGLRenderer: "+i+" extension not supported."),r}}}function vv(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let y=s.get(p);y&&(t.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=y!==null?y.array.length:g.array.length/3-1,A=g.count>=65535?vo:_o,b=new A(Math.ceil(M/3)*6,1),I=b.array;if(y!==null){let x=y.array;m=y.version;for(let E=0,O=0;E<M;E+=3){let D=x[E+0],C=x[E+1],U=x[E+2];I[O++]=D,I[O++]=C,I[O++]=C,I[O++]=U,I[O++]=U,I[O++]=D}}else{m=g.version;for(let x=0,E=0;x<M;x+=3){let O=x+0,D=x+1,C=x+2;I[E++]=O,I[E++]=D,I[E++]=D,I[E++]=C,I[E++]=C,I[E++]=O}}b.version=m;let v=s.get(p);v&&t.remove(v),s.set(p,b)}function f(p){let y=s.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Mv(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,s,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let y=0;for(let g=0;g<u;g++)y+=f[g];e.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function bv(n,t,e){let i=new WeakMap,r=new yn;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let O=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;u===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let v=new Float32Array(b*I*4*d),x=new yo(v,b,I,d);x.type=Di,x.needsUpdate=!0;let E=A*4;for(let D=0;D<d;D++){let C=g[D],U=m[D],z=M[D],L=b*I*4*D;for(let H=0;H<C.count;H++){let W=H*E;u===!0&&(r.fromBufferAttribute(C,H),v[L+W+0]=r.x,v[L+W+1]=r.y,v[L+W+2]=r.z,v[L+W+3]=0),p===!0&&(r.fromBufferAttribute(U,H),v[L+W+4]=r.x,v[L+W+5]=r.y,v[L+W+6]=r.z,v[L+W+7]=0),y===!0&&(r.fromBufferAttribute(z,H),v[L+W+8]=r.x,v[L+W+9]=r.y,v[L+W+10]=r.z,v[L+W+11]=z.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new St(b,I)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Ev(n,t,e,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Tv={[ff]:"LINEAR_TONE_MAPPING",[df]:"REINHARD_TONE_MAPPING",[pf]:"CINEON_TONE_MAPPING",[Vo]:"ACES_FILMIC_TONE_MAPPING",[gf]:"AGX_TONE_MAPPING",[xf]:"NEUTRAL_TONE_MAPPING",[mf]:"CUSTOM_TONE_MAPPING"};function Av(n,t,e,i,r,s){let a=new Mi(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new hn;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new Pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new de(h,d),u=new Go(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,M=null,A=[],b=!1;this.setSize=function(I,v){a.setSize(I,v),o!==null&&o.setSize(I,v),l!==null&&l.setSize(I,v);for(let x=0;x<A.length;x++){let E=A[x];E.setSize&&E.setSize(I,v)}},this.setEffects=function(I){A=I,b=A.length>0&&A[0].isRenderPass===!0;let v=a.width,x=a.height;A.length>0&&o===null&&(o=new Mi(v,x,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new Mi(v,x,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&A.some(O=>O.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new zr(v,x),s===!0&&(c.format=Hr,c.type=zs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let O=0;O<A.length;O++){let D=A[O];D.setSize&&D.setSize(v,x),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(I,v){if(g||I.toneMapping===pr&&A.length===0)return!1;if(M=v,v!==null){let x=v.width,E=v.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return b===!1&&I.setRenderTarget(a),m=I.toneMapping,I.toneMapping=pr,!0},this.hasRenderPass=function(){return b},this.end=function(I,v){I.toneMapping=m,g=!0;let x=a,E=o;for(let O=0;O<A.length;O++){let D=A[O];D.enabled!==!1&&(D.render(I,E,x,v),D.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(p!==I.outputColorSpace||y!==I.toneMapping){p=I.outputColorSpace,y=I.toneMapping,d.defines={},We.getTransfer(p)===tn&&(d.defines.SRGB_TRANSFER="");let O=Tv[y];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,I.setRenderTarget(M),I.render(f,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var B0=new ri,G0=new zr(1,1),H0=new To(1),V0=new yo,W0=new bc,X0=new Eo,_0=[],v0=[],M0=new Float32Array(16),S0=new Float32Array(9),b0=new Float32Array(4);function Na(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=_0[r];if(s===void 0&&(s=new Float32Array(r),_0[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function On(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fh(n,t){let e=v0[t];e===void 0&&(e=new Int32Array(t),v0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2fv(this.addr,t),Bn(e,t)}}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;n.uniform3fv(this.addr,t),Bn(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4fv(this.addr,t),Bn(e,t)}}function Pv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,i))return;b0.set(i),n.uniformMatrix2fv(this.addr,!1,b0),Bn(e,i)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,i))return;S0.set(i),n.uniformMatrix3fv(this.addr,!1,S0),Bn(e,i)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,i))return;M0.set(i),n.uniformMatrix4fv(this.addr,!1,M0),Bn(e,i)}}function kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2iv(this.addr,t),Bn(e,t)}}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;n.uniform3iv(this.addr,t),Bn(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4iv(this.addr,t),Bn(e,t)}}function zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2uiv(this.addr,t),Bn(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;n.uniform3uiv(this.addr,t),Bn(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4uiv(this.addr,t),Bn(e,t)}}function zh(n){return n.version===0&&(n.compareFunction=wf,n.needsUpdate=!0),n}function Hv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=zh(G0):s=B0,e.setTexture2D(t||s,r)}function Vv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||W0,r)}function Wv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=zh(H0):s=X0,e.setTextureCube(t||s,r)}function Xv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||V0,r)}function Yv(n){switch(n){case 5126:return wv;case 35664:return Rv;case 35665:return Cv;case 35666:return Iv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return kv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return Fv;case 5125:return zv;case 36294:return Ov;case 36295:return Bv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function qv(n,t){n.uniform1fv(this.addr,t)}function Zv(n,t){let e=Na(t,this.size,2);n.uniform2fv(this.addr,e)}function Kv(n,t){let e=Na(t,this.size,3);n.uniform3fv(this.addr,e)}function Jv(n,t){let e=Na(t,this.size,4);n.uniform4fv(this.addr,e)}function $v(n,t){let e=Na(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jv(n,t){let e=Na(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Qv(n,t){let e=Na(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function t1(n,t){n.uniform1iv(this.addr,t)}function e1(n,t){n.uniform2iv(this.addr,t)}function n1(n,t){n.uniform3iv(this.addr,t)}function i1(n,t){n.uniform4iv(this.addr,t)}function r1(n,t){n.uniform1uiv(this.addr,t)}function s1(n,t){n.uniform2uiv(this.addr,t)}function a1(n,t){n.uniform3uiv(this.addr,t)}function o1(n,t){n.uniform4uiv(this.addr,t)}function l1(n,t,e){let i=this.cache,r=t.length,s=Fh(e,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=zh(G0):a=B0;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function c1(n,t,e){let i=this.cache,r=t.length,s=Fh(e,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||W0,s[a])}function h1(n,t,e){let i=this.cache,r=t.length,s=Fh(e,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zh(H0):a=X0;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function u1(n,t,e){let i=this.cache,r=t.length,s=Fh(e,r);On(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||V0,s[a])}function f1(n){switch(n){case 5126:return qv;case 35664:return Zv;case 35665:return Kv;case 35666:return Jv;case 35674:return $v;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return r1;case 36294:return s1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}var Hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},Vf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f1(e.type)}},Wf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function E0(n,t){n.seq.push(t),n.map[t.id]=t}function d1(n,t,e){let i=n.name,r=i.length;for(Bf.lastIndex=0;;){let s=Bf.exec(i),a=Bf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){E0(e,c===void 0?new Hf(o,n,t):new Vf(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Wf(o),E0(e,d)),e=d}}}var Da=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);d1(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function T0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var p1=37297,m1=0;function g1(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var A0=new we;function x1(n){We._getMatrix(A0,We.workingColorSpace,n);let t=`mat3( ${A0.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(n)){case mo:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function w0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+g1(n.getShaderSource(t),o)}else return s}function y1(n,t){let e=x1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _1={[ff]:"Linear",[df]:"Reinhard",[pf]:"Cineon",[Vo]:"ACESFilmic",[gf]:"AgX",[xf]:"Neutral",[mf]:"Custom"};function v1(n,t){let e=_1[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nh=new Y;function M1(){We.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),t=Nh.y.toFixed(4),e=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function b1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function E1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Qo(n){return n!==""}function R0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xf(n){return n.replace(T1,A1)}function A1(n,t){let e=Ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xf(e)}var w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(n){return n.replace(w1,R1)}function R1(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function P0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var C1={[ks]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function I1(n){return C1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P1={[Pa]:"ENVMAP_MODE_REFRACTION"};function L1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":P1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D1={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};function k1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":D1[n.combine]||"ENVMAP_BLENDING_NONE"}function N1(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=I1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L1(e),d=k1(e),f=S1(e),u=b1(s),p=r.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Qo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Qo).join(`
`),g.length>0&&(g+=`
`)):(y=[P0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),g=[P0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pr?"#define TONE_MAPPING":"",e.toneMapping!==pr?Ue.tonemapping_pars_fragment:"",e.toneMapping!==pr?v1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,y1("linearToOutputTexel",e.outputColorSpace),M1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),a=Xf(a),a=R0(a,e),a=C0(a,e),o=Xf(o),o=R0(o,e),o=C0(o,e),a=I0(a),o=I0(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+y+a,A=m+g+o,b=T0(r,r.VERTEX_SHADER,M),I=T0(r,r.FRAGMENT_SHADER,A);r.attachShader(p,b),r.attachShader(p,I),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function v(D){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(p)||"",U=r.getShaderInfoLog(b)||"",z=r.getShaderInfoLog(I)||"",L=C.trim(),H=U.trim(),W=z.trim(),F=!0,K=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,b,I);else{let j=w0(r,b,"vertex"),at=w0(r,I,"fragment");ve("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+j+`
`+at)}else L!==""?Me("WebGLProgram: Program Info Log:",L):(H===""||W==="")&&(K=!1);K&&(D.diagnostics={runnable:F,programLog:L,vertexShader:{log:H,prefix:y},fragmentShader:{log:W,prefix:g}})}r.deleteShader(b),r.deleteShader(I),x=new Da(r,p),E=E1(r,p)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(p,p1)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=I,this}var U1=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qf(t),e.set(t,i)),i}},qf=class{constructor(t){this.id=U1++,this.code=t,this.usedTimes=0}};function F1(n){return n===fs||n===Ko||n===Jo}function z1(n,t,e,i,r,s){let a=new _a,o=new Yf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,O,D,C,U){let z=D.fog,L=C.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||H,W),K=f[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&Me("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let at=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,lt=at!==void 0?at.length:0,Wt=0;L.morphAttributes.position!==void 0&&(Wt=1),L.morphAttributes.normal!==void 0&&(Wt=2),L.morphAttributes.color!==void 0&&(Wt=3);let Kt,st,dt,Mt;if(K){let ft=gr[K];Kt=ft.vertexShader,st=ft.fragmentShader}else{Kt=x.vertexShader,st=x.fragmentShader;let ft=o.getVertexShaderStage(x),Qe=o.getFragmentShaderStage(x);o.update(x,ft,Qe),dt=ft.id,Mt=Qe.id}let Lt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),it=C.isInstancedMesh===!0,De=C.isBatchedMesh===!0,oe=!!x.map,_e=!!x.matcap,Se=!!F,mt=Se&&F.isPMREMTexture===!0,wt=!!x.aoMap,Tt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,kt=!!x.normalMap,le=!!x.displacementMap,Jt=!!x.emissiveMap,ue=!!x.metalnessMap,ne=!!x.roughnessMap,fe=x.anisotropy>0,q=x.clearcoat>0,Et=x.diffuseRoughness>0,re=x.dispersion>0,Te=x.retroreflectivity>0,Pt=x.iridescence>0,qe=x.sheen>0,ie=x.transmission>0,ge=fe&&!!x.anisotropyMap,N=q&&!!x.clearcoatMap,_=q&&!!x.clearcoatNormalMap,X=q&&!!x.clearcoatRoughnessMap,vt=Et&&!!x.diffuseRoughnessMap,gt=Pt&&!!x.iridescenceMap,Rt=Pt&&!!x.iridescenceThicknessMap,Dt=qe&&!!x.sheenColorMap,ht=qe&&!!x.sheenRoughnessMap,pt=!!x.specularMap,Nt=!!x.specularColorMap,V=!!x.specularIntensityMap,xt=ie&&!!x.transmissionMap,ct=ie&&!!x.thicknessMap,zt=!!x.gradientMap,Ct=!!x.alphaMap,Ut=x.alphaTest>0,ce=!!x.alphaHash,Pe=!!x.extensions,At=pr;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(At=n.toneMapping);let pe=mt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,xe={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Kt,fragmentShader:st,defines:x.defines,customVertexShaderID:dt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:De,batchingColor:De&&C._colorsTexture!==null,instancing:it,instancingColor:it&&C.instanceColor!==null,instancingMorph:it&&C.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:oe,matcap:_e,envMap:Se,envMapMode:Se&&F.mapping,envMapPMREM:mt,envMapMaxLod:mt?pe.length-1:null,envMapSize:mt?pe[0].width:null,aoMap:wt,lightMap:Tt,bumpMap:Xt,normalMap:kt,displacementMap:le,emissiveMap:Jt,normalMapObjectSpace:kt&&x.normalMapType===Yp,normalMapTangentSpace:kt&&x.normalMapType===$o,packedNormalMap:kt&&x.normalMapType===$o&&F1(x.normalMap.format),metalnessMap:ue,roughnessMap:ne,anisotropy:fe,anisotropyMap:ge,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:_,clearcoatRoughnessMap:X,diffuseRoughness:Et,diffuseRoughnessMap:vt,dispersion:re,retroreflection:Te,iridescence:Pt,iridescenceMap:gt,iridescenceThicknessMap:Rt,sheen:qe,sheenColorMap:Dt,sheenRoughnessMap:ht,specularMap:pt,specularColorMap:Nt,specularIntensityMap:V,transmission:ie,transmissionMap:xt,thicknessMap:ct,gradientMap:zt,opaque:x.transparent===!1&&x.blending===Ia&&x.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Ut,alphaHash:ce,combine:x.combine,mapUv:oe&&u(x.map.channel),aoMapUv:wt&&u(x.aoMap.channel),lightMapUv:Tt&&u(x.lightMap.channel),bumpMapUv:Xt&&u(x.bumpMap.channel),normalMapUv:kt&&u(x.normalMap.channel),displacementMapUv:le&&u(x.displacementMap.channel),emissiveMapUv:Jt&&u(x.emissiveMap.channel),metalnessMapUv:ue&&u(x.metalnessMap.channel),roughnessMapUv:ne&&u(x.roughnessMap.channel),anisotropyMapUv:ge&&u(x.anisotropyMap.channel),clearcoatMapUv:N&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:ht&&u(x.sheenRoughnessMap.channel),specularMapUv:pt&&u(x.specularMap.channel),specularColorMapUv:Nt&&u(x.specularColorMap.channel),specularIntensityMapUv:V&&u(x.specularIntensityMap.channel),transmissionMapUv:xt&&u(x.transmissionMap.channel),thicknessMapUv:ct&&u(x.thicknessMap.channel),alphaMapUv:Ct&&u(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(kt||fe),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(oe||Ct),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&kt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Wt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.filter(ft=>ft.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:oe&&x.map.isVideoTexture===!0&&We.getTransfer(x.map.colorSpace)===tn,decodeVideoTextureEmissive:Jt&&x.emissiveMap.isVideoTexture===!0&&We.getTransfer(x.emissiveMap.colorSpace)===tn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&x.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function y(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)E.push(O),E.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(g(E,x),m(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let E=f[x.type],O;if(E){let D=gr[E];O=f0.clone(D.uniforms)}else O=x.uniforms;return O}function A(x,E){let O=h.get(E);return O!==void 0?++O.usedTimes:(O=new N1(n,E,x,r),c.push(O),h.set(E,O)),O}function b(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:A,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:v}}function O1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function B1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function L0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function D0(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,y,g,m){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=p,M.materialVariant=a(f),M.groupOrder=y,M.renderOrder=f.renderOrder,M.z=g,M.group=m),t++,M}function l(f,u,p,y,g,m,M){M.reversedDepth===!0&&(g=-g);let A=o(f,u,p,y,g,m);p.transmission>0?i.push(A):p.transparent===!0?r.push(A):e.push(A)}function c(f,u,p,y,g,m){let M=o(f,u,p,y,g,m);p.transmission>0?i.unshift(M):p.transparent===!0?r.unshift(M):e.unshift(M)}function h(f,u){e.length>1&&e.sort(f||B1),i.length>1&&i.sort(u||L0),r.length>1&&r.sort(u||L0)}function d(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function G1(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new D0,n.set(i,[a])):r>=s.length?(a=new D0,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function H1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new ee};break;case"SpotLight":e={position:new Y,direction:new Y,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function V1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var W1=0;function X1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Y1(n){let t=new H1,e=V1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let r=new Y,s=new Ze,a=new Ze;function o(c){let h=0,d=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,p=0,y=0,g=0,m=0,M=0,A=0,b=0,I=0,v=0,x=0,E=0,O=0,D=0;c.sort(X1);for(let U=0,z=c.length;U<z;U++){let L=c[U],H=L.color,W=L.intensity,F=L.distance,K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===fs?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=H.r*W,d+=H.g*W,f+=H.b*W;else if(L.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(L.sh.coefficients[j],W);D++}else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let at=L.shadow,lt=e.get(L);lt.shadowIntensity=at.intensity,lt.shadowBias=at.bias,lt.shadowNormalBias=at.normalBias,lt.shadowRadius=at.radius,lt.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),i.sunShadow[p]=lt,i.sunShadowMap[p]=K;let Wt=at.getViewportCount();for(let Kt=0;Kt<Wt;Kt++)i.sunShadowMatrix[y+Kt]=at.getMatrix(Kt),i.sunShadowCascade[y+Kt]=at._cascadeData[Kt];y+=Wt,p++}i.sun[u]=j,u++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let at=L.shadow,lt=e.get(L);lt.shadowIntensity=at.intensity,lt.shadowBias=at.bias,lt.shadowNormalBias=at.normalBias,lt.shadowRadius=at.radius,lt.shadowMapSize=at.mapSize,i.directionalShadow[g]=lt,i.directionalShadowMap[g]=K,i.directionalShadowMatrix[g]=L.shadow.matrix,I++}i.directional[g]=j,g++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(H).multiplyScalar(W),j.distance=F,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[M]=j;let at=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,at.updateMatrices(L),L.castShadow&&O++),i.spotLightMatrix[M]=at.matrix,L.castShadow){let lt=e.get(L);lt.shadowIntensity=at.intensity,lt.shadowBias=at.bias,lt.shadowNormalBias=at.normalBias,lt.shadowRadius=at.radius,lt.shadowMapSize=at.mapSize,i.spotShadow[M]=lt,i.spotShadowMap[M]=K,x++}M++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(H).multiplyScalar(W),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=j,A++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let at=L.shadow,lt=e.get(L);lt.shadowIntensity=at.intensity,lt.shadowBias=at.bias,lt.shadowNormalBias=at.normalBias,lt.shadowRadius=at.radius,lt.shadowMapSize=at.mapSize,lt.shadowCameraNear=at.camera.near,lt.shadowCameraFar=at.camera.far,i.pointShadow[m]=lt,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=L.shadow.matrix,v++}i.point[m]=j,m++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(W),j.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[b]=j,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==A||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==I||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==D)&&(i.sun.length=u,i.directional.length=g,i.spot.length=M,i.rectArea.length=A,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-O,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=D,C.sunLength=u,C.directionalLength=g,C.pointLength=m,C.spotLength=M,C.rectAreaLength=A,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=I,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=D,i.version=W1++)}function l(c,h){let d=0,f=0,u=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let b=c[M];if(b.isSunLight){let I=i.sun[d];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),f++}else if(b.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let I=i.rectArea[y];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let I=i.point[u];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function k0(n){let t=new Y1(n),e=[],i=[],r=[];function s(d){h.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function q1(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new k0(n),t.set(r,[o])):s>=a.length?(o=new k0(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`,J1=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],$1=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],N0=new Ze,jo=new Y,Gf=new Y;function j1(n,t,e){let i=new rs,r=new St,s=new St,a=new yn,o=new Lc,l=new Dc,c={},h=e.maxTextureSize,d={[us]:zn,[zn]:us,[ai]:ai},f=new fr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Z1,fragmentShader:K1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new hn;p.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new de(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let m=this.type;this.render=function(v,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===bp&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let O=n.getRenderTarget(),D=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ns),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=m!==this.type;z&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=v.length;L<H;L++){let W=v[L],F=W.shadow;if(F===void 0){Me("WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let K=F.getFrameExtents();r.multiply(K),s.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,F.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,F.mapSize.y=s.y));let j=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=j,F.map===null||z===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ca){if(W.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Mi(r.x,r.y,{format:fs,type:Wi,minFilter:ii,magFilter:ii,generateMipmaps:!1}),F.map.texture.name=W.name+".shadowMap",F.map.depthTexture=new zr(r.x,r.y,Di),F.map.depthTexture.name=W.name+".shadowMapDepth",F.map.depthTexture.format=Ur,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Xn,F.map.depthTexture.magFilter=Xn}else W.isPointLight?(F.map=new tl(r.x),F.map.depthTexture=new To(r.x,Vi)):(F.map=new Mi(r.x,r.y),F.map.depthTexture=new zr(r.x,r.y,Vi)),F.map.depthTexture.name=W.name+".shadowMap",F.map.depthTexture.format=Ur,this.type===ks?(F.map.depthTexture.compareFunction=j?Af:Tf,F.map.depthTexture.minFilter=ii,F.map.depthTexture.magFilter=ii):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Xn,F.map.depthTexture.magFilter=Xn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let at=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();W.isPointLight!==!0&&F.updateMatrices(W,E);let lt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:E.layers;for(let Wt=0;Wt<at;Wt++){let Kt=F.getCamera(Wt);if(W.isPointLight){let st=F.camera,dt=F.matrix,Mt=W.distance||st.far;Mt!==st.far&&(st.far=Mt,st.updateProjectionMatrix()),jo.setFromMatrixPosition(W.matrixWorld),st.position.copy(jo),Gf.copy(st.position),Gf.add(J1[Wt]),st.up.copy($1[Wt]),st.lookAt(Gf),st.updateMatrixWorld(),dt.makeTranslation(-jo.x,-jo.y,-jo.z),N0.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),F._frustum.setFromProjectionMatrix(N0,st.coordinateSystem,st.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,Wt),n.clear();else{Wt===0&&(n.setRenderTarget(F.map),n.clear());let st=F.getViewport(Wt);a.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),U.viewport(a)}i=F.getFrustum(Wt),b(x,E,Kt,W,lt,this.type)}F.isPointLightShadow!==!0&&this.type===Ca&&M(F,E),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,D,C)};function M(v,x){let E=t.update(y);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new Mi(r.x,r.y,{format:fs,type:Wi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,y,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(x,null,E,u,y,null)}function A(v,x,E,O){let D=null,C=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(C!==void 0)D=C;else if(D=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=D.uuid,z=x.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let H=L[z];H===void 0&&(H=D.clone(),L[z]=H,x.addEventListener("dispose",I)),D=H}if(D.visible=x.visible,D.wireframe=x.wireframe,O===Ca?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:d[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let U=n.properties.get(D);U.light=E}return D}function b(v,x,E,O,D,C){if(v.visible===!1)return;if(v.layers.test(D)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&C===Ca)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);let L=t.update(v),H=v.material;if(Array.isArray(H)){let W=L.groups;for(let F=0,K=W.length;F<K;F++){let j=W[F],at=H[j.materialIndex];if(at&&at.visible){let lt=A(v,at,O,C);v.onBeforeShadow(n,v,x,E,L,lt,j),n.renderBufferDirect(E,null,L,lt,v,j),v.onAfterShadow(n,v,x,E,L,lt,j)}}}else if(H.visible){let W=A(v,H,O,C);v.onBeforeShadow(n,v,x,E,L,W,null),n.renderBufferDirect(E,null,L,W,v,null),v.onAfterShadow(n,v,x,E,L,W,null)}}let z=v.children;for(let L=0,H=z.length;L<H;L++)b(z[L],x,E,O,D,C)}function I(v){v.target.removeEventListener("dispose",I);for(let E in c){let O=c[E],D=v.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function Q1(n,t){function e(){let V=!1,xt=new yn,ct=null,zt=new yn(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!V&&(n.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,Ut,ce,Pe,At){At===!0&&(Ct*=Pe,Ut*=Pe,ce*=Pe),xt.set(Ct,Ut,ce,Pe),zt.equals(xt)===!1&&(n.clearColor(Ct,Ut,ce,Pe),zt.copy(xt))},reset:function(){V=!1,ct=null,zt.set(-1,0,0,0)}}}function i(){let V=!1,xt=!1,ct=null,zt=null,Ct=null;return{setReversed:function(Ut){if(xt!==Ut){let ce=t.get("EXT_clip_control");Ut?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),xt=Ut;let Pe=Ct;Ct=null,this.setClear(Pe)}},getReversed:function(){return xt},setTest:function(Ut){Ut?yt(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Ut){ct!==Ut&&!V&&(n.depthMask(Ut),ct=Ut)},setFunc:function(Ut){if(xt&&(Ut=n0[Ut]),zt!==Ut){switch(Ut){case uc:n.depthFunc(n.NEVER);break;case fc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case pa:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}zt=Ut}},setLocked:function(Ut){V=Ut},setClear:function(Ut){Ct!==Ut&&(Ct=Ut,xt&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){V=!1,ct=null,zt=null,Ct=null,xt=!1}}}function r(){let V=!1,xt=null,ct=null,zt=null,Ct=null,Ut=null,ce=null,Pe=null,At=null;return{setTest:function(pe){V||(pe?yt(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(pe){xt!==pe&&!V&&(n.stencilMask(pe),xt=pe)},setFunc:function(pe,xe,ft){(ct!==pe||zt!==xe||Ct!==ft)&&(n.stencilFunc(pe,xe,ft),ct=pe,zt=xe,Ct=ft)},setOp:function(pe,xe,ft){(Ut!==pe||ce!==xe||Pe!==ft)&&(n.stencilOp(pe,xe,ft),Ut=pe,ce=xe,Pe=ft)},setLocked:function(pe){V=pe},setClear:function(pe){At!==pe&&(n.clearStencil(pe),At=pe)},reset:function(){V=!1,xt=null,ct=null,zt=null,Ct=null,Ut=null,ce=null,Pe=null,At=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],y=null,g=!1,m=null,M=null,A=null,b=null,I=null,v=null,x=null,E=new ee(0,0,0),O=0,D=!1,C=null,U=null,z=null,L=null,H=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(j)[1]),F=K>=1):j.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),F=K>=2);let at=null,lt={},Wt=n.getParameter(n.SCISSOR_BOX),Kt=n.getParameter(n.VIEWPORT),st=new yn().fromArray(Wt),dt=new yn().fromArray(Kt);function Mt(V,xt,ct,zt){let Ct=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(V,Ut),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<ct;ce++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,zt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(xt+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Ut}let Lt={};Lt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(pa),Xt(!1),kt(af),yt(n.CULL_FACE),wt(Ns);function yt(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function it(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function De(V,xt){return f[V]!==xt?(n.bindFramebuffer(V,xt),f[V]=xt,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xt),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function oe(V,xt){let ct=p,zt=!1;if(V){ct=u.get(xt),ct===void 0&&(ct=[],u.set(xt,ct));let Ct=V.textures;if(ct.length!==Ct.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,ce=Ct.length;Ut<ce;Ut++)ct[Ut]=n.COLOR_ATTACHMENT0+Ut;ct.length=Ct.length,zt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,zt=!0);zt&&n.drawBuffers(ct)}function _e(V){return y!==V?(n.useProgram(V),y=V,!0):!1}let Se={[Us]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};Se[wp]=n.MIN,Se[Rp]=n.MAX;let mt={[Cp]:n.ZERO,[Ip]:n.ONE,[Pp]:n.SRC_COLOR,[hf]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[Np]:n.DST_COLOR,[Dp]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[uf]:n.ONE_MINUS_SRC_ALPHA,[Up]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[zp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[Gp]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(V,xt,ct,zt,Ct,Ut,ce,Pe,At,pe){if(V===Ns){g===!0&&(it(n.BLEND),g=!1);return}if(g===!1&&(yt(n.BLEND),g=!0),V!==Ep){if(V!==m||pe!==D){if((M!==Us||I!==Us)&&(n.blendEquation(n.FUNC_ADD),M=Us,I=Us),pe)switch(V){case Ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case of:n.blendFunc(n.ONE,n.ONE);break;case lf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ve("WebGLState: Invalid blending: ",V);break}else switch(V){case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case of:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lf:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cf:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",V);break}A=null,b=null,v=null,x=null,E.set(0,0,0),O=0,m=V,D=pe}return}Ct=Ct||xt,Ut=Ut||ct,ce=ce||zt,(xt!==M||Ct!==I)&&(n.blendEquationSeparate(Se[xt],Se[Ct]),M=xt,I=Ct),(ct!==A||zt!==b||Ut!==v||ce!==x)&&(n.blendFuncSeparate(mt[ct],mt[zt],mt[Ut],mt[ce]),A=ct,b=zt,v=Ut,x=ce),(Pe.equals(E)===!1||At!==O)&&(n.blendColor(Pe.r,Pe.g,Pe.b,At),E.copy(Pe),O=At),m=V,D=!1}function Tt(V,xt){V.side===ai?it(n.CULL_FACE):yt(n.CULL_FACE);let ct=V.side===zn;xt&&(ct=!ct),Xt(ct),V.blending===Ia&&V.transparent===!1?wt(Ns):wt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let zt=V.stencilWrite;o.setTest(zt),zt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Jt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(V){C!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),C=V)}function kt(V){V!==Mp?(yt(n.CULL_FACE),V!==U&&(V===af?n.cullFace(n.BACK):V===Sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),U=V}function le(V){V!==z&&(F&&n.lineWidth(V),z=V)}function Jt(V,xt,ct){V?(yt(n.POLYGON_OFFSET_FILL),(L!==xt||H!==ct)&&(L=xt,H=ct,a.getReversed()&&(xt=-xt,ct=-ct),n.polygonOffset(xt,ct))):it(n.POLYGON_OFFSET_FILL)}function ue(V){V?yt(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function ne(V){V===void 0&&(V=n.TEXTURE0+W-1),at!==V&&(n.activeTexture(V),at=V)}function fe(V,xt,ct){ct===void 0&&(at===null?ct=n.TEXTURE0+W-1:ct=at);let zt=lt[ct];zt===void 0&&(zt={type:void 0,texture:void 0},lt[ct]=zt),(zt.type!==V||zt.texture!==xt)&&(at!==ct&&(n.activeTexture(ct),at=ct),n.bindTexture(V,xt||Lt[V]),zt.type=V,zt.texture=xt)}function q(){let V=lt[at];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(V){ve("WebGLState:",V)}}function re(){try{n.compressedTexImage3D(...arguments)}catch(V){ve("WebGLState:",V)}}function Te(){try{n.texSubImage2D(...arguments)}catch(V){ve("WebGLState:",V)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(V){ve("WebGLState:",V)}}function qe(){try{n.compressedTexSubImage2D(...arguments)}catch(V){ve("WebGLState:",V)}}function ie(){try{n.compressedTexSubImage3D(...arguments)}catch(V){ve("WebGLState:",V)}}function ge(){try{n.texStorage2D(...arguments)}catch(V){ve("WebGLState:",V)}}function N(){try{n.texStorage3D(...arguments)}catch(V){ve("WebGLState:",V)}}function _(){try{n.texImage2D(...arguments)}catch(V){ve("WebGLState:",V)}}function X(){try{n.texImage3D(...arguments)}catch(V){ve("WebGLState:",V)}}function vt(V){return d[V]!==void 0?d[V]:n.getParameter(V)}function gt(V,xt){d[V]!==xt&&(n.pixelStorei(V,xt),d[V]=xt)}function Rt(V){st.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),st.copy(V))}function Dt(V){dt.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),dt.copy(V))}function ht(V,xt){let ct=c.get(xt);ct===void 0&&(ct=new WeakMap,c.set(xt,ct));let zt=ct.get(V);zt===void 0&&(zt=n.getUniformBlockIndex(xt,V.name),n.uniformBlockBinding(xt,zt,zt),ct.set(V,zt))}function pt(V,xt,ct){let Ct=c.get(xt).get(V);l[Ct]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ct,ct),l[Ct]=ct)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},at=null,lt={},f={},l={},u=new WeakMap,p=[],y=null,g=!1,m=null,M=null,A=null,b=null,I=null,v=null,x=null,E=new ee(0,0,0),O=0,D=!1,C=null,U=null,z=null,L=null,H=null,st.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:yt,disable:it,bindFramebuffer:De,drawBuffers:oe,useProgram:_e,setBlending:wt,setMaterial:Tt,setFlipSided:Xt,setCullFace:kt,setLineWidth:le,setPolygonOffset:Jt,setScissorTest:ue,activeTexture:ne,bindTexture:fe,unbindTexture:q,compressedTexImage2D:Et,compressedTexImage3D:re,texImage2D:_,texImage3D:X,pixelStorei:gt,getParameter:vt,updateUBOMapping:ht,uniformBlockBinding:pt,texStorage2D:ge,texStorage3D:N,texSubImage2D:Te,texSubImage3D:Pt,compressedTexSubImage2D:qe,compressedTexSubImage3D:ie,scissor:Rt,viewport:Dt,reset:Nt}}function tM(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,y=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,_){return g?new OffscreenCanvas(N,_):go("canvas")}function M(N,_,X){let vt=1,gt=ge(N);if((gt.width>X||gt.height>X)&&(vt=X/Math.max(gt.width,gt.height)),vt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Rt=Math.floor(vt*gt.width),Dt=Math.floor(vt*gt.height);f===void 0&&(f=m(Rt,Dt));let ht=_?m(Rt,Dt):f;return ht.width=Rt,ht.height=Dt,ht.getContext("2d").drawImage(N,0,0,Rt,Dt),Me("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Rt+"x"+Dt+")."),ht}else return"data"in N&&Me("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),N;return N}function A(N){return N.generateMipmaps}function b(N){n.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(N,_,X,vt,gt,Rt=!1){if(N!==null){if(n[N]!==void 0)return n[N];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Dt;vt&&(Dt=t.get("EXT_texture_norm16"),Dt||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=_;if(_===n.RED&&(X===n.FLOAT&&(ht=n.R32F),X===n.HALF_FLOAT&&(ht=n.R16F),X===n.UNSIGNED_BYTE&&(ht=n.R8),X===n.UNSIGNED_SHORT&&Dt&&(ht=Dt.R16_EXT),X===n.SHORT&&Dt&&(ht=Dt.R16_SNORM_EXT)),_===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ht=n.R8UI),X===n.UNSIGNED_SHORT&&(ht=n.R16UI),X===n.UNSIGNED_INT&&(ht=n.R32UI),X===n.BYTE&&(ht=n.R8I),X===n.SHORT&&(ht=n.R16I),X===n.INT&&(ht=n.R32I)),_===n.RG&&(X===n.FLOAT&&(ht=n.RG32F),X===n.HALF_FLOAT&&(ht=n.RG16F),X===n.UNSIGNED_BYTE&&(ht=n.RG8),X===n.UNSIGNED_SHORT&&Dt&&(ht=Dt.RG16_EXT),X===n.SHORT&&Dt&&(ht=Dt.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ht=n.RG8UI),X===n.UNSIGNED_SHORT&&(ht=n.RG16UI),X===n.UNSIGNED_INT&&(ht=n.RG32UI),X===n.BYTE&&(ht=n.RG8I),X===n.SHORT&&(ht=n.RG16I),X===n.INT&&(ht=n.RG32I)),_===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),X===n.UNSIGNED_INT&&(ht=n.RGB32UI),X===n.BYTE&&(ht=n.RGB8I),X===n.SHORT&&(ht=n.RGB16I),X===n.INT&&(ht=n.RGB32I)),_===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),X===n.UNSIGNED_INT&&(ht=n.RGBA32UI),X===n.BYTE&&(ht=n.RGBA8I),X===n.SHORT&&(ht=n.RGBA16I),X===n.INT&&(ht=n.RGBA32I)),_===n.RGB&&(X===n.UNSIGNED_SHORT&&Dt&&(ht=Dt.RGB16_EXT),X===n.SHORT&&Dt&&(ht=Dt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),_===n.RGBA){let pt=Rt?mo:We.getTransfer(gt);X===n.FLOAT&&(ht=n.RGBA32F),X===n.HALF_FLOAT&&(ht=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ht=pt===tn?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Dt&&(ht=Dt.RGBA16_EXT),X===n.SHORT&&Dt&&(ht=Dt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function x(N,_){let X;return N?_===null||_===Vi||_===zs?X=n.DEPTH24_STENCIL8:_===Di?X=n.DEPTH32F_STENCIL8:_===La&&(X=n.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Vi||_===zs?X=n.DEPTH_COMPONENT24:_===Di?X=n.DEPTH_COMPONENT32F:_===La&&(X=n.DEPTH_COMPONENT16),X}function E(N,_){return A(N)===!0||N.isFramebufferTexture&&N.minFilter!==Xn&&N.minFilter!==ii?Math.log2(Math.max(_.width,_.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?_.mipmaps.length:1}function O(N){let _=new WeakRef(N);i.get(N).__ref=_,p.add(_),y.register(N,_,_)}function D(N){let _=i.get(N).__ref;_!==void 0&&(p.delete(_),y.unregister(_))}function C(N){z(N.target)}function U(N){L(N.target)}function z(N){N.removeEventListener("dispose",C),D(N),W(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function L(N){N.removeEventListener("dispose",U),D(N),K(N)}function H(){for(let N of p){let _=N.deref();_!==void 0&&(_.isRenderTarget===!0?L(_):z(_))}p.clear(),d.clear()}function W(N){let _=i.get(N);if(_.__webglInit===void 0)return;let X=N.source,vt=u.get(X);if(vt){let gt=vt[_.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&F(N),Object.keys(vt).length===0&&u.delete(X)}i.remove(N)}function F(N){let _=i.get(N);n.deleteTexture(_.__webglTexture);let X=N.source,vt=u.get(X);delete vt[_.__cacheKey],a.memory.textures--}function K(N){let _=i.get(N);_.__depthDisposeCallback&&_.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&z(X),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(_.__webglFramebuffer[gt]))for(let Rt=0;Rt<_.__webglFramebuffer[gt].length;Rt++)n.deleteFramebuffer(_.__webglFramebuffer[gt][Rt]);else n.deleteFramebuffer(_.__webglFramebuffer[gt]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[gt])}else{if(Array.isArray(_.__webglFramebuffer))for(let gt=0;gt<_.__webglFramebuffer.length;gt++)n.deleteFramebuffer(_.__webglFramebuffer[gt]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let gt=0;gt<_.__webglColorRenderbuffer.length;gt++)_.__webglColorRenderbuffer[gt]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[gt]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let vt=N.textures;for(let gt=0,Rt=vt.length;gt<Rt;gt++){let Dt=i.get(vt[gt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),a.memory.textures--),i.remove(vt[gt])}i.remove(N)}let j=0;function at(){j=0}function lt(){return j}function Wt(N){j=N}function Kt(){let N=j;return N>=r.maxTextures&&Me("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),j+=1,N}function st(N){let _=[];return _.push(N.wrapS),_.push(N.wrapT),_.push(N.wrapR||0),_.push(N.magFilter),_.push(N.minFilter),_.push(N.anisotropy),_.push(N.internalFormat),_.push(N.format),_.push(N.type),_.push(N.generateMipmaps),_.push(N.mipmapsAutoUpdate),_.push(N.premultiplyAlpha),_.push(N.flipY),_.push(N.unpackAlignment),_.push(N.colorSpace),_.join()}function dt(N,_){let X=i.get(N);if(N.isVideoTexture&&qe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let vt=N.image;if(vt===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(X,N,_);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+_)}function Mt(N,_){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Tt(X,N,_);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+_)}function Lt(N,_){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Tt(X,N,_);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+_)}function yt(N,_){let X=i.get(N);if(N.version>0&&X.__version!==N.version){Xt(X,N,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+_)}let it={[ma]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[yc]:n.MIRRORED_REPEAT},De={[Xn]:n.NEAREST,[Wp]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[Kc]:n.LINEAR_MIPMAP_NEAREST,[Gr]:n.LINEAR_MIPMAP_LINEAR},oe={[Zp]:n.NEVER,[wf]:n.ALWAYS,[Kp]:n.LESS,[Tf]:n.LEQUAL,[Jp]:n.EQUAL,[Af]:n.GEQUAL,[$p]:n.GREATER,[jp]:n.NOTEQUAL};function _e(N,_){if(_.type===Di&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===ii||_.magFilter===Kc||_.magFilter===Wo||_.magFilter===Gr||_.minFilter===ii||_.minFilter===Kc||_.minFilter===Wo||_.minFilter===Gr)&&Me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,it[_.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,it[_.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,it[_.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,De[_.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,De[_.minFilter]),_.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,oe[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Xn||_.minFilter!==Wo&&_.minFilter!==Gr||_.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Se(N,_){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,_.addEventListener("dispose",C),O(_));let vt=_.source,gt=u.get(vt);gt===void 0&&(gt={},u.set(vt,gt));let Rt=st(_);if(Rt!==N.__cacheKey){gt[Rt]===void 0&&(gt[Rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),gt[Rt].usedTimes++;let Dt=gt[N.__cacheKey];Dt!==void 0&&(gt[N.__cacheKey].usedTimes--,Dt.usedTimes===0&&F(_)),N.__cacheKey=Rt,N.__webglTexture=gt[Rt].texture}return X}function mt(N,_,X){return Math.floor(Math.floor(N/X)/_)}function wt(N,_,X,vt){let Rt=N.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,X,vt,_.data);else{Rt.sort((V,xt)=>V.start-xt.start);let Dt=0;for(let V=1;V<Rt.length;V++){let xt=Rt[Dt],ct=Rt[V],zt=xt.start+xt.count,Ct=mt(ct.start,_.width,4),Ut=mt(xt.start,_.width,4);ct.start<=zt+1&&Ct===Ut&&mt(ct.start+ct.count-1,_.width,4)===Ct?xt.count=Math.max(xt.count,ct.start+ct.count-xt.start):(++Dt,Rt[Dt]=ct)}Rt.length=Dt+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let V=0,xt=Rt.length;V<xt;V++){let ct=Rt[V],zt=Math.floor(ct.start/4),Ct=Math.ceil(ct.count/4),Ut=zt%_.width,ce=Math.floor(zt/_.width),Pe=Ct,At=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,ce),e.texSubImage2D(n.TEXTURE_2D,0,Ut,ce,Pe,At,X,vt,_.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function Tt(N,_,X){let vt=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(vt=n.TEXTURE_3D);let gt=Se(N,_),Rt=_.source;e.bindTexture(vt,N.__webglTexture,n.TEXTURE0+X);let Dt=i.get(Rt);if(Rt.version!==Dt.__version||gt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let At=We.getPrimaries(We.workingColorSpace),pe=_.colorSpace===Vr?null:We.getPrimaries(_.colorSpace),xe=_.colorSpace===Vr||At===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let pt=M(_.image,!1,r.maxTextureSize);pt=ie(_,pt);let Nt=s.convert(_.format,_.colorSpace),V=s.convert(_.type),xt=v(_.internalFormat,Nt,V,_.normalized,_.colorSpace,_.isVideoTexture);_e(vt,_);let ct,zt=_.mipmaps,Ct=_.isVideoTexture!==!0,Ut=Dt.__version===void 0||gt===!0,ce=Rt.dataReady,Pe=E(_,pt);if(_.isDepthTexture)xt=x(_.format===Hr,_.type),Ut&&(Ct?e.texStorage2D(n.TEXTURE_2D,1,xt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,xt,pt.width,pt.height,0,Nt,V,null));else if(_.isDataTexture)if(zt.length>0){Ct&&Ut&&e.texStorage2D(n.TEXTURE_2D,Pe,xt,zt[0].width,zt[0].height);for(let At=0,pe=zt.length;At<pe;At++)ct=zt[At],Ct?ce&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,ct.width,ct.height,Nt,V,ct.data):e.texImage2D(n.TEXTURE_2D,At,xt,ct.width,ct.height,0,Nt,V,ct.data);_.generateMipmaps=!1}else Ct?(Ut&&e.texStorage2D(n.TEXTURE_2D,Pe,xt,pt.width,pt.height),ce&&wt(_,pt,Nt,V)):e.texImage2D(n.TEXTURE_2D,0,xt,pt.width,pt.height,0,Nt,V,pt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ct&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,xt,zt[0].width,zt[0].height,pt.depth);for(let At=0,pe=zt.length;At<pe;At++)if(ct=zt[At],_.format!==Xi)if(Nt!==null)if(Ct){if(ce)if(_.layerUpdates.size>0){let xe=kf(ct.width,ct.height,_.format,_.type);for(let ft of _.layerUpdates){let Qe=ct.data.subarray(ft*xe/ct.data.BYTES_PER_ELEMENT,(ft+1)*xe/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,ft,ct.width,ct.height,1,Nt,Qe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,ct.width,ct.height,pt.depth,Nt,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,xt,ct.width,ct.height,pt.depth,0,ct.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?ce&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,ct.width,ct.height,pt.depth,Nt,V,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,xt,ct.width,ct.height,pt.depth,0,Nt,V,ct.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ct&&Ut&&e.texStorage2D(n.TEXTURE_2D,Pe,xt,zt[0].width,zt[0].height);for(let At=0,pe=zt.length;At<pe;At++)ct=zt[At],_.format!==Xi?Nt!==null?Ct?ce&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,ct.width,ct.height,Nt,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,At,xt,ct.width,ct.height,0,ct.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?ce&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,ct.width,ct.height,Nt,V,ct.data):e.texImage2D(n.TEXTURE_2D,At,xt,ct.width,ct.height,0,Nt,V,ct.data)}else if(_.isDataArrayTexture)if(Ct){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,xt,pt.width,pt.height,pt.depth),ce)if(_.layerUpdates.size>0){let At=kf(pt.width,pt.height,_.format,_.type);for(let pe of _.layerUpdates){let xe=pt.data.subarray(pe*At/pt.data.BYTES_PER_ELEMENT,(pe+1)*At/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,pt.width,pt.height,1,Nt,V,xe)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Nt,V,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,pt.width,pt.height,pt.depth,0,Nt,V,pt.data);else if(_.isData3DTexture)Ct?(Ut&&e.texStorage3D(n.TEXTURE_3D,Pe,xt,pt.width,pt.height,pt.depth),ce&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Nt,V,pt.data)):e.texImage3D(n.TEXTURE_3D,0,xt,pt.width,pt.height,pt.depth,0,Nt,V,pt.data);else if(_.isFramebufferTexture){if(Ut)if(Ct)e.texStorage2D(n.TEXTURE_2D,Pe,xt,pt.width,pt.height);else{let At=pt.width,pe=pt.height;for(let xe=0;xe<Pe;xe++)e.texImage2D(n.TEXTURE_2D,xe,xt,At,pe,0,Nt,V,null),At>>=1,pe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let At=n.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),pt.parentNode!==At){At.appendChild(pt),d.add(_),At.onpaint=pe=>{let xe=pe.changedElements;for(let ft of d)xe.includes(ft.image)&&(ft.needsUpdate=!0)},At.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pt);else{let xe=n.RGBA,ft=n.RGBA,Qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,xe,ft,Qe,pt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Ct&&Ut){let At=ge(zt[0]);e.texStorage2D(n.TEXTURE_2D,Pe,xt,At.width,At.height)}for(let At=0,pe=zt.length;At<pe;At++)ct=zt[At],Ct?ce&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Nt,V,ct):e.texImage2D(n.TEXTURE_2D,At,xt,Nt,V,ct);_.generateMipmaps=!1}else if(Ct){if(Ut){let At=ge(pt);e.texStorage2D(n.TEXTURE_2D,Pe,xt,At.width,At.height)}ce&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,V,pt)}else e.texImage2D(n.TEXTURE_2D,0,xt,Nt,V,pt);A(_)&&_.mipmapsAutoUpdate===!0&&b(vt),Dt.__version=Rt.version,_.onUpdate&&_.onUpdate(_)}N.__version=_.version}function Xt(N,_,X){if(_.image.length!==6)return;let vt=Se(N,_),gt=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let Rt=i.get(gt);if(gt.version!==Rt.__version||vt===!0){e.activeTexture(n.TEXTURE0+X);let Dt=We.getPrimaries(We.workingColorSpace),ht=_.colorSpace===Vr?null:We.getPrimaries(_.colorSpace),pt=_.colorSpace===Vr||Dt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Nt=_.isCompressedTexture||_.image[0].isCompressedTexture,V=_.image[0]&&_.image[0].isDataTexture,xt=[];for(let ft=0;ft<6;ft++)!Nt&&!V?xt[ft]=M(_.image[ft],!0,r.maxCubemapSize):xt[ft]=V?_.image[ft].image:_.image[ft],xt[ft]=ie(_,xt[ft]);let ct=xt[0],zt=s.convert(_.format,_.colorSpace),Ct=s.convert(_.type),Ut=v(_.internalFormat,zt,Ct,_.normalized,_.colorSpace),ce=_.isVideoTexture!==!0,Pe=Rt.__version===void 0||vt===!0,At=gt.dataReady,pe=E(_,ct);_e(n.TEXTURE_CUBE_MAP,_);let xe;if(_.isDepthTexture){if(Ut=x(_.format===Hr,_.type),Pe)if(ce)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ut,ct.width,ct.height);else for(let ft=0;ft<6;ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ut,ct.width,ct.height,0,zt,Ct,null)}else if(Nt){ce&&Pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Ut,ct.width,ct.height);for(let ft=0;ft<6;ft++){xe=xt[ft].mipmaps;for(let Qe=0;Qe<xe.length;Qe++){let Cn=xe[Qe];_.format!==Xi?zt!==null?ce?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Qe,0,0,Cn.width,Cn.height,zt,Cn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Qe,Ut,Cn.width,Cn.height,0,Cn.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Qe,0,0,Cn.width,Cn.height,zt,Ct,Cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Qe,Ut,Cn.width,Cn.height,0,zt,Ct,Cn.data)}}}else{if(xe=_.mipmaps,ce&&Pe){xe.length>0&&pe++;let ft=ge(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Ut,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(V){ce?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,xt[ft].width,xt[ft].height,zt,Ct,xt[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ut,xt[ft].width,xt[ft].height,0,zt,Ct,xt[ft].data);for(let Qe=0;Qe<xe.length;Qe++){let ji=xe[Qe].image[ft].image;ce?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Qe+1,0,0,ji.width,ji.height,zt,Ct,ji.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Qe+1,Ut,ji.width,ji.height,0,zt,Ct,ji.data)}}else{ce?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,zt,Ct,xt[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ut,zt,Ct,xt[ft]);for(let Qe=0;Qe<xe.length;Qe++){let Cn=xe[Qe];ce?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Qe+1,0,0,zt,Ct,Cn.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Qe+1,Ut,zt,Ct,Cn.image[ft])}}}A(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Rt.__version=gt.version,_.onUpdate&&_.onUpdate(_)}N.__version=_.version}function kt(N,_,X,vt,gt,Rt){let Dt=s.convert(X.format,X.colorSpace),ht=s.convert(X.type),pt=v(X.internalFormat,Dt,ht,X.normalized,X.colorSpace),Nt=i.get(_),V=i.get(X);if(V.__renderTarget=_,!Nt.__hasExternalTextures){let xt=Math.max(1,_.width>>Rt),ct=Math.max(1,_.height>>Rt);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,Rt,pt,xt,ct,_.depth,0,Dt,ht,null):e.texImage2D(gt,Rt,pt,xt,ct,0,Dt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Pt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,gt,V.__webglTexture,0,Te(_)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,gt,V.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(N,_,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),_.depthBuffer){let vt=_.depthTexture,gt=vt&&vt.isDepthTexture?vt.type:null,Rt=x(_.stencilBuffer,gt),Dt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(_),Rt,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(_),Rt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,N)}else{let vt=_.textures;for(let gt=0;gt<vt.length;gt++){let Rt=vt[gt],Dt=s.convert(Rt.format,Rt.colorSpace),ht=s.convert(Rt.type),pt=v(Rt.internalFormat,Dt,ht,Rt.normalized,Rt.colorSpace);Pt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(_),pt,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(_),pt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,pt,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(N,_,X){let vt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=i.get(_.depthTexture);gt.__renderTarget=_;let Rt=vt?_.depthTexture.image[0]:_.depthTexture.image;(!gt.__webglTexture||Rt.width!==_.width||Rt.height!==_.height)&&(Rt.width=_.width,Rt.height=_.height,_.depthTexture.needsUpdate=!0),vt?yt(_.depthTexture,0):dt(_.depthTexture,0);let Dt=gt.__webglTexture,ht=Te(_),pt=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,Nt=_.depthTexture.format===Hr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ur)Pt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,pt,Dt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,pt,Dt,0);else if(_.depthTexture.format===Hr)Pt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,pt,Dt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,pt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(N){let _=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==N.depthTexture){let vt=N.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),vt){let gt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,vt.removeEventListener("dispose",gt)};vt.addEventListener("dispose",gt),_.__depthDisposeCallback=gt}_.__boundDepthTexture=vt}if(N.depthTexture&&!_.__autoAllocateDepthBuffer)if(X)for(let vt=0;vt<6;vt++)Jt(_.__webglFramebuffer[vt],N,vt);else N.texture.mipmaps.length>0?Jt(_.__webglFramebuffer[0],N,0):Jt(_.__webglFramebuffer,N,0);else if(X){_.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[vt]),_.__webglDepthbuffer[vt]===void 0)_.__webglDepthbuffer[vt]=n.createRenderbuffer(),le(_.__webglDepthbuffer[vt],N,!1);else{let gt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=_.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,Rt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),le(_.__webglDepthbuffer,N,!1);else{let gt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(N,_,X){let vt=i.get(N);_!==void 0&&kt(vt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ue(N)}function fe(N){let _=N.texture,X=i.get(N),vt=i.get(_);N.addEventListener("dispose",U),O(N);let gt=N.textures,Rt=N.isWebGLCubeRenderTarget===!0,Dt=gt.length>1;if(Dt||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=_.version,a.memory.textures++),Rt){X.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(_.mipmaps.length>0){X.__webglFramebuffer[ht]=[];for(let pt=0;pt<_.mipmaps.length;pt++)X.__webglFramebuffer[ht][pt]=n.createFramebuffer()}else X.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(_.mipmaps.length>0){X.__webglFramebuffer=[];for(let ht=0;ht<_.mipmaps.length;ht++)X.__webglFramebuffer[ht]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let ht=0,pt=gt.length;ht<pt;ht++){let Nt=i.get(gt[ht]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Pt(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ht=0;ht<gt.length;ht++){let pt=gt[ht];X.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ht]);let Nt=s.convert(pt.format,pt.colorSpace),V=s.convert(pt.type),xt=v(pt.internalFormat,Nt,V,pt.normalized,pt.colorSpace,N.isXRRenderTarget===!0),ct=Te(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,xt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,X.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),le(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),_e(n.TEXTURE_CUBE_MAP,_);for(let ht=0;ht<6;ht++)if(_.mipmaps.length>0)for(let pt=0;pt<_.mipmaps.length;pt++)kt(X.__webglFramebuffer[ht][pt],N,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,pt);else kt(X.__webglFramebuffer[ht],N,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);A(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let ht=0,pt=gt.length;ht<pt;ht++){let Nt=gt[ht],V=i.get(Nt),xt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,V.__webglTexture),_e(xt,Nt),kt(X.__webglFramebuffer,N,Nt,n.COLOR_ATTACHMENT0+ht,xt,0),A(Nt)&&b(xt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ht=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,vt.__webglTexture),_e(ht,_),_.mipmaps.length>0)for(let pt=0;pt<_.mipmaps.length;pt++)kt(X.__webglFramebuffer[pt],N,_,n.COLOR_ATTACHMENT0,ht,pt);else kt(X.__webglFramebuffer,N,_,n.COLOR_ATTACHMENT0,ht,0);A(_)?b(ht):_.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ue(N)}function q(N){let _=N.textures;for(let X=0,vt=_.length;X<vt;X++){let gt=_[X];if(A(gt)&&gt.mipmapsAutoUpdate===!0){let Rt=I(N),Dt=i.get(gt).__webglTexture;e.bindTexture(Rt,Dt),b(Rt),e.unbindTexture()}}}let Et=[];function re(N){if(N.samples>0){if(Pt(N)===!1){let _=N.textures,X=N.width,vt=N.height,gt=n.COLOR_BUFFER_BIT,Rt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(N),ht=_.length>1;if(ht)for(let Nt=0;Nt<_.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<_.length;Nt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let V=i.get(_[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,X,vt,0,0,X,vt,gt,n.NEAREST),l===!0&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+Nt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Et.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Nt=0;Nt<_.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let V=i.get(_[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,V,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let _=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Te(N){return Math.min(r.maxSamples,N.samples)}function Pt(N){let _=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function qe(N){let _=a.render.frame;h.get(N)!==_&&(h.set(N,_),N.update())}function ie(N,_){let X=N.colorSpace,vt=N.format,gt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==po&&X!==Vr&&(We.getTransfer(X)===tn?(vt!==Xi||gt!==ui)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",X)),_}function ge(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=at,this.getTextureUnits=lt,this.setTextureUnits=Wt,this.setTexture2D=dt,this.setTexture2DArray=Mt,this.setTexture3D=Lt,this.setTextureCube=yt,this.rebindTextures=ne,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Pt,this.dispose=H}function eM(n,t){function e(i,r=Vr){let s,a=We.getTransfer(r);if(i===ui)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return n.BYTE;if(i===vf)return n.SHORT;if(i===La)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===Wi)return n.HALF_FLOAT;if(i===bf)return n.ALPHA;if(i===Ef)return n.RGB;if(i===Xi)return n.RGBA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===Qc)return n.RED;if(i===th)return n.RED_INTEGER;if(i===fs)return n.RG;if(i===eh)return n.RG_INTEGER;if(i===nh)return n.RGBA_INTEGER;if(i===Xo||i===Yo||i===qo||i===Zo)if(a===tn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===rh||i===sh||i===ah)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ih)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===lh||i===ch||i===hh||i===uh||i===Ko||i===fh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===oh||i===lh)return a===tn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ch)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hh)return s.COMPRESSED_R11_EAC;if(i===uh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ko)return s.COMPRESSED_RG11_EAC;if(i===fh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===xh||i===yh||i===_h||i===vh||i===Mh||i===Sh||i===bh||i===Eh||i===Th||i===Ah)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return a===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Rh||i===Ch)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===wh)return a===tn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ih||i===Ph||i===Jo||i===Lh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ih)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ph)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var nM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iM=`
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

}`,Zf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fr({vertexShader:nM,fragmentShader:iM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kf=class extends or{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,y=typeof XRWebGLBinding<"u",g=new Zf,m={},M=e.getContextAttributes(),A=null,b=null,I=[],v=[],x=new St,E=null,O=null,D=new Dn;D.viewport=new yn;let C=new Dn;C.viewport=new yn;let U=[D,C],z=new Wc,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let dt=I[st];return dt===void 0&&(dt=new va,I[st]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(st){let dt=I[st];return dt===void 0&&(dt=new va,I[st]=dt),dt.getGripSpace()},this.getHand=function(st){let dt=I[st];return dt===void 0&&(dt=new va,I[st]=dt),dt.getHandSpace()};function W(st){let dt=v.indexOf(st.inputSource);if(dt===-1)return;let Mt=I[dt];Mt!==void 0&&(Mt.update(st.inputSource,st.frame,c||a),Mt.dispatchEvent({type:st.type,data:st.inputSource}))}function F(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",K);for(let st=0;st<I.length;st++){let dt=v[st];dt!==null&&(v[st]=null,I[st].disconnect(dt))}L=null,H=null,g.reset();for(let st in m)delete m[st];if(t.setRenderTarget(A),u=null,f=null,d=null,r=null,b=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),O!==null){let st=O.camera;st.fov=O.fov,st.zoom=O.zoom,st.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){s=st,i.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,i.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(st){if(r=st,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",F),r.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Lt=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?Hr:Ur,Lt=M.stencil?zs:Vi);let it={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(it),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Mi(f.textureWidth,f.textureHeight,{format:Xi,type:ui,depthTexture:new zr(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,Mt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Mi(u.framebufferWidth,u.framebufferHeight,{format:Xi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Kt.setContext(r),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(st){for(let dt=0;dt<st.removed.length;dt++){let Mt=st.removed[dt],Lt=v.indexOf(Mt);Lt>=0&&(v[Lt]=null,I[Lt].disconnect(Mt))}for(let dt=0;dt<st.added.length;dt++){let Mt=st.added[dt],Lt=v.indexOf(Mt);if(Lt===-1){for(let it=0;it<I.length;it++)if(it>=v.length){v.push(Mt),Lt=it;break}else if(v[it]===null){v[it]=Mt,Lt=it;break}if(Lt===-1)break}let yt=I[Lt];yt&&yt.connect(Mt)}}function j(st,dt){dt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(dt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(r===null)return;let dt=st.near,Mt=st.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),z.near=C.near=D.near=dt,z.far=C.far=D.far=Mt,(L!==z.near||H!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,H=z.far),z.layers.mask=st.layers.mask|6,D.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;let Lt=st.parent,yt=z.cameras;j(z,Lt);for(let it=0;it<yt.length;it++)j(yt[it],Lt);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&st.isPerspectiveCamera&&(O={camera:st,fov:st.fov,zoom:st.zoom}),at(st,z,Lt)};function at(st,dt,Mt){Mt===null?st.matrix.copy(dt.matrixWorld):(st.matrix.copy(Mt.matrixWorld),st.matrix.invert(),st.matrix.multiply(dt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(dt.projectionMatrix),st.projectionMatrixInverse.copy(dt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=vc*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(st){return m[st]};let lt=null;function Wt(st,dt){if(h=dt.getViewerPose(c||a),p=dt,h!==null){let Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Lt=!1;Mt.length!==z.cameras.length&&(z.cameras.length=0,Lt=!0);for(let oe=0;oe<Mt.length;oe++){let _e=Mt[oe],Se=null;if(u!==null)Se=u.getViewport(_e);else{let wt=d.getViewSubImage(f,_e);Se=wt.viewport,oe===0&&(t.setRenderTargetTextures(b,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(b))}let mt=U[oe];mt===void 0&&(mt=new Dn,mt.layers.enable(oe),mt.viewport=new yn,U[oe]=mt),mt.matrix.fromArray(_e.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(_e.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Se.x,Se.y,Se.width,Se.height),oe===0&&(z.matrix.copy(mt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Lt===!0&&z.cameras.push(mt)}let yt=r.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let oe=d.getDepthInformation(Mt[0]);oe&&oe.isValid&&oe.texture&&g.init(oe,r.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let oe=0;oe<Mt.length;oe++){let _e=Mt[oe].camera;if(_e){let Se=m[_e];Se||(Se=new Ao,m[_e]=Se);let mt=d.getCameraImage(_e);Se.sourceTexture=mt}}}}for(let Mt=0;Mt<I.length;Mt++){let Lt=v[Mt],yt=I[Mt];Lt!==null&&yt!==void 0&&yt.update(Lt,dt,c||a)}lt&&lt(st,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Kt=new U0;Kt.setAnimationLoop(Wt),this.setAnimationLoop=function(st){lt=st},this.dispose=function(){}}},rM=new Ze,Y0=new we;Y0.set(-1,0,0,0,1,0,0,0,1);function sM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Pf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===zn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===zn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),A=M.envMap,b=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Y0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function aM(n,t,e,i){let r={},s={};function a(M,A){let b=A.program;i.uniformBlockBinding(M,b,r[M.id])}function o(M,A){let b=r[M.id];b===void 0&&(p(M),b=l(M),r[M.id]=b,M.addEventListener("dispose",g));let I=A.program;i.updateUBOMapping(M,I);let v=t.render.frame;s[M.id]!==v&&(c(M),s[M.id]=v)}function l(M){let A=n.createBuffer(),b=M.__size,I=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,I),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(M){let A=r[M.id],b=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let v=0,x=b.length;v<x;v++){let E=b[v];if(Array.isArray(E))for(let O=0,D=E.length;O<D;O++)h(E[O],v,O,I);else h(E,v,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,A,b,I){if(f(M,A,b,I)===!0){let v=M.__offset,x=M.value;if(Array.isArray(x)){let E=0;for(let O=0;O<x.length;O++){let D=x[O],C=y(D,!0);d(D,M.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,M.__data)}}function d(M,A,b){typeof M=="number"||typeof M=="boolean"?A[b]=M:M.isMatrix3?(A[b]=M.elements[0],A[b+1]=M.elements[1],A[b+2]=M.elements[2],A[b+3]=0,A[b+4]=M.elements[3],A[b+5]=M.elements[4],A[b+6]=M.elements[5],A[b+7]=0,A[b+8]=M.elements[6],A[b+9]=M.elements[7],A[b+10]=M.elements[8],A[b+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-b),b):M.toArray(A,b)}function f(M,A,b,I){let v=M.value,x=A+"_"+b;if(Array.isArray(v)){I[x]===void 0&&(I[x]=[]);let E=I[x],O=!1;for(let D=0;D<v.length;D++)u(v[D],E,D)===!0&&(O=!0);return O}return u(v,I,x)}function u(M,A,b){if(A[b]===void 0)return typeof M=="number"||typeof M=="boolean"?A[b]=M:ArrayBuffer.isView(M)?A[b]=M.slice():A[b]=M.clone(),!0;{let I=A[b];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return A[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function p(M){let A=M.uniforms,b=0,I=16;for(let x=0,E=A.length;x<E;x++){let O=Array.isArray(A[x])?A[x]:[A[x]];for(let D=0,C=O.length;D<C;D++){let U=O[D],z=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(A[x])||Array.isArray(U.value),H=b;for(let F=0,K=z.length;F<K;F++){let j=z[F],at=y(j,L),lt=b%I,Wt=lt%at.boundary,Kt=lt+Wt;b+=Wt,Kt!==0&&I-Kt<at.storage&&(b+=I-Kt),F===0&&(H=b),b+=at.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((b-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let v=b%I;return v>0&&(b+=I-v),M.__size=b,M.__cache={},this}function y(M,A){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(M){let A=M.target;A.removeEventListener("dispose",g),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:m}}var oM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mr=null;function lM(){return mr===null&&(mr=new So(oM,16,16,fs,Wi),mr.name="DFG_LUT",mr.minFilter=ii,mr.magFilter=ii,mr.wrapS=ar,mr.wrapT=ar,mr.generateMipmaps=!1,mr.needsUpdate=!0),mr}var Uh=class{constructor(t={}){let{canvas:e=Qp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ui}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=u,g=new Set([nh,eh,th]),m=new Set([ui,Vi,La,zs,$c,jc]),M=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},I=null,v=null,x=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,C=!1,U=null,z=null,L=null,H=null;this._outputColorSpace=Zn;let W=0,F=0,K=null,j=-1,at=null,lt=new yn,Wt=new yn,Kt=null,st=new ee(0),dt=0,Mt=e.width,Lt=e.height,yt=1,it=null,De=null,oe=new yn(0,0,Mt,Lt),_e=new yn(0,0,Mt,Lt),Se=!1,mt=new rs,wt=new Ec,Tt=!1,Xt=!1,kt=new Ze,le=new Y,Jt=new yn,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function fe(){return K===null?yt:1}let q=i;function Et(R,Z){return e.getContext(R,Z)}let re,Te,Pt,qe,ie,ge,N,_,X,vt,gt,Rt,Dt,ht,pt,Nt,V,xt,ct,zt,Ct,Ut,ce;try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",xe,!1),e.addEventListener("webglcontextcreationerror",ft,!1),q===null){let Z="webgl2";if(q=Et(Z,R),q===null)throw Et(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(R){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),ve("WebGLRenderer: "+R.message),R}function Pe(){re=new _v(q),re.init(),Ct=new eM(q,re),Te=new lv(q,re,t,Ct),Pt=new Q1(q,re),Te.reversedDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),z=q.createFramebuffer(),L=q.createFramebuffer(),H=q.createFramebuffer(),qe=new Sv(q),ie=new O1,ge=new tM(q,re,Pt,ie,Te,Ct,qe),N=new yv(D),_=new Ex(q),Ut=new av(q,_),X=new vv(q,_,qe,Ut),vt=new Ev(q,X,_,Ut,qe),xt=new bv(q,Te,ge),pt=new cv(ie),gt=new z1(D,N,re,Te,Ut,pt),Rt=new sM(D,ie),Dt=new G1,ht=new q1(re),V=new sv(D,N,Pt,vt,p,l),Nt=new j1(D,vt,Te),ce=new aM(q,qe,Te,Pt),ct=new ov(q,re,qe),zt=new Mv(q,re,qe),qe.programs=gt.programs,D.capabilities=Te,D.extensions=re,D.properties=ie,D.renderLists=Dt,D.shadowMap=Nt,D.state=Pt,D.info=qe}y!==ui&&(O=new Av(y,e.width,e.height,o,r,s));let At=new Kf(D,q);this.xr=At,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(R){R!==void 0&&(yt=R,this.setSize(Mt,Lt,!1))},this.getSize=function(R){return R.set(Mt,Lt)},this.setSize=function(R,Z,ot=!0){if(At.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=R,Lt=Z,e.width=Math.floor(R*yt),e.height=Math.floor(Z*yt),ot===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(Mt*yt,Lt*yt).floor()},this.setDrawingBufferSize=function(R,Z,ot){Mt=R,Lt=Z,yt=ot,e.width=Math.floor(R*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,R,Z)},this.setEffects=function(R){if(y===ui){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Z=0;Z<R.length;Z++)if(R[Z].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(lt)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,Z,ot,Q){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,Z,ot,Q),Pt.viewport(lt.copy(oe).multiplyScalar(fe()).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,Z,ot,Q){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,Z,ot,Q),Pt.scissor(Wt.copy(_e).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){Pt.setScissorTest(Se=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){De=R},this.getClearColor=function(R){return R.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,ot=!0){let Q=0;if(R){let nt=!1;if(K!==null){let Gt=K.texture.format;nt=g.has(Gt)}if(nt){let Gt=K.texture.type,jt=m.has(Gt),Ot=V.getClearColor(),Yt=V.getClearAlpha(),se=Ot.r,Ae=Ot.g,ze=Ot.b;jt?(M[0]=se,M[1]=Ae,M[2]=ze,M[3]=Yt,q.clearBufferuiv(q.COLOR,0,M)):(A[0]=se,A[1]=Ae,A[2]=ze,A[3]=Yt,q.clearBufferiv(q.COLOR,0,A))}else Q|=q.COLOR_BUFFER_BIT}Z&&(Q|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(Q|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&q.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),V.dispose(),Dt.dispose(),ht.dispose(),ge.dispose(),ie.dispose(),N.dispose(),vt.dispose(),X.dispose(),Ut.dispose(),ce.dispose(),gt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Ys),At.removeEventListener("sessionend",Ms),Qi.stop()};function pe(R){R.preventDefault(),xo("WebGLRenderer: Context Lost."),C=!0}function xe(){xo("WebGLRenderer: Context Restored."),C=!1;let R=qe.autoReset,Z=Nt.enabled,ot=Nt.autoUpdate,Q=Nt.needsUpdate,nt=Nt.type;Pe(),qe.autoReset=R,Nt.enabled=Z,Nt.autoUpdate=ot,Nt.needsUpdate=Q,Nt.type=nt}function ft(R){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Qe(R){let Z=R.target;Z.removeEventListener("dispose",Qe),Cn(Z)}function Cn(R){ji(R),ie.remove(R)}function ji(R){let Z=ie.get(R).programs;Z!==void 0&&(Z.forEach(function(ot){gt.releaseProgram(ot)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ot,Q,nt,Gt){Z===null&&(Z=ue);let jt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ot=uu(R,Z,ot,Q,nt);Pt.setMaterial(Q,jt);let Yt=ot.index,se=1;if(Q.wireframe===!0){if(Yt=X.getWireframeAttribute(ot),Yt===void 0)return;se=2}let Ae=ot.drawRange,ze=ot.attributes.position,$t=Ae.start*se,Oe=(Ae.start+Ae.count)*se;Gt!==null&&($t=Math.max($t,Gt.start*se),Oe=Math.min(Oe,(Gt.start+Gt.count)*se)),Yt!==null?($t=Math.max($t,0),Oe=Math.min(Oe,Yt.count)):ze!=null&&($t=Math.max($t,0),Oe=Math.min(Oe,ze.count));let xn=Oe-$t;if(xn<0||xn===1/0)return;Ut.setup(nt,Q,Ot,ot,Yt);let nn,rn=ct;if(Yt!==null&&(nn=_.get(Yt),rn=zt,rn.setIndex(nn)),nt.isMesh)Q.wireframe===!0?(Pt.setLineWidth(Q.wireframeLinewidth*fe()),rn.setMode(q.LINES)):rn.setMode(q.TRIANGLES);else if(nt.isLine){let Hn=Q.linewidth;Hn===void 0&&(Hn=1),Pt.setLineWidth(Hn*fe()),nt.isLineSegments?rn.setMode(q.LINES):nt.isLineLoop?rn.setMode(q.LINE_LOOP):rn.setMode(q.LINE_STRIP)}else nt.isPoints?rn.setMode(q.POINTS):nt.isSprite&&rn.setMode(q.TRIANGLES);if(nt.isBatchedMesh)if(re.get("WEBGL_multi_draw"))rn.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Hn=nt._multiDrawStarts,te=nt._multiDrawCounts,cn=nt._multiDrawCount,Be=Yt?_.get(Yt).bytesPerElement:1,gi=ie.get(Q).currentProgram.getUniforms();for(let kn=0;kn<cn;kn++)gi.setValue(q,"_gl_DrawID",kn),rn.render(Hn[kn]/Be,te[kn])}else if(nt.isInstancedMesh)rn.renderInstances($t,xn,nt.count);else if(ot.isInstancedBufferGeometry){let Hn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,te=Math.min(ot.instanceCount,Hn);rn.renderInstances($t,xn,te)}else rn.render($t,xn)};function bl(R,Z,ot,Q){U!==null&&R.isNodeMaterial&&U.setObject(Q,R),Tt===!0&&pt.setState(R,ot,!1),R.transparent===!0&&R.side===ai&&R.forceSinglePass===!1?(R.side=zn,R.needsUpdate=!0,Zr(R,Z,Q),R.side=us,R.needsUpdate=!0,Zr(R,Z,Q),R.side=ai):Zr(R,Z,Q)}this.compile=function(R,Z,ot=null){ot===null&&(ot=R),U!==null&&U.renderStart(R,Z,ot),v=ht.get(ot),v.init(Z),E.push(v),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(v.pushLight(nt),nt.castShadow&&v.pushShadow(nt))}),R!==ot&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(v.pushLight(nt),nt.castShadow&&v.pushShadow(nt))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),Xt=this.localClippingEnabled,Tt=pt.init(this.clippingPlanes,Xt),Tt===!0&&pt.setGlobalState(this.clippingPlanes,Z),U!==null&&Nt.render(v.state.shadowsArray,ot,Z);let Q=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Gt=nt.material;if(Gt)if(Array.isArray(Gt))for(let jt=0;jt<Gt.length;jt++){let Ot=Gt[jt];bl(Ot,ot,Z,nt),Q.add(Ot)}else bl(Gt,ot,Z,nt),Q.add(Gt)}),v=E.pop(),U!==null&&U.renderEnd(),Q},this.compileAsync=function(R,Z,ot=null){let Q=this.compile(R,Z,ot);return new Promise(nt=>{function Gt(){if(Q.forEach(function(jt){let Yt=ie.get(jt).currentProgram;(Yt===void 0||Yt.isReady())&&Q.delete(jt)}),Q.size===0){nt(R);return}setTimeout(Gt,10)}re.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let Ja=null;function cu(R){Ja&&Ja(R)}function Ys(){Qi.stop()}function Ms(){Qi.start()}let Qi=new U0;Qi.setAnimationLoop(cu),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(R){Ja=R,At.setAnimationLoop(R),R===null?Qi.stop():Qi.start()},At.addEventListener("sessionstart",Ys),At.addEventListener("sessionend",Ms),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;U!==null&&U.renderStart(R,Z);let ot=At.enabled===!0&&At.isPresenting===!0,Q=O!==null&&(K===null||ot)&&O.begin(D,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(Z),Z=At.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,Z,K),v=ht.get(R,E.length),v.init(Z),v.state.textureUnits=ge.getTextureUnits(),E.push(v),kt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?wt.setFromArrayCamera(Z):mt.setFromProjectionMatrix(kt,Pi,Z.reversedDepth),Xt=this.localClippingEnabled,Tt=pt.init(this.clippingPlanes,Xt),I=Dt.get(R,x.length),I.init(),x.push(I),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let jt=D.xr.getDepthSensingMesh();jt!==null&&qs(jt,Z,-1/0,D.sortObjects)}qs(R,Z,0,D.sortObjects),I.finish(),U!==null&&U.updateLights(v.state.lightsArray),D.sortObjects===!0&&I.sort(it,De),ne=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,ne&&V.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&pt.beginShadows();let nt=v.state.shadowsArray;if(Nt.render(nt,R,Z),Tt===!0&&pt.endShadows(),(Q&&O.hasRenderPass())===!1){let jt=I.opaque,Ot=I.transmissive;if(v.setupLights(),Z.isArrayCamera){let Yt=Z.cameras;if(Ot.length>0)for(let se=0,Ae=Yt.length;se<Ae;se++){let ze=Yt[se];Tl(jt,Ot,R,ze)}ne&&V.render(R);for(let se=0,Ae=Yt.length;se<Ae;se++){let ze=Yt[se];El(I,R,ze,ze.viewport)}}else Ot.length>0&&Tl(jt,Ot,R,Z),ne&&V.render(R),El(I,R,Z)}K!==null&&F===0&&(ge.updateMultisampleRenderTarget(K),ge.updateRenderTargetMipmap(K)),Q&&O.end(D),R.isScene===!0&&R.onAfterRender(D,R,Z),Ut.resetDefaultState(),j=-1,at=null,E.pop(),E.length>0?(v=E[E.length-1],ge.setTextureUnits(v.state.textureUnits),Tt===!0&&pt.setGlobalState(D.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,U!==null&&U.renderEnd()};function qs(R,Z,ot,Q){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){let jt=Z.isArrayCamera?wt:mt;if(!R.frustumCulled||R.intersectsFrustum(jt)){Q&&Jt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(kt);let Ot=vt.update(R),Yt=R.material;Yt.visible&&I.push(R,Ot,Yt,ot,Jt.z,null,Z)}}else if(R.isMesh||R.isLine||R.isPoints){let jt=Z.isArrayCamera?wt:mt;if(!R.frustumCulled||R.intersectsFrustum(jt)){let Ot=vt.update(R),Yt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Jt.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Jt.copy(Ot.boundingSphere.center)),Jt.applyMatrix4(R.matrixWorld).applyMatrix4(kt)),Array.isArray(Yt)){let se=Ot.groups;for(let Ae=0,ze=se.length;Ae<ze;Ae++){let $t=se[Ae],Oe=Yt[$t.materialIndex];Oe&&Oe.visible&&I.push(R,Ot,Oe,ot,Jt.z,$t,Z)}}else Yt.visible&&I.push(R,Ot,Yt,ot,Jt.z,null,Z)}}}let Gt=R.children;for(let jt=0,Ot=Gt.length;jt<Ot;jt++)qs(Gt[jt],Z,ot,Q)}function El(R,Z,ot,Q){let{opaque:nt,transmissive:Gt,transparent:jt}=R;v.setupLightsView(ot),Tt===!0&&pt.setGlobalState(D.clippingPlanes,ot),Q&&Pt.viewport(lt.copy(Q)),nt.length>0&&Ss(nt,Z,ot),Gt.length>0&&Ss(Gt,Z,ot),jt.length>0&&Ss(jt,Z,ot),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Tl(R,Z,ot,Q){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let $t=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new Mi(1,1,{generateMipmaps:!0,type:$t?Wi:ui,minFilter:Gr,samples:Math.max(4,Te.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let Gt=v.state.transmissionRenderTarget[Q.id],jt=Q.viewport||lt;Gt.setSize(jt.z*D.transmissionResolutionScale,jt.w*D.transmissionResolutionScale);let Ot=D.getRenderTarget(),Yt=D.getActiveCubeFace(),se=D.getActiveMipmapLevel();D.setRenderTarget(Gt),D.getClearColor(st),dt=D.getClearAlpha(),dt<1&&D.setClearColor(16777215,.5),D.clear(),ne&&V.render(ot);let Ae=D.toneMapping;D.toneMapping=pr;let ze=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),Tt===!0&&pt.setGlobalState(D.clippingPlanes,Q),Ss(R,ot,Q),ge.updateMultisampleRenderTarget(Gt),ge.updateRenderTargetMipmap(Gt),re.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Oe=0,xn=Z.length;Oe<xn;Oe++){let nn=Z[Oe],{object:rn,geometry:Hn,material:te,group:cn}=nn;if(te.side===ai&&rn.layers.test(Q.layers)){let Be=te.side;te.side=zn,te.needsUpdate=!0,Al(rn,ot,Q,Hn,te,cn),te.side=Be,te.needsUpdate=!0,$t=!0}}$t===!0&&(ge.updateMultisampleRenderTarget(Gt),ge.updateRenderTargetMipmap(Gt))}D.setRenderTarget(Ot,Yt,se),D.setClearColor(st,dt),ze!==void 0&&(Q.viewport=ze),D.toneMapping=Ae}function Ss(R,Z,ot){let Q=Z.isScene===!0?Z.overrideMaterial:null;for(let nt=0,Gt=R.length;nt<Gt;nt++){let jt=R[nt],{object:Ot,geometry:Yt,group:se}=jt,Ae=jt.material;Ae.allowOverride===!0&&Q!==null&&(Ae=Q),Ot.layers.test(ot.layers)&&Al(Ot,Z,ot,Yt,Ae,se)}}function Al(R,Z,ot,Q,nt,Gt){U!==null&&nt.isNodeMaterial&&U.setObject(R,nt),R.onBeforeRender(D,Z,ot,Q,nt,Gt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(D,Z,ot,Q,R,Gt),nt.transparent===!0&&nt.side===ai&&nt.forceSinglePass===!1?(nt.side=zn,nt.needsUpdate=!0,D.renderBufferDirect(ot,Z,Q,nt,R,Gt),nt.side=us,nt.needsUpdate=!0,D.renderBufferDirect(ot,Z,Q,nt,R,Gt),nt.side=ai):D.renderBufferDirect(ot,Z,Q,nt,R,Gt),R.onAfterRender(D,Z,ot,Q,nt,Gt)}function wl(R){let Z=0;for(let ot of R)ot.texture!==null&&Z++;return Z}function Zr(R,Z,ot){Z.isScene!==!0&&(Z=ue);let Q=ie.get(R),nt=v.state.lights,Gt=v.state.shadowsArray,jt=nt.state.version,Ot=gt.getParameters(R,nt.state,Gt,Z,ot,v.state.lightProbeGridArray),Yt=gt.getProgramCacheKey(Ot),se=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Z.environment:null,Q.fog=Z.fog;let Ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=N.get(R.envMap||Q.environment,Ae),Q.envMapRotation=Q.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,se===void 0&&(R.addEventListener("dispose",Qe),se=new Map,Q.programs=se,Q.programVariants=new Map);let ze=se.get(Yt);if(ze!==void 0){if(Q.currentProgram===ze&&Q.lightsStateVersion===jt)return Cl(R,Ot),ze}else Ot.uniforms=gt.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,ot,Ot),R.onBeforeCompile(Ot,D),ze=gt.acquireProgram(Ot,Yt),se.set(Yt,ze),Q.uniforms=Ot.uniforms;let $t=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=pt.uniform),Cl(R,Ot),Q.needsLights=fu(R),Q.lightsStateVersion=jt,Q.needsLights&&($t.ambientLightColor.value=nt.state.ambient,$t.lightProbe.value=nt.state.probe,$t.sunLights.value=nt.state.sun,$t.sunLightShadows.value=nt.state.sunShadow,$t.directionalLights.value=nt.state.directional,$t.directionalLightShadows.value=nt.state.directionalShadow,$t.spotLights.value=nt.state.spot,$t.spotLightShadows.value=nt.state.spotShadow,$t.rectAreaLights.value=nt.state.rectArea,$t.ltc_1.value=nt.state.rectAreaLTC1,$t.ltc_2.value=nt.state.rectAreaLTC2,$t.pointLights.value=nt.state.point,$t.pointLightShadows.value=nt.state.pointShadow,$t.hemisphereLights.value=nt.state.hemi,$t.sunShadowMatrix.value=nt.state.sunShadowMatrix,$t.sunShadowCascade.value=nt.state.sunShadowCascade,$t.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,$t.spotLightMatrix.value=nt.state.spotLightMatrix,$t.spotLightMap.value=nt.state.spotLightMap,$t.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=wl(v.state.lightProbeGridArray),Q.currentProgram=ze,Q.uniformsList=null,ze}function hu(R,Z,ot,Q,nt){let Gt=ie.get(R),jt=Gt.currentProgram.id+","+Q+","+nt,Ot=Gt.programVariants.get(jt);return Ot===void 0?(Ot=Zr(R,Z,ot),Gt.programVariants.set(jt,Ot)):(Gt.currentProgram=Ot,Gt.uniformsList=null,Gt.outputColorSpace=Q,Gt.toneMapping=nt),Ot}function Rl(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Da.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Cl(R,Z){let ot=ie.get(R);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function uu(R,Z,ot,Q,nt){Z.isScene!==!0&&(Z=ue),ge.resetTextureUnits();let Gt=Z.fog,jt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Z.environment:null,Ot=K===null?D.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:We.workingColorSpace,Yt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,se=N.get(Q.envMap||jt,Yt),Ae=Q.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ze=!!ot.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),$t=!!ot.morphAttributes.position,Oe=!!ot.morphAttributes.normal,xn=!!ot.morphAttributes.color,nn=pr;Q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(nn=D.toneMapping);let rn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Hn=rn!==void 0?rn.length:0,te=ie.get(Q),cn=v.state.lights;if(Tt===!0&&(Xt===!0||R!==at)){let fn=R===at&&Q.id===j;pt.setState(Q,R,fn)}let Be=!1,gi=!1;Q.version===te.__version?te.needsLights&&te.lightsStateVersion!==cn.state.version||nt.isBatchedMesh&&te.batching===!1||!nt.isBatchedMesh&&te.batching===!0||nt.isBatchedMesh&&te.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&te.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&te.instancing===!1||!nt.isInstancedMesh&&te.instancing===!0||nt.isSkinnedMesh&&te.skinning===!1||!nt.isSkinnedMesh&&te.skinning===!0||nt.isInstancedMesh&&te.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&te.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&te.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&te.instancingMorph===!1&&nt.morphTexture!==null||te.envMap!==se||Q.fog===!0&&te.fog!==Gt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==pt.numPlanes||te.numIntersection!==pt.numIntersection)||te.vertexAlphas!==Ae||te.vertexTangents!==ze||te.morphTargets!==$t||te.morphNormals!==Oe||te.morphColors!==xn||te.morphTargetsCount!==Hn||te.numLightProbeGrids!==wl(v.state.lightProbeGridArray)?Be=!0:(te.outputColorSpace!==Ot||te.toneMapping!==nn)&&(gi=!0):(Be=!0,te.__version=Q.version);let kn=te.currentProgram;(Be===!0||gi===!0)&&(kn=gi===!0?hu(Q,Z,nt,Ot,nn):Zr(Q,Z,nt),U&&Q.isNodeMaterial&&U.onUpdateProgram(Q,kn,te));let Ar=!1,tr=!1,Ci=!1,Ve=kn.getUniforms(),Nn=te.uniforms;if(Pt.useProgram(kn.program)&&(Ar=!0,tr=!0,Ci=!0),Q.id!==j&&(j=Q.id,tr=!0),Ar||at!==R){Pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ve.setValue(q,"projectionMatrix",R.projectionMatrix),Ve.setValue(q,"viewMatrix",R.matrixWorldInverse);let In=Ve.map.cameraPosition;In!==void 0&&In.setValue(q,le.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&Ve.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ve.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),at!==R&&(at=R,tr=!0,Ci=!0)}if(te.needsLights&&(cn.state.sunShadowMap.length>0&&Ve.setValue(q,"sunShadowMap",cn.state.sunShadowMap,ge),cn.state.directionalShadowMap.length>0&&Ve.setValue(q,"directionalShadowMap",cn.state.directionalShadowMap,ge),cn.state.spotShadowMap.length>0&&Ve.setValue(q,"spotShadowMap",cn.state.spotShadowMap,ge),cn.state.pointShadowMap.length>0&&Ve.setValue(q,"pointShadowMap",cn.state.pointShadowMap,ge)),nt.isSkinnedMesh){Ve.setOptional(q,nt,"bindMatrix"),Ve.setOptional(q,nt,"bindMatrixInverse");let fn=nt.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ve.setValue(q,"boneTexture",fn.boneTexture,ge))}nt.isBatchedMesh&&(Ve.setOptional(q,nt,"batchingTexture"),Ve.setValue(q,"batchingTexture",nt._matricesTexture,ge),Ve.setOptional(q,nt,"batchingIdTexture"),Ve.setValue(q,"batchingIdTexture",nt._indirectTexture,ge),Ve.setOptional(q,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ve.setValue(q,"batchingColorTexture",nt._colorsTexture,ge));let xi=ot.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&xt.update(nt,ot,kn),(tr||te.receiveShadow!==nt.receiveShadow)&&(te.receiveShadow=nt.receiveShadow,Ve.setValue(q,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Z.environment!==null&&(Nn.envMapIntensity.value=Z.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=lM()),tr){if(Ve.setValue(q,"toneMappingExposure",D.toneMappingExposure),te.needsLights&&Il(Nn,Ci),Gt&&Q.fog===!0&&Rt.refreshFogUniforms(Nn,Gt),Rt.refreshMaterialUniforms(Nn,Q,yt,Lt,v.state.transmissionRenderTarget[R.id]),te.needsLights&&te.numLightProbeGrids>0){let fn=b,In=0;for(let er of v.state.lightProbeGridArray)er.texture!==null&&(fn.textures[In]=er.texture,fn.min[In]=er.boundingBox.min,fn.max[In]=er.boundingBox.max,fn.resolution[In]=er.resolution,In++);for(let er in fn)fn[er].length=In;Nn.probesSH.value=fn.textures,Nn.probesMin.value=fn.min,Nn.probesMax.value=fn.max,Nn.probesResolution.value=fn.resolution}Da.upload(q,Rl(te),Nn,ge)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Da.upload(q,Rl(te),Nn,ge),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ve.setValue(q,"center",nt.center),Ve.setValue(q,"modelViewMatrix",nt.modelViewMatrix),Ve.setValue(q,"normalMatrix",nt.normalMatrix),Ve.setValue(q,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let fn=Q.uniformsGroups;for(let In=0,er=fn.length;In<er;In++){let Ll=fn[In];ce.update(Ll,kn),ce.bind(Ll,kn)}}return kn}function Il(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.sunLights.needsUpdate=Z,R.sunLightShadows.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function fu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,Z,ot){let Q=ie.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ie.get(R.texture).__webglTexture=Z,ie.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ot,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){let ot=ie.get(R);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,ot=0){K=R,W=Z,F=ot;let Q=null,nt=!1,Gt=!1;if(R){let Ot=ie.get(R);if(Ot.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(q.FRAMEBUFFER,Ot.__webglFramebuffer),lt.copy(R.viewport),Wt.copy(R.scissor),Kt=R.scissorTest,Pt.viewport(lt),Pt.scissor(Wt),Pt.setScissorTest(Kt),j=-1;return}else if(Ot.__webglFramebuffer===void 0)ge.setupRenderTarget(R);else if(Ot.__hasExternalTextures)ge.rebindTextures(R,ie.get(R.texture).__webglTexture,ie.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ae=R.depthTexture;if(Ot.__boundDepthTexture!==Ae){if(Ae!==null&&ie.has(Ae)&&(R.width!==Ae.image.width||R.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(R)}}let Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Gt=!0);let se=ie.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[Z])?Q=se[Z][ot]:Q=se[Z],nt=!0):R.samples>0&&ge.useMultisampledRTT(R)===!1?Q=ie.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?Q=se[ot]:Q=se,lt.copy(R.viewport),Wt.copy(R.scissor),Kt=R.scissorTest}else lt.copy(oe).multiplyScalar(yt).floor(),Wt.copy(_e).multiplyScalar(yt).floor(),Kt=Se;if(ot!==0&&(Q=z),Pt.bindFramebuffer(q.FRAMEBUFFER,Q)&&Pt.drawBuffers(R,Q),Pt.viewport(lt),Pt.scissor(Wt),Pt.setScissorTest(Kt),nt){let Ot=ie.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ot.__webglTexture,ot)}else if(Gt){let Ot=Z;for(let Yt=0;Yt<R.textures.length;Yt++){let se=ie.get(R.textures[Yt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Yt,se.__webglTexture,ot,Ot)}}else if(R!==null&&ot!==0){let Ot=ie.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ot.__webglTexture,ot)}j=-1};function Pl(R){let Z=ie.get(R);return(Z.__readFormat!==R.format||Z.__readType!==R.type)&&(Z.__readFormat=R.format,Z.__readType=R.type,Z.__formatReadable=Te.textureFormatReadable(R.format),Z.__typeReadable=Te.textureTypeReadable(R.type)),Z}this.readRenderTargetPixels=function(R,Z,ot,Q,nt,Gt,jt,Ot=0){if(!(R&&R.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){Pt.bindFramebuffer(q.FRAMEBUFFER,Yt);try{let se=R.textures[Ot],Ae=se.format,ze=se.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ot);let $t=Pl(se);if($t.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-Q&&ot>=0&&ot<=R.height-nt&&q.readPixels(Z,ot,Q,nt,Ct.convert(Ae),Ct.convert(ze),Gt)}finally{let se=K!==null?ie.get(K).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(R,Z,ot,Q,nt,Gt,jt,Ot=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(Z>=0&&Z<=R.width-Q&&ot>=0&&ot<=R.height-nt){Pt.bindFramebuffer(q.FRAMEBUFFER,Yt);let se=R.textures[Ot],Ae=se.format,ze=se.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ot);let $t=Pl(se);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Oe),q.bufferData(q.PIXEL_PACK_BUFFER,Gt.byteLength,q.STREAM_READ),q.readPixels(Z,ot,Q,nt,Ct.convert(Ae),Ct.convert(ze),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let xn=K!==null?ie.get(K).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,xn);let nn=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await e0(q,nn,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Oe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Gt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Oe),q.deleteSync(nn),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,ot=0){let Q=Math.pow(2,-ot),nt=Math.floor(R.image.width*Q),Gt=Math.floor(R.image.height*Q),jt=Z!==null?Z.x:0,Ot=Z!==null?Z.y:0;ge.setTexture2D(R,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,jt,Ot,nt,Gt),Pt.unbindTexture()},this.copyTextureToTexture=function(R,Z,ot=null,Q=null,nt=0,Gt=0){let jt,Ot,Yt,se,Ae,ze,$t,Oe,xn,nn=R.isCompressedTexture?R.mipmaps[Gt]:R.image;if(ot!==null)jt=ot.max.x-ot.min.x,Ot=ot.max.y-ot.min.y,Yt=ot.isBox3?ot.max.z-ot.min.z:1,se=ot.min.x,Ae=ot.min.y,ze=ot.isBox3?ot.min.z:0;else{let Ve=Math.pow(2,-nt);jt=Math.floor(nn.width*Ve),Ot=Math.floor(nn.height*Ve),R.isDataArrayTexture?Yt=nn.depth:R.isData3DTexture?Yt=Math.floor(nn.depth*Ve):Yt=1,se=0,Ae=0,ze=0}Q!==null?($t=Q.x,Oe=Q.y,xn=Q.z):($t=0,Oe=0,xn=0);let rn=Ct.convert(Z.format),Hn=Ct.convert(Z.type),te;Z.isData3DTexture?(ge.setTexture3D(Z,0),te=q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ge.setTexture2DArray(Z,0),te=q.TEXTURE_2D_ARRAY):(ge.setTexture2D(Z,0),te=q.TEXTURE_2D),Pt.activeTexture(q.TEXTURE0),Pt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Z.flipY),Pt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Pt.pixelStorei(q.UNPACK_ALIGNMENT,Z.unpackAlignment);let cn=Pt.getParameter(q.UNPACK_ROW_LENGTH),Be=Pt.getParameter(q.UNPACK_IMAGE_HEIGHT),gi=Pt.getParameter(q.UNPACK_SKIP_PIXELS),kn=Pt.getParameter(q.UNPACK_SKIP_ROWS),Ar=Pt.getParameter(q.UNPACK_SKIP_IMAGES);Pt.pixelStorei(q.UNPACK_ROW_LENGTH,nn.width),Pt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,nn.height),Pt.pixelStorei(q.UNPACK_SKIP_PIXELS,se),Pt.pixelStorei(q.UNPACK_SKIP_ROWS,Ae),Pt.pixelStorei(q.UNPACK_SKIP_IMAGES,ze);let tr=R.isDataArrayTexture||R.isData3DTexture,Ci=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){let Ve=ie.get(R),Nn=ie.get(Z),xi=ie.get(Ve.__renderTarget),fn=ie.get(Nn.__renderTarget);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,xi.__webglFramebuffer),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let In=0;In<Yt;In++)tr&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ie.get(R).__webglTexture,nt,ze+In),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ie.get(Z).__webglTexture,Gt,xn+In)),q.blitFramebuffer(se,Ae,se+jt,Ae+Ot,$t,Oe,$t+jt,Oe+Ot,q.DEPTH_BUFFER_BIT,q.NEAREST);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||ie.has(R)){let Ve=ie.get(R),Nn=ie.get(Z);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,L),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,H);for(let xi=0;xi<Yt;xi++)tr?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ve.__webglTexture,nt,ze+xi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ve.__webglTexture,nt),Ci?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Nn.__webglTexture,Gt,xn+xi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Nn.__webglTexture,Gt),nt!==0?q.blitFramebuffer(se,Ae,se+jt,Ae+Ot,$t,Oe,$t+jt,Oe+Ot,q.COLOR_BUFFER_BIT,q.NEAREST):Ci?q.copyTexSubImage3D(te,Gt,$t,Oe,xn+xi,se,Ae,jt,Ot):q.copyTexSubImage2D(te,Gt,$t,Oe,se,Ae,jt,Ot);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ci?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(te,Gt,$t,Oe,xn,jt,Ot,Yt,rn,Hn,nn.data):Z.isCompressedArrayTexture?q.compressedTexSubImage3D(te,Gt,$t,Oe,xn,jt,Ot,Yt,rn,nn.data):q.texSubImage3D(te,Gt,$t,Oe,xn,jt,Ot,Yt,rn,Hn,nn):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Gt,$t,Oe,jt,Ot,rn,Hn,nn.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Gt,$t,Oe,nn.width,nn.height,rn,nn.data):q.texSubImage2D(q.TEXTURE_2D,Gt,$t,Oe,jt,Ot,rn,Hn,nn);Pt.pixelStorei(q.UNPACK_ROW_LENGTH,cn),Pt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Be),Pt.pixelStorei(q.UNPACK_SKIP_PIXELS,gi),Pt.pixelStorei(q.UNPACK_SKIP_ROWS,kn),Pt.pixelStorei(q.UNPACK_SKIP_IMAGES,Ar),Gt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&q.generateMipmap(te),Pt.unbindTexture()},this.initRenderTarget=function(R){ie.get(R).__webglFramebuffer===void 0&&ge.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ge.setTextureCube(R,0):R.isData3DTexture?ge.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ge.setTexture2DArray(R,0):ge.setTexture2D(R,0),Pt.unbindTexture()},this.resetState=function(){W=0,F=0,K=null,Pt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}};var Oh=class extends cr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fn;t.deleteAttribute("uv");let e=new dr({side:zn}),i=new dr,r=new Bo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new de(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Si(t,i,6),o=new pn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new de(t,Ua(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new de(t,Ua(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new de(t,Ua(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new de(t,Ua(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new de(t,Ua(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new de(t,Ua(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ua(n){return new si({color:0,emissive:16777215,emissiveIntensity:n})}function Fa(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new hn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in s){let d=q0(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let y=0;y<a[h].length;++y)u.push(a[h][y][f]);let p=q0(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function q0(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new Tn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);o.setComponent(f+d,p,y)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}var nl=new Y;function ki(n,t,e,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;nl.copy(t),nl[i]=0,nl.normalize();let c=.5*a/(a+o),h=1-nl.angleTo(n)/l;return Math.sign(nl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Bh=class n extends Fn{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new Y,c=new Y,h=new Y(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,y=new Y,g=.5/a;for(let m=0,M=0;m<d.length;m+=3,M+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*s,d[m+1]=h.y*Math.sign(l.y)+c.y*s,d[m+2]=h.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),u[M+0]=ki(y,c,"z","y",s,i),u[M+1]=1-ki(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),u[M+0]=1-ki(y,c,"z","y",s,i),u[M+1]=1-ki(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),u[M+0]=1-ki(y,c,"x","z",s,t),u[M+1]=ki(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),u[M+0]=1-ki(y,c,"x","z",s,t),u[M+1]=1-ki(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),u[M+0]=1-ki(y,c,"x","y",s,t),u[M+1]=1-ki(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),u[M+0]=ki(y,c,"x","y",s,t),u[M+1]=1-ki(y,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var _n=(n,t,e)=>new Y(n,t,e),Zt=(n,t={})=>new dr(Object.assign({color:n,roughness:.62,metalness:0},t)),ye=(n,t,e,i=0,r=0,s=0)=>new Fn(n,t,e).translate(i,r,s),_t=(n,t,e,i=.04)=>new Bh(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),ut=(n,t,e,i=16)=>new bn(n,t,e,i);function P(n,t,e,i=0,r=0,s=0,a=0,o=0,l=0){let c=new de(t,e);return c.position.set(i,r,s),c.rotation.set(a,o,l),n.add(c),c}function $e(n){let t=new Or;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function Ke(n,t,e=.05){return new Ls(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Ni(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let s=new Is(r);return s.colorSpace=Zn,s.anisotropy=4,i&&(s.wrapS=s.wrapT=ma),s}function Z0(n,t){let e=n.attributes.position,i=n.attributes.normal,r=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let a=Math.abs(i.getX(s)),o=Math.abs(i.getY(s)),l=Math.abs(i.getZ(s)),c=e.getX(s),h=e.getY(s),d=e.getZ(s),f,u;l>=a&&l>=o?(f=c,u=h):o>=a?(f=c,u=d):(f=d,u=h),r[s*2]=f*t,r[s*2+1]=u*t}return n.setAttribute("uv",new Tn(r,2)),n}function Ne(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(t.clone().multiply(r.matrixWorld)),e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(s),r.geometry.dispose()});let i=new Ht;return e.forEach((r,s)=>{let a=Fa(r);s.userData.kutuUv&&Z0(a,s.userData.kutuUv);let o=new de(a,s);o.castShadow=!s.transparent,o.receiveShadow=!s.transparent,i.add(o)}),i}function oi(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var J={celik:Zt(7370879,{roughness:.42,metalness:.45}),koyu:Zt(3883335,{roughness:.6,metalness:.25}),siyah:Zt(1908771,{roughness:.8}),lastik:Zt(2369322,{roughness:.92}),krom:Zt(11450044,{roughness:.35,metalness:.6}),pirinc:Zt(13279562,{roughness:.42,metalness:.5}),isin:Zt(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Zt(15327156,{roughness:.35}),stop:Zt(10238768,{roughness:.4}),kirmizi:Zt(11883066),bez:Zt(8024137,{roughness:.95}),beyaz:Zt(14015198,{roughness:.5}),pervane:new An({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})};var K0={t1:{r:["#EDF2F5","#C9D3DA","#74838E","#94A3AD"]},t2:{r:["#DDBF86","#B98F55","#6E5130","#8E6A3C"]},t3:{r:["#6E9A86","#3F6B5B","#1F3D36","#2F5348"]},t4:{r:["#7A8793","#4B5763","#252D35","#36424D"]},t5:{r:["#8C5A48","#5E3A31","#2E1D1A","#40302D"]}},J0=[null,[[-.62,-.7],[-.34,-1],[.1,-.96],[.74,-.16],[.74,.16],[.1,.96],[-.34,1],[-.62,.7]],[[-.86,-.6],[-.52,-.88],[.18,-.92],[.6,-.4],[.6,.4],[.18,.92],[-.52,.88],[-.86,.6]],[[-.56,-.5],[-.28,-.98],[.26,-.98],[.56,-.5],[.56,.5],[.26,.98],[-.28,.98],[-.56,.5]],[[-.8,-.96],[-.46,-1.14],[.3,-.84],[.82,-.2],[.82,.2],[.3,.84],[-.46,1.14],[-.8,.96]],[[-.74,-.98],[-.4,-1.2],[.3,-1.2],[.68,-.62],[.68,.62],[.3,1.2],[-.4,1.2],[-.74,.98]]],xr=Zt(12083502,{roughness:.55}),za=Zt(13081141,{roughness:.6}),Jf=Zt(7244953,{roughness:.2,metalness:.4}),P2=Zt(9069112,{roughness:.9}),Ti=Zt(13607482,{roughness:.35,metalness:.6}),je=Math.PI,li=[-1,1];function $0(n,t,e){let{eg0:i,g:r,q:s,kule:a,ic:o,E:l,on:c,ar:h,yb:d,yt:f,hh:u,tw:p,th:y,e2:g,B:m,gv:M}=n,A=e||{},b=[],I=n.ex,v=l+.06+I,x=(C,U,z,L,H,W=0)=>{P(C,ut(H,H*.8,H*1.1,16),J.siyah,U,z,L,0,0,-je/2+W),P(C,ut(H*.84,H*.84,.03,16),J.far,U+H*.56*Math.cos(W),z+H*.56*Math.sin(W),L,0,0,-je/2+W)},E=(C,U,z,L,H,W,F)=>{let K=new Ht;H(K);let j=Ne(K);return j.position.set(U,z,L),C.add(j),b.push([j,W,F||"y"]),j},O=0;if(t===1&&(li.forEach(C=>{A.db||P(r,Ke($e([[0,0],[.7,0],[.95,.12],[1.12,.36],[1.06,.39],[.9,.18],[.68,.07],[0,.07]]),.34,.02),xr,c-.2,.04,C*(l-.95)),A.db||P(r,ut(.035,.035,.6,10),J.krom,c+.16,.34,C*(l-.95),0,0,.5),P(r,_t(1.7,.05,.12,.02),xr,-.35,f+.12,C*(l-.1)),P(r,_t(1.7,.05,.12,.02),xr,-.35,f+.12,C*(l-.26)),[-.6,.6].forEach(U=>P(r,_t(.08,.16,.4,.02),J.siyah,-.35+U,f+.08,C*(l-.18))),[0,1,2].forEach(U=>P(s,_t(.3,.035,.02,.005),J.siyah,p*(.02+U*.05),y*(.5+U*.12),C*g*(.99-U*.05),C*-.3,0,.9))}),P(s,Ke($e([[0,0],[.5,0],[.32,.26],[0,.26]]),g*.9,.03),m.koyu,-p*.08,y-.02,g*.12),P(s,_t(.03,.14,g*.72,.01),Jf,p*.29,y+.13,g*.12,0,0,.6),[-.5,.5].forEach(C=>P(r,ut(.13,.13,.5,16),J.krom,h-.04,d+u*.9,C*l*.6,je/2,0,0))),t===2){li.forEach(L=>{for(let H=0;H<4;H++)P(r,_t(.34,.46,.17,.04),H%2?xr:m.acik,h+.6+H*.42,d+.3,L*(v+.02)),P(r,ut(.04,.04,.07,8),J.siyah,h+.7+H*.42,d+.56,L*(v+.02));P(r,_t(2.4,.05,.05,.01),J.koyu,h+1.2,d+.3,L*(v+.13)),P(r,Ke($e([[0,0],[1.1,0],[.9,-.42],[.1,-.42]]),.05,.01),m.koyu,c-1.3,d-.02,L*(v+.05))});let C=-p*.72,U=y*.8,z=2.2;for(let L=0;L<6;L++){let H=.17-L*.017,W=.34;P(s,_t(W,H*2,H*2.2,.05),L%2?m.koyu:m.ana,C+Math.cos(z)*W/2,U+Math.sin(z)*W/2,0,0,0,z),P(s,ut(H*.95,H*.95,H*2.5,12),J.koyu,C,U,0,je/2),C+=Math.cos(z)*W,U+=Math.sin(z)*W,z-=.46}P(s,new on(.09,.34,12),J.krom,C+.12,U-.06,0,0,0,-je/2-.5),P(s,_t(.2,.16,.26,.03),J.siyah,C-.02,U+.05,0),x(s,C+.1,U+.08,0,.07),O=1.1,P(s,ut(.15,.15,g*1.5,12),J.bez,-p*.9,.36,0,je/2)}t===3&&(li.forEach(C=>{P(r,new hr(.2,2.9,6,16).rotateZ(je/2),m.acik,-.1,d+.3,C*(v+.02)),[-1.1,0,1.1].forEach(U=>P(r,ut(.212,.212,.07,18),J.koyu,-.1+U,d+.3,C*(v+.02),0,0,je/2)),P(r,new Kn(.3,.05,8,24),J.koyu,h-.3,.62,C*l*.5,0,je/2,0),P(r,_t(.34,.07,.07,.02),J.celik,h-.16,.62,C*l*.5),E(o,h-.3,.62,C*l*.5,U=>{P(U,ut(.06,.03,.14,12),J.pirinc,-.02,0,0,0,0,je/2);for(let z=0;z<3;z++){let L=z*2.0944;P(U,_t(.03,.24,.13,.01),J.pirinc,0,Math.cos(L)*.14,Math.sin(L)*.14,L,.5,0)}},1,"yol");for(let U=0;U<5;U++)P(r,new on(.06,.2,8),J.beyaz,c-.02-U*.02,d-.02,C*(.18+U*.24),0,0,je);P(s,new mn(.17,16,12),m.koyu,p*.36,y*.96,C*g*.5),P(s,new mn(.1,14,10),za,p*.42,y*1,C*g*.54)}),P(r,_t(.07,.62,2*l-.2,.03),m.koyu,c-.55,f+.1,0,0,0,.42),[-.5,0,.5].forEach(C=>P(r,_t(.05,.5,.07,.01),J.koyu,c-.49,f+.1,C*l,0,0,.42)),P(s,ut(.09,.09,1.3,14),m.koyu,-p*.5,y+.5,-g*.62),P(s,ut(.09,.09,.34,14),m.koyu,-p*.43,y+1.14,-g*.62,0,0,je/2),P(s,new Kn(.17,.05,8,18),xr,-p*.62,y*.5,g*.7,0,je/2,0),O=1.2),t===4&&(li.forEach(C=>{P(s,Ke($e([[-.5,0],[.5,0],[.1,.5],[-.5,.62]]),.07,.02),m.ana,-p*.42,y*.8,C*g*1,C*.5,0,0),P(s,_t(.5,.05,.09,.01),xr,-p*.44,y*.8+.5,C*(g*1+.27),C*.5,0,0),P(s,_t(.95,.36,.34,.05),m.koyu,p*0,y*.48,C*(g*1+.2)),[-.08,.08].forEach(U=>[-.08,.08].forEach(z=>{P(s,ut(.06,.06,.04,12),J.siyah,p*0+.49,y*.48+U,C*(g*1+.2)+z,0,0,je/2),P(s,new on(.05,.12,12),xr,p*0+.53,y*.48+U,C*(g*1+.2)+z,0,0,-je/2)})),P(r,Ke($e([[0,0],[.9,0],[.55,.42],[0,.42]]),.5,.04),m.koyu,h+.15,f-.02,C*l*.6),P(r,_t(.05,.26,.38,.02),J.siyah,h+.88,f+.16,C*l*.6,0,0,.7)}),P(s,new mn(.34,20,14,0,7,0,1.6).scale(1.5,.75,1),Jf,p*.22,y-.02,0),P(s,_t(.95,.03,.05,.01),J.koyu,p*.22,y+.23,0),[0,1,2,3].forEach(C=>P(r,_t(.44,.05,.16,.01),za,c-i*.5+.03,d+u*.5,(C-1.5)*.52,0,0,-Math.atan2(u,i))),O=.5),t===5&&(li.forEach(C=>{let U=p*.4,z=y*.95,L=2.5;for(let H=0;H<5;H++){let W=.12-H*.021;P(s,ut(W*.8,W,.28,14),H>2?Ti:J.koyu,U+Math.cos(L)*.13,z+Math.sin(L)*.13,C*g*.7,0,0,L-je/2),P(s,new mn(W*.98,12,8),H>2?Ti:J.koyu,U,z,C*g*.7),U+=Math.cos(L)*.26,z+=Math.sin(L)*.26,L-=.3}for(let H=0;H<3;H++)P(s,Ke($e([[-.2,0],[.22,0],[-.16,.42-H*.05]]),.09,.02),Ti,-p*.2-H*.36,y*.9,C*g*.8,C*.35,0,0);P(r,Ke($e([[0,0],[.75,-.1],[.95,.16],[.6,.3],[0,.42]]),.28,.05),m.koyu,c-.35,d-.32,C*(l-.62)),[.35,.6,.82].forEach((H,W)=>P(r,new on(.065,.24,8),J.beyaz,c-.35+H,d-.02-W*.05,C*(l-.62))),x(r,c-i*.6,d+u*.72,C*l*.44,.13,.5),[0,.24].forEach(H=>{P(r,ut(.1,.1,.8,14),J.koyu,h+.26+H,f+.32,C*(l-.2)),P(r,ut(.125,.125,.12,14),Ti,h+.26+H,f+.68,C*(l-.2))});for(let H=0;H<4;H++)P(r,Ke($e([[-.26,0],[.26,0],[.2,-.5],[0,-.66],[-.2,-.5]]),.08,.02),H%2?m.ana:m.koyu,h+.7+H*.95,d+.12,C*(v+.1))}),P(r,ut(.08,.1,.4,12),za,h+.5,f+.2,0),P(r,_t(1,.12,.12,.02),za,h+.1,f+.44,0,0,0,-.35),P(r,ut(.02,.02,.5,6),J.siyah,h-.34,f+.34,0),P(r,new Kn(.08,.025,8,14,4.6),J.celik,h-.34,f+.06,0),O=.7);let D=null;if(A.db){let C=new Ht,U=2*v+.34,z=c+.62-(c-.35),L=A.db,H=[[.1,0],[.02,.3],[0,.55],[.06,.82],[.14,.98],[.2,.96],[.12,.8],[.07,.55],[.09,.3],[.18,.02]];if(P(C,Ke($e(H.map(([W,F])=>[W+.1,F])),U,.015),L>2?m.ana:J.celik,z,-.36,0),P(C,_t(.09,.1,U,.02),J.krom,z+.22,-.34,0),li.forEach(W=>{P(C,_t(z+.1,.13,.13,.03),m.koyu,z/2,-.06,W*(l-.62)),P(C,ut(.1,.1,.2,14),J.koyu,0,-.06,W*(l-.62),je/2)}),[-.36,0,.36].forEach(W=>P(C,_t(.07,.8,.09,.02),m.koyu,z+.08,.08,W*U)),L>1){li.forEach(F=>{P(C,ut(.065,.065,.5,12),za,z*.35,.18,F*(l-.62),0,0,-1.1),P(C,ut(.038,.038,.55,12),J.krom,z*.66,.04,F*(l-.62),0,0,-1.1)});let W=9;for(let F=0;F<W;F++)P(C,Ke($e([[0,0],[.24,-.06],[.24,-.02],[.02,.14]]),.13,.015),J.krom,z+.2,-.34,(F/(W-1)-.5)*(U-.2));for(let F=0;F<6;F++)P(C,_t(.03,.12,U/12,.005),F%2?J.siyah:za,z+.27,.56,(F-2.5)*U/6)}L>2&&(li.forEach(W=>{P(C,Ke($e(H.map(([F,K])=>[F+.1,K*1.06])),.6,.015),m.koyu,z+.14,-.38,W*(U/2+.22),0,W*-.55,0),x(C,z+.16,.78,W*U*.3,.11),P(C,_t(.05,.05,.5,.01),Ti,z+.3,.63,W*U*.16),P(C,Ke($e([[0,0],[.5,-.05],[0,.22]]),.12,.02),Ti,z+.2,.1,W*U*.26)}),P(C,_t(.05,.3,U*.5,.01),J.koyu,z+.2,.75,0),[-2,-1,0,1,2].forEach(W=>P(C,_t(.07,.22,.05,.01),J.krom,z+.21,.75,W*U*.1))),D=Ne(C),D.position.set(c-.35,.5,0),o.add(D)}if(A.zh){let C=A.zh,U=d+.16,z=7,L=(n.L-.9)/z;li.forEach(W=>{let F=W*(v+(t===2||t===3?.27:.13));if(C===1){for(let K=0;K<4;K++)P(r,_t(n.L-.7,.045,.045,.01),J.celik,0,U+K*.13,F);for(let K=0;K<6;K++)P(r,_t(.05,.5,.06,.01),J.koyu,h+.5+K*(n.L-1)/5,U+.2,F-W*.03)}else for(let K=0;K<z;K++)for(let j=0;j<2;j++){let at=h+.45+(K+.5)*L;P(r,_t(L-.05,.25,.13,.03),C>2&&(K+j)%2?m.acik:m.koyu,at,U+.02+j*.28,F,W*-.12,0,0),C>2?P(r,_t(L-.16,.04,.03,.01),Ti,at,U+.02+j*.28,F+W*.07,W*-.12,0,0):P(r,ut(.025,.025,.03,8),J.celik,at,U+.02+j*.28,F+W*.07,je/2)}for(let K=0;K<2+C;K++)P(s,_t(.28,.2,.13,.03),C>2?m.acik:m.koyu,p*.3-K*.31,y*.36,W*(g*(t===4?.9:.86+K*.055)+.14),0,W*(K<1?.75:0),0)});let H=5;for(let W=0;W<H;W++)P(r,_t(.3,.11,l*.34,.03),C>2?m.acik:J.koyu,c-i*.46+.02,d+u*.46,(W-2)*l*.37,0,0,-Math.atan2(u,i));if(C>1)for(let W=0;W<7;W++)P(r,_t(.04,u*.75,.04,.01),J.celik,h-.42,d+u*.5,(W/6-.5)*l*1.7);C>1&&[.18,.82].forEach(W=>P(r,_t(.05,.05,l*1.8,.01),J.koyu,h-.42,d+u*W,0)),C>2&&(P(r,Ke($e([[0,0],[.34,.16],[.24,.5],[0,.62],[-.24,.5],[-.34,.16]]),.09,.03),Ti,h-.48,d+u*.2,0,0,je/2,0),P(r,Ke($e([[0,.06],[.27,.19],[.19,.46],[0,.55],[-.19,.46],[-.27,.19]]),.1,.02),m.ana,h-.5,d+u*.2,0,0,je/2,0))}if(A.pj){let C=A.pj,U=p*.2,z=y+.2;C<3&&li.slice(0,C).forEach(L=>{P(s,_t(.12,.3,.12,.02),J.koyu,U,z-.06,L*g*.56),x(s,U+.06,z+.14,L*g*.56,.17),P(s,_t(.2,.05,.4,.02),m.koyu,U+.04,z+.34,L*g*.56)}),C>1&&(P(s,_t(.34,.26,.34,.04),m.koyu,U-.02,z+.02,0),P(s,ut(.09,.09,.04,16),Jf,U+.17,z+.04,.07,0,0,je/2),P(s,ut(.05,.05,.04,12),J.isin,U+.17,z+.04,-.08,0,0,je/2)),C>2&&(P(s,_t(.12,.08,g*1.5,.02),J.koyu,U,z+.3,0),[-.62,-.22,.22,.62].forEach(L=>{x(s,U+.08,z+.44,L*g,.15),P(s,new Kn(.155,.022,8,20),Ti,U+.17,z+.44,L*g,0,je/2,0)}),li.forEach(L=>P(s,_t(.08,.4,.08,.02),J.koyu,U,z+.1,L*g*.66))),O=Math.max(O,.8)}if(A.mt){let C=A.mt,U=d+u*.52;if(li.forEach(z=>{let L=z*l*.68;if(P(r,ut(.1,.1,.62+C*.1,16),C>2?J.krom:J.koyu,h-.12,f+.24,L),P(r,ut(.13,.12,.12,16),C>2?Ti:J.celik,h-.12,f+.52+C*.05,L),P(r,ut(.085,.085,.13,14),J.siyah,h-.12,f+.525+C*.05,L),P(r,ut(.09,.09,.36,14),C>2?J.krom:J.koyu,h+.02,f-.02,L,0,0,je/2),C>1)for(let H=0;H<4;H++)P(r,ut(.135,.135,.025,16),J.celik,h-.12,f+.08+H*.09,L)}),C>1&&(C>2?[-.36,.36]:[0]).forEach(z=>{let L=z*l,H=C>2?.27:.32;P(r,ut(H+.07,H+.05,.3,24,1),m.koyu,h-.14,U,L,0,0,je/2),P(r,ut(H,H,.31,24),J.siyah,h-.15,U,L,0,0,je/2),P(r,new Kn(H+.03,.04,8,26),C>2?Ti:J.celik,h-.3,U,L,0,je/2,0),E(o,h-.31,U,L,W=>{P(W,ut(.07,.05,.08,12),J.celik,0,0,0,0,0,je/2);for(let F=0;F<5;F++){let K=F*1.2566;P(W,_t(.02,H*.8,H*.34,.008),J.koyu,0,Math.cos(K)*H*.52,Math.sin(K)*H*.52,K,.5,0)}},1.7,"x")}),C>2){P(r,_t(.5,.2,l*.5,.05),J.krom,h+.5,f+.12,0);for(let z=0;z<6;z++)P(r,ut(.045,.045,.44,10),z%2?Ti:J.krom,h+.5,f+.24,(z-2.5)*l*.17,0,0,je/2-.5)}}if(A.rd){let C=A.rd,U=-p*.5,z=g*.66,L=y+.06;P(s,ut(.05,.08,.7+C*.12,12),J.koyu,U,L+.3,z),P(s,ut(.13,.15,.12,16),J.celik,U,L+.02,z);let H=L+.68+C*.06;E(a,U,H,z,W=>{if(P(W,ut(.09,.09,.12,14),J.siyah),C===1)P(W,_t(.12,.16,.8,.03),J.beyaz,.02,.12,0),P(W,_t(.02,.05,.7,.005),xr,.09,.12,0);else{let F=[[.001,0],[.16,.02],[.32,.09],[.44,.2],[.46,.19],[.33,.06],[.17,-.015],[.001,-.03]].map(([K,j])=>new St(K,j));P(W,new Ds(F,24),J.beyaz,.04,.34,0,0,0,-1.2),P(W,ut(.018,.018,.4,8),J.koyu,.2,.4,0,0,0,-1.2),P(W,new mn(.05,12,10),xr,.38,.47,0),P(W,_t(.1,.36,.1,.02),J.koyu,-.02,.16,0)}C>2&&(li.forEach(F=>{P(W,_t(.06,.44,.26,.02),m.koyu,-.06,.3,F*.52,0,F*.3,0);for(let K=0;K<3;K++)P(W,_t(.02,.09,.2,.01),J.isin,-.02,.18+K*.12,F*.52,0,F*.3,0)}),P(W,new Kn(.45,.02,8,30),Ti,.11,.4,0,0,je/2,.36))},.9,"y"),C>1&&P(s,_t(.34,.22,.3,.03),m.koyu,U+.1,L+.08,z-.36),O=Math.max(O,C>1?1.2:.95)}return{tepe:O,bic:D,adim(C,U){b.forEach(([z,L,H])=>{H==="y"?z.rotation.y=U*L:z.rotation.x=H==="yol"?C*1.6:U*L})}}}function j0(n,t,e,i,r){let s=n.length,a=[0],o=0;for(let f=0;f<s;f++){let u=n[f],p=n[(f+1)%s];o+=Math.hypot(p[0]-u[0],p[1]-u[1]),a.push(o)}let l=Math.round(o/.42),c=new Ht;P(c,_t(.09,.12,t*.96,.02),r>1?J.celik:J.lastik,0,.03,0),r>1&&li.forEach(f=>P(c,Ke($e([[-.06,0],[.06,0],[0,.15]]),.06,.01),J.krom,0,.07,f*t*.32)),r>2&&P(c,_t(.1,.05,t*.3,.01),xr,0,.09,0);let h=Ne(c).children.map(f=>{let u=new Si(f.geometry,f.material,l*2);return u.castShadow=!1,u.receiveShadow=!0,u.frustumCulled=!1,u}),d=new pn;return{L:h,adim(f){for(let u=0;u<l;u++){let p=((u/l*o-f)%o+o)%o,y=0;for(;y<s-1&&a[y+1]<p;)y++;let g=n[y],m=n[(y+1)%s],M=a[y+1]-a[y]||1,A=(p-a[y])/M,b=(m[0]-g[0])/M,I=(m[1]-g[1])/M;li.forEach((v,x)=>{d.position.set(g[0]+b*A*M+I*.01,g[1]+I*A*M-b*.01,v*e),d.rotation.set(0,0,Math.atan2(I,b)+(i?je:0)),d.updateMatrix(),h.forEach(E=>E.setMatrixAt(u*2+x,d.matrix))})}h.forEach(u=>{u.instanceMatrix.needsUpdate=!0})}}}var $f={};function cM(n,t){if($f[t])return $f[t];let e=(n.BOYA[t]||K0[t]).r,i=n.rng(41+t.length*7),r=Ni(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,h=i()*256,d=16+i()*32,f=9+i()*15,u=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(y=>{o.beginPath(),o.ellipse(c+p,h+y,d,f,u,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,h+y+f*.7,d*.6,f*.9,u+1,0,7),o.fill()}))}o.globalAlpha=1},!0),s=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Zt(16777215,Object.assign({map:r},s));return a.userData.kutuUv=.42,$f[t]={ana:a,koyu:Zt(new ee(e[2]).lerp(new ee(e[1]),.35),s),acik:Zt(e[0],s)}}function hM(n,t,e){let i=[],r=n.length,s=0,a=[0];for(let u=0;u<r;u++){let p=n[u],y=n[(u+1)%r];s+=Math.hypot(y[0]-p[0],y[1]-p[1]),a.push(s)}let o=Math.round(s/.62),l=n.map((u,p)=>{let y=n[(p+r-1)%r],g=n[(p+1)%r],m=g[0]-y[0],M=g[1]-y[1],A=Math.hypot(m,M);return[M/A,-m/A]}),c=[],h=[],d=(u,p,y,g,m,M,A,b)=>{[u,p,y,u,y,g].forEach(I=>c.push(...I)),h.push(m,A,M,A,M,b,m,A,M,b,m,b)};for(let u=0;u<r;u++){let p=(u+1)%r,y=n[u],g=n[p],m=[y[0]-l[u][0]*e,y[1]-l[u][1]*e],M=[g[0]-l[p][0]*e,g[1]-l[p][1]*e],A=a[u]/s*o,b=a[u+1]/s*o,I=t/2;d([y[0],y[1],I],[g[0],g[1],I],[g[0],g[1],-I],[y[0],y[1],-I],A,b,0,1),d([m[0],m[1],-I],[M[0],M[1],-I],[M[0],M[1],I],[m[0],m[1],I],A,b,0,1),d([m[0],m[1],I],[M[0],M[1],I],[g[0],g[1],I],[y[0],y[1],I],A,b,0,.12),d([y[0],y[1],-I],[g[0],g[1],-I],[M[0],M[1],-I],[m[0],m[1],-I],A,b,0,.12)}let f=new hn;return f.setAttribute("position",new Ce(c,3)),f.setAttribute("uv",new Ce(h,2)),f.computeVertexNormals(),f}function Gh(n,t,e,i,r,s){let a=[];for(let o=0;o<=s;o++){let l=i+(r-i)*o/s;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function Q0(n,t,e,i){let r=n.length,s=[],a=(h,d,f)=>s.push(...h,...d,...f),o=n.map(h=>[h[0],e,h[1]]),l=t.map(h=>[h[0],i,h[1]]);for(let h=0;h<r;h++){let d=(h+1)%r;a(o[h],l[d],o[d]),a(o[h],l[h],l[d]),h>0&&h<r-1&&(a(l[0],l[h+1],l[h]),a(o[0],o[h],o[h+1]))}let c=new hn;return c.setAttribute("position",new Ce(s,3)),c.setAttribute("uv",new Ce(new Float32Array(s.length/3*2),2)),c.computeVertexNormals(),c}var tm={};function jf(n,t){let e=[.95,1.4,1.25,1.05,1.65,.75][t.tp||0],i=n.GOVDE[t.gv],r=t.gv,s=t.nm||0,a=t.sl||{},o=t.tp||0,l=t.pr||{},c=cM(n,o&&t.boya==="orman"?"t"+o:t.boya),h=1/50,d=i.L*h,f=i.hh*h*[1,.82,.74,.95,.8,1.1][t.tp||0],u=i.tw*h,p=i.th*h,y=1.05+r*.075,g=new Ht,m=new Ht;m.rotation.y=Math.PI/2,m.scale.setScalar(i.s),m.position.y=l.kp?.05+l.kp*.015:0,g.add(m);let M=new Ht,A=.78,b=A+f,I=d/2,v=-d/2,x=l.kp?.05+l.kp*.05:0,E=.5+r*.02+x,O=y-E/2+.06+x;P(M,Ke($e([[v+.1,.34],[I-.45,.34],[I+.05,A-.08],[I-e,b],[v+.12,b],[v-.05,A]]),2*(y-E)+.1,.03),c.ana),P(M,Ke($e([[v,A-.02],[I-.05,A-.02],[I-e,b],[v+.14,b]]),2*y-.12,.06),c.ana),[-1,1].forEach(_=>{P(M,_t(d+.16,.06,E+.12,.02),c.koyu,0,A,_*O),P(M,_t(.34,.05,E+.12,.02),c.koyu,I+.18,A-.09,_*O,0,0,-.55),P(M,_t(.3,.05,E+.12,.02),c.koyu,v-.17,A-.08,_*O,0,0,.55),P(M,ut(.1,.1,.08,14),J.siyah,I-.28,A+.16,_*(y-.26),0,0,-Math.PI/2),P(M,ut(.075,.075,.1,14),J.far,I-.26,A+.16,_*(y-.26),0,0,-Math.PI/2),P(M,_t(.06,.12,.2,.02),J.stop,v-.03,A+.14,_*(y-.22)),P(M,new Kn(.09,.028,8,14),J.celik,I+.02,.46,_*(y-E-.16),0,0,0),P(M,new Kn(.09,.028,8,14),J.celik,v+.02,.5,_*(y-E-.16))});for(let _=0;_<5;_++)P(M,_t(.05,.05,y*1.15,.015),J.koyu,v+.03,A+.08+_*f*.17,0);for(let _=0;_<6;_++)P(M,_t(.07,.04,y*1.1,.015),J.koyu,v+.3+_*.12,b+.015,0);if((r>=3?[-.2,.2]:[-.32]).forEach(_=>{P(M,ut(.085,.085,.36,14),J.koyu,v-.14,A-.1,_*y,0,0,Math.PI/2),P(M,ut(.062,.062,.37,12),J.siyah,v-.145,A-.1,_*y,0,0,Math.PI/2)}),r>=2&&[-1,1].forEach(_=>{P(M,_t(.42,.24,.26,.04),c.koyu,v+.34,A+.16,_*(y-.14))}),r>=3&&[-1,1].forEach(_=>{P(M,ut(.17,.17,.62,16),c.acik,v-.2,A+f*.62,_*y*.52,Math.PI/2,0,0),[-.2,.2].forEach(X=>P(M,ut(.178,.178,.04,16),J.koyu,v-.2,A+f*.62,_*y*.52+X,Math.PI/2,0,0))}),r>=5&&[-1,1].forEach(_=>{P(M,ut(.09,.09,.75,14),J.koyu,v+.2,b+.28,_*y*.72),P(M,ut(.11,.11,.1,14),J.celik,v+.2,b+.62,_*y*.72),P(M,ut(.07,.07,.11,12),J.siyah,v+.2,b+.625,_*y*.72)}),P(M,ut(.025,.025,.9,8),J.bez,-.1,b+.03,y*.8,0,0,Math.PI/2),P(M,_t(.24,.03,.17,.01),J.celik,.44,b+.03,y*.8),P(M,ut(.03,.03,1.3,8),J.koyu,-.1,b+.03,-y*.8,0,0,Math.PI/2),P(M,ut(.2,.23,.08,16),c.koyu,I-e-.11,b+.03,-y*.35),P(M,_t(.1,.09,.26,.02),J.siyah,I-e+.03,b+.05,-y*.35),r>=2){let _=r+1,X=(d-.36)/_,vt=r>=4?.44:.32;[-1,1].forEach(gt=>{for(let Rt=0;Rt<_;Rt++){let Dt=v+.18+(Rt+.5)*X;P(M,_t(X-.05,vt,.07,.025),c.ana,Dt,A-vt/2+.02,gt*(y+.12+x)),[-1,1].forEach(ht=>P(M,ut(.026,.026,.03,8),J.celik,Dt+ht*(X/2-.09),A-.06,gt*(y+.16+x),Math.PI/2,0,0))}})}if(r>=4){[-1,1].forEach(_=>{for(let X=0;X<r+1;X++)P(M,_t(.3,.2,.12,.03),c.koyu,v+.75+X*((d-1.9)/r),A+.2,_*(y+0))});for(let _=-2;_<=2;_++)P(M,_t(.26,.1,y*.3,.03),c.koyu,I-e*.52,A+f*.56,_*y*.33,0,0,-Math.atan2(f,e))}if(r>=6&&!l.db&&!o){P(M,Ke($e([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*y+.4,.02),J.celik,I,0,0);for(let _=-3;_<=3;_++)P(M,Ke($e([[0,0],[.34,0],[0,.2]]),.1,.02),J.krom,I+.42,.06,_*y*.31);[-1,1].forEach(_=>P(M,_t(.5,.1,.1,.02),J.koyu,I-.02,.5,_*y*.5))}let C=.27,U=.09,z=I-.12,L=v+.12,H=A-.13,W=[...Gh(z-C-.02,H-C*.86,C,Math.PI/2,-.7,6),...Gh(z-.62,.12,.12,-.7,-Math.PI/2,2),...Gh(L+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...Gh(L+C+.02,H-C*.86,C,-Math.PI+.7,-Math.PI*1.5,6)],F=Ni(128,64,_=>{_.fillStyle="#363b3f",_.fillRect(0,0,128,64);for(let X=0;X<4;X++)_.fillStyle="#454b50",_.fillRect(X*32+4,0,22,64),_.fillStyle="#4b5156",_.fillRect(X*32+9,0,6,64),_.fillStyle="#31363a",_.fillRect(X*32+4,18,22,4),_.fillRect(X*32+4,42,22,4)},!0),K=Zt(16777215,{map:F,roughness:.75,metalness:.2}),j=hM(W.reverse(),E,U),at=l.kp?j0(W,E,O,0,l.kp):null;at&&at.L.forEach(_=>m.add(_));let lt=Fa([j.clone().translate(0,0,O),j.translate(0,0,-O)]),Wt=new de(lt,K);Wt.castShadow=Wt.receiveShadow=!0,m.add(Wt);let Kt=new Ht,st=Math.min(.3,(d-1.2)/i.n*.52);P(Kt,ut(st,st,E*.86,20),J.lastik,0,0,0,Math.PI/2),P(Kt,ut(st*.78,st*.78,E*.9,20),c.koyu,0,0,0,Math.PI/2),P(Kt,ut(st*.24,st*.3,E*1.02,12),J.celik,0,0,0,Math.PI/2);for(let _=0;_<6;_++)P(Kt,ut(st*.11,st*.11,E*.94,8),J.siyah,Math.cos(_*1.047)*st*.53,Math.sin(_*1.047)*st*.53,0,Math.PI/2);let dt=[];for(let _=0;_<i.n;_++)[-1,1].forEach(X=>dt.push([L+.62+(z-L-1.24)*_/(i.n-1),.12+st*.86,X*O,1]));[L+C+.02,z-C-.02].forEach(_=>[-1,1].forEach(X=>dt.push([_,H-C*.86,X*O,.62])));let Mt=Ne(Kt).children.slice().map(_=>{let X=new Si(_.geometry,_.material,dt.length);return X.castShadow=!1,X.receiveShadow=!0,m.add(X),X}),Lt=new Ht;Lt.position.set(-6*h,b,0),m.add(Lt);let yt=new Ht,it=y*(r<=2?.66:.72),De=u*.02;P(yt,ut(u*.36,u*.38,.1,28),J.koyu,0,.03,0);let oe=$0({eg0:e,g:M,q:yt,kule:Lt,ic:m,E:y,on:I,ar:v,yb:A,yt:b,hh:f,tw:u,th:p,e2:it,B:c,gv:r,L:d,ex:x},o,l);m.add(Ne(M));let _e=o?J0[o].map(([_,X])=>[_*u,X*it]):r<=2?[[-u*.44,-it*.62],[-u*.2,-it*.98],[u*.2,-it*.94],[u*.47,-it*.42],[u*.47,it*.42],[u*.2,it*.94],[-u*.2,it*.98],[-u*.44,it*.62]]:r<=4?[[-u*.6,-it*.74],[-u*.3,-it*1.04],[u*.2,-it*1.02],[u*.54,-it*.44],[u*.54,it*.44],[u*.2,it*1.02],[-u*.3,it*1.04],[-u*.6,it*.74]]:[[-u*.68,-it*.86],[-u*.34,-it*1.08],[u*.16,-it*1.12],[u*.62,-it*.36],[u*.62,it*.36],[u*.16,it*1.12],[-u*.34,it*1.08],[-u*.68,it*.86]],Se=_e.map(([_,X])=>[_*.8-De-u*.05,X*.78]),mt=_e.map(([_,X])=>[_*1.02,X*1.02]);if(P(yt,Q0(_e.map(([_,X])=>[_*.86,X*.86]),mt,.05,p*.36),c.ana),P(yt,Q0(mt,Se,p*.36,p),c.ana),P(yt,ut(.25,.28,.13,18),c.koyu,-u*.12,p+.05,-it*.34),P(yt,ut(.2,.2,.05,18),c.acik,-u*.12,p+.13,-it*.34),P(yt,_t(.18,.13,.2,.03),J.siyah,u*.12,p+.05,it*.3),r>=2){let _=-u*(r<=2?.52:r<=4?.7:.8);[.12,.3].forEach(X=>P(yt,_t(.04,.04,it*1.5,.01),J.koyu,_-.12,X+.08,0)),[-1,-.33,.33,1].forEach(X=>P(yt,_t(.04,.28,.04,.01),J.koyu,_-.12,.29,X*it*.74)),P(yt,ut(.12,.12,it*1.25,12),J.bez,_+.04,.3,0,Math.PI/2),[-.4,.4].forEach(X=>P(yt,ut(.127,.127,.05,12),J.koyu,_+.04,.3,X*it,Math.PI/2))}r>=3&&[-1,1].forEach(_=>{for(let X=0;X<3;X++)P(yt,ut(.055,.055,.24,10),J.koyu,u*.12+X*.13,p*.55,_*(it*1),_*.9,0,-.5)}),r>=5&&!o&&!l.zh&&[-1,1].forEach(_=>{for(let X=0;X<3;X++)P(yt,_t(.3,.22,.12,.03),c.koyu,-u*.26+X*.34,p*.5,_*it*1.04,_*-.25,0,0)}),(r>=3||a.mk)&&(P(yt,ut(.012,.022,1+r*.06,6),J.siyah,-u*.46,p+.42,it*.5,0,0,.09),P(yt,ut(.05,.06,.1,10),J.koyu,-u*.42,p*.95,it*.5));let wt=tm[r+o]||(tm[r+o]=Ni(128,96,_=>{_.fillStyle="rgba(244,240,228,.92)",_.font='900 84px "Arial Black",Arial,sans-serif',_.textAlign="center",_.textBaseline="middle",_.fillText(String(r+o).padStart(2,"0"),64,52)})),Tt=new dr({map:wt,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),Xt=p*.66,kt=Math.atan2(it*.22,p*.64);[-1,1].forEach(_=>{let X=_*(it*1*(1.02-(Xt-p*.36)/(p*.64)*.24)+.03);P(yt,new Yn(p*.6,p*.45),Tt,-u*.12,Xt,X,_>0?-kt:kt,_>0?0:Math.PI,0)}),M.clear(),P(M,_t(.06,.36,.56,.02),c.koyu,v-.06,A+f*.5,0),P(M,new Yn(.46,.34),Tt,v-.096,A+f*.5,0,0,-Math.PI/2,0),m.add(M);let le=new Ht;if(a.mk){P(yt,ut(.05,.07,.24,10),J.koyu,u*.02,p+.1,it*.02),le.position.set(u*.02,p+.26,it*.02);let _=new Ht;P(_,_t(.46,.2,.2,.03),J.koyu),P(_,_t(.2,.2,.16,.02),J.pirinc,-.05,-.02,.18),[-.05,.05].forEach(X=>P(_,ut(.026,.026,.6,10),J.celik,.5,.02,X,0,0,Math.PI/2)),P(_,_t(.09,.12,.2,.02),J.siyah,.8,.02,0),P(_,_t(.05,.34,.5,.02),c.koyu,.2,.05,0),le.add(Ne(_)),Lt.add(le)}if(a.rk){let _=new Ht;P(_,_t(.95,.5,.96,.05),c.ana),P(_,_t(.06,.52,.98,.02),J.siyah,.46,0,0),P(_,_t(.06,.52,.98,.02),c.koyu,-.46,0,0),[-.12,.12].forEach(X=>[-.24,.24].forEach(vt=>{P(_,ut(.1,.1,.1,14),J.beyaz,.5,X,vt,0,0,Math.PI/2),P(_,new on(.1,.24,14),J.kirmizi,.66,X,vt,0,0,-Math.PI/2),P(_,ut(.105,.105,.04,14),J.siyah,-.48,X,vt,0,0,Math.PI/2)})),_.position.set(-u*.42,p+.42,0),_.rotation.z=.3,yt.add(_),P(yt,_t(.24,.26,.3,.03),J.koyu,-u*.4,p+.08,0)}if(Lt.add(Ne(yt)),a.hv){let _=new Ht;P(_,_t(.5,.12,.5,.03),J.koyu),P(_,ut(.15,.17,.95,18),J.celik,.16,.46,0,0,0,-.35),P(_,ut(.185,.185,.12,18),J.koyu,.3,.86,0,0,0,-.35),P(_,ut(.115,.115,.13,16),J.siyah,.305,.875,0,0,0,-.35),P(_,ut(.03,.03,.7,8),J.koyu,.36,.34,.12,.2,0,.3),P(_,ut(.03,.03,.7,8),J.koyu,.36,.34,-.12,-.2,0,.3);let X=Ne(_);X.position.set(v+.42,b+.06,-y*.62),m.add(X)}let Jt=new Ht;Jt.position.set(u*.26+u*.14,p*.5,0),Lt.add(Jt);let ue=new Ht,ne=(u*.24+(58+s*4.6)*h)*(o===2?1.22:1),fe=(9+s*.85)*h,q=s>=8,Et=q?fe*.4:fe*.5;P(ue,_t(.34,p*.5,q?fe*2.6:fe*2.1,.06),c.koyu,.06,0,0),(q?[-fe*.62,fe*.62]:[0]).forEach(_=>{if(P(ue,ut(Et*.86,Et*1.1,ne,18),J.celik,ne/2,0,_,0,0,-Math.PI/2),P(ue,ut(Et*.6,Et*.6,.02,14),J.siyah,ne+.004,0,_,0,0,-Math.PI/2),s>=2&&P(ue,ut(Et*1.36,Et*1.36,.46,18),c.ana,ne*.36+.24,0,_,0,0,-Math.PI/2),s>=4&&(P(ue,ut(Et*1.55,Et*1.55,.34,18),J.koyu,ne-.16,0,_,0,0,-Math.PI/2),[-.24,-.1].forEach(X=>P(ue,_t(.06,Et*1.2,Et*3.2,.01),J.siyah,ne+X,0,_)),P(ue,ut(Et*.8,Et*.8,.03,14),J.siyah,ne+.01,0,_,0,0,-Math.PI/2)),a.ry)for(let X=0;X<4;X++)P(ue,ut(Et*1.42,Et*1.42,.08,18),J.isin,ne*.36+.6+X*.17,0,_,0,0,-Math.PI/2)});let re=Ne(ue);Jt.add(re);let Te=new Ze,Pt=new Li,qe=_n(0,0,1),ie=_n(0,0,0),ge=_n(1,1,1),N={kok:g,kule:Lt,namlu:Jt,olcu:{L:d*i.s,yuk:(b+p)*i.s,en:(y+.15)*i.s,tepe:(b+p+Math.max(oe.tepe,a.rk?.75:a.mk?.4:.2))*i.s,bic:l.db?(I+.85)*i.s:0},bic:oe.bic,uz:ne,guncelle(_,X,vt){oe.adim(_,vt),at&&at.adim(_/i.s),F.offset.x=_/i.s/.62%1,Pt.setFromAxisAngle(qe,-_/i.s/st),dt.forEach(([gt,Rt,Dt,ht],pt)=>{Te.compose(ie.set(gt,Rt,Dt),Pt,ge.set(ht,ht,1)),Mt.forEach(Nt=>Nt.setMatrixAt(pt,Te))}),Mt.forEach(gt=>{gt.instanceMatrix.needsUpdate=!0}),re.position.x=-X,le.rotation.z=Jt.rotation.z*.9},ucu(_){return g.updateMatrixWorld(!0),Jt.localToWorld(_.set(ne+.08,0,0))},mili(_){return g.updateMatrixWorld(!0),Jt.getWorldPosition(_)},mkUcu(_){return le.localToWorld(_.set(.8,0,0))},rkUcu(_){return Lt.localToWorld(_.set(-u*.3,p+.7,0))},hvUcu(_){return m.localToWorld(_.set(v+.7,b+1,-y*.62))},at(){oi(g),K.dispose(),F.dispose(),Tt.dispose()}};return N.guncelle(0,0,0),N}var uM=Zt(3817800,{roughness:.5,metalness:.25}),fM=Zt(5860165,{roughness:.6}),td=Zt(12083502,{roughness:.6}),em=Zt(2372412,{roughness:.2,metalness:.3}),Qf=Zt(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),dM=new si({color:2764595});function pM(n,t){let e=new Ht,i=new Ht,r=[],s=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?fM:uM,l=null;P(i,_t(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),P(i,_t(.26,.1,.46,.04),J.celik,0,.13,.04),P(i,_t(.3,.13,.16,.05),em,0,.02,-.4),P(i,_t(.05,.05,.1,.01),J.stop,0,.06,.42),P(i,ut(.012,.012,.3,6),J.siyah,.09,.28,.2);for(let c=0;c<s;c++){let h=(c+.5)*Math.PI*2/s,d=Math.sin(h)*a,f=Math.cos(h)*a;P(i,_t(.07,.06,a,.02),c%2?J.siyah:o,d/2,.03,f/2,0,h,0),P(i,ut(.055,.075,.16,12),J.celik,d,.08,f),P(i,ut(.078,.078,.03,12),c%2?td:J.koyu,d,.02,f);let u=new Ht;P(u,new ss(.33,22),J.pervane,0,0,0,-Math.PI/2),P(u,_t(.6,.012,.05,.005),dM),P(u,ut(.03,.03,.05,8),J.krom),u.position.set(d,.19,f),u.userData.y=c%2?1:-1,e.add(u),r.push(u)}if([-1,1].forEach(c=>{P(i,ut(.018,.018,.26,6),J.siyah,c*.2,-.2,-.16,0,0,c*.3),P(i,ut(.018,.018,.26,6),J.siyah,c*.2,-.2,.18,0,0,c*.3),P(i,ut(.02,.02,.62,6),J.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")P(i,_t(.24,.1,.3,.03),J.koyu,0,-.14,0),l=ed(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(P(i,ut(.035,.035,.5,10),J.celik,.12,-.13,-.28,Math.PI/2),P(i,_t(.14,.12,.26,.03),J.koyu,.12,-.12,-.02),P(i,new mn(.085,14,10),em,-.11,-.13,-.3),t){P(i,_t(.18,.13,.34,.04),J.beyaz,0,.24,-.1),P(i,ut(.045,.06,.24,14),J.koyu,0,.24,-.36,-Math.PI/2),P(i,ut(.034,.034,.03,12),Qf,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)P(i,ut(.075,.075,.03,14),Qf,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>P(i,_t(.03,.16,.2,.01),J.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>P(i,_t(.26,.02,.18,.01),Qf,c*.3,.1,.2,0,0,c*.25))}return e.add(Ne(i)),e.traverse(c=>{c.isMesh&&c.material!==J.pervane&&(c.castShadow=!0)}),{g:e,perv:r,bomba:l}}function ed(){let n=new Ht;return P(n,new mn(.2,16,12).scale(1,1.25,1),J.koyu),P(n,ut(.205,.205,.05,16),td,0,.02,0),P(n,ut(.05,.12,.16,10),J.celik,0,.27,0),[0,1].forEach(t=>P(n,_t(t?.02:.3,.14,t?.3:.02,.005),td,0,.33,0)),Ne(n)}var yr=Math.sin,nm=(n,t)=>Math.max(-t,Math.min(t,n));function im(n){let t={},e=new An({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new de(new bn(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),r=new de(i.geometry,new An({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,r.scale.set(.4,.4,1),i.add(r),n.add(i);let s=_n(0,0,0),a=_n(0,0,0);function o(p,y){[["sl",p>=0,p],["bd",!!y,0]].forEach(([g,m,M])=>{let A=t[g];if(A&&(!m||A.lz!==M)&&(A.g.parent&&A.g.parent.remove(A.g),A.g.traverse(b=>{b.isMesh&&b.geometry.dispose()}),delete t[g]),m&&!t[g]){let b=pM(g,Math.max(0,M));t[g]=Object.assign(b,{t:g,lz:M,p:_n(0,0,0),v:_n(0,0,0),a:_n(0,0,0),y:0,rx:0,rz:0,faz:g==="sl"?0:2.4}),b.bomba&&(b.bomba.visible=!0),n.add(b.g)}})}let l=p=>{Object.values(t).forEach(y=>{y.g.parent!==p&&p.add(y.g)})};function c(p,y,g){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*y*13})}function h(p,y,g){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(M=>{let A=M.t==="sl"?-1:1;M.g.position.set(A*(m.en+.75),m.tepe*.8+.5+yr(y*1.3+M.faz)*.12,M.t==="sl"?-.6:.9),M.g.rotation.set(yr(y*.9+M.faz)*.05,A*.12+yr(y*.5)*.1,yr(y*1.1+M.faz)*.05),M.g.scale.setScalar(1.05),c(M,g||.016)})}function d(p,y,g,m){p.p.set(y,g,m),p.v.set(0,0,0)}function f(p,y,g,m,M,A,b){l(n);let I=A+p.faz*3;s.set(y.x+yr(I*1.1)*.22+yr(I*2.3)*.08+(b||0)*.25,y.y+yr(I*1.7)*.14,y.z+yr(I*.9+1)*.2).sub(p.p);let v=s.length(),x=Math.min(v*2.6,m);s.multiplyScalar(v>.001?x/v:0).sub(p.v).multiplyScalar(3.4);let E=s.length();E>16&&s.multiplyScalar(16/E),p.a.lerp(s,1-Math.exp(-M*9)),p.v.addScaledVector(p.a,M),p.p.addScaledVector(p.v,M);let D=Math.atan2(-(g.x-p.p.x),-(g.z-p.p.z))-p.y;D=Math.atan2(yr(D),Math.cos(D));let C=D*(1-Math.exp(-M*4));p.y+=C;let U=yr(p.y),z=Math.cos(p.y),L=-(p.a.x*U+p.a.z*z),H=-(p.v.x*U+p.v.z*z),W=p.a.x*z-p.a.z*U,F=p.v.x*z-p.v.z*U;return p.rx+=(nm(-L*.034-H*.026,.62)-p.rx)*(1-Math.exp(-M*7)),p.rz+=(nm(-W*.034-F*.026-(b||0)*.08,.6)-p.rz)*(1-Math.exp(-M*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,M),v}function u(p,y,g,m,M){if(i.visible=M>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-y,a.y*2-g,a.z*2-m);let A=Math.hypot(y-a.x,g-a.y,m-a.z),b=.8+(p.lz||1)*.3;i.scale.set(b,b,A),e.opacity=.5*M,r.material.opacity=.6*M}return{L:t,kur:o,bag:l,evde:h,birak:d,uc:f,lazer:u,lazerKapa:()=>{i.visible=!1},namlu:(p,y)=>y.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var mM=[Zt(7241612,{roughness:.55,metalness:.25}),Zt(9071429,{roughness:.75}),Zt(6190432,{roughness:.6,metalness:.15})],gM=Zt(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),nd={};function xM(n,t){let e=n+"|"+t;if(nd[e])return nd[e];let i=mM[n%3],r=new Ht,s=new Ht,a=new Ht;return[-1,1].forEach(o=>{P(r,_t(.36,.5,1.7,.16),J.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{P(r,ut(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),P(r,ut(.07,.07,.42,10),J.celik,o*.62,.27,l,0,0,Math.PI/2)})}),P(r,_t(.95,.3,1.3,.06),J.koyu,0,.45,0),P(r,ut(.2,.26,.3,14),J.celik,0,.7,0),P(s,_t(1.35,1.25,.85,.1),i,0,1.45,-.55),P(s,_t(1.42,.12,.92,.03),J.koyu,0,2.02,-.55),P(s,_t(1.42,.12,.92,.03),J.koyu,0,.92,-.55),[-1,1].forEach(o=>{P(s,ut(.2,.2,.2,14),J.celik,o*.78,1.78,-.55,0,0,Math.PI/2),P(s,ut(.05,.05,.6,8),J.koyu,o*.42,1.75,-1.05)}),P(s,ut(.13,.16,.18,12),J.celik,0,2.15,-.55),P(s,_t(.86,.6,.66,.1),i,0,2.52,-.52),P(s,_t(.7,.24,.06,.03),J.siyah,0,2.58,-.18),[-1,1].forEach(o=>{P(s,ut(.085,.085,.05,16),gM,o*.18,2.58,-.14,Math.PI/2),P(s,_t(.08,.26,.26,.03),J.koyu,o*.47,2.52,-.52)}),P(s,ut(.018,.018,.42,6),J.siyah,.26,3,-.6),P(s,new mn(.06,10,8),J.kirmizi,.26,3.22,-.6),P(s,_t(.36,.05,.04,.01),J.celik,0,2.33,-.18),P(s,_t(.2,.86,.24,.05),i,-.86,1.38,-.5),P(s,Ke($e([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),J.celik,-.86,.86,-.5),t?(P(a,_t(.26,.26,.5,.06),i,0,0,0),P(a,ut(.17,.2,.9,16),J.celik,0,0,.6,Math.PI/2),P(a,ut(.22,.22,.12,16),J.koyu,0,0,1,Math.PI/2),P(a,ut(.15,.15,.13,14),J.siyah,0,0,1,Math.PI/2),P(a,new mn(.24,14,10),J.pirinc,0,.26,.05)):(P(a,_t(.2,.2,.86,.05),i,0,0,.3),P(a,ut(.1,.1,.24,12),J.celik,0,0,.78)),nd[e]={alt:Ne(r),ust:Ne(s),kol:Ne(a)}}function il(n,t){let e=xM(n,t),i=new Ht,r=e.alt.clone(),s=e.ust.clone(),a=e.kol.clone();return a.position.set(.9,1.76,-.55),s.add(a),i.add(r,s),{g:i,alt:r,ust:s,kol:a}}function rl(){let n=new de(new Br(.95,1.25,36).rotateX(-Math.PI/2),new An({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var _r=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function rm(n,t,e){let i=new cr,r=new Dn(42,1,.3,200);i.environment=e,i.environmentIntensity=.42;let s=new cs(16777215,8091498,1.35),a=new hs(16773852,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),a.shadow.normalBias=.05,i.add(s,a,a.target);let o=Ni(64,64,v=>{let x=v.createRadialGradient(32,32,2,32,32,31);x.addColorStop(0,"rgba(255,255,255,.95)"),x.addColorStop(.5,"rgba(255,255,255,.5)"),x.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=x,v.fillRect(0,0,64,64)}),l=[];for(let v=0;v<40;v++){let x=new Cs(new is({map:o,transparent:!0,opacity:0,depthWrite:!1}));x.visible=!1,i.add(x),l.push({m:x,t:9})}let c=0,h=(v,x,E,O,D,C=0,U=.5,z=0)=>{let L=l[c++%40];Object.assign(L,{t:0,r:O,vx:C,vy:U,vz:z}),L.m.material.color.set(D),L.m.position.set(v,x,E),L.m.visible=!0},d=null,f=Zt(16777215,{roughness:1,vertexColors:!0}),u=Zt(8017974,{roughness:.95}),p=Zt(13213802,{roughness:.9}),y=Zt(8225414,{roughness:1,flatShading:!0});function g(v,x,E,O){P(v,ut(.14,.2,1,8),u,x,.5,E),[0,1,2].forEach(D=>P(v,new on(1.5-D*.38,1.6,9),O?m[1]:m[0],x,1.5+D*.95,E))}let m=[Zt(5204803,{roughness:1,flatShading:!0}),Zt(12175564,{roughness:1,flatShading:!0})];function M(v,x,E,O){I();let D=v==="kp"||v==="t1",C=v==="t2",U=n.rng(x*31+v.charCodeAt(0)*7),z=new Ht,L=E.olcu;i.add(z);let H=D?12898520:C?14529416:11122877;i.background=new ee(H),i.fog=new ns(H,26,95);let W=v==="kp"?dt=>1.25*Math.exp(-((dt+15)**2)/14):()=>0,F=new Yn(130,150,40,150).rotateX(-Math.PI/2).translate(0,0,-45),K=F.attributes.position,j=new Float32Array(K.count*3),at=new ee(D?13030106:C?12947292:7635021),lt=new ee(D?11715020:C?11763021:6648127),Wt=new ee;for(let dt=0;dt<K.count;dt++){let Mt=K.getX(dt),Lt=K.getZ(dt);K.setY(dt,W(Lt)+_r(12,45,Math.abs(Mt))*5),Wt.copy(at).lerp(lt,.5+.5*Math.sin(Mt*.31+Lt*.17)*Math.sin(Mt*.07-Lt*.23)),j.set([Wt.r,Wt.g,Wt.b],dt*3)}F.setAttribute("color",new Tn(j,3)),F.computeVertexNormals();let Kt=new de(F,f);Kt.receiveShadow=!0,z.add(Kt);let st=new Ht;for(let dt=0;dt<26;dt++){let Mt=(dt%2?1:-1)*(9+U()*16),Lt=12-dt*4+U()*3;if(C||U()<.25){let yt=P(st,new ur(.6+U()*.9,0),y,Mt,.3,Lt,U()*3,U()*3,0);yt.scale.y=.7}else g(st,Mt,Lt,D)}if(z.add(Ne(st)),d={tur:v,as:x,T:E,q:z,t:0,yol:0,v:0,ses:O,tepe:W,sure:5.8,es:E.kok.parent,is:0,kar:D,n:0,x:0},i.add(E.kok),E.kule.rotation.y=0,E.namlu.rotation.z=.1,v==="db"){d.kut=[];for(let dt=0;dt<2+x;dt++){let Mt=new Ht,Lt=.36+U()*.12,yt=4.6+U()*1.6;P(Mt,ut(Lt,Lt,yt,14),u,0,0,0,0,0,Math.PI/2),[-1,1].forEach(De=>P(Mt,ut(Lt*.9,Lt*.9,.03,14),p,De*yt/2,0,0,0,0,Math.PI/2));let it=Ne(Mt);it.position.set((U()-.5)*.8,Lt,-L.L/2-6-dt*2.4),z.add(it),d.kut.push({m:it,r:Lt})}}if(v==="zh"){let dt=il(1,1);dt.g.position.set(-3.5,0,-15),dt.g.rotation.y=-.2,z.add(dt.g),d.rb=dt,d.top=[]}if(v==="pj"){d.hd=[-.42,0,.42].map((Mt,Lt)=>{let yt=new Ht;P(yt,ut(.9,.9,.12,24),J.beyaz,0,1.7,0,Math.PI/2),P(yt,ut(.6,.6,.13,24),J.kirmizi,0,1.7,.01,Math.PI/2),P(yt,ut(.27,.27,.14,20),J.beyaz,0,1.7,.02,Math.PI/2),P(yt,ye(.14,1.6,.1),u,0,.8,-.05);let it=Ne(yt),De=15+Lt*1.5;return it.position.set(-Math.sin(Mt)*De,-3,-Math.cos(Mt)*De),z.add(it),{m:it,a:Mt,g:0}});let dt=new bn(.12,1.5+x*.35,15,24,1,!0).translate(0,-7.5,0).rotateX(Math.PI/2);d.isin=new de(dt,new An({color:16774095,transparent:!0,opacity:.2,depthWrite:!1,side:ai})),d.isin.position.set(E.olcu.L*.1,0,0),z.add(d.isin)}v==="rd"&&(d.hd=[[-5,-9],[4.5,-12],[-1,-16]].slice(0,x).map(([dt,Mt])=>{let Lt=P(z,new ur(1.7,0),y,dt,.8,Mt);Lt.scale.set(1.2,.8,.8),Lt.castShadow=!0;let yt=il(dt>0?2:0,0);yt.g.position.set(dt,0,Mt-1.6),z.add(yt.g);let it=P(z,new on(.34,.7,4).rotateX(Math.PI),Zt(14263083),dt,5,Mt-1.6);return it.scale.setScalar(.001),{o:it,u:Math.hypot(dt,Mt),g:0}}),d.hlk=new de(new Br(.94,1,64).rotateX(-Math.PI/2),new An({color:5148579,transparent:!0,opacity:.55,depthWrite:!1})),d.hlk.position.y=.08,z.add(d.hlk),d.sure=5.4),v[0]==="t"&&(d.yol=-11,d.sure=6.6),v==="mt"&&(d.sure=5.2)}function A(v){if(!d)return!0;let x=d,E=x.T,O=E.olcu;x.t+=v;let D=x.t,C=x.tur[0]==="t",U=x.tur==="db"?2.7:x.tur==="kp"?3.9:x.tur==="mt"?1.2+_r(.6,3,D)*(6+x.as*1.6):C?Math.min(6,Math.max(0,-x.yol)*1.6):0;x.v+=(U-x.v)*(1-Math.exp(-v*3)),x.yol+=x.v*v;let z=-x.yol,L=O.L*.4,H=x.tepe(z-L),W=x.tepe(z+L);if(E.kok.position.set(0,Math.max((H+W)/2,x.tepe(z)-.05),z),E.kok.rotation.set(Math.atan2(H-W,2*L),0,0),(x.is-=v)<0&&x.v>.6){x.is=.09;let F=x.kar?15134193:11115650;[-1,1].forEach(K=>h(K*O.en*.82,.3+W,z+O.L*.5,.35+x.v*.05,F,K*.4,.5+x.v*.08,1)),x.tur==="mt"&&[-1,1].forEach(K=>h(K*O.en*.6,O.yuk*.78,z+O.L*.52,.3,8750986,0,1.2,1.2))}if(x.tur==="db"){let K=z-O.bic-.1;x.kut.forEach(j=>{let at=j.m,lt=K-j.r;at.position.z>lt&&(at.rotation.x-=(at.position.z-lt)/j.r,j.deg||(j.deg=1,x.ses("tik"),h(at.position.x,.4,at.position.z,.8,11115650)),at.position.z=lt),j.deg&&(K=at.position.z-j.r)})}if(x.tur==="zh"){if(x.rb.kol.rotation.x=-(.2+.8*Math.max(0,Math.sin((D-.2)*3.3))),x.n<3&&D>.9+x.n*1.25){let F=P(x.q,new mn(.42,16,12),Zt(10127978),-3.2,2.6,-14.4);F.castShadow=!0;let K=(x.n-1)*.5,j=O.yuk*.55,at=z-O.L*.5,lt=.95;x.top.push({m:F,vx:(K+3.2)/lt,vy:(j-2.6)/lt+4.9*lt,vz:(at+14.4)/lt,S:lt}),x.n++,x.ses("havan")}x.top.forEach(F=>{F.vy-=9.8*v,F.m.position.x+=F.vx*v,F.m.position.y+=F.vy*v,F.m.position.z+=F.vz*v,(F.S-=v)<=0&&!F.s&&(F.s=1,F.vz*=-.42,F.vx=-F.vx*.6-1.5,F.vy=4.5,x.ses("celik"),h(F.m.position.x,F.m.position.y,F.m.position.z,.5,12104872)),F.m.position.y<.42&&F.s&&(F.m.position.y=.42,F.vy=Math.abs(F.vy)*.45,F.vx*=.8,F.vz*=.8)})}if(x.tur==="pj"){let F=-.62+_r(.4,4.6,D)*1.24;E.kule.rotation.y=F,x.isin.position.set(0,O.yuk+.35,-.6),x.isin.rotation.set(-.1,F,0),x.hd.forEach(K=>{F>K.a-.1&&!K.s&&(K.s=1,x.ses("tam")),K.g+=((K.s?1:0)-K.g)*(1-Math.exp(-v*4)),K.m.position.y=-3+3*K.g,K.m.rotation.y=K.a})}if(x.tur==="rd"){let F=_r(.4,3.8,D)*21;x.hlk.scale.set(F+.01,1,F+.01),x.hlk.material.opacity=.55*(1-_r(15,21,F)),x.hd.forEach(K=>{F>K.u&&!K.s&&(K.s=1,x.ses("tam")),K.g+=((K.s?1:0)-K.g)*(1-Math.exp(-v*5)),K.o.scale.setScalar(Math.max(.001,K.g)),K.o.position.y=3.6+Math.sin(D*2)*.12,K.o.rotation.y=D})}if(C){if(E.kule.rotation.y=Math.sin(_r(2,5.4,D)*Math.PI*2)*.5,E.namlu.rotation.z=.08+_r(2.2,4.2,D)*.3-_r(4.6,5.6,D)*.2,D>4.3&&!x.ates){x.ates=1,x.gr=.32;let F=E.ucu(_n(0,0,0));for(let K=0;K<5;K++)h(F.x,F.y,F.z-K*.3,.45+K*.1,12171700,0,.5,-2-K);x.ses("top")}x.gr=(x.gr||0)*Math.exp(-v*9)}return E.guncelle(x.yol,x.gr||0,D),l.forEach(F=>{if(!F.m.visible)return;if(F.t+=v,F.t>1.5){F.m.visible=!1;return}F.m.position.x+=F.vx*v,F.m.position.y+=F.vy*v,F.m.position.z+=F.vz*v;let K=F.t/1.5;F.m.scale.setScalar(F.r*(1.6+K*3.4)),F.m.material.opacity=.6*Math.min(1,F.t*5)*(1-K)}),D>x.sure}function b(v,x){if(!d)return;let E=d,O=E.T.olcu,D=-E.yol,C=v<x?1.55:1,z=(6.5+O.L*.95)*C;r.aspect=v/x,r.updateProjectionMatrix();let L=-.72,H=O.yuk*1.05+1.2,W=D,F=D-1.2,K=O.yuk*.5;E.tur==="pj"||E.tur==="rd"?(L=Math.PI-.5,H=O.yuk*1.9+1.5,F=D-6,K=1):E.tur==="zh"?(L=-1.35,H=O.yuk+1.4,F=D-1.6,z*=1.12):E.tur==="mt"?(L=2.45-_r(0,5,E.t)*.75,F=D+.6,K=O.yuk*.6):E.tur[0]==="t"?(L=-.9+_r(1,6.4,E.t)*1.7,W=F=Math.min(D,3)*.6,H=O.yuk*.9+1,K=O.yuk*.62):L=-.82+E.t*.03,r.position.set(Math.sin(L)*z,H,W-Math.cos(L)*z),r.lookAt(0,K,F),a.target.position.set(0,0,D-3),a.position.set(-9,17,D-12),t.render(i,r)}function I(){if(!d)return;let v=d;d=null,l.forEach(x=>{x.m.visible=!1}),i.remove(v.T.kok),v.T.kok.position.set(0,0,0),v.T.kok.rotation.set(0,0,0),v.es&&v.es.add(v.T.kok),oi(v.q)}return{basla:M,adim:A,ciz:b,bitir:I}}var Yi=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function qn(n){return Fa(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new ee(e),r=t.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return t.setAttribute("color",new Tn(s,3)),t}))}var yM=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function sm(n,t){let e=new Uh({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=ks,e.toneMapping=Vo,e.toneMappingExposure=.86;let i=new cr,r=new Dn(44,1,.5,420),s=new Dn(44,1,.5,420),a=new ka(e),o=a.fromScene(new Oh,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new cs(16777215,8947848,1.2),c=new hs(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new ns(16777215,40,190);let h=new si({vertexColors:!0,flatShading:!0}),d=new si({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],u=0,p=0,y=0,g=1,m=1;function M(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[u])),e.setSize(g,m,!1),c.castShadow=u<4}function A(S){if(p++,y+=S,p<80)return;let w=y/p;p=0,y=0,w>.026&&u<f.length-1&&(u++,M())}function b(S,w){g=S,m=w,[r,s].forEach(k=>{k.aspect=S/w,k.fov=S>=w?50:57,k.updateProjectionMatrix()}),M()}function I(S,w){let k=t.rng(w);return Ni(256,256,B=>{for(let G=0;G<4;G++){B.fillStyle=S[Math.floor(k()*3)],B.fillRect(0,G*64,256,64),B.strokeStyle="rgba(80,48,18,.3)",B.lineWidth=2;for(let tt=0;tt<5;tt++){let rt=G*64+6+k()*52,bt=k()*8-4;B.beginPath(),B.moveTo(0,rt),B.bezierCurveTo(80,rt+bt,170,rt-bt,256,rt),B.stroke()}B.fillStyle="rgba(66,38,14,.75)",B.fillRect(0,G*64,256,3),B.beginPath(),B.arc(12,G*64+32,3.4,0,7),B.arc(244,G*64+32,3.4,0,7),B.fill()}},!0)}let v={a:Zt(16777215,{map:I(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Zt(16777215,{map:I(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Zt(16777215,{map:I(["#80552C","#744A25","#8C6034"],13),roughness:.9})};v.a.userData.kutuUv=v.b.userData.kutuUv=v.k.userData.kutuUv=.42;let x=Zt(5857642,{roughness:.5,metalness:.4}),E=Zt(2365197,{roughness:1}),O=Zt(14997176,{roughness:.95,side:ai}),D=Zt(13482894,{roughness:1}),C=Zt(8226445,{roughness:.4,metalness:.5}),U=[];function z(S){let w=0;for(let k of U){let B=(S-k.z)/k.w;if(B>-.5&&B<.5){let G=Math.cos(B*Math.PI);w+=k.h*G*G}}return w}let L=S=>1-Yi(26,62,S),H=null,W=null,F=null,K=null,j=0,at=new de(new mn(330,24,16),new An({side:zn,fog:!1,depthWrite:!1}));at.renderOrder=-2,i.add(at);function lt(S,w,k,B){let G=new Si(S,w,Math.max(1,k.length)),tt=new pn;return G.count=k.length,k.forEach((rt,bt)=>{tt.position.set(rt[0],rt[1],rt[2]),tt.rotation.set(0,rt[4]||0,0),tt.scale.setScalar(rt[3]),rt[5]&&(tt.scale.y*=rt[5]),tt.updateMatrix(),G.setMatrixAt(bt,tt.matrix)}),G.castShadow=!!B,G.receiveShadow=!!B,G.frustumCulled=!1,H.add(G),G}function Wt(S,w,k,B,G){U=B||[],H&&(oi(H),oi(W)),F=yM[S];let tt=F,rt=t.rng(w*313+7);H=new Ht,W=new Ht,i.add(H,W),j=k,i.fog.color.set(tt.sis),i.fog.near=45,i.fog.far=tt.bitki==="us"||tt.bitki==="volkan"?210:230,l.color.set(tt.goge[0]),l.groundColor.set(tt.goge[1]),l.intensity=tt.goge[2],c.color.set(tt.gunes[0]),c.intensity=tt.gunes[1],at.material.map&&at.material.map.dispose();let bt="#"+new ee(tt.sis).getHexString();at.material.map=Ni(512,512,(Ft,Qt,be)=>{let ke=Ft.createLinearGradient(0,0,0,be);if(ke.addColorStop(0,tt.gok[0]),ke.addColorStop(.3,tt.gok[0]),ke.addColorStop(.42,tt.gok[1]),ke.addColorStop(.495,tt.gok[2]),ke.addColorStop(.51,bt),ke.addColorStop(1,bt),Ft.fillStyle=ke,Ft.fillRect(0,0,Qt,be),tt.bitki==="us"){Ft.fillStyle="rgba(215,226,242,.75)";for(let Vn=0;Vn<190;Vn++)Ft.beginPath(),Ft.arc(rt()*Qt,be*(.1+rt()*.36),.35+rt()*.5,0,7),Ft.fill()}}),at.material.needsUpdate=!0;let Bt=34,Vt=-(k+190),me=new Yn(200,Bt-Vt,66,Math.round((Bt-Vt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Bt+Vt)/2),ae=me.attributes.position,Fe=new Float32Array(ae.count*3),Re=tt.yer.map(Ft=>new ee(Ft)),Le=new ee(tt.yol),sn=new ee;for(let Ft=0;Ft<ae.count;Ft++){let Qt=ae.getX(Ft),be=ae.getZ(Ft),ke=Math.abs(Qt),Vn=Math.sin(Qt*.19+be*.11)+Math.sin(Qt*.07-be*.17+2)*1.2,an=Yi(13,40,ke)*(2.4+Vn*1.7)+Math.max(0,ke-38)*.16+(ke>4?Math.sin(Qt*.9+be*.7)*.05:0)+z(be)*L(ke);ae.setY(Ft,an),sn.copy(Re[0]).lerp(Re[1],Yi(-1,1.6,Vn)).lerp(Re[2],Yi(.55,1,Math.sin(Qt*.37-be*.29))*.6),sn.lerp(Le,(1-Yi(2.6,5.2,ke))*.85),Fe.set([sn.r,sn.g,sn.b],Ft*3)}me.setAttribute("color",new Tn(Fe,3)),me.computeVertexNormals();let He=new de(me,new si({vertexColors:!0}));He.receiveShadow=!0,H.add(He);let Pn=Ft=>{let Qt=new Yn(.62,Bt-Vt,1,Math.round((Bt-Vt)/1.6)).rotateX(-Math.PI/2).translate(Ft,.02,(Bt+Vt)/2),be=Qt.attributes.position;for(let ke=0;ke<be.count;ke++)be.setY(ke,be.getY(ke)+z(be.getZ(ke)));return Qt.computeVertexNormals(),Qt},yi=[];[-1.05,1.05].forEach(Ft=>yi.push([Pn(Ft),Le.clone().multiplyScalar(.84)]));let $n=new de(qn(yi),h);$n.receiveShadow=!0,H.add($n);let wr=(Ft,Qt)=>{let be=Math.abs(Ft),ke=Math.sin(Ft*.19+Qt*.11)+Math.sin(Ft*.07-Qt*.17+2)*1.2;return Yi(13,40,be)*(2.4+ke*1.7)+Math.max(0,be-38)*.16+z(Qt)*L(be)},ir=[],Jr=[],kd=[],yu=()=>rt()<.5?-1:1;for(let Ft=Bt-14;Ft>Vt+20;Ft-=2.1){let Qt=yu()*(17+rt()*rt()*62);ir.push([Qt,wr(Qt,Ft)-.1,Ft,.9+rt()*.9,rt()*6])}for(let Ft=Bt-10;Ft>Vt+20;Ft-=5.5){let Qt=yu()*(16.5+rt()*40);Jr.push([Qt,wr(Qt,Ft)-.2,Ft+rt()*3,.8+rt()*1.1,rt()*6])}for(let Ft=Bt;Ft>Vt+30;Ft-=1.5){let Qt=yu()*(4.6+rt()*13);kd.push([Qt,wr(Qt,Ft),Ft,.12+rt()*.22,rt()*6,.7])}let $a=(Ft,Qt)=>qn([[new ur(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Ft],[new ur(.8,0).translate(1.2,.35,.4),Qt]]),Nd=(Ft,Qt,be)=>qn([[ut(.18,.26,1.2,7).translate(0,.6,0),be?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(ke=>[[new on(1.7-ke*.36,1.9,8).translate(0,1.9+ke*1,0),ke%2?Ft:Qt],...be?[[new on(1.2-ke*.26,1.34,8).translate(0,2.2+ke*1,0),"#BFCDD4"]]:[]])]),og=(Ft,Qt)=>qn([0,1,2,3].map(be=>[ut(2.3-be*.35,2.7-be*.35,1.8,7).rotateY(be).translate(Math.sin(be)*.25,.9+be*1.75,0),be%2?Ft:Qt]).concat([[ut(2,1.5,.9,7).translate(.2,7.6,0),Ft]])),rr=tt.bitki;if(rr==="cam"&&(lt(Nd("#3d5234","#33472d"),h,ir),lt($a("#7c8078","#6d716a"),h,Jr)),rr==="kar"&&(lt(Nd("#94a9a8","#8b9f9f",!0),h,ir),lt($a("#b9c6cf","#abb9c4"),h,Jr)),rr==="kanyon"&&(lt(og("#a35c3e","#b56d48"),h,Jr.map(Ft=>[Ft[0]*1.35,Ft[1]-.4,Ft[2],Ft[3],Ft[4]])),lt($a("#a8623f","#8f5236"),h,ir.filter((Ft,Qt)=>Qt%2)),lt(qn([[new hr(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Ft=>[[new hr(.17,.5,3,7).rotateZ(Math.PI/2).translate(Ft*.5,1.2+Ft*.25,0),"#577246"],[new hr(.17,.7,3,7).translate(Ft*.82,1.65+Ft*.25,0),"#5e7a4c"]])]),h,ir.filter((Ft,Qt)=>Qt%2===0))),rr==="volkan"&&(lt(qn([[new on(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new on(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),h,ir.filter((Ft,Qt)=>Qt%2)),lt($a("#4a3a3b","#3d2f31"),h,Jr),lt(qn([[new bn(1.5,1.7,.1,9),"#a8482b"],[new bn(.95,1,.13,8),"#c9683a"]]),new An({vertexColors:!0}),Jr.map((Ft,Qt)=>[Math.sign(Ft[0])*(15+Qt*7%9),wr(15+Qt*7%9,Ft[2])+.22,Ft[2]-4,1,0]).filter((Ft,Qt)=>Qt%2))),rr==="us"){let Ft=qn([[ye(6,3.4,5,0,1.7,0),"#3c4b57"],[new bn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[ye(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),Qt=qn([...[-1,1].flatMap(an=>[-1,1].map(Es=>[ut(.1,.12,6,6).translate(an*.9,3,Es*.9),"#46535e"])),[ye(2.6,.2,2.6,0,6,0),"#46535e"],[ye(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[ye(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),be=qn([[ye(.12,1.7,.12,-1.6,.85,0),"#53616b"],[ye(3.2,.09,.06,0,1.45,0),"#5b6973"],[ye(3.2,.09,.06,0,.8,0),"#5b6973"]]),ke=Jr.filter((an,Es)=>Es%3===0).map(an=>[Math.sign(an[0])*(24+Math.abs(an[0])*.5),.4+wr(24+Math.abs(an[0])*.5,an[2])*.6,an[2],1,0]);lt(Ft,h,ke),lt(new Yn(1.5,.7).translate(1.9,2.6,2.56),new An({color:12560744}),ke),lt(Qt,h,Jr.filter((an,Es)=>Es%3===1));let Vn=[];for(let an=Bt;an>Vt+20;an-=3.2)Vn.push([-15.5,.2,an,1,Math.PI/2],[15.5,.2,an,1,Math.PI/2]);lt(be,h,Vn),lt($a("#4a5a5e","#3e4c52"),h,ir.filter((an,Es)=>Es%3===0))}lt(new ur(1,0),new si({color:new ee(tt.yer[1]).lerp(new ee(9079430),.35),flatShading:!0}),kd),sg(w,k,wr,G);let ja=[],lg=new ee(tt.sis);for(let Ft=0;Ft<46;Ft++){let Qt=-2.9+5.8*(Ft+rt()*.7)/46,be=215+rt()*60,ke=20+rt()*34*(.45+Math.min(1,Math.abs(Qt)*1.5)),Vn=new ee(tt.dag[Ft%2]).lerp(lg,(be-215)/110+.12),an=rr==="kanyon"?new bn(15+rt()*9,24+rt()*10,ke*.8,7):new on(26+rt()*24,ke,7,3);an.rotateY(rt()*6).translate(Math.sin(Qt)*be,ke*.36-3,-Math.cos(Qt)*be),ja.push([an,Vn]),rr==="kar"&&ja.push([new on(9+rt()*5,ke*.3,7).translate(Math.sin(Qt)*(be-1),ke*.76-2,-Math.cos(Qt)*(be-1)),"#d9e3e9"])}rr==="volkan"&&(ja.push([new bn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new bn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Ft,Qt])=>{for(let be=0;be<7*Qt;be++){let ke=13+be*6.63,Vn=70-be*9.4,an=Ft+Math.sin(be*1.7)*.07;ja.push([ye(2.6+be*.35,12.4,2.6).rotateX(-.62).rotateY(-an).translate(52+Math.sin(-an)*ke*.97,Vn,-205+Math.cos(an)*ke*.97),be%2?"#b9552f":"#c26238"])}}));let cg=new de(qn(ja),new si({vertexColors:!0,flatShading:!0,fog:!1}));if(W.add(cg),rr==="us"){let Ft=new de(new ss(15,40),new An({fog:!1,map:Ni(256,256,Qt=>{Qt.fillStyle="#cdd7e2",Qt.fillRect(0,0,256,256),Qt.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(be=>{Qt.beginPath(),Qt.arc(...be,0,7),Qt.fill()})})}));Ft.position.set(74,96,-260),Ft.lookAt(0,0,0),W.add(Ft)}let Ud=[];for(let Ft=0;Ft<13;Ft++){let Qt=-2.4+4.8*rt(),be=235,ke=62+rt()*60,Vn=3.4+rt()*3.4;for(let an=0;an<5;an++)Ud.push([new Uo(1,2).scale(Vn*(1.7+rt()),Vn*(.55+rt()*.3),Vn).translate(Math.sin(Qt)*be+(an-2)*Vn*1.5,ke+rt()*Vn*.6,-Math.cos(Qt)*be),"#ffffff"])}let hg=new de(qn(Ud),new si({color:new ee(tt.gok[1]).lerp(new ee(16777215),rr==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new ee(tt.gok[1]).multiplyScalar(.25)}));W.add(hg),[H,W].forEach(Ft=>Ft.traverse(Qt=>{Qt!==Ft&&(Qt.updateMatrix(),Qt.matrixAutoUpdate=!1)})),st.count=0,dt.length=0,Se.forEach(Ft=>{Ft.visible=!1}),q()}let Kt=170,st=new Si(new Fn(1,1,1),Zt(16777215,{roughness:.85}),Kt),dt=[],Mt=new pn,Lt=new ee;for(let S=0;S<Kt;S++)st.setColorAt(S,Lt.set(16777215));st.count=0,st.frustumCulled=!1,st.castShadow=!0,i.add(st);let yt=["#B9854C","#A97540","#C29158","#8a5a2c"],it=Math.random;function De(S,w,k,B,G,tt,rt=1){for(let bt=0;bt<tt;bt++){let Bt=it()*6.28,Vt=it()*B*.8;dt.push({x:S+Math.cos(Bt)*Vt,y:w+Math.sin(Bt)*Vt,z:k+it()*.2,vx:(Math.cos(Bt)*2.6+(it()-.5)*2)*rt,vy:(2+Math.sin(Bt)*2.4+it()*3)*rt,vz:(-1.2-it()*3.4)*rt,a:it()*6,b:it()*6,va:(it()-.5)*9,vb:(it()-.5)*7,w:B*(.22+it()*.34),h:B*(.12+it()*.16),d:.1+it()*.08,om:1.5+it()*.6,c:G&&bt%3===0?G:yt[bt%4]})}dt.length>Kt&&dt.splice(0,dt.length-Kt)}function oe(S){for(let w=dt.length-1;w>=0;w--){let k=dt[w];k.vy-=12*S,k.x+=k.vx*S,k.y+=k.vy*S,k.z+=k.vz*S,k.a+=k.va*S,k.b+=k.vb*S;let B=z(k.z)+.08;k.y<B&&(k.y=B,k.vy<-1?k.vy*=-.28:k.vy=0,k.vx*=.7,k.vz*=.7,k.va*=.6,k.vb*=.6),(k.om-=S)<=0&&dt.splice(w,1)}st.count=dt.length,dt.forEach((w,k)=>{let B=Math.min(1,w.om*2.4);Mt.position.set(w.x,w.y,w.z),Mt.rotation.set(w.a,w.b,w.a*.6),Mt.scale.set(w.w*B,w.h*B,w.d*B),Mt.updateMatrix(),st.setMatrixAt(k,Mt.matrix),st.setColorAt(k,Lt.set(w.c))}),st.instanceMatrix.needsUpdate=!0,st.instanceColor.needsUpdate=!0}let _e=Ni(64,64,S=>{let w=S.createRadialGradient(32,32,2,32,32,31);w.addColorStop(0,"rgba(255,255,255,.85)"),w.addColorStop(.5,"rgba(255,255,255,.4)"),w.addColorStop(1,"rgba(255,255,255,0)"),S.fillStyle=w,S.fillRect(0,0,64,64)}),Se=[];for(let S=0;S<44;S++){let w=new Cs(new is({map:_e,transparent:!0,opacity:0,depthWrite:!1}));w.visible=!1,i.add(w),Se.push(w)}function mt(S,w,k,B,G,tt,rt=0,bt=0,Bt=0,Vt=.42){for(let me=0;me<B;me++){let ae=Se.find(Fe=>!Fe.visible);if(!ae)return;ae.visible=!0,ae.material.color.set(tt||F.yol).multiplyScalar(.8),ae.material.opacity=0,ae.position.set(S+(it()-.5)*G,w+(it()-.5)*G*.6,k+(it()-.5)*G),ae.userData={vx:rt*(.4+it()*.6)+(it()-.5)*.7,vy:bt*(.4+it()*.6)+.25+it()*.4,vz:Bt*(.4+it()*.6)+(it()-.5)*.7,r:G*(.8+it()*.5),t:0,om:.9+it()*.5,g:Vt},ae.scale.setScalar(.01)}}function wt(S){Se.forEach(w=>{if(!w.visible)return;let k=w.userData;if(k.t+=S,k.t>=k.om){w.visible=!1;return}let B=k.t/k.om;k.vx*=Math.exp(-S*2),k.vz*=Math.exp(-S*2),w.position.x+=k.vx*S,w.position.y+=k.vy*S,w.position.z+=k.vz*S,w.scale.setScalar(k.r*(.8+B*1.5)),w.material.opacity=Math.min(1,B*7)*(1-B)*k.g})}let Tt={};function Xt(S,w,k,B,G){let tt=[S,w,k,B,G].join("|");if(Tt[tt])return Tt[tt];let rt=S==="kapak"?t.kapak(64):t.tahta(S,64,w,k,B,G),bt=new Is(rt);bt.colorSpace=Zn,bt.anisotropy=4;let Bt=Zt(16777215,{map:bt,alphaTest:.5,roughness:.8});return Bt.userData.oran=rt.olcu/64,Tt[tt]=Bt}let kt=(()=>{let S=new Or;return S.moveTo(-1,.9),S.lineTo(0,1),S.lineTo(1,.9),S.lineTo(.94,-.15),S.quadraticCurveTo(.7,-.75,0,-1),S.quadraticCurveTo(-.7,-.75,-.94,-.15),S.closePath(),S})(),le={yuvarlak:new bn(1,1,.2,32).rotateX(Math.PI/2),kare:new Fn(2,2,.2),kalkan:new Ls(kt,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};le.kapak=le.yuvarlak;let Jt=new Yn(1,1),ue=new Fn(1,1,1),ne=[],fe=[];function q(){qe.forEach(S=>{S.visible=!1}),X([],0),ne.forEach(S=>i.remove(S)),ne=[],fe.forEach(S=>oi(S.g)),fe=[],xe&&(oi(xe.g),xe=null),Dd(),Object.values(Ys).forEach(S=>S.forEach(w=>{w.visible=!1}))}let Et=new mn(.5,18,14),re={kar:Zt(14542572,{roughness:.95}),cam:Zt(11106618),kanyon:Zt(6258566),volkan:Zt(10129034),us:Zt(9075270)},Te=()=>{let S=new de(Et,re[F.bitki]);return S.castShadow=!0,i.add(S),ne.push(S),S},Pt=()=>re[F.bitki].color.getHex(),qe=[rl(),rl(),rl(),rl()];qe.forEach(S=>i.add(S));let ie=(S,w,k,B)=>{let G=qe[S];G.visible=B>.01,G.visible&&(G.position.set(w,z(k)+.09,k),G.material.opacity=.8*B)},ge=new on(.26,.5,4).rotateX(Math.PI),N=Zt(14263083,{roughness:.6}),_=[0,1,2].map(()=>{let S=new de(ge,N);return S.visible=!1,i.add(S),S}),X=(S,w)=>_.forEach((k,B)=>{let G=S[B];k.visible=!!G,G&&(k.position.set(G.x,G.y+G.r+(G.guc?2.1:G.tip==="robot"?1.3:.55)+Math.sin(w*2)*.08,G.z),k.rotation.y=w*.8)});function vt(S,w,k){let B=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let G=0;G<20;G++){let tt=it()*6.28;dt.push({x:S+Math.cos(tt)*.5,y:w-.7+it()*1.7,z:k-.4+it()*.4,vx:Math.cos(tt)*2.6,vy:2+it()*3.4,vz:Math.sin(tt)*2.2,a:it()*6,b:it()*6,va:(it()-.5)*6,vb:(it()-.5)*5,w:.25+it()*.4,h:.18+it()*.3,d:.14+it()*.2,om:1.9+it()*.7,c:B[G%4]})}}function gt(S){if(S.tip==="fici"){eg(S);return}let w=new Ht,k=new Ht;w.add(k),w.userData={tb:k,k:""},S.nes=w;let B=S.kilit?"kapak":S.sekil,G=new de(le[B],S.zirh||S.kilit?x:v.k);G.scale.set(S.r*(S.zirh?1.05:.99),S.r*(S.zirh?1.05:.99),1),G.castShadow=!0,G.receiveShadow=!0;let tt=new de(Jt,Xt(B,S.renk,0,S.no,S.zirh));if(tt.position.z=.108,tt.receiveShadow=!0,k.add(G,tt),w.userData.yz=tt,w.userData.bd=G,S.tip==="robot"){let rt=il(S.tn,S.atar);w.add(rt.g),w.userData.rb=rt,S.guc&&(w.userData.cb=ht(w),rt.g.scale.setScalar(1.16))}if(S.tip==="balon"){let rt=tg(S.renk).clone();rt.position.y=S.r,w.add(rt)}if(S.tip==="araba"){let rt=new de(ue,v.a);rt.castShadow=!0,w.add(rt),w.userData.kz=rt;let bt=new Ht;P(bt,ye(1.9,.3,1.1),v.b,0,.62,0),[-.6,.6].forEach(Vt=>[-.5,.5].forEach(me=>P(bt,ut(.3,.3,.16,14),J.siyah,Vt,.3,me,Math.PI/2)));let Bt=Ne(bt);Bt.traverse(Vt=>{Vt.castShadow=!0}),w.add(Bt),w.userData.ar=Bt}if(S.tip==="dik"||S.tip==="cik"||S.tip==="kacak"){let rt=new de(ue,v.a);if(rt.castShadow=!0,w.add(rt),w.userData.kz=rt,S.tip!=="cik"){let bt=new de(ue,v.k);bt.castShadow=!0,w.add(bt),w.userData.ay=bt}}S.tip==="ip"&&[-1,1].forEach(rt=>{let bt=new de(ue,D);w.add(bt),w.userData["i"+rt]=bt}),i.add(w),ne.push(w)}let Rt=[2238508,13208110,15327172].map(S=>new An({color:S,fog:!1})),Dt=new Yn(1,1),ht=S=>{let w=new Ht;return Rt.forEach((k,B)=>{let G=new de(Dt,k);G.position.z=B*.012,w.add(G)}),w.children[0].scale.set(2.14,.34,1),w.children[2].scale.set(.05,.34,1),w.children[2].position.x=-1+2*.35,S.add(w),w};function pt(S){S.nes&&(i.remove(S.nes),ne=ne.filter(w=>w!==S.nes),S.nes=null)}function Nt(S,w){let k=S.nes;if(!k)return;let B=k.userData;if(S.tip==="fici"){ng(S,w);return}let G=(S.k===void 0?1:S.k)*(S.git!==void 0?S.git:Math.max(0,Math.min(1,S.gel)));if(S.k!==void 0&&k.scale.setScalar(.3+.7*G),k.visible=G>.01,!k.visible)return;let tt=S.kilit?"kapak":S.sekil,rt=Math.max(0,Math.min(3,Math.ceil((1-S.hp/S.mhp)*3))),bt=tt+rt;if(B.k!==bt){B.k=bt;let ae=Xt(tt,S.renk,tt==="kapak"?0:rt,S.no,S.zirh);B.yz.material=ae,B.yz.scale.setScalar(ae.userData.oran*S.r),tt!=="kapak"&&B.bd.geometry!==le[tt]&&(B.bd.geometry=le[tt])}let Bt=1-(1-G)*(1-G),Vt=S.tip==="dik"||S.tip==="kacak"||S.tip==="cik"||S.tip==="araba";B.ar&&B.ar.position.set(0,-S.y,-.25);let me=Vt?(1-Bt)*(S.y+S.r+.4):0;if(k.position.set(S.x,S.y-me,S.z),B.tb.scale.setScalar(Vt?1:.25+.75*Bt),B.tb.rotation.set(-S.sal*.16+Math.sin(w*11)*S.sal*.05,Vt?Math.PI*(1-Yi(.62,1,G)):0,(S.a||0)*.6+(S.don||0)),B.cb){let ae=Math.max(.001,S.hp/S.mhp),Fe=B.cb.children[1];B.cg=(B.cg===void 0?1:B.cg)+(ae-(B.cg===void 0?1:B.cg))*.14,Fe.scale.set(2*B.cg,.2,1),Fe.position.x=-1+B.cg,B.cb.position.set(0,2.55,.3)}if(B.rb){let ae=B.rb;ae.g.position.y=-S.y,ae.alt.rotation.y=S.ay||0,ae.ust.rotation.z=(S.eg||0)+Math.sin(w*11)*S.sal*.03,ae.kol.rotation.x=-(S.kolA||0)+(S.atar?0:.7),k.scale.setScalar(.6+.4*Bt)}if(B.kz){let ae=S.y-0;B.kz.scale.set(.2,ae+.2,.16),B.kz.position.set(0,-ae/2,-.2),B.ay&&(B.ay.scale.set(1,.16,.5),B.ay.position.set(0,-S.y+.08,-.2))}S.tip==="ip"&&[-1,1].forEach(ae=>{let Fe=B["i"+ae],Re=ae*S.r*.55,Le=S.r*.6,sn=S.bx+ae*S.r*.55-S.x,He=S.by-S.y,Pn=Math.hypot(sn-Re,He-Le);Fe.scale.set(.055,Pn*Bt,.055),Fe.position.set((Re+sn)/2,(Le+He)/2,0),Fe.rotation.z=-Math.atan2(sn-Re,He-Le)})}function V(S,w){let k=new Ht;S(k);let B=Ne(k);B.position.z=w,i.add(B);let G={g:B,gel:0,git:null,h:9};return fe.push(G),G}let xt=(S,w,k,B)=>V(G=>{k.forEach(rt=>{P(G,ye(w-S+.5,.12,.12),C,(S+w)/2,rt,-.26),P(G,ye(w-S+.5,.05,.2),x,(S+w)/2,rt-.09,-.26)});let tt=Math.max(...k)+.6;[S-.35,w+.35].forEach(rt=>{P(G,ye(.34,tt,.34),x,rt,tt/2,-.26),P(G,ye(.9,.2,1.1),v.k,rt,.1,-.26)})},B),ct=(S,w,k,B)=>V(G=>{P(G,ye(w-S+1.6,.38,.38),v.a,(S+w)/2,k+.2,0),[S-.3,w+.3].forEach((tt,rt)=>{P(G,ye(.4,k+.4,.4),v.a,tt,k/2+.2,0),P(G,ye(.24,1.9,.24),v.k,tt+(rt?-.65:.65),k-.65,0,0,0,rt?-.78:.78),P(G,ye(1.3,.24,1.3),v.k,tt,.12,0),[-1,1].forEach(bt=>P(G,ye(.2,1.5,.2),v.k,tt,.7,bt*.45,bt*.6))})},B),zt=(S,w)=>V(k=>{S.forEach(([B,G])=>{let tt=Ut(G).clone();tt.position.set(B,G/2,.55),k.add(tt),tt.children.forEach(rt=>{rt.geometry=rt.geometry.clone()})})},w),Ct={};function Ut(S){if(Ct[S])return Ct[S];let w=new Ht,k=S*.13;P(w,ye(S*.94,S*.94,S*.94),v.b);for(let B of[-1,1])for(let G of[-1,1])P(w,ye(S,k,k),v.k,0,B*(S-k)/2,G*(S-k)/2),P(w,ye(k,S,k),v.k,B*(S-k)/2,0,G*(S-k)/2),P(w,ye(k,k,S),v.k,B*(S-k)/2,G*(S-k)/2,0);return[-1,1].forEach(B=>{P(w,ye(k,S*1.2,k*.7),v.k,0,0,B*S*.465,0,0,.785),P(w,ye(k*.7,S*1.2,k),v.k,B*S*.465,0,0,.785,0,0)}),Ct[S]=Ne(w)}function ce(S,w,k){let B=Ut(k).clone();return B.position.set(S,k/2+z(w),w),B.rotation.y=S*7%.6,i.add(B),ne.push(B),B}function Pe(S){i.remove(S),ne=ne.filter(w=>w!==S)}function At(S){for(let w=fe.length-1;w>=0;w--){let k=fe[w];if(k.git!==null){if(k.git+=S,k.git>1.4){oi(k.g),fe.splice(w,1);continue}k.g.position.y=-Yi(.1,1.4,k.git)*11}else k.gel=Math.min(1,k.gel+S*1.6),k.g.position.y=-(1-Yi(0,1,k.gel))*11}}function pe(){fe.forEach(S=>{S.git===null&&(S.git=0)})}let xe=null,ft=1/40,Qe=(S,w)=>new Yn(S*ft,w*ft);function Cn(S){let w=new Ht;return S.forEach(k=>{let B=new Ht;k({k:(bt,Bt,Vt,me,ae,Fe,Re=0,Le=0,sn=0,He=0)=>P(B,_t(me*ft,ae*ft,Fe*ft,.05),bt,(Bt+me/2-190)*ft,(400-Vt-ae/2)*ft,Re*ft,sn,He,Le),s:(bt,Bt,Vt,me,ae,Fe=0,Re)=>P(B,ut(me*ft,(Re||me)*ft,ae*ft,26),bt,(Bt-190)*ft,(400-Vt)*ft,Fe*ft,Math.PI/2),q:B,g:(bt,Bt,Vt,me,ae=0,Fe=0,Re=0,Le=0)=>P(B,bt,Bt,(Vt-190)*ft,(400-me)*ft,ae*ft,Fe,Re,Le)});let G=Ne(B),tt=new hi().setFromObject(G),rt=tt.getCenter(_n(0,0,0));G.children.forEach(bt=>bt.geometry.translate(-rt.x,-rt.y,-rt.z)),G.position.copy(rt),G.userData={o:rt.clone()},w.add(G)}),w}let ji={kale:{on:66,kur:()=>{let S=(w,k)=>B=>{B.k(v.a,w,40,96,360,96);for(let G=0;G<3;G++)[-1,1].forEach(tt=>B.k(v.b,w-4+G*38,14,28,32,24,tt*40));[-1,1].forEach(G=>B.k(v.b,w-6+(G>0?80:0),14,28,32,24,0)),B.k(v.k,w-6,40,108,12,108),B.k(v.k,w-6,178,108,12,106),B.k(v.k,w-8,376,112,24,112),B.k(E,w+40,316,16,46,100),B.k(v.k,w+45,-46,6,62,6),B.g(Ke($e([[0,0],[1.3,-.35],[0,-.75]]),.06,0),k,w+51,-44,0)};return[S(14,J.kirmizi),S(270,J.kirmizi),w=>{w.k(v.b,106,128,84,272,60),w.k(v.k,106,126,84,10,70),[110,152].forEach(k=>w.k(v.a,k,100,30,30,26,18))},w=>{w.k(v.b,190,128,84,272,60),w.k(v.k,190,126,84,10,70),[196,239].forEach(k=>w.k(v.a,k,100,30,30,26,18))},w=>{w.k(E,146,318,88,82,64),w.g(ut(44*ft,44*ft,64*ft,24),E,190,322,0,Math.PI/2),[158,180,202,222].forEach(k=>w.k(x,k-3,292,6,108,6,34)),[330,364].forEach(k=>w.k(x,146,k,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let S=(k,B,G)=>tt=>{tt.g(ut(5*ft,7*ft,G*ft,12),v.k,k,B+G/2,0)},w=(k,B,G,tt)=>rt=>{let bt=new bn(G*.62*ft,G*.62*ft,tt*ft,14,1,!0,-.95,1.9).scale(1,1,.55);rt.g(bt,O,k+G/2,B+tt/2,-14),rt.k(v.k,k-8,B-5,G+16,9,9,4),rt.k(v.k,k-4,B+tt-3,G+8,7,7,4)};return[k=>{k.g(Ke($e([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),v.a,190,400,0),k.g(Ke($e([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),v.k,190,400,0),k.g(Ke($e([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),v.k,190,400,0),[120,160,220,260].forEach(B=>{k.k(E,B-11,334,22,20,126),k.g(ut(6*ft,6*ft,30*ft,12),x,B,344,70,Math.PI/2)})},k=>{k.k(v.b,292,196,62,50,90),k.k(v.k,288,190,70,9,98)},S(96,10,250),S(286,24,220),S(190,0,260),w(34,40,124,140),w(226,50,120,140),w(140,18,100,120),k=>{k.k(v.k,-40,214,78,9,9,0,.32),k.g(Ke($e([[0,0],[1.3,-.35],[0,-.75]]),.06,0),J.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[S=>{let w=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([k,B])=>new St(k,B));S.g(new Ds(w,20).rotateZ(-Math.PI/2),v.a,190,140,0),[90,160,240,310].forEach((k,B)=>S.g(new Kn([1.24,1.26,1.12,.8][B],.05,6,26),v.k,k,140,0,0,Math.PI/2)),S.g(new mn(.55,18,12,0,7,0,1.6),J.isin,160,96,0)},S=>S.k(v.b,86,206,208,14,300,0,0),S=>S.k(v.b,96,74,176,12,270,-10,0),S=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([w,k])=>S.k(v.k,w,80,8,134,8,k*96))},S=>{S.g(Ke($e([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),v.b,340,150,0),S.k(v.b,318,132,52,9,130,0)},S=>{S.k(x,2,62,10,164,20,0,0),S.g(ut(.36,.3,.5,16),J.kirmizi,6,144,0,0,0,Math.PI/2)},S=>{[140,210].forEach(w=>{S.k(v.k,w,220,8,36,8,30),S.k(v.k,w,220,8,36,8,-30)}),[-34,34].forEach(w=>S.s(J.siyah,178,262,17,12,w))}]},cark:{on:34,kur:()=>{let S=(k,B)=>{let G=new Or;return G.absarc(0,0,164*ft,k,B,!1),G.absarc(0,0,122*ft,B,k,!0),G.closePath(),Ke(G,1,.05)},w=[k=>{k.s(v.k,190,172,62,48),k.s(x,190,172,30,62)}];for(let k=0;k<4;k++)w.push(B=>{B.g(S(k*Math.PI/2,(k+1)*Math.PI/2),k%2?v.a:v.b,190,172,0),[.25,.75].forEach(G=>{let tt=(k+G)*Math.PI/2;B.g(ye(122*ft,.55,.5,61*ft,0,0),v.k,190,172,0,0,0,tt)});for(let G=0;G<4;G++){let tt=(k+(G+.5)/4)*Math.PI/2;B.g(ye(.22,.9,1.3,167*ft,0,0),v.k,190,172,0,0,0,tt)}});return w}},robot:{on:62,kur:()=>[S=>{S.k(v.b,134,14,112,104,96),S.k(v.k,128,8,124,10,106),[156,206].forEach(w=>{S.k(E,w-2,92,28,12,100)}),S.k(x,120,44,14,38,40),S.k(x,246,44,14,38,40),S.k(x,186,-24,8,36,8),S.s(J.kirmizi,190,-28,9,14)},S=>{S.k(v.a,104,140,172,166,110),S.k(v.k,98,136,184,12,120),S.k(v.k,98,296,184,14,120),S.k(x,172,116,36,26,40)},S=>{S.k(v.b,22,150,56,128,70),S.k(v.k,76,172,30,26,34),S.k(v.k,16,144,68,14,82),S.k(x,26,276,14,34,40),S.k(x,60,276,14,34,40)},S=>{S.k(v.b,302,150,56,128,70),S.k(v.k,274,172,30,26,34),S.k(v.k,296,144,68,14,82),S.k(x,306,276,14,34,40),S.k(x,340,276,14,34,40)},S=>{S.k(v.a,98,306,58,78,76),S.k(v.k,88,378,76,22,116,10)},S=>{S.k(v.a,224,306,58,78,76),S.k(v.k,214,378,76,22,116,10)}]}};function bl(S,w,k,B,G){let tt=ji[S],rt=new Ht,bt=Cn(tt.kur()),Bt=t.DEV[S].don?172:200;bt.position.y=-(400-Bt)*ft;let Vt=new Ht;return Vt.add(bt),rt.add(Vt),rt.scale.setScalar(w*40),rt.position.set(k,B+(400-Bt)*w,G),i.add(rt),xe={g:rt,dn:Vt,ic:bt,tip:S,t:0,dus:!1,gel:0,y0:B+(400-Bt)*w,h:11},t.DEV[S].don&&(xe.tk=V(me=>{let ae=B+(400-Bt)*w;[-1,1].forEach(Fe=>{[-1,1].forEach(Re=>P(me,ye(.42,Math.hypot(ae,2.2)+.4,.34),v.k,Re*1.1+k,ae/2,Fe*1-.15,0,0,Re*Math.atan2(2.2,ae))),P(me,ye(5.2,.3,.7),v.a,k,.15,Fe*1-.15)})},G)),t.DEV[S].asili&&(xe.tk=ct(k-220*w,k+220*w,B+432*w,G-.3)),tt.on*w}function Ja(S,w){if(!xe)return;let k=xe;if(k.gel=Math.min(1,k.gel+S*.9),!k.dus){k.g.position.y=k.y0-(1-Yi(0,1,k.gel))*12,k.dn.rotation.z=-w;return}k.t+=S,k.ic.children.forEach((B,G)=>{let tt=B.userData;tt.v||(tt.v=_n(tt.o.x*.16+(G*37%7-3)*.03,.3+G%3*.12,.25+G%2*.2),tt.w=_n(.16+G%3*.06,.05,-Math.sign(tt.o.x||1)*(.14+G%4*.04))),!(k.t<G*.09)&&(tt.v.y-=S*1.9,B.position.addScaledVector(tt.v,S),B.rotation.x+=tt.w.x*S,B.rotation.z+=tt.w.z*S)}),k.t>3.4?(oi(k.g),xe=null):k.t>1.8&&(k.g.position.y-=S*4*(k.t-1.8))}function cu(){xe&&(xe.dus=!0)}let Ys={},Ms={top:()=>{let S=new Ht;return P(S,ut(.17,.19,.6,14),J.pirinc,0,0,.1,-Math.PI/2),P(S,new on(.17,.42,14),J.koyu,0,0,-.4,-Math.PI/2),Ne(S)},ry:()=>{let S=new Ht;return P(S,ut(.17,.19,.7,14),J.isin,0,0,.1,-Math.PI/2),P(S,new on(.17,.5,14),J.beyaz,0,0,-.48,-Math.PI/2),Ne(S)},mk:()=>{let S=new Ht;return P(S,ut(.045,.05,.5,8),J.pirinc,0,0,0,-Math.PI/2),Ne(S)},rk:()=>{let S=new Ht;return P(S,ut(.14,.14,.8,12),J.beyaz,0,0,.1,-Math.PI/2),P(S,new on(.14,.34,12),J.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(w=>P(S,ye(w?.03:.5,w?.5:.03,.26),J.kirmizi,0,0,.42)),Ne(S)},hv:()=>{let S=new Ht;return P(S,new mn(.3,16,12),J.koyu),P(S,ut(.12,.2,.3,10),J.celik,0,0,.32,-Math.PI/2),Ne(S)}};Ms.dr=Ms.mk,Ms.bm=ed;let Qi=im(i);function qs(S){let w=Ys[S]||(Ys[S]=[]),k=w.find(B=>!B.visible);return k||(k=Ms[S](),k.traverse(B=>{B.receiveShadow=!1}),i.add(k),w.push(k)),k.visible=!0,k}let El=_n(0,0,0);function Tl(S,w,k,B,G,tt,rt,bt){S.position.set(w,k,B),S.lookAt(El.set(w-G,k-tt,B-rt)),S.scale.setScalar(bt)}let Ss=(S,w,k,B)=>{let G=new Si(new mn(B,8,6),new An({color:w,transparent:!0,opacity:k,depthWrite:!1}),S);return G.frustumCulled=!1,G.visible=!1,i.add(G),G},Al=Ss(60,16777215,.8,.085),wl=Ss(60,16777215,.3,.06);function Zr(S,w){if(S.visible=!!w&&w.length>2,!S.visible)return;let k=Math.min(60,w.length/3|0);S.count=k;for(let B=0;B<k;B++)Mt.position.set(w[B*3],w[B*3+1],w[B*3+2]),Mt.rotation.set(0,0,0),Mt.scale.setScalar(1+B*.045),Mt.updateMatrix(),S.setMatrixAt(B,Mt.matrix);S.instanceMatrix.needsUpdate=!0}let hu=S=>Zr(Al,S),Rl=S=>Zr(wl,S),Cl=[Zt(12165228,{roughness:1}),Zt(10849628,{roughness:1})],uu=Zt(13214780,{roughness:.7}),Il=Zt(10127954,{roughness:.8}),fu=new hr(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),Pl=(S,w)=>V(k=>{S.forEach(B=>{let G=Math.round(B.h/.42),tt=Math.max(2,Math.round(B.w/.95));for(let rt=0;rt<G;rt++)for(let bt=0;bt<tt;bt++)P(k,fu,Cl[(rt+bt)%2],B.x-B.w/2+(bt+.5)*B.w/tt+(rt%2?.12:-.12),.2+rt*.42,B.z-w)})},w),R=(S,w,k,B)=>{let G=new Ht,tt=new Ht;P(G,ye(.14,9,.14),x,-S/2-.14,4.5,0),P(G,ye(.14,9,.14),x,S/2+.14,4.5,0),P(tt,ye(S,w,.16),C,0,0,0),[-.3,.3].forEach(bt=>P(tt,ye(S,w*.1,.02),Il,0,w*bt,.1)),tt.name="p";let rt=Ne(tt);return G.add(rt),G.position.set(k,0,B),G.userData.p=rt,i.add(G),ne.push(G),G},Z=(S,w,k,B,G)=>{let tt=new Ht,rt=new Ht;P(rt,new Kn(B*.62,.13,6,36),v.k);for(let Bt=0;Bt<G;Bt++)P(rt,ye(B,.22,.2,B/2,0,0),v.k,0,0,0,0,0,Bt*6.2832/G);P(rt,ut(.42,.42,.5,16),x,0,0,0,Math.PI/2);let bt=Ne(rt);return bt.position.set(0,w,-.35),tt.add(bt),[-1,1].forEach(Bt=>P(tt,ye(.32,Math.hypot(w,1.5)+.2,.3),v.a,Bt*.75,w/2,-.75,0,0,Bt*Math.atan2(1.5,w))),tt.position.set(S,0,k),tt.userData.d=bt,i.add(tt),ne.push(tt),tt},ot=S=>Pe(S),Q=null;function nt(S,w){Q&&i.remove(Q);let k=new Ht,B=new Ht,G=z(S);P(k,ye(.36,1.5,.36),x,-w,.75,0),P(k,ye(.3,1.1,.3),x,w,.55,0);let tt=6,rt=bt=>{let Bt=new Ht;for(let me=0;me<tt;me++)P(Bt,ye(w/tt-.01,.2,.16,bt*(me+.5)*w/tt,0,0),me%2?x:uu);let Vt=Ne(Bt);return Vt.position.set(-bt*w,1.05,0),k.add(Vt),Vt};k.userData.k=[rt(1),rt(-1)],k.position.set(0,G,S),i.add(k),Q=k}function Gt(S){Q&&Q.userData.k.forEach((w,k)=>{w.rotation.z=(k?-1:1)*S*1.35})}function jt(){Q&&i.remove(Q),Q=null}function Ot(S){return Qi.bag(i),K&&K.at(),K=jf(t,S),i.add(K.kok),K}let Yt=()=>g<m?0:1.3+K.olcu.en*.95;function se(S,w,k,B){let G=z(w)*.45,tt=K.olcu,rt=(g<m?2.4:1.9)+tt.yuk,bt=4.8+tt.L*1.12,Bt=S.fov*Math.PI/360,Vt=Math.atan2(rt,bt-tt.L/2-.1),me=Vt-Math.atan(Math.tan(Bt)*(g<m?.72:.93)),ae=Math.sin(k),Fe=Math.cos(k),Re=Yt();S.position.set(ae*bt+Fe*Re+(B||0),rt+G,w+Fe*bt-ae*Re);let Le=_n(0,0,0).set(-ae*Math.cos(me),-Math.sin(me),-Fe*Math.cos(me));S.lookAt(S.position.clone().add(Le)),S.updateMatrixWorld(!0)}function Ae(S){return se(s,S,0),s}function ze(S,w){let k=K.olcu,B=-.62+Math.sin(w*.16)*.22,G=(4.8+k.L*1.7)*(g<m?1.42:1);r.position.set(Math.sin(B)*G,1.3+k.yuk*.62,S-Math.cos(B)*G),r.lookAt(0,k.yuk*(g<m?1.35:1.05)+.3,S),r.updateMatrixWorld(!0)}let $t=_n(0,0,0);function Oe(S,w,k,B){B=B||r,$t.set(S,w,k).applyMatrix4(B.matrixWorldInverse);let G=-$t.z;return $t.applyMatrix4(B.projectionMatrix),{x:($t.x+1)/2*g,y:(1-$t.y)/2*m,k:m/2/Math.tan(B.fov*Math.PI/360)/G,on:G>0}}let xn=new Ho,nn=new St;function rn(S,w,k,B){nn.set(S/g*2-1,1-w/m*2),xn.setFromCamera(nn,B||r);let G=xn.ray.origin,tt=xn.ray.direction,rt=tt.z<-.01?(k-G.z)/tt.z:60;return tt.y<0&&G.y+tt.y*rt<.05&&(rt=(.05-G.y)/tt.y),_n(G.x+tt.x*rt,G.y+tt.y*rt,G.z+tt.z*rt)}function Hn(S,w,k){Ld(S),ag(S,k||0),oe(S),wt(S),At(S),Ja(S,w)}function te(S){at.position.set(0,0,S),W.position.set(0,0,S);let w=34/1536,k=Math.round(S/w)*w;c.target.position.set(0,0,k-10),c.position.set(-15,27,k+9),K&&(K.kok.position.z=S),e.render(i,r)}let cn=new cr;cn.background=new ee(8160909),cn.environment=o,cn.environmentIntensity=.5,cn.fog=new ns(8160909,24,52),cn.add(new cs(16777215,7827818,1.5));let Be=new hs(16773852,2.6);Be.position.set(6,11,-9),Be.castShadow=!0,Be.shadow.mapSize.set(1024,1024),Object.assign(Be.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),Be.shadow.normalBias=.04,cn.add(Be);{let S=new de(new ss(60,40).rotateX(-Math.PI/2),Zt(6055018,{roughness:.9}));S.receiveShadow=!0;let w=new de(new Br(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Zt(13214780,{roughness:.9}));w.receiveShadow=!0;let k=new de(new bn(4.55,4.55,.02,56),Zt(7042170,{roughness:.85}));k.receiveShadow=!0,cn.add(S,w,k)}let gi=new Dn(30,1,.5,120);function kn(S,w,k,B,G,tt){let rt=S.width,bt=S.height;if(!rt||!bt)return;let Bt=w.kok.parent;cn.add(w.kok);let Vt=w.kok.position.clone(),me=w.kok.rotation.clone();w.kok.position.set(0,0,0),w.kok.rotation.set(0,0,0),w.kok.scale.setScalar(tt||1),gi.aspect=rt/bt;let ae=G||7+w.olcu.L*.85;gi.position.set(Math.sin(k)*ae,B,-Math.cos(k)*ae),gi.lookAt(0,G?w.olcu.tepe*.42:w.olcu.tepe*.46,0),gi.updateProjectionMatrix();let Fe=Math.min(1,1e3/rt);e.setPixelRatio(1),e.setSize(Math.round(rt*Fe),Math.round(bt*Fe),!1),e.render(cn,gi),S.getContext("2d").drawImage(n,0,0,rt,bt),w.kok.scale.setScalar(1),w.kok.position.copy(Vt),w.kok.rotation.copy(me),cn.remove(w.kok),Bt&&Bt.add(w.kok)}let Ar=rm(t,e,o),tr={basla:(S,w,k)=>Ar.basla(S,w,K,k),adim:Ar.adim,ciz:()=>Ar.ciz(g,m),bitir:Ar.bitir},Ci={},Ve=S=>[S.gv,S.nm,S.boya,S.tp,JSON.stringify(S.pr||0),S.aci].join("|"),Nn=S=>!!Ci[Ve(S)];function xi(S,w){let k=Ve(w);if(!Ci[k]){let B=jf(t,Object.assign({sl:{}},w)),G=t.tuval(300,156);B.guncelle(0,0,.4),kn(G,B,w.aci||.95,1.6+B.olcu.yuk*.9,(w.yakin?3:4.4)+B.olcu.L*(w.yakin?1.05:1.42)),B.at(),Ci[k]=G}S.drawImage(Ci[k],-150,-78)}function fn(S){let w=!1,k=()=>{w||(w=!0,S())};setTimeout(k,6e3);let B=["top","mk"].map(qs);e.compileAsync(i,r).then(k,k),B.forEach(G=>{G.visible=!1})}let In={a:v.a,b:v.b,k:v.k,dm:x,kr:E,kz:J.kirmizi,bz:O},er=window.BOSS,Ll=Zt(8094860,{roughness:.5,metalness:.4}),Un=null,Zs=[],Kr=S=>(S-190)*ft,nr=S=>(400-S)*ft;function Km(S,w){let k=In[w[1]];if(w[0]==="k")P(S,_t(w[4]*ft,w[5]*ft,w[6]*ft,.04),k,Kr(w[2]+w[4]/2),nr(w[3]+w[5]/2),(w[7]||0)*ft);else if(w[0]==="d")P(S,ut(w[4]*ft,w[4]*ft,w[5]*ft,24),k,Kr(w[2]),nr(w[3]),(w[6]||0)*ft,Math.PI/2);else if(w[0]==="p"){let B=w[2].map(G=>[Kr(G[0]),nr(G[1])]);kr.area(B.map(G=>new St(G[0],G[1])))<0&&(B=B.reverse()),P(S,Ke($e(B),w[3]*ft,w[3]>12?.05:.02),k,0,0,(w[4]||0)*ft)}else{let B=new mn(1,26,18).scale(w[4]*ft,w[5]*ft,w[5]*ft);P(S,B,k,Kr(w[2]),nr(w[3]),0),[.35,.94].forEach(G=>[-1,1].forEach(tt=>{G>.9&&P(S,new Kn(w[5]*ft*.62,.06,6,24),v.k,Kr(w[2]+tt*w[4]*.78),nr(w[3]),0,0,Math.PI/2)}))}}function Pd(S,w){let k=w.pr?w.pr.q.o:S.Q.govde,B=0;return k.forEach(G=>{let tt,rt,bt,Bt,Vt;if(G[0]==="k")tt=G[2],rt=G[3],bt=tt+G[4],Bt=rt+G[5],Vt=G[6]/2+(G[7]||0);else if(G[0]==="d")tt=G[2]-G[4],bt=G[2]+G[4],rt=G[3]-G[4],Bt=G[3]+G[4],Vt=G[5]/2+(G[6]||0);else if(G[0]==="p"){let me=G[2].map(Fe=>Fe[0]),ae=G[2].map(Fe=>Fe[1]);tt=Math.min(...me),bt=Math.max(...me),rt=Math.min(...ae),Bt=Math.max(...ae),Vt=G[3]/2+(G[4]||0)}else tt=G[2]-G[4],bt=G[2]+G[4],rt=G[3]-G[5],Bt=G[3]+G[5],Vt=G[5];tt<w.px+w.r*.7&&bt>w.px-w.r*.7&&rt<w.py+w.r*.7&&Bt>w.py-w.r*.7&&(B=Math.max(B,Vt))}),B}function Jm(S){Dd();let w=new Ht,k=new Ht,B=new Ht;w.add(k),k.add(B),B.position.set(0,-nr(300),0);let G=He=>{let Pn=new Ht;return He.forEach(yi=>Km(Pn,yi)),Ne(Pn)},tt=S.Q.govde,rt=[];for(let He=0;He<tt.length;He+=2)rt.push(tt.slice(He,He+2));let bt=rt.map(He=>{let Pn=G(He);return B.add(Pn),Pn}),Bt=S.L.map(He=>{if(He.yok)return null;let Pn=He.q.pv||[190,200],yi=new Ht,$n=G(He.q.o);return $n.position.set(-Kr(Pn[0]),-nr(Pn[1]),0),yi.add($n),B.add(yi),yi}),Vt=S.Q.cek,me=(Vt[2]+7)*ft,ae=Pd(S,S.H[S.H.length-1])*ft,Fe=new Ht,Re=[-1,1].map(He=>{let Pn=P(Fe,ye(1,me*2,.16),Ll,0,0,.36);return Pn.castShadow=!0,Pn.userData.s=He,Pn}),Le=new Ht;[-1,1].forEach(He=>{P(Le,ye(.2,me*2+.4,.5),x,He*(me+.1),0,.2),P(Le,ye(me*2+.4,.2,.5),x,0,He*(me+.1),.2)}),P(Le,ye(me*2,me*2,.06),E,0,0,.02);let sn=Ne(Le);Fe.add(sn),Fe.position.set(Kr(Vt[0]),nr(Vt[1]),ae),B.add(Fe),w.scale.setScalar(S.o*40),w.position.set(S.X,S.taban,S.z),i.add(w),Un={d:S,g:w,gv:k,ic:B,govde:bt,par:Bt,kn:Re,kp:Fe,r:me,gel:0},Ld(0)}function Ld(S){for(let Bt=Zs.length-1;Bt>=0;Bt--){let Vt=Zs[Bt];(Vt.t+=S)<0||(Vt.v.y-=S*Vt.yc,Vt.m.position.addScaledVector(Vt.v,S),Vt.m.rotation.x+=Vt.w.x*S,Vt.m.rotation.z+=Vt.w.z*S,Vt.m.position.y<Vt.alt&&Vt.v.y<0&&(Vt.v.set(Vt.v.x*.4,0,Vt.v.z*.4),Vt.w.multiplyScalar(.3),Vt.yc=0,Vt.bat||(Vt.bat=Vt.t)),Vt.bat&&Vt.t>Vt.bat+.8&&(Vt.m.position.y-=S*1.6),Vt.t>3.4&&(oi(Vt.m),Zs.splice(Bt,1)))}if(!Un)return;let{d:w,g:k,gv:B,par:G,kn:tt,r:rt}=Un;Un.gel=Math.min(1,Un.gel+S*.7),k.position.y=w.taban-(1-Yi(0,1,Un.gel))*12,B.position.set(w.bx*ft,nr(300)-w.by*ft,0),B.rotation.z=-w.ba,G.forEach((Bt,Vt)=>{if(!Bt)return;let me=w.L[Vt],ae=me.q.pv||[190,200];Bt.position.set(Kr(ae[0]+me.dx),nr(ae[1]+me.dy),0),Bt.rotation.z=-me.a});let bt=rt*(1-w.kapi*.86);tt.forEach(Bt=>{Bt.scale.x=bt,Bt.position.x=Bt.userData.s*(rt-bt/2)})}function Dl(S,w,k){S.updateMatrixWorld(!0);let B=new hi().setFromObject(S),G=B.getCenter(_n(0,0,0)),tt=new Ht;tt.position.copy(G),i.add(tt),tt.updateMatrixWorld(!0),tt.attach(S),Zs.push({m:tt,t:-(w||0)*.08,yc:k,alt:Math.min(G.y,(B.max.y-B.min.y)*.3+.2),v:_n((G.x-Un.d.X)*.22,.7,.9),w:_n(.35,0,-Math.sign(G.x-Un.d.X||1)*.4)})}function $m(S){let w=Un.par[S];if(!w)return;let k=new hi().setFromObject(w),B=k.getCenter(_n(0,0,0));Un.par[S]=null,Dl(w,0,5),De(B.x,B.y,B.z+.8,1.6,null,12,.9),mt(B.x,B.y,B.z+1,3,2,10521454,0,0,0,.3)}function jm(){if(!Un)return;let S=0;Un.par.forEach(w=>{w&&Dl(w,S++,2.6)}),Un.govde.forEach(w=>Dl(w,S++,2.6)),Dl(Un.kp,S,2.6),oi(Un.g),Un=null}function Dd(){Un&&(oi(Un.g),Un=null),Zs.forEach(S=>oi(S.m)),Zs=[]}function Qm(S,w,k){for(let B=0;B<26;B++)dt.push({x:S+(it()-.5)*4,y:w+(it()-.5)*2,z:k,vx:(it()-.5)*7,vy:5+it()*5,vz:1+it()*4,a:0,b:it()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+it()*.6,c:"#E2B23C"})}let du={};function tg(S){if(du[S])return du[S];let w=new Ht,k=Zt({kirmizi:11030591,mavi:5010321,sari:12096074}[S],{roughness:.55});return P(w,new mn(.95,20,16).scale(1,1.12,1),k,0,1.75,0),P(w,new on(.42,.6,14).rotateX(Math.PI),k,0,.72,0),[-1,1].forEach(B=>P(w,ye(.05,.75,.05),D,B*.28,.12,0,0,0,B*-.3)),du[S]=Ne(w)}let pu=null;function eg(S){if(!pu){let G=new Ht,tt=Zt(10238764,{roughness:.6});P(G,ut(.78,.78,1.9,22),tt),[-.62,.62].forEach(rt=>P(G,ut(.82,.82,.16,22),x,0,rt,0)),P(G,ut(.7,.7,.06,22),x,0,.95,0),P(G,Ke($e([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),J.pirinc,0,.02,.8),P(G,ye(.08,.3,.06),J.siyah,0,.02,.87),P(G,ye(.08,.08,.06),J.siyah,0,-.22,.87),pu=Ne(G)}let w=new Ht,k=pu.clone(),B=new de(ue,v.k);B.castShadow=!0,w.add(k,B),w.userData={b:k,kz:B},S.nes=w,i.add(w),ne.push(w)}function ng(S,w){let k=S.nes,B=S.git!==void 0?S.git:Math.max(0,Math.min(1,S.gel)),G=1-(1-B)*(1-B);k.visible=B>.01,k.position.set(S.x,S.y-(1-G)*(S.y+1.6),S.z),k.userData.b.rotation.z=Math.sin(w*11)*S.sal*.05,k.userData.kz.scale.set(1.5,Math.max(.05,S.y-.95),1.2),k.userData.kz.position.y=-.95-Math.max(.05,S.y-.95)/2}function ig(S,w,k,B,G){let tt=new Ht;P(tt,ye(S,w,.18),C,0,w/2,0),[.2,.5,.8].forEach(bt=>P(tt,ye(S,.16,.08),x,0,w*bt,.12)),P(tt,ye(.3,w+.3,.4),Il,-G*(S/2-.15),w/2,.02);let rt=Ne(tt);return rt.position.set(k,0,B),i.add(rt),ne.push(rt),rt}let bs=new Ht,kl=new Ht;P(bs,ut(.05,.07,3.6,8),x,0,1.8,0);{let S=new Ht;for(let w=0;w<4;w++)P(S,new bn(.34-w*.055,.34-(w+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),w%2?O:Zt(11556159,{side:ai}),.21+w*.42,0,0);kl.add(Ne(S))}kl.position.y=3.5,bs.add(kl),bs.visible=!1,i.add(bs);let mu=0;function rg(S,w,k){bs.visible=!!S,mu=S,S&&bs.position.set(-k,z(w),w)}let gu=[],ci=null,xu=0;function sg(S,w,k,B){let G=t.rng(S*313+11),tt=(Re,Le,sn,He,Pn,yi,$n,wr)=>{let ir=new Fn(Re,Le,sn);return wr&&ir.rotateZ(wr),[ir.translate(He,Pn,yi),$n]};gu=[];let rt=qn([...[-1,1].flatMap(Re=>[-1,1].map(Le=>tt(.22,5,.22,Re*1.1,2.5,Le*1.1,"#5f4226"))),tt(3,.2,3,0,5,0,"#75532f"),tt(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new on(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],tt(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),bt=qn([[new bn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new on(1.25,1.2,8).translate(0,6,0),"#4a331d"],tt(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Bt=qn([[new on(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],tt(.1,.7,.1,0,3.1,0,"#4f3820")]),Vt=qn([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([Re,Le])=>[new bn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(Re,Le,0),Le>1?"#7d5a34":"#6f4f2d"])),me=[[],[],[],[]],ae=1;for(let Re=-16;Re>-w;Re-=17+G()*9){let Le=Math.floor(G()*4),sn=ae*(9.5+G()*4);ae=-ae,me[Le].push([sn,k(sn,Re)-.05,Re,1,-ae*(.3+G()*.5)])}[rt,bt,Bt,Vt].forEach((Re,Le)=>{me[Le].length&&lt(Re,h,me[Le])});let Fe=qn([0,1,2,3].flatMap(Re=>{let Le=Re*Math.PI/2;return[[new Fn(.16,3,.12).translate(0,1.5,0).rotateZ(Le),"#4f3820"],[new Fn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(Le),"#a8987a"]]}));if(me[1].forEach(Re=>{let Le=new de(Fe,h),sn=new Ht;sn.position.set(Re[0],Re[1]+5.3,Re[2]),sn.rotation.y=Re[4],Le.position.z=1.35,sn.add(Le),H.add(sn),gu.push(Le)}),B&&S>1){let Re=Ni(512,208,$n=>{$n.fillStyle=B[0]==="BOSS"?"#A97540":"#8F3F2C",$n.fillRect(0,0,512,208),$n.fillStyle="#CDB083",$n.textAlign="center",$n.font="900 84px Arial,sans-serif",$n.fillText(B[0],256,92),$n.font="900 52px Arial,sans-serif",$n.fillText(B[1],256,168,490)}),Le=8.2,sn=-22,He=new Ht,Pn=new de(qn([tt(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),tt(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),tt(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),h),yi=new de(new Yn(3.9,1.58).translate(0,2.9,.07),new si({map:Re}));yi.name="tabela",He.add(Pn,yi),He.position.set(Le,k(Le,sn),sn),He.rotation.y=-.3,H.add(He)}if(ci&&(ci.geometry.dispose(),i.remove(ci),ci=null),S>=3){let Le=new hn,sn=new Float32Array(270);Le.setAttribute("position",new Tn(sn,3));let He={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[F.bitki];ci=new bo(Le,new Ea({color:He[0],size:He[1],transparent:!0,opacity:.7,depthWrite:!1})),ci.userData={L:Array.from({length:90},()=>[G()*34,G()*13,G()*30]),H:He},ci.frustumCulled=!1,i.add(ci)}}function ag(S,w){if(gu.forEach(bt=>{bt.rotation.z-=S*(.25+Math.abs(w)*.4)}),bs.visible){let bt=Math.min(1,Math.abs(mu)*1.3);kl.rotation.set(0,mu>0?0:Math.PI,-(1-bt)*1.35+Math.sin(xu*2.2)*.05)}if(!ci)return;xu+=S;let{L:k,H:B}=ci.userData,G=ci.geometry.attributes.position,tt=r.position.z,rt=(bt,Bt)=>(bt%Bt+Bt)%Bt;ci.userData.x=(ci.userData.x||0)+S*(w*6-B[3]*.5),k.forEach((bt,Bt)=>{G.setXYZ(Bt,rt(bt[0]+ci.userData.x,34)-17,rt(bt[1]-xu*B[2],13),tt-5-rt(bt[2]+tt,30))}),G.needsUpdate=!0}return n.addEventListener("webglcontextlost",S=>{S.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:Qi,deneme:tr,resimVar:Nn,topAl:Te,topRenk:Pt,halka:ie,isaret:X,robotDagil:vt,hazirla:fn,kayma:Yt,boyut:b,bolumKur:Wt,tankTak:Ot,get tank(){return K},get dev(){return xe},kamera:r,duragan:Ae,durus:se,menuKam:ze,ekran:Oe,isin:rn,hedefKur:gt,hedefSil:pt,hedefCiz:Nt,rayTakim:xt,ipTakim:ct,kutuTakim:zt,takimGit:pe,sandikKoy:ce,sandikSil:Pe,devKur:bl,devYik:cu,parcala:De,duman:mt,mermiAl:qs,mermiKoy:Tl,nisanCiz:hu,izCiz:Rl,yuk:z,siperTakim:Pl,plakaKoy:R,kapiKoy:ig,bossKoy:Jm,bossOn:Pd,bossDok:$m,bossYik:jm,altinSac:Qm,ruzgarKoy:rg,carkKoy:Z,nesneSil:ot,bariyer:nt,bariyerAc:Gt,bariyerSil:jt,adim:Hn,ciz:te,olc:A,garajCiz:kn,resim:xi,geriDon:M,temizle:q,bilgi:()=>({kal:u,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var It=function(n){return document.getElementById(n)},Ee=window.CIZ,ei=window.BOSS,ys=Math.PI*2,ln=Math.random,qa=window.TK_DENE||"",Xh=qa+"tk_kayit",ym=qa+"tk_kayit_yedek",_m="tk_ayar";function dl(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0},pr:{}}}function Mr(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function wn(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function Yr(n,t){if(!t||typeof t!="object")return n;var e=dl();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(wn(n[i],1e8),wn(t[i],1e8))}),e.bol=Math.max(1,wn(n.bol,9999),wn(t.bol,9999)),e.gv=Math.max(1,wn(n.gv,6),wn(t.gv,6)),e.nm=Math.max(wn(n.nm,pl),wn(t.nm,pl)),e.hz=Math.max(wn(n.hz,ml),wn(t.hz,ml)),Yh.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(Ee.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(r){/^\d{1,4}$/.test(r)&&(e.yl[r]=Math.max(e.yl[r]||0,wn(i[r],3)))})}),ei.SIRA.forEach(function(i){var r=Math.max(wn((n.bs||{})[i],9999),wn((t.bs||{})[i],9999));r&&(e.bs[i]=r)}),e.dn=pd(n.dn,t.dn),e.pr=dd(n.pr,t.pr),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var pl=12,ml=10,Yh=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],Za=[null,{ad:"Kar Leopar\u0131",p:2500,y:"H\u0131zl\u0131d\u0131r, karda daha da h\u0131zlan\u0131r."},{ad:"\xC7\xF6l Akrebi",p:3500,y:"Uzun namlu: ni\u015Fan \xE7izgisi \xE7ok uzar, mermi g\xFC\xE7lenir."},{ad:"Nehir Timsah\u0131",p:4500,y:"Tepelerde az sallan\u0131r, yana \xE7abuk ka\xE7ar."},{ad:"F\u0131rt\u0131na Kartal\u0131",p:6e3,y:"En \xE7abuk dolduran tank. Makinelisi iki kat g\xFC\xE7l\xFC."},{ad:"Da\u011F Ejderi",p:8e3,y:"\u0130ki kalkan fazla. Mermisi en g\xFC\xE7l\xFC olan."}],_M=["","\xC7elik","G\xFC\xE7lendirilmi\u015F","Efsane"],gl={db:{ad:"Dozer b\u0131\xE7a\u011F\u0131",p:[900,1600,2600],y:["Yoldaki sand\u0131ktan 2 alt\u0131n \xE7\u0131kar, tank az sallan\u0131r.","Di\u015Fli b\u0131\xE7ak: sand\u0131ktan 3 alt\u0131n.","Kanatl\u0131 b\u0131\xE7ak: sand\u0131ktan 5 alt\u0131n."]},kp:{ad:"Kar paleti",p:[900,1600,2600],y:["Geni\u015F palet: yana daha \xE7abuk ka\xE7ars\u0131n.","\xC7elik pen\xE7eler: karda h\u0131zlan\u0131r.","En geni\u015F palet: her yerde tutunur."]},zh:{ad:"Ek z\u0131rh",p:[1100,1900,3e3],y:["Kalkan\u0131n 4 olur.","\xC7ift s\u0131ra z\u0131rh: kalkan\u0131n 5 olur.","Alt\u0131n kenarl\u0131 z\u0131rh: kalkan\u0131n 6 olur."]},pj:{ad:"Projekt\xF6r",p:[800,1400,2300],y:["Ni\u015Fan \xE7izgisi uzar.","\u0130kiz projekt\xF6r ve kamera: \xE7izgi daha da uzar.","D\xF6rtl\xFC projekt\xF6r: en uzun ni\u015Fan \xE7izgisi."]},mt:{ad:"Motor",p:[1e3,1700,2800],y:["\u0130ki egzoz: tank h\u0131zlan\u0131r.","Turbo fan: daha h\u0131zl\u0131.","\xC7ift t\xFCrbin: en h\u0131zl\u0131 tank."]},rd:{ad:"Radar",p:[1e3,1800,2900],y:["Dronlar\u0131n daha \xE7abuk haz\u0131r olur.","\xC7anak radar: i\u015Faretli hedefe vuru\u015Fun g\xFC\xE7lenir.","\xDC\xE7 panelli radar: dronlar en \xE7abuk h\xE2linde."]}},Ha=["db1","kp1","t1","zh1","pj1","db2","t2","mt1","rd1","kp2","zh2","t3","pj2","db3","mt2","t4","rd2","kp3","zh3","pj3","t5","mt3","rd3"];function Oa(n){return $.gv>=(n[0]==="t"?6:3)&&Ha.indexOf(n)<=$.pr.n}function vM(n){return n[0]==="t"||+n[2]==1||$.pr[n.slice(0,2)]>=+n[2]-1}function vm(n){return n[0]==="t"?!!$.pr.ac[n[1]]:$.pr[n.slice(0,2)]>=+n[2]}function Mm(n){return n[0]==="t"?Za[+n[1]].p:gl[n.slice(0,2)].p[+n[2]-1]}function fd(n){return n[0]==="t"?Za[+n[1]].ad:_M[+n[2]]+" "+gl[n.slice(0,2)].ad.toLocaleLowerCase("tr")}function dd(n,t){n=n||{},t=t||{};var e={n:Math.max(wn(n.n,1e6),wn(t.n,1e6)),ac:{},tp:0};Object.keys(gl).forEach(function(s){e[s]=Math.max(wn(n[s],3),wn(t[s],3))});for(var i=1;i<Za.length;i++)((n.ac||{})[i]||(t.ac||{})[i])&&(e.ac[i]=1);var r=t.tp===void 0?n.tp:t.tp;return e.tp=e.ac[r]?+r:0,e}function Tr(n){return $.pr.tp===n&&$.gv>=6}function MM(){return T&&Ee.TEMA[vs(T.b)].kod==="kar"||T&&vs(T.b)===2}function SM(){return 1+.07*$.pr.mt+(Tr(1)?.1:0)+(MM()?.05*Math.max(0,$.pr.kp-1)+(Tr(1)?.12:0):0)}function bM(){return 1+.09*$.pr.kp+(Tr(3)?.25:0)}function Ba(){return 3+$.pr.zh+(Tr(5)?2:0)}function EM(){return Tr(5)?1.2:Tr(2)?1.1:1}var am=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function Sm(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function bm(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function $i(n){return Math.pow(1.22,n)}function TM(n){return .85*Math.pow(.915,n)}function _s(){return Math.max(0,$.kz-$.hc)}var AM=[700,1300,2200,0];function Em(){var n=am[0],t=null;return am.forEach(function(e){$.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var Tm=qa+"tk_boss",$=Yr(Yr(dl(),Yr(Yr(dl(),Mr(ym)),Mr(Xh))),{bs:Mr(Tm)||{},sb:(Mr(Xh)||{}).sb}),sd=qa+"tk_dron";function pd(n,t){return n=n||{},t=t||{},{lz:Math.max(wn(n.lz,3),wn(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(wn(n.rb,1e6),wn(t.rb,1e6))}}$.dn=pd($.dn,Mr(sd));var ad=qa+"tk_parca";$.pr=dd($.pr,Mr(ad)||void 0);qa&&($.kz=Math.max($.kz,$.hc+9e4),$.pr.n=Math.max($.pr.n,30));function qr(){try{$=Yr(Yr(dl(),Mr(Xh)),$);var n=JSON.stringify($);localStorage.setItem(Xh,n),localStorage.setItem(ym,n),localStorage.setItem(Tm,JSON.stringify($.bs)),$.dn=pd($.dn,Mr(sd)),localStorage.setItem(sd,JSON.stringify($.dn)),$.pr=dd(Mr(ad),$.pr),localStorage.setItem(ad,JSON.stringify($.pr))}catch{}}var gn=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0},Mr(_m)||{});function eu(){try{localStorage.setItem(_m,JSON.stringify(gn))}catch{}}var Xe=null,ol,xl,qh,od,wM=[0,.28,.6];function pi(){if(Xe){Xe.state!=="running"&&Xe.resume();return}try{Xe=new(window.AudioContext||window.webkitAudioContext)}catch{return}ol=Xe.createGain(),ol.connect(Xe.destination),xl=Xe.createGain(),xl.connect(ol),qh=Xe.createGain(),qh.connect(ol),od=Xe.createBuffer(1,Xe.sampleRate,Xe.sampleRate);for(var n=od.getChannelData(0),t=0;t<n.length;t++)n[t]=ln()*2-1;md()}function md(){Xe&&(ol.gain.setTargetAtTime(wM[gn.ses],Xe.currentTime,.08),xl.gain.setTargetAtTime(gn.muzik?.5:0,Xe.currentTime,.15))}function Jn(n,t,e,i,r,s,a){var o=Xe.createOscillator(),l=Xe.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(s||qh),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function qi(n,t,e,i,r){var s=Xe.createBufferSource(),a=Xe.createBiquadFilter(),o=Xe.createGain();s.buffer=od,s.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),s.connect(a),a.connect(o),o.connect(r||qh),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.start(n,ln()*.5),s.stop(n+t+.03)}var RM={top:function(n){qi(n,.32,.55,900+$.nm*20),Jn(130-$.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){qi(n,.06,.14,2200)},roket:function(n){qi(n,.7,.3,1800)},havan:function(n){Jn(90,n,.35,"sine",.7,null,45),qi(n,.2,.3,500)},tik:function(n){Jn(240,n,.09,"square",.1),qi(n,.08,.3,1500)},kir:function(n){qi(n,.22,.55,2600),qi(n+.05,.2,.35,1300),Jn(170,n,.12,"square",.13,null,80)},buyuk:function(n){qi(n,1.1,.7,1500),Jn(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)qi(n+.12+t*.11,.12,.3,2400)},tam:function(n){Jn(880,n,.12,"sine",.2),Jn(1318,n+.08,.2,"sine",.18)},celik:function(n){Jn(620,n,.22,"triangle",.16),Jn(930,n,.16,"sine",.1)},yanlis:function(n){Jn(200,n,.16,"sine",.25)},yumus:function(n){qi(n,.3,.4,700),Jn(120,n,.18,"sine",.3,null,70)},lazer:function(n){Jn(330,n,.8,"sine",.07,null,392),Jn(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){Jn(t,n+e*.09,.32,"triangle",.26)}),qi(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){Jn(t,n+e*.13,.3,"triangle",.26),Jn(t/2,n+e*.13,.3,"square",.05)})}};function Je(n){Xe&&gn.ses&&Xe.state==="running"&&RM[n](Xe.currentTime)}var vn={t:0,a:0,ac:!1,r:null};function CM(n){if(Xe){var t=Ee.rng(n*77+5),e=[0,3,5,7,10];vn.m=[];for(var i=0;i<32;i++)vn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);vn.k=[98,110,87,104][n%4],vn.a=0,vn.t=Xe.currentTime+.1,vn.ac=!0}}function om(n,t,e,i){var r=Xe.createOscillator(),s=Xe.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.connect(s),s.connect(xl),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e*.4),s.gain.linearRampToValueAtTime(1e-4,t+e),r.start(t),r.stop(t+e+.03)}function IM(){if(!(!Xe||!vn.ac||!gn.muzik||!gn.ses||Xe.state!=="running"))for(vn.t<Xe.currentTime-.5&&(vn.t=Xe.currentTime+.05);vn.t<Xe.currentTime+.22;){var n=vn.a,t=vn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(om(t*2,vn.t,3.6,.05),om(t*3,vn.t,3.6,.035));var e=vn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&Jn(vn.k*2*Math.pow(2,e/12),vn.t,.24,"triangle",.13,xl),vn.t+=.155,vn.a++}}var Am=It("sahne"),et=sm(Am,Ee),Ai=1,Ui=1,ld="";function wm(){Ai=innerWidth,Ui=innerHeight,et.boyut(Ai,Ui),En==="garaj"&&wd(1)}function PM(){return JSON.stringify([$.gv,$.nm,$.sb,$.sl,$.dn.lz,$.dn.bd,hl()])}function hl(){var n=$.pr;return{tp:$.gv>=6?n.tp:0,pr:{db:n.db,kp:n.kp,zh:n.zh,pj:n.pj,mt:n.mt,rd:n.rd}}}var yl="";function Vs(){var n=PM();return yl!==n&&(yl=n,et.tankTak(Object.assign({gv:$.gv,nm:$.nm,sl:$.sl,boya:$.sb},hl())),et.filo.kur($.sl.dr?$.dn.lz:-1,$.dn.bd),En==="oyun"&&T&&Dm()),et.tank}function gd(n,t,e,i){var r=n+"|"+t+"|"+e;if(ld===r){et.temizle();return}ld=r,et.bolumKur(n,t,e,i,ei.tabela(t))}var En="menu",T=null,Ie=0,en=0,Mn=1,LM=42,br=26,xd=18,DM=7.2,Rm=17,yd=4.2,di={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},Rn=0,Wr=0,ll=0,lm=0,_l=3,fi=0,ul=0,fl=0,sl=0,al=0,ps=0,ms=.08,cd=0,Vh=0,Hs=!1,cm=0,hm=0,Va=0,Wa=0;var wi=[];function Ml(){return et.kamera.position.clone()}var Fi=Ml(),hd=Ml(),Cm=Ml(),Ri={x:0,y:0,p:null},Ye={x:0,y:0,p:null};function _d(n){return Math.max(-1,Math.min(1,n))}function kM(){return _d((di.ileri?1:0)-(di.geri?1:0)+Ri.y)}function NM(){return _d((di.ksag?1:0)-(di.ksol?1:0)+Ri.x)}function vs(n){return Math.floor((n-1)/3)%Ee.TEMA.length}function UM(n){return 1+.17*Math.min(n-1,60)}var um=["kale","cark","gemi","ucak","robot"];function FM(n){var t=ei.duraklar(n,Ee.rng);if(n>=6){var e=ei.bossMu(n)||!ei.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function Zh(){return $i($.nm)*($.sl.ry?1.3:1)}var zM=.35;function OM(n){return Math.min(5,Math.floor($.dn.rb/2),Math.floor((n-6)/2))}var vd={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function vr(n){var t=-T.sx,e=et.duragan(t),i=et.tank.olcu,r=Math.max(Ui*.17,96),s=t-n,a=et.kayma(),o=et.isin(Ai*.955,r,s,e),l=et.isin(Ai*.045,r,s,e),c=Im(e),h=et.isin(Ai/2,c.y0-Ui*.012,s,e),d=a?et.isin(Math.min(Ai*.5,c.x1+Ai*.012),Ui*.4,s,e).x:0,f=Math.max(-13,l.x),u=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:u,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,h.y),z:s}}function Im(n){var t=et.tank.olcu,e=-T.sx,i=et.yuk(-T.sx),r=1e9,s=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var h=et.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);r=Math.min(r,h.x),s=Math.max(s,h.x),a=Math.min(a,h.y)})})}),{x0:r,x1:s,y0:a}}function cl(n,t,e){for(var i=et.duragan(-T.sx),r=Im(i),s=[],a=0,o=[14.5,17.5,20.5].map(vr);s.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var h=et.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=h.x,c.ey=h.y,c.er=t*h.k,!(c.ey+c.er*.8>r.y0&&c.ex+c.er*.8>r.x0&&c.ex-c.er*.8<r.x1)&&s.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&s.push(c)}return s}function Pm(){var n=T.b,t=T.D[T.di],e=Ee.rng(n*131+T.di*37+3),i=UM(n),r=[],s=["yuvarlak","kare","kalkan"],a=Ai<Ui*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+($.gv-1)*.035),l;T.gorev=null,T.tip=t,T.duvar=[],T.donen=null,T.dv=0,T.rz=ei.ruzgar(n,T.di,t,Ee.rng),et.ruzgarKoy(T.rz,-T.sx-et.tank.olcu.L*.5-2.6,et.tank.olcu.en+_l+1);function c(Et){return Et=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:s[Math.floor(e()*3)],tip:"dik",faz:e()*ys,sal:0,gel:-r.length*.12,no:"",hiz:1,x:0,y:0,z:0},Et),Et.bx=Et.x,Et.by=Et.y,Et.mhp=Et.hp,et.hedefKur(Et),r.push(Et),Et}function h(Et,re,Te,Pt,qe){var ie=Te*.95;T.duvar.push({plaka:!0,x:Et,w:Te,h:ie,by:re,z:Pt,g:Te*1.05,hiz:qe,faz:e()*ys,m:et.plakaKoy(Te,ie,Et,Pt)})}if(t==="dev"){ZM(i,e,h);return}if(t==="boss"){BM(i);return}function d(Et){for(var re=vr(18.5),Te=Math.max(1.15,Math.min(o,(re.x1-re.x0)/Et/2.3)),Pt=2.7+Math.min(1,n*.06),qe=[],ie=0;ie<Et;ie++){var ge=re.x0+Te+(re.x1-re.x0-2*Te)*(Et<2?.5:ie/(Et-1));c({x:ge,y:Te+.35,z:re.z,r:Te}),qe.push({x:ge,w:Te*2+.4,h:Math.min(3.5,Pt*(.85+e()*.25)),z:re.z+2.9})}et.siperTakim(qe,re.z),qe.forEach(function(N){N.y0=0,N.y1=N.h,T.duvar.push(N)})}var f=Math.min(6,4+Math.floor(n/4)),u=vr(Rm),p=(u.x0+u.x1)/2,y=u.x1-u.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var g=[],m=t==="karma"?2.6:u.y1-Math.max(u.y0,.3),M=Math.max(2,Math.min(f,Math.floor(m/1.9))),A=Math.min(o,m/M/2*.98);for(l=0;l<M;l++)g.push(u.y1-A-(m-2*A)*(l/(M-1)));for(l=0;l<f;l++){var b=l%M,I=b+M<f||l>=M,v=l>=M?1:-1;c({tip:"ray",y:g[b],x:I?p+v*y/4:p,z:u.z,r:A,g:(I?y/4:y/2)-A-(I?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}et.rayTakim(u.x0+.3,u.x1-.3,g,u.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"ip",x:u.x0+2+(y-4)*((l+.5)/f),y:u.y1,z:u.z,ip:o+1.1+e()*Math.max(.3,u.y1-u.y0-2*o-1.2),hiz:1.1+e()*.3});et.ipTakim(u.x0+.9,u.x1-.9,u.y1,u.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,y/f/2.15);var x=[];for(l=0;l<f;l++){var E=u.x0+o+(y-2*o)*(f<2?.5:l/(f-1)),O=Math.max(u.y0+o*.9,3);x.push([E,1.9]),c({tip:"cik",x:E,y:.4,z:u.z,yuk:O+e()*Math.max(.2,u.y1-o-O)-.4,hiz:.75+e()*.35,r:o})}et.kutuTakim(x,u.z)}else if(t==="donen"){var D=Math.min(3.6,y/2-o-.2,(u.y1-u.y0)/2-o*.6),C=n<7?4:5;D<o*1.75&&(o=D/1.75);var U=Math.max(D+o+.4,u.y0+D+o*.6);for(T.donen={x:p,y:U,z:u.z,r:D,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:et.carkKoy(p,U,u.z,D,C)},l=0;l<C;l++)c({tip:"donen",faz:l*ys/C,x:p,y:U,z:u.z})}else if(t==="araba"){f=n<9?3:4;var z=[15,18,21,16.5];for(l=0;l<f;l++){var L=vr(z[l]),H=(L.x1-L.x0)/2-o-.2;c({tip:"araba",x:(L.x0+L.x1)/2,y:o+1+l%2*1.1,z:L.z,g:H,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,y/f/2.4),l=0;l<f;l++){var W=u.x0+o+(y-2*o)*(l/(f-1)),F=Math.max(u.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,u.y1-2*o-.6));c({x:W,y:F,z:u.z}),h(W,F,o*2.3,u.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"balon",x:u.x0+o+.3+(y-2*o-.6)*(l/(f-1)),y:Math.max(u.y0,.4)+o*.5,z:u.z-l%2*2,yuk:Math.max(2.4,u.y1-Math.max(u.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var K=y<11?1:2,j=Math.min(o,1.15),at=j*2.05;for(l=0;l<K;l++){var lt=p+(K<2?0:(l-.5)*y*.52),Wt=Math.max(u.y0+.9,1.2);c({tip:"fici",x:lt,y:Wt,z:u.z,r:.95,hp:i*.4}),[[-at,.35],[at,.35],[0,at*1.12]].forEach(function(Et){c({x:lt+Et[0],y:Wt+Et[1],z:u.z-.4,r:j,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var Kt=Math.max(2.9,4.4-n*.06),st=e()*ys,dt=.6+Math.min(.4,n*.01),Mt=y*.62,Lt=Math.min(6.4,u.y1*.8),yt=Math.max(1.2,y/2-Kt/2-1.6);for([-1,1].forEach(function(Et){T.duvar.push({plaka:!0,yan:!0,x:p,x0:p+Et*(Mt+Kt)/2,w:Mt,h:Lt,z:u.z+2.4,g:yt,hiz:dt,faz:st,y0:0,y1:Lt,m:et.kapiKoy(Mt,Lt,p+Et*(Mt+Kt)/2,u.z+2.4,Et)})}),o=Math.min(o,y/9),l=0;l<4;l++)c({x:u.x0+o+.4+(y-2*o-.8)*(l/3),y:Math.max(u.y0,.4)+o+e()*Math.max(.3,Math.min(Lt-1.4,u.y1-2*o)-Math.max(u.y0,.4)-o),z:u.z})}else if(t==="kacak")cl(2,o,e).forEach(function(Et){c({tip:"kacak",x:Et.x,y:Et.y,z:Et.z})});else if(t==="robot"){var it=T.ras=OM(n),De=Math.min(4,2+Math.floor((it+1)/2)),oe=it<1?0:it<3?1:2,_e=vr(15.5),Se=vr(23),mt=Math.max(_e.x0,Se.x0)+1,wt=Math.min(12.5,_e.x1,Se.x1)-1;wt-mt<4&&(wt=Math.min(8.5,Se.x1),mt=Math.max(-6,wt-6)),T.alan={x0:mt,x1:wt,z0:_e.z,z1:Se.z},T.atB=3.4;var Tt=it<2?0:it<4?1:2;for(l=0;l<De;l++){var Xt=mt+(wt-mt)*((l+.5)/De);c({tip:"robot",atar:l>=De-oe?1:0,tn:l+T.di,x:Xt,y:1.55,z:_e.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,Zh()*(it?1.6:.9)),guc:l>=De-Tt?1:0,sekil:"yuvarlak",renk:l>=De-oe?"kirmizi":"mavi",hz:1.5+it*.18+e()*.4,bekR:.3+l*.35})}}else if(t==="renk"){var kt=["kirmizi","mavi","sari","yesil"],le=kt[Math.floor(e()*4)],Jt=kt.filter(function(Et){return Et!==le})[Math.floor(e()*3)];cl(7,o*.96,e).forEach(function(Et,re){c({x:Et.x,y:Et.y,z:Et.z,r:o*.96,renk:re<4?le:Jt})}),T.gorev={tur:"renk",renk:le}}else if(t==="sira"){for(var ue=[];ue.length<4;){var ne=1+Math.floor(e()*Math.min(99,12+n*3));ue.indexOf(ne)<0&&ue.push(ne)}cl(4,o*1.12,e).forEach(function(Et,re){c({x:Et.x,y:Et.y,z:Et.z,r:o*1.12,renk:"mavi",no:ue[re]})}),T.gorev={tur:"sira"}}else if(cl(f,o,e).forEach(function(Et,re){var Te=t==="zirh"&&re%2===0;c({x:Et.x,y:Et.y,z:Et.z,zirh:Te,hp:Te?i*2.4:i})}),t==="altin"){var fe=vr(22.5);c({tip:"ray",x:(fe.x0+fe.x1)/2,y:fe.y1-o*.9,z:fe.z,g:(fe.x1-fe.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),et.rayTakim(fe.x0+.3,fe.x1-.3,[fe.y1-o*.9],fe.z)}n>=20&&!T.gorev&&r.forEach(function(Et,re){!Et.zirh&&Et.tip!=="fici"&&Et.tip!=="kacak"&&Et.tip!=="robot"&&(re+T.di)%3===0&&(Et.zirh=!0,Et.hp=Et.mhp=Et.hp*1.8,et.hedefSil(Et),et.hedefKur(Et))}),r.forEach(function(Et){Et.guc&&(Et.hp=Et.mhp=Math.max(i*3.2,Zh()*(5+Math.min(3,(T.ras-2)*.7))))}),T.T=r,T.hal="vur",iS();var q=T.gorev;un(t==="renk"?"Yaln\u0131z "+vd[q.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:T.ras===2&&!T.gucS&&(T.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":T.ras<1?"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!T.di?gn.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(T.rz?" R\xFCzg\xE2r "+(T.rz>0?"\u25B6":"\u25C0"):""),q?0:2800)}function BM(n){var t=vr(20),e=T.boss&&!T.boss.dus?T.boss:null,i=e||ei.kur(T.b,n,60),r=t.x1-t.x0;!e&&T.b>=15&&(i.top=0,i.H.forEach(function(s){s.hp=Math.max(s.hp,Zh()*(s.cek?8:2.2)),i.top+=s.hp})),i.o=Math.min(.0275,r/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(r-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,T.boss=i,et.bossKoy(i),T.T=i.H.filter(function(s){return!s.pr||!s.pr.yok}).map(function(s){var a={tip:"boss",q:s,cek:s.cek,r:s.r*i.o*1.08,hp:s.can===void 0?s.hp:s.can,mhp:s.hp,guc:s.cek&&T.b>=15?1:0,renk:s.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:s.zirh,x:0,y:0,z:i.z+et.bossOn(i,s)*i.o+.14};return et.hedefKur(a),a}),T.hal="vur",e||un(i.Q.cag,2600)}function Md(n,t,e){var i=T.boss,r=ei.yeri(i,e,n,t);return{x:i.X+(r.x-190)*i.o,y:i.taban+(400-r.y)*i.o}}function GM(n){var t=T.boss,e=n.q.pr,i=t.Q;et.bossDok(e.no),e.yok=!0;var r=T.T.filter(function(s){return!s.cek}).length;r?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(s){return t.p[s].yok})?un(i.dus,2400):un("Par\xE7a koptu! Kalan: "+r,1500):(t.asama=2,t.kt=0,Je("celik"),un("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function HM(n){var t=T.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,et.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),et.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),un(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function VM(){var n=T.boss,t=Md(190,200),e=!$.bs[n.id],i=ei.odul(T.b,e);n.dus=1,et.bossYik(),T.at.forEach(function(s){et.sandikSil(s.m)}),T.at=[],Je("buyuk"),$.bs[n.id]=($.bs[n.id]||0)+1,T.odul=i,T.ilk=e,Ws(i);for(var r=0;r<9;r++)et.duman(t.x+(ln()-.5)*330*n.o,t.y+(ln()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);et.altinSac(t.x,t.y,n.z+2),Xs(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),bd(),un(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function WM(n){var t=T.boss;if(t&&T.hal==="vur"&&!t.dus&&(ei.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-T.b*.05)+ln()*1.2;var e=Md(t.Q.at[0],t.Q.at[1]),i=2.3,r=8,s=(ln()-.5)*4,a=-en-et.tank.olcu.L*.3,o=t.z+2.2,l=et.sandikKoy(e.x,o,1.3);Je("roket"),T.at.push({m:l,x:e.x,y:e.y,z:o,vx:(s-e.x)/i,vy:(1.4+et.yuk(a)-e.y)/i+r*i/2,vz:(a-o)/i,yc:r,a:0,r:.95}),T.atS||(T.atS=1,un("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function Sd(n){if(et.sandikSil(n.m),n.tur){et.duman(n.x,n.y,n.z,4,1.5,et.topRenk());return}et.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),et.duman(n.x,n.y,n.z,2,1.1)}function XM(n,t,e,i){for(var r=0;r<T.at.length;r++){var s=T.at[r],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((s.x-t)*a+(s.y-e)*o+(s.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-s.x,e+o*c-s.y,i+l*c-s.z)<s.r+n.r){var h=6+Math.min(24,Math.floor(T.b/2));return T.at.splice(r,1),Sd(s),Je("kir"),Ws(h),Xs(s.x,s.y+1,s.z,"Havada! +"+h,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&T.isabet++),!0}}return!1}function YM(n){Je("buyuk"),et.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),et.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),T.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&Gs(t,1e6,!1,!1)}),un("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function qM(n){var t=cl(6,n.r,ln).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!T.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function ZM(n,t,e){var i=um[(T.b-1)%um.length],r=Ee.DEV[i],s=vr(19),a=r.don?344:400,o=Math.max(0,s.y0-.7),l=Math.min(.0285,(s.x1-s.x0)/(r.asili?450:392),(s.y1+(r.asili?2.4:.5)-o)/(r.asili?440:a));r.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(s.x0+s.x1)/2,h=et.devKur(i,l,c,o,s.z);T.dev={tip:i,o:l,x:c,y:o,z:s.z,don:r.don,asili:r.asili,aci:0,dus:0,pv:r.don?172:200},T.T=r.P.map(function(d,f){var u=f===r.P.length-1,p={tip:"dev",son:u,kilit:u,px:d[0],py:d[1],r:d[2]*l*1.06,hp:u?n*3.2:n*1.5,mhp:u?n*3.2:n*1.5,renk:u?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!u&&T.b>5&&f%2===0,x:0,y:0,z:s.z+h+.25};return et.hedefKur(p),p}),T.b>=3&&e(c,o+250*l,128*l,s.z+h+2.6,.8+Math.min(.6,T.b*.03)),T.hal="vur",un(r.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function KM(n,t){var e=T.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,r=(n.py-e.pv)*e.o,s=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-r*s,n.y=e.y+(400-e.pv)*e.o-(i*s+r*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=T.boss,l=n.q,c=Md(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var h=Ie*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){h=(Ie*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,h*9,(1-h)*9)),n.x=n.bx+Math.sin(Ie*.8+n.faz*9)*.3,n.y=n.by+h*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){JM(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=T.donen,f=Ie*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(h)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(h)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var u=Math.max(0,Math.min(1,.5+Math.sin(h)*1.15));u=u*u*(3-2*u),n.c=u,n.y=n.by+u*n.yuk,n.x=n.bx,n.vur=u>.35}else n.x=n.bx,n.y=n.by}function Lm(n){for(var t=T.alan,e=null,i=-1,r=0;r<7;r++){var s=t.x0+ln()*(t.x1-t.x0),a=t.z0-ln()*(t.z0-t.z1),o=Math.min(6,Math.hypot(s-n.bx,a-n.z))*.6;T.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(s-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[s,a])}n.wx=e[0],n.wz=e[1]}function JM(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),T.hal!=="vur"||T.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&jM(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&Lm(n);var e=n.wx-n.bx,i=n.wz-n.z,r=Math.hypot(e,i),s=n.hz*(n.kos?1.8:1);if(r<.15)n.wx=void 0,n.bekR=.5+ln()*.9;else{s=Math.min(s,r*3+.3),n.vx=e/r*s,n.vz=i/r*s,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}T.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,h=(n.guc||l.guc?3:2.5)-Math.abs(c);h>0&&(n.bx=Math.max(T.alan.x0,Math.min(T.alan.x1,n.bx+((c||T.T.indexOf(n)-T.T.indexOf(l))>0?1:-1)*Math.min(h,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function $M(n){if(!(T.tip!=="robot"||T.hal!=="vur"||T.tamir>0)&&!((T.atB-=n)>0)){var t=T.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(ln()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,T.atB=Math.max(3,5.4-T.ras*.42)+ln()}}}function jM(n){var t=T.ras>=5&&ln()<.5?2:1,e=et.tank.olcu,i=Math.max(1.9,2.7-T.ras*.14),r=7.5;Je("havan"),n.bekR=.5;for(var s=0;s<t;s++){var a=Math.max(-_l,Math.min(_l,Rn+(T.ras>=3?Wr*.35:0)+(t>1?(s?1:-1)*(e.en+.7):0))),o=-en-e.L*.25,l=n.x+.9,c=2.3,h=n.z+.6;et.duman(l,c,h,2,.7,12171700),T.at.push({tur:"top",m:et.topAl(),x:l,y:c,z:h,vx:(a-l)/i,vy:(e.yuk*.55+et.yuk(o)-c)/i+r*i/2,vz:(o-h)/i,yc:r,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var fm=3;function QM(n){T.tamir>0||(T.kal--,Je("yumus"),et.duman(n.x,n.y,n.z,5,1.7,et.topRenk(),0,.4,.4,.5),T.kal<=0?(T.tamir=fm,Ka(),un("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",fm*1e3)):un("Kalkan: "+T.kal+" kald\u0131. Yana ka\xE7!",1500))}function tS(n){for(var t=T.at.length-1;t>=0;t--){var e=T.at[t],i=et.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var r=Math.abs(e.x-Rn)<i.en+(e.tur?.25:0)&&e.z>-en-i.L*.6;if(e.tur){e.t+=n,r&&e.y<i.yuk+fl+.2?(QM(e),et.sandikSil(e.m),T.at.splice(t,1)):e.y<et.yuk(e.z)+.35&&(et.duman(e.x,e.y,e.z,3,1.3,et.topRenk()),et.sandikSil(e.m),T.at.splice(t,1),!e.say&&Math.abs(e.hx-Rn)<i.en+2.4&&(T.kac=(T.kac||0)+1,T.kac===1&&un("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<et.yuk(e.z)+(r?i.yuk*.8:.5)&&(Sd(e),Je("kir"),T.at.splice(t,1))}var s=T.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=s[t];et.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var Gn=et.filo,he={},Zi=Ml(),Ki=Ml(),eS={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function Dm(){var n=et.tank.olcu;he={lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){Gn.L[t]&&Gn.birak(Gn.L[t],Rn+(e?1:-1)*(n.en+1.4),n.tepe+1,-en+1)}),Gn.L.bd&&(Gn.L.bd.bomba.visible=!0),Gn.lazerKapa()}function nS(n,t){return!!Gn.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function iS(){if(T.gz){var n=T.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!T.gorev||T.gorev.tur!=="renk"||t.renk===T.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,T.b<12?1:T.b<25?2:3).forEach(function(t){t.isr=1})}}function rS(n){var t=et.tank.olcu,e=Gn.L.sl,i=Gn.L.bd,r=et.yuk(-en),s=T.hal==="vur"&&Ie-T.sonAt<6;if(et.isaret(T.hal==="vur"?T.T.filter(function(m){return m.isr}):[],Ie),e){var a=he.he;if(!a||a.hp<=0||!Er(a)||(he.heT-=n)<0){var o=s?Td(e.p.x,e.p.y,e.p.z):[];a=he.he=o.length?o[Math.min(o.length-1,Math.floor(ln()*2))]:null,he.heT=4+ln()*2,he.yn=ln()<.5?-1:1}var l=$.dn.lz>=2&&T.at.filter(function(m){return m.tur&&m.t>.25&&m.t<m.T-.5&&Math.abs(m.hx-Rn)<t.en+.4})[0];if((he.sT-=n)<0&&(he.sT=3+ln()*3,he.slot=Math.floor(ln()*3)),T.hal==="git"&&T.gz)Zi.set(Math.sin(Ie*.8)*5,5.2+Math.sin(Ie*.5),-T.sx-9),Ki.set(Math.sin(Ie*1.3)*9,1,-T.sx-19),!T.gzS&&Math.abs(e.p.z-Zi.z)<6&&(T.gzS=1,un("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+eS[T.D[T.di]]+" var!",2600)),Gn.uc(e,Zi,Ki,17,n,Ie,T.rz);else if(s&&a){var c=8.2+Math.sin(Ie*.5)*1.2;Zi.set(a.x+he.yn*(3.2+Math.sin(Ie*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(Ie*.9)*.7)),a.z+c),Ki.set(a.x,a.y,a.z),Gn.uc(e,Zi,Ki,12,n,Ie,T.rz)}else{var h=[[-t.en-1.4,t.tepe+.7,.4],[-t.en-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][he.slot];Zi.set(Rn+h[0],r+h[1],-en+h[2]),Ki.set(Rn+Math.sin(Ie*.6)*5,2,-en-16),Gn.uc(e,Zi,Ki,14,n,Ie,T.rz)}if(s&&a&&(hm-=n)<0&&e.p.distanceTo(Ki)<15&&!(he.lzS>0)){hm=1.9-.3*$.pr.rd;var d=Gn.namlu(e,Fi),f=Cm.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();wi.push({t:"dr",g:et.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:$i($.nm)*.55,om:1})}if($.dn.lz&&(he.lzT-=n,!(he.lzS>0)&&he.lzT<0&&T.hal==="vur"&&(l||s&&a)&&(he.lzS=he.lzB=l?.75:1.3,he.lzH=l||a,Je("lazer")),he.lzS>0)){var u=he.lzH,p=u.tur?T.at.indexOf(u)<0:u.hp<=0||T.hal!=="vur";p?he.lzS>.3&&(he.lzS=.3):(he.lx=u.x,he.ly=u.y,he.lz=u.z+(u.tur?0:.15)),he.lzS-=n,Gn.lazer(e,he.lx,he.ly,he.lz,Math.min(1,(he.lzB-he.lzS)/.3,he.lzS/.3)),!p&&he.lzS<=.3&&!he.lzV&&(he.lzV=1,u.tur?(T.at.splice(T.at.indexOf(u),1),et.sandikSil(u.m),et.duman(u.x,u.y,u.z,3,1.1,et.topRenk()),Xs(u.x,u.y+1,u.z,"Dron korudu!","#fff")):(et.duman(u.x,u.y,u.z+.3,2,.8,9079430),Gs(u,$i($.nm)*(.8+$.dn.lz*.5),!1,!1))),he.lzS<=0&&(he.lzV=0,he.lzT=7-$.dn.lz*1.1,Gn.lazerKapa())}}if(i){he.bmT=Math.max(0,he.bmT-n);var y=he.bh;if(he.bm==="git")if(T.hal!=="vur")he.bm="esle";else if((!y||y.hp<=0||!T.T.includes(y))&&(y=he.bh=km()),!y)he.bm="esle";else{Zi.set(y.x,Math.min(12,Math.max(6,y.y+4)),y.z+.7),Ki.set(y.x,0,y.z-6),Gn.uc(i,Zi,Ki,19,n,Ie,0),he.bs+=n;var g=Math.hypot(i.p.x-y.x,i.p.z-y.z-.7);(g<.9&&Math.hypot(i.v.x,i.v.z)<4||he.bs>4)&&(he.bm="esle",i.bomba.visible=!1,Je("tik"),wi.push({t:"bm",g:et.mermiAl("bm"),x:i.p.x,y:i.p.y-.5,z:i.p.z,vy:-1,ty:y.y,he:y,h:$i($.nm)*2.6,r:.3}))}he.bm!=="git"&&(Zi.set(Rn+t.en*.4+Math.sin(Ie*.35)*1.3,r+t.tepe+1.5+Math.sin(Ie*.6)*.3,-en-1.6+Math.cos(Ie*.35)*.9),Ki.set(Rn,2,-en-18),Gn.uc(i,Zi,Ki,15,n,Ie,T.rz),!i.bomba.visible&&he.bmT<1&&(i.bomba.visible=!0))}}function km(){var n=T.T.filter(Er),t=null,e=-1;return n.forEach(function(i){var r=n.filter(function(s){return Xa(i,s.x,s.y,s.z)<5.2}).length+(i.atar?.5:0);r>e&&(e=r,t=i)}),t}function sS(){if(!(!$.dn.bd||!T||T.hal!=="vur"||T.tamir>0||he.bmT>0||he.bm==="git")){var n=km();n&&(he.bh=n,he.bm="git",he.bs=0,he.bmT=he.bmM=11-1.6*$.pr.rd,Je("roket"))}}function Er(n){if(!n.vur||n.hp<=0)return!1;var t=T.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,T.T.map(function(e){return e.no})):!0}var aS={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function Gs(n,t,e,i){if(n.kilit)return Je("celik"),n.sal=.5,i&&un("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return Je("celik"),i&&un("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!Er(n))return n.sal=1,i&&(Je("yanlis"),T.gorev&&un(T.gorev.tur==="renk"?"Yaln\u0131z "+vd[T.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=$.pr.rd>1?1.5:1.3),n.guc&&!i){var r=n.mhp*zM;if(n.hp<=r)return Je("celik"),n.sal=.4,t>$i($.nm)*.8&&!(T.gucT>Ie)&&(T.gucT=Ie+3,un("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-r)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=$i($.nm)*.5)&&(n.kos=1.1,n.sarj=0,n.bekR=0,Lm(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<$i($.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,T.hasar+=t,e&&i&&(T.tam++,$.tm++,Xs(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),Je("tam"),Ws(1)),n.hp<=.001?(oS(n),!0):(Je("tik"),et.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&HM(n),n.tip==="kacak"&&t>=$i($.nm)*.8&&qM(n),!0)}function Ws(n){T.para+=n,$.kz+=n}function oS(n){n.hp=0,T.T.splice(T.T.indexOf(n),1),$.th++,T.kirik++,Je("kir");var t=T.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?n.guc?22:n.atar?12:8:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(Ws(e),Xs(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&et.robotDagil(n.x,n.y,n.z),et.hedefSil(n),et.parcala(n.x,n.y,n.z+.2,n.r,aS[n.renk],n.son?14:18,1),et.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&YM(n),T.hal==="vur")if(n.tip==="boss")n.cek?VM():GM(n);else if(n.tip==="dev"){if(n.son)lS();else if(T.T.length===1){var i=T.T[0];i.kilit=!1,Je("celik"),et.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),un("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else T.T.some(function(r){return r.tip!=="fici"&&(!T.gorev||T.gorev.tur!=="renk"||r.renk===T.gorev.renk)})||bd()}function lS(){var n=T.dev;n.dus=1,Je("buyuk"),et.devYik();for(var t=0;t<9;t++)et.duman(n.x+(ln()-.5)*330*n.o,n.y+ln()*ln()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);bd(),un(Ee.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function bd(){T.tip==="robot"&&$.dn.rb++,T.kal=Math.min(Ba(),T.kal+1),T.tamir=0,T.at=T.at.filter(function(n){return n.tur?(Sd(n),!1):!0}),T.T.forEach(function(n){n.git=1}),T.gidenler=T.T,T.T=[],T.hal="bitti",T.bek=T.tip==="boss"?3.8:T.tip==="dev"?3:1.5,Hs=!1,et.nisanCiz(null),et.takimGit(),T.tip!=="dev"&&T.tip!=="boss"&&un(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][T.di%4],1200),qr()}var nu=[],cS=0;for(id=0;id<8;id++)Hh=document.createElement("div"),Hh.className="uc",document.body.appendChild(Hh),nu.push({e:Hh,om:0});var Hh,id;function Xs(n,t,e,i,r,s){var a=nu[cS++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=r,a.e.style.fontSize=s?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function hS(n){nu.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||En!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=et.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function iu(){var n=et.tank;return n.ucu(Fi),n.mili(hd),Cm.copy(Fi).sub(hd).normalize()}function uS(){var n=iu(),t=Fi;wi.push({t:"top",g:et.mermiAl($.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*br,vy:n.y*br,vz:n.z*br,r:.2+$.gv*.05,h:Zh()*EM(),del:!!$.sl.ry,v:[],om:4.5,is:0,iz:[],say0:T.hal==="vur"}),T.sonAt=Ie,T.hal==="vur"&&T.atis++,cd=.32,Vh=TM($.hz)*(Tr(4)?.82:1),et.duman(t.x,t.y,t.z-.2,4,.5+$.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),Je("top")}function fS(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function dS(){for(var n=iu(),t=Fi.x,e=Fi.y,i=Fi.z,r=n.x*br,s=n.y*br,a=n.z*br,o=[],l=Math.min(3.2,fS(T.b)*(T.gz?1.6:1)*(1+.22*$.pr.pj+(Tr(2)?.5:0))),c=0;c<l&&o.length<180;){for(var h=0;h<3;h++){var d=i,f=e,u=t;if(s-=xd/60,r+=T.rz*yd/60,t+=r/60,e+=s/60,i+=a/60,c+=1/60,e<et.yuk(i)||Ed(u,f,d,t,e,i))return o}o.push(t,e,i)}return o}function Ed(n,t,e,i,r,s){var a=T.duvar;if(T.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||s>l.z||e===s)){var c=(e-l.z)/(e-s),h=n+(i-n)*c,d=t+(r-t)*c;if(Math.abs(h-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function pS(n){if(T.seri=(T.seri||0)+1,T.seri%3===0){var t=Math.min(8,T.seri/3+1);Ws(t),Xs(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+T.seri+"! +"+t,"#F7DF93",!0)}}function Xa(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function Td(n,t,e){var i=T.T.filter(Er);return i.sort(function(r,s){return Xa(r,n,t,e)-Xa(s,n,t,e)}),i}function mS(){if(!(!$.sl.rk||Va>0||T&&T.tamir>0||!T||T.hal!=="vur")){var n=Td(0,2,-en-Rm);if(n.length){Va=9,Je("roket");for(var t=0;t<4;t++){var e=et.tank.rkUcu(Fi),i=t%2?1:-1;wi.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:$i($.nm)*1.2,r:.3,om:4})}}}}function gS(){if(!(!$.sl.hv||Wa>0||T&&T.tamir>0||!T||T.hal!=="vur")){var n=T.T.filter(Er);if(n.length){var t=null,e=-1;n.forEach(function(r){var s=n.filter(function(a){return Xa(r,a.x,a.y,a.z)<4.6}).length;s>e&&(e=s,t=r)}),Wa=12,Je("havan");var i=et.tank.hvUcu(Fi);et.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),wi.push({t:"hv",g:et.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:$i($.nm)*2,r:.4})}}}function xS(n,t,e,i){var r=null,s=2;return T.T.forEach(function(a){if(!(a.gel<.3||a.cek&&T.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!Er(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(T.tip==="siper"||T.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&s>1){s=1,r=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=s)){var h=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(h-a.x,d-a.y);f<a.r+n.r*.6&&(s=c,r=a,n.dx=f,n.cx=h,n.cy=d)}}}}),r}function yS(n){for(var t=wi.length-1;t>=0;t--){var e=wi[t],i=e.x,r=e.y,s=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr"&&(e.vy-=xd*n,e.vx+=T.rz*yd*n),e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),T.at.length&&XM(e,i,r,s)){e.g&&(e.g.visible=!1),wi.splice(t,1);continue}var o=T.hal==="vur"&&xS(e,i,r,s);if(o)if(e.t==="top"){var l=e.dx<o.r*.2,c=Er(o)||o.cek;Gs(o,e.h,l,!0)&&!e.say&&(e.say=1,e.say0&&T.isabet++,pS(o)),e.del||!c?e.v.push(o):a=!0}else Gs(o,e.h,!1,!1),a=!0;if(!a&&e.t!=="dr"){var h=Ed(i,r,s,e.x,e.y,e.z);h&&(a=!0,e.t==="top"&&(Je(h.plaka?"celik":"tik"),et.parcala(e.x,e.y,h.z+.4,.5,h.plaka?"#8b939a":"#cbb58a",5,.7),et.duman(e.x,e.y,h.z+.5,3,.8),!h.plaka&&(T.dv=(T.dv||0)+1)%4===0&&un("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,et.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var d=et.yuk(e.z);e.y<d+.1&&(a=!0,e.t==="top"&&et.duman(e.x,d+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(T.seri=0),T.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=et.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=Td(e.x,e.y,e.z)[0]),e.he){var f=e.he.x-e.x,u=e.he.y-e.y,p=e.he.z+.2-e.z,y=Math.hypot(f,u,p)||1,g=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(f/y*21-e.vx)*g,e.vy+=(u/y*21-e.vy)*g,e.vz+=(p/y*21-e.vz)*g,y<e.he.r*.8+.3&&(et.duman(e.x,e.y,e.z,3,1.2,11579046),Gs(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,et.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||T.hal!=="vur")&&(a=!0)}else e.t==="bm"?(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)&&(a=!0,et.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),et.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),Je("buyuk"),T.T.slice().forEach(function(m){T.hal==="vur"&&Er(m)&&Xa(m,e.x,e.y,e.z)<5.2&&Gs(m,e.h,!1,!1)}))):(e.p+=n/1.15,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*5.5,e.vx=e.x-i,e.vy=e.y-r,e.vz=e.z-s,e.p>=1&&(a=!0,et.duman(e.x,e.y,e.z+.5,6,2.4,11051670),Je("buyuk"),T.T.slice().forEach(function(m){T.hal==="vur"&&Er(m)&&Xa(m,e.x,e.y,e.z)<4.6&&Gs(m,e.h,!1,!1)})));a?(e.g&&(e.g.visible=!1),wi.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):et.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+$.gv*.14:1)}}function Nm(){wi.forEach(function(n){n.g&&(n.g.visible=!1)}),wi=[]}function _S(n,t){var e=Ee.rng(n*577+29),i=[],r=[],s=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){r.push(a?r[a-1]+LM:30);var c=r[a]+6,h=a?r[a-1]+26:7;for(l=c;l-h>6;)o=Math.min(l-h,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*s*(.62+e()*.38)}),l-=o+e()*1.5}return{X:r,T:i}}function ru(n){T&&Ad(),Vs();var t=FM(n),e=_S(n,t.length);en=0,fi=0,ul=0,fl=0,Rn=Wr=ll=0,ld="",gd(vs(n),n,e.X[t.length-1],e.T),T={b:n,D:t,at:[],rz:0,X:e.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:e.X[0],kal:Ba(),tamir:0},wi=[],Dm(),Va=Wa=0,ps=0,ms=.16,Ka(),Hs=!1,mi("oyun"),CM(n),Um(),un(n===1?gn.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":ei.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+Ee.TEMA[vs(n)].ad,3200)}function Ad(){Nm(),et.temizle(),et.ruzgarKoy(0),et.nisanCiz(null),et.izCiz(null),et.bariyerSil()}function Um(){(T.gidenler||[]).forEach(et.hedefSil),T.duvar.forEach(function(l){l.m&&et.nesneSil(l.m)}),T.donen&&et.nesneSil(T.donen.g),T.duvar=[],T.donen=null,T.hal="git",T.di++,T.sx=T.X[T.di],T.gidenler=null,T.dev=null,T.gorev=null,T.iz=null,T.gz=nS(T.b,T.di),T.gzS=0,vl(),T.sn.forEach(function(l){et.sandikSil(l.m)});var n=Ee.rng(T.b*71+T.di*13),t=T.di?T.X[T.di-1]+8:8,e=T.sx-3,i=3+Math.floor(n()*2);T.sn=[];for(var r=0;r<i;r++){var s=1+Math.floor(n()*3)*.16,a=(n()-.5)*(T.b<3?2.2:5.4),o=-(t+(e-t)*((r+.2+n()*.6)/i));T.sn.push({x:a,z:o,s,m:et.sandikKoy(a,o,s)})}T.bar=0,et.bariyer(-T.sx-et.tank.olcu.L*.5-1.1,et.tank.olcu.en+_l+.3),et.bariyerAc(0)}function vS(n){Ie+=n,cd*=Math.exp(-n*9),Vh=Math.max(0,Vh-n),Va=Math.max(0,Va-n),Wa=Math.max(0,Wa-n);var t=et.tank,e=t.olcu;T.gidenler&&T.gidenler.forEach(function(v){v.git=Math.max(0,v.git-n*1.3)}),T.tamir>0&&(T.tamir-=n)<=0&&(T.kal=Ba(),T.tamir=0,un("Tank haz\u0131r!",1200));var i=T.tamir>0;i&&ln()<n*2.5&&et.duman(Rn+(ln()-.5)*e.en,e.yuk,-en,1,.8,10132118,0,.6,0,.3);var r=i?0:kM(),s=r*DM*SM()*(r<0?.7:1);fi+=Math.max(-26*n,Math.min(26*n,s-fi));var a=Math.max(0,T.di?T.X[T.di-1]-2:0,T.sx-26),o=en+fi*n;o>T.sx&&(o=Math.max(en>T.sx?en:T.sx,Math.min(o,T.sx)),fi>0&&(fi=0),r>.3&&T.hal==="vur"&&!(T.uyT>0)&&(T.uyT!==void 0&&un("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),T.uyT=5)),o<a&&(o=Math.max(o,Math.min(en,a)),fi<0&&(fi=0)),T.uyT&&(T.uyT=Math.max(0,T.uyT-n)),en=o,Wr+=Math.max(-17*n,Math.min(17*n,(i?0:NM())*4.6*bM()-Wr)),Rn+=Wr*n;var l=Ai<Ui?2.1:_l;Math.abs(Rn)>l&&(Rn=l*Math.sign(Rn),Wr=0),ll+=(-Wr*.055-ll)*(1-Math.exp(-n*6)),lm+=(Math.abs(fi)>.3?fi:Math.abs(Wr)*.6)*n;var c=e.L*.42,h=et.yuk(-en-c),d=et.yuk(-en+c);fl+=(Math.max((h+d)/2,et.yuk(-en)-.06)-fl)*(1-Math.exp(-n*20)),ul+=(Math.atan2(h-d,2*c)*(1-.07*$.pr.db-(Tr(3)?.35:0))-ul)*(1-Math.exp(-n*6)),Math.abs(fi)+Math.abs(Wr)>2&&ln()<n*7&&et.duman(Rn+(ln()<.5?-1:1)*e.en*.8,et.yuk(-en+e.L*.5)+.25,-en+e.L*.5*(fi<0?-1:1),1,.9,0,0,.2,1,.3);var f=(di.yuk?1:0)-(di.asa?1:0),u=(di.sag?1:0)-(di.sol?1:0);if(f!==T.ny&&(T.ny=f,al=0),u!==T.nx&&(T.nx=u,sl=0),f?(al=Math.min(1,al+n*1.8),ms=Math.max(-.2,Math.min(1.46,ms+f*n*(.17+al*.95)))):al=0,u?(sl=Math.min(1,sl+n*1.8),ps=Math.max(-1.15,Math.min(1.15,ps+u*n*(.17+sl*1.05)))):sl=0,Ye.x||Ye.y){var p=1-Math.exp(-n*20),y=Math.max(-1.15,Math.min(1.15,ps+Ye.x*p)),g=Math.max(-.2,Math.min(1.46,ms+Ye.y*p));Ye.x=y===ps?0:Ye.x*(1-p),Ye.y=g===ms?0:Ye.y*(1-p),ps=y,ms=g,Math.abs(Ye.x)+Math.abs(Ye.y)<1e-5&&(Ye.x=Ye.y=0)}if(T.sn=T.sn.filter(function(v){if(-en-v.z<(e.bic||e.L*.52)+v.s*.5&&v.z+en<e.L*.52+v.s*.5&&Math.abs(v.x-Rn)<e.en+v.s*.45){var x=et.yuk(v.z);et.sandikSil(v.m),et.parcala(v.x,x+v.s*.5,v.z,v.s*.8,"#D2A566",14,.9),et.duman(v.x,x+.5,v.z,3,1.1),Je("kir");var E=[1,2,3,5][$.pr.db];return Ws(E),Xs(v.x,x+2+e.yuk,v.z,"+"+E,"#F7DF93",!0),!1}return!0}),T.hal==="git"){var m=T.sx-en;(m<.6||m<9&&Math.abs(fi)<.6)&&Pm()}else if(T.hal==="bitti"&&(T.bek-=n)<=0)if(T.di+1<T.D.length)Um();else{MS();return}if(T.bar+=((T.hal==="bitti"?1:0)-T.bar)*(1-Math.exp(-n*4)),et.bariyerAc(T.bar),T.dev&&!T.dev.dus){var M=T.dev;M.don?M.aci+=n*.32:M.tip==="gemi"?M.aci=Math.sin(Ie*.9)*.045:M.asili&&(M.aci=Math.sin(Ie*.8)*.06)}WM(n),tS(n),$M(n),T.T.slice().forEach(function(v){KM(v,n)});var A=T.hal==="bitti"?Math.min(1,Math.max(0,T.bek/1.5)):1;if(T.gd=T.hal==="vur"?Math.min(1,(T.gd||0)+n*1.1):T.hal==="git"?0:A,T.duvar.forEach(function(v){v.yan?(v.x=v.x0+Math.sin(Ie*v.hiz+v.faz)*v.g,v.m.position.x=v.x,v.m.position.y=-(1-T.gd)*9):v.plaka&&(v.y=v.by+Math.sin(Ie*v.hiz+v.faz)*v.g,v.y0=v.y-v.h/2,v.y1=v.y+v.h/2,v.m.userData.p.position.y=Math.max(v.h/2,v.y),v.m.position.y=-(1-T.gd)*11)}),T.donen&&(T.donen.g.userData.d.rotation.z=Ie*T.donen.h,T.donen.g.position.y=-(1-T.gd)*11),t.kule.rotation.y=-ps-ll,t.namlu.rotation.z=ms,t.kok.position.set(Rn,fl,-en),t.kok.rotation.set(ul,ll,0),t.guncelle(lm,cd,Ie),et.durus(et.kamera,-en,0,Rn*(Ai<Ui?.45:.75)),!i&&(di.ates||Hs)&&Vh<=0&&(uS(),Hs=!1),$.sl.mk&&di.ates&&!i&&(cm-=n)<0){cm=.15;var b=iu(),I=t.mkUcu(hd);b.x+=(ln()-.5)*.06,b.y+=(ln()-.5)*.06,wi.push({t:"mk",g:et.mermiAl("mk"),x:I.x,y:I.y,z:I.z,vx:b.x*br,vy:b.y*br,vz:b.z*br,r:.1,h:$i($.nm)*(Tr(4)?.18:.09),om:3}),Je("mk")}rS(n),yS(n),et.adim(n,T.dev?T.dev.aci:0,T.rz)}function MS(){var n=T.atis?T.isabet/T.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(T.b,40));Ws(e),$.yl[T.b]=Math.max($.yl[T.b]||0,t),T.b>=$.bol&&($.bol=T.b+1),$.gv>=3&&$.pr.n++;var i=$.gv>=3&&Ha[$.pr.n];i&&(!Oa(i)||vm(i))&&(i=""),Mn=Math.min($.bol,T.b+1),qr(),Je("bitis"),vn.ac=!1,It("sBas").textContent=T.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+T.b+" tamam!",It("sYil").innerHTML="";for(var r=0;r<3;r++){var s=Ee.tuval(128,128),a=s.getContext("2d");a.translate(64,66),SS(a,54,r<t),It("sYil").appendChild(s)}It("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+T.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+T.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(T.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(T.ilk?" ve kupa":"")+"</td><td>+"+T.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+T.para+"</td></tr>";var o=Fm();It("sNot").textContent=i?(i[0]==="t"?"Yeni tank a\xE7\u0131ld\u0131: ":"Yeni par\xE7a a\xE7\u0131ld\u0131: ")+fd(i)+"!":o?"Garajda alabilece\u011Fin yeni par\xE7a var: "+o+"!":"R\xFCtben: "+Em().ad,It("sGaraj").className=o?"al":"",It("sDevam").textContent=ei.bossMu(T.b+1)?"Boss b\xF6l\xFCm\xFC!":"B\xF6l\xFCm "+(T.b+1),mi("sonuc"),Kh()}function Fm(){var n=_s();if($.gv<6&&n>=Ee.GOVDE[$.gv+1].p)return Ee.GOVDE[$.gv+1].ad+" g\xF6vde";var t=Yh.filter(function(i){return!$.sl[i.id]&&$.gv>=i.gv&&n>=i.p})[0];if(t)return t.ad;if($.nm<pl&&n>=Sm($.nm))return"g\xFC\xE7l\xFC namlu";if($.hz<ml&&n>=bm($.hz))return"h\u0131zl\u0131 doldurma";var e=Ha.filter(function(i){return Oa(i)&&!vm(i)&&vM(i)&&n>=Mm(i)})[0];return e?fd(e):""}function SS(n,t,e){n.beginPath();for(var i=0;i<10;i++){var r=-Math.PI/2+i*Math.PI/5,s=i%2?t*.45:t;i?n.lineTo(Math.cos(r)*s,Math.sin(r)*s):n.moveTo(Math.cos(r)*s,Math.sin(r)*s)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function bS(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,ys),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,ys),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var r=0;r<10;r++){var s=-Math.PI/2+r*Math.PI/5,a=r%2?i*.25:i*.56;r?n.lineTo(Math.cos(s)*a,Math.sin(s)*a):n.moveTo(Math.cos(s)*a,Math.sin(s)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var rd="";function Kh(){if(T&&(rd=""),En==="menu"||!T){var n=Vs();!T&&rd!==vs(Mn)+"|"+Mn&&(rd=vs(Mn)+"|"+Mn,gd(vs(Mn),Mn,60)),en=0,Rn=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(Ie*.4)*.12,n.namlu.rotation.z=.12+Math.sin(Ie*.5)*.04,n.guncelle(0,0,Ie),Gn.evde(n,Ie),et.menuKam(0,Ie),window.__CIZME||et.ciz(0);return}T.T.concat(T.gidenler||[]).forEach(function(t){et.hedefCiz(t,Ie)}),et.nisanCiz(T.hal==="vur"?dS():null),et.izCiz(T.hal==="vur"?T.iz:null),window.__CIZME||et.ciz(-en)}function ud(){var n=T.b!==1||T.di?"":T.hal==="git"?"bIleri":T.hal==="vur"&&!T.atis?"bAtes":"";n!==ud.h&&(ud.h=n,["bIleri","bAtes"].forEach(function(t){It(t).classList.toggle("goster",t===n)}))}var Wh=1;function wd(n){var t=It("gtank"),e=t.clientWidth,i=t.clientHeight,r=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*r)||n)&&(t.width=Math.round(e*r),t.height=Math.round(i*r));var s=Vs();Wh+=(1-Wh)*.07,s.kule.rotation.y=Math.sin(Ie*.35)*.2,s.namlu.rotation.z=.1,s.guncelle(0,0,Ie),Gn.evde(s,Ie),window.__CIZME||et.garajCiz(t,s,.85+Ie*.22,2.4+s.olcu.yuk*.7,0,Wh)}}function Ji(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=Ee.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var r=document.createElement("b");if(r.textContent=n.ad,t.appendChild(r),n.kd){var s=document.createElement("div");s.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),s.appendChild(o)}t.appendChild(s)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):_s()<n.p?(c.textContent=n.p-_s()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p+" alt\u0131na al",c.onclick=function(){_s()<n.p||($.hc+=n.p,n.al(),qr(),pi(),Je("al"),su(),n.dene&&TS(n.dene,n.ad,n.y))}),t.appendChild(c),t}var Jh=[];function Rd(n,t){et.resimVar(t)?et.resim(n,t):Jh.push([n,t])}function dm(n,t){return function(e){Rd(e,Object.assign({gv:t,nm:$.nm,boya:$.sb},n))}}var xs={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=Ee.celik(n,-18,18),Ee.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=Ee.dik(n,-40,40,Ee.BOYA.orman.r.slice(0,3)),Ee.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",Ee.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",Ee.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=Ee.celik(n,-110,0),Ee.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,ys),n.fill()},dr:function(n){Ee.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),Ee.tankDron(n,-44,-8,2.2)},bd:function(n){Ee.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,ys),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=Ee.celik(n,-17,17),Ee.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)Ee.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",Ee.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=Ee.celik(n,-17,17),Ee.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=Ee.BOYA[$.sb].r[1],Ee.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",Ee.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",Ee.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function pm(n){var t=Ha.indexOf(n)-$.pr.n;return Ji({id:"kp_"+n,ad:n[0]==="t"?"Gizli tank":"Gizli par\xE7a",y:t+" b\xF6l\xFCm daha bitir, a\xE7\u0131ls\u0131n.",ciz:function(e){e.fillStyle="#39424A",Ee.yuv(e,-52,-30,104,84,12),e.fill(),e.strokeStyle="#39424A",e.lineWidth=12,e.beginPath(),e.arc(0,-32,28,Math.PI,0),e.stroke(),e.fillStyle="#E2B23C",e.font="900 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("?",0,15)},kilit:t+" b\xF6l\xFCm sonra"})}function mm(n){var t=n?Za[n]:{ad:"Titan",y:"\u0130lk b\xFCy\xFCk tank\u0131n."},e=!n||$.pr.ac[n],i=$.pr.tp===n;return Ji({id:"t"+n,ad:t.ad,y:t.y,ciz:function(r){Rd(r,{gv:6,nm:$.nm,boya:$.sb,tp:n,sl:{}})},p:t.p,var:i,bitti:e?i?"Se\xE7ili":"Se\xE7":"",tikla:e&&!i?function(){$.pr.tp=n,qr(),pi(),Je("al"),su()}:null,dene:"t"+n,al:function(){$.pr.ac[n]=1,$.pr.tp=n}})}var ES={db:"K\xFCt\xFCkleri \xF6n\xFCne katt\u0131!",kp:"Karl\u0131 tepeye t\u0131rman\u0131yor!",zh:"Toplar z\u0131rhtan sekiyor!",pj:"Hedefleri tek tek buluyor!",mt:"H\u0131zlan\u0131yor!",rd:"Saklanan robotlar\u0131 buldu!"},zm=0;function TS(n,t){var e=n[0]==="t";zm=It("garaj").scrollTop,Vs(),It("dnA").textContent=t,It("dnY").textContent=e?Za[+n[1]].y:ES[n.slice(0,2)],mi("deneme"),et.deneme.basla(e?n:n.slice(0,2),+n[e?1:2],Je)}function Om(){En==="deneme"&&(et.deneme.bitir(),yl="",mi("garaj"),It("garaj").scrollTop=zm)}It("dnG").onclick=Om;function su(){It("gPara").textContent=_s();var n=It("gliste");n.innerHTML="",Jh=[];function t(o){var l=document.createElement("h3");l.textContent=o,n.appendChild(l);var c=document.createElement("div");return c.className="gr",n.appendChild(c),c}var e=t("Tank\u0131n\u0131 b\xFCy\xFCt"),i=$.gv<6?$.gv+1:6,r=Yh.filter(function(o){return o.gv===i})[0];if(e.appendChild(Ji({id:"gv",ad:$.gv<6?Ee.GOVDE[i].ad+" g\xF6vde":"Titan g\xF6vde",kd:[$.gv,6],y:$.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(r?r.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:dm({},i),p:Ee.GOVDE[i].p,bitti:$.gv>=6?"En b\xFCy\xFCk!":"",al:function(){Wh=Ee.GOVDE[$.gv].s/Ee.GOVDE[$.gv+1].s,$.gv++}})),e.appendChild(Ji({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[$.nm,pl],y:$.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:xs.nm,p:Sm($.nm),bitti:$.nm>=pl?"En g\xFC\xE7l\xFC!":"",al:function(){$.nm++}})),e.appendChild(Ji({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[$.hz,ml],y:"Tank daha s\u0131k ate\u015F eder.",ciz:xs.hz,p:bm($.hz),bitti:$.hz>=ml?"En h\u0131zl\u0131!":"",al:function(){$.hz++}})),$.gv>=3){e=t("Usta par\xE7alar\u0131");var s=Ha.filter(function(o){return!Oa(o)&&(o[0]!=="t"||$.gv>=6)})[0];if(["db","kp","zh","pj","mt","rd"].forEach(function(o){var l=gl[o],c=$.pr[o],h=o+Math.min(3,c+1),d={};if(!c&&!Oa(h)){h===s&&e.appendChild(pm(h));return}Object.keys(gl).forEach(function(f){d[f]=f===o?Math.min(3,c+1):0}),e.appendChild(Ji({id:o,ad:c>=3?"Efsane "+l.ad.toLocaleLowerCase("tr"):fd(h),kd:[c,3],y:c>=3?l.y[2]:l.y[c],ciz:function(f){Rd(f,{gv:Math.max(3,$.gv),nm:$.nm,boya:$.sb,tp:hl().tp,pr:d,aci:o==="mt"?3.75:o==="rd"||o==="pj"?.5:.85,yakin:o})},p:Mm(h),var:c,bitti:c>=3?"Son a\u015Fama!":"",kilit:Oa(h)?"":Ha.indexOf(h)-$.pr.n+" b\xF6l\xFCm sonra",dene:o+Math.min(3,c+1),al:function(){$.pr[o]++}}))}),$.gv>=6){e=t("Tanklar"),e.appendChild(mm(0));for(var a=1;a<Za.length;a++)if($.pr.ac[a]||Oa("t"+a))e.appendChild(mm(a));else{e.appendChild(pm("t"+a));break}}}e=t("Yeni silahlar"),Yh.forEach(function(o){e.appendChild(Ji({id:o.id,ad:o.ad,y:o.y,ciz:xs[o.id],p:o.p,var:$.sl[o.id],bitti:$.sl[o.id]?"Tak\u0131l\u0131":"",kilit:$.gv<o.gv?"\xD6nce "+Ee.GOVDE[o.gv].ad+" g\xF6vde":"",al:function(){$.sl[o.id]=1}}))}),e.appendChild(Ji({id:"lz",ad:"Dron lazeri",kd:[$.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][$.dn.lz],ciz:xs.lz,p:AM[$.dn.lz],var:$.dn.lz,bitti:$.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:$.sl.dr?"":"\xD6nce dron",al:function(){$.dn.lz++}})),e.appendChild(Ji({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas: hedefin \xFCst\xFCne u\xE7ar, bomba b\u0131rak\u0131r.",ciz:xs.bd,p:1500,var:$.dn.bd,bitti:$.dn.bd?"Tak\u0131l\u0131":"",kilit:$.sl.dr?"":"\xD6nce dron",al:function(){$.dn.bd=1}})),e=t("Boss kupalar\u0131"),ei.SIRA.forEach(function(o,l){var c=$.bs[o]||0;e.appendChild(Ji({id:"k_"+o,ad:ei.B[o].ad,y:c?c+" kez y\u0131kt\u0131n.":l*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(h){h.scale(.36,.36),h.translate(-190,-200),c||(h.globalAlpha=.28),ei.ciz(h,o)},var:c,bitti:c?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(Ee.BOYA).forEach(function(o){var l=Ee.BOYA[o];e.appendChild(Ji({id:"b_"+o,ad:o==="orman"&&hl().tp?"Kendi boyas\u0131":l.ad,ciz:dm({boya:o,tp:hl().tp},$.gv),p:l.p,var:$.sb===o,bitti:$.by[o]?$.sb===o?"Se\xE7ili":"Se\xE7":"",tikla:$.by[o]&&$.sb!==o?function(){$.sb=o,qr(),su()}:null,al:function(){$.by[o]=1,$.sb=o}}))})}function mi(n){var t=En;En=n,["menu","garaj","sonuc","ayarlar","deneme"].forEach(function(i){It(i).classList.toggle("acik",i===n)});var e=n==="oyun";$h(),It("hud").style.display=e?"flex":"none",It("tus").style.display=e?"flex":"none",e||(Ka(),nu.forEach(function(i){i.om=0,i.e.style.opacity=0}),Hs=!1,It("mesaj").style.opacity=0),Am.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&(et.geriDon(),T&&et.tank&&n!=="deneme"&&Kh()),n==="menu"&&(Cd(),vn.ac=!1),n==="garaj"&&(su(),It("garaj").scrollTop=0,wd(1),vn.ac=!1),n==="ayarlar"&&au(),e&&(It("bRk").style.display=$.sl.rk?"inline-block":"none",It("bHv").style.display=$.sl.hv?"inline-block":"none",It("bBm").style.display=$.dn.bd?"inline-block":"none",vl()),lu()}function Cd(){Mn=Math.max(1,Math.min($.bol,Mn));var n=Em();It("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-$.th)+" tahta sonra "+n.sonra[1]:""),It("mPara").textContent=_s();var t=$.yl[Mn]||0;It("mBol").innerHTML=(ei.bossMu(Mn)?"Boss "+Mn:"B\xF6l\xFCm "+Mn)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",It("bg").disabled=Mn<=1,It("bi").disabled=Mn>=$.bol,It("garaja").className=Fm()?"al":""}function vl(){if(T){It("hPara").textContent=_s(),It("hBol").textContent="B\xF6l\xFCm "+T.b;var n=T.D.map(function(i,r){return'<i class="'+(r===T.D.length-1?i==="boss"?"son boss ":"son ":"")+(r<T.di||r===T.di&&T.hal==="bitti"?"ok":r===T.di?"su":"")+'"></i>'}).join(" ");It("durak")._h!==n&&(It("durak")._h=n,It("durak").innerHTML=n),It("bRk").lastChild.style.height=Va/9*100+"%",It("bHv").lastChild.style.height=Wa/12*100+"%",It("bBm").lastChild.style.height=(he.bmT||0)/(he.bmM||11)*100+"%";var t=T.tip==="robot"&&T.ras>0&&T.hal==="vur"||T.kal<Ba(),e=t?T.kal+"/"+Ba()+(T.tamir>0?"t":""):"";vl.k!==e&&(vl.k=e,It("kalkan").style.display=t?"flex":"none",It("kalkan").innerHTML=T.tamir>0?"\u{1F527} Tamir":Array.from({length:Ba()},function(i,r){return r+1}).map(function(i){return'<i class="'+(i<=T.kal?"d":"")+'"></i>'}).join("")),$h()}}function $h(){var n=T&&T.boss,t=!!(n&&T.hal==="vur"&&En==="oyun"&&!n.dus);if($h.a!==t&&($h.a=t,It("boss").style.display=t?"block":"none",It("mesaj").classList.toggle("alt",t),t&&(It("boss").firstChild.textContent=n.ad)),t){var e=T.T.reduce(function(i,r){return i+Math.max(0,r.hp)},0);It("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var Bm=0;function un(n,t){It("mesaj").firstChild.textContent=n,It("mesaj").style.opacity=1,Bm=t?t/1e3:1e9}function au(){It("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][gn.ses],It("aMuz").textContent="M\xFCzik: "+(gn.muzik?"A\xE7\u0131k":"Kapal\u0131"),It("aKum").textContent="Kumanda: "+(gn.kum==="joy"?"Joystick":"Tu\u015Flar"),It("kNot").textContent="",It("kod").value=""}It("basla").onclick=function(){pi(),ru(Mn)};It("garaja").onclick=function(){pi(),Sl="menu",mi("garaj")};It("ayara").onclick=function(){mi("ayarlar")};It("bg").onclick=function(){Mn--,Cd()};It("bi").onclick=function(){Mn++,Cd()};var Sl="menu";It("gGeri").onclick=function(){Sl==="mola"?jh():(Ad(),T=null,mi("menu"))};It("gOyna").onclick=function(){pi(),Sl==="mola"?jh():ru(Mn)};It("sDevam").onclick=function(){pi(),ru(Mn)};It("sGaraj").onclick=function(){Sl="menu",mi("garaj")};It("sMenu").onclick=function(){Ad(),T=null,mi("menu")};function jh(){var n=yl;Vs(),mi("oyun"),n!==yl&&T.hal==="vur"&&qm(),Xe&&(vn.ac=!0),T.gorev&&un(T.gorev.tur==="renk"?"Yaln\u0131z "+vd[T.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return En==="oyun"},dur:function(){qr(),vn.ac=!1,mi("mola")},devam:function(){pi(),jh()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return gn.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){pi(),Ym(),jh()}},{ad:"Garaja git",yap:function(){pi(),Sl="mola",mi("garaj")}}]};It("aSes").onclick=function(){gn.ses=(gn.ses+1)%3,eu(),pi(),md(),au(),Je("tam")};It("aMuz").onclick=function(){gn.muzik=!gn.muzik,eu(),md(),au()};It("aKum").onclick=function(){Ym(),au()};It("aGeri").onclick=function(){mi("menu")};It("kGoster").onclick=function(){It("kod").value="TK1-"+btoa(JSON.stringify($)),It("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";It("kNot").textContent=n;try{navigator.clipboard.writeText(It("kod").value).then(function(){It("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};It("kYukle").onclick=function(){try{var n=It("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;$=Yr($,t),qr(),Mn=$.bol,It("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{It("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",mS],["bHv",gS],["bBm",sS]].forEach(function(n){It(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),pi(),n[1]()})});(function(){var n=It("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),xs.rk(n),n=It("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),xs.hv(n),n=It("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),xs.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){bS(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var gs={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},Xr={};function Ga(){Object.keys(gs).forEach(function(n){di[gs[n]]=ou[gs[n]]?1:0}),Object.keys(Xr).forEach(function(n){Xr[n]&&(di[gs[Xr[n]]]=1)}),Object.keys(gs).forEach(function(n){It(n).classList.toggle("bas",!!di[gs[n]])})}function Ka(){Xr={},ou={},Vm(),Ye.p=null,Ye.x=Ye.y=0,Ga()}var ou={},Ya=It("joyB"),Sr={x:0,y:0};function Qh(){return Ya.offsetWidth/2||60}function Gm(){if(Ri.p===null){var n=Qh(),t=It("tus").querySelector(".silah").getBoundingClientRect();Sr.x=n+26,Sr.y=(t.height>20?t.top:Ui-24)-n-18,Hm(0,0)}}function Hm(n,t){Ya.style.transform="translate("+Sr.x.toFixed(1)+"px,"+Sr.y.toFixed(1)+"px)",Ya.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function Vm(){Ri.p=null,Ri.x=Ri.y=0,Ya.classList.remove("on"),Gm()}function gm(n){var t=Qh(),e=n.clientX-Sr.x,i=n.clientY-Sr.y,r=Math.hypot(e,i);r>t&&(Sr.x+=e*(1-t/r),Sr.y+=i*(1-t/r),e*=t/r,i*=t/r);var s=e/t,a=-i/t,o=Math.abs(s),l=Math.abs(a),c=function(h){return h=Math.abs(h)<.2?0:(Math.abs(h)-.2)/.6*Math.sign(h),_d(h)};o<l*.42?s=0:l<o*.42&&(a=0),Ri.x=c(s),Ri.y=c(a),Hm(e,i)}function Wm(n){Ye.p=n.pointerId,Ye.ex=n.clientX,Ye.ey=n.clientY,Ye.et=n.timeStamp}function Xm(n){var t=n.clientX-Ye.ex,e=n.clientY-Ye.ey,i=Math.max(4,n.timeStamp-Ye.et),r=Math.hypot(t,e)/i*1e3,s=(.0015+.0031*Math.max(0,Math.min(1,(r-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(Ai,Ui)));Ye.x+=t*s,Ye.y-=e*s,Ye.ex=n.clientX,Ye.ey=n.clientY,Ye.et=n.timeStamp,gn.ogr<400&&(gn.ogr+=Math.abs(t)+Math.abs(e))>=400&&(eu(),lu())}(function(){var n=It("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),pi();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<Ai*.5){if(Ri.p!==null)return;Ri.p=t.pointerId,Sr.x=Math.max(Qh()*.6,t.clientX),Sr.y=Math.min(Ui-Qh()*.6,t.clientY),Ya.classList.add("on"),gm(t)}else Ye.p===null&&Wm(t)}),n.addEventListener("pointermove",function(t){t.pointerId===Ri.p?gm(t):t.pointerId===Ye.p&&Xm(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===Ri.p?Vm():e.pointerId===Ye.p&&(Ye.p=null)})})})();function lu(){var n=gn.kum==="joy",t=En==="oyun";It("tus").classList.toggle("joy",n),It("alan").style.display=Ya.style.display=n&&t?"block":"none",It("nisI").style.display=n&&t&&gn.ogr<400?"block":"none",n&&t&&(Gm(),It("nisI").style.setProperty("--n",It("bAtes").offsetHeight+34+"px"))}function Ym(){gn.kum=gn.kum==="joy"?"tus":"joy",eu(),Ka(),lu()}Object.keys(gs).forEach(function(n){var t=It(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),pi();try{t.setPointerCapture(e.pointerId)}catch{}Xr[e.pointerId]=n,n==="bAtes"&&(Hs=!0,gn.kum==="joy"&&Ye.p===null&&Wm(e)),Ga()}),t.addEventListener("pointermove",function(e){if(e.pointerId in Xr){if(gn.kum==="joy"){e.pointerId===Ye.p&&Xm(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),r=i&&i.closest?i.closest("button"):null;r=r&&gs[r.id]?r.id:null,r!==Xr[e.pointerId]&&(Xr[e.pointerId]=r,Ga())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete Xr[i.pointerId],i.pointerId===Ye.p&&(Ye.p=null),Ga()})})});var tu={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){En!=="oyun"||!tu[n.key]||(n.preventDefault(),!n.repeat&&(pi(),ou[tu[n.key]]=1,n.key===" "&&(Hs=!0),Ga()))});addEventListener("keyup",function(n){tu[n.key]&&(delete ou[tu[n.key]],Ga())});addEventListener("blur",Ka);document.addEventListener("touchmove",function(n){En==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(qr(),Xe&&Xe.suspend()):Xe&&En!=="mola"&&Xe.resume()});addEventListener("pagehide",qr);function qm(){var n=T.hal;Nm(),et.temizle(),T.at=[],T.iz=null,T.duvar=[],T.donen=null,T.sn.forEach(function(t){t.m=et.sandikKoy(t.x,t.z,t.s)}),n==="vur"&&Pm()}addEventListener("resize",function(){wm(),Ka(),lu(),T&&T.hal==="vur"&&qm()});window.CIKIS_GIZLE=function(){return En==="oyun"||En==="garaj"||En==="deneme"};var xm=0;function Zm(n){if(requestAnimationFrame(Zm),!window.__DUR){var t=Math.min(.05,(n-xm)/1e3||0);xm=n,Id(t)}}function Id(n){if(En==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&En==="oyun";e++)vS(n/t);vl(),En==="oyun"&&ud(),(Bm-=n)<0&&(It("mesaj").style.opacity=0),hS(n),Kh(),et.olc(n),IM()}else if(En==="garaj"){if(Ie+=n,Jh.length){var i=Jh.shift();et.resim(i[0],i[1])}wd()}else En==="deneme"?et.deneme.adim(n)?Om():window.__CIZME||et.deneme.ciz():En==="menu"&&(Ie+=n,Kh())}window.TANK={tik:Id,durum:function(){return{ekran:En,oy:T,K:$,VW:Ai,VH:Ui,yol:en,yan:Rn,z:Ie,hiz:fi,egim:ul,yon:ps,kalk:ms,tus:di,joy:Ri,kum:gn.kum,rz:T?T.rz*yd:0}},yer:function(n){return et.ekran(n.x,n.y,n.z)},istenen:Er,duvarda:Ed,TOP:br,YC:xd,yonu:function(){var n=iu();return{x:Fi.x,y:Fi.y,z:Fi.z,dx:n.x,dy:n.y,dz:n.z}},basla:ru,alan:vr,birles:Yr,para:_s,S:et,yukle:function(n){$=Yr(dl(),n),Vs()}};Mn=$.bol;wm();mi("menu");Vs();gd(vs(Mn),Mn,60);et.hazirla(function(){Id(0),It("hazir").remove(),requestAnimationFrame(Zm)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
