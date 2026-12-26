(()=>{var jd=0,zu=1,Qd=2;var _r=1,tp=2,ma=3,Zs=0,Cn=1,yi=2,vr=0,ga=1,Bu=2,Gu=3,Hu=4,ep=5;var Mr=100,np=101,ip=102,sp=103,rp=104,ap=200,op=201,lp=202,cp=203,Vu=204,Wu=205,hp=206,up=207,fp=208,dp=209,pp=210,mp=211,gp=212,xp=213,yp=214,Wl=0,Xl=1,Yl=2,Jr=3,ql=4,Zl=5,Kl=6,Jl=7,Tc=0,_p=1,vp=2,is=0,Xu=1,Yu=2,qu=3,Ao=4,Zu=5,Ku=6,Ju=7;var $u=300,Sr=301,xa=302,Ac=303,wc=304,$r=1e3,ji=1001,$l=1002,zn=1003,Mp=1004;var wo=1005;var ti=1006,Rc=1007;var As=1008;var ai=1009,ju=1010,Qu=1011,ya=1012,Cc=1013,zi=1014,Ai=1015,Bi=1016,Ic=1017,Pc=1018,br=1020,tf=35902,ef=35899,nf=1021,sf=1022,Gi=1023,Ms=1026,ws=1027,Lc=1028,Dc=1029,Ks=1030,Nc=1031;var kc=1033,Ro=33776,Co=33777,Io=33778,Po=33779,Uc=35840,Fc=35841,Oc=35842,zc=35843,Bc=36196,Gc=37492,Hc=37496,Vc=37488,Wc=37489,Lo=37490,Xc=37491,Yc=37808,qc=37809,Zc=37810,Kc=37811,Jc=37812,$c=37813,jc=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,sh=37820,rh=37821,ah=36492,oh=36494,lh=36495,ch=36283,hh=36284,Do=36285,uh=36286;var qa=2300,jl=2301,Hl=2302,Tu=2303,Au=2400,wu=2401,Ru=2402;var Sp=3200;var No=0,bp=1,Rs="",Hn="srgb",Za="srgb-linear",Ka="linear",je="srgb";var Vl=7680;var Ep=519,Tp=512,Ap=513,wp=514,rf=515,Rp=516,Cp=517,af=518,of=519,lf=35044;var cf="300 es",Ei=2e3,jr=2001;function P0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function L0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ip(){let n=Ja("canvas");return n.style.display="block",n}var pd={},Qr=null;function $a(...n){let t="THREE."+n.shift();Qr?Qr("log",t,...n):console.log(t,...n)}function Pp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Me(...n){n=Pp(n);let t="THREE."+n.shift();if(Qr)Qr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ve(...n){n=Pp(n);let t="THREE."+n.shift();if(Qr)Qr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Wa(...n){let t=n.join(" ");t in pd||(pd[t]=!0,Me(...n))}function Lp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Dp={[Wl]:Wl,[Yl]:Kl,[ql]:ql,[Jr]:Zl,[Xl]:Xl,[Kl]:Yl,[Jl]:Jl,[Zl]:Jr},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qh=Math.PI/180,Ql=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function He(n,t,e){return Math.max(t,Math.min(e,n))}function D0(n,t){return(n%t+t)%t}function tu(n,t,e){return(1-e)*n+e*t}function Np(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(n,t){if(t.constructor===Float32Array)return n;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Up(n,t){if(t.constructor===Float32Array)return n;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var mf=class mf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=He(this.x,t.x,e.x),this.y=He(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=He(this.x,t,e),this.y=He(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mf.prototype.isVector2=!0;var St=mf,Ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==u||h!==p){let g=l*f+c*u+h*p+d*x;g<0&&(f=-f,u=-u,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gf=class gf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=He(this.x,t.x,e.x),this.y=He(this.y,t.y,e.y),this.z=He(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=He(this.x,t,e),this.y=He(this.y,t,e),this.z=He(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gf.prototype.isVector3=!0;var z=gf,eu=new z,md=new Ti,xf=class xf{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],T=s[4],S=s[7],C=s[2],M=s[5],y=s[8];return r[0]=a*x+o*v+l*C,r[3]=a*g+o*T+l*M,r[6]=a*m+o*S+l*y,r[1]=c*x+h*v+d*C,r[4]=c*g+h*T+d*M,r[7]=c*m+h*S+d*y,r[2]=f*x+u*v+p*C,r[5]=f*g+u*T+p*M,r[8]=f*m+u*S+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=e*d+i*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(t,e)),this}rotate(t){return Wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return Wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xf.prototype.isMatrix3=!0;var Ae=xf,nu=new Ae,gd=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let n={enabled:!0,workingColorSpace:Za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Za]:{primaries:t,whitePoint:i,transfer:Ka,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:i,transfer:je,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}var We=N0();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pr,tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Pr===void 0&&(Pr=Ja("canvas")),Pr.width=t.width,Pr.height=t.height;let s=Pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Pr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ja("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},k0=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(iu(s[a].image)):r.push(iu(s[a]))}else r=iu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function iu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var U0=0,su=new z,ei=class n extends Qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,s=ji,r=ti,a=As,o=Gi,l=ai,c=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Js(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case $l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case $l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=$u;ei.DEFAULT_ANISOTROPY=1;var yf=class yf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(u+1)/2,C=(m+1)/2,M=(h+f)/4,y=(d+x)/4,R=(p+g)/4;return T>S&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=y/i):S>C?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=R/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=y/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=He(this.x,t.x,e.x),this.y=He(this.y,t.y,e.y),this.z=He(this.z,t.z,e.z),this.w=He(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=He(this.x,t,e),this.y=He(this.y,t,e),this.z=He(this.z,t,e),this.w=He(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yf.prototype.isVector4=!0;var dn=yf,ec=class extends Qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new dn(0,0,t,e),this.scissorTest=!1,this.viewport=new dn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends ec{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ja=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nc=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ec=class Ec{constructor(t,e,i,s,r,a,o,l,c,h,d,f,u,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,u,p,x,g)}set(t,e,i,s,r,a,o,l,c,h,d,f,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),a=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(F0,t,O0)}lookAt(t,e,i){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Us.crossVectors(i,di),Us.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Us.crossVectors(i,di)),Us.normalize(),pl.crossVectors(di,Us),s[0]=Us.x,s[4]=pl.x,s[8]=di.x,s[1]=Us.y,s[5]=pl.y,s[9]=di.y,s[2]=Us.z,s[6]=pl.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],T=i[7],S=i[11],C=i[15],M=s[0],y=s[4],R=s[8],F=s[12],L=s[1],O=s[5],V=s[9],K=s[13],k=s[2],Z=s[6],it=s[10],$=s[14],gt=s[3],et=s[7],lt=s[11],ot=s[15];return r[0]=a*M+o*L+l*k+c*gt,r[4]=a*y+o*O+l*Z+c*et,r[8]=a*R+o*V+l*it+c*lt,r[12]=a*F+o*K+l*$+c*ot,r[1]=h*M+d*L+f*k+u*gt,r[5]=h*y+d*O+f*Z+u*et,r[9]=h*R+d*V+f*it+u*lt,r[13]=h*F+d*K+f*$+u*ot,r[2]=p*M+x*L+g*k+m*gt,r[6]=p*y+x*O+g*Z+m*et,r[10]=p*R+x*V+g*it+m*lt,r[14]=p*F+x*K+g*$+m*ot,r[3]=v*M+T*L+S*k+C*gt,r[7]=v*y+T*O+S*Z+C*et,r[11]=v*R+T*V+S*it+C*lt,r[15]=v*F+T*K+S*$+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*u-c*f,T=o*u-c*d,S=o*f-l*d,C=a*u-c*h,M=a*f-l*h,y=a*d-o*h;return e*(x*v-g*T+m*S)-i*(p*v-g*C+m*M)+s*(p*T-x*C+m*y)-r*(p*S-x*M+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,T=e*l-s*a,S=e*c-r*a,C=i*l-s*o,M=i*c-r*o,y=s*c-r*l,R=h*x-d*p,F=h*g-f*p,L=h*m-u*p,O=d*g-f*x,V=d*m-u*x,K=f*m-u*g,k=v*K-T*V+S*O+C*L-M*F+y*R;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/k;return t[0]=(o*K-l*V+c*O)*Z,t[1]=(s*V-i*K-r*O)*Z,t[2]=(x*y-g*M+m*C)*Z,t[3]=(f*M-d*y-u*C)*Z,t[4]=(l*L-a*K-c*F)*Z,t[5]=(e*K-s*L+r*F)*Z,t[6]=(g*S-p*y-m*T)*Z,t[7]=(h*y-f*S+u*T)*Z,t[8]=(a*V-o*L+c*R)*Z,t[9]=(i*L-e*V-r*R)*Z,t[10]=(p*M-x*S+m*v)*Z,t[11]=(d*S-h*M-u*v)*Z,t[12]=(o*F-a*O-l*R)*Z,t[13]=(e*O-i*F+s*R)*Z,t[14]=(x*T-p*C-g*v)*Z,t[15]=(h*C-d*T+f*v)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,x=a*h,g=a*d,m=o*d,v=l*c,T=l*h,S=l*d,C=i.x,M=i.y,y=i.z;return s[0]=(1-(x+m))*C,s[1]=(u+S)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(u-S)*M,s[5]=(1-(f+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+T)*y,s[9]=(g-v)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,h=1/o,d=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,e.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ei,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ei)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===jr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ei,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ei)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===jr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ec.prototype.isMatrix4=!0;var Ze=Ec,Lr=new z,Di=new Ze,F0=new z(0,0,0),O0=new z(1,1,1),Us=new z,pl=new z,di=new z,yd=new Ze,_d=new Ti,ts=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},z0=0,vd=new z,Dr=new Ti,ds=new Ze,ml=new z,Na=new z,B0=new z,G0=new Ti,Md=new z(1,0,0),Sd=new z(0,1,0),bd=new z(0,0,1),Ed={type:"added"},H0={type:"removed"},Nr={type:"childadded",child:null},ru={type:"childremoved",child:null},xn=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new ts,i=new Ti,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Ae}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ml.copy(t):ml.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Na,ml,this.up):ds.lookAt(ml,Na,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ds),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(H0),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,G0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new z(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},gl={h:0,s:0,l:0};function au(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=i,We.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=We.workingColorSpace){if(t=D0(t,1),e=He(e,0,1),i=He(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=au(a,r,t+1/3),this.g=au(a,r,t),this.b=au(a,r,t-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let i=Fp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return We.workingToColorSpace(Zn.copy(this),t),Math.round(He(Zn.r*255,0,255))*65536+Math.round(He(Zn.g*255,0,255))*256+Math.round(He(Zn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.workingToColorSpace(Zn.copy(this),e);let i=Zn.r,s=Zn.g,r=Zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=We.workingColorSpace){return We.workingToColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=Hn){We.workingToColorSpace(Zn.copy(this),t);let e=Zn.r,i=Zn.g,s=Zn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fs),this.setHSL(Fs.h+t,Fs.s+e,Fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fs),t.getHSL(gl);let i=tu(Fs.h,gl.h,e),s=tu(Fs.s,gl.s,e),r=tu(Fs.l,gl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new re;re.NAMES=Fp;var ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gs=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new z,ps=new z,ou=new z,ms=new z,kr=new z,Ur=new z,Td=new z,lu=new z,cu=new z,hu=new z,uu=new dn,fu=new dn,du=new dn,ys=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),ps.subVectors(i,e),ou.subVectors(t,e);let a=Ni.dot(Ni),o=Ni.dot(ps),l=Ni.dot(ou),c=ps.dot(ps),h=ps.dot(ou),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(a,ms.y),l.addScaledVector(o,ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return uu.setScalar(0),fu.setScalar(0),du.setScalar(0),uu.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,i),du.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uu,r.x),a.addScaledVector(fu,r.y),a.addScaledVector(du,r.z),a}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),ps.subVectors(t,e),Ni.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Ni.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;kr.subVectors(s,i),Ur.subVectors(r,i),lu.subVectors(t,i);let l=kr.dot(lu),c=Ur.dot(lu);if(l<=0&&c<=0)return e.copy(i);cu.subVectors(t,s);let h=kr.dot(cu),d=Ur.dot(cu);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(kr,a);hu.subVectors(t,r);let u=kr.dot(hu),p=Ur.dot(hu);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Ur,o);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return Td.subVectors(r,s),o=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(Td,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(kr,a).addScaledVector(Ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ki):ki.fromBufferAttribute(r,a),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xl.copy(i.boundingBox)),xl.applyMatrix4(t.matrixWorld),this.union(xl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ka),yl.subVectors(this.max,ka),Fr.subVectors(t.a,ka),Or.subVectors(t.b,ka),zr.subVectors(t.c,ka),Os.subVectors(Or,Fr),zs.subVectors(zr,Or),hr.subVectors(Fr,zr);let e=[0,-Os.z,Os.y,0,-zs.z,zs.y,0,-hr.z,hr.y,Os.z,0,-Os.x,zs.z,0,-zs.x,hr.z,0,-hr.x,-Os.y,Os.x,0,-zs.y,zs.x,0,-hr.y,hr.x,0];return!pu(e,Fr,Or,zr,yl)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Fr,Or,zr,yl))?!1:(_l.crossVectors(Os,zs),e=[_l.x,_l.y,_l.z],pu(e,Fr,Or,zr,yl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new z,new z,new z,new z,new z,new z,new z,new z],ki=new z,xl=new ri,Fr=new z,Or=new z,zr=new z,Os=new z,zs=new z,hr=new z,ka=new z,yl=new z,_l=new z,ur=new z;function pu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ur.fromArray(n,r);let o=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bn=new z,vl=new St,W0=0,En=class extends Qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vl.fromBufferAttribute(this,e),vl.applyMatrix3(t),this.setXY(e,vl.x,vl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Up(t,this.array)}};var Qa=class extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var to=class extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ce=class extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}},X0=new ri,Ua=new z,mu=new z,Ss=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ua.subVectors(t,this.center);let e=Ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ua,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ua.copy(t.center).add(mu)),this.expandByPoint(Ua.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Y0=0,bi=new Ze,gu=new xn,Br=new z,pi=new ri,Fa=new ri,Fn=new z,on=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P0(t)?to:Qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return gu.lookAt(t),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fa.setFromBufferAttribute(o),this.morphTargetsRelative?(Fn.addVectors(pi.min,Fa.min),pi.expandByPoint(Fn),Fn.addVectors(pi.max,Fa.max),pi.expandByPoint(Fn)):(pi.expandByPoint(Fa.min),pi.expandByPoint(Fa.max))}pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Fn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fn.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(t,c),Fn.add(Br)),s=Math.max(s,i.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new z,l[F]=new z;let h=new z,d=new z,f=new z,u=new St,p=new St,x=new St,g=new z,m=new z;function v(F,L,O){c[F]=c[L]=c[O]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,O),u.fromBufferAttribute(r,F),p.fromBufferAttribute(r,L),x.fromBufferAttribute(r,O),d.sub(h),f.sub(h),p.sub(u),x.sub(u);let V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(V),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(V),o[F].add(g),o[L].add(g),o[O].add(g),l[F].add(m),l[L].add(m),l[O].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,L=T.length;F<L;++F){let O=T[F],V=O.start,K=O.count;for(let k=V,Z=V+K;k<Z;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new z,C=new z,M=new z,y=new z;function R(F){M.fromBufferAttribute(s,F),y.copy(M);let L=o[F];S.copy(L),S.sub(M.multiplyScalar(M.dot(L))).normalize(),C.crossVectors(y,L);let V=C.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,V)}for(let F=0,L=i.count;F<L;++F)c[F]&&R(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new En(f,h,d)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},eo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lf,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ad(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ad(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ad(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Qn=new z,sa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?fh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Up(t,this.data.array)}},xu=new z,q0=new z,Z0=new Ae,Ui=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xu.subVectors(i,e).cross(q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Z0.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},K0=0,Fi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=ga,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Wu,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ui().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ra=class extends Fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gr,Oa=new z,Hr=new z,Vr=new z,Wr=new St,za=new St,Op=new Ze,Ml=new z,Ba=new z,Sl=new z,wd=new St,yu=new St,Rd=new St,no=class extends xn{constructor(t=new ra){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new on;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new eo(e,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new sa(i,3,0,!1)),Gr.setAttribute("uv",new sa(i,2,3,!1))}this.geometry=Gr,this.material=t,this.center=new St(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),Op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;bl(Ml.set(-.5,-.5,0),Vr,a,Hr,s,r),bl(Ba.set(.5,-.5,0),Vr,a,Hr,s,r),bl(Sl.set(.5,.5,0),Vr,a,Hr,s,r),wd.set(0,0),yu.set(1,0),Rd.set(1,1);let o=t.ray.intersectTriangle(Ml,Ba,Sl,!1,Oa);if(o===null&&(bl(Ba.set(-.5,.5,0),Vr,a,Hr,s,r),yu.set(0,1),o=t.ray.intersectTriangle(Ml,Sl,Ba,!1,Oa),o===null))return;let l=t.ray.origin.distanceTo(Oa);l<t.near||l>t.far||e.push({distance:l,point:Oa.clone(),uv:ys.getInterpolation(Oa,Ml,Ba,Sl,wd,yu,Rd,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function bl(n,t,e,i,s,r){Wr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(za.x=r*Wr.x-s*Wr.y,za.y=s*Wr.x+r*Wr.y):za.copy(Wr),n.copy(t),n.x+=za.x,n.y+=za.y,n.applyMatrix4(Op)}var xs=new z,_u=new z,El=new z,Tl=new z,aa=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_u.copy(t).add(e).multiplyScalar(.5),El.copy(e).sub(t).normalize(),Tl.copy(this.origin).sub(_u);let r=t.distanceTo(e)*.5,a=-this.direction.dot(El),o=Tl.dot(this.direction),l=-Tl.dot(El),c=Tl.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_u).addScaledVector(El,f),u}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,T=i.z-a.z,S=Math.abs(l),C=Math.abs(c),M=Math.abs(h),y,R,F,L,O,V,K,k,Z,it,$,gt;if(S>=C&&S>=M?(F=l,V=d,Z=p,gt=m,l>=0?(y=c,R=h,L=f,O=u,K=x,k=g,it=v,$=T):(y=h,R=c,L=u,O=f,K=g,k=x,it=T,$=v)):C>=M?(F=c,V=f,Z=x,gt=v,c>=0?(y=h,R=l,L=u,O=d,K=g,k=p,it=T,$=m):(y=l,R=h,L=d,O=u,K=p,k=g,it=m,$=T)):(F=h,V=u,Z=g,gt=T,h>=0?(y=l,R=c,L=d,O=f,K=p,k=x,it=m,$=v):(y=c,R=l,L=f,O=d,K=x,k=p,it=v,$=m)),F===0)return null;let et=y/F,lt=R/F,ot=1/F,Wt=L-et*V,Ht=O-lt*V,X=K-et*Z,bt=k-lt*Z,Lt=it-et*gt,ee=$-lt*gt,Ot=Lt*bt-ee*X,xt=Wt*ee-Ht*Lt,Oe=X*Ht-bt*Wt;if(s){if(Ot<0||xt<0||Oe<0)return null}else if((Ot<0||xt<0||Oe<0)&&(Ot>0||xt>0||Oe>0))return null;let ae=Ot+xt+Oe;if(ae===0)return null;let be=ot*(Ot*V+xt*Z+Oe*gt);return(ae>0?be<0:be>0)?null:this.at(be/ae,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cd=new Ze,fr=new aa,Al=new Ss,Id=new z,wl=new z,Rl=new z,Cl=new z,vu=new z,Il=new z,Pd=new z,Pl=new z,ye=class extends xn{constructor(t=new on,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(vu.fromBufferAttribute(d,t),a?Il.addScaledVector(vu,h):Il.addScaledVector(vu.sub(e),h))}e.add(Il)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(Al.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Al,Id)===null||fr.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(Cd.copy(r).invert(),fr.copy(t.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),T=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,C=T;S<C;S+=3){let M=o.getX(S),y=o.getX(S+1),R=o.getX(S+2);s=Ll(this,m,t,i,c,h,d,M,y,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),T=o.getX(g+1),S=o.getX(g+2);s=Ll(this,a,t,i,c,h,d,v,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),T=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,C=T;S<C;S+=3){let M=S,y=S+1,R=S+2;s=Ll(this,m,t,i,c,h,d,M,y,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=g,T=g+1,S=g+2;s=Ll(this,a,t,i,c,h,d,v,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function J0(n,t,e,i,s,r,a,o){let l;if(t.side===Cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Zs,o),l===null)return null;Pl.copy(o),Pl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:n}}function Ll(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,wl),n.getVertexPosition(l,Rl),n.getVertexPosition(c,Cl);let h=J0(n,t,e,i,wl,Rl,Cl,Pd);if(h){let d=new z;ys.getBarycoord(Pd,wl,Rl,Cl,d),s&&(h.uv=ys.getInterpolatedAttribute(s,o,l,c,d,new St)),r&&(h.uv1=ys.getInterpolatedAttribute(r,o,l,c,d,new St)),a&&(h.normal=ys.getInterpolatedAttribute(a,o,l,c,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};ys.getNormal(wl,Rl,Cl,f.normal),h.face=f,h.barycoord=d}return h}var io=class extends ei{constructor(t=null,e=1,i=1,s,r,a,o,l,c=zn,h=zn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oa=class extends En{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new Ze,Ld=new Ze,Dl=[],Dd=new ri,$0=new Ze,Ga=new ye,Ha=new Ss,Oi=class extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),Dd.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),Ha.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),t.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),Ld.multiplyMatrices(i,Xr),Ga.matrixWorld=Ld,Ga.raycast(t,Dl);for(let a=0,o=Dl.length;a<o;a++){let l=Dl[a];l.instanceId=r,l.object=this,e.push(l)}Dl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(s*this.count),s,this.count,Lc,Ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new Ss,j0=new St(.5,.5),Nl=new z,Hs=class{constructor(t=new Ui,e=new Ui,i=new Ui,s=new Ui,r=new Ui,a=new Ui){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],T=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-a,u-h,m-p,C-v).normalize(),s[1].setComponents(c+a,u+h,m+p,C+v).normalize(),s[2].setComponents(c+o,u+d,m+x,C+T).normalize(),s[3].setComponents(c-o,u-d,m-x,C-T).normalize(),i)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,u-f,m-g,C-S).normalize();else if(s[4].setComponents(c-l,u-f,m-g,C-S).normalize(),e===Ei)s[5].setComponents(c+l,u+f,m+g,C+S).normalize();else if(e===jr)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=j0.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Nl.x=s.normal.x>0?t.max.x:t.min.x,Nl.y=s.normal.y>0?t.max.y:t.min.y,Nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new Ze,ic=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hs),i[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var la=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kd=new Ze,Cu=new aa,kl=new Ss,Ul=new z,so=class extends xn{constructor(t=new on,e=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,t.ray.intersectsSphere(kl)===!1)return;kd.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,x=u;p<x;p++){let g=c.getX(p);Ul.fromBufferAttribute(d,g),Ud(Ul,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,x=u;p<x;p++)Ul.fromBufferAttribute(d,p),Ud(Ul,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ud(n,t,e,i,s,r,a){let o=Cu.distanceSqToPoint(n);if(o<e){let l=new z;Cu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ro=class extends ei{constructor(t=[],e=Sr,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pr=class extends ei{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bs=class extends ei{constructor(t,e,i=zi,s,r,a,o=zn,l=zn,c,h=Ms,d=1){if(h!==Ms&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ao=class extends bs{constructor(t,e=zi,i=Sr,s,r,a=zn,o=zn,l,c=Ms){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oo=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class n extends on{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function p(x,g,m,v,T,S,C,M,y,R,F){let L=S/y,O=C/R,V=S/2,K=C/2,k=M/2,Z=y+1,it=R+1,$=0,gt=0,et=new z;for(let lt=0;lt<it;lt++){let ot=lt*O-K;for(let Wt=0;Wt<Z;Wt++){let Ht=Wt*L-V;et[x]=Ht*v,et[g]=ot*T,et[m]=k,c.push(et.x,et.y,et.z),et[x]=0,et[g]=0,et[m]=M>0?1:-1,h.push(et.x,et.y,et.z),d.push(Wt/y),d.push(1-lt/R),$+=1}}for(let lt=0;lt<R;lt++)for(let ot=0;ot<y;ot++){let Wt=f+ot+Z*lt,Ht=f+ot+Z*(lt+1),X=f+(ot+1)+Z*(lt+1),bt=f+(ot+1)+Z*lt;l.push(Wt,Ht,bt),l.push(Ht,X,bt),gt+=6}o.addGroup(u,gt,F),u+=gt,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vs=class n extends on{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=i*2+r,x=s+1,g=new z,m=new z;for(let v=0;v<=p;v++){let T=0,S=0,C=0,M=0;if(v<=i){let F=v/i,L=F*Math.PI/2;S=-h-t*Math.cos(L),C=t*Math.sin(L),M=-t*Math.cos(L),T=F*d}else if(v<=i+r){let F=(v-i)/r;S=-h+F*e,C=t,M=0,T=d+F*f}else{let F=(v-i-r)/i,L=F*Math.PI/2;S=h+t*Math.sin(L),C=t*Math.cos(L),M=t*Math.sin(L),T=d+f+F*d}let y=Math.max(0,Math.min(1,T/u)),R=0;v===0?R=.5/s:v===p&&(R=-.5/s);for(let F=0;F<=s;F++){let L=F/s,O=L*Math.PI*2,V=Math.sin(O),K=Math.cos(O);m.x=-C*K,m.y=S,m.z=C*V,o.push(m.x,m.y,m.z),g.set(-C*K,M,C*V),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+R,y)}if(v>0){let F=(v-1)*x;for(let L=0;L<s;L++){let O=F+L,V=F+L+1,K=v*x+L,k=v*x+L+1;a.push(O,V,K),a.push(V,k,K)}}}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ws=class n extends on{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class n extends on{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(u,2));function v(){let S=new z,C=new z,M=0,y=(e-t)/i;for(let R=0;R<=r;R++){let F=[],L=R/r,O=L*(e-t)+t;for(let V=0;V<=s;V++){let K=V/s,k=K*l+o,Z=Math.sin(k),it=Math.cos(k);C.x=O*Z,C.y=-L*i+g,C.z=O*it,d.push(C.x,C.y,C.z),S.set(Z,y,it).normalize(),f.push(S.x,S.y,S.z),u.push(K,1-L),F.push(p++)}x.push(F)}for(let R=0;R<s;R++)for(let F=0;F<r;F++){let L=x[F][R],O=x[F+1][R],V=x[F+1][R+1],K=x[F][R+1];(t>0||F!==0)&&(h.push(L,O,K),M+=3),(e>0||F!==r-1)&&(h.push(O,V,K),M+=3)}c.addGroup(m,M,0),m+=M}function T(S){let C=p,M=new St,y=new z,R=0,F=S===!0?t:e,L=S===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,g*L,0),f.push(0,L,0),u.push(.5,.5),p++;let O=p;for(let V=0;V<=s;V++){let k=V/s*l+o,Z=Math.cos(k),it=Math.sin(k);y.x=F*it,y.y=g*L,y.z=F*Z,d.push(y.x,y.y,y.z),f.push(0,L,0),M.x=Z*.5+.5,M.y=it*.5*L+.5,u.push(M.x,M.y),p++}for(let V=0;V<s;V++){let K=C+V,k=O+V;S===!0?h.push(k,k+1,K):h.push(k+1,k,K),R+=3}c.addGroup(m,R,S===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tn=class n extends yn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lo=class n extends on{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new z,S=new z,C=new z;for(let M=0;M<e.length;M+=3)u(e[M+0],T),u(e[M+1],S),u(e[M+2],C),l(T,S,C,v)}function l(v,T,S,C){let M=C+1,y=[];for(let R=0;R<=M;R++){y[R]=[];let F=v.clone().lerp(S,R/M),L=T.clone().lerp(S,R/M),O=M-R;for(let V=0;V<=O;V++)V===0&&R===M?y[R][V]=F:y[R][V]=F.clone().lerp(L,V/O)}for(let R=0;R<M;R++)for(let F=0;F<2*(M-R)-1;F++){let L=Math.floor(F/2);F%2===0?(f(y[R][L+1]),f(y[R+1][L]),f(y[R][L])):(f(y[R][L+1]),f(y[R+1][L+1]),f(y[R+1][L]))}}function c(v){let T=new z;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(v),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let v=new z;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let S=g(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;a.push(S,1-C)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let T=a[v+0],S=a[v+2],C=a[v+4],M=Math.max(T,S,C),y=Math.min(T,S,C);M>.9&&y<.1&&(T<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,T){let S=v*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function p(){let v=new z,T=new z,S=new z,C=new z,M=new St,y=new St,R=new St;for(let F=0,L=0;F<r.length;F+=9,L+=6){v.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),S.set(r[F+6],r[F+7],r[F+8]),M.set(a[L+0],a[L+1]),y.set(a[L+2],a[L+3]),R.set(a[L+4],a[L+5]),C.copy(v).add(T).add(S).divideScalar(3);let O=g(C);x(M,L+0,v,O),x(y,L+2,T,O),x(R,L+4,S,O)}}function x(v,T,S,C){C<0&&v.x===1&&(a[T]=v.x-1),S.x===0&&S.z===0&&(a[T]=C/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},mr=class n extends lo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new Ze;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(He(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(He(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ca=class extends gi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends ca{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Fd=new z,Od=new z,Mu=new hf,Su=new hf,bu=new hf,rc=class extends gi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Od.subVectors(s[0],s[1]).add(s[0]),c=Od);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Mu.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,x,g),Su.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,x,g),bu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Su.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),bu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Mu.calc(l),Su.calc(l),bu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Q0(n,t){let e=1-n;return e*e*t}function tg(n,t){return 2*(1-n)*n*t}function eg(n,t){return n*n*t}function Xa(n,t,e,i){return Q0(n,t)+tg(n,e)+eg(n,i)}function ng(n,t){let e=1-n;return e*e*e*t}function ig(n,t){let e=1-n;return 3*e*e*n*t}function sg(n,t){return 3*(1-n)*n*n*t}function rg(n,t){return n*n*n*t}function Ya(n,t,e,i,s){return ng(n,t)+ig(n,e)+sg(n,i)+rg(n,s)}var co=class extends gi{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ya(t,s.x,r.x,a.x,o.x),Ya(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends gi{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ya(t,s.x,r.x,a.x,o.x),Ya(t,s.y,r.y,a.y,o.y),Ya(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends gi{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends gi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends gi{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Xa(t,s.x,r.x,a.x),Xa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends gi{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Xa(t,s.x,r.x,a.x),Xa(t,s.y,r.y,a.y),Xa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(zd(o,l.x,c.x,h.x,d.x),zd(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:rc,CubicBezierCurve:co,CubicBezierCurve3:ac,EllipseCurve:ca,LineCurve:ho,LineCurve3:oc,QuadraticBezierCurve:uo,QuadraticBezierCurve3:lc,SplineCurve:fo}),cc=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Iu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},po=class extends cc{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ho(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new uo(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new co(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new fo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ca(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Es=class extends po{constructor(t){super(t),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new po().fromJSON(s))}return this}};function ag(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=zp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ug(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<s;f+=e){let u=n[f],p=n[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return mo(r,a,e,o,l,c,0),a}function zp(n,t,e,i,s){let r;if(s===Sg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Bd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Bd(a/i|0,n[a],n[a+1],r);return r&&ha(r,r.next)&&(xo(r),r=r.next),r}function gr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ha(e,e.next)||gn(e.prev,e,e.next)===0)){if(xo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&gg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?lg(n,i,s,r):og(n)){t.push(l.i,n.i,c.i),xo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=cg(gr(n),t),mo(n,t,e,i,s,r,2)):a===2&&hg(n,t,e,i,s,r):mo(gr(n),t,e,i,s,r,1);break}}}function og(n){let t=n.prev,e=n,i=n.next;if(gn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Va(s,o,r,l,a,c,p.x,p.y)&&gn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(gn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),x=Math.max(o,l,c),g=Math.max(h,d,f),m=Pu(u,p,t,e,i),v=Pu(x,g,t,e,i),T=n.prevZ,S=n.nextZ;for(;T&&T.z>=m&&S&&S.z<=v;){if(T.x>=u&&T.x<=x&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Va(o,h,l,d,c,f,T.x,T.y)&&gn(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=u&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Va(o,h,l,d,c,f,S.x,S.y)&&gn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=m;){if(T.x>=u&&T.x<=x&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Va(o,h,l,d,c,f,T.x,T.y)&&gn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=v;){if(S.x>=u&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Va(o,h,l,d,c,f,S.x,S.y)&&gn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function cg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ha(i,s)&&Gp(i,e,e.next,s)&&go(i,s)&&go(s,i)&&(t.push(i.i,e.i,s.i),xo(e),xo(e.next),e=n=s),e=e.next}while(e!==n);return gr(e)}function hg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_g(a,o)){let l=Hp(a,o);a=gr(a,a.next),l=gr(l,l.next),mo(a,t,e,i,s,r,0),mo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ug(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=zp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(yg(c))}s.sort(fg);for(let r=0;r<s.length;r++)e=dg(s[r],e);return e}function fg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function dg(n,t){let e=pg(n,t);if(!e)return t;let i=Hp(e,n);return gr(i,i.next),gr(e,e.next)}function pg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ha(n,e))return e;do{if(ha(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Bp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);go(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&mg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function mg(n,t){return gn(n.prev,n,t.prev)<0&&gn(t.next,n,n.next)<0}function gg(n,t,e,i){let s=n;do s.z===0&&(s.z=Pu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xg(s)}function xg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Pu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Va(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Bp(n,t,e,i,s,r,a,o)}function _g(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vg(n,t)&&(go(n,t)&&go(t,n)&&Mg(n,t)&&(gn(n.prev,n,t.prev)||gn(n,t.prev,t))||ha(n,t)&&gn(n.prev,n,n.next)>0&&gn(t.prev,t,t.next)>0)}function gn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ha(n,t){return n.x===t.x&&n.y===t.y}function Gp(n,t,e,i){let s=Ol(gn(n,t,e)),r=Ol(gn(n,t,i)),a=Ol(gn(e,i,n)),o=Ol(gn(e,i,t));return!!(s!==r&&a!==o||s===0&&Fl(n,e,t)||r===0&&Fl(n,i,t)||a===0&&Fl(e,n,i)||o===0&&Fl(e,t,i))}function Fl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ol(n){return n>0?1:n<0?-1:0}function vg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Gp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function go(n,t){return gn(n.prev,n,n.next)<0?gn(n,t,n.next)>=0&&gn(n,n.prev,t)>=0:gn(n,t,n.prev)<0||gn(n,n.next,t)<0}function Mg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Hp(n,t){let e=Lu(n.i,n.x,n.y),i=Lu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bd(n,t,e,i){let s=Lu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Du=class{static triangulate(t,e,i=2){return ag(t,e,i)}},_s=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Gd(t),Hd(i,t);let a=t.length;e.forEach(Gd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Hd(i,e[l]);let o=Du.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var xr=class n extends on{constructor(t=new Es([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bg,T,S=!1,C,M,y,R;if(m){T=m.getSpacedPoints(h),S=!0,f=!1;let ct=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,ct),M=new z,y=new z,R=new z}f||(g=0,u=0,p=0,x=0);let F=o.extractPoints(c),L=F.shape,O=F.holes;if(!_s.isClockWise(L)){L=L.reverse();for(let ct=0,yt=O.length;ct<yt;ct++){let _t=O[ct];_s.isClockWise(_t)&&(O[ct]=_t.reverse())}}function K(ct){let _t=10000000000000001e-36,Vt=ct[0];for(let wt=1;wt<=ct.length;wt++){let Jt=wt%ct.length,Qt=ct[Jt],_e=Qt.x-Vt.x,ue=Qt.y-Vt.y,xe=_e*_e+ue*ue,B=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Vt.x),Math.abs(Vt.y)),kt=_t*B*B;if(xe<=kt){ct.splice(Jt,1),wt--;continue}Vt=Qt}}K(L),O.forEach(K);let k=O.length,Z=L;for(let ct=0;ct<k;ct++){let yt=O[ct];L=L.concat(yt)}function it(ct,yt,_t){return yt||ve("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(yt,_t)}let $=L.length;function gt(ct,yt,_t){let Vt,wt,Jt,Qt=ct.x-yt.x,_e=ct.y-yt.y,ue=_t.x-ct.x,xe=_t.y-ct.y,B=Qt*Qt+_e*_e,kt=Qt*xe-_e*ue;if(Math.abs(kt)>Number.EPSILON){let ne=Math.sqrt(B),W=Math.sqrt(ue*ue+xe*xe),nt=yt.x-_e/ne,ke=yt.y+Qt/ne,Zt=_t.x-xe/W,le=_t.y+ue/W,P=((Zt-nt)*xe-(le-ke)*ue)/(Qt*xe-_e*ue);Vt=nt+Qt*P-ct.x,wt=ke+_e*P-ct.y;let E=Vt*Vt+wt*wt;if(E<=2)return new St(Vt,wt);Jt=Math.sqrt(E/2)}else{let ne=!1;Qt>Number.EPSILON?ue>Number.EPSILON&&(ne=!0):Qt<-Number.EPSILON?ue<-Number.EPSILON&&(ne=!0):Math.sign(_e)===Math.sign(xe)&&(ne=!0),ne?(Vt=-_e,wt=Qt,Jt=Math.sqrt(B)):(Vt=Qt,wt=_e,Jt=Math.sqrt(B/2))}return new St(Vt/Jt,wt/Jt)}let et=[];for(let ct=0,yt=Z.length,_t=yt-1,Vt=ct+1;ct<yt;ct++,_t++,Vt++)_t===yt&&(_t=0),Vt===yt&&(Vt=0),et[ct]=gt(Z[ct],Z[_t],Z[Vt]);let lt=[],ot,Wt=et.concat();for(let ct=0,yt=k;ct<yt;ct++){let _t=O[ct];ot=[];for(let Vt=0,wt=_t.length,Jt=wt-1,Qt=Vt+1;Vt<wt;Vt++,Jt++,Qt++)Jt===wt&&(Jt=0),Qt===wt&&(Qt=0),ot[Vt]=gt(_t[Vt],_t[Jt],_t[Qt]);lt.push(ot),Wt=Wt.concat(ot)}let Ht;if(g===0)Ht=_s.triangulateShape(Z,O);else{let ct=[],yt=[];for(let _t=0;_t<g;_t++){let Vt=_t/g,wt=u*Math.cos(Vt*Math.PI/2),Jt=p*Math.sin(Vt*Math.PI/2)+x;for(let Qt=0,_e=Z.length;Qt<_e;Qt++){let ue=it(Z[Qt],et[Qt],Jt);xt(ue.x,ue.y,-wt),Vt===0&&ct.push(ue)}for(let Qt=0,_e=k;Qt<_e;Qt++){let ue=O[Qt];ot=lt[Qt];let xe=[];for(let B=0,kt=ue.length;B<kt;B++){let ne=it(ue[B],ot[B],Jt);xt(ne.x,ne.y,-wt),Vt===0&&xe.push(ne)}Vt===0&&yt.push(xe)}}Ht=_s.triangulateShape(ct,yt)}let X=Ht.length,bt=p+x;for(let ct=0;ct<$;ct++){let yt=f?it(L[ct],Wt[ct],bt):L[ct];S?(y.copy(C.normals[0]).multiplyScalar(yt.x),M.copy(C.binormals[0]).multiplyScalar(yt.y),R.copy(T[0]).add(y).add(M),xt(R.x,R.y,R.z)):xt(yt.x,yt.y,0)}for(let ct=1;ct<=h;ct++)for(let yt=0;yt<$;yt++){let _t=f?it(L[yt],Wt[yt],bt):L[yt];S?(y.copy(C.normals[ct]).multiplyScalar(_t.x),M.copy(C.binormals[ct]).multiplyScalar(_t.y),R.copy(T[ct]).add(y).add(M),xt(R.x,R.y,R.z)):xt(_t.x,_t.y,d/h*ct)}for(let ct=g-1;ct>=0;ct--){let yt=ct/g,_t=u*Math.cos(yt*Math.PI/2),Vt=p*Math.sin(yt*Math.PI/2)+x;for(let wt=0,Jt=Z.length;wt<Jt;wt++){let Qt=it(Z[wt],et[wt],Vt);xt(Qt.x,Qt.y,d+_t)}for(let wt=0,Jt=O.length;wt<Jt;wt++){let Qt=O[wt];ot=lt[wt];for(let _e=0,ue=Qt.length;_e<ue;_e++){let xe=it(Qt[_e],ot[_e],Vt);S?xt(xe.x,xe.y+T[h-1].y,T[h-1].x+_t):xt(xe.x,xe.y,d+_t)}}}Lt(),ee();function Lt(){let ct=s.length/3;if(f){let yt=0,_t=$*yt;for(let Vt=0;Vt<X;Vt++){let wt=Ht[Vt];Oe(wt[2]+_t,wt[1]+_t,wt[0]+_t)}yt=h+g*2,_t=$*yt;for(let Vt=0;Vt<X;Vt++){let wt=Ht[Vt];Oe(wt[0]+_t,wt[1]+_t,wt[2]+_t)}}else{for(let yt=0;yt<X;yt++){let _t=Ht[yt];Oe(_t[2],_t[1],_t[0])}for(let yt=0;yt<X;yt++){let _t=Ht[yt];Oe(_t[0]+$*h,_t[1]+$*h,_t[2]+$*h)}}i.addGroup(ct,s.length/3-ct,0)}function ee(){let ct=s.length/3,yt=0;Ot(Z,yt),yt+=Z.length;for(let _t=0,Vt=O.length;_t<Vt;_t++){let wt=O[_t];Ot(wt,yt),yt+=wt.length}i.addGroup(ct,s.length/3-ct,1)}function Ot(ct,yt){let _t=ct.length;for(;--_t>=0;){let Vt=_t,wt=_t-1;wt<0&&(wt=ct.length-1);for(let Jt=0,Qt=h+g*2;Jt<Qt;Jt++){let _e=$*Jt,ue=$*(Jt+1),xe=yt+Vt+_e,B=yt+wt+_e,kt=yt+wt+ue,ne=yt+Vt+ue;ae(xe,B,kt,ne)}}}function xt(ct,yt,_t){l.push(ct),l.push(yt),l.push(_t)}function Oe(ct,yt,_t){be(ct),be(yt),be(_t);let Vt=s.length/3,wt=v.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);ge(wt[0]),ge(wt[1]),ge(wt[2])}function ae(ct,yt,_t,Vt){be(ct),be(yt),be(Vt),be(yt),be(_t),be(Vt);let wt=s.length/3,Jt=v.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);ge(Jt[0]),ge(Jt[1]),ge(Jt[3]),ge(Jt[1]),ge(Jt[2]),ge(Jt[3])}function be(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function ge(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Eg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Iu[s.type]().fromJSON(s)),new n(i,t.options)}},bg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,a),new St(o,l),new St(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new St(a,1-l),new St(c,1-d),new St(f,1-p),new St(x,1-m)]:[new St(o,1-l),new St(h,1-d),new St(u,1-p),new St(g,1-m)]}};function Eg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yo=class n extends lo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},_o=class n extends on{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=He(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new z,f=new St,u=new z,p=new z,x=new z,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let v=0;v<=e;v++){let T=i+v*h*s,S=Math.sin(T),C=Math.cos(T);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*S,d.y=t[M].y,d.z=t[M].x*C,a.push(d.x,d.y,d.z),f.x=v/e,f.y=M/(t.length-1),o.push(f.x,f.y);let y=l[3*M+0]*S,R=l[3*M+1],F=l[3*M+0]*C;c.push(y,R,F)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let S=T+v*t.length,C=S,M=S+t.length,y=S+t.length+1,R=S+1;r.push(C,M,R),r.push(y,R,M)}this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Kn=class n extends on{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-a;for(let T=0;T<c;T++){let S=T*d-r;p.push(S,-v,0),x.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,S=v+c*(m+1),C=v+1+c*(m+1),M=v+1+c*m;u.push(T,S,M),u.push(S,C,M)}this.setIndex(u),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},yr=class n extends on{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new z,p=new St;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let v=m+g,T=v,S=v+i+1,C=v+i+2,M=v+1;o.push(T,S,M),o.push(S,C,M)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Vn=class n extends on{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,f=new z,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],T=m/i,S=a+T*o,C=t*Math.cos(S),M=Math.sqrt(t*t-C*C),y=0;m===0&&a===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let F=R/e,L=s+F*r;d.x=-M*Math.cos(L),d.y=C,d.z=M*Math.sin(L),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(F+y,1-T),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let T=h[m][v+1],S=h[m][v],C=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&u.push(T,S,M),(m!==i-1||l<Math.PI)&&u.push(S,C,M)}this.setIndex(u),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var es=class n extends on{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new z,u=new z,p=new z;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let v=m/s*r;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,T=(s+1)*(x-1)+g,S=(s+1)*x+g;l.push(m,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Vd(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Jn(n){let t={};for(let e=0;e<n.length;e++){let i=Er(n[e]);for(let s in i)t[s]=i[s]}return t}function Vd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var Vp={clone:Er,merge:Jn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ns=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=Tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new St().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hc=class extends ns{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ts=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ni=class extends Fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uc=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wu:r=t,o=2*e-i;break;case Ru:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:a=t,l=2*i-e;break;case Ru:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,T=(-1-u)*g+(1.5+u)*x+.5*p,S=u*g-u*x;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+v*a[c+C]+T*a[l+C]+S*a[d+C];return r}},pc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},mc=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gc=class extends Xs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=u*f+p*2,v=d[m],T=d[m+1],S=t*f+p*2,C=h[S],M=h[S+1],y=Cg(i,e,v,C,s);r[p]=Wp(y,x,T,M,g)}return r}};function Wp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Rg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Cg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Wp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Rg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),zl(t.settings)&&(i.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qa:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case Hl:e=this.InterpolantFactoryMethodSmooth;break;case Tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Hl;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;zl(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;zl(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ve("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&L0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[f+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,zl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Xd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=jl;var Ys=class extends xi{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=qa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="color";var yc=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};yc.prototype.ValueTypeName="number";var _c=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},vo=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends xi{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=qa;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};vc.prototype.ValueTypeName="vector";var Mc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new Mc,Sc=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fa=class extends ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eu=new Ze,Yd=new z,qd=new z,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yd),qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Eu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===jr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Eu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bl=new z,Gl=new Ti,$i=new z,So=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bl,Gl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,Gl,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Bl,Gl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,Gl,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new z,Zd=new St,Kd=new St,On=class extends So{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,Kd),e.subVectors(Kd,Zd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nu=class extends Mo{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},bo=class extends ua{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Eo=class extends So{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends Mo{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qr=-90,Zr=1,pa=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(qr,Zr,t,e);s.layers=this.layers,this.add(s);let r=new On(qr,Zr,t,e);r.layers=this.layers,this.add(r);let a=new On(qr,Zr,t,e);a.layers=this.layers,this.add(a);let o=new On(qr,Zr,t,e);o.layers=this.layers,this.add(o);let l=new On(qr,Zr,t,e);l.layers=this.layers,this.add(l);let c=new On(qr,Zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},bc=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ff="\\[\\]\\.:\\/",Ig=new RegExp("["+ff+"]","g"),df="[^"+ff+"]",Pg="[^"+ff.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",df),Dg=/(WCOD+)?/.source.replace("WCOD",Pg),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),Ug=new RegExp("^"+Lg+Dg+Ng+kg+"$"),Fg=["material","materials","bones","map"],Uu=class{constructor(t,e,i){let s=i||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},hn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Uu;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z1=new Float32Array(1);var Jd=new Ze,To=class{constructor(t,e,i=0,s=1/0){this.ray=new aa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jd),this}intersectObject(t,e=!0,i=[]){return Fu(t,this,i,e),i.sort($d),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Fu(t[s],this,i,e);return i.sort($d),i}};function $d(n,t){return n.distance-t.distance}function Fu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Fu(r[a],t,e,!0)}}var _f=class _f{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};_f.prototype.isMatrix2=!0;var Ou=_f;function pf(n,t,e,i){let s=Og(i);switch(e){case nf:return n*t;case Lc:return n*t/s.components*s.byteLength;case Dc:return n*t/s.components*s.byteLength;case Ks:return n*t*2/s.components*s.byteLength;case Nc:return n*t*2/s.components*s.byteLength;case sf:return n*t*3/s.components*s.byteLength;case Gi:return n*t*4/s.components*s.byteLength;case kc:return n*t*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Io:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:case zc:return Math.max(n,16)*Math.max(t,8)/4;case Uc:case Oc:return Math.max(n,8)*Math.max(t,8)/2;case Bc:case Gc:case Vc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Lo:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ah:case oh:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ch:case hh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Do:case uh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Og(n){switch(n){case ai:case ju:return{byteLength:1,components:1};case ya:case Qu:case Bi:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case zi:case Cc:case Ai:return{byteLength:4,components:1};case tf:case ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wg(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let x=d[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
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
#endif`,tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gx=`PhysicalMaterial material;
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
#endif`,Hx=`uniform sampler2D dfgLUT;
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
}`,Vx=`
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ty=`#if defined( USE_POINTS_UV )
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
#endif`,ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dy=`#ifdef USE_NORMALMAP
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
#endif`,py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xy=`uniform sampler2D t2D;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform float backgroundBlurriness;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,$y=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,o_=`#define LAMBERT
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
}`,l_=`#define MATCAP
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
}`,c_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,u_=`#define NORMAL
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
}`,f_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
}`,g_=`#define TOON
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
}`,x_=`#define TOON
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
}`,y_=`uniform float size;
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,M_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Xg,alphahash_pars_fragment:Yg,alphamap_fragment:qg,alphamap_pars_fragment:Zg,alphatest_fragment:Kg,alphatest_pars_fragment:Jg,aomap_fragment:$g,aomap_pars_fragment:jg,batching_pars_vertex:Qg,batching_vertex:tx,begin_vertex:ex,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ax,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:hx,color_pars_fragment:ux,color_pars_vertex:fx,color_vertex:dx,common:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:xx,emissivemap_fragment:yx,emissivemap_pars_fragment:_x,colorspace_fragment:vx,colorspace_pars_fragment:Mx,envmap_fragment:Sx,envmap_common_pars_fragment:bx,envmap_pars_fragment:Ex,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Ux,envmap_vertex:Ax,fog_vertex:wx,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Lx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Nx,lights_pars_begin:kx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:zx,lights_phong_pars_fragment:Bx,lights_physical_fragment:Gx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Vx,lights_fragment_maps:Wx,lights_fragment_end:Xx,lightprobes_pars_fragment:Yx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:Jx,map_fragment:$x,map_pars_fragment:jx,map_particle_fragment:Qx,map_particle_pars_fragment:ty,metalnessmap_fragment:ey,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:sy,morphnormal_vertex:ry,morphtarget_pars_vertex:ay,morphtarget_vertex:oy,normal_fragment_begin:ly,normal_fragment_maps:cy,normal_pars_fragment:hy,normal_pars_vertex:uy,normal_vertex:fy,normalmap_pars_fragment:dy,clearcoat_normal_fragment_begin:py,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:xy,opaque_fragment:yy,packing:_y,premultiplied_alpha_fragment:vy,project_vertex:My,dithering_fragment:Sy,dithering_pars_fragment:by,roughnessmap_fragment:Ey,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:wy,shadowmap_vertex:Ry,shadowmask_pars_fragment:Cy,skinbase_vertex:Iy,skinning_pars_vertex:Py,skinning_vertex:Ly,skinnormal_vertex:Dy,specularmap_fragment:Ny,specularmap_pars_fragment:ky,tonemapping_fragment:Uy,tonemapping_pars_fragment:Fy,transmission_fragment:Oy,transmission_pars_fragment:zy,uv_pars_fragment:By,uv_pars_vertex:Gy,uv_vertex:Hy,worldpos_vertex:Vy,background_vert:Wy,background_frag:Xy,backgroundCube_vert:Yy,backgroundCube_frag:qy,cube_vert:Zy,cube_frag:Ky,depth_vert:Jy,depth_frag:$y,distance_vert:jy,distance_frag:Qy,equirect_vert:t_,equirect_frag:e_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:s_,meshbasic_frag:r_,meshlambert_vert:a_,meshlambert_frag:o_,meshmatcap_vert:l_,meshmatcap_frag:c_,meshnormal_vert:h_,meshnormal_frag:u_,meshphong_vert:f_,meshphong_frag:d_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:y_,points_frag:__,shadow_vert:v_,shadow_frag:M_,sprite_vert:S_,sprite_frag:b_},Yt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},rs={basic:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Jn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Jn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new re(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Jn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Jn([Yt.points,Yt.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Jn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Jn([Yt.common,Yt.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Jn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Jn([Yt.sprite,Yt.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:Jn([Yt.common,Yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:Jn([Yt.lights,Yt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};rs.physical={uniforms:Jn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var dh={r:0,b:0,g:0},E_=new Ze,pm=new Ae;pm.set(-1,0,0,0,1,0,0,0,1);function T_(n,t,e,i,s,r){let a=new re(0),o=s===!0?0:1,l,c,h=null,d=0,f=null;function u(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let S=v.backgroundBlurriness>0;T=t.get(T,S)}return T}function p(v){let T=!1,S=u(v);S===null?g(a,o):S&&S.isColor&&(g(S,1),T=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,T){let S=u(T);S&&S.isCubeTexture?(c===void 0&&(c=new ye(new Rn(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:Er(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,M,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pm),c.material.toneMapped=We.getTransfer(S.colorSpace)!==je,(h!==S||d!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ye(new Kn(2,2),new ns({name:"BackgroundMaterial",uniforms:Er(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=We.getTransfer(S.colorSpace)!==je,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,T){v.getRGB(dh,uf(n)),e.buffers.color.setClear(dh.r,dh.g,dh.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:x,dispose:m}}function A_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(O,V,K,k,Z){let it=!1,$=d(O,k,K,V);r!==$&&(r=$,c(r.object)),it=u(O,k,K,Z),it&&p(O,k,K,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,S(O,V,K,k),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,V,K,k){let Z=k.wireframe===!0,it=i[V.id];it===void 0&&(it={},i[V.id]=it);let $=O.isInstancedMesh===!0?O.id:0,gt=it[$];gt===void 0&&(gt={},it[$]=gt);let et=gt[K.id];et===void 0&&(et={},gt[K.id]=et);let lt=et[Z];return lt===void 0&&(lt=f(l()),et[Z]=lt),lt}function f(O){let V=[],K=[],k=[];for(let Z=0;Z<e;Z++)V[Z]=0,K[Z]=0,k[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:K,attributeDivisors:k,object:O,attributes:{},index:null}}function u(O,V,K,k){let Z=r.attributes,it=V.attributes,$=0,gt=K.getAttributes();for(let et in gt)if(gt[et].location>=0){let ot=Z[et],Wt=it[et];if(Wt===void 0&&(et==="instanceMatrix"&&O.instanceMatrix&&(Wt=O.instanceMatrix),et==="instanceColor"&&O.instanceColor&&(Wt=O.instanceColor)),ot===void 0||ot.attribute!==Wt||Wt&&ot.data!==Wt.data)return!0;$++}return r.attributesNum!==$||r.index!==k}function p(O,V,K,k){let Z={},it=V.attributes,$=0,gt=K.getAttributes();for(let et in gt)if(gt[et].location>=0){let ot=it[et];ot===void 0&&(et==="instanceMatrix"&&O.instanceMatrix&&(ot=O.instanceMatrix),et==="instanceColor"&&O.instanceColor&&(ot=O.instanceColor));let Wt={};Wt.attribute=ot,ot&&ot.data&&(Wt.data=ot.data),Z[et]=Wt,$++}r.attributes=Z,r.attributesNum=$,r.index=k}function x(){let O=r.newAttributes;for(let V=0,K=O.length;V<K;V++)O[V]=0}function g(O){m(O,0)}function m(O,V){let K=r.newAttributes,k=r.enabledAttributes,Z=r.attributeDivisors;K[O]=1,k[O]===0&&(n.enableVertexAttribArray(O),k[O]=1),Z[O]!==V&&(n.vertexAttribDivisor(O,V),Z[O]=V)}function v(){let O=r.newAttributes,V=r.enabledAttributes;for(let K=0,k=V.length;K<k;K++)V[K]!==O[K]&&(n.disableVertexAttribArray(K),V[K]=0)}function T(O,V,K,k,Z,it,$){$===!0?n.vertexAttribIPointer(O,V,K,Z,it):n.vertexAttribPointer(O,V,K,k,Z,it)}function S(O,V,K,k){x();let Z=k.attributes,it=K.getAttributes(),$=V.defaultAttributeValues;for(let gt in it){let et=it[gt];if(et.location>=0){let lt=Z[gt];if(lt===void 0&&(gt==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),gt==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor)),lt!==void 0){let ot=lt.normalized,Wt=lt.itemSize,Ht=t.get(lt);if(Ht===void 0)continue;let X=Ht.buffer,bt=Ht.type,Lt=Ht.bytesPerElement,ee=bt===n.INT||bt===n.UNSIGNED_INT||lt.gpuType===Cc;if(lt.isInterleavedBufferAttribute){let Ot=lt.data,xt=Ot.isInterleavedBuffer===!0?Ot.stride:Ot.itemSize,Oe=lt.offset;if(Ot.isInstancedInterleavedBuffer||Ot.isInstancedBufferAttribute){for(let ae=0;ae<et.locationSize;ae++)m(et.location+ae,Ot.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let ae=0;ae<et.locationSize;ae++)g(et.location+ae);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ae=0;ae<et.locationSize;ae++)T(et.location+ae,Wt/et.locationSize,bt,ot,xt*Lt,(Oe+Wt/et.locationSize*ae)*Lt,ee)}else{if(lt.isInstancedBufferAttribute){for(let Ot=0;Ot<et.locationSize;Ot++)m(et.location+Ot,lt.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ot=0;Ot<et.locationSize;Ot++)g(et.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Ot=0;Ot<et.locationSize;Ot++)T(et.location+Ot,Wt/et.locationSize,bt,ot,Wt*Lt,Wt/et.locationSize*Ot*Lt,ee)}}else if($!==void 0){let ot=$[gt];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(et.location,ot);break;case 3:n.vertexAttrib3fv(et.location,ot);break;case 4:n.vertexAttrib4fv(et.location,ot);break;default:n.vertexAttrib1fv(et.location,ot)}}}}v()}function C(){F();for(let O in i){let V=i[O];for(let K in V){let k=V[K];for(let Z in k){let it=k[Z];for(let $ in it)h(it[$].object),delete it[$];delete k[Z]}}delete i[O]}}function M(O){if(i[O.id]===void 0)return;let V=i[O.id];for(let K in V){let k=V[K];for(let Z in k){let it=k[Z];for(let $ in it)h(it[$].object),delete it[$];delete k[Z]}}delete i[O.id]}function y(O){for(let V in i){let K=i[V];for(let k in K){let Z=K[k];if(Z[O.id]===void 0)continue;let it=Z[O.id];for(let $ in it)h(it[$].object),delete it[$];delete Z[O.id]}}}function R(O){for(let V in i){let K=i[V],k=O.isInstancedMesh===!0?O.id:0,Z=K[k];if(Z!==void 0){for(let it in Z){let $=Z[it];for(let gt in $)h($[gt].object),delete $[gt];delete Z[it]}delete K[k],Object.keys(K).length===0&&delete i[V]}}}function F(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:R,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function w_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Gi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let R=y===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ai&&y!==Ai&&!R&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:C,samples:M}}function C_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ui,o=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,T=v*4,S=m.clippingState||null;l.value=S,S=h(p,f,T,u);for(let C=0;C!==T;++C)S[C]=e[C];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=u+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,S=u;T!==x;++T,S+=4)a.copy(d[T]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Fo=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new ns({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:vr});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===As&&(e.minFilter=ti),new pa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Yp=256,I_=3,P_=20,mm=256,gm=16,L_=3,D_=new z,N_=new re,va=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pa(1,10,null),this._boxMesh=new ye(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=D_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(N_));let g=new pa(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yp,Np(t))}_fromTexture(t,e){t.mapping===Sr||t.mapping===xa?this._setSize(t.image.length===0?Yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qp(t,!1,!1),i=Math.log2(t)-I_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Sr||t.mapping===xa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k_(),this._integrationMaterial=U_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-L_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(mm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=F_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function qp(n,t,e){return new Fo(n,{minFilter:As,generateMipmaps:t,type:Bi,colorSpace:Za,depthBuffer:e})}function Oo(n,t,e){return new ns({name:n,uniforms:t,vertexShader:Ue.cube_vert,fragmentShader:e,side:Cn,blending:vr,depthTest:!1,depthWrite:!1})}function k_(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mm}u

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
	`)}function U_(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gm}},`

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
	`)}function F_(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P_}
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
	`)}function Zp(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kp(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Ac||u===wc)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Fo(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===Ac||u===wc,x=u===Sr||u===xa;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new va(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new va(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===Ac?f.mapping=Sr:u===wc&&(f.mapping=xa),f}function l(f){let u=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function z_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wa("WebGLRenderer: "+i+" extension not supported."),s}}}function B_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,T=g.count>=65535?to:Qa,S=new T(Math.ceil(v/3)*6,1),C=S.array;if(x!==null){let y=x.array;m=x.version;for(let R=0,F=0;R<v;R+=3){let L=y[R+0],O=y[R+1],V=y[R+2];C[F++]=L,C[F++]=O,C[F++]=O,C[F++]=V,C[F++]=V,C[F++]=L}}else{m=g.version;for(let y=0,R=0;y<v;y+=3){let F=y+0,L=y+1,O=y+2;C[R++]=F,C[R++]=L,C[R++]=L,C[R++]=O,C[R++]=O,C[R++]=F}}S.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,S)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function G_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let x=0;for(let g=0;g<u;g++)x+=f[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function H_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function V_(n,t,e){let i=new WeakMap,s=new dn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let F=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;u===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let S=o.attributes.position.count*T,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*C*4*d),y=new ja(M,S,C,d);y.type=Ai,y.needsUpdate=!0;let R=T*4;for(let L=0;L<d;L++){let O=g[L],V=m[L],K=v[L],k=S*C*4*L;for(let Z=0;Z<O.count;Z++){let it=Z*R;u===!0&&(s.fromBufferAttribute(O,Z),M[k+it+0]=s.x,M[k+it+1]=s.y,M[k+it+2]=s.z,M[k+it+3]=0),p===!0&&(s.fromBufferAttribute(V,Z),M[k+it+4]=s.x,M[k+it+5]=s.y,M[k+it+6]=s.z,M[k+it+7]=0),x===!0&&(s.fromBufferAttribute(K,Z),M[k+it+8]=s.x,M[k+it+9]=s.y,M[k+it+10]=s.z,M[k+it+11]=K.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new St(S,C)},i.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function W_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var X_={[Xu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function Y_(n,t,e,i,s,r){let a=new mi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new on;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,d),u=new Eo(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,T=[],S=!1;this.setSize=function(C,M){a.setSize(C,M),o!==null&&o.setSize(C,M),l!==null&&l.setSize(C,M);for(let y=0;y<T.length;y++){let R=T[y];R.setSize&&R.setSize(C,M)}},this.setEffects=function(C){T=C,S=T.length>0&&T[0].isRenderPass===!0;let M=a.width,y=a.height;T.length>0&&o===null&&(o=new mi(M,y,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),l=new mi(M,y,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(F=>F.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new bs(M,y),r===!0&&(c.format=ws,c.type=br)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let F=0;F<T.length;F++){let L=T[F];L.setSize&&L.setSize(M,y),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(C,M){if(g||C.toneMapping===is&&T.length===0)return!1;if(v=M,M!==null){let y=M.width,R=M.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return S===!1&&C.setRenderTarget(a),m=C.toneMapping,C.toneMapping=is,!0},this.hasRenderPass=function(){return S},this.end=function(C,M){C.toneMapping=m,g=!0;let y=a,R=o;for(let F=0;F<T.length;F++){let L=T[F];L.enabled!==!1&&(L.render(C,R,y,M),L.needsSwap!==!1&&(y=R,R=R===o?l:o))}if(p!==C.outputColorSpace||x!==C.toneMapping){p=C.outputColorSpace,x=C.toneMapping,d.defines={},We.getTransfer(p)===je&&(d.defines.SRGB_TRANSFER="");let F=X_[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(v),C.render(f,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var xm=new ei,ym=new bs(1,1),_m=new ao(1),vm=new ja,Mm=new nc,Sm=new ro,Jp=[],$p=[],jp=new Float32Array(16),Qp=new Float32Array(9),tm=new Float32Array(4);function Ma(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jp[s];if(r===void 0&&(r=new Float32Array(s),Jp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function In(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gh(n,t){let e=$p[t];e===void 0&&(e=new Int32Array(t),$p[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2fv(this.addr,t),Pn(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;n.uniform3fv(this.addr,t),Pn(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4fv(this.addr,t),Pn(e,t)}}function $_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,i))return;tm.set(i),n.uniformMatrix2fv(this.addr,!1,tm),Pn(e,i)}}function j_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,i))return;Qp.set(i),n.uniformMatrix3fv(this.addr,!1,Qp),Pn(e,i)}}function Q_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,i))return;jp.set(i),n.uniformMatrix4fv(this.addr,!1,jp),Pn(e,i)}}function tv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2iv(this.addr,t),Pn(e,t)}}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3iv(this.addr,t),Pn(e,t)}}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4iv(this.addr,t),Pn(e,t)}}function sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2uiv(this.addr,t),Pn(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3uiv(this.addr,t),Pn(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4uiv(this.addr,t),Pn(e,t)}}function xh(n){return n.version===0&&(n.compareFunction=of,n.needsUpdate=!0),n}function lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xh(ym):r=xm,e.setTexture2D(t||r,s)}function cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Mm,s)}function hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xh(_m):r=Sm,e.setTextureCube(t||r,s)}function uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vm,s)}function fv(n){switch(n){case 5126:return q_;case 35664:return Z_;case 35665:return K_;case 35666:return J_;case 35674:return $_;case 35675:return j_;case 35676:return Q_;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}function dv(n,t){n.uniform1fv(this.addr,t)}function pv(n,t){let e=Ma(t,this.size,2);n.uniform2fv(this.addr,e)}function mv(n,t){let e=Ma(t,this.size,3);n.uniform3fv(this.addr,e)}function gv(n,t){let e=Ma(t,this.size,4);n.uniform4fv(this.addr,e)}function xv(n,t){let e=Ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yv(n,t){let e=Ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _v(n,t){let e=Ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vv(n,t){n.uniform1iv(this.addr,t)}function Mv(n,t){n.uniform2iv(this.addr,t)}function Sv(n,t){n.uniform3iv(this.addr,t)}function bv(n,t){n.uniform4iv(this.addr,t)}function Ev(n,t){n.uniform1uiv(this.addr,t)}function Tv(n,t){n.uniform2uiv(this.addr,t)}function Av(n,t){n.uniform3uiv(this.addr,t)}function wv(n,t){n.uniform4uiv(this.addr,t)}function Rv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=xh(ym):a=xm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mm,r[a])}function Iv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xh(_m):a=Sm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Pv(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Pn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vm,r[a])}function Lv(n){switch(n){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return yv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return bv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Pv}}var Sf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fv(e.type)}},bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lv(e.type)}},Ef=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},vf=/(\w+)(\])?(\[|\.)?/g;function em(n,t){n.seq.push(t),n.map[t.id]=t}function Dv(n,t,e){let i=n.name,s=i.length;for(vf.lastIndex=0;;){let r=vf.exec(i),a=vf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){em(e,c===void 0?new Sf(o,n,t):new bf(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Ef(o),em(e,d)),e=d}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function nm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Nv=37297,kv=0;function Uv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var im=new Ae;function Fv(n){We._getMatrix(im,We.workingColorSpace,n);let t=`mat3( ${im.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(n)){case Ka:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Uv(n.getShaderSource(t),o)}else return r}function Ov(n,t){let e=Fv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zv={[Xu]:"Linear",[Yu]:"Reinhard",[qu]:"Cineon",[Ao]:"ACESFilmic",[Ku]:"AgX",[Ju]:"Neutral",[Zu]:"Custom"};function Bv(n,t){let e=zv[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ph=new z;function Gv(){We.getLuminanceCoefficients(ph);let n=ph.x.toFixed(4),t=ph.y.toFixed(4),e=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function Vv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Uo(n){return n!==""}function rm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function am(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tf(n){return n.replace(Xv,Yv)}function Yv(n,t){let e=Ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tf(e)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(n){return n.replace(qv,Zv)}function Zv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Kv={[_r]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function Jv(n){return Kv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $v={[xa]:"ENVMAP_MODE_REFRACTION"};function jv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$v[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qv={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function tM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Qv[n.combine]||"ENVMAP_BLENDING_NONE"}function eM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jv(e),d=tM(e),f=Hv(e),u=Vv(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Uo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Uo).join(`
`),g.length>0&&(g+=`
`)):(x=[lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),g=[lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?Ue.tonemapping_pars_fragment:"",e.toneMapping!==is?Bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),Gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),a=Tf(a),a=rm(a,e),a=am(a,e),o=Tf(o),o=rm(o,e),o=am(o,e),a=om(a),o=om(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,T=m+g+o,S=nm(s,s.VERTEX_SHADER,v),C=nm(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(S)||"",K=s.getShaderInfoLog(C)||"",k=O.trim(),Z=V.trim(),it=K.trim(),$=!0,gt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,C);else{let et=sm(s,S,"vertex"),lt=sm(s,C,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+et+`
`+lt)}else k!==""?Me("WebGLProgram: Program Info Log:",k):(Z===""||it==="")&&(gt=!1);gt&&(L.diagnostics={runnable:$,programLog:k,vertexShader:{log:Z,prefix:x},fragmentShader:{log:it,prefix:g}})}s.deleteShader(S),s.deleteShader(C),y=new _a(s,p),R=Wv(s,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let R;this.getAttributes=function(){return R===void 0&&M(this),R};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,Nv)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var nM=0,Af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wf(t),e.set(t,i)),i}},wf=class{constructor(t){this.id=nM++,this.code=t,this.usedTimes=0}};function iM(n){return n===Ks||n===Lo||n===Do}function sM(n,t,e,i,s,r){let a=new ea,o=new Af,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,R,F,L,O,V){let K=L.fog,k=O.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,it=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=t.get(y.envMap||Z,it),gt=f[y.type],et=i.precision;y.precision!==null&&(et=i.getMaxPrecision(y.precision),et!==y.precision&&Me("WebGLProgram.getParameters:",y.precision,"not supported, using",et,"instead."));let lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ot=lt!==void 0?lt.length:0,Wt=0;k.morphAttributes.position!==void 0&&(Wt=1),k.morphAttributes.normal!==void 0&&(Wt=2),k.morphAttributes.color!==void 0&&(Wt=3);let Ht,X,bt,Lt;if(gt){let ht=rs[gt];Ht=ht.vertexShader,X=ht.fragmentShader}else{Ht=y.vertexShader,X=y.fragmentShader;let ht=o.getVertexShaderStage(y),$e=o.getFragmentShaderStage(y);o.update(y,ht,$e),bt=ht.id,Lt=$e.id}let ee=n.getRenderTarget(),Ot=n.state.buffers.depth.getReversed(),xt=O.isInstancedMesh===!0,Oe=O.isBatchedMesh===!0,ae=!!y.map,be=!!y.matcap,ge=!!$,ct=ge&&$.isPMREMTexture===!0,yt=!!y.aoMap,_t=!!y.lightMap,Vt=!!y.bumpMap&&y.wireframe===!1,wt=!!y.normalMap,Jt=!!y.displacementMap,Qt=!!y.emissiveMap,_e=!!y.metalnessMap,ue=!!y.roughnessMap,xe=y.anisotropy>0,B=y.clearcoat>0,kt=y.diffuseRoughness>0,ne=y.dispersion>0,W=y.retroreflectivity>0,nt=y.iridescence>0,ke=y.sheen>0,Zt=y.transmission>0,le=xe&&!!y.anisotropyMap,P=B&&!!y.clearcoatMap,E=B&&!!y.clearcoatNormalMap,J=B&&!!y.clearcoatRoughnessMap,vt=kt&&!!y.diffuseRoughnessMap,mt=nt&&!!y.iridescenceMap,It=nt&&!!y.iridescenceThicknessMap,zt=ke&&!!y.sheenColorMap,ut=ke&&!!y.sheenRoughnessMap,ft=!!y.specularMap,Dt=!!y.specularColorMap,U=!!y.specularIntensityMap,dt=Zt&&!!y.transmissionMap,at=Zt&&!!y.thicknessMap,Nt=!!y.gradientMap,Tt=!!y.alphaMap,Rt=y.alphaTest>0,oe=!!y.alphaHash,Pe=!!y.extensions,Et=is;y.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Et=n.toneMapping);let fe=ct?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,me={shaderID:gt,shaderType:y.type,shaderName:y.name,vertexShader:Ht,fragmentShader:X,defines:y.defines,customVertexShaderID:bt,customFragmentShaderID:Lt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:et,batching:Oe,batchingColor:Oe&&O._colorsTexture!==null,instancing:xt,instancingColor:xt&&O.instanceColor!==null,instancingMorph:xt&&O.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ae,matcap:be,envMap:ge,envMapMode:ge&&$.mapping,envMapPMREM:ct,envMapMaxLod:ct?fe.length-1:null,envMapSize:ct?fe[0].width:null,aoMap:yt,lightMap:_t,bumpMap:Vt,normalMap:wt,displacementMap:Jt,emissiveMap:Qt,normalMapObjectSpace:wt&&y.normalMapType===bp,normalMapTangentSpace:wt&&y.normalMapType===No,packedNormalMap:wt&&y.normalMapType===No&&iM(y.normalMap.format),metalnessMap:_e,roughnessMap:ue,anisotropy:xe,anisotropyMap:le,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:J,diffuseRoughness:kt,diffuseRoughnessMap:vt,dispersion:ne,retroreflection:W,iridescence:nt,iridescenceMap:mt,iridescenceThicknessMap:It,sheen:ke,sheenColorMap:zt,sheenRoughnessMap:ut,specularMap:ft,specularColorMap:Dt,specularIntensityMap:U,transmission:Zt,transmissionMap:dt,thicknessMap:at,gradientMap:Nt,opaque:y.transparent===!1&&y.blending===ga&&y.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Rt,alphaHash:oe,combine:y.combine,mapUv:ae&&u(y.map.channel),aoMapUv:yt&&u(y.aoMap.channel),lightMapUv:_t&&u(y.lightMap.channel),bumpMapUv:Vt&&u(y.bumpMap.channel),normalMapUv:wt&&u(y.normalMap.channel),displacementMapUv:Jt&&u(y.displacementMap.channel),emissiveMapUv:Qt&&u(y.emissiveMap.channel),metalnessMapUv:_e&&u(y.metalnessMap.channel),roughnessMapUv:ue&&u(y.roughnessMap.channel),anisotropyMapUv:le&&u(y.anisotropyMap.channel),clearcoatMapUv:P&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:ut&&u(y.sheenRoughnessMap.channel),specularMapUv:ft&&u(y.specularMap.channel),specularColorMapUv:Dt&&u(y.specularColorMap.channel),specularIntensityMapUv:U&&u(y.specularIntensityMap.channel),transmissionMapUv:dt&&u(y.transmissionMap.channel),thicknessMapUv:at&&u(y.thicknessMap.channel),alphaMapUv:Tt&&u(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(wt||xe),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(ae||Tt),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ot,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Wt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:V.filter(ht=>ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:ae&&y.map.isVideoTexture===!0&&We.getTransfer(y.map.colorSpace)===je,decodeVideoTextureEmissive:Qt&&y.emissiveMap.isVideoTexture===!0&&We.getTransfer(y.emissiveMap.colorSpace)===je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===yi,flipSided:y.side===Cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&y.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function x(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)R.push(F),R.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(g(R,y),m(R,y),R.push(n.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function g(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapPMREM),y.push(R.envMapMaxLod),y.push(R.envMapSize),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.diffuseRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.numLightProbeGrids),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function m(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let R=f[y.type],F;if(R){let L=rs[R];F=Vp.clone(L.uniforms)}else F=y.uniforms;return F}function T(y,R){let F=h.get(R);return F!==void 0?++F.usedTimes:(F=new eM(n,R,y,s),c.push(F),h.set(R,F)),F}function S(y){if(--y.usedTimes===0){let R=c.indexOf(y);c[R]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function C(y){o.remove(y)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:M}}function rM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function aM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,x,g,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,u,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let T=o(f,u,p,x,g,m);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,u,p,x,g,m){let v=o(f,u,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||aM),i.length>1&&i.sort(u||cm),s.length>1&&s.sort(u||cm)}function d(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function oM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new hm,n.set(i,[a])):s>=r.length?(a=new hm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function lM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new re};break;case"SpotLight":e={position:new z,direction:new z,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function cM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hM=0;function uM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fM(n){let t=new lM,e=cM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Ze,a=new Ze;function o(c){let h=0,d=0,f=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,v=0,T=0,S=0,C=0,M=0,y=0,R=0,F=0,L=0;c.sort(uM);for(let V=0,K=c.length;V<K;V++){let k=c[V],Z=k.color,it=k.intensity,$=k.distance,gt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ks?gt=k.shadow.map.texture:gt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=Z.r*it,d+=Z.g*it,f+=Z.b*it;else if(k.isLightProbe){for(let et=0;et<9;et++)i.probe[et].addScaledVector(k.sh.coefficients[et],it);L++}else if(k.isSunLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let lt=k.shadow,ot=e.get(k);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),i.sunShadow[p]=ot,i.sunShadowMap[p]=gt;let Wt=lt.getViewportCount();for(let Ht=0;Ht<Wt;Ht++)i.sunShadowMatrix[x+Ht]=lt.getMatrix(Ht),i.sunShadowCascade[x+Ht]=lt._cascadeData[Ht];x+=Wt,p++}i.sun[u]=et,u++}else if(k.isDirectionalLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let lt=k.shadow,ot=e.get(k);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,i.directionalShadow[g]=ot,i.directionalShadowMap[g]=gt,i.directionalShadowMatrix[g]=k.shadow.matrix,C++}i.directional[g]=et,g++}else if(k.isSpotLight){let et=t.get(k);et.position.setFromMatrixPosition(k.matrixWorld),et.color.copy(Z).multiplyScalar(it),et.distance=$,et.coneCos=Math.cos(k.angle),et.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),et.decay=k.decay,i.spot[v]=et;let lt=k.shadow;if(k.map&&(i.spotLightMap[R]=k.map,R++,lt.updateMatrices(k),k.castShadow&&F++),i.spotLightMatrix[v]=lt.matrix,k.castShadow){let ot=e.get(k);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,i.spotShadow[v]=ot,i.spotShadowMap[v]=gt,y++}v++}else if(k.isRectAreaLight){let et=t.get(k);et.color.copy(Z).multiplyScalar(it),et.halfWidth.set(k.width*.5,0,0),et.halfHeight.set(0,k.height*.5,0),i.rectArea[T]=et,T++}else if(k.isPointLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),et.distance=k.distance,et.decay=k.decay,k.castShadow){let lt=k.shadow,ot=e.get(k);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,ot.shadowCameraNear=lt.camera.near,ot.shadowCameraFar=lt.camera.far,i.pointShadow[m]=ot,i.pointShadowMap[m]=gt,i.pointShadowMatrix[m]=k.shadow.matrix,M++}i.point[m]=et,m++}else if(k.isHemisphereLight){let et=t.get(k);et.skyColor.copy(k.color).multiplyScalar(it),et.groundColor.copy(k.groundColor).multiplyScalar(it),i.hemi[S]=et,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let O=i.hash;(O.sunLength!==u||O.directionalLength!==g||O.pointLength!==m||O.spotLength!==v||O.rectAreaLength!==T||O.hemiLength!==S||O.numSunShadows!==p||O.numDirectionalShadows!==C||O.numPointShadows!==M||O.numSpotShadows!==y||O.numSpotMaps!==R||O.numLightProbes!==L)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+R-F,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=L,O.sunLength=u,O.directionalLength=g,O.pointLength=m,O.spotLength=v,O.rectAreaLength=T,O.hemiLength=S,O.numSunShadows=p,O.numDirectionalShadows=C,O.numPointShadows=M,O.numSpotShadows=y,O.numSpotMaps=R,O.numLightProbes=L,i.version=hM++)}function l(c,h){let d=0,f=0,u=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let S=c[v];if(S.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let C=i.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(S.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let C=i.rectArea[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let C=i.point[u];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let C=i.hemi[g];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function um(n){let t=new fM(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new um(n),t.set(s,[o])):r>=a.length?(o=new um(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mM=`uniform sampler2D shadow_pass;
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
}`,gM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],xM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],fm=new Ze,ko=new z,Mf=new z;function yM(n,t,e){let i=new Hs,s=new St,r=new St,a=new dn,o=new uc,l=new fc,c={},h=e.maxTextureSize,d={[Zs]:Cn,[Cn]:Zs,[yi]:yi},f=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:pM,fragmentShader:mM}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new on;p.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let m=this.type;this.render=function(M,y,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===tp&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let F=n.getRenderTarget(),L=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),V=n.state;V.setBlending(vr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let K=m!==this.type;K&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Z=>Z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Z=M.length;k<Z;k++){let it=M[k],$=it.shadow;if($===void 0){Me("WebGLShadowMap:",it,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let gt=$.getFrameExtents();s.multiply(gt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,$.mapSize.y=r.y));let et=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=et,$.map===null||K===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ma){if(it.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new mi(s.x,s.y,{format:Ks,type:Bi,minFilter:ti,magFilter:ti,generateMipmaps:!1}),$.map.texture.name=it.name+".shadowMap",$.map.depthTexture=new bs(s.x,s.y,Ai),$.map.depthTexture.name=it.name+".shadowMapDepth",$.map.depthTexture.format=Ms,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=zn,$.map.depthTexture.magFilter=zn}else it.isPointLight?($.map=new Fo(s.x),$.map.depthTexture=new ao(s.x,zi)):($.map=new mi(s.x,s.y),$.map.depthTexture=new bs(s.x,s.y,zi)),$.map.depthTexture.name=it.name+".shadowMap",$.map.depthTexture.format=Ms,this.type===_r?($.map.depthTexture.compareFunction=et?af:rf,$.map.depthTexture.minFilter=ti,$.map.depthTexture.magFilter=ti):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=zn,$.map.depthTexture.magFilter=zn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let lt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();it.isPointLight!==!0&&$.updateMatrices(it,R);let ot=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let Wt=0;Wt<lt;Wt++){let Ht=$.getCamera(Wt);if(it.isPointLight){let X=$.camera,bt=$.matrix,Lt=it.distance||X.far;Lt!==X.far&&(X.far=Lt,X.updateProjectionMatrix()),ko.setFromMatrixPosition(it.matrixWorld),X.position.copy(ko),Mf.copy(X.position),Mf.add(gM[Wt]),X.up.copy(xM[Wt]),X.lookAt(Mf),X.updateMatrixWorld(),bt.makeTranslation(-ko.x,-ko.y,-ko.z),fm.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),$._frustum.setFromProjectionMatrix(fm,X.coordinateSystem,X.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Wt),n.clear();else{Wt===0&&(n.setRenderTarget($.map),n.clear());let X=$.getViewport(Wt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),V.viewport(a)}i=$.getFrustum(Wt),S(y,R,Ht,it,ot,this.type)}$.isPointLightShadow!==!0&&this.type===ma&&v($,R),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,L,O)};function v(M,y){let R=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new mi(s.x,s.y,{format:Ks,type:Bi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(y,null,R,f,x,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(y,null,R,u,x,null)}function T(M,y,R,F){let L=null,O=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)L=O;else if(L=R.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let V=L.uuid,K=y.uuid,k=c[V];k===void 0&&(k={},c[V]=k);let Z=k[K];Z===void 0&&(Z=L.clone(),k[K]=Z,y.addEventListener("dispose",C)),L=Z}if(L.visible=y.visible,L.wireframe=y.wireframe,F===ma?L.side=y.shadowSide!==null?y.shadowSide:y.side:L.side=y.shadowSide!==null?y.shadowSide:d[y.side],L.alphaMap=y.alphaMap,L.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,R.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let V=n.properties.get(L);V.light=R}return L}function S(M,y,R,F,L,O){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===ma)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let k=t.update(M),Z=M.material;if(Array.isArray(Z)){let it=k.groups;for(let $=0,gt=it.length;$<gt;$++){let et=it[$],lt=Z[et.materialIndex];if(lt&&lt.visible){let ot=T(M,lt,F,O);M.onBeforeShadow(n,M,y,R,k,ot,et),n.renderBufferDirect(R,null,k,ot,M,et),M.onAfterShadow(n,M,y,R,k,ot,et)}}}else if(Z.visible){let it=T(M,Z,F,O);M.onBeforeShadow(n,M,y,R,k,it,null),n.renderBufferDirect(R,null,k,it,M,null),M.onAfterShadow(n,M,y,R,k,it,null)}}let K=M.children;for(let k=0,Z=K.length;k<Z;k++)S(K[k],y,R,F,L,O)}function C(M){M.target.removeEventListener("dispose",C);for(let R in c){let F=c[R],L=M.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function _M(n,t){function e(){let U=!1,dt=new dn,at=null,Nt=new dn(0,0,0,0);return{setMask:function(Tt){at!==Tt&&!U&&(n.colorMask(Tt,Tt,Tt,Tt),at=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,Rt,oe,Pe,Et){Et===!0&&(Tt*=Pe,Rt*=Pe,oe*=Pe),dt.set(Tt,Rt,oe,Pe),Nt.equals(dt)===!1&&(n.clearColor(Tt,Rt,oe,Pe),Nt.copy(dt))},reset:function(){U=!1,at=null,Nt.set(-1,0,0,0)}}}function i(){let U=!1,dt=!1,at=null,Nt=null,Tt=null;return{setReversed:function(Rt){if(dt!==Rt){let oe=t.get("EXT_clip_control");Rt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),dt=Rt;let Pe=Tt;Tt=null,this.setClear(Pe)}},getReversed:function(){return dt},setTest:function(Rt){Rt?Ot(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(Rt){at!==Rt&&!U&&(n.depthMask(Rt),at=Rt)},setFunc:function(Rt){if(dt&&(Rt=Dp[Rt]),Nt!==Rt){switch(Rt){case Wl:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case ql:n.depthFunc(n.EQUAL);break;case Zl:n.depthFunc(n.GEQUAL);break;case Kl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=Rt}},setLocked:function(Rt){U=Rt},setClear:function(Rt){Tt!==Rt&&(Tt=Rt,dt&&(Rt=1-Rt),n.clearDepth(Rt))},reset:function(){U=!1,at=null,Nt=null,Tt=null,dt=!1}}}function s(){let U=!1,dt=null,at=null,Nt=null,Tt=null,Rt=null,oe=null,Pe=null,Et=null;return{setTest:function(fe){U||(fe?Ot(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(fe){dt!==fe&&!U&&(n.stencilMask(fe),dt=fe)},setFunc:function(fe,me,ht){(at!==fe||Nt!==me||Tt!==ht)&&(n.stencilFunc(fe,me,ht),at=fe,Nt=me,Tt=ht)},setOp:function(fe,me,ht){(Rt!==fe||oe!==me||Pe!==ht)&&(n.stencilOp(fe,me,ht),Rt=fe,oe=me,Pe=ht)},setLocked:function(fe){U=fe},setClear:function(fe){Et!==fe&&(n.clearStencil(fe),Et=fe)},reset:function(){U=!1,dt=null,at=null,Nt=null,Tt=null,Rt=null,oe=null,Pe=null,Et=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],x=null,g=!1,m=null,v=null,T=null,S=null,C=null,M=null,y=null,R=new re(0,0,0),F=0,L=!1,O=null,V=null,K=null,k=null,Z=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,gt=0,et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(et)[1]),$=gt>=1):et.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),$=gt>=2);let lt=null,ot={},Wt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),X=new dn().fromArray(Wt),bt=new dn().fromArray(Ht);function Lt(U,dt,at,Nt){let Tt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(U,Rt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let oe=0;oe<at;oe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(dt+oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Rt}let ee={};ee[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ot(n.DEPTH_TEST),a.setFunc(Jr),Vt(!1),wt(zu),Ot(n.CULL_FACE),yt(vr);function Ot(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function xt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Oe(U,dt){return f[U]!==dt?(n.bindFramebuffer(U,dt),f[U]=dt,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=dt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function ae(U,dt){let at=p,Nt=!1;if(U){at=u.get(dt),at===void 0&&(at=[],u.set(dt,at));let Tt=U.textures;if(at.length!==Tt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,oe=Tt.length;Rt<oe;Rt++)at[Rt]=n.COLOR_ATTACHMENT0+Rt;at.length=Tt.length,Nt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(at)}function be(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let ge={[Mr]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};ge[sp]=n.MIN,ge[rp]=n.MAX;let ct={[ap]:n.ZERO,[op]:n.ONE,[lp]:n.SRC_COLOR,[Vu]:n.SRC_ALPHA,[pp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[hp]:n.DST_ALPHA,[cp]:n.ONE_MINUS_SRC_COLOR,[Wu]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[up]:n.ONE_MINUS_DST_ALPHA,[mp]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[xp]:n.CONSTANT_ALPHA,[yp]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(U,dt,at,Nt,Tt,Rt,oe,Pe,Et,fe){if(U===vr){g===!0&&(xt(n.BLEND),g=!1);return}if(g===!1&&(Ot(n.BLEND),g=!0),U!==ep){if(U!==m||fe!==L){if((v!==Mr||C!==Mr)&&(n.blendEquation(n.FUNC_ADD),v=Mr,C=Mr),fe)switch(U){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bu:n.blendFunc(n.ONE,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ve("WebGLState: Invalid blending: ",U);break}else switch(U){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gu:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",U);break}T=null,S=null,M=null,y=null,R.set(0,0,0),F=0,m=U,L=fe}return}Tt=Tt||dt,Rt=Rt||at,oe=oe||Nt,(dt!==v||Tt!==C)&&(n.blendEquationSeparate(ge[dt],ge[Tt]),v=dt,C=Tt),(at!==T||Nt!==S||Rt!==M||oe!==y)&&(n.blendFuncSeparate(ct[at],ct[Nt],ct[Rt],ct[oe]),T=at,S=Nt,M=Rt,y=oe),(Pe.equals(R)===!1||Et!==F)&&(n.blendColor(Pe.r,Pe.g,Pe.b,Et),R.copy(Pe),F=Et),m=U,L=!1}function _t(U,dt){U.side===yi?xt(n.CULL_FACE):Ot(n.CULL_FACE);let at=U.side===Cn;dt&&(at=!at),Vt(at),U.blending===ga&&U.transparent===!1?yt(vr):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Nt=U.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Qt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ot(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function wt(U){U!==jd?(Ot(n.CULL_FACE),U!==V&&(U===zu?n.cullFace(n.BACK):U===Qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),V=U}function Jt(U){U!==K&&($&&n.lineWidth(U),K=U)}function Qt(U,dt,at){U?(Ot(n.POLYGON_OFFSET_FILL),(k!==dt||Z!==at)&&(k=dt,Z=at,a.getReversed()&&(dt=-dt,at=-at),n.polygonOffset(dt,at))):xt(n.POLYGON_OFFSET_FILL)}function _e(U){U?Ot(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function ue(U){U===void 0&&(U=n.TEXTURE0+it-1),lt!==U&&(n.activeTexture(U),lt=U)}function xe(U,dt,at){at===void 0&&(lt===null?at=n.TEXTURE0+it-1:at=lt);let Nt=ot[at];Nt===void 0&&(Nt={type:void 0,texture:void 0},ot[at]=Nt),(Nt.type!==U||Nt.texture!==dt)&&(lt!==at&&(n.activeTexture(at),lt=at),n.bindTexture(U,dt||ee[U]),Nt.type=U,Nt.texture=dt)}function B(){let U=ot[lt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function kt(){try{n.compressedTexImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function W(){try{n.texSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function nt(){try{n.texSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function le(){try{n.texStorage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function E(){try{n.texImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function J(){try{n.texImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function vt(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function mt(U,dt){d[U]!==dt&&(n.pixelStorei(U,dt),d[U]=dt)}function It(U){X.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function zt(U){bt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function ut(U,dt){let at=c.get(dt);at===void 0&&(at=new WeakMap,c.set(dt,at));let Nt=at.get(U);Nt===void 0&&(Nt=n.getUniformBlockIndex(dt,U.name),n.uniformBlockBinding(dt,Nt,Nt),at.set(U,Nt))}function ft(U,dt,at){let Tt=c.get(dt).get(U);l[Tt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,at),l[Tt]=at)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},lt=null,ot={},f={},l={},u=new WeakMap,p=[],x=null,g=!1,m=null,v=null,T=null,S=null,C=null,M=null,y=null,R=new re(0,0,0),F=0,L=!1,O=null,V=null,K=null,k=null,Z=null,X.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ot,disable:xt,bindFramebuffer:Oe,drawBuffers:ae,useProgram:be,setBlending:yt,setMaterial:_t,setFlipSided:Vt,setCullFace:wt,setLineWidth:Jt,setPolygonOffset:Qt,setScissorTest:_e,activeTexture:ue,bindTexture:xe,unbindTexture:B,compressedTexImage2D:kt,compressedTexImage3D:ne,texImage2D:E,texImage3D:J,pixelStorei:mt,getParameter:vt,updateUBOMapping:ut,uniformBlockBinding:ft,texStorage2D:le,texStorage3D:P,texSubImage2D:W,texSubImage3D:nt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Zt,scissor:It,viewport:zt,reset:Dt}}function vM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):Ja("canvas")}function v(P,E,J){let vt=1,mt=le(P);if((mt.width>J||mt.height>J)&&(vt=J/Math.max(mt.width,mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let It=Math.floor(vt*mt.width),zt=Math.floor(vt*mt.height);f===void 0&&(f=m(It,zt));let ut=E?m(It,zt):f;return ut.width=It,ut.height=zt,ut.getContext("2d").drawImage(P,0,0,It,zt),Me("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+It+"x"+zt+")."),ut}else return"data"in P&&Me("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function T(P){return P.generateMipmaps}function S(P){n.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,E,J,vt,mt,It=!1){if(P!==null){if(n[P]!==void 0)return n[P];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let zt;vt&&(zt=t.get("EXT_texture_norm16"),zt||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=E;if(E===n.RED&&(J===n.FLOAT&&(ut=n.R32F),J===n.HALF_FLOAT&&(ut=n.R16F),J===n.UNSIGNED_BYTE&&(ut=n.R8),J===n.UNSIGNED_SHORT&&zt&&(ut=zt.R16_EXT),J===n.SHORT&&zt&&(ut=zt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.R8UI),J===n.UNSIGNED_SHORT&&(ut=n.R16UI),J===n.UNSIGNED_INT&&(ut=n.R32UI),J===n.BYTE&&(ut=n.R8I),J===n.SHORT&&(ut=n.R16I),J===n.INT&&(ut=n.R32I)),E===n.RG&&(J===n.FLOAT&&(ut=n.RG32F),J===n.HALF_FLOAT&&(ut=n.RG16F),J===n.UNSIGNED_BYTE&&(ut=n.RG8),J===n.UNSIGNED_SHORT&&zt&&(ut=zt.RG16_EXT),J===n.SHORT&&zt&&(ut=zt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RG8UI),J===n.UNSIGNED_SHORT&&(ut=n.RG16UI),J===n.UNSIGNED_INT&&(ut=n.RG32UI),J===n.BYTE&&(ut=n.RG8I),J===n.SHORT&&(ut=n.RG16I),J===n.INT&&(ut=n.RG32I)),E===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),J===n.UNSIGNED_INT&&(ut=n.RGB32UI),J===n.BYTE&&(ut=n.RGB8I),J===n.SHORT&&(ut=n.RGB16I),J===n.INT&&(ut=n.RGB32I)),E===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),J===n.UNSIGNED_INT&&(ut=n.RGBA32UI),J===n.BYTE&&(ut=n.RGBA8I),J===n.SHORT&&(ut=n.RGBA16I),J===n.INT&&(ut=n.RGBA32I)),E===n.RGB&&(J===n.UNSIGNED_SHORT&&zt&&(ut=zt.RGB16_EXT),J===n.SHORT&&zt&&(ut=zt.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ut=n.R11F_G11F_B10F)),E===n.RGBA){let ft=It?Ka:We.getTransfer(mt);J===n.FLOAT&&(ut=n.RGBA32F),J===n.HALF_FLOAT&&(ut=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ut=ft===je?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&zt&&(ut=zt.RGBA16_EXT),J===n.SHORT&&zt&&(ut=zt.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function y(P,E){let J;return P?E===null||E===zi||E===br?J=n.DEPTH24_STENCIL8:E===Ai?J=n.DEPTH32F_STENCIL8:E===ya&&(J=n.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zi||E===br?J=n.DEPTH_COMPONENT24:E===Ai?J=n.DEPTH_COMPONENT32F:E===ya&&(J=n.DEPTH_COMPONENT16),J}function R(P,E){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==zn&&P.minFilter!==ti?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function F(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function L(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function O(P){K(P.target)}function V(P){k(P.target)}function K(P){P.removeEventListener("dispose",O),L(P),it(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function k(P){P.removeEventListener("dispose",V),L(P),gt(P)}function Z(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):K(E))}p.clear(),d.clear()}function it(P){let E=i.get(P);if(E.__webglInit===void 0)return;let J=P.source,vt=u.get(J);if(vt){let mt=vt[E.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&$(P),Object.keys(vt).length===0&&u.delete(J)}i.remove(P)}function $(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let J=P.source,vt=u.get(J);delete vt[E.__cacheKey],a.memory.textures--}function gt(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let J=P.depthTexture;if(J&&J.renderTarget===P&&K(J),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let It=0;It<E.__webglFramebuffer[mt].length;It++)n.deleteFramebuffer(E.__webglFramebuffer[mt][It]);else n.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)n.deleteFramebuffer(E.__webglFramebuffer[mt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let vt=P.textures;for(let mt=0,It=vt.length;mt<It;mt++){let zt=i.get(vt[mt]);zt.__webglTexture&&(n.deleteTexture(zt.__webglTexture),a.memory.textures--),i.remove(vt[mt])}i.remove(P)}let et=0;function lt(){et=0}function ot(){return et}function Wt(P){et=P}function Ht(){let P=et;return P>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,P}function X(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function bt(P,E){let J=i.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let vt=P.image;if(vt===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(J,P,E);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+E)}function Lt(P,E){let J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){_t(J,P,E);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+E)}function ee(P,E){let J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){_t(J,P,E);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+E)}function Ot(P,E){let J=i.get(P);if(P.version>0&&J.__version!==P.version){Vt(J,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+E)}let xt={[$r]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[$l]:n.MIRRORED_REPEAT},Oe={[zn]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[Rc]:n.LINEAR_MIPMAP_NEAREST,[As]:n.LINEAR_MIPMAP_LINEAR},ae={[Tp]:n.NEVER,[of]:n.ALWAYS,[Ap]:n.LESS,[rf]:n.LEQUAL,[wp]:n.EQUAL,[af]:n.GEQUAL,[Rp]:n.GREATER,[Cp]:n.NOTEQUAL};function be(P,E){if(E.type===Ai&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ti||E.magFilter===Rc||E.magFilter===wo||E.magFilter===As||E.minFilter===ti||E.minFilter===Rc||E.minFilter===wo||E.minFilter===As)&&Me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,xt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,xt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,xt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Oe[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Oe[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ae[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zn||E.minFilter!==wo&&E.minFilter!==As||E.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ge(P,E){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",O),F(E));let vt=E.source,mt=u.get(vt);mt===void 0&&(mt={},u.set(vt,mt));let It=X(E);if(It!==P.__cacheKey){mt[It]===void 0&&(mt[It]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),mt[It].usedTimes++;let zt=mt[P.__cacheKey];zt!==void 0&&(mt[P.__cacheKey].usedTimes--,zt.usedTimes===0&&$(E)),P.__cacheKey=It,P.__webglTexture=mt[It].texture}return J}function ct(P,E,J){return Math.floor(Math.floor(P/J)/E)}function yt(P,E,J,vt){let It=P.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,J,vt,E.data);else{It.sort((U,dt)=>U.start-dt.start);let zt=0;for(let U=1;U<It.length;U++){let dt=It[zt],at=It[U],Nt=dt.start+dt.count,Tt=ct(at.start,E.width,4),Rt=ct(dt.start,E.width,4);at.start<=Nt+1&&Tt===Rt&&ct(at.start+at.count-1,E.width,4)===Tt?dt.count=Math.max(dt.count,at.start+at.count-dt.start):(++zt,It[zt]=at)}It.length=zt+1;let ut=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let U=0,dt=It.length;U<dt;U++){let at=It[U],Nt=Math.floor(at.start/4),Tt=Math.ceil(at.count/4),Rt=Nt%E.width,oe=Math.floor(Nt/E.width),Pe=Tt,Et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,oe),e.texSubImage2D(n.TEXTURE_2D,0,Rt,oe,Pe,Et,J,vt,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ut),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function _t(P,E,J){let vt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(vt=n.TEXTURE_3D);let mt=ge(P,E),It=E.source;e.bindTexture(vt,P.__webglTexture,n.TEXTURE0+J);let zt=i.get(It);if(It.version!==zt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Et=We.getPrimaries(We.workingColorSpace),fe=E.colorSpace===Rs?null:We.getPrimaries(E.colorSpace),me=E.colorSpace===Rs||Et===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ft=v(E.image,!1,s.maxTextureSize);ft=Zt(E,ft);let Dt=r.convert(E.format,E.colorSpace),U=r.convert(E.type),dt=M(E.internalFormat,Dt,U,E.normalized,E.colorSpace,E.isVideoTexture);be(vt,E);let at,Nt=E.mipmaps,Tt=E.isVideoTexture!==!0,Rt=zt.__version===void 0||mt===!0,oe=It.dataReady,Pe=R(E,ft);if(E.isDepthTexture)dt=y(E.format===ws,E.type),Rt&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,dt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,dt,ft.width,ft.height,0,Dt,U,null));else if(E.isDataTexture)if(Nt.length>0){Tt&&Rt&&e.texStorage2D(n.TEXTURE_2D,Pe,dt,Nt[0].width,Nt[0].height);for(let Et=0,fe=Nt.length;Et<fe;Et++)at=Nt[Et],Tt?oe&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,at.width,at.height,Dt,U,at.data):e.texImage2D(n.TEXTURE_2D,Et,dt,at.width,at.height,0,Dt,U,at.data);E.generateMipmaps=!1}else Tt?(Rt&&e.texStorage2D(n.TEXTURE_2D,Pe,dt,ft.width,ft.height),oe&&yt(E,ft,Dt,U)):e.texImage2D(n.TEXTURE_2D,0,dt,ft.width,ft.height,0,Dt,U,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Tt&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,dt,Nt[0].width,Nt[0].height,ft.depth);for(let Et=0,fe=Nt.length;Et<fe;Et++)if(at=Nt[Et],E.format!==Gi)if(Dt!==null)if(Tt){if(oe)if(E.layerUpdates.size>0){let me=pf(at.width,at.height,E.format,E.type);for(let ht of E.layerUpdates){let $e=at.data.subarray(ht*me/at.data.BYTES_PER_ELEMENT,(ht+1)*me/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,ht,at.width,at.height,1,Dt,$e)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,at.width,at.height,ft.depth,Dt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,dt,at.width,at.height,ft.depth,0,at.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?oe&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,at.width,at.height,ft.depth,Dt,U,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,dt,at.width,at.height,ft.depth,0,Dt,U,at.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Tt&&Rt&&e.texStorage2D(n.TEXTURE_2D,Pe,dt,Nt[0].width,Nt[0].height);for(let Et=0,fe=Nt.length;Et<fe;Et++)at=Nt[Et],E.format!==Gi?Dt!==null?Tt?oe&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,at.width,at.height,Dt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,dt,at.width,at.height,0,at.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?oe&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,at.width,at.height,Dt,U,at.data):e.texImage2D(n.TEXTURE_2D,Et,dt,at.width,at.height,0,Dt,U,at.data)}else if(E.isDataArrayTexture)if(Tt){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,dt,ft.width,ft.height,ft.depth),oe)if(E.layerUpdates.size>0){let Et=pf(ft.width,ft.height,E.format,E.type);for(let fe of E.layerUpdates){let me=ft.data.subarray(fe*Et/ft.data.BYTES_PER_ELEMENT,(fe+1)*Et/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,ft.width,ft.height,1,Dt,U,me)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Dt,U,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,dt,ft.width,ft.height,ft.depth,0,Dt,U,ft.data);else if(E.isData3DTexture)Tt?(Rt&&e.texStorage3D(n.TEXTURE_3D,Pe,dt,ft.width,ft.height,ft.depth),oe&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Dt,U,ft.data)):e.texImage3D(n.TEXTURE_3D,0,dt,ft.width,ft.height,ft.depth,0,Dt,U,ft.data);else if(E.isFramebufferTexture){if(Rt)if(Tt)e.texStorage2D(n.TEXTURE_2D,Pe,dt,ft.width,ft.height);else{let Et=ft.width,fe=ft.height;for(let me=0;me<Pe;me++)e.texImage2D(n.TEXTURE_2D,me,dt,Et,fe,0,Dt,U,null),Et>>=1,fe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let Et=n.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),ft.parentNode!==Et){Et.appendChild(ft),d.add(E),Et.onpaint=fe=>{let me=fe.changedElements;for(let ht of d)me.includes(ht.image)&&(ht.needsUpdate=!0)},Et.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ft);else{let me=n.RGBA,ht=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,me,ht,$e,ft)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Tt&&Rt){let Et=le(Nt[0]);e.texStorage2D(n.TEXTURE_2D,Pe,dt,Et.width,Et.height)}for(let Et=0,fe=Nt.length;Et<fe;Et++)at=Nt[Et],Tt?oe&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,Dt,U,at):e.texImage2D(n.TEXTURE_2D,Et,dt,Dt,U,at);E.generateMipmaps=!1}else if(Tt){if(Rt){let Et=le(ft);e.texStorage2D(n.TEXTURE_2D,Pe,dt,Et.width,Et.height)}oe&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,U,ft)}else e.texImage2D(n.TEXTURE_2D,0,dt,Dt,U,ft);T(E)&&E.mipmapsAutoUpdate===!0&&S(vt),zt.__version=It.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Vt(P,E,J){if(E.image.length!==6)return;let vt=ge(P,E),mt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+J);let It=i.get(mt);if(mt.version!==It.__version||vt===!0){e.activeTexture(n.TEXTURE0+J);let zt=We.getPrimaries(We.workingColorSpace),ut=E.colorSpace===Rs?null:We.getPrimaries(E.colorSpace),ft=E.colorSpace===Rs||zt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,dt=[];for(let ht=0;ht<6;ht++)!Dt&&!U?dt[ht]=v(E.image[ht],!0,s.maxCubemapSize):dt[ht]=U?E.image[ht].image:E.image[ht],dt[ht]=Zt(E,dt[ht]);let at=dt[0],Nt=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),Rt=M(E.internalFormat,Nt,Tt,E.normalized,E.colorSpace),oe=E.isVideoTexture!==!0,Pe=It.__version===void 0||vt===!0,Et=mt.dataReady,fe=R(E,at);be(n.TEXTURE_CUBE_MAP,E);let me;if(E.isDepthTexture){if(Rt=y(E.format===ws,E.type),Pe)if(oe)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Rt,at.width,at.height);else for(let ht=0;ht<6;ht++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Rt,at.width,at.height,0,Nt,Tt,null)}else if(Dt){oe&&Pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Rt,at.width,at.height);for(let ht=0;ht<6;ht++){me=dt[ht].mipmaps;for(let $e=0;$e<me.length;$e++){let Mn=me[$e];E.format!==Gi?Nt!==null?oe?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$e,0,0,Mn.width,Mn.height,Nt,Mn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$e,Rt,Mn.width,Mn.height,0,Mn.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$e,0,0,Mn.width,Mn.height,Nt,Tt,Mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$e,Rt,Mn.width,Mn.height,0,Nt,Tt,Mn.data)}}}else{if(me=E.mipmaps,oe&&Pe){me.length>0&&fe++;let ht=le(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Rt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(U){oe?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,dt[ht].width,dt[ht].height,Nt,Tt,dt[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Rt,dt[ht].width,dt[ht].height,0,Nt,Tt,dt[ht].data);for(let $e=0;$e<me.length;$e++){let Yi=me[$e].image[ht].image;oe?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$e+1,0,0,Yi.width,Yi.height,Nt,Tt,Yi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$e+1,Rt,Yi.width,Yi.height,0,Nt,Tt,Yi.data)}}else{oe?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Nt,Tt,dt[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Rt,Nt,Tt,dt[ht]);for(let $e=0;$e<me.length;$e++){let Mn=me[$e];oe?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$e+1,0,0,Nt,Tt,Mn.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$e+1,Rt,Nt,Tt,Mn.image[ht])}}}T(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),It.__version=mt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function wt(P,E,J,vt,mt,It){let zt=r.convert(J.format,J.colorSpace),ut=r.convert(J.type),ft=M(J.internalFormat,zt,ut,J.normalized,J.colorSpace),Dt=i.get(E),U=i.get(J);if(U.__renderTarget=E,!Dt.__hasExternalTextures){let dt=Math.max(1,E.width>>It),at=Math.max(1,E.height>>It);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,It,ft,dt,at,E.depth,0,zt,ut,null):e.texImage2D(mt,It,ft,dt,at,0,zt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),nt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,mt,U.__webglTexture,0,W(E)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,mt,U.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(P,E,J){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let vt=E.depthTexture,mt=vt&&vt.isDepthTexture?vt.type:null,It=y(E.stencilBuffer,mt),zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;nt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W(E),It,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,W(E),It,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,It,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,P)}else{let vt=E.textures;for(let mt=0;mt<vt.length;mt++){let It=vt[mt],zt=r.convert(It.format,It.colorSpace),ut=r.convert(It.type),ft=M(It.internalFormat,zt,ut,It.normalized,It.colorSpace);nt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W(E),ft,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,W(E),ft,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ft,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(P,E,J){let vt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(E.depthTexture);mt.__renderTarget=E;let It=vt?E.depthTexture.image[0]:E.depthTexture.image;(!mt.__webglTexture||It.width!==E.width||It.height!==E.height)&&(It.width=E.width,It.height=E.height,E.depthTexture.needsUpdate=!0),vt?Ot(E.depthTexture,0):bt(E.depthTexture,0);let zt=mt.__webglTexture,ut=W(E),ft=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Dt=E.depthTexture.format===ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ms)nt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,ft,zt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,ft,zt,0);else if(E.depthTexture.format===ws)nt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,ft,zt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,ft,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(P){let E=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let vt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),vt){let mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,vt.removeEventListener("dispose",mt)};vt.addEventListener("dispose",mt),E.__depthDisposeCallback=mt}E.__boundDepthTexture=vt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let vt=0;vt<6;vt++)Qt(E.__webglFramebuffer[vt],P,vt);else P.texture.mipmaps.length>0?Qt(E.__webglFramebuffer[0],P,0):Qt(E.__webglFramebuffer,P,0);else if(J){E.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[vt]),E.__webglDepthbuffer[vt]===void 0)E.__webglDepthbuffer[vt]=n.createRenderbuffer(),Jt(E.__webglDepthbuffer[vt],P,!1);else{let mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=E.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,It)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Jt(E.__webglDepthbuffer,P,!1);else{let mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(P,E,J){let vt=i.get(P);E!==void 0&&wt(vt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&_e(P)}function xe(P){let E=P.texture,J=i.get(P),vt=i.get(E);P.addEventListener("dispose",V),F(P);let mt=P.textures,It=P.isWebGLCubeRenderTarget===!0,zt=mt.length>1;if(zt||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=E.version,a.memory.textures++),It){J.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps.length>0){J.__webglFramebuffer[ut]=[];for(let ft=0;ft<E.mipmaps.length;ft++)J.__webglFramebuffer[ut][ft]=n.createFramebuffer()}else J.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(E.mipmaps.length>0){J.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)J.__webglFramebuffer[ut]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(zt)for(let ut=0,ft=mt.length;ut<ft;ut++){let Dt=i.get(mt[ut]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&nt(P)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ut=0;ut<mt.length;ut++){let ft=mt[ut];J.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ut]);let Dt=r.convert(ft.format,ft.colorSpace),U=r.convert(ft.type),dt=M(ft.internalFormat,Dt,U,ft.normalized,ft.colorSpace,P.isXRRenderTarget===!0),at=W(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,dt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,J.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(J.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),be(n.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)wt(J.__webglFramebuffer[ut][ft],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft);else wt(J.__webglFramebuffer[ut],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);T(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let ut=0,ft=mt.length;ut<ft;ut++){let Dt=mt[ut],U=i.get(Dt),dt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,U.__webglTexture),be(dt,Dt),wt(J.__webglFramebuffer,P,Dt,n.COLOR_ATTACHMENT0+ut,dt,0),T(Dt)&&S(dt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,vt.__webglTexture),be(ut,E),E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)wt(J.__webglFramebuffer[ft],P,E,n.COLOR_ATTACHMENT0,ut,ft);else wt(J.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ut,0);T(E)?S(ut):E.mipmaps.length>0&&n.texParameteri(ut,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&_e(P)}function B(P){let E=P.textures;for(let J=0,vt=E.length;J<vt;J++){let mt=E[J];if(T(mt)&&mt.mipmapsAutoUpdate===!0){let It=C(P),zt=i.get(mt).__webglTexture;e.bindTexture(It,zt),S(It),e.unbindTexture()}}}let kt=[];function ne(P){if(P.samples>0){if(nt(P)===!1){let E=P.textures,J=P.width,vt=P.height,mt=n.COLOR_BUFFER_BIT,It=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(P),ut=E.length>1;if(ut)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Dt]);let U=i.get(E[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,J,vt,0,0,J,vt,mt,n.NEAREST),l===!0&&(kt.length=0,kt.push(n.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&kt.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Dt]);let U=i.get(E[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function W(P){return Math.min(s.maxSamples,P.samples)}function nt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ke(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Zt(P,E){let J=P.colorSpace,vt=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Za&&J!==Rs&&(We.getTransfer(J)===je?(vt!==Gi||mt!==ai)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",J)),E}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=lt,this.getTextureUnits=ot,this.setTextureUnits=Wt,this.setTexture2D=bt,this.setTexture2DArray=Lt,this.setTexture3D=ee,this.setTextureCube=Ot,this.rebindTextures=ue,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=nt,this.dispose=Z}function MM(n,t){function e(i,s=Rs){let r,a=We.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ju)return n.BYTE;if(i===Qu)return n.SHORT;if(i===ya)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===Bi)return n.HALF_FLOAT;if(i===nf)return n.ALPHA;if(i===sf)return n.RGB;if(i===Gi)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===Nc)return n.RG_INTEGER;if(i===kc)return n.RGBA_INTEGER;if(i===Ro||i===Co||i===Io||i===Po)if(a===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uc||i===Fc||i===Oc||i===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===Gc||i===Hc||i===Vc||i===Wc||i===Lo||i===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bc||i===Gc)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hc)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vc)return r.COMPRESSED_R11_EAC;if(i===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Lo)return r.COMPRESSED_RG11_EAC;if(i===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yc||i===qc||i===Zc||i===Kc||i===Jc||i===$c||i===jc||i===Qc||i===th||i===eh||i===nh||i===ih||i===sh||i===rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yc)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===th)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ah||i===oh||i===lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ah)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===hh||i===Do||i===uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bM=`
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

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ns({vertexShader:SM,fragmentShader:bM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cf=class extends Qi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new Rf,m={},v=e.getContextAttributes(),T=null,S=null,C=[],M=[],y=new St,R=null,F=null,L=new On;L.viewport=new dn;let O=new On;O.viewport=new dn;let V=[L,O],K=new bc,k=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let bt=C[X];return bt===void 0&&(bt=new na,C[X]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(X){let bt=C[X];return bt===void 0&&(bt=new na,C[X]=bt),bt.getGripSpace()},this.getHand=function(X){let bt=C[X];return bt===void 0&&(bt=new na,C[X]=bt),bt.getHandSpace()};function it(X){let bt=M.indexOf(X.inputSource);if(bt===-1)return;let Lt=C[bt];Lt!==void 0&&(Lt.update(X.inputSource,X.frame,c||a),Lt.dispatchEvent({type:X.type,data:X.inputSource}))}function $(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",gt);for(let X=0;X<C.length;X++){let bt=M[X];bt!==null&&(M[X]=null,C[X].disconnect(bt))}k=null,Z=null,g.reset();for(let X in m)delete m[X];if(t.setRenderTarget(T),u=null,f=null,d=null,s=null,S=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(y.width,y.height,!1),F!==null){let X=F.camera;X.fov=F.fov,X.zoom=F.zoom,X.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",$),s.addEventListener("inputsourceschange",gt),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,ee=null,Ot=null;v.depth&&(Ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=v.stencil?ws:Ms,ee=v.stencil?br:zi);let xt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new mi(f.textureWidth,f.textureHeight,{format:Gi,type:ai,depthTexture:new bs(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new mi(u.framebufferWidth,u.framebufferHeight,{format:Gi,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function gt(X){for(let bt=0;bt<X.removed.length;bt++){let Lt=X.removed[bt],ee=M.indexOf(Lt);ee>=0&&(M[ee]=null,C[ee].disconnect(Lt))}for(let bt=0;bt<X.added.length;bt++){let Lt=X.added[bt],ee=M.indexOf(Lt);if(ee===-1){for(let xt=0;xt<C.length;xt++)if(xt>=M.length){M.push(Lt),ee=xt;break}else if(M[xt]===null){M[xt]=Lt,ee=xt;break}if(ee===-1)break}let Ot=C[ee];Ot&&Ot.connect(Lt)}}function et(X,bt){bt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(bt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let bt=X.near,Lt=X.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Lt=g.depthFar)),K.near=O.near=L.near=bt,K.far=O.far=L.far=Lt,(k!==K.near||Z!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),k=K.near,Z=K.far),K.layers.mask=X.layers.mask|6,L.layers.mask=K.layers.mask&-5,O.layers.mask=K.layers.mask&-3;let ee=X.parent,Ot=K.cameras;et(K,ee);for(let xt=0;xt<Ot.length;xt++)et(Ot[xt],ee);K.projectionMatrix.copy(L.projectionMatrix),K.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&X.isPerspectiveCamera&&(F={camera:X,fov:X.fov,zoom:X.zoom}),lt(X,K,ee)};function lt(X,bt,Lt){Lt===null?X.matrix.copy(bt.matrixWorld):(X.matrix.copy(Lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(bt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(bt.projectionMatrix),X.projectionMatrixInverse.copy(bt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ql*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(X){return m[X]};let ot=null;function Wt(X,bt){if(h=bt.getViewerPose(c||a),p=bt,h!==null){let Lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let ee=!1;Lt.length!==K.cameras.length&&(K.cameras.length=0,ee=!0);for(let ae=0;ae<Lt.length;ae++){let be=Lt[ae],ge=null;if(u!==null)ge=u.getViewport(be);else{let yt=d.getViewSubImage(f,be);ge=yt.viewport,ae===0&&(t.setRenderTargetTextures(S,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(S))}let ct=V[ae];ct===void 0&&(ct=new On,ct.layers.enable(ae),ct.viewport=new dn,V[ae]=ct),ct.matrix.fromArray(be.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(be.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ge.x,ge.y,ge.width,ge.height),ae===0&&(K.matrix.copy(ct.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),ee===!0&&K.cameras.push(ct)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let ae=d.getDepthInformation(Lt[0]);ae&&ae.isValid&&ae.texture&&g.init(ae,s.renderState)}if(Ot&&Ot.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let ae=0;ae<Lt.length;ae++){let be=Lt[ae].camera;if(be){let ge=m[be];ge||(ge=new oo,m[be]=ge);let ct=d.getCameraImage(be);ge.sourceTexture=ct}}}}for(let Lt=0;Lt<C.length;Lt++){let ee=M[Lt],Ot=C[Lt];ee!==null&&Ot!==void 0&&Ot.update(ee,bt,c||a)}ot&&ot(X,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),p=null}let Ht=new dm;Ht.setAnimationLoop(Wt),this.setAnimationLoop=function(X){ot=X},this.dispose=function(){}}},EM=new Ze,bm=new Ae;bm.set(-1,0,0,0,1,0,0,0,1);function TM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,uf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,T,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),T=v.envMap,S=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function AM(n,t,e,i){let s={},r={};function a(v,T){let S=T.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,T){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let C=T.program;i.updateUBOMapping(v,C);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let T=n.createBuffer(),S=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,C),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],S=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,y=S.length;M<y;M++){let R=S[M];if(Array.isArray(R))for(let F=0,L=R.length;F<L;F++)h(R[F],M,F,C);else h(R,M,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,S,C){if(f(v,T,S,C)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let R=0;for(let F=0;F<y.length;F++){let L=y[F],O=x(L,!0);d(L,v.__data,R),R+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function d(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function f(v,T,S,C){let M=v.value,y=T+"_"+S;if(Array.isArray(M)){C[y]===void 0&&(C[y]=[]);let R=C[y],F=!1;for(let L=0;L<M.length;L++)u(M[L],R,L)===!0&&(F=!0);return F}return u(M,C,y)}function u(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{let C=T[S];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(v){let T=v.uniforms,S=0,C=16;for(let y=0,R=T.length;y<R;y++){let F=Array.isArray(T[y])?T[y]:[T[y]];for(let L=0,O=F.length;L<O;L++){let V=F[L],K=Array.isArray(V.value)?V.value:[V.value],k=Array.isArray(T[y])||Array.isArray(V.value),Z=S;for(let $=0,gt=K.length;$<gt;$++){let et=K[$],lt=x(et,k),ot=S%C,Wt=ot%lt.boundary,Ht=ot+Wt;S+=Wt,Ht!==0&&C-Ht<lt.storage&&(S+=C-Ht),$===0&&(Z=S),S+=lt.storage}let it=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new it((S-Z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Z}}let M=S%C;return M>0&&(S+=C-M),v.__size=S,v.__cache={},this}function x(v,T){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let T=v.target;T.removeEventListener("dispose",g),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function RM(){return ss===null&&(ss=new io(wM,16,16,Ks,Bi),ss.name="DFG_LUT",ss.minFilter=ti,ss.magFilter=ti,ss.wrapS=ji,ss.wrapT=ji,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var mh=class{constructor(t={}){let{canvas:e=Ip(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=u,g=new Set([kc,Nc,Dc]),m=new Set([ai,zi,ya,br,Ic,Pc]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,M=null,y=[],R=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,O=!1,V=null,K=null,k=null,Z=null;this._outputColorSpace=Hn;let it=0,$=0,gt=null,et=-1,lt=null,ot=new dn,Wt=new dn,Ht=null,X=new re(0),bt=0,Lt=e.width,ee=e.height,Ot=1,xt=null,Oe=null,ae=new dn(0,0,Lt,ee),be=new dn(0,0,Lt,ee),ge=!1,ct=new Hs,yt=new ic,_t=!1,Vt=!1,wt=new Ze,Jt=new z,Qt=new dn,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function xe(){return gt===null?Ot:1}let B=i;function kt(w,G){return e.getContext(w,G)}let ne,W,nt,ke,Zt,le,P,E,J,vt,mt,It,zt,ut,ft,Dt,U,dt,at,Nt,Tt,Rt,oe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",ht,!1),B===null){let G="webgl2";if(B=kt(G,w),B===null)throw kt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(w){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),ve("WebGLRenderer: "+w.message),w}function Pe(){ne=new z_(B),ne.init(),Tt=new MM(B,ne),W=new R_(B,ne,t,Tt),nt=new _M(B,ne),W.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),K=B.createFramebuffer(),k=B.createFramebuffer(),Z=B.createFramebuffer(),ke=new H_(B),Zt=new rM,le=new vM(B,ne,nt,Zt,W,Tt,ke),P=new O_(L),E=new Wg(B),Rt=new A_(B,E),J=new B_(B,E,ke,Rt),vt=new W_(B,J,E,Rt,ke),dt=new V_(B,W,le),ft=new C_(Zt),mt=new sM(L,P,ne,W,Rt,ft),It=new TM(L,Zt),zt=new oM,ut=new dM(ne),U=new T_(L,P,nt,vt,p,l),Dt=new yM(L,vt,W),oe=new AM(B,ke,W,nt),at=new w_(B,ne,ke),Nt=new G_(B,ne,ke),ke.programs=mt.programs,L.capabilities=W,L.extensions=ne,L.properties=Zt,L.renderLists=zt,L.shadowMap=Dt,L.state=nt,L.info=ke}x!==ai&&(F=new Y_(x,e.width,e.height,o,s,r));let Et=new Cf(L,B);this.xr=Et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ot},this.setPixelRatio=function(w){w!==void 0&&(Ot=w,this.setSize(Lt,ee,!1))},this.getSize=function(w){return w.set(Lt,ee)},this.setSize=function(w,G,st=!0){if(Et.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=w,ee=G,e.width=Math.floor(w*Ot),e.height=Math.floor(G*Ot),st===!0&&(e.style.width=w+"px",e.style.height=G+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(Lt*Ot,ee*Ot).floor()},this.setDrawingBufferSize=function(w,G,st){Lt=w,ee=G,Ot=st,e.width=Math.floor(w*st),e.height=Math.floor(G*st),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(x===ai){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ot)},this.getViewport=function(w){return w.copy(ae)},this.setViewport=function(w,G,st,Y){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,G,st,Y),nt.viewport(ot.copy(ae).multiplyScalar(xe()).round())},this.getScissor=function(w){return w.copy(be)},this.setScissor=function(w,G,st,Y){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,G,st,Y),nt.scissor(Wt.copy(be).multiplyScalar(xe()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){nt.setScissorTest(ge=w)},this.setOpaqueSort=function(w){xt=w},this.setTransparentSort=function(w){Oe=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,st=!0){let Y=0;if(w){let j=!1;if(gt!==null){let Bt=gt.texture.format;j=g.has(Bt)}if(j){let Bt=gt.texture.type,$t=m.has(Bt),Ut=U.getClearColor(),Xt=U.getClearAlpha(),ie=Ut.r,Te=Ut.g,ze=Ut.b;$t?(v[0]=ie,v[1]=Te,v[2]=ze,v[3]=Xt,B.clearBufferuiv(B.COLOR,0,v)):(T[0]=ie,T[1]=Te,T[2]=ze,T[3]=Xt,B.clearBufferiv(B.COLOR,0,T))}else Y|=B.COLOR_BUFFER_BIT}G&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),U.dispose(),zt.dispose(),ut.dispose(),le.dispose(),Zt.dispose(),P.dispose(),vt.dispose(),J.dispose(),Rt.dispose(),oe.dispose(),mt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Cr),Et.removeEventListener("sessionend",ar),qi.stop()};function fe(w){w.preventDefault(),$a("WebGLRenderer: Context Lost."),O=!0}function me(){$a("WebGLRenderer: Context Restored."),O=!1;let w=ke.autoReset,G=Dt.enabled,st=Dt.autoUpdate,Y=Dt.needsUpdate,j=Dt.type;Pe(),ke.autoReset=w,Dt.enabled=G,Dt.autoUpdate=st,Dt.needsUpdate=Y,Dt.type=j}function ht(w){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $e(w){let G=w.target;G.removeEventListener("dispose",$e),Mn(G)}function Mn(w){Yi(w),Zt.remove(w)}function Yi(w){let G=Zt.get(w).programs;G!==void 0&&(G.forEach(function(st){mt.releaseProgram(st)}),w.isShaderMaterial&&mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,st,Y,j,Bt){G===null&&(G=_e);let $t=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ut=Xh(w,G,st,Y,j);nt.setMaterial(Y,$t);let Xt=st.index,ie=1;if(Y.wireframe===!0){if(Xt=J.getWireframeAttribute(st),Xt===void 0)return;ie=2}let Te=st.drawRange,ze=st.attributes.position,Kt=Te.start*ie,Be=(Te.start+Te.count)*ie;Bt!==null&&(Kt=Math.max(Kt,Bt.start*ie),Be=Math.min(Be,(Bt.start+Bt.count)*ie)),Xt!==null?(Kt=Math.max(Kt,0),Be=Math.min(Be,Xt.count)):ze!=null&&(Kt=Math.max(Kt,0),Be=Math.min(Be,ze.count));let fn=Be-Kt;if(fn<0||fn===1/0)return;Rt.setup(j,Y,Ut,st,Xt);let Qe,tn=at;if(Xt!==null&&(Qe=E.get(Xt),tn=Nt,tn.setIndex(Qe)),j.isMesh)Y.wireframe===!0?(nt.setLineWidth(Y.wireframeLinewidth*xe()),tn.setMode(B.LINES)):tn.setMode(B.TRIANGLES);else if(j.isLine){let Dn=Y.linewidth;Dn===void 0&&(Dn=1),nt.setLineWidth(Dn*xe()),j.isLineSegments?tn.setMode(B.LINES):j.isLineLoop?tn.setMode(B.LINE_LOOP):tn.setMode(B.LINE_STRIP)}else j.isPoints?tn.setMode(B.POINTS):j.isSprite&&tn.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))tn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Dn=j._multiDrawStarts,te=j._multiDrawCounts,an=j._multiDrawCount,Ge=Xt?E.get(Xt).bytesPerElement:1,ci=Zt.get(Y).currentProgram.getUniforms();for(let wn=0;wn<an;wn++)ci.setValue(B,"_gl_DrawID",wn),tn.render(Dn[wn]/Ge,te[wn])}else if(j.isInstancedMesh)tn.renderInstances(Kt,fn,j.count);else if(st.isInstancedBufferGeometry){let Dn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,te=Math.min(st.instanceCount,Dn);tn.renderInstances(Kt,fn,te)}else tn.render(Kt,fn)};function il(w,G,st,Y){V!==null&&w.isNodeMaterial&&V.setObject(Y,w),_t===!0&&ft.setState(w,st,!1),w.transparent===!0&&w.side===yi&&w.forceSinglePass===!1?(w.side=Cn,w.needsUpdate=!0,Ds(w,G,Y),w.side=Zs,w.needsUpdate=!0,Ds(w,G,Y),w.side=yi):Ds(w,G,Y)}this.compile=function(w,G,st=null){st===null&&(st=w),V!==null&&V.renderStart(w,G,st),M=ut.get(st),M.init(G),R.push(M),st.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),w!==st&&w.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights(),V!==null&&V.updateLights(M.state.lightsArray),Vt=this.localClippingEnabled,_t=ft.init(this.clippingPlanes,Vt),_t===!0&&ft.setGlobalState(this.clippingPlanes,G),V!==null&&Dt.render(M.state.shadowsArray,st,G);let Y=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Bt=j.material;if(Bt)if(Array.isArray(Bt))for(let $t=0;$t<Bt.length;$t++){let Ut=Bt[$t];il(Ut,st,G,j),Y.add(Ut)}else il(Bt,st,G,j),Y.add(Bt)}),M=R.pop(),V!==null&&V.renderEnd(),Y},this.compileAsync=function(w,G,st=null){let Y=this.compile(w,G,st);return new Promise(j=>{function Bt(){if(Y.forEach(function($t){let Xt=Zt.get($t).currentProgram;(Xt===void 0||Xt.isReady())&&Y.delete($t)}),Y.size===0){j(w);return}setTimeout(Bt,10)}ne.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Pa=null;function Vh(w){Pa&&Pa(w)}function Cr(){qi.stop()}function ar(){qi.start()}let qi=new dm;qi.setAnimationLoop(Vh),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(w){Pa=w,Et.setAnimationLoop(w),w===null?qi.stop():qi.start()},Et.addEventListener("sessionstart",Cr),Et.addEventListener("sessionend",ar),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(w,G);let st=Et.enabled===!0&&Et.isPresenting===!0,Y=F!==null&&(gt===null||st)&&F.begin(L,gt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(G),G=Et.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,G,gt),M=ut.get(w,R.length),M.init(G),M.state.textureUnits=le.getTextureUnits(),R.push(M),wt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?yt.setFromArrayCamera(G):ct.setFromProjectionMatrix(wt,Ei,G.reversedDepth),Vt=this.localClippingEnabled,_t=ft.init(this.clippingPlanes,Vt),C=zt.get(w,y.length),C.init(),y.push(C),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let $t=L.xr.getDepthSensingMesh();$t!==null&&Ir($t,G,-1/0,L.sortObjects)}Ir(w,G,0,L.sortObjects),C.finish(),V!==null&&V.updateLights(M.state.lightsArray),L.sortObjects===!0&&C.sort(xt,Oe),ue=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ue&&U.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),_t===!0&&ft.beginShadows();let j=M.state.shadowsArray;if(Dt.render(j,w,G),_t===!0&&ft.endShadows(),(Y&&F.hasRenderPass())===!1){let $t=C.opaque,Ut=C.transmissive;if(M.setupLights(),G.isArrayCamera){let Xt=G.cameras;if(Ut.length>0)for(let ie=0,Te=Xt.length;ie<Te;ie++){let ze=Xt[ie];rl($t,Ut,w,ze)}ue&&U.render(w);for(let ie=0,Te=Xt.length;ie<Te;ie++){let ze=Xt[ie];sl(C,w,ze,ze.viewport)}}else Ut.length>0&&rl($t,Ut,w,G),ue&&U.render(w),sl(C,w,G)}gt!==null&&$===0&&(le.updateMultisampleRenderTarget(gt),le.updateRenderTargetMipmap(gt)),Y&&F.end(L),w.isScene===!0&&w.onAfterRender(L,w,G),Rt.resetDefaultState(),et=-1,lt=null,R.pop(),R.length>0?(M=R[R.length-1],le.setTextureUnits(M.state.textureUnits),_t===!0&&ft.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,V!==null&&V.renderEnd()};function Ir(w,G,st,Y){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)st=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let $t=G.isArrayCamera?yt:ct;if(!w.frustumCulled||w.intersectsFrustum($t)){Y&&Qt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(wt);let Ut=vt.update(w),Xt=w.material;Xt.visible&&C.push(w,Ut,Xt,st,Qt.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let $t=G.isArrayCamera?yt:ct;if(!w.frustumCulled||w.intersectsFrustum($t)){let Ut=vt.update(w),Xt=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Qt.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Qt.copy(Ut.boundingSphere.center)),Qt.applyMatrix4(w.matrixWorld).applyMatrix4(wt)),Array.isArray(Xt)){let ie=Ut.groups;for(let Te=0,ze=ie.length;Te<ze;Te++){let Kt=ie[Te],Be=Xt[Kt.materialIndex];Be&&Be.visible&&C.push(w,Ut,Be,st,Qt.z,Kt,G)}}else Xt.visible&&C.push(w,Ut,Xt,st,Qt.z,null,G)}}}let Bt=w.children;for(let $t=0,Ut=Bt.length;$t<Ut;$t++)Ir(Bt[$t],G,st,Y)}function sl(w,G,st,Y){let{opaque:j,transmissive:Bt,transparent:$t}=w;M.setupLightsView(st),_t===!0&&ft.setGlobalState(L.clippingPlanes,st),Y&&nt.viewport(ot.copy(Y)),j.length>0&&or(j,G,st),Bt.length>0&&or(Bt,G,st),$t.length>0&&or($t,G,st),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function rl(w,G,st,Y){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Kt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new mi(1,1,{generateMipmaps:!0,type:Kt?Bi:ai,minFilter:As,samples:Math.max(4,W.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let Bt=M.state.transmissionRenderTarget[Y.id],$t=Y.viewport||ot;Bt.setSize($t.z*L.transmissionResolutionScale,$t.w*L.transmissionResolutionScale);let Ut=L.getRenderTarget(),Xt=L.getActiveCubeFace(),ie=L.getActiveMipmapLevel();L.setRenderTarget(Bt),L.getClearColor(X),bt=L.getClearAlpha(),bt<1&&L.setClearColor(16777215,.5),L.clear(),ue&&U.render(st);let Te=L.toneMapping;L.toneMapping=is;let ze=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),_t===!0&&ft.setGlobalState(L.clippingPlanes,Y),or(w,st,Y),le.updateMultisampleRenderTarget(Bt),le.updateRenderTargetMipmap(Bt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Be=0,fn=G.length;Be<fn;Be++){let Qe=G[Be],{object:tn,geometry:Dn,material:te,group:an}=Qe;if(te.side===yi&&tn.layers.test(Y.layers)){let Ge=te.side;te.side=Cn,te.needsUpdate=!0,al(tn,st,Y,Dn,te,an),te.side=Ge,te.needsUpdate=!0,Kt=!0}}Kt===!0&&(le.updateMultisampleRenderTarget(Bt),le.updateRenderTargetMipmap(Bt))}L.setRenderTarget(Ut,Xt,ie),L.setClearColor(X,bt),ze!==void 0&&(Y.viewport=ze),L.toneMapping=Te}function or(w,G,st){let Y=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Bt=w.length;j<Bt;j++){let $t=w[j],{object:Ut,geometry:Xt,group:ie}=$t,Te=$t.material;Te.allowOverride===!0&&Y!==null&&(Te=Y),Ut.layers.test(st.layers)&&al(Ut,G,st,Xt,Te,ie)}}function al(w,G,st,Y,j,Bt){V!==null&&j.isNodeMaterial&&V.setObject(w,j),w.onBeforeRender(L,G,st,Y,j,Bt),w.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(L,G,st,Y,w,Bt),j.transparent===!0&&j.side===yi&&j.forceSinglePass===!1?(j.side=Cn,j.needsUpdate=!0,L.renderBufferDirect(st,G,Y,j,w,Bt),j.side=Zs,j.needsUpdate=!0,L.renderBufferDirect(st,G,Y,j,w,Bt),j.side=yi):L.renderBufferDirect(st,G,Y,j,w,Bt),w.onAfterRender(L,G,st,Y,j,Bt)}function ol(w){let G=0;for(let st of w)st.texture!==null&&G++;return G}function Ds(w,G,st){G.isScene!==!0&&(G=_e);let Y=Zt.get(w),j=M.state.lights,Bt=M.state.shadowsArray,$t=j.state.version,Ut=mt.getParameters(w,j.state,Bt,G,st,M.state.lightProbeGridArray),Xt=mt.getProgramCacheKey(Ut),ie=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let Te=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=P.get(w.envMap||Y.environment,Te),Y.envMapRotation=Y.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,ie===void 0&&(w.addEventListener("dispose",$e),ie=new Map,Y.programs=ie,Y.programVariants=new Map);let ze=ie.get(Xt);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===$t)return cl(w,Ut),ze}else Ut.uniforms=mt.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,st,Ut),w.onBeforeCompile(Ut,L),ze=mt.acquireProgram(Ut,Xt),ie.set(Xt,ze),Y.uniforms=Ut.uniforms;let Kt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Kt.clippingPlanes=ft.uniform),cl(w,Ut),Y.needsLights=Yh(w),Y.lightsStateVersion=$t,Y.needsLights&&(Kt.ambientLightColor.value=j.state.ambient,Kt.lightProbe.value=j.state.probe,Kt.sunLights.value=j.state.sun,Kt.sunLightShadows.value=j.state.sunShadow,Kt.directionalLights.value=j.state.directional,Kt.directionalLightShadows.value=j.state.directionalShadow,Kt.spotLights.value=j.state.spot,Kt.spotLightShadows.value=j.state.spotShadow,Kt.rectAreaLights.value=j.state.rectArea,Kt.ltc_1.value=j.state.rectAreaLTC1,Kt.ltc_2.value=j.state.rectAreaLTC2,Kt.pointLights.value=j.state.point,Kt.pointLightShadows.value=j.state.pointShadow,Kt.hemisphereLights.value=j.state.hemi,Kt.sunShadowMatrix.value=j.state.sunShadowMatrix,Kt.sunShadowCascade.value=j.state.sunShadowCascade,Kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Kt.spotLightMatrix.value=j.state.spotLightMatrix,Kt.spotLightMap.value=j.state.spotLightMap,Kt.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=ol(M.state.lightProbeGridArray),Y.currentProgram=ze,Y.uniformsList=null,ze}function Wh(w,G,st,Y,j){let Bt=Zt.get(w),$t=Bt.currentProgram.id+","+Y+","+j,Ut=Bt.programVariants.get($t);return Ut===void 0?(Ut=Ds(w,G,st),Bt.programVariants.set($t,Ut)):(Bt.currentProgram=Ut,Bt.uniformsList=null,Bt.outputColorSpace=Y,Bt.toneMapping=j),Ut}function ll(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=_a.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function cl(w,G){let st=Zt.get(w);st.outputColorSpace=G.outputColorSpace,st.batching=G.batching,st.batchingColor=G.batchingColor,st.instancing=G.instancing,st.instancingColor=G.instancingColor,st.instancingMorph=G.instancingMorph,st.skinning=G.skinning,st.morphTargets=G.morphTargets,st.morphNormals=G.morphNormals,st.morphColors=G.morphColors,st.morphTargetsCount=G.morphTargetsCount,st.numClippingPlanes=G.numClippingPlanes,st.numIntersection=G.numClipIntersection,st.vertexAlphas=G.vertexAlphas,st.vertexTangents=G.vertexTangents,st.toneMapping=G.toneMapping}function Xh(w,G,st,Y,j){G.isScene!==!0&&(G=_e),le.resetTextureUnits();let Bt=G.fog,$t=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Ut=gt===null?L.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:We.workingColorSpace,Xt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,ie=P.get(Y.envMap||$t,Xt),Te=Y.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ze=!!st.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Kt=!!st.morphAttributes.position,Be=!!st.morphAttributes.normal,fn=!!st.morphAttributes.color,Qe=is;Y.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Qe=L.toneMapping);let tn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Dn=tn!==void 0?tn.length:0,te=Zt.get(Y),an=M.state.lights;if(_t===!0&&(Vt===!0||w!==lt)){let Le=w===lt&&Y.id===et;ft.setState(Y,w,Le)}let Ge=!1,ci=!1;Y.version===te.__version?te.needsLights&&te.lightsStateVersion!==an.state.version||j.isBatchedMesh&&te.batching===!1||!j.isBatchedMesh&&te.batching===!0||j.isBatchedMesh&&te.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&te.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&te.instancing===!1||!j.isInstancedMesh&&te.instancing===!0||j.isSkinnedMesh&&te.skinning===!1||!j.isSkinnedMesh&&te.skinning===!0||j.isInstancedMesh&&te.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&te.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&te.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&te.instancingMorph===!1&&j.morphTexture!==null||te.envMap!==ie||Y.fog===!0&&te.fog!==Bt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==ft.numPlanes||te.numIntersection!==ft.numIntersection)||te.vertexAlphas!==Te||te.vertexTangents!==ze||te.morphTargets!==Kt||te.morphNormals!==Be||te.morphColors!==fn||te.morphTargetsCount!==Dn||te.numLightProbeGrids!==ol(M.state.lightProbeGridArray)?Ge=!0:(te.outputColorSpace!==Ut||te.toneMapping!==Qe)&&(ci=!0):(Ge=!0,te.__version=Y.version);let wn=te.currentProgram;(Ge===!0||ci===!0)&&(wn=ci===!0?Wh(Y,G,j,Ut,Qe):Ds(Y,G,j),V&&Y.isNodeMaterial&&V.onUpdateProgram(Y,wn,te));let Ns=!1,Zi=!1,us=!1,Ye=wn.getUniforms(),Nn=te.uniforms;if(nt.useProgram(wn.program)&&(Ns=!0,Zi=!0,us=!0),Y.id!==et&&(et=Y.id,Zi=!0),Ns||lt!==w){nt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ye.setValue(B,"projectionMatrix",w.projectionMatrix),Ye.setValue(B,"viewMatrix",w.matrixWorldInverse);let cn=Ye.map.cameraPosition;cn!==void 0&&cn.setValue(B,Jt.setFromMatrixPosition(w.matrixWorld)),W.logarithmicDepthBuffer&&Ye.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ye.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),lt!==w&&(lt=w,Zi=!0,us=!0)}if(te.needsLights&&(an.state.sunShadowMap.length>0&&Ye.setValue(B,"sunShadowMap",an.state.sunShadowMap,le),an.state.directionalShadowMap.length>0&&Ye.setValue(B,"directionalShadowMap",an.state.directionalShadowMap,le),an.state.spotShadowMap.length>0&&Ye.setValue(B,"spotShadowMap",an.state.spotShadowMap,le),an.state.pointShadowMap.length>0&&Ye.setValue(B,"pointShadowMap",an.state.pointShadowMap,le)),j.isSkinnedMesh){Ye.setOptional(B,j,"bindMatrix"),Ye.setOptional(B,j,"bindMatrixInverse");let Le=j.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Ye.setValue(B,"boneTexture",Le.boneTexture,le))}j.isBatchedMesh&&(Ye.setOptional(B,j,"batchingTexture"),Ye.setValue(B,"batchingTexture",j._matricesTexture,le),Ye.setOptional(B,j,"batchingIdTexture"),Ye.setValue(B,"batchingIdTexture",j._indirectTexture,le),Ye.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&Ye.setValue(B,"batchingColorTexture",j._colorsTexture,le));let hi=st.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&dt.update(j,st,wn),(Zi||te.receiveShadow!==j.receiveShadow)&&(te.receiveShadow=j.receiveShadow,Ye.setValue(B,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Nn.envMapIntensity.value=G.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=RM()),Zi){if(Ye.setValue(B,"toneMappingExposure",L.toneMappingExposure),te.needsLights&&hl(Nn,us),Bt&&Y.fog===!0&&It.refreshFogUniforms(Nn,Bt),It.refreshMaterialUniforms(Nn,Y,Ot,ee,M.state.transmissionRenderTarget[w.id]),te.needsLights&&te.numLightProbeGrids>0){let Le=S,cn=0;for(let kn of M.state.lightProbeGridArray)kn.texture!==null&&(Le.textures[cn]=kn.texture,Le.min[cn]=kn.boundingBox.min,Le.max[cn]=kn.boundingBox.max,Le.resolution[cn]=kn.resolution,cn++);for(let kn in Le)Le[kn].length=cn;Nn.probesSH.value=Le.textures,Nn.probesMin.value=Le.min,Nn.probesMax.value=Le.max,Nn.probesResolution.value=Le.resolution}_a.upload(B,ll(te),Nn,le)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_a.upload(B,ll(te),Nn,le),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ye.setValue(B,"center",j.center),Ye.setValue(B,"modelViewMatrix",j.modelViewMatrix),Ye.setValue(B,"normalMatrix",j.normalMatrix),Ye.setValue(B,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Le=Y.uniformsGroups;for(let cn=0,kn=Le.length;cn<kn;cn++){let ui=Le[cn];oe.update(ui,wn),oe.bind(ui,wn)}}return wn}function hl(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function Yh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(w,G,st){let Y=Zt.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Zt.get(w.texture).__webglTexture=G,Zt.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:st,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let st=Zt.get(w);st.__webglFramebuffer=G,st.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,st=0){gt=w,it=G,$=st;let Y=null,j=!1,Bt=!1;if(w){let Ut=Zt.get(w);if(Ut.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(B.FRAMEBUFFER,Ut.__webglFramebuffer),ot.copy(w.viewport),Wt.copy(w.scissor),Ht=w.scissorTest,nt.viewport(ot),nt.scissor(Wt),nt.setScissorTest(Ht),et=-1;return}else if(Ut.__webglFramebuffer===void 0)le.setupRenderTarget(w);else if(Ut.__hasExternalTextures)le.rebindTextures(w,Zt.get(w.texture).__webglTexture,Zt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Te=w.depthTexture;if(Ut.__boundDepthTexture!==Te){if(Te!==null&&Zt.has(Te)&&(w.width!==Te.image.width||w.height!==Te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(w)}}let Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Bt=!0);let ie=Zt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ie[G])?Y=ie[G][st]:Y=ie[G],j=!0):w.samples>0&&le.useMultisampledRTT(w)===!1?Y=Zt.get(w).__webglMultisampledFramebuffer:Array.isArray(ie)?Y=ie[st]:Y=ie,ot.copy(w.viewport),Wt.copy(w.scissor),Ht=w.scissorTest}else ot.copy(ae).multiplyScalar(Ot).floor(),Wt.copy(be).multiplyScalar(Ot).floor(),Ht=ge;if(st!==0&&(Y=K),nt.bindFramebuffer(B.FRAMEBUFFER,Y)&&nt.drawBuffers(w,Y),nt.viewport(ot),nt.scissor(Wt),nt.setScissorTest(Ht),j){let Ut=Zt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ut.__webglTexture,st)}else if(Bt){let Ut=G;for(let Xt=0;Xt<w.textures.length;Xt++){let ie=Zt.get(w.textures[Xt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Xt,ie.__webglTexture,st,Ut)}}else if(w!==null&&st!==0){let Ut=Zt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ut.__webglTexture,st)}et=-1};function ul(w){let G=Zt.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=W.textureFormatReadable(w.format),G.__typeReadable=W.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,st,Y,j,Bt,$t,Ut=0){if(!(w&&w.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(Xt=Xt[$t],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){nt.bindFramebuffer(B.FRAMEBUFFER,Xt);try{let ie=w.textures[Ut],Te=ie.format,ze=ie.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ut);let Kt=ul(ie);if(Kt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Y&&st>=0&&st<=w.height-j&&B.readPixels(G,st,Y,j,Tt.convert(Te),Tt.convert(ze),Bt)}finally{let ie=gt!==null?Zt.get(gt).__webglFramebuffer:null;nt.bindFramebuffer(B.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(w,G,st,Y,j,Bt,$t,Ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(Xt=Xt[$t],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(G>=0&&G<=w.width-Y&&st>=0&&st<=w.height-j){nt.bindFramebuffer(B.FRAMEBUFFER,Xt);let ie=w.textures[Ut],Te=ie.format,ze=ie.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ut);let Kt=ul(ie);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.bufferData(B.PIXEL_PACK_BUFFER,Bt.byteLength,B.STREAM_READ),B.readPixels(G,st,Y,j,Tt.convert(Te),Tt.convert(ze),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let fn=gt!==null?Zt.get(gt).__webglFramebuffer:null;nt.bindFramebuffer(B.FRAMEBUFFER,fn);let Qe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Lp(B,Qe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Bt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Be),B.deleteSync(Qe),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,st=0){let Y=Math.pow(2,-st),j=Math.floor(w.image.width*Y),Bt=Math.floor(w.image.height*Y),$t=G!==null?G.x:0,Ut=G!==null?G.y:0;le.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,$t,Ut,j,Bt),nt.unbindTexture()},this.copyTextureToTexture=function(w,G,st=null,Y=null,j=0,Bt=0){let $t,Ut,Xt,ie,Te,ze,Kt,Be,fn,Qe=w.isCompressedTexture?w.mipmaps[Bt]:w.image;if(st!==null)$t=st.max.x-st.min.x,Ut=st.max.y-st.min.y,Xt=st.isBox3?st.max.z-st.min.z:1,ie=st.min.x,Te=st.min.y,ze=st.isBox3?st.min.z:0;else{let Ye=Math.pow(2,-j);$t=Math.floor(Qe.width*Ye),Ut=Math.floor(Qe.height*Ye),w.isDataArrayTexture?Xt=Qe.depth:w.isData3DTexture?Xt=Math.floor(Qe.depth*Ye):Xt=1,ie=0,Te=0,ze=0}Y!==null?(Kt=Y.x,Be=Y.y,fn=Y.z):(Kt=0,Be=0,fn=0);let tn=Tt.convert(G.format),Dn=Tt.convert(G.type),te;G.isData3DTexture?(le.setTexture3D(G,0),te=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(le.setTexture2DArray(G,0),te=B.TEXTURE_2D_ARRAY):(le.setTexture2D(G,0),te=B.TEXTURE_2D),nt.activeTexture(B.TEXTURE0),nt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),nt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),nt.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let an=nt.getParameter(B.UNPACK_ROW_LENGTH),Ge=nt.getParameter(B.UNPACK_IMAGE_HEIGHT),ci=nt.getParameter(B.UNPACK_SKIP_PIXELS),wn=nt.getParameter(B.UNPACK_SKIP_ROWS),Ns=nt.getParameter(B.UNPACK_SKIP_IMAGES);nt.pixelStorei(B.UNPACK_ROW_LENGTH,Qe.width),nt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qe.height),nt.pixelStorei(B.UNPACK_SKIP_PIXELS,ie),nt.pixelStorei(B.UNPACK_SKIP_ROWS,Te),nt.pixelStorei(B.UNPACK_SKIP_IMAGES,ze);let Zi=w.isDataArrayTexture||w.isData3DTexture,us=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let Ye=Zt.get(w),Nn=Zt.get(G),hi=Zt.get(Ye.__renderTarget),Le=Zt.get(Nn.__renderTarget);nt.bindFramebuffer(B.READ_FRAMEBUFFER,hi.__webglFramebuffer),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let cn=0;cn<Xt;cn++)Zi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(w).__webglTexture,j,ze+cn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(G).__webglTexture,Bt,fn+cn)),B.blitFramebuffer(ie,Te,ie+$t,Te+Ut,Kt,Be,Kt+$t,Be+Ut,B.DEPTH_BUFFER_BIT,B.NEAREST);nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||Zt.has(w)){let Ye=Zt.get(w),Nn=Zt.get(G);nt.bindFramebuffer(B.READ_FRAMEBUFFER,k),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Z);for(let hi=0;hi<Xt;hi++)Zi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.__webglTexture,j,ze+hi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ye.__webglTexture,j),us?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nn.__webglTexture,Bt,fn+hi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nn.__webglTexture,Bt),j!==0?B.blitFramebuffer(ie,Te,ie+$t,Te+Ut,Kt,Be,Kt+$t,Be+Ut,B.COLOR_BUFFER_BIT,B.NEAREST):us?B.copyTexSubImage3D(te,Bt,Kt,Be,fn+hi,ie,Te,$t,Ut):B.copyTexSubImage2D(te,Bt,Kt,Be,ie,Te,$t,Ut);nt.bindFramebuffer(B.READ_FRAMEBUFFER,null),nt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else us?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(te,Bt,Kt,Be,fn,$t,Ut,Xt,tn,Dn,Qe.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(te,Bt,Kt,Be,fn,$t,Ut,Xt,tn,Qe.data):B.texSubImage3D(te,Bt,Kt,Be,fn,$t,Ut,Xt,tn,Dn,Qe):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Bt,Kt,Be,$t,Ut,tn,Dn,Qe.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Bt,Kt,Be,Qe.width,Qe.height,tn,Qe.data):B.texSubImage2D(B.TEXTURE_2D,Bt,Kt,Be,$t,Ut,tn,Dn,Qe);nt.pixelStorei(B.UNPACK_ROW_LENGTH,an),nt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ge),nt.pixelStorei(B.UNPACK_SKIP_PIXELS,ci),nt.pixelStorei(B.UNPACK_SKIP_ROWS,wn),nt.pixelStorei(B.UNPACK_SKIP_IMAGES,Ns),Bt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(te),nt.unbindTexture()},this.initRenderTarget=function(w){Zt.get(w).__webglFramebuffer===void 0&&le.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?le.setTextureCube(w,0):w.isData3DTexture?le.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?le.setTexture2DArray(w,0):le.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){it=0,$=0,gt=null,nt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}};var _h=class extends Gs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Rn;t.deleteAttribute("uv");let e=new Ts({side:Cn}),i=new Ts,s=new bo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Oi(t,i,6),o=new xn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ye(t,Sa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ye(t,Sa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ye(t,Sa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ye(t,Sa(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ye(t,Sa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new ye(t,Sa(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Sa(n){return new ni({color:0,emissive:16777215,emissiveIntensity:n})}function zo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new on;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Em(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][f]);let p=Em(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Em(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new En(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+d,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Bo=new z;function wi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Bo.copy(t),Bo[i]=0,Bo.normalize();let c=.5*a/(a+o),h=1-Bo.angleTo(n)/l;return Math.sign(Bo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var vh=class n extends Rn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,h=new z(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,x=new z,g=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),u[v+0]=wi(x,c,"z","y",r,i),u[v+1]=1-wi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[v+0]=1-wi(x,c,"z","y",r,i),u[v+1]=1-wi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[v+0]=1-wi(x,c,"x","z",r,t),u[v+1]=wi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[v+0]=1-wi(x,c,"x","z",r,t),u[v+1]=1-wi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[v+0]=1-wi(x,c,"x","y",r,t),u[v+1]=1-wi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[v+0]=wi(x,c,"x","y",r,t),u[v+1]=1-wi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var _n=(n,t,e)=>new z(n,t,e),pe=(n,t={})=>new Ts(Object.assign({color:n,roughness:.62,metalness:0},t)),Se=(n,t,e,i=0,s=0,r=0)=>new Rn(n,t,e).translate(i,s,r),ce=(n,t,e,i=.04)=>new vh(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),At=(n,t,e,i=16)=>new yn(n,t,e,i);function H(n,t,e,i=0,s=0,r=0,a=0,o=0,l=0){let c=new ye(t,e);return c.position.set(i,s,r),c.rotation.set(a,o,l),n.add(c),c}function ii(n){let t=new Es;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function $n(n,t,e=.05){return new xr(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Cs(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new pr(s);return r.colorSpace=Hn,r.anisotropy=4,i&&(r.wrapS=r.wrapT=$r),r}function CM(n,t){let e=n.attributes.position,i=n.attributes.normal,s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let a=Math.abs(i.getX(r)),o=Math.abs(i.getY(r)),l=Math.abs(i.getZ(r)),c=e.getX(r),h=e.getY(r),d=e.getZ(r),f,u;l>=a&&l>=o?(f=c,u=h):o>=a?(f=c,u=d):(f=d,u=h),s[r*2]=f*t,s[r*2+1]=u*t}return n.setAttribute("uv",new En(s,2)),n}function Ke(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&r.deleteAttribute(a)}),r.clearGroups(),r.applyMatrix4(t.clone().multiply(s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(r),s.geometry.dispose()});let i=new qt;return e.forEach((s,r)=>{let a=zo(s);r.userData.kutuUv&&CM(a,r.userData.kutuUv);let o=new ye(a,r);o.castShadow=!r.transparent,o.receiveShadow=!r.transparent,i.add(o)}),i}function Ri(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var pt={celik:pe(7370879,{roughness:.42,metalness:.45}),koyu:pe(3883335,{roughness:.6,metalness:.25}),siyah:pe(1908771,{roughness:.8}),lastik:pe(2369322,{roughness:.92}),krom:pe(11450044,{roughness:.35,metalness:.6}),pirinc:pe(13279562,{roughness:.42,metalness:.5}),isin:pe(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:pe(15327156,{roughness:.35}),stop:pe(10238768,{roughness:.4}),kirmizi:pe(11883066),bez:pe(8024137,{roughness:.95}),beyaz:pe(14015198,{roughness:.5}),pervane:new Bn({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})},If={};function IM(n,t){if(If[t])return If[t];let e=n.BOYA[t].r,i=n.rng(41+t.length*7),s=Cs(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,h=i()*256,d=16+i()*32,f=9+i()*15,u=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(x=>{o.beginPath(),o.ellipse(c+p,h+x,d,f,u,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,h+x+f*.7,d*.6,f*.9,u+1,0,7),o.fill()}))}o.globalAlpha=1},!0),r=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=pe(16777215,Object.assign({map:s},r));return a.userData.kutuUv=.42,If[t]={ana:a,koyu:pe(new re(e[2]).lerp(new re(e[1]),.35),r),acik:pe(e[0],r)}}function PM(n,t,e){let i=[],s=n.length,r=0,a=[0];for(let u=0;u<s;u++){let p=n[u],x=n[(u+1)%s];r+=Math.hypot(x[0]-p[0],x[1]-p[1]),a.push(r)}let o=Math.round(r/.62),l=n.map((u,p)=>{let x=n[(p+s-1)%s],g=n[(p+1)%s],m=g[0]-x[0],v=g[1]-x[1],T=Math.hypot(m,v);return[v/T,-m/T]}),c=[],h=[],d=(u,p,x,g,m,v,T,S)=>{[u,p,x,u,x,g].forEach(C=>c.push(...C)),h.push(m,T,v,T,v,S,m,T,v,S,m,S)};for(let u=0;u<s;u++){let p=(u+1)%s,x=n[u],g=n[p],m=[x[0]-l[u][0]*e,x[1]-l[u][1]*e],v=[g[0]-l[p][0]*e,g[1]-l[p][1]*e],T=a[u]/r*o,S=a[u+1]/r*o,C=t/2;d([x[0],x[1],C],[g[0],g[1],C],[g[0],g[1],-C],[x[0],x[1],-C],T,S,0,1),d([m[0],m[1],-C],[v[0],v[1],-C],[v[0],v[1],C],[m[0],m[1],C],T,S,0,1),d([m[0],m[1],C],[v[0],v[1],C],[g[0],g[1],C],[x[0],x[1],C],T,S,0,.12),d([x[0],x[1],-C],[g[0],g[1],-C],[v[0],v[1],-C],[m[0],m[1],-C],T,S,0,.12)}let f=new on;return f.setAttribute("position",new Ce(c,3)),f.setAttribute("uv",new Ce(h,2)),f.computeVertexNormals(),f}function Mh(n,t,e,i,s,r){let a=[];for(let o=0;o<=r;o++){let l=i+(s-i)*o/r;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function Tm(n,t,e,i){let s=n.length,r=[],a=(h,d,f)=>r.push(...h,...d,...f),o=n.map(h=>[h[0],e,h[1]]),l=t.map(h=>[h[0],i,h[1]]);for(let h=0;h<s;h++){let d=(h+1)%s;a(o[h],l[d],o[d]),a(o[h],l[h],l[d]),h>0&&h<s-1&&(a(l[0],l[h+1],l[h]),a(o[0],o[h],o[h+1]))}let c=new on;return c.setAttribute("position",new Ce(r,3)),c.setAttribute("uv",new Ce(new Float32Array(r.length/3*2),2)),c.computeVertexNormals(),c}var Am={};function Pf(n,t){let e=n.GOVDE[t.gv],i=t.gv,s=t.nm||0,r=t.sl||{},a=IM(n,t.boya),o=1/50,l=e.L*o,c=e.hh*o,h=e.tw*o,d=e.th*o,f=1.05+i*.075,u=new qt,p=new qt;p.rotation.y=Math.PI/2,p.scale.setScalar(e.s),u.add(p);let x=new qt,g=.78,m=g+c,v=l/2,T=-l/2,S=.5+i*.02,C=f-S/2+.06;H(x,$n(ii([[T+.1,.34],[v-.45,.34],[v+.05,g-.08],[v-.95,m],[T+.12,m],[T-.05,g]]),2*(f-S)+.1,.03),a.ana),H(x,$n(ii([[T,g-.02],[v-.05,g-.02],[v-.95,m],[T+.14,m]]),2*f-.12,.06),a.ana),[-1,1].forEach(W=>{H(x,ce(l+.16,.06,S+.12,.02),a.koyu,0,g,W*C),H(x,ce(.34,.05,S+.12,.02),a.koyu,v+.18,g-.09,W*C,0,0,-.55),H(x,ce(.3,.05,S+.12,.02),a.koyu,T-.17,g-.08,W*C,0,0,.55),H(x,At(.1,.1,.08,14),pt.siyah,v-.28,g+.16,W*(f-.26),0,0,-Math.PI/2),H(x,At(.075,.075,.1,14),pt.far,v-.26,g+.16,W*(f-.26),0,0,-Math.PI/2),H(x,ce(.06,.12,.2,.02),pt.stop,T-.03,g+.14,W*(f-.22)),H(x,new es(.09,.028,8,14),pt.celik,v+.02,.46,W*(f-S-.16),0,0,0),H(x,new es(.09,.028,8,14),pt.celik,T+.02,.5,W*(f-S-.16))});for(let W=0;W<5;W++)H(x,ce(.05,.05,f*1.15,.015),pt.koyu,T+.03,g+.08+W*c*.17,0);for(let W=0;W<6;W++)H(x,ce(.07,.04,f*1.1,.015),pt.koyu,T+.3+W*.12,m+.015,0);if((i>=3?[-.2,.2]:[-.32]).forEach(W=>{H(x,At(.085,.085,.36,14),pt.koyu,T-.14,g-.1,W*f,0,0,Math.PI/2),H(x,At(.062,.062,.37,12),pt.siyah,T-.145,g-.1,W*f,0,0,Math.PI/2)}),i>=2&&[-1,1].forEach(W=>{H(x,ce(.42,.24,.26,.04),a.koyu,T+.34,g+.16,W*(f-.14))}),i>=3&&[-1,1].forEach(W=>{H(x,At(.17,.17,.62,16),a.acik,T-.2,g+c*.62,W*f*.52,Math.PI/2,0,0),[-.2,.2].forEach(nt=>H(x,At(.178,.178,.04,16),pt.koyu,T-.2,g+c*.62,W*f*.52+nt,Math.PI/2,0,0))}),i>=5&&[-1,1].forEach(W=>{H(x,At(.09,.09,.75,14),pt.koyu,T+.2,m+.28,W*f*.72),H(x,At(.11,.11,.1,14),pt.celik,T+.2,m+.62,W*f*.72),H(x,At(.07,.07,.11,12),pt.siyah,T+.2,m+.625,W*f*.72)}),H(x,At(.025,.025,.9,8),pt.bez,-.1,m+.03,f*.8,0,0,Math.PI/2),H(x,ce(.24,.03,.17,.01),pt.celik,.44,m+.03,f*.8),H(x,At(.03,.03,1.3,8),pt.koyu,-.1,m+.03,-f*.8,0,0,Math.PI/2),H(x,At(.2,.23,.08,16),a.koyu,v-1.06,m+.03,-f*.35),H(x,ce(.1,.09,.26,.02),pt.siyah,v-.92,m+.05,-f*.35),i>=2){let W=i+1,nt=(l-.36)/W,ke=i>=4?.44:.32;[-1,1].forEach(Zt=>{for(let le=0;le<W;le++){let P=T+.18+(le+.5)*nt;H(x,ce(nt-.05,ke,.07,.025),a.ana,P,g-ke/2+.02,Zt*(f+.12)),[-1,1].forEach(E=>H(x,At(.026,.026,.03,8),pt.celik,P+E*(nt/2-.09),g-.06,Zt*(f+.16),Math.PI/2,0,0))}})}if(i>=4){[-1,1].forEach(W=>{for(let nt=0;nt<i+1;nt++)H(x,ce(.3,.2,.12,.03),a.koyu,T+.75+nt*((l-1.9)/i),g+.2,W*(f+0))});for(let W=-2;W<=2;W++)H(x,ce(.26,.1,f*.3,.03),a.koyu,v-.5,g+c*.56,W*f*.33,0,0,-Math.atan2(c,.95))}if(i>=6){H(x,$n(ii([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*f+.4,.02),pt.celik,v,0,0);for(let W=-3;W<=3;W++)H(x,$n(ii([[0,0],[.34,0],[0,.2]]),.1,.02),pt.krom,v+.42,.06,W*f*.31);[-1,1].forEach(W=>H(x,ce(.5,.1,.1,.02),pt.koyu,v-.02,.5,W*f*.5))}let y=.27,R=.09,F=v-.12,L=T+.12,O=g-.13,V=[...Mh(F-y-.02,O-y*.86,y,Math.PI/2,-.7,6),...Mh(F-.62,.12,.12,-.7,-Math.PI/2,2),...Mh(L+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...Mh(L+y+.02,O-y*.86,y,-Math.PI+.7,-Math.PI*1.5,6)],K=Cs(128,64,W=>{W.fillStyle="#363b3f",W.fillRect(0,0,128,64);for(let nt=0;nt<4;nt++)W.fillStyle="#454b50",W.fillRect(nt*32+4,0,22,64),W.fillStyle="#4b5156",W.fillRect(nt*32+9,0,6,64),W.fillStyle="#31363a",W.fillRect(nt*32+4,18,22,4),W.fillRect(nt*32+4,42,22,4)},!0),k=pe(16777215,{map:K,roughness:.75,metalness:.2}),Z=PM(V.reverse(),S,R),it=zo([Z.clone().translate(0,0,C),Z.translate(0,0,-C)]),$=new ye(it,k);$.castShadow=$.receiveShadow=!0,p.add($);let gt=new qt,et=Math.min(.3,(l-1.2)/e.n*.52);H(gt,At(et,et,S*.86,20),pt.lastik,0,0,0,Math.PI/2),H(gt,At(et*.78,et*.78,S*.9,20),a.koyu,0,0,0,Math.PI/2),H(gt,At(et*.24,et*.3,S*1.02,12),pt.celik,0,0,0,Math.PI/2);for(let W=0;W<6;W++)H(gt,At(et*.11,et*.11,S*.94,8),pt.siyah,Math.cos(W*1.047)*et*.53,Math.sin(W*1.047)*et*.53,0,Math.PI/2);let lt=[];for(let W=0;W<e.n;W++)[-1,1].forEach(nt=>lt.push([L+.62+(F-L-1.24)*W/(e.n-1),.12+et*.86,nt*C,1]));[L+y+.02,F-y-.02].forEach(W=>[-1,1].forEach(nt=>lt.push([W,O-y*.86,nt*C,.62])));let ot=Ke(gt).children.slice().map(W=>{let nt=new Oi(W.geometry,W.material,lt.length);return nt.castShadow=!1,nt.receiveShadow=!0,p.add(nt),nt});p.add(Ke(x));let Wt=new qt;Wt.position.set(-6*o,m,0),p.add(Wt);let Ht=new qt,X=f*(i<=2?.66:.72),bt=h*.02;H(Ht,At(h*.36,h*.38,.1,28),pt.koyu,0,.03,0);let Lt=i<=2?[[-h*.44,-X*.62],[-h*.2,-X*.98],[h*.2,-X*.94],[h*.47,-X*.42],[h*.47,X*.42],[h*.2,X*.94],[-h*.2,X*.98],[-h*.44,X*.62]]:i<=4?[[-h*.6,-X*.74],[-h*.3,-X*1.04],[h*.2,-X*1.02],[h*.54,-X*.44],[h*.54,X*.44],[h*.2,X*1.02],[-h*.3,X*1.04],[-h*.6,X*.74]]:[[-h*.68,-X*.86],[-h*.34,-X*1.08],[h*.16,-X*1.12],[h*.62,-X*.36],[h*.62,X*.36],[h*.16,X*1.12],[-h*.34,X*1.08],[-h*.68,X*.86]],ee=Lt.map(([W,nt])=>[W*.8-bt-h*.05,nt*.78]),Ot=Lt.map(([W,nt])=>[W*1.02,nt*1.02]);if(H(Ht,Tm(Lt.map(([W,nt])=>[W*.86,nt*.86]),Ot,.05,d*.36),a.ana),H(Ht,Tm(Ot,ee,d*.36,d),a.ana),H(Ht,At(.25,.28,.13,18),a.koyu,-h*.12,d+.05,-X*.34),H(Ht,At(.2,.2,.05,18),a.acik,-h*.12,d+.13,-X*.34),H(Ht,ce(.18,.13,.2,.03),pt.siyah,h*.12,d+.05,X*.3),i>=2){let W=-h*(i<=2?.52:i<=4?.7:.8);[.12,.3].forEach(nt=>H(Ht,ce(.04,.04,X*1.5,.01),pt.koyu,W-.12,nt+.08,0)),[-1,-.33,.33,1].forEach(nt=>H(Ht,ce(.04,.28,.04,.01),pt.koyu,W-.12,.29,nt*X*.74)),H(Ht,At(.12,.12,X*1.25,12),pt.bez,W+.04,.3,0,Math.PI/2),[-.4,.4].forEach(nt=>H(Ht,At(.127,.127,.05,12),pt.koyu,W+.04,.3,nt*X,Math.PI/2))}i>=3&&[-1,1].forEach(W=>{for(let nt=0;nt<3;nt++)H(Ht,At(.055,.055,.24,10),pt.koyu,h*.12+nt*.13,d*.55,W*(X*1),W*.9,0,-.5)}),i>=5&&[-1,1].forEach(W=>{for(let nt=0;nt<3;nt++)H(Ht,ce(.3,.22,.12,.03),a.koyu,-h*.26+nt*.34,d*.5,W*X*1.04,W*-.25,0,0)}),(i>=3||r.mk)&&(H(Ht,At(.012,.022,1+i*.06,6),pt.siyah,-h*.46,d+.42,X*.5,0,0,.09),H(Ht,At(.05,.06,.1,10),pt.koyu,-h*.42,d*.95,X*.5));let xt=Am[i]||(Am[i]=Cs(128,96,W=>{W.fillStyle="rgba(244,240,228,.92)",W.font='900 84px "Arial Black",Arial,sans-serif',W.textAlign="center",W.textBaseline="middle",W.fillText("0"+i,64,52)})),Oe=new Ts({map:xt,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),ae=d*.66,be=Math.atan2(X*.22,d*.64);[-1,1].forEach(W=>{let nt=W*(X*1*(1.02-(ae-d*.36)/(d*.64)*.24)+.03);H(Ht,new Kn(d*.6,d*.45),Oe,-h*.12,ae,nt,W>0?-be:be,W>0?0:Math.PI,0)}),x.clear(),H(x,ce(.06,.36,.56,.02),a.koyu,T-.06,g+c*.5,0),H(x,new Kn(.46,.34),Oe,T-.096,g+c*.5,0,0,-Math.PI/2,0),p.add(x);let ge=new qt;if(r.mk){H(Ht,At(.05,.07,.24,10),pt.koyu,h*.02,d+.1,X*.02),ge.position.set(h*.02,d+.26,X*.02);let W=new qt;H(W,ce(.46,.2,.2,.03),pt.koyu),H(W,ce(.2,.2,.16,.02),pt.pirinc,-.05,-.02,.18),[-.05,.05].forEach(nt=>H(W,At(.026,.026,.6,10),pt.celik,.5,.02,nt,0,0,Math.PI/2)),H(W,ce(.09,.12,.2,.02),pt.siyah,.8,.02,0),H(W,ce(.05,.34,.5,.02),a.koyu,.2,.05,0),ge.add(Ke(W)),Wt.add(ge)}if(r.rk){let W=new qt;H(W,ce(.95,.5,.96,.05),a.ana),H(W,ce(.06,.52,.98,.02),pt.siyah,.46,0,0),H(W,ce(.06,.52,.98,.02),a.koyu,-.46,0,0),[-.12,.12].forEach(nt=>[-.24,.24].forEach(ke=>{H(W,At(.1,.1,.1,14),pt.beyaz,.5,nt,ke,0,0,Math.PI/2),H(W,new Tn(.1,.24,14),pt.kirmizi,.66,nt,ke,0,0,-Math.PI/2),H(W,At(.105,.105,.04,14),pt.siyah,-.48,nt,ke,0,0,Math.PI/2)})),W.position.set(-h*.42,d+.42,0),W.rotation.z=.3,Ht.add(W),H(Ht,ce(.24,.26,.3,.03),pt.koyu,-h*.4,d+.08,0)}if(Wt.add(Ke(Ht)),r.hv){let W=new qt;H(W,ce(.5,.12,.5,.03),pt.koyu),H(W,At(.15,.17,.95,18),pt.celik,.16,.46,0,0,0,-.35),H(W,At(.185,.185,.12,18),pt.koyu,.3,.86,0,0,0,-.35),H(W,At(.115,.115,.13,16),pt.siyah,.305,.875,0,0,0,-.35),H(W,At(.03,.03,.7,8),pt.koyu,.36,.34,.12,.2,0,.3),H(W,At(.03,.03,.7,8),pt.koyu,.36,.34,-.12,-.2,0,.3);let nt=Ke(W);nt.position.set(T+.42,m+.06,-f*.62),p.add(nt)}let ct=new qt;ct.position.set(h*.26+h*.14,d*.5,0),Wt.add(ct);let yt=new qt,_t=h*.24+(58+s*4.6)*o,Vt=(9+s*.85)*o,wt=s>=8,Jt=wt?Vt*.4:Vt*.5;H(yt,ce(.34,d*.5,wt?Vt*2.6:Vt*2.1,.06),a.koyu,.06,0,0),(wt?[-Vt*.62,Vt*.62]:[0]).forEach(W=>{if(H(yt,At(Jt*.86,Jt*1.1,_t,18),pt.celik,_t/2,0,W,0,0,-Math.PI/2),H(yt,At(Jt*.6,Jt*.6,.02,14),pt.siyah,_t+.004,0,W,0,0,-Math.PI/2),s>=2&&H(yt,At(Jt*1.36,Jt*1.36,.46,18),a.ana,_t*.36+.24,0,W,0,0,-Math.PI/2),s>=4&&(H(yt,At(Jt*1.55,Jt*1.55,.34,18),pt.koyu,_t-.16,0,W,0,0,-Math.PI/2),[-.24,-.1].forEach(nt=>H(yt,ce(.06,Jt*1.2,Jt*3.2,.01),pt.siyah,_t+nt,0,W)),H(yt,At(Jt*.8,Jt*.8,.03,14),pt.siyah,_t+.01,0,W,0,0,-Math.PI/2)),r.ry)for(let nt=0;nt<4;nt++)H(yt,At(Jt*1.42,Jt*1.42,.08,18),pt.isin,_t*.36+.6+nt*.17,0,W,0,0,-Math.PI/2)});let Qt=Ke(yt);ct.add(Qt);let _e=new Ze,ue=new Ti,xe=_n(0,0,1),B=_n(0,0,0),kt=_n(1,1,1),ne={kok:u,kule:Wt,namlu:ct,olcu:{L:l*e.s,yuk:(m+d)*e.s,en:(f+.15)*e.s,tepe:(m+d+(r.rk?.75:r.mk?.4:.2))*e.s},uz:_t,guncelle(W,nt,ke){K.offset.x=W/e.s/.62%1,ue.setFromAxisAngle(xe,-W/e.s/et),lt.forEach(([Zt,le,P,E],J)=>{_e.compose(B.set(Zt,le,P),ue,kt.set(E,E,1)),ot.forEach(vt=>vt.setMatrixAt(J,_e))}),ot.forEach(Zt=>{Zt.instanceMatrix.needsUpdate=!0}),Qt.position.x=-nt,ge.rotation.z=ct.rotation.z*.9},ucu(W){return u.updateMatrixWorld(!0),ct.localToWorld(W.set(_t+.08,0,0))},mili(W){return u.updateMatrixWorld(!0),ct.getWorldPosition(W)},mkUcu(W){return ge.localToWorld(W.set(.8,0,0))},rkUcu(W){return Wt.localToWorld(W.set(-h*.3,d+.7,0))},hvUcu(W){return p.localToWorld(W.set(T+.7,m+1,-f*.62))},at(){Ri(u),k.dispose(),K.dispose(),Oe.dispose()}};return ne.guncelle(0,0,0),ne}var LM=pe(3817800,{roughness:.5,metalness:.25}),DM=pe(5860165,{roughness:.6}),Df=pe(12083502,{roughness:.6}),wm=pe(2372412,{roughness:.2,metalness:.3}),Lf=pe(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),NM=new ni({color:2764595});function kM(n,t){let e=new qt,i=new qt,s=[],r=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?DM:LM,l=null;H(i,ce(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),H(i,ce(.26,.1,.46,.04),pt.celik,0,.13,.04),H(i,ce(.3,.13,.16,.05),wm,0,.02,-.4),H(i,ce(.05,.05,.1,.01),pt.stop,0,.06,.42),H(i,At(.012,.012,.3,6),pt.siyah,.09,.28,.2);for(let c=0;c<r;c++){let h=(c+.5)*Math.PI*2/r,d=Math.sin(h)*a,f=Math.cos(h)*a;H(i,ce(.07,.06,a,.02),c%2?pt.siyah:o,d/2,.03,f/2,0,h,0),H(i,At(.055,.075,.16,12),pt.celik,d,.08,f),H(i,At(.078,.078,.03,12),c%2?Df:pt.koyu,d,.02,f);let u=new qt;H(u,new Ws(.33,22),pt.pervane,0,0,0,-Math.PI/2),H(u,ce(.6,.012,.05,.005),NM),H(u,At(.03,.03,.05,8),pt.krom),u.position.set(d,.19,f),u.userData.y=c%2?1:-1,e.add(u),s.push(u)}if([-1,1].forEach(c=>{H(i,At(.018,.018,.26,6),pt.siyah,c*.2,-.2,-.16,0,0,c*.3),H(i,At(.018,.018,.26,6),pt.siyah,c*.2,-.2,.18,0,0,c*.3),H(i,At(.02,.02,.62,6),pt.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")H(i,ce(.24,.1,.3,.03),pt.koyu,0,-.14,0),l=Nf(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(H(i,At(.035,.035,.5,10),pt.celik,.12,-.13,-.28,Math.PI/2),H(i,ce(.14,.12,.26,.03),pt.koyu,.12,-.12,-.02),H(i,new Vn(.085,14,10),wm,-.11,-.13,-.3),t){H(i,ce(.18,.13,.34,.04),pt.beyaz,0,.24,-.1),H(i,At(.045,.06,.24,14),pt.koyu,0,.24,-.36,-Math.PI/2),H(i,At(.034,.034,.03,12),Lf,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)H(i,At(.075,.075,.03,14),Lf,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>H(i,ce(.03,.16,.2,.01),pt.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>H(i,ce(.26,.02,.18,.01),Lf,c*.3,.1,.2,0,0,c*.25))}return e.add(Ke(i)),e.traverse(c=>{c.isMesh&&c.material!==pt.pervane&&(c.castShadow=!0)}),{g:e,perv:s,bomba:l}}function Nf(){let n=new qt;return H(n,new Vn(.2,16,12).scale(1,1.25,1),pt.koyu),H(n,At(.205,.205,.05,16),Df,0,.02,0),H(n,At(.05,.12,.16,10),pt.celik,0,.27,0),[0,1].forEach(t=>H(n,ce(t?.02:.3,.14,t?.3:.02,.005),Df,0,.33,0)),Ke(n)}var as=Math.sin,Rm=(n,t)=>Math.max(-t,Math.min(t,n));function Cm(n){let t={},e=new Bn({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new ye(new yn(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),s=new ye(i.geometry,new Bn({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,s.scale.set(.4,.4,1),i.add(s),n.add(i);let r=_n(0,0,0),a=_n(0,0,0);function o(p,x){[["sl",p>=0,p],["bd",!!x,0]].forEach(([g,m,v])=>{let T=t[g];if(T&&(!m||T.lz!==v)&&(T.g.parent&&T.g.parent.remove(T.g),T.g.traverse(S=>{S.isMesh&&S.geometry.dispose()}),delete t[g]),m&&!t[g]){let S=kM(g,Math.max(0,v));t[g]=Object.assign(S,{t:g,lz:v,p:_n(0,0,0),v:_n(0,0,0),a:_n(0,0,0),y:0,rx:0,rz:0,faz:g==="sl"?0:2.4}),S.bomba&&(S.bomba.visible=!0),n.add(S.g)}})}let l=p=>{Object.values(t).forEach(x=>{x.g.parent!==p&&p.add(x.g)})};function c(p,x,g){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*x*13})}function h(p,x,g){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(v=>{let T=v.t==="sl"?-1:1;v.g.position.set(T*(m.en+.75),m.tepe*.8+.5+as(x*1.3+v.faz)*.12,v.t==="sl"?-.6:.9),v.g.rotation.set(as(x*.9+v.faz)*.05,T*.12+as(x*.5)*.1,as(x*1.1+v.faz)*.05),v.g.scale.setScalar(1.05),c(v,g||.016)})}function d(p,x,g,m){p.p.set(x,g,m),p.v.set(0,0,0)}function f(p,x,g,m,v,T,S){l(n);let C=T+p.faz*3;r.set(x.x+as(C*1.1)*.22+as(C*2.3)*.08+(S||0)*.25,x.y+as(C*1.7)*.14,x.z+as(C*.9+1)*.2).sub(p.p);let M=r.length(),y=Math.min(M*2.6,m);r.multiplyScalar(M>.001?y/M:0).sub(p.v).multiplyScalar(3.4);let R=r.length();R>16&&r.multiplyScalar(16/R),p.a.lerp(r,1-Math.exp(-v*9)),p.v.addScaledVector(p.a,v),p.p.addScaledVector(p.v,v);let L=Math.atan2(-(g.x-p.p.x),-(g.z-p.p.z))-p.y;L=Math.atan2(as(L),Math.cos(L));let O=L*(1-Math.exp(-v*4));p.y+=O;let V=as(p.y),K=Math.cos(p.y),k=-(p.a.x*V+p.a.z*K),Z=-(p.v.x*V+p.v.z*K),it=p.a.x*K-p.a.z*V,$=p.v.x*K-p.v.z*V;return p.rx+=(Rm(-k*.034-Z*.026,.62)-p.rx)*(1-Math.exp(-v*7)),p.rz+=(Rm(-it*.034-$*.026-(S||0)*.08,.6)-p.rz)*(1-Math.exp(-v*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,v),M}function u(p,x,g,m,v){if(i.visible=v>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-x,a.y*2-g,a.z*2-m);let T=Math.hypot(x-a.x,g-a.y,m-a.z),S=.8+(p.lz||1)*.3;i.scale.set(S,S,T),e.opacity=.5*v,s.material.opacity=.6*v}return{L:t,kur:o,bag:l,evde:h,birak:d,uc:f,lazer:u,lazerKapa:()=>{i.visible=!1},namlu:(p,x)=>x.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var UM=[pe(7241612,{roughness:.55,metalness:.25}),pe(9071429,{roughness:.75}),pe(6190432,{roughness:.6,metalness:.15})],FM=pe(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),kf={};function OM(n,t){let e=n+"|"+t;if(kf[e])return kf[e];let i=UM[n%3],s=new qt,r=new qt,a=new qt;return[-1,1].forEach(o=>{H(s,ce(.36,.5,1.7,.16),pt.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{H(s,At(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),H(s,At(.07,.07,.42,10),pt.celik,o*.62,.27,l,0,0,Math.PI/2)})}),H(s,ce(.95,.3,1.3,.06),pt.koyu,0,.45,0),H(s,At(.2,.26,.3,14),pt.celik,0,.7,0),H(r,ce(1.35,1.25,.85,.1),i,0,1.45,-.55),H(r,ce(1.42,.12,.92,.03),pt.koyu,0,2.02,-.55),H(r,ce(1.42,.12,.92,.03),pt.koyu,0,.92,-.55),[-1,1].forEach(o=>{H(r,At(.2,.2,.2,14),pt.celik,o*.78,1.78,-.55,0,0,Math.PI/2),H(r,At(.05,.05,.6,8),pt.koyu,o*.42,1.75,-1.05)}),H(r,At(.13,.16,.18,12),pt.celik,0,2.15,-.55),H(r,ce(.86,.6,.66,.1),i,0,2.52,-.52),H(r,ce(.7,.24,.06,.03),pt.siyah,0,2.58,-.18),[-1,1].forEach(o=>{H(r,At(.085,.085,.05,16),FM,o*.18,2.58,-.14,Math.PI/2),H(r,ce(.08,.26,.26,.03),pt.koyu,o*.47,2.52,-.52)}),H(r,At(.018,.018,.42,6),pt.siyah,.26,3,-.6),H(r,new Vn(.06,10,8),pt.kirmizi,.26,3.22,-.6),H(r,ce(.36,.05,.04,.01),pt.celik,0,2.33,-.18),H(r,ce(.2,.86,.24,.05),i,-.86,1.38,-.5),H(r,$n(ii([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),pt.celik,-.86,.86,-.5),t?(H(a,ce(.26,.26,.5,.06),i,0,0,0),H(a,At(.17,.2,.9,16),pt.celik,0,0,.6,Math.PI/2),H(a,At(.22,.22,.12,16),pt.koyu,0,0,1,Math.PI/2),H(a,At(.15,.15,.13,14),pt.siyah,0,0,1,Math.PI/2),H(a,new Vn(.24,14,10),pt.pirinc,0,.26,.05)):(H(a,ce(.2,.2,.86,.05),i,0,0,.3),H(a,At(.1,.1,.24,12),pt.celik,0,0,.78)),kf[e]={alt:Ke(s),ust:Ke(r),kol:Ke(a)}}function Im(n,t){let e=OM(n,t),i=new qt,s=e.alt.clone(),r=e.ust.clone(),a=e.kol.clone();return a.position.set(.9,1.76,-.55),r.add(a),i.add(s,r),{g:i,alt:s,ust:r,kol:a}}function Go(){let n=new ye(new yr(.95,1.25,36).rotateX(-Math.PI/2),new Bn({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var Hi=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Gn(n){return zo(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new re(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=i.r,r[a*3+1]=i.g,r[a*3+2]=i.b;return t.setAttribute("color",new En(r,3)),t}))}var zM=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function Pm(n,t){let e=new mh({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=_r,e.toneMapping=Ao,e.toneMappingExposure=.86;let i=new Gs,s=new On(44,1,.5,420),r=new On(44,1,.5,420),a=new va(e),o=a.fromScene(new _h,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new fa(16777215,8947848,1.2),c=new da(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new ia(16777215,40,190);let h=new ni({vertexColors:!0,flatShading:!0}),d=new ni({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],u=0,p=0,x=0,g=1,m=1;function v(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[u])),e.setSize(g,m,!1),c.castShadow=u<4}function T(_){if(p++,x+=_,p<80)return;let A=x/p;p=0,x=0,A>.026&&u<f.length-1&&(u++,v())}function S(_,A){g=_,m=A,[s,r].forEach(I=>{I.aspect=_/A,I.fov=_>=A?50:57,I.updateProjectionMatrix()}),v()}function C(_,A){let I=t.rng(A);return Cs(256,256,D=>{for(let N=0;N<4;N++){D.fillStyle=_[Math.floor(I()*3)],D.fillRect(0,N*64,256,64),D.strokeStyle="rgba(80,48,18,.3)",D.lineWidth=2;for(let q=0;q<5;q++){let Q=N*64+6+I()*52,Mt=I()*8-4;D.beginPath(),D.moveTo(0,Q),D.bezierCurveTo(80,Q+Mt,170,Q-Mt,256,Q),D.stroke()}D.fillStyle="rgba(66,38,14,.75)",D.fillRect(0,N*64,256,3),D.beginPath(),D.arc(12,N*64+32,3.4,0,7),D.arc(244,N*64+32,3.4,0,7),D.fill()}},!0)}let M={a:pe(16777215,{map:C(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:pe(16777215,{map:C(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:pe(16777215,{map:C(["#80552C","#744A25","#8C6034"],13),roughness:.9})};M.a.userData.kutuUv=M.b.userData.kutuUv=M.k.userData.kutuUv=.42;let y=pe(5857642,{roughness:.5,metalness:.4}),R=pe(2365197,{roughness:1}),F=pe(14997176,{roughness:.95,side:yi}),L=pe(13482894,{roughness:1}),O=pe(8226445,{roughness:.4,metalness:.5}),V=[];function K(_){let A=0;for(let I of V){let D=(_-I.z)/I.w;if(D>-.5&&D<.5){let N=Math.cos(D*Math.PI);A+=I.h*N*N}}return A}let k=_=>1-Hi(26,62,_),Z=null,it=null,$=null,gt=null,et=0,lt=new ye(new Vn(330,24,16),new Bn({side:Cn,fog:!1,depthWrite:!1}));lt.renderOrder=-2,i.add(lt);function ot(_,A,I,D){let N=new Oi(_,A,Math.max(1,I.length)),q=new xn;return N.count=I.length,I.forEach((Q,Mt)=>{q.position.set(Q[0],Q[1],Q[2]),q.rotation.set(0,Q[4]||0,0),q.scale.setScalar(Q[3]),Q[5]&&(q.scale.y*=Q[5]),q.updateMatrix(),N.setMatrixAt(Mt,q.matrix)}),N.castShadow=!!D,N.receiveShadow=!!D,N.frustumCulled=!1,Z.add(N),N}function Wt(_,A,I,D,N){V=D||[],Z&&(Ri(Z),Ri(it)),$=zM[_];let q=$,Q=t.rng(A*313+7);Z=new qt,it=new qt,i.add(Z,it),et=I,i.fog.color.set(q.sis),i.fog.near=45,i.fog.far=q.bitki==="us"||q.bitki==="volkan"?210:230,l.color.set(q.goge[0]),l.groundColor.set(q.goge[1]),l.intensity=q.goge[2],c.color.set(q.gunes[0]),c.intensity=q.gunes[1],lt.material.map&&lt.material.map.dispose();let Mt="#"+new re(q.sis).getHexString();lt.material.map=Cs(512,512,(Pt,jt,Ee)=>{let Ne=Pt.createLinearGradient(0,0,0,Ee);if(Ne.addColorStop(0,q.gok[0]),Ne.addColorStop(.3,q.gok[0]),Ne.addColorStop(.42,q.gok[1]),Ne.addColorStop(.495,q.gok[2]),Ne.addColorStop(.51,Mt),Ne.addColorStop(1,Mt),Pt.fillStyle=Ne,Pt.fillRect(0,0,jt,Ee),q.bitki==="us"){Pt.fillStyle="rgba(215,226,242,.75)";for(let Un=0;Un<190;Un++)Pt.beginPath(),Pt.arc(Q()*jt,Ee*(.1+Q()*.36),.35+Q()*.5,0,7),Pt.fill()}}),lt.material.needsUpdate=!0;let Ft=34,Gt=-(I+190),de=new Kn(200,Ft-Gt,66,Math.round((Ft-Gt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Ft+Gt)/2),se=de.attributes.position,Fe=new Float32Array(se.count*3),Re=q.yer.map(Pt=>new re(Pt)),De=new re(q.yol),nn=new re;for(let Pt=0;Pt<se.count;Pt++){let jt=se.getX(Pt),Ee=se.getZ(Pt),Ne=Math.abs(jt),Un=Math.sin(jt*.19+Ee*.11)+Math.sin(jt*.07-Ee*.17+2)*1.2,sn=Hi(13,40,Ne)*(2.4+Un*1.7)+Math.max(0,Ne-38)*.16+(Ne>4?Math.sin(jt*.9+Ee*.7)*.05:0)+K(Ee)*k(Ne);se.setY(Pt,sn),nn.copy(Re[0]).lerp(Re[1],Hi(-1,1.6,Un)).lerp(Re[2],Hi(.55,1,Math.sin(jt*.37-Ee*.29))*.6),nn.lerp(De,(1-Hi(2.6,5.2,Ne))*.85),Fe.set([nn.r,nn.g,nn.b],Pt*3)}de.setAttribute("color",new En(Fe,3)),de.computeVertexNormals();let Ve=new ye(de,new ni({vertexColors:!0}));Ve.receiveShadow=!0,Z.add(Ve);let Sn=Pt=>{let jt=new Kn(.62,Ft-Gt,1,Math.round((Ft-Gt)/1.6)).rotateX(-Math.PI/2).translate(Pt,.02,(Ft+Gt)/2),Ee=jt.attributes.position;for(let Ne=0;Ne<Ee.count;Ne++)Ee.setY(Ne,Ee.getY(Ne)+K(Ee.getZ(Ne)));return jt.computeVertexNormals(),jt},fi=[];[-1.05,1.05].forEach(Pt=>fi.push([Sn(Pt),De.clone().multiplyScalar(.84)]));let Yn=new ye(Gn(fi),h);Yn.receiveShadow=!0,Z.add(Yn);let fs=(Pt,jt)=>{let Ee=Math.abs(Pt),Ne=Math.sin(Pt*.19+jt*.11)+Math.sin(Pt*.07-jt*.17+2)*1.2;return Hi(13,40,Ee)*(2.4+Ne*1.7)+Math.max(0,Ee-38)*.16+K(jt)*k(Ee)},Ki=[],ks=[],ud=[],jh=()=>Q()<.5?-1:1;for(let Pt=Ft-14;Pt>Gt+20;Pt-=2.1){let jt=jh()*(17+Q()*Q()*62);Ki.push([jt,fs(jt,Pt)-.1,Pt,.9+Q()*.9,Q()*6])}for(let Pt=Ft-10;Pt>Gt+20;Pt-=5.5){let jt=jh()*(16.5+Q()*40);ks.push([jt,fs(jt,Pt)-.2,Pt+Q()*3,.8+Q()*1.1,Q()*6])}for(let Pt=Ft;Pt>Gt+30;Pt-=1.5){let jt=jh()*(4.6+Q()*13);ud.push([jt,fs(jt,Pt),Pt,.12+Q()*.22,Q()*6,.7])}let La=(Pt,jt)=>Gn([[new mr(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Pt],[new mr(.8,0).translate(1.2,.35,.4),jt]]),fd=(Pt,jt,Ee)=>Gn([[At(.18,.26,1.2,7).translate(0,.6,0),Ee?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Ne=>[[new Tn(1.7-Ne*.36,1.9,8).translate(0,1.9+Ne*1,0),Ne%2?Pt:jt],...Ee?[[new Tn(1.2-Ne*.26,1.34,8).translate(0,2.2+Ne*1,0),"#BFCDD4"]]:[]])]),w0=(Pt,jt)=>Gn([0,1,2,3].map(Ee=>[At(2.3-Ee*.35,2.7-Ee*.35,1.8,7).rotateY(Ee).translate(Math.sin(Ee)*.25,.9+Ee*1.75,0),Ee%2?Pt:jt]).concat([[At(2,1.5,.9,7).translate(.2,7.6,0),Pt]])),Ji=q.bitki;if(Ji==="cam"&&(ot(fd("#3d5234","#33472d"),h,Ki),ot(La("#7c8078","#6d716a"),h,ks)),Ji==="kar"&&(ot(fd("#94a9a8","#8b9f9f",!0),h,Ki),ot(La("#b9c6cf","#abb9c4"),h,ks)),Ji==="kanyon"&&(ot(w0("#a35c3e","#b56d48"),h,ks.map(Pt=>[Pt[0]*1.35,Pt[1]-.4,Pt[2],Pt[3],Pt[4]])),ot(La("#a8623f","#8f5236"),h,Ki.filter((Pt,jt)=>jt%2)),ot(Gn([[new Vs(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Pt=>[[new Vs(.17,.5,3,7).rotateZ(Math.PI/2).translate(Pt*.5,1.2+Pt*.25,0),"#577246"],[new Vs(.17,.7,3,7).translate(Pt*.82,1.65+Pt*.25,0),"#5e7a4c"]])]),h,Ki.filter((Pt,jt)=>jt%2===0))),Ji==="volkan"&&(ot(Gn([[new Tn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new Tn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),h,Ki.filter((Pt,jt)=>jt%2)),ot(La("#4a3a3b","#3d2f31"),h,ks),ot(Gn([[new yn(1.5,1.7,.1,9),"#a8482b"],[new yn(.95,1,.13,8),"#c9683a"]]),new Bn({vertexColors:!0}),ks.map((Pt,jt)=>[Math.sign(Pt[0])*(15+jt*7%9),fs(15+jt*7%9,Pt[2])+.22,Pt[2]-4,1,0]).filter((Pt,jt)=>jt%2))),Ji==="us"){let Pt=Gn([[Se(6,3.4,5,0,1.7,0),"#3c4b57"],[new yn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[Se(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),jt=Gn([...[-1,1].flatMap(sn=>[-1,1].map(cr=>[At(.1,.12,6,6).translate(sn*.9,3,cr*.9),"#46535e"])),[Se(2.6,.2,2.6,0,6,0),"#46535e"],[Se(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[Se(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),Ee=Gn([[Se(.12,1.7,.12,-1.6,.85,0),"#53616b"],[Se(3.2,.09,.06,0,1.45,0),"#5b6973"],[Se(3.2,.09,.06,0,.8,0),"#5b6973"]]),Ne=ks.filter((sn,cr)=>cr%3===0).map(sn=>[Math.sign(sn[0])*(24+Math.abs(sn[0])*.5),.4+fs(24+Math.abs(sn[0])*.5,sn[2])*.6,sn[2],1,0]);ot(Pt,h,Ne),ot(new Kn(1.5,.7).translate(1.9,2.6,2.56),new Bn({color:12560744}),Ne),ot(jt,h,ks.filter((sn,cr)=>cr%3===1));let Un=[];for(let sn=Ft;sn>Gt+20;sn-=3.2)Un.push([-15.5,.2,sn,1,Math.PI/2],[15.5,.2,sn,1,Math.PI/2]);ot(Ee,h,Un),ot(La("#4a5a5e","#3e4c52"),h,Ki.filter((sn,cr)=>cr%3===0))}ot(new mr(1,0),new ni({color:new re(q.yer[1]).lerp(new re(9079430),.35),flatShading:!0}),ud),T0(A,I,fs,N);let Da=[],R0=new re(q.sis);for(let Pt=0;Pt<46;Pt++){let jt=-2.9+5.8*(Pt+Q()*.7)/46,Ee=215+Q()*60,Ne=20+Q()*34*(.45+Math.min(1,Math.abs(jt)*1.5)),Un=new re(q.dag[Pt%2]).lerp(R0,(Ee-215)/110+.12),sn=Ji==="kanyon"?new yn(15+Q()*9,24+Q()*10,Ne*.8,7):new Tn(26+Q()*24,Ne,7,3);sn.rotateY(Q()*6).translate(Math.sin(jt)*Ee,Ne*.36-3,-Math.cos(jt)*Ee),Da.push([sn,Un]),Ji==="kar"&&Da.push([new Tn(9+Q()*5,Ne*.3,7).translate(Math.sin(jt)*(Ee-1),Ne*.76-2,-Math.cos(jt)*(Ee-1)),"#d9e3e9"])}Ji==="volkan"&&(Da.push([new yn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new yn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Pt,jt])=>{for(let Ee=0;Ee<7*jt;Ee++){let Ne=13+Ee*6.63,Un=70-Ee*9.4,sn=Pt+Math.sin(Ee*1.7)*.07;Da.push([Se(2.6+Ee*.35,12.4,2.6).rotateX(-.62).rotateY(-sn).translate(52+Math.sin(-sn)*Ne*.97,Un,-205+Math.cos(sn)*Ne*.97),Ee%2?"#b9552f":"#c26238"])}}));let C0=new ye(Gn(Da),new ni({vertexColors:!0,flatShading:!0,fog:!1}));if(it.add(C0),Ji==="us"){let Pt=new ye(new Ws(15,40),new Bn({fog:!1,map:Cs(256,256,jt=>{jt.fillStyle="#cdd7e2",jt.fillRect(0,0,256,256),jt.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(Ee=>{jt.beginPath(),jt.arc(...Ee,0,7),jt.fill()})})}));Pt.position.set(74,96,-260),Pt.lookAt(0,0,0),it.add(Pt)}let dd=[];for(let Pt=0;Pt<13;Pt++){let jt=-2.4+4.8*Q(),Ee=235,Ne=62+Q()*60,Un=3.4+Q()*3.4;for(let sn=0;sn<5;sn++)dd.push([new yo(1,2).scale(Un*(1.7+Q()),Un*(.55+Q()*.3),Un).translate(Math.sin(jt)*Ee+(sn-2)*Un*1.5,Ne+Q()*Un*.6,-Math.cos(jt)*Ee),"#ffffff"])}let I0=new ye(Gn(dd),new ni({color:new re(q.gok[1]).lerp(new re(16777215),Ji==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new re(q.gok[1]).multiplyScalar(.25)}));it.add(I0),[Z,it].forEach(Pt=>Pt.traverse(jt=>{jt!==Pt&&(jt.updateMatrix(),jt.matrixAutoUpdate=!1)})),X.count=0,bt.length=0,ge.forEach(Pt=>{Pt.visible=!1}),B()}let Ht=170,X=new Oi(new Rn(1,1,1),pe(16777215,{roughness:.85}),Ht),bt=[],Lt=new xn,ee=new re;for(let _=0;_<Ht;_++)X.setColorAt(_,ee.set(16777215));X.count=0,X.frustumCulled=!1,X.castShadow=!0,i.add(X);let Ot=["#B9854C","#A97540","#C29158","#8a5a2c"],xt=Math.random;function Oe(_,A,I,D,N,q,Q=1){for(let Mt=0;Mt<q;Mt++){let Ft=xt()*6.28,Gt=xt()*D*.8;bt.push({x:_+Math.cos(Ft)*Gt,y:A+Math.sin(Ft)*Gt,z:I+xt()*.2,vx:(Math.cos(Ft)*2.6+(xt()-.5)*2)*Q,vy:(2+Math.sin(Ft)*2.4+xt()*3)*Q,vz:(-1.2-xt()*3.4)*Q,a:xt()*6,b:xt()*6,va:(xt()-.5)*9,vb:(xt()-.5)*7,w:D*(.22+xt()*.34),h:D*(.12+xt()*.16),d:.1+xt()*.08,om:1.5+xt()*.6,c:N&&Mt%3===0?N:Ot[Mt%4]})}bt.length>Ht&&bt.splice(0,bt.length-Ht)}function ae(_){for(let A=bt.length-1;A>=0;A--){let I=bt[A];I.vy-=12*_,I.x+=I.vx*_,I.y+=I.vy*_,I.z+=I.vz*_,I.a+=I.va*_,I.b+=I.vb*_;let D=K(I.z)+.08;I.y<D&&(I.y=D,I.vy<-1?I.vy*=-.28:I.vy=0,I.vx*=.7,I.vz*=.7,I.va*=.6,I.vb*=.6),(I.om-=_)<=0&&bt.splice(A,1)}X.count=bt.length,bt.forEach((A,I)=>{let D=Math.min(1,A.om*2.4);Lt.position.set(A.x,A.y,A.z),Lt.rotation.set(A.a,A.b,A.a*.6),Lt.scale.set(A.w*D,A.h*D,A.d*D),Lt.updateMatrix(),X.setMatrixAt(I,Lt.matrix),X.setColorAt(I,ee.set(A.c))}),X.instanceMatrix.needsUpdate=!0,X.instanceColor.needsUpdate=!0}let be=Cs(64,64,_=>{let A=_.createRadialGradient(32,32,2,32,32,31);A.addColorStop(0,"rgba(255,255,255,.85)"),A.addColorStop(.5,"rgba(255,255,255,.4)"),A.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=A,_.fillRect(0,0,64,64)}),ge=[];for(let _=0;_<44;_++){let A=new no(new ra({map:be,transparent:!0,opacity:0,depthWrite:!1}));A.visible=!1,i.add(A),ge.push(A)}function ct(_,A,I,D,N,q,Q=0,Mt=0,Ft=0,Gt=.42){for(let de=0;de<D;de++){let se=ge.find(Fe=>!Fe.visible);if(!se)return;se.visible=!0,se.material.color.set(q||$.yol).multiplyScalar(.8),se.material.opacity=0,se.position.set(_+(xt()-.5)*N,A+(xt()-.5)*N*.6,I+(xt()-.5)*N),se.userData={vx:Q*(.4+xt()*.6)+(xt()-.5)*.7,vy:Mt*(.4+xt()*.6)+.25+xt()*.4,vz:Ft*(.4+xt()*.6)+(xt()-.5)*.7,r:N*(.8+xt()*.5),t:0,om:.9+xt()*.5,g:Gt},se.scale.setScalar(.01)}}function yt(_){ge.forEach(A=>{if(!A.visible)return;let I=A.userData;if(I.t+=_,I.t>=I.om){A.visible=!1;return}let D=I.t/I.om;I.vx*=Math.exp(-_*2),I.vz*=Math.exp(-_*2),A.position.x+=I.vx*_,A.position.y+=I.vy*_,A.position.z+=I.vz*_,A.scale.setScalar(I.r*(.8+D*1.5)),A.material.opacity=Math.min(1,D*7)*(1-D)*I.g})}let _t={};function Vt(_,A,I,D,N){let q=[_,A,I,D,N].join("|");if(_t[q])return _t[q];let Q=_==="kapak"?t.kapak(64):t.tahta(_,64,A,I,D,N),Mt=new pr(Q);Mt.colorSpace=Hn,Mt.anisotropy=4;let Ft=pe(16777215,{map:Mt,alphaTest:.5,roughness:.8});return Ft.userData.oran=Q.olcu/64,_t[q]=Ft}let wt=(()=>{let _=new Es;return _.moveTo(-1,.9),_.lineTo(0,1),_.lineTo(1,.9),_.lineTo(.94,-.15),_.quadraticCurveTo(.7,-.75,0,-1),_.quadraticCurveTo(-.7,-.75,-.94,-.15),_.closePath(),_})(),Jt={yuvarlak:new yn(1,1,.2,32).rotateX(Math.PI/2),kare:new Rn(2,2,.2),kalkan:new xr(wt,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};Jt.kapak=Jt.yuvarlak;let Qt=new Kn(1,1),_e=new Rn(1,1,1),ue=[],xe=[];function B(){ke.forEach(_=>{_.visible=!1}),J([],0),ue.forEach(_=>i.remove(_)),ue=[],xe.forEach(_=>Ri(_.g)),xe=[],me&&(Ri(me.g),me=null),hd(),Object.values(Cr).forEach(_=>_.forEach(A=>{A.visible=!1}))}let kt=new Vn(.5,18,14),ne={kar:pe(14542572,{roughness:.95}),cam:pe(11106618),kanyon:pe(6258566),volkan:pe(10129034),us:pe(9075270)},W=()=>{let _=new ye(kt,ne[$.bitki]);return _.castShadow=!0,i.add(_),ue.push(_),_},nt=()=>ne[$.bitki].color.getHex(),ke=[Go(),Go(),Go(),Go()];ke.forEach(_=>i.add(_));let Zt=(_,A,I,D)=>{let N=ke[_];N.visible=D>.01,N.visible&&(N.position.set(A,K(I)+.09,I),N.material.opacity=.8*D)},le=new Tn(.26,.5,4).rotateX(Math.PI),P=pe(14263083,{roughness:.6}),E=[0,1,2].map(()=>{let _=new ye(le,P);return _.visible=!1,i.add(_),_}),J=(_,A)=>E.forEach((I,D)=>{let N=_[D];I.visible=!!N,N&&(I.position.set(N.x,N.y+N.r+(N.guc?2.1:N.tip==="robot"?1.3:.55)+Math.sin(A*2)*.08,N.z),I.rotation.y=A*.8)});function vt(_,A,I){let D=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let N=0;N<20;N++){let q=xt()*6.28;bt.push({x:_+Math.cos(q)*.5,y:A-.7+xt()*1.7,z:I-.4+xt()*.4,vx:Math.cos(q)*2.6,vy:2+xt()*3.4,vz:Math.sin(q)*2.2,a:xt()*6,b:xt()*6,va:(xt()-.5)*6,vb:(xt()-.5)*5,w:.25+xt()*.4,h:.18+xt()*.3,d:.14+xt()*.2,om:1.9+xt()*.7,c:D[N%4]})}}function mt(_){if(_.tip==="fici"){M0(_);return}let A=new qt,I=new qt;A.add(I),A.userData={tb:I,k:""},_.nes=A;let D=_.kilit?"kapak":_.sekil,N=new ye(Jt[D],_.zirh||_.kilit?y:M.k);N.scale.set(_.r*(_.zirh?1.05:.99),_.r*(_.zirh?1.05:.99),1),N.castShadow=!0,N.receiveShadow=!0;let q=new ye(Qt,Vt(D,_.renk,0,_.no,_.zirh));if(q.position.z=.108,q.receiveShadow=!0,I.add(N,q),A.userData.yz=q,A.userData.bd=N,_.tip==="robot"){let Q=Im(_.tn,_.atar);A.add(Q.g),A.userData.rb=Q,_.guc&&(A.userData.cb=ut(A),Q.g.scale.setScalar(1.16))}if(_.tip==="balon"){let Q=v0(_.renk).clone();Q.position.y=_.r,A.add(Q)}if(_.tip==="araba"){let Q=new ye(_e,M.a);Q.castShadow=!0,A.add(Q),A.userData.kz=Q;let Mt=new qt;H(Mt,Se(1.9,.3,1.1),M.b,0,.62,0),[-.6,.6].forEach(Gt=>[-.5,.5].forEach(de=>H(Mt,At(.3,.3,.16,14),pt.siyah,Gt,.3,de,Math.PI/2)));let Ft=Ke(Mt);Ft.traverse(Gt=>{Gt.castShadow=!0}),A.add(Ft),A.userData.ar=Ft}if(_.tip==="dik"||_.tip==="cik"||_.tip==="kacak"){let Q=new ye(_e,M.a);if(Q.castShadow=!0,A.add(Q),A.userData.kz=Q,_.tip!=="cik"){let Mt=new ye(_e,M.k);Mt.castShadow=!0,A.add(Mt),A.userData.ay=Mt}}_.tip==="ip"&&[-1,1].forEach(Q=>{let Mt=new ye(_e,L);A.add(Mt),A.userData["i"+Q]=Mt}),i.add(A),ue.push(A)}let It=[2238508,13208110,15327172].map(_=>new Bn({color:_,fog:!1})),zt=new Kn(1,1),ut=_=>{let A=new qt;return It.forEach((I,D)=>{let N=new ye(zt,I);N.position.z=D*.012,A.add(N)}),A.children[0].scale.set(2.14,.34,1),A.children[2].scale.set(.05,.34,1),A.children[2].position.x=-1+2*.35,_.add(A),A};function ft(_){_.nes&&(i.remove(_.nes),ue=ue.filter(A=>A!==_.nes),_.nes=null)}function Dt(_,A){let I=_.nes;if(!I)return;let D=I.userData;if(_.tip==="fici"){S0(_,A);return}let N=(_.k===void 0?1:_.k)*(_.git!==void 0?_.git:Math.max(0,Math.min(1,_.gel)));if(_.k!==void 0&&I.scale.setScalar(.3+.7*N),I.visible=N>.01,!I.visible)return;let q=_.kilit?"kapak":_.sekil,Q=Math.max(0,Math.min(3,Math.ceil((1-_.hp/_.mhp)*3))),Mt=q+Q;if(D.k!==Mt){D.k=Mt;let se=Vt(q,_.renk,q==="kapak"?0:Q,_.no,_.zirh);D.yz.material=se,D.yz.scale.setScalar(se.userData.oran*_.r),q!=="kapak"&&D.bd.geometry!==Jt[q]&&(D.bd.geometry=Jt[q])}let Ft=1-(1-N)*(1-N),Gt=_.tip==="dik"||_.tip==="kacak"||_.tip==="cik"||_.tip==="araba";D.ar&&D.ar.position.set(0,-_.y,-.25);let de=Gt?(1-Ft)*(_.y+_.r+.4):0;if(I.position.set(_.x,_.y-de,_.z),D.tb.scale.setScalar(Gt?1:.25+.75*Ft),D.tb.rotation.set(-_.sal*.16+Math.sin(A*11)*_.sal*.05,Gt?Math.PI*(1-Hi(.62,1,N)):0,(_.a||0)*.6+(_.don||0)),D.cb){let se=Math.max(.001,_.hp/_.mhp),Fe=D.cb.children[1];D.cg=(D.cg===void 0?1:D.cg)+(se-(D.cg===void 0?1:D.cg))*.14,Fe.scale.set(2*D.cg,.2,1),Fe.position.x=-1+D.cg,D.cb.position.set(0,2.55,.3)}if(D.rb){let se=D.rb;se.g.position.y=-_.y,se.alt.rotation.y=_.ay||0,se.ust.rotation.z=(_.eg||0)+Math.sin(A*11)*_.sal*.03,se.kol.rotation.x=-(_.kolA||0)+(_.atar?0:.7),I.scale.setScalar(.6+.4*Ft)}if(D.kz){let se=_.y-0;D.kz.scale.set(.2,se+.2,.16),D.kz.position.set(0,-se/2,-.2),D.ay&&(D.ay.scale.set(1,.16,.5),D.ay.position.set(0,-_.y+.08,-.2))}_.tip==="ip"&&[-1,1].forEach(se=>{let Fe=D["i"+se],Re=se*_.r*.55,De=_.r*.6,nn=_.bx+se*_.r*.55-_.x,Ve=_.by-_.y,Sn=Math.hypot(nn-Re,Ve-De);Fe.scale.set(.055,Sn*Ft,.055),Fe.position.set((Re+nn)/2,(De+Ve)/2,0),Fe.rotation.z=-Math.atan2(nn-Re,Ve-De)})}function U(_,A){let I=new qt;_(I);let D=Ke(I);D.position.z=A,i.add(D);let N={g:D,gel:0,git:null,h:9};return xe.push(N),N}let dt=(_,A,I,D)=>U(N=>{I.forEach(Q=>{H(N,Se(A-_+.5,.12,.12),O,(_+A)/2,Q,-.26),H(N,Se(A-_+.5,.05,.2),y,(_+A)/2,Q-.09,-.26)});let q=Math.max(...I)+.6;[_-.35,A+.35].forEach(Q=>{H(N,Se(.34,q,.34),y,Q,q/2,-.26),H(N,Se(.9,.2,1.1),M.k,Q,.1,-.26)})},D),at=(_,A,I,D)=>U(N=>{H(N,Se(A-_+1.6,.38,.38),M.a,(_+A)/2,I+.2,0),[_-.3,A+.3].forEach((q,Q)=>{H(N,Se(.4,I+.4,.4),M.a,q,I/2+.2,0),H(N,Se(.24,1.9,.24),M.k,q+(Q?-.65:.65),I-.65,0,0,0,Q?-.78:.78),H(N,Se(1.3,.24,1.3),M.k,q,.12,0),[-1,1].forEach(Mt=>H(N,Se(.2,1.5,.2),M.k,q,.7,Mt*.45,Mt*.6))})},D),Nt=(_,A)=>U(I=>{_.forEach(([D,N])=>{let q=Rt(N).clone();q.position.set(D,N/2,.55),I.add(q),q.children.forEach(Q=>{Q.geometry=Q.geometry.clone()})})},A),Tt={};function Rt(_){if(Tt[_])return Tt[_];let A=new qt,I=_*.13;H(A,Se(_*.94,_*.94,_*.94),M.b);for(let D of[-1,1])for(let N of[-1,1])H(A,Se(_,I,I),M.k,0,D*(_-I)/2,N*(_-I)/2),H(A,Se(I,_,I),M.k,D*(_-I)/2,0,N*(_-I)/2),H(A,Se(I,I,_),M.k,D*(_-I)/2,N*(_-I)/2,0);return[-1,1].forEach(D=>{H(A,Se(I,_*1.2,I*.7),M.k,0,0,D*_*.465,0,0,.785),H(A,Se(I*.7,_*1.2,I),M.k,D*_*.465,0,0,.785,0,0)}),Tt[_]=Ke(A)}function oe(_,A,I){let D=Rt(I).clone();return D.position.set(_,I/2+K(A),A),D.rotation.y=_*7%.6,i.add(D),ue.push(D),D}function Pe(_){i.remove(_),ue=ue.filter(A=>A!==_)}function Et(_){for(let A=xe.length-1;A>=0;A--){let I=xe[A];if(I.git!==null){if(I.git+=_,I.git>1.4){Ri(I.g),xe.splice(A,1);continue}I.g.position.y=-Hi(.1,1.4,I.git)*11}else I.gel=Math.min(1,I.gel+_*1.6),I.g.position.y=-(1-Hi(0,1,I.gel))*11}}function fe(){xe.forEach(_=>{_.git===null&&(_.git=0)})}let me=null,ht=1/40,$e=(_,A)=>new Kn(_*ht,A*ht);function Mn(_){let A=new qt;return _.forEach(I=>{let D=new qt;I({k:(Mt,Ft,Gt,de,se,Fe,Re=0,De=0,nn=0,Ve=0)=>H(D,ce(de*ht,se*ht,Fe*ht,.05),Mt,(Ft+de/2-190)*ht,(400-Gt-se/2)*ht,Re*ht,nn,Ve,De),s:(Mt,Ft,Gt,de,se,Fe=0,Re)=>H(D,At(de*ht,(Re||de)*ht,se*ht,26),Mt,(Ft-190)*ht,(400-Gt)*ht,Fe*ht,Math.PI/2),q:D,g:(Mt,Ft,Gt,de,se=0,Fe=0,Re=0,De=0)=>H(D,Mt,Ft,(Gt-190)*ht,(400-de)*ht,se*ht,Fe,Re,De)});let N=Ke(D),q=new ri().setFromObject(N),Q=q.getCenter(_n(0,0,0));N.children.forEach(Mt=>Mt.geometry.translate(-Q.x,-Q.y,-Q.z)),N.position.copy(Q),N.userData={o:Q.clone()},A.add(N)}),A}let Yi={kale:{on:66,kur:()=>{let _=(A,I)=>D=>{D.k(M.a,A,40,96,360,96);for(let N=0;N<3;N++)[-1,1].forEach(q=>D.k(M.b,A-4+N*38,14,28,32,24,q*40));[-1,1].forEach(N=>D.k(M.b,A-6+(N>0?80:0),14,28,32,24,0)),D.k(M.k,A-6,40,108,12,108),D.k(M.k,A-6,178,108,12,106),D.k(M.k,A-8,376,112,24,112),D.k(R,A+40,316,16,46,100),D.k(M.k,A+45,-46,6,62,6),D.g($n(ii([[0,0],[1.3,-.35],[0,-.75]]),.06,0),I,A+51,-44,0)};return[_(14,pt.kirmizi),_(270,pt.kirmizi),A=>{A.k(M.b,106,128,84,272,60),A.k(M.k,106,126,84,10,70),[110,152].forEach(I=>A.k(M.a,I,100,30,30,26,18))},A=>{A.k(M.b,190,128,84,272,60),A.k(M.k,190,126,84,10,70),[196,239].forEach(I=>A.k(M.a,I,100,30,30,26,18))},A=>{A.k(R,146,318,88,82,64),A.g(At(44*ht,44*ht,64*ht,24),R,190,322,0,Math.PI/2),[158,180,202,222].forEach(I=>A.k(y,I-3,292,6,108,6,34)),[330,364].forEach(I=>A.k(y,146,I,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let _=(I,D,N)=>q=>{q.g(At(5*ht,7*ht,N*ht,12),M.k,I,D+N/2,0)},A=(I,D,N,q)=>Q=>{let Mt=new yn(N*.62*ht,N*.62*ht,q*ht,14,1,!0,-.95,1.9).scale(1,1,.55);Q.g(Mt,F,I+N/2,D+q/2,-14),Q.k(M.k,I-8,D-5,N+16,9,9,4),Q.k(M.k,I-4,D+q-3,N+8,7,7,4)};return[I=>{I.g($n(ii([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),M.a,190,400,0),I.g($n(ii([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),M.k,190,400,0),I.g($n(ii([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),M.k,190,400,0),[120,160,220,260].forEach(D=>{I.k(R,D-11,334,22,20,126),I.g(At(6*ht,6*ht,30*ht,12),y,D,344,70,Math.PI/2)})},I=>{I.k(M.b,292,196,62,50,90),I.k(M.k,288,190,70,9,98)},_(96,10,250),_(286,24,220),_(190,0,260),A(34,40,124,140),A(226,50,120,140),A(140,18,100,120),I=>{I.k(M.k,-40,214,78,9,9,0,.32),I.g($n(ii([[0,0],[1.3,-.35],[0,-.75]]),.06,0),pt.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[_=>{let A=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([I,D])=>new St(I,D));_.g(new _o(A,20).rotateZ(-Math.PI/2),M.a,190,140,0),[90,160,240,310].forEach((I,D)=>_.g(new es([1.24,1.26,1.12,.8][D],.05,6,26),M.k,I,140,0,0,Math.PI/2)),_.g(new Vn(.55,18,12,0,7,0,1.6),pt.isin,160,96,0)},_=>_.k(M.b,86,206,208,14,300,0,0),_=>_.k(M.b,96,74,176,12,270,-10,0),_=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([A,I])=>_.k(M.k,A,80,8,134,8,I*96))},_=>{_.g($n(ii([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),M.b,340,150,0),_.k(M.b,318,132,52,9,130,0)},_=>{_.k(y,2,62,10,164,20,0,0),_.g(At(.36,.3,.5,16),pt.kirmizi,6,144,0,0,0,Math.PI/2)},_=>{[140,210].forEach(A=>{_.k(M.k,A,220,8,36,8,30),_.k(M.k,A,220,8,36,8,-30)}),[-34,34].forEach(A=>_.s(pt.siyah,178,262,17,12,A))}]},cark:{on:34,kur:()=>{let _=(I,D)=>{let N=new Es;return N.absarc(0,0,164*ht,I,D,!1),N.absarc(0,0,122*ht,D,I,!0),N.closePath(),$n(N,1,.05)},A=[I=>{I.s(M.k,190,172,62,48),I.s(y,190,172,30,62)}];for(let I=0;I<4;I++)A.push(D=>{D.g(_(I*Math.PI/2,(I+1)*Math.PI/2),I%2?M.a:M.b,190,172,0),[.25,.75].forEach(N=>{let q=(I+N)*Math.PI/2;D.g(Se(122*ht,.55,.5,61*ht,0,0),M.k,190,172,0,0,0,q)});for(let N=0;N<4;N++){let q=(I+(N+.5)/4)*Math.PI/2;D.g(Se(.22,.9,1.3,167*ht,0,0),M.k,190,172,0,0,0,q)}});return A}},robot:{on:62,kur:()=>[_=>{_.k(M.b,134,14,112,104,96),_.k(M.k,128,8,124,10,106),[156,206].forEach(A=>{_.k(R,A-2,92,28,12,100)}),_.k(y,120,44,14,38,40),_.k(y,246,44,14,38,40),_.k(y,186,-24,8,36,8),_.s(pt.kirmizi,190,-28,9,14)},_=>{_.k(M.a,104,140,172,166,110),_.k(M.k,98,136,184,12,120),_.k(M.k,98,296,184,14,120),_.k(y,172,116,36,26,40)},_=>{_.k(M.b,22,150,56,128,70),_.k(M.k,76,172,30,26,34),_.k(M.k,16,144,68,14,82),_.k(y,26,276,14,34,40),_.k(y,60,276,14,34,40)},_=>{_.k(M.b,302,150,56,128,70),_.k(M.k,274,172,30,26,34),_.k(M.k,296,144,68,14,82),_.k(y,306,276,14,34,40),_.k(y,340,276,14,34,40)},_=>{_.k(M.a,98,306,58,78,76),_.k(M.k,88,378,76,22,116,10)},_=>{_.k(M.a,224,306,58,78,76),_.k(M.k,214,378,76,22,116,10)}]}};function il(_,A,I,D,N){let q=Yi[_],Q=new qt,Mt=Mn(q.kur()),Ft=t.DEV[_].don?172:200;Mt.position.y=-(400-Ft)*ht;let Gt=new qt;return Gt.add(Mt),Q.add(Gt),Q.scale.setScalar(A*40),Q.position.set(I,D+(400-Ft)*A,N),i.add(Q),me={g:Q,dn:Gt,ic:Mt,tip:_,t:0,dus:!1,gel:0,y0:D+(400-Ft)*A,h:11},t.DEV[_].don&&(me.tk=U(de=>{let se=D+(400-Ft)*A;[-1,1].forEach(Fe=>{[-1,1].forEach(Re=>H(de,Se(.42,Math.hypot(se,2.2)+.4,.34),M.k,Re*1.1+I,se/2,Fe*1-.15,0,0,Re*Math.atan2(2.2,se))),H(de,Se(5.2,.3,.7),M.a,I,.15,Fe*1-.15)})},N)),t.DEV[_].asili&&(me.tk=at(I-220*A,I+220*A,D+432*A,N-.3)),q.on*A}function Pa(_,A){if(!me)return;let I=me;if(I.gel=Math.min(1,I.gel+_*.9),!I.dus){I.g.position.y=I.y0-(1-Hi(0,1,I.gel))*12,I.dn.rotation.z=-A;return}I.t+=_,I.ic.children.forEach((D,N)=>{let q=D.userData;q.v||(q.v=_n(q.o.x*.16+(N*37%7-3)*.03,.3+N%3*.12,.25+N%2*.2),q.w=_n(.16+N%3*.06,.05,-Math.sign(q.o.x||1)*(.14+N%4*.04))),!(I.t<N*.09)&&(q.v.y-=_*1.9,D.position.addScaledVector(q.v,_),D.rotation.x+=q.w.x*_,D.rotation.z+=q.w.z*_)}),I.t>3.4?(Ri(I.g),me=null):I.t>1.8&&(I.g.position.y-=_*4*(I.t-1.8))}function Vh(){me&&(me.dus=!0)}let Cr={},ar={top:()=>{let _=new qt;return H(_,At(.17,.19,.6,14),pt.pirinc,0,0,.1,-Math.PI/2),H(_,new Tn(.17,.42,14),pt.koyu,0,0,-.4,-Math.PI/2),Ke(_)},ry:()=>{let _=new qt;return H(_,At(.17,.19,.7,14),pt.isin,0,0,.1,-Math.PI/2),H(_,new Tn(.17,.5,14),pt.beyaz,0,0,-.48,-Math.PI/2),Ke(_)},mk:()=>{let _=new qt;return H(_,At(.045,.05,.5,8),pt.pirinc,0,0,0,-Math.PI/2),Ke(_)},rk:()=>{let _=new qt;return H(_,At(.14,.14,.8,12),pt.beyaz,0,0,.1,-Math.PI/2),H(_,new Tn(.14,.34,12),pt.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(A=>H(_,Se(A?.03:.5,A?.5:.03,.26),pt.kirmizi,0,0,.42)),Ke(_)},hv:()=>{let _=new qt;return H(_,new Vn(.3,16,12),pt.koyu),H(_,At(.12,.2,.3,10),pt.celik,0,0,.32,-Math.PI/2),Ke(_)}};ar.dr=ar.mk,ar.bm=Nf;let qi=Cm(i);function Ir(_){let A=Cr[_]||(Cr[_]=[]),I=A.find(D=>!D.visible);return I||(I=ar[_](),I.traverse(D=>{D.receiveShadow=!1}),i.add(I),A.push(I)),I.visible=!0,I}let sl=_n(0,0,0);function rl(_,A,I,D,N,q,Q,Mt){_.position.set(A,I,D),_.lookAt(sl.set(A-N,I-q,D-Q)),_.scale.setScalar(Mt)}let or=(_,A,I,D)=>{let N=new Oi(new Vn(D,8,6),new Bn({color:A,transparent:!0,opacity:I,depthWrite:!1}),_);return N.frustumCulled=!1,N.visible=!1,i.add(N),N},al=or(60,16777215,.8,.085),ol=or(60,16777215,.3,.06);function Ds(_,A){if(_.visible=!!A&&A.length>2,!_.visible)return;let I=Math.min(60,A.length/3|0);_.count=I;for(let D=0;D<I;D++)Lt.position.set(A[D*3],A[D*3+1],A[D*3+2]),Lt.rotation.set(0,0,0),Lt.scale.setScalar(1+D*.045),Lt.updateMatrix(),_.setMatrixAt(D,Lt.matrix);_.instanceMatrix.needsUpdate=!0}let Wh=_=>Ds(al,_),ll=_=>Ds(ol,_),cl=[pe(12165228,{roughness:1}),pe(10849628,{roughness:1})],Xh=pe(13214780,{roughness:.7}),hl=pe(10127954,{roughness:.8}),Yh=new Vs(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),ul=(_,A)=>U(I=>{_.forEach(D=>{let N=Math.round(D.h/.42),q=Math.max(2,Math.round(D.w/.95));for(let Q=0;Q<N;Q++)for(let Mt=0;Mt<q;Mt++)H(I,Yh,cl[(Q+Mt)%2],D.x-D.w/2+(Mt+.5)*D.w/q+(Q%2?.12:-.12),.2+Q*.42,D.z-A)})},A),w=(_,A,I,D)=>{let N=new qt,q=new qt;H(N,Se(.14,9,.14),y,-_/2-.14,4.5,0),H(N,Se(.14,9,.14),y,_/2+.14,4.5,0),H(q,Se(_,A,.16),O,0,0,0),[-.3,.3].forEach(Mt=>H(q,Se(_,A*.1,.02),hl,0,A*Mt,.1)),q.name="p";let Q=Ke(q);return N.add(Q),N.position.set(I,0,D),N.userData.p=Q,i.add(N),ue.push(N),N},G=(_,A,I,D,N)=>{let q=new qt,Q=new qt;H(Q,new es(D*.62,.13,6,36),M.k);for(let Ft=0;Ft<N;Ft++)H(Q,Se(D,.22,.2,D/2,0,0),M.k,0,0,0,0,0,Ft*6.2832/N);H(Q,At(.42,.42,.5,16),y,0,0,0,Math.PI/2);let Mt=Ke(Q);return Mt.position.set(0,A,-.35),q.add(Mt),[-1,1].forEach(Ft=>H(q,Se(.32,Math.hypot(A,1.5)+.2,.3),M.a,Ft*.75,A/2,-.75,0,0,Ft*Math.atan2(1.5,A))),q.position.set(_,0,I),q.userData.d=Mt,i.add(q),ue.push(q),q},st=_=>Pe(_),Y=null;function j(_,A){Y&&i.remove(Y);let I=new qt,D=new qt,N=K(_);H(I,Se(.36,1.5,.36),y,-A,.75,0),H(I,Se(.3,1.1,.3),y,A,.55,0);let q=6,Q=Mt=>{let Ft=new qt;for(let de=0;de<q;de++)H(Ft,Se(A/q-.01,.2,.16,Mt*(de+.5)*A/q,0,0),de%2?y:Xh);let Gt=Ke(Ft);return Gt.position.set(-Mt*A,1.05,0),I.add(Gt),Gt};I.userData.k=[Q(1),Q(-1)],I.position.set(0,N,_),i.add(I),Y=I}function Bt(_){Y&&Y.userData.k.forEach((A,I)=>{A.rotation.z=(I?-1:1)*_*1.35})}function $t(){Y&&i.remove(Y),Y=null}function Ut(_){return qi.bag(i),gt&&gt.at(),gt=Pf(t,_),i.add(gt.kok),gt}let Xt=()=>g<m?0:1.3+gt.olcu.en*.95;function ie(_,A,I,D){let N=K(A)*.45,q=gt.olcu,Q=(g<m?2.4:1.9)+q.yuk,Mt=4.8+q.L*1.12,Ft=_.fov*Math.PI/360,Gt=Math.atan2(Q,Mt-q.L/2-.1),de=Gt-Math.atan(Math.tan(Ft)*(g<m?.72:.93)),se=Math.sin(I),Fe=Math.cos(I),Re=Xt();_.position.set(se*Mt+Fe*Re+(D||0),Q+N,A+Fe*Mt-se*Re);let De=_n(0,0,0).set(-se*Math.cos(de),-Math.sin(de),-Fe*Math.cos(de));_.lookAt(_.position.clone().add(De)),_.updateMatrixWorld(!0)}function Te(_){return ie(r,_,0),r}function ze(_,A){let I=gt.olcu,D=-.62+Math.sin(A*.16)*.22,N=(4.8+I.L*1.7)*(g<m?1.42:1);s.position.set(Math.sin(D)*N,1.3+I.yuk*.62,_-Math.cos(D)*N),s.lookAt(0,I.yuk*(g<m?1.35:1.05)+.3,_),s.updateMatrixWorld(!0)}let Kt=_n(0,0,0);function Be(_,A,I,D){D=D||s,Kt.set(_,A,I).applyMatrix4(D.matrixWorldInverse);let N=-Kt.z;return Kt.applyMatrix4(D.projectionMatrix),{x:(Kt.x+1)/2*g,y:(1-Kt.y)/2*m,k:m/2/Math.tan(D.fov*Math.PI/360)/N,on:N>0}}let fn=new To,Qe=new St;function tn(_,A,I,D){Qe.set(_/g*2-1,1-A/m*2),fn.setFromCamera(Qe,D||s);let N=fn.ray.origin,q=fn.ray.direction,Q=q.z<-.01?(I-N.z)/q.z:60;return q.y<0&&N.y+q.y*Q<.05&&(Q=(.05-N.y)/q.y),_n(N.x+q.x*Q,N.y+q.y*Q,N.z+q.z*Q)}function Dn(_,A,I){cd(_),A0(_,I||0),ae(_),yt(_),Et(_),Pa(_,A)}function te(_){lt.position.set(0,0,_),it.position.set(0,0,_);let A=34/1536,I=Math.round(_/A)*A;c.target.position.set(0,0,I-10),c.position.set(-15,27,I+9),gt&&(gt.kok.position.z=_),e.render(i,s)}let an=new Gs;an.background=new re(8160909),an.environment=o,an.environmentIntensity=.5,an.fog=new ia(8160909,24,52),an.add(new fa(16777215,7827818,1.5));let Ge=new da(16773852,2.6);Ge.position.set(6,11,-9),Ge.castShadow=!0,Ge.shadow.mapSize.set(1024,1024),Object.assign(Ge.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),Ge.shadow.normalBias=.04,an.add(Ge);{let _=new ye(new Ws(60,40).rotateX(-Math.PI/2),pe(6055018,{roughness:.9}));_.receiveShadow=!0;let A=new ye(new yr(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),pe(13214780,{roughness:.9}));A.receiveShadow=!0;let I=new ye(new yn(4.55,4.55,.02,56),pe(7042170,{roughness:.85}));I.receiveShadow=!0,an.add(_,A,I)}let ci=new On(30,1,.5,120);function wn(_,A,I,D,N,q){let Q=_.width,Mt=_.height;if(!Q||!Mt)return;let Ft=A.kok.parent;an.add(A.kok);let Gt=A.kok.position.clone(),de=A.kok.rotation.clone();A.kok.position.set(0,0,0),A.kok.rotation.set(0,0,0),A.kok.scale.setScalar(q||1),ci.aspect=Q/Mt;let se=N||7+A.olcu.L*.85;ci.position.set(Math.sin(I)*se,D,-Math.cos(I)*se),ci.lookAt(0,N?A.olcu.tepe*.42:A.olcu.tepe*.46,0),ci.updateProjectionMatrix();let Fe=Math.min(1,1e3/Q);e.setPixelRatio(1),e.setSize(Math.round(Q*Fe),Math.round(Mt*Fe),!1),e.render(an,ci),_.getContext("2d").drawImage(n,0,0,Q,Mt),A.kok.scale.setScalar(1),A.kok.position.copy(Gt),A.kok.rotation.copy(de),an.remove(A.kok),Ft&&Ft.add(A.kok)}let Ns={};function Zi(_,A){let I=[A.gv,A.nm,A.boya].join("|");if(!Ns[I]){let D=Pf(t,Object.assign({sl:{}},A)),N=t.tuval(300,156);wn(N,D,.95,1.6+D.olcu.yuk*.9,4.4+D.olcu.L*1.42),D.at(),Ns[I]=N}_.drawImage(Ns[I],-150,-78)}function us(_){let A=!1,I=()=>{A||(A=!0,_())};setTimeout(I,6e3);let D=["top","mk"].map(Ir);e.compileAsync(i,s).then(I,I),D.forEach(N=>{N.visible=!1})}let Ye={a:M.a,b:M.b,k:M.k,dm:y,kr:R,kz:pt.kirmizi,bz:F},Nn=window.BOSS,hi=pe(8094860,{roughness:.5,metalness:.4}),Le=null,cn=[],kn=_=>(_-190)*ht,ui=_=>(400-_)*ht;function m0(_,A){let I=Ye[A[1]];if(A[0]==="k")H(_,ce(A[4]*ht,A[5]*ht,A[6]*ht,.04),I,kn(A[2]+A[4]/2),ui(A[3]+A[5]/2),(A[7]||0)*ht);else if(A[0]==="d")H(_,At(A[4]*ht,A[4]*ht,A[5]*ht,24),I,kn(A[2]),ui(A[3]),(A[6]||0)*ht,Math.PI/2);else if(A[0]==="p"){let D=A[2].map(N=>[kn(N[0]),ui(N[1])]);_s.area(D.map(N=>new St(N[0],N[1])))<0&&(D=D.reverse()),H(_,$n(ii(D),A[3]*ht,A[3]>12?.05:.02),I,0,0,(A[4]||0)*ht)}else{let D=new Vn(1,26,18).scale(A[4]*ht,A[5]*ht,A[5]*ht);H(_,D,I,kn(A[2]),ui(A[3]),0),[.35,.94].forEach(N=>[-1,1].forEach(q=>{N>.9&&H(_,new es(A[5]*ht*.62,.06,6,24),M.k,kn(A[2]+q*A[4]*.78),ui(A[3]),0,0,Math.PI/2)}))}}function ld(_,A){let I=A.pr?A.pr.q.o:_.Q.govde,D=0;return I.forEach(N=>{let q,Q,Mt,Ft,Gt;if(N[0]==="k")q=N[2],Q=N[3],Mt=q+N[4],Ft=Q+N[5],Gt=N[6]/2+(N[7]||0);else if(N[0]==="d")q=N[2]-N[4],Mt=N[2]+N[4],Q=N[3]-N[4],Ft=N[3]+N[4],Gt=N[5]/2+(N[6]||0);else if(N[0]==="p"){let de=N[2].map(Fe=>Fe[0]),se=N[2].map(Fe=>Fe[1]);q=Math.min(...de),Mt=Math.max(...de),Q=Math.min(...se),Ft=Math.max(...se),Gt=N[3]/2+(N[4]||0)}else q=N[2]-N[4],Mt=N[2]+N[4],Q=N[3]-N[5],Ft=N[3]+N[5],Gt=N[5];q<A.px+A.r*.7&&Mt>A.px-A.r*.7&&Q<A.py+A.r*.7&&Ft>A.py-A.r*.7&&(D=Math.max(D,Gt))}),D}function g0(_){hd();let A=new qt,I=new qt,D=new qt;A.add(I),I.add(D),D.position.set(0,-ui(300),0);let N=Ve=>{let Sn=new qt;return Ve.forEach(fi=>m0(Sn,fi)),Ke(Sn)},q=_.Q.govde,Q=[];for(let Ve=0;Ve<q.length;Ve+=2)Q.push(q.slice(Ve,Ve+2));let Mt=Q.map(Ve=>{let Sn=N(Ve);return D.add(Sn),Sn}),Ft=_.L.map(Ve=>{if(Ve.yok)return null;let Sn=Ve.q.pv||[190,200],fi=new qt,Yn=N(Ve.q.o);return Yn.position.set(-kn(Sn[0]),-ui(Sn[1]),0),fi.add(Yn),D.add(fi),fi}),Gt=_.Q.cek,de=(Gt[2]+7)*ht,se=ld(_,_.H[_.H.length-1])*ht,Fe=new qt,Re=[-1,1].map(Ve=>{let Sn=H(Fe,Se(1,de*2,.16),hi,0,0,.36);return Sn.castShadow=!0,Sn.userData.s=Ve,Sn}),De=new qt;[-1,1].forEach(Ve=>{H(De,Se(.2,de*2+.4,.5),y,Ve*(de+.1),0,.2),H(De,Se(de*2+.4,.2,.5),y,0,Ve*(de+.1),.2)}),H(De,Se(de*2,de*2,.06),R,0,0,.02);let nn=Ke(De);Fe.add(nn),Fe.position.set(kn(Gt[0]),ui(Gt[1]),se),D.add(Fe),A.scale.setScalar(_.o*40),A.position.set(_.X,_.taban,_.z),i.add(A),Le={d:_,g:A,gv:I,ic:D,govde:Mt,par:Ft,kn:Re,kp:Fe,r:de,gel:0},cd(0)}function cd(_){for(let Ft=cn.length-1;Ft>=0;Ft--){let Gt=cn[Ft];(Gt.t+=_)<0||(Gt.v.y-=_*Gt.yc,Gt.m.position.addScaledVector(Gt.v,_),Gt.m.rotation.x+=Gt.w.x*_,Gt.m.rotation.z+=Gt.w.z*_,Gt.m.position.y<Gt.alt&&Gt.v.y<0&&(Gt.v.set(Gt.v.x*.4,0,Gt.v.z*.4),Gt.w.multiplyScalar(.3),Gt.yc=0,Gt.bat||(Gt.bat=Gt.t)),Gt.bat&&Gt.t>Gt.bat+.8&&(Gt.m.position.y-=_*1.6),Gt.t>3.4&&(Ri(Gt.m),cn.splice(Ft,1)))}if(!Le)return;let{d:A,g:I,gv:D,par:N,kn:q,r:Q}=Le;Le.gel=Math.min(1,Le.gel+_*.7),I.position.y=A.taban-(1-Hi(0,1,Le.gel))*12,D.position.set(A.bx*ht,ui(300)-A.by*ht,0),D.rotation.z=-A.ba,N.forEach((Ft,Gt)=>{if(!Ft)return;let de=A.L[Gt],se=de.q.pv||[190,200];Ft.position.set(kn(se[0]+de.dx),ui(se[1]+de.dy),0),Ft.rotation.z=-de.a});let Mt=Q*(1-A.kapi*.86);q.forEach(Ft=>{Ft.scale.x=Mt,Ft.position.x=Ft.userData.s*(Q-Mt/2)})}function fl(_,A,I){_.updateMatrixWorld(!0);let D=new ri().setFromObject(_),N=D.getCenter(_n(0,0,0)),q=new qt;q.position.copy(N),i.add(q),q.updateMatrixWorld(!0),q.attach(_),cn.push({m:q,t:-(A||0)*.08,yc:I,alt:Math.min(N.y,(D.max.y-D.min.y)*.3+.2),v:_n((N.x-Le.d.X)*.22,.7,.9),w:_n(.35,0,-Math.sign(N.x-Le.d.X||1)*.4)})}function x0(_){let A=Le.par[_];if(!A)return;let I=new ri().setFromObject(A),D=I.getCenter(_n(0,0,0));Le.par[_]=null,fl(A,0,5),Oe(D.x,D.y,D.z+.8,1.6,null,12,.9),ct(D.x,D.y,D.z+1,3,2,10521454,0,0,0,.3)}function y0(){if(!Le)return;let _=0;Le.par.forEach(A=>{A&&fl(A,_++,2.6)}),Le.govde.forEach(A=>fl(A,_++,2.6)),fl(Le.kp,_,2.6),Ri(Le.g),Le=null}function hd(){Le&&(Ri(Le.g),Le=null),cn.forEach(_=>Ri(_.m)),cn=[]}function _0(_,A,I){for(let D=0;D<26;D++)bt.push({x:_+(xt()-.5)*4,y:A+(xt()-.5)*2,z:I,vx:(xt()-.5)*7,vy:5+xt()*5,vz:1+xt()*4,a:0,b:xt()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+xt()*.6,c:"#E2B23C"})}let qh={};function v0(_){if(qh[_])return qh[_];let A=new qt,I=pe({kirmizi:11030591,mavi:5010321,sari:12096074}[_],{roughness:.55});return H(A,new Vn(.95,20,16).scale(1,1.12,1),I,0,1.75,0),H(A,new Tn(.42,.6,14).rotateX(Math.PI),I,0,.72,0),[-1,1].forEach(D=>H(A,Se(.05,.75,.05),L,D*.28,.12,0,0,0,D*-.3)),qh[_]=Ke(A)}let Zh=null;function M0(_){if(!Zh){let N=new qt,q=pe(10238764,{roughness:.6});H(N,At(.78,.78,1.9,22),q),[-.62,.62].forEach(Q=>H(N,At(.82,.82,.16,22),y,0,Q,0)),H(N,At(.7,.7,.06,22),y,0,.95,0),H(N,$n(ii([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),pt.pirinc,0,.02,.8),H(N,Se(.08,.3,.06),pt.siyah,0,.02,.87),H(N,Se(.08,.08,.06),pt.siyah,0,-.22,.87),Zh=Ke(N)}let A=new qt,I=Zh.clone(),D=new ye(_e,M.k);D.castShadow=!0,A.add(I,D),A.userData={b:I,kz:D},_.nes=A,i.add(A),ue.push(A)}function S0(_,A){let I=_.nes,D=_.git!==void 0?_.git:Math.max(0,Math.min(1,_.gel)),N=1-(1-D)*(1-D);I.visible=D>.01,I.position.set(_.x,_.y-(1-N)*(_.y+1.6),_.z),I.userData.b.rotation.z=Math.sin(A*11)*_.sal*.05,I.userData.kz.scale.set(1.5,Math.max(.05,_.y-.95),1.2),I.userData.kz.position.y=-.95-Math.max(.05,_.y-.95)/2}function b0(_,A,I,D,N){let q=new qt;H(q,Se(_,A,.18),O,0,A/2,0),[.2,.5,.8].forEach(Mt=>H(q,Se(_,.16,.08),y,0,A*Mt,.12)),H(q,Se(.3,A+.3,.4),hl,-N*(_/2-.15),A/2,.02);let Q=Ke(q);return Q.position.set(I,0,D),i.add(Q),ue.push(Q),Q}let lr=new qt,dl=new qt;H(lr,At(.05,.07,3.6,8),y,0,1.8,0);{let _=new qt;for(let A=0;A<4;A++)H(_,new yn(.34-A*.055,.34-(A+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),A%2?F:pe(11556159,{side:yi}),.21+A*.42,0,0);dl.add(Ke(_))}dl.position.y=3.5,lr.add(dl),lr.visible=!1,i.add(lr);let Kh=0;function E0(_,A,I){lr.visible=!!_,Kh=_,_&&lr.position.set(-I,K(A),A)}let Jh=[],si=null,$h=0;function T0(_,A,I,D){let N=t.rng(_*313+11),q=(Re,De,nn,Ve,Sn,fi,Yn,fs)=>{let Ki=new Rn(Re,De,nn);return fs&&Ki.rotateZ(fs),[Ki.translate(Ve,Sn,fi),Yn]};Jh=[];let Q=Gn([...[-1,1].flatMap(Re=>[-1,1].map(De=>q(.22,5,.22,Re*1.1,2.5,De*1.1,"#5f4226"))),q(3,.2,3,0,5,0,"#75532f"),q(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new Tn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],q(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),Mt=Gn([[new yn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new Tn(1.25,1.2,8).translate(0,6,0),"#4a331d"],q(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Ft=Gn([[new Tn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],q(.1,.7,.1,0,3.1,0,"#4f3820")]),Gt=Gn([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([Re,De])=>[new yn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(Re,De,0),De>1?"#7d5a34":"#6f4f2d"])),de=[[],[],[],[]],se=1;for(let Re=-16;Re>-A;Re-=17+N()*9){let De=Math.floor(N()*4),nn=se*(9.5+N()*4);se=-se,de[De].push([nn,I(nn,Re)-.05,Re,1,-se*(.3+N()*.5)])}[Q,Mt,Ft,Gt].forEach((Re,De)=>{de[De].length&&ot(Re,h,de[De])});let Fe=Gn([0,1,2,3].flatMap(Re=>{let De=Re*Math.PI/2;return[[new Rn(.16,3,.12).translate(0,1.5,0).rotateZ(De),"#4f3820"],[new Rn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(De),"#a8987a"]]}));if(de[1].forEach(Re=>{let De=new ye(Fe,h),nn=new qt;nn.position.set(Re[0],Re[1]+5.3,Re[2]),nn.rotation.y=Re[4],De.position.z=1.35,nn.add(De),Z.add(nn),Jh.push(De)}),D&&_>1){let Re=Cs(512,208,Yn=>{Yn.fillStyle=D[0]==="BOSS"?"#A97540":"#8F3F2C",Yn.fillRect(0,0,512,208),Yn.fillStyle="#CDB083",Yn.textAlign="center",Yn.font="900 84px Arial,sans-serif",Yn.fillText(D[0],256,92),Yn.font="900 52px Arial,sans-serif",Yn.fillText(D[1],256,168,490)}),De=8.2,nn=-22,Ve=new qt,Sn=new ye(Gn([q(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),q(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),q(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),h),fi=new ye(new Kn(3.9,1.58).translate(0,2.9,.07),new ni({map:Re}));fi.name="tabela",Ve.add(Sn,fi),Ve.position.set(De,I(De,nn),nn),Ve.rotation.y=-.3,Z.add(Ve)}if(si&&(si.geometry.dispose(),i.remove(si),si=null),_>=3){let De=new on,nn=new Float32Array(270);De.setAttribute("position",new En(nn,3));let Ve={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[$.bitki];si=new so(De,new la({color:Ve[0],size:Ve[1],transparent:!0,opacity:.7,depthWrite:!1})),si.userData={L:Array.from({length:90},()=>[N()*34,N()*13,N()*30]),H:Ve},si.frustumCulled=!1,i.add(si)}}function A0(_,A){if(Jh.forEach(Mt=>{Mt.rotation.z-=_*(.25+Math.abs(A)*.4)}),lr.visible){let Mt=Math.min(1,Math.abs(Kh)*1.3);dl.rotation.set(0,Kh>0?0:Math.PI,-(1-Mt)*1.35+Math.sin($h*2.2)*.05)}if(!si)return;$h+=_;let{L:I,H:D}=si.userData,N=si.geometry.attributes.position,q=s.position.z,Q=(Mt,Ft)=>(Mt%Ft+Ft)%Ft;si.userData.x=(si.userData.x||0)+_*(A*6-D[3]*.5),I.forEach((Mt,Ft)=>{N.setXYZ(Ft,Q(Mt[0]+si.userData.x,34)-17,Q(Mt[1]-$h*D[2],13),q-5-Q(Mt[2]+q,30))}),N.needsUpdate=!0}return n.addEventListener("webglcontextlost",_=>{_.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:qi,topAl:W,topRenk:nt,halka:Zt,isaret:J,robotDagil:vt,hazirla:us,kayma:Xt,boyut:S,bolumKur:Wt,tankTak:Ut,get tank(){return gt},get dev(){return me},kamera:s,duragan:Te,durus:ie,menuKam:ze,ekran:Be,isin:tn,hedefKur:mt,hedefSil:ft,hedefCiz:Dt,rayTakim:dt,ipTakim:at,kutuTakim:Nt,takimGit:fe,sandikKoy:oe,sandikSil:Pe,devKur:il,devYik:Vh,parcala:Oe,duman:ct,mermiAl:Ir,mermiKoy:rl,nisanCiz:Wh,izCiz:ll,yuk:K,siperTakim:ul,plakaKoy:w,kapiKoy:b0,bossKoy:g0,bossOn:ld,bossDok:x0,bossYik:y0,altinSac:_0,ruzgarKoy:E0,carkKoy:G,nesneSil:st,bariyer:j,bariyerAc:Bt,bariyerSil:$t,adim:Dn,ciz:te,olc:T,garajCiz:wn,resim:Zi,geriDon:v,temizle:B,bilgi:()=>({kal:u,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var Ct=function(n){return document.getElementById(n)},we=window.CIZ,jn=window.BOSS,nr=Math.PI*2,rn=Math.random,Nh=window.TK_DENE||"",Th=Nh+"tk_kayit",Hm=Nh+"tk_kayit_yedek",Vm="tk_ayar";function Ko(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0}}}function ir(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function Xn(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function Ls(n,t){if(!t||typeof t!="object")return n;var e=Ko();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(Xn(n[i],1e8),Xn(t[i],1e8))}),e.bol=Math.max(1,Xn(n.bol,9999),Xn(t.bol,9999)),e.gv=Math.max(1,Xn(n.gv,6),Xn(t.gv,6)),e.nm=Math.max(Xn(n.nm,Jo),Xn(t.nm,Jo)),e.hz=Math.max(Xn(n.hz,$o),Xn(t.hz,$o)),Ah.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(we.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(s){/^\d{1,4}$/.test(s)&&(e.yl[s]=Math.max(e.yl[s]||0,Xn(i[s],3)))})}),jn.SIRA.forEach(function(i){var s=Math.max(Xn((n.bs||{})[i],9999),Xn((t.bs||{})[i],9999));s&&(e.bs[i]=s)}),e.dn=Xf(n.dn,t.dn),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Jo=12,$o=10,Ah=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],Lm=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function Wm(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function Xm(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function Ci(n){return Math.pow(1.22,n)}function BM(n){return .85*Math.pow(.915,n)}function sr(){return Math.max(0,rt.kz-rt.hc)}var GM=[700,1300,2200,0];function Ym(){var n=Lm[0],t=null;return Lm.forEach(function(e){rt.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var qm=Nh+"tk_boss",rt=Ls(Ls(Ko(),Ls(Ls(Ko(),ir(Hm)),ir(Th))),{bs:ir(qm)||{},sb:(ir(Th)||{}).sb}),Of=Nh+"tk_dron";function Xf(n,t){return n=n||{},t=t||{},{lz:Math.max(Xn(n.lz,3),Xn(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(Xn(n.rb,1e6),Xn(t.rb,1e6))}}rt.dn=Xf(rt.dn,ir(Of));function rr(){try{rt=Ls(Ls(Ko(),ir(Th)),rt);var n=JSON.stringify(rt);localStorage.setItem(Th,n),localStorage.setItem(Hm,n),localStorage.setItem(qm,JSON.stringify(rt.bs)),rt.dn=Xf(rt.dn,ir(Of)),localStorage.setItem(Of,JSON.stringify(rt.dn))}catch{}}var un=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0},ir(Vm)||{});function kh(){try{localStorage.setItem(Vm,JSON.stringify(un))}catch{}}var Xe=null,Wo,jo,wh,zf,HM=[0,.28,.6];function Si(){if(Xe){Xe.state!=="running"&&Xe.resume();return}try{Xe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Wo=Xe.createGain(),Wo.connect(Xe.destination),jo=Xe.createGain(),jo.connect(Wo),wh=Xe.createGain(),wh.connect(Wo),zf=Xe.createBuffer(1,Xe.sampleRate,Xe.sampleRate);for(var n=zf.getChannelData(0),t=0;t<n.length;t++)n[t]=rn()*2-1;Yf()}function Yf(){Xe&&(Wo.gain.setTargetAtTime(HM[un.ses],Xe.currentTime,.08),jo.gain.setTargetAtTime(un.muzik?.5:0,Xe.currentTime,.15))}function Wn(n,t,e,i,s,r,a){var o=Xe.createOscillator(),l=Xe.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(r||wh),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(s,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function Vi(n,t,e,i,s){var r=Xe.createBufferSource(),a=Xe.createBiquadFilter(),o=Xe.createGain();r.buffer=zf,r.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),r.connect(a),a.connect(o),o.connect(s||wh),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),r.start(n,rn()*.5),r.stop(n+t+.03)}var VM={top:function(n){Vi(n,.32,.55,900+rt.nm*20),Wn(130-rt.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){Vi(n,.06,.14,2200)},roket:function(n){Vi(n,.7,.3,1800)},havan:function(n){Wn(90,n,.35,"sine",.7,null,45),Vi(n,.2,.3,500)},tik:function(n){Wn(240,n,.09,"square",.1),Vi(n,.08,.3,1500)},kir:function(n){Vi(n,.22,.55,2600),Vi(n+.05,.2,.35,1300),Wn(170,n,.12,"square",.13,null,80)},buyuk:function(n){Vi(n,1.1,.7,1500),Wn(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)Vi(n+.12+t*.11,.12,.3,2400)},tam:function(n){Wn(880,n,.12,"sine",.2),Wn(1318,n+.08,.2,"sine",.18)},celik:function(n){Wn(620,n,.22,"triangle",.16),Wn(930,n,.16,"sine",.1)},yanlis:function(n){Wn(200,n,.16,"sine",.25)},yumus:function(n){Vi(n,.3,.4,700),Wn(120,n,.18,"sine",.3,null,70)},lazer:function(n){Wn(330,n,.8,"sine",.07,null,392),Wn(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){Wn(t,n+e*.09,.32,"triangle",.26)}),Vi(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){Wn(t,n+e*.13,.3,"triangle",.26),Wn(t/2,n+e*.13,.3,"square",.05)})}};function Je(n){Xe&&un.ses&&Xe.state==="running"&&VM[n](Xe.currentTime)}var pn={t:0,a:0,ac:!1,r:null};function WM(n){if(Xe){var t=we.rng(n*77+5),e=[0,3,5,7,10];pn.m=[];for(var i=0;i<32;i++)pn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);pn.k=[98,110,87,104][n%4],pn.a=0,pn.t=Xe.currentTime+.1,pn.ac=!0}}function Dm(n,t,e,i){var s=Xe.createOscillator(),r=Xe.createGain();s.type="triangle",s.frequency.setValueAtTime(n,t),s.connect(r),r.connect(jo),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+e*.4),r.gain.linearRampToValueAtTime(1e-4,t+e),s.start(t),s.stop(t+e+.03)}function XM(){if(!(!Xe||!pn.ac||!un.muzik||!un.ses||Xe.state!=="running"))for(pn.t<Xe.currentTime-.5&&(pn.t=Xe.currentTime+.05);pn.t<Xe.currentTime+.22;){var n=pn.a,t=pn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(Dm(t*2,pn.t,3.6,.05),Dm(t*3,pn.t,3.6,.035));var e=pn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&Wn(pn.k*2*Math.pow(2,e/12),pn.t,.24,"triangle",.13,jo),pn.t+=.155,pn.a++}}var Zm=Ct("sahne"),tt=Pm(Zm,we),_i=1,Ii=1,Bf="";function Km(){_i=innerWidth,Ii=innerHeight,tt.boyut(_i,Ii),An==="garaj"&&sd(1)}function YM(){return JSON.stringify([rt.gv,rt.nm,rt.sb,rt.sl,rt.dn.lz,rt.dn.bd])}var Rh="";function Ca(){var n=YM();return Rh!==n&&(Rh=n,tt.tankTak({gv:rt.gv,nm:rt.nm,sl:rt.sl,boya:rt.sb}),tt.filo.kur(rt.sl.dr?rt.dn.lz:-1,rt.dn.bd),An==="oyun"&&b&&e0()),tt.tank}function qf(n,t,e,i){var s=n+"|"+t+"|"+e;if(Bf===s){tt.temizle();return}Bf=s,tt.bolumKur(n,t,e,i,jn.tabela(t))}var An="menu",b=null,Ie=0,en=0,mn=1,qM=42,cs=26,Zf=18,ZM=7.2,Jm=17,Kf=4.2,li={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},vn=0,Is=0,Xo=0,Nm=0,Qo=3,oi=0,qo=0,Zo=0,Ho=0,Vo=0,js=0,Qs=.08,Gf=0,bh=0,Ar=!1,km=0,Um=0,Ta=0,Aa=0;var vi=[];function el(){return tt.kamera.position.clone()}var Pi=el(),Hf=el(),$m=el(),Mi={x:0,y:0,p:null},qe={x:0,y:0,p:null};function Jf(n){return Math.max(-1,Math.min(1,n))}function KM(){return Jf((li.ileri?1:0)-(li.geri?1:0)+Mi.y)}function JM(){return Jf((li.ksag?1:0)-(li.ksol?1:0)+Mi.x)}function ba(n){return Math.floor((n-1)/3)%we.TEMA.length}function $M(n){return 1+.17*Math.min(n-1,60)}var Fm=["kale","cark","gemi","ucak","robot"];function jM(n){var t=jn.duraklar(n,we.rng);if(n>=6){var e=jn.bossMu(n)||!jn.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function Vf(){return Ci(rt.nm)*(rt.sl.ry?1.3:1)}var QM=.35;function t1(n){return Math.min(5,Math.floor(rt.dn.rb/2),Math.floor((n-6)/2))}var $f={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function os(n){var t=-b.sx,e=tt.duragan(t),i=tt.tank.olcu,s=Math.max(Ii*.17,96),r=t-n,a=tt.kayma(),o=tt.isin(_i*.955,s,r,e),l=tt.isin(_i*.045,s,r,e),c=jm(e),h=tt.isin(_i/2,c.y0-Ii*.012,r,e),d=a?tt.isin(Math.min(_i*.5,c.x1+_i*.012),Ii*.4,r,e).x:0,f=Math.max(-13,l.x),u=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:u,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,h.y),z:r}}function jm(n){var t=tt.tank.olcu,e=-b.sx,i=tt.yuk(-b.sx),s=1e9,r=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var h=tt.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);s=Math.min(s,h.x),r=Math.max(r,h.x),a=Math.min(a,h.y)})})}),{x0:s,x1:r,y0:a}}function Yo(n,t,e){for(var i=tt.duragan(-b.sx),s=jm(i),r=[],a=0,o=[14.5,17.5,20.5].map(os);r.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var h=tt.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=h.x,c.ey=h.y,c.er=t*h.k,!(c.ey+c.er*.8>s.y0&&c.ex+c.er*.8>s.x0&&c.ex-c.er*.8<s.x1)&&r.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&r.push(c)}return r}function Qm(){var n=b.b,t=b.D[b.di],e=we.rng(n*131+b.di*37+3),i=$M(n),s=[],r=["yuvarlak","kare","kalkan"],a=_i<Ii*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(rt.gv-1)*.035),l;b.gorev=null,b.tip=t,b.duvar=[],b.donen=null,b.dv=0,b.rz=jn.ruzgar(n,b.di,t,we.rng),tt.ruzgarKoy(b.rz,-b.sx-tt.tank.olcu.L*.5-2.6,tt.tank.olcu.en+Qo+1);function c(kt){return kt=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:r[Math.floor(e()*3)],tip:"dik",faz:e()*nr,sal:0,gel:-s.length*.12,no:"",hiz:1,x:0,y:0,z:0},kt),kt.bx=kt.x,kt.by=kt.y,kt.mhp=kt.hp,tt.hedefKur(kt),s.push(kt),kt}function h(kt,ne,W,nt,ke){var Zt=W*.95;b.duvar.push({plaka:!0,x:kt,w:W,h:Zt,by:ne,z:nt,g:W*1.05,hiz:ke,faz:e()*nr,m:tt.plakaKoy(W,Zt,kt,nt)})}if(t==="dev"){c1(i,e,h);return}if(t==="boss"){e1(i);return}function d(kt){for(var ne=os(18.5),W=Math.max(1.15,Math.min(o,(ne.x1-ne.x0)/kt/2.3)),nt=2.7+Math.min(1,n*.06),ke=[],Zt=0;Zt<kt;Zt++){var le=ne.x0+W+(ne.x1-ne.x0-2*W)*(kt<2?.5:Zt/(kt-1));c({x:le,y:W+.35,z:ne.z,r:W}),ke.push({x:le,w:W*2+.4,h:Math.min(3.5,nt*(.85+e()*.25)),z:ne.z+2.9})}tt.siperTakim(ke,ne.z),ke.forEach(function(P){P.y0=0,P.y1=P.h,b.duvar.push(P)})}var f=Math.min(6,4+Math.floor(n/4)),u=os(Jm),p=(u.x0+u.x1)/2,x=u.x1-u.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var g=[],m=t==="karma"?2.6:u.y1-Math.max(u.y0,.3),v=Math.max(2,Math.min(f,Math.floor(m/1.9))),T=Math.min(o,m/v/2*.98);for(l=0;l<v;l++)g.push(u.y1-T-(m-2*T)*(l/(v-1)));for(l=0;l<f;l++){var S=l%v,C=S+v<f||l>=v,M=l>=v?1:-1;c({tip:"ray",y:g[S],x:C?p+M*x/4:p,z:u.z,r:T,g:(C?x/4:x/2)-T-(C?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}tt.rayTakim(u.x0+.3,u.x1-.3,g,u.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,x/f/2.3),l=0;l<f;l++)c({tip:"ip",x:u.x0+2+(x-4)*((l+.5)/f),y:u.y1,z:u.z,ip:o+1.1+e()*Math.max(.3,u.y1-u.y0-2*o-1.2),hiz:1.1+e()*.3});tt.ipTakim(u.x0+.9,u.x1-.9,u.y1,u.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,x/f/2.15);var y=[];for(l=0;l<f;l++){var R=u.x0+o+(x-2*o)*(f<2?.5:l/(f-1)),F=Math.max(u.y0+o*.9,3);y.push([R,1.9]),c({tip:"cik",x:R,y:.4,z:u.z,yuk:F+e()*Math.max(.2,u.y1-o-F)-.4,hiz:.75+e()*.35,r:o})}tt.kutuTakim(y,u.z)}else if(t==="donen"){var L=Math.min(3.6,x/2-o-.2,(u.y1-u.y0)/2-o*.6),O=n<7?4:5;L<o*1.75&&(o=L/1.75);var V=Math.max(L+o+.4,u.y0+L+o*.6);for(b.donen={x:p,y:V,z:u.z,r:L,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:tt.carkKoy(p,V,u.z,L,O)},l=0;l<O;l++)c({tip:"donen",faz:l*nr/O,x:p,y:V,z:u.z})}else if(t==="araba"){f=n<9?3:4;var K=[15,18,21,16.5];for(l=0;l<f;l++){var k=os(K[l]),Z=(k.x1-k.x0)/2-o-.2;c({tip:"araba",x:(k.x0+k.x1)/2,y:o+1+l%2*1.1,z:k.z,g:Z,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,x/f/2.4),l=0;l<f;l++){var it=u.x0+o+(x-2*o)*(l/(f-1)),$=Math.max(u.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,u.y1-2*o-.6));c({x:it,y:$,z:u.z}),h(it,$,o*2.3,u.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,x/f/2.3),l=0;l<f;l++)c({tip:"balon",x:u.x0+o+.3+(x-2*o-.6)*(l/(f-1)),y:Math.max(u.y0,.4)+o*.5,z:u.z-l%2*2,yuk:Math.max(2.4,u.y1-Math.max(u.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var gt=x<11?1:2,et=Math.min(o,1.15),lt=et*2.05;for(l=0;l<gt;l++){var ot=p+(gt<2?0:(l-.5)*x*.52),Wt=Math.max(u.y0+.9,1.2);c({tip:"fici",x:ot,y:Wt,z:u.z,r:.95,hp:i*.4}),[[-lt,.35],[lt,.35],[0,lt*1.12]].forEach(function(kt){c({x:ot+kt[0],y:Wt+kt[1],z:u.z-.4,r:et,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var Ht=Math.max(2.9,4.4-n*.06),X=e()*nr,bt=.6+Math.min(.4,n*.01),Lt=x*.62,ee=Math.min(6.4,u.y1*.8),Ot=Math.max(1.2,x/2-Ht/2-1.6);for([-1,1].forEach(function(kt){b.duvar.push({plaka:!0,yan:!0,x:p,x0:p+kt*(Lt+Ht)/2,w:Lt,h:ee,z:u.z+2.4,g:Ot,hiz:bt,faz:X,y0:0,y1:ee,m:tt.kapiKoy(Lt,ee,p+kt*(Lt+Ht)/2,u.z+2.4,kt)})}),o=Math.min(o,x/9),l=0;l<4;l++)c({x:u.x0+o+.4+(x-2*o-.8)*(l/3),y:Math.max(u.y0,.4)+o+e()*Math.max(.3,Math.min(ee-1.4,u.y1-2*o)-Math.max(u.y0,.4)-o),z:u.z})}else if(t==="kacak")Yo(2,o,e).forEach(function(kt){c({tip:"kacak",x:kt.x,y:kt.y,z:kt.z})});else if(t==="robot"){var xt=b.ras=t1(n),Oe=Math.min(4,2+Math.floor((xt+1)/2)),ae=xt<1?0:xt<3?1:2,be=os(15.5),ge=os(23),ct=Math.max(be.x0,ge.x0)+1,yt=Math.min(12.5,be.x1,ge.x1)-1;yt-ct<4&&(yt=Math.min(8.5,ge.x1),ct=Math.max(-6,yt-6)),b.alan={x0:ct,x1:yt,z0:be.z,z1:ge.z},b.atB=3.4;var _t=xt<2?0:xt<4?1:2;for(l=0;l<Oe;l++){var Vt=ct+(yt-ct)*((l+.5)/Oe);c({tip:"robot",atar:l>=Oe-ae?1:0,tn:l+b.di,x:Vt,y:1.55,z:be.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,Vf()*(xt?1.6:.9)),guc:l>=Oe-_t?1:0,sekil:"yuvarlak",renk:l>=Oe-ae?"kirmizi":"mavi",hz:1.5+xt*.18+e()*.4,bekR:.3+l*.35})}}else if(t==="renk"){var wt=["kirmizi","mavi","sari","yesil"],Jt=wt[Math.floor(e()*4)],Qt=wt.filter(function(kt){return kt!==Jt})[Math.floor(e()*3)];Yo(7,o*.96,e).forEach(function(kt,ne){c({x:kt.x,y:kt.y,z:kt.z,r:o*.96,renk:ne<4?Jt:Qt})}),b.gorev={tur:"renk",renk:Jt}}else if(t==="sira"){for(var _e=[];_e.length<4;){var ue=1+Math.floor(e()*Math.min(99,12+n*3));_e.indexOf(ue)<0&&_e.push(ue)}Yo(4,o*1.12,e).forEach(function(kt,ne){c({x:kt.x,y:kt.y,z:kt.z,r:o*1.12,renk:"mavi",no:_e[ne]})}),b.gorev={tur:"sira"}}else if(Yo(f,o,e).forEach(function(kt,ne){var W=t==="zirh"&&ne%2===0;c({x:kt.x,y:kt.y,z:kt.z,zirh:W,hp:W?i*2.4:i})}),t==="altin"){var xe=os(22.5);c({tip:"ray",x:(xe.x0+xe.x1)/2,y:xe.y1-o*.9,z:xe.z,g:(xe.x1-xe.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),tt.rayTakim(xe.x0+.3,xe.x1-.3,[xe.y1-o*.9],xe.z)}n>=20&&!b.gorev&&s.forEach(function(kt,ne){!kt.zirh&&kt.tip!=="fici"&&kt.tip!=="kacak"&&kt.tip!=="robot"&&(ne+b.di)%3===0&&(kt.zirh=!0,kt.hp=kt.mhp=kt.hp*1.8,tt.hedefSil(kt),tt.hedefKur(kt))}),s.forEach(function(kt){kt.guc&&(kt.hp=kt.mhp=Math.max(i*3.2,Vf()*(5+Math.min(3,(b.ras-2)*.7))))}),b.T=s,b.hal="vur",y1();var B=b.gorev;ln(t==="renk"?"Yaln\u0131z "+$f[B.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:b.ras===2&&!b.gucS&&(b.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":b.ras<1?"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!b.di?un.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(b.rz?" R\xFCzg\xE2r "+(b.rz>0?"\u25B6":"\u25C0"):""),B?0:2800)}function e1(n){var t=os(20),e=b.boss&&!b.boss.dus?b.boss:null,i=e||jn.kur(b.b,n,60),s=t.x1-t.x0;!e&&b.b>=15&&(i.top=0,i.H.forEach(function(r){r.hp=Math.max(r.hp,Vf()*(r.cek?8:2.2)),i.top+=r.hp})),i.o=Math.min(.0275,s/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(s-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,b.boss=i,tt.bossKoy(i),b.T=i.H.filter(function(r){return!r.pr||!r.pr.yok}).map(function(r){var a={tip:"boss",q:r,cek:r.cek,r:r.r*i.o*1.08,hp:r.can===void 0?r.hp:r.can,mhp:r.hp,guc:r.cek&&b.b>=15?1:0,renk:r.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:r.zirh,x:0,y:0,z:i.z+tt.bossOn(i,r)*i.o+.14};return tt.hedefKur(a),a}),b.hal="vur",e||ln(i.Q.cag,2600)}function jf(n,t,e){var i=b.boss,s=jn.yeri(i,e,n,t);return{x:i.X+(s.x-190)*i.o,y:i.taban+(400-s.y)*i.o}}function n1(n){var t=b.boss,e=n.q.pr,i=t.Q;tt.bossDok(e.no),e.yok=!0;var s=b.T.filter(function(r){return!r.cek}).length;s?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(r){return t.p[r].yok})?ln(i.dus,2400):ln("Par\xE7a koptu! Kalan: "+s,1500):(t.asama=2,t.kt=0,Je("celik"),ln("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function i1(n){var t=b.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,tt.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),tt.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),ln(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function s1(){var n=b.boss,t=jf(190,200),e=!rt.bs[n.id],i=jn.odul(b.b,e);n.dus=1,tt.bossYik(),b.at.forEach(function(r){tt.sandikSil(r.m)}),b.at=[],Je("buyuk"),rt.bs[n.id]=(rt.bs[n.id]||0)+1,b.odul=i,b.ilk=e,wr(i);for(var s=0;s<9;s++)tt.duman(t.x+(rn()-.5)*330*n.o,t.y+(rn()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);tt.altinSac(t.x,t.y,n.z+2),Rr(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),td(),ln(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function r1(n){var t=b.boss;if(t&&b.hal==="vur"&&!t.dus&&(jn.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-b.b*.05)+rn()*1.2;var e=jf(t.Q.at[0],t.Q.at[1]),i=2.3,s=8,r=(rn()-.5)*4,a=-en-tt.tank.olcu.L*.3,o=t.z+2.2,l=tt.sandikKoy(e.x,o,1.3);Je("roket"),b.at.push({m:l,x:e.x,y:e.y,z:o,vx:(r-e.x)/i,vy:(1.4+tt.yuk(a)-e.y)/i+s*i/2,vz:(a-o)/i,yc:s,a:0,r:.95}),b.atS||(b.atS=1,ln("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function Qf(n){if(tt.sandikSil(n.m),n.tur){tt.duman(n.x,n.y,n.z,4,1.5,tt.topRenk());return}tt.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),tt.duman(n.x,n.y,n.z,2,1.1)}function a1(n,t,e,i){for(var s=0;s<b.at.length;s++){var r=b.at[s],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((r.x-t)*a+(r.y-e)*o+(r.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-r.x,e+o*c-r.y,i+l*c-r.z)<r.r+n.r){var h=6+Math.min(24,Math.floor(b.b/2));return b.at.splice(s,1),Qf(r),Je("kir"),wr(h),Rr(r.x,r.y+1,r.z,"Havada! +"+h,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&b.isabet++),!0}}return!1}function o1(n){Je("buyuk"),tt.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),tt.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),b.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&Tr(t,1e6,!1,!1)}),ln("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function l1(n){var t=Yo(6,n.r,rn).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!b.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function c1(n,t,e){var i=Fm[(b.b-1)%Fm.length],s=we.DEV[i],r=os(19),a=s.don?344:400,o=Math.max(0,r.y0-.7),l=Math.min(.0285,(r.x1-r.x0)/(s.asili?450:392),(r.y1+(s.asili?2.4:.5)-o)/(s.asili?440:a));s.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(r.x0+r.x1)/2,h=tt.devKur(i,l,c,o,r.z);b.dev={tip:i,o:l,x:c,y:o,z:r.z,don:s.don,asili:s.asili,aci:0,dus:0,pv:s.don?172:200},b.T=s.P.map(function(d,f){var u=f===s.P.length-1,p={tip:"dev",son:u,kilit:u,px:d[0],py:d[1],r:d[2]*l*1.06,hp:u?n*3.2:n*1.5,mhp:u?n*3.2:n*1.5,renk:u?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!u&&b.b>5&&f%2===0,x:0,y:0,z:r.z+h+.25};return tt.hedefKur(p),p}),b.b>=3&&e(c,o+250*l,128*l,r.z+h+2.6,.8+Math.min(.6,b.b*.03)),b.hal="vur",ln(s.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function h1(n,t){var e=b.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,s=(n.py-e.pv)*e.o,r=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-s*r,n.y=e.y+(400-e.pv)*e.o-(i*r+s*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=b.boss,l=n.q,c=jf(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var h=Ie*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){h=(Ie*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,h*9,(1-h)*9)),n.x=n.bx+Math.sin(Ie*.8+n.faz*9)*.3,n.y=n.by+h*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){u1(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=b.donen,f=Ie*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(h)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(h)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var u=Math.max(0,Math.min(1,.5+Math.sin(h)*1.15));u=u*u*(3-2*u),n.c=u,n.y=n.by+u*n.yuk,n.x=n.bx,n.vur=u>.35}else n.x=n.bx,n.y=n.by}function t0(n){for(var t=b.alan,e=null,i=-1,s=0;s<7;s++){var r=t.x0+rn()*(t.x1-t.x0),a=t.z0-rn()*(t.z0-t.z1),o=Math.min(6,Math.hypot(r-n.bx,a-n.z))*.6;b.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(r-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[r,a])}n.wx=e[0],n.wz=e[1]}function u1(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),b.hal!=="vur"||b.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&d1(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&t0(n);var e=n.wx-n.bx,i=n.wz-n.z,s=Math.hypot(e,i),r=n.hz*(n.kos?1.8:1);if(s<.15)n.wx=void 0,n.bekR=.5+rn()*.9;else{r=Math.min(r,s*3+.3),n.vx=e/s*r,n.vz=i/s*r,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}b.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,h=(n.guc||l.guc?3:2.5)-Math.abs(c);h>0&&(n.bx=Math.max(b.alan.x0,Math.min(b.alan.x1,n.bx+((c||b.T.indexOf(n)-b.T.indexOf(l))>0?1:-1)*Math.min(h,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function f1(n){if(!(b.tip!=="robot"||b.hal!=="vur"||b.tamir>0)&&!((b.atB-=n)>0)){var t=b.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(rn()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,b.atB=Math.max(3,5.4-b.ras*.42)+rn()}}}function d1(n){var t=b.ras>=5&&rn()<.5?2:1,e=tt.tank.olcu,i=Math.max(1.9,2.7-b.ras*.14),s=7.5;Je("havan"),n.bekR=.5;for(var r=0;r<t;r++){var a=Math.max(-Qo,Math.min(Qo,vn+(b.ras>=3?Is*.35:0)+(t>1?(r?1:-1)*(e.en+.7):0))),o=-en-e.L*.25,l=n.x+.9,c=2.3,h=n.z+.6;tt.duman(l,c,h,2,.7,12171700),b.at.push({tur:"top",m:tt.topAl(),x:l,y:c,z:h,vx:(a-l)/i,vy:(e.yuk*.55+tt.yuk(o)-c)/i+s*i/2,vz:(o-h)/i,yc:s,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var Uh=3,Om=3;function p1(n){b.tamir>0||(b.kal--,Je("yumus"),tt.duman(n.x,n.y,n.z,5,1.7,tt.topRenk(),0,.4,.4,.5),b.kal<=0?(b.tamir=Om,Ia(),ln("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",Om*1e3)):ln("Kalkan: "+b.kal+" kald\u0131. Yana ka\xE7!",1500))}function m1(n){for(var t=b.at.length-1;t>=0;t--){var e=b.at[t],i=tt.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var s=Math.abs(e.x-vn)<i.en+(e.tur?.25:0)&&e.z>-en-i.L*.6;if(e.tur){e.t+=n,s&&e.y<i.yuk+Zo+.2?(p1(e),tt.sandikSil(e.m),b.at.splice(t,1)):e.y<tt.yuk(e.z)+.35&&(tt.duman(e.x,e.y,e.z,3,1.3,tt.topRenk()),tt.sandikSil(e.m),b.at.splice(t,1),!e.say&&Math.abs(e.hx-vn)<i.en+2.4&&(b.kac=(b.kac||0)+1,b.kac===1&&ln("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<tt.yuk(e.z)+(s?i.yuk*.8:.5)&&(Qf(e),Je("kir"),b.at.splice(t,1))}var r=b.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=r[t];tt.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var Ln=tt.filo,he={},Wi=el(),Xi=el(),g1={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function e0(){var n=tt.tank.olcu;he={lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){Ln.L[t]&&Ln.birak(Ln.L[t],vn+(e?1:-1)*(n.en+1.4),n.tepe+1,-en+1)}),Ln.L.bd&&(Ln.L.bd.bomba.visible=!0),Ln.lazerKapa()}function x1(n,t){return!!Ln.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function y1(){if(b.gz){var n=b.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!b.gorev||b.gorev.tur!=="renk"||t.renk===b.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,b.b<12?1:b.b<25?2:3).forEach(function(t){t.isr=1})}}function _1(n){var t=tt.tank.olcu,e=Ln.L.sl,i=Ln.L.bd,s=tt.yuk(-en),r=b.hal==="vur"&&Ie-b.sonAt<6;if(tt.isaret(b.hal==="vur"?b.T.filter(function(m){return m.isr}):[],Ie),e){var a=he.he;if(!a||a.hp<=0||!hs(a)||(he.heT-=n)<0){var o=r?nd(e.p.x,e.p.y,e.p.z):[];a=he.he=o.length?o[Math.min(o.length-1,Math.floor(rn()*2))]:null,he.heT=4+rn()*2,he.yn=rn()<.5?-1:1}var l=rt.dn.lz>=2&&b.at.filter(function(m){return m.tur&&m.t>.25&&m.t<m.T-.5&&Math.abs(m.hx-vn)<t.en+.4})[0];if((he.sT-=n)<0&&(he.sT=3+rn()*3,he.slot=Math.floor(rn()*3)),b.hal==="git"&&b.gz)Wi.set(Math.sin(Ie*.8)*5,5.2+Math.sin(Ie*.5),-b.sx-9),Xi.set(Math.sin(Ie*1.3)*9,1,-b.sx-19),!b.gzS&&Math.abs(e.p.z-Wi.z)<6&&(b.gzS=1,ln("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+g1[b.D[b.di]]+" var!",2600)),Ln.uc(e,Wi,Xi,17,n,Ie,b.rz);else if(r&&a){var c=8.2+Math.sin(Ie*.5)*1.2;Wi.set(a.x+he.yn*(3.2+Math.sin(Ie*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(Ie*.9)*.7)),a.z+c),Xi.set(a.x,a.y,a.z),Ln.uc(e,Wi,Xi,12,n,Ie,b.rz)}else{var h=[[-t.en-1.4,t.tepe+.7,.4],[-t.en-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][he.slot];Wi.set(vn+h[0],s+h[1],-en+h[2]),Xi.set(vn+Math.sin(Ie*.6)*5,2,-en-16),Ln.uc(e,Wi,Xi,14,n,Ie,b.rz)}if(r&&a&&(Um-=n)<0&&e.p.distanceTo(Xi)<15&&!(he.lzS>0)){Um=1.9;var d=Ln.namlu(e,Pi),f=$m.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();vi.push({t:"dr",g:tt.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:Ci(rt.nm)*.55,om:1})}if(rt.dn.lz&&(he.lzT-=n,!(he.lzS>0)&&he.lzT<0&&b.hal==="vur"&&(l||r&&a)&&(he.lzS=he.lzB=l?.75:1.3,he.lzH=l||a,Je("lazer")),he.lzS>0)){var u=he.lzH,p=u.tur?b.at.indexOf(u)<0:u.hp<=0||b.hal!=="vur";p?he.lzS>.3&&(he.lzS=.3):(he.lx=u.x,he.ly=u.y,he.lz=u.z+(u.tur?0:.15)),he.lzS-=n,Ln.lazer(e,he.lx,he.ly,he.lz,Math.min(1,(he.lzB-he.lzS)/.3,he.lzS/.3)),!p&&he.lzS<=.3&&!he.lzV&&(he.lzV=1,u.tur?(b.at.splice(b.at.indexOf(u),1),tt.sandikSil(u.m),tt.duman(u.x,u.y,u.z,3,1.1,tt.topRenk()),Rr(u.x,u.y+1,u.z,"Dron korudu!","#fff")):(tt.duman(u.x,u.y,u.z+.3,2,.8,9079430),Tr(u,Ci(rt.nm)*(.8+rt.dn.lz*.5),!1,!1))),he.lzS<=0&&(he.lzV=0,he.lzT=7-rt.dn.lz*1.1,Ln.lazerKapa())}}if(i){he.bmT=Math.max(0,he.bmT-n);var x=he.bh;if(he.bm==="git")if(b.hal!=="vur")he.bm="esle";else if((!x||x.hp<=0||!b.T.includes(x))&&(x=he.bh=n0()),!x)he.bm="esle";else{Wi.set(x.x,Math.min(12,Math.max(6,x.y+4)),x.z+.7),Xi.set(x.x,0,x.z-6),Ln.uc(i,Wi,Xi,19,n,Ie,0),he.bs+=n;var g=Math.hypot(i.p.x-x.x,i.p.z-x.z-.7);(g<.9&&Math.hypot(i.v.x,i.v.z)<4||he.bs>4)&&(he.bm="esle",i.bomba.visible=!1,Je("tik"),vi.push({t:"bm",g:tt.mermiAl("bm"),x:i.p.x,y:i.p.y-.5,z:i.p.z,vy:-1,ty:x.y,he:x,h:Ci(rt.nm)*2.6,r:.3}))}he.bm!=="git"&&(Wi.set(vn+t.en*.4+Math.sin(Ie*.35)*1.3,s+t.tepe+1.5+Math.sin(Ie*.6)*.3,-en-1.6+Math.cos(Ie*.35)*.9),Xi.set(vn,2,-en-18),Ln.uc(i,Wi,Xi,15,n,Ie,b.rz),!i.bomba.visible&&he.bmT<1&&(i.bomba.visible=!0))}}function n0(){var n=b.T.filter(hs),t=null,e=-1;return n.forEach(function(i){var s=n.filter(function(r){return wa(i,r.x,r.y,r.z)<5.2}).length+(i.atar?.5:0);s>e&&(e=s,t=i)}),t}function v1(){if(!(!rt.dn.bd||!b||b.hal!=="vur"||b.tamir>0||he.bmT>0||he.bm==="git")){var n=n0();n&&(he.bh=n,he.bm="git",he.bs=0,he.bmT=11,Je("roket"))}}function hs(n){if(!n.vur||n.hp<=0)return!1;var t=b.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,b.T.map(function(e){return e.no})):!0}var M1={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function Tr(n,t,e,i){if(n.kilit)return Je("celik"),n.sal=.5,i&&ln("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return Je("celik"),i&&ln("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!hs(n))return n.sal=1,i&&(Je("yanlis"),b.gorev&&ln(b.gorev.tur==="renk"?"Yaln\u0131z "+$f[b.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=1.3),n.guc&&!i){var s=n.mhp*QM;if(n.hp<=s)return Je("celik"),n.sal=.4,t>Ci(rt.nm)*.8&&!(b.gucT>Ie)&&(b.gucT=Ie+3,ln("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-s)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=Ci(rt.nm)*.5)&&(n.kos=1.1,n.sarj=0,n.bekR=0,t0(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<Ci(rt.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,b.hasar+=t,e&&i&&(b.tam++,rt.tm++,Rr(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),Je("tam"),wr(1)),n.hp<=.001?(S1(n),!0):(Je("tik"),tt.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&i1(n),n.tip==="kacak"&&t>=Ci(rt.nm)*.8&&l1(n),!0)}function wr(n){b.para+=n,rt.kz+=n}function S1(n){n.hp=0,b.T.splice(b.T.indexOf(n),1),rt.th++,b.kirik++,Je("kir");var t=b.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?n.guc?22:n.atar?12:8:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(wr(e),Rr(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&tt.robotDagil(n.x,n.y,n.z),tt.hedefSil(n),tt.parcala(n.x,n.y,n.z+.2,n.r,M1[n.renk],n.son?14:18,1),tt.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&o1(n),b.hal==="vur")if(n.tip==="boss")n.cek?s1():n1(n);else if(n.tip==="dev"){if(n.son)b1();else if(b.T.length===1){var i=b.T[0];i.kilit=!1,Je("celik"),tt.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),ln("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else b.T.some(function(s){return s.tip!=="fici"&&(!b.gorev||b.gorev.tur!=="renk"||s.renk===b.gorev.renk)})||td()}function b1(){var n=b.dev;n.dus=1,Je("buyuk"),tt.devYik();for(var t=0;t<9;t++)tt.duman(n.x+(rn()-.5)*330*n.o,n.y+rn()*rn()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);td(),ln(we.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function td(){b.tip==="robot"&&rt.dn.rb++,b.kal=Math.min(Uh,b.kal+1),b.tamir=0,b.at=b.at.filter(function(n){return n.tur?(Qf(n),!1):!0}),b.T.forEach(function(n){n.git=1}),b.gidenler=b.T,b.T=[],b.hal="bitti",b.bek=b.tip==="boss"?3.8:b.tip==="dev"?3:1.5,Ar=!1,tt.nisanCiz(null),tt.takimGit(),b.tip!=="dev"&&b.tip!=="boss"&&ln(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][b.di%4],1200),rr()}var Fh=[],E1=0;for(Uf=0;Uf<8;Uf++)Sh=document.createElement("div"),Sh.className="uc",document.body.appendChild(Sh),Fh.push({e:Sh,om:0});var Sh,Uf;function Rr(n,t,e,i,s,r){var a=Fh[E1++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=s,a.e.style.fontSize=r?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function T1(n){Fh.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||An!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=tt.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function Oh(){var n=tt.tank;return n.ucu(Pi),n.mili(Hf),$m.copy(Pi).sub(Hf).normalize()}function A1(){var n=Oh(),t=Pi;vi.push({t:"top",g:tt.mermiAl(rt.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*cs,vy:n.y*cs,vz:n.z*cs,r:.2+rt.gv*.05,h:Ci(rt.nm)*(rt.sl.ry?1.3:1),del:!!rt.sl.ry,v:[],om:4.5,is:0,iz:[],say0:b.hal==="vur"}),b.sonAt=Ie,b.hal==="vur"&&b.atis++,Gf=.32,bh=BM(rt.hz),tt.duman(t.x,t.y,t.z-.2,4,.5+rt.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),Je("top")}function w1(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function R1(){for(var n=Oh(),t=Pi.x,e=Pi.y,i=Pi.z,s=n.x*cs,r=n.y*cs,a=n.z*cs,o=[],l=w1(b.b)*(b.gz?1.6:1),c=0;c<l&&o.length<180;){for(var h=0;h<3;h++){var d=i,f=e,u=t;if(r-=Zf/60,s+=b.rz*Kf/60,t+=s/60,e+=r/60,i+=a/60,c+=1/60,e<tt.yuk(i)||ed(u,f,d,t,e,i))return o}o.push(t,e,i)}return o}function ed(n,t,e,i,s,r){var a=b.duvar;if(b.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||r>l.z||e===r)){var c=(e-l.z)/(e-r),h=n+(i-n)*c,d=t+(s-t)*c;if(Math.abs(h-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function C1(n){if(b.seri=(b.seri||0)+1,b.seri%3===0){var t=Math.min(8,b.seri/3+1);wr(t),Rr(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+b.seri+"! +"+t,"#F7DF93",!0)}}function wa(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function nd(n,t,e){var i=b.T.filter(hs);return i.sort(function(s,r){return wa(s,n,t,e)-wa(r,n,t,e)}),i}function I1(){if(!(!rt.sl.rk||Ta>0||b&&b.tamir>0||!b||b.hal!=="vur")){var n=nd(0,2,-en-Jm);if(n.length){Ta=9,Je("roket");for(var t=0;t<4;t++){var e=tt.tank.rkUcu(Pi),i=t%2?1:-1;vi.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:Ci(rt.nm)*1.2,r:.3,om:4})}}}}function P1(){if(!(!rt.sl.hv||Aa>0||b&&b.tamir>0||!b||b.hal!=="vur")){var n=b.T.filter(hs);if(n.length){var t=null,e=-1;n.forEach(function(s){var r=n.filter(function(a){return wa(s,a.x,a.y,a.z)<4.6}).length;r>e&&(e=r,t=s)}),Aa=12,Je("havan");var i=tt.tank.hvUcu(Pi);tt.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),vi.push({t:"hv",g:tt.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:Ci(rt.nm)*2,r:.4})}}}function L1(n,t,e,i){var s=null,r=2;return b.T.forEach(function(a){if(!(a.gel<.3||a.cek&&b.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!hs(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(b.tip==="siper"||b.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&r>1){r=1,s=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=r)){var h=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(h-a.x,d-a.y);f<a.r+n.r*.6&&(r=c,s=a,n.dx=f,n.cx=h,n.cy=d)}}}}),s}function D1(n){for(var t=vi.length-1;t>=0;t--){var e=vi[t],i=e.x,s=e.y,r=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr"&&(e.vy-=Zf*n,e.vx+=b.rz*Kf*n),e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),b.at.length&&a1(e,i,s,r)){e.g&&(e.g.visible=!1),vi.splice(t,1);continue}var o=b.hal==="vur"&&L1(e,i,s,r);if(o)if(e.t==="top"){var l=e.dx<o.r*.2,c=hs(o)||o.cek;Tr(o,e.h,l,!0)&&!e.say&&(e.say=1,e.say0&&b.isabet++,C1(o)),e.del||!c?e.v.push(o):a=!0}else Tr(o,e.h,!1,!1),a=!0;if(!a&&e.t!=="dr"){var h=ed(i,s,r,e.x,e.y,e.z);h&&(a=!0,e.t==="top"&&(Je(h.plaka?"celik":"tik"),tt.parcala(e.x,e.y,h.z+.4,.5,h.plaka?"#8b939a":"#cbb58a",5,.7),tt.duman(e.x,e.y,h.z+.5,3,.8),!h.plaka&&(b.dv=(b.dv||0)+1)%4===0&&ln("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,tt.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var d=tt.yuk(e.z);e.y<d+.1&&(a=!0,e.t==="top"&&tt.duman(e.x,d+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(b.seri=0),b.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=tt.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=nd(e.x,e.y,e.z)[0]),e.he){var f=e.he.x-e.x,u=e.he.y-e.y,p=e.he.z+.2-e.z,x=Math.hypot(f,u,p)||1,g=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(f/x*21-e.vx)*g,e.vy+=(u/x*21-e.vy)*g,e.vz+=(p/x*21-e.vz)*g,x<e.he.r*.8+.3&&(tt.duman(e.x,e.y,e.z,3,1.2,11579046),Tr(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,tt.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||b.hal!=="vur")&&(a=!0)}else e.t==="bm"?(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)&&(a=!0,tt.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),tt.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),Je("buyuk"),b.T.slice().forEach(function(m){b.hal==="vur"&&hs(m)&&wa(m,e.x,e.y,e.z)<5.2&&Tr(m,e.h,!1,!1)}))):(e.p+=n/1.15,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*5.5,e.vx=e.x-i,e.vy=e.y-s,e.vz=e.z-r,e.p>=1&&(a=!0,tt.duman(e.x,e.y,e.z+.5,6,2.4,11051670),Je("buyuk"),b.T.slice().forEach(function(m){b.hal==="vur"&&hs(m)&&wa(m,e.x,e.y,e.z)<4.6&&Tr(m,e.h,!1,!1)})));a?(e.g&&(e.g.visible=!1),vi.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):tt.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+rt.gv*.14:1)}}function i0(){vi.forEach(function(n){n.g&&(n.g.visible=!1)}),vi=[]}function N1(n,t){var e=we.rng(n*577+29),i=[],s=[],r=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){s.push(a?s[a-1]+qM:30);var c=s[a]+6,h=a?s[a-1]+26:7;for(l=c;l-h>6;)o=Math.min(l-h,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*r*(.62+e()*.38)}),l-=o+e()*1.5}return{X:s,T:i}}function zh(n){b&&id(),Ca();var t=jM(n),e=N1(n,t.length);en=0,oi=0,qo=0,Zo=0,vn=Is=Xo=0,Bf="",qf(ba(n),n,e.X[t.length-1],e.T),b={b:n,D:t,at:[],rz:0,X:e.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:e.X[0],kal:Uh,tamir:0},vi=[],e0(),Ta=Aa=0,js=0,Qs=.16,Ia(),Ar=!1,Li("oyun"),WM(n),s0(),ln(n===1?un.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":jn.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+we.TEMA[ba(n)].ad,3200)}function id(){i0(),tt.temizle(),tt.ruzgarKoy(0),tt.nisanCiz(null),tt.izCiz(null),tt.bariyerSil()}function s0(){(b.gidenler||[]).forEach(tt.hedefSil),b.duvar.forEach(function(l){l.m&&tt.nesneSil(l.m)}),b.donen&&tt.nesneSil(b.donen.g),b.duvar=[],b.donen=null,b.hal="git",b.di++,b.sx=b.X[b.di],b.gidenler=null,b.dev=null,b.gorev=null,b.iz=null,b.gz=x1(b.b,b.di),b.gzS=0,tl(),b.sn.forEach(function(l){tt.sandikSil(l.m)});var n=we.rng(b.b*71+b.di*13),t=b.di?b.X[b.di-1]+8:8,e=b.sx-3,i=3+Math.floor(n()*2);b.sn=[];for(var s=0;s<i;s++){var r=1+Math.floor(n()*3)*.16,a=(n()-.5)*(b.b<3?2.2:5.4),o=-(t+(e-t)*((s+.2+n()*.6)/i));b.sn.push({x:a,z:o,s:r,m:tt.sandikKoy(a,o,r)})}b.bar=0,tt.bariyer(-b.sx-tt.tank.olcu.L*.5-1.1,tt.tank.olcu.en+Qo+.3),tt.bariyerAc(0)}function k1(n){Ie+=n,Gf*=Math.exp(-n*9),bh=Math.max(0,bh-n),Ta=Math.max(0,Ta-n),Aa=Math.max(0,Aa-n);var t=tt.tank,e=t.olcu;b.gidenler&&b.gidenler.forEach(function(M){M.git=Math.max(0,M.git-n*1.3)}),b.tamir>0&&(b.tamir-=n)<=0&&(b.kal=Uh,b.tamir=0,ln("Tank haz\u0131r!",1200));var i=b.tamir>0;i&&rn()<n*2.5&&tt.duman(vn+(rn()-.5)*e.en,e.yuk,-en,1,.8,10132118,0,.6,0,.3);var s=i?0:KM(),r=s*ZM*(s<0?.7:1);oi+=Math.max(-26*n,Math.min(26*n,r-oi));var a=Math.max(0,b.di?b.X[b.di-1]-2:0,b.sx-26),o=en+oi*n;o>b.sx&&(o=Math.max(en>b.sx?en:b.sx,Math.min(o,b.sx)),oi>0&&(oi=0),s>.3&&b.hal==="vur"&&!(b.uyT>0)&&(b.uyT!==void 0&&ln("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),b.uyT=5)),o<a&&(o=Math.max(o,Math.min(en,a)),oi<0&&(oi=0)),b.uyT&&(b.uyT=Math.max(0,b.uyT-n)),en=o,Is+=Math.max(-17*n,Math.min(17*n,(i?0:JM())*4.6-Is)),vn+=Is*n;var l=_i<Ii?2.1:Qo;Math.abs(vn)>l&&(vn=l*Math.sign(vn),Is=0),Xo+=(-Is*.055-Xo)*(1-Math.exp(-n*6)),Nm+=(Math.abs(oi)>.3?oi:Math.abs(Is)*.6)*n;var c=e.L*.42,h=tt.yuk(-en-c),d=tt.yuk(-en+c);Zo+=(Math.max((h+d)/2,tt.yuk(-en)-.06)-Zo)*(1-Math.exp(-n*20)),qo+=(Math.atan2(h-d,2*c)-qo)*(1-Math.exp(-n*6)),Math.abs(oi)+Math.abs(Is)>2&&rn()<n*7&&tt.duman(vn+(rn()<.5?-1:1)*e.en*.8,tt.yuk(-en+e.L*.5)+.25,-en+e.L*.5*(oi<0?-1:1),1,.9,0,0,.2,1,.3);var f=(li.yuk?1:0)-(li.asa?1:0),u=(li.sag?1:0)-(li.sol?1:0);if(f!==b.ny&&(b.ny=f,Vo=0),u!==b.nx&&(b.nx=u,Ho=0),f?(Vo=Math.min(1,Vo+n*1.8),Qs=Math.max(-.2,Math.min(1.46,Qs+f*n*(.17+Vo*.95)))):Vo=0,u?(Ho=Math.min(1,Ho+n*1.8),js=Math.max(-1.15,Math.min(1.15,js+u*n*(.17+Ho*1.05)))):Ho=0,qe.x||qe.y){var p=1-Math.exp(-n*20),x=Math.max(-1.15,Math.min(1.15,js+qe.x*p)),g=Math.max(-.2,Math.min(1.46,Qs+qe.y*p));qe.x=x===js?0:qe.x*(1-p),qe.y=g===Qs?0:qe.y*(1-p),js=x,Qs=g,Math.abs(qe.x)+Math.abs(qe.y)<1e-5&&(qe.x=qe.y=0)}if(b.sn=b.sn.filter(function(M){if(Math.abs(-en-M.z)<e.L*.52+M.s*.5&&Math.abs(M.x-vn)<e.en+M.s*.45){var y=tt.yuk(M.z);return tt.sandikSil(M.m),tt.parcala(M.x,y+M.s*.5,M.z,M.s*.8,"#D2A566",14,.9),tt.duman(M.x,y+.5,M.z,3,1.1),Je("kir"),wr(1),Rr(M.x,y+2+e.yuk,M.z,"+1","#F7DF93",!0),!1}return!0}),b.hal==="git"){var m=b.sx-en;(m<.6||m<9&&Math.abs(oi)<.6)&&Qm()}else if(b.hal==="bitti"&&(b.bek-=n)<=0)if(b.di+1<b.D.length)s0();else{U1();return}if(b.bar+=((b.hal==="bitti"?1:0)-b.bar)*(1-Math.exp(-n*4)),tt.bariyerAc(b.bar),b.dev&&!b.dev.dus){var v=b.dev;v.don?v.aci+=n*.32:v.tip==="gemi"?v.aci=Math.sin(Ie*.9)*.045:v.asili&&(v.aci=Math.sin(Ie*.8)*.06)}r1(n),m1(n),f1(n),b.T.slice().forEach(function(M){h1(M,n)});var T=b.hal==="bitti"?Math.min(1,Math.max(0,b.bek/1.5)):1;if(b.gd=b.hal==="vur"?Math.min(1,(b.gd||0)+n*1.1):b.hal==="git"?0:T,b.duvar.forEach(function(M){M.yan?(M.x=M.x0+Math.sin(Ie*M.hiz+M.faz)*M.g,M.m.position.x=M.x,M.m.position.y=-(1-b.gd)*9):M.plaka&&(M.y=M.by+Math.sin(Ie*M.hiz+M.faz)*M.g,M.y0=M.y-M.h/2,M.y1=M.y+M.h/2,M.m.userData.p.position.y=Math.max(M.h/2,M.y),M.m.position.y=-(1-b.gd)*11)}),b.donen&&(b.donen.g.userData.d.rotation.z=Ie*b.donen.h,b.donen.g.position.y=-(1-b.gd)*11),t.kule.rotation.y=-js-Xo,t.namlu.rotation.z=Qs,t.kok.position.set(vn,Zo,-en),t.kok.rotation.set(qo,Xo,0),t.guncelle(Nm,Gf,Ie),tt.durus(tt.kamera,-en,0,vn*(_i<Ii?.45:.75)),!i&&(li.ates||Ar)&&bh<=0&&(A1(),Ar=!1),rt.sl.mk&&li.ates&&!i&&(km-=n)<0){km=.15;var S=Oh(),C=t.mkUcu(Hf);S.x+=(rn()-.5)*.06,S.y+=(rn()-.5)*.06,vi.push({t:"mk",g:tt.mermiAl("mk"),x:C.x,y:C.y,z:C.z,vx:S.x*cs,vy:S.y*cs,vz:S.z*cs,r:.1,h:Ci(rt.nm)*.09,om:3}),Je("mk")}_1(n),D1(n),tt.adim(n,b.dev?b.dev.aci:0,b.rz)}function U1(){var n=b.atis?b.isabet/b.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(b.b,40));wr(e),rt.yl[b.b]=Math.max(rt.yl[b.b]||0,t),b.b>=rt.bol&&(rt.bol=b.b+1),mn=Math.min(rt.bol,b.b+1),rr(),Je("bitis"),pn.ac=!1,Ct("sBas").textContent=b.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+b.b+" tamam!",Ct("sYil").innerHTML="";for(var i=0;i<3;i++){var s=we.tuval(128,128),r=s.getContext("2d");r.translate(64,66),F1(r,54,i<t),Ct("sYil").appendChild(s)}Ct("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+b.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+b.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(b.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(b.ilk?" ve kupa":"")+"</td><td>+"+b.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+b.para+"</td></tr>";var a=r0();Ct("sNot").textContent=a?"Garajda alabilece\u011Fin yeni par\xE7a var: "+a+"!":"R\xFCtben: "+Ym().ad,Ct("sGaraj").className=a?"al":"",Ct("sDevam").textContent=jn.bossMu(b.b+1)?"Boss b\xF6l\xFCm\xFC!":"B\xF6l\xFCm "+(b.b+1),Li("sonuc"),Ch()}function r0(){var n=sr();if(rt.gv<6&&n>=we.GOVDE[rt.gv+1].p)return we.GOVDE[rt.gv+1].ad+" g\xF6vde";var t=Ah.filter(function(e){return!rt.sl[e.id]&&rt.gv>=e.gv&&n>=e.p})[0];return t?t.ad:rt.nm<Jo&&n>=Wm(rt.nm)?"g\xFC\xE7l\xFC namlu":rt.hz<$o&&n>=Xm(rt.hz)?"h\u0131zl\u0131 doldurma":""}function F1(n,t,e){n.beginPath();for(var i=0;i<10;i++){var s=-Math.PI/2+i*Math.PI/5,r=i%2?t*.45:t;i?n.lineTo(Math.cos(s)*r,Math.sin(s)*r):n.moveTo(Math.cos(s)*r,Math.sin(s)*r)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function O1(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,nr),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,nr),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var s=0;s<10;s++){var r=-Math.PI/2+s*Math.PI/5,a=s%2?i*.25:i*.56;s?n.lineTo(Math.cos(r)*a,Math.sin(r)*a):n.moveTo(Math.cos(r)*a,Math.sin(r)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var Ff="";function Ch(){if(b&&(Ff=""),An==="menu"||!b){var n=Ca();!b&&Ff!==ba(mn)+"|"+mn&&(Ff=ba(mn)+"|"+mn,qf(ba(mn),mn,60)),en=0,vn=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(Ie*.4)*.12,n.namlu.rotation.z=.12+Math.sin(Ie*.5)*.04,n.guncelle(0,0,Ie),Ln.evde(n,Ie),tt.menuKam(0,Ie),window.__CIZME||tt.ciz(0);return}b.T.concat(b.gidenler||[]).forEach(function(t){tt.hedefCiz(t,Ie)}),tt.nisanCiz(b.hal==="vur"?R1():null),tt.izCiz(b.hal==="vur"?b.iz:null),window.__CIZME||tt.ciz(-en)}function Wf(){var n=b.b!==1||b.di?"":b.hal==="git"?"bIleri":b.hal==="vur"&&!b.atis?"bAtes":"";n!==Wf.h&&(Wf.h=n,["bIleri","bAtes"].forEach(function(t){Ct(t).classList.toggle("goster",t===n)}))}var Eh=1;function sd(n){var t=Ct("gtank"),e=t.clientWidth,i=t.clientHeight,s=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*s)||n)&&(t.width=Math.round(e*s),t.height=Math.round(i*s));var r=Ca();Eh+=(1-Eh)*.07,r.kule.rotation.y=Math.sin(Ie*.35)*.2,r.namlu.rotation.z=.1,r.guncelle(0,0,Ie),Ln.evde(r,Ie),window.__CIZME||tt.garajCiz(t,r,.85+Ie*.22,2.4+r.olcu.yuk*.7,0,Eh)}}function $s(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=we.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var s=document.createElement("b");if(s.textContent=n.ad,t.appendChild(s),n.kd){var r=document.createElement("div");r.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),r.appendChild(o)}t.appendChild(r)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):sr()<n.p?(c.textContent=n.p-sr()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p+" alt\u0131na al",c.onclick=function(){sr()<n.p||(rt.hc+=n.p,n.al(),rr(),Si(),Je("al"),rd())}),t.appendChild(c),t}function zm(n,t){return function(e){tt.resim(e,Object.assign({gv:t,nm:rt.nm,boya:rt.sb},n))}}var er={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=we.celik(n,-18,18),we.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=we.dik(n,-40,40,we.BOYA.orman.r.slice(0,3)),we.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",we.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",we.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=we.celik(n,-110,0),we.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,nr),n.fill()},dr:function(n){we.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),we.tankDron(n,-44,-8,2.2)},bd:function(n){we.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,nr),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=we.celik(n,-17,17),we.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)we.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",we.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=we.celik(n,-17,17),we.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=we.BOYA[rt.sb].r[1],we.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",we.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",we.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function rd(){Ct("gPara").textContent=sr();var n=Ct("gliste");n.innerHTML="";function t(r){var a=document.createElement("h3");a.textContent=r,n.appendChild(a);var o=document.createElement("div");return o.className="gr",n.appendChild(o),o}var e=t("Tank\u0131n\u0131 b\xFCy\xFCt"),i=rt.gv<6?rt.gv+1:6,s=Ah.filter(function(r){return r.gv===i})[0];e.appendChild($s({id:"gv",ad:rt.gv<6?we.GOVDE[i].ad+" g\xF6vde":"Titan g\xF6vde",kd:[rt.gv,6],y:rt.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(s?s.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:zm({},i),p:we.GOVDE[i].p,bitti:rt.gv>=6?"En b\xFCy\xFCk!":"",al:function(){Eh=we.GOVDE[rt.gv].s/we.GOVDE[rt.gv+1].s,rt.gv++}})),e.appendChild($s({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[rt.nm,Jo],y:rt.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:er.nm,p:Wm(rt.nm),bitti:rt.nm>=Jo?"En g\xFC\xE7l\xFC!":"",al:function(){rt.nm++}})),e.appendChild($s({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[rt.hz,$o],y:"Tank daha s\u0131k ate\u015F eder.",ciz:er.hz,p:Xm(rt.hz),bitti:rt.hz>=$o?"En h\u0131zl\u0131!":"",al:function(){rt.hz++}})),e=t("Yeni silahlar"),Ah.forEach(function(r){e.appendChild($s({id:r.id,ad:r.ad,y:r.y,ciz:er[r.id],p:r.p,var:rt.sl[r.id],bitti:rt.sl[r.id]?"Tak\u0131l\u0131":"",kilit:rt.gv<r.gv?"\xD6nce "+we.GOVDE[r.gv].ad+" g\xF6vde":"",al:function(){rt.sl[r.id]=1}}))}),e.appendChild($s({id:"lz",ad:"Dron lazeri",kd:[rt.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][rt.dn.lz],ciz:er.lz,p:GM[rt.dn.lz],var:rt.dn.lz,bitti:rt.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:rt.sl.dr?"":"\xD6nce dron",al:function(){rt.dn.lz++}})),e.appendChild($s({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas: hedefin \xFCst\xFCne u\xE7ar, bomba b\u0131rak\u0131r.",ciz:er.bd,p:1500,var:rt.dn.bd,bitti:rt.dn.bd?"Tak\u0131l\u0131":"",kilit:rt.sl.dr?"":"\xD6nce dron",al:function(){rt.dn.bd=1}})),e=t("Boss kupalar\u0131"),jn.SIRA.forEach(function(r,a){var o=rt.bs[r]||0;e.appendChild($s({id:"k_"+r,ad:jn.B[r].ad,y:o?o+" kez y\u0131kt\u0131n.":a*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(l){l.scale(.36,.36),l.translate(-190,-200),o||(l.globalAlpha=.28),jn.ciz(l,r)},var:o,bitti:o?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(we.BOYA).forEach(function(r){var a=we.BOYA[r];e.appendChild($s({id:"b_"+r,ad:a.ad,ciz:zm({boya:r},rt.gv),p:a.p,var:rt.sb===r,bitti:rt.by[r]?rt.sb===r?"Se\xE7ili":"Se\xE7":"",tikla:rt.by[r]&&rt.sb!==r?function(){rt.sb=r,rr(),rd()}:null,al:function(){rt.by[r]=1,rt.sb=r}}))})}function Li(n){var t=An;An=n,["menu","garaj","sonuc","ayarlar"].forEach(function(i){Ct(i).classList.toggle("acik",i===n)});var e=n==="oyun";Ih(),Ct("hud").style.display=e?"flex":"none",Ct("tus").style.display=e?"flex":"none",e||(Ia(),Fh.forEach(function(i){i.om=0,i.e.style.opacity=0}),Ar=!1,Ct("mesaj").style.opacity=0),Zm.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&(tt.geriDon(),b&&tt.tank&&Ch()),n==="menu"&&(ad(),pn.ac=!1),n==="garaj"&&(rd(),Ct("garaj").scrollTop=0,sd(1),pn.ac=!1),n==="ayarlar"&&Bh(),e&&(Ct("bRk").style.display=rt.sl.rk?"inline-block":"none",Ct("bHv").style.display=rt.sl.hv?"inline-block":"none",Ct("bBm").style.display=rt.dn.bd?"inline-block":"none",tl()),Hh()}function ad(){mn=Math.max(1,Math.min(rt.bol,mn));var n=Ym();Ct("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-rt.th)+" tahta sonra "+n.sonra[1]:""),Ct("mPara").textContent=sr();var t=rt.yl[mn]||0;Ct("mBol").innerHTML=(jn.bossMu(mn)?"Boss "+mn:"B\xF6l\xFCm "+mn)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",Ct("bg").disabled=mn<=1,Ct("bi").disabled=mn>=rt.bol,Ct("garaja").className=r0()?"al":""}function tl(){if(b){Ct("hPara").textContent=sr(),Ct("hBol").textContent="B\xF6l\xFCm "+b.b;var n=b.D.map(function(i,s){return'<i class="'+(s===b.D.length-1?i==="boss"?"son boss ":"son ":"")+(s<b.di||s===b.di&&b.hal==="bitti"?"ok":s===b.di?"su":"")+'"></i>'}).join(" ");Ct("durak")._h!==n&&(Ct("durak")._h=n,Ct("durak").innerHTML=n),Ct("bRk").lastChild.style.height=Ta/9*100+"%",Ct("bHv").lastChild.style.height=Aa/12*100+"%",Ct("bBm").lastChild.style.height=(he.bmT||0)/11*100+"%";var t=b.tip==="robot"&&b.ras>0&&b.hal==="vur"||b.kal<Uh,e=t?b.kal+(b.tamir>0?"t":""):"";tl.k!==e&&(tl.k=e,Ct("kalkan").style.display=t?"flex":"none",Ct("kalkan").innerHTML=b.tamir>0?"\u{1F527} Tamir":[1,2,3].map(function(i){return'<i class="'+(i<=b.kal?"d":"")+'"></i>'}).join("")),Ih()}}function Ih(){var n=b&&b.boss,t=!!(n&&b.hal==="vur"&&An==="oyun"&&!n.dus);if(Ih.a!==t&&(Ih.a=t,Ct("boss").style.display=t?"block":"none",Ct("mesaj").classList.toggle("alt",t),t&&(Ct("boss").firstChild.textContent=n.ad)),t){var e=b.T.reduce(function(i,s){return i+Math.max(0,s.hp)},0);Ct("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var a0=0;function ln(n,t){Ct("mesaj").firstChild.textContent=n,Ct("mesaj").style.opacity=1,a0=t?t/1e3:1e9}function Bh(){Ct("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][un.ses],Ct("aMuz").textContent="M\xFCzik: "+(un.muzik?"A\xE7\u0131k":"Kapal\u0131"),Ct("aKum").textContent="Kumanda: "+(un.kum==="joy"?"Joystick":"Tu\u015Flar"),Ct("kNot").textContent="",Ct("kod").value=""}Ct("basla").onclick=function(){Si(),zh(mn)};Ct("garaja").onclick=function(){Si(),nl="menu",Li("garaj")};Ct("ayara").onclick=function(){Li("ayarlar")};Ct("bg").onclick=function(){mn--,ad()};Ct("bi").onclick=function(){mn++,ad()};var nl="menu";Ct("gGeri").onclick=function(){nl==="mola"?Ph():(id(),b=null,Li("menu"))};Ct("gOyna").onclick=function(){Si(),nl==="mola"?Ph():zh(mn)};Ct("sDevam").onclick=function(){Si(),zh(mn)};Ct("sGaraj").onclick=function(){nl="menu",Li("garaj")};Ct("sMenu").onclick=function(){id(),b=null,Li("menu")};function Ph(){var n=Rh;Ca(),Li("oyun"),n!==Rh&&b.hal==="vur"&&d0(),Xe&&(pn.ac=!0),b.gorev&&ln(b.gorev.tur==="renk"?"Yaln\u0131z "+$f[b.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return An==="oyun"},dur:function(){rr(),pn.ac=!1,Li("mola")},devam:function(){Si(),Ph()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return un.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){Si(),f0(),Ph()}},{ad:"Garaja git",yap:function(){Si(),nl="mola",Li("garaj")}}]};Ct("aSes").onclick=function(){un.ses=(un.ses+1)%3,kh(),Si(),Yf(),Bh(),Je("tam")};Ct("aMuz").onclick=function(){un.muzik=!un.muzik,kh(),Yf(),Bh()};Ct("aKum").onclick=function(){f0(),Bh()};Ct("aGeri").onclick=function(){Li("menu")};Ct("kGoster").onclick=function(){Ct("kod").value="TK1-"+btoa(JSON.stringify(rt)),Ct("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";Ct("kNot").textContent=n;try{navigator.clipboard.writeText(Ct("kod").value).then(function(){Ct("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};Ct("kYukle").onclick=function(){try{var n=Ct("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;rt=Ls(rt,t),rr(),mn=rt.bol,Ct("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{Ct("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",I1],["bHv",P1],["bBm",v1]].forEach(function(n){Ct(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),Si(),n[1]()})});(function(){var n=Ct("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),er.rk(n),n=Ct("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),er.hv(n),n=Ct("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),er.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){O1(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var tr={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},Ps={};function Ea(){Object.keys(tr).forEach(function(n){li[tr[n]]=Gh[tr[n]]?1:0}),Object.keys(Ps).forEach(function(n){Ps[n]&&(li[tr[Ps[n]]]=1)}),Object.keys(tr).forEach(function(n){Ct(n).classList.toggle("bas",!!li[tr[n]])})}function Ia(){Ps={},Gh={},c0(),qe.p=null,qe.x=qe.y=0,Ea()}var Gh={},Ra=Ct("joyB"),ls={x:0,y:0};function Lh(){return Ra.offsetWidth/2||60}function o0(){if(Mi.p===null){var n=Lh(),t=Ct("tus").querySelector(".silah").getBoundingClientRect();ls.x=n+26,ls.y=(t.height>20?t.top:Ii-24)-n-18,l0(0,0)}}function l0(n,t){Ra.style.transform="translate("+ls.x.toFixed(1)+"px,"+ls.y.toFixed(1)+"px)",Ra.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function c0(){Mi.p=null,Mi.x=Mi.y=0,Ra.classList.remove("on"),o0()}function Bm(n){var t=Lh(),e=n.clientX-ls.x,i=n.clientY-ls.y,s=Math.hypot(e,i);s>t&&(ls.x+=e*(1-t/s),ls.y+=i*(1-t/s),e*=t/s,i*=t/s);var r=e/t,a=-i/t,o=Math.abs(r),l=Math.abs(a),c=function(h){return h=Math.abs(h)<.2?0:(Math.abs(h)-.2)/.6*Math.sign(h),Jf(h)};o<l*.42?r=0:l<o*.42&&(a=0),Mi.x=c(r),Mi.y=c(a),l0(e,i)}function h0(n){qe.p=n.pointerId,qe.ex=n.clientX,qe.ey=n.clientY,qe.et=n.timeStamp}function u0(n){var t=n.clientX-qe.ex,e=n.clientY-qe.ey,i=Math.max(4,n.timeStamp-qe.et),s=Math.hypot(t,e)/i*1e3,r=(.0015+.0031*Math.max(0,Math.min(1,(s-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(_i,Ii)));qe.x+=t*r,qe.y-=e*r,qe.ex=n.clientX,qe.ey=n.clientY,qe.et=n.timeStamp,un.ogr<400&&(un.ogr+=Math.abs(t)+Math.abs(e))>=400&&(kh(),Hh())}(function(){var n=Ct("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),Si();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<_i*.5){if(Mi.p!==null)return;Mi.p=t.pointerId,ls.x=Math.max(Lh()*.6,t.clientX),ls.y=Math.min(Ii-Lh()*.6,t.clientY),Ra.classList.add("on"),Bm(t)}else qe.p===null&&h0(t)}),n.addEventListener("pointermove",function(t){t.pointerId===Mi.p?Bm(t):t.pointerId===qe.p&&u0(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===Mi.p?c0():e.pointerId===qe.p&&(qe.p=null)})})})();function Hh(){var n=un.kum==="joy",t=An==="oyun";Ct("tus").classList.toggle("joy",n),Ct("alan").style.display=Ra.style.display=n&&t?"block":"none",Ct("nisI").style.display=n&&t&&un.ogr<400?"block":"none",n&&t&&(o0(),Ct("nisI").style.setProperty("--n",Ct("bAtes").offsetHeight+34+"px"))}function f0(){un.kum=un.kum==="joy"?"tus":"joy",kh(),Ia(),Hh()}Object.keys(tr).forEach(function(n){var t=Ct(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),Si();try{t.setPointerCapture(e.pointerId)}catch{}Ps[e.pointerId]=n,n==="bAtes"&&(Ar=!0,un.kum==="joy"&&qe.p===null&&h0(e)),Ea()}),t.addEventListener("pointermove",function(e){if(e.pointerId in Ps){if(un.kum==="joy"){e.pointerId===qe.p&&u0(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),s=i&&i.closest?i.closest("button"):null;s=s&&tr[s.id]?s.id:null,s!==Ps[e.pointerId]&&(Ps[e.pointerId]=s,Ea())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete Ps[i.pointerId],i.pointerId===qe.p&&(qe.p=null),Ea()})})});var Dh={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){An!=="oyun"||!Dh[n.key]||(n.preventDefault(),!n.repeat&&(Si(),Gh[Dh[n.key]]=1,n.key===" "&&(Ar=!0),Ea()))});addEventListener("keyup",function(n){Dh[n.key]&&(delete Gh[Dh[n.key]],Ea())});addEventListener("blur",Ia);document.addEventListener("touchmove",function(n){An==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(rr(),Xe&&Xe.suspend()):Xe&&An!=="mola"&&Xe.resume()});addEventListener("pagehide",rr);function d0(){var n=b.hal;i0(),tt.temizle(),b.at=[],b.iz=null,b.duvar=[],b.donen=null,b.sn.forEach(function(t){t.m=tt.sandikKoy(t.x,t.z,t.s)}),n==="vur"&&Qm()}addEventListener("resize",function(){Km(),Ia(),Hh(),b&&b.hal==="vur"&&d0()});window.CIKIS_GIZLE=function(){return An==="oyun"||An==="garaj"};var Gm=0;function p0(n){if(requestAnimationFrame(p0),!window.__DUR){var t=Math.min(.05,(n-Gm)/1e3||0);Gm=n,od(t)}}function od(n){if(An==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&An==="oyun";e++)k1(n/t);tl(),An==="oyun"&&Wf(),(a0-=n)<0&&(Ct("mesaj").style.opacity=0),T1(n),Ch(),tt.olc(n),XM()}else An==="garaj"?(Ie+=n,sd()):An==="menu"&&(Ie+=n,Ch())}window.TANK={tik:od,durum:function(){return{ekran:An,oy:b,K:rt,VW:_i,VH:Ii,yol:en,yan:vn,z:Ie,hiz:oi,egim:qo,yon:js,kalk:Qs,tus:li,joy:Mi,kum:un.kum,rz:b?b.rz*Kf:0}},yer:function(n){return tt.ekran(n.x,n.y,n.z)},istenen:hs,duvarda:ed,TOP:cs,YC:Zf,yonu:function(){var n=Oh();return{x:Pi.x,y:Pi.y,z:Pi.z,dx:n.x,dy:n.y,dz:n.z}},basla:zh,alan:os,birles:Ls,para:sr,S:tt,yukle:function(n){rt=Ls(Ko(),n),Ca()}};mn=rt.bol;Km();Li("menu");Ca();qf(ba(mn),mn,60);tt.hazirla(function(){od(0),Ct("hazir").remove(),requestAnimationFrame(p0)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
