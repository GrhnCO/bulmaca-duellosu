(()=>{var Sd=0,pu=1,bd=2;var tr=1,Ed=2,Qr=3,Ns=0,bn=1,ai=2,er=0,jr=1,mu=2,gu=3,xu=4,Td=5;var nr=100,Ad=101,wd=102,Rd=103,Cd=104,Id=200,Pd=201,Ld=202,Dd=203,_u=204,yu=205,Nd=206,Ud=207,Fd=208,kd=209,Od=210,Bd=211,zd=212,Gd=213,Hd=214,Cl=0,Il=1,Pl=2,Dr=3,Ll=4,Dl=5,Nl=6,Ul=7,hc=0,Vd=1,Wd=2,Zi=0,vu=1,Mu=2,Su=3,uo=4,bu=5,Eu=6,Tu=7;var Au=300,ir=301,ta=302,uc=303,fc=304,Nr=1e3,Vi=1001,Fl=1002,In=1003,Xd=1004;var fo=1005;var Bn=1006,dc=1007;var ps=1008;var Yn=1009,wu=1010,Ru=1011,ea=1012,pc=1013,Ii=1014,pi=1015,Pi=1016,mc=1017,gc=1018,sr=1020,Cu=35902,Iu=35899,Pu=1021,Lu=1022,Li=1023,cs=1026,ms=1027,xc=1028,_c=1029,Us=1030,yc=1031;var vc=1033,po=33776,mo=33777,go=33778,xo=33779,Mc=35840,Sc=35841,bc=35842,Ec=35843,Tc=36196,Ac=37492,wc=37496,Rc=37488,Cc=37489,_o=37490,Ic=37491,Pc=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,kc=37814,Oc=37815,Bc=37816,zc=37817,Gc=37818,Hc=37819,Vc=37820,Wc=37821,Xc=36492,Yc=36494,qc=36495,Zc=36283,Kc=36284,yo=36285,Jc=36286;var La=2300,kl=2301,wl=2302,tu=2303,eu=2400,nu=2401,iu=2402;var Yd=3200;var vo=0,qd=1,gs="",Dn="srgb",Da="srgb-linear",Na="linear",Ze="srgb";var Rl=7680;var Zd=519,Kd=512,Jd=513,$d=514,Du=515,Qd=516,jd=517,Nu=518,Uu=519,Fu=35044;var ku="300 es",hi=2e3,Ur=2001;function Um(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Fm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tp(){let n=Ua("canvas");return n.style.display="block",n}var Of={},Fr=null;function Fa(...n){let t="THREE."+n.shift();Fr?Fr("log",t,...n):console.log(t,...n)}function ep(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function de(...n){n=ep(n);let t="THREE."+n.shift();if(Fr)Fr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=ep(n);let t="THREE."+n.shift();if(Fr)Fr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ca(...n){let t=n.join(" ");t in Of||(Of[t]=!0,de(...n))}function np(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ip={[Cl]:Cl,[Pl]:Nl,[Ll]:Ll,[Dr]:Dl,[Il]:Il,[Nl]:Pl,[Ul]:Ul,[Dl]:Dr},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rh=Math.PI/180,Ol=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function km(n,t){return(n%t+t)%t}function Ch(n,t,e){return(1-e)*n+e*t}function sp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $c(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rp(n,t){if(t.constructor===Float32Array)return n;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ap(n,t){if(t.constructor===Float32Array)return n;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Vu=class Vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vu.prototype.isVector2=!0;var vt=Vu,ui=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*_;m<0&&(f=-f,u=-u,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);p=Math.sin(p*y)/T,o=Math.sin(o*y)/T,l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wu=class Wu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wu.prototype.isVector3=!0;var B=Wu,Ih=new B,Bf=new ui,Xu=class Xu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],T=s[4],M=s[7],R=s[2],b=s[5],x=s[8];return r[0]=a*_+o*y+l*R,r[3]=a*m+o*T+l*b,r[6]=a*p+o*M+l*x,r[1]=c*_+h*y+d*R,r[4]=c*m+h*T+d*b,r[7]=c*p+h*M+d*x,r[2]=f*_+u*y+g*R,r[5]=f*m+u*T+g*b,r[8]=f*p+u*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=e*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(t,e)),this}rotate(t){return Ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-t)),this}translate(t,e){return Ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xu.prototype.isMatrix3=!0;var ye=Xu,Ph=new ye,zf=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:t,whitePoint:i,transfer:Na,toXYZ:zf,fromXYZ:Gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:i,transfer:Ze,toXYZ:zf,fromXYZ:Gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var Be=Om();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{pr===void 0&&(pr=Ua("canvas")),pr.width=t.width,pr.height=t.height;let s=pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=pr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ua("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bm=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lh(s[a].image)):r.push(Lh(s[a]))}else r=Lh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var zm=0,Dh=new B,zn=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=Bn,a=ps,o=Li,l=Yn,c=n.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Fs(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Au;zn.DEFAULT_ANISOTROPY=1;var Yu=class Yu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(u+1)/2,R=(p+1)/2,b=(h+f)/4,x=(d+_)/4,w=(g+m)/4;return T>M&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=x/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=w/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yu.prototype.isVector4=!0;var sn=Yu,zl=class extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends zl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ka=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cc=class cc{constructor(t,e,i,s,r,a,o,l,c,h,d,f,u,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f+_*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f-_*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gm,t,Hm)}lookAt(t,e,i){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ss.crossVectors(i,ti),Ss.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ss.crossVectors(i,ti)),Ss.normalize(),jo.crossVectors(ti,Ss),s[0]=Ss.x,s[4]=jo.x,s[8]=ti.x,s[1]=Ss.y,s[5]=jo.y,s[9]=ti.y,s[2]=Ss.z,s[6]=jo.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],T=i[7],M=i[11],R=i[15],b=s[0],x=s[4],w=s[8],k=s[12],L=s[1],O=s[5],H=s[9],Q=s[13],N=s[2],K=s[6],it=s[10],$=s[14],pt=s[3],j=s[7],lt=s[11],ot=s[15];return r[0]=a*b+o*L+l*N+c*pt,r[4]=a*x+o*O+l*K+c*j,r[8]=a*w+o*H+l*it+c*lt,r[12]=a*k+o*Q+l*$+c*ot,r[1]=h*b+d*L+f*N+u*pt,r[5]=h*x+d*O+f*K+u*j,r[9]=h*w+d*H+f*it+u*lt,r[13]=h*k+d*Q+f*$+u*ot,r[2]=g*b+_*L+m*N+p*pt,r[6]=g*x+_*O+m*K+p*j,r[10]=g*w+_*H+m*it+p*lt,r[14]=g*k+_*Q+m*$+p*ot,r[3]=y*b+T*L+M*N+R*pt,r[7]=y*x+T*O+M*K+R*j,r[11]=y*w+T*H+M*it+R*lt,r[15]=y*k+T*Q+M*$+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15],y=l*u-c*f,T=o*u-c*d,M=o*f-l*d,R=a*u-c*h,b=a*f-l*h,x=a*d-o*h;return e*(_*y-m*T+p*M)-i*(g*y-m*R+p*b)+s*(g*T-_*R+p*x)-r*(g*M-_*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=e*o-i*a,T=e*l-s*a,M=e*c-r*a,R=i*l-s*o,b=i*c-r*o,x=s*c-r*l,w=h*_-d*g,k=h*m-f*g,L=h*p-u*g,O=d*m-f*_,H=d*p-u*_,Q=f*p-u*m,N=y*Q-T*H+M*O+R*L-b*k+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/N;return t[0]=(o*Q-l*H+c*O)*K,t[1]=(s*H-i*Q-r*O)*K,t[2]=(_*x-m*b+p*R)*K,t[3]=(f*b-d*x-u*R)*K,t[4]=(l*L-a*Q-c*k)*K,t[5]=(e*Q-s*L+r*k)*K,t[6]=(m*M-g*x-p*T)*K,t[7]=(h*x-f*M+u*T)*K,t[8]=(a*H-o*L+c*w)*K,t[9]=(i*L-e*H-r*w)*K,t[10]=(g*b-_*M+p*y)*K,t[11]=(d*M-h*b-u*y)*K,t[12]=(o*k-a*O-l*w)*K,t[13]=(e*O-i*k+s*w)*K,t[14]=(_*T-g*R-m*y)*K,t[15]=(h*R-d*T+f*y)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,_=a*h,m=a*d,p=o*d,y=l*c,T=l*h,M=l*d,R=i.x,b=i.y,x=i.z;return s[0]=(1-(_+p))*R,s[1]=(u+M)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(f+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+T)*x,s[9]=(m-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),l=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ei.copy(this);let c=1/a,h=1/o,d=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,e.setFromRotationMatrix(Ei),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===hi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ur)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===hi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ur)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};cc.prototype.isMatrix4=!0;var Xe=cc,mr=new B,Ei=new Xe,Gm=new B(0,0,0),Hm=new B(1,1,1),Ss=new B,jo=new B,ti=new B,Hf=new Xe,Vf=new ui,Xi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vm=0,Wf=new B,gr=new ui,es=new Xe,tl=new B,ya=new B,Wm=new B,Xm=new ui,Xf=new B(1,0,0),Yf=new B(0,1,0),qf=new B(0,0,1),Zf={type:"added"},Ym={type:"removed"},xr={type:"childadded",child:null},Nh={type:"childremoved",child:null},hn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Xi,i=new ui,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ye}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Wf.copy(t).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?tl.copy(t):tl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ya,tl,this.up):es.lookAt(tl,ya,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(es),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),xr.child=t,this.dispatchEvent(xr),xr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),Nh.child=t,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,Wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new B(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},el={h:0,s:0,l:0};function Uh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=i,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Be.workingColorSpace){if(t=km(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Uh(a,r,t+1/3),this.g=Uh(a,r,t),this.b=Uh(a,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let i=op[t.toLowerCase()];return i!==void 0?this.setHex(i,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Be.workingToColorSpace(Fn.copy(this),t),Math.round(De(Fn.r*255,0,255))*65536+Math.round(De(Fn.g*255,0,255))*256+Math.round(De(Fn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Fn.copy(this),e);let i=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Dn){Be.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,i=Fn.g,s=Fn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(el);let i=Ch(bs.h,el.h,e),s=Ch(bs.s,el.s,e),r=Ch(bs.l,el.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new re;re.NAMES=op;var zr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new B,ns=new B,Fh=new B,is=new B,_r=new B,yr=new B,Kf=new B,kh=new B,Oh=new B,Bh=new B,zh=new sn,Gh=new sn,Hh=new sn,as=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ti.subVectors(s,e),ns.subVectors(i,e),Fh.subVectors(t,e);let a=Ti.dot(Ti),o=Ti.dot(ns),l=Ti.dot(Fh),c=ns.dot(ns),h=ns.dot(Fh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return zh.setScalar(0),Gh.setScalar(0),Hh.setScalar(0),zh.fromBufferAttribute(t,e),Gh.fromBufferAttribute(t,i),Hh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zh,r.x),a.addScaledVector(Gh,r.y),a.addScaledVector(Hh,r.z),a}static isFrontFacing(t,e,i,s){return Ti.subVectors(i,e),ns.subVectors(t,e),Ti.cross(ns).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ti.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;_r.subVectors(s,i),yr.subVectors(r,i),kh.subVectors(t,i);let l=_r.dot(kh),c=yr.dot(kh);if(l<=0&&c<=0)return e.copy(i);Oh.subVectors(t,s);let h=_r.dot(Oh),d=yr.dot(Oh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(_r,a);Bh.subVectors(t,r);let u=_r.dot(Bh),g=yr.dot(Bh);if(g>=0&&u<=g)return e.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(yr,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Kf.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(Kf,o);let p=1/(m+_+f);return a=_*p,o=f*p,e.copy(i).addScaledVector(_r,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nl.copy(i.boundingBox)),nl.applyMatrix4(t.matrixWorld),this.union(nl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(va),il.subVectors(this.max,va),vr.subVectors(t.a,va),Mr.subVectors(t.b,va),Sr.subVectors(t.c,va),Es.subVectors(Mr,vr),Ts.subVectors(Sr,Mr),Ys.subVectors(vr,Sr);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Ys.z,Ys.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Ys.z,0,-Ys.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Ys.y,Ys.x,0];return!Vh(e,vr,Mr,Sr,il)||(e=[1,0,0,0,1,0,0,0,1],!Vh(e,vr,Mr,Sr,il))?!1:(sl.crossVectors(Es,Ts),e=[sl.x,sl.y,sl.z],Vh(e,vr,Mr,Sr,il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new B,new B,new B,new B,new B,new B,new B,new B],Ai=new B,nl=new Xn,vr=new B,Mr=new B,Sr=new B,Es=new B,Ts=new B,Ys=new B,va=new B,il=new B,sl=new B,qs=new B;function Vh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qs.fromArray(n,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new B,rl=new vt,Zm=0,_n=class extends Wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?$c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ap(t,this.array)}};var Oa=class extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ba=class extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}},Km=new Xn,Ma=new B,Wh=new B,hs=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Km.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Wh)),this.expandByPoint(Ma.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jm=0,ci=new Xe,Xh=new hn,br=new B,ei=new Xn,Sa=new Xn,Rn=new B,je=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Um(t)?Ba:Oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return Xh.lookAt(t),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(ei.min,Sa.min),ei.expandByPoint(Rn),Rn.addVectors(ei.max,Sa.max),ei.expandByPoint(Rn)):(ei.expandByPoint(Sa.min),ei.expandByPoint(Sa.max))}ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(t,c),Rn.add(br)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new B,l[k]=new B;let h=new B,d=new B,f=new B,u=new vt,g=new vt,_=new vt,m=new B,p=new B;function y(k,L,O){c[k]=c[L]=c[O]=1,h.fromBufferAttribute(i,k),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,O),u.fromBufferAttribute(r,k),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,O),d.sub(h),f.sub(h),g.sub(u),_.sub(u);let H=1/(g.x*_.y-_.x*g.y);isFinite(H)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(H),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(H),o[k].add(m),o[L].add(m),o[O].add(m),l[k].add(p),l[L].add(p),l[O].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let k=0,L=T.length;k<L;++k){let O=T[k],H=O.start,Q=O.count;for(let N=H,K=H+Q;N<K;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new B,R=new B,b=new B,x=new B;function w(k){b.fromBufferAttribute(s,k),x.copy(b);let L=o[k];M.copy(L),M.sub(b.multiplyScalar(b.dot(L))).normalize(),R.crossVectors(x,L);let H=R.dot(l[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,H)}for(let k=0,L=i.count;k<L;++k)c[k]&&w(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new _n(f,h,d)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Jf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var On=new B,Gr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?$c(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ap(t,this.data.array)}},Yh=new B,$m=new B,Qm=new ye,wi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yh.subVectors(i,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qm.getNormalMatrix(t),s=this.coplanarPoint(Yh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jm=0,Ri=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=jr,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=yu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hr=class extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Er,ba=new B,Tr=new B,Ar=new B,wr=new vt,Ea=new vt,lp=new Xe,al=new B,Ta=new B,ol=new B,$f=new vt,qh=new vt,Qf=new vt,Ga=class extends hn{constructor(t=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new za(e,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new Gr(i,3,0,!1)),Er.setAttribute("uv",new Gr(i,2,3,!1))}this.geometry=Er,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ll(al.set(-.5,-.5,0),Ar,a,Tr,s,r),ll(Ta.set(.5,-.5,0),Ar,a,Tr,s,r),ll(ol.set(.5,.5,0),Ar,a,Tr,s,r),$f.set(0,0),qh.set(1,0),Qf.set(1,1);let o=t.ray.intersectTriangle(al,Ta,ol,!1,ba);if(o===null&&(ll(Ta.set(-.5,.5,0),Ar,a,Tr,s,r),qh.set(0,1),o=t.ray.intersectTriangle(al,ol,Ta,!1,ba),o===null))return;let l=t.ray.origin.distanceTo(ba);l<t.near||l>t.far||e.push({distance:l,point:ba.clone(),uv:as.getInterpolation(ba,al,Ta,ol,$f,qh,Qf,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ll(n,t,e,i,s,r){wr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ea.x=r*wr.x-s*wr.y,Ea.y=s*wr.x+r*wr.y):Ea.copy(wr),n.copy(t),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(lp)}var rs=new B,Zh=new B,cl=new B,hl=new B,Vr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zh.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(Zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cl),o=hl.dot(this.direction),l=-hl.dot(cl),c=hl.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zh).addScaledVector(cl,f),u}intersectSphere(t,e){if(t.radius<0)return null;rs.subVectors(t.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,_=e.y-a.y,m=e.z-a.z,p=i.x-a.x,y=i.y-a.y,T=i.z-a.z,M=Math.abs(l),R=Math.abs(c),b=Math.abs(h),x,w,k,L,O,H,Q,N,K,it,$,pt;if(M>=R&&M>=b?(k=l,H=d,K=g,pt=p,l>=0?(x=c,w=h,L=f,O=u,Q=_,N=m,it=y,$=T):(x=h,w=c,L=u,O=f,Q=m,N=_,it=T,$=y)):R>=b?(k=c,H=f,K=_,pt=y,c>=0?(x=h,w=l,L=u,O=d,Q=m,N=g,it=T,$=p):(x=l,w=h,L=d,O=u,Q=g,N=m,it=p,$=T)):(k=h,H=u,K=m,pt=T,h>=0?(x=l,w=c,L=d,O=f,Q=g,N=_,it=p,$=y):(x=c,w=l,L=f,O=d,Q=_,N=g,it=y,$=p)),k===0)return null;let j=x/k,lt=w/k,ot=1/k,Gt=L-j*H,zt=O-lt*H,W=Q-j*K,Et=N-lt*K,Lt=it-j*pt,ee=$-lt*pt,kt=Lt*Et-ee*W,At=Gt*ee-zt*Lt,Fe=W*zt-Et*Gt;if(s){if(kt<0||At<0||Fe<0)return null}else if((kt<0||At<0||Fe<0)&&(kt>0||At>0||Fe>0))return null;let ae=kt+At+Fe;if(ae===0)return null;let me=ot*(kt*H+At*K+Fe*pt);return(ae>0?me<0:me>0)?null:this.at(me/ae,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jf=new Xe,Zs=new Vr,ul=new hs,td=new B,fl=new B,dl=new B,pl=new B,Kh=new B,ml=new B,ed=new B,gl=new B,Se=class extends hn{constructor(t=new je,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Kh.fromBufferAttribute(d,t),a?ml.addScaledVector(Kh,h):ml.addScaledVector(Kh.sub(e),h))}e.add(ml)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(ul.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(ul,td)===null||Zs.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(jf.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(jf),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,R=T;M<R;M+=3){let b=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=xl(this,p,t,i,c,h,d,b,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=xl(this,a,t,i,c,h,d,y,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,R=T;M<R;M+=3){let b=M,x=M+1,w=M+2;s=xl(this,p,t,i,c,h,d,b,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){let y=m,T=m+1,M=m+2;s=xl(this,a,t,i,c,h,d,y,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function t0(n,t,e,i,s,r,a,o){let l;if(t.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ns,o),l===null)return null;gl.copy(o),gl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(gl);return c<e.near||c>e.far?null:{distance:c,point:gl.clone(),object:n}}function xl(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,fl),n.getVertexPosition(l,dl),n.getVertexPosition(c,pl);let h=t0(n,t,e,i,fl,dl,pl,ed);if(h){let d=new B;as.getBarycoord(ed,fl,dl,pl,d),s&&(h.uv=as.getInterpolatedAttribute(s,o,l,c,d,new vt)),r&&(h.uv1=as.getInterpolatedAttribute(r,o,l,c,d,new vt)),a&&(h.normal=as.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};as.getNormal(fl,dl,pl,f.normal),h.face=f,h.barycoord=d}return h}var Ha=class extends zn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=In,h=In,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends _n{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Xe,nd=new Xe,_l=[],id=new Xn,e0=new Xe,Aa=new Se,wa=new hs,Ci=class extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),id.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),wa.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),t.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),nd.multiplyMatrices(i,Rr),Aa.matrixWorld=nd,Aa.raycast(t,_l);for(let a=0,o=_l.length;a<o;a++){let l=_l[a];l.instanceId=r,l.object=this,e.push(l)}_l.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,xc,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new hs,n0=new vt(.5,.5),yl=new B,Rs=class{constructor(t=new wi,e=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,u-h,p-g,R-y).normalize(),s[1].setComponents(c+a,u+h,p+g,R+y).normalize(),s[2].setComponents(c+o,u+d,p+_,R+T).normalize(),s[3].setComponents(c-o,u-d,p-_,R-T).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,u-f,p-m,R-M).normalize();else if(s[4].setComponents(c-l,u-f,p-m,R-M).normalize(),e===hi)s[5].setComponents(c+l,u+f,p+m,R+M).normalize();else if(e===Ur)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=n0.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(yl.x=s.normal.x>0?t.max.x:t.min.x,yl.y=s.normal.y>0?t.max.y:t.min.y,yl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new Xe,Hl=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rs),i[s].setFromProjectionMatrix(sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Xr=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rd=new Xe,su=new Vr,vl=new hs,Ml=new B,Va=class extends hn{constructor(t=new je,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;rd.copy(s).invert(),su.copy(t.ray).applyMatrix4(rd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,_=u;g<_;g++){let m=c.getX(g);Ml.fromBufferAttribute(d,m),ad(Ml,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,_=u;g<_;g++)Ml.fromBufferAttribute(d,g),ad(Ml,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ad(n,t,e,i,s,r,a){let o=su.distanceSqToPoint(n);if(o<e){let l=new B;su.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Wa=class extends zn{constructor(t=[],e=ir,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Js=class extends zn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends zn{constructor(t,e,i=Ii,s,r,a,o=In,l=In,c,h=cs,d=1){if(h!==cs&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends us{constructor(t,e=Ii,i=ir,s,r,a=In,o=In,l,c=cs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class n extends je{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(d,2));function g(_,m,p,y,T,M,R,b,x,w,k){let L=M/x,O=R/w,H=M/2,Q=R/2,N=b/2,K=x+1,it=w+1,$=0,pt=0,j=new B;for(let lt=0;lt<it;lt++){let ot=lt*O-Q;for(let Gt=0;Gt<K;Gt++){let zt=Gt*L-H;j[_]=zt*y,j[m]=ot*T,j[p]=N,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=b>0?1:-1,h.push(j.x,j.y,j.z),d.push(Gt/x),d.push(1-lt/w),$+=1}}for(let lt=0;lt<w;lt++)for(let ot=0;ot<x;ot++){let Gt=f+ot+K*lt,zt=f+ot+K*(lt+1),W=f+(ot+1)+K*(lt+1),Et=f+(ot+1)+K*lt;l.push(Gt,zt,Et),l.push(zt,W,Et),pt+=6}o.addGroup(u,pt,k),u+=pt,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cs=class n extends je{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,g=i*2+r,_=s+1,m=new B,p=new B;for(let y=0;y<=g;y++){let T=0,M=0,R=0,b=0;if(y<=i){let k=y/i,L=k*Math.PI/2;M=-h-t*Math.cos(L),R=t*Math.sin(L),b=-t*Math.cos(L),T=k*d}else if(y<=i+r){let k=(y-i)/r;M=-h+k*e,R=t,b=0,T=d+k*f}else{let k=(y-i-r)/i,L=k*Math.PI/2;M=h+t*Math.sin(L),R=t*Math.cos(L),b=t*Math.sin(L),T=d+f+k*d}let x=Math.max(0,Math.min(1,T/u)),w=0;y===0?w=.5/s:y===g&&(w=-.5/s);for(let k=0;k<=s;k++){let L=k/s,O=L*Math.PI*2,H=Math.sin(O),Q=Math.cos(O);p.x=-R*Q,p.y=M,p.z=R*H,o.push(p.x,p.y,p.z),m.set(-R*Q,b,R*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(L+w,x)}if(y>0){let k=(y-1)*_;for(let L=0;L<s;L++){let O=k+L,H=k+L+1,Q=y*_+L,N=y*_+L+1;a.push(O,H,Q),a.push(H,N,Q)}}}this.setIndex(a),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Is=class n extends je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class n extends je{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,_=[],m=i/2,p=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(u,2));function y(){let M=new B,R=new B,b=0,x=(e-t)/i;for(let w=0;w<=r;w++){let k=[],L=w/r,O=L*(e-t)+t;for(let H=0;H<=s;H++){let Q=H/s,N=Q*l+o,K=Math.sin(N),it=Math.cos(N);R.x=O*K,R.y=-L*i+m,R.z=O*it,d.push(R.x,R.y,R.z),M.set(K,x,it).normalize(),f.push(M.x,M.y,M.z),u.push(Q,1-L),k.push(g++)}_.push(k)}for(let w=0;w<s;w++)for(let k=0;k<r;k++){let L=_[k][w],O=_[k+1][w],H=_[k+1][w+1],Q=_[k][w+1];(t>0||k!==0)&&(h.push(L,O,Q),b+=3),(e>0||k!==r-1)&&(h.push(O,H,Q),b+=3)}c.addGroup(p,b,0),p+=b}function T(M){let R=g,b=new vt,x=new B,w=0,k=M===!0?t:e,L=M===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*L,0),f.push(0,L,0),u.push(.5,.5),g++;let O=g;for(let H=0;H<=s;H++){let N=H/s*l+o,K=Math.cos(N),it=Math.sin(N);x.x=k*it,x.y=m*L,x.z=k*K,d.push(x.x,x.y,x.z),f.push(0,L,0),b.x=K*.5+.5,b.y=it*.5*L+.5,u.push(b.x,b.y),g++}for(let H=0;H<s;H++){let Q=R+H,N=O+H;M===!0?h.push(N,N+1,Q):h.push(N+1,N,Q),w+=3}c.addGroup(p,w,M===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sn=class n extends Mn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qa=class n extends je{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new B,M=new B,R=new B;for(let b=0;b<e.length;b+=3)u(e[b+0],T),u(e[b+1],M),u(e[b+2],R),l(T,M,R,y)}function l(y,T,M,R){let b=R+1,x=[];for(let w=0;w<=b;w++){x[w]=[];let k=y.clone().lerp(M,w/b),L=T.clone().lerp(M,w/b),O=b-w;for(let H=0;H<=O;H++)H===0&&w===b?x[w][H]=k:x[w][H]=k.clone().lerp(L,H/O)}for(let w=0;w<b;w++)for(let k=0;k<2*(b-w)-1;k++){let L=Math.floor(k/2);k%2===0?(f(x[w][L+1]),f(x[w+1][L]),f(x[w][L])):(f(x[w][L+1]),f(x[w+1][L+1]),f(x[w+1][L]))}}function c(y){let T=new B;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(y),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let y=new B;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let M=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(M,1-R)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let T=a[y+0],M=a[y+2],R=a[y+4],b=Math.max(T,M,R),x=Math.min(T,M,R);b>.9&&x<.1&&(T<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,T){let M=y*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function g(){let y=new B,T=new B,M=new B,R=new B,b=new vt,x=new vt,w=new vt;for(let k=0,L=0;k<r.length;k+=9,L+=6){y.set(r[k+0],r[k+1],r[k+2]),T.set(r[k+3],r[k+4],r[k+5]),M.set(r[k+6],r[k+7],r[k+8]),b.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),w.set(a[L+4],a[L+5]),R.copy(y).add(T).add(M).divideScalar(3);let O=m(R);_(b,L+0,y,O),_(x,L+2,T,O),_(w,L+4,M,O)}}function _(y,T,M,R){R<0&&y.x===1&&(a[T]=y.x-1),M.x===0&&M.z===0&&(a[T]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},$s=class n extends qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Xe;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(De(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(De(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends ii{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vl=class extends Yr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var od=new B,ld=new B,Jh=new Ou,$h=new Ou,Qh=new Ou,Wl=class extends ii{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),c=ld);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=od),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Jh.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,m),$h.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,m),Qh.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),$h.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Qh.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Jh.calc(l),$h.calc(l),Qh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function i0(n,t){let e=1-n;return e*e*t}function s0(n,t){return 2*(1-n)*n*t}function r0(n,t){return n*n*t}function Ia(n,t,e,i){return i0(n,t)+s0(n,e)+r0(n,i)}function a0(n,t){let e=1-n;return e*e*e*t}function o0(n,t){let e=1-n;return 3*e*e*n*t}function l0(n,t){return 3*(1-n)*n*n*t}function c0(n,t){return n*n*n*t}function Pa(n,t,e,i,s){return a0(n,t)+o0(n,e)+l0(n,i)+c0(n,s)}var Za=class extends ii{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pa(t,s.x,r.x,a.x,o.x),Pa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends ii{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pa(t,s.x,r.x,a.x,o.x),Pa(t,s.y,r.y,a.y,o.y),Pa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends ii{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends ii{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends ii{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ia(t,s.x,r.x,a.x),Ia(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends ii{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ia(t,s.x,r.x,a.x),Ia(t,s.y,r.y,a.y),Ia(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(cd(o,l.x,c.x,h.x,d.x),cd(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},ru=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:Wl,CubicBezierCurve:Za,CubicBezierCurve3:Xl,EllipseCurve:Yr,LineCurve:Ka,LineCurve3:Yl,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:ql,SplineCurve:$a}),Zl=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ru[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ru[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qa=class extends Zl{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ka(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ja(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Za(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new $a(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Yr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fs=class extends Qa{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Qa().fromJSON(s))}return this}};function h0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=cp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=m0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<s;f+=e){let u=n[f],g=n[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ja(r,a,e,o,l,c,0),a}function cp(n,t,e,i,s){let r;if(s===A0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=hd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=hd(a/i|0,n[a],n[a+1],r);return r&&qr(r,r.next)&&(eo(r),r=r.next),r}function Qs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qr(e,e.next)||cn(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ja(n,t,e,i,s,r,a){if(!n)return;!a&&r&&v0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?f0(n,i,s,r):u0(n)){t.push(l.i,n.i,c.i),eo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=d0(Qs(n),t),ja(n,t,e,i,s,r,2)):a===2&&p0(n,t,e,i,s,r):ja(Qs(n),t,e,i,s,r,1);break}}}function u0(n){let t=n.prev,e=n,i=n.next;if(cn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Ra(s,o,r,l,a,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function f0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),g=Math.min(h,d,f),_=Math.max(o,l,c),m=Math.max(h,d,f),p=au(u,g,t,e,i),y=au(_,m,t,e,i),T=n.prevZ,M=n.nextZ;for(;T&&T.z>=p&&M&&M.z<=y;){if(T.x>=u&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Ra(o,h,l,d,c,f,T.x,T.y)&&cn(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=u&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ra(o,h,l,d,c,f,M.x,M.y)&&cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=u&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Ra(o,h,l,d,c,f,T.x,T.y)&&cn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ra(o,h,l,d,c,f,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function d0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!qr(i,s)&&up(i,e,e.next,s)&&to(i,s)&&to(s,i)&&(t.push(i.i,e.i,s.i),eo(e),eo(e.next),e=n=s),e=e.next}while(e!==n);return Qs(e)}function p0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&b0(a,o)){let l=fp(a,o);a=Qs(a,a.next),l=Qs(l,l.next),ja(a,t,e,i,s,r,0),ja(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function m0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=cp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(S0(c))}s.sort(g0);for(let r=0;r<s.length;r++)e=x0(s[r],e);return e}function g0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function x0(n,t){let e=_0(n,t);if(!e)return t;let i=fp(e,n);return Qs(i,i.next),Qs(e,e.next)}function _0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(qr(n,e))return e;do{if(qr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&hp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);to(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&y0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function y0(n,t){return cn(n.prev,n,t.prev)<0&&cn(t.next,n,n.next)<0}function v0(n,t,e,i){let s=n;do s.z===0&&(s.z=au(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function au(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function S0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function hp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ra(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&hp(n,t,e,i,s,r,a,o)}function b0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!E0(n,t)&&(to(n,t)&&to(t,n)&&T0(n,t)&&(cn(n.prev,n,t.prev)||cn(n,t.prev,t))||qr(n,t)&&cn(n.prev,n,n.next)>0&&cn(t.prev,t,t.next)>0)}function cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qr(n,t){return n.x===t.x&&n.y===t.y}function up(n,t,e,i){let s=bl(cn(n,t,e)),r=bl(cn(n,t,i)),a=bl(cn(e,i,n)),o=bl(cn(e,i,t));return!!(s!==r&&a!==o||s===0&&Sl(n,e,t)||r===0&&Sl(n,i,t)||a===0&&Sl(e,n,i)||o===0&&Sl(e,t,i))}function Sl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function bl(n){return n>0?1:n<0?-1:0}function E0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&up(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function to(n,t){return cn(n.prev,n,n.next)<0?cn(n,t,n.next)>=0&&cn(n,n.prev,t)>=0:cn(n,t,n.prev)<0||cn(n,n.next,t)<0}function T0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fp(n,t){let e=ou(n.i,n.x,n.y),i=ou(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hd(n,t,e,i){let s=ou(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function eo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ou(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var lu=class{static triangulate(t,e,i=2){return h0(t,e,i)}},os=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ud(t),fd(i,t);let a=t.length;e.forEach(ud);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,fd(i,e[l]);let o=lu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ud(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function fd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var js=class n extends je{constructor(t=new fs([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:w0,T,M=!1,R,b,x,w;if(p){T=p.getSpacedPoints(h),M=!0,f=!1;let rt=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,rt),b=new B,x=new B,w=new B}f||(m=0,u=0,g=0,_=0);let k=o.extractPoints(c),L=k.shape,O=k.holes;if(!os.isClockWise(L)){L=L.reverse();for(let rt=0,yt=O.length;rt<yt;rt++){let nt=O[rt];os.isClockWise(nt)&&(O[rt]=nt.reverse())}}function Q(rt){let nt=10000000000000001e-36,Mt=rt[0];for(let xt=1;xt<=rt.length;xt++){let qt=xt%rt.length,Zt=rt[qt],ie=Zt.x-Mt.x,ce=Zt.y-Mt.y,xe=ie*ie+ce*ce,G=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Mt.x),Math.abs(Mt.y)),nn=nt*G*G;if(xe<=nn){rt.splice(qt,1),xt--;continue}Mt=Zt}}Q(L),O.forEach(Q);let N=O.length,K=L;for(let rt=0;rt<N;rt++){let yt=O[rt];L=L.concat(yt)}function it(rt,yt,nt){return yt||fe("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(yt,nt)}let $=L.length;function pt(rt,yt,nt){let Mt,xt,qt,Zt=rt.x-yt.x,ie=rt.y-yt.y,ce=nt.x-rt.x,xe=nt.y-rt.y,G=Zt*Zt+ie*ie,nn=Zt*xe-ie*ce;if(Math.abs(nn)>Number.EPSILON){let Te=Math.sqrt(G),qe=Math.sqrt(ce*ce+xe*xe),wt=yt.x-ie/Te,X=yt.y+Zt/Te,ht=nt.x-xe/qe,Qt=nt.y+ce/qe,C=((ht-wt)*xe-(Qt-X)*ce)/(Zt*xe-ie*ce);Mt=wt+Zt*C-rt.x,xt=X+ie*C-rt.y;let S=Mt*Mt+xt*xt;if(S<=2)return new vt(Mt,xt);qt=Math.sqrt(S/2)}else{let Te=!1;Zt>Number.EPSILON?ce>Number.EPSILON&&(Te=!0):Zt<-Number.EPSILON?ce<-Number.EPSILON&&(Te=!0):Math.sign(ie)===Math.sign(xe)&&(Te=!0),Te?(Mt=-ie,xt=Zt,qt=Math.sqrt(G)):(Mt=Zt,xt=ie,qt=Math.sqrt(G/2))}return new vt(Mt/qt,xt/qt)}let j=[];for(let rt=0,yt=K.length,nt=yt-1,Mt=rt+1;rt<yt;rt++,nt++,Mt++)nt===yt&&(nt=0),Mt===yt&&(Mt=0),j[rt]=pt(K[rt],K[nt],K[Mt]);let lt=[],ot,Gt=j.concat();for(let rt=0,yt=N;rt<yt;rt++){let nt=O[rt];ot=[];for(let Mt=0,xt=nt.length,qt=xt-1,Zt=Mt+1;Mt<xt;Mt++,qt++,Zt++)qt===xt&&(qt=0),Zt===xt&&(Zt=0),ot[Mt]=pt(nt[Mt],nt[qt],nt[Zt]);lt.push(ot),Gt=Gt.concat(ot)}let zt;if(m===0)zt=os.triangulateShape(K,O);else{let rt=[],yt=[];for(let nt=0;nt<m;nt++){let Mt=nt/m,xt=u*Math.cos(Mt*Math.PI/2),qt=g*Math.sin(Mt*Math.PI/2)+_;for(let Zt=0,ie=K.length;Zt<ie;Zt++){let ce=it(K[Zt],j[Zt],qt);At(ce.x,ce.y,-xt),Mt===0&&rt.push(ce)}for(let Zt=0,ie=N;Zt<ie;Zt++){let ce=O[Zt];ot=lt[Zt];let xe=[];for(let G=0,nn=ce.length;G<nn;G++){let Te=it(ce[G],ot[G],qt);At(Te.x,Te.y,-xt),Mt===0&&xe.push(Te)}Mt===0&&yt.push(xe)}}zt=os.triangulateShape(rt,yt)}let W=zt.length,Et=g+_;for(let rt=0;rt<$;rt++){let yt=f?it(L[rt],Gt[rt],Et):L[rt];M?(x.copy(R.normals[0]).multiplyScalar(yt.x),b.copy(R.binormals[0]).multiplyScalar(yt.y),w.copy(T[0]).add(x).add(b),At(w.x,w.y,w.z)):At(yt.x,yt.y,0)}for(let rt=1;rt<=h;rt++)for(let yt=0;yt<$;yt++){let nt=f?it(L[yt],Gt[yt],Et):L[yt];M?(x.copy(R.normals[rt]).multiplyScalar(nt.x),b.copy(R.binormals[rt]).multiplyScalar(nt.y),w.copy(T[rt]).add(x).add(b),At(w.x,w.y,w.z)):At(nt.x,nt.y,d/h*rt)}for(let rt=m-1;rt>=0;rt--){let yt=rt/m,nt=u*Math.cos(yt*Math.PI/2),Mt=g*Math.sin(yt*Math.PI/2)+_;for(let xt=0,qt=K.length;xt<qt;xt++){let Zt=it(K[xt],j[xt],Mt);At(Zt.x,Zt.y,d+nt)}for(let xt=0,qt=O.length;xt<qt;xt++){let Zt=O[xt];ot=lt[xt];for(let ie=0,ce=Zt.length;ie<ce;ie++){let xe=it(Zt[ie],ot[ie],Mt);M?At(xe.x,xe.y+T[h-1].y,T[h-1].x+nt):At(xe.x,xe.y,d+nt)}}}Lt(),ee();function Lt(){let rt=s.length/3;if(f){let yt=0,nt=$*yt;for(let Mt=0;Mt<W;Mt++){let xt=zt[Mt];Fe(xt[2]+nt,xt[1]+nt,xt[0]+nt)}yt=h+m*2,nt=$*yt;for(let Mt=0;Mt<W;Mt++){let xt=zt[Mt];Fe(xt[0]+nt,xt[1]+nt,xt[2]+nt)}}else{for(let yt=0;yt<W;yt++){let nt=zt[yt];Fe(nt[2],nt[1],nt[0])}for(let yt=0;yt<W;yt++){let nt=zt[yt];Fe(nt[0]+$*h,nt[1]+$*h,nt[2]+$*h)}}i.addGroup(rt,s.length/3-rt,0)}function ee(){let rt=s.length/3,yt=0;kt(K,yt),yt+=K.length;for(let nt=0,Mt=O.length;nt<Mt;nt++){let xt=O[nt];kt(xt,yt),yt+=xt.length}i.addGroup(rt,s.length/3-rt,1)}function kt(rt,yt){let nt=rt.length;for(;--nt>=0;){let Mt=nt,xt=nt-1;xt<0&&(xt=rt.length-1);for(let qt=0,Zt=h+m*2;qt<Zt;qt++){let ie=$*qt,ce=$*(qt+1),xe=yt+Mt+ie,G=yt+xt+ie,nn=yt+xt+ce,Te=yt+Mt+ce;ae(xe,G,nn,Te)}}}function At(rt,yt,nt){l.push(rt),l.push(yt),l.push(nt)}function Fe(rt,yt,nt){me(rt),me(yt),me(nt);let Mt=s.length/3,xt=y.generateTopUV(i,s,Mt-3,Mt-2,Mt-1);ue(xt[0]),ue(xt[1]),ue(xt[2])}function ae(rt,yt,nt,Mt){me(rt),me(yt),me(Mt),me(yt),me(nt),me(Mt);let xt=s.length/3,qt=y.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);ue(qt[0]),ue(qt[1]),ue(qt[3]),ue(qt[1]),ue(qt[2]),ue(qt[3])}function me(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ue(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return R0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ru[s.type]().fromJSON(s)),new n(i,t.options)}},w0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-d),new vt(f,1-g),new vt(_,1-p)]:[new vt(o,1-l),new vt(h,1-d),new vt(u,1-g),new vt(m,1-p)]}};function R0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var no=class n extends qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},io=class n extends je{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new B,f=new vt,u=new B,g=new B,_=new B,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let y=0;y<=e;y++){let T=i+y*h*s,M=Math.sin(T),R=Math.cos(T);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*R,a.push(d.x,d.y,d.z),f.x=y/e,f.y=b/(t.length-1),o.push(f.x,f.y);let x=l[3*b+0]*M,w=l[3*b+1],k=l[3*b+0]*R;c.push(x,w,k)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){let M=T+y*t.length,R=M,b=M+t.length,x=M+t.length+1,w=M+1;r.push(R,b,w),r.push(x,w,b)}this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("uv",new Me(o,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Gn=class n extends je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*f-a;for(let T=0;T<c;T++){let M=T*d-r;g.push(M,-y,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let T=y+c*p,M=y+c*(p+1),R=y+1+c*(p+1),b=y+1+c*p;u.push(T,M,b),u.push(M,R,b)}this.setIndex(u),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},so=class n extends je{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new B,g=new vt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let y=p+m,T=y,M=y+i+1,R=y+i+2,b=y+1;o.push(T,M,b),o.push(M,R,b)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var di=class n extends je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,f=new B,u=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let y=[],T=p/i,M=a+T*o,R=t*Math.cos(M),b=Math.sqrt(t*t-R*R),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let k=w/e,L=s+k*r;d.x=-b*Math.cos(L),d.y=R,d.z=b*Math.sin(L),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(k+x,1-T),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let T=h[p][y+1],M=h[p][y],R=h[p+1][y],b=h[p+1][y+1];(p!==0||a>0)&&u.push(T,M,b),(p!==i-1||l<Math.PI)&&u.push(M,R,b)}this.setIndex(u),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yi=class n extends je{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new B,u=new B,g=new B;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let y=p/s*r;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(p,y,M),l.push(y,T,M)}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(dd(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=rr(n[e]);for(let s in i)t[s]=i[s]}return t}function dd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function C0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var dp={clone:rr,merge:kn},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qi=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kl=class extends qi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ds=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var si=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jl=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function El(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends Ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nu:r=t,o=2*e-i;break;case iu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:a=t,l=2*i-e;break;case iu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,T=(-1-u)*m+(1.5+u)*_+.5*g,M=u*m-u*_;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+y*a[c+R]+T*a[l+R]+M*a[d+R];return r}},jl=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},tc=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ec=class extends Ps{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=u*f+g*2,y=d[p],T=d[p+1],M=t*f+g*2,R=h[M],b=h[M+1],x=D0(i,e,y,R,s);r[g]=pp(x,_,T,b,m)}return r}};function pp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function L0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function D0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=pp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=L0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),El(t.settings)&&(i.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case kl:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return de("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;El(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;El(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){fe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Fm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,El(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=kl;var Ls=class extends ri{constructor(t,e,i){super(t,e,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=La;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="color";var ic=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};ic.prototype.ValueTypeName="number";var sc=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},ro=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ri{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=La;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};rc.prototype.ValueTypeName="vector";var ac=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new ac,oc=class{constructor(t){this.manager=t!==void 0?t:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Kr=class extends Zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jh=new Xe,gd=new B,xd=new B,ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tl=new B,Al=new ui,Hi=new B,oo=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tl,Al,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Tl,Al,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new B,_d=new vt,yd=new vt,Cn=class extends oo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(Rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,_d,yd),e.subVectors(yd,_d)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cu=class extends ao{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},lo=class extends Zr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},co=class extends oo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hu=class extends ao{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ir=-90,Pr=1,$r=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Ir,Pr,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Ir,Pr,t,e);r.layers=this.layers,this.add(r);let a=new Cn(Ir,Pr,t,e);a.layers=this.layers,this.add(a);let o=new Cn(Ir,Pr,t,e);o.layers=this.layers,this.add(o);let l=new Cn(Ir,Pr,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Ir,Pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},lc=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",N0=new RegExp("["+zu+"]","g"),Gu="[^"+zu+"]",U0="[^"+zu.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",Gu),k0=/(WCOD+)?/.source.replace("WCOD",U0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),z0=new RegExp("^"+F0+k0+O0+B0+"$"),G0=["material","materials","bones","map"],uu=class{constructor(t,e,i){let s=i||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},en=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N0,"")}static parseTrackName(t){let e=z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=uu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vM=new Float32Array(1);var vd=new Xe,ho=class{constructor(t,e,i=0,s=1/0){this.ray=new Vr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,i=[]){return fu(t,this,i,e),i.sort(Md),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)fu(t[s],this,i,e);return i.sort(Md),i}};function Md(n,t){return n.distance-t.distance}function fu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)fu(r[a],t,e,!0)}}var qu=class qu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};qu.prototype.isMatrix2=!0;var du=qu;function Hu(n,t,e,i){let s=H0(i);switch(e){case Pu:return n*t;case xc:return n*t/s.components*s.byteLength;case _c:return n*t/s.components*s.byteLength;case Us:return n*t*2/s.components*s.byteLength;case yc:return n*t*2/s.components*s.byteLength;case Lu:return n*t*3/s.components*s.byteLength;case Li:return n*t*4/s.components*s.byteLength;case vc:return n*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Ec:return Math.max(n,16)*Math.max(t,8)/4;case Mc:case bc:return Math.max(n,8)*Math.max(t,8)/2;case Tc:case Ac:case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:case _o:case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xc:case Yc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yo:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H0(n){switch(n){case Yn:case wu:return{byteLength:1,components:1};case ea:case Ru:case Pi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ii:case pc:case pi:return{byteLength:4,components:1};case Cu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Z0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let _=d[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,Yg=`uniform sampler2D dfgLUT;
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
}`,qg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sx=`#if defined( USE_POINTS_UV )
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
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,f_=`#define MATCAP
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
}`,d_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,__=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,v_=`#define TOON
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
}`,M_=`#define TOON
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
}`,S_=`uniform float size;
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
}`,b_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,T_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:K0,alphahash_pars_fragment:J0,alphamap_fragment:$0,alphamap_pars_fragment:Q0,alphatest_fragment:j0,alphatest_pars_fragment:tg,aomap_fragment:eg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:ag,bsdfs:og,iridescence_fragment:lg,bumpmap_pars_fragment:cg,clipping_planes_fragment:hg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:fg,clipping_planes_vertex:dg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:xg,common:_g,defaultnormal_vertex:yg,displacementmap_pars_vertex:vg,displacementmap_vertex:Mg,emissivemap_fragment:Sg,emissivemap_pars_fragment:bg,colorspace_fragment:Eg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:wg,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:zg,envmap_vertex:Ig,fog_vertex:Pg,fog_pars_vertex:Lg,fog_fragment:Dg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Og,lights_pars_begin:Bg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:Yg,lights_fragment_begin:qg,lights_fragment_maps:Zg,lights_fragment_end:Kg,lightprobes_pars_fragment:Jg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:tx,map_fragment:ex,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:sx,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ax,morphinstance_vertex:ox,morphcolor_vertex:lx,morphnormal_vertex:cx,morphtarget_pars_vertex:hx,morphtarget_vertex:ux,normal_fragment_begin:fx,normal_fragment_maps:dx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:vx,iridescence_pars_fragment:Mx,opaque_fragment:Sx,packing:bx,premultiplied_alpha_fragment:Ex,project_vertex:Tx,dithering_fragment:Ax,dithering_pars_fragment:wx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Px,shadowmap_vertex:Lx,shadowmask_pars_fragment:Dx,skinbase_vertex:Nx,skinning_pars_vertex:Ux,skinning_vertex:Fx,skinnormal_vertex:kx,specularmap_fragment:Ox,specularmap_pars_fragment:Bx,tonemapping_fragment:zx,tonemapping_pars_fragment:Gx,transmission_fragment:Hx,transmission_pars_fragment:Vx,uv_pars_fragment:Wx,uv_pars_vertex:Xx,uv_vertex:Yx,worldpos_vertex:qx,background_vert:Zx,background_frag:Kx,backgroundCube_vert:Jx,backgroundCube_frag:$x,cube_vert:Qx,cube_frag:jx,depth_vert:t_,depth_frag:e_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:a_,linedashed_frag:o_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:f_,meshmatcap_frag:d_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:x_,meshphysical_vert:__,meshphysical_frag:y_,meshtoon_vert:v_,meshtoon_frag:M_,points_vert:S_,points_frag:b_,shadow_vert:E_,shadow_frag:T_,sprite_vert:A_,sprite_frag:w_},Wt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Ji={basic:{uniforms:kn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:kn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:kn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:kn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:kn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new re(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:kn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:kn([Wt.points,Wt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:kn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:kn([Wt.common,Wt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:kn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:kn([Wt.sprite,Wt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:kn([Wt.common,Wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:kn([Wt.lights,Wt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ji.physical={uniforms:kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Qc={r:0,b:0,g:0},R_=new Xe,Op=new ye;Op.set(-1,0,0,0,1,0,0,0,1);function C_(n,t,e,i,s,r){let a=new re(0),o=s===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let M=y.backgroundBlurriness>0;T=t.get(T,M)}return T}function g(y){let T=!1,M=u(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,T){let M=u(T);M&&M.isCubeTexture?(c===void 0&&(c=new Se(new vn(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:rr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Op),c.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ze,(h!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Se(new Gn(2,2),new qi({name:"BackgroundMaterial",uniforms:rr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ze,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(Qc,Bu(n)),e.buffers.color.setClear(Qc.r,Qc.g,Qc.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:_,dispose:p}}function I_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(O,H,Q,N,K){let it=!1,$=d(O,N,Q,H);r!==$&&(r=$,c(r.object)),it=u(O,N,Q,K),it&&g(O,N,Q,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,M(O,H,Q,N),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,H,Q,N){let K=N.wireframe===!0,it=i[H.id];it===void 0&&(it={},i[H.id]=it);let $=O.isInstancedMesh===!0?O.id:0,pt=it[$];pt===void 0&&(pt={},it[$]=pt);let j=pt[Q.id];j===void 0&&(j={},pt[Q.id]=j);let lt=j[K];return lt===void 0&&(lt=f(l()),j[K]=lt),lt}function f(O){let H=[],Q=[],N=[];for(let K=0;K<e;K++)H[K]=0,Q[K]=0,N[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Q,attributeDivisors:N,object:O,attributes:{},index:null}}function u(O,H,Q,N){let K=r.attributes,it=H.attributes,$=0,pt=Q.getAttributes();for(let j in pt)if(pt[j].location>=0){let ot=K[j],Gt=it[j];if(Gt===void 0&&(j==="instanceMatrix"&&O.instanceMatrix&&(Gt=O.instanceMatrix),j==="instanceColor"&&O.instanceColor&&(Gt=O.instanceColor)),ot===void 0||ot.attribute!==Gt||Gt&&ot.data!==Gt.data)return!0;$++}return r.attributesNum!==$||r.index!==N}function g(O,H,Q,N){let K={},it=H.attributes,$=0,pt=Q.getAttributes();for(let j in pt)if(pt[j].location>=0){let ot=it[j];ot===void 0&&(j==="instanceMatrix"&&O.instanceMatrix&&(ot=O.instanceMatrix),j==="instanceColor"&&O.instanceColor&&(ot=O.instanceColor));let Gt={};Gt.attribute=ot,ot&&ot.data&&(Gt.data=ot.data),K[j]=Gt,$++}r.attributes=K,r.attributesNum=$,r.index=N}function _(){let O=r.newAttributes;for(let H=0,Q=O.length;H<Q;H++)O[H]=0}function m(O){p(O,0)}function p(O,H){let Q=r.newAttributes,N=r.enabledAttributes,K=r.attributeDivisors;Q[O]=1,N[O]===0&&(n.enableVertexAttribArray(O),N[O]=1),K[O]!==H&&(n.vertexAttribDivisor(O,H),K[O]=H)}function y(){let O=r.newAttributes,H=r.enabledAttributes;for(let Q=0,N=H.length;Q<N;Q++)H[Q]!==O[Q]&&(n.disableVertexAttribArray(Q),H[Q]=0)}function T(O,H,Q,N,K,it,$){$===!0?n.vertexAttribIPointer(O,H,Q,K,it):n.vertexAttribPointer(O,H,Q,N,K,it)}function M(O,H,Q,N){_();let K=N.attributes,it=Q.getAttributes(),$=H.defaultAttributeValues;for(let pt in it){let j=it[pt];if(j.location>=0){let lt=K[pt];if(lt===void 0&&(pt==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),pt==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor)),lt!==void 0){let ot=lt.normalized,Gt=lt.itemSize,zt=t.get(lt);if(zt===void 0)continue;let W=zt.buffer,Et=zt.type,Lt=zt.bytesPerElement,ee=Et===n.INT||Et===n.UNSIGNED_INT||lt.gpuType===pc;if(lt.isInterleavedBufferAttribute){let kt=lt.data,At=kt.isInterleavedBuffer===!0?kt.stride:kt.itemSize,Fe=lt.offset;if(kt.isInstancedInterleavedBuffer||kt.isInstancedBufferAttribute){for(let ae=0;ae<j.locationSize;ae++)p(j.location+ae,kt.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let ae=0;ae<j.locationSize;ae++)m(j.location+ae);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ae=0;ae<j.locationSize;ae++)T(j.location+ae,Gt/j.locationSize,Et,ot,At*Lt,(Fe+Gt/j.locationSize*ae)*Lt,ee)}else{if(lt.isInstancedBufferAttribute){for(let kt=0;kt<j.locationSize;kt++)p(j.location+kt,lt.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let kt=0;kt<j.locationSize;kt++)m(j.location+kt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let kt=0;kt<j.locationSize;kt++)T(j.location+kt,Gt/j.locationSize,Et,ot,Gt*Lt,Gt/j.locationSize*kt*Lt,ee)}}else if($!==void 0){let ot=$[pt];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(j.location,ot);break;case 3:n.vertexAttrib3fv(j.location,ot);break;case 4:n.vertexAttrib4fv(j.location,ot);break;default:n.vertexAttrib1fv(j.location,ot)}}}}y()}function R(){k();for(let O in i){let H=i[O];for(let Q in H){let N=H[Q];for(let K in N){let it=N[K];for(let $ in it)h(it[$].object),delete it[$];delete N[K]}}delete i[O]}}function b(O){if(i[O.id]===void 0)return;let H=i[O.id];for(let Q in H){let N=H[Q];for(let K in N){let it=N[K];for(let $ in it)h(it[$].object),delete it[$];delete N[K]}}delete i[O.id]}function x(O){for(let H in i){let Q=i[H];for(let N in Q){let K=Q[N];if(K[O.id]===void 0)continue;let it=K[O.id];for(let $ in it)h(it[$].object),delete it[$];delete K[O.id]}}}function w(O){for(let H in i){let Q=i[H],N=O.isInstancedMesh===!0?O.id:0,K=Q[N];if(K!==void 0){for(let it in K){let $=K[it];for(let pt in $)h($[pt].object),delete $[pt];delete K[it]}delete Q[N],Object.keys(Q).length===0&&delete i[H]}}}function k(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function P_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Li&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==pi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:b}}function D_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new wi,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,T=y*4,M=p.clippingState||null;l.value=M,M=h(g,f,T,u);for(let R=0;R!==T;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=u+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=u;T!==_;++T,M+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var bo=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new qi({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:er});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===ps&&(e.minFilter=Bn),new $r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},gp=256,N_=3,U_=20,Bp=256,zp=16,F_=3,k_=new B,O_=new re,ia=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Se(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=k_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(O_));let m=new $r(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gp,sp(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===ta?this._setSize(t.image.length===0?gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xp(t,!1,!1),i=Math.log2(t)-N_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_p()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B_(),this._integrationMaterial=z_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-F_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function xp(n,t,e){return new bo(n,{minFilter:ps,generateMipmaps:t,type:Pi,colorSpace:Da,depthBuffer:e})}function Eo(n,t,e){return new qi({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:bn,blending:er,depthTest:!1,depthWrite:!1})}function B_(){return Eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function z_(){return Eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function G_(){return Eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function _p(){return Eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yp(){return Eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===uc||u===fc)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new bo(g.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===uc||u===fc,_=u===ir||u===ta;if(g||_){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new ia(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new ia(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===uc?f.mapping=ir:u===fc&&(f.mapping=ta),f}function l(f){let u=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function V_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ca("WebGLRenderer: "+i+" extension not supported."),s}}}function W_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?Ba:Oa,M=new T(Math.ceil(y/3)*6,1),R=M.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,k=0;w<y;w+=3){let L=x[w+0],O=x[w+1],H=x[w+2];R[k++]=L,R[k++]=O,R[k++]=O,R[k++]=H,R[k++]=H,R[k++]=L}}else{p=m.version;for(let x=0,w=0;x<y;x+=3){let k=x+0,L=x+1,O=x+2;R[w++]=k,R[w++]=L,R[w++]=L,R[w++]=O,R[w++]=O,R[w++]=k}}M.version=p;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function f(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function X_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let _=0;for(let m=0;m<u;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Y_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function q_(n,t,e){let i=new WeakMap,s=new sn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let k=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*R*4*d),x=new ka(b,M,R,d);x.type=pi,x.needsUpdate=!0;let w=T*4;for(let L=0;L<d;L++){let O=m[L],H=p[L],Q=y[L],N=M*R*4*L;for(let K=0;K<O.count;K++){let it=K*w;u===!0&&(s.fromBufferAttribute(O,K),b[N+it+0]=s.x,b[N+it+1]=s.y,b[N+it+2]=s.z,b[N+it+3]=0),g===!0&&(s.fromBufferAttribute(H,K),b[N+it+4]=s.x,b[N+it+5]=s.y,b[N+it+6]=s.z,b[N+it+7]=0),_===!0&&(s.fromBufferAttribute(Q,K),b[N+it+8]=s.x,b[N+it+9]=s.y,b[N+it+10]=s.z,b[N+it+11]=Q.itemSize===4?s.w:1)}}f={count:d,texture:x,size:new vt(M,R)},i.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Z_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var K_={[vu]:"LINEAR_TONE_MAPPING",[Mu]:"REINHARD_TONE_MAPPING",[Su]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function J_(n,t,e,i,s,r){let a=new ni(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new je;h.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Me([0,2,0,0,2,0],2));let d=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Se(h,d),u=new co(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,y=null,T=[],M=!1;this.setSize=function(R,b){a.setSize(R,b),o!==null&&o.setSize(R,b),l!==null&&l.setSize(R,b);for(let x=0;x<T.length;x++){let w=T[x];w.setSize&&w.setSize(R,b)}},this.setEffects=function(R){T=R,M=T.length>0&&T[0].isRenderPass===!0;let b=a.width,x=a.height;T.length>0&&o===null&&(o=new ni(b,x,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new ni(b,x,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(k=>k.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new us(b,x),r===!0&&(c.format=ms,c.type=sr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let k=0;k<T.length;k++){let L=T[k];L.setSize&&L.setSize(b,x),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,b){if(m||R.toneMapping===Zi&&T.length===0)return!1;if(y=b,b!==null){let x=b.width,w=b.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Zi,!0},this.hasRenderPass=function(){return M},this.end=function(R,b){R.toneMapping=p,m=!0;let x=a,w=o;for(let k=0;k<T.length;k++){let L=T[k];L.enabled!==!1&&(L.render(R,w,x,b),L.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,d.defines={},Be.getTransfer(g)===Ze&&(d.defines.SRGB_TRANSFER="");let k=K_[_];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(y),R.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Gp=new zn,Hp=new us(1,1),Vp=new Xa(1),Wp=new ka,Xp=new Gl,Yp=new Wa,vp=[],Mp=[],Sp=new Float32Array(16),bp=new Float32Array(9),Ep=new Float32Array(4);function sa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function En(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eh(n,t){let e=Mp[t];e===void 0&&(e=new Int32Array(t),Mp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2fv(this.addr,t),Tn(e,t)}}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;n.uniform3fv(this.addr,t),Tn(e,t)}}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4fv(this.addr,t),Tn(e,t)}}function ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;Ep.set(i),n.uniformMatrix2fv(this.addr,!1,Ep),Tn(e,i)}}function ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;bp.set(i),n.uniformMatrix3fv(this.addr,!1,bp),Tn(e,i)}}function iy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;Sp.set(i),n.uniformMatrix4fv(this.addr,!1,Sp),Tn(e,i)}}function sy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2iv(this.addr,t),Tn(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3iv(this.addr,t),Tn(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4iv(this.addr,t),Tn(e,t)}}function ly(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2uiv(this.addr,t),Tn(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3uiv(this.addr,t),Tn(e,t)}}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4uiv(this.addr,t),Tn(e,t)}}function nh(n){return n.version===0&&(n.compareFunction=Uu,n.needsUpdate=!0),n}function fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(Hp):r=Gp,e.setTexture2D(t||r,s)}function dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xp,s)}function py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(Vp):r=Yp,e.setTextureCube(t||r,s)}function my(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wp,s)}function gy(n){switch(n){case 5126:return $_;case 35664:return Q_;case 35665:return j_;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}function xy(n,t){n.uniform1fv(this.addr,t)}function _y(n,t){let e=sa(t,this.size,2);n.uniform2fv(this.addr,e)}function yy(n,t){let e=sa(t,this.size,3);n.uniform3fv(this.addr,e)}function vy(n,t){let e=sa(t,this.size,4);n.uniform4fv(this.addr,e)}function My(n,t){let e=sa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sy(n,t){let e=sa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function by(n,t){let e=sa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ey(n,t){n.uniform1iv(this.addr,t)}function Ty(n,t){n.uniform2iv(this.addr,t)}function Ay(n,t){n.uniform3iv(this.addr,t)}function wy(n,t){n.uniform4iv(this.addr,t)}function Ry(n,t){n.uniform1uiv(this.addr,t)}function Cy(n,t){n.uniform2uiv(this.addr,t)}function Iy(n,t){n.uniform3uiv(this.addr,t)}function Py(n,t){n.uniform4uiv(this.addr,t)}function Ly(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nh(Hp):a=Gp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dy(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xp,r[a])}function Ny(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nh(Vp):a=Yp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Uy(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wp,r[a])}function Fy(n){switch(n){case 5126:return xy;case 35664:return _y;case 35665:return yy;case 35666:return vy;case 35674:return My;case 35675:return Sy;case 35676:return by;case 5124:case 35670:return Ey;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return wy;case 5125:return Ry;case 36294:return Cy;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}var Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gy(e.type)}},$u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fy(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Tp(n,t){n.seq.push(t),n.map[t.id]=t}function ky(n,t,e){let i=n.name,s=i.length;for(Zu.lastIndex=0;;){let r=Zu.exec(i),a=Zu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tp(e,c===void 0?new Ju(o,n,t):new $u(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Qu(o),Tp(e,d)),e=d}}}var na=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ky(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ap(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Oy=37297,By=0;function zy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var wp=new ye;function Gy(n){Be._getMatrix(wp,Be.workingColorSpace,n);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(n)){case Na:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zy(n.getShaderSource(t),o)}else return r}function Hy(n,t){let e=Gy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vy={[vu]:"Linear",[Mu]:"Reinhard",[Su]:"Cineon",[uo]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[bu]:"Custom"};function Wy(n,t){let e=Vy[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new B;function Xy(){Be.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function qy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function So(n){return n!==""}function Cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ip(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace(Ky,Jy)}function Jy(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(n){return n.replace($y,Qy)}function Qy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var jy={[tr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function tv(n){return jy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ev={[ta]:"ENVMAP_MODE_REFRACTION"};function nv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iv={[hc]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function sv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iv[n.combine]||"ENVMAP_BLENDING_NONE"}function rv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nv(e),d=sv(e),f=Yy(e),u=qy(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(So).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(So).join(`
`),m.length>0&&(m+=`
`)):(_=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[Lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),Xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),a=ju(a),a=Cp(a,e),a=Ip(a,e),o=ju(o),o=Cp(o,e),o=Ip(o,e),a=Pp(a),o=Pp(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+_+a,T=p+m+o,M=Ap(s,s.VERTEX_SHADER,y),R=Ap(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(M)||"",Q=s.getShaderInfoLog(R)||"",N=O.trim(),K=H.trim(),it=Q.trim(),$=!0,pt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,R);else{let j=Rp(s,M,"vertex"),lt=Rp(s,R,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+j+`
`+lt)}else N!==""?de("WebGLProgram: Program Info Log:",N):(K===""||it==="")&&(pt=!1);pt&&(L.diagnostics={runnable:$,programLog:N,vertexShader:{log:K,prefix:_},fragmentShader:{log:it,prefix:m}})}s.deleteShader(M),s.deleteShader(R),x=new na(s,g),w=Zy(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,Oy)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=By++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}var av=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ef(t),e.set(t,i)),i}},ef=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};function ov(n){return n===Us||n===_o||n===yo}function lv(n,t,e,i,s,r){let a=new Or,o=new tf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,k,L,O,H){let Q=L.fog,N=O.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,it=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=t.get(x.envMap||K,it),pt=f[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&de("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let lt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=lt!==void 0?lt.length:0,Gt=0;N.morphAttributes.position!==void 0&&(Gt=1),N.morphAttributes.normal!==void 0&&(Gt=2),N.morphAttributes.color!==void 0&&(Gt=3);let zt,W,Et,Lt;if(pt){let Ht=Ji[pt];zt=Ht.vertexShader,W=Ht.fragmentShader}else{zt=x.vertexShader,W=x.fragmentShader;let Ht=o.getVertexShaderStage(x),Ye=o.getFragmentShaderStage(x);o.update(x,Ht,Ye),Et=Ht.id,Lt=Ye.id}let ee=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),At=O.isInstancedMesh===!0,Fe=O.isBatchedMesh===!0,ae=!!x.map,me=!!x.matcap,ue=!!$,rt=ue&&$.isPMREMTexture===!0,yt=!!x.aoMap,nt=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,xt=!!x.normalMap,qt=!!x.displacementMap,Zt=!!x.emissiveMap,ie=!!x.metalnessMap,ce=!!x.roughnessMap,xe=x.anisotropy>0,G=x.clearcoat>0,nn=x.diffuseRoughness>0,Te=x.dispersion>0,qe=x.retroreflectivity>0,wt=x.iridescence>0,X=x.sheen>0,ht=x.transmission>0,Qt=xe&&!!x.anisotropyMap,C=G&&!!x.clearcoatMap,S=G&&!!x.clearcoatNormalMap,q=G&&!!x.clearcoatRoughnessMap,gt=nn&&!!x.diffuseRoughnessMap,dt=wt&&!!x.iridescenceMap,Rt=wt&&!!x.iridescenceThicknessMap,St=X&&!!x.sheenColorMap,V=X&&!!x.sheenRoughnessMap,ut=!!x.specularMap,Dt=!!x.specularColorMap,U=!!x.specularIntensityMap,ft=ht&&!!x.transmissionMap,at=ht&&!!x.thicknessMap,Nt=!!x.gradientMap,Tt=!!x.alphaMap,Ct=x.alphaTest>0,se=!!x.alphaHash,Ae=!!x.extensions,bt=Zi;x.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(bt=n.toneMapping);let oe=rt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,be={shaderID:pt,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:W,defines:x.defines,customVertexShaderID:Et,customFragmentShaderID:Lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:Fe,batchingColor:Fe&&O._colorsTexture!==null,instancing:At,instancingColor:At&&O.instanceColor!==null,instancingMorph:At&&O.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:me,envMap:ue,envMapMode:ue&&$.mapping,envMapPMREM:rt,envMapMaxLod:rt?oe.length-1:null,envMapSize:rt?oe[0].width:null,aoMap:yt,lightMap:nt,bumpMap:Mt,normalMap:xt,displacementMap:qt,emissiveMap:Zt,normalMapObjectSpace:xt&&x.normalMapType===qd,normalMapTangentSpace:xt&&x.normalMapType===vo,packedNormalMap:xt&&x.normalMapType===vo&&ov(x.normalMap.format),metalnessMap:ie,roughnessMap:ce,anisotropy:xe,anisotropyMap:Qt,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:nn,diffuseRoughnessMap:gt,dispersion:Te,retroreflection:qe,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:Rt,sheen:X,sheenColorMap:St,sheenRoughnessMap:V,specularMap:ut,specularColorMap:Dt,specularIntensityMap:U,transmission:ht,transmissionMap:ft,thicknessMap:at,gradientMap:Nt,opaque:x.transparent===!1&&x.blending===jr&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ct,alphaHash:se,combine:x.combine,mapUv:ae&&u(x.map.channel),aoMapUv:yt&&u(x.aoMap.channel),lightMapUv:nt&&u(x.lightMap.channel),bumpMapUv:Mt&&u(x.bumpMap.channel),normalMapUv:xt&&u(x.normalMap.channel),displacementMapUv:qt&&u(x.displacementMap.channel),emissiveMapUv:Zt&&u(x.emissiveMap.channel),metalnessMapUv:ie&&u(x.metalnessMap.channel),roughnessMapUv:ce&&u(x.roughnessMap.channel),anisotropyMapUv:Qt&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:V&&u(x.sheenRoughnessMap.channel),specularMapUv:ut&&u(x.specularMap.channel),specularColorMapUv:Dt&&u(x.specularColorMap.channel),specularIntensityMapUv:U&&u(x.specularIntensityMap.channel),transmissionMapUv:ft&&u(x.transmissionMap.channel),thicknessMapUv:at&&u(x.thicknessMap.channel),alphaMapUv:Tt&&u(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xt||xe),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(ae||Tt),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:kt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Gt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&Be.getTransfer(x.map.colorSpace)===Ze,decodeVideoTextureEmissive:Zt&&x.emissiveMap.isVideoTexture===!0&&Be.getTransfer(x.emissiveMap.colorSpace)===Ze,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&x.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)w.push(k),w.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=f[x.type],k;if(w){let L=Ji[w];k=dp.clone(L.uniforms)}else k=x.uniforms;return k}function T(x,w){let k=h.get(w);return k!==void 0?++k.usedTimes:(k=new rv(n,w,x,s),c.push(k),h.set(w,k)),k}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:b}}function cv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Dp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Np(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,_,m,p){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:p},n[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=g,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=p),t++,y}function l(f,u,g,_,m,p,y){y.reversedDepth===!0&&(m=-m);let T=o(f,u,g,_,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(f,u,g,_,m,p){let y=o(f,u,g,_,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||hv),i.length>1&&i.sort(u||Dp),s.length>1&&s.sort(u||Dp)}function d(){for(let f=t,u=n.length;f<u;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function uv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Np,n.set(i,[a])):s>=r.length?(a=new Np,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function fv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new re};break;case"SpotLight":e={position:new B,direction:new B,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function dv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var pv=0;function mv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gv(n){let t=new fv,e=dv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Xe,a=new Xe;function o(c){let h=0,d=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,y=0,T=0,M=0,R=0,b=0,x=0,w=0,k=0,L=0;c.sort(mv);for(let H=0,Q=c.length;H<Q;H++){let N=c[H],K=N.color,it=N.intensity,$=N.distance,pt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Us?pt=N.shadow.map.texture:pt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=K.r*it,d+=K.g*it,f+=K.b*it;else if(N.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(N.sh.coefficients[j],it);L++}else if(N.isSunLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),i.sunShadow[g]=ot,i.sunShadowMap[g]=pt;let Gt=lt.getViewportCount();for(let zt=0;zt<Gt;zt++)i.sunShadowMatrix[_+zt]=lt.getMatrix(zt),i.sunShadowCascade[_+zt]=lt._cascadeData[zt];_+=Gt,g++}i.sun[u]=j,u++}else if(N.isDirectionalLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,i.directionalShadow[m]=ot,i.directionalShadowMap[m]=pt,i.directionalShadowMatrix[m]=N.shadow.matrix,R++}i.directional[m]=j,m++}else if(N.isSpotLight){let j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(K).multiplyScalar(it),j.distance=$,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,i.spot[y]=j;let lt=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,lt.updateMatrices(N),N.castShadow&&k++),i.spotLightMatrix[y]=lt.matrix,N.castShadow){let ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,i.spotShadow[y]=ot,i.spotShadowMap[y]=pt,x++}y++}else if(N.isRectAreaLight){let j=t.get(N);j.color.copy(K).multiplyScalar(it),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=j,T++}else if(N.isPointLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,ot.shadowCameraNear=lt.camera.near,ot.shadowCameraFar=lt.camera.far,i.pointShadow[p]=ot,i.pointShadowMap[p]=pt,i.pointShadowMatrix[p]=N.shadow.matrix,b++}i.point[p]=j,p++}else if(N.isHemisphereLight){let j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(it),j.groundColor.copy(N.groundColor).multiplyScalar(it),i.hemi[M]=j,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let O=i.hash;(O.sunLength!==u||O.directionalLength!==m||O.pointLength!==p||O.spotLength!==y||O.rectAreaLength!==T||O.hemiLength!==M||O.numSunShadows!==g||O.numDirectionalShadows!==R||O.numPointShadows!==b||O.numSpotShadows!==x||O.numSpotMaps!==w||O.numLightProbes!==L)&&(i.sun.length=u,i.directional.length=m,i.spot.length=y,i.rectArea.length=T,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-k,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=L,O.sunLength=u,O.directionalLength=m,O.pointLength=p,O.spotLength=y,O.rectAreaLength=T,O.hemiLength=M,O.numSunShadows=g,O.numDirectionalShadows=R,O.numPointShadows=b,O.numSpotShadows=x,O.numSpotMaps=w,O.numLightProbes=L,i.version=pv++)}function l(c,h){let d=0,f=0,u=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let M=c[y];if(M.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),f++}else if(M.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let R=i.point[u];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Up(n){let t=new gv(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Up(n),t.set(s,[o])):r>=a.length?(o=new Up(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`,vv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Mv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Fp=new Xe,Mo=new B,Ku=new B;function Sv(n,t,e){let i=new Rs,s=new vt,r=new vt,a=new sn,o=new Jl,l=new $l,c={},h=e.maxTextureSize,d={[Ns]:bn,[bn]:Ns,[ai]:ai},f=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:_v,fragmentShader:yv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let p=this.type;this.render=function(b,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ed&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let k=n.getRenderTarget(),L=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),H=n.state;H.setBlending(er),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Q=p!==this.type;Q&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(K=>K.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,K=b.length;N<K;N++){let it=b[N],$=it.shadow;if($===void 0){de("WebGLShadowMap:",it,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let pt=$.getFrameExtents();s.multiply(pt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,$.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=j,$.map===null||Q===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Qr){if(it.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ni(s.x,s.y,{format:Us,type:Pi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),$.map.texture.name=it.name+".shadowMap",$.map.depthTexture=new us(s.x,s.y,pi),$.map.depthTexture.name=it.name+".shadowMapDepth",$.map.depthTexture.format=cs,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=In,$.map.depthTexture.magFilter=In}else it.isPointLight?($.map=new bo(s.x),$.map.depthTexture=new Xa(s.x,Ii)):($.map=new ni(s.x,s.y),$.map.depthTexture=new us(s.x,s.y,Ii)),$.map.depthTexture.name=it.name+".shadowMap",$.map.depthTexture.format=cs,this.type===tr?($.map.depthTexture.compareFunction=j?Nu:Du,$.map.depthTexture.minFilter=Bn,$.map.depthTexture.magFilter=Bn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=In,$.map.depthTexture.magFilter=In);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let lt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();it.isPointLight!==!0&&$.updateMatrices(it,w);let ot=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let Gt=0;Gt<lt;Gt++){let zt=$.getCamera(Gt);if(it.isPointLight){let W=$.camera,Et=$.matrix,Lt=it.distance||W.far;Lt!==W.far&&(W.far=Lt,W.updateProjectionMatrix()),Mo.setFromMatrixPosition(it.matrixWorld),W.position.copy(Mo),Ku.copy(W.position),Ku.add(vv[Gt]),W.up.copy(Mv[Gt]),W.lookAt(Ku),W.updateMatrixWorld(),Et.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Fp.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Fp,W.coordinateSystem,W.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Gt),n.clear();else{Gt===0&&(n.setRenderTarget($.map),n.clear());let W=$.getViewport(Gt);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),H.viewport(a)}i=$.getFrustum(Gt),M(x,w,zt,it,ot,this.type)}$.isPointLightShadow!==!0&&this.type===Qr&&y($,w),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(k,L,O)};function y(b,x){let w=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new ni(s.x,s.y,{format:Us,type:Pi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,w,u,_,null)}function T(b,x,w,k){let L=null,O=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)L=O;else if(L=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=L.uuid,Q=x.uuid,N=c[H];N===void 0&&(N={},c[H]=N);let K=N[Q];K===void 0&&(K=L.clone(),N[Q]=K,x.addEventListener("dispose",R)),L=K}if(L.visible=x.visible,L.wireframe=x.wireframe,k===Qr?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let H=n.properties.get(L);H.light=w}return L}function M(b,x,w,k,L,O){if(b.visible===!1)return;if(b.layers.test(L)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===Qr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let N=t.update(b),K=b.material;if(Array.isArray(K)){let it=N.groups;for(let $=0,pt=it.length;$<pt;$++){let j=it[$],lt=K[j.materialIndex];if(lt&&lt.visible){let ot=T(b,lt,k,O);b.onBeforeShadow(n,b,x,w,N,ot,j),n.renderBufferDirect(w,null,N,ot,b,j),b.onAfterShadow(n,b,x,w,N,ot,j)}}}else if(K.visible){let it=T(b,K,k,O);b.onBeforeShadow(n,b,x,w,N,it,null),n.renderBufferDirect(w,null,N,it,b,null),b.onAfterShadow(n,b,x,w,N,it,null)}}let Q=b.children;for(let N=0,K=Q.length;N<K;N++)M(Q[N],x,w,k,L,O)}function R(b){b.target.removeEventListener("dispose",R);for(let w in c){let k=c[w],L=b.target.uuid;L in k&&(k[L].dispose(),delete k[L])}}}function bv(n,t){function e(){let U=!1,ft=new sn,at=null,Nt=new sn(0,0,0,0);return{setMask:function(Tt){at!==Tt&&!U&&(n.colorMask(Tt,Tt,Tt,Tt),at=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,Ct,se,Ae,bt){bt===!0&&(Tt*=Ae,Ct*=Ae,se*=Ae),ft.set(Tt,Ct,se,Ae),Nt.equals(ft)===!1&&(n.clearColor(Tt,Ct,se,Ae),Nt.copy(ft))},reset:function(){U=!1,at=null,Nt.set(-1,0,0,0)}}}function i(){let U=!1,ft=!1,at=null,Nt=null,Tt=null;return{setReversed:function(Ct){if(ft!==Ct){let se=t.get("EXT_clip_control");Ct?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),ft=Ct;let Ae=Tt;Tt=null,this.setClear(Ae)}},getReversed:function(){return ft},setTest:function(Ct){Ct?kt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(Ct){at!==Ct&&!U&&(n.depthMask(Ct),at=Ct)},setFunc:function(Ct){if(ft&&(Ct=ip[Ct]),Nt!==Ct){switch(Ct){case Cl:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Nl:n.depthFunc(n.GREATER);break;case Ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Tt!==Ct&&(Tt=Ct,ft&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){U=!1,at=null,Nt=null,Tt=null,ft=!1}}}function s(){let U=!1,ft=null,at=null,Nt=null,Tt=null,Ct=null,se=null,Ae=null,bt=null;return{setTest:function(oe){U||(oe?kt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(oe){ft!==oe&&!U&&(n.stencilMask(oe),ft=oe)},setFunc:function(oe,be,Ht){(at!==oe||Nt!==be||Tt!==Ht)&&(n.stencilFunc(oe,be,Ht),at=oe,Nt=be,Tt=Ht)},setOp:function(oe,be,Ht){(Ct!==oe||se!==be||Ae!==Ht)&&(n.stencilOp(oe,be,Ht),Ct=oe,se=be,Ae=Ht)},setLocked:function(oe){U=oe},setClear:function(oe){bt!==oe&&(n.clearStencil(oe),bt=oe)},reset:function(){U=!1,ft=null,at=null,Nt=null,Tt=null,Ct=null,se=null,Ae=null,bt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],_=null,m=!1,p=null,y=null,T=null,M=null,R=null,b=null,x=null,w=new re(0,0,0),k=0,L=!1,O=null,H=null,Q=null,N=null,K=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,pt=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=pt>=1):j.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=pt>=2);let lt=null,ot={},Gt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),W=new sn().fromArray(Gt),Et=new sn().fromArray(zt);function Lt(U,ft,at,Nt){let Tt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(U,Ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<at;se++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(ft+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Ct}let ee={};ee[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),kt(n.DEPTH_TEST),a.setFunc(Dr),Mt(!1),xt(pu),kt(n.CULL_FACE),yt(er);function kt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function At(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Fe(U,ft){return f[U]!==ft?(n.bindFramebuffer(U,ft),f[U]=ft,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ft),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function ae(U,ft){let at=g,Nt=!1;if(U){at=u.get(ft),at===void 0&&(at=[],u.set(ft,at));let Tt=U.textures;if(at.length!==Tt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,se=Tt.length;Ct<se;Ct++)at[Ct]=n.COLOR_ATTACHMENT0+Ct;at.length=Tt.length,Nt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(at)}function me(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let ue={[nr]:n.FUNC_ADD,[Ad]:n.FUNC_SUBTRACT,[wd]:n.FUNC_REVERSE_SUBTRACT};ue[Rd]=n.MIN,ue[Cd]=n.MAX;let rt={[Id]:n.ZERO,[Pd]:n.ONE,[Ld]:n.SRC_COLOR,[_u]:n.SRC_ALPHA,[Od]:n.SRC_ALPHA_SATURATE,[Fd]:n.DST_COLOR,[Nd]:n.DST_ALPHA,[Dd]:n.ONE_MINUS_SRC_COLOR,[yu]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[Ud]:n.ONE_MINUS_DST_ALPHA,[Bd]:n.CONSTANT_COLOR,[zd]:n.ONE_MINUS_CONSTANT_COLOR,[Gd]:n.CONSTANT_ALPHA,[Hd]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(U,ft,at,Nt,Tt,Ct,se,Ae,bt,oe){if(U===er){m===!0&&(At(n.BLEND),m=!1);return}if(m===!1&&(kt(n.BLEND),m=!0),U!==Td){if(U!==p||oe!==L){if((y!==nr||R!==nr)&&(n.blendEquation(n.FUNC_ADD),y=nr,R=nr),oe)switch(U){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",U);break}else switch(U){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",U);break}T=null,M=null,b=null,x=null,w.set(0,0,0),k=0,p=U,L=oe}return}Tt=Tt||ft,Ct=Ct||at,se=se||Nt,(ft!==y||Tt!==R)&&(n.blendEquationSeparate(ue[ft],ue[Tt]),y=ft,R=Tt),(at!==T||Nt!==M||Ct!==b||se!==x)&&(n.blendFuncSeparate(rt[at],rt[Nt],rt[Ct],rt[se]),T=at,M=Nt,b=Ct,x=se),(Ae.equals(w)===!1||bt!==k)&&(n.blendColor(Ae.r,Ae.g,Ae.b,bt),w.copy(Ae),k=bt),p=U,L=!1}function nt(U,ft){U.side===ai?At(n.CULL_FACE):kt(n.CULL_FACE);let at=U.side===bn;ft&&(at=!at),Mt(at),U.blending===jr&&U.transparent===!1?yt(er):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Nt=U.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Zt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?kt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function xt(U){U!==Sd?(kt(n.CULL_FACE),U!==H&&(U===pu?n.cullFace(n.BACK):U===bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),H=U}function qt(U){U!==Q&&($&&n.lineWidth(U),Q=U)}function Zt(U,ft,at){U?(kt(n.POLYGON_OFFSET_FILL),(N!==ft||K!==at)&&(N=ft,K=at,a.getReversed()&&(ft=-ft,at=-at),n.polygonOffset(ft,at))):At(n.POLYGON_OFFSET_FILL)}function ie(U){U?kt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function ce(U){U===void 0&&(U=n.TEXTURE0+it-1),lt!==U&&(n.activeTexture(U),lt=U)}function xe(U,ft,at){at===void 0&&(lt===null?at=n.TEXTURE0+it-1:at=lt);let Nt=ot[at];Nt===void 0&&(Nt={type:void 0,texture:void 0},ot[at]=Nt),(Nt.type!==U||Nt.texture!==ft)&&(lt!==at&&(n.activeTexture(at),lt=at),n.bindTexture(U,ft||ee[U]),Nt.type=U,Nt.texture=ft)}function G(){let U=ot[lt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function nn(){try{n.compressedTexImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function qe(){try{n.texSubImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function wt(){try{n.texSubImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function ht(){try{n.compressedTexSubImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function Qt(){try{n.texStorage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function C(){try{n.texStorage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function S(){try{n.texImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function gt(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function dt(U,ft){d[U]!==ft&&(n.pixelStorei(U,ft),d[U]=ft)}function Rt(U){W.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function St(U){Et.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Et.copy(U))}function V(U,ft){let at=c.get(ft);at===void 0&&(at=new WeakMap,c.set(ft,at));let Nt=at.get(U);Nt===void 0&&(Nt=n.getUniformBlockIndex(ft,U.name),n.uniformBlockBinding(ft,Nt,Nt),at.set(U,Nt))}function ut(U,ft,at){let Tt=c.get(ft).get(U);l[Tt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,at),l[Tt]=at)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},lt=null,ot={},f={},l={},u=new WeakMap,g=[],_=null,m=!1,p=null,y=null,T=null,M=null,R=null,b=null,x=null,w=new re(0,0,0),k=0,L=!1,O=null,H=null,Q=null,N=null,K=null,W.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:kt,disable:At,bindFramebuffer:Fe,drawBuffers:ae,useProgram:me,setBlending:yt,setMaterial:nt,setFlipSided:Mt,setCullFace:xt,setLineWidth:qt,setPolygonOffset:Zt,setScissorTest:ie,activeTexture:ce,bindTexture:xe,unbindTexture:G,compressedTexImage2D:nn,compressedTexImage3D:Te,texImage2D:S,texImage3D:q,pixelStorei:dt,getParameter:gt,updateUBOMapping:V,uniformBlockBinding:ut,texStorage2D:Qt,texStorage3D:C,texSubImage2D:qe,texSubImage3D:wt,compressedTexSubImage2D:X,compressedTexSubImage3D:ht,scissor:Rt,viewport:St,reset:Dt}}function Ev(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return m?new OffscreenCanvas(C,S):Ua("canvas")}function y(C,S,q){let gt=1,dt=Qt(C);if((dt.width>q||dt.height>q)&&(gt=q/Math.max(dt.width,dt.height)),gt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Rt=Math.floor(gt*dt.width),St=Math.floor(gt*dt.height);f===void 0&&(f=p(Rt,St));let V=S?p(Rt,St):f;return V.width=Rt,V.height=St,V.getContext("2d").drawImage(C,0,0,Rt,St),de("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Rt+"x"+St+")."),V}else return"data"in C&&de("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),C;return C}function T(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,S,q,gt,dt,Rt=!1){if(C!==null){if(n[C]!==void 0)return n[C];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;gt&&(St=t.get("EXT_texture_norm16"),St||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=S;if(S===n.RED&&(q===n.FLOAT&&(V=n.R32F),q===n.HALF_FLOAT&&(V=n.R16F),q===n.UNSIGNED_BYTE&&(V=n.R8),q===n.UNSIGNED_SHORT&&St&&(V=St.R16_EXT),q===n.SHORT&&St&&(V=St.R16_SNORM_EXT)),S===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.R8UI),q===n.UNSIGNED_SHORT&&(V=n.R16UI),q===n.UNSIGNED_INT&&(V=n.R32UI),q===n.BYTE&&(V=n.R8I),q===n.SHORT&&(V=n.R16I),q===n.INT&&(V=n.R32I)),S===n.RG&&(q===n.FLOAT&&(V=n.RG32F),q===n.HALF_FLOAT&&(V=n.RG16F),q===n.UNSIGNED_BYTE&&(V=n.RG8),q===n.UNSIGNED_SHORT&&St&&(V=St.RG16_EXT),q===n.SHORT&&St&&(V=St.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RG8UI),q===n.UNSIGNED_SHORT&&(V=n.RG16UI),q===n.UNSIGNED_INT&&(V=n.RG32UI),q===n.BYTE&&(V=n.RG8I),q===n.SHORT&&(V=n.RG16I),q===n.INT&&(V=n.RG32I)),S===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RGB8UI),q===n.UNSIGNED_SHORT&&(V=n.RGB16UI),q===n.UNSIGNED_INT&&(V=n.RGB32UI),q===n.BYTE&&(V=n.RGB8I),q===n.SHORT&&(V=n.RGB16I),q===n.INT&&(V=n.RGB32I)),S===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),q===n.UNSIGNED_INT&&(V=n.RGBA32UI),q===n.BYTE&&(V=n.RGBA8I),q===n.SHORT&&(V=n.RGBA16I),q===n.INT&&(V=n.RGBA32I)),S===n.RGB&&(q===n.UNSIGNED_SHORT&&St&&(V=St.RGB16_EXT),q===n.SHORT&&St&&(V=St.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),S===n.RGBA){let ut=Rt?Na:Be.getTransfer(dt);q===n.FLOAT&&(V=n.RGBA32F),q===n.HALF_FLOAT&&(V=n.RGBA16F),q===n.UNSIGNED_BYTE&&(V=ut===Ze?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&St&&(V=St.RGBA16_EXT),q===n.SHORT&&St&&(V=St.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function x(C,S){let q;return C?S===null||S===Ii||S===sr?q=n.DEPTH24_STENCIL8:S===pi?q=n.DEPTH32F_STENCIL8:S===ea&&(q=n.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ii||S===sr?q=n.DEPTH_COMPONENT24:S===pi?q=n.DEPTH_COMPONENT32F:S===ea&&(q=n.DEPTH_COMPONENT16),q}function w(C,S){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==Bn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function k(C){let S=new WeakRef(C);i.get(C).__ref=S,g.add(S),_.register(C,S,S)}function L(C){let S=i.get(C).__ref;S!==void 0&&(g.delete(S),_.unregister(S))}function O(C){Q(C.target)}function H(C){N(C.target)}function Q(C){C.removeEventListener("dispose",O),L(C),it(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",H),L(C),pt(C)}function K(){for(let C of g){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):Q(S))}g.clear(),d.clear()}function it(C){let S=i.get(C);if(S.__webglInit===void 0)return;let q=C.source,gt=u.get(q);if(gt){let dt=gt[S.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&$(C),Object.keys(gt).length===0&&u.delete(q)}i.remove(C)}function $(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let q=C.source,gt=u.get(q);delete gt[S.__cacheKey],a.memory.textures--}function pt(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&Q(q),C.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(S.__webglFramebuffer[dt]))for(let Rt=0;Rt<S.__webglFramebuffer[dt].length;Rt++)n.deleteFramebuffer(S.__webglFramebuffer[dt][Rt]);else n.deleteFramebuffer(S.__webglFramebuffer[dt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[dt])}else{if(Array.isArray(S.__webglFramebuffer))for(let dt=0;dt<S.__webglFramebuffer.length;dt++)n.deleteFramebuffer(S.__webglFramebuffer[dt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let dt=0;dt<S.__webglColorRenderbuffer.length;dt++)S.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[dt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let gt=C.textures;for(let dt=0,Rt=gt.length;dt<Rt;dt++){let St=i.get(gt[dt]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(gt[dt])}i.remove(C)}let j=0;function lt(){j=0}function ot(){return j}function Gt(C){j=C}function zt(){let C=j;return C>=s.maxTextures&&de("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function W(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Et(C,S){let q=i.get(C);if(C.isVideoTexture&&X(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let gt=C.image;if(gt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(q,C,S);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+S)}function Lt(C,S){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){nt(q,C,S);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+S)}function ee(C,S){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){nt(q,C,S);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+S)}function kt(C,S){let q=i.get(C);if(C.version>0&&q.__version!==C.version){Mt(q,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+S)}let At={[Nr]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},Fe={[In]:n.NEAREST,[Xd]:n.NEAREST_MIPMAP_NEAREST,[fo]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[dc]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},ae={[Kd]:n.NEVER,[Uu]:n.ALWAYS,[Jd]:n.LESS,[Du]:n.LEQUAL,[$d]:n.EQUAL,[Nu]:n.GEQUAL,[Qd]:n.GREATER,[jd]:n.NOTEQUAL};function me(C,S){if(S.type===pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Bn||S.magFilter===dc||S.magFilter===fo||S.magFilter===ps||S.minFilter===Bn||S.minFilter===dc||S.minFilter===fo||S.minFilter===ps)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,At[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,At[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,At[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Fe[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Fe[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===In||S.minFilter!==fo&&S.minFilter!==ps||S.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ue(C,S){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",O),k(S));let gt=S.source,dt=u.get(gt);dt===void 0&&(dt={},u.set(gt,dt));let Rt=W(S);if(Rt!==C.__cacheKey){dt[Rt]===void 0&&(dt[Rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),dt[Rt].usedTimes++;let St=dt[C.__cacheKey];St!==void 0&&(dt[C.__cacheKey].usedTimes--,St.usedTimes===0&&$(S)),C.__cacheKey=Rt,C.__webglTexture=dt[Rt].texture}return q}function rt(C,S,q){return Math.floor(Math.floor(C/q)/S)}function yt(C,S,q,gt){let Rt=C.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,q,gt,S.data);else{Rt.sort((U,ft)=>U.start-ft.start);let St=0;for(let U=1;U<Rt.length;U++){let ft=Rt[St],at=Rt[U],Nt=ft.start+ft.count,Tt=rt(at.start,S.width,4),Ct=rt(ft.start,S.width,4);at.start<=Nt+1&&Tt===Ct&&rt(at.start+at.count-1,S.width,4)===Tt?ft.count=Math.max(ft.count,at.start+at.count-ft.start):(++St,Rt[St]=at)}Rt.length=St+1;let V=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let U=0,ft=Rt.length;U<ft;U++){let at=Rt[U],Nt=Math.floor(at.start/4),Tt=Math.ceil(at.count/4),Ct=Nt%S.width,se=Math.floor(Nt/S.width),Ae=Tt,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,se),e.texSubImage2D(n.TEXTURE_2D,0,Ct,se,Ae,bt,q,gt,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,V),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function nt(C,S,q){let gt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(gt=n.TEXTURE_3D);let dt=ue(C,S),Rt=S.source;e.bindTexture(gt,C.__webglTexture,n.TEXTURE0+q);let St=i.get(Rt);if(Rt.version!==St.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let bt=Be.getPrimaries(Be.workingColorSpace),oe=S.colorSpace===gs?null:Be.getPrimaries(S.colorSpace),be=S.colorSpace===gs||bt===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ut=y(S.image,!1,s.maxTextureSize);ut=ht(S,ut);let Dt=r.convert(S.format,S.colorSpace),U=r.convert(S.type),ft=b(S.internalFormat,Dt,U,S.normalized,S.colorSpace,S.isVideoTexture);me(gt,S);let at,Nt=S.mipmaps,Tt=S.isVideoTexture!==!0,Ct=St.__version===void 0||dt===!0,se=Rt.dataReady,Ae=w(S,ut);if(S.isDepthTexture)ft=x(S.format===ms,S.type),Ct&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,ft,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Dt,U,null));else if(S.isDataTexture)if(Nt.length>0){Tt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Ae,ft,Nt[0].width,Nt[0].height);for(let bt=0,oe=Nt.length;bt<oe;bt++)at=Nt[bt],Tt?se&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,U,at.data):e.texImage2D(n.TEXTURE_2D,bt,ft,at.width,at.height,0,Dt,U,at.data);S.generateMipmaps=!1}else Tt?(Ct&&e.texStorage2D(n.TEXTURE_2D,Ae,ft,ut.width,ut.height),se&&yt(S,ut,Dt,U)):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Dt,U,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Tt&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ft,Nt[0].width,Nt[0].height,ut.depth);for(let bt=0,oe=Nt.length;bt<oe;bt++)if(at=Nt[bt],S.format!==Li)if(Dt!==null)if(Tt){if(se)if(S.layerUpdates.size>0){let be=Hu(at.width,at.height,S.format,S.type);for(let Ht of S.layerUpdates){let Ye=at.data.subarray(Ht*be/at.data.BYTES_PER_ELEMENT,(Ht+1)*be/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,Ht,at.width,at.height,1,Dt,Ye)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,at.width,at.height,ut.depth,Dt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,ft,at.width,at.height,ut.depth,0,at.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?se&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,at.width,at.height,ut.depth,Dt,U,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,ft,at.width,at.height,ut.depth,0,Dt,U,at.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Tt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Ae,ft,Nt[0].width,Nt[0].height);for(let bt=0,oe=Nt.length;bt<oe;bt++)at=Nt[bt],S.format!==Li?Dt!==null?Tt?se&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,ft,at.width,at.height,0,at.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?se&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,U,at.data):e.texImage2D(n.TEXTURE_2D,bt,ft,at.width,at.height,0,Dt,U,at.data)}else if(S.isDataArrayTexture)if(Tt){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ft,ut.width,ut.height,ut.depth),se)if(S.layerUpdates.size>0){let bt=Hu(ut.width,ut.height,S.format,S.type);for(let oe of S.layerUpdates){let be=ut.data.subarray(oe*bt/ut.data.BYTES_PER_ELEMENT,(oe+1)*bt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,ut.width,ut.height,1,Dt,U,be)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Dt,U,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,ut.width,ut.height,ut.depth,0,Dt,U,ut.data);else if(S.isData3DTexture)Tt?(Ct&&e.texStorage3D(n.TEXTURE_3D,Ae,ft,ut.width,ut.height,ut.depth),se&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Dt,U,ut.data)):e.texImage3D(n.TEXTURE_3D,0,ft,ut.width,ut.height,ut.depth,0,Dt,U,ut.data);else if(S.isFramebufferTexture){if(Ct)if(Tt)e.texStorage2D(n.TEXTURE_2D,Ae,ft,ut.width,ut.height);else{let bt=ut.width,oe=ut.height;for(let be=0;be<Ae;be++)e.texImage2D(n.TEXTURE_2D,be,ft,bt,oe,0,Dt,U,null),bt>>=1,oe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let bt=n.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),ut.parentNode!==bt){bt.appendChild(ut),d.add(S),bt.onpaint=oe=>{let be=oe.changedElements;for(let Ht of d)be.includes(Ht.image)&&(Ht.needsUpdate=!0)},bt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ut);else{let be=n.RGBA,Ht=n.RGBA,Ye=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,be,Ht,Ye,ut)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Tt&&Ct){let bt=Qt(Nt[0]);e.texStorage2D(n.TEXTURE_2D,Ae,ft,bt.width,bt.height)}for(let bt=0,oe=Nt.length;bt<oe;bt++)at=Nt[bt],Tt?se&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,Dt,U,at):e.texImage2D(n.TEXTURE_2D,bt,ft,Dt,U,at);S.generateMipmaps=!1}else if(Tt){if(Ct){let bt=Qt(ut);e.texStorage2D(n.TEXTURE_2D,Ae,ft,bt.width,bt.height)}se&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,U,ut)}else e.texImage2D(n.TEXTURE_2D,0,ft,Dt,U,ut);T(S)&&S.mipmapsAutoUpdate===!0&&M(gt),St.__version=Rt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Mt(C,S,q){if(S.image.length!==6)return;let gt=ue(C,S),dt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);let Rt=i.get(dt);if(dt.version!==Rt.__version||gt===!0){e.activeTexture(n.TEXTURE0+q);let St=Be.getPrimaries(Be.workingColorSpace),V=S.colorSpace===gs?null:Be.getPrimaries(S.colorSpace),ut=S.colorSpace===gs||St===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let Ht=0;Ht<6;Ht++)!Dt&&!U?ft[Ht]=y(S.image[Ht],!0,s.maxCubemapSize):ft[Ht]=U?S.image[Ht].image:S.image[Ht],ft[Ht]=ht(S,ft[Ht]);let at=ft[0],Nt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),Ct=b(S.internalFormat,Nt,Tt,S.normalized,S.colorSpace),se=S.isVideoTexture!==!0,Ae=Rt.__version===void 0||gt===!0,bt=dt.dataReady,oe=w(S,at);me(n.TEXTURE_CUBE_MAP,S);let be;if(S.isDepthTexture){if(Ct=x(S.format===ms,S.type),Ae)if(se)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ct,at.width,at.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,at.width,at.height,0,Nt,Tt,null)}else if(Dt){se&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Ct,at.width,at.height);for(let Ht=0;Ht<6;Ht++){be=ft[Ht].mipmaps;for(let Ye=0;Ye<be.length;Ye++){let pn=be[Ye];S.format!==Li?Nt!==null?se?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ye,0,0,pn.width,pn.height,Nt,pn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ye,Ct,pn.width,pn.height,0,pn.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ye,0,0,pn.width,pn.height,Nt,Tt,pn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ye,Ct,pn.width,pn.height,0,Nt,Tt,pn.data)}}}else{if(be=S.mipmaps,se&&Ae){be.length>0&&oe++;let Ht=Qt(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Ct,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(U){se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,ft[Ht].width,ft[Ht].height,Nt,Tt,ft[Ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,ft[Ht].width,ft[Ht].height,0,Nt,Tt,ft[Ht].data);for(let Ye=0;Ye<be.length;Ye++){let Fi=be[Ye].image[Ht].image;se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ye+1,0,0,Fi.width,Fi.height,Nt,Tt,Fi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ye+1,Ct,Fi.width,Fi.height,0,Nt,Tt,Fi.data)}}else{se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Nt,Tt,ft[Ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Ct,Nt,Tt,ft[Ht]);for(let Ye=0;Ye<be.length;Ye++){let pn=be[Ye];se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ye+1,0,0,Nt,Tt,pn.image[Ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ye+1,Ct,Nt,Tt,pn.image[Ht])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Rt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xt(C,S,q,gt,dt,Rt){let St=r.convert(q.format,q.colorSpace),V=r.convert(q.type),ut=b(q.internalFormat,St,V,q.normalized,q.colorSpace),Dt=i.get(S),U=i.get(q);if(U.__renderTarget=S,!Dt.__hasExternalTextures){let ft=Math.max(1,S.width>>Rt),at=Math.max(1,S.height>>Rt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,Rt,ut,ft,at,S.depth,0,St,V,null):e.texImage2D(dt,Rt,ut,ft,at,0,St,V,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),wt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,dt,U.__webglTexture,0,qe(S)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,dt,U.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(C,S,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let gt=S.depthTexture,dt=gt&&gt.isDepthTexture?gt.type:null,Rt=x(S.stencilBuffer,dt),St=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(S),Rt,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(S),Rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,C)}else{let gt=S.textures;for(let dt=0;dt<gt.length;dt++){let Rt=gt[dt],St=r.convert(Rt.format,Rt.colorSpace),V=r.convert(Rt.type),ut=b(Rt.internalFormat,St,V,Rt.normalized,Rt.colorSpace);wt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(S),ut,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(S),ut,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ut,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(C,S,q){let gt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(S.depthTexture);dt.__renderTarget=S;let Rt=gt?S.depthTexture.image[0]:S.depthTexture.image;(!dt.__webglTexture||Rt.width!==S.width||Rt.height!==S.height)&&(Rt.width=S.width,Rt.height=S.height,S.depthTexture.needsUpdate=!0),gt?kt(S.depthTexture,0):Et(S.depthTexture,0);let St=dt.__webglTexture,V=qe(S),ut=gt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Dt=S.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===cs)wt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,ut,St,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,ut,St,0);else if(S.depthTexture.format===ms)wt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,ut,St,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,ut,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(C){let S=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let gt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),gt){let dt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,gt.removeEventListener("dispose",dt)};gt.addEventListener("dispose",dt),S.__depthDisposeCallback=dt}S.__boundDepthTexture=gt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let gt=0;gt<6;gt++)Zt(S.__webglFramebuffer[gt],C,gt);else C.texture.mipmaps.length>0?Zt(S.__webglFramebuffer[0],C,0):Zt(S.__webglFramebuffer,C,0);else if(q){S.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[gt]),S.__webglDepthbuffer[gt]===void 0)S.__webglDepthbuffer[gt]=n.createRenderbuffer(),qt(S.__webglDepthbuffer[gt],C,!1);else{let dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=S.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Rt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),qt(S.__webglDepthbuffer,C,!1);else{let dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,S,q){let gt=i.get(C);S!==void 0&&xt(gt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ie(C)}function xe(C){let S=C.texture,q=i.get(C),gt=i.get(S);C.addEventListener("dispose",H),k(C);let dt=C.textures,Rt=C.isWebGLCubeRenderTarget===!0,St=dt.length>1;if(St||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=S.version,a.memory.textures++),Rt){q.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps.length>0){q.__webglFramebuffer[V]=[];for(let ut=0;ut<S.mipmaps.length;ut++)q.__webglFramebuffer[V][ut]=n.createFramebuffer()}else q.__webglFramebuffer[V]=n.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)q.__webglFramebuffer[V]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(St)for(let V=0,ut=dt.length;V<ut;V++){let Dt=i.get(dt[V]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&wt(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let V=0;V<dt.length;V++){let ut=dt[V];q.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[V]);let Dt=r.convert(ut.format,ut.colorSpace),U=r.convert(ut.type),ft=b(ut.internalFormat,Dt,U,ut.normalized,ut.colorSpace,C.isXRRenderTarget===!0),at=qe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ft,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,q.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),me(n.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)xt(q.__webglFramebuffer[V][ut],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ut);else xt(q.__webglFramebuffer[V],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);T(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(St){for(let V=0,ut=dt.length;V<ut;V++){let Dt=dt[V],U=i.get(Dt),ft=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,U.__webglTexture),me(ft,Dt),xt(q.__webglFramebuffer,C,Dt,n.COLOR_ATTACHMENT0+V,ft,0),T(Dt)&&M(ft)}e.unbindTexture()}else{let V=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(V=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,gt.__webglTexture),me(V,S),S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)xt(q.__webglFramebuffer[ut],C,S,n.COLOR_ATTACHMENT0,V,ut);else xt(q.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,V,0);T(S)?M(V):S.mipmaps.length>0&&n.texParameteri(V,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ie(C)}function G(C){let S=C.textures;for(let q=0,gt=S.length;q<gt;q++){let dt=S[q];if(T(dt)&&dt.mipmapsAutoUpdate===!0){let Rt=R(C),St=i.get(dt).__webglTexture;e.bindTexture(Rt,St),M(Rt),e.unbindTexture()}}}let nn=[];function Te(C){if(C.samples>0){if(wt(C)===!1){let S=C.textures,q=C.width,gt=C.height,dt=n.COLOR_BUFFER_BIT,Rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(C),V=S.length>1;if(V)for(let Dt=0;Dt<S.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Dt=0;Dt<S.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[Dt]);let U=i.get(S[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,gt,0,0,q,gt,dt,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&nn.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let Dt=0;Dt<S.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,St.__webglColorRenderbuffer[Dt]);let U=i.get(S[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function qe(C){return Math.min(s.maxSamples,C.samples)}function wt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function X(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function ht(C,S){let q=C.colorSpace,gt=C.format,dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Da&&q!==gs&&(Be.getTransfer(q)===Ze?(gt!==Li||dt!==Yn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",q)),S}function Qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=lt,this.getTextureUnits=ot,this.setTextureUnits=Gt,this.setTexture2D=Et,this.setTexture2DArray=Lt,this.setTexture3D=ee,this.setTextureCube=kt,this.rebindTextures=ce,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=wt,this.dispose=K}function Tv(n,t){function e(i,s=gs){let r,a=Be.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wu)return n.BYTE;if(i===Ru)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===Pu)return n.ALPHA;if(i===Lu)return n.RGB;if(i===Li)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===xc)return n.RED;if(i===_c)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===vc)return n.RGBA_INTEGER;if(i===po||i===mo||i===go||i===xo)if(a===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===bc||i===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Ac||i===wc||i===Rc||i===Cc||i===_o||i===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tc||i===Ac)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rc)return r.COMPRESSED_R11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_o)return r.COMPRESSED_RG11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===kc||i===Oc||i===Bc||i===zc||i===Gc||i===Hc||i===Vc||i===Wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xc||i===Yc||i===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xc)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zc||i===Kc||i===yo||i===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qi({vertexShader:Av,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,_=typeof XRWebGLBinding<"u",m=new nf,p={},y=e.getContextAttributes(),T=null,M=null,R=[],b=[],x=new vt,w=null,k=null,L=new Cn;L.viewport=new sn;let O=new Cn;O.viewport=new sn;let H=[L,O],Q=new lc,N=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Et=R[W];return Et===void 0&&(Et=new Br,R[W]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(W){let Et=R[W];return Et===void 0&&(Et=new Br,R[W]=Et),Et.getGripSpace()},this.getHand=function(W){let Et=R[W];return Et===void 0&&(Et=new Br,R[W]=Et),Et.getHandSpace()};function it(W){let Et=b.indexOf(W.inputSource);if(Et===-1)return;let Lt=R[Et];Lt!==void 0&&(Lt.update(W.inputSource,W.frame,c||a),Lt.dispatchEvent({type:W.type,data:W.inputSource}))}function $(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",pt);for(let W=0;W<R.length;W++){let Et=b[W];Et!==null&&(b[W]=null,R[W].disconnect(Et))}N=null,K=null,m.reset();for(let W in p)delete p[W];if(t.setRenderTarget(T),u=null,f=null,d=null,s=null,M=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),k!==null){let W=k.camera;W.fov=k.fov,W.zoom=k.zoom,W.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",$),s.addEventListener("inputsourceschange",pt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,ee=null,kt=null;y.depth&&(kt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=y.stencil?ms:cs,ee=y.stencil?sr:Ii);let At={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ni(f.textureWidth,f.textureHeight,{format:Li,type:Yn,depthTexture:new us(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new ni(u.framebufferWidth,u.framebufferHeight,{format:Li,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pt(W){for(let Et=0;Et<W.removed.length;Et++){let Lt=W.removed[Et],ee=b.indexOf(Lt);ee>=0&&(b[ee]=null,R[ee].disconnect(Lt))}for(let Et=0;Et<W.added.length;Et++){let Lt=W.added[Et],ee=b.indexOf(Lt);if(ee===-1){for(let At=0;At<R.length;At++)if(At>=b.length){b.push(Lt),ee=At;break}else if(b[At]===null){b[At]=Lt,ee=At;break}if(ee===-1)break}let kt=R[ee];kt&&kt.connect(Lt)}}function j(W,Et){Et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Et=W.near,Lt=W.far;m.texture!==null&&(m.depthNear>0&&(Et=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),Q.near=O.near=L.near=Et,Q.far=O.far=L.far=Lt,(N!==Q.near||K!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),N=Q.near,K=Q.far),Q.layers.mask=W.layers.mask|6,L.layers.mask=Q.layers.mask&-5,O.layers.mask=Q.layers.mask&-3;let ee=W.parent,kt=Q.cameras;j(Q,ee);for(let At=0;At<kt.length;At++)j(kt[At],ee);Q.projectionMatrix.copy(L.projectionMatrix),Q.projectionMatrixInverse.copy(L.projectionMatrixInverse),k===null&&W.isPerspectiveCamera&&(k={camera:W,fov:W.fov,zoom:W.zoom}),lt(W,Q,ee)};function lt(W,Et,Lt){Lt===null?W.matrix.copy(Et.matrixWorld):(W.matrix.copy(Lt.matrixWorld),W.matrix.invert(),W.matrix.multiply(Et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Et.projectionMatrix),W.projectionMatrixInverse.copy(Et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ol*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function(W){return p[W]};let ot=null;function Gt(W,Et){if(h=Et.getViewerPose(c||a),g=Et,h!==null){let Lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let ee=!1;Lt.length!==Q.cameras.length&&(Q.cameras.length=0,ee=!0);for(let ae=0;ae<Lt.length;ae++){let me=Lt[ae],ue=null;if(u!==null)ue=u.getViewport(me);else{let yt=d.getViewSubImage(f,me);ue=yt.viewport,ae===0&&(t.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(M))}let rt=H[ae];rt===void 0&&(rt=new Cn,rt.layers.enable(ae),rt.viewport=new sn,H[ae]=rt),rt.matrix.fromArray(me.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(me.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ue.x,ue.y,ue.width,ue.height),ae===0&&(Q.matrix.copy(rt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ee===!0&&Q.cameras.push(rt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ae=d.getDepthInformation(Lt[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(kt&&kt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let ae=0;ae<Lt.length;ae++){let me=Lt[ae].camera;if(me){let ue=p[me];ue||(ue=new Ya,p[me]=ue);let rt=d.getCameraImage(me);ue.sourceTexture=rt}}}}for(let Lt=0;Lt<R.length;Lt++){let ee=b[Lt],kt=R[Lt];ee!==null&&kt!==void 0&&kt.update(ee,Et,c||a)}ot&&ot(W,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),g=null}let zt=new kp;zt.setAnimationLoop(Gt),this.setAnimationLoop=function(W){ot=W},this.dispose=function(){}}},Rv=new Xe,qp=new ye;qp.set(-1,0,0,0,1,0,0,0,1);function Cv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),T=y.envMap,M=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iv(n,t,e,i){let s={},r={};function a(y,T){let M=T.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,T){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(y,R);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let T=n.createBuffer(),M=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],M=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let b=0,x=M.length;b<x;b++){let w=M[b];if(Array.isArray(w))for(let k=0,L=w.length;k<L;k++)h(w[k],b,k,R);else h(w,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,T,M,R){if(f(y,T,M,R)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let k=0;k<x.length;k++){let L=x[k],O=_(L,!0);d(L,y.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function d(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function f(y,T,M,R){let b=y.value,x=T+"_"+M;if(Array.isArray(b)){R[x]===void 0&&(R[x]=[]);let w=R[x],k=!1;for(let L=0;L<b.length;L++)u(b[L],w,L)===!0&&(k=!0);return k}return u(b,R,x)}function u(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let R=T[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let T=y.uniforms,M=0,R=16;for(let x=0,w=T.length;x<w;x++){let k=Array.isArray(T[x])?T[x]:[T[x]];for(let L=0,O=k.length;L<O;L++){let H=k[L],Q=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(T[x])||Array.isArray(H.value),K=M;for(let $=0,pt=Q.length;$<pt;$++){let j=Q[$],lt=_(j,N),ot=M%R,Gt=ot%lt.boundary,zt=ot+Gt;M+=Gt,zt!==0&&R-zt<lt.storage&&(M+=R-zt),$===0&&(K=M),M+=lt.storage}let it=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new it((M-K)/Float32Array.BYTES_PER_ELEMENT),H.__offset=K}}let b=M%R;return b>0&&(M+=R-b),y.__size=M,y.__cache={},this}function _(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):de("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let T=y.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Lv(){return Ki===null&&(Ki=new Ha(Pv,16,16,Us,Pi),Ki.name="DFG_LUT",Ki.minFilter=Bn,Ki.magFilter=Bn,Ki.wrapS=Vi,Ki.wrapT=Vi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var th=class{constructor(t={}){let{canvas:e=tp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Yn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=u,m=new Set([vc,yc,_c]),p=new Set([Yn,Ii,ea,sr,mc,gc]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,b=null,x=[],w=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,O=!1,H=null,Q=null,N=null,K=null;this._outputColorSpace=Dn;let it=0,$=0,pt=null,j=-1,lt=null,ot=new sn,Gt=new sn,zt=null,W=new re(0),Et=0,Lt=e.width,ee=e.height,kt=1,At=null,Fe=null,ae=new sn(0,0,Lt,ee),me=new sn(0,0,Lt,ee),ue=!1,rt=new Rs,yt=new Hl,nt=!1,Mt=!1,xt=new Xe,qt=new B,Zt=new sn,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function xe(){return pt===null?kt:1}let G=i;function nn(E,z){return e.getContext(E,z)}let Te,qe,wt,X,ht,Qt,C,S,q,gt,dt,Rt,St,V,ut,Dt,U,ft,at,Nt,Tt,Ct,se;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",be,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),G===null){let z="webgl2";if(G=nn(z,E),G===null)throw nn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(E){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",be,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),fe("WebGLRenderer: "+E.message),E}function Ae(){Te=new V_(G),Te.init(),Tt=new Tv(G,Te),qe=new L_(G,Te,t,Tt),wt=new bv(G,Te),qe.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Q=G.createFramebuffer(),N=G.createFramebuffer(),K=G.createFramebuffer(),X=new Y_(G),ht=new cv,Qt=new Ev(G,Te,wt,ht,qe,Tt,X),C=new H_(L),S=new Z0(G),Ct=new I_(G,S),q=new W_(G,S,X,Ct),gt=new Z_(G,q,S,Ct,X),ft=new q_(G,qe,Qt),ut=new D_(ht),dt=new lv(L,C,Te,qe,Ct,ut),Rt=new Cv(L,ht),St=new uv,V=new xv(Te),U=new C_(L,C,wt,gt,g,l),Dt=new Sv(L,gt,qe),se=new Iv(G,X,qe,wt),at=new P_(G,Te,X),Nt=new X_(G,Te,X),X.programs=dt.programs,L.capabilities=qe,L.extensions=Te,L.properties=ht,L.renderLists=St,L.shadowMap=Dt,L.state=wt,L.info=X}_!==Yn&&(k=new J_(_,e.width,e.height,o,s,r));let bt=new sf(L,G);this.xr=bt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=Te.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Te.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return kt},this.setPixelRatio=function(E){E!==void 0&&(kt=E,this.setSize(Lt,ee,!1))},this.getSize=function(E){return E.set(Lt,ee)},this.setSize=function(E,z,st=!0){if(bt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=E,ee=z,e.width=Math.floor(E*kt),e.height=Math.floor(z*kt),st===!0&&(e.style.width=E+"px",e.style.height=z+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Lt*kt,ee*kt).floor()},this.setDrawingBufferSize=function(E,z,st){Lt=E,ee=z,kt=st,e.width=Math.floor(E*st),e.height=Math.floor(z*st),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(_===Yn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ot)},this.getViewport=function(E){return E.copy(ae)},this.setViewport=function(E,z,st,J){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,z,st,J),wt.viewport(ot.copy(ae).multiplyScalar(xe()).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,z,st,J){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,z,st,J),wt.scissor(Gt.copy(me).multiplyScalar(xe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){wt.setScissorTest(ue=E)},this.setOpaqueSort=function(E){At=E},this.setTransparentSort=function(E){Fe=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,st=!0){let J=0;if(E){let Y=!1;if(pt!==null){let It=pt.texture.format;Y=m.has(It)}if(Y){let It=pt.texture.type,Yt=p.has(It),Ut=U.getClearColor(),Vt=U.getClearAlpha(),ne=Ut.r,_e=Ut.g,Pe=Ut.b;Yt?(y[0]=ne,y[1]=_e,y[2]=Pe,y[3]=Vt,G.clearBufferuiv(G.COLOR,0,y)):(T[0]=ne,T[1]=_e,T[2]=Pe,T[3]=Vt,G.clearBufferiv(G.COLOR,0,T))}else J|=G.COLOR_BUFFER_BIT}z&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),H=E},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",be,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),U.dispose(),St.dispose(),V.dispose(),Qt.dispose(),ht.dispose(),C.dispose(),gt.dispose(),q.dispose(),Ct.dispose(),se.dispose(),dt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Wo),bt.removeEventListener("sessionend",Xo),ji.stop()};function oe(E){E.preventDefault(),Fa("WebGLRenderer: Context Lost."),O=!0}function be(){Fa("WebGLRenderer: Context Restored."),O=!1;let E=X.autoReset,z=Dt.enabled,st=Dt.autoUpdate,J=Dt.needsUpdate,Y=Dt.type;Ae(),X.autoReset=E,Dt.enabled=z,Dt.autoUpdate=st,Dt.needsUpdate=J,Dt.type=Y}function Ht(E){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){let z=E.target;z.removeEventListener("dispose",Ye),pn(z)}function pn(E){Fi(E),ht.remove(E)}function Fi(E){let z=ht.get(E).programs;z!==void 0&&(z.forEach(function(st){dt.releaseProgram(st)}),E.isShaderMaterial&&dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,st,J,Y,It){z===null&&(z=ie);let Yt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ut=Sh(E,z,st,J,Y);wt.setMaterial(J,Yt);let Vt=st.index,ne=1;if(J.wireframe===!0){if(Vt=q.getWireframeAttribute(st),Vt===void 0)return;ne=2}let _e=st.drawRange,Pe=st.attributes.position,jt=_e.start*ne,Le=(_e.start+_e.count)*ne;It!==null&&(jt=Math.max(jt,It.start*ne),Le=Math.min(Le,(It.start+It.count)*ne)),Vt!==null?(jt=Math.max(jt,0),Le=Math.min(Le,Vt.count)):Pe!=null&&(jt=Math.max(jt,0),Le=Math.min(Le,Pe.count));let Ce=Le-jt;if(Ce<0||Ce===1/0)return;Ct.setup(Y,J,Ut,st,Vt);let Ve,ke=at;if(Vt!==null&&(Ve=S.get(Vt),ke=Nt,ke.setIndex(Ve)),Y.isMesh)J.wireframe===!0?(wt.setLineWidth(J.wireframeLinewidth*xe()),ke.setMode(G.LINES)):ke.setMode(G.TRIANGLES);else if(Y.isLine){let $e=J.linewidth;$e===void 0&&($e=1),wt.setLineWidth($e*xe()),Y.isLineSegments?ke.setMode(G.LINES):Y.isLineLoop?ke.setMode(G.LINE_LOOP):ke.setMode(G.LINE_STRIP)}else Y.isPoints?ke.setMode(G.POINTS):Y.isSprite&&ke.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))ke.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let $e=Y._multiDrawStarts,Jt=Y._multiDrawCounts,An=Y._multiDrawCount,We=Vt?S.get(Vt).bytesPerElement:1,ki=ht.get(J).currentProgram.getUniforms();for(let un=0;un<An;un++)ki.setValue(G,"_gl_DrawID",un),ke.render($e[un]/We,Jt[un])}else if(Y.isInstancedMesh)ke.renderInstances(jt,Ce,Y.count);else if(st.isInstancedBufferGeometry){let $e=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Jt=Math.min(st.instanceCount,$e);ke.renderInstances(jt,Ce,Jt)}else ke.render(jt,Ce)};function Ho(E,z,st,J){H!==null&&E.isNodeMaterial&&H.setObject(J,E),nt===!0&&ut.setState(E,st,!1),E.transparent===!0&&E.side===ai&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,Hs(E,z,J),E.side=Ns,E.needsUpdate=!0,Hs(E,z,J),E.side=ai):Hs(E,z,J)}this.compile=function(E,z,st=null){st===null&&(st=E),H!==null&&H.renderStart(E,z,st),b=V.get(st),b.init(z),w.push(b),st.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),E!==st&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),H!==null&&H.updateLights(b.state.lightsArray),Mt=this.localClippingEnabled,nt=ut.init(this.clippingPlanes,Mt),nt===!0&&ut.setGlobalState(this.clippingPlanes,z),H!==null&&Dt.render(b.state.shadowsArray,st,z);let J=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let It=Y.material;if(It)if(Array.isArray(It))for(let Yt=0;Yt<It.length;Yt++){let Ut=It[Yt];Ho(Ut,st,z,Y),J.add(Ut)}else Ho(It,st,z,Y),J.add(It)}),b=w.pop(),H!==null&&H.renderEnd(),J},this.compileAsync=function(E,z,st=null){let J=this.compile(E,z,st);return new Promise(Y=>{function It(){if(J.forEach(function(Yt){let Vt=ht.get(Yt).currentProgram;(Vt===void 0||Vt.isReady())&&J.delete(Yt)}),J.size===0){Y(E);return}setTimeout(It,10)}Te.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let pa=null;function Vo(E){pa&&pa(E)}function Wo(){ji.stop()}function Xo(){ji.start()}let ji=new kp;ji.setAnimationLoop(Vo),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(E){pa=E,bt.setAnimationLoop(E),E===null?ji.stop():ji.start()},bt.addEventListener("sessionstart",Wo),bt.addEventListener("sessionend",Xo),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(E,z);let st=bt.enabled===!0&&bt.isPresenting===!0,J=k!==null&&(pt===null||st)&&k.begin(L,pt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(z),z=bt.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,z,pt),b=V.get(E,w.length),b.init(z),b.state.textureUnits=Qt.getTextureUnits(),w.push(b),xt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?yt.setFromArrayCamera(z):rt.setFromProjectionMatrix(xt,hi,z.reversedDepth),Mt=this.localClippingEnabled,nt=ut.init(this.clippingPlanes,Mt),R=St.get(E,x.length),R.init(),x.push(R),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Yt=L.xr.getDepthSensingMesh();Yt!==null&&ma(Yt,z,-1/0,L.sortObjects)}ma(E,z,0,L.sortObjects),R.finish(),H!==null&&H.updateLights(b.state.lightsArray),L.sortObjects===!0&&R.sort(At,Fe),ce=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,ce&&U.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),nt===!0&&ut.beginShadows();let Y=b.state.shadowsArray;if(Dt.render(Y,E,z),nt===!0&&ut.endShadows(),(J&&k.hasRenderPass())===!1){let Yt=R.opaque,Ut=R.transmissive;if(b.setupLights(),z.isArrayCamera){let Vt=z.cameras;if(Ut.length>0)for(let ne=0,_e=Vt.length;ne<_e;ne++){let Pe=Vt[ne];Si(Yt,Ut,E,Pe)}ce&&U.render(E);for(let ne=0,_e=Vt.length;ne<_e;ne++){let Pe=Vt[ne];Yo(R,E,Pe,Pe.viewport)}}else Ut.length>0&&Si(Yt,Ut,E,z),ce&&U.render(E),Yo(R,E,z)}pt!==null&&$===0&&(Qt.updateMultisampleRenderTarget(pt),Qt.updateRenderTargetMipmap(pt)),J&&k.end(L),E.isScene===!0&&E.onAfterRender(L,E,z),Ct.resetDefaultState(),j=-1,lt=null,w.pop(),w.length>0?(b=w[w.length-1],Qt.setTextureUnits(b.state.textureUnits),nt===!0&&ut.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,H!==null&&H.renderEnd()};function ma(E,z,st,J){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)st=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Yt=z.isArrayCamera?yt:rt;if(!E.frustumCulled||E.intersectsFrustum(Yt)){J&&Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);let Ut=gt.update(E),Vt=E.material;Vt.visible&&R.push(E,Ut,Vt,st,Zt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Yt=z.isArrayCamera?yt:rt;if(!E.frustumCulled||E.intersectsFrustum(Yt)){let Ut=gt.update(E),Vt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Zt.copy(E.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Zt.copy(Ut.boundingSphere.center)),Zt.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(Vt)){let ne=Ut.groups;for(let _e=0,Pe=ne.length;_e<Pe;_e++){let jt=ne[_e],Le=Vt[jt.materialIndex];Le&&Le.visible&&R.push(E,Ut,Le,st,Zt.z,jt,z)}}else Vt.visible&&R.push(E,Ut,Vt,st,Zt.z,null,z)}}}let It=E.children;for(let Yt=0,Ut=It.length;Yt<Ut;Yt++)ma(It[Yt],z,st,J)}function Yo(E,z,st,J){let{opaque:Y,transmissive:It,transparent:Yt}=E;b.setupLightsView(st),nt===!0&&ut.setGlobalState(L.clippingPlanes,st),J&&wt.viewport(ot.copy(J)),Y.length>0&&ur(Y,z,st),It.length>0&&ur(It,z,st),Yt.length>0&&ur(Yt,z,st),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Si(E,z,st,J){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let jt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new ni(1,1,{generateMipmaps:!0,type:jt?Pi:Yn,minFilter:ps,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let It=b.state.transmissionRenderTarget[J.id],Yt=J.viewport||ot;It.setSize(Yt.z*L.transmissionResolutionScale,Yt.w*L.transmissionResolutionScale);let Ut=L.getRenderTarget(),Vt=L.getActiveCubeFace(),ne=L.getActiveMipmapLevel();L.setRenderTarget(It),L.getClearColor(W),Et=L.getClearAlpha(),Et<1&&L.setClearColor(16777215,.5),L.clear(),ce&&U.render(st);let _e=L.toneMapping;L.toneMapping=Zi;let Pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),nt===!0&&ut.setGlobalState(L.clippingPlanes,J),ur(E,st,J),Qt.updateMultisampleRenderTarget(It),Qt.updateRenderTargetMipmap(It),Te.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Le=0,Ce=z.length;Le<Ce;Le++){let Ve=z[Le],{object:ke,geometry:$e,material:Jt,group:An}=Ve;if(Jt.side===ai&&ke.layers.test(J.layers)){let We=Jt.side;Jt.side=bn,Jt.needsUpdate=!0,qo(ke,st,J,$e,Jt,An),Jt.side=We,Jt.needsUpdate=!0,jt=!0}}jt===!0&&(Qt.updateMultisampleRenderTarget(It),Qt.updateRenderTargetMipmap(It))}L.setRenderTarget(Ut,Vt,ne),L.setClearColor(W,Et),Pe!==void 0&&(J.viewport=Pe),L.toneMapping=_e}function ur(E,z,st){let J=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,It=E.length;Y<It;Y++){let Yt=E[Y],{object:Ut,geometry:Vt,group:ne}=Yt,_e=Yt.material;_e.allowOverride===!0&&J!==null&&(_e=J),Ut.layers.test(st.layers)&&qo(Ut,z,st,Vt,_e,ne)}}function qo(E,z,st,J,Y,It){H!==null&&Y.isNodeMaterial&&H.setObject(E,Y),E.onBeforeRender(L,z,st,J,Y,It),E.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(L,z,st,J,E,It),Y.transparent===!0&&Y.side===ai&&Y.forceSinglePass===!1?(Y.side=bn,Y.needsUpdate=!0,L.renderBufferDirect(st,z,J,Y,E,It),Y.side=Ns,Y.needsUpdate=!0,L.renderBufferDirect(st,z,J,Y,E,It),Y.side=ai):L.renderBufferDirect(st,z,J,Y,E,It),E.onAfterRender(L,z,st,J,Y,It)}function Zo(E){let z=0;for(let st of E)st.texture!==null&&z++;return z}function Hs(E,z,st){z.isScene!==!0&&(z=ie);let J=ht.get(E),Y=b.state.lights,It=b.state.shadowsArray,Yt=Y.state.version,Ut=dt.getParameters(E,Y.state,It,z,st,b.state.lightProbeGridArray),Vt=dt.getProgramCacheKey(Ut),ne=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let _e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=C.get(E.envMap||J.environment,_e),J.envMapRotation=J.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,ne===void 0&&(E.addEventListener("dispose",Ye),ne=new Map,J.programs=ne,J.programVariants=new Map);let Pe=ne.get(Vt);if(Pe!==void 0){if(J.currentProgram===Pe&&J.lightsStateVersion===Yt)return Jo(E,Ut),Pe}else Ut.uniforms=dt.getUniforms(E),H!==null&&E.isNodeMaterial&&H.build(E,st,Ut),E.onBeforeCompile(Ut,L),Pe=dt.acquireProgram(Ut,Vt),ne.set(Vt,Pe),J.uniforms=Ut.uniforms;let jt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(jt.clippingPlanes=ut.uniform),Jo(E,Ut),J.needsLights=bh(E),J.lightsStateVersion=Yt,J.needsLights&&(jt.ambientLightColor.value=Y.state.ambient,jt.lightProbe.value=Y.state.probe,jt.sunLights.value=Y.state.sun,jt.sunLightShadows.value=Y.state.sunShadow,jt.directionalLights.value=Y.state.directional,jt.directionalLightShadows.value=Y.state.directionalShadow,jt.spotLights.value=Y.state.spot,jt.spotLightShadows.value=Y.state.spotShadow,jt.rectAreaLights.value=Y.state.rectArea,jt.ltc_1.value=Y.state.rectAreaLTC1,jt.ltc_2.value=Y.state.rectAreaLTC2,jt.pointLights.value=Y.state.point,jt.pointLightShadows.value=Y.state.pointShadow,jt.hemisphereLights.value=Y.state.hemi,jt.sunShadowMatrix.value=Y.state.sunShadowMatrix,jt.sunShadowCascade.value=Y.state.sunShadowCascade,jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,jt.spotLightMatrix.value=Y.state.spotLightMatrix,jt.spotLightMap.value=Y.state.spotLightMap,jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.numLightProbeGrids=Zo(b.state.lightProbeGridArray),J.currentProgram=Pe,J.uniformsList=null,Pe}function Ko(E,z,st,J,Y){let It=ht.get(E),Yt=It.currentProgram.id+","+J+","+Y,Ut=It.programVariants.get(Yt);return Ut===void 0?(Ut=Hs(E,z,st),It.programVariants.set(Yt,Ut)):(It.currentProgram=Ut,It.uniformsList=null,It.outputColorSpace=J,It.toneMapping=Y),Ut}function ga(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=na.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Jo(E,z){let st=ht.get(E);st.outputColorSpace=z.outputColorSpace,st.batching=z.batching,st.batchingColor=z.batchingColor,st.instancing=z.instancing,st.instancingColor=z.instancingColor,st.instancingMorph=z.instancingMorph,st.skinning=z.skinning,st.morphTargets=z.morphTargets,st.morphNormals=z.morphNormals,st.morphColors=z.morphColors,st.morphTargetsCount=z.morphTargetsCount,st.numClippingPlanes=z.numClippingPlanes,st.numIntersection=z.numClipIntersection,st.vertexAlphas=z.vertexAlphas,st.vertexTangents=z.vertexTangents,st.toneMapping=z.toneMapping}function Sh(E,z,st,J,Y){z.isScene!==!0&&(z=ie),Qt.resetTextureUnits();let It=z.fog,Yt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,Ut=pt===null?L.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Be.workingColorSpace,Vt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ne=C.get(J.envMap||Yt,Vt),_e=J.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Pe=!!st.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),jt=!!st.morphAttributes.position,Le=!!st.morphAttributes.normal,Ce=!!st.morphAttributes.color,Ve=Zi;J.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ve=L.toneMapping);let ke=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,$e=ke!==void 0?ke.length:0,Jt=ht.get(J),An=b.state.lights;if(nt===!0&&(Mt===!0||E!==lt)){let Qe=E===lt&&J.id===j;ut.setState(J,E,Qe)}let We=!1,ki=!1;J.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==An.state.version||Y.isBatchedMesh&&Jt.batching===!1||!Y.isBatchedMesh&&Jt.batching===!0||Y.isBatchedMesh&&Jt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Jt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Jt.instancing===!1||!Y.isInstancedMesh&&Jt.instancing===!0||Y.isSkinnedMesh&&Jt.skinning===!1||!Y.isSkinnedMesh&&Jt.skinning===!0||Y.isInstancedMesh&&Jt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Jt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Jt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Jt.instancingMorph===!1&&Y.morphTexture!==null||Jt.envMap!==ne||J.fog===!0&&Jt.fog!==It||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==ut.numPlanes||Jt.numIntersection!==ut.numIntersection)||Jt.vertexAlphas!==_e||Jt.vertexTangents!==Pe||Jt.morphTargets!==jt||Jt.morphNormals!==Le||Jt.morphColors!==Ce||Jt.morphTargetsCount!==$e||Jt.numLightProbeGrids!==Zo(b.state.lightProbeGridArray)?We=!0:(Jt.outputColorSpace!==Ut||Jt.toneMapping!==Ve)&&(ki=!0):(We=!0,Jt.__version=J.version);let un=Jt.currentProgram;(We===!0||ki===!0)&&(un=ki===!0?Ko(J,z,Y,Ut,Ve):Hs(J,z,Y),H&&J.isNodeMaterial&&H.onUpdateProgram(J,un,Jt));let dr=!1,Oi=!1,Bi=!1,Ge=un.getUniforms(),fn=Jt.uniforms;if(wt.useProgram(un.program)&&(dr=!0,Oi=!0,Bi=!0),J.id!==j&&(j=J.id,Oi=!0),dr||lt!==E){wt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ge.setValue(G,"projectionMatrix",E.projectionMatrix),Ge.setValue(G,"viewMatrix",E.matrixWorldInverse);let mn=Ge.map.cameraPosition;mn!==void 0&&mn.setValue(G,qt.setFromMatrixPosition(E.matrixWorld)),qe.logarithmicDepthBuffer&&Ge.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ge.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),lt!==E&&(lt=E,Oi=!0,Bi=!0)}if(Jt.needsLights&&(An.state.sunShadowMap.length>0&&Ge.setValue(G,"sunShadowMap",An.state.sunShadowMap,Qt),An.state.directionalShadowMap.length>0&&Ge.setValue(G,"directionalShadowMap",An.state.directionalShadowMap,Qt),An.state.spotShadowMap.length>0&&Ge.setValue(G,"spotShadowMap",An.state.spotShadowMap,Qt),An.state.pointShadowMap.length>0&&Ge.setValue(G,"pointShadowMap",An.state.pointShadowMap,Qt)),Y.isSkinnedMesh){Ge.setOptional(G,Y,"bindMatrix"),Ge.setOptional(G,Y,"bindMatrixInverse");let Qe=Y.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ge.setValue(G,"boneTexture",Qe.boneTexture,Qt))}Y.isBatchedMesh&&(Ge.setOptional(G,Y,"batchingTexture"),Ge.setValue(G,"batchingTexture",Y._matricesTexture,Qt),Ge.setOptional(G,Y,"batchingIdTexture"),Ge.setValue(G,"batchingIdTexture",Y._indirectTexture,Qt),Ge.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ge.setValue(G,"batchingColorTexture",Y._colorsTexture,Qt));let Qn=st.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&ft.update(Y,st,un),(Oi||Jt.receiveShadow!==Y.receiveShadow)&&(Jt.receiveShadow=Y.receiveShadow,Ge.setValue(G,"receiveShadow",Y.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(fn.envMapIntensity.value=z.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Lv()),Oi){if(Ge.setValue(G,"toneMappingExposure",L.toneMappingExposure),Jt.needsLights&&Vs(fn,Bi),It&&J.fog===!0&&Rt.refreshFogUniforms(fn,It),Rt.refreshMaterialUniforms(fn,J,kt,ee,b.state.transmissionRenderTarget[E.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Qe=M,mn=0;for(let bi of b.state.lightProbeGridArray)bi.texture!==null&&(Qe.textures[mn]=bi.texture,Qe.min[mn]=bi.boundingBox.min,Qe.max[mn]=bi.boundingBox.max,Qe.resolution[mn]=bi.resolution,mn++);for(let bi in Qe)Qe[bi].length=mn;fn.probesSH.value=Qe.textures,fn.probesMin.value=Qe.min,fn.probesMax.value=Qe.max,fn.probesResolution.value=Qe.resolution}na.upload(G,ga(Jt),fn,Qt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(na.upload(G,ga(Jt),fn,Qt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ge.setValue(G,"center",Y.center),Ge.setValue(G,"modelViewMatrix",Y.modelViewMatrix),Ge.setValue(G,"normalMatrix",Y.normalMatrix),Ge.setValue(G,"modelMatrix",Y.matrixWorld),J.uniformsGroups!==void 0){let Qe=J.uniformsGroups;for(let mn=0,bi=Qe.length;mn<bi;mn++){let $o=Qe[mn];se.update($o,un),se.bind($o,un)}}return un}function Vs(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function bh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(E,z,st){let J=ht.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ht.get(E.texture).__webglTexture=z,ht.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:st,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let st=ht.get(E);st.__webglFramebuffer=z,st.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,st=0){pt=E,it=z,$=st;let J=null,Y=!1,It=!1;if(E){let Ut=ht.get(E);if(Ut.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(G.FRAMEBUFFER,Ut.__webglFramebuffer),ot.copy(E.viewport),Gt.copy(E.scissor),zt=E.scissorTest,wt.viewport(ot),wt.scissor(Gt),wt.setScissorTest(zt),j=-1;return}else if(Ut.__webglFramebuffer===void 0)Qt.setupRenderTarget(E);else if(Ut.__hasExternalTextures)Qt.rebindTextures(E,ht.get(E.texture).__webglTexture,ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let _e=E.depthTexture;if(Ut.__boundDepthTexture!==_e){if(_e!==null&&ht.has(_e)&&(E.width!==_e.image.width||E.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(E)}}let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(It=!0);let ne=ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ne[z])?J=ne[z][st]:J=ne[z],Y=!0):E.samples>0&&Qt.useMultisampledRTT(E)===!1?J=ht.get(E).__webglMultisampledFramebuffer:Array.isArray(ne)?J=ne[st]:J=ne,ot.copy(E.viewport),Gt.copy(E.scissor),zt=E.scissorTest}else ot.copy(ae).multiplyScalar(kt).floor(),Gt.copy(me).multiplyScalar(kt).floor(),zt=ue;if(st!==0&&(J=Q),wt.bindFramebuffer(G.FRAMEBUFFER,J)&&wt.drawBuffers(E,J),wt.viewport(ot),wt.scissor(Gt),wt.setScissorTest(zt),Y){let Ut=ht.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ut.__webglTexture,st)}else if(It){let Ut=z;for(let Vt=0;Vt<E.textures.length;Vt++){let ne=ht.get(E.textures[Vt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Vt,ne.__webglTexture,st,Ut)}}else if(E!==null&&st!==0){let Ut=ht.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ut.__webglTexture,st)}j=-1};function fr(E){let z=ht.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=qe.textureFormatReadable(E.format),z.__typeReadable=qe.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,st,J,Y,It,Yt,Ut=0){if(!(E&&E.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Yt!==void 0&&(Vt=Vt[Yt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt){wt.bindFramebuffer(G.FRAMEBUFFER,Vt);try{let ne=E.textures[Ut],_e=ne.format,Pe=ne.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ut);let jt=fr(ne);if(jt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-J&&st>=0&&st<=E.height-Y&&G.readPixels(z,st,J,Y,Tt.convert(_e),Tt.convert(Pe),It)}finally{let ne=pt!==null?ht.get(pt).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(E,z,st,J,Y,It,Yt,Ut=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Yt!==void 0&&(Vt=Vt[Yt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt)if(z>=0&&z<=E.width-J&&st>=0&&st<=E.height-Y){wt.bindFramebuffer(G.FRAMEBUFFER,Vt);let ne=E.textures[Ut],_e=ne.format,Pe=ne.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ut);let jt=fr(ne);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Le),G.bufferData(G.PIXEL_PACK_BUFFER,It.byteLength,G.STREAM_READ),G.readPixels(z,st,J,Y,Tt.convert(_e),Tt.convert(Pe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ce=pt!==null?ht.get(pt).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,Ce);let Ve=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await np(G,Ve,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Le),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,It),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Le),G.deleteSync(Ve),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,st=0){let J=Math.pow(2,-st),Y=Math.floor(E.image.width*J),It=Math.floor(E.image.height*J),Yt=z!==null?z.x:0,Ut=z!==null?z.y:0;Qt.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,st,0,0,Yt,Ut,Y,It),wt.unbindTexture()},this.copyTextureToTexture=function(E,z,st=null,J=null,Y=0,It=0){let Yt,Ut,Vt,ne,_e,Pe,jt,Le,Ce,Ve=E.isCompressedTexture?E.mipmaps[It]:E.image;if(st!==null)Yt=st.max.x-st.min.x,Ut=st.max.y-st.min.y,Vt=st.isBox3?st.max.z-st.min.z:1,ne=st.min.x,_e=st.min.y,Pe=st.isBox3?st.min.z:0;else{let Ge=Math.pow(2,-Y);Yt=Math.floor(Ve.width*Ge),Ut=Math.floor(Ve.height*Ge),E.isDataArrayTexture?Vt=Ve.depth:E.isData3DTexture?Vt=Math.floor(Ve.depth*Ge):Vt=1,ne=0,_e=0,Pe=0}J!==null?(jt=J.x,Le=J.y,Ce=J.z):(jt=0,Le=0,Ce=0);let ke=Tt.convert(z.format),$e=Tt.convert(z.type),Jt;z.isData3DTexture?(Qt.setTexture3D(z,0),Jt=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Qt.setTexture2DArray(z,0),Jt=G.TEXTURE_2D_ARRAY):(Qt.setTexture2D(z,0),Jt=G.TEXTURE_2D),wt.activeTexture(G.TEXTURE0),wt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),wt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),wt.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let An=wt.getParameter(G.UNPACK_ROW_LENGTH),We=wt.getParameter(G.UNPACK_IMAGE_HEIGHT),ki=wt.getParameter(G.UNPACK_SKIP_PIXELS),un=wt.getParameter(G.UNPACK_SKIP_ROWS),dr=wt.getParameter(G.UNPACK_SKIP_IMAGES);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Ve.width),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ve.height),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,ne),wt.pixelStorei(G.UNPACK_SKIP_ROWS,_e),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,Pe);let Oi=E.isDataArrayTexture||E.isData3DTexture,Bi=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Ge=ht.get(E),fn=ht.get(z),Qn=ht.get(Ge.__renderTarget),Qe=ht.get(fn.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Qn.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let mn=0;mn<Vt;mn++)Oi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ht.get(E).__webglTexture,Y,Pe+mn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ht.get(z).__webglTexture,It,Ce+mn)),G.blitFramebuffer(ne,_e,ne+Yt,_e+Ut,jt,Le,jt+Yt,Le+Ut,G.DEPTH_BUFFER_BIT,G.NEAREST);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||ht.has(E)){let Ge=ht.get(E),fn=ht.get(z);wt.bindFramebuffer(G.READ_FRAMEBUFFER,N),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,K);for(let Qn=0;Qn<Vt;Qn++)Oi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ge.__webglTexture,Y,Pe+Qn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ge.__webglTexture,Y),Bi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fn.__webglTexture,It,Ce+Qn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fn.__webglTexture,It),Y!==0?G.blitFramebuffer(ne,_e,ne+Yt,_e+Ut,jt,Le,jt+Yt,Le+Ut,G.COLOR_BUFFER_BIT,G.NEAREST):Bi?G.copyTexSubImage3D(Jt,It,jt,Le,Ce+Qn,ne,_e,Yt,Ut):G.copyTexSubImage2D(Jt,It,jt,Le,ne,_e,Yt,Ut);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Bi?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Jt,It,jt,Le,Ce,Yt,Ut,Vt,ke,$e,Ve.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Jt,It,jt,Le,Ce,Yt,Ut,Vt,ke,Ve.data):G.texSubImage3D(Jt,It,jt,Le,Ce,Yt,Ut,Vt,ke,$e,Ve):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,It,jt,Le,Yt,Ut,ke,$e,Ve.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,It,jt,Le,Ve.width,Ve.height,ke,Ve.data):G.texSubImage2D(G.TEXTURE_2D,It,jt,Le,Yt,Ut,ke,$e,Ve);wt.pixelStorei(G.UNPACK_ROW_LENGTH,An),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,We),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,ki),wt.pixelStorei(G.UNPACK_SKIP_ROWS,un),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,dr),It===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Jt),wt.unbindTexture()},this.initRenderTarget=function(E){ht.get(E).__webglFramebuffer===void 0&&Qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qt.setTextureCube(E,0):E.isData3DTexture?Qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qt.setTexture2DArray(E,0):Qt.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){it=0,$=0,pt=null,wt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var ih=class extends ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new vn;t.deleteAttribute("uv");let e=new ds({side:bn}),i=new ds,s=new lo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Se(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ci(t,i,6),o=new hn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Se(t,ra(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(t,ra(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Se(t,ra(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Se(t,ra(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Se(t,ra(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new Se(t,ra(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ra(n){return new si({color:0,emissive:16777215,emissiveIntensity:n})}function To(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new je;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Kp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][f]);let g=Kp(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Kp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new _n(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);o.setComponent(f+d,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ao=new B;function mi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ao.copy(t),Ao[i]=0,Ao.normalize();let c=.5*a/(a+o),h=1-Ao.angleTo(n)/l;return Math.sign(Ao[e])===1?h*c:o/(a+o)+c+c*(1-h)}var sh=class n extends vn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,_=new B,m=.5/a;for(let p=0,y=0;p<d.length;p+=3,y+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[y+0]=mi(_,c,"z","y",r,i),u[y+1]=1-mi(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[y+0]=1-mi(_,c,"z","y",r,i),u[y+1]=1-mi(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[y+0]=1-mi(_,c,"x","z",r,t),u[y+1]=mi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[y+0]=1-mi(_,c,"x","z",r,t),u[y+1]=1-mi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[y+0]=1-mi(_,c,"x","y",r,t),u[y+1]=1-mi(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[y+0]=mi(_,c,"x","y",r,t),u[y+1]=1-mi(_,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Hn=(n,t,e)=>new B(n,t,e),Ne=(n,t={})=>new ds(Object.assign({color:n,roughness:.62,metalness:0},t)),pe=(n,t,e,i=0,s=0,r=0)=>new vn(n,t,e).translate(i,s,r),He=(n,t,e,i=.04)=>new sh(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),te=(n,t,e,i=16)=>new Mn(n,t,e,i);function et(n,t,e,i=0,s=0,r=0,a=0,o=0,l=0){let c=new Se(t,e);return c.position.set(i,s,r),c.rotation.set(a,o,l),n.add(c),c}function oi(n){let t=new fs;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function qn(n,t,e=.05){return new js(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function xs(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new Js(s);return r.colorSpace=Dn,r.anisotropy=4,i&&(r.wrapS=r.wrapT=Nr),r}function Dv(n,t){let e=n.attributes.position,i=n.attributes.normal,s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let a=Math.abs(i.getX(r)),o=Math.abs(i.getY(r)),l=Math.abs(i.getZ(r)),c=e.getX(r),h=e.getY(r),d=e.getZ(r),f,u;l>=a&&l>=o?(f=c,u=h):o>=a?(f=c,u=d):(f=d,u=h),s[r*2]=f*t,s[r*2+1]=u*t}return n.setAttribute("uv",new _n(s,2)),n}function tn(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&r.deleteAttribute(a)}),r.clearGroups(),r.applyMatrix4(t.clone().multiply(s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(r),s.geometry.dispose()});let i=new $t;return e.forEach((s,r)=>{let a=To(s);r.userData.kutuUv&&Dv(a,r.userData.kutuUv);let o=new Se(a,r);o.castShadow=!r.transparent,o.receiveShadow=!r.transparent,i.add(o)}),i}function gi(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var Ft={celik:Ne(7370879,{roughness:.42,metalness:.45}),koyu:Ne(3883335,{roughness:.6,metalness:.25}),siyah:Ne(1908771,{roughness:.8}),lastik:Ne(2369322,{roughness:.92}),krom:Ne(11450044,{roughness:.35,metalness:.6}),pirinc:Ne(13279562,{roughness:.42,metalness:.5}),isin:Ne(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Ne(15327156,{roughness:.35}),stop:Ne(10238768,{roughness:.4}),kirmizi:Ne(11883066),bez:Ne(8024137,{roughness:.95}),beyaz:Ne(14015198,{roughness:.5}),pervane:new fi({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})},rf={};function Nv(n,t){if(rf[t])return rf[t];let e=n.BOYA[t].r,i=n.rng(41+t.length*7),s=xs(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,h=i()*256,d=16+i()*32,f=9+i()*15,u=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(g=>[-256,0,256].forEach(_=>{o.beginPath(),o.ellipse(c+g,h+_,d,f,u,0,7),o.fill(),o.beginPath(),o.ellipse(c+g+d*.6,h+_+f*.7,d*.6,f*.9,u+1,0,7),o.fill()}))}o.globalAlpha=1},!0),r=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Ne(16777215,Object.assign({map:s},r));return a.userData.kutuUv=.42,rf[t]={ana:a,koyu:Ne(new re(e[2]).lerp(new re(e[1]),.35),r),acik:Ne(e[0],r)}}function Uv(n,t,e){let i=[],s=n.length,r=0,a=[0];for(let u=0;u<s;u++){let g=n[u],_=n[(u+1)%s];r+=Math.hypot(_[0]-g[0],_[1]-g[1]),a.push(r)}let o=Math.round(r/.62),l=n.map((u,g)=>{let _=n[(g+s-1)%s],m=n[(g+1)%s],p=m[0]-_[0],y=m[1]-_[1],T=Math.hypot(p,y);return[y/T,-p/T]}),c=[],h=[],d=(u,g,_,m,p,y,T,M)=>{[u,g,_,u,_,m].forEach(R=>c.push(...R)),h.push(p,T,y,T,y,M,p,T,y,M,p,M)};for(let u=0;u<s;u++){let g=(u+1)%s,_=n[u],m=n[g],p=[_[0]-l[u][0]*e,_[1]-l[u][1]*e],y=[m[0]-l[g][0]*e,m[1]-l[g][1]*e],T=a[u]/r*o,M=a[u+1]/r*o,R=t/2;d([_[0],_[1],R],[m[0],m[1],R],[m[0],m[1],-R],[_[0],_[1],-R],T,M,0,1),d([p[0],p[1],-R],[y[0],y[1],-R],[y[0],y[1],R],[p[0],p[1],R],T,M,0,1),d([p[0],p[1],R],[y[0],y[1],R],[m[0],m[1],R],[_[0],_[1],R],T,M,0,.12),d([_[0],_[1],-R],[m[0],m[1],-R],[y[0],y[1],-R],[p[0],p[1],-R],T,M,0,.12)}let f=new je;return f.setAttribute("position",new Me(c,3)),f.setAttribute("uv",new Me(h,2)),f.computeVertexNormals(),f}function rh(n,t,e,i,s,r){let a=[];for(let o=0;o<=r;o++){let l=i+(s-i)*o/r;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function Jp(n,t,e,i){let s=n.length,r=[],a=(h,d,f)=>r.push(...h,...d,...f),o=n.map(h=>[h[0],e,h[1]]),l=t.map(h=>[h[0],i,h[1]]);for(let h=0;h<s;h++){let d=(h+1)%s;a(o[h],l[d],o[d]),a(o[h],l[h],l[d]),h>0&&h<s-1&&(a(l[0],l[h+1],l[h]),a(o[0],o[h],o[h+1]))}let c=new je;return c.setAttribute("position",new Me(r,3)),c.setAttribute("uv",new Me(new Float32Array(r.length/3*2),2)),c.computeVertexNormals(),c}var $p={};function af(n,t){let e=n.GOVDE[t.gv],i=t.gv,s=t.nm||0,r=t.sl||{},a=Nv(n,t.boya),o=1/50,l=e.L*o,c=e.hh*o,h=e.tw*o,d=e.th*o,f=1.05+i*.075,u=new $t,g=new $t;g.rotation.y=Math.PI/2,g.scale.setScalar(e.s),u.add(g);let _=new $t,m=.78,p=m+c,y=l/2,T=-l/2,M=.5+i*.02,R=f-M/2+.06;et(_,qn(oi([[T+.1,.34],[y-.45,.34],[y+.05,m-.08],[y-.95,p],[T+.12,p],[T-.05,m]]),2*(f-M)+.1,.03),a.ana),et(_,qn(oi([[T,m-.02],[y-.05,m-.02],[y-.95,p],[T+.14,p]]),2*f-.12,.06),a.ana),[-1,1].forEach(X=>{et(_,He(l+.16,.06,M+.12,.02),a.koyu,0,m,X*R),et(_,He(.34,.05,M+.12,.02),a.koyu,y+.18,m-.09,X*R,0,0,-.55),et(_,He(.3,.05,M+.12,.02),a.koyu,T-.17,m-.08,X*R,0,0,.55),et(_,te(.1,.1,.08,14),Ft.siyah,y-.28,m+.16,X*(f-.26),0,0,-Math.PI/2),et(_,te(.075,.075,.1,14),Ft.far,y-.26,m+.16,X*(f-.26),0,0,-Math.PI/2),et(_,He(.06,.12,.2,.02),Ft.stop,T-.03,m+.14,X*(f-.22)),et(_,new Yi(.09,.028,8,14),Ft.celik,y+.02,.46,X*(f-M-.16),0,0,0),et(_,new Yi(.09,.028,8,14),Ft.celik,T+.02,.5,X*(f-M-.16))});for(let X=0;X<5;X++)et(_,He(.05,.05,f*1.15,.015),Ft.koyu,T+.03,m+.08+X*c*.17,0);for(let X=0;X<6;X++)et(_,He(.07,.04,f*1.1,.015),Ft.koyu,T+.3+X*.12,p+.015,0);if((i>=3?[-.2,.2]:[-.32]).forEach(X=>{et(_,te(.085,.085,.36,14),Ft.koyu,T-.14,m-.1,X*f,0,0,Math.PI/2),et(_,te(.062,.062,.37,12),Ft.siyah,T-.145,m-.1,X*f,0,0,Math.PI/2)}),i>=2&&[-1,1].forEach(X=>{et(_,He(.42,.24,.26,.04),a.koyu,T+.34,m+.16,X*(f-.14))}),i>=3&&[-1,1].forEach(X=>{et(_,te(.17,.17,.62,16),a.acik,T-.2,m+c*.62,X*f*.52,Math.PI/2,0,0),[-.2,.2].forEach(ht=>et(_,te(.178,.178,.04,16),Ft.koyu,T-.2,m+c*.62,X*f*.52+ht,Math.PI/2,0,0))}),i>=5&&[-1,1].forEach(X=>{et(_,te(.09,.09,.75,14),Ft.koyu,T+.2,p+.28,X*f*.72),et(_,te(.11,.11,.1,14),Ft.celik,T+.2,p+.62,X*f*.72),et(_,te(.07,.07,.11,12),Ft.siyah,T+.2,p+.625,X*f*.72)}),et(_,te(.025,.025,.9,8),Ft.bez,-.1,p+.03,f*.8,0,0,Math.PI/2),et(_,He(.24,.03,.17,.01),Ft.celik,.44,p+.03,f*.8),et(_,te(.03,.03,1.3,8),Ft.koyu,-.1,p+.03,-f*.8,0,0,Math.PI/2),et(_,te(.2,.23,.08,16),a.koyu,y-1.06,p+.03,-f*.35),et(_,He(.1,.09,.26,.02),Ft.siyah,y-.92,p+.05,-f*.35),i>=2){let X=i+1,ht=(l-.36)/X,Qt=i>=4?.44:.32;[-1,1].forEach(C=>{for(let S=0;S<X;S++){let q=T+.18+(S+.5)*ht;et(_,He(ht-.05,Qt,.07,.025),a.ana,q,m-Qt/2+.02,C*(f+.12)),[-1,1].forEach(gt=>et(_,te(.026,.026,.03,8),Ft.celik,q+gt*(ht/2-.09),m-.06,C*(f+.16),Math.PI/2,0,0))}})}if(i>=4){[-1,1].forEach(X=>{for(let ht=0;ht<i+1;ht++)et(_,He(.3,.2,.12,.03),a.koyu,T+.75+ht*((l-1.9)/i),m+.2,X*(f+0))});for(let X=-2;X<=2;X++)et(_,He(.26,.1,f*.3,.03),a.koyu,y-.5,m+c*.56,X*f*.33,0,0,-Math.atan2(c,.95))}if(i>=6){et(_,qn(oi([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*f+.4,.02),Ft.celik,y,0,0);for(let X=-3;X<=3;X++)et(_,qn(oi([[0,0],[.34,0],[0,.2]]),.1,.02),Ft.krom,y+.42,.06,X*f*.31);[-1,1].forEach(X=>et(_,He(.5,.1,.1,.02),Ft.koyu,y-.02,.5,X*f*.5))}let x=.27,w=.09,k=y-.12,L=T+.12,O=m-.13,H=[...rh(k-x-.02,O-x*.86,x,Math.PI/2,-.7,6),...rh(k-.62,.12,.12,-.7,-Math.PI/2,2),...rh(L+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...rh(L+x+.02,O-x*.86,x,-Math.PI+.7,-Math.PI*1.5,6)],Q=xs(128,64,X=>{X.fillStyle="#363b3f",X.fillRect(0,0,128,64);for(let ht=0;ht<4;ht++)X.fillStyle="#454b50",X.fillRect(ht*32+4,0,22,64),X.fillStyle="#4b5156",X.fillRect(ht*32+9,0,6,64),X.fillStyle="#31363a",X.fillRect(ht*32+4,18,22,4),X.fillRect(ht*32+4,42,22,4)},!0),N=Ne(16777215,{map:Q,roughness:.75,metalness:.2}),K=Uv(H.reverse(),M,w),it=To([K.clone().translate(0,0,R),K.translate(0,0,-R)]),$=new Se(it,N);$.castShadow=$.receiveShadow=!0,g.add($);let pt=new $t,j=Math.min(.3,(l-1.2)/e.n*.52);et(pt,te(j,j,M*.86,20),Ft.lastik,0,0,0,Math.PI/2),et(pt,te(j*.78,j*.78,M*.9,20),a.koyu,0,0,0,Math.PI/2),et(pt,te(j*.24,j*.3,M*1.02,12),Ft.celik,0,0,0,Math.PI/2);for(let X=0;X<6;X++)et(pt,te(j*.11,j*.11,M*.94,8),Ft.siyah,Math.cos(X*1.047)*j*.53,Math.sin(X*1.047)*j*.53,0,Math.PI/2);let lt=[];for(let X=0;X<e.n;X++)[-1,1].forEach(ht=>lt.push([L+.62+(k-L-1.24)*X/(e.n-1),.12+j*.86,ht*R,1]));[L+x+.02,k-x-.02].forEach(X=>[-1,1].forEach(ht=>lt.push([X,O-x*.86,ht*R,.62])));let ot=tn(pt).children.slice().map(X=>{let ht=new Ci(X.geometry,X.material,lt.length);return ht.castShadow=!1,ht.receiveShadow=!0,g.add(ht),ht});g.add(tn(_));let Gt=new $t;Gt.position.set(-6*o,p,0),g.add(Gt);let zt=new $t,W=f*(i<=2?.66:.72),Et=h*.02;et(zt,te(h*.36,h*.38,.1,28),Ft.koyu,0,.03,0);let Lt=i<=2?[[-h*.44,-W*.62],[-h*.2,-W*.98],[h*.2,-W*.94],[h*.47,-W*.42],[h*.47,W*.42],[h*.2,W*.94],[-h*.2,W*.98],[-h*.44,W*.62]]:i<=4?[[-h*.6,-W*.74],[-h*.3,-W*1.04],[h*.2,-W*1.02],[h*.54,-W*.44],[h*.54,W*.44],[h*.2,W*1.02],[-h*.3,W*1.04],[-h*.6,W*.74]]:[[-h*.68,-W*.86],[-h*.34,-W*1.08],[h*.16,-W*1.12],[h*.62,-W*.36],[h*.62,W*.36],[h*.16,W*1.12],[-h*.34,W*1.08],[-h*.68,W*.86]],ee=Lt.map(([X,ht])=>[X*.8-Et-h*.05,ht*.78]),kt=Lt.map(([X,ht])=>[X*1.02,ht*1.02]);if(et(zt,Jp(Lt.map(([X,ht])=>[X*.86,ht*.86]),kt,.05,d*.36),a.ana),et(zt,Jp(kt,ee,d*.36,d),a.ana),et(zt,te(.25,.28,.13,18),a.koyu,-h*.12,d+.05,-W*.34),et(zt,te(.2,.2,.05,18),a.acik,-h*.12,d+.13,-W*.34),et(zt,He(.18,.13,.2,.03),Ft.siyah,h*.12,d+.05,W*.3),i>=2){let X=-h*(i<=2?.52:i<=4?.7:.8);[.12,.3].forEach(ht=>et(zt,He(.04,.04,W*1.5,.01),Ft.koyu,X-.12,ht+.08,0)),[-1,-.33,.33,1].forEach(ht=>et(zt,He(.04,.28,.04,.01),Ft.koyu,X-.12,.29,ht*W*.74)),et(zt,te(.12,.12,W*1.25,12),Ft.bez,X+.04,.3,0,Math.PI/2),[-.4,.4].forEach(ht=>et(zt,te(.127,.127,.05,12),Ft.koyu,X+.04,.3,ht*W,Math.PI/2))}i>=3&&[-1,1].forEach(X=>{for(let ht=0;ht<3;ht++)et(zt,te(.055,.055,.24,10),Ft.koyu,h*.12+ht*.13,d*.55,X*(W*1),X*.9,0,-.5)}),i>=5&&[-1,1].forEach(X=>{for(let ht=0;ht<3;ht++)et(zt,He(.3,.22,.12,.03),a.koyu,-h*.26+ht*.34,d*.5,X*W*1.04,X*-.25,0,0)}),(i>=3||r.mk)&&(et(zt,te(.012,.022,1+i*.06,6),Ft.siyah,-h*.46,d+.42,W*.5,0,0,.09),et(zt,te(.05,.06,.1,10),Ft.koyu,-h*.42,d*.95,W*.5));let At=$p[i]||($p[i]=xs(128,96,X=>{X.fillStyle="rgba(244,240,228,.92)",X.font='900 84px "Arial Black",Arial,sans-serif',X.textAlign="center",X.textBaseline="middle",X.fillText("0"+i,64,52)})),Fe=new ds({map:At,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),ae=d*.66,me=Math.atan2(W*.22,d*.64);[-1,1].forEach(X=>{let ht=X*(W*1*(1.02-(ae-d*.36)/(d*.64)*.24)+.03);et(zt,new Gn(d*.6,d*.45),Fe,-h*.12,ae,ht,X>0?-me:me,X>0?0:Math.PI,0)}),_.clear(),et(_,He(.06,.36,.56,.02),a.koyu,T-.06,m+c*.5,0),et(_,new Gn(.46,.34),Fe,T-.096,m+c*.5,0,0,-Math.PI/2,0),g.add(_);let ue=new $t;if(r.mk){et(zt,te(.05,.07,.24,10),Ft.koyu,h*.02,d+.1,W*.02),ue.position.set(h*.02,d+.26,W*.02);let X=new $t;et(X,He(.46,.2,.2,.03),Ft.koyu),et(X,He(.2,.2,.16,.02),Ft.pirinc,-.05,-.02,.18),[-.05,.05].forEach(ht=>et(X,te(.026,.026,.6,10),Ft.celik,.5,.02,ht,0,0,Math.PI/2)),et(X,He(.09,.12,.2,.02),Ft.siyah,.8,.02,0),et(X,He(.05,.34,.5,.02),a.koyu,.2,.05,0),ue.add(tn(X)),Gt.add(ue)}if(r.rk){let X=new $t;et(X,He(.95,.5,.96,.05),a.ana),et(X,He(.06,.52,.98,.02),Ft.siyah,.46,0,0),et(X,He(.06,.52,.98,.02),a.koyu,-.46,0,0),[-.12,.12].forEach(ht=>[-.24,.24].forEach(Qt=>{et(X,te(.1,.1,.1,14),Ft.beyaz,.5,ht,Qt,0,0,Math.PI/2),et(X,new Sn(.1,.24,14),Ft.kirmizi,.66,ht,Qt,0,0,-Math.PI/2),et(X,te(.105,.105,.04,14),Ft.siyah,-.48,ht,Qt,0,0,Math.PI/2)})),X.position.set(-h*.42,d+.42,0),X.rotation.z=.3,zt.add(X),et(zt,He(.24,.26,.3,.03),Ft.koyu,-h*.4,d+.08,0)}if(Gt.add(tn(zt)),r.hv){let X=new $t;et(X,He(.5,.12,.5,.03),Ft.koyu),et(X,te(.15,.17,.95,18),Ft.celik,.16,.46,0,0,0,-.35),et(X,te(.185,.185,.12,18),Ft.koyu,.3,.86,0,0,0,-.35),et(X,te(.115,.115,.13,16),Ft.siyah,.305,.875,0,0,0,-.35),et(X,te(.03,.03,.7,8),Ft.koyu,.36,.34,.12,.2,0,.3),et(X,te(.03,.03,.7,8),Ft.koyu,.36,.34,-.12,-.2,0,.3);let ht=tn(X);ht.position.set(T+.42,p+.06,-f*.62),g.add(ht)}let rt=new $t;rt.position.set(h*.26+h*.14,d*.5,0),Gt.add(rt);let yt=new $t,nt=h*.24+(58+s*4.6)*o,Mt=(9+s*.85)*o,xt=s>=8,qt=xt?Mt*.4:Mt*.5;et(yt,He(.34,d*.5,xt?Mt*2.6:Mt*2.1,.06),a.koyu,.06,0,0),(xt?[-Mt*.62,Mt*.62]:[0]).forEach(X=>{if(et(yt,te(qt*.86,qt*1.1,nt,18),Ft.celik,nt/2,0,X,0,0,-Math.PI/2),et(yt,te(qt*.6,qt*.6,.02,14),Ft.siyah,nt+.004,0,X,0,0,-Math.PI/2),s>=2&&et(yt,te(qt*1.36,qt*1.36,.46,18),a.ana,nt*.36+.24,0,X,0,0,-Math.PI/2),s>=4&&(et(yt,te(qt*1.55,qt*1.55,.34,18),Ft.koyu,nt-.16,0,X,0,0,-Math.PI/2),[-.24,-.1].forEach(ht=>et(yt,He(.06,qt*1.2,qt*3.2,.01),Ft.siyah,nt+ht,0,X)),et(yt,te(qt*.8,qt*.8,.03,14),Ft.siyah,nt+.01,0,X,0,0,-Math.PI/2)),r.ry)for(let ht=0;ht<4;ht++)et(yt,te(qt*1.42,qt*1.42,.08,18),Ft.isin,nt*.36+.6+ht*.17,0,X,0,0,-Math.PI/2)});let Zt=tn(yt);rt.add(Zt);let ie=null,ce=[];if(r.dr){ie=new $t;let X=new $t;et(X,He(.62,.22,.4,.09),Ft.koyu),et(X,He(.3,.1,.26,.04),Ft.celik,-.04,.13,0),et(X,new di(.08,14,10),Ft.isin,.31,0,0),et(X,te(.03,.03,.42,8),Ft.siyah,.24,-.15,0,0,0,-Math.PI/2),[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([Qt,C])=>{et(X,He(.06,.05,.62,.02),Ft.siyah,Qt*.3,.04,C*.32,0,Qt*C*.7,0),et(X,te(.045,.06,.13,10),Ft.celik,Qt*.48,.09,C*.55);let S=et(ie,new Is(.3,20),Ft.pervane,Qt*.48,.17,C*.55,-Math.PI/2);ce.push(S)}),ie.add(tn(X)),ie.scale.setScalar(.8+i*.06);let ht=new $t;ht.rotation.y=Math.PI/2,ht.add(ie),u.add(ht)}let xe=new Xe,G=new ui,nn=Hn(0,0,1),Te=Hn(0,0,0),qe=Hn(1,1,1),wt={kok:u,kule:Gt,namlu:rt,dron:ie,olcu:{L:l*e.s,yuk:(p+d)*e.s,en:(f+.15)*e.s,tepe:(p+d+(r.rk?.75:r.mk?.4:.2))*e.s},uz:nt,guncelle(X,ht,Qt){Q.offset.x=X/e.s/.62%1,G.setFromAxisAngle(nn,-X/e.s/j),lt.forEach(([C,S,q,gt],dt)=>{xe.compose(Te.set(C,S,q),G,qe.set(gt,gt,1)),ot.forEach(Rt=>Rt.setMatrixAt(dt,xe))}),ot.forEach(C=>{C.instanceMatrix.needsUpdate=!0}),Zt.position.x=-ht,ue.rotation.z=rt.rotation.z*.9,ie&&(ie.position.set(-l*.12*e.s,(p+d*.9)*e.s+.25+Math.sin(Qt*1.6)*.1,-f*e.s-.75),ie.rotation.x=Math.sin(Qt*1.1)*.05)},ucu(X){return u.updateMatrixWorld(!0),rt.localToWorld(X.set(nt+.08,0,0))},mili(X){return u.updateMatrixWorld(!0),rt.getWorldPosition(X)},mkUcu(X){return ue.localToWorld(X.set(.8,0,0))},rkUcu(X){return Gt.localToWorld(X.set(-h*.3,d+.7,0))},hvUcu(X){return g.localToWorld(X.set(T+.7,p+1,-f*.62))},drUcu(X){return ie.localToWorld(X.set(.4,-.1,0))},at(){gi(u),N.dispose(),Q.dispose(),Fe.dispose()}};return wt.guncelle(0,0,0),wt}var Di=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Pn(n){return To(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new re(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=i.r,r[a*3+1]=i.g,r[a*3+2]=i.b;return t.setAttribute("color",new _n(r,3)),t}))}var Fv=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function Qp(n,t){let e=new th({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=tr,e.toneMapping=uo,e.toneMappingExposure=.86;let i=new ws,s=new Cn(44,1,.5,420),r=new Cn(44,1,.5,420),a=new ia(e),o=a.fromScene(new ih,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new Kr(16777215,8947848,1.2),c=new Jr(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new zr(16777215,40,190);let h=new si({vertexColors:!0,flatShading:!0}),d=new si({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],u=0,g=0,_=0,m=1,p=1;function y(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[u])),e.setSize(m,p,!1),c.castShadow=u<4}function T(v){if(g++,_+=v,g<80)return;let A=_/g;g=0,_=0,A>.026&&u<f.length-1&&(u++,y())}function M(v,A){m=v,p=A,[s,r].forEach(I=>{I.aspect=v/A,I.fov=v>=A?50:57,I.updateProjectionMatrix()}),y()}function R(v,A){let I=t.rng(A);return xs(256,256,D=>{for(let F=0;F<4;F++){D.fillStyle=v[Math.floor(I()*3)],D.fillRect(0,F*64,256,64),D.strokeStyle="rgba(80,48,18,.3)",D.lineWidth=2;for(let Z=0;Z<5;Z++){let tt=F*64+6+I()*52,_t=I()*8-4;D.beginPath(),D.moveTo(0,tt),D.bezierCurveTo(80,tt+_t,170,tt-_t,256,tt),D.stroke()}D.fillStyle="rgba(66,38,14,.75)",D.fillRect(0,F*64,256,3),D.beginPath(),D.arc(12,F*64+32,3.4,0,7),D.arc(244,F*64+32,3.4,0,7),D.fill()}},!0)}let b={a:Ne(16777215,{map:R(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Ne(16777215,{map:R(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Ne(16777215,{map:R(["#80552C","#744A25","#8C6034"],13),roughness:.9})};b.a.userData.kutuUv=b.b.userData.kutuUv=b.k.userData.kutuUv=.42;let x=Ne(5857642,{roughness:.5,metalness:.4}),w=Ne(2365197,{roughness:1}),k=Ne(14997176,{roughness:.95,side:ai}),L=Ne(13482894,{roughness:1}),O=Ne(8226445,{roughness:.4,metalness:.5}),H=[];function Q(v){let A=0;for(let I of H){let D=(v-I.z)/I.w;if(D>-.5&&D<.5){let F=Math.cos(D*Math.PI);A+=I.h*F*F}}return A}let N=v=>1-Di(26,62,v),K=null,it=null,$=null,pt=null,j=0,lt=new Se(new di(330,24,16),new fi({side:bn,fog:!1,depthWrite:!1}));lt.renderOrder=-2,i.add(lt);function ot(v,A,I,D){let F=new Ci(v,A,Math.max(1,I.length)),Z=new hn;return F.count=I.length,I.forEach((tt,_t)=>{Z.position.set(tt[0],tt[1],tt[2]),Z.rotation.set(0,tt[4]||0,0),Z.scale.setScalar(tt[3]),tt[5]&&(Z.scale.y*=tt[5]),Z.updateMatrix(),F.setMatrixAt(_t,Z.matrix)}),F.castShadow=!!D,F.receiveShadow=!!D,F.frustumCulled=!1,K.add(F),F}function Gt(v,A,I,D,F){H=D||[],K&&(gi(K),gi(it)),$=Fv[v];let Z=$,tt=t.rng(A*313+7);K=new $t,it=new $t,i.add(K,it),j=I,i.fog.color.set(Z.sis),i.fog.near=45,i.fog.far=Z.bitki==="us"||Z.bitki==="volkan"?210:230,l.color.set(Z.goge[0]),l.groundColor.set(Z.goge[1]),l.intensity=Z.goge[2],c.color.set(Z.gunes[0]),c.intensity=Z.gunes[1],lt.material.map&&lt.material.map.dispose();let _t="#"+new re(Z.sis).getHexString();lt.material.map=xs(512,512,(Pt,Kt,ge)=>{let Re=Pt.createLinearGradient(0,0,0,ge);if(Re.addColorStop(0,Z.gok[0]),Re.addColorStop(.3,Z.gok[0]),Re.addColorStop(.42,Z.gok[1]),Re.addColorStop(.495,Z.gok[2]),Re.addColorStop(.51,_t),Re.addColorStop(1,_t),Pt.fillStyle=Re,Pt.fillRect(0,0,Kt,ge),Z.bitki==="us"){Pt.fillStyle="rgba(215,226,242,.75)";for(let wn=0;wn<190;wn++)Pt.beginPath(),Pt.arc(tt()*Kt,ge*(.1+tt()*.36),.35+tt()*.5,0,7),Pt.fill()}}),lt.material.needsUpdate=!0;let Ot=34,Bt=-(I+190),le=new Gn(200,Ot-Bt,66,Math.round((Ot-Bt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Ot+Bt)/2),he=le.attributes.position,Oe=new Float32Array(he.count*3),ve=Z.yer.map(Pt=>new re(Pt)),we=new re(Z.yol),Ke=new re;for(let Pt=0;Pt<he.count;Pt++){let Kt=he.getX(Pt),ge=he.getZ(Pt),Re=Math.abs(Kt),wn=Math.sin(Kt*.19+ge*.11)+Math.sin(Kt*.07-ge*.17+2)*1.2,Je=Di(13,40,Re)*(2.4+wn*1.7)+Math.max(0,Re-38)*.16+(Re>4?Math.sin(Kt*.9+ge*.7)*.05:0)+Q(ge)*N(Re);he.setY(Pt,Je),Ke.copy(ve[0]).lerp(ve[1],Di(-1,1.6,wn)).lerp(ve[2],Di(.55,1,Math.sin(Kt*.37-ge*.29))*.6),Ke.lerp(we,(1-Di(2.6,5.2,Re))*.85),Oe.set([Ke.r,Ke.g,Ke.b],Pt*3)}le.setAttribute("color",new _n(Oe,3)),le.computeVertexNormals();let Ue=new Se(le,new si({vertexColors:!0}));Ue.receiveShadow=!0,K.add(Ue);let gn=Pt=>{let Kt=new Gn(.62,Ot-Bt,1,Math.round((Ot-Bt)/1.6)).rotateX(-Math.PI/2).translate(Pt,.02,(Ot+Bt)/2),ge=Kt.attributes.position;for(let Re=0;Re<ge.count;Re++)ge.setY(Re,ge.getY(Re)+Q(ge.getZ(Re)));return Kt.computeVertexNormals(),Kt},jn=[];[-1.05,1.05].forEach(Pt=>jn.push([gn(Pt),we.clone().multiplyScalar(.84)]));let Nn=new Se(Pn(jn),h);Nn.receiveShadow=!0,K.add(Nn);let ts=(Pt,Kt)=>{let ge=Math.abs(Pt),Re=Math.sin(Pt*.19+Kt*.11)+Math.sin(Pt*.07-Kt*.17+2)*1.2;return Di(13,40,ge)*(2.4+Re*1.7)+Math.max(0,ge-38)*.16+Q(Kt)*N(ge)},zi=[],Ms=[],Uf=[],wh=()=>tt()<.5?-1:1;for(let Pt=Ot-14;Pt>Bt+20;Pt-=2.1){let Kt=wh()*(17+tt()*tt()*62);zi.push([Kt,ts(Kt,Pt)-.1,Pt,.9+tt()*.9,tt()*6])}for(let Pt=Ot-10;Pt>Bt+20;Pt-=5.5){let Kt=wh()*(16.5+tt()*40);Ms.push([Kt,ts(Kt,Pt)-.2,Pt+tt()*3,.8+tt()*1.1,tt()*6])}for(let Pt=Ot;Pt>Bt+30;Pt-=1.5){let Kt=wh()*(4.6+tt()*13);Uf.push([Kt,ts(Kt,Pt),Pt,.12+tt()*.22,tt()*6,.7])}let xa=(Pt,Kt)=>Pn([[new $s(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Pt],[new $s(.8,0).translate(1.2,.35,.4),Kt]]),Ff=(Pt,Kt,ge)=>Pn([[te(.18,.26,1.2,7).translate(0,.6,0),ge?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Re=>[[new Sn(1.7-Re*.36,1.9,8).translate(0,1.9+Re*1,0),Re%2?Pt:Kt],...ge?[[new Sn(1.2-Re*.26,1.34,8).translate(0,2.2+Re*1,0),"#BFCDD4"]]:[]])]),Pm=(Pt,Kt)=>Pn([0,1,2,3].map(ge=>[te(2.3-ge*.35,2.7-ge*.35,1.8,7).rotateY(ge).translate(Math.sin(ge)*.25,.9+ge*1.75,0),ge%2?Pt:Kt]).concat([[te(2,1.5,.9,7).translate(.2,7.6,0),Pt]])),Gi=Z.bitki;if(Gi==="cam"&&(ot(Ff("#3d5234","#33472d"),h,zi),ot(xa("#7c8078","#6d716a"),h,Ms)),Gi==="kar"&&(ot(Ff("#94a9a8","#8b9f9f",!0),h,zi),ot(xa("#b9c6cf","#abb9c4"),h,Ms)),Gi==="kanyon"&&(ot(Pm("#a35c3e","#b56d48"),h,Ms.map(Pt=>[Pt[0]*1.35,Pt[1]-.4,Pt[2],Pt[3],Pt[4]])),ot(xa("#a8623f","#8f5236"),h,zi.filter((Pt,Kt)=>Kt%2)),ot(Pn([[new Cs(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Pt=>[[new Cs(.17,.5,3,7).rotateZ(Math.PI/2).translate(Pt*.5,1.2+Pt*.25,0),"#577246"],[new Cs(.17,.7,3,7).translate(Pt*.82,1.65+Pt*.25,0),"#5e7a4c"]])]),h,zi.filter((Pt,Kt)=>Kt%2===0))),Gi==="volkan"&&(ot(Pn([[new Sn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new Sn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),h,zi.filter((Pt,Kt)=>Kt%2)),ot(xa("#4a3a3b","#3d2f31"),h,Ms),ot(Pn([[new Mn(1.5,1.7,.1,9),"#a8482b"],[new Mn(.95,1,.13,8),"#c9683a"]]),new fi({vertexColors:!0}),Ms.map((Pt,Kt)=>[Math.sign(Pt[0])*(15+Kt*7%9),ts(15+Kt*7%9,Pt[2])+.22,Pt[2]-4,1,0]).filter((Pt,Kt)=>Kt%2))),Gi==="us"){let Pt=Pn([[pe(6,3.4,5,0,1.7,0),"#3c4b57"],[new Mn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[pe(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),Kt=Pn([...[-1,1].flatMap(Je=>[-1,1].map(Xs=>[te(.1,.12,6,6).translate(Je*.9,3,Xs*.9),"#46535e"])),[pe(2.6,.2,2.6,0,6,0),"#46535e"],[pe(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[pe(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),ge=Pn([[pe(.12,1.7,.12,-1.6,.85,0),"#53616b"],[pe(3.2,.09,.06,0,1.45,0),"#5b6973"],[pe(3.2,.09,.06,0,.8,0),"#5b6973"]]),Re=Ms.filter((Je,Xs)=>Xs%3===0).map(Je=>[Math.sign(Je[0])*(24+Math.abs(Je[0])*.5),.4+ts(24+Math.abs(Je[0])*.5,Je[2])*.6,Je[2],1,0]);ot(Pt,h,Re),ot(new Gn(1.5,.7).translate(1.9,2.6,2.56),new fi({color:12560744}),Re),ot(Kt,h,Ms.filter((Je,Xs)=>Xs%3===1));let wn=[];for(let Je=Ot;Je>Bt+20;Je-=3.2)wn.push([-15.5,.2,Je,1,Math.PI/2],[15.5,.2,Je,1,Math.PI/2]);ot(ge,h,wn),ot(xa("#4a5a5e","#3e4c52"),h,zi.filter((Je,Xs)=>Xs%3===0))}ot(new $s(1,0),new si({color:new re(Z.yer[1]).lerp(new re(9079430),.35),flatShading:!0}),Uf),Cm(A,I,ts,F);let _a=[],Lm=new re(Z.sis);for(let Pt=0;Pt<46;Pt++){let Kt=-2.9+5.8*(Pt+tt()*.7)/46,ge=215+tt()*60,Re=20+tt()*34*(.45+Math.min(1,Math.abs(Kt)*1.5)),wn=new re(Z.dag[Pt%2]).lerp(Lm,(ge-215)/110+.12),Je=Gi==="kanyon"?new Mn(15+tt()*9,24+tt()*10,Re*.8,7):new Sn(26+tt()*24,Re,7,3);Je.rotateY(tt()*6).translate(Math.sin(Kt)*ge,Re*.36-3,-Math.cos(Kt)*ge),_a.push([Je,wn]),Gi==="kar"&&_a.push([new Sn(9+tt()*5,Re*.3,7).translate(Math.sin(Kt)*(ge-1),Re*.76-2,-Math.cos(Kt)*(ge-1)),"#d9e3e9"])}Gi==="volkan"&&(_a.push([new Mn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new Mn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Pt,Kt])=>{for(let ge=0;ge<7*Kt;ge++){let Re=13+ge*6.63,wn=70-ge*9.4,Je=Pt+Math.sin(ge*1.7)*.07;_a.push([pe(2.6+ge*.35,12.4,2.6).rotateX(-.62).rotateY(-Je).translate(52+Math.sin(-Je)*Re*.97,wn,-205+Math.cos(Je)*Re*.97),ge%2?"#b9552f":"#c26238"])}}));let Dm=new Se(Pn(_a),new si({vertexColors:!0,flatShading:!0,fog:!1}));if(it.add(Dm),Gi==="us"){let Pt=new Se(new Is(15,40),new fi({fog:!1,map:xs(256,256,Kt=>{Kt.fillStyle="#cdd7e2",Kt.fillRect(0,0,256,256),Kt.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(ge=>{Kt.beginPath(),Kt.arc(...ge,0,7),Kt.fill()})})}));Pt.position.set(74,96,-260),Pt.lookAt(0,0,0),it.add(Pt)}let kf=[];for(let Pt=0;Pt<13;Pt++){let Kt=-2.4+4.8*tt(),ge=235,Re=62+tt()*60,wn=3.4+tt()*3.4;for(let Je=0;Je<5;Je++)kf.push([new no(1,2).scale(wn*(1.7+tt()),wn*(.55+tt()*.3),wn).translate(Math.sin(Kt)*ge+(Je-2)*wn*1.5,Re+tt()*wn*.6,-Math.cos(Kt)*ge),"#ffffff"])}let Nm=new Se(Pn(kf),new si({color:new re(Z.gok[1]).lerp(new re(16777215),Gi==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new re(Z.gok[1]).multiplyScalar(.25)}));it.add(Nm),[K,it].forEach(Pt=>Pt.traverse(Kt=>{Kt!==Pt&&(Kt.updateMatrix(),Kt.matrixAutoUpdate=!1)})),W.count=0,Et.length=0,ue.forEach(Pt=>{Pt.visible=!1}),G()}let zt=170,W=new Ci(new vn(1,1,1),Ne(16777215,{roughness:.85}),zt),Et=[],Lt=new hn,ee=new re;for(let v=0;v<zt;v++)W.setColorAt(v,ee.set(16777215));W.count=0,W.frustumCulled=!1,W.castShadow=!0,i.add(W);let kt=["#B9854C","#A97540","#C29158","#8a5a2c"],At=Math.random;function Fe(v,A,I,D,F,Z,tt=1){for(let _t=0;_t<Z;_t++){let Ot=At()*6.28,Bt=At()*D*.8;Et.push({x:v+Math.cos(Ot)*Bt,y:A+Math.sin(Ot)*Bt,z:I+At()*.2,vx:(Math.cos(Ot)*2.6+(At()-.5)*2)*tt,vy:(2+Math.sin(Ot)*2.4+At()*3)*tt,vz:(-1.2-At()*3.4)*tt,a:At()*6,b:At()*6,va:(At()-.5)*9,vb:(At()-.5)*7,w:D*(.22+At()*.34),h:D*(.12+At()*.16),d:.1+At()*.08,om:1.5+At()*.6,c:F&&_t%3===0?F:kt[_t%4]})}Et.length>zt&&Et.splice(0,Et.length-zt)}function ae(v){for(let A=Et.length-1;A>=0;A--){let I=Et[A];I.vy-=12*v,I.x+=I.vx*v,I.y+=I.vy*v,I.z+=I.vz*v,I.a+=I.va*v,I.b+=I.vb*v;let D=Q(I.z)+.08;I.y<D&&(I.y=D,I.vy<-1?I.vy*=-.28:I.vy=0,I.vx*=.7,I.vz*=.7,I.va*=.6,I.vb*=.6),(I.om-=v)<=0&&Et.splice(A,1)}W.count=Et.length,Et.forEach((A,I)=>{let D=Math.min(1,A.om*2.4);Lt.position.set(A.x,A.y,A.z),Lt.rotation.set(A.a,A.b,A.a*.6),Lt.scale.set(A.w*D,A.h*D,A.d*D),Lt.updateMatrix(),W.setMatrixAt(I,Lt.matrix),W.setColorAt(I,ee.set(A.c))}),W.instanceMatrix.needsUpdate=!0,W.instanceColor.needsUpdate=!0}let me=xs(64,64,v=>{let A=v.createRadialGradient(32,32,2,32,32,31);A.addColorStop(0,"rgba(255,255,255,.85)"),A.addColorStop(.5,"rgba(255,255,255,.4)"),A.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=A,v.fillRect(0,0,64,64)}),ue=[];for(let v=0;v<44;v++){let A=new Ga(new Hr({map:me,transparent:!0,opacity:0,depthWrite:!1}));A.visible=!1,i.add(A),ue.push(A)}function rt(v,A,I,D,F,Z,tt=0,_t=0,Ot=0,Bt=.42){for(let le=0;le<D;le++){let he=ue.find(Oe=>!Oe.visible);if(!he)return;he.visible=!0,he.material.color.set(Z||$.yol).multiplyScalar(.8),he.material.opacity=0,he.position.set(v+(At()-.5)*F,A+(At()-.5)*F*.6,I+(At()-.5)*F),he.userData={vx:tt*(.4+At()*.6)+(At()-.5)*.7,vy:_t*(.4+At()*.6)+.25+At()*.4,vz:Ot*(.4+At()*.6)+(At()-.5)*.7,r:F*(.8+At()*.5),t:0,om:.9+At()*.5,g:Bt},he.scale.setScalar(.01)}}function yt(v){ue.forEach(A=>{if(!A.visible)return;let I=A.userData;if(I.t+=v,I.t>=I.om){A.visible=!1;return}let D=I.t/I.om;I.vx*=Math.exp(-v*2),I.vz*=Math.exp(-v*2),A.position.x+=I.vx*v,A.position.y+=I.vy*v,A.position.z+=I.vz*v,A.scale.setScalar(I.r*(.8+D*1.5)),A.material.opacity=Math.min(1,D*7)*(1-D)*I.g})}let nt={};function Mt(v,A,I,D,F){let Z=[v,A,I,D,F].join("|");if(nt[Z])return nt[Z];let tt=v==="kapak"?t.kapak(64):t.tahta(v,64,A,I,D,F),_t=new Js(tt);_t.colorSpace=Dn,_t.anisotropy=4;let Ot=Ne(16777215,{map:_t,alphaTest:.5,roughness:.8});return Ot.userData.oran=tt.olcu/64,nt[Z]=Ot}let xt=(()=>{let v=new fs;return v.moveTo(-1,.9),v.lineTo(0,1),v.lineTo(1,.9),v.lineTo(.94,-.15),v.quadraticCurveTo(.7,-.75,0,-1),v.quadraticCurveTo(-.7,-.75,-.94,-.15),v.closePath(),v})(),qt={yuvarlak:new Mn(1,1,.2,32).rotateX(Math.PI/2),kare:new vn(2,2,.2),kalkan:new js(xt,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};qt.kapak=qt.yuvarlak;let Zt=new Gn(1,1),ie=new vn(1,1,1),ce=[],xe=[];function G(){ce.forEach(v=>i.remove(v)),ce=[],xe.forEach(v=>gi(v.g)),xe=[],St&&(gi(St.g),St=null),Bi(),Object.values(Tt).forEach(v=>v.forEach(A=>{A.visible=!1}))}function nn(v){if(v.tip==="fici"){mn(v);return}let A=new $t,I=new $t;A.add(I),A.userData={tb:I,k:""},v.nes=A;let D=v.kilit?"kapak":v.sekil,F=new Se(qt[D],v.zirh||v.kilit?x:b.k);F.scale.set(v.r*(v.zirh?1.05:.99),v.r*(v.zirh?1.05:.99),1),F.castShadow=!0,F.receiveShadow=!0;let Z=new Se(Zt,Mt(D,v.renk,0,v.no,v.zirh));if(Z.position.z=.108,Z.receiveShadow=!0,I.add(F,Z),A.userData.yz=Z,A.userData.bd=F,v.tip==="balon"){let tt=Qn(v.renk).clone();tt.position.y=v.r,A.add(tt)}if(v.tip==="araba"){let tt=new Se(ie,b.a);tt.castShadow=!0,A.add(tt),A.userData.kz=tt;let _t=new $t;et(_t,pe(1.9,.3,1.1),b.b,0,.62,0),[-.6,.6].forEach(Bt=>[-.5,.5].forEach(le=>et(_t,te(.3,.3,.16,14),Ft.siyah,Bt,.3,le,Math.PI/2)));let Ot=tn(_t);Ot.traverse(Bt=>{Bt.castShadow=!0}),A.add(Ot),A.userData.ar=Ot}if(v.tip==="dik"||v.tip==="cik"||v.tip==="kacak"){let tt=new Se(ie,b.a);if(tt.castShadow=!0,A.add(tt),A.userData.kz=tt,v.tip!=="cik"){let _t=new Se(ie,b.k);_t.castShadow=!0,A.add(_t),A.userData.ay=_t}}v.tip==="ip"&&[-1,1].forEach(tt=>{let _t=new Se(ie,L);A.add(_t),A.userData["i"+tt]=_t}),i.add(A),ce.push(A)}function Te(v){v.nes&&(i.remove(v.nes),ce=ce.filter(A=>A!==v.nes),v.nes=null)}function qe(v,A){let I=v.nes;if(!I)return;let D=I.userData;if(v.tip==="fici"){bi(v,A);return}let F=(v.k===void 0?1:v.k)*(v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)));if(v.k!==void 0&&I.scale.setScalar(.3+.7*F),I.visible=F>.01,!I.visible)return;let Z=v.kilit?"kapak":v.sekil,tt=Math.max(0,Math.min(3,Math.ceil((1-v.hp/v.mhp)*3))),_t=Z+tt;if(D.k!==_t){D.k=_t;let he=Mt(Z,v.renk,Z==="kapak"?0:tt,v.no,v.zirh);D.yz.material=he,D.yz.scale.setScalar(he.userData.oran*v.r),Z!=="kapak"&&D.bd.geometry!==qt[Z]&&(D.bd.geometry=qt[Z])}let Ot=1-(1-F)*(1-F),Bt=v.tip==="dik"||v.tip==="kacak"||v.tip==="cik"||v.tip==="araba";D.ar&&D.ar.position.set(0,-v.y,-.25);let le=Bt?(1-Ot)*(v.y+v.r+.4):0;if(I.position.set(v.x,v.y-le,v.z),D.tb.scale.setScalar(Bt?1:.25+.75*Ot),D.tb.rotation.set(-v.sal*.16+Math.sin(A*11)*v.sal*.05,Bt?Math.PI*(1-Di(.62,1,F)):0,(v.a||0)*.6+(v.don||0)),D.kz){let he=v.y-0;D.kz.scale.set(.2,he+.2,.16),D.kz.position.set(0,-he/2,-.2),D.ay&&(D.ay.scale.set(1,.16,.5),D.ay.position.set(0,-v.y+.08,-.2))}v.tip==="ip"&&[-1,1].forEach(he=>{let Oe=D["i"+he],ve=he*v.r*.55,we=v.r*.6,Ke=v.bx+he*v.r*.55-v.x,Ue=v.by-v.y,gn=Math.hypot(Ke-ve,Ue-we);Oe.scale.set(.055,gn*Ot,.055),Oe.position.set((ve+Ke)/2,(we+Ue)/2,0),Oe.rotation.z=-Math.atan2(Ke-ve,Ue-we)})}function wt(v,A){let I=new $t;v(I);let D=tn(I);D.position.z=A,i.add(D);let F={g:D,gel:0,git:null,h:9};return xe.push(F),F}let X=(v,A,I,D)=>wt(F=>{I.forEach(tt=>{et(F,pe(A-v+.5,.12,.12),O,(v+A)/2,tt,-.26),et(F,pe(A-v+.5,.05,.2),x,(v+A)/2,tt-.09,-.26)});let Z=Math.max(...I)+.6;[v-.35,A+.35].forEach(tt=>{et(F,pe(.34,Z,.34),x,tt,Z/2,-.26),et(F,pe(.9,.2,1.1),b.k,tt,.1,-.26)})},D),ht=(v,A,I,D)=>wt(F=>{et(F,pe(A-v+1.6,.38,.38),b.a,(v+A)/2,I+.2,0),[v-.3,A+.3].forEach((Z,tt)=>{et(F,pe(.4,I+.4,.4),b.a,Z,I/2+.2,0),et(F,pe(.24,1.9,.24),b.k,Z+(tt?-.65:.65),I-.65,0,0,0,tt?-.78:.78),et(F,pe(1.3,.24,1.3),b.k,Z,.12,0),[-1,1].forEach(_t=>et(F,pe(.2,1.5,.2),b.k,Z,.7,_t*.45,_t*.6))})},D),Qt=(v,A)=>wt(I=>{v.forEach(([D,F])=>{let Z=S(F).clone();Z.position.set(D,F/2,.55),I.add(Z),Z.children.forEach(tt=>{tt.geometry=tt.geometry.clone()})})},A),C={};function S(v){if(C[v])return C[v];let A=new $t,I=v*.13;et(A,pe(v*.94,v*.94,v*.94),b.b);for(let D of[-1,1])for(let F of[-1,1])et(A,pe(v,I,I),b.k,0,D*(v-I)/2,F*(v-I)/2),et(A,pe(I,v,I),b.k,D*(v-I)/2,0,F*(v-I)/2),et(A,pe(I,I,v),b.k,D*(v-I)/2,F*(v-I)/2,0);return[-1,1].forEach(D=>{et(A,pe(I,v*1.2,I*.7),b.k,0,0,D*v*.465,0,0,.785),et(A,pe(I*.7,v*1.2,I),b.k,D*v*.465,0,0,.785,0,0)}),C[v]=tn(A)}function q(v,A,I){let D=S(I).clone();return D.position.set(v,I/2+Q(A),A),D.rotation.y=v*7%.6,i.add(D),ce.push(D),D}function gt(v){i.remove(v),ce=ce.filter(A=>A!==v)}function dt(v){for(let A=xe.length-1;A>=0;A--){let I=xe[A];if(I.git!==null){if(I.git+=v,I.git>1.4){gi(I.g),xe.splice(A,1);continue}I.g.position.y=-Di(.1,1.4,I.git)*11}else I.gel=Math.min(1,I.gel+v*1.6),I.g.position.y=-(1-Di(0,1,I.gel))*11}}function Rt(){xe.forEach(v=>{v.git===null&&(v.git=0)})}let St=null,V=1/40,ut=(v,A)=>new Gn(v*V,A*V);function Dt(v){let A=new $t;return v.forEach(I=>{let D=new $t;I({k:(_t,Ot,Bt,le,he,Oe,ve=0,we=0,Ke=0,Ue=0)=>et(D,He(le*V,he*V,Oe*V,.05),_t,(Ot+le/2-190)*V,(400-Bt-he/2)*V,ve*V,Ke,Ue,we),s:(_t,Ot,Bt,le,he,Oe=0,ve)=>et(D,te(le*V,(ve||le)*V,he*V,26),_t,(Ot-190)*V,(400-Bt)*V,Oe*V,Math.PI/2),q:D,g:(_t,Ot,Bt,le,he=0,Oe=0,ve=0,we=0)=>et(D,_t,Ot,(Bt-190)*V,(400-le)*V,he*V,Oe,ve,we)});let F=tn(D),Z=new Xn().setFromObject(F),tt=Z.getCenter(Hn(0,0,0));F.children.forEach(_t=>_t.geometry.translate(-tt.x,-tt.y,-tt.z)),F.position.copy(tt),F.userData={o:tt.clone()},A.add(F)}),A}let U={kale:{on:66,kur:()=>{let v=(A,I)=>D=>{D.k(b.a,A,40,96,360,96);for(let F=0;F<3;F++)[-1,1].forEach(Z=>D.k(b.b,A-4+F*38,14,28,32,24,Z*40));[-1,1].forEach(F=>D.k(b.b,A-6+(F>0?80:0),14,28,32,24,0)),D.k(b.k,A-6,40,108,12,108),D.k(b.k,A-6,178,108,12,106),D.k(b.k,A-8,376,112,24,112),D.k(w,A+40,316,16,46,100),D.k(b.k,A+45,-46,6,62,6),D.g(qn(oi([[0,0],[1.3,-.35],[0,-.75]]),.06,0),I,A+51,-44,0)};return[v(14,Ft.kirmizi),v(270,Ft.kirmizi),A=>{A.k(b.b,106,128,84,272,60),A.k(b.k,106,126,84,10,70),[110,152].forEach(I=>A.k(b.a,I,100,30,30,26,18))},A=>{A.k(b.b,190,128,84,272,60),A.k(b.k,190,126,84,10,70),[196,239].forEach(I=>A.k(b.a,I,100,30,30,26,18))},A=>{A.k(w,146,318,88,82,64),A.g(te(44*V,44*V,64*V,24),w,190,322,0,Math.PI/2),[158,180,202,222].forEach(I=>A.k(x,I-3,292,6,108,6,34)),[330,364].forEach(I=>A.k(x,146,I,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let v=(I,D,F)=>Z=>{Z.g(te(5*V,7*V,F*V,12),b.k,I,D+F/2,0)},A=(I,D,F,Z)=>tt=>{let _t=new Mn(F*.62*V,F*.62*V,Z*V,14,1,!0,-.95,1.9).scale(1,1,.55);tt.g(_t,k,I+F/2,D+Z/2,-14),tt.k(b.k,I-8,D-5,F+16,9,9,4),tt.k(b.k,I-4,D+Z-3,F+8,7,7,4)};return[I=>{I.g(qn(oi([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),b.a,190,400,0),I.g(qn(oi([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),b.k,190,400,0),I.g(qn(oi([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),b.k,190,400,0),[120,160,220,260].forEach(D=>{I.k(w,D-11,334,22,20,126),I.g(te(6*V,6*V,30*V,12),x,D,344,70,Math.PI/2)})},I=>{I.k(b.b,292,196,62,50,90),I.k(b.k,288,190,70,9,98)},v(96,10,250),v(286,24,220),v(190,0,260),A(34,40,124,140),A(226,50,120,140),A(140,18,100,120),I=>{I.k(b.k,-40,214,78,9,9,0,.32),I.g(qn(oi([[0,0],[1.3,-.35],[0,-.75]]),.06,0),Ft.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[v=>{let A=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([I,D])=>new vt(I,D));v.g(new io(A,20).rotateZ(-Math.PI/2),b.a,190,140,0),[90,160,240,310].forEach((I,D)=>v.g(new Yi([1.24,1.26,1.12,.8][D],.05,6,26),b.k,I,140,0,0,Math.PI/2)),v.g(new di(.55,18,12,0,7,0,1.6),Ft.isin,160,96,0)},v=>v.k(b.b,86,206,208,14,300,0,0),v=>v.k(b.b,96,74,176,12,270,-10,0),v=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([A,I])=>v.k(b.k,A,80,8,134,8,I*96))},v=>{v.g(qn(oi([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),b.b,340,150,0),v.k(b.b,318,132,52,9,130,0)},v=>{v.k(x,2,62,10,164,20,0,0),v.g(te(.36,.3,.5,16),Ft.kirmizi,6,144,0,0,0,Math.PI/2)},v=>{[140,210].forEach(A=>{v.k(b.k,A,220,8,36,8,30),v.k(b.k,A,220,8,36,8,-30)}),[-34,34].forEach(A=>v.s(Ft.siyah,178,262,17,12,A))}]},cark:{on:34,kur:()=>{let v=(I,D)=>{let F=new fs;return F.absarc(0,0,164*V,I,D,!1),F.absarc(0,0,122*V,D,I,!0),F.closePath(),qn(F,1,.05)},A=[I=>{I.s(b.k,190,172,62,48),I.s(x,190,172,30,62)}];for(let I=0;I<4;I++)A.push(D=>{D.g(v(I*Math.PI/2,(I+1)*Math.PI/2),I%2?b.a:b.b,190,172,0),[.25,.75].forEach(F=>{let Z=(I+F)*Math.PI/2;D.g(pe(122*V,.55,.5,61*V,0,0),b.k,190,172,0,0,0,Z)});for(let F=0;F<4;F++){let Z=(I+(F+.5)/4)*Math.PI/2;D.g(pe(.22,.9,1.3,167*V,0,0),b.k,190,172,0,0,0,Z)}});return A}},robot:{on:62,kur:()=>[v=>{v.k(b.b,134,14,112,104,96),v.k(b.k,128,8,124,10,106),[156,206].forEach(A=>{v.k(w,A-2,92,28,12,100)}),v.k(x,120,44,14,38,40),v.k(x,246,44,14,38,40),v.k(x,186,-24,8,36,8),v.s(Ft.kirmizi,190,-28,9,14)},v=>{v.k(b.a,104,140,172,166,110),v.k(b.k,98,136,184,12,120),v.k(b.k,98,296,184,14,120),v.k(x,172,116,36,26,40)},v=>{v.k(b.b,22,150,56,128,70),v.k(b.k,76,172,30,26,34),v.k(b.k,16,144,68,14,82),v.k(x,26,276,14,34,40),v.k(x,60,276,14,34,40)},v=>{v.k(b.b,302,150,56,128,70),v.k(b.k,274,172,30,26,34),v.k(b.k,296,144,68,14,82),v.k(x,306,276,14,34,40),v.k(x,340,276,14,34,40)},v=>{v.k(b.a,98,306,58,78,76),v.k(b.k,88,378,76,22,116,10)},v=>{v.k(b.a,224,306,58,78,76),v.k(b.k,214,378,76,22,116,10)}]}};function ft(v,A,I,D,F){let Z=U[v],tt=new $t,_t=Dt(Z.kur()),Ot=t.DEV[v].don?172:200;_t.position.y=-(400-Ot)*V;let Bt=new $t;return Bt.add(_t),tt.add(Bt),tt.scale.setScalar(A*40),tt.position.set(I,D+(400-Ot)*A,F),i.add(tt),St={g:tt,dn:Bt,ic:_t,tip:v,t:0,dus:!1,gel:0,y0:D+(400-Ot)*A,h:11},t.DEV[v].don&&(St.tk=wt(le=>{let he=D+(400-Ot)*A;[-1,1].forEach(Oe=>{[-1,1].forEach(ve=>et(le,pe(.42,Math.hypot(he,2.2)+.4,.34),b.k,ve*1.1+I,he/2,Oe*1-.15,0,0,ve*Math.atan2(2.2,he))),et(le,pe(5.2,.3,.7),b.a,I,.15,Oe*1-.15)})},F)),t.DEV[v].asili&&(St.tk=ht(I-220*A,I+220*A,D+432*A,F-.3)),Z.on*A}function at(v,A){if(!St)return;let I=St;if(I.gel=Math.min(1,I.gel+v*.9),!I.dus){I.g.position.y=I.y0-(1-Di(0,1,I.gel))*12,I.dn.rotation.z=-A;return}I.t+=v,I.ic.children.forEach((D,F)=>{let Z=D.userData;Z.v||(Z.v=Hn(Z.o.x*.16+(F*37%7-3)*.03,.3+F%3*.12,.25+F%2*.2),Z.w=Hn(.16+F%3*.06,.05,-Math.sign(Z.o.x||1)*(.14+F%4*.04))),!(I.t<F*.09)&&(Z.v.y-=v*1.9,D.position.addScaledVector(Z.v,v),D.rotation.x+=Z.w.x*v,D.rotation.z+=Z.w.z*v)}),I.t>3.4?(gi(I.g),St=null):I.t>1.8&&(I.g.position.y-=v*4*(I.t-1.8))}function Nt(){St&&(St.dus=!0)}let Tt={},Ct={top:()=>{let v=new $t;return et(v,te(.17,.19,.6,14),Ft.pirinc,0,0,.1,-Math.PI/2),et(v,new Sn(.17,.42,14),Ft.koyu,0,0,-.4,-Math.PI/2),tn(v)},ry:()=>{let v=new $t;return et(v,te(.17,.19,.7,14),Ft.isin,0,0,.1,-Math.PI/2),et(v,new Sn(.17,.5,14),Ft.beyaz,0,0,-.48,-Math.PI/2),tn(v)},mk:()=>{let v=new $t;return et(v,te(.045,.05,.5,8),Ft.pirinc,0,0,0,-Math.PI/2),tn(v)},rk:()=>{let v=new $t;return et(v,te(.14,.14,.8,12),Ft.beyaz,0,0,.1,-Math.PI/2),et(v,new Sn(.14,.34,12),Ft.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(A=>et(v,pe(A?.03:.5,A?.5:.03,.26),Ft.kirmizi,0,0,.42)),tn(v)},hv:()=>{let v=new $t;return et(v,new di(.3,16,12),Ft.koyu),et(v,te(.12,.2,.3,10),Ft.celik,0,0,.32,-Math.PI/2),tn(v)}};Ct.dr=Ct.mk;function se(v){let A=Tt[v]||(Tt[v]=[]),I=A.find(D=>!D.visible);return I||(I=Ct[v](),I.traverse(D=>{D.receiveShadow=!1}),i.add(I),A.push(I)),I.visible=!0,I}let Ae=Hn(0,0,0);function bt(v,A,I,D,F,Z,tt,_t){v.position.set(A,I,D),v.lookAt(Ae.set(A-F,I-Z,D-tt)),v.scale.setScalar(_t)}let oe=(v,A,I,D)=>{let F=new Ci(new di(D,8,6),new fi({color:A,transparent:!0,opacity:I,depthWrite:!1}),v);return F.frustumCulled=!1,F.visible=!1,i.add(F),F},be=oe(60,16777215,.8,.085),Ht=oe(60,16777215,.3,.06);function Ye(v,A){if(v.visible=!!A&&A.length>2,!v.visible)return;let I=Math.min(60,A.length/3|0);v.count=I;for(let D=0;D<I;D++)Lt.position.set(A[D*3],A[D*3+1],A[D*3+2]),Lt.rotation.set(0,0,0),Lt.scale.setScalar(1+D*.045),Lt.updateMatrix(),v.setMatrixAt(D,Lt.matrix);v.instanceMatrix.needsUpdate=!0}let pn=v=>Ye(be,v),Fi=v=>Ye(Ht,v),Ho=[Ne(12165228,{roughness:1}),Ne(10849628,{roughness:1})],pa=Ne(13214780,{roughness:.7}),Vo=Ne(10127954,{roughness:.8}),Wo=new Cs(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),Xo=(v,A)=>wt(I=>{v.forEach(D=>{let F=Math.round(D.h/.42),Z=Math.max(2,Math.round(D.w/.95));for(let tt=0;tt<F;tt++)for(let _t=0;_t<Z;_t++)et(I,Wo,Ho[(tt+_t)%2],D.x-D.w/2+(_t+.5)*D.w/Z+(tt%2?.12:-.12),.2+tt*.42,D.z-A)})},A),ji=(v,A,I,D)=>{let F=new $t,Z=new $t;et(F,pe(.14,9,.14),x,-v/2-.14,4.5,0),et(F,pe(.14,9,.14),x,v/2+.14,4.5,0),et(Z,pe(v,A,.16),O,0,0,0),[-.3,.3].forEach(_t=>et(Z,pe(v,A*.1,.02),Vo,0,A*_t,.1)),Z.name="p";let tt=tn(Z);return F.add(tt),F.position.set(I,0,D),F.userData.p=tt,i.add(F),ce.push(F),F},ma=(v,A,I,D,F)=>{let Z=new $t,tt=new $t;et(tt,new Yi(D*.62,.13,6,36),b.k);for(let Ot=0;Ot<F;Ot++)et(tt,pe(D,.22,.2,D/2,0,0),b.k,0,0,0,0,0,Ot*6.2832/F);et(tt,te(.42,.42,.5,16),x,0,0,0,Math.PI/2);let _t=tn(tt);return _t.position.set(0,A,-.35),Z.add(_t),[-1,1].forEach(Ot=>et(Z,pe(.32,Math.hypot(A,1.5)+.2,.3),b.a,Ot*.75,A/2,-.75,0,0,Ot*Math.atan2(1.5,A))),Z.position.set(v,0,I),Z.userData.d=_t,i.add(Z),ce.push(Z),Z},Yo=v=>gt(v),Si=null;function ur(v,A){Si&&i.remove(Si);let I=new $t,D=new $t,F=Q(v);et(I,pe(.36,1.5,.36),x,-A,.75,0),et(I,pe(.3,1.1,.3),x,A,.55,0);let Z=6,tt=_t=>{let Ot=new $t;for(let le=0;le<Z;le++)et(Ot,pe(A/Z-.01,.2,.16,_t*(le+.5)*A/Z,0,0),le%2?x:pa);let Bt=tn(Ot);return Bt.position.set(-_t*A,1.05,0),I.add(Bt),Bt};I.userData.k=[tt(1),tt(-1)],I.position.set(0,F,v),i.add(I),Si=I}function qo(v){Si&&Si.userData.k.forEach((A,I)=>{A.rotation.z=(I?-1:1)*v*1.35})}function Zo(){Si&&i.remove(Si),Si=null}function Hs(v){return pt&&pt.at(),pt=af(t,v),i.add(pt.kok),pt}let Ko=()=>m<p?0:1.3+pt.olcu.en*.95;function ga(v,A,I,D){let F=Q(A)*.45,Z=pt.olcu,tt=(m<p?2.4:1.9)+Z.yuk,_t=4.8+Z.L*1.12,Ot=v.fov*Math.PI/360,Bt=Math.atan2(tt,_t-Z.L/2-.1),le=Bt-Math.atan(Math.tan(Ot)*(m<p?.72:.93)),he=Math.sin(I),Oe=Math.cos(I),ve=Ko();v.position.set(he*_t+Oe*ve+(D||0),tt+F,A+Oe*_t-he*ve);let we=Hn(0,0,0).set(-he*Math.cos(le),-Math.sin(le),-Oe*Math.cos(le));v.lookAt(v.position.clone().add(we)),v.updateMatrixWorld(!0)}function Jo(v){return ga(r,v,0),r}function Sh(v,A){let I=pt.olcu,D=-.62+Math.sin(A*.16)*.22,F=(4.8+I.L*1.7)*(m<p?1.42:1);s.position.set(Math.sin(D)*F,1.3+I.yuk*.62,v-Math.cos(D)*F),s.lookAt(0,I.yuk*(m<p?1.35:1.05)+.3,v),s.updateMatrixWorld(!0)}let Vs=Hn(0,0,0);function bh(v,A,I,D){D=D||s,Vs.set(v,A,I).applyMatrix4(D.matrixWorldInverse);let F=-Vs.z;return Vs.applyMatrix4(D.projectionMatrix),{x:(Vs.x+1)/2*m,y:(1-Vs.y)/2*p,k:p/2/Math.tan(D.fov*Math.PI/360)/F,on:F>0}}let fr=new ho,E=new vt;function z(v,A,I,D){E.set(v/m*2-1,1-A/p*2),fr.setFromCamera(E,D||s);let F=fr.ray.origin,Z=fr.ray.direction,tt=Z.z<-.01?(I-F.z)/Z.z:60;return Z.y<0&&F.y+Z.y*tt<.05&&(tt=(.05-F.y)/Z.y),Hn(F.x+Z.x*tt,F.y+Z.y*tt,F.z+Z.z*tt)}function st(v,A,I){ki(v),Im(v,I||0),ae(v),yt(v),dt(v),at(v,A)}function J(v){lt.position.set(0,0,v),it.position.set(0,0,v);let A=34/1536,I=Math.round(v/A)*A;c.target.position.set(0,0,I-10),c.position.set(-15,27,I+9),pt&&(pt.kok.position.z=v),e.render(i,s)}let Y=new ws;Y.background=new re(8160909),Y.environment=o,Y.environmentIntensity=.5,Y.fog=new zr(8160909,24,52),Y.add(new Kr(16777215,7827818,1.5));let It=new Jr(16773852,2.6);It.position.set(6,11,-9),It.castShadow=!0,It.shadow.mapSize.set(1024,1024),Object.assign(It.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),It.shadow.normalBias=.04,Y.add(It);{let v=new Se(new Is(60,40).rotateX(-Math.PI/2),Ne(6055018,{roughness:.9}));v.receiveShadow=!0;let A=new Se(new so(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Ne(13214780,{roughness:.9}));A.receiveShadow=!0;let I=new Se(new Mn(4.55,4.55,.02,56),Ne(7042170,{roughness:.85}));I.receiveShadow=!0,Y.add(v,A,I)}let Yt=new Cn(30,1,.5,120);function Ut(v,A,I,D,F,Z){let tt=v.width,_t=v.height;if(!tt||!_t)return;let Ot=A.kok.parent;Y.add(A.kok);let Bt=A.kok.position.clone(),le=A.kok.rotation.clone();A.kok.position.set(0,0,0),A.kok.rotation.set(0,0,0),A.kok.scale.setScalar(Z||1),Yt.aspect=tt/_t;let he=F||7+A.olcu.L*.85;Yt.position.set(Math.sin(I)*he,D,-Math.cos(I)*he),Yt.lookAt(0,F?A.olcu.tepe*.42:A.olcu.tepe*.46,0),Yt.updateProjectionMatrix();let Oe=Math.min(1,1e3/tt);e.setPixelRatio(1),e.setSize(Math.round(tt*Oe),Math.round(_t*Oe),!1),e.render(Y,Yt),v.getContext("2d").drawImage(n,0,0,tt,_t),A.kok.scale.setScalar(1),A.kok.position.copy(Bt),A.kok.rotation.copy(le),Y.remove(A.kok),Ot&&Ot.add(A.kok)}let Vt={};function ne(v,A){let I=[A.gv,A.nm,A.boya].join("|");if(!Vt[I]){let D=af(t,Object.assign({sl:{}},A)),F=t.tuval(300,156);Ut(F,D,.95,1.6+D.olcu.yuk*.9,4.4+D.olcu.L*1.42),D.at(),Vt[I]=F}v.drawImage(Vt[I],-150,-78)}function _e(v){let A=!1,I=()=>{A||(A=!0,v())};setTimeout(I,6e3);let D=["top","mk"].map(se);e.compileAsync(i,s).then(I,I),D.forEach(F=>{F.visible=!1})}let Pe={a:b.a,b:b.b,k:b.k,dm:x,kr:w,kz:Ft.kirmizi,bz:k},jt=window.BOSS,Le=Ne(8094860,{roughness:.5,metalness:.4}),Ce=null,Ve=[],ke=v=>(v-190)*V,$e=v=>(400-v)*V;function Jt(v,A){let I=Pe[A[1]];if(A[0]==="k")et(v,He(A[4]*V,A[5]*V,A[6]*V,.04),I,ke(A[2]+A[4]/2),$e(A[3]+A[5]/2),(A[7]||0)*V);else if(A[0]==="d")et(v,te(A[4]*V,A[4]*V,A[5]*V,24),I,ke(A[2]),$e(A[3]),(A[6]||0)*V,Math.PI/2);else if(A[0]==="p"){let D=A[2].map(F=>[ke(F[0]),$e(F[1])]);os.area(D.map(F=>new vt(F[0],F[1])))<0&&(D=D.reverse()),et(v,qn(oi(D),A[3]*V,A[3]>12?.05:.02),I,0,0,(A[4]||0)*V)}else{let D=new di(1,26,18).scale(A[4]*V,A[5]*V,A[5]*V);et(v,D,I,ke(A[2]),$e(A[3]),0),[.35,.94].forEach(F=>[-1,1].forEach(Z=>{F>.9&&et(v,new Yi(A[5]*V*.62,.06,6,24),b.k,ke(A[2]+Z*A[4]*.78),$e(A[3]),0,0,Math.PI/2)}))}}function An(v,A){let I=A.pr?A.pr.q.o:v.Q.govde,D=0;return I.forEach(F=>{let Z,tt,_t,Ot,Bt;if(F[0]==="k")Z=F[2],tt=F[3],_t=Z+F[4],Ot=tt+F[5],Bt=F[6]/2+(F[7]||0);else if(F[0]==="d")Z=F[2]-F[4],_t=F[2]+F[4],tt=F[3]-F[4],Ot=F[3]+F[4],Bt=F[5]/2+(F[6]||0);else if(F[0]==="p"){let le=F[2].map(Oe=>Oe[0]),he=F[2].map(Oe=>Oe[1]);Z=Math.min(...le),_t=Math.max(...le),tt=Math.min(...he),Ot=Math.max(...he),Bt=F[3]/2+(F[4]||0)}else Z=F[2]-F[4],_t=F[2]+F[4],tt=F[3]-F[5],Ot=F[3]+F[5],Bt=F[5];Z<A.px+A.r*.7&&_t>A.px-A.r*.7&&tt<A.py+A.r*.7&&Ot>A.py-A.r*.7&&(D=Math.max(D,Bt))}),D}function We(v){Bi();let A=new $t,I=new $t,D=new $t;A.add(I),I.add(D),D.position.set(0,-$e(300),0);let F=Ue=>{let gn=new $t;return Ue.forEach(jn=>Jt(gn,jn)),tn(gn)},Z=v.Q.govde,tt=[];for(let Ue=0;Ue<Z.length;Ue+=2)tt.push(Z.slice(Ue,Ue+2));let _t=tt.map(Ue=>{let gn=F(Ue);return D.add(gn),gn}),Ot=v.L.map(Ue=>{if(Ue.yok)return null;let gn=Ue.q.pv||[190,200],jn=new $t,Nn=F(Ue.q.o);return Nn.position.set(-ke(gn[0]),-$e(gn[1]),0),jn.add(Nn),D.add(jn),jn}),Bt=v.Q.cek,le=(Bt[2]+7)*V,he=An(v,v.H[v.H.length-1])*V,Oe=new $t,ve=[-1,1].map(Ue=>{let gn=et(Oe,pe(1,le*2,.16),Le,0,0,.36);return gn.castShadow=!0,gn.userData.s=Ue,gn}),we=new $t;[-1,1].forEach(Ue=>{et(we,pe(.2,le*2+.4,.5),x,Ue*(le+.1),0,.2),et(we,pe(le*2+.4,.2,.5),x,0,Ue*(le+.1),.2)}),et(we,pe(le*2,le*2,.06),w,0,0,.02);let Ke=tn(we);Oe.add(Ke),Oe.position.set(ke(Bt[0]),$e(Bt[1]),he),D.add(Oe),A.scale.setScalar(v.o*40),A.position.set(v.X,v.taban,v.z),i.add(A),Ce={d:v,g:A,gv:I,ic:D,govde:_t,par:Ot,kn:ve,kp:Oe,r:le,gel:0},ki(0)}function ki(v){for(let Ot=Ve.length-1;Ot>=0;Ot--){let Bt=Ve[Ot];(Bt.t+=v)<0||(Bt.v.y-=v*Bt.yc,Bt.m.position.addScaledVector(Bt.v,v),Bt.m.rotation.x+=Bt.w.x*v,Bt.m.rotation.z+=Bt.w.z*v,Bt.m.position.y<Bt.alt&&Bt.v.y<0&&(Bt.v.set(Bt.v.x*.4,0,Bt.v.z*.4),Bt.w.multiplyScalar(.3),Bt.yc=0,Bt.bat||(Bt.bat=Bt.t)),Bt.bat&&Bt.t>Bt.bat+.8&&(Bt.m.position.y-=v*1.6),Bt.t>3.4&&(gi(Bt.m),Ve.splice(Ot,1)))}if(!Ce)return;let{d:A,g:I,gv:D,par:F,kn:Z,r:tt}=Ce;Ce.gel=Math.min(1,Ce.gel+v*.7),I.position.y=A.taban-(1-Di(0,1,Ce.gel))*12,D.position.set(A.bx*V,$e(300)-A.by*V,0),D.rotation.z=-A.ba,F.forEach((Ot,Bt)=>{if(!Ot)return;let le=A.L[Bt],he=le.q.pv||[190,200];Ot.position.set(ke(he[0]+le.dx),$e(he[1]+le.dy),0),Ot.rotation.z=-le.a});let _t=tt*(1-A.kapi*.86);Z.forEach(Ot=>{Ot.scale.x=_t,Ot.position.x=Ot.userData.s*(tt-_t/2)})}function un(v,A,I){v.updateMatrixWorld(!0);let D=new Xn().setFromObject(v),F=D.getCenter(Hn(0,0,0)),Z=new $t;Z.position.copy(F),i.add(Z),Z.updateMatrixWorld(!0),Z.attach(v),Ve.push({m:Z,t:-(A||0)*.08,yc:I,alt:Math.min(F.y,(D.max.y-D.min.y)*.3+.2),v:Hn((F.x-Ce.d.X)*.22,.7,.9),w:Hn(.35,0,-Math.sign(F.x-Ce.d.X||1)*.4)})}function dr(v){let A=Ce.par[v];if(!A)return;let I=new Xn().setFromObject(A),D=I.getCenter(Hn(0,0,0));Ce.par[v]=null,un(A,0,5),Fe(D.x,D.y,D.z+.8,1.6,null,12,.9),rt(D.x,D.y,D.z+1,3,2,10521454,0,0,0,.3)}function Oi(){if(!Ce)return;let v=0;Ce.par.forEach(A=>{A&&un(A,v++,2.6)}),Ce.govde.forEach(A=>un(A,v++,2.6)),un(Ce.kp,v,2.6),gi(Ce.g),Ce=null}function Bi(){Ce&&(gi(Ce.g),Ce=null),Ve.forEach(v=>gi(v.m)),Ve=[]}function Ge(v,A,I){for(let D=0;D<26;D++)Et.push({x:v+(At()-.5)*4,y:A+(At()-.5)*2,z:I,vx:(At()-.5)*7,vy:5+At()*5,vz:1+At()*4,a:0,b:At()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+At()*.6,c:"#E2B23C"})}let fn={};function Qn(v){if(fn[v])return fn[v];let A=new $t,I=Ne({kirmizi:11030591,mavi:5010321,sari:12096074}[v],{roughness:.55});return et(A,new di(.95,20,16).scale(1,1.12,1),I,0,1.75,0),et(A,new Sn(.42,.6,14).rotateX(Math.PI),I,0,.72,0),[-1,1].forEach(D=>et(A,pe(.05,.75,.05),L,D*.28,.12,0,0,0,D*-.3)),fn[v]=tn(A)}let Qe=null;function mn(v){if(!Qe){let F=new $t,Z=Ne(10238764,{roughness:.6});et(F,te(.78,.78,1.9,22),Z),[-.62,.62].forEach(tt=>et(F,te(.82,.82,.16,22),x,0,tt,0)),et(F,te(.7,.7,.06,22),x,0,.95,0),et(F,qn(oi([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),Ft.pirinc,0,.02,.8),et(F,pe(.08,.3,.06),Ft.siyah,0,.02,.87),et(F,pe(.08,.08,.06),Ft.siyah,0,-.22,.87),Qe=tn(F)}let A=new $t,I=Qe.clone(),D=new Se(ie,b.k);D.castShadow=!0,A.add(I,D),A.userData={b:I,kz:D},v.nes=A,i.add(A),ce.push(A)}function bi(v,A){let I=v.nes,D=v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)),F=1-(1-D)*(1-D);I.visible=D>.01,I.position.set(v.x,v.y-(1-F)*(v.y+1.6),v.z),I.userData.b.rotation.z=Math.sin(A*11)*v.sal*.05,I.userData.kz.scale.set(1.5,Math.max(.05,v.y-.95),1.2),I.userData.kz.position.y=-.95-Math.max(.05,v.y-.95)/2}function $o(v,A,I,D,F){let Z=new $t;et(Z,pe(v,A,.18),O,0,A/2,0),[.2,.5,.8].forEach(_t=>et(Z,pe(v,.16,.08),x,0,A*_t,.12)),et(Z,pe(.3,A+.3,.4),Vo,-F*(v/2-.15),A/2,.02);let tt=tn(Z);return tt.position.set(I,0,D),i.add(tt),ce.push(tt),tt}let Ws=new $t,Qo=new $t;et(Ws,te(.05,.07,3.6,8),x,0,1.8,0);{let v=new $t;for(let A=0;A<4;A++)et(v,new Mn(.34-A*.055,.34-(A+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),A%2?k:Ne(11556159,{side:ai}),.21+A*.42,0,0);Qo.add(tn(v))}Qo.position.y=3.5,Ws.add(Qo),Ws.visible=!1,i.add(Ws);let Eh=0;function Rm(v,A,I){Ws.visible=!!v,Eh=v,v&&Ws.position.set(-I,Q(A),A)}let Th=[],Wn=null,Ah=0;function Cm(v,A,I,D){let F=t.rng(v*313+11),Z=(ve,we,Ke,Ue,gn,jn,Nn,ts)=>{let zi=new vn(ve,we,Ke);return ts&&zi.rotateZ(ts),[zi.translate(Ue,gn,jn),Nn]};Th=[];let tt=Pn([...[-1,1].flatMap(ve=>[-1,1].map(we=>Z(.22,5,.22,ve*1.1,2.5,we*1.1,"#5f4226"))),Z(3,.2,3,0,5,0,"#75532f"),Z(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new Sn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],Z(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),_t=Pn([[new Mn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new Sn(1.25,1.2,8).translate(0,6,0),"#4a331d"],Z(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Ot=Pn([[new Sn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],Z(.1,.7,.1,0,3.1,0,"#4f3820")]),Bt=Pn([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([ve,we])=>[new Mn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(ve,we,0),we>1?"#7d5a34":"#6f4f2d"])),le=[[],[],[],[]],he=1;for(let ve=-16;ve>-A;ve-=17+F()*9){let we=Math.floor(F()*4),Ke=he*(9.5+F()*4);he=-he,le[we].push([Ke,I(Ke,ve)-.05,ve,1,-he*(.3+F()*.5)])}[tt,_t,Ot,Bt].forEach((ve,we)=>{le[we].length&&ot(ve,h,le[we])});let Oe=Pn([0,1,2,3].flatMap(ve=>{let we=ve*Math.PI/2;return[[new vn(.16,3,.12).translate(0,1.5,0).rotateZ(we),"#4f3820"],[new vn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(we),"#a8987a"]]}));if(le[1].forEach(ve=>{let we=new Se(Oe,h),Ke=new $t;Ke.position.set(ve[0],ve[1]+5.3,ve[2]),Ke.rotation.y=ve[4],we.position.z=1.35,Ke.add(we),K.add(Ke),Th.push(we)}),D&&v>1){let ve=xs(512,208,Nn=>{Nn.fillStyle=D[0]==="BOSS"?"#A97540":"#8F3F2C",Nn.fillRect(0,0,512,208),Nn.fillStyle="#CDB083",Nn.textAlign="center",Nn.font="900 84px Arial,sans-serif",Nn.fillText(D[0],256,92),Nn.font="900 52px Arial,sans-serif",Nn.fillText(D[1],256,168,490)}),we=8.2,Ke=-22,Ue=new $t,gn=new Se(Pn([Z(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),Z(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),Z(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),h),jn=new Se(new Gn(3.9,1.58).translate(0,2.9,.07),new si({map:ve}));jn.name="tabela",Ue.add(gn,jn),Ue.position.set(we,I(we,Ke),Ke),Ue.rotation.y=-.3,K.add(Ue)}if(Wn&&(Wn.geometry.dispose(),i.remove(Wn),Wn=null),v>=3){let we=new je,Ke=new Float32Array(270);we.setAttribute("position",new _n(Ke,3));let Ue={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[$.bitki];Wn=new Va(we,new Xr({color:Ue[0],size:Ue[1],transparent:!0,opacity:.7,depthWrite:!1})),Wn.userData={L:Array.from({length:90},()=>[F()*34,F()*13,F()*30]),H:Ue},Wn.frustumCulled=!1,i.add(Wn)}}function Im(v,A){if(Th.forEach(_t=>{_t.rotation.z-=v*(.25+Math.abs(A)*.4)}),Ws.visible){let _t=Math.min(1,Math.abs(Eh)*1.3);Qo.rotation.set(0,Eh>0?0:Math.PI,-(1-_t)*1.35+Math.sin(Ah*2.2)*.05)}if(!Wn)return;Ah+=v;let{L:I,H:D}=Wn.userData,F=Wn.geometry.attributes.position,Z=s.position.z,tt=(_t,Ot)=>(_t%Ot+Ot)%Ot;Wn.userData.x=(Wn.userData.x||0)+v*(A*6-D[3]*.5),I.forEach((_t,Ot)=>{F.setXYZ(Ot,tt(_t[0]+Wn.userData.x,34)-17,tt(_t[1]-Ah*D[2],13),Z-5-tt(_t[2]+Z,30))}),F.needsUpdate=!0}return n.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,hazirla:_e,kayma:Ko,boyut:M,bolumKur:Gt,tankTak:Hs,get tank(){return pt},get dev(){return St},kamera:s,duragan:Jo,durus:ga,menuKam:Sh,ekran:bh,isin:z,hedefKur:nn,hedefSil:Te,hedefCiz:qe,rayTakim:X,ipTakim:ht,kutuTakim:Qt,takimGit:Rt,sandikKoy:q,sandikSil:gt,devKur:ft,devYik:Nt,parcala:Fe,duman:rt,mermiAl:se,mermiKoy:bt,nisanCiz:pn,izCiz:Fi,yuk:Q,siperTakim:Xo,plakaKoy:ji,kapiKoy:$o,bossKoy:We,bossOn:An,bossDok:dr,bossYik:Oi,altinSac:Ge,ruzgarKoy:Rm,carkKoy:ma,nesneSil:Yo,bariyer:ur,bariyerAc:qo,bariyerSil:Zo,adim:st,ciz:J,olc:T,garajCiz:Ut,resim:ne,geriDon:y,temizle:G,bilgi:()=>({kal:u,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var Xt=function(n){return document.getElementById(n)},Ee=window.CIZ,$n=window.BOSS,ar=Math.PI*2,Jn=Math.random,pf=window.TK_DENE||"",hh=pf+"tk_kayit",lm=pf+"tk_kayit_yedek",cm="tk_ayar";function ko(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{}}}function oa(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function li(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function ys(n,t){if(!t||typeof t!="object")return n;var e=ko();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(li(n[i],1e8),li(t[i],1e8))}),e.bol=Math.max(1,li(n.bol,9999),li(t.bol,9999)),e.gv=Math.max(1,li(n.gv,6),li(t.gv,6)),e.nm=Math.max(li(n.nm,Oo),li(t.nm,Oo)),e.hz=Math.max(li(n.hz,Bo),li(t.hz,Bo)),uh.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(Ee.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(s){/^\d{1,4}$/.test(s)&&(e.yl[s]=Math.max(e.yl[s]||0,li(i[s],3)))})}),$n.SIRA.forEach(function(i){var s=Math.max(li((n.bs||{})[i],9999),li((t.bs||{})[i],9999));s&&(e.bs[i]=s)}),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Oo=12,Bo=10,uh=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"\xDCst\xFCnde u\xE7ar, sana yard\u0131m eder."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],jp=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function hm(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function um(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function or(n){return Math.pow(1.22,n)}function kv(n){return .85*Math.pow(.915,n)}function zs(){return Math.max(0,mt.kz-mt.hc)}function fm(){var n=jp[0],t=null;return jp.forEach(function(e){mt.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var dm=pf+"tk_boss",mt=ys(ys(ko(),ys(ys(ko(),oa(lm)),oa(hh))),{bs:oa(dm)||{},sb:(oa(hh)||{}).sb});function Gs(){try{mt=ys(ys(ko(),oa(hh)),mt);var n=JSON.stringify(mt);localStorage.setItem(hh,n),localStorage.setItem(lm,n),localStorage.setItem(dm,JSON.stringify(mt.bs))}catch{}}var vi=Object.assign({ses:1,muzik:!0},oa(cm)||{});function pm(){try{localStorage.setItem(cm,JSON.stringify(vi))}catch{}}var ze=null,Co,zo,fh,cf,Ov=[0,.28,.6];function Ui(){if(ze){ze.state!=="running"&&ze.resume();return}try{ze=new(window.AudioContext||window.webkitAudioContext)}catch{return}Co=ze.createGain(),Co.connect(ze.destination),zo=ze.createGain(),zo.connect(Co),fh=ze.createGain(),fh.connect(Co),cf=ze.createBuffer(1,ze.sampleRate,ze.sampleRate);for(var n=cf.getChannelData(0),t=0;t<n.length;t++)n[t]=Jn()*2-1;mf()}function mf(){ze&&(Co.gain.setTargetAtTime(Ov[vi.ses],ze.currentTime,.08),zo.gain.setTargetAtTime(vi.muzik?.5:0,ze.currentTime,.15))}function Zn(n,t,e,i,s,r,a){var o=ze.createOscillator(),l=ze.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(r||fh),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(s,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function $i(n,t,e,i,s){var r=ze.createBufferSource(),a=ze.createBiquadFilter(),o=ze.createGain();r.buffer=cf,r.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),r.connect(a),a.connect(o),o.connect(s||fh),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),r.start(n,Jn()*.5),r.stop(n+t+.03)}var Bv={top:function(n){$i(n,.32,.55,900+mt.nm*20),Zn(130-mt.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){$i(n,.06,.14,2200)},roket:function(n){$i(n,.7,.3,1800)},havan:function(n){Zn(90,n,.35,"sine",.7,null,45),$i(n,.2,.3,500)},tik:function(n){Zn(240,n,.09,"square",.1),$i(n,.08,.3,1500)},kir:function(n){$i(n,.22,.55,2600),$i(n+.05,.2,.35,1300),Zn(170,n,.12,"square",.13,null,80)},buyuk:function(n){$i(n,1.1,.7,1500),Zn(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)$i(n+.12+t*.11,.12,.3,2400)},tam:function(n){Zn(880,n,.12,"sine",.2),Zn(1318,n+.08,.2,"sine",.18)},celik:function(n){Zn(620,n,.22,"triangle",.16),Zn(930,n,.16,"sine",.1)},yanlis:function(n){Zn(200,n,.16,"sine",.25)},al:function(n){[196,294,392,587].forEach(function(t,e){Zn(t,n+e*.09,.32,"triangle",.26)}),$i(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){Zn(t,n+e*.13,.3,"triangle",.26),Zn(t/2,n+e*.13,.3,"square",.05)})}};function ln(n){ze&&vi.ses&&ze.state==="running"&&Bv[n](ze.currentTime)}var rn={t:0,a:0,ac:!1,r:null};function zv(n){if(ze){var t=Ee.rng(n*77+5),e=[0,3,5,7,10];rn.m=[];for(var i=0;i<32;i++)rn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);rn.k=[98,110,87,104][n%4],rn.a=0,rn.t=ze.currentTime+.1,rn.ac=!0}}function tm(n,t,e,i){var s=ze.createOscillator(),r=ze.createGain();s.type="triangle",s.frequency.setValueAtTime(n,t),s.connect(r),r.connect(zo),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+e*.4),r.gain.linearRampToValueAtTime(1e-4,t+e),s.start(t),s.stop(t+e+.03)}function Gv(){if(!(!ze||!rn.ac||!vi.muzik||!vi.ses||ze.state!=="running"))for(rn.t<ze.currentTime-.5&&(rn.t=ze.currentTime+.05);rn.t<ze.currentTime+.22;){var n=rn.a,t=rn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(tm(t*2,rn.t,3.6,.05),tm(t*3,rn.t,3.6,.035));var e=rn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&Zn(rn.k*2*Math.pow(2,e/12),rn.t,.24,"triangle",.13,zo),rn.t+=.155,rn.a++}}var mm=Xt("sahne"),ct=Qp(mm,Ee),Ni=1,vs=1,hf="";function gm(){Ni=innerWidth,vs=innerHeight,ct.boyut(Ni,vs),Ln==="garaj"&&wf(1)}function Hv(){return JSON.stringify([mt.gv,mt.nm,mt.sb,mt.sl])}var dh="";function fa(){var n=Hv();return dh!==n&&(dh=n,ct.tankTak({gv:mt.gv,nm:mt.nm,sl:mt.sl,boya:mt.sb})),ct.tank}function gf(n,t,e,i){var s=n+"|"+t+"|"+e;if(hf===s){ct.temizle();return}hf=s,ct.bolumKur(n,t,e,i,$n.tabela(t))}var Ln="menu",P=null,an=0,dn=0,on=1,Vv=42,Qi=26,xf=18,em=7.2,xm=17,_f=4.2,Vn={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},xi=0,ks=0,Io=0,nm=0,yf=3,Kn=0,Do=0,oh=0,wo=0,Ro=0,No=0,Uo=.08,uf=0,lh=0,lr=!1,im=0,sm=0,ha=0,ua=0;var _i=[];function vf(){return ct.kamera.position.clone()}var yi=vf(),ff=vf(),_m=vf();function la(n){return Math.floor((n-1)/3)%Ee.TEMA.length}function Wv(n){return 1+.17*Math.min(n-1,60)}var rm=["kale","cark","gemi","ucak","robot"];function Xv(n){return $n.duraklar(n,Ee.rng)}var Mf={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function Bs(n){var t=-P.sx,e=ct.duragan(t),i=ct.tank.olcu,s=Math.max(vs*.17,96),r=t-n,a=ct.kayma(),o=ct.isin(Ni*.955,s,r,e),l=ct.isin(Ni*.045,s,r,e),c=ym(e),h=ct.isin(Ni/2,c.y0-vs*.012,r,e),d=a?ct.isin(Math.min(Ni*.5,c.x1+Ni*.012),vs*.4,r,e).x:0,f=Math.max(-13,l.x),u=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:u,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,h.y),z:r}}function ym(n){var t=ct.tank.olcu,e=-P.sx,i=ct.yuk(-P.sx),s=1e9,r=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var h=ct.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);s=Math.min(s,h.x),r=Math.max(r,h.x),a=Math.min(a,h.y)})})}),{x0:s,x1:r,y0:a}}function Po(n,t,e){for(var i=ct.duragan(-P.sx),s=ym(i),r=[],a=0,o=[14.5,17.5,20.5].map(Bs);r.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var h=ct.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=h.x,c.ey=h.y,c.er=t*h.k,!(c.ey+c.er*.8>s.y0&&c.ex+c.er*.8>s.x0&&c.ex-c.er*.8<s.x1)&&r.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&r.push(c)}return r}function vm(){var n=P.b,t=P.D[P.di],e=Ee.rng(n*131+P.di*37+3),i=Wv(n),s=[],r=["yuvarlak","kare","kalkan"],a=Ni<vs*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(mt.gv-1)*.035),l;P.gorev=null,P.tip=t,P.duvar=[],P.donen=null,P.dv=0,P.rz=$n.ruzgar(n,P.di,t,Ee.rng),ct.ruzgarKoy(P.rz,-P.sx-ct.tank.olcu.L*.5-2.6,ct.tank.olcu.en+yf+1);function c(nt){return nt=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:r[Math.floor(e()*3)],tip:"dik",faz:e()*ar,sal:0,gel:-s.length*.12,no:"",hiz:1,x:0,y:0,z:0},nt),nt.bx=nt.x,nt.by=nt.y,nt.mhp=nt.hp,ct.hedefKur(nt),s.push(nt),nt}function h(nt,Mt,xt,qt,Zt){var ie=xt*.95;P.duvar.push({plaka:!0,x:nt,w:xt,h:ie,by:Mt,z:qt,g:xt*1.05,hiz:Zt,faz:e()*ar,m:ct.plakaKoy(xt,ie,nt,qt)})}if(t==="dev"){tM(i,e,h);return}if(t==="boss"){Yv(i);return}function d(nt){for(var Mt=Bs(18.5),xt=Math.max(1.15,Math.min(o,(Mt.x1-Mt.x0)/nt/2.3)),qt=2.7+Math.min(1,n*.06),Zt=[],ie=0;ie<nt;ie++){var ce=Mt.x0+xt+(Mt.x1-Mt.x0-2*xt)*(nt<2?.5:ie/(nt-1));c({x:ce,y:xt+.35,z:Mt.z,r:xt}),Zt.push({x:ce,w:xt*2+.4,h:Math.min(3.5,qt*(.85+e()*.25)),z:Mt.z+2.9})}ct.siperTakim(Zt,Mt.z),Zt.forEach(function(xe){xe.y0=0,xe.y1=xe.h,P.duvar.push(xe)})}var f=Math.min(6,4+Math.floor(n/4)),u=Bs(xm),g=(u.x0+u.x1)/2,_=u.x1-u.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var m=[],p=t==="karma"?2.6:u.y1-Math.max(u.y0,.3),y=Math.max(2,Math.min(f,Math.floor(p/1.9))),T=Math.min(o,p/y/2*.98);for(l=0;l<y;l++)m.push(u.y1-T-(p-2*T)*(l/(y-1)));for(l=0;l<f;l++){var M=l%y,R=M+y<f||l>=y,b=l>=y?1:-1;c({tip:"ray",y:m[M],x:R?g+b*_/4:g,z:u.z,r:T,g:(R?_/4:_/2)-T-(R?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}ct.rayTakim(u.x0+.3,u.x1-.3,m,u.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,_/f/2.3),l=0;l<f;l++)c({tip:"ip",x:u.x0+2+(_-4)*((l+.5)/f),y:u.y1,z:u.z,ip:o+1.1+e()*Math.max(.3,u.y1-u.y0-2*o-1.2),hiz:1.1+e()*.3});ct.ipTakim(u.x0+.9,u.x1-.9,u.y1,u.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,_/f/2.15);var x=[];for(l=0;l<f;l++){var w=u.x0+o+(_-2*o)*(f<2?.5:l/(f-1)),k=Math.max(u.y0+o*.9,3);x.push([w,1.9]),c({tip:"cik",x:w,y:.4,z:u.z,yuk:k+e()*Math.max(.2,u.y1-o-k)-.4,hiz:.75+e()*.35,r:o})}ct.kutuTakim(x,u.z)}else if(t==="donen"){var L=Math.min(3.6,_/2-o-.2,(u.y1-u.y0)/2-o*.6),O=n<7?4:5;L<o*1.75&&(o=L/1.75);var H=Math.max(L+o+.4,u.y0+L+o*.6);for(P.donen={x:g,y:H,z:u.z,r:L,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:ct.carkKoy(g,H,u.z,L,O)},l=0;l<O;l++)c({tip:"donen",faz:l*ar/O,x:g,y:H,z:u.z})}else if(t==="araba"){f=n<9?3:4;var Q=[15,18,21,16.5];for(l=0;l<f;l++){var N=Bs(Q[l]),K=(N.x1-N.x0)/2-o-.2;c({tip:"araba",x:(N.x0+N.x1)/2,y:o+1+l%2*1.1,z:N.z,g:K,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,_/f/2.4),l=0;l<f;l++){var it=u.x0+o+(_-2*o)*(l/(f-1)),$=Math.max(u.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,u.y1-2*o-.6));c({x:it,y:$,z:u.z}),h(it,$,o*2.3,u.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,_/f/2.3),l=0;l<f;l++)c({tip:"balon",x:u.x0+o+.3+(_-2*o-.6)*(l/(f-1)),y:Math.max(u.y0,.4)+o*.5,z:u.z-l%2*2,yuk:Math.max(2.4,u.y1-Math.max(u.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var pt=_<11?1:2,j=Math.min(o,1.15),lt=j*2.05;for(l=0;l<pt;l++){var ot=g+(pt<2?0:(l-.5)*_*.52),Gt=Math.max(u.y0+.9,1.2);c({tip:"fici",x:ot,y:Gt,z:u.z,r:.95,hp:i*.4}),[[-lt,.35],[lt,.35],[0,lt*1.12]].forEach(function(nt){c({x:ot+nt[0],y:Gt+nt[1],z:u.z-.4,r:j,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var zt=Math.max(2.9,4.4-n*.06),W=e()*ar,Et=.6+Math.min(.4,n*.01),Lt=_*.62,ee=Math.min(6.4,u.y1*.8),kt=Math.max(1.2,_/2-zt/2-1.6);for([-1,1].forEach(function(nt){P.duvar.push({plaka:!0,yan:!0,x:g,x0:g+nt*(Lt+zt)/2,w:Lt,h:ee,z:u.z+2.4,g:kt,hiz:Et,faz:W,y0:0,y1:ee,m:ct.kapiKoy(Lt,ee,g+nt*(Lt+zt)/2,u.z+2.4,nt)})}),o=Math.min(o,_/9),l=0;l<4;l++)c({x:u.x0+o+.4+(_-2*o-.8)*(l/3),y:Math.max(u.y0,.4)+o+e()*Math.max(.3,Math.min(ee-1.4,u.y1-2*o)-Math.max(u.y0,.4)-o),z:u.z})}else if(t==="kacak")Po(2,o,e).forEach(function(nt){c({tip:"kacak",x:nt.x,y:nt.y,z:nt.z})});else if(t==="renk"){var At=["kirmizi","mavi","sari","yesil"],Fe=At[Math.floor(e()*4)],ae=At.filter(function(nt){return nt!==Fe})[Math.floor(e()*3)];Po(7,o*.96,e).forEach(function(nt,Mt){c({x:nt.x,y:nt.y,z:nt.z,r:o*.96,renk:Mt<4?Fe:ae})}),P.gorev={tur:"renk",renk:Fe}}else if(t==="sira"){for(var me=[];me.length<4;){var ue=1+Math.floor(e()*Math.min(99,12+n*3));me.indexOf(ue)<0&&me.push(ue)}Po(4,o*1.12,e).forEach(function(nt,Mt){c({x:nt.x,y:nt.y,z:nt.z,r:o*1.12,renk:"mavi",no:me[Mt]})}),P.gorev={tur:"sira"}}else if(Po(f,o,e).forEach(function(nt,Mt){var xt=t==="zirh"&&Mt%2===0;c({x:nt.x,y:nt.y,z:nt.z,zirh:xt,hp:xt?i*2.4:i})}),t==="altin"){var rt=Bs(22.5);c({tip:"ray",x:(rt.x0+rt.x1)/2,y:rt.y1-o*.9,z:rt.z,g:(rt.x1-rt.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),ct.rayTakim(rt.x0+.3,rt.x1-.3,[rt.y1-o*.9],rt.z)}n>=20&&!P.gorev&&s.forEach(function(nt,Mt){!nt.zirh&&nt.tip!=="fici"&&nt.tip!=="kacak"&&(Mt+P.di)%3===0&&(nt.zirh=!0,nt.hp=nt.mhp=nt.hp*1.8,ct.hedefSil(nt),ct.hedefKur(nt))}),P.T=s,P.hal="vur";var yt=P.gorev;yn(t==="renk"?"Yaln\u0131z "+Mf[yt.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur."}[t]||(n===1&&!P.di?"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(P.rz?" R\xFCzg\xE2r "+(P.rz>0?"\u25B6":"\u25C0"):""),yt?0:2800)}function Yv(n){var t=Bs(20),e=P.boss&&!P.boss.dus?P.boss:null,i=e||$n.kur(P.b,n,60),s=t.x1-t.x0;i.o=Math.min(.0275,s/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(s-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,P.boss=i,ct.bossKoy(i),P.T=i.H.filter(function(r){return!r.pr||!r.pr.yok}).map(function(r){var a={tip:"boss",q:r,cek:r.cek,r:r.r*i.o*1.08,hp:r.can===void 0?r.hp:r.can,mhp:r.hp,renk:r.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:r.zirh,x:0,y:0,z:i.z+ct.bossOn(i,r)*i.o+.14};return ct.hedefKur(a),a}),P.hal="vur",e||yn(i.Q.cag,2600)}function Sf(n,t,e){var i=P.boss,s=$n.yeri(i,e,n,t);return{x:i.X+(s.x-190)*i.o,y:i.taban+(400-s.y)*i.o}}function qv(n){var t=P.boss,e=n.q.pr,i=t.Q;ct.bossDok(e.no),e.yok=!0;var s=P.T.filter(function(r){return!r.cek}).length;s?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(r){return t.p[r].yok})?yn(i.dus,2400):yn("Par\xE7a koptu! Kalan: "+s,1500):(t.asama=2,t.kt=0,ln("celik"),yn("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function Zv(n){var t=P.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,ct.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),ct.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),yn(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function Kv(){var n=P.boss,t=Sf(190,200),e=!mt.bs[n.id],i=$n.odul(P.b,e);n.dus=1,ct.bossYik(),P.at.forEach(function(r){ct.sandikSil(r.m)}),P.at=[],ln("buyuk"),mt.bs[n.id]=(mt.bs[n.id]||0)+1,P.odul=i,P.ilk=e,hr(i);for(var s=0;s<9;s++)ct.duman(t.x+(Jn()-.5)*330*n.o,t.y+(Jn()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);ct.altinSac(t.x,t.y,n.z+2),da(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),bf(),yn(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function Jv(n){var t=P.boss;if(t){if(P.hal==="vur"&&!t.dus&&($n.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-P.b*.05)+Jn()*1.2;var e=Sf(t.Q.at[0],t.Q.at[1]),i=2.3,s=8,r=(Jn()-.5)*4,a=-dn-ct.tank.olcu.L*.3,o=t.z+2.2,l=ct.sandikKoy(e.x,o,1.3);ln("roket"),P.at.push({m:l,x:e.x,y:e.y,z:o,vx:(r-e.x)/i,vy:(1.4+ct.yuk(a)-e.y)/i+s*i/2,vz:(a-o)/i,yc:s,a:0,r:.95}),P.atS||(P.atS=1,yn("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}for(var c=P.at.length-1;c>=0;c--){var h=P.at[c];h.vy-=h.yc*n,h.x+=h.vx*n,h.y+=h.vy*n,h.z+=h.vz*n,h.a+=n*1.2,h.m.position.set(h.x,h.y,h.z),h.m.rotation.set(h.a,.5,h.a*.6),h.y<ct.yuk(h.z)+(Math.abs(h.x-xi)<ct.tank.olcu.en&&h.z>-dn-ct.tank.olcu.L*.6?ct.tank.olcu.yuk*.8:.5)&&(Mm(h),ln("kir"),P.at.splice(c,1))}}}function Mm(n){ct.sandikSil(n.m),ct.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),ct.duman(n.x,n.y,n.z,2,1.1)}function $v(n,t,e,i){for(var s=0;s<P.at.length;s++){var r=P.at[s],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((r.x-t)*a+(r.y-e)*o+(r.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-r.x,e+o*c-r.y,i+l*c-r.z)<r.r+n.r){var h=6+Math.min(24,Math.floor(P.b/2));return P.at.splice(s,1),Mm(r),ln("kir"),hr(h),da(r.x,r.y+1,r.z,"Havada! +"+h,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&P.isabet++),!0}}return!1}function Qv(n){ln("buyuk"),ct.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),ct.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),P.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&Lo(t,1e6,!1,!1)}),yn("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function jv(n){var t=Po(6,n.r,Jn).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!P.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function tM(n,t,e){var i=rm[(P.b-1)%rm.length],s=Ee.DEV[i],r=Bs(19),a=s.don?344:400,o=Math.max(0,r.y0-.7),l=Math.min(.0285,(r.x1-r.x0)/(s.asili?450:392),(r.y1+(s.asili?2.4:.5)-o)/(s.asili?440:a));s.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(r.x0+r.x1)/2,h=ct.devKur(i,l,c,o,r.z);P.dev={tip:i,o:l,x:c,y:o,z:r.z,don:s.don,asili:s.asili,aci:0,dus:0,pv:s.don?172:200},P.T=s.P.map(function(d,f){var u=f===s.P.length-1,g={tip:"dev",son:u,kilit:u,px:d[0],py:d[1],r:d[2]*l*1.06,hp:u?n*3.2:n*1.5,mhp:u?n*3.2:n*1.5,renk:u?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!u&&P.b>5&&f%2===0,x:0,y:0,z:r.z+h+.25};return ct.hedefKur(g),g}),P.b>=3&&e(c,o+250*l,128*l,r.z+h+2.6,.8+Math.min(.6,P.b*.03)),P.hal="vur",yn(s.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function eM(n,t){var e=P.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,s=(n.py-e.pv)*e.o,r=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-s*r,n.y=e.y+(400-e.pv)*e.o-(i*r+s*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=P.boss,l=n.q,c=Sf(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var h=an*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){h=(an*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,h*9,(1-h)*9)),n.x=n.bx+Math.sin(an*.8+n.faz*9)*.3,n.y=n.by+h*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=P.donen,f=an*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(h)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(h)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var u=Math.max(0,Math.min(1,.5+Math.sin(h)*1.15));u=u*u*(3-2*u),n.c=u,n.y=n.by+u*n.yuk,n.x=n.bx,n.vur=u>.35}else n.x=n.bx,n.y=n.by}function cr(n){if(!n.vur||n.hp<=0)return!1;var t=P.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,P.T.map(function(e){return e.no})):!0}var nM={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function Lo(n,t,e,i){return n.kilit?(ln("celik"),n.sal=.5,i&&yn("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1):n.cek&&!n.vur?(ln("celik"),i&&yn("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1):cr(n)?(n.hp-=n.tip==="kacak"?n.mhp*(t<or(mt.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,P.hasar+=t,e&&i&&(P.tam++,mt.tm++,da(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),ln("tam"),hr(1)),n.hp<=.001?(iM(n),!0):(ln("tik"),ct.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&Zv(n),n.tip==="kacak"&&t>=or(mt.nm)*.8&&jv(n),!0)):(n.sal=1,i&&(ln("yanlis"),P.gorev&&yn(P.gorev.tur==="renk"?"Yaln\u0131z "+Mf[P.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1)}function hr(n){P.para+=n,mt.kz+=n}function iM(n){n.hp=0,P.T.splice(P.T.indexOf(n),1),mt.th++,P.kirik++,ln("kir");var t=P.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(hr(e),da(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),ct.hedefSil(n),ct.parcala(n.x,n.y,n.z+.2,n.r,nM[n.renk],n.son?14:18,1),ct.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&Qv(n),P.hal==="vur")if(n.tip==="boss")n.cek?Kv():qv(n);else if(n.tip==="dev"){if(n.son)sM();else if(P.T.length===1){var i=P.T[0];i.kilit=!1,ln("celik"),ct.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),yn("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else P.T.some(function(s){return s.tip!=="fici"&&(!P.gorev||P.gorev.tur!=="renk"||s.renk===P.gorev.renk)})||bf()}function sM(){var n=P.dev;n.dus=1,ln("buyuk"),ct.devYik();for(var t=0;t<9;t++)ct.duman(n.x+(Jn()-.5)*330*n.o,n.y+Jn()*Jn()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);bf(),yn(Ee.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function bf(){P.T.forEach(function(n){n.git=1}),P.gidenler=P.T,P.T=[],P.hal="bitti",P.bek=P.tip==="boss"?3.8:P.tip==="dev"?3:1.5,lr=!1,ct.nisanCiz(null),ct.takimGit(),P.tip!=="dev"&&P.tip!=="boss"&&yn(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][P.di%4],1200),Gs()}var _h=[],rM=0;for(of=0;of<8;of++)ah=document.createElement("div"),ah.className="uc",document.body.appendChild(ah),_h.push({e:ah,om:0});var ah,of;function da(n,t,e,i,s,r){var a=_h[rM++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=s,a.e.style.fontSize=r?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function aM(n){_h.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||Ln!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=ct.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function yh(){var n=ct.tank;return n.ucu(yi),n.mili(ff),_m.copy(yi).sub(ff).normalize()}function oM(){var n=yh(),t=yi;_i.push({t:"top",g:ct.mermiAl(mt.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*Qi,vy:n.y*Qi,vz:n.z*Qi,r:.2+mt.gv*.05,h:or(mt.nm)*(mt.sl.ry?1.3:1),del:!!mt.sl.ry,v:[],om:4.5,is:0,iz:[],say0:P.hal==="vur"}),P.sonAt=an,P.hal==="vur"&&P.atis++,uf=.32,lh=kv(mt.hz),ct.duman(t.x,t.y,t.z-.2,4,.5+mt.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),ln("top")}function lM(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function cM(){for(var n=yh(),t=yi.x,e=yi.y,i=yi.z,s=n.x*Qi,r=n.y*Qi,a=n.z*Qi,o=[],l=lM(P.b),c=0;c<l&&o.length<180;){for(var h=0;h<3;h++){var d=i,f=e,u=t;if(r-=xf/60,s+=P.rz*_f/60,t+=s/60,e+=r/60,i+=a/60,c+=1/60,e<ct.yuk(i)||Ef(u,f,d,t,e,i))return o}o.push(t,e,i)}return o}function Ef(n,t,e,i,s,r){var a=P.duvar;if(P.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||r>l.z||e===r)){var c=(e-l.z)/(e-r),h=n+(i-n)*c,d=t+(s-t)*c;if(Math.abs(h-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function hM(n){if(P.seri=(P.seri||0)+1,P.seri%3===0){var t=Math.min(8,P.seri/3+1);hr(t),da(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+P.seri+"! +"+t,"#F7DF93",!0)}}function ph(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function Tf(n,t,e){var i=P.T.filter(cr);return i.sort(function(s,r){return ph(s,n,t,e)-ph(r,n,t,e)}),i}function uM(){if(!(!mt.sl.rk||ha>0||!P||P.hal!=="vur")){var n=Tf(0,2,-dn-xm);if(n.length){ha=9,ln("roket");for(var t=0;t<4;t++){var e=ct.tank.rkUcu(yi),i=t%2?1:-1;_i.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:or(mt.nm)*1.2,r:.3,om:4})}}}}function fM(){if(!(!mt.sl.hv||ua>0||!P||P.hal!=="vur")){var n=P.T.filter(cr);if(n.length){var t=null,e=-1;n.forEach(function(s){var r=n.filter(function(a){return ph(s,a.x,a.y,a.z)<4.6}).length;r>e&&(e=r,t=s)}),ua=12,ln("havan");var i=ct.tank.hvUcu(yi);ct.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),_i.push({t:"hv",g:ct.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:or(mt.nm)*2,r:.4})}}}function dM(n,t,e,i){var s=null,r=2;return P.T.forEach(function(a){if(!(a.gel<.3||a.cek&&P.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!cr(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(P.tip==="siper"||P.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&r>1){r=1,s=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=r)){var h=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(h-a.x,d-a.y);f<a.r+n.r*.6&&(r=c,s=a,n.dx=f,n.cx=h,n.cy=d)}}}}),s}function pM(n){for(var t=_i.length-1;t>=0;t--){var e=_i[t],i=e.x,s=e.y,r=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr"&&(e.vy-=xf*n,e.vx+=P.rz*_f*n),e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),P.at.length&&$v(e,i,s,r)){e.g&&(e.g.visible=!1),_i.splice(t,1);continue}var o=P.hal==="vur"&&dM(e,i,s,r);if(o)if(e.t==="top"){var l=e.dx<o.r*.2,c=cr(o)||o.cek;Lo(o,e.h,l,!0)&&!e.say&&(e.say=1,e.say0&&P.isabet++,hM(o)),e.del||!c?e.v.push(o):a=!0}else Lo(o,e.h,!1,!1),a=!0;if(!a&&e.t!=="dr"){var h=Ef(i,s,r,e.x,e.y,e.z);h&&(a=!0,e.t==="top"&&(ln(h.plaka?"celik":"tik"),ct.parcala(e.x,e.y,h.z+.4,.5,h.plaka?"#8b939a":"#cbb58a",5,.7),ct.duman(e.x,e.y,h.z+.5,3,.8),!h.plaka&&(P.dv=(P.dv||0)+1)%4===0&&yn("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,ct.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var d=ct.yuk(e.z);e.y<d+.1&&(a=!0,e.t==="top"&&ct.duman(e.x,d+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(P.seri=0),P.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=ct.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=Tf(e.x,e.y,e.z)[0]),e.he){var f=e.he.x-e.x,u=e.he.y-e.y,g=e.he.z+.2-e.z,_=Math.hypot(f,u,g)||1,m=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(f/_*21-e.vx)*m,e.vy+=(u/_*21-e.vy)*m,e.vz+=(g/_*21-e.vz)*m,_<e.he.r*.8+.3&&(ct.duman(e.x,e.y,e.z,3,1.2,11579046),Lo(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,ct.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||P.hal!=="vur")&&(a=!0)}else e.p+=n/1.15,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*5.5,e.vx=e.x-i,e.vy=e.y-s,e.vz=e.z-r,e.p>=1&&(a=!0,ct.duman(e.x,e.y,e.z+.5,6,2.4,11051670),ln("buyuk"),P.T.slice().forEach(function(p){P.hal==="vur"&&cr(p)&&ph(p,e.x,e.y,e.z)<4.6&&Lo(p,e.h,!1,!1)}));a?(e.g&&(e.g.visible=!1),_i.splice(t,1)):ct.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+mt.gv*.14:1)}}function Sm(){_i.forEach(function(n){n.g&&(n.g.visible=!1)}),_i=[]}function mM(n,t){var e=Ee.rng(n*577+29),i=[],s=[],r=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){s.push(a?s[a-1]+Vv:30);var c=s[a]+6,h=a?s[a-1]+26:7;for(l=c;l-h>6;)o=Math.min(l-h,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*r*(.62+e()*.38)}),l-=o+e()*1.5}return{X:s,T:i}}function vh(n){P&&Af(),fa();var t=Xv(n),e=mM(n,t.length);dn=0,Kn=0,Do=0,oh=0,xi=ks=Io=0,hf="",gf(la(n),n,e.X[t.length-1],e.T),P={b:n,D:t,at:[],rz:0,X:e.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:e.X[0]},_i=[],ha=ua=0,No=0,Uo=.16,Df(),lr=!1,Mi("oyun"),zv(n),bm(),yn(n===1?"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":$n.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+Ee.TEMA[la(n)].ad,3200)}function Af(){Sm(),ct.temizle(),ct.ruzgarKoy(0),ct.nisanCiz(null),ct.izCiz(null),ct.bariyerSil()}function bm(){(P.gidenler||[]).forEach(ct.hedefSil),P.duvar.forEach(function(l){l.m&&ct.nesneSil(l.m)}),P.donen&&ct.nesneSil(P.donen.g),P.duvar=[],P.donen=null,P.hal="git",P.di++,P.sx=P.X[P.di],P.gidenler=null,P.dev=null,P.gorev=null,P.iz=null,If(),P.sn.forEach(function(l){ct.sandikSil(l.m)});var n=Ee.rng(P.b*71+P.di*13),t=P.di?P.X[P.di-1]+8:8,e=P.sx-3,i=3+Math.floor(n()*2);P.sn=[];for(var s=0;s<i;s++){var r=1+Math.floor(n()*3)*.16,a=(n()-.5)*(P.b<3?2.2:5.4),o=-(t+(e-t)*((s+.2+n()*.6)/i));P.sn.push({x:a,z:o,s:r,m:ct.sandikKoy(a,o,r)})}P.bar=0,ct.bariyer(-P.sx-ct.tank.olcu.L*.5-1.1,ct.tank.olcu.en+yf+.3),ct.bariyerAc(0)}function gM(n){an+=n,uf*=Math.exp(-n*9),lh=Math.max(0,lh-n),ha=Math.max(0,ha-n),ua=Math.max(0,ua-n);var t=ct.tank,e=t.olcu;P.gidenler&&P.gidenler.forEach(function(M){M.git=Math.max(0,M.git-n*1.3)});var i=(Vn.ileri?em:0)-(Vn.geri?em*.7:0);Kn+=Math.max(-26*n,Math.min(26*n,i-Kn));var s=Math.max(0,P.di?P.X[P.di-1]-2:0,P.sx-26),r=dn+Kn*n;r>P.sx&&(r=Math.max(dn>P.sx?dn:P.sx,Math.min(r,P.sx)),Kn>0&&(Kn=0),Vn.ileri&&P.hal==="vur"&&!(P.uyT>0)&&(P.uyT!==void 0&&yn("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),P.uyT=5)),r<s&&(r=Math.max(r,Math.min(dn,s)),Kn<0&&(Kn=0)),P.uyT&&(P.uyT=Math.max(0,P.uyT-n)),dn=r,ks+=Math.max(-17*n,Math.min(17*n,((Vn.ksag?1:0)-(Vn.ksol?1:0))*4.6-ks)),xi+=ks*n;var a=Ni<vs?2.1:yf;Math.abs(xi)>a&&(xi=a*Math.sign(xi),ks=0),Io+=(-ks*.055-Io)*(1-Math.exp(-n*6)),nm+=(Math.abs(Kn)>.3?Kn:Math.abs(ks)*.6)*n;var o=e.L*.42,l=ct.yuk(-dn-o),c=ct.yuk(-dn+o);oh+=(Math.max((l+c)/2,ct.yuk(-dn)-.06)-oh)*(1-Math.exp(-n*20)),Do+=(Math.atan2(l-c,2*o)-Do)*(1-Math.exp(-n*6)),Math.abs(Kn)+Math.abs(ks)>2&&Jn()<n*7&&ct.duman(xi+(Jn()<.5?-1:1)*e.en*.8,ct.yuk(-dn+e.L*.5)+.25,-dn+e.L*.5*(Kn<0?-1:1),1,.9,0,0,.2,1,.3);var h=(Vn.yuk?1:0)-(Vn.asa?1:0),d=(Vn.sag?1:0)-(Vn.sol?1:0);if(h!==P.ny&&(P.ny=h,Ro=0),d!==P.nx&&(P.nx=d,wo=0),h?(Ro=Math.min(1,Ro+n*1.8),Uo=Math.max(-.2,Math.min(1.46,Uo+h*n*(.17+Ro*.95)))):Ro=0,d?(wo=Math.min(1,wo+n*1.8),No=Math.max(-1.15,Math.min(1.15,No+d*n*(.17+wo*1.05)))):wo=0,P.sn=P.sn.filter(function(M){if(Math.abs(-dn-M.z)<e.L*.52+M.s*.5&&Math.abs(M.x-xi)<e.en+M.s*.45){var R=ct.yuk(M.z);return ct.sandikSil(M.m),ct.parcala(M.x,R+M.s*.5,M.z,M.s*.8,"#D2A566",14,.9),ct.duman(M.x,R+.5,M.z,3,1.1),ln("kir"),hr(1),da(M.x,R+2+e.yuk,M.z,"+1","#F7DF93",!0),!1}return!0}),P.hal==="git"){var f=P.sx-dn;(f<.6||f<9&&Math.abs(Kn)<.6)&&vm()}else if(P.hal==="bitti"&&(P.bek-=n)<=0)if(P.di+1<P.D.length)bm();else{xM();return}if(P.bar+=((P.hal==="bitti"?1:0)-P.bar)*(1-Math.exp(-n*4)),ct.bariyerAc(P.bar),P.dev&&!P.dev.dus){var u=P.dev;u.don?u.aci+=n*.32:u.tip==="gemi"?u.aci=Math.sin(an*.9)*.045:u.asili&&(u.aci=Math.sin(an*.8)*.06)}Jv(n),P.T.slice().forEach(function(M){eM(M,n)});var g=P.hal==="bitti"?Math.min(1,Math.max(0,P.bek/1.5)):1;if(P.gd=P.hal==="vur"?Math.min(1,(P.gd||0)+n*1.1):P.hal==="git"?0:g,P.duvar.forEach(function(M){M.yan?(M.x=M.x0+Math.sin(an*M.hiz+M.faz)*M.g,M.m.position.x=M.x,M.m.position.y=-(1-P.gd)*9):M.plaka&&(M.y=M.by+Math.sin(an*M.hiz+M.faz)*M.g,M.y0=M.y-M.h/2,M.y1=M.y+M.h/2,M.m.userData.p.position.y=Math.max(M.h/2,M.y),M.m.position.y=-(1-P.gd)*11)}),P.donen&&(P.donen.g.userData.d.rotation.z=an*P.donen.h,P.donen.g.position.y=-(1-P.gd)*11),t.kule.rotation.y=-No-Io,t.namlu.rotation.z=Uo,t.kok.position.set(xi,oh,-dn),t.kok.rotation.set(Do,Io,0),t.guncelle(nm,uf,an),ct.durus(ct.kamera,-dn,0,xi*(Ni<vs?.45:.75)),(Vn.ates||lr)&&lh<=0&&(oM(),lr=!1),mt.sl.mk&&Vn.ates&&(im-=n)<0){im=.15;var _=yh(),m=t.mkUcu(ff);_.x+=(Jn()-.5)*.06,_.y+=(Jn()-.5)*.06,_i.push({t:"mk",g:ct.mermiAl("mk"),x:m.x,y:m.y,z:m.z,vx:_.x*Qi,vy:_.y*Qi,vz:_.z*Qi,r:.1,h:or(mt.nm)*.09,om:3}),ln("mk")}if(mt.sl.dr&&P.hal==="vur"&&(sm-=n)<0&&an-P.sonAt<5){t.kok.updateMatrixWorld(!0);var p=t.drUcu(yi),y=Tf(p.x,p.y,p.z);if(y.length){sm=2.2;var T=_m.set(y[0].x-p.x,y[0].y-p.y,y[0].z-p.z).normalize();_i.push({t:"dr",g:ct.mermiAl("dr"),x:p.x,y:p.y,z:p.z,vx:T.x*60,vy:T.y*60,vz:T.z*60,r:.15,h:or(mt.nm)*.55,om:1})}}pM(n),ct.adim(n,P.dev?P.dev.aci:0,P.rz)}function xM(){var n=P.atis?P.isabet/P.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(P.b,40));hr(e),mt.yl[P.b]=Math.max(mt.yl[P.b]||0,t),P.b>=mt.bol&&(mt.bol=P.b+1),on=Math.min(mt.bol,P.b+1),Gs(),ln("bitis"),rn.ac=!1,Xt("sBas").textContent=P.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+P.b+" tamam!",Xt("sYil").innerHTML="";for(var i=0;i<3;i++){var s=Ee.tuval(128,128),r=s.getContext("2d");r.translate(64,66),_M(r,54,i<t),Xt("sYil").appendChild(s)}Xt("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+P.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+P.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(P.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(P.ilk?" ve kupa":"")+"</td><td>+"+P.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+P.para+"</td></tr>";var a=Em();Xt("sNot").textContent=a?"Garajda alabilece\u011Fin yeni par\xE7a var: "+a+"!":"R\xFCtben: "+fm().ad,Xt("sGaraj").className=a?"al":"",Xt("sDevam").textContent=$n.bossMu(P.b+1)?"Boss b\xF6l\xFCm\xFC!":"B\xF6l\xFCm "+(P.b+1),Mi("sonuc"),mh()}function Em(){var n=zs();if(mt.gv<6&&n>=Ee.GOVDE[mt.gv+1].p)return Ee.GOVDE[mt.gv+1].ad+" g\xF6vde";var t=uh.filter(function(e){return!mt.sl[e.id]&&mt.gv>=e.gv&&n>=e.p})[0];return t?t.ad:mt.nm<Oo&&n>=hm(mt.nm)?"g\xFC\xE7l\xFC namlu":mt.hz<Bo&&n>=um(mt.hz)?"h\u0131zl\u0131 doldurma":""}function _M(n,t,e){n.beginPath();for(var i=0;i<10;i++){var s=-Math.PI/2+i*Math.PI/5,r=i%2?t*.45:t;i?n.lineTo(Math.cos(s)*r,Math.sin(s)*r):n.moveTo(Math.cos(s)*r,Math.sin(s)*r)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function yM(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,ar),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,ar),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var s=0;s<10;s++){var r=-Math.PI/2+s*Math.PI/5,a=s%2?i*.25:i*.56;s?n.lineTo(Math.cos(r)*a,Math.sin(r)*a):n.moveTo(Math.cos(r)*a,Math.sin(r)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var lf="";function mh(){if(P&&(lf=""),Ln==="menu"||!P){var n=fa();!P&&lf!==la(on)+"|"+on&&(lf=la(on)+"|"+on,gf(la(on),on,60)),dn=0,xi=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(an*.4)*.12,n.namlu.rotation.z=.12+Math.sin(an*.5)*.04,n.guncelle(0,0,an),ct.menuKam(0,an),window.__CIZME||ct.ciz(0);return}P.T.concat(P.gidenler||[]).forEach(function(t){ct.hedefCiz(t,an)}),ct.nisanCiz(P.hal==="vur"?cM():null),ct.izCiz(P.hal==="vur"?P.iz:null),window.__CIZME||ct.ciz(-dn)}function df(){var n=P.b!==1||P.di?"":P.hal==="git"?"bIleri":P.hal==="vur"&&!P.atis?"bAtes":"";n!==df.h&&(df.h=n,["bIleri","bAtes"].forEach(function(t){Xt(t).classList.toggle("goster",t===n)}))}var ch=1;function wf(n){var t=Xt("gtank"),e=t.clientWidth,i=t.clientHeight,s=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*s)||n)&&(t.width=Math.round(e*s),t.height=Math.round(i*s));var r=fa();ch+=(1-ch)*.07,r.kule.rotation.y=Math.sin(an*.35)*.2,r.namlu.rotation.z=.1,r.guncelle(0,0,an),window.__CIZME||ct.garajCiz(t,r,.85+an*.22,2.4+r.olcu.yuk*.7,0,ch)}}function aa(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=Ee.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var s=document.createElement("b");if(s.textContent=n.ad,t.appendChild(s),n.kd){var r=document.createElement("div");r.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),r.appendChild(o)}t.appendChild(r)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):zs()<n.p?(c.textContent=n.p-zs()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p+" alt\u0131na al",c.onclick=function(){zs()<n.p||(mt.hc+=n.p,n.al(),Gs(),Ui(),ln("al"),Rf())}),t.appendChild(c),t}function am(n,t){return function(e){ct.resim(e,Object.assign({gv:t,nm:mt.nm,boya:mt.sb},n))}}var Fo={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=Ee.celik(n,-18,18),Ee.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=Ee.dik(n,-40,40,Ee.BOYA.orman.r.slice(0,3)),Ee.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",Ee.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",Ee.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=Ee.celik(n,-110,0),Ee.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,ar),n.fill()},dr:function(n){Ee.tankDron(n,0,12,2.6)},ry:function(n){n.rotate(-.12),n.fillStyle=Ee.celik(n,-17,17),Ee.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)Ee.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",Ee.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=Ee.celik(n,-17,17),Ee.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=Ee.BOYA[mt.sb].r[1],Ee.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",Ee.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",Ee.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function Rf(){Xt("gPara").textContent=zs();var n=Xt("gliste");n.innerHTML="";function t(r){var a=document.createElement("h3");a.textContent=r,n.appendChild(a);var o=document.createElement("div");return o.className="gr",n.appendChild(o),o}var e=t("Tank\u0131n\u0131 b\xFCy\xFCt"),i=mt.gv<6?mt.gv+1:6,s=uh.filter(function(r){return r.gv===i})[0];e.appendChild(aa({id:"gv",ad:mt.gv<6?Ee.GOVDE[i].ad+" g\xF6vde":"Titan g\xF6vde",kd:[mt.gv,6],y:mt.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(s?s.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:am({},i),p:Ee.GOVDE[i].p,bitti:mt.gv>=6?"En b\xFCy\xFCk!":"",al:function(){ch=Ee.GOVDE[mt.gv].s/Ee.GOVDE[mt.gv+1].s,mt.gv++}})),e.appendChild(aa({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[mt.nm,Oo],y:mt.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:Fo.nm,p:hm(mt.nm),bitti:mt.nm>=Oo?"En g\xFC\xE7l\xFC!":"",al:function(){mt.nm++}})),e.appendChild(aa({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[mt.hz,Bo],y:"Tank daha s\u0131k ate\u015F eder.",ciz:Fo.hz,p:um(mt.hz),bitti:mt.hz>=Bo?"En h\u0131zl\u0131!":"",al:function(){mt.hz++}})),e=t("Yeni silahlar"),uh.forEach(function(r){e.appendChild(aa({id:r.id,ad:r.ad,y:r.y,ciz:Fo[r.id],p:r.p,var:mt.sl[r.id],bitti:mt.sl[r.id]?"Tak\u0131l\u0131":"",kilit:mt.gv<r.gv?"\xD6nce "+Ee.GOVDE[r.gv].ad+" g\xF6vde":"",al:function(){mt.sl[r.id]=1}}))}),e=t("Boss kupalar\u0131"),$n.SIRA.forEach(function(r,a){var o=mt.bs[r]||0;e.appendChild(aa({id:"k_"+r,ad:$n.B[r].ad,y:o?o+" kez y\u0131kt\u0131n.":a*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(l){l.scale(.36,.36),l.translate(-190,-200),o||(l.globalAlpha=.28),$n.ciz(l,r)},var:o,bitti:o?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(Ee.BOYA).forEach(function(r){var a=Ee.BOYA[r];e.appendChild(aa({id:"b_"+r,ad:a.ad,ciz:am({boya:r},mt.gv),p:a.p,var:mt.sb===r,bitti:mt.by[r]?mt.sb===r?"Se\xE7ili":"Se\xE7":"",tikla:mt.by[r]&&mt.sb!==r?function(){mt.sb=r,Gs(),Rf()}:null,al:function(){mt.by[r]=1,mt.sb=r}}))})}function Mi(n){var t=Ln;Ln=n,["menu","garaj","sonuc","ayarlar"].forEach(function(i){Xt(i).classList.toggle("acik",i===n)});var e=n==="oyun";gh(),Xt("hud").style.display=e?"flex":"none",Xt("tus").style.display=e?"flex":"none",e||(Df(),_h.forEach(function(i){i.om=0,i.e.style.opacity=0}),lr=!1,Xt("mesaj").style.opacity=0),mm.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&(ct.geriDon(),P&&ct.tank&&mh()),n==="menu"&&(Cf(),rn.ac=!1),n==="garaj"&&(Rf(),Xt("garaj").scrollTop=0,wf(1),rn.ac=!1),n==="ayarlar"&&Pf(),e&&(Xt("bRk").style.display=mt.sl.rk?"inline-block":"none",Xt("bHv").style.display=mt.sl.hv?"inline-block":"none",If())}function Cf(){on=Math.max(1,Math.min(mt.bol,on));var n=fm();Xt("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-mt.th)+" tahta sonra "+n.sonra[1]:""),Xt("mPara").textContent=zs();var t=mt.yl[on]||0;Xt("mBol").innerHTML=($n.bossMu(on)?"Boss "+on:"B\xF6l\xFCm "+on)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",Xt("bg").disabled=on<=1,Xt("bi").disabled=on>=mt.bol,Xt("garaja").className=Em()?"al":""}function If(){if(P){Xt("hPara").textContent=zs(),Xt("hBol").textContent="B\xF6l\xFCm "+P.b;var n=P.D.map(function(t,e){return'<i class="'+(e===P.D.length-1?t==="boss"?"son boss ":"son ":"")+(e<P.di||e===P.di&&P.hal==="bitti"?"ok":e===P.di?"su":"")+'"></i>'}).join(" ");Xt("durak")._h!==n&&(Xt("durak")._h=n,Xt("durak").innerHTML=n),Xt("bRk").lastChild.style.height=ha/9*100+"%",Xt("bHv").lastChild.style.height=ua/12*100+"%",gh()}}function gh(){var n=P&&P.boss,t=!!(n&&P.hal==="vur"&&Ln==="oyun"&&!n.dus);if(gh.a!==t&&(gh.a=t,Xt("boss").style.display=t?"block":"none",Xt("mesaj").classList.toggle("alt",t),t&&(Xt("boss").firstChild.textContent=n.ad)),t){var e=P.T.reduce(function(i,s){return i+Math.max(0,s.hp)},0);Xt("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var Tm=0;function yn(n,t){Xt("mesaj").firstChild.textContent=n,Xt("mesaj").style.opacity=1,Tm=t?t/1e3:1e9}function Pf(){Xt("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][vi.ses],Xt("aMuz").textContent="M\xFCzik: "+(vi.muzik?"A\xE7\u0131k":"Kapal\u0131"),Xt("kNot").textContent="",Xt("kod").value=""}Xt("basla").onclick=function(){Ui(),vh(on)};Xt("garaja").onclick=function(){Ui(),Go="menu",Mi("garaj")};Xt("ayara").onclick=function(){Mi("ayarlar")};Xt("bg").onclick=function(){on--,Cf()};Xt("bi").onclick=function(){on++,Cf()};var Go="menu";Xt("gGeri").onclick=function(){Go==="mola"?Lf():(Af(),P=null,Mi("menu"))};Xt("gOyna").onclick=function(){Ui(),Go==="mola"?Lf():vh(on)};Xt("sDevam").onclick=function(){Ui(),vh(on)};Xt("sGaraj").onclick=function(){Go="menu",Mi("garaj")};Xt("sMenu").onclick=function(){Af(),P=null,Mi("menu")};function Lf(){var n=dh;fa(),Mi("oyun"),n!==dh&&P.hal==="vur"&&Am(),ze&&(rn.ac=!0),P.gorev&&yn(P.gorev.tur==="renk"?"Yaln\u0131z "+Mf[P.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return Ln==="oyun"},dur:function(){Gs(),rn.ac=!1,Mi("mola")},devam:function(){Ui(),Lf()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{ad:"Garaja git",yap:function(){Ui(),Go="mola",Mi("garaj")}}]};Xt("aSes").onclick=function(){vi.ses=(vi.ses+1)%3,pm(),Ui(),mf(),Pf(),ln("tam")};Xt("aMuz").onclick=function(){vi.muzik=!vi.muzik,pm(),mf(),Pf()};Xt("aGeri").onclick=function(){Mi("menu")};Xt("kGoster").onclick=function(){Xt("kod").value="TK1-"+btoa(JSON.stringify(mt)),Xt("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";Xt("kNot").textContent=n;try{navigator.clipboard.writeText(Xt("kod").value).then(function(){Xt("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};Xt("kYukle").onclick=function(){try{var n=Xt("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;mt=ys(mt,t),Gs(),on=mt.bol,Xt("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{Xt("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",uM],["bHv",fM]].forEach(function(n){Xt(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),Ui(),n[1]()})});(function(){var n=Xt("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),Fo.rk(n),n=Xt("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),Fo.hv(n),document.querySelectorAll("[data-altin]").forEach(function(t){yM(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Os={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},_s={};function ca(){Object.keys(Os).forEach(function(n){Vn[Os[n]]=Mh[Os[n]]?1:0}),Object.keys(_s).forEach(function(n){_s[n]&&(Vn[Os[_s[n]]]=1)}),Object.keys(Os).forEach(function(n){Xt(n).classList.toggle("bas",!!Vn[Os[n]])})}function Df(){_s={},Mh={},ca()}var Mh={};Object.keys(Os).forEach(function(n){var t=Xt(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),Ui();try{t.setPointerCapture(e.pointerId)}catch{}_s[e.pointerId]=n,n==="bAtes"&&(lr=!0),ca()}),t.addEventListener("pointermove",function(e){if(e.pointerId in _s){var i=document.elementFromPoint(e.clientX,e.clientY),s=i&&i.closest?i.closest("button"):null;s=s&&Os[s.id]?s.id:null,s!==_s[e.pointerId]&&(_s[e.pointerId]=s,ca())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete _s[i.pointerId],ca()})})});var xh={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){Ln!=="oyun"||!xh[n.key]||(n.preventDefault(),!n.repeat&&(Ui(),Mh[xh[n.key]]=1,n.key===" "&&(lr=!0),ca()))});addEventListener("keyup",function(n){xh[n.key]&&(delete Mh[xh[n.key]],ca())});addEventListener("blur",Df);document.addEventListener("touchmove",function(n){Ln==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(Gs(),ze&&ze.suspend()):ze&&Ln!=="mola"&&ze.resume()});addEventListener("pagehide",Gs);function Am(){var n=P.hal;Sm(),ct.temizle(),P.at=[],P.iz=null,P.duvar=[],P.donen=null,P.sn.forEach(function(t){t.m=ct.sandikKoy(t.x,t.z,t.s)}),n==="vur"&&vm()}addEventListener("resize",function(){gm(),P&&P.hal==="vur"&&Am()});window.CIKIS_GIZLE=function(){return Ln==="oyun"||Ln==="garaj"};var om=0;function wm(n){if(requestAnimationFrame(wm),!window.__DUR){var t=Math.min(.05,(n-om)/1e3||0);om=n,Nf(t)}}function Nf(n){if(Ln==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&Ln==="oyun";e++)gM(n/t);If(),Ln==="oyun"&&df(),(Tm-=n)<0&&(Xt("mesaj").style.opacity=0),aM(n),mh(),ct.olc(n),Gv()}else Ln==="garaj"?(an+=n,wf()):Ln==="menu"&&(an+=n,mh())}window.TANK={tik:Nf,durum:function(){return{ekran:Ln,oy:P,K:mt,VW:Ni,VH:vs,yol:dn,yan:xi,z:an,hiz:Kn,egim:Do,yon:No,kalk:Uo,tus:Vn,rz:P?P.rz*_f:0}},yer:function(n){return ct.ekran(n.x,n.y,n.z)},istenen:cr,duvarda:Ef,TOP:Qi,YC:xf,yonu:function(){var n=yh();return{x:yi.x,y:yi.y,z:yi.z,dx:n.x,dy:n.y,dz:n.z}},basla:vh,alan:Bs,birles:ys,para:zs,S:ct,yukle:function(n){mt=ys(ko(),n),fa()}};on=mt.bol;gm();Mi("menu");fa();gf(la(on),on,60);ct.hazirla(function(){Nf(0),Xt("hazir").remove(),requestAnimationFrame(wm)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
