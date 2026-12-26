(()=>{var Np=0,od=1,zp=2;var oa=1,Up=2,ao=3,Ls=0,Qn=1,fi=2,la=0,oo=1,ld=2,cd=3,hd=4,Fp=5;var ca=100,Bp=101,Op=102,Hp=103,Gp=104,Vp=200,Wp=201,Xp=202,Yp=203,ud=204,fd=205,Kp=206,Zp=207,qp=208,Jp=209,$p=210,jp=211,Qp=212,tm=213,em=214,$c=0,jc=1,Qc=2,Xa=3,th=4,eh=5,nh=6,ih=7,kh=0,nm=1,im=2,Ur=0,dd=1,pd=2,md=3,bl=4,gd=5,xd=6,yd=7;var vd=300,ha=301,lo=302,Dh=303,Lh=304,Ya=1e3,kr=1001,rh=1002,ri=1003,rm=1004;var Sl=1005;var Si=1006,Nh=1007;var ls=1008;var zi=1009,_d=1010,Md=1011,co=1012,zh=1013,dr=1014,rr=1015,pr=1016,Uh=1017,Fh=1018,ua=1020,bd=35902,Sd=35899,Ed=1021,Td=1022,mr=1023,is=1026,cs=1027,Bh=1028,Oh=1029,Ns=1030,Hh=1031;var Gh=1033,El=33776,Tl=33777,Al=33778,wl=33779,Vh=35840,Wh=35841,Xh=35842,Yh=35843,Kh=36196,Zh=37492,qh=37496,Jh=37488,$h=37489,Rl=37490,jh=37491,Qh=37808,tu=37809,eu=37810,nu=37811,iu=37812,ru=37813,su=37814,au=37815,ou=37816,lu=37817,cu=37818,hu=37819,uu=37820,fu=37821,du=36492,pu=36494,mu=36495,gu=36283,xu=36284,Cl=36285,yu=36286;var Yo=2300,sh=2301,qc=2302,Kf=2303,Zf=2400,qf=2401,Jf=2402;var sm=3200;var Il=0,am=1,hs="",ui="srgb",Ko="srgb-linear",Zo="linear",mn="srgb";var Jc=7680;var om=519,lm=512,cm=513,hm=514,Ad=515,um=516,fm=517,wd=518,Rd=519,Cd=35044;var Id="300 es",tr=2e3,Ka=2001;function sy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ay(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dm(){let n=qo("canvas");return n.style.display="block",n}var $0={},Za=null;function Jo(...n){let t="THREE."+n.shift();Za?Za("log",t,...n):console.log(t,...n)}function pm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ee(...n){n=pm(n);let t="THREE."+n.shift();if(Za)Za("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Se(...n){n=pm(n);let t="THREE."+n.shift();if(Za)Za("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Vo(...n){let t=n.join(" ");t in $0||($0[t]=!0,Ee(...n))}function mm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var gm={[$c]:$c,[Qc]:nh,[th]:th,[Xa]:eh,[jc]:jc,[nh]:Qc,[ih]:ih,[eh]:Xa},Dr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mf=Math.PI/180,ah=180/Math.PI;function zs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vi[n&255]+vi[n>>8&255]+vi[n>>16&255]+vi[n>>24&255]+"-"+vi[t&255]+vi[t>>8&255]+"-"+vi[t>>16&15|64]+vi[t>>24&255]+"-"+vi[e&63|128]+vi[e>>8&255]+"-"+vi[e>>16&255]+vi[e>>24&255]+vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]).toLowerCase()}function Ze(n,t,e){return Math.max(t,Math.min(e,n))}function oy(n,t){return(n%t+t)%t}function bf(n,t,e){return(1-e)*n+e*t}function xm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ym(n,t){if(t.constructor===Float32Array)return n;let e=vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function vm(n,t){if(t.constructor===Float32Array)return n;let e=vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var zd=class zd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zd.prototype.isVector2=!0;var Tt=zd,Li=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],f=s[a+0],u=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==f||c!==u||h!==p){let g=l*f+c*u+h*p+d*y;g<0&&(f=-f,u=-u,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],f=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),f=l(i/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ud=class Ud{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(j0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(j0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),h=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sf.copy(this).projectOnVector(t),this.sub(Sf)}reflect(t){return this.sub(Sf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ud.prototype.isVector3=!0;var j=Ud,Sf=new j,j0=new Li,Fd=class Fd{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],y=r[0],g=r[3],m=r[6],_=r[1],T=r[4],b=r[7],I=r[2],A=r[5],x=r[8];return s[0]=a*y+o*_+l*I,s[3]=a*g+o*T+l*A,s[6]=a*m+o*b+l*x,s[1]=c*y+h*_+d*I,s[4]=c*g+h*T+d*A,s[7]=c*m+h*b+d*x,s[2]=f*y+u*_+p*I,s[5]=f*g+u*T+p*A,s[8]=f*m+u*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*s,u=c*s-a*l,p=e*d+i*f+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(r*c-h*i)*y,t[2]=(o*i-r*a)*y,t[3]=f*y,t[4]=(h*e-r*l)*y,t[5]=(r*s-o*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Vo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ef.makeScale(t,e)),this}rotate(t){return Vo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ef.makeRotation(-t)),this}translate(t,e){return Vo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ef.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fd.prototype.isMatrix3=!0;var ke=Fd,Ef=new ke,Q0=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tp=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ly(){let n={enabled:!0,workingColorSpace:Ko,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mn&&(r.r=ns(r.r),r.g=ns(r.g),r.b=ns(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mn&&(r.r=Wa(r.r),r.g=Wa(r.g),r.b=Wa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hs?Zo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ko]:{primaries:t,whitePoint:i,transfer:Zo,toXYZ:Q0,fromXYZ:tp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:i,transfer:mn,toXYZ:Q0,fromXYZ:tp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),n}var je=ly();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Aa,oh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Aa===void 0&&(Aa=qo("canvas")),Aa.width=t.width,Aa.height=t.height;let r=Aa.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Aa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ns(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ns(e[i]/255)*255):e[i]=ns(e[i]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cy=0,qa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Tf(r[a].image)):s.push(Tf(r[a]))}else s=Tf(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Tf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var hy=0,Af=new j,Ei=class n extends Dr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=kr,r=kr,s=Si,a=ls,o=mr,l=zi,c=n.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=zs(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Af).x}get height(){return this.source.getSize(Af).y}get depth(){return this.source.getSize(Af).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ya:t.x=t.x-Math.floor(t.x);break;case kr:t.x=t.x<0?0:1;break;case rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ya:t.y=t.y-Math.floor(t.y);break;case kr:t.y=t.y<0?0:1;break;case rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=vd;Ei.DEFAULT_ANISOTROPY=1;var Bd=class Bd{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(u+1)/2,I=(m+1)/2,A=(h+f)/4,x=(d+y)/4,S=(p+g)/4;return T>b&&T>I?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=A/i,s=x/i):b>I?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=A/r,s=S/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=x/s,r=S/s),this.set(i,r,s,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this.w=Ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this.w=Ze(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bd.prototype.isVector4=!0;var In=Bd,lh=class extends Dr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new In(0,0,t,e),this.scissorTest=!1,this.viewport=new In(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ei({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new qa(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends lh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$o=class extends Ei{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ch=class extends Ei{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ph=class Ph{constructor(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g)}set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ph().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/wa.setFromMatrixColumn(t,0).length(),s=1/wa.setFromMatrixColumn(t,1).length(),a=1/wa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f+y*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uy,t,fy)}lookAt(t,e,i){let r=this.elements;return Vi.subVectors(t,e),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),_s.crossVectors(i,Vi),_s.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),_s.crossVectors(i,Vi)),_s.normalize(),Mc.crossVectors(Vi,_s),r[0]=_s.x,r[4]=Mc.x,r[8]=Vi.x,r[1]=_s.y,r[5]=Mc.y,r[9]=Vi.y,r[2]=_s.z,r[6]=Mc.z,r[10]=Vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],y=i[6],g=i[10],m=i[14],_=i[3],T=i[7],b=i[11],I=i[15],A=r[0],x=r[4],S=r[8],F=r[12],z=r[1],X=r[5],D=r[9],L=r[13],k=r[2],V=r[6],Z=r[10],N=r[14],O=r[3],K=r[7],nt=r[11],ut=r[15];return s[0]=a*A+o*z+l*k+c*O,s[4]=a*x+o*X+l*V+c*K,s[8]=a*S+o*D+l*Z+c*nt,s[12]=a*F+o*L+l*N+c*ut,s[1]=h*A+d*z+f*k+u*O,s[5]=h*x+d*X+f*V+u*K,s[9]=h*S+d*D+f*Z+u*nt,s[13]=h*F+d*L+f*N+u*ut,s[2]=p*A+y*z+g*k+m*O,s[6]=p*x+y*X+g*V+m*K,s[10]=p*S+y*D+g*Z+m*nt,s[14]=p*F+y*L+g*N+m*ut,s[3]=_*A+T*z+b*k+I*O,s[7]=_*x+T*X+b*V+I*K,s[11]=_*S+T*D+b*Z+I*nt,s[15]=_*F+T*L+b*N+I*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=l*u-c*f,T=o*u-c*d,b=o*f-l*d,I=a*u-c*h,A=a*f-l*h,x=a*d-o*h;return e*(y*_-g*T+m*b)-i*(p*_-g*I+m*A)+r*(p*T-y*I+m*x)-s*(p*b-y*A+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*o-i*a,T=e*l-r*a,b=e*c-s*a,I=i*l-r*o,A=i*c-s*o,x=r*c-s*l,S=h*y-d*p,F=h*g-f*p,z=h*m-u*p,X=d*g-f*y,D=d*m-u*y,L=f*m-u*g,k=_*L-T*D+b*X+I*z-A*F+x*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return t[0]=(o*L-l*D+c*X)*V,t[1]=(r*D-i*L-s*X)*V,t[2]=(y*x-g*A+m*I)*V,t[3]=(f*A-d*x-u*I)*V,t[4]=(l*z-a*L-c*F)*V,t[5]=(e*L-r*z+s*F)*V,t[6]=(g*b-p*x-m*T)*V,t[7]=(h*x-f*b+u*T)*V,t[8]=(a*D-o*z+c*S)*V,t[9]=(i*z-e*D-s*S)*V,t[10]=(p*A-y*b+m*_)*V,t[11]=(d*b-h*A-u*_)*V,t[12]=(o*F-a*X-l*S)*V,t[13]=(e*X-i*F+r*S)*V,t[14]=(y*T-p*I-g*_)*V,t[15]=(h*I-d*T+f*_)*V,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,f=s*c,u=s*h,p=s*d,y=a*h,g=a*d,m=o*d,_=l*c,T=l*h,b=l*d,I=i.x,A=i.y,x=i.z;return r[0]=(1-(y+m))*I,r[1]=(u+b)*I,r[2]=(p-T)*I,r[3]=0,r[4]=(u-b)*A,r[5]=(1-(f+m))*A,r[6]=(g+_)*A,r[7]=0,r[8]=(p+T)*x,r[9]=(g-_)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=wa.set(r[0],r[1],r[2]).length(),o=wa.set(r[4],r[5],r[6]).length(),l=wa.set(r[8],r[9],r[10]).length();s<0&&(a=-a),lr.copy(this);let c=1/a,h=1/o,d=1/l;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=h,lr.elements[5]*=h,lr.elements[6]*=h,lr.elements[8]*=d,lr.elements[9]*=d,lr.elements[10]*=d,e.setFromRotationMatrix(lr),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=tr,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),u=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===tr)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Ka)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=tr,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),u=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===tr)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===Ka)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ph.prototype.isMatrix4=!0;var rn=Ph,wa=new j,lr=new rn,uy=new j(0,0,0),fy=new j(1,1,1),_s=new j,Mc=new j,Vi=new j,ep=new rn,np=new Li,Lr=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ep.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ep,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return np.setFromEuler(this),this.setFromQuaternion(np,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lr.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dy=0,ip=new j,Ra=new Li,qr=new rn,bc=new j,Do=new j,py=new j,my=new Li,rp=new j(1,0,0),sp=new j(0,1,0),ap=new j(0,0,1),op={type:"added"},gy={type:"removed"},Ca={type:"childadded",child:null},wf={type:"childremoved",child:null},Rn=class n extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Lr,i=new Li,r=new j(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rn},normalMatrix:{value:new ke}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ra.setFromAxisAngle(t,e),this.quaternion.multiply(Ra),this}rotateOnWorldAxis(t,e){return Ra.setFromAxisAngle(t,e),this.quaternion.premultiply(Ra),this}rotateX(t){return this.rotateOnAxis(rp,t)}rotateY(t){return this.rotateOnAxis(sp,t)}rotateZ(t){return this.rotateOnAxis(ap,t)}translateOnAxis(t,e){return ip.copy(t).applyQuaternion(this.quaternion),this.position.add(ip.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rp,t)}translateY(t){return this.translateOnAxis(sp,t)}translateZ(t){return this.translateOnAxis(ap,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bc.copy(t):bc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qr.lookAt(Do,bc,this.up):qr.lookAt(bc,Do,this.up),this.quaternion.setFromRotationMatrix(qr),r&&(qr.extractRotation(r.matrixWorld),Ra.setFromRotationMatrix(qr),this.quaternion.premultiply(Ra.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(op),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gy),wf.child=t,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qr.multiply(t.parent.matrixWorld)),t.applyMatrix4(qr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(op),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,py),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,my,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rn.DEFAULT_UP=new j(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xy={type:"move"},$a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function Rf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,je.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=je.workingColorSpace){return this.r=t,this.g=e,this.b=i,je.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=je.workingColorSpace){if(t=oy(t,1),e=Ze(e,0,1),i=Ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Rf(a,s,t+1/3),this.g=Rf(a,s,t),this.b=Rf(a,s,t-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(t,e=ui){function i(s){s!==void 0&&parseFloat(s)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ui){let i=_m[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Wa(t.r),this.g=Wa(t.g),this.b=Wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ui){return je.workingToColorSpace(_i.copy(this),t),Math.round(Ze(_i.r*255,0,255))*65536+Math.round(Ze(_i.g*255,0,255))*256+Math.round(Ze(_i.b*255,0,255))}getHexString(t=ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=je.workingColorSpace){je.workingToColorSpace(_i.copy(this),e);let i=_i.r,r=_i.g,s=_i.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=je.workingColorSpace){return je.workingToColorSpace(_i.copy(this),e),t.r=_i.r,t.g=_i.g,t.b=_i.b,t}getStyle(t=ui){je.workingToColorSpace(_i.copy(this),t);let e=_i.r,i=_i.g,r=_i.b;return t!==ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(Sc);let i=bf(Ms.h,Sc.h,e),r=bf(Ms.s,Sc.s,e),s=bf(Ms.l,Sc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new ne;ne.NAMES=_m;var Ts=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nr=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lr,this.environmentIntensity=1,this.environmentRotation=new Lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cr=new j,Jr=new j,Cf=new j,$r=new j,Ia=new j,Pa=new j,lp=new j,If=new j,Pf=new j,kf=new j,Df=new In,Lf=new In,Nf=new In,ts=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),cr.subVectors(t,e),r.cross(cr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){cr.subVectors(r,e),Jr.subVectors(i,e),Cf.subVectors(t,e);let a=cr.dot(cr),o=cr.dot(Jr),l=cr.dot(Cf),c=Jr.dot(Jr),h=Jr.dot(Cf),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-u-p,p,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,$r)===null?!1:$r.x>=0&&$r.y>=0&&$r.x+$r.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,$r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$r.x),l.addScaledVector(a,$r.y),l.addScaledVector(o,$r.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Df.setScalar(0),Lf.setScalar(0),Nf.setScalar(0),Df.fromBufferAttribute(t,e),Lf.fromBufferAttribute(t,i),Nf.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Df,s.x),a.addScaledVector(Lf,s.y),a.addScaledVector(Nf,s.z),a}static isFrontFacing(t,e,i,r){return cr.subVectors(i,e),Jr.subVectors(t,e),cr.cross(Jr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cr.subVectors(this.c,this.b),Jr.subVectors(this.a,this.b),cr.cross(Jr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;Ia.subVectors(r,i),Pa.subVectors(s,i),If.subVectors(t,i);let l=Ia.dot(If),c=Pa.dot(If);if(l<=0&&c<=0)return e.copy(i);Pf.subVectors(t,r);let h=Ia.dot(Pf),d=Pa.dot(Pf);if(h>=0&&d<=h)return e.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ia,a);kf.subVectors(t,s);let u=Ia.dot(kf),p=Pa.dot(kf);if(p>=0&&u<=p)return e.copy(s);let y=u*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Pa,o);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return lp.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(lp,o);let m=1/(g+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(Ia,a).addScaledVector(Pa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hr):hr.fromBufferAttribute(s,a),hr.applyMatrix4(t.matrixWorld),this.expandByPoint(hr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ec.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ec.copy(i.boundingBox)),Ec.applyMatrix4(t.matrixWorld),this.union(Ec)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hr),hr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),Tc.subVectors(this.max,Lo),ka.subVectors(t.a,Lo),Da.subVectors(t.b,Lo),La.subVectors(t.c,Lo),bs.subVectors(Da,ka),Ss.subVectors(La,Da),Qs.subVectors(ka,La);let e=[0,-bs.z,bs.y,0,-Ss.z,Ss.y,0,-Qs.z,Qs.y,bs.z,0,-bs.x,Ss.z,0,-Ss.x,Qs.z,0,-Qs.x,-bs.y,bs.x,0,-Ss.y,Ss.x,0,-Qs.y,Qs.x,0];return!zf(e,ka,Da,La,Tc)||(e=[1,0,0,0,1,0,0,0,1],!zf(e,ka,Da,La,Tc))?!1:(Ac.crossVectors(bs,Ss),e=[Ac.x,Ac.y,Ac.z],zf(e,ka,Da,La,Tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jr=[new j,new j,new j,new j,new j,new j,new j,new j],hr=new j,Ec=new Ni,ka=new j,Da=new j,La=new j,bs=new j,Ss=new j,Qs=new j,Lo=new j,Tc=new j,Ac=new j,ta=new j;function zf(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ta.fromArray(n,s);let o=r.x*Math.abs(ta.x)+r.y*Math.abs(ta.y)+r.z*Math.abs(ta.z),l=t.dot(ta),c=e.dot(ta),h=i.dot(ta);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xn=new j,wc=new Tt,yy=0,Fn=class extends Dr{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cd,this.updateRanges=[],this.gpuType=rr,this.version=0,this._normalizationScale=t!==void 0?vu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wc.fromBufferAttribute(this,e),wc.applyMatrix3(t),this.setXY(e,wc.x,wc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix3(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ym(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vm(t,this.array)}};var jo=class extends Fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qo=class extends Fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends Fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},vy=new Ni,No=new j,Uf=new j,rs=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vy.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(No,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Uf)),this.expandByPoint(No.copy(t.center).sub(Uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_y=0,Qi=new rn,Ff=new Rn,Na=new j,Wi=new Ni,zo=new Ni,ii=new j,Sn=class n extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sy(t)?Qo:jo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ke().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,e,i){return Qi.makeTranslation(t,e,i),this.applyMatrix4(Qi),this}scale(t,e,i){return Qi.makeScale(t,e,i),this.applyMatrix4(Qi),this}lookAt(t){return Ff.lookAt(t),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Na).negate(),this.translate(Na.x,Na.y,Na.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Wi.setFromBufferAttribute(s),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(Wi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];zo.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(Wi.min,zo.min),Wi.expandByPoint(ii),ii.addVectors(Wi.max,zo.max),Wi.expandByPoint(ii)):(Wi.expandByPoint(zo.min),Wi.expandByPoint(zo.max))}Wi.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)ii.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ii));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(Na.fromBufferAttribute(t,c),ii.add(Na)),r=Math.max(r,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new j,l[F]=new j;let h=new j,d=new j,f=new j,u=new Tt,p=new Tt,y=new Tt,g=new j,m=new j;function _(F,z,X){c[F]=c[z]=c[X]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,z),f.fromBufferAttribute(i,X),u.fromBufferAttribute(s,F),p.fromBufferAttribute(s,z),y.fromBufferAttribute(s,X),d.sub(h),f.sub(h),p.sub(u),y.sub(u);let D=1/(p.x*y.y-y.x*p.y);isFinite(D)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(D),o[F].add(g),o[z].add(g),o[X].add(g),l[F].add(m),l[z].add(m),l[X].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,z=T.length;F<z;++F){let X=T[F],D=X.start,L=X.count;for(let k=D,V=D+L;k<V;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new j,I=new j,A=new j,x=new j;function S(F){A.fromBufferAttribute(r,F),x.copy(A);let z=o[F];b.copy(z),b.sub(A.multiplyScalar(A.dot(z))).normalize(),I.crossVectors(x,z);let D=I.dot(l[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,D)}for(let F=0,z=i.count;F<z;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,h=new j,d=new j;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new Fn(f,h,d)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cd,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function cp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bi=new j,ja=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?vu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ym(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vm(t,this.data.array)}},Bf=new j,My=new j,by=new ke,ur=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Bf.subVectors(i,e).cross(My.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Bf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||by.getNormalMatrix(t),r=this.coplanarPoint(Bf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sy=0,fr=class extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=oo,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=fd,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jc,this.stencilZFail=Jc,this.stencilZPass=Jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ur().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},As=class extends fr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},za,Uo=new j,Ua=new j,Fa=new j,Ba=new Tt,Fo=new Tt,Mm=new rn,Rc=new j,Bo=new j,Cc=new j,hp=new Tt,Of=new Tt,up=new Tt,ia=class extends Rn{constructor(t=new As){if(super(),this.isSprite=!0,this.type="Sprite",za===void 0){za=new Sn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tl(e,5);za.setIndex([0,1,2,0,2,3]),za.setAttribute("position",new ja(i,3,0,!1)),za.setAttribute("uv",new ja(i,2,3,!1))}this.geometry=za,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ua.setFromMatrixScale(this.matrixWorld),Mm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ua.multiplyScalar(-Fa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Ic(Rc.set(-.5,-.5,0),Fa,a,Ua,r,s),Ic(Bo.set(.5,-.5,0),Fa,a,Ua,r,s),Ic(Cc.set(.5,.5,0),Fa,a,Ua,r,s),hp.set(0,0),Of.set(1,0),up.set(1,1);let o=t.ray.intersectTriangle(Rc,Bo,Cc,!1,Uo);if(o===null&&(Ic(Bo.set(-.5,.5,0),Fa,a,Ua,r,s),Of.set(0,1),o=t.ray.intersectTriangle(Rc,Cc,Bo,!1,Uo),o===null))return;let l=t.ray.origin.distanceTo(Uo);l<t.near||l>t.far||e.push({distance:l,point:Uo.clone(),uv:ts.getInterpolation(Uo,Rc,Bo,Cc,hp,Of,up,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ic(n,t,e,i,r,s){Ba.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Fo.x=s*Ba.x-r*Ba.y,Fo.y=r*Ba.x+s*Ba.y):Fo.copy(Ba),n.copy(t),n.x+=Fo.x,n.y+=Fo.y,n.applyMatrix4(Mm)}var Qr=new j,Hf=new j,Pc=new j,kc=new j,Qa=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qr.copy(this.origin).addScaledVector(this.direction,e),Qr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Hf.copy(t).add(e).multiplyScalar(.5),Pc.copy(e).sub(t).normalize(),kc.copy(this.origin).sub(Hf);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Pc),o=kc.dot(this.direction),l=-kc.dot(Pc),c=kc.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=s*h,d>=0)if(f>=-p)if(f<=p){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Hf).addScaledVector(Pc,f),u}intersectSphere(t,e){if(t.radius<0)return null;Qr.subVectors(t.center,this.origin);let i=Qr.dot(this.direction),r=Qr.dot(Qr)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Qr)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,T=i.z-a.z,b=Math.abs(l),I=Math.abs(c),A=Math.abs(h),x,S,F,z,X,D,L,k,V,Z,N,O;if(b>=I&&b>=A?(F=l,D=d,V=p,O=m,l>=0?(x=c,S=h,z=f,X=u,L=y,k=g,Z=_,N=T):(x=h,S=c,z=u,X=f,L=g,k=y,Z=T,N=_)):I>=A?(F=c,D=f,V=y,O=_,c>=0?(x=h,S=l,z=u,X=d,L=g,k=p,Z=T,N=m):(x=l,S=h,z=d,X=u,L=p,k=g,Z=m,N=T)):(F=h,D=u,V=g,O=T,h>=0?(x=l,S=c,z=d,X=f,L=p,k=y,Z=m,N=_):(x=c,S=l,z=f,X=d,L=y,k=p,Z=_,N=m)),F===0)return null;let K=x/F,nt=S/F,ut=1/F,Rt=z-K*D,ee=X-nt*D,lt=L-K*V,yt=k-nt*V,St=Z-K*O,wt=N-nt*O,vt=St*yt-wt*lt,_t=Rt*wt-ee*St,Bt=lt*ee-yt*Rt;if(r){if(vt<0||_t<0||Bt<0)return null}else if((vt<0||_t<0||Bt<0)&&(vt>0||_t>0||Bt>0))return null;let ue=vt+_t+Bt;if(ue===0)return null;let be=ut*(vt*D+_t*V+Bt*O);return(ue>0?be<0:be>0)?null:this.at(be/ue,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends fr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fp=new rn,ea=new Qa,Dc=new rs,dp=new j,Lc=new j,Nc=new j,zc=new j,Gf=new j,Uc=new j,pp=new j,Fc=new j,ie=class extends Rn{constructor(t=new Sn,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Uc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Gf.fromBufferAttribute(d,t),a?Uc.addScaledVector(Gf,h):Uc.addScaledVector(Gf.sub(e),h))}e.add(Uc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),ea.copy(t.ray).recast(t.near),!(Dc.containsPoint(ea.origin)===!1&&(ea.intersectSphere(Dc,dp)===null||ea.origin.distanceToSquared(dp)>(t.far-t.near)**2))&&(fp.copy(s).invert(),ea.copy(t.ray).applyMatrix4(fp),!(i.boundingBox!==null&&ea.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ea)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),T=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let b=_,I=T;b<I;b+=3){let A=o.getX(b),x=o.getX(b+1),S=o.getX(b+2);r=Bc(this,m,t,i,c,h,d,A,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);r=Bc(this,a,t,i,c,h,d,_,T,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),T=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let b=_,I=T;b<I;b+=3){let A=b,x=b+1,S=b+2;r=Bc(this,m,t,i,c,h,d,A,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let _=g,T=g+1,b=g+2;r=Bc(this,a,t,i,c,h,d,_,T,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Ey(n,t,e,i,r,s,a,o){let l;if(t.side===Qn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===Ls,o),l===null)return null;Fc.copy(o),Fc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fc);return c<e.near||c>e.far?null:{distance:c,point:Fc.clone(),object:n}}function Bc(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,Lc),n.getVertexPosition(l,Nc),n.getVertexPosition(c,zc);let h=Ey(n,t,e,i,Lc,Nc,zc,pp);if(h){let d=new j;ts.getBarycoord(pp,Lc,Nc,zc,d),r&&(h.uv=ts.getInterpolatedAttribute(r,o,l,c,d,new Tt)),s&&(h.uv1=ts.getInterpolatedAttribute(s,o,l,c,d,new Tt)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,l,c,d,new j),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new j,materialIndex:0};ts.getNormal(Lc,Nc,zc,f.normal),h.face=f,h.barycoord=d}return h}var el=class extends Ei{constructor(t=null,e=1,i=1,r,s,a,o,l,c=ri,h=ri,d,f){super(null,a,o,l,c,h,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var to=class extends Fn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oa=new rn,mp=new rn,Oc=[],gp=new Ni,Ty=new rn,Oo=new ie,Ho=new rs,Ai=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new to(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ty)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Oa),gp.copy(t.boundingBox).applyMatrix4(Oa),this.boundingBox.union(gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Oa),Ho.copy(t.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),t.ray.intersectsSphere(Ho)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Oa),mp.multiplyMatrices(i,Oa),Oo.matrixWorld=mp,Oo.raycast(t,Oc);for(let a=0,o=Oc.length;a<o;a++){let l=Oc[a];l.instanceId=s,l.object=this,e.push(l)}Oc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new to(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new el(new Float32Array(r*this.count),r,this.count,Bh,rr));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},na=new rs,Ay=new Tt(.5,.5),Hc=new j,ws=class{constructor(t=new ur,e=new ur,i=new ur,r=new ur,s=new ur,a=new ur){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=tr,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],y=s[9],g=s[10],m=s[11],_=s[12],T=s[13],b=s[14],I=s[15];if(r[0].setComponents(c-a,u-h,m-p,I-_).normalize(),r[1].setComponents(c+a,u+h,m+p,I+_).normalize(),r[2].setComponents(c+o,u+d,m+y,I+T).normalize(),r[3].setComponents(c-o,u-d,m-y,I-T).normalize(),i)r[4].setComponents(l,f,g,b).normalize(),r[5].setComponents(c-l,u-f,m-g,I-b).normalize();else if(r[4].setComponents(c-l,u-f,m-g,I-b).normalize(),e===tr)r[5].setComponents(c+l,u+f,m+g,I+b).normalize();else if(e===Ka)r[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(t){na.center.set(0,0,0);let e=Ay.distanceTo(t.center);return na.radius=.7071067811865476+e,na.applyMatrix4(t.matrixWorld),this.intersectsSphere(na)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Hc.x=r.normal.x>0?t.max.x:t.min.x,Hc.y=r.normal.y>0?t.max.y:t.min.y,Hc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xp=new rn,hh=class n{constructor(){this.coordinateSystem=tr,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];xp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ws),i[r].setFromProjectionMatrix(xp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ws),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var eo=class extends fr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yp=new rn,$f=new Qa,Gc=new rs,Vc=new j,nl=class extends Rn{constructor(t=new Sn,e=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(r),Gc.radius+=s,t.ray.intersectsSphere(Gc)===!1)return;yp.copy(r).invert(),$f.copy(t.ray).applyMatrix4(yp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,y=u;p<y;p++){let g=c.getX(p);Vc.fromBufferAttribute(d,g),vp(Vc,g,l,r,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,y=u;p<y;p++)Vc.fromBufferAttribute(d,p),vp(Vc,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function vp(n,t,e,i,r,s,a){let o=$f.distanceSqToPoint(n);if(o<e){let l=new j;$f.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var il=class extends Ei{constructor(t=[],e=ha,i,r,s,a,o,l,c,h){super(t,e,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ra=class extends Ei{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Ei{constructor(t,e,i=dr,r,s,a,o=ri,l=ri,c,h=is,d=1){if(h!==is&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rl=class extends ss{constructor(t,e=dr,i=ha,r,s,a=ri,o=ri,l,c=is){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sl=class extends Ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class n extends Sn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function p(y,g,m,_,T,b,I,A,x,S,F){let z=b/x,X=I/S,D=b/2,L=I/2,k=A/2,V=x+1,Z=S+1,N=0,O=0,K=new j;for(let nt=0;nt<Z;nt++){let ut=nt*X-L;for(let Rt=0;Rt<V;Rt++){let ee=Rt*z-D;K[y]=ee*_,K[g]=ut*T,K[m]=k,c.push(K.x,K.y,K.z),K[y]=0,K[g]=0,K[m]=A>0?1:-1,h.push(K.x,K.y,K.z),d.push(Rt/x),d.push(1-nt/S),N+=1}}for(let nt=0;nt<S;nt++)for(let ut=0;ut<x;ut++){let Rt=f+ut+V*nt,ee=f+ut+V*(nt+1),lt=f+(ut+1)+V*(nt+1),yt=f+(ut+1)+V*nt;l.push(Rt,ee,yt),l.push(ee,lt,yt),O+=6}o.addGroup(u,O,F),u+=O,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},er=class n extends Sn{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=i*2+s,y=r+1,g=new j,m=new j;for(let _=0;_<=p;_++){let T=0,b=0,I=0,A=0;if(_<=i){let F=_/i,z=F*Math.PI/2;b=-h-t*Math.cos(z),I=t*Math.sin(z),A=-t*Math.cos(z),T=F*d}else if(_<=i+s){let F=(_-i)/s;b=-h+F*e,I=t,A=0,T=d+F*f}else{let F=(_-i-s)/i,z=F*Math.PI/2;b=h+t*Math.sin(z),I=t*Math.cos(z),A=t*Math.sin(z),T=d+f+F*d}let x=Math.max(0,Math.min(1,T/u)),S=0;_===0?S=.5/r:_===p&&(S=-.5/r);for(let F=0;F<=r;F++){let z=F/r,X=z*Math.PI*2,D=Math.sin(X),L=Math.cos(X);m.x=-I*L,m.y=b,m.z=I*D,o.push(m.x,m.y,m.z),g.set(-I*L,A,I*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(z+S,x)}if(_>0){let F=(_-1)*y;for(let z=0;z<r;z++){let X=F+z,D=F+z+1,L=_*y+z,k=_*y+z+1;a.push(X,D,L),a.push(D,k,L)}}}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Rs=class n extends Sn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new j,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*r;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_n=class n extends Sn{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],f=[],u=[],p=0,y=[],g=i/2,m=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(u,2));function _(){let b=new j,I=new j,A=0,x=(e-t)/i;for(let S=0;S<=s;S++){let F=[],z=S/s,X=z*(e-t)+t;for(let D=0;D<=r;D++){let L=D/r,k=L*l+o,V=Math.sin(k),Z=Math.cos(k);I.x=X*V,I.y=-z*i+g,I.z=X*Z,d.push(I.x,I.y,I.z),b.set(V,x,Z).normalize(),f.push(b.x,b.y,b.z),u.push(L,1-z),F.push(p++)}y.push(F)}for(let S=0;S<r;S++)for(let F=0;F<s;F++){let z=y[F][S],X=y[F+1][S],D=y[F+1][S+1],L=y[F][S+1];(t>0||F!==0)&&(h.push(z,X,L),A+=3),(e>0||F!==s-1)&&(h.push(X,D,L),A+=3)}c.addGroup(m,A,0),m+=A}function T(b){let I=p,A=new Tt,x=new j,S=0,F=b===!0?t:e,z=b===!0?1:-1;for(let D=1;D<=r;D++)d.push(0,g*z,0),f.push(0,z,0),u.push(.5,.5),p++;let X=p;for(let D=0;D<=r;D++){let k=D/r*l+o,V=Math.cos(k),Z=Math.sin(k);x.x=F*Z,x.y=g*z,x.z=F*V,d.push(x.x,x.y,x.z),f.push(0,z,0),A.x=V*.5+.5,A.y=Z*.5*z+.5,u.push(A.x,A.y),p++}for(let D=0;D<r;D++){let L=I+D,k=X+D;b===!0?h.push(k,k+1,L):h.push(k+1,k,L),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mn=class n extends _n{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class n extends Sn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(s.slice(),3)),this.setAttribute("uv",new Le(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new j,b=new j,I=new j;for(let A=0;A<e.length;A+=3)u(e[A+0],T),u(e[A+1],b),u(e[A+2],I),l(T,b,I,_)}function l(_,T,b,I){let A=I+1,x=[];for(let S=0;S<=A;S++){x[S]=[];let F=_.clone().lerp(b,S/A),z=T.clone().lerp(b,S/A),X=A-S;for(let D=0;D<=X;D++)D===0&&S===A?x[S][D]=F:x[S][D]=F.clone().lerp(z,D/X)}for(let S=0;S<A;S++)for(let F=0;F<2*(A-S)-1;F++){let z=Math.floor(F/2);F%2===0?(f(x[S][z+1]),f(x[S+1][z]),f(x[S][z])):(f(x[S][z+1]),f(x[S+1][z+1]),f(x[S+1][z]))}}function c(_){let T=new j;for(let b=0;b<s.length;b+=3)T.x=s[b+0],T.y=s[b+1],T.z=s[b+2],T.normalize().multiplyScalar(_),s[b+0]=T.x,s[b+1]=T.y,s[b+2]=T.z}function h(){let _=new j;for(let T=0;T<s.length;T+=3){_.x=s[T+0],_.y=s[T+1],_.z=s[T+2];let b=g(_)/2/Math.PI+.5,I=m(_)/Math.PI+.5;a.push(b,1-I)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let T=a[_+0],b=a[_+2],I=a[_+4],A=Math.max(T,b,I),x=Math.min(T,b,I);A>.9&&x<.1&&(T<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),I<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function u(_,T){let b=_*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function p(){let _=new j,T=new j,b=new j,I=new j,A=new Tt,x=new Tt,S=new Tt;for(let F=0,z=0;F<s.length;F+=9,z+=6){_.set(s[F+0],s[F+1],s[F+2]),T.set(s[F+3],s[F+4],s[F+5]),b.set(s[F+6],s[F+7],s[F+8]),A.set(a[z+0],a[z+1]),x.set(a[z+2],a[z+3]),S.set(a[z+4],a[z+5]),I.copy(_).add(T).add(b).divideScalar(3);let X=g(I);y(A,z+0,_,X),y(x,z+2,T,X),y(S,z+4,b,X)}}function y(_,T,b,I){I<0&&_.x===1&&(a[T]=_.x-1),b.x===0&&b.z===0&&(a[T]=I/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},nr=class n extends al{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,u=(a-h)/f;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Tt:new j);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new j,r=[],s=[],a=[],o=new j,l=new rn;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new j)}s[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ze(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Ze(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},no=class extends Xi{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uh=class extends no{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,r(a,o,f,u)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var _p=new j,Mp=new j,Vf=new Pd,Wf=new Pd,Xf=new Pd,fh=class extends Xi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new j){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Mp.subVectors(r[0],r[1]).add(r[0]),c=Mp);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(_p.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=_p),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Vf.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,y,g),Wf.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,y,g),Xf.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Vf.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Wf.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Xf.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Vf.calc(l),Wf.calc(l),Xf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new j().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bp(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function wy(n,t){let e=1-n;return e*e*t}function Ry(n,t){return 2*(1-n)*n*t}function Cy(n,t){return n*n*t}function Wo(n,t,e,i){return wy(n,t)+Ry(n,e)+Cy(n,i)}function Iy(n,t){let e=1-n;return e*e*e*t}function Py(n,t){let e=1-n;return 3*e*e*n*t}function ky(n,t){return 3*(1-n)*n*n*t}function Dy(n,t){return n*n*n*t}function Xo(n,t,e,i,r){return Iy(n,t)+Py(n,e)+ky(n,i)+Dy(n,r)}var ol=class extends Xi{constructor(t=new Tt,e=new Tt,i=new Tt,r=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Tt){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Xo(t,r.x,s.x,a.x,o.x),Xo(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dh=class extends Xi{constructor(t=new j,e=new j,i=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new j){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Xo(t,r.x,s.x,a.x,o.x),Xo(t,r.y,s.y,a.y,o.y),Xo(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends Xi{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends Xi{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Xi{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Wo(t,r.x,s.x,a.x),Wo(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mh=class extends Xi{constructor(t=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new j){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Wo(t,r.x,s.x,a.x),Wo(t,r.y,s.y,a.y),Wo(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(bp(o,l.x,c.x,h.x,d.x),bp(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Tt().fromArray(r))}return this}},jf=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:fh,CubicBezierCurve:ol,CubicBezierCurve3:dh,EllipseCurve:no,LineCurve:ll,LineCurve3:ph,QuadraticBezierCurve:cl,QuadraticBezierCurve3:mh,SplineCurve:hl}),gh=class extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new jf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ul=class extends gh{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ll(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new cl(this.currentPoint.clone(),new Tt(t,e),new Tt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){let o=new ol(this.currentPoint.clone(),new Tt(t,e),new Tt(i,r),new Tt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new hl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){let c=new no(t,e,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},as=class extends ul{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new ul().fromJSON(r))}return this}};function Ly(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=bm(n,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=By(n,t,s,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<r;f+=e){let u=n[f],p=n[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return fl(s,a,e,o,l,c,0),a}function bm(n,t,e,i,r){let s;if(r===Jy(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=Sp(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=Sp(a/i|0,n[a],n[a+1],s);return s&&io(s,s.next)&&(pl(s),s=s.next),s}function sa(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(io(e,e.next)||Un(e.prev,e,e.next)===0)){if(pl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fl(n,t,e,i,r,s,a){if(!n)return;!a&&s&&Wy(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?zy(n,i,r,s):Ny(n)){t.push(l.i,n.i,c.i),pl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Uy(sa(n),t),fl(n,t,e,i,r,s,2)):a===2&&Fy(n,t,e,i,r,s):fl(sa(n),t,e,i,r,s,1);break}}}function Ny(n){let t=n.prev,e=n,i=n.next;if(Un(t,e,i)>=0)return!1;let r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),u=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Go(r,o,s,l,a,c,p.x,p.y)&&Un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zy(n,t,e,i){let r=n.prev,s=n,a=n.next;if(Un(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),y=Math.max(o,l,c),g=Math.max(h,d,f),m=Qf(u,p,t,e,i),_=Qf(y,g,t,e,i),T=n.prevZ,b=n.nextZ;for(;T&&T.z>=m&&b&&b.z<=_;){if(T.x>=u&&T.x<=y&&T.y>=p&&T.y<=g&&T!==r&&T!==a&&Go(o,h,l,d,c,f,T.x,T.y)&&Un(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=u&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Go(o,h,l,d,c,f,b.x,b.y)&&Un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=u&&T.x<=y&&T.y>=p&&T.y<=g&&T!==r&&T!==a&&Go(o,h,l,d,c,f,T.x,T.y)&&Un(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=_;){if(b.x>=u&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Go(o,h,l,d,c,f,b.x,b.y)&&Un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Uy(n,t){let e=n;do{let i=e.prev,r=e.next.next;!io(i,r)&&Em(i,e,e.next,r)&&dl(i,r)&&dl(r,i)&&(t.push(i.i,e.i,r.i),pl(e),pl(e.next),e=n=r),e=e.next}while(e!==n);return sa(e)}function Fy(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ky(a,o)){let l=Tm(a,o);a=sa(a,a.next),l=sa(l,l.next),fl(a,t,e,i,r,s,0),fl(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function By(n,t,e,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=bm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Yy(c))}r.sort(Oy);for(let s=0;s<r.length;s++)e=Hy(r[s],e);return e}function Oy(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Hy(n,t){let e=Gy(n,t);if(!e)return t;let i=Tm(e,n);return sa(i,i.next),sa(e,e.next)}function Gy(n,t){let e=t,i=n.x,r=n.y,s=-1/0,a;if(io(n,e))return e;do{if(io(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Sm(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let d=Math.abs(r-e.y)/(i-e.x);dl(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Vy(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Vy(n,t){return Un(n.prev,n,t.prev)<0&&Un(t.next,n,n.next)<0}function Wy(n,t,e,i){let r=n;do r.z===0&&(r.z=Qf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Xy(r)}function Xy(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,e*=2}while(t>1);return n}function Qf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Yy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Sm(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function Go(n,t,e,i,r,s,a,o){return!(n===a&&t===o)&&Sm(n,t,e,i,r,s,a,o)}function Ky(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zy(n,t)&&(dl(n,t)&&dl(t,n)&&qy(n,t)&&(Un(n.prev,n,t.prev)||Un(n,t.prev,t))||io(n,t)&&Un(n.prev,n,n.next)>0&&Un(t.prev,t,t.next)>0)}function Un(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function io(n,t){return n.x===t.x&&n.y===t.y}function Em(n,t,e,i){let r=Xc(Un(n,t,e)),s=Xc(Un(n,t,i)),a=Xc(Un(e,i,n)),o=Xc(Un(e,i,t));return!!(r!==s&&a!==o||r===0&&Wc(n,e,t)||s===0&&Wc(n,i,t)||a===0&&Wc(e,n,i)||o===0&&Wc(e,t,i))}function Wc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Xc(n){return n>0?1:n<0?-1:0}function Zy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Em(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function dl(n,t){return Un(n.prev,n,n.next)<0?Un(n,t,n.next)>=0&&Un(n,n.prev,t)>=0:Un(n,t,n.prev)<0||Un(n,n.next,t)<0}function qy(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Tm(n,t){let e=td(n.i,n.x,n.y),i=td(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Sp(n,t,e,i){let r=td(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function pl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function td(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jy(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var ed=class{static triangulate(t,e,i=2){return Ly(t,e,i)}},es=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Ep(t),Tp(i,t);let a=t.length;e.forEach(Ep);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Tp(i,e[l]);let o=ed.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Ep(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Tp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var aa=class n extends Sn{constructor(t=new as([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:$y,T,b=!1,I,A,x,S;if(m){T=m.getSpacedPoints(h),b=!0,f=!1;let xt=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,xt),A=new j,x=new j,S=new j}f||(g=0,u=0,p=0,y=0);let F=o.extractPoints(c),z=F.shape,X=F.holes;if(!es.isClockWise(z)){z=z.reverse();for(let xt=0,It=X.length;xt<It;xt++){let Pt=X[xt];es.isClockWise(Pt)&&(X[xt]=Pt.reverse())}}function L(xt){let Pt=10000000000000001e-36,Zt=xt[0];for(let Ut=1;Ut<=xt.length;Ut++){let ge=Ut%xt.length,Qt=xt[ge],xe=Qt.x-Zt.x,ye=Qt.y-Zt.y,te=xe*xe+ye*ye,J=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Zt.x),Math.abs(Zt.y)),Ot=Pt*J*J;if(te<=Ot){xt.splice(ge,1),Ut--;continue}Zt=Qt}}L(z),X.forEach(L);let k=X.length,V=z;for(let xt=0;xt<k;xt++){let It=X[xt];z=z.concat(It)}function Z(xt,It,Pt){return It||Se("ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(It,Pt)}let N=z.length;function O(xt,It,Pt){let Zt,Ut,ge,Qt=xt.x-It.x,xe=xt.y-It.y,ye=Pt.x-xt.x,te=Pt.y-xt.y,J=Qt*Qt+xe*xe,Ot=Qt*te-xe*ye;if(Math.abs(Ot)>Number.EPSILON){let $t=Math.sqrt(J),we=Math.sqrt(ye*ye+te*te),kt=It.x-xe/$t,on=It.y+Qt/$t,se=Pt.x-te/we,_e=Pt.y+ye/we,B=((se-kt)*te-(_e-on)*ye)/(Qt*te-xe*ye);Zt=kt+Qt*B-xt.x,Ut=on+xe*B-xt.y;let R=Zt*Zt+Ut*Ut;if(R<=2)return new Tt(Zt,Ut);ge=Math.sqrt(R/2)}else{let $t=!1;Qt>Number.EPSILON?ye>Number.EPSILON&&($t=!0):Qt<-Number.EPSILON?ye<-Number.EPSILON&&($t=!0):Math.sign(xe)===Math.sign(te)&&($t=!0),$t?(Zt=-xe,Ut=Qt,ge=Math.sqrt(J)):(Zt=Qt,Ut=xe,ge=Math.sqrt(J/2))}return new Tt(Zt/ge,Ut/ge)}let K=[];for(let xt=0,It=V.length,Pt=It-1,Zt=xt+1;xt<It;xt++,Pt++,Zt++)Pt===It&&(Pt=0),Zt===It&&(Zt=0),K[xt]=O(V[xt],V[Pt],V[Zt]);let nt=[],ut,Rt=K.concat();for(let xt=0,It=k;xt<It;xt++){let Pt=X[xt];ut=[];for(let Zt=0,Ut=Pt.length,ge=Ut-1,Qt=Zt+1;Zt<Ut;Zt++,ge++,Qt++)ge===Ut&&(ge=0),Qt===Ut&&(Qt=0),ut[Zt]=O(Pt[Zt],Pt[ge],Pt[Qt]);nt.push(ut),Rt=Rt.concat(ut)}let ee;if(g===0)ee=es.triangulateShape(V,X);else{let xt=[],It=[];for(let Pt=0;Pt<g;Pt++){let Zt=Pt/g,Ut=u*Math.cos(Zt*Math.PI/2),ge=p*Math.sin(Zt*Math.PI/2)+y;for(let Qt=0,xe=V.length;Qt<xe;Qt++){let ye=Z(V[Qt],K[Qt],ge);_t(ye.x,ye.y,-Ut),Zt===0&&xt.push(ye)}for(let Qt=0,xe=k;Qt<xe;Qt++){let ye=X[Qt];ut=nt[Qt];let te=[];for(let J=0,Ot=ye.length;J<Ot;J++){let $t=Z(ye[J],ut[J],ge);_t($t.x,$t.y,-Ut),Zt===0&&te.push($t)}Zt===0&&It.push(te)}}ee=es.triangulateShape(xt,It)}let lt=ee.length,yt=p+y;for(let xt=0;xt<N;xt++){let It=f?Z(z[xt],Rt[xt],yt):z[xt];b?(x.copy(I.normals[0]).multiplyScalar(It.x),A.copy(I.binormals[0]).multiplyScalar(It.y),S.copy(T[0]).add(x).add(A),_t(S.x,S.y,S.z)):_t(It.x,It.y,0)}for(let xt=1;xt<=h;xt++)for(let It=0;It<N;It++){let Pt=f?Z(z[It],Rt[It],yt):z[It];b?(x.copy(I.normals[xt]).multiplyScalar(Pt.x),A.copy(I.binormals[xt]).multiplyScalar(Pt.y),S.copy(T[xt]).add(x).add(A),_t(S.x,S.y,S.z)):_t(Pt.x,Pt.y,d/h*xt)}for(let xt=g-1;xt>=0;xt--){let It=xt/g,Pt=u*Math.cos(It*Math.PI/2),Zt=p*Math.sin(It*Math.PI/2)+y;for(let Ut=0,ge=V.length;Ut<ge;Ut++){let Qt=Z(V[Ut],K[Ut],Zt);_t(Qt.x,Qt.y,d+Pt)}for(let Ut=0,ge=X.length;Ut<ge;Ut++){let Qt=X[Ut];ut=nt[Ut];for(let xe=0,ye=Qt.length;xe<ye;xe++){let te=Z(Qt[xe],ut[xe],Zt);b?_t(te.x,te.y+T[h-1].y,T[h-1].x+Pt):_t(te.x,te.y,d+Pt)}}}St(),wt();function St(){let xt=r.length/3;if(f){let It=0,Pt=N*It;for(let Zt=0;Zt<lt;Zt++){let Ut=ee[Zt];Bt(Ut[2]+Pt,Ut[1]+Pt,Ut[0]+Pt)}It=h+g*2,Pt=N*It;for(let Zt=0;Zt<lt;Zt++){let Ut=ee[Zt];Bt(Ut[0]+Pt,Ut[1]+Pt,Ut[2]+Pt)}}else{for(let It=0;It<lt;It++){let Pt=ee[It];Bt(Pt[2],Pt[1],Pt[0])}for(let It=0;It<lt;It++){let Pt=ee[It];Bt(Pt[0]+N*h,Pt[1]+N*h,Pt[2]+N*h)}}i.addGroup(xt,r.length/3-xt,0)}function wt(){let xt=r.length/3,It=0;vt(V,It),It+=V.length;for(let Pt=0,Zt=X.length;Pt<Zt;Pt++){let Ut=X[Pt];vt(Ut,It),It+=Ut.length}i.addGroup(xt,r.length/3-xt,1)}function vt(xt,It){let Pt=xt.length;for(;--Pt>=0;){let Zt=Pt,Ut=Pt-1;Ut<0&&(Ut=xt.length-1);for(let ge=0,Qt=h+g*2;ge<Qt;ge++){let xe=N*ge,ye=N*(ge+1),te=It+Zt+xe,J=It+Ut+xe,Ot=It+Ut+ye,$t=It+Zt+ye;ue(te,J,Ot,$t)}}}function _t(xt,It,Pt){l.push(xt),l.push(It),l.push(Pt)}function Bt(xt,It,Pt){be(xt),be(It),be(Pt);let Zt=r.length/3,Ut=_.generateTopUV(i,r,Zt-3,Zt-2,Zt-1);Ie(Ut[0]),Ie(Ut[1]),Ie(Ut[2])}function ue(xt,It,Pt,Zt){be(xt),be(It),be(Zt),be(It),be(Pt),be(Zt);let Ut=r.length/3,ge=_.generateSideWallUV(i,r,Ut-6,Ut-3,Ut-2,Ut-1);Ie(ge[0]),Ie(ge[1]),Ie(ge[3]),Ie(ge[1]),Ie(ge[2]),Ie(ge[3])}function be(xt){r.push(l[xt*3+0]),r.push(l[xt*3+1]),r.push(l[xt*3+2])}function Ie(xt){s.push(xt.x),s.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return jy(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new jf[r.type]().fromJSON(r)),new n(i,t.options)}},$y={generateTopUV:function(n,t,e,i,r){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new Tt(s,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[r*3],u=t[r*3+1],p=t[r*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-d),new Tt(f,1-p),new Tt(y,1-m)]:[new Tt(o,1-l),new Tt(h,1-d),new Tt(u,1-p),new Tt(g,1-m)]}};function jy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ml=class n extends al{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},os=class n extends Sn{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Ze(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new j,f=new Tt,u=new j,p=new j,y=new j,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(p)}for(let _=0;_<=e;_++){let T=i+_*h*r,b=Math.sin(T),I=Math.cos(T);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*b,d.y=t[A].y,d.z=t[A].x*I,a.push(d.x,d.y,d.z),f.x=_/e,f.y=A/(t.length-1),o.push(f.x,f.y);let x=l[3*A+0]*b,S=l[3*A+1],F=l[3*A+0]*I;c.push(x,S,F)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let b=T+_*t.length,I=b,A=b+t.length,x=b+t.length+1,S=b+1;s.push(I,A,S),s.push(x,S,A)}this.setIndex(s),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Pn=class n extends Sn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let T=0;T<c;T++){let b=T*d-s;p.push(b,-_,0),y.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,b=_+c*(m+1),I=_+1+c*(m+1),A=_+1+c*m;u.push(T,b,A),u.push(b,I,A)}this.setIndex(u),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ir=class n extends Sn{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/r,u=new j,p=new Tt;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){let m=s+g/i*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let y=0;y<r;y++){let g=y*(i+1);for(let m=0;m<i;m++){let _=m+g,T=_,b=_+i+1,I=_+i+2,A=_+1;o.push(T,b,A),o.push(b,I,A)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var dn=class n extends Sn{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new j,f=new j,u=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let _=[],T=m/i,b=a+T*o,I=t*Math.cos(b),A=Math.sqrt(t*t-I*I),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let F=S/e,z=r+F*s;d.x=-A*Math.cos(z),d.y=I,d.z=A*Math.sin(z),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(F+x,1-T),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let T=h[m][_+1],b=h[m][_],I=h[m+1][_],A=h[m+1][_+1];(m!==0||a>0)&&u.push(T,b,A),(m!==i-1||l<Math.PI)&&u.push(b,I,A)}this.setIndex(u),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class n extends Sn{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=new j,u=new j,p=new j;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=r;m++){let _=m/r*s;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(m/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){let m=(r+1)*y+g-1,_=(r+1)*(y-1)+g-1,T=(r+1)*(y-1)+g,b=(r+1)*y+g;l.push(m,_,b),l.push(_,T,b)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fa(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Ap(r))r.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Ap(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Mi(n){let t={};for(let e=0;e<n.length;e++){let i=fa(n[e]);for(let r in i)t[r]=i[r]}return t}function Ap(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qy(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var Am={clone:fa,merge:Mi},t1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zr=class extends fr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t1,this.fragmentShader=e1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fa(t.uniforms),this.uniformsGroups=Qy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(r.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new In().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new rn().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xh=class extends zr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yn=class extends fr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wi=class extends fr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yh=class extends fr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vh=class extends fr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ha(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_h=class extends Cs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qf:s=t,o=2*e-i;break;case Jf:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qf:a=t,l=2*i-e;break;case Jf:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,T=(-1-u)*g+(1.5+u)*y+.5*p,b=u*g-u*y;for(let I=0;I!==o;++I)s[I]=m*a[h+I]+_*a[c+I]+T*a[l+I]+b*a[d+I];return s}},Mh=class extends Cs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(r-e),d=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*h;return s}},bh=class extends Cs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Sh=class extends Cs{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(r-e),y=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*y+a[l+g]*p;return s}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=u*f+p*2,_=d[m],T=d[m+1],b=t*f+p*2,I=h[b],A=h[b+1],x=i1(i,e,_,I,r);s[p]=wm(x,y,T,A,g)}return s}};function wm(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function n1(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function i1(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=wm(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=n1(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Yi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),Yc(t.settings)&&(i.settings={inTangents:Ha(t.settings.inTangents,Array),outTangents:Ha(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case sh:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break;case Kf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return qc;case this.InterpolantFactoryMethodBezier:return Kf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;Yc(this.settings)&&(wp(this.settings.inTangents,t),wp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;Yc(this.settings)&&(Rp(this.settings.inTangents,t),Rp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&ay(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===qc,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,Yc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function wp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Rp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=sh;var Is=class extends Yi{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Yo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends Yi{constructor(t,e,i,r){super(t,e,i,r)}};Eh.prototype.ValueTypeName="color";var Th=class extends Yi{constructor(t,e,i,r){super(t,e,i,r)}};Th.prototype.ValueTypeName="number";var Ah=class extends Cs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Li.slerpFlat(s,0,a,c-o,a,c,l);return s}},gl=class extends Yi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}};gl.prototype.ValueTypeName="quaternion";gl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Yi{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Yo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Yi{constructor(t,e,i,r){super(t,e,i,r)}};wh.prototype.ValueTypeName="vector";var Rh=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rm=new Rh,Ch=class{constructor(t){this.manager=t!==void 0?t:Rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ch.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ks=class extends ro{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yf=new rn,Cp=new j,Ip=new j,xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new In(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cp),Ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ip),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Yf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yf,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Ka||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kc=new j,Zc=new Li,Pr=new j,yl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=tr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kc,Zc,Pr),Pr.x===1&&Pr.y===1&&Pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,Zc,Pr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Kc,Zc,Pr),Pr.x===1&&Pr.y===1&&Pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,Zc,Pr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new j,Pp=new Tt,kp=new Tt,Gn=class extends yl{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ah*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ah*2*Math.atan(Math.tan(Mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,Pp,kp),e.subVectors(kp,Pp)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mf*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nd=class extends xl{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},vl=class extends ro{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_l=class extends yl{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},id=class extends xl{constructor(){super(new _l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new id}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ga=-90,Va=1,so=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Ga,Va,t,e);r.layers=this.layers,this.add(r);let s=new Gn(Ga,Va,t,e);s.layers=this.layers,this.add(s);let a=new Gn(Ga,Va,t,e);a.layers=this.layers,this.add(a);let o=new Gn(Ga,Va,t,e);o.layers=this.layers,this.add(o);let l=new Gn(Ga,Va,t,e);l.layers=this.layers,this.add(l);let c=new Gn(Ga,Va,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===tr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ih=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Dd="\\[\\]\\.:\\/",r1=new RegExp("["+Dd+"]","g"),Ld="[^"+Dd+"]",s1="[^"+Dd.replace("\\.","")+"]",a1=/((?:WC+[\/:])*)/.source.replace("WC",Ld),o1=/(WCOD+)?/.source.replace("WCOD",s1),l1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),c1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),h1=new RegExp("^"+a1+o1+l1+c1+"$"),u1=["material","materials","bones","map"],rd=class{constructor(t,e,i){let r=i||wn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},wn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(t){let e=h1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);u1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wn.Composite=rd;wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wn.prototype.GetterByBindingType=[wn.prototype._getValue_direct,wn.prototype._getValue_array,wn.prototype._getValue_arrayElement,wn.prototype._getValue_toArray];wn.prototype.SetterByBindingTypeAndVersioning=[[wn.prototype._setValue_direct,wn.prototype._setValue_direct_setNeedsUpdate,wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_array,wn.prototype._setValue_array_setNeedsUpdate,wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_arrayElement,wn.prototype._setValue_arrayElement_setNeedsUpdate,wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_fromArray,wn.prototype._setValue_fromArray_setNeedsUpdate,wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VS=new Float32Array(1);var Dp=new rn,Ml=class{constructor(t,e,i=0,r=1/0){this.ray=new Qa(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dp),this}intersectObject(t,e=!0,i=[]){return sd(t,this,i,e),i.sort(Lp),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)sd(t[r],this,i,e);return i.sort(Lp),i}};function Lp(n,t){return n.distance-t.distance}function sd(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)sd(s[a],t,e,!0)}}var Od=class Od{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};Od.prototype.isMatrix2=!0;var ad=Od;function Nd(n,t,e,i){let r=f1(i);switch(e){case Ed:return n*t;case Bh:return n*t/r.components*r.byteLength;case Oh:return n*t/r.components*r.byteLength;case Ns:return n*t*2/r.components*r.byteLength;case Hh:return n*t*2/r.components*r.byteLength;case Td:return n*t*3/r.components*r.byteLength;case mr:return n*t*4/r.components*r.byteLength;case Gh:return n*t*4/r.components*r.byteLength;case El:case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Al:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wh:case Yh:return Math.max(n,16)*Math.max(t,8)/4;case Vh:case Xh:return Math.max(n,8)*Math.max(t,8)/2;case Kh:case Zh:case Jh:case $h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qh:case Rl:case jh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case du:case pu:case mu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gu:case xu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cl:case yu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f1(n){switch(n){case zi:case _d:return{byteLength:1,components:1};case co:case Md:case pr:return{byteLength:2,components:1};case Uh:case Fh:return{byteLength:2,components:4};case dr:case zh:case rr:return{byteLength:4,components:1};case bd:case Sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jm(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function y1(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],y=d[u];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let y=d[u];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var v1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_1=`#ifdef USE_ALPHAHASH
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
#endif`,M1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,A1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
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
#endif`,R1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k1=`#ifdef USE_IRIDESCENCE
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
#endif`,D1=`#ifdef USE_BUMPMAP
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G1=`#define PI 3.141592653589793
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
} // validated`,V1=`vec3 transformedNormal = objectNormal;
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
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mv=`PhysicalMaterial material;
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
#endif`,gv=`uniform sampler2D dfgLUT;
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
}`,xv=`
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_v=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i_=`float getShadowMask() {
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
}`,r_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform float backgroundBlurriness;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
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
}`,T_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,D_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,z_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,W_=`#define TOON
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
}`,X_=`#define TOON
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
}`,Y_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,q_=`uniform vec3 color;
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
}`,J_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:v1,alphahash_pars_fragment:_1,alphamap_fragment:M1,alphamap_pars_fragment:b1,alphatest_fragment:S1,alphatest_pars_fragment:E1,aomap_fragment:T1,aomap_pars_fragment:A1,batching_pars_vertex:w1,batching_vertex:R1,begin_vertex:C1,beginnormal_vertex:I1,bsdfs:P1,iridescence_fragment:k1,bumpmap_pars_fragment:D1,clipping_planes_fragment:L1,clipping_planes_pars_fragment:N1,clipping_planes_pars_vertex:z1,clipping_planes_vertex:U1,color_fragment:F1,color_pars_fragment:B1,color_pars_vertex:O1,color_vertex:H1,common:G1,defaultnormal_vertex:V1,displacementmap_pars_vertex:W1,displacementmap_vertex:X1,emissivemap_fragment:Y1,emissivemap_pars_fragment:K1,colorspace_fragment:Z1,colorspace_pars_fragment:q1,envmap_fragment:J1,envmap_common_pars_fragment:$1,envmap_pars_fragment:j1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:hv,envmap_vertex:tv,fog_vertex:ev,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:rv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:av,lights_lambert_fragment:ov,lights_lambert_pars_fragment:lv,lights_pars_begin:cv,lights_toon_fragment:uv,lights_toon_pars_fragment:fv,lights_phong_fragment:dv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:xv,lights_fragment_maps:yv,lights_fragment_end:vv,lightprobes_pars_fragment:_v,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:Ev,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:wv,map_particle_pars_fragment:Rv,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Iv,morphinstance_vertex:Pv,morphcolor_vertex:kv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Nv,normal_fragment_begin:zv,normal_fragment_maps:Uv,normal_pars_fragment:Fv,normal_pars_vertex:Bv,normal_vertex:Ov,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Vv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:Xv,opaque_fragment:Yv,packing:Kv,premultiplied_alpha_fragment:Zv,project_vertex:qv,dithering_fragment:Jv,dithering_pars_fragment:$v,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:e_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:r_,skinning_pars_vertex:s_,skinning_vertex:a_,skinnormal_vertex:o_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:h_,tonemapping_pars_fragment:u_,transmission_fragment:f_,transmission_pars_fragment:d_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:x_,background_vert:y_,background_frag:v_,backgroundCube_vert:__,backgroundCube_frag:M_,cube_vert:b_,cube_frag:S_,depth_vert:E_,depth_frag:T_,distance_vert:A_,distance_frag:w_,equirect_vert:R_,equirect_frag:C_,linedashed_vert:I_,linedashed_frag:P_,meshbasic_vert:k_,meshbasic_frag:D_,meshlambert_vert:L_,meshlambert_frag:N_,meshmatcap_vert:z_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:B_,meshphong_vert:O_,meshphong_frag:H_,meshphysical_vert:G_,meshphysical_frag:V_,meshtoon_vert:W_,meshtoon_frag:X_,points_vert:Y_,points_frag:K_,shadow_vert:Z_,shadow_frag:q_,sprite_vert:J_,sprite_frag:$_},Jt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Br={basic:{uniforms:Mi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Mi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Mi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Mi([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Mi([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Mi([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Mi([Jt.points,Jt.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Mi([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Mi([Jt.common,Jt.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Mi([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Mi([Jt.sprite,Jt.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Mi([Jt.common,Jt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Mi([Jt.lights,Jt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Br.physical={uniforms:Mi([Br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var _u={r:0,b:0,g:0},j_=new rn,$m=new ke;$m.set(-1,0,0,0,1,0,0,0,1);function Q_(n,t,e,i,r,s){let a=new ne(0),o=r===!0?0:1,l,c,h=null,d=0,f=null;function u(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let b=_.backgroundBlurriness>0;T=t.get(T,b)}return T}function p(_){let T=!1,b=u(_);b===null?g(a,o):b&&b.isColor&&(g(b,1),T=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,T){let b=u(T);b&&b.isCubeTexture?(c===void 0&&(c=new ie(new jn(1,1,1),new zr({name:"BackgroundCubeMaterial",uniforms:fa(Br.backgroundCube.uniforms),vertexShader:Br.backgroundCube.vertexShader,fragmentShader:Br.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j_.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($m),c.material.toneMapped=je.getTransfer(b.colorSpace)!==mn,(h!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ie(new Pn(2,2),new zr({name:"BackgroundMaterial",uniforms:fa(Br.background.uniforms),vertexShader:Br.background.vertexShader,fragmentShader:Br.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=je.getTransfer(b.colorSpace)!==mn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,T){_.getRGB(_u,kd(n)),e.buffers.color.setClear(_u.r,_u.g,_u.b,T,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,T=1){a.set(_),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:y,dispose:m}}function tM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(X,D,L,k,V){let Z=!1,N=d(X,k,L,D);s!==N&&(s=N,c(s.object)),Z=u(X,k,L,V),Z&&p(X,k,L,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(X,D,L,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(X){return n.bindVertexArray(X)}function h(X){return n.deleteVertexArray(X)}function d(X,D,L,k){let V=k.wireframe===!0,Z=i[D.id];Z===void 0&&(Z={},i[D.id]=Z);let N=X.isInstancedMesh===!0?X.id:0,O=Z[N];O===void 0&&(O={},Z[N]=O);let K=O[L.id];K===void 0&&(K={},O[L.id]=K);let nt=K[V];return nt===void 0&&(nt=f(l()),K[V]=nt),nt}function f(X){let D=[],L=[],k=[];for(let V=0;V<e;V++)D[V]=0,L[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:k,object:X,attributes:{},index:null}}function u(X,D,L,k){let V=s.attributes,Z=D.attributes,N=0,O=L.getAttributes();for(let K in O)if(O[K].location>=0){let ut=V[K],Rt=Z[K];if(Rt===void 0&&(K==="instanceMatrix"&&X.instanceMatrix&&(Rt=X.instanceMatrix),K==="instanceColor"&&X.instanceColor&&(Rt=X.instanceColor)),ut===void 0||ut.attribute!==Rt||Rt&&ut.data!==Rt.data)return!0;N++}return s.attributesNum!==N||s.index!==k}function p(X,D,L,k){let V={},Z=D.attributes,N=0,O=L.getAttributes();for(let K in O)if(O[K].location>=0){let ut=Z[K];ut===void 0&&(K==="instanceMatrix"&&X.instanceMatrix&&(ut=X.instanceMatrix),K==="instanceColor"&&X.instanceColor&&(ut=X.instanceColor));let Rt={};Rt.attribute=ut,ut&&ut.data&&(Rt.data=ut.data),V[K]=Rt,N++}s.attributes=V,s.attributesNum=N,s.index=k}function y(){let X=s.newAttributes;for(let D=0,L=X.length;D<L;D++)X[D]=0}function g(X){m(X,0)}function m(X,D){let L=s.newAttributes,k=s.enabledAttributes,V=s.attributeDivisors;L[X]=1,k[X]===0&&(n.enableVertexAttribArray(X),k[X]=1),V[X]!==D&&(n.vertexAttribDivisor(X,D),V[X]=D)}function _(){let X=s.newAttributes,D=s.enabledAttributes;for(let L=0,k=D.length;L<k;L++)D[L]!==X[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function T(X,D,L,k,V,Z,N){N===!0?n.vertexAttribIPointer(X,D,L,V,Z):n.vertexAttribPointer(X,D,L,k,V,Z)}function b(X,D,L,k){y();let V=k.attributes,Z=L.getAttributes(),N=D.defaultAttributeValues;for(let O in Z){let K=Z[O];if(K.location>=0){let nt=V[O];if(nt===void 0&&(O==="instanceMatrix"&&X.instanceMatrix&&(nt=X.instanceMatrix),O==="instanceColor"&&X.instanceColor&&(nt=X.instanceColor)),nt!==void 0){let ut=nt.normalized,Rt=nt.itemSize,ee=t.get(nt);if(ee===void 0)continue;let lt=ee.buffer,yt=ee.type,St=ee.bytesPerElement,wt=yt===n.INT||yt===n.UNSIGNED_INT||nt.gpuType===zh;if(nt.isInterleavedBufferAttribute){let vt=nt.data,_t=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Bt=nt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let ue=0;ue<K.locationSize;ue++)m(K.location+ue,vt.meshPerAttribute);X.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ue=0;ue<K.locationSize;ue++)g(K.location+ue);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let ue=0;ue<K.locationSize;ue++)T(K.location+ue,Rt/K.locationSize,yt,ut,_t*St,(Bt+Rt/K.locationSize*ue)*St,wt)}else{if(nt.isInstancedBufferAttribute){for(let vt=0;vt<K.locationSize;vt++)m(K.location+vt,nt.meshPerAttribute);X.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let vt=0;vt<K.locationSize;vt++)g(K.location+vt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let vt=0;vt<K.locationSize;vt++)T(K.location+vt,Rt/K.locationSize,yt,ut,Rt*St,Rt/K.locationSize*vt*St,wt)}}else if(N!==void 0){let ut=N[O];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(K.location,ut);break;case 3:n.vertexAttrib3fv(K.location,ut);break;case 4:n.vertexAttrib4fv(K.location,ut);break;default:n.vertexAttrib1fv(K.location,ut)}}}}_()}function I(){F();for(let X in i){let D=i[X];for(let L in D){let k=D[L];for(let V in k){let Z=k[V];for(let N in Z)h(Z[N].object),delete Z[N];delete k[V]}}delete i[X]}}function A(X){if(i[X.id]===void 0)return;let D=i[X.id];for(let L in D){let k=D[L];for(let V in k){let Z=k[V];for(let N in Z)h(Z[N].object),delete Z[N];delete k[V]}}delete i[X.id]}function x(X){for(let D in i){let L=i[D];for(let k in L){let V=L[k];if(V[X.id]===void 0)continue;let Z=V[X.id];for(let N in Z)h(Z[N].object),delete Z[N];delete V[X.id]}}}function S(X){for(let D in i){let L=i[D],k=X.isInstancedMesh===!0?X.id:0,V=L[k];if(V!==void 0){for(let Z in V){let N=V[Z];for(let O in N)h(N[O].object),delete N[O];delete V[Z]}delete L[k],Object.keys(L).length===0&&delete i[D]}}}function F(){z(),a=!0,s!==r&&(s=r,c(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:z,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function eM(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function nM(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==mr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==zi&&x!==rr&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:I,samples:A}}function iM(n){let t=this,e=null,i=0,r=!1,s=!1,a=new ur,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||r;return r=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let _=s?0:i,T=_*4,b=m.clippingState||null;l.value=b,b=h(p,f,T,u);for(let I=0;I!==T;++I)b[I]=e[I];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=u+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,b=u;T!==y;++T,b+=4)a.copy(d[T]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Dl=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new il(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jn(5,5,5),s=new zr({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:la});s.uniforms.tEquirect.value=e;let a=new ie(r,s),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=Si),new so(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},Cm=256,rM=3,sM=20,jm=256,Qm=16,aM=3,oM=new j,lM=new ne,uo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new so(1,10,null),this._boxMesh=new ie(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=oM}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(lM));let g=new so(i,r,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=km(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cm,xm(t))}_fromTexture(t,e){t.mapping===ha||t.mapping===lo?this._setSize(t.image.length===0?Cm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Im(t,!1,!1),i=Math.log2(t)-rM;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Im(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ha||t.mapping===lo?(this._cubemapMaterial===null&&(this._cubemapMaterial=km()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cM(),this._integrationMaterial=hM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Qm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-aM)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=uM());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function Im(n,t,e){return new Dl(n,{minFilter:ls,generateMipmaps:t,type:pr,colorSpace:Ko,depthBuffer:e})}function Ll(n,t,e){return new zr({name:n,uniforms:t,vertexShader:Ve.cube_vert,fragmentShader:e,side:Qn,blending:la,depthTest:!1,depthWrite:!1})}function cM(){return Ll("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jm}u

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
	`)}function hM(){return Ll("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qm}},`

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
	`)}function uM(){return Ll("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sM}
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
	`)}function Pm(){return Ll("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function km(){return Ll("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fM(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,u=!1){return f==null?null:u?a(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===Dh||u===Lh)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Dl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===Dh||u===Lh,y=u===ha||u===lo;if(p||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new uo(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new uo(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===Dh?f.mapping=ha:u===Lh&&(f.mapping=lo),f}function l(f){let u=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function dM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Vo("WebGLRenderer: "+i+" extension not supported."),r}}}function pM(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let y=s.get(p);y&&(t.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,T=g.count>=65535?Qo:jo,b=new T(Math.ceil(_/3)*6,1),I=b.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,F=0;S<_;S+=3){let z=x[S+0],X=x[S+1],D=x[S+2];I[F++]=z,I[F++]=X,I[F++]=X,I[F++]=D,I[F++]=D,I[F++]=z}}else{m=g.version;for(let x=0,S=0;x<_;x+=3){let F=x+0,z=x+1,X=x+2;I[S++]=F,I[S++]=z,I[S++]=z,I[S++]=X,I[S++]=X,I[S++]=F}}b.version=m;let A=s.get(p);A&&t.remove(A),s.set(p,b)}function f(p){let y=s.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function mM(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,s,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let y=0;for(let g=0;g<u;g++)y+=f[g];e.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:Se("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function xM(n,t,e){let i=new WeakMap,r=new In;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;u===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let b=o.attributes.position.count*T,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*I*4*d),x=new $o(A,b,I,d);x.type=rr,x.needsUpdate=!0;let S=T*4;for(let z=0;z<d;z++){let X=g[z],D=m[z],L=_[z],k=b*I*4*z;for(let V=0;V<X.count;V++){let Z=V*S;u===!0&&(r.fromBufferAttribute(X,V),A[k+Z+0]=r.x,A[k+Z+1]=r.y,A[k+Z+2]=r.z,A[k+Z+3]=0),p===!0&&(r.fromBufferAttribute(D,V),A[k+Z+4]=r.x,A[k+Z+5]=r.y,A[k+Z+6]=r.z,A[k+Z+7]=0),y===!0&&(r.fromBufferAttribute(L,V),A[k+Z+8]=r.x,A[k+Z+9]=r.y,A[k+Z+10]=r.z,A[k+Z+11]=L.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new Tt(b,I)},i.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function yM(n,t,e,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var vM={[dd]:"LINEAR_TONE_MAPPING",[pd]:"REINHARD_TONE_MAPPING",[md]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[xd]:"AGX_TONE_MAPPING",[yd]:"NEUTRAL_TONE_MAPPING",[gd]:"CUSTOM_TONE_MAPPING"};function _M(n,t,e,i,r,s){let a=new Ti(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Sn;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let d=new xh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ie(h,d),u=new _l(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,T=[],b=!1;this.setSize=function(I,A){a.setSize(I,A),o!==null&&o.setSize(I,A),l!==null&&l.setSize(I,A);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(I,A)}},this.setEffects=function(I){T=I,b=T.length>0&&T[0].isRenderPass===!0;let A=a.width,x=a.height;T.length>0&&o===null&&(o=new Ti(A,x,{type:pr,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(A,x,{type:pr,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&T.some(F=>F.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ss(A,x),s===!0&&(c.format=cs,c.type=ua)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let F=0;F<T.length;F++){let z=T[F];z.setSize&&z.setSize(A,x),S&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(I,A){if(g||I.toneMapping===Ur&&T.length===0)return!1;if(_=A,A!==null){let x=A.width,S=A.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return b===!1&&I.setRenderTarget(a),m=I.toneMapping,I.toneMapping=Ur,!0},this.hasRenderPass=function(){return b},this.end=function(I,A){I.toneMapping=m,g=!0;let x=a,S=o;for(let F=0;F<T.length;F++){let z=T[F];z.enabled!==!1&&(z.render(I,S,x,A),z.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(p!==I.outputColorSpace||y!==I.toneMapping){p=I.outputColorSpace,y=I.toneMapping,d.defines={},je.getTransfer(p)===mn&&(d.defines.SRGB_TRANSFER="");let F=vM[y];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,I.setRenderTarget(_),I.render(f,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var tg=new Ei,eg=new ss(1,1),ng=new rl(1),ig=new $o,rg=new ch,sg=new il,Dm=[],Lm=[],Nm=new Float32Array(16),zm=new Float32Array(9),Um=new Float32Array(4);function fo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Dm[r];if(s===void 0&&(s=new Float32Array(r),Dm[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function ti(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ei(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Su(n,t){let e=Lm[t];e===void 0&&(e=new Int32Array(t),Lm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function MM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function bM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2fv(this.addr,t),ei(e,t)}}function SM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;n.uniform3fv(this.addr,t),ei(e,t)}}function EM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4fv(this.addr,t),ei(e,t)}}function TM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Um.set(i),n.uniformMatrix2fv(this.addr,!1,Um),ei(e,i)}}function AM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;zm.set(i),n.uniformMatrix3fv(this.addr,!1,zm),ei(e,i)}}function wM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Nm.set(i),n.uniformMatrix4fv(this.addr,!1,Nm),ei(e,i)}}function RM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2iv(this.addr,t),ei(e,t)}}function IM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;n.uniform3iv(this.addr,t),ei(e,t)}}function PM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4iv(this.addr,t),ei(e,t)}}function kM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function DM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2uiv(this.addr,t),ei(e,t)}}function LM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;n.uniform3uiv(this.addr,t),ei(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4uiv(this.addr,t),ei(e,t)}}function Eu(n){return n.version===0&&(n.compareFunction=Rd,n.needsUpdate=!0),n}function zM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Eu(eg):s=tg,e.setTexture2D(t||s,r)}function UM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||rg,r)}function FM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Eu(ng):s=sg,e.setTextureCube(t||s,r)}function BM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||ig,r)}function OM(n){switch(n){case 5126:return MM;case 35664:return bM;case 35665:return SM;case 35666:return EM;case 35674:return TM;case 35675:return AM;case 35676:return wM;case 5124:case 35670:return RM;case 35667:case 35671:return CM;case 35668:case 35672:return IM;case 35669:case 35673:return PM;case 5125:return kM;case 36294:return DM;case 36295:return LM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return BM}}function HM(n,t){n.uniform1fv(this.addr,t)}function GM(n,t){let e=fo(t,this.size,2);n.uniform2fv(this.addr,e)}function VM(n,t){let e=fo(t,this.size,3);n.uniform3fv(this.addr,e)}function WM(n,t){let e=fo(t,this.size,4);n.uniform4fv(this.addr,e)}function XM(n,t){let e=fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function YM(n,t){let e=fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function KM(n,t){let e=fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ZM(n,t){n.uniform1iv(this.addr,t)}function qM(n,t){n.uniform2iv(this.addr,t)}function JM(n,t){n.uniform3iv(this.addr,t)}function $M(n,t){n.uniform4iv(this.addr,t)}function jM(n,t){n.uniform1uiv(this.addr,t)}function QM(n,t){n.uniform2uiv(this.addr,t)}function t2(n,t){n.uniform3uiv(this.addr,t)}function e2(n,t){n.uniform4uiv(this.addr,t)}function n2(n,t,e){let i=this.cache,r=t.length,s=Su(e,r);ti(i,s)||(n.uniform1iv(this.addr,s),ei(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Eu(eg):a=tg;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function i2(n,t,e){let i=this.cache,r=t.length,s=Su(e,r);ti(i,s)||(n.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||rg,s[a])}function r2(n,t,e){let i=this.cache,r=t.length,s=Su(e,r);ti(i,s)||(n.uniform1iv(this.addr,s),ei(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Eu(ng):a=sg;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function s2(n,t,e){let i=this.cache,r=t.length,s=Su(e,r);ti(i,s)||(n.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||ig,s[a])}function a2(n){switch(n){case 5126:return HM;case 35664:return GM;case 35665:return VM;case 35666:return WM;case 35674:return XM;case 35675:return YM;case 35676:return KM;case 5124:case 35670:return ZM;case 35667:case 35671:return qM;case 35668:case 35672:return JM;case 35669:case 35673:return $M;case 5125:return jM;case 36294:return QM;case 36295:return t2;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return r2;case 36289:case 36303:case 36311:case 36292:return s2}}var Vd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=OM(e.type)}},Wd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a2(e.type)}},Xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},Hd=/(\w+)(\])?(\[|\.)?/g;function Fm(n,t){n.seq.push(t),n.map[t.id]=t}function o2(n,t,e){let i=n.name,r=i.length;for(Hd.lastIndex=0;;){let s=Hd.exec(i),a=Hd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Fm(e,c===void 0?new Vd(o,n,t):new Wd(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Xd(o),Fm(e,d)),e=d}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);o2(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Bm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var l2=37297,c2=0;function h2(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Om=new ke;function u2(n){je._getMatrix(Om,je.workingColorSpace,n);let t=`mat3( ${Om.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(n)){case Zo:return[t,"LinearTransferOETF"];case mn:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+h2(n.getShaderSource(t),o)}else return s}function f2(n,t){let e=u2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d2={[dd]:"Linear",[pd]:"Reinhard",[md]:"Cineon",[bl]:"ACESFilmic",[xd]:"AgX",[yd]:"Neutral",[gd]:"Custom"};function p2(n,t){let e=d2[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mu=new j;function m2(){je.getLuminanceCoefficients(Mu);let n=Mu.x.toFixed(4),t=Mu.y.toFixed(4),e=Mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kl).join(`
`)}function x2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function y2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function kl(n){return n!==""}function Gm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(n){return n.replace(v2,_2)}function _2(n,t){let e=Ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yd(e)}var M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wm(n){return n.replace(M2,b2)}function b2(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var S2={[oa]:"SHADOWMAP_TYPE_PCF",[ao]:"SHADOWMAP_TYPE_VSM"};function E2(n){return S2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T2={[lo]:"ENVMAP_MODE_REFRACTION"};function A2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":T2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w2={[kh]:"ENVMAP_BLENDING_MULTIPLY",[nm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function R2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":w2[n.combine]||"ENVMAP_BLENDING_NONE"}function C2(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=E2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A2(e),d=R2(e),f=g2(e),u=x2(s),p=r.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(kl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(kl).join(`
`),g.length>0&&(g+=`
`)):(y=[Xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kl).join(`
`),g=[Xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ur?"#define TONE_MAPPING":"",e.toneMapping!==Ur?Ve.tonemapping_pars_fragment:"",e.toneMapping!==Ur?p2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,f2("linearToOutputTexel",e.outputColorSpace),m2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kl).join(`
`)),a=Yd(a),a=Gm(a,e),a=Vm(a,e),o=Yd(o),o=Gm(o,e),o=Vm(o,e),a=Wm(a),o=Wm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,T=m+g+o,b=Bm(r,r.VERTEX_SHADER,_),I=Bm(r,r.FRAGMENT_SHADER,T);r.attachShader(p,b),r.attachShader(p,I),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function A(z){if(n.debug.checkShaderErrors){let X=r.getProgramInfoLog(p)||"",D=r.getShaderInfoLog(b)||"",L=r.getShaderInfoLog(I)||"",k=X.trim(),V=D.trim(),Z=L.trim(),N=!0,O=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,b,I);else{let K=Hm(r,b,"vertex"),nt=Hm(r,I,"fragment");Se("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+k+`
`+K+`
`+nt)}else k!==""?Ee("WebGLProgram: Program Info Log:",k):(V===""||Z==="")&&(O=!1);O&&(z.diagnostics={runnable:N,programLog:k,vertexShader:{log:V,prefix:y},fragmentShader:{log:Z,prefix:g}})}r.deleteShader(b),r.deleteShader(I),x=new ho(r,p),S=y2(r,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(p,l2)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=I,this}var I2=0,Kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Zd(t),e.set(t,i)),i}},Zd=class{constructor(t){this.id=I2++,this.code=t,this.usedTimes=0}};function P2(n){return n===Ns||n===Rl||n===Cl}function k2(n,t,e,i,r,s){let a=new Ja,o=new Kd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,F,z,X,D){let L=z.fog,k=X.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||V,Z),O=f[x.type],K=i.precision;x.precision!==null&&(K=i.getMaxPrecision(x.precision),K!==x.precision&&Ee("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ut=nt!==void 0?nt.length:0,Rt=0;k.morphAttributes.position!==void 0&&(Rt=1),k.morphAttributes.normal!==void 0&&(Rt=2),k.morphAttributes.color!==void 0&&(Rt=3);let ee,lt,yt,St;if(O){let Vt=Br[O];ee=Vt.vertexShader,lt=Vt.fragmentShader}else{ee=x.vertexShader,lt=x.fragmentShader;let Vt=o.getVertexShaderStage(x),Fe=o.getFragmentShaderStage(x);o.update(x,Vt,Fe),yt=Vt.id,St=Fe.id}let wt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),_t=X.isInstancedMesh===!0,Bt=X.isBatchedMesh===!0,ue=!!x.map,be=!!x.matcap,Ie=!!N,xt=Ie&&N.isPMREMTexture===!0,It=!!x.aoMap,Pt=!!x.lightMap,Zt=!!x.bumpMap&&x.wireframe===!1,Ut=!!x.normalMap,ge=!!x.displacementMap,Qt=!!x.emissiveMap,xe=!!x.metalnessMap,ye=!!x.roughnessMap,te=x.anisotropy>0,J=x.clearcoat>0,Ot=x.diffuseRoughness>0,$t=x.dispersion>0,we=x.retroreflectivity>0,kt=x.iridescence>0,on=x.sheen>0,se=x.transmission>0,_e=te&&!!x.anisotropyMap,B=J&&!!x.clearcoatMap,R=J&&!!x.clearcoatNormalMap,st=J&&!!x.clearcoatRoughnessMap,W=Ot&&!!x.diffuseRoughnessMap,tt=kt&&!!x.iridescenceMap,At=kt&&!!x.iridescenceThicknessMap,Dt=on&&!!x.sheenColorMap,dt=on&&!!x.sheenRoughnessMap,mt=!!x.specularMap,Lt=!!x.specularColorMap,q=!!x.specularIntensityMap,gt=se&&!!x.transmissionMap,pt=se&&!!x.thicknessMap,Ht=!!x.gradientMap,Nt=!!x.alphaMap,Ft=x.alphaTest>0,fe=!!x.alphaHash,Ue=!!x.extensions,Ct=Ur;x.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let de=xt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ne={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:ee,fragmentShader:lt,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Bt,batchingColor:Bt&&X._colorsTexture!==null,instancing:_t,instancingColor:_t&&X.instanceColor!==null,instancingMorph:_t&&X.morphTexture!==null,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:be,envMap:Ie,envMapMode:Ie&&N.mapping,envMapPMREM:xt,envMapMaxLod:xt?de.length-1:null,envMapSize:xt?de[0].width:null,aoMap:It,lightMap:Pt,bumpMap:Zt,normalMap:Ut,displacementMap:ge,emissiveMap:Qt,normalMapObjectSpace:Ut&&x.normalMapType===am,normalMapTangentSpace:Ut&&x.normalMapType===Il,packedNormalMap:Ut&&x.normalMapType===Il&&P2(x.normalMap.format),metalnessMap:xe,roughnessMap:ye,anisotropy:te,anisotropyMap:_e,clearcoat:J,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:st,diffuseRoughness:Ot,diffuseRoughnessMap:W,dispersion:$t,retroreflection:we,iridescence:kt,iridescenceMap:tt,iridescenceThicknessMap:At,sheen:on,sheenColorMap:Dt,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:Lt,specularIntensityMap:q,transmission:se,transmissionMap:gt,thicknessMap:pt,gradientMap:Ht,opaque:x.transparent===!1&&x.blending===oo&&x.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Ft,alphaHash:fe,combine:x.combine,mapUv:ue&&u(x.map.channel),aoMapUv:It&&u(x.aoMap.channel),lightMapUv:Pt&&u(x.lightMap.channel),bumpMapUv:Zt&&u(x.bumpMap.channel),normalMapUv:Ut&&u(x.normalMap.channel),displacementMapUv:ge&&u(x.displacementMap.channel),emissiveMapUv:Qt&&u(x.emissiveMap.channel),metalnessMapUv:xe&&u(x.metalnessMap.channel),roughnessMapUv:ye&&u(x.roughnessMap.channel),anisotropyMapUv:_e&&u(x.anisotropyMap.channel),clearcoatMapUv:B&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:At&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(x.sheenRoughnessMap.channel),specularMapUv:mt&&u(x.specularMap.channel),specularColorMapUv:Lt&&u(x.specularColorMap.channel),specularIntensityMapUv:q&&u(x.specularIntensityMap.channel),transmissionMapUv:gt&&u(x.transmissionMap.channel),thicknessMapUv:pt&&u(x.thicknessMap.channel),alphaMapUv:Nt&&u(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ut||te),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!k.attributes.uv&&(ue||Nt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===mn,decodeVideoTextureEmissive:Qt&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===mn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fi,flipSided:x.side===Qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ue&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&x.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)S.push(F),S.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=f[x.type],F;if(S){let z=Br[S];F=Am.clone(z.uniforms)}else F=x.uniforms;return F}function T(x,S){let F=h.get(S);return F!==void 0?++F.usedTimes:(F=new C2(n,S,x,r),c.push(F),h.set(S,F)),F}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:A}}function D2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function L2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ym(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Km(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,y,g,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,u,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let T=o(f,u,p,y,g,m);p.transmission>0?i.push(T):p.transparent===!0?r.push(T):e.push(T)}function c(f,u,p,y,g,m){let _=o(f,u,p,y,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||L2),i.length>1&&i.sort(u||Ym),r.length>1&&r.sort(u||Ym)}function d(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function N2(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new Km,n.set(i,[a])):r>=s.length?(a=new Km,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function z2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new ne};break;case"SpotLight":e={position:new j,direction:new j,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function U2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var F2=0;function B2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function O2(n){let t=new z2,e=U2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let r=new j,s=new rn,a=new rn;function o(c){let h=0,d=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let u=0,p=0,y=0,g=0,m=0,_=0,T=0,b=0,I=0,A=0,x=0,S=0,F=0,z=0;c.sort(B2);for(let D=0,L=c.length;D<L;D++){let k=c[D],V=k.color,Z=k.intensity,N=k.distance,O=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ns?O=k.shadow.map.texture:O=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=V.r*Z,d+=V.g*Z,f+=V.b*Z;else if(k.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(k.sh.coefficients[K],Z);z++}else if(k.isSunLight){let K=t.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let nt=k.shadow,ut=e.get(k);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[p]=ut,i.sunShadowMap[p]=O;let Rt=nt.getViewportCount();for(let ee=0;ee<Rt;ee++)i.sunShadowMatrix[y+ee]=nt.getMatrix(ee),i.sunShadowCascade[y+ee]=nt._cascadeData[ee];y+=Rt,p++}i.sun[u]=K,u++}else if(k.isDirectionalLight){let K=t.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let nt=k.shadow,ut=e.get(k);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,i.directionalShadow[g]=ut,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=k.shadow.matrix,I++}i.directional[g]=K,g++}else if(k.isSpotLight){let K=t.get(k);K.position.setFromMatrixPosition(k.matrixWorld),K.color.copy(V).multiplyScalar(Z),K.distance=N,K.coneCos=Math.cos(k.angle),K.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),K.decay=k.decay,i.spot[_]=K;let nt=k.shadow;if(k.map&&(i.spotLightMap[S]=k.map,S++,nt.updateMatrices(k),k.castShadow&&F++),i.spotLightMatrix[_]=nt.matrix,k.castShadow){let ut=e.get(k);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,i.spotShadow[_]=ut,i.spotShadowMap[_]=O,x++}_++}else if(k.isRectAreaLight){let K=t.get(k);K.color.copy(V).multiplyScalar(Z),K.halfWidth.set(k.width*.5,0,0),K.halfHeight.set(0,k.height*.5,0),i.rectArea[T]=K,T++}else if(k.isPointLight){let K=t.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),K.distance=k.distance,K.decay=k.decay,k.castShadow){let nt=k.shadow,ut=e.get(k);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,ut.shadowCameraNear=nt.camera.near,ut.shadowCameraFar=nt.camera.far,i.pointShadow[m]=ut,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=k.shadow.matrix,A++}i.point[m]=K,m++}else if(k.isHemisphereLight){let K=t.get(k);K.skyColor.copy(k.color).multiplyScalar(Z),K.groundColor.copy(k.groundColor).multiplyScalar(Z),i.hemi[b]=K,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Jt.LTC_FLOAT_1,i.rectAreaLTC2=Jt.LTC_FLOAT_2):(i.rectAreaLTC1=Jt.LTC_HALF_1,i.rectAreaLTC2=Jt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let X=i.hash;(X.sunLength!==u||X.directionalLength!==g||X.pointLength!==m||X.spotLength!==_||X.rectAreaLength!==T||X.hemiLength!==b||X.numSunShadows!==p||X.numDirectionalShadows!==I||X.numPointShadows!==A||X.numSpotShadows!==x||X.numSpotMaps!==S||X.numLightProbes!==z)&&(i.sun.length=u,i.directional.length=g,i.spot.length=_,i.rectArea.length=T,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-F,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=z,X.sunLength=u,X.directionalLength=g,X.pointLength=m,X.spotLength=_,X.rectAreaLength=T,X.hemiLength=b,X.numSunShadows=p,X.numDirectionalShadows=I,X.numPointShadows=A,X.numSpotShadows=x,X.numSpotMaps=S,X.numLightProbes=z,i.version=F2++)}function l(c,h){let d=0,f=0,u=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let b=c[_];if(b.isSunLight){let I=i.sun[d];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),f++}else if(b.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let I=i.rectArea[y];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let I=i.point[u];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Zm(n){let t=new O2(n),e=[],i=[],r=[];function s(d){h.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H2(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Zm(n),t.set(r,[o])):s>=a.length?(o=new Zm(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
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
}`,W2=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],X2=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],qm=new rn,Pl=new j,Gd=new j;function Y2(n,t,e){let i=new ws,r=new Tt,s=new Tt,a=new In,o=new yh,l=new vh,c={},h=e.maxTextureSize,d={[Ls]:Qn,[Qn]:Ls,[fi]:fi},f=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:G2,fragmentShader:V2}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Sn;p.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ie(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let m=this.type;this.render=function(A,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Up&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let F=n.getRenderTarget(),z=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),D=n.state;D.setBlending(la),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=A.length;k<V;k++){let Z=A[k],N=Z.shadow;if(N===void 0){Ee("WebGLShadowMap:",Z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let O=N.getFrameExtents();r.multiply(O),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/O.x),r.x=s.x*O.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/O.y),r.y=s.y*O.y,N.mapSize.y=s.y));let K=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=K,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ao){if(Z.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ti(r.x,r.y,{format:Ns,type:pr,minFilter:Si,magFilter:Si,generateMipmaps:!1}),N.map.texture.name=Z.name+".shadowMap",N.map.depthTexture=new ss(r.x,r.y,rr),N.map.depthTexture.name=Z.name+".shadowMapDepth",N.map.depthTexture.format=is,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ri,N.map.depthTexture.magFilter=ri}else Z.isPointLight?(N.map=new Dl(r.x),N.map.depthTexture=new rl(r.x,dr)):(N.map=new Ti(r.x,r.y),N.map.depthTexture=new ss(r.x,r.y,dr)),N.map.depthTexture.name=Z.name+".shadowMap",N.map.depthTexture.format=is,this.type===oa?(N.map.depthTexture.compareFunction=K?wd:Ad,N.map.depthTexture.minFilter=Si,N.map.depthTexture.magFilter=Si):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ri,N.map.depthTexture.magFilter=ri);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let nt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Z.isPointLight!==!0&&N.updateMatrices(Z,S);let ut=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let Rt=0;Rt<nt;Rt++){let ee=N.getCamera(Rt);if(Z.isPointLight){let lt=N.camera,yt=N.matrix,St=Z.distance||lt.far;St!==lt.far&&(lt.far=St,lt.updateProjectionMatrix()),Pl.setFromMatrixPosition(Z.matrixWorld),lt.position.copy(Pl),Gd.copy(lt.position),Gd.add(W2[Rt]),lt.up.copy(X2[Rt]),lt.lookAt(Gd),lt.updateMatrixWorld(),yt.makeTranslation(-Pl.x,-Pl.y,-Pl.z),qm.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),N._frustum.setFromProjectionMatrix(qm,lt.coordinateSystem,lt.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,Rt),n.clear();else{Rt===0&&(n.setRenderTarget(N.map),n.clear());let lt=N.getViewport(Rt);a.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),D.viewport(a)}i=N.getFrustum(Rt),b(x,S,ee,Z,ut,this.type)}N.isPointLightShadow!==!0&&this.type===ao&&_(N,S),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,z,X)};function _(A,x){let S=t.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ti(r.x,r.y,{format:Ns,type:pr}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,y,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,S,u,y,null)}function T(A,x,S,F){let z=null,X=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)z=X;else if(z=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=z.uuid,L=x.uuid,k=c[D];k===void 0&&(k={},c[D]=k);let V=k[L];V===void 0&&(V=z.clone(),k[L]=V,x.addEventListener("dispose",I)),z=V}if(z.visible=x.visible,z.wireframe=x.wireframe,F===ao?z.side=x.shadowSide!==null?x.shadowSide:x.side:z.side=x.shadowSide!==null?x.shadowSide:d[x.side],z.alphaMap=x.alphaMap,z.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,z.map=x.map,z.clipShadows=x.clipShadows,z.clippingPlanes=x.clippingPlanes,z.clipIntersection=x.clipIntersection,z.displacementMap=x.displacementMap,z.displacementScale=x.displacementScale,z.displacementBias=x.displacementBias,z.wireframeLinewidth=x.wireframeLinewidth,z.linewidth=x.linewidth,S.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let D=n.properties.get(z);D.light=S}return z}function b(A,x,S,F,z,X){if(A.visible===!1)return;if(A.layers.test(z)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&X===ao)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let k=t.update(A),V=A.material;if(Array.isArray(V)){let Z=k.groups;for(let N=0,O=Z.length;N<O;N++){let K=Z[N],nt=V[K.materialIndex];if(nt&&nt.visible){let ut=T(A,nt,F,X);A.onBeforeShadow(n,A,x,S,k,ut,K),n.renderBufferDirect(S,null,k,ut,A,K),A.onAfterShadow(n,A,x,S,k,ut,K)}}}else if(V.visible){let Z=T(A,V,F,X);A.onBeforeShadow(n,A,x,S,k,Z,null),n.renderBufferDirect(S,null,k,Z,A,null),A.onAfterShadow(n,A,x,S,k,Z,null)}}let L=A.children;for(let k=0,V=L.length;k<V;k++)b(L[k],x,S,F,z,X)}function I(A){A.target.removeEventListener("dispose",I);for(let S in c){let F=c[S],z=A.target.uuid;z in F&&(F[z].dispose(),delete F[z])}}}function K2(n,t){function e(){let q=!1,gt=new In,pt=null,Ht=new In(0,0,0,0);return{setMask:function(Nt){pt!==Nt&&!q&&(n.colorMask(Nt,Nt,Nt,Nt),pt=Nt)},setLocked:function(Nt){q=Nt},setClear:function(Nt,Ft,fe,Ue,Ct){Ct===!0&&(Nt*=Ue,Ft*=Ue,fe*=Ue),gt.set(Nt,Ft,fe,Ue),Ht.equals(gt)===!1&&(n.clearColor(Nt,Ft,fe,Ue),Ht.copy(gt))},reset:function(){q=!1,pt=null,Ht.set(-1,0,0,0)}}}function i(){let q=!1,gt=!1,pt=null,Ht=null,Nt=null;return{setReversed:function(Ft){if(gt!==Ft){let fe=t.get("EXT_clip_control");Ft?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),gt=Ft;let Ue=Nt;Nt=null,this.setClear(Ue)}},getReversed:function(){return gt},setTest:function(Ft){Ft?vt(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(Ft){pt!==Ft&&!q&&(n.depthMask(Ft),pt=Ft)},setFunc:function(Ft){if(gt&&(Ft=gm[Ft]),Ht!==Ft){switch(Ft){case $c:n.depthFunc(n.NEVER);break;case jc:n.depthFunc(n.ALWAYS);break;case Qc:n.depthFunc(n.LESS);break;case Xa:n.depthFunc(n.LEQUAL);break;case th:n.depthFunc(n.EQUAL);break;case eh:n.depthFunc(n.GEQUAL);break;case nh:n.depthFunc(n.GREATER);break;case ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ht=Ft}},setLocked:function(Ft){q=Ft},setClear:function(Ft){Nt!==Ft&&(Nt=Ft,gt&&(Ft=1-Ft),n.clearDepth(Ft))},reset:function(){q=!1,pt=null,Ht=null,Nt=null,gt=!1}}}function r(){let q=!1,gt=null,pt=null,Ht=null,Nt=null,Ft=null,fe=null,Ue=null,Ct=null;return{setTest:function(de){q||(de?vt(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(de){gt!==de&&!q&&(n.stencilMask(de),gt=de)},setFunc:function(de,Ne,Vt){(pt!==de||Ht!==Ne||Nt!==Vt)&&(n.stencilFunc(de,Ne,Vt),pt=de,Ht=Ne,Nt=Vt)},setOp:function(de,Ne,Vt){(Ft!==de||fe!==Ne||Ue!==Vt)&&(n.stencilOp(de,Ne,Vt),Ft=de,fe=Ne,Ue=Vt)},setLocked:function(de){q=de},setClear:function(de){Ct!==de&&(n.clearStencil(de),Ct=de)},reset:function(){q=!1,gt=null,pt=null,Ht=null,Nt=null,Ft=null,fe=null,Ue=null,Ct=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],y=null,g=!1,m=null,_=null,T=null,b=null,I=null,A=null,x=null,S=new ne(0,0,0),F=0,z=!1,X=null,D=null,L=null,k=null,V=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(K)[1]),N=O>=1):K.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),N=O>=2);let nt=null,ut={},Rt=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),lt=new In().fromArray(Rt),yt=new In().fromArray(ee);function St(q,gt,pt,Ht){let Nt=new Uint8Array(4),Ft=n.createTexture();n.bindTexture(q,Ft),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let fe=0;fe<pt;fe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Ht,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(gt+fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return Ft}let wt={};wt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(n.DEPTH_TEST),a.setFunc(Xa),Zt(!1),Ut(od),vt(n.CULL_FACE),It(la);function vt(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function _t(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function Bt(q,gt){return f[q]!==gt?(n.bindFramebuffer(q,gt),f[q]=gt,q===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=gt),q===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function ue(q,gt){let pt=p,Ht=!1;if(q){pt=u.get(gt),pt===void 0&&(pt=[],u.set(gt,pt));let Nt=q.textures;if(pt.length!==Nt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Ft=0,fe=Nt.length;Ft<fe;Ft++)pt[Ft]=n.COLOR_ATTACHMENT0+Ft;pt.length=Nt.length,Ht=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,Ht=!0);Ht&&n.drawBuffers(pt)}function be(q){return y!==q?(n.useProgram(q),y=q,!0):!1}let Ie={[ca]:n.FUNC_ADD,[Bp]:n.FUNC_SUBTRACT,[Op]:n.FUNC_REVERSE_SUBTRACT};Ie[Hp]=n.MIN,Ie[Gp]=n.MAX;let xt={[Vp]:n.ZERO,[Wp]:n.ONE,[Xp]:n.SRC_COLOR,[ud]:n.SRC_ALPHA,[$p]:n.SRC_ALPHA_SATURATE,[qp]:n.DST_COLOR,[Kp]:n.DST_ALPHA,[Yp]:n.ONE_MINUS_SRC_COLOR,[fd]:n.ONE_MINUS_SRC_ALPHA,[Jp]:n.ONE_MINUS_DST_COLOR,[Zp]:n.ONE_MINUS_DST_ALPHA,[jp]:n.CONSTANT_COLOR,[Qp]:n.ONE_MINUS_CONSTANT_COLOR,[tm]:n.CONSTANT_ALPHA,[em]:n.ONE_MINUS_CONSTANT_ALPHA};function It(q,gt,pt,Ht,Nt,Ft,fe,Ue,Ct,de){if(q===la){g===!0&&(_t(n.BLEND),g=!1);return}if(g===!1&&(vt(n.BLEND),g=!0),q!==Fp){if(q!==m||de!==z){if((_!==ca||I!==ca)&&(n.blendEquation(n.FUNC_ADD),_=ca,I=ca),de)switch(q){case oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ld:n.blendFunc(n.ONE,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Se("WebGLState: Invalid blending: ",q);break}else switch(q){case oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ld:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cd:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hd:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",q);break}T=null,b=null,A=null,x=null,S.set(0,0,0),F=0,m=q,z=de}return}Nt=Nt||gt,Ft=Ft||pt,fe=fe||Ht,(gt!==_||Nt!==I)&&(n.blendEquationSeparate(Ie[gt],Ie[Nt]),_=gt,I=Nt),(pt!==T||Ht!==b||Ft!==A||fe!==x)&&(n.blendFuncSeparate(xt[pt],xt[Ht],xt[Ft],xt[fe]),T=pt,b=Ht,A=Ft,x=fe),(Ue.equals(S)===!1||Ct!==F)&&(n.blendColor(Ue.r,Ue.g,Ue.b,Ct),S.copy(Ue),F=Ct),m=q,z=!1}function Pt(q,gt){q.side===fi?_t(n.CULL_FACE):vt(n.CULL_FACE);let pt=q.side===Qn;gt&&(pt=!pt),Zt(pt),q.blending===oo&&q.transparent===!1?It(la):It(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),s.setMask(q.colorWrite);let Ht=q.stencilWrite;o.setTest(Ht),Ht&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Qt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(q){X!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),X=q)}function Ut(q){q!==Np?(vt(n.CULL_FACE),q!==D&&(q===od?n.cullFace(n.BACK):q===zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),D=q}function ge(q){q!==L&&(N&&n.lineWidth(q),L=q)}function Qt(q,gt,pt){q?(vt(n.POLYGON_OFFSET_FILL),(k!==gt||V!==pt)&&(k=gt,V=pt,a.getReversed()&&(gt=-gt,pt=-pt),n.polygonOffset(gt,pt))):_t(n.POLYGON_OFFSET_FILL)}function xe(q){q?vt(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function ye(q){q===void 0&&(q=n.TEXTURE0+Z-1),nt!==q&&(n.activeTexture(q),nt=q)}function te(q,gt,pt){pt===void 0&&(nt===null?pt=n.TEXTURE0+Z-1:pt=nt);let Ht=ut[pt];Ht===void 0&&(Ht={type:void 0,texture:void 0},ut[pt]=Ht),(Ht.type!==q||Ht.texture!==gt)&&(nt!==pt&&(n.activeTexture(pt),nt=pt),n.bindTexture(q,gt||wt[q]),Ht.type=q,Ht.texture=gt)}function J(){let q=ut[nt];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(q){Se("WebGLState:",q)}}function $t(){try{n.compressedTexImage3D(...arguments)}catch(q){Se("WebGLState:",q)}}function we(){try{n.texSubImage2D(...arguments)}catch(q){Se("WebGLState:",q)}}function kt(){try{n.texSubImage3D(...arguments)}catch(q){Se("WebGLState:",q)}}function on(){try{n.compressedTexSubImage2D(...arguments)}catch(q){Se("WebGLState:",q)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(q){Se("WebGLState:",q)}}function _e(){try{n.texStorage2D(...arguments)}catch(q){Se("WebGLState:",q)}}function B(){try{n.texStorage3D(...arguments)}catch(q){Se("WebGLState:",q)}}function R(){try{n.texImage2D(...arguments)}catch(q){Se("WebGLState:",q)}}function st(){try{n.texImage3D(...arguments)}catch(q){Se("WebGLState:",q)}}function W(q){return d[q]!==void 0?d[q]:n.getParameter(q)}function tt(q,gt){d[q]!==gt&&(n.pixelStorei(q,gt),d[q]=gt)}function At(q){lt.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),lt.copy(q))}function Dt(q){yt.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),yt.copy(q))}function dt(q,gt){let pt=c.get(gt);pt===void 0&&(pt=new WeakMap,c.set(gt,pt));let Ht=pt.get(q);Ht===void 0&&(Ht=n.getUniformBlockIndex(gt,q.name),n.uniformBlockBinding(gt,Ht,Ht),pt.set(q,Ht))}function mt(q,gt,pt){let Nt=c.get(gt).get(q);l[Nt]!==pt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Nt,pt),l[Nt]=pt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,ut={},f={},l={},u=new WeakMap,p=[],y=null,g=!1,m=null,_=null,T=null,b=null,I=null,A=null,x=null,S=new ne(0,0,0),F=0,z=!1,X=null,D=null,L=null,k=null,V=null,lt.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:_t,bindFramebuffer:Bt,drawBuffers:ue,useProgram:be,setBlending:It,setMaterial:Pt,setFlipSided:Zt,setCullFace:Ut,setLineWidth:ge,setPolygonOffset:Qt,setScissorTest:xe,activeTexture:ye,bindTexture:te,unbindTexture:J,compressedTexImage2D:Ot,compressedTexImage3D:$t,texImage2D:R,texImage3D:st,pixelStorei:tt,getParameter:W,updateUBOMapping:dt,uniformBlockBinding:mt,texStorage2D:_e,texStorage3D:B,texSubImage2D:we,texSubImage3D:kt,compressedTexSubImage2D:on,compressedTexSubImage3D:se,scissor:At,viewport:Dt,reset:Lt}}function Z2(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,y=new FinalizationRegistry(B=>p.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,R){return g?new OffscreenCanvas(B,R):qo("canvas")}function _(B,R,st){let W=1,tt=_e(B);if((tt.width>st||tt.height>st)&&(W=st/Math.max(tt.width,tt.height)),W<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let At=Math.floor(W*tt.width),Dt=Math.floor(W*tt.height);f===void 0&&(f=m(At,Dt));let dt=R?m(At,Dt):f;return dt.width=At,dt.height=Dt,dt.getContext("2d").drawImage(B,0,0,At,Dt),Ee("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+At+"x"+Dt+")."),dt}else return"data"in B&&Ee("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),B;return B}function T(B){return B.generateMipmaps}function b(B){n.generateMipmap(B)}function I(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(B,R,st,W,tt,At=!1){if(B!==null){if(n[B]!==void 0)return n[B];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Dt;W&&(Dt=t.get("EXT_texture_norm16"),Dt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=R;if(R===n.RED&&(st===n.FLOAT&&(dt=n.R32F),st===n.HALF_FLOAT&&(dt=n.R16F),st===n.UNSIGNED_BYTE&&(dt=n.R8),st===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.R16_EXT),st===n.SHORT&&Dt&&(dt=Dt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(dt=n.R8UI),st===n.UNSIGNED_SHORT&&(dt=n.R16UI),st===n.UNSIGNED_INT&&(dt=n.R32UI),st===n.BYTE&&(dt=n.R8I),st===n.SHORT&&(dt=n.R16I),st===n.INT&&(dt=n.R32I)),R===n.RG&&(st===n.FLOAT&&(dt=n.RG32F),st===n.HALF_FLOAT&&(dt=n.RG16F),st===n.UNSIGNED_BYTE&&(dt=n.RG8),st===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RG16_EXT),st===n.SHORT&&Dt&&(dt=Dt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(dt=n.RG8UI),st===n.UNSIGNED_SHORT&&(dt=n.RG16UI),st===n.UNSIGNED_INT&&(dt=n.RG32UI),st===n.BYTE&&(dt=n.RG8I),st===n.SHORT&&(dt=n.RG16I),st===n.INT&&(dt=n.RG32I)),R===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),st===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),st===n.UNSIGNED_INT&&(dt=n.RGB32UI),st===n.BYTE&&(dt=n.RGB8I),st===n.SHORT&&(dt=n.RGB16I),st===n.INT&&(dt=n.RGB32I)),R===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),st===n.UNSIGNED_INT&&(dt=n.RGBA32UI),st===n.BYTE&&(dt=n.RGBA8I),st===n.SHORT&&(dt=n.RGBA16I),st===n.INT&&(dt=n.RGBA32I)),R===n.RGB&&(st===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGB16_EXT),st===n.SHORT&&Dt&&(dt=Dt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),R===n.RGBA){let mt=At?Zo:je.getTransfer(tt);st===n.FLOAT&&(dt=n.RGBA32F),st===n.HALF_FLOAT&&(dt=n.RGBA16F),st===n.UNSIGNED_BYTE&&(dt=mt===mn?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGBA16_EXT),st===n.SHORT&&Dt&&(dt=Dt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(B,R){let st;return B?R===null||R===dr||R===ua?st=n.DEPTH24_STENCIL8:R===rr?st=n.DEPTH32F_STENCIL8:R===co&&(st=n.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===dr||R===ua?st=n.DEPTH_COMPONENT24:R===rr?st=n.DEPTH_COMPONENT32F:R===co&&(st=n.DEPTH_COMPONENT16),st}function S(B,R){return T(B)===!0||B.isFramebufferTexture&&B.minFilter!==ri&&B.minFilter!==Si?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function F(B){let R=new WeakRef(B);i.get(B).__ref=R,p.add(R),y.register(B,R,R)}function z(B){let R=i.get(B).__ref;R!==void 0&&(p.delete(R),y.unregister(R))}function X(B){L(B.target)}function D(B){k(B.target)}function L(B){B.removeEventListener("dispose",X),z(B),Z(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&d.delete(B)}function k(B){B.removeEventListener("dispose",D),z(B),O(B)}function V(){for(let B of p){let R=B.deref();R!==void 0&&(R.isRenderTarget===!0?k(R):L(R))}p.clear(),d.clear()}function Z(B){let R=i.get(B);if(R.__webglInit===void 0)return;let st=B.source,W=u.get(st);if(W){let tt=W[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&N(B),Object.keys(W).length===0&&u.delete(st)}i.remove(B)}function N(B){let R=i.get(B);n.deleteTexture(R.__webglTexture);let st=B.source,W=u.get(st);delete W[R.__cacheKey],a.memory.textures--}function O(B){let R=i.get(B);R.__depthDisposeCallback&&R.__depthDisposeCallback();let st=B.depthTexture;if(st&&st.renderTarget===B&&L(st),B.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let At=0;At<R.__webglFramebuffer[tt].length;At++)n.deleteFramebuffer(R.__webglFramebuffer[tt][At]);else n.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)n.deleteFramebuffer(R.__webglFramebuffer[tt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let W=B.textures;for(let tt=0,At=W.length;tt<At;tt++){let Dt=i.get(W[tt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),a.memory.textures--),i.remove(W[tt])}i.remove(B)}let K=0;function nt(){K=0}function ut(){return K}function Rt(B){K=B}function ee(){let B=K;return B>=r.maxTextures&&Ee("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,B}function lt(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function yt(B,R){let st=i.get(B);if(B.isVideoTexture&&on(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&st.__version!==B.version){let W=B.image;if(W===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(st,B,R);return}}else B.isExternalTexture&&(st.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+R)}function St(B,R){let st=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&st.__version!==B.version){Pt(st,B,R);return}else B.isExternalTexture&&(st.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+R)}function wt(B,R){let st=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&st.__version!==B.version){Pt(st,B,R);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+R)}function vt(B,R){let st=i.get(B);if(B.version>0&&st.__version!==B.version){Zt(st,B,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+R)}let _t={[Ya]:n.REPEAT,[kr]:n.CLAMP_TO_EDGE,[rh]:n.MIRRORED_REPEAT},Bt={[ri]:n.NEAREST,[rm]:n.NEAREST_MIPMAP_NEAREST,[Sl]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[Nh]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},ue={[lm]:n.NEVER,[Rd]:n.ALWAYS,[cm]:n.LESS,[Ad]:n.LEQUAL,[hm]:n.EQUAL,[wd]:n.GEQUAL,[um]:n.GREATER,[fm]:n.NOTEQUAL};function be(B,R){if(R.type===rr&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Si||R.magFilter===Nh||R.magFilter===Sl||R.magFilter===ls||R.minFilter===Si||R.minFilter===Nh||R.minFilter===Sl||R.minFilter===ls)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,_t[R.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,_t[R.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,_t[R.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,Bt[R.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,Bt[R.minFilter]),R.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,ue[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ri||R.minFilter!==Sl&&R.minFilter!==ls||R.type===rr&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ie(B,R){let st=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",X),F(R));let W=R.source,tt=u.get(W);tt===void 0&&(tt={},u.set(W,tt));let At=lt(R);if(At!==B.__cacheKey){tt[At]===void 0&&(tt[At]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,st=!0),tt[At].usedTimes++;let Dt=tt[B.__cacheKey];Dt!==void 0&&(tt[B.__cacheKey].usedTimes--,Dt.usedTimes===0&&N(R)),B.__cacheKey=At,B.__webglTexture=tt[At].texture}return st}function xt(B,R,st){return Math.floor(Math.floor(B/st)/R)}function It(B,R,st,W){let At=B.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,st,W,R.data);else{At.sort((q,gt)=>q.start-gt.start);let Dt=0;for(let q=1;q<At.length;q++){let gt=At[Dt],pt=At[q],Ht=gt.start+gt.count,Nt=xt(pt.start,R.width,4),Ft=xt(gt.start,R.width,4);pt.start<=Ht+1&&Nt===Ft&&xt(pt.start+pt.count-1,R.width,4)===Nt?gt.count=Math.max(gt.count,pt.start+pt.count-gt.start):(++Dt,At[Dt]=pt)}At.length=Dt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let q=0,gt=At.length;q<gt;q++){let pt=At[q],Ht=Math.floor(pt.start/4),Nt=Math.ceil(pt.count/4),Ft=Ht%R.width,fe=Math.floor(Ht/R.width),Ue=Nt,Ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,fe),e.texSubImage2D(n.TEXTURE_2D,0,Ft,fe,Ue,Ct,st,W,R.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function Pt(B,R,st){let W=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(W=n.TEXTURE_3D);let tt=Ie(B,R),At=R.source;e.bindTexture(W,B.__webglTexture,n.TEXTURE0+st);let Dt=i.get(At);if(At.version!==Dt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ct=je.getPrimaries(je.workingColorSpace),de=R.colorSpace===hs?null:je.getPrimaries(R.colorSpace),Ne=R.colorSpace===hs||Ct===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let mt=_(R.image,!1,r.maxTextureSize);mt=se(R,mt);let Lt=s.convert(R.format,R.colorSpace),q=s.convert(R.type),gt=A(R.internalFormat,Lt,q,R.normalized,R.colorSpace,R.isVideoTexture);be(W,R);let pt,Ht=R.mipmaps,Nt=R.isVideoTexture!==!0,Ft=Dt.__version===void 0||tt===!0,fe=At.dataReady,Ue=S(R,mt);if(R.isDepthTexture)gt=x(R.format===cs,R.type),Ft&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,gt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,gt,mt.width,mt.height,0,Lt,q,null));else if(R.isDataTexture)if(Ht.length>0){Nt&&Ft&&e.texStorage2D(n.TEXTURE_2D,Ue,gt,Ht[0].width,Ht[0].height);for(let Ct=0,de=Ht.length;Ct<de;Ct++)pt=Ht[Ct],Nt?fe&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,pt.width,pt.height,Lt,q,pt.data):e.texImage2D(n.TEXTURE_2D,Ct,gt,pt.width,pt.height,0,Lt,q,pt.data);R.generateMipmaps=!1}else Nt?(Ft&&e.texStorage2D(n.TEXTURE_2D,Ue,gt,mt.width,mt.height),fe&&It(R,mt,Lt,q)):e.texImage2D(n.TEXTURE_2D,0,gt,mt.width,mt.height,0,Lt,q,mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Nt&&Ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,gt,Ht[0].width,Ht[0].height,mt.depth);for(let Ct=0,de=Ht.length;Ct<de;Ct++)if(pt=Ht[Ct],R.format!==mr)if(Lt!==null)if(Nt){if(fe)if(R.layerUpdates.size>0){let Ne=Nd(pt.width,pt.height,R.format,R.type);for(let Vt of R.layerUpdates){let Fe=pt.data.subarray(Vt*Ne/pt.data.BYTES_PER_ELEMENT,(Vt+1)*Ne/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,Vt,pt.width,pt.height,1,Lt,Fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,mt.depth,Lt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ct,gt,pt.width,pt.height,mt.depth,0,pt.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?fe&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,mt.depth,Lt,q,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ct,gt,pt.width,pt.height,mt.depth,0,Lt,q,pt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Nt&&Ft&&e.texStorage2D(n.TEXTURE_2D,Ue,gt,Ht[0].width,Ht[0].height);for(let Ct=0,de=Ht.length;Ct<de;Ct++)pt=Ht[Ct],R.format!==mr?Lt!==null?Nt?fe&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ct,0,0,pt.width,pt.height,Lt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ct,gt,pt.width,pt.height,0,pt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?fe&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,pt.width,pt.height,Lt,q,pt.data):e.texImage2D(n.TEXTURE_2D,Ct,gt,pt.width,pt.height,0,Lt,q,pt.data)}else if(R.isDataArrayTexture)if(Nt){if(Ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,gt,mt.width,mt.height,mt.depth),fe)if(R.layerUpdates.size>0){let Ct=Nd(mt.width,mt.height,R.format,R.type);for(let de of R.layerUpdates){let Ne=mt.data.subarray(de*Ct/mt.data.BYTES_PER_ELEMENT,(de+1)*Ct/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,mt.width,mt.height,1,Lt,q,Ne)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Lt,q,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,gt,mt.width,mt.height,mt.depth,0,Lt,q,mt.data);else if(R.isData3DTexture)Nt?(Ft&&e.texStorage3D(n.TEXTURE_3D,Ue,gt,mt.width,mt.height,mt.depth),fe&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Lt,q,mt.data)):e.texImage3D(n.TEXTURE_3D,0,gt,mt.width,mt.height,mt.depth,0,Lt,q,mt.data);else if(R.isFramebufferTexture){if(Ft)if(Nt)e.texStorage2D(n.TEXTURE_2D,Ue,gt,mt.width,mt.height);else{let Ct=mt.width,de=mt.height;for(let Ne=0;Ne<Ue;Ne++)e.texImage2D(n.TEXTURE_2D,Ne,gt,Ct,de,0,Lt,q,null),Ct>>=1,de>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let Ct=n.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),mt.parentNode!==Ct){Ct.appendChild(mt),d.add(R),Ct.onpaint=de=>{let Ne=de.changedElements;for(let Vt of d)Ne.includes(Vt.image)&&(Vt.needsUpdate=!0)},Ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,mt);else{let Ne=n.RGBA,Vt=n.RGBA,Fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,Vt,Fe,mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Nt&&Ft){let Ct=_e(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Ue,gt,Ct.width,Ct.height)}for(let Ct=0,de=Ht.length;Ct<de;Ct++)pt=Ht[Ct],Nt?fe&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,Lt,q,pt):e.texImage2D(n.TEXTURE_2D,Ct,gt,Lt,q,pt);R.generateMipmaps=!1}else if(Nt){if(Ft){let Ct=_e(mt);e.texStorage2D(n.TEXTURE_2D,Ue,gt,Ct.width,Ct.height)}fe&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,q,mt)}else e.texImage2D(n.TEXTURE_2D,0,gt,Lt,q,mt);T(R)&&R.mipmapsAutoUpdate===!0&&b(W),Dt.__version=At.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function Zt(B,R,st){if(R.image.length!==6)return;let W=Ie(B,R),tt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+st);let At=i.get(tt);if(tt.version!==At.__version||W===!0){e.activeTexture(n.TEXTURE0+st);let Dt=je.getPrimaries(je.workingColorSpace),dt=R.colorSpace===hs?null:je.getPrimaries(R.colorSpace),mt=R.colorSpace===hs||Dt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Lt=R.isCompressedTexture||R.image[0].isCompressedTexture,q=R.image[0]&&R.image[0].isDataTexture,gt=[];for(let Vt=0;Vt<6;Vt++)!Lt&&!q?gt[Vt]=_(R.image[Vt],!0,r.maxCubemapSize):gt[Vt]=q?R.image[Vt].image:R.image[Vt],gt[Vt]=se(R,gt[Vt]);let pt=gt[0],Ht=s.convert(R.format,R.colorSpace),Nt=s.convert(R.type),Ft=A(R.internalFormat,Ht,Nt,R.normalized,R.colorSpace),fe=R.isVideoTexture!==!0,Ue=At.__version===void 0||W===!0,Ct=tt.dataReady,de=S(R,pt);be(n.TEXTURE_CUBE_MAP,R);let Ne;if(R.isDepthTexture){if(Ft=x(R.format===cs,R.type),Ue)if(fe)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ft,pt.width,pt.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ft,pt.width,pt.height,0,Ht,Nt,null)}else if(Lt){fe&&Ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,de,Ft,pt.width,pt.height);for(let Vt=0;Vt<6;Vt++){Ne=gt[Vt].mipmaps;for(let Fe=0;Fe<Ne.length;Fe++){let Wn=Ne[Fe];R.format!==mr?Ht!==null?fe?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,0,0,Wn.width,Wn.height,Ht,Wn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,Ft,Wn.width,Wn.height,0,Wn.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,0,0,Wn.width,Wn.height,Ht,Nt,Wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,Ft,Wn.width,Wn.height,0,Ht,Nt,Wn.data)}}}else{if(Ne=R.mipmaps,fe&&Ue){Ne.length>0&&de++;let Vt=_e(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,de,Ft,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(q){fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,gt[Vt].width,gt[Vt].height,Ht,Nt,gt[Vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ft,gt[Vt].width,gt[Vt].height,0,Ht,Nt,gt[Vt].data);for(let Fe=0;Fe<Ne.length;Fe++){let ji=Ne[Fe].image[Vt].image;fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,0,0,ji.width,ji.height,Ht,Nt,ji.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,Ft,ji.width,ji.height,0,Ht,Nt,ji.data)}}else{fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Ht,Nt,gt[Vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ft,Ht,Nt,gt[Vt]);for(let Fe=0;Fe<Ne.length;Fe++){let Wn=Ne[Fe];fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,0,0,Ht,Nt,Wn.image[Vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,Ft,Ht,Nt,Wn.image[Vt])}}}T(R)&&R.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),At.__version=tt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function Ut(B,R,st,W,tt,At){let Dt=s.convert(st.format,st.colorSpace),dt=s.convert(st.type),mt=A(st.internalFormat,Dt,dt,st.normalized,st.colorSpace),Lt=i.get(R),q=i.get(st);if(q.__renderTarget=R,!Lt.__hasExternalTextures){let gt=Math.max(1,R.width>>At),pt=Math.max(1,R.height>>At);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,At,mt,gt,pt,R.depth,0,Dt,dt,null):e.texImage2D(tt,At,mt,gt,pt,0,Dt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),kt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,tt,q.__webglTexture,0,we(R)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,tt,q.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(B,R,st){if(n.bindRenderbuffer(n.RENDERBUFFER,B),R.depthBuffer){let W=R.depthTexture,tt=W&&W.isDepthTexture?W.type:null,At=x(R.stencilBuffer,tt),Dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;kt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(R),At,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(R),At,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,B)}else{let W=R.textures;for(let tt=0;tt<W.length;tt++){let At=W[tt],Dt=s.convert(At.format,At.colorSpace),dt=s.convert(At.type),mt=A(At.internalFormat,Dt,dt,At.normalized,At.colorSpace);kt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(R),mt,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(R),mt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,mt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(B,R,st){let W=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(R.depthTexture);tt.__renderTarget=R;let At=W?R.depthTexture.image[0]:R.depthTexture.image;(!tt.__webglTexture||At.width!==R.width||At.height!==R.height)&&(At.width=R.width,At.height=R.height,R.depthTexture.needsUpdate=!0),W?vt(R.depthTexture,0):yt(R.depthTexture,0);let Dt=tt.__webglTexture,dt=we(R),mt=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,Lt=R.depthTexture.format===cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===is)kt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,mt,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,mt,Dt,0);else if(R.depthTexture.format===cs)kt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,mt,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,mt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(B){let R=i.get(B),st=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let W=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),W){let tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,W.removeEventListener("dispose",tt)};W.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=W}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if(st)for(let W=0;W<6;W++)Qt(R.__webglFramebuffer[W],B,W);else B.texture.mipmaps.length>0?Qt(R.__webglFramebuffer[0],B,0):Qt(R.__webglFramebuffer,B,0);else if(st){R.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[W]),R.__webglDepthbuffer[W]===void 0)R.__webglDepthbuffer[W]=n.createRenderbuffer(),ge(R.__webglDepthbuffer[W],B,!1);else{let tt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,At)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ge(R.__webglDepthbuffer,B,!1);else{let tt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,At)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(B,R,st){let W=i.get(B);R!==void 0&&Ut(W.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&xe(B)}function te(B){let R=B.texture,st=i.get(B),W=i.get(R);B.addEventListener("dispose",D),F(B);let tt=B.textures,At=B.isWebGLCubeRenderTarget===!0,Dt=tt.length>1;if(Dt||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=R.version,a.memory.textures++),At){st.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(R.mipmaps.length>0){st.__webglFramebuffer[dt]=[];for(let mt=0;mt<R.mipmaps.length;mt++)st.__webglFramebuffer[dt][mt]=n.createFramebuffer()}else st.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){st.__webglFramebuffer=[];for(let dt=0;dt<R.mipmaps.length;dt++)st.__webglFramebuffer[dt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let dt=0,mt=tt.length;dt<mt;dt++){let Lt=i.get(tt[dt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&kt(B)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){let mt=tt[dt];st.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[dt]);let Lt=s.convert(mt.format,mt.colorSpace),q=s.convert(mt.type),gt=A(mt.internalFormat,Lt,q,mt.normalized,mt.colorSpace,B.isXRRenderTarget===!0),pt=we(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,gt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,st.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(st.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),be(n.TEXTURE_CUBE_MAP,R);for(let dt=0;dt<6;dt++)if(R.mipmaps.length>0)for(let mt=0;mt<R.mipmaps.length;mt++)Ut(st.__webglFramebuffer[dt][mt],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else Ut(st.__webglFramebuffer[dt],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);T(R)?b(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let dt=0,mt=tt.length;dt<mt;dt++){let Lt=tt[dt],q=i.get(Lt),gt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(gt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),be(gt,Lt),Ut(st.__webglFramebuffer,B,Lt,n.COLOR_ATTACHMENT0+dt,gt,0),T(Lt)&&b(gt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(dt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,W.__webglTexture),be(dt,R),R.mipmaps.length>0)for(let mt=0;mt<R.mipmaps.length;mt++)Ut(st.__webglFramebuffer[mt],B,R,n.COLOR_ATTACHMENT0,dt,mt);else Ut(st.__webglFramebuffer,B,R,n.COLOR_ATTACHMENT0,dt,0);T(R)?b(dt):R.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&xe(B)}function J(B){let R=B.textures;for(let st=0,W=R.length;st<W;st++){let tt=R[st];if(T(tt)&&tt.mipmapsAutoUpdate===!0){let At=I(B),Dt=i.get(tt).__webglTexture;e.bindTexture(At,Dt),b(At),e.unbindTexture()}}}let Ot=[];function $t(B){if(B.samples>0){if(kt(B)===!1){let R=B.textures,st=B.width,W=B.height,tt=n.COLOR_BUFFER_BIT,At=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(B),dt=R.length>1;if(dt)for(let Lt=0;Lt<R.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Lt=0;Lt<R.length;Lt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let q=i.get(R[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,st,W,0,0,st,W,tt,n.NEAREST),l===!0&&(Ot.length=0,Ot.push(n.COLOR_ATTACHMENT0+Lt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Ot.push(At),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Lt=0;Lt<R.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let q=i.get(R[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let R=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function we(B){return Math.min(r.maxSamples,B.samples)}function kt(B){let R=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function on(B){let R=a.render.frame;h.get(B)!==R&&(h.set(B,R),B.update())}function se(B,R){let st=B.colorSpace,W=B.format,tt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||st!==Ko&&st!==hs&&(je.getTransfer(st)===mn?(W!==mr||tt!==zi)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",st)),R}function _e(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=nt,this.getTextureUnits=ut,this.setTextureUnits=Rt,this.setTexture2D=yt,this.setTexture2DArray=St,this.setTexture3D=wt,this.setTextureCube=vt,this.rebindTextures=ye,this.setupRenderTarget=te,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=kt,this.dispose=V}function q2(n,t){function e(i,r=hs){let s,a=je.getTransfer(r);if(i===zi)return n.UNSIGNED_BYTE;if(i===Uh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_d)return n.BYTE;if(i===Md)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===zh)return n.INT;if(i===dr)return n.UNSIGNED_INT;if(i===rr)return n.FLOAT;if(i===pr)return n.HALF_FLOAT;if(i===Ed)return n.ALPHA;if(i===Td)return n.RGB;if(i===mr)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===Bh)return n.RED;if(i===Oh)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===Hh)return n.RG_INTEGER;if(i===Gh)return n.RGBA_INTEGER;if(i===El||i===Tl||i===Al||i===wl)if(a===mn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===El)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===El)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Al)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vh||i===Wh||i===Xh||i===Yh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Vh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kh||i===Zh||i===qh||i===Jh||i===$h||i===Rl||i===jh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Kh||i===Zh)return a===mn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qh)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jh)return s.COMPRESSED_R11_EAC;if(i===$h)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Rl)return s.COMPRESSED_RG11_EAC;if(i===jh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qh||i===tu||i===eu||i===nu||i===iu||i===ru||i===su||i===au||i===ou||i===lu||i===cu||i===hu||i===uu||i===fu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Qh)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===iu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ru)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===su)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===au)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ou)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fu)return a===mn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===du||i===pu||i===mu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===du)return a===mn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gu||i===xu||i===Cl||i===yu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===gu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ua?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var J2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$2=`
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

}`,qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new sl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zr({vertexShader:J2,fragmentShader:$2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends Dr{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,y=typeof XRWebGLBinding<"u",g=new qd,m={},_=e.getContextAttributes(),T=null,b=null,I=[],A=[],x=new Tt,S=null,F=null,z=new Gn;z.viewport=new In;let X=new Gn;X.viewport=new In;let D=[z,X],L=new Ih,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let yt=I[lt];return yt===void 0&&(yt=new $a,I[lt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(lt){let yt=I[lt];return yt===void 0&&(yt=new $a,I[lt]=yt),yt.getGripSpace()},this.getHand=function(lt){let yt=I[lt];return yt===void 0&&(yt=new $a,I[lt]=yt),yt.getHandSpace()};function Z(lt){let yt=A.indexOf(lt.inputSource);if(yt===-1)return;let St=I[yt];St!==void 0&&(St.update(lt.inputSource,lt.frame,c||a),St.dispatchEvent({type:lt.type,data:lt.inputSource}))}function N(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",O);for(let lt=0;lt<I.length;lt++){let yt=A[lt];yt!==null&&(A[lt]=null,I[lt].disconnect(yt))}k=null,V=null,g.reset();for(let lt in m)delete m[lt];if(t.setRenderTarget(T),u=null,f=null,d=null,r=null,b=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),F!==null){let lt=F.camera;lt.fov=F.fov,lt.zoom=F.zoom,lt.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){s=lt,i.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,i.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(lt){if(r=lt,r!==null){if(T=t.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",N),r.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,wt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?cs:is,wt=_.stencil?ua:dr);let _t={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(_t),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ti(f.textureWidth,f.textureHeight,{format:mr,type:zi,depthTexture:new ss(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Ti(u.framebufferWidth,u.framebufferHeight,{format:mr,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(lt){for(let yt=0;yt<lt.removed.length;yt++){let St=lt.removed[yt],wt=A.indexOf(St);wt>=0&&(A[wt]=null,I[wt].disconnect(St))}for(let yt=0;yt<lt.added.length;yt++){let St=lt.added[yt],wt=A.indexOf(St);if(wt===-1){for(let _t=0;_t<I.length;_t++)if(_t>=A.length){A.push(St),wt=_t;break}else if(A[_t]===null){A[_t]=St,wt=_t;break}if(wt===-1)break}let vt=I[wt];vt&&vt.connect(St)}}function K(lt,yt){yt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(yt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(r===null)return;let yt=lt.near,St=lt.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),L.near=X.near=z.near=yt,L.far=X.far=z.far=St,(k!==L.near||V!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,V=L.far),L.layers.mask=lt.layers.mask|6,z.layers.mask=L.layers.mask&-5,X.layers.mask=L.layers.mask&-3;let wt=lt.parent,vt=L.cameras;K(L,wt);for(let _t=0;_t<vt.length;_t++)K(vt[_t],wt);L.projectionMatrix.copy(z.projectionMatrix),L.projectionMatrixInverse.copy(z.projectionMatrixInverse),F===null&&lt.isPerspectiveCamera&&(F={camera:lt,fov:lt.fov,zoom:lt.zoom}),nt(lt,L,wt)};function nt(lt,yt,St){St===null?lt.matrix.copy(yt.matrixWorld):(lt.matrix.copy(St.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(yt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(yt.projectionMatrix),lt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=ah*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(lt){l=lt,f!==null&&(f.fixedFoveation=lt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=lt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(lt){return m[lt]};let ut=null;function Rt(lt,yt){if(h=yt.getViewerPose(c||a),p=yt,h!==null){let St=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let wt=!1;St.length!==L.cameras.length&&(L.cameras.length=0,wt=!0);for(let ue=0;ue<St.length;ue++){let be=St[ue],Ie=null;if(u!==null)Ie=u.getViewport(be);else{let It=d.getViewSubImage(f,be);Ie=It.viewport,ue===0&&(t.setRenderTargetTextures(b,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(b))}let xt=D[ue];xt===void 0&&(xt=new Gn,xt.layers.enable(ue),xt.viewport=new In,D[ue]=xt),xt.matrix.fromArray(be.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(be.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),ue===0&&(L.matrix.copy(xt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),wt===!0&&L.cameras.push(xt)}let vt=r.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ue=d.getDepthInformation(St[0]);ue&&ue.isValid&&ue.texture&&g.init(ue,r.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let ue=0;ue<St.length;ue++){let be=St[ue].camera;if(be){let Ie=m[be];Ie||(Ie=new sl,m[be]=Ie);let xt=d.getCameraImage(be);Ie.sourceTexture=xt}}}}for(let St=0;St<I.length;St++){let wt=A[St],vt=I[St];wt!==null&&vt!==void 0&&vt.update(wt,yt,c||a)}ut&&ut(lt,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}let ee=new Jm;ee.setAnimationLoop(Rt),this.setAnimationLoop=function(lt){ut=lt},this.dispose=function(){}}},j2=new rn,ag=new ke;ag.set(-1,0,0,0,1,0,0,0,1);function Q2(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,kd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),T=_.envMap,b=_.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ag),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tb(n,t,e,i){let r={},s={};function a(_,T){let b=T.program;i.uniformBlockBinding(_,b,r[_.id])}function o(_,T){let b=r[_.id];b===void 0&&(p(_),b=l(_),r[_.id]=b,_.addEventListener("dispose",g));let I=T.program;i.updateUBOMapping(_,I);let A=t.render.frame;s[_.id]!==A&&(c(_),s[_.id]=A)}function l(_){let T=n.createBuffer(),b=_.__size,I=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,I),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=r[_.id],b=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,x=b.length;A<x;A++){let S=b[A];if(Array.isArray(S))for(let F=0,z=S.length;F<z;F++)h(S[F],A,F,I);else h(S,A,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,T,b,I){if(f(_,T,b,I)===!0){let A=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let F=0;F<x.length;F++){let z=x[F],X=y(z,!0);d(z,_.__data,S),S+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function d(_,T,b){typeof _=="number"||typeof _=="boolean"?T[b]=_:_.isMatrix3?(T[b]=_.elements[0],T[b+1]=_.elements[1],T[b+2]=_.elements[2],T[b+3]=0,T[b+4]=_.elements[3],T[b+5]=_.elements[4],T[b+6]=_.elements[5],T[b+7]=0,T[b+8]=_.elements[6],T[b+9]=_.elements[7],T[b+10]=_.elements[8],T[b+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-b),b):_.toArray(T,b)}function f(_,T,b,I){let A=_.value,x=T+"_"+b;if(Array.isArray(A)){I[x]===void 0&&(I[x]=[]);let S=I[x],F=!1;for(let z=0;z<A.length;z++)u(A[z],S,z)===!0&&(F=!0);return F}return u(A,I,x)}function u(_,T,b){if(T[b]===void 0)return typeof _=="number"||typeof _=="boolean"?T[b]=_:ArrayBuffer.isView(_)?T[b]=_.slice():T[b]=_.clone(),!0;{let I=T[b];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return T[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function p(_){let T=_.uniforms,b=0,I=16;for(let x=0,S=T.length;x<S;x++){let F=Array.isArray(T[x])?T[x]:[T[x]];for(let z=0,X=F.length;z<X;z++){let D=F[z],L=Array.isArray(D.value)?D.value:[D.value],k=Array.isArray(T[x])||Array.isArray(D.value),V=b;for(let N=0,O=L.length;N<O;N++){let K=L[N],nt=y(K,k),ut=b%I,Rt=ut%nt.boundary,ee=ut+Rt;b+=Rt,ee!==0&&I-ee<nt.storage&&(b+=I-ee),N===0&&(V=b),b+=nt.storage}let Z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Z((b-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let A=b%I;return A>0&&(b+=I-A),_.__size=b,_.__cache={},this}function y(_,T){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let T=_.target;T.removeEventListener("dispose",g),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fr=null;function nb(){return Fr===null&&(Fr=new el(eb,16,16,Ns,pr),Fr.name="DFG_LUT",Fr.minFilter=Si,Fr.magFilter=Si,Fr.wrapS=kr,Fr.wrapT=kr,Fr.generateMipmaps=!1,Fr.needsUpdate=!0),Fr}var bu=class{constructor(t={}){let{canvas:e=dm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=zi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=u,g=new Set([Gh,Hh,Oh]),m=new Set([zi,dr,co,ua,Uh,Fh]),_=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},I=null,A=null,x=[],S=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,X=!1,D=null,L=null,k=null,V=null;this._outputColorSpace=ui;let Z=0,N=0,O=null,K=-1,nt=null,ut=new In,Rt=new In,ee=null,lt=new ne(0),yt=0,St=e.width,wt=e.height,vt=1,_t=null,Bt=null,ue=new In(0,0,St,wt),be=new In(0,0,St,wt),Ie=!1,xt=new ws,It=new hh,Pt=!1,Zt=!1,Ut=new rn,ge=new j,Qt=new In,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function te(){return O===null?vt:1}let J=i;function Ot(C,Q){return e.getContext(C,Q)}let $t,we,kt,on,se,_e,B,R,st,W,tt,At,Dt,dt,mt,Lt,q,gt,pt,Ht,Nt,Ft,fe;try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Ne,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),J===null){let Q="webgl2";if(J=Ot(Q,C),J===null)throw Ot(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(C){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),Se("WebGLRenderer: "+C.message),C}function Ue(){$t=new dM(J),$t.init(),Nt=new q2(J,$t),we=new nM(J,$t,t,Nt),kt=new K2(J,$t),we.reversedDepthBuffer&&f&&kt.buffers.depth.setReversed(!0),L=J.createFramebuffer(),k=J.createFramebuffer(),V=J.createFramebuffer(),on=new gM(J),se=new D2,_e=new Z2(J,$t,kt,se,we,Nt,on),B=new fM(z),R=new y1(J),Ft=new tM(J,R),st=new pM(J,R,on,Ft),W=new yM(J,st,R,Ft,on),gt=new xM(J,we,_e),mt=new iM(se),tt=new k2(z,B,$t,we,Ft,mt),At=new Q2(z,se),Dt=new N2,dt=new H2($t),q=new Q_(z,B,kt,W,p,l),Lt=new Y2(z,W,we),fe=new tb(J,on,we,kt),pt=new eM(J,$t,on),Ht=new mM(J,$t,on),on.programs=tt.programs,z.capabilities=we,z.extensions=$t,z.properties=se,z.renderLists=Dt,z.shadowMap=Lt,z.state=kt,z.info=on}y!==zi&&(F=new _M(y,e.width,e.height,o,r,s));let Ct=new Jd(z,J);this.xr=Ct,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let C=$t.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$t.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(C){C!==void 0&&(vt=C,this.setSize(St,wt,!1))},this.getSize=function(C){return C.set(St,wt)},this.setSize=function(C,Q,ht=!0){if(Ct.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}St=C,wt=Q,e.width=Math.floor(C*vt),e.height=Math.floor(Q*vt),ht===!0&&(e.style.width=C+"px",e.style.height=Q+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(St*vt,wt*vt).floor()},this.setDrawingBufferSize=function(C,Q,ht){St=C,wt=Q,vt=ht,e.width=Math.floor(C*ht),e.height=Math.floor(Q*ht),this.setViewport(0,0,C,Q)},this.setEffects=function(C){if(y===zi){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Q=0;Q<C.length;Q++)if(C[Q].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ut)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,Q,ht,at){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,Q,ht,at),kt.viewport(ut.copy(ue).multiplyScalar(te()).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,Q,ht,at){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,Q,ht,at),kt.scissor(Rt.copy(be).multiplyScalar(te()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(C){kt.setScissorTest(Ie=C)},this.setOpaqueSort=function(C){_t=C},this.setTransparentSort=function(C){Bt=C},this.getClearColor=function(C){return C.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,ht=!0){let at=0;if(C){let ot=!1;if(O!==null){let Kt=O.texture.format;ot=g.has(Kt)}if(ot){let Kt=O.texture.type,re=m.has(Kt),Wt=q.getClearColor(),qt=q.getClearAlpha(),he=Wt.r,Pe=Wt.g,Xe=Wt.b;re?(_[0]=he,_[1]=Pe,_[2]=Xe,_[3]=qt,J.clearBufferuiv(J.COLOR,0,_)):(T[0]=he,T[1]=Pe,T[2]=Xe,T[3]=qt,J.clearBufferiv(J.COLOR,0,T))}else at|=J.COLOR_BUFFER_BIT}Q&&(at|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(at|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&J.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),q.dispose(),Dt.dispose(),dt.dispose(),_e.dispose(),se.dispose(),B.dispose(),W.dispose(),st.dispose(),Ft.dispose(),fe.dispose(),tt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",hc),Ct.removeEventListener("sessionend",uc),Xr.stop()};function de(C){C.preventDefault(),Jo("WebGLRenderer: Context Lost."),X=!0}function Ne(){Jo("WebGLRenderer: Context Restored."),X=!1;let C=on.autoReset,Q=Lt.enabled,ht=Lt.autoUpdate,at=Lt.needsUpdate,ot=Lt.type;Ue(),on.autoReset=C,Lt.enabled=Q,Lt.autoUpdate=ht,Lt.needsUpdate=at,Lt.type=ot}function Vt(C){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Fe(C){let Q=C.target;Q.removeEventListener("dispose",Fe),Wn(Q)}function Wn(C){ji(C),se.remove(C)}function ji(C){let Q=se.get(C).programs;Q!==void 0&&(Q.forEach(function(ht){tt.releaseProgram(ht)}),C.isShaderMaterial&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,ht,at,ot,Kt){Q===null&&(Q=xe);let re=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Wt=uf(C,Q,ht,at,ot);kt.setMaterial(at,re);let qt=ht.index,he=1;if(at.wireframe===!0){if(qt=st.getWireframeAttribute(ht),qt===void 0)return;he=2}let Pe=ht.drawRange,Xe=ht.attributes.position,oe=Pe.start*he,Ke=(Pe.start+Pe.count)*he;Kt!==null&&(oe=Math.max(oe,Kt.start*he),Ke=Math.min(Ke,(Kt.start+Kt.count)*he)),qt!==null?(oe=Math.max(oe,0),Ke=Math.min(Ke,qt.count)):Xe!=null&&(oe=Math.max(oe,0),Ke=Math.min(Ke,Xe.count));let Bn=Ke-oe;if(Bn<0||Bn===1/0)return;Ft.setup(ot,at,Wt,ht,qt);let yn,xn=pt;if(qt!==null&&(yn=R.get(qt),xn=Ht,xn.setIndex(yn)),ot.isMesh)at.wireframe===!0?(kt.setLineWidth(at.wireframeLinewidth*te()),xn.setMode(J.LINES)):xn.setMode(J.TRIANGLES);else if(ot.isLine){let An=at.linewidth;An===void 0&&(An=1),kt.setLineWidth(An*te()),ot.isLineSegments?xn.setMode(J.LINES):ot.isLineLoop?xn.setMode(J.LINE_LOOP):xn.setMode(J.LINE_STRIP)}else ot.isPoints?xn.setMode(J.POINTS):ot.isSprite&&xn.setMode(J.TRIANGLES);if(ot.isBatchedMesh)if($t.get("WEBGL_multi_draw"))xn.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let An=ot._multiDrawStarts,le=ot._multiDrawCounts,hi=ot._multiDrawCount,ln=qt?R.get(qt).bytesPerElement:1,Yr=se.get(at).currentProgram.getUniforms();for(let Zn=0;Zn<hi;Zn++)Yr.setValue(J,"_gl_DrawID",Zn),xn.render(An[Zn]/ln,le[Zn])}else if(ot.isInstancedMesh)xn.renderInstances(oe,Bn,ot.count);else if(ht.isInstancedBufferGeometry){let An=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,le=Math.min(ht.instanceCount,An);xn.renderInstances(oe,Bn,le)}else xn.render(oe,Bn)};function cc(C,Q,ht,at){D!==null&&C.isNodeMaterial&&D.setObject(at,C),Pt===!0&&mt.setState(C,ht,!1),C.transparent===!0&&C.side===fi&&C.forceSinglePass===!1?(C.side=Qn,C.needsUpdate=!0,Zs(C,Q,at),C.side=Ls,C.needsUpdate=!0,Zs(C,Q,at),C.side=fi):Zs(C,Q,at)}this.compile=function(C,Q,ht=null){ht===null&&(ht=C),D!==null&&D.renderStart(C,Q,ht),A=dt.get(ht),A.init(Q),S.push(A),ht.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Q.layers)&&(A.pushLight(ot),ot.castShadow&&A.pushShadow(ot))}),C!==ht&&C.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Q.layers)&&(A.pushLight(ot),ot.castShadow&&A.pushShadow(ot))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),Zt=this.localClippingEnabled,Pt=mt.init(this.clippingPlanes,Zt),Pt===!0&&mt.setGlobalState(this.clippingPlanes,Q),D!==null&&Lt.render(A.state.shadowsArray,ht,Q);let at=new Set;return C.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Kt=ot.material;if(Kt)if(Array.isArray(Kt))for(let re=0;re<Kt.length;re++){let Wt=Kt[re];cc(Wt,ht,Q,ot),at.add(Wt)}else cc(Kt,ht,Q,ot),at.add(Kt)}),A=S.pop(),D!==null&&D.renderEnd(),at},this.compileAsync=function(C,Q,ht=null){let at=this.compile(C,Q,ht);return new Promise(ot=>{function Kt(){if(at.forEach(function(re){let qt=se.get(re).currentProgram;(qt===void 0||qt.isReady())&&at.delete(re)}),at.size===0){ot(C);return}setTimeout(Kt,10)}$t.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let wo=null;function lf(C){wo&&wo(C)}function hc(){Xr.stop()}function uc(){Xr.start()}let Xr=new Jm;Xr.setAnimationLoop(lf),typeof self<"u"&&Xr.setContext(self),this.setAnimationLoop=function(C){wo=C,Ct.setAnimationLoop(C),C===null?Xr.stop():Xr.start()},Ct.addEventListener("sessionstart",hc),Ct.addEventListener("sessionend",uc),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;D!==null&&D.renderStart(C,Q);let ht=Ct.enabled===!0&&Ct.isPresenting===!0,at=F!==null&&(O===null||ht)&&F.begin(z,O);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(Q),Q=Ct.getCamera()),C.isScene===!0&&C.onBeforeRender(z,C,Q,O),A=dt.get(C,S.length),A.init(Q),A.state.textureUnits=_e.getTextureUnits(),S.push(A),Ut.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?It.setFromArrayCamera(Q):xt.setFromProjectionMatrix(Ut,tr,Q.reversedDepth),Zt=this.localClippingEnabled,Pt=mt.init(this.clippingPlanes,Zt),I=Dt.get(C,x.length),I.init(),x.push(I),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let re=z.xr.getDepthSensingMesh();re!==null&&ba(re,Q,-1/0,z.sortObjects)}ba(C,Q,0,z.sortObjects),I.finish(),D!==null&&D.updateLights(A.state.lightsArray),z.sortObjects===!0&&I.sort(_t,Bt),ye=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,ye&&q.addToRenderList(I,C),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&mt.beginShadows();let ot=A.state.shadowsArray;if(Lt.render(ot,C,Q),Pt===!0&&mt.endShadows(),(at&&F.hasRenderPass())===!1){let re=I.opaque,Wt=I.transmissive;if(A.setupLights(),Q.isArrayCamera){let qt=Q.cameras;if(Wt.length>0)for(let he=0,Pe=qt.length;he<Pe;he++){let Xe=qt[he];dc(re,Wt,C,Xe)}ye&&q.render(C);for(let he=0,Pe=qt.length;he<Pe;he++){let Xe=qt[he];fc(I,C,Xe,Xe.viewport)}}else Wt.length>0&&dc(re,Wt,C,Q),ye&&q.render(C),fc(I,C,Q)}O!==null&&N===0&&(_e.updateMultisampleRenderTarget(O),_e.updateRenderTargetMipmap(O)),at&&F.end(z),C.isScene===!0&&C.onAfterRender(z,C,Q),Ft.resetDefaultState(),K=-1,nt=null,S.pop(),S.length>0?(A=S[S.length-1],_e.setTextureUnits(A.state.textureUnits),Pt===!0&&mt.setGlobalState(z.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,D!==null&&D.renderEnd()};function ba(C,Q,ht,at){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)ht=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)A.pushLight(C),C.castShadow&&A.pushShadow(C);else if(C.isSprite){let re=Q.isArrayCamera?It:xt;if(!C.frustumCulled||C.intersectsFrustum(re)){at&&Qt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ut);let Wt=W.update(C),qt=C.material;qt.visible&&I.push(C,Wt,qt,ht,Qt.z,null,Q)}}else if(C.isMesh||C.isLine||C.isPoints){let re=Q.isArrayCamera?It:xt;if(!C.frustumCulled||C.intersectsFrustum(re)){let Wt=W.update(C),qt=C.material;if(at&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qt.copy(C.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Qt.copy(Wt.boundingSphere.center)),Qt.applyMatrix4(C.matrixWorld).applyMatrix4(Ut)),Array.isArray(qt)){let he=Wt.groups;for(let Pe=0,Xe=he.length;Pe<Xe;Pe++){let oe=he[Pe],Ke=qt[oe.materialIndex];Ke&&Ke.visible&&I.push(C,Wt,Ke,ht,Qt.z,oe,Q)}}else qt.visible&&I.push(C,Wt,qt,ht,Qt.z,null,Q)}}}let Kt=C.children;for(let re=0,Wt=Kt.length;re<Wt;re++)ba(Kt[re],Q,ht,at)}function fc(C,Q,ht,at){let{opaque:ot,transmissive:Kt,transparent:re}=C;A.setupLightsView(ht),Pt===!0&&mt.setGlobalState(z.clippingPlanes,ht),at&&kt.viewport(ut.copy(at)),ot.length>0&&ci(ot,Q,ht),Kt.length>0&&ci(Kt,Q,ht),re.length>0&&ci(re,Q,ht),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function dc(C,Q,ht,at){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[at.id]===void 0){let oe=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[at.id]=new Ti(1,1,{generateMipmaps:!0,type:oe?pr:zi,minFilter:ls,samples:Math.max(4,we.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let Kt=A.state.transmissionRenderTarget[at.id],re=at.viewport||ut;Kt.setSize(re.z*z.transmissionResolutionScale,re.w*z.transmissionResolutionScale);let Wt=z.getRenderTarget(),qt=z.getActiveCubeFace(),he=z.getActiveMipmapLevel();z.setRenderTarget(Kt),z.getClearColor(lt),yt=z.getClearAlpha(),yt<1&&z.setClearColor(16777215,.5),z.clear(),ye&&q.render(ht);let Pe=z.toneMapping;z.toneMapping=Ur;let Xe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),A.setupLightsView(at),Pt===!0&&mt.setGlobalState(z.clippingPlanes,at),ci(C,ht,at),_e.updateMultisampleRenderTarget(Kt),_e.updateRenderTargetMipmap(Kt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Ke=0,Bn=Q.length;Ke<Bn;Ke++){let yn=Q[Ke],{object:xn,geometry:An,material:le,group:hi}=yn;if(le.side===fi&&xn.layers.test(at.layers)){let ln=le.side;le.side=Qn,le.needsUpdate=!0,pe(xn,ht,at,An,le,hi),le.side=ln,le.needsUpdate=!0,oe=!0}}oe===!0&&(_e.updateMultisampleRenderTarget(Kt),_e.updateRenderTargetMipmap(Kt))}z.setRenderTarget(Wt,qt,he),z.setClearColor(lt,yt),Xe!==void 0&&(at.viewport=Xe),z.toneMapping=Pe}function ci(C,Q,ht){let at=Q.isScene===!0?Q.overrideMaterial:null;for(let ot=0,Kt=C.length;ot<Kt;ot++){let re=C[ot],{object:Wt,geometry:qt,group:he}=re,Pe=re.material;Pe.allowOverride===!0&&at!==null&&(Pe=at),Wt.layers.test(ht.layers)&&pe(Wt,Q,ht,qt,Pe,he)}}function pe(C,Q,ht,at,ot,Kt){D!==null&&ot.isNodeMaterial&&D.setObject(C,ot),C.onBeforeRender(z,Q,ht,at,ot,Kt),C.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ot.onBeforeRender(z,Q,ht,at,C,Kt),ot.transparent===!0&&ot.side===fi&&ot.forceSinglePass===!1?(ot.side=Qn,ot.needsUpdate=!0,z.renderBufferDirect(ht,Q,at,ot,C,Kt),ot.side=Ls,ot.needsUpdate=!0,z.renderBufferDirect(ht,Q,at,ot,C,Kt),ot.side=fi):z.renderBufferDirect(ht,Q,at,ot,C,Kt),C.onAfterRender(z,Q,ht,at,ot,Kt)}function cf(C){let Q=0;for(let ht of C)ht.texture!==null&&Q++;return Q}function Zs(C,Q,ht){Q.isScene!==!0&&(Q=xe);let at=se.get(C),ot=A.state.lights,Kt=A.state.shadowsArray,re=ot.state.version,Wt=tt.getParameters(C,ot.state,Kt,Q,ht,A.state.lightProbeGridArray),qt=tt.getProgramCacheKey(Wt),he=at.programs;at.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Q.environment:null,at.fog=Q.fog;let Pe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;at.envMap=B.get(C.envMap||at.environment,Pe),at.envMapRotation=at.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,he===void 0&&(C.addEventListener("dispose",Fe),he=new Map,at.programs=he,at.programVariants=new Map);let Xe=he.get(qt);if(Xe!==void 0){if(at.currentProgram===Xe&&at.lightsStateVersion===re)return mc(C,Wt),Xe}else Wt.uniforms=tt.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,ht,Wt),C.onBeforeCompile(Wt,z),Xe=tt.acquireProgram(Wt,qt),he.set(qt,Xe),at.uniforms=Wt.uniforms;let oe=at.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(oe.clippingPlanes=mt.uniform),mc(C,Wt),at.needsLights=Sa(C),at.lightsStateVersion=re,at.needsLights&&(oe.ambientLightColor.value=ot.state.ambient,oe.lightProbe.value=ot.state.probe,oe.sunLights.value=ot.state.sun,oe.sunLightShadows.value=ot.state.sunShadow,oe.directionalLights.value=ot.state.directional,oe.directionalLightShadows.value=ot.state.directionalShadow,oe.spotLights.value=ot.state.spot,oe.spotLightShadows.value=ot.state.spotShadow,oe.rectAreaLights.value=ot.state.rectArea,oe.ltc_1.value=ot.state.rectAreaLTC1,oe.ltc_2.value=ot.state.rectAreaLTC2,oe.pointLights.value=ot.state.point,oe.pointLightShadows.value=ot.state.pointShadow,oe.hemisphereLights.value=ot.state.hemi,oe.sunShadowMatrix.value=ot.state.sunShadowMatrix,oe.sunShadowCascade.value=ot.state.sunShadowCascade,oe.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,oe.spotLightMatrix.value=ot.state.spotLightMatrix,oe.spotLightMap.value=ot.state.spotLightMap,oe.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.numLightProbeGrids=cf(A.state.lightProbeGridArray),at.currentProgram=Xe,at.uniformsList=null,Xe}function hf(C,Q,ht,at,ot){let Kt=se.get(C),re=Kt.currentProgram.id+","+at+","+ot,Wt=Kt.programVariants.get(re);return Wt===void 0?(Wt=Zs(C,Q,ht),Kt.programVariants.set(re,Wt)):(Kt.currentProgram=Wt,Kt.uniformsList=null,Kt.outputColorSpace=at,Kt.toneMapping=ot),Wt}function pc(C){if(C.uniformsList===null){let Q=C.currentProgram.getUniforms();C.uniformsList=ho.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function mc(C,Q){let ht=se.get(C);ht.outputColorSpace=Q.outputColorSpace,ht.batching=Q.batching,ht.batchingColor=Q.batchingColor,ht.instancing=Q.instancing,ht.instancingColor=Q.instancingColor,ht.instancingMorph=Q.instancingMorph,ht.skinning=Q.skinning,ht.morphTargets=Q.morphTargets,ht.morphNormals=Q.morphNormals,ht.morphColors=Q.morphColors,ht.morphTargetsCount=Q.morphTargetsCount,ht.numClippingPlanes=Q.numClippingPlanes,ht.numIntersection=Q.numClipIntersection,ht.vertexAlphas=Q.vertexAlphas,ht.vertexTangents=Q.vertexTangents,ht.toneMapping=Q.toneMapping}function uf(C,Q,ht,at,ot){Q.isScene!==!0&&(Q=xe),_e.resetTextureUnits();let Kt=Q.fog,re=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Q.environment:null,Wt=O===null?z.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:je.workingColorSpace,qt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,he=B.get(at.envMap||re,qt),Pe=at.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Xe=!!ht.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),oe=!!ht.morphAttributes.position,Ke=!!ht.morphAttributes.normal,Bn=!!ht.morphAttributes.color,yn=Ur;at.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(yn=z.toneMapping);let xn=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,An=xn!==void 0?xn.length:0,le=se.get(at),hi=A.state.lights;if(Pt===!0&&(Zt===!0||C!==nt)){let bn=C===nt&&at.id===K;mt.setState(at,C,bn)}let ln=!1,Yr=!1;at.version===le.__version?le.needsLights&&le.lightsStateVersion!==hi.state.version||ot.isBatchedMesh&&le.batching===!1||!ot.isBatchedMesh&&le.batching===!0||ot.isBatchedMesh&&le.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&le.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&le.instancing===!1||!ot.isInstancedMesh&&le.instancing===!0||ot.isSkinnedMesh&&le.skinning===!1||!ot.isSkinnedMesh&&le.skinning===!0||ot.isInstancedMesh&&le.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&le.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&le.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&le.instancingMorph===!1&&ot.morphTexture!==null||le.envMap!==he||at.fog===!0&&le.fog!==Kt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==mt.numPlanes||le.numIntersection!==mt.numIntersection)||le.vertexAlphas!==Pe||le.vertexTangents!==Xe||le.morphTargets!==oe||le.morphNormals!==Ke||le.morphColors!==Bn||le.morphTargetsCount!==An||le.numLightProbeGrids!==cf(A.state.lightProbeGridArray)?ln=!0:(le.outputColorSpace!==Wt||le.toneMapping!==yn)&&(Yr=!0):(ln=!0,le.__version=at.version);let Zn=le.currentProgram;(ln===!0||Yr===!0)&&(Zn=Yr===!0?hf(at,Q,ot,Wt,yn):Zs(at,Q,ot),D&&at.isNodeMaterial&&D.onUpdateProgram(at,Zn,le));let Js=!1,Tr=!1,Ar=!1,nn=Zn.getUniforms(),qn=le.uniforms;if(kt.useProgram(Zn.program)&&(Js=!0,Tr=!0,Ar=!0),at.id!==K&&(K=at.id,Tr=!0),Js||nt!==C){kt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),nn.setValue(J,"projectionMatrix",C.projectionMatrix),nn.setValue(J,"viewMatrix",C.matrixWorldInverse);let zn=nn.map.cameraPosition;zn!==void 0&&zn.setValue(J,ge.setFromMatrixPosition(C.matrixWorld)),we.logarithmicDepthBuffer&&nn.setValue(J,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&nn.setValue(J,"isOrthographic",C.isOrthographicCamera===!0),nt!==C&&(nt=C,Tr=!0,Ar=!0)}if(le.needsLights&&(hi.state.sunShadowMap.length>0&&nn.setValue(J,"sunShadowMap",hi.state.sunShadowMap,_e),hi.state.directionalShadowMap.length>0&&nn.setValue(J,"directionalShadowMap",hi.state.directionalShadowMap,_e),hi.state.spotShadowMap.length>0&&nn.setValue(J,"spotShadowMap",hi.state.spotShadowMap,_e),hi.state.pointShadowMap.length>0&&nn.setValue(J,"pointShadowMap",hi.state.pointShadowMap,_e)),ot.isSkinnedMesh){nn.setOptional(J,ot,"bindMatrix"),nn.setOptional(J,ot,"bindMatrixInverse");let bn=ot.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),nn.setValue(J,"boneTexture",bn.boneTexture,_e))}ot.isBatchedMesh&&(nn.setOptional(J,ot,"batchingTexture"),nn.setValue(J,"batchingTexture",ot._matricesTexture,_e),nn.setOptional(J,ot,"batchingIdTexture"),nn.setValue(J,"batchingIdTexture",ot._indirectTexture,_e),nn.setOptional(J,ot,"batchingColorTexture"),ot._colorsTexture!==null&&nn.setValue(J,"batchingColorTexture",ot._colorsTexture,_e));let Oi=ht.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&gt.update(ot,ht,Zn),(Tr||le.receiveShadow!==ot.receiveShadow)&&(le.receiveShadow=ot.receiveShadow,nn.setValue(J,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Q.environment!==null&&(qn.envMapIntensity.value=Q.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=nb()),Tr){if(nn.setValue(J,"toneMappingExposure",z.toneMappingExposure),le.needsLights&&Ro(qn,Ar),Kt&&at.fog===!0&&At.refreshFogUniforms(qn,Kt),At.refreshMaterialUniforms(qn,at,vt,wt,A.state.transmissionRenderTarget[C.id]),le.needsLights&&le.numLightProbeGrids>0){let bn=b,zn=0;for(let Jn of A.state.lightProbeGridArray)Jn.texture!==null&&(bn.textures[zn]=Jn.texture,bn.min[zn]=Jn.boundingBox.min,bn.max[zn]=Jn.boundingBox.max,bn.resolution[zn]=Jn.resolution,zn++);for(let Jn in bn)bn[Jn].length=zn;qn.probesSH.value=bn.textures,qn.probesMin.value=bn.min,qn.probesMax.value=bn.max,qn.probesResolution.value=bn.resolution}ho.upload(J,pc(le),qn,_e)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ho.upload(J,pc(le),qn,_e),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&nn.setValue(J,"center",ot.center),nn.setValue(J,"modelViewMatrix",ot.modelViewMatrix),nn.setValue(J,"normalMatrix",ot.normalMatrix),nn.setValue(J,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){let bn=at.uniformsGroups;for(let zn=0,Jn=bn.length;zn<Jn;zn++){let gc=bn[zn];fe.update(gc,Zn),fe.bind(gc,Zn)}}return Zn}function Ro(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.sunLights.needsUpdate=Q,C.sunLightShadows.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function Sa(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,Q,ht){let at=se.get(C);at.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),se.get(C.texture).__webglTexture=Q,se.get(C.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ht,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Q){let ht=se.get(C);ht.__webglFramebuffer=Q,ht.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(C,Q=0,ht=0){O=C,Z=Q,N=ht;let at=null,ot=!1,Kt=!1;if(C){let Wt=se.get(C);if(Wt.__useDefaultFramebuffer!==void 0){kt.bindFramebuffer(J.FRAMEBUFFER,Wt.__webglFramebuffer),ut.copy(C.viewport),Rt.copy(C.scissor),ee=C.scissorTest,kt.viewport(ut),kt.scissor(Rt),kt.setScissorTest(ee),K=-1;return}else if(Wt.__webglFramebuffer===void 0)_e.setupRenderTarget(C);else if(Wt.__hasExternalTextures)_e.rebindTextures(C,se.get(C.texture).__webglTexture,se.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Pe=C.depthTexture;if(Wt.__boundDepthTexture!==Pe){if(Pe!==null&&se.has(Pe)&&(C.width!==Pe.image.width||C.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(C)}}let qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Kt=!0);let he=se.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(he[Q])?at=he[Q][ht]:at=he[Q],ot=!0):C.samples>0&&_e.useMultisampledRTT(C)===!1?at=se.get(C).__webglMultisampledFramebuffer:Array.isArray(he)?at=he[ht]:at=he,ut.copy(C.viewport),Rt.copy(C.scissor),ee=C.scissorTest}else ut.copy(ue).multiplyScalar(vt).floor(),Rt.copy(be).multiplyScalar(vt).floor(),ee=Ie;if(ht!==0&&(at=L),kt.bindFramebuffer(J.FRAMEBUFFER,at)&&kt.drawBuffers(C,at),kt.viewport(ut),kt.scissor(Rt),kt.setScissorTest(ee),ot){let Wt=se.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Wt.__webglTexture,ht)}else if(Kt){let Wt=Q;for(let qt=0;qt<C.textures.length;qt++){let he=se.get(C.textures[qt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+qt,he.__webglTexture,ht,Wt)}}else if(C!==null&&ht!==0){let Wt=se.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Wt.__webglTexture,ht)}K=-1};function qs(C){let Q=se.get(C);return(Q.__readFormat!==C.format||Q.__readType!==C.type)&&(Q.__readFormat=C.format,Q.__readType=C.type,Q.__formatReadable=we.textureFormatReadable(C.format),Q.__typeReadable=we.textureTypeReadable(C.type)),Q}this.readRenderTargetPixels=function(C,Q,ht,at,ot,Kt,re,Wt=0){if(!(C&&C.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&re!==void 0&&(qt=qt[re],Array.isArray(qt)&&(qt=qt[0])),qt){kt.bindFramebuffer(J.FRAMEBUFFER,qt);try{let he=C.textures[Wt],Pe=he.format,Xe=he.type;C.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Wt);let oe=qs(he);if(oe.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-at&&ht>=0&&ht<=C.height-ot&&J.readPixels(Q,ht,at,ot,Nt.convert(Pe),Nt.convert(Xe),Kt)}finally{let he=O!==null?se.get(O).__webglFramebuffer:null;kt.bindFramebuffer(J.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(C,Q,ht,at,ot,Kt,re,Wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=se.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&re!==void 0&&(qt=qt[re],Array.isArray(qt)&&(qt=qt[0])),qt)if(Q>=0&&Q<=C.width-at&&ht>=0&&ht<=C.height-ot){kt.bindFramebuffer(J.FRAMEBUFFER,qt);let he=C.textures[Wt],Pe=he.format,Xe=he.type;C.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Wt);let oe=qs(he);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ke),J.bufferData(J.PIXEL_PACK_BUFFER,Kt.byteLength,J.STREAM_READ),J.readPixels(Q,ht,at,ot,Nt.convert(Pe),Nt.convert(Xe),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Bn=O!==null?se.get(O).__webglFramebuffer:null;kt.bindFramebuffer(J.FRAMEBUFFER,Bn);let yn=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await mm(J,yn,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ke),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Kt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Ke),J.deleteSync(yn),Kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Q=null,ht=0){let at=Math.pow(2,-ht),ot=Math.floor(C.image.width*at),Kt=Math.floor(C.image.height*at),re=Q!==null?Q.x:0,Wt=Q!==null?Q.y:0;_e.setTexture2D(C,0),J.copyTexSubImage2D(J.TEXTURE_2D,ht,0,0,re,Wt,ot,Kt),kt.unbindTexture()},this.copyTextureToTexture=function(C,Q,ht=null,at=null,ot=0,Kt=0){let re,Wt,qt,he,Pe,Xe,oe,Ke,Bn,yn=C.isCompressedTexture?C.mipmaps[Kt]:C.image;if(ht!==null)re=ht.max.x-ht.min.x,Wt=ht.max.y-ht.min.y,qt=ht.isBox3?ht.max.z-ht.min.z:1,he=ht.min.x,Pe=ht.min.y,Xe=ht.isBox3?ht.min.z:0;else{let nn=Math.pow(2,-ot);re=Math.floor(yn.width*nn),Wt=Math.floor(yn.height*nn),C.isDataArrayTexture?qt=yn.depth:C.isData3DTexture?qt=Math.floor(yn.depth*nn):qt=1,he=0,Pe=0,Xe=0}at!==null?(oe=at.x,Ke=at.y,Bn=at.z):(oe=0,Ke=0,Bn=0);let xn=Nt.convert(Q.format),An=Nt.convert(Q.type),le;Q.isData3DTexture?(_e.setTexture3D(Q,0),le=J.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(_e.setTexture2DArray(Q,0),le=J.TEXTURE_2D_ARRAY):(_e.setTexture2D(Q,0),le=J.TEXTURE_2D),kt.activeTexture(J.TEXTURE0),kt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Q.flipY),kt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),kt.pixelStorei(J.UNPACK_ALIGNMENT,Q.unpackAlignment);let hi=kt.getParameter(J.UNPACK_ROW_LENGTH),ln=kt.getParameter(J.UNPACK_IMAGE_HEIGHT),Yr=kt.getParameter(J.UNPACK_SKIP_PIXELS),Zn=kt.getParameter(J.UNPACK_SKIP_ROWS),Js=kt.getParameter(J.UNPACK_SKIP_IMAGES);kt.pixelStorei(J.UNPACK_ROW_LENGTH,yn.width),kt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,yn.height),kt.pixelStorei(J.UNPACK_SKIP_PIXELS,he),kt.pixelStorei(J.UNPACK_SKIP_ROWS,Pe),kt.pixelStorei(J.UNPACK_SKIP_IMAGES,Xe);let Tr=C.isDataArrayTexture||C.isData3DTexture,Ar=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){let nn=se.get(C),qn=se.get(Q),Oi=se.get(nn.__renderTarget),bn=se.get(qn.__renderTarget);kt.bindFramebuffer(J.READ_FRAMEBUFFER,Oi.__webglFramebuffer),kt.bindFramebuffer(J.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let zn=0;zn<qt;zn++)Tr&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,se.get(C).__webglTexture,ot,Xe+zn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,se.get(Q).__webglTexture,Kt,Bn+zn)),J.blitFramebuffer(he,Pe,he+re,Pe+Wt,oe,Ke,oe+re,Ke+Wt,J.DEPTH_BUFFER_BIT,J.NEAREST);kt.bindFramebuffer(J.READ_FRAMEBUFFER,null),kt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ot!==0||C.isRenderTargetTexture||se.has(C)){let nn=se.get(C),qn=se.get(Q);kt.bindFramebuffer(J.READ_FRAMEBUFFER,k),kt.bindFramebuffer(J.DRAW_FRAMEBUFFER,V);for(let Oi=0;Oi<qt;Oi++)Tr?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,nn.__webglTexture,ot,Xe+Oi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,nn.__webglTexture,ot),Ar?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,qn.__webglTexture,Kt,Bn+Oi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,qn.__webglTexture,Kt),ot!==0?J.blitFramebuffer(he,Pe,he+re,Pe+Wt,oe,Ke,oe+re,Ke+Wt,J.COLOR_BUFFER_BIT,J.NEAREST):Ar?J.copyTexSubImage3D(le,Kt,oe,Ke,Bn+Oi,he,Pe,re,Wt):J.copyTexSubImage2D(le,Kt,oe,Ke,he,Pe,re,Wt);kt.bindFramebuffer(J.READ_FRAMEBUFFER,null),kt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ar?C.isDataTexture||C.isData3DTexture?J.texSubImage3D(le,Kt,oe,Ke,Bn,re,Wt,qt,xn,An,yn.data):Q.isCompressedArrayTexture?J.compressedTexSubImage3D(le,Kt,oe,Ke,Bn,re,Wt,qt,xn,yn.data):J.texSubImage3D(le,Kt,oe,Ke,Bn,re,Wt,qt,xn,An,yn):C.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Kt,oe,Ke,re,Wt,xn,An,yn.data):C.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Kt,oe,Ke,yn.width,yn.height,xn,yn.data):J.texSubImage2D(J.TEXTURE_2D,Kt,oe,Ke,re,Wt,xn,An,yn);kt.pixelStorei(J.UNPACK_ROW_LENGTH,hi),kt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ln),kt.pixelStorei(J.UNPACK_SKIP_PIXELS,Yr),kt.pixelStorei(J.UNPACK_SKIP_ROWS,Zn),kt.pixelStorei(J.UNPACK_SKIP_IMAGES,Js),Kt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&J.generateMipmap(le),kt.unbindTexture()},this.initRenderTarget=function(C){se.get(C).__webglFramebuffer===void 0&&_e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?_e.setTextureCube(C,0):C.isData3DTexture?_e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?_e.setTexture2DArray(C,0):_e.setTexture2D(C,0),kt.unbindTexture()},this.resetState=function(){Z=0,N=0,O=null,kt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=je._getDrawingBufferColorSpace(t),e.unpackColorSpace=je._getUnpackColorSpace()}};var Nl=new j;function sr(n,t,e,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Nl.copy(t),Nl[i]=0,Nl.normalize();let c=.5*a/(a+o),h=1-Nl.angleTo(n)/l;return Math.sign(Nl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Tu=class n extends jn{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new j,c=new j,h=new j(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,y=new j,g=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*s,d[m+1]=h.y*Math.sign(l.y)+c.y*s,d[m+2]=h.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),u[_+0]=sr(y,c,"z","y",s,i),u[_+1]=1-sr(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),u[_+0]=1-sr(y,c,"z","y",s,i),u[_+1]=1-sr(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),u[_+0]=1-sr(y,c,"x","z",s,t),u[_+1]=sr(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),u[_+0]=1-sr(y,c,"x","z",s,t),u[_+1]=1-sr(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),u[_+0]=1-sr(y,c,"x","y",s,t),u[_+1]=1-sr(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),u[_+0]=sr(y,c,"x","y",s,t),u[_+1]=1-sr(y,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function po(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Sn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in s){let d=og(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let y=0;y<a[h].length;++y)u.push(a[h][y][f]);let p=og(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function og(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new Fn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);o.setComponent(f+d,p,y)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}var qe=(n,t,e)=>new j(n,t,e),Yt=(n,t={})=>new Yn(Object.assign({color:n,roughness:.62,metalness:0},t)),Me=(n,t,e,i=0,r=0,s=0)=>new jn(n,t,e).translate(i,r,s),ct=(n,t,e,i=.04)=>new Tu(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),it=(n,t,e,i=16)=>new _n(n,t,e,i);function E(n,t,e,i=0,r=0,s=0,a=0,o=0,l=0){let c=new ie(t,e);return c.position.set(i,r,s),c.rotation.set(a,o,l),n.add(c),c}function Ye(n){let t=new as;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function We(n,t,e=.05){return new aa(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Ri(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let s=new ra(r);return s.colorSpace=ui,s.anisotropy=4,i&&(s.wrapS=s.wrapT=Ya),s}function lg(n,t){let e=n.attributes.position,i=n.attributes.normal,r=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let a=Math.abs(i.getX(s)),o=Math.abs(i.getY(s)),l=Math.abs(i.getZ(s)),c=e.getX(s),h=e.getY(s),d=e.getZ(s),f,u;l>=a&&l>=o?(f=c,u=h):o>=a?(f=c,u=d):(f=d,u=h),r[s*2]=f*t,r[s*2+1]=u*t}return n.setAttribute("uv",new Fn(r,2)),n}function ve(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(t.clone().multiply(r.matrixWorld)),e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(s),r.geometry.dispose()});let i=new bt;return e.forEach((r,s)=>{let a=po(r);s.userData.kutuUv&&lg(a,s.userData.kutuUv);let o=new ie(a,s);o.castShadow=!s.transparent,o.receiveShadow=!s.transparent,i.add(o)}),i}function di(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var G={celik:Yt(7370879,{roughness:.42,metalness:.45}),koyu:Yt(3883335,{roughness:.6,metalness:.25}),siyah:Yt(1908771,{roughness:.8}),lastik:Yt(2369322,{roughness:.92}),krom:Yt(11450044,{roughness:.35,metalness:.6}),pirinc:Yt(13279562,{roughness:.42,metalness:.5}),isin:Yt(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Yt(15327156,{roughness:.35}),stop:Yt(10238768,{roughness:.4}),kirmizi:Yt(11883066),bez:Yt(8024137,{roughness:.95}),beyaz:Yt(14015198,{roughness:.5}),pervane:new En({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})};function cg(n){let t=Yt(14263420,{roughness:.8}),e=Yt(6057794,{roughness:.9}),i=Yt(4082736,{roughness:.9}),r=Yt(13066795,{roughness:.6}),s=Math.PI,a=new bt,o=new bt,l=(y,g=1,m=1,_=1)=>new dn(y,18,12).scale(g,m,_),c=new bt;E(c,ct(.5,.62,.32,.12),e,0,1.18,0),E(c,ct(.54,.4,.38,.1),i,0,1.24,0),E(c,ct(.52,.09,.36,.03),G.koyu,0,.92,0),[-.15,0,.15].forEach(y=>E(c,ct(.11,.13,.07,.02),e,y,1.08,-.2)),E(c,ct(.4,.44,.22,.08),r,0,1.26,.28),E(c,it(.07,.07,.44,12),i,0,1.53,.28,0,0,s/2),E(c,it(.08,.09,.12,12),t,0,1.52,0),E(c,l(.19,1,1.08,1),t,0,1.71,-.01),E(c,new dn(.245,20,10,0,s*2,0,s*.54).scale(1,.95,1.06),e,0,1.75,.01),E(c,it(.262,.268,.04,22),i,0,1.74,.01),E(c,ct(.3,.1,.06,.03),G.koyu,0,1.83,-.22,.3),E(c,ct(.24,.06,.03,.02),G.isin,0,1.835,-.253,.3),[-1,1].forEach(y=>E(c,l(.024),G.siyah,y*.07,1.69,-.185)),E(c,l(.03,.9,.8,1),t,0,1.645,-.2),o.add(ve(c));let h=new bt;h.position.set(0,1.36,0);let d=new bt,f=(y,g,m,_,T,b,I,A)=>{let x=qe(_-y,T-g,b-m),S=new ie(new er(I,x.length(),4,10),A);S.position.set((y+_)/2,(g+T)/2,(m+b)/2),S.quaternion.setFromUnitVectors(qe(0,1,0),x.normalize()),d.add(S)};f(.3,0,0,.3,-.26,-.12,.085,e),f(.3,-.26,-.12,.14,-.1,-.36,.07,e),E(d,l(.075),G.koyu,.13,-.09,-.38),f(-.3,0,0,-.26,-.2,-.28,.085,e),f(-.26,-.2,-.28,.02,-.1,-.62,.07,e),E(d,l(.075),G.koyu,.04,-.09,-.64),E(d,ct(.12,.17,.62,.04),G.koyu,.1,.02,-.46),E(d,ct(.13,.05,.44,.02),r,.1,.12,-.44),E(d,it(.045,.045,.34,14),G.celik,.1,.03,-.92,s/2),E(d,it(.065,.065,.09,14),r,.1,.03,-1.08,s/2),E(d,it(.085,.085,.22,14),G.isin,.1,.2,-.36,s/2),h.add(ve(d)),o.add(h),a.add(o);let u=[-1,1].map(y=>{let g=new bt,m=new bt;return g.position.set(y*.14,.9,0),E(m,ct(.2,.62,.24,.08),e,0,-.32,0),E(m,ct(.17,.13,.08,.03),i,0,-.4,-.12),E(m,ct(.22,.26,.26,.06),G.siyah,0,-.7,0),E(m,ct(.22,.13,.38,.05),G.siyah,0,-.83,-.06),g.add(ve(m)),a.add(g),g});a.scale.setScalar(1.3),a.visible=!1,n.add(a);let p=new ie(new ir(1.1,1.24,40),new En({color:15317306,transparent:!0,opacity:.9,depthTest:!1}));return p.renderOrder=8,p.visible=!1,p.castShadow=!1,n.add(p),{g:a,ciz(y,g,m,_,T,b,I,A){a.visible=!0;let x=Math.sin(T),S=Math.min(1,b/3);a.position.set(y,g+Math.abs(Math.cos(T))*.05*S,m),a.rotation.y=_,u[0].rotation.x=x*.75*S,u[1].rotation.x=-x*.75*S,o.rotation.x=-.1*S,h.rotation.x=A+I*.12,h.position.z=I*.1},ucu(y){return a.updateMatrixWorld(!0),h.localToWorld(y.set(.1,.03,-1.15))},halka(y,g){p.visible=!!y,y&&(p.position.set(y.x,y.y,y.z+.4),p.scale.setScalar(y.r),p.material.color.set(g?15317306:12174023))},sakla(){a.visible=p.visible=!1}}}var Au=class extends Nr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new jn;t.deleteAttribute("uv");let e=new Yn({side:Qn}),i=new Yn,r=new vl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ie(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ai(t,i,6),o=new Rn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ie(t,mo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ie(t,mo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ie(t,mo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ie(t,mo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ie(t,mo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new ie(t,mo(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function mo(n){return new wi({color:0,emissive:16777215,emissiveIntensity:n})}var hg={t1:{r:["#EDF2F5","#C9D3DA","#74838E","#94A3AD"]},t2:{r:["#DDBF86","#B98F55","#6E5130","#8E6A3C"]},t3:{r:["#6E9A86","#3F6B5B","#1F3D36","#2F5348"]},t4:{r:["#7A8793","#4B5763","#252D35","#36424D"]},t5:{r:["#8C5A48","#5E3A31","#2E1D1A","#40302D"]}},ug=[null,[[-.62,-.7],[-.34,-1],[.1,-.96],[.74,-.16],[.74,.16],[.1,.96],[-.34,1],[-.62,.7]],[[-.86,-.6],[-.52,-.88],[.18,-.92],[.6,-.4],[.6,.4],[.18,.92],[-.52,.88],[-.86,.6]],[[-.56,-.5],[-.28,-.98],[.26,-.98],[.56,-.5],[.56,.5],[.26,.98],[-.28,.98],[-.56,.5]],[[-.8,-.96],[-.46,-1.14],[.3,-.84],[.82,-.2],[.82,.2],[.3,.84],[-.46,1.14],[-.8,.96]],[[-.74,-.98],[-.4,-1.2],[.3,-1.2],[.68,-.62],[.68,.62],[.3,1.2],[-.4,1.2],[-.74,.98]]],Ci=Yt(12083502,{roughness:.55}),da=Yt(13081141,{roughness:.6}),$d=Yt(7244953,{roughness:.2,metalness:.4}),JA=Yt(9069112,{roughness:.9}),Ki=Yt(13607482,{roughness:.35,metalness:.6}),Qe=Math.PI,si=[-1,1];function fg(n,t,e){let{eg0:i,g:r,q:s,kule:a,ic:o,E:l,on:c,ar:h,yb:d,yt:f,hh:u,tw:p,th:y,e2:g,B:m,gv:_}=n,T=e||{},b=[],I=n.ex,A=l+.06+I,x=(D,L,k,V,Z,N=0)=>{E(D,it(Z,Z*.8,Z*1.1,16),G.siyah,L,k,V,0,0,-Qe/2+N),E(D,it(Z*.84,Z*.84,.03,16),G.far,L+Z*.56*Math.cos(N),k+Z*.56*Math.sin(N),V,0,0,-Qe/2+N)},S=(D,L,k,V,Z,N,O)=>{let K=new bt;Z(K);let nt=ve(K);return nt.position.set(L,k,V),D.add(nt),b.push([nt,N,O||"y"]),nt},F=0;if(t===1&&(si.forEach(D=>{T.db||E(r,We(Ye([[0,0],[.7,0],[.95,.12],[1.12,.36],[1.06,.39],[.9,.18],[.68,.07],[0,.07]]),.34,.02),Ci,c-.2,.04,D*(l-.95)),T.db||E(r,it(.035,.035,.6,10),G.krom,c+.16,.34,D*(l-.95),0,0,.5),E(r,ct(1.7,.05,.12,.02),Ci,-.35,f+.12,D*(l-.1)),E(r,ct(1.7,.05,.12,.02),Ci,-.35,f+.12,D*(l-.26)),[-.6,.6].forEach(L=>E(r,ct(.08,.16,.4,.02),G.siyah,-.35+L,f+.08,D*(l-.18))),[0,1,2].forEach(L=>E(s,ct(.3,.035,.02,.005),G.siyah,p*(.02+L*.05),y*(.5+L*.12),D*g*(.99-L*.05),D*-.3,0,.9))}),E(s,We(Ye([[0,0],[.5,0],[.32,.26],[0,.26]]),g*.9,.03),m.koyu,-p*.08,y-.02,g*.12),E(s,ct(.03,.14,g*.72,.01),$d,p*.29,y+.13,g*.12,0,0,.6),[-.5,.5].forEach(D=>E(r,it(.13,.13,.5,16),G.krom,h-.04,d+u*.9,D*l*.6,Qe/2,0,0))),t===2){si.forEach(V=>{for(let Z=0;Z<4;Z++)E(r,ct(.34,.46,.17,.04),Z%2?Ci:m.acik,h+.6+Z*.42,d+.3,V*(A+.02)),E(r,it(.04,.04,.07,8),G.siyah,h+.7+Z*.42,d+.56,V*(A+.02));E(r,ct(2.4,.05,.05,.01),G.koyu,h+1.2,d+.3,V*(A+.13)),E(r,We(Ye([[0,0],[1.1,0],[.9,-.42],[.1,-.42]]),.05,.01),m.koyu,c-1.3,d-.02,V*(A+.05))});let D=-p*.72,L=y*.8,k=2.2;for(let V=0;V<6;V++){let Z=.17-V*.017,N=.34;E(s,ct(N,Z*2,Z*2.2,.05),V%2?m.koyu:m.ana,D+Math.cos(k)*N/2,L+Math.sin(k)*N/2,0,0,0,k),E(s,it(Z*.95,Z*.95,Z*2.5,12),G.koyu,D,L,0,Qe/2),D+=Math.cos(k)*N,L+=Math.sin(k)*N,k-=.46}E(s,new Mn(.09,.34,12),G.krom,D+.12,L-.06,0,0,0,-Qe/2-.5),E(s,ct(.2,.16,.26,.03),G.siyah,D-.02,L+.05,0),x(s,D+.1,L+.08,0,.07),F=1.1,E(s,it(.15,.15,g*1.5,12),G.bez,-p*.9,.36,0,Qe/2)}t===3&&(si.forEach(D=>{E(r,new er(.2,2.9,6,16).rotateZ(Qe/2),m.acik,-.1,d+.3,D*(A+.02)),[-1.1,0,1.1].forEach(L=>E(r,it(.212,.212,.07,18),G.koyu,-.1+L,d+.3,D*(A+.02),0,0,Qe/2)),E(r,new Vn(.3,.05,8,24),G.koyu,h-.3,.62,D*l*.5,0,Qe/2,0),E(r,ct(.34,.07,.07,.02),G.celik,h-.16,.62,D*l*.5),S(o,h-.3,.62,D*l*.5,L=>{E(L,it(.06,.03,.14,12),G.pirinc,-.02,0,0,0,0,Qe/2);for(let k=0;k<3;k++){let V=k*2.0944;E(L,ct(.03,.24,.13,.01),G.pirinc,0,Math.cos(V)*.14,Math.sin(V)*.14,V,.5,0)}},1,"yol");for(let L=0;L<5;L++)E(r,new Mn(.06,.2,8),G.beyaz,c-.02-L*.02,d-.02,D*(.18+L*.24),0,0,Qe);E(s,new dn(.17,16,12),m.koyu,p*.36,y*.96,D*g*.5),E(s,new dn(.1,14,10),da,p*.42,y*1,D*g*.54)}),E(r,ct(.07,.62,2*l-.2,.03),m.koyu,c-.55,f+.1,0,0,0,.42),[-.5,0,.5].forEach(D=>E(r,ct(.05,.5,.07,.01),G.koyu,c-.49,f+.1,D*l,0,0,.42)),E(s,it(.09,.09,1.3,14),m.koyu,-p*.5,y+.5,-g*.62),E(s,it(.09,.09,.34,14),m.koyu,-p*.43,y+1.14,-g*.62,0,0,Qe/2),E(s,new Vn(.17,.05,8,18),Ci,-p*.62,y*.5,g*.7,0,Qe/2,0),F=1.2),t===4&&(si.forEach(D=>{E(s,We(Ye([[-.5,0],[.5,0],[.1,.5],[-.5,.62]]),.07,.02),m.ana,-p*.42,y*.8,D*g*1,D*.5,0,0),E(s,ct(.5,.05,.09,.01),Ci,-p*.44,y*.8+.5,D*(g*1+.27),D*.5,0,0),E(s,ct(.95,.36,.34,.05),m.koyu,p*0,y*.48,D*(g*1+.2)),[-.08,.08].forEach(L=>[-.08,.08].forEach(k=>{E(s,it(.06,.06,.04,12),G.siyah,p*0+.49,y*.48+L,D*(g*1+.2)+k,0,0,Qe/2),E(s,new Mn(.05,.12,12),Ci,p*0+.53,y*.48+L,D*(g*1+.2)+k,0,0,-Qe/2)})),E(r,We(Ye([[0,0],[.9,0],[.55,.42],[0,.42]]),.5,.04),m.koyu,h+.15,f-.02,D*l*.6),E(r,ct(.05,.26,.38,.02),G.siyah,h+.88,f+.16,D*l*.6,0,0,.7)}),E(s,new dn(.34,20,14,0,7,0,1.6).scale(1.5,.75,1),$d,p*.22,y-.02,0),E(s,ct(.95,.03,.05,.01),G.koyu,p*.22,y+.23,0),[0,1,2,3].forEach(D=>E(r,ct(.44,.05,.16,.01),da,c-i*.5+.03,d+u*.5,(D-1.5)*.52,0,0,-Math.atan2(u,i))),F=.5),t===5&&(si.forEach(D=>{let L=p*.4,k=y*.95,V=2.5;for(let Z=0;Z<5;Z++){let N=.12-Z*.021;E(s,it(N*.8,N,.28,14),Z>2?Ki:G.koyu,L+Math.cos(V)*.13,k+Math.sin(V)*.13,D*g*.7,0,0,V-Qe/2),E(s,new dn(N*.98,12,8),Z>2?Ki:G.koyu,L,k,D*g*.7),L+=Math.cos(V)*.26,k+=Math.sin(V)*.26,V-=.3}for(let Z=0;Z<3;Z++)E(s,We(Ye([[-.2,0],[.22,0],[-.16,.42-Z*.05]]),.09,.02),Ki,-p*.2-Z*.36,y*.9,D*g*.8,D*.35,0,0);E(r,We(Ye([[0,0],[.75,-.1],[.95,.16],[.6,.3],[0,.42]]),.28,.05),m.koyu,c-.35,d-.32,D*(l-.62)),[.35,.6,.82].forEach((Z,N)=>E(r,new Mn(.065,.24,8),G.beyaz,c-.35+Z,d-.02-N*.05,D*(l-.62))),x(r,c-i*.6,d+u*.72,D*l*.44,.13,.5),[0,.24].forEach(Z=>{E(r,it(.1,.1,.8,14),G.koyu,h+.26+Z,f+.32,D*(l-.2)),E(r,it(.125,.125,.12,14),Ki,h+.26+Z,f+.68,D*(l-.2))});for(let Z=0;Z<4;Z++)E(r,We(Ye([[-.26,0],[.26,0],[.2,-.5],[0,-.66],[-.2,-.5]]),.08,.02),Z%2?m.ana:m.koyu,h+.7+Z*.95,d+.12,D*(A+.1))}),E(r,it(.08,.1,.4,12),da,h+.5,f+.2,0),E(r,ct(1,.12,.12,.02),da,h+.1,f+.44,0,0,0,-.35),E(r,it(.02,.02,.5,6),G.siyah,h-.34,f+.34,0),E(r,new Vn(.08,.025,8,14,4.6),G.celik,h-.34,f+.06,0),F=.7);let z=null;if(T.db){let D=new bt,L=2*A+.34,k=c+.62-(c-.35),V=T.db,Z=[[.1,0],[.02,.3],[0,.55],[.06,.82],[.14,.98],[.2,.96],[.12,.8],[.07,.55],[.09,.3],[.18,.02]];if(E(D,We(Ye(Z.map(([N,O])=>[N+.1,O])),L,.015),V>2?m.ana:G.celik,k,-.36,0),E(D,ct(.09,.1,L,.02),G.krom,k+.22,-.34,0),si.forEach(N=>{E(D,ct(k+.1,.13,.13,.03),m.koyu,k/2,-.06,N*(l-.62)),E(D,it(.1,.1,.2,14),G.koyu,0,-.06,N*(l-.62),Qe/2)}),[-.36,0,.36].forEach(N=>E(D,ct(.07,.8,.09,.02),m.koyu,k+.08,.08,N*L)),V>1){si.forEach(O=>{E(D,it(.065,.065,.5,12),da,k*.35,.18,O*(l-.62),0,0,-1.1),E(D,it(.038,.038,.55,12),G.krom,k*.66,.04,O*(l-.62),0,0,-1.1)});let N=9;for(let O=0;O<N;O++)E(D,We(Ye([[0,0],[.24,-.06],[.24,-.02],[.02,.14]]),.13,.015),G.krom,k+.2,-.34,(O/(N-1)-.5)*(L-.2));for(let O=0;O<6;O++)E(D,ct(.03,.12,L/12,.005),O%2?G.siyah:da,k+.27,.56,(O-2.5)*L/6)}V>2&&(si.forEach(N=>{E(D,We(Ye(Z.map(([O,K])=>[O+.1,K*1.06])),.6,.015),m.koyu,k+.14,-.38,N*(L/2+.22),0,N*-.55,0),x(D,k+.16,.78,N*L*.3,.11),E(D,ct(.05,.05,.5,.01),Ki,k+.3,.63,N*L*.16),E(D,We(Ye([[0,0],[.5,-.05],[0,.22]]),.12,.02),Ki,k+.2,.1,N*L*.26)}),E(D,ct(.05,.3,L*.5,.01),G.koyu,k+.2,.75,0),[-2,-1,0,1,2].forEach(N=>E(D,ct(.07,.22,.05,.01),G.krom,k+.21,.75,N*L*.1))),z=ve(D),z.position.set(c-.35,.5,0),o.add(z)}if(T.zh){let D=T.zh,L=d+.16,k=7,V=(n.L-.9)/k;si.forEach(N=>{let O=N*(A+(t===2||t===3?.27:.13));if(D===1){for(let K=0;K<4;K++)E(r,ct(n.L-.7,.045,.045,.01),G.celik,0,L+K*.13,O);for(let K=0;K<6;K++)E(r,ct(.05,.5,.06,.01),G.koyu,h+.5+K*(n.L-1)/5,L+.2,O-N*.03)}else for(let K=0;K<k;K++)for(let nt=0;nt<2;nt++){let ut=h+.45+(K+.5)*V;E(r,ct(V-.05,.25,.13,.03),D>2&&(K+nt)%2?m.acik:m.koyu,ut,L+.02+nt*.28,O,N*-.12,0,0),D>2?E(r,ct(V-.16,.04,.03,.01),Ki,ut,L+.02+nt*.28,O+N*.07,N*-.12,0,0):E(r,it(.025,.025,.03,8),G.celik,ut,L+.02+nt*.28,O+N*.07,Qe/2)}for(let K=0;K<2+D;K++)E(s,ct(.28,.2,.13,.03),D>2?m.acik:m.koyu,p*.3-K*.31,y*.36,N*(g*(t===4?.9:.86+K*.055)+.14),0,N*(K<1?.75:0),0)});let Z=5;for(let N=0;N<Z;N++)E(r,ct(.3,.11,l*.34,.03),D>2?m.acik:G.koyu,c-i*.46+.02,d+u*.46,(N-2)*l*.37,0,0,-Math.atan2(u,i));if(D>1)for(let N=0;N<7;N++)E(r,ct(.04,u*.75,.04,.01),G.celik,h-.42,d+u*.5,(N/6-.5)*l*1.7);D>1&&[.18,.82].forEach(N=>E(r,ct(.05,.05,l*1.8,.01),G.koyu,h-.42,d+u*N,0)),D>2&&(E(r,We(Ye([[0,0],[.34,.16],[.24,.5],[0,.62],[-.24,.5],[-.34,.16]]),.09,.03),Ki,h-.48,d+u*.2,0,0,Qe/2,0),E(r,We(Ye([[0,.06],[.27,.19],[.19,.46],[0,.55],[-.19,.46],[-.27,.19]]),.1,.02),m.ana,h-.5,d+u*.2,0,0,Qe/2,0))}if(T.pj){let D=T.pj,L=p*.2,k=y+.2;D<3&&si.slice(0,D).forEach(V=>{E(s,ct(.12,.3,.12,.02),G.koyu,L,k-.06,V*g*.56),x(s,L+.06,k+.14,V*g*.56,.17),E(s,ct(.2,.05,.4,.02),m.koyu,L+.04,k+.34,V*g*.56)}),D>1&&(E(s,ct(.34,.26,.34,.04),m.koyu,L-.02,k+.02,0),E(s,it(.09,.09,.04,16),$d,L+.17,k+.04,.07,0,0,Qe/2),E(s,it(.05,.05,.04,12),G.isin,L+.17,k+.04,-.08,0,0,Qe/2)),D>2&&(E(s,ct(.12,.08,g*1.5,.02),G.koyu,L,k+.3,0),[-.62,-.22,.22,.62].forEach(V=>{x(s,L+.08,k+.44,V*g,.15),E(s,new Vn(.155,.022,8,20),Ki,L+.17,k+.44,V*g,0,Qe/2,0)}),si.forEach(V=>E(s,ct(.08,.4,.08,.02),G.koyu,L,k+.1,V*g*.66))),F=Math.max(F,.8)}if(T.mt){let D=T.mt,L=d+u*.52;if(si.forEach(k=>{let V=k*l*.68;if(E(r,it(.1,.1,.62+D*.1,16),D>2?G.krom:G.koyu,h-.12,f+.24,V),E(r,it(.13,.12,.12,16),D>2?Ki:G.celik,h-.12,f+.52+D*.05,V),E(r,it(.085,.085,.13,14),G.siyah,h-.12,f+.525+D*.05,V),E(r,it(.09,.09,.36,14),D>2?G.krom:G.koyu,h+.02,f-.02,V,0,0,Qe/2),D>1)for(let Z=0;Z<4;Z++)E(r,it(.135,.135,.025,16),G.celik,h-.12,f+.08+Z*.09,V)}),D>1&&(D>2?[-.36,.36]:[0]).forEach(k=>{let V=k*l,Z=D>2?.27:.32;E(r,it(Z+.07,Z+.05,.3,24,1),m.koyu,h-.14,L,V,0,0,Qe/2),E(r,it(Z,Z,.31,24),G.siyah,h-.15,L,V,0,0,Qe/2),E(r,new Vn(Z+.03,.04,8,26),D>2?Ki:G.celik,h-.3,L,V,0,Qe/2,0),S(o,h-.31,L,V,N=>{E(N,it(.07,.05,.08,12),G.celik,0,0,0,0,0,Qe/2);for(let O=0;O<5;O++){let K=O*1.2566;E(N,ct(.02,Z*.8,Z*.34,.008),G.koyu,0,Math.cos(K)*Z*.52,Math.sin(K)*Z*.52,K,.5,0)}},1.7,"x")}),D>2){E(r,ct(.5,.2,l*.5,.05),G.krom,h+.5,f+.12,0);for(let k=0;k<6;k++)E(r,it(.045,.045,.44,10),k%2?Ki:G.krom,h+.5,f+.24,(k-2.5)*l*.17,0,0,Qe/2-.5)}}if(T.rd){let D=T.rd,L=-p*.5,k=g*.66,V=y+.06;E(s,it(.05,.08,.7+D*.12,12),G.koyu,L,V+.3,k),E(s,it(.13,.15,.12,16),G.celik,L,V+.02,k);let Z=V+.68+D*.06;S(a,L,Z,k,N=>{if(E(N,it(.09,.09,.12,14),G.siyah),D===1)E(N,ct(.12,.16,.8,.03),G.beyaz,.02,.12,0),E(N,ct(.02,.05,.7,.005),Ci,.09,.12,0);else{let O=[[.001,0],[.16,.02],[.32,.09],[.44,.2],[.46,.19],[.33,.06],[.17,-.015],[.001,-.03]].map(([K,nt])=>new Tt(K,nt));E(N,new os(O,24),G.beyaz,.04,.34,0,0,0,-1.2),E(N,it(.018,.018,.4,8),G.koyu,.2,.4,0,0,0,-1.2),E(N,new dn(.05,12,10),Ci,.38,.47,0),E(N,ct(.1,.36,.1,.02),G.koyu,-.02,.16,0)}D>2&&(si.forEach(O=>{E(N,ct(.06,.44,.26,.02),m.koyu,-.06,.3,O*.52,0,O*.3,0);for(let K=0;K<3;K++)E(N,ct(.02,.09,.2,.01),G.isin,-.02,.18+K*.12,O*.52,0,O*.3,0)}),E(N,new Vn(.45,.02,8,30),Ki,.11,.4,0,0,Qe/2,.36))},.9,"y"),D>1&&E(s,ct(.34,.22,.3,.03),m.koyu,L+.1,V+.08,k-.36),F=Math.max(F,D>1?1.2:.95)}let X=n.kit;return X==="zincir"&&si.forEach(D=>{for(let L=0;L<9;L++)E(r,new Vn(.1,.03,6,12),L%2?Ci:G.krom,h+.3+L*(n.L-.6)/8,d+.05,D*(A+.17),L%2?Qe/2:0,0,0);E(r,new Vn(.26,.05,8,18),Ci,h+.5,f+.1,D*l*.5,Qe/2,0,0)}),X==="filtre"&&si.forEach(D=>{E(r,it(.26,.26,.66,20),da,h+.5,f+.33,D*l*.46);for(let L=0;L<5;L++)E(r,it(.275,.275,.05,20),G.koyu,h+.5,f+.1+L*.12,D*l*.46);E(r,it(.32,.28,.12,20),G.celik,h+.5,f+.7,D*l*.46)}),X==="snorkel"&&(E(r,it(.12,.12,1.7,16),Ci,h+.36,f+.85,l*.62),E(r,new Vn(.24,.12,10,16,Qe).rotateY(Qe/2),Ci,h+.36,f+1.7,l*.62-.24),[.4,.9,1.4].forEach(D=>E(r,it(.15,.15,.07,16),G.koyu,h+.36,f+D,l*.62)),si.forEach(D=>E(r,new Vn(.3,.1,8,20),D>0?G.beyaz:Ci,h-.2,d+u*.85,D*l*.62,0,Qe/2,0)),F=Math.max(F,1.6)),{tepe:F,bic:z,adim(D,L){b.forEach(([k,V,Z])=>{Z==="y"?k.rotation.y=L*V:k.rotation.x=Z==="yol"?D*1.6:L*V})}}}function dg(n,t,e,i,r){let s=n.length,a=[0],o=0;for(let f=0;f<s;f++){let u=n[f],p=n[(f+1)%s];o+=Math.hypot(p[0]-u[0],p[1]-u[1]),a.push(o)}let l=Math.round(o/.42),c=new bt;E(c,ct(.09,.12,t*.96,.02),r>1?G.celik:G.lastik,0,.03,0),r>1&&si.forEach(f=>E(c,We(Ye([[-.06,0],[.06,0],[0,.15]]),.06,.01),G.krom,0,.07,f*t*.32)),r>2&&E(c,ct(.1,.05,t*.3,.01),Ci,0,.09,0);let h=ve(c).children.map(f=>{let u=new Ai(f.geometry,f.material,l*2);return u.castShadow=!1,u.receiveShadow=!0,u.frustumCulled=!1,u}),d=new Rn;return{L:h,adim(f){for(let u=0;u<l;u++){let p=((u/l*o-f)%o+o)%o,y=0;for(;y<s-1&&a[y+1]<p;)y++;let g=n[y],m=n[(y+1)%s],_=a[y+1]-a[y]||1,T=(p-a[y])/_,b=(m[0]-g[0])/_,I=(m[1]-g[1])/_;si.forEach((A,x)=>{d.position.set(g[0]+b*T*_+I*.01,g[1]+I*T*_-b*.01,A*e),d.rotation.set(0,0,Math.atan2(I,b)+(i?Qe:0)),d.updateMatrix(),h.forEach(S=>S.setMatrixAt(u*2+x,d.matrix))})}h.forEach(u=>{u.instanceMatrix.needsUpdate=!0})}}}var jd={};function ib(n,t){if(jd[t])return jd[t];let e=(n.BOYA[t]||hg[t]).r,i=n.rng(41+t.length*7),r=Ri(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,h=i()*256,d=16+i()*32,f=9+i()*15,u=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(y=>{o.beginPath(),o.ellipse(c+p,h+y,d,f,u,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,h+y+f*.7,d*.6,f*.9,u+1,0,7),o.fill()}))}o.globalAlpha=1},!0),s=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Yt(16777215,Object.assign({map:r},s));return a.userData.kutuUv=.42,jd[t]={ana:a,koyu:Yt(new ne(e[2]).lerp(new ne(e[1]),.35),s),acik:Yt(e[0],s)}}function rb(n,t,e){let i=[],r=n.length,s=0,a=[0];for(let u=0;u<r;u++){let p=n[u],y=n[(u+1)%r];s+=Math.hypot(y[0]-p[0],y[1]-p[1]),a.push(s)}let o=Math.round(s/.62),l=n.map((u,p)=>{let y=n[(p+r-1)%r],g=n[(p+1)%r],m=g[0]-y[0],_=g[1]-y[1],T=Math.hypot(m,_);return[_/T,-m/T]}),c=[],h=[],d=(u,p,y,g,m,_,T,b)=>{[u,p,y,u,y,g].forEach(I=>c.push(...I)),h.push(m,T,_,T,_,b,m,T,_,b,m,b)};for(let u=0;u<r;u++){let p=(u+1)%r,y=n[u],g=n[p],m=[y[0]-l[u][0]*e,y[1]-l[u][1]*e],_=[g[0]-l[p][0]*e,g[1]-l[p][1]*e],T=a[u]/s*o,b=a[u+1]/s*o,I=t/2;d([y[0],y[1],I],[g[0],g[1],I],[g[0],g[1],-I],[y[0],y[1],-I],T,b,0,1),d([m[0],m[1],-I],[_[0],_[1],-I],[_[0],_[1],I],[m[0],m[1],I],T,b,0,1),d([m[0],m[1],I],[_[0],_[1],I],[g[0],g[1],I],[y[0],y[1],I],T,b,0,.12),d([y[0],y[1],-I],[g[0],g[1],-I],[_[0],_[1],-I],[m[0],m[1],-I],T,b,0,.12)}let f=new Sn;return f.setAttribute("position",new Le(c,3)),f.setAttribute("uv",new Le(h,2)),f.computeVertexNormals(),f}function wu(n,t,e,i,r,s){let a=[];for(let o=0;o<=s;o++){let l=i+(r-i)*o/s;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function pg(n,t,e,i){let r=n.length,s=[],a=(h,d,f)=>s.push(...h,...d,...f),o=n.map(h=>[h[0],e,h[1]]),l=t.map(h=>[h[0],i,h[1]]);for(let h=0;h<r;h++){let d=(h+1)%r;a(o[h],l[d],o[d]),a(o[h],l[h],l[d]),h>0&&h<r-1&&(a(l[0],l[h+1],l[h]),a(o[0],o[h],o[h+1]))}let c=new Sn;return c.setAttribute("position",new Le(s,3)),c.setAttribute("uv",new Le(new Float32Array(s.length/3*2),2)),c.computeVertexNormals(),c}var mg={};function gg(n,t){let e=[.95,1.4,1.25,1.05,1.65,.75][t.tp||0],i=n.GOVDE[t.gv],r=t.gv,s=t.nm||0,a=t.sl||{},o=t.tp||0,l=t.pr||{},c=ib(n,o&&t.boya==="orman"?"t"+o:t.boya),h=1/50,d=i.L*h,f=i.hh*h*[1,.82,.74,.95,.8,1.1][t.tp||0],u=i.tw*h,p=i.th*h,y=1.05+r*.075,g=new bt,m=new bt;m.rotation.y=Math.PI/2,m.scale.setScalar(i.s),m.position.y=l.kp?.05+l.kp*.015:0,g.add(m);let _=new bt,T=.78,b=T+f,I=d/2,A=-d/2,x=l.kp?.05+l.kp*.05:0,S=.5+r*.02+x,F=y-S/2+.06+x;E(_,We(Ye([[A+.1,.34],[I-.45,.34],[I+.05,T-.08],[I-e,b],[A+.12,b],[A-.05,T]]),2*(y-S)+.1,.03),c.ana),E(_,We(Ye([[A,T-.02],[I-.05,T-.02],[I-e,b],[A+.14,b]]),2*y-.12,.06),c.ana),[-1,1].forEach(W=>{E(_,ct(d+.16,.06,S+.12,.02),c.koyu,0,T,W*F),E(_,ct(.34,.05,S+.12,.02),c.koyu,I+.18,T-.09,W*F,0,0,-.55),E(_,ct(.3,.05,S+.12,.02),c.koyu,A-.17,T-.08,W*F,0,0,.55),E(_,it(.1,.1,.08,14),G.siyah,I-.28,T+.16,W*(y-.26),0,0,-Math.PI/2),E(_,it(.075,.075,.1,14),G.far,I-.26,T+.16,W*(y-.26),0,0,-Math.PI/2),E(_,ct(.06,.12,.2,.02),G.stop,A-.03,T+.14,W*(y-.22)),E(_,new Vn(.09,.028,8,14),G.celik,I+.02,.46,W*(y-S-.16),0,0,0),E(_,new Vn(.09,.028,8,14),G.celik,A+.02,.5,W*(y-S-.16))});for(let W=0;W<5;W++)E(_,ct(.05,.05,y*1.15,.015),G.koyu,A+.03,T+.08+W*f*.17,0);for(let W=0;W<6;W++)E(_,ct(.07,.04,y*1.1,.015),G.koyu,A+.3+W*.12,b+.015,0);if((r>=3?[-.2,.2]:[-.32]).forEach(W=>{E(_,it(.085,.085,.36,14),G.koyu,A-.14,T-.1,W*y,0,0,Math.PI/2),E(_,it(.062,.062,.37,12),G.siyah,A-.145,T-.1,W*y,0,0,Math.PI/2)}),r>=2&&[-1,1].forEach(W=>{E(_,ct(.42,.24,.26,.04),c.koyu,A+.34,T+.16,W*(y-.14))}),r>=3&&[-1,1].forEach(W=>{E(_,it(.17,.17,.62,16),c.acik,A-.2,T+f*.62,W*y*.52,Math.PI/2,0,0),[-.2,.2].forEach(tt=>E(_,it(.178,.178,.04,16),G.koyu,A-.2,T+f*.62,W*y*.52+tt,Math.PI/2,0,0))}),r>=5&&[-1,1].forEach(W=>{E(_,it(.09,.09,.75,14),G.koyu,A+.2,b+.28,W*y*.72),E(_,it(.11,.11,.1,14),G.celik,A+.2,b+.62,W*y*.72),E(_,it(.07,.07,.11,12),G.siyah,A+.2,b+.625,W*y*.72)}),E(_,it(.025,.025,.9,8),G.bez,-.1,b+.03,y*.8,0,0,Math.PI/2),E(_,ct(.24,.03,.17,.01),G.celik,.44,b+.03,y*.8),E(_,it(.03,.03,1.3,8),G.koyu,-.1,b+.03,-y*.8,0,0,Math.PI/2),E(_,it(.2,.23,.08,16),c.koyu,I-e-.11,b+.03,-y*.35),E(_,ct(.1,.09,.26,.02),G.siyah,I-e+.03,b+.05,-y*.35),r>=2){let W=r+1,tt=(d-.36)/W,At=r>=4?.44:.32;[-1,1].forEach(Dt=>{for(let dt=0;dt<W;dt++){let mt=A+.18+(dt+.5)*tt;E(_,ct(tt-.05,At,.07,.025),c.ana,mt,T-At/2+.02,Dt*(y+.12+x)),[-1,1].forEach(Lt=>E(_,it(.026,.026,.03,8),G.celik,mt+Lt*(tt/2-.09),T-.06,Dt*(y+.16+x),Math.PI/2,0,0))}})}if(r>=4){[-1,1].forEach(W=>{for(let tt=0;tt<r+1;tt++)E(_,ct(.3,.2,.12,.03),c.koyu,A+.75+tt*((d-1.9)/r),T+.2,W*(y+0))});for(let W=-2;W<=2;W++)E(_,ct(.26,.1,y*.3,.03),c.koyu,I-e*.52,T+f*.56,W*y*.33,0,0,-Math.atan2(f,e))}if(r>=6&&!l.db&&!o){E(_,We(Ye([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*y+.4,.02),G.celik,I,0,0);for(let W=-3;W<=3;W++)E(_,We(Ye([[0,0],[.34,0],[0,.2]]),.1,.02),G.krom,I+.42,.06,W*y*.31);[-1,1].forEach(W=>E(_,ct(.5,.1,.1,.02),G.koyu,I-.02,.5,W*y*.5))}let X=.27,D=.09,L=I-.12,k=A+.12,V=T-.13,Z=[...wu(L-X-.02,V-X*.86,X,Math.PI/2,-.7,6),...wu(L-.62,.12,.12,-.7,-Math.PI/2,2),...wu(k+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...wu(k+X+.02,V-X*.86,X,-Math.PI+.7,-Math.PI*1.5,6)],N=Ri(128,64,W=>{W.fillStyle="#363b3f",W.fillRect(0,0,128,64);for(let tt=0;tt<4;tt++)W.fillStyle="#454b50",W.fillRect(tt*32+4,0,22,64),W.fillStyle="#4b5156",W.fillRect(tt*32+9,0,6,64),W.fillStyle="#31363a",W.fillRect(tt*32+4,18,22,4),W.fillRect(tt*32+4,42,22,4)},!0),O=Yt(16777215,{map:N,roughness:.75,metalness:.2}),K=rb(Z.reverse(),S,D),nt=l.kp?dg(Z,S,F,0,l.kp):null;nt&&nt.L.forEach(W=>m.add(W));let ut=po([K.clone().translate(0,0,F),K.translate(0,0,-F)]),Rt=new ie(ut,O);Rt.castShadow=Rt.receiveShadow=!0,m.add(Rt);let ee=new bt,lt=Math.min(.3,(d-1.2)/i.n*.52);E(ee,it(lt,lt,S*.86,20),G.lastik,0,0,0,Math.PI/2),E(ee,it(lt*.78,lt*.78,S*.9,20),c.koyu,0,0,0,Math.PI/2),E(ee,it(lt*.24,lt*.3,S*1.02,12),G.celik,0,0,0,Math.PI/2);for(let W=0;W<6;W++)E(ee,it(lt*.11,lt*.11,S*.94,8),G.siyah,Math.cos(W*1.047)*lt*.53,Math.sin(W*1.047)*lt*.53,0,Math.PI/2);let yt=[];for(let W=0;W<i.n;W++)[-1,1].forEach(tt=>yt.push([k+.62+(L-k-1.24)*W/(i.n-1),.12+lt*.86,tt*F,1]));[k+X+.02,L-X-.02].forEach(W=>[-1,1].forEach(tt=>yt.push([W,V-X*.86,tt*F,.62])));let St=ve(ee).children.slice().map(W=>{let tt=new Ai(W.geometry,W.material,yt.length);return tt.castShadow=!1,tt.receiveShadow=!0,m.add(tt),tt}),wt=new bt;wt.position.set(-6*h,b,0),m.add(wt);let vt=new bt,_t=y*(r<=2?.66:.72),Bt=u*.02;E(vt,it(u*.36,u*.38,.1,28),G.koyu,0,.03,0);let ue=fg({kit:t.kit,eg0:e,g:_,q:vt,kule:wt,ic:m,E:y,on:I,ar:A,yb:T,yt:b,hh:f,tw:u,th:p,e2:_t,B:c,gv:r,L:d,ex:x},o,l);m.add(ve(_));let be=o?ug[o].map(([W,tt])=>[W*u,tt*_t]):r<=2?[[-u*.44,-_t*.62],[-u*.2,-_t*.98],[u*.2,-_t*.94],[u*.47,-_t*.42],[u*.47,_t*.42],[u*.2,_t*.94],[-u*.2,_t*.98],[-u*.44,_t*.62]]:r<=4?[[-u*.6,-_t*.74],[-u*.3,-_t*1.04],[u*.2,-_t*1.02],[u*.54,-_t*.44],[u*.54,_t*.44],[u*.2,_t*1.02],[-u*.3,_t*1.04],[-u*.6,_t*.74]]:[[-u*.68,-_t*.86],[-u*.34,-_t*1.08],[u*.16,-_t*1.12],[u*.62,-_t*.36],[u*.62,_t*.36],[u*.16,_t*1.12],[-u*.34,_t*1.08],[-u*.68,_t*.86]],Ie=be.map(([W,tt])=>[W*.8-Bt-u*.05,tt*.78]),xt=be.map(([W,tt])=>[W*1.02,tt*1.02]);if(E(vt,pg(be.map(([W,tt])=>[W*.86,tt*.86]),xt,.05,p*.36),c.ana),E(vt,pg(xt,Ie,p*.36,p),c.ana),E(vt,it(.25,.28,.13,18),c.koyu,-u*.12,p+.05,-_t*.34),E(vt,it(.2,.2,.05,18),c.acik,-u*.12,p+.13,-_t*.34),E(vt,ct(.18,.13,.2,.03),G.siyah,u*.12,p+.05,_t*.3),r>=2){let W=-u*(r<=2?.52:r<=4?.7:.8);[.12,.3].forEach(tt=>E(vt,ct(.04,.04,_t*1.5,.01),G.koyu,W-.12,tt+.08,0)),[-1,-.33,.33,1].forEach(tt=>E(vt,ct(.04,.28,.04,.01),G.koyu,W-.12,.29,tt*_t*.74)),E(vt,it(.12,.12,_t*1.25,12),G.bez,W+.04,.3,0,Math.PI/2),[-.4,.4].forEach(tt=>E(vt,it(.127,.127,.05,12),G.koyu,W+.04,.3,tt*_t,Math.PI/2))}r>=3&&[-1,1].forEach(W=>{for(let tt=0;tt<3;tt++)E(vt,it(.055,.055,.24,10),G.koyu,u*.12+tt*.13,p*.55,W*(_t*1),W*.9,0,-.5)}),r>=5&&!o&&!l.zh&&[-1,1].forEach(W=>{for(let tt=0;tt<3;tt++)E(vt,ct(.3,.22,.12,.03),c.koyu,-u*.26+tt*.34,p*.5,W*_t*1.04,W*-.25,0,0)}),(r>=3||a.mk)&&(E(vt,it(.012,.022,1+r*.06,6),G.siyah,-u*.46,p+.42,_t*.5,0,0,.09),E(vt,it(.05,.06,.1,10),G.koyu,-u*.42,p*.95,_t*.5));let It=mg[r+o]||(mg[r+o]=Ri(128,96,W=>{W.fillStyle="rgba(244,240,228,.92)",W.font='900 84px "Arial Black",Arial,sans-serif',W.textAlign="center",W.textBaseline="middle",W.fillText(String(r+o).padStart(2,"0"),64,52)})),Pt=new Yn({map:It,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),Zt=p*.66,Ut=Math.atan2(_t*.22,p*.64);[-1,1].forEach(W=>{let tt=W*(_t*1*(1.02-(Zt-p*.36)/(p*.64)*.24)+.03);E(vt,new Pn(p*.6,p*.45),Pt,-u*.12,Zt,tt,W>0?-Ut:Ut,W>0?0:Math.PI,0)}),_.clear(),E(_,ct(.06,.36,.56,.02),c.koyu,A-.06,T+f*.5,0);let ge=null;if(t.pl){let W=Ri(320,84,tt=>{tt.fillStyle="#EDEFF0",tt.fillRect(0,0,320,84),tt.strokeStyle="#22282C",tt.lineWidth=7,tt.strokeRect(4,4,312,76),tt.fillStyle="#2F5C96",tt.fillRect(8,8,26,68),tt.fillStyle="#22282C",tt.font="900 54px Arial,sans-serif",tt.textAlign="center",tt.textBaseline="middle",tt.fillText(t.pl,176,45,268)});ge=new Yn({map:W,roughness:.6}),E(_,new Pn(1.06,.28),ge,A-(l.zh>1?.46:l.mt>1?.36:.12),T+(l.mt>1||l.zh>1?0:f*.5),0,0,-Math.PI/2,0)}else E(_,new Pn(.46,.34),Pt,A-.096,T+f*.5,0,0,-Math.PI/2,0);m.add(_);let Qt=new bt;if(a.mk){E(vt,it(.05,.07,.24,10),G.koyu,u*.02,p+.1,_t*.02),Qt.position.set(u*.02,p+.26,_t*.02);let W=new bt;E(W,ct(.46,.2,.2,.03),G.koyu),E(W,ct(.2,.2,.16,.02),G.pirinc,-.05,-.02,.18),[-.05,.05].forEach(tt=>E(W,it(.026,.026,.6,10),G.celik,.5,.02,tt,0,0,Math.PI/2)),E(W,ct(.09,.12,.2,.02),G.siyah,.8,.02,0),E(W,ct(.05,.34,.5,.02),c.koyu,.2,.05,0),Qt.add(ve(W)),wt.add(Qt)}if(a.rk){let W=new bt;E(W,ct(.95,.5,.96,.05),c.ana),E(W,ct(.06,.52,.98,.02),G.siyah,.46,0,0),E(W,ct(.06,.52,.98,.02),c.koyu,-.46,0,0),[-.12,.12].forEach(tt=>[-.24,.24].forEach(At=>{E(W,it(.1,.1,.1,14),G.beyaz,.5,tt,At,0,0,Math.PI/2),E(W,new Mn(.1,.24,14),G.kirmizi,.66,tt,At,0,0,-Math.PI/2),E(W,it(.105,.105,.04,14),G.siyah,-.48,tt,At,0,0,Math.PI/2)})),W.position.set(-u*.42,p+.42,0),W.rotation.z=.3,vt.add(W),E(vt,ct(.24,.26,.3,.03),G.koyu,-u*.4,p+.08,0)}if(wt.add(ve(vt)),a.hv){let W=new bt;E(W,ct(.5,.12,.5,.03),G.koyu),E(W,it(.15,.17,.95,18),G.celik,.16,.46,0,0,0,-.35),E(W,it(.185,.185,.12,18),G.koyu,.3,.86,0,0,0,-.35),E(W,it(.115,.115,.13,16),G.siyah,.305,.875,0,0,0,-.35),E(W,it(.03,.03,.7,8),G.koyu,.36,.34,.12,.2,0,.3),E(W,it(.03,.03,.7,8),G.koyu,.36,.34,-.12,-.2,0,.3);let tt=ve(W);tt.position.set(A+.42,b+.06,-y*.62),m.add(tt)}let xe=new bt;xe.position.set(u*.26+u*.14,p*.5,0),wt.add(xe);let ye=new bt,te=(u*.24+(58+s*4.6)*h)*(o===2?1.22:1),J=(9+s*.85)*h,Ot=s>=8,$t=Ot?J*.4:J*.5;E(ye,ct(.34,p*.5,Ot?J*2.6:J*2.1,.06),c.koyu,.06,0,0),(Ot?[-J*.62,J*.62]:[0]).forEach(W=>{if(E(ye,it($t*.86,$t*1.1,te,18),G.celik,te/2,0,W,0,0,-Math.PI/2),E(ye,it($t*.6,$t*.6,.02,14),G.siyah,te+.004,0,W,0,0,-Math.PI/2),s>=2&&E(ye,it($t*1.36,$t*1.36,.46,18),c.ana,te*.36+.24,0,W,0,0,-Math.PI/2),s>=4&&(E(ye,it($t*1.55,$t*1.55,.34,18),G.koyu,te-.16,0,W,0,0,-Math.PI/2),[-.24,-.1].forEach(tt=>E(ye,ct(.06,$t*1.2,$t*3.2,.01),G.siyah,te+tt,0,W)),E(ye,it($t*.8,$t*.8,.03,14),G.siyah,te+.01,0,W,0,0,-Math.PI/2)),a.ry)for(let tt=0;tt<4;tt++)E(ye,it($t*1.42,$t*1.42,.08,18),G.isin,te*.36+.6+tt*.17,0,W,0,0,-Math.PI/2)});let we=ve(ye);xe.add(we);let kt=new rn,on=new Li,se=qe(0,0,1),_e=qe(0,0,0),B=qe(1,1,1),R=null,st={kok:g,kule:wt,namlu:xe,olcu:{L:d*i.s,yuk:(b+p)*i.s,en:(y+.15)*i.s,tepe:(b+p+Math.max(ue.tepe,a.rk?.75:a.mk?.4:.2))*i.s,bic:l.db?(I+.85)*i.s:0},bic:ue.bic,uz:te,goz:qe(u*.34,p+.62,0),icGor(W,tt){wt.children.forEach(At=>{At!==xe&&(At.visible=!W)}),W&&!R&&(R=new ie(new _n(.07,.1,te,14).rotateZ(-Math.PI/2).translate(te/2,0,0),new Yn({color:7239549,roughness:.7})),xe.add(R)),R&&R.material.color.set(tt?11845316:7239549),xe.children.forEach(At=>{At.visible=At===R?!!W:!W})},guncelle(W,tt,At){ue.adim(W,At),nt&&nt.adim(W/i.s),N.offset.x=W/i.s/.62%1,on.setFromAxisAngle(se,-W/i.s/lt),yt.forEach(([Dt,dt,mt,Lt],q)=>{kt.compose(_e.set(Dt,dt,mt),on,B.set(Lt,Lt,1)),St.forEach(gt=>gt.setMatrixAt(q,kt))}),St.forEach(Dt=>{Dt.instanceMatrix.needsUpdate=!0}),we.position.x=-tt,Qt.rotation.z=xe.rotation.z*.9},ucu(W){return g.updateMatrixWorld(!0),xe.localToWorld(W.set(te+.08,0,0))},mili(W){return g.updateMatrixWorld(!0),xe.getWorldPosition(W)},mkUcu(W){return Qt.localToWorld(W.set(.8,0,0))},rkUcu(W){return wt.localToWorld(W.set(-u*.3,p+.7,0))},hvUcu(W){return m.localToWorld(W.set(A+.7,b+1,-y*.62))},at(){di(g),O.dispose(),N.dispose(),Pt.dispose(),ge&&(ge.map.dispose(),ge.dispose())}};return st.guncelle(0,0,0),st}var Ru=[["K\u0131rm\u0131z\u0131",11090478],["Turuncu",12871722],["Sar\u0131",13213747],["Ye\u015Fil",5143098],["Turkuaz",3114368],["Mavi",3106467],["Lacivert",2570335],["Mor",6768271],["Pembe",12146815],["Beyaz",13225939],["Gri",7107964],["Siyah",2830132]],xg=Yt(5204856,{roughness:.2,metalness:.4}),gn=Math.PI,pa=[-1,1],Qd={};function yg(n){if(!Qd[n]){let t=new ne(Ru[n][1]),e=t.clone().lerp(new ne(16777215),.28),i=t.clone().multiplyScalar(.55);Qd[n]={ana:Yt(t,{roughness:.42,metalness:.15}),acik:Yt(e,{roughness:.45}),koyu:Yt(i,{roughness:.55})}}return Qd[n]}function vg(n,t,e=.34,i=3.1){E(n,it(e,e,i,28),G.beyaz,0,0,0,0,0,-gn/2),[-.36,.2].forEach(s=>E(n,it(e*1.015,e*1.015,i*.085,28),t.ana,i*s,0,0,0,0,-gn/2)),E(n,it(e*1.02,e*1.02,.05,28),G.koyu,i*.38,0,0,0,0,-gn/2);let r=[];for(let s=0;s<=14;s++)r.push(new Tt(e*Math.cos(s/14*gn/2)**.8,s/14*e*2.9));E(n,new os(r,28),t.ana,i/2,0,0,0,0,-gn/2),E(n,it(e*.72,e*.9,.24,24),G.koyu,-i/2-.1,0,0,0,0,-gn/2),E(n,it(e*.6,e*.6,.03,20),G.siyah,-i/2-.22,0,0,0,0,-gn/2);for(let s=0;s<4;s++){let a=new ie(We(Ye([[-i/2-.12,e*.9],[-i/2+.72,e*.9],[-i/2+.2,e*2.15],[-i/2-.12,e*2.15]]),.05,.012),t.ana),o=new bt;o.rotation.x=s*gn/2+gn/4,o.add(a),n.add(o)}}function _g(n,t){let e=yg(t.fr||0),i=t.fs||0,r=t.pr||{},s=.92+(t.gv||1)*.055,a=new bt,o=new bt;o.rotation.y=gn/2,o.scale.setScalar(s),a.add(o);let l=new bt,c=1.18,h=.47,d=[2.05,.82,-1.3,-2.32],f=h;if(E(l,ct(5.7,.26,1,.04),G.koyu,-.1,.8,0),E(l,ct(4.2,.13,2*c,.03),e.koyu,-.92,1.12,0),E(l,ct(4.1,.05,2*c-.24,.02),G.celik,-.92,1.2,0),pa.forEach(O=>{[[-1.81,2.1],[.82,1.12]].forEach(([K,nt])=>{E(l,ct(nt,.07,.5,.02),e.ana,K,1.03,O*(c-.2))}),E(l,ct(.9,.42,.34,.04),e.ana,-.22,.78,O*(c-.16)),E(l,ct(.7,.05,.02,.01),G.krom,-.22,.86,O*(c+.02)),E(l,ct(.18,.74,.2,.03),G.koyu,-2.92,.78,O*(c-.1)),E(l,it(.17,.2,.08,14),G.celik,-2.92,.36,O*(c-.1)),E(l,ct(.05,.14,.3,.02),G.stop,-3,1.12,O*(c-.3)),E(l,ct(4,.05,.03,.01),G.beyaz,-.92,1.12,O*(c+.005))}),E(l,We(Ye([[1.22,.62],[2.86,.62],[2.98,.86],[2.95,1.28],[2.66,2.06],[2.5,2.14],[1.22,2.14]]),2*c-.06,.06),e.ana),E(l,ct(1.2,.07,2*c-.3,.03),e.acik,1.86,2.16,0),E(l,ct(.03,.74,2*c-.42,.01),xg,2.845,1.67,0,0,0,.356),E(l,ct(.05,.76,.06,.01),e.koyu,2.85,1.67,0,0,0,.356),[1.24,1.12,1].forEach(O=>E(l,ct(.05,.05,1.25,.015),G.koyu,2.985,O,0)),E(l,ct(.24,.26,2*c+.08,.05),G.koyu,2.98,.6,0),pa.forEach(O=>{E(l,We(Ye([[1.62,1.36],[2.72,1.36],[2.5,1.98],[1.62,1.98]]),.03,.01),xg,0,0,O*(c-.025)),E(l,ct(.02,1.2,.02,.005),e.koyu,1.5,1.4,O*(c-.02)),E(l,ct(.18,.04,.03,.01),G.krom,1.72,1.24,O*(c-.01)),E(l,ct(.6,.06,.16,.02),G.celik,1.55,.6,O*(c-.04)),E(l,it(.12,.12,.06,18),G.far,2.99,.98,O*(c-.27),0,0,-gn/2),E(l,ct(.05,.1,.14,.02),G.pirinc,2.98,.78,O*(c-.2)),E(l,it(.02,.02,.34,6),G.siyah,2.7,1.9,O*(c+.1),O*.9),E(l,ct(.07,.36,.18,.03),G.siyah,2.7,1.72,O*(c+.2)),E(l,it(.07,.07,1.25+(i>1?.3:0),14),G.krom,1.06,1.8,O*(c-.24)),E(l,it(.095,.095,.55,14),G.koyu,1.06,1.6,O*(c-.24)),i>1&&(E(l,it(.07,.07,1.55,14),G.krom,.86,1.95,O*(c-.24)),E(l,ct(.3,.3,.3,.05),e.koyu,.96,1.36,O*(c-.24)))}),[-.6,-.3,0,.3,.6].forEach(O=>E(l,ct(.12,.07,.14,.02),G.pirinc,2.4,2.21,O)),r.db){let O=r.db;E(l,We(Ye([[.2,0],[.12,.32],[.1,.58],[.16,.86],[.24,.84],[.17,.58],[.19,.32],[.28,.02]]),2*c+.36,.015),O>2?e.ana:G.celik,3.2,.12,0),E(l,ct(.08,.1,2*c+.36,.02),G.krom,3.44,.14,0),pa.forEach(K=>E(l,ct(.6,.12,.12,.02),G.koyu,3.05,.46,K*.62))}t.kit==="snorkel"&&(E(l,it(.09,.09,1.7,14),G.koyu,1.32,2.4,-c+.02),E(l,it(.09,.09,.3,12),G.koyu,1.44,3.22,-c+.02,0,0,gn/2)),t.kit==="filtre"&&(E(l,it(.24,.24,.5,18),G.pirinc,.96,2.35,0),E(l,it(.28,.28,.08,18),G.koyu,.96,2.62,0)),r.zh&&pa.forEach(O=>{for(let K=0;K<3;K++)E(l,ct(.42,.44,.06,.02),r.zh>2?G.pirinc:e.koyu,-2.4+K*.5,1.4,O*(c-.01))});let u=null;if(E(l,ct(.05,.36,1.2,.02),G.siyah,-3.03,.9,0),t.pl){let O=Ri(320,84,nt=>{nt.fillStyle="#EDEFF0",nt.fillRect(0,0,320,84),nt.strokeStyle="#22282C",nt.lineWidth=7,nt.strokeRect(4,4,312,76),nt.fillStyle="#2F5C96",nt.fillRect(8,8,26,68),nt.fillStyle="#22282C",nt.font="900 54px Arial,sans-serif",nt.textAlign="center",nt.textBaseline="middle",nt.fillText(t.pl,176,45,268)});u=new Yn({map:O,roughness:.6});let K=E(o,new Pn(1.06,.28),u,-3.065,.9,0,0,-gn/2,0);K.userData.dis=1}o.add(ve(l));let p=new bt;E(p,it(h,h,.42,26),G.lastik,0,0,0,gn/2),E(p,it(h*.6,h*.6,.44,22),e.acik,0,0,0,gn/2),E(p,it(h*.24,h*.28,.49,14),G.krom,0,0,0,gn/2);for(let O=0;O<6;O++)E(p,it(h*.09,h*.09,.46,8),G.siyah,Math.cos(O*1.047)*h*.43,Math.sin(O*1.047)*h*.43,0,gn/2);if(r.kp||t.kit==="zincir")for(let K=0;K<8;K++)E(p,ct(.06,.05,.46,.01),t.kit==="zincir"?G.krom:G.koyu,Math.cos(K*2*gn/8)*h*1,Math.sin(K*2*gn/8)*h*1,0,0,0,K*2*gn/8+gn/2);let y=[];d.forEach(O=>pa.forEach(K=>y.push([O,f,K*(c-.18)])));let g=ve(p).children.slice().map(O=>{let K=new Ai(O.geometry,O.material,y.length);return K.receiveShadow=!0,K.castShadow=!1,o.add(K),K}),m=new bt;m.position.set(-1.95,1.22,0),o.add(m);let _=new bt;E(_,it(.72,.8,.16,28),G.koyu,0,.06,0),E(_,ct(.9,.22,1.3,.04),e.koyu,0,.22,0),pa.forEach(O=>{E(_,We(Ye([[-.38,.2],[.38,.2],[.14,1.36],[-.14,1.36]]),.13,.03),e.ana,0,0,O*.56),E(_,it(.13,.13,.2,16),G.krom,0,1.24,O*.6,gn/2)}),m.add(ve(_));let T=new bt;T.position.set(0,1.24,0),m.add(T);let b=new bt,I=2.55;E(b,ct(3.5,.12,.62,.03),e.koyu,1.05,-.06,0),[-.3,.9,2.1].forEach(O=>E(b,We(Ye([[-.42,0],[.42,0],[.42,.34],[.33,.36],[.2,.14],[-.2,.14],[-.33,.36],[-.42,.34]]),.12,.02),G.koyu,O,0,0,0,gn/2,0)),pa.forEach(O=>{E(b,it(.15,.15,2.3,18),e.ana,1.35,.02,O*.42,0,0,-gn/2),E(b,it(.165,.165,.14,18),G.koyu,2.45,.02,O*.42,0,0,-gn/2),E(b,it(.12,.12,.02,16),G.siyah,2.53,.02,O*.42,0,0,-gn/2),E(b,it(.165,.165,.1,18),G.koyu,.24,.02,O*.42,0,0,-gn/2)});let A=ve(b);T.add(A);let x=new bt,S=.5;(i>2?[-.4,.4]:[0]).forEach(O=>{let K=new bt;vg(K,e,i>2?.32:.42,i>2?3.1:3.4),K.position.set(1.15,i>2?S:S+.08,O),x.add(K)});let F=ve(x);if(T.add(F),r.rd){let O=new bt;E(O,it(.05,.06,.5,10),G.koyu,1.5,2.42,.7),E(O,new dn(.3,18,8,0,7,0,1.1).rotateZ(-gn/2),G.beyaz,1.4,2.76,.7),o.add(ve(O))}let z=new rn,X=new Li,D=qe(0,0,1),L=qe(0,0,0),k=qe(1,1,1),V=null,Z=1,N={kok:a,kule:m,namlu:T,olcu:{L:6.1*s,yuk:3*s,en:(c+.06)*s,tepe:3.5*s,bic:r.db?3.5*s:0},bic:null,uz:I,kamyon:1,goz:qe(1,1.95,0),fuzeDolu(O){Z=O,(!V||!V.visible)&&(F.visible=O>.04),F.position.x=-(1-O)*1.1},icGor(O,K){o.children.forEach(nt=>{nt!==m&&(nt.visible=!O)}),m.children.forEach(nt=>{nt!==T&&(nt.visible=!O)}),O&&!V&&(V=new ie(new _n(.07,.1,I,14).rotateZ(-gn/2).translate(I/2,0,0),new Yn({roughness:.7})),T.add(V)),V&&V.material.color.set(K?11845316:7239549),T.children.forEach(nt=>{nt.visible=nt===V?!!O:!O}),O||N.fuzeDolu(Z)},guncelle(O,K){X.setFromAxisAngle(D,-O/s/h),y.forEach(([nt,ut,Rt],ee)=>{z.compose(L.set(nt,ut,Rt),X,k),g.forEach(lt=>lt.setMatrixAt(ee,z))}),g.forEach(nt=>{nt.instanceMatrix.needsUpdate=!0}),A.position.x=-K*.4},ucu(O){return a.updateMatrixWorld(!0),T.localToWorld(O.set(I+.08,0,0))},mili(O){return a.updateMatrixWorld(!0),T.getWorldPosition(O)},mkUcu(O){return m.localToWorld(O.set(.6,1.5,0))},rkUcu(O){return T.localToWorld(O.set(1.6,S,0))},hvUcu(O){return o.localToWorld(O.set(-2.4,2,0))},at(){di(a),u&&(u.map.dispose(),u.dispose())}};return N.guncelle(0,0),N}var t0={};Ru.forEach((n,t)=>{[["fz",.4,2.8],["kf",.13,.85]].forEach(([e,i,r])=>{t0[e+t]=()=>{let s=new bt,a=new bt;return vg(a,yg(t),i,r),a.rotation.y=gn/2,s.add(a),ve(s)}})});var sb=Yt(3817800,{roughness:.5,metalness:.25}),ab=Yt(5860165,{roughness:.6}),n0=Yt(12083502,{roughness:.6}),Mg=Yt(2372412,{roughness:.2,metalness:.3}),e0=Yt(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),ob=new wi({color:2764595});function lb(n,t){let e=new bt,i=new bt,r=[],s=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?ab:sb,l=null;E(i,ct(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),E(i,ct(.26,.1,.46,.04),G.celik,0,.13,.04),E(i,ct(.3,.13,.16,.05),Mg,0,.02,-.4),E(i,ct(.05,.05,.1,.01),G.stop,0,.06,.42),E(i,it(.012,.012,.3,6),G.siyah,.09,.28,.2);for(let c=0;c<s;c++){let h=(c+.5)*Math.PI*2/s,d=Math.sin(h)*a,f=Math.cos(h)*a;E(i,ct(.07,.06,a,.02),c%2?G.siyah:o,d/2,.03,f/2,0,h,0),E(i,it(.055,.075,.16,12),G.celik,d,.08,f),E(i,it(.078,.078,.03,12),c%2?n0:G.koyu,d,.02,f);let u=new bt;E(u,new Rs(.33,22),G.pervane,0,0,0,-Math.PI/2),E(u,ct(.6,.012,.05,.005),ob),E(u,it(.03,.03,.05,8),G.krom),u.position.set(d,.19,f),u.userData.y=c%2?1:-1,e.add(u),r.push(u)}if([-1,1].forEach(c=>{E(i,it(.018,.018,.26,6),G.siyah,c*.2,-.2,-.16,0,0,c*.3),E(i,it(.018,.018,.26,6),G.siyah,c*.2,-.2,.18,0,0,c*.3),E(i,it(.02,.02,.62,6),G.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")E(i,ct(.24,.1,.3,.03),G.koyu,0,-.14,0),l=i0(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(E(i,it(.035,.035,.5,10),G.celik,.12,-.13,-.28,Math.PI/2),E(i,ct(.14,.12,.26,.03),G.koyu,.12,-.12,-.02),E(i,new dn(.085,14,10),Mg,-.11,-.13,-.3),t){E(i,ct(.18,.13,.34,.04),G.beyaz,0,.24,-.1),E(i,it(.045,.06,.24,14),G.koyu,0,.24,-.36,-Math.PI/2),E(i,it(.034,.034,.03,12),e0,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)E(i,it(.075,.075,.03,14),e0,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>E(i,ct(.03,.16,.2,.01),G.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>E(i,ct(.26,.02,.18,.01),e0,c*.3,.1,.2,0,0,c*.25))}return e.add(ve(i)),e.traverse(c=>{c.isMesh&&c.material!==G.pervane&&(c.castShadow=!0)}),{g:e,perv:r,bomba:l}}function i0(){let n=new bt;return E(n,new dn(.2,16,12).scale(1,1.25,1),G.koyu),E(n,it(.205,.205,.05,16),n0,0,.02,0),E(n,it(.05,.12,.16,10),G.celik,0,.27,0),[0,1].forEach(t=>E(n,ct(t?.02:.3,.14,t?.3:.02,.005),n0,0,.33,0)),ve(n)}var Or=Math.sin,bg=(n,t)=>Math.max(-t,Math.min(t,n));function Sg(n){let t={},e=new En({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new ie(new _n(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),r=new ie(i.geometry,new En({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,r.scale.set(.4,.4,1),i.add(r),n.add(i);let s=qe(0,0,0),a=qe(0,0,0);function o(p,y){[["sl",p>=0,p],["bd",!!y,0]].forEach(([g,m,_])=>{let T=t[g];if(T&&(!m||T.lz!==_)&&(T.g.parent&&T.g.parent.remove(T.g),T.g.traverse(b=>{b.isMesh&&b.geometry.dispose()}),delete t[g]),m&&!t[g]){let b=lb(g,Math.max(0,_));t[g]=Object.assign(b,{t:g,lz:_,p:qe(0,0,0),v:qe(0,0,0),a:qe(0,0,0),y:0,rx:0,rz:0,faz:g==="sl"?0:2.4}),b.bomba&&(b.bomba.visible=!0),n.add(b.g)}})}let l=p=>{Object.values(t).forEach(y=>{y.g.parent!==p&&p.add(y.g)})};function c(p,y,g){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*y*13})}function h(p,y,g){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(_=>{let T=_.t==="sl"?-1:1;_.g.position.set(T*(m.en+.75),m.tepe*.8+.5+Or(y*1.3+_.faz)*.12,_.t==="sl"?-.6:.9),_.g.rotation.set(Or(y*.9+_.faz)*.05,T*.12+Or(y*.5)*.1,Or(y*1.1+_.faz)*.05),_.g.scale.setScalar(1.05),c(_,g||.016)})}function d(p,y,g,m){p.p.set(y,g,m),p.v.set(0,0,0)}function f(p,y,g,m,_,T,b){l(n);let I=T+p.faz*3;s.set(y.x+Or(I*1.1)*.22+Or(I*2.3)*.08+(b||0)*.25,y.y+Or(I*1.7)*.14,y.z+Or(I*.9+1)*.2).sub(p.p);let A=s.length(),x=Math.min(A*2.6,m);s.multiplyScalar(A>.001?x/A:0).sub(p.v).multiplyScalar(3.4);let S=s.length();S>16&&s.multiplyScalar(16/S),p.a.lerp(s,1-Math.exp(-_*9)),p.v.addScaledVector(p.a,_),p.p.addScaledVector(p.v,_);let z=Math.atan2(-(g.x-p.p.x),-(g.z-p.p.z))-p.y;z=Math.atan2(Or(z),Math.cos(z));let X=z*(1-Math.exp(-_*4));p.y+=X;let D=Or(p.y),L=Math.cos(p.y),k=-(p.a.x*D+p.a.z*L),V=-(p.v.x*D+p.v.z*L),Z=p.a.x*L-p.a.z*D,N=p.v.x*L-p.v.z*D;return p.rx+=(bg(-k*.034-V*.026,.62)-p.rx)*(1-Math.exp(-_*7)),p.rz+=(bg(-Z*.034-N*.026-(b||0)*.08,.6)-p.rz)*(1-Math.exp(-_*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,_),A}function u(p,y,g,m,_){if(i.visible=_>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-y,a.y*2-g,a.z*2-m);let T=Math.hypot(y-a.x,g-a.y,m-a.z),b=.8+(p.lz||1)*.3;i.scale.set(b,b,T),e.opacity=.5*_,r.material.opacity=.6*_}return{L:t,kur:o,bag:l,evde:h,birak:d,uc:f,lazer:u,lazerKapa:()=>{i.visible=!1},namlu:(p,y)=>y.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var cb=[Yt(7241612,{roughness:.55,metalness:.25}),Yt(9071429,{roughness:.75}),Yt(6190432,{roughness:.6,metalness:.15})],hb=Yt(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),r0={};function ub(n,t){let e=n+"|"+t;if(r0[e])return r0[e];let i=cb[n%3],r=new bt,s=new bt,a=new bt;return[-1,1].forEach(o=>{E(r,ct(.36,.5,1.7,.16),G.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{E(r,it(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),E(r,it(.07,.07,.42,10),G.celik,o*.62,.27,l,0,0,Math.PI/2)})}),E(r,ct(.95,.3,1.3,.06),G.koyu,0,.45,0),E(r,it(.2,.26,.3,14),G.celik,0,.7,0),E(s,ct(1.35,1.25,.85,.1),i,0,1.45,-.55),E(s,ct(1.42,.12,.92,.03),G.koyu,0,2.02,-.55),E(s,ct(1.42,.12,.92,.03),G.koyu,0,.92,-.55),[-1,1].forEach(o=>{E(s,it(.2,.2,.2,14),G.celik,o*.78,1.78,-.55,0,0,Math.PI/2),E(s,it(.05,.05,.6,8),G.koyu,o*.42,1.75,-1.05)}),E(s,it(.13,.16,.18,12),G.celik,0,2.15,-.55),E(s,ct(.86,.6,.66,.1),i,0,2.52,-.52),E(s,ct(.7,.24,.06,.03),G.siyah,0,2.58,-.18),[-1,1].forEach(o=>{E(s,it(.085,.085,.05,16),hb,o*.18,2.58,-.14,Math.PI/2),E(s,ct(.08,.26,.26,.03),G.koyu,o*.47,2.52,-.52)}),E(s,it(.018,.018,.42,6),G.siyah,.26,3,-.6),E(s,new dn(.06,10,8),G.kirmizi,.26,3.22,-.6),E(s,ct(.36,.05,.04,.01),G.celik,0,2.33,-.18),E(s,ct(.2,.86,.24,.05),i,-.86,1.38,-.5),E(s,We(Ye([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),G.celik,-.86,.86,-.5),t?(E(a,ct(.26,.26,.5,.06),i,0,0,0),E(a,it(.17,.2,.9,16),G.celik,0,0,.6,Math.PI/2),E(a,it(.22,.22,.12,16),G.koyu,0,0,1,Math.PI/2),E(a,it(.15,.15,.13,14),G.siyah,0,0,1,Math.PI/2),E(a,new dn(.24,14,10),G.pirinc,0,.26,.05)):(E(a,ct(.2,.2,.86,.05),i,0,0,.3),E(a,it(.1,.1,.24,12),G.celik,0,0,.78)),r0[e]={alt:ve(r),ust:ve(s),kol:ve(a)}}function zl(n,t){let e=ub(n,t),i=new bt,r=e.alt.clone(),s=e.ust.clone(),a=e.kol.clone();return a.position.set(.9,1.76,-.55),s.add(a),i.add(r,s),{g:i,alt:r,ust:s,kol:a}}function Ul(){let n=new ie(new ir(.95,1.25,36).rotateX(-Math.PI/2),new En({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var Hr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Eg(n,t,e){let i=new Nr,r=new Gn(42,1,.3,200);i.environment=e,i.environmentIntensity=.42;let s=new ks(16777215,8091498,1.35),a=new Ds(16773852,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),a.shadow.normalBias=.05,i.add(s,a,a.target);let o=Ri(64,64,A=>{let x=A.createRadialGradient(32,32,2,32,32,31);x.addColorStop(0,"rgba(255,255,255,.95)"),x.addColorStop(.5,"rgba(255,255,255,.5)"),x.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=x,A.fillRect(0,0,64,64)}),l=[];for(let A=0;A<40;A++){let x=new ia(new As({map:o,transparent:!0,opacity:0,depthWrite:!1}));x.visible=!1,i.add(x),l.push({m:x,t:9})}let c=0,h=(A,x,S,F,z,X=0,D=.5,L=0)=>{let k=l[c++%40];Object.assign(k,{t:0,r:F,vx:X,vy:D,vz:L}),k.m.material.color.set(z),k.m.position.set(A,x,S),k.m.visible=!0},d=null,f=Yt(16777215,{roughness:1,vertexColors:!0}),u=Yt(8017974,{roughness:.95}),p=Yt(13213802,{roughness:.9}),y=Yt(8225414,{roughness:1,flatShading:!0});function g(A,x,S,F){E(A,it(.14,.2,1,8),u,x,.5,S),[0,1,2].forEach(z=>E(A,new Mn(1.5-z*.38,1.6,9),F?m[1]:m[0],x,1.5+z*.95,S))}let m=[Yt(5204803,{roughness:1,flatShading:!0}),Yt(12175564,{roughness:1,flatShading:!0})];function _(A,x,S,F){I();let z=A==="kp"||A==="t1",X=A==="t2",D=n.rng(x*31+A.charCodeAt(0)*7),L=new bt,k=S.olcu;i.add(L);let V=z?12898520:X?14529416:11122877;i.background=new ne(V),i.fog=new Ts(V,26,95);let Z=A==="kp"?yt=>1.25*Math.exp(-((yt+15)**2)/14):()=>0,N=new Pn(130,150,40,150).rotateX(-Math.PI/2).translate(0,0,-45),O=N.attributes.position,K=new Float32Array(O.count*3),nt=new ne(z?13030106:X?12947292:7635021),ut=new ne(z?11715020:X?11763021:6648127),Rt=new ne;for(let yt=0;yt<O.count;yt++){let St=O.getX(yt),wt=O.getZ(yt);O.setY(yt,Z(wt)+Hr(12,45,Math.abs(St))*5),Rt.copy(nt).lerp(ut,.5+.5*Math.sin(St*.31+wt*.17)*Math.sin(St*.07-wt*.23)),K.set([Rt.r,Rt.g,Rt.b],yt*3)}N.setAttribute("color",new Fn(K,3)),N.computeVertexNormals();let ee=new ie(N,f);ee.receiveShadow=!0,L.add(ee);let lt=new bt;for(let yt=0;yt<26;yt++){let St=(yt%2?1:-1)*(9+D()*16),wt=12-yt*4+D()*3;if(X||D()<.25){let vt=E(lt,new nr(.6+D()*.9,0),y,St,.3,wt,D()*3,D()*3,0);vt.scale.y=.7}else g(lt,St,wt,z)}if(L.add(ve(lt)),d={tur:A,as:x,T:S,q:L,t:0,yol:0,v:0,ses:F,tepe:Z,sure:5.8,es:S.kok.parent,is:0,kar:z,n:0,x:0},i.add(S.kok),S.kule.rotation.y=0,S.namlu.rotation.z=.1,A==="db"){d.kut=[];for(let yt=0;yt<2+x;yt++){let St=new bt,wt=.36+D()*.12,vt=4.6+D()*1.6;E(St,it(wt,wt,vt,14),u,0,0,0,0,0,Math.PI/2),[-1,1].forEach(Bt=>E(St,it(wt*.9,wt*.9,.03,14),p,Bt*vt/2,0,0,0,0,Math.PI/2));let _t=ve(St);_t.position.set((D()-.5)*.8,wt,-k.L/2-6-yt*2.4),L.add(_t),d.kut.push({m:_t,r:wt})}}if(A==="zh"){let yt=zl(1,1);yt.g.position.set(-3.5,0,-15),yt.g.rotation.y=-.2,L.add(yt.g),d.rb=yt,d.top=[]}if(A==="pj"){d.hd=[-.42,0,.42].map((St,wt)=>{let vt=new bt;E(vt,it(.9,.9,.12,24),G.beyaz,0,1.7,0,Math.PI/2),E(vt,it(.6,.6,.13,24),G.kirmizi,0,1.7,.01,Math.PI/2),E(vt,it(.27,.27,.14,20),G.beyaz,0,1.7,.02,Math.PI/2),E(vt,Me(.14,1.6,.1),u,0,.8,-.05);let _t=ve(vt),Bt=15+wt*1.5;return _t.position.set(-Math.sin(St)*Bt,-3,-Math.cos(St)*Bt),L.add(_t),{m:_t,a:St,g:0}});let yt=new _n(.12,1.5+x*.35,15,24,1,!0).translate(0,-7.5,0).rotateX(Math.PI/2);d.isin=new ie(yt,new En({color:16774095,transparent:!0,opacity:.2,depthWrite:!1,side:fi})),d.isin.position.set(S.olcu.L*.1,0,0),L.add(d.isin)}A==="rd"&&(d.hd=[[-5,-9],[4.5,-12],[-1,-16]].slice(0,x).map(([yt,St])=>{let wt=E(L,new nr(1.7,0),y,yt,.8,St);wt.scale.set(1.2,.8,.8),wt.castShadow=!0;let vt=zl(yt>0?2:0,0);vt.g.position.set(yt,0,St-1.6),L.add(vt.g);let _t=E(L,new Mn(.34,.7,4).rotateX(Math.PI),Yt(14263083),yt,5,St-1.6);return _t.scale.setScalar(.001),{o:_t,u:Math.hypot(yt,St),g:0}}),d.hlk=new ie(new ir(.94,1,64).rotateX(-Math.PI/2),new En({color:5148579,transparent:!0,opacity:.55,depthWrite:!1})),d.hlk.position.y=.08,L.add(d.hlk),d.sure=5.4),A[0]==="t"&&(d.yol=-11,d.sure=6.6),A==="mt"&&(d.sure=5.2)}function T(A){if(!d)return!0;let x=d,S=x.T,F=S.olcu;x.t+=A;let z=x.t,X=x.tur[0]==="t",D=x.tur==="db"?2.7:x.tur==="kp"?3.9:x.tur==="mt"?1.2+Hr(.6,3,z)*(6+x.as*1.6):X?Math.min(6,Math.max(0,-x.yol)*1.6):0;x.v+=(D-x.v)*(1-Math.exp(-A*3)),x.yol+=x.v*A;let L=-x.yol,k=F.L*.4,V=x.tepe(L-k),Z=x.tepe(L+k);if(S.kok.position.set(0,Math.max((V+Z)/2,x.tepe(L)-.05),L),S.kok.rotation.set(Math.atan2(V-Z,2*k),0,0),(x.is-=A)<0&&x.v>.6){x.is=.09;let N=x.kar?15134193:11115650;[-1,1].forEach(O=>h(O*F.en*.82,.3+Z,L+F.L*.5,.35+x.v*.05,N,O*.4,.5+x.v*.08,1)),x.tur==="mt"&&[-1,1].forEach(O=>h(O*F.en*.6,F.yuk*.78,L+F.L*.52,.3,8750986,0,1.2,1.2))}if(x.tur==="db"){let O=L-F.bic-.1;x.kut.forEach(K=>{let nt=K.m,ut=O-K.r;nt.position.z>ut&&(nt.rotation.x-=(nt.position.z-ut)/K.r,K.deg||(K.deg=1,x.ses("tik"),h(nt.position.x,.4,nt.position.z,.8,11115650)),nt.position.z=ut),K.deg&&(O=nt.position.z-K.r)})}if(x.tur==="zh"){if(x.rb.kol.rotation.x=-(.2+.8*Math.max(0,Math.sin((z-.2)*3.3))),x.n<3&&z>.9+x.n*1.25){let N=E(x.q,new dn(.42,16,12),Yt(10127978),-3.2,2.6,-14.4);N.castShadow=!0;let O=(x.n-1)*.5,K=F.yuk*.55,nt=L-F.L*.5,ut=.95;x.top.push({m:N,vx:(O+3.2)/ut,vy:(K-2.6)/ut+4.9*ut,vz:(nt+14.4)/ut,S:ut}),x.n++,x.ses("havan")}x.top.forEach(N=>{N.vy-=9.8*A,N.m.position.x+=N.vx*A,N.m.position.y+=N.vy*A,N.m.position.z+=N.vz*A,(N.S-=A)<=0&&!N.s&&(N.s=1,N.vz*=-.42,N.vx=-N.vx*.6-1.5,N.vy=4.5,x.ses("celik"),h(N.m.position.x,N.m.position.y,N.m.position.z,.5,12104872)),N.m.position.y<.42&&N.s&&(N.m.position.y=.42,N.vy=Math.abs(N.vy)*.45,N.vx*=.8,N.vz*=.8)})}if(x.tur==="pj"){let N=-.62+Hr(.4,4.6,z)*1.24;S.kule.rotation.y=N,x.isin.position.set(0,F.yuk+.35,-.6),x.isin.rotation.set(-.1,N,0),x.hd.forEach(O=>{N>O.a-.1&&!O.s&&(O.s=1,x.ses("tam")),O.g+=((O.s?1:0)-O.g)*(1-Math.exp(-A*4)),O.m.position.y=-3+3*O.g,O.m.rotation.y=O.a})}if(x.tur==="rd"){let N=Hr(.4,3.8,z)*21;x.hlk.scale.set(N+.01,1,N+.01),x.hlk.material.opacity=.55*(1-Hr(15,21,N)),x.hd.forEach(O=>{N>O.u&&!O.s&&(O.s=1,x.ses("tam")),O.g+=((O.s?1:0)-O.g)*(1-Math.exp(-A*5)),O.o.scale.setScalar(Math.max(.001,O.g)),O.o.position.y=3.6+Math.sin(z*2)*.12,O.o.rotation.y=z})}if(X){if(S.kule.rotation.y=Math.sin(Hr(2,5.4,z)*Math.PI*2)*.5,S.namlu.rotation.z=.08+Hr(2.2,4.2,z)*.3-Hr(4.6,5.6,z)*.2,z>4.3&&!x.ates){x.ates=1,x.gr=.32;let N=S.ucu(qe(0,0,0));for(let O=0;O<5;O++)h(N.x,N.y,N.z-O*.3,.45+O*.1,12171700,0,.5,-2-O);x.ses("top")}x.gr=(x.gr||0)*Math.exp(-A*9)}return S.guncelle(x.yol,x.gr||0,z),l.forEach(N=>{if(!N.m.visible)return;if(N.t+=A,N.t>1.5){N.m.visible=!1;return}N.m.position.x+=N.vx*A,N.m.position.y+=N.vy*A,N.m.position.z+=N.vz*A;let O=N.t/1.5;N.m.scale.setScalar(N.r*(1.6+O*3.4)),N.m.material.opacity=.6*Math.min(1,N.t*5)*(1-O)}),z>x.sure}function b(A,x){if(!d)return;let S=d,F=S.T.olcu,z=-S.yol,X=A<x?1.55:1,L=(6.5+F.L*.95)*X;r.aspect=A/x,r.updateProjectionMatrix();let k=-.72,V=F.yuk*1.05+1.2,Z=z,N=z-1.2,O=F.yuk*.5;S.tur==="pj"||S.tur==="rd"?(k=Math.PI-.5,V=F.yuk*1.9+1.5,N=z-6,O=1):S.tur==="zh"?(k=-1.35,V=F.yuk+1.4,N=z-1.6,L*=1.12):S.tur==="mt"?(k=2.45-Hr(0,5,S.t)*.75,N=z+.6,O=F.yuk*.6):S.tur[0]==="t"?(k=-.9+Hr(1,6.4,S.t)*1.7,Z=N=Math.min(z,3)*.6,V=F.yuk*.9+1,O=F.yuk*.62):k=-.82+S.t*.03,r.position.set(Math.sin(k)*L,V,Z-Math.cos(k)*L),r.lookAt(0,O,N),a.target.position.set(0,0,z-3),a.position.set(-9,17,z-12),t.render(i,r)}function I(){if(!d)return;let A=d;d=null,l.forEach(x=>{x.m.visible=!1}),i.remove(A.T.kok),A.T.kok.position.set(0,0,0),A.T.kok.rotation.set(0,0,0),A.es&&A.es.add(A.T.kok),di(A.q)}return{basla:_,adim:T,ciz:b,bitir:I}}var Tg=(n,t)=>t.fk?_g(n,t):gg(n,t),gr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function ai(n){return po(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new ne(e),r=t.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return t.setAttribute("color",new Fn(s,3)),t}))}var fb=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function Ag(n,t){let e=new bu({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=oa,e.toneMapping=bl,e.toneMappingExposure=.86;let i=new Nr,r=new Gn(44,1,.5,420),s=new Gn(44,1,.5,420),a=new uo(e),o=a.fromScene(new Au,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new ks(16777215,8947848,1.2),c=new Ds(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new Ts(16777215,40,190);let h=new wi({vertexColors:!0,flatShading:!0}),d=new wi({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],u=0,p=0,y=0,g=1,m=1;function _(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[u])),e.setSize(g,m,!1),c.castShadow=u<4}function T(v){if(p++,y+=v,p<80)return;let w=y/p;p=0,y=0,w>.026&&u<f.length-1&&(u++,_())}let b=null;function I(v,w){g=v,m=w,b&&b(),[r,s].forEach(P=>{P.aspect=v/w,P.fov=v>=w?50:57,P.updateProjectionMatrix()}),_()}function A(v,w){let P=t.rng(w);return Ri(256,256,U=>{for(let H=0;H<4;H++){U.fillStyle=v[Math.floor(P()*3)],U.fillRect(0,H*64,256,64),U.strokeStyle="rgba(80,48,18,.3)",U.lineWidth=2;for(let et=0;et<5;et++){let rt=H*64+6+P()*52,Mt=P()*8-4;U.beginPath(),U.moveTo(0,rt),U.bezierCurveTo(80,rt+Mt,170,rt-Mt,256,rt),U.stroke()}U.fillStyle="rgba(66,38,14,.75)",U.fillRect(0,H*64,256,3),U.beginPath(),U.arc(12,H*64+32,3.4,0,7),U.arc(244,H*64+32,3.4,0,7),U.fill()}},!0)}let x={a:Yt(16777215,{map:A(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Yt(16777215,{map:A(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Yt(16777215,{map:A(["#80552C","#744A25","#8C6034"],13),roughness:.9})};x.a.userData.kutuUv=x.b.userData.kutuUv=x.k.userData.kutuUv=.42;let S=Yt(5857642,{roughness:.5,metalness:.4}),F=Yt(2365197,{roughness:1}),z=Yt(14997176,{roughness:.95,side:fi}),X=Yt(13482894,{roughness:1}),D=Yt(8226445,{roughness:.4,metalness:.5}),L=[];function k(v){let w=0;for(let P of L){let U=(v-P.z)/P.w;if(U>-.5&&U<.5){let H=Math.cos(U*Math.PI);w+=P.h*H*H}}return w}let V=v=>1-gr(26,62,v),Z=null,N=null,O=null,K=null,nt=0,ut=new ie(new dn(330,24,16),new En({side:Qn,fog:!1,depthWrite:!1}));ut.renderOrder=-2,i.add(ut);function Rt(v,w,P,U){let H=new Ai(v,w,Math.max(1,P.length)),et=new Rn;return H.count=P.length,P.forEach((rt,Mt)=>{et.position.set(rt[0],rt[1],rt[2]),et.rotation.set(0,rt[4]||0,0),et.scale.setScalar(rt[3]),rt[5]&&(et.scale.y*=rt[5]),et.updateMatrix(),H.setMatrixAt(Mt,et.matrix)}),H.castShadow=!!U,H.receiveShadow=!!U,H.frustumCulled=!1,Z.add(H),H}function ee(v,w,P,U,H){L=U||[],Z&&(di(Z),di(N)),O=fb[v];let et=O,rt=t.rng(w*313+7);Z=new bt,N=new bt,i.add(Z,N),nt=P,i.fog.color.set(et.sis),i.fog.near=45,i.fog.far=et.bitki==="us"||et.bitki==="volkan"?210:230,l.color.set(et.goge[0]),l.groundColor.set(et.goge[1]),l.intensity=et.goge[2],c.color.set(et.gunes[0]),c.intensity=et.gunes[1],ut.material.map&&ut.material.map.dispose();let Mt="#"+new ne(et.sis).getHexString();ut.material.map=Ri(512,512,(Gt,ae,Ae)=>{let Be=Gt.createLinearGradient(0,0,0,Ae);if(Be.addColorStop(0,et.gok[0]),Be.addColorStop(.3,et.gok[0]),Be.addColorStop(.42,et.gok[1]),Be.addColorStop(.495,et.gok[2]),Be.addColorStop(.51,Mt),Be.addColorStop(1,Mt),Gt.fillStyle=Be,Gt.fillRect(0,0,ae,Ae),et.bitki==="us"){Gt.fillStyle="rgba(215,226,242,.75)";for(let ni=0;ni<190;ni++)Gt.beginPath(),Gt.arc(rt()*ae,Ae*(.1+rt()*.36),.35+rt()*.5,0,7),Gt.fill()}}),ut.material.needsUpdate=!0;let zt=34,Xt=-(P+190),me=new Pn(200,zt-Xt,66,Math.round((zt-Xt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(zt+Xt)/2),ce=me.attributes.position,ze=new Float32Array(ce.count*3),Re=et.yer.map(Gt=>new ne(Gt)),De=new ne(et.yol),pn=new ne;for(let Gt=0;Gt<ce.count;Gt++){let ae=ce.getX(Gt),Ae=ce.getZ(Gt),Be=Math.abs(ae),ni=Math.sin(ae*.19+Ae*.11)+Math.sin(ae*.07-Ae*.17+2)*1.2,vn=gr(13,40,Be)*(2.4+ni*1.7)+Math.max(0,Be-38)*.16+(Be>4?Math.sin(ae*.9+Ae*.7)*.05:0)+k(Ae)*V(Be);ce.setY(Gt,vn),pn.copy(Re[0]).lerp(Re[1],gr(-1,1.6,ni)).lerp(Re[2],gr(.55,1,Math.sin(ae*.37-Ae*.29))*.6),pn.lerp(De,(1-gr(2.6,5.2,Be))*.85),ze.set([pn.r,pn.g,pn.b],Gt*3)}me.setAttribute("color",new Fn(ze,3)),me.computeVertexNormals();let Ge=new ie(me,new wi({vertexColors:!0}));Ge.receiveShadow=!0,Z.add(Ge);let On=Gt=>{let ae=new Pn(.62,zt-Xt,1,Math.round((zt-Xt)/1.6)).rotateX(-Math.PI/2).translate(Gt,.02,(zt+Xt)/2),Ae=ae.attributes.position;for(let Be=0;Be<Ae.count;Be++)Ae.setY(Be,Ae.getY(Be)+k(Ae.getZ(Be)));return ae.computeVertexNormals(),ae},Gi=[];[-1.05,1.05].forEach(Gt=>Gi.push([On(Gt),De.clone().multiplyScalar(.84)]));let yi=new ie(ai(Gi),h);yi.receiveShadow=!0,Z.add(yi);let Zr=(Gt,ae)=>{let Ae=Math.abs(Gt),Be=Math.sin(Gt*.19+ae*.11)+Math.sin(Gt*.07-ae*.17+2)*1.2;return gr(13,40,Ae)*(2.4+Be*1.7)+Math.max(0,Ae-38)*.16+k(ae)*V(Ae)},Cr=[],vs=[],Z0=[],_f=()=>rt()<.5?-1:1;for(let Gt=zt-14;Gt>Xt+20;Gt-=2.1){let ae=_f()*(17+rt()*rt()*62);Cr.push([ae,Zr(ae,Gt)-.1,Gt,.9+rt()*.9,rt()*6])}for(let Gt=zt-10;Gt>Xt+20;Gt-=5.5){let ae=_f()*(16.5+rt()*40);vs.push([ae,Zr(ae,Gt)-.2,Gt+rt()*3,.8+rt()*1.1,rt()*6])}for(let Gt=zt;Gt>Xt+30;Gt-=1.5){let ae=_f()*(4.6+rt()*13);Z0.push([ae,Zr(ae,Gt),Gt,.12+rt()*.22,rt()*6,.7])}let Po=(Gt,ae)=>ai([[new nr(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Gt],[new nr(.8,0).translate(1.2,.35,.4),ae]]),q0=(Gt,ae,Ae)=>ai([[it(.18,.26,1.2,7).translate(0,.6,0),Ae?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Be=>[[new Mn(1.7-Be*.36,1.9,8).translate(0,1.9+Be*1,0),Be%2?Gt:ae],...Ae?[[new Mn(1.2-Be*.26,1.34,8).translate(0,2.2+Be*1,0),"#BFCDD4"]]:[]])]),ey=(Gt,ae)=>ai([0,1,2,3].map(Ae=>[it(2.3-Ae*.35,2.7-Ae*.35,1.8,7).rotateY(Ae).translate(Math.sin(Ae)*.25,.9+Ae*1.75,0),Ae%2?Gt:ae]).concat([[it(2,1.5,.9,7).translate(.2,7.6,0),Gt]])),Ir=et.bitki;if(Ir==="cam"&&(Rt(q0("#3d5234","#33472d"),h,Cr),Rt(Po("#7c8078","#6d716a"),h,vs)),Ir==="kar"&&(Rt(q0("#94a9a8","#8b9f9f",!0),h,Cr),Rt(Po("#b9c6cf","#abb9c4"),h,vs)),Ir==="kanyon"&&(Rt(ey("#a35c3e","#b56d48"),h,vs.map(Gt=>[Gt[0]*1.35,Gt[1]-.4,Gt[2],Gt[3],Gt[4]])),Rt(Po("#a8623f","#8f5236"),h,Cr.filter((Gt,ae)=>ae%2)),Rt(ai([[new er(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Gt=>[[new er(.17,.5,3,7).rotateZ(Math.PI/2).translate(Gt*.5,1.2+Gt*.25,0),"#577246"],[new er(.17,.7,3,7).translate(Gt*.82,1.65+Gt*.25,0),"#5e7a4c"]])]),h,Cr.filter((Gt,ae)=>ae%2===0))),Ir==="volkan"&&(Rt(ai([[new Mn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new Mn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),h,Cr.filter((Gt,ae)=>ae%2)),Rt(Po("#4a3a3b","#3d2f31"),h,vs),Rt(ai([[new _n(1.5,1.7,.1,9),"#a8482b"],[new _n(.95,1,.13,8),"#c9683a"]]),new En({vertexColors:!0}),vs.map((Gt,ae)=>[Math.sign(Gt[0])*(15+ae*7%9),Zr(15+ae*7%9,Gt[2])+.22,Gt[2]-4,1,0]).filter((Gt,ae)=>ae%2))),Ir==="us"){let Gt=ai([[Me(6,3.4,5,0,1.7,0),"#3c4b57"],[new _n(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[Me(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),ae=ai([...[-1,1].flatMap(vn=>[-1,1].map(js=>[it(.1,.12,6,6).translate(vn*.9,3,js*.9),"#46535e"])),[Me(2.6,.2,2.6,0,6,0),"#46535e"],[Me(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[Me(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),Ae=ai([[Me(.12,1.7,.12,-1.6,.85,0),"#53616b"],[Me(3.2,.09,.06,0,1.45,0),"#5b6973"],[Me(3.2,.09,.06,0,.8,0),"#5b6973"]]),Be=vs.filter((vn,js)=>js%3===0).map(vn=>[Math.sign(vn[0])*(24+Math.abs(vn[0])*.5),.4+Zr(24+Math.abs(vn[0])*.5,vn[2])*.6,vn[2],1,0]);Rt(Gt,h,Be),Rt(new Pn(1.5,.7).translate(1.9,2.6,2.56),new En({color:12560744}),Be),Rt(ae,h,vs.filter((vn,js)=>js%3===1));let ni=[];for(let vn=zt;vn>Xt+20;vn-=3.2)ni.push([-15.5,.2,vn,1,Math.PI/2],[15.5,.2,vn,1,Math.PI/2]);Rt(Ae,h,ni),Rt(Po("#4a5a5e","#3e4c52"),h,Cr.filter((vn,js)=>js%3===0))}Rt(new nr(1,0),new wi({color:new ne(et.yer[1]).lerp(new ne(9079430),.35),flatShading:!0}),Z0),Qx(w,P,Zr,H);let ko=[],ny=new ne(et.sis);for(let Gt=0;Gt<46;Gt++){let ae=-2.9+5.8*(Gt+rt()*.7)/46,Ae=215+rt()*60,Be=20+rt()*34*(.45+Math.min(1,Math.abs(ae)*1.5)),ni=new ne(et.dag[Gt%2]).lerp(ny,(Ae-215)/110+.12),vn=Ir==="kanyon"?new _n(15+rt()*9,24+rt()*10,Be*.8,7):new Mn(26+rt()*24,Be,7,3);vn.rotateY(rt()*6).translate(Math.sin(ae)*Ae,Be*.36-3,-Math.cos(ae)*Ae),ko.push([vn,ni]),Ir==="kar"&&ko.push([new Mn(9+rt()*5,Be*.3,7).translate(Math.sin(ae)*(Ae-1),Be*.76-2,-Math.cos(ae)*(Ae-1)),"#d9e3e9"])}Ir==="volkan"&&(ko.push([new _n(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new _n(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Gt,ae])=>{for(let Ae=0;Ae<7*ae;Ae++){let Be=13+Ae*6.63,ni=70-Ae*9.4,vn=Gt+Math.sin(Ae*1.7)*.07;ko.push([Me(2.6+Ae*.35,12.4,2.6).rotateX(-.62).rotateY(-vn).translate(52+Math.sin(-vn)*Be*.97,ni,-205+Math.cos(vn)*Be*.97),Ae%2?"#b9552f":"#c26238"])}}));let iy=new ie(ai(ko),new wi({vertexColors:!0,flatShading:!0,fog:!1}));if(N.add(iy),Ir==="us"){let Gt=new ie(new Rs(15,40),new En({fog:!1,map:Ri(256,256,ae=>{ae.fillStyle="#cdd7e2",ae.fillRect(0,0,256,256),ae.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(Ae=>{ae.beginPath(),ae.arc(...Ae,0,7),ae.fill()})})}));Gt.position.set(74,96,-260),Gt.lookAt(0,0,0),N.add(Gt)}let J0=[];for(let Gt=0;Gt<13;Gt++){let ae=-2.4+4.8*rt(),Ae=235,Be=62+rt()*60,ni=3.4+rt()*3.4;for(let vn=0;vn<5;vn++)J0.push([new ml(1,2).scale(ni*(1.7+rt()),ni*(.55+rt()*.3),ni).translate(Math.sin(ae)*Ae+(vn-2)*ni*1.5,Be+rt()*ni*.6,-Math.cos(ae)*Ae),"#ffffff"])}let ry=new ie(ai(J0),new wi({color:new ne(et.gok[1]).lerp(new ne(16777215),Ir==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new ne(et.gok[1]).multiplyScalar(.25)}));N.add(ry),[Z,N].forEach(Gt=>Gt.traverse(ae=>{ae!==Gt&&(ae.updateMatrix(),ae.matrixAutoUpdate=!1)})),yt.count=0,St.length=0,xt.forEach(Gt=>{Gt.visible=!1}),Ot()}let lt=170,yt=new Ai(new jn(1,1,1),Yt(16777215,{roughness:.85}),lt),St=[],wt=new Rn,vt=new ne;for(let v=0;v<lt;v++)yt.setColorAt(v,vt.set(16777215));yt.count=0,yt.frustumCulled=!1,yt.castShadow=!0,i.add(yt);let _t=["#B9854C","#A97540","#C29158","#8a5a2c"],Bt=Math.random;function ue(v,w,P,U,H,et,rt=1){$e.on&&(et=Math.ceil(et*.4),U*=.75);for(let Mt=0;Mt<et;Mt++){let zt=Bt()*6.28,Xt=Bt()*U*.8;St.push({x:v+Math.cos(zt)*Xt,y:w+Math.sin(zt)*Xt,z:P+Bt()*.2,vx:(Math.cos(zt)*2.6+(Bt()-.5)*2)*rt,vy:(2+Math.sin(zt)*2.4+Bt()*3)*rt,vz:(-1.2-Bt()*3.4)*rt,a:Bt()*6,b:Bt()*6,va:(Bt()-.5)*9,vb:(Bt()-.5)*7,w:U*(.22+Bt()*.34),h:U*(.12+Bt()*.16),d:.1+Bt()*.08,om:1.5+Bt()*.6,c:H&&Mt%3===0?H:_t[Mt%4]})}St.length>lt&&St.splice(0,St.length-lt)}function be(v){for(let w=St.length-1;w>=0;w--){let P=St[w];P.vy-=12*v,P.x+=P.vx*v,P.y+=P.vy*v,P.z+=P.vz*v,P.a+=P.va*v,P.b+=P.vb*v;let U=k(P.z)+.08;P.y<U&&(P.y=U,P.vy<-1?P.vy*=-.28:P.vy=0,P.vx*=.7,P.vz*=.7,P.va*=.6,P.vb*=.6),(P.om-=v)<=0&&St.splice(w,1)}yt.count=St.length,St.forEach((w,P)=>{let U=Math.min(1,w.om*2.4);wt.position.set(w.x,w.y,w.z),wt.rotation.set(w.a,w.b,w.a*.6),wt.scale.set(w.w*U,w.h*U,w.d*U),wt.updateMatrix(),yt.setMatrixAt(P,wt.matrix),yt.setColorAt(P,vt.set(w.c))}),yt.instanceMatrix.needsUpdate=!0,yt.instanceColor.needsUpdate=!0}let Ie=Ri(64,64,v=>{let w=v.createRadialGradient(32,32,2,32,32,31);w.addColorStop(0,"rgba(255,255,255,.85)"),w.addColorStop(.5,"rgba(255,255,255,.4)"),w.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=w,v.fillRect(0,0,64,64)}),xt=[];for(let v=0;v<44;v++){let w=new ia(new As({map:Ie,transparent:!0,opacity:0,depthWrite:!1}));w.visible=!1,i.add(w),xt.push(w)}function It(v,w,P,U,H,et,rt=0,Mt=0,zt=0,Xt=.42){for(let me=0;me<U;me++){let ce=xt.find(ze=>!ze.visible);if(!ce)return;ce.visible=!0,ce.material.color.set(et||O.yol).multiplyScalar(.8),ce.material.opacity=0,ce.position.set(v+(Bt()-.5)*H,w+(Bt()-.5)*H*.6,P+(Bt()-.5)*H),ce.userData={vx:rt*(.4+Bt()*.6)+(Bt()-.5)*.7,vy:Mt*(.4+Bt()*.6)+.25+Bt()*.4,vz:zt*(.4+Bt()*.6)+(Bt()-.5)*.7,r:H*(.8+Bt()*.5),t:0,om:.9+Bt()*.5,g:Xt},ce.scale.setScalar(.01)}}function Pt(v){xt.forEach(w=>{if(!w.visible)return;let P=w.userData;if(P.t+=v,P.t>=P.om){w.visible=!1;return}let U=P.t/P.om;P.vx*=Math.exp(-v*2),P.vz*=Math.exp(-v*2),w.position.x+=P.vx*v,w.position.y+=P.vy*v,w.position.z+=P.vz*v,w.scale.setScalar(P.r*(.8+U*1.5)),w.material.opacity=Math.min(1,U*7)*(1-U)*P.g})}let Zt={};function Ut(v,w,P,U,H){let et=[v,w,P,U,H].join("|");if(Zt[et])return Zt[et];let rt=v==="kapak"?t.kapak(64):t.tahta(v,64,w,P,U,H),Mt=new ra(rt);Mt.colorSpace=ui,Mt.anisotropy=4;let zt=Yt(16777215,{map:Mt,alphaTest:.5,roughness:.8});return zt.userData.oran=rt.olcu/64,Zt[et]=zt}let ge=(()=>{let v=new as;return v.moveTo(-1,.9),v.lineTo(0,1),v.lineTo(1,.9),v.lineTo(.94,-.15),v.quadraticCurveTo(.7,-.75,0,-1),v.quadraticCurveTo(-.7,-.75,-.94,-.15),v.closePath(),v})(),Qt={yuvarlak:new _n(1,1,.2,32).rotateX(Math.PI/2),kare:new jn(2,2,.2),kalkan:new aa(ge,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};Qt.kapak=Qt.yuvarlak;let xe=new Pn(1,1),ye=new jn(1,1,1),te=[],J=[];function Ot(){Vt.visible=Fe.visible=!1,se.forEach(v=>{v.visible=!1}),W([],0),te.forEach(v=>i.remove(v)),te=[],J.forEach(v=>di(v.g)),J=[],ci&&(di(ci.g),ci=null),K0(),Object.values(Ro).forEach(v=>v.forEach(w=>{w.visible=!1}))}let $t=new dn(.5,18,14),we={kar:Yt(14542572,{roughness:.95}),cam:Yt(11106618),kanyon:Yt(6258566),volkan:Yt(10129034),us:Yt(9075270)},kt=()=>{let v=new ie($t,we[O.bitki]);return v.castShadow=!0,i.add(v),te.push(v),v},on=()=>we[O.bitki].color.getHex(),se=[Ul(),Ul(),Ul(),Ul()];se.forEach(v=>i.add(v));let _e=(v,w,P,U)=>{let H=se[v];H.visible=U>.01,H.visible&&(H.position.set(w,k(P)+.09,P),H.material.opacity=.8*U)},B=new Mn(.26,.5,4).rotateX(Math.PI),R=Yt(14263083,{roughness:.6}),st=[0,1,2].map(()=>{let v=new ie(B,R);return v.visible=!1,i.add(v),v}),W=(v,w)=>st.forEach((P,U)=>{let H=v[U];P.visible=!!H,H&&(P.position.set(H.x,H.y+H.r+(H.guc?2.1:H.tip==="robot"?1.3:.55)+Math.sin(w*2)*.08,H.z),P.rotation.y=w*.8)});function tt(v,w,P){let U=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let H=0;H<20;H++){let et=Bt()*6.28;St.push({x:v+Math.cos(et)*.5,y:w-.7+Bt()*1.7,z:P-.4+Bt()*.4,vx:Math.cos(et)*2.6,vy:2+Bt()*3.4,vz:Math.sin(et)*2.2,a:Bt()*6,b:Bt()*6,va:(Bt()-.5)*6,vb:(Bt()-.5)*5,w:.25+Bt()*.4,h:.18+Bt()*.3,d:.14+Bt()*.2,om:1.9+Bt()*.7,c:U[H%4]})}}function At(v){if(v.tip==="fici"){qx(v);return}let w=new bt,P=new bt;w.add(P),w.userData={tb:P,k:""},v.nes=w;let U=v.kilit?"kapak":v.sekil,H=new ie(Qt[U],v.zirh||v.kilit?S:x.k);H.scale.set(v.r*(v.zirh?1.05:.99),v.r*(v.zirh?1.05:.99),1),H.castShadow=!0,H.receiveShadow=!0;let et=new ie(xe,Ut(U,v.renk,0,v.no,v.zirh));if(et.position.z=.108,et.receiveShadow=!0,P.add(H,et),w.userData.yz=et,w.userData.bd=H,v.tip==="robot"){let rt=zl(v.tn,v.atar);w.add(rt.g),w.userData.rb=rt,v.guc&&(w.userData.cb=mt(w),rt.g.scale.setScalar(1.16))}if(v.tip==="balon"){let rt=Zx(v.renk).clone();rt.position.y=v.r,w.add(rt)}if(v.tip==="araba"){let rt=new ie(ye,x.a);rt.castShadow=!0,w.add(rt),w.userData.kz=rt;let Mt=new bt;E(Mt,Me(1.9,.3,1.1),x.b,0,.62,0),[-.6,.6].forEach(Xt=>[-.5,.5].forEach(me=>E(Mt,it(.3,.3,.16,14),G.siyah,Xt,.3,me,Math.PI/2)));let zt=ve(Mt);zt.traverse(Xt=>{Xt.castShadow=!0}),w.add(zt),w.userData.ar=zt}if(v.tip==="dik"||v.tip==="cik"||v.tip==="kacak"){let rt=new ie(ye,x.a);if(rt.castShadow=!0,w.add(rt),w.userData.kz=rt,v.tip!=="cik"){let Mt=new ie(ye,x.k);Mt.castShadow=!0,w.add(Mt),w.userData.ay=Mt}}v.tip==="ip"&&[-1,1].forEach(rt=>{let Mt=new ie(ye,X);w.add(Mt),w.userData["i"+rt]=Mt}),i.add(w),te.push(w)}let Dt=[2238508,13208110,15327172].map(v=>new En({color:v,fog:!1})),dt=new Pn(1,1),mt=v=>{let w=new bt;return Dt.forEach((P,U)=>{let H=new ie(dt,P);H.position.z=U*.012,w.add(H)}),w.children[0].scale.set(2.14,.34,1),w.children[2].scale.set(.05,.34,1),w.children[2].position.x=-1+2*.35,v.add(w),w};function Lt(v){v.nes&&(i.remove(v.nes),te=te.filter(w=>w!==v.nes),v.nes=null)}function q(v,w){let P=v.nes;if(!P)return;let U=P.userData;if(v.tip==="fici"){Jx(v,w);return}let H=(v.k===void 0?1:v.k)*(v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)));if(v.k!==void 0&&P.scale.setScalar(.3+.7*H),P.visible=H>.01,!P.visible)return;let et=v.kilit?"kapak":v.sekil,rt=Math.max(0,Math.min(3,Math.ceil((1-v.hp/v.mhp)*3))),Mt=et+rt;if(U.k!==Mt){U.k=Mt;let ce=Ut(et,v.renk,et==="kapak"?0:rt,v.no,v.zirh);U.yz.material=ce,U.yz.scale.setScalar(ce.userData.oran*v.r),et!=="kapak"&&U.bd.geometry!==Qt[et]&&(U.bd.geometry=Qt[et])}let zt=1-(1-H)*(1-H),Xt=v.tip==="dik"||v.tip==="kacak"||v.tip==="cik"||v.tip==="araba";U.ar&&U.ar.position.set(0,-v.y,-.25);let me=Xt?(1-zt)*(v.y+v.r+.4):0;if(P.position.set(v.x,v.y-me,v.z),U.tb.scale.setScalar(Xt?1:.25+.75*zt),U.tb.rotation.set(-v.sal*.16+Math.sin(w*11)*v.sal*.05,Xt?Math.PI*(1-gr(.62,1,H)):0,(v.a||0)*.6+(v.don||0)),U.cb){let ce=Math.max(.001,v.hp/v.mhp),ze=U.cb.children[1];U.cg=(U.cg===void 0?1:U.cg)+(ce-(U.cg===void 0?1:U.cg))*.14,ze.scale.set(2*U.cg,.2,1),ze.position.x=-1+U.cg,U.cb.position.set(0,2.55,.3)}if(U.rb){let ce=U.rb;ce.g.position.y=-v.y,ce.alt.rotation.y=v.ay||0,ce.ust.rotation.z=(v.eg||0)+Math.sin(w*11)*v.sal*.03,ce.kol.rotation.x=-(v.kolA||0)+(v.atar?0:.7),P.scale.setScalar(.6+.4*zt)}if(U.kz){let ce=v.y-0;U.kz.scale.set(.2,ce+.2,.16),U.kz.position.set(0,-ce/2,-.2),U.ay&&(U.ay.scale.set(1,.16,.5),U.ay.position.set(0,-v.y+.08,-.2))}v.tip==="ip"&&[-1,1].forEach(ce=>{let ze=U["i"+ce],Re=ce*v.r*.55,De=v.r*.6,pn=v.bx+ce*v.r*.55-v.x,Ge=v.by-v.y,On=Math.hypot(pn-Re,Ge-De);ze.scale.set(.055,On*zt,.055),ze.position.set((Re+pn)/2,(De+Ge)/2,0),ze.rotation.z=-Math.atan2(pn-Re,Ge-De)})}function gt(v,w){let P=new bt;v(P);let U=ve(P);U.position.z=w,i.add(U);let H={g:U,gel:0,git:null,h:9};return J.push(H),H}let pt=(v,w,P,U)=>gt(H=>{P.forEach(rt=>{E(H,Me(w-v+.5,.12,.12),D,(v+w)/2,rt,-.26),E(H,Me(w-v+.5,.05,.2),S,(v+w)/2,rt-.09,-.26)});let et=Math.max(...P)+.6;[v-.35,w+.35].forEach(rt=>{E(H,Me(.34,et,.34),S,rt,et/2,-.26),E(H,Me(.9,.2,1.1),x.k,rt,.1,-.26)})},U),Ht=(v,w,P,U)=>gt(H=>{E(H,Me(w-v+1.6,.38,.38),x.a,(v+w)/2,P+.2,0),[v-.3,w+.3].forEach((et,rt)=>{E(H,Me(.4,P+.4,.4),x.a,et,P/2+.2,0),E(H,Me(.24,1.9,.24),x.k,et+(rt?-.65:.65),P-.65,0,0,0,rt?-.78:.78),E(H,Me(1.3,.24,1.3),x.k,et,.12,0),[-1,1].forEach(Mt=>E(H,Me(.2,1.5,.2),x.k,et,.7,Mt*.45,Mt*.6))})},U),Nt=(v,w)=>gt(P=>{v.forEach(([U,H])=>{let et=fe(H).clone();et.position.set(U,H/2,.55),P.add(et),et.children.forEach(rt=>{rt.geometry=rt.geometry.clone()})})},w),Ft={};function fe(v){if(Ft[v])return Ft[v];let w=new bt,P=v*.13;E(w,Me(v*.94,v*.94,v*.94),x.b);for(let U of[-1,1])for(let H of[-1,1])E(w,Me(v,P,P),x.k,0,U*(v-P)/2,H*(v-P)/2),E(w,Me(P,v,P),x.k,U*(v-P)/2,0,H*(v-P)/2),E(w,Me(P,P,v),x.k,U*(v-P)/2,H*(v-P)/2,0);return[-1,1].forEach(U=>{E(w,Me(P,v*1.2,P*.7),x.k,0,0,U*v*.465,0,0,.785),E(w,Me(P*.7,v*1.2,P),x.k,U*v*.465,0,0,.785,0,0)}),Ft[v]=ve(w)}function Ue(v,w,P){let U=fe(P).clone();return U.position.set(v,P/2+k(w),w),U.rotation.y=v*7%.6,i.add(U),te.push(U),U}let Ct=[new Yn({color:8017974,roughness:.95}),new Yn({color:13213802,roughness:.9}),new Yn({color:8225414,roughness:1,flatShading:!0})],de={};function Ne(v,w,P,U){let H=P+"_"+U;if(!de[H]){let rt=new bt;U?(E(rt,it(P,P,U,14),Ct[0],0,0,0,0,0,Math.PI/2),[-1,1].forEach(Mt=>{E(rt,it(P*.86,P*.86,.04,14),Ct[1],Mt*U/2,0,0,0,0,Math.PI/2),E(rt,it(.09,.12,.5,8),Ct[0],Mt*U*.22,P+.08,0,.3,0,.3*Mt)})):E(rt,new nr(P,0),Ct[2]),de[H]=ve(rt),de[H].traverse(Mt=>{Mt.isMesh&&(Mt.castShadow=!0)})}let et=de[H].clone();return et.position.set(v,P+k(w),w),et.rotation.order="YXZ",i.add(et),te.push(et),et}let Vt=new ie(new _n(.1,1,1,24,1,!0).translate(0,-.5,0).rotateX(Math.PI/2),new En({color:16773314,vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1,side:fi}));{let v=Vt.geometry,w=v.attributes.position,P=new Float32Array(w.count*4);for(let U=0;U<w.count;U++)P.set([1,1,1,w.getZ(U)<-.5?0:1],U*4);v.setAttribute("color",new Fn(P,4))}Vt.visible=!1,i.add(Vt);let Fe=new ie(new ir(.36,.64,32),new En({color:14856764,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,side:fi}));Fe.renderOrder=5,Fe.visible=!1,i.add(Fe);function Wn(v,w){if(Vt.visible=v>0&&!$e.on,!Vt.visible)return;let P=K.olcu,U=K.kok.position,H=1.3+v*.45;Vt.position.set(U.x,U.y+P.yuk*.98,U.z-.6),Vt.rotation.set(-.07,w,0,"YXZ"),Vt.scale.set(H,H,15+v*3)}let ji=qe(0,0,0);function cc(v,w){let P=g<m;ji.set(w.x+(v.x-w.x)*(P?.4:.1),16,w.z+(P?22:20)),r.position.copy(ji),r.lookAt(ji.x,4,w.z-1),r.updateMatrixWorld(!0)}function wo(v){Fe.visible=!!v,v&&(Fe.position.set(v.x,v.y,v.z),v.yer?Fe.rotation.set(-Math.PI/2,0,0):Fe.rotation.set(0,0,0),Fe.scale.setScalar((v.yer?1.7:1.3)*(1+r.position.distanceTo(Fe.position)/30)),Fe.material.color.set(v.on?7323466:14856764))}let lf=Yt(5998487,{roughness:.22,metalness:.25,transparent:!0,opacity:.86}),hc=Yt(8022860,{roughness:1}),uc=Yt(8751756,{roughness:1,flatShading:!0});function Xr(v,w){let P=new bt;E(P,new Pn(120,w+1.6).rotateX(-Math.PI/2),hc,0,.045,0);let U=E(P,new Pn(120,w).rotateX(-Math.PI/2),lf,0,.085,0);U.receiveShadow=!0;let H=[];for(let rt=0;rt<16;rt++){let Mt=(rt%2?1:-1)*(4.8+Bt()*14),zt=new ie(new nr(.3+Bt()*.4,0),uc);zt.position.set(Mt,.1,(Bt()<.5?-1:1)*w*.5+Bt()*.6),zt.scale.y=.6,H.push(zt)}let et=new bt;return H.forEach(rt=>et.add(rt)),P.add(ve(et)),P.position.set(0,0,v),Z.add(P),P}function ba(v){i.remove(v),te=te.filter(w=>w!==v)}function fc(v){for(let w=J.length-1;w>=0;w--){let P=J[w];if(P.git!==null){if(P.git+=$e.on?9:v,P.git>1.4){di(P.g),J.splice(w,1);continue}P.g.position.y=-gr(.1,1.4,P.git)*11}else P.gel=Math.min(1,P.gel+v*1.6),P.g.position.y=-(1-gr(0,1,P.gel))*11}}function dc(){J.forEach(v=>{v.git===null&&(v.git=0)})}let ci=null,pe=1/40,cf=(v,w)=>new Pn(v*pe,w*pe);function Zs(v){let w=new bt;return v.forEach(P=>{let U=new bt;P({k:(Mt,zt,Xt,me,ce,ze,Re=0,De=0,pn=0,Ge=0)=>E(U,ct(me*pe,ce*pe,ze*pe,.05),Mt,(zt+me/2-190)*pe,(400-Xt-ce/2)*pe,Re*pe,pn,Ge,De),s:(Mt,zt,Xt,me,ce,ze=0,Re)=>E(U,it(me*pe,(Re||me)*pe,ce*pe,26),Mt,(zt-190)*pe,(400-Xt)*pe,ze*pe,Math.PI/2),q:U,g:(Mt,zt,Xt,me,ce=0,ze=0,Re=0,De=0)=>E(U,Mt,zt,(Xt-190)*pe,(400-me)*pe,ce*pe,ze,Re,De)});let H=ve(U),et=new Ni().setFromObject(H),rt=et.getCenter(qe(0,0,0));H.children.forEach(Mt=>Mt.geometry.translate(-rt.x,-rt.y,-rt.z)),H.position.copy(rt),H.userData={o:rt.clone()},w.add(H)}),w}let hf={kale:{on:66,kur:()=>{let v=(w,P)=>U=>{U.k(x.a,w,40,96,360,96);for(let H=0;H<3;H++)[-1,1].forEach(et=>U.k(x.b,w-4+H*38,14,28,32,24,et*40));[-1,1].forEach(H=>U.k(x.b,w-6+(H>0?80:0),14,28,32,24,0)),U.k(x.k,w-6,40,108,12,108),U.k(x.k,w-6,178,108,12,106),U.k(x.k,w-8,376,112,24,112),U.k(F,w+40,316,16,46,100),U.k(x.k,w+45,-46,6,62,6),U.g(We(Ye([[0,0],[1.3,-.35],[0,-.75]]),.06,0),P,w+51,-44,0)};return[v(14,G.kirmizi),v(270,G.kirmizi),w=>{w.k(x.b,106,128,84,272,60),w.k(x.k,106,126,84,10,70),[110,152].forEach(P=>w.k(x.a,P,100,30,30,26,18))},w=>{w.k(x.b,190,128,84,272,60),w.k(x.k,190,126,84,10,70),[196,239].forEach(P=>w.k(x.a,P,100,30,30,26,18))},w=>{w.k(F,146,318,88,82,64),w.g(it(44*pe,44*pe,64*pe,24),F,190,322,0,Math.PI/2),[158,180,202,222].forEach(P=>w.k(S,P-3,292,6,108,6,34)),[330,364].forEach(P=>w.k(S,146,P,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let v=(P,U,H)=>et=>{et.g(it(5*pe,7*pe,H*pe,12),x.k,P,U+H/2,0)},w=(P,U,H,et)=>rt=>{let Mt=new _n(H*.62*pe,H*.62*pe,et*pe,14,1,!0,-.95,1.9).scale(1,1,.55);rt.g(Mt,z,P+H/2,U+et/2,-14),rt.k(x.k,P-8,U-5,H+16,9,9,4),rt.k(x.k,P-4,U+et-3,H+8,7,7,4)};return[P=>{P.g(We(Ye([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),x.a,190,400,0),P.g(We(Ye([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),x.k,190,400,0),P.g(We(Ye([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),x.k,190,400,0),[120,160,220,260].forEach(U=>{P.k(F,U-11,334,22,20,126),P.g(it(6*pe,6*pe,30*pe,12),S,U,344,70,Math.PI/2)})},P=>{P.k(x.b,292,196,62,50,90),P.k(x.k,288,190,70,9,98)},v(96,10,250),v(286,24,220),v(190,0,260),w(34,40,124,140),w(226,50,120,140),w(140,18,100,120),P=>{P.k(x.k,-40,214,78,9,9,0,.32),P.g(We(Ye([[0,0],[1.3,-.35],[0,-.75]]),.06,0),G.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[v=>{let w=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([P,U])=>new Tt(P,U));v.g(new os(w,20).rotateZ(-Math.PI/2),x.a,190,140,0),[90,160,240,310].forEach((P,U)=>v.g(new Vn([1.24,1.26,1.12,.8][U],.05,6,26),x.k,P,140,0,0,Math.PI/2)),v.g(new dn(.55,18,12,0,7,0,1.6),G.isin,160,96,0)},v=>v.k(x.b,86,206,208,14,300,0,0),v=>v.k(x.b,96,74,176,12,270,-10,0),v=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([w,P])=>v.k(x.k,w,80,8,134,8,P*96))},v=>{v.g(We(Ye([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),x.b,340,150,0),v.k(x.b,318,132,52,9,130,0)},v=>{v.k(S,2,62,10,164,20,0,0),v.g(it(.36,.3,.5,16),G.kirmizi,6,144,0,0,0,Math.PI/2)},v=>{[140,210].forEach(w=>{v.k(x.k,w,220,8,36,8,30),v.k(x.k,w,220,8,36,8,-30)}),[-34,34].forEach(w=>v.s(G.siyah,178,262,17,12,w))}]},cark:{on:34,kur:()=>{let v=(P,U)=>{let H=new as;return H.absarc(0,0,164*pe,P,U,!1),H.absarc(0,0,122*pe,U,P,!0),H.closePath(),We(H,1,.05)},w=[P=>{P.s(x.k,190,172,62,48),P.s(S,190,172,30,62)}];for(let P=0;P<4;P++)w.push(U=>{U.g(v(P*Math.PI/2,(P+1)*Math.PI/2),P%2?x.a:x.b,190,172,0),[.25,.75].forEach(H=>{let et=(P+H)*Math.PI/2;U.g(Me(122*pe,.55,.5,61*pe,0,0),x.k,190,172,0,0,0,et)});for(let H=0;H<4;H++){let et=(P+(H+.5)/4)*Math.PI/2;U.g(Me(.22,.9,1.3,167*pe,0,0),x.k,190,172,0,0,0,et)}});return w}},robot:{on:62,kur:()=>[v=>{v.k(x.b,134,14,112,104,96),v.k(x.k,128,8,124,10,106),[156,206].forEach(w=>{v.k(F,w-2,92,28,12,100)}),v.k(S,120,44,14,38,40),v.k(S,246,44,14,38,40),v.k(S,186,-24,8,36,8),v.s(G.kirmizi,190,-28,9,14)},v=>{v.k(x.a,104,140,172,166,110),v.k(x.k,98,136,184,12,120),v.k(x.k,98,296,184,14,120),v.k(S,172,116,36,26,40)},v=>{v.k(x.b,22,150,56,128,70),v.k(x.k,76,172,30,26,34),v.k(x.k,16,144,68,14,82),v.k(S,26,276,14,34,40),v.k(S,60,276,14,34,40)},v=>{v.k(x.b,302,150,56,128,70),v.k(x.k,274,172,30,26,34),v.k(x.k,296,144,68,14,82),v.k(S,306,276,14,34,40),v.k(S,340,276,14,34,40)},v=>{v.k(x.a,98,306,58,78,76),v.k(x.k,88,378,76,22,116,10)},v=>{v.k(x.a,224,306,58,78,76),v.k(x.k,214,378,76,22,116,10)}]}};function pc(v,w,P,U,H){let et=hf[v],rt=new bt,Mt=Zs(et.kur()),zt=t.DEV[v].don?172:200;Mt.position.y=-(400-zt)*pe;let Xt=new bt;return Xt.add(Mt),rt.add(Xt),rt.scale.setScalar(w*40),rt.position.set(P,U+(400-zt)*w,H),i.add(rt),ci={g:rt,dn:Xt,ic:Mt,tip:v,t:0,dus:!1,gel:0,y0:U+(400-zt)*w,h:11},t.DEV[v].don&&(ci.tk=gt(me=>{let ce=U+(400-zt)*w;[-1,1].forEach(ze=>{[-1,1].forEach(Re=>E(me,Me(.42,Math.hypot(ce,2.2)+.4,.34),x.k,Re*1.1+P,ce/2,ze*1-.15,0,0,Re*Math.atan2(2.2,ce))),E(me,Me(5.2,.3,.7),x.a,P,.15,ze*1-.15)})},H)),t.DEV[v].asili&&(ci.tk=Ht(P-220*w,P+220*w,U+432*w,H-.3)),et.on*w}function mc(v,w){if(!ci)return;let P=ci;if(P.gel=Math.min(1,P.gel+v*.9),!P.dus){P.g.position.y=P.y0-(1-gr(0,1,P.gel))*12,P.dn.rotation.z=-w;return}P.t+=v,P.ic.children.forEach((U,H)=>{let et=U.userData;et.v||(et.v=qe(et.o.x*.16+(H*37%7-3)*.03,.3+H%3*.12,.25+H%2*.2),et.w=qe(.16+H%3*.06,.05,-Math.sign(et.o.x||1)*(.14+H%4*.04))),!(P.t<H*.09)&&(et.v.y-=v*1.9,U.position.addScaledVector(et.v,v),U.rotation.x+=et.w.x*v,U.rotation.z+=et.w.z*v)}),P.t>3.4?(di(P.g),ci=null):P.t>1.8&&(P.g.position.y-=v*4*(P.t-1.8))}function uf(){ci&&(ci.dus=!0)}let Ro={},Sa={...t0,as:()=>{let v=new bt,w=E(v,new dn(.15,14,10).scale(1,1,1.7),new Yn({color:13066795,roughness:.5}));return w.castShadow=!1,v},top:()=>{let v=new bt;return E(v,it(.17,.19,.6,14),G.pirinc,0,0,.1,-Math.PI/2),E(v,new Mn(.17,.42,14),G.koyu,0,0,-.4,-Math.PI/2),ve(v)},ry:()=>{let v=new bt;return E(v,it(.17,.19,.7,14),G.isin,0,0,.1,-Math.PI/2),E(v,new Mn(.17,.5,14),G.beyaz,0,0,-.48,-Math.PI/2),ve(v)},mk:()=>{let v=new bt;return E(v,it(.045,.05,.5,8),G.pirinc,0,0,0,-Math.PI/2),ve(v)},rk:()=>{let v=new bt;return E(v,it(.14,.14,.8,12),G.beyaz,0,0,.1,-Math.PI/2),E(v,new Mn(.14,.34,12),G.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(w=>E(v,Me(w?.03:.5,w?.5:.03,.26),G.kirmizi,0,0,.42)),ve(v)},hv:()=>{let v=new bt;return E(v,new dn(.3,16,12),G.koyu),E(v,it(.12,.2,.3,10),G.celik,0,0,.32,-Math.PI/2),ve(v)}};Sa.dr=Sa.mk,Sa.bm=i0;let qs=Sg(i);function C(v){let w=Ro[v]||(Ro[v]=[]),P=w.find(U=>!U.visible);return P||(P=Sa[v](),P.traverse(U=>{U.receiveShadow=!1}),i.add(P),w.push(P)),P.visible=!0,P}let Q=qe(0,0,0);function ht(v,w,P,U,H,et,rt,Mt){v.position.set(w,P,U),v.lookAt(Q.set(w-H,P-et,U-rt)),v.scale.setScalar(Mt)}let at=(v,w,P,U)=>{let H=new Ai(new dn(U,8,6),new En({color:w,transparent:!0,opacity:P,depthWrite:!1}),v);return H.frustumCulled=!1,H.visible=!1,i.add(H),H},ot=at(60,16777215,.8,.085),Kt=at(60,16777215,.3,.06);function re(v,w){if(v.visible=!!w&&w.length>2,!v.visible)return;let P=Math.min(60,w.length/3|0);v.count=P;for(let U=0;U<P;U++)wt.position.set(w[U*3],w[U*3+1],w[U*3+2]),wt.rotation.set(0,0,0),wt.scale.setScalar(1+U*.045),wt.updateMatrix(),v.setMatrixAt(U,wt.matrix);v.instanceMatrix.needsUpdate=!0}let Wt=v=>re(ot,v),qt=v=>re(Kt,v),he=[Yt(12165228,{roughness:1}),Yt(10849628,{roughness:1})],Pe=Yt(13214780,{roughness:.7}),Xe=Yt(10127954,{roughness:.8}),oe=new er(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),Ke=(v,w)=>gt(P=>{v.forEach(U=>{let H=Math.round(U.h/.42),et=Math.max(2,Math.round(U.w/.95));for(let rt=0;rt<H;rt++)for(let Mt=0;Mt<et;Mt++)E(P,oe,he[(rt+Mt)%2],U.x-U.w/2+(Mt+.5)*U.w/et+(rt%2?.12:-.12),.2+rt*.42,U.z-w)})},w),Bn=(v,w,P,U)=>{let H=new bt,et=new bt;E(H,Me(.14,9,.14),S,-v/2-.14,4.5,0),E(H,Me(.14,9,.14),S,v/2+.14,4.5,0),E(et,Me(v,w,.16),D,0,0,0),[-.3,.3].forEach(Mt=>E(et,Me(v,w*.1,.02),Xe,0,w*Mt,.1)),et.name="p";let rt=ve(et);return H.add(rt),H.position.set(P,0,U),H.userData.p=rt,i.add(H),te.push(H),H},yn=(v,w,P,U,H)=>{let et=new bt,rt=new bt;E(rt,new Vn(U*.62,.13,6,36),x.k);for(let zt=0;zt<H;zt++)E(rt,Me(U,.22,.2,U/2,0,0),x.k,0,0,0,0,0,zt*6.2832/H);E(rt,it(.42,.42,.5,16),S,0,0,0,Math.PI/2);let Mt=ve(rt);return Mt.position.set(0,w,-.35),et.add(Mt),[-1,1].forEach(zt=>E(et,Me(.32,Math.hypot(w,1.5)+.2,.3),x.a,zt*.75,w/2,-.75,0,0,zt*Math.atan2(1.5,w))),et.position.set(v,0,P),et.userData.d=Mt,i.add(et),te.push(et),et},xn=v=>ba(v),An=null;function le(v,w){An&&i.remove(An);let P=new bt,U=new bt,H=k(v);E(P,Me(.36,1.5,.36),S,-w,.75,0),E(P,Me(.3,1.1,.3),S,w,.55,0);let et=6,rt=Mt=>{let zt=new bt;for(let me=0;me<et;me++)E(zt,Me(w/et-.01,.2,.16,Mt*(me+.5)*w/et,0,0),me%2?S:Pe);let Xt=ve(zt);return Xt.position.set(-Mt*w,1.05,0),P.add(Xt),Xt};P.userData.k=[rt(1),rt(-1)],P.position.set(0,H,v),i.add(P),An=P}function hi(v){An&&An.userData.k.forEach((w,P)=>{w.rotation.z=(P?-1:1)*v*1.35})}function ln(){An&&i.remove(An),An=null}function Yr(v){return qs.bag(i),K&&K.at(),K=Tg(t,v),i.add(K.kok),K}let Zn=()=>g<m?0:1.3+K.olcu.en*.95;function Js(v,w,P,U){let H=k(w)*.45,et=K.olcu,rt=(g<m?2.4:1.9)+et.yuk,Mt=4.8+et.L*1.12,zt=v.fov*Math.PI/360,Xt=Math.atan2(rt,Mt-et.L/2-.1),me=Xt-Math.atan(Math.tan(zt)*(g<m?.72:.93)),ce=Math.sin(P),ze=Math.cos(P),Re=Zn();v.position.set(ce*Mt+ze*Re+(U||0),rt+H,w+ze*Mt-ce*Re);let De=qe(0,0,0).set(-ce*Math.cos(me),-Math.sin(me),-ze*Math.cos(me));v.lookAt(v.position.clone().add(De)),v.updateMatrixWorld(!0)}function Tr(v,w,P,U,H,et){let rt=r.fov*Math.PI/360,Mt=Math.tan(rt),zt=g<m?.66:.8,Xt=(v+w)/2,me=k(H),ce=null;for(let ze=Math.max(12,H-U+5.5);ze<46;ze+=.5){let Re=U+ze,De=(g<m?5.6:4.6)+me,pn=Math.atan2(De-me,Re-H)-Math.atan(Mt*(2*zt-1));ce={x:Xt,y:De,z:Re,eg:pn},Ar(ce);let Ge=df(v,P,U),On=df(w,P,U);if(Ge.x>g*.05&&On.x<g*.95&&Ge.y>m*.13)break}return ce}function Ar(v){r.position.set(v.x,v.y,v.z),r.lookAt(v.x,v.y-Math.sin(v.eg),v.z-Math.cos(v.eg)),r.updateMatrixWorld(!0)}function nn(v,w){return Math.max(1,(v.z-w)*Math.tan(r.fov*Math.PI/360)*g/m*.88)}function qn(v){return Js(s,v,0),s}function Oi(v,w){let P=K.olcu,U=-.62+Math.sin(w*.16)*.22,H=(4.8+P.L*1.7)*(g<m?1.42:1);r.position.set(Math.sin(U)*H,1.3+P.yuk*.62,v-Math.cos(U)*H),r.lookAt(0,P.yuk*(g<m?1.35:1.05)+.3,v),r.updateMatrixWorld(!0)}let bn=new Ti(336,210),zn=new Gn(58,1.6,.5,300),Jn=new ie(new Pn(1,1),new En({map:bn.texture,fog:!1,depthTest:!1,depthWrite:!1}));Jn.renderOrder=999,Jn.visible=!1,Jn.frustumCulled=!1,r.add(Jn),i.add(r);let gc=e.toneMappingExposure,$e={on:0,n:0,hz:0},Hi=qe(0,0,0),Kr=qe(0,0,0),ff=qe(0,0,0);function H0(){e.toneMappingExposure=gc*($e.kr?$e.on?.5:.68:g<m?$e.on?.85:.74:1)}b=H0;function Px(v,w,P){if($e.on=v,$e.kr=P,H0(),$e.hz=0,Jn.visible=!!v,K&&K.icGor(!!v,P),v||Object.values(qs.L||{}).forEach(U=>{U.g.visible=!0}),v&&w){let U=Math.tan(r.fov*Math.PI/360),H=g/m;Jn.position.set(((w.x+w.w/2)/g*2-1)*U*H,(1-(w.y+w.h/2)/m*2)*U,-1),Jn.scale.set(w.w/m*2*U,w.h/m*2*U,1)}}function kx(v){K.kok.updateMatrixWorld(!0),Hi.copy(K.goz),K.kule.localToWorld(Hi),Kr.copy(K.goz),Kr.x+=10,Kr.y+=Math.tan(Math.min(.9,v*.62))*10-(g<m?-.9:1.3),g<m&&(Hi.y+=.35),K.kule.localToWorld(Kr);let w=Math.tan(Math.min(.9,v*.62))*.8,P=-(g<m?-.9:1.3)+(Kr.y-Hi.y-w*12.5+(g<m?-.9:1.3))*.05,U=Math.atan2(Kr.x-Hi.x,-(Kr.z-Hi.z))*(g<m?.35:0);$e.hz||($e.y=Hi.y,$e.e=P,$e.b=U,$e.k=w,$e.x=Hi.x,$e.hz=1),$e.x+=(Hi.x-$e.x)*.1,$e.y+=(Hi.y-$e.y)*.07,$e.e+=(P-$e.e)*.04,$e.b+=Math.max(-.003,Math.min(.003,(U-$e.b)*.05)),$e.k+=Math.max(-.05,Math.min(.05,(w-$e.k)*.08)),Object.values(qs.L||{}).forEach(H=>{H.g.visible=H.p.distanceTo(Hi)>7}),r.position.set($e.x,$e.y,Hi.z),Kr.set($e.x+Math.sin($e.b)*10,$e.y+$e.e+$e.k,Hi.z-Math.cos($e.b)*10),r.lookAt(Kr),r.updateMatrixWorld(!0)}function Dx(v,w,P){P?ff.copy(w):ff.lerp(w,.06),zn.position.set(v.x,v.y-.35,v.z),zn.lookAt(ff),zn.updateMatrixWorld(!0)}let Co=qe(0,0,0);function df(v,w,P,U){U=U||r,Co.set(v,w,P).applyMatrix4(U.matrixWorldInverse);let H=-Co.z;return Co.applyMatrix4(U.projectionMatrix),{x:(Co.x+1)/2*g,y:(1-Co.y)/2*m,k:m/2/Math.tan(U.fov*Math.PI/360)/H,on:H>0}}let pf=new Ml,G0=new Tt;function Lx(v,w,P,U){G0.set(v/g*2-1,1-w/m*2),pf.setFromCamera(G0,U||r);let H=pf.ray.origin,et=pf.ray.direction,rt=et.z<-.01?(P-H.z)/et.z:60;return et.y<0&&H.y+et.y*rt<.05&&(rt=(.05-H.y)/et.y),qe(H.x+et.x*rt,H.y+et.y*rt,H.z+et.z*rt)}function Nx(v,w,P){Y0(v),ty(v,P||0),be(v),Pt(v),fc(v),mc(v,w)}function zx(v){ut.position.set(0,0,v),N.position.set(0,0,v);let w=34/1536,P=Math.round(v/w)*w;c.target.position.set(0,0,P-10),c.position.set(-15,27,P+9),K&&(K.kok.position.z=v),$e.on&&$e.n++%4===0&&(Jn.visible=!1,K.icGor(!1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(bn),e.render(i,zn),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,K.icGor(!0),Jn.visible=!0),e.render(i,r)}let wr=new Nr;wr.background=new ne(8160909),wr.environment=o,wr.environmentIntensity=.5,wr.fog=new Ts(8160909,24,52),wr.add(new ks(16777215,7827818,1.5));let Ea=new Ds(16773852,2.6);Ea.position.set(6,11,-9),Ea.castShadow=!0,Ea.shadow.mapSize.set(1024,1024),Object.assign(Ea.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),Ea.shadow.normalBias=.04,wr.add(Ea);{let v=new ie(new Rs(60,40).rotateX(-Math.PI/2),Yt(6055018,{roughness:.9}));v.receiveShadow=!0;let w=new ie(new ir(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Yt(13214780,{roughness:.9}));w.receiveShadow=!0;let P=new ie(new _n(4.55,4.55,.02,56),Yt(7042170,{roughness:.85}));P.receiveShadow=!0,wr.add(v,w,P)}let Io=new Gn(30,1,.5,120);function V0(v,w,P,U,H,et){let rt=v.width,Mt=v.height;if(!rt||!Mt)return;let zt=w.kok.parent;wr.add(w.kok);let Xt=w.kok.position.clone(),me=w.kok.rotation.clone();w.kok.position.set(0,0,0),w.kok.rotation.set(0,0,0),w.kok.scale.setScalar(et||1),Io.aspect=rt/Mt;let ce=H||7+w.olcu.L*.85;Io.position.set(Math.sin(P)*ce,U,-Math.cos(P)*ce),Io.lookAt(0,H?w.olcu.tepe*.42:w.olcu.tepe*.46,0),Io.updateProjectionMatrix();let ze=Math.min(1,1e3/rt);e.setPixelRatio(1),e.setSize(Math.round(rt*ze),Math.round(Mt*ze),!1),e.render(wr,Io),v.getContext("2d").drawImage(n,0,0,rt,Mt),w.kok.scale.setScalar(1),w.kok.position.copy(Xt),w.kok.rotation.copy(me),wr.remove(w.kok),zt&&zt.add(w.kok)}let xc=Eg(t,e,o),Ux={basla:(v,w,P)=>xc.basla(v,w,K,P),adim:xc.adim,ciz:()=>xc.ciz(g,m),bitir:xc.bitir},yc={},W0=v=>[v.gv,v.nm,v.boya,v.tp,JSON.stringify(v.pr||0),v.aci,v.kit,v.pl,v.fk,v.fr,v.fs].join("|"),Fx=v=>!!yc[W0(v)];function Bx(v,w){let P=W0(w);if(!yc[P]){let U=Tg(t,Object.assign({sl:{}},w)),H=t.tuval(300,156);U.guncelle(0,0,.4),V0(H,U,w.aci||.95,1.6+U.olcu.yuk*.9,(w.yakin?3:4.4)+U.olcu.L*(w.yakin?1.05:1.42)),U.at(),yc[P]=H}v.drawImage(yc[P],-150,-78)}function Ox(v){let w=!1,P=()=>{w||(w=!0,v())};setTimeout(P,6e3);let U=["top","mk"].map(C);e.compileAsync(i,r).then(P,P),U.forEach(H=>{H.visible=!1})}let Hx={a:x.a,b:x.b,k:x.k,dm:S,kr:F,kz:G.kirmizi,bz:z},GS=window.BOSS,Gx=Yt(8094860,{roughness:.5,metalness:.4}),$n=null,Ta=[],ys=v=>(v-190)*pe,Rr=v=>(400-v)*pe;function Vx(v,w){let P=Hx[w[1]];if(w[0]==="k")E(v,ct(w[4]*pe,w[5]*pe,w[6]*pe,.04),P,ys(w[2]+w[4]/2),Rr(w[3]+w[5]/2),(w[7]||0)*pe);else if(w[0]==="d")E(v,it(w[4]*pe,w[4]*pe,w[5]*pe,24),P,ys(w[2]),Rr(w[3]),(w[6]||0)*pe,Math.PI/2);else if(w[0]==="p"){let U=w[2].map(H=>[ys(H[0]),Rr(H[1])]);es.area(U.map(H=>new Tt(H[0],H[1])))<0&&(U=U.reverse()),E(v,We(Ye(U),w[3]*pe,w[3]>12?.05:.02),P,0,0,(w[4]||0)*pe)}else{let U=new dn(1,26,18).scale(w[4]*pe,w[5]*pe,w[5]*pe);E(v,U,P,ys(w[2]),Rr(w[3]),0),[.35,.94].forEach(H=>[-1,1].forEach(et=>{H>.9&&E(v,new Vn(w[5]*pe*.62,.06,6,24),x.k,ys(w[2]+et*w[4]*.78),Rr(w[3]),0,0,Math.PI/2)}))}}function X0(v,w){let P=w.pr?w.pr.q.o:v.Q.govde,U=0;return P.forEach(H=>{let et,rt,Mt,zt,Xt;if(H[0]==="k")et=H[2],rt=H[3],Mt=et+H[4],zt=rt+H[5],Xt=H[6]/2+(H[7]||0);else if(H[0]==="d")et=H[2]-H[4],Mt=H[2]+H[4],rt=H[3]-H[4],zt=H[3]+H[4],Xt=H[5]/2+(H[6]||0);else if(H[0]==="p"){let me=H[2].map(ze=>ze[0]),ce=H[2].map(ze=>ze[1]);et=Math.min(...me),Mt=Math.max(...me),rt=Math.min(...ce),zt=Math.max(...ce),Xt=H[3]/2+(H[4]||0)}else et=H[2]-H[4],Mt=H[2]+H[4],rt=H[3]-H[5],zt=H[3]+H[5],Xt=H[5];et<w.px+w.r*.7&&Mt>w.px-w.r*.7&&rt<w.py+w.r*.7&&zt>w.py-w.r*.7&&(U=Math.max(U,Xt))}),U}function Wx(v){K0();let w=new bt,P=new bt,U=new bt;w.add(P),P.add(U),U.position.set(0,-Rr(300),0);let H=Ge=>{let On=new bt;return Ge.forEach(Gi=>Vx(On,Gi)),ve(On)},et=v.Q.govde,rt=[];for(let Ge=0;Ge<et.length;Ge+=2)rt.push(et.slice(Ge,Ge+2));let Mt=rt.map(Ge=>{let On=H(Ge);return U.add(On),On}),zt=v.L.map(Ge=>{if(Ge.yok)return null;let On=Ge.q.pv||[190,200],Gi=new bt,yi=H(Ge.q.o);return yi.position.set(-ys(On[0]),-Rr(On[1]),0),Gi.add(yi),U.add(Gi),Gi}),Xt=v.Q.cek,me=(Xt[2]+7)*pe,ce=X0(v,v.H[v.H.length-1])*pe,ze=new bt,Re=[-1,1].map(Ge=>{let On=E(ze,Me(1,me*2,.16),Gx,0,0,.36);return On.castShadow=!0,On.userData.s=Ge,On}),De=new bt;[-1,1].forEach(Ge=>{E(De,Me(.2,me*2+.4,.5),S,Ge*(me+.1),0,.2),E(De,Me(me*2+.4,.2,.5),S,0,Ge*(me+.1),.2)}),E(De,Me(me*2,me*2,.06),F,0,0,.02);let pn=ve(De);ze.add(pn),ze.position.set(ys(Xt[0]),Rr(Xt[1]),ce),U.add(ze),w.scale.setScalar(v.o*40),w.position.set(v.X,v.taban,v.z),i.add(w),$n={d:v,g:w,gv:P,ic:U,govde:Mt,par:zt,kn:Re,kp:ze,r:me,gel:0},Y0(0)}function Y0(v){for(let zt=Ta.length-1;zt>=0;zt--){let Xt=Ta[zt];(Xt.t+=v)<0||(Xt.v.y-=v*Xt.yc,Xt.m.position.addScaledVector(Xt.v,v),Xt.m.rotation.x+=Xt.w.x*v,Xt.m.rotation.z+=Xt.w.z*v,Xt.m.position.y<Xt.alt&&Xt.v.y<0&&(Xt.v.set(Xt.v.x*.4,0,Xt.v.z*.4),Xt.w.multiplyScalar(.3),Xt.yc=0,Xt.bat||(Xt.bat=Xt.t)),Xt.bat&&Xt.t>Xt.bat+.8&&(Xt.m.position.y-=v*1.6),Xt.t>3.4&&(di(Xt.m),Ta.splice(zt,1)))}if(!$n)return;let{d:w,g:P,gv:U,par:H,kn:et,r:rt}=$n;$n.gel=Math.min(1,$n.gel+v*.7),P.position.y=w.taban-(1-gr(0,1,$n.gel))*12,U.position.set(w.bx*pe,Rr(300)-w.by*pe,0),U.rotation.z=-w.ba,H.forEach((zt,Xt)=>{if(!zt)return;let me=w.L[Xt],ce=me.q.pv||[190,200];zt.position.set(ys(ce[0]+me.dx),Rr(ce[1]+me.dy),0),zt.rotation.z=-me.a});let Mt=rt*(1-w.kapi*.86);et.forEach(zt=>{zt.scale.x=Mt,zt.position.x=zt.userData.s*(rt-Mt/2)})}function vc(v,w,P){v.updateMatrixWorld(!0);let U=new Ni().setFromObject(v),H=U.getCenter(qe(0,0,0)),et=new bt;et.position.copy(H),i.add(et),et.updateMatrixWorld(!0),et.attach(v),Ta.push({m:et,t:-(w||0)*.08,yc:P,alt:Math.min(H.y,(U.max.y-U.min.y)*.3+.2),v:qe((H.x-$n.d.X)*.22,.7,.9),w:qe(.35,0,-Math.sign(H.x-$n.d.X||1)*.4)})}function Xx(v){let w=$n.par[v];if(!w)return;let P=new Ni().setFromObject(w),U=P.getCenter(qe(0,0,0));$n.par[v]=null,vc(w,0,5),ue(U.x,U.y,U.z+.8,1.6,null,12,.9),It(U.x,U.y,U.z+1,3,2,10521454,0,0,0,.3)}function Yx(){if(!$n)return;let v=0;$n.par.forEach(w=>{w&&vc(w,v++,2.6)}),$n.govde.forEach(w=>vc(w,v++,2.6)),vc($n.kp,v,2.6),di($n.g),$n=null}function K0(){$n&&(di($n.g),$n=null),Ta.forEach(v=>di(v.m)),Ta=[]}function Kx(v,w,P){for(let U=0;U<26;U++)St.push({x:v+(Bt()-.5)*4,y:w+(Bt()-.5)*2,z:P,vx:(Bt()-.5)*7,vy:5+Bt()*5,vz:1+Bt()*4,a:0,b:Bt()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+Bt()*.6,c:"#E2B23C"})}let mf={};function Zx(v){if(mf[v])return mf[v];let w=new bt,P=Yt({kirmizi:11030591,mavi:5010321,sari:12096074}[v],{roughness:.55});return E(w,new dn(.95,20,16).scale(1,1.12,1),P,0,1.75,0),E(w,new Mn(.42,.6,14).rotateX(Math.PI),P,0,.72,0),[-1,1].forEach(U=>E(w,Me(.05,.75,.05),X,U*.28,.12,0,0,0,U*-.3)),mf[v]=ve(w)}let gf=null;function qx(v){if(!gf){let H=new bt,et=Yt(10238764,{roughness:.6});E(H,it(.78,.78,1.9,22),et),[-.62,.62].forEach(rt=>E(H,it(.82,.82,.16,22),S,0,rt,0)),E(H,it(.7,.7,.06,22),S,0,.95,0),E(H,We(Ye([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),G.pirinc,0,.02,.8),E(H,Me(.08,.3,.06),G.siyah,0,.02,.87),E(H,Me(.08,.08,.06),G.siyah,0,-.22,.87),gf=ve(H)}let w=new bt,P=gf.clone(),U=new ie(ye,x.k);U.castShadow=!0,w.add(P,U),w.userData={b:P,kz:U},v.nes=w,i.add(w),te.push(w)}function Jx(v,w){let P=v.nes,U=v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)),H=1-(1-U)*(1-U);P.visible=U>.01,P.position.set(v.x,v.y-(1-H)*(v.y+1.6),v.z),P.userData.b.rotation.z=Math.sin(w*11)*v.sal*.05,P.userData.kz.scale.set(1.5,Math.max(.05,v.y-.95),1.2),P.userData.kz.position.y=-.95-Math.max(.05,v.y-.95)/2}function $x(v,w,P,U,H){let et=new bt;E(et,Me(v,w,.18),D,0,w/2,0),[.2,.5,.8].forEach(Mt=>E(et,Me(v,.16,.08),S,0,w*Mt,.12)),E(et,Me(.3,w+.3,.4),Xe,-H*(v/2-.15),w/2,.02);let rt=ve(et);return rt.position.set(P,0,U),i.add(rt),te.push(rt),rt}let $s=new bt,_c=new bt;E($s,it(.05,.07,3.6,8),S,0,1.8,0);{let v=new bt;for(let w=0;w<4;w++)E(v,new _n(.34-w*.055,.34-(w+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),w%2?z:Yt(11556159,{side:fi}),.21+w*.42,0,0);_c.add(ve(v))}_c.position.y=3.5,$s.add(_c),$s.visible=!1,i.add($s);let xf=0;function jx(v,w,P){$s.visible=!!v,xf=v,v&&$s.position.set(-P,k(w),w)}let yf=[],Di=null,vf=0;function Qx(v,w,P,U){let H=t.rng(v*313+11),et=(Re,De,pn,Ge,On,Gi,yi,Zr)=>{let Cr=new jn(Re,De,pn);return Zr&&Cr.rotateZ(Zr),[Cr.translate(Ge,On,Gi),yi]};yf=[];let rt=ai([...[-1,1].flatMap(Re=>[-1,1].map(De=>et(.22,5,.22,Re*1.1,2.5,De*1.1,"#5f4226"))),et(3,.2,3,0,5,0,"#75532f"),et(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new Mn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],et(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),Mt=ai([[new _n(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new Mn(1.25,1.2,8).translate(0,6,0),"#4a331d"],et(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),zt=ai([[new Mn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],et(.1,.7,.1,0,3.1,0,"#4f3820")]),Xt=ai([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([Re,De])=>[new _n(.42,.42,2.4,9).rotateX(Math.PI/2).translate(Re,De,0),De>1?"#7d5a34":"#6f4f2d"])),me=[[],[],[],[]],ce=1;for(let Re=-16;Re>-w;Re-=17+H()*9){let De=Math.floor(H()*4),pn=ce*(9.5+H()*4);ce=-ce,me[De].push([pn,P(pn,Re)-.05,Re,1,-ce*(.3+H()*.5)])}[rt,Mt,zt,Xt].forEach((Re,De)=>{me[De].length&&Rt(Re,h,me[De])});let ze=ai([0,1,2,3].flatMap(Re=>{let De=Re*Math.PI/2;return[[new jn(.16,3,.12).translate(0,1.5,0).rotateZ(De),"#4f3820"],[new jn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(De),"#a8987a"]]}));if(me[1].forEach(Re=>{let De=new ie(ze,h),pn=new bt;pn.position.set(Re[0],Re[1]+5.3,Re[2]),pn.rotation.y=Re[4],De.position.z=1.35,pn.add(De),Z.add(pn),yf.push(De)}),U&&v>1){let Re=Ri(512,208,yi=>{yi.fillStyle=U[0]==="BOSS"?"#A97540":"#8F3F2C",yi.fillRect(0,0,512,208),yi.fillStyle="#CDB083",yi.textAlign="center",yi.font="900 84px Arial,sans-serif",yi.fillText(U[0],256,92),yi.font="900 52px Arial,sans-serif",yi.fillText(U[1],256,168,490)}),De=8.2,pn=-22,Ge=new bt,On=new ie(ai([et(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),et(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),et(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),h),Gi=new ie(new Pn(3.9,1.58).translate(0,2.9,.07),new wi({map:Re}));Gi.name="tabela",Ge.add(On,Gi),Ge.position.set(De,P(De,pn),pn),Ge.rotation.y=-.3,Z.add(Ge)}if(Di&&(Di.geometry.dispose(),i.remove(Di),Di=null),v>=3){let De=new Sn,pn=new Float32Array(270);De.setAttribute("position",new Fn(pn,3));let Ge={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[O.bitki];Di=new nl(De,new eo({color:Ge[0],size:Ge[1],transparent:!0,opacity:.7,depthWrite:!1})),Di.userData={L:Array.from({length:90},()=>[H()*34,H()*13,H()*30]),H:Ge},Di.frustumCulled=!1,i.add(Di)}}function ty(v,w){if(yf.forEach(Mt=>{Mt.rotation.z-=v*(.25+Math.abs(w)*.4)}),$s.visible){let Mt=Math.min(1,Math.abs(xf)*1.3);_c.rotation.set(0,xf>0?0:Math.PI,-(1-Mt)*1.35+Math.sin(vf*2.2)*.05)}if(!Di)return;vf+=v;let{L:P,H:U}=Di.userData,H=Di.geometry.attributes.position,et=r.position.z,rt=(Mt,zt)=>(Mt%zt+zt)%zt;Di.userData.x=(Di.userData.x||0)+v*(w*6-U[3]*.5),P.forEach((Mt,zt)=>{H.setXYZ(zt,rt(Mt[0]+Di.userData.x,34)-17,rt(Mt[1]-vf*U[2],13),et-5-rt(Mt[2]+et,30))}),H.needsUpdate=!0}return n.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:qs,icAc:Px,icKam:kx,dronKam:Dx,dereKoy:Xr,deneme:Ux,resimVar:Fx,topAl:kt,topRenk:on,halka:_e,isaret:W,robotDagil:tt,hazirla:Ox,kayma:Zn,boyut:I,bolumKur:ee,tankTak:Yr,get tank(){return K},get dev(){return ci},kamera:r,duragan:qn,durus:Js,menuKam:Oi,ekran:df,isin:Lx,hedefKur:At,hedefSil:Lt,hedefCiz:q,rayTakim:pt,ipTakim:Ht,kutuTakim:Nt,takimGit:dc,sandikKoy:Ue,kutukKoy:Ne,projektor:Wn,dusecek:wo,askerCam:Tr,askerKoy:Ar,askerEn:nn,dronTakip:cc,fkRenk:Ru,sandikSil:ba,devKur:pc,devYik:uf,parcala:ue,duman:It,mermiAl:C,mermiKoy:ht,nisanCiz:Wt,izCiz:qt,yuk:k,siperTakim:Ke,plakaKoy:Bn,kapiKoy:$x,bossKoy:Wx,bossOn:X0,bossDok:Xx,bossYik:Yx,altinSac:Kx,ruzgarKoy:jx,carkKoy:yn,nesneSil:xn,bariyer:le,bariyerAc:hi,bariyerSil:ln,adim:Nx,ciz:zx,olc:T,garajCiz:V0,resim:Bx,geriDon:_,temizle:Ot,bilgi:()=>({kal:u,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var ft=function(n){return document.getElementById(n)},jt=window.CIZ,oi=window.BOSS,Nn=Math.PI*2,en=Math.random,_a=window.TK_DENE||"",zu=_a+"tk_kayit",Wg=_a+"tk_kayit_yedek",Xg="tk_ayar";function Kl(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0},pr:{}}}function Mr(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function Cn(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function gs(n,t){if(!t||typeof t!="object")return n;var e=Kl();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(Cn(n[i],1e8),Cn(t[i],1e8))}),e.bol=Math.max(1,Cn(n.bol,9999),Cn(t.bol,9999)),e.gv=Math.max(1,Cn(n.gv,6),Cn(t.gv,6)),e.nm=Math.max(Cn(n.nm,Zl),Cn(t.nm,Zl)),e.hz=Math.max(Cn(n.hz,ql),Cn(t.hz,ql)),Uu.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(jt.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(r){/^\d{1,4}$/.test(r)&&(e.yl[r]=Math.max(e.yl[r]||0,Cn(i[r],3)))})}),oi.SIRA.forEach(function(i){var r=Math.max(Cn((n.bs||{})[i],9999),Cn((t.bs||{})[i],9999));r&&(e.bs[i]=r)}),e.dn=M0(n.dn,t.dn),e.pr=v0(n.pr,t.pr),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Zl=12,ql=10,Uu=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],Wr=[null,{ad:"Kar Leopar\u0131",p:2500,y:"H\u0131zl\u0131d\u0131r, karda daha da h\u0131zlan\u0131r."},{ad:"\xC7\xF6l Akrebi",p:3500,y:"Uzun namlu: ni\u015Fan \xE7izgisi \xE7ok uzar, mermi g\xFC\xE7lenir."},{ad:"Nehir Timsah\u0131",p:4500,y:"Tepelerde az sallan\u0131r, yana \xE7abuk ka\xE7ar."},{ad:"F\u0131rt\u0131na Kartal\u0131",p:6e3,y:"En \xE7abuk dolduran tank. Makinelisi iki kat g\xFC\xE7l\xFC."},{ad:"Da\u011F Ejderi",p:8e3,y:"\u0130ki kalkan fazla. Mermisi en g\xFC\xE7l\xFC olan."}],db=["","\xC7elik","G\xFC\xE7lendirilmi\u015F","Efsane"],Jl={db:{ad:"Dozer b\u0131\xE7a\u011F\u0131",p:[900,1600,2600],y:["Yola k\xFCt\xFCkler \xE7\u0131kar: it, yoldan at, alt\u0131n kazan.","Di\u015Fli b\u0131\xE7ak: daha \xE7ok ve kal\u0131n k\xFCt\xFCk, daha \xE7ok alt\u0131n.","Kanatl\u0131 b\u0131\xE7ak: kocaman kayalar\u0131 da iter."]},kp:{ad:"Kar paleti",p:[900,1600,2600],y:["Geni\u015F palet: yana daha \xE7abuk ka\xE7ars\u0131n.","\xC7elik pen\xE7eler: karda kaymaz, h\u0131zlan\u0131r.","En geni\u015F palet: yana en \xE7abuk ka\xE7an tank."]},zh:{ad:"Ek z\u0131rh",p:[1100,1900,3e3],y:["Kalkan\u0131n 4 olur.","\xC7ift s\u0131ra z\u0131rh: kalkan\u0131n 5 olur.","Alt\u0131n kenarl\u0131 z\u0131rh: kalkan\u0131n 6 olur."]},pj:{ad:"Projekt\xF6r",p:[800,1400,2300],y:["Merminin d\xFC\u015Fece\u011Fi yeri sar\u0131 halkayla g\xF6sterir.","\u0130kiz projekt\xF6r: hedefi tutturunca halka ye\u015Fil olur.","D\xF6rtl\xFC projekt\xF6r: en uzun ni\u015Fan \xE7izgisi, en geni\u015F \u0131\u015F\u0131k."]},mt:{ad:"Motor",p:[1e3,1700,2800],y:["\u0130ki egzoz: tank h\u0131zlan\u0131r.","Turbo fan: daha h\u0131zl\u0131.","\xC7ift t\xFCrbin: en h\u0131zl\u0131 tank."]},rd:{ad:"Radar",p:[1e3,1800,2900],y:["Her durakta bir hedefi i\u015Faretler: ona vuru\u015Fun g\xFC\xE7l\xFC.","\xC7anak radar: 2 hedef i\u015Faretler, vuru\u015Fun daha g\xFC\xE7l\xFC.","\xDC\xE7 panelli radar: 3 hedef i\u015Faretler, dronlar en \xE7abuk."]}},Os=["db1","kp1","t1","zh1","pj1","db2","t2","mt1","rd1","kp2","zh2","t3","pj2","db3","mt2","t4","rd2","kp3","zh3","pj3","t5","mt3","rd3"];function ya(n){return Y.gv>=(n[0]==="t"?6:3)&&Os.indexOf(n)<=Y.pr.n}function pb(n){return n[0]==="t"||+n[2]==1||Y.pr[n.slice(0,2)]>=+n[2]-1}function Yg(n){return n[0]==="t"?!!Y.pr.ac[n[1]]:Y.pr[n.slice(0,2)]>=+n[2]}function Kg(n){return n[0]==="t"?0:Jl[n.slice(0,2)].p[+n[2]-1]}function y0(n){return n[0]==="t"?Wr[+n[1]].ad:db[+n[2]]+" "+Jl[n.slice(0,2)].ad.toLocaleLowerCase("tr")}function v0(n,t){n=n||{},t=t||{};var e={n:Math.max(Cn(n.n,1e6),Cn(t.n,1e6)),fn:Math.max(Cn(n.fn,1e6),Cn(t.fn,1e6)),fa:Cn(t.fa===void 0?n.fa:t.fa,1),fr:Cn(t.fr===void 0?n.fr:t.fr,11),ac:{},tp:0,ia:n.ia||t.ia?1:0};Object.keys(Jl).forEach(function(s){e[s]=Math.max(Cn(n[s],3),Cn(t[s],3))});for(var i=1;i<Wr.length;i++)((n.ac||{})[i]||(t.ac||{})[i])&&(e.ac[i]=1);var r=t.tp===void 0?n.tp:t.tp;return e.tp=e.ac[r]?+r:0,e}var yo=[1,3,6,9],Zg=["H\u0131zl\u0131 gider, kocaman f\xFCzesi bir s\xFCr\xFC hedefi birden vurur.","F\xFCzesi daha \xE7abuk dolar.","Turbo motor: daha da h\u0131zl\u0131.","\xC7ift f\xFCze: iki yeri birden vurur!"];function Ju(){return Y.pr.fn>=yo[0]}function Ui(){return Ju()&&!!Y.pr.fa}function $l(){return yo.filter(function(n){return Y.pr.fn>=n}).length-1}function br(n){return Y.pr.tp===n&&Y.gv>=6}function _0(){return!!M&&rx(M.b,M.gr)===2}function wg(){return(Ui()?$l()>1?.32:.24:0)+1+.07*Y.pr.mt+(br(1)?.1:0)+(_0()?.05*Math.max(0,Y.pr.kp-1)+(br(1)?.12:0):0)}function mb(){return(Ui()?.15:0)+1+.15*Y.pr.kp+(br(3)?.25:0)}function vo(){return 3+Y.pr.zh+(br(5)?2:0)}function gb(){return(Ui()?1.35:1)*(br(5)?1.2:br(2)?1.1:1)}var Rg=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function qg(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function Jg(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function qi(n){return Math.pow(1.22,n)}function xb(n){return .85*Math.pow(.915,n)}function Hs(){return Math.max(0,Y.kz-Y.hc)}var yb=[700,1300,2200,0];function $g(){var n=Rg[0],t=null;return Rg.forEach(function(e){Y.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var jg=_a+"tk_boss",Y=gs(gs(Kl(),gs(gs(Kl(),Mr(Wg)),Mr(zu))),{bs:Mr(jg)||{},sb:(Mr(zu)||{}).sb}),l0=_a+"tk_dron";function M0(n,t){return n=n||{},t=t||{},{lz:Math.max(Cn(n.lz,3),Cn(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(Cn(n.rb,1e6),Cn(t.rb,1e6))}}Y.dn=M0(Y.dn,Mr(l0));var c0=_a+"tk_parca";Y.pr=v0(Y.pr,Mr(c0)||void 0);function vb(){Y.pr.ia||(Y.pr.ia=1,Object.keys(Y.pr.ac).forEach(function(n){Y.kz+=Wr[n].p}),Fi())}vb();_a&&(Y.kz=Math.max(Y.kz,Y.hc+9e4),Y.pr.n=Math.max(Y.pr.n,30),Y.pr.fn=Math.max(Y.pr.fn,9),Y.sl.dr=1,Y.dn.bd=1);function Fi(){try{Y=gs(gs(Kl(),Mr(zu)),Y);var n=JSON.stringify(Y);localStorage.setItem(zu,n),localStorage.setItem(Wg,n),localStorage.setItem(jg,JSON.stringify(Y.bs)),Y.dn=M0(Y.dn,Mr(l0)),localStorage.setItem(l0,JSON.stringify(Y.dn)),Y.pr=v0(Mr(c0),Y.pr),localStorage.setItem(c0,JSON.stringify(Y.pr))}catch{}}var Qg=_a+"tk_ad",Ii=Object.assign({ad:{},pl:{},g:{}},Mr(Qg)||{});function b0(){try{localStorage.setItem(Qg,JSON.stringify(Ii))}catch{}}function _b(n){return Ii.ad[n]||(n?Wr[n].ad:jt.GOVDE[Y.gv].ad)}var fn=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0,goz:0},Mr(Xg)||{});function rc(){try{localStorage.setItem(Xg,JSON.stringify(fn))}catch{}}var tn=null,Ol,jl,Fu,h0,Mb=[0,.28,.6];function Hn(){if(tn){tn.state!=="running"&&tn.resume();return}try{tn=new(window.AudioContext||window.webkitAudioContext)}catch{return}Ol=tn.createGain(),Ol.connect(tn.destination),jl=tn.createGain(),jl.connect(Ol),Fu=tn.createGain(),Fu.connect(Ol),h0=tn.createBuffer(1,tn.sampleRate,tn.sampleRate);for(var n=h0.getChannelData(0),t=0;t<n.length;t++)n[t]=en()*2-1;S0()}function S0(){tn&&(Ol.gain.setTargetAtTime(Mb[fn.ses],tn.currentTime,.08),jl.gain.setTargetAtTime(fn.muzik?.5:0,tn.currentTime,.15))}function pi(n,t,e,i,r,s,a){var o=tn.createOscillator(),l=tn.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(s||Fu),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function xr(n,t,e,i,r){var s=tn.createBufferSource(),a=tn.createBiquadFilter(),o=tn.createGain();s.buffer=h0,s.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),s.connect(a),a.connect(o),o.connect(r||Fu),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.start(n,en()*.5),s.stop(n+t+.03)}var bb={top:function(n){xr(n,.32,.55,900+Y.nm*20),pi(130-Y.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){xr(n,.06,.14,2200)},roket:function(n){xr(n,.7,.3,1800)},havan:function(n){pi(90,n,.35,"sine",.7,null,45),xr(n,.2,.3,500)},tik:function(n){pi(240,n,.09,"square",.1),xr(n,.08,.3,1500)},kir:function(n){xr(n,.22,.55,2600),xr(n+.05,.2,.35,1300),pi(170,n,.12,"square",.13,null,80)},buyuk:function(n){xr(n,1.1,.7,1500),pi(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)xr(n+.12+t*.11,.12,.3,2400)},tam:function(n){pi(880,n,.12,"sine",.2),pi(1318,n+.08,.2,"sine",.18)},celik:function(n){pi(620,n,.22,"triangle",.16),pi(930,n,.16,"sine",.1)},yanlis:function(n){pi(200,n,.16,"sine",.25)},yumus:function(n){xr(n,.3,.4,700),pi(120,n,.18,"sine",.3,null,70)},lazer:function(n){pi(330,n,.8,"sine",.07,null,392),pi(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){pi(t,n+e*.09,.32,"triangle",.26)}),xr(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){pi(t,n+e*.13,.3,"triangle",.26),pi(t/2,n+e*.13,.3,"square",.05)})}};function Te(n){tn&&fn.ses&&tn.state==="running"&&bb[n](tn.currentTime)}var kn={t:0,a:0,ac:!1,r:null};function Sb(n){if(tn){var t=jt.rng(n*77+5),e=[0,3,5,7,10];kn.m=[];for(var i=0;i<32;i++)kn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);kn.k=[98,110,87,104][n%4],kn.a=0,kn.t=tn.currentTime+.1,kn.ac=!0}}function Cg(n,t,e,i){var r=tn.createOscillator(),s=tn.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.connect(s),s.connect(jl),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e*.4),s.gain.linearRampToValueAtTime(1e-4,t+e),r.start(t),r.stop(t+e+.03)}function Eb(){if(!(!tn||!kn.ac||!fn.muzik||!fn.ses||tn.state!=="running"))for(kn.t<tn.currentTime-.5&&(kn.t=tn.currentTime+.05);kn.t<tn.currentTime+.22;){var n=kn.a,t=kn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(Cg(t*2,kn.t,3.6,.05),Cg(t*3,kn.t,3.6,.035));var e=kn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&pi(kn.k*2*Math.pow(2,e/12),kn.t,.24,"triangle",.13,jl),kn.t+=.155,kn.a++}}var tx=ft("sahne"),$=Ag(tx,jt),Ln=1,Dn=1,Bu="";function ex(){Ln=innerWidth,Dn=innerHeight,$.boyut(Ln,Dn),un==="garaj"&&nc(1)}function Tb(){return JSON.stringify([Y.gv,Y.nm,Y.sb,Y.sl,Y.dn.lz,Y.dn.bd,Gs()])}function Gs(){var n=Y.pr;return{tp:Y.gv>=6?n.tp:0,pr:{db:n.db,kp:n.kp,zh:n.zh,pj:n.pj,mt:n.mt,rd:n.rd},kit:M&&M.gr?M.gr.kit:void 0,pl:Ii.pl[Y.gv>=6?n.tp:0]||"",fk:Ui()?1:0,fr:n.fr,fs:$l()}}var Ql="",Ig="";function Ys(){var n=Tb();if(Ql!==n){Ql=n;var t=JSON.stringify([Y.sl.dr,Y.dn.lz,Y.dn.bd]);if($.tankTak(Object.assign({gv:Y.gv,nm:Y.nm,sl:Y.sl,boya:Y.sb},Gs())),un==="oyun"&&Ig===t)return $.tank;Ig=t,$.filo.kur(Y.sl.dr?Y.dn.lz:-1,Y.dn.bd),un==="oyun"&&M&&cx()}return $.tank}function E0(n,t,e,i){var r=n+"|"+t+"|"+e;if(Bu===r){$.temizle();return}Bu=r,$.bolumKur(n,t,e,i,oi.tabela(t))}var un="menu",M=null,Ce=0,Oe=0,Tn=1,Ab=42,$i=26,$u=18,nx=7.2,va=17,ju=4.2,Pi={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},hn=0,fs=0,go=0,Pg=0,tc=3,mi=0,Vl=0,Wl=0,Fl=0,Bl=0,ds=0,ar=.08,Ou=0,ku=0,xi=!1,kg=0,Dg=0,So=0,Eo=0,Vs=0,Hu=0;var ki=[];function Ma(){return $.kamera.position.clone()}var Kn=Ma(),ec=Ma(),ix=Ma(),Ji={x:0,y:0,p:null},Je={x:0,y:0,p:null};function T0(n){return Math.max(-1,Math.min(1,n))}function A0(){return T0((Pi.ileri?1:0)-(Pi.geri?1:0)+Ji.y)}function w0(){return T0((Pi.ksag?1:0)-(Pi.ksol?1:0)+Ji.x)}var Xs={kar:{ad:"Karl\u0131 yol",tn:2,kit:"zincir",tank:1,ipucu:"Yol kaygan. Kaymayan bir \u015Fey laz\u0131m!",renk:"#DCE5EA"},col:{ad:"\xC7\xF6l yolu",tn:1,kit:"filtre",tank:2,ipucu:"Kum motora doluyor. Kumu tutan bir \u015Fey laz\u0131m!",renk:"#D9A869"},dere:{ad:"Dere yolu",tn:0,kit:"snorkel",tank:3,ipucu:"Yolu dereler kesiyor. Suda nefes alan bir \u015Fey laz\u0131m!",renk:"#7FA7B4"}},Lg={zincir:"Kar zinciri",filtre:"Kum filtresi",snorkel:"\u015Enorkel"};function Qu(n){return n>=8&&!!Y.sl.dr&&!oi.bossMu(n)&&n%4===2}function u0(n){var t=Object.keys(Xs),e=Math.floor(n/4),i=e%3,r=e%2;return[0,1].map(function(s){var a=s===r;return{ar:t[(i+s)%3],zor:a,D:wb(n,a)}})}function wb(n,t){var e=oi.duraklar(n,jt.rng),i=e.length-1;return(t?[1,2,i-1]:[Math.max(1,i-2)]).forEach(function(r){r>0&&r<i&&(e[r]="robot")}),e}function Rb(n){return n.filter(function(t){return t==="robot"}).length}function R0(){var n=M&&M.gr;return!!n&&(n.kit===Xs[n.ar].kit||br(Xs[n.ar].tank))}function Du(n){return!!(M&&M.gr&&M.gr.ar===n&&!R0())}function rx(n,t){return t?Xs[t.ar].tn:_o(n)}function _o(n){return Math.floor((n-1)/3)%jt.TEMA.length}function Cb(n){return 1+.17*Math.min(n-1,60)}var Ng=["kale","cark","gemi","ucak","robot"];function Ib(n){var t=oi.duraklar(n,jt.rng);if(n>=6){var e=oi.bossMu(n)||!oi.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function Gu(){return qi(Y.nm)*(Y.sl.ry?1.3:1)}var sx=.35;function Pb(n){return Math.min(5,Math.floor(Y.dn.rb/2),Math.floor((n-6)/2))}var C0={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function _r(n){var t=-M.sx,e=$.duragan(t),i=$.tank.olcu,r=Math.max(Dn*.17,96),s=t-n,a=$.kayma(),o=$.isin(Ln*.955,r,s,e),l=$.isin(Ln*.045,r,s,e),c=ax(e),h=$.isin(Ln/2,c.y0-Dn*.012,s,e),d=a?$.isin(Math.min(Ln*.5,c.x1+Ln*.012),Dn*.4,s,e).x:0,f=Math.max(-13,l.x),u=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:u,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,h.y),z:s}}function ax(n){var t=$.tank.olcu,e=-M.sx,i=$.yuk(-M.sx),r=1e9,s=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var h=$.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);r=Math.min(r,h.x),s=Math.max(s,h.x),a=Math.min(a,h.y)})})}),{x0:r,x1:s,y0:a}}function Hl(n,t,e){for(var i=$.duragan(-M.sx),r=ax(i),s=[],a=0,o=[14.5,17.5,20.5].map(_r);s.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var h=$.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=h.x,c.ey=h.y,c.er=t*h.k,!(c.ey+c.er*.8>r.y0&&c.ex+c.er*.8>r.x0&&c.ex-c.er*.8<r.x1)&&s.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&s.push(c)}return s}function ox(){var n=M.b,t=M.D[M.di],e=jt.rng(n*131+M.di*37+3),i=Cb(n),r=[],s=["yuvarlak","kare","kalkan"],a=Ln<Dn*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(Y.gv-1)*.035),l;M.gorev=null,M.tip=t,M.duvar=[],M.donen=null,M.dv=0,M.rz=oi.ruzgar(n,M.di,t,jt.rng),$.ruzgarKoy(M.rz,-M.sx-$.tank.olcu.L*.5-2.6,$.tank.olcu.en+tc+1);function c(Ot){return Ot=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:s[Math.floor(e()*3)],tip:"dik",faz:e()*Nn,sal:0,gel:-r.length*.12,no:"",hiz:1,x:0,y:0,z:0},Ot),Ot.bx=Ot.x,Ot.by=Ot.y,Ot.mhp=Ot.hp,$.hedefKur(Ot),r.push(Ot),Ot}function h(Ot,$t,we,kt,on){var se=we*.95;M.duvar.push({plaka:!0,x:Ot,w:we,h:se,by:$t,z:kt,g:we*1.05,hiz:on,faz:e()*Nn,m:$.plakaKoy(we,se,Ot,kt)})}if(t==="dev"){Ob(i,e,h);return}if(t==="boss"){kb(i);return}function d(Ot){for(var $t=_r(18.5),we=Math.max(1.15,Math.min(o,($t.x1-$t.x0)/Ot/2.3)),kt=2.7+Math.min(1,n*.06),on=[],se=0;se<Ot;se++){var _e=$t.x0+we+($t.x1-$t.x0-2*we)*(Ot<2?.5:se/(Ot-1));c({x:_e,y:we+.35,z:$t.z,r:we}),on.push({x:_e,w:we*2+.4,h:Math.min(3.5,kt*(.85+e()*.25)),z:$t.z+2.9})}$.siperTakim(on,$t.z),on.forEach(function(B){B.y0=0,B.y1=B.h,M.duvar.push(B)})}var f=Math.min(6,4+Math.floor(n/4)),u=_r(va),p=(u.x0+u.x1)/2,y=u.x1-u.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var g=[],m=t==="karma"?2.6:u.y1-Math.max(u.y0,.3),_=Math.max(2,Math.min(f,Math.floor(m/1.9))),T=Math.min(o,m/_/2*.98);for(l=0;l<_;l++)g.push(u.y1-T-(m-2*T)*(l/(_-1)));for(l=0;l<f;l++){var b=l%_,I=b+_<f||l>=_,A=l>=_?1:-1;c({tip:"ray",y:g[b],x:I?p+A*y/4:p,z:u.z,r:T,g:(I?y/4:y/2)-T-(I?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}$.rayTakim(u.x0+.3,u.x1-.3,g,u.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"ip",x:u.x0+2+(y-4)*((l+.5)/f),y:u.y1,z:u.z,ip:o+1.1+e()*Math.max(.3,u.y1-u.y0-2*o-1.2),hiz:1.1+e()*.3});$.ipTakim(u.x0+.9,u.x1-.9,u.y1,u.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,y/f/2.15);var x=[];for(l=0;l<f;l++){var S=u.x0+o+(y-2*o)*(f<2?.5:l/(f-1)),F=Math.max(u.y0+o*.9,3);x.push([S,1.9]),c({tip:"cik",x:S,y:.4,z:u.z,yuk:F+e()*Math.max(.2,u.y1-o-F)-.4,hiz:.75+e()*.35,r:o})}$.kutuTakim(x,u.z)}else if(t==="donen"){var z=Math.min(3.6,y/2-o-.2,(u.y1-u.y0)/2-o*.6),X=n<7?4:5;z<o*1.75&&(o=z/1.75);var D=Math.max(z+o+.4,u.y0+z+o*.6);for(M.donen={x:p,y:D,z:u.z,r:z,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:$.carkKoy(p,D,u.z,z,X)},l=0;l<X;l++)c({tip:"donen",faz:l*Nn/X,x:p,y:D,z:u.z})}else if(t==="araba"){f=n<9?3:4;var L=[15,18,21,16.5];for(l=0;l<f;l++){var k=_r(L[l]),V=(k.x1-k.x0)/2-o-.2;c({tip:"araba",x:(k.x0+k.x1)/2,y:o+1+l%2*1.1,z:k.z,g:V,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,y/f/2.4),l=0;l<f;l++){var Z=u.x0+o+(y-2*o)*(l/(f-1)),N=Math.max(u.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,u.y1-2*o-.6));c({x:Z,y:N,z:u.z}),h(Z,N,o*2.3,u.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"balon",x:u.x0+o+.3+(y-2*o-.6)*(l/(f-1)),y:Math.max(u.y0,.4)+o*.5,z:u.z-l%2*2,yuk:Math.max(2.4,u.y1-Math.max(u.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var O=y<11?1:2,K=Math.min(o,1.15),nt=K*2.05;for(l=0;l<O;l++){var ut=p+(O<2?0:(l-.5)*y*.52),Rt=Math.max(u.y0+.9,1.2);c({tip:"fici",x:ut,y:Rt,z:u.z,r:.95,hp:i*.4}),[[-nt,.35],[nt,.35],[0,nt*1.12]].forEach(function(Ot){c({x:ut+Ot[0],y:Rt+Ot[1],z:u.z-.4,r:K,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var ee=Math.max(2.9,4.4-n*.06),lt=e()*Nn,yt=.6+Math.min(.4,n*.01),St=y*.62,wt=Math.min(6.4,u.y1*.8),vt=Math.max(1.2,y/2-ee/2-1.6);for([-1,1].forEach(function(Ot){M.duvar.push({plaka:!0,yan:!0,x:p,x0:p+Ot*(St+ee)/2,w:St,h:wt,z:u.z+2.4,g:vt,hiz:yt,faz:lt,y0:0,y1:wt,m:$.kapiKoy(St,wt,p+Ot*(St+ee)/2,u.z+2.4,Ot)})}),o=Math.min(o,y/9),l=0;l<4;l++)c({x:u.x0+o+.4+(y-2*o-.8)*(l/3),y:Math.max(u.y0,.4)+o+e()*Math.max(.3,Math.min(wt-1.4,u.y1-2*o)-Math.max(u.y0,.4)-o),z:u.z})}else if(t==="kacak")Hl(2,o,e).forEach(function(Ot){c({tip:"kacak",x:Ot.x,y:Ot.y,z:Ot.z})});else if(t==="robot"){var _t=M.ras=Pb(n),Bt=Math.min(4,2+Math.floor((_t+1)/2)),ue=_t<1?0:_t<3?1:2,be=_r(15.5),Ie=_r(23),xt=Math.max(be.x0,Ie.x0)+1,It=Math.min(12.5,be.x1,Ie.x1)-1;It-xt<4&&(It=Math.min(8.5,Ie.x1),xt=Math.max(-6,It-6)),M.alan={x0:xt,x1:It,z0:be.z,z1:Ie.z},M.atB=3.4;var Pt=_t<2?0:_t<4?1:2;for(l=0;l<Bt;l++){var Zt=xt+(It-xt)*((l+.5)/Bt);c({tip:"robot",atar:l>=Bt-ue?1:0,tn:l+M.di,x:Zt,y:1.55,z:be.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,Gu()*(_t?1.6:.9)),guc:l>=Bt-Pt?1:0,sekil:"yuvarlak",renk:l>=Bt-ue?"kirmizi":"mavi",hz:1.5+_t*.18+e()*.4,bekR:.3+l*.35})}}else if(t==="renk"){var Ut=["kirmizi","mavi","sari","yesil"],ge=Ut[Math.floor(e()*4)],Qt=Ut.filter(function(Ot){return Ot!==ge})[Math.floor(e()*3)];Hl(7,o*.96,e).forEach(function(Ot,$t){c({x:Ot.x,y:Ot.y,z:Ot.z,r:o*.96,renk:$t<4?ge:Qt})}),M.gorev={tur:"renk",renk:ge}}else if(t==="sira"){for(var xe=[];xe.length<4;){var ye=1+Math.floor(e()*Math.min(99,12+n*3));xe.indexOf(ye)<0&&xe.push(ye)}Hl(4,o*1.12,e).forEach(function(Ot,$t){c({x:Ot.x,y:Ot.y,z:Ot.z,r:o*1.12,renk:"mavi",no:xe[$t]})}),M.gorev={tur:"sira"}}else if(Hl(f,o,e).forEach(function(Ot,$t){var we=t==="zirh"&&$t%2===0;c({x:Ot.x,y:Ot.y,z:Ot.z,zirh:we,hp:we?i*2.4:i})}),t==="altin"){var te=_r(22.5);c({tip:"ray",x:(te.x0+te.x1)/2,y:te.y1-o*.9,z:te.z,g:(te.x1-te.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),$.rayTakim(te.x0+.3,te.x1-.3,[te.y1-o*.9],te.z)}n>=20&&!M.gorev&&r.forEach(function(Ot,$t){!Ot.zirh&&Ot.tip!=="fici"&&Ot.tip!=="kacak"&&Ot.tip!=="robot"&&($t+M.di)%3===0&&(Ot.zirh=!0,Ot.hp=Ot.mhp=Ot.hp*1.8,$.hedefSil(Ot),$.hedefKur(Ot))}),r.forEach(function(Ot){Ot.guc&&(Ot.hp=Ot.mhp=Math.max(i*3.2,Gu()*(5+Math.min(3,(M.ras-2)*.7))))}),M.T=r,M.hal="vur",qb();var J=M.gorev;an(t==="renk"?"Yaln\u0131z "+C0[J.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:M.ras===2&&!M.gucS&&(M.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":M.ras<1?"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!M.di?fn.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(M.rz?" R\xFCzg\xE2r "+(M.rz>0?"\u25B6":"\u25C0"):""),J?0:2800)}function kb(n){var t=_r(20),e=M.boss&&!M.boss.dus?M.boss:null,i=e||oi.kur(M.b,n,60),r=t.x1-t.x0;!e&&M.b>=15&&(i.top=0,i.H.forEach(function(s){s.hp=Math.max(s.hp,Gu()*(s.cek?8:2.2)),i.top+=s.hp})),i.o=Math.min(.0275,r/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(r-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,M.boss=i,$.bossKoy(i),M.T=i.H.filter(function(s){return!s.pr||!s.pr.yok}).map(function(s){var a={tip:"boss",q:s,cek:s.cek,r:s.r*i.o*1.08,hp:s.can===void 0?s.hp:s.can,mhp:s.hp,guc:s.cek&&M.b>=15?1:0,renk:s.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:s.zirh,x:0,y:0,z:i.z+$.bossOn(i,s)*i.o+.14};return $.hedefKur(a),a}),M.hal="vur",e||an(i.Q.cag,2600)}function I0(n,t,e){var i=M.boss,r=oi.yeri(i,e,n,t);return{x:i.X+(r.x-190)*i.o,y:i.taban+(400-r.y)*i.o}}function Db(n){var t=M.boss,e=n.q.pr,i=t.Q;$.bossDok(e.no),e.yok=!0;var r=M.T.filter(function(s){return!s.cek}).length;r?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(s){return t.p[s].yok})?an(i.dus,2400):an("Par\xE7a koptu! Kalan: "+r,1500):(t.asama=2,t.kt=0,Te("celik"),an("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function Lb(n){var t=M.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,$.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),$.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),an(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function Nb(){var n=M.boss,t=I0(190,200),e=!Y.bs[n.id],i=oi.odul(M.b,e);n.dus=1,$.bossYik(),M.at.forEach(function(s){$.sandikSil(s.m)}),M.at=[],Te("buyuk"),Y.bs[n.id]=(Y.bs[n.id]||0)+1,M.odul=i,M.ilk=e,xs(i);for(var r=0;r<9;r++)$.duman(t.x+(en()-.5)*330*n.o,t.y+(en()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);$.altinSac(t.x,t.y,n.z+2),Ks(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),N0(),an(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function zb(n){var t=M.boss;if(t&&M.hal==="vur"&&!t.dus&&(oi.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-M.b*.05)+en()*1.2;var e=I0(t.Q.at[0],t.Q.at[1]),i=2.3,r=8,s=(en()-.5)*4,a=-Oe-$.tank.olcu.L*.3,o=t.z+2.2,l=$.sandikKoy(e.x,o,1.3);Te("roket"),M.at.push({m:l,x:e.x,y:e.y,z:o,vx:(s-e.x)/i,vy:(1.4+$.yuk(a)-e.y)/i+r*i/2,vz:(a-o)/i,yc:r,a:0,r:.95}),M.atS||(M.atS=1,an("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function sc(n){if($.sandikSil(n.m),n.tur){$.duman(n.x,n.y,n.z,4,1.5,$.topRenk());return}$.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),$.duman(n.x,n.y,n.z,2,1.1)}function Ub(n,t,e,i){for(var r=0;r<M.at.length;r++){var s=M.at[r],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((s.x-t)*a+(s.y-e)*o+(s.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-s.x,e+o*c-s.y,i+l*c-s.z)<s.r+n.r){var h=6+Math.min(24,Math.floor(M.b/2));return M.at.splice(r,1),sc(s),Te("kir"),xs(h),Ks(s.x,s.y+1,s.z,"Havada! +"+h,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&M.isabet++),!0}}return!1}function Fb(n){Te("buyuk"),$.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),$.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),M.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&xa(t,1e6,!1,!1)}),an("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function Bb(n){var t=Hl(6,n.r,en).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!M.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function Ob(n,t,e){var i=Ng[(M.b-1)%Ng.length],r=jt.DEV[i],s=_r(19),a=r.don?344:400,o=Math.max(0,s.y0-.7),l=Math.min(.0285,(s.x1-s.x0)/(r.asili?450:392),(s.y1+(r.asili?2.4:.5)-o)/(r.asili?440:a));r.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(s.x0+s.x1)/2,h=$.devKur(i,l,c,o,s.z);M.dev={tip:i,o:l,x:c,y:o,z:s.z,don:r.don,asili:r.asili,aci:0,dus:0,pv:r.don?172:200},M.T=r.P.map(function(d,f){var u=f===r.P.length-1,p={tip:"dev",son:u,kilit:u,px:d[0],py:d[1],r:d[2]*l*1.06,hp:u?n*3.2:n*1.5,mhp:u?n*3.2:n*1.5,renk:u?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!u&&M.b>5&&f%2===0,x:0,y:0,z:s.z+h+.25};return $.hedefKur(p),p}),M.b>=3&&e(c,o+250*l,128*l,s.z+h+2.6,.8+Math.min(.6,M.b*.03)),M.hal="vur",an(r.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function Hb(n,t){var e=M.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,r=(n.py-e.pv)*e.o,s=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-r*s,n.y=e.y+(400-e.pv)*e.o-(i*s+r*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=M.boss,l=n.q,c=I0(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var h=Ce*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){h=(Ce*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,h*9,(1-h)*9)),n.x=n.bx+Math.sin(Ce*.8+n.faz*9)*.3,n.y=n.by+h*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){Gb(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=M.donen,f=Ce*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(h)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(h)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var u=Math.max(0,Math.min(1,.5+Math.sin(h)*1.15));u=u*u*(3-2*u),n.c=u,n.y=n.by+u*n.yuk,n.x=n.bx,n.vur=u>.35}else n.x=n.bx,n.y=n.by}function lx(n){for(var t=M.alan,e=null,i=-1,r=0;r<7;r++){var s=t.x0+en()*(t.x1-t.x0),a=t.z0-en()*(t.z0-t.z1),o=Math.min(6,Math.hypot(s-n.bx,a-n.z))*.6;M.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(s-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[s,a])}n.wx=e[0],n.wz=e[1]}function Gb(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),M.hal!=="vur"||M.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&Wb(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&lx(n);var e=n.wx-n.bx,i=n.wz-n.z,r=Math.hypot(e,i),s=n.hz*(n.kos?1.8:1);if(r<.15)n.wx=void 0,n.bekR=.5+en()*.9;else{s=Math.min(s,r*3+.3),n.vx=e/r*s,n.vz=i/r*s,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}M.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,h=(n.guc||l.guc?3:2.5)-Math.abs(c);h>0&&(n.bx=Math.max(M.alan.x0,Math.min(M.alan.x1,n.bx+((c||M.T.indexOf(n)-M.T.indexOf(l))>0?1:-1)*Math.min(h,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function Vb(n){if(!(M.tip!=="robot"||M.hal!=="vur"||M.tamir>0||ps()||Et.iz>0)&&!((M.atB-=n)>0)){var t=M.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(en()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,M.atB=Math.max(3,5.4-M.ras*.42)+en()}}}function Wb(n){var t=M.ras>=5&&en()<.5?2:1,e=$.tank.olcu,i=Math.max(1.9,2.7-M.ras*.14),r=7.5;Te("havan"),n.bekR=.5;for(var s=0;s<t;s++){var a=Math.max(-tc,Math.min(tc,hn+(M.ras>=3?fs*.35:0)+(t>1?(s?1:-1)*(e.en+.7):0))),o=-Oe-e.L*.25,l=n.x+.9,c=2.3,h=n.z+.6;$.duman(l,c,h,2,.7,12171700),M.at.push({tur:"top",m:$.topAl(),x:l,y:c,z:h,vx:(a-l)/i,vy:(e.yuk*.55+$.yuk(o)-c)/i+r*i/2,vz:(o-h)/i,yc:r,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var zg=3;function Xb(n){M.tamir>0||(M.kal--,Te(Y.pr.zh?"celik":"yumus"),Y.pr.zh&&$.parcala(n.x,n.y+.3,n.z-.4,.5,"#8b939a",7,.9),$.duman(n.x,n.y,n.z,5,1.7,$.topRenk(),0,.4,.4,.5),M.kal<=0?(M.tamir=zg,Er(),an("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",zg*1e3)):an("Kalkan: "+M.kal+" kald\u0131. Yana ka\xE7!",1500))}function Yb(n){for(var t=M.at.length-1;t>=0;t--){var e=M.at[t],i=$.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var r=Math.abs(e.x-hn)<i.en+(e.tur?.25:0)&&e.z>-Oe-i.L*.6;if(e.tur){e.t+=n,r&&e.y<i.yuk+Wl+.2?(Xb(e),$.sandikSil(e.m),M.at.splice(t,1)):e.y<$.yuk(e.z)+.35&&($.duman(e.x,e.y,e.z,3,1.3,$.topRenk()),$.sandikSil(e.m),M.at.splice(t,1),!e.say&&Math.abs(e.hx-hn)<i.en+2.4&&(M.kac=(M.kac||0)+1,M.kac===1&&an("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<$.yuk(e.z)+(r?i.yuk*.8:.5)&&(sc(e),Te("kir"),M.at.splice(t,1))}var s=M.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=s[t];$.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var sn=$.filo,Et={},yr=Ma(),vr=Ma(),f0=Ma(),Kb={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function cx(){var n=$.tank.olcu;Et.bm==="pilot"&&setTimeout(L0,0),Et={iz:0,lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){sn.L[t]&&sn.birak(sn.L[t],hn+(e?1:-1)*(n.en+1.4),n.tepe+1,-Oe+1)}),sn.L.bd&&(sn.L.bd.bomba.visible=!0),sn.lazerKapa()}function Zb(n,t){return!!sn.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function qb(){if(!(!M.gz&&!Y.pr.rd)){var n=M.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!M.gorev||M.gorev.tur!=="renk"||t.renk===M.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,Math.max(Y.pr.rd,M.gz?M.b<12?1:M.b<25?2:3:0)).forEach(function(t){t.isr=1})}}function Jb(n){var t=$.tank.olcu,e=sn.L.sl,i=sn.L.bd,r=$.yuk(-Oe),s=M.hal==="vur"&&Ce-M.sonAt<6;if($.isaret(M.hal==="vur"?M.T.filter(function(b){return b.isr}):[],Ce),e){var a=Et.he;if(!a||a.hp<=0||!Bi(a)||(Et.heT-=n)<0){var o=s?z0(e.p.x,e.p.y,e.p.z):[];a=Et.he=o.length?o[Math.min(o.length-1,Math.floor(en()*2))]:null,Et.heT=4+en()*2,Et.yn=en()<.5?-1:1}var l=Y.dn.lz>=2&&M.at.filter(function(b){return b.tur&&b.t>.25&&b.t<b.T-.5&&Math.abs(b.hx-hn)<t.en+.4})[0];if((Et.sT-=n)<0&&(Et.sT=3+en()*3,Et.slot=Math.floor(en()*3)),M.hal==="git"&&M.gz)yr.set(Math.sin(Ce*.8)*5,5.2+Math.sin(Ce*.5),-M.sx-9),vr.set(Math.sin(Ce*1.3)*9,1,-M.sx-19),!M.gzS&&Math.abs(e.p.z-yr.z)<6&&(M.gzS=1,an("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+Kb[M.D[M.di]]+" var!",2600)),sn.uc(e,yr,vr,17,n,Ce,M.rz);else if(s&&a){var c=8.2+Math.sin(Ce*.5)*1.2;yr.set(a.x+Et.yn*(3.2+Math.sin(Ce*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(Ce*.9)*.7)),a.z+c),vr.set(a.x,a.y,a.z),sn.uc(e,yr,vr,12,n,Ce,M.rz)}else{var h=[[-t.en-1.4,t.tepe+.7,.4],[-t.en-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][Et.slot];yr.set(hn+h[0],r+h[1],-Oe+h[2]),vr.set(hn+Math.sin(Ce*.6)*5,2,-Oe-16),sn.uc(e,yr,vr,14,n,Ce,M.rz)}if(s&&a&&(Dg-=n)<0&&e.p.distanceTo(vr)<15&&!(Et.lzS>0)){Dg=1.9-.3*Y.pr.rd;var d=sn.namlu(e,Kn),f=ix.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();ki.push({t:"dr",g:$.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:qi(Y.nm)*.55,om:1})}if(Y.dn.lz&&(Et.lzT-=n,!(Et.lzS>0)&&Et.lzT<0&&M.hal==="vur"&&(l||s&&a)&&(Et.lzS=Et.lzB=l?.75:1.3,Et.lzH=l||a,Te("lazer")),Et.lzS>0)){var u=Et.lzH,p=u.tur?M.at.indexOf(u)<0:u.hp<=0||M.hal!=="vur";p?Et.lzS>.3&&(Et.lzS=.3):(Et.lx=u.x,Et.ly=u.y,Et.lz=u.z+(u.tur?0:.15)),Et.lzS-=n,sn.lazer(e,Et.lx,Et.ly,Et.lz,Math.min(1,(Et.lzB-Et.lzS)/.3,Et.lzS/.3)),!p&&Et.lzS<=.3&&!Et.lzV&&(Et.lzV=1,u.tur?(M.at.splice(M.at.indexOf(u),1),$.sandikSil(u.m),$.duman(u.x,u.y,u.z,3,1.1,$.topRenk()),Ks(u.x,u.y+1,u.z,"Dron korudu!","#fff")):($.duman(u.x,u.y,u.z+.3,2,.8,9079430),xa(u,qi(Y.nm)*(.8+Y.dn.lz*.5),!1,!1))),Et.lzS<=0&&(Et.lzV=0,Et.lzT=7-Y.dn.lz*1.1,sn.lazerKapa())}}if(i&&(Et.bmT=Math.max(0,Et.bmT-n),Et.bm==="pilot"))if(M.hal!=="vur")d0(),Et.bmT=0;else{var y=w0(),g=A0(),m;if(Math.abs(y)+Math.abs(g)>.12)Et.dur=0,Et.px+=Math.max(-1,Math.min(1,i.p.x+y*3.4-Et.px))*n*14,Et.pz+=Math.max(-1,Math.min(1,i.p.z-g*3.4-Et.pz))*n*14;else if(Et.dur||(Et.dur=1,Et.px=i.p.x+i.v.x*.12,Et.pz=i.p.z+i.v.z*.12),m=tf(Et.px,Et.pz),m){var _=1-Math.exp(-n*3);Et.px+=(m.x-Et.px)*_,Et.pz+=(m.z-Et.pz)*_}Et.px=Math.max(-13,Math.min(13,Et.px)),Et.pz=Math.max(-M.sx-va-13,Math.min(-Oe-3,Et.pz));var T=7.5;M.T.forEach(function(b){b.gel!==0&&Math.hypot(b.x-Et.px,b.z-Et.pz)<4&&(T=Math.max(T,b.y+b.r+2.2))}),Et.py+=(Math.min(13,T)-Et.py)*(1-Math.exp(-n*2.5)),yr.set(Et.px,Et.py,Et.pz),vr.set(Et.px,0,Et.pz-20),sn.uc(i,yr,vr,19,n,Ce,0),(Et.ps-=n)<=0&&(d0(),Et.bmT=Et.bmM=3,an("Dron pilini doldurmaya d\xF6nd\xFC. Bomba h\xE2l\xE2 sende!",1800))}i&&Et.bm!=="pilot"&&(yr.set(hn+t.en*.4+Math.sin(Ce*.35)*1.3,r+t.tepe+1.5+Math.sin(Ce*.6)*.3,-Oe-1.6+Math.cos(Ce*.35)*.9),vr.set(hn,2,-Oe-18),sn.uc(i,yr,vr,15,n,Ce,M.rz),!i.bomba.visible&&Et.bmT<1&&(i.bomba.visible=!0))}var ga=cg($.sahneKok),He=null,$b=Ma(),Ug=15;function P0(){return!!He}function ps(){return or()||!!He}function hx(){var n=$.tank.olcu;return{x:hn+n.en+.55,z:-Oe+n.L*.05}}function ux(){if(!(un!=="oyun"||!M||M.as||or()||Et.iz>0)){if(He){He.hal==="var"&&fx();return}M.hal!=="vur"||M.tamir>0||Math.abs(mi)>.5||(M.as=1,xi=!1,Te("tik"))}}function jb(){if(M.as=0,M.hal==="vur"){var n=hx();Er(),M.at=M.at.filter(function(t){return t.tur?(sc(t),!1):!0}),M.T.forEach(function(t){t.sarj=0}),He={hal:"in",bz:-M.sx-$.tank.olcu.L*.5-1.1,cam:Qb(),t:0,x:n.x,z:n.z,yon:0,faz:0,h:0,geri:0,at:0,eg:0,he:null},k0(),an("Y\xFCr\xFC, hedefin kar\u015F\u0131s\u0131na ge\xE7, ATE\u015E et!",2200)}}function Qb(){var n=$.tank.olcu,t=_r(va),e=1e9,i=-1e9,r=4,s=-M.sx-va;return M.T.forEach(function(a){var o=a.r+(a.g||0)+(a.tip==="ip"?1.4:.2);e=Math.min(e,(a.bx===void 0?a.x:a.bx)-o),i=Math.max(i,(a.bx===void 0?a.x:a.bx)+o),r=Math.max(r,a.y+a.r,(a.by||0)+a.r+(a.yuk||0))}),(M.tip==="kacak"||M.tip==="donen"||M.tip==="dev"||M.tip==="boss")&&(e=Math.min(e,t.x0),i=Math.max(i,t.x1),r=t.y1),M.tip==="robot"&&(e=Math.min(e,M.alan.x0-1),i=Math.max(i,M.alan.x1+1)),e=Math.min(e,hn-1),i=Math.max(i,hn+1),$.askerCam(e,i,r,s,-M.sx-n.L*.5-2.5,n.tepe)}function fx(){He.hal="don",Er(),xi=!1,He.hz=Math.max(8,Math.hypot(He.x-hn,He.z+Oe)/1.2)}function tS(){fn.goz&&!window.__CIZME&&Lu(),He=null,ga.sakla(),Er(),xi=!1,k0()}function k0(){ft("tus").classList.toggle("asker",!!He),ft("bIn").querySelector("b").textContent=He?"B\u0130N":"\u0130N",ft("kmB").style.visibility=ft("gozB").style.visibility=He?"hidden":"",ft("joyB").querySelector("b").textContent=He?"Y\xDCR\xDC":"S\xDCR",Sr()}function D0(n){return!!n.guc&&n.hp<=n.mhp*sx+.01}function eS(){var n=null,t=1e9;return M.T.forEach(function(e){if(Bi(e)){var i=Math.abs(e.x-He.x)+Math.abs(e.z-He.z)*.15-(e===He.he?.9:0)+(oc(He.x,$.yuk(He.z)+1.7,He.z,e.x,e.y,e.z)?5:0)+(D0(e)?40:0);i<t&&(t=i,n=e)}}),n}function nS(n){if(He){var t=$.tank.olcu,e=He,i=0,r=0,s=hx(),a=e.bz,o=function(){return $.yuk(e.z)},l;if(e.t+=n,e.geri*=Math.exp(-n*12),e.at-=n,M.hal!=="vur"&&e.hal==="var"&&fx(),e.hal==="in"){var c=Math.min(1,e.t/.5);if(c<1){l=o()+t.yuk*.55*(1-c*c)+Math.sin(c*Math.PI)*.35,ga.ciz(e.x,l,e.z,0,0,0,0,0);return}r=-7,e.z<a-1.4&&(e.hal="var")}else if(e.hal==="don"){var h=s.x-e.x,d=s.z-e.z,f=Math.hypot(h,d);if(e.z<a-.6&&Math.abs(h)>.3&&(d=Math.min(0,Math.max(-1,a-1.5-e.z))),f=Math.hypot(h,d)||1,Math.hypot(s.x-e.x,s.z-e.z)<.35){e.b=(e.b||0)+n;var u=Math.min(1,e.b/.3);ga.ciz(s.x-u*.3,o()+t.yuk*.6*u+Math.sin(u*Math.PI)*.3,e.z,-Math.PI/2,0,0,0,0),u>=1&&(Te("tik"),tS());return}var p=Math.min(e.hz,Math.hypot(s.x-e.x,s.z-e.z)*9+.8);i=h/f*p,r=d/f*p}else{var y=w0(),g=A0(),m=Math.hypot(y,g);if(m>.12){var _=5.6*Math.min(1,m)/m;i=y*_,r=-g*_}}var T=Math.hypot(i,r),b=e.x+i*n,I=e.z+r*n;if(e.hal==="var"){var A=-1e9,x=null;M.T.forEach(function(N){N.vur&&(A=Math.max(A,N.z))}),M.duvar.forEach(function(N){N.plaka||(x=N)});var S=$.askerEn(e.cam,I);b=Math.max(e.cam.x-S,Math.min(e.cam.x+S,b)),I=Math.min(a-1.2,Math.max(I,x?x.z-1.5:Math.max(A,-M.sx-va-3)+3)),M.duvar.forEach(function(N){Math.abs(b-N.x)<N.w/2+.18&&Math.abs(I-N.z)<.75&&(Math.abs(e.z-N.z)>=.75?I=e.z:b=N.x+Math.sign(e.x-N.x||1)*(N.w/2+.18))})}e.x=b,e.z=I,e.h+=(T-e.h)*(1-Math.exp(-n*14)),e.faz+=e.h*n*2.1,M.askK=Math.abs(e.z-a)<2.6;var F=e.he=e.hal==="var"?eS():null,z=F?Vr(F,e.x,o()+1.6,e.z):0,X=e.hal==="var"&&(Pi.ates||xi),D=F&&(T<.4||X)?Math.atan2(-(F.x-e.x),-(F.z-e.z)):T>.4?Math.atan2(-i,-r):e.yon,L=D-e.yon;e.yon+=Math.atan2(Math.sin(L),Math.cos(L))*(1-Math.exp(-n*12));var k=F&&(T<.4||X)?Math.atan2(F.y-o()-1.6,Math.hypot(F.x-e.x,F.z-e.z)):0;if(e.eg+=(k-e.eg)*(1-Math.exp(-n*12)),ga.ciz(e.x,o(),e.z,e.yon,e.faz,e.h,e.geri,e.eg),ga.halka(F,z<Ug),X&&e.at<=0){if(xi=!1,e.at=.32,!F)return;if(D0(F)&&(e.uy>e.t||(e.uy=e.t+4,an("Bunu tank\u0131n topu bitirir. B\u0130N!",1800))),z>Ug){e.at=.6,e.uy>e.t||(e.uy=e.t+2.5,an("Biraz daha yakla\u015F!",1300));return}e.geri=1,M.sonAt=Ce;var V=ga.ucu($b),Z=Vr(F,V.x,V.y,V.z)||1;Te("mk"),ki.push({t:"dr",as:1,he:F,g:$.mermiAl("as"),x:V.x,y:V.y,z:V.z,vx:(F.x-V.x)/Z*30,vy:(F.y-V.y)/Z*30,vz:(F.z-V.z)/Z*30,r:.16,h:qi(Y.nm)*.3,om:1.2})}}}function or(){return Et.bm==="pilot"}function tf(n,t){var e=null,i=3.2;return M.T.forEach(function(r){if(Bi(r)){var s=Math.hypot(r.x-n,r.z-t)-r.r*.5;s<i&&(i=s,e=r)}}),e}function iS(){if(or())return dx();if(!(!Y.dn.bd||!sn.L.bd||!M||P0()||M.hal!=="vur"||M.tamir>0||Et.bmT>0)){var n=sn.L.bd.p;Et.bm="pilot",Et.px=n.x,Et.pz=n.z-2,Et.py=Math.max(7.5,n.y),Et.ps=18,Et.iz=0,f0.copy(n);var t=M.T.filter(Bi),e=Math.max(1,t.length);Et.or={x:0,z:t.length?0:-Oe-16},t.forEach(function(i){Et.or.x+=i.x/e,Et.or.z+=i.z/e}),Er(),xi=!1,M.at=M.at.filter(function(i){return i.tur?(sc(i),!1):!0}),Te("roket"),L0(),an("Dronu sen u\xE7ur! Hedefin \xFCst\xFCnde BIRAK!",2600)}}function d0(){Et.bm="esle",xi=!1,Er(),L0()}function L0(){var n=or();ft("bAtes").textContent=n?"BIRAK":"ATE\u015E",ft("tus").classList.toggle("pilot",n),Sr()}function dx(){var n=sn.L.bd,t=tf(n.p.x,n.p.z);n.bomba.visible=!1,Te("tik"),ki.push({t:"bm",g:$.mermiAl("bm"),x:n.p.x,y:n.p.y-.5,z:n.p.z,vy:-1,ty:t?t.y:.3,he:t,h:qi(Y.nm)*2.6,r:.3,el:1}),Et.bmT=Et.bmM=t?11-1.6*Y.pr.rd:4,Et.iz=1.5,d0()}function Bi(n){if(!n.vur||n.hp<=0)return!1;var t=M.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,M.T.map(function(e){return e.no})):!0}var rS={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function xa(n,t,e,i){if(n.kilit)return Te("celik"),n.sal=.5,i&&an("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return Te("celik"),i&&an("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!Bi(n))return n.sal=1,i&&(Te("yanlis"),M.gorev&&an(M.gorev.tur==="renk"?"Yaln\u0131z "+C0[M.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=Y.pr.rd>1?1.5:1.3),n.guc&&!i){var r=n.mhp*sx;if(n.hp<=r)return Te("celik"),n.sal=.4,t>qi(Y.nm)*.8&&!(M.gucT>Ce)&&(M.gucT=Ce+3,an("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-r)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=qi(Y.nm)*.5)&&(n.kos=1.1,n.sarj=0,n.bekR=0,lx(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<qi(Y.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,M.hasar+=t,e&&i&&(M.tam++,Y.tm++,Ks(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),Te("tam"),xs(1)),n.hp<=.001?(sS(n),!0):(Te("tik"),$.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&Lb(n),n.tip==="kacak"&&t>=qi(Y.nm)*.8&&Bb(n),!0)}function xs(n){M.para+=n,Y.kz+=n}function sS(n){n.hp=0,M.T.splice(M.T.indexOf(n),1),Y.th++,M.kirik++,Te("kir");var t=M.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?n.guc?22:n.atar?12:8:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(xs(e),Ks(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&$.robotDagil(n.x,n.y,n.z),$.hedefSil(n),$.parcala(n.x,n.y,n.z+.2,n.r,rS[n.renk],n.son?14:18,1),$.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&Fb(n),M.hal==="vur")if(n.tip==="boss")n.cek?Nb():Db(n);else if(n.tip==="dev"){if(n.son)aS();else if(M.T.length===1){var i=M.T[0];i.kilit=!1,Te("celik"),$.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),an("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else M.T.some(function(r){return r.tip!=="fici"&&(!M.gorev||M.gorev.tur!=="renk"||r.renk===M.gorev.renk)})||N0()}function aS(){var n=M.dev;n.dus=1,Te("buyuk"),$.devYik();for(var t=0;t<9;t++)$.duman(n.x+(en()-.5)*330*n.o,n.y+en()*en()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);N0(),an(jt.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function N0(){M.tip==="robot"&&Y.dn.rb++,M.kal=Math.min(vo(),M.kal+1),M.tamir=0,M.at=M.at.filter(function(n){return n.tur?(sc(n),!1):!0}),M.T.forEach(function(n){n.git=1}),M.gidenler=M.T,M.T=[],M.hal="bitti",M.bek=M.tip==="boss"?3.8:M.tip==="dev"?3:1.5,xi=!1,$.nisanCiz(null),$.takimGit(),M.tip!=="dev"&&M.tip!=="boss"&&an(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][M.di%4],1200),Fi()}var ef=[],oS=0;for(s0=0;s0<8;s0++)Cu=document.createElement("div"),Cu.className="uc",document.body.appendChild(Cu),ef.push({e:Cu,om:0});var Cu,s0;function Ks(n,t,e,i,r,s){var a=ef[oS++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=r,a.e.style.fontSize=s?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function lS(n){ef.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||un!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=$.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function ac(){var n=$.tank;return n.ucu(Kn),n.mili(ec),ix.copy(Kn).sub(ec).normalize()}function cS(){var n=ac(),t=Kn;ki.push({t:"top",g:$.mermiAl(Ui()?"kf"+Y.pr.fr:Y.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*$i,vy:n.y*$i,vz:n.z*$i,r:.2+Y.gv*.05,h:Gu()*gb(),del:!!Y.sl.ry,v:[],om:4.5,is:0,iz:[],say0:M.hal==="vur"}),M.sonAt=Ce,M.hal==="vur"&&M.atis++,Ou=.32,ku=xb(Y.hz)*(br(4)?.82:1)*(Ui()?.72:1),$.duman(t.x,t.y,t.z-.2,4,.5+Y.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),Te("top")}function hS(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function uS(){for(var n=ac(),t=Kn.x,e=Kn.y,i=Kn.z,r=n.x*$i,s=n.y*$i,a=n.z*$i,o=[],l=Math.min(3.2,hS(M.b)*(M.gz?1.6:1)*(Du("col")?.6:1)*(1+.4*Y.pr.pj+(br(2)?.5:0))),c=0;c<l&&o.length<180;){for(var h=0;h<3;h++){var d=i,f=e,u=t;if(s-=$u/60,r+=M.rz*ju/60,t+=r/60,e+=s/60,i+=a/60,c+=1/60,e<$.yuk(i)||oc(u,f,d,t,e,i))return o}o.push(t,e,i)}return o}function fS(){for(var n=ac(),t=Kn.x,e=Kn.y,i=Kn.z,r=n.x*$i,s=n.y*$i,a=n.z*$i,o=0;o<230;o++){var l=t,c=e,h=i;s-=$u/60,r+=M.rz*ju/60,t+=r/60,e+=s/60,i+=a/60;for(var d=null,f=0;f<M.T.length;f++){var u=M.T[f];if(!(h<u.z||i>u.z||h===i)){var p=(h-u.z)/(h-i),y=l+(t-l)*p,g=c+(e-c)*p;Math.hypot(y-u.x,g-u.y)<u.r+.12&&(d={x:y,y:g,z:u.z+.4,on:Y.pr.pj>1&&Bi(u)})}}if(d)return d;var m=oc(l,c,h,t,e,i);if(m)return{x:t,y:e,z:m.z+.4};if(e<$.yuk(i)+.08)return{x:t,y:$.yuk(i)+.14,z:i,yer:1}}return null}function dS(n,t){(M.kt||[]).forEach(function(c){$.sandikSil(c.m)}),M.kt=[];var e=Y.pr.db;if(!(!e||t-n<8))for(var i=Math.min(1+e,Math.floor((t-n)/5)),r=0;r<i;r++){var s=e>2&&r%2===1,a=s?.85:e>1&&r%2===0?.56:.4,o=-(n+3+(t-n-3)*r/i),l=(en()-.5)*1.2;M.sn=M.sn.filter(function(c){return Math.abs(c.z-o)>a+c.s*.6?!0:($.sandikSil(c.m),!1)}),M.kt.push({x:l,z:o,r:a,l:s?0:a>.5?8:7,y:r%2?1:-1,h:0,d:0,m:$.kutukKoy(l,o,a,s?0:a>.5?8:7)})}}function pS(n){var t=$.tank.olcu,e=-Oe-(t.bic||t.L*.52),i=0;return M.kt?(M.kt=M.kt.filter(function(r){var s=r.m;if(r.h<2){var a=e-i-r.r;if(r.z>a&&r.z<-Oe+t.L*.5&&Math.abs(r.x-hn)<t.en+(r.l/2||r.r)){r.h||(r.h=1,Te("tik"),$.duman(r.x,$.yuk(r.z)+.4,r.z,3,1),M.ktM||(M.ktM=1,an("K\xFCt\xFC\u011F\xFC it, yoldan at!",1500)));var o=r.z-a;r.d+=o,r.z=a,s.rotation.x-=o/r.r,r.l||(r.x+=(hn-r.x)*Math.min(1,n*2))}if(r.h&&(i=e-r.z+r.r),r.d>6||r.h&&r.z<-M.sx-$.tank.olcu.L*.5+.4){r.h=2,r.v=r.y*(5.5+en()*1.5),r.vy=2.6;var l=[0,5,8,12][Y.pr.db];Te("kir"),xs(l),Ks(r.x,$.yuk(r.z)+2.2,r.z,"Yol a\xE7\u0131ld\u0131! +"+l,"#F7DF93",!0)}return s.position.set(r.x,$.yuk(r.z)+r.r,r.z),!0}return r.x+=r.v*n,r.vy-=12*n,r.yk=Math.max(0,(r.yk||0)+r.vy*n),!r.yk&&r.vy<0&&(r.vy*=-.35),r.l&&(s.rotation.y+=(r.y*-1.35-s.rotation.y)*Math.min(1,n*3)),s.rotation.x-=Math.abs(r.v)*n/r.r,s.position.set(r.x,$.yuk(r.z)+r.r+r.yk,r.z),Math.abs(r.x)>12?($.duman(r.x,.6,r.z,3,1.2),$.sandikSil(s),!1):!0}),i):0}function oc(n,t,e,i,r,s){var a=M.duvar;if(M.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||s>l.z||e===s)){var c=(e-l.z)/(e-s),h=n+(i-n)*c,d=t+(r-t)*c;if(Math.abs(h-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function mS(n){if(M.seri=(M.seri||0)+1,M.seri%3===0){var t=Math.min(8,M.seri/3+1);xs(t),Ks(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+M.seri+"! +"+t,"#F7DF93",!0)}}function Vr(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function z0(n,t,e){var i=M.T.filter(Bi);return i.sort(function(r,s){return Vr(r,n,t,e)-Vr(s,n,t,e)}),i}function gS(){if(!(P0()||!Y.sl.rk||So>0||M&&M.tamir>0||!M||M.hal!=="vur")){var n=z0(0,2,-Oe-va);if(n.length){So=9,Te("roket");for(var t=0;t<4;t++){var e=$.tank.rkUcu(Kn),i=t%2?1:-1;ki.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:qi(Y.nm)*1.2,r:.3,om:4})}}}}var p0=13;function xS(){if(!Ui()||Vs>0||!M||M.tamir>0||M.hal!=="vur"||ps())return;var n=M.T.filter(Bi),t=[];if(!n.length)return;function e(s){return n.filter(function(a){return Vr(s,a.x,a.y,a.z)<6}).length}var i=n.slice().sort(function(s,a){return e(a)-e(s)});if(t.push(i[0]),$l()>2){var r=i.filter(function(s){return Vr(s,i[0].x,i[0].y,i[0].z)>=6})[0];t.push(r||i[0])}p0=$l()>0?11:13,Vs=p0,Te("roket"),Ou=.5,t.forEach(function(s,a){var o=$.tank.rkUcu(Kn);$.duman(o.x,o.y,o.z+1.6,6,1.5,11842218,0,.6,2.4,.5),ki.push({t:"fz",g:$.mermiAl("fz"+Y.pr.fr),x:o.x,y:o.y,z:o.z,x0:o.x+(t.length>1?a-.5:0),y0:o.y,z0:o.z,x1:s.x,y1:s.y,z1:s.z,he:s,p:-a*.18,su:1.45,yk:7,yr:6,h:qi(Y.nm)*(t.length>1?2.6:3.6),r:.5})})}function px(){un!=="oyun"||!M||!Ju()||Hu>0||ps()||Et.iz>0||M.tamir>0||(Hu=.8,M.dg=1,xi=!1,Te("tik"))}function yS(){M.dg=0,Y.pr.fa=Ui()?0:1,Fi(),Ys(),ar=Math.min(1.45,Math.max(-.18,ar)),Mx(),Sr(),an(Ui()?"F\xFCze kamyonu geldi!":"Tank geldi!",1300)}function vS(){if(!(P0()||!Y.sl.hv||Eo>0||M&&M.tamir>0||!M||M.hal!=="vur")){var n=M.T.filter(Bi);if(n.length){var t=null,e=-1;n.forEach(function(r){var s=n.filter(function(a){return Vr(r,a.x,a.y,a.z)<4.6}).length;s>e&&(e=s,t=r)}),Eo=12,Te("havan");var i=$.tank.hvUcu(Kn);$.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),ki.push({t:"hv",g:$.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:qi(Y.nm)*2,r:.4})}}}function _S(n,t,e,i){var r=null,s=2;return M.T.forEach(function(a){if(!(a.gel<.3||a.cek&&M.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!Bi(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(M.tip==="siper"||M.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&s>1){s=1,r=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=s)){var h=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(h-a.x,d-a.y);f<a.r+n.r*.6&&(s=c,r=a,n.dx=f,n.cx=h,n.cy=d)}}}}),r}function MS(n){for(var t=ki.length-1;t>=0;t--){var e=ki[t],i=e.x,r=e.y,s=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr")e.vy-=$u*n,e.vx+=M.rz*ju*n;else if(e.as&&e.he.hp>0&&e.z>e.he.z+.6){var o=Vr(e.he,e.x,e.y,e.z)||1;e.vx=(e.he.x-e.x)/o*30,e.vy=(e.he.y-e.y)/o*30,e.vz=(e.he.z-e.z)/o*30}if(e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),M.at.length&&Ub(e,i,r,s)){e.g&&(e.g.visible=!1),ki.splice(t,1);continue}var l=M.hal==="vur"&&_S(e,i,r,s);if(l)if(e.t==="top"){var c=e.dx<l.r*.2,h=Bi(l)||l.cek;xa(l,e.h,c,!0)&&!e.say&&(e.say=1,e.say0&&M.isabet++,mS(l)),e.del||!h?e.v.push(l):a=!0}else xa(l,e.h,!1,!1),a=!0;if(!a&&(e.t!=="dr"||e.as)){var d=oc(i,r,s,e.x,e.y,e.z);d&&(a=!0,e.as&&$.parcala(e.x,e.y,d.z+.3,.3,"#C7622B",3,.5),e.t==="top"&&(Te(d.plaka?"celik":"tik"),$.parcala(e.x,e.y,d.z+.4,.5,d.plaka?"#8b939a":"#cbb58a",5,.7),$.duman(e.x,e.y,d.z+.5,3,.8),!d.plaka&&(M.dv=(M.dv||0)+1)%4===0&&an("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,$.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var f=$.yuk(e.z);e.y<f+.1&&(a=!0,e.t==="top"&&$.duman(e.x,f+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(M.seri=0),M.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=$.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=z0(e.x,e.y,e.z)[0]),e.he){var u=e.he.x-e.x,p=e.he.y-e.y,y=e.he.z+.2-e.z,g=Math.hypot(u,p,y)||1,m=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(u/g*21-e.vx)*m,e.vy+=(p/g*21-e.vy)*m,e.vz+=(y/g*21-e.vz)*m,g<e.he.r*.8+.3&&($.duman(e.x,e.y,e.z,3,1.2,11579046),xa(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,$.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||M.hal!=="vur")&&(a=!0)}else if(e.t==="bm"){if(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)){a=!0,$.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),$.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),Te("buyuk");var _=0;M.T.slice().forEach(function(T){M.hal==="vur"&&Bi(T)&&Vr(T,e.x,e.y,e.z)<5.2&&(_++,xa(T,e.h,!1,!1))}),e.el&&an(_>1?"Tam \xFCst\xFCne! "+_+" hedef birden!":_?"Tam \xFCst\xFCne!":"Az kald\u0131! Dron birazdan yine haz\u0131r.",1500)}}else{if(e.p+=n/(e.su||1.15),e.p<0){e.g.visible=!1;continue}e.g.visible=!0,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*(e.yk||5.5),e.t==="fz"&&(e.is=(e.is||0)-n)<0&&(e.is=.05,$.duman(e.x,e.y,e.z+1.2,1,.8,12500666,0,0,.5,.4)),e.vx=e.x-i,e.vy=e.y-r,e.vz=e.z-s,e.p>=1&&(a=!0,$.duman(e.x,e.y,e.z+.5,e.t==="fz"?8:6,e.t==="fz"?3:2.4,11051670),Te("buyuk"),e.t==="fz"&&M.hal==="vur"&&$.parcala(e.x,e.y,e.z+.3,1,"#"+("00000"+$.fkRenk[Y.pr.fr][1].toString(16)).slice(-6),10,1),M.T.slice().forEach(function(T){M.hal==="vur"&&Bi(T)&&Vr(T,e.x,e.y,e.z)<(e.yr||4.6)&&xa(T,e.h,!1,!1)}))}a?(e.g&&(e.g.visible=!1),ki.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):$.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+Y.gv*.14:1)}}function mx(){ki.forEach(function(n){n.g&&(n.g.visible=!1)}),ki=[]}function bS(n,t){var e=jt.rng(n*577+29),i=[],r=[],s=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){r.push(a?r[a-1]+Ab:30);var c=r[a]+6,h=a?r[a-1]+26:7;for(l=c;l-h>6;)o=Math.min(l-h,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*s*(.62+e()*.38)}),l-=o+e()*1.5}return{X:r,T:i}}function U0(n){Qu(n)?US(n):Vu(n)}function Vu(n,t){M&&nf(),M=t?{gr:t}:null,Ys(),M=null;var e=t?t.D:Ib(n),i=bS(n,e.length);Oe=0,mi=0,Vl=0,Wl=0,hn=fs=go=0,Bu="";var r=[];t&&t.ar==="dere"&&(e.forEach(function(s,a){var o=a?i.X[a-1]+16:16;i.X[a]-o>9&&r.push({z:-o,w:5.4})}),i.T=i.T.filter(function(s){return!r.some(function(a){return Math.abs(a.z-s.z)<(a.w+s.w)/2+.8})})),Bu="",E0(rx(n,t),n,i.X[e.length-1],i.T),r.forEach(function(s){$.dereKoy(s.z,s.w)}),M={gr:t||null,dr:r,b:n,D:e,at:[],rz:0,X:i.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:i.X[0],kal:vo(),tamir:0},ki=[],cx(),So=Eo=Vs=0,ds=0,ar=.16,Er(),xi=!1,li("oyun"),Sr(),Sb(n),gx(),an(n===1?fn.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":t?R0()?"Do\u011Fru se\xE7im! Sonunda fazladan alt\u0131n var.":Xs[t.ar].ad+" zorlu! Dikkatli s\xFCr.":oi.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+jt.TEMA[_o(n)].ad,3200)}function nf(){$.tank.kok.visible=!0,He&&(He=null,ga.sakla(),k0()),mx(),$.temizle(),$.ruzgarKoy(0),$.nisanCiz(null),$.izCiz(null),$.bariyerSil()}function gx(){(M.gidenler||[]).forEach($.hedefSil),M.duvar.forEach(function(l){l.m&&$.nesneSil(l.m)}),M.donen&&$.nesneSil(M.donen.g),M.duvar=[],M.donen=null,M.hal="git",M.di++,M.sx=M.X[M.di],M.gidenler=null,M.dev=null,M.gorev=null,M.iz=null,M.gz=Zb(M.b,M.di),M.gzS=0,ic(),M.sn.forEach(function(l){$.sandikSil(l.m)});var n=jt.rng(M.b*71+M.di*13),t=M.di?M.X[M.di-1]+8:8,e=M.sx-3,i=3+Math.floor(n()*2);M.sn=[];for(var r=0;r<i;r++){var s=1+Math.floor(n()*3)*.16,a=(n()-.5)*(M.b<3?2.2:5.4),o=-(t+(e-t)*((r+.2+n()*.6)/i));M.sn.push({x:a,z:o,s,m:$.sandikKoy(a,o,s)})}dS(t,e),M.bar=0,$.bariyer(-M.sx-$.tank.olcu.L*.5-1.1,$.tank.olcu.en+tc+.3),$.bariyerAc(0)}function SS(n){Ce+=n,Ou*=Math.exp(-n*9),ku=Math.max(0,ku-n),So=Math.max(0,So-n),Eo=Math.max(0,Eo-n),Vs=Math.max(0,Vs-n),Hu=Math.max(0,Hu-n),$.tank.fuzeDolu&&$.tank.fuzeDolu(Math.max(0,1-Vs/1.4));var t=$.tank,e=t.olcu;M.gidenler&&M.gidenler.forEach(function(L){L.git=Math.max(0,L.git-n*1.3)}),M.tamir>0&&(M.tamir-=n)<=0&&(M.kal=vo(),M.tamir=0,an("Tank haz\u0131r!",1200));var i=M.tamir>0;i&&en()<n*2.5&&$.duman(hn+(en()-.5)*e.en,e.yuk,-Oe,1,.8,10132118,0,.6,0,.3);var r=M.dr.some(function(L){return Math.abs(-Oe-L.z)<L.w/2+e.L*.4}),s=i||ps()?0:A0(),a=s*nx*(_0()?Math.min(1.12,wg()):wg())*(r&&Du("dere")?.5:r?.85:Du("kar")?Math.min(1,.85+.05*Y.pr.kp):1)*(s<0?.7:1);mi+=Math.max(-26*n,Math.min(26*n,a-mi));var o=Math.max(0,M.di?M.X[M.di-1]-2:0,M.sx-26),l=Oe+mi*n;l>M.sx&&(l=Math.max(Oe>M.sx?Oe:M.sx,Math.min(l,M.sx)),mi>0&&(mi=0),s>.3&&M.hal==="vur"&&!(M.uyT>0)&&(M.uyT!==void 0&&an("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),M.uyT=5)),l<o&&(l=Math.max(l,Math.min(Oe,o)),mi<0&&(mi=0)),M.uyT&&(M.uyT=Math.max(0,M.uyT-n)),Oe=l,r&&Math.abs(mi)>1.5&&en()<n*16&&$.duman(hn+(en()<.5?-1:1)*e.en*.9,.4,-Oe-e.L*.35+en()*e.L*.7,1,1,14477548,(en()-.5)*2,1.6,0,.4);var c=Du("kar")&&Y.pr.kp<2?5+3*Y.pr.kp:17;fs+=Math.max(-c*n,Math.min(c*n,(i||ps()?0:w0())*4.6*mb()-fs)),hn+=fs*n;var h=Ln<Dn?2.1:tc;Math.abs(hn)>h&&(hn=h*Math.sign(hn),fs=0),go+=(-fs*.055-go)*(1-Math.exp(-n*6)),Pg+=(Math.abs(mi)>.3?mi:Math.abs(fs)*.6)*n;var d=e.L*.42,f=$.yuk(-Oe-d),u=$.yuk(-Oe+d);Wl+=(Math.max((f+u)/2,$.yuk(-Oe)-.06)-Wl)*(1-Math.exp(-n*20)),Vl+=(Math.atan2(f-u,2*d)*(1-.07*Y.pr.db-(br(3)?.35:0))-Vl)*(1-Math.exp(-n*6)),Math.abs(mi)+Math.abs(fs)>2&&en()<n*7&&$.duman(hn+(en()<.5?-1:1)*e.en*.8,$.yuk(-Oe+e.L*.5)+.25,-Oe+e.L*.5*(mi<0?-1:1),1,.9,0,0,.2,1,.3);var p=ps()?0:(Pi.yuk?1:0)-(Pi.asa?1:0),y=ps()?0:(Pi.sag?1:0)-(Pi.sol?1:0);if(p!==M.ny&&(M.ny=p,Bl=0),y!==M.nx&&(M.nx=y,Fl=0),p?(Bl=Math.min(1,Bl+n*1.8),ar=Math.max(-.2,Math.min(1.46,ar+p*n*(.17+Bl*.95)))):Bl=0,y?(Fl=Math.min(1,Fl+n*1.8),ds=Math.max(-1.15,Math.min(1.15,ds+y*n*(.17+Fl*1.05)))):Fl=0,ps()&&(Je.x=Je.y=0),Je.x||Je.y){var g=1-Math.exp(-n*20),m=Math.max(-1.15,Math.min(1.15,ds+Je.x*g)),_=Math.max(-.2,Math.min(1.46,ar+Je.y*g));Je.x=m===ds?0:Je.x*(1-g),Je.y=_===ar?0:Je.y*(1-g),ds=m,ar=_,Math.abs(Je.x)+Math.abs(Je.y)<1e-5&&(Je.x=Je.y=0)}var T=pS(n);if(M.sn=M.sn.filter(function(L){if(-Oe-L.z<(e.bic||e.L*.52)+T+L.s*.5&&L.z+Oe<e.L*.52+L.s*.5&&Math.abs(L.x-hn)<e.en+L.s*.45){var k=$.yuk(L.z);$.sandikSil(L.m),$.parcala(L.x,k+L.s*.5,L.z,L.s*.8,"#D2A566",14,.9),$.duman(L.x,k+.5,L.z,3,1.1),Te("kir");var V=[1,2,3,5][Y.pr.db];return xs(V),Ks(L.x,k+2+e.yuk,L.z,"+"+V,"#F7DF93",!0),!1}return!0}),M.hal==="git"){var b=M.sx-Oe;(b<.6||b<9&&Math.abs(mi)<.6)&&ox()}else if(M.hal==="bitti"&&(M.bek-=n)<=0)if(M.di+1<M.D.length)gx();else{ES();return}if(M.bar+=((M.hal==="bitti"||He&&M.askK?1:0)-M.bar)*(1-Math.exp(-n*(He?9:4))),$.bariyerAc(M.bar),M.dev&&!M.dev.dus){var I=M.dev;I.don?I.aci+=n*.32:I.tip==="gemi"?I.aci=Math.sin(Ce*.9)*.045:I.asili&&(I.aci=Math.sin(Ce*.8)*.06)}Et.iz>0&&(Et.iz-=n);var A=or()||Et.iz>0;zb(A?0:n),Yb(n),Vb(n),M.T.slice().forEach(function(L){Hb(L,A?n*.5:n)});var x=M.hal==="bitti"?Math.min(1,Math.max(0,M.bek/1.5)):1;M.gd=M.hal==="vur"?Math.min(1,(M.gd||0)+n*1.1):M.hal==="git"?0:x,M.duvar.forEach(function(L){L.yan?(L.x=L.x0+Math.sin(Ce*L.hiz+L.faz)*L.g,L.m.position.x=L.x,L.m.position.y=-(1-M.gd)*9):L.plaka&&(L.y=L.by+Math.sin(Ce*L.hiz+L.faz)*L.g,L.y0=L.y-L.h/2,L.y1=L.y+L.h/2,L.m.userData.p.position.y=Math.max(L.h/2,L.y),L.m.position.y=-(1-M.gd)*11)}),M.donen&&(M.donen.g.userData.d.rotation.z=Ce*M.donen.h,M.donen.g.position.y=-(1-M.gd)*11),t.kule.rotation.y=-ds-go,t.namlu.rotation.z=ar,t.kok.position.set(hn,Wl,-Oe),t.kok.rotation.set(Vl,go,0),t.guncelle(Pg,Ou,Ce),$.durus($.kamera,-Oe,0,hn*(Ln<Dn?.45:.75)),Xu()&&($.icKam(ar),DS()),m0=or()||Et.iz>0?1:He&&(He.hal==="var"||He.hal==="in"&&He.t>.5)?2:0,t.kok.visible=Ws!==2,Ws===2&&(He||M.askC)&&$.askerKoy(He?M.askC=He.cam:M.askC),Ws===1&&Et.or&&(or()&&f0.lerp(sn.L.bd.p,1-Math.exp(-n*2)),$.dronTakip(f0,Et.or)),Xu()!==!!F0&&Sr(),or()&&xi&&(xi=!1,dx());var S=or(),F=ps();if(!i&&!F&&!(Et.iz>0)&&(Pi.ates||xi)&&ku<=0&&(cS(),xi=!1),Y.sl.mk&&Pi.ates&&!i&&!F&&(kg-=n)<0){kg=.15;var z=ac(),X=t.mkUcu(ec);z.x+=(en()-.5)*.06,z.y+=(en()-.5)*.06,ki.push({t:"mk",g:$.mermiAl("mk"),x:X.x,y:X.y,z:X.z,vx:z.x*$i,vy:z.y*$i,vz:z.z*$i,r:.1,h:qi(Y.nm)*(br(4)?.18:.09),om:3}),Te("mk")}$.projektor(Y.gv>=3?Y.pr.pj:0,-ds-go);var D=S?tf(sn.L.bd.p.x,sn.L.bd.p.z):null;$.dusecek(S?{x:D?D.x:sn.L.bd.p.x,y:$.yuk(D?D.z:sn.L.bd.p.z)+.16,z:D?D.z:sn.L.bd.p.z,yer:1,on:D}:Y.pr.pj&&Y.gv>=3&&M.hal==="vur"&&!i&&!He?fS():null),nS(n),Jb(n),MS(n),$.adim(n,M.dev?M.dev.aci:0,M.rz)}function ES(){var n=M.atis?M.isabet/M.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(M.b,40));xs(e);var i=R0()?Math.round(M.para*.4):0,r=M.gr&&M.gr.zor?Math.round(M.para*.3):0;xs(i+r),Y.yl[M.b]=Math.max(Y.yl[M.b]||0,t),M.b>=Y.bol&&(Y.bol=M.b+1),Y.gv>=3&&Y.pr.n++,Y.pr.fn++;var s=yo.indexOf(Y.pr.fn),a=Gs().tp;Ii.g[a]=(Ii.g[a]||0)+1,b0();var o=Y.gv>=3&&Os[Y.pr.n];o&&(!ya(o)||Yg(o))&&(o=""),Tn=Math.min(Y.bol,M.b+1),Fi(),Te("bitis"),kn.ac=!1,ft("sBas").textContent=M.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+M.b+" tamam!",ft("sYil").innerHTML="";for(var l=0;l<3;l++){var c=jt.tuval(128,128),h=c.getContext("2d");h.translate(64,66),TS(h,54,l<t),ft("sYil").appendChild(c)}ft("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+M.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+M.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(i?"<tr><td>Do\u011Fru donan\u0131m \xF6d\xFCl\xFC</td><td>+"+i+"</td></tr>":"")+(r?"<tr><td>Zorlu yol \xF6d\xFCl\xFC</td><td>+"+r+"</td></tr>":"")+(M.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(M.ilk?" ve kupa":"")+"</td><td>+"+M.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+M.para+"</td></tr>";var d=xx();ft("sNot").textContent=o?(o[0]==="t"?"Yeni tank hediye: ":"Yeni par\xE7a a\xE7\u0131ld\u0131: ")+y0(o)+(o[0]==="t"?"! Garajdan al.":"!"):d?"Garajda alabilece\u011Fin yeni par\xE7a var: "+d+"!":"R\xFCtben: "+$g().ad;var f=Y.gv>=6?Os.filter(function(u){return u[0]==="t"&&!ya(u)})[0]:"";s>=0?ft("sNot").textContent=s?"F\xFCze kamyonun geli\u015Fti! "+Zg[s]:"Hediye: F\xDCZE KAMYONU! Oyunda KAMYON d\xFC\u011Fmesine bas.":f&&(ft("sNot").textContent+=" Gizli tanka "+(Os.indexOf(f)-Y.pr.n)+" b\xF6l\xFCm kald\u0131."),ft("sGaraj").className=d||o&&o[0]==="t"?"al":"",ft("sDevam").textContent=oi.bossMu(M.b+1)?"Boss b\xF6l\xFCm\xFC!":Qu(M.b+1)?"G\xF6zc\xFC g\xF6revi!":"B\xF6l\xFCm "+(M.b+1),li("sonuc"),Wu()}function xx(){var n=Hs();if(Y.gv<6&&n>=jt.GOVDE[Y.gv+1].p)return jt.GOVDE[Y.gv+1].ad+" g\xF6vde";var t=Uu.filter(function(i){return!Y.sl[i.id]&&Y.gv>=i.gv&&n>=i.p})[0];if(t)return t.ad;if(Y.nm<Zl&&n>=qg(Y.nm))return"g\xFC\xE7l\xFC namlu";if(Y.hz<ql&&n>=Jg(Y.hz))return"h\u0131zl\u0131 doldurma";var e=Os.filter(function(i){return ya(i)&&!Yg(i)&&pb(i)&&n>=Kg(i)})[0];return e?y0(e):""}function TS(n,t,e){n.beginPath();for(var i=0;i<10;i++){var r=-Math.PI/2+i*Math.PI/5,s=i%2?t*.45:t;i?n.lineTo(Math.cos(r)*s,Math.sin(r)*s):n.moveTo(Math.cos(r)*s,Math.sin(r)*s)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function AS(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,Nn),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,Nn),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var r=0;r<10;r++){var s=-Math.PI/2+r*Math.PI/5,a=r%2?i*.25:i*.56;r?n.lineTo(Math.cos(s)*a,Math.sin(s)*a):n.moveTo(Math.cos(s)*a,Math.sin(s)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var a0="";function Wu(){if(M&&(a0=""),un==="menu"||!M){var n=Ys();!M&&a0!==_o(Tn)+"|"+Tn&&(a0=_o(Tn)+"|"+Tn,E0(_o(Tn),Tn,60)),Oe=0,hn=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(Ce*.4)*.12,n.namlu.rotation.z=.12+Math.sin(Ce*.5)*.04,n.guncelle(0,0,Ce),sn.evde(n,Ce),$.menuKam(0,Ce),window.__CIZME||$.ciz(0);return}M.T.concat(M.gidenler||[]).forEach(function(t){$.hedefCiz(t,Ce)}),$.nisanCiz(M.hal==="vur"&&!Ws&&!He?uS():null),$.izCiz(M.hal==="vur"&&!He?M.iz:null),window.__CIZME||$.ciz(-Oe),M.as&&(fn.goz&&!window.__CIZME&&Lu(),jb()),M.dg&&(window.__CIZME||Lu(),yS()),Ws!==m0&&(window.__CIZME||Lu(),Ws=m0,Xu()!==!!F0&&Sr())}var Ws=0,m0=0,Gl=0;function Lu(){var n=ft("gecis"),t=ft("sahne");n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),Gl=.7,n.style.opacity=1}function wS(n){if(Gl>0){Gl=Math.max(0,Gl-n);var t=Gl/.7;ft("gecis").style.opacity=t*t*(3-2*t)}}function g0(){var n=M.b!==1||M.di?"":M.hal==="git"?"bIleri":M.hal==="vur"&&!M.atis?"bAtes":"";n!==g0.h&&(g0.h=n,["bIleri","bAtes"].forEach(function(t){ft(t).classList.toggle("goster",t===n)}))}var Nu=1;function nc(n){var t=ft("gtank"),e=t.clientWidth,i=t.clientHeight,r=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*r)||n)&&(t.width=Math.round(e*r),t.height=Math.round(i*r));var s=Ys();s.fuzeDolu&&s.fuzeDolu(1),Nu+=(1-Nu)*.07,s.kule.rotation.y=Math.sin(Ce*.35)*.2,s.namlu.rotation.z=.1,s.guncelle(0,0,Ce),sn.evde(s,Ce),window.__CIZME||$.garajCiz(t,s,.85+Ce*.22,2.4+s.olcu.yuk*.7,0,Nu)}}function Zi(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=jt.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var r=document.createElement("b");if(r.textContent=n.ad,t.appendChild(r),n.kd){var s=document.createElement("div");s.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),s.appendChild(o)}t.appendChild(s)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):Hs()<n.p?(c.textContent=n.p-Hs()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p?n.p+" alt\u0131na al":"Hediye! Takal\u0131m",c.onclick=function(){Hs()<n.p||(Y.hc+=n.p,n.al(),Fi(),Hn(),Te("al"),Mo(),n.dene&&CS(n.dene,n.ad,n.y))}),t.appendChild(c),t}var Fs=[];function rf(n,t){$.resimVar(t)?$.resim(n,t):Fs.push([n,t])}function o0(n,t){return function(e){rf(e,Object.assign({gv:t,nm:Y.nm,boya:Y.sb},n))}}var gi={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=jt.celik(n,-18,18),jt.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=jt.dik(n,-40,40,jt.BOYA.orman.r.slice(0,3)),jt.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",jt.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",jt.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=jt.celik(n,-110,0),jt.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,Nn),n.fill()},dr:function(n){jt.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),jt.tankDron(n,-44,-8,2.2)},bd:function(n){jt.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,Nn),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=jt.celik(n,-17,17),jt.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)jt.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",jt.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=jt.celik(n,-17,17),jt.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=jt.BOYA[Y.sb].r[1],jt.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",jt.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",jt.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function Fg(n){var t=Os.indexOf(n)-Y.pr.n;return Zi({id:"kp_"+n,ad:n[0]==="t"?"Gizli tank":"Gizli par\xE7a",y:t+" b\xF6l\xFCm daha bitir, a\xE7\u0131ls\u0131n.",ciz:function(e){e.fillStyle="#39424A",jt.yuv(e,-52,-30,104,84,12),e.fill(),e.strokeStyle="#39424A",e.lineWidth=12,e.beginPath(),e.arc(0,-32,28,Math.PI,0),e.stroke(),e.fillStyle="#E2B23C",e.font="900 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("?",0,15)},kilit:t+" b\xF6l\xFCm sonra"})}function Bg(n){var t=n?Wr[n]:{ad:"Titan",y:"\u0130lk b\xFCy\xFCk tank\u0131n."},e=!n||Y.pr.ac[n],i=Y.pr.tp===n;return Zi({id:"t"+n,ad:t.ad,y:t.y,ciz:function(r){rf(r,{gv:6,nm:Y.nm,boya:Y.sb,tp:n,sl:{}})},p:0,var:i,bitti:e?i?"Se\xE7ili":"Se\xE7":"",tikla:e&&!i?function(){Y.pr.tp=n,Fi(),Hn(),Te("al"),Mo()}:null,dene:"t"+n,al:function(){Y.pr.ac[n]=1,Y.pr.tp=n}})}var RS={db:"K\xFCt\xFCkleri \xF6n\xFCne katt\u0131!",kp:"Karl\u0131 tepeye t\u0131rman\u0131yor!",zh:"Toplar z\u0131rhtan sekiyor!",pj:"Hedefleri tek tek buluyor!",mt:"H\u0131zlan\u0131yor!",rd:"Saklanan robotlar\u0131 buldu!"},yx=0;function CS(n,t){var e=n[0]==="t";yx=ft("garaj").scrollTop,Ys(),ft("dnA").textContent=t,ft("dnY").textContent=e?Wr[+n[1]].y:RS[n.slice(0,2)],li("deneme"),$.deneme.basla(e?n:n.slice(0,2),+n[e?1:2],Te)}function vx(){un==="deneme"&&($.deneme.bitir(),Ql="",li("garaj"),ft("garaj").scrollTop=yx)}ft("dnG").onclick=vx;function Mo(){ft("gPara").textContent=Hs();var n=ft("gliste");n.innerHTML="",Fs=[];function t(h){var d=document.createElement("h3");d.textContent=h,n.appendChild(d);var f=document.createElement("div");return f.className="gr",n.appendChild(f),f}var e=t("F\xFCze kamyonu");if(!Ju())e.appendChild(Zi({id:"fk",ad:"Gizli kamyon",y:yo[0]-Y.pr.fn+" b\xF6l\xFCm daha bitir, hediye a\xE7\u0131ls\u0131n.",ciz:gi.nm,kilit:yo[0]-Y.pr.fn+" b\xF6l\xFCm sonra"}));else{var i=$l(),r=yo[i+1];e.appendChild(Zi({id:"fk",ad:"F\xFCze kamyonu",kd:[i+1,4],y:Zg[i]+(r?" "+(r-Y.pr.fn)+" b\xF6l\xFCm sonra geli\u015Fir.":""),ciz:o0({fk:1,fr:Y.pr.fr,fs:i,aci:.95},Y.gv),p:0,var:Ui(),bitti:Ui()?"Se\xE7ili, tanka d\xF6n":"Se\xE7",tikla:function(){Y.pr.fa=Ui()?0:1,Fi(),Hn(),Te("al"),Mo(),nc(1)}}));var s=document.createElement("div");s.className="kr fkr",s.innerHTML="<b>Kamyonun rengi</b><span>Hepsi bedava, istedi\u011Fin zaman de\u011Fi\u015Ftir.</span><div></div>",$.fkRenk.forEach(function(h,d){var f=document.createElement("button");f.style.background="#"+("00000"+h[1].toString(16)).slice(-6),f.setAttribute("aria-label",h[0]),f.dataset.id="fr"+d,Y.pr.fr===d&&(f.className="sc"),f.onclick=function(){var u=ft("garaj").scrollTop;Y.pr.fr=d,Y.pr.fa=1,Fi(),Hn(),Te("al"),Mo(),nc(1),ft("garaj").scrollTop=u},s.lastChild.appendChild(f)}),e.appendChild(s)}e=t("Tank\u0131n\u0131 b\xFCy\xFCt");var a=Y.gv<6?Y.gv+1:6,o=Uu.filter(function(h){return h.gv===a})[0];if(e.appendChild(Zi({id:"gv",ad:Y.gv<6?jt.GOVDE[a].ad+" g\xF6vde":"Titan g\xF6vde",kd:[Y.gv,6],y:Y.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(o?o.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:o0({},a),p:jt.GOVDE[a].p,bitti:Y.gv>=6?"En b\xFCy\xFCk!":"",al:function(){Nu=jt.GOVDE[Y.gv].s/jt.GOVDE[Y.gv+1].s,Y.gv++}})),e.appendChild(Zi({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[Y.nm,Zl],y:Y.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:gi.nm,p:qg(Y.nm),bitti:Y.nm>=Zl?"En g\xFC\xE7l\xFC!":"",al:function(){Y.nm++}})),e.appendChild(Zi({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[Y.hz,ql],y:"Tank daha s\u0131k ate\u015F eder.",ciz:gi.hz,p:Jg(Y.hz),bitti:Y.hz>=ql?"En h\u0131zl\u0131!":"",al:function(){Y.hz++}})),Y.gv>=3){e=t("Usta par\xE7alar\u0131");var l=Os.filter(function(h){return!ya(h)&&(h[0]!=="t"||Y.gv>=6)})[0];if(["db","kp","zh","pj","mt","rd"].forEach(function(h){var d=Jl[h],f=Y.pr[h],u=h+Math.min(3,f+1),p={};if(!f&&!ya(u)){u===l&&e.appendChild(Fg(u));return}Object.keys(Jl).forEach(function(y){p[y]=y===h?Math.min(3,f+1):0}),e.appendChild(Zi({id:h,ad:f>=3?"Efsane "+d.ad.toLocaleLowerCase("tr"):y0(u),kd:[f,3],y:f>=3?d.y[2]:d.y[f],ciz:function(y){rf(y,{gv:Math.max(3,Y.gv),nm:Y.nm,boya:Y.sb,tp:Gs().tp,pr:p,aci:h==="mt"?3.75:h==="rd"||h==="pj"?.5:.85,yakin:h})},p:Kg(u),var:f,bitti:f>=3?"Son a\u015Fama!":"",kilit:ya(u)?"":Os.indexOf(u)-Y.pr.n+" b\xF6l\xFCm sonra",dene:h+Math.min(3,f+1),al:function(){Y.pr[h]++}}))}),Y.gv>=6){e=t("Tanklar"),e.appendChild(Bg(0));for(var c=1;c<Wr.length;c++)if(Y.pr.ac[c]||ya("t"+c))e.appendChild(Bg(c));else{e.appendChild(Fg("t"+c));break}}}e=t("Yeni silahlar"),Uu.forEach(function(h){e.appendChild(Zi({id:h.id,ad:h.ad,y:h.y,ciz:gi[h.id],p:h.p,var:Y.sl[h.id],bitti:Y.sl[h.id]?"Tak\u0131l\u0131":"",kilit:Y.gv<h.gv?"\xD6nce "+jt.GOVDE[h.gv].ad+" g\xF6vde":"",al:function(){Y.sl[h.id]=1}}))}),e.appendChild(Zi({id:"lz",ad:"Dron lazeri",kd:[Y.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][Y.dn.lz],ciz:gi.lz,p:yb[Y.dn.lz],var:Y.dn.lz,bitti:Y.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:Y.sl.dr?"":"\xD6nce dron",al:function(){Y.dn.lz++}})),e.appendChild(Zi({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas, dronu kendin u\xE7ur, bombay\u0131 sen b\u0131rak.",ciz:gi.bd,p:1500,var:Y.dn.bd,bitti:Y.dn.bd?"Tak\u0131l\u0131":"",kilit:Y.sl.dr?"":"\xD6nce dron",al:function(){Y.dn.bd=1}})),e=t("Boss kupalar\u0131"),oi.SIRA.forEach(function(h,d){var f=Y.bs[h]||0;e.appendChild(Zi({id:"k_"+h,ad:oi.B[h].ad,y:f?f+" kez y\u0131kt\u0131n.":d*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(u){u.scale(.36,.36),u.translate(-190,-200),f||(u.globalAlpha=.28),oi.ciz(u,h)},var:f,bitti:f?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(jt.BOYA).forEach(function(h){var d=jt.BOYA[h];e.appendChild(Zi({id:"b_"+h,ad:h==="orman"&&Gs().tp?"Kendi boyas\u0131":d.ad,ciz:o0({boya:h,tp:Gs().tp},Y.gv),p:d.p,var:Y.sb===h,bitti:Y.by[h]?Y.sb===h?"Se\xE7ili":"Se\xE7":"",tikla:Y.by[h]&&Y.sb!==h?function(){Y.sb=h,Fi(),Mo()}:null,al:function(){Y.by[h]=1,Y.sb=h}}))})}var To=null,IS=0,x0=null,F0=0;function Xu(){return fn.goz&&!Ws&&!He}function Sr(){var n=F0=Xu()&&un==="oyun";ft("gozB").style.display=un==="oyun"?"flex":"none",ft("gozB").lastChild.textContent=fn.goz?"D\u0131\u015Far\u0131":"\u0130\xE7eri",ft("kokC").style.display=ft("gosC").style.display=n?"block":"none",ft("mesaj").classList.toggle("ic",!!n),n&&(PS(),x0=null),$.icAc(n?1:0,n&&To.s,_0())}function PS(){var n=Ln<Dn,t,e,i,r,s=ft("tus").querySelectorAll(".el"),a=s[0].getBoundingClientRect(),o=s[1].getBoundingClientRect();if(n)t=98,e=Ln-10,i=Math.max(148,ft("molaB").offsetTop+62),r=108;else if(t=a.right+14,e=o.left-14,r=Math.max(96,Math.min(180,Dn*.25)),i=Dn-r-8,e-t>r*4.1){var l=(t+e)/2,c=r*2.05;l=Math.max(t+c,Math.min(e-c,Ln/2)),t=l-c,e=l+c}var h=e-t,d=Math.min(r*.4,h*.13),f=Math.min((r-20)*1.6,h-d*4-44),u=f/1.6;To={x:t,y:i,w:h,h:r,r:d,s:{x:t+h/2-f/2,y:i+r/2-u/2,w:f,h:u}},kS(n)}function kS(n){var t=ft("kokC"),e=Math.min(2,devicePixelRatio||1),i=t.getContext("2d"),r=To,s;t.width=Ln*e,t.height=Dn*e,i.scale(e,e);var a=Math.max(12,Math.min(Ln,Dn)*.035),o=i.createLinearGradient(0,0,0,Dn);for(o.addColorStop(0,"#2C3338"),o.addColorStop(1,"#1F2529"),i.fillStyle=o,i.beginPath(),i.rect(0,0,Ln,Dn),i.roundRect?i.roundRect(a,a,Ln-2*a,Dn-2*a-(n?0:r.h*.5),34):i.rect(a,a,Ln-2*a,Dn-2*a-(n?0:r.h*.5)),i.fill("evenodd"),i.strokeStyle="#4A545B",i.lineWidth=3,jt.yuv(i,a,a,Ln-2*a,Dn-2*a-(n?0:r.h*.5),34),i.stroke(),i.fillStyle="#59636A",s=0;s<9;s++){var l=Ln*(s+.5)/9;[a*.5,Dn-a*.5].forEach(function(d){i.beginPath(),i.arc(l,d,3.4,0,Nn),i.fill()})}i.fillStyle="#2A3136",jt.yuv(i,r.x,r.y,r.w,r.h,18),i.fill(),i.strokeStyle="#56616A",i.lineWidth=3,i.stroke(),[[r.x+10,r.y+10],[r.x+r.w-10,r.y+10],[r.x+10,r.y+r.h-10],[r.x+r.w-10,r.y+r.h-10]].forEach(function(d){i.fillStyle="#6A757D",i.beginPath(),i.arc(d[0],d[1],3,0,Nn),i.fill()});var c=r.s;i.clearRect(c.x,c.y,c.w,c.h),i.strokeStyle="#12161A",i.lineWidth=6,i.strokeRect(c.x-2,c.y-2,c.w+4,c.h+4),i.fillStyle="rgba(18,22,26,.75)",i.fillRect(c.x+1,c.y+1,62,19),i.fillStyle="#E4F4F5",i.font="800 12px Arial",i.textBaseline="middle",i.textAlign="center",i.fillText(sn.L.sl?"DRON":"\xDCSTTEN",c.x+32,c.y+11),[[0,"HIZ"],[1,"NAMLU"]].forEach(function(d){var f=_x(d[0]),u=r.r;for(i.fillStyle="#12161A",i.beginPath(),i.arc(f[0],f[1],u,0,Nn),i.fill(),i.strokeStyle="#7A858D",i.lineWidth=3,i.stroke(),s=0;s<=8;s++){var p=Math.PI*(.8+1.4*s/8);i.strokeStyle=s>6&&!d[0]?"#C7622B":"#D5DADE",i.lineWidth=s%2?1.5:3,i.beginPath(),i.moveTo(f[0]+Math.cos(p)*u*.72,f[1]+Math.sin(p)*u*.72),i.lineTo(f[0]+Math.cos(p)*u*.88,f[1]+Math.sin(p)*u*.88),i.stroke()}i.fillStyle="#D5DADE",i.font="800 "+Math.max(10,u*.25)+"px Arial",i.fillText(d[1],f[0],f[1]+u*.66)});var h=ft("gosC");h.width=r.w*e,h.height=r.h*e,h.style.left=r.x+"px",h.style.top=r.y+"px",h.style.width=r.w+"px",h.style.height=r.h+"px"}function _x(n){var t=To,e=(t.s.x-t.x)/2;return n?[t.x+t.w-e,t.y+t.h*.5]:[t.x+e,t.y+t.h*.5]}function DS(){if(To){var n=sn.L.sl,t=!x0;if(n){var e=Et.he&&M.hal==="vur"?Et.he:null;Kn.set(e?e.x:hn*.5,e?e.y:1,e?e.z:-M.sx-va*.6),$.dronKam(n.p,Kn,t)}else ec.set(hn,17,-Oe+7),Kn.set(hn,0,-Oe-6),$.dronKam(ec,Kn,t);if(x0=1,!(IS++%3)){var i=ft("gosC"),r=Math.min(2,devicePixelRatio||1),s=i.getContext("2d"),a=To;s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,a.w,a.h),[Math.abs(mi)/(nx*1.5),(ar+.2)/1.66].forEach(function(o,l){var c=_x(l),h=Math.PI*(.8+1.4*Math.max(0,Math.min(1,o))),d=c[0]-a.x,f=c[1]-a.y;s.strokeStyle="#E2B23C",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(d-Math.cos(h)*a.r*.14,f-Math.sin(h)*a.r*.14),s.lineTo(d+Math.cos(h)*a.r*.66,f+Math.sin(h)*a.r*.66),s.stroke(),s.fillStyle="#7A858D",s.beginPath(),s.arc(d,f,a.r*.12,0,Nn),s.fill()})}}}ft("gozB").onclick=function(){Hn(),fn.goz=fn.goz?0:1,rc(),Te("tik"),fn.goz||$.durus($.kamera,-Oe,0,hn*(Ln<Dn?.45:.75)),Sr()};var Og="ABCDEFGHJKLMNPRSTUVYZ";function LS(){for(var n=function(){return Og[Math.floor(en()*Og.length)]},t=n()+n();/AM|SK|SG|GT|PK|OC|MK|PC|AG/.test(t);)t=n()+n();return("0"+(1+Math.floor(en()*81))).slice(-2)+" "+t+" "+(100+Math.floor(en()*900))}function Xl(){var n=ft("alL");n.innerHTML="",Fs=[];var t=[0].concat(Y.gv>=6?Object.keys(Y.pr.ac).map(Number):[]),e=Y.pr;t.forEach(function(r){var s=document.createElement("div");s.className="alk"+(Gs().tp===r?" sc":""),s.dataset.t=r;var a=jt.tuval(300,156),o=a.getContext("2d");o.translate(150,78),rf(o,{gv:Y.gv,nm:Y.nm,boya:Y.sb,tp:r,sl:Y.sl,pr:Gs().pr}),s.appendChild(a);var l=document.createElement("b");l.textContent=_b(r),s.appendChild(l);var c=document.createElement("small");c.textContent=(Ii.ad[r]?(r?Wr[r].ad:jt.GOVDE[Y.gv].ad+" g\xF6vde")+" \xB7 ":"")+(Ii.g[r]||0)+" b\xF6l\xFCm kazand\u0131",s.appendChild(c);var h=document.createElement("i");h.textContent=Ii.pl[r]||"Plakas\u0131z",Ii.pl[r]||(h.className="yok");var d=document.createElement("div");if(d.appendChild(h),s.appendChild(d),[["Ad ver",function(){xo=-1,ma=ma===r?-1:r,Xl(),ma===r&&ft("alG").focus()}],[Ii.pl[r]?"Plaka de\u011Fi\u015Ftir":"Plaka tak",function(){ma=-1,xo=xo===r?-1:r,Xl()}]].forEach(function(y,g){var m=document.createElement("button");m.textContent=y[0],m.dataset.is=g,m.onclick=function(){Hn(),y[1]()},s.appendChild(m)}),ma===r){var f=document.createElement("input");f.id="alG",f.maxLength=14,f.value=Ii.ad[r]||"",f.placeholder="Tank\u0131n ad\u0131",f.autocomplete="off";var u=document.createElement("button");u.className="al",u.textContent="Kaydet",u.id="alT";var p=function(){var y=f.value.replace(/\s+/g," ").trim().slice(0,14);y?Ii.ad[r]=y:delete Ii.ad[r],ma=-1,b0(),Te("al"),Xl()};u.onclick=p,f.onkeydown=function(y){y.key==="Enter"&&p()},s.appendChild(f),s.appendChild(u)}xo===r&&zS(s,r,h),n.appendChild(s)});var i=Wr.length-t.length;ft("alN").textContent=(i>0?"Alb\xFCmde "+i+" bo\u015F yer daha var. ":"Alb\xFCm tamam! ")+"Ad ve plaka yaln\u0131z bu cihazda durur."}var xo=-1;function NS(n){return n.toLocaleUpperCase("tr").replace(/[ÇĞİÖŞÜ]/g,function(t){return{\u00C7:"C",\u011E:"G",\u0130:"I",\u00D6:"O",\u015E:"S",\u00DC:"U"}[t]}).replace(/[^A-Z]|[QWX]/g,"").slice(0,3)}function zS(n,t,e){var i=(Ii.pl[t]||"").split(" "),r=document.createElement("div"),s=[];r.className="plk",[["\u015Eehir",i[0]||"",2,"34"],["Harf",i[1]||"",3,"TNK"],["Say\u0131",i[2]||"",4,"123"]].forEach(function(d,f){var u=document.createElement("label");u.textContent=d[0];var p=document.createElement("input");p.value=d[1],p.maxLength=d[2],p.placeholder=d[3],p.autocomplete="off",p.dataset.p=f,f!==1?p.inputMode="numeric":p.setAttribute("autocapitalize","characters"),p.oninput=function(){var y=f===1?NS(p.value):p.value.replace(/\D/g,"").slice(0,d[2]);y!==p.value&&(p.value=y),h(),y.length===d[2]&&s[f+1]&&s[f+1].focus()},p.onkeydown=function(y){y.key==="Enter"&&!l.disabled&&l.onclick()},u.appendChild(p),r.appendChild(u),s.push(p)});var a=document.createElement("p"),o=document.createElement("button"),l=document.createElement("button");o.textContent="\u015Eans\u0131ma",o.id="plS",l.textContent="Tak",l.id="plT",l.className="al";function c(){var d=+s[0].value;return{s:d,ok:d>=1&&d<=81&&s[1].value.length>0&&s[2].value.length>1,m:("0"+d).slice(-2)+" "+s[1].value+" "+s[2].value}}function h(){var d=c();l.disabled=!d.ok,e.className=d.ok?"":"yok",e.textContent=d.ok?d.m:(s[0].value||"__")+" "+(s[1].value||"__")+" "+(s[2].value||"___"),a.textContent=s[0].value&&(d.s<1||d.s>81)?"\u015Eehir numaras\u0131 01 ile 81 aras\u0131nda olur.":"\u015Eehir numaras\u0131, 1-3 harf, 2-4 rakam yaz."}o.onclick=function(){LS().split(" ").forEach(function(d,f){s[f].value=d}),Te("tik"),h()},l.onclick=function(){var d=c();d.ok&&(Ii.pl[t]=d.m,xo=-1,b0(),Hn(),Te("al"),Xl())},r.appendChild(a),r.appendChild(o),r.appendChild(l),n.appendChild(r),h()}var ma=-1;ft("albume").onclick=function(){Hn(),ma=xo=-1,li("album"),Xl()};ft("alB").onclick=function(){li("menu")};var cn=null,Iu=1e3,Pu=500;function Bs(n,t){var e=n?1:-1,i=90+t*820,r=250+e*Math.sin(t*Math.PI)*150+Math.sin(t*9+n*2)*18*Math.sin(t*Math.PI);return[i,r]}function US(n){M&&(nf(),M=null);var t=u0(n);cn={b:n,Y:t,t:0,sec:-1,kit:"",g:FS(n,t),ses:{}},ft("hrA").textContent="G\xF6zc\xFC g\xF6revi \xB7 B\xF6l\xFCm "+n,li("harita"),Yl()}function FS(n,t){var e=jt.tuval(Iu,Pu),i=e.getContext("2d"),r=jt.rng(n*97+3),s,a;for(i.fillStyle="#7C8A58",i.fillRect(0,0,Iu,Pu),s=0;s<90;s++)i.fillStyle=s%2?"rgba(92,107,64,.35)":"rgba(150,160,110,.28)",i.beginPath(),i.ellipse(r()*Iu,r()*Pu,30+r()*70,14+r()*30,r()*3,0,Nn),i.fill();for(t.forEach(function(o,l){for(i.save(),i.fillStyle=o.ar==="dere"?"#8B9A62":Xs[o.ar].renk,i.beginPath(),s=0;s<=40;s++){var c=.1+.8*s/40,h=Bs(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.sin(s*1.7)*5;s?i.lineTo(h[0],h[1]-d):i.moveTo(h[0],h[1]-d)}for(s=40;s>=0;s--)c=.1+.8*s/40,h=Bs(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.cos(s*1.3)*5,i.lineTo(h[0],h[1]+d);for(i.closePath(),i.fill(),i.clip(),s=0;s<26;s++){c=.14+.72*r(),h=Bs(l,c);var f=h[0]+(r()-.5)*30,u=h[1]+(r()<.5?-1:1)*(30+r()*32);o.ar==="kar"?(i.fillStyle="#9FB3BE",jt.cok(i,[f-17,u+13,f,u-17,f+17,u+13]),i.fill(),i.fillStyle="#fff",jt.cok(i,[f-7,u-5,f,u-17,f+7,u-5]),i.fill()):o.ar==="col"?(i.strokeStyle="#B27F47",i.lineWidth=4,i.beginPath(),i.arc(f,u+10,17,Math.PI*1.15,Math.PI*1.85),i.stroke()):(i.fillStyle="#4F6B43",i.beginPath(),i.arc(f,u,9,0,Nn),i.fill(),i.fillStyle="#5F7F50",i.beginPath(),i.arc(f-2,u-3,6,0,Nn),i.fill())}o.ar==="dere"&&o.D.forEach(function(p,y){var g=Bs(l,(y+.55)/(o.D.length+.4));i.strokeStyle="#5B8797",i.lineWidth=17,i.beginPath(),i.moveTo(g[0]-14,g[1]-90),i.quadraticCurveTo(g[0]+16,g[1],g[0]-8,g[1]+90),i.stroke(),i.strokeStyle="#8FB4C0",i.lineWidth=3,i.stroke()}),i.restore()}),t.forEach(function(o,l){i.lineCap="round",[["#5d4f36",17],["#CDBB8C",11]].forEach(function(c){for(i.strokeStyle=c[0],i.lineWidth=c[1],i.beginPath(),s=0;s<=50;s++){var h=Bs(l,s/50);s?i.lineTo(h[0],h[1]):i.moveTo(h[0],h[1])}i.stroke()})}),i.strokeStyle="rgba(30,40,30,.13)",i.lineWidth=2,s=1;s<10;s++)i.beginPath(),i.moveTo(s*100,0),i.lineTo(s*100,Pu),i.stroke();for(s=1;s<5;s++)i.beginPath(),i.moveTo(0,s*100),i.lineTo(Iu,s*100),i.stroke();return e}function BS(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#B23A30",n.beginPath(),n.arc(0,0,27,0,Nn),n.fill(),n.strokeStyle="#fff",n.lineWidth=4,n.stroke(),n.fillStyle="#E9EEF0",jt.yuv(n,-14,-12,28,22,5),n.fill(),n.fillStyle="#22282C",n.fillRect(-10,-6,20,8),n.fillStyle="#E2B23C",n.beginPath(),n.arc(-5,-2,3,0,Nn),n.arc(5,-2,3,0,Nn),n.fill(),n.strokeStyle="#E9EEF0",n.lineWidth=3,n.beginPath(),n.moveTo(0,-12),n.lineTo(0,-20),n.stroke(),n.restore()}function OS(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),[["#fff",17],["#2F6A9E",13],["#fff",8],["#2F6A9E",4]].forEach(function(r){n.fillStyle=r[0],n.beginPath(),n.arc(0,0,r[1],0,Nn),n.fill()}),n.restore()}var Hg=2.7;function HS(n){if(cn){cn.t+=n;var t=ft("hrC"),e=t.getContext("2d");e.setTransform(1,0,0,1,0,0),e.drawImage(cn.g,0,0),cn.Y.forEach(function(i,r){var s=(cn.t-.4-r*(Hg+.4))/Hg;if(cn.sec===r){e.strokeStyle="#E2B23C",e.lineWidth=7,e.setLineDash([22,16]),e.lineDashOffset=-cn.t*26,e.beginPath();for(var a=0;a<=50;a++){var o=Bs(r,a/50);a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])}e.stroke(),e.setLineDash([])}if(i.D.forEach(function(c,h){var d=(h+1)/(i.D.length+.4),f=Math.max(0,Math.min(1,(s-d)*7));if(cn.gec&&(f=1),!!f){var u=Bs(r,d);c==="robot"?(BS(e,u[0],u[1],f),cn.ses[r+"_"+h]||(cn.ses[r+"_"+h]=1,cn.gec||Te("tik"))):OS(e,u[0],u[1],f)}}),s>-.1&&s<1.1&&!cn.gec){var l=Bs(r,Math.max(0,Math.min(1,s)));e.fillStyle="rgba(255,255,255,.2)",e.beginPath(),e.arc(l[0],l[1],66,0,Nn),e.fill(),jt.tankDron(e,l[0],l[1]-46+Math.sin(Ce*3)*3,1.15)}}),e.fillStyle="#37442A",jt.yuv(e,52,226,62,48,10),e.fill(),e.fillStyle="#8FA06A",jt.yuv(e,60,233,46,34,8),e.fill(),e.fillStyle="#2b2f33",e.fillRect(84,246,52,8),e.fillStyle="#5F7142",e.beginPath(),e.arc(83,250,12,0,Nn),e.fill(),e.fillStyle="#3b3124",e.fillRect(912,200,6,66),e.fillStyle="#C7622B",jt.cok(e,[918,200,966,216,918,232]),e.fill()}}function Yl(){var n=ft("hrL");n.innerHTML="";var t=cn.sec>=0?cn.Y[cn.sec]:null;ft("hrS").textContent=t?Xs[t.ar].ipucu:"Dron \xF6nden u\xE7tu. Hangi yoldan gidelim?";function e(s,a,o,l,c){var h=document.createElement("button");if(h.className="hk"+(l?" sc":""),o){var d=jt.tuval(300,156),f=d.getContext("2d");f.translate(150,78),o(f),h.appendChild(d)}var u=document.createElement("b");return u.textContent=s,h.appendChild(u),a&&(u=document.createElement("small"),u.textContent=a,h.appendChild(u)),h.onclick=function(){Hn(),c()},n.appendChild(h),h}t?Object.keys(Lg).forEach(function(s){e(Lg[s],"",gi["k_"+s],cn.kit===s,function(){cn.kit=s,Te("tik"),Yl()}).dataset.kit=s}):cn.Y.forEach(function(s,a){var o=Rb(s.D);e(Xs[s.ar].ad,(a?"Alttaki yol":"\xDCstteki yol")+" \xB7 "+o+" robot dura\u011F\u0131"+(s.zor?" \xB7 daha \xE7ok alt\u0131n":""),null,0,function(){cn.sec=a,cn.gec=1,cn.kit="",Te("tam"),Yl()}).dataset.yol=a}),ft("hrB").style.display=t?"":"none",ft("hrB").disabled=!cn.kit,ft("hrG").textContent=t?"Yolu de\u011Fi\u015Ftir":"Geri";var i=ft("hrT");i.innerHTML="";var r=Y.gv>=6?Object.keys(Y.pr.ac):[];i.style.display=t&&r.length?"":"none",t&&r.length&&[0].concat(r.map(Number)).forEach(function(s){var a=document.createElement("button");a.textContent=s?Wr[s].ad:"Titan",a.className=Y.pr.tp===s?"sc":"",a.onclick=function(){Y.pr.tp=s,Fi(),Te("tik"),Yl()},i.appendChild(a)})}ft("hrG").onclick=function(){cn.sec>=0?(cn.sec=-1,Yl()):(cn=null,li("menu"))};ft("hrB").onclick=function(){if(!(!cn||!cn.kit)){Hn();var n=cn.Y[cn.sec],t={ar:n.ar,zor:n.zor,D:n.D.slice(),kit:cn.kit},e=cn.b;cn=null,Vu(e,t)}};gi.k_zincir=function(n){for(var t=0;t<6;t++)n.strokeStyle=t%2?"#C7622B":"#7d868d",n.lineWidth=9,n.beginPath(),n.ellipse(-88+t*35,Math.sin(t*1.1)*12,24,14,t%2?.5:-.35,0,Nn),n.stroke()};gi.k_filtre=function(n){n.fillStyle="#C79A35",jt.yuv(n,-42,-46,84,104,12),n.fill(),n.fillStyle="#3B4147";for(var t=0;t<5;t++)n.fillRect(-42,-32+t*19,84,8);n.fillStyle="#70787F",jt.yuv(n,-52,-62,104,20,8),n.fill()};gi.asker=function(n){n.fillStyle="#C7622B",jt.yuv(n,-34,-16,18,34,7),n.fill(),n.fillStyle="#7E9458",jt.yuv(n,-20,-18,36,40,10),n.fill(),jt.yuv(n,-18,18,14,40,5),n.fill(),jt.yuv(n,2,18,14,40,5),n.fill(),n.fillStyle="#E3B08A",n.beginPath(),n.arc(0,-34,15,0,Nn),n.fill(),n.fillStyle="#7E9458",n.beginPath(),n.arc(0,-38,20,Math.PI,Nn),n.fill(),n.fillRect(-22,-40,48,6),n.fillStyle="#D5DADE",jt.yuv(n,-2,-8,58,12,4),n.fill(),n.fillStyle="#C7622B",n.fillRect(48,-9,12,14)};gi.fz=function(n){n.rotate(-.5),n.fillStyle="#D5DADE",jt.yuv(n,-58,-17,100,34,8),n.fill(),n.fillStyle="#E2B23C",jt.cok(n,[40,-17,84,0,40,17]),n.fill(),n.fillStyle="#E2B23C",jt.cok(n,[-58,-14,-20,-17,-52,-42,-74,-42]),n.fill(),jt.cok(n,[-58,14,-20,17,-52,42,-74,42]),n.fill(),n.fillStyle="#3B4147",n.fillRect(-72,-11,14,22)};gi.k_snorkel=function(n){n.strokeStyle="#B8612E",n.lineWidth=24,n.lineCap="butt",n.beginPath(),n.moveTo(28,68),n.lineTo(28,-20),n.arc(0,-20,28,0,Math.PI,!0),n.lineTo(-28,-2),n.stroke(),n.fillStyle="#3B4147",n.fillRect(13,6,30,9),n.fillRect(13,38,30,9),n.strokeStyle="#5B8797",n.lineWidth=7,n.beginPath();for(var t=-120;t<=120;t+=6)t>-120?n.lineTo(t,60+Math.sin(t*.12)*6):n.moveTo(t,60);n.stroke()};function li(n){var t=un;un=n,["menu","garaj","sonuc","ayarlar","deneme","harita","album"].forEach(function(i){ft(i).classList.toggle("acik",i===n)});var e=n==="oyun";Yu(),ft("hud").style.display=e?"flex":"none",ft("tus").style.display=e?"flex":"none",e||(Er(),ef.forEach(function(i){i.om=0,i.e.style.opacity=0}),xi=!1,ft("mesaj").style.opacity=0),tx.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&($.geriDon(),M&&$.tank&&n!=="deneme"&&Wu()),n==="menu"&&(B0(),kn.ac=!1),n==="garaj"&&(Mo(),ft("garaj").scrollTop=0,nc(1),kn.ac=!1),n==="ayarlar"&&sf(),e?(Mx(),ic()):ft("kmB").style.display="none",of(),Sr()}function Mx(){var n=Ui(),t=function(e,i){ft(e).style.display=i?"inline-block":"none"};t("bRk",Y.sl.rk&&!n),t("bHv",Y.sl.hv&&!n),t("bFz",n),t("bBm",Y.dn.bd),t("bIn",1),ft("kmB").style.display=Ju()?"flex":"none",ft("kmB").lastChild.textContent=n?"Tank":"Kamyon",ft("kmB").classList.toggle("t",n)}function B0(){Tn=Math.max(1,Math.min(Y.bol,Tn));var n=$g();ft("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-Y.th)+" tahta sonra "+n.sonra[1]:""),ft("mPara").textContent=Hs();var t=Y.yl[Tn]||0;ft("mBol").innerHTML=(oi.bossMu(Tn)?"Boss "+Tn:Qu(Tn)?"G\xF6zc\xFC "+Tn:"B\xF6l\xFCm "+Tn)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",ft("bg").disabled=Tn<=1,ft("bi").disabled=Tn>=Y.bol,ft("garaja").className=xx()?"al":""}function ic(){if(M){ft("hPara").textContent=Hs(),ft("hBol").textContent="B\xF6l\xFCm "+M.b;var n=M.D.map(function(i,r){return'<i class="'+(r===M.D.length-1?i==="boss"?"son boss ":"son ":"")+(r<M.di||r===M.di&&M.hal==="bitti"?"ok":r===M.di?"su":"")+'"></i>'}).join(" ");ft("durak")._h!==n&&(ft("durak")._h=n,ft("durak").innerHTML=n),ft("bRk").lastChild.style.height=So/9*100+"%",ft("bHv").lastChild.style.height=Eo/12*100+"%",ft("bFz").lastChild.style.height=Vs/p0*100+"%",ft("bIn").classList.toggle("pas",!He&&(M.hal!=="vur"||M.tamir>0||or())),ft("bBm").lastChild.style.height=(or()?1-Et.ps/18:(Et.bmT||0)/(Et.bmM||11))*100+"%";var t=M.tip==="robot"&&M.ras>0&&M.hal==="vur"||M.kal<vo(),e=t?M.kal+"/"+vo()+(M.tamir>0?"t":""):"";ic.k!==e&&(ic.k=e,ft("kalkan").style.display=t?"flex":"none",ft("kalkan").innerHTML=M.tamir>0?"\u{1F527} Tamir":Array.from({length:vo()},function(i,r){return r+1}).map(function(i){return'<i class="'+(i<=M.kal?"d":"")+'"></i>'}).join("")),Yu()}}function Yu(){var n=M&&M.boss,t=!!(n&&M.hal==="vur"&&un==="oyun"&&!n.dus);if(Yu.a!==t&&(Yu.a=t,ft("boss").style.display=t?"block":"none",ft("mesaj").classList.toggle("alt",t),t&&(ft("boss").firstChild.textContent=n.ad)),t){var e=M.T.reduce(function(i,r){return i+Math.max(0,r.hp)},0);ft("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var bx=0;function an(n,t){ft("mesaj").firstChild.textContent=n,ft("mesaj").style.opacity=1,bx=t?t/1e3:1e9}function sf(){ft("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][fn.ses],ft("aMuz").textContent="M\xFCzik: "+(fn.muzik?"A\xE7\u0131k":"Kapal\u0131"),ft("aKum").textContent="Kumanda: "+(fn.kum==="joy"?"Joystick":"Tu\u015Flar"),ft("kNot").textContent="",ft("kod").value=""}ft("basla").onclick=function(){Hn(),U0(Tn)};ft("garaja").onclick=function(){Hn(),lc="menu",li("garaj")};ft("ayara").onclick=function(){li("ayarlar")};ft("bg").onclick=function(){Tn--,B0()};ft("bi").onclick=function(){Tn++,B0()};var lc="menu";ft("gGeri").onclick=function(){lc==="mola"?Ku():(nf(),M=null,li("menu"))};ft("gOyna").onclick=function(){Hn(),lc==="mola"?Ku():U0(Tn)};ft("sDevam").onclick=function(){Hn(),U0(Tn)};ft("sGaraj").onclick=function(){lc="menu",li("garaj")};ft("sMenu").onclick=function(){nf(),M=null,li("menu")};function Ku(){var n=Ql;Ys(),li("oyun"),n!==Ql&&M.hal==="vur"&&Cx(),Sr(),tn&&(kn.ac=!0),M.gorev&&an(M.gorev.tur==="renk"?"Yaln\u0131z "+C0[M.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return un==="oyun"},dur:function(){Fi(),kn.ac=!1,li("mola")},devam:function(){Hn(),Ku()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return fn.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){Hn(),Rx(),Ku()}},{ad:"Garaja git",yap:function(){Hn(),lc="mola",li("garaj")}}]};ft("aSes").onclick=function(){fn.ses=(fn.ses+1)%3,rc(),Hn(),S0(),sf(),Te("tam")};ft("aMuz").onclick=function(){fn.muzik=!fn.muzik,rc(),S0(),sf()};ft("aKum").onclick=function(){Rx(),sf()};ft("aGeri").onclick=function(){li("menu")};ft("kGoster").onclick=function(){ft("kod").value="TK1-"+btoa(JSON.stringify(Y)),ft("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";ft("kNot").textContent=n;try{navigator.clipboard.writeText(ft("kod").value).then(function(){ft("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};ft("kYukle").onclick=function(){try{var n=ft("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;Y=gs(Y,t),Fi(),Tn=Y.bol,ft("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{ft("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",gS],["bHv",vS],["bFz",xS],["kmB",px],["bBm",iS],["bIn",ux]].forEach(function(n){ft(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),Hn(),n[1]()})});(function(){var n=ft("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),gi.rk(n),n=ft("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),gi.hv(n),n=ft("bFz").querySelector("canvas").getContext("2d"),n.translate(50,40),n.scale(.56,.56),gi.fz(n),n=ft("bIn").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),gi.asker(n),n=ft("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),gi.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){AS(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Us={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},ms={};function bo(){Object.keys(Us).forEach(function(n){Pi[Us[n]]=af[Us[n]]?1:0}),Object.keys(ms).forEach(function(n){ms[n]&&(Pi[Us[ms[n]]]=1)}),Object.keys(Us).forEach(function(n){ft(n).classList.toggle("bas",!!Pi[Us[n]])})}function Er(){ms={},af={},Tx(),Je.p=null,Je.x=Je.y=0,bo()}var af={},Ao=ft("joyB"),Gr={x:0,y:0};function Zu(){return Ao.offsetWidth/2||60}function Sx(){if(Ji.p===null){var n=Zu(),t=ft("tus").querySelector(".silah").getBoundingClientRect();Gr.x=n+26,Gr.y=(t.height>20?t.top:Dn-24)-n-18,Ex(0,0)}}function Ex(n,t){Ao.style.transform="translate("+Gr.x.toFixed(1)+"px,"+Gr.y.toFixed(1)+"px)",Ao.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function Tx(){Ji.p=null,Ji.x=Ji.y=0,Ao.classList.remove("on"),Sx()}function Gg(n){var t=Zu(),e=n.clientX-Gr.x,i=n.clientY-Gr.y,r=Math.hypot(e,i);r>t&&(Gr.x+=e*(1-t/r),Gr.y+=i*(1-t/r),e*=t/r,i*=t/r);var s=e/t,a=-i/t,o=Math.abs(s),l=Math.abs(a),c=function(h){return h=Math.abs(h)<.2?0:(Math.abs(h)-.2)/.6*Math.sign(h),T0(h)};o<l*.42?s=0:l<o*.42&&(a=0),Ji.x=c(s),Ji.y=c(a),Ex(e,i)}function Ax(n){Je.p=n.pointerId,Je.ex=n.clientX,Je.ey=n.clientY,Je.et=n.timeStamp}function wx(n){var t=n.clientX-Je.ex,e=n.clientY-Je.ey,i=Math.max(4,n.timeStamp-Je.et),r=Math.hypot(t,e)/i*1e3,s=(.0015+.0031*Math.max(0,Math.min(1,(r-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(Ln,Dn)));Je.x+=t*s,Je.y-=e*s,Je.ex=n.clientX,Je.ey=n.clientY,Je.et=n.timeStamp,fn.ogr<400&&(fn.ogr+=Math.abs(t)+Math.abs(e))>=400&&(rc(),of())}(function(){var n=ft("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),Hn();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<Ln*.5){if(Ji.p!==null)return;Ji.p=t.pointerId,Gr.x=Math.max(Zu()*.6,t.clientX),Gr.y=Math.min(Dn-Zu()*.6,t.clientY),Ao.classList.add("on"),Gg(t)}else Je.p===null&&Ax(t)}),n.addEventListener("pointermove",function(t){t.pointerId===Ji.p?Gg(t):t.pointerId===Je.p&&wx(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===Ji.p?Tx():e.pointerId===Je.p&&(Je.p=null)})})})();function of(){var n=fn.kum==="joy",t=un==="oyun";ft("tus").classList.toggle("joy",n),ft("alan").style.display=Ao.style.display=n&&t?"block":"none",ft("nisI").style.display=n&&t&&fn.ogr<400?"block":"none",n&&t&&(Sx(),ft("nisI").style.setProperty("--n",ft("bAtes").offsetHeight+34+"px"))}function Rx(){fn.kum=fn.kum==="joy"?"tus":"joy",rc(),Er(),of(),Sr()}Object.keys(Us).forEach(function(n){var t=ft(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),Hn();try{t.setPointerCapture(e.pointerId)}catch{}ms[e.pointerId]=n,n==="bAtes"&&(xi=!0,fn.kum==="joy"&&Je.p===null&&Ax(e)),bo()}),t.addEventListener("pointermove",function(e){if(e.pointerId in ms){if(fn.kum==="joy"){e.pointerId===Je.p&&wx(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),r=i&&i.closest?i.closest("button"):null;r=r&&Us[r.id]?r.id:null,r!==ms[e.pointerId]&&(ms[e.pointerId]=r,bo())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete ms[i.pointerId],i.pointerId===Je.p&&(Je.p=null),bo()})})});var qu={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){un!=="oyun"||!qu[n.key]||(n.preventDefault(),!n.repeat&&(Hn(),af[qu[n.key]]=1,n.key===" "&&(xi=!0),bo()))});addEventListener("keyup",function(n){qu[n.key]&&(delete af[qu[n.key]],bo())});addEventListener("blur",Er);document.addEventListener("touchmove",function(n){un==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(Fi(),tn&&tn.suspend()):tn&&un!=="mola"&&tn.resume()});addEventListener("pagehide",Fi);function Cx(){var n=M.hal;mx(),$.temizle(),M.at=[],M.iz=null,M.duvar=[],M.donen=null,M.sn.forEach(function(t){t.m=$.sandikKoy(t.x,t.z,t.s)}),(M.kt||[]).forEach(function(t){t.m=$.kutukKoy(t.x,t.z,t.r,t.l)}),n==="vur"&&ox()}addEventListener("resize",function(){ex(),Er(),of(),Sr(),M&&M.hal==="vur"&&Cx()});window.CIKIS_GIZLE=function(){return un==="oyun"||un==="garaj"||un==="deneme"||un==="harita"||un==="album"};var Vg=0;function Ix(n){if(requestAnimationFrame(Ix),!window.__DUR){var t=Math.min(.05,(n-Vg)/1e3||0);Vg=n,O0(t)}}function O0(n){if(un==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&un==="oyun";e++)SS(n/t);ic(),un==="oyun"&&g0(),wS(n),(bx-=n)<0&&(ft("mesaj").style.opacity=0),lS(n),Wu(),$.olc(n),Eb()}else if(un==="garaj"){if(Ce+=n,Fs.length){var i=Fs.shift();$.resim(i[0],i[1])}nc()}else un==="harita"?(Ce+=n,HS(n)):un==="album"?Fs.length&&(i=Fs.shift(),$.resim(i[0],i[1]),Fs.length||$.geriDon()):un==="deneme"?$.deneme.adim(n)?vx():window.__CIZME||$.deneme.ciz():un==="menu"&&(Ce+=n,Wu())}window.TANK={inBin:ux,asker:function(){return He},topIster:D0,askerHedef:function(){return He&&He.he},degis:px,fk:Ui,fzT:function(){return Vs},pk:function(){return Ws},pilot:function(){return or()?{x:sn.L.bd.p.x,z:sn.L.bd.p.z,on:!!tf(sn.L.bd.p.x,sn.L.bd.p.z)}:null},tik:O0,durum:function(){return{ekran:un,oy:M,K:Y,VW:Ln,VH:Dn,yol:Oe,yan:hn,z:Ce,hiz:mi,egim:Vl,yon:ds,kalk:ar,tus:Pi,joy:Ji,kum:fn.kum,rz:M?M.rz*ju:0}},yer:function(n){return $.ekran(n.x,n.y,n.z)},istenen:Bi,duvarda:oc,TOP:$i,YC:$u,yonu:function(){var n=ac();return{x:Kn.x,y:Kn.y,z:Kn.z,dx:n.x,dy:n.y,dz:n.z}},basla:Vu,gorevMi:Qu,yollar:u0,gorev:function(n,t,e){var i=u0(n)[t];Vu(n,{ar:i.ar,zor:i.zor,D:i.D,kit:e})},alan:_r,birles:gs,para:Hs,S:$,yukle:function(n){Y=gs(Kl(),n),Ys()}};Tn=Y.bol;ex();li("menu");Ys();E0(_o(Tn),Tn,60);$.hazirla(function(){O0(0),ft("hazir").remove(),requestAnimationFrame(Ix)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
