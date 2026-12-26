(()=>{var Op=0,cd=1,Hp=2;var oa=1,Gp=2,lo=3,zs=0,Qn=1,pi=2,la=0,co=1,ud=2,hd=3,fd=4,Vp=5;var ca=100,Wp=101,Xp=102,Yp=103,Kp=104,Zp=200,qp=201,Jp=202,$p=203,dd=204,pd=205,jp=206,Qp=207,tm=208,em=209,nm=210,im=211,rm=212,sm=213,am=214,tu=0,eu=1,nu=2,Ka=3,iu=4,ru=5,su=6,au=7,Nu=0,om=1,lm=2,Ur=0,md=1,gd=2,xd=3,El=4,yd=5,vd=6,_d=7;var Md=300,ua=301,uo=302,zu=303,Uu=304,Za=1e3,kr=1001,ou=1002,ai=1003,cm=1004;var Tl=1005;var Ti=1006,Fu=1007;var hs=1008;var Bi=1009,bd=1010,Sd=1011,ho=1012,Bu=1013,mr=1014,sr=1015,gr=1016,Ou=1017,Hu=1018,ha=1020,Ed=35902,Td=35899,Ad=1021,wd=1022,xr=1023,as=1026,fs=1027,Gu=1028,Vu=1029,Us=1030,Wu=1031;var Xu=1033,Al=33776,wl=33777,Rl=33778,Cl=33779,Yu=35840,Ku=35841,Zu=35842,qu=35843,Ju=36196,$u=37492,ju=37496,Qu=37488,th=37489,Il=37490,eh=37491,nh=37808,ih=37809,rh=37810,sh=37811,ah=37812,oh=37813,lh=37814,ch=37815,uh=37816,hh=37817,fh=37818,dh=37819,ph=37820,mh=37821,gh=36492,xh=36494,yh=36495,vh=36283,_h=36284,Pl=36285,Mh=36286;var Zo=2300,lu=2301,jc=2302,qf=2303,Jf=2400,$f=2401,jf=2402;var um=3200;var kl=0,hm=1,ds="",di="srgb",qo="srgb-linear",Jo="linear",gn="srgb";var Qc=7680;var fm=519,dm=512,pm=513,mm=514,Rd=515,gm=516,xm=517,Cd=518,Id=519,Pd=35044;var kd="300 es",er=2e3,qa=2001;function fy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function dy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ym(){let n=$o("canvas");return n.style.display="block",n}var np={},Ja=null;function jo(...n){let t="THREE."+n.shift();Ja?Ja("log",t,...n):console.log(t,...n)}function vm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ee(...n){n=vm(n);let t="THREE."+n.shift();if(Ja)Ja("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Se(...n){n=vm(n);let t="THREE."+n.shift();if(Ja)Ja("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Xo(...n){let t=n.join(" ");t in np||(np[t]=!0,Ee(...n))}function _m(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Mm={[tu]:tu,[nu]:su,[iu]:iu,[Ka]:ru,[eu]:eu,[su]:nu,[au]:au,[ru]:Ka},Dr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sf=Math.PI/180,cu=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vi[n&255]+vi[n>>8&255]+vi[n>>16&255]+vi[n>>24&255]+"-"+vi[t&255]+vi[t>>8&255]+"-"+vi[t>>16&15|64]+vi[t>>24&255]+"-"+vi[e&63|128]+vi[e>>8&255]+"-"+vi[e>>16&255]+vi[e>>24&255]+vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]).toLowerCase()}function Ze(n,t,e){return Math.max(t,Math.min(e,n))}function py(n,t){return(n%t+t)%t}function Ef(n,t,e){return(1-e)*n+e*t}function bm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sm(n,t){if(t.constructor===Float32Array)return n;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Em(n,t){if(t.constructor===Float32Array)return n;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Fd=class Fd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fd.prototype.isVector2=!0;var wt=Fd,Ui=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[a+0],h=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==f||c!==h||u!==p){let g=l*f+c*h+u*p+d*y;g<0&&(f=-f,h=-h,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,l=l*m+f*o,c=c*m+h*o,u=u*m+p*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+h*o,u=u*m+p*o,d=d*m+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],h=s[a+2],p=s[a+3];return t[e]=o*p+u*d+l*h-c*f,t[e+1]=l*p+u*f+c*d-o*h,t[e+2]=c*p+u*h+o*f-l*d,t[e+3]=u*p-o*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),h=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bd=class Bd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ip.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ip.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),u=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tf.copy(this).projectOnVector(t),this.sub(Tf)}reflect(t){return this.sub(Tf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bd.prototype.isVector3=!0;var Q=Bd,Tf=new Q,ip=new Ui,Od=class Od{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],y=r[0],g=r[3],m=r[6],_=r[1],T=r[4],b=r[7],I=r[2],w=r[5],x=r[8];return s[0]=a*y+o*_+l*I,s[3]=a*g+o*T+l*w,s[6]=a*m+o*b+l*x,s[1]=c*y+u*_+d*I,s[4]=c*g+u*T+d*w,s[7]=c*m+u*b+d*x,s[2]=f*y+h*_+p*I,s[5]=f*g+h*T+p*w,s[8]=f*m+h*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*s,h=c*s-a*l,p=e*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(r*c-u*i)*y,t[2]=(o*i-r*a)*y,t[3]=f*y,t[4]=(u*e-r*l)*y,t[5]=(r*s-o*e)*y,t[6]=h*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Af.makeScale(t,e)),this}rotate(t){return Xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Af.makeRotation(-t)),this}translate(t,e){return Xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Af.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Od.prototype.isMatrix3=!0;var Pe=Od,Af=new Pe,rp=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function my(){let n={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===gn&&(r.r=ss(r.r),r.g=ss(r.g),r.b=ss(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gn&&(r.r=Ya(r.r),r.g=Ya(r.g),r.b=Ya(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ds?Jo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qo]:{primaries:t,whitePoint:i,transfer:Jo,toXYZ:rp,fromXYZ:sp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:i,transfer:gn,toXYZ:rp,fromXYZ:sp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),n}var je=my();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ya(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ra,uu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ra===void 0&&(Ra=$o("canvas")),Ra.width=t.width,Ra.height=t.height;let r=Ra.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ra}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ss(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gy=0,$a=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(wf(r[a].image)):s.push(wf(r[a]))}else s=wf(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var xy=0,Rf=new Q,Ai=class n extends Dr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=kr,r=kr,s=Ti,a=hs,o=xr,l=Bi,c=n.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Fs(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rf).x}get height(){return this.source.getSize(Rf).y}get depth(){return this.source.getSize(Rf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case kr:t.x=t.x<0?0:1;break;case ou:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case kr:t.y=t.y<0?0:1;break;case ou:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=Md;Ai.DEFAULT_ANISOTROPY=1;var Hd=class Hd{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(h+1)/2,I=(m+1)/2,w=(u+f)/4,x=(d+y)/4,E=(p+g)/4;return T>b&&T>I?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=w/i,s=x/i):b>I?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=w/r,s=E/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=x/s,r=E/s),this.set(i,r,s,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this.w=Ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this.w=Ze(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hd.prototype.isVector4=!0;var Ln=Hd,hu=class extends Dr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ln(0,0,t,e),this.scissorTest=!1,this.viewport=new Ln(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ai({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new $a(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends hu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qo=class extends Ai{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fu=class extends Ai{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Lu=class Lu{constructor(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,g)}set(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lu().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/Ca.setFromMatrixColumn(t,0).length(),s=1/Ca.setFromMatrixColumn(t,1).length(),a=1/Ca.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*u,h=a*d,p=o*u,y=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+h*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,p=c*u,y=c*d;e[0]=f+y*o,e[4]=p*o-h,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,p=c*u,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=p+h*o,e[1]=h+p*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,h=a*d,p=o*u,y=o*d;e[0]=l*u,e[4]=p*c-h,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=h*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,h=a*c,p=o*l,y=o*c;e[0]=l*u,e[4]=y-f*d,e[8]=p*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,h=a*c,p=o*l,y=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+y,e[5]=a*u,e[9]=h*d-p,e[2]=p*d-h,e[6]=o*u,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yy,t,vy)}lookAt(t,e,i){let r=this.elements;return Wi.subVectors(t,e),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),bs.crossVectors(i,Wi),bs.lengthSq()===0&&(Math.abs(i.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),bs.crossVectors(i,Wi)),bs.normalize(),Ec.crossVectors(Wi,bs),r[0]=bs.x,r[4]=Ec.x,r[8]=Wi.x,r[1]=bs.y,r[5]=Ec.y,r[9]=Wi.y,r[2]=bs.z,r[6]=Ec.z,r[10]=Wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],y=i[6],g=i[10],m=i[14],_=i[3],T=i[7],b=i[11],I=i[15],w=r[0],x=r[4],E=r[8],F=r[12],z=r[1],W=r[5],k=r[9],L=r[13],D=r[2],X=r[6],Y=r[10],N=r[14],et=r[3],q=r[7],lt=r[11],Z=r[15];return s[0]=a*w+o*z+l*D+c*et,s[4]=a*x+o*W+l*X+c*q,s[8]=a*E+o*k+l*Y+c*lt,s[12]=a*F+o*L+l*N+c*Z,s[1]=u*w+d*z+f*D+h*et,s[5]=u*x+d*W+f*X+h*q,s[9]=u*E+d*k+f*Y+h*lt,s[13]=u*F+d*L+f*N+h*Z,s[2]=p*w+y*z+g*D+m*et,s[6]=p*x+y*W+g*X+m*q,s[10]=p*E+y*k+g*Y+m*lt,s[14]=p*F+y*L+g*N+m*Z,s[3]=_*w+T*z+b*D+I*et,s[7]=_*x+T*W+b*X+I*q,s[11]=_*E+T*k+b*Y+I*lt,s[15]=_*F+T*L+b*N+I*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=l*h-c*f,T=o*h-c*d,b=o*f-l*d,I=a*h-c*u,w=a*f-l*u,x=a*d-o*u;return e*(y*_-g*T+m*b)-i*(p*_-g*I+m*w)+r*(p*T-y*I+m*x)-s*(p*b-y*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*o-i*a,T=e*l-r*a,b=e*c-s*a,I=i*l-r*o,w=i*c-s*o,x=r*c-s*l,E=u*y-d*p,F=u*g-f*p,z=u*m-h*p,W=d*g-f*y,k=d*m-h*y,L=f*m-h*g,D=_*L-T*k+b*W+I*z-w*F+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/D;return t[0]=(o*L-l*k+c*W)*X,t[1]=(r*k-i*L-s*W)*X,t[2]=(y*x-g*w+m*I)*X,t[3]=(f*w-d*x-h*I)*X,t[4]=(l*z-a*L-c*F)*X,t[5]=(e*L-r*z+s*F)*X,t[6]=(g*b-p*x-m*T)*X,t[7]=(u*x-f*b+h*T)*X,t[8]=(a*k-o*z+c*E)*X,t[9]=(i*z-e*k-s*E)*X,t[10]=(p*w-y*b+m*_)*X,t[11]=(d*b-u*w-h*_)*X,t[12]=(o*F-a*W-l*E)*X,t[13]=(e*W-i*F+r*E)*X,t[14]=(y*T-p*I-g*_)*X,t[15]=(u*I-d*T+f*_)*X,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,d=o+o,f=s*c,h=s*u,p=s*d,y=a*u,g=a*d,m=o*d,_=l*c,T=l*u,b=l*d,I=i.x,w=i.y,x=i.z;return r[0]=(1-(y+m))*I,r[1]=(h+b)*I,r[2]=(p-T)*I,r[3]=0,r[4]=(h-b)*w,r[5]=(1-(f+m))*w,r[6]=(g+_)*w,r[7]=0,r[8]=(p+T)*x,r[9]=(g-_)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Ca.set(r[0],r[1],r[2]).length(),o=Ca.set(r[4],r[5],r[6]).length(),l=Ca.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ur.copy(this);let c=1/a,u=1/o,d=1/l;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=u,ur.elements[5]*=u,ur.elements[6]*=u,ur.elements[8]*=d,ur.elements[9]*=d,ur.elements[10]*=d,e.setFromRotationMatrix(ur),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=er,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),h=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===er)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===qa)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=er,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),h=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===er)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===qa)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Lu.prototype.isMatrix4=!0;var rn=Lu,Ca=new Q,ur=new rn,yy=new Q(0,0,0),vy=new Q(1,1,1),bs=new Q,Ec=new Q,Wi=new Q,ap=new rn,op=new Ui,Lr=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ap.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ap,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return op.setFromEuler(this),this.setFromQuaternion(op,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lr.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_y=0,lp=new Q,Ia=new Ui,jr=new rn,Tc=new Q,No=new Q,My=new Q,by=new Ui,cp=new Q(1,0,0),up=new Q(0,1,0),hp=new Q(0,0,1),fp={type:"added"},Sy={type:"removed"},Pa={type:"childadded",child:null},Cf={type:"childremoved",child:null},In=class n extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new Lr,i=new Ui,r=new Q(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rn},normalMatrix:{value:new Pe}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ia.setFromAxisAngle(t,e),this.quaternion.multiply(Ia),this}rotateOnWorldAxis(t,e){return Ia.setFromAxisAngle(t,e),this.quaternion.premultiply(Ia),this}rotateX(t){return this.rotateOnAxis(cp,t)}rotateY(t){return this.rotateOnAxis(up,t)}rotateZ(t){return this.rotateOnAxis(hp,t)}translateOnAxis(t,e){return lp.copy(t).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cp,t)}translateY(t){return this.translateOnAxis(up,t)}translateZ(t){return this.translateOnAxis(hp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Tc.copy(t):Tc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jr.lookAt(No,Tc,this.up):jr.lookAt(Tc,No,this.up),this.quaternion.setFromRotationMatrix(jr),r&&(jr.extractRotation(r.matrixWorld),Ia.setFromRotationMatrix(jr),this.quaternion.premultiply(Ia.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fp),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sy),Cf.child=t,this.dispatchEvent(Cf),Cf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jr.multiply(t.parent.matrixWorld)),t.applyMatrix4(jr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fp),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,My),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,by,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new Q(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mt=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ey={type:"move"},Qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ey)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function If(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,je.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=je.workingColorSpace){return this.r=t,this.g=e,this.b=i,je.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=je.workingColorSpace){if(t=py(t,1),e=Ze(e,0,1),i=Ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=If(a,s,t+1/3),this.g=If(a,s,t),this.b=If(a,s,t-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(t,e=di){function i(s){s!==void 0&&parseFloat(s)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let i=Tm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Ya(t.r),this.g=Ya(t.g),this.b=Ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return je.workingToColorSpace(_i.copy(this),t),Math.round(Ze(_i.r*255,0,255))*65536+Math.round(Ze(_i.g*255,0,255))*256+Math.round(Ze(_i.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=je.workingColorSpace){je.workingToColorSpace(_i.copy(this),e);let i=_i.r,r=_i.g,s=_i.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=je.workingColorSpace){return je.workingToColorSpace(_i.copy(this),e),t.r=_i.r,t.g=_i.g,t.b=_i.b,t}getStyle(t=di){je.workingToColorSpace(_i.copy(this),t);let e=_i.r,i=_i.g,r=_i.b;return t!==di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(Ac);let i=Ef(Ss.h,Ac.h,e),r=Ef(Ss.s,Ac.s,e),s=Ef(Ss.l,Ac.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new ee;ee.NAMES=Tm;var ws=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nr=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lr,this.environmentIntensity=1,this.environmentRotation=new Lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hr=new Q,Qr=new Q,Pf=new Q,ts=new Q,ka=new Q,Da=new Q,dp=new Q,kf=new Q,Df=new Q,Lf=new Q,Nf=new Ln,zf=new Ln,Uf=new Ln,is=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),hr.subVectors(t,e),r.cross(hr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){hr.subVectors(r,e),Qr.subVectors(i,e),Pf.subVectors(t,e);let a=hr.dot(hr),o=hr.dot(Qr),l=hr.dot(Pf),c=Qr.dot(Qr),u=Qr.dot(Pf),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,p=(a*u-o*l)*f;return s.set(1-h-p,p,h)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Nf.setScalar(0),zf.setScalar(0),Uf.setScalar(0),Nf.fromBufferAttribute(t,e),zf.fromBufferAttribute(t,i),Uf.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Nf,s.x),a.addScaledVector(zf,s.y),a.addScaledVector(Uf,s.z),a}static isFrontFacing(t,e,i,r){return hr.subVectors(i,e),Qr.subVectors(t,e),hr.cross(Qr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hr.subVectors(this.c,this.b),Qr.subVectors(this.a,this.b),hr.cross(Qr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;ka.subVectors(r,i),Da.subVectors(s,i),kf.subVectors(t,i);let l=ka.dot(kf),c=Da.dot(kf);if(l<=0&&c<=0)return e.copy(i);Df.subVectors(t,r);let u=ka.dot(Df),d=Da.dot(Df);if(u>=0&&d<=u)return e.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(ka,a);Lf.subVectors(t,s);let h=ka.dot(Lf),p=Da.dot(Lf);if(p>=0&&h<=p)return e.copy(s);let y=h*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Da,o);let g=u*p-h*d;if(g<=0&&d-u>=0&&h-p>=0)return dp.subVectors(s,r),o=(d-u)/(d-u+(h-p)),e.copy(r).addScaledVector(dp,o);let m=1/(g+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(ka,a).addScaledVector(Da,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fr):fr.fromBufferAttribute(s,a),fr.applyMatrix4(t.matrixWorld),this.expandByPoint(fr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wc.copy(i.boundingBox)),wc.applyMatrix4(t.matrixWorld),this.union(wc)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fr),fr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zo),Rc.subVectors(this.max,zo),La.subVectors(t.a,zo),Na.subVectors(t.b,zo),za.subVectors(t.c,zo),Es.subVectors(Na,La),Ts.subVectors(za,Na),Qs.subVectors(La,za);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Qs.z,Qs.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Qs.z,0,-Qs.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Qs.y,Qs.x,0];return!Ff(e,La,Na,za,Rc)||(e=[1,0,0,0,1,0,0,0,1],!Ff(e,La,Na,za,Rc))?!1:(Cc.crossVectors(Es,Ts),e=[Cc.x,Cc.y,Cc.z],Ff(e,La,Na,za,Rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],fr=new Q,wc=new Fi,La=new Q,Na=new Q,za=new Q,Es=new Q,Ts=new Q,Qs=new Q,zo=new Q,Rc=new Q,Cc=new Q,ta=new Q;function Ff(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ta.fromArray(n,s);let o=r.x*Math.abs(ta.x)+r.y*Math.abs(ta.y)+r.z*Math.abs(ta.z),l=t.dot(ta),c=e.dot(ta),u=i.dot(ta);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Zn=new Q,Ic=new wt,Ty=0,Fn=class extends Dr{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ty++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pd,this.updateRanges=[],this.gpuType=sr,this.version=0,this._normalizationScale=t!==void 0?bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ic.fromBufferAttribute(this,e),Ic.applyMatrix3(t),this.setXY(e,Ic.x,Ic.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix3(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Em(t,this.array)}};var tl=class extends Fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var el=class extends Fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends Fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ay=new Fi,Uo=new Q,Bf=new Q,os=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ay.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);let e=Uo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Uo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(Bf)),this.expandByPoint(Uo.copy(t.center).sub(Bf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wy=0,tr=new rn,Of=new In,Ua=new Q,Xi=new Fi,Fo=new Fi,si=new Q,En=class n extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fy(t)?el:tl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Pe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tr.makeRotationFromQuaternion(t),this.applyMatrix4(tr),this}rotateX(t){return tr.makeRotationX(t),this.applyMatrix4(tr),this}rotateY(t){return tr.makeRotationY(t),this.applyMatrix4(tr),this}rotateZ(t){return tr.makeRotationZ(t),this.applyMatrix4(tr),this}translate(t,e,i){return tr.makeTranslation(t,e,i),this.applyMatrix4(tr),this}scale(t,e,i){return tr.makeScale(t,e,i),this.applyMatrix4(tr),this}lookAt(t){return Of.lookAt(t),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ua).negate(),this.translate(Ua.x,Ua.y,Ua.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Xi.setFromBufferAttribute(s),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(Xi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(si.addVectors(Xi.min,Fo.min),Xi.expandByPoint(si),si.addVectors(Xi.max,Fo.max),Xi.expandByPoint(si)):(Xi.expandByPoint(Fo.min),Xi.expandByPoint(Fo.max))}Xi.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)si.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(si));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)si.fromBufferAttribute(o,c),l&&(Ua.fromBufferAttribute(t,c),si.add(Ua)),r=Math.max(r,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new Q,l[F]=new Q;let u=new Q,d=new Q,f=new Q,h=new wt,p=new wt,y=new wt,g=new Q,m=new Q;function _(F,z,W){c[F]=c[z]=c[W]=1,u.fromBufferAttribute(i,F),d.fromBufferAttribute(i,z),f.fromBufferAttribute(i,W),h.fromBufferAttribute(s,F),p.fromBufferAttribute(s,z),y.fromBufferAttribute(s,W),d.sub(u),f.sub(u),p.sub(h),y.sub(h);let k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(k),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(k),o[F].add(g),o[z].add(g),o[W].add(g),l[F].add(m),l[z].add(m),l[W].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,z=T.length;F<z;++F){let W=T[F],k=W.start,L=W.count;for(let D=k,X=k+L;D<X;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new Q,I=new Q,w=new Q,x=new Q;function E(F){w.fromBufferAttribute(r,F),x.copy(w);let z=o[F];b.copy(z),b.sub(w.multiplyScalar(w.dot(z))).normalize(),I.crossVectors(x,z);let k=I.dot(l[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,k)}for(let F=0,z=i.count;F<z;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new Q,s=new Q,a=new Q,o=new Q,l=new Q,c=new Q,u=new Q,d=new Q;if(t)for(let f=0,h=t.count;f<h;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*u;for(let m=0;m<u;m++)f[p++]=c[h++]}return new Fn(f,u,d)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pd,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function pp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ei=new Q,to=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?bh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ei.fromBufferAttribute(this,e),Ei.applyMatrix4(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ei.fromBufferAttribute(this,e),Ei.applyNormalMatrix(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ei.fromBufferAttribute(this,e),Ei.transformDirection(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Em(t,this.data.array)}},Hf=new Q,Ry=new Q,Cy=new Pe,dr=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Hf.subVectors(i,e).cross(Ry.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Hf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cy.getNormalMatrix(t),r=this.coplanarPoint(Hf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Iy=0,pr=class extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=co,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dd,this.blendDst=pd,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qc,this.stencilZFail=Qc,this.stencilZPass=Qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new dr().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rs=class extends pr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fa,Bo=new Q,Ba=new Q,Oa=new Q,Ha=new wt,Oo=new wt,Am=new rn,Pc=new Q,Ho=new Q,kc=new Q,mp=new wt,Gf=new wt,gp=new wt,ia=class extends In{constructor(t=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",Fa===void 0){Fa=new En;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nl(e,5);Fa.setIndex([0,1,2,0,2,3]),Fa.setAttribute("position",new to(i,3,0,!1)),Fa.setAttribute("uv",new to(i,2,3,!1))}this.geometry=Fa,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ba.setFromMatrixScale(this.matrixWorld),Am.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Oa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ba.multiplyScalar(-Oa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Dc(Pc.set(-.5,-.5,0),Oa,a,Ba,r,s),Dc(Ho.set(.5,-.5,0),Oa,a,Ba,r,s),Dc(kc.set(.5,.5,0),Oa,a,Ba,r,s),mp.set(0,0),Gf.set(1,0),gp.set(1,1);let o=t.ray.intersectTriangle(Pc,Ho,kc,!1,Bo);if(o===null&&(Dc(Ho.set(-.5,.5,0),Oa,a,Ba,r,s),Gf.set(0,1),o=t.ray.intersectTriangle(Pc,kc,Ho,!1,Bo),o===null))return;let l=t.ray.origin.distanceTo(Bo);l<t.near||l>t.far||e.push({distance:l,point:Bo.clone(),uv:is.getInterpolation(Bo,Pc,Ho,kc,mp,Gf,gp,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Dc(n,t,e,i,r,s){Ha.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Oo.x=s*Ha.x-r*Ha.y,Oo.y=r*Ha.x+s*Ha.y):Oo.copy(Ha),n.copy(t),n.x+=Oo.x,n.y+=Oo.y,n.applyMatrix4(Am)}var ns=new Q,Vf=new Q,Lc=new Q,Nc=new Q,eo=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Vf.copy(t).add(e).multiplyScalar(.5),Lc.copy(e).sub(t).normalize(),Nc.copy(this.origin).sub(Vf);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Lc),o=Nc.dot(this.direction),l=-Nc.dot(Lc),c=Nc.lengthSq(),u=Math.abs(1-a*a),d,f,h,p;if(u>0)if(d=a*l-o,f=a*o-l,p=s*u,d>=0)if(f>=-p)if(f<=p){let y=1/u;d*=y,f*=y,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Vf).addScaledVector(Lc,f),h}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let i=ns.dot(this.direction),r=ns.dot(ns)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,T=i.z-a.z,b=Math.abs(l),I=Math.abs(c),w=Math.abs(u),x,E,F,z,W,k,L,D,X,Y,N,et;if(b>=I&&b>=w?(F=l,k=d,X=p,et=m,l>=0?(x=c,E=u,z=f,W=h,L=y,D=g,Y=_,N=T):(x=u,E=c,z=h,W=f,L=g,D=y,Y=T,N=_)):I>=w?(F=c,k=f,X=y,et=_,c>=0?(x=u,E=l,z=h,W=d,L=g,D=p,Y=T,N=m):(x=l,E=u,z=d,W=h,L=p,D=g,Y=m,N=T)):(F=u,k=h,X=g,et=T,u>=0?(x=l,E=c,z=d,W=f,L=p,D=y,Y=m,N=_):(x=c,E=l,z=f,W=d,L=y,D=p,Y=_,N=m)),F===0)return null;let q=x/F,lt=E/F,Z=1/F,ft=z-q*k,Vt=W-lt*k,ct=L-q*X,gt=D-lt*X,At=Y-q*et,Ct=N-lt*et,_t=At*gt-Ct*ct,bt=ft*Ct-Vt*At,Zt=ct*Vt-gt*ft;if(r){if(_t<0||bt<0||Zt<0)return null}else if((_t<0||bt<0||Zt<0)&&(_t>0||bt>0||Zt>0))return null;let ie=_t+bt+Zt;if(ie===0)return null;let be=Z*(_t*k+bt*X+Zt*et);return(ie>0?be<0:be>0)?null:this.at(be/ie,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xp=new rn,ea=new eo,zc=new os,yp=new Q,Uc=new Q,Fc=new Q,Bc=new Q,Wf=new Q,Oc=new Q,vp=new Q,Hc=new Q,ne=class extends In{constructor(t=new En,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Oc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Wf.fromBufferAttribute(d,t),a?Oc.addScaledVector(Wf,u):Oc.addScaledVector(Wf.sub(e),u))}e.add(Oc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zc.copy(i.boundingSphere),zc.applyMatrix4(s),ea.copy(t.ray).recast(t.near),!(zc.containsPoint(ea.origin)===!1&&(ea.intersectSphere(zc,yp)===null||ea.origin.distanceToSquared(yp)>(t.far-t.near)**2))&&(xp.copy(s).invert(),ea.copy(t.ray).applyMatrix4(xp),!(i.boundingBox!==null&&ea.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ea)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,h.start),T=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let b=_,I=T;b<I;b+=3){let w=o.getX(b),x=o.getX(b+1),E=o.getX(b+2);r=Gc(this,m,t,i,c,u,d,w,x,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);r=Gc(this,a,t,i,c,u,d,_,T,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,h.start),T=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let b=_,I=T;b<I;b+=3){let w=b,x=b+1,E=b+2;r=Gc(this,m,t,i,c,u,d,w,x,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let g=p,m=y;g<m;g+=3){let _=g,T=g+1,b=g+2;r=Gc(this,a,t,i,c,u,d,_,T,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Py(n,t,e,i,r,s,a,o){let l;if(t.side===Qn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===zs,o),l===null)return null;Hc.copy(o),Hc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Hc);return c<e.near||c>e.far?null:{distance:c,point:Hc.clone(),object:n}}function Gc(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,Uc),n.getVertexPosition(l,Fc),n.getVertexPosition(c,Bc);let u=Py(n,t,e,i,Uc,Fc,Bc,vp);if(u){let d=new Q;is.getBarycoord(vp,Uc,Fc,Bc,d),r&&(u.uv=is.getInterpolatedAttribute(r,o,l,c,d,new wt)),s&&(u.uv1=is.getInterpolatedAttribute(s,o,l,c,d,new wt)),a&&(u.normal=is.getInterpolatedAttribute(a,o,l,c,d,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Q,materialIndex:0};is.getNormal(Uc,Fc,Bc,f.normal),u.face=f,u.barycoord=d}return u}var il=class extends Ai{constructor(t=null,e=1,i=1,r,s,a,o,l,c=ai,u=ai,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var no=class extends Fn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ga=new rn,_p=new rn,Vc=[],Mp=new Fi,ky=new rn,Go=new ne,Vo=new os,Ri=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new no(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ky)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ga),Mp.copy(t.boundingBox).applyMatrix4(Ga),this.boundingBox.union(Mp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ga),Vo.copy(t.boundingSphere).applyMatrix4(Ga),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(i),t.ray.intersectsSphere(Vo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ga),_p.multiplyMatrices(i,Ga),Go.matrixWorld=_p,Go.raycast(t,Vc);for(let a=0,o=Vc.length;a<o;a++){let l=Vc[a];l.instanceId=s,l.object=this,e.push(l)}Vc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new no(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(r*this.count),r,this.count,Gu,sr));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},na=new os,Dy=new wt(.5,.5),Wc=new Q,Cs=class{constructor(t=new dr,e=new dr,i=new dr,r=new dr,s=new dr,a=new dr){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=er,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],y=s[9],g=s[10],m=s[11],_=s[12],T=s[13],b=s[14],I=s[15];if(r[0].setComponents(c-a,h-u,m-p,I-_).normalize(),r[1].setComponents(c+a,h+u,m+p,I+_).normalize(),r[2].setComponents(c+o,h+d,m+y,I+T).normalize(),r[3].setComponents(c-o,h-d,m-y,I-T).normalize(),i)r[4].setComponents(l,f,g,b).normalize(),r[5].setComponents(c-l,h-f,m-g,I-b).normalize();else if(r[4].setComponents(c-l,h-f,m-g,I-b).normalize(),e===er)r[5].setComponents(c+l,h+f,m+g,I+b).normalize();else if(e===qa)r[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(t){na.center.set(0,0,0);let e=Dy.distanceTo(t.center);return na.radius=.7071067811865476+e,na.applyMatrix4(t.matrixWorld),this.intersectsSphere(na)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Wc.x=r.normal.x>0?t.max.x:t.min.x,Wc.y=r.normal.y>0?t.max.y:t.min.y,Wc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bp=new rn,du=class n{constructor(){this.coordinateSystem=er,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];bp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Cs),i[r].setFromProjectionMatrix(bp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Cs),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var io=class extends pr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sp=new rn,Qf=new eo,Xc=new os,Yc=new Q,rl=class extends In{constructor(t=new En,e=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xc.copy(i.boundingSphere),Xc.applyMatrix4(r),Xc.radius+=s,t.ray.intersectsSphere(Xc)===!1)return;Sp.copy(r).invert(),Qf.copy(t.ray).applyMatrix4(Sp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=f,y=h;p<y;p++){let g=c.getX(p);Yc.fromBufferAttribute(d,g),Ep(Yc,g,l,r,t,e,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let p=f,y=h;p<y;p++)Yc.fromBufferAttribute(d,p),Ep(Yc,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ep(n,t,e,i,r,s,a){let o=Qf.distanceSqToPoint(n);if(o<e){let l=new Q;Qf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sl=class extends Ai{constructor(t=[],e=ua,i,r,s,a,o,l,c,u){super(t,e,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ra=class extends Ai{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends Ai{constructor(t,e,i=mr,r,s,a,o=ai,l=ai,c,u=as,d=1){if(u!==as&&u!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},al=class extends ls{constructor(t,e=mr,i=ua,r,s,a=ai,o=ai,l,c=as){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ol=class extends Ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class n extends En{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function p(y,g,m,_,T,b,I,w,x,E,F){let z=b/x,W=I/E,k=b/2,L=I/2,D=w/2,X=x+1,Y=E+1,N=0,et=0,q=new Q;for(let lt=0;lt<Y;lt++){let Z=lt*W-L;for(let ft=0;ft<X;ft++){let Vt=ft*z-k;q[y]=Vt*_,q[g]=Z*T,q[m]=D,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[m]=w>0?1:-1,u.push(q.x,q.y,q.z),d.push(ft/x),d.push(1-lt/E),N+=1}}for(let lt=0;lt<E;lt++)for(let Z=0;Z<x;Z++){let ft=f+Z+X*lt,Vt=f+Z+X*(lt+1),ct=f+(Z+1)+X*(lt+1),gt=f+(Z+1)+X*lt;l.push(ft,Vt,gt),l.push(Vt,ct,gt),et+=6}o.addGroup(h,et,F),h+=et,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nr=class n extends En{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,f=e,h=2*d+f,p=i*2+s,y=r+1,g=new Q,m=new Q;for(let _=0;_<=p;_++){let T=0,b=0,I=0,w=0;if(_<=i){let F=_/i,z=F*Math.PI/2;b=-u-t*Math.cos(z),I=t*Math.sin(z),w=-t*Math.cos(z),T=F*d}else if(_<=i+s){let F=(_-i)/s;b=-u+F*e,I=t,w=0,T=d+F*f}else{let F=(_-i-s)/i,z=F*Math.PI/2;b=u+t*Math.sin(z),I=t*Math.cos(z),w=t*Math.sin(z),T=d+f+F*d}let x=Math.max(0,Math.min(1,T/h)),E=0;_===0?E=.5/r:_===p&&(E=-.5/r);for(let F=0;F<=r;F++){let z=F/r,W=z*Math.PI*2,k=Math.sin(W),L=Math.cos(W);m.x=-I*L,m.y=b,m.z=I*k,o.push(m.x,m.y,m.z),g.set(-I*L,w,I*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(z+E,x)}if(_>0){let F=(_-1)*y;for(let z=0;z<r;z++){let W=F+z,k=F+z+1,L=_*y+z,D=_*y+z+1;a.push(W,k,L),a.push(k,D,L)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Is=class n extends En{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new Q,u=new wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let h=i+d/e*r;c.x=t*Math.cos(h),c.y=t*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},An=class n extends En{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],p=0,y=[],g=i/2,m=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(h,2));function _(){let b=new Q,I=new Q,w=0,x=(e-t)/i;for(let E=0;E<=s;E++){let F=[],z=E/s,W=z*(e-t)+t;for(let k=0;k<=r;k++){let L=k/r,D=L*l+o,X=Math.sin(D),Y=Math.cos(D);I.x=W*X,I.y=-z*i+g,I.z=W*Y,d.push(I.x,I.y,I.z),b.set(X,x,Y).normalize(),f.push(b.x,b.y,b.z),h.push(L,1-z),F.push(p++)}y.push(F)}for(let E=0;E<r;E++)for(let F=0;F<s;F++){let z=y[F][E],W=y[F+1][E],k=y[F+1][E+1],L=y[F][E+1];(t>0||F!==0)&&(u.push(z,W,L),w+=3),(e>0||F!==s-1)&&(u.push(W,k,L),w+=3)}c.addGroup(m,w,0),m+=w}function T(b){let I=p,w=new wt,x=new Q,E=0,F=b===!0?t:e,z=b===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,g*z,0),f.push(0,z,0),h.push(.5,.5),p++;let W=p;for(let k=0;k<=r;k++){let D=k/r*l+o,X=Math.cos(D),Y=Math.sin(D);x.x=F*Y,x.y=g*z,x.z=F*X,d.push(x.x,x.y,x.z),f.push(0,z,0),w.x=X*.5+.5,w.y=Y*.5*z+.5,h.push(w.x,w.y),p++}for(let k=0;k<r;k++){let L=I+k,D=W+k;b===!0?u.push(D,D+1,L):u.push(D+1,D,L),E+=3}c.addGroup(m,E,b===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mn=class n extends An{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class n extends En{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new Q,b=new Q,I=new Q;for(let w=0;w<e.length;w+=3)h(e[w+0],T),h(e[w+1],b),h(e[w+2],I),l(T,b,I,_)}function l(_,T,b,I){let w=I+1,x=[];for(let E=0;E<=w;E++){x[E]=[];let F=_.clone().lerp(b,E/w),z=T.clone().lerp(b,E/w),W=w-E;for(let k=0;k<=W;k++)k===0&&E===w?x[E][k]=F:x[E][k]=F.clone().lerp(z,k/W)}for(let E=0;E<w;E++)for(let F=0;F<2*(w-E)-1;F++){let z=Math.floor(F/2);F%2===0?(f(x[E][z+1]),f(x[E+1][z]),f(x[E][z])):(f(x[E][z+1]),f(x[E+1][z+1]),f(x[E+1][z]))}}function c(_){let T=new Q;for(let b=0;b<s.length;b+=3)T.x=s[b+0],T.y=s[b+1],T.z=s[b+2],T.normalize().multiplyScalar(_),s[b+0]=T.x,s[b+1]=T.y,s[b+2]=T.z}function u(){let _=new Q;for(let T=0;T<s.length;T+=3){_.x=s[T+0],_.y=s[T+1],_.z=s[T+2];let b=g(_)/2/Math.PI+.5,I=m(_)/Math.PI+.5;a.push(b,1-I)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let T=a[_+0],b=a[_+2],I=a[_+4],w=Math.max(T,b,I),x=Math.min(T,b,I);w>.9&&x<.1&&(T<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),I<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function h(_,T){let b=_*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function p(){let _=new Q,T=new Q,b=new Q,I=new Q,w=new wt,x=new wt,E=new wt;for(let F=0,z=0;F<s.length;F+=9,z+=6){_.set(s[F+0],s[F+1],s[F+2]),T.set(s[F+3],s[F+4],s[F+5]),b.set(s[F+6],s[F+7],s[F+8]),w.set(a[z+0],a[z+1]),x.set(a[z+2],a[z+3]),E.set(a[z+4],a[z+5]),I.copy(_).add(T).add(b).divideScalar(3);let W=g(I);y(w,z+0,_,W),y(x,z+2,T,W),y(E,z+4,b,W)}}function y(_,T,b,I){I<0&&_.x===1&&(a[T]=_.x-1),b.x===0&&b.z===0&&(a[T]=I/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ir=class n extends ll{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],f=i[r+1]-u,h=(a-u)/f;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new wt:new Q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new Q,r=[],s=[],a=[],o=new Q,l=new rn;for(let h=0;h<=t;h++){let p=h/t;r[h]=this.getTangentAt(p,new Q)}s[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ze(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(Ze(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ro=class extends Yi{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pu=class extends ro{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dd(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,r(a,o,f,h)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var Tp=new Q,Ap=new Q,Xf=new Dd,Yf=new Dd,Kf=new Dd,mu=class extends Yi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new Q){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Ap.subVectors(r[0],r[1]).add(r[0]),c=Ap);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Tp.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Tp),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Xf.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,y,g),Yf.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,y,g),Kf.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,y,g)}else this.curveType==="catmullrom"&&(Xf.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Yf.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Kf.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Xf.calc(l),Yf.calc(l),Kf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Q().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wp(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function Ly(n,t){let e=1-n;return e*e*t}function Ny(n,t){return 2*(1-n)*n*t}function zy(n,t){return n*n*t}function Yo(n,t,e,i){return Ly(n,t)+Ny(n,e)+zy(n,i)}function Uy(n,t){let e=1-n;return e*e*e*t}function Fy(n,t){let e=1-n;return 3*e*e*n*t}function By(n,t){return 3*(1-n)*n*n*t}function Oy(n,t){return n*n*n*t}function Ko(n,t,e,i,r){return Uy(n,t)+Fy(n,e)+By(n,i)+Oy(n,r)}var cl=class extends Yi{constructor(t=new wt,e=new wt,i=new wt,r=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new wt){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ko(t,r.x,s.x,a.x,o.x),Ko(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gu=class extends Yi{constructor(t=new Q,e=new Q,i=new Q,r=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Q){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ko(t,r.x,s.x,a.x,o.x),Ko(t,r.y,s.y,a.y,o.y),Ko(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ul=class extends Yi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xu=class extends Yi{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Yi{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Yo(t,r.x,s.x,a.x),Yo(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yu=class extends Yi{constructor(t=new Q,e=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Q){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Yo(t,r.x,s.x,a.x),Yo(t,r.y,s.y,a.y),Yo(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(wp(o,l.x,c.x,u.x,d.x),wp(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new wt().fromArray(r))}return this}},td=Object.freeze({__proto__:null,ArcCurve:pu,CatmullRomCurve3:mu,CubicBezierCurve:cl,CubicBezierCurve3:gu,EllipseCurve:ro,LineCurve:ul,LineCurve3:xu,QuadraticBezierCurve:hl,QuadraticBezierCurve3:yu,SplineCurve:fl}),vu=class extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new td[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new td[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},dl=class extends vu{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ul(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new hl(this.currentPoint.clone(),new wt(t,e),new wt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){let o=new cl(this.currentPoint.clone(),new wt(t,e),new wt(i,r),new wt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new fl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){let c=new ro(t,e,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},cs=class extends dl{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new dl().fromJSON(r))}return this}};function Hy(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=wm(n,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Yy(n,t,s,e)),n.length>80*e){o=n[0],l=n[1];let u=o,d=l;for(let f=e;f<r;f+=e){let h=n[f],p=n[f+1];h<o&&(o=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return pl(s,a,e,o,l,c,0),a}function wm(n,t,e,i,r){let s;if(r===i1(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=Rp(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=Rp(a/i|0,n[a],n[a+1],s);return s&&so(s,s.next)&&(gl(s),s=s.next),s}function sa(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(so(e,e.next)||Un(e.prev,e,e.next)===0)){if(gl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function pl(n,t,e,i,r,s,a){if(!n)return;!a&&s&&$y(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Vy(n,i,r,s):Gy(n)){t.push(l.i,n.i,c.i),gl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Wy(sa(n),t),pl(n,t,e,i,r,s,2)):a===2&&Xy(n,t,e,i,r,s):pl(sa(n),t,e,i,r,s,1);break}}}function Gy(n){let t=n.prev,e=n,i=n.next;if(Un(t,e,i)>=0)return!1;let r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),h=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&Wo(r,o,s,l,a,c,p.x,p.y)&&Un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Vy(n,t,e,i){let r=n.prev,s=n,a=n.next;if(Un(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,f=a.y,h=Math.min(o,l,c),p=Math.min(u,d,f),y=Math.max(o,l,c),g=Math.max(u,d,f),m=ed(h,p,t,e,i),_=ed(y,g,t,e,i),T=n.prevZ,b=n.nextZ;for(;T&&T.z>=m&&b&&b.z<=_;){if(T.x>=h&&T.x<=y&&T.y>=p&&T.y<=g&&T!==r&&T!==a&&Wo(o,u,l,d,c,f,T.x,T.y)&&Un(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=h&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Wo(o,u,l,d,c,f,b.x,b.y)&&Un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=h&&T.x<=y&&T.y>=p&&T.y<=g&&T!==r&&T!==a&&Wo(o,u,l,d,c,f,T.x,T.y)&&Un(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=_;){if(b.x>=h&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Wo(o,u,l,d,c,f,b.x,b.y)&&Un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Wy(n,t){let e=n;do{let i=e.prev,r=e.next.next;!so(i,r)&&Cm(i,e,e.next,r)&&ml(i,r)&&ml(r,i)&&(t.push(i.i,e.i,r.i),gl(e),gl(e.next),e=n=r),e=e.next}while(e!==n);return sa(e)}function Xy(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&t1(a,o)){let l=Im(a,o);a=sa(a,a.next),l=sa(l,l.next),pl(a,t,e,i,r,s,0),pl(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Yy(n,t,e,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=wm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Qy(c))}r.sort(Ky);for(let s=0;s<r.length;s++)e=Zy(r[s],e);return e}function Ky(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Zy(n,t){let e=qy(n,t);if(!e)return t;let i=Im(e,n);return sa(i,i.next),sa(e,e.next)}function qy(n,t){let e=t,i=n.x,r=n.y,s=-1/0,a;if(so(n,e))return e;do{if(so(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Rm(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let d=Math.abs(r-e.y)/(i-e.x);ml(e,n)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Jy(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Jy(n,t){return Un(n.prev,n,t.prev)<0&&Un(t.next,n,n.next)<0}function $y(n,t,e,i){let r=n;do r.z===0&&(r.z=ed(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,jy(r)}function jy(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,e*=2}while(t>1);return n}function ed(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Qy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Rm(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function Wo(n,t,e,i,r,s,a,o){return!(n===a&&t===o)&&Rm(n,t,e,i,r,s,a,o)}function t1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!e1(n,t)&&(ml(n,t)&&ml(t,n)&&n1(n,t)&&(Un(n.prev,n,t.prev)||Un(n,t.prev,t))||so(n,t)&&Un(n.prev,n,n.next)>0&&Un(t.prev,t,t.next)>0)}function Un(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function so(n,t){return n.x===t.x&&n.y===t.y}function Cm(n,t,e,i){let r=Zc(Un(n,t,e)),s=Zc(Un(n,t,i)),a=Zc(Un(e,i,n)),o=Zc(Un(e,i,t));return!!(r!==s&&a!==o||r===0&&Kc(n,e,t)||s===0&&Kc(n,i,t)||a===0&&Kc(e,n,i)||o===0&&Kc(e,t,i))}function Kc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Zc(n){return n>0?1:n<0?-1:0}function e1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Cm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ml(n,t){return Un(n.prev,n,n.next)<0?Un(n,t,n.next)>=0&&Un(n,n.prev,t)>=0:Un(n,t,n.prev)<0||Un(n,n.next,t)<0}function n1(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Im(n,t){let e=nd(n.i,n.x,n.y),i=nd(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Rp(n,t,e,i){let r=nd(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function gl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i1(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var id=class{static triangulate(t,e,i=2){return Hy(t,e,i)}},rs=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Cp(t),Ip(i,t);let a=t.length;e.forEach(Cp);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Ip(i,e[l]);let o=id.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Cp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ip(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var aa=class n extends En{constructor(t=new cs([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:r1,T,b=!1,I,w,x,E;if(m){T=m.getSpacedPoints(u),b=!0,f=!1;let yt=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(u,yt),w=new Q,x=new Q,E=new Q}f||(g=0,h=0,p=0,y=0);let F=o.extractPoints(c),z=F.shape,W=F.holes;if(!rs.isClockWise(z)){z=z.reverse();for(let yt=0,kt=W.length;yt<kt;yt++){let It=W[yt];rs.isClockWise(It)&&(W[yt]=It.reverse())}}function L(yt){let It=10000000000000001e-36,Gt=yt[0];for(let Ot=1;Ot<=yt.length;Ot++){let Me=Ot%yt.length,Qt=yt[Me],ye=Qt.x-Gt.x,ve=Qt.y-Gt.y,re=ye*ye+ve*ve,J=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Gt.x),Math.abs(Gt.y)),Ye=It*J*J;if(re<=Ye){yt.splice(Me,1),Ot--;continue}Gt=Qt}}L(z),W.forEach(L);let D=W.length,X=z;for(let yt=0;yt<D;yt++){let kt=W[yt];z=z.concat(kt)}function Y(yt,kt,It){return kt||Se("ExtrudeGeometry: vec does not exist"),yt.clone().addScaledVector(kt,It)}let N=z.length;function et(yt,kt,It){let Gt,Ot,Me,Qt=yt.x-kt.x,ye=yt.y-kt.y,ve=It.x-yt.x,re=It.y-yt.y,J=Qt*Qt+ye*ye,Ye=Qt*re-ye*ve;if(Math.abs(Ye)>Number.EPSILON){let fe=Math.sqrt(J),zt=Math.sqrt(ve*ve+re*re),Et=kt.x-ye/fe,Ue=kt.y+Qt/fe,ce=It.x-re/zt,de=It.y+ve/zt,B=((ce-Et)*re-(de-Ue)*ve)/(Qt*re-ye*ve);Gt=Et+Qt*B-yt.x,Ot=Ue+ye*B-yt.y;let R=Gt*Gt+Ot*Ot;if(R<=2)return new wt(Gt,Ot);Me=Math.sqrt(R/2)}else{let fe=!1;Qt>Number.EPSILON?ve>Number.EPSILON&&(fe=!0):Qt<-Number.EPSILON?ve<-Number.EPSILON&&(fe=!0):Math.sign(ye)===Math.sign(re)&&(fe=!0),fe?(Gt=-ye,Ot=Qt,Me=Math.sqrt(J)):(Gt=Qt,Ot=ye,Me=Math.sqrt(J/2))}return new wt(Gt/Me,Ot/Me)}let q=[];for(let yt=0,kt=X.length,It=kt-1,Gt=yt+1;yt<kt;yt++,It++,Gt++)It===kt&&(It=0),Gt===kt&&(Gt=0),q[yt]=et(X[yt],X[It],X[Gt]);let lt=[],Z,ft=q.concat();for(let yt=0,kt=D;yt<kt;yt++){let It=W[yt];Z=[];for(let Gt=0,Ot=It.length,Me=Ot-1,Qt=Gt+1;Gt<Ot;Gt++,Me++,Qt++)Me===Ot&&(Me=0),Qt===Ot&&(Qt=0),Z[Gt]=et(It[Gt],It[Me],It[Qt]);lt.push(Z),ft=ft.concat(Z)}let Vt;if(g===0)Vt=rs.triangulateShape(X,W);else{let yt=[],kt=[];for(let It=0;It<g;It++){let Gt=It/g,Ot=h*Math.cos(Gt*Math.PI/2),Me=p*Math.sin(Gt*Math.PI/2)+y;for(let Qt=0,ye=X.length;Qt<ye;Qt++){let ve=Y(X[Qt],q[Qt],Me);bt(ve.x,ve.y,-Ot),Gt===0&&yt.push(ve)}for(let Qt=0,ye=D;Qt<ye;Qt++){let ve=W[Qt];Z=lt[Qt];let re=[];for(let J=0,Ye=ve.length;J<Ye;J++){let fe=Y(ve[J],Z[J],Me);bt(fe.x,fe.y,-Ot),Gt===0&&re.push(fe)}Gt===0&&kt.push(re)}}Vt=rs.triangulateShape(yt,kt)}let ct=Vt.length,gt=p+y;for(let yt=0;yt<N;yt++){let kt=f?Y(z[yt],ft[yt],gt):z[yt];b?(x.copy(I.normals[0]).multiplyScalar(kt.x),w.copy(I.binormals[0]).multiplyScalar(kt.y),E.copy(T[0]).add(x).add(w),bt(E.x,E.y,E.z)):bt(kt.x,kt.y,0)}for(let yt=1;yt<=u;yt++)for(let kt=0;kt<N;kt++){let It=f?Y(z[kt],ft[kt],gt):z[kt];b?(x.copy(I.normals[yt]).multiplyScalar(It.x),w.copy(I.binormals[yt]).multiplyScalar(It.y),E.copy(T[yt]).add(x).add(w),bt(E.x,E.y,E.z)):bt(It.x,It.y,d/u*yt)}for(let yt=g-1;yt>=0;yt--){let kt=yt/g,It=h*Math.cos(kt*Math.PI/2),Gt=p*Math.sin(kt*Math.PI/2)+y;for(let Ot=0,Me=X.length;Ot<Me;Ot++){let Qt=Y(X[Ot],q[Ot],Gt);bt(Qt.x,Qt.y,d+It)}for(let Ot=0,Me=W.length;Ot<Me;Ot++){let Qt=W[Ot];Z=lt[Ot];for(let ye=0,ve=Qt.length;ye<ve;ye++){let re=Y(Qt[ye],Z[ye],Gt);b?bt(re.x,re.y+T[u-1].y,T[u-1].x+It):bt(re.x,re.y,d+It)}}}At(),Ct();function At(){let yt=r.length/3;if(f){let kt=0,It=N*kt;for(let Gt=0;Gt<ct;Gt++){let Ot=Vt[Gt];Zt(Ot[2]+It,Ot[1]+It,Ot[0]+It)}kt=u+g*2,It=N*kt;for(let Gt=0;Gt<ct;Gt++){let Ot=Vt[Gt];Zt(Ot[0]+It,Ot[1]+It,Ot[2]+It)}}else{for(let kt=0;kt<ct;kt++){let It=Vt[kt];Zt(It[2],It[1],It[0])}for(let kt=0;kt<ct;kt++){let It=Vt[kt];Zt(It[0]+N*u,It[1]+N*u,It[2]+N*u)}}i.addGroup(yt,r.length/3-yt,0)}function Ct(){let yt=r.length/3,kt=0;_t(X,kt),kt+=X.length;for(let It=0,Gt=W.length;It<Gt;It++){let Ot=W[It];_t(Ot,kt),kt+=Ot.length}i.addGroup(yt,r.length/3-yt,1)}function _t(yt,kt){let It=yt.length;for(;--It>=0;){let Gt=It,Ot=It-1;Ot<0&&(Ot=yt.length-1);for(let Me=0,Qt=u+g*2;Me<Qt;Me++){let ye=N*Me,ve=N*(Me+1),re=kt+Gt+ye,J=kt+Ot+ye,Ye=kt+Ot+ve,fe=kt+Gt+ve;ie(re,J,Ye,fe)}}}function bt(yt,kt,It){l.push(yt),l.push(kt),l.push(It)}function Zt(yt,kt,It){be(yt),be(kt),be(It);let Gt=r.length/3,Ot=_.generateTopUV(i,r,Gt-3,Gt-2,Gt-1);De(Ot[0]),De(Ot[1]),De(Ot[2])}function ie(yt,kt,It,Gt){be(yt),be(kt),be(Gt),be(kt),be(It),be(Gt);let Ot=r.length/3,Me=_.generateSideWallUV(i,r,Ot-6,Ot-3,Ot-2,Ot-1);De(Me[0]),De(Me[1]),De(Me[3]),De(Me[1]),De(Me[2]),De(Me[3])}function be(yt){r.push(l[yt*3+0]),r.push(l[yt*3+1]),r.push(l[yt*3+2])}function De(yt){s.push(yt.x),s.push(yt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return s1(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new td[r.type]().fromJSON(r)),new n(i,t.options)}},r1={generateTopUV:function(n,t,e,i,r){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new wt(s,a),new wt(o,l),new wt(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],f=t[r*3],h=t[r*3+1],p=t[r*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new wt(a,1-l),new wt(c,1-d),new wt(f,1-p),new wt(y,1-m)]:[new wt(o,1-l),new wt(u,1-d),new wt(h,1-p),new wt(g,1-m)]}};function s1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xl=class n extends ll{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},us=class n extends En{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Ze(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/e,d=new Q,f=new wt,h=new Q,p=new Q,y=new Q,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,h.x=m*1,h.y=-g,h.z=m*0,y.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,h.x=m*1,h.y=-g,h.z=m*0,p.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),l.push(h.x,h.y,h.z),y.copy(p)}for(let _=0;_<=e;_++){let T=i+_*u*r,b=Math.sin(T),I=Math.cos(T);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*b,d.y=t[w].y,d.z=t[w].x*I,a.push(d.x,d.y,d.z),f.x=_/e,f.y=w/(t.length-1),o.push(f.x,f.y);let x=l[3*w+0]*b,E=l[3*w+1],F=l[3*w+0]*I;c.push(x,E,F)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let b=T+_*t.length,I=b,w=b+t.length,x=b+t.length+1,E=b+1;s.push(I,w,E),s.push(x,E,w)}this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Nn=class n extends En{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=t/o,f=e/l,h=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let T=0;T<c;T++){let b=T*d-s;p.push(b,-_,0),y.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,b=_+c*(m+1),I=_+1+c*(m+1),w=_+1+c*m;h.push(T,b,w),h.push(b,I,w)}this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rr=class n extends En{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],u=[],d=t,f=(e-t)/r,h=new Q,p=new wt;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){let m=s+g/i*a;h.x=d*Math.cos(m),h.y=d*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}d+=f}for(let y=0;y<r;y++){let g=y*(i+1);for(let m=0;m<i;m++){let _=m+g,T=_,b=_+i+1,I=_+i+2,w=_+1;o.push(T,b,w),o.push(b,I,w)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var dn=class n extends En{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new Q,f=new Q,h=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let _=[],T=m/i,b=a+T*o,I=t*Math.cos(b),w=Math.sqrt(t*t-I*I),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let F=E/e,z=r+F*s;d.x=-w*Math.cos(z),d.y=I,d.z=w*Math.sin(z),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(F+x,1-T),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let T=u[m][_+1],b=u[m][_],I=u[m+1][_],w=u[m+1][_+1];(m!==0||a>0)&&h.push(T,b,w),(m!==i-1||l<Math.PI)&&h.push(b,I,w)}this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class n extends En{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=new Q,h=new Q,p=new Q;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=r;m++){let _=m/r*s;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),c.push(h.x,h.y,h.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(m/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){let m=(r+1)*y+g-1,_=(r+1)*(y-1)+g-1,T=(r+1)*(y-1)+g,b=(r+1)*y+g;l.push(m,_,b),l.push(_,T,b)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fa(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Pp(r))r.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Pp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Mi(n){let t={};for(let e=0;e<n.length;e++){let i=fa(n[e]);for(let r in i)t[r]=i[r]}return t}function Pp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function a1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ld(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var Pm={clone:fa,merge:Mi},o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zr=class extends pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=l1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fa(t.uniforms),this.uniformsGroups=a1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(r.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ln().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Pe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new rn().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_u=class extends zr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jn=class extends pr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ci=class extends pr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=Nu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mu=class extends pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bu=class extends pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Va(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ps=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Su=class extends Ps{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jf,endingEnd:Jf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case $f:s=t,o=2*e-i;break;case jf:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $f:a=t,l=2*i-e;break;case jf:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-e)/(r-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,T=(-1-h)*g+(1.5+h)*y+.5*p,b=h*g-h*y;for(let I=0;I!==o;++I)s[I]=m*a[u+I]+_*a[c+I]+T*a[l+I]+b*a[d+I];return s}},Eu=class extends Ps{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(r-e),d=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*u;return s}},Tu=class extends Ps{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Au=class extends Ps{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-e)/(r-e),y=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*y+a[l+g]*p;return s}let f=o*2,h=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=h*f+p*2,_=d[m],T=d[m+1],b=t*f+p*2,I=u[b],w=u[b+1],x=u1(i,e,_,I,r);s[p]=km(x,y,T,w,g)}return s}};function km(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function c1(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function u1(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=km(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=c1(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ki=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Va(e,this.TimeBufferType),this.values=Va(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Va(t.times,Array),values:Va(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),qc(t.settings)&&(i.settings={inTangents:Va(t.settings.inTangents,Array),outTangents:Va(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Au(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case lu:e=this.InterpolantFactoryMethodLinear;break;case jc:e=this.InterpolantFactoryMethodSmooth;break;case qf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return lu;case this.InterpolantFactoryMethodSmooth:return jc;case this.InterpolantFactoryMethodBezier:return qf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;qc(this.settings)&&(kp(this.settings.inTangents,t),kp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;qc(this.settings)&&(Dp(this.settings.inTangents,t),Dp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&dy(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===jc,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[h+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let h=0;h!==i;++h)e[f+h]=e[d+h]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,qc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function kp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Dp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ki.prototype.ValueTypeName="";Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=lu;var ks=class extends Ki{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Zo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends Ki{constructor(t,e,i,r){super(t,e,i,r)}};wu.prototype.ValueTypeName="color";var Ru=class extends Ki{constructor(t,e,i,r){super(t,e,i,r)}};Ru.prototype.ValueTypeName="number";var Cu=class extends Ps{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ui.slerpFlat(s,0,a,c-o,a,c,l);return s}},yl=class extends Ki{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Cu(this.times,this.values,this.getValueSize(),t)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Ki{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Zo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends Ki{constructor(t,e,i,r){super(t,e,i,r)}};Iu.prototype.ValueTypeName="vector";var Pu=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dm=new Pu,ku=class{constructor(t){this.manager=t!==void 0?t:Dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ls=class extends ao{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zf=new rn,Lp=new Q,Np=new Q,vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Bi,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lp),Np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Np),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Zf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Zf,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===qa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jc=new Q,$c=new Ui,Pr=new Q,_l=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jc,$c,Pr),Pr.x===1&&Pr.y===1&&Pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,$c,Pr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Jc,$c,Pr),Pr.x===1&&Pr.y===1&&Pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,$c,Pr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new Q,zp=new wt,Up=new wt,Gn=class extends _l{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cu*2*Math.atan(Math.tan(Sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,zp,Up),e.subVectors(Up,zp)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sf*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var rd=class extends vl{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},Ml=class extends ao{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new rd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bl=class extends _l{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sd=class extends vl{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new sd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wa=-90,Xa=1,oo=class extends In{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Wa,Xa,t,e);r.layers=this.layers,this.add(r);let s=new Gn(Wa,Xa,t,e);s.layers=this.layers,this.add(s);let a=new Gn(Wa,Xa,t,e);a.layers=this.layers,this.add(a);let o=new Gn(Wa,Xa,t,e);o.layers=this.layers,this.add(o);let l=new Gn(Wa,Xa,t,e);l.layers=this.layers,this.add(l);let c=new Gn(Wa,Xa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Du=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nd="\\[\\]\\.:\\/",h1=new RegExp("["+Nd+"]","g"),zd="[^"+Nd+"]",f1="[^"+Nd.replace("\\.","")+"]",d1=/((?:WC+[\/:])*)/.source.replace("WC",zd),p1=/(WCOD+)?/.source.replace("WCOD",f1),m1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),g1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),x1=new RegExp("^"+d1+p1+m1+g1+"$"),y1=["material","materials","bones","map"],ad=class{constructor(t,e,i){let r=i||Cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Cn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(t){let e=x1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);y1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cn.Composite=ad;Cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Cn.prototype.GetterByBindingType=[Cn.prototype._getValue_direct,Cn.prototype._getValue_array,Cn.prototype._getValue_arrayElement,Cn.prototype._getValue_toArray];Cn.prototype.SetterByBindingTypeAndVersioning=[[Cn.prototype._setValue_direct,Cn.prototype._setValue_direct_setNeedsUpdate,Cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_array,Cn.prototype._setValue_array_setNeedsUpdate,Cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_arrayElement,Cn.prototype._setValue_arrayElement_setNeedsUpdate,Cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_fromArray,Cn.prototype._setValue_fromArray_setNeedsUpdate,Cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tE=new Float32Array(1);var Fp=new rn,Sl=class{constructor(t,e,i=0,r=1/0){this.ray=new eo(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fp),this}intersectObject(t,e=!0,i=[]){return od(t,this,i,e),i.sort(Bp),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)od(t[r],this,i,e);return i.sort(Bp),i}};function Bp(n,t){return n.distance-t.distance}function od(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)od(s[a],t,e,!0)}}var Gd=class Gd{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};Gd.prototype.isMatrix2=!0;var ld=Gd;function Ud(n,t,e,i){let r=v1(i);switch(e){case Ad:return n*t;case Gu:return n*t/r.components*r.byteLength;case Vu:return n*t/r.components*r.byteLength;case Us:return n*t*2/r.components*r.byteLength;case Wu:return n*t*2/r.components*r.byteLength;case wd:return n*t*3/r.components*r.byteLength;case xr:return n*t*4/r.components*r.byteLength;case Xu:return n*t*4/r.components*r.byteLength;case Al:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ku:case qu:return Math.max(n,16)*Math.max(t,8)/4;case Yu:case Zu:return Math.max(n,8)*Math.max(t,8)/2;case Ju:case $u:case Qu:case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ju:case Il:case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gh:case xh:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vh:case _h:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pl:case Mh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v1(n){switch(n){case Bi:case bd:return{byteLength:1,components:1};case ho:case Sd:case gr:return{byteLength:2,components:1};case Ou:case Hu:return{byteLength:2,components:4};case mr:case Bu:case sr:return{byteLength:4,components:1};case Ed:case Td:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function eg(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function T1(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],y=d[h];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let y=d[h];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var A1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w1=`#ifdef USE_ALPHAHASH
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
#endif`,R1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k1=`#ifdef USE_AOMAP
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
#endif`,D1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,N1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,O1=`#ifdef USE_BUMPMAP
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
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q1=`#define PI 3.141592653589793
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
} // validated`,J1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xv=`#ifdef USE_ENVMAP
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
#endif`,yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,Sv=`uniform sampler2D dfgLUT;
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
}`,Ev=`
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nv=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zv=`#ifdef USE_NORMALMAP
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
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform float backgroundBlurriness;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,k_=`#if DEPTH_PACKING == 3200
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
}`,D_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,N_=`varying vec3 vWorldDirection;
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
}`,B_=`#include <common>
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
}`,H_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,W_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,K_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,q_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
}`,$_=`#define TOON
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
}`,j_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,tM=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,nM=`uniform vec3 color;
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
}`,iM=`uniform float rotation;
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
}`,rM=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:A1,alphahash_pars_fragment:w1,alphamap_fragment:R1,alphamap_pars_fragment:C1,alphatest_fragment:I1,alphatest_pars_fragment:P1,aomap_fragment:k1,aomap_pars_fragment:D1,batching_pars_vertex:L1,batching_vertex:N1,begin_vertex:z1,beginnormal_vertex:U1,bsdfs:F1,iridescence_fragment:B1,bumpmap_pars_fragment:O1,clipping_planes_fragment:H1,clipping_planes_pars_fragment:G1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:W1,color_fragment:X1,color_pars_fragment:Y1,color_pars_vertex:K1,color_vertex:Z1,common:q1,defaultnormal_vertex:J1,displacementmap_pars_vertex:$1,displacementmap_vertex:j1,emissivemap_fragment:Q1,emissivemap_pars_fragment:tv,colorspace_fragment:ev,colorspace_pars_fragment:nv,envmap_fragment:iv,envmap_common_pars_fragment:rv,envmap_pars_fragment:sv,envmap_pars_vertex:av,envmap_physical_pars_fragment:xv,envmap_vertex:ov,fog_vertex:lv,fog_pars_vertex:cv,fog_fragment:uv,fog_pars_fragment:hv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:dv,lights_lambert_fragment:pv,lights_lambert_pars_fragment:mv,lights_pars_begin:gv,lights_toon_fragment:yv,lights_toon_pars_fragment:vv,lights_phong_fragment:_v,lights_phong_pars_fragment:Mv,lights_physical_fragment:bv,lights_physical_pars_fragment:Sv,lights_fragment_begin:Ev,lights_fragment_maps:Tv,lights_fragment_end:Av,lightprobes_pars_fragment:wv,logdepthbuf_fragment:Rv,logdepthbuf_pars_fragment:Cv,logdepthbuf_pars_vertex:Iv,logdepthbuf_vertex:Pv,map_fragment:kv,map_pars_fragment:Dv,map_particle_fragment:Lv,map_particle_pars_fragment:Nv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Uv,morphinstance_vertex:Fv,morphcolor_vertex:Bv,morphnormal_vertex:Ov,morphtarget_pars_vertex:Hv,morphtarget_vertex:Gv,normal_fragment_begin:Vv,normal_fragment_maps:Wv,normal_pars_fragment:Xv,normal_pars_vertex:Yv,normal_vertex:Kv,normalmap_pars_fragment:Zv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:Jv,clearcoat_pars_fragment:$v,iridescence_pars_fragment:jv,opaque_fragment:Qv,packing:t_,premultiplied_alpha_fragment:e_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:r_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:l_,shadowmap_vertex:c_,shadowmask_pars_fragment:u_,skinbase_vertex:h_,skinning_pars_vertex:f_,skinning_vertex:d_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:x_,tonemapping_pars_fragment:y_,transmission_fragment:v_,transmission_pars_fragment:__,uv_pars_fragment:M_,uv_pars_vertex:b_,uv_vertex:S_,worldpos_vertex:E_,background_vert:T_,background_frag:A_,backgroundCube_vert:w_,backgroundCube_frag:R_,cube_vert:C_,cube_frag:I_,depth_vert:P_,depth_frag:k_,distance_vert:D_,distance_frag:L_,equirect_vert:N_,equirect_frag:z_,linedashed_vert:U_,linedashed_frag:F_,meshbasic_vert:B_,meshbasic_frag:O_,meshlambert_vert:H_,meshlambert_frag:G_,meshmatcap_vert:V_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:Y_,meshphong_vert:K_,meshphong_frag:Z_,meshphysical_vert:q_,meshphysical_frag:J_,meshtoon_vert:$_,meshtoon_frag:j_,points_vert:Q_,points_frag:tM,shadow_vert:eM,shadow_frag:nM,sprite_vert:iM,sprite_frag:rM},$t={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},Br={basic:{uniforms:Mi([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Mi([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Mi([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Mi([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Mi([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new ee(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Mi([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Mi([$t.points,$t.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Mi([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Mi([$t.common,$t.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Mi([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Mi([$t.sprite,$t.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Mi([$t.common,$t.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Mi([$t.lights,$t.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Br.physical={uniforms:Mi([Br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Sh={r:0,b:0,g:0},sM=new rn,ng=new Pe;ng.set(-1,0,0,0,1,0,0,0,1);function aM(n,t,e,i,r,s){let a=new ee(0),o=r===!0?0:1,l,c,u=null,d=0,f=null;function h(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let b=_.backgroundBlurriness>0;T=t.get(T,b)}return T}function p(_){let T=!1,b=h(_);b===null?g(a,o):b&&b.isColor&&(g(b,1),T=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,T){let b=h(T);b&&b.isCubeTexture?(c===void 0&&(c=new ne(new $n(1,1,1),new zr({name:"BackgroundCubeMaterial",uniforms:fa(Br.backgroundCube.uniforms),vertexShader:Br.backgroundCube.vertexShader,fragmentShader:Br.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sM.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ng),c.material.toneMapped=je.getTransfer(b.colorSpace)!==gn,(u!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ne(new Nn(2,2),new zr({name:"BackgroundMaterial",uniforms:fa(Br.background.uniforms),vertexShader:Br.background.vertexShader,fragmentShader:Br.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=je.getTransfer(b.colorSpace)!==gn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,T){_.getRGB(Sh,Ld(n)),e.buffers.color.setClear(Sh.r,Sh.g,Sh.b,T,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,T=1){a.set(_),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:y,dispose:m}}function oM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(W,k,L,D,X){let Y=!1,N=d(W,D,L,k);s!==N&&(s=N,c(s.object)),Y=h(W,D,L,X),Y&&p(W,D,L,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(W,k,L,D),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(W){return n.bindVertexArray(W)}function u(W){return n.deleteVertexArray(W)}function d(W,k,L,D){let X=D.wireframe===!0,Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);let N=W.isInstancedMesh===!0?W.id:0,et=Y[N];et===void 0&&(et={},Y[N]=et);let q=et[L.id];q===void 0&&(q={},et[L.id]=q);let lt=q[X];return lt===void 0&&(lt=f(l()),q[X]=lt),lt}function f(W){let k=[],L=[],D=[];for(let X=0;X<e;X++)k[X]=0,L[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:D,object:W,attributes:{},index:null}}function h(W,k,L,D){let X=s.attributes,Y=k.attributes,N=0,et=L.getAttributes();for(let q in et)if(et[q].location>=0){let Z=X[q],ft=Y[q];if(ft===void 0&&(q==="instanceMatrix"&&W.instanceMatrix&&(ft=W.instanceMatrix),q==="instanceColor"&&W.instanceColor&&(ft=W.instanceColor)),Z===void 0||Z.attribute!==ft||ft&&Z.data!==ft.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function p(W,k,L,D){let X={},Y=k.attributes,N=0,et=L.getAttributes();for(let q in et)if(et[q].location>=0){let Z=Y[q];Z===void 0&&(q==="instanceMatrix"&&W.instanceMatrix&&(Z=W.instanceMatrix),q==="instanceColor"&&W.instanceColor&&(Z=W.instanceColor));let ft={};ft.attribute=Z,Z&&Z.data&&(ft.data=Z.data),X[q]=ft,N++}s.attributes=X,s.attributesNum=N,s.index=D}function y(){let W=s.newAttributes;for(let k=0,L=W.length;k<L;k++)W[k]=0}function g(W){m(W,0)}function m(W,k){let L=s.newAttributes,D=s.enabledAttributes,X=s.attributeDivisors;L[W]=1,D[W]===0&&(n.enableVertexAttribArray(W),D[W]=1),X[W]!==k&&(n.vertexAttribDivisor(W,k),X[W]=k)}function _(){let W=s.newAttributes,k=s.enabledAttributes;for(let L=0,D=k.length;L<D;L++)k[L]!==W[L]&&(n.disableVertexAttribArray(L),k[L]=0)}function T(W,k,L,D,X,Y,N){N===!0?n.vertexAttribIPointer(W,k,L,X,Y):n.vertexAttribPointer(W,k,L,D,X,Y)}function b(W,k,L,D){y();let X=D.attributes,Y=L.getAttributes(),N=k.defaultAttributeValues;for(let et in Y){let q=Y[et];if(q.location>=0){let lt=X[et];if(lt===void 0&&(et==="instanceMatrix"&&W.instanceMatrix&&(lt=W.instanceMatrix),et==="instanceColor"&&W.instanceColor&&(lt=W.instanceColor)),lt!==void 0){let Z=lt.normalized,ft=lt.itemSize,Vt=t.get(lt);if(Vt===void 0)continue;let ct=Vt.buffer,gt=Vt.type,At=Vt.bytesPerElement,Ct=gt===n.INT||gt===n.UNSIGNED_INT||lt.gpuType===Bu;if(lt.isInterleavedBufferAttribute){let _t=lt.data,bt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Zt=lt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let ie=0;ie<q.locationSize;ie++)m(q.location+ie,_t.meshPerAttribute);W.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ie=0;ie<q.locationSize;ie++)g(q.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ie=0;ie<q.locationSize;ie++)T(q.location+ie,ft/q.locationSize,gt,Z,bt*At,(Zt+ft/q.locationSize*ie)*At,Ct)}else{if(lt.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)m(q.location+_t,lt.meshPerAttribute);W.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let _t=0;_t<q.locationSize;_t++)g(q.location+_t);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let _t=0;_t<q.locationSize;_t++)T(q.location+_t,ft/q.locationSize,gt,Z,ft*At,ft/q.locationSize*_t*At,Ct)}}else if(N!==void 0){let Z=N[et];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(q.location,Z);break;case 3:n.vertexAttrib3fv(q.location,Z);break;case 4:n.vertexAttrib4fv(q.location,Z);break;default:n.vertexAttrib1fv(q.location,Z)}}}}_()}function I(){F();for(let W in i){let k=i[W];for(let L in k){let D=k[L];for(let X in D){let Y=D[X];for(let N in Y)u(Y[N].object),delete Y[N];delete D[X]}}delete i[W]}}function w(W){if(i[W.id]===void 0)return;let k=i[W.id];for(let L in k){let D=k[L];for(let X in D){let Y=D[X];for(let N in Y)u(Y[N].object),delete Y[N];delete D[X]}}delete i[W.id]}function x(W){for(let k in i){let L=i[k];for(let D in L){let X=L[D];if(X[W.id]===void 0)continue;let Y=X[W.id];for(let N in Y)u(Y[N].object),delete Y[N];delete X[W.id]}}}function E(W){for(let k in i){let L=i[k],D=W.isInstancedMesh===!0?W.id:0,X=L[D];if(X!==void 0){for(let Y in X){let N=X[Y];for(let et in N)u(N[et].object),delete N[et];delete X[Y]}delete L[D],Object.keys(L).length===0&&delete i[k]}}}function F(){z(),a=!0,s!==r&&(s=r,c(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:z,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function lM(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function cM(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==xr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Bi&&x!==sr&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:I,samples:w}}function uM(n){let t=this,e=null,i=0,r=!1,s=!1,a=new dr,o=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||s&&!g)s?u(null):c();else{let _=s?0:i,T=_*4,b=m.clippingState||null;l.value=b,b=u(p,f,T,h);for(let I=0;I!==T;++I)b[I]=e[I];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,h,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=h+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,b=h;T!==y;++T,b+=4)a.copy(d[T]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Nl=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new sl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $n(5,5,5),s=new zr({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:la});s.uniforms.tEquirect.value=e;let a=new ne(r,s),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=Ti),new oo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},Lm=256,hM=3,fM=20,ig=256,rg=16,dM=3,pM=new Q,mM=new ee,po=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oo(1,10,null),this._boxMesh=new ne(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=pM}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(mM));let g=new oo(i,r,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lm,bm(t))}_fromTexture(t,e){t.mapping===ua||t.mapping===uo?this._setSize(t.image.length===0?Lm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Nm(t,!1,!1),i=Math.log2(t)-hM;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ua||t.mapping===uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gM(),this._integrationMaterial=xM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/rg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-dM)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ig*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yM());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function Nm(n,t,e){return new Nl(n,{minFilter:hs,generateMipmaps:t,type:gr,colorSpace:qo,depthBuffer:e})}function zl(n,t,e){return new zr({name:n,uniforms:t,vertexShader:Ge.cube_vert,fragmentShader:e,side:Qn,blending:la,depthTest:!1,depthWrite:!1})}function gM(){return zl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ig}u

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
	`)}function xM(){return zl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rg}},`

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
	`)}function yM(){return zl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fM}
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
	`)}function zm(){return zl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Um(){return zl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vM(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){let h=f.mapping;if(h===zu||h===Uu)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Nl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===zu||h===Uu,y=h===ua||h===uo;if(p||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new po(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new po(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,h){return h===zu?f.mapping=ua:h===Uu&&(f.mapping=uo),f}function l(f){let h=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function _M(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Xo("WebGLRenderer: "+i+" extension not supported."),r}}}function MM(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let y=s.get(p);y&&(t.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,T=g.count>=65535?el:tl,b=new T(Math.ceil(_/3)*6,1),I=b.array;if(y!==null){let x=y.array;m=y.version;for(let E=0,F=0;E<_;E+=3){let z=x[E+0],W=x[E+1],k=x[E+2];I[F++]=z,I[F++]=W,I[F++]=W,I[F++]=k,I[F++]=k,I[F++]=z}}else{m=g.version;for(let x=0,E=0;x<_;x+=3){let F=x+0,z=x+1,W=x+2;I[E++]=F,I[E++]=z,I[E++]=z,I[E++]=W,I[E++]=W,I[E++]=F}}b.version=m;let w=s.get(p);w&&t.remove(w),s.set(p,b)}function f(p){let y=s.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return s.get(p)}function h(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function bM(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*a,h),e.update(f,i,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let y=0;for(let g=0;g<h;g++)y+=f[g];e.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function SM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:Se("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function EM(n,t,e){let i=new WeakMap,r=new Ln;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;h===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let b=o.attributes.position.count*T,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*I*4*d),x=new Qo(w,b,I,d);x.type=sr,x.needsUpdate=!0;let E=T*4;for(let z=0;z<d;z++){let W=g[z],k=m[z],L=_[z],D=b*I*4*z;for(let X=0;X<W.count;X++){let Y=X*E;h===!0&&(r.fromBufferAttribute(W,X),w[D+Y+0]=r.x,w[D+Y+1]=r.y,w[D+Y+2]=r.z,w[D+Y+3]=0),p===!0&&(r.fromBufferAttribute(k,X),w[D+Y+4]=r.x,w[D+Y+5]=r.y,w[D+Y+6]=r.z,w[D+Y+7]=0),y===!0&&(r.fromBufferAttribute(L,X),w[D+Y+8]=r.x,w[D+Y+9]=r.y,w[D+Y+10]=r.z,w[D+Y+11]=L.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new wt(b,I)},i.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function TM(n,t,e,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var AM={[md]:"LINEAR_TONE_MAPPING",[gd]:"REINHARD_TONE_MAPPING",[xd]:"CINEON_TONE_MAPPING",[El]:"ACES_FILMIC_TONE_MAPPING",[vd]:"AGX_TONE_MAPPING",[_d]:"NEUTRAL_TONE_MAPPING",[yd]:"CUSTOM_TONE_MAPPING"};function wM(n,t,e,i,r,s){let a=new wi(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new En;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new _u({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ne(u,d),h=new bl(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,T=[],b=!1;this.setSize=function(I,w){a.setSize(I,w),o!==null&&o.setSize(I,w),l!==null&&l.setSize(I,w);for(let x=0;x<T.length;x++){let E=T[x];E.setSize&&E.setSize(I,w)}},this.setEffects=function(I){T=I,b=T.length>0&&T[0].isRenderPass===!0;let w=a.width,x=a.height;T.length>0&&o===null&&(o=new wi(w,x,{type:gr,depthBuffer:!1,stencilBuffer:!1}),l=new wi(w,x,{type:gr,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&T.some(F=>F.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ls(w,x),s===!0&&(c.format=fs,c.type=ha)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let F=0;F<T.length;F++){let z=T[F];z.setSize&&z.setSize(w,x),E&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(I,w){if(g||I.toneMapping===Ur&&T.length===0)return!1;if(_=w,w!==null){let x=w.width,E=w.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return b===!1&&I.setRenderTarget(a),m=I.toneMapping,I.toneMapping=Ur,!0},this.hasRenderPass=function(){return b},this.end=function(I,w){I.toneMapping=m,g=!0;let x=a,E=o;for(let F=0;F<T.length;F++){let z=T[F];z.enabled!==!1&&(z.render(I,E,x,w),z.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(p!==I.outputColorSpace||y!==I.toneMapping){p=I.outputColorSpace,y=I.toneMapping,d.defines={},je.getTransfer(p)===gn&&(d.defines.SRGB_TRANSFER="");let F=AM[y];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,I.setRenderTarget(_),I.render(f,h),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var sg=new Ai,ag=new ls(1,1),og=new al(1),lg=new Qo,cg=new fu,ug=new sl,Fm=[],Bm=[],Om=new Float32Array(16),Hm=new Float32Array(9),Gm=new Float32Array(4);function mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Fm[r];if(s===void 0&&(s=new Float32Array(r),Fm[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function ti(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ei(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ah(n,t){let e=Bm[t];e===void 0&&(e=new Int32Array(t),Bm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function RM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2fv(this.addr,t),ei(e,t)}}function IM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;n.uniform3fv(this.addr,t),ei(e,t)}}function PM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4fv(this.addr,t),ei(e,t)}}function kM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Gm.set(i),n.uniformMatrix2fv(this.addr,!1,Gm),ei(e,i)}}function DM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Hm.set(i),n.uniformMatrix3fv(this.addr,!1,Hm),ei(e,i)}}function LM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Om.set(i),n.uniformMatrix4fv(this.addr,!1,Om),ei(e,i)}}function NM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function zM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2iv(this.addr,t),ei(e,t)}}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;n.uniform3iv(this.addr,t),ei(e,t)}}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4iv(this.addr,t),ei(e,t)}}function BM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function OM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;n.uniform2uiv(this.addr,t),ei(e,t)}}function HM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;n.uniform3uiv(this.addr,t),ei(e,t)}}function GM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;n.uniform4uiv(this.addr,t),ei(e,t)}}function wh(n){return n.version===0&&(n.compareFunction=Id,n.needsUpdate=!0),n}function VM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=wh(ag):s=sg,e.setTexture2D(t||s,r)}function WM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||cg,r)}function XM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=wh(og):s=ug,e.setTextureCube(t||s,r)}function YM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||lg,r)}function KM(n){switch(n){case 5126:return RM;case 35664:return CM;case 35665:return IM;case 35666:return PM;case 35674:return kM;case 35675:return DM;case 35676:return LM;case 5124:case 35670:return NM;case 35667:case 35671:return zM;case 35668:case 35672:return UM;case 35669:case 35673:return FM;case 5125:return BM;case 36294:return OM;case 36295:return HM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return YM}}function ZM(n,t){n.uniform1fv(this.addr,t)}function qM(n,t){let e=mo(t,this.size,2);n.uniform2fv(this.addr,e)}function JM(n,t){let e=mo(t,this.size,3);n.uniform3fv(this.addr,e)}function $M(n,t){let e=mo(t,this.size,4);n.uniform4fv(this.addr,e)}function jM(n,t){let e=mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function QM(n,t){let e=mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t2(n,t){let e=mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e2(n,t){n.uniform1iv(this.addr,t)}function n2(n,t){n.uniform2iv(this.addr,t)}function i2(n,t){n.uniform3iv(this.addr,t)}function r2(n,t){n.uniform4iv(this.addr,t)}function s2(n,t){n.uniform1uiv(this.addr,t)}function a2(n,t){n.uniform2uiv(this.addr,t)}function o2(n,t){n.uniform3uiv(this.addr,t)}function l2(n,t){n.uniform4uiv(this.addr,t)}function c2(n,t,e){let i=this.cache,r=t.length,s=Ah(e,r);ti(i,s)||(n.uniform1iv(this.addr,s),ei(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=wh(ag):a=sg;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function u2(n,t,e){let i=this.cache,r=t.length,s=Ah(e,r);ti(i,s)||(n.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||cg,s[a])}function h2(n,t,e){let i=this.cache,r=t.length,s=Ah(e,r);ti(i,s)||(n.uniform1iv(this.addr,s),ei(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wh(og):a=ug;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function f2(n,t,e){let i=this.cache,r=t.length,s=Ah(e,r);ti(i,s)||(n.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||lg,s[a])}function d2(n){switch(n){case 5126:return ZM;case 35664:return qM;case 35665:return JM;case 35666:return $M;case 35674:return jM;case 35675:return QM;case 35676:return t2;case 5124:case 35670:return e2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return r2;case 5125:return s2;case 36294:return a2;case 36295:return o2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return f2}}var Xd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=KM(e.type)}},Yd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d2(e.type)}},Kd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},Vd=/(\w+)(\])?(\[|\.)?/g;function Vm(n,t){n.seq.push(t),n.map[t.id]=t}function p2(n,t,e){let i=n.name,r=i.length;for(Vd.lastIndex=0;;){let s=Vd.exec(i),a=Vd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Vm(e,c===void 0?new Xd(o,n,t):new Yd(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Kd(o),Vm(e,d)),e=d}}}var fo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);p2(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Wm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var m2=37297,g2=0;function x2(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Xm=new Pe;function y2(n){je._getMatrix(Xm,je.workingColorSpace,n);let t=`mat3( ${Xm.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(n)){case Jo:return[t,"LinearTransferOETF"];case gn:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ym(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+x2(n.getShaderSource(t),o)}else return s}function v2(n,t){let e=y2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _2={[md]:"Linear",[gd]:"Reinhard",[xd]:"Cineon",[El]:"ACESFilmic",[vd]:"AgX",[_d]:"Neutral",[yd]:"Custom"};function M2(n,t){let e=_2[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eh=new Q;function b2(){je.getLuminanceCoefficients(Eh);let n=Eh.x.toFixed(4),t=Eh.y.toFixed(4),e=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function E2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function T2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ll(n){return n!==""}function Km(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(n){return n.replace(A2,w2)}function w2(n,t){let e=Ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zd(e)}var R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qm(n){return n.replace(R2,C2)}function C2(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var I2={[oa]:"SHADOWMAP_TYPE_PCF",[lo]:"SHADOWMAP_TYPE_VSM"};function P2(n){return I2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k2={[uo]:"ENVMAP_MODE_REFRACTION"};function D2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L2={[Nu]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function N2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":L2[n.combine]||"ENVMAP_BLENDING_NONE"}function z2(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=P2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D2(e),d=N2(e),f=S2(e),h=E2(s),p=r.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ll).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ll).join(`
`),g.length>0&&(g+=`
`)):(y=[Jm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),g=[Jm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ur?"#define TONE_MAPPING":"",e.toneMapping!==Ur?Ge.tonemapping_pars_fragment:"",e.toneMapping!==Ur?M2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,v2("linearToOutputTexel",e.outputColorSpace),b2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ll).join(`
`)),a=Zd(a),a=Km(a,e),a=Zm(a,e),o=Zd(o),o=Km(o,e),o=Zm(o,e),a=qm(a),o=qm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,T=m+g+o,b=Wm(r,r.VERTEX_SHADER,_),I=Wm(r,r.FRAGMENT_SHADER,T);r.attachShader(p,b),r.attachShader(p,I),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(z){if(n.debug.checkShaderErrors){let W=r.getProgramInfoLog(p)||"",k=r.getShaderInfoLog(b)||"",L=r.getShaderInfoLog(I)||"",D=W.trim(),X=k.trim(),Y=L.trim(),N=!0,et=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,b,I);else{let q=Ym(r,b,"vertex"),lt=Ym(r,I,"fragment");Se("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+D+`
`+q+`
`+lt)}else D!==""?Ee("WebGLProgram: Program Info Log:",D):(X===""||Y==="")&&(et=!1);et&&(z.diagnostics={runnable:N,programLog:D,vertexShader:{log:X,prefix:y},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(b),r.deleteShader(I),x=new fo(r,p),E=T2(r,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(p,m2)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=I,this}var U2=0,qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jd(t),e.set(t,i)),i}},Jd=class{constructor(t){this.id=U2++,this.code=t,this.usedTimes=0}};function F2(n){return n===Us||n===Il||n===Pl}function B2(n,t,e,i,r,s){let a=new ja,o=new qd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,F,z,W,k){let L=z.fog,D=W.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||X,Y),et=f[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ee("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let lt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=lt!==void 0?lt.length:0,ft=0;D.morphAttributes.position!==void 0&&(ft=1),D.morphAttributes.normal!==void 0&&(ft=2),D.morphAttributes.color!==void 0&&(ft=3);let Vt,ct,gt,At;if(et){let qt=Br[et];Vt=qt.vertexShader,ct=qt.fragmentShader}else{Vt=x.vertexShader,ct=x.fragmentShader;let qt=o.getVertexShaderStage(x),fn=o.getFragmentShaderStage(x);o.update(x,qt,fn),gt=qt.id,At=fn.id}let Ct=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),bt=W.isInstancedMesh===!0,Zt=W.isBatchedMesh===!0,ie=!!x.map,be=!!x.matcap,De=!!N,yt=De&&N.isPMREMTexture===!0,kt=!!x.aoMap,It=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,Ot=!!x.normalMap,Me=!!x.displacementMap,Qt=!!x.emissiveMap,ye=!!x.metalnessMap,ve=!!x.roughnessMap,re=x.anisotropy>0,J=x.clearcoat>0,Ye=x.diffuseRoughness>0,fe=x.dispersion>0,zt=x.retroreflectivity>0,Et=x.iridescence>0,Ue=x.sheen>0,ce=x.transmission>0,de=re&&!!x.anisotropyMap,B=J&&!!x.clearcoatMap,R=J&&!!x.clearcoatNormalMap,st=J&&!!x.clearcoatRoughnessMap,G=Ye&&!!x.diffuseRoughnessMap,tt=Et&&!!x.iridescenceMap,Rt=Et&&!!x.iridescenceThicknessMap,Dt=Ue&&!!x.sheenColorMap,pt=Ue&&!!x.sheenRoughnessMap,xt=!!x.specularMap,Ut=!!x.specularColorMap,K=!!x.specularIntensityMap,vt=ce&&!!x.transmissionMap,mt=ce&&!!x.thicknessMap,Bt=!!x.gradientMap,Ft=!!x.alphaMap,Ht=x.alphaTest>0,pe=!!x.alphaHash,Le=!!x.extensions,Pt=Ur;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Pt=n.toneMapping);let xe=yt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ce={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Vt,fragmentShader:ct,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Zt,batchingColor:Zt&&W._colorsTexture!==null,instancing:bt,instancingColor:bt&&W.instanceColor!==null,instancingMorph:bt&&W.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ie,matcap:be,envMap:De,envMapMode:De&&N.mapping,envMapPMREM:yt,envMapMaxLod:yt?xe.length-1:null,envMapSize:yt?xe[0].width:null,aoMap:kt,lightMap:It,bumpMap:Gt,normalMap:Ot,displacementMap:Me,emissiveMap:Qt,normalMapObjectSpace:Ot&&x.normalMapType===hm,normalMapTangentSpace:Ot&&x.normalMapType===kl,packedNormalMap:Ot&&x.normalMapType===kl&&F2(x.normalMap.format),metalnessMap:ye,roughnessMap:ve,anisotropy:re,anisotropyMap:de,clearcoat:J,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:st,diffuseRoughness:Ye,diffuseRoughnessMap:G,dispersion:fe,retroreflection:zt,iridescence:Et,iridescenceMap:tt,iridescenceThicknessMap:Rt,sheen:Ue,sheenColorMap:Dt,sheenRoughnessMap:pt,specularMap:xt,specularColorMap:Ut,specularIntensityMap:K,transmission:ce,transmissionMap:vt,thicknessMap:mt,gradientMap:Bt,opaque:x.transparent===!1&&x.blending===co&&x.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Ht,alphaHash:pe,combine:x.combine,mapUv:ie&&h(x.map.channel),aoMapUv:kt&&h(x.aoMap.channel),lightMapUv:It&&h(x.lightMap.channel),bumpMapUv:Gt&&h(x.bumpMap.channel),normalMapUv:Ot&&h(x.normalMap.channel),displacementMapUv:Me&&h(x.displacementMap.channel),emissiveMapUv:Qt&&h(x.emissiveMap.channel),metalnessMapUv:ye&&h(x.metalnessMap.channel),roughnessMapUv:ve&&h(x.roughnessMap.channel),anisotropyMapUv:de&&h(x.anisotropyMap.channel),clearcoatMapUv:B&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:pt&&h(x.sheenRoughnessMap.channel),specularMapUv:xt&&h(x.specularMap.channel),specularColorMapUv:Ut&&h(x.specularColorMap.channel),specularIntensityMapUv:K&&h(x.specularIntensityMap.channel),transmissionMapUv:vt&&h(x.transmissionMap.channel),thicknessMapUv:mt&&h(x.thicknessMap.channel),alphaMapUv:Ft&&h(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ot||re),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!D.attributes.uv&&(ie||Ft),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ft,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(qt=>qt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:ie&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===gn,decodeVideoTextureEmissive:Qt&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===gn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pi,flipSided:x.side===Qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function y(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)E.push(F),E.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(g(E,x),m(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let E=f[x.type],F;if(E){let z=Br[E];F=Pm.clone(z.uniforms)}else F=x.uniforms;return F}function T(x,E){let F=u.get(E);return F!==void 0?++F.usedTimes:(F=new z2(n,E,x,r),c.push(F),u.set(E,F)),F}function b(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:w}}function O2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function H2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function $m(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function jm(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,y,g,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:h,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,h,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let T=o(f,h,p,y,g,m);p.transmission>0?i.push(T):p.transparent===!0?r.push(T):e.push(T)}function c(f,h,p,y,g,m){let _=o(f,h,p,y,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function u(f,h){e.length>1&&e.sort(f||H2),i.length>1&&i.sort(h||$m),r.length>1&&r.sort(h||$m)}function d(){for(let f=t,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function G2(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new jm,n.set(i,[a])):r>=s.length?(a=new jm,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function V2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new ee};break;case"SpotLight":e={position:new Q,direction:new Q,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function W2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var X2=0;function Y2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function K2(n){let t=new V2,e=W2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let r=new Q,s=new rn,a=new rn;function o(c){let u=0,d=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let h=0,p=0,y=0,g=0,m=0,_=0,T=0,b=0,I=0,w=0,x=0,E=0,F=0,z=0;c.sort(Y2);for(let k=0,L=c.length;k<L;k++){let D=c[k],X=D.color,Y=D.intensity,N=D.distance,et=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Us?et=D.shadow.map.texture:et=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=X.r*Y,d+=X.g*Y,f+=X.b*Y;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],Y);z++}else if(D.isSunLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let lt=D.shadow,Z=e.get(D);Z.shadowIntensity=lt.intensity,Z.shadowBias=lt.bias,Z.shadowNormalBias=lt.normalBias,Z.shadowRadius=lt.radius,Z.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=et;let ft=lt.getViewportCount();for(let Vt=0;Vt<ft;Vt++)i.sunShadowMatrix[y+Vt]=lt.getMatrix(Vt),i.sunShadowCascade[y+Vt]=lt._cascadeData[Vt];y+=ft,p++}i.sun[h]=q,h++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let lt=D.shadow,Z=e.get(D);Z.shadowIntensity=lt.intensity,Z.shadowBias=lt.bias,Z.shadowNormalBias=lt.normalBias,Z.shadowRadius=lt.radius,Z.shadowMapSize=lt.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=et,i.directionalShadowMatrix[g]=D.shadow.matrix,I++}i.directional[g]=q,g++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(X).multiplyScalar(Y),q.distance=N,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[_]=q;let lt=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,lt.updateMatrices(D),D.castShadow&&F++),i.spotLightMatrix[_]=lt.matrix,D.castShadow){let Z=e.get(D);Z.shadowIntensity=lt.intensity,Z.shadowBias=lt.bias,Z.shadowNormalBias=lt.normalBias,Z.shadowRadius=lt.radius,Z.shadowMapSize=lt.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=et,x++}_++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(X).multiplyScalar(Y),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=q,T++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let lt=D.shadow,Z=e.get(D);Z.shadowIntensity=lt.intensity,Z.shadowBias=lt.bias,Z.shadowNormalBias=lt.normalBias,Z.shadowRadius=lt.radius,Z.shadowMapSize=lt.mapSize,Z.shadowCameraNear=lt.camera.near,Z.shadowCameraFar=lt.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=et,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=q,m++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(Y),q.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[b]=q,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let W=i.hash;(W.sunLength!==h||W.directionalLength!==g||W.pointLength!==m||W.spotLength!==_||W.rectAreaLength!==T||W.hemiLength!==b||W.numSunShadows!==p||W.numDirectionalShadows!==I||W.numPointShadows!==w||W.numSpotShadows!==x||W.numSpotMaps!==E||W.numLightProbes!==z)&&(i.sun.length=h,i.directional.length=g,i.spot.length=_,i.rectArea.length=T,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-F,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=z,W.sunLength=h,W.directionalLength=g,W.pointLength=m,W.spotLength=_,W.rectAreaLength=T,W.hemiLength=b,W.numSunShadows=p,W.numDirectionalShadows=I,W.numPointShadows=w,W.numSpotShadows=x,W.numSpotMaps=E,W.numLightProbes=z,i.version=X2++)}function l(c,u){let d=0,f=0,h=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let b=c[_];if(b.isSunLight){let I=i.sun[d];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),f++}else if(b.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let I=i.rectArea[y];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let I=i.point[h];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Qm(n){let t=new K2(n),e=[],i=[],r=[];function s(d){u.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z2(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Qm(n),t.set(r,[o])):s>=a.length?(o=new Qm(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
}`,$2=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],j2=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],tg=new rn,Dl=new Q,Wd=new Q;function Q2(n,t,e){let i=new Cs,r=new wt,s=new wt,a=new Ln,o=new Mu,l=new bu,c={},u=e.maxTextureSize,d={[zs]:Qn,[Qn]:zs,[pi]:pi},f=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:q2,fragmentShader:J2}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new En;p.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ne(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let m=this.type;this.render=function(w,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Gp&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let F=n.getRenderTarget(),z=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),k=n.state;k.setBlending(la),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=w.length;D<X;D++){let Y=w[D],N=Y.shadow;if(N===void 0){Ee("WebGLShadowMap:",Y,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let et=N.getFrameExtents();r.multiply(et),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/et.x),r.x=s.x*et.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/et.y),r.y=s.y*et.y,N.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=q,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===lo){if(Y.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new wi(r.x,r.y,{format:Us,type:gr,minFilter:Ti,magFilter:Ti,generateMipmaps:!1}),N.map.texture.name=Y.name+".shadowMap",N.map.depthTexture=new ls(r.x,r.y,sr),N.map.depthTexture.name=Y.name+".shadowMapDepth",N.map.depthTexture.format=as,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ai,N.map.depthTexture.magFilter=ai}else Y.isPointLight?(N.map=new Nl(r.x),N.map.depthTexture=new al(r.x,mr)):(N.map=new wi(r.x,r.y),N.map.depthTexture=new ls(r.x,r.y,mr)),N.map.depthTexture.name=Y.name+".shadowMap",N.map.depthTexture.format=as,this.type===oa?(N.map.depthTexture.compareFunction=q?Cd:Rd,N.map.depthTexture.minFilter=Ti,N.map.depthTexture.magFilter=Ti):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ai,N.map.depthTexture.magFilter=ai);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let lt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Y.isPointLight!==!0&&N.updateMatrices(Y,E);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:E.layers;for(let ft=0;ft<lt;ft++){let Vt=N.getCamera(ft);if(Y.isPointLight){let ct=N.camera,gt=N.matrix,At=Y.distance||ct.far;At!==ct.far&&(ct.far=At,ct.updateProjectionMatrix()),Dl.setFromMatrixPosition(Y.matrixWorld),ct.position.copy(Dl),Wd.copy(ct.position),Wd.add($2[ft]),ct.up.copy(j2[ft]),ct.lookAt(Wd),ct.updateMatrixWorld(),gt.makeTranslation(-Dl.x,-Dl.y,-Dl.z),tg.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),N._frustum.setFromProjectionMatrix(tg,ct.coordinateSystem,ct.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,ft),n.clear();else{ft===0&&(n.setRenderTarget(N.map),n.clear());let ct=N.getViewport(ft);a.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),k.viewport(a)}i=N.getFrustum(ft),b(x,E,Vt,Y,Z,this.type)}N.isPointLightShadow!==!0&&this.type===lo&&_(N,E),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,z,W)};function _(w,x){let E=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new wi(r.x,r.y,{format:Us,type:gr}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,y,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,E,h,y,null)}function T(w,x,E,F){let z=null,W=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(W!==void 0)z=W;else if(z=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=z.uuid,L=x.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let X=D[L];X===void 0&&(X=z.clone(),D[L]=X,x.addEventListener("dispose",I)),z=X}if(z.visible=x.visible,z.wireframe=x.wireframe,F===lo?z.side=x.shadowSide!==null?x.shadowSide:x.side:z.side=x.shadowSide!==null?x.shadowSide:d[x.side],z.alphaMap=x.alphaMap,z.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,z.map=x.map,z.clipShadows=x.clipShadows,z.clippingPlanes=x.clippingPlanes,z.clipIntersection=x.clipIntersection,z.displacementMap=x.displacementMap,z.displacementScale=x.displacementScale,z.displacementBias=x.displacementBias,z.wireframeLinewidth=x.wireframeLinewidth,z.linewidth=x.linewidth,E.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let k=n.properties.get(z);k.light=E}return z}function b(w,x,E,F,z,W){if(w.visible===!1)return;if(w.layers.test(z)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&W===lo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let D=t.update(w),X=w.material;if(Array.isArray(X)){let Y=D.groups;for(let N=0,et=Y.length;N<et;N++){let q=Y[N],lt=X[q.materialIndex];if(lt&&lt.visible){let Z=T(w,lt,F,W);w.onBeforeShadow(n,w,x,E,D,Z,q),n.renderBufferDirect(E,null,D,Z,w,q),w.onAfterShadow(n,w,x,E,D,Z,q)}}}else if(X.visible){let Y=T(w,X,F,W);w.onBeforeShadow(n,w,x,E,D,Y,null),n.renderBufferDirect(E,null,D,Y,w,null),w.onAfterShadow(n,w,x,E,D,Y,null)}}let L=w.children;for(let D=0,X=L.length;D<X;D++)b(L[D],x,E,F,z,W)}function I(w){w.target.removeEventListener("dispose",I);for(let E in c){let F=c[E],z=w.target.uuid;z in F&&(F[z].dispose(),delete F[z])}}}function tb(n,t){function e(){let K=!1,vt=new Ln,mt=null,Bt=new Ln(0,0,0,0);return{setMask:function(Ft){mt!==Ft&&!K&&(n.colorMask(Ft,Ft,Ft,Ft),mt=Ft)},setLocked:function(Ft){K=Ft},setClear:function(Ft,Ht,pe,Le,Pt){Pt===!0&&(Ft*=Le,Ht*=Le,pe*=Le),vt.set(Ft,Ht,pe,Le),Bt.equals(vt)===!1&&(n.clearColor(Ft,Ht,pe,Le),Bt.copy(vt))},reset:function(){K=!1,mt=null,Bt.set(-1,0,0,0)}}}function i(){let K=!1,vt=!1,mt=null,Bt=null,Ft=null;return{setReversed:function(Ht){if(vt!==Ht){let pe=t.get("EXT_clip_control");Ht?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),vt=Ht;let Le=Ft;Ft=null,this.setClear(Le)}},getReversed:function(){return vt},setTest:function(Ht){Ht?_t(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(Ht){mt!==Ht&&!K&&(n.depthMask(Ht),mt=Ht)},setFunc:function(Ht){if(vt&&(Ht=Mm[Ht]),Bt!==Ht){switch(Ht){case tu:n.depthFunc(n.NEVER);break;case eu:n.depthFunc(n.ALWAYS);break;case nu:n.depthFunc(n.LESS);break;case Ka:n.depthFunc(n.LEQUAL);break;case iu:n.depthFunc(n.EQUAL);break;case ru:n.depthFunc(n.GEQUAL);break;case su:n.depthFunc(n.GREATER);break;case au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=Ht}},setLocked:function(Ht){K=Ht},setClear:function(Ht){Ft!==Ht&&(Ft=Ht,vt&&(Ht=1-Ht),n.clearDepth(Ht))},reset:function(){K=!1,mt=null,Bt=null,Ft=null,vt=!1}}}function r(){let K=!1,vt=null,mt=null,Bt=null,Ft=null,Ht=null,pe=null,Le=null,Pt=null;return{setTest:function(xe){K||(xe?_t(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(xe){vt!==xe&&!K&&(n.stencilMask(xe),vt=xe)},setFunc:function(xe,Ce,qt){(mt!==xe||Bt!==Ce||Ft!==qt)&&(n.stencilFunc(xe,Ce,qt),mt=xe,Bt=Ce,Ft=qt)},setOp:function(xe,Ce,qt){(Ht!==xe||pe!==Ce||Le!==qt)&&(n.stencilOp(xe,Ce,qt),Ht=xe,pe=Ce,Le=qt)},setLocked:function(xe){K=xe},setClear:function(xe){Pt!==xe&&(n.clearStencil(xe),Pt=xe)},reset:function(){K=!1,vt=null,mt=null,Bt=null,Ft=null,Ht=null,pe=null,Le=null,Pt=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],y=null,g=!1,m=null,_=null,T=null,b=null,I=null,w=null,x=null,E=new ee(0,0,0),F=0,z=!1,W=null,k=null,L=null,D=null,X=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,et=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),N=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),N=et>=2);let lt=null,Z={},ft=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),ct=new Ln().fromArray(ft),gt=new Ln().fromArray(Vt);function At(K,vt,mt,Bt){let Ft=new Uint8Array(4),Ht=n.createTexture();n.bindTexture(K,Ht),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pe=0;pe<mt;pe++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(vt+pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return Ht}let Ct={};Ct[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(Ka),Gt(!1),Ot(cd),_t(n.CULL_FACE),kt(la);function _t(K){u[K]!==!0&&(n.enable(K),u[K]=!0)}function bt(K){u[K]!==!1&&(n.disable(K),u[K]=!1)}function Zt(K,vt){return f[K]!==vt?(n.bindFramebuffer(K,vt),f[K]=vt,K===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),K===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function ie(K,vt){let mt=p,Bt=!1;if(K){mt=h.get(vt),mt===void 0&&(mt=[],h.set(vt,mt));let Ft=K.textures;if(mt.length!==Ft.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Ht=0,pe=Ft.length;Ht<pe;Ht++)mt[Ht]=n.COLOR_ATTACHMENT0+Ht;mt.length=Ft.length,Bt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(mt)}function be(K){return y!==K?(n.useProgram(K),y=K,!0):!1}let De={[ca]:n.FUNC_ADD,[Wp]:n.FUNC_SUBTRACT,[Xp]:n.FUNC_REVERSE_SUBTRACT};De[Yp]=n.MIN,De[Kp]=n.MAX;let yt={[Zp]:n.ZERO,[qp]:n.ONE,[Jp]:n.SRC_COLOR,[dd]:n.SRC_ALPHA,[nm]:n.SRC_ALPHA_SATURATE,[tm]:n.DST_COLOR,[jp]:n.DST_ALPHA,[$p]:n.ONE_MINUS_SRC_COLOR,[pd]:n.ONE_MINUS_SRC_ALPHA,[em]:n.ONE_MINUS_DST_COLOR,[Qp]:n.ONE_MINUS_DST_ALPHA,[im]:n.CONSTANT_COLOR,[rm]:n.ONE_MINUS_CONSTANT_COLOR,[sm]:n.CONSTANT_ALPHA,[am]:n.ONE_MINUS_CONSTANT_ALPHA};function kt(K,vt,mt,Bt,Ft,Ht,pe,Le,Pt,xe){if(K===la){g===!0&&(bt(n.BLEND),g=!1);return}if(g===!1&&(_t(n.BLEND),g=!0),K!==Vp){if(K!==m||xe!==z){if((_!==ca||I!==ca)&&(n.blendEquation(n.FUNC_ADD),_=ca,I=ca),xe)switch(K){case co:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ud:n.blendFunc(n.ONE,n.ONE);break;case hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Se("WebGLState: Invalid blending: ",K);break}else switch(K){case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ud:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hd:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fd:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",K);break}T=null,b=null,w=null,x=null,E.set(0,0,0),F=0,m=K,z=xe}return}Ft=Ft||vt,Ht=Ht||mt,pe=pe||Bt,(vt!==_||Ft!==I)&&(n.blendEquationSeparate(De[vt],De[Ft]),_=vt,I=Ft),(mt!==T||Bt!==b||Ht!==w||pe!==x)&&(n.blendFuncSeparate(yt[mt],yt[Bt],yt[Ht],yt[pe]),T=mt,b=Bt,w=Ht,x=pe),(Le.equals(E)===!1||Pt!==F)&&(n.blendColor(Le.r,Le.g,Le.b,Pt),E.copy(Le),F=Pt),m=K,z=!1}function It(K,vt){K.side===pi?bt(n.CULL_FACE):_t(n.CULL_FACE);let mt=K.side===Qn;vt&&(mt=!mt),Gt(mt),K.blending===co&&K.transparent===!1?kt(la):kt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),s.setMask(K.colorWrite);let Bt=K.stencilWrite;o.setTest(Bt),Bt&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Qt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(K){W!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),W=K)}function Ot(K){K!==Op?(_t(n.CULL_FACE),K!==k&&(K===cd?n.cullFace(n.BACK):K===Hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),k=K}function Me(K){K!==L&&(N&&n.lineWidth(K),L=K)}function Qt(K,vt,mt){K?(_t(n.POLYGON_OFFSET_FILL),(D!==vt||X!==mt)&&(D=vt,X=mt,a.getReversed()&&(vt=-vt,mt=-mt),n.polygonOffset(vt,mt))):bt(n.POLYGON_OFFSET_FILL)}function ye(K){K?_t(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function ve(K){K===void 0&&(K=n.TEXTURE0+Y-1),lt!==K&&(n.activeTexture(K),lt=K)}function re(K,vt,mt){mt===void 0&&(lt===null?mt=n.TEXTURE0+Y-1:mt=lt);let Bt=Z[mt];Bt===void 0&&(Bt={type:void 0,texture:void 0},Z[mt]=Bt),(Bt.type!==K||Bt.texture!==vt)&&(lt!==mt&&(n.activeTexture(mt),lt=mt),n.bindTexture(K,vt||Ct[K]),Bt.type=K,Bt.texture=vt)}function J(){let K=Z[lt];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Ye(){try{n.compressedTexImage2D(...arguments)}catch(K){Se("WebGLState:",K)}}function fe(){try{n.compressedTexImage3D(...arguments)}catch(K){Se("WebGLState:",K)}}function zt(){try{n.texSubImage2D(...arguments)}catch(K){Se("WebGLState:",K)}}function Et(){try{n.texSubImage3D(...arguments)}catch(K){Se("WebGLState:",K)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(K){Se("WebGLState:",K)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch(K){Se("WebGLState:",K)}}function de(){try{n.texStorage2D(...arguments)}catch(K){Se("WebGLState:",K)}}function B(){try{n.texStorage3D(...arguments)}catch(K){Se("WebGLState:",K)}}function R(){try{n.texImage2D(...arguments)}catch(K){Se("WebGLState:",K)}}function st(){try{n.texImage3D(...arguments)}catch(K){Se("WebGLState:",K)}}function G(K){return d[K]!==void 0?d[K]:n.getParameter(K)}function tt(K,vt){d[K]!==vt&&(n.pixelStorei(K,vt),d[K]=vt)}function Rt(K){ct.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),ct.copy(K))}function Dt(K){gt.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),gt.copy(K))}function pt(K,vt){let mt=c.get(vt);mt===void 0&&(mt=new WeakMap,c.set(vt,mt));let Bt=mt.get(K);Bt===void 0&&(Bt=n.getUniformBlockIndex(vt,K.name),n.uniformBlockBinding(vt,Bt,Bt),mt.set(K,Bt))}function xt(K,vt,mt){let Ft=c.get(vt).get(K);l[Ft]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ft,mt),l[Ft]=mt)}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},lt=null,Z={},f={},l={},h=new WeakMap,p=[],y=null,g=!1,m=null,_=null,T=null,b=null,I=null,w=null,x=null,E=new ee(0,0,0),F=0,z=!1,W=null,k=null,L=null,D=null,X=null,ct.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:_t,disable:bt,bindFramebuffer:Zt,drawBuffers:ie,useProgram:be,setBlending:kt,setMaterial:It,setFlipSided:Gt,setCullFace:Ot,setLineWidth:Me,setPolygonOffset:Qt,setScissorTest:ye,activeTexture:ve,bindTexture:re,unbindTexture:J,compressedTexImage2D:Ye,compressedTexImage3D:fe,texImage2D:R,texImage3D:st,pixelStorei:tt,getParameter:G,updateUBOMapping:pt,uniformBlockBinding:xt,texStorage2D:de,texStorage3D:B,texSubImage2D:zt,texSubImage3D:Et,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ce,scissor:Rt,viewport:Dt,reset:Ut}}function eb(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,y=new FinalizationRegistry(B=>p.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,R){return g?new OffscreenCanvas(B,R):$o("canvas")}function _(B,R,st){let G=1,tt=de(B);if((tt.width>st||tt.height>st)&&(G=st/Math.max(tt.width,tt.height)),G<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Rt=Math.floor(G*tt.width),Dt=Math.floor(G*tt.height);f===void 0&&(f=m(Rt,Dt));let pt=R?m(Rt,Dt):f;return pt.width=Rt,pt.height=Dt,pt.getContext("2d").drawImage(B,0,0,Rt,Dt),Ee("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Rt+"x"+Dt+")."),pt}else return"data"in B&&Ee("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),B;return B}function T(B){return B.generateMipmaps}function b(B){n.generateMipmap(B)}function I(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(B,R,st,G,tt,Rt=!1){if(B!==null){if(n[B]!==void 0)return n[B];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Dt;G&&(Dt=t.get("EXT_texture_norm16"),Dt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=R;if(R===n.RED&&(st===n.FLOAT&&(pt=n.R32F),st===n.HALF_FLOAT&&(pt=n.R16F),st===n.UNSIGNED_BYTE&&(pt=n.R8),st===n.UNSIGNED_SHORT&&Dt&&(pt=Dt.R16_EXT),st===n.SHORT&&Dt&&(pt=Dt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.R8UI),st===n.UNSIGNED_SHORT&&(pt=n.R16UI),st===n.UNSIGNED_INT&&(pt=n.R32UI),st===n.BYTE&&(pt=n.R8I),st===n.SHORT&&(pt=n.R16I),st===n.INT&&(pt=n.R32I)),R===n.RG&&(st===n.FLOAT&&(pt=n.RG32F),st===n.HALF_FLOAT&&(pt=n.RG16F),st===n.UNSIGNED_BYTE&&(pt=n.RG8),st===n.UNSIGNED_SHORT&&Dt&&(pt=Dt.RG16_EXT),st===n.SHORT&&Dt&&(pt=Dt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RG8UI),st===n.UNSIGNED_SHORT&&(pt=n.RG16UI),st===n.UNSIGNED_INT&&(pt=n.RG32UI),st===n.BYTE&&(pt=n.RG8I),st===n.SHORT&&(pt=n.RG16I),st===n.INT&&(pt=n.RG32I)),R===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),st===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),st===n.UNSIGNED_INT&&(pt=n.RGB32UI),st===n.BYTE&&(pt=n.RGB8I),st===n.SHORT&&(pt=n.RGB16I),st===n.INT&&(pt=n.RGB32I)),R===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),st===n.UNSIGNED_INT&&(pt=n.RGBA32UI),st===n.BYTE&&(pt=n.RGBA8I),st===n.SHORT&&(pt=n.RGBA16I),st===n.INT&&(pt=n.RGBA32I)),R===n.RGB&&(st===n.UNSIGNED_SHORT&&Dt&&(pt=Dt.RGB16_EXT),st===n.SHORT&&Dt&&(pt=Dt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),R===n.RGBA){let xt=Rt?Jo:je.getTransfer(tt);st===n.FLOAT&&(pt=n.RGBA32F),st===n.HALF_FLOAT&&(pt=n.RGBA16F),st===n.UNSIGNED_BYTE&&(pt=xt===gn?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Dt&&(pt=Dt.RGBA16_EXT),st===n.SHORT&&Dt&&(pt=Dt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function x(B,R){let st;return B?R===null||R===mr||R===ha?st=n.DEPTH24_STENCIL8:R===sr?st=n.DEPTH32F_STENCIL8:R===ho&&(st=n.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===mr||R===ha?st=n.DEPTH_COMPONENT24:R===sr?st=n.DEPTH_COMPONENT32F:R===ho&&(st=n.DEPTH_COMPONENT16),st}function E(B,R){return T(B)===!0||B.isFramebufferTexture&&B.minFilter!==ai&&B.minFilter!==Ti?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function F(B){let R=new WeakRef(B);i.get(B).__ref=R,p.add(R),y.register(B,R,R)}function z(B){let R=i.get(B).__ref;R!==void 0&&(p.delete(R),y.unregister(R))}function W(B){L(B.target)}function k(B){D(B.target)}function L(B){B.removeEventListener("dispose",W),z(B),Y(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&d.delete(B)}function D(B){B.removeEventListener("dispose",k),z(B),et(B)}function X(){for(let B of p){let R=B.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):L(R))}p.clear(),d.clear()}function Y(B){let R=i.get(B);if(R.__webglInit===void 0)return;let st=B.source,G=h.get(st);if(G){let tt=G[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&N(B),Object.keys(G).length===0&&h.delete(st)}i.remove(B)}function N(B){let R=i.get(B);n.deleteTexture(R.__webglTexture);let st=B.source,G=h.get(st);delete G[R.__cacheKey],a.memory.textures--}function et(B){let R=i.get(B);R.__depthDisposeCallback&&R.__depthDisposeCallback();let st=B.depthTexture;if(st&&st.renderTarget===B&&L(st),B.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let Rt=0;Rt<R.__webglFramebuffer[tt].length;Rt++)n.deleteFramebuffer(R.__webglFramebuffer[tt][Rt]);else n.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)n.deleteFramebuffer(R.__webglFramebuffer[tt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=B.textures;for(let tt=0,Rt=G.length;tt<Rt;tt++){let Dt=i.get(G[tt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),a.memory.textures--),i.remove(G[tt])}i.remove(B)}let q=0;function lt(){q=0}function Z(){return q}function ft(B){q=B}function Vt(){let B=q;return B>=r.maxTextures&&Ee("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,B}function ct(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function gt(B,R){let st=i.get(B);if(B.isVideoTexture&&Ue(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&st.__version!==B.version){let G=B.image;if(G===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{It(st,B,R);return}}else B.isExternalTexture&&(st.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+R)}function At(B,R){let st=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&st.__version!==B.version){It(st,B,R);return}else B.isExternalTexture&&(st.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+R)}function Ct(B,R){let st=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&st.__version!==B.version){It(st,B,R);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+R)}function _t(B,R){let st=i.get(B);if(B.version>0&&st.__version!==B.version){Gt(st,B,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+R)}let bt={[Za]:n.REPEAT,[kr]:n.CLAMP_TO_EDGE,[ou]:n.MIRRORED_REPEAT},Zt={[ai]:n.NEAREST,[cm]:n.NEAREST_MIPMAP_NEAREST,[Tl]:n.NEAREST_MIPMAP_LINEAR,[Ti]:n.LINEAR,[Fu]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},ie={[dm]:n.NEVER,[Id]:n.ALWAYS,[pm]:n.LESS,[Rd]:n.LEQUAL,[mm]:n.EQUAL,[Cd]:n.GEQUAL,[gm]:n.GREATER,[xm]:n.NOTEQUAL};function be(B,R){if(R.type===sr&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ti||R.magFilter===Fu||R.magFilter===Tl||R.magFilter===hs||R.minFilter===Ti||R.minFilter===Fu||R.minFilter===Tl||R.minFilter===hs)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,bt[R.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,bt[R.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,bt[R.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,Zt[R.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,Zt[R.minFilter]),R.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,ie[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ai||R.minFilter!==Tl&&R.minFilter!==hs||R.type===sr&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function De(B,R){let st=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",W),F(R));let G=R.source,tt=h.get(G);tt===void 0&&(tt={},h.set(G,tt));let Rt=ct(R);if(Rt!==B.__cacheKey){tt[Rt]===void 0&&(tt[Rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,st=!0),tt[Rt].usedTimes++;let Dt=tt[B.__cacheKey];Dt!==void 0&&(tt[B.__cacheKey].usedTimes--,Dt.usedTimes===0&&N(R)),B.__cacheKey=Rt,B.__webglTexture=tt[Rt].texture}return st}function yt(B,R,st){return Math.floor(Math.floor(B/st)/R)}function kt(B,R,st,G){let Rt=B.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,st,G,R.data);else{Rt.sort((K,vt)=>K.start-vt.start);let Dt=0;for(let K=1;K<Rt.length;K++){let vt=Rt[Dt],mt=Rt[K],Bt=vt.start+vt.count,Ft=yt(mt.start,R.width,4),Ht=yt(vt.start,R.width,4);mt.start<=Bt+1&&Ft===Ht&&yt(mt.start+mt.count-1,R.width,4)===Ft?vt.count=Math.max(vt.count,mt.start+mt.count-vt.start):(++Dt,Rt[Dt]=mt)}Rt.length=Dt+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let K=0,vt=Rt.length;K<vt;K++){let mt=Rt[K],Bt=Math.floor(mt.start/4),Ft=Math.ceil(mt.count/4),Ht=Bt%R.width,pe=Math.floor(Bt/R.width),Le=Ft,Pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,pe),e.texSubImage2D(n.TEXTURE_2D,0,Ht,pe,Le,Pt,st,G,R.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function It(B,R,st){let G=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(G=n.TEXTURE_3D);let tt=De(B,R),Rt=R.source;e.bindTexture(G,B.__webglTexture,n.TEXTURE0+st);let Dt=i.get(Rt);if(Rt.version!==Dt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Pt=je.getPrimaries(je.workingColorSpace),xe=R.colorSpace===ds?null:je.getPrimaries(R.colorSpace),Ce=R.colorSpace===ds||Pt===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let xt=_(R.image,!1,r.maxTextureSize);xt=ce(R,xt);let Ut=s.convert(R.format,R.colorSpace),K=s.convert(R.type),vt=w(R.internalFormat,Ut,K,R.normalized,R.colorSpace,R.isVideoTexture);be(G,R);let mt,Bt=R.mipmaps,Ft=R.isVideoTexture!==!0,Ht=Dt.__version===void 0||tt===!0,pe=Rt.dataReady,Le=E(R,xt);if(R.isDepthTexture)vt=x(R.format===fs,R.type),Ht&&(Ft?e.texStorage2D(n.TEXTURE_2D,1,vt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,vt,xt.width,xt.height,0,Ut,K,null));else if(R.isDataTexture)if(Bt.length>0){Ft&&Ht&&e.texStorage2D(n.TEXTURE_2D,Le,vt,Bt[0].width,Bt[0].height);for(let Pt=0,xe=Bt.length;Pt<xe;Pt++)mt=Bt[Pt],Ft?pe&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,mt.width,mt.height,Ut,K,mt.data):e.texImage2D(n.TEXTURE_2D,Pt,vt,mt.width,mt.height,0,Ut,K,mt.data);R.generateMipmaps=!1}else Ft?(Ht&&e.texStorage2D(n.TEXTURE_2D,Le,vt,xt.width,xt.height),pe&&kt(R,xt,Ut,K)):e.texImage2D(n.TEXTURE_2D,0,vt,xt.width,xt.height,0,Ut,K,xt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ft&&Ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Le,vt,Bt[0].width,Bt[0].height,xt.depth);for(let Pt=0,xe=Bt.length;Pt<xe;Pt++)if(mt=Bt[Pt],R.format!==xr)if(Ut!==null)if(Ft){if(pe)if(R.layerUpdates.size>0){let Ce=Ud(mt.width,mt.height,R.format,R.type);for(let qt of R.layerUpdates){let fn=mt.data.subarray(qt*Ce/mt.data.BYTES_PER_ELEMENT,(qt+1)*Ce/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,qt,mt.width,mt.height,1,Ut,fn)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,mt.width,mt.height,xt.depth,Ut,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Pt,vt,mt.width,mt.height,xt.depth,0,mt.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?pe&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,mt.width,mt.height,xt.depth,Ut,K,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Pt,vt,mt.width,mt.height,xt.depth,0,Ut,K,mt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ft&&Ht&&e.texStorage2D(n.TEXTURE_2D,Le,vt,Bt[0].width,Bt[0].height);for(let Pt=0,xe=Bt.length;Pt<xe;Pt++)mt=Bt[Pt],R.format!==xr?Ut!==null?Ft?pe&&e.compressedTexSubImage2D(n.TEXTURE_2D,Pt,0,0,mt.width,mt.height,Ut,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Pt,vt,mt.width,mt.height,0,mt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?pe&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,mt.width,mt.height,Ut,K,mt.data):e.texImage2D(n.TEXTURE_2D,Pt,vt,mt.width,mt.height,0,Ut,K,mt.data)}else if(R.isDataArrayTexture)if(Ft){if(Ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Le,vt,xt.width,xt.height,xt.depth),pe)if(R.layerUpdates.size>0){let Pt=Ud(xt.width,xt.height,R.format,R.type);for(let xe of R.layerUpdates){let Ce=xt.data.subarray(xe*Pt/xt.data.BYTES_PER_ELEMENT,(xe+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,xt.width,xt.height,1,Ut,K,Ce)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ut,K,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,xt.width,xt.height,xt.depth,0,Ut,K,xt.data);else if(R.isData3DTexture)Ft?(Ht&&e.texStorage3D(n.TEXTURE_3D,Le,vt,xt.width,xt.height,xt.depth),pe&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ut,K,xt.data)):e.texImage3D(n.TEXTURE_3D,0,vt,xt.width,xt.height,xt.depth,0,Ut,K,xt.data);else if(R.isFramebufferTexture){if(Ht)if(Ft)e.texStorage2D(n.TEXTURE_2D,Le,vt,xt.width,xt.height);else{let Pt=xt.width,xe=xt.height;for(let Ce=0;Ce<Le;Ce++)e.texImage2D(n.TEXTURE_2D,Ce,vt,Pt,xe,0,Ut,K,null),Pt>>=1,xe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let Pt=n.canvas;if(Pt.hasAttribute("layoutsubtree")||Pt.setAttribute("layoutsubtree","true"),xt.parentNode!==Pt){Pt.appendChild(xt),d.add(R),Pt.onpaint=xe=>{let Ce=xe.changedElements;for(let qt of d)Ce.includes(qt.image)&&(qt.needsUpdate=!0)},Pt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xt);else{let Ce=n.RGBA,qt=n.RGBA,fn=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ce,qt,fn,xt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Ft&&Ht){let Pt=de(Bt[0]);e.texStorage2D(n.TEXTURE_2D,Le,vt,Pt.width,Pt.height)}for(let Pt=0,xe=Bt.length;Pt<xe;Pt++)mt=Bt[Pt],Ft?pe&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,Ut,K,mt):e.texImage2D(n.TEXTURE_2D,Pt,vt,Ut,K,mt);R.generateMipmaps=!1}else if(Ft){if(Ht){let Pt=de(xt);e.texStorage2D(n.TEXTURE_2D,Le,vt,Pt.width,Pt.height)}pe&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,K,xt)}else e.texImage2D(n.TEXTURE_2D,0,vt,Ut,K,xt);T(R)&&R.mipmapsAutoUpdate===!0&&b(G),Dt.__version=Rt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function Gt(B,R,st){if(R.image.length!==6)return;let G=De(B,R),tt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+st);let Rt=i.get(tt);if(tt.version!==Rt.__version||G===!0){e.activeTexture(n.TEXTURE0+st);let Dt=je.getPrimaries(je.workingColorSpace),pt=R.colorSpace===ds?null:je.getPrimaries(R.colorSpace),xt=R.colorSpace===ds||Dt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ut=R.isCompressedTexture||R.image[0].isCompressedTexture,K=R.image[0]&&R.image[0].isDataTexture,vt=[];for(let qt=0;qt<6;qt++)!Ut&&!K?vt[qt]=_(R.image[qt],!0,r.maxCubemapSize):vt[qt]=K?R.image[qt].image:R.image[qt],vt[qt]=ce(R,vt[qt]);let mt=vt[0],Bt=s.convert(R.format,R.colorSpace),Ft=s.convert(R.type),Ht=w(R.internalFormat,Bt,Ft,R.normalized,R.colorSpace),pe=R.isVideoTexture!==!0,Le=Rt.__version===void 0||G===!0,Pt=tt.dataReady,xe=E(R,mt);be(n.TEXTURE_CUBE_MAP,R);let Ce;if(R.isDepthTexture){if(Ht=x(R.format===fs,R.type),Le)if(pe)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ht,mt.width,mt.height);else for(let qt=0;qt<6;qt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,mt.width,mt.height,0,Bt,Ft,null)}else if(Ut){pe&&Le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ht,mt.width,mt.height);for(let qt=0;qt<6;qt++){Ce=vt[qt].mipmaps;for(let fn=0;fn<Ce.length;fn++){let yn=Ce[fn];R.format!==xr?Bt!==null?pe?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,fn,0,0,yn.width,yn.height,Bt,yn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,fn,Ht,yn.width,yn.height,0,yn.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,fn,0,0,yn.width,yn.height,Bt,Ft,yn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,fn,Ht,yn.width,yn.height,0,Bt,Ft,yn.data)}}}else{if(Ce=R.mipmaps,pe&&Le){Ce.length>0&&xe++;let qt=de(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ht,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(K){pe?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,vt[qt].width,vt[qt].height,Bt,Ft,vt[qt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,vt[qt].width,vt[qt].height,0,Bt,Ft,vt[qt].data);for(let fn=0;fn<Ce.length;fn++){let Xn=Ce[fn].image[qt].image;pe?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,fn+1,0,0,Xn.width,Xn.height,Bt,Ft,Xn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,fn+1,Ht,Xn.width,Xn.height,0,Bt,Ft,Xn.data)}}else{pe?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,Bt,Ft,vt[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,Bt,Ft,vt[qt]);for(let fn=0;fn<Ce.length;fn++){let yn=Ce[fn];pe?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,fn+1,0,0,Bt,Ft,yn.image[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,fn+1,Ht,Bt,Ft,yn.image[qt])}}}T(R)&&R.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Rt.__version=tt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function Ot(B,R,st,G,tt,Rt){let Dt=s.convert(st.format,st.colorSpace),pt=s.convert(st.type),xt=w(st.internalFormat,Dt,pt,st.normalized,st.colorSpace),Ut=i.get(R),K=i.get(st);if(K.__renderTarget=R,!Ut.__hasExternalTextures){let vt=Math.max(1,R.width>>Rt),mt=Math.max(1,R.height>>Rt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Rt,xt,vt,mt,R.depth,0,Dt,pt,null):e.texImage2D(tt,Rt,xt,vt,mt,0,Dt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Et(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,tt,K.__webglTexture,0,zt(R)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,tt,K.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(B,R,st){if(n.bindRenderbuffer(n.RENDERBUFFER,B),R.depthBuffer){let G=R.depthTexture,tt=G&&G.isDepthTexture?G.type:null,Rt=x(R.stencilBuffer,tt),Dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(R),Rt,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(R),Rt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,B)}else{let G=R.textures;for(let tt=0;tt<G.length;tt++){let Rt=G[tt],Dt=s.convert(Rt.format,Rt.colorSpace),pt=s.convert(Rt.type),xt=w(Rt.internalFormat,Dt,pt,Rt.normalized,Rt.colorSpace);Et(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(R),xt,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(R),xt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,xt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(B,R,st){let G=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(R.depthTexture);tt.__renderTarget=R;let Rt=G?R.depthTexture.image[0]:R.depthTexture.image;(!tt.__webglTexture||Rt.width!==R.width||Rt.height!==R.height)&&(Rt.width=R.width,Rt.height=R.height,R.depthTexture.needsUpdate=!0),G?_t(R.depthTexture,0):gt(R.depthTexture,0);let Dt=tt.__webglTexture,pt=zt(R),xt=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,Ut=R.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===as)Et(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,xt,Dt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,xt,Dt,0);else if(R.depthTexture.format===fs)Et(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,xt,Dt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,xt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(B){let R=i.get(B),st=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let G=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),G){let tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,G.removeEventListener("dispose",tt)};G.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=G}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if(st)for(let G=0;G<6;G++)Qt(R.__webglFramebuffer[G],B,G);else B.texture.mipmaps.length>0?Qt(R.__webglFramebuffer[0],B,0):Qt(R.__webglFramebuffer,B,0);else if(st){R.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[G]),R.__webglDepthbuffer[G]===void 0)R.__webglDepthbuffer[G]=n.createRenderbuffer(),Me(R.__webglDepthbuffer[G],B,!1);else{let tt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=R.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Rt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Me(R.__webglDepthbuffer,B,!1);else{let tt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(B,R,st){let G=i.get(B);R!==void 0&&Ot(G.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&ye(B)}function re(B){let R=B.texture,st=i.get(B),G=i.get(R);B.addEventListener("dispose",k),F(B);let tt=B.textures,Rt=B.isWebGLCubeRenderTarget===!0,Dt=tt.length>1;if(Dt||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=R.version,a.memory.textures++),Rt){st.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(R.mipmaps.length>0){st.__webglFramebuffer[pt]=[];for(let xt=0;xt<R.mipmaps.length;xt++)st.__webglFramebuffer[pt][xt]=n.createFramebuffer()}else st.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){st.__webglFramebuffer=[];for(let pt=0;pt<R.mipmaps.length;pt++)st.__webglFramebuffer[pt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let pt=0,xt=tt.length;pt<xt;pt++){let Ut=i.get(tt[pt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&Et(B)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let pt=0;pt<tt.length;pt++){let xt=tt[pt];st.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let Ut=s.convert(xt.format,xt.colorSpace),K=s.convert(xt.type),vt=w(xt.internalFormat,Ut,K,xt.normalized,xt.colorSpace,B.isXRRenderTarget===!0),mt=zt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,vt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,st.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(st.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),be(n.TEXTURE_CUBE_MAP,R);for(let pt=0;pt<6;pt++)if(R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)Ot(st.__webglFramebuffer[pt][xt],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else Ot(st.__webglFramebuffer[pt],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);T(R)?b(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let pt=0,xt=tt.length;pt<xt;pt++){let Ut=tt[pt],K=i.get(Ut),vt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(vt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,K.__webglTexture),be(vt,Ut),Ot(st.__webglFramebuffer,B,Ut,n.COLOR_ATTACHMENT0+pt,vt,0),T(Ut)&&b(vt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(pt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,G.__webglTexture),be(pt,R),R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)Ot(st.__webglFramebuffer[xt],B,R,n.COLOR_ATTACHMENT0,pt,xt);else Ot(st.__webglFramebuffer,B,R,n.COLOR_ATTACHMENT0,pt,0);T(R)?b(pt):R.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&ye(B)}function J(B){let R=B.textures;for(let st=0,G=R.length;st<G;st++){let tt=R[st];if(T(tt)&&tt.mipmapsAutoUpdate===!0){let Rt=I(B),Dt=i.get(tt).__webglTexture;e.bindTexture(Rt,Dt),b(Rt),e.unbindTexture()}}}let Ye=[];function fe(B){if(B.samples>0){if(Et(B)===!1){let R=B.textures,st=B.width,G=B.height,tt=n.COLOR_BUFFER_BIT,Rt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(B),pt=R.length>1;if(pt)for(let Ut=0;Ut<R.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ut=0;Ut<R.length;Ut++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ut]);let K=i.get(R[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,st,G,0,0,st,G,tt,n.NEAREST),l===!0&&(Ye.length=0,Ye.push(n.COLOR_ATTACHMENT0+Ut),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Ye.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Ut=0;Ut<R.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ut]);let K=i.get(R[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,K,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let R=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function zt(B){return Math.min(r.maxSamples,B.samples)}function Et(B){let R=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ue(B){let R=a.render.frame;u.get(B)!==R&&(u.set(B,R),B.update())}function ce(B,R){let st=B.colorSpace,G=B.format,tt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||st!==qo&&st!==ds&&(je.getTransfer(st)===gn?(G!==xr||tt!==Bi)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",st)),R}function de(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=lt,this.getTextureUnits=Z,this.setTextureUnits=ft,this.setTexture2D=gt,this.setTexture2DArray=At,this.setTexture3D=Ct,this.setTextureCube=_t,this.rebindTextures=ve,this.setupRenderTarget=re,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Et,this.dispose=X}function nb(n,t){function e(i,r=ds){let s,a=je.getTransfer(r);if(i===Bi)return n.UNSIGNED_BYTE;if(i===Ou)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Td)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bd)return n.BYTE;if(i===Sd)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===Bu)return n.INT;if(i===mr)return n.UNSIGNED_INT;if(i===sr)return n.FLOAT;if(i===gr)return n.HALF_FLOAT;if(i===Ad)return n.ALPHA;if(i===wd)return n.RGB;if(i===xr)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===Gu)return n.RED;if(i===Vu)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===Wu)return n.RG_INTEGER;if(i===Xu)return n.RGBA_INTEGER;if(i===Al||i===wl||i===Rl||i===Cl)if(a===gn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Al)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Al)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yu||i===Ku||i===Zu||i===qu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Yu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ku)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ju||i===$u||i===ju||i===Qu||i===th||i===Il||i===eh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ju||i===$u)return a===gn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ju)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qu)return s.COMPRESSED_R11_EAC;if(i===th)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Il)return s.COMPRESSED_RG11_EAC;if(i===eh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===ch||i===uh||i===hh||i===fh||i===dh||i===ph||i===mh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===nh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return a===gn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gh||i===xh||i===yh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===gh)return a===gn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===_h||i===Pl||i===Mh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===vh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_h)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ha?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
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

}`,$d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ol(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zr({vertexShader:ib,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jd=class extends Dr{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,y=typeof XRWebGLBinding<"u",g=new $d,m={},_=e.getContextAttributes(),T=null,b=null,I=[],w=[],x=new wt,E=null,F=null,z=new Gn;z.viewport=new Ln;let W=new Gn;W.viewport=new Ln;let k=[z,W],L=new Du,D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let gt=I[ct];return gt===void 0&&(gt=new Qa,I[ct]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(ct){let gt=I[ct];return gt===void 0&&(gt=new Qa,I[ct]=gt),gt.getGripSpace()},this.getHand=function(ct){let gt=I[ct];return gt===void 0&&(gt=new Qa,I[ct]=gt),gt.getHandSpace()};function Y(ct){let gt=w.indexOf(ct.inputSource);if(gt===-1)return;let At=I[gt];At!==void 0&&(At.update(ct.inputSource,ct.frame,c||a),At.dispatchEvent({type:ct.type,data:ct.inputSource}))}function N(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",et);for(let ct=0;ct<I.length;ct++){let gt=w[ct];gt!==null&&(w[ct]=null,I[ct].disconnect(gt))}D=null,X=null,g.reset();for(let ct in m)delete m[ct];if(t.setRenderTarget(T),h=null,f=null,d=null,r=null,b=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),F!==null){let ct=F.camera;ct.fov=F.fov,ct.zoom=F.zoom,ct.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){s=ct,i.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,i.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ct){if(r=ct,r!==null){if(T=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",N),r.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ct=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?fs:as,Ct=_.stencil?ha:mr);let bt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(bt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new wi(f.textureWidth,f.textureHeight,{format:xr,type:Bi,depthTexture:new ls(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,At),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new wi(h.framebufferWidth,h.framebufferHeight,{format:xr,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Vt.setContext(r),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(ct){for(let gt=0;gt<ct.removed.length;gt++){let At=ct.removed[gt],Ct=w.indexOf(At);Ct>=0&&(w[Ct]=null,I[Ct].disconnect(At))}for(let gt=0;gt<ct.added.length;gt++){let At=ct.added[gt],Ct=w.indexOf(At);if(Ct===-1){for(let bt=0;bt<I.length;bt++)if(bt>=w.length){w.push(At),Ct=bt;break}else if(w[bt]===null){w[bt]=At,Ct=bt;break}if(Ct===-1)break}let _t=I[Ct];_t&&_t.connect(At)}}function q(ct,gt){gt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(gt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(r===null)return;let gt=ct.near,At=ct.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),L.near=W.near=z.near=gt,L.far=W.far=z.far=At,(D!==L.near||X!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,X=L.far),L.layers.mask=ct.layers.mask|6,z.layers.mask=L.layers.mask&-5,W.layers.mask=L.layers.mask&-3;let Ct=ct.parent,_t=L.cameras;q(L,Ct);for(let bt=0;bt<_t.length;bt++)q(_t[bt],Ct);L.projectionMatrix.copy(z.projectionMatrix),L.projectionMatrixInverse.copy(z.projectionMatrixInverse),F===null&&ct.isPerspectiveCamera&&(F={camera:ct,fov:ct.fov,zoom:ct.zoom}),lt(ct,L,Ct)};function lt(ct,gt,At){At===null?ct.matrix.copy(gt.matrixWorld):(ct.matrix.copy(At.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(gt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(gt.projectionMatrix),ct.projectionMatrixInverse.copy(gt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=cu*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(ct){l=ct,f!==null&&(f.fixedFoveation=ct),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(ct){return m[ct]};let Z=null;function ft(ct,gt){if(u=gt.getViewerPose(c||a),p=gt,u!==null){let At=u.views;h!==null&&(t.setRenderTargetFramebuffer(b,h.framebuffer),t.setRenderTarget(b));let Ct=!1;At.length!==L.cameras.length&&(L.cameras.length=0,Ct=!0);for(let ie=0;ie<At.length;ie++){let be=At[ie],De=null;if(h!==null)De=h.getViewport(be);else{let kt=d.getViewSubImage(f,be);De=kt.viewport,ie===0&&(t.setRenderTargetTextures(b,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(b))}let yt=k[ie];yt===void 0&&(yt=new Gn,yt.layers.enable(ie),yt.viewport=new Ln,k[ie]=yt),yt.matrix.fromArray(be.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(be.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(De.x,De.y,De.width,De.height),ie===0&&(L.matrix.copy(yt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ct===!0&&L.cameras.push(yt)}let _t=r.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ie=d.getDepthInformation(At[0]);ie&&ie.isValid&&ie.texture&&g.init(ie,r.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let ie=0;ie<At.length;ie++){let be=At[ie].camera;if(be){let De=m[be];De||(De=new ol,m[be]=De);let yt=d.getCameraImage(be);De.sourceTexture=yt}}}}for(let At=0;At<I.length;At++){let Ct=w[At],_t=I[At];Ct!==null&&_t!==void 0&&_t.update(Ct,gt,c||a)}Z&&Z(ct,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Vt=new eg;Vt.setAnimationLoop(ft),this.setAnimationLoop=function(ct){Z=ct},this.dispose=function(){}}},sb=new rn,hg=new Pe;hg.set(-1,0,0,0,1,0,0,0,1);function ab(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ld(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&h(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),T=_.envMap,b=_.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ob(n,t,e,i){let r={},s={};function a(_,T){let b=T.program;i.uniformBlockBinding(_,b,r[_.id])}function o(_,T){let b=r[_.id];b===void 0&&(p(_),b=l(_),r[_.id]=b,_.addEventListener("dispose",g));let I=T.program;i.updateUBOMapping(_,I);let w=t.render.frame;s[_.id]!==w&&(c(_),s[_.id]=w)}function l(_){let T=n.createBuffer(),b=_.__size,I=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,I),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=r[_.id],b=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,x=b.length;w<x;w++){let E=b[w];if(Array.isArray(E))for(let F=0,z=E.length;F<z;F++)u(E[F],w,F,I);else u(E,w,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,T,b,I){if(f(_,T,b,I)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let F=0;F<x.length;F++){let z=x[F],W=y(z,!0);d(z,_.__data,E),E+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function d(_,T,b){typeof _=="number"||typeof _=="boolean"?T[b]=_:_.isMatrix3?(T[b]=_.elements[0],T[b+1]=_.elements[1],T[b+2]=_.elements[2],T[b+3]=0,T[b+4]=_.elements[3],T[b+5]=_.elements[4],T[b+6]=_.elements[5],T[b+7]=0,T[b+8]=_.elements[6],T[b+9]=_.elements[7],T[b+10]=_.elements[8],T[b+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-b),b):_.toArray(T,b)}function f(_,T,b,I){let w=_.value,x=T+"_"+b;if(Array.isArray(w)){I[x]===void 0&&(I[x]=[]);let E=I[x],F=!1;for(let z=0;z<w.length;z++)h(w[z],E,z)===!0&&(F=!0);return F}return h(w,I,x)}function h(_,T,b){if(T[b]===void 0)return typeof _=="number"||typeof _=="boolean"?T[b]=_:ArrayBuffer.isView(_)?T[b]=_.slice():T[b]=_.clone(),!0;{let I=T[b];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return T[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function p(_){let T=_.uniforms,b=0,I=16;for(let x=0,E=T.length;x<E;x++){let F=Array.isArray(T[x])?T[x]:[T[x]];for(let z=0,W=F.length;z<W;z++){let k=F[z],L=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(T[x])||Array.isArray(k.value),X=b;for(let N=0,et=L.length;N<et;N++){let q=L[N],lt=y(q,D),Z=b%I,ft=Z%lt.boundary,Vt=Z+ft;b+=ft,Vt!==0&&I-Vt<lt.storage&&(b+=I-Vt),N===0&&(X=b),b+=lt.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((b-X)/Float32Array.BYTES_PER_ELEMENT),k.__offset=X}}let w=b%I;return w>0&&(b+=I-w),_.__size=b,_.__cache={},this}function y(_,T){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let T=_.target;T.removeEventListener("dispose",g),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var lb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fr=null;function cb(){return Fr===null&&(Fr=new il(lb,16,16,Us,gr),Fr.name="DFG_LUT",Fr.minFilter=Ti,Fr.magFilter=Ti,Fr.wrapS=kr,Fr.wrapT=kr,Fr.generateMipmaps=!1,Fr.needsUpdate=!0),Fr}var Th=class{constructor(t={}){let{canvas:e=ym(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Bi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=h,g=new Set([Xu,Wu,Vu]),m=new Set([Bi,mr,ho,ha,Ou,Hu]),_=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},I=null,w=null,x=[],E=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,W=!1,k=null,L=null,D=null,X=null;this._outputColorSpace=di;let Y=0,N=0,et=null,q=-1,lt=null,Z=new Ln,ft=new Ln,Vt=null,ct=new ee(0),gt=0,At=e.width,Ct=e.height,_t=1,bt=null,Zt=null,ie=new Ln(0,0,At,Ct),be=new Ln(0,0,At,Ct),De=!1,yt=new Cs,kt=new du,It=!1,Gt=!1,Ot=new rn,Me=new Q,Qt=new Ln,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function re(){return et===null?_t:1}let J=i;function Ye(C,j){return e.getContext(C,j)}let fe,zt,Et,Ue,ce,de,B,R,st,G,tt,Rt,Dt,pt,xt,Ut,K,vt,mt,Bt,Ft,Ht,pe;try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Ce,!1),e.addEventListener("webglcontextcreationerror",qt,!1),J===null){let j="webgl2";if(J=Ye(j,C),J===null)throw Ye(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(C){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Ce,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Se("WebGLRenderer: "+C.message),C}function Le(){fe=new _M(J),fe.init(),Ft=new nb(J,fe),zt=new cM(J,fe,t,Ft),Et=new tb(J,fe),zt.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),L=J.createFramebuffer(),D=J.createFramebuffer(),X=J.createFramebuffer(),Ue=new SM(J),ce=new O2,de=new eb(J,fe,Et,ce,zt,Ft,Ue),B=new vM(z),R=new T1(J),Ht=new oM(J,R),st=new MM(J,R,Ue,Ht),G=new TM(J,st,R,Ht,Ue),vt=new EM(J,zt,de),xt=new uM(ce),tt=new B2(z,B,fe,zt,Ht,xt),Rt=new ab(z,ce),Dt=new G2,pt=new Z2(fe),K=new aM(z,B,Et,G,p,l),Ut=new Q2(z,G,zt),pe=new ob(J,Ue,zt,Et),mt=new lM(J,fe,Ue),Bt=new bM(J,fe,Ue),Ue.programs=tt.programs,z.capabilities=zt,z.extensions=fe,z.properties=ce,z.renderLists=Dt,z.shadowMap=Ut,z.state=Et,z.info=Ue}y!==Bi&&(F=new wM(y,e.width,e.height,o,r,s));let Pt=new jd(z,J);this.xr=Pt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let C=fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(C){C!==void 0&&(_t=C,this.setSize(At,Ct,!1))},this.getSize=function(C){return C.set(At,Ct)},this.setSize=function(C,j,ht=!0){if(Pt.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}At=C,Ct=j,e.width=Math.floor(C*_t),e.height=Math.floor(j*_t),ht===!0&&(e.style.width=C+"px",e.style.height=j+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(At*_t,Ct*_t).floor()},this.setDrawingBufferSize=function(C,j,ht){At=C,Ct=j,_t=ht,e.width=Math.floor(C*ht),e.height=Math.floor(j*ht),this.setViewport(0,0,C,j)},this.setEffects=function(C){if(y===Bi){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let j=0;j<C.length;j++)if(C[j].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Z)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,j,ht,at){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,j,ht,at),Et.viewport(Z.copy(ie).multiplyScalar(re()).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,j,ht,at){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,j,ht,at),Et.scissor(ft.copy(be).multiplyScalar(re()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(C){Et.setScissorTest(De=C)},this.setOpaqueSort=function(C){bt=C},this.setTransparentSort=function(C){Zt=C},this.getClearColor=function(C){return C.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,ht=!0){let at=0;if(C){let ot=!1;if(et!==null){let Wt=et.texture.format;ot=g.has(Wt)}if(ot){let Wt=et.texture.type,se=m.has(Wt),Xt=K.getClearColor(),Jt=K.getClearAlpha(),ue=Xt.r,Ie=Xt.g,Ke=Xt.b;se?(_[0]=ue,_[1]=Ie,_[2]=Ke,_[3]=Jt,J.clearBufferuiv(J.COLOR,0,_)):(T[0]=ue,T[1]=Ie,T[2]=Ke,T[3]=Jt,J.clearBufferiv(J.COLOR,0,T))}else at|=J.COLOR_BUFFER_BIT}j&&(at|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(at|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&J.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Ce,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),K.dispose(),Dt.dispose(),pt.dispose(),de.dispose(),ce.dispose(),B.dispose(),G.dispose(),st.dispose(),Ht.dispose(),pe.dispose(),tt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",pc),Pt.removeEventListener("sessionend",mc),Kr.stop()};function xe(C){C.preventDefault(),jo("WebGLRenderer: Context Lost."),W=!0}function Ce(){jo("WebGLRenderer: Context Restored."),W=!1;let C=Ue.autoReset,j=Ut.enabled,ht=Ut.autoUpdate,at=Ut.needsUpdate,ot=Ut.type;Le(),Ue.autoReset=C,Ut.enabled=j,Ut.autoUpdate=ht,Ut.needsUpdate=at,Ut.type=ot}function qt(C){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fn(C){let j=C.target;j.removeEventListener("dispose",fn),yn(j)}function yn(C){Xn(C),ce.remove(C)}function Xn(C){let j=ce.get(C).programs;j!==void 0&&(j.forEach(function(ht){tt.releaseProgram(ht)}),C.isShaderMaterial&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,ht,at,ot,Wt){j===null&&(j=ye);let se=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Xt=hf(C,j,ht,at,ot);Et.setMaterial(at,se);let Jt=ht.index,ue=1;if(at.wireframe===!0){if(Jt=st.getWireframeAttribute(ht),Jt===void 0)return;ue=2}let Ie=ht.drawRange,Ke=ht.attributes.position,ae=Ie.start*ue,We=(Ie.start+Ie.count)*ue;Wt!==null&&(ae=Math.max(ae,Wt.start*ue),We=Math.min(We,(Wt.start+Wt.count)*ue)),Jt!==null?(ae=Math.max(ae,0),We=Math.min(We,Jt.count)):Ke!=null&&(ae=Math.max(ae,0),We=Math.min(We,Ke.count));let Bn=We-ae;if(Bn<0||Bn===1/0)return;Ht.setup(ot,at,Xt,ht,Jt);let vn,xn=mt;if(Jt!==null&&(vn=R.get(Jt),xn=Bt,xn.setIndex(vn)),ot.isMesh)at.wireframe===!0?(Et.setLineWidth(at.wireframeLinewidth*re()),xn.setMode(J.LINES)):xn.setMode(J.TRIANGLES);else if(ot.isLine){let ni=at.linewidth;ni===void 0&&(ni=1),Et.setLineWidth(ni*re()),ot.isLineSegments?xn.setMode(J.LINES):ot.isLineLoop?xn.setMode(J.LINE_LOOP):xn.setMode(J.LINE_STRIP)}else ot.isPoints?xn.setMode(J.POINTS):ot.isSprite&&xn.setMode(J.TRIANGLES);if(ot.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))xn.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let ni=ot._multiDrawStarts,oe=ot._multiDrawCounts,Dn=ot._multiDrawCount,on=Jt?R.get(Jt).bytesPerElement:1,Zr=ce.get(at).currentProgram.getUniforms();for(let ii=0;ii<Dn;ii++)Zr.setValue(J,"_gl_DrawID",ii),xn.render(ni[ii]/on,oe[ii])}else if(ot.isInstancedMesh)xn.renderInstances(ae,Bn,ot.count);else if(ht.isInstancedBufferGeometry){let ni=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,oe=Math.min(ht.instanceCount,ni);xn.renderInstances(ae,Bn,oe)}else xn.render(ae,Bn)};function dc(C,j,ht,at){k!==null&&C.isNodeMaterial&&k.setObject(at,C),It===!0&&xt.setState(C,ht,!1),C.transparent===!0&&C.side===pi&&C.forceSinglePass===!1?(C.side=Qn,C.needsUpdate=!0,he(C,j,at),C.side=zs,C.needsUpdate=!0,he(C,j,at),C.side=pi):he(C,j,at)}this.compile=function(C,j,ht=null){ht===null&&(ht=C),k!==null&&k.renderStart(C,j,ht),w=pt.get(ht),w.init(j),E.push(w),ht.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(w.pushLight(ot),ot.castShadow&&w.pushShadow(ot))}),C!==ht&&C.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(w.pushLight(ot),ot.castShadow&&w.pushShadow(ot))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Gt=this.localClippingEnabled,It=xt.init(this.clippingPlanes,Gt),It===!0&&xt.setGlobalState(this.clippingPlanes,j),k!==null&&Ut.render(w.state.shadowsArray,ht,j);let at=new Set;return C.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Wt=ot.material;if(Wt)if(Array.isArray(Wt))for(let se=0;se<Wt.length;se++){let Xt=Wt[se];dc(Xt,ht,j,ot),at.add(Xt)}else dc(Wt,ht,j,ot),at.add(Wt)}),w=E.pop(),k!==null&&k.renderEnd(),at},this.compileAsync=function(C,j,ht=null){let at=this.compile(C,j,ht);return new Promise(ot=>{function Wt(){if(at.forEach(function(se){let Jt=ce.get(se).currentProgram;(Jt===void 0||Jt.isReady())&&at.delete(se)}),at.size===0){ot(C);return}setTimeout(Wt,10)}fe.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let qs=null;function uf(C){qs&&qs(C)}function pc(){Kr.stop()}function mc(){Kr.start()}let Kr=new eg;Kr.setAnimationLoop(uf),typeof self<"u"&&Kr.setContext(self),this.setAnimationLoop=function(C){qs=C,Pt.setAnimationLoop(C),C===null?Kr.stop():Kr.start()},Pt.addEventListener("sessionstart",pc),Pt.addEventListener("sessionend",mc),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;k!==null&&k.renderStart(C,j);let ht=Pt.enabled===!0&&Pt.isPresenting===!0,at=F!==null&&(et===null||ht)&&F.begin(z,et);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(j),j=Pt.getCamera()),C.isScene===!0&&C.onBeforeRender(z,C,j,et),w=pt.get(C,E.length),w.init(j),w.state.textureUnits=de.getTextureUnits(),E.push(w),Ot.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?kt.setFromArrayCamera(j):yt.setFromProjectionMatrix(Ot,er,j.reversedDepth),Gt=this.localClippingEnabled,It=xt.init(this.clippingPlanes,Gt),I=Dt.get(C,x.length),I.init(),x.push(I),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let se=z.xr.getDepthSensingMesh();se!==null&&Co(se,j,-1/0,z.sortObjects)}Co(C,j,0,z.sortObjects),I.finish(),k!==null&&k.updateLights(w.state.lightsArray),z.sortObjects===!0&&I.sort(bt,Zt),ve=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,ve&&K.addToRenderList(I,C),this.info.autoReset===!0&&this.info.reset(),It===!0&&xt.beginShadows();let ot=w.state.shadowsArray;if(Ut.render(ot,C,j),It===!0&&xt.endShadows(),(at&&F.hasRenderPass())===!1){let se=I.opaque,Xt=I.transmissive;if(w.setupLights(),j.isArrayCamera){let Jt=j.cameras;if(Xt.length>0)for(let ue=0,Ie=Jt.length;ue<Ie;ue++){let Ke=Jt[ue];Io(se,Xt,C,Ke)}ve&&K.render(C);for(let ue=0,Ie=Jt.length;ue<Ie;ue++){let Ke=Jt[ue];gc(I,C,Ke,Ke.viewport)}}else Xt.length>0&&Io(se,Xt,C,j),ve&&K.render(C),gc(I,C,j)}et!==null&&N===0&&(de.updateMultisampleRenderTarget(et),de.updateRenderTargetMipmap(et)),at&&F.end(z),C.isScene===!0&&C.onAfterRender(z,C,j),Ht.resetDefaultState(),q=-1,lt=null,E.pop(),E.length>0?(w=E[E.length-1],de.setTextureUnits(w.state.textureUnits),It===!0&&xt.setGlobalState(z.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,k!==null&&k.renderEnd()};function Co(C,j,ht,at){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)ht=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let se=j.isArrayCamera?kt:yt;if(!C.frustumCulled||C.intersectsFrustum(se)){at&&Qt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ot);let Xt=G.update(C),Jt=C.material;Jt.visible&&I.push(C,Xt,Jt,ht,Qt.z,null,j)}}else if(C.isMesh||C.isLine||C.isPoints){let se=j.isArrayCamera?kt:yt;if(!C.frustumCulled||C.intersectsFrustum(se)){let Xt=G.update(C),Jt=C.material;if(at&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qt.copy(C.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Qt.copy(Xt.boundingSphere.center)),Qt.applyMatrix4(C.matrixWorld).applyMatrix4(Ot)),Array.isArray(Jt)){let ue=Xt.groups;for(let Ie=0,Ke=ue.length;Ie<Ke;Ie++){let ae=ue[Ie],We=Jt[ae.materialIndex];We&&We.visible&&I.push(C,Xt,We,ht,Qt.z,ae,j)}}else Jt.visible&&I.push(C,Xt,Jt,ht,Qt.z,null,j)}}}let Wt=C.children;for(let se=0,Xt=Wt.length;se<Xt;se++)Co(Wt[se],j,ht,at)}function gc(C,j,ht,at){let{opaque:ot,transmissive:Wt,transparent:se}=C;w.setupLightsView(ht),It===!0&&xt.setGlobalState(z.clippingPlanes,ht),at&&Et.viewport(Z.copy(at)),ot.length>0&&ba(ot,j,ht),Wt.length>0&&ba(Wt,j,ht),se.length>0&&ba(se,j,ht),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Io(C,j,ht,at){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[at.id]===void 0){let ae=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[at.id]=new wi(1,1,{generateMipmaps:!0,type:ae?gr:Bi,minFilter:hs,samples:Math.max(4,zt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let Wt=w.state.transmissionRenderTarget[at.id],se=at.viewport||Z;Wt.setSize(se.z*z.transmissionResolutionScale,se.w*z.transmissionResolutionScale);let Xt=z.getRenderTarget(),Jt=z.getActiveCubeFace(),ue=z.getActiveMipmapLevel();z.setRenderTarget(Wt),z.getClearColor(ct),gt=z.getClearAlpha(),gt<1&&z.setClearColor(16777215,.5),z.clear(),ve&&K.render(ht);let Ie=z.toneMapping;z.toneMapping=Ur;let Ke=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),w.setupLightsView(at),It===!0&&xt.setGlobalState(z.clippingPlanes,at),ba(C,ht,at),de.updateMultisampleRenderTarget(Wt),de.updateRenderTargetMipmap(Wt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let We=0,Bn=j.length;We<Bn;We++){let vn=j[We],{object:xn,geometry:ni,material:oe,group:Dn}=vn;if(oe.side===pi&&xn.layers.test(at.layers)){let on=oe.side;oe.side=Qn,oe.needsUpdate=!0,xc(xn,ht,at,ni,oe,Dn),oe.side=on,oe.needsUpdate=!0,ae=!0}}ae===!0&&(de.updateMultisampleRenderTarget(Wt),de.updateRenderTargetMipmap(Wt))}z.setRenderTarget(Xt,Jt,ue),z.setClearColor(ct,gt),Ke!==void 0&&(at.viewport=Ke),z.toneMapping=Ie}function ba(C,j,ht){let at=j.isScene===!0?j.overrideMaterial:null;for(let ot=0,Wt=C.length;ot<Wt;ot++){let se=C[ot],{object:Xt,geometry:Jt,group:ue}=se,Ie=se.material;Ie.allowOverride===!0&&at!==null&&(Ie=at),Xt.layers.test(ht.layers)&&xc(Xt,j,ht,Jt,Ie,ue)}}function xc(C,j,ht,at,ot,Wt){k!==null&&ot.isNodeMaterial&&k.setObject(C,ot),C.onBeforeRender(z,j,ht,at,ot,Wt),C.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ot.onBeforeRender(z,j,ht,at,C,Wt),ot.transparent===!0&&ot.side===pi&&ot.forceSinglePass===!1?(ot.side=Qn,ot.needsUpdate=!0,z.renderBufferDirect(ht,j,at,ot,C,Wt),ot.side=zs,ot.needsUpdate=!0,z.renderBufferDirect(ht,j,at,ot,C,Wt),ot.side=pi):z.renderBufferDirect(ht,j,at,ot,C,Wt),C.onAfterRender(z,j,ht,at,ot,Wt)}function Si(C){let j=0;for(let ht of C)ht.texture!==null&&j++;return j}function he(C,j,ht){j.isScene!==!0&&(j=ye);let at=ce.get(C),ot=w.state.lights,Wt=w.state.shadowsArray,se=ot.state.version,Xt=tt.getParameters(C,ot.state,Wt,j,ht,w.state.lightProbeGridArray),Jt=tt.getProgramCacheKey(Xt),ue=at.programs;at.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?j.environment:null,at.fog=j.fog;let Ie=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;at.envMap=B.get(C.envMap||at.environment,Ie),at.envMapRotation=at.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,ue===void 0&&(C.addEventListener("dispose",fn),ue=new Map,at.programs=ue,at.programVariants=new Map);let Ke=ue.get(Jt);if(Ke!==void 0){if(at.currentProgram===Ke&&at.lightsStateVersion===se)return vc(C,Xt),Ke}else Xt.uniforms=tt.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,ht,Xt),C.onBeforeCompile(Xt,z),Ke=tt.acquireProgram(Xt,Jt),ue.set(Jt,Ke),at.uniforms=Xt.uniforms;let ae=at.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ae.clippingPlanes=xt.uniform),vc(C,Xt),at.needsLights=df(C),at.lightsStateVersion=se,at.needsLights&&(ae.ambientLightColor.value=ot.state.ambient,ae.lightProbe.value=ot.state.probe,ae.sunLights.value=ot.state.sun,ae.sunLightShadows.value=ot.state.sunShadow,ae.directionalLights.value=ot.state.directional,ae.directionalLightShadows.value=ot.state.directionalShadow,ae.spotLights.value=ot.state.spot,ae.spotLightShadows.value=ot.state.spotShadow,ae.rectAreaLights.value=ot.state.rectArea,ae.ltc_1.value=ot.state.rectAreaLTC1,ae.ltc_2.value=ot.state.rectAreaLTC2,ae.pointLights.value=ot.state.point,ae.pointLightShadows.value=ot.state.pointShadow,ae.hemisphereLights.value=ot.state.hemi,ae.sunShadowMatrix.value=ot.state.sunShadowMatrix,ae.sunShadowCascade.value=ot.state.sunShadowCascade,ae.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,ae.spotLightMatrix.value=ot.state.spotLightMatrix,ae.spotLightMap.value=ot.state.spotLightMap,ae.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.numLightProbeGrids=Si(w.state.lightProbeGridArray),at.currentProgram=Ke,at.uniformsList=null,Ke}function X0(C,j,ht,at,ot){let Wt=ce.get(C),se=Wt.currentProgram.id+","+at+","+ot,Xt=Wt.programVariants.get(se);return Xt===void 0?(Xt=he(C,j,ht),Wt.programVariants.set(se,Xt)):(Wt.currentProgram=Xt,Wt.uniformsList=null,Wt.outputColorSpace=at,Wt.toneMapping=ot),Xt}function yc(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=fo.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function vc(C,j){let ht=ce.get(C);ht.outputColorSpace=j.outputColorSpace,ht.batching=j.batching,ht.batchingColor=j.batchingColor,ht.instancing=j.instancing,ht.instancingColor=j.instancingColor,ht.instancingMorph=j.instancingMorph,ht.skinning=j.skinning,ht.morphTargets=j.morphTargets,ht.morphNormals=j.morphNormals,ht.morphColors=j.morphColors,ht.morphTargetsCount=j.morphTargetsCount,ht.numClippingPlanes=j.numClippingPlanes,ht.numIntersection=j.numClipIntersection,ht.vertexAlphas=j.vertexAlphas,ht.vertexTangents=j.vertexTangents,ht.toneMapping=j.toneMapping}function hf(C,j,ht,at,ot){j.isScene!==!0&&(j=ye),de.resetTextureUnits();let Wt=j.fog,se=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?j.environment:null,Xt=et===null?z.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:je.workingColorSpace,Jt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ue=B.get(at.envMap||se,Jt),Ie=at.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Ke=!!ht.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ae=!!ht.morphAttributes.position,We=!!ht.morphAttributes.normal,Bn=!!ht.morphAttributes.color,vn=Ur;at.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(vn=z.toneMapping);let xn=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,ni=xn!==void 0?xn.length:0,oe=ce.get(at),Dn=w.state.lights;if(It===!0&&(Gt===!0||C!==lt)){let Rn=C===lt&&at.id===q;xt.setState(at,C,Rn)}let on=!1,Zr=!1;at.version===oe.__version?oe.needsLights&&oe.lightsStateVersion!==Dn.state.version||ot.isBatchedMesh&&oe.batching===!1||!ot.isBatchedMesh&&oe.batching===!0||ot.isBatchedMesh&&oe.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&oe.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&oe.instancing===!1||!ot.isInstancedMesh&&oe.instancing===!0||ot.isSkinnedMesh&&oe.skinning===!1||!ot.isSkinnedMesh&&oe.skinning===!0||ot.isInstancedMesh&&oe.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&oe.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&oe.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&oe.instancingMorph===!1&&ot.morphTexture!==null||oe.envMap!==ue||at.fog===!0&&oe.fog!==Wt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==xt.numPlanes||oe.numIntersection!==xt.numIntersection)||oe.vertexAlphas!==Ie||oe.vertexTangents!==Ke||oe.morphTargets!==ae||oe.morphNormals!==We||oe.morphColors!==Bn||oe.morphTargetsCount!==ni||oe.numLightProbeGrids!==Si(w.state.lightProbeGridArray)?on=!0:(oe.outputColorSpace!==Xt||oe.toneMapping!==vn)&&(Zr=!0):(on=!0,oe.__version=at.version);let ii=oe.currentProgram;(on===!0||Zr===!0)&&(ii=Zr===!0?X0(at,j,ot,Xt,vn):he(at,j,ot),k&&at.isNodeMaterial&&k.onUpdateProgram(at,ii,oe));let Ea=!1,cr=!1,Ar=!1,nn=ii.getUniforms(),Yn=oe.uniforms;if(Et.useProgram(ii.program)&&(Ea=!0,cr=!0,Ar=!0),at.id!==q&&(q=at.id,cr=!0),Ea||lt!==C){Et.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),nn.setValue(J,"projectionMatrix",C.projectionMatrix),nn.setValue(J,"viewMatrix",C.matrixWorldInverse);let Kn=nn.map.cameraPosition;Kn!==void 0&&Kn.setValue(J,Me.setFromMatrixPosition(C.matrixWorld)),zt.logarithmicDepthBuffer&&nn.setValue(J,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&nn.setValue(J,"isOrthographic",C.isOrthographicCamera===!0),lt!==C&&(lt=C,cr=!0,Ar=!0)}if(oe.needsLights&&(Dn.state.sunShadowMap.length>0&&nn.setValue(J,"sunShadowMap",Dn.state.sunShadowMap,de),Dn.state.directionalShadowMap.length>0&&nn.setValue(J,"directionalShadowMap",Dn.state.directionalShadowMap,de),Dn.state.spotShadowMap.length>0&&nn.setValue(J,"spotShadowMap",Dn.state.spotShadowMap,de),Dn.state.pointShadowMap.length>0&&nn.setValue(J,"pointShadowMap",Dn.state.pointShadowMap,de)),ot.isSkinnedMesh){nn.setOptional(J,ot,"bindMatrix"),nn.setOptional(J,ot,"bindMatrixInverse");let Rn=ot.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),nn.setValue(J,"boneTexture",Rn.boneTexture,de))}ot.isBatchedMesh&&(nn.setOptional(J,ot,"batchingTexture"),nn.setValue(J,"batchingTexture",ot._matricesTexture,de),nn.setOptional(J,ot,"batchingIdTexture"),nn.setValue(J,"batchingIdTexture",ot._indirectTexture,de),nn.setOptional(J,ot,"batchingColorTexture"),ot._colorsTexture!==null&&nn.setValue(J,"batchingColorTexture",ot._colorsTexture,de));let Gi=ht.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&vt.update(ot,ht,ii),(cr||oe.receiveShadow!==ot.receiveShadow)&&(oe.receiveShadow=ot.receiveShadow,nn.setValue(J,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&j.environment!==null&&(Yn.envMapIntensity.value=j.environmentIntensity),Yn.dfgLUT!==void 0&&(Yn.dfgLUT.value=cb()),cr){if(nn.setValue(J,"toneMappingExposure",z.toneMappingExposure),oe.needsLights&&ff(Yn,Ar),Wt&&at.fog===!0&&Rt.refreshFogUniforms(Yn,Wt),Rt.refreshMaterialUniforms(Yn,at,_t,Ct,w.state.transmissionRenderTarget[C.id]),oe.needsLights&&oe.numLightProbeGrids>0){let Rn=b,Kn=0;for(let Qi of w.state.lightProbeGridArray)Qi.texture!==null&&(Rn.textures[Kn]=Qi.texture,Rn.min[Kn]=Qi.boundingBox.min,Rn.max[Kn]=Qi.boundingBox.max,Rn.resolution[Kn]=Qi.resolution,Kn++);for(let Qi in Rn)Rn[Qi].length=Kn;Yn.probesSH.value=Rn.textures,Yn.probesMin.value=Rn.min,Yn.probesMax.value=Rn.max,Yn.probesResolution.value=Rn.resolution}fo.upload(J,yc(oe),Yn,de)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(fo.upload(J,yc(oe),Yn,de),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&nn.setValue(J,"center",ot.center),nn.setValue(J,"modelViewMatrix",ot.modelViewMatrix),nn.setValue(J,"normalMatrix",ot.normalMatrix),nn.setValue(J,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){let Rn=at.uniformsGroups;for(let Kn=0,Qi=Rn.length;Kn<Qi;Kn++){let Js=Rn[Kn];pe.update(Js,ii),pe.bind(Js,ii)}}return ii}function ff(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.sunLights.needsUpdate=j,C.sunLightShadows.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function df(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(C,j,ht){let at=ce.get(C);at.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),ce.get(C.texture).__webglTexture=j,ce.get(C.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ht,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){let ht=ce.get(C);ht.__webglFramebuffer=j,ht.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,ht=0){et=C,Y=j,N=ht;let at=null,ot=!1,Wt=!1;if(C){let Xt=ce.get(C);if(Xt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(J.FRAMEBUFFER,Xt.__webglFramebuffer),Z.copy(C.viewport),ft.copy(C.scissor),Vt=C.scissorTest,Et.viewport(Z),Et.scissor(ft),Et.setScissorTest(Vt),q=-1;return}else if(Xt.__webglFramebuffer===void 0)de.setupRenderTarget(C);else if(Xt.__hasExternalTextures)de.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ie=C.depthTexture;if(Xt.__boundDepthTexture!==Ie){if(Ie!==null&&ce.has(Ie)&&(C.width!==Ie.image.width||C.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(C)}}let Jt=C.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Wt=!0);let ue=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ue[j])?at=ue[j][ht]:at=ue[j],ot=!0):C.samples>0&&de.useMultisampledRTT(C)===!1?at=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(ue)?at=ue[ht]:at=ue,Z.copy(C.viewport),ft.copy(C.scissor),Vt=C.scissorTest}else Z.copy(ie).multiplyScalar(_t).floor(),ft.copy(be).multiplyScalar(_t).floor(),Vt=De;if(ht!==0&&(at=L),Et.bindFramebuffer(J.FRAMEBUFFER,at)&&Et.drawBuffers(C,at),Et.viewport(Z),Et.scissor(ft),Et.setScissorTest(Vt),ot){let Xt=ce.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+j,Xt.__webglTexture,ht)}else if(Wt){let Xt=j;for(let Jt=0;Jt<C.textures.length;Jt++){let ue=ce.get(C.textures[Jt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Jt,ue.__webglTexture,ht,Xt)}}else if(C!==null&&ht!==0){let Xt=ce.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Xt.__webglTexture,ht)}q=-1};function Sa(C){let j=ce.get(C);return(j.__readFormat!==C.format||j.__readType!==C.type)&&(j.__readFormat=C.format,j.__readType=C.type,j.__formatReadable=zt.textureFormatReadable(C.format),j.__typeReadable=zt.textureTypeReadable(C.type)),j}this.readRenderTargetPixels=function(C,j,ht,at,ot,Wt,se,Xt=0){if(!(C&&C.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&se!==void 0&&(Jt=Jt[se],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){Et.bindFramebuffer(J.FRAMEBUFFER,Jt);try{let ue=C.textures[Xt],Ie=ue.format,Ke=ue.type;C.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Xt);let ae=Sa(ue);if(ae.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-at&&ht>=0&&ht<=C.height-ot&&J.readPixels(j,ht,at,ot,Ft.convert(Ie),Ft.convert(Ke),Wt)}finally{let ue=et!==null?ce.get(et).__webglFramebuffer:null;Et.bindFramebuffer(J.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(C,j,ht,at,ot,Wt,se,Xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&se!==void 0&&(Jt=Jt[se],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if(j>=0&&j<=C.width-at&&ht>=0&&ht<=C.height-ot){Et.bindFramebuffer(J.FRAMEBUFFER,Jt);let ue=C.textures[Xt],Ie=ue.format,Ke=ue.type;C.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Xt);let ae=Sa(ue);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,We),J.bufferData(J.PIXEL_PACK_BUFFER,Wt.byteLength,J.STREAM_READ),J.readPixels(j,ht,at,ot,Ft.convert(Ie),Ft.convert(Ke),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Bn=et!==null?ce.get(et).__webglFramebuffer:null;Et.bindFramebuffer(J.FRAMEBUFFER,Bn);let vn=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await _m(J,vn,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,We),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Wt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(We),J.deleteSync(vn),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,ht=0){let at=Math.pow(2,-ht),ot=Math.floor(C.image.width*at),Wt=Math.floor(C.image.height*at),se=j!==null?j.x:0,Xt=j!==null?j.y:0;de.setTexture2D(C,0),J.copyTexSubImage2D(J.TEXTURE_2D,ht,0,0,se,Xt,ot,Wt),Et.unbindTexture()},this.copyTextureToTexture=function(C,j,ht=null,at=null,ot=0,Wt=0){let se,Xt,Jt,ue,Ie,Ke,ae,We,Bn,vn=C.isCompressedTexture?C.mipmaps[Wt]:C.image;if(ht!==null)se=ht.max.x-ht.min.x,Xt=ht.max.y-ht.min.y,Jt=ht.isBox3?ht.max.z-ht.min.z:1,ue=ht.min.x,Ie=ht.min.y,Ke=ht.isBox3?ht.min.z:0;else{let nn=Math.pow(2,-ot);se=Math.floor(vn.width*nn),Xt=Math.floor(vn.height*nn),C.isDataArrayTexture?Jt=vn.depth:C.isData3DTexture?Jt=Math.floor(vn.depth*nn):Jt=1,ue=0,Ie=0,Ke=0}at!==null?(ae=at.x,We=at.y,Bn=at.z):(ae=0,We=0,Bn=0);let xn=Ft.convert(j.format),ni=Ft.convert(j.type),oe;j.isData3DTexture?(de.setTexture3D(j,0),oe=J.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(de.setTexture2DArray(j,0),oe=J.TEXTURE_2D_ARRAY):(de.setTexture2D(j,0),oe=J.TEXTURE_2D),Et.activeTexture(J.TEXTURE0),Et.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,j.flipY),Et.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Et.pixelStorei(J.UNPACK_ALIGNMENT,j.unpackAlignment);let Dn=Et.getParameter(J.UNPACK_ROW_LENGTH),on=Et.getParameter(J.UNPACK_IMAGE_HEIGHT),Zr=Et.getParameter(J.UNPACK_SKIP_PIXELS),ii=Et.getParameter(J.UNPACK_SKIP_ROWS),Ea=Et.getParameter(J.UNPACK_SKIP_IMAGES);Et.pixelStorei(J.UNPACK_ROW_LENGTH,vn.width),Et.pixelStorei(J.UNPACK_IMAGE_HEIGHT,vn.height),Et.pixelStorei(J.UNPACK_SKIP_PIXELS,ue),Et.pixelStorei(J.UNPACK_SKIP_ROWS,Ie),Et.pixelStorei(J.UNPACK_SKIP_IMAGES,Ke);let cr=C.isDataArrayTexture||C.isData3DTexture,Ar=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){let nn=ce.get(C),Yn=ce.get(j),Gi=ce.get(nn.__renderTarget),Rn=ce.get(Yn.__renderTarget);Et.bindFramebuffer(J.READ_FRAMEBUFFER,Gi.__webglFramebuffer),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Kn=0;Kn<Jt;Kn++)cr&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ce.get(C).__webglTexture,ot,Ke+Kn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ce.get(j).__webglTexture,Wt,Bn+Kn)),J.blitFramebuffer(ue,Ie,ue+se,Ie+Xt,ae,We,ae+se,We+Xt,J.DEPTH_BUFFER_BIT,J.NEAREST);Et.bindFramebuffer(J.READ_FRAMEBUFFER,null),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ot!==0||C.isRenderTargetTexture||ce.has(C)){let nn=ce.get(C),Yn=ce.get(j);Et.bindFramebuffer(J.READ_FRAMEBUFFER,D),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,X);for(let Gi=0;Gi<Jt;Gi++)cr?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,nn.__webglTexture,ot,Ke+Gi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,nn.__webglTexture,ot),Ar?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Yn.__webglTexture,Wt,Bn+Gi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Yn.__webglTexture,Wt),ot!==0?J.blitFramebuffer(ue,Ie,ue+se,Ie+Xt,ae,We,ae+se,We+Xt,J.COLOR_BUFFER_BIT,J.NEAREST):Ar?J.copyTexSubImage3D(oe,Wt,ae,We,Bn+Gi,ue,Ie,se,Xt):J.copyTexSubImage2D(oe,Wt,ae,We,ue,Ie,se,Xt);Et.bindFramebuffer(J.READ_FRAMEBUFFER,null),Et.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ar?C.isDataTexture||C.isData3DTexture?J.texSubImage3D(oe,Wt,ae,We,Bn,se,Xt,Jt,xn,ni,vn.data):j.isCompressedArrayTexture?J.compressedTexSubImage3D(oe,Wt,ae,We,Bn,se,Xt,Jt,xn,vn.data):J.texSubImage3D(oe,Wt,ae,We,Bn,se,Xt,Jt,xn,ni,vn):C.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Wt,ae,We,se,Xt,xn,ni,vn.data):C.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Wt,ae,We,vn.width,vn.height,xn,vn.data):J.texSubImage2D(J.TEXTURE_2D,Wt,ae,We,se,Xt,xn,ni,vn);Et.pixelStorei(J.UNPACK_ROW_LENGTH,Dn),Et.pixelStorei(J.UNPACK_IMAGE_HEIGHT,on),Et.pixelStorei(J.UNPACK_SKIP_PIXELS,Zr),Et.pixelStorei(J.UNPACK_SKIP_ROWS,ii),Et.pixelStorei(J.UNPACK_SKIP_IMAGES,Ea),Wt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&J.generateMipmap(oe),Et.unbindTexture()},this.initRenderTarget=function(C){ce.get(C).__webglFramebuffer===void 0&&de.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?de.setTextureCube(C,0):C.isData3DTexture?de.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?de.setTexture2DArray(C,0):de.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){Y=0,N=0,et=null,Et.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=je._getDrawingBufferColorSpace(t),e.unpackColorSpace=je._getUnpackColorSpace()}};var Ul=new Q;function ar(n,t,e,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Ul.copy(t),Ul[i]=0,Ul.normalize();let c=.5*a/(a+o),u=1-Ul.angleTo(n)/l;return Math.sign(Ul[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Rh=class n extends $n{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new Q,c=new Q,u=new Q(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=d.length/6,y=new Q,g=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=u.x*Math.sign(l.x)+c.x*s,d[m+1]=u.y*Math.sign(l.y)+c.y*s,d[m+2]=u.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),h[_+0]=ar(y,c,"z","y",s,i),h[_+1]=1-ar(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),h[_+0]=1-ar(y,c,"z","y",s,i),h[_+1]=1-ar(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),h[_+0]=1-ar(y,c,"x","z",s,t),h[_+1]=ar(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),h[_+0]=1-ar(y,c,"x","z",s,t),h[_+1]=1-ar(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),h[_+0]=1-ar(y,c,"x","y",s,t),h[_+1]=1-ar(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),h[_+0]=ar(y,c,"x","y",s,t),h[_+1]=1-ar(y,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function go(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new En;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let d=n[u],f=0,h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let f=0;f<n.length;++f){let h=n[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=fg(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let y=0;y<a[u].length;++y)h.push(a[u][y][f]);let p=fg(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function fg(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let a=new t(s),o=new Fn(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<e;p++){let y=u.getComponent(f,p);o.setComponent(f+d,p,y)}}else a.set(u.array,l);l+=u.count*e}return r!==void 0&&(o.gpuType=r),o}var qe=(n,t,e)=>new Q(n,t,e),Kt=(n,t={})=>new jn(Object.assign({color:n,roughness:.62,metalness:0},t)),_e=(n,t,e,i=0,r=0,s=0)=>new $n(n,t,e).translate(i,r,s),ut=(n,t,e,i=.04)=>new Rh(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),rt=(n,t,e,i=16)=>new An(n,t,e,i);function S(n,t,e,i=0,r=0,s=0,a=0,o=0,l=0){let c=new ne(t,e);return c.position.set(i,r,s),c.rotation.set(a,o,l),n.add(c),c}function Xe(n){let t=new cs;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function Ve(n,t,e=.05){return new aa(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Ii(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let s=new ra(r);return s.colorSpace=di,s.anisotropy=4,i&&(s.wrapS=s.wrapT=Za),s}function dg(n,t){let e=n.attributes.position,i=n.attributes.normal,r=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let a=Math.abs(i.getX(s)),o=Math.abs(i.getY(s)),l=Math.abs(i.getZ(s)),c=e.getX(s),u=e.getY(s),d=e.getZ(s),f,h;l>=a&&l>=o?(f=c,h=u):o>=a?(f=c,h=d):(f=d,h=u),r[s*2]=f*t,r[s*2+1]=h*t}return n.setAttribute("uv",new Fn(r,2)),n}function ge(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(t.clone().multiply(r.matrixWorld)),e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(s),r.geometry.dispose()});let i=new Mt;return e.forEach((r,s)=>{let a=go(r);s.userData.kutuUv&&dg(a,s.userData.kutuUv);let o=new ne(a,s);o.castShadow=!s.transparent,o.receiveShadow=!s.transparent,i.add(o)}),i}function Wn(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var H={celik:Kt(7370879,{roughness:.42,metalness:.45}),koyu:Kt(3883335,{roughness:.6,metalness:.25}),siyah:Kt(1908771,{roughness:.8}),lastik:Kt(2369322,{roughness:.92}),krom:Kt(11450044,{roughness:.35,metalness:.6}),pirinc:Kt(13279562,{roughness:.42,metalness:.5}),isin:Kt(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Kt(15327156,{roughness:.35}),stop:Kt(10238768,{roughness:.4}),kirmizi:Kt(11883066),bez:Kt(8024137,{roughness:.95}),beyaz:Kt(14015198,{roughness:.5}),pervane:new Tn({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})};function pg(n){let t=Kt(14263420,{roughness:.8}),e=Kt(6057794,{roughness:.9}),i=Kt(4082736,{roughness:.9}),r=Kt(13066795,{roughness:.6}),s=Math.PI,a=new Mt,o=new Mt,l=(y,g=1,m=1,_=1)=>new dn(y,18,12).scale(g,m,_),c=new Mt;S(c,ut(.5,.62,.32,.12),e,0,1.18,0),S(c,ut(.54,.4,.38,.1),i,0,1.24,0),S(c,ut(.52,.09,.36,.03),H.koyu,0,.92,0),[-.15,0,.15].forEach(y=>S(c,ut(.11,.13,.07,.02),e,y,1.08,-.2)),S(c,ut(.4,.44,.22,.08),r,0,1.26,.28),S(c,rt(.07,.07,.44,12),i,0,1.53,.28,0,0,s/2),S(c,rt(.08,.09,.12,12),t,0,1.52,0),S(c,l(.19,1,1.08,1),t,0,1.71,-.01),S(c,new dn(.245,20,10,0,s*2,0,s*.54).scale(1,.95,1.06),e,0,1.75,.01),S(c,rt(.262,.268,.04,22),i,0,1.74,.01),S(c,ut(.3,.1,.06,.03),H.koyu,0,1.83,-.22,.3),S(c,ut(.24,.06,.03,.02),H.isin,0,1.835,-.253,.3),[-1,1].forEach(y=>S(c,l(.024),H.siyah,y*.07,1.69,-.185)),S(c,l(.03,.9,.8,1),t,0,1.645,-.2),o.add(ge(c));let u=new Mt;u.position.set(0,1.36,0);let d=new Mt,f=(y,g,m,_,T,b,I,w)=>{let x=qe(_-y,T-g,b-m),E=new ne(new nr(I,x.length(),4,10),w);E.position.set((y+_)/2,(g+T)/2,(m+b)/2),E.quaternion.setFromUnitVectors(qe(0,1,0),x.normalize()),d.add(E)};f(.3,0,0,.3,-.26,-.12,.085,e),f(.3,-.26,-.12,.14,-.1,-.36,.07,e),S(d,l(.075),H.koyu,.13,-.09,-.38),f(-.3,0,0,-.26,-.2,-.28,.085,e),f(-.26,-.2,-.28,.02,-.1,-.62,.07,e),S(d,l(.075),H.koyu,.04,-.09,-.64),S(d,ut(.12,.17,.62,.04),H.koyu,.1,.02,-.46),S(d,ut(.13,.05,.44,.02),r,.1,.12,-.44),S(d,rt(.045,.045,.34,14),H.celik,.1,.03,-.92,s/2),S(d,rt(.065,.065,.09,14),r,.1,.03,-1.08,s/2),S(d,rt(.085,.085,.22,14),H.isin,.1,.2,-.36,s/2),u.add(ge(d)),o.add(u),a.add(o);let h=[-1,1].map(y=>{let g=new Mt,m=new Mt;return g.position.set(y*.14,.9,0),S(m,ut(.2,.62,.24,.08),e,0,-.32,0),S(m,ut(.17,.13,.08,.03),i,0,-.4,-.12),S(m,ut(.22,.26,.26,.06),H.siyah,0,-.7,0),S(m,ut(.22,.13,.38,.05),H.siyah,0,-.83,-.06),g.add(ge(m)),a.add(g),g});a.scale.setScalar(1.3),a.visible=!1,n.add(a);let p=new ne(new rr(1.1,1.24,40),new Tn({color:15317306,transparent:!0,opacity:.9,depthTest:!1}));return p.renderOrder=8,p.visible=!1,p.castShadow=!1,n.add(p),{g:a,ciz(y,g,m,_,T,b,I,w){a.visible=!0;let x=Math.sin(T),E=Math.min(1,b/3);a.position.set(y,g+Math.abs(Math.cos(T))*.05*E,m),a.rotation.y=_,h[0].rotation.x=x*.75*E,h[1].rotation.x=-x*.75*E,o.rotation.x=-.1*E,u.rotation.x=w+I*.12,u.position.z=I*.1},ucu(y){return a.updateMatrixWorld(!0),u.localToWorld(y.set(.1,.03,-1.15))},halka(y,g){p.visible=!!y,y&&(p.position.set(y.x,y.y,y.z+.4),p.scale.setScalar(y.r),p.material.color.set(g?15317306:12174023))},sakla(){a.visible=p.visible=!1}}}var Ch=class extends Nr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new $n;t.deleteAttribute("uv");let e=new jn({side:Qn}),i=new jn,r=new Ml(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ne(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ri(t,i,6),o=new In;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ne(t,xo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ne(t,xo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ne(t,xo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new ne(t,xo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ne(t,xo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new ne(t,xo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xo(n){return new Ci({color:0,emissive:16777215,emissiveIntensity:n})}var mg={t1:{r:["#EDF2F5","#C9D3DA","#74838E","#94A3AD"]},t2:{r:["#DDBF86","#B98F55","#6E5130","#8E6A3C"]},t3:{r:["#6E9A86","#3F6B5B","#1F3D36","#2F5348"]},t4:{r:["#7A8793","#4B5763","#252D35","#36424D"]},t5:{r:["#8C5A48","#5E3A31","#2E1D1A","#40302D"]}},gg=[null,[[-.62,-.7],[-.34,-1],[.1,-.96],[.74,-.16],[.74,.16],[.1,.96],[-.34,1],[-.62,.7]],[[-.86,-.6],[-.52,-.88],[.18,-.92],[.6,-.4],[.6,.4],[.18,.92],[-.52,.88],[-.86,.6]],[[-.56,-.5],[-.28,-.98],[.26,-.98],[.56,-.5],[.56,.5],[.26,.98],[-.28,.98],[-.56,.5]],[[-.8,-.96],[-.46,-1.14],[.3,-.84],[.82,-.2],[.82,.2],[.3,.84],[-.46,1.14],[-.8,.96]],[[-.74,-.98],[-.4,-1.2],[.3,-1.2],[.68,-.62],[.68,.62],[.3,1.2],[-.4,1.2],[-.74,.98]]],Pi=Kt(12083502,{roughness:.55}),da=Kt(13081141,{roughness:.6}),Qd=Kt(7244953,{roughness:.2,metalness:.4}),ow=Kt(9069112,{roughness:.9}),Zi=Kt(13607482,{roughness:.35,metalness:.6}),Qe=Math.PI,oi=[-1,1];function xg(n,t,e){let{eg0:i,g:r,q:s,kule:a,ic:o,E:l,on:c,ar:u,yb:d,yt:f,hh:h,tw:p,th:y,e2:g,B:m,gv:_}=n,T=e||{},b=[],I=n.ex,w=l+.06+I,x=(k,L,D,X,Y,N=0)=>{S(k,rt(Y,Y*.8,Y*1.1,16),H.siyah,L,D,X,0,0,-Qe/2+N),S(k,rt(Y*.84,Y*.84,.03,16),H.far,L+Y*.56*Math.cos(N),D+Y*.56*Math.sin(N),X,0,0,-Qe/2+N)},E=(k,L,D,X,Y,N,et)=>{let q=new Mt;Y(q);let lt=ge(q);return lt.position.set(L,D,X),k.add(lt),b.push([lt,N,et||"y"]),lt},F=0;if(t===1&&(oi.forEach(k=>{T.db||S(r,Ve(Xe([[0,0],[.7,0],[.95,.12],[1.12,.36],[1.06,.39],[.9,.18],[.68,.07],[0,.07]]),.34,.02),Pi,c-.2,.04,k*(l-.95)),T.db||S(r,rt(.035,.035,.6,10),H.krom,c+.16,.34,k*(l-.95),0,0,.5),S(r,ut(1.7,.05,.12,.02),Pi,-.35,f+.12,k*(l-.1)),S(r,ut(1.7,.05,.12,.02),Pi,-.35,f+.12,k*(l-.26)),[-.6,.6].forEach(L=>S(r,ut(.08,.16,.4,.02),H.siyah,-.35+L,f+.08,k*(l-.18))),[0,1,2].forEach(L=>S(s,ut(.3,.035,.02,.005),H.siyah,p*(.02+L*.05),y*(.5+L*.12),k*g*(.99-L*.05),k*-.3,0,.9))}),S(s,Ve(Xe([[0,0],[.5,0],[.32,.26],[0,.26]]),g*.9,.03),m.koyu,-p*.08,y-.02,g*.12),S(s,ut(.03,.14,g*.72,.01),Qd,p*.29,y+.13,g*.12,0,0,.6),[-.5,.5].forEach(k=>S(r,rt(.13,.13,.5,16),H.krom,u-.04,d+h*.9,k*l*.6,Qe/2,0,0))),t===2){oi.forEach(X=>{for(let Y=0;Y<4;Y++)S(r,ut(.34,.46,.17,.04),Y%2?Pi:m.acik,u+.6+Y*.42,d+.3,X*(w+.02)),S(r,rt(.04,.04,.07,8),H.siyah,u+.7+Y*.42,d+.56,X*(w+.02));S(r,ut(2.4,.05,.05,.01),H.koyu,u+1.2,d+.3,X*(w+.13)),S(r,Ve(Xe([[0,0],[1.1,0],[.9,-.42],[.1,-.42]]),.05,.01),m.koyu,c-1.3,d-.02,X*(w+.05))});let k=-p*.72,L=y*.8,D=2.2;for(let X=0;X<6;X++){let Y=.17-X*.017,N=.34;S(s,ut(N,Y*2,Y*2.2,.05),X%2?m.koyu:m.ana,k+Math.cos(D)*N/2,L+Math.sin(D)*N/2,0,0,0,D),S(s,rt(Y*.95,Y*.95,Y*2.5,12),H.koyu,k,L,0,Qe/2),k+=Math.cos(D)*N,L+=Math.sin(D)*N,D-=.46}S(s,new Mn(.09,.34,12),H.krom,k+.12,L-.06,0,0,0,-Qe/2-.5),S(s,ut(.2,.16,.26,.03),H.siyah,k-.02,L+.05,0),x(s,k+.1,L+.08,0,.07),F=1.1,S(s,rt(.15,.15,g*1.5,12),H.bez,-p*.9,.36,0,Qe/2)}t===3&&(oi.forEach(k=>{S(r,new nr(.2,2.9,6,16).rotateZ(Qe/2),m.acik,-.1,d+.3,k*(w+.02)),[-1.1,0,1.1].forEach(L=>S(r,rt(.212,.212,.07,18),H.koyu,-.1+L,d+.3,k*(w+.02),0,0,Qe/2)),S(r,new Vn(.3,.05,8,24),H.koyu,u-.3,.62,k*l*.5,0,Qe/2,0),S(r,ut(.34,.07,.07,.02),H.celik,u-.16,.62,k*l*.5),E(o,u-.3,.62,k*l*.5,L=>{S(L,rt(.06,.03,.14,12),H.pirinc,-.02,0,0,0,0,Qe/2);for(let D=0;D<3;D++){let X=D*2.0944;S(L,ut(.03,.24,.13,.01),H.pirinc,0,Math.cos(X)*.14,Math.sin(X)*.14,X,.5,0)}},1,"yol");for(let L=0;L<5;L++)S(r,new Mn(.06,.2,8),H.beyaz,c-.02-L*.02,d-.02,k*(.18+L*.24),0,0,Qe);S(s,new dn(.17,16,12),m.koyu,p*.36,y*.96,k*g*.5),S(s,new dn(.1,14,10),da,p*.42,y*1,k*g*.54)}),S(r,ut(.07,.62,2*l-.2,.03),m.koyu,c-.55,f+.1,0,0,0,.42),[-.5,0,.5].forEach(k=>S(r,ut(.05,.5,.07,.01),H.koyu,c-.49,f+.1,k*l,0,0,.42)),S(s,rt(.09,.09,1.3,14),m.koyu,-p*.5,y+.5,-g*.62),S(s,rt(.09,.09,.34,14),m.koyu,-p*.43,y+1.14,-g*.62,0,0,Qe/2),S(s,new Vn(.17,.05,8,18),Pi,-p*.62,y*.5,g*.7,0,Qe/2,0),F=1.2),t===4&&(oi.forEach(k=>{S(s,Ve(Xe([[-.5,0],[.5,0],[.1,.5],[-.5,.62]]),.07,.02),m.ana,-p*.42,y*.8,k*g*1,k*.5,0,0),S(s,ut(.5,.05,.09,.01),Pi,-p*.44,y*.8+.5,k*(g*1+.27),k*.5,0,0),S(s,ut(.95,.36,.34,.05),m.koyu,p*0,y*.48,k*(g*1+.2)),[-.08,.08].forEach(L=>[-.08,.08].forEach(D=>{S(s,rt(.06,.06,.04,12),H.siyah,p*0+.49,y*.48+L,k*(g*1+.2)+D,0,0,Qe/2),S(s,new Mn(.05,.12,12),Pi,p*0+.53,y*.48+L,k*(g*1+.2)+D,0,0,-Qe/2)})),S(r,Ve(Xe([[0,0],[.9,0],[.55,.42],[0,.42]]),.5,.04),m.koyu,u+.15,f-.02,k*l*.6),S(r,ut(.05,.26,.38,.02),H.siyah,u+.88,f+.16,k*l*.6,0,0,.7)}),S(s,new dn(.34,20,14,0,7,0,1.6).scale(1.5,.75,1),Qd,p*.22,y-.02,0),S(s,ut(.95,.03,.05,.01),H.koyu,p*.22,y+.23,0),[0,1,2,3].forEach(k=>S(r,ut(.44,.05,.16,.01),da,c-i*.5+.03,d+h*.5,(k-1.5)*.52,0,0,-Math.atan2(h,i))),F=.5),t===5&&(oi.forEach(k=>{let L=p*.4,D=y*.95,X=2.5;for(let Y=0;Y<5;Y++){let N=.12-Y*.021;S(s,rt(N*.8,N,.28,14),Y>2?Zi:H.koyu,L+Math.cos(X)*.13,D+Math.sin(X)*.13,k*g*.7,0,0,X-Qe/2),S(s,new dn(N*.98,12,8),Y>2?Zi:H.koyu,L,D,k*g*.7),L+=Math.cos(X)*.26,D+=Math.sin(X)*.26,X-=.3}for(let Y=0;Y<3;Y++)S(s,Ve(Xe([[-.2,0],[.22,0],[-.16,.42-Y*.05]]),.09,.02),Zi,-p*.2-Y*.36,y*.9,k*g*.8,k*.35,0,0);S(r,Ve(Xe([[0,0],[.75,-.1],[.95,.16],[.6,.3],[0,.42]]),.28,.05),m.koyu,c-.35,d-.32,k*(l-.62)),[.35,.6,.82].forEach((Y,N)=>S(r,new Mn(.065,.24,8),H.beyaz,c-.35+Y,d-.02-N*.05,k*(l-.62))),x(r,c-i*.6,d+h*.72,k*l*.44,.13,.5),[0,.24].forEach(Y=>{S(r,rt(.1,.1,.8,14),H.koyu,u+.26+Y,f+.32,k*(l-.2)),S(r,rt(.125,.125,.12,14),Zi,u+.26+Y,f+.68,k*(l-.2))});for(let Y=0;Y<4;Y++)S(r,Ve(Xe([[-.26,0],[.26,0],[.2,-.5],[0,-.66],[-.2,-.5]]),.08,.02),Y%2?m.ana:m.koyu,u+.7+Y*.95,d+.12,k*(w+.1))}),S(r,rt(.08,.1,.4,12),da,u+.5,f+.2,0),S(r,ut(1,.12,.12,.02),da,u+.1,f+.44,0,0,0,-.35),S(r,rt(.02,.02,.5,6),H.siyah,u-.34,f+.34,0),S(r,new Vn(.08,.025,8,14,4.6),H.celik,u-.34,f+.06,0),F=.7);let z=null;if(T.db){let k=new Mt,L=2*w+.34,D=c+.62-(c-.35),X=T.db,Y=[[.1,0],[.02,.3],[0,.55],[.06,.82],[.14,.98],[.2,.96],[.12,.8],[.07,.55],[.09,.3],[.18,.02]];if(S(k,Ve(Xe(Y.map(([N,et])=>[N+.1,et])),L,.015),X>2?m.ana:H.celik,D,-.36,0),S(k,ut(.09,.1,L,.02),H.krom,D+.22,-.34,0),oi.forEach(N=>{S(k,ut(D+.1,.13,.13,.03),m.koyu,D/2,-.06,N*(l-.62)),S(k,rt(.1,.1,.2,14),H.koyu,0,-.06,N*(l-.62),Qe/2)}),[-.36,0,.36].forEach(N=>S(k,ut(.07,.8,.09,.02),m.koyu,D+.08,.08,N*L)),X>1){oi.forEach(et=>{S(k,rt(.065,.065,.5,12),da,D*.35,.18,et*(l-.62),0,0,-1.1),S(k,rt(.038,.038,.55,12),H.krom,D*.66,.04,et*(l-.62),0,0,-1.1)});let N=9;for(let et=0;et<N;et++)S(k,Ve(Xe([[0,0],[.24,-.06],[.24,-.02],[.02,.14]]),.13,.015),H.krom,D+.2,-.34,(et/(N-1)-.5)*(L-.2));for(let et=0;et<6;et++)S(k,ut(.03,.12,L/12,.005),et%2?H.siyah:da,D+.27,.56,(et-2.5)*L/6)}X>2&&(oi.forEach(N=>{S(k,Ve(Xe(Y.map(([et,q])=>[et+.1,q*1.06])),.6,.015),m.koyu,D+.14,-.38,N*(L/2+.22),0,N*-.55,0),x(k,D+.16,.78,N*L*.3,.11),S(k,ut(.05,.05,.5,.01),Zi,D+.3,.63,N*L*.16),S(k,Ve(Xe([[0,0],[.5,-.05],[0,.22]]),.12,.02),Zi,D+.2,.1,N*L*.26)}),S(k,ut(.05,.3,L*.5,.01),H.koyu,D+.2,.75,0),[-2,-1,0,1,2].forEach(N=>S(k,ut(.07,.22,.05,.01),H.krom,D+.21,.75,N*L*.1))),z=ge(k),z.position.set(c-.35,.5,0),o.add(z)}if(T.zh){let k=T.zh,L=d+.16,D=7,X=(n.L-.9)/D;oi.forEach(N=>{let et=N*(w+(t===2||t===3?.27:.13));if(k===1){for(let q=0;q<4;q++)S(r,ut(n.L-.7,.045,.045,.01),H.celik,0,L+q*.13,et);for(let q=0;q<6;q++)S(r,ut(.05,.5,.06,.01),H.koyu,u+.5+q*(n.L-1)/5,L+.2,et-N*.03)}else for(let q=0;q<D;q++)for(let lt=0;lt<2;lt++){let Z=u+.45+(q+.5)*X;S(r,ut(X-.05,.25,.13,.03),k>2&&(q+lt)%2?m.acik:m.koyu,Z,L+.02+lt*.28,et,N*-.12,0,0),k>2?S(r,ut(X-.16,.04,.03,.01),Zi,Z,L+.02+lt*.28,et+N*.07,N*-.12,0,0):S(r,rt(.025,.025,.03,8),H.celik,Z,L+.02+lt*.28,et+N*.07,Qe/2)}for(let q=0;q<2+k;q++)S(s,ut(.28,.2,.13,.03),k>2?m.acik:m.koyu,p*.3-q*.31,y*.36,N*(g*(t===4?.9:.86+q*.055)+.14),0,N*(q<1?.75:0),0)});let Y=5;for(let N=0;N<Y;N++)S(r,ut(.3,.11,l*.34,.03),k>2?m.acik:H.koyu,c-i*.46+.02,d+h*.46,(N-2)*l*.37,0,0,-Math.atan2(h,i));if(k>1)for(let N=0;N<7;N++)S(r,ut(.04,h*.75,.04,.01),H.celik,u-.42,d+h*.5,(N/6-.5)*l*1.7);k>1&&[.18,.82].forEach(N=>S(r,ut(.05,.05,l*1.8,.01),H.koyu,u-.42,d+h*N,0)),k>2&&(S(r,Ve(Xe([[0,0],[.34,.16],[.24,.5],[0,.62],[-.24,.5],[-.34,.16]]),.09,.03),Zi,u-.48,d+h*.2,0,0,Qe/2,0),S(r,Ve(Xe([[0,.06],[.27,.19],[.19,.46],[0,.55],[-.19,.46],[-.27,.19]]),.1,.02),m.ana,u-.5,d+h*.2,0,0,Qe/2,0))}if(T.pj){let k=T.pj,L=p*.2,D=y+.2;k<3&&oi.slice(0,k).forEach(X=>{S(s,ut(.12,.3,.12,.02),H.koyu,L,D-.06,X*g*.56),x(s,L+.06,D+.14,X*g*.56,.17),S(s,ut(.2,.05,.4,.02),m.koyu,L+.04,D+.34,X*g*.56)}),k>1&&(S(s,ut(.34,.26,.34,.04),m.koyu,L-.02,D+.02,0),S(s,rt(.09,.09,.04,16),Qd,L+.17,D+.04,.07,0,0,Qe/2),S(s,rt(.05,.05,.04,12),H.isin,L+.17,D+.04,-.08,0,0,Qe/2)),k>2&&(S(s,ut(.12,.08,g*1.5,.02),H.koyu,L,D+.3,0),[-.62,-.22,.22,.62].forEach(X=>{x(s,L+.08,D+.44,X*g,.15),S(s,new Vn(.155,.022,8,20),Zi,L+.17,D+.44,X*g,0,Qe/2,0)}),oi.forEach(X=>S(s,ut(.08,.4,.08,.02),H.koyu,L,D+.1,X*g*.66))),F=Math.max(F,.8)}if(T.mt){let k=T.mt,L=d+h*.52;if(oi.forEach(D=>{let X=D*l*.68;if(S(r,rt(.1,.1,.62+k*.1,16),k>2?H.krom:H.koyu,u-.12,f+.24,X),S(r,rt(.13,.12,.12,16),k>2?Zi:H.celik,u-.12,f+.52+k*.05,X),S(r,rt(.085,.085,.13,14),H.siyah,u-.12,f+.525+k*.05,X),S(r,rt(.09,.09,.36,14),k>2?H.krom:H.koyu,u+.02,f-.02,X,0,0,Qe/2),k>1)for(let Y=0;Y<4;Y++)S(r,rt(.135,.135,.025,16),H.celik,u-.12,f+.08+Y*.09,X)}),k>1&&(k>2?[-.36,.36]:[0]).forEach(D=>{let X=D*l,Y=k>2?.27:.32;S(r,rt(Y+.07,Y+.05,.3,24,1),m.koyu,u-.14,L,X,0,0,Qe/2),S(r,rt(Y,Y,.31,24),H.siyah,u-.15,L,X,0,0,Qe/2),S(r,new Vn(Y+.03,.04,8,26),k>2?Zi:H.celik,u-.3,L,X,0,Qe/2,0),E(o,u-.31,L,X,N=>{S(N,rt(.07,.05,.08,12),H.celik,0,0,0,0,0,Qe/2);for(let et=0;et<5;et++){let q=et*1.2566;S(N,ut(.02,Y*.8,Y*.34,.008),H.koyu,0,Math.cos(q)*Y*.52,Math.sin(q)*Y*.52,q,.5,0)}},1.7,"x")}),k>2){S(r,ut(.5,.2,l*.5,.05),H.krom,u+.5,f+.12,0);for(let D=0;D<6;D++)S(r,rt(.045,.045,.44,10),D%2?Zi:H.krom,u+.5,f+.24,(D-2.5)*l*.17,0,0,Qe/2-.5)}}if(T.rd){let k=T.rd,L=-p*.5,D=g*.66,X=y+.06;S(s,rt(.05,.08,.7+k*.12,12),H.koyu,L,X+.3,D),S(s,rt(.13,.15,.12,16),H.celik,L,X+.02,D);let Y=X+.68+k*.06;E(a,L,Y,D,N=>{if(S(N,rt(.09,.09,.12,14),H.siyah),k===1)S(N,ut(.12,.16,.8,.03),H.beyaz,.02,.12,0),S(N,ut(.02,.05,.7,.005),Pi,.09,.12,0);else{let et=[[.001,0],[.16,.02],[.32,.09],[.44,.2],[.46,.19],[.33,.06],[.17,-.015],[.001,-.03]].map(([q,lt])=>new wt(q,lt));S(N,new us(et,24),H.beyaz,.04,.34,0,0,0,-1.2),S(N,rt(.018,.018,.4,8),H.koyu,.2,.4,0,0,0,-1.2),S(N,new dn(.05,12,10),Pi,.38,.47,0),S(N,ut(.1,.36,.1,.02),H.koyu,-.02,.16,0)}k>2&&(oi.forEach(et=>{S(N,ut(.06,.44,.26,.02),m.koyu,-.06,.3,et*.52,0,et*.3,0);for(let q=0;q<3;q++)S(N,ut(.02,.09,.2,.01),H.isin,-.02,.18+q*.12,et*.52,0,et*.3,0)}),S(N,new Vn(.45,.02,8,30),Zi,.11,.4,0,0,Qe/2,.36))},.9,"y"),k>1&&S(s,ut(.34,.22,.3,.03),m.koyu,L+.1,X+.08,D-.36),F=Math.max(F,k>1?1.2:.95)}let W=n.kit;return W==="zincir"&&oi.forEach(k=>{for(let L=0;L<9;L++)S(r,new Vn(.1,.03,6,12),L%2?Pi:H.krom,u+.3+L*(n.L-.6)/8,d+.05,k*(w+.17),L%2?Qe/2:0,0,0);S(r,new Vn(.26,.05,8,18),Pi,u+.5,f+.1,k*l*.5,Qe/2,0,0)}),W==="filtre"&&oi.forEach(k=>{S(r,rt(.26,.26,.66,20),da,u+.5,f+.33,k*l*.46);for(let L=0;L<5;L++)S(r,rt(.275,.275,.05,20),H.koyu,u+.5,f+.1+L*.12,k*l*.46);S(r,rt(.32,.28,.12,20),H.celik,u+.5,f+.7,k*l*.46)}),W==="snorkel"&&(S(r,rt(.12,.12,1.7,16),Pi,u+.36,f+.85,l*.62),S(r,new Vn(.24,.12,10,16,Qe).rotateY(Qe/2),Pi,u+.36,f+1.7,l*.62-.24),[.4,.9,1.4].forEach(k=>S(r,rt(.15,.15,.07,16),H.koyu,u+.36,f+k,l*.62)),oi.forEach(k=>S(r,new Vn(.3,.1,8,20),k>0?H.beyaz:Pi,u-.2,d+h*.85,k*l*.62,0,Qe/2,0)),F=Math.max(F,1.6)),{tepe:F,bic:z,adim(k,L){b.forEach(([D,X,Y])=>{Y==="y"?D.rotation.y=L*X:D.rotation.x=Y==="yol"?k*1.6:L*X})}}}function yg(n,t,e,i,r){let s=n.length,a=[0],o=0;for(let f=0;f<s;f++){let h=n[f],p=n[(f+1)%s];o+=Math.hypot(p[0]-h[0],p[1]-h[1]),a.push(o)}let l=Math.round(o/.42),c=new Mt;S(c,ut(.09,.12,t*.96,.02),r>1?H.celik:H.lastik,0,.03,0),r>1&&oi.forEach(f=>S(c,Ve(Xe([[-.06,0],[.06,0],[0,.15]]),.06,.01),H.krom,0,.07,f*t*.32)),r>2&&S(c,ut(.1,.05,t*.3,.01),Pi,0,.09,0);let u=ge(c).children.map(f=>{let h=new Ri(f.geometry,f.material,l*2);return h.castShadow=!1,h.receiveShadow=!0,h.frustumCulled=!1,h}),d=new In;return{L:u,adim(f){for(let h=0;h<l;h++){let p=((h/l*o-f)%o+o)%o,y=0;for(;y<s-1&&a[y+1]<p;)y++;let g=n[y],m=n[(y+1)%s],_=a[y+1]-a[y]||1,T=(p-a[y])/_,b=(m[0]-g[0])/_,I=(m[1]-g[1])/_;oi.forEach((w,x)=>{d.position.set(g[0]+b*T*_+I*.01,g[1]+I*T*_-b*.01,w*e),d.rotation.set(0,0,Math.atan2(I,b)+(i?Qe:0)),d.updateMatrix(),u.forEach(E=>E.setMatrixAt(h*2+x,d.matrix))})}u.forEach(h=>{h.instanceMatrix.needsUpdate=!0})}}}var t0={};function ub(n,t){if(t0[t])return t0[t];let e=(n.BOYA[t]||mg[t]).r,i=n.rng(41+t.length*7),r=Ii(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,u=i()*256,d=16+i()*32,f=9+i()*15,h=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(y=>{o.beginPath(),o.ellipse(c+p,u+y,d,f,h,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,u+y+f*.7,d*.6,f*.9,h+1,0,7),o.fill()}))}o.globalAlpha=1},!0),s=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Kt(16777215,Object.assign({map:r},s));return a.userData.kutuUv=.42,t0[t]={ana:a,koyu:Kt(new ee(e[2]).lerp(new ee(e[1]),.35),s),acik:Kt(e[0],s)}}function hb(n,t,e){let i=[],r=n.length,s=0,a=[0];for(let h=0;h<r;h++){let p=n[h],y=n[(h+1)%r];s+=Math.hypot(y[0]-p[0],y[1]-p[1]),a.push(s)}let o=Math.round(s/.62),l=n.map((h,p)=>{let y=n[(p+r-1)%r],g=n[(p+1)%r],m=g[0]-y[0],_=g[1]-y[1],T=Math.hypot(m,_);return[_/T,-m/T]}),c=[],u=[],d=(h,p,y,g,m,_,T,b)=>{[h,p,y,h,y,g].forEach(I=>c.push(...I)),u.push(m,T,_,T,_,b,m,T,_,b,m,b)};for(let h=0;h<r;h++){let p=(h+1)%r,y=n[h],g=n[p],m=[y[0]-l[h][0]*e,y[1]-l[h][1]*e],_=[g[0]-l[p][0]*e,g[1]-l[p][1]*e],T=a[h]/s*o,b=a[h+1]/s*o,I=t/2;d([y[0],y[1],I],[g[0],g[1],I],[g[0],g[1],-I],[y[0],y[1],-I],T,b,0,1),d([m[0],m[1],-I],[_[0],_[1],-I],[_[0],_[1],I],[m[0],m[1],I],T,b,0,1),d([m[0],m[1],I],[_[0],_[1],I],[g[0],g[1],I],[y[0],y[1],I],T,b,0,.12),d([y[0],y[1],-I],[g[0],g[1],-I],[_[0],_[1],-I],[m[0],m[1],-I],T,b,0,.12)}let f=new En;return f.setAttribute("position",new Ne(c,3)),f.setAttribute("uv",new Ne(u,2)),f.computeVertexNormals(),f}function Ih(n,t,e,i,r,s){let a=[];for(let o=0;o<=s;o++){let l=i+(r-i)*o/s;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function vg(n,t,e,i){let r=n.length,s=[],a=(u,d,f)=>s.push(...u,...d,...f),o=n.map(u=>[u[0],e,u[1]]),l=t.map(u=>[u[0],i,u[1]]);for(let u=0;u<r;u++){let d=(u+1)%r;a(o[u],l[d],o[d]),a(o[u],l[u],l[d]),u>0&&u<r-1&&(a(l[0],l[u+1],l[u]),a(o[0],o[u],o[u+1]))}let c=new En;return c.setAttribute("position",new Ne(s,3)),c.setAttribute("uv",new Ne(new Float32Array(s.length/3*2),2)),c.computeVertexNormals(),c}var _g={};function Mg(n,t){let e=[.95,1.4,1.25,1.05,1.65,.75][t.tp||0],i=n.GOVDE[t.gv],r=t.gv,s=t.nm||0,a=t.sl||{},o=t.tp||0,l=t.pr||{},c=ub(n,o&&t.boya==="orman"?"t"+o:t.boya),u=1/50,d=i.L*u,f=i.hh*u*[1,.82,.74,.95,.8,1.1][t.tp||0],h=i.tw*u,p=i.th*u,y=1.05+r*.075,g=new Mt,m=new Mt;m.rotation.y=Math.PI/2,m.scale.setScalar(i.s),m.position.y=l.kp?.05+l.kp*.015:0,g.add(m);let _=new Mt,T=.78,b=T+f,I=d/2,w=-d/2,x=l.kp?.05+l.kp*.05:0,E=.5+r*.02+x,F=y-E/2+.06+x;S(_,Ve(Xe([[w+.1,.34],[I-.45,.34],[I+.05,T-.08],[I-e,b],[w+.12,b],[w-.05,T]]),2*(y-E)+.1,.03),c.ana),S(_,Ve(Xe([[w,T-.02],[I-.05,T-.02],[I-e,b],[w+.14,b]]),2*y-.12,.06),c.ana),[-1,1].forEach(G=>{S(_,ut(d+.16,.06,E+.12,.02),c.koyu,0,T,G*F),S(_,ut(.34,.05,E+.12,.02),c.koyu,I+.18,T-.09,G*F,0,0,-.55),S(_,ut(.3,.05,E+.12,.02),c.koyu,w-.17,T-.08,G*F,0,0,.55),S(_,rt(.1,.1,.08,14),H.siyah,I-.28,T+.16,G*(y-.26),0,0,-Math.PI/2),S(_,rt(.075,.075,.1,14),H.far,I-.26,T+.16,G*(y-.26),0,0,-Math.PI/2),S(_,ut(.06,.12,.2,.02),H.stop,w-.03,T+.14,G*(y-.22)),S(_,new Vn(.09,.028,8,14),H.celik,I+.02,.46,G*(y-E-.16),0,0,0),S(_,new Vn(.09,.028,8,14),H.celik,w+.02,.5,G*(y-E-.16))});for(let G=0;G<5;G++)S(_,ut(.05,.05,y*1.15,.015),H.koyu,w+.03,T+.08+G*f*.17,0);for(let G=0;G<6;G++)S(_,ut(.07,.04,y*1.1,.015),H.koyu,w+.3+G*.12,b+.015,0);if((r>=3?[-.2,.2]:[-.32]).forEach(G=>{S(_,rt(.085,.085,.36,14),H.koyu,w-.14,T-.1,G*y,0,0,Math.PI/2),S(_,rt(.062,.062,.37,12),H.siyah,w-.145,T-.1,G*y,0,0,Math.PI/2)}),r>=2&&[-1,1].forEach(G=>{S(_,ut(.42,.24,.26,.04),c.koyu,w+.34,T+.16,G*(y-.14))}),r>=3&&[-1,1].forEach(G=>{S(_,rt(.17,.17,.62,16),c.acik,w-.2,T+f*.62,G*y*.52,Math.PI/2,0,0),[-.2,.2].forEach(tt=>S(_,rt(.178,.178,.04,16),H.koyu,w-.2,T+f*.62,G*y*.52+tt,Math.PI/2,0,0))}),r>=5&&[-1,1].forEach(G=>{S(_,rt(.09,.09,.75,14),H.koyu,w+.2,b+.28,G*y*.72),S(_,rt(.11,.11,.1,14),H.celik,w+.2,b+.62,G*y*.72),S(_,rt(.07,.07,.11,12),H.siyah,w+.2,b+.625,G*y*.72)}),S(_,rt(.025,.025,.9,8),H.bez,-.1,b+.03,y*.8,0,0,Math.PI/2),S(_,ut(.24,.03,.17,.01),H.celik,.44,b+.03,y*.8),S(_,rt(.03,.03,1.3,8),H.koyu,-.1,b+.03,-y*.8,0,0,Math.PI/2),S(_,rt(.2,.23,.08,16),c.koyu,I-e-.11,b+.03,-y*.35),S(_,ut(.1,.09,.26,.02),H.siyah,I-e+.03,b+.05,-y*.35),r>=2){let G=r+1,tt=(d-.36)/G,Rt=r>=4?.44:.32;[-1,1].forEach(Dt=>{for(let pt=0;pt<G;pt++){let xt=w+.18+(pt+.5)*tt;S(_,ut(tt-.05,Rt,.07,.025),c.ana,xt,T-Rt/2+.02,Dt*(y+.12+x)),[-1,1].forEach(Ut=>S(_,rt(.026,.026,.03,8),H.celik,xt+Ut*(tt/2-.09),T-.06,Dt*(y+.16+x),Math.PI/2,0,0))}})}if(r>=4){[-1,1].forEach(G=>{for(let tt=0;tt<r+1;tt++)S(_,ut(.3,.2,.12,.03),c.koyu,w+.75+tt*((d-1.9)/r),T+.2,G*(y+0))});for(let G=-2;G<=2;G++)S(_,ut(.26,.1,y*.3,.03),c.koyu,I-e*.52,T+f*.56,G*y*.33,0,0,-Math.atan2(f,e))}if(r>=6&&!l.db&&!o){S(_,Ve(Xe([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*y+.4,.02),H.celik,I,0,0);for(let G=-3;G<=3;G++)S(_,Ve(Xe([[0,0],[.34,0],[0,.2]]),.1,.02),H.krom,I+.42,.06,G*y*.31);[-1,1].forEach(G=>S(_,ut(.5,.1,.1,.02),H.koyu,I-.02,.5,G*y*.5))}let W=.27,k=.09,L=I-.12,D=w+.12,X=T-.13,Y=[...Ih(L-W-.02,X-W*.86,W,Math.PI/2,-.7,6),...Ih(L-.62,.12,.12,-.7,-Math.PI/2,2),...Ih(D+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...Ih(D+W+.02,X-W*.86,W,-Math.PI+.7,-Math.PI*1.5,6)],N=Ii(128,64,G=>{G.fillStyle="#363b3f",G.fillRect(0,0,128,64);for(let tt=0;tt<4;tt++)G.fillStyle="#454b50",G.fillRect(tt*32+4,0,22,64),G.fillStyle="#4b5156",G.fillRect(tt*32+9,0,6,64),G.fillStyle="#31363a",G.fillRect(tt*32+4,18,22,4),G.fillRect(tt*32+4,42,22,4)},!0),et=Kt(16777215,{map:N,roughness:.75,metalness:.2}),q=hb(Y.reverse(),E,k),lt=l.kp?yg(Y,E,F,0,l.kp):null;lt&&lt.L.forEach(G=>m.add(G));let Z=go([q.clone().translate(0,0,F),q.translate(0,0,-F)]),ft=new ne(Z,et);ft.castShadow=ft.receiveShadow=!0,m.add(ft);let Vt=new Mt,ct=Math.min(.3,(d-1.2)/i.n*.52);S(Vt,rt(ct,ct,E*.86,20),H.lastik,0,0,0,Math.PI/2),S(Vt,rt(ct*.78,ct*.78,E*.9,20),c.koyu,0,0,0,Math.PI/2),S(Vt,rt(ct*.24,ct*.3,E*1.02,12),H.celik,0,0,0,Math.PI/2);for(let G=0;G<6;G++)S(Vt,rt(ct*.11,ct*.11,E*.94,8),H.siyah,Math.cos(G*1.047)*ct*.53,Math.sin(G*1.047)*ct*.53,0,Math.PI/2);let gt=[];for(let G=0;G<i.n;G++)[-1,1].forEach(tt=>gt.push([D+.62+(L-D-1.24)*G/(i.n-1),.12+ct*.86,tt*F,1]));[D+W+.02,L-W-.02].forEach(G=>[-1,1].forEach(tt=>gt.push([G,X-W*.86,tt*F,.62])));let At=ge(Vt).children.slice().map(G=>{let tt=new Ri(G.geometry,G.material,gt.length);return tt.castShadow=!1,tt.receiveShadow=!0,m.add(tt),tt}),Ct=new Mt;Ct.position.set(-6*u,b,0),m.add(Ct);let _t=new Mt,bt=y*(r<=2?.66:.72),Zt=h*.02;S(_t,rt(h*.36,h*.38,.1,28),H.koyu,0,.03,0);let ie=xg({kit:t.kit,eg0:e,g:_,q:_t,kule:Ct,ic:m,E:y,on:I,ar:w,yb:T,yt:b,hh:f,tw:h,th:p,e2:bt,B:c,gv:r,L:d,ex:x},o,l);m.add(ge(_));let be=o?gg[o].map(([G,tt])=>[G*h,tt*bt]):r<=2?[[-h*.44,-bt*.62],[-h*.2,-bt*.98],[h*.2,-bt*.94],[h*.47,-bt*.42],[h*.47,bt*.42],[h*.2,bt*.94],[-h*.2,bt*.98],[-h*.44,bt*.62]]:r<=4?[[-h*.6,-bt*.74],[-h*.3,-bt*1.04],[h*.2,-bt*1.02],[h*.54,-bt*.44],[h*.54,bt*.44],[h*.2,bt*1.02],[-h*.3,bt*1.04],[-h*.6,bt*.74]]:[[-h*.68,-bt*.86],[-h*.34,-bt*1.08],[h*.16,-bt*1.12],[h*.62,-bt*.36],[h*.62,bt*.36],[h*.16,bt*1.12],[-h*.34,bt*1.08],[-h*.68,bt*.86]],De=be.map(([G,tt])=>[G*.8-Zt-h*.05,tt*.78]),yt=be.map(([G,tt])=>[G*1.02,tt*1.02]);if(S(_t,vg(be.map(([G,tt])=>[G*.86,tt*.86]),yt,.05,p*.36),c.ana),S(_t,vg(yt,De,p*.36,p),c.ana),S(_t,rt(.25,.28,.13,18),c.koyu,-h*.12,p+.05,-bt*.34),S(_t,rt(.2,.2,.05,18),c.acik,-h*.12,p+.13,-bt*.34),S(_t,ut(.18,.13,.2,.03),H.siyah,h*.12,p+.05,bt*.3),r>=2){let G=-h*(r<=2?.52:r<=4?.7:.8);[.12,.3].forEach(tt=>S(_t,ut(.04,.04,bt*1.5,.01),H.koyu,G-.12,tt+.08,0)),[-1,-.33,.33,1].forEach(tt=>S(_t,ut(.04,.28,.04,.01),H.koyu,G-.12,.29,tt*bt*.74)),S(_t,rt(.12,.12,bt*1.25,12),H.bez,G+.04,.3,0,Math.PI/2),[-.4,.4].forEach(tt=>S(_t,rt(.127,.127,.05,12),H.koyu,G+.04,.3,tt*bt,Math.PI/2))}r>=3&&[-1,1].forEach(G=>{for(let tt=0;tt<3;tt++)S(_t,rt(.055,.055,.24,10),H.koyu,h*.12+tt*.13,p*.55,G*(bt*1),G*.9,0,-.5)}),r>=5&&!o&&!l.zh&&[-1,1].forEach(G=>{for(let tt=0;tt<3;tt++)S(_t,ut(.3,.22,.12,.03),c.koyu,-h*.26+tt*.34,p*.5,G*bt*1.04,G*-.25,0,0)}),(r>=3||a.mk)&&(S(_t,rt(.012,.022,1+r*.06,6),H.siyah,-h*.46,p+.42,bt*.5,0,0,.09),S(_t,rt(.05,.06,.1,10),H.koyu,-h*.42,p*.95,bt*.5));let kt=_g[r+o]||(_g[r+o]=Ii(128,96,G=>{G.fillStyle="rgba(244,240,228,.92)",G.font='900 84px "Arial Black",Arial,sans-serif',G.textAlign="center",G.textBaseline="middle",G.fillText(String(r+o).padStart(2,"0"),64,52)})),It=new jn({map:kt,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),Gt=p*.66,Ot=Math.atan2(bt*.22,p*.64);[-1,1].forEach(G=>{let tt=G*(bt*1*(1.02-(Gt-p*.36)/(p*.64)*.24)+.03);S(_t,new Nn(p*.6,p*.45),It,-h*.12,Gt,tt,G>0?-Ot:Ot,G>0?0:Math.PI,0)}),_.clear(),S(_,ut(.06,.36,.56,.02),c.koyu,w-.06,T+f*.5,0);let Me=null;if(t.pl){let G=Ii(320,84,tt=>{tt.fillStyle="#EDEFF0",tt.fillRect(0,0,320,84),tt.strokeStyle="#22282C",tt.lineWidth=7,tt.strokeRect(4,4,312,76),tt.fillStyle="#2F5C96",tt.fillRect(8,8,26,68),tt.fillStyle="#22282C",tt.font="900 54px Arial,sans-serif",tt.textAlign="center",tt.textBaseline="middle",tt.fillText(t.pl,176,45,268)});Me=new jn({map:G,roughness:.6}),S(_,new Nn(1.06,.28),Me,w-(l.zh>1?.46:l.mt>1?.36:.12),T+(l.mt>1||l.zh>1?0:f*.5),0,0,-Math.PI/2,0)}else S(_,new Nn(.46,.34),It,w-.096,T+f*.5,0,0,-Math.PI/2,0);m.add(_);let Qt=new Mt;if(a.mk){S(_t,rt(.05,.07,.24,10),H.koyu,h*.02,p+.1,bt*.02),Qt.position.set(h*.02,p+.26,bt*.02);let G=new Mt;S(G,ut(.46,.2,.2,.03),H.koyu),S(G,ut(.2,.2,.16,.02),H.pirinc,-.05,-.02,.18),[-.05,.05].forEach(tt=>S(G,rt(.026,.026,.6,10),H.celik,.5,.02,tt,0,0,Math.PI/2)),S(G,ut(.09,.12,.2,.02),H.siyah,.8,.02,0),S(G,ut(.05,.34,.5,.02),c.koyu,.2,.05,0),Qt.add(ge(G)),Ct.add(Qt)}if(a.rk){let G=new Mt;S(G,ut(.95,.5,.96,.05),c.ana),S(G,ut(.06,.52,.98,.02),H.siyah,.46,0,0),S(G,ut(.06,.52,.98,.02),c.koyu,-.46,0,0),[-.12,.12].forEach(tt=>[-.24,.24].forEach(Rt=>{S(G,rt(.1,.1,.1,14),H.beyaz,.5,tt,Rt,0,0,Math.PI/2),S(G,new Mn(.1,.24,14),H.kirmizi,.66,tt,Rt,0,0,-Math.PI/2),S(G,rt(.105,.105,.04,14),H.siyah,-.48,tt,Rt,0,0,Math.PI/2)})),G.position.set(-h*.42,p+.42,0),G.rotation.z=.3,_t.add(G),S(_t,ut(.24,.26,.3,.03),H.koyu,-h*.4,p+.08,0)}if(Ct.add(ge(_t)),a.hv){let G=new Mt;S(G,ut(.5,.12,.5,.03),H.koyu),S(G,rt(.15,.17,.95,18),H.celik,.16,.46,0,0,0,-.35),S(G,rt(.185,.185,.12,18),H.koyu,.3,.86,0,0,0,-.35),S(G,rt(.115,.115,.13,16),H.siyah,.305,.875,0,0,0,-.35),S(G,rt(.03,.03,.7,8),H.koyu,.36,.34,.12,.2,0,.3),S(G,rt(.03,.03,.7,8),H.koyu,.36,.34,-.12,-.2,0,.3);let tt=ge(G);tt.position.set(w+.42,b+.06,-y*.62),m.add(tt)}let ye=new Mt;ye.position.set(h*.26+h*.14,p*.5,0),Ct.add(ye);let ve=new Mt,re=(h*.24+(58+s*4.6)*u)*(o===2?1.22:1),J=(9+s*.85)*u,Ye=s>=8,fe=Ye?J*.4:J*.5;S(ve,ut(.34,p*.5,Ye?J*2.6:J*2.1,.06),c.koyu,.06,0,0),(Ye?[-J*.62,J*.62]:[0]).forEach(G=>{if(S(ve,rt(fe*.86,fe*1.1,re,18),H.celik,re/2,0,G,0,0,-Math.PI/2),S(ve,rt(fe*.6,fe*.6,.02,14),H.siyah,re+.004,0,G,0,0,-Math.PI/2),s>=2&&S(ve,rt(fe*1.36,fe*1.36,.46,18),c.ana,re*.36+.24,0,G,0,0,-Math.PI/2),s>=4&&(S(ve,rt(fe*1.55,fe*1.55,.34,18),H.koyu,re-.16,0,G,0,0,-Math.PI/2),[-.24,-.1].forEach(tt=>S(ve,ut(.06,fe*1.2,fe*3.2,.01),H.siyah,re+tt,0,G)),S(ve,rt(fe*.8,fe*.8,.03,14),H.siyah,re+.01,0,G,0,0,-Math.PI/2)),a.ry)for(let tt=0;tt<4;tt++)S(ve,rt(fe*1.42,fe*1.42,.08,18),H.isin,re*.36+.6+tt*.17,0,G,0,0,-Math.PI/2)});let zt=ge(ve);ye.add(zt);let Et=new rn,Ue=new Ui,ce=qe(0,0,1),de=qe(0,0,0),B=qe(1,1,1),R=null,st={kok:g,kule:Ct,namlu:ye,olcu:{L:d*i.s,yuk:(b+p)*i.s,en:(y+.15)*i.s,tepe:(b+p+Math.max(ie.tepe,a.rk?.75:a.mk?.4:.2))*i.s,bic:l.db?(I+.85)*i.s:0},bic:ie.bic,uz:re,goz:qe(h*.34,p+.62,0),icGor(G,tt){Ct.children.forEach(Rt=>{Rt!==ye&&(Rt.visible=!G)}),G&&!R&&(R=new ne(new An(.07,.1,re,14).rotateZ(-Math.PI/2).translate(re/2,0,0),new jn({color:7239549,roughness:.7})),ye.add(R)),R&&R.material.color.set(tt?11845316:7239549),ye.children.forEach(Rt=>{Rt.visible=Rt===R?!!G:!G})},guncelle(G,tt,Rt){ie.adim(G,Rt),lt&&lt.adim(G/i.s),N.offset.x=G/i.s/.62%1,Ue.setFromAxisAngle(ce,-G/i.s/ct),gt.forEach(([Dt,pt,xt,Ut],K)=>{Et.compose(de.set(Dt,pt,xt),Ue,B.set(Ut,Ut,1)),At.forEach(vt=>vt.setMatrixAt(K,Et))}),At.forEach(Dt=>{Dt.instanceMatrix.needsUpdate=!0}),zt.position.x=-tt,Qt.rotation.z=ye.rotation.z*.9},ucu(G){return g.updateMatrixWorld(!0),ye.localToWorld(G.set(re+.08,0,0))},mili(G){return g.updateMatrixWorld(!0),ye.getWorldPosition(G)},mkUcu(G){return Qt.localToWorld(G.set(.8,0,0))},rkUcu(G){return Ct.localToWorld(G.set(-h*.3,p+.7,0))},hvUcu(G){return m.localToWorld(G.set(w+.7,b+1,-y*.62))},at(){Wn(g),et.dispose(),N.dispose(),It.dispose(),Me&&(Me.map.dispose(),Me.dispose())}};return st.guncelle(0,0,0),st}var Ph=[["K\u0131rm\u0131z\u0131",11090478],["Turuncu",12871722],["Sar\u0131",13213747],["Ye\u015Fil",5143098],["Turkuaz",3114368],["Mavi",3106467],["Lacivert",2570335],["Mor",6768271],["Pembe",12146815],["Beyaz",13225939],["Gri",7107964],["Siyah",2830132]],bg=Kt(5204856,{roughness:.2,metalness:.4}),pn=Math.PI,pa=[-1,1],e0={};function Sg(n){if(!e0[n]){let t=new ee(Ph[n][1]),e=t.clone().lerp(new ee(16777215),.28),i=t.clone().multiplyScalar(.55);e0[n]={ana:Kt(t,{roughness:.42,metalness:.15}),acik:Kt(e,{roughness:.45}),koyu:Kt(i,{roughness:.55})}}return e0[n]}function n0(n,t,e=.34,i=3.1){S(n,rt(e,e,i,28),H.beyaz,0,0,0,0,0,-pn/2),[-.36,.2].forEach(s=>S(n,rt(e*1.015,e*1.015,i*.085,28),t.ana,i*s,0,0,0,0,-pn/2)),S(n,rt(e*1.02,e*1.02,.05,28),H.koyu,i*.38,0,0,0,0,-pn/2);let r=[];for(let s=0;s<=14;s++)r.push(new wt(e*Math.cos(s/14*pn/2)**.8,s/14*e*2.9));S(n,new us(r,28),t.ana,i/2,0,0,0,0,-pn/2),S(n,rt(e*.72,e*.9,.24,24),H.koyu,-i/2-.1,0,0,0,0,-pn/2),S(n,rt(e*.6,e*.6,.03,20),H.siyah,-i/2-.22,0,0,0,0,-pn/2);for(let s=0;s<4;s++){let a=new ne(Ve(Xe([[-i/2-.12,e*.9],[-i/2+.72,e*.9],[-i/2+.2,e*2.15],[-i/2-.12,e*2.15]]),.05,.012),t.ana),o=new Mt;o.rotation.x=s*pn/2+pn/4,o.add(a),n.add(o)}}function Eg(n,t){let e=Sg(t.fr||0),i=t.fs||0,r=t.pr||{},s=.92+(t.gv||1)*.055,a=new Mt,o=new Mt;o.rotation.y=pn/2,o.scale.setScalar(s),a.add(o);let l=new Mt,c=1.18,u=.47,d=[2.05,.82,-1.3,-2.32],f=u;if(S(l,ut(5.7,.26,1,.04),H.koyu,-.1,.8,0),S(l,ut(4.2,.13,2*c,.03),e.koyu,-.92,1.12,0),S(l,ut(4.1,.05,2*c-.24,.02),H.celik,-.92,1.2,0),pa.forEach(Z=>{[[-1.81,2.1],[.82,1.12]].forEach(([ft,Vt])=>{S(l,ut(Vt,.07,.5,.02),e.ana,ft,1.03,Z*(c-.2))}),S(l,ut(.9,.42,.34,.04),e.ana,-.22,.78,Z*(c-.16)),S(l,ut(.7,.05,.02,.01),H.krom,-.22,.86,Z*(c+.02)),S(l,ut(.18,.74,.2,.03),H.koyu,-2.92,.78,Z*(c-.1)),S(l,rt(.17,.2,.08,14),H.celik,-2.92,.36,Z*(c-.1)),S(l,ut(.05,.14,.3,.02),H.stop,-3,1.12,Z*(c-.3)),S(l,ut(4,.05,.03,.01),H.beyaz,-.92,1.12,Z*(c+.005))}),S(l,Ve(Xe([[1.22,.62],[2.86,.62],[2.98,.86],[2.95,1.28],[2.66,2.06],[2.5,2.14],[1.22,2.14]]),2*c-.06,.06),e.ana),S(l,ut(1.2,.07,2*c-.3,.03),e.acik,1.86,2.16,0),S(l,ut(.03,.74,2*c-.42,.01),bg,2.845,1.67,0,0,0,.356),S(l,ut(.05,.76,.06,.01),e.koyu,2.85,1.67,0,0,0,.356),[1.24,1.12,1].forEach(Z=>S(l,ut(.05,.05,1.25,.015),H.koyu,2.985,Z,0)),S(l,ut(.24,.26,2*c+.08,.05),H.koyu,2.98,.6,0),pa.forEach(Z=>{S(l,Ve(Xe([[1.62,1.36],[2.72,1.36],[2.5,1.98],[1.62,1.98]]),.03,.01),bg,0,0,Z*(c-.025)),S(l,ut(.02,1.2,.02,.005),e.koyu,1.5,1.4,Z*(c-.02)),S(l,ut(.18,.04,.03,.01),H.krom,1.72,1.24,Z*(c-.01)),S(l,ut(.6,.06,.16,.02),H.celik,1.55,.6,Z*(c-.04)),S(l,rt(.12,.12,.06,18),H.far,2.99,.98,Z*(c-.27),0,0,-pn/2),S(l,ut(.05,.1,.14,.02),H.pirinc,2.98,.78,Z*(c-.2)),S(l,rt(.02,.02,.34,6),H.siyah,2.7,1.9,Z*(c+.1),Z*.9),S(l,ut(.07,.36,.18,.03),H.siyah,2.7,1.72,Z*(c+.2)),S(l,rt(.07,.07,1.25+(i>1?.3:0),14),H.krom,1.06,1.8,Z*(c-.24)),S(l,rt(.095,.095,.55,14),H.koyu,1.06,1.6,Z*(c-.24)),i>1&&(S(l,rt(.07,.07,1.55,14),H.krom,.86,1.95,Z*(c-.24)),S(l,ut(.3,.3,.3,.05),e.koyu,.96,1.36,Z*(c-.24)))}),[-.6,-.3,0,.3,.6].forEach(Z=>S(l,ut(.12,.07,.14,.02),H.pirinc,2.4,2.21,Z)),r.db){let Z=r.db;S(l,Ve(Xe([[.2,0],[.12,.32],[.1,.58],[.16,.86],[.24,.84],[.17,.58],[.19,.32],[.28,.02]]),2*c+.36,.015),Z>2?e.ana:H.celik,3.2,.12,0),S(l,ut(.08,.1,2*c+.36,.02),H.krom,3.44,.14,0),pa.forEach(ft=>S(l,ut(.6,.12,.12,.02),H.koyu,3.05,.46,ft*.62))}t.kit==="snorkel"&&(S(l,rt(.09,.09,1.7,14),H.koyu,1.32,2.4,-c+.02),S(l,rt(.09,.09,.3,12),H.koyu,1.44,3.22,-c+.02,0,0,pn/2)),t.kit==="filtre"&&(S(l,rt(.24,.24,.5,18),H.pirinc,.96,2.35,0),S(l,rt(.28,.28,.08,18),H.koyu,.96,2.62,0)),r.zh&&pa.forEach(Z=>{for(let ft=0;ft<3;ft++)S(l,ut(.42,.44,.06,.02),r.zh>2?H.pirinc:e.koyu,-2.4+ft*.5,1.4,Z*(c-.01))});let h=null;if(S(l,ut(.05,.36,1.2,.02),H.siyah,-3.03,.9,0),t.pl){let Z=Ii(320,84,Vt=>{Vt.fillStyle="#EDEFF0",Vt.fillRect(0,0,320,84),Vt.strokeStyle="#22282C",Vt.lineWidth=7,Vt.strokeRect(4,4,312,76),Vt.fillStyle="#2F5C96",Vt.fillRect(8,8,26,68),Vt.fillStyle="#22282C",Vt.font="900 54px Arial,sans-serif",Vt.textAlign="center",Vt.textBaseline="middle",Vt.fillText(t.pl,176,45,268)});h=new jn({map:Z,roughness:.6});let ft=S(o,new Nn(1.06,.28),h,-3.065,.9,0,0,-pn/2,0);ft.userData.dis=1}o.add(ge(l));let p=new Mt;S(p,rt(u,u,.42,26),H.lastik,0,0,0,pn/2),S(p,rt(u*.6,u*.6,.44,22),e.acik,0,0,0,pn/2),S(p,rt(u*.24,u*.28,.49,14),H.krom,0,0,0,pn/2);for(let Z=0;Z<6;Z++)S(p,rt(u*.09,u*.09,.46,8),H.siyah,Math.cos(Z*1.047)*u*.43,Math.sin(Z*1.047)*u*.43,0,pn/2);if(r.kp||t.kit==="zincir")for(let ft=0;ft<8;ft++)S(p,ut(.06,.05,.46,.01),t.kit==="zincir"?H.krom:H.koyu,Math.cos(ft*2*pn/8)*u*1,Math.sin(ft*2*pn/8)*u*1,0,0,0,ft*2*pn/8+pn/2);let y=[];d.forEach(Z=>pa.forEach(ft=>y.push([Z,f,ft*(c-.18)])));let g=ge(p).children.slice().map(Z=>{let ft=new Ri(Z.geometry,Z.material,y.length);return ft.receiveShadow=!0,ft.castShadow=!1,o.add(ft),ft}),m=new Mt;m.position.set(-1.95,1.22,0),o.add(m);let _=new Mt;S(_,rt(.72,.8,.16,28),H.koyu,0,.06,0),S(_,ut(.9,.22,1.3,.04),e.koyu,0,.22,0),pa.forEach(Z=>{S(_,Ve(Xe([[-.38,.2],[.38,.2],[.14,1.36],[-.14,1.36]]),.13,.03),e.ana,0,0,Z*.56),S(_,rt(.13,.13,.2,16),H.krom,0,1.24,Z*.6,pn/2)}),m.add(ge(_));let T=new Mt;T.position.set(0,1.24,0),m.add(T);let b=new Mt,I=2.55;S(b,ut(3.5,.12,.62,.03),e.koyu,1.05,-.06,0),[-.3,.9,2.1].forEach(Z=>S(b,Ve(Xe([[-.42,0],[.42,0],[.42,.34],[.33,.36],[.2,.14],[-.2,.14],[-.33,.36],[-.42,.34]]),.12,.02),H.koyu,Z,0,0,0,pn/2,0)),pa.forEach(Z=>{S(b,rt(.15,.15,2.3,18),e.ana,1.35,.02,Z*.42,0,0,-pn/2),S(b,rt(.165,.165,.14,18),H.koyu,2.45,.02,Z*.42,0,0,-pn/2),S(b,rt(.12,.12,.02,16),H.siyah,2.53,.02,Z*.42,0,0,-pn/2),S(b,rt(.165,.165,.1,18),H.koyu,.24,.02,Z*.42,0,0,-pn/2)});let w=ge(b);T.add(w);let x=new Mt,E=.5;(i>2?[-.4,.4]:[0]).forEach(Z=>{let ft=new Mt;n0(ft,e,i>2?.32:.42,i>2?3.1:3.4),ft.position.set(1.15,i>2?E:E+.08,Z),x.add(ft)});let F=ge(x);if(T.add(F),r.rd){let Z=new Mt;S(Z,rt(.05,.06,.5,10),H.koyu,1.5,2.42,.7),S(Z,new dn(.3,18,8,0,7,0,1.1).rotateZ(-pn/2),H.beyaz,1.4,2.76,.7),o.add(ge(Z))}let z=new Mt;if(z.position.set(1.9,2.42,-.5),(t.sl||{}).mk){let Z=new Mt;S(o,rt(.05,.08,.26,10),H.koyu,1.9,2.3,-.5),S(Z,ut(.46,.2,.2,.03),H.koyu),S(Z,ut(.2,.2,.16,.02),H.pirinc,-.05,-.02,.18),[-.05,.05].forEach(ft=>S(Z,rt(.026,.026,.6,10),H.celik,.5,.02,ft,0,0,-pn/2)),z.add(ge(Z))}o.add(z);let W=new rn,k=new Ui,L=qe(0,0,1),D=qe(0,0,0),X=qe(1,1,1),Y=1,N=new Mt,et=new Mt;(i>2?[-.42,.42]:[0]).forEach(Z=>{let ft=new Mt;n0(ft,e,.34,2.6),ft.rotation.y=pn/2,ft.position.set(Z,0,2.29),et.add(ft)});let q=ge(et);q.traverse(Z=>{Z.castShadow=Z.receiveShadow=!1}),N.add(q);let lt={kok:a,kule:m,namlu:T,olcu:{L:6.1*s,yuk:3*s,en:(c+.06)*s,tepe:3.5*s,bic:r.db?3.5*s:0},bic:null,uz:I,kamyon:1,goz:qe(1,1.95,0),fuzeDolu(Z){Y=Z,N.parent||(F.visible=Z>.04),F.position.x=-(1-Z)*1.1,q.visible=Z>.04,q.position.z=(1-Z)*1.6},icF:N,icGor(Z){o.children.forEach(ft=>{ft!==m&&(ft.visible=!Z)}),m.children.forEach(ft=>{ft!==T&&(ft.visible=!Z)}),T.children.forEach(ft=>{ft.visible=!Z}),Z||lt.fuzeDolu(Y)},guncelle(Z,ft){z.rotation.set(0,m.rotation.y,T.rotation.z,"YXZ"),k.setFromAxisAngle(L,-Z/s/u),y.forEach(([Vt,ct,gt],At)=>{W.compose(D.set(Vt,ct,gt),k,X),g.forEach(Ct=>Ct.setMatrixAt(At,W))}),g.forEach(Vt=>{Vt.instanceMatrix.needsUpdate=!0}),w.position.x=-ft*.4},ucu(Z){return a.updateMatrixWorld(!0),T.localToWorld(Z.set(I+.08,0,0))},mili(Z){return a.updateMatrixWorld(!0),T.getWorldPosition(Z)},mkUcu(Z){return z.localToWorld(Z.set(.8,0,0))},rkUcu(Z){return T.localToWorld(Z.set(1.6,E,0))},hvUcu(Z){return o.localToWorld(Z.set(-2.4,2,0))},at(){Wn(a),Wn(N),h&&(h.map.dispose(),h.dispose())}};return lt.guncelle(0,0),lt}var i0={};Ph.forEach((n,t)=>{[["fz",.4,2.8],["kf",.13,.85]].forEach(([e,i,r])=>{i0[e+t]=()=>{let s=new Mt,a=new Mt;return n0(a,Sg(t),i,r),a.rotation.y=pn/2,s.add(a),ge(s)}})});var fb=Kt(3817800,{roughness:.5,metalness:.25}),db=Kt(5860165,{roughness:.6}),s0=Kt(12083502,{roughness:.6}),Tg=Kt(2372412,{roughness:.2,metalness:.3}),r0=Kt(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),pb=new Ci({color:2764595});function mb(n,t){let e=new Mt,i=new Mt,r=[],s=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?db:fb,l=null;S(i,ut(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),S(i,ut(.26,.1,.46,.04),H.celik,0,.13,.04),S(i,ut(.3,.13,.16,.05),Tg,0,.02,-.4),S(i,ut(.05,.05,.1,.01),H.stop,0,.06,.42),S(i,rt(.012,.012,.3,6),H.siyah,.09,.28,.2);for(let c=0;c<s;c++){let u=(c+.5)*Math.PI*2/s,d=Math.sin(u)*a,f=Math.cos(u)*a;S(i,ut(.07,.06,a,.02),c%2?H.siyah:o,d/2,.03,f/2,0,u,0),S(i,rt(.055,.075,.16,12),H.celik,d,.08,f),S(i,rt(.078,.078,.03,12),c%2?s0:H.koyu,d,.02,f);let h=new Mt;S(h,new Is(.33,22),H.pervane,0,0,0,-Math.PI/2),S(h,ut(.6,.012,.05,.005),pb),S(h,rt(.03,.03,.05,8),H.krom),h.position.set(d,.19,f),h.userData.y=c%2?1:-1,e.add(h),r.push(h)}if([-1,1].forEach(c=>{S(i,rt(.018,.018,.26,6),H.siyah,c*.2,-.2,-.16,0,0,c*.3),S(i,rt(.018,.018,.26,6),H.siyah,c*.2,-.2,.18,0,0,c*.3),S(i,rt(.02,.02,.62,6),H.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")S(i,ut(.24,.1,.3,.03),H.koyu,0,-.14,0),l=a0(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(S(i,rt(.035,.035,.5,10),H.celik,.12,-.13,-.28,Math.PI/2),S(i,ut(.14,.12,.26,.03),H.koyu,.12,-.12,-.02),S(i,new dn(.085,14,10),Tg,-.11,-.13,-.3),t){S(i,ut(.18,.13,.34,.04),H.beyaz,0,.24,-.1),S(i,rt(.045,.06,.24,14),H.koyu,0,.24,-.36,-Math.PI/2),S(i,rt(.034,.034,.03,12),r0,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)S(i,rt(.075,.075,.03,14),r0,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>S(i,ut(.03,.16,.2,.01),H.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>S(i,ut(.26,.02,.18,.01),r0,c*.3,.1,.2,0,0,c*.25))}return e.add(ge(i)),e.traverse(c=>{c.isMesh&&c.material!==H.pervane&&(c.castShadow=!0)}),{g:e,perv:r,bomba:l}}function a0(){let n=new Mt;return S(n,new dn(.2,16,12).scale(1,1.25,1),H.koyu),S(n,rt(.205,.205,.05,16),s0,0,.02,0),S(n,rt(.05,.12,.16,10),H.celik,0,.27,0),[0,1].forEach(t=>S(n,ut(t?.02:.3,.14,t?.3:.02,.005),s0,0,.33,0)),ge(n)}var Or=Math.sin,Ag=(n,t)=>Math.max(-t,Math.min(t,n));function wg(n){let t={},e=new Tn({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new ne(new An(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),r=new ne(i.geometry,new Tn({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,r.scale.set(.4,.4,1),i.add(r),n.add(i);let s=qe(0,0,0),a=qe(0,0,0);function o(p,y){[["sl",p>=0,p],["bd",!!y,0]].forEach(([g,m,_])=>{let T=t[g];if(T&&(!m||T.lz!==_)&&(T.g.parent&&T.g.parent.remove(T.g),T.g.traverse(b=>{b.isMesh&&b.geometry.dispose()}),delete t[g]),m&&!t[g]){let b=mb(g,Math.max(0,_));t[g]=Object.assign(b,{t:g,lz:_,p:qe(0,0,0),v:qe(0,0,0),a:qe(0,0,0),y:0,rx:0,rz:0,faz:g==="sl"?0:2.4}),b.bomba&&(b.bomba.visible=!0),n.add(b.g)}})}let l=p=>{Object.values(t).forEach(y=>{y.g.parent!==p&&p.add(y.g)})};function c(p,y,g){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*y*13})}function u(p,y,g){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(_=>{let T=_.t==="sl"?-1:1;_.g.position.set(T*(m.en+.75),m.tepe*.8+.5+Or(y*1.3+_.faz)*.12,_.t==="sl"?-.6:.9),_.g.rotation.set(Or(y*.9+_.faz)*.05,T*.12+Or(y*.5)*.1,Or(y*1.1+_.faz)*.05),_.g.scale.setScalar(1.05),c(_,g||.016)})}function d(p,y,g,m){p.p.set(y,g,m),p.v.set(0,0,0)}function f(p,y,g,m,_,T,b){l(n);let I=T+p.faz*3;s.set(y.x+Or(I*1.1)*.22+Or(I*2.3)*.08+(b||0)*.25,y.y+Or(I*1.7)*.14,y.z+Or(I*.9+1)*.2).sub(p.p);let w=s.length(),x=Math.min(w*2.6,m);s.multiplyScalar(w>.001?x/w:0).sub(p.v).multiplyScalar(3.4);let E=s.length();E>16&&s.multiplyScalar(16/E),p.a.lerp(s,1-Math.exp(-_*9)),p.v.addScaledVector(p.a,_),p.p.addScaledVector(p.v,_);let z=Math.atan2(-(g.x-p.p.x),-(g.z-p.p.z))-p.y;z=Math.atan2(Or(z),Math.cos(z));let W=z*(1-Math.exp(-_*4));p.y+=W;let k=Or(p.y),L=Math.cos(p.y),D=-(p.a.x*k+p.a.z*L),X=-(p.v.x*k+p.v.z*L),Y=p.a.x*L-p.a.z*k,N=p.v.x*L-p.v.z*k;return p.rx+=(Ag(-D*.034-X*.026,.62)-p.rx)*(1-Math.exp(-_*7)),p.rz+=(Ag(-Y*.034-N*.026-(b||0)*.08,.6)-p.rz)*(1-Math.exp(-_*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,_),w}function h(p,y,g,m,_){if(i.visible=_>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-y,a.y*2-g,a.z*2-m);let T=Math.hypot(y-a.x,g-a.y,m-a.z),b=.8+(p.lz||1)*.3;i.scale.set(b,b,T),e.opacity=.5*_,r.material.opacity=.6*_}return{L:t,kur:o,bag:l,evde:u,birak:d,uc:f,lazer:h,lazerKapa:()=>{i.visible=!1},namlu:(p,y)=>y.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var gb=[Kt(7241612,{roughness:.55,metalness:.25}),Kt(9071429,{roughness:.75}),Kt(6190432,{roughness:.6,metalness:.15})],xb=Kt(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),o0={};function yb(n,t){let e=n+"|"+t;if(o0[e])return o0[e];let i=gb[n%3],r=new Mt,s=new Mt,a=new Mt;return[-1,1].forEach(o=>{S(r,ut(.36,.5,1.7,.16),H.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{S(r,rt(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),S(r,rt(.07,.07,.42,10),H.celik,o*.62,.27,l,0,0,Math.PI/2)})}),S(r,ut(.95,.3,1.3,.06),H.koyu,0,.45,0),S(r,rt(.2,.26,.3,14),H.celik,0,.7,0),S(s,ut(1.35,1.25,.85,.1),i,0,1.45,-.55),S(s,ut(1.42,.12,.92,.03),H.koyu,0,2.02,-.55),S(s,ut(1.42,.12,.92,.03),H.koyu,0,.92,-.55),[-1,1].forEach(o=>{S(s,rt(.2,.2,.2,14),H.celik,o*.78,1.78,-.55,0,0,Math.PI/2),S(s,rt(.05,.05,.6,8),H.koyu,o*.42,1.75,-1.05)}),S(s,rt(.13,.16,.18,12),H.celik,0,2.15,-.55),S(s,ut(.86,.6,.66,.1),i,0,2.52,-.52),S(s,ut(.7,.24,.06,.03),H.siyah,0,2.58,-.18),[-1,1].forEach(o=>{S(s,rt(.085,.085,.05,16),xb,o*.18,2.58,-.14,Math.PI/2),S(s,ut(.08,.26,.26,.03),H.koyu,o*.47,2.52,-.52)}),S(s,rt(.018,.018,.42,6),H.siyah,.26,3,-.6),S(s,new dn(.06,10,8),H.kirmizi,.26,3.22,-.6),S(s,ut(.36,.05,.04,.01),H.celik,0,2.33,-.18),S(s,ut(.2,.86,.24,.05),i,-.86,1.38,-.5),S(s,Ve(Xe([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),H.celik,-.86,.86,-.5),t?(S(a,ut(.26,.26,.5,.06),i,0,0,0),S(a,rt(.17,.2,.9,16),H.celik,0,0,.6,Math.PI/2),S(a,rt(.22,.22,.12,16),H.koyu,0,0,1,Math.PI/2),S(a,rt(.15,.15,.13,14),H.siyah,0,0,1,Math.PI/2),S(a,new dn(.24,14,10),H.pirinc,0,.26,.05)):(S(a,ut(.2,.2,.86,.05),i,0,0,.3),S(a,rt(.1,.1,.24,12),H.celik,0,0,.78)),o0[e]={alt:ge(r),ust:ge(s),kol:ge(a)}}function Fl(n,t){let e=yb(n,t),i=new Mt,r=e.alt.clone(),s=e.ust.clone(),a=e.kol.clone();return a.position.set(.9,1.76,-.55),s.add(a),i.add(r,s),{g:i,alt:r,ust:s,kol:a}}function Bl(){let n=new ne(new rr(.95,1.25,36).rotateX(-Math.PI/2),new Tn({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var Hr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Rg(n,t,e){let i=new Nr,r=new Gn(42,1,.3,200);i.environment=e,i.environmentIntensity=.42;let s=new Ls(16777215,8091498,1.35),a=new Ns(16773852,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),a.shadow.normalBias=.05,i.add(s,a,a.target);let o=Ii(64,64,w=>{let x=w.createRadialGradient(32,32,2,32,32,31);x.addColorStop(0,"rgba(255,255,255,.95)"),x.addColorStop(.5,"rgba(255,255,255,.5)"),x.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=x,w.fillRect(0,0,64,64)}),l=[];for(let w=0;w<40;w++){let x=new ia(new Rs({map:o,transparent:!0,opacity:0,depthWrite:!1}));x.visible=!1,i.add(x),l.push({m:x,t:9})}let c=0,u=(w,x,E,F,z,W=0,k=.5,L=0)=>{let D=l[c++%40];Object.assign(D,{t:0,r:F,vx:W,vy:k,vz:L}),D.m.material.color.set(z),D.m.position.set(w,x,E),D.m.visible=!0},d=null,f=Kt(16777215,{roughness:1,vertexColors:!0}),h=Kt(8017974,{roughness:.95}),p=Kt(13213802,{roughness:.9}),y=Kt(8225414,{roughness:1,flatShading:!0});function g(w,x,E,F){S(w,rt(.14,.2,1,8),h,x,.5,E),[0,1,2].forEach(z=>S(w,new Mn(1.5-z*.38,1.6,9),F?m[1]:m[0],x,1.5+z*.95,E))}let m=[Kt(5204803,{roughness:1,flatShading:!0}),Kt(12175564,{roughness:1,flatShading:!0})];function _(w,x,E,F){I();let z=w==="kp"||w==="t1",W=w==="t2",k=n.rng(x*31+w.charCodeAt(0)*7),L=new Mt,D=E.olcu;i.add(L);let X=z?12898520:W?14529416:11122877;i.background=new ee(X),i.fog=new ws(X,26,95);let Y=w==="kp"?gt=>1.25*Math.exp(-((gt+15)**2)/14):()=>0,N=new Nn(130,150,40,150).rotateX(-Math.PI/2).translate(0,0,-45),et=N.attributes.position,q=new Float32Array(et.count*3),lt=new ee(z?13030106:W?12947292:7635021),Z=new ee(z?11715020:W?11763021:6648127),ft=new ee;for(let gt=0;gt<et.count;gt++){let At=et.getX(gt),Ct=et.getZ(gt);et.setY(gt,Y(Ct)+Hr(12,45,Math.abs(At))*5),ft.copy(lt).lerp(Z,.5+.5*Math.sin(At*.31+Ct*.17)*Math.sin(At*.07-Ct*.23)),q.set([ft.r,ft.g,ft.b],gt*3)}N.setAttribute("color",new Fn(q,3)),N.computeVertexNormals();let Vt=new ne(N,f);Vt.receiveShadow=!0,L.add(Vt);let ct=new Mt;for(let gt=0;gt<26;gt++){let At=(gt%2?1:-1)*(9+k()*16),Ct=12-gt*4+k()*3;if(W||k()<.25){let _t=S(ct,new ir(.6+k()*.9,0),y,At,.3,Ct,k()*3,k()*3,0);_t.scale.y=.7}else g(ct,At,Ct,z)}if(L.add(ge(ct)),d={tur:w,as:x,T:E,q:L,t:0,yol:0,v:0,ses:F,tepe:Y,sure:5.8,es:E.kok.parent,is:0,kar:z,n:0,x:0},i.add(E.kok),E.kule.rotation.y=0,E.namlu.rotation.z=.1,w==="db"){d.kut=[];for(let gt=0;gt<2+x;gt++){let At=new Mt,Ct=.36+k()*.12,_t=4.6+k()*1.6;S(At,rt(Ct,Ct,_t,14),h,0,0,0,0,0,Math.PI/2),[-1,1].forEach(Zt=>S(At,rt(Ct*.9,Ct*.9,.03,14),p,Zt*_t/2,0,0,0,0,Math.PI/2));let bt=ge(At);bt.position.set((k()-.5)*.8,Ct,-D.L/2-6-gt*2.4),L.add(bt),d.kut.push({m:bt,r:Ct})}}if(w==="zh"){let gt=Fl(1,1);gt.g.position.set(-3.5,0,-15),gt.g.rotation.y=-.2,L.add(gt.g),d.rb=gt,d.top=[]}if(w==="pj"){d.hd=[-.42,0,.42].map((At,Ct)=>{let _t=new Mt;S(_t,rt(.9,.9,.12,24),H.beyaz,0,1.7,0,Math.PI/2),S(_t,rt(.6,.6,.13,24),H.kirmizi,0,1.7,.01,Math.PI/2),S(_t,rt(.27,.27,.14,20),H.beyaz,0,1.7,.02,Math.PI/2),S(_t,_e(.14,1.6,.1),h,0,.8,-.05);let bt=ge(_t),Zt=15+Ct*1.5;return bt.position.set(-Math.sin(At)*Zt,-3,-Math.cos(At)*Zt),L.add(bt),{m:bt,a:At,g:0}});let gt=new An(.12,1.5+x*.35,15,24,1,!0).translate(0,-7.5,0).rotateX(Math.PI/2);d.isin=new ne(gt,new Tn({color:16774095,transparent:!0,opacity:.2,depthWrite:!1,side:pi})),d.isin.position.set(E.olcu.L*.1,0,0),L.add(d.isin)}w==="rd"&&(d.hd=[[-5,-9],[4.5,-12],[-1,-16]].slice(0,x).map(([gt,At])=>{let Ct=S(L,new ir(1.7,0),y,gt,.8,At);Ct.scale.set(1.2,.8,.8),Ct.castShadow=!0;let _t=Fl(gt>0?2:0,0);_t.g.position.set(gt,0,At-1.6),L.add(_t.g);let bt=S(L,new Mn(.34,.7,4).rotateX(Math.PI),Kt(14263083),gt,5,At-1.6);return bt.scale.setScalar(.001),{o:bt,u:Math.hypot(gt,At),g:0}}),d.hlk=new ne(new rr(.94,1,64).rotateX(-Math.PI/2),new Tn({color:5148579,transparent:!0,opacity:.55,depthWrite:!1})),d.hlk.position.y=.08,L.add(d.hlk),d.sure=5.4),w[0]==="t"&&(d.yol=-11,d.sure=6.6),w==="mt"&&(d.sure=5.2)}function T(w){if(!d)return!0;let x=d,E=x.T,F=E.olcu;x.t+=w;let z=x.t,W=x.tur[0]==="t",k=x.tur==="db"?2.7:x.tur==="kp"?3.9:x.tur==="mt"?1.2+Hr(.6,3,z)*(6+x.as*1.6):W?Math.min(6,Math.max(0,-x.yol)*1.6):0;x.v+=(k-x.v)*(1-Math.exp(-w*3)),x.yol+=x.v*w;let L=-x.yol,D=F.L*.4,X=x.tepe(L-D),Y=x.tepe(L+D);if(E.kok.position.set(0,Math.max((X+Y)/2,x.tepe(L)-.05),L),E.kok.rotation.set(Math.atan2(X-Y,2*D),0,0),(x.is-=w)<0&&x.v>.6){x.is=.09;let N=x.kar?15134193:11115650;[-1,1].forEach(et=>u(et*F.en*.82,.3+Y,L+F.L*.5,.35+x.v*.05,N,et*.4,.5+x.v*.08,1)),x.tur==="mt"&&[-1,1].forEach(et=>u(et*F.en*.6,F.yuk*.78,L+F.L*.52,.3,8750986,0,1.2,1.2))}if(x.tur==="db"){let et=L-F.bic-.1;x.kut.forEach(q=>{let lt=q.m,Z=et-q.r;lt.position.z>Z&&(lt.rotation.x-=(lt.position.z-Z)/q.r,q.deg||(q.deg=1,x.ses("tik"),u(lt.position.x,.4,lt.position.z,.8,11115650)),lt.position.z=Z),q.deg&&(et=lt.position.z-q.r)})}if(x.tur==="zh"){if(x.rb.kol.rotation.x=-(.2+.8*Math.max(0,Math.sin((z-.2)*3.3))),x.n<3&&z>.9+x.n*1.25){let N=S(x.q,new dn(.42,16,12),Kt(10127978),-3.2,2.6,-14.4);N.castShadow=!0;let et=(x.n-1)*.5,q=F.yuk*.55,lt=L-F.L*.5,Z=.95;x.top.push({m:N,vx:(et+3.2)/Z,vy:(q-2.6)/Z+4.9*Z,vz:(lt+14.4)/Z,S:Z}),x.n++,x.ses("havan")}x.top.forEach(N=>{N.vy-=9.8*w,N.m.position.x+=N.vx*w,N.m.position.y+=N.vy*w,N.m.position.z+=N.vz*w,(N.S-=w)<=0&&!N.s&&(N.s=1,N.vz*=-.42,N.vx=-N.vx*.6-1.5,N.vy=4.5,x.ses("celik"),u(N.m.position.x,N.m.position.y,N.m.position.z,.5,12104872)),N.m.position.y<.42&&N.s&&(N.m.position.y=.42,N.vy=Math.abs(N.vy)*.45,N.vx*=.8,N.vz*=.8)})}if(x.tur==="pj"){let N=-.62+Hr(.4,4.6,z)*1.24;E.kule.rotation.y=N,x.isin.position.set(0,F.yuk+.35,-.6),x.isin.rotation.set(-.1,N,0),x.hd.forEach(et=>{N>et.a-.1&&!et.s&&(et.s=1,x.ses("tam")),et.g+=((et.s?1:0)-et.g)*(1-Math.exp(-w*4)),et.m.position.y=-3+3*et.g,et.m.rotation.y=et.a})}if(x.tur==="rd"){let N=Hr(.4,3.8,z)*21;x.hlk.scale.set(N+.01,1,N+.01),x.hlk.material.opacity=.55*(1-Hr(15,21,N)),x.hd.forEach(et=>{N>et.u&&!et.s&&(et.s=1,x.ses("tam")),et.g+=((et.s?1:0)-et.g)*(1-Math.exp(-w*5)),et.o.scale.setScalar(Math.max(.001,et.g)),et.o.position.y=3.6+Math.sin(z*2)*.12,et.o.rotation.y=z})}if(W){if(E.kule.rotation.y=Math.sin(Hr(2,5.4,z)*Math.PI*2)*.5,E.namlu.rotation.z=.08+Hr(2.2,4.2,z)*.3-Hr(4.6,5.6,z)*.2,z>4.3&&!x.ates){x.ates=1,x.gr=.32;let N=E.ucu(qe(0,0,0));for(let et=0;et<5;et++)u(N.x,N.y,N.z-et*.3,.45+et*.1,12171700,0,.5,-2-et);x.ses("top")}x.gr=(x.gr||0)*Math.exp(-w*9)}return E.guncelle(x.yol,x.gr||0,z),l.forEach(N=>{if(!N.m.visible)return;if(N.t+=w,N.t>1.5){N.m.visible=!1;return}N.m.position.x+=N.vx*w,N.m.position.y+=N.vy*w,N.m.position.z+=N.vz*w;let et=N.t/1.5;N.m.scale.setScalar(N.r*(1.6+et*3.4)),N.m.material.opacity=.6*Math.min(1,N.t*5)*(1-et)}),z>x.sure}function b(w,x){if(!d)return;let E=d,F=E.T.olcu,z=-E.yol,W=w<x?1.55:1,L=(6.5+F.L*.95)*W;r.aspect=w/x,r.updateProjectionMatrix();let D=-.72,X=F.yuk*1.05+1.2,Y=z,N=z-1.2,et=F.yuk*.5;E.tur==="pj"||E.tur==="rd"?(D=Math.PI-.5,X=F.yuk*1.9+1.5,N=z-6,et=1):E.tur==="zh"?(D=-1.35,X=F.yuk+1.4,N=z-1.6,L*=1.12):E.tur==="mt"?(D=2.45-Hr(0,5,E.t)*.75,N=z+.6,et=F.yuk*.6):E.tur[0]==="t"?(D=-.9+Hr(1,6.4,E.t)*1.7,Y=N=Math.min(z,3)*.6,X=F.yuk*.9+1,et=F.yuk*.62):D=-.82+E.t*.03,r.position.set(Math.sin(D)*L,X,Y-Math.cos(D)*L),r.lookAt(0,et,N),a.target.position.set(0,0,z-3),a.position.set(-9,17,z-12),t.render(i,r)}function I(){if(!d)return;let w=d;d=null,l.forEach(x=>{x.m.visible=!1}),i.remove(w.T.kok),w.T.kok.position.set(0,0,0),w.T.kok.rotation.set(0,0,0),w.es&&w.es.add(w.T.kok),Wn(w.q)}return{basla:_,adim:T,ciz:b,bitir:I}}var Cg=(n,t)=>t.fk?Eg(n,t):Mg(n,t),yr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function li(n){return go(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new ee(e),r=t.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return t.setAttribute("color",new Fn(s,3)),t}))}var vb=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function Ig(n,t){let e=new Th({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=oa,e.toneMapping=El,e.toneMappingExposure=.86;let i=new Nr,r=new Gn(44,1,.5,420),s=new Gn(44,1,.5,420),a=new po(e),o=a.fromScene(new Ch,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new Ls(16777215,8947848,1.2),c=new Ns(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new ws(16777215,40,190);let u=new Ci({vertexColors:!0,flatShading:!0}),d=new Ci({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],h=0,p=0,y=0,g=1,m=1;function _(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[h])),e.setSize(g,m,!1),c.castShadow=h<4}function T(v){if(p++,y+=v,p<80)return;let A=y/p;p=0,y=0,A>.026&&h<f.length-1&&(h++,_())}let b=null;function I(v,A){g=v,m=A,b&&b(),[r,s].forEach(P=>{P.aspect=v/A,P.fov=v>=A?50:57,P.updateProjectionMatrix()}),_()}function w(v,A){let P=t.rng(A);return Ii(256,256,U=>{for(let O=0;O<4;O++){U.fillStyle=v[Math.floor(P()*3)],U.fillRect(0,O*64,256,64),U.strokeStyle="rgba(80,48,18,.3)",U.lineWidth=2;for(let nt=0;nt<5;nt++){let it=O*64+6+P()*52,St=P()*8-4;U.beginPath(),U.moveTo(0,it),U.bezierCurveTo(80,it+St,170,it-St,256,it),U.stroke()}U.fillStyle="rgba(66,38,14,.75)",U.fillRect(0,O*64,256,3),U.beginPath(),U.arc(12,O*64+32,3.4,0,7),U.arc(244,O*64+32,3.4,0,7),U.fill()}},!0)}let x={a:Kt(16777215,{map:w(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Kt(16777215,{map:w(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Kt(16777215,{map:w(["#80552C","#744A25","#8C6034"],13),roughness:.9})};x.a.userData.kutuUv=x.b.userData.kutuUv=x.k.userData.kutuUv=.42;let E=Kt(5857642,{roughness:.5,metalness:.4}),F=Kt(2365197,{roughness:1}),z=Kt(14997176,{roughness:.95,side:pi}),W=Kt(13482894,{roughness:1}),k=Kt(8226445,{roughness:.4,metalness:.5}),L=[];function D(v){let A=0;for(let P of L){let U=(v-P.z)/P.w;if(U>-.5&&U<.5){let O=Math.cos(U*Math.PI);A+=P.h*O*O}}return A}let X=v=>1-yr(26,62,v),Y=null,N=null,et=null,q=null,lt=0,Z=new ne(new dn(330,24,16),new Tn({side:Qn,fog:!1,depthWrite:!1}));Z.renderOrder=-2,i.add(Z);function ft(v,A,P,U){let O=new Ri(v,A,Math.max(1,P.length)),nt=new In;return O.count=P.length,P.forEach((it,St)=>{nt.position.set(it[0],it[1],it[2]),nt.rotation.set(0,it[4]||0,0),nt.scale.setScalar(it[3]),it[5]&&(nt.scale.y*=it[5]),nt.updateMatrix(),O.setMatrixAt(St,nt.matrix)}),O.castShadow=!!U,O.receiveShadow=!!U,O.frustumCulled=!1,Y.add(O),O}function Vt(v,A,P,U,O){L=U||[],Y&&([Y,N].forEach(Nt=>Nt.traverse(te=>{te.userData.tekD&&(te.material.map.dispose(),te.material.dispose())})),Wn(Y),Wn(N),!re.length&&Object.keys(Gt).length>48&&Object.keys(Gt).forEach(Nt=>{Gt[Nt].map.dispose(),Gt[Nt].dispose(),delete Gt[Nt]})),et=vb[v];let nt=et,it=t.rng(A*313+7);Y=new Mt,N=new Mt,i.add(Y,N),lt=P,i.fog.color.set(nt.sis),i.fog.near=45,i.fog.far=nt.bitki==="us"||nt.bitki==="volkan"?210:230,l.color.set(nt.goge[0]),l.groundColor.set(nt.goge[1]),l.intensity=nt.goge[2],c.color.set(nt.gunes[0]),c.intensity=nt.gunes[1],Z.material.map&&Z.material.map.dispose();let St="#"+new ee(nt.sis).getHexString();Z.material.map=Ii(512,512,(Nt,te,Ae)=>{let Fe=Nt.createLinearGradient(0,0,0,Ae);if(Fe.addColorStop(0,nt.gok[0]),Fe.addColorStop(.3,nt.gok[0]),Fe.addColorStop(.42,nt.gok[1]),Fe.addColorStop(.495,nt.gok[2]),Fe.addColorStop(.51,St),Fe.addColorStop(1,St),Nt.fillStyle=Fe,Nt.fillRect(0,0,te,Ae),nt.bitki==="us"){Nt.fillStyle="rgba(215,226,242,.75)";for(let ri=0;ri<190;ri++)Nt.beginPath(),Nt.arc(it()*te,Ae*(.1+it()*.36),.35+it()*.5,0,7),Nt.fill()}}),Z.material.needsUpdate=!0;let Lt=34,Yt=-(P+190),me=new Nn(200,Lt-Yt,66,Math.round((Lt-Yt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Lt+Yt)/2),le=me.attributes.position,ze=new Float32Array(le.count*3),we=nt.yer.map(Nt=>new ee(Nt)),ke=new ee(nt.yol),mn=new ee;for(let Nt=0;Nt<le.count;Nt++){let te=le.getX(Nt),Ae=le.getZ(Nt),Fe=Math.abs(te),ri=Math.sin(te*.19+Ae*.11)+Math.sin(te*.07-Ae*.17+2)*1.2,_n=yr(13,40,Fe)*(2.4+ri*1.7)+Math.max(0,Fe-38)*.16+(Fe>4?Math.sin(te*.9+Ae*.7)*.05:0)+D(Ae)*X(Fe);le.setY(Nt,_n),mn.copy(we[0]).lerp(we[1],yr(-1,1.6,ri)).lerp(we[2],yr(.55,1,Math.sin(te*.37-Ae*.29))*.6),mn.lerp(ke,(1-yr(2.6,5.2,Fe))*.85),ze.set([mn.r,mn.g,mn.b],Nt*3)}me.setAttribute("color",new Fn(ze,3)),me.computeVertexNormals();let He=new ne(me,new Ci({vertexColors:!0}));He.receiveShadow=!0,Y.add(He);let On=Nt=>{let te=new Nn(.62,Lt-Yt,1,Math.round((Lt-Yt)/1.6)).rotateX(-Math.PI/2).translate(Nt,.02,(Lt+Yt)/2),Ae=te.attributes.position;for(let Fe=0;Fe<Ae.count;Fe++)Ae.setY(Fe,Ae.getY(Fe)+D(Ae.getZ(Fe)));return te.computeVertexNormals(),te},zi=[];[-1.05,1.05].forEach(Nt=>zi.push([On(Nt),ke.clone().multiplyScalar(.84)]));let yi=new ne(li(zi),u);yi.receiveShadow=!0,Y.add(yi);let $r=(Nt,te)=>{let Ae=Math.abs(Nt),Fe=Math.sin(Nt*.19+te*.11)+Math.sin(Nt*.07-te*.17+2)*1.2;return yr(13,40,Ae)*(2.4+Fe*1.7)+Math.max(0,Ae-38)*.16+D(te)*X(Ae)},Cr=[],Ms=[],Q0=[],bf=()=>it()<.5?-1:1;for(let Nt=Lt-14;Nt>Yt+20;Nt-=2.1){let te=bf()*(17+it()*it()*62);Cr.push([te,$r(te,Nt)-.1,Nt,.9+it()*.9,it()*6])}for(let Nt=Lt-10;Nt>Yt+20;Nt-=5.5){let te=bf()*(16.5+it()*40);Ms.push([te,$r(te,Nt)-.2,Nt+it()*3,.8+it()*1.1,it()*6])}for(let Nt=Lt;Nt>Yt+30;Nt-=1.5){let te=bf()*(4.6+it()*13);Q0.push([te,$r(te,Nt),Nt,.12+it()*.22,it()*6,.7])}let Do=(Nt,te)=>li([[new ir(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Nt],[new ir(.8,0).translate(1.2,.35,.4),te]]),tp=(Nt,te,Ae)=>li([[rt(.18,.26,1.2,7).translate(0,.6,0),Ae?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Fe=>[[new Mn(1.7-Fe*.36,1.9,8).translate(0,1.9+Fe*1,0),Fe%2?Nt:te],...Ae?[[new Mn(1.2-Fe*.26,1.34,8).translate(0,2.2+Fe*1,0),"#BFCDD4"]]:[]])]),ly=(Nt,te)=>li([0,1,2,3].map(Ae=>[rt(2.3-Ae*.35,2.7-Ae*.35,1.8,7).rotateY(Ae).translate(Math.sin(Ae)*.25,.9+Ae*1.75,0),Ae%2?Nt:te]).concat([[rt(2,1.5,.9,7).translate(.2,7.6,0),Nt]])),Ir=nt.bitki;if(Ir==="cam"&&(ft(tp("#3d5234","#33472d"),u,Cr),ft(Do("#7c8078","#6d716a"),u,Ms)),Ir==="kar"&&(ft(tp("#94a9a8","#8b9f9f",!0),u,Cr),ft(Do("#b9c6cf","#abb9c4"),u,Ms)),Ir==="kanyon"&&(ft(ly("#a35c3e","#b56d48"),u,Ms.map(Nt=>[Nt[0]*1.35,Nt[1]-.4,Nt[2],Nt[3],Nt[4]])),ft(Do("#a8623f","#8f5236"),u,Cr.filter((Nt,te)=>te%2)),ft(li([[new nr(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Nt=>[[new nr(.17,.5,3,7).rotateZ(Math.PI/2).translate(Nt*.5,1.2+Nt*.25,0),"#577246"],[new nr(.17,.7,3,7).translate(Nt*.82,1.65+Nt*.25,0),"#5e7a4c"]])]),u,Cr.filter((Nt,te)=>te%2===0))),Ir==="volkan"&&(ft(li([[new Mn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new Mn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),u,Cr.filter((Nt,te)=>te%2)),ft(Do("#4a3a3b","#3d2f31"),u,Ms),ft(li([[new An(1.5,1.7,.1,9),"#a8482b"],[new An(.95,1,.13,8),"#c9683a"]]),new Tn({vertexColors:!0}),Ms.map((Nt,te)=>[Math.sign(Nt[0])*(15+te*7%9),$r(15+te*7%9,Nt[2])+.22,Nt[2]-4,1,0]).filter((Nt,te)=>te%2))),Ir==="us"){let Nt=li([[_e(6,3.4,5,0,1.7,0),"#3c4b57"],[new An(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[_e(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),te=li([...[-1,1].flatMap(_n=>[-1,1].map(js=>[rt(.1,.12,6,6).translate(_n*.9,3,js*.9),"#46535e"])),[_e(2.6,.2,2.6,0,6,0),"#46535e"],[_e(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[_e(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),Ae=li([[_e(.12,1.7,.12,-1.6,.85,0),"#53616b"],[_e(3.2,.09,.06,0,1.45,0),"#5b6973"],[_e(3.2,.09,.06,0,.8,0),"#5b6973"]]),Fe=Ms.filter((_n,js)=>js%3===0).map(_n=>[Math.sign(_n[0])*(24+Math.abs(_n[0])*.5),.4+$r(24+Math.abs(_n[0])*.5,_n[2])*.6,_n[2],1,0]);ft(Nt,u,Fe),ft(new Nn(1.5,.7).translate(1.9,2.6,2.56),new Tn({color:12560744}),Fe),ft(te,u,Ms.filter((_n,js)=>js%3===1));let ri=[];for(let _n=Lt;_n>Yt+20;_n-=3.2)ri.push([-15.5,.2,_n,1,Math.PI/2],[15.5,.2,_n,1,Math.PI/2]);ft(Ae,u,ri),ft(Do("#4a5a5e","#3e4c52"),u,Cr.filter((_n,js)=>js%3===0))}ft(new ir(1,0),new Ci({color:new ee(nt.yer[1]).lerp(new ee(9079430),.35),flatShading:!0}),Q0),ay(A,P,$r,O);let Lo=[],cy=new ee(nt.sis);for(let Nt=0;Nt<46;Nt++){let te=-2.9+5.8*(Nt+it()*.7)/46,Ae=215+it()*60,Fe=20+it()*34*(.45+Math.min(1,Math.abs(te)*1.5)),ri=new ee(nt.dag[Nt%2]).lerp(cy,(Ae-215)/110+.12),_n=Ir==="kanyon"?new An(15+it()*9,24+it()*10,Fe*.8,7):new Mn(26+it()*24,Fe,7,3);_n.rotateY(it()*6).translate(Math.sin(te)*Ae,Fe*.36-3,-Math.cos(te)*Ae),Lo.push([_n,ri]),Ir==="kar"&&Lo.push([new Mn(9+it()*5,Fe*.3,7).translate(Math.sin(te)*(Ae-1),Fe*.76-2,-Math.cos(te)*(Ae-1)),"#d9e3e9"])}Ir==="volkan"&&(Lo.push([new An(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new An(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Nt,te])=>{for(let Ae=0;Ae<7*te;Ae++){let Fe=13+Ae*6.63,ri=70-Ae*9.4,_n=Nt+Math.sin(Ae*1.7)*.07;Lo.push([_e(2.6+Ae*.35,12.4,2.6).rotateX(-.62).rotateY(-_n).translate(52+Math.sin(-_n)*Fe*.97,ri,-205+Math.cos(_n)*Fe*.97),Ae%2?"#b9552f":"#c26238"])}}));let uy=new ne(li(Lo),new Ci({vertexColors:!0,flatShading:!0,fog:!1}));if(N.add(uy),Ir==="us"){let Nt=new ne(new Is(15,40),new Tn({fog:!1,map:Ii(256,256,te=>{te.fillStyle="#cdd7e2",te.fillRect(0,0,256,256),te.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(Ae=>{te.beginPath(),te.arc(...Ae,0,7),te.fill()})})}));Nt.userData.tekD=1,Nt.position.set(74,96,-260),Nt.lookAt(0,0,0),N.add(Nt)}let ep=[];for(let Nt=0;Nt<13;Nt++){let te=-2.4+4.8*it(),Ae=235,Fe=62+it()*60,ri=3.4+it()*3.4;for(let _n=0;_n<5;_n++)ep.push([new xl(1,2).scale(ri*(1.7+it()),ri*(.55+it()*.3),ri).translate(Math.sin(te)*Ae+(_n-2)*ri*1.5,Fe+it()*ri*.6,-Math.cos(te)*Ae),"#ffffff"])}let hy=new ne(li(ep),new Ci({color:new ee(nt.gok[1]).lerp(new ee(16777215),Ir==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new ee(nt.gok[1]).multiplyScalar(.25)}));N.add(hy),[Y,N].forEach(Nt=>Nt.traverse(te=>{te!==Nt&&(te.updateMatrix(),te.matrixAutoUpdate=!1)})),gt.count=0,At.length=0,yt.forEach(Nt=>{Nt.visible=!1}),fe()}let ct=170,gt=new Ri(new $n(1,1,1),Kt(16777215,{roughness:.85}),ct),At=[],Ct=new In,_t=new ee;for(let v=0;v<ct;v++)gt.setColorAt(v,_t.set(16777215));gt.count=0,gt.frustumCulled=!1,gt.castShadow=!0,i.add(gt);let bt=["#B9854C","#A97540","#C29158","#8a5a2c"],Zt=Math.random;function ie(v,A,P,U,O,nt,it=1){$e.on&&(nt=Math.ceil(nt*.4),U*=.75);for(let St=0;St<nt;St++){let Lt=Zt()*6.28,Yt=Zt()*U*.8;At.push({x:v+Math.cos(Lt)*Yt,y:A+Math.sin(Lt)*Yt,z:P+Zt()*.2,vx:(Math.cos(Lt)*2.6+(Zt()-.5)*2)*it,vy:(2+Math.sin(Lt)*2.4+Zt()*3)*it,vz:(-1.2-Zt()*3.4)*it,a:Zt()*6,b:Zt()*6,va:(Zt()-.5)*9,vb:(Zt()-.5)*7,w:U*(.22+Zt()*.34),h:U*(.12+Zt()*.16),d:.1+Zt()*.08,om:1.5+Zt()*.6,c:O&&St%3===0?O:bt[St%4]})}At.length>ct&&At.splice(0,At.length-ct)}function be(v){for(let A=At.length-1;A>=0;A--){let P=At[A];P.vy-=12*v,P.x+=P.vx*v,P.y+=P.vy*v,P.z+=P.vz*v,P.a+=P.va*v,P.b+=P.vb*v;let U=D(P.z)+.08;P.y<U&&(P.y=U,P.vy<-1?P.vy*=-.28:P.vy=0,P.vx*=.7,P.vz*=.7,P.va*=.6,P.vb*=.6),(P.om-=v)<=0&&At.splice(A,1)}gt.count=At.length,At.forEach((A,P)=>{let U=Math.min(1,A.om*2.4);Ct.position.set(A.x,A.y,A.z),Ct.rotation.set(A.a,A.b,A.a*.6),Ct.scale.set(A.w*U,A.h*U,A.d*U),Ct.updateMatrix(),gt.setMatrixAt(P,Ct.matrix),gt.setColorAt(P,_t.set(A.c))}),gt.instanceMatrix.needsUpdate=!0,gt.instanceColor.needsUpdate=!0}let De=Ii(64,64,v=>{let A=v.createRadialGradient(32,32,2,32,32,31);A.addColorStop(0,"rgba(255,255,255,.85)"),A.addColorStop(.5,"rgba(255,255,255,.4)"),A.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=A,v.fillRect(0,0,64,64)}),yt=[];for(let v=0;v<44;v++){let A=new ia(new Rs({map:De,transparent:!0,opacity:0,depthWrite:!1}));A.visible=!1,i.add(A),yt.push(A)}function kt(v,A,P,U,O,nt,it=0,St=0,Lt=0,Yt=.42){for(let me=0;me<U;me++){let le=yt.find(ze=>!ze.visible);if(!le)return;le.visible=!0,le.material.color.set(nt||et.yol).multiplyScalar(.8),le.material.opacity=0,le.position.set(v+(Zt()-.5)*O,A+(Zt()-.5)*O*.6,P+(Zt()-.5)*O),le.userData={vx:it*(.4+Zt()*.6)+(Zt()-.5)*.7,vy:St*(.4+Zt()*.6)+.25+Zt()*.4,vz:Lt*(.4+Zt()*.6)+(Zt()-.5)*.7,r:O*(.8+Zt()*.5),t:0,om:.9+Zt()*.5,g:Yt},le.scale.setScalar(.01)}}function It(v){yt.forEach(A=>{if(!A.visible)return;let P=A.userData;if(P.t+=v,P.t>=P.om){A.visible=!1;return}let U=P.t/P.om;P.vx*=Math.exp(-v*2),P.vz*=Math.exp(-v*2),A.position.x+=P.vx*v,A.position.y+=P.vy*v,A.position.z+=P.vz*v,A.scale.setScalar(P.r*(.8+U*1.5)),A.material.opacity=Math.min(1,U*7)*(1-U)*P.g})}let Gt={};function Ot(v,A,P,U,O){let nt=[v,A,P,U,O].join("|");if(Gt[nt])return Gt[nt];let it=v==="kapak"?t.kapak(64):t.tahta(v,64,A,P,U,O),St=new ra(it);St.colorSpace=di,St.anisotropy=4;let Lt=Kt(16777215,{map:St,alphaTest:.5,roughness:.8});return Lt.userData.oran=it.olcu/64,Gt[nt]=Lt}let Me=(()=>{let v=new cs;return v.moveTo(-1,.9),v.lineTo(0,1),v.lineTo(1,.9),v.lineTo(.94,-.15),v.quadraticCurveTo(.7,-.75,0,-1),v.quadraticCurveTo(-.7,-.75,-.94,-.15),v.closePath(),v})(),Qt={yuvarlak:new An(1,1,.2,32).rotateX(Math.PI/2),kare:new $n(2,2,.2),kalkan:new aa(Me,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};Qt.kapak=Qt.yuvarlak;let ye=new Nn(1,1),ve=new $n(1,1,1),re=[],J=[],Ye=v=>{v.userData.tek?Wn(v):i.remove(v)};function fe(){yn.visible=Xn.visible=!1,de.forEach(v=>{v.visible=!1}),tt([],0),re.forEach(Ye),re=[],J.forEach(v=>Wn(v.g)),J=[],Si&&(Wn(Si.g),Si=null),j0(),Object.values(Sa).forEach(v=>v.forEach(A=>{A.visible=!1}))}let zt=new dn(.5,18,14),Et={kar:Kt(14542572,{roughness:.95}),cam:Kt(11106618),kanyon:Kt(6258566),volkan:Kt(10129034),us:Kt(9075270)},Ue=()=>{let v=new ne(zt,Et[et.bitki]);return v.castShadow=!0,i.add(v),re.push(v),v},ce=()=>Et[et.bitki].color.getHex(),de=[Bl(),Bl(),Bl(),Bl()];de.forEach(v=>i.add(v));let B=(v,A,P,U)=>{let O=de[v];O.visible=U>.01,O.visible&&(O.position.set(A,D(P)+.09,P),O.material.opacity=.8*U)},R=new Mn(.26,.5,4).rotateX(Math.PI),st=Kt(14263083,{roughness:.6}),G=[0,1,2].map(()=>{let v=new ne(R,st);return v.visible=!1,i.add(v),v}),tt=(v,A)=>G.forEach((P,U)=>{let O=v[U];P.visible=!!O,O&&(P.position.set(O.x,O.y+O.r+(O.guc?2.1:O.tip==="robot"?1.3:.55)+Math.sin(A*2)*.08,O.z),P.rotation.y=A*.8)});function Rt(v,A,P){let U=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let O=0;O<20;O++){let nt=Zt()*6.28;At.push({x:v+Math.cos(nt)*.5,y:A-.7+Zt()*1.7,z:P-.4+Zt()*.4,vx:Math.cos(nt)*2.6,vy:2+Zt()*3.4,vz:Math.sin(nt)*2.2,a:Zt()*6,b:Zt()*6,va:(Zt()-.5)*6,vb:(Zt()-.5)*5,w:.25+Zt()*.4,h:.18+Zt()*.3,d:.14+Zt()*.2,om:1.9+Zt()*.7,c:U[O%4]})}}let Dt={};function pt(v){if(v.tip==="fici"){ny(v);return}let A=new Mt,P=new Mt;A.add(P),A.userData={tb:P,k:""},v.nes=A;let U=v.kilit?"kapak":v.sekil,O=new ne(Qt[U],v.zirh||v.kilit?E:x.k);O.scale.set(v.r*(v.zirh?1.05:.99),v.r*(v.zirh?1.05:.99),1),O.castShadow=!0,O.receiveShadow=!0;let nt=new ne(ye,Ot(U,v.renk,0,v.no,v.zirh));if(nt.position.z=.108,nt.receiveShadow=!0,P.add(O,nt),A.userData.yz=nt,A.userData.bd=O,v.tip==="robot"){let it=Fl(v.tn,v.atar);A.add(it.g),A.userData.rb=it,v.guc&&(A.userData.cb=K(A),it.g.scale.setScalar(1.16))}if(v.tip==="balon"){let it=ey(v.renk).clone();it.position.y=v.r,A.add(it)}if(v.tip==="araba"){let it=new ne(ve,x.a);if(it.castShadow=!0,A.add(it),A.userData.kz=it,!Dt.ar){let Lt=new Mt;S(Lt,_e(1.9,.3,1.1),x.b,0,.62,0),[-.6,.6].forEach(Yt=>[-.5,.5].forEach(me=>S(Lt,rt(.3,.3,.16,14),H.siyah,Yt,.3,me,Math.PI/2))),Dt.ar=ge(Lt),Dt.ar.traverse(Yt=>{Yt.castShadow=!0})}let St=Dt.ar.clone();A.add(St),A.userData.ar=St}if(v.tip==="dik"||v.tip==="cik"||v.tip==="kacak"){let it=new ne(ve,x.a);if(it.castShadow=!0,A.add(it),A.userData.kz=it,v.tip!=="cik"){let St=new ne(ve,x.k);St.castShadow=!0,A.add(St),A.userData.ay=St}}v.tip==="ip"&&[-1,1].forEach(it=>{let St=new ne(ve,W);A.add(St),A.userData["i"+it]=St}),i.add(A),re.push(A)}let xt=[2238508,13208110,15327172].map(v=>new Tn({color:v,fog:!1})),Ut=new Nn(1,1),K=v=>{let A=new Mt;return xt.forEach((P,U)=>{let O=new ne(Ut,P);O.position.z=U*.012,A.add(O)}),A.children[0].scale.set(2.14,.34,1),A.children[2].scale.set(.05,.34,1),A.children[2].position.x=-1+2*.35,v.add(A),A};function vt(v){v.nes&&(i.remove(v.nes),re=re.filter(A=>A!==v.nes),v.nes=null)}function mt(v,A){let P=v.nes;if(!P)return;let U=P.userData;if(v.tip==="fici"){iy(v,A);return}let O=(v.k===void 0?1:v.k)*(v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)));if(v.k!==void 0&&P.scale.setScalar(.3+.7*O),P.visible=O>.01,!P.visible)return;let nt=v.kilit?"kapak":v.sekil,it=Math.max(0,Math.min(3,Math.ceil((1-v.hp/v.mhp)*3))),St=nt+it;if(U.k!==St){U.k=St;let le=Ot(nt,v.renk,nt==="kapak"?0:it,v.no,v.zirh);U.yz.material=le,U.yz.scale.setScalar(le.userData.oran*v.r),nt!=="kapak"&&U.bd.geometry!==Qt[nt]&&(U.bd.geometry=Qt[nt])}let Lt=1-(1-O)*(1-O),Yt=v.tip==="dik"||v.tip==="kacak"||v.tip==="cik"||v.tip==="araba";U.ar&&U.ar.position.set(0,-v.y,-.25);let me=Yt?(1-Lt)*(v.y+v.r+.4):0;if(P.position.set(v.x,v.y-me,v.z),U.tb.scale.setScalar(Yt?1:.25+.75*Lt),U.tb.rotation.set(-v.sal*.16+Math.sin(A*11)*v.sal*.05,Yt?Math.PI*(1-yr(.62,1,O)):0,(v.a||0)*.6+(v.don||0)),U.cb){let le=Math.max(.001,v.hp/v.mhp),ze=U.cb.children[1];U.cg=(U.cg===void 0?1:U.cg)+(le-(U.cg===void 0?1:U.cg))*.14,ze.scale.set(2*U.cg,.2,1),ze.position.x=-1+U.cg,U.cb.position.set(0,2.55,.3)}if(U.rb){let le=U.rb;le.g.position.y=-v.y,le.alt.rotation.y=v.ay||0,le.ust.rotation.z=(v.eg||0)+Math.sin(A*11)*v.sal*.03,le.kol.rotation.x=-(v.kolA||0)+(v.atar?0:.7),P.scale.setScalar(.6+.4*Lt)}if(U.kz){let le=v.y-0;U.kz.scale.set(.2,le+.2,.16),U.kz.position.set(0,-le/2,-.2),U.ay&&(U.ay.scale.set(1,.16,.5),U.ay.position.set(0,-v.y+.08,-.2))}v.tip==="ip"&&[-1,1].forEach(le=>{let ze=U["i"+le],we=le*v.r*.55,ke=v.r*.6,mn=v.bx+le*v.r*.55-v.x,He=v.by-v.y,On=Math.hypot(mn-we,He-ke);ze.scale.set(.055,On*Lt,.055),ze.position.set((we+mn)/2,(ke+He)/2,0),ze.rotation.z=-Math.atan2(mn-we,He-ke)})}function Bt(v,A){let P=new Mt;v(P);let U=ge(P);U.position.z=A,i.add(U);let O={g:U,gel:0,git:null,h:9};return J.push(O),O}let Ft=(v,A,P,U)=>Bt(O=>{P.forEach(it=>{S(O,_e(A-v+.5,.12,.12),k,(v+A)/2,it,-.26),S(O,_e(A-v+.5,.05,.2),E,(v+A)/2,it-.09,-.26)});let nt=Math.max(...P)+.6;[v-.35,A+.35].forEach(it=>{S(O,_e(.34,nt,.34),E,it,nt/2,-.26),S(O,_e(.9,.2,1.1),x.k,it,.1,-.26)})},U),Ht=(v,A,P,U,O)=>Bt(nt=>{(O?[-O,O]:[0]).forEach(it=>S(nt,_e(A-v+1.6,.38,.38),x.a,(v+A)/2,P+.2,it)),O&&[v-.3,A+.3].forEach(it=>S(nt,_e(.34,.3,O*2+.7),x.k,it,P-.12,0)),[v-.3,A+.3].forEach((it,St)=>{S(nt,_e(.4,P+.4,.4),x.a,it,P/2+.2,0),S(nt,_e(.24,1.9,.24),x.k,it+(St?-.65:.65),P-.65,0,0,0,St?-.78:.78),S(nt,_e(1.3,.24,1.3),x.k,it,.12,0),[-1,1].forEach(Lt=>S(nt,_e(.2,1.5,.2),x.k,it,.7,Lt*.45,Lt*.6))})},U),pe=(v,A)=>Bt(P=>{v.forEach(([U,O])=>{let nt=Pt(O).clone();nt.position.set(U,O/2,.55),P.add(nt),nt.children.forEach(it=>{it.geometry=it.geometry.clone()})})},A),Le={};function Pt(v){if(Le[v])return Le[v];let A=new Mt,P=v*.13;S(A,_e(v*.94,v*.94,v*.94),x.b);for(let U of[-1,1])for(let O of[-1,1])S(A,_e(v,P,P),x.k,0,U*(v-P)/2,O*(v-P)/2),S(A,_e(P,v,P),x.k,U*(v-P)/2,0,O*(v-P)/2),S(A,_e(P,P,v),x.k,U*(v-P)/2,O*(v-P)/2,0);return[-1,1].forEach(U=>{S(A,_e(P,v*1.2,P*.7),x.k,0,0,U*v*.465,0,0,.785),S(A,_e(P*.7,v*1.2,P),x.k,U*v*.465,0,0,.785,0,0)}),Le[v]=ge(A)}function xe(v,A,P){let U=Pt(P).clone();return U.position.set(v,P/2+D(A),A),U.rotation.y=v*7%.6,i.add(U),re.push(U),U}let Ce=[new jn({color:8017974,roughness:.95}),new jn({color:13213802,roughness:.9}),new jn({color:8225414,roughness:1,flatShading:!0})],qt={};function fn(v,A,P,U){let O=P+"_"+U;if(!qt[O]){let it=new Mt;U?(S(it,rt(P,P,U,14),Ce[0],0,0,0,0,0,Math.PI/2),[-1,1].forEach(St=>{S(it,rt(P*.86,P*.86,.04,14),Ce[1],St*U/2,0,0,0,0,Math.PI/2),S(it,rt(.09,.12,.5,8),Ce[0],St*U*.22,P+.08,0,.3,0,.3*St)})):S(it,new ir(P,0),Ce[2]),qt[O]=ge(it),qt[O].traverse(St=>{St.isMesh&&(St.castShadow=!0)})}let nt=qt[O].clone();return nt.position.set(v,P+D(A),A),nt.rotation.order="YXZ",i.add(nt),re.push(nt),nt}let yn=new ne(new An(.1,1,1,24,1,!0).translate(0,-.5,0).rotateX(Math.PI/2),new Tn({color:16773314,vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1,side:pi}));{let v=yn.geometry,A=v.attributes.position,P=new Float32Array(A.count*4);for(let U=0;U<A.count;U++)P.set([1,1,1,A.getZ(U)<-.5?0:1],U*4);v.setAttribute("color",new Fn(P,4))}yn.visible=!1,i.add(yn);let Xn=new ne(new rr(.36,.64,32),new Tn({color:14856764,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,side:pi}));Xn.renderOrder=5,Xn.visible=!1,i.add(Xn);function dc(v,A){if(yn.visible=v>0&&!$e.on,!yn.visible)return;let P=q.olcu,U=q.kok.position,O=1.3+v*.45;yn.position.set(U.x,U.y+P.yuk*.98,U.z-.6),yn.rotation.set(-.07,A,0,"YXZ"),yn.scale.set(O,O,15+v*3)}let qs=qe(0,0,0);function uf(v,A){let P=g<m;qs.set(A.x+(v.x-A.x)*(P?.4:.1),16,A.z+(P?22:20)),r.position.copy(qs),r.lookAt(qs.x,4,A.z-1),r.updateMatrixWorld(!0)}function pc(v){Xn.visible=!!v,v&&(Xn.position.set(v.x,v.y,v.z),v.yer?Xn.rotation.set(-Math.PI/2,0,0):Xn.rotation.set(0,0,0),Xn.scale.setScalar((v.yer?1.7:1.3)*(1+r.position.distanceTo(Xn.position)/30)),Xn.material.color.set(v.on?7323466:14856764))}let mc=Kt(5998487,{roughness:.22,metalness:.25,transparent:!0,opacity:.86}),Kr=Kt(8022860,{roughness:1}),Co=Kt(8751756,{roughness:1,flatShading:!0});function gc(v,A){let P=new Mt;S(P,new Nn(120,A+1.6).rotateX(-Math.PI/2),Kr,0,.045,0);let U=S(P,new Nn(120,A).rotateX(-Math.PI/2),mc,0,.085,0);U.receiveShadow=!0;let O=[];for(let it=0;it<16;it++){let St=(it%2?1:-1)*(4.8+Zt()*14),Lt=new ne(new ir(.3+Zt()*.4,0),Co);Lt.position.set(St,.1,(Zt()<.5?-1:1)*A*.5+Zt()*.6),Lt.scale.y=.6,O.push(Lt)}let nt=new Mt;return O.forEach(it=>nt.add(it)),P.add(ge(nt)),P.position.set(0,0,v),Y.add(P),P}function Io(v){Ye(v),re=re.filter(A=>A!==v)}function ba(v){for(let A=J.length-1;A>=0;A--){let P=J[A];if(P.git!==null){if(P.git+=$e.on?9:v,P.git>1.4){Wn(P.g),J.splice(A,1);continue}P.g.position.y=-yr(.1,1.4,P.git)*11}else P.gel=Math.min(1,P.gel+v*1.6),P.g.position.y=-(1-yr(0,1,P.gel))*11}}function xc(){J.forEach(v=>{v.git===null&&(v.git=0)})}let Si=null,he=1/40,X0=(v,A)=>new Nn(v*he,A*he);function yc(v){let A=new Mt;return v.forEach(P=>{let U=new Mt;P({k:(St,Lt,Yt,me,le,ze,we=0,ke=0,mn=0,He=0)=>S(U,ut(me*he,le*he,ze*he,.05),St,(Lt+me/2-190)*he,(400-Yt-le/2)*he,we*he,mn,He,ke),s:(St,Lt,Yt,me,le,ze=0,we)=>S(U,rt(me*he,(we||me)*he,le*he,26),St,(Lt-190)*he,(400-Yt)*he,ze*he,Math.PI/2),q:U,g:(St,Lt,Yt,me,le=0,ze=0,we=0,ke=0)=>S(U,St,Lt,(Yt-190)*he,(400-me)*he,le*he,ze,we,ke)});let O=ge(U),nt=new Fi().setFromObject(O),it=nt.getCenter(qe(0,0,0));O.children.forEach(St=>St.geometry.translate(-it.x,-it.y,-it.z)),O.position.copy(it),O.userData={o:it.clone()},A.add(O)}),A}let vc={kale:{on:66,kur:()=>{let v=(A,P)=>U=>{U.k(x.a,A,40,96,360,96);for(let O=0;O<3;O++)[-1,1].forEach(nt=>U.k(x.b,A-4+O*38,14,28,32,24,nt*40));[-1,1].forEach(O=>U.k(x.b,A-6+(O>0?80:0),14,28,32,24,0)),U.k(x.k,A-6,40,108,12,108),U.k(x.k,A-6,178,108,12,106),U.k(x.k,A-8,376,112,24,112),U.k(F,A+40,316,16,46,100),U.k(x.k,A+45,-46,6,62,6),U.g(Ve(Xe([[0,0],[1.3,-.35],[0,-.75]]),.06,0),P,A+51,-44,0)};return[v(14,H.kirmizi),v(270,H.kirmizi),A=>{A.k(x.b,106,128,84,272,60),A.k(x.k,106,126,84,10,70),[110,152].forEach(P=>A.k(x.a,P,100,30,30,26,18))},A=>{A.k(x.b,190,128,84,272,60),A.k(x.k,190,126,84,10,70),[196,239].forEach(P=>A.k(x.a,P,100,30,30,26,18))},A=>{A.k(F,146,318,88,82,64),A.g(rt(44*he,44*he,64*he,24),F,190,322,0,Math.PI/2),[158,180,202,222].forEach(P=>A.k(E,P-3,292,6,108,6,34)),[330,364].forEach(P=>A.k(E,146,P,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let v=(P,U,O)=>nt=>{nt.g(rt(5*he,7*he,O*he,12),x.k,P,U+O/2,0)},A=(P,U,O,nt)=>it=>{let St=new An(O*.62*he,O*.62*he,nt*he,14,1,!0,-.95,1.9).scale(1,1,.55);it.g(St,z,P+O/2,U+nt/2,-14),it.k(x.k,P-8,U-5,O+16,9,9,4),it.k(x.k,P-4,U+nt-3,O+8,7,7,4)};return[P=>{P.g(Ve(Xe([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),x.a,190,400,0),P.g(Ve(Xe([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),x.k,190,400,0),P.g(Ve(Xe([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),x.k,190,400,0),[120,160,220,260].forEach(U=>{P.k(F,U-11,334,22,20,126),P.g(rt(6*he,6*he,30*he,12),E,U,344,70,Math.PI/2)})},P=>{P.k(x.b,292,196,62,50,90),P.k(x.k,288,190,70,9,98)},v(96,10,250),v(286,24,220),v(190,0,260),A(34,40,124,140),A(226,50,120,140),A(140,18,100,120),P=>{P.k(x.k,-40,214,78,9,9,0,.32),P.g(Ve(Xe([[0,0],[1.3,-.35],[0,-.75]]),.06,0),H.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[v=>{let A=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([P,U])=>new wt(P,U));v.g(new us(A,20).rotateZ(-Math.PI/2),x.a,190,140,0),[90,160,240,310].forEach((P,U)=>v.g(new Vn([1.24,1.26,1.12,.8][U],.05,6,26),x.k,P,140,0,0,Math.PI/2)),v.g(new dn(.55,18,12,0,7,0,1.6),H.isin,160,96,0)},v=>v.k(x.b,86,206,208,14,300,0,0),v=>v.k(x.b,96,74,176,12,270,-10,0),v=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([A,P])=>v.k(x.k,A,80,8,134,8,P*96))},v=>{v.g(Ve(Xe([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),x.b,340,150,0),v.k(x.b,318,132,52,9,130,0)},v=>{v.k(E,2,62,10,164,20,0,0),v.g(rt(.36,.3,.5,16),H.kirmizi,6,144,0,0,0,Math.PI/2)},v=>{[140,210].forEach(A=>{v.k(x.k,A,220,8,36,8,30),v.k(x.k,A,220,8,36,8,-30)}),[-34,34].forEach(A=>v.s(H.siyah,178,262,17,12,A))}]},cark:{on:34,kur:()=>{let v=(P,U)=>{let O=new cs;return O.absarc(0,0,164*he,P,U,!1),O.absarc(0,0,122*he,U,P,!0),O.closePath(),Ve(O,1,.05)},A=[P=>{P.s(x.k,190,172,62,48),P.s(E,190,172,30,62)}];for(let P=0;P<4;P++)A.push(U=>{U.g(v(P*Math.PI/2,(P+1)*Math.PI/2),P%2?x.a:x.b,190,172,0),[.25,.75].forEach(O=>{let nt=(P+O)*Math.PI/2;U.g(_e(122*he,.55,.5,61*he,0,0),x.k,190,172,0,0,0,nt)});for(let O=0;O<4;O++){let nt=(P+(O+.5)/4)*Math.PI/2;U.g(_e(.22,.9,1.3,167*he,0,0),x.k,190,172,0,0,0,nt)}});return A}},robot:{on:62,kur:()=>[v=>{v.k(x.b,134,14,112,104,96),v.k(x.k,128,8,124,10,106),[156,206].forEach(A=>{v.k(F,A-2,92,28,12,100)}),v.k(E,120,44,14,38,40),v.k(E,246,44,14,38,40),v.k(E,186,-24,8,36,8),v.s(H.kirmizi,190,-28,9,14)},v=>{v.k(x.a,104,140,172,166,110),v.k(x.k,98,136,184,12,120),v.k(x.k,98,296,184,14,120),v.k(E,172,116,36,26,40)},v=>{v.k(x.b,22,150,56,128,70),v.k(x.k,76,172,30,26,34),v.k(x.k,16,144,68,14,82),v.k(E,26,276,14,34,40),v.k(E,60,276,14,34,40)},v=>{v.k(x.b,302,150,56,128,70),v.k(x.k,274,172,30,26,34),v.k(x.k,296,144,68,14,82),v.k(E,306,276,14,34,40),v.k(E,340,276,14,34,40)},v=>{v.k(x.a,98,306,58,78,76),v.k(x.k,88,378,76,22,116,10)},v=>{v.k(x.a,224,306,58,78,76),v.k(x.k,214,378,76,22,116,10)}]}};function hf(v,A,P,U,O){let nt=vc[v],it=new Mt,St=yc(nt.kur()),Lt=t.DEV[v].don?172:200;St.position.y=-(400-Lt)*he;let Yt=new Mt;return Yt.add(St),it.add(Yt),it.scale.setScalar(A*40),it.position.set(P,U+(400-Lt)*A,O),i.add(it),Si={g:it,dn:Yt,ic:St,tip:v,t:0,dus:!1,gel:0,y0:U+(400-Lt)*A,h:11},t.DEV[v].don&&(Si.tk=Bt(me=>{let le=U+(400-Lt)*A;[-1,1].forEach(ze=>{[-1,1].forEach(we=>S(me,_e(.42,Math.hypot(le,2.2)+.4,.34),x.k,we*1.1+P,le/2,ze*1-.15,0,0,we*Math.atan2(2.2,le))),S(me,_e(5.2,.3,.7),x.a,P,.15,ze*1-.15)})},O)),t.DEV[v].asili&&(Si.tk=Ht(P-220*A,P+220*A,U+432*A,O-.3)),nt.on*A}function ff(v,A){if(!Si)return;let P=Si;if(P.gel=Math.min(1,P.gel+v*.9),!P.dus){P.g.position.y=P.y0-(1-yr(0,1,P.gel))*12,P.dn.rotation.z=-A;return}P.t+=v,P.ic.children.forEach((U,O)=>{let nt=U.userData;nt.v||(nt.v=qe(nt.o.x*.16+(O*37%7-3)*.03,.3+O%3*.12,.25+O%2*.2),nt.w=qe(.16+O%3*.06,.05,-Math.sign(nt.o.x||1)*(.14+O%4*.04))),!(P.t<O*.09)&&(nt.v.y-=v*1.9,U.position.addScaledVector(nt.v,v),U.rotation.x+=nt.w.x*v,U.rotation.z+=nt.w.z*v)}),P.t>3.4?(Wn(P.g),Si=null):P.t>1.8&&(P.g.position.y-=v*4*(P.t-1.8))}function df(){Si&&(Si.dus=!0)}let Sa={},C={...i0,as:()=>{let v=new Mt,A=S(v,new dn(.15,14,10).scale(1,1,1.7),new jn({color:13066795,roughness:.5}));return A.castShadow=!1,v},top:()=>{let v=new Mt;return S(v,rt(.17,.19,.6,14),H.pirinc,0,0,.1,-Math.PI/2),S(v,new Mn(.17,.42,14),H.koyu,0,0,-.4,-Math.PI/2),ge(v)},ry:()=>{let v=new Mt;return S(v,rt(.17,.19,.7,14),H.isin,0,0,.1,-Math.PI/2),S(v,new Mn(.17,.5,14),H.beyaz,0,0,-.48,-Math.PI/2),ge(v)},mk:()=>{let v=new Mt;return S(v,rt(.045,.05,.5,8),H.pirinc,0,0,0,-Math.PI/2),ge(v)},rk:()=>{let v=new Mt;return S(v,rt(.14,.14,.8,12),H.beyaz,0,0,.1,-Math.PI/2),S(v,new Mn(.14,.34,12),H.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(A=>S(v,_e(A?.03:.5,A?.5:.03,.26),H.kirmizi,0,0,.42)),ge(v)},hv:()=>{let v=new Mt;return S(v,new dn(.3,16,12),H.koyu),S(v,rt(.12,.2,.3,10),H.celik,0,0,.32,-Math.PI/2),ge(v)}};C.dr=C.mk,C.bm=a0;let j=wg(i);function ht(v){let A=Sa[v]||(Sa[v]=[]),P=A.find(U=>!U.visible);return P||(P=C[v](),P.traverse(U=>{U.receiveShadow=!1}),i.add(P),A.push(P)),P.visible=!0,P}let at=qe(0,0,0);function ot(v,A,P,U,O,nt,it,St){v.position.set(A,P,U),v.lookAt(at.set(A-O,P-nt,U-it)),v.scale.setScalar(St)}let Wt=(v,A,P,U)=>{let O=new Ri(new dn(U,8,6),new Tn({color:A,transparent:!0,opacity:P,depthWrite:!1}),v);return O.frustumCulled=!1,O.visible=!1,i.add(O),O},se=Wt(60,16777215,.8,.085),Xt=Wt(60,16777215,.3,.06);function Jt(v,A){if(v.visible=!!A&&A.length>2,!v.visible)return;let P=Math.min(60,A.length/3|0);v.count=P;for(let U=0;U<P;U++)Ct.position.set(A[U*3],A[U*3+1],A[U*3+2]),Ct.rotation.set(0,0,0),Ct.scale.setScalar(1+U*.045),Ct.updateMatrix(),v.setMatrixAt(U,Ct.matrix);v.instanceMatrix.needsUpdate=!0}let ue=v=>Jt(se,v),Ie=v=>Jt(Xt,v),Ke=[Kt(12165228,{roughness:1}),Kt(10849628,{roughness:1})],ae=Kt(13214780,{roughness:.7}),We=Kt(10127954,{roughness:.8}),Bn=new nr(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),vn=(v,A)=>Bt(P=>{v.forEach(U=>{let O=Math.round(U.h/.42),nt=Math.max(2,Math.round(U.w/.95));for(let it=0;it<O;it++)for(let St=0;St<nt;St++)S(P,Bn,Ke[(it+St)%2],U.x-U.w/2+(St+.5)*U.w/nt+(it%2?.12:-.12),.2+it*.42,U.z-A)})},A),xn=(v,A,P,U)=>{let O=new Mt,nt=new Mt;S(O,_e(.14,9,.14),E,-v/2-.14,4.5,0),S(O,_e(.14,9,.14),E,v/2+.14,4.5,0),S(nt,_e(v,A,.16),k,0,0,0),[-.3,.3].forEach(St=>S(nt,_e(v,A*.1,.02),We,0,A*St,.1)),nt.name="p";let it=ge(nt);return O.add(it),O.position.set(P,0,U),O.userData.p=it,O.userData.tek=1,i.add(O),re.push(O),O},ni=(v,A,P,U,O)=>{let nt=new Mt,it=new Mt;S(it,new Vn(U*.62,.13,6,36),x.k);for(let Lt=0;Lt<O;Lt++)S(it,_e(U,.22,.2,U/2,0,0),x.k,0,0,0,0,0,Lt*6.2832/O);S(it,rt(.42,.42,.5,16),E,0,0,0,Math.PI/2);let St=ge(it);return St.position.set(0,A,-.35),nt.add(St),[-1,1].forEach(Lt=>S(nt,_e(.32,Math.hypot(A,1.5)+.2,.3),x.a,Lt*.75,A/2,-.75,0,0,Lt*Math.atan2(1.5,A))),nt.position.set(v,0,P),nt.userData.d=St,nt.userData.tek=1,i.add(nt),re.push(nt),nt},oe=v=>Io(v),Dn=null;function on(v,A){Dn&&Wn(Dn);let P=new Mt,U=new Mt,O=D(v);S(P,_e(.36,1.5,.36),E,-A,.75,0),S(P,_e(.3,1.1,.3),E,A,.55,0);let nt=6,it=St=>{let Lt=new Mt;for(let me=0;me<nt;me++)S(Lt,_e(A/nt-.01,.2,.16,St*(me+.5)*A/nt,0,0),me%2?E:ae);let Yt=ge(Lt);return Yt.position.set(-St*A,1.05,0),P.add(Yt),Yt};P.userData.k=[it(1),it(-1)],P.position.set(0,O,v),i.add(P),Dn=P}function Zr(v){Dn&&Dn.userData.k.forEach((A,P)=>{A.rotation.z=(P?-1:1)*v*1.35})}function ii(){Dn&&Wn(Dn),Dn=null}function Ea(v){return j.bag(i),q&&q.at(),q=Cg(t,v),i.add(q.kok),q}let cr=()=>g<m?0:1.3+q.olcu.en*.95;function Ar(v,A,P,U){let O=D(A)*.45,nt=q.olcu,it=(g<m?2.4:1.9)+nt.yuk,St=4.8+nt.L*1.12,Lt=v.fov*Math.PI/360,Yt=Math.atan2(it,St-nt.L/2-.1),me=Yt-Math.atan(Math.tan(Lt)*(g<m?.72:.93)),le=Math.sin(P),ze=Math.cos(P),we=cr();v.position.set(le*St+ze*we+(U||0),it+O,A+ze*St-le*we);let ke=qe(0,0,0).set(-le*Math.cos(me),-Math.sin(me),-ze*Math.cos(me));v.lookAt(v.position.clone().add(ke)),v.updateMatrixWorld(!0)}function nn(v,A,P,U,O,nt){let it=r.fov*Math.PI/360,St=Math.tan(it),Lt=g<m?.66:.8,Yt=(v+A)/2,me=D(O),le=null;for(let ze=Math.max(12,O-U+5.5);ze<46;ze+=.5){let we=U+ze,ke=(g<m?5.6:4.6)+me,mn=Math.atan2(ke-me,we-O)-Math.atan(St*(2*Lt-1));le={x:Yt,y:ke,z:we,eg:mn},Yn(le);let He=mf(v,P,U),On=mf(A,P,U);if(He.x>g*.05&&On.x<g*.95&&He.y>m*.13)break}return le}function Yn(v){r.position.set(v.x,v.y,v.z),r.lookAt(v.x,v.y-Math.sin(v.eg),v.z-Math.cos(v.eg)),r.updateMatrixWorld(!0)}function Gi(v,A){return Math.max(1,(v.z-A)*Math.tan(r.fov*Math.PI/360)*g/m*.88)}function Rn(v){return Ar(s,v,0),s}function Kn(v,A){let P=q.olcu,U=-.62+Math.sin(A*.16)*.22,O=(4.8+P.L*1.7)*(g<m?1.42:1);r.position.set(Math.sin(U)*O,1.3+P.yuk*.62,v-Math.cos(U)*O),r.lookAt(0,P.yuk*(g<m?1.35:1.05)+.3,v),r.updateMatrixWorld(!0)}let Qi=new wi(336,210),Js=new Gn(58,1.6,.5,300),qr=new ne(new Nn(1,1),new Tn({map:Qi.texture,fog:!1,depthTest:!1,depthWrite:!1}));qr.renderOrder=999,qr.visible=!1,qr.frustumCulled=!1,r.add(qr),i.add(r);let Nx=e.toneMappingExposure,$e={on:0,n:0,hz:0},Vi=qe(0,0,0),Jr=qe(0,0,0),pf=qe(0,0,0);function Y0(){e.toneMappingExposure=Nx*($e.kr?$e.on?.5:.68:g<m?$e.on?.85:.74:1)}b=Y0;function zx(v,A,P){if($e.on=v,$e.kr=P,Y0(),$e.hz=0,qr.visible=!!v,q&&q.icGor(!!v,P),Ux(v&&q?q.icF:null,A),v||Object.values(j.L||{}).forEach(U=>{U.g.visible=!0}),v&&A){let U=Math.tan(r.fov*Math.PI/360),O=g/m;qr.position.set(((A.x+A.w/2)/g*2-1)*U*O,(1-(A.y+A.h/2)/m*2)*U,-1),qr.scale.set(A.w/m*2*U,A.h/m*2*U,1)}}let Ta=null;function Ux(v,A){if(Ta&&Ta!==v&&r.remove(Ta),Ta=v||null,!v)return;let P=Math.tan(r.fov*Math.PI/360),U=g<m&&A?A.y+A.h+66:m*.23;v.position.set(0,(1-U/m*2)*P*(g<m?9:7),g<m?-9:-7),v.scale.z=g<m?1.9:1.4,r.add(v)}function Fx(v,A){Ta&&Ta.rotation.set(-.2+Math.max(-.03,Math.min(.08,A*.06)),Math.max(-.16,Math.min(.16,-v*.2)),0)}function Bx(v){q.kok.updateMatrixWorld(!0),Vi.copy(q.goz),q.kule.localToWorld(Vi),Jr.copy(q.goz),Jr.x+=10,Jr.y+=Math.tan(Math.min(.9,v*.62))*10-(g<m?-.9:1.3),g<m&&(Vi.y+=.35),q.kule.localToWorld(Jr);let A=Math.tan(Math.min(.9,v*.62))*.8,P=-(g<m?-.9:1.3)+(Jr.y-Vi.y-A*12.5+(g<m?-.9:1.3))*.05,U=Math.atan2(Jr.x-Vi.x,-(Jr.z-Vi.z))*(g<m?.35:0);$e.hz||($e.y=Vi.y,$e.e=P,$e.b=U,$e.k=A,$e.x=Vi.x,$e.hz=1),$e.x+=(Vi.x-$e.x)*.1,$e.y+=(Vi.y-$e.y)*.07,$e.e+=(P-$e.e)*.04,$e.b+=Math.max(-.003,Math.min(.003,(U-$e.b)*.05)),$e.k+=Math.max(-.05,Math.min(.05,(A-$e.k)*.08)),Object.values(j.L||{}).forEach(O=>{O.g.visible=O.p.distanceTo(Vi)>7}),r.position.set($e.x,$e.y,Vi.z),Jr.set($e.x+Math.sin($e.b)*10,$e.y+$e.e+$e.k,Vi.z-Math.cos($e.b)*10),r.lookAt(Jr),r.updateMatrixWorld(!0)}function Ox(v,A,P){P?pf.copy(A):pf.lerp(A,.06),Js.position.set(v.x,v.y-.35,v.z),Js.lookAt(pf),Js.updateMatrixWorld(!0)}let Po=qe(0,0,0);function mf(v,A,P,U){U=U||r,Po.set(v,A,P).applyMatrix4(U.matrixWorldInverse);let O=-Po.z;return Po.applyMatrix4(U.projectionMatrix),{x:(Po.x+1)/2*g,y:(1-Po.y)/2*m,k:m/2/Math.tan(U.fov*Math.PI/360)/O,on:O>0}}let gf=new Sl,K0=new wt;function Hx(v,A,P,U){K0.set(v/g*2-1,1-A/m*2),gf.setFromCamera(K0,U||r);let O=gf.ray.origin,nt=gf.ray.direction,it=nt.z<-.01?(P-O.z)/nt.z:60;return nt.y<0&&O.y+nt.y*it<.05&&(it=(.05-O.y)/nt.y),qe(O.x+nt.x*it,O.y+nt.y*it,O.z+nt.z*it)}function Gx(v,A,P){$0(v),oy(v,P||0),be(v),It(v),ba(v),ff(v,A)}function Vx(v){Z.position.set(0,0,v),N.position.set(0,0,v);let A=34/1536,P=Math.round(v/A)*A;c.target.position.set(0,0,P-10),c.position.set(-15,27,P+9),q&&(q.kok.position.z=v),$e.on&&$e.n++%4===0&&(qr.visible=!1,q.icGor(!1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(Qi),e.render(i,Js),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,q.icGor(!0),qr.visible=!0),e.render(i,r)}let wr=new Nr;wr.background=new ee(8160909),wr.environment=o,wr.environmentIntensity=.5,wr.fog=new ws(8160909,24,52),wr.add(new Ls(16777215,7827818,1.5));let Aa=new Ns(16773852,2.6);Aa.position.set(6,11,-9),Aa.castShadow=!0,Aa.shadow.mapSize.set(1024,1024),Object.assign(Aa.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),Aa.shadow.normalBias=.04,wr.add(Aa);{let v=new ne(new Is(60,40).rotateX(-Math.PI/2),Kt(6055018,{roughness:.9}));v.receiveShadow=!0;let A=new ne(new rr(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Kt(13214780,{roughness:.9}));A.receiveShadow=!0;let P=new ne(new An(4.55,4.55,.02,56),Kt(7042170,{roughness:.85}));P.receiveShadow=!0,wr.add(v,A,P)}let ko=new Gn(30,1,.5,120);function Z0(v,A,P,U,O,nt){let it=v.width,St=v.height;if(!it||!St)return;let Lt=A.kok.parent;wr.add(A.kok);let Yt=A.kok.position.clone(),me=A.kok.rotation.clone();A.kok.position.set(0,0,0),A.kok.rotation.set(0,0,0),A.kok.scale.setScalar(nt||1),ko.aspect=it/St;let le=O||7+A.olcu.L*.85;ko.position.set(Math.sin(P)*le,U,-Math.cos(P)*le),ko.lookAt(0,O?A.olcu.tepe*.42:A.olcu.tepe*.46,0),ko.updateProjectionMatrix();let ze=Math.min(1,1e3/it);e.setPixelRatio(1),e.setSize(Math.round(it*ze),Math.round(St*ze),!1),e.render(wr,ko),v.getContext("2d").drawImage(n,0,0,it,St),A.kok.scale.setScalar(1),A.kok.position.copy(Yt),A.kok.rotation.copy(me),wr.remove(A.kok),Lt&&Lt.add(A.kok)}let _c=Rg(t,e,o),Wx={basla:(v,A,P)=>_c.basla(v,A,q,P),adim:_c.adim,ciz:()=>_c.ciz(g,m),bitir:_c.bitir},Mc={},q0=v=>[v.gv,v.nm,v.boya,v.tp,JSON.stringify(v.pr||0),v.aci,v.kit,v.pl,v.fk,v.fr,v.fs].join("|"),Xx=v=>!!Mc[q0(v)];function Yx(v,A){let P=q0(A);if(!Mc[P]){let U=Cg(t,Object.assign({sl:{}},A)),O=t.tuval(300,156);U.guncelle(0,0,.4),Z0(O,U,A.aci||.95,1.6+U.olcu.yuk*.9,(A.yakin?3:4.4)+U.olcu.L*(A.yakin?1.05:1.42)),U.at(),Mc[P]=O}v.drawImage(Mc[P],-150,-78)}function Kx(v){let A=!1,P=()=>{A||(A=!0,v())};setTimeout(P,6e3);let U=["top","mk"].map(ht);e.compileAsync(i,r).then(P,P),U.forEach(O=>{O.visible=!1})}let Zx={a:x.a,b:x.b,k:x.k,dm:E,kr:F,kz:H.kirmizi,bz:z},QS=window.BOSS,qx=Kt(8094860,{roughness:.5,metalness:.4}),Jn=null,wa=[],_s=v=>(v-190)*he,Rr=v=>(400-v)*he;function Jx(v,A){let P=Zx[A[1]];if(A[0]==="k")S(v,ut(A[4]*he,A[5]*he,A[6]*he,.04),P,_s(A[2]+A[4]/2),Rr(A[3]+A[5]/2),(A[7]||0)*he);else if(A[0]==="d")S(v,rt(A[4]*he,A[4]*he,A[5]*he,24),P,_s(A[2]),Rr(A[3]),(A[6]||0)*he,Math.PI/2);else if(A[0]==="p"){let U=A[2].map(O=>[_s(O[0]),Rr(O[1])]);rs.area(U.map(O=>new wt(O[0],O[1])))<0&&(U=U.reverse()),S(v,Ve(Xe(U),A[3]*he,A[3]>12?.05:.02),P,0,0,(A[4]||0)*he)}else{let U=new dn(1,26,18).scale(A[4]*he,A[5]*he,A[5]*he);S(v,U,P,_s(A[2]),Rr(A[3]),0),[.35,.94].forEach(O=>[-1,1].forEach(nt=>{O>.9&&S(v,new Vn(A[5]*he*.62,.06,6,24),x.k,_s(A[2]+nt*A[4]*.78),Rr(A[3]),0,0,Math.PI/2)}))}}function J0(v,A){let P=A.pr?A.pr.q.o:v.Q.govde,U=0;return P.forEach(O=>{let nt,it,St,Lt,Yt;if(O[0]==="k")nt=O[2],it=O[3],St=nt+O[4],Lt=it+O[5],Yt=O[6]/2+(O[7]||0);else if(O[0]==="d")nt=O[2]-O[4],St=O[2]+O[4],it=O[3]-O[4],Lt=O[3]+O[4],Yt=O[5]/2+(O[6]||0);else if(O[0]==="p"){let me=O[2].map(ze=>ze[0]),le=O[2].map(ze=>ze[1]);nt=Math.min(...me),St=Math.max(...me),it=Math.min(...le),Lt=Math.max(...le),Yt=O[3]/2+(O[4]||0)}else nt=O[2]-O[4],St=O[2]+O[4],it=O[3]-O[5],Lt=O[3]+O[5],Yt=O[5];nt<A.px+A.r*.7&&St>A.px-A.r*.7&&it<A.py+A.r*.7&&Lt>A.py-A.r*.7&&(U=Math.max(U,Yt))}),U}function $x(v){j0();let A=new Mt,P=new Mt,U=new Mt;A.add(P),P.add(U),U.position.set(0,-Rr(300),0);let O=He=>{let On=new Mt;return He.forEach(zi=>Jx(On,zi)),ge(On)},nt=v.Q.govde,it=[];for(let He=0;He<nt.length;He+=2)it.push(nt.slice(He,He+2));let St=it.map(He=>{let On=O(He);return U.add(On),On}),Lt=v.L.map(He=>{if(He.yok)return null;let On=He.q.pv||[190,200],zi=new Mt,yi=O(He.q.o);return yi.position.set(-_s(On[0]),-Rr(On[1]),0),zi.add(yi),U.add(zi),zi}),Yt=v.Q.cek,me=(Yt[2]+7)*he,le=J0(v,v.H[v.H.length-1])*he,ze=new Mt,we=[-1,1].map(He=>{let On=S(ze,_e(1,me*2,.16),qx,0,0,.36);return On.castShadow=!0,On.userData.s=He,On}),ke=new Mt;[-1,1].forEach(He=>{S(ke,_e(.2,me*2+.4,.5),E,He*(me+.1),0,.2),S(ke,_e(me*2+.4,.2,.5),E,0,He*(me+.1),.2)}),S(ke,_e(me*2,me*2,.06),F,0,0,.02);let mn=ge(ke);ze.add(mn),ze.position.set(_s(Yt[0]),Rr(Yt[1]),le),U.add(ze),A.scale.setScalar(v.o*40),A.position.set(v.X,v.taban,v.z),i.add(A),Jn={d:v,g:A,gv:P,ic:U,govde:St,par:Lt,kn:we,kp:ze,r:me,gel:0},$0(0)}function $0(v){for(let Lt=wa.length-1;Lt>=0;Lt--){let Yt=wa[Lt];(Yt.t+=v)<0||(Yt.v.y-=v*Yt.yc,Yt.m.position.addScaledVector(Yt.v,v),Yt.m.rotation.x+=Yt.w.x*v,Yt.m.rotation.z+=Yt.w.z*v,Yt.m.position.y<Yt.alt&&Yt.v.y<0&&(Yt.v.set(Yt.v.x*.4,0,Yt.v.z*.4),Yt.w.multiplyScalar(.3),Yt.yc=0,Yt.bat||(Yt.bat=Yt.t)),Yt.bat&&Yt.t>Yt.bat+.8&&(Yt.m.position.y-=v*1.6),Yt.t>3.4&&(Wn(Yt.m),wa.splice(Lt,1)))}if(!Jn)return;let{d:A,g:P,gv:U,par:O,kn:nt,r:it}=Jn;Jn.gel=Math.min(1,Jn.gel+v*.7),P.position.y=A.taban-(1-yr(0,1,Jn.gel))*12,U.position.set(A.bx*he,Rr(300)-A.by*he,0),U.rotation.z=-A.ba,O.forEach((Lt,Yt)=>{if(!Lt)return;let me=A.L[Yt],le=me.q.pv||[190,200];Lt.position.set(_s(le[0]+me.dx),Rr(le[1]+me.dy),0),Lt.rotation.z=-me.a});let St=it*(1-A.kapi*.86);nt.forEach(Lt=>{Lt.scale.x=St,Lt.position.x=Lt.userData.s*(it-St/2)})}function bc(v,A,P){v.updateMatrixWorld(!0);let U=new Fi().setFromObject(v),O=U.getCenter(qe(0,0,0)),nt=new Mt;nt.position.copy(O),i.add(nt),nt.updateMatrixWorld(!0),nt.attach(v),wa.push({m:nt,t:-(A||0)*.08,yc:P,alt:Math.min(O.y,(U.max.y-U.min.y)*.3+.2),v:qe((O.x-Jn.d.X)*.22,.7,.9),w:qe(.35,0,-Math.sign(O.x-Jn.d.X||1)*.4)})}function jx(v){let A=Jn.par[v];if(!A)return;let P=new Fi().setFromObject(A),U=P.getCenter(qe(0,0,0));Jn.par[v]=null,bc(A,0,5),ie(U.x,U.y,U.z+.8,1.6,null,12,.9),kt(U.x,U.y,U.z+1,3,2,10521454,0,0,0,.3)}function Qx(){if(!Jn)return;let v=0;Jn.par.forEach(A=>{A&&bc(A,v++,2.6)}),Jn.govde.forEach(A=>bc(A,v++,2.6)),bc(Jn.kp,v,2.6),Wn(Jn.g),Jn=null}function j0(){Jn&&(Wn(Jn.g),Jn=null),wa.forEach(v=>Wn(v.m)),wa=[]}function ty(v,A,P){for(let U=0;U<26;U++)At.push({x:v+(Zt()-.5)*4,y:A+(Zt()-.5)*2,z:P,vx:(Zt()-.5)*7,vy:5+Zt()*5,vz:1+Zt()*4,a:0,b:Zt()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+Zt()*.6,c:"#E2B23C"})}let xf={};function ey(v){if(xf[v])return xf[v];let A=new Mt,P=Kt({kirmizi:11030591,mavi:5010321,sari:12096074}[v],{roughness:.55});return S(A,new dn(.95,20,16).scale(1,1.12,1),P,0,1.75,0),S(A,new Mn(.42,.6,14).rotateX(Math.PI),P,0,.72,0),[-1,1].forEach(U=>S(A,_e(.05,.75,.05),W,U*.28,.12,0,0,0,U*-.3)),xf[v]=ge(A)}let yf=null;function ny(v){if(!yf){let O=new Mt,nt=Kt(10238764,{roughness:.6});S(O,rt(.78,.78,1.9,22),nt),[-.62,.62].forEach(it=>S(O,rt(.82,.82,.16,22),E,0,it,0)),S(O,rt(.7,.7,.06,22),E,0,.95,0),S(O,Ve(Xe([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),H.pirinc,0,.02,.8),S(O,_e(.08,.3,.06),H.siyah,0,.02,.87),S(O,_e(.08,.08,.06),H.siyah,0,-.22,.87),yf=ge(O)}let A=new Mt,P=yf.clone(),U=new ne(ve,x.k);U.castShadow=!0,A.add(P,U),A.userData={b:P,kz:U},v.nes=A,i.add(A),re.push(A)}function iy(v,A){let P=v.nes,U=v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)),O=1-(1-U)*(1-U);P.visible=U>.01,P.position.set(v.x,v.y-(1-O)*(v.y+1.6),v.z),P.userData.b.rotation.z=Math.sin(A*11)*v.sal*.05,P.userData.kz.scale.set(1.5,Math.max(.05,v.y-.95),1.2),P.userData.kz.position.y=-.95-Math.max(.05,v.y-.95)/2}function ry(v,A,P,U,O){let nt=new Mt;S(nt,_e(v,A,.18),k,0,A/2,0),[.2,.5,.8].forEach(St=>S(nt,_e(v,.16,.08),E,0,A*St,.12)),S(nt,_e(.3,A+.3,.4),We,-O*(v/2-.15),A/2,.02);let it=ge(nt);return it.position.set(P,0,U),it.userData.tek=1,i.add(it),re.push(it),it}let $s=new Mt,Sc=new Mt;S($s,rt(.05,.07,3.6,8),E,0,1.8,0);{let v=new Mt;for(let A=0;A<4;A++)S(v,new An(.34-A*.055,.34-(A+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),A%2?z:Kt(11556159,{side:pi}),.21+A*.42,0,0);Sc.add(ge(v))}Sc.position.y=3.5,$s.add(Sc),$s.visible=!1,i.add($s);let vf=0;function sy(v,A,P){$s.visible=!!v,vf=v,v&&$s.position.set(-P,D(A),A)}let _f=[],Ni=null,Mf=0;function ay(v,A,P,U){let O=t.rng(v*313+11),nt=(we,ke,mn,He,On,zi,yi,$r)=>{let Cr=new $n(we,ke,mn);return $r&&Cr.rotateZ($r),[Cr.translate(He,On,zi),yi]};_f=[];let it=li([...[-1,1].flatMap(we=>[-1,1].map(ke=>nt(.22,5,.22,we*1.1,2.5,ke*1.1,"#5f4226"))),nt(3,.2,3,0,5,0,"#75532f"),nt(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new Mn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],nt(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),St=li([[new An(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new Mn(1.25,1.2,8).translate(0,6,0),"#4a331d"],nt(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Lt=li([[new Mn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],nt(.1,.7,.1,0,3.1,0,"#4f3820")]),Yt=li([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([we,ke])=>[new An(.42,.42,2.4,9).rotateX(Math.PI/2).translate(we,ke,0),ke>1?"#7d5a34":"#6f4f2d"])),me=[[],[],[],[]],le=1;for(let we=-16;we>-A;we-=17+O()*9){let ke=Math.floor(O()*4),mn=le*(9.5+O()*4);le=-le,me[ke].push([mn,P(mn,we)-.05,we,1,-le*(.3+O()*.5)])}[it,St,Lt,Yt].forEach((we,ke)=>{me[ke].length&&ft(we,u,me[ke])});let ze=li([0,1,2,3].flatMap(we=>{let ke=we*Math.PI/2;return[[new $n(.16,3,.12).translate(0,1.5,0).rotateZ(ke),"#4f3820"],[new $n(.62,2.1,.05).translate(.38,1.8,0).rotateZ(ke),"#a8987a"]]}));if(me[1].forEach(we=>{let ke=new ne(ze,u),mn=new Mt;mn.position.set(we[0],we[1]+5.3,we[2]),mn.rotation.y=we[4],ke.position.z=1.35,mn.add(ke),Y.add(mn),_f.push(ke)}),U&&v>1){let we=Ii(512,208,yi=>{yi.fillStyle=U[0]==="BOSS"?"#A97540":"#8F3F2C",yi.fillRect(0,0,512,208),yi.fillStyle="#CDB083",yi.textAlign="center",yi.font="900 84px Arial,sans-serif",yi.fillText(U[0],256,92),yi.font="900 52px Arial,sans-serif",yi.fillText(U[1],256,168,490)}),ke=8.2,mn=-22,He=new Mt,On=new ne(li([nt(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),nt(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),nt(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),u),zi=new ne(new Nn(3.9,1.58).translate(0,2.9,.07),new Ci({map:we}));zi.name="tabela",zi.userData.tekD=1,He.add(On,zi),He.position.set(ke,P(ke,mn),mn),He.rotation.y=-.3,Y.add(He)}if(Ni&&(Ni.geometry.dispose(),i.remove(Ni),Ni=null),v>=3){let ke=new En,mn=new Float32Array(270);ke.setAttribute("position",new Fn(mn,3));let He={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[et.bitki];Ni=new rl(ke,new io({color:He[0],size:He[1],transparent:!0,opacity:.7,depthWrite:!1})),Ni.userData={L:Array.from({length:90},()=>[O()*34,O()*13,O()*30]),H:He},Ni.frustumCulled=!1,i.add(Ni)}}function oy(v,A){if(_f.forEach(St=>{St.rotation.z-=v*(.25+Math.abs(A)*.4)}),$s.visible){let St=Math.min(1,Math.abs(vf)*1.3);Sc.rotation.set(0,vf>0?0:Math.PI,-(1-St)*1.35+Math.sin(Mf*2.2)*.05)}if(!Ni)return;Mf+=v;let{L:P,H:U}=Ni.userData,O=Ni.geometry.attributes.position,nt=r.position.z,it=(St,Lt)=>(St%Lt+Lt)%Lt;Ni.userData.x=(Ni.userData.x||0)+v*(A*6-U[3]*.5),P.forEach((St,Lt)=>{O.setXYZ(Lt,it(St[0]+Ni.userData.x,34)-17,it(St[1]-Mf*U[2],13),nt-5-it(St[2]+nt,30))}),O.needsUpdate=!0}return n.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:j,icAc:zx,icKam:Bx,icFzYon:Fx,dronKam:Ox,dereKoy:gc,deneme:Wx,resimVar:Xx,topAl:Ue,topRenk:ce,halka:B,isaret:tt,robotDagil:Rt,hazirla:Kx,kayma:cr,boyut:I,bolumKur:Vt,tankTak:Ea,get tank(){return q},get dev(){return Si},kamera:r,duragan:Rn,durus:Ar,menuKam:Kn,ekran:mf,isin:Hx,hedefKur:pt,hedefSil:vt,hedefCiz:mt,rayTakim:Ft,ipTakim:Ht,kutuTakim:pe,takimGit:xc,sandikKoy:xe,kutukKoy:fn,projektor:dc,dusecek:pc,askerCam:nn,askerKoy:Yn,askerEn:Gi,dronTakip:uf,fkRenk:Ph,sandikSil:Io,devKur:hf,devYik:df,parcala:ie,duman:kt,mermiAl:ht,mermiKoy:ot,nisanCiz:ue,izCiz:Ie,yuk:D,siperTakim:vn,plakaKoy:xn,kapiKoy:ry,bossKoy:$x,bossOn:J0,bossDok:jx,bossYik:Qx,altinSac:ty,ruzgarKoy:sy,carkKoy:ni,nesneSil:oe,bariyer:on,bariyerAc:Zr,bariyerSil:ii,adim:Gx,ciz:Vx,olc:T,garajCiz:Z0,resim:Yx,geriDon:_,temizle:fe,bilgi:()=>({kal:h,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var dt=function(n){return document.getElementById(n)},jt=window.CIZ,ui=window.BOSS,bn=Math.PI*2,en=Math.random,_a=window.TK_DENE||"",Bh=_a+"tk_kayit",Zg=_a+"tk_kayit_yedek",qg="tk_ayar";function ql(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0},pr:{}}}function br(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function Pn(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function xs(n,t){if(!t||typeof t!="object")return n;var e=ql();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(Pn(n[i],1e8),Pn(t[i],1e8))}),e.bol=Math.max(1,Pn(n.bol,9999),Pn(t.bol,9999)),e.gv=Math.max(1,Pn(n.gv,6),Pn(t.gv,6)),e.nm=Math.max(Pn(n.nm,Jl),Pn(t.nm,Jl)),e.hz=Math.max(Pn(n.hz,$l),Pn(t.hz,$l)),Oh.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(jt.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(r){/^\d{1,4}$/.test(r)&&(e.yl[r]=Math.max(e.yl[r]||0,Pn(i[r],3)))})}),ui.SIRA.forEach(function(i){var r=Math.max(Pn((n.bs||{})[i],9999),Pn((t.bs||{})[i],9999));r&&(e.bs[i]=r)}),e.dn=T0(n.dn,t.dn),e.pr=S0(n.pr,t.pr),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Jl=12,$l=10,Oh=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],Yr=[null,{ad:"Kar Leopar\u0131",p:2500,y:"H\u0131zl\u0131d\u0131r, karda daha da h\u0131zlan\u0131r."},{ad:"\xC7\xF6l Akrebi",p:3500,y:"Uzun namlu: ni\u015Fan \xE7izgisi \xE7ok uzar, mermi g\xFC\xE7lenir."},{ad:"Nehir Timsah\u0131",p:4500,y:"Tepelerde az sallan\u0131r, yana \xE7abuk ka\xE7ar."},{ad:"F\u0131rt\u0131na Kartal\u0131",p:6e3,y:"En \xE7abuk dolduran tank. Makinelisi iki kat g\xFC\xE7l\xFC."},{ad:"Da\u011F Ejderi",p:8e3,y:"\u0130ki kalkan fazla. Mermisi en g\xFC\xE7l\xFC olan."}],_b=["","\xC7elik","G\xFC\xE7lendirilmi\u015F","Efsane"],jl={db:{ad:"Dozer b\u0131\xE7a\u011F\u0131",p:[900,1600,2600],y:["Yola k\xFCt\xFCkler \xE7\u0131kar: it, yoldan at, alt\u0131n kazan.","Di\u015Fli b\u0131\xE7ak: daha \xE7ok ve kal\u0131n k\xFCt\xFCk, daha \xE7ok alt\u0131n.","Kanatl\u0131 b\u0131\xE7ak: kocaman kayalar\u0131 da iter."]},kp:{ad:"Kar paleti",p:[900,1600,2600],y:["Geni\u015F palet: yana daha \xE7abuk ka\xE7ars\u0131n.","\xC7elik pen\xE7eler: karda kaymaz, h\u0131zlan\u0131r.","En geni\u015F palet: yana en \xE7abuk ka\xE7an tank."]},zh:{ad:"Ek z\u0131rh",p:[1100,1900,3e3],y:["Kalkan\u0131n 4 olur.","\xC7ift s\u0131ra z\u0131rh: kalkan\u0131n 5 olur.","Alt\u0131n kenarl\u0131 z\u0131rh: kalkan\u0131n 6 olur."]},pj:{ad:"Projekt\xF6r",p:[800,1400,2300],y:["Merminin d\xFC\u015Fece\u011Fi yeri sar\u0131 halkayla g\xF6sterir.","\u0130kiz projekt\xF6r: hedefi tutturunca halka ye\u015Fil olur.","D\xF6rtl\xFC projekt\xF6r: en uzun ni\u015Fan \xE7izgisi, en geni\u015F \u0131\u015F\u0131k."]},mt:{ad:"Motor",p:[1e3,1700,2800],y:["\u0130ki egzoz: tank h\u0131zlan\u0131r.","Turbo fan: daha h\u0131zl\u0131.","\xC7ift t\xFCrbin: en h\u0131zl\u0131 tank."]},rd:{ad:"Radar",p:[1e3,1800,2900],y:["Her durakta bir hedefi i\u015Faretler: ona vuru\u015Fun g\xFC\xE7l\xFC.","\xC7anak radar: 2 hedef i\u015Faretler, vuru\u015Fun daha g\xFC\xE7l\xFC.","\xDC\xE7 panelli radar: 3 hedef i\u015Faretler, dronlar en \xE7abuk."]}},Gs=["db1","kp1","t1","zh1","pj1","db2","t2","mt1","rd1","kp2","zh2","t3","pj2","db3","mt2","t4","rd2","kp3","zh3","pj3","t5","mt3","rd3"];function ya(n){return V.gv>=(n[0]==="t"?6:3)&&Gs.indexOf(n)<=V.pr.n}function Mb(n){return n[0]==="t"||+n[2]==1||V.pr[n.slice(0,2)]>=+n[2]-1}function Jg(n){return n[0]==="t"?!!V.pr.ac[n[1]]:V.pr[n.slice(0,2)]>=+n[2]}function $g(n){return n[0]==="t"?0:jl[n.slice(0,2)].p[+n[2]-1]}function b0(n){return n[0]==="t"?Yr[+n[1]].ad:_b[+n[2]]+" "+jl[n.slice(0,2)].ad.toLocaleLowerCase("tr")}function S0(n,t){n=n||{},t=t||{};var e={n:Math.max(Pn(n.n,1e6),Pn(t.n,1e6)),fn:Math.max(Pn(n.fn,1e6),Pn(t.fn,1e6)),fa:Pn(t.fa===void 0?n.fa:t.fa,1),fr:Pn(t.fr===void 0?n.fr:t.fr,11),ac:{},tp:0,ia:n.ia||t.ia?1:0};Object.keys(jl).forEach(function(s){e[s]=Math.max(Pn(n[s],3),Pn(t[s],3))});for(var i=1;i<Yr.length;i++)((n.ac||{})[i]||(t.ac||{})[i])&&(e.ac[i]=1);var r=t.tp===void 0?n.tp:t.tp;return e.tp=e.ac[r]?+r:0,e}var _o=[1,3,6,9],jg=["H\u0131zl\u0131 gider, kocaman f\xFCzesi bir s\xFCr\xFC hedefi birden vurur.","F\xFCzesi daha \xE7abuk dolar.","Turbo motor: daha da h\u0131zl\u0131.","\xC7ift f\xFCze: iki yeri birden vurur!"];function tf(){return V.pr.fn>=_o[0]}function hi(){return tf()&&!!V.pr.fa}function Ql(){return _o.filter(function(n){return V.pr.fn>=n}).length-1}function Sr(n){return V.pr.tp===n&&V.gv>=6}function E0(){return!!M&&lx(M.b,M.gr)===2}function Pg(){return(hi()?Ql()>1?.32:.24:0)+1+.07*V.pr.mt+(Sr(1)?.1:0)+(E0()?.05*Math.max(0,V.pr.kp-1)+(Sr(1)?.12:0):0)}function bb(){return(hi()?.15:0)+1+.15*V.pr.kp+(Sr(3)?.25:0)}function Mo(){return 3+V.pr.zh+(Sr(5)?2:0)}function Sb(){return(hi()?1.35:1)*(Sr(5)?1.2:Sr(2)?1.1:1)}var kg=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function Qg(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function tx(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function $i(n){return Math.pow(1.22,n)}function Eb(n){return .85*Math.pow(.915,n)}function Vs(){return Math.max(0,V.kz-V.hc)}var Tb=[700,1300,2200,0];function ex(){var n=kg[0],t=null;return kg.forEach(function(e){V.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var nx=_a+"tk_boss",V=xs(xs(ql(),xs(xs(ql(),br(Zg)),br(Bh))),{bs:br(nx)||{},sb:(br(Bh)||{}).sb}),f0=_a+"tk_dron";function T0(n,t){return n=n||{},t=t||{},{lz:Math.max(Pn(n.lz,3),Pn(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(Pn(n.rb,1e6),Pn(t.rb,1e6))}}V.dn=T0(V.dn,br(f0));var d0=_a+"tk_parca";V.pr=S0(V.pr,br(d0)||void 0);function Ab(){V.pr.ia||(V.pr.ia=1,Object.keys(V.pr.ac).forEach(function(n){V.kz+=Yr[n].p}),Oi())}Ab();_a&&(V.kz=Math.max(V.kz,V.hc+9e4),V.pr.n=Math.max(V.pr.n,30),V.pr.fn=Math.max(V.pr.fn,9),V.sl.dr=1,V.dn.bd=1);function Oi(){try{V=xs(xs(ql(),br(Bh)),V);var n=JSON.stringify(V);localStorage.setItem(Bh,n),localStorage.setItem(Zg,n),localStorage.setItem(nx,JSON.stringify(V.bs)),V.dn=T0(V.dn,br(f0)),localStorage.setItem(f0,JSON.stringify(V.dn)),V.pr=S0(br(d0),V.pr),localStorage.setItem(d0,JSON.stringify(V.pr))}catch{}}var ix=_a+"tk_ad",ki=Object.assign({ad:{},pl:{},g:{}},br(ix)||{});function A0(){try{localStorage.setItem(ix,JSON.stringify(ki))}catch{}}function wb(n){return ki.ad[n]||(n?Yr[n].ad:jt.GOVDE[V.gv].ad)}var hn=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0,goz:0},br(qg)||{});function ac(){try{localStorage.setItem(qg,JSON.stringify(hn))}catch{}}var tn=null,Gl,tc,Hh,p0,Rb=[0,.28,.6];function Hn(){if(tn){tn.state!=="running"&&tn.resume();return}try{tn=new(window.AudioContext||window.webkitAudioContext)}catch{return}Gl=tn.createGain(),Gl.connect(tn.destination),tc=tn.createGain(),tc.connect(Gl),Hh=tn.createGain(),Hh.connect(Gl),p0=tn.createBuffer(1,tn.sampleRate,tn.sampleRate);for(var n=p0.getChannelData(0),t=0;t<n.length;t++)n[t]=en()*2-1;w0()}function w0(){tn&&(Gl.gain.setTargetAtTime(Rb[hn.ses],tn.currentTime,.08),tc.gain.setTargetAtTime(hn.muzik?.5:0,tn.currentTime,.15))}function ci(n,t,e,i,r,s,a){var o=tn.createOscillator(),l=tn.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(s||Hh),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function or(n,t,e,i,r){var s=tn.createBufferSource(),a=tn.createBiquadFilter(),o=tn.createGain();s.buffer=p0,s.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),s.connect(a),a.connect(o),o.connect(r||Hh),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.start(n,en()*.5),s.stop(n+t+.03)}var Cb={kf:function(n){or(n,.42,.42,1500),ci(210,n,.26,"triangle",.28,null,85)},top:function(n){or(n,.32,.55,900+V.nm*20),ci(130-V.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){or(n,.06,.14,2200)},roket:function(n){or(n,.7,.3,1800)},havan:function(n){ci(90,n,.35,"sine",.7,null,45),or(n,.2,.3,500)},tik:function(n){ci(240,n,.09,"square",.1),or(n,.08,.3,1500)},kir:function(n){or(n,.22,.55,2600),or(n+.05,.2,.35,1300),ci(170,n,.12,"square",.13,null,80)},buyuk:function(n){or(n,1.1,.7,1500),ci(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)or(n+.12+t*.11,.12,.3,2400)},tam:function(n){ci(880,n,.12,"sine",.2),ci(1318,n+.08,.2,"sine",.18)},celik:function(n){ci(620,n,.22,"triangle",.16),ci(930,n,.16,"sine",.1)},yanlis:function(n){ci(200,n,.16,"sine",.25)},yumus:function(n){or(n,.3,.4,700),ci(120,n,.18,"sine",.3,null,70)},lazer:function(n){ci(330,n,.8,"sine",.07,null,392),ci(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){ci(t,n+e*.09,.32,"triangle",.26)}),or(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){ci(t,n+e*.13,.3,"triangle",.26),ci(t/2,n+e*.13,.3,"square",.05)})}};function Te(n){tn&&hn.ses&&tn.state==="running"&&Cb[n](tn.currentTime)}var zn={t:0,a:0,ac:!1,r:null};function Ib(n){if(tn){var t=jt.rng(n*77+5),e=[0,3,5,7,10];zn.m=[];for(var i=0;i<32;i++)zn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);zn.k=[98,110,87,104][n%4],zn.a=0,zn.t=tn.currentTime+.1,zn.ac=!0}}function Dg(n,t,e,i){var r=tn.createOscillator(),s=tn.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.connect(s),s.connect(tc),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e*.4),s.gain.linearRampToValueAtTime(1e-4,t+e),r.start(t),r.stop(t+e+.03)}function Pb(){if(!(!tn||!zn.ac||!hn.muzik||!hn.ses||tn.state!=="running"))for(zn.t<tn.currentTime-.5&&(zn.t=tn.currentTime+.05);zn.t<tn.currentTime+.22;){var n=zn.a,t=zn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(Dg(t*2,zn.t,3.6,.05),Dg(t*3,zn.t,3.6,.035));var e=zn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&ci(zn.k*2*Math.pow(2,e/12),zn.t,.24,"triangle",.13,tc),zn.t+=.155,zn.a++}}var rx=dt("sahne"),$=Ig(rx,jt),Sn=1,kn=1,Gh="";function sx(){Sn=innerWidth,kn=innerHeight,$.boyut(Sn,kn),un==="garaj"&&rc(1)}function kb(){return JSON.stringify([V.gv,V.nm,V.sb,V.sl,V.dn.lz,V.dn.bd,Ws()])}function Ws(){var n=V.pr;return{tp:V.gv>=6?n.tp:0,pr:{db:n.db,kp:n.kp,zh:n.zh,pj:n.pj,mt:n.mt,rd:n.rd},kit:M&&M.gr?M.gr.kit:void 0,pl:ki.pl[V.gv>=6?n.tp:0]||"",fk:hi()?1:0,fr:n.fr,fs:Ql()}}var ec="",Lg="";function Ks(){var n=kb();if(ec!==n){ec=n;var t=JSON.stringify([V.sl.dr,V.dn.lz,V.dn.bd]);if($.tankTak(Object.assign({gv:V.gv,nm:V.nm,sl:V.sl,boya:V.sb},Ws())),un==="oyun"&&Lg===t)return $.tank;Lg=t,$.filo.kur(V.sl.dr?V.dn.lz:-1,V.dn.bd),un==="oyun"&&M&&dx()}return $.tank}function R0(n,t,e,i){var r=n+"|"+t+"|"+e;if(Gh===r){$.temizle();return}Gh=r,$.bolumKur(n,t,e,i,ui.tabela(t))}var un="menu",M=null,Re=0,Be=0,wn=1,Db=42,bi=26,oc=18,ax=7.2,va=17,lc=4.2,Di={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},cn=0,Vr=0,yo=0,Ng=0,nc=3,mi=0,Xl=0,Yl=0,Ol=0,Hl=0,Gr=0,Ji=.08,Vh=0,Nh=0,xi=!1,zg=0,Ug=0,To=0,Ao=0,ys=0,Wh=0;var Li=[];function Ma(){return $.kamera.position.clone()}var qn=Ma(),ic=Ma(),ox=Ma(),ji={x:0,y:0,p:null},Je={x:0,y:0,p:null};function C0(n){return Math.max(-1,Math.min(1,n))}function I0(){return C0((Di.ileri?1:0)-(Di.geri?1:0)+ji.y)}function P0(){return C0((Di.ksag?1:0)-(Di.ksol?1:0)+ji.x)}var Ys={kar:{ad:"Karl\u0131 yol",tn:2,kit:"zincir",tank:1,ipucu:"Yol kaygan. Kaymayan bir \u015Fey laz\u0131m!",renk:"#DCE5EA"},col:{ad:"\xC7\xF6l yolu",tn:1,kit:"filtre",tank:2,ipucu:"Kum motora doluyor. Kumu tutan bir \u015Fey laz\u0131m!",renk:"#D9A869"},dere:{ad:"Dere yolu",tn:0,kit:"snorkel",tank:3,ipucu:"Yolu dereler kesiyor. Suda nefes alan bir \u015Fey laz\u0131m!",renk:"#7FA7B4"}},Fg={zincir:"Kar zinciri",filtre:"Kum filtresi",snorkel:"\u015Enorkel"};function ef(n){return n>=8&&!!V.sl.dr&&!ui.bossMu(n)&&n%4===2}function m0(n){var t=Object.keys(Ys),e=Math.floor(n/4),i=e%3,r=e%2;return[0,1].map(function(s){var a=s===r;return{ar:t[(i+s)%3],zor:a,D:Lb(n,a)}})}function Lb(n,t){var e=ui.duraklar(n,jt.rng),i=e.length-1;return(t?[1,2,i-1]:[Math.max(1,i-2)]).forEach(function(r){r>0&&r<i&&(e[r]="robot")}),e}function Nb(n){return n.filter(function(t){return t==="robot"}).length}function k0(){var n=M&&M.gr;return!!n&&(n.kit===Ys[n.ar].kit||Sr(Ys[n.ar].tank))}function zh(n){return!!(M&&M.gr&&M.gr.ar===n&&!k0())}function lx(n,t){return t?Ys[t.ar].tn:bo(n)}function bo(n){return Math.floor((n-1)/3)%jt.TEMA.length}function zb(n){return 1+.17*Math.min(n-1,60)}var Bg=["kale","cark","gemi","ucak","robot"];function Ub(n){var t=ui.duraklar(n,jt.rng);if(n>=6){var e=ui.bossMu(n)||!ui.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function Xh(){return $i(V.nm)*(V.sl.ry?1.3:1)}var cx=.35;function Fb(n){return Math.min(5,Math.floor(V.dn.rb/4),Math.floor((n-6)/4))}var D0={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function Mr(n){var t=-M.sx,e=$.duragan(t),i=$.tank.olcu,r=Math.max(kn*.17,96),s=t-n,a=$.kayma(),o=$.isin(Sn*.955,r,s,e),l=$.isin(Sn*.045,r,s,e),c=ux(e),u=$.isin(Sn/2,c.y0-kn*.012,s,e),d=a?$.isin(Math.min(Sn*.5,c.x1+Sn*.012),kn*.4,s,e).x:0,f=Math.max(-13,l.x),h=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:h,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,u.y),z:s}}function ux(n){var t=$.tank.olcu,e=-M.sx,i=$.yuk(-M.sx),r=1e9,s=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var u=$.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);r=Math.min(r,u.x),s=Math.max(s,u.x),a=Math.min(a,u.y)})})}),{x0:r,x1:s,y0:a}}function Vl(n,t,e){for(var i=$.duragan(-M.sx),r=ux(i),s=[],a=0,o=[14.5,17.5,20.5].map(Mr);s.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var u=$.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=u.x,c.ey=u.y,c.er=t*u.k,!(c.ey+c.er*.8>r.y0&&c.ex+c.er*.8>r.x0&&c.ex-c.er*.8<r.x1)&&s.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&s.push(c)}return s}function hx(){var n=M.b,t=M.D[M.di],e=jt.rng(n*131+M.di*37+3),i=zb(n),r=[],s=["yuvarlak","kare","kalkan"],a=Sn<kn*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(V.gv-1)*.035),l;M.gorev=null,M.tip=t,M.duvar=[],M.donen=null,M.dv=0,M.rz=ui.ruzgar(n,M.di,t,jt.rng),$.ruzgarKoy(M.rz,-M.sx-$.tank.olcu.L*.5-2.6,$.tank.olcu.en+nc+1);function c(zt){return zt=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:s[Math.floor(e()*3)],tip:"dik",faz:e()*bn,sal:0,gel:-r.length*.12,no:"",hiz:1,x:0,y:0,z:0},zt),zt.bx=zt.x,zt.by=zt.y,zt.mhp=zt.hp,$.hedefKur(zt),r.push(zt),zt}function u(zt,Et,Ue,ce,de){var B=Ue*.95;M.duvar.push({plaka:!0,x:zt,w:Ue,h:B,by:Et,z:ce,g:Ue*1.05,hiz:de,faz:e()*bn,m:$.plakaKoy(Ue,B,zt,ce)})}if(t==="dev"){Kb(i,e,u);return}if(t==="boss"){Bb(i);return}function d(zt){for(var Et=Mr(18.5),Ue=Math.max(1.15,Math.min(o,(Et.x1-Et.x0)/zt/2.3)),ce=2.7+Math.min(1,n*.06),de=[],B=0;B<zt;B++){var R=Et.x0+Ue+(Et.x1-Et.x0-2*Ue)*(zt<2?.5:B/(zt-1));c({x:R,y:Ue+.35,z:Et.z,r:Ue}),de.push({x:R,w:Ue*2+.4,h:Math.min(3.5,ce*(.85+e()*.25)),z:Et.z+2.9})}$.siperTakim(de,Et.z),de.forEach(function(st){st.y0=0,st.y1=st.h,M.duvar.push(st)})}var f=Math.min(6,4+Math.floor(n/4)),h=Mr(va),p=(h.x0+h.x1)/2,y=h.x1-h.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var g=[],m=t==="karma"?2.6:h.y1-Math.max(h.y0,.3),_=Math.max(2,Math.min(f,Math.floor(m/1.9))),T=Math.min(o,m/_/2*.98,f>_?Math.max(.7,y/4-.45):9);for(f=Math.min(f,_*2),l=0;l<_;l++)g.push(h.y1-T-(m-2*T)*(l/(_-1)));for(l=0;l<f;l++){var b=l%_,I=b+_<f||l>=_,w=l>=_?1:-1;c({tip:"ray",y:g[b],x:I?p+w*y/4:p,z:h.z,r:T,g:(I?y/4:y/2)-T-(I?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}$.rayTakim(h.x0+.3,h.x1-.3,g,h.z),t==="karma"&&d(2)}else if(t==="ip"){f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,y/f/2.3);var x=[e()*bn,e()*bn],E=[1.1+e()*.3,1.1+e()*.3];for(l=0;l<f;l++)c({tip:"ip",faz:x[l%2],x:h.x0+2+(y-4)*((l+.5)/f),y:h.y1,z:h.z+(l%2?-.5:.5),ip:o+1.1+e()*Math.max(.3,h.y1-h.y0-2*o-1.2),hiz:E[l%2]});$.ipTakim(h.x0+.9,h.x1-.9,h.y1,h.z,.5)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,y/f/2.15);var F=[];for(l=0;l<f;l++){var z=h.x0+o+(y-2*o)*(f<2?.5:l/(f-1)),W=Math.max(h.y0+o*.9,3);F.push([z,1.9]),c({tip:"cik",x:z,y:.4,z:h.z,yuk:W+e()*Math.max(.2,h.y1-o-W)-.4,hiz:.75+e()*.35,r:o})}$.kutuTakim(F,h.z)}else if(t==="donen"){var k=Math.min(3.6,y/2-o-.2,(h.y1-h.y0)/2-o*.6),L=n<7?4:5;k<o*1.75&&(o=k/1.75);var D=Math.max(k+o+.4,h.y0+k+o*.6);for(M.donen={x:p,y:D,z:h.z,r:k,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:$.carkKoy(p,D,h.z,k,L)},l=0;l<L;l++)c({tip:"donen",faz:l*bn/L,x:p,y:D,z:h.z})}else if(t==="araba"){f=n<9?3:4;var X=[15,18,21,16.5];for(l=0;l<f;l++){var Y=Mr(X[l]),N=(Y.x1-Y.x0)/2-o-.2;c({tip:"araba",x:(Y.x0+Y.x1)/2,y:o+1+l%2*1.1,z:Y.z,g:N,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,y/f/2.4),l=0;l<f;l++){var et=h.x0+o+(y-2*o)*(l/(f-1)),q=Math.max(h.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,h.y1-2*o-.6));c({x:et,y:q,z:h.z}),u(et,q,o*2.3,h.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"balon",x:h.x0+o+.3+(y-2*o-.6)*(l/(f-1)),y:Math.max(h.y0,.4)+o*.5,z:h.z-l%2*2,yuk:Math.max(2.4,h.y1-Math.max(h.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var lt=y<11?1:2,Z=Math.min(o,1.15),ft=Z*2.05;for(l=0;l<lt;l++){var Vt=p+(lt<2?0:(l-.5)*y*.52),ct=Math.max(h.y0+.9,1.2);c({tip:"fici",x:Vt,y:ct,z:h.z-l*1.1,r:.95,hp:i*.4}),[[-ft,.35],[ft,.35],[0,ft*1.12]].forEach(function(zt){c({x:Vt+zt[0],y:ct+zt[1],z:h.z-.4-l*1.1,r:Z,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var gt=Math.max(2.9,4.4-n*.06),At=e()*bn,Ct=.6+Math.min(.4,n*.01),_t=y*.62,bt=Math.min(6.4,h.y1*.8),Zt=Math.max(1.2,y/2-gt/2-1.6);for([-1,1].forEach(function(zt){M.duvar.push({plaka:!0,yan:!0,x:p,x0:p+zt*(_t+gt)/2,w:_t,h:bt,z:h.z+2.4,g:Zt,hiz:Ct,faz:At,y0:0,y1:bt,m:$.kapiKoy(_t,bt,p+zt*(_t+gt)/2,h.z+2.4,zt)})}),o=Math.min(o,y/9),l=0;l<4;l++)c({x:h.x0+o+.4+(y-2*o-.8)*(l/3),y:Math.max(h.y0,.4)+o+e()*Math.max(.3,Math.min(bt-1.4,h.y1-2*o)-Math.max(h.y0,.4)-o),z:h.z})}else if(t==="kacak")Vl(2,o,e).forEach(function(zt){c({tip:"kacak",x:zt.x,y:zt.y,z:zt.z})});else if(t==="robot"){var ie=M.ras=Fb(n),be=Math.min(4,2+Math.floor((ie+1)/2)),De=ie<1?0:ie<3?1:2,yt=Mr(15.5),kt=Mr(23),It=Math.max(yt.x0,kt.x0)+1,Gt=Math.min(12.5,yt.x1,kt.x1)-1;Gt-It<4&&(Gt=Math.min(8.5,kt.x1),It=Math.max(-6,Gt-6)),M.alan={x0:It,x1:Gt,z0:yt.z,z1:kt.z},M.atB=3.4;var Ot=ie<2?0:ie<4?1:2;for(l=0;l<be;l++){var Me=It+(Gt-It)*((l+.5)/be);c({tip:"robot",atar:l>=be-De?1:0,tn:l+M.di,x:Me,y:1.55,z:yt.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,Xh()*(ie?1.6:.9)),guc:l>=be-Ot?1:0,sekil:"yuvarlak",renk:l>=be-De?"kirmizi":"mavi",hz:.95+ie*.09+e()*.25,bekR:.3+l*.35})}}else if(t==="renk"){var Qt=["kirmizi","mavi","sari","yesil"],ye=Qt[Math.floor(e()*4)],ve=Qt.filter(function(zt){return zt!==ye})[Math.floor(e()*3)];Vl(7,o*.96,e).forEach(function(zt,Et){c({x:zt.x,y:zt.y,z:zt.z,r:o*.96,renk:Et<4?ye:ve})}),M.gorev={tur:"renk",renk:ye}}else if(t==="sira"){for(var re=[];re.length<4;){var J=1+Math.floor(e()*Math.min(99,12+n*3));re.indexOf(J)<0&&re.push(J)}Vl(4,o*1.12,e).forEach(function(zt,Et){c({x:zt.x,y:zt.y,z:zt.z,r:o*1.12,renk:"mavi",no:re[Et]})}),M.gorev={tur:"sira"}}else if(Vl(f,o,e).forEach(function(zt,Et){var Ue=t==="zirh"&&Et%2===0;c({x:zt.x,y:zt.y,z:zt.z,zirh:Ue,hp:Ue?i*2.4:i})}),t==="altin"){var Ye=Mr(22.5);c({tip:"ray",x:(Ye.x0+Ye.x1)/2,y:Ye.y1-o*.9,z:Ye.z,g:(Ye.x1-Ye.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),$.rayTakim(Ye.x0+.3,Ye.x1-.3,[Ye.y1-o*.9],Ye.z)}n>=20&&!M.gorev&&r.forEach(function(zt,Et){!zt.zirh&&zt.tip!=="fici"&&zt.tip!=="kacak"&&zt.tip!=="robot"&&(Et+M.di)%3===0&&(zt.zirh=!0,zt.hp=zt.mhp=zt.hp*1.8,$.hedefSil(zt),$.hedefKur(zt))}),r.forEach(function(zt){zt.guc&&(zt.hp=zt.mhp=Math.max(i*3.2,Xh()*(5+Math.min(3,(M.ras-2)*.7))))}),M.T=r,M.hal="vur",nS();var fe=M.gorev;an(t==="renk"?"Yaln\u0131z "+D0[fe.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:M.ras===2&&!M.gucS&&(M.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":M.ras<1?"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!M.di?hn.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(M.rz?" R\xFCzg\xE2r "+(M.rz>0?"\u25B6":"\u25C0"):""),fe?0:2800)}function Bb(n){var t=Mr(20),e=M.boss&&!M.boss.dus?M.boss:null,i=e||ui.kur(M.b,n,60),r=t.x1-t.x0;!e&&M.b>=15&&(i.top=0,i.H.forEach(function(s){s.hp=Math.max(s.hp,Xh()*(s.cek?8:2.2)),i.top+=s.hp})),i.o=Math.min(.0275,r/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(r-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,M.boss=i,$.bossKoy(i),M.T=i.H.filter(function(s){return!s.pr||!s.pr.yok}).map(function(s){var a={tip:"boss",q:s,cek:s.cek,r:s.r*i.o*1.08,hp:s.can===void 0?s.hp:s.can,mhp:s.hp,guc:s.cek&&M.b>=15?1:0,renk:s.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:s.zirh,x:0,y:0,z:i.z+$.bossOn(i,s)*i.o+.14};return $.hedefKur(a),a}),M.hal="vur",e||an(i.Q.cag,2600)}function L0(n,t,e){var i=M.boss,r=ui.yeri(i,e,n,t);return{x:i.X+(r.x-190)*i.o,y:i.taban+(400-r.y)*i.o}}function Ob(n){var t=M.boss,e=n.q.pr,i=t.Q;$.bossDok(e.no),e.yok=!0;var r=M.T.filter(function(s){return!s.cek}).length;r?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(s){return t.p[s].yok})?an(i.dus,2400):an("Par\xE7a koptu! Kalan: "+r,1500):(t.asama=2,t.kt=0,Te("celik"),an("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function Hb(n){var t=M.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,$.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),$.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),an(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function Gb(){var n=M.boss,t=L0(190,200),e=!V.bs[n.id],i=ui.odul(M.b,e);n.dus=1,$.bossYik(),M.at.forEach(function(s){$.sandikSil(s.m)}),M.at=[],Te("buyuk"),V.bs[n.id]=(V.bs[n.id]||0)+1,M.odul=i,M.ilk=e,vs(i);for(var r=0;r<9;r++)$.duman(t.x+(en()-.5)*330*n.o,t.y+(en()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);$.altinSac(t.x,t.y,n.z+2),Zs(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),B0(),an(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function Vb(n){var t=M.boss;if(t&&M.hal==="vur"&&!t.dus&&(ui.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-M.b*.05)+en()*1.2;var e=L0(t.Q.at[0],t.Q.at[1]),i=2.3,r=8,s=(en()-.5)*4,a=-Be-$.tank.olcu.L*.3,o=t.z+2.2,l=$.sandikKoy(e.x,o,1.3);Te("roket"),M.at.push({m:l,x:e.x,y:e.y,z:o,vx:(s-e.x)/i,vy:(1.4+$.yuk(a)-e.y)/i+r*i/2,vz:(a-o)/i,yc:r,a:0,r:.95}),M.atS||(M.atS=1,an("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function cc(n){if($.sandikSil(n.m),n.tur){$.duman(n.x,n.y,n.z,4,1.5,$.topRenk());return}$.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),$.duman(n.x,n.y,n.z,2,1.1)}function Wb(n,t,e,i){for(var r=0;r<M.at.length;r++){var s=M.at[r],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((s.x-t)*a+(s.y-e)*o+(s.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-s.x,e+o*c-s.y,i+l*c-s.z)<s.r+n.r){var u=6+Math.min(24,Math.floor(M.b/2));return M.at.splice(r,1),cc(s),Te("kir"),vs(u),Zs(s.x,s.y+1,s.z,"Havada! +"+u,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&M.isabet++),!0}}return!1}function Xb(n){Te("buyuk"),$.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),$.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),M.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&xa(t,1e6,!1,!1)}),an("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function Yb(n){var t=Vl(6,n.r,en).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!M.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function Kb(n,t,e){var i=Bg[(M.b-1)%Bg.length],r=jt.DEV[i],s=Mr(19),a=r.don?344:400,o=Math.max(0,s.y0-.7),l=Math.min(.0285,(s.x1-s.x0)/(r.asili?450:392),(s.y1+(r.asili?2.4:.5)-o)/(r.asili?440:a));r.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(s.x0+s.x1)/2,u=$.devKur(i,l,c,o,s.z);M.dev={tip:i,o:l,x:c,y:o,z:s.z,don:r.don,asili:r.asili,aci:0,dus:0,pv:r.don?172:200},M.T=r.P.map(function(d,f){var h=f===r.P.length-1,p={tip:"dev",son:h,kilit:h,px:d[0],py:d[1],r:d[2]*l*1.06,hp:h?n*3.2:n*1.5,mhp:h?n*3.2:n*1.5,renk:h?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!h&&M.b>5&&f%2===0,x:0,y:0,z:s.z+u+.25};return $.hedefKur(p),p}),M.b>=3&&e(c,o+250*l,128*l,s.z+u+2.6,.8+Math.min(.6,M.b*.03)),M.hal="vur",an(r.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function Zb(n,t){var e=M.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,r=(n.py-e.pv)*e.o,s=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-r*s,n.y=e.y+(400-e.pv)*e.o-(i*s+r*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=M.boss,l=n.q,c=L0(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var u=Re*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){u=(Re*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,u*9,(1-u)*9)),n.x=n.bx+Math.sin(Re*.8+n.faz*9)*.3,n.y=n.by+u*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){qb(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=M.donen,f=Re*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(u)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(u)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var h=Math.max(0,Math.min(1,.5+Math.sin(u)*1.15));h=h*h*(3-2*h),n.c=h,n.y=n.by+h*n.yuk,n.x=n.bx,n.vur=h>.35}else n.x=n.bx,n.y=n.by}function fx(n){for(var t=M.alan,e=null,i=-1,r=0;r<7;r++){var s=t.x0+en()*(t.x1-t.x0),a=t.z0-en()*(t.z0-t.z1),o=Math.min(6,Math.hypot(s-n.bx,a-n.z))*.6;M.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(s-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[s,a])}n.wx=e[0],n.wz=e[1]}function qb(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),M.hal!=="vur"||M.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&$b(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&fx(n);var e=n.wx-n.bx,i=n.wz-n.z,r=Math.hypot(e,i),s=n.hz*(n.kos?1.4:1);if(r<.15)n.wx=void 0,n.bekR=1.3+en()*1.1;else{s=Math.min(s,r*3+.3),n.vx=e/r*s,n.vz=i/r*s,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}M.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,u=(n.guc||l.guc?3:2.5)-Math.abs(c);u>0&&(n.bx=Math.max(M.alan.x0,Math.min(M.alan.x1,n.bx+((c||M.T.indexOf(n)-M.T.indexOf(l))>0?1:-1)*Math.min(u,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function Jb(n){if(!(M.tip!=="robot"||M.hal!=="vur"||M.tamir>0||ms()||Tt.iz>0)&&!((M.atB-=n)>0)){var t=M.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(en()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,M.atB=Math.max(3,5.4-M.ras*.42)+en()}}}function $b(n){var t=M.ras>=5&&en()<.5?2:1,e=$.tank.olcu,i=Math.max(1.9,2.7-M.ras*.14),r=7.5;Te("havan"),n.bekR=.5;for(var s=0;s<t;s++){var a=Math.max(-nc,Math.min(nc,cn+(M.ras>=3?Vr*.35:0)+(t>1?(s?1:-1)*(e.en+.7):0))),o=-Be-e.L*.25,l=n.x+.9,c=2.3,u=n.z+.6;$.duman(l,c,u,2,.7,12171700),M.at.push({tur:"top",m:$.topAl(),x:l,y:c,z:u,vx:(a-l)/i,vy:(e.yuk*.55+$.yuk(o)-c)/i+r*i/2,vz:(o-u)/i,yc:r,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var Og=3;function jb(n){M.tamir>0||(M.kal--,Te(V.pr.zh?"celik":"yumus"),V.pr.zh&&$.parcala(n.x,n.y+.3,n.z-.4,.5,"#8b939a",7,.9),$.duman(n.x,n.y,n.z,5,1.7,$.topRenk(),0,.4,.4,.5),M.kal<=0?(M.tamir=Og,Tr(),an("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",Og*1e3)):an("Kalkan: "+M.kal+" kald\u0131. Yana ka\xE7!",1500))}function Qb(n){for(var t=M.at.length-1;t>=0;t--){var e=M.at[t],i=$.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var r=Math.abs(e.x-cn)<i.en+(e.tur?.25:0)&&e.z>-Be-i.L*.6;if(e.tur){e.t+=n,r&&e.y<i.yuk+Yl+.2?(jb(e),$.sandikSil(e.m),M.at.splice(t,1)):e.y<$.yuk(e.z)+.35&&($.duman(e.x,e.y,e.z,3,1.3,$.topRenk()),$.sandikSil(e.m),M.at.splice(t,1),!e.say&&Math.abs(e.hx-cn)<i.en+2.4&&(M.kac=(M.kac||0)+1,M.kac===1&&an("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<$.yuk(e.z)+(r?i.yuk*.8:.5)&&(cc(e),Te("kir"),M.at.splice(t,1))}var s=M.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=s[t];$.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var sn=$.filo,Tt={},vr=Ma(),_r=Ma(),g0=Ma(),tS={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function dx(){var n=$.tank.olcu;Tt.bm==="pilot"&&setTimeout(F0,0),Tt={iz:0,lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){sn.L[t]&&sn.birak(sn.L[t],cn+(e?1:-1)*(n.en+1.4),n.tepe+1,-Be+1)}),sn.L.bd&&(sn.L.bd.bomba.visible=!0),sn.lazerKapa()}function eS(n,t){return!!sn.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function nS(){if(!(!M.gz&&!V.pr.rd)){var n=M.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!M.gorev||M.gorev.tur!=="renk"||t.renk===M.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,Math.max(V.pr.rd,M.gz?M.b<12?1:M.b<25?2:3:0)).forEach(function(t){t.isr=1})}}function iS(n){var t=$.tank.olcu,e=sn.L.sl,i=sn.L.bd,r=$.yuk(-Be),s=M.hal==="vur"&&Re-M.sonAt<6;if($.isaret(M.hal==="vur"?M.T.filter(function(b){return b.isr}):[],Re),e){var a=Tt.he;if(!a||a.hp<=0||!Hi(a)||(Tt.heT-=n)<0){var o=s?O0(e.p.x,e.p.y,e.p.z):[];a=Tt.he=o.length?o[Math.min(o.length-1,Math.floor(en()*2))]:null,Tt.heT=4+en()*2,Tt.yn=en()<.5?-1:1}var l=V.dn.lz>=2&&M.at.filter(function(b){return b.tur&&b.t>.25&&b.t<b.T-.5&&Math.abs(b.hx-cn)<t.en+.4})[0];if((Tt.sT-=n)<0&&(Tt.sT=3+en()*3,Tt.slot=Math.floor(en()*3)),M.hal==="git"&&M.gz)vr.set(Math.sin(Re*.8)*5,5.2+Math.sin(Re*.5),-M.sx-9),_r.set(Math.sin(Re*1.3)*9,1,-M.sx-19),!M.gzS&&Math.abs(e.p.z-vr.z)<6&&(M.gzS=1,an("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+tS[M.D[M.di]]+" var!",2600)),sn.uc(e,vr,_r,17,n,Re,M.rz);else if(s&&a){var c=8.2+Math.sin(Re*.5)*1.2;vr.set(a.x+Tt.yn*(3.2+Math.sin(Re*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(Re*.9)*.7)),a.z+c),_r.set(a.x,a.y,a.z),sn.uc(e,vr,_r,12,n,Re,M.rz)}else{var u=[[-t.en-1.4,t.tepe+.7,.4],[-t.en-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][Tt.slot];vr.set(cn+u[0],r+u[1],-Be+u[2]),_r.set(cn+Math.sin(Re*.6)*5,2,-Be-16),sn.uc(e,vr,_r,14,n,Re,M.rz)}if(s&&a&&(Ug-=n)<0&&e.p.distanceTo(_r)<15&&!(Tt.lzS>0)){Ug=1.9-.3*V.pr.rd;var d=sn.namlu(e,qn),f=ox.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();Li.push({t:"dr",g:$.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:$i(V.nm)*.55,om:1})}if(V.dn.lz&&(Tt.lzT-=n,!(Tt.lzS>0)&&Tt.lzT<0&&M.hal==="vur"&&(l||s&&a)&&(Tt.lzS=Tt.lzB=l?.75:1.3,Tt.lzH=l||a,Te("lazer")),Tt.lzS>0)){var h=Tt.lzH,p=h.tur?M.at.indexOf(h)<0:h.hp<=0||M.hal!=="vur";p?Tt.lzS>.3&&(Tt.lzS=.3):(Tt.lx=h.x,Tt.ly=h.y,Tt.lz=h.z+(h.tur?0:.15)),Tt.lzS-=n,sn.lazer(e,Tt.lx,Tt.ly,Tt.lz,Math.min(1,(Tt.lzB-Tt.lzS)/.3,Tt.lzS/.3)),!p&&Tt.lzS<=.3&&!Tt.lzV&&(Tt.lzV=1,h.tur?(M.at.splice(M.at.indexOf(h),1),$.sandikSil(h.m),$.duman(h.x,h.y,h.z,3,1.1,$.topRenk()),Zs(h.x,h.y+1,h.z,"Dron korudu!","#fff")):($.duman(h.x,h.y,h.z+.3,2,.8,9079430),xa(h,$i(V.nm)*(.8+V.dn.lz*.5),!1,!1))),Tt.lzS<=0&&(Tt.lzV=0,Tt.lzT=7-V.dn.lz*1.1,sn.lazerKapa())}}if(i&&(Tt.bmT=Math.max(0,Tt.bmT-n),Tt.bm==="pilot"))if(M.hal!=="vur")x0(),Tt.bmT=0;else{var y=P0(),g=I0(),m;if(Math.abs(y)+Math.abs(g)>.12)Tt.dur=0,Tt.px+=Math.max(-1,Math.min(1,i.p.x+y*3.4-Tt.px))*n*14,Tt.pz+=Math.max(-1,Math.min(1,i.p.z-g*3.4-Tt.pz))*n*14;else if(Tt.dur||(Tt.dur=1,Tt.px=i.p.x+i.v.x*.12,Tt.pz=i.p.z+i.v.z*.12),m=nf(Tt.px,Tt.pz),m){var _=1-Math.exp(-n*3);Tt.px+=(m.x-Tt.px)*_,Tt.pz+=(m.z-Tt.pz)*_}Tt.px=Math.max(-13,Math.min(13,Tt.px)),Tt.pz=Math.max(-M.sx-va-13,Math.min(-Be-3,Tt.pz));var T=7.5;M.T.forEach(function(b){b.gel!==0&&Math.hypot(b.x-Tt.px,b.z-Tt.pz)<4&&(T=Math.max(T,b.y+b.r+2.2))}),Tt.py+=(Math.min(13,T)-Tt.py)*(1-Math.exp(-n*2.5)),vr.set(Tt.px,Tt.py,Tt.pz),_r.set(Tt.px,0,Tt.pz-20),sn.uc(i,vr,_r,19,n,Re,0),(Tt.ps-=n)<=0&&(x0(),Tt.bmT=Tt.bmM=3,an("Dron pilini doldurmaya d\xF6nd\xFC. Bomba h\xE2l\xE2 sende!",1800))}i&&Tt.bm!=="pilot"&&(vr.set(cn+t.en*.4+Math.sin(Re*.35)*1.3,r+t.tepe+1.5+Math.sin(Re*.6)*.3,-Be-1.6+Math.cos(Re*.35)*.9),_r.set(cn,2,-Be-18),sn.uc(i,vr,_r,15,n,Re,M.rz),!i.bomba.visible&&Tt.bmT<1&&(i.bomba.visible=!0))}var ga=pg($.sahneKok),Oe=null,rS=Ma(),Hg=15;function N0(){return!!Oe}function ms(){return lr()||!!Oe}function px(){var n=$.tank.olcu;return{x:cn+n.en+.55,z:-Be+n.L*.05}}function mx(){if(!(un!=="oyun"||!M||M.as||lr()||Tt.iz>0)){if(Oe){Oe.hal==="var"&&gx();return}M.hal!=="vur"||M.tamir>0||Math.abs(mi)>.5||(M.as=1,xi=!1,Te("tik"))}}function sS(){if(M.as=0,M.hal==="vur"){var n=px();Tr(),M.at=M.at.filter(function(t){return t.tur?(cc(t),!1):!0}),M.T.forEach(function(t){t.sarj=0}),Oe={hal:"in",bz:-M.sx-$.tank.olcu.L*.5-1.1,cam:aS(),t:0,x:n.x,z:n.z,yon:0,faz:0,h:0,geri:0,at:0,eg:0,he:null},z0(),an("Y\xFCr\xFC, hedefin kar\u015F\u0131s\u0131na ge\xE7, ATE\u015E et!",2200)}}function aS(){var n=$.tank.olcu,t=Mr(va),e=1e9,i=-1e9,r=4,s=-M.sx-va;return M.T.forEach(function(a){var o=a.r+(a.g||0)+(a.tip==="ip"?1.4:.2);e=Math.min(e,(a.bx===void 0?a.x:a.bx)-o),i=Math.max(i,(a.bx===void 0?a.x:a.bx)+o),r=Math.max(r,a.y+a.r,(a.by||0)+a.r+(a.yuk||0))}),(M.tip==="kacak"||M.tip==="donen"||M.tip==="dev"||M.tip==="boss")&&(e=Math.min(e,t.x0),i=Math.max(i,t.x1),r=t.y1),M.tip==="robot"&&(e=Math.min(e,M.alan.x0-1),i=Math.max(i,M.alan.x1+1)),e=Math.min(e,cn-1),i=Math.max(i,cn+1),$.askerCam(e,i,r,s,-M.sx-n.L*.5-2.5,n.tepe)}function gx(){Oe.hal="don",Tr(),xi=!1,Oe.hz=Math.max(8,Math.hypot(Oe.x-cn,Oe.z+Be)/1.2)}function oS(){hn.goz&&!window.__CIZME&&Uh(),Oe=null,ga.sakla(),Tr(),xi=!1,z0()}function z0(){dt("tus").classList.toggle("asker",!!Oe),dt("bIn").querySelector("b").textContent=Oe?"B\u0130N":"\u0130N",dt("kmB").style.visibility=dt("gozB").style.visibility=Oe?"hidden":"",dt("joyB").querySelector("b").textContent=Oe?"Y\xDCR\xDC":"S\xDCR",Er()}function U0(n){return!!n.guc&&n.hp<=n.mhp*cx+.01}function lS(){var n=null,t=1e9;return M.T.forEach(function(e){if(Hi(e)){var i=Math.abs(e.x-Oe.x)+Math.abs(e.z-Oe.z)*.15-(e===Oe.he?.9:0)+(hc(Oe.x,$.yuk(Oe.z)+1.7,Oe.z,e.x,e.y,e.z)?5:0)+(U0(e)?40:0);i<t&&(t=i,n=e)}}),n}function cS(n){if(Oe){var t=$.tank.olcu,e=Oe,i=0,r=0,s=px(),a=e.bz,o=function(){return $.yuk(e.z)},l;if(e.t+=n,e.geri*=Math.exp(-n*12),e.at-=n,M.hal!=="vur"&&e.hal==="var"&&gx(),e.hal==="in"){var c=Math.min(1,e.t/.5);if(c<1){l=o()+t.yuk*.55*(1-c*c)+Math.sin(c*Math.PI)*.35,ga.ciz(e.x,l,e.z,0,0,0,0,0);return}r=-7,e.z<a-1.4&&(e.hal="var")}else if(e.hal==="don"){var u=s.x-e.x,d=s.z-e.z,f=Math.hypot(u,d);if(e.z<a-.6&&Math.abs(u)>.3&&(d=Math.min(0,Math.max(-1,a-1.5-e.z))),f=Math.hypot(u,d)||1,Math.hypot(s.x-e.x,s.z-e.z)<.35){e.b=(e.b||0)+n;var h=Math.min(1,e.b/.3);ga.ciz(s.x-h*.3,o()+t.yuk*.6*h+Math.sin(h*Math.PI)*.3,e.z,-Math.PI/2,0,0,0,0),h>=1&&(Te("tik"),oS());return}var p=Math.min(e.hz,Math.hypot(s.x-e.x,s.z-e.z)*9+.8);i=u/f*p,r=d/f*p}else{var y=P0(),g=I0(),m=Math.hypot(y,g);if(m>.12){var _=5.6*Math.min(1,m)/m;i=y*_,r=-g*_}}var T=Math.hypot(i,r),b=e.x+i*n,I=e.z+r*n;if(e.hal==="var"){var w=-1e9,x=null;M.T.forEach(function(N){N.vur&&(w=Math.max(w,N.z))}),M.duvar.forEach(function(N){N.plaka||(x=N)});var E=$.askerEn(e.cam,I);b=Math.max(e.cam.x-E,Math.min(e.cam.x+E,b)),I=Math.min(a-1.2,Math.max(I,x?x.z-1.5:Math.max(w,-M.sx-va-3)+3)),M.duvar.forEach(function(N){Math.abs(b-N.x)<N.w/2+.18&&Math.abs(I-N.z)<.75&&(Math.abs(e.z-N.z)>=.75?I=e.z:b=N.x+Math.sign(e.x-N.x||1)*(N.w/2+.18))})}e.x=b,e.z=I,e.h+=(T-e.h)*(1-Math.exp(-n*14)),e.faz+=e.h*n*2.1,M.askK=Math.abs(e.z-a)<2.6;var F=e.he=e.hal==="var"?lS():null,z=F?Xr(F,e.x,o()+1.6,e.z):0,W=e.hal==="var"&&(Di.ates||xi),k=F&&(T<.4||W)?Math.atan2(-(F.x-e.x),-(F.z-e.z)):T>.4?Math.atan2(-i,-r):e.yon,L=k-e.yon;e.yon+=Math.atan2(Math.sin(L),Math.cos(L))*(1-Math.exp(-n*12));var D=F&&(T<.4||W)?Math.atan2(F.y-o()-1.6,Math.hypot(F.x-e.x,F.z-e.z)):0;if(e.eg+=(D-e.eg)*(1-Math.exp(-n*12)),ga.ciz(e.x,o(),e.z,e.yon,e.faz,e.h,e.geri,e.eg),ga.halka(F,z<Hg),W&&e.at<=0){if(xi=!1,e.at=.32,!F)return;if(U0(F)&&(e.uy>e.t||(e.uy=e.t+4,an("Bunu tank\u0131n topu bitirir. B\u0130N!",1800))),z>Hg){e.at=.6,e.uy>e.t||(e.uy=e.t+2.5,an("Biraz daha yakla\u015F!",1300));return}e.geri=1,M.sonAt=Re;var X=ga.ucu(rS),Y=Xr(F,X.x,X.y,X.z)||1;Te("mk"),Li.push({t:"dr",as:1,he:F,g:$.mermiAl("as"),x:X.x,y:X.y,z:X.z,vx:(F.x-X.x)/Y*30,vy:(F.y-X.y)/Y*30,vz:(F.z-X.z)/Y*30,r:.16,h:$i(V.nm)*.3,om:1.2})}}}function lr(){return Tt.bm==="pilot"}function nf(n,t){var e=null,i=3.2;return M.T.forEach(function(r){if(Hi(r)){var s=Math.hypot(r.x-n,r.z-t)-r.r*.5;s<i&&(i=s,e=r)}}),e}function uS(){if(lr())return xx();if(!(!V.dn.bd||!sn.L.bd||!M||N0()||M.hal!=="vur"||M.tamir>0||Tt.bmT>0)){var n=sn.L.bd.p;Tt.bm="pilot",Tt.px=n.x,Tt.pz=n.z-2,Tt.py=Math.max(7.5,n.y),Tt.ps=18,Tt.iz=0,g0.copy(n);var t=M.T.filter(Hi),e=Math.max(1,t.length);Tt.or={x:0,z:t.length?0:-Be-16},t.forEach(function(i){Tt.or.x+=i.x/e,Tt.or.z+=i.z/e}),Tr(),xi=!1,M.at=M.at.filter(function(i){return i.tur?(cc(i),!1):!0}),Te("roket"),F0(),an("Dronu sen u\xE7ur! Hedefin \xFCst\xFCnde BIRAK!",2600)}}function x0(){Tt.bm="esle",xi=!1,Tr(),F0()}function F0(){var n=lr();dt("bAtes").textContent=n?"BIRAK":"ATE\u015E",dt("tus").classList.toggle("pilot",n),Er()}function xx(){var n=sn.L.bd,t=nf(n.p.x,n.p.z);n.bomba.visible=!1,Te("tik"),Li.push({t:"bm",g:$.mermiAl("bm"),x:n.p.x,y:n.p.y-.5,z:n.p.z,vy:-1,ty:t?t.y:.3,he:t,h:$i(V.nm)*2.6,r:.3,el:1}),Tt.bmT=Tt.bmM=t?11-1.6*V.pr.rd:4,Tt.iz=1.5,x0()}function Hi(n){if(!n.vur||n.hp<=0)return!1;var t=M.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,M.T.map(function(e){return e.no})):!0}var hS={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function xa(n,t,e,i){if(n.kilit)return Te("celik"),n.sal=.5,i&&an("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return Te("celik"),i&&an("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!Hi(n))return n.sal=1,i&&(Te("yanlis"),M.gorev&&an(M.gorev.tur==="renk"?"Yaln\u0131z "+D0[M.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=V.pr.rd>1?1.5:1.3),n.guc&&!i){var r=n.mhp*cx;if(n.hp<=r)return Te("celik"),n.sal=.4,t>$i(V.nm)*.8&&!(M.gucT>Re)&&(M.gucT=Re+3,an("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-r)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=$i(V.nm)*.5)&&(n.kos=.9,n.sarj=0,n.bekR=.35,fx(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<$i(V.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,M.hasar+=t,e&&i&&(M.tam++,V.tm++,Zs(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),Te("tam"),vs(1)),n.hp<=.001?(fS(n),!0):(Te("tik"),$.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&Hb(n),n.tip==="kacak"&&t>=$i(V.nm)*.8&&Yb(n),!0)}function vs(n){M.para+=n,V.kz+=n}function fS(n){n.hp=0,M.T.splice(M.T.indexOf(n),1),V.th++,M.kirik++,Te("kir");var t=M.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?n.guc?22:n.atar?12:8:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(vs(e),Zs(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&$.robotDagil(n.x,n.y,n.z),$.hedefSil(n),$.parcala(n.x,n.y,n.z+.2,n.r,hS[n.renk],n.son?14:18,1),$.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&Xb(n),M.hal==="vur")if(n.tip==="boss")n.cek?Gb():Ob(n);else if(n.tip==="dev"){if(n.son)dS();else if(M.T.length===1){var i=M.T[0];i.kilit=!1,Te("celik"),$.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),an("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else M.T.some(function(r){return r.tip!=="fici"&&(!M.gorev||M.gorev.tur!=="renk"||r.renk===M.gorev.renk)})||B0()}function dS(){var n=M.dev;n.dus=1,Te("buyuk"),$.devYik();for(var t=0;t<9;t++)$.duman(n.x+(en()-.5)*330*n.o,n.y+en()*en()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);B0(),an(jt.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function B0(){M.tip==="robot"&&V.dn.rb++,M.kal=Math.min(Mo(),M.kal+1),M.tamir=0,M.at=M.at.filter(function(n){return n.tur?(cc(n),!1):!0}),M.T.forEach(function(n){n.git=1}),M.gidenler=M.T,M.T=[],M.hal="bitti",M.bek=M.tip==="boss"?3.8:M.tip==="dev"?3:1.5,xi=!1,$.nisanCiz(null),$.takimGit(),M.tip!=="dev"&&M.tip!=="boss"&&an(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][M.di%4],1200),Oi()}var rf=[],pS=0;for(l0=0;l0<8;l0++)kh=document.createElement("div"),kh.className="uc",document.body.appendChild(kh),rf.push({e:kh,om:0});var kh,l0;function Zs(n,t,e,i,r,s){var a=rf[pS++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=r,a.e.style.fontSize=s?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function mS(n){rf.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||un!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=$.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function uc(){var n=$.tank;return n.ucu(qn),n.mili(ic),ox.copy(qn).sub(ic).normalize()}function gS(n,t){var e=null,i=1;return M.T.forEach(function(r){if(!(r.tip!=="robot"||r.gel<.5)){var s=(r.z-t.z)/(n.z*bi);if(s>.1&&s<3){var a=t.y+n.y*bi*s-oc*s*s/2,o=t.x+n.x*bi*s+M.rz*lc*s*s/2,l=r.x+(r.vx||0)*s,c=l-o,u=r.y-a,d=Math.max(0,Math.abs(c)-.55),f=Math.max(0,Math.abs(u)-.7),h=Math.max(d/1.3,f/.8);h<i&&(i=h,e={x:c>0?d:-d,y:u>0?f:-f,T:s})}}}),e?{x:e.x/e.T,y:e.y/e.T}:{x:0,y:0}}function xS(){var n=uc(),t=qn,e=M.tip==="robot"?gS(n,t):{x:0,y:0};Li.push({t:"top",g:$.mermiAl(hi()?"kf"+V.pr.fr:V.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*bi+e.x,vy:n.y*bi+e.y,vz:n.z*bi,r:.2+V.gv*.05,h:Xh()*Sb(),del:!!V.sl.ry,v:[],om:4.5,is:0,iz:[],say0:M.hal==="vur"}),M.sonAt=Re,M.hal==="vur"&&M.atis++,Vh=.32,Nh=Eb(V.hz)*(Sr(4)?.82:1)*(hi()?.72:1),$.duman(t.x,t.y,t.z-.2,4,.5+V.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),Te(hi()?"kf":"top")}function yS(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function vS(){for(var n=uc(),t=qn.x,e=qn.y,i=qn.z,r=n.x*bi,s=n.y*bi,a=n.z*bi,o=[],l=Math.min(3.2,yS(M.b)*(M.gz?1.6:1)*(zh("col")?.6:1)*(1+.4*V.pr.pj+(Sr(2)?.5:0))),c=0;c<l&&o.length<180;){for(var u=0;u<3;u++){var d=i,f=e,h=t;if(s-=oc/60,r+=M.rz*lc/60,t+=r/60,e+=s/60,i+=a/60,c+=1/60,e<$.yuk(i)||hc(h,f,d,t,e,i))return o}o.push(t,e,i)}return o}function _S(){for(var n=uc(),t=qn.x,e=qn.y,i=qn.z,r=n.x*bi,s=n.y*bi,a=n.z*bi,o=0;o<230;o++){var l=t,c=e,u=i;s-=oc/60,r+=M.rz*lc/60,t+=r/60,e+=s/60,i+=a/60;for(var d=null,f=0;f<M.T.length;f++){var h=M.T[f];if(!(u<h.z||i>h.z||u===i)){var p=(u-h.z)/(u-i),y=l+(t-l)*p,g=c+(e-c)*p;(Math.hypot(y-h.x,g-h.y)<h.r+.12||vx(h,y,g,.1))&&(d={x:y,y:g,z:h.z+.4,on:V.pr.pj>1&&Hi(h)})}}if(d)return d;var m=hc(l,c,u,t,e,i);if(m)return{x:t,y:e,z:m.z+.4};if(e<$.yuk(i)+.08)return{x:t,y:$.yuk(i)+.14,z:i,yer:1}}return null}function MS(n,t){(M.kt||[]).forEach(function(c){$.sandikSil(c.m)}),M.kt=[];var e=V.pr.db;if(!(!e||t-n<8))for(var i=Math.min(1+e,Math.floor((t-n)/5)),r=0;r<i;r++){var s=e>2&&r%2===1,a=s?.85:e>1&&r%2===0?.56:.4,o=-(n+3+(t-n-3)*r/i),l=(en()-.5)*1.2;M.sn=M.sn.filter(function(c){return Math.abs(c.z-o)>a+c.s*.6?!0:($.sandikSil(c.m),!1)}),M.kt.push({x:l,z:o,r:a,l:s?0:a>.5?8:7,y:r%2?1:-1,h:0,d:0,m:$.kutukKoy(l,o,a,s?0:a>.5?8:7)})}}function bS(n){var t=$.tank.olcu,e=-Be-(t.bic||t.L*.52),i=0;return M.kt?(M.kt=M.kt.filter(function(r){var s=r.m;if(r.h<2){var a=e-i-r.r;if(r.z>a&&r.z<-Be+t.L*.5&&Math.abs(r.x-cn)<t.en+(r.l/2||r.r)){r.h||(r.h=1,Te("tik"),$.duman(r.x,$.yuk(r.z)+.4,r.z,3,1),M.ktM||(M.ktM=1,an("K\xFCt\xFC\u011F\xFC it, yoldan at!",1500)));var o=r.z-a;r.d+=o,r.z=a,s.rotation.x-=o/r.r,r.l||(r.x+=(cn-r.x)*Math.min(1,n*2))}if(r.h&&(i=e-r.z+r.r),r.d>6||r.h&&r.z<-M.sx-$.tank.olcu.L*.5+.4){r.h=2,r.v=r.y*(5.5+en()*1.5),r.vy=2.6;var l=[0,5,8,12][V.pr.db];Te("kir"),vs(l),Zs(r.x,$.yuk(r.z)+2.2,r.z,"Yol a\xE7\u0131ld\u0131! +"+l,"#F7DF93",!0)}return s.position.set(r.x,$.yuk(r.z)+r.r,r.z),!0}return r.x+=r.v*n,r.vy-=12*n,r.yk=Math.max(0,(r.yk||0)+r.vy*n),!r.yk&&r.vy<0&&(r.vy*=-.35),r.l&&(s.rotation.y+=(r.y*-1.35-s.rotation.y)*Math.min(1,n*3)),s.rotation.x-=Math.abs(r.v)*n/r.r,s.position.set(r.x,$.yuk(r.z)+r.r+r.yk,r.z),Math.abs(r.x)>12?($.duman(r.x,.6,r.z,3,1.2),$.sandikSil(s),!1):!0}),i):0}function hc(n,t,e,i,r,s){var a=M.duvar;if(M.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||s>l.z||e===s)){var c=(e-l.z)/(e-s),u=n+(i-n)*c,d=t+(r-t)*c;if(Math.abs(u-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function SS(n){if(M.seri=(M.seri||0)+1,M.seri%3===0){var t=Math.min(8,M.seri/3+1);vs(t),Zs(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+M.seri+"! +"+t,"#F7DF93",!0)}}function Xr(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function O0(n,t,e){var i=M.T.filter(Hi);return i.sort(function(r,s){return Xr(r,n,t,e)-Xr(s,n,t,e)}),i}function ES(){if(!(N0()||!V.sl.rk||To>0||M&&M.tamir>0||!M||M.hal!=="vur")){var n=O0(0,2,-Be-va);if(n.length){To=9,Te("roket");for(var t=0;t<4;t++){var e=$.tank.rkUcu(qn),i=t%2?1:-1;Li.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:$i(V.nm)*1.2,r:.3,om:4})}}}}var Yh=13;function TS(){if(!hi()||ys>0||!M||M.tamir>0||M.hal!=="vur"||ms())return;var n=M.T.filter(Hi),t=[];if(!n.length)return;function e(s){return n.filter(function(a){return Xr(s,a.x,a.y,a.z)<6}).length}var i=n.slice().sort(function(s,a){return e(a)-e(s)});if(t.push(i[0]),Ql()>2){var r=i.filter(function(s){return Xr(s,i[0].x,i[0].y,i[0].z)>=6})[0];t.push(r||i[0])}Yh=Ql()>0?11:13,ys=Yh,Te("roket"),Vh=.5,t.forEach(function(s,a){var o=$.tank.rkUcu(qn);$.duman(o.x,o.y,o.z+1.6,6,1.5,11842218,0,.6,2.4,.5),Li.push({t:"fz",g:$.mermiAl("fz"+V.pr.fr),x:o.x,y:o.y,z:o.z,x0:o.x+(t.length>1?a-.5:0),y0:o.y,z0:o.z,x1:s.x,y1:s.y,z1:s.z,he:s,p:-a*.18,su:1.45,yk:7,yr:6,h:$i(V.nm)*(t.length>1?2.6:3.6),r:.5})})}function yx(){un!=="oyun"||!M||!tf()||Wh>0||ms()||Tt.iz>0||M.tamir>0||(Wh=.8,M.dg=1,xi=!1,Te("tik"))}function AS(){M.dg=0,V.pr.fa=hi()?0:1,Oi(),Ks(),Ji=Math.min(1.45,Math.max(-.18,Ji)),Tx(),Er(),an(hi()?"F\xFCze kamyonu geldi!":"Tank geldi!",1300)}function wS(){if(!(N0()||!V.sl.hv||Ao>0||M&&M.tamir>0||!M||M.hal!=="vur")){var n=M.T.filter(Hi);if(n.length){var t=null,e=-1;n.forEach(function(r){var s=n.filter(function(a){return Xr(r,a.x,a.y,a.z)<4.6}).length;s>e&&(e=s,t=r)}),Ao=12,Te("havan");var i=$.tank.hvUcu(qn);$.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),Li.push({t:"hv",g:$.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:$i(V.nm)*2,r:.4})}}}function vx(n,t,e,i){return n.tip==="robot"&&Math.abs(t-n.x)<(n.guc?1.3:1.1)+i&&e>0&&e<(n.guc?3.5:3)+i}function RS(n,t,e,i){var r=null,s=2;return M.T.forEach(function(a){if(!(a.gel<.3||a.cek&&M.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!Hi(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(M.tip==="siper"||M.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&s>1){s=1,r=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=s)){var u=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(u-a.x,d-a.y);(f<a.r+n.r*.6||n.t==="top"&&vx(a,u,d,n.r*.5))&&(s=c,r=a,n.dx=f,n.cx=u,n.cy=d)}}}}),r}function CS(n){for(var t=Li.length-1;t>=0;t--){var e=Li[t],i=e.x,r=e.y,s=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr")e.vy-=oc*n,e.vx+=M.rz*lc*n;else if(e.as&&e.he.hp>0&&e.z>e.he.z+.6){var o=Xr(e.he,e.x,e.y,e.z)||1;e.vx=(e.he.x-e.x)/o*30,e.vy=(e.he.y-e.y)/o*30,e.vz=(e.he.z-e.z)/o*30}if(e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),M.at.length&&Wb(e,i,r,s)){e.g&&(e.g.visible=!1),Li.splice(t,1);continue}var l=M.hal==="vur"&&RS(e,i,r,s);if(l)if(e.t==="top"){var c=e.dx<l.r*.2,u=Hi(l)||l.cek;xa(l,e.h,c,!0)&&!e.say&&(e.say=1,e.say0&&M.isabet++,SS(l)),e.del||!u?e.v.push(l):a=!0}else xa(l,e.h,!1,!1),a=!0;if(!a&&(e.t!=="dr"||e.as)){var d=hc(i,r,s,e.x,e.y,e.z);d&&(a=!0,e.as&&$.parcala(e.x,e.y,d.z+.3,.3,"#C7622B",3,.5),e.t==="top"&&(Te(d.plaka?"celik":"tik"),$.parcala(e.x,e.y,d.z+.4,.5,d.plaka?"#8b939a":"#cbb58a",5,.7),$.duman(e.x,e.y,d.z+.5,3,.8),!d.plaka&&(M.dv=(M.dv||0)+1)%4===0&&an("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,$.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var f=$.yuk(e.z);e.y<f+.1&&(a=!0,e.t==="top"&&$.duman(e.x,f+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(M.seri=0),M.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=$.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=O0(e.x,e.y,e.z)[0]),e.he){var h=e.he.x-e.x,p=e.he.y-e.y,y=e.he.z+.2-e.z,g=Math.hypot(h,p,y)||1,m=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(h/g*21-e.vx)*m,e.vy+=(p/g*21-e.vy)*m,e.vz+=(y/g*21-e.vz)*m,g<e.he.r*.8+.3&&($.duman(e.x,e.y,e.z,3,1.2,11579046),xa(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,$.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||M.hal!=="vur")&&(a=!0)}else if(e.t==="bm"){if(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)){a=!0,$.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),$.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),Te("buyuk");var _=0;M.T.slice().forEach(function(T){M.hal==="vur"&&Hi(T)&&Xr(T,e.x,e.y,e.z)<5.2&&(_++,xa(T,e.h,!1,!1))}),e.el&&an(_>1?"Tam \xFCst\xFCne! "+_+" hedef birden!":_?"Tam \xFCst\xFCne!":"Az kald\u0131! Dron birazdan yine haz\u0131r.",1500)}}else{if(e.p+=n/(e.su||1.15),e.p<0){e.g.visible=!1;continue}e.g.visible=!0,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*(e.yk||5.5),e.t==="fz"&&(e.is=(e.is||0)-n)<0&&(e.is=.05,$.duman(e.x,e.y,e.z+1.2,1,.8,12500666,0,0,.5,.4)),e.vx=e.x-i,e.vy=e.y-r,e.vz=e.z-s,e.p>=1&&(a=!0,$.duman(e.x,e.y,e.z+.5,e.t==="fz"?8:6,e.t==="fz"?3:2.4,11051670),Te("buyuk"),e.t==="fz"&&M.hal==="vur"&&$.parcala(e.x,e.y,e.z+.3,1,"#"+("00000"+$.fkRenk[V.pr.fr][1].toString(16)).slice(-6),10,1),M.T.slice().forEach(function(T){M.hal==="vur"&&Hi(T)&&Xr(T,e.x,e.y,e.z)<(e.yr||4.6)&&xa(T,e.h,!1,!1)}))}a?(e.g&&(e.g.visible=!1),Li.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):$.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+V.gv*.14:1)}}function _x(){Li.forEach(function(n){n.g&&(n.g.visible=!1)}),Li=[]}function IS(n,t){var e=jt.rng(n*577+29),i=[],r=[],s=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){r.push(a?r[a-1]+Db:30);var c=r[a]+6,u=a?r[a-1]+26:7;for(l=c;l-u>6;)o=Math.min(l-u,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*s*(.62+e()*.38)}),l-=o+e()*1.5}return{X:r,T:i}}function H0(n){ef(n)?KS(n):Kh(n)}function Kh(n,t){M&&sf(),M=t?{gr:t}:null,Ks(),M=null;var e=t?t.D:Ub(n),i=IS(n,e.length);Be=0,mi=0,Xl=0,Yl=0,cn=Vr=yo=0,Gh="";var r=[];t&&t.ar==="dere"&&(e.forEach(function(s,a){var o=a?i.X[a-1]+16:16;i.X[a]-o>9&&r.push({z:-o,w:5.4})}),i.T=i.T.filter(function(s){return!r.some(function(a){return Math.abs(a.z-s.z)<(a.w+s.w)/2+.8})})),Gh="",R0(lx(n,t),n,i.X[e.length-1],i.T),r.forEach(function(s){$.dereKoy(s.z,s.w)}),M={gr:t||null,dr:r,b:n,D:e,at:[],rz:0,X:i.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:i.X[0],kal:Mo(),tamir:0},Li=[],dx(),To=Ao=ys=0,Gr=0,Ji=.16,Tr(),xi=!1,fi("oyun"),Er(),Ib(n),Mx(),an(n===1?hn.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":t?k0()?"Do\u011Fru se\xE7im! Sonunda fazladan alt\u0131n var.":Ys[t.ar].ad+" zorlu! Dikkatli s\xFCr.":ui.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+jt.TEMA[bo(n)].ad,3200)}function sf(){$.tank.kok.visible=!0,Oe&&(Oe=null,ga.sakla(),z0()),_x(),$.temizle(),$.ruzgarKoy(0),$.nisanCiz(null),$.izCiz(null),$.bariyerSil()}function Mx(){(M.gidenler||[]).forEach($.hedefSil),M.duvar.forEach(function(l){l.m&&$.nesneSil(l.m)}),M.donen&&$.nesneSil(M.donen.g),M.duvar=[],M.donen=null,M.hal="git",M.di++,M.sx=M.X[M.di],M.gidenler=null,M.dev=null,M.gorev=null,M.iz=null,M.gz=eS(M.b,M.di),M.gzS=0,sc(),M.sn.forEach(function(l){$.sandikSil(l.m)});var n=jt.rng(M.b*71+M.di*13),t=M.di?M.X[M.di-1]+8:8,e=M.sx-3,i=3+Math.floor(n()*2);M.sn=[];for(var r=0;r<i;r++){var s=1+Math.floor(n()*3)*.16,a=(n()-.5)*(M.b<3?2.2:5.4),o=-(t+(e-t)*((r+.2+n()*.6)/i));M.sn.push({x:a,z:o,s,m:$.sandikKoy(a,o,s)})}MS(t,e),M.bar=0,$.bariyer(-M.sx-$.tank.olcu.L*.5-1.1,$.tank.olcu.en+nc+.3),$.bariyerAc(0)}function PS(n){Re+=n,Vh*=Math.exp(-n*9),Nh=Math.max(0,Nh-n),To=Math.max(0,To-n),Ao=Math.max(0,Ao-n),ys=Math.max(0,ys-n),Wh=Math.max(0,Wh-n),$.tank.fuzeDolu&&$.tank.fuzeDolu(Math.max(0,1-ys/1.4));var t=$.tank,e=t.olcu;M.gidenler&&M.gidenler.forEach(function(L){L.git=Math.max(0,L.git-n*1.3)}),M.tamir>0&&(M.tamir-=n)<=0&&(M.kal=Mo(),M.tamir=0,an("Tank haz\u0131r!",1200));var i=M.tamir>0;i&&en()<n*2.5&&$.duman(cn+(en()-.5)*e.en,e.yuk,-Be,1,.8,10132118,0,.6,0,.3);var r=M.dr.some(function(L){return Math.abs(-Be-L.z)<L.w/2+e.L*.4}),s=i||ms()?0:I0(),a=s*ax*(E0()?Math.min(1.12,Pg()):Pg())*(r&&zh("dere")?.5:r?.85:zh("kar")?Math.min(1,.85+.05*V.pr.kp):1)*(s<0?.7:1);mi+=Math.max(-26*n,Math.min(26*n,a-mi));var o=Math.max(0,M.di?M.X[M.di-1]-2:0,M.sx-26),l=Be+mi*n;l>M.sx&&(l=Math.max(Be>M.sx?Be:M.sx,Math.min(l,M.sx)),mi>0&&(mi=0),s>.3&&M.hal==="vur"&&!(M.uyT>0)&&(M.uyT!==void 0&&an("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),M.uyT=5)),l<o&&(l=Math.max(l,Math.min(Be,o)),mi<0&&(mi=0)),M.uyT&&(M.uyT=Math.max(0,M.uyT-n)),Be=l,r&&Math.abs(mi)>1.5&&en()<n*16&&$.duman(cn+(en()<.5?-1:1)*e.en*.9,.4,-Be-e.L*.35+en()*e.L*.7,1,1,14477548,(en()-.5)*2,1.6,0,.4);var c=zh("kar")&&V.pr.kp<2?5+3*V.pr.kp:17;Vr+=Math.max(-c*n,Math.min(c*n,(i||ms()?0:P0())*4.6*bb()-Vr)),cn+=Vr*n;var u=Sn<kn?2.1:nc;Math.abs(cn)>u&&(cn=u*Math.sign(cn),Vr=0),yo+=(-Vr*.055-yo)*(1-Math.exp(-n*6)),Ng+=(Math.abs(mi)>.3?mi:Math.abs(Vr)*.6)*n;var d=e.L*.42,f=$.yuk(-Be-d),h=$.yuk(-Be+d);Yl+=(Math.max((f+h)/2,$.yuk(-Be)-.06)-Yl)*(1-Math.exp(-n*20)),Xl+=(Math.atan2(f-h,2*d)*(1-.07*V.pr.db-(Sr(3)?.35:0))-Xl)*(1-Math.exp(-n*6)),Math.abs(mi)+Math.abs(Vr)>2&&en()<n*7&&$.duman(cn+(en()<.5?-1:1)*e.en*.8,$.yuk(-Be+e.L*.5)+.25,-Be+e.L*.5*(mi<0?-1:1),1,.9,0,0,.2,1,.3);var p=ms()?0:(Di.yuk?1:0)-(Di.asa?1:0),y=ms()?0:(Di.sag?1:0)-(Di.sol?1:0);if(p!==M.ny&&(M.ny=p,Hl=0),y!==M.nx&&(M.nx=y,Ol=0),p?(Hl=Math.min(1,Hl+n*1.8),Ji=Math.max(-.2,Math.min(1.46,Ji+p*n*(.17+Hl*.95)))):Hl=0,y?(Ol=Math.min(1,Ol+n*1.8),Gr=Math.max(-1.15,Math.min(1.15,Gr+y*n*(.17+Ol*1.05)))):Ol=0,ms()&&(Je.x=Je.y=0),Je.x||Je.y){var g=1-Math.exp(-n*20),m=Math.max(-1.15,Math.min(1.15,Gr+Je.x*g)),_=Math.max(-.2,Math.min(1.46,Ji+Je.y*g));Je.x=m===Gr?0:Je.x*(1-g),Je.y=_===Ji?0:Je.y*(1-g),Gr=m,Ji=_,Math.abs(Je.x)+Math.abs(Je.y)<1e-5&&(Je.x=Je.y=0)}var T=bS(n);if(M.sn=M.sn.filter(function(L){if(-Be-L.z<(e.bic||e.L*.52)+T+L.s*.5&&L.z+Be<e.L*.52+L.s*.5&&Math.abs(L.x-cn)<e.en+L.s*.45){var D=$.yuk(L.z);$.sandikSil(L.m),$.parcala(L.x,D+L.s*.5,L.z,L.s*.8,"#D2A566",14,.9),$.duman(L.x,D+.5,L.z,3,1.1),Te("kir");var X=[1,2,3,5][V.pr.db];return vs(X),Zs(L.x,D+2+e.yuk,L.z,"+"+X,"#F7DF93",!0),!1}return!0}),M.hal==="git"){var b=M.sx-Be;(b<.6||b<9&&Math.abs(mi)<.6)&&hx()}else if(M.hal==="bitti"&&(M.bek-=n)<=0)if(M.di+1<M.D.length)Mx();else{kS();return}if(M.bar+=((M.hal==="bitti"||Oe&&M.askK?1:0)-M.bar)*(1-Math.exp(-n*(Oe?9:4))),$.bariyerAc(M.bar),M.dev&&!M.dev.dus){var I=M.dev;I.don?I.aci+=n*.32:I.tip==="gemi"?I.aci=Math.sin(Re*.9)*.045:I.asili&&(I.aci=Math.sin(Re*.8)*.06)}Tt.iz>0&&(Tt.iz-=n);var w=lr()||Tt.iz>0;Vb(w?0:n),Qb(n),Jb(n),M.T.slice().forEach(function(L){Zb(L,w?n*.5:n)});var x=M.hal==="bitti"?Math.min(1,Math.max(0,M.bek/1.5)):1;M.gd=M.hal==="vur"?Math.min(1,(M.gd||0)+n*1.1):M.hal==="git"?0:x,M.duvar.forEach(function(L){L.yan?(L.x=L.x0+Math.sin(Re*L.hiz+L.faz)*L.g,L.m.position.x=L.x,L.m.position.y=-(1-M.gd)*9):L.plaka&&(L.y=L.by+Math.sin(Re*L.hiz+L.faz)*L.g,L.y0=L.y-L.h/2,L.y1=L.y+L.h/2,L.m.userData.p.position.y=Math.max(L.h/2,L.y),L.m.position.y=-(1-M.gd)*11)}),M.donen&&(M.donen.g.userData.d.rotation.z=Re*M.donen.h,M.donen.g.position.y=-(1-M.gd)*11),t.kule.rotation.y=-Gr-yo,t.namlu.rotation.z=Ji,t.kok.position.set(cn,Yl,-Be),t.kok.rotation.set(Xl,yo,0),t.guncelle(Ng,Vh,Re),$.durus($.kamera,-Be,0,cn*(Sn<kn?.45:.75)),qh()&&($.icKam(Ji),$.icFzYon(Gr,Ji),VS()),y0=lr()||Tt.iz>0?1:Oe&&(Oe.hal==="var"||Oe.hal==="in"&&Oe.t>.5)?2:0,t.kok.visible=Xs!==2,Xs===2&&(Oe||M.askC)&&$.askerKoy(Oe?M.askC=Oe.cam:M.askC),Xs===1&&Tt.or&&(lr()&&g0.lerp(sn.L.bd.p,1-Math.exp(-n*2)),$.dronTakip(g0,Tt.or)),qh()!==!!G0&&Er(),lr()&&xi&&(xi=!1,xx());var E=lr(),F=ms();if(!i&&!F&&!(Tt.iz>0)&&(Di.ates||xi)&&Nh<=0&&(xS(),xi=!1),V.sl.mk&&Di.ates&&!i&&!F&&(zg-=n)<0){zg=.15;var z=uc(),W=t.mkUcu(ic);z.x+=(en()-.5)*.06,z.y+=(en()-.5)*.06,Li.push({t:"mk",g:$.mermiAl("mk"),x:W.x,y:W.y,z:W.z,vx:z.x*bi,vy:z.y*bi,vz:z.z*bi,r:.1,h:$i(V.nm)*(Sr(4)?.18:.09),om:3}),Te("mk")}$.projektor(V.gv>=3?V.pr.pj:0,-Gr-yo);var k=E?nf(sn.L.bd.p.x,sn.L.bd.p.z):null;$.dusecek(E?{x:k?k.x:sn.L.bd.p.x,y:$.yuk(k?k.z:sn.L.bd.p.z)+.16,z:k?k.z:sn.L.bd.p.z,yer:1,on:k}:V.pr.pj&&V.gv>=3&&M.hal==="vur"&&!i&&!Oe?_S():null),cS(n),iS(n),CS(n),$.adim(n,M.dev?M.dev.aci:0,M.rz)}function kS(){var n=M.atis?M.isabet/M.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(M.b,40));vs(e);var i=k0()?Math.round(M.para*.4):0,r=M.gr&&M.gr.zor?Math.round(M.para*.3):0;vs(i+r),V.yl[M.b]=Math.max(V.yl[M.b]||0,t),M.b>=V.bol&&(V.bol=M.b+1),V.gv>=3&&V.pr.n++,V.pr.fn++;var s=_o.indexOf(V.pr.fn),a=Ws().tp;ki.g[a]=(ki.g[a]||0)+1,A0();var o=V.gv>=3&&Gs[V.pr.n];o&&(!ya(o)||Jg(o))&&(o=""),wn=Math.min(V.bol,M.b+1),Oi(),Te("bitis"),zn.ac=!1,dt("sBas").textContent=M.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+M.b+" tamam!",dt("sYil").innerHTML="";for(var l=0;l<3;l++){var c=jt.tuval(128,128),u=c.getContext("2d");u.translate(64,66),DS(u,54,l<t),dt("sYil").appendChild(c)}dt("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+M.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+M.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(i?"<tr><td>Do\u011Fru donan\u0131m \xF6d\xFCl\xFC</td><td>+"+i+"</td></tr>":"")+(r?"<tr><td>Zorlu yol \xF6d\xFCl\xFC</td><td>+"+r+"</td></tr>":"")+(M.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(M.ilk?" ve kupa":"")+"</td><td>+"+M.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+M.para+"</td></tr>";var d=bx();dt("sNot").textContent=o?(o[0]==="t"?"Yeni tank hediye: ":"Yeni par\xE7a a\xE7\u0131ld\u0131: ")+b0(o)+(o[0]==="t"?"! Garajdan al.":"!"):d?"Garajda alabilece\u011Fin yeni par\xE7a var: "+d+"!":"R\xFCtben: "+ex().ad;var f=V.gv>=6?Gs.filter(function(h){return h[0]==="t"&&!ya(h)})[0]:"";s>=0?dt("sNot").textContent=s?"F\xFCze kamyonun geli\u015Fti! "+jg[s]:"Hediye: F\xDCZE KAMYONU! Oyunda KAMYON d\xFC\u011Fmesine bas.":f&&(dt("sNot").textContent+=" Gizli tanka "+(Gs.indexOf(f)-V.pr.n)+" b\xF6l\xFCm kald\u0131."),dt("sGaraj").className=d||o&&o[0]==="t"?"al":"",dt("sDevam").textContent=ui.bossMu(M.b+1)?"Boss b\xF6l\xFCm\xFC!":ef(M.b+1)?"G\xF6zc\xFC g\xF6revi!":"B\xF6l\xFCm "+(M.b+1),fi("sonuc"),Zh()}function bx(){var n=Vs();if(V.gv<6&&n>=jt.GOVDE[V.gv+1].p)return jt.GOVDE[V.gv+1].ad+" g\xF6vde";var t=Oh.filter(function(i){return!V.sl[i.id]&&V.gv>=i.gv&&n>=i.p})[0];if(t)return t.ad;if(V.nm<Jl&&n>=Qg(V.nm))return"g\xFC\xE7l\xFC namlu";if(V.hz<$l&&n>=tx(V.hz))return"h\u0131zl\u0131 doldurma";var e=Gs.filter(function(i){return ya(i)&&!Jg(i)&&Mb(i)&&n>=$g(i)})[0];return e?b0(e):""}function DS(n,t,e){n.beginPath();for(var i=0;i<10;i++){var r=-Math.PI/2+i*Math.PI/5,s=i%2?t*.45:t;i?n.lineTo(Math.cos(r)*s,Math.sin(r)*s):n.moveTo(Math.cos(r)*s,Math.sin(r)*s)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function LS(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,bn),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,bn),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var r=0;r<10;r++){var s=-Math.PI/2+r*Math.PI/5,a=r%2?i*.25:i*.56;r?n.lineTo(Math.cos(s)*a,Math.sin(s)*a):n.moveTo(Math.cos(s)*a,Math.sin(s)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var c0="";function Zh(){if(M&&(c0=""),un==="menu"||!M){var n=Ks();!M&&c0!==bo(wn)+"|"+wn&&(c0=bo(wn)+"|"+wn,R0(bo(wn),wn,60)),Be=0,cn=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(Re*.4)*.12,n.namlu.rotation.z=.12+Math.sin(Re*.5)*.04,n.guncelle(0,0,Re),sn.evde(n,Re),$.menuKam(0,Re),window.__CIZME||$.ciz(0);return}M.T.concat(M.gidenler||[]).forEach(function(t){$.hedefCiz(t,Re)}),$.nisanCiz(M.hal==="vur"&&!Xs&&!Oe?vS():null),$.izCiz(M.hal==="vur"&&!Oe?M.iz:null),window.__CIZME||$.ciz(-Be),M.as&&(hn.goz&&!window.__CIZME&&Uh(),sS()),M.dg&&(window.__CIZME||Uh(),AS()),Xs!==y0&&(window.__CIZME||Uh(),Xs=y0,qh()!==!!G0&&Er())}var Xs=0,y0=0,Wl=0;function Uh(){var n=dt("gecis"),t=dt("sahne");n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),Wl=.7,n.style.opacity=1}function NS(n){if(Wl>0){Wl=Math.max(0,Wl-n);var t=Wl/.7;dt("gecis").style.opacity=t*t*(3-2*t)}}function v0(){var n=M.b!==1||M.di?"":M.hal==="git"?"bIleri":M.hal==="vur"&&!M.atis?"bAtes":"";n!==v0.h&&(v0.h=n,["bIleri","bAtes"].forEach(function(t){dt(t).classList.toggle("goster",t===n)}))}var Fh=1;function rc(n){var t=dt("gtank"),e=t.clientWidth,i=t.clientHeight,r=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*r)||n)&&(t.width=Math.round(e*r),t.height=Math.round(i*r));var s=Ks();s.fuzeDolu&&s.fuzeDolu(1),Fh+=(1-Fh)*.07,s.kule.rotation.y=Math.sin(Re*.35)*.2,s.namlu.rotation.z=.1,s.guncelle(0,0,Re),sn.evde(s,Re),window.__CIZME||$.garajCiz(t,s,.85+Re*.22,2.4+s.olcu.yuk*.7,0,Fh)}}function qi(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=jt.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var r=document.createElement("b");if(r.textContent=n.ad,t.appendChild(r),n.kd){var s=document.createElement("div");s.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),s.appendChild(o)}t.appendChild(s)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):Vs()<n.p?(c.textContent=n.p-Vs()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p?n.p+" alt\u0131na al":"Hediye! Takal\u0131m",c.onclick=function(){Vs()<n.p||(V.hc+=n.p,n.al(),Oi(),Hn(),Te("al"),So(),n.dene&&US(n.dene,n.ad,n.y))}),t.appendChild(c),t}var Os=[];function af(n,t){$.resimVar(t)?$.resim(n,t):Os.push([n,t])}function u0(n,t){return function(e){af(e,Object.assign({gv:t,nm:V.nm,boya:V.sb},n))}}var gi={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=jt.celik(n,-18,18),jt.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=jt.dik(n,-40,40,jt.BOYA.orman.r.slice(0,3)),jt.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",jt.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",jt.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=jt.celik(n,-110,0),jt.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,bn),n.fill()},dr:function(n){jt.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),jt.tankDron(n,-44,-8,2.2)},bd:function(n){jt.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,bn),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=jt.celik(n,-17,17),jt.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)jt.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",jt.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=jt.celik(n,-17,17),jt.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=jt.BOYA[V.sb].r[1],jt.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",jt.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",jt.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function Gg(n){var t=Gs.indexOf(n)-V.pr.n;return qi({id:"kp_"+n,ad:n[0]==="t"?"Gizli tank":"Gizli par\xE7a",y:t+" b\xF6l\xFCm daha bitir, a\xE7\u0131ls\u0131n.",ciz:function(e){e.fillStyle="#39424A",jt.yuv(e,-52,-30,104,84,12),e.fill(),e.strokeStyle="#39424A",e.lineWidth=12,e.beginPath(),e.arc(0,-32,28,Math.PI,0),e.stroke(),e.fillStyle="#E2B23C",e.font="900 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("?",0,15)},kilit:t+" b\xF6l\xFCm sonra"})}function Vg(n){var t=n?Yr[n]:{ad:"Titan",y:"\u0130lk b\xFCy\xFCk tank\u0131n."},e=!n||V.pr.ac[n],i=V.pr.tp===n;return qi({id:"t"+n,ad:t.ad,y:t.y,ciz:function(r){af(r,{gv:6,nm:V.nm,boya:V.sb,tp:n,sl:{}})},p:0,var:i,bitti:e?i?"Se\xE7ili":"Se\xE7":"",tikla:e&&!i?function(){V.pr.tp=n,Oi(),Hn(),Te("al"),So()}:null,dene:"t"+n,al:function(){V.pr.ac[n]=1,V.pr.tp=n}})}var zS={db:"K\xFCt\xFCkleri \xF6n\xFCne katt\u0131!",kp:"Karl\u0131 tepeye t\u0131rman\u0131yor!",zh:"Toplar z\u0131rhtan sekiyor!",pj:"Hedefleri tek tek buluyor!",mt:"H\u0131zlan\u0131yor!",rd:"Saklanan robotlar\u0131 buldu!"},Sx=0;function US(n,t){var e=n[0]==="t";Sx=dt("garaj").scrollTop,Ks(),dt("dnA").textContent=t,dt("dnY").textContent=e?Yr[+n[1]].y:zS[n.slice(0,2)],fi("deneme"),$.deneme.basla(e?n:n.slice(0,2),+n[e?1:2],Te)}function Ex(){un==="deneme"&&($.deneme.bitir(),ec="",fi("garaj"),dt("garaj").scrollTop=Sx)}dt("dnG").onclick=Ex;function So(){dt("gPara").textContent=Vs();var n=dt("gliste");n.innerHTML="",Os=[];function t(u){var d=document.createElement("h3");d.textContent=u,n.appendChild(d);var f=document.createElement("div");return f.className="gr",n.appendChild(f),f}var e=t("F\xFCze kamyonu");if(!tf())e.appendChild(qi({id:"fk",ad:"Gizli kamyon",y:_o[0]-V.pr.fn+" b\xF6l\xFCm daha bitir, hediye a\xE7\u0131ls\u0131n.",ciz:gi.nm,kilit:_o[0]-V.pr.fn+" b\xF6l\xFCm sonra"}));else{var i=Ql(),r=_o[i+1];e.appendChild(qi({id:"fk",ad:"F\xFCze kamyonu",kd:[i+1,4],y:jg[i]+(r?" "+(r-V.pr.fn)+" b\xF6l\xFCm sonra geli\u015Fir.":""),ciz:u0({fk:1,fr:V.pr.fr,fs:i,aci:.95},V.gv),p:0,var:hi(),bitti:hi()?"Se\xE7ili, tanka d\xF6n":"Se\xE7",tikla:function(){V.pr.fa=hi()?0:1,Oi(),Hn(),Te("al"),So(),rc(1)}}));var s=document.createElement("div");s.className="kr fkr",s.innerHTML="<b>Kamyonun rengi</b><span>Hepsi bedava, istedi\u011Fin zaman de\u011Fi\u015Ftir.</span><div></div>",$.fkRenk.forEach(function(u,d){var f=document.createElement("button");f.style.background="#"+("00000"+u[1].toString(16)).slice(-6),f.setAttribute("aria-label",u[0]),f.dataset.id="fr"+d,V.pr.fr===d&&(f.className="sc"),f.onclick=function(){var h=dt("garaj").scrollTop;V.pr.fr=d,V.pr.fa=1,Oi(),Hn(),Te("al"),So(),rc(1),dt("garaj").scrollTop=h},s.lastChild.appendChild(f)}),e.appendChild(s)}e=t("Tank\u0131n\u0131 b\xFCy\xFCt");var a=V.gv<6?V.gv+1:6,o=Oh.filter(function(u){return u.gv===a})[0];if(e.appendChild(qi({id:"gv",ad:V.gv<6?jt.GOVDE[a].ad+" g\xF6vde":"Titan g\xF6vde",kd:[V.gv,6],y:V.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(o?o.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:u0({},a),p:jt.GOVDE[a].p,bitti:V.gv>=6?"En b\xFCy\xFCk!":"",al:function(){Fh=jt.GOVDE[V.gv].s/jt.GOVDE[V.gv+1].s,V.gv++}})),e.appendChild(qi({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[V.nm,Jl],y:V.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:gi.nm,p:Qg(V.nm),bitti:V.nm>=Jl?"En g\xFC\xE7l\xFC!":"",al:function(){V.nm++}})),e.appendChild(qi({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[V.hz,$l],y:"Tank daha s\u0131k ate\u015F eder.",ciz:gi.hz,p:tx(V.hz),bitti:V.hz>=$l?"En h\u0131zl\u0131!":"",al:function(){V.hz++}})),V.gv>=3){e=t("Usta par\xE7alar\u0131");var l=Gs.filter(function(u){return!ya(u)&&(u[0]!=="t"||V.gv>=6)})[0];if(["db","kp","zh","pj","mt","rd"].forEach(function(u){var d=jl[u],f=V.pr[u],h=u+Math.min(3,f+1),p={};if(!f&&!ya(h)){h===l&&e.appendChild(Gg(h));return}Object.keys(jl).forEach(function(y){p[y]=y===u?Math.min(3,f+1):0}),e.appendChild(qi({id:u,ad:f>=3?"Efsane "+d.ad.toLocaleLowerCase("tr"):b0(h),kd:[f,3],y:f>=3?d.y[2]:d.y[f],ciz:function(y){af(y,{gv:Math.max(3,V.gv),nm:V.nm,boya:V.sb,tp:Ws().tp,pr:p,aci:u==="mt"?3.75:u==="rd"||u==="pj"?.5:.85,yakin:u})},p:$g(h),var:f,bitti:f>=3?"Son a\u015Fama!":"",kilit:ya(h)?"":Gs.indexOf(h)-V.pr.n+" b\xF6l\xFCm sonra",dene:u+Math.min(3,f+1),al:function(){V.pr[u]++}}))}),V.gv>=6){e=t("Tanklar"),e.appendChild(Vg(0));for(var c=1;c<Yr.length;c++)if(V.pr.ac[c]||ya("t"+c))e.appendChild(Vg(c));else{e.appendChild(Gg("t"+c));break}}}e=t("Yeni silahlar"),Oh.forEach(function(u){e.appendChild(qi({id:u.id,ad:u.ad,y:u.y,ciz:gi[u.id],p:u.p,var:V.sl[u.id],bitti:V.sl[u.id]?"Tak\u0131l\u0131":"",kilit:V.gv<u.gv?"\xD6nce "+jt.GOVDE[u.gv].ad+" g\xF6vde":"",al:function(){V.sl[u.id]=1}}))}),e.appendChild(qi({id:"lz",ad:"Dron lazeri",kd:[V.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][V.dn.lz],ciz:gi.lz,p:Tb[V.dn.lz],var:V.dn.lz,bitti:V.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:V.sl.dr?"":"\xD6nce dron",al:function(){V.dn.lz++}})),e.appendChild(qi({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas, dronu kendin u\xE7ur, bombay\u0131 sen b\u0131rak.",ciz:gi.bd,p:1500,var:V.dn.bd,bitti:V.dn.bd?"Tak\u0131l\u0131":"",kilit:V.sl.dr?"":"\xD6nce dron",al:function(){V.dn.bd=1}})),e=t("Boss kupalar\u0131"),ui.SIRA.forEach(function(u,d){var f=V.bs[u]||0;e.appendChild(qi({id:"k_"+u,ad:ui.B[u].ad,y:f?f+" kez y\u0131kt\u0131n.":d*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(h){h.scale(.36,.36),h.translate(-190,-200),f||(h.globalAlpha=.28),ui.ciz(h,u)},var:f,bitti:f?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(jt.BOYA).forEach(function(u){var d=jt.BOYA[u];e.appendChild(qi({id:"b_"+u,ad:u==="orman"&&Ws().tp?"Kendi boyas\u0131":d.ad,ciz:u0({boya:u,tp:Ws().tp},V.gv),p:d.p,var:V.sb===u,bitti:V.by[u]?V.sb===u?"Se\xE7ili":"Se\xE7":"",tikla:V.by[u]&&V.sb!==u?function(){V.sb=u,Oi(),So()}:null,al:function(){V.by[u]=1,V.sb=u}}))})}var h0=0,wo=null,FS=0,_0=null,G0=0;function qh(){return hn.goz&&!Xs&&!Oe}function Er(){var n=G0=qh()&&un==="oyun";dt("gozB").style.display=un==="oyun"?"flex":"none",dt("gozB").lastChild.textContent=hn.goz?"D\u0131\u015Far\u0131":"\u0130\xE7eri",dt("kokC").style.display=dt("gosC").style.display=n?"block":"none",dt("mesaj").classList.toggle("ic",!!n),n&&(BS(),_0=null),$.icAc(n?1:0,n&&wo.s,E0())}function BS(){var n=Sn<kn,t,e,i,r,s=dt("tus").querySelectorAll(".el"),a=s[0].getBoundingClientRect(),o=s[1].getBoundingClientRect();if(n)t=98,e=Sn-10,i=Math.max(148,dt("molaB").offsetTop+62),r=108;else if(t=a.right+14,e=o.left-14,r=Math.max(96,Math.min(180,kn*.25)),i=kn-r-8,e-t>r*4.1){var l=(t+e)/2,c=r*2.05;l=Math.max(t+c,Math.min(e-c,Sn/2)),t=l-c,e=l+c}var u=e-t,d=Math.min(r*.4,u*.13),f=Math.min((r-20)*1.6,u-d*4-44),h=f/1.6;wo={x:t,y:i,w:u,h:r,r:d,s:{x:t+u/2-f/2,y:i+r/2-h/2,w:f,h}},OS(n)}function OS(n){var t=dt("kokC"),e=Math.min(2,devicePixelRatio||1),i=t.getContext("2d"),r=wo,s;t.width=Sn*e,t.height=kn*e,i.scale(e,e);var a=Math.max(12,Math.min(Sn,kn)*.035),o=i.createLinearGradient(0,0,0,kn),l=hi(),c=l?$.fkRenk[V.pr.fr][1]:0,u=function(p){return"rgb("+[16,8,0].map(function(y){return Math.round((c>>y&255)*p+18*(1-p))}).join()+")"};if(o.addColorStop(0,l?u(.42):"#2C3338"),o.addColorStop(1,l?u(.26):"#1F2529"),i.fillStyle=o,i.beginPath(),i.rect(0,0,Sn,kn),i.roundRect?i.roundRect(a,a,Sn-2*a,kn-2*a-(n?0:r.h*.5),34):i.rect(a,a,Sn-2*a,kn-2*a-(n?0:r.h*.5)),i.fill("evenodd"),i.strokeStyle="#4A545B",i.lineWidth=3,jt.yuv(i,a,a,Sn-2*a,kn-2*a-(n?0:r.h*.5),34),i.stroke(),i.fillStyle="#59636A",l)HS(i,a,n);else for(s=0;s<9;s++){var d=Sn*(s+.5)/9;[a*.5,kn-a*.5].forEach(function(p){i.beginPath(),i.arc(d,p,3.4,0,bn),i.fill()})}i.fillStyle="#2A3136",jt.yuv(i,r.x,r.y,r.w,r.h,18),i.fill(),i.strokeStyle="#56616A",i.lineWidth=3,i.stroke(),[[r.x+10,r.y+10],[r.x+r.w-10,r.y+10],[r.x+10,r.y+r.h-10],[r.x+r.w-10,r.y+r.h-10]].forEach(function(p){i.fillStyle="#6A757D",i.beginPath(),i.arc(p[0],p[1],3,0,bn),i.fill()});var f=r.s;i.clearRect(f.x,f.y,f.w,f.h),i.strokeStyle="#12161A",i.lineWidth=6,i.strokeRect(f.x-2,f.y-2,f.w+4,f.h+4),i.fillStyle="rgba(18,22,26,.75)",i.fillRect(f.x+1,f.y+1,62,19),i.fillStyle="#E4F4F5",i.font="800 12px Arial",i.textBaseline="middle",i.textAlign="center",i.fillText(sn.L.sl?"DRON":"\xDCSTTEN",f.x+32,f.y+11),[[0,"HIZ"],[1,l?"F\xDCZE":"NAMLU"]].forEach(function(p){var y=M0(p[0]),g=r.r*(l&&!p[0]?.74:1);for(i.fillStyle="#12161A",i.beginPath(),i.arc(y[0],y[1],g,0,bn),i.fill(),i.strokeStyle="#7A858D",i.lineWidth=3,i.stroke(),s=0;s<=8;s++){var m=Math.PI*(.8+1.4*s/8);i.strokeStyle=s>6&&!p[0]?"#C7622B":"#D5DADE",i.lineWidth=s%2?1.5:3,i.beginPath(),i.moveTo(y[0]+Math.cos(m)*g*.72,y[1]+Math.sin(m)*g*.72),i.lineTo(y[0]+Math.cos(m)*g*.88,y[1]+Math.sin(m)*g*.88),i.stroke()}i.fillStyle="#D5DADE",i.font="800 "+Math.max(10,g*.25)+"px Arial",i.fillText(p[1],y[0],y[1]+g*.66)});var h=dt("gosC");h.width=r.w*e,h.height=r.h*e,h.style.left=r.x+"px",h.style.top=r.y+"px",h.style.width=r.w+"px",h.style.height=r.h+"px"}function HS(n,t,e){if(!e){var i=Math.min(190,Sn*.17),r=Math.min(30,kn*.05);[Sn*.5-i*1.75,Sn*.5+i*.75].forEach(function(s){n.fillStyle="#4B5358",jt.yuv(n,s,t-2,i,r,8),n.fill(),n.strokeStyle="#2B3135",n.lineWidth=2,n.stroke(),n.fillStyle="#39413F",n.fillRect(s+i*.12,t+r*.55,i*.76,2)})}}function GS(n,t,e,i,r){n.save(),n.translate(t,e),n.rotate(r),n.lineCap="butt",n.strokeStyle="#0D1012",n.lineWidth=i*.2,n.beginPath(),n.arc(0,0,i*1.06,0,bn),n.stroke(),n.strokeStyle="#5E6A72",n.lineWidth=2,n.beginPath(),n.arc(0,0,i*1.13,0,bn),n.stroke(),n.strokeStyle="#0D1012",n.lineWidth=i*.17,[.1,.5,.9].forEach(function(s){var a=Math.PI*s;n.beginPath(),n.moveTo(Math.cos(a)*i*.78,Math.sin(a)*i*.78),n.lineTo(Math.cos(a)*i,Math.sin(a)*i),n.stroke()}),n.restore()}function M0(n){var t=wo,e=(t.s.x-t.x)/2;return n?[t.x+t.w-e,t.y+t.h*.5]:[t.x+e,t.y+t.h*.5]}function VS(){if(wo){var n=sn.L.sl,t=!_0;if(n){var e=Tt.he&&M.hal==="vur"?Tt.he:null;qn.set(e?e.x:cn*.5,e?e.y:1,e?e.z:-M.sx-va*.6),$.dronKam(n.p,qn,t)}else ic.set(cn,17,-Be+7),qn.set(cn,0,-Be-6),$.dronKam(ic,qn,t);if(_0=1,!(FS++%3)){var i=dt("gosC"),r=Math.min(2,devicePixelRatio||1),s=i.getContext("2d"),a=wo;s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,a.w,a.h);var o=hi();if(o){var l=M0(0);h0+=(Math.max(-.9,Math.min(.9,Vr*.28))-h0)*.2,GS(s,l[0]-a.x,l[1]-a.y,a.r,h0)}[Math.abs(mi)/(ax*1.5),o?1-ys/Yh:(Ji+.2)/1.66].forEach(function(c,u){var d=M0(u),f=a.r*(o&&!u?.74:1),h=Math.PI*(.8+1.4*Math.max(0,Math.min(1,c))),p=d[0]-a.x,y=d[1]-a.y;s.strokeStyle="#E2B23C",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(p-Math.cos(h)*f*.14,y-Math.sin(h)*f*.14),s.lineTo(p+Math.cos(h)*f*.66,y+Math.sin(h)*f*.66),s.stroke(),s.fillStyle="#7A858D",s.beginPath(),s.arc(p,y,f*.12,0,bn),s.fill()})}}}dt("gozB").onclick=function(){Hn(),hn.goz=hn.goz?0:1,ac(),Te("tik"),hn.goz||$.durus($.kamera,-Be,0,cn*(Sn<kn?.45:.75)),Er()};var Wg="ABCDEFGHJKLMNPRSTUVYZ";function WS(){for(var n=function(){return Wg[Math.floor(en()*Wg.length)]},t=n()+n();/AM|SK|SG|GT|PK|OC|MK|PC|AG/.test(t);)t=n()+n();return("0"+(1+Math.floor(en()*81))).slice(-2)+" "+t+" "+(100+Math.floor(en()*900))}function Kl(){var n=dt("alL");n.innerHTML="",Os=[];var t=[0].concat(V.gv>=6?Object.keys(V.pr.ac).map(Number):[]),e=V.pr;t.forEach(function(r){var s=document.createElement("div");s.className="alk"+(Ws().tp===r?" sc":""),s.dataset.t=r;var a=jt.tuval(300,156),o=a.getContext("2d");o.translate(150,78),af(o,{gv:V.gv,nm:V.nm,boya:V.sb,tp:r,sl:V.sl,pr:Ws().pr}),s.appendChild(a);var l=document.createElement("b");l.textContent=wb(r),s.appendChild(l);var c=document.createElement("small");c.textContent=(ki.ad[r]?(r?Yr[r].ad:jt.GOVDE[V.gv].ad+" g\xF6vde")+" \xB7 ":"")+(ki.g[r]||0)+" b\xF6l\xFCm kazand\u0131",s.appendChild(c);var u=document.createElement("i");u.textContent=ki.pl[r]||"Plakas\u0131z",ki.pl[r]||(u.className="yok");var d=document.createElement("div");if(d.appendChild(u),s.appendChild(d),[["Ad ver",function(){vo=-1,ma=ma===r?-1:r,Kl(),ma===r&&dt("alG").focus()}],[ki.pl[r]?"Plaka de\u011Fi\u015Ftir":"Plaka tak",function(){ma=-1,vo=vo===r?-1:r,Kl()}]].forEach(function(y,g){var m=document.createElement("button");m.textContent=y[0],m.dataset.is=g,m.onclick=function(){Hn(),y[1]()},s.appendChild(m)}),ma===r){var f=document.createElement("input");f.id="alG",f.maxLength=14,f.value=ki.ad[r]||"",f.placeholder="Tank\u0131n ad\u0131",f.autocomplete="off";var h=document.createElement("button");h.className="al",h.textContent="Kaydet",h.id="alT";var p=function(){var y=f.value.replace(/\s+/g," ").trim().slice(0,14);y?ki.ad[r]=y:delete ki.ad[r],ma=-1,A0(),Te("al"),Kl()};h.onclick=p,f.onkeydown=function(y){y.key==="Enter"&&p()},s.appendChild(f),s.appendChild(h)}vo===r&&YS(s,r,u),n.appendChild(s)});var i=Yr.length-t.length;dt("alN").textContent=(i>0?"Alb\xFCmde "+i+" bo\u015F yer daha var. ":"Alb\xFCm tamam! ")+"Ad ve plaka yaln\u0131z bu cihazda durur."}var vo=-1;function XS(n){return n.toLocaleUpperCase("tr").replace(/[ÇĞİÖŞÜ]/g,function(t){return{\u00C7:"C",\u011E:"G",\u0130:"I",\u00D6:"O",\u015E:"S",\u00DC:"U"}[t]}).replace(/[^A-Z]|[QWX]/g,"").slice(0,3)}function YS(n,t,e){var i=(ki.pl[t]||"").split(" "),r=document.createElement("div"),s=[];r.className="plk",[["\u015Eehir",i[0]||"",2,"34"],["Harf",i[1]||"",3,"TNK"],["Say\u0131",i[2]||"",4,"123"]].forEach(function(d,f){var h=document.createElement("label");h.textContent=d[0];var p=document.createElement("input");p.value=d[1],p.maxLength=d[2],p.placeholder=d[3],p.autocomplete="off",p.dataset.p=f,f!==1?p.inputMode="numeric":p.setAttribute("autocapitalize","characters"),p.oninput=function(){var y=f===1?XS(p.value):p.value.replace(/\D/g,"").slice(0,d[2]);y!==p.value&&(p.value=y),u(),y.length===d[2]&&s[f+1]&&s[f+1].focus()},p.onkeydown=function(y){y.key==="Enter"&&!l.disabled&&l.onclick()},h.appendChild(p),r.appendChild(h),s.push(p)});var a=document.createElement("p"),o=document.createElement("button"),l=document.createElement("button");o.textContent="\u015Eans\u0131ma",o.id="plS",l.textContent="Tak",l.id="plT",l.className="al";function c(){var d=+s[0].value;return{s:d,ok:d>=1&&d<=81&&s[1].value.length>0&&s[2].value.length>1,m:("0"+d).slice(-2)+" "+s[1].value+" "+s[2].value}}function u(){var d=c();l.disabled=!d.ok,e.className=d.ok?"":"yok",e.textContent=d.ok?d.m:(s[0].value||"__")+" "+(s[1].value||"__")+" "+(s[2].value||"___"),a.textContent=s[0].value&&(d.s<1||d.s>81)?"\u015Eehir numaras\u0131 01 ile 81 aras\u0131nda olur.":"\u015Eehir numaras\u0131, 1-3 harf, 2-4 rakam yaz."}o.onclick=function(){WS().split(" ").forEach(function(d,f){s[f].value=d}),Te("tik"),u()},l.onclick=function(){var d=c();d.ok&&(ki.pl[t]=d.m,vo=-1,A0(),Hn(),Te("al"),Kl())},r.appendChild(a),r.appendChild(o),r.appendChild(l),n.appendChild(r),u()}var ma=-1;dt("albume").onclick=function(){Hn(),ma=vo=-1,fi("album"),Kl()};dt("alB").onclick=function(){fi("menu")};var ln=null,Dh=1e3,Lh=500;function Hs(n,t){var e=n?1:-1,i=90+t*820,r=250+e*Math.sin(t*Math.PI)*150+Math.sin(t*9+n*2)*18*Math.sin(t*Math.PI);return[i,r]}function KS(n){M&&(sf(),M=null);var t=m0(n);ln={b:n,Y:t,t:0,sec:-1,kit:"",g:ZS(n,t),ses:{}},dt("hrA").textContent="G\xF6zc\xFC g\xF6revi \xB7 B\xF6l\xFCm "+n,fi("harita"),Zl()}function ZS(n,t){var e=jt.tuval(Dh,Lh),i=e.getContext("2d"),r=jt.rng(n*97+3),s,a;for(i.fillStyle="#7C8A58",i.fillRect(0,0,Dh,Lh),s=0;s<90;s++)i.fillStyle=s%2?"rgba(92,107,64,.35)":"rgba(150,160,110,.28)",i.beginPath(),i.ellipse(r()*Dh,r()*Lh,30+r()*70,14+r()*30,r()*3,0,bn),i.fill();for(t.forEach(function(o,l){for(i.save(),i.fillStyle=o.ar==="dere"?"#8B9A62":Ys[o.ar].renk,i.beginPath(),s=0;s<=40;s++){var c=.1+.8*s/40,u=Hs(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.sin(s*1.7)*5;s?i.lineTo(u[0],u[1]-d):i.moveTo(u[0],u[1]-d)}for(s=40;s>=0;s--)c=.1+.8*s/40,u=Hs(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.cos(s*1.3)*5,i.lineTo(u[0],u[1]+d);for(i.closePath(),i.fill(),i.clip(),s=0;s<26;s++){c=.14+.72*r(),u=Hs(l,c);var f=u[0]+(r()-.5)*30,h=u[1]+(r()<.5?-1:1)*(30+r()*32);o.ar==="kar"?(i.fillStyle="#9FB3BE",jt.cok(i,[f-17,h+13,f,h-17,f+17,h+13]),i.fill(),i.fillStyle="#fff",jt.cok(i,[f-7,h-5,f,h-17,f+7,h-5]),i.fill()):o.ar==="col"?(i.strokeStyle="#B27F47",i.lineWidth=4,i.beginPath(),i.arc(f,h+10,17,Math.PI*1.15,Math.PI*1.85),i.stroke()):(i.fillStyle="#4F6B43",i.beginPath(),i.arc(f,h,9,0,bn),i.fill(),i.fillStyle="#5F7F50",i.beginPath(),i.arc(f-2,h-3,6,0,bn),i.fill())}o.ar==="dere"&&o.D.forEach(function(p,y){var g=Hs(l,(y+.55)/(o.D.length+.4));i.strokeStyle="#5B8797",i.lineWidth=17,i.beginPath(),i.moveTo(g[0]-14,g[1]-90),i.quadraticCurveTo(g[0]+16,g[1],g[0]-8,g[1]+90),i.stroke(),i.strokeStyle="#8FB4C0",i.lineWidth=3,i.stroke()}),i.restore()}),t.forEach(function(o,l){i.lineCap="round",[["#5d4f36",17],["#CDBB8C",11]].forEach(function(c){for(i.strokeStyle=c[0],i.lineWidth=c[1],i.beginPath(),s=0;s<=50;s++){var u=Hs(l,s/50);s?i.lineTo(u[0],u[1]):i.moveTo(u[0],u[1])}i.stroke()})}),i.strokeStyle="rgba(30,40,30,.13)",i.lineWidth=2,s=1;s<10;s++)i.beginPath(),i.moveTo(s*100,0),i.lineTo(s*100,Lh),i.stroke();for(s=1;s<5;s++)i.beginPath(),i.moveTo(0,s*100),i.lineTo(Dh,s*100),i.stroke();return e}function qS(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#B23A30",n.beginPath(),n.arc(0,0,27,0,bn),n.fill(),n.strokeStyle="#fff",n.lineWidth=4,n.stroke(),n.fillStyle="#E9EEF0",jt.yuv(n,-14,-12,28,22,5),n.fill(),n.fillStyle="#22282C",n.fillRect(-10,-6,20,8),n.fillStyle="#E2B23C",n.beginPath(),n.arc(-5,-2,3,0,bn),n.arc(5,-2,3,0,bn),n.fill(),n.strokeStyle="#E9EEF0",n.lineWidth=3,n.beginPath(),n.moveTo(0,-12),n.lineTo(0,-20),n.stroke(),n.restore()}function JS(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),[["#fff",17],["#2F6A9E",13],["#fff",8],["#2F6A9E",4]].forEach(function(r){n.fillStyle=r[0],n.beginPath(),n.arc(0,0,r[1],0,bn),n.fill()}),n.restore()}var Xg=2.7;function $S(n){if(ln){ln.t+=n;var t=dt("hrC"),e=t.getContext("2d");e.setTransform(1,0,0,1,0,0),e.drawImage(ln.g,0,0),ln.Y.forEach(function(i,r){var s=(ln.t-.4-r*(Xg+.4))/Xg;if(ln.sec===r){e.strokeStyle="#E2B23C",e.lineWidth=7,e.setLineDash([22,16]),e.lineDashOffset=-ln.t*26,e.beginPath();for(var a=0;a<=50;a++){var o=Hs(r,a/50);a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])}e.stroke(),e.setLineDash([])}if(i.D.forEach(function(c,u){var d=(u+1)/(i.D.length+.4),f=Math.max(0,Math.min(1,(s-d)*7));if(ln.gec&&(f=1),!!f){var h=Hs(r,d);c==="robot"?(qS(e,h[0],h[1],f),ln.ses[r+"_"+u]||(ln.ses[r+"_"+u]=1,ln.gec||Te("tik"))):JS(e,h[0],h[1],f)}}),s>-.1&&s<1.1&&!ln.gec){var l=Hs(r,Math.max(0,Math.min(1,s)));e.fillStyle="rgba(255,255,255,.2)",e.beginPath(),e.arc(l[0],l[1],66,0,bn),e.fill(),jt.tankDron(e,l[0],l[1]-46+Math.sin(Re*3)*3,1.15)}}),e.fillStyle="#37442A",jt.yuv(e,52,226,62,48,10),e.fill(),e.fillStyle="#8FA06A",jt.yuv(e,60,233,46,34,8),e.fill(),e.fillStyle="#2b2f33",e.fillRect(84,246,52,8),e.fillStyle="#5F7142",e.beginPath(),e.arc(83,250,12,0,bn),e.fill(),e.fillStyle="#3b3124",e.fillRect(912,200,6,66),e.fillStyle="#C7622B",jt.cok(e,[918,200,966,216,918,232]),e.fill()}}function Zl(){var n=dt("hrL");n.innerHTML="";var t=ln.sec>=0?ln.Y[ln.sec]:null;dt("hrS").textContent=t?Ys[t.ar].ipucu:"Dron \xF6nden u\xE7tu. Hangi yoldan gidelim?";function e(s,a,o,l,c){var u=document.createElement("button");if(u.className="hk"+(l?" sc":""),o){var d=jt.tuval(300,156),f=d.getContext("2d");f.translate(150,78),o(f),u.appendChild(d)}var h=document.createElement("b");return h.textContent=s,u.appendChild(h),a&&(h=document.createElement("small"),h.textContent=a,u.appendChild(h)),u.onclick=function(){Hn(),c()},n.appendChild(u),u}t?Object.keys(Fg).forEach(function(s){e(Fg[s],"",gi["k_"+s],ln.kit===s,function(){ln.kit=s,Te("tik"),Zl()}).dataset.kit=s}):ln.Y.forEach(function(s,a){var o=Nb(s.D);e(Ys[s.ar].ad,(a?"Alttaki yol":"\xDCstteki yol")+" \xB7 "+o+" robot dura\u011F\u0131"+(s.zor?" \xB7 daha \xE7ok alt\u0131n":""),null,0,function(){ln.sec=a,ln.gec=1,ln.kit="",Te("tam"),Zl()}).dataset.yol=a}),dt("hrB").style.display=t?"":"none",dt("hrB").disabled=!ln.kit,dt("hrG").textContent=t?"Yolu de\u011Fi\u015Ftir":"Geri";var i=dt("hrT");i.innerHTML="";var r=V.gv>=6?Object.keys(V.pr.ac):[];i.style.display=t&&r.length?"":"none",t&&r.length&&[0].concat(r.map(Number)).forEach(function(s){var a=document.createElement("button");a.textContent=s?Yr[s].ad:"Titan",a.className=V.pr.tp===s?"sc":"",a.onclick=function(){V.pr.tp=s,Oi(),Te("tik"),Zl()},i.appendChild(a)})}dt("hrG").onclick=function(){ln.sec>=0?(ln.sec=-1,Zl()):(ln=null,fi("menu"))};dt("hrB").onclick=function(){if(!(!ln||!ln.kit)){Hn();var n=ln.Y[ln.sec],t={ar:n.ar,zor:n.zor,D:n.D.slice(),kit:ln.kit},e=ln.b;ln=null,Kh(e,t)}};gi.k_zincir=function(n){for(var t=0;t<6;t++)n.strokeStyle=t%2?"#C7622B":"#7d868d",n.lineWidth=9,n.beginPath(),n.ellipse(-88+t*35,Math.sin(t*1.1)*12,24,14,t%2?.5:-.35,0,bn),n.stroke()};gi.k_filtre=function(n){n.fillStyle="#C79A35",jt.yuv(n,-42,-46,84,104,12),n.fill(),n.fillStyle="#3B4147";for(var t=0;t<5;t++)n.fillRect(-42,-32+t*19,84,8);n.fillStyle="#70787F",jt.yuv(n,-52,-62,104,20,8),n.fill()};gi.asker=function(n){n.fillStyle="#C7622B",jt.yuv(n,-34,-16,18,34,7),n.fill(),n.fillStyle="#7E9458",jt.yuv(n,-20,-18,36,40,10),n.fill(),jt.yuv(n,-18,18,14,40,5),n.fill(),jt.yuv(n,2,18,14,40,5),n.fill(),n.fillStyle="#E3B08A",n.beginPath(),n.arc(0,-34,15,0,bn),n.fill(),n.fillStyle="#7E9458",n.beginPath(),n.arc(0,-38,20,Math.PI,bn),n.fill(),n.fillRect(-22,-40,48,6),n.fillStyle="#D5DADE",jt.yuv(n,-2,-8,58,12,4),n.fill(),n.fillStyle="#C7622B",n.fillRect(48,-9,12,14)};gi.fz=function(n){n.rotate(-.5),n.fillStyle="#D5DADE",jt.yuv(n,-58,-17,100,34,8),n.fill(),n.fillStyle="#E2B23C",jt.cok(n,[40,-17,84,0,40,17]),n.fill(),n.fillStyle="#E2B23C",jt.cok(n,[-58,-14,-20,-17,-52,-42,-74,-42]),n.fill(),jt.cok(n,[-58,14,-20,17,-52,42,-74,42]),n.fill(),n.fillStyle="#3B4147",n.fillRect(-72,-11,14,22)};gi.k_snorkel=function(n){n.strokeStyle="#B8612E",n.lineWidth=24,n.lineCap="butt",n.beginPath(),n.moveTo(28,68),n.lineTo(28,-20),n.arc(0,-20,28,0,Math.PI,!0),n.lineTo(-28,-2),n.stroke(),n.fillStyle="#3B4147",n.fillRect(13,6,30,9),n.fillRect(13,38,30,9),n.strokeStyle="#5B8797",n.lineWidth=7,n.beginPath();for(var t=-120;t<=120;t+=6)t>-120?n.lineTo(t,60+Math.sin(t*.12)*6):n.moveTo(t,60);n.stroke()};function fi(n){var t=un;un=n,["menu","garaj","sonuc","ayarlar","deneme","harita","album"].forEach(function(i){dt(i).classList.toggle("acik",i===n)});var e=n==="oyun";Jh(),dt("hud").style.display=e?"flex":"none",dt("tus").style.display=e?"flex":"none",e||(Tr(),rf.forEach(function(i){i.om=0,i.e.style.opacity=0}),xi=!1,dt("mesaj").style.opacity=0),rx.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&($.geriDon(),M&&$.tank&&n!=="deneme"&&Zh()),n==="menu"&&(V0(),zn.ac=!1),n==="garaj"&&(So(),dt("garaj").scrollTop=0,rc(1),zn.ac=!1),n==="ayarlar"&&of(),e?(Tx(),sc()):dt("kmB").style.display="none",cf(),Er()}function Tx(){var n=hi(),t=function(e,i){dt(e).style.display=i?"inline-block":"none"};t("bRk",V.sl.rk&&!n),t("bHv",V.sl.hv&&!n),t("bFz",n),t("bBm",V.dn.bd),t("bIn",1),dt("kmB").style.display=tf()?"flex":"none",dt("kmB").lastChild.textContent=n?"Tank":"Kamyon",dt("kmB").classList.toggle("t",n)}function V0(){wn=Math.max(1,Math.min(V.bol,wn));var n=ex();dt("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-V.th)+" tahta sonra "+n.sonra[1]:""),dt("mPara").textContent=Vs();var t=V.yl[wn]||0;dt("mBol").innerHTML=(ui.bossMu(wn)?"Boss "+wn:ef(wn)?"G\xF6zc\xFC "+wn:"B\xF6l\xFCm "+wn)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",dt("bg").disabled=wn<=1,dt("bi").disabled=wn>=V.bol,dt("garaja").className=bx()?"al":""}function sc(){if(M){dt("hPara").textContent=Vs(),dt("hBol").textContent="B\xF6l\xFCm "+M.b;var n=M.D.map(function(i,r){return'<i class="'+(r===M.D.length-1?i==="boss"?"son boss ":"son ":"")+(r<M.di||r===M.di&&M.hal==="bitti"?"ok":r===M.di?"su":"")+'"></i>'}).join(" ");dt("durak")._h!==n&&(dt("durak")._h=n,dt("durak").innerHTML=n),dt("bRk").lastChild.style.height=To/9*100+"%",dt("bHv").lastChild.style.height=Ao/12*100+"%",dt("bFz").lastChild.style.height=ys/Yh*100+"%",dt("bIn").classList.toggle("pas",!Oe&&(M.hal!=="vur"||M.tamir>0||lr())),dt("bBm").lastChild.style.height=(lr()?1-Tt.ps/18:(Tt.bmT||0)/(Tt.bmM||11))*100+"%";var t=M.tip==="robot"&&M.ras>0&&M.hal==="vur"||M.kal<Mo(),e=t?M.kal+"/"+Mo()+(M.tamir>0?"t":""):"";sc.k!==e&&(sc.k=e,dt("kalkan").style.display=t?"flex":"none",dt("kalkan").innerHTML=M.tamir>0?"\u{1F527} Tamir":Array.from({length:Mo()},function(i,r){return r+1}).map(function(i){return'<i class="'+(i<=M.kal?"d":"")+'"></i>'}).join("")),Jh()}}function Jh(){var n=M&&M.boss,t=!!(n&&M.hal==="vur"&&un==="oyun"&&!n.dus);if(Jh.a!==t&&(Jh.a=t,dt("boss").style.display=t?"block":"none",dt("mesaj").classList.toggle("alt",t),t&&(dt("boss").firstChild.textContent=n.ad)),t){var e=M.T.reduce(function(i,r){return i+Math.max(0,r.hp)},0);dt("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var Ax=0,jS=[["Tank\u0131 ","Kamyonu "],["tank\u0131 ","kamyonu "],["Roket yetmez, topla da vur","F\xFCze yetmez, ATE\u015E ile de vur"],["topla bitir","ATE\u015E ile bitir"],["tank\u0131n topu","kamyonun ATE\u015E tu\u015Fu"],["Namluyu","Ni\u015Fan\u0131"],["namluyu","ni\u015Fan\u0131"]];function an(n,t){hi()&&jS.forEach(function(e){n=n.split(e[0]).join(e[1])}),dt("mesaj").firstChild.textContent=n,dt("mesaj").style.opacity=1,Ax=t?t/1e3:1e9}function of(){dt("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][hn.ses],dt("aMuz").textContent="M\xFCzik: "+(hn.muzik?"A\xE7\u0131k":"Kapal\u0131"),dt("aKum").textContent="Kumanda: "+(hn.kum==="joy"?"Joystick":"Tu\u015Flar"),dt("kNot").textContent="",dt("kod").value=""}dt("basla").onclick=function(){Hn(),H0(wn)};dt("garaja").onclick=function(){Hn(),fc="menu",fi("garaj")};dt("ayara").onclick=function(){fi("ayarlar")};dt("bg").onclick=function(){wn--,V0()};dt("bi").onclick=function(){wn++,V0()};var fc="menu";dt("gGeri").onclick=function(){fc==="mola"?$h():(sf(),M=null,fi("menu"))};dt("gOyna").onclick=function(){Hn(),fc==="mola"?$h():H0(wn)};dt("sDevam").onclick=function(){Hn(),H0(wn)};dt("sGaraj").onclick=function(){fc="menu",fi("garaj")};dt("sMenu").onclick=function(){sf(),M=null,fi("menu")};function $h(){var n=ec;Ks(),fi("oyun"),n!==ec&&M.hal==="vur"&&Dx(),Er(),tn&&(zn.ac=!0),M.gorev&&an(M.gorev.tur==="renk"?"Yaln\u0131z "+D0[M.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return un==="oyun"},dur:function(){Oi(),zn.ac=!1,fi("mola")},devam:function(){Hn(),$h()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return hn.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){Hn(),kx(),$h()}},{ad:"Garaja git",yap:function(){Hn(),fc="mola",fi("garaj")}}]};dt("aSes").onclick=function(){hn.ses=(hn.ses+1)%3,ac(),Hn(),w0(),of(),Te("tam")};dt("aMuz").onclick=function(){hn.muzik=!hn.muzik,ac(),w0(),of()};dt("aKum").onclick=function(){kx(),of()};dt("aGeri").onclick=function(){fi("menu")};dt("kGoster").onclick=function(){dt("kod").value="TK1-"+btoa(JSON.stringify(V)),dt("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";dt("kNot").textContent=n;try{navigator.clipboard.writeText(dt("kod").value).then(function(){dt("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};dt("kYukle").onclick=function(){try{var n=dt("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;V=xs(V,t),Oi(),wn=V.bol,dt("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{dt("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",ES],["bHv",wS],["bFz",TS],["kmB",yx],["bBm",uS],["bIn",mx]].forEach(function(n){dt(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),Hn(),n[1]()})});(function(){var n=dt("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),gi.rk(n),n=dt("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),gi.hv(n),n=dt("bFz").querySelector("canvas").getContext("2d"),n.translate(50,40),n.scale(.56,.56),gi.fz(n),n=dt("bIn").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),gi.asker(n),n=dt("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),gi.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){LS(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Bs={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},gs={};function Eo(){Object.keys(Bs).forEach(function(n){Di[Bs[n]]=lf[Bs[n]]?1:0}),Object.keys(gs).forEach(function(n){gs[n]&&(Di[Bs[gs[n]]]=1)}),Object.keys(Bs).forEach(function(n){dt(n).classList.toggle("bas",!!Di[Bs[n]])})}function Tr(){gs={},lf={},Cx(),Je.p=null,Je.x=Je.y=0,Eo()}var lf={},Ro=dt("joyB"),Wr={x:0,y:0};function jh(){return Ro.offsetWidth/2||60}function wx(){if(ji.p===null){var n=jh(),t=dt("tus").querySelector(".silah").getBoundingClientRect();Wr.x=n+26,Wr.y=(t.height>20?t.top:kn-24)-n-18,Rx(0,0)}}function Rx(n,t){Ro.style.transform="translate("+Wr.x.toFixed(1)+"px,"+Wr.y.toFixed(1)+"px)",Ro.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function Cx(){ji.p=null,ji.x=ji.y=0,Ro.classList.remove("on"),wx()}function Yg(n){var t=jh(),e=n.clientX-Wr.x,i=n.clientY-Wr.y,r=Math.hypot(e,i);r>t&&(Wr.x+=e*(1-t/r),Wr.y+=i*(1-t/r),e*=t/r,i*=t/r);var s=e/t,a=-i/t,o=Math.abs(s),l=Math.abs(a),c=function(u){return u=Math.abs(u)<.2?0:(Math.abs(u)-.2)/.6*Math.sign(u),C0(u)};o<l*.42?s=0:l<o*.42&&(a=0),ji.x=c(s),ji.y=c(a),Rx(e,i)}function Ix(n){Je.p=n.pointerId,Je.ex=n.clientX,Je.ey=n.clientY,Je.et=n.timeStamp}function Px(n){var t=n.clientX-Je.ex,e=n.clientY-Je.ey,i=Math.max(4,n.timeStamp-Je.et),r=Math.hypot(t,e)/i*1e3,s=(.0015+.0031*Math.max(0,Math.min(1,(r-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(Sn,kn)));Je.x+=t*s,Je.y-=e*s,Je.ex=n.clientX,Je.ey=n.clientY,Je.et=n.timeStamp,hn.ogr<400&&(hn.ogr+=Math.abs(t)+Math.abs(e))>=400&&(ac(),cf())}(function(){var n=dt("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),Hn();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<Sn*.5){if(ji.p!==null)return;ji.p=t.pointerId,Wr.x=Math.max(jh()*.6,t.clientX),Wr.y=Math.min(kn-jh()*.6,t.clientY),Ro.classList.add("on"),Yg(t)}else Je.p===null&&Ix(t)}),n.addEventListener("pointermove",function(t){t.pointerId===ji.p?Yg(t):t.pointerId===Je.p&&Px(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===ji.p?Cx():e.pointerId===Je.p&&(Je.p=null)})})})();function cf(){var n=hn.kum==="joy",t=un==="oyun";dt("tus").classList.toggle("joy",n),dt("alan").style.display=Ro.style.display=n&&t?"block":"none",dt("nisI").style.display=n&&t&&hn.ogr<400?"block":"none",n&&t&&(wx(),dt("nisI").style.setProperty("--n",dt("bAtes").offsetHeight+34+"px"))}function kx(){hn.kum=hn.kum==="joy"?"tus":"joy",ac(),Tr(),cf(),Er()}Object.keys(Bs).forEach(function(n){var t=dt(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),Hn();try{t.setPointerCapture(e.pointerId)}catch{}gs[e.pointerId]=n,n==="bAtes"&&(xi=!0,hn.kum==="joy"&&Je.p===null&&Ix(e)),Eo()}),t.addEventListener("pointermove",function(e){if(e.pointerId in gs){if(hn.kum==="joy"){e.pointerId===Je.p&&Px(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),r=i&&i.closest?i.closest("button"):null;r=r&&Bs[r.id]?r.id:null,r!==gs[e.pointerId]&&(gs[e.pointerId]=r,Eo())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete gs[i.pointerId],i.pointerId===Je.p&&(Je.p=null),Eo()})})});var Qh={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){un!=="oyun"||!Qh[n.key]||(n.preventDefault(),!n.repeat&&(Hn(),lf[Qh[n.key]]=1,n.key===" "&&(xi=!0),Eo()))});addEventListener("keyup",function(n){Qh[n.key]&&(delete lf[Qh[n.key]],Eo())});addEventListener("blur",Tr);document.addEventListener("touchmove",function(n){un==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(Oi(),tn&&tn.suspend()):tn&&un!=="mola"&&tn.resume()});addEventListener("pagehide",Oi);function Dx(){var n=M.hal;_x(),$.temizle(),M.at=[],M.iz=null,M.duvar=[],M.donen=null,M.sn.forEach(function(t){t.m=$.sandikKoy(t.x,t.z,t.s)}),(M.kt||[]).forEach(function(t){t.m=$.kutukKoy(t.x,t.z,t.r,t.l)}),n==="vur"&&hx()}addEventListener("resize",function(){sx(),Tr(),cf(),Er(),M&&M.hal==="vur"&&Dx()});window.CIKIS_GIZLE=function(){return un==="oyun"||un==="garaj"||un==="deneme"||un==="harita"||un==="album"};var Kg=0;function Lx(n){if(requestAnimationFrame(Lx),!window.__DUR){var t=Math.min(.05,(n-Kg)/1e3||0);Kg=n,W0(t)}}function W0(n){if(un==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&un==="oyun";e++)PS(n/t);sc(),un==="oyun"&&v0(),NS(n),(Ax-=n)<0&&(dt("mesaj").style.opacity=0),mS(n),Zh(),$.olc(n),Pb()}else if(un==="garaj"){if(Re+=n,Os.length){var i=Os.shift();$.resim(i[0],i[1])}rc()}else un==="harita"?(Re+=n,$S(n)):un==="album"?Os.length&&(i=Os.shift(),$.resim(i[0],i[1]),Os.length||$.geriDon()):un==="deneme"?$.deneme.adim(n)?Ex():window.__CIZME||$.deneme.ciz():un==="menu"&&(Re+=n,Zh())}window.TANK={inBin:mx,asker:function(){return Oe},topIster:U0,askerHedef:function(){return Oe&&Oe.he},degis:yx,fk:hi,fzT:function(){return ys},pk:function(){return Xs},pilot:function(){return lr()?{x:sn.L.bd.p.x,z:sn.L.bd.p.z,on:!!nf(sn.L.bd.p.x,sn.L.bd.p.z)}:null},tik:W0,durum:function(){return{ekran:un,oy:M,K:V,VW:Sn,VH:kn,yol:Be,yan:cn,z:Re,hiz:mi,egim:Xl,yon:Gr,kalk:Ji,tus:Di,joy:ji,kum:hn.kum,rz:M?M.rz*lc:0}},yer:function(n){return $.ekran(n.x,n.y,n.z)},istenen:Hi,duvarda:hc,TOP:bi,YC:oc,yonu:function(){var n=uc();return{x:qn.x,y:qn.y,z:qn.z,dx:n.x,dy:n.y,dz:n.z}},basla:Kh,gorevMi:ef,yollar:m0,gorev:function(n,t,e){var i=m0(n)[t];Kh(n,{ar:i.ar,zor:i.zor,D:i.D,kit:e})},alan:Mr,birles:xs,para:Vs,S:$,yukle:function(n){V=xs(ql(),n),Ks()}};wn=V.bol;sx();fi("menu");Ks();R0(bo(wn),wn,60);$.hazirla(function(){W0(0),dt("hazir").remove(),requestAnimationFrame(Lx)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
