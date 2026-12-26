(()=>{var qp=0,Rf=1,Zp=2;var Hs=1,Kp=2,Oa=3,ys=0,Zn=1,_i=2,Vs=0,Ba=1,Cf=2,If=3,Pf=4,Jp=5;var Ws=100,$p=101,jp=102,Qp=103,t0=104,e0=200,n0=201,i0=202,r0=203,kf=204,Df=205,s0=206,a0=207,o0=208,l0=209,c0=210,h0=211,u0=212,f0=213,d0=214,Rc=0,Cc=1,Ic=2,Ea=3,Pc=4,kc=5,Dc=6,Lc=7,ch=0,p0=1,m0=2,Mr=0,Lf=1,Nf=2,Uf=3,el=4,Ff=5,zf=6,Of=7;var Bf=300,Xs=301,Ga=302,hh=303,uh=304,Ta=1e3,mr=1001,Nc=1002,ti=1003,g0=1004;var nl=1005;var gi=1006,fh=1007;var Jr=1008;var Ti=1009,Gf=1010,Hf=1011,Ha=1012,dh=1013,ji=1014,Hi=1015,Qi=1016,ph=1017,mh=1018,Ys=1020,Vf=35902,Wf=35899,Xf=1021,Yf=1022,tr=1023,Xr=1026,$r=1027,gh=1028,xh=1029,vs=1030,yh=1031;var vh=1033,il=33776,rl=33777,sl=33778,al=33779,_h=35840,Mh=35841,Sh=35842,bh=35843,Eh=36196,Th=37492,Ah=37496,wh=37488,Rh=37489,ol=37490,Ch=37491,Ih=37808,Ph=37809,kh=37810,Dh=37811,Lh=37812,Nh=37813,Uh=37814,Fh=37815,zh=37816,Oh=37817,Bh=37818,Gh=37819,Hh=37820,Vh=37821,Wh=36492,Xh=36494,Yh=36495,qh=36283,Zh=36284,ll=36285,Kh=36286;var To=2300,Uc=2301,Ac=2302,pf=2303,mf=2400,gf=2401,xf=2402;var x0=3200;var cl=0,y0=1,jr="",ai="srgb",Ao="srgb-linear",wo="linear",ln="srgb";var wc=7680;var v0=519,_0=512,M0=513,S0=514,qf=515,b0=516,E0=517,Zf=518,Kf=519,Jf=35044;var $f="300 es",Oi=2e3,Aa=2001;function Kg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T0(){let n=Ro("canvas");return n.style.display="block",n}var cp={},wa=null;function Co(...n){let t="THREE."+n.shift();wa?wa("log",t,...n):console.log(t,...n)}function A0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Se(...n){n=A0(n);let t="THREE."+n.shift();if(wa)wa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Me(...n){n=A0(n);let t="THREE."+n.shift();if(wa)wa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function So(...n){let t=n.join(" ");t in cp||(cp[t]=!0,Se(...n))}function w0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var R0={[Rc]:Rc,[Ic]:Dc,[Pc]:Pc,[Ea]:kc,[Cc]:Cc,[Dc]:Ic,[Lc]:Lc,[kc]:Ea},gr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gu=Math.PI/180,Fc=180/Math.PI;function _s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function $g(n,t){return(n%t+t)%t}function Hu(n,t,e){return(1-e)*n+e*t}function C0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function I0(n,t){if(t.constructor===Float32Array)return n;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function P0(n,t){if(t.constructor===Float32Array)return n;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var id=class id{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};id.prototype.isVector2=!0;var bt=id,Bi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],f=s[a+0],u=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==f||c!==u||h!==p){let g=l*f+c*u+h*p+d*y;g<0&&(f=-f,u=-u,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,o=Math.sin(o*_)/A,l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],f=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),f=l(i/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rd=class rd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),h=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vu.copy(this).projectOnVector(t),this.sub(Vu)}reflect(t){return this.sub(Vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rd.prototype.isVector3=!0;var q=rd,Vu=new q,hp=new Bi,sd=class sd{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],y=r[0],g=r[3],m=r[6],_=r[1],A=r[4],b=r[7],I=r[2],M=r[5],x=r[8];return s[0]=a*y+o*_+l*I,s[3]=a*g+o*A+l*M,s[6]=a*m+o*b+l*x,s[1]=c*y+h*_+d*I,s[4]=c*g+h*A+d*M,s[7]=c*m+h*b+d*x,s[2]=f*y+u*_+p*I,s[5]=f*g+u*A+p*M,s[8]=f*m+u*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*s,u=c*s-a*l,p=e*d+i*f+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(r*c-h*i)*y,t[2]=(o*i-r*a)*y,t[3]=f*y,t[4]=(h*e-r*l)*y,t[5]=(r*s-o*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return So("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wu.makeScale(t,e)),this}rotate(t){return So("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wu.makeRotation(-t)),this}translate(t,e){return So("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sd.prototype.isMatrix3=!0;var we=sd,Wu=new we,up=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fp=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let n={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ln&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ln&&(r.r=ba(r.r),r.g=ba(r.g),r.b=ba(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jr?wo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ao]:{primaries:t,whitePoint:i,transfer:wo,toXYZ:up,fromXYZ:fp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:ln,toXYZ:up,fromXYZ:fp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var qe=jg();function Wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ba(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sa,zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sa===void 0&&(sa=Ro("canvas")),sa.width=t.width,sa.height=t.height;let r=sa.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=sa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Wr(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wr(e[i]/255)*255):e[i]=Wr(e[i]);return{data:e,width:t.width,height:t.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qg=0,Ra=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Xu(r[a].image)):s.push(Xu(r[a]))}else s=Xu(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var tx=0,Yu=new q,xi=class n extends gr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mr,r=mr,s=gi,a=Jr,o=tr,l=Ti,c=n.DEFAULT_ANISOTROPY,h=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=_s(),this.name="",this.source=new Ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Se(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ta:t.x=t.x-Math.floor(t.x);break;case mr:t.x=t.x<0?0:1;break;case Nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ta:t.y=t.y-Math.floor(t.y);break;case mr:t.y=t.y<0?0:1;break;case Nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=Bf;xi.DEFAULT_ANISOTROPY=1;var ad=class ad{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(u+1)/2,I=(m+1)/2,M=(h+f)/4,x=(d+y)/4,S=(p+g)/4;return A>b&&A>I?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=M/i,s=x/i):b>I?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=S/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=x/s,r=S/s),this.set(i,r,s,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this.w=Xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this.w=Xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ad.prototype.isVector4=!0;var En=ad,Oc=class extends gr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new En(0,0,t,e),this.scissorTest=!1,this.viewport=new En(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new xi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ra(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Oc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Io=class extends xi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends xi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lh=class lh{constructor(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g)}set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/aa.setFromMatrixColumn(t,0).length(),s=1/aa.setFromMatrixColumn(t,1).length(),a=1/aa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f+y*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ex,t,nx)}lookAt(t,e,i){let r=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),rs.crossVectors(i,Ci),rs.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),rs.crossVectors(i,Ci)),rs.normalize(),jl.crossVectors(Ci,rs),r[0]=rs.x,r[4]=jl.x,r[8]=Ci.x,r[1]=rs.y,r[5]=jl.y,r[9]=Ci.y,r[2]=rs.z,r[6]=jl.z,r[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],y=i[6],g=i[10],m=i[14],_=i[3],A=i[7],b=i[11],I=i[15],M=r[0],x=r[4],S=r[8],O=r[12],L=r[1],V=r[5],k=r[9],F=r[13],D=r[2],H=r[6],X=r[10],N=r[14],Z=r[3],Q=r[7],lt=r[11],ct=r[15];return s[0]=a*M+o*L+l*D+c*Z,s[4]=a*x+o*V+l*H+c*Q,s[8]=a*S+o*k+l*X+c*lt,s[12]=a*O+o*F+l*N+c*ct,s[1]=h*M+d*L+f*D+u*Z,s[5]=h*x+d*V+f*H+u*Q,s[9]=h*S+d*k+f*X+u*lt,s[13]=h*O+d*F+f*N+u*ct,s[2]=p*M+y*L+g*D+m*Z,s[6]=p*x+y*V+g*H+m*Q,s[10]=p*S+y*k+g*X+m*lt,s[14]=p*O+y*F+g*N+m*ct,s[3]=_*M+A*L+b*D+I*Z,s[7]=_*x+A*V+b*H+I*Q,s[11]=_*S+A*k+b*X+I*lt,s[15]=_*O+A*F+b*N+I*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=l*u-c*f,A=o*u-c*d,b=o*f-l*d,I=a*u-c*h,M=a*f-l*h,x=a*d-o*h;return e*(y*_-g*A+m*b)-i*(p*_-g*I+m*M)+r*(p*A-y*I+m*x)-s*(p*b-y*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*o-i*a,A=e*l-r*a,b=e*c-s*a,I=i*l-r*o,M=i*c-s*o,x=r*c-s*l,S=h*y-d*p,O=h*g-f*p,L=h*m-u*p,V=d*g-f*y,k=d*m-u*y,F=f*m-u*g,D=_*F-A*k+b*V+I*L-M*O+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return t[0]=(o*F-l*k+c*V)*H,t[1]=(r*k-i*F-s*V)*H,t[2]=(y*x-g*M+m*I)*H,t[3]=(f*M-d*x-u*I)*H,t[4]=(l*L-a*F-c*O)*H,t[5]=(e*F-r*L+s*O)*H,t[6]=(g*b-p*x-m*A)*H,t[7]=(h*x-f*b+u*A)*H,t[8]=(a*k-o*L+c*S)*H,t[9]=(i*L-e*k-s*S)*H,t[10]=(p*M-y*b+m*_)*H,t[11]=(d*b-h*M-u*_)*H,t[12]=(o*O-a*V-l*S)*H,t[13]=(e*V-i*O+r*S)*H,t[14]=(y*A-p*I-g*_)*H,t[15]=(h*I-d*A+f*_)*H,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,f=s*c,u=s*h,p=s*d,y=a*h,g=a*d,m=o*d,_=l*c,A=l*h,b=l*d,I=i.x,M=i.y,x=i.z;return r[0]=(1-(y+m))*I,r[1]=(u+b)*I,r[2]=(p-A)*I,r[3]=0,r[4]=(u-b)*M,r[5]=(1-(f+m))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(p+A)*x,r[9]=(g-_)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=aa.set(r[0],r[1],r[2]).length(),o=aa.set(r[4],r[5],r[6]).length(),l=aa.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Yi.copy(this);let c=1/a,h=1/o,d=1/l;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=d,Yi.elements[9]*=d,Yi.elements[10]*=d,e.setFromRotationMatrix(Yi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=Oi,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),u=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===Oi)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Aa)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=Oi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),u=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===Oi)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===Aa)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};lh.prototype.isMatrix4=!0;var tn=lh,aa=new q,Yi=new tn,ex=new q(0,0,0),nx=new q(1,1,1),rs=new q,jl=new q,Ci=new q,dp=new tn,pp=new Bi,xr=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pp.setFromEuler(this),this.setFromQuaternion(pp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ix=0,mp=new q,oa=new Bi,Fr=new tn,Ql=new q,uo=new q,rx=new q,sx=new Bi,gp=new q(1,0,0),xp=new q(0,1,0),yp=new q(0,0,1),vp={type:"added"},ax={type:"removed"},la={type:"childadded",child:null},qu={type:"childremoved",child:null},Mn=class n extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new xr,i=new Bi,r=new q(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tn},normalMatrix:{value:new we}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(gp,t)}rotateY(t){return this.rotateOnAxis(xp,t)}rotateZ(t){return this.rotateOnAxis(yp,t)}translateOnAxis(t,e){return mp.copy(t).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gp,t)}translateY(t){return this.translateOnAxis(xp,t)}translateZ(t){return this.translateOnAxis(yp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ql.copy(t):Ql.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fr.lookAt(uo,Ql,this.up):Fr.lookAt(Ql,uo,this.up),this.quaternion.setFromRotationMatrix(Fr),r&&(Fr.extractRotation(r.matrixWorld),oa.setFromRotationMatrix(Fr),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vp),la.child=t,this.dispatchEvent(la),la.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ax),qu.child=t,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vp),la.child=t,this.dispatchEvent(la),la.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,rx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,sx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new q(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ox={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},k0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},tc={h:0,s:0,l:0};function Zu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=qe.workingColorSpace){return this.r=t,this.g=e,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=qe.workingColorSpace){if(t=$g(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Zu(a,s,t+1/3),this.g=Zu(a,s,t),this.b=Zu(a,s,t-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(t,e=ai){function i(s){s!==void 0&&parseFloat(s)<1&&Se("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Se("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=k0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}copyLinearToSRGB(t){return this.r=ba(t.r),this.g=ba(t.g),this.b=ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return qe.workingToColorSpace(hi.copy(this),t),Math.round(Xe(hi.r*255,0,255))*65536+Math.round(Xe(hi.g*255,0,255))*256+Math.round(Xe(hi.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(hi.copy(this),e);let i=hi.r,r=hi.g,s=hi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=ai){qe.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,r=hi.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(tc);let i=Hu(ss.h,tc.h,e),r=Hu(ss.s,tc.s,e),s=Hu(ss.l,tc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new ne;ne.NAMES=k0;var cs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new q,zr=new q,Ku=new q,Or=new q,ca=new q,ha=new q,_p=new q,Ju=new q,$u=new q,ju=new q,Qu=new En,tf=new En,ef=new En,Hr=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),qi.subVectors(t,e),r.cross(qi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){qi.subVectors(r,e),zr.subVectors(i,e),Ku.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(zr),l=qi.dot(Ku),c=zr.dot(zr),h=zr.dot(Ku),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-u-p,p,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Or)===null?!1:Or.x>=0&&Or.y>=0&&Or.x+Or.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,Or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Or.x),l.addScaledVector(a,Or.y),l.addScaledVector(o,Or.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Qu.setScalar(0),tf.setScalar(0),ef.setScalar(0),Qu.fromBufferAttribute(t,e),tf.fromBufferAttribute(t,i),ef.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Qu,s.x),a.addScaledVector(tf,s.y),a.addScaledVector(ef,s.z),a}static isFrontFacing(t,e,i,r){return qi.subVectors(i,e),zr.subVectors(t,e),qi.cross(zr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),zr.subVectors(this.a,this.b),qi.cross(zr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;ca.subVectors(r,i),ha.subVectors(s,i),Ju.subVectors(t,i);let l=ca.dot(Ju),c=ha.dot(Ju);if(l<=0&&c<=0)return e.copy(i);$u.subVectors(t,r);let h=ca.dot($u),d=ha.dot($u);if(h>=0&&d<=h)return e.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ca,a);ju.subVectors(t,s);let u=ca.dot(ju),p=ha.dot(ju);if(p>=0&&u<=p)return e.copy(s);let y=u*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ha,o);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return _p.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(_p,o);let m=1/(g+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(ca,a).addScaledVector(ha,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zi):Zi.fromBufferAttribute(s,a),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ec.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ec.copy(i.boundingBox)),ec.applyMatrix4(t.matrixWorld),this.union(ec)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fo),nc.subVectors(this.max,fo),ua.subVectors(t.a,fo),fa.subVectors(t.b,fo),da.subVectors(t.c,fo),as.subVectors(fa,ua),os.subVectors(da,fa),Ds.subVectors(ua,da);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-Ds.z,Ds.y,as.z,0,-as.x,os.z,0,-os.x,Ds.z,0,-Ds.x,-as.y,as.x,0,-os.y,os.x,0,-Ds.y,Ds.x,0];return!nf(e,ua,fa,da,nc)||(e=[1,0,0,0,1,0,0,0,1],!nf(e,ua,fa,da,nc))?!1:(ic.crossVectors(as,os),e=[ic.x,ic.y,ic.z],nf(e,ua,fa,da,nc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Br),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Br=[new q,new q,new q,new q,new q,new q,new q,new q],Zi=new q,ec=new Ei,ua=new q,fa=new q,da=new q,as=new q,os=new q,Ds=new q,fo=new q,nc=new q,ic=new q,Ls=new q;function nf(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ls.fromArray(n,s);let o=r.x*Math.abs(Ls.x)+r.y*Math.abs(Ls.y)+r.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wn=new q,rc=new bt,lx=0,In=class extends gr{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=t!==void 0?Jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rc.fromBufferAttribute(this,e),rc.applyMatrix3(t),this.setXY(e,rc.x,rc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix3(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):I0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):P0(t,this.array)}};var Po=class extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ko=class extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}},cx=new Ei,po=new q,rf=new q,Yr=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cx.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(po,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(rf)),this.expandByPoint(po.copy(t.center).sub(rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hx=0,zi=new tn,sf=new Mn,pa=new q,Ii=new Ei,mo=new Ei,Qn=new q,gn=class n extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kg(t)?ko:Po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new we().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return sf.lookAt(t),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Ii.setFromBufferAttribute(s),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];mo.setFromBufferAttribute(o),this.morphTargetsRelative?(Qn.addVectors(Ii.min,mo.min),Ii.expandByPoint(Qn),Qn.addVectors(Ii.max,mo.max),Ii.expandByPoint(Qn)):(Ii.expandByPoint(mo.min),Ii.expandByPoint(mo.max))}Ii.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)Qn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Qn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qn.fromBufferAttribute(o,c),l&&(pa.fromBufferAttribute(t,c),Qn.add(pa)),r=Math.max(r,i.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new q,l[O]=new q;let h=new q,d=new q,f=new q,u=new bt,p=new bt,y=new bt,g=new q,m=new q;function _(O,L,V){c[O]=c[L]=c[V]=1,h.fromBufferAttribute(i,O),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,V),u.fromBufferAttribute(s,O),p.fromBufferAttribute(s,L),y.fromBufferAttribute(s,V),d.sub(h),f.sub(h),p.sub(u),y.sub(u);let k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(k),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(k),o[O].add(g),o[L].add(g),o[V].add(g),l[O].add(m),l[L].add(m),l[V].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,L=A.length;O<L;++O){let V=A[O],k=V.start,F=V.count;for(let D=k,H=k+F;D<H;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new q,I=new q,M=new q,x=new q;function S(O){M.fromBufferAttribute(r,O),x.copy(M);let L=o[O];b.copy(L),b.sub(M.multiplyScalar(M.dot(L))).normalize(),I.crossVectors(x,L);let k=I.dot(l[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,k)}for(let O=0,L=i.count;O<L;++O)c[O]&&S(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let r=new q,s=new q,a=new q,o=new q,l=new q,c=new q,h=new q,d=new q;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new In(f,h,d)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Do=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jf,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Mp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=_s()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var mi=new q,Pa=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Jh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mi.fromBufferAttribute(this,e),mi.applyMatrix4(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mi.fromBufferAttribute(this,e),mi.applyNormalMatrix(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mi.fromBufferAttribute(this,e),mi.transformDirection(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):I0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):P0(t,this.data.array)}},af=new q,ux=new q,fx=new we,Ki=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=af.subVectors(i,e).cross(ux.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(af),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fx.getNormalMatrix(t),r=this.coplanarPoint(af).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dx=0,Ji=class extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Ba,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kf,this.blendDst=Df,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wc,this.stencilZFail=wc,this.stencilZPass=wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Se(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hs=class extends Ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ma,go=new q,ga=new q,xa=new q,ya=new bt,xo=new bt,D0=new tn,sc=new q,yo=new q,ac=new q,Sp=new bt,of=new bt,bp=new bt,Fs=class extends Mn{constructor(t=new hs){if(super(),this.isSprite=!0,this.type="Sprite",ma===void 0){ma=new gn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Do(e,5);ma.setIndex([0,1,2,0,2,3]),ma.setAttribute("position",new Pa(i,3,0,!1)),ma.setAttribute("uv",new Pa(i,2,3,!1))}this.geometry=ma,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ga.setFromMatrixScale(this.matrixWorld),D0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ga.multiplyScalar(-xa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;oc(sc.set(-.5,-.5,0),xa,a,ga,r,s),oc(yo.set(.5,-.5,0),xa,a,ga,r,s),oc(ac.set(.5,.5,0),xa,a,ga,r,s),Sp.set(0,0),of.set(1,0),bp.set(1,1);let o=t.ray.intersectTriangle(sc,yo,ac,!1,go);if(o===null&&(oc(yo.set(-.5,.5,0),xa,a,ga,r,s),of.set(0,1),o=t.ray.intersectTriangle(sc,ac,yo,!1,go),o===null))return;let l=t.ray.origin.distanceTo(go);l<t.near||l>t.far||e.push({distance:l,point:go.clone(),uv:Hr.getInterpolation(go,sc,yo,ac,Sp,of,bp,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function oc(n,t,e,i,r,s){ya.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(xo.x=s*ya.x-r*ya.y,xo.y=r*ya.x+s*ya.y):xo.copy(ya),n.copy(t),n.x+=xo.x,n.y+=xo.y,n.applyMatrix4(D0)}var Gr=new q,lf=new q,lc=new q,cc=new q,ka=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gr.copy(this.origin).addScaledVector(this.direction,e),Gr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){lf.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),cc.copy(this.origin).sub(lf);let s=t.distanceTo(e)*.5,a=-this.direction.dot(lc),o=cc.dot(this.direction),l=-cc.dot(lc),c=cc.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=s*h,d>=0)if(f>=-p)if(f<=p){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(lf).addScaledVector(lc,f),u}intersectSphere(t,e){if(t.radius<0)return null;Gr.subVectors(t.center,this.origin);let i=Gr.dot(this.direction),r=Gr.dot(Gr)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Gr)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,A=i.z-a.z,b=Math.abs(l),I=Math.abs(c),M=Math.abs(h),x,S,O,L,V,k,F,D,H,X,N,Z;if(b>=I&&b>=M?(O=l,k=d,H=p,Z=m,l>=0?(x=c,S=h,L=f,V=u,F=y,D=g,X=_,N=A):(x=h,S=c,L=u,V=f,F=g,D=y,X=A,N=_)):I>=M?(O=c,k=f,H=y,Z=_,c>=0?(x=h,S=l,L=u,V=d,F=g,D=p,X=A,N=m):(x=l,S=h,L=d,V=u,F=p,D=g,X=m,N=A)):(O=h,k=u,H=g,Z=A,h>=0?(x=l,S=c,L=d,V=f,F=p,D=y,X=m,N=_):(x=c,S=l,L=f,V=d,F=y,D=p,X=_,N=m)),O===0)return null;let Q=x/O,lt=S/O,ct=1/O,Vt=L-Q*k,$t=V-lt*k,ot=F-Q*H,mt=D-lt*H,Mt=X-Q*Z,Pt=N-lt*Z,vt=Mt*mt-Pt*ot,st=Vt*Pt-$t*Mt,Fe=ot*$t-mt*Vt;if(r){if(vt<0||st<0||Fe<0)return null}else if((vt<0||st<0||Fe<0)&&(vt>0||st>0||Fe>0))return null;let he=vt+st+Fe;if(he===0)return null;let _e=ct*(vt*k+st*H+Fe*Z);return(he>0?_e<0:_e>0)?null:this.at(_e/he,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ep=new tn,Ns=new ka,hc=new Yr,Tp=new q,uc=new q,fc=new q,dc=new q,cf=new q,pc=new q,Ap=new q,mc=new q,ue=class extends Mn{constructor(t=new gn,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){pc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(cf.fromBufferAttribute(d,t),a?pc.addScaledVector(cf,h):pc.addScaledVector(cf.sub(e),h))}e.add(pc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),Ns.copy(t.ray).recast(t.near),!(hc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(hc,Tp)===null||Ns.origin.distanceToSquared(Tp)>(t.far-t.near)**2))&&(Ep.copy(s).invert(),Ns.copy(t.ray).applyMatrix4(Ep),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let b=_,I=A;b<I;b+=3){let M=o.getX(b),x=o.getX(b+1),S=o.getX(b+2);r=gc(this,m,t,i,c,h,d,M,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);r=gc(this,a,t,i,c,h,d,_,A,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),A=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let b=_,I=A;b<I;b+=3){let M=b,x=b+1,S=b+2;r=gc(this,m,t,i,c,h,d,M,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let _=g,A=g+1,b=g+2;r=gc(this,a,t,i,c,h,d,_,A,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function px(n,t,e,i,r,s,a,o){let l;if(t.side===Zn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===ys,o),l===null)return null;mc.copy(o),mc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(mc);return c<e.near||c>e.far?null:{distance:c,point:mc.clone(),object:n}}function gc(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,uc),n.getVertexPosition(l,fc),n.getVertexPosition(c,dc);let h=px(n,t,e,i,uc,fc,dc,Ap);if(h){let d=new q;Hr.getBarycoord(Ap,uc,fc,dc,d),r&&(h.uv=Hr.getInterpolatedAttribute(r,o,l,c,d,new bt)),s&&(h.uv1=Hr.getInterpolatedAttribute(s,o,l,c,d,new bt)),a&&(h.normal=Hr.getInterpolatedAttribute(a,o,l,c,d,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};Hr.getNormal(uc,fc,dc,f.normal),h.face=f,h.barycoord=d}return h}var Lo=class extends xi{constructor(t=null,e=1,i=1,r,s,a,o,l,c=ti,h=ti,d,f){super(null,a,o,l,c,h,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends In{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},va=new tn,wp=new tn,xc=[],Rp=new Ei,mx=new tn,vo=new ue,_o=new Yr,Pi=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,va),Rp.copy(t.boundingBox).applyMatrix4(va),this.boundingBox.union(Rp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,va),_o.copy(t.boundingSphere).applyMatrix4(va),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),t.ray.intersectsSphere(_o)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,va),wp.multiplyMatrices(i,va),vo.matrixWorld=wp,vo.raycast(t,xc);for(let a=0,o=xc.length;a<o;a++){let l=xc[a];l.instanceId=s,l.object=this,e.push(l)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(r*this.count),r,this.count,gh,Hi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Us=new Yr,gx=new bt(.5,.5),yc=new q,us=class{constructor(t=new Ki,e=new Ki,i=new Ki,r=new Ki,s=new Ki,a=new Ki){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],y=s[9],g=s[10],m=s[11],_=s[12],A=s[13],b=s[14],I=s[15];if(r[0].setComponents(c-a,u-h,m-p,I-_).normalize(),r[1].setComponents(c+a,u+h,m+p,I+_).normalize(),r[2].setComponents(c+o,u+d,m+y,I+A).normalize(),r[3].setComponents(c-o,u-d,m-y,I-A).normalize(),i)r[4].setComponents(l,f,g,b).normalize(),r[5].setComponents(c-l,u-f,m-g,I-b).normalize();else if(r[4].setComponents(c-l,u-f,m-g,I-b).normalize(),e===Oi)r[5].setComponents(c+l,u+f,m+g,I+b).normalize();else if(e===Aa)r[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=gx.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(yc.x=r.normal.x>0?t.max.x:t.min.x,yc.y=r.normal.y>0?t.max.y:t.min.y,yc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cp=new tn,Gc=class n{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Cp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new us),i[r].setFromProjectionMatrix(Cp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new us),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var La=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ip=new tn,yf=new ka,vc=new Yr,_c=new q,No=class extends Mn{constructor(t=new gn,e=new La){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(r),vc.radius+=s,t.ray.intersectsSphere(vc)===!1)return;Ip.copy(r).invert(),yf.copy(t.ray).applyMatrix4(Ip);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,y=u;p<y;p++){let g=c.getX(p);_c.fromBufferAttribute(d,g),Pp(_c,g,l,r,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,y=u;p<y;p++)_c.fromBufferAttribute(d,p),Pp(_c,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Pp(n,t,e,i,r,s,a){let o=yf.distanceSqToPoint(n);if(o<e){let l=new q;yf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Uo=class extends xi{constructor(t=[],e=Xs,i,r,s,a,o,l,c,h){super(t,e,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zs=class extends xi{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qr=class extends xi{constructor(t,e,i=ji,r,s,a,o=ti,l=ti,c,h=Xr,d=1){if(h!==Xr&&h!==$r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ra(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fo=class extends qr{constructor(t,e=ji,i=Xs,r,s,a=ti,o=ti,l,c=Xr){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zo=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class n extends gn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function p(y,g,m,_,A,b,I,M,x,S,O){let L=b/x,V=I/S,k=b/2,F=I/2,D=M/2,H=x+1,X=S+1,N=0,Z=0,Q=new q;for(let lt=0;lt<X;lt++){let ct=lt*V-F;for(let Vt=0;Vt<H;Vt++){let $t=Vt*L-k;Q[y]=$t*_,Q[g]=ct*A,Q[m]=D,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[g]=0,Q[m]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Vt/x),d.push(1-lt/S),N+=1}}for(let lt=0;lt<S;lt++)for(let ct=0;ct<x;ct++){let Vt=f+ct+H*lt,$t=f+ct+H*(lt+1),ot=f+(ct+1)+H*(lt+1),mt=f+(ct+1)+H*lt;l.push(Vt,$t,mt),l.push($t,ot,mt),Z+=6}o.addGroup(u,Z,O),u+=Z,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vr=class n extends gn{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=i*2+s,y=r+1,g=new q,m=new q;for(let _=0;_<=p;_++){let A=0,b=0,I=0,M=0;if(_<=i){let O=_/i,L=O*Math.PI/2;b=-h-t*Math.cos(L),I=t*Math.sin(L),M=-t*Math.cos(L),A=O*d}else if(_<=i+s){let O=(_-i)/s;b=-h+O*e,I=t,M=0,A=d+O*f}else{let O=(_-i-s)/i,L=O*Math.PI/2;b=h+t*Math.sin(L),I=t*Math.cos(L),M=t*Math.sin(L),A=d+f+O*d}let x=Math.max(0,Math.min(1,A/u)),S=0;_===0?S=.5/r:_===p&&(S=-.5/r);for(let O=0;O<=r;O++){let L=O/r,V=L*Math.PI*2,k=Math.sin(V),F=Math.cos(V);m.x=-I*F,m.y=b,m.z=I*k,o.push(m.x,m.y,m.z),g.set(-I*F,M,I*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+S,x)}if(_>0){let O=(_-1)*y;for(let L=0;L<r;L++){let V=O+L,k=O+L+1,F=_*y+L,D=_*y+L+1;a.push(V,k,F),a.push(k,D,F)}}}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},fs=class n extends gn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new q,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*r;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sn=class n extends gn{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],f=[],u=[],p=0,y=[],g=i/2,m=0;_(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(u,2));function _(){let b=new q,I=new q,M=0,x=(e-t)/i;for(let S=0;S<=s;S++){let O=[],L=S/s,V=L*(e-t)+t;for(let k=0;k<=r;k++){let F=k/r,D=F*l+o,H=Math.sin(D),X=Math.cos(D);I.x=V*H,I.y=-L*i+g,I.z=V*X,d.push(I.x,I.y,I.z),b.set(H,x,X).normalize(),f.push(b.x,b.y,b.z),u.push(F,1-L),O.push(p++)}y.push(O)}for(let S=0;S<r;S++)for(let O=0;O<s;O++){let L=y[O][S],V=y[O+1][S],k=y[O+1][S+1],F=y[O][S+1];(t>0||O!==0)&&(h.push(L,V,F),M+=3),(e>0||O!==s-1)&&(h.push(V,k,F),M+=3)}c.addGroup(m,M,0),m+=M}function A(b){let I=p,M=new bt,x=new q,S=0,O=b===!0?t:e,L=b===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,g*L,0),f.push(0,L,0),u.push(.5,.5),p++;let V=p;for(let k=0;k<=r;k++){let D=k/r*l+o,H=Math.cos(D),X=Math.sin(D);x.x=O*X,x.y=g*L,x.z=O*H,d.push(x.x,x.y,x.z),f.push(0,L,0),M.x=H*.5+.5,M.y=X*.5*L+.5,u.push(M.x,M.y),p++}for(let k=0;k<r;k++){let F=I+k,D=V+k;b===!0?h.push(D,D+1,F):h.push(D+1,D,F),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dn=class n extends Sn{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oo=class n extends gn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(s.slice(),3)),this.setAttribute("uv",new ke(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new q,b=new q,I=new q;for(let M=0;M<e.length;M+=3)u(e[M+0],A),u(e[M+1],b),u(e[M+2],I),l(A,b,I,_)}function l(_,A,b,I){let M=I+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let O=_.clone().lerp(b,S/M),L=A.clone().lerp(b,S/M),V=M-S;for(let k=0;k<=V;k++)k===0&&S===M?x[S][k]=O:x[S][k]=O.clone().lerp(L,k/V)}for(let S=0;S<M;S++)for(let O=0;O<2*(M-S)-1;O++){let L=Math.floor(O/2);O%2===0?(f(x[S][L+1]),f(x[S+1][L]),f(x[S][L])):(f(x[S][L+1]),f(x[S+1][L+1]),f(x[S+1][L]))}}function c(_){let A=new q;for(let b=0;b<s.length;b+=3)A.x=s[b+0],A.y=s[b+1],A.z=s[b+2],A.normalize().multiplyScalar(_),s[b+0]=A.x,s[b+1]=A.y,s[b+2]=A.z}function h(){let _=new q;for(let A=0;A<s.length;A+=3){_.x=s[A+0],_.y=s[A+1],_.z=s[A+2];let b=g(_)/2/Math.PI+.5,I=m(_)/Math.PI+.5;a.push(b,1-I)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let A=a[_+0],b=a[_+2],I=a[_+4],M=Math.max(A,b,I),x=Math.min(A,b,I);M>.9&&x<.1&&(A<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),I<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function u(_,A){let b=_*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function p(){let _=new q,A=new q,b=new q,I=new q,M=new bt,x=new bt,S=new bt;for(let O=0,L=0;O<s.length;O+=9,L+=6){_.set(s[O+0],s[O+1],s[O+2]),A.set(s[O+3],s[O+4],s[O+5]),b.set(s[O+6],s[O+7],s[O+8]),M.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),S.set(a[L+4],a[L+5]),I.copy(_).add(A).add(b).divideScalar(3);let V=g(I);y(M,L+0,_,V),y(x,L+2,A,V),y(S,L+4,b,V)}}function y(_,A,b,I){I<0&&_.x===1&&(a[A]=_.x-1),b.x===0&&b.z===0&&(a[A]=I/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},$i=class n extends Oo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,u=(a-h)/f;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new bt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new q,r=[],s=[],a=[],o=new q,l=new tn;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new q)}s[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Xe(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Xe(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Na=class extends ki{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hc=class extends Na{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jf(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,r(a,o,f,u)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var kp=new q,Dp=new q,hf=new jf,uf=new jf,ff=new jf,Vc=class extends ki{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new q){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Dp.subVectors(r[0],r[1]).add(r[0]),c=Dp);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(kp.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=kp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),hf.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,y,g),uf.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,y,g),ff.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(hf.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),uf.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ff.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(hf.calc(l),uf.calc(l),ff.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new q().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lp(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function xx(n,t){let e=1-n;return e*e*t}function yx(n,t){return 2*(1-n)*n*t}function vx(n,t){return n*n*t}function bo(n,t,e,i){return xx(n,t)+yx(n,e)+vx(n,i)}function _x(n,t){let e=1-n;return e*e*e*t}function Mx(n,t){let e=1-n;return 3*e*e*n*t}function Sx(n,t){return 3*(1-n)*n*n*t}function bx(n,t){return n*n*n*t}function Eo(n,t,e,i,r){return _x(n,t)+Mx(n,e)+Sx(n,i)+bx(n,r)}var Bo=class extends ki{constructor(t=new bt,e=new bt,i=new bt,r=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new bt){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Eo(t,r.x,s.x,a.x,o.x),Eo(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wc=class extends ki{constructor(t=new q,e=new q,i=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new q){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Eo(t,r.x,s.x,a.x,o.x),Eo(t,r.y,s.y,a.y,o.y),Eo(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends ki{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends ki{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ki{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(bo(t,r.x,s.x,a.x),bo(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends ki{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(bo(t,r.x,s.x,a.x),bo(t,r.y,s.y,a.y),bo(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(Lp(o,l.x,c.x,h.x,d.x),Lp(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new bt().fromArray(r))}return this}},vf=Object.freeze({__proto__:null,ArcCurve:Hc,CatmullRomCurve3:Vc,CubicBezierCurve:Bo,CubicBezierCurve3:Wc,EllipseCurve:Na,LineCurve:Go,LineCurve3:Xc,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:Yc,SplineCurve:Vo}),qc=class extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new vf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Wo=class extends qc{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Go(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Ho(this.currentPoint.clone(),new bt(t,e),new bt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){let o=new Bo(this.currentPoint.clone(),new bt(t,e),new bt(i,r),new bt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){let c=new Na(t,e,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zr=class extends Wo{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Wo().fromJSON(r))}return this}};function Ex(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=L0(n,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Cx(n,t,s,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<r;f+=e){let u=n[f],p=n[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Xo(s,a,e,o,l,c,0),a}function L0(n,t,e,i,r){let s;if(r===Bx(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=Np(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=Np(a/i|0,n[a],n[a+1],s);return s&&Ua(s,s.next)&&(qo(s),s=s.next),s}function Os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ua(e,e.next)||Rn(e.prev,e,e.next)===0)){if(qo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xo(n,t,e,i,r,s,a){if(!n)return;!a&&s&&Lx(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Ax(n,i,r,s):Tx(n)){t.push(l.i,n.i,c.i),qo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=wx(Os(n),t),Xo(n,t,e,i,r,s,2)):a===2&&Rx(n,t,e,i,r,s):Xo(Os(n),t,e,i,r,s,1);break}}}function Tx(n){let t=n.prev,e=n,i=n.next;if(Rn(t,e,i)>=0)return!1;let r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),u=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Mo(r,o,s,l,a,c,p.x,p.y)&&Rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ax(n,t,e,i){let r=n.prev,s=n,a=n.next;if(Rn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),y=Math.max(o,l,c),g=Math.max(h,d,f),m=_f(u,p,t,e,i),_=_f(y,g,t,e,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=m&&b&&b.z<=_;){if(A.x>=u&&A.x<=y&&A.y>=p&&A.y<=g&&A!==r&&A!==a&&Mo(o,h,l,d,c,f,A.x,A.y)&&Rn(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=u&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Mo(o,h,l,d,c,f,b.x,b.y)&&Rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=m;){if(A.x>=u&&A.x<=y&&A.y>=p&&A.y<=g&&A!==r&&A!==a&&Mo(o,h,l,d,c,f,A.x,A.y)&&Rn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=_;){if(b.x>=u&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Mo(o,h,l,d,c,f,b.x,b.y)&&Rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wx(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Ua(i,r)&&U0(i,e,e.next,r)&&Yo(i,r)&&Yo(r,i)&&(t.push(i.i,e.i,r.i),qo(e),qo(e.next),e=n=r),e=e.next}while(e!==n);return Os(e)}function Rx(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fx(a,o)){let l=F0(a,o);a=Os(a,a.next),l=Os(l,l.next),Xo(a,t,e,i,r,s,0),Xo(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Cx(n,t,e,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=L0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Ux(c))}r.sort(Ix);for(let s=0;s<r.length;s++)e=Px(r[s],e);return e}function Ix(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Px(n,t){let e=kx(n,t);if(!e)return t;let i=F0(e,n);return Os(i,i.next),Os(e,e.next)}function kx(n,t){let e=t,i=n.x,r=n.y,s=-1/0,a;if(Ua(n,e))return e;do{if(Ua(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&N0(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let d=Math.abs(r-e.y)/(i-e.x);Yo(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Dx(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Dx(n,t){return Rn(n.prev,n,t.prev)<0&&Rn(t.next,n,n.next)<0}function Lx(n,t,e,i){let r=n;do r.z===0&&(r.z=_f(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Nx(r)}function Nx(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,e*=2}while(t>1);return n}function _f(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ux(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function N0(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function Mo(n,t,e,i,r,s,a,o){return!(n===a&&t===o)&&N0(n,t,e,i,r,s,a,o)}function Fx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!zx(n,t)&&(Yo(n,t)&&Yo(t,n)&&Ox(n,t)&&(Rn(n.prev,n,t.prev)||Rn(n,t.prev,t))||Ua(n,t)&&Rn(n.prev,n,n.next)>0&&Rn(t.prev,t,t.next)>0)}function Rn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ua(n,t){return n.x===t.x&&n.y===t.y}function U0(n,t,e,i){let r=Sc(Rn(n,t,e)),s=Sc(Rn(n,t,i)),a=Sc(Rn(e,i,n)),o=Sc(Rn(e,i,t));return!!(r!==s&&a!==o||r===0&&Mc(n,e,t)||s===0&&Mc(n,i,t)||a===0&&Mc(e,n,i)||o===0&&Mc(e,t,i))}function Mc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Sc(n){return n>0?1:n<0?-1:0}function zx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&U0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Yo(n,t){return Rn(n.prev,n,n.next)<0?Rn(n,t,n.next)>=0&&Rn(n,n.prev,t)>=0:Rn(n,t,n.prev)<0||Rn(n,n.next,t)<0}function Ox(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function F0(n,t){let e=Mf(n.i,n.x,n.y),i=Mf(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Np(n,t,e,i){let r=Mf(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bx(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Sf=class{static triangulate(t,e,i=2){return Ex(t,e,i)}},Vr=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Up(t),Fp(i,t);let a=t.length;e.forEach(Up);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Fp(i,e[l]);let o=Sf.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Up(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Fp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Bs=class n extends gn{constructor(t=new Zr([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ke(r,3)),this.setAttribute("uv",new ke(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Gx,A,b=!1,I,M,x,S;if(m){A=m.getSpacedPoints(h),b=!0,f=!1;let gt=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,gt),M=new q,x=new q,S=new q}f||(g=0,u=0,p=0,y=0);let O=o.extractPoints(c),L=O.shape,V=O.holes;if(!Vr.isClockWise(L)){L=L.reverse();for(let gt=0,wt=V.length;gt<wt;gt++){let Tt=V[gt];Vr.isClockWise(Tt)&&(V[gt]=Tt.reverse())}}function F(gt){let Tt=10000000000000001e-36,Xt=gt[0];for(let Nt=1;Nt<=gt.length;Nt++){let fe=Nt%gt.length,jt=gt[fe],de=jt.x-Xt.x,ae=jt.y-Xt.y,ie=de*de+ae*ae,Y=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(Xt.x),Math.abs(Xt.y)),Ft=Tt*Y*Y;if(ie<=Ft){gt.splice(fe,1),Nt--;continue}Xt=jt}}F(L),V.forEach(F);let D=V.length,H=L;for(let gt=0;gt<D;gt++){let wt=V[gt];L=L.concat(wt)}function X(gt,wt,Tt){return wt||Me("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(wt,Tt)}let N=L.length;function Z(gt,wt,Tt){let Xt,Nt,fe,jt=gt.x-wt.x,de=gt.y-wt.y,ae=Tt.x-gt.x,ie=Tt.y-gt.y,Y=jt*jt+de*de,Ft=jt*ie-de*ae;if(Math.abs(Ft)>Number.EPSILON){let Yt=Math.sqrt(Y),Te=Math.sqrt(ae*ae+ie*ie),Ct=wt.x-de/Yt,Je=wt.y+jt/Yt,re=Tt.x-ie/Te,ye=Tt.y+ae/Te,U=((re-Ct)*ie-(ye-Je)*ae)/(jt*ie-de*ae);Xt=Ct+jt*U-gt.x,Nt=Je+de*U-gt.y;let w=Xt*Xt+Nt*Nt;if(w<=2)return new bt(Xt,Nt);fe=Math.sqrt(w/2)}else{let Yt=!1;jt>Number.EPSILON?ae>Number.EPSILON&&(Yt=!0):jt<-Number.EPSILON?ae<-Number.EPSILON&&(Yt=!0):Math.sign(de)===Math.sign(ie)&&(Yt=!0),Yt?(Xt=-de,Nt=jt,fe=Math.sqrt(Y)):(Xt=jt,Nt=de,fe=Math.sqrt(Y/2))}return new bt(Xt/fe,Nt/fe)}let Q=[];for(let gt=0,wt=H.length,Tt=wt-1,Xt=gt+1;gt<wt;gt++,Tt++,Xt++)Tt===wt&&(Tt=0),Xt===wt&&(Xt=0),Q[gt]=Z(H[gt],H[Tt],H[Xt]);let lt=[],ct,Vt=Q.concat();for(let gt=0,wt=D;gt<wt;gt++){let Tt=V[gt];ct=[];for(let Xt=0,Nt=Tt.length,fe=Nt-1,jt=Xt+1;Xt<Nt;Xt++,fe++,jt++)fe===Nt&&(fe=0),jt===Nt&&(jt=0),ct[Xt]=Z(Tt[Xt],Tt[fe],Tt[jt]);lt.push(ct),Vt=Vt.concat(ct)}let $t;if(g===0)$t=Vr.triangulateShape(H,V);else{let gt=[],wt=[];for(let Tt=0;Tt<g;Tt++){let Xt=Tt/g,Nt=u*Math.cos(Xt*Math.PI/2),fe=p*Math.sin(Xt*Math.PI/2)+y;for(let jt=0,de=H.length;jt<de;jt++){let ae=X(H[jt],Q[jt],fe);st(ae.x,ae.y,-Nt),Xt===0&&gt.push(ae)}for(let jt=0,de=D;jt<de;jt++){let ae=V[jt];ct=lt[jt];let ie=[];for(let Y=0,Ft=ae.length;Y<Ft;Y++){let Yt=X(ae[Y],ct[Y],fe);st(Yt.x,Yt.y,-Nt),Xt===0&&ie.push(Yt)}Xt===0&&wt.push(ie)}}$t=Vr.triangulateShape(gt,wt)}let ot=$t.length,mt=p+y;for(let gt=0;gt<N;gt++){let wt=f?X(L[gt],Vt[gt],mt):L[gt];b?(x.copy(I.normals[0]).multiplyScalar(wt.x),M.copy(I.binormals[0]).multiplyScalar(wt.y),S.copy(A[0]).add(x).add(M),st(S.x,S.y,S.z)):st(wt.x,wt.y,0)}for(let gt=1;gt<=h;gt++)for(let wt=0;wt<N;wt++){let Tt=f?X(L[wt],Vt[wt],mt):L[wt];b?(x.copy(I.normals[gt]).multiplyScalar(Tt.x),M.copy(I.binormals[gt]).multiplyScalar(Tt.y),S.copy(A[gt]).add(x).add(M),st(S.x,S.y,S.z)):st(Tt.x,Tt.y,d/h*gt)}for(let gt=g-1;gt>=0;gt--){let wt=gt/g,Tt=u*Math.cos(wt*Math.PI/2),Xt=p*Math.sin(wt*Math.PI/2)+y;for(let Nt=0,fe=H.length;Nt<fe;Nt++){let jt=X(H[Nt],Q[Nt],Xt);st(jt.x,jt.y,d+Tt)}for(let Nt=0,fe=V.length;Nt<fe;Nt++){let jt=V[Nt];ct=lt[Nt];for(let de=0,ae=jt.length;de<ae;de++){let ie=X(jt[de],ct[de],Xt);b?st(ie.x,ie.y+A[h-1].y,A[h-1].x+Tt):st(ie.x,ie.y,d+Tt)}}}Mt(),Pt();function Mt(){let gt=r.length/3;if(f){let wt=0,Tt=N*wt;for(let Xt=0;Xt<ot;Xt++){let Nt=$t[Xt];Fe(Nt[2]+Tt,Nt[1]+Tt,Nt[0]+Tt)}wt=h+g*2,Tt=N*wt;for(let Xt=0;Xt<ot;Xt++){let Nt=$t[Xt];Fe(Nt[0]+Tt,Nt[1]+Tt,Nt[2]+Tt)}}else{for(let wt=0;wt<ot;wt++){let Tt=$t[wt];Fe(Tt[2],Tt[1],Tt[0])}for(let wt=0;wt<ot;wt++){let Tt=$t[wt];Fe(Tt[0]+N*h,Tt[1]+N*h,Tt[2]+N*h)}}i.addGroup(gt,r.length/3-gt,0)}function Pt(){let gt=r.length/3,wt=0;vt(H,wt),wt+=H.length;for(let Tt=0,Xt=V.length;Tt<Xt;Tt++){let Nt=V[Tt];vt(Nt,wt),wt+=Nt.length}i.addGroup(gt,r.length/3-gt,1)}function vt(gt,wt){let Tt=gt.length;for(;--Tt>=0;){let Xt=Tt,Nt=Tt-1;Nt<0&&(Nt=gt.length-1);for(let fe=0,jt=h+g*2;fe<jt;fe++){let de=N*fe,ae=N*(fe+1),ie=wt+Xt+de,Y=wt+Nt+de,Ft=wt+Nt+ae,Yt=wt+Xt+ae;he(ie,Y,Ft,Yt)}}}function st(gt,wt,Tt){l.push(gt),l.push(wt),l.push(Tt)}function Fe(gt,wt,Tt){_e(gt),_e(wt),_e(Tt);let Xt=r.length/3,Nt=_.generateTopUV(i,r,Xt-3,Xt-2,Xt-1);be(Nt[0]),be(Nt[1]),be(Nt[2])}function he(gt,wt,Tt,Xt){_e(gt),_e(wt),_e(Xt),_e(wt),_e(Tt),_e(Xt);let Nt=r.length/3,fe=_.generateSideWallUV(i,r,Nt-6,Nt-3,Nt-2,Nt-1);be(fe[0]),be(fe[1]),be(fe[3]),be(fe[1]),be(fe[2]),be(fe[3])}function _e(gt){r.push(l[gt*3+0]),r.push(l[gt*3+1]),r.push(l[gt*3+2])}function be(gt){s.push(gt.x),s.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Hx(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new vf[r.type]().fromJSON(r)),new n(i,t.options)}},Gx={generateTopUV:function(n,t,e,i,r){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new bt(s,a),new bt(o,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[r*3],u=t[r*3+1],p=t[r*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-d),new bt(f,1-p),new bt(y,1-m)]:[new bt(o,1-l),new bt(h,1-d),new bt(u,1-p),new bt(g,1-m)]}};function Hx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zo=class n extends Oo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Gs=class n extends gn{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Xe(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new q,f=new bt,u=new q,p=new q,y=new q,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(p)}for(let _=0;_<=e;_++){let A=i+_*h*r,b=Math.sin(A),I=Math.cos(A);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*b,d.y=t[M].y,d.z=t[M].x*I,a.push(d.x,d.y,d.z),f.x=_/e,f.y=M/(t.length-1),o.push(f.x,f.y);let x=l[3*M+0]*b,S=l[3*M+1],O=l[3*M+0]*I;c.push(x,S,O)}}for(let _=0;_<e;_++)for(let A=0;A<t.length-1;A++){let b=A+_*t.length,I=b,M=b+t.length,x=b+t.length+1,S=b+1;s.push(I,M,S),s.push(x,S,M)}this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(o,2)),this.setAttribute("normal",new ke(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var kn=class n extends gn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let A=0;A<c;A++){let b=A*d-s;p.push(b,-_,0),y.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let A=_+c*m,b=_+c*(m+1),I=_+1+c*(m+1),M=_+1+c*m;u.push(A,b,M),u.push(b,I,M)}this.setIndex(u),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Kr=class n extends gn{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/r,u=new q,p=new bt;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){let m=s+g/i*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let y=0;y<r;y++){let g=y*(i+1);for(let m=0;m<i;m++){let _=m+g,A=_,b=_+i+1,I=_+i+2,M=_+1;o.push(A,b,M),o.push(b,I,M)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var bn=class n extends gn{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new q,f=new q,u=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let _=[],A=m/i,b=a+A*o,I=t*Math.cos(b),M=Math.sqrt(t*t-I*I),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let O=S/e,L=r+O*s;d.x=-M*Math.cos(L),d.y=I,d.z=M*Math.sin(L),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(O+x,1-A),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let A=h[m][_+1],b=h[m][_],I=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&u.push(A,b,M),(m!==i-1||l<Math.PI)&&u.push(b,I,M)}this.setIndex(u),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class n extends gn{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=new q,u=new q,p=new q;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=r;m++){let _=m/r*s;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(m/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){let m=(r+1)*y+g-1,_=(r+1)*(y-1)+g-1,A=(r+1)*(y-1)+g,b=(r+1)*y+g;l.push(m,_,b),l.push(_,A,b)}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(zp(r))r.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(zp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function ui(n){let t={};for(let e=0;e<n.length;e++){let i=qs(n[e]);for(let r in i)t[r]=i[r]}return t}function zp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var z0={clone:qs,merge:ui},Wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_r=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wx,this.fragmentShader=Xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Vx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(r.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new En().fromArray(r.value);break;case"m3":this.uniforms[i].value=new we().fromArray(r.value);break;case"m4":this.uniforms[i].value=new tn().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zc=class extends _r{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gi=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vi=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=ch,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kc=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _a(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function bc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ds=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$c=class extends ds{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mf,endingEnd:mf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gf:s=t,o=2*e-i;break;case xf:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gf:a=t,l=2*i-e;break;case xf:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,A=(-1-u)*g+(1.5+u)*y+.5*p,b=u*g-u*y;for(let I=0;I!==o;++I)s[I]=m*a[h+I]+_*a[c+I]+A*a[l+I]+b*a[d+I];return s}},jc=class extends ds{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(r-e),d=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*h;return s}},Qc=class extends ds{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},th=class extends ds{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(r-e),y=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*y+a[l+g]*p;return s}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=u*f+p*2,_=d[m],A=d[m+1],b=t*f+p*2,I=h[b],M=h[b+1],x=qx(i,e,_,I,r);s[p]=O0(x,y,A,M,g)}return s}};function O0(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function Yx(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function qx(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=O0(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Yx(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Di=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_a(e,this.TimeBufferType),this.values=_a(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_a(t.times,Array),values:_a(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),bc(t.settings)&&(i.settings={inTangents:_a(t.settings.inTangents,Array),outTangents:_a(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new th(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case Ac:e=this.InterpolantFactoryMethodSmooth;break;case pf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return pf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;bc(this.settings)&&(Op(this.settings.inTangents,t),Op(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;bc(this.settings)&&(Bp(this.settings.inTangents,t),Bp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Jg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ac,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,bc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Op(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Bp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Uc;var ps=class extends Di{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=To;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Di{constructor(t,e,i,r){super(t,e,i,r)}};eh.prototype.ValueTypeName="color";var nh=class extends Di{constructor(t,e,i,r){super(t,e,i,r)}};nh.prototype.ValueTypeName="number";var ih=class extends ds{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bi.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ko=class extends Di{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Di{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=To;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Di{constructor(t,e,i,r){super(t,e,i,r)}};rh.prototype.ValueTypeName="vector";var sh=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},B0=new sh,ah=class{constructor(t){this.manager=t!==void 0?t:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gs=class extends Fa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},df=new tn,Gp=new q,Hp=new q,Jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gp),Hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){df.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(df,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Aa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(df)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ec=new q,Tc=new Bi,pr=new q,$o=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ec,Tc,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,pr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ec,Tc,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,pr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new q,Vp=new bt,Wp=new bt,Un=class extends $o{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(Gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,Vp,Wp),e.subVectors(Wp,Vp)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gu*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bf=class extends Jo{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},jo=class extends Fa{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qo=class extends $o{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ef=class extends Jo{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Ef}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ma=-90,Sa=1,za=class extends Mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(Ma,Sa,t,e);r.layers=this.layers,this.add(r);let s=new Un(Ma,Sa,t,e);s.layers=this.layers,this.add(s);let a=new Un(Ma,Sa,t,e);a.layers=this.layers,this.add(a);let o=new Un(Ma,Sa,t,e);o.layers=this.layers,this.add(o);let l=new Un(Ma,Sa,t,e);l.layers=this.layers,this.add(l);let c=new Un(Ma,Sa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},oh=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var td="\\[\\]\\.:\\/",Zx=new RegExp("["+td+"]","g"),ed="[^"+td+"]",Kx="[^"+td.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",ed),$x=/(WCOD+)?/.source.replace("WCOD",Kx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),Qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),ty=new RegExp("^"+Jx+$x+jx+Qx+"$"),ey=["material","materials","bones","map"],Tf=class{constructor(t,e,i){let r=i||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_n=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zx,"")}static parseTrackName(t){let e=ty.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ey.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Tf;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new Float32Array(1);var Xp=new tn,tl=class{constructor(t,e,i=0,r=1/0){this.ray=new ka(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xp),this}intersectObject(t,e=!0,i=[]){return Af(t,this,i,e),i.sort(Yp),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Af(t[r],this,i,e);return i.sort(Yp),i}};function Yp(n,t){return n.distance-t.distance}function Af(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Af(s[a],t,e,!0)}}var od=class od{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};od.prototype.isMatrix2=!0;var wf=od;function nd(n,t,e,i){let r=ny(i);switch(e){case Xf:return n*t;case gh:return n*t/r.components*r.byteLength;case xh:return n*t/r.components*r.byteLength;case vs:return n*t*2/r.components*r.byteLength;case yh:return n*t*2/r.components*r.byteLength;case Yf:return n*t*3/r.components*r.byteLength;case tr:return n*t*4/r.components*r.byteLength;case vh:return n*t*4/r.components*r.byteLength;case il:case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sl:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mh:case bh:return Math.max(n,16)*Math.max(t,8)/4;case _h:case Sh:return Math.max(n,8)*Math.max(t,8)/2;case Eh:case Th:case wh:case Rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ah:case ol:case Ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wh:case Xh:case Yh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qh:case Zh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ll:case Kh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ny(n){switch(n){case Ti:case Gf:return{byteLength:1,components:1};case Ha:case Hf:case Qi:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case ji:case dh:case Hi:return{byteLength:4,components:1};case Vf:case Wf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lm(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function ly(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],y=d[u];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let y=d[u];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var cy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hy=`#ifdef USE_ALPHAHASH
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
#endif`,uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,my=`#ifdef USE_AOMAP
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
#endif`,gy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xy=`#ifdef USE_BATCHING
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
#endif`,yy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_y=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,My=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sy=`#ifdef USE_IRIDESCENCE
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
#endif`,by=`#ifdef USE_BUMPMAP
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
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ky=`#define PI 3.141592653589793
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
} // validated`,Dy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,By=`#ifdef USE_ENVMAP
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
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ky=`#ifdef USE_GRADIENTMAP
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
}`,Jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,ov=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,P_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,N_=`#define TOON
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
}`,U_=`uniform float size;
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
}`,F_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:cy,alphahash_pars_fragment:hy,alphamap_fragment:uy,alphamap_pars_fragment:fy,alphatest_fragment:dy,alphatest_pars_fragment:py,aomap_fragment:my,aomap_pars_fragment:gy,batching_pars_vertex:xy,batching_vertex:yy,begin_vertex:vy,beginnormal_vertex:_y,bsdfs:My,iridescence_fragment:Sy,bumpmap_pars_fragment:by,clipping_planes_fragment:Ey,clipping_planes_pars_fragment:Ty,clipping_planes_pars_vertex:Ay,clipping_planes_vertex:wy,color_fragment:Ry,color_pars_fragment:Cy,color_pars_vertex:Iy,color_vertex:Py,common:ky,defaultnormal_vertex:Dy,displacementmap_pars_vertex:Ly,displacementmap_vertex:Ny,emissivemap_fragment:Uy,emissivemap_pars_fragment:Fy,colorspace_fragment:zy,colorspace_pars_fragment:Oy,envmap_fragment:By,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Hy,envmap_pars_vertex:Vy,envmap_physical_pars_fragment:tv,envmap_vertex:Wy,fog_vertex:Xy,fog_pars_vertex:Yy,fog_fragment:qy,fog_pars_fragment:Zy,gradientmap_pars_fragment:Ky,lightmap_pars_fragment:Jy,lights_lambert_fragment:$y,lights_lambert_pars_fragment:jy,lights_pars_begin:Qy,lights_toon_fragment:ev,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:rv,lights_physical_fragment:sv,lights_physical_pars_fragment:av,lights_fragment_begin:ov,lights_fragment_maps:lv,lights_fragment_end:cv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:xv,map_particle_pars_fragment:yv,metalnessmap_fragment:vv,metalnessmap_pars_fragment:_v,morphinstance_vertex:Mv,morphcolor_vertex:Sv,morphnormal_vertex:bv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:wv,normal_pars_fragment:Rv,normal_pars_vertex:Cv,normal_vertex:Iv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:kv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Nv,opaque_fragment:Uv,packing:Fv,premultiplied_alpha_fragment:zv,project_vertex:Ov,dithering_fragment:Bv,dithering_pars_fragment:Gv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:Xv,shadowmap_vertex:Yv,shadowmask_pars_fragment:qv,skinbase_vertex:Zv,skinning_pars_vertex:Kv,skinning_vertex:Jv,skinnormal_vertex:$v,specularmap_fragment:jv,specularmap_pars_fragment:Qv,tonemapping_fragment:t_,tonemapping_pars_fragment:e_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:r_,uv_pars_vertex:s_,uv_vertex:a_,worldpos_vertex:o_,background_vert:l_,background_frag:c_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:f_,cube_frag:d_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:x_,equirect_vert:y_,equirect_frag:v_,linedashed_vert:__,linedashed_frag:M_,meshbasic_vert:S_,meshbasic_frag:b_,meshlambert_vert:E_,meshlambert_frag:T_,meshmatcap_vert:A_,meshmatcap_frag:w_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:I_,meshphong_frag:P_,meshphysical_vert:k_,meshphysical_frag:D_,meshtoon_vert:L_,meshtoon_frag:N_,points_vert:U_,points_frag:F_,shadow_vert:z_,shadow_frag:O_,sprite_vert:B_,sprite_frag:G_},Zt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},br={basic:{uniforms:ui([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:ui([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:ui([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:ui([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:ui([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:ui([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:ui([Zt.points,Zt.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:ui([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:ui([Zt.common,Zt.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:ui([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:ui([Zt.sprite,Zt.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:ui([Zt.common,Zt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:ui([Zt.lights,Zt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};br.physical={uniforms:ui([br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var $h={r:0,b:0,g:0},H_=new tn,cm=new we;cm.set(-1,0,0,0,1,0,0,0,1);function V_(n,t,e,i,r,s){let a=new ne(0),o=r===!0?0:1,l,c,h=null,d=0,f=null;function u(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let b=_.backgroundBlurriness>0;A=t.get(A,b)}return A}function p(_){let A=!1,b=u(_);b===null?g(a,o):b&&b.isColor&&(g(b,1),A=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,A){let b=u(A);b&&b.isCubeTexture?(c===void 0&&(c=new ue(new qn(1,1,1),new _r({name:"BackgroundCubeMaterial",uniforms:qs(br.backgroundCube.uniforms),vertexShader:br.backgroundCube.vertexShader,fragmentShader:br.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cm),c.material.toneMapped=qe.getTransfer(b.colorSpace)!==ln,(h!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ue(new kn(2,2),new _r({name:"BackgroundMaterial",uniforms:qs(br.background.uniforms),vertexShader:br.background.vertexShader,fragmentShader:br.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=qe.getTransfer(b.colorSpace)!==ln,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,A){_.getRGB($h,Qf(n)),e.buffers.color.setClear($h.r,$h.g,$h.b,A,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,A=1){a.set(_),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:y,dispose:m}}function W_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(V,k,F,D,H){let X=!1,N=d(V,D,F,k);s!==N&&(s=N,c(s.object)),X=u(V,D,F,H),X&&p(V,D,F,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(V,k,F,D),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(V){return n.bindVertexArray(V)}function h(V){return n.deleteVertexArray(V)}function d(V,k,F,D){let H=D.wireframe===!0,X=i[k.id];X===void 0&&(X={},i[k.id]=X);let N=V.isInstancedMesh===!0?V.id:0,Z=X[N];Z===void 0&&(Z={},X[N]=Z);let Q=Z[F.id];Q===void 0&&(Q={},Z[F.id]=Q);let lt=Q[H];return lt===void 0&&(lt=f(l()),Q[H]=lt),lt}function f(V){let k=[],F=[],D=[];for(let H=0;H<e;H++)k[H]=0,F[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:D,object:V,attributes:{},index:null}}function u(V,k,F,D){let H=s.attributes,X=k.attributes,N=0,Z=F.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let ct=H[Q],Vt=X[Q];if(Vt===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(Vt=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(Vt=V.instanceColor)),ct===void 0||ct.attribute!==Vt||Vt&&ct.data!==Vt.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function p(V,k,F,D){let H={},X=k.attributes,N=0,Z=F.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let ct=X[Q];ct===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(ct=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(ct=V.instanceColor));let Vt={};Vt.attribute=ct,ct&&ct.data&&(Vt.data=ct.data),H[Q]=Vt,N++}s.attributes=H,s.attributesNum=N,s.index=D}function y(){let V=s.newAttributes;for(let k=0,F=V.length;k<F;k++)V[k]=0}function g(V){m(V,0)}function m(V,k){let F=s.newAttributes,D=s.enabledAttributes,H=s.attributeDivisors;F[V]=1,D[V]===0&&(n.enableVertexAttribArray(V),D[V]=1),H[V]!==k&&(n.vertexAttribDivisor(V,k),H[V]=k)}function _(){let V=s.newAttributes,k=s.enabledAttributes;for(let F=0,D=k.length;F<D;F++)k[F]!==V[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function A(V,k,F,D,H,X,N){N===!0?n.vertexAttribIPointer(V,k,F,H,X):n.vertexAttribPointer(V,k,F,D,H,X)}function b(V,k,F,D){y();let H=D.attributes,X=F.getAttributes(),N=k.defaultAttributeValues;for(let Z in X){let Q=X[Z];if(Q.location>=0){let lt=H[Z];if(lt===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(lt=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(lt=V.instanceColor)),lt!==void 0){let ct=lt.normalized,Vt=lt.itemSize,$t=t.get(lt);if($t===void 0)continue;let ot=$t.buffer,mt=$t.type,Mt=$t.bytesPerElement,Pt=mt===n.INT||mt===n.UNSIGNED_INT||lt.gpuType===dh;if(lt.isInterleavedBufferAttribute){let vt=lt.data,st=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Fe=lt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let he=0;he<Q.locationSize;he++)m(Q.location+he,vt.meshPerAttribute);V.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let he=0;he<Q.locationSize;he++)g(Q.location+he);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let he=0;he<Q.locationSize;he++)A(Q.location+he,Vt/Q.locationSize,mt,ct,st*Mt,(Fe+Vt/Q.locationSize*he)*Mt,Pt)}else{if(lt.isInstancedBufferAttribute){for(let vt=0;vt<Q.locationSize;vt++)m(Q.location+vt,lt.meshPerAttribute);V.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let vt=0;vt<Q.locationSize;vt++)g(Q.location+vt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let vt=0;vt<Q.locationSize;vt++)A(Q.location+vt,Vt/Q.locationSize,mt,ct,Vt*Mt,Vt/Q.locationSize*vt*Mt,Pt)}}else if(N!==void 0){let ct=N[Z];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(Q.location,ct);break;case 3:n.vertexAttrib3fv(Q.location,ct);break;case 4:n.vertexAttrib4fv(Q.location,ct);break;default:n.vertexAttrib1fv(Q.location,ct)}}}}_()}function I(){O();for(let V in i){let k=i[V];for(let F in k){let D=k[F];for(let H in D){let X=D[H];for(let N in X)h(X[N].object),delete X[N];delete D[H]}}delete i[V]}}function M(V){if(i[V.id]===void 0)return;let k=i[V.id];for(let F in k){let D=k[F];for(let H in D){let X=D[H];for(let N in X)h(X[N].object),delete X[N];delete D[H]}}delete i[V.id]}function x(V){for(let k in i){let F=i[k];for(let D in F){let H=F[D];if(H[V.id]===void 0)continue;let X=H[V.id];for(let N in X)h(X[N].object),delete X[N];delete H[V.id]}}}function S(V){for(let k in i){let F=i[k],D=V.isInstancedMesh===!0?V.id:0,H=F[D];if(H!==void 0){for(let X in H){let N=H[X];for(let Z in N)h(N[Z].object),delete N[Z];delete H[X]}delete F[D],Object.keys(F).length===0&&delete i[k]}}}function O(){L(),a=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function X_(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Y_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==tr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ti&&x!==Hi&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:b,maxSamples:I,samples:M}}function q_(n){let t=this,e=null,i=0,r=!1,s=!1,a=new Ki,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||r;return r=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let _=s?0:i,A=_*4,b=m.clippingState||null;l.value=b,b=h(p,f,A,u);for(let I=0;I!==A;++I)b[I]=e[I];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=u+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,b=u;A!==y;++A,b+=4)a.copy(d[A]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var fl=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Uo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qn(5,5,5),s=new _r({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Vs});s.uniforms.tEquirect.value=e;let a=new ue(r,s),o=e.minFilter;return e.minFilter===Jr&&(e.minFilter=gi),new za(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},G0=256,Z_=3,K_=20,hm=256,um=16,J_=3,$_=new q,j_=new ne,Wa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new za(1,10,null),this._boxMesh=new ue(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=$_}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(j_));let g=new za(i,r,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(G0,C0(t))}_fromTexture(t,e){t.mapping===Xs||t.mapping===Ga?this._setSize(t.image.length===0?G0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=H0(t,!1,!1),i=Math.log2(t)-Z_;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=H0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xs||t.mapping===Ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=t1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/um);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-J_)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e1());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function H0(n,t,e){return new fl(n,{minFilter:Jr,generateMipmaps:t,type:Qi,colorSpace:Ao,depthBuffer:e})}function dl(n,t,e){return new _r({name:n,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:Zn,blending:Vs,depthTest:!1,depthWrite:!1})}function Q_(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hm}u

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
	`)}function t1(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`)}function e1(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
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
	`)}function V0(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function n1(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,u=!1){return f==null?null:u?a(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===hh||u===uh)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new fl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===hh||u===uh,y=u===Xs||u===Ga;if(p||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Wa(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Wa(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===hh?f.mapping=Xs:u===uh&&(f.mapping=Ga),f}function l(f){let u=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function i1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&So("WebGLRenderer: "+i+" extension not supported."),r}}}function r1(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let y=s.get(p);y&&(t.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,A=g.count>=65535?ko:Po,b=new A(Math.ceil(_/3)*6,1),I=b.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,O=0;S<_;S+=3){let L=x[S+0],V=x[S+1],k=x[S+2];I[O++]=L,I[O++]=V,I[O++]=V,I[O++]=k,I[O++]=k,I[O++]=L}}else{m=g.version;for(let x=0,S=0;x<_;x+=3){let O=x+0,L=x+1,V=x+2;I[S++]=O,I[S++]=L,I[S++]=L,I[S++]=V,I[S++]=V,I[S++]=O}}b.version=m;let M=s.get(p);M&&t.remove(M),s.set(p,b)}function f(p){let y=s.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function s1(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,s,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let y=0;for(let g=0;g<u;g++)y+=f[g];e.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function o1(n,t,e){let i=new WeakMap,r=new En;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let O=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;u===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*I*4*d),x=new Io(M,b,I,d);x.type=Hi,x.needsUpdate=!0;let S=A*4;for(let L=0;L<d;L++){let V=g[L],k=m[L],F=_[L],D=b*I*4*L;for(let H=0;H<V.count;H++){let X=H*S;u===!0&&(r.fromBufferAttribute(V,H),M[D+X+0]=r.x,M[D+X+1]=r.y,M[D+X+2]=r.z,M[D+X+3]=0),p===!0&&(r.fromBufferAttribute(k,H),M[D+X+4]=r.x,M[D+X+5]=r.y,M[D+X+6]=r.z,M[D+X+7]=0),y===!0&&(r.fromBufferAttribute(F,H),M[D+X+8]=r.x,M[D+X+9]=r.y,M[D+X+10]=r.z,M[D+X+11]=F.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new bt(b,I)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function l1(n,t,e,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var c1={[Lf]:"LINEAR_TONE_MAPPING",[Nf]:"REINHARD_TONE_MAPPING",[Uf]:"CINEON_TONE_MAPPING",[el]:"ACES_FILMIC_TONE_MAPPING",[zf]:"AGX_TONE_MAPPING",[Of]:"NEUTRAL_TONE_MAPPING",[Ff]:"CUSTOM_TONE_MAPPING"};function h1(n,t,e,i,r,s){let a=new yi(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new gn;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let d=new Zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ue(h,d),u=new Qo(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,A=[],b=!1;this.setSize=function(I,M){a.setSize(I,M),o!==null&&o.setSize(I,M),l!==null&&l.setSize(I,M);for(let x=0;x<A.length;x++){let S=A[x];S.setSize&&S.setSize(I,M)}},this.setEffects=function(I){A=I,b=A.length>0&&A[0].isRenderPass===!0;let M=a.width,x=a.height;A.length>0&&o===null&&(o=new yi(M,x,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new yi(M,x,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&A.some(O=>O.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new qr(M,x),s===!0&&(c.format=$r,c.type=Ys)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let O=0;O<A.length;O++){let L=A[O];L.setSize&&L.setSize(M,x),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(I,M){if(g||I.toneMapping===Mr&&A.length===0)return!1;if(_=M,M!==null){let x=M.width,S=M.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return b===!1&&I.setRenderTarget(a),m=I.toneMapping,I.toneMapping=Mr,!0},this.hasRenderPass=function(){return b},this.end=function(I,M){I.toneMapping=m,g=!0;let x=a,S=o;for(let O=0;O<A.length;O++){let L=A[O];L.enabled!==!1&&(L.render(I,S,x,M),L.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(p!==I.outputColorSpace||y!==I.toneMapping){p=I.outputColorSpace,y=I.toneMapping,d.defines={},qe.getTransfer(p)===ln&&(d.defines.SRGB_TRANSFER="");let O=c1[y];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,I.setRenderTarget(_),I.render(f,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var fm=new xi,dm=new qr(1,1),pm=new Fo(1),mm=new Io,gm=new Bc,xm=new Uo,X0=[],Y0=[],q0=new Float32Array(16),Z0=new Float32Array(9),K0=new Float32Array(4);function Xa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=X0[r];if(s===void 0&&(s=new Float32Array(r),X0[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Kn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Jn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tu(n,t){let e=Y0[t];e===void 0&&(e=new Int32Array(t),Y0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function u1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function f1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;n.uniform2fv(this.addr,t),Jn(e,t)}}function d1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Kn(e,t))return;n.uniform3fv(this.addr,t),Jn(e,t)}}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;n.uniform4fv(this.addr,t),Jn(e,t)}}function m1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Kn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Jn(e,t)}else{if(Kn(e,i))return;K0.set(i),n.uniformMatrix2fv(this.addr,!1,K0),Jn(e,i)}}function g1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Kn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Jn(e,t)}else{if(Kn(e,i))return;Z0.set(i),n.uniformMatrix3fv(this.addr,!1,Z0),Jn(e,i)}}function x1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Kn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Jn(e,t)}else{if(Kn(e,i))return;q0.set(i),n.uniformMatrix4fv(this.addr,!1,q0),Jn(e,i)}}function y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;n.uniform2iv(this.addr,t),Jn(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Kn(e,t))return;n.uniform3iv(this.addr,t),Jn(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;n.uniform4iv(this.addr,t),Jn(e,t)}}function S1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;n.uniform2uiv(this.addr,t),Jn(e,t)}}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Kn(e,t))return;n.uniform3uiv(this.addr,t),Jn(e,t)}}function T1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;n.uniform4uiv(this.addr,t),Jn(e,t)}}function eu(n){return n.version===0&&(n.compareFunction=Kf,n.needsUpdate=!0),n}function A1(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=eu(dm):s=fm,e.setTexture2D(t||s,r)}function w1(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||gm,r)}function R1(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=eu(pm):s=xm,e.setTextureCube(t||s,r)}function C1(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||mm,r)}function I1(n){switch(n){case 5126:return u1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return _1;case 35669:case 35673:return M1;case 5125:return S1;case 36294:return b1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}function P1(n,t){n.uniform1fv(this.addr,t)}function k1(n,t){let e=Xa(t,this.size,2);n.uniform2fv(this.addr,e)}function D1(n,t){let e=Xa(t,this.size,3);n.uniform3fv(this.addr,e)}function L1(n,t){let e=Xa(t,this.size,4);n.uniform4fv(this.addr,e)}function N1(n,t){let e=Xa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U1(n,t){let e=Xa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F1(n,t){let e=Xa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function z1(n,t){n.uniform1iv(this.addr,t)}function O1(n,t){n.uniform2iv(this.addr,t)}function B1(n,t){n.uniform3iv(this.addr,t)}function G1(n,t){n.uniform4iv(this.addr,t)}function H1(n,t){n.uniform1uiv(this.addr,t)}function V1(n,t){n.uniform2uiv(this.addr,t)}function W1(n,t){n.uniform3uiv(this.addr,t)}function X1(n,t){n.uniform4uiv(this.addr,t)}function Y1(n,t,e){let i=this.cache,r=t.length,s=tu(e,r);Kn(i,s)||(n.uniform1iv(this.addr,s),Jn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=eu(dm):a=fm;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function q1(n,t,e){let i=this.cache,r=t.length,s=tu(e,r);Kn(i,s)||(n.uniform1iv(this.addr,s),Jn(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||gm,s[a])}function Z1(n,t,e){let i=this.cache,r=t.length,s=tu(e,r);Kn(i,s)||(n.uniform1iv(this.addr,s),Jn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=eu(pm):a=xm;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function K1(n,t,e){let i=this.cache,r=t.length,s=tu(e,r);Kn(i,s)||(n.uniform1iv(this.addr,s),Jn(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||mm,s[a])}function J1(n){switch(n){case 5126:return P1;case 35664:return k1;case 35665:return D1;case 35666:return L1;case 35674:return N1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return z1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return V1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return K1}}var hd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I1(e.type)}},ud=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J1(e.type)}},fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},ld=/(\w+)(\])?(\[|\.)?/g;function J0(n,t){n.seq.push(t),n.map[t.id]=t}function $1(n,t,e){let i=n.name,r=i.length;for(ld.lastIndex=0;;){let s=ld.exec(i),a=ld.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){J0(e,c===void 0?new hd(o,n,t):new ud(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new fd(o),J0(e,d)),e=d}}}var Va=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$1(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function $0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var j1=37297,Q1=0;function tM(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var j0=new we;function eM(n){qe._getMatrix(j0,qe.workingColorSpace,n);let t=`mat3( ${j0.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(n)){case wo:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Q0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+tM(n.getShaderSource(t),o)}else return s}function nM(n,t){let e=eM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iM={[Lf]:"Linear",[Nf]:"Reinhard",[Uf]:"Cineon",[el]:"ACESFilmic",[zf]:"AgX",[Of]:"Neutral",[Ff]:"Custom"};function rM(n,t){let e=iM[t];return e===void 0?(Se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jh=new q;function sM(){qe.getLuminanceCoefficients(jh);let n=jh.x.toFixed(4),t=jh.y.toFixed(4),e=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function oM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ul(n){return n!==""}function tm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function em(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function dd(n){return n.replace(cM,hM)}function hM(n,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dd(e)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nm(n){return n.replace(uM,fM)}function fM(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function im(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var dM={[Hs]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function pM(n){return dM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mM={[Ga]:"ENVMAP_MODE_REFRACTION"};function gM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[ch]:"ENVMAP_BLENDING_MULTIPLY",[p0]:"ENVMAP_BLENDING_MIX",[m0]:"ENVMAP_BLENDING_ADD"};function yM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xM[n.combine]||"ENVMAP_BLENDING_NONE"}function vM(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=pM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gM(e),d=yM(e),f=aM(e),u=oM(s),p=r.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ul).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ul).join(`
`),g.length>0&&(g+=`
`)):(y=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),g=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mr?"#define TONE_MAPPING":"",e.toneMapping!==Mr?Oe.tonemapping_pars_fragment:"",e.toneMapping!==Mr?rM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,nM("linearToOutputTexel",e.outputColorSpace),sM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ul).join(`
`)),a=dd(a),a=tm(a,e),a=em(a,e),o=dd(o),o=tm(o,e),o=em(o,e),a=nm(a),o=nm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===$f?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,A=m+g+o,b=$0(r,r.VERTEX_SHADER,_),I=$0(r,r.FRAGMENT_SHADER,A);r.attachShader(p,b),r.attachShader(p,I),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(L){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(p)||"",k=r.getShaderInfoLog(b)||"",F=r.getShaderInfoLog(I)||"",D=V.trim(),H=k.trim(),X=F.trim(),N=!0,Z=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,b,I);else{let Q=Q0(r,b,"vertex"),lt=Q0(r,I,"fragment");Me("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+Q+`
`+lt)}else D!==""?Se("WebGLProgram: Program Info Log:",D):(H===""||X==="")&&(Z=!1);Z&&(L.diagnostics={runnable:N,programLog:D,vertexShader:{log:H,prefix:y},fragmentShader:{log:X,prefix:g}})}r.deleteShader(b),r.deleteShader(I),x=new Va(r,p),S=lM(r,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(p,j1)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=I,this}var _M=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new md(t),e.set(t,i)),i}},md=class{constructor(t){this.id=_M++,this.code=t,this.usedTimes=0}};function MM(n){return n===vs||n===ol||n===ll}function SM(n,t,e,i,r,s){let a=new Ca,o=new pd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,O,L,V,k){let F=L.fog,D=V.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||H,X),Z=f[x.type],Q=i.precision;x.precision!==null&&(Q=i.getMaxPrecision(x.precision),Q!==x.precision&&Se("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));let lt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=lt!==void 0?lt.length:0,Vt=0;D.morphAttributes.position!==void 0&&(Vt=1),D.morphAttributes.normal!==void 0&&(Vt=2),D.morphAttributes.color!==void 0&&(Vt=3);let $t,ot,mt,Mt;if(Z){let Wt=br[Z];$t=Wt.vertexShader,ot=Wt.fragmentShader}else{$t=x.vertexShader,ot=x.fragmentShader;let Wt=o.getVertexShaderStage(x),sn=o.getFragmentShaderStage(x);o.update(x,Wt,sn),mt=Wt.id,Mt=sn.id}let Pt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),st=V.isInstancedMesh===!0,Fe=V.isBatchedMesh===!0,he=!!x.map,_e=!!x.matcap,be=!!N,gt=be&&N.isPMREMTexture===!0,wt=!!x.aoMap,Tt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,Nt=!!x.normalMap,fe=!!x.displacementMap,jt=!!x.emissiveMap,de=!!x.metalnessMap,ae=!!x.roughnessMap,ie=x.anisotropy>0,Y=x.clearcoat>0,Ft=x.diffuseRoughness>0,Yt=x.dispersion>0,Te=x.retroreflectivity>0,Ct=x.iridescence>0,Je=x.sheen>0,re=x.transmission>0,ye=ie&&!!x.anisotropyMap,U=Y&&!!x.clearcoatMap,w=Y&&!!x.clearcoatNormalMap,nt=Y&&!!x.clearcoatRoughnessMap,G=Ft&&!!x.diffuseRoughnessMap,J=Ct&&!!x.iridescenceMap,Et=Ct&&!!x.iridescenceThicknessMap,kt=Je&&!!x.sheenColorMap,dt=Je&&!!x.sheenRoughnessMap,pt=!!x.specularMap,Dt=!!x.specularColorMap,W=!!x.specularIntensityMap,xt=re&&!!x.transmissionMap,ft=re&&!!x.thicknessMap,Ot=!!x.gradientMap,Rt=!!x.alphaMap,Ut=x.alphaTest>0,pe=!!x.alphaHash,Le=!!x.extensions,At=Mr;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(At=n.toneMapping);let ge=gt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,De={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:$t,fragmentShader:ot,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:Fe,batchingColor:Fe&&V._colorsTexture!==null,instancing:st,instancingColor:st&&V.instanceColor!==null,instancingMorph:st&&V.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:_e,envMap:be,envMapMode:be&&N.mapping,envMapPMREM:gt,envMapMaxLod:gt?ge.length-1:null,envMapSize:gt?ge[0].width:null,aoMap:wt,lightMap:Tt,bumpMap:Xt,normalMap:Nt,displacementMap:fe,emissiveMap:jt,normalMapObjectSpace:Nt&&x.normalMapType===y0,normalMapTangentSpace:Nt&&x.normalMapType===cl,packedNormalMap:Nt&&x.normalMapType===cl&&MM(x.normalMap.format),metalnessMap:de,roughnessMap:ae,anisotropy:ie,anisotropyMap:ye,clearcoat:Y,clearcoatMap:U,clearcoatNormalMap:w,clearcoatRoughnessMap:nt,diffuseRoughness:Ft,diffuseRoughnessMap:G,dispersion:Yt,retroreflection:Te,iridescence:Ct,iridescenceMap:J,iridescenceThicknessMap:Et,sheen:Je,sheenColorMap:kt,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:Dt,specularIntensityMap:W,transmission:re,transmissionMap:xt,thicknessMap:ft,gradientMap:Ot,opaque:x.transparent===!1&&x.blending===Ba&&x.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ut,alphaHash:pe,combine:x.combine,mapUv:he&&u(x.map.channel),aoMapUv:wt&&u(x.aoMap.channel),lightMapUv:Tt&&u(x.lightMap.channel),bumpMapUv:Xt&&u(x.bumpMap.channel),normalMapUv:Nt&&u(x.normalMap.channel),displacementMapUv:fe&&u(x.displacementMap.channel),emissiveMapUv:jt&&u(x.emissiveMap.channel),metalnessMapUv:de&&u(x.metalnessMap.channel),roughnessMapUv:ae&&u(x.roughnessMap.channel),anisotropyMapUv:ye&&u(x.anisotropyMap.channel),clearcoatMapUv:U&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(x.sheenRoughnessMap.channel),specularMapUv:pt&&u(x.specularMap.channel),specularColorMapUv:Dt&&u(x.specularColorMap.channel),specularIntensityMapUv:W&&u(x.specularIntensityMap.channel),transmissionMapUv:xt&&u(x.transmissionMap.channel),thicknessMapUv:ft&&u(x.thicknessMap.channel),alphaMapUv:Rt&&u(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Nt||ie),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!D.attributes.uv&&(he||Rt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Vt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===ln,decodeVideoTextureEmissive:jt&&x.emissiveMap.isVideoTexture===!0&&qe.getTransfer(x.emissiveMap.colorSpace)===ln,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_i,flipSided:x.side===Zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)S.push(O),S.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=f[x.type],O;if(S){let L=br[S];O=z0.clone(L.uniforms)}else O=x.uniforms;return O}function A(x,S){let O=h.get(S);return O!==void 0?++O.usedTimes:(O=new vM(n,S,x,r),c.push(O),h.set(S,O)),O}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:M}}function bM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function EM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function rm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sm(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,y,g,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,u,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let A=o(f,u,p,y,g,m);p.transmission>0?i.push(A):p.transparent===!0?r.push(A):e.push(A)}function c(f,u,p,y,g,m){let _=o(f,u,p,y,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||EM),i.length>1&&i.sort(u||rm),r.length>1&&r.sort(u||rm)}function d(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function TM(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new sm,n.set(i,[a])):r>=s.length?(a=new sm,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function AM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new ne};break;case"SpotLight":e={position:new q,direction:new q,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function wM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var RM=0;function CM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function IM(n){let t=new AM,e=wM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let r=new q,s=new tn,a=new tn;function o(c){let h=0,d=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let u=0,p=0,y=0,g=0,m=0,_=0,A=0,b=0,I=0,M=0,x=0,S=0,O=0,L=0;c.sort(CM);for(let k=0,F=c.length;k<F;k++){let D=c[k],H=D.color,X=D.intensity,N=D.distance,Z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vs?Z=D.shadow.map.texture:Z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*X,d+=H.g*X,f+=H.b*X;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(D.sh.coefficients[Q],X);L++}else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let lt=D.shadow,ct=e.get(D);ct.shadowIntensity=lt.intensity,ct.shadowBias=lt.bias,ct.shadowNormalBias=lt.normalBias,ct.shadowRadius=lt.radius,ct.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),i.sunShadow[p]=ct,i.sunShadowMap[p]=Z;let Vt=lt.getViewportCount();for(let $t=0;$t<Vt;$t++)i.sunShadowMatrix[y+$t]=lt.getMatrix($t),i.sunShadowCascade[y+$t]=lt._cascadeData[$t];y+=Vt,p++}i.sun[u]=Q,u++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let lt=D.shadow,ct=e.get(D);ct.shadowIntensity=lt.intensity,ct.shadowBias=lt.bias,ct.shadowNormalBias=lt.normalBias,ct.shadowRadius=lt.radius,ct.shadowMapSize=lt.mapSize,i.directionalShadow[g]=ct,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=D.shadow.matrix,I++}i.directional[g]=Q,g++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(H).multiplyScalar(X),Q.distance=N,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[_]=Q;let lt=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,lt.updateMatrices(D),D.castShadow&&O++),i.spotLightMatrix[_]=lt.matrix,D.castShadow){let ct=e.get(D);ct.shadowIntensity=lt.intensity,ct.shadowBias=lt.bias,ct.shadowNormalBias=lt.normalBias,ct.shadowRadius=lt.radius,ct.shadowMapSize=lt.mapSize,i.spotShadow[_]=ct,i.spotShadowMap[_]=Z,x++}_++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(H).multiplyScalar(X),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=Q,A++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let lt=D.shadow,ct=e.get(D);ct.shadowIntensity=lt.intensity,ct.shadowBias=lt.bias,ct.shadowNormalBias=lt.normalBias,ct.shadowRadius=lt.radius,ct.shadowMapSize=lt.mapSize,ct.shadowCameraNear=lt.camera.near,ct.shadowCameraFar=lt.camera.far,i.pointShadow[m]=ct,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=Q,m++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(X),Q.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[b]=Q,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Zt.LTC_FLOAT_1,i.rectAreaLTC2=Zt.LTC_FLOAT_2):(i.rectAreaLTC1=Zt.LTC_HALF_1,i.rectAreaLTC2=Zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let V=i.hash;(V.sunLength!==u||V.directionalLength!==g||V.pointLength!==m||V.spotLength!==_||V.rectAreaLength!==A||V.hemiLength!==b||V.numSunShadows!==p||V.numDirectionalShadows!==I||V.numPointShadows!==M||V.numSpotShadows!==x||V.numSpotMaps!==S||V.numLightProbes!==L)&&(i.sun.length=u,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-O,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=L,V.sunLength=u,V.directionalLength=g,V.pointLength=m,V.spotLength=_,V.rectAreaLength=A,V.hemiLength=b,V.numSunShadows=p,V.numDirectionalShadows=I,V.numPointShadows=M,V.numSpotShadows=x,V.numSpotMaps=S,V.numLightProbes=L,i.version=RM++)}function l(c,h){let d=0,f=0,u=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let b=c[_];if(b.isSunLight){let I=i.sun[d];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),f++}else if(b.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let I=i.rectArea[y];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let I=i.point[u];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function am(n){let t=new IM(n),e=[],i=[],r=[];function s(d){h.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function PM(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new am(n),t.set(r,[o])):s>=a.length?(o=new am(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var kM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`,LM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],NM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],om=new tn,hl=new q,cd=new q;function UM(n,t,e){let i=new us,r=new bt,s=new bt,a=new En,o=new Kc,l=new Jc,c={},h=e.maxTextureSize,d={[ys]:Zn,[Zn]:ys,[_i]:_i},f=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:kM,fragmentShader:DM}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new gn;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ue(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let m=this.type;this.render=function(M,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Kp&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let O=n.getRenderTarget(),L=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=M.length;D<H;D++){let X=M[D],N=X.shadow;if(N===void 0){Se("WebGLShadowMap:",X,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Z=N.getFrameExtents();r.multiply(Z),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,N.mapSize.y=s.y));let Q=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=Q,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Oa){if(X.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new yi(r.x,r.y,{format:vs,type:Qi,minFilter:gi,magFilter:gi,generateMipmaps:!1}),N.map.texture.name=X.name+".shadowMap",N.map.depthTexture=new qr(r.x,r.y,Hi),N.map.depthTexture.name=X.name+".shadowMapDepth",N.map.depthTexture.format=Xr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ti,N.map.depthTexture.magFilter=ti}else X.isPointLight?(N.map=new fl(r.x),N.map.depthTexture=new Fo(r.x,ji)):(N.map=new yi(r.x,r.y),N.map.depthTexture=new qr(r.x,r.y,ji)),N.map.depthTexture.name=X.name+".shadowMap",N.map.depthTexture.format=Xr,this.type===Hs?(N.map.depthTexture.compareFunction=Q?Zf:qf,N.map.depthTexture.minFilter=gi,N.map.depthTexture.magFilter=gi):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ti,N.map.depthTexture.magFilter=ti);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let lt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();X.isPointLight!==!0&&N.updateMatrices(X,S);let ct=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let Vt=0;Vt<lt;Vt++){let $t=N.getCamera(Vt);if(X.isPointLight){let ot=N.camera,mt=N.matrix,Mt=X.distance||ot.far;Mt!==ot.far&&(ot.far=Mt,ot.updateProjectionMatrix()),hl.setFromMatrixPosition(X.matrixWorld),ot.position.copy(hl),cd.copy(ot.position),cd.add(LM[Vt]),ot.up.copy(NM[Vt]),ot.lookAt(cd),ot.updateMatrixWorld(),mt.makeTranslation(-hl.x,-hl.y,-hl.z),om.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),N._frustum.setFromProjectionMatrix(om,ot.coordinateSystem,ot.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,Vt),n.clear();else{Vt===0&&(n.setRenderTarget(N.map),n.clear());let ot=N.getViewport(Vt);a.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),k.viewport(a)}i=N.getFrustum(Vt),b(x,S,$t,X,ct,this.type)}N.isPointLightShadow!==!0&&this.type===Oa&&_(N,S),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,L,V)};function _(M,x){let S=t.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new yi(r.x,r.y,{format:vs,type:Qi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,S,u,y,null)}function A(M,x,S,O){let L=null,V=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(V!==void 0)L=V;else if(L=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=L.uuid,F=x.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let H=D[F];H===void 0&&(H=L.clone(),D[F]=H,x.addEventListener("dispose",I)),L=H}if(L.visible=x.visible,L.wireframe=x.wireframe,O===Oa?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=n.properties.get(L);k.light=S}return L}function b(M,x,S,O,L,V){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&V===Oa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let D=t.update(M),H=M.material;if(Array.isArray(H)){let X=D.groups;for(let N=0,Z=X.length;N<Z;N++){let Q=X[N],lt=H[Q.materialIndex];if(lt&&lt.visible){let ct=A(M,lt,O,V);M.onBeforeShadow(n,M,x,S,D,ct,Q),n.renderBufferDirect(S,null,D,ct,M,Q),M.onAfterShadow(n,M,x,S,D,ct,Q)}}}else if(H.visible){let X=A(M,H,O,V);M.onBeforeShadow(n,M,x,S,D,X,null),n.renderBufferDirect(S,null,D,X,M,null),M.onAfterShadow(n,M,x,S,D,X,null)}}let F=M.children;for(let D=0,H=F.length;D<H;D++)b(F[D],x,S,O,L,V)}function I(M){M.target.removeEventListener("dispose",I);for(let S in c){let O=c[S],L=M.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function FM(n,t){function e(){let W=!1,xt=new En,ft=null,Ot=new En(0,0,0,0);return{setMask:function(Rt){ft!==Rt&&!W&&(n.colorMask(Rt,Rt,Rt,Rt),ft=Rt)},setLocked:function(Rt){W=Rt},setClear:function(Rt,Ut,pe,Le,At){At===!0&&(Rt*=Le,Ut*=Le,pe*=Le),xt.set(Rt,Ut,pe,Le),Ot.equals(xt)===!1&&(n.clearColor(Rt,Ut,pe,Le),Ot.copy(xt))},reset:function(){W=!1,ft=null,Ot.set(-1,0,0,0)}}}function i(){let W=!1,xt=!1,ft=null,Ot=null,Rt=null;return{setReversed:function(Ut){if(xt!==Ut){let pe=t.get("EXT_clip_control");Ut?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),xt=Ut;let Le=Rt;Rt=null,this.setClear(Le)}},getReversed:function(){return xt},setTest:function(Ut){Ut?vt(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(Ut){ft!==Ut&&!W&&(n.depthMask(Ut),ft=Ut)},setFunc:function(Ut){if(xt&&(Ut=R0[Ut]),Ot!==Ut){switch(Ut){case Rc:n.depthFunc(n.NEVER);break;case Cc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case Ea:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case kc:n.depthFunc(n.GEQUAL);break;case Dc:n.depthFunc(n.GREATER);break;case Lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ot=Ut}},setLocked:function(Ut){W=Ut},setClear:function(Ut){Rt!==Ut&&(Rt=Ut,xt&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){W=!1,ft=null,Ot=null,Rt=null,xt=!1}}}function r(){let W=!1,xt=null,ft=null,Ot=null,Rt=null,Ut=null,pe=null,Le=null,At=null;return{setTest:function(ge){W||(ge?vt(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(ge){xt!==ge&&!W&&(n.stencilMask(ge),xt=ge)},setFunc:function(ge,De,Wt){(ft!==ge||Ot!==De||Rt!==Wt)&&(n.stencilFunc(ge,De,Wt),ft=ge,Ot=De,Rt=Wt)},setOp:function(ge,De,Wt){(Ut!==ge||pe!==De||Le!==Wt)&&(n.stencilOp(ge,De,Wt),Ut=ge,pe=De,Le=Wt)},setLocked:function(ge){W=ge},setClear:function(ge){At!==ge&&(n.clearStencil(ge),At=ge)},reset:function(){W=!1,xt=null,ft=null,Ot=null,Rt=null,Ut=null,pe=null,Le=null,At=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],y=null,g=!1,m=null,_=null,A=null,b=null,I=null,M=null,x=null,S=new ne(0,0,0),O=0,L=!1,V=null,k=null,F=null,D=null,H=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Z=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Q)[1]),N=Z>=1):Q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),N=Z>=2);let lt=null,ct={},Vt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),ot=new En().fromArray(Vt),mt=new En().fromArray($t);function Mt(W,xt,ft,Ot){let Rt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(W,Ut),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pe=0;pe<ft;pe++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(xt+pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Ut}let Pt={};Pt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(n.DEPTH_TEST),a.setFunc(Ea),Xt(!1),Nt(Rf),vt(n.CULL_FACE),wt(Vs);function vt(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function st(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Fe(W,xt){return f[W]!==xt?(n.bindFramebuffer(W,xt),f[W]=xt,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xt),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function he(W,xt){let ft=p,Ot=!1;if(W){ft=u.get(xt),ft===void 0&&(ft=[],u.set(xt,ft));let Rt=W.textures;if(ft.length!==Rt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,pe=Rt.length;Ut<pe;Ut++)ft[Ut]=n.COLOR_ATTACHMENT0+Ut;ft.length=Rt.length,Ot=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Ot=!0);Ot&&n.drawBuffers(ft)}function _e(W){return y!==W?(n.useProgram(W),y=W,!0):!1}let be={[Ws]:n.FUNC_ADD,[$p]:n.FUNC_SUBTRACT,[jp]:n.FUNC_REVERSE_SUBTRACT};be[Qp]=n.MIN,be[t0]=n.MAX;let gt={[e0]:n.ZERO,[n0]:n.ONE,[i0]:n.SRC_COLOR,[kf]:n.SRC_ALPHA,[c0]:n.SRC_ALPHA_SATURATE,[o0]:n.DST_COLOR,[s0]:n.DST_ALPHA,[r0]:n.ONE_MINUS_SRC_COLOR,[Df]:n.ONE_MINUS_SRC_ALPHA,[l0]:n.ONE_MINUS_DST_COLOR,[a0]:n.ONE_MINUS_DST_ALPHA,[h0]:n.CONSTANT_COLOR,[u0]:n.ONE_MINUS_CONSTANT_COLOR,[f0]:n.CONSTANT_ALPHA,[d0]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(W,xt,ft,Ot,Rt,Ut,pe,Le,At,ge){if(W===Vs){g===!0&&(st(n.BLEND),g=!1);return}if(g===!1&&(vt(n.BLEND),g=!0),W!==Jp){if(W!==m||ge!==L){if((_!==Ws||I!==Ws)&&(n.blendEquation(n.FUNC_ADD),_=Ws,I=Ws),ge)switch(W){case Ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cf:n.blendFunc(n.ONE,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Me("WebGLState: Invalid blending: ",W);break}else switch(W){case Ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case If:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pf:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",W);break}A=null,b=null,M=null,x=null,S.set(0,0,0),O=0,m=W,L=ge}return}Rt=Rt||xt,Ut=Ut||ft,pe=pe||Ot,(xt!==_||Rt!==I)&&(n.blendEquationSeparate(be[xt],be[Rt]),_=xt,I=Rt),(ft!==A||Ot!==b||Ut!==M||pe!==x)&&(n.blendFuncSeparate(gt[ft],gt[Ot],gt[Ut],gt[pe]),A=ft,b=Ot,M=Ut,x=pe),(Le.equals(S)===!1||At!==O)&&(n.blendColor(Le.r,Le.g,Le.b,At),S.copy(Le),O=At),m=W,L=!1}function Tt(W,xt){W.side===_i?st(n.CULL_FACE):vt(n.CULL_FACE);let ft=W.side===Zn;xt&&(ft=!ft),Xt(ft),W.blending===Ba&&W.transparent===!1?wt(Vs):wt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);let Ot=W.stencilWrite;o.setTest(Ot),Ot&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),jt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(W){V!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),V=W)}function Nt(W){W!==qp?(vt(n.CULL_FACE),W!==k&&(W===Rf?n.cullFace(n.BACK):W===Zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),k=W}function fe(W){W!==F&&(N&&n.lineWidth(W),F=W)}function jt(W,xt,ft){W?(vt(n.POLYGON_OFFSET_FILL),(D!==xt||H!==ft)&&(D=xt,H=ft,a.getReversed()&&(xt=-xt,ft=-ft),n.polygonOffset(xt,ft))):st(n.POLYGON_OFFSET_FILL)}function de(W){W?vt(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function ae(W){W===void 0&&(W=n.TEXTURE0+X-1),lt!==W&&(n.activeTexture(W),lt=W)}function ie(W,xt,ft){ft===void 0&&(lt===null?ft=n.TEXTURE0+X-1:ft=lt);let Ot=ct[ft];Ot===void 0&&(Ot={type:void 0,texture:void 0},ct[ft]=Ot),(Ot.type!==W||Ot.texture!==xt)&&(lt!==ft&&(n.activeTexture(ft),lt=ft),n.bindTexture(W,xt||Pt[W]),Ot.type=W,Ot.texture=xt)}function Y(){let W=ct[lt];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ft(){try{n.compressedTexImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function Te(){try{n.texSubImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function Ct(){try{n.texSubImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function ye(){try{n.texStorage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function U(){try{n.texStorage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function w(){try{n.texImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function nt(){try{n.texImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function G(W){return d[W]!==void 0?d[W]:n.getParameter(W)}function J(W,xt){d[W]!==xt&&(n.pixelStorei(W,xt),d[W]=xt)}function Et(W){ot.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ot.copy(W))}function kt(W){mt.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),mt.copy(W))}function dt(W,xt){let ft=c.get(xt);ft===void 0&&(ft=new WeakMap,c.set(xt,ft));let Ot=ft.get(W);Ot===void 0&&(Ot=n.getUniformBlockIndex(xt,W.name),n.uniformBlockBinding(xt,Ot,Ot),ft.set(W,Ot))}function pt(W,xt,ft){let Rt=c.get(xt).get(W);l[Rt]!==ft&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,ft),l[Rt]=ft)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},lt=null,ct={},f={},l={},u=new WeakMap,p=[],y=null,g=!1,m=null,_=null,A=null,b=null,I=null,M=null,x=null,S=new ne(0,0,0),O=0,L=!1,V=null,k=null,F=null,D=null,H=null,ot.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:st,bindFramebuffer:Fe,drawBuffers:he,useProgram:_e,setBlending:wt,setMaterial:Tt,setFlipSided:Xt,setCullFace:Nt,setLineWidth:fe,setPolygonOffset:jt,setScissorTest:de,activeTexture:ae,bindTexture:ie,unbindTexture:Y,compressedTexImage2D:Ft,compressedTexImage3D:Yt,texImage2D:w,texImage3D:nt,pixelStorei:J,getParameter:G,updateUBOMapping:dt,uniformBlockBinding:pt,texStorage2D:ye,texStorage3D:U,texSubImage2D:Te,texSubImage3D:Ct,compressedTexSubImage2D:Je,compressedTexSubImage3D:re,scissor:Et,viewport:kt,reset:Dt}}function zM(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,y=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,w){return g?new OffscreenCanvas(U,w):Ro("canvas")}function _(U,w,nt){let G=1,J=ye(U);if((J.width>nt||J.height>nt)&&(G=nt/Math.max(J.width,J.height)),G<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Et=Math.floor(G*J.width),kt=Math.floor(G*J.height);f===void 0&&(f=m(Et,kt));let dt=w?m(Et,kt):f;return dt.width=Et,dt.height=kt,dt.getContext("2d").drawImage(U,0,0,Et,kt),Se("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Et+"x"+kt+")."),dt}else return"data"in U&&Se("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),U;return U}function A(U){return U.generateMipmaps}function b(U){n.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,w,nt,G,J,Et=!1){if(U!==null){if(n[U]!==void 0)return n[U];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let kt;G&&(kt=t.get("EXT_texture_norm16"),kt||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=w;if(w===n.RED&&(nt===n.FLOAT&&(dt=n.R32F),nt===n.HALF_FLOAT&&(dt=n.R16F),nt===n.UNSIGNED_BYTE&&(dt=n.R8),nt===n.UNSIGNED_SHORT&&kt&&(dt=kt.R16_EXT),nt===n.SHORT&&kt&&(dt=kt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(dt=n.R8UI),nt===n.UNSIGNED_SHORT&&(dt=n.R16UI),nt===n.UNSIGNED_INT&&(dt=n.R32UI),nt===n.BYTE&&(dt=n.R8I),nt===n.SHORT&&(dt=n.R16I),nt===n.INT&&(dt=n.R32I)),w===n.RG&&(nt===n.FLOAT&&(dt=n.RG32F),nt===n.HALF_FLOAT&&(dt=n.RG16F),nt===n.UNSIGNED_BYTE&&(dt=n.RG8),nt===n.UNSIGNED_SHORT&&kt&&(dt=kt.RG16_EXT),nt===n.SHORT&&kt&&(dt=kt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(nt===n.UNSIGNED_BYTE&&(dt=n.RG8UI),nt===n.UNSIGNED_SHORT&&(dt=n.RG16UI),nt===n.UNSIGNED_INT&&(dt=n.RG32UI),nt===n.BYTE&&(dt=n.RG8I),nt===n.SHORT&&(dt=n.RG16I),nt===n.INT&&(dt=n.RG32I)),w===n.RGB_INTEGER&&(nt===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),nt===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),nt===n.UNSIGNED_INT&&(dt=n.RGB32UI),nt===n.BYTE&&(dt=n.RGB8I),nt===n.SHORT&&(dt=n.RGB16I),nt===n.INT&&(dt=n.RGB32I)),w===n.RGBA_INTEGER&&(nt===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),nt===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),nt===n.UNSIGNED_INT&&(dt=n.RGBA32UI),nt===n.BYTE&&(dt=n.RGBA8I),nt===n.SHORT&&(dt=n.RGBA16I),nt===n.INT&&(dt=n.RGBA32I)),w===n.RGB&&(nt===n.UNSIGNED_SHORT&&kt&&(dt=kt.RGB16_EXT),nt===n.SHORT&&kt&&(dt=kt.RGB16_SNORM_EXT),nt===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),nt===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),w===n.RGBA){let pt=Et?wo:qe.getTransfer(J);nt===n.FLOAT&&(dt=n.RGBA32F),nt===n.HALF_FLOAT&&(dt=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(dt=pt===ln?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT&&kt&&(dt=kt.RGBA16_EXT),nt===n.SHORT&&kt&&(dt=kt.RGBA16_SNORM_EXT),nt===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(U,w){let nt;return U?w===null||w===ji||w===Ys?nt=n.DEPTH24_STENCIL8:w===Hi?nt=n.DEPTH32F_STENCIL8:w===Ha&&(nt=n.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===Ys?nt=n.DEPTH_COMPONENT24:w===Hi?nt=n.DEPTH_COMPONENT32F:w===Ha&&(nt=n.DEPTH_COMPONENT16),nt}function S(U,w){return A(U)===!0||U.isFramebufferTexture&&U.minFilter!==ti&&U.minFilter!==gi?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function O(U){let w=new WeakRef(U);i.get(U).__ref=w,p.add(w),y.register(U,w,w)}function L(U){let w=i.get(U).__ref;w!==void 0&&(p.delete(w),y.unregister(w))}function V(U){F(U.target)}function k(U){D(U.target)}function F(U){U.removeEventListener("dispose",V),L(U),X(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&d.delete(U)}function D(U){U.removeEventListener("dispose",k),L(U),Z(U)}function H(){for(let U of p){let w=U.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):F(w))}p.clear(),d.clear()}function X(U){let w=i.get(U);if(w.__webglInit===void 0)return;let nt=U.source,G=u.get(nt);if(G){let J=G[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&N(U),Object.keys(G).length===0&&u.delete(nt)}i.remove(U)}function N(U){let w=i.get(U);n.deleteTexture(w.__webglTexture);let nt=U.source,G=u.get(nt);delete G[w.__cacheKey],a.memory.textures--}function Z(U){let w=i.get(U);w.__depthDisposeCallback&&w.__depthDisposeCallback();let nt=U.depthTexture;if(nt&&nt.renderTarget===U&&F(nt),U.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let Et=0;Et<w.__webglFramebuffer[J].length;Et++)n.deleteFramebuffer(w.__webglFramebuffer[J][Et]);else n.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)n.deleteFramebuffer(w.__webglFramebuffer[J]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=U.textures;for(let J=0,Et=G.length;J<Et;J++){let kt=i.get(G[J]);kt.__webglTexture&&(n.deleteTexture(kt.__webglTexture),a.memory.textures--),i.remove(G[J])}i.remove(U)}let Q=0;function lt(){Q=0}function ct(){return Q}function Vt(U){Q=U}function $t(){let U=Q;return U>=r.maxTextures&&Se("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,U}function ot(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.mipmapsAutoUpdate),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function mt(U,w){let nt=i.get(U);if(U.isVideoTexture&&Je(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){let G=U.image;if(G===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(nt,U,w);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+w)}function Mt(U,w){let nt=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){Tt(nt,U,w);return}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+w)}function Pt(U,w){let nt=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){Tt(nt,U,w);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+w)}function vt(U,w){let nt=i.get(U);if(U.version>0&&nt.__version!==U.version){Xt(nt,U,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+w)}let st={[Ta]:n.REPEAT,[mr]:n.CLAMP_TO_EDGE,[Nc]:n.MIRRORED_REPEAT},Fe={[ti]:n.NEAREST,[g0]:n.NEAREST_MIPMAP_NEAREST,[nl]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[fh]:n.LINEAR_MIPMAP_NEAREST,[Jr]:n.LINEAR_MIPMAP_LINEAR},he={[_0]:n.NEVER,[Kf]:n.ALWAYS,[M0]:n.LESS,[qf]:n.LEQUAL,[S0]:n.EQUAL,[Zf]:n.GEQUAL,[b0]:n.GREATER,[E0]:n.NOTEQUAL};function _e(U,w){if(w.type===Hi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===gi||w.magFilter===fh||w.magFilter===nl||w.magFilter===Jr||w.minFilter===gi||w.minFilter===fh||w.minFilter===nl||w.minFilter===Jr)&&Se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,st[w.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,st[w.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,st[w.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Fe[w.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Fe[w.minFilter]),w.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,he[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ti||w.minFilter!==nl&&w.minFilter!==Jr||w.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function be(U,w){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",V),O(w));let G=w.source,J=u.get(G);J===void 0&&(J={},u.set(G,J));let Et=ot(w);if(Et!==U.__cacheKey){J[Et]===void 0&&(J[Et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),J[Et].usedTimes++;let kt=J[U.__cacheKey];kt!==void 0&&(J[U.__cacheKey].usedTimes--,kt.usedTimes===0&&N(w)),U.__cacheKey=Et,U.__webglTexture=J[Et].texture}return nt}function gt(U,w,nt){return Math.floor(Math.floor(U/nt)/w)}function wt(U,w,nt,G){let Et=U.updateRanges;if(Et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,nt,G,w.data);else{Et.sort((W,xt)=>W.start-xt.start);let kt=0;for(let W=1;W<Et.length;W++){let xt=Et[kt],ft=Et[W],Ot=xt.start+xt.count,Rt=gt(ft.start,w.width,4),Ut=gt(xt.start,w.width,4);ft.start<=Ot+1&&Rt===Ut&&gt(ft.start+ft.count-1,w.width,4)===Rt?xt.count=Math.max(xt.count,ft.start+ft.count-xt.start):(++kt,Et[kt]=ft)}Et.length=kt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let W=0,xt=Et.length;W<xt;W++){let ft=Et[W],Ot=Math.floor(ft.start/4),Rt=Math.ceil(ft.count/4),Ut=Ot%w.width,pe=Math.floor(Ot/w.width),Le=Rt,At=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,pe),e.texSubImage2D(n.TEXTURE_2D,0,Ut,pe,Le,At,nt,G,w.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Tt(U,w,nt){let G=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(G=n.TEXTURE_3D);let J=be(U,w),Et=w.source;e.bindTexture(G,U.__webglTexture,n.TEXTURE0+nt);let kt=i.get(Et);if(Et.version!==kt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+nt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let At=qe.getPrimaries(qe.workingColorSpace),ge=w.colorSpace===jr?null:qe.getPrimaries(w.colorSpace),De=w.colorSpace===jr||At===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let pt=_(w.image,!1,r.maxTextureSize);pt=re(w,pt);let Dt=s.convert(w.format,w.colorSpace),W=s.convert(w.type),xt=M(w.internalFormat,Dt,W,w.normalized,w.colorSpace,w.isVideoTexture);_e(G,w);let ft,Ot=w.mipmaps,Rt=w.isVideoTexture!==!0,Ut=kt.__version===void 0||J===!0,pe=Et.dataReady,Le=S(w,pt);if(w.isDepthTexture)xt=x(w.format===$r,w.type),Ut&&(Rt?e.texStorage2D(n.TEXTURE_2D,1,xt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,xt,pt.width,pt.height,0,Dt,W,null));else if(w.isDataTexture)if(Ot.length>0){Rt&&Ut&&e.texStorage2D(n.TEXTURE_2D,Le,xt,Ot[0].width,Ot[0].height);for(let At=0,ge=Ot.length;At<ge;At++)ft=Ot[At],Rt?pe&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,ft.width,ft.height,Dt,W,ft.data):e.texImage2D(n.TEXTURE_2D,At,xt,ft.width,ft.height,0,Dt,W,ft.data);w.generateMipmaps=!1}else Rt?(Ut&&e.texStorage2D(n.TEXTURE_2D,Le,xt,pt.width,pt.height),pe&&wt(w,pt,Dt,W)):e.texImage2D(n.TEXTURE_2D,0,xt,pt.width,pt.height,0,Dt,W,pt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Rt&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Le,xt,Ot[0].width,Ot[0].height,pt.depth);for(let At=0,ge=Ot.length;At<ge;At++)if(ft=Ot[At],w.format!==tr)if(Dt!==null)if(Rt){if(pe)if(w.layerUpdates.size>0){let De=nd(ft.width,ft.height,w.format,w.type);for(let Wt of w.layerUpdates){let sn=ft.data.subarray(Wt*De/ft.data.BYTES_PER_ELEMENT,(Wt+1)*De/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,Wt,ft.width,ft.height,1,Dt,sn)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,ft.width,ft.height,pt.depth,Dt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,xt,ft.width,ft.height,pt.depth,0,ft.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?pe&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,ft.width,ft.height,pt.depth,Dt,W,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,xt,ft.width,ft.height,pt.depth,0,Dt,W,ft.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Rt&&Ut&&e.texStorage2D(n.TEXTURE_2D,Le,xt,Ot[0].width,Ot[0].height);for(let At=0,ge=Ot.length;At<ge;At++)ft=Ot[At],w.format!==tr?Dt!==null?Rt?pe&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,ft.width,ft.height,Dt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,At,xt,ft.width,ft.height,0,ft.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?pe&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,ft.width,ft.height,Dt,W,ft.data):e.texImage2D(n.TEXTURE_2D,At,xt,ft.width,ft.height,0,Dt,W,ft.data)}else if(w.isDataArrayTexture)if(Rt){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Le,xt,pt.width,pt.height,pt.depth),pe)if(w.layerUpdates.size>0){let At=nd(pt.width,pt.height,w.format,w.type);for(let ge of w.layerUpdates){let De=pt.data.subarray(ge*At/pt.data.BYTES_PER_ELEMENT,(ge+1)*At/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,pt.width,pt.height,1,Dt,W,De)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Dt,W,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,pt.width,pt.height,pt.depth,0,Dt,W,pt.data);else if(w.isData3DTexture)Rt?(Ut&&e.texStorage3D(n.TEXTURE_3D,Le,xt,pt.width,pt.height,pt.depth),pe&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Dt,W,pt.data)):e.texImage3D(n.TEXTURE_3D,0,xt,pt.width,pt.height,pt.depth,0,Dt,W,pt.data);else if(w.isFramebufferTexture){if(Ut)if(Rt)e.texStorage2D(n.TEXTURE_2D,Le,xt,pt.width,pt.height);else{let At=pt.width,ge=pt.height;for(let De=0;De<Le;De++)e.texImage2D(n.TEXTURE_2D,De,xt,At,ge,0,Dt,W,null),At>>=1,ge>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let At=n.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),pt.parentNode!==At){At.appendChild(pt),d.add(w),At.onpaint=ge=>{let De=ge.changedElements;for(let Wt of d)De.includes(Wt.image)&&(Wt.needsUpdate=!0)},At.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pt);else{let De=n.RGBA,Wt=n.RGBA,sn=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,De,Wt,sn,pt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(Rt&&Ut){let At=ye(Ot[0]);e.texStorage2D(n.TEXTURE_2D,Le,xt,At.width,At.height)}for(let At=0,ge=Ot.length;At<ge;At++)ft=Ot[At],Rt?pe&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Dt,W,ft):e.texImage2D(n.TEXTURE_2D,At,xt,Dt,W,ft);w.generateMipmaps=!1}else if(Rt){if(Ut){let At=ye(pt);e.texStorage2D(n.TEXTURE_2D,Le,xt,At.width,At.height)}pe&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,W,pt)}else e.texImage2D(n.TEXTURE_2D,0,xt,Dt,W,pt);A(w)&&w.mipmapsAutoUpdate===!0&&b(G),kt.__version=Et.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function Xt(U,w,nt){if(w.image.length!==6)return;let G=be(U,w),J=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+nt);let Et=i.get(J);if(J.version!==Et.__version||G===!0){e.activeTexture(n.TEXTURE0+nt);let kt=qe.getPrimaries(qe.workingColorSpace),dt=w.colorSpace===jr?null:qe.getPrimaries(w.colorSpace),pt=w.colorSpace===jr||kt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Dt=w.isCompressedTexture||w.image[0].isCompressedTexture,W=w.image[0]&&w.image[0].isDataTexture,xt=[];for(let Wt=0;Wt<6;Wt++)!Dt&&!W?xt[Wt]=_(w.image[Wt],!0,r.maxCubemapSize):xt[Wt]=W?w.image[Wt].image:w.image[Wt],xt[Wt]=re(w,xt[Wt]);let ft=xt[0],Ot=s.convert(w.format,w.colorSpace),Rt=s.convert(w.type),Ut=M(w.internalFormat,Ot,Rt,w.normalized,w.colorSpace),pe=w.isVideoTexture!==!0,Le=Et.__version===void 0||G===!0,At=J.dataReady,ge=S(w,ft);_e(n.TEXTURE_CUBE_MAP,w);let De;if(w.isDepthTexture){if(Ut=x(w.format===$r,w.type),Le)if(pe)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ut,ft.width,ft.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,ft.width,ft.height,0,Ot,Rt,null)}else if(Dt){pe&&Le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ut,ft.width,ft.height);for(let Wt=0;Wt<6;Wt++){De=xt[Wt].mipmaps;for(let sn=0;sn<De.length;sn++){let Bn=De[sn];w.format!==tr?Ot!==null?pe?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,sn,0,0,Bn.width,Bn.height,Ot,Bn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,sn,Ut,Bn.width,Bn.height,0,Bn.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,sn,0,0,Bn.width,Bn.height,Ot,Rt,Bn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,sn,Ut,Bn.width,Bn.height,0,Ot,Rt,Bn.data)}}}else{if(De=w.mipmaps,pe&&Le){De.length>0&&ge++;let Wt=ye(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ut,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(W){pe?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,xt[Wt].width,xt[Wt].height,Ot,Rt,xt[Wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,xt[Wt].width,xt[Wt].height,0,Ot,Rt,xt[Wt].data);for(let sn=0;sn<De.length;sn++){let Ln=De[sn].image[Wt].image;pe?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,sn+1,0,0,Ln.width,Ln.height,Ot,Rt,Ln.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,sn+1,Ut,Ln.width,Ln.height,0,Ot,Rt,Ln.data)}}else{pe?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Ot,Rt,xt[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,Ot,Rt,xt[Wt]);for(let sn=0;sn<De.length;sn++){let Bn=De[sn];pe?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,sn+1,0,0,Ot,Rt,Bn.image[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,sn+1,Ut,Ot,Rt,Bn.image[Wt])}}}A(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Et.__version=J.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function Nt(U,w,nt,G,J,Et){let kt=s.convert(nt.format,nt.colorSpace),dt=s.convert(nt.type),pt=M(nt.internalFormat,kt,dt,nt.normalized,nt.colorSpace),Dt=i.get(w),W=i.get(nt);if(W.__renderTarget=w,!Dt.__hasExternalTextures){let xt=Math.max(1,w.width>>Et),ft=Math.max(1,w.height>>Et);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,Et,pt,xt,ft,w.depth,0,kt,dt,null):e.texImage2D(J,Et,pt,xt,ft,0,kt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),Ct(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,J,W.__webglTexture,0,Te(w)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,J,W.__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(U,w,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,U),w.depthBuffer){let G=w.depthTexture,J=G&&G.isDepthTexture?G.type:null,Et=x(w.stencilBuffer,J),kt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ct(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(w),Et,w.width,w.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(w),Et,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Et,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,U)}else{let G=w.textures;for(let J=0;J<G.length;J++){let Et=G[J],kt=s.convert(Et.format,Et.colorSpace),dt=s.convert(Et.type),pt=M(Et.internalFormat,kt,dt,Et.normalized,Et.colorSpace);Ct(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(w),pt,w.width,w.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(w),pt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(U,w,nt){let G=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(w.depthTexture);J.__renderTarget=w;let Et=G?w.depthTexture.image[0]:w.depthTexture.image;(!J.__webglTexture||Et.width!==w.width||Et.height!==w.height)&&(Et.width=w.width,Et.height=w.height,w.depthTexture.needsUpdate=!0),G?vt(w.depthTexture,0):mt(w.depthTexture,0);let kt=J.__webglTexture,dt=Te(w),pt=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+nt:n.TEXTURE_2D,Dt=w.depthTexture.format===$r?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xr)Ct(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,pt,kt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,pt,kt,0);else if(w.depthTexture.format===$r)Ct(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,pt,kt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,pt,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(U){let w=i.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let G=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),G){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,G.removeEventListener("dispose",J)};G.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=G}if(U.depthTexture&&!w.__autoAllocateDepthBuffer)if(nt)for(let G=0;G<6;G++)jt(w.__webglFramebuffer[G],U,G);else U.texture.mipmaps.length>0?jt(w.__webglFramebuffer[0],U,0):jt(w.__webglFramebuffer,U,0);else if(nt){w.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[G]),w.__webglDepthbuffer[G]===void 0)w.__webglDepthbuffer[G]=n.createRenderbuffer(),fe(w.__webglDepthbuffer[G],U,!1);else{let J=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Et)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),fe(w.__webglDepthbuffer,U,!1);else{let J=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(U,w,nt){let G=i.get(U);w!==void 0&&Nt(G.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&de(U)}function ie(U){let w=U.texture,nt=i.get(U),G=i.get(w);U.addEventListener("dispose",k),O(U);let J=U.textures,Et=U.isWebGLCubeRenderTarget===!0,kt=J.length>1;if(kt||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=w.version,a.memory.textures++),Et){nt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0){nt.__webglFramebuffer[dt]=[];for(let pt=0;pt<w.mipmaps.length;pt++)nt.__webglFramebuffer[dt][pt]=n.createFramebuffer()}else nt.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(w.mipmaps.length>0){nt.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)nt.__webglFramebuffer[dt]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(kt)for(let dt=0,pt=J.length;dt<pt;dt++){let Dt=i.get(J[dt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Ct(U)===!1){nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let dt=0;dt<J.length;dt++){let pt=J[dt];nt.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[dt]);let Dt=s.convert(pt.format,pt.colorSpace),W=s.convert(pt.type),xt=M(pt.internalFormat,Dt,W,pt.normalized,pt.colorSpace,U.isXRRenderTarget===!0),ft=Te(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,xt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(nt.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Et){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),_e(n.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)Nt(nt.__webglFramebuffer[dt][pt],U,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,pt);else Nt(nt.__webglFramebuffer[dt],U,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);A(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let dt=0,pt=J.length;dt<pt;dt++){let Dt=J[dt],W=i.get(Dt),xt=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,W.__webglTexture),_e(xt,Dt),Nt(nt.__webglFramebuffer,U,Dt,n.COLOR_ATTACHMENT0+dt,xt,0),A(Dt)&&b(xt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,G.__webglTexture),_e(dt,w),w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)Nt(nt.__webglFramebuffer[pt],U,w,n.COLOR_ATTACHMENT0,dt,pt);else Nt(nt.__webglFramebuffer,U,w,n.COLOR_ATTACHMENT0,dt,0);A(w)?b(dt):w.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&de(U)}function Y(U){let w=U.textures;for(let nt=0,G=w.length;nt<G;nt++){let J=w[nt];if(A(J)&&J.mipmapsAutoUpdate===!0){let Et=I(U),kt=i.get(J).__webglTexture;e.bindTexture(Et,kt),b(Et),e.unbindTexture()}}}let Ft=[];function Yt(U){if(U.samples>0){if(Ct(U)===!1){let w=U.textures,nt=U.width,G=U.height,J=n.COLOR_BUFFER_BIT,Et=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(U),dt=w.length>1;if(dt)for(let Dt=0;Dt<w.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Dt=0;Dt<w.length;Dt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Dt]);let W=i.get(w[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,nt,G,0,0,nt,G,J,n.NEAREST),l===!0&&(Ft.length=0,Ft.push(n.COLOR_ATTACHMENT0+Dt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ft.push(Et),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Dt=0;Dt<w.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Dt]);let W=i.get(w[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,W,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let w=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Te(U){return Math.min(r.maxSamples,U.samples)}function Ct(U){let w=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Je(U){let w=a.render.frame;h.get(U)!==w&&(h.set(U,w),U.update())}function re(U,w){let nt=U.colorSpace,G=U.format,J=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==Ao&&nt!==jr&&(qe.getTransfer(nt)===ln?(G!==tr||J!==Ti)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",nt)),w}function ye(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=lt,this.getTextureUnits=ct,this.setTextureUnits=Vt,this.setTexture2D=mt,this.setTexture2DArray=Mt,this.setTexture3D=Pt,this.setTextureCube=vt,this.rebindTextures=ae,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Ct,this.dispose=H}function OM(n,t){function e(i,r=jr){let s,a=qe.getTransfer(r);if(i===Ti)return n.UNSIGNED_BYTE;if(i===ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gf)return n.BYTE;if(i===Hf)return n.SHORT;if(i===Ha)return n.UNSIGNED_SHORT;if(i===dh)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===Qi)return n.HALF_FLOAT;if(i===Xf)return n.ALPHA;if(i===Yf)return n.RGB;if(i===tr)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===$r)return n.DEPTH_STENCIL;if(i===gh)return n.RED;if(i===xh)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===yh)return n.RG_INTEGER;if(i===vh)return n.RGBA_INTEGER;if(i===il||i===rl||i===sl||i===al)if(a===ln)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===il)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===il)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_h||i===Mh||i===Sh||i===bh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_h)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eh||i===Th||i===Ah||i===wh||i===Rh||i===ol||i===Ch)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Eh||i===Th)return a===ln?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ah)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===wh)return s.COMPRESSED_R11_EAC;if(i===Rh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ol)return s.COMPRESSED_RG11_EAC;if(i===Ch)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ih||i===Ph||i===kh||i===Dh||i===Lh||i===Nh||i===Uh||i===Fh||i===zh||i===Oh||i===Bh||i===Gh||i===Hh||i===Vh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ih)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ph)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vh)return a===ln?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wh||i===Xh||i===Yh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Wh)return a===ln?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qh||i===Zh||i===ll||i===Kh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===qh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _r({vertexShader:BM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends gr{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,y=typeof XRWebGLBinding<"u",g=new gd,m={},_=e.getContextAttributes(),A=null,b=null,I=[],M=[],x=new bt,S=null,O=null,L=new Un;L.viewport=new En;let V=new Un;V.viewport=new En;let k=[L,V],F=new oh,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let mt=I[ot];return mt===void 0&&(mt=new Ia,I[ot]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(ot){let mt=I[ot];return mt===void 0&&(mt=new Ia,I[ot]=mt),mt.getGripSpace()},this.getHand=function(ot){let mt=I[ot];return mt===void 0&&(mt=new Ia,I[ot]=mt),mt.getHandSpace()};function X(ot){let mt=M.indexOf(ot.inputSource);if(mt===-1)return;let Mt=I[mt];Mt!==void 0&&(Mt.update(ot.inputSource,ot.frame,c||a),Mt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function N(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",Z);for(let ot=0;ot<I.length;ot++){let mt=M[ot];mt!==null&&(M[ot]=null,I[ot].disconnect(mt))}D=null,H=null,g.reset();for(let ot in m)delete m[ot];if(t.setRenderTarget(A),u=null,f=null,d=null,r=null,b=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),O!==null){let ot=O.camera;ot.fov=O.fov,ot.zoom=O.zoom,ot.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){s=ot,i.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,i.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ot){if(r=ot,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",N),r.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Pt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?$r:Xr,Pt=_.stencil?Ys:ji);let st={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(st),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new yi(f.textureWidth,f.textureHeight,{format:tr,type:Ti,depthTexture:new qr(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,Mt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new yi(u.framebufferWidth,u.framebufferHeight,{format:tr,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),$t.setContext(r),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(ot){for(let mt=0;mt<ot.removed.length;mt++){let Mt=ot.removed[mt],Pt=M.indexOf(Mt);Pt>=0&&(M[Pt]=null,I[Pt].disconnect(Mt))}for(let mt=0;mt<ot.added.length;mt++){let Mt=ot.added[mt],Pt=M.indexOf(Mt);if(Pt===-1){for(let st=0;st<I.length;st++)if(st>=M.length){M.push(Mt),Pt=st;break}else if(M[st]===null){M[st]=Mt,Pt=st;break}if(Pt===-1)break}let vt=I[Pt];vt&&vt.connect(Mt)}}function Q(ot,mt){mt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(mt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(r===null)return;let mt=ot.near,Mt=ot.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),F.near=V.near=L.near=mt,F.far=V.far=L.far=Mt,(D!==F.near||H!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,H=F.far),F.layers.mask=ot.layers.mask|6,L.layers.mask=F.layers.mask&-5,V.layers.mask=F.layers.mask&-3;let Pt=ot.parent,vt=F.cameras;Q(F,Pt);for(let st=0;st<vt.length;st++)Q(vt[st],Pt);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&ot.isPerspectiveCamera&&(O={camera:ot,fov:ot.fov,zoom:ot.zoom}),lt(ot,F,Pt)};function lt(ot,mt,Mt){Mt===null?ot.matrix.copy(mt.matrixWorld):(ot.matrix.copy(Mt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(mt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(mt.projectionMatrix),ot.projectionMatrixInverse.copy(mt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Fc*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(ot){l=ot,f!==null&&(f.fixedFoveation=ot),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ot)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ot){return m[ot]};let ct=null;function Vt(ot,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Pt=!1;Mt.length!==F.cameras.length&&(F.cameras.length=0,Pt=!0);for(let he=0;he<Mt.length;he++){let _e=Mt[he],be=null;if(u!==null)be=u.getViewport(_e);else{let wt=d.getViewSubImage(f,_e);be=wt.viewport,he===0&&(t.setRenderTargetTextures(b,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(b))}let gt=k[he];gt===void 0&&(gt=new Un,gt.layers.enable(he),gt.viewport=new En,k[he]=gt),gt.matrix.fromArray(_e.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(_e.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(be.x,be.y,be.width,be.height),he===0&&(F.matrix.copy(gt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pt===!0&&F.cameras.push(gt)}let vt=r.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let he=d.getDepthInformation(Mt[0]);he&&he.isValid&&he.texture&&g.init(he,r.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let he=0;he<Mt.length;he++){let _e=Mt[he].camera;if(_e){let be=m[_e];be||(be=new zo,m[_e]=be);let gt=d.getCameraImage(_e);be.sourceTexture=gt}}}}for(let Mt=0;Mt<I.length;Mt++){let Pt=M[Mt],vt=I[Mt];Pt!==null&&vt!==void 0&&vt.update(Pt,mt,c||a)}ct&&ct(ot,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),p=null}let $t=new lm;$t.setAnimationLoop(Vt),this.setAnimationLoop=function(ot){ct=ot},this.dispose=function(){}}},HM=new tn,ym=new we;ym.set(-1,0,0,0,1,0,0,0,1);function VM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Qf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Zn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Zn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),A=_.envMap,b=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(HM.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ym),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function WM(n,t,e,i){let r={},s={};function a(_,A){let b=A.program;i.uniformBlockBinding(_,b,r[_.id])}function o(_,A){let b=r[_.id];b===void 0&&(p(_),b=l(_),r[_.id]=b,_.addEventListener("dispose",g));let I=A.program;i.updateUBOMapping(_,I);let M=t.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let A=n.createBuffer(),b=_.__size,I=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,I),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=r[_.id],b=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let M=0,x=b.length;M<x;M++){let S=b[M];if(Array.isArray(S))for(let O=0,L=S.length;O<L;O++)h(S[O],M,O,I);else h(S,M,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,A,b,I){if(f(_,A,b,I)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let O=0;O<x.length;O++){let L=x[O],V=y(L,!0);d(L,_.__data,S),S+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,A,b){typeof _=="number"||typeof _=="boolean"?A[b]=_:_.isMatrix3?(A[b]=_.elements[0],A[b+1]=_.elements[1],A[b+2]=_.elements[2],A[b+3]=0,A[b+4]=_.elements[3],A[b+5]=_.elements[4],A[b+6]=_.elements[5],A[b+7]=0,A[b+8]=_.elements[6],A[b+9]=_.elements[7],A[b+10]=_.elements[8],A[b+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-b),b):_.toArray(A,b)}function f(_,A,b,I){let M=_.value,x=A+"_"+b;if(Array.isArray(M)){I[x]===void 0&&(I[x]=[]);let S=I[x],O=!1;for(let L=0;L<M.length;L++)u(M[L],S,L)===!0&&(O=!0);return O}return u(M,I,x)}function u(_,A,b){if(A[b]===void 0)return typeof _=="number"||typeof _=="boolean"?A[b]=_:ArrayBuffer.isView(_)?A[b]=_.slice():A[b]=_.clone(),!0;{let I=A[b];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return A[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function p(_){let A=_.uniforms,b=0,I=16;for(let x=0,S=A.length;x<S;x++){let O=Array.isArray(A[x])?A[x]:[A[x]];for(let L=0,V=O.length;L<V;L++){let k=O[L],F=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(A[x])||Array.isArray(k.value),H=b;for(let N=0,Z=F.length;N<Z;N++){let Q=F[N],lt=y(Q,D),ct=b%I,Vt=ct%lt.boundary,$t=ct+Vt;b+=Vt,$t!==0&&I-$t<lt.storage&&(b+=I-$t),N===0&&(H=b),b+=lt.storage}let X=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new X((b-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let M=b%I;return M>0&&(b+=I-M),_.__size=b,_.__cache={},this}function y(_,A){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let A=_.target;A.removeEventListener("dispose",g),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var XM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sr=null;function YM(){return Sr===null&&(Sr=new Lo(XM,16,16,vs,Qi),Sr.name="DFG_LUT",Sr.minFilter=gi,Sr.magFilter=gi,Sr.wrapS=mr,Sr.wrapT=mr,Sr.generateMipmaps=!1,Sr.needsUpdate=!0),Sr}var Qh=class{constructor(t={}){let{canvas:e=T0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ti}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=u,g=new Set([vh,yh,xh]),m=new Set([Ti,ji,Ha,Ys,ph,mh]),_=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},I=null,M=null,x=[],S=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,V=!1,k=null,F=null,D=null,H=null;this._outputColorSpace=ai;let X=0,N=0,Z=null,Q=-1,lt=null,ct=new En,Vt=new En,$t=null,ot=new ne(0),mt=0,Mt=e.width,Pt=e.height,vt=1,st=null,Fe=null,he=new En(0,0,Mt,Pt),_e=new En(0,0,Mt,Pt),be=!1,gt=new us,wt=new Gc,Tt=!1,Xt=!1,Nt=new tn,fe=new q,jt=new En,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function ie(){return Z===null?vt:1}let Y=i;function Ft(R,K){return e.getContext(R,K)}let Yt,Te,Ct,Je,re,ye,U,w,nt,G,J,Et,kt,dt,pt,Dt,W,xt,ft,Ot,Rt,Ut,pe;try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",De,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),Y===null){let K="webgl2";if(Y=Ft(K,R),Y===null)throw Ft(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(R){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",De,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Me("WebGLRenderer: "+R.message),R}function Le(){Yt=new i1(Y),Yt.init(),Rt=new OM(Y,Yt),Te=new Y_(Y,Yt,t,Rt),Ct=new FM(Y,Yt),Te.reversedDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),F=Y.createFramebuffer(),D=Y.createFramebuffer(),H=Y.createFramebuffer(),Je=new a1(Y),re=new bM,ye=new zM(Y,Yt,Ct,re,Te,Rt,Je),U=new n1(L),w=new ly(Y),Ut=new W_(Y,w),nt=new r1(Y,w,Je,Ut),G=new l1(Y,nt,w,Ut,Je),xt=new o1(Y,Te,ye),pt=new q_(re),J=new SM(L,U,Yt,Te,Ut,pt),Et=new VM(L,re),kt=new TM,dt=new PM(Yt),W=new V_(L,U,Ct,G,p,l),Dt=new UM(L,G,Te),pe=new WM(Y,Je,Te,Ct),ft=new X_(Y,Yt,Je),Ot=new s1(Y,Yt,Je),Je.programs=J.programs,L.capabilities=Te,L.extensions=Yt,L.properties=re,L.renderLists=kt,L.shadowMap=Dt,L.state=Ct,L.info=Je}y!==Ti&&(O=new h1(y,e.width,e.height,o,r,s));let At=new xd(L,Y);this.xr=At,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=Yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(R){R!==void 0&&(vt=R,this.setSize(Mt,Pt,!1))},this.getSize=function(R){return R.set(Mt,Pt)},this.setSize=function(R,K,ht=!0){if(At.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=R,Pt=K,e.width=Math.floor(R*vt),e.height=Math.floor(K*vt),ht===!0&&(e.style.width=R+"px",e.style.height=K+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(Mt*vt,Pt*vt).floor()},this.setDrawingBufferSize=function(R,K,ht){Mt=R,Pt=K,vt=ht,e.width=Math.floor(R*ht),e.height=Math.floor(K*ht),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(y===Ti){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ct)},this.getViewport=function(R){return R.copy(he)},this.setViewport=function(R,K,ht,it){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,K,ht,it),Ct.viewport(ct.copy(he).multiplyScalar(ie()).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,K,ht,it){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,K,ht,it),Ct.scissor(Vt.copy(_e).multiplyScalar(ie()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(R){Ct.setScissorTest(be=R)},this.setOpaqueSort=function(R){st=R},this.setTransparentSort=function(R){Fe=R},this.getClearColor=function(R){return R.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,ht=!0){let it=0;if(R){let at=!1;if(Z!==null){let Gt=Z.texture.format;at=g.has(Gt)}if(at){let Gt=Z.texture.type,Qt=m.has(Gt),It=W.getClearColor(),qt=W.getClearAlpha(),oe=It.r,Ae=It.g,We=It.b;Qt?(_[0]=oe,_[1]=Ae,_[2]=We,_[3]=qt,Y.clearBufferuiv(Y.COLOR,0,_)):(A[0]=oe,A[1]=Ae,A[2]=We,A[3]=qt,Y.clearBufferiv(Y.COLOR,0,A))}else it|=Y.COLOR_BUFFER_BIT}K&&(it|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(it|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&Y.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",De,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),W.dispose(),kt.dispose(),dt.dispose(),ye.dispose(),re.dispose(),U.dispose(),G.dispose(),nt.dispose(),Ut.dispose(),pe.dispose(),J.dispose(),At.dispose(),At.removeEventListener("sessionstart",Ol),At.removeEventListener("sessionend",Bl),Dr.stop()};function ge(R){R.preventDefault(),Co("WebGLRenderer: Context Lost."),V=!0}function De(){Co("WebGLRenderer: Context Restored."),V=!1;let R=Je.autoReset,K=Dt.enabled,ht=Dt.autoUpdate,it=Dt.needsUpdate,at=Dt.type;Le(),Je.autoReset=R,Dt.enabled=K,Dt.autoUpdate=ht,Dt.needsUpdate=it,Dt.type=at}function Wt(R){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function sn(R){let K=R.target;K.removeEventListener("dispose",sn),Bn(K)}function Bn(R){Ln(R),re.remove(R)}function Ln(R){let K=re.get(R).programs;K!==void 0&&(K.forEach(function(ht){J.releaseProgram(ht)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,ht,it,at,Gt){K===null&&(K=de);let Qt=at.isMesh&&at.matrixWorld.determinantAffine()<0,It=Xl(R,K,ht,it,at);Ct.setMaterial(it,Qt);let qt=ht.index,oe=1;if(it.wireframe===!0){if(qt=nt.getWireframeAttribute(ht),qt===void 0)return;oe=2}let Ae=ht.drawRange,We=ht.attributes.position,te=Ae.start*oe,Ge=(Ae.start+Ae.count)*oe;Gt!==null&&(te=Math.max(te,Gt.start*oe),Ge=Math.min(Ge,(Gt.start+Gt.count)*oe)),qt!==null?(te=Math.max(te,0),Ge=Math.min(Ge,qt.count)):We!=null&&(te=Math.max(te,0),Ge=Math.min(Ge,We.count));let Cn=Ge-te;if(Cn<0||Cn===1/0)return;Ut.setup(at,it,It,ht,qt);let hn,on=ft;if(qt!==null&&(hn=w.get(qt),on=Ot,on.setIndex(hn)),at.isMesh)it.wireframe===!0?(Ct.setLineWidth(it.wireframeLinewidth*ie()),on.setMode(Y.LINES)):on.setMode(Y.TRIANGLES);else if(at.isLine){let Nn=it.linewidth;Nn===void 0&&(Nn=1),Ct.setLineWidth(Nn*ie()),at.isLineSegments?on.setMode(Y.LINES):at.isLineLoop?on.setMode(Y.LINE_LOOP):on.setMode(Y.LINE_STRIP)}else at.isPoints?on.setMode(Y.POINTS):at.isSprite&&on.setMode(Y.TRIANGLES);if(at.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))on.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Nn=at._multiDrawStarts,Jt=at._multiDrawCounts,Ce=at._multiDrawCount,Ie=qt?w.get(qt).bytesPerElement:1,si=re.get(it).currentProgram.getUniforms();for(let Gn=0;Gn<Ce;Gn++)si.setValue(Y,"_gl_DrawID",Gn),on.render(Nn[Gn]/Ie,Jt[Gn])}else if(at.isInstancedMesh)on.renderInstances(te,Cn,at.count);else if(ht.isInstancedBufferGeometry){let Nn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Jt=Math.min(ht.instanceCount,Nn);on.renderInstances(te,Cn,Jt)}else on.render(te,Cn)};function me(R,K,ht,it){k!==null&&R.isNodeMaterial&&k.setObject(it,R),Tt===!0&&pt.setState(R,ht,!1),R.transparent===!0&&R.side===_i&&R.forceSinglePass===!1?(R.side=Zn,R.needsUpdate=!0,Is(R,K,it),R.side=ys,R.needsUpdate=!0,Is(R,K,it),R.side=_i):Is(R,K,it)}this.compile=function(R,K,ht=null){ht===null&&(ht=R),k!==null&&k.renderStart(R,K,ht),M=dt.get(ht),M.init(K),S.push(M),ht.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),R!==ht&&R.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),Xt=this.localClippingEnabled,Tt=pt.init(this.clippingPlanes,Xt),Tt===!0&&pt.setGlobalState(this.clippingPlanes,K),k!==null&&Dt.render(M.state.shadowsArray,ht,K);let it=new Set;return R.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Gt=at.material;if(Gt)if(Array.isArray(Gt))for(let Qt=0;Qt<Gt.length;Qt++){let It=Gt[Qt];me(It,ht,K,at),it.add(It)}else me(Gt,ht,K,at),it.add(Gt)}),M=S.pop(),k!==null&&k.renderEnd(),it},this.compileAsync=function(R,K,ht=null){let it=this.compile(R,K,ht);return new Promise(at=>{function Gt(){if(it.forEach(function(Qt){let qt=re.get(Qt).currentProgram;(qt===void 0||qt.isReady())&&it.delete(Qt)}),it.size===0){at(R);return}setTimeout(Gt,10)}Yt.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let zl=null;function ku(R){zl&&zl(R)}function Ol(){Dr.stop()}function Bl(){Dr.start()}let Dr=new lm;Dr.setAnimationLoop(ku),typeof self<"u"&&Dr.setContext(self),this.setAnimationLoop=function(R){zl=R,At.setAnimationLoop(R),R===null?Dr.stop():Dr.start()},At.addEventListener("sessionstart",Ol),At.addEventListener("sessionend",Bl),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;k!==null&&k.renderStart(R,K);let ht=At.enabled===!0&&At.isPresenting===!0,it=O!==null&&(Z===null||ht)&&O.begin(L,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(K),K=At.getCamera()),R.isScene===!0&&R.onBeforeRender(L,R,K,Z),M=dt.get(R,S.length),M.init(K),M.state.textureUnits=ye.getTextureUnits(),S.push(M),Nt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?wt.setFromArrayCamera(K):gt.setFromProjectionMatrix(Nt,Oi,K.reversedDepth),Xt=this.localClippingEnabled,Tt=pt.init(this.clippingPlanes,Xt),I=kt.get(R,x.length),I.init(),x.push(I),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Qt=L.xr.getDepthSensingMesh();Qt!==null&&ao(Qt,K,-1/0,L.sortObjects)}ao(R,K,0,L.sortObjects),I.finish(),k!==null&&k.updateLights(M.state.lightsArray),L.sortObjects===!0&&I.sort(st,Fe),ae=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,ae&&W.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&pt.beginShadows();let at=M.state.shadowsArray;if(Dt.render(at,R,K),Tt===!0&&pt.endShadows(),(it&&O.hasRenderPass())===!1){let Qt=I.opaque,It=I.transmissive;if(M.setupLights(),K.isArrayCamera){let qt=K.cameras;if(It.length>0)for(let oe=0,Ae=qt.length;oe<Ae;oe++){let We=qt[oe];Cs(Qt,It,R,We)}ae&&W.render(R);for(let oe=0,Ae=qt.length;oe<Ae;oe++){let We=qt[oe];ea(I,R,We,We.viewport)}}else It.length>0&&Cs(Qt,It,R,K),ae&&W.render(R),ea(I,R,K)}Z!==null&&N===0&&(ye.updateMultisampleRenderTarget(Z),ye.updateRenderTargetMipmap(Z)),it&&O.end(L),R.isScene===!0&&R.onAfterRender(L,R,K),Ut.resetDefaultState(),Q=-1,lt=null,S.pop(),S.length>0?(M=S[S.length-1],ye.setTextureUnits(M.state.textureUnits),Tt===!0&&pt.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,k!==null&&k.renderEnd()};function ao(R,K,ht,it){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)ht=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Qt=K.isArrayCamera?wt:gt;if(!R.frustumCulled||R.intersectsFrustum(Qt)){it&&jt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);let It=G.update(R),qt=R.material;qt.visible&&I.push(R,It,qt,ht,jt.z,null,K)}}else if(R.isMesh||R.isLine||R.isPoints){let Qt=K.isArrayCamera?wt:gt;if(!R.frustumCulled||R.intersectsFrustum(Qt)){let It=G.update(R),qt=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),jt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),jt.copy(It.boundingSphere.center)),jt.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(qt)){let oe=It.groups;for(let Ae=0,We=oe.length;Ae<We;Ae++){let te=oe[Ae],Ge=qt[te.materialIndex];Ge&&Ge.visible&&I.push(R,It,Ge,ht,jt.z,te,K)}}else qt.visible&&I.push(R,It,qt,ht,jt.z,null,K)}}}let Gt=R.children;for(let Qt=0,It=Gt.length;Qt<It;Qt++)ao(Gt[Qt],K,ht,it)}function ea(R,K,ht,it){let{opaque:at,transmissive:Gt,transparent:Qt}=R;M.setupLightsView(ht),Tt===!0&&pt.setGlobalState(L.clippingPlanes,ht),it&&Ct.viewport(ct.copy(it)),at.length>0&&Lr(at,K,ht),Gt.length>0&&Lr(Gt,K,ht),Qt.length>0&&Lr(Qt,K,ht),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Cs(R,K,ht,it){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[it.id]===void 0){let te=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[it.id]=new yi(1,1,{generateMipmaps:!0,type:te?Qi:Ti,minFilter:Jr,samples:Math.max(4,Te.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let Gt=M.state.transmissionRenderTarget[it.id],Qt=it.viewport||ct;Gt.setSize(Qt.z*L.transmissionResolutionScale,Qt.w*L.transmissionResolutionScale);let It=L.getRenderTarget(),qt=L.getActiveCubeFace(),oe=L.getActiveMipmapLevel();L.setRenderTarget(Gt),L.getClearColor(ot),mt=L.getClearAlpha(),mt<1&&L.setClearColor(16777215,.5),L.clear(),ae&&W.render(ht);let Ae=L.toneMapping;L.toneMapping=Mr;let We=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),M.setupLightsView(it),Tt===!0&&pt.setGlobalState(L.clippingPlanes,it),Lr(R,ht,it),ye.updateMultisampleRenderTarget(Gt),ye.updateRenderTargetMipmap(Gt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ge=0,Cn=K.length;Ge<Cn;Ge++){let hn=K[Ge],{object:on,geometry:Nn,material:Jt,group:Ce}=hn;if(Jt.side===_i&&on.layers.test(it.layers)){let Ie=Jt.side;Jt.side=Zn,Jt.needsUpdate=!0,oo(on,ht,it,Nn,Jt,Ce),Jt.side=Ie,Jt.needsUpdate=!0,te=!0}}te===!0&&(ye.updateMultisampleRenderTarget(Gt),ye.updateRenderTargetMipmap(Gt))}L.setRenderTarget(It,qt,oe),L.setClearColor(ot,mt),We!==void 0&&(it.viewport=We),L.toneMapping=Ae}function Lr(R,K,ht){let it=K.isScene===!0?K.overrideMaterial:null;for(let at=0,Gt=R.length;at<Gt;at++){let Qt=R[at],{object:It,geometry:qt,group:oe}=Qt,Ae=Qt.material;Ae.allowOverride===!0&&it!==null&&(Ae=it),It.layers.test(ht.layers)&&oo(It,K,ht,qt,Ae,oe)}}function oo(R,K,ht,it,at,Gt){k!==null&&at.isNodeMaterial&&k.setObject(R,at),R.onBeforeRender(L,K,ht,it,at,Gt),R.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),at.onBeforeRender(L,K,ht,it,R,Gt),at.transparent===!0&&at.side===_i&&at.forceSinglePass===!1?(at.side=Zn,at.needsUpdate=!0,L.renderBufferDirect(ht,K,it,at,R,Gt),at.side=ys,at.needsUpdate=!0,L.renderBufferDirect(ht,K,it,at,R,Gt),at.side=_i):L.renderBufferDirect(ht,K,it,at,R,Gt),R.onAfterRender(L,K,ht,it,at,Gt)}function Gl(R){let K=0;for(let ht of R)ht.texture!==null&&K++;return K}function Is(R,K,ht){K.isScene!==!0&&(K=de);let it=re.get(R),at=M.state.lights,Gt=M.state.shadowsArray,Qt=at.state.version,It=J.getParameters(R,at.state,Gt,K,ht,M.state.lightProbeGridArray),qt=J.getProgramCacheKey(It),oe=it.programs;it.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,it.fog=K.fog;let Ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;it.envMap=U.get(R.envMap||it.environment,Ae),it.envMapRotation=it.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,oe===void 0&&(R.addEventListener("dispose",sn),oe=new Map,it.programs=oe,it.programVariants=new Map);let We=oe.get(qt);if(We!==void 0){if(it.currentProgram===We&&it.lightsStateVersion===Qt)return Wl(R,It),We}else It.uniforms=J.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,ht,It),R.onBeforeCompile(It,L),We=J.acquireProgram(It,qt),oe.set(qt,We),it.uniforms=It.uniforms;let te=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(te.clippingPlanes=pt.uniform),Wl(R,It),it.needsLights=Lu(R),it.lightsStateVersion=Qt,it.needsLights&&(te.ambientLightColor.value=at.state.ambient,te.lightProbe.value=at.state.probe,te.sunLights.value=at.state.sun,te.sunLightShadows.value=at.state.sunShadow,te.directionalLights.value=at.state.directional,te.directionalLightShadows.value=at.state.directionalShadow,te.spotLights.value=at.state.spot,te.spotLightShadows.value=at.state.spotShadow,te.rectAreaLights.value=at.state.rectArea,te.ltc_1.value=at.state.rectAreaLTC1,te.ltc_2.value=at.state.rectAreaLTC2,te.pointLights.value=at.state.point,te.pointLightShadows.value=at.state.pointShadow,te.hemisphereLights.value=at.state.hemi,te.sunShadowMatrix.value=at.state.sunShadowMatrix,te.sunShadowCascade.value=at.state.sunShadowCascade,te.directionalShadowMatrix.value=at.state.directionalShadowMatrix,te.spotLightMatrix.value=at.state.spotLightMatrix,te.spotLightMap.value=at.state.spotLightMap,te.pointShadowMatrix.value=at.state.pointShadowMatrix),it.numLightProbeGrids=Gl(M.state.lightProbeGridArray),it.currentProgram=We,it.uniformsList=null,We}function Hl(R,K,ht,it,at){let Gt=re.get(R),Qt=Gt.currentProgram.id+","+it+","+at,It=Gt.programVariants.get(Qt);return It===void 0?(It=Is(R,K,ht),Gt.programVariants.set(Qt,It)):(Gt.currentProgram=It,Gt.uniformsList=null,Gt.outputColorSpace=it,Gt.toneMapping=at),It}function Vl(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Va.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Wl(R,K){let ht=re.get(R);ht.outputColorSpace=K.outputColorSpace,ht.batching=K.batching,ht.batchingColor=K.batchingColor,ht.instancing=K.instancing,ht.instancingColor=K.instancingColor,ht.instancingMorph=K.instancingMorph,ht.skinning=K.skinning,ht.morphTargets=K.morphTargets,ht.morphNormals=K.morphNormals,ht.morphColors=K.morphColors,ht.morphTargetsCount=K.morphTargetsCount,ht.numClippingPlanes=K.numClippingPlanes,ht.numIntersection=K.numClipIntersection,ht.vertexAlphas=K.vertexAlphas,ht.vertexTangents=K.vertexTangents,ht.toneMapping=K.toneMapping}function Xl(R,K,ht,it,at){K.isScene!==!0&&(K=de),ye.resetTextureUnits();let Gt=K.fog,Qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?K.environment:null,It=Z===null?L.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:qe.workingColorSpace,qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,oe=U.get(it.envMap||Qt,qt),Ae=it.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,We=!!ht.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),te=!!ht.morphAttributes.position,Ge=!!ht.morphAttributes.normal,Cn=!!ht.morphAttributes.color,hn=Mr;it.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(hn=L.toneMapping);let on=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Nn=on!==void 0?on.length:0,Jt=re.get(it),Ce=M.state.lights;if(Tt===!0&&(Xt===!0||R!==lt)){let mn=R===lt&&it.id===Q;pt.setState(it,R,mn)}let Ie=!1,si=!1;it.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Ce.state.version||at.isBatchedMesh&&Jt.batching===!1||!at.isBatchedMesh&&Jt.batching===!0||at.isBatchedMesh&&Jt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Jt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Jt.instancing===!1||!at.isInstancedMesh&&Jt.instancing===!0||at.isSkinnedMesh&&Jt.skinning===!1||!at.isSkinnedMesh&&Jt.skinning===!0||at.isInstancedMesh&&Jt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Jt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Jt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Jt.instancingMorph===!1&&at.morphTexture!==null||Jt.envMap!==oe||it.fog===!0&&Jt.fog!==Gt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==pt.numPlanes||Jt.numIntersection!==pt.numIntersection)||Jt.vertexAlphas!==Ae||Jt.vertexTangents!==We||Jt.morphTargets!==te||Jt.morphNormals!==Ge||Jt.morphColors!==Cn||Jt.morphTargetsCount!==Nn||Jt.numLightProbeGrids!==Gl(M.state.lightProbeGridArray)?Ie=!0:(Jt.outputColorSpace!==It||Jt.toneMapping!==hn)&&(si=!0):(Ie=!0,Jt.__version=it.version);let Gn=Jt.currentProgram;(Ie===!0||si===!0)&&(Gn=si===!0?Hl(it,K,at,It,hn):Is(it,K,at),k&&it.isNodeMaterial&&k.onUpdateProgram(it,Gn,Jt));let na=!1,cr=!1,Nr=!1,He=Gn.getUniforms(),Xn=Jt.uniforms;if(Ct.useProgram(Gn.program)&&(na=!0,cr=!0,Nr=!0),it.id!==Q&&(Q=it.id,cr=!0),na||lt!==R){Ct.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),He.setValue(Y,"projectionMatrix",R.projectionMatrix),He.setValue(Y,"viewMatrix",R.matrixWorldInverse);let Hn=He.map.cameraPosition;Hn!==void 0&&Hn.setValue(Y,fe.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&He.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&He.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),lt!==R&&(lt=R,cr=!0,Nr=!0)}if(Jt.needsLights&&(Ce.state.sunShadowMap.length>0&&He.setValue(Y,"sunShadowMap",Ce.state.sunShadowMap,ye),Ce.state.directionalShadowMap.length>0&&He.setValue(Y,"directionalShadowMap",Ce.state.directionalShadowMap,ye),Ce.state.spotShadowMap.length>0&&He.setValue(Y,"spotShadowMap",Ce.state.spotShadowMap,ye),Ce.state.pointShadowMap.length>0&&He.setValue(Y,"pointShadowMap",Ce.state.pointShadowMap,ye)),at.isSkinnedMesh){He.setOptional(Y,at,"bindMatrix"),He.setOptional(Y,at,"bindMatrixInverse");let mn=at.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),He.setValue(Y,"boneTexture",mn.boneTexture,ye))}at.isBatchedMesh&&(He.setOptional(Y,at,"batchingTexture"),He.setValue(Y,"batchingTexture",at._matricesTexture,ye),He.setOptional(Y,at,"batchingIdTexture"),He.setValue(Y,"batchingIdTexture",at._indirectTexture,ye),He.setOptional(Y,at,"batchingColorTexture"),at._colorsTexture!==null&&He.setValue(Y,"batchingColorTexture",at._colorsTexture,ye));let pi=ht.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&xt.update(at,ht,Gn),(cr||Jt.receiveShadow!==at.receiveShadow)&&(Jt.receiveShadow=at.receiveShadow,He.setValue(Y,"receiveShadow",at.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&K.environment!==null&&(Xn.envMapIntensity.value=K.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=YM()),cr){if(He.setValue(Y,"toneMappingExposure",L.toneMappingExposure),Jt.needsLights&&Du(Xn,Nr),Gt&&it.fog===!0&&Et.refreshFogUniforms(Xn,Gt),Et.refreshMaterialUniforms(Xn,it,vt,Pt,M.state.transmissionRenderTarget[R.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let mn=b,Hn=0;for(let Xi of M.state.lightProbeGridArray)Xi.texture!==null&&(mn.textures[Hn]=Xi.texture,mn.min[Hn]=Xi.boundingBox.min,mn.max[Hn]=Xi.boundingBox.max,mn.resolution[Hn]=Xi.resolution,Hn++);for(let Xi in mn)mn[Xi].length=Hn;Xn.probesSH.value=mn.textures,Xn.probesMin.value=mn.min,Xn.probesMax.value=mn.max,Xn.probesResolution.value=mn.resolution}Va.upload(Y,Vl(Jt),Xn,ye)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Va.upload(Y,Vl(Jt),Xn,ye),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&He.setValue(Y,"center",at.center),He.setValue(Y,"modelViewMatrix",at.modelViewMatrix),He.setValue(Y,"normalMatrix",at.normalMatrix),He.setValue(Y,"modelMatrix",at.matrixWorld),it.uniformsGroups!==void 0){let mn=it.uniformsGroups;for(let Hn=0,Xi=mn.length;Hn<Xi;Hn++){let ql=mn[Hn];pe.update(ql,Gn),pe.bind(ql,Gn)}}return Gn}function Du(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.sunLights.needsUpdate=K,R.sunLightShadows.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Lu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,K,ht){let it=re.get(R);it.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),re.get(R.texture).__webglTexture=K,re.get(R.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ht,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let ht=re.get(R);ht.__webglFramebuffer=K,ht.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,ht=0){Z=R,X=K,N=ht;let it=null,at=!1,Gt=!1;if(R){let It=re.get(R);if(It.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(Y.FRAMEBUFFER,It.__webglFramebuffer),ct.copy(R.viewport),Vt.copy(R.scissor),$t=R.scissorTest,Ct.viewport(ct),Ct.scissor(Vt),Ct.setScissorTest($t),Q=-1;return}else if(It.__webglFramebuffer===void 0)ye.setupRenderTarget(R);else if(It.__hasExternalTextures)ye.rebindTextures(R,re.get(R.texture).__webglTexture,re.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ae=R.depthTexture;if(It.__boundDepthTexture!==Ae){if(Ae!==null&&re.has(Ae)&&(R.width!==Ae.image.width||R.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(R)}}let qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Gt=!0);let oe=re.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(oe[K])?it=oe[K][ht]:it=oe[K],at=!0):R.samples>0&&ye.useMultisampledRTT(R)===!1?it=re.get(R).__webglMultisampledFramebuffer:Array.isArray(oe)?it=oe[ht]:it=oe,ct.copy(R.viewport),Vt.copy(R.scissor),$t=R.scissorTest}else ct.copy(he).multiplyScalar(vt).floor(),Vt.copy(_e).multiplyScalar(vt).floor(),$t=be;if(ht!==0&&(it=F),Ct.bindFramebuffer(Y.FRAMEBUFFER,it)&&Ct.drawBuffers(R,it),Ct.viewport(ct),Ct.scissor(Vt),Ct.setScissorTest($t),at){let It=re.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+K,It.__webglTexture,ht)}else if(Gt){let It=K;for(let qt=0;qt<R.textures.length;qt++){let oe=re.get(R.textures[qt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+qt,oe.__webglTexture,ht,It)}}else if(R!==null&&ht!==0){let It=re.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,It.__webglTexture,ht)}Q=-1};function Yl(R){let K=re.get(R);return(K.__readFormat!==R.format||K.__readType!==R.type)&&(K.__readFormat=R.format,K.__readType=R.type,K.__formatReadable=Te.textureFormatReadable(R.format),K.__typeReadable=Te.textureTypeReadable(R.type)),K}this.readRenderTargetPixels=function(R,K,ht,it,at,Gt,Qt,It=0){if(!(R&&R.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=re.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qt!==void 0&&(qt=qt[Qt],Array.isArray(qt)&&(qt=qt[0])),qt){Ct.bindFramebuffer(Y.FRAMEBUFFER,qt);try{let oe=R.textures[It],Ae=oe.format,We=oe.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+It);let te=Yl(oe);if(te.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-it&&ht>=0&&ht<=R.height-at&&Y.readPixels(K,ht,it,at,Rt.convert(Ae),Rt.convert(We),Gt)}finally{let oe=Z!==null?re.get(Z).__webglFramebuffer:null;Ct.bindFramebuffer(Y.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(R,K,ht,it,at,Gt,Qt,It=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=re.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qt!==void 0&&(qt=qt[Qt],Array.isArray(qt)&&(qt=qt[0])),qt)if(K>=0&&K<=R.width-it&&ht>=0&&ht<=R.height-at){Ct.bindFramebuffer(Y.FRAMEBUFFER,qt);let oe=R.textures[It],Ae=oe.format,We=oe.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+It);let te=Yl(oe);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ge),Y.bufferData(Y.PIXEL_PACK_BUFFER,Gt.byteLength,Y.STREAM_READ),Y.readPixels(K,ht,it,at,Rt.convert(Ae),Rt.convert(We),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Cn=Z!==null?re.get(Z).__webglFramebuffer:null;Ct.bindFramebuffer(Y.FRAMEBUFFER,Cn);let hn=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await w0(Y,hn,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ge),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Gt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Ge),Y.deleteSync(hn),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,ht=0){let it=Math.pow(2,-ht),at=Math.floor(R.image.width*it),Gt=Math.floor(R.image.height*it),Qt=K!==null?K.x:0,It=K!==null?K.y:0;ye.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ht,0,0,Qt,It,at,Gt),Ct.unbindTexture()},this.copyTextureToTexture=function(R,K,ht=null,it=null,at=0,Gt=0){let Qt,It,qt,oe,Ae,We,te,Ge,Cn,hn=R.isCompressedTexture?R.mipmaps[Gt]:R.image;if(ht!==null)Qt=ht.max.x-ht.min.x,It=ht.max.y-ht.min.y,qt=ht.isBox3?ht.max.z-ht.min.z:1,oe=ht.min.x,Ae=ht.min.y,We=ht.isBox3?ht.min.z:0;else{let He=Math.pow(2,-at);Qt=Math.floor(hn.width*He),It=Math.floor(hn.height*He),R.isDataArrayTexture?qt=hn.depth:R.isData3DTexture?qt=Math.floor(hn.depth*He):qt=1,oe=0,Ae=0,We=0}it!==null?(te=it.x,Ge=it.y,Cn=it.z):(te=0,Ge=0,Cn=0);let on=Rt.convert(K.format),Nn=Rt.convert(K.type),Jt;K.isData3DTexture?(ye.setTexture3D(K,0),Jt=Y.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ye.setTexture2DArray(K,0),Jt=Y.TEXTURE_2D_ARRAY):(ye.setTexture2D(K,0),Jt=Y.TEXTURE_2D),Ct.activeTexture(Y.TEXTURE0),Ct.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,K.flipY),Ct.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Ct.pixelStorei(Y.UNPACK_ALIGNMENT,K.unpackAlignment);let Ce=Ct.getParameter(Y.UNPACK_ROW_LENGTH),Ie=Ct.getParameter(Y.UNPACK_IMAGE_HEIGHT),si=Ct.getParameter(Y.UNPACK_SKIP_PIXELS),Gn=Ct.getParameter(Y.UNPACK_SKIP_ROWS),na=Ct.getParameter(Y.UNPACK_SKIP_IMAGES);Ct.pixelStorei(Y.UNPACK_ROW_LENGTH,hn.width),Ct.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,hn.height),Ct.pixelStorei(Y.UNPACK_SKIP_PIXELS,oe),Ct.pixelStorei(Y.UNPACK_SKIP_ROWS,Ae),Ct.pixelStorei(Y.UNPACK_SKIP_IMAGES,We);let cr=R.isDataArrayTexture||R.isData3DTexture,Nr=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let He=re.get(R),Xn=re.get(K),pi=re.get(He.__renderTarget),mn=re.get(Xn.__renderTarget);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,pi.__webglFramebuffer),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let Hn=0;Hn<qt;Hn++)cr&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,re.get(R).__webglTexture,at,We+Hn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,re.get(K).__webglTexture,Gt,Cn+Hn)),Y.blitFramebuffer(oe,Ae,oe+Qt,Ae+It,te,Ge,te+Qt,Ge+It,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(at!==0||R.isRenderTargetTexture||re.has(R)){let He=re.get(R),Xn=re.get(K);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,D),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,H);for(let pi=0;pi<qt;pi++)cr?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,He.__webglTexture,at,We+pi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,He.__webglTexture,at),Nr?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xn.__webglTexture,Gt,Cn+pi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Xn.__webglTexture,Gt),at!==0?Y.blitFramebuffer(oe,Ae,oe+Qt,Ae+It,te,Ge,te+Qt,Ge+It,Y.COLOR_BUFFER_BIT,Y.NEAREST):Nr?Y.copyTexSubImage3D(Jt,Gt,te,Ge,Cn+pi,oe,Ae,Qt,It):Y.copyTexSubImage2D(Jt,Gt,te,Ge,oe,Ae,Qt,It);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Nr?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Jt,Gt,te,Ge,Cn,Qt,It,qt,on,Nn,hn.data):K.isCompressedArrayTexture?Y.compressedTexSubImage3D(Jt,Gt,te,Ge,Cn,Qt,It,qt,on,hn.data):Y.texSubImage3D(Jt,Gt,te,Ge,Cn,Qt,It,qt,on,Nn,hn):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Gt,te,Ge,Qt,It,on,Nn,hn.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Gt,te,Ge,hn.width,hn.height,on,hn.data):Y.texSubImage2D(Y.TEXTURE_2D,Gt,te,Ge,Qt,It,on,Nn,hn);Ct.pixelStorei(Y.UNPACK_ROW_LENGTH,Ce),Ct.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ie),Ct.pixelStorei(Y.UNPACK_SKIP_PIXELS,si),Ct.pixelStorei(Y.UNPACK_SKIP_ROWS,Gn),Ct.pixelStorei(Y.UNPACK_SKIP_IMAGES,na),Gt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Y.generateMipmap(Jt),Ct.unbindTexture()},this.initRenderTarget=function(R){re.get(R).__webglFramebuffer===void 0&&ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ye.setTextureCube(R,0):R.isData3DTexture?ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ye.setTexture2DArray(R,0):ye.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){X=0,N=0,Z=null,Ct.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var nu=class extends yr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new qn;t.deleteAttribute("uv");let e=new Gi({side:Zn}),i=new Gi,r=new jo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ue(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Pi(t,i,6),o=new Mn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ue(t,Ya(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ue(t,Ya(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ue(t,Ya(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ue(t,Ya(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ue(t,Ya(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new ue(t,Ya(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ya(n){return new vi({color:0,emissive:16777215,emissiveIntensity:n})}function qa(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new gn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in s){let d=vm(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let y=0;y<a[h].length;++y)u.push(a[h][y][f]);let p=vm(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function vm(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new In(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);o.setComponent(f+d,p,y)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}var pl=new q;function Vi(n,t,e,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;pl.copy(t),pl[i]=0,pl.normalize();let c=.5*a/(a+o),h=1-pl.angleTo(n)/l;return Math.sign(pl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var iu=class n extends qn{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new q,c=new q,h=new q(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,y=new q,g=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*s,d[m+1]=h.y*Math.sign(l.y)+c.y*s,d[m+2]=h.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),u[_+0]=Vi(y,c,"z","y",s,i),u[_+1]=1-Vi(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),u[_+0]=1-Vi(y,c,"z","y",s,i),u[_+1]=1-Vi(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),u[_+0]=1-Vi(y,c,"x","z",s,t),u[_+1]=Vi(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),u[_+0]=1-Vi(y,c,"x","z",s,t),u[_+1]=1-Vi(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),u[_+0]=1-Vi(y,c,"x","y",s,t),u[_+1]=1-Vi(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),u[_+0]=Vi(y,c,"x","y",s,t),u[_+1]=1-Vi(y,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var pn=(n,t,e)=>new q(n,t,e),Kt=(n,t={})=>new Gi(Object.assign({color:n,roughness:.62,metalness:0},t)),ve=(n,t,e,i=0,r=0,s=0)=>new qn(n,t,e).translate(i,r,s),_t=(n,t,e,i=.04)=>new iu(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),ut=(n,t,e,i=16)=>new Sn(n,t,e,i);function C(n,t,e,i=0,r=0,s=0,a=0,o=0,l=0){let c=new ue(t,e);return c.position.set(i,r,s),c.rotation.set(a,o,l),n.add(c),c}function rn(n){let t=new Zr;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function en(n,t,e=.05){return new Bs(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Li(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let s=new zs(r);return s.colorSpace=ai,s.anisotropy=4,i&&(s.wrapS=s.wrapT=Ta),s}function _m(n,t){let e=n.attributes.position,i=n.attributes.normal,r=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let a=Math.abs(i.getX(s)),o=Math.abs(i.getY(s)),l=Math.abs(i.getZ(s)),c=e.getX(s),h=e.getY(s),d=e.getZ(s),f,u;l>=a&&l>=o?(f=c,u=h):o>=a?(f=c,u=d):(f=d,u=h),r[s*2]=f*t,r[s*2+1]=u*t}return n.setAttribute("uv",new In(r,2)),n}function Ue(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(t.clone().multiply(r.matrixWorld)),e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(s),r.geometry.dispose()});let i=new Bt;return e.forEach((r,s)=>{let a=qa(r);s.userData.kutuUv&&_m(a,s.userData.kutuUv);let o=new ue(a,s);o.castShadow=!s.transparent,o.receiveShadow=!s.transparent,i.add(o)}),i}function Mi(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var j={celik:Kt(7370879,{roughness:.42,metalness:.45}),koyu:Kt(3883335,{roughness:.6,metalness:.25}),siyah:Kt(1908771,{roughness:.8}),lastik:Kt(2369322,{roughness:.92}),krom:Kt(11450044,{roughness:.35,metalness:.6}),pirinc:Kt(13279562,{roughness:.42,metalness:.5}),isin:Kt(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Kt(15327156,{roughness:.35}),stop:Kt(10238768,{roughness:.4}),kirmizi:Kt(11883066),bez:Kt(8024137,{roughness:.95}),beyaz:Kt(14015198,{roughness:.5}),pervane:new Pn({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})};var Mm={t1:{r:["#EDF2F5","#C9D3DA","#74838E","#94A3AD"]},t2:{r:["#DDBF86","#B98F55","#6E5130","#8E6A3C"]},t3:{r:["#6E9A86","#3F6B5B","#1F3D36","#2F5348"]},t4:{r:["#7A8793","#4B5763","#252D35","#36424D"]},t5:{r:["#8C5A48","#5E3A31","#2E1D1A","#40302D"]}},Sm=[null,[[-.62,-.7],[-.34,-1],[.1,-.96],[.74,-.16],[.74,.16],[.1,.96],[-.34,1],[-.62,.7]],[[-.86,-.6],[-.52,-.88],[.18,-.92],[.6,-.4],[.6,.4],[.18,.92],[-.52,.88],[-.86,.6]],[[-.56,-.5],[-.28,-.98],[.26,-.98],[.56,-.5],[.56,.5],[.26,.98],[-.28,.98],[-.56,.5]],[[-.8,-.96],[-.46,-1.14],[.3,-.84],[.82,-.2],[.82,.2],[.3,.84],[-.46,1.14],[-.8,.96]],[[-.74,-.98],[-.4,-1.2],[.3,-1.2],[.68,-.62],[.68,.62],[.3,1.2],[-.4,1.2],[-.74,.98]]],Si=Kt(12083502,{roughness:.55}),Ks=Kt(13081141,{roughness:.6}),yd=Kt(7244953,{roughness:.2,metalness:.4}),RT=Kt(9069112,{roughness:.9}),Ni=Kt(13607482,{roughness:.35,metalness:.6}),Ze=Math.PI,ei=[-1,1];function bm(n,t,e){let{eg0:i,g:r,q:s,kule:a,ic:o,E:l,on:c,ar:h,yb:d,yt:f,hh:u,tw:p,th:y,e2:g,B:m,gv:_}=n,A=e||{},b=[],I=n.ex,M=l+.06+I,x=(k,F,D,H,X,N=0)=>{C(k,ut(X,X*.8,X*1.1,16),j.siyah,F,D,H,0,0,-Ze/2+N),C(k,ut(X*.84,X*.84,.03,16),j.far,F+X*.56*Math.cos(N),D+X*.56*Math.sin(N),H,0,0,-Ze/2+N)},S=(k,F,D,H,X,N,Z)=>{let Q=new Bt;X(Q);let lt=Ue(Q);return lt.position.set(F,D,H),k.add(lt),b.push([lt,N,Z||"y"]),lt},O=0;if(t===1&&(ei.forEach(k=>{A.db||C(r,en(rn([[0,0],[.7,0],[.95,.12],[1.12,.36],[1.06,.39],[.9,.18],[.68,.07],[0,.07]]),.34,.02),Si,c-.2,.04,k*(l-.95)),A.db||C(r,ut(.035,.035,.6,10),j.krom,c+.16,.34,k*(l-.95),0,0,.5),C(r,_t(1.7,.05,.12,.02),Si,-.35,f+.12,k*(l-.1)),C(r,_t(1.7,.05,.12,.02),Si,-.35,f+.12,k*(l-.26)),[-.6,.6].forEach(F=>C(r,_t(.08,.16,.4,.02),j.siyah,-.35+F,f+.08,k*(l-.18))),[0,1,2].forEach(F=>C(s,_t(.3,.035,.02,.005),j.siyah,p*(.02+F*.05),y*(.5+F*.12),k*g*(.99-F*.05),k*-.3,0,.9))}),C(s,en(rn([[0,0],[.5,0],[.32,.26],[0,.26]]),g*.9,.03),m.koyu,-p*.08,y-.02,g*.12),C(s,_t(.03,.14,g*.72,.01),yd,p*.29,y+.13,g*.12,0,0,.6),[-.5,.5].forEach(k=>C(r,ut(.13,.13,.5,16),j.krom,h-.04,d+u*.9,k*l*.6,Ze/2,0,0))),t===2){ei.forEach(H=>{for(let X=0;X<4;X++)C(r,_t(.34,.46,.17,.04),X%2?Si:m.acik,h+.6+X*.42,d+.3,H*(M+.02)),C(r,ut(.04,.04,.07,8),j.siyah,h+.7+X*.42,d+.56,H*(M+.02));C(r,_t(2.4,.05,.05,.01),j.koyu,h+1.2,d+.3,H*(M+.13)),C(r,en(rn([[0,0],[1.1,0],[.9,-.42],[.1,-.42]]),.05,.01),m.koyu,c-1.3,d-.02,H*(M+.05))});let k=-p*.72,F=y*.8,D=2.2;for(let H=0;H<6;H++){let X=.17-H*.017,N=.34;C(s,_t(N,X*2,X*2.2,.05),H%2?m.koyu:m.ana,k+Math.cos(D)*N/2,F+Math.sin(D)*N/2,0,0,0,D),C(s,ut(X*.95,X*.95,X*2.5,12),j.koyu,k,F,0,Ze/2),k+=Math.cos(D)*N,F+=Math.sin(D)*N,D-=.46}C(s,new dn(.09,.34,12),j.krom,k+.12,F-.06,0,0,0,-Ze/2-.5),C(s,_t(.2,.16,.26,.03),j.siyah,k-.02,F+.05,0),x(s,k+.1,F+.08,0,.07),O=1.1,C(s,ut(.15,.15,g*1.5,12),j.bez,-p*.9,.36,0,Ze/2)}t===3&&(ei.forEach(k=>{C(r,new vr(.2,2.9,6,16).rotateZ(Ze/2),m.acik,-.1,d+.3,k*(M+.02)),[-1.1,0,1.1].forEach(F=>C(r,ut(.212,.212,.07,18),j.koyu,-.1+F,d+.3,k*(M+.02),0,0,Ze/2)),C(r,new Fn(.3,.05,8,24),j.koyu,h-.3,.62,k*l*.5,0,Ze/2,0),C(r,_t(.34,.07,.07,.02),j.celik,h-.16,.62,k*l*.5),S(o,h-.3,.62,k*l*.5,F=>{C(F,ut(.06,.03,.14,12),j.pirinc,-.02,0,0,0,0,Ze/2);for(let D=0;D<3;D++){let H=D*2.0944;C(F,_t(.03,.24,.13,.01),j.pirinc,0,Math.cos(H)*.14,Math.sin(H)*.14,H,.5,0)}},1,"yol");for(let F=0;F<5;F++)C(r,new dn(.06,.2,8),j.beyaz,c-.02-F*.02,d-.02,k*(.18+F*.24),0,0,Ze);C(s,new bn(.17,16,12),m.koyu,p*.36,y*.96,k*g*.5),C(s,new bn(.1,14,10),Ks,p*.42,y*1,k*g*.54)}),C(r,_t(.07,.62,2*l-.2,.03),m.koyu,c-.55,f+.1,0,0,0,.42),[-.5,0,.5].forEach(k=>C(r,_t(.05,.5,.07,.01),j.koyu,c-.49,f+.1,k*l,0,0,.42)),C(s,ut(.09,.09,1.3,14),m.koyu,-p*.5,y+.5,-g*.62),C(s,ut(.09,.09,.34,14),m.koyu,-p*.43,y+1.14,-g*.62,0,0,Ze/2),C(s,new Fn(.17,.05,8,18),Si,-p*.62,y*.5,g*.7,0,Ze/2,0),O=1.2),t===4&&(ei.forEach(k=>{C(s,en(rn([[-.5,0],[.5,0],[.1,.5],[-.5,.62]]),.07,.02),m.ana,-p*.42,y*.8,k*g*1,k*.5,0,0),C(s,_t(.5,.05,.09,.01),Si,-p*.44,y*.8+.5,k*(g*1+.27),k*.5,0,0),C(s,_t(.95,.36,.34,.05),m.koyu,p*0,y*.48,k*(g*1+.2)),[-.08,.08].forEach(F=>[-.08,.08].forEach(D=>{C(s,ut(.06,.06,.04,12),j.siyah,p*0+.49,y*.48+F,k*(g*1+.2)+D,0,0,Ze/2),C(s,new dn(.05,.12,12),Si,p*0+.53,y*.48+F,k*(g*1+.2)+D,0,0,-Ze/2)})),C(r,en(rn([[0,0],[.9,0],[.55,.42],[0,.42]]),.5,.04),m.koyu,h+.15,f-.02,k*l*.6),C(r,_t(.05,.26,.38,.02),j.siyah,h+.88,f+.16,k*l*.6,0,0,.7)}),C(s,new bn(.34,20,14,0,7,0,1.6).scale(1.5,.75,1),yd,p*.22,y-.02,0),C(s,_t(.95,.03,.05,.01),j.koyu,p*.22,y+.23,0),[0,1,2,3].forEach(k=>C(r,_t(.44,.05,.16,.01),Ks,c-i*.5+.03,d+u*.5,(k-1.5)*.52,0,0,-Math.atan2(u,i))),O=.5),t===5&&(ei.forEach(k=>{let F=p*.4,D=y*.95,H=2.5;for(let X=0;X<5;X++){let N=.12-X*.021;C(s,ut(N*.8,N,.28,14),X>2?Ni:j.koyu,F+Math.cos(H)*.13,D+Math.sin(H)*.13,k*g*.7,0,0,H-Ze/2),C(s,new bn(N*.98,12,8),X>2?Ni:j.koyu,F,D,k*g*.7),F+=Math.cos(H)*.26,D+=Math.sin(H)*.26,H-=.3}for(let X=0;X<3;X++)C(s,en(rn([[-.2,0],[.22,0],[-.16,.42-X*.05]]),.09,.02),Ni,-p*.2-X*.36,y*.9,k*g*.8,k*.35,0,0);C(r,en(rn([[0,0],[.75,-.1],[.95,.16],[.6,.3],[0,.42]]),.28,.05),m.koyu,c-.35,d-.32,k*(l-.62)),[.35,.6,.82].forEach((X,N)=>C(r,new dn(.065,.24,8),j.beyaz,c-.35+X,d-.02-N*.05,k*(l-.62))),x(r,c-i*.6,d+u*.72,k*l*.44,.13,.5),[0,.24].forEach(X=>{C(r,ut(.1,.1,.8,14),j.koyu,h+.26+X,f+.32,k*(l-.2)),C(r,ut(.125,.125,.12,14),Ni,h+.26+X,f+.68,k*(l-.2))});for(let X=0;X<4;X++)C(r,en(rn([[-.26,0],[.26,0],[.2,-.5],[0,-.66],[-.2,-.5]]),.08,.02),X%2?m.ana:m.koyu,h+.7+X*.95,d+.12,k*(M+.1))}),C(r,ut(.08,.1,.4,12),Ks,h+.5,f+.2,0),C(r,_t(1,.12,.12,.02),Ks,h+.1,f+.44,0,0,0,-.35),C(r,ut(.02,.02,.5,6),j.siyah,h-.34,f+.34,0),C(r,new Fn(.08,.025,8,14,4.6),j.celik,h-.34,f+.06,0),O=.7);let L=null;if(A.db){let k=new Bt,F=2*M+.34,D=c+.62-(c-.35),H=A.db,X=[[.1,0],[.02,.3],[0,.55],[.06,.82],[.14,.98],[.2,.96],[.12,.8],[.07,.55],[.09,.3],[.18,.02]];if(C(k,en(rn(X.map(([N,Z])=>[N+.1,Z])),F,.015),H>2?m.ana:j.celik,D,-.36,0),C(k,_t(.09,.1,F,.02),j.krom,D+.22,-.34,0),ei.forEach(N=>{C(k,_t(D+.1,.13,.13,.03),m.koyu,D/2,-.06,N*(l-.62)),C(k,ut(.1,.1,.2,14),j.koyu,0,-.06,N*(l-.62),Ze/2)}),[-.36,0,.36].forEach(N=>C(k,_t(.07,.8,.09,.02),m.koyu,D+.08,.08,N*F)),H>1){ei.forEach(Z=>{C(k,ut(.065,.065,.5,12),Ks,D*.35,.18,Z*(l-.62),0,0,-1.1),C(k,ut(.038,.038,.55,12),j.krom,D*.66,.04,Z*(l-.62),0,0,-1.1)});let N=9;for(let Z=0;Z<N;Z++)C(k,en(rn([[0,0],[.24,-.06],[.24,-.02],[.02,.14]]),.13,.015),j.krom,D+.2,-.34,(Z/(N-1)-.5)*(F-.2));for(let Z=0;Z<6;Z++)C(k,_t(.03,.12,F/12,.005),Z%2?j.siyah:Ks,D+.27,.56,(Z-2.5)*F/6)}H>2&&(ei.forEach(N=>{C(k,en(rn(X.map(([Z,Q])=>[Z+.1,Q*1.06])),.6,.015),m.koyu,D+.14,-.38,N*(F/2+.22),0,N*-.55,0),x(k,D+.16,.78,N*F*.3,.11),C(k,_t(.05,.05,.5,.01),Ni,D+.3,.63,N*F*.16),C(k,en(rn([[0,0],[.5,-.05],[0,.22]]),.12,.02),Ni,D+.2,.1,N*F*.26)}),C(k,_t(.05,.3,F*.5,.01),j.koyu,D+.2,.75,0),[-2,-1,0,1,2].forEach(N=>C(k,_t(.07,.22,.05,.01),j.krom,D+.21,.75,N*F*.1))),L=Ue(k),L.position.set(c-.35,.5,0),o.add(L)}if(A.zh){let k=A.zh,F=d+.16,D=7,H=(n.L-.9)/D;ei.forEach(N=>{let Z=N*(M+(t===2||t===3?.27:.13));if(k===1){for(let Q=0;Q<4;Q++)C(r,_t(n.L-.7,.045,.045,.01),j.celik,0,F+Q*.13,Z);for(let Q=0;Q<6;Q++)C(r,_t(.05,.5,.06,.01),j.koyu,h+.5+Q*(n.L-1)/5,F+.2,Z-N*.03)}else for(let Q=0;Q<D;Q++)for(let lt=0;lt<2;lt++){let ct=h+.45+(Q+.5)*H;C(r,_t(H-.05,.25,.13,.03),k>2&&(Q+lt)%2?m.acik:m.koyu,ct,F+.02+lt*.28,Z,N*-.12,0,0),k>2?C(r,_t(H-.16,.04,.03,.01),Ni,ct,F+.02+lt*.28,Z+N*.07,N*-.12,0,0):C(r,ut(.025,.025,.03,8),j.celik,ct,F+.02+lt*.28,Z+N*.07,Ze/2)}for(let Q=0;Q<2+k;Q++)C(s,_t(.28,.2,.13,.03),k>2?m.acik:m.koyu,p*.3-Q*.31,y*.36,N*(g*(t===4?.9:.86+Q*.055)+.14),0,N*(Q<1?.75:0),0)});let X=5;for(let N=0;N<X;N++)C(r,_t(.3,.11,l*.34,.03),k>2?m.acik:j.koyu,c-i*.46+.02,d+u*.46,(N-2)*l*.37,0,0,-Math.atan2(u,i));if(k>1)for(let N=0;N<7;N++)C(r,_t(.04,u*.75,.04,.01),j.celik,h-.42,d+u*.5,(N/6-.5)*l*1.7);k>1&&[.18,.82].forEach(N=>C(r,_t(.05,.05,l*1.8,.01),j.koyu,h-.42,d+u*N,0)),k>2&&(C(r,en(rn([[0,0],[.34,.16],[.24,.5],[0,.62],[-.24,.5],[-.34,.16]]),.09,.03),Ni,h-.48,d+u*.2,0,0,Ze/2,0),C(r,en(rn([[0,.06],[.27,.19],[.19,.46],[0,.55],[-.19,.46],[-.27,.19]]),.1,.02),m.ana,h-.5,d+u*.2,0,0,Ze/2,0))}if(A.pj){let k=A.pj,F=p*.2,D=y+.2;k<3&&ei.slice(0,k).forEach(H=>{C(s,_t(.12,.3,.12,.02),j.koyu,F,D-.06,H*g*.56),x(s,F+.06,D+.14,H*g*.56,.17),C(s,_t(.2,.05,.4,.02),m.koyu,F+.04,D+.34,H*g*.56)}),k>1&&(C(s,_t(.34,.26,.34,.04),m.koyu,F-.02,D+.02,0),C(s,ut(.09,.09,.04,16),yd,F+.17,D+.04,.07,0,0,Ze/2),C(s,ut(.05,.05,.04,12),j.isin,F+.17,D+.04,-.08,0,0,Ze/2)),k>2&&(C(s,_t(.12,.08,g*1.5,.02),j.koyu,F,D+.3,0),[-.62,-.22,.22,.62].forEach(H=>{x(s,F+.08,D+.44,H*g,.15),C(s,new Fn(.155,.022,8,20),Ni,F+.17,D+.44,H*g,0,Ze/2,0)}),ei.forEach(H=>C(s,_t(.08,.4,.08,.02),j.koyu,F,D+.1,H*g*.66))),O=Math.max(O,.8)}if(A.mt){let k=A.mt,F=d+u*.52;if(ei.forEach(D=>{let H=D*l*.68;if(C(r,ut(.1,.1,.62+k*.1,16),k>2?j.krom:j.koyu,h-.12,f+.24,H),C(r,ut(.13,.12,.12,16),k>2?Ni:j.celik,h-.12,f+.52+k*.05,H),C(r,ut(.085,.085,.13,14),j.siyah,h-.12,f+.525+k*.05,H),C(r,ut(.09,.09,.36,14),k>2?j.krom:j.koyu,h+.02,f-.02,H,0,0,Ze/2),k>1)for(let X=0;X<4;X++)C(r,ut(.135,.135,.025,16),j.celik,h-.12,f+.08+X*.09,H)}),k>1&&(k>2?[-.36,.36]:[0]).forEach(D=>{let H=D*l,X=k>2?.27:.32;C(r,ut(X+.07,X+.05,.3,24,1),m.koyu,h-.14,F,H,0,0,Ze/2),C(r,ut(X,X,.31,24),j.siyah,h-.15,F,H,0,0,Ze/2),C(r,new Fn(X+.03,.04,8,26),k>2?Ni:j.celik,h-.3,F,H,0,Ze/2,0),S(o,h-.31,F,H,N=>{C(N,ut(.07,.05,.08,12),j.celik,0,0,0,0,0,Ze/2);for(let Z=0;Z<5;Z++){let Q=Z*1.2566;C(N,_t(.02,X*.8,X*.34,.008),j.koyu,0,Math.cos(Q)*X*.52,Math.sin(Q)*X*.52,Q,.5,0)}},1.7,"x")}),k>2){C(r,_t(.5,.2,l*.5,.05),j.krom,h+.5,f+.12,0);for(let D=0;D<6;D++)C(r,ut(.045,.045,.44,10),D%2?Ni:j.krom,h+.5,f+.24,(D-2.5)*l*.17,0,0,Ze/2-.5)}}if(A.rd){let k=A.rd,F=-p*.5,D=g*.66,H=y+.06;C(s,ut(.05,.08,.7+k*.12,12),j.koyu,F,H+.3,D),C(s,ut(.13,.15,.12,16),j.celik,F,H+.02,D);let X=H+.68+k*.06;S(a,F,X,D,N=>{if(C(N,ut(.09,.09,.12,14),j.siyah),k===1)C(N,_t(.12,.16,.8,.03),j.beyaz,.02,.12,0),C(N,_t(.02,.05,.7,.005),Si,.09,.12,0);else{let Z=[[.001,0],[.16,.02],[.32,.09],[.44,.2],[.46,.19],[.33,.06],[.17,-.015],[.001,-.03]].map(([Q,lt])=>new bt(Q,lt));C(N,new Gs(Z,24),j.beyaz,.04,.34,0,0,0,-1.2),C(N,ut(.018,.018,.4,8),j.koyu,.2,.4,0,0,0,-1.2),C(N,new bn(.05,12,10),Si,.38,.47,0),C(N,_t(.1,.36,.1,.02),j.koyu,-.02,.16,0)}k>2&&(ei.forEach(Z=>{C(N,_t(.06,.44,.26,.02),m.koyu,-.06,.3,Z*.52,0,Z*.3,0);for(let Q=0;Q<3;Q++)C(N,_t(.02,.09,.2,.01),j.isin,-.02,.18+Q*.12,Z*.52,0,Z*.3,0)}),C(N,new Fn(.45,.02,8,30),Ni,.11,.4,0,0,Ze/2,.36))},.9,"y"),k>1&&C(s,_t(.34,.22,.3,.03),m.koyu,F+.1,H+.08,D-.36),O=Math.max(O,k>1?1.2:.95)}let V=n.kit;return V==="zincir"&&ei.forEach(k=>{for(let F=0;F<9;F++)C(r,new Fn(.1,.03,6,12),F%2?Si:j.krom,h+.3+F*(n.L-.6)/8,d+.05,k*(M+.17),F%2?Ze/2:0,0,0);C(r,new Fn(.26,.05,8,18),Si,h+.5,f+.1,k*l*.5,Ze/2,0,0)}),V==="filtre"&&ei.forEach(k=>{C(r,ut(.26,.26,.66,20),Ks,h+.5,f+.33,k*l*.46);for(let F=0;F<5;F++)C(r,ut(.275,.275,.05,20),j.koyu,h+.5,f+.1+F*.12,k*l*.46);C(r,ut(.32,.28,.12,20),j.celik,h+.5,f+.7,k*l*.46)}),V==="snorkel"&&(C(r,ut(.12,.12,1.7,16),Si,h+.36,f+.85,l*.62),C(r,new Fn(.24,.12,10,16,Ze).rotateY(Ze/2),Si,h+.36,f+1.7,l*.62-.24),[.4,.9,1.4].forEach(k=>C(r,ut(.15,.15,.07,16),j.koyu,h+.36,f+k,l*.62)),ei.forEach(k=>C(r,new Fn(.3,.1,8,20),k>0?j.beyaz:Si,h-.2,d+u*.85,k*l*.62,0,Ze/2,0)),O=Math.max(O,1.6)),{tepe:O,bic:L,adim(k,F){b.forEach(([D,H,X])=>{X==="y"?D.rotation.y=F*H:D.rotation.x=X==="yol"?k*1.6:F*H})}}}function Em(n,t,e,i,r){let s=n.length,a=[0],o=0;for(let f=0;f<s;f++){let u=n[f],p=n[(f+1)%s];o+=Math.hypot(p[0]-u[0],p[1]-u[1]),a.push(o)}let l=Math.round(o/.42),c=new Bt;C(c,_t(.09,.12,t*.96,.02),r>1?j.celik:j.lastik,0,.03,0),r>1&&ei.forEach(f=>C(c,en(rn([[-.06,0],[.06,0],[0,.15]]),.06,.01),j.krom,0,.07,f*t*.32)),r>2&&C(c,_t(.1,.05,t*.3,.01),Si,0,.09,0);let h=Ue(c).children.map(f=>{let u=new Pi(f.geometry,f.material,l*2);return u.castShadow=!1,u.receiveShadow=!0,u.frustumCulled=!1,u}),d=new Mn;return{L:h,adim(f){for(let u=0;u<l;u++){let p=((u/l*o-f)%o+o)%o,y=0;for(;y<s-1&&a[y+1]<p;)y++;let g=n[y],m=n[(y+1)%s],_=a[y+1]-a[y]||1,A=(p-a[y])/_,b=(m[0]-g[0])/_,I=(m[1]-g[1])/_;ei.forEach((M,x)=>{d.position.set(g[0]+b*A*_+I*.01,g[1]+I*A*_-b*.01,M*e),d.rotation.set(0,0,Math.atan2(I,b)+(i?Ze:0)),d.updateMatrix(),h.forEach(S=>S.setMatrixAt(u*2+x,d.matrix))})}h.forEach(u=>{u.instanceMatrix.needsUpdate=!0})}}}var vd={};function qM(n,t){if(vd[t])return vd[t];let e=(n.BOYA[t]||Mm[t]).r,i=n.rng(41+t.length*7),r=Li(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,h=i()*256,d=16+i()*32,f=9+i()*15,u=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(y=>{o.beginPath(),o.ellipse(c+p,h+y,d,f,u,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,h+y+f*.7,d*.6,f*.9,u+1,0,7),o.fill()}))}o.globalAlpha=1},!0),s=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Kt(16777215,Object.assign({map:r},s));return a.userData.kutuUv=.42,vd[t]={ana:a,koyu:Kt(new ne(e[2]).lerp(new ne(e[1]),.35),s),acik:Kt(e[0],s)}}function ZM(n,t,e){let i=[],r=n.length,s=0,a=[0];for(let u=0;u<r;u++){let p=n[u],y=n[(u+1)%r];s+=Math.hypot(y[0]-p[0],y[1]-p[1]),a.push(s)}let o=Math.round(s/.62),l=n.map((u,p)=>{let y=n[(p+r-1)%r],g=n[(p+1)%r],m=g[0]-y[0],_=g[1]-y[1],A=Math.hypot(m,_);return[_/A,-m/A]}),c=[],h=[],d=(u,p,y,g,m,_,A,b)=>{[u,p,y,u,y,g].forEach(I=>c.push(...I)),h.push(m,A,_,A,_,b,m,A,_,b,m,b)};for(let u=0;u<r;u++){let p=(u+1)%r,y=n[u],g=n[p],m=[y[0]-l[u][0]*e,y[1]-l[u][1]*e],_=[g[0]-l[p][0]*e,g[1]-l[p][1]*e],A=a[u]/s*o,b=a[u+1]/s*o,I=t/2;d([y[0],y[1],I],[g[0],g[1],I],[g[0],g[1],-I],[y[0],y[1],-I],A,b,0,1),d([m[0],m[1],-I],[_[0],_[1],-I],[_[0],_[1],I],[m[0],m[1],I],A,b,0,1),d([m[0],m[1],I],[_[0],_[1],I],[g[0],g[1],I],[y[0],y[1],I],A,b,0,.12),d([y[0],y[1],-I],[g[0],g[1],-I],[_[0],_[1],-I],[m[0],m[1],-I],A,b,0,.12)}let f=new gn;return f.setAttribute("position",new ke(c,3)),f.setAttribute("uv",new ke(h,2)),f.computeVertexNormals(),f}function ru(n,t,e,i,r,s){let a=[];for(let o=0;o<=s;o++){let l=i+(r-i)*o/s;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function Tm(n,t,e,i){let r=n.length,s=[],a=(h,d,f)=>s.push(...h,...d,...f),o=n.map(h=>[h[0],e,h[1]]),l=t.map(h=>[h[0],i,h[1]]);for(let h=0;h<r;h++){let d=(h+1)%r;a(o[h],l[d],o[d]),a(o[h],l[h],l[d]),h>0&&h<r-1&&(a(l[0],l[h+1],l[h]),a(o[0],o[h],o[h+1]))}let c=new gn;return c.setAttribute("position",new ke(s,3)),c.setAttribute("uv",new ke(new Float32Array(s.length/3*2),2)),c.computeVertexNormals(),c}var Am={};function _d(n,t){let e=[.95,1.4,1.25,1.05,1.65,.75][t.tp||0],i=n.GOVDE[t.gv],r=t.gv,s=t.nm||0,a=t.sl||{},o=t.tp||0,l=t.pr||{},c=qM(n,o&&t.boya==="orman"?"t"+o:t.boya),h=1/50,d=i.L*h,f=i.hh*h*[1,.82,.74,.95,.8,1.1][t.tp||0],u=i.tw*h,p=i.th*h,y=1.05+r*.075,g=new Bt,m=new Bt;m.rotation.y=Math.PI/2,m.scale.setScalar(i.s),m.position.y=l.kp?.05+l.kp*.015:0,g.add(m);let _=new Bt,A=.78,b=A+f,I=d/2,M=-d/2,x=l.kp?.05+l.kp*.05:0,S=.5+r*.02+x,O=y-S/2+.06+x;C(_,en(rn([[M+.1,.34],[I-.45,.34],[I+.05,A-.08],[I-e,b],[M+.12,b],[M-.05,A]]),2*(y-S)+.1,.03),c.ana),C(_,en(rn([[M,A-.02],[I-.05,A-.02],[I-e,b],[M+.14,b]]),2*y-.12,.06),c.ana),[-1,1].forEach(G=>{C(_,_t(d+.16,.06,S+.12,.02),c.koyu,0,A,G*O),C(_,_t(.34,.05,S+.12,.02),c.koyu,I+.18,A-.09,G*O,0,0,-.55),C(_,_t(.3,.05,S+.12,.02),c.koyu,M-.17,A-.08,G*O,0,0,.55),C(_,ut(.1,.1,.08,14),j.siyah,I-.28,A+.16,G*(y-.26),0,0,-Math.PI/2),C(_,ut(.075,.075,.1,14),j.far,I-.26,A+.16,G*(y-.26),0,0,-Math.PI/2),C(_,_t(.06,.12,.2,.02),j.stop,M-.03,A+.14,G*(y-.22)),C(_,new Fn(.09,.028,8,14),j.celik,I+.02,.46,G*(y-S-.16),0,0,0),C(_,new Fn(.09,.028,8,14),j.celik,M+.02,.5,G*(y-S-.16))});for(let G=0;G<5;G++)C(_,_t(.05,.05,y*1.15,.015),j.koyu,M+.03,A+.08+G*f*.17,0);for(let G=0;G<6;G++)C(_,_t(.07,.04,y*1.1,.015),j.koyu,M+.3+G*.12,b+.015,0);if((r>=3?[-.2,.2]:[-.32]).forEach(G=>{C(_,ut(.085,.085,.36,14),j.koyu,M-.14,A-.1,G*y,0,0,Math.PI/2),C(_,ut(.062,.062,.37,12),j.siyah,M-.145,A-.1,G*y,0,0,Math.PI/2)}),r>=2&&[-1,1].forEach(G=>{C(_,_t(.42,.24,.26,.04),c.koyu,M+.34,A+.16,G*(y-.14))}),r>=3&&[-1,1].forEach(G=>{C(_,ut(.17,.17,.62,16),c.acik,M-.2,A+f*.62,G*y*.52,Math.PI/2,0,0),[-.2,.2].forEach(J=>C(_,ut(.178,.178,.04,16),j.koyu,M-.2,A+f*.62,G*y*.52+J,Math.PI/2,0,0))}),r>=5&&[-1,1].forEach(G=>{C(_,ut(.09,.09,.75,14),j.koyu,M+.2,b+.28,G*y*.72),C(_,ut(.11,.11,.1,14),j.celik,M+.2,b+.62,G*y*.72),C(_,ut(.07,.07,.11,12),j.siyah,M+.2,b+.625,G*y*.72)}),C(_,ut(.025,.025,.9,8),j.bez,-.1,b+.03,y*.8,0,0,Math.PI/2),C(_,_t(.24,.03,.17,.01),j.celik,.44,b+.03,y*.8),C(_,ut(.03,.03,1.3,8),j.koyu,-.1,b+.03,-y*.8,0,0,Math.PI/2),C(_,ut(.2,.23,.08,16),c.koyu,I-e-.11,b+.03,-y*.35),C(_,_t(.1,.09,.26,.02),j.siyah,I-e+.03,b+.05,-y*.35),r>=2){let G=r+1,J=(d-.36)/G,Et=r>=4?.44:.32;[-1,1].forEach(kt=>{for(let dt=0;dt<G;dt++){let pt=M+.18+(dt+.5)*J;C(_,_t(J-.05,Et,.07,.025),c.ana,pt,A-Et/2+.02,kt*(y+.12+x)),[-1,1].forEach(Dt=>C(_,ut(.026,.026,.03,8),j.celik,pt+Dt*(J/2-.09),A-.06,kt*(y+.16+x),Math.PI/2,0,0))}})}if(r>=4){[-1,1].forEach(G=>{for(let J=0;J<r+1;J++)C(_,_t(.3,.2,.12,.03),c.koyu,M+.75+J*((d-1.9)/r),A+.2,G*(y+0))});for(let G=-2;G<=2;G++)C(_,_t(.26,.1,y*.3,.03),c.koyu,I-e*.52,A+f*.56,G*y*.33,0,0,-Math.atan2(f,e))}if(r>=6&&!l.db&&!o){C(_,en(rn([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*y+.4,.02),j.celik,I,0,0);for(let G=-3;G<=3;G++)C(_,en(rn([[0,0],[.34,0],[0,.2]]),.1,.02),j.krom,I+.42,.06,G*y*.31);[-1,1].forEach(G=>C(_,_t(.5,.1,.1,.02),j.koyu,I-.02,.5,G*y*.5))}let V=.27,k=.09,F=I-.12,D=M+.12,H=A-.13,X=[...ru(F-V-.02,H-V*.86,V,Math.PI/2,-.7,6),...ru(F-.62,.12,.12,-.7,-Math.PI/2,2),...ru(D+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...ru(D+V+.02,H-V*.86,V,-Math.PI+.7,-Math.PI*1.5,6)],N=Li(128,64,G=>{G.fillStyle="#363b3f",G.fillRect(0,0,128,64);for(let J=0;J<4;J++)G.fillStyle="#454b50",G.fillRect(J*32+4,0,22,64),G.fillStyle="#4b5156",G.fillRect(J*32+9,0,6,64),G.fillStyle="#31363a",G.fillRect(J*32+4,18,22,4),G.fillRect(J*32+4,42,22,4)},!0),Z=Kt(16777215,{map:N,roughness:.75,metalness:.2}),Q=ZM(X.reverse(),S,k),lt=l.kp?Em(X,S,O,0,l.kp):null;lt&&lt.L.forEach(G=>m.add(G));let ct=qa([Q.clone().translate(0,0,O),Q.translate(0,0,-O)]),Vt=new ue(ct,Z);Vt.castShadow=Vt.receiveShadow=!0,m.add(Vt);let $t=new Bt,ot=Math.min(.3,(d-1.2)/i.n*.52);C($t,ut(ot,ot,S*.86,20),j.lastik,0,0,0,Math.PI/2),C($t,ut(ot*.78,ot*.78,S*.9,20),c.koyu,0,0,0,Math.PI/2),C($t,ut(ot*.24,ot*.3,S*1.02,12),j.celik,0,0,0,Math.PI/2);for(let G=0;G<6;G++)C($t,ut(ot*.11,ot*.11,S*.94,8),j.siyah,Math.cos(G*1.047)*ot*.53,Math.sin(G*1.047)*ot*.53,0,Math.PI/2);let mt=[];for(let G=0;G<i.n;G++)[-1,1].forEach(J=>mt.push([D+.62+(F-D-1.24)*G/(i.n-1),.12+ot*.86,J*O,1]));[D+V+.02,F-V-.02].forEach(G=>[-1,1].forEach(J=>mt.push([G,H-V*.86,J*O,.62])));let Mt=Ue($t).children.slice().map(G=>{let J=new Pi(G.geometry,G.material,mt.length);return J.castShadow=!1,J.receiveShadow=!0,m.add(J),J}),Pt=new Bt;Pt.position.set(-6*h,b,0),m.add(Pt);let vt=new Bt,st=y*(r<=2?.66:.72),Fe=u*.02;C(vt,ut(u*.36,u*.38,.1,28),j.koyu,0,.03,0);let he=bm({kit:t.kit,eg0:e,g:_,q:vt,kule:Pt,ic:m,E:y,on:I,ar:M,yb:A,yt:b,hh:f,tw:u,th:p,e2:st,B:c,gv:r,L:d,ex:x},o,l);m.add(Ue(_));let _e=o?Sm[o].map(([G,J])=>[G*u,J*st]):r<=2?[[-u*.44,-st*.62],[-u*.2,-st*.98],[u*.2,-st*.94],[u*.47,-st*.42],[u*.47,st*.42],[u*.2,st*.94],[-u*.2,st*.98],[-u*.44,st*.62]]:r<=4?[[-u*.6,-st*.74],[-u*.3,-st*1.04],[u*.2,-st*1.02],[u*.54,-st*.44],[u*.54,st*.44],[u*.2,st*1.02],[-u*.3,st*1.04],[-u*.6,st*.74]]:[[-u*.68,-st*.86],[-u*.34,-st*1.08],[u*.16,-st*1.12],[u*.62,-st*.36],[u*.62,st*.36],[u*.16,st*1.12],[-u*.34,st*1.08],[-u*.68,st*.86]],be=_e.map(([G,J])=>[G*.8-Fe-u*.05,J*.78]),gt=_e.map(([G,J])=>[G*1.02,J*1.02]);if(C(vt,Tm(_e.map(([G,J])=>[G*.86,J*.86]),gt,.05,p*.36),c.ana),C(vt,Tm(gt,be,p*.36,p),c.ana),C(vt,ut(.25,.28,.13,18),c.koyu,-u*.12,p+.05,-st*.34),C(vt,ut(.2,.2,.05,18),c.acik,-u*.12,p+.13,-st*.34),C(vt,_t(.18,.13,.2,.03),j.siyah,u*.12,p+.05,st*.3),r>=2){let G=-u*(r<=2?.52:r<=4?.7:.8);[.12,.3].forEach(J=>C(vt,_t(.04,.04,st*1.5,.01),j.koyu,G-.12,J+.08,0)),[-1,-.33,.33,1].forEach(J=>C(vt,_t(.04,.28,.04,.01),j.koyu,G-.12,.29,J*st*.74)),C(vt,ut(.12,.12,st*1.25,12),j.bez,G+.04,.3,0,Math.PI/2),[-.4,.4].forEach(J=>C(vt,ut(.127,.127,.05,12),j.koyu,G+.04,.3,J*st,Math.PI/2))}r>=3&&[-1,1].forEach(G=>{for(let J=0;J<3;J++)C(vt,ut(.055,.055,.24,10),j.koyu,u*.12+J*.13,p*.55,G*(st*1),G*.9,0,-.5)}),r>=5&&!o&&!l.zh&&[-1,1].forEach(G=>{for(let J=0;J<3;J++)C(vt,_t(.3,.22,.12,.03),c.koyu,-u*.26+J*.34,p*.5,G*st*1.04,G*-.25,0,0)}),(r>=3||a.mk)&&(C(vt,ut(.012,.022,1+r*.06,6),j.siyah,-u*.46,p+.42,st*.5,0,0,.09),C(vt,ut(.05,.06,.1,10),j.koyu,-u*.42,p*.95,st*.5));let wt=Am[r+o]||(Am[r+o]=Li(128,96,G=>{G.fillStyle="rgba(244,240,228,.92)",G.font='900 84px "Arial Black",Arial,sans-serif',G.textAlign="center",G.textBaseline="middle",G.fillText(String(r+o).padStart(2,"0"),64,52)})),Tt=new Gi({map:wt,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),Xt=p*.66,Nt=Math.atan2(st*.22,p*.64);[-1,1].forEach(G=>{let J=G*(st*1*(1.02-(Xt-p*.36)/(p*.64)*.24)+.03);C(vt,new kn(p*.6,p*.45),Tt,-u*.12,Xt,J,G>0?-Nt:Nt,G>0?0:Math.PI,0)}),_.clear(),C(_,_t(.06,.36,.56,.02),c.koyu,M-.06,A+f*.5,0);let fe=null;if(t.pl){let G=Li(320,84,J=>{J.fillStyle="#EDEFF0",J.fillRect(0,0,320,84),J.strokeStyle="#22282C",J.lineWidth=7,J.strokeRect(4,4,312,76),J.fillStyle="#2F5C96",J.fillRect(8,8,26,68),J.fillStyle="#22282C",J.font="900 54px Arial,sans-serif",J.textAlign="center",J.textBaseline="middle",J.fillText(t.pl,176,45,268)});fe=new Gi({map:G,roughness:.6}),C(_,new kn(1.06,.28),fe,M-(l.zh>1?.46:l.mt>1?.36:.12),A+(l.mt>1||l.zh>1?0:f*.5),0,0,-Math.PI/2,0)}else C(_,new kn(.46,.34),Tt,M-.096,A+f*.5,0,0,-Math.PI/2,0);m.add(_);let jt=new Bt;if(a.mk){C(vt,ut(.05,.07,.24,10),j.koyu,u*.02,p+.1,st*.02),jt.position.set(u*.02,p+.26,st*.02);let G=new Bt;C(G,_t(.46,.2,.2,.03),j.koyu),C(G,_t(.2,.2,.16,.02),j.pirinc,-.05,-.02,.18),[-.05,.05].forEach(J=>C(G,ut(.026,.026,.6,10),j.celik,.5,.02,J,0,0,Math.PI/2)),C(G,_t(.09,.12,.2,.02),j.siyah,.8,.02,0),C(G,_t(.05,.34,.5,.02),c.koyu,.2,.05,0),jt.add(Ue(G)),Pt.add(jt)}if(a.rk){let G=new Bt;C(G,_t(.95,.5,.96,.05),c.ana),C(G,_t(.06,.52,.98,.02),j.siyah,.46,0,0),C(G,_t(.06,.52,.98,.02),c.koyu,-.46,0,0),[-.12,.12].forEach(J=>[-.24,.24].forEach(Et=>{C(G,ut(.1,.1,.1,14),j.beyaz,.5,J,Et,0,0,Math.PI/2),C(G,new dn(.1,.24,14),j.kirmizi,.66,J,Et,0,0,-Math.PI/2),C(G,ut(.105,.105,.04,14),j.siyah,-.48,J,Et,0,0,Math.PI/2)})),G.position.set(-u*.42,p+.42,0),G.rotation.z=.3,vt.add(G),C(vt,_t(.24,.26,.3,.03),j.koyu,-u*.4,p+.08,0)}if(Pt.add(Ue(vt)),a.hv){let G=new Bt;C(G,_t(.5,.12,.5,.03),j.koyu),C(G,ut(.15,.17,.95,18),j.celik,.16,.46,0,0,0,-.35),C(G,ut(.185,.185,.12,18),j.koyu,.3,.86,0,0,0,-.35),C(G,ut(.115,.115,.13,16),j.siyah,.305,.875,0,0,0,-.35),C(G,ut(.03,.03,.7,8),j.koyu,.36,.34,.12,.2,0,.3),C(G,ut(.03,.03,.7,8),j.koyu,.36,.34,-.12,-.2,0,.3);let J=Ue(G);J.position.set(M+.42,b+.06,-y*.62),m.add(J)}let de=new Bt;de.position.set(u*.26+u*.14,p*.5,0),Pt.add(de);let ae=new Bt,ie=(u*.24+(58+s*4.6)*h)*(o===2?1.22:1),Y=(9+s*.85)*h,Ft=s>=8,Yt=Ft?Y*.4:Y*.5;C(ae,_t(.34,p*.5,Ft?Y*2.6:Y*2.1,.06),c.koyu,.06,0,0),(Ft?[-Y*.62,Y*.62]:[0]).forEach(G=>{if(C(ae,ut(Yt*.86,Yt*1.1,ie,18),j.celik,ie/2,0,G,0,0,-Math.PI/2),C(ae,ut(Yt*.6,Yt*.6,.02,14),j.siyah,ie+.004,0,G,0,0,-Math.PI/2),s>=2&&C(ae,ut(Yt*1.36,Yt*1.36,.46,18),c.ana,ie*.36+.24,0,G,0,0,-Math.PI/2),s>=4&&(C(ae,ut(Yt*1.55,Yt*1.55,.34,18),j.koyu,ie-.16,0,G,0,0,-Math.PI/2),[-.24,-.1].forEach(J=>C(ae,_t(.06,Yt*1.2,Yt*3.2,.01),j.siyah,ie+J,0,G)),C(ae,ut(Yt*.8,Yt*.8,.03,14),j.siyah,ie+.01,0,G,0,0,-Math.PI/2)),a.ry)for(let J=0;J<4;J++)C(ae,ut(Yt*1.42,Yt*1.42,.08,18),j.isin,ie*.36+.6+J*.17,0,G,0,0,-Math.PI/2)});let Te=Ue(ae);de.add(Te);let Ct=new tn,Je=new Bi,re=pn(0,0,1),ye=pn(0,0,0),U=pn(1,1,1),w=null,nt={kok:g,kule:Pt,namlu:de,olcu:{L:d*i.s,yuk:(b+p)*i.s,en:(y+.15)*i.s,tepe:(b+p+Math.max(he.tepe,a.rk?.75:a.mk?.4:.2))*i.s,bic:l.db?(I+.85)*i.s:0},bic:he.bic,uz:ie,goz:pn(u*.34,p+.62,0),icGor(G){Pt.children.forEach(J=>{J!==de&&(J.visible=!G)}),G&&!w&&(w=new ue(new Sn(.07,.1,ie,14).rotateZ(-Math.PI/2).translate(ie/2,0,0),new Gi({color:7239549,roughness:.7})),de.add(w)),de.children.forEach(J=>{J.visible=J===w?!!G:!G})},guncelle(G,J,Et){he.adim(G,Et),lt&&lt.adim(G/i.s),N.offset.x=G/i.s/.62%1,Je.setFromAxisAngle(re,-G/i.s/ot),mt.forEach(([kt,dt,pt,Dt],W)=>{Ct.compose(ye.set(kt,dt,pt),Je,U.set(Dt,Dt,1)),Mt.forEach(xt=>xt.setMatrixAt(W,Ct))}),Mt.forEach(kt=>{kt.instanceMatrix.needsUpdate=!0}),Te.position.x=-J,jt.rotation.z=de.rotation.z*.9},ucu(G){return g.updateMatrixWorld(!0),de.localToWorld(G.set(ie+.08,0,0))},mili(G){return g.updateMatrixWorld(!0),de.getWorldPosition(G)},mkUcu(G){return jt.localToWorld(G.set(.8,0,0))},rkUcu(G){return Pt.localToWorld(G.set(-u*.3,p+.7,0))},hvUcu(G){return m.localToWorld(G.set(M+.7,b+1,-y*.62))},at(){Mi(g),Z.dispose(),N.dispose(),Tt.dispose(),fe&&(fe.map.dispose(),fe.dispose())}};return nt.guncelle(0,0,0),nt}var KM=Kt(3817800,{roughness:.5,metalness:.25}),JM=Kt(5860165,{roughness:.6}),Sd=Kt(12083502,{roughness:.6}),wm=Kt(2372412,{roughness:.2,metalness:.3}),Md=Kt(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),$M=new vi({color:2764595});function jM(n,t){let e=new Bt,i=new Bt,r=[],s=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?JM:KM,l=null;C(i,_t(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),C(i,_t(.26,.1,.46,.04),j.celik,0,.13,.04),C(i,_t(.3,.13,.16,.05),wm,0,.02,-.4),C(i,_t(.05,.05,.1,.01),j.stop,0,.06,.42),C(i,ut(.012,.012,.3,6),j.siyah,.09,.28,.2);for(let c=0;c<s;c++){let h=(c+.5)*Math.PI*2/s,d=Math.sin(h)*a,f=Math.cos(h)*a;C(i,_t(.07,.06,a,.02),c%2?j.siyah:o,d/2,.03,f/2,0,h,0),C(i,ut(.055,.075,.16,12),j.celik,d,.08,f),C(i,ut(.078,.078,.03,12),c%2?Sd:j.koyu,d,.02,f);let u=new Bt;C(u,new fs(.33,22),j.pervane,0,0,0,-Math.PI/2),C(u,_t(.6,.012,.05,.005),$M),C(u,ut(.03,.03,.05,8),j.krom),u.position.set(d,.19,f),u.userData.y=c%2?1:-1,e.add(u),r.push(u)}if([-1,1].forEach(c=>{C(i,ut(.018,.018,.26,6),j.siyah,c*.2,-.2,-.16,0,0,c*.3),C(i,ut(.018,.018,.26,6),j.siyah,c*.2,-.2,.18,0,0,c*.3),C(i,ut(.02,.02,.62,6),j.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")C(i,_t(.24,.1,.3,.03),j.koyu,0,-.14,0),l=bd(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(C(i,ut(.035,.035,.5,10),j.celik,.12,-.13,-.28,Math.PI/2),C(i,_t(.14,.12,.26,.03),j.koyu,.12,-.12,-.02),C(i,new bn(.085,14,10),wm,-.11,-.13,-.3),t){C(i,_t(.18,.13,.34,.04),j.beyaz,0,.24,-.1),C(i,ut(.045,.06,.24,14),j.koyu,0,.24,-.36,-Math.PI/2),C(i,ut(.034,.034,.03,12),Md,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)C(i,ut(.075,.075,.03,14),Md,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>C(i,_t(.03,.16,.2,.01),j.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>C(i,_t(.26,.02,.18,.01),Md,c*.3,.1,.2,0,0,c*.25))}return e.add(Ue(i)),e.traverse(c=>{c.isMesh&&c.material!==j.pervane&&(c.castShadow=!0)}),{g:e,perv:r,bomba:l}}function bd(){let n=new Bt;return C(n,new bn(.2,16,12).scale(1,1.25,1),j.koyu),C(n,ut(.205,.205,.05,16),Sd,0,.02,0),C(n,ut(.05,.12,.16,10),j.celik,0,.27,0),[0,1].forEach(t=>C(n,_t(t?.02:.3,.14,t?.3:.02,.005),Sd,0,.33,0)),Ue(n)}var Er=Math.sin,Rm=(n,t)=>Math.max(-t,Math.min(t,n));function Cm(n){let t={},e=new Pn({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new ue(new Sn(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),r=new ue(i.geometry,new Pn({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,r.scale.set(.4,.4,1),i.add(r),n.add(i);let s=pn(0,0,0),a=pn(0,0,0);function o(p,y){[["sl",p>=0,p],["bd",!!y,0]].forEach(([g,m,_])=>{let A=t[g];if(A&&(!m||A.lz!==_)&&(A.g.parent&&A.g.parent.remove(A.g),A.g.traverse(b=>{b.isMesh&&b.geometry.dispose()}),delete t[g]),m&&!t[g]){let b=jM(g,Math.max(0,_));t[g]=Object.assign(b,{t:g,lz:_,p:pn(0,0,0),v:pn(0,0,0),a:pn(0,0,0),y:0,rx:0,rz:0,faz:g==="sl"?0:2.4}),b.bomba&&(b.bomba.visible=!0),n.add(b.g)}})}let l=p=>{Object.values(t).forEach(y=>{y.g.parent!==p&&p.add(y.g)})};function c(p,y,g){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*y*13})}function h(p,y,g){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(_=>{let A=_.t==="sl"?-1:1;_.g.position.set(A*(m.en+.75),m.tepe*.8+.5+Er(y*1.3+_.faz)*.12,_.t==="sl"?-.6:.9),_.g.rotation.set(Er(y*.9+_.faz)*.05,A*.12+Er(y*.5)*.1,Er(y*1.1+_.faz)*.05),_.g.scale.setScalar(1.05),c(_,g||.016)})}function d(p,y,g,m){p.p.set(y,g,m),p.v.set(0,0,0)}function f(p,y,g,m,_,A,b){l(n);let I=A+p.faz*3;s.set(y.x+Er(I*1.1)*.22+Er(I*2.3)*.08+(b||0)*.25,y.y+Er(I*1.7)*.14,y.z+Er(I*.9+1)*.2).sub(p.p);let M=s.length(),x=Math.min(M*2.6,m);s.multiplyScalar(M>.001?x/M:0).sub(p.v).multiplyScalar(3.4);let S=s.length();S>16&&s.multiplyScalar(16/S),p.a.lerp(s,1-Math.exp(-_*9)),p.v.addScaledVector(p.a,_),p.p.addScaledVector(p.v,_);let L=Math.atan2(-(g.x-p.p.x),-(g.z-p.p.z))-p.y;L=Math.atan2(Er(L),Math.cos(L));let V=L*(1-Math.exp(-_*4));p.y+=V;let k=Er(p.y),F=Math.cos(p.y),D=-(p.a.x*k+p.a.z*F),H=-(p.v.x*k+p.v.z*F),X=p.a.x*F-p.a.z*k,N=p.v.x*F-p.v.z*k;return p.rx+=(Rm(-D*.034-H*.026,.62)-p.rx)*(1-Math.exp(-_*7)),p.rz+=(Rm(-X*.034-N*.026-(b||0)*.08,.6)-p.rz)*(1-Math.exp(-_*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,_),M}function u(p,y,g,m,_){if(i.visible=_>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-y,a.y*2-g,a.z*2-m);let A=Math.hypot(y-a.x,g-a.y,m-a.z),b=.8+(p.lz||1)*.3;i.scale.set(b,b,A),e.opacity=.5*_,r.material.opacity=.6*_}return{L:t,kur:o,bag:l,evde:h,birak:d,uc:f,lazer:u,lazerKapa:()=>{i.visible=!1},namlu:(p,y)=>y.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var QM=[Kt(7241612,{roughness:.55,metalness:.25}),Kt(9071429,{roughness:.75}),Kt(6190432,{roughness:.6,metalness:.15})],tS=Kt(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),Ed={};function eS(n,t){let e=n+"|"+t;if(Ed[e])return Ed[e];let i=QM[n%3],r=new Bt,s=new Bt,a=new Bt;return[-1,1].forEach(o=>{C(r,_t(.36,.5,1.7,.16),j.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{C(r,ut(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),C(r,ut(.07,.07,.42,10),j.celik,o*.62,.27,l,0,0,Math.PI/2)})}),C(r,_t(.95,.3,1.3,.06),j.koyu,0,.45,0),C(r,ut(.2,.26,.3,14),j.celik,0,.7,0),C(s,_t(1.35,1.25,.85,.1),i,0,1.45,-.55),C(s,_t(1.42,.12,.92,.03),j.koyu,0,2.02,-.55),C(s,_t(1.42,.12,.92,.03),j.koyu,0,.92,-.55),[-1,1].forEach(o=>{C(s,ut(.2,.2,.2,14),j.celik,o*.78,1.78,-.55,0,0,Math.PI/2),C(s,ut(.05,.05,.6,8),j.koyu,o*.42,1.75,-1.05)}),C(s,ut(.13,.16,.18,12),j.celik,0,2.15,-.55),C(s,_t(.86,.6,.66,.1),i,0,2.52,-.52),C(s,_t(.7,.24,.06,.03),j.siyah,0,2.58,-.18),[-1,1].forEach(o=>{C(s,ut(.085,.085,.05,16),tS,o*.18,2.58,-.14,Math.PI/2),C(s,_t(.08,.26,.26,.03),j.koyu,o*.47,2.52,-.52)}),C(s,ut(.018,.018,.42,6),j.siyah,.26,3,-.6),C(s,new bn(.06,10,8),j.kirmizi,.26,3.22,-.6),C(s,_t(.36,.05,.04,.01),j.celik,0,2.33,-.18),C(s,_t(.2,.86,.24,.05),i,-.86,1.38,-.5),C(s,en(rn([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),j.celik,-.86,.86,-.5),t?(C(a,_t(.26,.26,.5,.06),i,0,0,0),C(a,ut(.17,.2,.9,16),j.celik,0,0,.6,Math.PI/2),C(a,ut(.22,.22,.12,16),j.koyu,0,0,1,Math.PI/2),C(a,ut(.15,.15,.13,14),j.siyah,0,0,1,Math.PI/2),C(a,new bn(.24,14,10),j.pirinc,0,.26,.05)):(C(a,_t(.2,.2,.86,.05),i,0,0,.3),C(a,ut(.1,.1,.24,12),j.celik,0,0,.78)),Ed[e]={alt:Ue(r),ust:Ue(s),kol:Ue(a)}}function ml(n,t){let e=eS(n,t),i=new Bt,r=e.alt.clone(),s=e.ust.clone(),a=e.kol.clone();return a.position.set(.9,1.76,-.55),s.add(a),i.add(r,s),{g:i,alt:r,ust:s,kol:a}}function gl(){let n=new ue(new Kr(.95,1.25,36).rotateX(-Math.PI/2),new Pn({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var Tr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Im(n,t,e){let i=new yr,r=new Un(42,1,.3,200);i.environment=e,i.environmentIntensity=.42;let s=new gs(16777215,8091498,1.35),a=new xs(16773852,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),a.shadow.normalBias=.05,i.add(s,a,a.target);let o=Li(64,64,M=>{let x=M.createRadialGradient(32,32,2,32,32,31);x.addColorStop(0,"rgba(255,255,255,.95)"),x.addColorStop(.5,"rgba(255,255,255,.5)"),x.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=x,M.fillRect(0,0,64,64)}),l=[];for(let M=0;M<40;M++){let x=new Fs(new hs({map:o,transparent:!0,opacity:0,depthWrite:!1}));x.visible=!1,i.add(x),l.push({m:x,t:9})}let c=0,h=(M,x,S,O,L,V=0,k=.5,F=0)=>{let D=l[c++%40];Object.assign(D,{t:0,r:O,vx:V,vy:k,vz:F}),D.m.material.color.set(L),D.m.position.set(M,x,S),D.m.visible=!0},d=null,f=Kt(16777215,{roughness:1,vertexColors:!0}),u=Kt(8017974,{roughness:.95}),p=Kt(13213802,{roughness:.9}),y=Kt(8225414,{roughness:1,flatShading:!0});function g(M,x,S,O){C(M,ut(.14,.2,1,8),u,x,.5,S),[0,1,2].forEach(L=>C(M,new dn(1.5-L*.38,1.6,9),O?m[1]:m[0],x,1.5+L*.95,S))}let m=[Kt(5204803,{roughness:1,flatShading:!0}),Kt(12175564,{roughness:1,flatShading:!0})];function _(M,x,S,O){I();let L=M==="kp"||M==="t1",V=M==="t2",k=n.rng(x*31+M.charCodeAt(0)*7),F=new Bt,D=S.olcu;i.add(F);let H=L?12898520:V?14529416:11122877;i.background=new ne(H),i.fog=new cs(H,26,95);let X=M==="kp"?mt=>1.25*Math.exp(-((mt+15)**2)/14):()=>0,N=new kn(130,150,40,150).rotateX(-Math.PI/2).translate(0,0,-45),Z=N.attributes.position,Q=new Float32Array(Z.count*3),lt=new ne(L?13030106:V?12947292:7635021),ct=new ne(L?11715020:V?11763021:6648127),Vt=new ne;for(let mt=0;mt<Z.count;mt++){let Mt=Z.getX(mt),Pt=Z.getZ(mt);Z.setY(mt,X(Pt)+Tr(12,45,Math.abs(Mt))*5),Vt.copy(lt).lerp(ct,.5+.5*Math.sin(Mt*.31+Pt*.17)*Math.sin(Mt*.07-Pt*.23)),Q.set([Vt.r,Vt.g,Vt.b],mt*3)}N.setAttribute("color",new In(Q,3)),N.computeVertexNormals();let $t=new ue(N,f);$t.receiveShadow=!0,F.add($t);let ot=new Bt;for(let mt=0;mt<26;mt++){let Mt=(mt%2?1:-1)*(9+k()*16),Pt=12-mt*4+k()*3;if(V||k()<.25){let vt=C(ot,new $i(.6+k()*.9,0),y,Mt,.3,Pt,k()*3,k()*3,0);vt.scale.y=.7}else g(ot,Mt,Pt,L)}if(F.add(Ue(ot)),d={tur:M,as:x,T:S,q:F,t:0,yol:0,v:0,ses:O,tepe:X,sure:5.8,es:S.kok.parent,is:0,kar:L,n:0,x:0},i.add(S.kok),S.kule.rotation.y=0,S.namlu.rotation.z=.1,M==="db"){d.kut=[];for(let mt=0;mt<2+x;mt++){let Mt=new Bt,Pt=.36+k()*.12,vt=4.6+k()*1.6;C(Mt,ut(Pt,Pt,vt,14),u,0,0,0,0,0,Math.PI/2),[-1,1].forEach(Fe=>C(Mt,ut(Pt*.9,Pt*.9,.03,14),p,Fe*vt/2,0,0,0,0,Math.PI/2));let st=Ue(Mt);st.position.set((k()-.5)*.8,Pt,-D.L/2-6-mt*2.4),F.add(st),d.kut.push({m:st,r:Pt})}}if(M==="zh"){let mt=ml(1,1);mt.g.position.set(-3.5,0,-15),mt.g.rotation.y=-.2,F.add(mt.g),d.rb=mt,d.top=[]}if(M==="pj"){d.hd=[-.42,0,.42].map((Mt,Pt)=>{let vt=new Bt;C(vt,ut(.9,.9,.12,24),j.beyaz,0,1.7,0,Math.PI/2),C(vt,ut(.6,.6,.13,24),j.kirmizi,0,1.7,.01,Math.PI/2),C(vt,ut(.27,.27,.14,20),j.beyaz,0,1.7,.02,Math.PI/2),C(vt,ve(.14,1.6,.1),u,0,.8,-.05);let st=Ue(vt),Fe=15+Pt*1.5;return st.position.set(-Math.sin(Mt)*Fe,-3,-Math.cos(Mt)*Fe),F.add(st),{m:st,a:Mt,g:0}});let mt=new Sn(.12,1.5+x*.35,15,24,1,!0).translate(0,-7.5,0).rotateX(Math.PI/2);d.isin=new ue(mt,new Pn({color:16774095,transparent:!0,opacity:.2,depthWrite:!1,side:_i})),d.isin.position.set(S.olcu.L*.1,0,0),F.add(d.isin)}M==="rd"&&(d.hd=[[-5,-9],[4.5,-12],[-1,-16]].slice(0,x).map(([mt,Mt])=>{let Pt=C(F,new $i(1.7,0),y,mt,.8,Mt);Pt.scale.set(1.2,.8,.8),Pt.castShadow=!0;let vt=ml(mt>0?2:0,0);vt.g.position.set(mt,0,Mt-1.6),F.add(vt.g);let st=C(F,new dn(.34,.7,4).rotateX(Math.PI),Kt(14263083),mt,5,Mt-1.6);return st.scale.setScalar(.001),{o:st,u:Math.hypot(mt,Mt),g:0}}),d.hlk=new ue(new Kr(.94,1,64).rotateX(-Math.PI/2),new Pn({color:5148579,transparent:!0,opacity:.55,depthWrite:!1})),d.hlk.position.y=.08,F.add(d.hlk),d.sure=5.4),M[0]==="t"&&(d.yol=-11,d.sure=6.6),M==="mt"&&(d.sure=5.2)}function A(M){if(!d)return!0;let x=d,S=x.T,O=S.olcu;x.t+=M;let L=x.t,V=x.tur[0]==="t",k=x.tur==="db"?2.7:x.tur==="kp"?3.9:x.tur==="mt"?1.2+Tr(.6,3,L)*(6+x.as*1.6):V?Math.min(6,Math.max(0,-x.yol)*1.6):0;x.v+=(k-x.v)*(1-Math.exp(-M*3)),x.yol+=x.v*M;let F=-x.yol,D=O.L*.4,H=x.tepe(F-D),X=x.tepe(F+D);if(S.kok.position.set(0,Math.max((H+X)/2,x.tepe(F)-.05),F),S.kok.rotation.set(Math.atan2(H-X,2*D),0,0),(x.is-=M)<0&&x.v>.6){x.is=.09;let N=x.kar?15134193:11115650;[-1,1].forEach(Z=>h(Z*O.en*.82,.3+X,F+O.L*.5,.35+x.v*.05,N,Z*.4,.5+x.v*.08,1)),x.tur==="mt"&&[-1,1].forEach(Z=>h(Z*O.en*.6,O.yuk*.78,F+O.L*.52,.3,8750986,0,1.2,1.2))}if(x.tur==="db"){let Z=F-O.bic-.1;x.kut.forEach(Q=>{let lt=Q.m,ct=Z-Q.r;lt.position.z>ct&&(lt.rotation.x-=(lt.position.z-ct)/Q.r,Q.deg||(Q.deg=1,x.ses("tik"),h(lt.position.x,.4,lt.position.z,.8,11115650)),lt.position.z=ct),Q.deg&&(Z=lt.position.z-Q.r)})}if(x.tur==="zh"){if(x.rb.kol.rotation.x=-(.2+.8*Math.max(0,Math.sin((L-.2)*3.3))),x.n<3&&L>.9+x.n*1.25){let N=C(x.q,new bn(.42,16,12),Kt(10127978),-3.2,2.6,-14.4);N.castShadow=!0;let Z=(x.n-1)*.5,Q=O.yuk*.55,lt=F-O.L*.5,ct=.95;x.top.push({m:N,vx:(Z+3.2)/ct,vy:(Q-2.6)/ct+4.9*ct,vz:(lt+14.4)/ct,S:ct}),x.n++,x.ses("havan")}x.top.forEach(N=>{N.vy-=9.8*M,N.m.position.x+=N.vx*M,N.m.position.y+=N.vy*M,N.m.position.z+=N.vz*M,(N.S-=M)<=0&&!N.s&&(N.s=1,N.vz*=-.42,N.vx=-N.vx*.6-1.5,N.vy=4.5,x.ses("celik"),h(N.m.position.x,N.m.position.y,N.m.position.z,.5,12104872)),N.m.position.y<.42&&N.s&&(N.m.position.y=.42,N.vy=Math.abs(N.vy)*.45,N.vx*=.8,N.vz*=.8)})}if(x.tur==="pj"){let N=-.62+Tr(.4,4.6,L)*1.24;S.kule.rotation.y=N,x.isin.position.set(0,O.yuk+.35,-.6),x.isin.rotation.set(-.1,N,0),x.hd.forEach(Z=>{N>Z.a-.1&&!Z.s&&(Z.s=1,x.ses("tam")),Z.g+=((Z.s?1:0)-Z.g)*(1-Math.exp(-M*4)),Z.m.position.y=-3+3*Z.g,Z.m.rotation.y=Z.a})}if(x.tur==="rd"){let N=Tr(.4,3.8,L)*21;x.hlk.scale.set(N+.01,1,N+.01),x.hlk.material.opacity=.55*(1-Tr(15,21,N)),x.hd.forEach(Z=>{N>Z.u&&!Z.s&&(Z.s=1,x.ses("tam")),Z.g+=((Z.s?1:0)-Z.g)*(1-Math.exp(-M*5)),Z.o.scale.setScalar(Math.max(.001,Z.g)),Z.o.position.y=3.6+Math.sin(L*2)*.12,Z.o.rotation.y=L})}if(V){if(S.kule.rotation.y=Math.sin(Tr(2,5.4,L)*Math.PI*2)*.5,S.namlu.rotation.z=.08+Tr(2.2,4.2,L)*.3-Tr(4.6,5.6,L)*.2,L>4.3&&!x.ates){x.ates=1,x.gr=.32;let N=S.ucu(pn(0,0,0));for(let Z=0;Z<5;Z++)h(N.x,N.y,N.z-Z*.3,.45+Z*.1,12171700,0,.5,-2-Z);x.ses("top")}x.gr=(x.gr||0)*Math.exp(-M*9)}return S.guncelle(x.yol,x.gr||0,L),l.forEach(N=>{if(!N.m.visible)return;if(N.t+=M,N.t>1.5){N.m.visible=!1;return}N.m.position.x+=N.vx*M,N.m.position.y+=N.vy*M,N.m.position.z+=N.vz*M;let Z=N.t/1.5;N.m.scale.setScalar(N.r*(1.6+Z*3.4)),N.m.material.opacity=.6*Math.min(1,N.t*5)*(1-Z)}),L>x.sure}function b(M,x){if(!d)return;let S=d,O=S.T.olcu,L=-S.yol,V=M<x?1.55:1,F=(6.5+O.L*.95)*V;r.aspect=M/x,r.updateProjectionMatrix();let D=-.72,H=O.yuk*1.05+1.2,X=L,N=L-1.2,Z=O.yuk*.5;S.tur==="pj"||S.tur==="rd"?(D=Math.PI-.5,H=O.yuk*1.9+1.5,N=L-6,Z=1):S.tur==="zh"?(D=-1.35,H=O.yuk+1.4,N=L-1.6,F*=1.12):S.tur==="mt"?(D=2.45-Tr(0,5,S.t)*.75,N=L+.6,Z=O.yuk*.6):S.tur[0]==="t"?(D=-.9+Tr(1,6.4,S.t)*1.7,X=N=Math.min(L,3)*.6,H=O.yuk*.9+1,Z=O.yuk*.62):D=-.82+S.t*.03,r.position.set(Math.sin(D)*F,H,X-Math.cos(D)*F),r.lookAt(0,Z,N),a.target.position.set(0,0,L-3),a.position.set(-9,17,L-12),t.render(i,r)}function I(){if(!d)return;let M=d;d=null,l.forEach(x=>{x.m.visible=!1}),i.remove(M.T.kok),M.T.kok.position.set(0,0,0),M.T.kok.rotation.set(0,0,0),M.es&&M.es.add(M.T.kok),Mi(M.q)}return{basla:_,adim:A,ciz:b,bitir:I}}var er=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function ni(n){return qa(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new ne(e),r=t.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return t.setAttribute("color",new In(s,3)),t}))}var nS=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function Pm(n,t){let e=new Qh({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=Hs,e.toneMapping=el,e.toneMappingExposure=.86;let i=new yr,r=new Un(44,1,.5,420),s=new Un(44,1,.5,420),a=new Wa(e),o=a.fromScene(new nu,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new gs(16777215,8947848,1.2),c=new xs(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new cs(16777215,40,190);let h=new vi({vertexColors:!0,flatShading:!0}),d=new vi({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],u=0,p=0,y=0,g=1,m=1;function _(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[u])),e.setSize(g,m,!1),c.castShadow=u<4}function A(v){if(p++,y+=v,p<80)return;let T=y/p;p=0,y=0,T>.026&&u<f.length-1&&(u++,_())}function b(v,T){g=v,m=T,[r,s].forEach(P=>{P.aspect=v/T,P.fov=v>=T?50:57,P.updateProjectionMatrix()}),_()}function I(v,T){let P=t.rng(T);return Li(256,256,z=>{for(let B=0;B<4;B++){z.fillStyle=v[Math.floor(P()*3)],z.fillRect(0,B*64,256,64),z.strokeStyle="rgba(80,48,18,.3)",z.lineWidth=2;for(let tt=0;tt<5;tt++){let rt=B*64+6+P()*52,St=P()*8-4;z.beginPath(),z.moveTo(0,rt),z.bezierCurveTo(80,rt+St,170,rt-St,256,rt),z.stroke()}z.fillStyle="rgba(66,38,14,.75)",z.fillRect(0,B*64,256,3),z.beginPath(),z.arc(12,B*64+32,3.4,0,7),z.arc(244,B*64+32,3.4,0,7),z.fill()}},!0)}let M={a:Kt(16777215,{map:I(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Kt(16777215,{map:I(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Kt(16777215,{map:I(["#80552C","#744A25","#8C6034"],13),roughness:.9})};M.a.userData.kutuUv=M.b.userData.kutuUv=M.k.userData.kutuUv=.42;let x=Kt(5857642,{roughness:.5,metalness:.4}),S=Kt(2365197,{roughness:1}),O=Kt(14997176,{roughness:.95,side:_i}),L=Kt(13482894,{roughness:1}),V=Kt(8226445,{roughness:.4,metalness:.5}),k=[];function F(v){let T=0;for(let P of k){let z=(v-P.z)/P.w;if(z>-.5&&z<.5){let B=Math.cos(z*Math.PI);T+=P.h*B*B}}return T}let D=v=>1-er(26,62,v),H=null,X=null,N=null,Z=null,Q=0,lt=new ue(new bn(330,24,16),new Pn({side:Zn,fog:!1,depthWrite:!1}));lt.renderOrder=-2,i.add(lt);function ct(v,T,P,z){let B=new Pi(v,T,Math.max(1,P.length)),tt=new Mn;return B.count=P.length,P.forEach((rt,St)=>{tt.position.set(rt[0],rt[1],rt[2]),tt.rotation.set(0,rt[4]||0,0),tt.scale.setScalar(rt[3]),rt[5]&&(tt.scale.y*=rt[5]),tt.updateMatrix(),B.setMatrixAt(St,tt.matrix)}),B.castShadow=!!z,B.receiveShadow=!!z,B.frustumCulled=!1,H.add(B),B}function Vt(v,T,P,z,B){k=z||[],H&&(Mi(H),Mi(X)),N=nS[v];let tt=N,rt=t.rng(T*313+7);H=new Bt,X=new Bt,i.add(H,X),Q=P,i.fog.color.set(tt.sis),i.fog.near=45,i.fog.far=tt.bitki==="us"||tt.bitki==="volkan"?210:230,l.color.set(tt.goge[0]),l.groundColor.set(tt.goge[1]),l.intensity=tt.goge[2],c.color.set(tt.gunes[0]),c.intensity=tt.gunes[1],lt.material.map&&lt.material.map.dispose();let St="#"+new ne(tt.sis).getHexString();lt.material.map=Li(512,512,(zt,ee,Ee)=>{let ze=zt.createLinearGradient(0,0,0,Ee);if(ze.addColorStop(0,tt.gok[0]),ze.addColorStop(.3,tt.gok[0]),ze.addColorStop(.42,tt.gok[1]),ze.addColorStop(.495,tt.gok[2]),ze.addColorStop(.51,St),ze.addColorStop(1,St),zt.fillStyle=ze,zt.fillRect(0,0,ee,Ee),tt.bitki==="us"){zt.fillStyle="rgba(215,226,242,.75)";for(let jn=0;jn<190;jn++)zt.beginPath(),zt.arc(rt()*ee,Ee*(.1+rt()*.36),.35+rt()*.5,0,7),zt.fill()}}),lt.material.needsUpdate=!0;let Lt=34,Ht=-(P+190),xe=new kn(200,Lt-Ht,66,Math.round((Lt-Ht)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Lt+Ht)/2),le=xe.attributes.position,Ve=new Float32Array(le.count*3),Pe=tt.yer.map(zt=>new ne(zt)),Ne=new ne(tt.yol),un=new ne;for(let zt=0;zt<le.count;zt++){let ee=le.getX(zt),Ee=le.getZ(zt),ze=Math.abs(ee),jn=Math.sin(ee*.19+Ee*.11)+Math.sin(ee*.07-Ee*.17+2)*1.2,fn=er(13,40,ze)*(2.4+jn*1.7)+Math.max(0,ze-38)*.16+(ze>4?Math.sin(ee*.9+Ee*.7)*.05:0)+F(Ee)*D(ze);le.setY(zt,fn),un.copy(Pe[0]).lerp(Pe[1],er(-1,1.6,jn)).lerp(Pe[2],er(.55,1,Math.sin(ee*.37-Ee*.29))*.6),un.lerp(Ne,(1-er(2.6,5.2,ze))*.85),Ve.set([un.r,un.g,un.b],zt*3)}xe.setAttribute("color",new In(Ve,3)),xe.computeVertexNormals();let Ye=new ue(xe,new vi({vertexColors:!0}));Ye.receiveShadow=!0,H.add(Ye);let Vn=zt=>{let ee=new kn(.62,Lt-Ht,1,Math.round((Lt-Ht)/1.6)).rotateX(-Math.PI/2).translate(zt,.02,(Lt+Ht)/2),Ee=ee.attributes.position;for(let ze=0;ze<Ee.count;ze++)Ee.setY(ze,Ee.getY(ze)+F(Ee.getZ(ze)));return ee.computeVertexNormals(),ee},Ri=[];[-1.05,1.05].forEach(zt=>Ri.push([Vn(zt),Ne.clone().multiplyScalar(.84)]));let li=new ue(ni(Ri),h);li.receiveShadow=!0,H.add(li);let Ur=(zt,ee)=>{let Ee=Math.abs(zt),ze=Math.sin(zt*.19+ee*.11)+Math.sin(zt*.07-ee*.17+2)*1.2;return er(13,40,Ee)*(2.4+ze*1.7)+Math.max(0,Ee-38)*.16+F(ee)*D(Ee)},fr=[],is=[],ap=[],Bu=()=>rt()<.5?-1:1;for(let zt=Lt-14;zt>Ht+20;zt-=2.1){let ee=Bu()*(17+rt()*rt()*62);fr.push([ee,Ur(ee,zt)-.1,zt,.9+rt()*.9,rt()*6])}for(let zt=Lt-10;zt>Ht+20;zt-=5.5){let ee=Bu()*(16.5+rt()*40);is.push([ee,Ur(ee,zt)-.2,zt+rt()*3,.8+rt()*1.1,rt()*6])}for(let zt=Lt;zt>Ht+30;zt-=1.5){let ee=Bu()*(4.6+rt()*13);ap.push([ee,Ur(ee,zt),zt,.12+rt()*.22,rt()*6,.7])}let co=(zt,ee)=>ni([[new $i(1.2,0).scale(1.25,.95,1).translate(0,.6,0),zt],[new $i(.8,0).translate(1.2,.35,.4),ee]]),op=(zt,ee,Ee)=>ni([[ut(.18,.26,1.2,7).translate(0,.6,0),Ee?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(ze=>[[new dn(1.7-ze*.36,1.9,8).translate(0,1.9+ze*1,0),ze%2?zt:ee],...Ee?[[new dn(1.2-ze*.26,1.34,8).translate(0,2.2+ze*1,0),"#BFCDD4"]]:[]])]),Xg=(zt,ee)=>ni([0,1,2,3].map(Ee=>[ut(2.3-Ee*.35,2.7-Ee*.35,1.8,7).rotateY(Ee).translate(Math.sin(Ee)*.25,.9+Ee*1.75,0),Ee%2?zt:ee]).concat([[ut(2,1.5,.9,7).translate(.2,7.6,0),zt]])),dr=tt.bitki;if(dr==="cam"&&(ct(op("#3d5234","#33472d"),h,fr),ct(co("#7c8078","#6d716a"),h,is)),dr==="kar"&&(ct(op("#94a9a8","#8b9f9f",!0),h,fr),ct(co("#b9c6cf","#abb9c4"),h,is)),dr==="kanyon"&&(ct(Xg("#a35c3e","#b56d48"),h,is.map(zt=>[zt[0]*1.35,zt[1]-.4,zt[2],zt[3],zt[4]])),ct(co("#a8623f","#8f5236"),h,fr.filter((zt,ee)=>ee%2)),ct(ni([[new vr(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(zt=>[[new vr(.17,.5,3,7).rotateZ(Math.PI/2).translate(zt*.5,1.2+zt*.25,0),"#577246"],[new vr(.17,.7,3,7).translate(zt*.82,1.65+zt*.25,0),"#5e7a4c"]])]),h,fr.filter((zt,ee)=>ee%2===0))),dr==="volkan"&&(ct(ni([[new dn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new dn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),h,fr.filter((zt,ee)=>ee%2)),ct(co("#4a3a3b","#3d2f31"),h,is),ct(ni([[new Sn(1.5,1.7,.1,9),"#a8482b"],[new Sn(.95,1,.13,8),"#c9683a"]]),new Pn({vertexColors:!0}),is.map((zt,ee)=>[Math.sign(zt[0])*(15+ee*7%9),Ur(15+ee*7%9,zt[2])+.22,zt[2]-4,1,0]).filter((zt,ee)=>ee%2))),dr==="us"){let zt=ni([[ve(6,3.4,5,0,1.7,0),"#3c4b57"],[new Sn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[ve(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),ee=ni([...[-1,1].flatMap(fn=>[-1,1].map(ks=>[ut(.1,.12,6,6).translate(fn*.9,3,ks*.9),"#46535e"])),[ve(2.6,.2,2.6,0,6,0),"#46535e"],[ve(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[ve(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),Ee=ni([[ve(.12,1.7,.12,-1.6,.85,0),"#53616b"],[ve(3.2,.09,.06,0,1.45,0),"#5b6973"],[ve(3.2,.09,.06,0,.8,0),"#5b6973"]]),ze=is.filter((fn,ks)=>ks%3===0).map(fn=>[Math.sign(fn[0])*(24+Math.abs(fn[0])*.5),.4+Ur(24+Math.abs(fn[0])*.5,fn[2])*.6,fn[2],1,0]);ct(zt,h,ze),ct(new kn(1.5,.7).translate(1.9,2.6,2.56),new Pn({color:12560744}),ze),ct(ee,h,is.filter((fn,ks)=>ks%3===1));let jn=[];for(let fn=Lt;fn>Ht+20;fn-=3.2)jn.push([-15.5,.2,fn,1,Math.PI/2],[15.5,.2,fn,1,Math.PI/2]);ct(Ee,h,jn),ct(co("#4a5a5e","#3e4c52"),h,fr.filter((fn,ks)=>ks%3===0))}ct(new $i(1,0),new vi({color:new ne(tt.yer[1]).lerp(new ne(9079430),.35),flatShading:!0}),ap),Vg(T,P,Ur,B);let ho=[],Yg=new ne(tt.sis);for(let zt=0;zt<46;zt++){let ee=-2.9+5.8*(zt+rt()*.7)/46,Ee=215+rt()*60,ze=20+rt()*34*(.45+Math.min(1,Math.abs(ee)*1.5)),jn=new ne(tt.dag[zt%2]).lerp(Yg,(Ee-215)/110+.12),fn=dr==="kanyon"?new Sn(15+rt()*9,24+rt()*10,ze*.8,7):new dn(26+rt()*24,ze,7,3);fn.rotateY(rt()*6).translate(Math.sin(ee)*Ee,ze*.36-3,-Math.cos(ee)*Ee),ho.push([fn,jn]),dr==="kar"&&ho.push([new dn(9+rt()*5,ze*.3,7).translate(Math.sin(ee)*(Ee-1),ze*.76-2,-Math.cos(ee)*(Ee-1)),"#d9e3e9"])}dr==="volkan"&&(ho.push([new Sn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new Sn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([zt,ee])=>{for(let Ee=0;Ee<7*ee;Ee++){let ze=13+Ee*6.63,jn=70-Ee*9.4,fn=zt+Math.sin(Ee*1.7)*.07;ho.push([ve(2.6+Ee*.35,12.4,2.6).rotateX(-.62).rotateY(-fn).translate(52+Math.sin(-fn)*ze*.97,jn,-205+Math.cos(fn)*ze*.97),Ee%2?"#b9552f":"#c26238"])}}));let qg=new ue(ni(ho),new vi({vertexColors:!0,flatShading:!0,fog:!1}));if(X.add(qg),dr==="us"){let zt=new ue(new fs(15,40),new Pn({fog:!1,map:Li(256,256,ee=>{ee.fillStyle="#cdd7e2",ee.fillRect(0,0,256,256),ee.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(Ee=>{ee.beginPath(),ee.arc(...Ee,0,7),ee.fill()})})}));zt.position.set(74,96,-260),zt.lookAt(0,0,0),X.add(zt)}let lp=[];for(let zt=0;zt<13;zt++){let ee=-2.4+4.8*rt(),Ee=235,ze=62+rt()*60,jn=3.4+rt()*3.4;for(let fn=0;fn<5;fn++)lp.push([new Zo(1,2).scale(jn*(1.7+rt()),jn*(.55+rt()*.3),jn).translate(Math.sin(ee)*Ee+(fn-2)*jn*1.5,ze+rt()*jn*.6,-Math.cos(ee)*Ee),"#ffffff"])}let Zg=new ue(ni(lp),new vi({color:new ne(tt.gok[1]).lerp(new ne(16777215),dr==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new ne(tt.gok[1]).multiplyScalar(.25)}));X.add(Zg),[H,X].forEach(zt=>zt.traverse(ee=>{ee!==zt&&(ee.updateMatrix(),ee.matrixAutoUpdate=!1)})),ot.count=0,mt.length=0,be.forEach(zt=>{zt.visible=!1}),Y()}let $t=170,ot=new Pi(new qn(1,1,1),Kt(16777215,{roughness:.85}),$t),mt=[],Mt=new Mn,Pt=new ne;for(let v=0;v<$t;v++)ot.setColorAt(v,Pt.set(16777215));ot.count=0,ot.frustumCulled=!1,ot.castShadow=!0,i.add(ot);let vt=["#B9854C","#A97540","#C29158","#8a5a2c"],st=Math.random;function Fe(v,T,P,z,B,tt,rt=1){for(let St=0;St<tt;St++){let Lt=st()*6.28,Ht=st()*z*.8;mt.push({x:v+Math.cos(Lt)*Ht,y:T+Math.sin(Lt)*Ht,z:P+st()*.2,vx:(Math.cos(Lt)*2.6+(st()-.5)*2)*rt,vy:(2+Math.sin(Lt)*2.4+st()*3)*rt,vz:(-1.2-st()*3.4)*rt,a:st()*6,b:st()*6,va:(st()-.5)*9,vb:(st()-.5)*7,w:z*(.22+st()*.34),h:z*(.12+st()*.16),d:.1+st()*.08,om:1.5+st()*.6,c:B&&St%3===0?B:vt[St%4]})}mt.length>$t&&mt.splice(0,mt.length-$t)}function he(v){for(let T=mt.length-1;T>=0;T--){let P=mt[T];P.vy-=12*v,P.x+=P.vx*v,P.y+=P.vy*v,P.z+=P.vz*v,P.a+=P.va*v,P.b+=P.vb*v;let z=F(P.z)+.08;P.y<z&&(P.y=z,P.vy<-1?P.vy*=-.28:P.vy=0,P.vx*=.7,P.vz*=.7,P.va*=.6,P.vb*=.6),(P.om-=v)<=0&&mt.splice(T,1)}ot.count=mt.length,mt.forEach((T,P)=>{let z=Math.min(1,T.om*2.4);Mt.position.set(T.x,T.y,T.z),Mt.rotation.set(T.a,T.b,T.a*.6),Mt.scale.set(T.w*z,T.h*z,T.d*z),Mt.updateMatrix(),ot.setMatrixAt(P,Mt.matrix),ot.setColorAt(P,Pt.set(T.c))}),ot.instanceMatrix.needsUpdate=!0,ot.instanceColor.needsUpdate=!0}let _e=Li(64,64,v=>{let T=v.createRadialGradient(32,32,2,32,32,31);T.addColorStop(0,"rgba(255,255,255,.85)"),T.addColorStop(.5,"rgba(255,255,255,.4)"),T.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=T,v.fillRect(0,0,64,64)}),be=[];for(let v=0;v<44;v++){let T=new Fs(new hs({map:_e,transparent:!0,opacity:0,depthWrite:!1}));T.visible=!1,i.add(T),be.push(T)}function gt(v,T,P,z,B,tt,rt=0,St=0,Lt=0,Ht=.42){for(let xe=0;xe<z;xe++){let le=be.find(Ve=>!Ve.visible);if(!le)return;le.visible=!0,le.material.color.set(tt||N.yol).multiplyScalar(.8),le.material.opacity=0,le.position.set(v+(st()-.5)*B,T+(st()-.5)*B*.6,P+(st()-.5)*B),le.userData={vx:rt*(.4+st()*.6)+(st()-.5)*.7,vy:St*(.4+st()*.6)+.25+st()*.4,vz:Lt*(.4+st()*.6)+(st()-.5)*.7,r:B*(.8+st()*.5),t:0,om:.9+st()*.5,g:Ht},le.scale.setScalar(.01)}}function wt(v){be.forEach(T=>{if(!T.visible)return;let P=T.userData;if(P.t+=v,P.t>=P.om){T.visible=!1;return}let z=P.t/P.om;P.vx*=Math.exp(-v*2),P.vz*=Math.exp(-v*2),T.position.x+=P.vx*v,T.position.y+=P.vy*v,T.position.z+=P.vz*v,T.scale.setScalar(P.r*(.8+z*1.5)),T.material.opacity=Math.min(1,z*7)*(1-z)*P.g})}let Tt={};function Xt(v,T,P,z,B){let tt=[v,T,P,z,B].join("|");if(Tt[tt])return Tt[tt];let rt=v==="kapak"?t.kapak(64):t.tahta(v,64,T,P,z,B),St=new zs(rt);St.colorSpace=ai,St.anisotropy=4;let Lt=Kt(16777215,{map:St,alphaTest:.5,roughness:.8});return Lt.userData.oran=rt.olcu/64,Tt[tt]=Lt}let Nt=(()=>{let v=new Zr;return v.moveTo(-1,.9),v.lineTo(0,1),v.lineTo(1,.9),v.lineTo(.94,-.15),v.quadraticCurveTo(.7,-.75,0,-1),v.quadraticCurveTo(-.7,-.75,-.94,-.15),v.closePath(),v})(),fe={yuvarlak:new Sn(1,1,.2,32).rotateX(Math.PI/2),kare:new qn(2,2,.2),kalkan:new Bs(Nt,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};fe.kapak=fe.yuvarlak;let jt=new kn(1,1),de=new qn(1,1,1),ae=[],ie=[];function Y(){Je.forEach(v=>{v.visible=!1}),nt([],0),ae.forEach(v=>i.remove(v)),ae=[],ie.forEach(v=>Mi(v.g)),ie=[],Ln&&(Mi(Ln.g),Ln=null),sp(),Object.values(ea).forEach(v=>v.forEach(T=>{T.visible=!1}))}let Ft=new bn(.5,18,14),Yt={kar:Kt(14542572,{roughness:.95}),cam:Kt(11106618),kanyon:Kt(6258566),volkan:Kt(10129034),us:Kt(9075270)},Te=()=>{let v=new ue(Ft,Yt[N.bitki]);return v.castShadow=!0,i.add(v),ae.push(v),v},Ct=()=>Yt[N.bitki].color.getHex(),Je=[gl(),gl(),gl(),gl()];Je.forEach(v=>i.add(v));let re=(v,T,P,z)=>{let B=Je[v];B.visible=z>.01,B.visible&&(B.position.set(T,F(P)+.09,P),B.material.opacity=.8*z)},ye=new dn(.26,.5,4).rotateX(Math.PI),U=Kt(14263083,{roughness:.6}),w=[0,1,2].map(()=>{let v=new ue(ye,U);return v.visible=!1,i.add(v),v}),nt=(v,T)=>w.forEach((P,z)=>{let B=v[z];P.visible=!!B,B&&(P.position.set(B.x,B.y+B.r+(B.guc?2.1:B.tip==="robot"?1.3:.55)+Math.sin(T*2)*.08,B.z),P.rotation.y=T*.8)});function G(v,T,P){let z=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let B=0;B<20;B++){let tt=st()*6.28;mt.push({x:v+Math.cos(tt)*.5,y:T-.7+st()*1.7,z:P-.4+st()*.4,vx:Math.cos(tt)*2.6,vy:2+st()*3.4,vz:Math.sin(tt)*2.2,a:st()*6,b:st()*6,va:(st()-.5)*6,vb:(st()-.5)*5,w:.25+st()*.4,h:.18+st()*.3,d:.14+st()*.2,om:1.9+st()*.7,c:z[B%4]})}}function J(v){if(v.tip==="fici"){Og(v);return}let T=new Bt,P=new Bt;T.add(P),T.userData={tb:P,k:""},v.nes=T;let z=v.kilit?"kapak":v.sekil,B=new ue(fe[z],v.zirh||v.kilit?x:M.k);B.scale.set(v.r*(v.zirh?1.05:.99),v.r*(v.zirh?1.05:.99),1),B.castShadow=!0,B.receiveShadow=!0;let tt=new ue(jt,Xt(z,v.renk,0,v.no,v.zirh));if(tt.position.z=.108,tt.receiveShadow=!0,P.add(B,tt),T.userData.yz=tt,T.userData.bd=B,v.tip==="robot"){let rt=ml(v.tn,v.atar);T.add(rt.g),T.userData.rb=rt,v.guc&&(T.userData.cb=dt(T),rt.g.scale.setScalar(1.16))}if(v.tip==="balon"){let rt=zg(v.renk).clone();rt.position.y=v.r,T.add(rt)}if(v.tip==="araba"){let rt=new ue(de,M.a);rt.castShadow=!0,T.add(rt),T.userData.kz=rt;let St=new Bt;C(St,ve(1.9,.3,1.1),M.b,0,.62,0),[-.6,.6].forEach(Ht=>[-.5,.5].forEach(xe=>C(St,ut(.3,.3,.16,14),j.siyah,Ht,.3,xe,Math.PI/2)));let Lt=Ue(St);Lt.traverse(Ht=>{Ht.castShadow=!0}),T.add(Lt),T.userData.ar=Lt}if(v.tip==="dik"||v.tip==="cik"||v.tip==="kacak"){let rt=new ue(de,M.a);if(rt.castShadow=!0,T.add(rt),T.userData.kz=rt,v.tip!=="cik"){let St=new ue(de,M.k);St.castShadow=!0,T.add(St),T.userData.ay=St}}v.tip==="ip"&&[-1,1].forEach(rt=>{let St=new ue(de,L);T.add(St),T.userData["i"+rt]=St}),i.add(T),ae.push(T)}let Et=[2238508,13208110,15327172].map(v=>new Pn({color:v,fog:!1})),kt=new kn(1,1),dt=v=>{let T=new Bt;return Et.forEach((P,z)=>{let B=new ue(kt,P);B.position.z=z*.012,T.add(B)}),T.children[0].scale.set(2.14,.34,1),T.children[2].scale.set(.05,.34,1),T.children[2].position.x=-1+2*.35,v.add(T),T};function pt(v){v.nes&&(i.remove(v.nes),ae=ae.filter(T=>T!==v.nes),v.nes=null)}function Dt(v,T){let P=v.nes;if(!P)return;let z=P.userData;if(v.tip==="fici"){Bg(v,T);return}let B=(v.k===void 0?1:v.k)*(v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)));if(v.k!==void 0&&P.scale.setScalar(.3+.7*B),P.visible=B>.01,!P.visible)return;let tt=v.kilit?"kapak":v.sekil,rt=Math.max(0,Math.min(3,Math.ceil((1-v.hp/v.mhp)*3))),St=tt+rt;if(z.k!==St){z.k=St;let le=Xt(tt,v.renk,tt==="kapak"?0:rt,v.no,v.zirh);z.yz.material=le,z.yz.scale.setScalar(le.userData.oran*v.r),tt!=="kapak"&&z.bd.geometry!==fe[tt]&&(z.bd.geometry=fe[tt])}let Lt=1-(1-B)*(1-B),Ht=v.tip==="dik"||v.tip==="kacak"||v.tip==="cik"||v.tip==="araba";z.ar&&z.ar.position.set(0,-v.y,-.25);let xe=Ht?(1-Lt)*(v.y+v.r+.4):0;if(P.position.set(v.x,v.y-xe,v.z),z.tb.scale.setScalar(Ht?1:.25+.75*Lt),z.tb.rotation.set(-v.sal*.16+Math.sin(T*11)*v.sal*.05,Ht?Math.PI*(1-er(.62,1,B)):0,(v.a||0)*.6+(v.don||0)),z.cb){let le=Math.max(.001,v.hp/v.mhp),Ve=z.cb.children[1];z.cg=(z.cg===void 0?1:z.cg)+(le-(z.cg===void 0?1:z.cg))*.14,Ve.scale.set(2*z.cg,.2,1),Ve.position.x=-1+z.cg,z.cb.position.set(0,2.55,.3)}if(z.rb){let le=z.rb;le.g.position.y=-v.y,le.alt.rotation.y=v.ay||0,le.ust.rotation.z=(v.eg||0)+Math.sin(T*11)*v.sal*.03,le.kol.rotation.x=-(v.kolA||0)+(v.atar?0:.7),P.scale.setScalar(.6+.4*Lt)}if(z.kz){let le=v.y-0;z.kz.scale.set(.2,le+.2,.16),z.kz.position.set(0,-le/2,-.2),z.ay&&(z.ay.scale.set(1,.16,.5),z.ay.position.set(0,-v.y+.08,-.2))}v.tip==="ip"&&[-1,1].forEach(le=>{let Ve=z["i"+le],Pe=le*v.r*.55,Ne=v.r*.6,un=v.bx+le*v.r*.55-v.x,Ye=v.by-v.y,Vn=Math.hypot(un-Pe,Ye-Ne);Ve.scale.set(.055,Vn*Lt,.055),Ve.position.set((Pe+un)/2,(Ne+Ye)/2,0),Ve.rotation.z=-Math.atan2(un-Pe,Ye-Ne)})}function W(v,T){let P=new Bt;v(P);let z=Ue(P);z.position.z=T,i.add(z);let B={g:z,gel:0,git:null,h:9};return ie.push(B),B}let xt=(v,T,P,z)=>W(B=>{P.forEach(rt=>{C(B,ve(T-v+.5,.12,.12),V,(v+T)/2,rt,-.26),C(B,ve(T-v+.5,.05,.2),x,(v+T)/2,rt-.09,-.26)});let tt=Math.max(...P)+.6;[v-.35,T+.35].forEach(rt=>{C(B,ve(.34,tt,.34),x,rt,tt/2,-.26),C(B,ve(.9,.2,1.1),M.k,rt,.1,-.26)})},z),ft=(v,T,P,z)=>W(B=>{C(B,ve(T-v+1.6,.38,.38),M.a,(v+T)/2,P+.2,0),[v-.3,T+.3].forEach((tt,rt)=>{C(B,ve(.4,P+.4,.4),M.a,tt,P/2+.2,0),C(B,ve(.24,1.9,.24),M.k,tt+(rt?-.65:.65),P-.65,0,0,0,rt?-.78:.78),C(B,ve(1.3,.24,1.3),M.k,tt,.12,0),[-1,1].forEach(St=>C(B,ve(.2,1.5,.2),M.k,tt,.7,St*.45,St*.6))})},z),Ot=(v,T)=>W(P=>{v.forEach(([z,B])=>{let tt=Ut(B).clone();tt.position.set(z,B/2,.55),P.add(tt),tt.children.forEach(rt=>{rt.geometry=rt.geometry.clone()})})},T),Rt={};function Ut(v){if(Rt[v])return Rt[v];let T=new Bt,P=v*.13;C(T,ve(v*.94,v*.94,v*.94),M.b);for(let z of[-1,1])for(let B of[-1,1])C(T,ve(v,P,P),M.k,0,z*(v-P)/2,B*(v-P)/2),C(T,ve(P,v,P),M.k,z*(v-P)/2,0,B*(v-P)/2),C(T,ve(P,P,v),M.k,z*(v-P)/2,B*(v-P)/2,0);return[-1,1].forEach(z=>{C(T,ve(P,v*1.2,P*.7),M.k,0,0,z*v*.465,0,0,.785),C(T,ve(P*.7,v*1.2,P),M.k,z*v*.465,0,0,.785,0,0)}),Rt[v]=Ue(T)}function pe(v,T,P){let z=Ut(P).clone();return z.position.set(v,P/2+F(T),T),z.rotation.y=v*7%.6,i.add(z),ae.push(z),z}let Le=Kt(5998487,{roughness:.22,metalness:.25,transparent:!0,opacity:.86}),At=Kt(8022860,{roughness:1}),ge=Kt(8751756,{roughness:1,flatShading:!0});function De(v,T){let P=new Bt;C(P,new kn(120,T+1.6).rotateX(-Math.PI/2),At,0,.045,0);let z=C(P,new kn(120,T).rotateX(-Math.PI/2),Le,0,.085,0);z.receiveShadow=!0;let B=[];for(let rt=0;rt<16;rt++){let St=(rt%2?1:-1)*(4.8+st()*14),Lt=new ue(new $i(.3+st()*.4,0),ge);Lt.position.set(St,.1,(st()<.5?-1:1)*T*.5+st()*.6),Lt.scale.y=.6,B.push(Lt)}let tt=new Bt;return B.forEach(rt=>tt.add(rt)),P.add(Ue(tt)),P.position.set(0,0,v),H.add(P),P}function Wt(v){i.remove(v),ae=ae.filter(T=>T!==v)}function sn(v){for(let T=ie.length-1;T>=0;T--){let P=ie[T];if(P.git!==null){if(P.git+=v,P.git>1.4){Mi(P.g),ie.splice(T,1);continue}P.g.position.y=-er(.1,1.4,P.git)*11}else P.gel=Math.min(1,P.gel+v*1.6),P.g.position.y=-(1-er(0,1,P.gel))*11}}function Bn(){ie.forEach(v=>{v.git===null&&(v.git=0)})}let Ln=null,me=1/40,zl=(v,T)=>new kn(v*me,T*me);function ku(v){let T=new Bt;return v.forEach(P=>{let z=new Bt;P({k:(St,Lt,Ht,xe,le,Ve,Pe=0,Ne=0,un=0,Ye=0)=>C(z,_t(xe*me,le*me,Ve*me,.05),St,(Lt+xe/2-190)*me,(400-Ht-le/2)*me,Pe*me,un,Ye,Ne),s:(St,Lt,Ht,xe,le,Ve=0,Pe)=>C(z,ut(xe*me,(Pe||xe)*me,le*me,26),St,(Lt-190)*me,(400-Ht)*me,Ve*me,Math.PI/2),q:z,g:(St,Lt,Ht,xe,le=0,Ve=0,Pe=0,Ne=0)=>C(z,St,Lt,(Ht-190)*me,(400-xe)*me,le*me,Ve,Pe,Ne)});let B=Ue(z),tt=new Ei().setFromObject(B),rt=tt.getCenter(pn(0,0,0));B.children.forEach(St=>St.geometry.translate(-rt.x,-rt.y,-rt.z)),B.position.copy(rt),B.userData={o:rt.clone()},T.add(B)}),T}let Ol={kale:{on:66,kur:()=>{let v=(T,P)=>z=>{z.k(M.a,T,40,96,360,96);for(let B=0;B<3;B++)[-1,1].forEach(tt=>z.k(M.b,T-4+B*38,14,28,32,24,tt*40));[-1,1].forEach(B=>z.k(M.b,T-6+(B>0?80:0),14,28,32,24,0)),z.k(M.k,T-6,40,108,12,108),z.k(M.k,T-6,178,108,12,106),z.k(M.k,T-8,376,112,24,112),z.k(S,T+40,316,16,46,100),z.k(M.k,T+45,-46,6,62,6),z.g(en(rn([[0,0],[1.3,-.35],[0,-.75]]),.06,0),P,T+51,-44,0)};return[v(14,j.kirmizi),v(270,j.kirmizi),T=>{T.k(M.b,106,128,84,272,60),T.k(M.k,106,126,84,10,70),[110,152].forEach(P=>T.k(M.a,P,100,30,30,26,18))},T=>{T.k(M.b,190,128,84,272,60),T.k(M.k,190,126,84,10,70),[196,239].forEach(P=>T.k(M.a,P,100,30,30,26,18))},T=>{T.k(S,146,318,88,82,64),T.g(ut(44*me,44*me,64*me,24),S,190,322,0,Math.PI/2),[158,180,202,222].forEach(P=>T.k(x,P-3,292,6,108,6,34)),[330,364].forEach(P=>T.k(x,146,P,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let v=(P,z,B)=>tt=>{tt.g(ut(5*me,7*me,B*me,12),M.k,P,z+B/2,0)},T=(P,z,B,tt)=>rt=>{let St=new Sn(B*.62*me,B*.62*me,tt*me,14,1,!0,-.95,1.9).scale(1,1,.55);rt.g(St,O,P+B/2,z+tt/2,-14),rt.k(M.k,P-8,z-5,B+16,9,9,4),rt.k(M.k,P-4,z+tt-3,B+8,7,7,4)};return[P=>{P.g(en(rn([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),M.a,190,400,0),P.g(en(rn([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),M.k,190,400,0),P.g(en(rn([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),M.k,190,400,0),[120,160,220,260].forEach(z=>{P.k(S,z-11,334,22,20,126),P.g(ut(6*me,6*me,30*me,12),x,z,344,70,Math.PI/2)})},P=>{P.k(M.b,292,196,62,50,90),P.k(M.k,288,190,70,9,98)},v(96,10,250),v(286,24,220),v(190,0,260),T(34,40,124,140),T(226,50,120,140),T(140,18,100,120),P=>{P.k(M.k,-40,214,78,9,9,0,.32),P.g(en(rn([[0,0],[1.3,-.35],[0,-.75]]),.06,0),j.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[v=>{let T=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([P,z])=>new bt(P,z));v.g(new Gs(T,20).rotateZ(-Math.PI/2),M.a,190,140,0),[90,160,240,310].forEach((P,z)=>v.g(new Fn([1.24,1.26,1.12,.8][z],.05,6,26),M.k,P,140,0,0,Math.PI/2)),v.g(new bn(.55,18,12,0,7,0,1.6),j.isin,160,96,0)},v=>v.k(M.b,86,206,208,14,300,0,0),v=>v.k(M.b,96,74,176,12,270,-10,0),v=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([T,P])=>v.k(M.k,T,80,8,134,8,P*96))},v=>{v.g(en(rn([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),M.b,340,150,0),v.k(M.b,318,132,52,9,130,0)},v=>{v.k(x,2,62,10,164,20,0,0),v.g(ut(.36,.3,.5,16),j.kirmizi,6,144,0,0,0,Math.PI/2)},v=>{[140,210].forEach(T=>{v.k(M.k,T,220,8,36,8,30),v.k(M.k,T,220,8,36,8,-30)}),[-34,34].forEach(T=>v.s(j.siyah,178,262,17,12,T))}]},cark:{on:34,kur:()=>{let v=(P,z)=>{let B=new Zr;return B.absarc(0,0,164*me,P,z,!1),B.absarc(0,0,122*me,z,P,!0),B.closePath(),en(B,1,.05)},T=[P=>{P.s(M.k,190,172,62,48),P.s(x,190,172,30,62)}];for(let P=0;P<4;P++)T.push(z=>{z.g(v(P*Math.PI/2,(P+1)*Math.PI/2),P%2?M.a:M.b,190,172,0),[.25,.75].forEach(B=>{let tt=(P+B)*Math.PI/2;z.g(ve(122*me,.55,.5,61*me,0,0),M.k,190,172,0,0,0,tt)});for(let B=0;B<4;B++){let tt=(P+(B+.5)/4)*Math.PI/2;z.g(ve(.22,.9,1.3,167*me,0,0),M.k,190,172,0,0,0,tt)}});return T}},robot:{on:62,kur:()=>[v=>{v.k(M.b,134,14,112,104,96),v.k(M.k,128,8,124,10,106),[156,206].forEach(T=>{v.k(S,T-2,92,28,12,100)}),v.k(x,120,44,14,38,40),v.k(x,246,44,14,38,40),v.k(x,186,-24,8,36,8),v.s(j.kirmizi,190,-28,9,14)},v=>{v.k(M.a,104,140,172,166,110),v.k(M.k,98,136,184,12,120),v.k(M.k,98,296,184,14,120),v.k(x,172,116,36,26,40)},v=>{v.k(M.b,22,150,56,128,70),v.k(M.k,76,172,30,26,34),v.k(M.k,16,144,68,14,82),v.k(x,26,276,14,34,40),v.k(x,60,276,14,34,40)},v=>{v.k(M.b,302,150,56,128,70),v.k(M.k,274,172,30,26,34),v.k(M.k,296,144,68,14,82),v.k(x,306,276,14,34,40),v.k(x,340,276,14,34,40)},v=>{v.k(M.a,98,306,58,78,76),v.k(M.k,88,378,76,22,116,10)},v=>{v.k(M.a,224,306,58,78,76),v.k(M.k,214,378,76,22,116,10)}]}};function Bl(v,T,P,z,B){let tt=Ol[v],rt=new Bt,St=ku(tt.kur()),Lt=t.DEV[v].don?172:200;St.position.y=-(400-Lt)*me;let Ht=new Bt;return Ht.add(St),rt.add(Ht),rt.scale.setScalar(T*40),rt.position.set(P,z+(400-Lt)*T,B),i.add(rt),Ln={g:rt,dn:Ht,ic:St,tip:v,t:0,dus:!1,gel:0,y0:z+(400-Lt)*T,h:11},t.DEV[v].don&&(Ln.tk=W(xe=>{let le=z+(400-Lt)*T;[-1,1].forEach(Ve=>{[-1,1].forEach(Pe=>C(xe,ve(.42,Math.hypot(le,2.2)+.4,.34),M.k,Pe*1.1+P,le/2,Ve*1-.15,0,0,Pe*Math.atan2(2.2,le))),C(xe,ve(5.2,.3,.7),M.a,P,.15,Ve*1-.15)})},B)),t.DEV[v].asili&&(Ln.tk=ft(P-220*T,P+220*T,z+432*T,B-.3)),tt.on*T}function Dr(v,T){if(!Ln)return;let P=Ln;if(P.gel=Math.min(1,P.gel+v*.9),!P.dus){P.g.position.y=P.y0-(1-er(0,1,P.gel))*12,P.dn.rotation.z=-T;return}P.t+=v,P.ic.children.forEach((z,B)=>{let tt=z.userData;tt.v||(tt.v=pn(tt.o.x*.16+(B*37%7-3)*.03,.3+B%3*.12,.25+B%2*.2),tt.w=pn(.16+B%3*.06,.05,-Math.sign(tt.o.x||1)*(.14+B%4*.04))),!(P.t<B*.09)&&(tt.v.y-=v*1.9,z.position.addScaledVector(tt.v,v),z.rotation.x+=tt.w.x*v,z.rotation.z+=tt.w.z*v)}),P.t>3.4?(Mi(P.g),Ln=null):P.t>1.8&&(P.g.position.y-=v*4*(P.t-1.8))}function ao(){Ln&&(Ln.dus=!0)}let ea={},Cs={top:()=>{let v=new Bt;return C(v,ut(.17,.19,.6,14),j.pirinc,0,0,.1,-Math.PI/2),C(v,new dn(.17,.42,14),j.koyu,0,0,-.4,-Math.PI/2),Ue(v)},ry:()=>{let v=new Bt;return C(v,ut(.17,.19,.7,14),j.isin,0,0,.1,-Math.PI/2),C(v,new dn(.17,.5,14),j.beyaz,0,0,-.48,-Math.PI/2),Ue(v)},mk:()=>{let v=new Bt;return C(v,ut(.045,.05,.5,8),j.pirinc,0,0,0,-Math.PI/2),Ue(v)},rk:()=>{let v=new Bt;return C(v,ut(.14,.14,.8,12),j.beyaz,0,0,.1,-Math.PI/2),C(v,new dn(.14,.34,12),j.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(T=>C(v,ve(T?.03:.5,T?.5:.03,.26),j.kirmizi,0,0,.42)),Ue(v)},hv:()=>{let v=new Bt;return C(v,new bn(.3,16,12),j.koyu),C(v,ut(.12,.2,.3,10),j.celik,0,0,.32,-Math.PI/2),Ue(v)}};Cs.dr=Cs.mk,Cs.bm=bd;let Lr=Cm(i);function oo(v){let T=ea[v]||(ea[v]=[]),P=T.find(z=>!z.visible);return P||(P=Cs[v](),P.traverse(z=>{z.receiveShadow=!1}),i.add(P),T.push(P)),P.visible=!0,P}let Gl=pn(0,0,0);function Is(v,T,P,z,B,tt,rt,St){v.position.set(T,P,z),v.lookAt(Gl.set(T-B,P-tt,z-rt)),v.scale.setScalar(St)}let Hl=(v,T,P,z)=>{let B=new Pi(new bn(z,8,6),new Pn({color:T,transparent:!0,opacity:P,depthWrite:!1}),v);return B.frustumCulled=!1,B.visible=!1,i.add(B),B},Vl=Hl(60,16777215,.8,.085),Wl=Hl(60,16777215,.3,.06);function Xl(v,T){if(v.visible=!!T&&T.length>2,!v.visible)return;let P=Math.min(60,T.length/3|0);v.count=P;for(let z=0;z<P;z++)Mt.position.set(T[z*3],T[z*3+1],T[z*3+2]),Mt.rotation.set(0,0,0),Mt.scale.setScalar(1+z*.045),Mt.updateMatrix(),v.setMatrixAt(z,Mt.matrix);v.instanceMatrix.needsUpdate=!0}let Du=v=>Xl(Vl,v),Lu=v=>Xl(Wl,v),Yl=[Kt(12165228,{roughness:1}),Kt(10849628,{roughness:1})],R=Kt(13214780,{roughness:.7}),K=Kt(10127954,{roughness:.8}),ht=new vr(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),it=(v,T)=>W(P=>{v.forEach(z=>{let B=Math.round(z.h/.42),tt=Math.max(2,Math.round(z.w/.95));for(let rt=0;rt<B;rt++)for(let St=0;St<tt;St++)C(P,ht,Yl[(rt+St)%2],z.x-z.w/2+(St+.5)*z.w/tt+(rt%2?.12:-.12),.2+rt*.42,z.z-T)})},T),at=(v,T,P,z)=>{let B=new Bt,tt=new Bt;C(B,ve(.14,9,.14),x,-v/2-.14,4.5,0),C(B,ve(.14,9,.14),x,v/2+.14,4.5,0),C(tt,ve(v,T,.16),V,0,0,0),[-.3,.3].forEach(St=>C(tt,ve(v,T*.1,.02),K,0,T*St,.1)),tt.name="p";let rt=Ue(tt);return B.add(rt),B.position.set(P,0,z),B.userData.p=rt,i.add(B),ae.push(B),B},Gt=(v,T,P,z,B)=>{let tt=new Bt,rt=new Bt;C(rt,new Fn(z*.62,.13,6,36),M.k);for(let Lt=0;Lt<B;Lt++)C(rt,ve(z,.22,.2,z/2,0,0),M.k,0,0,0,0,0,Lt*6.2832/B);C(rt,ut(.42,.42,.5,16),x,0,0,0,Math.PI/2);let St=Ue(rt);return St.position.set(0,T,-.35),tt.add(St),[-1,1].forEach(Lt=>C(tt,ve(.32,Math.hypot(T,1.5)+.2,.3),M.a,Lt*.75,T/2,-.75,0,0,Lt*Math.atan2(1.5,T))),tt.position.set(v,0,P),tt.userData.d=St,i.add(tt),ae.push(tt),tt},Qt=v=>Wt(v),It=null;function qt(v,T){It&&i.remove(It);let P=new Bt,z=new Bt,B=F(v);C(P,ve(.36,1.5,.36),x,-T,.75,0),C(P,ve(.3,1.1,.3),x,T,.55,0);let tt=6,rt=St=>{let Lt=new Bt;for(let xe=0;xe<tt;xe++)C(Lt,ve(T/tt-.01,.2,.16,St*(xe+.5)*T/tt,0,0),xe%2?x:R);let Ht=Ue(Lt);return Ht.position.set(-St*T,1.05,0),P.add(Ht),Ht};P.userData.k=[rt(1),rt(-1)],P.position.set(0,B,v),i.add(P),It=P}function oe(v){It&&It.userData.k.forEach((T,P)=>{T.rotation.z=(P?-1:1)*v*1.35})}function Ae(){It&&i.remove(It),It=null}function We(v){return Lr.bag(i),Z&&Z.at(),Z=_d(t,v),i.add(Z.kok),Z}let te=()=>g<m?0:1.3+Z.olcu.en*.95;function Ge(v,T,P,z){let B=F(T)*.45,tt=Z.olcu,rt=(g<m?2.4:1.9)+tt.yuk,St=4.8+tt.L*1.12,Lt=v.fov*Math.PI/360,Ht=Math.atan2(rt,St-tt.L/2-.1),xe=Ht-Math.atan(Math.tan(Lt)*(g<m?.72:.93)),le=Math.sin(P),Ve=Math.cos(P),Pe=te();v.position.set(le*St+Ve*Pe+(z||0),rt+B,T+Ve*St-le*Pe);let Ne=pn(0,0,0).set(-le*Math.cos(xe),-Math.sin(xe),-Ve*Math.cos(xe));v.lookAt(v.position.clone().add(Ne)),v.updateMatrixWorld(!0)}function Cn(v){return Ge(s,v,0),s}function hn(v,T){let P=Z.olcu,z=-.62+Math.sin(T*.16)*.22,B=(4.8+P.L*1.7)*(g<m?1.42:1);r.position.set(Math.sin(z)*B,1.3+P.yuk*.62,v-Math.cos(z)*B),r.lookAt(0,P.yuk*(g<m?1.35:1.05)+.3,v),r.updateMatrixWorld(!0)}let on=new yi(336,210),Nn=new Un(58,1.6,.5,300),Jt=new ue(new kn(1,1),new Pn({map:on.texture,fog:!1,depthTest:!1,depthWrite:!1}));Jt.renderOrder=999,Jt.visible=!1,Jt.frustumCulled=!1,r.add(Jt),i.add(r);let Ce={on:0,n:0,hz:0},Ie=pn(0,0,0),si=pn(0,0,0),Gn=pn(0,0,0);function na(v,T){if(Ce.on=v,Ce.hz=0,Jt.visible=!!v,Z&&Z.icGor(!!v),v||Object.values(Lr.L||{}).forEach(P=>{P.g.visible=!0}),v&&T){let P=Math.tan(r.fov*Math.PI/360),z=g/m;Jt.position.set(((T.x+T.w/2)/g*2-1)*P*z,(1-(T.y+T.h/2)/m*2)*P,-1),Jt.scale.set(T.w/m*2*P,T.h/m*2*P,1)}}function cr(v){Z.kok.updateMatrixWorld(!0),Ie.copy(Z.goz),Z.kule.localToWorld(Ie),si.copy(Z.goz),si.x+=10,si.y+=Math.tan(Math.min(.9,v*.62))*10-(g<m?-.9:1.3),g<m&&(Ie.y+=.35),Z.kule.localToWorld(si);let T=Math.tan(Math.min(.9,v*.62))*.8,P=-(g<m?-.9:1.3)+(si.y-Ie.y-T*12.5+(g<m?-.9:1.3))*.05,z=Math.atan2(si.x-Ie.x,-(si.z-Ie.z))*(g<m?.35:0);Ce.hz||(Ce.y=Ie.y,Ce.e=P,Ce.b=z,Ce.k=T,Ce.x=Ie.x,Ce.hz=1),Ce.x+=(Ie.x-Ce.x)*.1,Ce.y+=(Ie.y-Ce.y)*.07,Ce.e+=(P-Ce.e)*.04,Ce.b+=(z-Ce.b)*.11,Ce.k+=(T-Ce.k)*.11,Object.values(Lr.L||{}).forEach(B=>{B.g.visible=B.p.distanceTo(Ie)>7}),r.position.set(Ce.x,Ce.y,Ie.z),si.set(Ce.x+Math.sin(Ce.b)*10,Ce.y+Ce.e+Ce.k,Ie.z-Math.cos(Ce.b)*10),r.lookAt(si),r.updateMatrixWorld(!0)}function Nr(v,T,P){P?Gn.copy(T):Gn.lerp(T,.06),Nn.position.set(v.x,v.y-.35,v.z),Nn.lookAt(Gn),Nn.updateMatrixWorld(!0)}let He=pn(0,0,0);function Xn(v,T,P,z){z=z||r,He.set(v,T,P).applyMatrix4(z.matrixWorldInverse);let B=-He.z;return He.applyMatrix4(z.projectionMatrix),{x:(He.x+1)/2*g,y:(1-He.y)/2*m,k:m/2/Math.tan(z.fov*Math.PI/360)/B,on:B>0}}let pi=new tl,mn=new bt;function Hn(v,T,P,z){mn.set(v/g*2-1,1-T/m*2),pi.setFromCamera(mn,z||r);let B=pi.ray.origin,tt=pi.ray.direction,rt=tt.z<-.01?(P-B.z)/tt.z:60;return tt.y<0&&B.y+tt.y*rt<.05&&(rt=(.05-B.y)/tt.y),pn(B.x+tt.x*rt,B.y+tt.y*rt,B.z+tt.z*rt)}function Xi(v,T,P){rp(v),Wg(v,P||0),he(v),wt(v),sn(v),Dr(v,T)}function ql(v){lt.position.set(0,0,v),X.position.set(0,0,v);let T=34/1536,P=Math.round(v/T)*T;c.target.position.set(0,0,P-10),c.position.set(-15,27,P+9),Z&&(Z.kok.position.z=v),Ce.on&&Ce.n++%4===0&&(Jt.visible=!1,Z.icGor(!1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(on),e.render(i,Nn),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,Z.icGor(!0),Jt.visible=!0),e.render(i,r)}let hr=new yr;hr.background=new ne(8160909),hr.environment=o,hr.environmentIntensity=.5,hr.fog=new cs(8160909,24,52),hr.add(new gs(16777215,7827818,1.5));let ia=new xs(16773852,2.6);ia.position.set(6,11,-9),ia.castShadow=!0,ia.shadow.mapSize.set(1024,1024),Object.assign(ia.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),ia.shadow.normalBias=.04,hr.add(ia);{let v=new ue(new fs(60,40).rotateX(-Math.PI/2),Kt(6055018,{roughness:.9}));v.receiveShadow=!0;let T=new ue(new Kr(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Kt(13214780,{roughness:.9}));T.receiveShadow=!0;let P=new ue(new Sn(4.55,4.55,.02,56),Kt(7042170,{roughness:.85}));P.receiveShadow=!0,hr.add(v,T,P)}let lo=new Un(30,1,.5,120);function ep(v,T,P,z,B,tt){let rt=v.width,St=v.height;if(!rt||!St)return;let Lt=T.kok.parent;hr.add(T.kok);let Ht=T.kok.position.clone(),xe=T.kok.rotation.clone();T.kok.position.set(0,0,0),T.kok.rotation.set(0,0,0),T.kok.scale.setScalar(tt||1),lo.aspect=rt/St;let le=B||7+T.olcu.L*.85;lo.position.set(Math.sin(P)*le,z,-Math.cos(P)*le),lo.lookAt(0,B?T.olcu.tepe*.42:T.olcu.tepe*.46,0),lo.updateProjectionMatrix();let Ve=Math.min(1,1e3/rt);e.setPixelRatio(1),e.setSize(Math.round(rt*Ve),Math.round(St*Ve),!1),e.render(hr,lo),v.getContext("2d").drawImage(n,0,0,rt,St),T.kok.scale.setScalar(1),T.kok.position.copy(Ht),T.kok.rotation.copy(xe),hr.remove(T.kok),Lt&&Lt.add(T.kok)}let Zl=Im(t,e,o),wg={basla:(v,T,P)=>Zl.basla(v,T,Z,P),adim:Zl.adim,ciz:()=>Zl.ciz(g,m),bitir:Zl.bitir},Kl={},np=v=>[v.gv,v.nm,v.boya,v.tp,JSON.stringify(v.pr||0),v.aci,v.kit,v.pl].join("|"),Rg=v=>!!Kl[np(v)];function Cg(v,T){let P=np(T);if(!Kl[P]){let z=_d(t,Object.assign({sl:{}},T)),B=t.tuval(300,156);z.guncelle(0,0,.4),ep(B,z,T.aci||.95,1.6+z.olcu.yuk*.9,(T.yakin?3:4.4)+z.olcu.L*(T.yakin?1.05:1.42)),z.at(),Kl[P]=B}v.drawImage(Kl[P],-150,-78)}function Ig(v){let T=!1,P=()=>{T||(T=!0,v())};setTimeout(P,6e3);let z=["top","mk"].map(oo);e.compileAsync(i,r).then(P,P),z.forEach(B=>{B.visible=!1})}let Pg={a:M.a,b:M.b,k:M.k,dm:x,kr:S,kz:j.kirmizi,bz:O},Sb=window.BOSS,kg=Kt(8094860,{roughness:.5,metalness:.4}),Yn=null,ra=[],ns=v=>(v-190)*me,ur=v=>(400-v)*me;function Dg(v,T){let P=Pg[T[1]];if(T[0]==="k")C(v,_t(T[4]*me,T[5]*me,T[6]*me,.04),P,ns(T[2]+T[4]/2),ur(T[3]+T[5]/2),(T[7]||0)*me);else if(T[0]==="d")C(v,ut(T[4]*me,T[4]*me,T[5]*me,24),P,ns(T[2]),ur(T[3]),(T[6]||0)*me,Math.PI/2);else if(T[0]==="p"){let z=T[2].map(B=>[ns(B[0]),ur(B[1])]);Vr.area(z.map(B=>new bt(B[0],B[1])))<0&&(z=z.reverse()),C(v,en(rn(z),T[3]*me,T[3]>12?.05:.02),P,0,0,(T[4]||0)*me)}else{let z=new bn(1,26,18).scale(T[4]*me,T[5]*me,T[5]*me);C(v,z,P,ns(T[2]),ur(T[3]),0),[.35,.94].forEach(B=>[-1,1].forEach(tt=>{B>.9&&C(v,new Fn(T[5]*me*.62,.06,6,24),M.k,ns(T[2]+tt*T[4]*.78),ur(T[3]),0,0,Math.PI/2)}))}}function ip(v,T){let P=T.pr?T.pr.q.o:v.Q.govde,z=0;return P.forEach(B=>{let tt,rt,St,Lt,Ht;if(B[0]==="k")tt=B[2],rt=B[3],St=tt+B[4],Lt=rt+B[5],Ht=B[6]/2+(B[7]||0);else if(B[0]==="d")tt=B[2]-B[4],St=B[2]+B[4],rt=B[3]-B[4],Lt=B[3]+B[4],Ht=B[5]/2+(B[6]||0);else if(B[0]==="p"){let xe=B[2].map(Ve=>Ve[0]),le=B[2].map(Ve=>Ve[1]);tt=Math.min(...xe),St=Math.max(...xe),rt=Math.min(...le),Lt=Math.max(...le),Ht=B[3]/2+(B[4]||0)}else tt=B[2]-B[4],St=B[2]+B[4],rt=B[3]-B[5],Lt=B[3]+B[5],Ht=B[5];tt<T.px+T.r*.7&&St>T.px-T.r*.7&&rt<T.py+T.r*.7&&Lt>T.py-T.r*.7&&(z=Math.max(z,Ht))}),z}function Lg(v){sp();let T=new Bt,P=new Bt,z=new Bt;T.add(P),P.add(z),z.position.set(0,-ur(300),0);let B=Ye=>{let Vn=new Bt;return Ye.forEach(Ri=>Dg(Vn,Ri)),Ue(Vn)},tt=v.Q.govde,rt=[];for(let Ye=0;Ye<tt.length;Ye+=2)rt.push(tt.slice(Ye,Ye+2));let St=rt.map(Ye=>{let Vn=B(Ye);return z.add(Vn),Vn}),Lt=v.L.map(Ye=>{if(Ye.yok)return null;let Vn=Ye.q.pv||[190,200],Ri=new Bt,li=B(Ye.q.o);return li.position.set(-ns(Vn[0]),-ur(Vn[1]),0),Ri.add(li),z.add(Ri),Ri}),Ht=v.Q.cek,xe=(Ht[2]+7)*me,le=ip(v,v.H[v.H.length-1])*me,Ve=new Bt,Pe=[-1,1].map(Ye=>{let Vn=C(Ve,ve(1,xe*2,.16),kg,0,0,.36);return Vn.castShadow=!0,Vn.userData.s=Ye,Vn}),Ne=new Bt;[-1,1].forEach(Ye=>{C(Ne,ve(.2,xe*2+.4,.5),x,Ye*(xe+.1),0,.2),C(Ne,ve(xe*2+.4,.2,.5),x,0,Ye*(xe+.1),.2)}),C(Ne,ve(xe*2,xe*2,.06),S,0,0,.02);let un=Ue(Ne);Ve.add(un),Ve.position.set(ns(Ht[0]),ur(Ht[1]),le),z.add(Ve),T.scale.setScalar(v.o*40),T.position.set(v.X,v.taban,v.z),i.add(T),Yn={d:v,g:T,gv:P,ic:z,govde:St,par:Lt,kn:Pe,kp:Ve,r:xe,gel:0},rp(0)}function rp(v){for(let Lt=ra.length-1;Lt>=0;Lt--){let Ht=ra[Lt];(Ht.t+=v)<0||(Ht.v.y-=v*Ht.yc,Ht.m.position.addScaledVector(Ht.v,v),Ht.m.rotation.x+=Ht.w.x*v,Ht.m.rotation.z+=Ht.w.z*v,Ht.m.position.y<Ht.alt&&Ht.v.y<0&&(Ht.v.set(Ht.v.x*.4,0,Ht.v.z*.4),Ht.w.multiplyScalar(.3),Ht.yc=0,Ht.bat||(Ht.bat=Ht.t)),Ht.bat&&Ht.t>Ht.bat+.8&&(Ht.m.position.y-=v*1.6),Ht.t>3.4&&(Mi(Ht.m),ra.splice(Lt,1)))}if(!Yn)return;let{d:T,g:P,gv:z,par:B,kn:tt,r:rt}=Yn;Yn.gel=Math.min(1,Yn.gel+v*.7),P.position.y=T.taban-(1-er(0,1,Yn.gel))*12,z.position.set(T.bx*me,ur(300)-T.by*me,0),z.rotation.z=-T.ba,B.forEach((Lt,Ht)=>{if(!Lt)return;let xe=T.L[Ht],le=xe.q.pv||[190,200];Lt.position.set(ns(le[0]+xe.dx),ur(le[1]+xe.dy),0),Lt.rotation.z=-xe.a});let St=rt*(1-T.kapi*.86);tt.forEach(Lt=>{Lt.scale.x=St,Lt.position.x=Lt.userData.s*(rt-St/2)})}function Jl(v,T,P){v.updateMatrixWorld(!0);let z=new Ei().setFromObject(v),B=z.getCenter(pn(0,0,0)),tt=new Bt;tt.position.copy(B),i.add(tt),tt.updateMatrixWorld(!0),tt.attach(v),ra.push({m:tt,t:-(T||0)*.08,yc:P,alt:Math.min(B.y,(z.max.y-z.min.y)*.3+.2),v:pn((B.x-Yn.d.X)*.22,.7,.9),w:pn(.35,0,-Math.sign(B.x-Yn.d.X||1)*.4)})}function Ng(v){let T=Yn.par[v];if(!T)return;let P=new Ei().setFromObject(T),z=P.getCenter(pn(0,0,0));Yn.par[v]=null,Jl(T,0,5),Fe(z.x,z.y,z.z+.8,1.6,null,12,.9),gt(z.x,z.y,z.z+1,3,2,10521454,0,0,0,.3)}function Ug(){if(!Yn)return;let v=0;Yn.par.forEach(T=>{T&&Jl(T,v++,2.6)}),Yn.govde.forEach(T=>Jl(T,v++,2.6)),Jl(Yn.kp,v,2.6),Mi(Yn.g),Yn=null}function sp(){Yn&&(Mi(Yn.g),Yn=null),ra.forEach(v=>Mi(v.m)),ra=[]}function Fg(v,T,P){for(let z=0;z<26;z++)mt.push({x:v+(st()-.5)*4,y:T+(st()-.5)*2,z:P,vx:(st()-.5)*7,vy:5+st()*5,vz:1+st()*4,a:0,b:st()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+st()*.6,c:"#E2B23C"})}let Nu={};function zg(v){if(Nu[v])return Nu[v];let T=new Bt,P=Kt({kirmizi:11030591,mavi:5010321,sari:12096074}[v],{roughness:.55});return C(T,new bn(.95,20,16).scale(1,1.12,1),P,0,1.75,0),C(T,new dn(.42,.6,14).rotateX(Math.PI),P,0,.72,0),[-1,1].forEach(z=>C(T,ve(.05,.75,.05),L,z*.28,.12,0,0,0,z*-.3)),Nu[v]=Ue(T)}let Uu=null;function Og(v){if(!Uu){let B=new Bt,tt=Kt(10238764,{roughness:.6});C(B,ut(.78,.78,1.9,22),tt),[-.62,.62].forEach(rt=>C(B,ut(.82,.82,.16,22),x,0,rt,0)),C(B,ut(.7,.7,.06,22),x,0,.95,0),C(B,en(rn([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),j.pirinc,0,.02,.8),C(B,ve(.08,.3,.06),j.siyah,0,.02,.87),C(B,ve(.08,.08,.06),j.siyah,0,-.22,.87),Uu=Ue(B)}let T=new Bt,P=Uu.clone(),z=new ue(de,M.k);z.castShadow=!0,T.add(P,z),T.userData={b:P,kz:z},v.nes=T,i.add(T),ae.push(T)}function Bg(v,T){let P=v.nes,z=v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)),B=1-(1-z)*(1-z);P.visible=z>.01,P.position.set(v.x,v.y-(1-B)*(v.y+1.6),v.z),P.userData.b.rotation.z=Math.sin(T*11)*v.sal*.05,P.userData.kz.scale.set(1.5,Math.max(.05,v.y-.95),1.2),P.userData.kz.position.y=-.95-Math.max(.05,v.y-.95)/2}function Gg(v,T,P,z,B){let tt=new Bt;C(tt,ve(v,T,.18),V,0,T/2,0),[.2,.5,.8].forEach(St=>C(tt,ve(v,.16,.08),x,0,T*St,.12)),C(tt,ve(.3,T+.3,.4),K,-B*(v/2-.15),T/2,.02);let rt=Ue(tt);return rt.position.set(P,0,z),i.add(rt),ae.push(rt),rt}let Ps=new Bt,$l=new Bt;C(Ps,ut(.05,.07,3.6,8),x,0,1.8,0);{let v=new Bt;for(let T=0;T<4;T++)C(v,new Sn(.34-T*.055,.34-(T+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),T%2?O:Kt(11556159,{side:_i}),.21+T*.42,0,0);$l.add(Ue(v))}$l.position.y=3.5,Ps.add($l),Ps.visible=!1,i.add(Ps);let Fu=0;function Hg(v,T,P){Ps.visible=!!v,Fu=v,v&&Ps.position.set(-P,F(T),T)}let zu=[],bi=null,Ou=0;function Vg(v,T,P,z){let B=t.rng(v*313+11),tt=(Pe,Ne,un,Ye,Vn,Ri,li,Ur)=>{let fr=new qn(Pe,Ne,un);return Ur&&fr.rotateZ(Ur),[fr.translate(Ye,Vn,Ri),li]};zu=[];let rt=ni([...[-1,1].flatMap(Pe=>[-1,1].map(Ne=>tt(.22,5,.22,Pe*1.1,2.5,Ne*1.1,"#5f4226"))),tt(3,.2,3,0,5,0,"#75532f"),tt(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new dn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],tt(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),St=ni([[new Sn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new dn(1.25,1.2,8).translate(0,6,0),"#4a331d"],tt(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Lt=ni([[new dn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],tt(.1,.7,.1,0,3.1,0,"#4f3820")]),Ht=ni([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([Pe,Ne])=>[new Sn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(Pe,Ne,0),Ne>1?"#7d5a34":"#6f4f2d"])),xe=[[],[],[],[]],le=1;for(let Pe=-16;Pe>-T;Pe-=17+B()*9){let Ne=Math.floor(B()*4),un=le*(9.5+B()*4);le=-le,xe[Ne].push([un,P(un,Pe)-.05,Pe,1,-le*(.3+B()*.5)])}[rt,St,Lt,Ht].forEach((Pe,Ne)=>{xe[Ne].length&&ct(Pe,h,xe[Ne])});let Ve=ni([0,1,2,3].flatMap(Pe=>{let Ne=Pe*Math.PI/2;return[[new qn(.16,3,.12).translate(0,1.5,0).rotateZ(Ne),"#4f3820"],[new qn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(Ne),"#a8987a"]]}));if(xe[1].forEach(Pe=>{let Ne=new ue(Ve,h),un=new Bt;un.position.set(Pe[0],Pe[1]+5.3,Pe[2]),un.rotation.y=Pe[4],Ne.position.z=1.35,un.add(Ne),H.add(un),zu.push(Ne)}),z&&v>1){let Pe=Li(512,208,li=>{li.fillStyle=z[0]==="BOSS"?"#A97540":"#8F3F2C",li.fillRect(0,0,512,208),li.fillStyle="#CDB083",li.textAlign="center",li.font="900 84px Arial,sans-serif",li.fillText(z[0],256,92),li.font="900 52px Arial,sans-serif",li.fillText(z[1],256,168,490)}),Ne=8.2,un=-22,Ye=new Bt,Vn=new ue(ni([tt(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),tt(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),tt(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),h),Ri=new ue(new kn(3.9,1.58).translate(0,2.9,.07),new vi({map:Pe}));Ri.name="tabela",Ye.add(Vn,Ri),Ye.position.set(Ne,P(Ne,un),un),Ye.rotation.y=-.3,H.add(Ye)}if(bi&&(bi.geometry.dispose(),i.remove(bi),bi=null),v>=3){let Ne=new gn,un=new Float32Array(270);Ne.setAttribute("position",new In(un,3));let Ye={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[N.bitki];bi=new No(Ne,new La({color:Ye[0],size:Ye[1],transparent:!0,opacity:.7,depthWrite:!1})),bi.userData={L:Array.from({length:90},()=>[B()*34,B()*13,B()*30]),H:Ye},bi.frustumCulled=!1,i.add(bi)}}function Wg(v,T){if(zu.forEach(St=>{St.rotation.z-=v*(.25+Math.abs(T)*.4)}),Ps.visible){let St=Math.min(1,Math.abs(Fu)*1.3);$l.rotation.set(0,Fu>0?0:Math.PI,-(1-St)*1.35+Math.sin(Ou*2.2)*.05)}if(!bi)return;Ou+=v;let{L:P,H:z}=bi.userData,B=bi.geometry.attributes.position,tt=r.position.z,rt=(St,Lt)=>(St%Lt+Lt)%Lt;bi.userData.x=(bi.userData.x||0)+v*(T*6-z[3]*.5),P.forEach((St,Lt)=>{B.setXYZ(Lt,rt(St[0]+bi.userData.x,34)-17,rt(St[1]-Ou*z[2],13),tt-5-rt(St[2]+tt,30))}),B.needsUpdate=!0}return n.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:Lr,icAc:na,icKam:cr,dronKam:Nr,dereKoy:De,deneme:wg,resimVar:Rg,topAl:Te,topRenk:Ct,halka:re,isaret:nt,robotDagil:G,hazirla:Ig,kayma:te,boyut:b,bolumKur:Vt,tankTak:We,get tank(){return Z},get dev(){return Ln},kamera:r,duragan:Cn,durus:Ge,menuKam:hn,ekran:Xn,isin:Hn,hedefKur:J,hedefSil:pt,hedefCiz:Dt,rayTakim:xt,ipTakim:ft,kutuTakim:Ot,takimGit:Bn,sandikKoy:pe,sandikSil:Wt,devKur:Bl,devYik:ao,parcala:Fe,duman:gt,mermiAl:oo,mermiKoy:Is,nisanCiz:Du,izCiz:Lu,yuk:F,siperTakim:it,plakaKoy:at,kapiKoy:Gg,bossKoy:Lg,bossOn:ip,bossDok:Ng,bossYik:Ug,altinSac:Fg,ruzgarKoy:Hg,carkKoy:Gt,nesneSil:Qt,bariyer:qt,bariyerAc:oe,bariyerSil:Ae,adim:Xi,ciz:ql,olc:A,garajCiz:ep,resim:Cg,geriDon:_,temizle:Y,bilgi:()=>({kal:u,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var yt=function(n){return document.getElementById(n)},se=window.CIZ,ii=window.BOSS,Dn=Math.PI*2,Qe=Math.random,js=window.TK_DENE||"",fu=js+"tk_kayit",qm=js+"tk_kayit_yedek",Zm="tk_ayar";function Tl(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0},pr:{}}}function ar(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function zn(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function es(n,t){if(!t||typeof t!="object")return n;var e=Tl();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(zn(n[i],1e8),zn(t[i],1e8))}),e.bol=Math.max(1,zn(n.bol,9999),zn(t.bol,9999)),e.gv=Math.max(1,zn(n.gv,6),zn(t.gv,6)),e.nm=Math.max(zn(n.nm,Al),zn(t.nm,Al)),e.hz=Math.max(zn(n.hz,wl),zn(t.hz,wl)),du.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(se.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(r){/^\d{1,4}$/.test(r)&&(e.yl[r]=Math.max(e.yl[r]||0,zn(i[r],3)))})}),ii.SIRA.forEach(function(i){var r=Math.max(zn((n.bs||{})[i],9999),zn((t.bs||{})[i],9999));r&&(e.bs[i]=r)}),e.dn=Fd(n.dn,t.dn),e.pr=Ud(n.pr,t.pr),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Al=12,wl=10,du=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],Pr=[null,{ad:"Kar Leopar\u0131",p:2500,y:"H\u0131zl\u0131d\u0131r, karda daha da h\u0131zlan\u0131r."},{ad:"\xC7\xF6l Akrebi",p:3500,y:"Uzun namlu: ni\u015Fan \xE7izgisi \xE7ok uzar, mermi g\xFC\xE7lenir."},{ad:"Nehir Timsah\u0131",p:4500,y:"Tepelerde az sallan\u0131r, yana \xE7abuk ka\xE7ar."},{ad:"F\u0131rt\u0131na Kartal\u0131",p:6e3,y:"En \xE7abuk dolduran tank. Makinelisi iki kat g\xFC\xE7l\xFC."},{ad:"Da\u011F Ejderi",p:8e3,y:"\u0130ki kalkan fazla. Mermisi en g\xFC\xE7l\xFC olan."}],iS=["","\xC7elik","G\xFC\xE7lendirilmi\u015F","Efsane"],Rl={db:{ad:"Dozer b\u0131\xE7a\u011F\u0131",p:[900,1600,2600],y:["Yoldaki sand\u0131ktan 2 alt\u0131n \xE7\u0131kar, tank az sallan\u0131r.","Di\u015Fli b\u0131\xE7ak: sand\u0131ktan 3 alt\u0131n.","Kanatl\u0131 b\u0131\xE7ak: sand\u0131ktan 5 alt\u0131n."]},kp:{ad:"Kar paleti",p:[900,1600,2600],y:["Geni\u015F palet: yana daha \xE7abuk ka\xE7ars\u0131n.","\xC7elik pen\xE7eler: karda h\u0131zlan\u0131r.","En geni\u015F palet: her yerde tutunur."]},zh:{ad:"Ek z\u0131rh",p:[1100,1900,3e3],y:["Kalkan\u0131n 4 olur.","\xC7ift s\u0131ra z\u0131rh: kalkan\u0131n 5 olur.","Alt\u0131n kenarl\u0131 z\u0131rh: kalkan\u0131n 6 olur."]},pj:{ad:"Projekt\xF6r",p:[800,1400,2300],y:["Ni\u015Fan \xE7izgisi uzar.","\u0130kiz projekt\xF6r ve kamera: \xE7izgi daha da uzar.","D\xF6rtl\xFC projekt\xF6r: en uzun ni\u015Fan \xE7izgisi."]},mt:{ad:"Motor",p:[1e3,1700,2800],y:["\u0130ki egzoz: tank h\u0131zlan\u0131r.","Turbo fan: daha h\u0131zl\u0131.","\xC7ift t\xFCrbin: en h\u0131zl\u0131 tank."]},rd:{ad:"Radar",p:[1e3,1800,2900],y:["Dronlar\u0131n daha \xE7abuk haz\u0131r olur.","\xC7anak radar: i\u015Faretli hedefe vuru\u015Fun g\xFC\xE7lenir.","\xDC\xE7 panelli radar: dronlar en \xE7abuk h\xE2linde."]}},Qa=["db1","kp1","t1","zh1","pj1","db2","t2","mt1","rd1","kp2","zh2","t3","pj2","db3","mt2","t4","rd2","kp3","zh3","pj3","t5","mt3","rd3"];function Ka(n){return $.gv>=(n[0]==="t"?6:3)&&Qa.indexOf(n)<=$.pr.n}function rS(n){return n[0]==="t"||+n[2]==1||$.pr[n.slice(0,2)]>=+n[2]-1}function Km(n){return n[0]==="t"?!!$.pr.ac[n[1]]:$.pr[n.slice(0,2)]>=+n[2]}function Jm(n){return n[0]==="t"?Pr[+n[1]].p:Rl[n.slice(0,2)].p[+n[2]-1]}function Nd(n){return n[0]==="t"?Pr[+n[1]].ad:iS[+n[2]]+" "+Rl[n.slice(0,2)].ad.toLocaleLowerCase("tr")}function Ud(n,t){n=n||{},t=t||{};var e={n:Math.max(zn(n.n,1e6),zn(t.n,1e6)),ac:{},tp:0};Object.keys(Rl).forEach(function(s){e[s]=Math.max(zn(n[s],3),zn(t[s],3))});for(var i=1;i<Pr.length;i++)((n.ac||{})[i]||(t.ac||{})[i])&&(e.ac[i]=1);var r=t.tp===void 0?n.tp:t.tp;return e.tp=e.ac[r]?+r:0,e}function lr(n){return $.pr.tp===n&&$.gv>=6}function sS(){return!!E&&ag(E.b,E.gr)===2}function aS(){return 1+.07*$.pr.mt+(lr(1)?.1:0)+(sS()?.05*Math.max(0,$.pr.kp-1)+(lr(1)?.12:0):0)}function oS(){return 1+.09*$.pr.kp+(lr(3)?.25:0)}function Ja(){return 3+$.pr.zh+(lr(5)?2:0)}function lS(){return lr(5)?1.2:lr(2)?1.1:1}var km=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function $m(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function jm(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function or(n){return Math.pow(1.22,n)}function cS(n){return .85*Math.pow(.915,n)}function Ts(){return Math.max(0,$.kz-$.hc)}var hS=[700,1300,2200,0];function Qm(){var n=km[0],t=null;return km.forEach(function(e){$.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var tg=js+"tk_boss",$=es(es(Tl(),es(es(Tl(),ar(qm)),ar(fu))),{bs:ar(tg)||{},sb:(ar(fu)||{}).sb}),wd=js+"tk_dron";function Fd(n,t){return n=n||{},t=t||{},{lz:Math.max(zn(n.lz,3),zn(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(zn(n.rb,1e6),zn(t.rb,1e6))}}$.dn=Fd($.dn,ar(wd));var Rd=js+"tk_parca";$.pr=Ud($.pr,ar(Rd)||void 0);js&&($.kz=Math.max($.kz,$.hc+9e4),$.pr.n=Math.max($.pr.n,30));function kr(){try{$=es(es(Tl(),ar(fu)),$);var n=JSON.stringify($);localStorage.setItem(fu,n),localStorage.setItem(qm,n),localStorage.setItem(tg,JSON.stringify($.bs)),$.dn=Fd($.dn,ar(wd)),localStorage.setItem(wd,JSON.stringify($.dn)),$.pr=Ud(ar(Rd),$.pr),localStorage.setItem(Rd,JSON.stringify($.pr))}catch{}}var eg=js+"tk_ad",Ai=Object.assign({ad:{},pl:{},g:{}},ar(eg)||{});function Cd(){try{localStorage.setItem(eg,JSON.stringify(Ai))}catch{}}function uS(n){return Ai.ad[n]||(n?Pr[n].ad:se.GOVDE[$.gv].ad)}var an=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0,goz:0},ar(Zm)||{});function Ll(){try{localStorage.setItem(Zm,JSON.stringify(an))}catch{}}var Ke=null,vl,Cl,pu,Id,fS=[0,.28,.6];function $n(){if(Ke){Ke.state!=="running"&&Ke.resume();return}try{Ke=new(window.AudioContext||window.webkitAudioContext)}catch{return}vl=Ke.createGain(),vl.connect(Ke.destination),Cl=Ke.createGain(),Cl.connect(vl),pu=Ke.createGain(),pu.connect(vl),Id=Ke.createBuffer(1,Ke.sampleRate,Ke.sampleRate);for(var n=Id.getChannelData(0),t=0;t<n.length;t++)n[t]=Qe()*2-1;zd()}function zd(){Ke&&(vl.gain.setTargetAtTime(fS[an.ses],Ke.currentTime,.08),Cl.gain.setTargetAtTime(an.muzik?.5:0,Ke.currentTime,.15))}function oi(n,t,e,i,r,s,a){var o=Ke.createOscillator(),l=Ke.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(s||pu),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function nr(n,t,e,i,r){var s=Ke.createBufferSource(),a=Ke.createBiquadFilter(),o=Ke.createGain();s.buffer=Id,s.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),s.connect(a),a.connect(o),o.connect(r||pu),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.start(n,Qe()*.5),s.stop(n+t+.03)}var dS={top:function(n){nr(n,.32,.55,900+$.nm*20),oi(130-$.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){nr(n,.06,.14,2200)},roket:function(n){nr(n,.7,.3,1800)},havan:function(n){oi(90,n,.35,"sine",.7,null,45),nr(n,.2,.3,500)},tik:function(n){oi(240,n,.09,"square",.1),nr(n,.08,.3,1500)},kir:function(n){nr(n,.22,.55,2600),nr(n+.05,.2,.35,1300),oi(170,n,.12,"square",.13,null,80)},buyuk:function(n){nr(n,1.1,.7,1500),oi(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)nr(n+.12+t*.11,.12,.3,2400)},tam:function(n){oi(880,n,.12,"sine",.2),oi(1318,n+.08,.2,"sine",.18)},celik:function(n){oi(620,n,.22,"triangle",.16),oi(930,n,.16,"sine",.1)},yanlis:function(n){oi(200,n,.16,"sine",.25)},yumus:function(n){nr(n,.3,.4,700),oi(120,n,.18,"sine",.3,null,70)},lazer:function(n){oi(330,n,.8,"sine",.07,null,392),oi(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){oi(t,n+e*.09,.32,"triangle",.26)}),nr(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){oi(t,n+e*.13,.3,"triangle",.26),oi(t/2,n+e*.13,.3,"square",.05)})}};function Be(n){Ke&&an.ses&&Ke.state==="running"&&dS[n](Ke.currentTime)}var Tn={t:0,a:0,ac:!1,r:null};function pS(n){if(Ke){var t=se.rng(n*77+5),e=[0,3,5,7,10];Tn.m=[];for(var i=0;i<32;i++)Tn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);Tn.k=[98,110,87,104][n%4],Tn.a=0,Tn.t=Ke.currentTime+.1,Tn.ac=!0}}function Dm(n,t,e,i){var r=Ke.createOscillator(),s=Ke.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.connect(s),s.connect(Cl),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e*.4),s.gain.linearRampToValueAtTime(1e-4,t+e),r.start(t),r.stop(t+e+.03)}function mS(){if(!(!Ke||!Tn.ac||!an.muzik||!an.ses||Ke.state!=="running"))for(Tn.t<Ke.currentTime-.5&&(Tn.t=Ke.currentTime+.05);Tn.t<Ke.currentTime+.22;){var n=Tn.a,t=Tn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(Dm(t*2,Tn.t,3.6,.05),Dm(t*3,Tn.t,3.6,.035));var e=Tn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&oi(Tn.k*2*Math.pow(2,e/12),Tn.t,.24,"triangle",.13,Cl),Tn.t+=.155,Tn.a++}}var ng=yt("sahne"),et=Pm(ng,se),wn=1,An=1,mu="";function ig(){wn=innerWidth,An=innerHeight,et.boyut(wn,An),cn==="garaj"&&jd(1)}function gS(){return JSON.stringify([$.gv,$.nm,$.sb,$.sl,$.dn.lz,$.dn.bd,As()])}function As(){var n=$.pr;return{tp:$.gv>=6?n.tp:0,pr:{db:n.db,kp:n.kp,zh:n.zh,pj:n.pj,mt:n.mt,rd:n.rd},kit:E&&E.gr?E.gr.kit:void 0,pl:Ai.pl[$.gv>=6?n.tp:0]||""}}var Il="";function Qs(){var n=gS();return Il!==n&&(Il=n,et.tankTak(Object.assign({gv:$.gv,nm:$.nm,sl:$.sl,boya:$.sb},As())),et.filo.kur($.sl.dr?$.dn.lz:-1,$.dn.bd),cn==="oyun"&&E&&hg()),et.tank}function Od(n,t,e,i){var r=n+"|"+t+"|"+e;if(mu===r){et.temizle();return}mu=r,et.bolumKur(n,t,e,i,ii.tabela(t))}var cn="menu",E=null,Re=0,$e=0,xn=1,xS=42,Cr=26,Bd=18,rg=7.2,Gd=17,Hd=4.2,wi={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},yn=0,Qr=0,_l=0,Lm=0,Pl=3,fi=0,Sl=0,bl=0,xl=0,yl=0,Ms=0,Ar=.08,Pd=0,lu=0,$s=!1,Nm=0,Um=0,to=0,eo=0;var Ui=[];function Nl(){return et.kamera.position.clone()}var di=Nl(),kl=Nl(),sg=Nl(),Fi={x:0,y:0,p:null},je={x:0,y:0,p:null};function Vd(n){return Math.max(-1,Math.min(1,n))}function yS(){return Vd((wi.ileri?1:0)-(wi.geri?1:0)+Fi.y)}function vS(){return Vd((wi.ksag?1:0)-(wi.ksol?1:0)+Fi.x)}var ws={kar:{ad:"Karl\u0131 yol",tn:2,kit:"zincir",tank:1,ipucu:"Yol kaygan. Kaymayan bir \u015Fey laz\u0131m!",renk:"#DCE5EA"},col:{ad:"\xC7\xF6l yolu",tn:1,kit:"filtre",tank:2,ipucu:"Kum motora doluyor. Kumu tutan bir \u015Fey laz\u0131m!",renk:"#D9A869"},dere:{ad:"Dere yolu",tn:0,kit:"snorkel",tank:3,ipucu:"Yolu dereler kesiyor. Suda nefes alan bir \u015Fey laz\u0131m!",renk:"#7FA7B4"}},Fm={zincir:"Kar zinciri",filtre:"Kum filtresi",snorkel:"\u015Enorkel"};function bu(n){return n>=8&&!!$.sl.dr&&!ii.bossMu(n)&&n%4===2}function kd(n){var t=Object.keys(ws),e=Math.floor(n/4),i=e%3,r=e%2;return[0,1].map(function(s){var a=s===r;return{ar:t[(i+s)%3],zor:a,D:_S(n,a)}})}function _S(n,t){var e=ii.duraklar(n,se.rng),i=e.length-1;return(t?[1,2,i-1]:[Math.max(1,i-2)]).forEach(function(r){r>0&&r<i&&(e[r]="robot")}),e}function MS(n){return n.filter(function(t){return t==="robot"}).length}function Wd(){var n=E&&E.gr;return!!n&&(n.kit===ws[n.ar].kit||lr(ws[n.ar].tank))}function cu(n){return!!(E&&E.gr&&E.gr.ar===n&&!Wd())}function ag(n,t){return t?ws[t.ar].tn:$a(n)}function $a(n){return Math.floor((n-1)/3)%se.TEMA.length}function SS(n){return 1+.17*Math.min(n-1,60)}var zm=["kale","cark","gemi","ucak","robot"];function bS(n){var t=ii.duraklar(n,se.rng);if(n>=6){var e=ii.bossMu(n)||!ii.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function gu(){return or($.nm)*($.sl.ry?1.3:1)}var ES=.35;function TS(n){return Math.min(5,Math.floor($.dn.rb/2),Math.floor((n-6)/2))}var Xd={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function wr(n){var t=-E.sx,e=et.duragan(t),i=et.tank.olcu,r=Math.max(An*.17,96),s=t-n,a=et.kayma(),o=et.isin(wn*.955,r,s,e),l=et.isin(wn*.045,r,s,e),c=og(e),h=et.isin(wn/2,c.y0-An*.012,s,e),d=a?et.isin(Math.min(wn*.5,c.x1+wn*.012),An*.4,s,e).x:0,f=Math.max(-13,l.x),u=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:u,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,h.y),z:s}}function og(n){var t=et.tank.olcu,e=-E.sx,i=et.yuk(-E.sx),r=1e9,s=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var h=et.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);r=Math.min(r,h.x),s=Math.max(s,h.x),a=Math.min(a,h.y)})})}),{x0:r,x1:s,y0:a}}function Ml(n,t,e){for(var i=et.duragan(-E.sx),r=og(i),s=[],a=0,o=[14.5,17.5,20.5].map(wr);s.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var h=et.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=h.x,c.ey=h.y,c.er=t*h.k,!(c.ey+c.er*.8>r.y0&&c.ex+c.er*.8>r.x0&&c.ex-c.er*.8<r.x1)&&s.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&s.push(c)}return s}function lg(){var n=E.b,t=E.D[E.di],e=se.rng(n*131+E.di*37+3),i=SS(n),r=[],s=["yuvarlak","kare","kalkan"],a=wn<An*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+($.gv-1)*.035),l;E.gorev=null,E.tip=t,E.duvar=[],E.donen=null,E.dv=0,E.rz=ii.ruzgar(n,E.di,t,se.rng),et.ruzgarKoy(E.rz,-E.sx-et.tank.olcu.L*.5-2.6,et.tank.olcu.en+Pl+1);function c(Ft){return Ft=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:s[Math.floor(e()*3)],tip:"dik",faz:e()*Dn,sal:0,gel:-r.length*.12,no:"",hiz:1,x:0,y:0,z:0},Ft),Ft.bx=Ft.x,Ft.by=Ft.y,Ft.mhp=Ft.hp,et.hedefKur(Ft),r.push(Ft),Ft}function h(Ft,Yt,Te,Ct,Je){var re=Te*.95;E.duvar.push({plaka:!0,x:Ft,w:Te,h:re,by:Yt,z:Ct,g:Te*1.05,hiz:Je,faz:e()*Dn,m:et.plakaKoy(Te,re,Ft,Ct)})}if(t==="dev"){LS(i,e,h);return}if(t==="boss"){AS(i);return}function d(Ft){for(var Yt=wr(18.5),Te=Math.max(1.15,Math.min(o,(Yt.x1-Yt.x0)/Ft/2.3)),Ct=2.7+Math.min(1,n*.06),Je=[],re=0;re<Ft;re++){var ye=Yt.x0+Te+(Yt.x1-Yt.x0-2*Te)*(Ft<2?.5:re/(Ft-1));c({x:ye,y:Te+.35,z:Yt.z,r:Te}),Je.push({x:ye,w:Te*2+.4,h:Math.min(3.5,Ct*(.85+e()*.25)),z:Yt.z+2.9})}et.siperTakim(Je,Yt.z),Je.forEach(function(U){U.y0=0,U.y1=U.h,E.duvar.push(U)})}var f=Math.min(6,4+Math.floor(n/4)),u=wr(Gd),p=(u.x0+u.x1)/2,y=u.x1-u.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var g=[],m=t==="karma"?2.6:u.y1-Math.max(u.y0,.3),_=Math.max(2,Math.min(f,Math.floor(m/1.9))),A=Math.min(o,m/_/2*.98);for(l=0;l<_;l++)g.push(u.y1-A-(m-2*A)*(l/(_-1)));for(l=0;l<f;l++){var b=l%_,I=b+_<f||l>=_,M=l>=_?1:-1;c({tip:"ray",y:g[b],x:I?p+M*y/4:p,z:u.z,r:A,g:(I?y/4:y/2)-A-(I?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}et.rayTakim(u.x0+.3,u.x1-.3,g,u.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"ip",x:u.x0+2+(y-4)*((l+.5)/f),y:u.y1,z:u.z,ip:o+1.1+e()*Math.max(.3,u.y1-u.y0-2*o-1.2),hiz:1.1+e()*.3});et.ipTakim(u.x0+.9,u.x1-.9,u.y1,u.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,y/f/2.15);var x=[];for(l=0;l<f;l++){var S=u.x0+o+(y-2*o)*(f<2?.5:l/(f-1)),O=Math.max(u.y0+o*.9,3);x.push([S,1.9]),c({tip:"cik",x:S,y:.4,z:u.z,yuk:O+e()*Math.max(.2,u.y1-o-O)-.4,hiz:.75+e()*.35,r:o})}et.kutuTakim(x,u.z)}else if(t==="donen"){var L=Math.min(3.6,y/2-o-.2,(u.y1-u.y0)/2-o*.6),V=n<7?4:5;L<o*1.75&&(o=L/1.75);var k=Math.max(L+o+.4,u.y0+L+o*.6);for(E.donen={x:p,y:k,z:u.z,r:L,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:et.carkKoy(p,k,u.z,L,V)},l=0;l<V;l++)c({tip:"donen",faz:l*Dn/V,x:p,y:k,z:u.z})}else if(t==="araba"){f=n<9?3:4;var F=[15,18,21,16.5];for(l=0;l<f;l++){var D=wr(F[l]),H=(D.x1-D.x0)/2-o-.2;c({tip:"araba",x:(D.x0+D.x1)/2,y:o+1+l%2*1.1,z:D.z,g:H,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,y/f/2.4),l=0;l<f;l++){var X=u.x0+o+(y-2*o)*(l/(f-1)),N=Math.max(u.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,u.y1-2*o-.6));c({x:X,y:N,z:u.z}),h(X,N,o*2.3,u.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"balon",x:u.x0+o+.3+(y-2*o-.6)*(l/(f-1)),y:Math.max(u.y0,.4)+o*.5,z:u.z-l%2*2,yuk:Math.max(2.4,u.y1-Math.max(u.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var Z=y<11?1:2,Q=Math.min(o,1.15),lt=Q*2.05;for(l=0;l<Z;l++){var ct=p+(Z<2?0:(l-.5)*y*.52),Vt=Math.max(u.y0+.9,1.2);c({tip:"fici",x:ct,y:Vt,z:u.z,r:.95,hp:i*.4}),[[-lt,.35],[lt,.35],[0,lt*1.12]].forEach(function(Ft){c({x:ct+Ft[0],y:Vt+Ft[1],z:u.z-.4,r:Q,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var $t=Math.max(2.9,4.4-n*.06),ot=e()*Dn,mt=.6+Math.min(.4,n*.01),Mt=y*.62,Pt=Math.min(6.4,u.y1*.8),vt=Math.max(1.2,y/2-$t/2-1.6);for([-1,1].forEach(function(Ft){E.duvar.push({plaka:!0,yan:!0,x:p,x0:p+Ft*(Mt+$t)/2,w:Mt,h:Pt,z:u.z+2.4,g:vt,hiz:mt,faz:ot,y0:0,y1:Pt,m:et.kapiKoy(Mt,Pt,p+Ft*(Mt+$t)/2,u.z+2.4,Ft)})}),o=Math.min(o,y/9),l=0;l<4;l++)c({x:u.x0+o+.4+(y-2*o-.8)*(l/3),y:Math.max(u.y0,.4)+o+e()*Math.max(.3,Math.min(Pt-1.4,u.y1-2*o)-Math.max(u.y0,.4)-o),z:u.z})}else if(t==="kacak")Ml(2,o,e).forEach(function(Ft){c({tip:"kacak",x:Ft.x,y:Ft.y,z:Ft.z})});else if(t==="robot"){var st=E.ras=TS(n),Fe=Math.min(4,2+Math.floor((st+1)/2)),he=st<1?0:st<3?1:2,_e=wr(15.5),be=wr(23),gt=Math.max(_e.x0,be.x0)+1,wt=Math.min(12.5,_e.x1,be.x1)-1;wt-gt<4&&(wt=Math.min(8.5,be.x1),gt=Math.max(-6,wt-6)),E.alan={x0:gt,x1:wt,z0:_e.z,z1:be.z},E.atB=3.4;var Tt=st<2?0:st<4?1:2;for(l=0;l<Fe;l++){var Xt=gt+(wt-gt)*((l+.5)/Fe);c({tip:"robot",atar:l>=Fe-he?1:0,tn:l+E.di,x:Xt,y:1.55,z:_e.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,gu()*(st?1.6:.9)),guc:l>=Fe-Tt?1:0,sekil:"yuvarlak",renk:l>=Fe-he?"kirmizi":"mavi",hz:1.5+st*.18+e()*.4,bekR:.3+l*.35})}}else if(t==="renk"){var Nt=["kirmizi","mavi","sari","yesil"],fe=Nt[Math.floor(e()*4)],jt=Nt.filter(function(Ft){return Ft!==fe})[Math.floor(e()*3)];Ml(7,o*.96,e).forEach(function(Ft,Yt){c({x:Ft.x,y:Ft.y,z:Ft.z,r:o*.96,renk:Yt<4?fe:jt})}),E.gorev={tur:"renk",renk:fe}}else if(t==="sira"){for(var de=[];de.length<4;){var ae=1+Math.floor(e()*Math.min(99,12+n*3));de.indexOf(ae)<0&&de.push(ae)}Ml(4,o*1.12,e).forEach(function(Ft,Yt){c({x:Ft.x,y:Ft.y,z:Ft.z,r:o*1.12,renk:"mavi",no:de[Yt]})}),E.gorev={tur:"sira"}}else if(Ml(f,o,e).forEach(function(Ft,Yt){var Te=t==="zirh"&&Yt%2===0;c({x:Ft.x,y:Ft.y,z:Ft.z,zirh:Te,hp:Te?i*2.4:i})}),t==="altin"){var ie=wr(22.5);c({tip:"ray",x:(ie.x0+ie.x1)/2,y:ie.y1-o*.9,z:ie.z,g:(ie.x1-ie.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),et.rayTakim(ie.x0+.3,ie.x1-.3,[ie.y1-o*.9],ie.z)}n>=20&&!E.gorev&&r.forEach(function(Ft,Yt){!Ft.zirh&&Ft.tip!=="fici"&&Ft.tip!=="kacak"&&Ft.tip!=="robot"&&(Yt+E.di)%3===0&&(Ft.zirh=!0,Ft.hp=Ft.mhp=Ft.hp*1.8,et.hedefSil(Ft),et.hedefKur(Ft))}),r.forEach(function(Ft){Ft.guc&&(Ft.hp=Ft.mhp=Math.max(i*3.2,gu()*(5+Math.min(3,(E.ras-2)*.7))))}),E.T=r,E.hal="vur",VS();var Y=E.gorev;vn(t==="renk"?"Yaln\u0131z "+Xd[Y.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:E.ras===2&&!E.gucS&&(E.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":E.ras<1?"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!E.di?an.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(E.rz?" R\xFCzg\xE2r "+(E.rz>0?"\u25B6":"\u25C0"):""),Y?0:2800)}function AS(n){var t=wr(20),e=E.boss&&!E.boss.dus?E.boss:null,i=e||ii.kur(E.b,n,60),r=t.x1-t.x0;!e&&E.b>=15&&(i.top=0,i.H.forEach(function(s){s.hp=Math.max(s.hp,gu()*(s.cek?8:2.2)),i.top+=s.hp})),i.o=Math.min(.0275,r/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(r-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,E.boss=i,et.bossKoy(i),E.T=i.H.filter(function(s){return!s.pr||!s.pr.yok}).map(function(s){var a={tip:"boss",q:s,cek:s.cek,r:s.r*i.o*1.08,hp:s.can===void 0?s.hp:s.can,mhp:s.hp,guc:s.cek&&E.b>=15?1:0,renk:s.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:s.zirh,x:0,y:0,z:i.z+et.bossOn(i,s)*i.o+.14};return et.hedefKur(a),a}),E.hal="vur",e||vn(i.Q.cag,2600)}function Yd(n,t,e){var i=E.boss,r=ii.yeri(i,e,n,t);return{x:i.X+(r.x-190)*i.o,y:i.taban+(400-r.y)*i.o}}function wS(n){var t=E.boss,e=n.q.pr,i=t.Q;et.bossDok(e.no),e.yok=!0;var r=E.T.filter(function(s){return!s.cek}).length;r?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(s){return t.p[s].yok})?vn(i.dus,2400):vn("Par\xE7a koptu! Kalan: "+r,1500):(t.asama=2,t.kt=0,Be("celik"),vn("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function RS(n){var t=E.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,et.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),et.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),vn(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function CS(){var n=E.boss,t=Yd(190,200),e=!$.bs[n.id],i=ii.odul(E.b,e);n.dus=1,et.bossYik(),E.at.forEach(function(s){et.sandikSil(s.m)}),E.at=[],Be("buyuk"),$.bs[n.id]=($.bs[n.id]||0)+1,E.odul=i,E.ilk=e,Rs(i);for(var r=0;r<9;r++)et.duman(t.x+(Qe()-.5)*330*n.o,t.y+(Qe()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);et.altinSac(t.x,t.y,n.z+2),ta(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),Zd(),vn(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function IS(n){var t=E.boss;if(t&&E.hal==="vur"&&!t.dus&&(ii.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-E.b*.05)+Qe()*1.2;var e=Yd(t.Q.at[0],t.Q.at[1]),i=2.3,r=8,s=(Qe()-.5)*4,a=-$e-et.tank.olcu.L*.3,o=t.z+2.2,l=et.sandikKoy(e.x,o,1.3);Be("roket"),E.at.push({m:l,x:e.x,y:e.y,z:o,vx:(s-e.x)/i,vy:(1.4+et.yuk(a)-e.y)/i+r*i/2,vz:(a-o)/i,yc:r,a:0,r:.95}),E.atS||(E.atS=1,vn("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function qd(n){if(et.sandikSil(n.m),n.tur){et.duman(n.x,n.y,n.z,4,1.5,et.topRenk());return}et.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),et.duman(n.x,n.y,n.z,2,1.1)}function PS(n,t,e,i){for(var r=0;r<E.at.length;r++){var s=E.at[r],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((s.x-t)*a+(s.y-e)*o+(s.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-s.x,e+o*c-s.y,i+l*c-s.z)<s.r+n.r){var h=6+Math.min(24,Math.floor(E.b/2));return E.at.splice(r,1),qd(s),Be("kir"),Rs(h),ta(s.x,s.y+1,s.z,"Havada! +"+h,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&E.isabet++),!0}}return!1}function kS(n){Be("buyuk"),et.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),et.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),E.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&Js(t,1e6,!1,!1)}),vn("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function DS(n){var t=Ml(6,n.r,Qe).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!E.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function LS(n,t,e){var i=zm[(E.b-1)%zm.length],r=se.DEV[i],s=wr(19),a=r.don?344:400,o=Math.max(0,s.y0-.7),l=Math.min(.0285,(s.x1-s.x0)/(r.asili?450:392),(s.y1+(r.asili?2.4:.5)-o)/(r.asili?440:a));r.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(s.x0+s.x1)/2,h=et.devKur(i,l,c,o,s.z);E.dev={tip:i,o:l,x:c,y:o,z:s.z,don:r.don,asili:r.asili,aci:0,dus:0,pv:r.don?172:200},E.T=r.P.map(function(d,f){var u=f===r.P.length-1,p={tip:"dev",son:u,kilit:u,px:d[0],py:d[1],r:d[2]*l*1.06,hp:u?n*3.2:n*1.5,mhp:u?n*3.2:n*1.5,renk:u?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!u&&E.b>5&&f%2===0,x:0,y:0,z:s.z+h+.25};return et.hedefKur(p),p}),E.b>=3&&e(c,o+250*l,128*l,s.z+h+2.6,.8+Math.min(.6,E.b*.03)),E.hal="vur",vn(r.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function NS(n,t){var e=E.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,r=(n.py-e.pv)*e.o,s=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-r*s,n.y=e.y+(400-e.pv)*e.o-(i*s+r*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=E.boss,l=n.q,c=Yd(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var h=Re*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){h=(Re*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,h*9,(1-h)*9)),n.x=n.bx+Math.sin(Re*.8+n.faz*9)*.3,n.y=n.by+h*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){US(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=E.donen,f=Re*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(h)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(h)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var u=Math.max(0,Math.min(1,.5+Math.sin(h)*1.15));u=u*u*(3-2*u),n.c=u,n.y=n.by+u*n.yuk,n.x=n.bx,n.vur=u>.35}else n.x=n.bx,n.y=n.by}function cg(n){for(var t=E.alan,e=null,i=-1,r=0;r<7;r++){var s=t.x0+Qe()*(t.x1-t.x0),a=t.z0-Qe()*(t.z0-t.z1),o=Math.min(6,Math.hypot(s-n.bx,a-n.z))*.6;E.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(s-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[s,a])}n.wx=e[0],n.wz=e[1]}function US(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),E.hal!=="vur"||E.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&zS(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&cg(n);var e=n.wx-n.bx,i=n.wz-n.z,r=Math.hypot(e,i),s=n.hz*(n.kos?1.8:1);if(r<.15)n.wx=void 0,n.bekR=.5+Qe()*.9;else{s=Math.min(s,r*3+.3),n.vx=e/r*s,n.vz=i/r*s,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}E.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,h=(n.guc||l.guc?3:2.5)-Math.abs(c);h>0&&(n.bx=Math.max(E.alan.x0,Math.min(E.alan.x1,n.bx+((c||E.T.indexOf(n)-E.T.indexOf(l))>0?1:-1)*Math.min(h,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function FS(n){if(!(E.tip!=="robot"||E.hal!=="vur"||E.tamir>0)&&!((E.atB-=n)>0)){var t=E.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(Qe()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,E.atB=Math.max(3,5.4-E.ras*.42)+Qe()}}}function zS(n){var t=E.ras>=5&&Qe()<.5?2:1,e=et.tank.olcu,i=Math.max(1.9,2.7-E.ras*.14),r=7.5;Be("havan"),n.bekR=.5;for(var s=0;s<t;s++){var a=Math.max(-Pl,Math.min(Pl,yn+(E.ras>=3?Qr*.35:0)+(t>1?(s?1:-1)*(e.en+.7):0))),o=-$e-e.L*.25,l=n.x+.9,c=2.3,h=n.z+.6;et.duman(l,c,h,2,.7,12171700),E.at.push({tur:"top",m:et.topAl(),x:l,y:c,z:h,vx:(a-l)/i,vy:(e.yuk*.55+et.yuk(o)-c)/i+r*i/2,vz:(o-h)/i,yc:r,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var Om=3;function OS(n){E.tamir>0||(E.kal--,Be("yumus"),et.duman(n.x,n.y,n.z,5,1.7,et.topRenk(),0,.4,.4,.5),E.kal<=0?(E.tamir=Om,so(),vn("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",Om*1e3)):vn("Kalkan: "+E.kal+" kald\u0131. Yana ka\xE7!",1500))}function BS(n){for(var t=E.at.length-1;t>=0;t--){var e=E.at[t],i=et.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var r=Math.abs(e.x-yn)<i.en+(e.tur?.25:0)&&e.z>-$e-i.L*.6;if(e.tur){e.t+=n,r&&e.y<i.yuk+bl+.2?(OS(e),et.sandikSil(e.m),E.at.splice(t,1)):e.y<et.yuk(e.z)+.35&&(et.duman(e.x,e.y,e.z,3,1.3,et.topRenk()),et.sandikSil(e.m),E.at.splice(t,1),!e.say&&Math.abs(e.hx-yn)<i.en+2.4&&(E.kac=(E.kac||0)+1,E.kac===1&&vn("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<et.yuk(e.z)+(r?i.yuk*.8:.5)&&(qd(e),Be("kir"),E.at.splice(t,1))}var s=E.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=s[t];et.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var On=et.filo,ce={},ir=Nl(),rr=Nl(),GS={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function hg(){var n=et.tank.olcu;ce={lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){On.L[t]&&On.birak(On.L[t],yn+(e?1:-1)*(n.en+1.4),n.tepe+1,-$e+1)}),On.L.bd&&(On.L.bd.bomba.visible=!0),On.lazerKapa()}function HS(n,t){return!!On.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function VS(){if(E.gz){var n=E.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!E.gorev||E.gorev.tur!=="renk"||t.renk===E.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,E.b<12?1:E.b<25?2:3).forEach(function(t){t.isr=1})}}function WS(n){var t=et.tank.olcu,e=On.L.sl,i=On.L.bd,r=et.yuk(-$e),s=E.hal==="vur"&&Re-E.sonAt<6;if(et.isaret(E.hal==="vur"?E.T.filter(function(m){return m.isr}):[],Re),e){var a=ce.he;if(!a||a.hp<=0||!Ir(a)||(ce.heT-=n)<0){var o=s?Jd(e.p.x,e.p.y,e.p.z):[];a=ce.he=o.length?o[Math.min(o.length-1,Math.floor(Qe()*2))]:null,ce.heT=4+Qe()*2,ce.yn=Qe()<.5?-1:1}var l=$.dn.lz>=2&&E.at.filter(function(m){return m.tur&&m.t>.25&&m.t<m.T-.5&&Math.abs(m.hx-yn)<t.en+.4})[0];if((ce.sT-=n)<0&&(ce.sT=3+Qe()*3,ce.slot=Math.floor(Qe()*3)),E.hal==="git"&&E.gz)ir.set(Math.sin(Re*.8)*5,5.2+Math.sin(Re*.5),-E.sx-9),rr.set(Math.sin(Re*1.3)*9,1,-E.sx-19),!E.gzS&&Math.abs(e.p.z-ir.z)<6&&(E.gzS=1,vn("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+GS[E.D[E.di]]+" var!",2600)),On.uc(e,ir,rr,17,n,Re,E.rz);else if(s&&a){var c=8.2+Math.sin(Re*.5)*1.2;ir.set(a.x+ce.yn*(3.2+Math.sin(Re*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(Re*.9)*.7)),a.z+c),rr.set(a.x,a.y,a.z),On.uc(e,ir,rr,12,n,Re,E.rz)}else{var h=[[-t.en-1.4,t.tepe+.7,.4],[-t.en-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][ce.slot];ir.set(yn+h[0],r+h[1],-$e+h[2]),rr.set(yn+Math.sin(Re*.6)*5,2,-$e-16),On.uc(e,ir,rr,14,n,Re,E.rz)}if(s&&a&&(Um-=n)<0&&e.p.distanceTo(rr)<15&&!(ce.lzS>0)){Um=1.9-.3*$.pr.rd;var d=On.namlu(e,di),f=sg.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();Ui.push({t:"dr",g:et.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:or($.nm)*.55,om:1})}if($.dn.lz&&(ce.lzT-=n,!(ce.lzS>0)&&ce.lzT<0&&E.hal==="vur"&&(l||s&&a)&&(ce.lzS=ce.lzB=l?.75:1.3,ce.lzH=l||a,Be("lazer")),ce.lzS>0)){var u=ce.lzH,p=u.tur?E.at.indexOf(u)<0:u.hp<=0||E.hal!=="vur";p?ce.lzS>.3&&(ce.lzS=.3):(ce.lx=u.x,ce.ly=u.y,ce.lz=u.z+(u.tur?0:.15)),ce.lzS-=n,On.lazer(e,ce.lx,ce.ly,ce.lz,Math.min(1,(ce.lzB-ce.lzS)/.3,ce.lzS/.3)),!p&&ce.lzS<=.3&&!ce.lzV&&(ce.lzV=1,u.tur?(E.at.splice(E.at.indexOf(u),1),et.sandikSil(u.m),et.duman(u.x,u.y,u.z,3,1.1,et.topRenk()),ta(u.x,u.y+1,u.z,"Dron korudu!","#fff")):(et.duman(u.x,u.y,u.z+.3,2,.8,9079430),Js(u,or($.nm)*(.8+$.dn.lz*.5),!1,!1))),ce.lzS<=0&&(ce.lzV=0,ce.lzT=7-$.dn.lz*1.1,On.lazerKapa())}}if(i){ce.bmT=Math.max(0,ce.bmT-n);var y=ce.bh;if(ce.bm==="git")if(E.hal!=="vur")ce.bm="esle";else if((!y||y.hp<=0||!E.T.includes(y))&&(y=ce.bh=ug()),!y)ce.bm="esle";else{ir.set(y.x,Math.min(12,Math.max(6,y.y+4)),y.z+.7),rr.set(y.x,0,y.z-6),On.uc(i,ir,rr,19,n,Re,0),ce.bs+=n;var g=Math.hypot(i.p.x-y.x,i.p.z-y.z-.7);(g<.9&&Math.hypot(i.v.x,i.v.z)<4||ce.bs>4)&&(ce.bm="esle",i.bomba.visible=!1,Be("tik"),Ui.push({t:"bm",g:et.mermiAl("bm"),x:i.p.x,y:i.p.y-.5,z:i.p.z,vy:-1,ty:y.y,he:y,h:or($.nm)*2.6,r:.3}))}ce.bm!=="git"&&(ir.set(yn+t.en*.4+Math.sin(Re*.35)*1.3,r+t.tepe+1.5+Math.sin(Re*.6)*.3,-$e-1.6+Math.cos(Re*.35)*.9),rr.set(yn,2,-$e-18),On.uc(i,ir,rr,15,n,Re,E.rz),!i.bomba.visible&&ce.bmT<1&&(i.bomba.visible=!0))}}function ug(){var n=E.T.filter(Ir),t=null,e=-1;return n.forEach(function(i){var r=n.filter(function(s){return no(i,s.x,s.y,s.z)<5.2}).length+(i.atar?.5:0);r>e&&(e=r,t=i)}),t}function XS(){if(!(!$.dn.bd||!E||E.hal!=="vur"||E.tamir>0||ce.bmT>0||ce.bm==="git")){var n=ug();n&&(ce.bh=n,ce.bm="git",ce.bs=0,ce.bmT=ce.bmM=11-1.6*$.pr.rd,Be("roket"))}}function Ir(n){if(!n.vur||n.hp<=0)return!1;var t=E.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,E.T.map(function(e){return e.no})):!0}var YS={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function Js(n,t,e,i){if(n.kilit)return Be("celik"),n.sal=.5,i&&vn("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return Be("celik"),i&&vn("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!Ir(n))return n.sal=1,i&&(Be("yanlis"),E.gorev&&vn(E.gorev.tur==="renk"?"Yaln\u0131z "+Xd[E.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=$.pr.rd>1?1.5:1.3),n.guc&&!i){var r=n.mhp*ES;if(n.hp<=r)return Be("celik"),n.sal=.4,t>or($.nm)*.8&&!(E.gucT>Re)&&(E.gucT=Re+3,vn("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-r)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=or($.nm)*.5)&&(n.kos=1.1,n.sarj=0,n.bekR=0,cg(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<or($.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,E.hasar+=t,e&&i&&(E.tam++,$.tm++,ta(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),Be("tam"),Rs(1)),n.hp<=.001?(qS(n),!0):(Be("tik"),et.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&RS(n),n.tip==="kacak"&&t>=or($.nm)*.8&&DS(n),!0)}function Rs(n){E.para+=n,$.kz+=n}function qS(n){n.hp=0,E.T.splice(E.T.indexOf(n),1),$.th++,E.kirik++,Be("kir");var t=E.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?n.guc?22:n.atar?12:8:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(Rs(e),ta(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&et.robotDagil(n.x,n.y,n.z),et.hedefSil(n),et.parcala(n.x,n.y,n.z+.2,n.r,YS[n.renk],n.son?14:18,1),et.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&kS(n),E.hal==="vur")if(n.tip==="boss")n.cek?CS():wS(n);else if(n.tip==="dev"){if(n.son)ZS();else if(E.T.length===1){var i=E.T[0];i.kilit=!1,Be("celik"),et.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),vn("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else E.T.some(function(r){return r.tip!=="fici"&&(!E.gorev||E.gorev.tur!=="renk"||r.renk===E.gorev.renk)})||Zd()}function ZS(){var n=E.dev;n.dus=1,Be("buyuk"),et.devYik();for(var t=0;t<9;t++)et.duman(n.x+(Qe()-.5)*330*n.o,n.y+Qe()*Qe()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);Zd(),vn(se.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function Zd(){E.tip==="robot"&&$.dn.rb++,E.kal=Math.min(Ja(),E.kal+1),E.tamir=0,E.at=E.at.filter(function(n){return n.tur?(qd(n),!1):!0}),E.T.forEach(function(n){n.git=1}),E.gidenler=E.T,E.T=[],E.hal="bitti",E.bek=E.tip==="boss"?3.8:E.tip==="dev"?3:1.5,$s=!1,et.nisanCiz(null),et.takimGit(),E.tip!=="dev"&&E.tip!=="boss"&&vn(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][E.di%4],1200),kr()}var Eu=[],KS=0;for(Td=0;Td<8;Td++)su=document.createElement("div"),su.className="uc",document.body.appendChild(su),Eu.push({e:su,om:0});var su,Td;function ta(n,t,e,i,r,s){var a=Eu[KS++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=r,a.e.style.fontSize=s?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function JS(n){Eu.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||cn!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=et.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function Tu(){var n=et.tank;return n.ucu(di),n.mili(kl),sg.copy(di).sub(kl).normalize()}function $S(){var n=Tu(),t=di;Ui.push({t:"top",g:et.mermiAl($.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*Cr,vy:n.y*Cr,vz:n.z*Cr,r:.2+$.gv*.05,h:gu()*lS(),del:!!$.sl.ry,v:[],om:4.5,is:0,iz:[],say0:E.hal==="vur"}),E.sonAt=Re,E.hal==="vur"&&E.atis++,Pd=.32,lu=cS($.hz)*(lr(4)?.82:1),et.duman(t.x,t.y,t.z-.2,4,.5+$.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),Be("top")}function jS(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function QS(){for(var n=Tu(),t=di.x,e=di.y,i=di.z,r=n.x*Cr,s=n.y*Cr,a=n.z*Cr,o=[],l=Math.min(3.2,jS(E.b)*(E.gz?1.6:1)*(cu("col")?.6:1)*(1+.22*$.pr.pj+(lr(2)?.5:0))),c=0;c<l&&o.length<180;){for(var h=0;h<3;h++){var d=i,f=e,u=t;if(s-=Bd/60,r+=E.rz*Hd/60,t+=r/60,e+=s/60,i+=a/60,c+=1/60,e<et.yuk(i)||Kd(u,f,d,t,e,i))return o}o.push(t,e,i)}return o}function Kd(n,t,e,i,r,s){var a=E.duvar;if(E.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||s>l.z||e===s)){var c=(e-l.z)/(e-s),h=n+(i-n)*c,d=t+(r-t)*c;if(Math.abs(h-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function tb(n){if(E.seri=(E.seri||0)+1,E.seri%3===0){var t=Math.min(8,E.seri/3+1);Rs(t),ta(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+E.seri+"! +"+t,"#F7DF93",!0)}}function no(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function Jd(n,t,e){var i=E.T.filter(Ir);return i.sort(function(r,s){return no(r,n,t,e)-no(s,n,t,e)}),i}function eb(){if(!(!$.sl.rk||to>0||E&&E.tamir>0||!E||E.hal!=="vur")){var n=Jd(0,2,-$e-Gd);if(n.length){to=9,Be("roket");for(var t=0;t<4;t++){var e=et.tank.rkUcu(di),i=t%2?1:-1;Ui.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:or($.nm)*1.2,r:.3,om:4})}}}}function nb(){if(!(!$.sl.hv||eo>0||E&&E.tamir>0||!E||E.hal!=="vur")){var n=E.T.filter(Ir);if(n.length){var t=null,e=-1;n.forEach(function(r){var s=n.filter(function(a){return no(r,a.x,a.y,a.z)<4.6}).length;s>e&&(e=s,t=r)}),eo=12,Be("havan");var i=et.tank.hvUcu(di);et.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),Ui.push({t:"hv",g:et.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:or($.nm)*2,r:.4})}}}function ib(n,t,e,i){var r=null,s=2;return E.T.forEach(function(a){if(!(a.gel<.3||a.cek&&E.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!Ir(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(E.tip==="siper"||E.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&s>1){s=1,r=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=s)){var h=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(h-a.x,d-a.y);f<a.r+n.r*.6&&(s=c,r=a,n.dx=f,n.cx=h,n.cy=d)}}}}),r}function rb(n){for(var t=Ui.length-1;t>=0;t--){var e=Ui[t],i=e.x,r=e.y,s=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr"&&(e.vy-=Bd*n,e.vx+=E.rz*Hd*n),e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),E.at.length&&PS(e,i,r,s)){e.g&&(e.g.visible=!1),Ui.splice(t,1);continue}var o=E.hal==="vur"&&ib(e,i,r,s);if(o)if(e.t==="top"){var l=e.dx<o.r*.2,c=Ir(o)||o.cek;Js(o,e.h,l,!0)&&!e.say&&(e.say=1,e.say0&&E.isabet++,tb(o)),e.del||!c?e.v.push(o):a=!0}else Js(o,e.h,!1,!1),a=!0;if(!a&&e.t!=="dr"){var h=Kd(i,r,s,e.x,e.y,e.z);h&&(a=!0,e.t==="top"&&(Be(h.plaka?"celik":"tik"),et.parcala(e.x,e.y,h.z+.4,.5,h.plaka?"#8b939a":"#cbb58a",5,.7),et.duman(e.x,e.y,h.z+.5,3,.8),!h.plaka&&(E.dv=(E.dv||0)+1)%4===0&&vn("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,et.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var d=et.yuk(e.z);e.y<d+.1&&(a=!0,e.t==="top"&&et.duman(e.x,d+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(E.seri=0),E.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=et.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=Jd(e.x,e.y,e.z)[0]),e.he){var f=e.he.x-e.x,u=e.he.y-e.y,p=e.he.z+.2-e.z,y=Math.hypot(f,u,p)||1,g=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(f/y*21-e.vx)*g,e.vy+=(u/y*21-e.vy)*g,e.vz+=(p/y*21-e.vz)*g,y<e.he.r*.8+.3&&(et.duman(e.x,e.y,e.z,3,1.2,11579046),Js(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,et.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||E.hal!=="vur")&&(a=!0)}else e.t==="bm"?(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)&&(a=!0,et.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),et.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),Be("buyuk"),E.T.slice().forEach(function(m){E.hal==="vur"&&Ir(m)&&no(m,e.x,e.y,e.z)<5.2&&Js(m,e.h,!1,!1)}))):(e.p+=n/1.15,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*5.5,e.vx=e.x-i,e.vy=e.y-r,e.vz=e.z-s,e.p>=1&&(a=!0,et.duman(e.x,e.y,e.z+.5,6,2.4,11051670),Be("buyuk"),E.T.slice().forEach(function(m){E.hal==="vur"&&Ir(m)&&no(m,e.x,e.y,e.z)<4.6&&Js(m,e.h,!1,!1)})));a?(e.g&&(e.g.visible=!1),Ui.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):et.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+$.gv*.14:1)}}function fg(){Ui.forEach(function(n){n.g&&(n.g.visible=!1)}),Ui=[]}function sb(n,t){var e=se.rng(n*577+29),i=[],r=[],s=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){r.push(a?r[a-1]+xS:30);var c=r[a]+6,h=a?r[a-1]+26:7;for(l=c;l-h>6;)o=Math.min(l-h,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*s*(.62+e()*.38)}),l-=o+e()*1.5}return{X:r,T:i}}function $d(n){bu(n)?xb(n):xu(n)}function xu(n,t){E&&Au(),E=t?{gr:t}:null,Qs(),E=null;var e=t?t.D:bS(n),i=sb(n,e.length);$e=0,fi=0,Sl=0,bl=0,yn=Qr=_l=0,mu="";var r=[];t&&t.ar==="dere"&&(e.forEach(function(s,a){var o=a?i.X[a-1]+16:16;i.X[a]-o>9&&r.push({z:-o,w:5.4})}),i.T=i.T.filter(function(s){return!r.some(function(a){return Math.abs(a.z-s.z)<(a.w+s.w)/2+.8})})),mu="",Od(ag(n,t),n,i.X[e.length-1],i.T),r.forEach(function(s){et.dereKoy(s.z,s.w)}),E={gr:t||null,dr:r,b:n,D:e,at:[],rz:0,X:i.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:i.X[0],kal:Ja(),tamir:0},Ui=[],hg(),to=eo=0,Ms=0,Ar=.16,so(),$s=!1,ri("oyun"),pS(n),dg(),vn(n===1?an.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":t?Wd()?"Do\u011Fru se\xE7im! Sonunda fazladan alt\u0131n var.":ws[t.ar].ad+" zorlu! Dikkatli s\xFCr.":ii.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+se.TEMA[$a(n)].ad,3200)}function Au(){fg(),et.temizle(),et.ruzgarKoy(0),et.nisanCiz(null),et.izCiz(null),et.bariyerSil()}function dg(){(E.gidenler||[]).forEach(et.hedefSil),E.duvar.forEach(function(l){l.m&&et.nesneSil(l.m)}),E.donen&&et.nesneSil(E.donen.g),E.duvar=[],E.donen=null,E.hal="git",E.di++,E.sx=E.X[E.di],E.gidenler=null,E.dev=null,E.gorev=null,E.iz=null,E.gz=HS(E.b,E.di),E.gzS=0,Dl(),E.sn.forEach(function(l){et.sandikSil(l.m)});var n=se.rng(E.b*71+E.di*13),t=E.di?E.X[E.di-1]+8:8,e=E.sx-3,i=3+Math.floor(n()*2);E.sn=[];for(var r=0;r<i;r++){var s=1+Math.floor(n()*3)*.16,a=(n()-.5)*(E.b<3?2.2:5.4),o=-(t+(e-t)*((r+.2+n()*.6)/i));E.sn.push({x:a,z:o,s,m:et.sandikKoy(a,o,s)})}E.bar=0,et.bariyer(-E.sx-et.tank.olcu.L*.5-1.1,et.tank.olcu.en+Pl+.3),et.bariyerAc(0)}function ab(n){Re+=n,Pd*=Math.exp(-n*9),lu=Math.max(0,lu-n),to=Math.max(0,to-n),eo=Math.max(0,eo-n);var t=et.tank,e=t.olcu;E.gidenler&&E.gidenler.forEach(function(S){S.git=Math.max(0,S.git-n*1.3)}),E.tamir>0&&(E.tamir-=n)<=0&&(E.kal=Ja(),E.tamir=0,vn("Tank haz\u0131r!",1200));var i=E.tamir>0;i&&Qe()<n*2.5&&et.duman(yn+(Qe()-.5)*e.en,e.yuk,-$e,1,.8,10132118,0,.6,0,.3);var r=E.dr.some(function(S){return Math.abs(-$e-S.z)<S.w/2+e.L*.4}),s=i?0:yS(),a=s*rg*aS()*(r&&cu("dere")?.5:r||cu("kar")?.85:1)*(s<0?.7:1);fi+=Math.max(-26*n,Math.min(26*n,a-fi));var o=Math.max(0,E.di?E.X[E.di-1]-2:0,E.sx-26),l=$e+fi*n;l>E.sx&&(l=Math.max($e>E.sx?$e:E.sx,Math.min(l,E.sx)),fi>0&&(fi=0),s>.3&&E.hal==="vur"&&!(E.uyT>0)&&(E.uyT!==void 0&&vn("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),E.uyT=5)),l<o&&(l=Math.max(l,Math.min($e,o)),fi<0&&(fi=0)),E.uyT&&(E.uyT=Math.max(0,E.uyT-n)),$e=l,r&&Math.abs(fi)>1.5&&Qe()<n*16&&et.duman(yn+(Qe()<.5?-1:1)*e.en*.9,.4,-$e-e.L*.35+Qe()*e.L*.7,1,1,14477548,(Qe()-.5)*2,1.6,0,.4);var c=cu("kar")?5:17;Qr+=Math.max(-c*n,Math.min(c*n,(i?0:vS())*4.6*oS()-Qr)),yn+=Qr*n;var h=wn<An?2.1:Pl;Math.abs(yn)>h&&(yn=h*Math.sign(yn),Qr=0),_l+=(-Qr*.055-_l)*(1-Math.exp(-n*6)),Lm+=(Math.abs(fi)>.3?fi:Math.abs(Qr)*.6)*n;var d=e.L*.42,f=et.yuk(-$e-d),u=et.yuk(-$e+d);bl+=(Math.max((f+u)/2,et.yuk(-$e)-.06)-bl)*(1-Math.exp(-n*20)),Sl+=(Math.atan2(f-u,2*d)*(1-.07*$.pr.db-(lr(3)?.35:0))-Sl)*(1-Math.exp(-n*6)),Math.abs(fi)+Math.abs(Qr)>2&&Qe()<n*7&&et.duman(yn+(Qe()<.5?-1:1)*e.en*.8,et.yuk(-$e+e.L*.5)+.25,-$e+e.L*.5*(fi<0?-1:1),1,.9,0,0,.2,1,.3);var p=(wi.yuk?1:0)-(wi.asa?1:0),y=(wi.sag?1:0)-(wi.sol?1:0);if(p!==E.ny&&(E.ny=p,yl=0),y!==E.nx&&(E.nx=y,xl=0),p?(yl=Math.min(1,yl+n*1.8),Ar=Math.max(-.2,Math.min(1.46,Ar+p*n*(.17+yl*.95)))):yl=0,y?(xl=Math.min(1,xl+n*1.8),Ms=Math.max(-1.15,Math.min(1.15,Ms+y*n*(.17+xl*1.05)))):xl=0,je.x||je.y){var g=1-Math.exp(-n*20),m=Math.max(-1.15,Math.min(1.15,Ms+je.x*g)),_=Math.max(-.2,Math.min(1.46,Ar+je.y*g));je.x=m===Ms?0:je.x*(1-g),je.y=_===Ar?0:je.y*(1-g),Ms=m,Ar=_,Math.abs(je.x)+Math.abs(je.y)<1e-5&&(je.x=je.y=0)}if(E.sn=E.sn.filter(function(S){if(-$e-S.z<(e.bic||e.L*.52)+S.s*.5&&S.z+$e<e.L*.52+S.s*.5&&Math.abs(S.x-yn)<e.en+S.s*.45){var O=et.yuk(S.z);et.sandikSil(S.m),et.parcala(S.x,O+S.s*.5,S.z,S.s*.8,"#D2A566",14,.9),et.duman(S.x,O+.5,S.z,3,1.1),Be("kir");var L=[1,2,3,5][$.pr.db];return Rs(L),ta(S.x,O+2+e.yuk,S.z,"+"+L,"#F7DF93",!0),!1}return!0}),E.hal==="git"){var A=E.sx-$e;(A<.6||A<9&&Math.abs(fi)<.6)&&lg()}else if(E.hal==="bitti"&&(E.bek-=n)<=0)if(E.di+1<E.D.length)dg();else{ob();return}if(E.bar+=((E.hal==="bitti"?1:0)-E.bar)*(1-Math.exp(-n*4)),et.bariyerAc(E.bar),E.dev&&!E.dev.dus){var b=E.dev;b.don?b.aci+=n*.32:b.tip==="gemi"?b.aci=Math.sin(Re*.9)*.045:b.asili&&(b.aci=Math.sin(Re*.8)*.06)}IS(n),BS(n),FS(n),E.T.slice().forEach(function(S){NS(S,n)});var I=E.hal==="bitti"?Math.min(1,Math.max(0,E.bek/1.5)):1;if(E.gd=E.hal==="vur"?Math.min(1,(E.gd||0)+n*1.1):E.hal==="git"?0:I,E.duvar.forEach(function(S){S.yan?(S.x=S.x0+Math.sin(Re*S.hiz+S.faz)*S.g,S.m.position.x=S.x,S.m.position.y=-(1-E.gd)*9):S.plaka&&(S.y=S.by+Math.sin(Re*S.hiz+S.faz)*S.g,S.y0=S.y-S.h/2,S.y1=S.y+S.h/2,S.m.userData.p.position.y=Math.max(S.h/2,S.y),S.m.position.y=-(1-E.gd)*11)}),E.donen&&(E.donen.g.userData.d.rotation.z=Re*E.donen.h,E.donen.g.position.y=-(1-E.gd)*11),t.kule.rotation.y=-Ms-_l,t.namlu.rotation.z=Ar,t.kok.position.set(yn,bl,-$e),t.kok.rotation.set(Sl,_l,0),t.guncelle(Lm,Pd,Re),et.durus(et.kamera,-$e,0,yn*(wn<An?.45:.75)),an.goz&&(et.icKam(Ar),mb()),!i&&(wi.ates||$s)&&lu<=0&&($S(),$s=!1),$.sl.mk&&wi.ates&&!i&&(Nm-=n)<0){Nm=.15;var M=Tu(),x=t.mkUcu(kl);M.x+=(Qe()-.5)*.06,M.y+=(Qe()-.5)*.06,Ui.push({t:"mk",g:et.mermiAl("mk"),x:x.x,y:x.y,z:x.z,vx:M.x*Cr,vy:M.y*Cr,vz:M.z*Cr,r:.1,h:or($.nm)*(lr(4)?.18:.09),om:3}),Be("mk")}WS(n),rb(n),et.adim(n,E.dev?E.dev.aci:0,E.rz)}function ob(){var n=E.atis?E.isabet/E.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(E.b,40));Rs(e);var i=Wd()?Math.round(E.para*.4):0,r=E.gr&&E.gr.zor?Math.round(E.para*.3):0;Rs(i+r),$.yl[E.b]=Math.max($.yl[E.b]||0,t),E.b>=$.bol&&($.bol=E.b+1),$.gv>=3&&$.pr.n++;var s=As().tp;Ai.g[s]=(Ai.g[s]||0)+1,Cd();var a=$.gv>=3&&Qa[$.pr.n];a&&(!Ka(a)||Km(a))&&(a=""),xn=Math.min($.bol,E.b+1),kr(),Be("bitis"),Tn.ac=!1,yt("sBas").textContent=E.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+E.b+" tamam!",yt("sYil").innerHTML="";for(var o=0;o<3;o++){var l=se.tuval(128,128),c=l.getContext("2d");c.translate(64,66),lb(c,54,o<t),yt("sYil").appendChild(l)}yt("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+E.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+E.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(i?"<tr><td>Do\u011Fru donan\u0131m \xF6d\xFCl\xFC</td><td>+"+i+"</td></tr>":"")+(r?"<tr><td>Zorlu yol \xF6d\xFCl\xFC</td><td>+"+r+"</td></tr>":"")+(E.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(E.ilk?" ve kupa":"")+"</td><td>+"+E.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+E.para+"</td></tr>";var h=pg();yt("sNot").textContent=a?(a[0]==="t"?"Yeni tank a\xE7\u0131ld\u0131: ":"Yeni par\xE7a a\xE7\u0131ld\u0131: ")+Nd(a)+"!":h?"Garajda alabilece\u011Fin yeni par\xE7a var: "+h+"!":"R\xFCtben: "+Qm().ad,yt("sGaraj").className=h?"al":"",yt("sDevam").textContent=ii.bossMu(E.b+1)?"Boss b\xF6l\xFCm\xFC!":bu(E.b+1)?"G\xF6zc\xFC g\xF6revi!":"B\xF6l\xFCm "+(E.b+1),ri("sonuc"),yu()}function pg(){var n=Ts();if($.gv<6&&n>=se.GOVDE[$.gv+1].p)return se.GOVDE[$.gv+1].ad+" g\xF6vde";var t=du.filter(function(i){return!$.sl[i.id]&&$.gv>=i.gv&&n>=i.p})[0];if(t)return t.ad;if($.nm<Al&&n>=$m($.nm))return"g\xFC\xE7l\xFC namlu";if($.hz<wl&&n>=jm($.hz))return"h\u0131zl\u0131 doldurma";var e=Qa.filter(function(i){return Ka(i)&&!Km(i)&&rS(i)&&n>=Jm(i)})[0];return e?Nd(e):""}function lb(n,t,e){n.beginPath();for(var i=0;i<10;i++){var r=-Math.PI/2+i*Math.PI/5,s=i%2?t*.45:t;i?n.lineTo(Math.cos(r)*s,Math.sin(r)*s):n.moveTo(Math.cos(r)*s,Math.sin(r)*s)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function cb(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,Dn),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,Dn),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var r=0;r<10;r++){var s=-Math.PI/2+r*Math.PI/5,a=r%2?i*.25:i*.56;r?n.lineTo(Math.cos(s)*a,Math.sin(s)*a):n.moveTo(Math.cos(s)*a,Math.sin(s)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var Ad="";function yu(){if(E&&(Ad=""),cn==="menu"||!E){var n=Qs();!E&&Ad!==$a(xn)+"|"+xn&&(Ad=$a(xn)+"|"+xn,Od($a(xn),xn,60)),$e=0,yn=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(Re*.4)*.12,n.namlu.rotation.z=.12+Math.sin(Re*.5)*.04,n.guncelle(0,0,Re),On.evde(n,Re),et.menuKam(0,Re),window.__CIZME||et.ciz(0);return}E.T.concat(E.gidenler||[]).forEach(function(t){et.hedefCiz(t,Re)}),et.nisanCiz(E.hal==="vur"?QS():null),et.izCiz(E.hal==="vur"?E.iz:null),window.__CIZME||et.ciz(-$e)}function Dd(){var n=E.b!==1||E.di?"":E.hal==="git"?"bIleri":E.hal==="vur"&&!E.atis?"bAtes":"";n!==Dd.h&&(Dd.h=n,["bIleri","bAtes"].forEach(function(t){yt(t).classList.toggle("goster",t===n)}))}var hu=1;function jd(n){var t=yt("gtank"),e=t.clientWidth,i=t.clientHeight,r=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*r)||n)&&(t.width=Math.round(e*r),t.height=Math.round(i*r));var s=Qs();hu+=(1-hu)*.07,s.kule.rotation.y=Math.sin(Re*.35)*.2,s.namlu.rotation.z=.1,s.guncelle(0,0,Re),On.evde(s,Re),window.__CIZME||et.garajCiz(t,s,.85+Re*.22,2.4+s.olcu.yuk*.7,0,hu)}}function sr(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=se.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var r=document.createElement("b");if(r.textContent=n.ad,t.appendChild(r),n.kd){var s=document.createElement("div");s.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),s.appendChild(o)}t.appendChild(s)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):Ts()<n.p?(c.textContent=n.p-Ts()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p+" alt\u0131na al",c.onclick=function(){Ts()<n.p||($.hc+=n.p,n.al(),kr(),$n(),Be("al"),Ru(),n.dene&&ub(n.dene,n.ad,n.y))}),t.appendChild(c),t}var bs=[];function wu(n,t){et.resimVar(t)?et.resim(n,t):bs.push([n,t])}function Bm(n,t){return function(e){wu(e,Object.assign({gv:t,nm:$.nm,boya:$.sb},n))}}var Wi={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=se.celik(n,-18,18),se.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=se.dik(n,-40,40,se.BOYA.orman.r.slice(0,3)),se.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",se.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",se.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=se.celik(n,-110,0),se.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,Dn),n.fill()},dr:function(n){se.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),se.tankDron(n,-44,-8,2.2)},bd:function(n){se.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,Dn),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=se.celik(n,-17,17),se.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)se.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",se.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=se.celik(n,-17,17),se.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=se.BOYA[$.sb].r[1],se.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",se.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",se.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function Gm(n){var t=Qa.indexOf(n)-$.pr.n;return sr({id:"kp_"+n,ad:n[0]==="t"?"Gizli tank":"Gizli par\xE7a",y:t+" b\xF6l\xFCm daha bitir, a\xE7\u0131ls\u0131n.",ciz:function(e){e.fillStyle="#39424A",se.yuv(e,-52,-30,104,84,12),e.fill(),e.strokeStyle="#39424A",e.lineWidth=12,e.beginPath(),e.arc(0,-32,28,Math.PI,0),e.stroke(),e.fillStyle="#E2B23C",e.font="900 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("?",0,15)},kilit:t+" b\xF6l\xFCm sonra"})}function Hm(n){var t=n?Pr[n]:{ad:"Titan",y:"\u0130lk b\xFCy\xFCk tank\u0131n."},e=!n||$.pr.ac[n],i=$.pr.tp===n;return sr({id:"t"+n,ad:t.ad,y:t.y,ciz:function(r){wu(r,{gv:6,nm:$.nm,boya:$.sb,tp:n,sl:{}})},p:t.p,var:i,bitti:e?i?"Se\xE7ili":"Se\xE7":"",tikla:e&&!i?function(){$.pr.tp=n,kr(),$n(),Be("al"),Ru()}:null,dene:"t"+n,al:function(){$.pr.ac[n]=1,$.pr.tp=n}})}var hb={db:"K\xFCt\xFCkleri \xF6n\xFCne katt\u0131!",kp:"Karl\u0131 tepeye t\u0131rman\u0131yor!",zh:"Toplar z\u0131rhtan sekiyor!",pj:"Hedefleri tek tek buluyor!",mt:"H\u0131zlan\u0131yor!",rd:"Saklanan robotlar\u0131 buldu!"},mg=0;function ub(n,t){var e=n[0]==="t";mg=yt("garaj").scrollTop,Qs(),yt("dnA").textContent=t,yt("dnY").textContent=e?Pr[+n[1]].y:hb[n.slice(0,2)],ri("deneme"),et.deneme.basla(e?n:n.slice(0,2),+n[e?1:2],Be)}function gg(){cn==="deneme"&&(et.deneme.bitir(),Il="",ri("garaj"),yt("garaj").scrollTop=mg)}yt("dnG").onclick=gg;function Ru(){yt("gPara").textContent=Ts();var n=yt("gliste");n.innerHTML="",bs=[];function t(o){var l=document.createElement("h3");l.textContent=o,n.appendChild(l);var c=document.createElement("div");return c.className="gr",n.appendChild(c),c}var e=t("Tank\u0131n\u0131 b\xFCy\xFCt"),i=$.gv<6?$.gv+1:6,r=du.filter(function(o){return o.gv===i})[0];if(e.appendChild(sr({id:"gv",ad:$.gv<6?se.GOVDE[i].ad+" g\xF6vde":"Titan g\xF6vde",kd:[$.gv,6],y:$.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(r?r.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:Bm({},i),p:se.GOVDE[i].p,bitti:$.gv>=6?"En b\xFCy\xFCk!":"",al:function(){hu=se.GOVDE[$.gv].s/se.GOVDE[$.gv+1].s,$.gv++}})),e.appendChild(sr({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[$.nm,Al],y:$.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:Wi.nm,p:$m($.nm),bitti:$.nm>=Al?"En g\xFC\xE7l\xFC!":"",al:function(){$.nm++}})),e.appendChild(sr({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[$.hz,wl],y:"Tank daha s\u0131k ate\u015F eder.",ciz:Wi.hz,p:jm($.hz),bitti:$.hz>=wl?"En h\u0131zl\u0131!":"",al:function(){$.hz++}})),$.gv>=3){e=t("Usta par\xE7alar\u0131");var s=Qa.filter(function(o){return!Ka(o)&&(o[0]!=="t"||$.gv>=6)})[0];if(["db","kp","zh","pj","mt","rd"].forEach(function(o){var l=Rl[o],c=$.pr[o],h=o+Math.min(3,c+1),d={};if(!c&&!Ka(h)){h===s&&e.appendChild(Gm(h));return}Object.keys(Rl).forEach(function(f){d[f]=f===o?Math.min(3,c+1):0}),e.appendChild(sr({id:o,ad:c>=3?"Efsane "+l.ad.toLocaleLowerCase("tr"):Nd(h),kd:[c,3],y:c>=3?l.y[2]:l.y[c],ciz:function(f){wu(f,{gv:Math.max(3,$.gv),nm:$.nm,boya:$.sb,tp:As().tp,pr:d,aci:o==="mt"?3.75:o==="rd"||o==="pj"?.5:.85,yakin:o})},p:Jm(h),var:c,bitti:c>=3?"Son a\u015Fama!":"",kilit:Ka(h)?"":Qa.indexOf(h)-$.pr.n+" b\xF6l\xFCm sonra",dene:o+Math.min(3,c+1),al:function(){$.pr[o]++}}))}),$.gv>=6){e=t("Tanklar"),e.appendChild(Hm(0));for(var a=1;a<Pr.length;a++)if($.pr.ac[a]||Ka("t"+a))e.appendChild(Hm(a));else{e.appendChild(Gm("t"+a));break}}}e=t("Yeni silahlar"),du.forEach(function(o){e.appendChild(sr({id:o.id,ad:o.ad,y:o.y,ciz:Wi[o.id],p:o.p,var:$.sl[o.id],bitti:$.sl[o.id]?"Tak\u0131l\u0131":"",kilit:$.gv<o.gv?"\xD6nce "+se.GOVDE[o.gv].ad+" g\xF6vde":"",al:function(){$.sl[o.id]=1}}))}),e.appendChild(sr({id:"lz",ad:"Dron lazeri",kd:[$.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][$.dn.lz],ciz:Wi.lz,p:hS[$.dn.lz],var:$.dn.lz,bitti:$.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:$.sl.dr?"":"\xD6nce dron",al:function(){$.dn.lz++}})),e.appendChild(sr({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas: hedefin \xFCst\xFCne u\xE7ar, bomba b\u0131rak\u0131r.",ciz:Wi.bd,p:1500,var:$.dn.bd,bitti:$.dn.bd?"Tak\u0131l\u0131":"",kilit:$.sl.dr?"":"\xD6nce dron",al:function(){$.dn.bd=1}})),e=t("Boss kupalar\u0131"),ii.SIRA.forEach(function(o,l){var c=$.bs[o]||0;e.appendChild(sr({id:"k_"+o,ad:ii.B[o].ad,y:c?c+" kez y\u0131kt\u0131n.":l*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(h){h.scale(.36,.36),h.translate(-190,-200),c||(h.globalAlpha=.28),ii.ciz(h,o)},var:c,bitti:c?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(se.BOYA).forEach(function(o){var l=se.BOYA[o];e.appendChild(sr({id:"b_"+o,ad:o==="orman"&&As().tp?"Kendi boyas\u0131":l.ad,ciz:Bm({boya:o,tp:As().tp},$.gv),p:l.p,var:$.sb===o,bitti:$.by[o]?$.sb===o?"Se\xE7ili":"Se\xE7":"",tikla:$.by[o]&&$.sb!==o?function(){$.sb=o,kr(),Ru()}:null,al:function(){$.by[o]=1,$.sb=o}}))})}var io=null,fb=0,Ld=null;function Ul(){var n=an.goz&&cn==="oyun";yt("gozB").style.display=cn==="oyun"?"flex":"none",yt("gozB").lastChild.textContent=an.goz?"D\u0131\u015Far\u0131":"\u0130\xE7eri",yt("kokC").style.display=yt("gosC").style.display=n?"block":"none",yt("mesaj").classList.toggle("ic",!!n),n&&(db(),Ld=null),et.icAc(n?1:0,n&&io.s)}function db(){var n=wn<An,t,e,i,r,s=yt("tus").querySelectorAll(".el"),a=s[0].getBoundingClientRect(),o=s[1].getBoundingClientRect();if(n)t=98,e=wn-10,i=Math.max(148,yt("molaB").offsetTop+62),r=108;else if(t=a.right+14,e=o.left-14,r=Math.max(96,Math.min(180,An*.25)),i=An-r-8,e-t>r*4.1){var l=(t+e)/2,c=r*2.05;l=Math.max(t+c,Math.min(e-c,wn/2)),t=l-c,e=l+c}var h=e-t,d=Math.min(r*.4,h*.13),f=Math.min((r-20)*1.6,h-d*4-44),u=f/1.6;io={x:t,y:i,w:h,h:r,r:d,s:{x:t+h/2-f/2,y:i+r/2-u/2,w:f,h:u}},pb(n)}function pb(n){var t=yt("kokC"),e=Math.min(2,devicePixelRatio||1),i=t.getContext("2d"),r=io,s;t.width=wn*e,t.height=An*e,i.scale(e,e);var a=Math.max(12,Math.min(wn,An)*.035),o=i.createLinearGradient(0,0,0,An);for(o.addColorStop(0,"#2C3338"),o.addColorStop(1,"#1F2529"),i.fillStyle=o,i.beginPath(),i.rect(0,0,wn,An),i.roundRect?i.roundRect(a,a,wn-2*a,An-2*a-(n?0:r.h*.5),34):i.rect(a,a,wn-2*a,An-2*a-(n?0:r.h*.5)),i.fill("evenodd"),i.strokeStyle="#4A545B",i.lineWidth=3,se.yuv(i,a,a,wn-2*a,An-2*a-(n?0:r.h*.5),34),i.stroke(),i.fillStyle="#59636A",s=0;s<9;s++){var l=wn*(s+.5)/9;[a*.5,An-a*.5].forEach(function(d){i.beginPath(),i.arc(l,d,3.4,0,Dn),i.fill()})}i.fillStyle="#2A3136",se.yuv(i,r.x,r.y,r.w,r.h,18),i.fill(),i.strokeStyle="#56616A",i.lineWidth=3,i.stroke(),[[r.x+10,r.y+10],[r.x+r.w-10,r.y+10],[r.x+10,r.y+r.h-10],[r.x+r.w-10,r.y+r.h-10]].forEach(function(d){i.fillStyle="#6A757D",i.beginPath(),i.arc(d[0],d[1],3,0,Dn),i.fill()});var c=r.s;i.clearRect(c.x,c.y,c.w,c.h),i.strokeStyle="#12161A",i.lineWidth=6,i.strokeRect(c.x-2,c.y-2,c.w+4,c.h+4),i.fillStyle="rgba(18,22,26,.75)",i.fillRect(c.x+1,c.y+1,62,19),i.fillStyle="#E4F4F5",i.font="800 12px Arial",i.textBaseline="middle",i.textAlign="center",i.fillText(On.L.sl?"DRON":"\xDCSTTEN",c.x+32,c.y+11),[[0,"HIZ"],[1,"NAMLU"]].forEach(function(d){var f=xg(d[0]),u=r.r;for(i.fillStyle="#12161A",i.beginPath(),i.arc(f[0],f[1],u,0,Dn),i.fill(),i.strokeStyle="#7A858D",i.lineWidth=3,i.stroke(),s=0;s<=8;s++){var p=Math.PI*(.8+1.4*s/8);i.strokeStyle=s>6&&!d[0]?"#C7622B":"#D5DADE",i.lineWidth=s%2?1.5:3,i.beginPath(),i.moveTo(f[0]+Math.cos(p)*u*.72,f[1]+Math.sin(p)*u*.72),i.lineTo(f[0]+Math.cos(p)*u*.88,f[1]+Math.sin(p)*u*.88),i.stroke()}i.fillStyle="#D5DADE",i.font="800 "+Math.max(10,u*.25)+"px Arial",i.fillText(d[1],f[0],f[1]+u*.66)});var h=yt("gosC");h.width=r.w*e,h.height=r.h*e,h.style.left=r.x+"px",h.style.top=r.y+"px",h.style.width=r.w+"px",h.style.height=r.h+"px"}function xg(n){var t=io,e=(t.s.x-t.x)/2;return n?[t.x+t.w-e,t.y+t.h*.5]:[t.x+e,t.y+t.h*.5]}function mb(){if(io){var n=On.L.sl,t=!Ld;if(n){var e=ce.he&&E.hal==="vur"?ce.he:null;di.set(e?e.x:yn*.5,e?e.y:1,e?e.z:-E.sx-Gd*.6),et.dronKam(n.p,di,t)}else kl.set(yn,17,-$e+7),di.set(yn,0,-$e-6),et.dronKam(kl,di,t);if(Ld=1,!(fb++%3)){var i=yt("gosC"),r=Math.min(2,devicePixelRatio||1),s=i.getContext("2d"),a=io;s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,a.w,a.h),[Math.abs(fi)/(rg*1.5),(Ar+.2)/1.66].forEach(function(o,l){var c=xg(l),h=Math.PI*(.8+1.4*Math.max(0,Math.min(1,o))),d=c[0]-a.x,f=c[1]-a.y;s.strokeStyle="#E2B23C",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(d-Math.cos(h)*a.r*.14,f-Math.sin(h)*a.r*.14),s.lineTo(d+Math.cos(h)*a.r*.66,f+Math.sin(h)*a.r*.66),s.stroke(),s.fillStyle="#7A858D",s.beginPath(),s.arc(d,f,a.r*.12,0,Dn),s.fill()})}}}yt("gozB").onclick=function(){$n(),an.goz=an.goz?0:1,Ll(),Be("tik"),an.goz||et.durus(et.kamera,-$e,0,yn*(wn<An?.45:.75)),Ul()};var Vm="ABCDEFGHJKLMNPRSTUVYZ";function gb(){for(var n=function(){return Vm[Math.floor(Qe()*Vm.length)]},t=n()+n();/AM|SK|SG|GT|PK|OC|MK|PC|AG/.test(t);)t=n()+n();return("0"+(1+Math.floor(Qe()*81))).slice(-2)+" "+t+" "+(100+Math.floor(Qe()*900))}function uu(){var n=yt("alL");n.innerHTML="",bs=[];var t=[0].concat($.gv>=6?Object.keys($.pr.ac).map(Number):[]),e=$.pr;t.forEach(function(r){var s=document.createElement("div");s.className="alk"+(As().tp===r?" sc":""),s.dataset.t=r;var a=se.tuval(300,156),o=a.getContext("2d");o.translate(150,78),wu(o,{gv:$.gv,nm:$.nm,boya:$.sb,tp:r,sl:$.sl,pr:As().pr}),s.appendChild(a);var l=document.createElement("b");l.textContent=uS(r),s.appendChild(l);var c=document.createElement("small");c.textContent=(Ai.ad[r]?(r?Pr[r].ad:se.GOVDE[$.gv].ad+" g\xF6vde")+" \xB7 ":"")+(Ai.g[r]||0)+" b\xF6l\xFCm kazand\u0131",s.appendChild(c);var h=document.createElement("i");h.textContent=Ai.pl[r]||"Plakas\u0131z",Ai.pl[r]||(h.className="yok");var d=document.createElement("div");if(d.appendChild(h),s.appendChild(d),[["Ad ver",function(){Za=Za===r?-1:r,uu(),Za===r&&yt("alG").focus()}],[Ai.pl[r]?"Plaka de\u011Fi\u015Ftir":"Plaka tak",function(){Ai.pl[r]=gb(),Cd(),Be("al"),uu()}]].forEach(function(y,g){var m=document.createElement("button");m.textContent=y[0],m.dataset.is=g,m.onclick=function(){$n(),y[1]()},s.appendChild(m)}),Za===r){var f=document.createElement("input");f.id="alG",f.maxLength=14,f.value=Ai.ad[r]||"",f.placeholder="Tank\u0131n ad\u0131",f.autocomplete="off";var u=document.createElement("button");u.className="al",u.textContent="Kaydet",u.id="alT";var p=function(){var y=f.value.replace(/\s+/g," ").trim().slice(0,14);y?Ai.ad[r]=y:delete Ai.ad[r],Za=-1,Cd(),Be("al"),uu()};u.onclick=p,f.onkeydown=function(y){y.key==="Enter"&&p()},s.appendChild(f),s.appendChild(u)}n.appendChild(s)});var i=Pr.length-t.length;yt("alN").textContent=(i>0?"Alb\xFCmde "+i+" bo\u015F yer daha var. ":"Alb\xFCm tamam! ")+"Ad ve plaka yaln\u0131z bu cihazda durur."}var Za=-1;yt("albume").onclick=function(){$n(),Za=-1,ri("album"),uu()};yt("alB").onclick=function(){ri("menu")};var nn=null,au=1e3,ou=500;function Es(n,t){var e=n?1:-1,i=90+t*820,r=250+e*Math.sin(t*Math.PI)*150+Math.sin(t*9+n*2)*18*Math.sin(t*Math.PI);return[i,r]}function xb(n){E&&(Au(),E=null);var t=kd(n);nn={b:n,Y:t,t:0,sec:-1,kit:"",g:yb(n,t),ses:{}},yt("hrA").textContent="G\xF6zc\xFC g\xF6revi \xB7 B\xF6l\xFCm "+n,ri("harita"),El()}function yb(n,t){var e=se.tuval(au,ou),i=e.getContext("2d"),r=se.rng(n*97+3),s,a;for(i.fillStyle="#7C8A58",i.fillRect(0,0,au,ou),s=0;s<90;s++)i.fillStyle=s%2?"rgba(92,107,64,.35)":"rgba(150,160,110,.28)",i.beginPath(),i.ellipse(r()*au,r()*ou,30+r()*70,14+r()*30,r()*3,0,Dn),i.fill();for(t.forEach(function(o,l){for(i.save(),i.fillStyle=o.ar==="dere"?"#8B9A62":ws[o.ar].renk,i.beginPath(),s=0;s<=40;s++){var c=.1+.8*s/40,h=Es(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.sin(s*1.7)*5;s?i.lineTo(h[0],h[1]-d):i.moveTo(h[0],h[1]-d)}for(s=40;s>=0;s--)c=.1+.8*s/40,h=Es(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.cos(s*1.3)*5,i.lineTo(h[0],h[1]+d);for(i.closePath(),i.fill(),i.clip(),s=0;s<26;s++){c=.14+.72*r(),h=Es(l,c);var f=h[0]+(r()-.5)*30,u=h[1]+(r()<.5?-1:1)*(30+r()*32);o.ar==="kar"?(i.fillStyle="#9FB3BE",se.cok(i,[f-17,u+13,f,u-17,f+17,u+13]),i.fill(),i.fillStyle="#fff",se.cok(i,[f-7,u-5,f,u-17,f+7,u-5]),i.fill()):o.ar==="col"?(i.strokeStyle="#B27F47",i.lineWidth=4,i.beginPath(),i.arc(f,u+10,17,Math.PI*1.15,Math.PI*1.85),i.stroke()):(i.fillStyle="#4F6B43",i.beginPath(),i.arc(f,u,9,0,Dn),i.fill(),i.fillStyle="#5F7F50",i.beginPath(),i.arc(f-2,u-3,6,0,Dn),i.fill())}o.ar==="dere"&&o.D.forEach(function(p,y){var g=Es(l,(y+.55)/(o.D.length+.4));i.strokeStyle="#5B8797",i.lineWidth=17,i.beginPath(),i.moveTo(g[0]-14,g[1]-90),i.quadraticCurveTo(g[0]+16,g[1],g[0]-8,g[1]+90),i.stroke(),i.strokeStyle="#8FB4C0",i.lineWidth=3,i.stroke()}),i.restore()}),t.forEach(function(o,l){i.lineCap="round",[["#5d4f36",17],["#CDBB8C",11]].forEach(function(c){for(i.strokeStyle=c[0],i.lineWidth=c[1],i.beginPath(),s=0;s<=50;s++){var h=Es(l,s/50);s?i.lineTo(h[0],h[1]):i.moveTo(h[0],h[1])}i.stroke()})}),i.strokeStyle="rgba(30,40,30,.13)",i.lineWidth=2,s=1;s<10;s++)i.beginPath(),i.moveTo(s*100,0),i.lineTo(s*100,ou),i.stroke();for(s=1;s<5;s++)i.beginPath(),i.moveTo(0,s*100),i.lineTo(au,s*100),i.stroke();return e}function vb(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#B23A30",n.beginPath(),n.arc(0,0,27,0,Dn),n.fill(),n.strokeStyle="#fff",n.lineWidth=4,n.stroke(),n.fillStyle="#E9EEF0",se.yuv(n,-14,-12,28,22,5),n.fill(),n.fillStyle="#22282C",n.fillRect(-10,-6,20,8),n.fillStyle="#E2B23C",n.beginPath(),n.arc(-5,-2,3,0,Dn),n.arc(5,-2,3,0,Dn),n.fill(),n.strokeStyle="#E9EEF0",n.lineWidth=3,n.beginPath(),n.moveTo(0,-12),n.lineTo(0,-20),n.stroke(),n.restore()}function _b(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),[["#fff",17],["#2F6A9E",13],["#fff",8],["#2F6A9E",4]].forEach(function(r){n.fillStyle=r[0],n.beginPath(),n.arc(0,0,r[1],0,Dn),n.fill()}),n.restore()}var Wm=2.7;function Mb(n){if(nn){nn.t+=n;var t=yt("hrC"),e=t.getContext("2d");e.setTransform(1,0,0,1,0,0),e.drawImage(nn.g,0,0),nn.Y.forEach(function(i,r){var s=(nn.t-.4-r*(Wm+.4))/Wm;if(nn.sec===r){e.strokeStyle="#E2B23C",e.lineWidth=7,e.setLineDash([22,16]),e.lineDashOffset=-nn.t*26,e.beginPath();for(var a=0;a<=50;a++){var o=Es(r,a/50);a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])}e.stroke(),e.setLineDash([])}if(i.D.forEach(function(c,h){var d=(h+1)/(i.D.length+.4),f=Math.max(0,Math.min(1,(s-d)*7));if(nn.gec&&(f=1),!!f){var u=Es(r,d);c==="robot"?(vb(e,u[0],u[1],f),nn.ses[r+"_"+h]||(nn.ses[r+"_"+h]=1,nn.gec||Be("tik"))):_b(e,u[0],u[1],f)}}),s>-.1&&s<1.1&&!nn.gec){var l=Es(r,Math.max(0,Math.min(1,s)));e.fillStyle="rgba(255,255,255,.2)",e.beginPath(),e.arc(l[0],l[1],66,0,Dn),e.fill(),se.tankDron(e,l[0],l[1]-46+Math.sin(Re*3)*3,1.15)}}),e.fillStyle="#37442A",se.yuv(e,52,226,62,48,10),e.fill(),e.fillStyle="#8FA06A",se.yuv(e,60,233,46,34,8),e.fill(),e.fillStyle="#2b2f33",e.fillRect(84,246,52,8),e.fillStyle="#5F7142",e.beginPath(),e.arc(83,250,12,0,Dn),e.fill(),e.fillStyle="#3b3124",e.fillRect(912,200,6,66),e.fillStyle="#C7622B",se.cok(e,[918,200,966,216,918,232]),e.fill()}}function El(){var n=yt("hrL");n.innerHTML="";var t=nn.sec>=0?nn.Y[nn.sec]:null;yt("hrS").textContent=t?ws[t.ar].ipucu:"Dron \xF6nden u\xE7tu. Hangi yoldan gidelim?";function e(s,a,o,l,c){var h=document.createElement("button");if(h.className="hk"+(l?" sc":""),o){var d=se.tuval(300,156),f=d.getContext("2d");f.translate(150,78),o(f),h.appendChild(d)}var u=document.createElement("b");return u.textContent=s,h.appendChild(u),a&&(u=document.createElement("small"),u.textContent=a,h.appendChild(u)),h.onclick=function(){$n(),c()},n.appendChild(h),h}t?Object.keys(Fm).forEach(function(s){e(Fm[s],"",Wi["k_"+s],nn.kit===s,function(){nn.kit=s,Be("tik"),El()}).dataset.kit=s}):nn.Y.forEach(function(s,a){var o=MS(s.D);e(ws[s.ar].ad,(a?"Alttaki yol":"\xDCstteki yol")+" \xB7 "+o+" robot dura\u011F\u0131"+(s.zor?" \xB7 daha \xE7ok alt\u0131n":""),null,0,function(){nn.sec=a,nn.gec=1,nn.kit="",Be("tam"),El()}).dataset.yol=a}),yt("hrB").style.display=t?"":"none",yt("hrB").disabled=!nn.kit,yt("hrG").textContent=t?"Yolu de\u011Fi\u015Ftir":"Geri";var i=yt("hrT");i.innerHTML="";var r=$.gv>=6?Object.keys($.pr.ac):[];i.style.display=t&&r.length?"":"none",t&&r.length&&[0].concat(r.map(Number)).forEach(function(s){var a=document.createElement("button");a.textContent=s?Pr[s].ad:"Titan",a.className=$.pr.tp===s?"sc":"",a.onclick=function(){$.pr.tp=s,kr(),Be("tik"),El()},i.appendChild(a)})}yt("hrG").onclick=function(){nn.sec>=0?(nn.sec=-1,El()):(nn=null,ri("menu"))};yt("hrB").onclick=function(){if(!(!nn||!nn.kit)){$n();var n=nn.Y[nn.sec],t={ar:n.ar,zor:n.zor,D:n.D.slice(),kit:nn.kit},e=nn.b;nn=null,xu(e,t)}};Wi.k_zincir=function(n){for(var t=0;t<6;t++)n.strokeStyle=t%2?"#C7622B":"#7d868d",n.lineWidth=9,n.beginPath(),n.ellipse(-88+t*35,Math.sin(t*1.1)*12,24,14,t%2?.5:-.35,0,Dn),n.stroke()};Wi.k_filtre=function(n){n.fillStyle="#C79A35",se.yuv(n,-42,-46,84,104,12),n.fill(),n.fillStyle="#3B4147";for(var t=0;t<5;t++)n.fillRect(-42,-32+t*19,84,8);n.fillStyle="#70787F",se.yuv(n,-52,-62,104,20,8),n.fill()};Wi.k_snorkel=function(n){n.strokeStyle="#B8612E",n.lineWidth=24,n.lineCap="butt",n.beginPath(),n.moveTo(28,68),n.lineTo(28,-20),n.arc(0,-20,28,0,Math.PI,!0),n.lineTo(-28,-2),n.stroke(),n.fillStyle="#3B4147",n.fillRect(13,6,30,9),n.fillRect(13,38,30,9),n.strokeStyle="#5B8797",n.lineWidth=7,n.beginPath();for(var t=-120;t<=120;t+=6)t>-120?n.lineTo(t,60+Math.sin(t*.12)*6):n.moveTo(t,60);n.stroke()};function ri(n){var t=cn;cn=n,["menu","garaj","sonuc","ayarlar","deneme","harita","album"].forEach(function(i){yt(i).classList.toggle("acik",i===n)});var e=n==="oyun";vu(),yt("hud").style.display=e?"flex":"none",yt("tus").style.display=e?"flex":"none",e||(so(),Eu.forEach(function(i){i.om=0,i.e.style.opacity=0}),$s=!1,yt("mesaj").style.opacity=0),ng.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&(et.geriDon(),E&&et.tank&&n!=="deneme"&&yu()),n==="menu"&&(Qd(),Tn.ac=!1),n==="garaj"&&(Ru(),yt("garaj").scrollTop=0,jd(1),Tn.ac=!1),n==="ayarlar"&&Cu(),e&&(yt("bRk").style.display=$.sl.rk?"inline-block":"none",yt("bHv").style.display=$.sl.hv?"inline-block":"none",yt("bBm").style.display=$.dn.bd?"inline-block":"none",Dl()),Pu(),Ul()}function Qd(){xn=Math.max(1,Math.min($.bol,xn));var n=Qm();yt("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-$.th)+" tahta sonra "+n.sonra[1]:""),yt("mPara").textContent=Ts();var t=$.yl[xn]||0;yt("mBol").innerHTML=(ii.bossMu(xn)?"Boss "+xn:bu(xn)?"G\xF6zc\xFC "+xn:"B\xF6l\xFCm "+xn)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",yt("bg").disabled=xn<=1,yt("bi").disabled=xn>=$.bol,yt("garaja").className=pg()?"al":""}function Dl(){if(E){yt("hPara").textContent=Ts(),yt("hBol").textContent="B\xF6l\xFCm "+E.b;var n=E.D.map(function(i,r){return'<i class="'+(r===E.D.length-1?i==="boss"?"son boss ":"son ":"")+(r<E.di||r===E.di&&E.hal==="bitti"?"ok":r===E.di?"su":"")+'"></i>'}).join(" ");yt("durak")._h!==n&&(yt("durak")._h=n,yt("durak").innerHTML=n),yt("bRk").lastChild.style.height=to/9*100+"%",yt("bHv").lastChild.style.height=eo/12*100+"%",yt("bBm").lastChild.style.height=(ce.bmT||0)/(ce.bmM||11)*100+"%";var t=E.tip==="robot"&&E.ras>0&&E.hal==="vur"||E.kal<Ja(),e=t?E.kal+"/"+Ja()+(E.tamir>0?"t":""):"";Dl.k!==e&&(Dl.k=e,yt("kalkan").style.display=t?"flex":"none",yt("kalkan").innerHTML=E.tamir>0?"\u{1F527} Tamir":Array.from({length:Ja()},function(i,r){return r+1}).map(function(i){return'<i class="'+(i<=E.kal?"d":"")+'"></i>'}).join("")),vu()}}function vu(){var n=E&&E.boss,t=!!(n&&E.hal==="vur"&&cn==="oyun"&&!n.dus);if(vu.a!==t&&(vu.a=t,yt("boss").style.display=t?"block":"none",yt("mesaj").classList.toggle("alt",t),t&&(yt("boss").firstChild.textContent=n.ad)),t){var e=E.T.reduce(function(i,r){return i+Math.max(0,r.hp)},0);yt("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var yg=0;function vn(n,t){yt("mesaj").firstChild.textContent=n,yt("mesaj").style.opacity=1,yg=t?t/1e3:1e9}function Cu(){yt("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][an.ses],yt("aMuz").textContent="M\xFCzik: "+(an.muzik?"A\xE7\u0131k":"Kapal\u0131"),yt("aKum").textContent="Kumanda: "+(an.kum==="joy"?"Joystick":"Tu\u015Flar"),yt("kNot").textContent="",yt("kod").value=""}yt("basla").onclick=function(){$n(),$d(xn)};yt("garaja").onclick=function(){$n(),Fl="menu",ri("garaj")};yt("ayara").onclick=function(){ri("ayarlar")};yt("bg").onclick=function(){xn--,Qd()};yt("bi").onclick=function(){xn++,Qd()};var Fl="menu";yt("gGeri").onclick=function(){Fl==="mola"?_u():(Au(),E=null,ri("menu"))};yt("gOyna").onclick=function(){$n(),Fl==="mola"?_u():$d(xn)};yt("sDevam").onclick=function(){$n(),$d(xn)};yt("sGaraj").onclick=function(){Fl="menu",ri("garaj")};yt("sMenu").onclick=function(){Au(),E=null,ri("menu")};function _u(){var n=Il;Qs(),ri("oyun"),n!==Il&&E.hal==="vur"&&Tg(),Ul(),Ke&&(Tn.ac=!0),E.gorev&&vn(E.gorev.tur==="renk"?"Yaln\u0131z "+Xd[E.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return cn==="oyun"},dur:function(){kr(),Tn.ac=!1,ri("mola")},devam:function(){$n(),_u()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return an.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){$n(),Eg(),_u()}},{ad:"Garaja git",yap:function(){$n(),Fl="mola",ri("garaj")}}]};yt("aSes").onclick=function(){an.ses=(an.ses+1)%3,Ll(),$n(),zd(),Cu(),Be("tam")};yt("aMuz").onclick=function(){an.muzik=!an.muzik,Ll(),zd(),Cu()};yt("aKum").onclick=function(){Eg(),Cu()};yt("aGeri").onclick=function(){ri("menu")};yt("kGoster").onclick=function(){yt("kod").value="TK1-"+btoa(JSON.stringify($)),yt("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";yt("kNot").textContent=n;try{navigator.clipboard.writeText(yt("kod").value).then(function(){yt("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};yt("kYukle").onclick=function(){try{var n=yt("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;$=es($,t),kr(),xn=$.bol,yt("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{yt("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",eb],["bHv",nb],["bBm",XS]].forEach(function(n){yt(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),$n(),n[1]()})});(function(){var n=yt("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),Wi.rk(n),n=yt("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),Wi.hv(n),n=yt("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),Wi.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){cb(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Ss={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},ts={};function ja(){Object.keys(Ss).forEach(function(n){wi[Ss[n]]=Iu[Ss[n]]?1:0}),Object.keys(ts).forEach(function(n){ts[n]&&(wi[Ss[ts[n]]]=1)}),Object.keys(Ss).forEach(function(n){yt(n).classList.toggle("bas",!!wi[Ss[n]])})}function so(){ts={},Iu={},Mg(),je.p=null,je.x=je.y=0,ja()}var Iu={},ro=yt("joyB"),Rr={x:0,y:0};function Mu(){return ro.offsetWidth/2||60}function vg(){if(Fi.p===null){var n=Mu(),t=yt("tus").querySelector(".silah").getBoundingClientRect();Rr.x=n+26,Rr.y=(t.height>20?t.top:An-24)-n-18,_g(0,0)}}function _g(n,t){ro.style.transform="translate("+Rr.x.toFixed(1)+"px,"+Rr.y.toFixed(1)+"px)",ro.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function Mg(){Fi.p=null,Fi.x=Fi.y=0,ro.classList.remove("on"),vg()}function Xm(n){var t=Mu(),e=n.clientX-Rr.x,i=n.clientY-Rr.y,r=Math.hypot(e,i);r>t&&(Rr.x+=e*(1-t/r),Rr.y+=i*(1-t/r),e*=t/r,i*=t/r);var s=e/t,a=-i/t,o=Math.abs(s),l=Math.abs(a),c=function(h){return h=Math.abs(h)<.2?0:(Math.abs(h)-.2)/.6*Math.sign(h),Vd(h)};o<l*.42?s=0:l<o*.42&&(a=0),Fi.x=c(s),Fi.y=c(a),_g(e,i)}function Sg(n){je.p=n.pointerId,je.ex=n.clientX,je.ey=n.clientY,je.et=n.timeStamp}function bg(n){var t=n.clientX-je.ex,e=n.clientY-je.ey,i=Math.max(4,n.timeStamp-je.et),r=Math.hypot(t,e)/i*1e3,s=(.0015+.0031*Math.max(0,Math.min(1,(r-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(wn,An)));je.x+=t*s,je.y-=e*s,je.ex=n.clientX,je.ey=n.clientY,je.et=n.timeStamp,an.ogr<400&&(an.ogr+=Math.abs(t)+Math.abs(e))>=400&&(Ll(),Pu())}(function(){var n=yt("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),$n();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<wn*.5){if(Fi.p!==null)return;Fi.p=t.pointerId,Rr.x=Math.max(Mu()*.6,t.clientX),Rr.y=Math.min(An-Mu()*.6,t.clientY),ro.classList.add("on"),Xm(t)}else je.p===null&&Sg(t)}),n.addEventListener("pointermove",function(t){t.pointerId===Fi.p?Xm(t):t.pointerId===je.p&&bg(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===Fi.p?Mg():e.pointerId===je.p&&(je.p=null)})})})();function Pu(){var n=an.kum==="joy",t=cn==="oyun";yt("tus").classList.toggle("joy",n),yt("alan").style.display=ro.style.display=n&&t?"block":"none",yt("nisI").style.display=n&&t&&an.ogr<400?"block":"none",n&&t&&(vg(),yt("nisI").style.setProperty("--n",yt("bAtes").offsetHeight+34+"px"))}function Eg(){an.kum=an.kum==="joy"?"tus":"joy",Ll(),so(),Pu(),Ul()}Object.keys(Ss).forEach(function(n){var t=yt(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),$n();try{t.setPointerCapture(e.pointerId)}catch{}ts[e.pointerId]=n,n==="bAtes"&&($s=!0,an.kum==="joy"&&je.p===null&&Sg(e)),ja()}),t.addEventListener("pointermove",function(e){if(e.pointerId in ts){if(an.kum==="joy"){e.pointerId===je.p&&bg(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),r=i&&i.closest?i.closest("button"):null;r=r&&Ss[r.id]?r.id:null,r!==ts[e.pointerId]&&(ts[e.pointerId]=r,ja())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete ts[i.pointerId],i.pointerId===je.p&&(je.p=null),ja()})})});var Su={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){cn!=="oyun"||!Su[n.key]||(n.preventDefault(),!n.repeat&&($n(),Iu[Su[n.key]]=1,n.key===" "&&($s=!0),ja()))});addEventListener("keyup",function(n){Su[n.key]&&(delete Iu[Su[n.key]],ja())});addEventListener("blur",so);document.addEventListener("touchmove",function(n){cn==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(kr(),Ke&&Ke.suspend()):Ke&&cn!=="mola"&&Ke.resume()});addEventListener("pagehide",kr);function Tg(){var n=E.hal;fg(),et.temizle(),E.at=[],E.iz=null,E.duvar=[],E.donen=null,E.sn.forEach(function(t){t.m=et.sandikKoy(t.x,t.z,t.s)}),n==="vur"&&lg()}addEventListener("resize",function(){ig(),so(),Pu(),Ul(),E&&E.hal==="vur"&&Tg()});window.CIKIS_GIZLE=function(){return cn==="oyun"||cn==="garaj"||cn==="deneme"||cn==="harita"||cn==="album"};var Ym=0;function Ag(n){if(requestAnimationFrame(Ag),!window.__DUR){var t=Math.min(.05,(n-Ym)/1e3||0);Ym=n,tp(t)}}function tp(n){if(cn==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&cn==="oyun";e++)ab(n/t);Dl(),cn==="oyun"&&Dd(),(yg-=n)<0&&(yt("mesaj").style.opacity=0),JS(n),yu(),et.olc(n),mS()}else if(cn==="garaj"){if(Re+=n,bs.length){var i=bs.shift();et.resim(i[0],i[1])}jd()}else cn==="harita"?(Re+=n,Mb(n)):cn==="album"?bs.length&&(i=bs.shift(),et.resim(i[0],i[1]),bs.length||et.geriDon()):cn==="deneme"?et.deneme.adim(n)?gg():window.__CIZME||et.deneme.ciz():cn==="menu"&&(Re+=n,yu())}window.TANK={tik:tp,durum:function(){return{ekran:cn,oy:E,K:$,VW:wn,VH:An,yol:$e,yan:yn,z:Re,hiz:fi,egim:Sl,yon:Ms,kalk:Ar,tus:wi,joy:Fi,kum:an.kum,rz:E?E.rz*Hd:0}},yer:function(n){return et.ekran(n.x,n.y,n.z)},istenen:Ir,duvarda:Kd,TOP:Cr,YC:Bd,yonu:function(){var n=Tu();return{x:di.x,y:di.y,z:di.z,dx:n.x,dy:n.y,dz:n.z}},basla:xu,gorevMi:bu,yollar:kd,gorev:function(n,t,e){var i=kd(n)[t];xu(n,{ar:i.ar,zor:i.zor,D:i.D,kit:e})},alan:wr,birles:es,para:Ts,S:et,yukle:function(n){$=es(Tl(),n),Qs()}};xn=$.bol;ig();ri("menu");Qs();Od($a(xn),xn,60);et.hazirla(function(){tp(0),yt("hazir").remove(),requestAnimationFrame(Ag)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
