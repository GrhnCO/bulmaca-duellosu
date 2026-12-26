(()=>{var l0=0,Hf=1,c0=2;var Ks=1,h0=2,Ya=3,Ss=0,Kn=1,oi=2,Zs=0,Ka=1,Gf=2,Vf=3,Wf=4,u0=5;var qs=100,f0=101,d0=102,p0=103,m0=104,g0=200,x0=201,y0=202,v0=203,Xf=204,Yf=205,_0=206,M0=207,S0=208,b0=209,E0=210,T0=211,A0=212,w0=213,R0=214,Nc=0,Uc=1,zc=2,Pa=3,Fc=4,Oc=5,Bc=6,Hc=7,gh=0,C0=1,I0=2,Ir=0,Kf=1,Zf=2,qf=3,hl=4,Jf=5,$f=6,jf=7;var Qf=300,Js=301,Za=302,xh=303,yh=304,ka=1e3,br=1001,Gc=1002,ti=1003,P0=1004;var ul=1005;var xi=1006,vh=1007;var jr=1008;var wi=1009,td=1010,ed=1011,qa=1012,_h=1013,tr=1014,Xi=1015,er=1016,Mh=1017,Sh=1018,$s=1020,nd=35902,id=35899,rd=1021,sd=1022,nr=1023,Zr=1026,Qr=1027,bh=1028,Eh=1029,bs=1030,Th=1031;var Ah=1033,fl=33776,dl=33777,pl=33778,ml=33779,wh=35840,Rh=35841,Ch=35842,Ih=35843,Ph=36196,kh=37492,Lh=37496,Dh=37488,Nh=37489,gl=37490,Uh=37491,zh=37808,Fh=37809,Oh=37810,Bh=37811,Hh=37812,Gh=37813,Vh=37814,Wh=37815,Xh=37816,Yh=37817,Kh=37818,Zh=37819,qh=37820,Jh=37821,$h=36492,jh=36494,Qh=36495,tu=36283,eu=36284,xl=36285,nu=36286;var Do=2300,Vc=2301,Lc=2302,wf=2303,Rf=2400,Cf=2401,If=2402;var k0=3200;var yl=0,L0=1,ts="",ai="srgb",No="srgb-linear",Uo="linear",cn="srgb";var Dc=7680;var D0=519,N0=512,U0=513,z0=514,ad=515,F0=516,O0=517,od=518,ld=519,cd=35044;var hd="300 es",Gi=2e3,La=2001;function _x(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Mx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function B0(){let n=zo("canvas");return n.style.display="block",n}var Ep={},Da=null;function Fo(...n){let t="THREE."+n.shift();Da?Da("log",t,...n):console.log(t,...n)}function H0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ee(...n){n=H0(n);let t="THREE."+n.shift();if(Da)Da("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function be(...n){n=H0(n);let t="THREE."+n.shift();if(Da)Da("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Po(...n){let t=n.join(" ");t in Ep||(Ep[t]=!0,Ee(...n))}function G0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var V0={[Nc]:Nc,[zc]:Bc,[Fc]:Fc,[Pa]:Oc,[Uc]:Uc,[Bc]:zc,[Hc]:Hc,[Oc]:Pa},Er=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tf=Math.PI/180,Wc=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]+"-"+hi[t&255]+hi[t>>8&255]+"-"+hi[t>>16&15|64]+hi[t>>24&255]+"-"+hi[e&63|128]+hi[e>>8&255]+"-"+hi[e>>16&255]+hi[e>>24&255]+hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function Sx(n,t){return(n%t+t)%t}function ef(n,t,e){return(1-e)*n+e*t}function W0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function iu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function X0(n,t){if(t.constructor===Float32Array)return n;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Y0(n,t){if(t.constructor===Float32Array)return n;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var gd=class gd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gd.prototype.isVector2=!0;var Tt=gd,Vi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],f=s[a+0],u=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==f||c!==u||h!==p){let g=l*f+c*u+h*p+d*y;g<0&&(f=-f,u=-u,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,o=Math.sin(o*_)/A,l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],f=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),f=l(i/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xd=class xd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),h=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nf.copy(this).projectOnVector(t),this.sub(nf)}reflect(t){return this.sub(nf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xd.prototype.isVector3=!0;var q=xd,nf=new q,Tp=new Vi,yd=class yd{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],y=r[0],g=r[3],m=r[6],_=r[1],A=r[4],b=r[7],P=r[2],M=r[5],x=r[8];return s[0]=a*y+o*_+l*P,s[3]=a*g+o*A+l*M,s[6]=a*m+o*b+l*x,s[1]=c*y+h*_+d*P,s[4]=c*g+h*A+d*M,s[7]=c*m+h*b+d*x,s[2]=f*y+u*_+p*P,s[5]=f*g+u*A+p*M,s[8]=f*m+u*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*s,u=c*s-a*l,p=e*d+i*f+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(r*c-h*i)*y,t[2]=(o*i-r*a)*y,t[3]=f*y,t[4]=(h*e-r*l)*y,t[5]=(r*s-o*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Po("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(t,e)),this}rotate(t){return Po("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-t)),this}translate(t,e){return Po("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yd.prototype.isMatrix3=!0;var Ce=yd,rf=new Ce,Ap=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bx(){let n={enabled:!0,workingColorSpace:No,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===cn&&(r.r=Kr(r.r),r.g=Kr(r.g),r.b=Kr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===cn&&(r.r=Ia(r.r),r.g=Ia(r.g),r.b=Ia(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ts?Uo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[No]:{primaries:t,whitePoint:i,transfer:Uo,toXYZ:Ap,fromXYZ:wp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:cn,toXYZ:Ap,fromXYZ:wp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var qe=bx();function Kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fa,Xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fa===void 0&&(fa=zo("canvas")),fa.width=t.width,fa.height=t.height;let r=fa.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=fa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Kr(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Kr(e[i]/255)*255):e[i]=Kr(e[i]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ex=0,Na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(sf(r[a].image)):s.push(sf(r[a]))}else s=sf(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function sf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var Tx=0,af=new q,yi=class n extends Er{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=br,r=br,s=xi,a=jr,o=nr,l=wi,c=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Es(),this.name="",this.source=new Na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ka:t.x=t.x-Math.floor(t.x);break;case br:t.x=t.x<0?0:1;break;case Gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ka:t.y=t.y-Math.floor(t.y);break;case br:t.y=t.y<0?0:1;break;case Gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=Qf;yi.DEFAULT_ANISOTROPY=1;var vd=class vd{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(u+1)/2,P=(m+1)/2,M=(h+f)/4,x=(d+y)/4,T=(p+g)/4;return A>b&&A>P?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=M/i,s=x/i):b>P?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=T/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=x/s,r=T/s),this.set(i,r,s,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this.w=Xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this.w=Xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vd.prototype.isVector4=!0;var An=vd,Yc=class extends Er{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new An(0,0,t,e),this.scissorTest=!1,this.viewport=new An(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new yi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Na(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oo=class extends yi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends yi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var mh=class mh{constructor(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g)}set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/da.setFromMatrixColumn(t,0).length(),s=1/da.setFromMatrixColumn(t,1).length(),a=1/da.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f+y*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ax,t,wx)}lookAt(t,e,i){let r=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),ls.crossVectors(i,Pi),ls.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),ls.crossVectors(i,Pi)),ls.normalize(),sc.crossVectors(Pi,ls),r[0]=ls.x,r[4]=sc.x,r[8]=Pi.x,r[1]=ls.y,r[5]=sc.y,r[9]=Pi.y,r[2]=ls.z,r[6]=sc.z,r[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],y=i[6],g=i[10],m=i[14],_=i[3],A=i[7],b=i[11],P=i[15],M=r[0],x=r[4],T=r[8],O=r[12],D=r[1],G=r[5],R=r[9],F=r[13],L=r[2],V=r[6],X=r[10],N=r[14],Z=r[3],tt=r[7],lt=r[11],ht=r[15];return s[0]=a*M+o*D+l*L+c*Z,s[4]=a*x+o*G+l*V+c*tt,s[8]=a*T+o*R+l*X+c*lt,s[12]=a*O+o*F+l*N+c*ht,s[1]=h*M+d*D+f*L+u*Z,s[5]=h*x+d*G+f*V+u*tt,s[9]=h*T+d*R+f*X+u*lt,s[13]=h*O+d*F+f*N+u*ht,s[2]=p*M+y*D+g*L+m*Z,s[6]=p*x+y*G+g*V+m*tt,s[10]=p*T+y*R+g*X+m*lt,s[14]=p*O+y*F+g*N+m*ht,s[3]=_*M+A*D+b*L+P*Z,s[7]=_*x+A*G+b*V+P*tt,s[11]=_*T+A*R+b*X+P*lt,s[15]=_*O+A*F+b*N+P*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=l*u-c*f,A=o*u-c*d,b=o*f-l*d,P=a*u-c*h,M=a*f-l*h,x=a*d-o*h;return e*(y*_-g*A+m*b)-i*(p*_-g*P+m*M)+r*(p*A-y*P+m*x)-s*(p*b-y*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*o-i*a,A=e*l-r*a,b=e*c-s*a,P=i*l-r*o,M=i*c-s*o,x=r*c-s*l,T=h*y-d*p,O=h*g-f*p,D=h*m-u*p,G=d*g-f*y,R=d*m-u*y,F=f*m-u*g,L=_*F-A*R+b*G+P*D-M*O+x*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return t[0]=(o*F-l*R+c*G)*V,t[1]=(r*R-i*F-s*G)*V,t[2]=(y*x-g*M+m*P)*V,t[3]=(f*M-d*x-u*P)*V,t[4]=(l*D-a*F-c*O)*V,t[5]=(e*F-r*D+s*O)*V,t[6]=(g*b-p*x-m*A)*V,t[7]=(h*x-f*b+u*A)*V,t[8]=(a*R-o*D+c*T)*V,t[9]=(i*D-e*R-s*T)*V,t[10]=(p*M-y*b+m*_)*V,t[11]=(d*b-h*M-u*_)*V,t[12]=(o*O-a*G-l*T)*V,t[13]=(e*G-i*O+r*T)*V,t[14]=(y*A-p*P-g*_)*V,t[15]=(h*P-d*A+f*_)*V,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,f=s*c,u=s*h,p=s*d,y=a*h,g=a*d,m=o*d,_=l*c,A=l*h,b=l*d,P=i.x,M=i.y,x=i.z;return r[0]=(1-(y+m))*P,r[1]=(u+b)*P,r[2]=(p-A)*P,r[3]=0,r[4]=(u-b)*M,r[5]=(1-(f+m))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(p+A)*x,r[9]=(g-_)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=da.set(r[0],r[1],r[2]).length(),o=da.set(r[4],r[5],r[6]).length(),l=da.set(r[8],r[9],r[10]).length();s<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,d=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=Gi,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),u=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===Gi)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===La)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=Gi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),u=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===Gi)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===La)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};mh.prototype.isMatrix4=!0;var nn=mh,da=new q,qi=new nn,Ax=new q(0,0,0),wx=new q(1,1,1),ls=new q,sc=new q,Pi=new q,Rp=new nn,Cp=new Vi,Tr=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rx=0,Ip=new q,pa=new Vi,Br=new nn,ac=new q,Mo=new q,Cx=new q,Ix=new Vi,Pp=new q(1,0,0),kp=new q(0,1,0),Lp=new q(0,0,1),Dp={type:"added"},Px={type:"removed"},ma={type:"childadded",child:null},of={type:"childremoved",child:null},En=class n extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new Tr,i=new Vi,r=new q(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nn},normalMatrix:{value:new Ce}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.multiply(pa),this}rotateOnWorldAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.premultiply(pa),this}rotateX(t){return this.rotateOnAxis(Pp,t)}rotateY(t){return this.rotateOnAxis(kp,t)}rotateZ(t){return this.rotateOnAxis(Lp,t)}translateOnAxis(t,e){return Ip.copy(t).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pp,t)}translateY(t){return this.translateOnAxis(kp,t)}translateZ(t){return this.translateOnAxis(Lp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Br.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ac.copy(t):ac.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Br.lookAt(Mo,ac,this.up):Br.lookAt(ac,Mo,this.up),this.quaternion.setFromRotationMatrix(Br),r&&(Br.extractRotation(r.matrixWorld),pa.setFromRotationMatrix(Br),this.quaternion.premultiply(pa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dp),ma.child=t,this.dispatchEvent(ma),ma.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Px),of.child=t,this.dispatchEvent(of),of.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Br.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Br.multiply(t.parent.matrixWorld)),t.applyMatrix4(Br),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dp),ma.child=t,this.dispatchEvent(ma),ma.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,Cx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,Ix,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new q(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},K0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},oc={h:0,s:0,l:0};function lf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ie=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=qe.workingColorSpace){return this.r=t,this.g=e,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=qe.workingColorSpace){if(t=Sx(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=lf(a,s,t+1/3),this.g=lf(a,s,t),this.b=lf(a,s,t-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(t,e=ai){function i(s){s!==void 0&&parseFloat(s)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=K0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}copyLinearToSRGB(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return qe.workingToColorSpace(ui.copy(this),t),Math.round(Xe(ui.r*255,0,255))*65536+Math.round(Xe(ui.g*255,0,255))*256+Math.round(Xe(ui.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(ui.copy(this),e);let i=ui.r,r=ui.g,s=ui.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=ai){qe.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,r=ui.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(oc);let i=ef(cs.h,oc.h,e),r=ef(cs.s,oc.s,e),s=ef(cs.l,oc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new ie;ie.NAMES=K0;var ds=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=new q,Hr=new q,cf=new q,Gr=new q,ga=new q,xa=new q,Np=new q,hf=new q,uf=new q,ff=new q,df=new An,pf=new An,mf=new An,Xr=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Ji.subVectors(t,e),r.cross(Ji);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Ji.subVectors(r,e),Hr.subVectors(i,e),cf.subVectors(t,e);let a=Ji.dot(Ji),o=Ji.dot(Hr),l=Ji.dot(cf),c=Hr.dot(Hr),h=Hr.dot(cf),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-u-p,p,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Gr)===null?!1:Gr.x>=0&&Gr.y>=0&&Gr.x+Gr.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,Gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gr.x),l.addScaledVector(a,Gr.y),l.addScaledVector(o,Gr.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return df.setScalar(0),pf.setScalar(0),mf.setScalar(0),df.fromBufferAttribute(t,e),pf.fromBufferAttribute(t,i),mf.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(df,s.x),a.addScaledVector(pf,s.y),a.addScaledVector(mf,s.z),a}static isFrontFacing(t,e,i,r){return Ji.subVectors(i,e),Hr.subVectors(t,e),Ji.cross(Hr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Hr.subVectors(this.a,this.b),Ji.cross(Hr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;ga.subVectors(r,i),xa.subVectors(s,i),hf.subVectors(t,i);let l=ga.dot(hf),c=xa.dot(hf);if(l<=0&&c<=0)return e.copy(i);uf.subVectors(t,r);let h=ga.dot(uf),d=xa.dot(uf);if(h>=0&&d<=h)return e.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ga,a);ff.subVectors(t,s);let u=ga.dot(ff),p=xa.dot(ff);if(p>=0&&u<=p)return e.copy(s);let y=u*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(xa,o);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return Np.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(Np,o);let m=1/(g+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(ga,a).addScaledVector(xa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(s,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lc.copy(i.boundingBox)),lc.applyMatrix4(t.matrixWorld),this.union(lc)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),cc.subVectors(this.max,So),ya.subVectors(t.a,So),va.subVectors(t.b,So),_a.subVectors(t.c,So),hs.subVectors(va,ya),us.subVectors(_a,va),Fs.subVectors(ya,_a);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Fs.z,Fs.y,hs.z,0,-hs.x,us.z,0,-us.x,Fs.z,0,-Fs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Fs.y,Fs.x,0];return!gf(e,ya,va,_a,cc)||(e=[1,0,0,0,1,0,0,0,1],!gf(e,ya,va,_a,cc))?!1:(hc.crossVectors(hs,us),e=[hc.x,hc.y,hc.z],gf(e,ya,va,_a,cc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vr=[new q,new q,new q,new q,new q,new q,new q,new q],$i=new q,lc=new Ai,ya=new q,va=new q,_a=new q,hs=new q,us=new q,Fs=new q,So=new q,cc=new q,hc=new q,Os=new q;function gf(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Os.fromArray(n,s);let o=r.x*Math.abs(Os.x)+r.y*Math.abs(Os.y)+r.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hn=new q,uc=new Tt,Lx=0,kn=class extends Er{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cd,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=t!==void 0?iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uc.fromBufferAttribute(this,e),uc.applyMatrix3(t),this.setXY(e,uc.x,uc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix3(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):X0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Y0(t,this.array)}};var Bo=class extends kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ho=class extends kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends kn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dx=new Ai,bo=new q,xf=new q,qr=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dx.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(bo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(xf)),this.expandByPoint(bo.copy(t.center).sub(xf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nx=0,Hi=new nn,yf=new En,Ma=new q,ki=new Ai,Eo=new Ai,Qn=new q,_n=class n extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_x(t)?Ho:Bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ce().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,e,i){return Hi.makeTranslation(t,e,i),this.applyMatrix4(Hi),this}scale(t,e,i){return Hi.makeScale(t,e,i),this.applyMatrix4(Hi),this}lookAt(t){return yf.lookAt(t),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];ki.setFromBufferAttribute(s),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(ki.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Eo.setFromBufferAttribute(o),this.morphTargetsRelative?(Qn.addVectors(ki.min,Eo.min),ki.expandByPoint(Qn),Qn.addVectors(ki.max,Eo.max),ki.expandByPoint(Qn)):(ki.expandByPoint(Eo.min),ki.expandByPoint(Eo.max))}ki.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)Qn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Qn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qn.fromBufferAttribute(o,c),l&&(Ma.fromBufferAttribute(t,c),Qn.add(Ma)),r=Math.max(r,i.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new q,l[O]=new q;let h=new q,d=new q,f=new q,u=new Tt,p=new Tt,y=new Tt,g=new q,m=new q;function _(O,D,G){c[O]=c[D]=c[G]=1,h.fromBufferAttribute(i,O),d.fromBufferAttribute(i,D),f.fromBufferAttribute(i,G),u.fromBufferAttribute(s,O),p.fromBufferAttribute(s,D),y.fromBufferAttribute(s,G),d.sub(h),f.sub(h),p.sub(u),y.sub(u);let R=1/(p.x*y.y-y.x*p.y);isFinite(R)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(R),o[O].add(g),o[D].add(g),o[G].add(g),l[O].add(m),l[D].add(m),l[G].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,D=A.length;O<D;++O){let G=A[O],R=G.start,F=G.count;for(let L=R,V=R+F;L<V;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new q,P=new q,M=new q,x=new q;function T(O){M.fromBufferAttribute(r,O),x.copy(M);let D=o[O];b.copy(D),b.sub(M.multiplyScalar(M.dot(D))).normalize(),P.crossVectors(x,D);let R=P.dot(l[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,R)}for(let O=0,D=i.count;O<D;++O)c[O]&&T(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let r=new q,s=new q,a=new q,o=new q,l=new q,c=new q,h=new q,d=new q;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new kn(f,h,d)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cd,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Up(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Up(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Up(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Es()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var gi=new q,Fa=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?iu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):X0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Y0(t,this.data.array)}},vf=new q,Ux=new q,zx=new Ce,ji=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=vf.subVectors(i,e).cross(Ux.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(vf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zx.getNormalMatrix(t),r=this.coplanarPoint(vf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fx=0,Qi=class extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Ka,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xf,this.blendDst=Yf,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dc,this.stencilZFail=Dc,this.stencilZPass=Dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ps=class extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sa,To=new q,ba=new q,Ea=new q,Ta=new Tt,Ao=new Tt,Z0=new nn,fc=new q,wo=new q,dc=new q,zp=new Tt,_f=new Tt,Fp=new Tt,Gs=class extends En{constructor(t=new ps){if(super(),this.isSprite=!0,this.type="Sprite",Sa===void 0){Sa=new _n;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Go(e,5);Sa.setIndex([0,1,2,0,2,3]),Sa.setAttribute("position",new Fa(i,3,0,!1)),Sa.setAttribute("uv",new Fa(i,2,3,!1))}this.geometry=Sa,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ba.setFromMatrixScale(this.matrixWorld),Z0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-Ea.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;pc(fc.set(-.5,-.5,0),Ea,a,ba,r,s),pc(wo.set(.5,-.5,0),Ea,a,ba,r,s),pc(dc.set(.5,.5,0),Ea,a,ba,r,s),zp.set(0,0),_f.set(1,0),Fp.set(1,1);let o=t.ray.intersectTriangle(fc,wo,dc,!1,To);if(o===null&&(pc(wo.set(-.5,.5,0),Ea,a,ba,r,s),_f.set(0,1),o=t.ray.intersectTriangle(fc,dc,wo,!1,To),o===null))return;let l=t.ray.origin.distanceTo(To);l<t.near||l>t.far||e.push({distance:l,point:To.clone(),uv:Xr.getInterpolation(To,fc,wo,dc,zp,_f,Fp,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function pc(n,t,e,i,r,s){Ta.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Ao.x=s*Ta.x-r*Ta.y,Ao.y=r*Ta.x+s*Ta.y):Ao.copy(Ta),n.copy(t),n.x+=Ao.x,n.y+=Ao.y,n.applyMatrix4(Z0)}var Wr=new q,Mf=new q,mc=new q,gc=new q,Oa=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wr.copy(this.origin).addScaledVector(this.direction,e),Wr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Mf.copy(t).add(e).multiplyScalar(.5),mc.copy(e).sub(t).normalize(),gc.copy(this.origin).sub(Mf);let s=t.distanceTo(e)*.5,a=-this.direction.dot(mc),o=gc.dot(this.direction),l=-gc.dot(mc),c=gc.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=s*h,d>=0)if(f>=-p)if(f<=p){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Mf).addScaledVector(mc,f),u}intersectSphere(t,e){if(t.radius<0)return null;Wr.subVectors(t.center,this.origin);let i=Wr.dot(this.direction),r=Wr.dot(Wr)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Wr)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,A=i.z-a.z,b=Math.abs(l),P=Math.abs(c),M=Math.abs(h),x,T,O,D,G,R,F,L,V,X,N,Z;if(b>=P&&b>=M?(O=l,R=d,V=p,Z=m,l>=0?(x=c,T=h,D=f,G=u,F=y,L=g,X=_,N=A):(x=h,T=c,D=u,G=f,F=g,L=y,X=A,N=_)):P>=M?(O=c,R=f,V=y,Z=_,c>=0?(x=h,T=l,D=u,G=d,F=g,L=p,X=A,N=m):(x=l,T=h,D=d,G=u,F=p,L=g,X=m,N=A)):(O=h,R=u,V=g,Z=A,h>=0?(x=l,T=c,D=d,G=f,F=p,L=y,X=m,N=_):(x=c,T=l,D=f,G=d,F=y,L=p,X=_,N=m)),O===0)return null;let tt=x/O,lt=T/O,ht=1/O,Xt=D-tt*R,$t=G-lt*R,ot=F-tt*V,mt=L-lt*V,St=X-tt*Z,Pt=N-lt*Z,vt=St*mt-Pt*ot,st=Xt*Pt-$t*St,ze=ot*$t-mt*Xt;if(r){if(vt<0||st<0||ze<0)return null}else if((vt<0||st<0||ze<0)&&(vt>0||st>0||ze>0))return null;let ue=vt+st+ze;if(ue===0)return null;let Se=ht*(vt*R+st*V+ze*Z);return(ue>0?Se<0:Se>0)?null:this.at(Se/ue,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Op=new nn,Bs=new Oa,xc=new qr,Bp=new q,yc=new q,vc=new q,_c=new q,Sf=new q,Mc=new q,Hp=new q,Sc=new q,ce=class extends En{constructor(t=new _n,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Mc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Sf.fromBufferAttribute(d,t),a?Mc.addScaledVector(Sf,h):Mc.addScaledVector(Sf.sub(e),h))}e.add(Mc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),Bs.copy(t.ray).recast(t.near),!(xc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(xc,Bp)===null||Bs.origin.distanceToSquared(Bp)>(t.far-t.near)**2))&&(Op.copy(s).invert(),Bs.copy(t.ray).applyMatrix4(Op),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let b=_,P=A;b<P;b+=3){let M=o.getX(b),x=o.getX(b+1),T=o.getX(b+2);r=bc(this,m,t,i,c,h,d,M,x,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);r=bc(this,a,t,i,c,h,d,_,A,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),A=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let b=_,P=A;b<P;b+=3){let M=b,x=b+1,T=b+2;r=bc(this,m,t,i,c,h,d,M,x,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let _=g,A=g+1,b=g+2;r=bc(this,a,t,i,c,h,d,_,A,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Ox(n,t,e,i,r,s,a,o){let l;if(t.side===Kn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===Ss,o),l===null)return null;Sc.copy(o),Sc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Sc);return c<e.near||c>e.far?null:{distance:c,point:Sc.clone(),object:n}}function bc(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,yc),n.getVertexPosition(l,vc),n.getVertexPosition(c,_c);let h=Ox(n,t,e,i,yc,vc,_c,Hp);if(h){let d=new q;Xr.getBarycoord(Hp,yc,vc,_c,d),r&&(h.uv=Xr.getInterpolatedAttribute(r,o,l,c,d,new Tt)),s&&(h.uv1=Xr.getInterpolatedAttribute(s,o,l,c,d,new Tt)),a&&(h.normal=Xr.getInterpolatedAttribute(a,o,l,c,d,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};Xr.getNormal(yc,vc,_c,f.normal),h.face=f,h.barycoord=d}return h}var Vo=class extends yi{constructor(t=null,e=1,i=1,r,s,a,o,l,c=ti,h=ti,d,f){super(null,a,o,l,c,h,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ba=class extends kn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Aa=new nn,Gp=new nn,Ec=[],Vp=new Ai,Bx=new nn,Ro=new ce,Co=new qr,Li=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Bx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Aa),Vp.copy(t.boundingBox).applyMatrix4(Aa),this.boundingBox.union(Vp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Aa),Co.copy(t.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),t.ray.intersectsSphere(Co)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Aa),Gp.multiplyMatrices(i,Aa),Ro.matrixWorld=Gp,Ro.raycast(t,Ec);for(let a=0,o=Ec.length;a<o;a++){let l=Ec[a];l.instanceId=s,l.object=this,e.push(l)}Ec.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vo(new Float32Array(r*this.count),r,this.count,bh,Xi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new qr,Hx=new Tt(.5,.5),Tc=new q,ms=class{constructor(t=new ji,e=new ji,i=new ji,r=new ji,s=new ji,a=new ji){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],y=s[9],g=s[10],m=s[11],_=s[12],A=s[13],b=s[14],P=s[15];if(r[0].setComponents(c-a,u-h,m-p,P-_).normalize(),r[1].setComponents(c+a,u+h,m+p,P+_).normalize(),r[2].setComponents(c+o,u+d,m+y,P+A).normalize(),r[3].setComponents(c-o,u-d,m-y,P-A).normalize(),i)r[4].setComponents(l,f,g,b).normalize(),r[5].setComponents(c-l,u-f,m-g,P-b).normalize();else if(r[4].setComponents(c-l,u-f,m-g,P-b).normalize(),e===Gi)r[5].setComponents(c+l,u+f,m+g,P+b).normalize();else if(e===La)r[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=Hx.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Tc.x=r.normal.x>0?t.max.x:t.min.x,Tc.y=r.normal.y>0?t.max.y:t.min.y,Tc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wp=new nn,Zc=class n{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Wp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ms),i[r].setFromProjectionMatrix(Wp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ms),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ha=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xp=new nn,Pf=new Oa,Ac=new qr,wc=new q,Wo=class extends En{constructor(t=new _n,e=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(r),Ac.radius+=s,t.ray.intersectsSphere(Ac)===!1)return;Xp.copy(r).invert(),Pf.copy(t.ray).applyMatrix4(Xp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,y=u;p<y;p++){let g=c.getX(p);wc.fromBufferAttribute(d,g),Yp(wc,g,l,r,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,y=u;p<y;p++)wc.fromBufferAttribute(d,p),Yp(wc,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Yp(n,t,e,i,r,s,a){let o=Pf.distanceSqToPoint(n);if(o<e){let l=new q;Pf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xo=class extends yi{constructor(t=[],e=Js,i,r,s,a,o,l,c,h){super(t,e,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vs=class extends yi{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jr=class extends yi{constructor(t,e,i=tr,r,s,a,o=ti,l=ti,c,h=Zr,d=1){if(h!==Zr&&h!==Qr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yo=class extends Jr{constructor(t,e=tr,i=Js,r,s,a=ti,o=ti,l,c=Zr){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ko=class extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class n extends _n{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function p(y,g,m,_,A,b,P,M,x,T,O){let D=b/x,G=P/T,R=b/2,F=P/2,L=M/2,V=x+1,X=T+1,N=0,Z=0,tt=new q;for(let lt=0;lt<X;lt++){let ht=lt*G-F;for(let Xt=0;Xt<V;Xt++){let $t=Xt*D-R;tt[y]=$t*_,tt[g]=ht*A,tt[m]=L,c.push(tt.x,tt.y,tt.z),tt[y]=0,tt[g]=0,tt[m]=M>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(Xt/x),d.push(1-lt/T),N+=1}}for(let lt=0;lt<T;lt++)for(let ht=0;ht<x;ht++){let Xt=f+ht+V*lt,$t=f+ht+V*(lt+1),ot=f+(ht+1)+V*(lt+1),mt=f+(ht+1)+V*lt;l.push(Xt,$t,mt),l.push($t,ot,mt),Z+=6}o.addGroup(u,Z,O),u+=Z,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wr=class n extends _n{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=i*2+s,y=r+1,g=new q,m=new q;for(let _=0;_<=p;_++){let A=0,b=0,P=0,M=0;if(_<=i){let O=_/i,D=O*Math.PI/2;b=-h-t*Math.cos(D),P=t*Math.sin(D),M=-t*Math.cos(D),A=O*d}else if(_<=i+s){let O=(_-i)/s;b=-h+O*e,P=t,M=0,A=d+O*f}else{let O=(_-i-s)/i,D=O*Math.PI/2;b=h+t*Math.sin(D),P=t*Math.cos(D),M=t*Math.sin(D),A=d+f+O*d}let x=Math.max(0,Math.min(1,A/u)),T=0;_===0?T=.5/r:_===p&&(T=-.5/r);for(let O=0;O<=r;O++){let D=O/r,G=D*Math.PI*2,R=Math.sin(G),F=Math.cos(G);m.x=-P*F,m.y=b,m.z=P*R,o.push(m.x,m.y,m.z),g.set(-P*F,M,P*R),g.normalize(),l.push(g.x,g.y,g.z),c.push(D+T,x)}if(_>0){let O=(_-1)*y;for(let D=0;D<r;D++){let G=O+D,R=O+D+1,F=_*y+D,L=_*y+D+1;a.push(G,R,F),a.push(R,L,F)}}}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gs=class n extends _n{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new q,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*r;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class n extends _n{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],f=[],u=[],p=0,y=[],g=i/2,m=0;_(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(u,2));function _(){let b=new q,P=new q,M=0,x=(e-t)/i;for(let T=0;T<=s;T++){let O=[],D=T/s,G=D*(e-t)+t;for(let R=0;R<=r;R++){let F=R/r,L=F*l+o,V=Math.sin(L),X=Math.cos(L);P.x=G*V,P.y=-D*i+g,P.z=G*X,d.push(P.x,P.y,P.z),b.set(V,x,X).normalize(),f.push(b.x,b.y,b.z),u.push(F,1-D),O.push(p++)}y.push(O)}for(let T=0;T<r;T++)for(let O=0;O<s;O++){let D=y[O][T],G=y[O+1][T],R=y[O+1][T+1],F=y[O][T+1];(t>0||O!==0)&&(h.push(D,G,F),M+=3),(e>0||O!==s-1)&&(h.push(G,R,F),M+=3)}c.addGroup(m,M,0),m+=M}function A(b){let P=p,M=new Tt,x=new q,T=0,O=b===!0?t:e,D=b===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,g*D,0),f.push(0,D,0),u.push(.5,.5),p++;let G=p;for(let R=0;R<=r;R++){let L=R/r*l+o,V=Math.cos(L),X=Math.sin(L);x.x=O*X,x.y=g*D,x.z=O*V,d.push(x.x,x.y,x.z),f.push(0,D,0),M.x=V*.5+.5,M.y=X*.5*D+.5,u.push(M.x,M.y),p++}for(let R=0;R<r;R++){let F=P+R,L=G+R;b===!0?h.push(L,L+1,F):h.push(L+1,L,F),T+=3}c.addGroup(m,T,b===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xn=class n extends Mn{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class n extends _n{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(s.slice(),3)),this.setAttribute("uv",new Le(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new q,b=new q,P=new q;for(let M=0;M<e.length;M+=3)u(e[M+0],A),u(e[M+1],b),u(e[M+2],P),l(A,b,P,_)}function l(_,A,b,P){let M=P+1,x=[];for(let T=0;T<=M;T++){x[T]=[];let O=_.clone().lerp(b,T/M),D=A.clone().lerp(b,T/M),G=M-T;for(let R=0;R<=G;R++)R===0&&T===M?x[T][R]=O:x[T][R]=O.clone().lerp(D,R/G)}for(let T=0;T<M;T++)for(let O=0;O<2*(M-T)-1;O++){let D=Math.floor(O/2);O%2===0?(f(x[T][D+1]),f(x[T+1][D]),f(x[T][D])):(f(x[T][D+1]),f(x[T+1][D+1]),f(x[T+1][D]))}}function c(_){let A=new q;for(let b=0;b<s.length;b+=3)A.x=s[b+0],A.y=s[b+1],A.z=s[b+2],A.normalize().multiplyScalar(_),s[b+0]=A.x,s[b+1]=A.y,s[b+2]=A.z}function h(){let _=new q;for(let A=0;A<s.length;A+=3){_.x=s[A+0],_.y=s[A+1],_.z=s[A+2];let b=g(_)/2/Math.PI+.5,P=m(_)/Math.PI+.5;a.push(b,1-P)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let A=a[_+0],b=a[_+2],P=a[_+4],M=Math.max(A,b,P),x=Math.min(A,b,P);M>.9&&x<.1&&(A<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function u(_,A){let b=_*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function p(){let _=new q,A=new q,b=new q,P=new q,M=new Tt,x=new Tt,T=new Tt;for(let O=0,D=0;O<s.length;O+=9,D+=6){_.set(s[O+0],s[O+1],s[O+2]),A.set(s[O+3],s[O+4],s[O+5]),b.set(s[O+6],s[O+7],s[O+8]),M.set(a[D+0],a[D+1]),x.set(a[D+2],a[D+3]),T.set(a[D+4],a[D+5]),P.copy(_).add(A).add(b).divideScalar(3);let G=g(P);y(M,D+0,_,G),y(x,D+2,A,G),y(T,D+4,b,G)}}function y(_,A,b,P){P<0&&_.x===1&&(a[A]=_.x-1),b.x===0&&b.z===0&&(a[A]=P/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Wi=class n extends Zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,u=(a-h)/f;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Tt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new q,r=[],s=[],a=[],o=new q,l=new nn;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new q)}s[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Xe(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Xe(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ga=class extends Di{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qc=class extends Ga{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ud(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,r(a,o,f,u)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var Kp=new q,Zp=new q,bf=new ud,Ef=new ud,Tf=new ud,Jc=class extends Di{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new q){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Zp.subVectors(r[0],r[1]).add(r[0]),c=Zp);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Kp.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Kp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),bf.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,y,g),Ef.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,y,g),Tf.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(bf.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ef.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Tf.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(bf.calc(l),Ef.calc(l),Tf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new q().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qp(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function Gx(n,t){let e=1-n;return e*e*t}function Vx(n,t){return 2*(1-n)*n*t}function Wx(n,t){return n*n*t}function ko(n,t,e,i){return Gx(n,t)+Vx(n,e)+Wx(n,i)}function Xx(n,t){let e=1-n;return e*e*e*t}function Yx(n,t){let e=1-n;return 3*e*e*n*t}function Kx(n,t){return 3*(1-n)*n*n*t}function Zx(n,t){return n*n*n*t}function Lo(n,t,e,i,r){return Xx(n,t)+Yx(n,e)+Kx(n,i)+Zx(n,r)}var qo=class extends Di{constructor(t=new Tt,e=new Tt,i=new Tt,r=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Tt){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Lo(t,r.x,s.x,a.x,o.x),Lo(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$c=class extends Di{constructor(t=new q,e=new q,i=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new q){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Lo(t,r.x,s.x,a.x,o.x),Lo(t,r.y,s.y,a.y,o.y),Lo(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends Di{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends Di{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends Di{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ko(t,r.x,s.x,a.x),ko(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends Di{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ko(t,r.x,s.x,a.x),ko(t,r.y,s.y,a.y),ko(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(qp(o,l.x,c.x,h.x,d.x),qp(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Tt().fromArray(r))}return this}},kf=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:Jc,CubicBezierCurve:qo,CubicBezierCurve3:$c,EllipseCurve:Ga,LineCurve:Jo,LineCurve3:jc,QuadraticBezierCurve:$o,QuadraticBezierCurve3:Qc,SplineCurve:jo}),th=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new kf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Qo=class extends th{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Jo(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new $o(this.currentPoint.clone(),new Tt(t,e),new Tt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){let o=new qo(this.currentPoint.clone(),new Tt(t,e),new Tt(i,r),new Tt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){let c=new Ga(t,e,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$r=class extends Qo{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Qo().fromJSON(r))}return this}};function qx(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=q0(n,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=ty(n,t,s,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<r;f+=e){let u=n[f],p=n[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return tl(s,a,e,o,l,c,0),a}function q0(n,t,e,i,r){let s;if(r===uy(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=Jp(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=Jp(a/i|0,n[a],n[a+1],s);return s&&Va(s,s.next)&&(nl(s),s=s.next),s}function Ws(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Va(e,e.next)||Pn(e.prev,e,e.next)===0)){if(nl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function tl(n,t,e,i,r,s,a){if(!n)return;!a&&s&&sy(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?$x(n,i,r,s):Jx(n)){t.push(l.i,n.i,c.i),nl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=jx(Ws(n),t),tl(n,t,e,i,r,s,2)):a===2&&Qx(n,t,e,i,r,s):tl(Ws(n),t,e,i,r,s,1);break}}}function Jx(n){let t=n.prev,e=n,i=n.next;if(Pn(t,e,i)>=0)return!1;let r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),u=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Io(r,o,s,l,a,c,p.x,p.y)&&Pn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $x(n,t,e,i){let r=n.prev,s=n,a=n.next;if(Pn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),y=Math.max(o,l,c),g=Math.max(h,d,f),m=Lf(u,p,t,e,i),_=Lf(y,g,t,e,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=m&&b&&b.z<=_;){if(A.x>=u&&A.x<=y&&A.y>=p&&A.y<=g&&A!==r&&A!==a&&Io(o,h,l,d,c,f,A.x,A.y)&&Pn(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=u&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Io(o,h,l,d,c,f,b.x,b.y)&&Pn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=m;){if(A.x>=u&&A.x<=y&&A.y>=p&&A.y<=g&&A!==r&&A!==a&&Io(o,h,l,d,c,f,A.x,A.y)&&Pn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=_;){if(b.x>=u&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Io(o,h,l,d,c,f,b.x,b.y)&&Pn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function jx(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Va(i,r)&&$0(i,e,e.next,r)&&el(i,r)&&el(r,i)&&(t.push(i.i,e.i,r.i),nl(e),nl(e.next),e=n=r),e=e.next}while(e!==n);return Ws(e)}function Qx(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ly(a,o)){let l=j0(a,o);a=Ws(a,a.next),l=Ws(l,l.next),tl(a,t,e,i,r,s,0),tl(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function ty(n,t,e,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=q0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(oy(c))}r.sort(ey);for(let s=0;s<r.length;s++)e=ny(r[s],e);return e}function ey(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function ny(n,t){let e=iy(n,t);if(!e)return t;let i=j0(e,n);return Ws(i,i.next),Ws(e,e.next)}function iy(n,t){let e=t,i=n.x,r=n.y,s=-1/0,a;if(Va(n,e))return e;do{if(Va(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&J0(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let d=Math.abs(r-e.y)/(i-e.x);el(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&ry(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function ry(n,t){return Pn(n.prev,n,t.prev)<0&&Pn(t.next,n,n.next)<0}function sy(n,t,e,i){let r=n;do r.z===0&&(r.z=Lf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ay(r)}function ay(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,e*=2}while(t>1);return n}function Lf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function oy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function J0(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function Io(n,t,e,i,r,s,a,o){return!(n===a&&t===o)&&J0(n,t,e,i,r,s,a,o)}function ly(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!cy(n,t)&&(el(n,t)&&el(t,n)&&hy(n,t)&&(Pn(n.prev,n,t.prev)||Pn(n,t.prev,t))||Va(n,t)&&Pn(n.prev,n,n.next)>0&&Pn(t.prev,t,t.next)>0)}function Pn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Va(n,t){return n.x===t.x&&n.y===t.y}function $0(n,t,e,i){let r=Cc(Pn(n,t,e)),s=Cc(Pn(n,t,i)),a=Cc(Pn(e,i,n)),o=Cc(Pn(e,i,t));return!!(r!==s&&a!==o||r===0&&Rc(n,e,t)||s===0&&Rc(n,i,t)||a===0&&Rc(e,n,i)||o===0&&Rc(e,t,i))}function Rc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Cc(n){return n>0?1:n<0?-1:0}function cy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&$0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function el(n,t){return Pn(n.prev,n,n.next)<0?Pn(n,t,n.next)>=0&&Pn(n,n.prev,t)>=0:Pn(n,t,n.prev)<0||Pn(n,n.next,t)<0}function hy(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function j0(n,t){let e=Df(n.i,n.x,n.y),i=Df(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Jp(n,t,e,i){let r=Df(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Df(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uy(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Nf=class{static triangulate(t,e,i=2){return qx(t,e,i)}},Yr=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];$p(t),jp(i,t);let a=t.length;e.forEach($p);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,jp(i,e[l]);let o=Nf.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function $p(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function jp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Xs=class n extends _n{constructor(t=new $r([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:fy,A,b=!1,P,M,x,T;if(m){A=m.getSpacedPoints(h),b=!0,f=!1;let gt=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(h,gt),M=new q,x=new q,T=new q}f||(g=0,u=0,p=0,y=0);let O=o.extractPoints(c),D=O.shape,G=O.holes;if(!Yr.isClockWise(D)){D=D.reverse();for(let gt=0,Rt=G.length;gt<Rt;gt++){let wt=G[gt];Yr.isClockWise(wt)&&(G[gt]=wt.reverse())}}function F(gt){let wt=10000000000000001e-36,Yt=gt[0];for(let Nt=1;Nt<=gt.length;Nt++){let de=Nt%gt.length,jt=gt[de],pe=jt.x-Yt.x,re=jt.y-Yt.y,se=pe*pe+re*re,K=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(Yt.x),Math.abs(Yt.y)),Ft=wt*K*K;if(se<=Ft){gt.splice(de,1),Nt--;continue}Yt=jt}}F(D),G.forEach(F);let L=G.length,V=D;for(let gt=0;gt<L;gt++){let Rt=G[gt];D=D.concat(Rt)}function X(gt,Rt,wt){return Rt||be("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Rt,wt)}let N=D.length;function Z(gt,Rt,wt){let Yt,Nt,de,jt=gt.x-Rt.x,pe=gt.y-Rt.y,re=wt.x-gt.x,se=wt.y-gt.y,K=jt*jt+pe*pe,Ft=jt*se-pe*re;if(Math.abs(Ft)>Number.EPSILON){let Kt=Math.sqrt(K),Re=Math.sqrt(re*re+se*se),It=Rt.x-pe/Kt,Qe=Rt.y+jt/Kt,ae=wt.x-se/Re,ve=wt.y+re/Re,z=((ae-It)*se-(ve-Qe)*re)/(jt*se-pe*re);Yt=It+jt*z-gt.x,Nt=Qe+pe*z-gt.y;let w=Yt*Yt+Nt*Nt;if(w<=2)return new Tt(Yt,Nt);de=Math.sqrt(w/2)}else{let Kt=!1;jt>Number.EPSILON?re>Number.EPSILON&&(Kt=!0):jt<-Number.EPSILON?re<-Number.EPSILON&&(Kt=!0):Math.sign(pe)===Math.sign(se)&&(Kt=!0),Kt?(Yt=-pe,Nt=jt,de=Math.sqrt(K)):(Yt=jt,Nt=pe,de=Math.sqrt(K/2))}return new Tt(Yt/de,Nt/de)}let tt=[];for(let gt=0,Rt=V.length,wt=Rt-1,Yt=gt+1;gt<Rt;gt++,wt++,Yt++)wt===Rt&&(wt=0),Yt===Rt&&(Yt=0),tt[gt]=Z(V[gt],V[wt],V[Yt]);let lt=[],ht,Xt=tt.concat();for(let gt=0,Rt=L;gt<Rt;gt++){let wt=G[gt];ht=[];for(let Yt=0,Nt=wt.length,de=Nt-1,jt=Yt+1;Yt<Nt;Yt++,de++,jt++)de===Nt&&(de=0),jt===Nt&&(jt=0),ht[Yt]=Z(wt[Yt],wt[de],wt[jt]);lt.push(ht),Xt=Xt.concat(ht)}let $t;if(g===0)$t=Yr.triangulateShape(V,G);else{let gt=[],Rt=[];for(let wt=0;wt<g;wt++){let Yt=wt/g,Nt=u*Math.cos(Yt*Math.PI/2),de=p*Math.sin(Yt*Math.PI/2)+y;for(let jt=0,pe=V.length;jt<pe;jt++){let re=X(V[jt],tt[jt],de);st(re.x,re.y,-Nt),Yt===0&&gt.push(re)}for(let jt=0,pe=L;jt<pe;jt++){let re=G[jt];ht=lt[jt];let se=[];for(let K=0,Ft=re.length;K<Ft;K++){let Kt=X(re[K],ht[K],de);st(Kt.x,Kt.y,-Nt),Yt===0&&se.push(Kt)}Yt===0&&Rt.push(se)}}$t=Yr.triangulateShape(gt,Rt)}let ot=$t.length,mt=p+y;for(let gt=0;gt<N;gt++){let Rt=f?X(D[gt],Xt[gt],mt):D[gt];b?(x.copy(P.normals[0]).multiplyScalar(Rt.x),M.copy(P.binormals[0]).multiplyScalar(Rt.y),T.copy(A[0]).add(x).add(M),st(T.x,T.y,T.z)):st(Rt.x,Rt.y,0)}for(let gt=1;gt<=h;gt++)for(let Rt=0;Rt<N;Rt++){let wt=f?X(D[Rt],Xt[Rt],mt):D[Rt];b?(x.copy(P.normals[gt]).multiplyScalar(wt.x),M.copy(P.binormals[gt]).multiplyScalar(wt.y),T.copy(A[gt]).add(x).add(M),st(T.x,T.y,T.z)):st(wt.x,wt.y,d/h*gt)}for(let gt=g-1;gt>=0;gt--){let Rt=gt/g,wt=u*Math.cos(Rt*Math.PI/2),Yt=p*Math.sin(Rt*Math.PI/2)+y;for(let Nt=0,de=V.length;Nt<de;Nt++){let jt=X(V[Nt],tt[Nt],Yt);st(jt.x,jt.y,d+wt)}for(let Nt=0,de=G.length;Nt<de;Nt++){let jt=G[Nt];ht=lt[Nt];for(let pe=0,re=jt.length;pe<re;pe++){let se=X(jt[pe],ht[pe],Yt);b?st(se.x,se.y+A[h-1].y,A[h-1].x+wt):st(se.x,se.y,d+wt)}}}St(),Pt();function St(){let gt=r.length/3;if(f){let Rt=0,wt=N*Rt;for(let Yt=0;Yt<ot;Yt++){let Nt=$t[Yt];ze(Nt[2]+wt,Nt[1]+wt,Nt[0]+wt)}Rt=h+g*2,wt=N*Rt;for(let Yt=0;Yt<ot;Yt++){let Nt=$t[Yt];ze(Nt[0]+wt,Nt[1]+wt,Nt[2]+wt)}}else{for(let Rt=0;Rt<ot;Rt++){let wt=$t[Rt];ze(wt[2],wt[1],wt[0])}for(let Rt=0;Rt<ot;Rt++){let wt=$t[Rt];ze(wt[0]+N*h,wt[1]+N*h,wt[2]+N*h)}}i.addGroup(gt,r.length/3-gt,0)}function Pt(){let gt=r.length/3,Rt=0;vt(V,Rt),Rt+=V.length;for(let wt=0,Yt=G.length;wt<Yt;wt++){let Nt=G[wt];vt(Nt,Rt),Rt+=Nt.length}i.addGroup(gt,r.length/3-gt,1)}function vt(gt,Rt){let wt=gt.length;for(;--wt>=0;){let Yt=wt,Nt=wt-1;Nt<0&&(Nt=gt.length-1);for(let de=0,jt=h+g*2;de<jt;de++){let pe=N*de,re=N*(de+1),se=Rt+Yt+pe,K=Rt+Nt+pe,Ft=Rt+Nt+re,Kt=Rt+Yt+re;ue(se,K,Ft,Kt)}}}function st(gt,Rt,wt){l.push(gt),l.push(Rt),l.push(wt)}function ze(gt,Rt,wt){Se(gt),Se(Rt),Se(wt);let Yt=r.length/3,Nt=_.generateTopUV(i,r,Yt-3,Yt-2,Yt-1);Te(Nt[0]),Te(Nt[1]),Te(Nt[2])}function ue(gt,Rt,wt,Yt){Se(gt),Se(Rt),Se(Yt),Se(Rt),Se(wt),Se(Yt);let Nt=r.length/3,de=_.generateSideWallUV(i,r,Nt-6,Nt-3,Nt-2,Nt-1);Te(de[0]),Te(de[1]),Te(de[3]),Te(de[1]),Te(de[2]),Te(de[3])}function Se(gt){r.push(l[gt*3+0]),r.push(l[gt*3+1]),r.push(l[gt*3+2])}function Te(gt){s.push(gt.x),s.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return dy(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new kf[r.type]().fromJSON(r)),new n(i,t.options)}},fy={generateTopUV:function(n,t,e,i,r){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new Tt(s,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[r*3],u=t[r*3+1],p=t[r*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-d),new Tt(f,1-p),new Tt(y,1-m)]:[new Tt(o,1-l),new Tt(h,1-d),new Tt(u,1-p),new Tt(g,1-m)]}};function dy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var il=class n extends Zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ys=class n extends _n{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Xe(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new q,f=new Tt,u=new q,p=new q,y=new q,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(p)}for(let _=0;_<=e;_++){let A=i+_*h*r,b=Math.sin(A),P=Math.cos(A);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*b,d.y=t[M].y,d.z=t[M].x*P,a.push(d.x,d.y,d.z),f.x=_/e,f.y=M/(t.length-1),o.push(f.x,f.y);let x=l[3*M+0]*b,T=l[3*M+1],O=l[3*M+0]*P;c.push(x,T,O)}}for(let _=0;_<e;_++)for(let A=0;A<t.length-1;A++){let b=A+_*t.length,P=b,M=b+t.length,x=b+t.length+1,T=b+1;s.push(P,M,T),s.push(x,T,M)}this.setIndex(s),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Nn=class n extends _n{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let A=0;A<c;A++){let b=A*d-s;p.push(b,-_,0),y.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let A=_+c*m,b=_+c*(m+1),P=_+1+c*(m+1),M=_+1+c*m;u.push(A,b,M),u.push(b,P,M)}this.setIndex(u),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Rr=class n extends _n{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/r,u=new q,p=new Tt;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){let m=s+g/i*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let y=0;y<r;y++){let g=y*(i+1);for(let m=0;m<i;m++){let _=m+g,A=_,b=_+i+1,P=_+i+2,M=_+1;o.push(A,b,M),o.push(b,P,M)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Tn=class n extends _n{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new q,f=new q,u=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let _=[],A=m/i,b=a+A*o,P=t*Math.cos(b),M=Math.sqrt(t*t-P*P),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let O=T/e,D=r+O*s;d.x=-M*Math.cos(D),d.y=P,d.z=M*Math.sin(D),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(O+x,1-A),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let A=h[m][_+1],b=h[m][_],P=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&u.push(A,b,M),(m!==i-1||l<Math.PI)&&u.push(b,P,M)}this.setIndex(u),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class n extends _n{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=new q,u=new q,p=new q;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=r;m++){let _=m/r*s;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(m/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){let m=(r+1)*y+g-1,_=(r+1)*(y-1)+g-1,A=(r+1)*(y-1)+g,b=(r+1)*y+g;l.push(m,_,b),l.push(_,A,b)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Qp(r))r.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Qp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function di(n){let t={};for(let e=0;e<n.length;e++){let i=js(n[e]);for(let r in i)t[r]=i[r]}return t}function Qp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function py(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var Q0={clone:js,merge:di},my=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cr=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=my,this.fragmentShader=gy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=py(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ie().setHex(r.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new An().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ce().fromArray(r.value);break;case"m4":this.uniforms[i].value=new nn().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},eh=class extends Cr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fi=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _i=class extends Qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=gh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nh=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ih=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rh=class extends xs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rf,endingEnd:Rf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cf:s=t,o=2*e-i;break;case If:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cf:a=t,l=2*i-e;break;case If:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,A=(-1-u)*g+(1.5+u)*y+.5*p,b=u*g-u*y;for(let P=0;P!==o;++P)s[P]=m*a[h+P]+_*a[c+P]+A*a[l+P]+b*a[d+P];return s}},sh=class extends xs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(r-e),d=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*h;return s}},ah=class extends xs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},oh=class extends xs{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(r-e),y=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*y+a[l+g]*p;return s}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=u*f+p*2,_=d[m],A=d[m+1],b=t*f+p*2,P=h[b],M=h[b+1],x=yy(i,e,_,P,r);s[p]=tm(x,y,A,M,g)}return s}};function tm(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function xy(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function yy(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=tm(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=xy(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ni=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),Ic(t.settings)&&(i.settings={inTangents:wa(t.settings.inTangents,Array),outTangents:wa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case Vc:e=this.InterpolantFactoryMethodLinear;break;case Lc:e=this.InterpolantFactoryMethodSmooth;break;case wf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Lc;case this.InterpolantFactoryMethodBezier:return wf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;Ic(this.settings)&&(t0(this.settings.inTangents,t),t0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;Ic(this.settings)&&(e0(this.settings.inTangents,t),e0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(be("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(be("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){be("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){be("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Mx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){be("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lc,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ic(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function t0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function e0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Vc;var ys=class extends Ni{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Do;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends Ni{constructor(t,e,i,r){super(t,e,i,r)}};lh.prototype.ValueTypeName="color";var ch=class extends Ni{constructor(t,e,i,r){super(t,e,i,r)}};ch.prototype.ValueTypeName="number";var hh=class extends xs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Vi.slerpFlat(s,0,a,c-o,a,c,l);return s}},rl=class extends Ni{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Ni{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Do;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends Ni{constructor(t,e,i,r){super(t,e,i,r)}};uh.prototype.ValueTypeName="vector";var fh=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},em=new fh,dh=class{constructor(t){this.manager=t!==void 0?t:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_s=class extends Wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Af=new nn,n0=new q,i0=new q,sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new An(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;n0.setFromMatrixPosition(t.matrixWorld),e.position.copy(n0),i0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(i0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Af.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Af,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===La||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Af)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pc=new q,kc=new Vi,Sr=new q,al=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pc,kc,Sr),Sr.x===1&&Sr.y===1&&Sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,kc,Sr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Pc,kc,Sr),Sr.x===1&&Sr.y===1&&Sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,kc,Sr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new q,r0=new Tt,s0=new Tt,zn=class extends al{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(tf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,r0,s0),e.subVectors(s0,r0)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tf*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Uf=class extends sl{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}},ol=class extends Wa{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ll=class extends al{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zf=class extends sl{constructor(){super(new ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ms=class extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new zf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ra=-90,Ca=1,Xa=class extends En{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zn(Ra,Ca,t,e);r.layers=this.layers,this.add(r);let s=new zn(Ra,Ca,t,e);s.layers=this.layers,this.add(s);let a=new zn(Ra,Ca,t,e);a.layers=this.layers,this.add(a);let o=new zn(Ra,Ca,t,e);o.layers=this.layers,this.add(o);let l=new zn(Ra,Ca,t,e);l.layers=this.layers,this.add(l);let c=new zn(Ra,Ca,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ph=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dd="\\[\\]\\.:\\/",vy=new RegExp("["+dd+"]","g"),pd="[^"+dd+"]",_y="[^"+dd.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",pd),Sy=/(WCOD+)?/.source.replace("WCOD",_y),by=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),Ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Ty=new RegExp("^"+My+Sy+by+Ey+"$"),Ay=["material","materials","bones","map"],Ff=class{constructor(t,e,i){let r=i||bn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},bn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vy,"")}static parseTrackName(t){let e=Ty.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ay.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;be("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=Ff;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);var a0=new nn,cl=class{constructor(t,e,i=0,r=1/0){this.ray=new Oa(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return a0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a0),this}intersectObject(t,e=!0,i=[]){return Of(t,this,i,e),i.sort(o0),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Of(t[r],this,i,e);return i.sort(o0),i}};function o0(n,t){return n.distance-t.distance}function Of(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Of(s[a],t,e,!0)}}var _d=class _d{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};_d.prototype.isMatrix2=!0;var Bf=_d;function md(n,t,e,i){let r=wy(i);switch(e){case rd:return n*t;case bh:return n*t/r.components*r.byteLength;case Eh:return n*t/r.components*r.byteLength;case bs:return n*t*2/r.components*r.byteLength;case Th:return n*t*2/r.components*r.byteLength;case sd:return n*t*3/r.components*r.byteLength;case nr:return n*t*4/r.components*r.byteLength;case Ah:return n*t*4/r.components*r.byteLength;case fl:case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rh:case Ih:return Math.max(n,16)*Math.max(t,8)/4;case wh:case Ch:return Math.max(n,8)*Math.max(t,8)/2;case Ph:case kh:case Dh:case Nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lh:case gl:case Uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Oh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case qh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $h:case jh:case Qh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tu:case eu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xl:case nu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wy(n){switch(n){case wi:case td:return{byteLength:1,components:1};case qa:case ed:case er:return{byteLength:2,components:1};case Mh:case Sh:return{byteLength:2,components:4};case tr:case _h:case Xi:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bm(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Ly(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],y=d[u];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let y=d[u];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ny=`#ifdef USE_ALPHAHASH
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
#endif`,Uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Oy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,By=`#ifdef USE_AOMAP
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
#endif`,Hy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gy=`#ifdef USE_BATCHING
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
#endif`,Vy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ky=`#ifdef USE_IRIDESCENCE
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
#endif`,Zy=`#ifdef USE_BUMPMAP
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,iv=`#define PI 3.141592653589793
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
} // validated`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_v=`#ifdef USE_GRADIENTMAP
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
}`,Mv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iv=`PhysicalMaterial material;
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
#endif`,Pv=`uniform sampler2D dfgLUT;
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
}`,kv=`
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vv=`#if defined( USE_POINTS_UV )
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
#endif`,Wv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qv=`#ifdef USE_MORPHTARGETS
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
#endif`,Jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y1=`float getShadowMask() {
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
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform float backgroundBlurriness;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,G1=`#define DISTANCE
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,j1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,s_=`#define TOON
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
}`,a_=`#define TOON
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
}`,o_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Dy,alphahash_pars_fragment:Ny,alphamap_fragment:Uy,alphamap_pars_fragment:zy,alphatest_fragment:Fy,alphatest_pars_fragment:Oy,aomap_fragment:By,aomap_pars_fragment:Hy,batching_pars_vertex:Gy,batching_vertex:Vy,begin_vertex:Wy,beginnormal_vertex:Xy,bsdfs:Yy,iridescence_fragment:Ky,bumpmap_pars_fragment:Zy,clipping_planes_fragment:qy,clipping_planes_pars_fragment:Jy,clipping_planes_pars_vertex:$y,clipping_planes_vertex:jy,color_fragment:Qy,color_pars_fragment:tv,color_pars_vertex:ev,color_vertex:nv,common:iv,defaultnormal_vertex:rv,displacementmap_pars_vertex:sv,displacementmap_vertex:av,emissivemap_fragment:ov,emissivemap_pars_fragment:lv,colorspace_fragment:cv,colorspace_pars_fragment:hv,envmap_fragment:uv,envmap_common_pars_fragment:fv,envmap_pars_fragment:dv,envmap_pars_vertex:pv,envmap_physical_pars_fragment:Tv,envmap_vertex:mv,fog_vertex:gv,fog_pars_vertex:xv,fog_fragment:yv,fog_pars_fragment:vv,gradientmap_pars_fragment:_v,lightmap_pars_fragment:Mv,lights_lambert_fragment:Sv,lights_lambert_pars_fragment:bv,lights_pars_begin:Ev,lights_toon_fragment:Av,lights_toon_pars_fragment:wv,lights_phong_fragment:Rv,lights_phong_pars_fragment:Cv,lights_physical_fragment:Iv,lights_physical_pars_fragment:Pv,lights_fragment_begin:kv,lights_fragment_maps:Lv,lights_fragment_end:Dv,lightprobes_pars_fragment:Nv,logdepthbuf_fragment:Uv,logdepthbuf_pars_fragment:zv,logdepthbuf_pars_vertex:Fv,logdepthbuf_vertex:Ov,map_fragment:Bv,map_pars_fragment:Hv,map_particle_fragment:Gv,map_particle_pars_fragment:Vv,metalnessmap_fragment:Wv,metalnessmap_pars_fragment:Xv,morphinstance_vertex:Yv,morphcolor_vertex:Kv,morphnormal_vertex:Zv,morphtarget_pars_vertex:qv,morphtarget_vertex:Jv,normal_fragment_begin:$v,normal_fragment_maps:jv,normal_pars_fragment:Qv,normal_pars_vertex:t1,normal_vertex:e1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:a1,opaque_fragment:o1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:h1,dithering_fragment:u1,dithering_pars_fragment:f1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:x1,shadowmask_pars_fragment:y1,skinbase_vertex:v1,skinning_pars_vertex:_1,skinning_vertex:M1,skinnormal_vertex:S1,specularmap_fragment:b1,specularmap_pars_fragment:E1,tonemapping_fragment:T1,tonemapping_pars_fragment:A1,transmission_fragment:w1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:I1,uv_vertex:P1,worldpos_vertex:k1,background_vert:L1,background_frag:D1,backgroundCube_vert:N1,backgroundCube_frag:U1,cube_vert:z1,cube_frag:F1,depth_vert:O1,depth_frag:B1,distance_vert:H1,distance_frag:G1,equirect_vert:V1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:Y1,meshbasic_vert:K1,meshbasic_frag:Z1,meshlambert_vert:q1,meshlambert_frag:J1,meshmatcap_vert:$1,meshmatcap_frag:j1,meshnormal_vert:Q1,meshnormal_frag:t_,meshphong_vert:e_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:r_,meshtoon_vert:s_,meshtoon_frag:a_,points_vert:o_,points_frag:l_,shadow_vert:c_,shadow_frag:h_,sprite_vert:u_,sprite_frag:f_},qt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},kr={basic:{uniforms:di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:di([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:di([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:di([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:di([qt.points,qt.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:di([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:di([qt.common,qt.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:di([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:di([qt.sprite,qt.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:di([qt.common,qt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:di([qt.lights,qt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};kr.physical={uniforms:di([kr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var ru={r:0,b:0,g:0},d_=new nn,Em=new Ce;Em.set(-1,0,0,0,1,0,0,0,1);function p_(n,t,e,i,r,s){let a=new ie(0),o=r===!0?0:1,l,c,h=null,d=0,f=null;function u(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let b=_.backgroundBlurriness>0;A=t.get(A,b)}return A}function p(_){let A=!1,b=u(_);b===null?g(a,o):b&&b.isColor&&(g(b,1),A=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,A){let b=u(A);b&&b.isCubeTexture?(c===void 0&&(c=new ce(new Yn(1,1,1),new Cr({name:"BackgroundCubeMaterial",uniforms:js(kr.backgroundCube.uniforms),vertexShader:kr.backgroundCube.vertexShader,fragmentShader:kr.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=qe.getTransfer(b.colorSpace)!==cn,(h!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ce(new Nn(2,2),new Cr({name:"BackgroundMaterial",uniforms:js(kr.background.uniforms),vertexShader:kr.background.vertexShader,fragmentShader:kr.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=qe.getTransfer(b.colorSpace)!==cn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,A){_.getRGB(ru,fd(n)),e.buffers.color.setClear(ru.r,ru.g,ru.b,A,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,A=1){a.set(_),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:y,dispose:m}}function m_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(G,R,F,L,V){let X=!1,N=d(G,L,F,R);s!==N&&(s=N,c(s.object)),X=u(G,L,F,V),X&&p(G,L,F,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(G,R,F,L),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(G){return n.bindVertexArray(G)}function h(G){return n.deleteVertexArray(G)}function d(G,R,F,L){let V=L.wireframe===!0,X=i[R.id];X===void 0&&(X={},i[R.id]=X);let N=G.isInstancedMesh===!0?G.id:0,Z=X[N];Z===void 0&&(Z={},X[N]=Z);let tt=Z[F.id];tt===void 0&&(tt={},Z[F.id]=tt);let lt=tt[V];return lt===void 0&&(lt=f(l()),tt[V]=lt),lt}function f(G){let R=[],F=[],L=[];for(let V=0;V<e;V++)R[V]=0,F[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:L,object:G,attributes:{},index:null}}function u(G,R,F,L){let V=s.attributes,X=R.attributes,N=0,Z=F.getAttributes();for(let tt in Z)if(Z[tt].location>=0){let ht=V[tt],Xt=X[tt];if(Xt===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(Xt=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(Xt=G.instanceColor)),ht===void 0||ht.attribute!==Xt||Xt&&ht.data!==Xt.data)return!0;N++}return s.attributesNum!==N||s.index!==L}function p(G,R,F,L){let V={},X=R.attributes,N=0,Z=F.getAttributes();for(let tt in Z)if(Z[tt].location>=0){let ht=X[tt];ht===void 0&&(tt==="instanceMatrix"&&G.instanceMatrix&&(ht=G.instanceMatrix),tt==="instanceColor"&&G.instanceColor&&(ht=G.instanceColor));let Xt={};Xt.attribute=ht,ht&&ht.data&&(Xt.data=ht.data),V[tt]=Xt,N++}s.attributes=V,s.attributesNum=N,s.index=L}function y(){let G=s.newAttributes;for(let R=0,F=G.length;R<F;R++)G[R]=0}function g(G){m(G,0)}function m(G,R){let F=s.newAttributes,L=s.enabledAttributes,V=s.attributeDivisors;F[G]=1,L[G]===0&&(n.enableVertexAttribArray(G),L[G]=1),V[G]!==R&&(n.vertexAttribDivisor(G,R),V[G]=R)}function _(){let G=s.newAttributes,R=s.enabledAttributes;for(let F=0,L=R.length;F<L;F++)R[F]!==G[F]&&(n.disableVertexAttribArray(F),R[F]=0)}function A(G,R,F,L,V,X,N){N===!0?n.vertexAttribIPointer(G,R,F,V,X):n.vertexAttribPointer(G,R,F,L,V,X)}function b(G,R,F,L){y();let V=L.attributes,X=F.getAttributes(),N=R.defaultAttributeValues;for(let Z in X){let tt=X[Z];if(tt.location>=0){let lt=V[Z];if(lt===void 0&&(Z==="instanceMatrix"&&G.instanceMatrix&&(lt=G.instanceMatrix),Z==="instanceColor"&&G.instanceColor&&(lt=G.instanceColor)),lt!==void 0){let ht=lt.normalized,Xt=lt.itemSize,$t=t.get(lt);if($t===void 0)continue;let ot=$t.buffer,mt=$t.type,St=$t.bytesPerElement,Pt=mt===n.INT||mt===n.UNSIGNED_INT||lt.gpuType===_h;if(lt.isInterleavedBufferAttribute){let vt=lt.data,st=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,ze=lt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let ue=0;ue<tt.locationSize;ue++)m(tt.location+ue,vt.meshPerAttribute);G.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ue=0;ue<tt.locationSize;ue++)g(tt.location+ue);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let ue=0;ue<tt.locationSize;ue++)A(tt.location+ue,Xt/tt.locationSize,mt,ht,st*St,(ze+Xt/tt.locationSize*ue)*St,Pt)}else{if(lt.isInstancedBufferAttribute){for(let vt=0;vt<tt.locationSize;vt++)m(tt.location+vt,lt.meshPerAttribute);G.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let vt=0;vt<tt.locationSize;vt++)g(tt.location+vt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let vt=0;vt<tt.locationSize;vt++)A(tt.location+vt,Xt/tt.locationSize,mt,ht,Xt*St,Xt/tt.locationSize*vt*St,Pt)}}else if(N!==void 0){let ht=N[Z];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(tt.location,ht);break;case 3:n.vertexAttrib3fv(tt.location,ht);break;case 4:n.vertexAttrib4fv(tt.location,ht);break;default:n.vertexAttrib1fv(tt.location,ht)}}}}_()}function P(){O();for(let G in i){let R=i[G];for(let F in R){let L=R[F];for(let V in L){let X=L[V];for(let N in X)h(X[N].object),delete X[N];delete L[V]}}delete i[G]}}function M(G){if(i[G.id]===void 0)return;let R=i[G.id];for(let F in R){let L=R[F];for(let V in L){let X=L[V];for(let N in X)h(X[N].object),delete X[N];delete L[V]}}delete i[G.id]}function x(G){for(let R in i){let F=i[R];for(let L in F){let V=F[L];if(V[G.id]===void 0)continue;let X=V[G.id];for(let N in X)h(X[N].object),delete X[N];delete V[G.id]}}}function T(G){for(let R in i){let F=i[R],L=G.isInstancedMesh===!0?G.id:0,V=F[L];if(V!==void 0){for(let X in V){let N=V[X];for(let Z in N)h(N[Z].object),delete N[Z];delete V[X]}delete F[L],Object.keys(F).length===0&&delete i[R]}}}function O(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:O,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function g_(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function x_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==nr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==wi&&x!==Xi&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:b,maxSamples:P,samples:M}}function y_(n){let t=this,e=null,i=0,r=!1,s=!1,a=new ji,o=new Ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||r;return r=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let _=s?0:i,A=_*4,b=m.clippingState||null;l.value=b,b=h(p,f,A,u);for(let P=0;P!==A;++P)b[P]=e[P];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=u+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,b=u;A!==y;++A,b+=4)a.copy(d[A]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Ml=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Xo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yn(5,5,5),s=new Cr({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kn,blending:Zs});s.uniforms.tEquirect.value=e;let a=new ce(r,s),o=e.minFilter;return e.minFilter===jr&&(e.minFilter=xi),new Xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},nm=256,v_=3,__=20,Tm=256,Am=16,M_=3,S_=new q,b_=new ie,$a=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new ce(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=S_}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(b_));let g=new Xa(i,r,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nm,W0(t))}_fromTexture(t,e){t.mapping===Js||t.mapping===Za?this._setSize(t.image.length===0?nm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=im(t,!1,!1),i=Math.log2(t)-v_;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=im(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Js||t.mapping===Za?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E_(),this._integrationMaterial=T_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Am);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-M_)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Tm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A_());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function im(n,t,e){return new Ml(n,{minFilter:jr,generateMipmaps:t,type:er,colorSpace:No,depthBuffer:e})}function Sl(n,t,e){return new Cr({name:n,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:Kn,blending:Zs,depthTest:!1,depthWrite:!1})}function E_(){return Sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tm}u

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
	`)}function T_(){return Sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Am}},`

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
	`)}function A_(){return Sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${__}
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
	`)}function rm(){return Sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sm(){return Sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function w_(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,u=!1){return f==null?null:u?a(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===xh||u===yh)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Ml(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===xh||u===yh,y=u===Js||u===Za;if(p||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new $a(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new $a(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===xh?f.mapping=Js:u===yh&&(f.mapping=Za),f}function l(f){let u=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function R_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Po("WebGLRenderer: "+i+" extension not supported."),r}}}function C_(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let y=s.get(p);y&&(t.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,A=g.count>=65535?Ho:Bo,b=new A(Math.ceil(_/3)*6,1),P=b.array;if(y!==null){let x=y.array;m=y.version;for(let T=0,O=0;T<_;T+=3){let D=x[T+0],G=x[T+1],R=x[T+2];P[O++]=D,P[O++]=G,P[O++]=G,P[O++]=R,P[O++]=R,P[O++]=D}}else{m=g.version;for(let x=0,T=0;x<_;x+=3){let O=x+0,D=x+1,G=x+2;P[T++]=O,P[T++]=D,P[T++]=D,P[T++]=G,P[T++]=G,P[T++]=O}}b.version=m;let M=s.get(p);M&&t.remove(M),s.set(p,b)}function f(p){let y=s.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function I_(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,s,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let y=0;for(let g=0;g<u;g++)y+=f[g];e.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function P_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:be("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function k_(n,t,e){let i=new WeakMap,r=new An;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let O=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;u===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*P*4*d),x=new Oo(M,b,P,d);x.type=Xi,x.needsUpdate=!0;let T=A*4;for(let D=0;D<d;D++){let G=g[D],R=m[D],F=_[D],L=b*P*4*D;for(let V=0;V<G.count;V++){let X=V*T;u===!0&&(r.fromBufferAttribute(G,V),M[L+X+0]=r.x,M[L+X+1]=r.y,M[L+X+2]=r.z,M[L+X+3]=0),p===!0&&(r.fromBufferAttribute(R,V),M[L+X+4]=r.x,M[L+X+5]=r.y,M[L+X+6]=r.z,M[L+X+7]=0),y===!0&&(r.fromBufferAttribute(F,V),M[L+X+8]=r.x,M[L+X+9]=r.y,M[L+X+10]=r.z,M[L+X+11]=F.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new Tt(b,P)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function L_(n,t,e,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var D_={[Kf]:"LINEAR_TONE_MAPPING",[Zf]:"REINHARD_TONE_MAPPING",[qf]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[$f]:"AGX_TONE_MAPPING",[jf]:"NEUTRAL_TONE_MAPPING",[Jf]:"CUSTOM_TONE_MAPPING"};function N_(n,t,e,i,r,s){let a=new vi(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _n;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let d=new eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ce(h,d),u=new ll(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,A=[],b=!1;this.setSize=function(P,M){a.setSize(P,M),o!==null&&o.setSize(P,M),l!==null&&l.setSize(P,M);for(let x=0;x<A.length;x++){let T=A[x];T.setSize&&T.setSize(P,M)}},this.setEffects=function(P){A=P,b=A.length>0&&A[0].isRenderPass===!0;let M=a.width,x=a.height;A.length>0&&o===null&&(o=new vi(M,x,{type:er,depthBuffer:!1,stencilBuffer:!1}),l=new vi(M,x,{type:er,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&A.some(O=>O.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Jr(M,x),s===!0&&(c.format=Qr,c.type=$s)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let O=0;O<A.length;O++){let D=A[O];D.setSize&&D.setSize(M,x),T&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(P,M){if(g||P.toneMapping===Ir&&A.length===0)return!1;if(_=M,M!==null){let x=M.width,T=M.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return b===!1&&P.setRenderTarget(a),m=P.toneMapping,P.toneMapping=Ir,!0},this.hasRenderPass=function(){return b},this.end=function(P,M){P.toneMapping=m,g=!0;let x=a,T=o;for(let O=0;O<A.length;O++){let D=A[O];D.enabled!==!1&&(D.render(P,T,x,M),D.needsSwap!==!1&&(x=T,T=T===o?l:o))}if(p!==P.outputColorSpace||y!==P.toneMapping){p=P.outputColorSpace,y=P.toneMapping,d.defines={},qe.getTransfer(p)===cn&&(d.defines.SRGB_TRANSFER="");let O=D_[y];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,P.setRenderTarget(_),P.render(f,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var wm=new yi,Rm=new Jr(1,1),Cm=new Yo(1),Im=new Oo,Pm=new Kc,km=new Xo,am=[],om=[],lm=new Float32Array(16),cm=new Float32Array(9),hm=new Float32Array(4);function ja(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=am[r];if(s===void 0&&(s=new Float32Array(r),am[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Zn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ou(n,t){let e=om[t];e===void 0&&(e=new Int32Array(t),om[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function U_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2fv(this.addr,t),qn(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Zn(e,t))return;n.uniform3fv(this.addr,t),qn(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4fv(this.addr,t),qn(e,t)}}function B_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qn(e,t)}else{if(Zn(e,i))return;hm.set(i),n.uniformMatrix2fv(this.addr,!1,hm),qn(e,i)}}function H_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qn(e,t)}else{if(Zn(e,i))return;cm.set(i),n.uniformMatrix3fv(this.addr,!1,cm),qn(e,i)}}function G_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qn(e,t)}else{if(Zn(e,i))return;lm.set(i),n.uniformMatrix4fv(this.addr,!1,lm),qn(e,i)}}function V_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2iv(this.addr,t),qn(e,t)}}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Zn(e,t))return;n.uniform3iv(this.addr,t),qn(e,t)}}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4iv(this.addr,t),qn(e,t)}}function K_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2uiv(this.addr,t),qn(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Zn(e,t))return;n.uniform3uiv(this.addr,t),qn(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4uiv(this.addr,t),qn(e,t)}}function lu(n){return n.version===0&&(n.compareFunction=ld,n.needsUpdate=!0),n}function $_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=lu(Rm):s=wm,e.setTexture2D(t||s,r)}function j_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Pm,r)}function Q_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=lu(Cm):s=km,e.setTextureCube(t||s,r)}function tM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Im,r)}function eM(n){switch(n){case 5126:return U_;case 35664:return z_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return Y_;case 5125:return K_;case 36294:return Z_;case 36295:return q_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return tM}}function nM(n,t){n.uniform1fv(this.addr,t)}function iM(n,t){let e=ja(t,this.size,2);n.uniform2fv(this.addr,e)}function rM(n,t){let e=ja(t,this.size,3);n.uniform3fv(this.addr,e)}function sM(n,t){let e=ja(t,this.size,4);n.uniform4fv(this.addr,e)}function aM(n,t){let e=ja(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function oM(n,t){let e=ja(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lM(n,t){let e=ja(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cM(n,t){n.uniform1iv(this.addr,t)}function hM(n,t){n.uniform2iv(this.addr,t)}function uM(n,t){n.uniform3iv(this.addr,t)}function fM(n,t){n.uniform4iv(this.addr,t)}function dM(n,t){n.uniform1uiv(this.addr,t)}function pM(n,t){n.uniform2uiv(this.addr,t)}function mM(n,t){n.uniform3uiv(this.addr,t)}function gM(n,t){n.uniform4uiv(this.addr,t)}function xM(n,t,e){let i=this.cache,r=t.length,s=ou(e,r);Zn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=lu(Rm):a=wm;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function yM(n,t,e){let i=this.cache,r=t.length,s=ou(e,r);Zn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Pm,s[a])}function vM(n,t,e){let i=this.cache,r=t.length,s=ou(e,r);Zn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lu(Cm):a=km;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function _M(n,t,e){let i=this.cache,r=t.length,s=ou(e,r);Zn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Im,s[a])}function MM(n){switch(n){case 5126:return nM;case 35664:return iM;case 35665:return rM;case 35666:return sM;case 35674:return aM;case 35675:return oM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return hM;case 35668:case 35672:return uM;case 35669:case 35673:return fM;case 5125:return dM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return _M}}var bd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=eM(e.type)}},Ed=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=MM(e.type)}},Td=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},Md=/(\w+)(\])?(\[|\.)?/g;function um(n,t){n.seq.push(t),n.map[t.id]=t}function SM(n,t,e){let i=n.name,r=i.length;for(Md.lastIndex=0;;){let s=Md.exec(i),a=Md.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){um(e,c===void 0?new bd(o,n,t):new Ed(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Td(o),um(e,d)),e=d}}}var Ja=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);SM(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function fm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var bM=37297,EM=0;function TM(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var dm=new Ce;function AM(n){qe._getMatrix(dm,qe.workingColorSpace,n);let t=`mat3( ${dm.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(n)){case Uo:return[t,"LinearTransferOETF"];case cn:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+TM(n.getShaderSource(t),o)}else return s}function wM(n,t){let e=AM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var RM={[Kf]:"Linear",[Zf]:"Reinhard",[qf]:"Cineon",[hl]:"ACESFilmic",[$f]:"AgX",[jf]:"Neutral",[Jf]:"Custom"};function CM(n,t){let e=RM[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var su=new q;function IM(){qe.getLuminanceCoefficients(su);let n=su.x.toFixed(4),t=su.y.toFixed(4),e=su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function kM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function LM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function _l(n){return n!==""}function mm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var DM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(n){return n.replace(DM,NM)}function NM(n,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ad(e)}var UM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xm(n){return n.replace(UM,zM)}function zM(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ym(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var FM={[Ks]:"SHADOWMAP_TYPE_PCF",[Ya]:"SHADOWMAP_TYPE_VSM"};function OM(n){return FM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BM={[Za]:"ENVMAP_MODE_REFRACTION"};function HM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":BM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var GM={[gh]:"ENVMAP_BLENDING_MULTIPLY",[C0]:"ENVMAP_BLENDING_MIX",[I0]:"ENVMAP_BLENDING_ADD"};function VM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":GM[n.combine]||"ENVMAP_BLENDING_NONE"}function WM(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=OM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HM(e),d=VM(e),f=PM(e),u=kM(s),p=r.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(_l).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(_l).join(`
`),g.length>0&&(g+=`
`)):(y=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),g=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ir?"#define TONE_MAPPING":"",e.toneMapping!==Ir?Oe.tonemapping_pars_fragment:"",e.toneMapping!==Ir?CM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,wM("linearToOutputTexel",e.outputColorSpace),IM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_l).join(`
`)),a=Ad(a),a=mm(a,e),a=gm(a,e),o=Ad(o),o=mm(o,e),o=gm(o,e),a=xm(a),o=xm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,A=m+g+o,b=fm(r,r.VERTEX_SHADER,_),P=fm(r,r.FRAGMENT_SHADER,A);r.attachShader(p,b),r.attachShader(p,P),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(D){if(n.debug.checkShaderErrors){let G=r.getProgramInfoLog(p)||"",R=r.getShaderInfoLog(b)||"",F=r.getShaderInfoLog(P)||"",L=G.trim(),V=R.trim(),X=F.trim(),N=!0,Z=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,b,P);else{let tt=pm(r,b,"vertex"),lt=pm(r,P,"fragment");be("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+tt+`
`+lt)}else L!==""?Ee("WebGLProgram: Program Info Log:",L):(V===""||X==="")&&(Z=!1);Z&&(D.diagnostics={runnable:N,programLog:L,vertexShader:{log:V,prefix:y},fragmentShader:{log:X,prefix:g}})}r.deleteShader(b),r.deleteShader(P),x=new Ja(r,p),T=LM(r,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(p,bM)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=EM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=P,this}var XM=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Rd(t),e.set(t,i)),i}},Rd=class{constructor(t){this.id=XM++,this.code=t,this.usedTimes=0}};function YM(n){return n===bs||n===gl||n===xl}function KM(n,t,e,i,r,s){let a=new Ua,o=new wd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,O,D,G,R){let F=D.fog,L=G.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||V,X),Z=f[x.type],tt=i.precision;x.precision!==null&&(tt=i.getMaxPrecision(x.precision),tt!==x.precision&&Ee("WebGLProgram.getParameters:",x.precision,"not supported, using",tt,"instead."));let lt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=lt!==void 0?lt.length:0,Xt=0;L.morphAttributes.position!==void 0&&(Xt=1),L.morphAttributes.normal!==void 0&&(Xt=2),L.morphAttributes.color!==void 0&&(Xt=3);let $t,ot,mt,St;if(Z){let zt=kr[Z];$t=zt.vertexShader,ot=zt.fragmentShader}else{$t=x.vertexShader,ot=x.fragmentShader;let zt=o.getVertexShaderStage(x),ln=o.getFragmentShaderStage(x);o.update(x,zt,ln),mt=zt.id,St=ln.id}let Pt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),st=G.isInstancedMesh===!0,ze=G.isBatchedMesh===!0,ue=!!x.map,Se=!!x.matcap,Te=!!N,gt=Te&&N.isPMREMTexture===!0,Rt=!!x.aoMap,wt=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,Nt=!!x.normalMap,de=!!x.displacementMap,jt=!!x.emissiveMap,pe=!!x.metalnessMap,re=!!x.roughnessMap,se=x.anisotropy>0,K=x.clearcoat>0,Ft=x.diffuseRoughness>0,Kt=x.dispersion>0,Re=x.retroreflectivity>0,It=x.iridescence>0,Qe=x.sheen>0,ae=x.transmission>0,ve=se&&!!x.anisotropyMap,z=K&&!!x.clearcoatMap,w=K&&!!x.clearcoatNormalMap,it=K&&!!x.clearcoatRoughnessMap,H=Ft&&!!x.diffuseRoughnessMap,$=It&&!!x.iridescenceMap,Et=It&&!!x.iridescenceThicknessMap,kt=Qe&&!!x.sheenColorMap,dt=Qe&&!!x.sheenRoughnessMap,pt=!!x.specularMap,Lt=!!x.specularColorMap,W=!!x.specularIntensityMap,xt=ae&&!!x.transmissionMap,ft=ae&&!!x.thicknessMap,Ht=!!x.gradientMap,Ct=!!x.alphaMap,Ut=x.alphaTest>0,me=!!x.alphaHash,Pe=!!x.extensions,At=Ir;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(At=n.toneMapping);let ge=gt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Me={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:$t,fragmentShader:ot,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:tt,batching:ze,batchingColor:ze&&G._colorsTexture!==null,instancing:st,instancingColor:st&&G.instanceColor!==null,instancingMorph:st&&G.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:Se,envMap:Te,envMapMode:Te&&N.mapping,envMapPMREM:gt,envMapMaxLod:gt?ge.length-1:null,envMapSize:gt?ge[0].width:null,aoMap:Rt,lightMap:wt,bumpMap:Yt,normalMap:Nt,displacementMap:de,emissiveMap:jt,normalMapObjectSpace:Nt&&x.normalMapType===L0,normalMapTangentSpace:Nt&&x.normalMapType===yl,packedNormalMap:Nt&&x.normalMapType===yl&&YM(x.normalMap.format),metalnessMap:pe,roughnessMap:re,anisotropy:se,anisotropyMap:ve,clearcoat:K,clearcoatMap:z,clearcoatNormalMap:w,clearcoatRoughnessMap:it,diffuseRoughness:Ft,diffuseRoughnessMap:H,dispersion:Kt,retroreflection:Re,iridescence:It,iridescenceMap:$,iridescenceThicknessMap:Et,sheen:Qe,sheenColorMap:kt,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:Lt,specularIntensityMap:W,transmission:ae,transmissionMap:xt,thicknessMap:ft,gradientMap:Ht,opaque:x.transparent===!1&&x.blending===Ka&&x.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Ut,alphaHash:me,combine:x.combine,mapUv:ue&&u(x.map.channel),aoMapUv:Rt&&u(x.aoMap.channel),lightMapUv:wt&&u(x.lightMap.channel),bumpMapUv:Yt&&u(x.bumpMap.channel),normalMapUv:Nt&&u(x.normalMap.channel),displacementMapUv:de&&u(x.displacementMap.channel),emissiveMapUv:jt&&u(x.emissiveMap.channel),metalnessMapUv:pe&&u(x.metalnessMap.channel),roughnessMapUv:re&&u(x.roughnessMap.channel),anisotropyMapUv:ve&&u(x.anisotropyMap.channel),clearcoatMapUv:z&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(x.sheenRoughnessMap.channel),specularMapUv:pt&&u(x.specularMap.channel),specularColorMapUv:Lt&&u(x.specularColorMap.channel),specularIntensityMapUv:W&&u(x.specularIntensityMap.channel),transmissionMapUv:xt&&u(x.transmissionMap.channel),thicknessMapUv:ft&&u(x.thicknessMap.channel),alphaMapUv:Ct&&u(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Nt||se),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!L.attributes.uv&&(ue||Ct),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Xt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:R.filter(zt=>zt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===cn,decodeVideoTextureEmissive:jt&&x.emissiveMap.isVideoTexture===!0&&qe.getTransfer(x.emissiveMap.colorSpace)===cn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===oi,flipSided:x.side===Kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&x.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)T.push(O),T.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(g(T,x),m(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=f[x.type],O;if(T){let D=kr[T];O=Q0.clone(D.uniforms)}else O=x.uniforms;return O}function A(x,T){let O=h.get(T);return O!==void 0?++O.usedTimes:(O=new WM(n,T,x,r),c.push(O),h.set(T,O)),O}function b(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:P,programs:c,dispose:M}}function ZM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function qM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function vm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _m(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,y,g,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,u,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let A=o(f,u,p,y,g,m);p.transmission>0?i.push(A):p.transparent===!0?r.push(A):e.push(A)}function c(f,u,p,y,g,m){let _=o(f,u,p,y,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||qM),i.length>1&&i.sort(u||vm),r.length>1&&r.sort(u||vm)}function d(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function JM(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new _m,n.set(i,[a])):r>=s.length?(a=new _m,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function $M(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new ie};break;case"SpotLight":e={position:new q,direction:new q,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function jM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var QM=0;function tS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function eS(n){let t=new $M,e=jM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let r=new q,s=new nn,a=new nn;function o(c){let h=0,d=0,f=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let u=0,p=0,y=0,g=0,m=0,_=0,A=0,b=0,P=0,M=0,x=0,T=0,O=0,D=0;c.sort(tS);for(let R=0,F=c.length;R<F;R++){let L=c[R],V=L.color,X=L.intensity,N=L.distance,Z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?Z=L.shadow.map.texture:Z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*X,d+=V.g*X,f+=V.b*X;else if(L.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(L.sh.coefficients[tt],X);D++}else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let lt=L.shadow,ht=e.get(L);ht.shadowIntensity=lt.intensity,ht.shadowBias=lt.bias,ht.shadowNormalBias=lt.normalBias,ht.shadowRadius=lt.radius,ht.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),i.sunShadow[p]=ht,i.sunShadowMap[p]=Z;let Xt=lt.getViewportCount();for(let $t=0;$t<Xt;$t++)i.sunShadowMatrix[y+$t]=lt.getMatrix($t),i.sunShadowCascade[y+$t]=lt._cascadeData[$t];y+=Xt,p++}i.sun[u]=tt,u++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let lt=L.shadow,ht=e.get(L);ht.shadowIntensity=lt.intensity,ht.shadowBias=lt.bias,ht.shadowNormalBias=lt.normalBias,ht.shadowRadius=lt.radius,ht.shadowMapSize=lt.mapSize,i.directionalShadow[g]=ht,i.directionalShadowMap[g]=Z,i.directionalShadowMatrix[g]=L.shadow.matrix,P++}i.directional[g]=tt,g++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(V).multiplyScalar(X),tt.distance=N,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,i.spot[_]=tt;let lt=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,lt.updateMatrices(L),L.castShadow&&O++),i.spotLightMatrix[_]=lt.matrix,L.castShadow){let ht=e.get(L);ht.shadowIntensity=lt.intensity,ht.shadowBias=lt.bias,ht.shadowNormalBias=lt.normalBias,ht.shadowRadius=lt.radius,ht.shadowMapSize=lt.mapSize,i.spotShadow[_]=ht,i.spotShadowMap[_]=Z,x++}_++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(V).multiplyScalar(X),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=tt,A++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let lt=L.shadow,ht=e.get(L);ht.shadowIntensity=lt.intensity,ht.shadowBias=lt.bias,ht.shadowNormalBias=lt.normalBias,ht.shadowRadius=lt.radius,ht.shadowMapSize=lt.mapSize,ht.shadowCameraNear=lt.camera.near,ht.shadowCameraFar=lt.camera.far,i.pointShadow[m]=ht,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=L.shadow.matrix,M++}i.point[m]=tt,m++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(X),tt.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[b]=tt,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let G=i.hash;(G.sunLength!==u||G.directionalLength!==g||G.pointLength!==m||G.spotLength!==_||G.rectAreaLength!==A||G.hemiLength!==b||G.numSunShadows!==p||G.numDirectionalShadows!==P||G.numPointShadows!==M||G.numSpotShadows!==x||G.numSpotMaps!==T||G.numLightProbes!==D)&&(i.sun.length=u,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-O,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=D,G.sunLength=u,G.directionalLength=g,G.pointLength=m,G.spotLength=_,G.rectAreaLength=A,G.hemiLength=b,G.numSunShadows=p,G.numDirectionalShadows=P,G.numPointShadows=M,G.numSpotShadows=x,G.numSpotMaps=T,G.numLightProbes=D,i.version=QM++)}function l(c,h){let d=0,f=0,u=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let b=c[_];if(b.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),f++}else if(b.isSpotLight){let P=i.spot[p];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let P=i.rectArea[y];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let P=i.point[u];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let P=i.hemi[g];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Mm(n){let t=new eS(n),e=[],i=[],r=[];function s(d){h.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function nS(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Mm(n),t.set(r,[o])):s>=a.length?(o=new Mm(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var iS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rS=`uniform sampler2D shadow_pass;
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
}`,sS=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],aS=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Sm=new nn,vl=new q,Sd=new q;function oS(n,t,e){let i=new ms,r=new Tt,s=new Tt,a=new An,o=new nh,l=new ih,c={},h=e.maxTextureSize,d={[Ss]:Kn,[Kn]:Ss,[oi]:oi},f=new Cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:iS,fragmentShader:rS}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new _n;p.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ce(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let m=this.type;this.render=function(M,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===h0&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let O=n.getRenderTarget(),D=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Zs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=M.length;L<V;L++){let X=M[L],N=X.shadow;if(N===void 0){Ee("WebGLShadowMap:",X,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let Z=N.getFrameExtents();r.multiply(Z),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,N.mapSize.y=s.y));let tt=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=tt,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ya){if(X.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new vi(r.x,r.y,{format:bs,type:er,minFilter:xi,magFilter:xi,generateMipmaps:!1}),N.map.texture.name=X.name+".shadowMap",N.map.depthTexture=new Jr(r.x,r.y,Xi),N.map.depthTexture.name=X.name+".shadowMapDepth",N.map.depthTexture.format=Zr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ti,N.map.depthTexture.magFilter=ti}else X.isPointLight?(N.map=new Ml(r.x),N.map.depthTexture=new Yo(r.x,tr)):(N.map=new vi(r.x,r.y),N.map.depthTexture=new Jr(r.x,r.y,tr)),N.map.depthTexture.name=X.name+".shadowMap",N.map.depthTexture.format=Zr,this.type===Ks?(N.map.depthTexture.compareFunction=tt?od:ad,N.map.depthTexture.minFilter=xi,N.map.depthTexture.magFilter=xi):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ti,N.map.depthTexture.magFilter=ti);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let lt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();X.isPointLight!==!0&&N.updateMatrices(X,T);let ht=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:T.layers;for(let Xt=0;Xt<lt;Xt++){let $t=N.getCamera(Xt);if(X.isPointLight){let ot=N.camera,mt=N.matrix,St=X.distance||ot.far;St!==ot.far&&(ot.far=St,ot.updateProjectionMatrix()),vl.setFromMatrixPosition(X.matrixWorld),ot.position.copy(vl),Sd.copy(ot.position),Sd.add(sS[Xt]),ot.up.copy(aS[Xt]),ot.lookAt(Sd),ot.updateMatrixWorld(),mt.makeTranslation(-vl.x,-vl.y,-vl.z),Sm.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Sm,ot.coordinateSystem,ot.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,Xt),n.clear();else{Xt===0&&(n.setRenderTarget(N.map),n.clear());let ot=N.getViewport(Xt);a.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),R.viewport(a)}i=N.getFrustum(Xt),b(x,T,$t,X,ht,this.type)}N.isPointLightShadow!==!0&&this.type===Ya&&_(N,T),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,D,G)};function _(M,x){let T=t.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new vi(r.x,r.y,{format:bs,type:er}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,T,f,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,T,u,y,null)}function A(M,x,T,O){let D=null,G=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)D=G;else if(D=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=D.uuid,F=x.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let V=L[F];V===void 0&&(V=D.clone(),L[F]=V,x.addEventListener("dispose",P)),D=V}if(D.visible=x.visible,D.wireframe=x.wireframe,O===Ya?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:d[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let R=n.properties.get(D);R.light=T}return D}function b(M,x,T,O,D,G){if(M.visible===!1)return;if(M.layers.test(D)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&G===Ya)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let L=t.update(M),V=M.material;if(Array.isArray(V)){let X=L.groups;for(let N=0,Z=X.length;N<Z;N++){let tt=X[N],lt=V[tt.materialIndex];if(lt&&lt.visible){let ht=A(M,lt,O,G);M.onBeforeShadow(n,M,x,T,L,ht,tt),n.renderBufferDirect(T,null,L,ht,M,tt),M.onAfterShadow(n,M,x,T,L,ht,tt)}}}else if(V.visible){let X=A(M,V,O,G);M.onBeforeShadow(n,M,x,T,L,X,null),n.renderBufferDirect(T,null,L,X,M,null),M.onAfterShadow(n,M,x,T,L,X,null)}}let F=M.children;for(let L=0,V=F.length;L<V;L++)b(F[L],x,T,O,D,G)}function P(M){M.target.removeEventListener("dispose",P);for(let T in c){let O=c[T],D=M.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function lS(n,t){function e(){let W=!1,xt=new An,ft=null,Ht=new An(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!W&&(n.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){W=Ct},setClear:function(Ct,Ut,me,Pe,At){At===!0&&(Ct*=Pe,Ut*=Pe,me*=Pe),xt.set(Ct,Ut,me,Pe),Ht.equals(xt)===!1&&(n.clearColor(Ct,Ut,me,Pe),Ht.copy(xt))},reset:function(){W=!1,ft=null,Ht.set(-1,0,0,0)}}}function i(){let W=!1,xt=!1,ft=null,Ht=null,Ct=null;return{setReversed:function(Ut){if(xt!==Ut){let me=t.get("EXT_clip_control");Ut?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),xt=Ut;let Pe=Ct;Ct=null,this.setClear(Pe)}},getReversed:function(){return xt},setTest:function(Ut){Ut?vt(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(Ut){ft!==Ut&&!W&&(n.depthMask(Ut),ft=Ut)},setFunc:function(Ut){if(xt&&(Ut=V0[Ut]),Ht!==Ut){switch(Ut){case Nc:n.depthFunc(n.NEVER);break;case Uc:n.depthFunc(n.ALWAYS);break;case zc:n.depthFunc(n.LESS);break;case Pa:n.depthFunc(n.LEQUAL);break;case Fc:n.depthFunc(n.EQUAL);break;case Oc:n.depthFunc(n.GEQUAL);break;case Bc:n.depthFunc(n.GREATER);break;case Hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ht=Ut}},setLocked:function(Ut){W=Ut},setClear:function(Ut){Ct!==Ut&&(Ct=Ut,xt&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){W=!1,ft=null,Ht=null,Ct=null,xt=!1}}}function r(){let W=!1,xt=null,ft=null,Ht=null,Ct=null,Ut=null,me=null,Pe=null,At=null;return{setTest:function(ge){W||(ge?vt(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(ge){xt!==ge&&!W&&(n.stencilMask(ge),xt=ge)},setFunc:function(ge,Me,zt){(ft!==ge||Ht!==Me||Ct!==zt)&&(n.stencilFunc(ge,Me,zt),ft=ge,Ht=Me,Ct=zt)},setOp:function(ge,Me,zt){(Ut!==ge||me!==Me||Pe!==zt)&&(n.stencilOp(ge,Me,zt),Ut=ge,me=Me,Pe=zt)},setLocked:function(ge){W=ge},setClear:function(ge){At!==ge&&(n.clearStencil(ge),At=ge)},reset:function(){W=!1,xt=null,ft=null,Ht=null,Ct=null,Ut=null,me=null,Pe=null,At=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],y=null,g=!1,m=null,_=null,A=null,b=null,P=null,M=null,x=null,T=new ie(0,0,0),O=0,D=!1,G=null,R=null,F=null,L=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Z=0,tt=n.getParameter(n.VERSION);tt.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(tt)[1]),N=Z>=1):tt.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),N=Z>=2);let lt=null,ht={},Xt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),ot=new An().fromArray(Xt),mt=new An().fromArray($t);function St(W,xt,ft,Ht){let Ct=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(W,Ut),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<ft;me++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,Ht,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(xt+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Ut}let Pt={};Pt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(n.DEPTH_TEST),a.setFunc(Pa),Yt(!1),Nt(Hf),vt(n.CULL_FACE),Rt(Zs);function vt(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function st(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function ze(W,xt){return f[W]!==xt?(n.bindFramebuffer(W,xt),f[W]=xt,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xt),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xt),!0):!1}function ue(W,xt){let ft=p,Ht=!1;if(W){ft=u.get(xt),ft===void 0&&(ft=[],u.set(xt,ft));let Ct=W.textures;if(ft.length!==Ct.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,me=Ct.length;Ut<me;Ut++)ft[Ut]=n.COLOR_ATTACHMENT0+Ut;ft.length=Ct.length,Ht=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Ht=!0);Ht&&n.drawBuffers(ft)}function Se(W){return y!==W?(n.useProgram(W),y=W,!0):!1}let Te={[qs]:n.FUNC_ADD,[f0]:n.FUNC_SUBTRACT,[d0]:n.FUNC_REVERSE_SUBTRACT};Te[p0]=n.MIN,Te[m0]=n.MAX;let gt={[g0]:n.ZERO,[x0]:n.ONE,[y0]:n.SRC_COLOR,[Xf]:n.SRC_ALPHA,[E0]:n.SRC_ALPHA_SATURATE,[S0]:n.DST_COLOR,[_0]:n.DST_ALPHA,[v0]:n.ONE_MINUS_SRC_COLOR,[Yf]:n.ONE_MINUS_SRC_ALPHA,[b0]:n.ONE_MINUS_DST_COLOR,[M0]:n.ONE_MINUS_DST_ALPHA,[T0]:n.CONSTANT_COLOR,[A0]:n.ONE_MINUS_CONSTANT_COLOR,[w0]:n.CONSTANT_ALPHA,[R0]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(W,xt,ft,Ht,Ct,Ut,me,Pe,At,ge){if(W===Zs){g===!0&&(st(n.BLEND),g=!1);return}if(g===!1&&(vt(n.BLEND),g=!0),W!==u0){if(W!==m||ge!==D){if((_!==qs||P!==qs)&&(n.blendEquation(n.FUNC_ADD),_=qs,P=qs),ge)switch(W){case Ka:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gf:n.blendFunc(n.ONE,n.ONE);break;case Vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:be("WebGLState: Invalid blending: ",W);break}else switch(W){case Ka:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vf:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",W);break}A=null,b=null,M=null,x=null,T.set(0,0,0),O=0,m=W,D=ge}return}Ct=Ct||xt,Ut=Ut||ft,me=me||Ht,(xt!==_||Ct!==P)&&(n.blendEquationSeparate(Te[xt],Te[Ct]),_=xt,P=Ct),(ft!==A||Ht!==b||Ut!==M||me!==x)&&(n.blendFuncSeparate(gt[ft],gt[Ht],gt[Ut],gt[me]),A=ft,b=Ht,M=Ut,x=me),(Pe.equals(T)===!1||At!==O)&&(n.blendColor(Pe.r,Pe.g,Pe.b,At),T.copy(Pe),O=At),m=W,D=!1}function wt(W,xt){W.side===oi?st(n.CULL_FACE):vt(n.CULL_FACE);let ft=W.side===Kn;xt&&(ft=!ft),Yt(ft),W.blending===Ka&&W.transparent===!1?Rt(Zs):Rt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);let Ht=W.stencilWrite;o.setTest(Ht),Ht&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),jt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(W){G!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),G=W)}function Nt(W){W!==l0?(vt(n.CULL_FACE),W!==R&&(W===Hf?n.cullFace(n.BACK):W===c0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),R=W}function de(W){W!==F&&(N&&n.lineWidth(W),F=W)}function jt(W,xt,ft){W?(vt(n.POLYGON_OFFSET_FILL),(L!==xt||V!==ft)&&(L=xt,V=ft,a.getReversed()&&(xt=-xt,ft=-ft),n.polygonOffset(xt,ft))):st(n.POLYGON_OFFSET_FILL)}function pe(W){W?vt(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function re(W){W===void 0&&(W=n.TEXTURE0+X-1),lt!==W&&(n.activeTexture(W),lt=W)}function se(W,xt,ft){ft===void 0&&(lt===null?ft=n.TEXTURE0+X-1:ft=lt);let Ht=ht[ft];Ht===void 0&&(Ht={type:void 0,texture:void 0},ht[ft]=Ht),(Ht.type!==W||Ht.texture!==xt)&&(lt!==ft&&(n.activeTexture(ft),lt=ft),n.bindTexture(W,xt||Pt[W]),Ht.type=W,Ht.texture=xt)}function K(){let W=ht[lt];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ft(){try{n.compressedTexImage2D(...arguments)}catch(W){be("WebGLState:",W)}}function Kt(){try{n.compressedTexImage3D(...arguments)}catch(W){be("WebGLState:",W)}}function Re(){try{n.texSubImage2D(...arguments)}catch(W){be("WebGLState:",W)}}function It(){try{n.texSubImage3D(...arguments)}catch(W){be("WebGLState:",W)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(W){be("WebGLState:",W)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(W){be("WebGLState:",W)}}function ve(){try{n.texStorage2D(...arguments)}catch(W){be("WebGLState:",W)}}function z(){try{n.texStorage3D(...arguments)}catch(W){be("WebGLState:",W)}}function w(){try{n.texImage2D(...arguments)}catch(W){be("WebGLState:",W)}}function it(){try{n.texImage3D(...arguments)}catch(W){be("WebGLState:",W)}}function H(W){return d[W]!==void 0?d[W]:n.getParameter(W)}function $(W,xt){d[W]!==xt&&(n.pixelStorei(W,xt),d[W]=xt)}function Et(W){ot.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ot.copy(W))}function kt(W){mt.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),mt.copy(W))}function dt(W,xt){let ft=c.get(xt);ft===void 0&&(ft=new WeakMap,c.set(xt,ft));let Ht=ft.get(W);Ht===void 0&&(Ht=n.getUniformBlockIndex(xt,W.name),n.uniformBlockBinding(xt,Ht,Ht),ft.set(W,Ht))}function pt(W,xt,ft){let Ct=c.get(xt).get(W);l[Ct]!==ft&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ct,ft),l[Ct]=ft)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},lt=null,ht={},f={},l={},u=new WeakMap,p=[],y=null,g=!1,m=null,_=null,A=null,b=null,P=null,M=null,x=null,T=new ie(0,0,0),O=0,D=!1,G=null,R=null,F=null,L=null,V=null,ot.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:st,bindFramebuffer:ze,drawBuffers:ue,useProgram:Se,setBlending:Rt,setMaterial:wt,setFlipSided:Yt,setCullFace:Nt,setLineWidth:de,setPolygonOffset:jt,setScissorTest:pe,activeTexture:re,bindTexture:se,unbindTexture:K,compressedTexImage2D:Ft,compressedTexImage3D:Kt,texImage2D:w,texImage3D:it,pixelStorei:$,getParameter:H,updateUBOMapping:dt,uniformBlockBinding:pt,texStorage2D:ve,texStorage3D:z,texSubImage2D:Re,texSubImage3D:It,compressedTexSubImage2D:Qe,compressedTexSubImage3D:ae,scissor:Et,viewport:kt,reset:Lt}}function cS(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,y=new FinalizationRegistry(z=>p.delete(z)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,w){return g?new OffscreenCanvas(z,w):zo("canvas")}function _(z,w,it){let H=1,$=ve(z);if(($.width>it||$.height>it)&&(H=it/Math.max($.width,$.height)),H<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Et=Math.floor(H*$.width),kt=Math.floor(H*$.height);f===void 0&&(f=m(Et,kt));let dt=w?m(Et,kt):f;return dt.width=Et,dt.height=kt,dt.getContext("2d").drawImage(z,0,0,Et,kt),Ee("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Et+"x"+kt+")."),dt}else return"data"in z&&Ee("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),z;return z}function A(z){return z.generateMipmaps}function b(z){n.generateMipmap(z)}function P(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(z,w,it,H,$,Et=!1){if(z!==null){if(n[z]!==void 0)return n[z];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let kt;H&&(kt=t.get("EXT_texture_norm16"),kt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=w;if(w===n.RED&&(it===n.FLOAT&&(dt=n.R32F),it===n.HALF_FLOAT&&(dt=n.R16F),it===n.UNSIGNED_BYTE&&(dt=n.R8),it===n.UNSIGNED_SHORT&&kt&&(dt=kt.R16_EXT),it===n.SHORT&&kt&&(dt=kt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(dt=n.R8UI),it===n.UNSIGNED_SHORT&&(dt=n.R16UI),it===n.UNSIGNED_INT&&(dt=n.R32UI),it===n.BYTE&&(dt=n.R8I),it===n.SHORT&&(dt=n.R16I),it===n.INT&&(dt=n.R32I)),w===n.RG&&(it===n.FLOAT&&(dt=n.RG32F),it===n.HALF_FLOAT&&(dt=n.RG16F),it===n.UNSIGNED_BYTE&&(dt=n.RG8),it===n.UNSIGNED_SHORT&&kt&&(dt=kt.RG16_EXT),it===n.SHORT&&kt&&(dt=kt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(dt=n.RG8UI),it===n.UNSIGNED_SHORT&&(dt=n.RG16UI),it===n.UNSIGNED_INT&&(dt=n.RG32UI),it===n.BYTE&&(dt=n.RG8I),it===n.SHORT&&(dt=n.RG16I),it===n.INT&&(dt=n.RG32I)),w===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),it===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),it===n.UNSIGNED_INT&&(dt=n.RGB32UI),it===n.BYTE&&(dt=n.RGB8I),it===n.SHORT&&(dt=n.RGB16I),it===n.INT&&(dt=n.RGB32I)),w===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),it===n.UNSIGNED_INT&&(dt=n.RGBA32UI),it===n.BYTE&&(dt=n.RGBA8I),it===n.SHORT&&(dt=n.RGBA16I),it===n.INT&&(dt=n.RGBA32I)),w===n.RGB&&(it===n.UNSIGNED_SHORT&&kt&&(dt=kt.RGB16_EXT),it===n.SHORT&&kt&&(dt=kt.RGB16_SNORM_EXT),it===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),it===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),w===n.RGBA){let pt=Et?Uo:qe.getTransfer($);it===n.FLOAT&&(dt=n.RGBA32F),it===n.HALF_FLOAT&&(dt=n.RGBA16F),it===n.UNSIGNED_BYTE&&(dt=pt===cn?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT&&kt&&(dt=kt.RGBA16_EXT),it===n.SHORT&&kt&&(dt=kt.RGBA16_SNORM_EXT),it===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(z,w){let it;return z?w===null||w===tr||w===$s?it=n.DEPTH24_STENCIL8:w===Xi?it=n.DEPTH32F_STENCIL8:w===qa&&(it=n.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===tr||w===$s?it=n.DEPTH_COMPONENT24:w===Xi?it=n.DEPTH_COMPONENT32F:w===qa&&(it=n.DEPTH_COMPONENT16),it}function T(z,w){return A(z)===!0||z.isFramebufferTexture&&z.minFilter!==ti&&z.minFilter!==xi?Math.log2(Math.max(w.width,w.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?w.mipmaps.length:1}function O(z){let w=new WeakRef(z);i.get(z).__ref=w,p.add(w),y.register(z,w,w)}function D(z){let w=i.get(z).__ref;w!==void 0&&(p.delete(w),y.unregister(w))}function G(z){F(z.target)}function R(z){L(z.target)}function F(z){z.removeEventListener("dispose",G),D(z),X(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&d.delete(z)}function L(z){z.removeEventListener("dispose",R),D(z),Z(z)}function V(){for(let z of p){let w=z.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):F(w))}p.clear(),d.clear()}function X(z){let w=i.get(z);if(w.__webglInit===void 0)return;let it=z.source,H=u.get(it);if(H){let $=H[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&N(z),Object.keys(H).length===0&&u.delete(it)}i.remove(z)}function N(z){let w=i.get(z);n.deleteTexture(w.__webglTexture);let it=z.source,H=u.get(it);delete H[w.__cacheKey],a.memory.textures--}function Z(z){let w=i.get(z);w.__depthDisposeCallback&&w.__depthDisposeCallback();let it=z.depthTexture;if(it&&it.renderTarget===z&&F(it),z.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let Et=0;Et<w.__webglFramebuffer[$].length;Et++)n.deleteFramebuffer(w.__webglFramebuffer[$][Et]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=z.textures;for(let $=0,Et=H.length;$<Et;$++){let kt=i.get(H[$]);kt.__webglTexture&&(n.deleteTexture(kt.__webglTexture),a.memory.textures--),i.remove(H[$])}i.remove(z)}let tt=0;function lt(){tt=0}function ht(){return tt}function Xt(z){tt=z}function $t(){let z=tt;return z>=r.maxTextures&&Ee("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+r.maxTextures),tt+=1,z}function ot(z){let w=[];return w.push(z.wrapS),w.push(z.wrapT),w.push(z.wrapR||0),w.push(z.magFilter),w.push(z.minFilter),w.push(z.anisotropy),w.push(z.internalFormat),w.push(z.format),w.push(z.type),w.push(z.generateMipmaps),w.push(z.mipmapsAutoUpdate),w.push(z.premultiplyAlpha),w.push(z.flipY),w.push(z.unpackAlignment),w.push(z.colorSpace),w.join()}function mt(z,w){let it=i.get(z);if(z.isVideoTexture&&Qe(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&it.__version!==z.version){let H=z.image;if(H===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(it,z,w);return}}else z.isExternalTexture&&(it.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+w)}function St(z,w){let it=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){wt(it,z,w);return}else z.isExternalTexture&&(it.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+w)}function Pt(z,w){let it=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&it.__version!==z.version){wt(it,z,w);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+w)}function vt(z,w){let it=i.get(z);if(z.version>0&&it.__version!==z.version){Yt(it,z,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+w)}let st={[ka]:n.REPEAT,[br]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},ze={[ti]:n.NEAREST,[P0]:n.NEAREST_MIPMAP_NEAREST,[ul]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[vh]:n.LINEAR_MIPMAP_NEAREST,[jr]:n.LINEAR_MIPMAP_LINEAR},ue={[N0]:n.NEVER,[ld]:n.ALWAYS,[U0]:n.LESS,[ad]:n.LEQUAL,[z0]:n.EQUAL,[od]:n.GEQUAL,[F0]:n.GREATER,[O0]:n.NOTEQUAL};function Se(z,w){if(w.type===Xi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===xi||w.magFilter===vh||w.magFilter===ul||w.magFilter===jr||w.minFilter===xi||w.minFilter===vh||w.minFilter===ul||w.minFilter===jr)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,st[w.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,st[w.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,st[w.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,ze[w.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,ze[w.minFilter]),w.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,ue[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ti||w.minFilter!==ul&&w.minFilter!==jr||w.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Te(z,w){let it=!1;z.__webglInit===void 0&&(z.__webglInit=!0,w.addEventListener("dispose",G),O(w));let H=w.source,$=u.get(H);$===void 0&&($={},u.set(H,$));let Et=ot(w);if(Et!==z.__cacheKey){$[Et]===void 0&&($[Et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,it=!0),$[Et].usedTimes++;let kt=$[z.__cacheKey];kt!==void 0&&($[z.__cacheKey].usedTimes--,kt.usedTimes===0&&N(w)),z.__cacheKey=Et,z.__webglTexture=$[Et].texture}return it}function gt(z,w,it){return Math.floor(Math.floor(z/it)/w)}function Rt(z,w,it,H){let Et=z.updateRanges;if(Et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,it,H,w.data);else{Et.sort((W,xt)=>W.start-xt.start);let kt=0;for(let W=1;W<Et.length;W++){let xt=Et[kt],ft=Et[W],Ht=xt.start+xt.count,Ct=gt(ft.start,w.width,4),Ut=gt(xt.start,w.width,4);ft.start<=Ht+1&&Ct===Ut&&gt(ft.start+ft.count-1,w.width,4)===Ct?xt.count=Math.max(xt.count,ft.start+ft.count-xt.start):(++kt,Et[kt]=ft)}Et.length=kt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let W=0,xt=Et.length;W<xt;W++){let ft=Et[W],Ht=Math.floor(ft.start/4),Ct=Math.ceil(ft.count/4),Ut=Ht%w.width,me=Math.floor(Ht/w.width),Pe=Ct,At=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,me),e.texSubImage2D(n.TEXTURE_2D,0,Ut,me,Pe,At,it,H,w.data)}z.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function wt(z,w,it){let H=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(H=n.TEXTURE_3D);let $=Te(z,w),Et=w.source;e.bindTexture(H,z.__webglTexture,n.TEXTURE0+it);let kt=i.get(Et);if(Et.version!==kt.__version||$===!0){if(e.activeTexture(n.TEXTURE0+it),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let At=qe.getPrimaries(qe.workingColorSpace),ge=w.colorSpace===ts?null:qe.getPrimaries(w.colorSpace),Me=w.colorSpace===ts||At===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let pt=_(w.image,!1,r.maxTextureSize);pt=ae(w,pt);let Lt=s.convert(w.format,w.colorSpace),W=s.convert(w.type),xt=M(w.internalFormat,Lt,W,w.normalized,w.colorSpace,w.isVideoTexture);Se(H,w);let ft,Ht=w.mipmaps,Ct=w.isVideoTexture!==!0,Ut=kt.__version===void 0||$===!0,me=Et.dataReady,Pe=T(w,pt);if(w.isDepthTexture)xt=x(w.format===Qr,w.type),Ut&&(Ct?e.texStorage2D(n.TEXTURE_2D,1,xt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,xt,pt.width,pt.height,0,Lt,W,null));else if(w.isDataTexture)if(Ht.length>0){Ct&&Ut&&e.texStorage2D(n.TEXTURE_2D,Pe,xt,Ht[0].width,Ht[0].height);for(let At=0,ge=Ht.length;At<ge;At++)ft=Ht[At],Ct?me&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,ft.width,ft.height,Lt,W,ft.data):e.texImage2D(n.TEXTURE_2D,At,xt,ft.width,ft.height,0,Lt,W,ft.data);w.generateMipmaps=!1}else Ct?(Ut&&e.texStorage2D(n.TEXTURE_2D,Pe,xt,pt.width,pt.height),me&&Rt(w,pt,Lt,W)):e.texImage2D(n.TEXTURE_2D,0,xt,pt.width,pt.height,0,Lt,W,pt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ct&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,xt,Ht[0].width,Ht[0].height,pt.depth);for(let At=0,ge=Ht.length;At<ge;At++)if(ft=Ht[At],w.format!==nr)if(Lt!==null)if(Ct){if(me)if(w.layerUpdates.size>0){let Me=md(ft.width,ft.height,w.format,w.type);for(let zt of w.layerUpdates){let ln=ft.data.subarray(zt*Me/ft.data.BYTES_PER_ELEMENT,(zt+1)*Me/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,zt,ft.width,ft.height,1,Lt,ln)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,ft.width,ft.height,pt.depth,Lt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,xt,ft.width,ft.height,pt.depth,0,ft.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?me&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,ft.width,ft.height,pt.depth,Lt,W,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,xt,ft.width,ft.height,pt.depth,0,Lt,W,ft.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ct&&Ut&&e.texStorage2D(n.TEXTURE_2D,Pe,xt,Ht[0].width,Ht[0].height);for(let At=0,ge=Ht.length;At<ge;At++)ft=Ht[At],w.format!==nr?Lt!==null?Ct?me&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,ft.width,ft.height,Lt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,At,xt,ft.width,ft.height,0,ft.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?me&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,ft.width,ft.height,Lt,W,ft.data):e.texImage2D(n.TEXTURE_2D,At,xt,ft.width,ft.height,0,Lt,W,ft.data)}else if(w.isDataArrayTexture)if(Ct){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,xt,pt.width,pt.height,pt.depth),me)if(w.layerUpdates.size>0){let At=md(pt.width,pt.height,w.format,w.type);for(let ge of w.layerUpdates){let Me=pt.data.subarray(ge*At/pt.data.BYTES_PER_ELEMENT,(ge+1)*At/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,pt.width,pt.height,1,Lt,W,Me)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Lt,W,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,pt.width,pt.height,pt.depth,0,Lt,W,pt.data);else if(w.isData3DTexture)Ct?(Ut&&e.texStorage3D(n.TEXTURE_3D,Pe,xt,pt.width,pt.height,pt.depth),me&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Lt,W,pt.data)):e.texImage3D(n.TEXTURE_3D,0,xt,pt.width,pt.height,pt.depth,0,Lt,W,pt.data);else if(w.isFramebufferTexture){if(Ut)if(Ct)e.texStorage2D(n.TEXTURE_2D,Pe,xt,pt.width,pt.height);else{let At=pt.width,ge=pt.height;for(let Me=0;Me<Pe;Me++)e.texImage2D(n.TEXTURE_2D,Me,xt,At,ge,0,Lt,W,null),At>>=1,ge>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let At=n.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),pt.parentNode!==At){At.appendChild(pt),d.add(w),At.onpaint=ge=>{let Me=ge.changedElements;for(let zt of d)Me.includes(zt.image)&&(zt.needsUpdate=!0)},At.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pt);else{let Me=n.RGBA,zt=n.RGBA,ln=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,zt,ln,pt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Ct&&Ut){let At=ve(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Pe,xt,At.width,At.height)}for(let At=0,ge=Ht.length;At<ge;At++)ft=Ht[At],Ct?me&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Lt,W,ft):e.texImage2D(n.TEXTURE_2D,At,xt,Lt,W,ft);w.generateMipmaps=!1}else if(Ct){if(Ut){let At=ve(pt);e.texStorage2D(n.TEXTURE_2D,Pe,xt,At.width,At.height)}me&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,W,pt)}else e.texImage2D(n.TEXTURE_2D,0,xt,Lt,W,pt);A(w)&&w.mipmapsAutoUpdate===!0&&b(H),kt.__version=Et.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function Yt(z,w,it){if(w.image.length!==6)return;let H=Te(z,w),$=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+it);let Et=i.get($);if($.version!==Et.__version||H===!0){e.activeTexture(n.TEXTURE0+it);let kt=qe.getPrimaries(qe.workingColorSpace),dt=w.colorSpace===ts?null:qe.getPrimaries(w.colorSpace),pt=w.colorSpace===ts||kt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Lt=w.isCompressedTexture||w.image[0].isCompressedTexture,W=w.image[0]&&w.image[0].isDataTexture,xt=[];for(let zt=0;zt<6;zt++)!Lt&&!W?xt[zt]=_(w.image[zt],!0,r.maxCubemapSize):xt[zt]=W?w.image[zt].image:w.image[zt],xt[zt]=ae(w,xt[zt]);let ft=xt[0],Ht=s.convert(w.format,w.colorSpace),Ct=s.convert(w.type),Ut=M(w.internalFormat,Ht,Ct,w.normalized,w.colorSpace),me=w.isVideoTexture!==!0,Pe=Et.__version===void 0||H===!0,At=$.dataReady,ge=T(w,ft);Se(n.TEXTURE_CUBE_MAP,w);let Me;if(w.isDepthTexture){if(Ut=x(w.format===Qr,w.type),Pe)if(me)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ut,ft.width,ft.height);else for(let zt=0;zt<6;zt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,ft.width,ft.height,0,Ht,Ct,null)}else if(Lt){me&&Pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ut,ft.width,ft.height);for(let zt=0;zt<6;zt++){Me=xt[zt].mipmaps;for(let ln=0;ln<Me.length;ln++){let Ln=Me[ln];w.format!==nr?Ht!==null?me?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ln,0,0,Ln.width,Ln.height,Ht,Ln.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ln,Ut,Ln.width,Ln.height,0,Ln.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ln,0,0,Ln.width,Ln.height,Ht,Ct,Ln.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ln,Ut,Ln.width,Ln.height,0,Ht,Ct,Ln.data)}}}else{if(Me=w.mipmaps,me&&Pe){Me.length>0&&ge++;let zt=ve(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ut,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(W){me?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,xt[zt].width,xt[zt].height,Ht,Ct,xt[zt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,xt[zt].width,xt[zt].height,0,Ht,Ct,xt[zt].data);for(let ln=0;ln<Me.length;ln++){let dr=Me[ln].image[zt].image;me?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ln+1,0,0,dr.width,dr.height,Ht,Ct,dr.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ln+1,Ut,dr.width,dr.height,0,Ht,Ct,dr.data)}}else{me?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Ht,Ct,xt[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,Ht,Ct,xt[zt]);for(let ln=0;ln<Me.length;ln++){let Ln=Me[ln];me?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ln+1,0,0,Ht,Ct,Ln.image[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ln+1,Ut,Ht,Ct,Ln.image[zt])}}}A(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Et.__version=$.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function Nt(z,w,it,H,$,Et){let kt=s.convert(it.format,it.colorSpace),dt=s.convert(it.type),pt=M(it.internalFormat,kt,dt,it.normalized,it.colorSpace),Lt=i.get(w),W=i.get(it);if(W.__renderTarget=w,!Lt.__hasExternalTextures){let xt=Math.max(1,w.width>>Et),ft=Math.max(1,w.height>>Et);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,Et,pt,xt,ft,w.depth,0,kt,dt,null):e.texImage2D($,Et,pt,xt,ft,0,kt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,$,W.__webglTexture,0,Re(w)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,$,W.__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(z,w,it){if(n.bindRenderbuffer(n.RENDERBUFFER,z),w.depthBuffer){let H=w.depthTexture,$=H&&H.isDepthTexture?H.type:null,Et=x(w.stencilBuffer,$),kt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;It(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(w),Et,w.width,w.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(w),Et,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Et,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,z)}else{let H=w.textures;for(let $=0;$<H.length;$++){let Et=H[$],kt=s.convert(Et.format,Et.colorSpace),dt=s.convert(Et.type),pt=M(Et.internalFormat,kt,dt,Et.normalized,Et.colorSpace);It(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(w),pt,w.width,w.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(w),pt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(z,w,it){let H=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(w.depthTexture);$.__renderTarget=w;let Et=H?w.depthTexture.image[0]:w.depthTexture.image;(!$.__webglTexture||Et.width!==w.width||Et.height!==w.height)&&(Et.width=w.width,Et.height=w.height,w.depthTexture.needsUpdate=!0),H?vt(w.depthTexture,0):mt(w.depthTexture,0);let kt=$.__webglTexture,dt=Re(w),pt=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+it:n.TEXTURE_2D,Lt=w.depthTexture.format===Qr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zr)It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,pt,kt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,pt,kt,0);else if(w.depthTexture.format===Qr)It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,pt,kt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,pt,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(z){let w=i.get(z),it=z.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==z.depthTexture){let H=z.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),H){let $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,H.removeEventListener("dispose",$)};H.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=H}if(z.depthTexture&&!w.__autoAllocateDepthBuffer)if(it)for(let H=0;H<6;H++)jt(w.__webglFramebuffer[H],z,H);else z.texture.mipmaps.length>0?jt(w.__webglFramebuffer[0],z,0):jt(w.__webglFramebuffer,z,0);else if(it){w.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[H]),w.__webglDepthbuffer[H]===void 0)w.__webglDepthbuffer[H]=n.createRenderbuffer(),de(w.__webglDepthbuffer[H],z,!1);else{let $=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Et)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),de(w.__webglDepthbuffer,z,!1);else{let $=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function re(z,w,it){let H=i.get(z);w!==void 0&&Nt(H.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&pe(z)}function se(z){let w=z.texture,it=i.get(z),H=i.get(w);z.addEventListener("dispose",R),O(z);let $=z.textures,Et=z.isWebGLCubeRenderTarget===!0,kt=$.length>1;if(kt||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=w.version,a.memory.textures++),Et){it.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0){it.__webglFramebuffer[dt]=[];for(let pt=0;pt<w.mipmaps.length;pt++)it.__webglFramebuffer[dt][pt]=n.createFramebuffer()}else it.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(w.mipmaps.length>0){it.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)it.__webglFramebuffer[dt]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(kt)for(let dt=0,pt=$.length;dt<pt;dt++){let Lt=i.get($[dt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(z.samples>0&&It(z)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let dt=0;dt<$.length;dt++){let pt=$[dt];it.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);let Lt=s.convert(pt.format,pt.colorSpace),W=s.convert(pt.type),xt=M(pt.internalFormat,Lt,W,pt.normalized,pt.colorSpace,z.isXRRenderTarget===!0),ft=Re(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,xt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,it.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),de(it.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Et){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),Se(n.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)Nt(it.__webglFramebuffer[dt][pt],z,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,pt);else Nt(it.__webglFramebuffer[dt],z,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);A(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let dt=0,pt=$.length;dt<pt;dt++){let Lt=$[dt],W=i.get(Lt),xt=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(xt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,W.__webglTexture),Se(xt,Lt),Nt(it.__webglFramebuffer,z,Lt,n.COLOR_ATTACHMENT0+dt,xt,0),A(Lt)&&b(xt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(dt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,H.__webglTexture),Se(dt,w),w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)Nt(it.__webglFramebuffer[pt],z,w,n.COLOR_ATTACHMENT0,dt,pt);else Nt(it.__webglFramebuffer,z,w,n.COLOR_ATTACHMENT0,dt,0);A(w)?b(dt):w.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&pe(z)}function K(z){let w=z.textures;for(let it=0,H=w.length;it<H;it++){let $=w[it];if(A($)&&$.mipmapsAutoUpdate===!0){let Et=P(z),kt=i.get($).__webglTexture;e.bindTexture(Et,kt),b(Et),e.unbindTexture()}}}let Ft=[];function Kt(z){if(z.samples>0){if(It(z)===!1){let w=z.textures,it=z.width,H=z.height,$=n.COLOR_BUFFER_BIT,Et=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(z),dt=w.length>1;if(dt)for(let Lt=0;Lt<w.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Lt=0;Lt<w.length;Lt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let W=i.get(w[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,it,H,0,0,it,H,$,n.NEAREST),l===!0&&(Ft.length=0,Ft.push(n.COLOR_ATTACHMENT0+Lt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Ft.push(Et),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Lt=0;Lt<w.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let W=i.get(w[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,W,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let w=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Re(z){return Math.min(r.maxSamples,z.samples)}function It(z){let w=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Qe(z){let w=a.render.frame;h.get(z)!==w&&(h.set(z,w),z.update())}function ae(z,w){let it=z.colorSpace,H=z.format,$=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||it!==No&&it!==ts&&(qe.getTransfer(it)===cn?(H!==nr||$!==wi)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",it)),w}function ve(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=lt,this.getTextureUnits=ht,this.setTextureUnits=Xt,this.setTexture2D=mt,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=vt,this.rebindTextures=re,this.setupRenderTarget=se,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=It,this.dispose=V}function hS(n,t){function e(i,r=ts){let s,a=qe.getTransfer(r);if(i===wi)return n.UNSIGNED_BYTE;if(i===Mh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===id)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===td)return n.BYTE;if(i===ed)return n.SHORT;if(i===qa)return n.UNSIGNED_SHORT;if(i===_h)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===er)return n.HALF_FLOAT;if(i===rd)return n.ALPHA;if(i===sd)return n.RGB;if(i===nr)return n.RGBA;if(i===Zr)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===bh)return n.RED;if(i===Eh)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===Th)return n.RG_INTEGER;if(i===Ah)return n.RGBA_INTEGER;if(i===fl||i===dl||i===pl||i===ml)if(a===cn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wh||i===Rh||i===Ch||i===Ih)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ch)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ph||i===kh||i===Lh||i===Dh||i===Nh||i===gl||i===Uh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ph||i===kh)return a===cn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dh)return s.COMPRESSED_R11_EAC;if(i===Nh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===gl)return s.COMPRESSED_RG11_EAC;if(i===Uh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===Fh||i===Oh||i===Bh||i===Hh||i===Gh||i===Vh||i===Wh||i===Xh||i===Yh||i===Kh||i===Zh||i===qh||i===Jh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return a===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$h||i===jh||i===Qh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===$h)return a===cn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tu||i===eu||i===xl||i===nu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===tu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fS=`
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

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Cr({vertexShader:uS,fragmentShader:fS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Id=class extends Er{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,y=typeof XRWebGLBinding<"u",g=new Cd,m={},_=e.getContextAttributes(),A=null,b=null,P=[],M=[],x=new Tt,T=null,O=null,D=new zn;D.viewport=new An;let G=new zn;G.viewport=new An;let R=[D,G],F=new ph,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let mt=P[ot];return mt===void 0&&(mt=new za,P[ot]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(ot){let mt=P[ot];return mt===void 0&&(mt=new za,P[ot]=mt),mt.getGripSpace()},this.getHand=function(ot){let mt=P[ot];return mt===void 0&&(mt=new za,P[ot]=mt),mt.getHandSpace()};function X(ot){let mt=M.indexOf(ot.inputSource);if(mt===-1)return;let St=P[mt];St!==void 0&&(St.update(ot.inputSource,ot.frame,c||a),St.dispatchEvent({type:ot.type,data:ot.inputSource}))}function N(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",Z);for(let ot=0;ot<P.length;ot++){let mt=M[ot];mt!==null&&(M[ot]=null,P[ot].disconnect(mt))}L=null,V=null,g.reset();for(let ot in m)delete m[ot];if(t.setRenderTarget(A),u=null,f=null,d=null,r=null,b=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),O!==null){let ot=O.camera;ot.fov=O.fov,ot.zoom=O.zoom,ot.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){s=ot,i.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,i.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ot){if(r=ot,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",N),r.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?Qr:Zr,Pt=_.stencil?$s:tr);let st={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(st),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new vi(f.textureWidth,f.textureHeight,{format:nr,type:wi,depthTexture:new Jr(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new vi(u.framebufferWidth,u.framebufferHeight,{format:nr,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),$t.setContext(r),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(ot){for(let mt=0;mt<ot.removed.length;mt++){let St=ot.removed[mt],Pt=M.indexOf(St);Pt>=0&&(M[Pt]=null,P[Pt].disconnect(St))}for(let mt=0;mt<ot.added.length;mt++){let St=ot.added[mt],Pt=M.indexOf(St);if(Pt===-1){for(let st=0;st<P.length;st++)if(st>=M.length){M.push(St),Pt=st;break}else if(M[st]===null){M[st]=St,Pt=st;break}if(Pt===-1)break}let vt=P[Pt];vt&&vt.connect(St)}}function tt(ot,mt){mt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(mt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(r===null)return;let mt=ot.near,St=ot.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),F.near=G.near=D.near=mt,F.far=G.far=D.far=St,(L!==F.near||V!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,V=F.far),F.layers.mask=ot.layers.mask|6,D.layers.mask=F.layers.mask&-5,G.layers.mask=F.layers.mask&-3;let Pt=ot.parent,vt=F.cameras;tt(F,Pt);for(let st=0;st<vt.length;st++)tt(vt[st],Pt);F.projectionMatrix.copy(D.projectionMatrix),F.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&ot.isPerspectiveCamera&&(O={camera:ot,fov:ot.fov,zoom:ot.zoom}),lt(ot,F,Pt)};function lt(ot,mt,St){St===null?ot.matrix.copy(mt.matrixWorld):(ot.matrix.copy(St.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(mt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(mt.projectionMatrix),ot.projectionMatrixInverse.copy(mt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Wc*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(ot){l=ot,f!==null&&(f.fixedFoveation=ot),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ot)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ot){return m[ot]};let ht=null;function Xt(ot,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let St=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Pt=!1;St.length!==F.cameras.length&&(F.cameras.length=0,Pt=!0);for(let ue=0;ue<St.length;ue++){let Se=St[ue],Te=null;if(u!==null)Te=u.getViewport(Se);else{let Rt=d.getViewSubImage(f,Se);Te=Rt.viewport,ue===0&&(t.setRenderTargetTextures(b,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(b))}let gt=R[ue];gt===void 0&&(gt=new zn,gt.layers.enable(ue),gt.viewport=new An,R[ue]=gt),gt.matrix.fromArray(Se.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Se.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Te.x,Te.y,Te.width,Te.height),ue===0&&(F.matrix.copy(gt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pt===!0&&F.cameras.push(gt)}let vt=r.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ue=d.getDepthInformation(St[0]);ue&&ue.isValid&&ue.texture&&g.init(ue,r.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let ue=0;ue<St.length;ue++){let Se=St[ue].camera;if(Se){let Te=m[Se];Te||(Te=new Ko,m[Se]=Te);let gt=d.getCameraImage(Se);Te.sourceTexture=gt}}}}for(let St=0;St<P.length;St++){let Pt=M[St],vt=P[St];Pt!==null&&vt!==void 0&&vt.update(Pt,mt,c||a)}ht&&ht(ot,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),p=null}let $t=new bm;$t.setAnimationLoop(Xt),this.setAnimationLoop=function(ot){ht=ot},this.dispose=function(){}}},dS=new nn,Lm=new Ce;Lm.set(-1,0,0,0,1,0,0,0,1);function pS(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,fd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),A=_.envMap,b=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(dS.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function mS(n,t,e,i){let r={},s={};function a(_,A){let b=A.program;i.uniformBlockBinding(_,b,r[_.id])}function o(_,A){let b=r[_.id];b===void 0&&(p(_),b=l(_),r[_.id]=b,_.addEventListener("dispose",g));let P=A.program;i.updateUBOMapping(_,P);let M=t.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let A=n.createBuffer(),b=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,P),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=r[_.id],b=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let M=0,x=b.length;M<x;M++){let T=b[M];if(Array.isArray(T))for(let O=0,D=T.length;O<D;O++)h(T[O],M,O,P);else h(T,M,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,A,b,P){if(f(_,A,b,P)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let O=0;O<x.length;O++){let D=x[O],G=y(D,!0);d(D,_.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,A,b){typeof _=="number"||typeof _=="boolean"?A[b]=_:_.isMatrix3?(A[b]=_.elements[0],A[b+1]=_.elements[1],A[b+2]=_.elements[2],A[b+3]=0,A[b+4]=_.elements[3],A[b+5]=_.elements[4],A[b+6]=_.elements[5],A[b+7]=0,A[b+8]=_.elements[6],A[b+9]=_.elements[7],A[b+10]=_.elements[8],A[b+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-b),b):_.toArray(A,b)}function f(_,A,b,P){let M=_.value,x=A+"_"+b;if(Array.isArray(M)){P[x]===void 0&&(P[x]=[]);let T=P[x],O=!1;for(let D=0;D<M.length;D++)u(M[D],T,D)===!0&&(O=!0);return O}return u(M,P,x)}function u(_,A,b){if(A[b]===void 0)return typeof _=="number"||typeof _=="boolean"?A[b]=_:ArrayBuffer.isView(_)?A[b]=_.slice():A[b]=_.clone(),!0;{let P=A[b];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return A[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function p(_){let A=_.uniforms,b=0,P=16;for(let x=0,T=A.length;x<T;x++){let O=Array.isArray(A[x])?A[x]:[A[x]];for(let D=0,G=O.length;D<G;D++){let R=O[D],F=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(A[x])||Array.isArray(R.value),V=b;for(let N=0,Z=F.length;N<Z;N++){let tt=F[N],lt=y(tt,L),ht=b%P,Xt=ht%lt.boundary,$t=ht+Xt;b+=Xt,$t!==0&&P-$t<lt.storage&&(b+=P-$t),N===0&&(V=b),b+=lt.storage}let X=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new X((b-V)/Float32Array.BYTES_PER_ELEMENT),R.__offset=V}}let M=b%P;return M>0&&(b+=P-M),_.__size=b,_.__cache={},this}function y(_,A){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let A=_.target;A.removeEventListener("dispose",g),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var gS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pr=null;function xS(){return Pr===null&&(Pr=new Vo(gS,16,16,bs,er),Pr.name="DFG_LUT",Pr.minFilter=xi,Pr.magFilter=xi,Pr.wrapS=br,Pr.wrapT=br,Pr.generateMipmaps=!1,Pr.needsUpdate=!0),Pr}var au=class{constructor(t={}){let{canvas:e=B0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=wi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=u,g=new Set([Ah,Th,Eh]),m=new Set([wi,tr,qa,$s,Mh,Sh]),_=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},P=null,M=null,x=[],T=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,G=!1,R=null,F=null,L=null,V=null;this._outputColorSpace=ai;let X=0,N=0,Z=null,tt=-1,lt=null,ht=new An,Xt=new An,$t=null,ot=new ie(0),mt=0,St=e.width,Pt=e.height,vt=1,st=null,ze=null,ue=new An(0,0,St,Pt),Se=new An(0,0,St,Pt),Te=!1,gt=new ms,Rt=new Zc,wt=!1,Yt=!1,Nt=new nn,de=new q,jt=new An,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function se(){return Z===null?vt:1}let K=i;function Ft(C,J){return e.getContext(C,J)}let Kt,Re,It,Qe,ae,ve,z,w,it,H,$,Et,kt,dt,pt,Lt,W,xt,ft,Ht,Ct,Ut,me;try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",zt,!1),K===null){let J="webgl2";if(K=Ft(J,C),K===null)throw Ft(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(C){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),be("WebGLRenderer: "+C.message),C}function Pe(){Kt=new R_(K),Kt.init(),Ct=new hS(K,Kt),Re=new x_(K,Kt,t,Ct),It=new lS(K,Kt),Re.reversedDepthBuffer&&f&&It.buffers.depth.setReversed(!0),F=K.createFramebuffer(),L=K.createFramebuffer(),V=K.createFramebuffer(),Qe=new P_(K),ae=new ZM,ve=new cS(K,Kt,It,ae,Re,Ct,Qe),z=new w_(D),w=new Ly(K),Ut=new m_(K,w),it=new C_(K,w,Qe,Ut),H=new L_(K,it,w,Ut,Qe),xt=new k_(K,Re,ve),pt=new y_(ae),$=new KM(D,z,Kt,Re,Ut,pt),Et=new pS(D,ae),kt=new JM,dt=new nS(Kt),W=new p_(D,z,It,H,p,l),Lt=new oS(D,H,Re),me=new mS(K,Qe,Re,It),ft=new g_(K,Kt,Qe),Ht=new I_(K,Kt,Qe),Qe.programs=$.programs,D.capabilities=Re,D.extensions=Kt,D.properties=ae,D.renderLists=kt,D.shadowMap=Lt,D.state=It,D.info=Qe}y!==wi&&(O=new N_(y,e.width,e.height,o,r,s));let At=new Id(D,K);this.xr=At,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let C=Kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(C){C!==void 0&&(vt=C,this.setSize(St,Pt,!1))},this.getSize=function(C){return C.set(St,Pt)},this.setSize=function(C,J,ct=!0){if(At.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}St=C,Pt=J,e.width=Math.floor(C*vt),e.height=Math.floor(J*vt),ct===!0&&(e.style.width=C+"px",e.style.height=J+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(St*vt,Pt*vt).floor()},this.setDrawingBufferSize=function(C,J,ct){St=C,Pt=J,vt=ct,e.width=Math.floor(C*ct),e.height=Math.floor(J*ct),this.setViewport(0,0,C,J)},this.setEffects=function(C){if(y===wi){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let J=0;J<C.length;J++)if(C[J].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ht)},this.getViewport=function(C){return C.copy(ue)},this.setViewport=function(C,J,ct,rt){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,J,ct,rt),It.viewport(ht.copy(ue).multiplyScalar(se()).round())},this.getScissor=function(C){return C.copy(Se)},this.setScissor=function(C,J,ct,rt){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,J,ct,rt),It.scissor(Xt.copy(Se).multiplyScalar(se()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(C){It.setScissorTest(Te=C)},this.setOpaqueSort=function(C){st=C},this.setTransparentSort=function(C){ze=C},this.getClearColor=function(C){return C.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,ct=!0){let rt=0;if(C){let at=!1;if(Z!==null){let Gt=Z.texture.format;at=g.has(Gt)}if(at){let Gt=Z.texture.type,Qt=m.has(Gt),Vt=W.getClearColor(),Zt=W.getClearAlpha(),le=Vt.r,we=Vt.g,Ge=Vt.b;Qt?(_[0]=le,_[1]=we,_[2]=Ge,_[3]=Zt,K.clearBufferuiv(K.COLOR,0,_)):(A[0]=le,A[1]=we,A[2]=Ge,A[3]=Zt,K.clearBufferiv(K.COLOR,0,A))}else rt|=K.COLOR_BUFFER_BIT}J&&(rt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(rt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&K.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),W.dispose(),kt.dispose(),dt.dispose(),ve.dispose(),ae.dispose(),z.dispose(),H.dispose(),it.dispose(),Ut.dispose(),me.dispose(),$.dispose(),At.dispose(),At.removeEventListener("sessionstart",ql),At.removeEventListener("sessionend",Jl),pr.stop()};function ge(C){C.preventDefault(),Fo("WebGLRenderer: Context Lost."),G=!0}function Me(){Fo("WebGLRenderer: Context Restored."),G=!1;let C=Qe.autoReset,J=Lt.enabled,ct=Lt.autoUpdate,rt=Lt.needsUpdate,at=Lt.type;Pe(),Qe.autoReset=C,Lt.enabled=J,Lt.autoUpdate=ct,Lt.needsUpdate=rt,Lt.type=at}function zt(C){be("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ln(C){let J=C.target;J.removeEventListener("dispose",ln),Ln(J)}function Ln(C){dr(C),ae.remove(C)}function dr(C){let J=ae.get(C).programs;J!==void 0&&(J.forEach(function(ct){$.releaseProgram(ct)}),C.isShaderMaterial&&$.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,ct,rt,at,Gt){J===null&&(J=pe);let Qt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Vt=mo(C,J,ct,rt,at);It.setMaterial(rt,Qt);let Zt=ct.index,le=1;if(rt.wireframe===!0){if(Zt=it.getWireframeAttribute(ct),Zt===void 0)return;le=2}let we=ct.drawRange,Ge=ct.attributes.position,ee=we.start*le,Ve=(we.start+we.count)*le;Gt!==null&&(ee=Math.max(ee,Gt.start*le),Ve=Math.min(Ve,(Gt.start+Gt.count)*le)),Zt!==null?(ee=Math.max(ee,0),Ve=Math.min(Ve,Zt.count)):Ge!=null&&(ee=Math.max(ee,0),Ve=Math.min(Ve,Ge.count));let Dn=Ve-ee;if(Dn<0||Dn===1/0)return;Ut.setup(at,rt,Vt,ct,Zt);let pn,Ze=ft;if(Zt!==null&&(pn=w.get(Zt),Ze=Ht,Ze.setIndex(pn)),at.isMesh)rt.wireframe===!0?(It.setLineWidth(rt.wireframeLinewidth*se()),Ze.setMode(K.LINES)):Ze.setMode(K.TRIANGLES);else if(at.isLine){let $n=rt.linewidth;$n===void 0&&($n=1),It.setLineWidth($n*se()),at.isLineSegments?Ze.setMode(K.LINES):at.isLineLoop?Ze.setMode(K.LINE_LOOP):Ze.setMode(K.LINE_STRIP)}else at.isPoints?Ze.setMode(K.POINTS):at.isSprite&&Ze.setMode(K.TRIANGLES);if(at.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Ze.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let $n=at._multiDrawStarts,ne=at._multiDrawCounts,si=at._multiDrawCount,en=Zt?w.get(Zt).bytesPerElement:1,mr=ae.get(rt).currentProgram.getUniforms();for(let Vn=0;Vn<si;Vn++)mr.setValue(K,"_gl_DrawID",Vn),Ze.render($n[Vn]/en,ne[Vn])}else if(at.isInstancedMesh)Ze.renderInstances(ee,Dn,at.count);else if(ct.isInstancedBufferGeometry){let $n=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ne=Math.min(ct.instanceCount,$n);Ze.renderInstances(ee,Dn,ne)}else Ze.render(ee,Dn)};function Zl(C,J,ct,rt){R!==null&&C.isNodeMaterial&&R.setObject(rt,C),wt===!0&&pt.setState(C,ct,!1),C.transparent===!0&&C.side===oi&&C.forceSinglePass===!1?(C.side=Kn,C.needsUpdate=!0,Ns(C,J,rt),C.side=Ss,C.needsUpdate=!0,Ns(C,J,rt),C.side=oi):Ns(C,J,rt)}this.compile=function(C,J,ct=null){ct===null&&(ct=C),R!==null&&R.renderStart(C,J,ct),M=dt.get(ct),M.init(J),T.push(M),ct.traverseVisible(function(at){at.isLight&&at.layers.test(J.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),C!==ct&&C.traverseVisible(function(at){at.isLight&&at.layers.test(J.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),Yt=this.localClippingEnabled,wt=pt.init(this.clippingPlanes,Yt),wt===!0&&pt.setGlobalState(this.clippingPlanes,J),R!==null&&Lt.render(M.state.shadowsArray,ct,J);let rt=new Set;return C.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Gt=at.material;if(Gt)if(Array.isArray(Gt))for(let Qt=0;Qt<Gt.length;Qt++){let Vt=Gt[Qt];Zl(Vt,ct,J,at),rt.add(Vt)}else Zl(Gt,ct,J,at),rt.add(Gt)}),M=T.pop(),R!==null&&R.renderEnd(),rt},this.compileAsync=function(C,J,ct=null){let rt=this.compile(C,J,ct);return new Promise(at=>{function Gt(){if(rt.forEach(function(Qt){let Zt=ae.get(Qt).currentProgram;(Zt===void 0||Zt.isReady())&&rt.delete(Qt)}),rt.size===0){at(C);return}setTimeout(Gt,10)}Kt.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let fo=null;function Wu(C){fo&&fo(C)}function ql(){pr.stop()}function Jl(){pr.start()}let pr=new bm;pr.setAnimationLoop(Wu),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(C){fo=C,At.setAnimationLoop(C),C===null?pr.stop():pr.start()},At.addEventListener("sessionstart",ql),At.addEventListener("sessionend",Jl),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;R!==null&&R.renderStart(C,J);let ct=At.enabled===!0&&At.isPresenting===!0,rt=O!==null&&(Z===null||ct)&&O.begin(D,Z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(J),J=At.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,J,Z),M=dt.get(C,T.length),M.init(J),M.state.textureUnits=ve.getTextureUnits(),T.push(M),Nt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Rt.setFromArrayCamera(J):gt.setFromProjectionMatrix(Nt,Gi,J.reversedDepth),Yt=this.localClippingEnabled,wt=pt.init(this.clippingPlanes,Yt),P=kt.get(C,x.length),P.init(),x.push(P),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Qt=D.xr.getDepthSensingMesh();Qt!==null&&po(Qt,J,-1/0,D.sortObjects)}po(C,J,0,D.sortObjects),P.finish(),R!==null&&R.updateLights(M.state.lightsArray),D.sortObjects===!0&&P.sort(st,ze),re=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,re&&W.addToRenderList(P,C),this.info.autoReset===!0&&this.info.reset(),wt===!0&&pt.beginShadows();let at=M.state.shadowsArray;if(Lt.render(at,C,J),wt===!0&&pt.endShadows(),(rt&&O.hasRenderPass())===!1){let Qt=P.opaque,Vt=P.transmissive;if(M.setupLights(),J.isArrayCamera){let Zt=J.cameras;if(Vt.length>0)for(let le=0,we=Zt.length;le<we;le++){let Ge=Zt[le];mi(Qt,Vt,C,Ge)}re&&W.render(C);for(let le=0,we=Zt.length;le<we;le++){let Ge=Zt[le];$l(P,C,Ge,Ge.viewport)}}else Vt.length>0&&mi(Qt,Vt,C,J),re&&W.render(C),$l(P,C,J)}Z!==null&&N===0&&(ve.updateMultisampleRenderTarget(Z),ve.updateRenderTargetMipmap(Z)),rt&&O.end(D),C.isScene===!0&&C.onAfterRender(D,C,J),Ut.resetDefaultState(),tt=-1,lt=null,T.pop(),T.length>0?(M=T[T.length-1],ve.setTextureUnits(M.state.textureUnits),wt===!0&&pt.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,R!==null&&R.renderEnd()};function po(C,J,ct,rt){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Qt=J.isArrayCamera?Rt:gt;if(!C.frustumCulled||C.intersectsFrustum(Qt)){rt&&jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Nt);let Vt=H.update(C),Zt=C.material;Zt.visible&&P.push(C,Vt,Zt,ct,jt.z,null,J)}}else if(C.isMesh||C.isLine||C.isPoints){let Qt=J.isArrayCamera?Rt:gt;if(!C.frustumCulled||C.intersectsFrustum(Qt)){let Vt=H.update(C),Zt=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),jt.copy(C.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),jt.copy(Vt.boundingSphere.center)),jt.applyMatrix4(C.matrixWorld).applyMatrix4(Nt)),Array.isArray(Zt)){let le=Vt.groups;for(let we=0,Ge=le.length;we<Ge;we++){let ee=le[we],Ve=Zt[ee.materialIndex];Ve&&Ve.visible&&P.push(C,Vt,Ve,ct,jt.z,ee,J)}}else Zt.visible&&P.push(C,Vt,Zt,ct,jt.z,null,J)}}}let Gt=C.children;for(let Qt=0,Vt=Gt.length;Qt<Vt;Qt++)po(Gt[Qt],J,ct,rt)}function $l(C,J,ct,rt){let{opaque:at,transmissive:Gt,transparent:Qt}=C;M.setupLightsView(ct),wt===!0&&pt.setGlobalState(D.clippingPlanes,ct),rt&&It.viewport(ht.copy(rt)),at.length>0&&fe(at,J,ct),Gt.length>0&&fe(Gt,J,ct),Qt.length>0&&fe(Qt,J,ct),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function mi(C,J,ct,rt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[rt.id]===void 0){let ee=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[rt.id]=new vi(1,1,{generateMipmaps:!0,type:ee?er:wi,minFilter:jr,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let Gt=M.state.transmissionRenderTarget[rt.id],Qt=rt.viewport||ht;Gt.setSize(Qt.z*D.transmissionResolutionScale,Qt.w*D.transmissionResolutionScale);let Vt=D.getRenderTarget(),Zt=D.getActiveCubeFace(),le=D.getActiveMipmapLevel();D.setRenderTarget(Gt),D.getClearColor(ot),mt=D.getClearAlpha(),mt<1&&D.setClearColor(16777215,.5),D.clear(),re&&W.render(ct);let we=D.toneMapping;D.toneMapping=Ir;let Ge=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),M.setupLightsView(rt),wt===!0&&pt.setGlobalState(D.clippingPlanes,rt),fe(C,ct,rt),ve.updateMultisampleRenderTarget(Gt),ve.updateRenderTargetMipmap(Gt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ve=0,Dn=J.length;Ve<Dn;Ve++){let pn=J[Ve],{object:Ze,geometry:$n,material:ne,group:si}=pn;if(ne.side===oi&&Ze.layers.test(rt.layers)){let en=ne.side;ne.side=Kn,ne.needsUpdate=!0,Xu(Ze,ct,rt,$n,ne,si),ne.side=en,ne.needsUpdate=!0,ee=!0}}ee===!0&&(ve.updateMultisampleRenderTarget(Gt),ve.updateRenderTargetMipmap(Gt))}D.setRenderTarget(Vt,Zt,le),D.setClearColor(ot,mt),Ge!==void 0&&(rt.viewport=Ge),D.toneMapping=we}function fe(C,J,ct){let rt=J.isScene===!0?J.overrideMaterial:null;for(let at=0,Gt=C.length;at<Gt;at++){let Qt=C[at],{object:Vt,geometry:Zt,group:le}=Qt,we=Qt.material;we.allowOverride===!0&&rt!==null&&(we=rt),Vt.layers.test(ct.layers)&&Xu(Vt,J,ct,Zt,we,le)}}function Xu(C,J,ct,rt,at,Gt){R!==null&&at.isNodeMaterial&&R.setObject(C,at),C.onBeforeRender(D,J,ct,rt,at,Gt),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),at.onBeforeRender(D,J,ct,rt,C,Gt),at.transparent===!0&&at.side===oi&&at.forceSinglePass===!1?(at.side=Kn,at.needsUpdate=!0,D.renderBufferDirect(ct,J,rt,at,C,Gt),at.side=Ss,at.needsUpdate=!0,D.renderBufferDirect(ct,J,rt,at,C,Gt),at.side=oi):D.renderBufferDirect(ct,J,rt,at,C,Gt),C.onAfterRender(D,J,ct,rt,at,Gt)}function jl(C){let J=0;for(let ct of C)ct.texture!==null&&J++;return J}function Ns(C,J,ct){J.isScene!==!0&&(J=pe);let rt=ae.get(C),at=M.state.lights,Gt=M.state.shadowsArray,Qt=at.state.version,Vt=$.getParameters(C,at.state,Gt,J,ct,M.state.lightProbeGridArray),Zt=$.getProgramCacheKey(Vt),le=rt.programs;rt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?J.environment:null,rt.fog=J.fog;let we=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;rt.envMap=z.get(C.envMap||rt.environment,we),rt.envMapRotation=rt.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,le===void 0&&(C.addEventListener("dispose",ln),le=new Map,rt.programs=le,rt.programVariants=new Map);let Ge=le.get(Zt);if(Ge!==void 0){if(rt.currentProgram===Ge&&rt.lightsStateVersion===Qt)return tc(C,Vt),Ge}else Vt.uniforms=$.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,ct,Vt),C.onBeforeCompile(Vt,D),Ge=$.acquireProgram(Vt,Zt),le.set(Zt,Ge),rt.uniforms=Vt.uniforms;let ee=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=pt.uniform),tc(C,Vt),rt.needsLights=oa(C),rt.lightsStateVersion=Qt,rt.needsLights&&(ee.ambientLightColor.value=at.state.ambient,ee.lightProbe.value=at.state.probe,ee.sunLights.value=at.state.sun,ee.sunLightShadows.value=at.state.sunShadow,ee.directionalLights.value=at.state.directional,ee.directionalLightShadows.value=at.state.directionalShadow,ee.spotLights.value=at.state.spot,ee.spotLightShadows.value=at.state.spotShadow,ee.rectAreaLights.value=at.state.rectArea,ee.ltc_1.value=at.state.rectAreaLTC1,ee.ltc_2.value=at.state.rectAreaLTC2,ee.pointLights.value=at.state.point,ee.pointLightShadows.value=at.state.pointShadow,ee.hemisphereLights.value=at.state.hemi,ee.sunShadowMatrix.value=at.state.sunShadowMatrix,ee.sunShadowCascade.value=at.state.sunShadowCascade,ee.directionalShadowMatrix.value=at.state.directionalShadowMatrix,ee.spotLightMatrix.value=at.state.spotLightMatrix,ee.spotLightMap.value=at.state.spotLightMap,ee.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=jl(M.state.lightProbeGridArray),rt.currentProgram=Ge,rt.uniformsList=null,Ge}function Yu(C,J,ct,rt,at){let Gt=ae.get(C),Qt=Gt.currentProgram.id+","+rt+","+at,Vt=Gt.programVariants.get(Qt);return Vt===void 0?(Vt=Ns(C,J,ct),Gt.programVariants.set(Qt,Vt)):(Gt.currentProgram=Vt,Gt.uniformsList=null,Gt.outputColorSpace=rt,Gt.toneMapping=at),Vt}function Ql(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=Ja.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function tc(C,J){let ct=ae.get(C);ct.outputColorSpace=J.outputColorSpace,ct.batching=J.batching,ct.batchingColor=J.batchingColor,ct.instancing=J.instancing,ct.instancingColor=J.instancingColor,ct.instancingMorph=J.instancingMorph,ct.skinning=J.skinning,ct.morphTargets=J.morphTargets,ct.morphNormals=J.morphNormals,ct.morphColors=J.morphColors,ct.morphTargetsCount=J.morphTargetsCount,ct.numClippingPlanes=J.numClippingPlanes,ct.numIntersection=J.numClipIntersection,ct.vertexAlphas=J.vertexAlphas,ct.vertexTangents=J.vertexTangents,ct.toneMapping=J.toneMapping}function mo(C,J,ct,rt,at){J.isScene!==!0&&(J=pe),ve.resetTextureUnits();let Gt=J.fog,Qt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?J.environment:null,Vt=Z===null?D.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:qe.workingColorSpace,Zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,le=z.get(rt.envMap||Qt,Zt),we=rt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Ge=!!ct.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ee=!!ct.morphAttributes.position,Ve=!!ct.morphAttributes.normal,Dn=!!ct.morphAttributes.color,pn=Ir;rt.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(pn=D.toneMapping);let Ze=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,$n=Ze!==void 0?Ze.length:0,ne=ae.get(rt),si=M.state.lights;if(wt===!0&&(Yt===!0||C!==lt)){let xe=C===lt&&rt.id===tt;pt.setState(rt,C,xe)}let en=!1,mr=!1;rt.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==si.state.version||at.isBatchedMesh&&ne.batching===!1||!at.isBatchedMesh&&ne.batching===!0||at.isBatchedMesh&&ne.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ne.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ne.instancing===!1||!at.isInstancedMesh&&ne.instancing===!0||at.isSkinnedMesh&&ne.skinning===!1||!at.isSkinnedMesh&&ne.skinning===!0||at.isInstancedMesh&&ne.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ne.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ne.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ne.instancingMorph===!1&&at.morphTexture!==null||ne.envMap!==le||rt.fog===!0&&ne.fog!==Gt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==pt.numPlanes||ne.numIntersection!==pt.numIntersection)||ne.vertexAlphas!==we||ne.vertexTangents!==Ge||ne.morphTargets!==ee||ne.morphNormals!==Ve||ne.morphColors!==Dn||ne.morphTargetsCount!==$n||ne.numLightProbeGrids!==jl(M.state.lightProbeGridArray)?en=!0:(ne.outputColorSpace!==Vt||ne.toneMapping!==pn)&&(mr=!0):(en=!0,ne.__version=rt.version);let Vn=ne.currentProgram;(en===!0||mr===!0)&&(Vn=mr===!0?Yu(rt,J,at,Vt,pn):Ns(rt,J,at),R&&rt.isNodeMaterial&&R.onUpdateProgram(rt,Vn,ne));let la=!1,gr=!1,xr=!1,We=Vn.getUniforms(),vn=ne.uniforms;if(It.useProgram(Vn.program)&&(la=!0,gr=!0,xr=!0),rt.id!==tt&&(tt=rt.id,gr=!0),la||lt!==C){It.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),We.setValue(K,"projectionMatrix",C.projectionMatrix),We.setValue(K,"viewMatrix",C.matrixWorldInverse);let an=We.map.cameraPosition;an!==void 0&&an.setValue(K,de.setFromMatrixPosition(C.matrixWorld)),Re.logarithmicDepthBuffer&&We.setValue(K,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&We.setValue(K,"isOrthographic",C.isOrthographicCamera===!0),lt!==C&&(lt=C,gr=!0,xr=!0)}if(ne.needsLights&&(si.state.sunShadowMap.length>0&&We.setValue(K,"sunShadowMap",si.state.sunShadowMap,ve),si.state.directionalShadowMap.length>0&&We.setValue(K,"directionalShadowMap",si.state.directionalShadowMap,ve),si.state.spotShadowMap.length>0&&We.setValue(K,"spotShadowMap",si.state.spotShadowMap,ve),si.state.pointShadowMap.length>0&&We.setValue(K,"pointShadowMap",si.state.pointShadowMap,ve)),at.isSkinnedMesh){We.setOptional(K,at,"bindMatrix"),We.setOptional(K,at,"bindMatrixInverse");let xe=at.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),We.setValue(K,"boneTexture",xe.boneTexture,ve))}at.isBatchedMesh&&(We.setOptional(K,at,"batchingTexture"),We.setValue(K,"batchingTexture",at._matricesTexture,ve),We.setOptional(K,at,"batchingIdTexture"),We.setValue(K,"batchingIdTexture",at._indirectTexture,ve),We.setOptional(K,at,"batchingColorTexture"),at._colorsTexture!==null&&We.setValue(K,"batchingColorTexture",at._colorsTexture,ve));let Ci=ct.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&xt.update(at,ct,Vn),(gr||ne.receiveShadow!==at.receiveShadow)&&(ne.receiveShadow=at.receiveShadow,We.setValue(K,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&J.environment!==null&&(vn.envMapIntensity.value=J.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=xS()),gr){if(We.setValue(K,"toneMappingExposure",D.toneMappingExposure),ne.needsLights&&aa(vn,xr),Gt&&rt.fog===!0&&Et.refreshFogUniforms(vn,Gt),Et.refreshMaterialUniforms(vn,rt,vt,Pt,M.state.transmissionRenderTarget[C.id]),ne.needsLights&&ne.numLightProbeGrids>0){let xe=b,an=0;for(let Wn of M.state.lightProbeGridArray)Wn.texture!==null&&(xe.textures[an]=Wn.texture,xe.min[an]=Wn.boundingBox.min,xe.max[an]=Wn.boundingBox.max,xe.resolution[an]=Wn.resolution,an++);for(let Wn in xe)xe[Wn].length=an;vn.probesSH.value=xe.textures,vn.probesMin.value=xe.min,vn.probesMax.value=xe.max,vn.probesResolution.value=xe.resolution}Ja.upload(K,Ql(ne),vn,ve)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Ja.upload(K,Ql(ne),vn,ve),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&We.setValue(K,"center",at.center),We.setValue(K,"modelViewMatrix",at.modelViewMatrix),We.setValue(K,"normalMatrix",at.normalMatrix),We.setValue(K,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let xe=rt.uniformsGroups;for(let an=0,Wn=xe.length;an<Wn;an++){let ca=xe[an];me.update(ca,Vn),me.bind(ca,Vn)}}return Vn}function aa(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.sunLights.needsUpdate=J,C.sunLightShadows.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function oa(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(C,J,ct){let rt=ae.get(C);rt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ae.get(C.texture).__webglTexture=J,ae.get(C.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ct,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){let ct=ae.get(C);ct.__webglFramebuffer=J,ct.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,ct=0){Z=C,X=J,N=ct;let rt=null,at=!1,Gt=!1;if(C){let Vt=ae.get(C);if(Vt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(K.FRAMEBUFFER,Vt.__webglFramebuffer),ht.copy(C.viewport),Xt.copy(C.scissor),$t=C.scissorTest,It.viewport(ht),It.scissor(Xt),It.setScissorTest($t),tt=-1;return}else if(Vt.__webglFramebuffer===void 0)ve.setupRenderTarget(C);else if(Vt.__hasExternalTextures)ve.rebindTextures(C,ae.get(C.texture).__webglTexture,ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let we=C.depthTexture;if(Vt.__boundDepthTexture!==we){if(we!==null&&ae.has(we)&&(C.width!==we.image.width||C.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(C)}}let Zt=C.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Gt=!0);let le=ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(le[J])?rt=le[J][ct]:rt=le[J],at=!0):C.samples>0&&ve.useMultisampledRTT(C)===!1?rt=ae.get(C).__webglMultisampledFramebuffer:Array.isArray(le)?rt=le[ct]:rt=le,ht.copy(C.viewport),Xt.copy(C.scissor),$t=C.scissorTest}else ht.copy(ue).multiplyScalar(vt).floor(),Xt.copy(Se).multiplyScalar(vt).floor(),$t=Te;if(ct!==0&&(rt=F),It.bindFramebuffer(K.FRAMEBUFFER,rt)&&It.drawBuffers(C,rt),It.viewport(ht),It.scissor(Xt),It.setScissorTest($t),at){let Vt=ae.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,Vt.__webglTexture,ct)}else if(Gt){let Vt=J;for(let Zt=0;Zt<C.textures.length;Zt++){let le=ae.get(C.textures[Zt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Zt,le.__webglTexture,ct,Vt)}}else if(C!==null&&ct!==0){let Vt=ae.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Vt.__webglTexture,ct)}tt=-1};function go(C){let J=ae.get(C);return(J.__readFormat!==C.format||J.__readType!==C.type)&&(J.__readFormat=C.format,J.__readType=C.type,J.__formatReadable=Re.textureFormatReadable(C.format),J.__typeReadable=Re.textureTypeReadable(C.type)),J}this.readRenderTargetPixels=function(C,J,ct,rt,at,Gt,Qt,Vt=0){if(!(C&&C.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qt!==void 0&&(Zt=Zt[Qt],Array.isArray(Zt)&&(Zt=Zt[0])),Zt){It.bindFramebuffer(K.FRAMEBUFFER,Zt);try{let le=C.textures[Vt],we=le.format,Ge=le.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Vt);let ee=go(le);if(ee.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-rt&&ct>=0&&ct<=C.height-at&&K.readPixels(J,ct,rt,at,Ct.convert(we),Ct.convert(Ge),Gt)}finally{let le=Z!==null?ae.get(Z).__webglFramebuffer:null;It.bindFramebuffer(K.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(C,J,ct,rt,at,Gt,Qt,Vt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Qt!==void 0&&(Zt=Zt[Qt],Array.isArray(Zt)&&(Zt=Zt[0])),Zt)if(J>=0&&J<=C.width-rt&&ct>=0&&ct<=C.height-at){It.bindFramebuffer(K.FRAMEBUFFER,Zt);let le=C.textures[Vt],we=le.format,Ge=le.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Vt);let ee=go(le);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ve),K.bufferData(K.PIXEL_PACK_BUFFER,Gt.byteLength,K.STREAM_READ),K.readPixels(J,ct,rt,at,Ct.convert(we),Ct.convert(Ge),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Dn=Z!==null?ae.get(Z).__webglFramebuffer:null;It.bindFramebuffer(K.FRAMEBUFFER,Dn);let pn=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await G0(K,pn,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ve),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Gt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Ve),K.deleteSync(pn),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,ct=0){let rt=Math.pow(2,-ct),at=Math.floor(C.image.width*rt),Gt=Math.floor(C.image.height*rt),Qt=J!==null?J.x:0,Vt=J!==null?J.y:0;ve.setTexture2D(C,0),K.copyTexSubImage2D(K.TEXTURE_2D,ct,0,0,Qt,Vt,at,Gt),It.unbindTexture()},this.copyTextureToTexture=function(C,J,ct=null,rt=null,at=0,Gt=0){let Qt,Vt,Zt,le,we,Ge,ee,Ve,Dn,pn=C.isCompressedTexture?C.mipmaps[Gt]:C.image;if(ct!==null)Qt=ct.max.x-ct.min.x,Vt=ct.max.y-ct.min.y,Zt=ct.isBox3?ct.max.z-ct.min.z:1,le=ct.min.x,we=ct.min.y,Ge=ct.isBox3?ct.min.z:0;else{let We=Math.pow(2,-at);Qt=Math.floor(pn.width*We),Vt=Math.floor(pn.height*We),C.isDataArrayTexture?Zt=pn.depth:C.isData3DTexture?Zt=Math.floor(pn.depth*We):Zt=1,le=0,we=0,Ge=0}rt!==null?(ee=rt.x,Ve=rt.y,Dn=rt.z):(ee=0,Ve=0,Dn=0);let Ze=Ct.convert(J.format),$n=Ct.convert(J.type),ne;J.isData3DTexture?(ve.setTexture3D(J,0),ne=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ve.setTexture2DArray(J,0),ne=K.TEXTURE_2D_ARRAY):(ve.setTexture2D(J,0),ne=K.TEXTURE_2D),It.activeTexture(K.TEXTURE0),It.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),It.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),It.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);let si=It.getParameter(K.UNPACK_ROW_LENGTH),en=It.getParameter(K.UNPACK_IMAGE_HEIGHT),mr=It.getParameter(K.UNPACK_SKIP_PIXELS),Vn=It.getParameter(K.UNPACK_SKIP_ROWS),la=It.getParameter(K.UNPACK_SKIP_IMAGES);It.pixelStorei(K.UNPACK_ROW_LENGTH,pn.width),It.pixelStorei(K.UNPACK_IMAGE_HEIGHT,pn.height),It.pixelStorei(K.UNPACK_SKIP_PIXELS,le),It.pixelStorei(K.UNPACK_SKIP_ROWS,we),It.pixelStorei(K.UNPACK_SKIP_IMAGES,Ge);let gr=C.isDataArrayTexture||C.isData3DTexture,xr=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){let We=ae.get(C),vn=ae.get(J),Ci=ae.get(We.__renderTarget),xe=ae.get(vn.__renderTarget);It.bindFramebuffer(K.READ_FRAMEBUFFER,Ci.__webglFramebuffer),It.bindFramebuffer(K.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let an=0;an<Zt;an++)gr&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ae.get(C).__webglTexture,at,Ge+an),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ae.get(J).__webglTexture,Gt,Dn+an)),K.blitFramebuffer(le,we,le+Qt,we+Vt,ee,Ve,ee+Qt,Ve+Vt,K.DEPTH_BUFFER_BIT,K.NEAREST);It.bindFramebuffer(K.READ_FRAMEBUFFER,null),It.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(at!==0||C.isRenderTargetTexture||ae.has(C)){let We=ae.get(C),vn=ae.get(J);It.bindFramebuffer(K.READ_FRAMEBUFFER,L),It.bindFramebuffer(K.DRAW_FRAMEBUFFER,V);for(let Ci=0;Ci<Zt;Ci++)gr?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,We.__webglTexture,at,Ge+Ci):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,We.__webglTexture,at),xr?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,vn.__webglTexture,Gt,Dn+Ci):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,vn.__webglTexture,Gt),at!==0?K.blitFramebuffer(le,we,le+Qt,we+Vt,ee,Ve,ee+Qt,Ve+Vt,K.COLOR_BUFFER_BIT,K.NEAREST):xr?K.copyTexSubImage3D(ne,Gt,ee,Ve,Dn+Ci,le,we,Qt,Vt):K.copyTexSubImage2D(ne,Gt,ee,Ve,le,we,Qt,Vt);It.bindFramebuffer(K.READ_FRAMEBUFFER,null),It.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else xr?C.isDataTexture||C.isData3DTexture?K.texSubImage3D(ne,Gt,ee,Ve,Dn,Qt,Vt,Zt,Ze,$n,pn.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(ne,Gt,ee,Ve,Dn,Qt,Vt,Zt,Ze,pn.data):K.texSubImage3D(ne,Gt,ee,Ve,Dn,Qt,Vt,Zt,Ze,$n,pn):C.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Gt,ee,Ve,Qt,Vt,Ze,$n,pn.data):C.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Gt,ee,Ve,pn.width,pn.height,Ze,pn.data):K.texSubImage2D(K.TEXTURE_2D,Gt,ee,Ve,Qt,Vt,Ze,$n,pn);It.pixelStorei(K.UNPACK_ROW_LENGTH,si),It.pixelStorei(K.UNPACK_IMAGE_HEIGHT,en),It.pixelStorei(K.UNPACK_SKIP_PIXELS,mr),It.pixelStorei(K.UNPACK_SKIP_ROWS,Vn),It.pixelStorei(K.UNPACK_SKIP_IMAGES,la),Gt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&K.generateMipmap(ne),It.unbindTexture()},this.initRenderTarget=function(C){ae.get(C).__webglFramebuffer===void 0&&ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ve.setTextureCube(C,0):C.isData3DTexture?ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ve.setTexture2DArray(C,0):ve.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){X=0,N=0,Z=null,It.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var cu=class extends Ar{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Yn;t.deleteAttribute("uv");let e=new fi({side:Kn}),i=new fi,r=new ol(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ce(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Li(t,i,6),o=new En;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ce(t,Qa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ce(t,Qa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ce(t,Qa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ce(t,Qa(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ce(t,Qa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new ce(t,Qa(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Qa(n){return new _i({color:0,emissive:16777215,emissiveIntensity:n})}function to(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new _n;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in s){let d=Dm(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let y=0;y<a[h].length;++y)u.push(a[h][y][f]);let p=Dm(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Dm(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new kn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);o.setComponent(f+d,p,y)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}var bl=new q;function Yi(n,t,e,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;bl.copy(t),bl[i]=0,bl.normalize();let c=.5*a/(a+o),h=1-bl.angleTo(n)/l;return Math.sign(bl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var hu=class n extends Yn{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new q,c=new q,h=new q(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,y=new q,g=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*s,d[m+1]=h.y*Math.sign(l.y)+c.y*s,d[m+2]=h.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),u[_+0]=Yi(y,c,"z","y",s,i),u[_+1]=1-Yi(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),u[_+0]=1-Yi(y,c,"z","y",s,i),u[_+1]=1-Yi(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),u[_+0]=1-Yi(y,c,"x","z",s,t),u[_+1]=Yi(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),u[_+0]=1-Yi(y,c,"x","z",s,t),u[_+1]=1-Yi(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),u[_+0]=1-Yi(y,c,"x","y",s,t),u[_+1]=1-Yi(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),u[_+0]=Yi(y,c,"x","y",s,t),u[_+1]=1-Yi(y,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var fn=(n,t,e)=>new q(n,t,e),Jt=(n,t={})=>new fi(Object.assign({color:n,roughness:.62,metalness:0},t)),_e=(n,t,e,i=0,r=0,s=0)=>new Yn(n,t,e).translate(i,r,s),_t=(n,t,e,i=.04)=>new hu(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),ut=(n,t,e,i=16)=>new Mn(n,t,e,i);function I(n,t,e,i=0,r=0,s=0,a=0,o=0,l=0){let c=new ce(t,e);return c.position.set(i,r,s),c.rotation.set(a,o,l),n.add(c),c}function on(n){let t=new $r;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function rn(n,t,e=.05){return new Xs(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Ui(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let s=new Vs(r);return s.colorSpace=ai,s.anisotropy=4,i&&(s.wrapS=s.wrapT=ka),s}function Nm(n,t){let e=n.attributes.position,i=n.attributes.normal,r=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let a=Math.abs(i.getX(s)),o=Math.abs(i.getY(s)),l=Math.abs(i.getZ(s)),c=e.getX(s),h=e.getY(s),d=e.getZ(s),f,u;l>=a&&l>=o?(f=c,u=h):o>=a?(f=c,u=d):(f=d,u=h),r[s*2]=f*t,r[s*2+1]=u*t}return n.setAttribute("uv",new kn(r,2)),n}function De(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(t.clone().multiply(r.matrixWorld)),e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(s),r.geometry.dispose()});let i=new Bt;return e.forEach((r,s)=>{let a=to(r);s.userData.kutuUv&&Nm(a,s.userData.kutuUv);let o=new ce(a,s);o.castShadow=!s.transparent,o.receiveShadow=!s.transparent,i.add(o)}),i}function Mi(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var j={celik:Jt(7370879,{roughness:.42,metalness:.45}),koyu:Jt(3883335,{roughness:.6,metalness:.25}),siyah:Jt(1908771,{roughness:.8}),lastik:Jt(2369322,{roughness:.92}),krom:Jt(11450044,{roughness:.35,metalness:.6}),pirinc:Jt(13279562,{roughness:.42,metalness:.5}),isin:Jt(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Jt(15327156,{roughness:.35}),stop:Jt(10238768,{roughness:.4}),kirmizi:Jt(11883066),bez:Jt(8024137,{roughness:.95}),beyaz:Jt(14015198,{roughness:.5}),pervane:new wn({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})};var Um={t1:{r:["#EDF2F5","#C9D3DA","#74838E","#94A3AD"]},t2:{r:["#DDBF86","#B98F55","#6E5130","#8E6A3C"]},t3:{r:["#6E9A86","#3F6B5B","#1F3D36","#2F5348"]},t4:{r:["#7A8793","#4B5763","#252D35","#36424D"]},t5:{r:["#8C5A48","#5E3A31","#2E1D1A","#40302D"]}},zm=[null,[[-.62,-.7],[-.34,-1],[.1,-.96],[.74,-.16],[.74,.16],[.1,.96],[-.34,1],[-.62,.7]],[[-.86,-.6],[-.52,-.88],[.18,-.92],[.6,-.4],[.6,.4],[.18,.92],[-.52,.88],[-.86,.6]],[[-.56,-.5],[-.28,-.98],[.26,-.98],[.56,-.5],[.56,.5],[.26,.98],[-.28,.98],[-.56,.5]],[[-.8,-.96],[-.46,-1.14],[.3,-.84],[.82,-.2],[.82,.2],[.3,.84],[-.46,1.14],[-.8,.96]],[[-.74,-.98],[-.4,-1.2],[.3,-1.2],[.68,-.62],[.68,.62],[.3,1.2],[-.4,1.2],[-.74,.98]]],Si=Jt(12083502,{roughness:.55}),ta=Jt(13081141,{roughness:.6}),Pd=Jt(7244953,{roughness:.2,metalness:.4}),iA=Jt(9069112,{roughness:.9}),zi=Jt(13607482,{roughness:.35,metalness:.6}),Je=Math.PI,ei=[-1,1];function Fm(n,t,e){let{eg0:i,g:r,q:s,kule:a,ic:o,E:l,on:c,ar:h,yb:d,yt:f,hh:u,tw:p,th:y,e2:g,B:m,gv:_}=n,A=e||{},b=[],P=n.ex,M=l+.06+P,x=(R,F,L,V,X,N=0)=>{I(R,ut(X,X*.8,X*1.1,16),j.siyah,F,L,V,0,0,-Je/2+N),I(R,ut(X*.84,X*.84,.03,16),j.far,F+X*.56*Math.cos(N),L+X*.56*Math.sin(N),V,0,0,-Je/2+N)},T=(R,F,L,V,X,N,Z)=>{let tt=new Bt;X(tt);let lt=De(tt);return lt.position.set(F,L,V),R.add(lt),b.push([lt,N,Z||"y"]),lt},O=0;if(t===1&&(ei.forEach(R=>{A.db||I(r,rn(on([[0,0],[.7,0],[.95,.12],[1.12,.36],[1.06,.39],[.9,.18],[.68,.07],[0,.07]]),.34,.02),Si,c-.2,.04,R*(l-.95)),A.db||I(r,ut(.035,.035,.6,10),j.krom,c+.16,.34,R*(l-.95),0,0,.5),I(r,_t(1.7,.05,.12,.02),Si,-.35,f+.12,R*(l-.1)),I(r,_t(1.7,.05,.12,.02),Si,-.35,f+.12,R*(l-.26)),[-.6,.6].forEach(F=>I(r,_t(.08,.16,.4,.02),j.siyah,-.35+F,f+.08,R*(l-.18))),[0,1,2].forEach(F=>I(s,_t(.3,.035,.02,.005),j.siyah,p*(.02+F*.05),y*(.5+F*.12),R*g*(.99-F*.05),R*-.3,0,.9))}),I(s,rn(on([[0,0],[.5,0],[.32,.26],[0,.26]]),g*.9,.03),m.koyu,-p*.08,y-.02,g*.12),I(s,_t(.03,.14,g*.72,.01),Pd,p*.29,y+.13,g*.12,0,0,.6),[-.5,.5].forEach(R=>I(r,ut(.13,.13,.5,16),j.krom,h-.04,d+u*.9,R*l*.6,Je/2,0,0))),t===2){ei.forEach(V=>{for(let X=0;X<4;X++)I(r,_t(.34,.46,.17,.04),X%2?Si:m.acik,h+.6+X*.42,d+.3,V*(M+.02)),I(r,ut(.04,.04,.07,8),j.siyah,h+.7+X*.42,d+.56,V*(M+.02));I(r,_t(2.4,.05,.05,.01),j.koyu,h+1.2,d+.3,V*(M+.13)),I(r,rn(on([[0,0],[1.1,0],[.9,-.42],[.1,-.42]]),.05,.01),m.koyu,c-1.3,d-.02,V*(M+.05))});let R=-p*.72,F=y*.8,L=2.2;for(let V=0;V<6;V++){let X=.17-V*.017,N=.34;I(s,_t(N,X*2,X*2.2,.05),V%2?m.koyu:m.ana,R+Math.cos(L)*N/2,F+Math.sin(L)*N/2,0,0,0,L),I(s,ut(X*.95,X*.95,X*2.5,12),j.koyu,R,F,0,Je/2),R+=Math.cos(L)*N,F+=Math.sin(L)*N,L-=.46}I(s,new xn(.09,.34,12),j.krom,R+.12,F-.06,0,0,0,-Je/2-.5),I(s,_t(.2,.16,.26,.03),j.siyah,R-.02,F+.05,0),x(s,R+.1,F+.08,0,.07),O=1.1,I(s,ut(.15,.15,g*1.5,12),j.bez,-p*.9,.36,0,Je/2)}t===3&&(ei.forEach(R=>{I(r,new wr(.2,2.9,6,16).rotateZ(Je/2),m.acik,-.1,d+.3,R*(M+.02)),[-1.1,0,1.1].forEach(F=>I(r,ut(.212,.212,.07,18),j.koyu,-.1+F,d+.3,R*(M+.02),0,0,Je/2)),I(r,new Fn(.3,.05,8,24),j.koyu,h-.3,.62,R*l*.5,0,Je/2,0),I(r,_t(.34,.07,.07,.02),j.celik,h-.16,.62,R*l*.5),T(o,h-.3,.62,R*l*.5,F=>{I(F,ut(.06,.03,.14,12),j.pirinc,-.02,0,0,0,0,Je/2);for(let L=0;L<3;L++){let V=L*2.0944;I(F,_t(.03,.24,.13,.01),j.pirinc,0,Math.cos(V)*.14,Math.sin(V)*.14,V,.5,0)}},1,"yol");for(let F=0;F<5;F++)I(r,new xn(.06,.2,8),j.beyaz,c-.02-F*.02,d-.02,R*(.18+F*.24),0,0,Je);I(s,new Tn(.17,16,12),m.koyu,p*.36,y*.96,R*g*.5),I(s,new Tn(.1,14,10),ta,p*.42,y*1,R*g*.54)}),I(r,_t(.07,.62,2*l-.2,.03),m.koyu,c-.55,f+.1,0,0,0,.42),[-.5,0,.5].forEach(R=>I(r,_t(.05,.5,.07,.01),j.koyu,c-.49,f+.1,R*l,0,0,.42)),I(s,ut(.09,.09,1.3,14),m.koyu,-p*.5,y+.5,-g*.62),I(s,ut(.09,.09,.34,14),m.koyu,-p*.43,y+1.14,-g*.62,0,0,Je/2),I(s,new Fn(.17,.05,8,18),Si,-p*.62,y*.5,g*.7,0,Je/2,0),O=1.2),t===4&&(ei.forEach(R=>{I(s,rn(on([[-.5,0],[.5,0],[.1,.5],[-.5,.62]]),.07,.02),m.ana,-p*.42,y*.8,R*g*1,R*.5,0,0),I(s,_t(.5,.05,.09,.01),Si,-p*.44,y*.8+.5,R*(g*1+.27),R*.5,0,0),I(s,_t(.95,.36,.34,.05),m.koyu,p*0,y*.48,R*(g*1+.2)),[-.08,.08].forEach(F=>[-.08,.08].forEach(L=>{I(s,ut(.06,.06,.04,12),j.siyah,p*0+.49,y*.48+F,R*(g*1+.2)+L,0,0,Je/2),I(s,new xn(.05,.12,12),Si,p*0+.53,y*.48+F,R*(g*1+.2)+L,0,0,-Je/2)})),I(r,rn(on([[0,0],[.9,0],[.55,.42],[0,.42]]),.5,.04),m.koyu,h+.15,f-.02,R*l*.6),I(r,_t(.05,.26,.38,.02),j.siyah,h+.88,f+.16,R*l*.6,0,0,.7)}),I(s,new Tn(.34,20,14,0,7,0,1.6).scale(1.5,.75,1),Pd,p*.22,y-.02,0),I(s,_t(.95,.03,.05,.01),j.koyu,p*.22,y+.23,0),[0,1,2,3].forEach(R=>I(r,_t(.44,.05,.16,.01),ta,c-i*.5+.03,d+u*.5,(R-1.5)*.52,0,0,-Math.atan2(u,i))),O=.5),t===5&&(ei.forEach(R=>{let F=p*.4,L=y*.95,V=2.5;for(let X=0;X<5;X++){let N=.12-X*.021;I(s,ut(N*.8,N,.28,14),X>2?zi:j.koyu,F+Math.cos(V)*.13,L+Math.sin(V)*.13,R*g*.7,0,0,V-Je/2),I(s,new Tn(N*.98,12,8),X>2?zi:j.koyu,F,L,R*g*.7),F+=Math.cos(V)*.26,L+=Math.sin(V)*.26,V-=.3}for(let X=0;X<3;X++)I(s,rn(on([[-.2,0],[.22,0],[-.16,.42-X*.05]]),.09,.02),zi,-p*.2-X*.36,y*.9,R*g*.8,R*.35,0,0);I(r,rn(on([[0,0],[.75,-.1],[.95,.16],[.6,.3],[0,.42]]),.28,.05),m.koyu,c-.35,d-.32,R*(l-.62)),[.35,.6,.82].forEach((X,N)=>I(r,new xn(.065,.24,8),j.beyaz,c-.35+X,d-.02-N*.05,R*(l-.62))),x(r,c-i*.6,d+u*.72,R*l*.44,.13,.5),[0,.24].forEach(X=>{I(r,ut(.1,.1,.8,14),j.koyu,h+.26+X,f+.32,R*(l-.2)),I(r,ut(.125,.125,.12,14),zi,h+.26+X,f+.68,R*(l-.2))});for(let X=0;X<4;X++)I(r,rn(on([[-.26,0],[.26,0],[.2,-.5],[0,-.66],[-.2,-.5]]),.08,.02),X%2?m.ana:m.koyu,h+.7+X*.95,d+.12,R*(M+.1))}),I(r,ut(.08,.1,.4,12),ta,h+.5,f+.2,0),I(r,_t(1,.12,.12,.02),ta,h+.1,f+.44,0,0,0,-.35),I(r,ut(.02,.02,.5,6),j.siyah,h-.34,f+.34,0),I(r,new Fn(.08,.025,8,14,4.6),j.celik,h-.34,f+.06,0),O=.7);let D=null;if(A.db){let R=new Bt,F=2*M+.34,L=c+.62-(c-.35),V=A.db,X=[[.1,0],[.02,.3],[0,.55],[.06,.82],[.14,.98],[.2,.96],[.12,.8],[.07,.55],[.09,.3],[.18,.02]];if(I(R,rn(on(X.map(([N,Z])=>[N+.1,Z])),F,.015),V>2?m.ana:j.celik,L,-.36,0),I(R,_t(.09,.1,F,.02),j.krom,L+.22,-.34,0),ei.forEach(N=>{I(R,_t(L+.1,.13,.13,.03),m.koyu,L/2,-.06,N*(l-.62)),I(R,ut(.1,.1,.2,14),j.koyu,0,-.06,N*(l-.62),Je/2)}),[-.36,0,.36].forEach(N=>I(R,_t(.07,.8,.09,.02),m.koyu,L+.08,.08,N*F)),V>1){ei.forEach(Z=>{I(R,ut(.065,.065,.5,12),ta,L*.35,.18,Z*(l-.62),0,0,-1.1),I(R,ut(.038,.038,.55,12),j.krom,L*.66,.04,Z*(l-.62),0,0,-1.1)});let N=9;for(let Z=0;Z<N;Z++)I(R,rn(on([[0,0],[.24,-.06],[.24,-.02],[.02,.14]]),.13,.015),j.krom,L+.2,-.34,(Z/(N-1)-.5)*(F-.2));for(let Z=0;Z<6;Z++)I(R,_t(.03,.12,F/12,.005),Z%2?j.siyah:ta,L+.27,.56,(Z-2.5)*F/6)}V>2&&(ei.forEach(N=>{I(R,rn(on(X.map(([Z,tt])=>[Z+.1,tt*1.06])),.6,.015),m.koyu,L+.14,-.38,N*(F/2+.22),0,N*-.55,0),x(R,L+.16,.78,N*F*.3,.11),I(R,_t(.05,.05,.5,.01),zi,L+.3,.63,N*F*.16),I(R,rn(on([[0,0],[.5,-.05],[0,.22]]),.12,.02),zi,L+.2,.1,N*F*.26)}),I(R,_t(.05,.3,F*.5,.01),j.koyu,L+.2,.75,0),[-2,-1,0,1,2].forEach(N=>I(R,_t(.07,.22,.05,.01),j.krom,L+.21,.75,N*F*.1))),D=De(R),D.position.set(c-.35,.5,0),o.add(D)}if(A.zh){let R=A.zh,F=d+.16,L=7,V=(n.L-.9)/L;ei.forEach(N=>{let Z=N*(M+(t===2||t===3?.27:.13));if(R===1){for(let tt=0;tt<4;tt++)I(r,_t(n.L-.7,.045,.045,.01),j.celik,0,F+tt*.13,Z);for(let tt=0;tt<6;tt++)I(r,_t(.05,.5,.06,.01),j.koyu,h+.5+tt*(n.L-1)/5,F+.2,Z-N*.03)}else for(let tt=0;tt<L;tt++)for(let lt=0;lt<2;lt++){let ht=h+.45+(tt+.5)*V;I(r,_t(V-.05,.25,.13,.03),R>2&&(tt+lt)%2?m.acik:m.koyu,ht,F+.02+lt*.28,Z,N*-.12,0,0),R>2?I(r,_t(V-.16,.04,.03,.01),zi,ht,F+.02+lt*.28,Z+N*.07,N*-.12,0,0):I(r,ut(.025,.025,.03,8),j.celik,ht,F+.02+lt*.28,Z+N*.07,Je/2)}for(let tt=0;tt<2+R;tt++)I(s,_t(.28,.2,.13,.03),R>2?m.acik:m.koyu,p*.3-tt*.31,y*.36,N*(g*(t===4?.9:.86+tt*.055)+.14),0,N*(tt<1?.75:0),0)});let X=5;for(let N=0;N<X;N++)I(r,_t(.3,.11,l*.34,.03),R>2?m.acik:j.koyu,c-i*.46+.02,d+u*.46,(N-2)*l*.37,0,0,-Math.atan2(u,i));if(R>1)for(let N=0;N<7;N++)I(r,_t(.04,u*.75,.04,.01),j.celik,h-.42,d+u*.5,(N/6-.5)*l*1.7);R>1&&[.18,.82].forEach(N=>I(r,_t(.05,.05,l*1.8,.01),j.koyu,h-.42,d+u*N,0)),R>2&&(I(r,rn(on([[0,0],[.34,.16],[.24,.5],[0,.62],[-.24,.5],[-.34,.16]]),.09,.03),zi,h-.48,d+u*.2,0,0,Je/2,0),I(r,rn(on([[0,.06],[.27,.19],[.19,.46],[0,.55],[-.19,.46],[-.27,.19]]),.1,.02),m.ana,h-.5,d+u*.2,0,0,Je/2,0))}if(A.pj){let R=A.pj,F=p*.2,L=y+.2;R<3&&ei.slice(0,R).forEach(V=>{I(s,_t(.12,.3,.12,.02),j.koyu,F,L-.06,V*g*.56),x(s,F+.06,L+.14,V*g*.56,.17),I(s,_t(.2,.05,.4,.02),m.koyu,F+.04,L+.34,V*g*.56)}),R>1&&(I(s,_t(.34,.26,.34,.04),m.koyu,F-.02,L+.02,0),I(s,ut(.09,.09,.04,16),Pd,F+.17,L+.04,.07,0,0,Je/2),I(s,ut(.05,.05,.04,12),j.isin,F+.17,L+.04,-.08,0,0,Je/2)),R>2&&(I(s,_t(.12,.08,g*1.5,.02),j.koyu,F,L+.3,0),[-.62,-.22,.22,.62].forEach(V=>{x(s,F+.08,L+.44,V*g,.15),I(s,new Fn(.155,.022,8,20),zi,F+.17,L+.44,V*g,0,Je/2,0)}),ei.forEach(V=>I(s,_t(.08,.4,.08,.02),j.koyu,F,L+.1,V*g*.66))),O=Math.max(O,.8)}if(A.mt){let R=A.mt,F=d+u*.52;if(ei.forEach(L=>{let V=L*l*.68;if(I(r,ut(.1,.1,.62+R*.1,16),R>2?j.krom:j.koyu,h-.12,f+.24,V),I(r,ut(.13,.12,.12,16),R>2?zi:j.celik,h-.12,f+.52+R*.05,V),I(r,ut(.085,.085,.13,14),j.siyah,h-.12,f+.525+R*.05,V),I(r,ut(.09,.09,.36,14),R>2?j.krom:j.koyu,h+.02,f-.02,V,0,0,Je/2),R>1)for(let X=0;X<4;X++)I(r,ut(.135,.135,.025,16),j.celik,h-.12,f+.08+X*.09,V)}),R>1&&(R>2?[-.36,.36]:[0]).forEach(L=>{let V=L*l,X=R>2?.27:.32;I(r,ut(X+.07,X+.05,.3,24,1),m.koyu,h-.14,F,V,0,0,Je/2),I(r,ut(X,X,.31,24),j.siyah,h-.15,F,V,0,0,Je/2),I(r,new Fn(X+.03,.04,8,26),R>2?zi:j.celik,h-.3,F,V,0,Je/2,0),T(o,h-.31,F,V,N=>{I(N,ut(.07,.05,.08,12),j.celik,0,0,0,0,0,Je/2);for(let Z=0;Z<5;Z++){let tt=Z*1.2566;I(N,_t(.02,X*.8,X*.34,.008),j.koyu,0,Math.cos(tt)*X*.52,Math.sin(tt)*X*.52,tt,.5,0)}},1.7,"x")}),R>2){I(r,_t(.5,.2,l*.5,.05),j.krom,h+.5,f+.12,0);for(let L=0;L<6;L++)I(r,ut(.045,.045,.44,10),L%2?zi:j.krom,h+.5,f+.24,(L-2.5)*l*.17,0,0,Je/2-.5)}}if(A.rd){let R=A.rd,F=-p*.5,L=g*.66,V=y+.06;I(s,ut(.05,.08,.7+R*.12,12),j.koyu,F,V+.3,L),I(s,ut(.13,.15,.12,16),j.celik,F,V+.02,L);let X=V+.68+R*.06;T(a,F,X,L,N=>{if(I(N,ut(.09,.09,.12,14),j.siyah),R===1)I(N,_t(.12,.16,.8,.03),j.beyaz,.02,.12,0),I(N,_t(.02,.05,.7,.005),Si,.09,.12,0);else{let Z=[[.001,0],[.16,.02],[.32,.09],[.44,.2],[.46,.19],[.33,.06],[.17,-.015],[.001,-.03]].map(([tt,lt])=>new Tt(tt,lt));I(N,new Ys(Z,24),j.beyaz,.04,.34,0,0,0,-1.2),I(N,ut(.018,.018,.4,8),j.koyu,.2,.4,0,0,0,-1.2),I(N,new Tn(.05,12,10),Si,.38,.47,0),I(N,_t(.1,.36,.1,.02),j.koyu,-.02,.16,0)}R>2&&(ei.forEach(Z=>{I(N,_t(.06,.44,.26,.02),m.koyu,-.06,.3,Z*.52,0,Z*.3,0);for(let tt=0;tt<3;tt++)I(N,_t(.02,.09,.2,.01),j.isin,-.02,.18+tt*.12,Z*.52,0,Z*.3,0)}),I(N,new Fn(.45,.02,8,30),zi,.11,.4,0,0,Je/2,.36))},.9,"y"),R>1&&I(s,_t(.34,.22,.3,.03),m.koyu,F+.1,V+.08,L-.36),O=Math.max(O,R>1?1.2:.95)}let G=n.kit;return G==="zincir"&&ei.forEach(R=>{for(let F=0;F<9;F++)I(r,new Fn(.1,.03,6,12),F%2?Si:j.krom,h+.3+F*(n.L-.6)/8,d+.05,R*(M+.17),F%2?Je/2:0,0,0);I(r,new Fn(.26,.05,8,18),Si,h+.5,f+.1,R*l*.5,Je/2,0,0)}),G==="filtre"&&ei.forEach(R=>{I(r,ut(.26,.26,.66,20),ta,h+.5,f+.33,R*l*.46);for(let F=0;F<5;F++)I(r,ut(.275,.275,.05,20),j.koyu,h+.5,f+.1+F*.12,R*l*.46);I(r,ut(.32,.28,.12,20),j.celik,h+.5,f+.7,R*l*.46)}),G==="snorkel"&&(I(r,ut(.12,.12,1.7,16),Si,h+.36,f+.85,l*.62),I(r,new Fn(.24,.12,10,16,Je).rotateY(Je/2),Si,h+.36,f+1.7,l*.62-.24),[.4,.9,1.4].forEach(R=>I(r,ut(.15,.15,.07,16),j.koyu,h+.36,f+R,l*.62)),ei.forEach(R=>I(r,new Fn(.3,.1,8,20),R>0?j.beyaz:Si,h-.2,d+u*.85,R*l*.62,0,Je/2,0)),O=Math.max(O,1.6)),{tepe:O,bic:D,adim(R,F){b.forEach(([L,V,X])=>{X==="y"?L.rotation.y=F*V:L.rotation.x=X==="yol"?R*1.6:F*V})}}}function Om(n,t,e,i,r){let s=n.length,a=[0],o=0;for(let f=0;f<s;f++){let u=n[f],p=n[(f+1)%s];o+=Math.hypot(p[0]-u[0],p[1]-u[1]),a.push(o)}let l=Math.round(o/.42),c=new Bt;I(c,_t(.09,.12,t*.96,.02),r>1?j.celik:j.lastik,0,.03,0),r>1&&ei.forEach(f=>I(c,rn(on([[-.06,0],[.06,0],[0,.15]]),.06,.01),j.krom,0,.07,f*t*.32)),r>2&&I(c,_t(.1,.05,t*.3,.01),Si,0,.09,0);let h=De(c).children.map(f=>{let u=new Li(f.geometry,f.material,l*2);return u.castShadow=!1,u.receiveShadow=!0,u.frustumCulled=!1,u}),d=new En;return{L:h,adim(f){for(let u=0;u<l;u++){let p=((u/l*o-f)%o+o)%o,y=0;for(;y<s-1&&a[y+1]<p;)y++;let g=n[y],m=n[(y+1)%s],_=a[y+1]-a[y]||1,A=(p-a[y])/_,b=(m[0]-g[0])/_,P=(m[1]-g[1])/_;ei.forEach((M,x)=>{d.position.set(g[0]+b*A*_+P*.01,g[1]+P*A*_-b*.01,M*e),d.rotation.set(0,0,Math.atan2(P,b)+(i?Je:0)),d.updateMatrix(),h.forEach(T=>T.setMatrixAt(u*2+x,d.matrix))})}h.forEach(u=>{u.instanceMatrix.needsUpdate=!0})}}}var kd={};function yS(n,t){if(kd[t])return kd[t];let e=(n.BOYA[t]||Um[t]).r,i=n.rng(41+t.length*7),r=Ui(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,h=i()*256,d=16+i()*32,f=9+i()*15,u=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(y=>{o.beginPath(),o.ellipse(c+p,h+y,d,f,u,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,h+y+f*.7,d*.6,f*.9,u+1,0,7),o.fill()}))}o.globalAlpha=1},!0),s=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Jt(16777215,Object.assign({map:r},s));return a.userData.kutuUv=.42,kd[t]={ana:a,koyu:Jt(new ie(e[2]).lerp(new ie(e[1]),.35),s),acik:Jt(e[0],s)}}function vS(n,t,e){let i=[],r=n.length,s=0,a=[0];for(let u=0;u<r;u++){let p=n[u],y=n[(u+1)%r];s+=Math.hypot(y[0]-p[0],y[1]-p[1]),a.push(s)}let o=Math.round(s/.62),l=n.map((u,p)=>{let y=n[(p+r-1)%r],g=n[(p+1)%r],m=g[0]-y[0],_=g[1]-y[1],A=Math.hypot(m,_);return[_/A,-m/A]}),c=[],h=[],d=(u,p,y,g,m,_,A,b)=>{[u,p,y,u,y,g].forEach(P=>c.push(...P)),h.push(m,A,_,A,_,b,m,A,_,b,m,b)};for(let u=0;u<r;u++){let p=(u+1)%r,y=n[u],g=n[p],m=[y[0]-l[u][0]*e,y[1]-l[u][1]*e],_=[g[0]-l[p][0]*e,g[1]-l[p][1]*e],A=a[u]/s*o,b=a[u+1]/s*o,P=t/2;d([y[0],y[1],P],[g[0],g[1],P],[g[0],g[1],-P],[y[0],y[1],-P],A,b,0,1),d([m[0],m[1],-P],[_[0],_[1],-P],[_[0],_[1],P],[m[0],m[1],P],A,b,0,1),d([m[0],m[1],P],[_[0],_[1],P],[g[0],g[1],P],[y[0],y[1],P],A,b,0,.12),d([y[0],y[1],-P],[g[0],g[1],-P],[_[0],_[1],-P],[m[0],m[1],-P],A,b,0,.12)}let f=new _n;return f.setAttribute("position",new Le(c,3)),f.setAttribute("uv",new Le(h,2)),f.computeVertexNormals(),f}function uu(n,t,e,i,r,s){let a=[];for(let o=0;o<=s;o++){let l=i+(r-i)*o/s;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function Bm(n,t,e,i){let r=n.length,s=[],a=(h,d,f)=>s.push(...h,...d,...f),o=n.map(h=>[h[0],e,h[1]]),l=t.map(h=>[h[0],i,h[1]]);for(let h=0;h<r;h++){let d=(h+1)%r;a(o[h],l[d],o[d]),a(o[h],l[h],l[d]),h>0&&h<r-1&&(a(l[0],l[h+1],l[h]),a(o[0],o[h],o[h+1]))}let c=new _n;return c.setAttribute("position",new Le(s,3)),c.setAttribute("uv",new Le(new Float32Array(s.length/3*2),2)),c.computeVertexNormals(),c}var Hm={};function Ld(n,t){let e=[.95,1.4,1.25,1.05,1.65,.75][t.tp||0],i=n.GOVDE[t.gv],r=t.gv,s=t.nm||0,a=t.sl||{},o=t.tp||0,l=t.pr||{},c=yS(n,o&&t.boya==="orman"?"t"+o:t.boya),h=1/50,d=i.L*h,f=i.hh*h*[1,.82,.74,.95,.8,1.1][t.tp||0],u=i.tw*h,p=i.th*h,y=1.05+r*.075,g=new Bt,m=new Bt;m.rotation.y=Math.PI/2,m.scale.setScalar(i.s),m.position.y=l.kp?.05+l.kp*.015:0,g.add(m);let _=new Bt,A=.78,b=A+f,P=d/2,M=-d/2,x=l.kp?.05+l.kp*.05:0,T=.5+r*.02+x,O=y-T/2+.06+x;I(_,rn(on([[M+.1,.34],[P-.45,.34],[P+.05,A-.08],[P-e,b],[M+.12,b],[M-.05,A]]),2*(y-T)+.1,.03),c.ana),I(_,rn(on([[M,A-.02],[P-.05,A-.02],[P-e,b],[M+.14,b]]),2*y-.12,.06),c.ana),[-1,1].forEach(H=>{I(_,_t(d+.16,.06,T+.12,.02),c.koyu,0,A,H*O),I(_,_t(.34,.05,T+.12,.02),c.koyu,P+.18,A-.09,H*O,0,0,-.55),I(_,_t(.3,.05,T+.12,.02),c.koyu,M-.17,A-.08,H*O,0,0,.55),I(_,ut(.1,.1,.08,14),j.siyah,P-.28,A+.16,H*(y-.26),0,0,-Math.PI/2),I(_,ut(.075,.075,.1,14),j.far,P-.26,A+.16,H*(y-.26),0,0,-Math.PI/2),I(_,_t(.06,.12,.2,.02),j.stop,M-.03,A+.14,H*(y-.22)),I(_,new Fn(.09,.028,8,14),j.celik,P+.02,.46,H*(y-T-.16),0,0,0),I(_,new Fn(.09,.028,8,14),j.celik,M+.02,.5,H*(y-T-.16))});for(let H=0;H<5;H++)I(_,_t(.05,.05,y*1.15,.015),j.koyu,M+.03,A+.08+H*f*.17,0);for(let H=0;H<6;H++)I(_,_t(.07,.04,y*1.1,.015),j.koyu,M+.3+H*.12,b+.015,0);if((r>=3?[-.2,.2]:[-.32]).forEach(H=>{I(_,ut(.085,.085,.36,14),j.koyu,M-.14,A-.1,H*y,0,0,Math.PI/2),I(_,ut(.062,.062,.37,12),j.siyah,M-.145,A-.1,H*y,0,0,Math.PI/2)}),r>=2&&[-1,1].forEach(H=>{I(_,_t(.42,.24,.26,.04),c.koyu,M+.34,A+.16,H*(y-.14))}),r>=3&&[-1,1].forEach(H=>{I(_,ut(.17,.17,.62,16),c.acik,M-.2,A+f*.62,H*y*.52,Math.PI/2,0,0),[-.2,.2].forEach($=>I(_,ut(.178,.178,.04,16),j.koyu,M-.2,A+f*.62,H*y*.52+$,Math.PI/2,0,0))}),r>=5&&[-1,1].forEach(H=>{I(_,ut(.09,.09,.75,14),j.koyu,M+.2,b+.28,H*y*.72),I(_,ut(.11,.11,.1,14),j.celik,M+.2,b+.62,H*y*.72),I(_,ut(.07,.07,.11,12),j.siyah,M+.2,b+.625,H*y*.72)}),I(_,ut(.025,.025,.9,8),j.bez,-.1,b+.03,y*.8,0,0,Math.PI/2),I(_,_t(.24,.03,.17,.01),j.celik,.44,b+.03,y*.8),I(_,ut(.03,.03,1.3,8),j.koyu,-.1,b+.03,-y*.8,0,0,Math.PI/2),I(_,ut(.2,.23,.08,16),c.koyu,P-e-.11,b+.03,-y*.35),I(_,_t(.1,.09,.26,.02),j.siyah,P-e+.03,b+.05,-y*.35),r>=2){let H=r+1,$=(d-.36)/H,Et=r>=4?.44:.32;[-1,1].forEach(kt=>{for(let dt=0;dt<H;dt++){let pt=M+.18+(dt+.5)*$;I(_,_t($-.05,Et,.07,.025),c.ana,pt,A-Et/2+.02,kt*(y+.12+x)),[-1,1].forEach(Lt=>I(_,ut(.026,.026,.03,8),j.celik,pt+Lt*($/2-.09),A-.06,kt*(y+.16+x),Math.PI/2,0,0))}})}if(r>=4){[-1,1].forEach(H=>{for(let $=0;$<r+1;$++)I(_,_t(.3,.2,.12,.03),c.koyu,M+.75+$*((d-1.9)/r),A+.2,H*(y+0))});for(let H=-2;H<=2;H++)I(_,_t(.26,.1,y*.3,.03),c.koyu,P-e*.52,A+f*.56,H*y*.33,0,0,-Math.atan2(f,e))}if(r>=6&&!l.db&&!o){I(_,rn(on([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*y+.4,.02),j.celik,P,0,0);for(let H=-3;H<=3;H++)I(_,rn(on([[0,0],[.34,0],[0,.2]]),.1,.02),j.krom,P+.42,.06,H*y*.31);[-1,1].forEach(H=>I(_,_t(.5,.1,.1,.02),j.koyu,P-.02,.5,H*y*.5))}let G=.27,R=.09,F=P-.12,L=M+.12,V=A-.13,X=[...uu(F-G-.02,V-G*.86,G,Math.PI/2,-.7,6),...uu(F-.62,.12,.12,-.7,-Math.PI/2,2),...uu(L+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...uu(L+G+.02,V-G*.86,G,-Math.PI+.7,-Math.PI*1.5,6)],N=Ui(128,64,H=>{H.fillStyle="#363b3f",H.fillRect(0,0,128,64);for(let $=0;$<4;$++)H.fillStyle="#454b50",H.fillRect($*32+4,0,22,64),H.fillStyle="#4b5156",H.fillRect($*32+9,0,6,64),H.fillStyle="#31363a",H.fillRect($*32+4,18,22,4),H.fillRect($*32+4,42,22,4)},!0),Z=Jt(16777215,{map:N,roughness:.75,metalness:.2}),tt=vS(X.reverse(),T,R),lt=l.kp?Om(X,T,O,0,l.kp):null;lt&&lt.L.forEach(H=>m.add(H));let ht=to([tt.clone().translate(0,0,O),tt.translate(0,0,-O)]),Xt=new ce(ht,Z);Xt.castShadow=Xt.receiveShadow=!0,m.add(Xt);let $t=new Bt,ot=Math.min(.3,(d-1.2)/i.n*.52);I($t,ut(ot,ot,T*.86,20),j.lastik,0,0,0,Math.PI/2),I($t,ut(ot*.78,ot*.78,T*.9,20),c.koyu,0,0,0,Math.PI/2),I($t,ut(ot*.24,ot*.3,T*1.02,12),j.celik,0,0,0,Math.PI/2);for(let H=0;H<6;H++)I($t,ut(ot*.11,ot*.11,T*.94,8),j.siyah,Math.cos(H*1.047)*ot*.53,Math.sin(H*1.047)*ot*.53,0,Math.PI/2);let mt=[];for(let H=0;H<i.n;H++)[-1,1].forEach($=>mt.push([L+.62+(F-L-1.24)*H/(i.n-1),.12+ot*.86,$*O,1]));[L+G+.02,F-G-.02].forEach(H=>[-1,1].forEach($=>mt.push([H,V-G*.86,$*O,.62])));let St=De($t).children.slice().map(H=>{let $=new Li(H.geometry,H.material,mt.length);return $.castShadow=!1,$.receiveShadow=!0,m.add($),$}),Pt=new Bt;Pt.position.set(-6*h,b,0),m.add(Pt);let vt=new Bt,st=y*(r<=2?.66:.72),ze=u*.02;I(vt,ut(u*.36,u*.38,.1,28),j.koyu,0,.03,0);let ue=Fm({kit:t.kit,eg0:e,g:_,q:vt,kule:Pt,ic:m,E:y,on:P,ar:M,yb:A,yt:b,hh:f,tw:u,th:p,e2:st,B:c,gv:r,L:d,ex:x},o,l);m.add(De(_));let Se=o?zm[o].map(([H,$])=>[H*u,$*st]):r<=2?[[-u*.44,-st*.62],[-u*.2,-st*.98],[u*.2,-st*.94],[u*.47,-st*.42],[u*.47,st*.42],[u*.2,st*.94],[-u*.2,st*.98],[-u*.44,st*.62]]:r<=4?[[-u*.6,-st*.74],[-u*.3,-st*1.04],[u*.2,-st*1.02],[u*.54,-st*.44],[u*.54,st*.44],[u*.2,st*1.02],[-u*.3,st*1.04],[-u*.6,st*.74]]:[[-u*.68,-st*.86],[-u*.34,-st*1.08],[u*.16,-st*1.12],[u*.62,-st*.36],[u*.62,st*.36],[u*.16,st*1.12],[-u*.34,st*1.08],[-u*.68,st*.86]],Te=Se.map(([H,$])=>[H*.8-ze-u*.05,$*.78]),gt=Se.map(([H,$])=>[H*1.02,$*1.02]);if(I(vt,Bm(Se.map(([H,$])=>[H*.86,$*.86]),gt,.05,p*.36),c.ana),I(vt,Bm(gt,Te,p*.36,p),c.ana),I(vt,ut(.25,.28,.13,18),c.koyu,-u*.12,p+.05,-st*.34),I(vt,ut(.2,.2,.05,18),c.acik,-u*.12,p+.13,-st*.34),I(vt,_t(.18,.13,.2,.03),j.siyah,u*.12,p+.05,st*.3),r>=2){let H=-u*(r<=2?.52:r<=4?.7:.8);[.12,.3].forEach($=>I(vt,_t(.04,.04,st*1.5,.01),j.koyu,H-.12,$+.08,0)),[-1,-.33,.33,1].forEach($=>I(vt,_t(.04,.28,.04,.01),j.koyu,H-.12,.29,$*st*.74)),I(vt,ut(.12,.12,st*1.25,12),j.bez,H+.04,.3,0,Math.PI/2),[-.4,.4].forEach($=>I(vt,ut(.127,.127,.05,12),j.koyu,H+.04,.3,$*st,Math.PI/2))}r>=3&&[-1,1].forEach(H=>{for(let $=0;$<3;$++)I(vt,ut(.055,.055,.24,10),j.koyu,u*.12+$*.13,p*.55,H*(st*1),H*.9,0,-.5)}),r>=5&&!o&&!l.zh&&[-1,1].forEach(H=>{for(let $=0;$<3;$++)I(vt,_t(.3,.22,.12,.03),c.koyu,-u*.26+$*.34,p*.5,H*st*1.04,H*-.25,0,0)}),(r>=3||a.mk)&&(I(vt,ut(.012,.022,1+r*.06,6),j.siyah,-u*.46,p+.42,st*.5,0,0,.09),I(vt,ut(.05,.06,.1,10),j.koyu,-u*.42,p*.95,st*.5));let Rt=Hm[r+o]||(Hm[r+o]=Ui(128,96,H=>{H.fillStyle="rgba(244,240,228,.92)",H.font='900 84px "Arial Black",Arial,sans-serif',H.textAlign="center",H.textBaseline="middle",H.fillText(String(r+o).padStart(2,"0"),64,52)})),wt=new fi({map:Rt,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),Yt=p*.66,Nt=Math.atan2(st*.22,p*.64);[-1,1].forEach(H=>{let $=H*(st*1*(1.02-(Yt-p*.36)/(p*.64)*.24)+.03);I(vt,new Nn(p*.6,p*.45),wt,-u*.12,Yt,$,H>0?-Nt:Nt,H>0?0:Math.PI,0)}),_.clear(),I(_,_t(.06,.36,.56,.02),c.koyu,M-.06,A+f*.5,0);let de=null;if(t.pl){let H=Ui(320,84,$=>{$.fillStyle="#EDEFF0",$.fillRect(0,0,320,84),$.strokeStyle="#22282C",$.lineWidth=7,$.strokeRect(4,4,312,76),$.fillStyle="#2F5C96",$.fillRect(8,8,26,68),$.fillStyle="#22282C",$.font="900 54px Arial,sans-serif",$.textAlign="center",$.textBaseline="middle",$.fillText(t.pl,176,45,268)});de=new fi({map:H,roughness:.6}),I(_,new Nn(1.06,.28),de,M-(l.zh>1?.46:l.mt>1?.36:.12),A+(l.mt>1||l.zh>1?0:f*.5),0,0,-Math.PI/2,0)}else I(_,new Nn(.46,.34),wt,M-.096,A+f*.5,0,0,-Math.PI/2,0);m.add(_);let jt=new Bt;if(a.mk){I(vt,ut(.05,.07,.24,10),j.koyu,u*.02,p+.1,st*.02),jt.position.set(u*.02,p+.26,st*.02);let H=new Bt;I(H,_t(.46,.2,.2,.03),j.koyu),I(H,_t(.2,.2,.16,.02),j.pirinc,-.05,-.02,.18),[-.05,.05].forEach($=>I(H,ut(.026,.026,.6,10),j.celik,.5,.02,$,0,0,Math.PI/2)),I(H,_t(.09,.12,.2,.02),j.siyah,.8,.02,0),I(H,_t(.05,.34,.5,.02),c.koyu,.2,.05,0),jt.add(De(H)),Pt.add(jt)}if(a.rk){let H=new Bt;I(H,_t(.95,.5,.96,.05),c.ana),I(H,_t(.06,.52,.98,.02),j.siyah,.46,0,0),I(H,_t(.06,.52,.98,.02),c.koyu,-.46,0,0),[-.12,.12].forEach($=>[-.24,.24].forEach(Et=>{I(H,ut(.1,.1,.1,14),j.beyaz,.5,$,Et,0,0,Math.PI/2),I(H,new xn(.1,.24,14),j.kirmizi,.66,$,Et,0,0,-Math.PI/2),I(H,ut(.105,.105,.04,14),j.siyah,-.48,$,Et,0,0,Math.PI/2)})),H.position.set(-u*.42,p+.42,0),H.rotation.z=.3,vt.add(H),I(vt,_t(.24,.26,.3,.03),j.koyu,-u*.4,p+.08,0)}if(Pt.add(De(vt)),a.hv){let H=new Bt;I(H,_t(.5,.12,.5,.03),j.koyu),I(H,ut(.15,.17,.95,18),j.celik,.16,.46,0,0,0,-.35),I(H,ut(.185,.185,.12,18),j.koyu,.3,.86,0,0,0,-.35),I(H,ut(.115,.115,.13,16),j.siyah,.305,.875,0,0,0,-.35),I(H,ut(.03,.03,.7,8),j.koyu,.36,.34,.12,.2,0,.3),I(H,ut(.03,.03,.7,8),j.koyu,.36,.34,-.12,-.2,0,.3);let $=De(H);$.position.set(M+.42,b+.06,-y*.62),m.add($)}let pe=new Bt;pe.position.set(u*.26+u*.14,p*.5,0),Pt.add(pe);let re=new Bt,se=(u*.24+(58+s*4.6)*h)*(o===2?1.22:1),K=(9+s*.85)*h,Ft=s>=8,Kt=Ft?K*.4:K*.5;I(re,_t(.34,p*.5,Ft?K*2.6:K*2.1,.06),c.koyu,.06,0,0),(Ft?[-K*.62,K*.62]:[0]).forEach(H=>{if(I(re,ut(Kt*.86,Kt*1.1,se,18),j.celik,se/2,0,H,0,0,-Math.PI/2),I(re,ut(Kt*.6,Kt*.6,.02,14),j.siyah,se+.004,0,H,0,0,-Math.PI/2),s>=2&&I(re,ut(Kt*1.36,Kt*1.36,.46,18),c.ana,se*.36+.24,0,H,0,0,-Math.PI/2),s>=4&&(I(re,ut(Kt*1.55,Kt*1.55,.34,18),j.koyu,se-.16,0,H,0,0,-Math.PI/2),[-.24,-.1].forEach($=>I(re,_t(.06,Kt*1.2,Kt*3.2,.01),j.siyah,se+$,0,H)),I(re,ut(Kt*.8,Kt*.8,.03,14),j.siyah,se+.01,0,H,0,0,-Math.PI/2)),a.ry)for(let $=0;$<4;$++)I(re,ut(Kt*1.42,Kt*1.42,.08,18),j.isin,se*.36+.6+$*.17,0,H,0,0,-Math.PI/2)});let Re=De(re);pe.add(Re);let It=new nn,Qe=new Vi,ae=fn(0,0,1),ve=fn(0,0,0),z=fn(1,1,1),w=null,it={kok:g,kule:Pt,namlu:pe,olcu:{L:d*i.s,yuk:(b+p)*i.s,en:(y+.15)*i.s,tepe:(b+p+Math.max(ue.tepe,a.rk?.75:a.mk?.4:.2))*i.s,bic:l.db?(P+.85)*i.s:0},bic:ue.bic,uz:se,goz:fn(u*.34,p+.62,0),icGor(H,$){Pt.children.forEach(Et=>{Et!==pe&&(Et.visible=!H)}),H&&!w&&(w=new ce(new Mn(.07,.1,se,14).rotateZ(-Math.PI/2).translate(se/2,0,0),new fi({color:7239549,roughness:.7})),pe.add(w)),w&&w.material.color.set($?11845316:7239549),pe.children.forEach(Et=>{Et.visible=Et===w?!!H:!H})},guncelle(H,$,Et){ue.adim(H,Et),lt&&lt.adim(H/i.s),N.offset.x=H/i.s/.62%1,Qe.setFromAxisAngle(ae,-H/i.s/ot),mt.forEach(([kt,dt,pt,Lt],W)=>{It.compose(ve.set(kt,dt,pt),Qe,z.set(Lt,Lt,1)),St.forEach(xt=>xt.setMatrixAt(W,It))}),St.forEach(kt=>{kt.instanceMatrix.needsUpdate=!0}),Re.position.x=-$,jt.rotation.z=pe.rotation.z*.9},ucu(H){return g.updateMatrixWorld(!0),pe.localToWorld(H.set(se+.08,0,0))},mili(H){return g.updateMatrixWorld(!0),pe.getWorldPosition(H)},mkUcu(H){return jt.localToWorld(H.set(.8,0,0))},rkUcu(H){return Pt.localToWorld(H.set(-u*.3,p+.7,0))},hvUcu(H){return m.localToWorld(H.set(M+.7,b+1,-y*.62))},at(){Mi(g),Z.dispose(),N.dispose(),wt.dispose(),de&&(de.map.dispose(),de.dispose())}};return it.guncelle(0,0,0),it}var _S=Jt(3817800,{roughness:.5,metalness:.25}),MS=Jt(5860165,{roughness:.6}),Nd=Jt(12083502,{roughness:.6}),Gm=Jt(2372412,{roughness:.2,metalness:.3}),Dd=Jt(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),SS=new _i({color:2764595});function bS(n,t){let e=new Bt,i=new Bt,r=[],s=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?MS:_S,l=null;I(i,_t(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),I(i,_t(.26,.1,.46,.04),j.celik,0,.13,.04),I(i,_t(.3,.13,.16,.05),Gm,0,.02,-.4),I(i,_t(.05,.05,.1,.01),j.stop,0,.06,.42),I(i,ut(.012,.012,.3,6),j.siyah,.09,.28,.2);for(let c=0;c<s;c++){let h=(c+.5)*Math.PI*2/s,d=Math.sin(h)*a,f=Math.cos(h)*a;I(i,_t(.07,.06,a,.02),c%2?j.siyah:o,d/2,.03,f/2,0,h,0),I(i,ut(.055,.075,.16,12),j.celik,d,.08,f),I(i,ut(.078,.078,.03,12),c%2?Nd:j.koyu,d,.02,f);let u=new Bt;I(u,new gs(.33,22),j.pervane,0,0,0,-Math.PI/2),I(u,_t(.6,.012,.05,.005),SS),I(u,ut(.03,.03,.05,8),j.krom),u.position.set(d,.19,f),u.userData.y=c%2?1:-1,e.add(u),r.push(u)}if([-1,1].forEach(c=>{I(i,ut(.018,.018,.26,6),j.siyah,c*.2,-.2,-.16,0,0,c*.3),I(i,ut(.018,.018,.26,6),j.siyah,c*.2,-.2,.18,0,0,c*.3),I(i,ut(.02,.02,.62,6),j.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")I(i,_t(.24,.1,.3,.03),j.koyu,0,-.14,0),l=Ud(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(I(i,ut(.035,.035,.5,10),j.celik,.12,-.13,-.28,Math.PI/2),I(i,_t(.14,.12,.26,.03),j.koyu,.12,-.12,-.02),I(i,new Tn(.085,14,10),Gm,-.11,-.13,-.3),t){I(i,_t(.18,.13,.34,.04),j.beyaz,0,.24,-.1),I(i,ut(.045,.06,.24,14),j.koyu,0,.24,-.36,-Math.PI/2),I(i,ut(.034,.034,.03,12),Dd,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)I(i,ut(.075,.075,.03,14),Dd,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>I(i,_t(.03,.16,.2,.01),j.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>I(i,_t(.26,.02,.18,.01),Dd,c*.3,.1,.2,0,0,c*.25))}return e.add(De(i)),e.traverse(c=>{c.isMesh&&c.material!==j.pervane&&(c.castShadow=!0)}),{g:e,perv:r,bomba:l}}function Ud(){let n=new Bt;return I(n,new Tn(.2,16,12).scale(1,1.25,1),j.koyu),I(n,ut(.205,.205,.05,16),Nd,0,.02,0),I(n,ut(.05,.12,.16,10),j.celik,0,.27,0),[0,1].forEach(t=>I(n,_t(t?.02:.3,.14,t?.3:.02,.005),Nd,0,.33,0)),De(n)}var Lr=Math.sin,Vm=(n,t)=>Math.max(-t,Math.min(t,n));function Wm(n){let t={},e=new wn({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new ce(new Mn(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),r=new ce(i.geometry,new wn({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,r.scale.set(.4,.4,1),i.add(r),n.add(i);let s=fn(0,0,0),a=fn(0,0,0);function o(p,y){[["sl",p>=0,p],["bd",!!y,0]].forEach(([g,m,_])=>{let A=t[g];if(A&&(!m||A.lz!==_)&&(A.g.parent&&A.g.parent.remove(A.g),A.g.traverse(b=>{b.isMesh&&b.geometry.dispose()}),delete t[g]),m&&!t[g]){let b=bS(g,Math.max(0,_));t[g]=Object.assign(b,{t:g,lz:_,p:fn(0,0,0),v:fn(0,0,0),a:fn(0,0,0),y:0,rx:0,rz:0,faz:g==="sl"?0:2.4}),b.bomba&&(b.bomba.visible=!0),n.add(b.g)}})}let l=p=>{Object.values(t).forEach(y=>{y.g.parent!==p&&p.add(y.g)})};function c(p,y,g){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*y*13})}function h(p,y,g){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(_=>{let A=_.t==="sl"?-1:1;_.g.position.set(A*(m.en+.75),m.tepe*.8+.5+Lr(y*1.3+_.faz)*.12,_.t==="sl"?-.6:.9),_.g.rotation.set(Lr(y*.9+_.faz)*.05,A*.12+Lr(y*.5)*.1,Lr(y*1.1+_.faz)*.05),_.g.scale.setScalar(1.05),c(_,g||.016)})}function d(p,y,g,m){p.p.set(y,g,m),p.v.set(0,0,0)}function f(p,y,g,m,_,A,b){l(n);let P=A+p.faz*3;s.set(y.x+Lr(P*1.1)*.22+Lr(P*2.3)*.08+(b||0)*.25,y.y+Lr(P*1.7)*.14,y.z+Lr(P*.9+1)*.2).sub(p.p);let M=s.length(),x=Math.min(M*2.6,m);s.multiplyScalar(M>.001?x/M:0).sub(p.v).multiplyScalar(3.4);let T=s.length();T>16&&s.multiplyScalar(16/T),p.a.lerp(s,1-Math.exp(-_*9)),p.v.addScaledVector(p.a,_),p.p.addScaledVector(p.v,_);let D=Math.atan2(-(g.x-p.p.x),-(g.z-p.p.z))-p.y;D=Math.atan2(Lr(D),Math.cos(D));let G=D*(1-Math.exp(-_*4));p.y+=G;let R=Lr(p.y),F=Math.cos(p.y),L=-(p.a.x*R+p.a.z*F),V=-(p.v.x*R+p.v.z*F),X=p.a.x*F-p.a.z*R,N=p.v.x*F-p.v.z*R;return p.rx+=(Vm(-L*.034-V*.026,.62)-p.rx)*(1-Math.exp(-_*7)),p.rz+=(Vm(-X*.034-N*.026-(b||0)*.08,.6)-p.rz)*(1-Math.exp(-_*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,_),M}function u(p,y,g,m,_){if(i.visible=_>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-y,a.y*2-g,a.z*2-m);let A=Math.hypot(y-a.x,g-a.y,m-a.z),b=.8+(p.lz||1)*.3;i.scale.set(b,b,A),e.opacity=.5*_,r.material.opacity=.6*_}return{L:t,kur:o,bag:l,evde:h,birak:d,uc:f,lazer:u,lazerKapa:()=>{i.visible=!1},namlu:(p,y)=>y.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var ES=[Jt(7241612,{roughness:.55,metalness:.25}),Jt(9071429,{roughness:.75}),Jt(6190432,{roughness:.6,metalness:.15})],TS=Jt(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),zd={};function AS(n,t){let e=n+"|"+t;if(zd[e])return zd[e];let i=ES[n%3],r=new Bt,s=new Bt,a=new Bt;return[-1,1].forEach(o=>{I(r,_t(.36,.5,1.7,.16),j.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{I(r,ut(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),I(r,ut(.07,.07,.42,10),j.celik,o*.62,.27,l,0,0,Math.PI/2)})}),I(r,_t(.95,.3,1.3,.06),j.koyu,0,.45,0),I(r,ut(.2,.26,.3,14),j.celik,0,.7,0),I(s,_t(1.35,1.25,.85,.1),i,0,1.45,-.55),I(s,_t(1.42,.12,.92,.03),j.koyu,0,2.02,-.55),I(s,_t(1.42,.12,.92,.03),j.koyu,0,.92,-.55),[-1,1].forEach(o=>{I(s,ut(.2,.2,.2,14),j.celik,o*.78,1.78,-.55,0,0,Math.PI/2),I(s,ut(.05,.05,.6,8),j.koyu,o*.42,1.75,-1.05)}),I(s,ut(.13,.16,.18,12),j.celik,0,2.15,-.55),I(s,_t(.86,.6,.66,.1),i,0,2.52,-.52),I(s,_t(.7,.24,.06,.03),j.siyah,0,2.58,-.18),[-1,1].forEach(o=>{I(s,ut(.085,.085,.05,16),TS,o*.18,2.58,-.14,Math.PI/2),I(s,_t(.08,.26,.26,.03),j.koyu,o*.47,2.52,-.52)}),I(s,ut(.018,.018,.42,6),j.siyah,.26,3,-.6),I(s,new Tn(.06,10,8),j.kirmizi,.26,3.22,-.6),I(s,_t(.36,.05,.04,.01),j.celik,0,2.33,-.18),I(s,_t(.2,.86,.24,.05),i,-.86,1.38,-.5),I(s,rn(on([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),j.celik,-.86,.86,-.5),t?(I(a,_t(.26,.26,.5,.06),i,0,0,0),I(a,ut(.17,.2,.9,16),j.celik,0,0,.6,Math.PI/2),I(a,ut(.22,.22,.12,16),j.koyu,0,0,1,Math.PI/2),I(a,ut(.15,.15,.13,14),j.siyah,0,0,1,Math.PI/2),I(a,new Tn(.24,14,10),j.pirinc,0,.26,.05)):(I(a,_t(.2,.2,.86,.05),i,0,0,.3),I(a,ut(.1,.1,.24,12),j.celik,0,0,.78)),zd[e]={alt:De(r),ust:De(s),kol:De(a)}}function El(n,t){let e=AS(n,t),i=new Bt,r=e.alt.clone(),s=e.ust.clone(),a=e.kol.clone();return a.position.set(.9,1.76,-.55),s.add(a),i.add(r,s),{g:i,alt:r,ust:s,kol:a}}function Tl(){let n=new ce(new Rr(.95,1.25,36).rotateX(-Math.PI/2),new wn({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var Dr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Xm(n,t,e){let i=new Ar,r=new zn(42,1,.3,200);i.environment=e,i.environmentIntensity=.42;let s=new _s(16777215,8091498,1.35),a=new Ms(16773852,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),a.shadow.normalBias=.05,i.add(s,a,a.target);let o=Ui(64,64,M=>{let x=M.createRadialGradient(32,32,2,32,32,31);x.addColorStop(0,"rgba(255,255,255,.95)"),x.addColorStop(.5,"rgba(255,255,255,.5)"),x.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=x,M.fillRect(0,0,64,64)}),l=[];for(let M=0;M<40;M++){let x=new Gs(new ps({map:o,transparent:!0,opacity:0,depthWrite:!1}));x.visible=!1,i.add(x),l.push({m:x,t:9})}let c=0,h=(M,x,T,O,D,G=0,R=.5,F=0)=>{let L=l[c++%40];Object.assign(L,{t:0,r:O,vx:G,vy:R,vz:F}),L.m.material.color.set(D),L.m.position.set(M,x,T),L.m.visible=!0},d=null,f=Jt(16777215,{roughness:1,vertexColors:!0}),u=Jt(8017974,{roughness:.95}),p=Jt(13213802,{roughness:.9}),y=Jt(8225414,{roughness:1,flatShading:!0});function g(M,x,T,O){I(M,ut(.14,.2,1,8),u,x,.5,T),[0,1,2].forEach(D=>I(M,new xn(1.5-D*.38,1.6,9),O?m[1]:m[0],x,1.5+D*.95,T))}let m=[Jt(5204803,{roughness:1,flatShading:!0}),Jt(12175564,{roughness:1,flatShading:!0})];function _(M,x,T,O){P();let D=M==="kp"||M==="t1",G=M==="t2",R=n.rng(x*31+M.charCodeAt(0)*7),F=new Bt,L=T.olcu;i.add(F);let V=D?12898520:G?14529416:11122877;i.background=new ie(V),i.fog=new ds(V,26,95);let X=M==="kp"?mt=>1.25*Math.exp(-((mt+15)**2)/14):()=>0,N=new Nn(130,150,40,150).rotateX(-Math.PI/2).translate(0,0,-45),Z=N.attributes.position,tt=new Float32Array(Z.count*3),lt=new ie(D?13030106:G?12947292:7635021),ht=new ie(D?11715020:G?11763021:6648127),Xt=new ie;for(let mt=0;mt<Z.count;mt++){let St=Z.getX(mt),Pt=Z.getZ(mt);Z.setY(mt,X(Pt)+Dr(12,45,Math.abs(St))*5),Xt.copy(lt).lerp(ht,.5+.5*Math.sin(St*.31+Pt*.17)*Math.sin(St*.07-Pt*.23)),tt.set([Xt.r,Xt.g,Xt.b],mt*3)}N.setAttribute("color",new kn(tt,3)),N.computeVertexNormals();let $t=new ce(N,f);$t.receiveShadow=!0,F.add($t);let ot=new Bt;for(let mt=0;mt<26;mt++){let St=(mt%2?1:-1)*(9+R()*16),Pt=12-mt*4+R()*3;if(G||R()<.25){let vt=I(ot,new Wi(.6+R()*.9,0),y,St,.3,Pt,R()*3,R()*3,0);vt.scale.y=.7}else g(ot,St,Pt,D)}if(F.add(De(ot)),d={tur:M,as:x,T,q:F,t:0,yol:0,v:0,ses:O,tepe:X,sure:5.8,es:T.kok.parent,is:0,kar:D,n:0,x:0},i.add(T.kok),T.kule.rotation.y=0,T.namlu.rotation.z=.1,M==="db"){d.kut=[];for(let mt=0;mt<2+x;mt++){let St=new Bt,Pt=.36+R()*.12,vt=4.6+R()*1.6;I(St,ut(Pt,Pt,vt,14),u,0,0,0,0,0,Math.PI/2),[-1,1].forEach(ze=>I(St,ut(Pt*.9,Pt*.9,.03,14),p,ze*vt/2,0,0,0,0,Math.PI/2));let st=De(St);st.position.set((R()-.5)*.8,Pt,-L.L/2-6-mt*2.4),F.add(st),d.kut.push({m:st,r:Pt})}}if(M==="zh"){let mt=El(1,1);mt.g.position.set(-3.5,0,-15),mt.g.rotation.y=-.2,F.add(mt.g),d.rb=mt,d.top=[]}if(M==="pj"){d.hd=[-.42,0,.42].map((St,Pt)=>{let vt=new Bt;I(vt,ut(.9,.9,.12,24),j.beyaz,0,1.7,0,Math.PI/2),I(vt,ut(.6,.6,.13,24),j.kirmizi,0,1.7,.01,Math.PI/2),I(vt,ut(.27,.27,.14,20),j.beyaz,0,1.7,.02,Math.PI/2),I(vt,_e(.14,1.6,.1),u,0,.8,-.05);let st=De(vt),ze=15+Pt*1.5;return st.position.set(-Math.sin(St)*ze,-3,-Math.cos(St)*ze),F.add(st),{m:st,a:St,g:0}});let mt=new Mn(.12,1.5+x*.35,15,24,1,!0).translate(0,-7.5,0).rotateX(Math.PI/2);d.isin=new ce(mt,new wn({color:16774095,transparent:!0,opacity:.2,depthWrite:!1,side:oi})),d.isin.position.set(T.olcu.L*.1,0,0),F.add(d.isin)}M==="rd"&&(d.hd=[[-5,-9],[4.5,-12],[-1,-16]].slice(0,x).map(([mt,St])=>{let Pt=I(F,new Wi(1.7,0),y,mt,.8,St);Pt.scale.set(1.2,.8,.8),Pt.castShadow=!0;let vt=El(mt>0?2:0,0);vt.g.position.set(mt,0,St-1.6),F.add(vt.g);let st=I(F,new xn(.34,.7,4).rotateX(Math.PI),Jt(14263083),mt,5,St-1.6);return st.scale.setScalar(.001),{o:st,u:Math.hypot(mt,St),g:0}}),d.hlk=new ce(new Rr(.94,1,64).rotateX(-Math.PI/2),new wn({color:5148579,transparent:!0,opacity:.55,depthWrite:!1})),d.hlk.position.y=.08,F.add(d.hlk),d.sure=5.4),M[0]==="t"&&(d.yol=-11,d.sure=6.6),M==="mt"&&(d.sure=5.2)}function A(M){if(!d)return!0;let x=d,T=x.T,O=T.olcu;x.t+=M;let D=x.t,G=x.tur[0]==="t",R=x.tur==="db"?2.7:x.tur==="kp"?3.9:x.tur==="mt"?1.2+Dr(.6,3,D)*(6+x.as*1.6):G?Math.min(6,Math.max(0,-x.yol)*1.6):0;x.v+=(R-x.v)*(1-Math.exp(-M*3)),x.yol+=x.v*M;let F=-x.yol,L=O.L*.4,V=x.tepe(F-L),X=x.tepe(F+L);if(T.kok.position.set(0,Math.max((V+X)/2,x.tepe(F)-.05),F),T.kok.rotation.set(Math.atan2(V-X,2*L),0,0),(x.is-=M)<0&&x.v>.6){x.is=.09;let N=x.kar?15134193:11115650;[-1,1].forEach(Z=>h(Z*O.en*.82,.3+X,F+O.L*.5,.35+x.v*.05,N,Z*.4,.5+x.v*.08,1)),x.tur==="mt"&&[-1,1].forEach(Z=>h(Z*O.en*.6,O.yuk*.78,F+O.L*.52,.3,8750986,0,1.2,1.2))}if(x.tur==="db"){let Z=F-O.bic-.1;x.kut.forEach(tt=>{let lt=tt.m,ht=Z-tt.r;lt.position.z>ht&&(lt.rotation.x-=(lt.position.z-ht)/tt.r,tt.deg||(tt.deg=1,x.ses("tik"),h(lt.position.x,.4,lt.position.z,.8,11115650)),lt.position.z=ht),tt.deg&&(Z=lt.position.z-tt.r)})}if(x.tur==="zh"){if(x.rb.kol.rotation.x=-(.2+.8*Math.max(0,Math.sin((D-.2)*3.3))),x.n<3&&D>.9+x.n*1.25){let N=I(x.q,new Tn(.42,16,12),Jt(10127978),-3.2,2.6,-14.4);N.castShadow=!0;let Z=(x.n-1)*.5,tt=O.yuk*.55,lt=F-O.L*.5,ht=.95;x.top.push({m:N,vx:(Z+3.2)/ht,vy:(tt-2.6)/ht+4.9*ht,vz:(lt+14.4)/ht,S:ht}),x.n++,x.ses("havan")}x.top.forEach(N=>{N.vy-=9.8*M,N.m.position.x+=N.vx*M,N.m.position.y+=N.vy*M,N.m.position.z+=N.vz*M,(N.S-=M)<=0&&!N.s&&(N.s=1,N.vz*=-.42,N.vx=-N.vx*.6-1.5,N.vy=4.5,x.ses("celik"),h(N.m.position.x,N.m.position.y,N.m.position.z,.5,12104872)),N.m.position.y<.42&&N.s&&(N.m.position.y=.42,N.vy=Math.abs(N.vy)*.45,N.vx*=.8,N.vz*=.8)})}if(x.tur==="pj"){let N=-.62+Dr(.4,4.6,D)*1.24;T.kule.rotation.y=N,x.isin.position.set(0,O.yuk+.35,-.6),x.isin.rotation.set(-.1,N,0),x.hd.forEach(Z=>{N>Z.a-.1&&!Z.s&&(Z.s=1,x.ses("tam")),Z.g+=((Z.s?1:0)-Z.g)*(1-Math.exp(-M*4)),Z.m.position.y=-3+3*Z.g,Z.m.rotation.y=Z.a})}if(x.tur==="rd"){let N=Dr(.4,3.8,D)*21;x.hlk.scale.set(N+.01,1,N+.01),x.hlk.material.opacity=.55*(1-Dr(15,21,N)),x.hd.forEach(Z=>{N>Z.u&&!Z.s&&(Z.s=1,x.ses("tam")),Z.g+=((Z.s?1:0)-Z.g)*(1-Math.exp(-M*5)),Z.o.scale.setScalar(Math.max(.001,Z.g)),Z.o.position.y=3.6+Math.sin(D*2)*.12,Z.o.rotation.y=D})}if(G){if(T.kule.rotation.y=Math.sin(Dr(2,5.4,D)*Math.PI*2)*.5,T.namlu.rotation.z=.08+Dr(2.2,4.2,D)*.3-Dr(4.6,5.6,D)*.2,D>4.3&&!x.ates){x.ates=1,x.gr=.32;let N=T.ucu(fn(0,0,0));for(let Z=0;Z<5;Z++)h(N.x,N.y,N.z-Z*.3,.45+Z*.1,12171700,0,.5,-2-Z);x.ses("top")}x.gr=(x.gr||0)*Math.exp(-M*9)}return T.guncelle(x.yol,x.gr||0,D),l.forEach(N=>{if(!N.m.visible)return;if(N.t+=M,N.t>1.5){N.m.visible=!1;return}N.m.position.x+=N.vx*M,N.m.position.y+=N.vy*M,N.m.position.z+=N.vz*M;let Z=N.t/1.5;N.m.scale.setScalar(N.r*(1.6+Z*3.4)),N.m.material.opacity=.6*Math.min(1,N.t*5)*(1-Z)}),D>x.sure}function b(M,x){if(!d)return;let T=d,O=T.T.olcu,D=-T.yol,G=M<x?1.55:1,F=(6.5+O.L*.95)*G;r.aspect=M/x,r.updateProjectionMatrix();let L=-.72,V=O.yuk*1.05+1.2,X=D,N=D-1.2,Z=O.yuk*.5;T.tur==="pj"||T.tur==="rd"?(L=Math.PI-.5,V=O.yuk*1.9+1.5,N=D-6,Z=1):T.tur==="zh"?(L=-1.35,V=O.yuk+1.4,N=D-1.6,F*=1.12):T.tur==="mt"?(L=2.45-Dr(0,5,T.t)*.75,N=D+.6,Z=O.yuk*.6):T.tur[0]==="t"?(L=-.9+Dr(1,6.4,T.t)*1.7,X=N=Math.min(D,3)*.6,V=O.yuk*.9+1,Z=O.yuk*.62):L=-.82+T.t*.03,r.position.set(Math.sin(L)*F,V,X-Math.cos(L)*F),r.lookAt(0,Z,N),a.target.position.set(0,0,D-3),a.position.set(-9,17,D-12),t.render(i,r)}function P(){if(!d)return;let M=d;d=null,l.forEach(x=>{x.m.visible=!1}),i.remove(M.T.kok),M.T.kok.position.set(0,0,0),M.T.kok.rotation.set(0,0,0),M.es&&M.es.add(M.T.kok),Mi(M.q)}return{basla:_,adim:A,ciz:b,bitir:P}}var ir=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function ni(n){return to(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new ie(e),r=t.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return t.setAttribute("color",new kn(s,3)),t}))}var wS=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function Ym(n,t){let e=new au({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=Ks,e.toneMapping=hl,e.toneMappingExposure=.86;let i=new Ar,r=new zn(44,1,.5,420),s=new zn(44,1,.5,420),a=new $a(e),o=a.fromScene(new cu,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new _s(16777215,8947848,1.2),c=new Ms(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new ds(16777215,40,190);let h=new _i({vertexColors:!0,flatShading:!0}),d=new _i({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],u=0,p=0,y=0,g=1,m=1;function _(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[u])),e.setSize(g,m,!1),c.castShadow=u<4}function A(v){if(p++,y+=v,p<80)return;let E=y/p;p=0,y=0,E>.026&&u<f.length-1&&(u++,_())}function b(v,E){g=v,m=E,[r,s].forEach(k=>{k.aspect=v/E,k.fov=v>=E?50:57,k.updateProjectionMatrix()}),_()}function P(v,E){let k=t.rng(E);return Ui(256,256,U=>{for(let B=0;B<4;B++){U.fillStyle=v[Math.floor(k()*3)],U.fillRect(0,B*64,256,64),U.strokeStyle="rgba(80,48,18,.3)",U.lineWidth=2;for(let et=0;et<5;et++){let nt=B*64+6+k()*52,Mt=k()*8-4;U.beginPath(),U.moveTo(0,nt),U.bezierCurveTo(80,nt+Mt,170,nt-Mt,256,nt),U.stroke()}U.fillStyle="rgba(66,38,14,.75)",U.fillRect(0,B*64,256,3),U.beginPath(),U.arc(12,B*64+32,3.4,0,7),U.arc(244,B*64+32,3.4,0,7),U.fill()}},!0)}let M={a:Jt(16777215,{map:P(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Jt(16777215,{map:P(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Jt(16777215,{map:P(["#80552C","#744A25","#8C6034"],13),roughness:.9})};M.a.userData.kutuUv=M.b.userData.kutuUv=M.k.userData.kutuUv=.42;let x=Jt(5857642,{roughness:.5,metalness:.4}),T=Jt(2365197,{roughness:1}),O=Jt(14997176,{roughness:.95,side:oi}),D=Jt(13482894,{roughness:1}),G=Jt(8226445,{roughness:.4,metalness:.5}),R=[];function F(v){let E=0;for(let k of R){let U=(v-k.z)/k.w;if(U>-.5&&U<.5){let B=Math.cos(U*Math.PI);E+=k.h*B*B}}return E}let L=v=>1-ir(26,62,v),V=null,X=null,N=null,Z=null,tt=0,lt=new ce(new Tn(330,24,16),new wn({side:Kn,fog:!1,depthWrite:!1}));lt.renderOrder=-2,i.add(lt);function ht(v,E,k,U){let B=new Li(v,E,Math.max(1,k.length)),et=new En;return B.count=k.length,k.forEach((nt,Mt)=>{et.position.set(nt[0],nt[1],nt[2]),et.rotation.set(0,nt[4]||0,0),et.scale.setScalar(nt[3]),nt[5]&&(et.scale.y*=nt[5]),et.updateMatrix(),B.setMatrixAt(Mt,et.matrix)}),B.castShadow=!!U,B.receiveShadow=!!U,B.frustumCulled=!1,V.add(B),B}function Xt(v,E,k,U,B){R=U||[],V&&(Mi(V),Mi(X)),N=wS[v];let et=N,nt=t.rng(E*313+7);V=new Bt,X=new Bt,i.add(V,X),tt=k,i.fog.color.set(et.sis),i.fog.near=45,i.fog.far=et.bitki==="us"||et.bitki==="volkan"?210:230,l.color.set(et.goge[0]),l.groundColor.set(et.goge[1]),l.intensity=et.goge[2],c.color.set(et.gunes[0]),c.intensity=et.gunes[1],lt.material.map&&lt.material.map.dispose();let Mt="#"+new ie(et.sis).getHexString();lt.material.map=Ui(512,512,(Ot,te,Ae)=>{let Fe=Ot.createLinearGradient(0,0,0,Ae);if(Fe.addColorStop(0,et.gok[0]),Fe.addColorStop(.3,et.gok[0]),Fe.addColorStop(.42,et.gok[1]),Fe.addColorStop(.495,et.gok[2]),Fe.addColorStop(.51,Mt),Fe.addColorStop(1,Mt),Ot.fillStyle=Fe,Ot.fillRect(0,0,te,Ae),et.bitki==="us"){Ot.fillStyle="rgba(215,226,242,.75)";for(let jn=0;jn<190;jn++)Ot.beginPath(),Ot.arc(nt()*te,Ae*(.1+nt()*.36),.35+nt()*.5,0,7),Ot.fill()}}),lt.material.needsUpdate=!0;let Dt=34,Wt=-(k+190),ye=new Nn(200,Dt-Wt,66,Math.round((Dt-Wt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Dt+Wt)/2),he=ye.attributes.position,Be=new Float32Array(he.count*3),ke=et.yer.map(Ot=>new ie(Ot)),Ue=new ie(et.yol),mn=new ie;for(let Ot=0;Ot<he.count;Ot++){let te=he.getX(Ot),Ae=he.getZ(Ot),Fe=Math.abs(te),jn=Math.sin(te*.19+Ae*.11)+Math.sin(te*.07-Ae*.17+2)*1.2,gn=ir(13,40,Fe)*(2.4+jn*1.7)+Math.max(0,Fe-38)*.16+(Fe>4?Math.sin(te*.9+Ae*.7)*.05:0)+F(Ae)*L(Fe);he.setY(Ot,gn),mn.copy(ke[0]).lerp(ke[1],ir(-1,1.6,jn)).lerp(ke[2],ir(.55,1,Math.sin(te*.37-Ae*.29))*.6),mn.lerp(Ue,(1-ir(2.6,5.2,Fe))*.85),Be.set([mn.r,mn.g,mn.b],Ot*3)}ye.setAttribute("color",new kn(Be,3)),ye.computeVertexNormals();let Ye=new ce(ye,new _i({vertexColors:!0}));Ye.receiveShadow=!0,V.add(Ye);let Bn=Ot=>{let te=new Nn(.62,Dt-Wt,1,Math.round((Dt-Wt)/1.6)).rotateX(-Math.PI/2).translate(Ot,.02,(Dt+Wt)/2),Ae=te.attributes.position;for(let Fe=0;Fe<Ae.count;Fe++)Ae.setY(Fe,Ae.getY(Fe)+F(Ae.getZ(Fe)));return te.computeVertexNormals(),te},Ii=[];[-1.05,1.05].forEach(Ot=>Ii.push([Bn(Ot),Ue.clone().multiplyScalar(.84)]));let ci=new ce(ni(Ii),h);ci.receiveShadow=!0,V.add(ci);let Or=(Ot,te)=>{let Ae=Math.abs(Ot),Fe=Math.sin(Ot*.19+te*.11)+Math.sin(Ot*.07-te*.17+2)*1.2;return ir(13,40,Ae)*(2.4+Fe*1.7)+Math.max(0,Ae-38)*.16+F(te)*L(Ae)},_r=[],os=[],Mp=[],Qu=()=>nt()<.5?-1:1;for(let Ot=Dt-14;Ot>Wt+20;Ot-=2.1){let te=Qu()*(17+nt()*nt()*62);_r.push([te,Or(te,Ot)-.1,Ot,.9+nt()*.9,nt()*6])}for(let Ot=Dt-10;Ot>Wt+20;Ot-=5.5){let te=Qu()*(16.5+nt()*40);os.push([te,Or(te,Ot)-.2,Ot+nt()*3,.8+nt()*1.1,nt()*6])}for(let Ot=Dt;Ot>Wt+30;Ot-=1.5){let te=Qu()*(4.6+nt()*13);Mp.push([te,Or(te,Ot),Ot,.12+nt()*.22,nt()*6,.7])}let vo=(Ot,te)=>ni([[new Wi(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Ot],[new Wi(.8,0).translate(1.2,.35,.4),te]]),Sp=(Ot,te,Ae)=>ni([[ut(.18,.26,1.2,7).translate(0,.6,0),Ae?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Fe=>[[new xn(1.7-Fe*.36,1.9,8).translate(0,1.9+Fe*1,0),Fe%2?Ot:te],...Ae?[[new xn(1.2-Fe*.26,1.34,8).translate(0,2.2+Fe*1,0),"#BFCDD4"]]:[]])]),gx=(Ot,te)=>ni([0,1,2,3].map(Ae=>[ut(2.3-Ae*.35,2.7-Ae*.35,1.8,7).rotateY(Ae).translate(Math.sin(Ae)*.25,.9+Ae*1.75,0),Ae%2?Ot:te]).concat([[ut(2,1.5,.9,7).translate(.2,7.6,0),Ot]])),Mr=et.bitki;if(Mr==="cam"&&(ht(Sp("#3d5234","#33472d"),h,_r),ht(vo("#7c8078","#6d716a"),h,os)),Mr==="kar"&&(ht(Sp("#94a9a8","#8b9f9f",!0),h,_r),ht(vo("#b9c6cf","#abb9c4"),h,os)),Mr==="kanyon"&&(ht(gx("#a35c3e","#b56d48"),h,os.map(Ot=>[Ot[0]*1.35,Ot[1]-.4,Ot[2],Ot[3],Ot[4]])),ht(vo("#a8623f","#8f5236"),h,_r.filter((Ot,te)=>te%2)),ht(ni([[new wr(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Ot=>[[new wr(.17,.5,3,7).rotateZ(Math.PI/2).translate(Ot*.5,1.2+Ot*.25,0),"#577246"],[new wr(.17,.7,3,7).translate(Ot*.82,1.65+Ot*.25,0),"#5e7a4c"]])]),h,_r.filter((Ot,te)=>te%2===0))),Mr==="volkan"&&(ht(ni([[new xn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new xn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),h,_r.filter((Ot,te)=>te%2)),ht(vo("#4a3a3b","#3d2f31"),h,os),ht(ni([[new Mn(1.5,1.7,.1,9),"#a8482b"],[new Mn(.95,1,.13,8),"#c9683a"]]),new wn({vertexColors:!0}),os.map((Ot,te)=>[Math.sign(Ot[0])*(15+te*7%9),Or(15+te*7%9,Ot[2])+.22,Ot[2]-4,1,0]).filter((Ot,te)=>te%2))),Mr==="us"){let Ot=ni([[_e(6,3.4,5,0,1.7,0),"#3c4b57"],[new Mn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[_e(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),te=ni([...[-1,1].flatMap(gn=>[-1,1].map(zs=>[ut(.1,.12,6,6).translate(gn*.9,3,zs*.9),"#46535e"])),[_e(2.6,.2,2.6,0,6,0),"#46535e"],[_e(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[_e(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),Ae=ni([[_e(.12,1.7,.12,-1.6,.85,0),"#53616b"],[_e(3.2,.09,.06,0,1.45,0),"#5b6973"],[_e(3.2,.09,.06,0,.8,0),"#5b6973"]]),Fe=os.filter((gn,zs)=>zs%3===0).map(gn=>[Math.sign(gn[0])*(24+Math.abs(gn[0])*.5),.4+Or(24+Math.abs(gn[0])*.5,gn[2])*.6,gn[2],1,0]);ht(Ot,h,Fe),ht(new Nn(1.5,.7).translate(1.9,2.6,2.56),new wn({color:12560744}),Fe),ht(te,h,os.filter((gn,zs)=>zs%3===1));let jn=[];for(let gn=Dt;gn>Wt+20;gn-=3.2)jn.push([-15.5,.2,gn,1,Math.PI/2],[15.5,.2,gn,1,Math.PI/2]);ht(Ae,h,jn),ht(vo("#4a5a5e","#3e4c52"),h,_r.filter((gn,zs)=>zs%3===0))}ht(new Wi(1,0),new _i({color:new ie(et.yer[1]).lerp(new ie(9079430),.35),flatShading:!0}),Mp),px(E,k,Or,B);let _o=[],xx=new ie(et.sis);for(let Ot=0;Ot<46;Ot++){let te=-2.9+5.8*(Ot+nt()*.7)/46,Ae=215+nt()*60,Fe=20+nt()*34*(.45+Math.min(1,Math.abs(te)*1.5)),jn=new ie(et.dag[Ot%2]).lerp(xx,(Ae-215)/110+.12),gn=Mr==="kanyon"?new Mn(15+nt()*9,24+nt()*10,Fe*.8,7):new xn(26+nt()*24,Fe,7,3);gn.rotateY(nt()*6).translate(Math.sin(te)*Ae,Fe*.36-3,-Math.cos(te)*Ae),_o.push([gn,jn]),Mr==="kar"&&_o.push([new xn(9+nt()*5,Fe*.3,7).translate(Math.sin(te)*(Ae-1),Fe*.76-2,-Math.cos(te)*(Ae-1)),"#d9e3e9"])}Mr==="volkan"&&(_o.push([new Mn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new Mn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Ot,te])=>{for(let Ae=0;Ae<7*te;Ae++){let Fe=13+Ae*6.63,jn=70-Ae*9.4,gn=Ot+Math.sin(Ae*1.7)*.07;_o.push([_e(2.6+Ae*.35,12.4,2.6).rotateX(-.62).rotateY(-gn).translate(52+Math.sin(-gn)*Fe*.97,jn,-205+Math.cos(gn)*Fe*.97),Ae%2?"#b9552f":"#c26238"])}}));let yx=new ce(ni(_o),new _i({vertexColors:!0,flatShading:!0,fog:!1}));if(X.add(yx),Mr==="us"){let Ot=new ce(new gs(15,40),new wn({fog:!1,map:Ui(256,256,te=>{te.fillStyle="#cdd7e2",te.fillRect(0,0,256,256),te.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(Ae=>{te.beginPath(),te.arc(...Ae,0,7),te.fill()})})}));Ot.position.set(74,96,-260),Ot.lookAt(0,0,0),X.add(Ot)}let bp=[];for(let Ot=0;Ot<13;Ot++){let te=-2.4+4.8*nt(),Ae=235,Fe=62+nt()*60,jn=3.4+nt()*3.4;for(let gn=0;gn<5;gn++)bp.push([new il(1,2).scale(jn*(1.7+nt()),jn*(.55+nt()*.3),jn).translate(Math.sin(te)*Ae+(gn-2)*jn*1.5,Fe+nt()*jn*.6,-Math.cos(te)*Ae),"#ffffff"])}let vx=new ce(ni(bp),new _i({color:new ie(et.gok[1]).lerp(new ie(16777215),Mr==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new ie(et.gok[1]).multiplyScalar(.25)}));X.add(vx),[V,X].forEach(Ot=>Ot.traverse(te=>{te!==Ot&&(te.updateMatrix(),te.matrixAutoUpdate=!1)})),ot.count=0,mt.length=0,Te.forEach(Ot=>{Ot.visible=!1}),K()}let $t=170,ot=new Li(new Yn(1,1,1),Jt(16777215,{roughness:.85}),$t),mt=[],St=new En,Pt=new ie;for(let v=0;v<$t;v++)ot.setColorAt(v,Pt.set(16777215));ot.count=0,ot.frustumCulled=!1,ot.castShadow=!0,i.add(ot);let vt=["#B9854C","#A97540","#C29158","#8a5a2c"],st=Math.random;function ze(v,E,k,U,B,et,nt=1){xe.on&&(et=Math.ceil(et*.4),U*=.75);for(let Mt=0;Mt<et;Mt++){let Dt=st()*6.28,Wt=st()*U*.8;mt.push({x:v+Math.cos(Dt)*Wt,y:E+Math.sin(Dt)*Wt,z:k+st()*.2,vx:(Math.cos(Dt)*2.6+(st()-.5)*2)*nt,vy:(2+Math.sin(Dt)*2.4+st()*3)*nt,vz:(-1.2-st()*3.4)*nt,a:st()*6,b:st()*6,va:(st()-.5)*9,vb:(st()-.5)*7,w:U*(.22+st()*.34),h:U*(.12+st()*.16),d:.1+st()*.08,om:1.5+st()*.6,c:B&&Mt%3===0?B:vt[Mt%4]})}mt.length>$t&&mt.splice(0,mt.length-$t)}function ue(v){for(let E=mt.length-1;E>=0;E--){let k=mt[E];k.vy-=12*v,k.x+=k.vx*v,k.y+=k.vy*v,k.z+=k.vz*v,k.a+=k.va*v,k.b+=k.vb*v;let U=F(k.z)+.08;k.y<U&&(k.y=U,k.vy<-1?k.vy*=-.28:k.vy=0,k.vx*=.7,k.vz*=.7,k.va*=.6,k.vb*=.6),(k.om-=v)<=0&&mt.splice(E,1)}ot.count=mt.length,mt.forEach((E,k)=>{let U=Math.min(1,E.om*2.4);St.position.set(E.x,E.y,E.z),St.rotation.set(E.a,E.b,E.a*.6),St.scale.set(E.w*U,E.h*U,E.d*U),St.updateMatrix(),ot.setMatrixAt(k,St.matrix),ot.setColorAt(k,Pt.set(E.c))}),ot.instanceMatrix.needsUpdate=!0,ot.instanceColor.needsUpdate=!0}let Se=Ui(64,64,v=>{let E=v.createRadialGradient(32,32,2,32,32,31);E.addColorStop(0,"rgba(255,255,255,.85)"),E.addColorStop(.5,"rgba(255,255,255,.4)"),E.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=E,v.fillRect(0,0,64,64)}),Te=[];for(let v=0;v<44;v++){let E=new Gs(new ps({map:Se,transparent:!0,opacity:0,depthWrite:!1}));E.visible=!1,i.add(E),Te.push(E)}function gt(v,E,k,U,B,et,nt=0,Mt=0,Dt=0,Wt=.42){for(let ye=0;ye<U;ye++){let he=Te.find(Be=>!Be.visible);if(!he)return;he.visible=!0,he.material.color.set(et||N.yol).multiplyScalar(.8),he.material.opacity=0,he.position.set(v+(st()-.5)*B,E+(st()-.5)*B*.6,k+(st()-.5)*B),he.userData={vx:nt*(.4+st()*.6)+(st()-.5)*.7,vy:Mt*(.4+st()*.6)+.25+st()*.4,vz:Dt*(.4+st()*.6)+(st()-.5)*.7,r:B*(.8+st()*.5),t:0,om:.9+st()*.5,g:Wt},he.scale.setScalar(.01)}}function Rt(v){Te.forEach(E=>{if(!E.visible)return;let k=E.userData;if(k.t+=v,k.t>=k.om){E.visible=!1;return}let U=k.t/k.om;k.vx*=Math.exp(-v*2),k.vz*=Math.exp(-v*2),E.position.x+=k.vx*v,E.position.y+=k.vy*v,E.position.z+=k.vz*v,E.scale.setScalar(k.r*(.8+U*1.5)),E.material.opacity=Math.min(1,U*7)*(1-U)*k.g})}let wt={};function Yt(v,E,k,U,B){let et=[v,E,k,U,B].join("|");if(wt[et])return wt[et];let nt=v==="kapak"?t.kapak(64):t.tahta(v,64,E,k,U,B),Mt=new Vs(nt);Mt.colorSpace=ai,Mt.anisotropy=4;let Dt=Jt(16777215,{map:Mt,alphaTest:.5,roughness:.8});return Dt.userData.oran=nt.olcu/64,wt[et]=Dt}let Nt=(()=>{let v=new $r;return v.moveTo(-1,.9),v.lineTo(0,1),v.lineTo(1,.9),v.lineTo(.94,-.15),v.quadraticCurveTo(.7,-.75,0,-1),v.quadraticCurveTo(-.7,-.75,-.94,-.15),v.closePath(),v})(),de={yuvarlak:new Mn(1,1,.2,32).rotateX(Math.PI/2),kare:new Yn(2,2,.2),kalkan:new Xs(Nt,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};de.kapak=de.yuvarlak;let jt=new Nn(1,1),pe=new Yn(1,1,1),re=[],se=[];function K(){Me.visible=zt.visible=!1,Qe.forEach(v=>{v.visible=!1}),it([],0),re.forEach(v=>i.remove(v)),re=[],se.forEach(v=>Mi(v.g)),se=[],mi&&(Mi(mi.g),mi=null),_p(),Object.values(mo).forEach(v=>v.forEach(E=>{E.visible=!1}))}let Ft=new Tn(.5,18,14),Kt={kar:Jt(14542572,{roughness:.95}),cam:Jt(11106618),kanyon:Jt(6258566),volkan:Jt(10129034),us:Jt(9075270)},Re=()=>{let v=new ce(Ft,Kt[N.bitki]);return v.castShadow=!0,i.add(v),re.push(v),v},It=()=>Kt[N.bitki].color.getHex(),Qe=[Tl(),Tl(),Tl(),Tl()];Qe.forEach(v=>i.add(v));let ae=(v,E,k,U)=>{let B=Qe[v];B.visible=U>.01,B.visible&&(B.position.set(E,F(k)+.09,k),B.material.opacity=.8*U)},ve=new xn(.26,.5,4).rotateX(Math.PI),z=Jt(14263083,{roughness:.6}),w=[0,1,2].map(()=>{let v=new ce(ve,z);return v.visible=!1,i.add(v),v}),it=(v,E)=>w.forEach((k,U)=>{let B=v[U];k.visible=!!B,B&&(k.position.set(B.x,B.y+B.r+(B.guc?2.1:B.tip==="robot"?1.3:.55)+Math.sin(E*2)*.08,B.z),k.rotation.y=E*.8)});function H(v,E,k){let U=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let B=0;B<20;B++){let et=st()*6.28;mt.push({x:v+Math.cos(et)*.5,y:E-.7+st()*1.7,z:k-.4+st()*.4,vx:Math.cos(et)*2.6,vy:2+st()*3.4,vz:Math.sin(et)*2.2,a:st()*6,b:st()*6,va:(st()-.5)*6,vb:(st()-.5)*5,w:.25+st()*.4,h:.18+st()*.3,d:.14+st()*.2,om:1.9+st()*.7,c:U[B%4]})}}function $(v){if(v.tip==="fici"){hx(v);return}let E=new Bt,k=new Bt;E.add(k),E.userData={tb:k,k:""},v.nes=E;let U=v.kilit?"kapak":v.sekil,B=new ce(de[U],v.zirh||v.kilit?x:M.k);B.scale.set(v.r*(v.zirh?1.05:.99),v.r*(v.zirh?1.05:.99),1),B.castShadow=!0,B.receiveShadow=!0;let et=new ce(jt,Yt(U,v.renk,0,v.no,v.zirh));if(et.position.z=.108,et.receiveShadow=!0,k.add(B,et),E.userData.yz=et,E.userData.bd=B,v.tip==="robot"){let nt=El(v.tn,v.atar);E.add(nt.g),E.userData.rb=nt,v.guc&&(E.userData.cb=dt(E),nt.g.scale.setScalar(1.16))}if(v.tip==="balon"){let nt=cx(v.renk).clone();nt.position.y=v.r,E.add(nt)}if(v.tip==="araba"){let nt=new ce(pe,M.a);nt.castShadow=!0,E.add(nt),E.userData.kz=nt;let Mt=new Bt;I(Mt,_e(1.9,.3,1.1),M.b,0,.62,0),[-.6,.6].forEach(Wt=>[-.5,.5].forEach(ye=>I(Mt,ut(.3,.3,.16,14),j.siyah,Wt,.3,ye,Math.PI/2)));let Dt=De(Mt);Dt.traverse(Wt=>{Wt.castShadow=!0}),E.add(Dt),E.userData.ar=Dt}if(v.tip==="dik"||v.tip==="cik"||v.tip==="kacak"){let nt=new ce(pe,M.a);if(nt.castShadow=!0,E.add(nt),E.userData.kz=nt,v.tip!=="cik"){let Mt=new ce(pe,M.k);Mt.castShadow=!0,E.add(Mt),E.userData.ay=Mt}}v.tip==="ip"&&[-1,1].forEach(nt=>{let Mt=new ce(pe,D);E.add(Mt),E.userData["i"+nt]=Mt}),i.add(E),re.push(E)}let Et=[2238508,13208110,15327172].map(v=>new wn({color:v,fog:!1})),kt=new Nn(1,1),dt=v=>{let E=new Bt;return Et.forEach((k,U)=>{let B=new ce(kt,k);B.position.z=U*.012,E.add(B)}),E.children[0].scale.set(2.14,.34,1),E.children[2].scale.set(.05,.34,1),E.children[2].position.x=-1+2*.35,v.add(E),E};function pt(v){v.nes&&(i.remove(v.nes),re=re.filter(E=>E!==v.nes),v.nes=null)}function Lt(v,E){let k=v.nes;if(!k)return;let U=k.userData;if(v.tip==="fici"){ux(v,E);return}let B=(v.k===void 0?1:v.k)*(v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)));if(v.k!==void 0&&k.scale.setScalar(.3+.7*B),k.visible=B>.01,!k.visible)return;let et=v.kilit?"kapak":v.sekil,nt=Math.max(0,Math.min(3,Math.ceil((1-v.hp/v.mhp)*3))),Mt=et+nt;if(U.k!==Mt){U.k=Mt;let he=Yt(et,v.renk,et==="kapak"?0:nt,v.no,v.zirh);U.yz.material=he,U.yz.scale.setScalar(he.userData.oran*v.r),et!=="kapak"&&U.bd.geometry!==de[et]&&(U.bd.geometry=de[et])}let Dt=1-(1-B)*(1-B),Wt=v.tip==="dik"||v.tip==="kacak"||v.tip==="cik"||v.tip==="araba";U.ar&&U.ar.position.set(0,-v.y,-.25);let ye=Wt?(1-Dt)*(v.y+v.r+.4):0;if(k.position.set(v.x,v.y-ye,v.z),U.tb.scale.setScalar(Wt?1:.25+.75*Dt),U.tb.rotation.set(-v.sal*.16+Math.sin(E*11)*v.sal*.05,Wt?Math.PI*(1-ir(.62,1,B)):0,(v.a||0)*.6+(v.don||0)),U.cb){let he=Math.max(.001,v.hp/v.mhp),Be=U.cb.children[1];U.cg=(U.cg===void 0?1:U.cg)+(he-(U.cg===void 0?1:U.cg))*.14,Be.scale.set(2*U.cg,.2,1),Be.position.x=-1+U.cg,U.cb.position.set(0,2.55,.3)}if(U.rb){let he=U.rb;he.g.position.y=-v.y,he.alt.rotation.y=v.ay||0,he.ust.rotation.z=(v.eg||0)+Math.sin(E*11)*v.sal*.03,he.kol.rotation.x=-(v.kolA||0)+(v.atar?0:.7),k.scale.setScalar(.6+.4*Dt)}if(U.kz){let he=v.y-0;U.kz.scale.set(.2,he+.2,.16),U.kz.position.set(0,-he/2,-.2),U.ay&&(U.ay.scale.set(1,.16,.5),U.ay.position.set(0,-v.y+.08,-.2))}v.tip==="ip"&&[-1,1].forEach(he=>{let Be=U["i"+he],ke=he*v.r*.55,Ue=v.r*.6,mn=v.bx+he*v.r*.55-v.x,Ye=v.by-v.y,Bn=Math.hypot(mn-ke,Ye-Ue);Be.scale.set(.055,Bn*Dt,.055),Be.position.set((ke+mn)/2,(Ue+Ye)/2,0),Be.rotation.z=-Math.atan2(mn-ke,Ye-Ue)})}function W(v,E){let k=new Bt;v(k);let U=De(k);U.position.z=E,i.add(U);let B={g:U,gel:0,git:null,h:9};return se.push(B),B}let xt=(v,E,k,U)=>W(B=>{k.forEach(nt=>{I(B,_e(E-v+.5,.12,.12),G,(v+E)/2,nt,-.26),I(B,_e(E-v+.5,.05,.2),x,(v+E)/2,nt-.09,-.26)});let et=Math.max(...k)+.6;[v-.35,E+.35].forEach(nt=>{I(B,_e(.34,et,.34),x,nt,et/2,-.26),I(B,_e(.9,.2,1.1),M.k,nt,.1,-.26)})},U),ft=(v,E,k,U)=>W(B=>{I(B,_e(E-v+1.6,.38,.38),M.a,(v+E)/2,k+.2,0),[v-.3,E+.3].forEach((et,nt)=>{I(B,_e(.4,k+.4,.4),M.a,et,k/2+.2,0),I(B,_e(.24,1.9,.24),M.k,et+(nt?-.65:.65),k-.65,0,0,0,nt?-.78:.78),I(B,_e(1.3,.24,1.3),M.k,et,.12,0),[-1,1].forEach(Mt=>I(B,_e(.2,1.5,.2),M.k,et,.7,Mt*.45,Mt*.6))})},U),Ht=(v,E)=>W(k=>{v.forEach(([U,B])=>{let et=Ut(B).clone();et.position.set(U,B/2,.55),k.add(et),et.children.forEach(nt=>{nt.geometry=nt.geometry.clone()})})},E),Ct={};function Ut(v){if(Ct[v])return Ct[v];let E=new Bt,k=v*.13;I(E,_e(v*.94,v*.94,v*.94),M.b);for(let U of[-1,1])for(let B of[-1,1])I(E,_e(v,k,k),M.k,0,U*(v-k)/2,B*(v-k)/2),I(E,_e(k,v,k),M.k,U*(v-k)/2,0,B*(v-k)/2),I(E,_e(k,k,v),M.k,U*(v-k)/2,B*(v-k)/2,0);return[-1,1].forEach(U=>{I(E,_e(k,v*1.2,k*.7),M.k,0,0,U*v*.465,0,0,.785),I(E,_e(k*.7,v*1.2,k),M.k,U*v*.465,0,0,.785,0,0)}),Ct[v]=De(E)}function me(v,E,k){let U=Ut(k).clone();return U.position.set(v,k/2+F(E),E),U.rotation.y=v*7%.6,i.add(U),re.push(U),U}let Pe=[new fi({color:8017974,roughness:.95}),new fi({color:13213802,roughness:.9}),new fi({color:8225414,roughness:1,flatShading:!0})],At={};function ge(v,E,k,U){let B=k+"_"+U;if(!At[B]){let nt=new Bt;U?(I(nt,ut(k,k,U,14),Pe[0],0,0,0,0,0,Math.PI/2),[-1,1].forEach(Mt=>{I(nt,ut(k*.86,k*.86,.04,14),Pe[1],Mt*U/2,0,0,0,0,Math.PI/2),I(nt,ut(.09,.12,.5,8),Pe[0],Mt*U*.22,k+.08,0,.3,0,.3*Mt)})):I(nt,new Wi(k,0),Pe[2]),At[B]=De(nt),At[B].traverse(Mt=>{Mt.isMesh&&(Mt.castShadow=!0)})}let et=At[B].clone();return et.position.set(v,k+F(E),E),et.rotation.order="YXZ",i.add(et),re.push(et),et}let Me=new ce(new Mn(.1,1,1,24,1,!0).translate(0,-.5,0).rotateX(Math.PI/2),new wn({color:16773314,vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1,side:oi}));{let v=Me.geometry,E=v.attributes.position,k=new Float32Array(E.count*4);for(let U=0;U<E.count;U++)k.set([1,1,1,E.getZ(U)<-.5?0:1],U*4);v.setAttribute("color",new kn(k,4))}Me.visible=!1,i.add(Me);let zt=new ce(new Rr(.36,.64,32),new wn({color:14856764,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,side:oi}));zt.renderOrder=5,zt.visible=!1,i.add(zt);function ln(v,E){if(Me.visible=v>0&&!xe.on,!Me.visible)return;let k=Z.olcu,U=Z.kok.position,B=1.3+v*.45;Me.position.set(U.x,U.y+k.yuk*.98,U.z-.6),Me.rotation.set(-.07,E,0,"YXZ"),Me.scale.set(B,B,15+v*3)}let Ln=fn(0,0,0);function dr(v,E){let k=g<m;Ln.set(E.x+(v.x-E.x)*(k?.4:.1),16,E.z+(k?22:20)),r.position.copy(Ln),r.lookAt(Ln.x,4,E.z-1),r.updateMatrixWorld(!0)}function Zl(v){zt.visible=!!v,v&&(zt.position.set(v.x,v.y,v.z),v.yer?zt.rotation.set(-Math.PI/2,0,0):zt.rotation.set(0,0,0),zt.scale.setScalar((v.yer?1.7:1.3)*(1+r.position.distanceTo(zt.position)/30)),zt.material.color.set(v.on?7323466:14856764))}let fo=Jt(5998487,{roughness:.22,metalness:.25,transparent:!0,opacity:.86}),Wu=Jt(8022860,{roughness:1}),ql=Jt(8751756,{roughness:1,flatShading:!0});function Jl(v,E){let k=new Bt;I(k,new Nn(120,E+1.6).rotateX(-Math.PI/2),Wu,0,.045,0);let U=I(k,new Nn(120,E).rotateX(-Math.PI/2),fo,0,.085,0);U.receiveShadow=!0;let B=[];for(let nt=0;nt<16;nt++){let Mt=(nt%2?1:-1)*(4.8+st()*14),Dt=new ce(new Wi(.3+st()*.4,0),ql);Dt.position.set(Mt,.1,(st()<.5?-1:1)*E*.5+st()*.6),Dt.scale.y=.6,B.push(Dt)}let et=new Bt;return B.forEach(nt=>et.add(nt)),k.add(De(et)),k.position.set(0,0,v),V.add(k),k}function pr(v){i.remove(v),re=re.filter(E=>E!==v)}function po(v){for(let E=se.length-1;E>=0;E--){let k=se[E];if(k.git!==null){if(k.git+=xe.on?9:v,k.git>1.4){Mi(k.g),se.splice(E,1);continue}k.g.position.y=-ir(.1,1.4,k.git)*11}else k.gel=Math.min(1,k.gel+v*1.6),k.g.position.y=-(1-ir(0,1,k.gel))*11}}function $l(){se.forEach(v=>{v.git===null&&(v.git=0)})}let mi=null,fe=1/40,Xu=(v,E)=>new Nn(v*fe,E*fe);function jl(v){let E=new Bt;return v.forEach(k=>{let U=new Bt;k({k:(Mt,Dt,Wt,ye,he,Be,ke=0,Ue=0,mn=0,Ye=0)=>I(U,_t(ye*fe,he*fe,Be*fe,.05),Mt,(Dt+ye/2-190)*fe,(400-Wt-he/2)*fe,ke*fe,mn,Ye,Ue),s:(Mt,Dt,Wt,ye,he,Be=0,ke)=>I(U,ut(ye*fe,(ke||ye)*fe,he*fe,26),Mt,(Dt-190)*fe,(400-Wt)*fe,Be*fe,Math.PI/2),q:U,g:(Mt,Dt,Wt,ye,he=0,Be=0,ke=0,Ue=0)=>I(U,Mt,Dt,(Wt-190)*fe,(400-ye)*fe,he*fe,Be,ke,Ue)});let B=De(U),et=new Ai().setFromObject(B),nt=et.getCenter(fn(0,0,0));B.children.forEach(Mt=>Mt.geometry.translate(-nt.x,-nt.y,-nt.z)),B.position.copy(nt),B.userData={o:nt.clone()},E.add(B)}),E}let Ns={kale:{on:66,kur:()=>{let v=(E,k)=>U=>{U.k(M.a,E,40,96,360,96);for(let B=0;B<3;B++)[-1,1].forEach(et=>U.k(M.b,E-4+B*38,14,28,32,24,et*40));[-1,1].forEach(B=>U.k(M.b,E-6+(B>0?80:0),14,28,32,24,0)),U.k(M.k,E-6,40,108,12,108),U.k(M.k,E-6,178,108,12,106),U.k(M.k,E-8,376,112,24,112),U.k(T,E+40,316,16,46,100),U.k(M.k,E+45,-46,6,62,6),U.g(rn(on([[0,0],[1.3,-.35],[0,-.75]]),.06,0),k,E+51,-44,0)};return[v(14,j.kirmizi),v(270,j.kirmizi),E=>{E.k(M.b,106,128,84,272,60),E.k(M.k,106,126,84,10,70),[110,152].forEach(k=>E.k(M.a,k,100,30,30,26,18))},E=>{E.k(M.b,190,128,84,272,60),E.k(M.k,190,126,84,10,70),[196,239].forEach(k=>E.k(M.a,k,100,30,30,26,18))},E=>{E.k(T,146,318,88,82,64),E.g(ut(44*fe,44*fe,64*fe,24),T,190,322,0,Math.PI/2),[158,180,202,222].forEach(k=>E.k(x,k-3,292,6,108,6,34)),[330,364].forEach(k=>E.k(x,146,k,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let v=(k,U,B)=>et=>{et.g(ut(5*fe,7*fe,B*fe,12),M.k,k,U+B/2,0)},E=(k,U,B,et)=>nt=>{let Mt=new Mn(B*.62*fe,B*.62*fe,et*fe,14,1,!0,-.95,1.9).scale(1,1,.55);nt.g(Mt,O,k+B/2,U+et/2,-14),nt.k(M.k,k-8,U-5,B+16,9,9,4),nt.k(M.k,k-4,U+et-3,B+8,7,7,4)};return[k=>{k.g(rn(on([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),M.a,190,400,0),k.g(rn(on([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),M.k,190,400,0),k.g(rn(on([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),M.k,190,400,0),[120,160,220,260].forEach(U=>{k.k(T,U-11,334,22,20,126),k.g(ut(6*fe,6*fe,30*fe,12),x,U,344,70,Math.PI/2)})},k=>{k.k(M.b,292,196,62,50,90),k.k(M.k,288,190,70,9,98)},v(96,10,250),v(286,24,220),v(190,0,260),E(34,40,124,140),E(226,50,120,140),E(140,18,100,120),k=>{k.k(M.k,-40,214,78,9,9,0,.32),k.g(rn(on([[0,0],[1.3,-.35],[0,-.75]]),.06,0),j.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[v=>{let E=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([k,U])=>new Tt(k,U));v.g(new Ys(E,20).rotateZ(-Math.PI/2),M.a,190,140,0),[90,160,240,310].forEach((k,U)=>v.g(new Fn([1.24,1.26,1.12,.8][U],.05,6,26),M.k,k,140,0,0,Math.PI/2)),v.g(new Tn(.55,18,12,0,7,0,1.6),j.isin,160,96,0)},v=>v.k(M.b,86,206,208,14,300,0,0),v=>v.k(M.b,96,74,176,12,270,-10,0),v=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([E,k])=>v.k(M.k,E,80,8,134,8,k*96))},v=>{v.g(rn(on([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),M.b,340,150,0),v.k(M.b,318,132,52,9,130,0)},v=>{v.k(x,2,62,10,164,20,0,0),v.g(ut(.36,.3,.5,16),j.kirmizi,6,144,0,0,0,Math.PI/2)},v=>{[140,210].forEach(E=>{v.k(M.k,E,220,8,36,8,30),v.k(M.k,E,220,8,36,8,-30)}),[-34,34].forEach(E=>v.s(j.siyah,178,262,17,12,E))}]},cark:{on:34,kur:()=>{let v=(k,U)=>{let B=new $r;return B.absarc(0,0,164*fe,k,U,!1),B.absarc(0,0,122*fe,U,k,!0),B.closePath(),rn(B,1,.05)},E=[k=>{k.s(M.k,190,172,62,48),k.s(x,190,172,30,62)}];for(let k=0;k<4;k++)E.push(U=>{U.g(v(k*Math.PI/2,(k+1)*Math.PI/2),k%2?M.a:M.b,190,172,0),[.25,.75].forEach(B=>{let et=(k+B)*Math.PI/2;U.g(_e(122*fe,.55,.5,61*fe,0,0),M.k,190,172,0,0,0,et)});for(let B=0;B<4;B++){let et=(k+(B+.5)/4)*Math.PI/2;U.g(_e(.22,.9,1.3,167*fe,0,0),M.k,190,172,0,0,0,et)}});return E}},robot:{on:62,kur:()=>[v=>{v.k(M.b,134,14,112,104,96),v.k(M.k,128,8,124,10,106),[156,206].forEach(E=>{v.k(T,E-2,92,28,12,100)}),v.k(x,120,44,14,38,40),v.k(x,246,44,14,38,40),v.k(x,186,-24,8,36,8),v.s(j.kirmizi,190,-28,9,14)},v=>{v.k(M.a,104,140,172,166,110),v.k(M.k,98,136,184,12,120),v.k(M.k,98,296,184,14,120),v.k(x,172,116,36,26,40)},v=>{v.k(M.b,22,150,56,128,70),v.k(M.k,76,172,30,26,34),v.k(M.k,16,144,68,14,82),v.k(x,26,276,14,34,40),v.k(x,60,276,14,34,40)},v=>{v.k(M.b,302,150,56,128,70),v.k(M.k,274,172,30,26,34),v.k(M.k,296,144,68,14,82),v.k(x,306,276,14,34,40),v.k(x,340,276,14,34,40)},v=>{v.k(M.a,98,306,58,78,76),v.k(M.k,88,378,76,22,116,10)},v=>{v.k(M.a,224,306,58,78,76),v.k(M.k,214,378,76,22,116,10)}]}};function Yu(v,E,k,U,B){let et=Ns[v],nt=new Bt,Mt=jl(et.kur()),Dt=t.DEV[v].don?172:200;Mt.position.y=-(400-Dt)*fe;let Wt=new Bt;return Wt.add(Mt),nt.add(Wt),nt.scale.setScalar(E*40),nt.position.set(k,U+(400-Dt)*E,B),i.add(nt),mi={g:nt,dn:Wt,ic:Mt,tip:v,t:0,dus:!1,gel:0,y0:U+(400-Dt)*E,h:11},t.DEV[v].don&&(mi.tk=W(ye=>{let he=U+(400-Dt)*E;[-1,1].forEach(Be=>{[-1,1].forEach(ke=>I(ye,_e(.42,Math.hypot(he,2.2)+.4,.34),M.k,ke*1.1+k,he/2,Be*1-.15,0,0,ke*Math.atan2(2.2,he))),I(ye,_e(5.2,.3,.7),M.a,k,.15,Be*1-.15)})},B)),t.DEV[v].asili&&(mi.tk=ft(k-220*E,k+220*E,U+432*E,B-.3)),et.on*E}function Ql(v,E){if(!mi)return;let k=mi;if(k.gel=Math.min(1,k.gel+v*.9),!k.dus){k.g.position.y=k.y0-(1-ir(0,1,k.gel))*12,k.dn.rotation.z=-E;return}k.t+=v,k.ic.children.forEach((U,B)=>{let et=U.userData;et.v||(et.v=fn(et.o.x*.16+(B*37%7-3)*.03,.3+B%3*.12,.25+B%2*.2),et.w=fn(.16+B%3*.06,.05,-Math.sign(et.o.x||1)*(.14+B%4*.04))),!(k.t<B*.09)&&(et.v.y-=v*1.9,U.position.addScaledVector(et.v,v),U.rotation.x+=et.w.x*v,U.rotation.z+=et.w.z*v)}),k.t>3.4?(Mi(k.g),mi=null):k.t>1.8&&(k.g.position.y-=v*4*(k.t-1.8))}function tc(){mi&&(mi.dus=!0)}let mo={},aa={top:()=>{let v=new Bt;return I(v,ut(.17,.19,.6,14),j.pirinc,0,0,.1,-Math.PI/2),I(v,new xn(.17,.42,14),j.koyu,0,0,-.4,-Math.PI/2),De(v)},ry:()=>{let v=new Bt;return I(v,ut(.17,.19,.7,14),j.isin,0,0,.1,-Math.PI/2),I(v,new xn(.17,.5,14),j.beyaz,0,0,-.48,-Math.PI/2),De(v)},mk:()=>{let v=new Bt;return I(v,ut(.045,.05,.5,8),j.pirinc,0,0,0,-Math.PI/2),De(v)},rk:()=>{let v=new Bt;return I(v,ut(.14,.14,.8,12),j.beyaz,0,0,.1,-Math.PI/2),I(v,new xn(.14,.34,12),j.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(E=>I(v,_e(E?.03:.5,E?.5:.03,.26),j.kirmizi,0,0,.42)),De(v)},hv:()=>{let v=new Bt;return I(v,new Tn(.3,16,12),j.koyu),I(v,ut(.12,.2,.3,10),j.celik,0,0,.32,-Math.PI/2),De(v)}};aa.dr=aa.mk,aa.bm=Ud;let oa=Wm(i);function go(v){let E=mo[v]||(mo[v]=[]),k=E.find(U=>!U.visible);return k||(k=aa[v](),k.traverse(U=>{U.receiveShadow=!1}),i.add(k),E.push(k)),k.visible=!0,k}let C=fn(0,0,0);function J(v,E,k,U,B,et,nt,Mt){v.position.set(E,k,U),v.lookAt(C.set(E-B,k-et,U-nt)),v.scale.setScalar(Mt)}let ct=(v,E,k,U)=>{let B=new Li(new Tn(U,8,6),new wn({color:E,transparent:!0,opacity:k,depthWrite:!1}),v);return B.frustumCulled=!1,B.visible=!1,i.add(B),B},rt=ct(60,16777215,.8,.085),at=ct(60,16777215,.3,.06);function Gt(v,E){if(v.visible=!!E&&E.length>2,!v.visible)return;let k=Math.min(60,E.length/3|0);v.count=k;for(let U=0;U<k;U++)St.position.set(E[U*3],E[U*3+1],E[U*3+2]),St.rotation.set(0,0,0),St.scale.setScalar(1+U*.045),St.updateMatrix(),v.setMatrixAt(U,St.matrix);v.instanceMatrix.needsUpdate=!0}let Qt=v=>Gt(rt,v),Vt=v=>Gt(at,v),Zt=[Jt(12165228,{roughness:1}),Jt(10849628,{roughness:1})],le=Jt(13214780,{roughness:.7}),we=Jt(10127954,{roughness:.8}),Ge=new wr(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),ee=(v,E)=>W(k=>{v.forEach(U=>{let B=Math.round(U.h/.42),et=Math.max(2,Math.round(U.w/.95));for(let nt=0;nt<B;nt++)for(let Mt=0;Mt<et;Mt++)I(k,Ge,Zt[(nt+Mt)%2],U.x-U.w/2+(Mt+.5)*U.w/et+(nt%2?.12:-.12),.2+nt*.42,U.z-E)})},E),Ve=(v,E,k,U)=>{let B=new Bt,et=new Bt;I(B,_e(.14,9,.14),x,-v/2-.14,4.5,0),I(B,_e(.14,9,.14),x,v/2+.14,4.5,0),I(et,_e(v,E,.16),G,0,0,0),[-.3,.3].forEach(Mt=>I(et,_e(v,E*.1,.02),we,0,E*Mt,.1)),et.name="p";let nt=De(et);return B.add(nt),B.position.set(k,0,U),B.userData.p=nt,i.add(B),re.push(B),B},Dn=(v,E,k,U,B)=>{let et=new Bt,nt=new Bt;I(nt,new Fn(U*.62,.13,6,36),M.k);for(let Dt=0;Dt<B;Dt++)I(nt,_e(U,.22,.2,U/2,0,0),M.k,0,0,0,0,0,Dt*6.2832/B);I(nt,ut(.42,.42,.5,16),x,0,0,0,Math.PI/2);let Mt=De(nt);return Mt.position.set(0,E,-.35),et.add(Mt),[-1,1].forEach(Dt=>I(et,_e(.32,Math.hypot(E,1.5)+.2,.3),M.a,Dt*.75,E/2,-.75,0,0,Dt*Math.atan2(1.5,E))),et.position.set(v,0,k),et.userData.d=Mt,i.add(et),re.push(et),et},pn=v=>pr(v),Ze=null;function $n(v,E){Ze&&i.remove(Ze);let k=new Bt,U=new Bt,B=F(v);I(k,_e(.36,1.5,.36),x,-E,.75,0),I(k,_e(.3,1.1,.3),x,E,.55,0);let et=6,nt=Mt=>{let Dt=new Bt;for(let ye=0;ye<et;ye++)I(Dt,_e(E/et-.01,.2,.16,Mt*(ye+.5)*E/et,0,0),ye%2?x:le);let Wt=De(Dt);return Wt.position.set(-Mt*E,1.05,0),k.add(Wt),Wt};k.userData.k=[nt(1),nt(-1)],k.position.set(0,B,v),i.add(k),Ze=k}function ne(v){Ze&&Ze.userData.k.forEach((E,k)=>{E.rotation.z=(k?-1:1)*v*1.35})}function si(){Ze&&i.remove(Ze),Ze=null}function en(v){return oa.bag(i),Z&&Z.at(),Z=Ld(t,v),i.add(Z.kok),Z}let mr=()=>g<m?0:1.3+Z.olcu.en*.95;function Vn(v,E,k,U){let B=F(E)*.45,et=Z.olcu,nt=(g<m?2.4:1.9)+et.yuk,Mt=4.8+et.L*1.12,Dt=v.fov*Math.PI/360,Wt=Math.atan2(nt,Mt-et.L/2-.1),ye=Wt-Math.atan(Math.tan(Dt)*(g<m?.72:.93)),he=Math.sin(k),Be=Math.cos(k),ke=mr();v.position.set(he*Mt+Be*ke+(U||0),nt+B,E+Be*Mt-he*ke);let Ue=fn(0,0,0).set(-he*Math.cos(ye),-Math.sin(ye),-Be*Math.cos(ye));v.lookAt(v.position.clone().add(Ue)),v.updateMatrixWorld(!0)}function la(v){return Vn(s,v,0),s}function gr(v,E){let k=Z.olcu,U=-.62+Math.sin(E*.16)*.22,B=(4.8+k.L*1.7)*(g<m?1.42:1);r.position.set(Math.sin(U)*B,1.3+k.yuk*.62,v-Math.cos(U)*B),r.lookAt(0,k.yuk*(g<m?1.35:1.05)+.3,v),r.updateMatrixWorld(!0)}let xr=new vi(336,210),We=new zn(58,1.6,.5,300),vn=new ce(new Nn(1,1),new wn({map:xr.texture,fog:!1,depthTest:!1,depthWrite:!1}));vn.renderOrder=999,vn.visible=!1,vn.frustumCulled=!1,r.add(vn),i.add(r);let Ci=e.toneMappingExposure,xe={on:0,n:0,hz:0},an=fn(0,0,0),Wn=fn(0,0,0),ca=fn(0,0,0);function Xg(v,E,k){if(e.toneMappingExposure=Ci*(v&&k?.62:1),xe.on=v,xe.hz=0,vn.visible=!!v,Z&&Z.icGor(!!v,k),v||Object.values(oa.L||{}).forEach(U=>{U.g.visible=!0}),v&&E){let U=Math.tan(r.fov*Math.PI/360),B=g/m;vn.position.set(((E.x+E.w/2)/g*2-1)*U*B,(1-(E.y+E.h/2)/m*2)*U,-1),vn.scale.set(E.w/m*2*U,E.h/m*2*U,1)}}function Yg(v){Z.kok.updateMatrixWorld(!0),an.copy(Z.goz),Z.kule.localToWorld(an),Wn.copy(Z.goz),Wn.x+=10,Wn.y+=Math.tan(Math.min(.9,v*.62))*10-(g<m?-.9:1.3),g<m&&(an.y+=.35),Z.kule.localToWorld(Wn);let E=Math.tan(Math.min(.9,v*.62))*.8,k=-(g<m?-.9:1.3)+(Wn.y-an.y-E*12.5+(g<m?-.9:1.3))*.05,U=Math.atan2(Wn.x-an.x,-(Wn.z-an.z))*(g<m?.35:0);xe.hz||(xe.y=an.y,xe.e=k,xe.b=U,xe.k=E,xe.x=an.x,xe.hz=1),xe.x+=(an.x-xe.x)*.1,xe.y+=(an.y-xe.y)*.07,xe.e+=(k-xe.e)*.04,xe.b+=Math.max(-.003,Math.min(.003,(U-xe.b)*.05)),xe.k+=Math.max(-.05,Math.min(.05,(E-xe.k)*.08)),Object.values(oa.L||{}).forEach(B=>{B.g.visible=B.p.distanceTo(an)>7}),r.position.set(xe.x,xe.y,an.z),Wn.set(xe.x+Math.sin(xe.b)*10,xe.y+xe.e+xe.k,an.z-Math.cos(xe.b)*10),r.lookAt(Wn),r.updateMatrixWorld(!0)}function Kg(v,E,k){k?ca.copy(E):ca.lerp(E,.06),We.position.set(v.x,v.y-.35,v.z),We.lookAt(ca),We.updateMatrixWorld(!0)}let xo=fn(0,0,0);function Zg(v,E,k,U){U=U||r,xo.set(v,E,k).applyMatrix4(U.matrixWorldInverse);let B=-xo.z;return xo.applyMatrix4(U.projectionMatrix),{x:(xo.x+1)/2*g,y:(1-xo.y)/2*m,k:m/2/Math.tan(U.fov*Math.PI/360)/B,on:B>0}}let Ku=new cl,mp=new Tt;function qg(v,E,k,U){mp.set(v/g*2-1,1-E/m*2),Ku.setFromCamera(mp,U||r);let B=Ku.ray.origin,et=Ku.ray.direction,nt=et.z<-.01?(k-B.z)/et.z:60;return et.y<0&&B.y+et.y*nt<.05&&(nt=(.05-B.y)/et.y),fn(B.x+et.x*nt,B.y+et.y*nt,B.z+et.z*nt)}function Jg(v,E,k){vp(v),mx(v,k||0),ue(v),Rt(v),po(v),Ql(v,E)}function $g(v){lt.position.set(0,0,v),X.position.set(0,0,v);let E=34/1536,k=Math.round(v/E)*E;c.target.position.set(0,0,k-10),c.position.set(-15,27,k+9),Z&&(Z.kok.position.z=v),xe.on&&xe.n++%4===0&&(vn.visible=!1,Z.icGor(!1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(xr),e.render(i,We),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,Z.icGor(!0),vn.visible=!0),e.render(i,r)}let yr=new Ar;yr.background=new ie(8160909),yr.environment=o,yr.environmentIntensity=.5,yr.fog=new ds(8160909,24,52),yr.add(new _s(16777215,7827818,1.5));let ha=new Ms(16773852,2.6);ha.position.set(6,11,-9),ha.castShadow=!0,ha.shadow.mapSize.set(1024,1024),Object.assign(ha.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),ha.shadow.normalBias=.04,yr.add(ha);{let v=new ce(new gs(60,40).rotateX(-Math.PI/2),Jt(6055018,{roughness:.9}));v.receiveShadow=!0;let E=new ce(new Rr(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Jt(13214780,{roughness:.9}));E.receiveShadow=!0;let k=new ce(new Mn(4.55,4.55,.02,56),Jt(7042170,{roughness:.85}));k.receiveShadow=!0,yr.add(v,E,k)}let yo=new zn(30,1,.5,120);function gp(v,E,k,U,B,et){let nt=v.width,Mt=v.height;if(!nt||!Mt)return;let Dt=E.kok.parent;yr.add(E.kok);let Wt=E.kok.position.clone(),ye=E.kok.rotation.clone();E.kok.position.set(0,0,0),E.kok.rotation.set(0,0,0),E.kok.scale.setScalar(et||1),yo.aspect=nt/Mt;let he=B||7+E.olcu.L*.85;yo.position.set(Math.sin(k)*he,U,-Math.cos(k)*he),yo.lookAt(0,B?E.olcu.tepe*.42:E.olcu.tepe*.46,0),yo.updateProjectionMatrix();let Be=Math.min(1,1e3/nt);e.setPixelRatio(1),e.setSize(Math.round(nt*Be),Math.round(Mt*Be),!1),e.render(yr,yo),v.getContext("2d").drawImage(n,0,0,nt,Mt),E.kok.scale.setScalar(1),E.kok.position.copy(Wt),E.kok.rotation.copy(ye),yr.remove(E.kok),Dt&&Dt.add(E.kok)}let ec=Xm(t,e,o),jg={basla:(v,E,k)=>ec.basla(v,E,Z,k),adim:ec.adim,ciz:()=>ec.ciz(g,m),bitir:ec.bitir},nc={},xp=v=>[v.gv,v.nm,v.boya,v.tp,JSON.stringify(v.pr||0),v.aci,v.kit,v.pl].join("|"),Qg=v=>!!nc[xp(v)];function tx(v,E){let k=xp(E);if(!nc[k]){let U=Ld(t,Object.assign({sl:{}},E)),B=t.tuval(300,156);U.guncelle(0,0,.4),gp(B,U,E.aci||.95,1.6+U.olcu.yuk*.9,(E.yakin?3:4.4)+U.olcu.L*(E.yakin?1.05:1.42)),U.at(),nc[k]=B}v.drawImage(nc[k],-150,-78)}function ex(v){let E=!1,k=()=>{E||(E=!0,v())};setTimeout(k,6e3);let U=["top","mk"].map(go);e.compileAsync(i,r).then(k,k),U.forEach(B=>{B.visible=!1})}let nx={a:M.a,b:M.b,k:M.k,dm:x,kr:T,kz:j.kirmizi,bz:O},$b=window.BOSS,ix=Jt(8094860,{roughness:.5,metalness:.4}),Xn=null,ua=[],as=v=>(v-190)*fe,vr=v=>(400-v)*fe;function rx(v,E){let k=nx[E[1]];if(E[0]==="k")I(v,_t(E[4]*fe,E[5]*fe,E[6]*fe,.04),k,as(E[2]+E[4]/2),vr(E[3]+E[5]/2),(E[7]||0)*fe);else if(E[0]==="d")I(v,ut(E[4]*fe,E[4]*fe,E[5]*fe,24),k,as(E[2]),vr(E[3]),(E[6]||0)*fe,Math.PI/2);else if(E[0]==="p"){let U=E[2].map(B=>[as(B[0]),vr(B[1])]);Yr.area(U.map(B=>new Tt(B[0],B[1])))<0&&(U=U.reverse()),I(v,rn(on(U),E[3]*fe,E[3]>12?.05:.02),k,0,0,(E[4]||0)*fe)}else{let U=new Tn(1,26,18).scale(E[4]*fe,E[5]*fe,E[5]*fe);I(v,U,k,as(E[2]),vr(E[3]),0),[.35,.94].forEach(B=>[-1,1].forEach(et=>{B>.9&&I(v,new Fn(E[5]*fe*.62,.06,6,24),M.k,as(E[2]+et*E[4]*.78),vr(E[3]),0,0,Math.PI/2)}))}}function yp(v,E){let k=E.pr?E.pr.q.o:v.Q.govde,U=0;return k.forEach(B=>{let et,nt,Mt,Dt,Wt;if(B[0]==="k")et=B[2],nt=B[3],Mt=et+B[4],Dt=nt+B[5],Wt=B[6]/2+(B[7]||0);else if(B[0]==="d")et=B[2]-B[4],Mt=B[2]+B[4],nt=B[3]-B[4],Dt=B[3]+B[4],Wt=B[5]/2+(B[6]||0);else if(B[0]==="p"){let ye=B[2].map(Be=>Be[0]),he=B[2].map(Be=>Be[1]);et=Math.min(...ye),Mt=Math.max(...ye),nt=Math.min(...he),Dt=Math.max(...he),Wt=B[3]/2+(B[4]||0)}else et=B[2]-B[4],Mt=B[2]+B[4],nt=B[3]-B[5],Dt=B[3]+B[5],Wt=B[5];et<E.px+E.r*.7&&Mt>E.px-E.r*.7&&nt<E.py+E.r*.7&&Dt>E.py-E.r*.7&&(U=Math.max(U,Wt))}),U}function sx(v){_p();let E=new Bt,k=new Bt,U=new Bt;E.add(k),k.add(U),U.position.set(0,-vr(300),0);let B=Ye=>{let Bn=new Bt;return Ye.forEach(Ii=>rx(Bn,Ii)),De(Bn)},et=v.Q.govde,nt=[];for(let Ye=0;Ye<et.length;Ye+=2)nt.push(et.slice(Ye,Ye+2));let Mt=nt.map(Ye=>{let Bn=B(Ye);return U.add(Bn),Bn}),Dt=v.L.map(Ye=>{if(Ye.yok)return null;let Bn=Ye.q.pv||[190,200],Ii=new Bt,ci=B(Ye.q.o);return ci.position.set(-as(Bn[0]),-vr(Bn[1]),0),Ii.add(ci),U.add(Ii),Ii}),Wt=v.Q.cek,ye=(Wt[2]+7)*fe,he=yp(v,v.H[v.H.length-1])*fe,Be=new Bt,ke=[-1,1].map(Ye=>{let Bn=I(Be,_e(1,ye*2,.16),ix,0,0,.36);return Bn.castShadow=!0,Bn.userData.s=Ye,Bn}),Ue=new Bt;[-1,1].forEach(Ye=>{I(Ue,_e(.2,ye*2+.4,.5),x,Ye*(ye+.1),0,.2),I(Ue,_e(ye*2+.4,.2,.5),x,0,Ye*(ye+.1),.2)}),I(Ue,_e(ye*2,ye*2,.06),T,0,0,.02);let mn=De(Ue);Be.add(mn),Be.position.set(as(Wt[0]),vr(Wt[1]),he),U.add(Be),E.scale.setScalar(v.o*40),E.position.set(v.X,v.taban,v.z),i.add(E),Xn={d:v,g:E,gv:k,ic:U,govde:Mt,par:Dt,kn:ke,kp:Be,r:ye,gel:0},vp(0)}function vp(v){for(let Dt=ua.length-1;Dt>=0;Dt--){let Wt=ua[Dt];(Wt.t+=v)<0||(Wt.v.y-=v*Wt.yc,Wt.m.position.addScaledVector(Wt.v,v),Wt.m.rotation.x+=Wt.w.x*v,Wt.m.rotation.z+=Wt.w.z*v,Wt.m.position.y<Wt.alt&&Wt.v.y<0&&(Wt.v.set(Wt.v.x*.4,0,Wt.v.z*.4),Wt.w.multiplyScalar(.3),Wt.yc=0,Wt.bat||(Wt.bat=Wt.t)),Wt.bat&&Wt.t>Wt.bat+.8&&(Wt.m.position.y-=v*1.6),Wt.t>3.4&&(Mi(Wt.m),ua.splice(Dt,1)))}if(!Xn)return;let{d:E,g:k,gv:U,par:B,kn:et,r:nt}=Xn;Xn.gel=Math.min(1,Xn.gel+v*.7),k.position.y=E.taban-(1-ir(0,1,Xn.gel))*12,U.position.set(E.bx*fe,vr(300)-E.by*fe,0),U.rotation.z=-E.ba,B.forEach((Dt,Wt)=>{if(!Dt)return;let ye=E.L[Wt],he=ye.q.pv||[190,200];Dt.position.set(as(he[0]+ye.dx),vr(he[1]+ye.dy),0),Dt.rotation.z=-ye.a});let Mt=nt*(1-E.kapi*.86);et.forEach(Dt=>{Dt.scale.x=Mt,Dt.position.x=Dt.userData.s*(nt-Mt/2)})}function ic(v,E,k){v.updateMatrixWorld(!0);let U=new Ai().setFromObject(v),B=U.getCenter(fn(0,0,0)),et=new Bt;et.position.copy(B),i.add(et),et.updateMatrixWorld(!0),et.attach(v),ua.push({m:et,t:-(E||0)*.08,yc:k,alt:Math.min(B.y,(U.max.y-U.min.y)*.3+.2),v:fn((B.x-Xn.d.X)*.22,.7,.9),w:fn(.35,0,-Math.sign(B.x-Xn.d.X||1)*.4)})}function ax(v){let E=Xn.par[v];if(!E)return;let k=new Ai().setFromObject(E),U=k.getCenter(fn(0,0,0));Xn.par[v]=null,ic(E,0,5),ze(U.x,U.y,U.z+.8,1.6,null,12,.9),gt(U.x,U.y,U.z+1,3,2,10521454,0,0,0,.3)}function ox(){if(!Xn)return;let v=0;Xn.par.forEach(E=>{E&&ic(E,v++,2.6)}),Xn.govde.forEach(E=>ic(E,v++,2.6)),ic(Xn.kp,v,2.6),Mi(Xn.g),Xn=null}function _p(){Xn&&(Mi(Xn.g),Xn=null),ua.forEach(v=>Mi(v.m)),ua=[]}function lx(v,E,k){for(let U=0;U<26;U++)mt.push({x:v+(st()-.5)*4,y:E+(st()-.5)*2,z:k,vx:(st()-.5)*7,vy:5+st()*5,vz:1+st()*4,a:0,b:st()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+st()*.6,c:"#E2B23C"})}let Zu={};function cx(v){if(Zu[v])return Zu[v];let E=new Bt,k=Jt({kirmizi:11030591,mavi:5010321,sari:12096074}[v],{roughness:.55});return I(E,new Tn(.95,20,16).scale(1,1.12,1),k,0,1.75,0),I(E,new xn(.42,.6,14).rotateX(Math.PI),k,0,.72,0),[-1,1].forEach(U=>I(E,_e(.05,.75,.05),D,U*.28,.12,0,0,0,U*-.3)),Zu[v]=De(E)}let qu=null;function hx(v){if(!qu){let B=new Bt,et=Jt(10238764,{roughness:.6});I(B,ut(.78,.78,1.9,22),et),[-.62,.62].forEach(nt=>I(B,ut(.82,.82,.16,22),x,0,nt,0)),I(B,ut(.7,.7,.06,22),x,0,.95,0),I(B,rn(on([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),j.pirinc,0,.02,.8),I(B,_e(.08,.3,.06),j.siyah,0,.02,.87),I(B,_e(.08,.08,.06),j.siyah,0,-.22,.87),qu=De(B)}let E=new Bt,k=qu.clone(),U=new ce(pe,M.k);U.castShadow=!0,E.add(k,U),E.userData={b:k,kz:U},v.nes=E,i.add(E),re.push(E)}function ux(v,E){let k=v.nes,U=v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)),B=1-(1-U)*(1-U);k.visible=U>.01,k.position.set(v.x,v.y-(1-B)*(v.y+1.6),v.z),k.userData.b.rotation.z=Math.sin(E*11)*v.sal*.05,k.userData.kz.scale.set(1.5,Math.max(.05,v.y-.95),1.2),k.userData.kz.position.y=-.95-Math.max(.05,v.y-.95)/2}function fx(v,E,k,U,B){let et=new Bt;I(et,_e(v,E,.18),G,0,E/2,0),[.2,.5,.8].forEach(Mt=>I(et,_e(v,.16,.08),x,0,E*Mt,.12)),I(et,_e(.3,E+.3,.4),we,-B*(v/2-.15),E/2,.02);let nt=De(et);return nt.position.set(k,0,U),i.add(nt),re.push(nt),nt}let Us=new Bt,rc=new Bt;I(Us,ut(.05,.07,3.6,8),x,0,1.8,0);{let v=new Bt;for(let E=0;E<4;E++)I(v,new Mn(.34-E*.055,.34-(E+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),E%2?O:Jt(11556159,{side:oi}),.21+E*.42,0,0);rc.add(De(v))}rc.position.y=3.5,Us.add(rc),Us.visible=!1,i.add(Us);let Ju=0;function dx(v,E,k){Us.visible=!!v,Ju=v,v&&Us.position.set(-k,F(E),E)}let $u=[],Ti=null,ju=0;function px(v,E,k,U){let B=t.rng(v*313+11),et=(ke,Ue,mn,Ye,Bn,Ii,ci,Or)=>{let _r=new Yn(ke,Ue,mn);return Or&&_r.rotateZ(Or),[_r.translate(Ye,Bn,Ii),ci]};$u=[];let nt=ni([...[-1,1].flatMap(ke=>[-1,1].map(Ue=>et(.22,5,.22,ke*1.1,2.5,Ue*1.1,"#5f4226"))),et(3,.2,3,0,5,0,"#75532f"),et(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new xn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],et(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),Mt=ni([[new Mn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new xn(1.25,1.2,8).translate(0,6,0),"#4a331d"],et(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Dt=ni([[new xn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],et(.1,.7,.1,0,3.1,0,"#4f3820")]),Wt=ni([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([ke,Ue])=>[new Mn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(ke,Ue,0),Ue>1?"#7d5a34":"#6f4f2d"])),ye=[[],[],[],[]],he=1;for(let ke=-16;ke>-E;ke-=17+B()*9){let Ue=Math.floor(B()*4),mn=he*(9.5+B()*4);he=-he,ye[Ue].push([mn,k(mn,ke)-.05,ke,1,-he*(.3+B()*.5)])}[nt,Mt,Dt,Wt].forEach((ke,Ue)=>{ye[Ue].length&&ht(ke,h,ye[Ue])});let Be=ni([0,1,2,3].flatMap(ke=>{let Ue=ke*Math.PI/2;return[[new Yn(.16,3,.12).translate(0,1.5,0).rotateZ(Ue),"#4f3820"],[new Yn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(Ue),"#a8987a"]]}));if(ye[1].forEach(ke=>{let Ue=new ce(Be,h),mn=new Bt;mn.position.set(ke[0],ke[1]+5.3,ke[2]),mn.rotation.y=ke[4],Ue.position.z=1.35,mn.add(Ue),V.add(mn),$u.push(Ue)}),U&&v>1){let ke=Ui(512,208,ci=>{ci.fillStyle=U[0]==="BOSS"?"#A97540":"#8F3F2C",ci.fillRect(0,0,512,208),ci.fillStyle="#CDB083",ci.textAlign="center",ci.font="900 84px Arial,sans-serif",ci.fillText(U[0],256,92),ci.font="900 52px Arial,sans-serif",ci.fillText(U[1],256,168,490)}),Ue=8.2,mn=-22,Ye=new Bt,Bn=new ce(ni([et(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),et(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),et(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),h),Ii=new ce(new Nn(3.9,1.58).translate(0,2.9,.07),new _i({map:ke}));Ii.name="tabela",Ye.add(Bn,Ii),Ye.position.set(Ue,k(Ue,mn),mn),Ye.rotation.y=-.3,V.add(Ye)}if(Ti&&(Ti.geometry.dispose(),i.remove(Ti),Ti=null),v>=3){let Ue=new _n,mn=new Float32Array(270);Ue.setAttribute("position",new kn(mn,3));let Ye={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[N.bitki];Ti=new Wo(Ue,new Ha({color:Ye[0],size:Ye[1],transparent:!0,opacity:.7,depthWrite:!1})),Ti.userData={L:Array.from({length:90},()=>[B()*34,B()*13,B()*30]),H:Ye},Ti.frustumCulled=!1,i.add(Ti)}}function mx(v,E){if($u.forEach(Mt=>{Mt.rotation.z-=v*(.25+Math.abs(E)*.4)}),Us.visible){let Mt=Math.min(1,Math.abs(Ju)*1.3);rc.rotation.set(0,Ju>0?0:Math.PI,-(1-Mt)*1.35+Math.sin(ju*2.2)*.05)}if(!Ti)return;ju+=v;let{L:k,H:U}=Ti.userData,B=Ti.geometry.attributes.position,et=r.position.z,nt=(Mt,Dt)=>(Mt%Dt+Dt)%Dt;Ti.userData.x=(Ti.userData.x||0)+v*(E*6-U[3]*.5),k.forEach((Mt,Dt)=>{B.setXYZ(Dt,nt(Mt[0]+Ti.userData.x,34)-17,nt(Mt[1]-ju*U[2],13),et-5-nt(Mt[2]+et,30))}),B.needsUpdate=!0}return n.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:oa,icAc:Xg,icKam:Yg,dronKam:Kg,dereKoy:Jl,deneme:jg,resimVar:Qg,topAl:Re,topRenk:It,halka:ae,isaret:it,robotDagil:H,hazirla:ex,kayma:mr,boyut:b,bolumKur:Xt,tankTak:en,get tank(){return Z},get dev(){return mi},kamera:r,duragan:la,durus:Vn,menuKam:gr,ekran:Zg,isin:qg,hedefKur:$,hedefSil:pt,hedefCiz:Lt,rayTakim:xt,ipTakim:ft,kutuTakim:Ht,takimGit:$l,sandikKoy:me,kutukKoy:ge,projektor:ln,dusecek:Zl,dronTakip:dr,sandikSil:pr,devKur:Yu,devYik:tc,parcala:ze,duman:gt,mermiAl:go,mermiKoy:J,nisanCiz:Qt,izCiz:Vt,yuk:F,siperTakim:ee,plakaKoy:Ve,kapiKoy:fx,bossKoy:sx,bossOn:yp,bossDok:ax,bossYik:ox,altinSac:lx,ruzgarKoy:dx,carkKoy:Dn,nesneSil:pn,bariyer:$n,bariyerAc:ne,bariyerSil:si,adim:Jg,ciz:$g,olc:A,garajCiz:gp,resim:tx,geriDon:_,temizle:K,bilgi:()=>({kal:u,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var yt=function(n){return document.getElementById(n)},oe=window.CIZ,ii=window.BOSS,Un=Math.PI*2,je=Math.random,ra=window.TK_DENE||"",yu=ra+"tk_kayit",cg=ra+"tk_kayit_yedek",hg="tk_ayar";function Nl(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0},pr:{}}}function lr(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function On(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function rs(n,t){if(!t||typeof t!="object")return n;var e=Nl();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(On(n[i],1e8),On(t[i],1e8))}),e.bol=Math.max(1,On(n.bol,9999),On(t.bol,9999)),e.gv=Math.max(1,On(n.gv,6),On(t.gv,6)),e.nm=Math.max(On(n.nm,Ul),On(t.nm,Ul)),e.hz=Math.max(On(n.hz,zl),On(t.hz,zl)),vu.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(oe.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(r){/^\d{1,4}$/.test(r)&&(e.yl[r]=Math.max(e.yl[r]||0,On(i[r],3)))})}),ii.SIRA.forEach(function(i){var r=Math.max(On((n.bs||{})[i],9999),On((t.bs||{})[i],9999));r&&(e.bs[i]=r)}),e.dn=Qd(n.dn,t.dn),e.pr=$d(n.pr,t.pr),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Ul=12,zl=10,vu=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],Fr=[null,{ad:"Kar Leopar\u0131",p:2500,y:"H\u0131zl\u0131d\u0131r, karda daha da h\u0131zlan\u0131r."},{ad:"\xC7\xF6l Akrebi",p:3500,y:"Uzun namlu: ni\u015Fan \xE7izgisi \xE7ok uzar, mermi g\xFC\xE7lenir."},{ad:"Nehir Timsah\u0131",p:4500,y:"Tepelerde az sallan\u0131r, yana \xE7abuk ka\xE7ar."},{ad:"F\u0131rt\u0131na Kartal\u0131",p:6e3,y:"En \xE7abuk dolduran tank. Makinelisi iki kat g\xFC\xE7l\xFC."},{ad:"Da\u011F Ejderi",p:8e3,y:"\u0130ki kalkan fazla. Mermisi en g\xFC\xE7l\xFC olan."}],RS=["","\xC7elik","G\xFC\xE7lendirilmi\u015F","Efsane"],Fl={db:{ad:"Dozer b\u0131\xE7a\u011F\u0131",p:[900,1600,2600],y:["Yola k\xFCt\xFCkler \xE7\u0131kar: it, yoldan at, alt\u0131n kazan.","Di\u015Fli b\u0131\xE7ak: daha \xE7ok ve kal\u0131n k\xFCt\xFCk, daha \xE7ok alt\u0131n.","Kanatl\u0131 b\u0131\xE7ak: kocaman kayalar\u0131 da iter."]},kp:{ad:"Kar paleti",p:[900,1600,2600],y:["Geni\u015F palet: yana daha \xE7abuk ka\xE7ars\u0131n.","\xC7elik pen\xE7eler: karda kaymaz, h\u0131zlan\u0131r.","En geni\u015F palet: yana en \xE7abuk ka\xE7an tank."]},zh:{ad:"Ek z\u0131rh",p:[1100,1900,3e3],y:["Kalkan\u0131n 4 olur.","\xC7ift s\u0131ra z\u0131rh: kalkan\u0131n 5 olur.","Alt\u0131n kenarl\u0131 z\u0131rh: kalkan\u0131n 6 olur."]},pj:{ad:"Projekt\xF6r",p:[800,1400,2300],y:["Merminin d\xFC\u015Fece\u011Fi yeri sar\u0131 halkayla g\xF6sterir.","\u0130kiz projekt\xF6r: hedefi tutturunca halka ye\u015Fil olur.","D\xF6rtl\xFC projekt\xF6r: en uzun ni\u015Fan \xE7izgisi, en geni\u015F \u0131\u015F\u0131k."]},mt:{ad:"Motor",p:[1e3,1700,2800],y:["\u0130ki egzoz: tank h\u0131zlan\u0131r.","Turbo fan: daha h\u0131zl\u0131.","\xC7ift t\xFCrbin: en h\u0131zl\u0131 tank."]},rd:{ad:"Radar",p:[1e3,1800,2900],y:["Her durakta bir hedefi i\u015Faretler: ona vuru\u015Fun g\xFC\xE7l\xFC.","\xC7anak radar: 2 hedef i\u015Faretler, vuru\u015Fun daha g\xFC\xE7l\xFC.","\xDC\xE7 panelli radar: 3 hedef i\u015Faretler, dronlar en \xE7abuk."]}},Rs=["db1","kp1","t1","zh1","pj1","db2","t2","mt1","rd1","kp2","zh2","t3","pj2","db3","mt2","t4","rd2","kp3","zh3","pj3","t5","mt3","rd3"];function ia(n){return Y.gv>=(n[0]==="t"?6:3)&&Rs.indexOf(n)<=Y.pr.n}function CS(n){return n[0]==="t"||+n[2]==1||Y.pr[n.slice(0,2)]>=+n[2]-1}function ug(n){return n[0]==="t"?!!Y.pr.ac[n[1]]:Y.pr[n.slice(0,2)]>=+n[2]}function fg(n){return n[0]==="t"?0:Fl[n.slice(0,2)].p[+n[2]-1]}function Jd(n){return n[0]==="t"?Fr[+n[1]].ad:RS[+n[2]]+" "+Fl[n.slice(0,2)].ad.toLocaleLowerCase("tr")}function $d(n,t){n=n||{},t=t||{};var e={n:Math.max(On(n.n,1e6),On(t.n,1e6)),ac:{},tp:0,ia:n.ia||t.ia?1:0};Object.keys(Fl).forEach(function(s){e[s]=Math.max(On(n[s],3),On(t[s],3))});for(var i=1;i<Fr.length;i++)((n.ac||{})[i]||(t.ac||{})[i])&&(e.ac[i]=1);var r=t.tp===void 0?n.tp:t.tp;return e.tp=e.ac[r]?+r:0,e}function ur(n){return Y.pr.tp===n&&Y.gv>=6}function jd(){return!!S&&Eg(S.b,S.gr)===2}function Km(){return 1+.07*Y.pr.mt+(ur(1)?.1:0)+(jd()?.05*Math.max(0,Y.pr.kp-1)+(ur(1)?.12:0):0)}function IS(){return 1+.15*Y.pr.kp+(ur(3)?.25:0)}function io(){return 3+Y.pr.zh+(ur(5)?2:0)}function PS(){return ur(5)?1.2:ur(2)?1.1:1}var Zm=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function dg(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function pg(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function cr(n){return Math.pow(1.22,n)}function kS(n){return .85*Math.pow(.915,n)}function Cs(){return Math.max(0,Y.kz-Y.hc)}var LS=[700,1300,2200,0];function mg(){var n=Zm[0],t=null;return Zm.forEach(function(e){Y.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var gg=ra+"tk_boss",Y=rs(rs(Nl(),rs(rs(Nl(),lr(cg)),lr(yu))),{bs:lr(gg)||{},sb:(lr(yu)||{}).sb}),Bd=ra+"tk_dron";function Qd(n,t){return n=n||{},t=t||{},{lz:Math.max(On(n.lz,3),On(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(On(n.rb,1e6),On(t.rb,1e6))}}Y.dn=Qd(Y.dn,lr(Bd));var Hd=ra+"tk_parca";Y.pr=$d(Y.pr,lr(Hd)||void 0);function DS(){Y.pr.ia||(Y.pr.ia=1,Object.keys(Y.pr.ac).forEach(function(n){Y.kz+=Fr[n].p}),fr())}DS();ra&&(Y.kz=Math.max(Y.kz,Y.hc+9e4),Y.pr.n=Math.max(Y.pr.n,30));function fr(){try{Y=rs(rs(Nl(),lr(yu)),Y);var n=JSON.stringify(Y);localStorage.setItem(yu,n),localStorage.setItem(cg,n),localStorage.setItem(gg,JSON.stringify(Y.bs)),Y.dn=Qd(Y.dn,lr(Bd)),localStorage.setItem(Bd,JSON.stringify(Y.dn)),Y.pr=$d(lr(Hd),Y.pr),localStorage.setItem(Hd,JSON.stringify(Y.pr))}catch{}}var xg=ra+"tk_ad",Ei=Object.assign({ad:{},pl:{},g:{}},lr(xg)||{});function tp(){try{localStorage.setItem(xg,JSON.stringify(Ei))}catch{}}function NS(n){return Ei.ad[n]||(n?Fr[n].ad:oe.GOVDE[Y.gv].ad)}var un=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0,goz:0},lr(hg)||{});function Xl(){try{localStorage.setItem(hg,JSON.stringify(un))}catch{}}var $e=null,Rl,Ol,_u,Gd,US=[0,.28,.6];function Gn(){if($e){$e.state!=="running"&&$e.resume();return}try{$e=new(window.AudioContext||window.webkitAudioContext)}catch{return}Rl=$e.createGain(),Rl.connect($e.destination),Ol=$e.createGain(),Ol.connect(Rl),_u=$e.createGain(),_u.connect(Rl),Gd=$e.createBuffer(1,$e.sampleRate,$e.sampleRate);for(var n=Gd.getChannelData(0),t=0;t<n.length;t++)n[t]=je()*2-1;ep()}function ep(){$e&&(Rl.gain.setTargetAtTime(US[un.ses],$e.currentTime,.08),Ol.gain.setTargetAtTime(un.muzik?.5:0,$e.currentTime,.15))}function li(n,t,e,i,r,s,a){var o=$e.createOscillator(),l=$e.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(s||_u),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function rr(n,t,e,i,r){var s=$e.createBufferSource(),a=$e.createBiquadFilter(),o=$e.createGain();s.buffer=Gd,s.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),s.connect(a),a.connect(o),o.connect(r||_u),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.start(n,je()*.5),s.stop(n+t+.03)}var zS={top:function(n){rr(n,.32,.55,900+Y.nm*20),li(130-Y.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){rr(n,.06,.14,2200)},roket:function(n){rr(n,.7,.3,1800)},havan:function(n){li(90,n,.35,"sine",.7,null,45),rr(n,.2,.3,500)},tik:function(n){li(240,n,.09,"square",.1),rr(n,.08,.3,1500)},kir:function(n){rr(n,.22,.55,2600),rr(n+.05,.2,.35,1300),li(170,n,.12,"square",.13,null,80)},buyuk:function(n){rr(n,1.1,.7,1500),li(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)rr(n+.12+t*.11,.12,.3,2400)},tam:function(n){li(880,n,.12,"sine",.2),li(1318,n+.08,.2,"sine",.18)},celik:function(n){li(620,n,.22,"triangle",.16),li(930,n,.16,"sine",.1)},yanlis:function(n){li(200,n,.16,"sine",.25)},yumus:function(n){rr(n,.3,.4,700),li(120,n,.18,"sine",.3,null,70)},lazer:function(n){li(330,n,.8,"sine",.07,null,392),li(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){li(t,n+e*.09,.32,"triangle",.26)}),rr(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){li(t,n+e*.13,.3,"triangle",.26),li(t/2,n+e*.13,.3,"square",.05)})}};function Ne(n){$e&&un.ses&&$e.state==="running"&&zS[n]($e.currentTime)}var Rn={t:0,a:0,ac:!1,r:null};function FS(n){if($e){var t=oe.rng(n*77+5),e=[0,3,5,7,10];Rn.m=[];for(var i=0;i<32;i++)Rn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);Rn.k=[98,110,87,104][n%4],Rn.a=0,Rn.t=$e.currentTime+.1,Rn.ac=!0}}function qm(n,t,e,i){var r=$e.createOscillator(),s=$e.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.connect(s),s.connect(Ol),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e*.4),s.gain.linearRampToValueAtTime(1e-4,t+e),r.start(t),r.stop(t+e+.03)}function OS(){if(!(!$e||!Rn.ac||!un.muzik||!un.ses||$e.state!=="running"))for(Rn.t<$e.currentTime-.5&&(Rn.t=$e.currentTime+.05);Rn.t<$e.currentTime+.22;){var n=Rn.a,t=Rn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(qm(t*2,Rn.t,3.6,.05),qm(t*3,Rn.t,3.6,.035));var e=Rn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&li(Rn.k*2*Math.pow(2,e/12),Rn.t,.24,"triangle",.13,Ol),Rn.t+=.155,Rn.a++}}var yg=yt("sahne"),Q=Ym(yg,oe),In=1,Cn=1,Mu="";function vg(){In=innerWidth,Cn=innerHeight,Q.boyut(In,Cn),dn==="garaj"&&up(1)}function BS(){return JSON.stringify([Y.gv,Y.nm,Y.sb,Y.sl,Y.dn.lz,Y.dn.bd,Is()])}function Is(){var n=Y.pr;return{tp:Y.gv>=6?n.tp:0,pr:{db:n.db,kp:n.kp,zh:n.zh,pj:n.pj,mt:n.mt,rd:n.rd},kit:S&&S.gr?S.gr.kit:void 0,pl:Ei.pl[Y.gv>=6?n.tp:0]||""}}var Bl="";function sa(){var n=BS();return Bl!==n&&(Bl=n,Q.tankTak(Object.assign({gv:Y.gv,nm:Y.nm,sl:Y.sl,boya:Y.sb},Is())),Q.filo.kur(Y.sl.dr?Y.dn.lz:-1,Y.dn.bd),dn==="oyun"&&S&&Rg()),Q.tank}function np(n,t,e,i){var r=n+"|"+t+"|"+e;if(Mu===r){Q.temizle();return}Mu=r,Q.bolumKur(n,t,e,i,ii.tabela(t))}var dn="menu",S=null,Ie=0,He=0,Sn=1,HS=42,Bi=26,Iu=18,_g=7.2,Pu=17,ku=4.2,Ri={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},yn=0,es=0,eo=0,Jm=0,Hl=3,pi=0,Pl=0,kl=0,Al=0,wl=0,ns=0,Nr=.08,Vd=0,mu=0,hr=!1,$m=0,jm=0,oo=0,lo=0;var Fi=[];function uo(){return Q.kamera.position.clone()}var Jn=uo(),Gl=uo(),Mg=uo(),Oi={x:0,y:0,p:null},Ke={x:0,y:0,p:null};function ip(n){return Math.max(-1,Math.min(1,n))}function Sg(){return ip((Ri.ileri?1:0)-(Ri.geri?1:0)+Oi.y)}function bg(){return ip((Ri.ksag?1:0)-(Ri.ksol?1:0)+Oi.x)}var Ps={kar:{ad:"Karl\u0131 yol",tn:2,kit:"zincir",tank:1,ipucu:"Yol kaygan. Kaymayan bir \u015Fey laz\u0131m!",renk:"#DCE5EA"},col:{ad:"\xC7\xF6l yolu",tn:1,kit:"filtre",tank:2,ipucu:"Kum motora doluyor. Kumu tutan bir \u015Fey laz\u0131m!",renk:"#D9A869"},dere:{ad:"Dere yolu",tn:0,kit:"snorkel",tank:3,ipucu:"Yolu dereler kesiyor. Suda nefes alan bir \u015Fey laz\u0131m!",renk:"#7FA7B4"}},Qm={zincir:"Kar zinciri",filtre:"Kum filtresi",snorkel:"\u015Enorkel"};function Lu(n){return n>=8&&!!Y.sl.dr&&!ii.bossMu(n)&&n%4===2}function Wd(n){var t=Object.keys(Ps),e=Math.floor(n/4),i=e%3,r=e%2;return[0,1].map(function(s){var a=s===r;return{ar:t[(i+s)%3],zor:a,D:GS(n,a)}})}function GS(n,t){var e=ii.duraklar(n,oe.rng),i=e.length-1;return(t?[1,2,i-1]:[Math.max(1,i-2)]).forEach(function(r){r>0&&r<i&&(e[r]="robot")}),e}function VS(n){return n.filter(function(t){return t==="robot"}).length}function rp(){var n=S&&S.gr;return!!n&&(n.kit===Ps[n.ar].kit||ur(Ps[n.ar].tank))}function gu(n){return!!(S&&S.gr&&S.gr.ar===n&&!rp())}function Eg(n,t){return t?Ps[t.ar].tn:ro(n)}function ro(n){return Math.floor((n-1)/3)%oe.TEMA.length}function WS(n){return 1+.17*Math.min(n-1,60)}var tg=["kale","cark","gemi","ucak","robot"];function XS(n){var t=ii.duraklar(n,oe.rng);if(n>=6){var e=ii.bossMu(n)||!ii.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function Su(){return cr(Y.nm)*(Y.sl.ry?1.3:1)}var YS=.35;function KS(n){return Math.min(5,Math.floor(Y.dn.rb/2),Math.floor((n-6)/2))}var sp={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function Ur(n){var t=-S.sx,e=Q.duragan(t),i=Q.tank.olcu,r=Math.max(Cn*.17,96),s=t-n,a=Q.kayma(),o=Q.isin(In*.955,r,s,e),l=Q.isin(In*.045,r,s,e),c=Tg(e),h=Q.isin(In/2,c.y0-Cn*.012,s,e),d=a?Q.isin(Math.min(In*.5,c.x1+In*.012),Cn*.4,s,e).x:0,f=Math.max(-13,l.x),u=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:u,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,h.y),z:s}}function Tg(n){var t=Q.tank.olcu,e=-S.sx,i=Q.yuk(-S.sx),r=1e9,s=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var h=Q.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);r=Math.min(r,h.x),s=Math.max(s,h.x),a=Math.min(a,h.y)})})}),{x0:r,x1:s,y0:a}}function Cl(n,t,e){for(var i=Q.duragan(-S.sx),r=Tg(i),s=[],a=0,o=[14.5,17.5,20.5].map(Ur);s.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var h=Q.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=h.x,c.ey=h.y,c.er=t*h.k,!(c.ey+c.er*.8>r.y0&&c.ex+c.er*.8>r.x0&&c.ex-c.er*.8<r.x1)&&s.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&s.push(c)}return s}function Ag(){var n=S.b,t=S.D[S.di],e=oe.rng(n*131+S.di*37+3),i=WS(n),r=[],s=["yuvarlak","kare","kalkan"],a=In<Cn*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(Y.gv-1)*.035),l;S.gorev=null,S.tip=t,S.duvar=[],S.donen=null,S.dv=0,S.rz=ii.ruzgar(n,S.di,t,oe.rng),Q.ruzgarKoy(S.rz,-S.sx-Q.tank.olcu.L*.5-2.6,Q.tank.olcu.en+Hl+1);function c(Ft){return Ft=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:s[Math.floor(e()*3)],tip:"dik",faz:e()*Un,sal:0,gel:-r.length*.12,no:"",hiz:1,x:0,y:0,z:0},Ft),Ft.bx=Ft.x,Ft.by=Ft.y,Ft.mhp=Ft.hp,Q.hedefKur(Ft),r.push(Ft),Ft}function h(Ft,Kt,Re,It,Qe){var ae=Re*.95;S.duvar.push({plaka:!0,x:Ft,w:Re,h:ae,by:Kt,z:It,g:Re*1.05,hiz:Qe,faz:e()*Un,m:Q.plakaKoy(Re,ae,Ft,It)})}if(t==="dev"){nb(i,e,h);return}if(t==="boss"){ZS(i);return}function d(Ft){for(var Kt=Ur(18.5),Re=Math.max(1.15,Math.min(o,(Kt.x1-Kt.x0)/Ft/2.3)),It=2.7+Math.min(1,n*.06),Qe=[],ae=0;ae<Ft;ae++){var ve=Kt.x0+Re+(Kt.x1-Kt.x0-2*Re)*(Ft<2?.5:ae/(Ft-1));c({x:ve,y:Re+.35,z:Kt.z,r:Re}),Qe.push({x:ve,w:Re*2+.4,h:Math.min(3.5,It*(.85+e()*.25)),z:Kt.z+2.9})}Q.siperTakim(Qe,Kt.z),Qe.forEach(function(z){z.y0=0,z.y1=z.h,S.duvar.push(z)})}var f=Math.min(6,4+Math.floor(n/4)),u=Ur(Pu),p=(u.x0+u.x1)/2,y=u.x1-u.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var g=[],m=t==="karma"?2.6:u.y1-Math.max(u.y0,.3),_=Math.max(2,Math.min(f,Math.floor(m/1.9))),A=Math.min(o,m/_/2*.98);for(l=0;l<_;l++)g.push(u.y1-A-(m-2*A)*(l/(_-1)));for(l=0;l<f;l++){var b=l%_,P=b+_<f||l>=_,M=l>=_?1:-1;c({tip:"ray",y:g[b],x:P?p+M*y/4:p,z:u.z,r:A,g:(P?y/4:y/2)-A-(P?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}Q.rayTakim(u.x0+.3,u.x1-.3,g,u.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"ip",x:u.x0+2+(y-4)*((l+.5)/f),y:u.y1,z:u.z,ip:o+1.1+e()*Math.max(.3,u.y1-u.y0-2*o-1.2),hiz:1.1+e()*.3});Q.ipTakim(u.x0+.9,u.x1-.9,u.y1,u.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,y/f/2.15);var x=[];for(l=0;l<f;l++){var T=u.x0+o+(y-2*o)*(f<2?.5:l/(f-1)),O=Math.max(u.y0+o*.9,3);x.push([T,1.9]),c({tip:"cik",x:T,y:.4,z:u.z,yuk:O+e()*Math.max(.2,u.y1-o-O)-.4,hiz:.75+e()*.35,r:o})}Q.kutuTakim(x,u.z)}else if(t==="donen"){var D=Math.min(3.6,y/2-o-.2,(u.y1-u.y0)/2-o*.6),G=n<7?4:5;D<o*1.75&&(o=D/1.75);var R=Math.max(D+o+.4,u.y0+D+o*.6);for(S.donen={x:p,y:R,z:u.z,r:D,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:Q.carkKoy(p,R,u.z,D,G)},l=0;l<G;l++)c({tip:"donen",faz:l*Un/G,x:p,y:R,z:u.z})}else if(t==="araba"){f=n<9?3:4;var F=[15,18,21,16.5];for(l=0;l<f;l++){var L=Ur(F[l]),V=(L.x1-L.x0)/2-o-.2;c({tip:"araba",x:(L.x0+L.x1)/2,y:o+1+l%2*1.1,z:L.z,g:V,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,y/f/2.4),l=0;l<f;l++){var X=u.x0+o+(y-2*o)*(l/(f-1)),N=Math.max(u.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,u.y1-2*o-.6));c({x:X,y:N,z:u.z}),h(X,N,o*2.3,u.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"balon",x:u.x0+o+.3+(y-2*o-.6)*(l/(f-1)),y:Math.max(u.y0,.4)+o*.5,z:u.z-l%2*2,yuk:Math.max(2.4,u.y1-Math.max(u.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var Z=y<11?1:2,tt=Math.min(o,1.15),lt=tt*2.05;for(l=0;l<Z;l++){var ht=p+(Z<2?0:(l-.5)*y*.52),Xt=Math.max(u.y0+.9,1.2);c({tip:"fici",x:ht,y:Xt,z:u.z,r:.95,hp:i*.4}),[[-lt,.35],[lt,.35],[0,lt*1.12]].forEach(function(Ft){c({x:ht+Ft[0],y:Xt+Ft[1],z:u.z-.4,r:tt,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var $t=Math.max(2.9,4.4-n*.06),ot=e()*Un,mt=.6+Math.min(.4,n*.01),St=y*.62,Pt=Math.min(6.4,u.y1*.8),vt=Math.max(1.2,y/2-$t/2-1.6);for([-1,1].forEach(function(Ft){S.duvar.push({plaka:!0,yan:!0,x:p,x0:p+Ft*(St+$t)/2,w:St,h:Pt,z:u.z+2.4,g:vt,hiz:mt,faz:ot,y0:0,y1:Pt,m:Q.kapiKoy(St,Pt,p+Ft*(St+$t)/2,u.z+2.4,Ft)})}),o=Math.min(o,y/9),l=0;l<4;l++)c({x:u.x0+o+.4+(y-2*o-.8)*(l/3),y:Math.max(u.y0,.4)+o+e()*Math.max(.3,Math.min(Pt-1.4,u.y1-2*o)-Math.max(u.y0,.4)-o),z:u.z})}else if(t==="kacak")Cl(2,o,e).forEach(function(Ft){c({tip:"kacak",x:Ft.x,y:Ft.y,z:Ft.z})});else if(t==="robot"){var st=S.ras=KS(n),ze=Math.min(4,2+Math.floor((st+1)/2)),ue=st<1?0:st<3?1:2,Se=Ur(15.5),Te=Ur(23),gt=Math.max(Se.x0,Te.x0)+1,Rt=Math.min(12.5,Se.x1,Te.x1)-1;Rt-gt<4&&(Rt=Math.min(8.5,Te.x1),gt=Math.max(-6,Rt-6)),S.alan={x0:gt,x1:Rt,z0:Se.z,z1:Te.z},S.atB=3.4;var wt=st<2?0:st<4?1:2;for(l=0;l<ze;l++){var Yt=gt+(Rt-gt)*((l+.5)/ze);c({tip:"robot",atar:l>=ze-ue?1:0,tn:l+S.di,x:Yt,y:1.55,z:Se.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,Su()*(st?1.6:.9)),guc:l>=ze-wt?1:0,sekil:"yuvarlak",renk:l>=ze-ue?"kirmizi":"mavi",hz:1.5+st*.18+e()*.4,bekR:.3+l*.35})}}else if(t==="renk"){var Nt=["kirmizi","mavi","sari","yesil"],de=Nt[Math.floor(e()*4)],jt=Nt.filter(function(Ft){return Ft!==de})[Math.floor(e()*3)];Cl(7,o*.96,e).forEach(function(Ft,Kt){c({x:Ft.x,y:Ft.y,z:Ft.z,r:o*.96,renk:Kt<4?de:jt})}),S.gorev={tur:"renk",renk:de}}else if(t==="sira"){for(var pe=[];pe.length<4;){var re=1+Math.floor(e()*Math.min(99,12+n*3));pe.indexOf(re)<0&&pe.push(re)}Cl(4,o*1.12,e).forEach(function(Ft,Kt){c({x:Ft.x,y:Ft.y,z:Ft.z,r:o*1.12,renk:"mavi",no:pe[Kt]})}),S.gorev={tur:"sira"}}else if(Cl(f,o,e).forEach(function(Ft,Kt){var Re=t==="zirh"&&Kt%2===0;c({x:Ft.x,y:Ft.y,z:Ft.z,zirh:Re,hp:Re?i*2.4:i})}),t==="altin"){var se=Ur(22.5);c({tip:"ray",x:(se.x0+se.x1)/2,y:se.y1-o*.9,z:se.z,g:(se.x1-se.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),Q.rayTakim(se.x0+.3,se.x1-.3,[se.y1-o*.9],se.z)}n>=20&&!S.gorev&&r.forEach(function(Ft,Kt){!Ft.zirh&&Ft.tip!=="fici"&&Ft.tip!=="kacak"&&Ft.tip!=="robot"&&(Kt+S.di)%3===0&&(Ft.zirh=!0,Ft.hp=Ft.mhp=Ft.hp*1.8,Q.hedefSil(Ft),Q.hedefKur(Ft))}),r.forEach(function(Ft){Ft.guc&&(Ft.hp=Ft.mhp=Math.max(i*3.2,Su()*(5+Math.min(3,(S.ras-2)*.7))))}),S.T=r,S.hal="vur",ub();var K=S.gorev;hn(t==="renk"?"Yaln\u0131z "+sp[K.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:S.ras===2&&!S.gucS&&(S.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":S.ras<1?"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!S.di?un.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(S.rz?" R\xFCzg\xE2r "+(S.rz>0?"\u25B6":"\u25C0"):""),K?0:2800)}function ZS(n){var t=Ur(20),e=S.boss&&!S.boss.dus?S.boss:null,i=e||ii.kur(S.b,n,60),r=t.x1-t.x0;!e&&S.b>=15&&(i.top=0,i.H.forEach(function(s){s.hp=Math.max(s.hp,Su()*(s.cek?8:2.2)),i.top+=s.hp})),i.o=Math.min(.0275,r/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(r-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,S.boss=i,Q.bossKoy(i),S.T=i.H.filter(function(s){return!s.pr||!s.pr.yok}).map(function(s){var a={tip:"boss",q:s,cek:s.cek,r:s.r*i.o*1.08,hp:s.can===void 0?s.hp:s.can,mhp:s.hp,guc:s.cek&&S.b>=15?1:0,renk:s.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:s.zirh,x:0,y:0,z:i.z+Q.bossOn(i,s)*i.o+.14};return Q.hedefKur(a),a}),S.hal="vur",e||hn(i.Q.cag,2600)}function ap(n,t,e){var i=S.boss,r=ii.yeri(i,e,n,t);return{x:i.X+(r.x-190)*i.o,y:i.taban+(400-r.y)*i.o}}function qS(n){var t=S.boss,e=n.q.pr,i=t.Q;Q.bossDok(e.no),e.yok=!0;var r=S.T.filter(function(s){return!s.cek}).length;r?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(s){return t.p[s].yok})?hn(i.dus,2400):hn("Par\xE7a koptu! Kalan: "+r,1500):(t.asama=2,t.kt=0,Ne("celik"),hn("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function JS(n){var t=S.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,Q.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),Q.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),hn(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function $S(){var n=S.boss,t=ap(190,200),e=!Y.bs[n.id],i=ii.odul(S.b,e);n.dus=1,Q.bossYik(),S.at.forEach(function(s){Q.sandikSil(s.m)}),S.at=[],Ne("buyuk"),Y.bs[n.id]=(Y.bs[n.id]||0)+1,S.odul=i,S.ilk=e,ss(i);for(var r=0;r<9;r++)Q.duman(t.x+(je()-.5)*330*n.o,t.y+(je()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);Q.altinSac(t.x,t.y,n.z+2),ks(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),lp(),hn(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function jS(n){var t=S.boss;if(t&&S.hal==="vur"&&!t.dus&&(ii.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-S.b*.05)+je()*1.2;var e=ap(t.Q.at[0],t.Q.at[1]),i=2.3,r=8,s=(je()-.5)*4,a=-He-Q.tank.olcu.L*.3,o=t.z+2.2,l=Q.sandikKoy(e.x,o,1.3);Ne("roket"),S.at.push({m:l,x:e.x,y:e.y,z:o,vx:(s-e.x)/i,vy:(1.4+Q.yuk(a)-e.y)/i+r*i/2,vz:(a-o)/i,yc:r,a:0,r:.95}),S.atS||(S.atS=1,hn("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function Du(n){if(Q.sandikSil(n.m),n.tur){Q.duman(n.x,n.y,n.z,4,1.5,Q.topRenk());return}Q.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),Q.duman(n.x,n.y,n.z,2,1.1)}function QS(n,t,e,i){for(var r=0;r<S.at.length;r++){var s=S.at[r],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((s.x-t)*a+(s.y-e)*o+(s.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-s.x,e+o*c-s.y,i+l*c-s.z)<s.r+n.r){var h=6+Math.min(24,Math.floor(S.b/2));return S.at.splice(r,1),Du(s),Ne("kir"),ss(h),ks(s.x,s.y+1,s.z,"Havada! +"+h,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&S.isabet++),!0}}return!1}function tb(n){Ne("buyuk"),Q.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),Q.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),S.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&na(t,1e6,!1,!1)}),hn("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function eb(n){var t=Cl(6,n.r,je).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!S.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function nb(n,t,e){var i=tg[(S.b-1)%tg.length],r=oe.DEV[i],s=Ur(19),a=r.don?344:400,o=Math.max(0,s.y0-.7),l=Math.min(.0285,(s.x1-s.x0)/(r.asili?450:392),(s.y1+(r.asili?2.4:.5)-o)/(r.asili?440:a));r.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(s.x0+s.x1)/2,h=Q.devKur(i,l,c,o,s.z);S.dev={tip:i,o:l,x:c,y:o,z:s.z,don:r.don,asili:r.asili,aci:0,dus:0,pv:r.don?172:200},S.T=r.P.map(function(d,f){var u=f===r.P.length-1,p={tip:"dev",son:u,kilit:u,px:d[0],py:d[1],r:d[2]*l*1.06,hp:u?n*3.2:n*1.5,mhp:u?n*3.2:n*1.5,renk:u?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!u&&S.b>5&&f%2===0,x:0,y:0,z:s.z+h+.25};return Q.hedefKur(p),p}),S.b>=3&&e(c,o+250*l,128*l,s.z+h+2.6,.8+Math.min(.6,S.b*.03)),S.hal="vur",hn(r.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function ib(n,t){var e=S.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,r=(n.py-e.pv)*e.o,s=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-r*s,n.y=e.y+(400-e.pv)*e.o-(i*s+r*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=S.boss,l=n.q,c=ap(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var h=Ie*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){h=(Ie*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,h*9,(1-h)*9)),n.x=n.bx+Math.sin(Ie*.8+n.faz*9)*.3,n.y=n.by+h*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){rb(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=S.donen,f=Ie*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(h)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(h)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var u=Math.max(0,Math.min(1,.5+Math.sin(h)*1.15));u=u*u*(3-2*u),n.c=u,n.y=n.by+u*n.yuk,n.x=n.bx,n.vur=u>.35}else n.x=n.bx,n.y=n.by}function wg(n){for(var t=S.alan,e=null,i=-1,r=0;r<7;r++){var s=t.x0+je()*(t.x1-t.x0),a=t.z0-je()*(t.z0-t.z1),o=Math.min(6,Math.hypot(s-n.bx,a-n.z))*.6;S.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(s-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[s,a])}n.wx=e[0],n.wz=e[1]}function rb(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),S.hal!=="vur"||S.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&ab(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&wg(n);var e=n.wx-n.bx,i=n.wz-n.z,r=Math.hypot(e,i),s=n.hz*(n.kos?1.8:1);if(r<.15)n.wx=void 0,n.bekR=.5+je()*.9;else{s=Math.min(s,r*3+.3),n.vx=e/r*s,n.vz=i/r*s,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}S.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,h=(n.guc||l.guc?3:2.5)-Math.abs(c);h>0&&(n.bx=Math.max(S.alan.x0,Math.min(S.alan.x1,n.bx+((c||S.T.indexOf(n)-S.T.indexOf(l))>0?1:-1)*Math.min(h,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function sb(n){if(!(S.tip!=="robot"||S.hal!=="vur"||S.tamir>0||bi()||bt.iz>0)&&!((S.atB-=n)>0)){var t=S.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(je()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,S.atB=Math.max(3,5.4-S.ras*.42)+je()}}}function ab(n){var t=S.ras>=5&&je()<.5?2:1,e=Q.tank.olcu,i=Math.max(1.9,2.7-S.ras*.14),r=7.5;Ne("havan"),n.bekR=.5;for(var s=0;s<t;s++){var a=Math.max(-Hl,Math.min(Hl,yn+(S.ras>=3?es*.35:0)+(t>1?(s?1:-1)*(e.en+.7):0))),o=-He-e.L*.25,l=n.x+.9,c=2.3,h=n.z+.6;Q.duman(l,c,h,2,.7,12171700),S.at.push({tur:"top",m:Q.topAl(),x:l,y:c,z:h,vx:(a-l)/i,vy:(e.yuk*.55+Q.yuk(o)-c)/i+r*i/2,vz:(o-h)/i,yc:r,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var eg=3;function ob(n){S.tamir>0||(S.kal--,Ne(Y.pr.zh?"celik":"yumus"),Y.pr.zh&&Q.parcala(n.x,n.y+.3,n.z-.4,.5,"#8b939a",7,.9),Q.duman(n.x,n.y,n.z,5,1.7,Q.topRenk(),0,.4,.4,.5),S.kal<=0?(S.tamir=eg,Ds(),hn("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",eg*1e3)):hn("Kalkan: "+S.kal+" kald\u0131. Yana ka\xE7!",1500))}function lb(n){for(var t=S.at.length-1;t>=0;t--){var e=S.at[t],i=Q.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var r=Math.abs(e.x-yn)<i.en+(e.tur?.25:0)&&e.z>-He-i.L*.6;if(e.tur){e.t+=n,r&&e.y<i.yuk+kl+.2?(ob(e),Q.sandikSil(e.m),S.at.splice(t,1)):e.y<Q.yuk(e.z)+.35&&(Q.duman(e.x,e.y,e.z,3,1.3,Q.topRenk()),Q.sandikSil(e.m),S.at.splice(t,1),!e.say&&Math.abs(e.hx-yn)<i.en+2.4&&(S.kac=(S.kac||0)+1,S.kac===1&&hn("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<Q.yuk(e.z)+(r?i.yuk*.8:.5)&&(Du(e),Ne("kir"),S.at.splice(t,1))}var s=S.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=s[t];Q.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var tn=Q.filo,bt={},sr=uo(),ar=uo(),Xd=uo(),cb={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function Rg(){var n=Q.tank.olcu;bt.bm==="pilot"&&setTimeout(op,0),bt={iz:0,lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){tn.L[t]&&tn.birak(tn.L[t],yn+(e?1:-1)*(n.en+1.4),n.tepe+1,-He+1)}),tn.L.bd&&(tn.L.bd.bomba.visible=!0),tn.lazerKapa()}function hb(n,t){return!!tn.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function ub(){if(!(!S.gz&&!Y.pr.rd)){var n=S.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!S.gorev||S.gorev.tur!=="renk"||t.renk===S.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,Math.max(Y.pr.rd,S.gz?S.b<12?1:S.b<25?2:3:0)).forEach(function(t){t.isr=1})}}function fb(n){var t=Q.tank.olcu,e=tn.L.sl,i=tn.L.bd,r=Q.yuk(-He),s=S.hal==="vur"&&Ie-S.sonAt<6;if(Q.isaret(S.hal==="vur"?S.T.filter(function(b){return b.isr}):[],Ie),e){var a=bt.he;if(!a||a.hp<=0||!Zi(a)||(bt.heT-=n)<0){var o=s?cp(e.p.x,e.p.y,e.p.z):[];a=bt.he=o.length?o[Math.min(o.length-1,Math.floor(je()*2))]:null,bt.heT=4+je()*2,bt.yn=je()<.5?-1:1}var l=Y.dn.lz>=2&&S.at.filter(function(b){return b.tur&&b.t>.25&&b.t<b.T-.5&&Math.abs(b.hx-yn)<t.en+.4})[0];if((bt.sT-=n)<0&&(bt.sT=3+je()*3,bt.slot=Math.floor(je()*3)),S.hal==="git"&&S.gz)sr.set(Math.sin(Ie*.8)*5,5.2+Math.sin(Ie*.5),-S.sx-9),ar.set(Math.sin(Ie*1.3)*9,1,-S.sx-19),!S.gzS&&Math.abs(e.p.z-sr.z)<6&&(S.gzS=1,hn("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+cb[S.D[S.di]]+" var!",2600)),tn.uc(e,sr,ar,17,n,Ie,S.rz);else if(s&&a){var c=8.2+Math.sin(Ie*.5)*1.2;sr.set(a.x+bt.yn*(3.2+Math.sin(Ie*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(Ie*.9)*.7)),a.z+c),ar.set(a.x,a.y,a.z),tn.uc(e,sr,ar,12,n,Ie,S.rz)}else{var h=[[-t.en-1.4,t.tepe+.7,.4],[-t.en-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][bt.slot];sr.set(yn+h[0],r+h[1],-He+h[2]),ar.set(yn+Math.sin(Ie*.6)*5,2,-He-16),tn.uc(e,sr,ar,14,n,Ie,S.rz)}if(s&&a&&(jm-=n)<0&&e.p.distanceTo(ar)<15&&!(bt.lzS>0)){jm=1.9-.3*Y.pr.rd;var d=tn.namlu(e,Jn),f=Mg.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();Fi.push({t:"dr",g:Q.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:cr(Y.nm)*.55,om:1})}if(Y.dn.lz&&(bt.lzT-=n,!(bt.lzS>0)&&bt.lzT<0&&S.hal==="vur"&&(l||s&&a)&&(bt.lzS=bt.lzB=l?.75:1.3,bt.lzH=l||a,Ne("lazer")),bt.lzS>0)){var u=bt.lzH,p=u.tur?S.at.indexOf(u)<0:u.hp<=0||S.hal!=="vur";p?bt.lzS>.3&&(bt.lzS=.3):(bt.lx=u.x,bt.ly=u.y,bt.lz=u.z+(u.tur?0:.15)),bt.lzS-=n,tn.lazer(e,bt.lx,bt.ly,bt.lz,Math.min(1,(bt.lzB-bt.lzS)/.3,bt.lzS/.3)),!p&&bt.lzS<=.3&&!bt.lzV&&(bt.lzV=1,u.tur?(S.at.splice(S.at.indexOf(u),1),Q.sandikSil(u.m),Q.duman(u.x,u.y,u.z,3,1.1,Q.topRenk()),ks(u.x,u.y+1,u.z,"Dron korudu!","#fff")):(Q.duman(u.x,u.y,u.z+.3,2,.8,9079430),na(u,cr(Y.nm)*(.8+Y.dn.lz*.5),!1,!1))),bt.lzS<=0&&(bt.lzV=0,bt.lzT=7-Y.dn.lz*1.1,tn.lazerKapa())}}if(i&&(bt.bmT=Math.max(0,bt.bmT-n),bt.bm==="pilot"))if(S.hal!=="vur")Yd(),bt.bmT=0;else{var y=bg(),g=Sg(),m;if(Math.abs(y)+Math.abs(g)>.12)bt.dur=0,bt.px+=Math.max(-1,Math.min(1,i.p.x+y*3.4-bt.px))*n*14,bt.pz+=Math.max(-1,Math.min(1,i.p.z-g*3.4-bt.pz))*n*14;else if(bt.dur||(bt.dur=1,bt.px=i.p.x+i.v.x*.12,bt.pz=i.p.z+i.v.z*.12),m=Nu(bt.px,bt.pz),m){var _=1-Math.exp(-n*3);bt.px+=(m.x-bt.px)*_,bt.pz+=(m.z-bt.pz)*_}bt.px=Math.max(-13,Math.min(13,bt.px)),bt.pz=Math.max(-S.sx-Pu-13,Math.min(-He-3,bt.pz));var A=7.5;S.T.forEach(function(b){b.gel!==0&&Math.hypot(b.x-bt.px,b.z-bt.pz)<4&&(A=Math.max(A,b.y+b.r+2.2))}),bt.py+=(Math.min(13,A)-bt.py)*(1-Math.exp(-n*2.5)),sr.set(bt.px,bt.py,bt.pz),ar.set(bt.px,0,bt.pz-20),tn.uc(i,sr,ar,19,n,Ie,0),(bt.ps-=n)<=0&&(Yd(),bt.bmT=bt.bmM=3,hn("Dron pilini doldurmaya d\xF6nd\xFC. Bomba h\xE2l\xE2 sende!",1800))}i&&bt.bm!=="pilot"&&(sr.set(yn+t.en*.4+Math.sin(Ie*.35)*1.3,r+t.tepe+1.5+Math.sin(Ie*.6)*.3,-He-1.6+Math.cos(Ie*.35)*.9),ar.set(yn,2,-He-18),tn.uc(i,sr,ar,15,n,Ie,S.rz),!i.bomba.visible&&bt.bmT<1&&(i.bomba.visible=!0))}function bi(){return bt.bm==="pilot"}function Nu(n,t){var e=null,i=3.2;return S.T.forEach(function(r){if(Zi(r)){var s=Math.hypot(r.x-n,r.z-t)-r.r*.5;s<i&&(i=s,e=r)}}),e}function db(){if(bi())return Cg();if(!(!Y.dn.bd||!tn.L.bd||!S||S.hal!=="vur"||S.tamir>0||bt.bmT>0)){var n=tn.L.bd.p;bt.bm="pilot",bt.px=n.x,bt.pz=n.z-2,bt.py=Math.max(7.5,n.y),bt.ps=18,bt.iz=0,Xd.copy(n);var t=S.T.filter(Zi),e=Math.max(1,t.length);bt.or={x:0,z:t.length?0:-He-16},t.forEach(function(i){bt.or.x+=i.x/e,bt.or.z+=i.z/e}),Ds(),hr=!1,S.at=S.at.filter(function(i){return i.tur?(Du(i),!1):!0}),Ne("roket"),op(),hn("Dronu sen u\xE7ur! Hedefin \xFCst\xFCnde BIRAK!",2600)}}function Yd(){bt.bm="esle",hr=!1,Ds(),op()}function op(){var n=bi();yt("bAtes").textContent=n?"BIRAK":"ATE\u015E",yt("tus").classList.toggle("pilot",n),Ls()}function Cg(){var n=tn.L.bd,t=Nu(n.p.x,n.p.z);n.bomba.visible=!1,Ne("tik"),Fi.push({t:"bm",g:Q.mermiAl("bm"),x:n.p.x,y:n.p.y-.5,z:n.p.z,vy:-1,ty:t?t.y:.3,he:t,h:cr(Y.nm)*2.6,r:.3,el:1}),bt.bmT=bt.bmM=t?11-1.6*Y.pr.rd:4,bt.iz=1.5,Yd()}function Zi(n){if(!n.vur||n.hp<=0)return!1;var t=S.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,S.T.map(function(e){return e.no})):!0}var pb={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function na(n,t,e,i){if(n.kilit)return Ne("celik"),n.sal=.5,i&&hn("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return Ne("celik"),i&&hn("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!Zi(n))return n.sal=1,i&&(Ne("yanlis"),S.gorev&&hn(S.gorev.tur==="renk"?"Yaln\u0131z "+sp[S.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=Y.pr.rd>1?1.5:1.3),n.guc&&!i){var r=n.mhp*YS;if(n.hp<=r)return Ne("celik"),n.sal=.4,t>cr(Y.nm)*.8&&!(S.gucT>Ie)&&(S.gucT=Ie+3,hn("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-r)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=cr(Y.nm)*.5)&&(n.kos=1.1,n.sarj=0,n.bekR=0,wg(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<cr(Y.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,S.hasar+=t,e&&i&&(S.tam++,Y.tm++,ks(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),Ne("tam"),ss(1)),n.hp<=.001?(mb(n),!0):(Ne("tik"),Q.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&JS(n),n.tip==="kacak"&&t>=cr(Y.nm)*.8&&eb(n),!0)}function ss(n){S.para+=n,Y.kz+=n}function mb(n){n.hp=0,S.T.splice(S.T.indexOf(n),1),Y.th++,S.kirik++,Ne("kir");var t=S.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?n.guc?22:n.atar?12:8:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(ss(e),ks(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&Q.robotDagil(n.x,n.y,n.z),Q.hedefSil(n),Q.parcala(n.x,n.y,n.z+.2,n.r,pb[n.renk],n.son?14:18,1),Q.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&tb(n),S.hal==="vur")if(n.tip==="boss")n.cek?$S():qS(n);else if(n.tip==="dev"){if(n.son)gb();else if(S.T.length===1){var i=S.T[0];i.kilit=!1,Ne("celik"),Q.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),hn("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else S.T.some(function(r){return r.tip!=="fici"&&(!S.gorev||S.gorev.tur!=="renk"||r.renk===S.gorev.renk)})||lp()}function gb(){var n=S.dev;n.dus=1,Ne("buyuk"),Q.devYik();for(var t=0;t<9;t++)Q.duman(n.x+(je()-.5)*330*n.o,n.y+je()*je()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);lp(),hn(oe.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function lp(){S.tip==="robot"&&Y.dn.rb++,S.kal=Math.min(io(),S.kal+1),S.tamir=0,S.at=S.at.filter(function(n){return n.tur?(Du(n),!1):!0}),S.T.forEach(function(n){n.git=1}),S.gidenler=S.T,S.T=[],S.hal="bitti",S.bek=S.tip==="boss"?3.8:S.tip==="dev"?3:1.5,hr=!1,Q.nisanCiz(null),Q.takimGit(),S.tip!=="dev"&&S.tip!=="boss"&&hn(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][S.di%4],1200),fr()}var Uu=[],xb=0;for(Fd=0;Fd<8;Fd++)fu=document.createElement("div"),fu.className="uc",document.body.appendChild(fu),Uu.push({e:fu,om:0});var fu,Fd;function ks(n,t,e,i,r,s){var a=Uu[xb++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=r,a.e.style.fontSize=s?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function yb(n){Uu.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||dn!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=Q.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function Yl(){var n=Q.tank;return n.ucu(Jn),n.mili(Gl),Mg.copy(Jn).sub(Gl).normalize()}function vb(){var n=Yl(),t=Jn;Fi.push({t:"top",g:Q.mermiAl(Y.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*Bi,vy:n.y*Bi,vz:n.z*Bi,r:.2+Y.gv*.05,h:Su()*PS(),del:!!Y.sl.ry,v:[],om:4.5,is:0,iz:[],say0:S.hal==="vur"}),S.sonAt=Ie,S.hal==="vur"&&S.atis++,Vd=.32,mu=kS(Y.hz)*(ur(4)?.82:1),Q.duman(t.x,t.y,t.z-.2,4,.5+Y.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),Ne("top")}function _b(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function Mb(){for(var n=Yl(),t=Jn.x,e=Jn.y,i=Jn.z,r=n.x*Bi,s=n.y*Bi,a=n.z*Bi,o=[],l=Math.min(3.2,_b(S.b)*(S.gz?1.6:1)*(gu("col")?.6:1)*(1+.4*Y.pr.pj+(ur(2)?.5:0))),c=0;c<l&&o.length<180;){for(var h=0;h<3;h++){var d=i,f=e,u=t;if(s-=Iu/60,r+=S.rz*ku/60,t+=r/60,e+=s/60,i+=a/60,c+=1/60,e<Q.yuk(i)||zu(u,f,d,t,e,i))return o}o.push(t,e,i)}return o}function Sb(){for(var n=Yl(),t=Jn.x,e=Jn.y,i=Jn.z,r=n.x*Bi,s=n.y*Bi,a=n.z*Bi,o=0;o<230;o++){var l=t,c=e,h=i;s-=Iu/60,r+=S.rz*ku/60,t+=r/60,e+=s/60,i+=a/60;for(var d=null,f=0;f<S.T.length;f++){var u=S.T[f];if(!(h<u.z||i>u.z||h===i)){var p=(h-u.z)/(h-i),y=l+(t-l)*p,g=c+(e-c)*p;Math.hypot(y-u.x,g-u.y)<u.r+.12&&(d={x:y,y:g,z:u.z+.4,on:Y.pr.pj>1&&Zi(u)})}}if(d)return d;var m=zu(l,c,h,t,e,i);if(m)return{x:t,y:e,z:m.z+.4};if(e<Q.yuk(i)+.08)return{x:t,y:Q.yuk(i)+.14,z:i,yer:1}}return null}function bb(n,t){(S.kt||[]).forEach(function(c){Q.sandikSil(c.m)}),S.kt=[];var e=Y.pr.db;if(!(!e||t-n<8))for(var i=Math.min(1+e,Math.floor((t-n)/5)),r=0;r<i;r++){var s=e>2&&r%2===1,a=s?.85:e>1&&r%2===0?.56:.4,o=-(n+3+(t-n-3)*r/i),l=(je()-.5)*1.2;S.sn=S.sn.filter(function(c){return Math.abs(c.z-o)>a+c.s*.6?!0:(Q.sandikSil(c.m),!1)}),S.kt.push({x:l,z:o,r:a,l:s?0:a>.5?8:7,y:r%2?1:-1,h:0,d:0,m:Q.kutukKoy(l,o,a,s?0:a>.5?8:7)})}}function Eb(n){var t=Q.tank.olcu,e=-He-(t.bic||t.L*.52),i=0;return S.kt?(S.kt=S.kt.filter(function(r){var s=r.m;if(r.h<2){var a=e-i-r.r;if(r.z>a&&r.z<-He+t.L*.5&&Math.abs(r.x-yn)<t.en+(r.l/2||r.r)){r.h||(r.h=1,Ne("tik"),Q.duman(r.x,Q.yuk(r.z)+.4,r.z,3,1),S.ktM||(S.ktM=1,hn("K\xFCt\xFC\u011F\xFC it, yoldan at!",1500)));var o=r.z-a;r.d+=o,r.z=a,s.rotation.x-=o/r.r,r.l||(r.x+=(yn-r.x)*Math.min(1,n*2))}if(r.h&&(i=e-r.z+r.r),r.d>6||r.h&&r.z<-S.sx-Q.tank.olcu.L*.5+.4){r.h=2,r.v=r.y*(5.5+je()*1.5),r.vy=2.6;var l=[0,5,8,12][Y.pr.db];Ne("kir"),ss(l),ks(r.x,Q.yuk(r.z)+2.2,r.z,"Yol a\xE7\u0131ld\u0131! +"+l,"#F7DF93",!0)}return s.position.set(r.x,Q.yuk(r.z)+r.r,r.z),!0}return r.x+=r.v*n,r.vy-=12*n,r.yk=Math.max(0,(r.yk||0)+r.vy*n),!r.yk&&r.vy<0&&(r.vy*=-.35),r.l&&(s.rotation.y+=(r.y*-1.35-s.rotation.y)*Math.min(1,n*3)),s.rotation.x-=Math.abs(r.v)*n/r.r,s.position.set(r.x,Q.yuk(r.z)+r.r+r.yk,r.z),Math.abs(r.x)>12?(Q.duman(r.x,.6,r.z,3,1.2),Q.sandikSil(s),!1):!0}),i):0}function zu(n,t,e,i,r,s){var a=S.duvar;if(S.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||s>l.z||e===s)){var c=(e-l.z)/(e-s),h=n+(i-n)*c,d=t+(r-t)*c;if(Math.abs(h-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function Tb(n){if(S.seri=(S.seri||0)+1,S.seri%3===0){var t=Math.min(8,S.seri/3+1);ss(t),ks(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+S.seri+"! +"+t,"#F7DF93",!0)}}function Vl(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function cp(n,t,e){var i=S.T.filter(Zi);return i.sort(function(r,s){return Vl(r,n,t,e)-Vl(s,n,t,e)}),i}function Ab(){if(!(!Y.sl.rk||oo>0||S&&S.tamir>0||!S||S.hal!=="vur")){var n=cp(0,2,-He-Pu);if(n.length){oo=9,Ne("roket");for(var t=0;t<4;t++){var e=Q.tank.rkUcu(Jn),i=t%2?1:-1;Fi.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:cr(Y.nm)*1.2,r:.3,om:4})}}}}function wb(){if(!(!Y.sl.hv||lo>0||S&&S.tamir>0||!S||S.hal!=="vur")){var n=S.T.filter(Zi);if(n.length){var t=null,e=-1;n.forEach(function(r){var s=n.filter(function(a){return Vl(r,a.x,a.y,a.z)<4.6}).length;s>e&&(e=s,t=r)}),lo=12,Ne("havan");var i=Q.tank.hvUcu(Jn);Q.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),Fi.push({t:"hv",g:Q.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:cr(Y.nm)*2,r:.4})}}}function Rb(n,t,e,i){var r=null,s=2;return S.T.forEach(function(a){if(!(a.gel<.3||a.cek&&S.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!Zi(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(S.tip==="siper"||S.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&s>1){s=1,r=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=s)){var h=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(h-a.x,d-a.y);f<a.r+n.r*.6&&(s=c,r=a,n.dx=f,n.cx=h,n.cy=d)}}}}),r}function Cb(n){for(var t=Fi.length-1;t>=0;t--){var e=Fi[t],i=e.x,r=e.y,s=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr"&&(e.vy-=Iu*n,e.vx+=S.rz*ku*n),e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),S.at.length&&QS(e,i,r,s)){e.g&&(e.g.visible=!1),Fi.splice(t,1);continue}var o=S.hal==="vur"&&Rb(e,i,r,s);if(o)if(e.t==="top"){var l=e.dx<o.r*.2,c=Zi(o)||o.cek;na(o,e.h,l,!0)&&!e.say&&(e.say=1,e.say0&&S.isabet++,Tb(o)),e.del||!c?e.v.push(o):a=!0}else na(o,e.h,!1,!1),a=!0;if(!a&&e.t!=="dr"){var h=zu(i,r,s,e.x,e.y,e.z);h&&(a=!0,e.t==="top"&&(Ne(h.plaka?"celik":"tik"),Q.parcala(e.x,e.y,h.z+.4,.5,h.plaka?"#8b939a":"#cbb58a",5,.7),Q.duman(e.x,e.y,h.z+.5,3,.8),!h.plaka&&(S.dv=(S.dv||0)+1)%4===0&&hn("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,Q.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var d=Q.yuk(e.z);e.y<d+.1&&(a=!0,e.t==="top"&&Q.duman(e.x,d+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(S.seri=0),S.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=Q.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=cp(e.x,e.y,e.z)[0]),e.he){var f=e.he.x-e.x,u=e.he.y-e.y,p=e.he.z+.2-e.z,y=Math.hypot(f,u,p)||1,g=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(f/y*21-e.vx)*g,e.vy+=(u/y*21-e.vy)*g,e.vz+=(p/y*21-e.vz)*g,y<e.he.r*.8+.3&&(Q.duman(e.x,e.y,e.z,3,1.2,11579046),na(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,Q.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||S.hal!=="vur")&&(a=!0)}else if(e.t==="bm"){if(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)){a=!0,Q.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),Q.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),Ne("buyuk");var m=0;S.T.slice().forEach(function(_){S.hal==="vur"&&Zi(_)&&Vl(_,e.x,e.y,e.z)<5.2&&(m++,na(_,e.h,!1,!1))}),e.el&&hn(m>1?"Tam \xFCst\xFCne! "+m+" hedef birden!":m?"Tam \xFCst\xFCne!":"Az kald\u0131! Dron birazdan yine haz\u0131r.",1500)}}else e.p+=n/1.15,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*5.5,e.vx=e.x-i,e.vy=e.y-r,e.vz=e.z-s,e.p>=1&&(a=!0,Q.duman(e.x,e.y,e.z+.5,6,2.4,11051670),Ne("buyuk"),S.T.slice().forEach(function(_){S.hal==="vur"&&Zi(_)&&Vl(_,e.x,e.y,e.z)<4.6&&na(_,e.h,!1,!1)}));a?(e.g&&(e.g.visible=!1),Fi.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):Q.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+Y.gv*.14:1)}}function Ig(){Fi.forEach(function(n){n.g&&(n.g.visible=!1)}),Fi=[]}function Ib(n,t){var e=oe.rng(n*577+29),i=[],r=[],s=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){r.push(a?r[a-1]+HS:30);var c=r[a]+6,h=a?r[a-1]+26:7;for(l=c;l-h>6;)o=Math.min(l-h,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*s*(.62+e()*.38)}),l-=o+e()*1.5}return{X:r,T:i}}function hp(n){Lu(n)?Yb(n):bu(n)}function bu(n,t){S&&Fu(),S=t?{gr:t}:null,sa(),S=null;var e=t?t.D:XS(n),i=Ib(n,e.length);He=0,pi=0,Pl=0,kl=0,yn=es=eo=0,Mu="";var r=[];t&&t.ar==="dere"&&(e.forEach(function(s,a){var o=a?i.X[a-1]+16:16;i.X[a]-o>9&&r.push({z:-o,w:5.4})}),i.T=i.T.filter(function(s){return!r.some(function(a){return Math.abs(a.z-s.z)<(a.w+s.w)/2+.8})})),Mu="",np(Eg(n,t),n,i.X[e.length-1],i.T),r.forEach(function(s){Q.dereKoy(s.z,s.w)}),S={gr:t||null,dr:r,b:n,D:e,at:[],rz:0,X:i.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:i.X[0],kal:io(),tamir:0},Fi=[],Rg(),oo=lo=0,ns=0,Nr=.16,Ds(),hr=!1,ri("oyun"),FS(n),Pg(),hn(n===1?un.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":t?rp()?"Do\u011Fru se\xE7im! Sonunda fazladan alt\u0131n var.":Ps[t.ar].ad+" zorlu! Dikkatli s\xFCr.":ii.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+oe.TEMA[ro(n)].ad,3200)}function Fu(){Ig(),Q.temizle(),Q.ruzgarKoy(0),Q.nisanCiz(null),Q.izCiz(null),Q.bariyerSil()}function Pg(){(S.gidenler||[]).forEach(Q.hedefSil),S.duvar.forEach(function(l){l.m&&Q.nesneSil(l.m)}),S.donen&&Q.nesneSil(S.donen.g),S.duvar=[],S.donen=null,S.hal="git",S.di++,S.sx=S.X[S.di],S.gidenler=null,S.dev=null,S.gorev=null,S.iz=null,S.gz=hb(S.b,S.di),S.gzS=0,Wl(),S.sn.forEach(function(l){Q.sandikSil(l.m)});var n=oe.rng(S.b*71+S.di*13),t=S.di?S.X[S.di-1]+8:8,e=S.sx-3,i=3+Math.floor(n()*2);S.sn=[];for(var r=0;r<i;r++){var s=1+Math.floor(n()*3)*.16,a=(n()-.5)*(S.b<3?2.2:5.4),o=-(t+(e-t)*((r+.2+n()*.6)/i));S.sn.push({x:a,z:o,s,m:Q.sandikKoy(a,o,s)})}bb(t,e),S.bar=0,Q.bariyer(-S.sx-Q.tank.olcu.L*.5-1.1,Q.tank.olcu.en+Hl+.3),Q.bariyerAc(0)}function Pb(n){Ie+=n,Vd*=Math.exp(-n*9),mu=Math.max(0,mu-n),oo=Math.max(0,oo-n),lo=Math.max(0,lo-n);var t=Q.tank,e=t.olcu;S.gidenler&&S.gidenler.forEach(function(R){R.git=Math.max(0,R.git-n*1.3)}),S.tamir>0&&(S.tamir-=n)<=0&&(S.kal=io(),S.tamir=0,hn("Tank haz\u0131r!",1200));var i=S.tamir>0;i&&je()<n*2.5&&Q.duman(yn+(je()-.5)*e.en,e.yuk,-He,1,.8,10132118,0,.6,0,.3);var r=S.dr.some(function(R){return Math.abs(-He-R.z)<R.w/2+e.L*.4}),s=i||bi()?0:Sg(),a=s*_g*(jd()?Math.min(1.12,Km()):Km())*(r&&gu("dere")?.5:r?.85:gu("kar")?Math.min(1,.85+.05*Y.pr.kp):1)*(s<0?.7:1);pi+=Math.max(-26*n,Math.min(26*n,a-pi));var o=Math.max(0,S.di?S.X[S.di-1]-2:0,S.sx-26),l=He+pi*n;l>S.sx&&(l=Math.max(He>S.sx?He:S.sx,Math.min(l,S.sx)),pi>0&&(pi=0),s>.3&&S.hal==="vur"&&!(S.uyT>0)&&(S.uyT!==void 0&&hn("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),S.uyT=5)),l<o&&(l=Math.max(l,Math.min(He,o)),pi<0&&(pi=0)),S.uyT&&(S.uyT=Math.max(0,S.uyT-n)),He=l,r&&Math.abs(pi)>1.5&&je()<n*16&&Q.duman(yn+(je()<.5?-1:1)*e.en*.9,.4,-He-e.L*.35+je()*e.L*.7,1,1,14477548,(je()-.5)*2,1.6,0,.4);var c=gu("kar")&&Y.pr.kp<2?5+3*Y.pr.kp:17;es+=Math.max(-c*n,Math.min(c*n,(i||bi()?0:bg())*4.6*IS()-es)),yn+=es*n;var h=In<Cn?2.1:Hl;Math.abs(yn)>h&&(yn=h*Math.sign(yn),es=0),eo+=(-es*.055-eo)*(1-Math.exp(-n*6)),Jm+=(Math.abs(pi)>.3?pi:Math.abs(es)*.6)*n;var d=e.L*.42,f=Q.yuk(-He-d),u=Q.yuk(-He+d);kl+=(Math.max((f+u)/2,Q.yuk(-He)-.06)-kl)*(1-Math.exp(-n*20)),Pl+=(Math.atan2(f-u,2*d)*(1-.07*Y.pr.db-(ur(3)?.35:0))-Pl)*(1-Math.exp(-n*6)),Math.abs(pi)+Math.abs(es)>2&&je()<n*7&&Q.duman(yn+(je()<.5?-1:1)*e.en*.8,Q.yuk(-He+e.L*.5)+.25,-He+e.L*.5*(pi<0?-1:1),1,.9,0,0,.2,1,.3);var p=bi()?0:(Ri.yuk?1:0)-(Ri.asa?1:0),y=bi()?0:(Ri.sag?1:0)-(Ri.sol?1:0);if(p!==S.ny&&(S.ny=p,wl=0),y!==S.nx&&(S.nx=y,Al=0),p?(wl=Math.min(1,wl+n*1.8),Nr=Math.max(-.2,Math.min(1.46,Nr+p*n*(.17+wl*.95)))):wl=0,y?(Al=Math.min(1,Al+n*1.8),ns=Math.max(-1.15,Math.min(1.15,ns+y*n*(.17+Al*1.05)))):Al=0,bi()&&(Ke.x=Ke.y=0),Ke.x||Ke.y){var g=1-Math.exp(-n*20),m=Math.max(-1.15,Math.min(1.15,ns+Ke.x*g)),_=Math.max(-.2,Math.min(1.46,Nr+Ke.y*g));Ke.x=m===ns?0:Ke.x*(1-g),Ke.y=_===Nr?0:Ke.y*(1-g),ns=m,Nr=_,Math.abs(Ke.x)+Math.abs(Ke.y)<1e-5&&(Ke.x=Ke.y=0)}var A=Eb(n);if(S.sn=S.sn.filter(function(R){if(-He-R.z<(e.bic||e.L*.52)+A+R.s*.5&&R.z+He<e.L*.52+R.s*.5&&Math.abs(R.x-yn)<e.en+R.s*.45){var F=Q.yuk(R.z);Q.sandikSil(R.m),Q.parcala(R.x,F+R.s*.5,R.z,R.s*.8,"#D2A566",14,.9),Q.duman(R.x,F+.5,R.z,3,1.1),Ne("kir");var L=[1,2,3,5][Y.pr.db];return ss(L),ks(R.x,F+2+e.yuk,R.z,"+"+L,"#F7DF93",!0),!1}return!0}),S.hal==="git"){var b=S.sx-He;(b<.6||b<9&&Math.abs(pi)<.6)&&Ag()}else if(S.hal==="bitti"&&(S.bek-=n)<=0)if(S.di+1<S.D.length)Pg();else{kb();return}if(S.bar+=((S.hal==="bitti"?1:0)-S.bar)*(1-Math.exp(-n*4)),Q.bariyerAc(S.bar),S.dev&&!S.dev.dus){var P=S.dev;P.don?P.aci+=n*.32:P.tip==="gemi"?P.aci=Math.sin(Ie*.9)*.045:P.asili&&(P.aci=Math.sin(Ie*.8)*.06)}bt.iz>0&&(bt.iz-=n);var M=bi()||bt.iz>0;jS(M?0:n),lb(n),sb(n),S.T.slice().forEach(function(R){ib(R,M?n*.5:n)});var x=S.hal==="bitti"?Math.min(1,Math.max(0,S.bek/1.5)):1;S.gd=S.hal==="vur"?Math.min(1,(S.gd||0)+n*1.1):S.hal==="git"?0:x,S.duvar.forEach(function(R){R.yan?(R.x=R.x0+Math.sin(Ie*R.hiz+R.faz)*R.g,R.m.position.x=R.x,R.m.position.y=-(1-S.gd)*9):R.plaka&&(R.y=R.by+Math.sin(Ie*R.hiz+R.faz)*R.g,R.y0=R.y-R.h/2,R.y1=R.y+R.h/2,R.m.userData.p.position.y=Math.max(R.h/2,R.y),R.m.position.y=-(1-S.gd)*11)}),S.donen&&(S.donen.g.userData.d.rotation.z=Ie*S.donen.h,S.donen.g.position.y=-(1-S.gd)*11),t.kule.rotation.y=-ns-eo,t.namlu.rotation.z=Nr,t.kok.position.set(yn,kl,-He),t.kok.rotation.set(Pl,eo,0),t.guncelle(Jm,Vd,Ie),Q.durus(Q.kamera,-He,0,yn*(In<Cn?.45:.75)),Tu()&&(Q.icKam(Nr),Gb()),Kd=bi()||bt.iz>0?1:0,so&&bt.or&&(bi()&&Xd.lerp(tn.L.bd.p,1-Math.exp(-n*2)),Q.dronTakip(Xd,bt.or)),Tu()!==!!fp&&Ls(),bi()&&hr&&(hr=!1,Cg());var T=bi();if(!i&&!T&&!(bt.iz>0)&&(Ri.ates||hr)&&mu<=0&&(vb(),hr=!1),Y.sl.mk&&Ri.ates&&!i&&!T&&($m-=n)<0){$m=.15;var O=Yl(),D=t.mkUcu(Gl);O.x+=(je()-.5)*.06,O.y+=(je()-.5)*.06,Fi.push({t:"mk",g:Q.mermiAl("mk"),x:D.x,y:D.y,z:D.z,vx:O.x*Bi,vy:O.y*Bi,vz:O.z*Bi,r:.1,h:cr(Y.nm)*(ur(4)?.18:.09),om:3}),Ne("mk")}Q.projektor(Y.gv>=3?Y.pr.pj:0,-ns-eo);var G=T?Nu(tn.L.bd.p.x,tn.L.bd.p.z):null;Q.dusecek(T?{x:G?G.x:tn.L.bd.p.x,y:Q.yuk(G?G.z:tn.L.bd.p.z)+.16,z:G?G.z:tn.L.bd.p.z,yer:1,on:G}:Y.pr.pj&&Y.gv>=3&&S.hal==="vur"&&!i?Sb():null),fb(n),Cb(n),Q.adim(n,S.dev?S.dev.aci:0,S.rz)}function kb(){var n=S.atis?S.isabet/S.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(S.b,40));ss(e);var i=rp()?Math.round(S.para*.4):0,r=S.gr&&S.gr.zor?Math.round(S.para*.3):0;ss(i+r),Y.yl[S.b]=Math.max(Y.yl[S.b]||0,t),S.b>=Y.bol&&(Y.bol=S.b+1),Y.gv>=3&&Y.pr.n++;var s=Is().tp;Ei.g[s]=(Ei.g[s]||0)+1,tp();var a=Y.gv>=3&&Rs[Y.pr.n];a&&(!ia(a)||ug(a))&&(a=""),Sn=Math.min(Y.bol,S.b+1),fr(),Ne("bitis"),Rn.ac=!1,yt("sBas").textContent=S.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+S.b+" tamam!",yt("sYil").innerHTML="";for(var o=0;o<3;o++){var l=oe.tuval(128,128),c=l.getContext("2d");c.translate(64,66),Lb(c,54,o<t),yt("sYil").appendChild(l)}yt("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+S.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+S.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(i?"<tr><td>Do\u011Fru donan\u0131m \xF6d\xFCl\xFC</td><td>+"+i+"</td></tr>":"")+(r?"<tr><td>Zorlu yol \xF6d\xFCl\xFC</td><td>+"+r+"</td></tr>":"")+(S.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(S.ilk?" ve kupa":"")+"</td><td>+"+S.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+S.para+"</td></tr>";var h=kg();yt("sNot").textContent=a?(a[0]==="t"?"Yeni tank hediye: ":"Yeni par\xE7a a\xE7\u0131ld\u0131: ")+Jd(a)+(a[0]==="t"?"! Garajdan al.":"!"):h?"Garajda alabilece\u011Fin yeni par\xE7a var: "+h+"!":"R\xFCtben: "+mg().ad;var d=Y.gv>=6?Rs.filter(function(f){return f[0]==="t"&&!ia(f)})[0]:"";d&&(yt("sNot").textContent+=" Gizli tanka "+(Rs.indexOf(d)-Y.pr.n)+" b\xF6l\xFCm kald\u0131."),yt("sGaraj").className=h||a&&a[0]==="t"?"al":"",yt("sDevam").textContent=ii.bossMu(S.b+1)?"Boss b\xF6l\xFCm\xFC!":Lu(S.b+1)?"G\xF6zc\xFC g\xF6revi!":"B\xF6l\xFCm "+(S.b+1),ri("sonuc"),Eu()}function kg(){var n=Cs();if(Y.gv<6&&n>=oe.GOVDE[Y.gv+1].p)return oe.GOVDE[Y.gv+1].ad+" g\xF6vde";var t=vu.filter(function(i){return!Y.sl[i.id]&&Y.gv>=i.gv&&n>=i.p})[0];if(t)return t.ad;if(Y.nm<Ul&&n>=dg(Y.nm))return"g\xFC\xE7l\xFC namlu";if(Y.hz<zl&&n>=pg(Y.hz))return"h\u0131zl\u0131 doldurma";var e=Rs.filter(function(i){return ia(i)&&!ug(i)&&CS(i)&&n>=fg(i)})[0];return e?Jd(e):""}function Lb(n,t,e){n.beginPath();for(var i=0;i<10;i++){var r=-Math.PI/2+i*Math.PI/5,s=i%2?t*.45:t;i?n.lineTo(Math.cos(r)*s,Math.sin(r)*s):n.moveTo(Math.cos(r)*s,Math.sin(r)*s)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function Db(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,Un),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,Un),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var r=0;r<10;r++){var s=-Math.PI/2+r*Math.PI/5,a=r%2?i*.25:i*.56;r?n.lineTo(Math.cos(s)*a,Math.sin(s)*a):n.moveTo(Math.cos(s)*a,Math.sin(s)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var Od="";function Eu(){if(S&&(Od=""),dn==="menu"||!S){var n=sa();!S&&Od!==ro(Sn)+"|"+Sn&&(Od=ro(Sn)+"|"+Sn,np(ro(Sn),Sn,60)),He=0,yn=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(Ie*.4)*.12,n.namlu.rotation.z=.12+Math.sin(Ie*.5)*.04,n.guncelle(0,0,Ie),tn.evde(n,Ie),Q.menuKam(0,Ie),window.__CIZME||Q.ciz(0);return}S.T.concat(S.gidenler||[]).forEach(function(t){Q.hedefCiz(t,Ie)}),Q.nisanCiz(S.hal==="vur"&&!so?Mb():null),Q.izCiz(S.hal==="vur"?S.iz:null),window.__CIZME||Q.ciz(-He),so!==Kd&&(window.__CIZME||Nb(),so=Kd,Tu()!==!!fp&&Ls())}var so=0,Kd=0,Il=0;function Nb(){var n=yt("gecis"),t=yt("sahne");n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),Il=.7,n.style.opacity=1}function Ub(n){if(Il>0){Il=Math.max(0,Il-n);var t=Il/.7;yt("gecis").style.opacity=t*t*(3-2*t)}}function Zd(){var n=S.b!==1||S.di?"":S.hal==="git"?"bIleri":S.hal==="vur"&&!S.atis?"bAtes":"";n!==Zd.h&&(Zd.h=n,["bIleri","bAtes"].forEach(function(t){yt(t).classList.toggle("goster",t===n)}))}var xu=1;function up(n){var t=yt("gtank"),e=t.clientWidth,i=t.clientHeight,r=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*r)||n)&&(t.width=Math.round(e*r),t.height=Math.round(i*r));var s=sa();xu+=(1-xu)*.07,s.kule.rotation.y=Math.sin(Ie*.35)*.2,s.namlu.rotation.z=.1,s.guncelle(0,0,Ie),tn.evde(s,Ie),window.__CIZME||Q.garajCiz(t,s,.85+Ie*.22,2.4+s.olcu.yuk*.7,0,xu)}}function or(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=oe.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var r=document.createElement("b");if(r.textContent=n.ad,t.appendChild(r),n.kd){var s=document.createElement("div");s.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),s.appendChild(o)}t.appendChild(s)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):Cs()<n.p?(c.textContent=n.p-Cs()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p?n.p+" alt\u0131na al":"Hediye! Takal\u0131m",c.onclick=function(){Cs()<n.p||(Y.hc+=n.p,n.al(),fr(),Gn(),Ne("al"),Bu(),n.dene&&Fb(n.dene,n.ad,n.y))}),t.appendChild(c),t}var As=[];function Ou(n,t){Q.resimVar(t)?Q.resim(n,t):As.push([n,t])}function ng(n,t){return function(e){Ou(e,Object.assign({gv:t,nm:Y.nm,boya:Y.sb},n))}}var Ki={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=oe.celik(n,-18,18),oe.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=oe.dik(n,-40,40,oe.BOYA.orman.r.slice(0,3)),oe.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",oe.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",oe.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=oe.celik(n,-110,0),oe.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,Un),n.fill()},dr:function(n){oe.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),oe.tankDron(n,-44,-8,2.2)},bd:function(n){oe.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,Un),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=oe.celik(n,-17,17),oe.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)oe.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",oe.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=oe.celik(n,-17,17),oe.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=oe.BOYA[Y.sb].r[1],oe.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",oe.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",oe.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function ig(n){var t=Rs.indexOf(n)-Y.pr.n;return or({id:"kp_"+n,ad:n[0]==="t"?"Gizli tank":"Gizli par\xE7a",y:t+" b\xF6l\xFCm daha bitir, a\xE7\u0131ls\u0131n.",ciz:function(e){e.fillStyle="#39424A",oe.yuv(e,-52,-30,104,84,12),e.fill(),e.strokeStyle="#39424A",e.lineWidth=12,e.beginPath(),e.arc(0,-32,28,Math.PI,0),e.stroke(),e.fillStyle="#E2B23C",e.font="900 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("?",0,15)},kilit:t+" b\xF6l\xFCm sonra"})}function rg(n){var t=n?Fr[n]:{ad:"Titan",y:"\u0130lk b\xFCy\xFCk tank\u0131n."},e=!n||Y.pr.ac[n],i=Y.pr.tp===n;return or({id:"t"+n,ad:t.ad,y:t.y,ciz:function(r){Ou(r,{gv:6,nm:Y.nm,boya:Y.sb,tp:n,sl:{}})},p:0,var:i,bitti:e?i?"Se\xE7ili":"Se\xE7":"",tikla:e&&!i?function(){Y.pr.tp=n,fr(),Gn(),Ne("al"),Bu()}:null,dene:"t"+n,al:function(){Y.pr.ac[n]=1,Y.pr.tp=n}})}var zb={db:"K\xFCt\xFCkleri \xF6n\xFCne katt\u0131!",kp:"Karl\u0131 tepeye t\u0131rman\u0131yor!",zh:"Toplar z\u0131rhtan sekiyor!",pj:"Hedefleri tek tek buluyor!",mt:"H\u0131zlan\u0131yor!",rd:"Saklanan robotlar\u0131 buldu!"},Lg=0;function Fb(n,t){var e=n[0]==="t";Lg=yt("garaj").scrollTop,sa(),yt("dnA").textContent=t,yt("dnY").textContent=e?Fr[+n[1]].y:zb[n.slice(0,2)],ri("deneme"),Q.deneme.basla(e?n:n.slice(0,2),+n[e?1:2],Ne)}function Dg(){dn==="deneme"&&(Q.deneme.bitir(),Bl="",ri("garaj"),yt("garaj").scrollTop=Lg)}yt("dnG").onclick=Dg;function Bu(){yt("gPara").textContent=Cs();var n=yt("gliste");n.innerHTML="",As=[];function t(o){var l=document.createElement("h3");l.textContent=o,n.appendChild(l);var c=document.createElement("div");return c.className="gr",n.appendChild(c),c}var e=t("Tank\u0131n\u0131 b\xFCy\xFCt"),i=Y.gv<6?Y.gv+1:6,r=vu.filter(function(o){return o.gv===i})[0];if(e.appendChild(or({id:"gv",ad:Y.gv<6?oe.GOVDE[i].ad+" g\xF6vde":"Titan g\xF6vde",kd:[Y.gv,6],y:Y.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(r?r.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:ng({},i),p:oe.GOVDE[i].p,bitti:Y.gv>=6?"En b\xFCy\xFCk!":"",al:function(){xu=oe.GOVDE[Y.gv].s/oe.GOVDE[Y.gv+1].s,Y.gv++}})),e.appendChild(or({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[Y.nm,Ul],y:Y.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:Ki.nm,p:dg(Y.nm),bitti:Y.nm>=Ul?"En g\xFC\xE7l\xFC!":"",al:function(){Y.nm++}})),e.appendChild(or({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[Y.hz,zl],y:"Tank daha s\u0131k ate\u015F eder.",ciz:Ki.hz,p:pg(Y.hz),bitti:Y.hz>=zl?"En h\u0131zl\u0131!":"",al:function(){Y.hz++}})),Y.gv>=3){e=t("Usta par\xE7alar\u0131");var s=Rs.filter(function(o){return!ia(o)&&(o[0]!=="t"||Y.gv>=6)})[0];if(["db","kp","zh","pj","mt","rd"].forEach(function(o){var l=Fl[o],c=Y.pr[o],h=o+Math.min(3,c+1),d={};if(!c&&!ia(h)){h===s&&e.appendChild(ig(h));return}Object.keys(Fl).forEach(function(f){d[f]=f===o?Math.min(3,c+1):0}),e.appendChild(or({id:o,ad:c>=3?"Efsane "+l.ad.toLocaleLowerCase("tr"):Jd(h),kd:[c,3],y:c>=3?l.y[2]:l.y[c],ciz:function(f){Ou(f,{gv:Math.max(3,Y.gv),nm:Y.nm,boya:Y.sb,tp:Is().tp,pr:d,aci:o==="mt"?3.75:o==="rd"||o==="pj"?.5:.85,yakin:o})},p:fg(h),var:c,bitti:c>=3?"Son a\u015Fama!":"",kilit:ia(h)?"":Rs.indexOf(h)-Y.pr.n+" b\xF6l\xFCm sonra",dene:o+Math.min(3,c+1),al:function(){Y.pr[o]++}}))}),Y.gv>=6){e=t("Tanklar"),e.appendChild(rg(0));for(var a=1;a<Fr.length;a++)if(Y.pr.ac[a]||ia("t"+a))e.appendChild(rg(a));else{e.appendChild(ig("t"+a));break}}}e=t("Yeni silahlar"),vu.forEach(function(o){e.appendChild(or({id:o.id,ad:o.ad,y:o.y,ciz:Ki[o.id],p:o.p,var:Y.sl[o.id],bitti:Y.sl[o.id]?"Tak\u0131l\u0131":"",kilit:Y.gv<o.gv?"\xD6nce "+oe.GOVDE[o.gv].ad+" g\xF6vde":"",al:function(){Y.sl[o.id]=1}}))}),e.appendChild(or({id:"lz",ad:"Dron lazeri",kd:[Y.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][Y.dn.lz],ciz:Ki.lz,p:LS[Y.dn.lz],var:Y.dn.lz,bitti:Y.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:Y.sl.dr?"":"\xD6nce dron",al:function(){Y.dn.lz++}})),e.appendChild(or({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas, dronu kendin u\xE7ur, bombay\u0131 sen b\u0131rak.",ciz:Ki.bd,p:1500,var:Y.dn.bd,bitti:Y.dn.bd?"Tak\u0131l\u0131":"",kilit:Y.sl.dr?"":"\xD6nce dron",al:function(){Y.dn.bd=1}})),e=t("Boss kupalar\u0131"),ii.SIRA.forEach(function(o,l){var c=Y.bs[o]||0;e.appendChild(or({id:"k_"+o,ad:ii.B[o].ad,y:c?c+" kez y\u0131kt\u0131n.":l*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(h){h.scale(.36,.36),h.translate(-190,-200),c||(h.globalAlpha=.28),ii.ciz(h,o)},var:c,bitti:c?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(oe.BOYA).forEach(function(o){var l=oe.BOYA[o];e.appendChild(or({id:"b_"+o,ad:o==="orman"&&Is().tp?"Kendi boyas\u0131":l.ad,ciz:ng({boya:o,tp:Is().tp},Y.gv),p:l.p,var:Y.sb===o,bitti:Y.by[o]?Y.sb===o?"Se\xE7ili":"Se\xE7":"",tikla:Y.by[o]&&Y.sb!==o?function(){Y.sb=o,fr(),Bu()}:null,al:function(){Y.by[o]=1,Y.sb=o}}))})}var co=null,Ob=0,qd=null,fp=0;function Tu(){return un.goz&&!so}function Ls(){var n=fp=Tu()&&dn==="oyun";yt("gozB").style.display=dn==="oyun"?"flex":"none",yt("gozB").lastChild.textContent=un.goz?"D\u0131\u015Far\u0131":"\u0130\xE7eri",yt("kokC").style.display=yt("gosC").style.display=n?"block":"none",yt("mesaj").classList.toggle("ic",!!n),n&&(Bb(),qd=null),Q.icAc(n?1:0,n&&co.s,jd())}function Bb(){var n=In<Cn,t,e,i,r,s=yt("tus").querySelectorAll(".el"),a=s[0].getBoundingClientRect(),o=s[1].getBoundingClientRect();if(n)t=98,e=In-10,i=Math.max(148,yt("molaB").offsetTop+62),r=108;else if(t=a.right+14,e=o.left-14,r=Math.max(96,Math.min(180,Cn*.25)),i=Cn-r-8,e-t>r*4.1){var l=(t+e)/2,c=r*2.05;l=Math.max(t+c,Math.min(e-c,In/2)),t=l-c,e=l+c}var h=e-t,d=Math.min(r*.4,h*.13),f=Math.min((r-20)*1.6,h-d*4-44),u=f/1.6;co={x:t,y:i,w:h,h:r,r:d,s:{x:t+h/2-f/2,y:i+r/2-u/2,w:f,h:u}},Hb(n)}function Hb(n){var t=yt("kokC"),e=Math.min(2,devicePixelRatio||1),i=t.getContext("2d"),r=co,s;t.width=In*e,t.height=Cn*e,i.scale(e,e);var a=Math.max(12,Math.min(In,Cn)*.035),o=i.createLinearGradient(0,0,0,Cn);for(o.addColorStop(0,"#2C3338"),o.addColorStop(1,"#1F2529"),i.fillStyle=o,i.beginPath(),i.rect(0,0,In,Cn),i.roundRect?i.roundRect(a,a,In-2*a,Cn-2*a-(n?0:r.h*.5),34):i.rect(a,a,In-2*a,Cn-2*a-(n?0:r.h*.5)),i.fill("evenodd"),i.strokeStyle="#4A545B",i.lineWidth=3,oe.yuv(i,a,a,In-2*a,Cn-2*a-(n?0:r.h*.5),34),i.stroke(),i.fillStyle="#59636A",s=0;s<9;s++){var l=In*(s+.5)/9;[a*.5,Cn-a*.5].forEach(function(d){i.beginPath(),i.arc(l,d,3.4,0,Un),i.fill()})}i.fillStyle="#2A3136",oe.yuv(i,r.x,r.y,r.w,r.h,18),i.fill(),i.strokeStyle="#56616A",i.lineWidth=3,i.stroke(),[[r.x+10,r.y+10],[r.x+r.w-10,r.y+10],[r.x+10,r.y+r.h-10],[r.x+r.w-10,r.y+r.h-10]].forEach(function(d){i.fillStyle="#6A757D",i.beginPath(),i.arc(d[0],d[1],3,0,Un),i.fill()});var c=r.s;i.clearRect(c.x,c.y,c.w,c.h),i.strokeStyle="#12161A",i.lineWidth=6,i.strokeRect(c.x-2,c.y-2,c.w+4,c.h+4),i.fillStyle="rgba(18,22,26,.75)",i.fillRect(c.x+1,c.y+1,62,19),i.fillStyle="#E4F4F5",i.font="800 12px Arial",i.textBaseline="middle",i.textAlign="center",i.fillText(tn.L.sl?"DRON":"\xDCSTTEN",c.x+32,c.y+11),[[0,"HIZ"],[1,"NAMLU"]].forEach(function(d){var f=Ng(d[0]),u=r.r;for(i.fillStyle="#12161A",i.beginPath(),i.arc(f[0],f[1],u,0,Un),i.fill(),i.strokeStyle="#7A858D",i.lineWidth=3,i.stroke(),s=0;s<=8;s++){var p=Math.PI*(.8+1.4*s/8);i.strokeStyle=s>6&&!d[0]?"#C7622B":"#D5DADE",i.lineWidth=s%2?1.5:3,i.beginPath(),i.moveTo(f[0]+Math.cos(p)*u*.72,f[1]+Math.sin(p)*u*.72),i.lineTo(f[0]+Math.cos(p)*u*.88,f[1]+Math.sin(p)*u*.88),i.stroke()}i.fillStyle="#D5DADE",i.font="800 "+Math.max(10,u*.25)+"px Arial",i.fillText(d[1],f[0],f[1]+u*.66)});var h=yt("gosC");h.width=r.w*e,h.height=r.h*e,h.style.left=r.x+"px",h.style.top=r.y+"px",h.style.width=r.w+"px",h.style.height=r.h+"px"}function Ng(n){var t=co,e=(t.s.x-t.x)/2;return n?[t.x+t.w-e,t.y+t.h*.5]:[t.x+e,t.y+t.h*.5]}function Gb(){if(co){var n=tn.L.sl,t=!qd;if(n){var e=bt.he&&S.hal==="vur"?bt.he:null;Jn.set(e?e.x:yn*.5,e?e.y:1,e?e.z:-S.sx-Pu*.6),Q.dronKam(n.p,Jn,t)}else Gl.set(yn,17,-He+7),Jn.set(yn,0,-He-6),Q.dronKam(Gl,Jn,t);if(qd=1,!(Ob++%3)){var i=yt("gosC"),r=Math.min(2,devicePixelRatio||1),s=i.getContext("2d"),a=co;s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,a.w,a.h),[Math.abs(pi)/(_g*1.5),(Nr+.2)/1.66].forEach(function(o,l){var c=Ng(l),h=Math.PI*(.8+1.4*Math.max(0,Math.min(1,o))),d=c[0]-a.x,f=c[1]-a.y;s.strokeStyle="#E2B23C",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(d-Math.cos(h)*a.r*.14,f-Math.sin(h)*a.r*.14),s.lineTo(d+Math.cos(h)*a.r*.66,f+Math.sin(h)*a.r*.66),s.stroke(),s.fillStyle="#7A858D",s.beginPath(),s.arc(d,f,a.r*.12,0,Un),s.fill()})}}}yt("gozB").onclick=function(){Gn(),un.goz=un.goz?0:1,Xl(),Ne("tik"),un.goz||Q.durus(Q.kamera,-He,0,yn*(In<Cn?.45:.75)),Ls()};var sg="ABCDEFGHJKLMNPRSTUVYZ";function Vb(){for(var n=function(){return sg[Math.floor(je()*sg.length)]},t=n()+n();/AM|SK|SG|GT|PK|OC|MK|PC|AG/.test(t);)t=n()+n();return("0"+(1+Math.floor(je()*81))).slice(-2)+" "+t+" "+(100+Math.floor(je()*900))}function Ll(){var n=yt("alL");n.innerHTML="",As=[];var t=[0].concat(Y.gv>=6?Object.keys(Y.pr.ac).map(Number):[]),e=Y.pr;t.forEach(function(r){var s=document.createElement("div");s.className="alk"+(Is().tp===r?" sc":""),s.dataset.t=r;var a=oe.tuval(300,156),o=a.getContext("2d");o.translate(150,78),Ou(o,{gv:Y.gv,nm:Y.nm,boya:Y.sb,tp:r,sl:Y.sl,pr:Is().pr}),s.appendChild(a);var l=document.createElement("b");l.textContent=NS(r),s.appendChild(l);var c=document.createElement("small");c.textContent=(Ei.ad[r]?(r?Fr[r].ad:oe.GOVDE[Y.gv].ad+" g\xF6vde")+" \xB7 ":"")+(Ei.g[r]||0)+" b\xF6l\xFCm kazand\u0131",s.appendChild(c);var h=document.createElement("i");h.textContent=Ei.pl[r]||"Plakas\u0131z",Ei.pl[r]||(h.className="yok");var d=document.createElement("div");if(d.appendChild(h),s.appendChild(d),[["Ad ver",function(){no=-1,ea=ea===r?-1:r,Ll(),ea===r&&yt("alG").focus()}],[Ei.pl[r]?"Plaka de\u011Fi\u015Ftir":"Plaka tak",function(){ea=-1,no=no===r?-1:r,Ll()}]].forEach(function(y,g){var m=document.createElement("button");m.textContent=y[0],m.dataset.is=g,m.onclick=function(){Gn(),y[1]()},s.appendChild(m)}),ea===r){var f=document.createElement("input");f.id="alG",f.maxLength=14,f.value=Ei.ad[r]||"",f.placeholder="Tank\u0131n ad\u0131",f.autocomplete="off";var u=document.createElement("button");u.className="al",u.textContent="Kaydet",u.id="alT";var p=function(){var y=f.value.replace(/\s+/g," ").trim().slice(0,14);y?Ei.ad[r]=y:delete Ei.ad[r],ea=-1,tp(),Ne("al"),Ll()};u.onclick=p,f.onkeydown=function(y){y.key==="Enter"&&p()},s.appendChild(f),s.appendChild(u)}no===r&&Xb(s,r,h),n.appendChild(s)});var i=Fr.length-t.length;yt("alN").textContent=(i>0?"Alb\xFCmde "+i+" bo\u015F yer daha var. ":"Alb\xFCm tamam! ")+"Ad ve plaka yaln\u0131z bu cihazda durur."}var no=-1;function Wb(n){return n.toLocaleUpperCase("tr").replace(/[ÇĞİÖŞÜ]/g,function(t){return{\u00C7:"C",\u011E:"G",\u0130:"I",\u00D6:"O",\u015E:"S",\u00DC:"U"}[t]}).replace(/[^A-Z]|[QWX]/g,"").slice(0,3)}function Xb(n,t,e){var i=(Ei.pl[t]||"").split(" "),r=document.createElement("div"),s=[];r.className="plk",[["\u015Eehir",i[0]||"",2,"34"],["Harf",i[1]||"",3,"TNK"],["Say\u0131",i[2]||"",4,"123"]].forEach(function(d,f){var u=document.createElement("label");u.textContent=d[0];var p=document.createElement("input");p.value=d[1],p.maxLength=d[2],p.placeholder=d[3],p.autocomplete="off",p.dataset.p=f,f!==1?p.inputMode="numeric":p.setAttribute("autocapitalize","characters"),p.oninput=function(){var y=f===1?Wb(p.value):p.value.replace(/\D/g,"").slice(0,d[2]);y!==p.value&&(p.value=y),h(),y.length===d[2]&&s[f+1]&&s[f+1].focus()},p.onkeydown=function(y){y.key==="Enter"&&!l.disabled&&l.onclick()},u.appendChild(p),r.appendChild(u),s.push(p)});var a=document.createElement("p"),o=document.createElement("button"),l=document.createElement("button");o.textContent="\u015Eans\u0131ma",o.id="plS",l.textContent="Tak",l.id="plT",l.className="al";function c(){var d=+s[0].value;return{s:d,ok:d>=1&&d<=81&&s[1].value.length>0&&s[2].value.length>1,m:("0"+d).slice(-2)+" "+s[1].value+" "+s[2].value}}function h(){var d=c();l.disabled=!d.ok,e.className=d.ok?"":"yok",e.textContent=d.ok?d.m:(s[0].value||"__")+" "+(s[1].value||"__")+" "+(s[2].value||"___"),a.textContent=s[0].value&&(d.s<1||d.s>81)?"\u015Eehir numaras\u0131 01 ile 81 aras\u0131nda olur.":"\u015Eehir numaras\u0131, 1-3 harf, 2-4 rakam yaz."}o.onclick=function(){Vb().split(" ").forEach(function(d,f){s[f].value=d}),Ne("tik"),h()},l.onclick=function(){var d=c();d.ok&&(Ei.pl[t]=d.m,no=-1,tp(),Gn(),Ne("al"),Ll())},r.appendChild(a),r.appendChild(o),r.appendChild(l),n.appendChild(r),h()}var ea=-1;yt("albume").onclick=function(){Gn(),ea=no=-1,ri("album"),Ll()};yt("alB").onclick=function(){ri("menu")};var sn=null,du=1e3,pu=500;function ws(n,t){var e=n?1:-1,i=90+t*820,r=250+e*Math.sin(t*Math.PI)*150+Math.sin(t*9+n*2)*18*Math.sin(t*Math.PI);return[i,r]}function Yb(n){S&&(Fu(),S=null);var t=Wd(n);sn={b:n,Y:t,t:0,sec:-1,kit:"",g:Kb(n,t),ses:{}},yt("hrA").textContent="G\xF6zc\xFC g\xF6revi \xB7 B\xF6l\xFCm "+n,ri("harita"),Dl()}function Kb(n,t){var e=oe.tuval(du,pu),i=e.getContext("2d"),r=oe.rng(n*97+3),s,a;for(i.fillStyle="#7C8A58",i.fillRect(0,0,du,pu),s=0;s<90;s++)i.fillStyle=s%2?"rgba(92,107,64,.35)":"rgba(150,160,110,.28)",i.beginPath(),i.ellipse(r()*du,r()*pu,30+r()*70,14+r()*30,r()*3,0,Un),i.fill();for(t.forEach(function(o,l){for(i.save(),i.fillStyle=o.ar==="dere"?"#8B9A62":Ps[o.ar].renk,i.beginPath(),s=0;s<=40;s++){var c=.1+.8*s/40,h=ws(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.sin(s*1.7)*5;s?i.lineTo(h[0],h[1]-d):i.moveTo(h[0],h[1]-d)}for(s=40;s>=0;s--)c=.1+.8*s/40,h=ws(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.cos(s*1.3)*5,i.lineTo(h[0],h[1]+d);for(i.closePath(),i.fill(),i.clip(),s=0;s<26;s++){c=.14+.72*r(),h=ws(l,c);var f=h[0]+(r()-.5)*30,u=h[1]+(r()<.5?-1:1)*(30+r()*32);o.ar==="kar"?(i.fillStyle="#9FB3BE",oe.cok(i,[f-17,u+13,f,u-17,f+17,u+13]),i.fill(),i.fillStyle="#fff",oe.cok(i,[f-7,u-5,f,u-17,f+7,u-5]),i.fill()):o.ar==="col"?(i.strokeStyle="#B27F47",i.lineWidth=4,i.beginPath(),i.arc(f,u+10,17,Math.PI*1.15,Math.PI*1.85),i.stroke()):(i.fillStyle="#4F6B43",i.beginPath(),i.arc(f,u,9,0,Un),i.fill(),i.fillStyle="#5F7F50",i.beginPath(),i.arc(f-2,u-3,6,0,Un),i.fill())}o.ar==="dere"&&o.D.forEach(function(p,y){var g=ws(l,(y+.55)/(o.D.length+.4));i.strokeStyle="#5B8797",i.lineWidth=17,i.beginPath(),i.moveTo(g[0]-14,g[1]-90),i.quadraticCurveTo(g[0]+16,g[1],g[0]-8,g[1]+90),i.stroke(),i.strokeStyle="#8FB4C0",i.lineWidth=3,i.stroke()}),i.restore()}),t.forEach(function(o,l){i.lineCap="round",[["#5d4f36",17],["#CDBB8C",11]].forEach(function(c){for(i.strokeStyle=c[0],i.lineWidth=c[1],i.beginPath(),s=0;s<=50;s++){var h=ws(l,s/50);s?i.lineTo(h[0],h[1]):i.moveTo(h[0],h[1])}i.stroke()})}),i.strokeStyle="rgba(30,40,30,.13)",i.lineWidth=2,s=1;s<10;s++)i.beginPath(),i.moveTo(s*100,0),i.lineTo(s*100,pu),i.stroke();for(s=1;s<5;s++)i.beginPath(),i.moveTo(0,s*100),i.lineTo(du,s*100),i.stroke();return e}function Zb(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#B23A30",n.beginPath(),n.arc(0,0,27,0,Un),n.fill(),n.strokeStyle="#fff",n.lineWidth=4,n.stroke(),n.fillStyle="#E9EEF0",oe.yuv(n,-14,-12,28,22,5),n.fill(),n.fillStyle="#22282C",n.fillRect(-10,-6,20,8),n.fillStyle="#E2B23C",n.beginPath(),n.arc(-5,-2,3,0,Un),n.arc(5,-2,3,0,Un),n.fill(),n.strokeStyle="#E9EEF0",n.lineWidth=3,n.beginPath(),n.moveTo(0,-12),n.lineTo(0,-20),n.stroke(),n.restore()}function qb(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),[["#fff",17],["#2F6A9E",13],["#fff",8],["#2F6A9E",4]].forEach(function(r){n.fillStyle=r[0],n.beginPath(),n.arc(0,0,r[1],0,Un),n.fill()}),n.restore()}var ag=2.7;function Jb(n){if(sn){sn.t+=n;var t=yt("hrC"),e=t.getContext("2d");e.setTransform(1,0,0,1,0,0),e.drawImage(sn.g,0,0),sn.Y.forEach(function(i,r){var s=(sn.t-.4-r*(ag+.4))/ag;if(sn.sec===r){e.strokeStyle="#E2B23C",e.lineWidth=7,e.setLineDash([22,16]),e.lineDashOffset=-sn.t*26,e.beginPath();for(var a=0;a<=50;a++){var o=ws(r,a/50);a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])}e.stroke(),e.setLineDash([])}if(i.D.forEach(function(c,h){var d=(h+1)/(i.D.length+.4),f=Math.max(0,Math.min(1,(s-d)*7));if(sn.gec&&(f=1),!!f){var u=ws(r,d);c==="robot"?(Zb(e,u[0],u[1],f),sn.ses[r+"_"+h]||(sn.ses[r+"_"+h]=1,sn.gec||Ne("tik"))):qb(e,u[0],u[1],f)}}),s>-.1&&s<1.1&&!sn.gec){var l=ws(r,Math.max(0,Math.min(1,s)));e.fillStyle="rgba(255,255,255,.2)",e.beginPath(),e.arc(l[0],l[1],66,0,Un),e.fill(),oe.tankDron(e,l[0],l[1]-46+Math.sin(Ie*3)*3,1.15)}}),e.fillStyle="#37442A",oe.yuv(e,52,226,62,48,10),e.fill(),e.fillStyle="#8FA06A",oe.yuv(e,60,233,46,34,8),e.fill(),e.fillStyle="#2b2f33",e.fillRect(84,246,52,8),e.fillStyle="#5F7142",e.beginPath(),e.arc(83,250,12,0,Un),e.fill(),e.fillStyle="#3b3124",e.fillRect(912,200,6,66),e.fillStyle="#C7622B",oe.cok(e,[918,200,966,216,918,232]),e.fill()}}function Dl(){var n=yt("hrL");n.innerHTML="";var t=sn.sec>=0?sn.Y[sn.sec]:null;yt("hrS").textContent=t?Ps[t.ar].ipucu:"Dron \xF6nden u\xE7tu. Hangi yoldan gidelim?";function e(s,a,o,l,c){var h=document.createElement("button");if(h.className="hk"+(l?" sc":""),o){var d=oe.tuval(300,156),f=d.getContext("2d");f.translate(150,78),o(f),h.appendChild(d)}var u=document.createElement("b");return u.textContent=s,h.appendChild(u),a&&(u=document.createElement("small"),u.textContent=a,h.appendChild(u)),h.onclick=function(){Gn(),c()},n.appendChild(h),h}t?Object.keys(Qm).forEach(function(s){e(Qm[s],"",Ki["k_"+s],sn.kit===s,function(){sn.kit=s,Ne("tik"),Dl()}).dataset.kit=s}):sn.Y.forEach(function(s,a){var o=VS(s.D);e(Ps[s.ar].ad,(a?"Alttaki yol":"\xDCstteki yol")+" \xB7 "+o+" robot dura\u011F\u0131"+(s.zor?" \xB7 daha \xE7ok alt\u0131n":""),null,0,function(){sn.sec=a,sn.gec=1,sn.kit="",Ne("tam"),Dl()}).dataset.yol=a}),yt("hrB").style.display=t?"":"none",yt("hrB").disabled=!sn.kit,yt("hrG").textContent=t?"Yolu de\u011Fi\u015Ftir":"Geri";var i=yt("hrT");i.innerHTML="";var r=Y.gv>=6?Object.keys(Y.pr.ac):[];i.style.display=t&&r.length?"":"none",t&&r.length&&[0].concat(r.map(Number)).forEach(function(s){var a=document.createElement("button");a.textContent=s?Fr[s].ad:"Titan",a.className=Y.pr.tp===s?"sc":"",a.onclick=function(){Y.pr.tp=s,fr(),Ne("tik"),Dl()},i.appendChild(a)})}yt("hrG").onclick=function(){sn.sec>=0?(sn.sec=-1,Dl()):(sn=null,ri("menu"))};yt("hrB").onclick=function(){if(!(!sn||!sn.kit)){Gn();var n=sn.Y[sn.sec],t={ar:n.ar,zor:n.zor,D:n.D.slice(),kit:sn.kit},e=sn.b;sn=null,bu(e,t)}};Ki.k_zincir=function(n){for(var t=0;t<6;t++)n.strokeStyle=t%2?"#C7622B":"#7d868d",n.lineWidth=9,n.beginPath(),n.ellipse(-88+t*35,Math.sin(t*1.1)*12,24,14,t%2?.5:-.35,0,Un),n.stroke()};Ki.k_filtre=function(n){n.fillStyle="#C79A35",oe.yuv(n,-42,-46,84,104,12),n.fill(),n.fillStyle="#3B4147";for(var t=0;t<5;t++)n.fillRect(-42,-32+t*19,84,8);n.fillStyle="#70787F",oe.yuv(n,-52,-62,104,20,8),n.fill()};Ki.k_snorkel=function(n){n.strokeStyle="#B8612E",n.lineWidth=24,n.lineCap="butt",n.beginPath(),n.moveTo(28,68),n.lineTo(28,-20),n.arc(0,-20,28,0,Math.PI,!0),n.lineTo(-28,-2),n.stroke(),n.fillStyle="#3B4147",n.fillRect(13,6,30,9),n.fillRect(13,38,30,9),n.strokeStyle="#5B8797",n.lineWidth=7,n.beginPath();for(var t=-120;t<=120;t+=6)t>-120?n.lineTo(t,60+Math.sin(t*.12)*6):n.moveTo(t,60);n.stroke()};function ri(n){var t=dn;dn=n,["menu","garaj","sonuc","ayarlar","deneme","harita","album"].forEach(function(i){yt(i).classList.toggle("acik",i===n)});var e=n==="oyun";Au(),yt("hud").style.display=e?"flex":"none",yt("tus").style.display=e?"flex":"none",e||(Ds(),Uu.forEach(function(i){i.om=0,i.e.style.opacity=0}),hr=!1,yt("mesaj").style.opacity=0),yg.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&(Q.geriDon(),S&&Q.tank&&n!=="deneme"&&Eu()),n==="menu"&&(dp(),Rn.ac=!1),n==="garaj"&&(Bu(),yt("garaj").scrollTop=0,up(1),Rn.ac=!1),n==="ayarlar"&&Hu(),e&&(yt("bRk").style.display=Y.sl.rk?"inline-block":"none",yt("bHv").style.display=Y.sl.hv?"inline-block":"none",yt("bBm").style.display=Y.dn.bd?"inline-block":"none",Wl()),Vu(),Ls()}function dp(){Sn=Math.max(1,Math.min(Y.bol,Sn));var n=mg();yt("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-Y.th)+" tahta sonra "+n.sonra[1]:""),yt("mPara").textContent=Cs();var t=Y.yl[Sn]||0;yt("mBol").innerHTML=(ii.bossMu(Sn)?"Boss "+Sn:Lu(Sn)?"G\xF6zc\xFC "+Sn:"B\xF6l\xFCm "+Sn)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",yt("bg").disabled=Sn<=1,yt("bi").disabled=Sn>=Y.bol,yt("garaja").className=kg()?"al":""}function Wl(){if(S){yt("hPara").textContent=Cs(),yt("hBol").textContent="B\xF6l\xFCm "+S.b;var n=S.D.map(function(i,r){return'<i class="'+(r===S.D.length-1?i==="boss"?"son boss ":"son ":"")+(r<S.di||r===S.di&&S.hal==="bitti"?"ok":r===S.di?"su":"")+'"></i>'}).join(" ");yt("durak")._h!==n&&(yt("durak")._h=n,yt("durak").innerHTML=n),yt("bRk").lastChild.style.height=oo/9*100+"%",yt("bHv").lastChild.style.height=lo/12*100+"%",yt("bBm").lastChild.style.height=(bi()?1-bt.ps/18:(bt.bmT||0)/(bt.bmM||11))*100+"%";var t=S.tip==="robot"&&S.ras>0&&S.hal==="vur"||S.kal<io(),e=t?S.kal+"/"+io()+(S.tamir>0?"t":""):"";Wl.k!==e&&(Wl.k=e,yt("kalkan").style.display=t?"flex":"none",yt("kalkan").innerHTML=S.tamir>0?"\u{1F527} Tamir":Array.from({length:io()},function(i,r){return r+1}).map(function(i){return'<i class="'+(i<=S.kal?"d":"")+'"></i>'}).join("")),Au()}}function Au(){var n=S&&S.boss,t=!!(n&&S.hal==="vur"&&dn==="oyun"&&!n.dus);if(Au.a!==t&&(Au.a=t,yt("boss").style.display=t?"block":"none",yt("mesaj").classList.toggle("alt",t),t&&(yt("boss").firstChild.textContent=n.ad)),t){var e=S.T.reduce(function(i,r){return i+Math.max(0,r.hp)},0);yt("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var Ug=0;function hn(n,t){yt("mesaj").firstChild.textContent=n,yt("mesaj").style.opacity=1,Ug=t?t/1e3:1e9}function Hu(){yt("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][un.ses],yt("aMuz").textContent="M\xFCzik: "+(un.muzik?"A\xE7\u0131k":"Kapal\u0131"),yt("aKum").textContent="Kumanda: "+(un.kum==="joy"?"Joystick":"Tu\u015Flar"),yt("kNot").textContent="",yt("kod").value=""}yt("basla").onclick=function(){Gn(),hp(Sn)};yt("garaja").onclick=function(){Gn(),Kl="menu",ri("garaj")};yt("ayara").onclick=function(){ri("ayarlar")};yt("bg").onclick=function(){Sn--,dp()};yt("bi").onclick=function(){Sn++,dp()};var Kl="menu";yt("gGeri").onclick=function(){Kl==="mola"?wu():(Fu(),S=null,ri("menu"))};yt("gOyna").onclick=function(){Gn(),Kl==="mola"?wu():hp(Sn)};yt("sDevam").onclick=function(){Gn(),hp(Sn)};yt("sGaraj").onclick=function(){Kl="menu",ri("garaj")};yt("sMenu").onclick=function(){Fu(),S=null,ri("menu")};function wu(){var n=Bl;sa(),ri("oyun"),n!==Bl&&S.hal==="vur"&&Vg(),Ls(),$e&&(Rn.ac=!0),S.gorev&&hn(S.gorev.tur==="renk"?"Yaln\u0131z "+sp[S.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return dn==="oyun"},dur:function(){fr(),Rn.ac=!1,ri("mola")},devam:function(){Gn(),wu()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return un.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){Gn(),Gg(),wu()}},{ad:"Garaja git",yap:function(){Gn(),Kl="mola",ri("garaj")}}]};yt("aSes").onclick=function(){un.ses=(un.ses+1)%3,Xl(),Gn(),ep(),Hu(),Ne("tam")};yt("aMuz").onclick=function(){un.muzik=!un.muzik,Xl(),ep(),Hu()};yt("aKum").onclick=function(){Gg(),Hu()};yt("aGeri").onclick=function(){ri("menu")};yt("kGoster").onclick=function(){yt("kod").value="TK1-"+btoa(JSON.stringify(Y)),yt("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";yt("kNot").textContent=n;try{navigator.clipboard.writeText(yt("kod").value).then(function(){yt("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};yt("kYukle").onclick=function(){try{var n=yt("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;Y=rs(Y,t),fr(),Sn=Y.bol,yt("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{yt("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",Ab],["bHv",wb],["bBm",db]].forEach(function(n){yt(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),Gn(),n[1]()})});(function(){var n=yt("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),Ki.rk(n),n=yt("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),Ki.hv(n),n=yt("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),Ki.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){Db(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Ts={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},is={};function ao(){Object.keys(Ts).forEach(function(n){Ri[Ts[n]]=Gu[Ts[n]]?1:0}),Object.keys(is).forEach(function(n){is[n]&&(Ri[Ts[is[n]]]=1)}),Object.keys(Ts).forEach(function(n){yt(n).classList.toggle("bas",!!Ri[Ts[n]])})}function Ds(){is={},Gu={},Og(),Ke.p=null,Ke.x=Ke.y=0,ao()}var Gu={},ho=yt("joyB"),zr={x:0,y:0};function Ru(){return ho.offsetWidth/2||60}function zg(){if(Oi.p===null){var n=Ru(),t=yt("tus").querySelector(".silah").getBoundingClientRect();zr.x=n+26,zr.y=(t.height>20?t.top:Cn-24)-n-18,Fg(0,0)}}function Fg(n,t){ho.style.transform="translate("+zr.x.toFixed(1)+"px,"+zr.y.toFixed(1)+"px)",ho.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function Og(){Oi.p=null,Oi.x=Oi.y=0,ho.classList.remove("on"),zg()}function og(n){var t=Ru(),e=n.clientX-zr.x,i=n.clientY-zr.y,r=Math.hypot(e,i);r>t&&(zr.x+=e*(1-t/r),zr.y+=i*(1-t/r),e*=t/r,i*=t/r);var s=e/t,a=-i/t,o=Math.abs(s),l=Math.abs(a),c=function(h){return h=Math.abs(h)<.2?0:(Math.abs(h)-.2)/.6*Math.sign(h),ip(h)};o<l*.42?s=0:l<o*.42&&(a=0),Oi.x=c(s),Oi.y=c(a),Fg(e,i)}function Bg(n){Ke.p=n.pointerId,Ke.ex=n.clientX,Ke.ey=n.clientY,Ke.et=n.timeStamp}function Hg(n){var t=n.clientX-Ke.ex,e=n.clientY-Ke.ey,i=Math.max(4,n.timeStamp-Ke.et),r=Math.hypot(t,e)/i*1e3,s=(.0015+.0031*Math.max(0,Math.min(1,(r-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(In,Cn)));Ke.x+=t*s,Ke.y-=e*s,Ke.ex=n.clientX,Ke.ey=n.clientY,Ke.et=n.timeStamp,un.ogr<400&&(un.ogr+=Math.abs(t)+Math.abs(e))>=400&&(Xl(),Vu())}(function(){var n=yt("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),Gn();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<In*.5){if(Oi.p!==null)return;Oi.p=t.pointerId,zr.x=Math.max(Ru()*.6,t.clientX),zr.y=Math.min(Cn-Ru()*.6,t.clientY),ho.classList.add("on"),og(t)}else Ke.p===null&&Bg(t)}),n.addEventListener("pointermove",function(t){t.pointerId===Oi.p?og(t):t.pointerId===Ke.p&&Hg(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===Oi.p?Og():e.pointerId===Ke.p&&(Ke.p=null)})})})();function Vu(){var n=un.kum==="joy",t=dn==="oyun";yt("tus").classList.toggle("joy",n),yt("alan").style.display=ho.style.display=n&&t?"block":"none",yt("nisI").style.display=n&&t&&un.ogr<400?"block":"none",n&&t&&(zg(),yt("nisI").style.setProperty("--n",yt("bAtes").offsetHeight+34+"px"))}function Gg(){un.kum=un.kum==="joy"?"tus":"joy",Xl(),Ds(),Vu(),Ls()}Object.keys(Ts).forEach(function(n){var t=yt(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),Gn();try{t.setPointerCapture(e.pointerId)}catch{}is[e.pointerId]=n,n==="bAtes"&&(hr=!0,un.kum==="joy"&&Ke.p===null&&Bg(e)),ao()}),t.addEventListener("pointermove",function(e){if(e.pointerId in is){if(un.kum==="joy"){e.pointerId===Ke.p&&Hg(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),r=i&&i.closest?i.closest("button"):null;r=r&&Ts[r.id]?r.id:null,r!==is[e.pointerId]&&(is[e.pointerId]=r,ao())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete is[i.pointerId],i.pointerId===Ke.p&&(Ke.p=null),ao()})})});var Cu={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){dn!=="oyun"||!Cu[n.key]||(n.preventDefault(),!n.repeat&&(Gn(),Gu[Cu[n.key]]=1,n.key===" "&&(hr=!0),ao()))});addEventListener("keyup",function(n){Cu[n.key]&&(delete Gu[Cu[n.key]],ao())});addEventListener("blur",Ds);document.addEventListener("touchmove",function(n){dn==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(fr(),$e&&$e.suspend()):$e&&dn!=="mola"&&$e.resume()});addEventListener("pagehide",fr);function Vg(){var n=S.hal;Ig(),Q.temizle(),S.at=[],S.iz=null,S.duvar=[],S.donen=null,S.sn.forEach(function(t){t.m=Q.sandikKoy(t.x,t.z,t.s)}),(S.kt||[]).forEach(function(t){t.m=Q.kutukKoy(t.x,t.z,t.r,t.l)}),n==="vur"&&Ag()}addEventListener("resize",function(){vg(),Ds(),Vu(),Ls(),S&&S.hal==="vur"&&Vg()});window.CIKIS_GIZLE=function(){return dn==="oyun"||dn==="garaj"||dn==="deneme"||dn==="harita"||dn==="album"};var lg=0;function Wg(n){if(requestAnimationFrame(Wg),!window.__DUR){var t=Math.min(.05,(n-lg)/1e3||0);lg=n,pp(t)}}function pp(n){if(dn==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&dn==="oyun";e++)Pb(n/t);Wl(),dn==="oyun"&&Zd(),Ub(n),(Ug-=n)<0&&(yt("mesaj").style.opacity=0),yb(n),Eu(),Q.olc(n),OS()}else if(dn==="garaj"){if(Ie+=n,As.length){var i=As.shift();Q.resim(i[0],i[1])}up()}else dn==="harita"?(Ie+=n,Jb(n)):dn==="album"?As.length&&(i=As.shift(),Q.resim(i[0],i[1]),As.length||Q.geriDon()):dn==="deneme"?Q.deneme.adim(n)?Dg():window.__CIZME||Q.deneme.ciz():dn==="menu"&&(Ie+=n,Eu())}window.TANK={pk:function(){return so},pilot:function(){return bi()?{x:tn.L.bd.p.x,z:tn.L.bd.p.z,on:!!Nu(tn.L.bd.p.x,tn.L.bd.p.z)}:null},tik:pp,durum:function(){return{ekran:dn,oy:S,K:Y,VW:In,VH:Cn,yol:He,yan:yn,z:Ie,hiz:pi,egim:Pl,yon:ns,kalk:Nr,tus:Ri,joy:Oi,kum:un.kum,rz:S?S.rz*ku:0}},yer:function(n){return Q.ekran(n.x,n.y,n.z)},istenen:Zi,duvarda:zu,TOP:Bi,YC:Iu,yonu:function(){var n=Yl();return{x:Jn.x,y:Jn.y,z:Jn.z,dx:n.x,dy:n.y,dz:n.z}},basla:bu,gorevMi:Lu,yollar:Wd,gorev:function(n,t,e){var i=Wd(n)[t];bu(n,{ar:i.ar,zor:i.zor,D:i.D,kit:e})},alan:Ur,birles:rs,para:Cs,S:Q,yukle:function(n){Y=rs(Nl(),n),sa()}};Sn=Y.bol;vg();ri("menu");sa();np(ro(Sn),Sn,60);Q.hazirla(function(){pp(0),yt("hazir").remove(),requestAnimationFrame(Wg)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
