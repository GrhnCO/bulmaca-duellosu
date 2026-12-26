(()=>{var S0=0,Qf=1,b0=2;var ea=1,E0=2,ja=3,ws=0,jn=1,hi=2,na=0,Qa=1,td=2,ed=3,nd=4,T0=5;var ia=100,A0=101,w0=102,R0=103,C0=104,I0=200,P0=201,k0=202,D0=203,id=204,rd=205,L0=206,N0=207,U0=208,z0=209,F0=210,B0=211,O0=212,H0=213,G0=214,Gc=0,Vc=1,Wc=2,za=3,Xc=4,Yc=5,Kc=6,Zc=7,bu=0,V0=1,W0=2,Pr=0,sd=1,ad=2,od=3,gl=4,ld=5,cd=6,ud=7;var hd=300,ra=301,to=302,Eu=303,Tu=304,Fa=1e3,Er=1001,qc=1002,ii=1003,X0=1004;var xl=1005;var Mi=1006,Au=1007;var is=1008;var Di=1009,fd=1010,dd=1011,eo=1012,wu=1013,cr=1014,Qi=1015,ur=1016,Ru=1017,Cu=1018,sa=1020,pd=35902,md=35899,gd=1021,xd=1022,hr=1023,jr=1026,rs=1027,Iu=1028,Pu=1029,Rs=1030,ku=1031;var Du=1033,yl=33776,vl=33777,_l=33778,Ml=33779,Lu=35840,Nu=35841,Uu=35842,zu=35843,Fu=36196,Bu=37492,Ou=37496,Hu=37488,Gu=37489,Sl=37490,Vu=37491,Wu=37808,Xu=37809,Yu=37810,Ku=37811,Zu=37812,qu=37813,Ju=37814,$u=37815,ju=37816,Qu=37817,th=37818,eh=37819,nh=37820,ih=37821,rh=36492,sh=36494,ah=36495,oh=36283,lh=36284,bl=36285,ch=36286;var Oo=2300,Jc=2301,Oc=2302,Bf=2303,Of=2400,Hf=2401,Gf=2402;var Y0=3200;var El=0,K0=1,ss="",ui="srgb",Ho="srgb-linear",Go="linear",un="srgb";var Hc=7680;var Z0=519,q0=512,J0=513,$0=514,yd=515,j0=516,Q0=517,vd=518,_d=519,Md=35044;var Sd="300 es",$i=2e3,Ba=2001;function Wx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tm(){let n=Vo("canvas");return n.style.display="block",n}var Fp={},Oa=null;function Wo(...n){let t="THREE."+n.shift();Oa?Oa("log",t,...n):console.log(t,...n)}function em(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Te(...n){n=em(n);let t="THREE."+n.shift();if(Oa)Oa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ee(...n){n=em(n);let t="THREE."+n.shift();if(Oa)Oa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function zo(...n){let t=n.join(" ");t in Fp||(Fp[t]=!0,Te(...n))}function nm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var im={[Gc]:Gc,[Wc]:Kc,[Xc]:Xc,[za]:Yc,[Vc]:Vc,[Kc]:Wc,[Zc]:Zc,[Yc]:za},Tr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var df=Math.PI/180,$c=180/Math.PI;function Cs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gi[n&255]+gi[n>>8&255]+gi[n>>16&255]+gi[n>>24&255]+"-"+gi[t&255]+gi[t>>8&255]+"-"+gi[t>>16&15|64]+gi[t>>24&255]+"-"+gi[e&63|128]+gi[e>>8&255]+"-"+gi[e>>16&255]+gi[e>>24&255]+gi[i&255]+gi[i>>8&255]+gi[i>>16&255]+gi[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function Yx(n,t){return(n%t+t)%t}function pf(n,t,e){return(1-e)*n+e*t}function rm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function uh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sm(n,t){if(t.constructor===Float32Array)return n;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function am(n,t){if(t.constructor===Float32Array)return n;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Rd=class Rd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rd.prototype.isVector2=!0;var Et=Rd,Pi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[a+0],h=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==f||c!==h||u!==p){let x=l*f+c*h+u*p+d*y;x<0&&(f=-f,h=-h,p=-p,y=-y,x=-x);let m=1-o;if(x<.9995){let _=Math.acos(x),A=Math.sin(_);m=Math.sin(m*_)/A,o=Math.sin(o*_)/A,l=l*m+f*o,c=c*m+h*o,u=u*m+p*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+h*o,u=u*m+p*o,d=d*m+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],h=s[a+2],p=s[a+3];return t[e]=o*p+u*d+l*h-c*f,t[e+1]=l*p+u*f+c*d-o*h,t[e+2]=c*p+u*h+o*f-l*d,t[e+3]=u*p-o*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),h=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cd=class Cd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),u=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this.z=Ke(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this.z=Ke(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mf.copy(this).projectOnVector(t),this.sub(mf)}reflect(t){return this.sub(mf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cd.prototype.isVector3=!0;var $=Cd,mf=new $,Bp=new Pi,Id=class Id{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],y=r[0],x=r[3],m=r[6],_=r[1],A=r[4],S=r[7],P=r[2],w=r[5],g=r[8];return s[0]=a*y+o*_+l*P,s[3]=a*x+o*A+l*w,s[6]=a*m+o*S+l*g,s[1]=c*y+u*_+d*P,s[4]=c*x+u*A+d*w,s[7]=c*m+u*S+d*g,s[2]=f*y+h*_+p*P,s[5]=f*x+h*A+p*w,s[8]=f*m+h*S+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*s,h=c*s-a*l,p=e*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(r*c-u*i)*y,t[2]=(o*i-r*a)*y,t[3]=f*y,t[4]=(u*e-r*l)*y,t[5]=(r*s-o*e)*y,t[6]=h*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gf.makeScale(t,e)),this}rotate(t){return zo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gf.makeRotation(-t)),this}translate(t,e){return zo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Id.prototype.isMatrix3=!0;var Pe=Id,gf=new Pe,Op=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hp=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kx(){let n={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===un&&(r.r=$r(r.r),r.g=$r(r.g),r.b=$r(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===un&&(r.r=Ua(r.r),r.g=Ua(r.g),r.b=Ua(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ss?Go:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ho]:{primaries:t,whitePoint:i,transfer:Go,toXYZ:Op,fromXYZ:Hp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:i,transfer:un,toXYZ:Op,fromXYZ:Hp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),n}var $e=Kx();function $r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ya,jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ya===void 0&&(ya=Vo("canvas")),ya.width=t.width,ya.height=t.height;let r=ya.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ya}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=$r(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($r(e[i]/255)*255):e[i]=$r(e[i]);return{data:e,width:t.width,height:t.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zx=0,Ha=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(xf(r[a].image)):s.push(xf(r[a]))}else s=xf(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function xf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var qx=0,yf=new $,Si=class n extends Tr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Er,r=Er,s=Mi,a=is,o=hr,l=Di,c=n.DEFAULT_ANISOTROPY,u=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Cs(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Te(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case Er:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case Er:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=hd;Si.DEFAULT_ANISOTROPY=1;var Pd=class Pd{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],y=l[2],x=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+x)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(h+1)/2,P=(m+1)/2,w=(u+f)/4,g=(d+y)/4,b=(p+x)/4;return A>S&&A>P?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=w/i,s=g/i):S>P?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=b/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=g/s,r=b/s),this.set(i,r,s,e),this}let _=Math.sqrt((x-p)*(x-p)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(d-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this.z=Ke(this.z,t.z,e.z),this.w=Ke(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this.z=Ke(this.z,t,e),this.w=Ke(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pd.prototype.isVector4=!0;var Rn=Pd,Qc=class extends Tr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Rn(0,0,t,e),this.scissorTest=!1,this.viewport=new Rn(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Si({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ha(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Qc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xo=class extends Si{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tu=class extends Si{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Su=class Su{constructor(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,x)}set(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=p,m[11]=y,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Su().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/va.setFromMatrixColumn(t,0).length(),s=1/va.setFromMatrixColumn(t,1).length(),a=1/va.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*u,h=a*d,p=o*u,y=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+h*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,p=c*u,y=c*d;e[0]=f+y*o,e[4]=p*o-h,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,p=c*u,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=p+h*o,e[1]=h+p*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,h=a*d,p=o*u,y=o*d;e[0]=l*u,e[4]=p*c-h,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=h*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,h=a*c,p=o*l,y=o*c;e[0]=l*u,e[4]=y-f*d,e[8]=p*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,h=a*c,p=o*l,y=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+y,e[5]=a*u,e[9]=h*d-p,e[2]=p*d-h,e[6]=o*u,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jx,t,$x)}lookAt(t,e,i){let r=this.elements;return Bi.subVectors(t,e),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),ds.crossVectors(i,Bi),ds.lengthSq()===0&&(Math.abs(i.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),ds.crossVectors(i,Bi)),ds.normalize(),fc.crossVectors(Bi,ds),r[0]=ds.x,r[4]=fc.x,r[8]=Bi.x,r[1]=ds.y,r[5]=fc.y,r[9]=Bi.y,r[2]=ds.z,r[6]=fc.z,r[10]=Bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],y=i[6],x=i[10],m=i[14],_=i[3],A=i[7],S=i[11],P=i[15],w=r[0],g=r[4],b=r[8],B=r[12],L=r[1],V=r[5],C=r[9],F=r[13],D=r[2],K=r[6],Z=r[10],N=r[14],O=r[3],Y=r[7],nt=r[11],ut=r[15];return s[0]=a*w+o*L+l*D+c*O,s[4]=a*g+o*V+l*K+c*Y,s[8]=a*b+o*C+l*Z+c*nt,s[12]=a*B+o*F+l*N+c*ut,s[1]=u*w+d*L+f*D+h*O,s[5]=u*g+d*V+f*K+h*Y,s[9]=u*b+d*C+f*Z+h*nt,s[13]=u*B+d*F+f*N+h*ut,s[2]=p*w+y*L+x*D+m*O,s[6]=p*g+y*V+x*K+m*Y,s[10]=p*b+y*C+x*Z+m*nt,s[14]=p*B+y*F+x*N+m*ut,s[3]=_*w+A*L+S*D+P*O,s[7]=_*g+A*V+S*K+P*Y,s[11]=_*b+A*C+S*Z+P*nt,s[15]=_*B+A*F+S*N+P*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],p=t[3],y=t[7],x=t[11],m=t[15],_=l*h-c*f,A=o*h-c*d,S=o*f-l*d,P=a*h-c*u,w=a*f-l*u,g=a*d-o*u;return e*(y*_-x*A+m*S)-i*(p*_-x*P+m*w)+r*(p*A-y*P+m*g)-s*(p*S-y*w+x*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],p=t[12],y=t[13],x=t[14],m=t[15],_=e*o-i*a,A=e*l-r*a,S=e*c-s*a,P=i*l-r*o,w=i*c-s*o,g=r*c-s*l,b=u*y-d*p,B=u*x-f*p,L=u*m-h*p,V=d*x-f*y,C=d*m-h*y,F=f*m-h*x,D=_*F-A*C+S*V+P*L-w*B+g*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/D;return t[0]=(o*F-l*C+c*V)*K,t[1]=(r*C-i*F-s*V)*K,t[2]=(y*g-x*w+m*P)*K,t[3]=(f*w-d*g-h*P)*K,t[4]=(l*L-a*F-c*B)*K,t[5]=(e*F-r*L+s*B)*K,t[6]=(x*S-p*g-m*A)*K,t[7]=(u*g-f*S+h*A)*K,t[8]=(a*C-o*L+c*b)*K,t[9]=(i*L-e*C-s*b)*K,t[10]=(p*w-y*S+m*_)*K,t[11]=(d*S-u*w-h*_)*K,t[12]=(o*B-a*V-l*b)*K,t[13]=(e*V-i*B+r*b)*K,t[14]=(y*A-p*P-x*_)*K,t[15]=(u*P-d*A+f*_)*K,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,d=o+o,f=s*c,h=s*u,p=s*d,y=a*u,x=a*d,m=o*d,_=l*c,A=l*u,S=l*d,P=i.x,w=i.y,g=i.z;return r[0]=(1-(y+m))*P,r[1]=(h+S)*P,r[2]=(p-A)*P,r[3]=0,r[4]=(h-S)*w,r[5]=(1-(f+m))*w,r[6]=(x+_)*w,r[7]=0,r[8]=(p+A)*g,r[9]=(x-_)*g,r[10]=(1-(f+y))*g,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=va.set(r[0],r[1],r[2]).length(),o=va.set(r[4],r[5],r[6]).length(),l=va.set(r[8],r[9],r[10]).length();s<0&&(a=-a),rr.copy(this);let c=1/a,u=1/o,d=1/l;return rr.elements[0]*=c,rr.elements[1]*=c,rr.elements[2]*=c,rr.elements[4]*=u,rr.elements[5]*=u,rr.elements[6]*=u,rr.elements[8]*=d,rr.elements[9]*=d,rr.elements[10]*=d,e.setFromRotationMatrix(rr),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=$i,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),h=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===$i)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Ba)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=$i,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),h=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===$i)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===Ba)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Su.prototype.isMatrix4=!0;var en=Su,va=new $,rr=new en,Jx=new $(0,0,0),$x=new $(1,1,1),ds=new $,fc=new $,Bi=new $,Gp=new en,Vp=new Pi,Ar=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ar.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jx=0,Wp=new $,_a=new Pi,Wr=new en,dc=new $,wo=new $,Qx=new $,ty=new Pi,Xp=new $(1,0,0),Yp=new $(0,1,0),Kp=new $(0,0,1),Zp={type:"added"},ey={type:"removed"},Ma={type:"childadded",child:null},vf={type:"childremoved",child:null},An=class n extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Ar,i=new Pi,r=new $(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new en},normalMatrix:{value:new Pe}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _a.setFromAxisAngle(t,e),this.quaternion.multiply(_a),this}rotateOnWorldAxis(t,e){return _a.setFromAxisAngle(t,e),this.quaternion.premultiply(_a),this}rotateX(t){return this.rotateOnAxis(Xp,t)}rotateY(t){return this.rotateOnAxis(Yp,t)}rotateZ(t){return this.rotateOnAxis(Kp,t)}translateOnAxis(t,e){return Wp.copy(t).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xp,t)}translateY(t){return this.translateOnAxis(Yp,t)}translateZ(t){return this.translateOnAxis(Kp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dc.copy(t):dc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wr.lookAt(wo,dc,this.up):Wr.lookAt(dc,wo,this.up),this.quaternion.setFromRotationMatrix(Wr),r&&(Wr.extractRotation(r.matrixWorld),_a.setFromRotationMatrix(Wr),this.quaternion.premultiply(_a.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zp),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null):Ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ey),vf.child=t,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zp),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,Qx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,ty,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new $(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var At=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,i),m=this._getHandJoint(c,y);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},pc={h:0,s:0,l:0};function _f(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=$e.workingColorSpace){return this.r=t,this.g=e,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=$e.workingColorSpace){if(t=Yx(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=_f(a,s,t+1/3),this.g=_f(a,s,t),this.b=_f(a,s,t-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(t,e=ui){function i(s){s!==void 0&&parseFloat(s)<1&&Te("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Te("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ui){let i=om[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}copyLinearToSRGB(t){return this.r=Ua(t.r),this.g=Ua(t.g),this.b=Ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ui){return $e.workingToColorSpace(xi.copy(this),t),Math.round(Ke(xi.r*255,0,255))*65536+Math.round(Ke(xi.g*255,0,255))*256+Math.round(Ke(xi.b*255,0,255))}getHexString(t=ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(xi.copy(this),e);let i=xi.r,r=xi.g,s=xi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(xi.copy(this),e),t.r=xi.r,t.g=xi.g,t.b=xi.b,t}getStyle(t=ui){$e.workingToColorSpace(xi.copy(this),t);let e=xi.r,i=xi.g,r=xi.b;return t!==ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(pc);let i=pf(ps.h,pc.h,e),r=pf(ps.s,pc.s,e),s=pf(ps.l,pc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new ee;ee.NAMES=om;var ys=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ar,this.environmentIntensity=1,this.environmentRotation=new Ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},sr=new $,Xr=new $,Mf=new $,Yr=new $,Sa=new $,ba=new $,qp=new $,Sf=new $,bf=new $,Ef=new $,Tf=new Rn,Af=new Rn,wf=new Rn,qr=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),sr.subVectors(t,e),r.cross(sr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){sr.subVectors(r,e),Xr.subVectors(i,e),Mf.subVectors(t,e);let a=sr.dot(sr),o=sr.dot(Xr),l=sr.dot(Mf),c=Xr.dot(Xr),u=Xr.dot(Mf),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,p=(a*u-o*l)*f;return s.set(1-h-p,p,h)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Yr)===null?!1:Yr.x>=0&&Yr.y>=0&&Yr.x+Yr.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,Yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yr.x),l.addScaledVector(a,Yr.y),l.addScaledVector(o,Yr.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Tf.setScalar(0),Af.setScalar(0),wf.setScalar(0),Tf.fromBufferAttribute(t,e),Af.fromBufferAttribute(t,i),wf.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Tf,s.x),a.addScaledVector(Af,s.y),a.addScaledVector(wf,s.z),a}static isFrontFacing(t,e,i,r){return sr.subVectors(i,e),Xr.subVectors(t,e),sr.cross(Xr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sr.subVectors(this.c,this.b),Xr.subVectors(this.a,this.b),sr.cross(Xr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;Sa.subVectors(r,i),ba.subVectors(s,i),Sf.subVectors(t,i);let l=Sa.dot(Sf),c=ba.dot(Sf);if(l<=0&&c<=0)return e.copy(i);bf.subVectors(t,r);let u=Sa.dot(bf),d=ba.dot(bf);if(u>=0&&d<=u)return e.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Sa,a);Ef.subVectors(t,s);let h=Sa.dot(Ef),p=ba.dot(Ef);if(p>=0&&h<=p)return e.copy(s);let y=h*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ba,o);let x=u*p-h*d;if(x<=0&&d-u>=0&&h-p>=0)return qp.subVectors(s,r),o=(d-u)/(d-u+(h-p)),e.copy(r).addScaledVector(qp,o);let m=1/(x+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(Sa,a).addScaledVector(ba,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ar.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ar.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ar.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ar):ar.fromBufferAttribute(s,a),ar.applyMatrix4(t.matrixWorld),this.expandByPoint(ar);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mc.copy(i.boundingBox)),mc.applyMatrix4(t.matrixWorld),this.union(mc)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ar),ar.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),gc.subVectors(this.max,Ro),Ea.subVectors(t.a,Ro),Ta.subVectors(t.b,Ro),Aa.subVectors(t.c,Ro),ms.subVectors(Ta,Ea),gs.subVectors(Aa,Ta),Ks.subVectors(Ea,Aa);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Ks.z,Ks.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Ks.z,0,-Ks.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Ks.y,Ks.x,0];return!Rf(e,Ea,Ta,Aa,gc)||(e=[1,0,0,0,1,0,0,0,1],!Rf(e,Ea,Ta,Aa,gc))?!1:(xc.crossVectors(ms,gs),e=[xc.x,xc.y,xc.z],Rf(e,Ea,Ta,Aa,gc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ar).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ar).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Kr=[new $,new $,new $,new $,new $,new $,new $,new $],ar=new $,mc=new ki,Ea=new $,Ta=new $,Aa=new $,ms=new $,gs=new $,Ks=new $,Ro=new $,gc=new $,xc=new $,Zs=new $;function Rf(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Zs.fromArray(n,s);let o=r.x*Math.abs(Zs.x)+r.y*Math.abs(Zs.y)+r.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),u=i.dot(Zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Yn=new $,yc=new Et,iy=0,Un=class extends Tr{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Md,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yc.fromBufferAttribute(this,e),yc.applyMatrix3(t),this.setXY(e,yc.x,yc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix3(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix4(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyNormalMatrix(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.transformDirection(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var Yo=class extends Un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ko=class extends Un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends Un{constructor(t,e,i){super(new Float32Array(t),e,i)}},ry=new ki,Co=new $,Cf=new $,Qr=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ry.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);let e=Co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Co,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(Cf)),this.expandByPoint(Co.copy(t.center).sub(Cf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sy=0,Ji=new en,If=new An,wa=new $,Oi=new ki,Io=new ki,ni=new $,Mn=class n extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wx(t)?Ko:Yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Pe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,e,i){return Ji.makeTranslation(t,e,i),this.applyMatrix4(Ji),this}scale(t,e,i){return Ji.makeScale(t,e,i),this.applyMatrix4(Ji),this}lookAt(t){return If.lookAt(t),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Oi.setFromBufferAttribute(s),this.morphTargetsRelative?(ni.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(ni),ni.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(ni)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Io.setFromBufferAttribute(o),this.morphTargetsRelative?(ni.addVectors(Oi.min,Io.min),Oi.expandByPoint(ni),ni.addVectors(Oi.max,Io.max),Oi.expandByPoint(ni)):(Oi.expandByPoint(Io.min),Oi.expandByPoint(Io.max))}Oi.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)ni.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ni));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ni.fromBufferAttribute(o,c),l&&(wa.fromBufferAttribute(t,c),ni.add(wa)),r=Math.max(r,i.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new $,l[B]=new $;let u=new $,d=new $,f=new $,h=new Et,p=new Et,y=new Et,x=new $,m=new $;function _(B,L,V){c[B]=c[L]=c[V]=1,u.fromBufferAttribute(i,B),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,V),h.fromBufferAttribute(s,B),p.fromBufferAttribute(s,L),y.fromBufferAttribute(s,V),d.sub(u),f.sub(u),p.sub(h),y.sub(h);let C=1/(p.x*y.y-y.x*p.y);isFinite(C)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(C),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(C),o[B].add(x),o[L].add(x),o[V].add(x),l[B].add(m),l[L].add(m),l[V].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let B=0,L=A.length;B<L;++B){let V=A[B],C=V.start,F=V.count;for(let D=C,K=C+F;D<K;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new $,P=new $,w=new $,g=new $;function b(B){w.fromBufferAttribute(r,B),g.copy(w);let L=o[B];S.copy(L),S.sub(w.multiplyScalar(w.dot(L))).normalize(),P.crossVectors(g,L);let C=P.dot(l[B])<0?-1:1;a.setXYZW(B,S.x,S.y,S.z,C)}for(let B=0,L=i.count;B<L;++B)c[B]&&b(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new $,s=new $,a=new $,o=new $,l=new $,c=new $,u=new $,d=new $;if(t)for(let f=0,h=t.count;f<h;f+=3){let p=t.getX(f+0),y=t.getX(f+1),x=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,x),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*u;for(let m=0;m<u;m++)f[p++]=c[h++]}return new Un(f,u,d)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Md,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Jp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _i=new $,Wa=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?uh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyMatrix4(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyNormalMatrix(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.transformDirection(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.data.array)}},Pf=new $,ay=new $,oy=new Pe,or=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Pf.subVectors(i,e).cross(ay.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Pf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||oy.getNormalMatrix(t),r=this.coplanarPoint(Pf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ly=0,lr=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Qa,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=id,this.blendDst=rd,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hc,this.stencilZFail=Hc,this.stencilZPass=Hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Te(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new or().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vs=class extends lr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ra,Po=new $,Ca=new $,Ia=new $,Pa=new Et,ko=new Et,lm=new en,vc=new $,Do=new $,_c=new $,$p=new Et,kf=new Et,jp=new Et,$s=class extends An{constructor(t=new vs){if(super(),this.isSprite=!0,this.type="Sprite",Ra===void 0){Ra=new Mn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zo(e,5);Ra.setIndex([0,1,2,0,2,3]),Ra.setAttribute("position",new Wa(i,3,0,!1)),Ra.setAttribute("uv",new Wa(i,2,3,!1))}this.geometry=Ra,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ca.setFromMatrixScale(this.matrixWorld),lm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ia.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ca.multiplyScalar(-Ia.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Mc(vc.set(-.5,-.5,0),Ia,a,Ca,r,s),Mc(Do.set(.5,-.5,0),Ia,a,Ca,r,s),Mc(_c.set(.5,.5,0),Ia,a,Ca,r,s),$p.set(0,0),kf.set(1,0),jp.set(1,1);let o=t.ray.intersectTriangle(vc,Do,_c,!1,Po);if(o===null&&(Mc(Do.set(-.5,.5,0),Ia,a,Ca,r,s),kf.set(0,1),o=t.ray.intersectTriangle(vc,_c,Do,!1,Po),o===null))return;let l=t.ray.origin.distanceTo(Po);l<t.near||l>t.far||e.push({distance:l,point:Po.clone(),uv:qr.getInterpolation(Po,vc,Do,_c,$p,kf,jp,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Mc(n,t,e,i,r,s){Pa.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(ko.x=s*Pa.x-r*Pa.y,ko.y=r*Pa.x+s*Pa.y):ko.copy(Pa),n.copy(t),n.x+=ko.x,n.y+=ko.y,n.applyMatrix4(lm)}var Zr=new $,Df=new $,Sc=new $,bc=new $,Xa=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zr.copy(this.origin).addScaledVector(this.direction,e),Zr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Df.copy(t).add(e).multiplyScalar(.5),Sc.copy(e).sub(t).normalize(),bc.copy(this.origin).sub(Df);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Sc),o=bc.dot(this.direction),l=-bc.dot(Sc),c=bc.lengthSq(),u=Math.abs(1-a*a),d,f,h,p;if(u>0)if(d=a*l-o,f=a*o-l,p=s*u,d>=0)if(f>=-p)if(f<=p){let y=1/u;d*=y,f*=y,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Df).addScaledVector(Sc,f),h}intersectSphere(t,e){if(t.radius<0)return null;Zr.subVectors(t.center,this.origin);let i=Zr.dot(this.direction),r=Zr.dot(Zr)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Zr)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,p=e.x-a.x,y=e.y-a.y,x=e.z-a.z,m=i.x-a.x,_=i.y-a.y,A=i.z-a.z,S=Math.abs(l),P=Math.abs(c),w=Math.abs(u),g,b,B,L,V,C,F,D,K,Z,N,O;if(S>=P&&S>=w?(B=l,C=d,K=p,O=m,l>=0?(g=c,b=u,L=f,V=h,F=y,D=x,Z=_,N=A):(g=u,b=c,L=h,V=f,F=x,D=y,Z=A,N=_)):P>=w?(B=c,C=f,K=y,O=_,c>=0?(g=u,b=l,L=h,V=d,F=x,D=p,Z=A,N=m):(g=l,b=u,L=d,V=h,F=p,D=x,Z=m,N=A)):(B=u,C=h,K=x,O=A,u>=0?(g=l,b=c,L=d,V=f,F=p,D=y,Z=m,N=_):(g=c,b=l,L=f,V=d,F=y,D=p,Z=_,N=m)),B===0)return null;let Y=g/B,nt=b/B,ut=1/B,Rt=L-Y*C,te=V-nt*C,lt=F-Y*K,yt=D-nt*K,St=Z-Y*O,wt=N-nt*O,vt=St*yt-wt*lt,_t=Rt*wt-te*St,Bt=lt*te-yt*Rt;if(r){if(vt<0||_t<0||Bt<0)return null}else if((vt<0||_t<0||Bt<0)&&(vt>0||_t>0||Bt>0))return null;let ue=vt+_t+Bt;if(ue===0)return null;let be=ut*(vt*C+_t*K+Bt*O);return(ue>0?be<0:be>0)?null:this.at(be/ue,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qp=new en,qs=new Xa,Ec=new Qr,t0=new $,Tc=new $,Ac=new $,wc=new $,Lf=new $,Rc=new $,e0=new $,Cc=new $,le=class extends An{constructor(t=new Mn,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Rc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Lf.fromBufferAttribute(d,t),a?Rc.addScaledVector(Lf,u):Rc.addScaledVector(Lf.sub(e),u))}e.add(Rc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(s),qs.copy(t.ray).recast(t.near),!(Ec.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Ec,t0)===null||qs.origin.distanceToSquared(t0)>(t.far-t.near)**2))&&(Qp.copy(s).invert(),qs.copy(t.ray).applyMatrix4(Qp),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let x=f[p],m=a[x.materialIndex],_=Math.max(x.start,h.start),A=Math.min(o.count,Math.min(x.start+x.count,h.start+h.count));for(let S=_,P=A;S<P;S+=3){let w=o.getX(S),g=o.getX(S+1),b=o.getX(S+2);r=Ic(this,m,t,i,c,u,d,w,g,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let x=p,m=y;x<m;x+=3){let _=o.getX(x),A=o.getX(x+1),S=o.getX(x+2);r=Ic(this,a,t,i,c,u,d,_,A,S),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let x=f[p],m=a[x.materialIndex],_=Math.max(x.start,h.start),A=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let S=_,P=A;S<P;S+=3){let w=S,g=S+1,b=S+2;r=Ic(this,m,t,i,c,u,d,w,g,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let x=p,m=y;x<m;x+=3){let _=x,A=x+1,S=x+2;r=Ic(this,a,t,i,c,u,d,_,A,S),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function cy(n,t,e,i,r,s,a,o){let l;if(t.side===jn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===ws,o),l===null)return null;Cc.copy(o),Cc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cc);return c<e.near||c>e.far?null:{distance:c,point:Cc.clone(),object:n}}function Ic(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,Tc),n.getVertexPosition(l,Ac),n.getVertexPosition(c,wc);let u=cy(n,t,e,i,Tc,Ac,wc,e0);if(u){let d=new $;qr.getBarycoord(e0,Tc,Ac,wc,d),r&&(u.uv=qr.getInterpolatedAttribute(r,o,l,c,d,new Et)),s&&(u.uv1=qr.getInterpolatedAttribute(s,o,l,c,d,new Et)),a&&(u.normal=qr.getInterpolatedAttribute(a,o,l,c,d,new $),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new $,materialIndex:0};qr.getNormal(Tc,Ac,wc,f.normal),u.face=f,u.barycoord=d}return u}var qo=class extends Si{constructor(t=null,e=1,i=1,r,s,a,o,l,c=ii,u=ii,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ya=class extends Un{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ka=new en,n0=new en,Pc=[],i0=new ki,uy=new en,Lo=new le,No=new Qr,Ei=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,uy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ka),i0.copy(t.boundingBox).applyMatrix4(ka),this.boundingBox.union(i0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ka),No.copy(t.boundingSphere).applyMatrix4(ka),this.boundingSphere.union(No)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),t.ray.intersectsSphere(No)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ka),n0.multiplyMatrices(i,ka),Lo.matrixWorld=n0,Lo.raycast(t,Pc);for(let a=0,o=Pc.length;a<o;a++){let l=Pc[a];l.instanceId=s,l.object=this,e.push(l)}Pc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(r*this.count),r,this.count,Iu,Qi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new Qr,hy=new Et(.5,.5),kc=new $,_s=class{constructor(t=new or,e=new or,i=new or,r=new or,s=new or,a=new or){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],y=s[9],x=s[10],m=s[11],_=s[12],A=s[13],S=s[14],P=s[15];if(r[0].setComponents(c-a,h-u,m-p,P-_).normalize(),r[1].setComponents(c+a,h+u,m+p,P+_).normalize(),r[2].setComponents(c+o,h+d,m+y,P+A).normalize(),r[3].setComponents(c-o,h-d,m-y,P-A).normalize(),i)r[4].setComponents(l,f,x,S).normalize(),r[5].setComponents(c-l,h-f,m-x,P-S).normalize();else if(r[4].setComponents(c-l,h-f,m-x,P-S).normalize(),e===$i)r[5].setComponents(c+l,h+f,m+x,P+S).normalize();else if(e===Ba)r[5].setComponents(l,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=hy.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(kc.x=r.normal.x>0?t.max.x:t.min.x,kc.y=r.normal.y>0?t.max.y:t.min.y,kc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},r0=new en,eu=class n{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];r0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new _s),i[r].setFromProjectionMatrix(r0,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new _s),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ka=class extends lr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},s0=new en,Vf=new Xa,Dc=new Qr,Lc=new $,Jo=class extends An{constructor(t=new Mn,e=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),Dc.radius+=s,t.ray.intersectsSphere(Dc)===!1)return;s0.copy(r).invert(),Vf.copy(t.ray).applyMatrix4(s0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=f,y=h;p<y;p++){let x=c.getX(p);Lc.fromBufferAttribute(d,x),a0(Lc,x,l,r,t,e,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let p=f,y=h;p<y;p++)Lc.fromBufferAttribute(d,p),a0(Lc,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function a0(n,t,e,i,r,s,a){let o=Vf.distanceSqToPoint(n);if(o<e){let l=new $;Vf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var $o=class extends Si{constructor(t=[],e=ra,i,r,s,a,o,l,c,u){super(t,e,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},js=class extends Si{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends Si{constructor(t,e,i=cr,r,s,a,o=ii,l=ii,c,u=jr,d=1){if(u!==jr&&u!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ha(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jo=class extends ts{constructor(t,e=cr,i=ra,r,s,a=ii,o=ii,l,c=jr){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qo=class extends Si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jn=class n extends Mn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(d,2));function p(y,x,m,_,A,S,P,w,g,b,B){let L=S/g,V=P/b,C=S/2,F=P/2,D=w/2,K=g+1,Z=b+1,N=0,O=0,Y=new $;for(let nt=0;nt<Z;nt++){let ut=nt*V-F;for(let Rt=0;Rt<K;Rt++){let te=Rt*L-C;Y[y]=te*_,Y[x]=ut*A,Y[m]=D,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[x]=0,Y[m]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Rt/g),d.push(1-nt/b),N+=1}}for(let nt=0;nt<b;nt++)for(let ut=0;ut<g;ut++){let Rt=f+ut+K*nt,te=f+ut+K*(nt+1),lt=f+(ut+1)+K*(nt+1),yt=f+(ut+1)+K*nt;l.push(Rt,te,yt),l.push(te,lt,yt),O+=6}o.addGroup(h,O,B),h+=O,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Rr=class n extends Mn{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,f=e,h=2*d+f,p=i*2+s,y=r+1,x=new $,m=new $;for(let _=0;_<=p;_++){let A=0,S=0,P=0,w=0;if(_<=i){let B=_/i,L=B*Math.PI/2;S=-u-t*Math.cos(L),P=t*Math.sin(L),w=-t*Math.cos(L),A=B*d}else if(_<=i+s){let B=(_-i)/s;S=-u+B*e,P=t,w=0,A=d+B*f}else{let B=(_-i-s)/i,L=B*Math.PI/2;S=u+t*Math.sin(L),P=t*Math.cos(L),w=t*Math.sin(L),A=d+f+B*d}let g=Math.max(0,Math.min(1,A/h)),b=0;_===0?b=.5/r:_===p&&(b=-.5/r);for(let B=0;B<=r;B++){let L=B/r,V=L*Math.PI*2,C=Math.sin(V),F=Math.cos(V);m.x=-P*F,m.y=S,m.z=P*C,o.push(m.x,m.y,m.z),x.set(-P*F,w,P*C),x.normalize(),l.push(x.x,x.y,x.z),c.push(L+b,g)}if(_>0){let B=(_-1)*y;for(let L=0;L<r;L++){let V=B+L,C=B+L+1,F=_*y+L,D=_*y+L+1;a.push(V,C,F),a.push(C,D,F)}}}this.setIndex(a),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ms=class n extends Mn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new $,u=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let h=i+d/e*r;c.x=t*Math.cos(h),c.y=t*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xn=class n extends Mn{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],p=0,y=[],x=i/2,m=0;_(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(h,2));function _(){let S=new $,P=new $,w=0,g=(e-t)/i;for(let b=0;b<=s;b++){let B=[],L=b/s,V=L*(e-t)+t;for(let C=0;C<=r;C++){let F=C/r,D=F*l+o,K=Math.sin(D),Z=Math.cos(D);P.x=V*K,P.y=-L*i+x,P.z=V*Z,d.push(P.x,P.y,P.z),S.set(K,g,Z).normalize(),f.push(S.x,S.y,S.z),h.push(F,1-L),B.push(p++)}y.push(B)}for(let b=0;b<r;b++)for(let B=0;B<s;B++){let L=y[B][b],V=y[B+1][b],C=y[B+1][b+1],F=y[B][b+1];(t>0||B!==0)&&(u.push(L,V,F),w+=3),(e>0||B!==s-1)&&(u.push(V,C,F),w+=3)}c.addGroup(m,w,0),m+=w}function A(S){let P=p,w=new Et,g=new $,b=0,B=S===!0?t:e,L=S===!0?1:-1;for(let C=1;C<=r;C++)d.push(0,x*L,0),f.push(0,L,0),h.push(.5,.5),p++;let V=p;for(let C=0;C<=r;C++){let D=C/r*l+o,K=Math.cos(D),Z=Math.sin(D);g.x=B*Z,g.y=x*L,g.z=B*K,d.push(g.x,g.y,g.z),f.push(0,L,0),w.x=K*.5+.5,w.y=Z*.5*L+.5,h.push(w.x,w.y),p++}for(let C=0;C<r;C++){let F=P+C,D=V+C;S===!0?u.push(D,D+1,F):u.push(D+1,D,F),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yn=class n extends xn{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class n extends Mn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(s.slice(),3)),this.setAttribute("uv",new Le(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new $,S=new $,P=new $;for(let w=0;w<e.length;w+=3)h(e[w+0],A),h(e[w+1],S),h(e[w+2],P),l(A,S,P,_)}function l(_,A,S,P){let w=P+1,g=[];for(let b=0;b<=w;b++){g[b]=[];let B=_.clone().lerp(S,b/w),L=A.clone().lerp(S,b/w),V=w-b;for(let C=0;C<=V;C++)C===0&&b===w?g[b][C]=B:g[b][C]=B.clone().lerp(L,C/V)}for(let b=0;b<w;b++)for(let B=0;B<2*(w-b)-1;B++){let L=Math.floor(B/2);B%2===0?(f(g[b][L+1]),f(g[b+1][L]),f(g[b][L])):(f(g[b][L+1]),f(g[b+1][L+1]),f(g[b+1][L]))}}function c(_){let A=new $;for(let S=0;S<s.length;S+=3)A.x=s[S+0],A.y=s[S+1],A.z=s[S+2],A.normalize().multiplyScalar(_),s[S+0]=A.x,s[S+1]=A.y,s[S+2]=A.z}function u(){let _=new $;for(let A=0;A<s.length;A+=3){_.x=s[A+0],_.y=s[A+1],_.z=s[A+2];let S=x(_)/2/Math.PI+.5,P=m(_)/Math.PI+.5;a.push(S,1-P)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let A=a[_+0],S=a[_+2],P=a[_+4],w=Math.max(A,S,P),g=Math.min(A,S,P);w>.9&&g<.1&&(A<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function h(_,A){let S=_*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function p(){let _=new $,A=new $,S=new $,P=new $,w=new Et,g=new Et,b=new Et;for(let B=0,L=0;B<s.length;B+=9,L+=6){_.set(s[B+0],s[B+1],s[B+2]),A.set(s[B+3],s[B+4],s[B+5]),S.set(s[B+6],s[B+7],s[B+8]),w.set(a[L+0],a[L+1]),g.set(a[L+2],a[L+3]),b.set(a[L+4],a[L+5]),P.copy(_).add(A).add(S).divideScalar(3);let V=x(P);y(w,L+0,_,V),y(g,L+2,A,V),y(b,L+4,S,V)}}function y(_,A,S,P){P<0&&_.x===1&&(a[A]=_.x-1),S.x===0&&S.z===0&&(a[A]=P/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ji=class n extends tl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],f=i[r+1]-u,h=(a-u)/f;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Et:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,r=[],s=[],a=[],o=new $,l=new en;for(let h=0;h<=t;h++){let p=h/t;r[h]=this.getTangentAt(p,new $)}s[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ke(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(Ke(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Za=class extends Hi{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nu=class extends Za{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,r(a,o,f,h)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var o0=new $,l0=new $,Nf=new bd,Uf=new bd,zf=new bd,iu=class extends Hi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new $){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(l0.subVectors(r[0],r[1]).add(r[0]),c=l0);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(o0.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=o0),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),p<1e-4&&(p=y),x<1e-4&&(x=y),Nf.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,y,x),Uf.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,y,x),zf.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,y,x)}else this.curveType==="catmullrom"&&(Nf.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Uf.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),zf.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Nf.calc(l),Uf.calc(l),zf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new $().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function c0(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function fy(n,t){let e=1-n;return e*e*t}function dy(n,t){return 2*(1-n)*n*t}function py(n,t){return n*n*t}function Fo(n,t,e,i){return fy(n,t)+dy(n,e)+py(n,i)}function my(n,t){let e=1-n;return e*e*e*t}function gy(n,t){let e=1-n;return 3*e*e*n*t}function xy(n,t){return 3*(1-n)*n*n*t}function yy(n,t){return n*n*n*t}function Bo(n,t,e,i,r){return my(n,t)+gy(n,e)+xy(n,i)+yy(n,r)}var el=class extends Hi{constructor(t=new Et,e=new Et,i=new Et,r=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Et){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Bo(t,r.x,s.x,a.x,o.x),Bo(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ru=class extends Hi{constructor(t=new $,e=new $,i=new $,r=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new $){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Bo(t,r.x,s.x,a.x,o.x),Bo(t,r.y,s.y,a.y,o.y),Bo(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends Hi{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},su=class extends Hi{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends Hi{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Fo(t,r.x,s.x,a.x),Fo(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},au=class extends Hi{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Fo(t,r.x,s.x,a.x),Fo(t,r.y,s.y,a.y),Fo(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(c0(o,l.x,c.x,u.x,d.x),c0(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Et().fromArray(r))}return this}},Wf=Object.freeze({__proto__:null,ArcCurve:nu,CatmullRomCurve3:iu,CubicBezierCurve:el,CubicBezierCurve3:ru,EllipseCurve:Za,LineCurve:nl,LineCurve3:su,QuadraticBezierCurve:il,QuadraticBezierCurve3:au,SplineCurve:rl}),ou=class extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Wf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},sl=class extends ou{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new nl(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new il(this.currentPoint.clone(),new Et(t,e),new Et(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){let o=new el(this.currentPoint.clone(),new Et(t,e),new Et(i,r),new Et(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new rl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){let c=new Za(t,e,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},es=class extends sl{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new sl().fromJSON(r))}return this}};function vy(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=cm(n,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Ey(n,t,s,e)),n.length>80*e){o=n[0],l=n[1];let u=o,d=l;for(let f=e;f<r;f+=e){let h=n[f],p=n[f+1];h<o&&(o=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return al(s,a,e,o,l,c,0),a}function cm(n,t,e,i,r){let s;if(r===Ny(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=u0(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=u0(a/i|0,n[a],n[a+1],s);return s&&qa(s,s.next)&&(ll(s),s=s.next),s}function Qs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qa(e,e.next)||Nn(e.prev,e,e.next)===0)){if(ll(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function al(n,t,e,i,r,s,a){if(!n)return;!a&&s&&Cy(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?My(n,i,r,s):_y(n)){t.push(l.i,n.i,c.i),ll(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Sy(Qs(n),t),al(n,t,e,i,r,s,2)):a===2&&by(n,t,e,i,r,s):al(Qs(n),t,e,i,r,s,1);break}}}function _y(n){let t=n.prev,e=n,i=n.next;if(Nn(t,e,i)>=0)return!1;let r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),h=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&Uo(r,o,s,l,a,c,p.x,p.y)&&Nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function My(n,t,e,i){let r=n.prev,s=n,a=n.next;if(Nn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,f=a.y,h=Math.min(o,l,c),p=Math.min(u,d,f),y=Math.max(o,l,c),x=Math.max(u,d,f),m=Xf(h,p,t,e,i),_=Xf(y,x,t,e,i),A=n.prevZ,S=n.nextZ;for(;A&&A.z>=m&&S&&S.z<=_;){if(A.x>=h&&A.x<=y&&A.y>=p&&A.y<=x&&A!==r&&A!==a&&Uo(o,u,l,d,c,f,A.x,A.y)&&Nn(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=h&&S.x<=y&&S.y>=p&&S.y<=x&&S!==r&&S!==a&&Uo(o,u,l,d,c,f,S.x,S.y)&&Nn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=m;){if(A.x>=h&&A.x<=y&&A.y>=p&&A.y<=x&&A!==r&&A!==a&&Uo(o,u,l,d,c,f,A.x,A.y)&&Nn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=_;){if(S.x>=h&&S.x<=y&&S.y>=p&&S.y<=x&&S!==r&&S!==a&&Uo(o,u,l,d,c,f,S.x,S.y)&&Nn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Sy(n,t){let e=n;do{let i=e.prev,r=e.next.next;!qa(i,r)&&hm(i,e,e.next,r)&&ol(i,r)&&ol(r,i)&&(t.push(i.i,e.i,r.i),ll(e),ll(e.next),e=n=r),e=e.next}while(e!==n);return Qs(e)}function by(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ky(a,o)){let l=fm(a,o);a=Qs(a,a.next),l=Qs(l,l.next),al(a,t,e,i,r,s,0),al(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Ey(n,t,e,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=cm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Py(c))}r.sort(Ty);for(let s=0;s<r.length;s++)e=Ay(r[s],e);return e}function Ty(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Ay(n,t){let e=wy(n,t);if(!e)return t;let i=fm(e,n);return Qs(i,i.next),Qs(e,e.next)}function wy(n,t){let e=t,i=n.x,r=n.y,s=-1/0,a;if(qa(n,e))return e;do{if(qa(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&um(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let d=Math.abs(r-e.y)/(i-e.x);ol(e,n)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Ry(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Ry(n,t){return Nn(n.prev,n,t.prev)<0&&Nn(t.next,n,n.next)<0}function Cy(n,t,e,i){let r=n;do r.z===0&&(r.z=Xf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Iy(r)}function Iy(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,e*=2}while(t>1);return n}function Xf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Py(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function um(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function Uo(n,t,e,i,r,s,a,o){return!(n===a&&t===o)&&um(n,t,e,i,r,s,a,o)}function ky(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Dy(n,t)&&(ol(n,t)&&ol(t,n)&&Ly(n,t)&&(Nn(n.prev,n,t.prev)||Nn(n,t.prev,t))||qa(n,t)&&Nn(n.prev,n,n.next)>0&&Nn(t.prev,t,t.next)>0)}function Nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qa(n,t){return n.x===t.x&&n.y===t.y}function hm(n,t,e,i){let r=Uc(Nn(n,t,e)),s=Uc(Nn(n,t,i)),a=Uc(Nn(e,i,n)),o=Uc(Nn(e,i,t));return!!(r!==s&&a!==o||r===0&&Nc(n,e,t)||s===0&&Nc(n,i,t)||a===0&&Nc(e,n,i)||o===0&&Nc(e,t,i))}function Nc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Uc(n){return n>0?1:n<0?-1:0}function Dy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ol(n,t){return Nn(n.prev,n,n.next)<0?Nn(n,t,n.next)>=0&&Nn(n,n.prev,t)>=0:Nn(n,t,n.prev)<0||Nn(n,n.next,t)<0}function Ly(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fm(n,t){let e=Yf(n.i,n.x,n.y),i=Yf(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function u0(n,t,e,i){let r=Yf(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ny(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Kf=class{static triangulate(t,e,i=2){return vy(t,e,i)}},Jr=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];h0(t),f0(i,t);let a=t.length;e.forEach(h0);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,f0(i,e[l]);let o=Kf.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function h0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function f0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ta=class n extends Mn{constructor(t=new es([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Uy,A,S=!1,P,w,g,b;if(m){A=m.getSpacedPoints(u),S=!0,f=!1;let xt=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(u,xt),w=new $,g=new $,b=new $}f||(x=0,h=0,p=0,y=0);let B=o.extractPoints(c),L=B.shape,V=B.holes;if(!Jr.isClockWise(L)){L=L.reverse();for(let xt=0,It=V.length;xt<It;xt++){let Pt=V[xt];Jr.isClockWise(Pt)&&(V[xt]=Pt.reverse())}}function F(xt){let Pt=10000000000000001e-36,Zt=xt[0];for(let Ut=1;Ut<=xt.length;Ut++){let me=Ut%xt.length,jt=xt[me],ge=jt.x-Zt.x,xe=jt.y-Zt.y,Qt=ge*ge+xe*xe,J=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(Zt.x),Math.abs(Zt.y)),Ot=Pt*J*J;if(Qt<=Ot){xt.splice(me,1),Ut--;continue}Zt=jt}}F(L),V.forEach(F);let D=V.length,K=L;for(let xt=0;xt<D;xt++){let It=V[xt];L=L.concat(It)}function Z(xt,It,Pt){return It||Ee("ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(It,Pt)}let N=L.length;function O(xt,It,Pt){let Zt,Ut,me,jt=xt.x-It.x,ge=xt.y-It.y,xe=Pt.x-xt.x,Qt=Pt.y-xt.y,J=jt*jt+ge*ge,Ot=jt*Qt-ge*xe;if(Math.abs(Ot)>Number.EPSILON){let $t=Math.sqrt(J),we=Math.sqrt(xe*xe+Qt*Qt),kt=It.x-ge/$t,sn=It.y+jt/$t,re=Pt.x-Qt/we,_e=Pt.y+xe/we,z=((re-kt)*Qt-(_e-sn)*xe)/(jt*Qt-ge*xe);Zt=kt+jt*z-xt.x,Ut=sn+ge*z-xt.y;let R=Zt*Zt+Ut*Ut;if(R<=2)return new Et(Zt,Ut);me=Math.sqrt(R/2)}else{let $t=!1;jt>Number.EPSILON?xe>Number.EPSILON&&($t=!0):jt<-Number.EPSILON?xe<-Number.EPSILON&&($t=!0):Math.sign(ge)===Math.sign(Qt)&&($t=!0),$t?(Zt=-ge,Ut=jt,me=Math.sqrt(J)):(Zt=jt,Ut=ge,me=Math.sqrt(J/2))}return new Et(Zt/me,Ut/me)}let Y=[];for(let xt=0,It=K.length,Pt=It-1,Zt=xt+1;xt<It;xt++,Pt++,Zt++)Pt===It&&(Pt=0),Zt===It&&(Zt=0),Y[xt]=O(K[xt],K[Pt],K[Zt]);let nt=[],ut,Rt=Y.concat();for(let xt=0,It=D;xt<It;xt++){let Pt=V[xt];ut=[];for(let Zt=0,Ut=Pt.length,me=Ut-1,jt=Zt+1;Zt<Ut;Zt++,me++,jt++)me===Ut&&(me=0),jt===Ut&&(jt=0),ut[Zt]=O(Pt[Zt],Pt[me],Pt[jt]);nt.push(ut),Rt=Rt.concat(ut)}let te;if(x===0)te=Jr.triangulateShape(K,V);else{let xt=[],It=[];for(let Pt=0;Pt<x;Pt++){let Zt=Pt/x,Ut=h*Math.cos(Zt*Math.PI/2),me=p*Math.sin(Zt*Math.PI/2)+y;for(let jt=0,ge=K.length;jt<ge;jt++){let xe=Z(K[jt],Y[jt],me);_t(xe.x,xe.y,-Ut),Zt===0&&xt.push(xe)}for(let jt=0,ge=D;jt<ge;jt++){let xe=V[jt];ut=nt[jt];let Qt=[];for(let J=0,Ot=xe.length;J<Ot;J++){let $t=Z(xe[J],ut[J],me);_t($t.x,$t.y,-Ut),Zt===0&&Qt.push($t)}Zt===0&&It.push(Qt)}}te=Jr.triangulateShape(xt,It)}let lt=te.length,yt=p+y;for(let xt=0;xt<N;xt++){let It=f?Z(L[xt],Rt[xt],yt):L[xt];S?(g.copy(P.normals[0]).multiplyScalar(It.x),w.copy(P.binormals[0]).multiplyScalar(It.y),b.copy(A[0]).add(g).add(w),_t(b.x,b.y,b.z)):_t(It.x,It.y,0)}for(let xt=1;xt<=u;xt++)for(let It=0;It<N;It++){let Pt=f?Z(L[It],Rt[It],yt):L[It];S?(g.copy(P.normals[xt]).multiplyScalar(Pt.x),w.copy(P.binormals[xt]).multiplyScalar(Pt.y),b.copy(A[xt]).add(g).add(w),_t(b.x,b.y,b.z)):_t(Pt.x,Pt.y,d/u*xt)}for(let xt=x-1;xt>=0;xt--){let It=xt/x,Pt=h*Math.cos(It*Math.PI/2),Zt=p*Math.sin(It*Math.PI/2)+y;for(let Ut=0,me=K.length;Ut<me;Ut++){let jt=Z(K[Ut],Y[Ut],Zt);_t(jt.x,jt.y,d+Pt)}for(let Ut=0,me=V.length;Ut<me;Ut++){let jt=V[Ut];ut=nt[Ut];for(let ge=0,xe=jt.length;ge<xe;ge++){let Qt=Z(jt[ge],ut[ge],Zt);S?_t(Qt.x,Qt.y+A[u-1].y,A[u-1].x+Pt):_t(Qt.x,Qt.y,d+Pt)}}}St(),wt();function St(){let xt=r.length/3;if(f){let It=0,Pt=N*It;for(let Zt=0;Zt<lt;Zt++){let Ut=te[Zt];Bt(Ut[2]+Pt,Ut[1]+Pt,Ut[0]+Pt)}It=u+x*2,Pt=N*It;for(let Zt=0;Zt<lt;Zt++){let Ut=te[Zt];Bt(Ut[0]+Pt,Ut[1]+Pt,Ut[2]+Pt)}}else{for(let It=0;It<lt;It++){let Pt=te[It];Bt(Pt[2],Pt[1],Pt[0])}for(let It=0;It<lt;It++){let Pt=te[It];Bt(Pt[0]+N*u,Pt[1]+N*u,Pt[2]+N*u)}}i.addGroup(xt,r.length/3-xt,0)}function wt(){let xt=r.length/3,It=0;vt(K,It),It+=K.length;for(let Pt=0,Zt=V.length;Pt<Zt;Pt++){let Ut=V[Pt];vt(Ut,It),It+=Ut.length}i.addGroup(xt,r.length/3-xt,1)}function vt(xt,It){let Pt=xt.length;for(;--Pt>=0;){let Zt=Pt,Ut=Pt-1;Ut<0&&(Ut=xt.length-1);for(let me=0,jt=u+x*2;me<jt;me++){let ge=N*me,xe=N*(me+1),Qt=It+Zt+ge,J=It+Ut+ge,Ot=It+Ut+xe,$t=It+Zt+xe;ue(Qt,J,Ot,$t)}}}function _t(xt,It,Pt){l.push(xt),l.push(It),l.push(Pt)}function Bt(xt,It,Pt){be(xt),be(It),be(Pt);let Zt=r.length/3,Ut=_.generateTopUV(i,r,Zt-3,Zt-2,Zt-1);Ce(Ut[0]),Ce(Ut[1]),Ce(Ut[2])}function ue(xt,It,Pt,Zt){be(xt),be(It),be(Zt),be(It),be(Pt),be(Zt);let Ut=r.length/3,me=_.generateSideWallUV(i,r,Ut-6,Ut-3,Ut-2,Ut-1);Ce(me[0]),Ce(me[1]),Ce(me[3]),Ce(me[1]),Ce(me[2]),Ce(me[3])}function be(xt){r.push(l[xt*3+0]),r.push(l[xt*3+1]),r.push(l[xt*3+2])}function Ce(xt){s.push(xt.x),s.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return zy(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Wf[r.type]().fromJSON(r)),new n(i,t.options)}},Uy={generateTopUV:function(n,t,e,i,r){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new Et(s,a),new Et(o,l),new Et(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],f=t[r*3],h=t[r*3+1],p=t[r*3+2],y=t[s*3],x=t[s*3+1],m=t[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Et(a,1-l),new Et(c,1-d),new Et(f,1-p),new Et(y,1-m)]:[new Et(o,1-l),new Et(u,1-d),new Et(h,1-p),new Et(x,1-m)]}};function zy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cl=class n extends tl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ns=class n extends Mn{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Ke(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/e,d=new $,f=new Et,h=new $,p=new $,y=new $,x=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:x=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,h.x=m*1,h.y=-x,h.z=m*0,y.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:x=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,h.x=m*1,h.y=-x,h.z=m*0,p.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),l.push(h.x,h.y,h.z),y.copy(p)}for(let _=0;_<=e;_++){let A=i+_*u*r,S=Math.sin(A),P=Math.cos(A);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*S,d.y=t[w].y,d.z=t[w].x*P,a.push(d.x,d.y,d.z),f.x=_/e,f.y=w/(t.length-1),o.push(f.x,f.y);let g=l[3*w+0]*S,b=l[3*w+1],B=l[3*w+0]*P;c.push(g,b,B)}}for(let _=0;_<e;_++)for(let A=0;A<t.length-1;A++){let S=A+_*t.length,P=S,w=S+t.length,g=S+t.length+1,b=S+1;s.push(P,w,b),s.push(g,b,w)}this.setIndex(s),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class n extends Mn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=t/o,f=e/l,h=[],p=[],y=[],x=[];for(let m=0;m<u;m++){let _=m*f-a;for(let A=0;A<c;A++){let S=A*d-s;p.push(S,-_,0),y.push(0,0,1),x.push(A/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let A=_+c*m,S=_+c*(m+1),P=_+1+c*(m+1),w=_+1+c*m;h.push(A,S,w),h.push(S,P,w)}this.setIndex(h),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Cr=class n extends Mn{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],u=[],d=t,f=(e-t)/r,h=new $,p=new Et;for(let y=0;y<=r;y++){for(let x=0;x<=i;x++){let m=s+x/i*a;h.x=d*Math.cos(m),h.y=d*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}d+=f}for(let y=0;y<r;y++){let x=y*(i+1);for(let m=0;m<i;m++){let _=m+x,A=_,S=_+i+1,P=_+i+2,w=_+1;o.push(A,S,w),o.push(S,P,w)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _n=class n extends Mn{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new $,f=new $,h=[],p=[],y=[],x=[];for(let m=0;m<=i;m++){let _=[],A=m/i,S=a+A*o,P=t*Math.cos(S),w=Math.sqrt(t*t-P*P),g=0;m===0&&a===0?g=.5/e:m===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let B=b/e,L=r+B*s;d.x=-w*Math.cos(L),d.y=P,d.z=w*Math.sin(L),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),x.push(B+g,1-A),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let A=u[m][_+1],S=u[m][_],P=u[m+1][_],w=u[m+1][_+1];(m!==0||a>0)&&h.push(A,S,w),(m!==i-1||l<Math.PI)&&h.push(S,P,w)}this.setIndex(h),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(y,3)),this.setAttribute("uv",new Le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class n extends Mn{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=new $,h=new $,p=new $;for(let y=0;y<=i;y++){let x=a+y/i*o;for(let m=0;m<=r;m++){let _=m/r*s;h.x=(t+e*Math.cos(x))*Math.cos(_),h.y=(t+e*Math.cos(x))*Math.sin(_),h.z=e*Math.sin(x),c.push(h.x,h.y,h.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(m/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let x=1;x<=r;x++){let m=(r+1)*y+x-1,_=(r+1)*(y-1)+x-1,A=(r+1)*(y-1)+x,S=(r+1)*y+x;l.push(m,_,S),l.push(_,A,S)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(u,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function aa(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(d0(r))r.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(d0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function yi(n){let t={};for(let e=0;e<n.length;e++){let i=aa(n[e]);for(let r in i)t[r]=i[r]}return t}function d0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Fy(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ed(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var dm={clone:aa,merge:yi},By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ir=class extends lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=Oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=aa(t.uniforms),this.uniformsGroups=Fy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(r.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(r.value);break;case"v3":this.uniforms[i].value=new $().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Rn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Pe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new en().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lu=class extends Ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends lr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ti=class extends lr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.combine=bu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cu=class extends lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uu=class extends lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Da(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ss=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hu=class extends Ss{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hf:s=t,o=2*e-i;break;case Gf:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hf:a=t,l=2*i-e;break;case Gf:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-e)/(r-e),y=p*p,x=y*p,m=-f*x+2*f*y-f*p,_=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*p+1,A=(-1-h)*x+(1.5+h)*y+.5*p,S=h*x-h*y;for(let P=0;P!==o;++P)s[P]=m*a[u+P]+_*a[c+P]+A*a[l+P]+S*a[d+P];return s}},fu=class extends Ss{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(r-e),d=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*u;return s}},du=class extends Ss{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},pu=class extends Ss{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-e)/(r-e),y=1-p;for(let x=0;x!==o;++x)s[x]=a[c+x]*y+a[l+x]*p;return s}let f=o*2,h=t-1;for(let p=0;p!==o;++p){let y=a[c+p],x=a[l+p],m=h*f+p*2,_=d[m],A=d[m+1],S=t*f+p*2,P=u[S],w=u[S+1],g=Gy(i,e,_,P,r);s[p]=pm(g,y,A,w,x)}return s}};function pm(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function Hy(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function Gy(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=pm(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Hy(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Gi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),zc(t.settings)&&(i.settings={inTangents:Da(t.settings.inTangents,Array),outTangents:Da(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case Jc:e=this.InterpolantFactoryMethodLinear;break;case Oc:e=this.InterpolantFactoryMethodSmooth;break;case Bf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Oc;case this.InterpolantFactoryMethodBezier:return Bf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;zc(this.settings)&&(p0(this.settings.inTangents,t),p0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;zc(this.settings)&&(m0(this.settings.inTangents,t),m0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Xx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Oc,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[h+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let h=0;h!==i;++h)e[f+h]=e[d+h]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,zc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function p0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function m0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=Jc;var bs=class extends Gi{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Oo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends Gi{constructor(t,e,i,r){super(t,e,i,r)}};mu.prototype.ValueTypeName="color";var gu=class extends Gi{constructor(t,e,i,r){super(t,e,i,r)}};gu.prototype.ValueTypeName="number";var xu=class extends Ss{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let u=c+o;c!==u;c+=4)Pi.slerpFlat(s,0,a,c-o,a,c,l);return s}},ul=class extends Gi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new xu(this.times,this.values,this.getValueSize(),t)}};ul.prototype.ValueTypeName="quaternion";ul.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Gi{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Oo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends Gi{constructor(t,e,i,r){super(t,e,i,r)}};yu.prototype.ValueTypeName="vector";var vu=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new vu,_u=class{constructor(t){this.manager=t!==void 0?t:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_u.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ts=class extends Ja{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ff=new en,g0=new $,x0=new $,hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;g0.setFromMatrixPosition(t.matrixWorld),e.position.copy(g0),x0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(x0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Ff.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ff,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Ba||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ff)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fc=new $,Bc=new Pi,br=new $,fl=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fc,Bc,br),br.x===1&&br.y===1&&br.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Bc,br.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Fc,Bc,br),br.x===1&&br.y===1&&br.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Bc,br.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new $,y0=new Et,v0=new Et,Gn=class extends fl{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(df*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $c*2*Math.atan(Math.tan(df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,y0,v0),e.subVectors(v0,y0)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(df*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zf=class extends hl{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},dl=class extends Ja{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Zf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},pl=class extends fl{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qf=class extends hl{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends Ja{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new qf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var La=-90,Na=1,$a=class extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(La,Na,t,e);r.layers=this.layers,this.add(r);let s=new Gn(La,Na,t,e);s.layers=this.layers,this.add(s);let a=new Gn(La,Na,t,e);a.layers=this.layers,this.add(a);let o=new Gn(La,Na,t,e);o.layers=this.layers,this.add(o);let l=new Gn(La,Na,t,e);l.layers=this.layers,this.add(l);let c=new Gn(La,Na,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Mu=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Td="\\[\\]\\.:\\/",Vy=new RegExp("["+Td+"]","g"),Ad="[^"+Td+"]",Wy="[^"+Td.replace("\\.","")+"]",Xy=/((?:WC+[\/:])*)/.source.replace("WC",Ad),Yy=/(WCOD+)?/.source.replace("WCOD",Wy),Ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),Zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),qy=new RegExp("^"+Xy+Yy+Ky+Zy+"$"),Jy=["material","materials","bones","map"],Jf=class{constructor(t,e,i){let r=i||Tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(t){let e=qy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Jy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Ee("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=Jf;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b2=new Float32Array(1);var _0=new en,ml=class{constructor(t,e,i=0,r=1/0){this.ray=new Xa(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_0),this}intersectObject(t,e=!0,i=[]){return $f(t,this,i,e),i.sort(M0),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)$f(t[r],this,i,e);return i.sort(M0),i}};function M0(n,t){return n.distance-t.distance}function $f(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)$f(s[a],t,e,!0)}}var kd=class kd{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};kd.prototype.isMatrix2=!0;var jf=kd;function wd(n,t,e,i){let r=$y(i);switch(e){case gd:return n*t;case Iu:return n*t/r.components*r.byteLength;case Pu:return n*t/r.components*r.byteLength;case Rs:return n*t*2/r.components*r.byteLength;case ku:return n*t*2/r.components*r.byteLength;case xd:return n*t*3/r.components*r.byteLength;case hr:return n*t*4/r.components*r.byteLength;case Du:return n*t*4/r.components*r.byteLength;case yl:case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _l:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nu:case zu:return Math.max(n,16)*Math.max(t,8)/4;case Lu:case Uu:return Math.max(n,8)*Math.max(t,8)/2;case Fu:case Bu:case Hu:case Gu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ou:case Sl:case Vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ku:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ju:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case rh:case sh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case oh:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bl:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $y(n){switch(n){case Di:case fd:return{byteLength:1,components:1};case eo:case dd:case ur:return{byteLength:2,components:1};case Ru:case Cu:return{byteLength:2,components:4};case cr:case wu:case Qi:return{byteLength:4,components:1};case pd:case md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zm(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function i1(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],y=d[h];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let y=d[h];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var r1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s1=`#ifdef USE_ALPHAHASH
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
#endif`,a1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u1=`#ifdef USE_AOMAP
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
#endif`,h1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f1=`#ifdef USE_BATCHING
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
#endif`,d1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x1=`#ifdef USE_IRIDESCENCE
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
#endif`,y1=`#ifdef USE_BUMPMAP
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w1=`#define PI 3.141592653589793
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
} // validated`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D1="gl_FragColor = linearToOutputTexel( gl_FragColor );",L1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,X1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q1=`#ifdef USE_ENVMAP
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
#endif`,J1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tv=`PhysicalMaterial material;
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
#endif`,ev=`uniform sampler2D dfgLUT;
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
}`,nv=`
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,rv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dv=`#if defined( USE_POINTS_UV )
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
#endif`,pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xv=`#if defined( USE_MORPHCOLORS )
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
#endif`,yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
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
#endif`,_v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Av=`#ifdef USE_NORMALMAP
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
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gv=`float getShadowMask() {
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
}`,Vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,Kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r_=`uniform sampler2D t2D;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform float backgroundBlurriness;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,f_=`#define DISTANCE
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,M_=`#define MATCAP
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
}`,S_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,T_=`#define PHONG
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
}`,A_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,C_=`#define TOON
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
}`,I_=`#define TOON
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
}`,P_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,N_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:r1,alphahash_pars_fragment:s1,alphamap_fragment:a1,alphamap_pars_fragment:o1,alphatest_fragment:l1,alphatest_pars_fragment:c1,aomap_fragment:u1,aomap_pars_fragment:h1,batching_pars_vertex:f1,batching_vertex:d1,begin_vertex:p1,beginnormal_vertex:m1,bsdfs:g1,iridescence_fragment:x1,bumpmap_pars_fragment:y1,clipping_planes_fragment:v1,clipping_planes_pars_fragment:_1,clipping_planes_pars_vertex:M1,clipping_planes_vertex:S1,color_fragment:b1,color_pars_fragment:E1,color_pars_vertex:T1,color_vertex:A1,common:w1,defaultnormal_vertex:R1,displacementmap_pars_vertex:C1,displacementmap_vertex:I1,emissivemap_fragment:P1,emissivemap_pars_fragment:k1,colorspace_fragment:D1,colorspace_pars_fragment:L1,envmap_fragment:N1,envmap_common_pars_fragment:U1,envmap_pars_fragment:z1,envmap_pars_vertex:F1,envmap_physical_pars_fragment:q1,envmap_vertex:B1,fog_vertex:O1,fog_pars_vertex:H1,fog_fragment:G1,fog_pars_fragment:V1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:X1,lights_lambert_fragment:Y1,lights_lambert_pars_fragment:K1,lights_pars_begin:Z1,lights_toon_fragment:J1,lights_toon_pars_fragment:$1,lights_phong_fragment:j1,lights_phong_pars_fragment:Q1,lights_physical_fragment:tv,lights_physical_pars_fragment:ev,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:rv,lightprobes_pars_fragment:sv,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:ov,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:cv,map_fragment:uv,map_pars_fragment:hv,map_particle_fragment:fv,map_particle_pars_fragment:dv,metalnessmap_fragment:pv,metalnessmap_pars_fragment:mv,morphinstance_vertex:gv,morphcolor_vertex:xv,morphnormal_vertex:yv,morphtarget_pars_vertex:vv,morphtarget_vertex:_v,normal_fragment_begin:Mv,normal_fragment_maps:Sv,normal_pars_fragment:bv,normal_pars_vertex:Ev,normal_vertex:Tv,normalmap_pars_fragment:Av,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Cv,iridescence_pars_fragment:Iv,opaque_fragment:Pv,packing:kv,premultiplied_alpha_fragment:Dv,project_vertex:Lv,dithering_fragment:Nv,dithering_pars_fragment:Uv,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Bv,shadowmap_pars_vertex:Ov,shadowmap_vertex:Hv,shadowmask_pars_fragment:Gv,skinbase_vertex:Vv,skinning_pars_vertex:Wv,skinning_vertex:Xv,skinnormal_vertex:Yv,specularmap_fragment:Kv,specularmap_pars_fragment:Zv,tonemapping_fragment:qv,tonemapping_pars_fragment:Jv,transmission_fragment:$v,transmission_pars_fragment:jv,uv_pars_fragment:Qv,uv_pars_vertex:t_,uv_vertex:e_,worldpos_vertex:n_,background_vert:i_,background_frag:r_,backgroundCube_vert:s_,backgroundCube_frag:a_,cube_vert:o_,cube_frag:l_,depth_vert:c_,depth_frag:u_,distance_vert:h_,distance_frag:f_,equirect_vert:d_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:y_,meshlambert_vert:v_,meshlambert_frag:__,meshmatcap_vert:M_,meshmatcap_frag:S_,meshnormal_vert:b_,meshnormal_frag:E_,meshphong_vert:T_,meshphong_frag:A_,meshphysical_vert:w_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:I_,points_vert:P_,points_frag:k_,shadow_vert:D_,shadow_frag:L_,sprite_vert:N_,sprite_frag:U_},Jt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},Dr={basic:{uniforms:yi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:yi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:yi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:yi([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:yi([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:yi([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:yi([Jt.points,Jt.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:yi([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:yi([Jt.common,Jt.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:yi([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:yi([Jt.sprite,Jt.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:yi([Jt.common,Jt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:yi([Jt.lights,Jt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Dr.physical={uniforms:yi([Dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var hh={r:0,b:0,g:0},z_=new en,Fm=new Pe;Fm.set(-1,0,0,0,1,0,0,0,1);function F_(n,t,e,i,r,s){let a=new ee(0),o=r===!0?0:1,l,c,u=null,d=0,f=null;function h(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let S=_.backgroundBlurriness>0;A=t.get(A,S)}return A}function p(_){let A=!1,S=h(_);S===null?x(a,o):S&&S.isColor&&(x(S,1),A=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,A){let S=h(A);S&&S.isCubeTexture?(c===void 0&&(c=new le(new Jn(1,1,1),new Ir({name:"BackgroundCubeMaterial",uniforms:aa(Dr.backgroundCube.uniforms),vertexShader:Dr.backgroundCube.vertexShader,fragmentShader:Dr.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fm),c.material.toneMapped=$e.getTransfer(S.colorSpace)!==un,(u!==S||d!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new le(new In(2,2),new Ir({name:"BackgroundMaterial",uniforms:aa(Dr.background.uniforms),vertexShader:Dr.background.vertexShader,fragmentShader:Dr.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=$e.getTransfer(S.colorSpace)!==un,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function x(_,A){_.getRGB(hh,Ed(n)),e.buffers.color.setClear(hh.r,hh.g,hh.b,A,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,A=1){a.set(_),o=A,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,x(a,o)},render:p,addToRenderList:y,dispose:m}}function B_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(V,C,F,D,K){let Z=!1,N=d(V,D,F,C);s!==N&&(s=N,c(s.object)),Z=h(V,D,F,K),Z&&p(V,D,F,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(V,C,F,D),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(V){return n.bindVertexArray(V)}function u(V){return n.deleteVertexArray(V)}function d(V,C,F,D){let K=D.wireframe===!0,Z=i[C.id];Z===void 0&&(Z={},i[C.id]=Z);let N=V.isInstancedMesh===!0?V.id:0,O=Z[N];O===void 0&&(O={},Z[N]=O);let Y=O[F.id];Y===void 0&&(Y={},O[F.id]=Y);let nt=Y[K];return nt===void 0&&(nt=f(l()),Y[K]=nt),nt}function f(V){let C=[],F=[],D=[];for(let K=0;K<e;K++)C[K]=0,F[K]=0,D[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:D,object:V,attributes:{},index:null}}function h(V,C,F,D){let K=s.attributes,Z=C.attributes,N=0,O=F.getAttributes();for(let Y in O)if(O[Y].location>=0){let ut=K[Y],Rt=Z[Y];if(Rt===void 0&&(Y==="instanceMatrix"&&V.instanceMatrix&&(Rt=V.instanceMatrix),Y==="instanceColor"&&V.instanceColor&&(Rt=V.instanceColor)),ut===void 0||ut.attribute!==Rt||Rt&&ut.data!==Rt.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function p(V,C,F,D){let K={},Z=C.attributes,N=0,O=F.getAttributes();for(let Y in O)if(O[Y].location>=0){let ut=Z[Y];ut===void 0&&(Y==="instanceMatrix"&&V.instanceMatrix&&(ut=V.instanceMatrix),Y==="instanceColor"&&V.instanceColor&&(ut=V.instanceColor));let Rt={};Rt.attribute=ut,ut&&ut.data&&(Rt.data=ut.data),K[Y]=Rt,N++}s.attributes=K,s.attributesNum=N,s.index=D}function y(){let V=s.newAttributes;for(let C=0,F=V.length;C<F;C++)V[C]=0}function x(V){m(V,0)}function m(V,C){let F=s.newAttributes,D=s.enabledAttributes,K=s.attributeDivisors;F[V]=1,D[V]===0&&(n.enableVertexAttribArray(V),D[V]=1),K[V]!==C&&(n.vertexAttribDivisor(V,C),K[V]=C)}function _(){let V=s.newAttributes,C=s.enabledAttributes;for(let F=0,D=C.length;F<D;F++)C[F]!==V[F]&&(n.disableVertexAttribArray(F),C[F]=0)}function A(V,C,F,D,K,Z,N){N===!0?n.vertexAttribIPointer(V,C,F,K,Z):n.vertexAttribPointer(V,C,F,D,K,Z)}function S(V,C,F,D){y();let K=D.attributes,Z=F.getAttributes(),N=C.defaultAttributeValues;for(let O in Z){let Y=Z[O];if(Y.location>=0){let nt=K[O];if(nt===void 0&&(O==="instanceMatrix"&&V.instanceMatrix&&(nt=V.instanceMatrix),O==="instanceColor"&&V.instanceColor&&(nt=V.instanceColor)),nt!==void 0){let ut=nt.normalized,Rt=nt.itemSize,te=t.get(nt);if(te===void 0)continue;let lt=te.buffer,yt=te.type,St=te.bytesPerElement,wt=yt===n.INT||yt===n.UNSIGNED_INT||nt.gpuType===wu;if(nt.isInterleavedBufferAttribute){let vt=nt.data,_t=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Bt=nt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)m(Y.location+ue,vt.meshPerAttribute);V.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ue=0;ue<Y.locationSize;ue++)x(Y.location+ue);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let ue=0;ue<Y.locationSize;ue++)A(Y.location+ue,Rt/Y.locationSize,yt,ut,_t*St,(Bt+Rt/Y.locationSize*ue)*St,wt)}else{if(nt.isInstancedBufferAttribute){for(let vt=0;vt<Y.locationSize;vt++)m(Y.location+vt,nt.meshPerAttribute);V.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let vt=0;vt<Y.locationSize;vt++)x(Y.location+vt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let vt=0;vt<Y.locationSize;vt++)A(Y.location+vt,Rt/Y.locationSize,yt,ut,Rt*St,Rt/Y.locationSize*vt*St,wt)}}else if(N!==void 0){let ut=N[O];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(Y.location,ut);break;case 3:n.vertexAttrib3fv(Y.location,ut);break;case 4:n.vertexAttrib4fv(Y.location,ut);break;default:n.vertexAttrib1fv(Y.location,ut)}}}}_()}function P(){B();for(let V in i){let C=i[V];for(let F in C){let D=C[F];for(let K in D){let Z=D[K];for(let N in Z)u(Z[N].object),delete Z[N];delete D[K]}}delete i[V]}}function w(V){if(i[V.id]===void 0)return;let C=i[V.id];for(let F in C){let D=C[F];for(let K in D){let Z=D[K];for(let N in Z)u(Z[N].object),delete Z[N];delete D[K]}}delete i[V.id]}function g(V){for(let C in i){let F=i[C];for(let D in F){let K=F[D];if(K[V.id]===void 0)continue;let Z=K[V.id];for(let N in Z)u(Z[N].object),delete Z[N];delete K[V.id]}}}function b(V){for(let C in i){let F=i[C],D=V.isInstancedMesh===!0?V.id:0,K=F[D];if(K!==void 0){for(let Z in K){let N=K[Z];for(let O in N)u(N[O].object),delete N[O];delete K[Z]}delete F[D],Object.keys(F).length===0&&delete i[C]}}}function B(){L(),a=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function O_(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function H_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==hr&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Di&&g!==Qi&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:S,maxSamples:P,samples:w}}function G_(n){let t=this,e=null,i=0,r=!1,s=!1,a=new or,o=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||s&&!x)s?u(null):c();else{let _=s?0:i,A=_*4,S=m.clippingState||null;l.value=S,S=u(p,f,A,h);for(let P=0;P!==A;++P)S[P]=e[P];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,h,p){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=l.value,p!==!0||x===null){let m=h+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let A=0,S=h;A!==y;++A,S+=4)a.copy(d[A]).applyMatrix4(_,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var wl=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new $o(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jn(5,5,5),s=new Ir({name:"CubemapFromEquirect",uniforms:aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:na});s.uniforms.tEquirect.value=e;let a=new le(r,s),o=e.minFilter;return e.minFilter===is&&(e.minFilter=Mi),new $a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},gm=256,V_=3,W_=20,Bm=256,Om=16,X_=3,Y_=new $,K_=new ee,io=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $a(1,10,null),this._boxMesh=new le(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=Y_}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(K_));let x=new $a(i,r,u);return x.position.copy(o),x.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gm,rm(t))}_fromTexture(t,e){t.mapping===ra||t.mapping===to?this._setSize(t.image.length===0?gm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xm(t,!1,!1),i=Math.log2(t)-V_;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ra||t.mapping===to?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z_(),this._integrationMaterial=q_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Om);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-X_)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=J_());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function xm(n,t,e){return new wl(n,{minFilter:is,generateMipmaps:t,type:ur,colorSpace:Ho,depthBuffer:e})}function Rl(n,t,e){return new Ir({name:n,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:jn,blending:na,depthTest:!1,depthWrite:!1})}function Z_(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function q_(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function J_(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W_}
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
	`)}function ym(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vm(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $_(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){let h=f.mapping;if(h===Eu||h===Tu)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new wl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===Eu||h===Tu,y=h===ra||h===to;if(p||y){let x=e.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new io(n)),x=p?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new io(n)),x=p?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function o(f,h){return h===Eu?f.mapping=ra:h===Tu&&(f.mapping=to),f}function l(f){let h=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function j_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&zo("WebGLRenderer: "+i+" extension not supported."),r}}}function Q_(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let y=s.get(p);y&&(t.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(p){let y=p.attributes;for(let x in y)t.update(y[x],n.ARRAY_BUFFER)}function d(p){let y=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let _=y!==null?y.array.length:x.array.length/3-1,A=x.count>=65535?Ko:Yo,S=new A(Math.ceil(_/3)*6,1),P=S.array;if(y!==null){let g=y.array;m=y.version;for(let b=0,B=0;b<_;b+=3){let L=g[b+0],V=g[b+1],C=g[b+2];P[B++]=L,P[B++]=V,P[B++]=V,P[B++]=C,P[B++]=C,P[B++]=L}}else{m=x.version;for(let g=0,b=0;g<_;g+=3){let B=g+0,L=g+1,V=g+2;P[b++]=B,P[b++]=L,P[b++]=L,P[b++]=V,P[b++]=V,P[b++]=B}}S.version=m;let w=s.get(p);w&&t.remove(w),s.set(p,S)}function f(p){let y=s.get(p);if(y){let x=p.index;x!==null&&y.version<x.version&&d(p)}else d(p);return s.get(p)}function h(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function tM(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*a,h),e.update(f,i,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let y=0;for(let x=0;x<h;x++)y+=f[x];e.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function eM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:Ee("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function nM(n,t,e){let i=new WeakMap,r=new Rn;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let B=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;h===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let S=o.attributes.position.count*A,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*P*4*d),g=new Xo(w,S,P,d);g.type=Qi,g.needsUpdate=!0;let b=A*4;for(let L=0;L<d;L++){let V=x[L],C=m[L],F=_[L],D=S*P*4*L;for(let K=0;K<V.count;K++){let Z=K*b;h===!0&&(r.fromBufferAttribute(V,K),w[D+Z+0]=r.x,w[D+Z+1]=r.y,w[D+Z+2]=r.z,w[D+Z+3]=0),p===!0&&(r.fromBufferAttribute(C,K),w[D+Z+4]=r.x,w[D+Z+5]=r.y,w[D+Z+6]=r.z,w[D+Z+7]=0),y===!0&&(r.fromBufferAttribute(F,K),w[D+Z+8]=r.x,w[D+Z+9]=r.y,w[D+Z+10]=r.z,w[D+Z+11]=F.itemSize===4?r.w:1)}}f={count:d,texture:g,size:new Et(S,P)},i.set(o,f),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function iM(n,t,e,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var rM={[sd]:"LINEAR_TONE_MAPPING",[ad]:"REINHARD_TONE_MAPPING",[od]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[cd]:"AGX_TONE_MAPPING",[ud]:"NEUTRAL_TONE_MAPPING",[ld]:"CUSTOM_TONE_MAPPING"};function sM(n,t,e,i,r,s){let a=new bi(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Mn;u.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Le([0,2,0,0,2,0],2));let d=new lu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new le(u,d),h=new pl(-1,1,1,-1,0,1),p=null,y=null,x=!1,m,_=null,A=[],S=!1;this.setSize=function(P,w){a.setSize(P,w),o!==null&&o.setSize(P,w),l!==null&&l.setSize(P,w);for(let g=0;g<A.length;g++){let b=A[g];b.setSize&&b.setSize(P,w)}},this.setEffects=function(P){A=P,S=A.length>0&&A[0].isRenderPass===!0;let w=a.width,g=a.height;A.length>0&&o===null&&(o=new bi(w,g,{type:ur,depthBuffer:!1,stencilBuffer:!1}),l=new bi(w,g,{type:ur,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&A.some(B=>B.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new ts(w,g),s===!0&&(c.format=rs,c.type=sa)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let B=0;B<A.length;B++){let L=A[B];L.setSize&&L.setSize(w,g),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(P,w){if(x||P.toneMapping===Pr&&A.length===0)return!1;if(_=w,w!==null){let g=w.width,b=w.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return S===!1&&P.setRenderTarget(a),m=P.toneMapping,P.toneMapping=Pr,!0},this.hasRenderPass=function(){return S},this.end=function(P,w){P.toneMapping=m,x=!0;let g=a,b=o;for(let B=0;B<A.length;B++){let L=A[B];L.enabled!==!1&&(L.render(P,b,g,w),L.needsSwap!==!1&&(g=b,b=b===o?l:o))}if(p!==P.outputColorSpace||y!==P.toneMapping){p=P.outputColorSpace,y=P.toneMapping,d.defines={},$e.getTransfer(p)===un&&(d.defines.SRGB_TRANSFER="");let B=rM[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,P.setRenderTarget(_),P.render(f,h),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Hm=new Si,Gm=new ts(1,1),Vm=new jo(1),Wm=new Xo,Xm=new tu,Ym=new $o,_m=[],Mm=[],Sm=new Float32Array(16),bm=new Float32Array(9),Em=new Float32Array(4);function ro(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=_m[r];if(s===void 0&&(s=new Float32Array(r),_m[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Qn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ti(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ph(n,t){let e=Mm[t];e===void 0&&(e=new Int32Array(t),Mm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function aM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;n.uniform2fv(this.addr,t),ti(e,t)}}function lM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qn(e,t))return;n.uniform3fv(this.addr,t),ti(e,t)}}function cM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;n.uniform4fv(this.addr,t),ti(e,t)}}function uM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,i))return;Em.set(i),n.uniformMatrix2fv(this.addr,!1,Em),ti(e,i)}}function hM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,i))return;bm.set(i),n.uniformMatrix3fv(this.addr,!1,bm),ti(e,i)}}function fM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,i))return;Sm.set(i),n.uniformMatrix4fv(this.addr,!1,Sm),ti(e,i)}}function dM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function pM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;n.uniform2iv(this.addr,t),ti(e,t)}}function mM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qn(e,t))return;n.uniform3iv(this.addr,t),ti(e,t)}}function gM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;n.uniform4iv(this.addr,t),ti(e,t)}}function xM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;n.uniform2uiv(this.addr,t),ti(e,t)}}function vM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qn(e,t))return;n.uniform3uiv(this.addr,t),ti(e,t)}}function _M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;n.uniform4uiv(this.addr,t),ti(e,t)}}function mh(n){return n.version===0&&(n.compareFunction=_d,n.needsUpdate=!0),n}function MM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=mh(Gm):s=Hm,e.setTexture2D(t||s,r)}function SM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Xm,r)}function bM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=mh(Vm):s=Ym,e.setTextureCube(t||s,r)}function EM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Wm,r)}function TM(n){switch(n){case 5126:return aM;case 35664:return oM;case 35665:return lM;case 35666:return cM;case 35674:return uM;case 35675:return hM;case 35676:return fM;case 5124:case 35670:return dM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return xM;case 36294:return yM;case 36295:return vM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return EM}}function AM(n,t){n.uniform1fv(this.addr,t)}function wM(n,t){let e=ro(t,this.size,2);n.uniform2fv(this.addr,e)}function RM(n,t){let e=ro(t,this.size,3);n.uniform3fv(this.addr,e)}function CM(n,t){let e=ro(t,this.size,4);n.uniform4fv(this.addr,e)}function IM(n,t){let e=ro(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function PM(n,t){let e=ro(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function kM(n,t){let e=ro(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function DM(n,t){n.uniform1iv(this.addr,t)}function LM(n,t){n.uniform2iv(this.addr,t)}function NM(n,t){n.uniform3iv(this.addr,t)}function UM(n,t){n.uniform4iv(this.addr,t)}function zM(n,t){n.uniform1uiv(this.addr,t)}function FM(n,t){n.uniform2uiv(this.addr,t)}function BM(n,t){n.uniform3uiv(this.addr,t)}function OM(n,t){n.uniform4uiv(this.addr,t)}function HM(n,t,e){let i=this.cache,r=t.length,s=ph(e,r);Qn(i,s)||(n.uniform1iv(this.addr,s),ti(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=mh(Gm):a=Hm;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function GM(n,t,e){let i=this.cache,r=t.length,s=ph(e,r);Qn(i,s)||(n.uniform1iv(this.addr,s),ti(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Xm,s[a])}function VM(n,t,e){let i=this.cache,r=t.length,s=ph(e,r);Qn(i,s)||(n.uniform1iv(this.addr,s),ti(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=mh(Vm):a=Ym;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function WM(n,t,e){let i=this.cache,r=t.length,s=ph(e,r);Qn(i,s)||(n.uniform1iv(this.addr,s),ti(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Wm,s[a])}function XM(n){switch(n){case 5126:return AM;case 35664:return wM;case 35665:return RM;case 35666:return CM;case 35674:return IM;case 35675:return PM;case 35676:return kM;case 5124:case 35670:return DM;case 35667:case 35671:return LM;case 35668:case 35672:return NM;case 35669:case 35673:return UM;case 5125:return zM;case 36294:return FM;case 36295:return BM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return GM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return WM}}var Nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=TM(e.type)}},Ud=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=XM(e.type)}},zd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},Dd=/(\w+)(\])?(\[|\.)?/g;function Tm(n,t){n.seq.push(t),n.map[t.id]=t}function YM(n,t,e){let i=n.name,r=i.length;for(Dd.lastIndex=0;;){let s=Dd.exec(i),a=Dd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Tm(e,c===void 0?new Nd(o,n,t):new Ud(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new zd(o),Tm(e,d)),e=d}}}var no=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);YM(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Am(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var KM=37297,ZM=0;function qM(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var wm=new Pe;function JM(n){$e._getMatrix(wm,$e.workingColorSpace,n);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(n)){case Go:return[t,"LinearTransferOETF"];case un:return[t,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+qM(n.getShaderSource(t),o)}else return s}function $M(n,t){let e=JM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jM={[sd]:"Linear",[ad]:"Reinhard",[od]:"Cineon",[gl]:"ACESFilmic",[cd]:"AgX",[ud]:"Neutral",[ld]:"Custom"};function QM(n,t){let e=jM[t];return e===void 0?(Te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fh=new $;function tS(){$e.getLuminanceCoefficients(fh);let n=fh.x.toFixed(4),t=fh.y.toFixed(4),e=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function nS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function iS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Al(n){return n!==""}function Cm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Im(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fd(n){return n.replace(rS,sS)}function sS(n,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fd(e)}var aS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(n){return n.replace(aS,oS)}function oS(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function km(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var lS={[ea]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function cS(n){return lS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uS={[to]:"ENVMAP_MODE_REFRACTION"};function hS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fS={[bu]:"ENVMAP_BLENDING_MULTIPLY",[V0]:"ENVMAP_BLENDING_MIX",[W0]:"ENVMAP_BLENDING_ADD"};function dS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fS[n.combine]||"ENVMAP_BLENDING_NONE"}function pS(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hS(e),d=dS(e),f=eS(e),h=nS(s),p=r.createProgram(),y,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Al).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Al).join(`
`),x.length>0&&(x+=`
`)):(y=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),x=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pr?"#define TONE_MAPPING":"",e.toneMapping!==Pr?Oe.tonemapping_pars_fragment:"",e.toneMapping!==Pr?QM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,$M("linearToOutputTexel",e.outputColorSpace),tS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Al).join(`
`)),a=Fd(a),a=Cm(a,e),a=Im(a,e),o=Fd(o),o=Cm(o,e),o=Im(o,e),a=Pm(a),o=Pm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=m+y+a,A=m+x+o,S=Am(r,r.VERTEX_SHADER,_),P=Am(r,r.FRAGMENT_SHADER,A);r.attachShader(p,S),r.attachShader(p,P),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(L){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(p)||"",C=r.getShaderInfoLog(S)||"",F=r.getShaderInfoLog(P)||"",D=V.trim(),K=C.trim(),Z=F.trim(),N=!0,O=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,P);else{let Y=Rm(r,S,"vertex"),nt=Rm(r,P,"fragment");Ee("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+Y+`
`+nt)}else D!==""?Te("WebGLProgram: Program Info Log:",D):(K===""||Z==="")&&(O=!1);O&&(L.diagnostics={runnable:N,programLog:D,vertexShader:{log:K,prefix:y},fragmentShader:{log:Z,prefix:x}})}r.deleteShader(S),r.deleteShader(P),g=new no(r,p),b=iS(r,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(p,KM)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ZM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=P,this}var mS=0,Bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Od(t),e.set(t,i)),i}},Od=class{constructor(t){this.id=mS++,this.code=t,this.usedTimes=0}};function gS(n){return n===Rs||n===Sl||n===bl}function xS(n,t,e,i,r,s){let a=new Ga,o=new Bd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,b,B,L,V,C){let F=L.fog,D=V.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=t.get(g.envMap||K,Z),O=f[g.type],Y=i.precision;g.precision!==null&&(Y=i.getMaxPrecision(g.precision),Y!==g.precision&&Te("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ut=nt!==void 0?nt.length:0,Rt=0;D.morphAttributes.position!==void 0&&(Rt=1),D.morphAttributes.normal!==void 0&&(Rt=2),D.morphAttributes.color!==void 0&&(Rt=3);let te,lt,yt,St;if(O){let Vt=Dr[O];te=Vt.vertexShader,lt=Vt.fragmentShader}else{te=g.vertexShader,lt=g.fragmentShader;let Vt=o.getVertexShaderStage(g),Fe=o.getFragmentShaderStage(g);o.update(g,Vt,Fe),yt=Vt.id,St=Fe.id}let wt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),_t=V.isInstancedMesh===!0,Bt=V.isBatchedMesh===!0,ue=!!g.map,be=!!g.matcap,Ce=!!N,xt=Ce&&N.isPMREMTexture===!0,It=!!g.aoMap,Pt=!!g.lightMap,Zt=!!g.bumpMap&&g.wireframe===!1,Ut=!!g.normalMap,me=!!g.displacementMap,jt=!!g.emissiveMap,ge=!!g.metalnessMap,xe=!!g.roughnessMap,Qt=g.anisotropy>0,J=g.clearcoat>0,Ot=g.diffuseRoughness>0,$t=g.dispersion>0,we=g.retroreflectivity>0,kt=g.iridescence>0,sn=g.sheen>0,re=g.transmission>0,_e=Qt&&!!g.anisotropyMap,z=J&&!!g.clearcoatMap,R=J&&!!g.clearcoatNormalMap,st=J&&!!g.clearcoatRoughnessMap,G=Ot&&!!g.diffuseRoughnessMap,tt=kt&&!!g.iridescenceMap,Tt=kt&&!!g.iridescenceThicknessMap,Dt=sn&&!!g.sheenColorMap,ft=sn&&!!g.sheenRoughnessMap,pt=!!g.specularMap,Lt=!!g.specularColorMap,q=!!g.specularIntensityMap,gt=re&&!!g.transmissionMap,dt=re&&!!g.thicknessMap,Ht=!!g.gradientMap,Nt=!!g.alphaMap,zt=g.alphaTest>0,fe=!!g.alphaHash,Ue=!!g.extensions,Ct=Pr;g.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let de=xt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ne={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:te,fragmentShader:lt,defines:g.defines,customVertexShaderID:yt,customFragmentShaderID:St,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Bt,batchingColor:Bt&&V._colorsTexture!==null,instancing:_t,instancingColor:_t&&V.instanceColor!==null,instancingMorph:_t&&V.morphTexture!==null,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ue,matcap:be,envMap:Ce,envMapMode:Ce&&N.mapping,envMapPMREM:xt,envMapMaxLod:xt?de.length-1:null,envMapSize:xt?de[0].width:null,aoMap:It,lightMap:Pt,bumpMap:Zt,normalMap:Ut,displacementMap:me,emissiveMap:jt,normalMapObjectSpace:Ut&&g.normalMapType===K0,normalMapTangentSpace:Ut&&g.normalMapType===El,packedNormalMap:Ut&&g.normalMapType===El&&gS(g.normalMap.format),metalnessMap:ge,roughnessMap:xe,anisotropy:Qt,anisotropyMap:_e,clearcoat:J,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:st,diffuseRoughness:Ot,diffuseRoughnessMap:G,dispersion:$t,retroreflection:we,iridescence:kt,iridescenceMap:tt,iridescenceThicknessMap:Tt,sheen:sn,sheenColorMap:Dt,sheenRoughnessMap:ft,specularMap:pt,specularColorMap:Lt,specularIntensityMap:q,transmission:re,transmissionMap:gt,thicknessMap:dt,gradientMap:Ht,opaque:g.transparent===!1&&g.blending===Qa&&g.alphaToCoverage===!1,alphaMap:Nt,alphaTest:zt,alphaHash:fe,combine:g.combine,mapUv:ue&&h(g.map.channel),aoMapUv:It&&h(g.aoMap.channel),lightMapUv:Pt&&h(g.lightMap.channel),bumpMapUv:Zt&&h(g.bumpMap.channel),normalMapUv:Ut&&h(g.normalMap.channel),displacementMapUv:me&&h(g.displacementMap.channel),emissiveMapUv:jt&&h(g.emissiveMap.channel),metalnessMapUv:ge&&h(g.metalnessMap.channel),roughnessMapUv:xe&&h(g.roughnessMap.channel),anisotropyMapUv:_e&&h(g.anisotropyMap.channel),clearcoatMapUv:z&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:ft&&h(g.sheenRoughnessMap.channel),specularMapUv:pt&&h(g.specularMap.channel),specularColorMapUv:Lt&&h(g.specularColorMap.channel),specularIntensityMapUv:q&&h(g.specularIntensityMap.channel),transmissionMapUv:gt&&h(g.transmissionMap.channel),thicknessMapUv:dt&&h(g.thicknessMap.channel),alphaMapUv:Nt&&h(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ut||Qt),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!D.attributes.uv&&(ue||Nt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Ut===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:ue&&g.map.isVideoTexture===!0&&$e.getTransfer(g.map.colorSpace)===un,decodeVideoTextureEmissive:jt&&g.emissiveMap.isVideoTexture===!0&&$e.getTransfer(g.emissiveMap.colorSpace)===un,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===hi,flipSided:g.side===jn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ue&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&g.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function y(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let B in g.defines)b.push(B),b.push(g.defines[B]);return g.isRawShaderMaterial===!1&&(x(b,g),m(b,g),b.push(n.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let b=f[g.type],B;if(b){let L=Dr[b];B=dm.clone(L.uniforms)}else B=g.uniforms;return B}function A(g,b){let B=u.get(b);return B!==void 0?++B.usedTimes:(B=new pS(n,b,g,r),c.push(B),u.set(b,B)),B}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function P(g){o.remove(g)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:w}}function yS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function vS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Dm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lm(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,y,x,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:h,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=x,_.group=m),t++,_}function l(f,h,p,y,x,m,_){_.reversedDepth===!0&&(x=-x);let A=o(f,h,p,y,x,m);p.transmission>0?i.push(A):p.transparent===!0?r.push(A):e.push(A)}function c(f,h,p,y,x,m){let _=o(f,h,p,y,x,m);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function u(f,h){e.length>1&&e.sort(f||vS),i.length>1&&i.sort(h||Dm),r.length>1&&r.sort(h||Dm)}function d(){for(let f=t,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function _S(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new Lm,n.set(i,[a])):r>=s.length?(a=new Lm,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function MS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new ee};break;case"SpotLight":e={position:new $,direction:new $,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function SS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var bS=0;function ES(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function TS(n){let t=new MS,e=SS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let r=new $,s=new en,a=new en;function o(c){let u=0,d=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let h=0,p=0,y=0,x=0,m=0,_=0,A=0,S=0,P=0,w=0,g=0,b=0,B=0,L=0;c.sort(ES);for(let C=0,F=c.length;C<F;C++){let D=c[C],K=D.color,Z=D.intensity,N=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Rs?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=K.r*Z,d+=K.g*Z,f+=K.b*Z;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],Z);L++}else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,ut=e.get(D);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[p]=ut,i.sunShadowMap[p]=O;let Rt=nt.getViewportCount();for(let te=0;te<Rt;te++)i.sunShadowMatrix[y+te]=nt.getMatrix(te),i.sunShadowCascade[y+te]=nt._cascadeData[te];y+=Rt,p++}i.sun[h]=Y,h++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,ut=e.get(D);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,i.directionalShadow[x]=ut,i.directionalShadowMap[x]=O,i.directionalShadowMatrix[x]=D.shadow.matrix,P++}i.directional[x]=Y,x++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(K).multiplyScalar(Z),Y.distance=N,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[_]=Y;let nt=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,nt.updateMatrices(D),D.castShadow&&B++),i.spotLightMatrix[_]=nt.matrix,D.castShadow){let ut=e.get(D);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,i.spotShadow[_]=ut,i.spotShadowMap[_]=O,g++}_++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(K).multiplyScalar(Z),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=Y,A++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let nt=D.shadow,ut=e.get(D);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,ut.shadowCameraNear=nt.camera.near,ut.shadowCameraFar=nt.camera.far,i.pointShadow[m]=ut,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(Z),Y.groundColor.copy(D.groundColor).multiplyScalar(Z),i.hemi[S]=Y,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Jt.LTC_FLOAT_1,i.rectAreaLTC2=Jt.LTC_FLOAT_2):(i.rectAreaLTC1=Jt.LTC_HALF_1,i.rectAreaLTC2=Jt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let V=i.hash;(V.sunLength!==h||V.directionalLength!==x||V.pointLength!==m||V.spotLength!==_||V.rectAreaLength!==A||V.hemiLength!==S||V.numSunShadows!==p||V.numDirectionalShadows!==P||V.numPointShadows!==w||V.numSpotShadows!==g||V.numSpotMaps!==b||V.numLightProbes!==L)&&(i.sun.length=h,i.directional.length=x,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-B,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=L,V.sunLength=h,V.directionalLength=x,V.pointLength=m,V.spotLength=_,V.rectAreaLength=A,V.hemiLength=S,V.numSunShadows=p,V.numDirectionalShadows=P,V.numPointShadows=w,V.numSpotShadows=g,V.numSpotMaps=b,V.numLightProbes=L,i.version=bS++)}function l(c,u){let d=0,f=0,h=0,p=0,y=0,x=0,m=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let S=c[_];if(S.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),f++}else if(S.isSpotLight){let P=i.spot[p];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let P=i.rectArea[y];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let P=i.point[h];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){let P=i.hemi[x];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Nm(n){let t=new TS(n),e=[],i=[],r=[];function s(d){u.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function AS(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Nm(n),t.set(r,[o])):s>=a.length?(o=new Nm(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var wS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RS=`uniform sampler2D shadow_pass;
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
}`,CS=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],IS=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Um=new en,Tl=new $,Ld=new $;function PS(n,t,e){let i=new _s,r=new Et,s=new Et,a=new Rn,o=new cu,l=new uu,c={},u=e.maxTextureSize,d={[ws]:jn,[jn]:ws,[hi]:hi},f=new Ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:wS,fragmentShader:RS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Mn;p.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new le(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let m=this.type;this.render=function(w,g,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===E0&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let B=n.getRenderTarget(),L=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),C=n.state;C.setBlending(na),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=m!==this.type;F&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(K=>K.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,K=w.length;D<K;D++){let Z=w[D],N=Z.shadow;if(N===void 0){Te("WebGLShadowMap:",Z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let O=N.getFrameExtents();r.multiply(O),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/O.x),r.x=s.x*O.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/O.y),r.y=s.y*O.y,N.mapSize.y=s.y));let Y=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=Y,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ja){if(Z.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new bi(r.x,r.y,{format:Rs,type:ur,minFilter:Mi,magFilter:Mi,generateMipmaps:!1}),N.map.texture.name=Z.name+".shadowMap",N.map.depthTexture=new ts(r.x,r.y,Qi),N.map.depthTexture.name=Z.name+".shadowMapDepth",N.map.depthTexture.format=jr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ii,N.map.depthTexture.magFilter=ii}else Z.isPointLight?(N.map=new wl(r.x),N.map.depthTexture=new jo(r.x,cr)):(N.map=new bi(r.x,r.y),N.map.depthTexture=new ts(r.x,r.y,cr)),N.map.depthTexture.name=Z.name+".shadowMap",N.map.depthTexture.format=jr,this.type===ea?(N.map.depthTexture.compareFunction=Y?vd:yd,N.map.depthTexture.minFilter=Mi,N.map.depthTexture.magFilter=Mi):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ii,N.map.depthTexture.magFilter=ii);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let nt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Z.isPointLight!==!0&&N.updateMatrices(Z,b);let ut=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let Rt=0;Rt<nt;Rt++){let te=N.getCamera(Rt);if(Z.isPointLight){let lt=N.camera,yt=N.matrix,St=Z.distance||lt.far;St!==lt.far&&(lt.far=St,lt.updateProjectionMatrix()),Tl.setFromMatrixPosition(Z.matrixWorld),lt.position.copy(Tl),Ld.copy(lt.position),Ld.add(CS[Rt]),lt.up.copy(IS[Rt]),lt.lookAt(Ld),lt.updateMatrixWorld(),yt.makeTranslation(-Tl.x,-Tl.y,-Tl.z),Um.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Um,lt.coordinateSystem,lt.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,Rt),n.clear();else{Rt===0&&(n.setRenderTarget(N.map),n.clear());let lt=N.getViewport(Rt);a.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),C.viewport(a)}i=N.getFrustum(Rt),S(g,b,te,Z,ut,this.type)}N.isPointLightShadow!==!0&&this.type===ja&&_(N,b),N.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(B,L,V)};function _(w,g){let b=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new bi(r.x,r.y,{format:Rs,type:ur}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(g,null,b,f,y,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(g,null,b,h,y,null)}function A(w,g,b,B){let L=null,V=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(V!==void 0)L=V;else if(L=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=L.uuid,F=g.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let K=D[F];K===void 0&&(K=L.clone(),D[F]=K,g.addEventListener("dispose",P)),L=K}if(L.visible=g.visible,L.wireframe=g.wireframe,B===ja?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:d[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let C=n.properties.get(L);C.light=b}return L}function S(w,g,b,B,L,V){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&V===ja)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let D=t.update(w),K=w.material;if(Array.isArray(K)){let Z=D.groups;for(let N=0,O=Z.length;N<O;N++){let Y=Z[N],nt=K[Y.materialIndex];if(nt&&nt.visible){let ut=A(w,nt,B,V);w.onBeforeShadow(n,w,g,b,D,ut,Y),n.renderBufferDirect(b,null,D,ut,w,Y),w.onAfterShadow(n,w,g,b,D,ut,Y)}}}else if(K.visible){let Z=A(w,K,B,V);w.onBeforeShadow(n,w,g,b,D,Z,null),n.renderBufferDirect(b,null,D,Z,w,null),w.onAfterShadow(n,w,g,b,D,Z,null)}}let F=w.children;for(let D=0,K=F.length;D<K;D++)S(F[D],g,b,B,L,V)}function P(w){w.target.removeEventListener("dispose",P);for(let b in c){let B=c[b],L=w.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function kS(n,t){function e(){let q=!1,gt=new Rn,dt=null,Ht=new Rn(0,0,0,0);return{setMask:function(Nt){dt!==Nt&&!q&&(n.colorMask(Nt,Nt,Nt,Nt),dt=Nt)},setLocked:function(Nt){q=Nt},setClear:function(Nt,zt,fe,Ue,Ct){Ct===!0&&(Nt*=Ue,zt*=Ue,fe*=Ue),gt.set(Nt,zt,fe,Ue),Ht.equals(gt)===!1&&(n.clearColor(Nt,zt,fe,Ue),Ht.copy(gt))},reset:function(){q=!1,dt=null,Ht.set(-1,0,0,0)}}}function i(){let q=!1,gt=!1,dt=null,Ht=null,Nt=null;return{setReversed:function(zt){if(gt!==zt){let fe=t.get("EXT_clip_control");zt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),gt=zt;let Ue=Nt;Nt=null,this.setClear(Ue)}},getReversed:function(){return gt},setTest:function(zt){zt?vt(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(zt){dt!==zt&&!q&&(n.depthMask(zt),dt=zt)},setFunc:function(zt){if(gt&&(zt=im[zt]),Ht!==zt){switch(zt){case Gc:n.depthFunc(n.NEVER);break;case Vc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case za:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case Kc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ht=zt}},setLocked:function(zt){q=zt},setClear:function(zt){Nt!==zt&&(Nt=zt,gt&&(zt=1-zt),n.clearDepth(zt))},reset:function(){q=!1,dt=null,Ht=null,Nt=null,gt=!1}}}function r(){let q=!1,gt=null,dt=null,Ht=null,Nt=null,zt=null,fe=null,Ue=null,Ct=null;return{setTest:function(de){q||(de?vt(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(de){gt!==de&&!q&&(n.stencilMask(de),gt=de)},setFunc:function(de,Ne,Vt){(dt!==de||Ht!==Ne||Nt!==Vt)&&(n.stencilFunc(de,Ne,Vt),dt=de,Ht=Ne,Nt=Vt)},setOp:function(de,Ne,Vt){(zt!==de||fe!==Ne||Ue!==Vt)&&(n.stencilOp(de,Ne,Vt),zt=de,fe=Ne,Ue=Vt)},setLocked:function(de){q=de},setClear:function(de){Ct!==de&&(n.clearStencil(de),Ct=de)},reset:function(){q=!1,gt=null,dt=null,Ht=null,Nt=null,zt=null,fe=null,Ue=null,Ct=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],y=null,x=!1,m=null,_=null,A=null,S=null,P=null,w=null,g=null,b=new ee(0,0,0),B=0,L=!1,V=null,C=null,F=null,D=null,K=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(Y)[1]),N=O>=1):Y.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),N=O>=2);let nt=null,ut={},Rt=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),lt=new Rn().fromArray(Rt),yt=new Rn().fromArray(te);function St(q,gt,dt,Ht){let Nt=new Uint8Array(4),zt=n.createTexture();n.bindTexture(q,zt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let fe=0;fe<dt;fe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Ht,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(gt+fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return zt}let wt={};wt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(n.DEPTH_TEST),a.setFunc(za),Zt(!1),Ut(Qf),vt(n.CULL_FACE),It(na);function vt(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function _t(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function Bt(q,gt){return f[q]!==gt?(n.bindFramebuffer(q,gt),f[q]=gt,q===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=gt),q===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function ue(q,gt){let dt=p,Ht=!1;if(q){dt=h.get(gt),dt===void 0&&(dt=[],h.set(gt,dt));let Nt=q.textures;if(dt.length!==Nt.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,fe=Nt.length;zt<fe;zt++)dt[zt]=n.COLOR_ATTACHMENT0+zt;dt.length=Nt.length,Ht=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,Ht=!0);Ht&&n.drawBuffers(dt)}function be(q){return y!==q?(n.useProgram(q),y=q,!0):!1}let Ce={[ia]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[w0]:n.FUNC_REVERSE_SUBTRACT};Ce[R0]=n.MIN,Ce[C0]=n.MAX;let xt={[I0]:n.ZERO,[P0]:n.ONE,[k0]:n.SRC_COLOR,[id]:n.SRC_ALPHA,[F0]:n.SRC_ALPHA_SATURATE,[U0]:n.DST_COLOR,[L0]:n.DST_ALPHA,[D0]:n.ONE_MINUS_SRC_COLOR,[rd]:n.ONE_MINUS_SRC_ALPHA,[z0]:n.ONE_MINUS_DST_COLOR,[N0]:n.ONE_MINUS_DST_ALPHA,[B0]:n.CONSTANT_COLOR,[O0]:n.ONE_MINUS_CONSTANT_COLOR,[H0]:n.CONSTANT_ALPHA,[G0]:n.ONE_MINUS_CONSTANT_ALPHA};function It(q,gt,dt,Ht,Nt,zt,fe,Ue,Ct,de){if(q===na){x===!0&&(_t(n.BLEND),x=!1);return}if(x===!1&&(vt(n.BLEND),x=!0),q!==T0){if(q!==m||de!==L){if((_!==ia||P!==ia)&&(n.blendEquation(n.FUNC_ADD),_=ia,P=ia),de)switch(q){case Qa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case td:n.blendFunc(n.ONE,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ee("WebGLState: Invalid blending: ",q);break}else switch(q){case Qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case td:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ed:Ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nd:Ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ee("WebGLState: Invalid blending: ",q);break}A=null,S=null,w=null,g=null,b.set(0,0,0),B=0,m=q,L=de}return}Nt=Nt||gt,zt=zt||dt,fe=fe||Ht,(gt!==_||Nt!==P)&&(n.blendEquationSeparate(Ce[gt],Ce[Nt]),_=gt,P=Nt),(dt!==A||Ht!==S||zt!==w||fe!==g)&&(n.blendFuncSeparate(xt[dt],xt[Ht],xt[zt],xt[fe]),A=dt,S=Ht,w=zt,g=fe),(Ue.equals(b)===!1||Ct!==B)&&(n.blendColor(Ue.r,Ue.g,Ue.b,Ct),b.copy(Ue),B=Ct),m=q,L=!1}function Pt(q,gt){q.side===hi?_t(n.CULL_FACE):vt(n.CULL_FACE);let dt=q.side===jn;gt&&(dt=!dt),Zt(dt),q.blending===Qa&&q.transparent===!1?It(na):It(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),s.setMask(q.colorWrite);let Ht=q.stencilWrite;o.setTest(Ht),Ht&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),jt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(q){V!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),V=q)}function Ut(q){q!==S0?(vt(n.CULL_FACE),q!==C&&(q===Qf?n.cullFace(n.BACK):q===b0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),C=q}function me(q){q!==F&&(N&&n.lineWidth(q),F=q)}function jt(q,gt,dt){q?(vt(n.POLYGON_OFFSET_FILL),(D!==gt||K!==dt)&&(D=gt,K=dt,a.getReversed()&&(gt=-gt,dt=-dt),n.polygonOffset(gt,dt))):_t(n.POLYGON_OFFSET_FILL)}function ge(q){q?vt(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function xe(q){q===void 0&&(q=n.TEXTURE0+Z-1),nt!==q&&(n.activeTexture(q),nt=q)}function Qt(q,gt,dt){dt===void 0&&(nt===null?dt=n.TEXTURE0+Z-1:dt=nt);let Ht=ut[dt];Ht===void 0&&(Ht={type:void 0,texture:void 0},ut[dt]=Ht),(Ht.type!==q||Ht.texture!==gt)&&(nt!==dt&&(n.activeTexture(dt),nt=dt),n.bindTexture(q,gt||wt[q]),Ht.type=q,Ht.texture=gt)}function J(){let q=ut[nt];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(q){Ee("WebGLState:",q)}}function $t(){try{n.compressedTexImage3D(...arguments)}catch(q){Ee("WebGLState:",q)}}function we(){try{n.texSubImage2D(...arguments)}catch(q){Ee("WebGLState:",q)}}function kt(){try{n.texSubImage3D(...arguments)}catch(q){Ee("WebGLState:",q)}}function sn(){try{n.compressedTexSubImage2D(...arguments)}catch(q){Ee("WebGLState:",q)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(q){Ee("WebGLState:",q)}}function _e(){try{n.texStorage2D(...arguments)}catch(q){Ee("WebGLState:",q)}}function z(){try{n.texStorage3D(...arguments)}catch(q){Ee("WebGLState:",q)}}function R(){try{n.texImage2D(...arguments)}catch(q){Ee("WebGLState:",q)}}function st(){try{n.texImage3D(...arguments)}catch(q){Ee("WebGLState:",q)}}function G(q){return d[q]!==void 0?d[q]:n.getParameter(q)}function tt(q,gt){d[q]!==gt&&(n.pixelStorei(q,gt),d[q]=gt)}function Tt(q){lt.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),lt.copy(q))}function Dt(q){yt.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),yt.copy(q))}function ft(q,gt){let dt=c.get(gt);dt===void 0&&(dt=new WeakMap,c.set(gt,dt));let Ht=dt.get(q);Ht===void 0&&(Ht=n.getUniformBlockIndex(gt,q.name),n.uniformBlockBinding(gt,Ht,Ht),dt.set(q,Ht))}function pt(q,gt,dt){let Nt=c.get(gt).get(q);l[Nt]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Nt,dt),l[Nt]=dt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},nt=null,ut={},f={},l={},h=new WeakMap,p=[],y=null,x=!1,m=null,_=null,A=null,S=null,P=null,w=null,g=null,b=new ee(0,0,0),B=0,L=!1,V=null,C=null,F=null,D=null,K=null,lt.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:_t,bindFramebuffer:Bt,drawBuffers:ue,useProgram:be,setBlending:It,setMaterial:Pt,setFlipSided:Zt,setCullFace:Ut,setLineWidth:me,setPolygonOffset:jt,setScissorTest:ge,activeTexture:xe,bindTexture:Qt,unbindTexture:J,compressedTexImage2D:Ot,compressedTexImage3D:$t,texImage2D:R,texImage3D:st,pixelStorei:tt,getParameter:G,updateUBOMapping:ft,uniformBlockBinding:pt,texStorage2D:_e,texStorage3D:z,texSubImage2D:we,texSubImage3D:kt,compressedTexSubImage2D:sn,compressedTexSubImage3D:re,scissor:Tt,viewport:Dt,reset:Lt}}function DS(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,y=new FinalizationRegistry(z=>p.delete(z)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,R){return x?new OffscreenCanvas(z,R):Vo("canvas")}function _(z,R,st){let G=1,tt=_e(z);if((tt.width>st||tt.height>st)&&(G=st/Math.max(tt.width,tt.height)),G<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Tt=Math.floor(G*tt.width),Dt=Math.floor(G*tt.height);f===void 0&&(f=m(Tt,Dt));let ft=R?m(Tt,Dt):f;return ft.width=Tt,ft.height=Dt,ft.getContext("2d").drawImage(z,0,0,Tt,Dt),Te("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Tt+"x"+Dt+")."),ft}else return"data"in z&&Te("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),z;return z}function A(z){return z.generateMipmaps}function S(z){n.generateMipmap(z)}function P(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(z,R,st,G,tt,Tt=!1){if(z!==null){if(n[z]!==void 0)return n[z];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Dt;G&&(Dt=t.get("EXT_texture_norm16"),Dt||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=R;if(R===n.RED&&(st===n.FLOAT&&(ft=n.R32F),st===n.HALF_FLOAT&&(ft=n.R16F),st===n.UNSIGNED_BYTE&&(ft=n.R8),st===n.UNSIGNED_SHORT&&Dt&&(ft=Dt.R16_EXT),st===n.SHORT&&Dt&&(ft=Dt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.R8UI),st===n.UNSIGNED_SHORT&&(ft=n.R16UI),st===n.UNSIGNED_INT&&(ft=n.R32UI),st===n.BYTE&&(ft=n.R8I),st===n.SHORT&&(ft=n.R16I),st===n.INT&&(ft=n.R32I)),R===n.RG&&(st===n.FLOAT&&(ft=n.RG32F),st===n.HALF_FLOAT&&(ft=n.RG16F),st===n.UNSIGNED_BYTE&&(ft=n.RG8),st===n.UNSIGNED_SHORT&&Dt&&(ft=Dt.RG16_EXT),st===n.SHORT&&Dt&&(ft=Dt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RG8UI),st===n.UNSIGNED_SHORT&&(ft=n.RG16UI),st===n.UNSIGNED_INT&&(ft=n.RG32UI),st===n.BYTE&&(ft=n.RG8I),st===n.SHORT&&(ft=n.RG16I),st===n.INT&&(ft=n.RG32I)),R===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),st===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),st===n.UNSIGNED_INT&&(ft=n.RGB32UI),st===n.BYTE&&(ft=n.RGB8I),st===n.SHORT&&(ft=n.RGB16I),st===n.INT&&(ft=n.RGB32I)),R===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),st===n.UNSIGNED_INT&&(ft=n.RGBA32UI),st===n.BYTE&&(ft=n.RGBA8I),st===n.SHORT&&(ft=n.RGBA16I),st===n.INT&&(ft=n.RGBA32I)),R===n.RGB&&(st===n.UNSIGNED_SHORT&&Dt&&(ft=Dt.RGB16_EXT),st===n.SHORT&&Dt&&(ft=Dt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(ft=n.R11F_G11F_B10F)),R===n.RGBA){let pt=Tt?Go:$e.getTransfer(tt);st===n.FLOAT&&(ft=n.RGBA32F),st===n.HALF_FLOAT&&(ft=n.RGBA16F),st===n.UNSIGNED_BYTE&&(ft=pt===un?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Dt&&(ft=Dt.RGBA16_EXT),st===n.SHORT&&Dt&&(ft=Dt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function g(z,R){let st;return z?R===null||R===cr||R===sa?st=n.DEPTH24_STENCIL8:R===Qi?st=n.DEPTH32F_STENCIL8:R===eo&&(st=n.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===cr||R===sa?st=n.DEPTH_COMPONENT24:R===Qi?st=n.DEPTH_COMPONENT32F:R===eo&&(st=n.DEPTH_COMPONENT16),st}function b(z,R){return A(z)===!0||z.isFramebufferTexture&&z.minFilter!==ii&&z.minFilter!==Mi?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function B(z){let R=new WeakRef(z);i.get(z).__ref=R,p.add(R),y.register(z,R,R)}function L(z){let R=i.get(z).__ref;R!==void 0&&(p.delete(R),y.unregister(R))}function V(z){F(z.target)}function C(z){D(z.target)}function F(z){z.removeEventListener("dispose",V),L(z),Z(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&d.delete(z)}function D(z){z.removeEventListener("dispose",C),L(z),O(z)}function K(){for(let z of p){let R=z.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):F(R))}p.clear(),d.clear()}function Z(z){let R=i.get(z);if(R.__webglInit===void 0)return;let st=z.source,G=h.get(st);if(G){let tt=G[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&N(z),Object.keys(G).length===0&&h.delete(st)}i.remove(z)}function N(z){let R=i.get(z);n.deleteTexture(R.__webglTexture);let st=z.source,G=h.get(st);delete G[R.__cacheKey],a.memory.textures--}function O(z){let R=i.get(z);R.__depthDisposeCallback&&R.__depthDisposeCallback();let st=z.depthTexture;if(st&&st.renderTarget===z&&F(st),z.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let Tt=0;Tt<R.__webglFramebuffer[tt].length;Tt++)n.deleteFramebuffer(R.__webglFramebuffer[tt][Tt]);else n.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)n.deleteFramebuffer(R.__webglFramebuffer[tt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=z.textures;for(let tt=0,Tt=G.length;tt<Tt;tt++){let Dt=i.get(G[tt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),a.memory.textures--),i.remove(G[tt])}i.remove(z)}let Y=0;function nt(){Y=0}function ut(){return Y}function Rt(z){Y=z}function te(){let z=Y;return z>=r.maxTextures&&Te("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,z}function lt(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.mipmapsAutoUpdate),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function yt(z,R){let st=i.get(z);if(z.isVideoTexture&&sn(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&st.__version!==z.version){let G=z.image;if(G===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(st,z,R);return}}else z.isExternalTexture&&(st.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+R)}function St(z,R){let st=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&st.__version!==z.version){Pt(st,z,R);return}else z.isExternalTexture&&(st.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+R)}function wt(z,R){let st=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&st.__version!==z.version){Pt(st,z,R);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+R)}function vt(z,R){let st=i.get(z);if(z.version>0&&st.__version!==z.version){Zt(st,z,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+R)}let _t={[Fa]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[qc]:n.MIRRORED_REPEAT},Bt={[ii]:n.NEAREST,[X0]:n.NEAREST_MIPMAP_NEAREST,[xl]:n.NEAREST_MIPMAP_LINEAR,[Mi]:n.LINEAR,[Au]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},ue={[q0]:n.NEVER,[_d]:n.ALWAYS,[J0]:n.LESS,[yd]:n.LEQUAL,[$0]:n.EQUAL,[vd]:n.GEQUAL,[j0]:n.GREATER,[Q0]:n.NOTEQUAL};function be(z,R){if(R.type===Qi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Mi||R.magFilter===Au||R.magFilter===xl||R.magFilter===is||R.minFilter===Mi||R.minFilter===Au||R.minFilter===xl||R.minFilter===is)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,_t[R.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,_t[R.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,_t[R.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,Bt[R.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,Bt[R.minFilter]),R.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,ue[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ii||R.minFilter!==xl&&R.minFilter!==is||R.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ce(z,R){let st=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",V),B(R));let G=R.source,tt=h.get(G);tt===void 0&&(tt={},h.set(G,tt));let Tt=lt(R);if(Tt!==z.__cacheKey){tt[Tt]===void 0&&(tt[Tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,st=!0),tt[Tt].usedTimes++;let Dt=tt[z.__cacheKey];Dt!==void 0&&(tt[z.__cacheKey].usedTimes--,Dt.usedTimes===0&&N(R)),z.__cacheKey=Tt,z.__webglTexture=tt[Tt].texture}return st}function xt(z,R,st){return Math.floor(Math.floor(z/st)/R)}function It(z,R,st,G){let Tt=z.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,st,G,R.data);else{Tt.sort((q,gt)=>q.start-gt.start);let Dt=0;for(let q=1;q<Tt.length;q++){let gt=Tt[Dt],dt=Tt[q],Ht=gt.start+gt.count,Nt=xt(dt.start,R.width,4),zt=xt(gt.start,R.width,4);dt.start<=Ht+1&&Nt===zt&&xt(dt.start+dt.count-1,R.width,4)===Nt?gt.count=Math.max(gt.count,dt.start+dt.count-gt.start):(++Dt,Tt[Dt]=dt)}Tt.length=Dt+1;let ft=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let q=0,gt=Tt.length;q<gt;q++){let dt=Tt[q],Ht=Math.floor(dt.start/4),Nt=Math.ceil(dt.count/4),zt=Ht%R.width,fe=Math.floor(Ht/R.width),Ue=Nt,Ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(n.UNPACK_SKIP_ROWS,fe),e.texSubImage2D(n.TEXTURE_2D,0,zt,fe,Ue,Ct,st,G,R.data)}z.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ft),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function Pt(z,R,st){let G=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(G=n.TEXTURE_3D);let tt=Ce(z,R),Tt=R.source;e.bindTexture(G,z.__webglTexture,n.TEXTURE0+st);let Dt=i.get(Tt);if(Tt.version!==Dt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ct=$e.getPrimaries($e.workingColorSpace),de=R.colorSpace===ss?null:$e.getPrimaries(R.colorSpace),Ne=R.colorSpace===ss||Ct===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let pt=_(R.image,!1,r.maxTextureSize);pt=re(R,pt);let Lt=s.convert(R.format,R.colorSpace),q=s.convert(R.type),gt=w(R.internalFormat,Lt,q,R.normalized,R.colorSpace,R.isVideoTexture);be(G,R);let dt,Ht=R.mipmaps,Nt=R.isVideoTexture!==!0,zt=Dt.__version===void 0||tt===!0,fe=Tt.dataReady,Ue=b(R,pt);if(R.isDepthTexture)gt=g(R.format===rs,R.type),zt&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,gt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,gt,pt.width,pt.height,0,Lt,q,null));else if(R.isDataTexture)if(Ht.length>0){Nt&&zt&&e.texStorage2D(n.TEXTURE_2D,Ue,gt,Ht[0].width,Ht[0].height);for(let Ct=0,de=Ht.length;Ct<de;Ct++)dt=Ht[Ct],Nt?fe&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Lt,q,dt.data):e.texImage2D(n.TEXTURE_2D,Ct,gt,dt.width,dt.height,0,Lt,q,dt.data);R.generateMipmaps=!1}else Nt?(zt&&e.texStorage2D(n.TEXTURE_2D,Ue,gt,pt.width,pt.height),fe&&It(R,pt,Lt,q)):e.texImage2D(n.TEXTURE_2D,0,gt,pt.width,pt.height,0,Lt,q,pt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Nt&&zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,gt,Ht[0].width,Ht[0].height,pt.depth);for(let Ct=0,de=Ht.length;Ct<de;Ct++)if(dt=Ht[Ct],R.format!==hr)if(Lt!==null)if(Nt){if(fe)if(R.layerUpdates.size>0){let Ne=wd(dt.width,dt.height,R.format,R.type);for(let Vt of R.layerUpdates){let Fe=dt.data.subarray(Vt*Ne/dt.data.BYTES_PER_ELEMENT,(Vt+1)*Ne/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,Vt,dt.width,dt.height,1,Lt,Fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,dt.width,dt.height,pt.depth,Lt,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ct,gt,dt.width,dt.height,pt.depth,0,dt.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?fe&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,dt.width,dt.height,pt.depth,Lt,q,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ct,gt,dt.width,dt.height,pt.depth,0,Lt,q,dt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Nt&&zt&&e.texStorage2D(n.TEXTURE_2D,Ue,gt,Ht[0].width,Ht[0].height);for(let Ct=0,de=Ht.length;Ct<de;Ct++)dt=Ht[Ct],R.format!==hr?Lt!==null?Nt?fe&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Lt,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ct,gt,dt.width,dt.height,0,dt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?fe&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,dt.width,dt.height,Lt,q,dt.data):e.texImage2D(n.TEXTURE_2D,Ct,gt,dt.width,dt.height,0,Lt,q,dt.data)}else if(R.isDataArrayTexture)if(Nt){if(zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,gt,pt.width,pt.height,pt.depth),fe)if(R.layerUpdates.size>0){let Ct=wd(pt.width,pt.height,R.format,R.type);for(let de of R.layerUpdates){let Ne=pt.data.subarray(de*Ct/pt.data.BYTES_PER_ELEMENT,(de+1)*Ct/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,pt.width,pt.height,1,Lt,q,Ne)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Lt,q,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,gt,pt.width,pt.height,pt.depth,0,Lt,q,pt.data);else if(R.isData3DTexture)Nt?(zt&&e.texStorage3D(n.TEXTURE_3D,Ue,gt,pt.width,pt.height,pt.depth),fe&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Lt,q,pt.data)):e.texImage3D(n.TEXTURE_3D,0,gt,pt.width,pt.height,pt.depth,0,Lt,q,pt.data);else if(R.isFramebufferTexture){if(zt)if(Nt)e.texStorage2D(n.TEXTURE_2D,Ue,gt,pt.width,pt.height);else{let Ct=pt.width,de=pt.height;for(let Ne=0;Ne<Ue;Ne++)e.texImage2D(n.TEXTURE_2D,Ne,gt,Ct,de,0,Lt,q,null),Ct>>=1,de>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let Ct=n.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),pt.parentNode!==Ct){Ct.appendChild(pt),d.add(R),Ct.onpaint=de=>{let Ne=de.changedElements;for(let Vt of d)Ne.includes(Vt.image)&&(Vt.needsUpdate=!0)},Ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,pt);else{let Ne=n.RGBA,Vt=n.RGBA,Fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,Vt,Fe,pt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Nt&&zt){let Ct=_e(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Ue,gt,Ct.width,Ct.height)}for(let Ct=0,de=Ht.length;Ct<de;Ct++)dt=Ht[Ct],Nt?fe&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,Lt,q,dt):e.texImage2D(n.TEXTURE_2D,Ct,gt,Lt,q,dt);R.generateMipmaps=!1}else if(Nt){if(zt){let Ct=_e(pt);e.texStorage2D(n.TEXTURE_2D,Ue,gt,Ct.width,Ct.height)}fe&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,q,pt)}else e.texImage2D(n.TEXTURE_2D,0,gt,Lt,q,pt);A(R)&&R.mipmapsAutoUpdate===!0&&S(G),Dt.__version=Tt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Zt(z,R,st){if(R.image.length!==6)return;let G=Ce(z,R),tt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+st);let Tt=i.get(tt);if(tt.version!==Tt.__version||G===!0){e.activeTexture(n.TEXTURE0+st);let Dt=$e.getPrimaries($e.workingColorSpace),ft=R.colorSpace===ss?null:$e.getPrimaries(R.colorSpace),pt=R.colorSpace===ss||Dt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Lt=R.isCompressedTexture||R.image[0].isCompressedTexture,q=R.image[0]&&R.image[0].isDataTexture,gt=[];for(let Vt=0;Vt<6;Vt++)!Lt&&!q?gt[Vt]=_(R.image[Vt],!0,r.maxCubemapSize):gt[Vt]=q?R.image[Vt].image:R.image[Vt],gt[Vt]=re(R,gt[Vt]);let dt=gt[0],Ht=s.convert(R.format,R.colorSpace),Nt=s.convert(R.type),zt=w(R.internalFormat,Ht,Nt,R.normalized,R.colorSpace),fe=R.isVideoTexture!==!0,Ue=Tt.__version===void 0||G===!0,Ct=tt.dataReady,de=b(R,dt);be(n.TEXTURE_CUBE_MAP,R);let Ne;if(R.isDepthTexture){if(zt=g(R.format===rs,R.type),Ue)if(fe)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,zt,dt.width,dt.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,dt.width,dt.height,0,Ht,Nt,null)}else if(Lt){fe&&Ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,de,zt,dt.width,dt.height);for(let Vt=0;Vt<6;Vt++){Ne=gt[Vt].mipmaps;for(let Fe=0;Fe<Ne.length;Fe++){let Wn=Ne[Fe];R.format!==hr?Ht!==null?fe?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,0,0,Wn.width,Wn.height,Ht,Wn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,zt,Wn.width,Wn.height,0,Wn.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,0,0,Wn.width,Wn.height,Ht,Nt,Wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,zt,Wn.width,Wn.height,0,Ht,Nt,Wn.data)}}}else{if(Ne=R.mipmaps,fe&&Ue){Ne.length>0&&de++;let Vt=_e(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,de,zt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(q){fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,gt[Vt].width,gt[Vt].height,Ht,Nt,gt[Vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,gt[Vt].width,gt[Vt].height,0,Ht,Nt,gt[Vt].data);for(let Fe=0;Fe<Ne.length;Fe++){let Zi=Ne[Fe].image[Vt].image;fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,0,0,Zi.width,Zi.height,Ht,Nt,Zi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,zt,Zi.width,Zi.height,0,Ht,Nt,Zi.data)}}else{fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Ht,Nt,gt[Vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,Ht,Nt,gt[Vt]);for(let Fe=0;Fe<Ne.length;Fe++){let Wn=Ne[Fe];fe?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,0,0,Ht,Nt,Wn.image[Vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,zt,Ht,Nt,Wn.image[Vt])}}}A(R)&&R.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Tt.__version=tt.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Ut(z,R,st,G,tt,Tt){let Dt=s.convert(st.format,st.colorSpace),ft=s.convert(st.type),pt=w(st.internalFormat,Dt,ft,st.normalized,st.colorSpace),Lt=i.get(R),q=i.get(st);if(q.__renderTarget=R,!Lt.__hasExternalTextures){let gt=Math.max(1,R.width>>Tt),dt=Math.max(1,R.height>>Tt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Tt,pt,gt,dt,R.depth,0,Dt,ft,null):e.texImage2D(tt,Tt,pt,gt,dt,0,Dt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),kt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,tt,q.__webglTexture,0,we(R)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,tt,q.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(z,R,st){if(n.bindRenderbuffer(n.RENDERBUFFER,z),R.depthBuffer){let G=R.depthTexture,tt=G&&G.isDepthTexture?G.type:null,Tt=g(R.stencilBuffer,tt),Dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;kt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(R),Tt,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(R),Tt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,z)}else{let G=R.textures;for(let tt=0;tt<G.length;tt++){let Tt=G[tt],Dt=s.convert(Tt.format,Tt.colorSpace),ft=s.convert(Tt.type),pt=w(Tt.internalFormat,Dt,ft,Tt.normalized,Tt.colorSpace);kt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(R),pt,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(R),pt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,pt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(z,R,st){let G=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(R.depthTexture);tt.__renderTarget=R;let Tt=G?R.depthTexture.image[0]:R.depthTexture.image;(!tt.__webglTexture||Tt.width!==R.width||Tt.height!==R.height)&&(Tt.width=R.width,Tt.height=R.height,R.depthTexture.needsUpdate=!0),G?vt(R.depthTexture,0):yt(R.depthTexture,0);let Dt=tt.__webglTexture,ft=we(R),pt=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,Lt=R.depthTexture.format===rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===jr)kt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,pt,Dt,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,pt,Dt,0);else if(R.depthTexture.format===rs)kt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,pt,Dt,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,pt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(z){let R=i.get(z),st=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let G=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),G){let tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,G.removeEventListener("dispose",tt)};G.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=G}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(st)for(let G=0;G<6;G++)jt(R.__webglFramebuffer[G],z,G);else z.texture.mipmaps.length>0?jt(R.__webglFramebuffer[0],z,0):jt(R.__webglFramebuffer,z,0);else if(st){R.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[G]),R.__webglDepthbuffer[G]===void 0)R.__webglDepthbuffer[G]=n.createRenderbuffer(),me(R.__webglDepthbuffer[G],z,!1);else{let tt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=R.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Tt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),me(R.__webglDepthbuffer,z,!1);else{let tt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(z,R,st){let G=i.get(z);R!==void 0&&Ut(G.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&ge(z)}function Qt(z){let R=z.texture,st=i.get(z),G=i.get(R);z.addEventListener("dispose",C),B(z);let tt=z.textures,Tt=z.isWebGLCubeRenderTarget===!0,Dt=tt.length>1;if(Dt||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=R.version,a.memory.textures++),Tt){st.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(R.mipmaps.length>0){st.__webglFramebuffer[ft]=[];for(let pt=0;pt<R.mipmaps.length;pt++)st.__webglFramebuffer[ft][pt]=n.createFramebuffer()}else st.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(R.mipmaps.length>0){st.__webglFramebuffer=[];for(let ft=0;ft<R.mipmaps.length;ft++)st.__webglFramebuffer[ft]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let ft=0,pt=tt.length;ft<pt;ft++){let Lt=i.get(tt[ft]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(z.samples>0&&kt(z)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){let pt=tt[ft];st.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[ft]);let Lt=s.convert(pt.format,pt.colorSpace),q=s.convert(pt.type),gt=w(pt.internalFormat,Lt,q,pt.normalized,pt.colorSpace,z.isXRRenderTarget===!0),dt=we(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,gt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,st.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),me(st.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),be(n.TEXTURE_CUBE_MAP,R);for(let ft=0;ft<6;ft++)if(R.mipmaps.length>0)for(let pt=0;pt<R.mipmaps.length;pt++)Ut(st.__webglFramebuffer[ft][pt],z,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,pt);else Ut(st.__webglFramebuffer[ft],z,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);A(R)?S(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let ft=0,pt=tt.length;ft<pt;ft++){let Lt=tt[ft],q=i.get(Lt),gt=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(gt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),be(gt,Lt),Ut(st.__webglFramebuffer,z,Lt,n.COLOR_ATTACHMENT0+ft,gt,0),A(Lt)&&S(gt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ft=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,G.__webglTexture),be(ft,R),R.mipmaps.length>0)for(let pt=0;pt<R.mipmaps.length;pt++)Ut(st.__webglFramebuffer[pt],z,R,n.COLOR_ATTACHMENT0,ft,pt);else Ut(st.__webglFramebuffer,z,R,n.COLOR_ATTACHMENT0,ft,0);A(R)?S(ft):R.mipmaps.length>0&&n.texParameteri(ft,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&ge(z)}function J(z){let R=z.textures;for(let st=0,G=R.length;st<G;st++){let tt=R[st];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let Tt=P(z),Dt=i.get(tt).__webglTexture;e.bindTexture(Tt,Dt),S(Tt),e.unbindTexture()}}}let Ot=[];function $t(z){if(z.samples>0){if(kt(z)===!1){let R=z.textures,st=z.width,G=z.height,tt=n.COLOR_BUFFER_BIT,Tt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(z),ft=R.length>1;if(ft)for(let Lt=0;Lt<R.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Lt=0;Lt<R.length;Lt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let q=i.get(R[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,st,G,0,0,st,G,tt,n.NEAREST),l===!0&&(Ot.length=0,Ot.push(n.COLOR_ATTACHMENT0+Lt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Ot.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Lt=0;Lt<R.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let q=i.get(R[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let R=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function we(z){return Math.min(r.maxSamples,z.samples)}function kt(z){let R=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function sn(z){let R=a.render.frame;u.get(z)!==R&&(u.set(z,R),z.update())}function re(z,R){let st=z.colorSpace,G=z.format,tt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||st!==Ho&&st!==ss&&($e.getTransfer(st)===un?(G!==hr||tt!==Di)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ee("WebGLTextures: Unsupported texture color space:",st)),R}function _e(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=nt,this.getTextureUnits=ut,this.setTextureUnits=Rt,this.setTexture2D=yt,this.setTexture2DArray=St,this.setTexture3D=wt,this.setTextureCube=vt,this.rebindTextures=xe,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=kt,this.dispose=K}function LS(n,t){function e(i,r=ss){let s,a=$e.getTransfer(r);if(i===Di)return n.UNSIGNED_BYTE;if(i===Ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===md)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fd)return n.BYTE;if(i===dd)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===wu)return n.INT;if(i===cr)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===ur)return n.HALF_FLOAT;if(i===gd)return n.ALPHA;if(i===xd)return n.RGB;if(i===hr)return n.RGBA;if(i===jr)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===Iu)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===ku)return n.RG_INTEGER;if(i===Du)return n.RGBA_INTEGER;if(i===yl||i===vl||i===_l||i===Ml)if(a===un)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===yl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===yl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lu||i===Nu||i===Uu||i===zu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fu||i===Bu||i===Ou||i===Hu||i===Gu||i===Sl||i===Vu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fu||i===Bu)return a===un?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ou)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hu)return s.COMPRESSED_R11_EAC;if(i===Gu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Sl)return s.COMPRESSED_RG11_EAC;if(i===Vu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wu||i===Xu||i===Yu||i===Ku||i===Zu||i===qu||i===Ju||i===$u||i===ju||i===Qu||i===th||i===eh||i===nh||i===ih)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wu)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xu)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yu)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ku)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zu)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qu)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ju)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ju)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qu)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ih)return a===un?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rh||i===sh||i===ah)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===rh)return a===un?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===lh||i===bl||i===ch)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===oh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var NS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,US=`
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

}`,Hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ir({vertexShader:NS,fragmentShader:US,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends Tr{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,y=typeof XRWebGLBinding<"u",x=new Hd,m={},_=e.getContextAttributes(),A=null,S=null,P=[],w=[],g=new Et,b=null,B=null,L=new Gn;L.viewport=new Rn;let V=new Gn;V.viewport=new Rn;let C=[L,V],F=new Mu,D=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let yt=P[lt];return yt===void 0&&(yt=new Va,P[lt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(lt){let yt=P[lt];return yt===void 0&&(yt=new Va,P[lt]=yt),yt.getGripSpace()},this.getHand=function(lt){let yt=P[lt];return yt===void 0&&(yt=new Va,P[lt]=yt),yt.getHandSpace()};function Z(lt){let yt=w.indexOf(lt.inputSource);if(yt===-1)return;let St=P[yt];St!==void 0&&(St.update(lt.inputSource,lt.frame,c||a),St.dispatchEvent({type:lt.type,data:lt.inputSource}))}function N(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",O);for(let lt=0;lt<P.length;lt++){let yt=w[lt];yt!==null&&(w[lt]=null,P[lt].disconnect(yt))}D=null,K=null,x.reset();for(let lt in m)delete m[lt];if(t.setRenderTarget(A),h=null,f=null,d=null,r=null,S=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),B!==null){let lt=B.camera;lt.fov=B.fov,lt.zoom=B.zoom,lt.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){s=lt,i.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,i.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(lt){if(r=lt,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",N),r.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,wt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?rs:jr,wt=_.stencil?sa:cr);let _t={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(_t),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new bi(f.textureWidth,f.textureHeight,{format:hr,type:Di,depthTexture:new ts(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new bi(h.framebufferWidth,h.framebufferHeight,{format:hr,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(lt){for(let yt=0;yt<lt.removed.length;yt++){let St=lt.removed[yt],wt=w.indexOf(St);wt>=0&&(w[wt]=null,P[wt].disconnect(St))}for(let yt=0;yt<lt.added.length;yt++){let St=lt.added[yt],wt=w.indexOf(St);if(wt===-1){for(let _t=0;_t<P.length;_t++)if(_t>=w.length){w.push(St),wt=_t;break}else if(w[_t]===null){w[_t]=St,wt=_t;break}if(wt===-1)break}let vt=P[wt];vt&&vt.connect(St)}}function Y(lt,yt){yt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(yt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(r===null)return;let yt=lt.near,St=lt.far;x.texture!==null&&(x.depthNear>0&&(yt=x.depthNear),x.depthFar>0&&(St=x.depthFar)),F.near=V.near=L.near=yt,F.far=V.far=L.far=St,(D!==F.near||K!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,K=F.far),F.layers.mask=lt.layers.mask|6,L.layers.mask=F.layers.mask&-5,V.layers.mask=F.layers.mask&-3;let wt=lt.parent,vt=F.cameras;Y(F,wt);for(let _t=0;_t<vt.length;_t++)Y(vt[_t],wt);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&lt.isPerspectiveCamera&&(B={camera:lt,fov:lt.fov,zoom:lt.zoom}),nt(lt,F,wt)};function nt(lt,yt,St){St===null?lt.matrix.copy(yt.matrixWorld):(lt.matrix.copy(St.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(yt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(yt.projectionMatrix),lt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=$c*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(lt){l=lt,f!==null&&(f.fixedFoveation=lt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=lt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(lt){return m[lt]};let ut=null;function Rt(lt,yt){if(u=yt.getViewerPose(c||a),p=yt,u!==null){let St=u.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let wt=!1;St.length!==F.cameras.length&&(F.cameras.length=0,wt=!0);for(let ue=0;ue<St.length;ue++){let be=St[ue],Ce=null;if(h!==null)Ce=h.getViewport(be);else{let It=d.getViewSubImage(f,be);Ce=It.viewport,ue===0&&(t.setRenderTargetTextures(S,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(S))}let xt=C[ue];xt===void 0&&(xt=new Gn,xt.layers.enable(ue),xt.viewport=new Rn,C[ue]=xt),xt.matrix.fromArray(be.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(be.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ue===0&&(F.matrix.copy(xt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),wt===!0&&F.cameras.push(xt)}let vt=r.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ue=d.getDepthInformation(St[0]);ue&&ue.isValid&&ue.texture&&x.init(ue,r.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let ue=0;ue<St.length;ue++){let be=St[ue].camera;if(be){let Ce=m[be];Ce||(Ce=new Qo,m[be]=Ce);let xt=d.getCameraImage(be);Ce.sourceTexture=xt}}}}for(let St=0;St<P.length;St++){let wt=w[St],vt=P[St];wt!==null&&vt!==void 0&&vt.update(wt,yt,c||a)}ut&&ut(lt,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}let te=new zm;te.setAnimationLoop(Rt),this.setAnimationLoop=function(lt){ut=lt},this.dispose=function(){}}},zS=new en,Km=new Pe;Km.set(-1,0,0,0,1,0,0,0,1);function FS(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Ed(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function r(x,m,_,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(x,m):m.isMeshLambertMaterial?(s(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(x,m),d(x,m)):m.isMeshPhongMaterial?(s(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(x,m),f(x,m),m.isMeshPhysicalMaterial&&h(x,m,S)):m.isMeshMatcapMaterial?(s(x,m),p(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),y(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,_,A):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===jn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===jn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),A=_.envMap,S=_.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(zS.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Km),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,A){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=A*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function h(x,m,_){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function y(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function BS(n,t,e,i){let r={},s={};function a(_,A){let S=A.program;i.uniformBlockBinding(_,S,r[_.id])}function o(_,A){let S=r[_.id];S===void 0&&(p(_),S=l(_),r[_.id]=S,_.addEventListener("dispose",x));let P=A.program;i.updateUBOMapping(_,P);let w=t.render.frame;s[_.id]!==w&&(c(_),s[_.id]=w)}function l(_){let A=n.createBuffer(),S=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,P),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=r[_.id],S=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let w=0,g=S.length;w<g;w++){let b=S[w];if(Array.isArray(b))for(let B=0,L=b.length;B<L;B++)u(b[B],w,B,P);else u(b,w,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,A,S,P){if(f(_,A,S,P)===!0){let w=_.__offset,g=_.value;if(Array.isArray(g)){let b=0;for(let B=0;B<g.length;B++){let L=g[B],V=y(L,!0);d(L,_.__data,b),b+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function d(_,A,S){typeof _=="number"||typeof _=="boolean"?A[S]=_:_.isMatrix3?(A[S]=_.elements[0],A[S+1]=_.elements[1],A[S+2]=_.elements[2],A[S+3]=0,A[S+4]=_.elements[3],A[S+5]=_.elements[4],A[S+6]=_.elements[5],A[S+7]=0,A[S+8]=_.elements[6],A[S+9]=_.elements[7],A[S+10]=_.elements[8],A[S+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-S),S):_.toArray(A,S)}function f(_,A,S,P){let w=_.value,g=A+"_"+S;if(Array.isArray(w)){P[g]===void 0&&(P[g]=[]);let b=P[g],B=!1;for(let L=0;L<w.length;L++)h(w[L],b,L)===!0&&(B=!0);return B}return h(w,P,g)}function h(_,A,S){if(A[S]===void 0)return typeof _=="number"||typeof _=="boolean"?A[S]=_:ArrayBuffer.isView(_)?A[S]=_.slice():A[S]=_.clone(),!0;{let P=A[S];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return A[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function p(_){let A=_.uniforms,S=0,P=16;for(let g=0,b=A.length;g<b;g++){let B=Array.isArray(A[g])?A[g]:[A[g]];for(let L=0,V=B.length;L<V;L++){let C=B[L],F=Array.isArray(C.value)?C.value:[C.value],D=Array.isArray(A[g])||Array.isArray(C.value),K=S;for(let N=0,O=F.length;N<O;N++){let Y=F[N],nt=y(Y,D),ut=S%P,Rt=ut%nt.boundary,te=ut+Rt;S+=Rt,te!==0&&P-te<nt.storage&&(S+=P-te),N===0&&(K=S),S+=nt.storage}let Z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new Z((S-K)/Float32Array.BYTES_PER_ELEMENT),C.__offset=K}}let w=S%P;return w>0&&(S+=P-w),_.__size=S,_.__cache={},this}function y(_,A){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(_){let A=_.target;A.removeEventListener("dispose",x),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var OS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kr=null;function HS(){return kr===null&&(kr=new qo(OS,16,16,Rs,ur),kr.name="DFG_LUT",kr.minFilter=Mi,kr.magFilter=Mi,kr.wrapS=Er,kr.wrapT=Er,kr.generateMipmaps=!1,kr.needsUpdate=!0),kr}var dh=class{constructor(t={}){let{canvas:e=tm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Di}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=h,x=new Set([Du,ku,Pu]),m=new Set([Di,cr,eo,sa,Ru,Cu]),_=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},P=null,w=null,g=[],b=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,V=!1,C=null,F=null,D=null,K=null;this._outputColorSpace=ui;let Z=0,N=0,O=null,Y=-1,nt=null,ut=new Rn,Rt=new Rn,te=null,lt=new ee(0),yt=0,St=e.width,wt=e.height,vt=1,_t=null,Bt=null,ue=new Rn(0,0,St,wt),be=new Rn(0,0,St,wt),Ce=!1,xt=new _s,It=new eu,Pt=!1,Zt=!1,Ut=new en,me=new $,jt=new Rn,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Qt(){return O===null?vt:1}let J=i;function Ot(I,j){return e.getContext(I,j)}let $t,we,kt,sn,re,_e,z,R,st,G,tt,Tt,Dt,ft,pt,Lt,q,gt,dt,Ht,Nt,zt,fe;try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Ne,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),J===null){let j="webgl2";if(J=Ot(j,I),J===null)throw Ot(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(I){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),Ee("WebGLRenderer: "+I.message),I}function Ue(){$t=new j_(J),$t.init(),Nt=new LS(J,$t),we=new H_(J,$t,t,Nt),kt=new kS(J,$t),we.reversedDepthBuffer&&f&&kt.buffers.depth.setReversed(!0),F=J.createFramebuffer(),D=J.createFramebuffer(),K=J.createFramebuffer(),sn=new eM(J),re=new yS,_e=new DS(J,$t,kt,re,we,Nt,sn),z=new $_(L),R=new i1(J),zt=new B_(J,R),st=new Q_(J,R,sn,zt),G=new iM(J,st,R,zt,sn),gt=new nM(J,we,_e),pt=new G_(re),tt=new xS(L,z,$t,we,zt,pt),Tt=new FS(L,re),Dt=new _S,ft=new AS($t),q=new F_(L,z,kt,G,p,l),Lt=new PS(L,G,we),fe=new BS(J,sn,we,kt),dt=new O_(J,$t,sn),Ht=new tM(J,$t,sn),sn.programs=tt.programs,L.capabilities=we,L.extensions=$t,L.properties=re,L.renderLists=Dt,L.shadowMap=Lt,L.state=kt,L.info=sn}y!==Di&&(B=new sM(y,e.width,e.height,o,r,s));let Ct=new Gd(L,J);this.xr=Ct,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let I=$t.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=$t.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(I){I!==void 0&&(vt=I,this.setSize(St,wt,!1))},this.getSize=function(I){return I.set(St,wt)},this.setSize=function(I,j,ct=!0){if(Ct.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}St=I,wt=j,e.width=Math.floor(I*vt),e.height=Math.floor(j*vt),ct===!0&&(e.style.width=I+"px",e.style.height=j+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(St*vt,wt*vt).floor()},this.setDrawingBufferSize=function(I,j,ct){St=I,wt=j,vt=ct,e.width=Math.floor(I*ct),e.height=Math.floor(j*ct),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(y===Di){Ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ut)},this.getViewport=function(I){return I.copy(ue)},this.setViewport=function(I,j,ct,at){I.isVector4?ue.set(I.x,I.y,I.z,I.w):ue.set(I,j,ct,at),kt.viewport(ut.copy(ue).multiplyScalar(Qt()).round())},this.getScissor=function(I){return I.copy(be)},this.setScissor=function(I,j,ct,at){I.isVector4?be.set(I.x,I.y,I.z,I.w):be.set(I,j,ct,at),kt.scissor(Rt.copy(be).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(I){kt.setScissorTest(Ce=I)},this.setOpaqueSort=function(I){_t=I},this.setTransparentSort=function(I){Bt=I},this.getClearColor=function(I){return I.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,ct=!0){let at=0;if(I){let ot=!1;if(O!==null){let Xt=O.texture.format;ot=x.has(Xt)}if(ot){let Xt=O.texture.type,ie=m.has(Xt),Wt=q.getClearColor(),qt=q.getClearAlpha(),ce=Wt.r,Ie=Wt.g,Ge=Wt.b;ie?(_[0]=ce,_[1]=Ie,_[2]=Ge,_[3]=qt,J.clearBufferuiv(J.COLOR,0,_)):(A[0]=ce,A[1]=Ie,A[2]=Ge,A[3]=qt,J.clearBufferiv(J.COLOR,0,A))}else at|=J.COLOR_BUFFER_BIT}j&&(at|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(at|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&J.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),q.dispose(),Dt.dispose(),ft.dispose(),_e.dispose(),re.dispose(),z.dispose(),G.dispose(),st.dispose(),zt.dispose(),fe.dispose(),tt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",nc),Ct.removeEventListener("sessionend",ic),Or.stop()};function de(I){I.preventDefault(),Wo("WebGLRenderer: Context Lost."),V=!0}function Ne(){Wo("WebGLRenderer: Context Restored."),V=!1;let I=sn.autoReset,j=Lt.enabled,ct=Lt.autoUpdate,at=Lt.needsUpdate,ot=Lt.type;Ue(),sn.autoReset=I,Lt.enabled=j,Lt.autoUpdate=ct,Lt.needsUpdate=at,Lt.type=ot}function Vt(I){Ee("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Fe(I){let j=I.target;j.removeEventListener("dispose",Fe),Wn(j)}function Wn(I){Zi(I),re.remove(I)}function Zi(I){let j=re.get(I).programs;j!==void 0&&(j.forEach(function(ct){tt.releaseProgram(ct)}),I.isShaderMaterial&&tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ct,at,ot,Xt){j===null&&(j=ge);let ie=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Wt=rf(I,j,ct,at,ot);kt.setMaterial(at,ie);let qt=ct.index,ce=1;if(at.wireframe===!0){if(qt=st.getWireframeAttribute(ct),qt===void 0)return;ce=2}let Ie=ct.drawRange,Ge=ct.attributes.position,ae=Ie.start*ce,Ye=(Ie.start+Ie.count)*ce;Xt!==null&&(ae=Math.max(ae,Xt.start*ce),Ye=Math.min(Ye,(Xt.start+Xt.count)*ce)),qt!==null?(ae=Math.max(ae,0),Ye=Math.min(Ye,qt.count)):Ge!=null&&(ae=Math.max(ae,0),Ye=Math.min(Ye,Ge.count));let zn=Ye-ae;if(zn<0||zn===1/0)return;zt.setup(ot,at,Wt,ct,qt);let pn,dn=dt;if(qt!==null&&(pn=R.get(qt),dn=Ht,dn.setIndex(pn)),ot.isMesh)at.wireframe===!0?(kt.setLineWidth(at.wireframeLinewidth*Qt()),dn.setMode(J.LINES)):dn.setMode(J.TRIANGLES);else if(ot.isLine){let bn=at.linewidth;bn===void 0&&(bn=1),kt.setLineWidth(bn*Qt()),ot.isLineSegments?dn.setMode(J.LINES):ot.isLineLoop?dn.setMode(J.LINE_LOOP):dn.setMode(J.LINE_STRIP)}else ot.isPoints?dn.setMode(J.POINTS):ot.isSprite&&dn.setMode(J.TRIANGLES);if(ot.isBatchedMesh)if($t.get("WEBGL_multi_draw"))dn.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let bn=ot._multiDrawStarts,oe=ot._multiDrawCounts,ci=ot._multiDrawCount,an=qt?R.get(qt).bytesPerElement:1,Hr=re.get(at).currentProgram.getUniforms();for(let Zn=0;Zn<ci;Zn++)Hr.setValue(J,"_gl_DrawID",Zn),dn.render(bn[Zn]/an,oe[Zn])}else if(ot.isInstancedMesh)dn.renderInstances(ae,zn,ot.count);else if(ct.isInstancedBufferGeometry){let bn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,oe=Math.min(ct.instanceCount,bn);dn.renderInstances(ae,zn,oe)}else dn.render(ae,zn)};function ec(I,j,ct,at){C!==null&&I.isNodeMaterial&&C.setObject(at,I),Pt===!0&&pt.setState(I,ct,!1),I.transparent===!0&&I.side===hi&&I.forceSinglePass===!1?(I.side=jn,I.needsUpdate=!0,Gs(I,j,at),I.side=ws,I.needsUpdate=!0,Gs(I,j,at),I.side=hi):Gs(I,j,at)}this.compile=function(I,j,ct=null){ct===null&&(ct=I),C!==null&&C.renderStart(I,j,ct),w=ft.get(ct),w.init(j),b.push(w),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(w.pushLight(ot),ot.castShadow&&w.pushShadow(ot))}),I!==ct&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(w.pushLight(ot),ot.castShadow&&w.pushShadow(ot))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Zt=this.localClippingEnabled,Pt=pt.init(this.clippingPlanes,Zt),Pt===!0&&pt.setGlobalState(this.clippingPlanes,j),C!==null&&Lt.render(w.state.shadowsArray,ct,j);let at=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Xt=ot.material;if(Xt)if(Array.isArray(Xt))for(let ie=0;ie<Xt.length;ie++){let Wt=Xt[ie];ec(Wt,ct,j,ot),at.add(Wt)}else ec(Xt,ct,j,ot),at.add(Xt)}),w=b.pop(),C!==null&&C.renderEnd(),at},this.compileAsync=function(I,j,ct=null){let at=this.compile(I,j,ct);return new Promise(ot=>{function Xt(){if(at.forEach(function(ie){let qt=re.get(ie).currentProgram;(qt===void 0||qt.isReady())&&at.delete(ie)}),at.size===0){ot(I);return}setTimeout(Xt,10)}$t.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let Mo=null;function tf(I){Mo&&Mo(I)}function nc(){Or.stop()}function ic(){Or.start()}let Or=new zm;Or.setAnimationLoop(tf),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(I){Mo=I,Ct.setAnimationLoop(I),I===null?Or.stop():Or.start()},Ct.addEventListener("sessionstart",nc),Ct.addEventListener("sessionend",ic),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){Ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;C!==null&&C.renderStart(I,j);let ct=Ct.enabled===!0&&Ct.isPresenting===!0,at=B!==null&&(O===null||ct)&&B.begin(L,O);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(j),j=Ct.getCamera()),I.isScene===!0&&I.onBeforeRender(L,I,j,O),w=ft.get(I,b.length),w.init(j),w.state.textureUnits=_e.getTextureUnits(),b.push(w),Ut.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?It.setFromArrayCamera(j):xt.setFromProjectionMatrix(Ut,$i,j.reversedDepth),Zt=this.localClippingEnabled,Pt=pt.init(this.clippingPlanes,Zt),P=Dt.get(I,g.length),P.init(),g.push(P),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let ie=L.xr.getDepthSensingMesh();ie!==null&&pa(ie,j,-1/0,L.sortObjects)}pa(I,j,0,L.sortObjects),P.finish(),C!==null&&C.updateLights(w.state.lightsArray),L.sortObjects===!0&&P.sort(_t,Bt),xe=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,xe&&q.addToRenderList(P,I),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&pt.beginShadows();let ot=w.state.shadowsArray;if(Lt.render(ot,I,j),Pt===!0&&pt.endShadows(),(at&&B.hasRenderPass())===!1){let ie=P.opaque,Wt=P.transmissive;if(w.setupLights(),j.isArrayCamera){let qt=j.cameras;if(Wt.length>0)for(let ce=0,Ie=qt.length;ce<Ie;ce++){let Ge=qt[ce];sc(ie,Wt,I,Ge)}xe&&q.render(I);for(let ce=0,Ie=qt.length;ce<Ie;ce++){let Ge=qt[ce];rc(P,I,Ge,Ge.viewport)}}else Wt.length>0&&sc(ie,Wt,I,j),xe&&q.render(I),rc(P,I,j)}O!==null&&N===0&&(_e.updateMultisampleRenderTarget(O),_e.updateRenderTargetMipmap(O)),at&&B.end(L),I.isScene===!0&&I.onAfterRender(L,I,j),zt.resetDefaultState(),Y=-1,nt=null,b.pop(),b.length>0?(w=b[b.length-1],_e.setTextureUnits(w.state.textureUnits),Pt===!0&&pt.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,C!==null&&C.renderEnd()};function pa(I,j,ct,at){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)w.pushLight(I),I.castShadow&&w.pushShadow(I);else if(I.isSprite){let ie=j.isArrayCamera?It:xt;if(!I.frustumCulled||I.intersectsFrustum(ie)){at&&jt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ut);let Wt=G.update(I),qt=I.material;qt.visible&&P.push(I,Wt,qt,ct,jt.z,null,j)}}else if(I.isMesh||I.isLine||I.isPoints){let ie=j.isArrayCamera?It:xt;if(!I.frustumCulled||I.intersectsFrustum(ie)){let Wt=G.update(I),qt=I.material;if(at&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),jt.copy(I.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),jt.copy(Wt.boundingSphere.center)),jt.applyMatrix4(I.matrixWorld).applyMatrix4(Ut)),Array.isArray(qt)){let ce=Wt.groups;for(let Ie=0,Ge=ce.length;Ie<Ge;Ie++){let ae=ce[Ie],Ye=qt[ae.materialIndex];Ye&&Ye.visible&&P.push(I,Wt,Ye,ct,jt.z,ae,j)}}else qt.visible&&P.push(I,Wt,qt,ct,jt.z,null,j)}}}let Xt=I.children;for(let ie=0,Wt=Xt.length;ie<Wt;ie++)pa(Xt[ie],j,ct,at)}function rc(I,j,ct,at){let{opaque:ot,transmissive:Xt,transparent:ie}=I;w.setupLightsView(ct),Pt===!0&&pt.setGlobalState(L.clippingPlanes,ct),at&&kt.viewport(ut.copy(at)),ot.length>0&&li(ot,j,ct),Xt.length>0&&li(Xt,j,ct),ie.length>0&&li(ie,j,ct),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function sc(I,j,ct,at){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[at.id]===void 0){let ae=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[at.id]=new bi(1,1,{generateMipmaps:!0,type:ae?ur:Di,minFilter:is,samples:Math.max(4,we.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let Xt=w.state.transmissionRenderTarget[at.id],ie=at.viewport||ut;Xt.setSize(ie.z*L.transmissionResolutionScale,ie.w*L.transmissionResolutionScale);let Wt=L.getRenderTarget(),qt=L.getActiveCubeFace(),ce=L.getActiveMipmapLevel();L.setRenderTarget(Xt),L.getClearColor(lt),yt=L.getClearAlpha(),yt<1&&L.setClearColor(16777215,.5),L.clear(),xe&&q.render(ct);let Ie=L.toneMapping;L.toneMapping=Pr;let Ge=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),w.setupLightsView(at),Pt===!0&&pt.setGlobalState(L.clippingPlanes,at),li(I,ct,at),_e.updateMultisampleRenderTarget(Xt),_e.updateRenderTargetMipmap(Xt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Ye=0,zn=j.length;Ye<zn;Ye++){let pn=j[Ye],{object:dn,geometry:bn,material:oe,group:ci}=pn;if(oe.side===hi&&dn.layers.test(at.layers)){let an=oe.side;oe.side=jn,oe.needsUpdate=!0,pe(dn,ct,at,bn,oe,ci),oe.side=an,oe.needsUpdate=!0,ae=!0}}ae===!0&&(_e.updateMultisampleRenderTarget(Xt),_e.updateRenderTargetMipmap(Xt))}L.setRenderTarget(Wt,qt,ce),L.setClearColor(lt,yt),Ge!==void 0&&(at.viewport=Ge),L.toneMapping=Ie}function li(I,j,ct){let at=j.isScene===!0?j.overrideMaterial:null;for(let ot=0,Xt=I.length;ot<Xt;ot++){let ie=I[ot],{object:Wt,geometry:qt,group:ce}=ie,Ie=ie.material;Ie.allowOverride===!0&&at!==null&&(Ie=at),Wt.layers.test(ct.layers)&&pe(Wt,j,ct,qt,Ie,ce)}}function pe(I,j,ct,at,ot,Xt){C!==null&&ot.isNodeMaterial&&C.setObject(I,ot),I.onBeforeRender(L,j,ct,at,ot,Xt),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(L,j,ct,at,I,Xt),ot.transparent===!0&&ot.side===hi&&ot.forceSinglePass===!1?(ot.side=jn,ot.needsUpdate=!0,L.renderBufferDirect(ct,j,at,ot,I,Xt),ot.side=ws,ot.needsUpdate=!0,L.renderBufferDirect(ct,j,at,ot,I,Xt),ot.side=hi):L.renderBufferDirect(ct,j,at,ot,I,Xt),I.onAfterRender(L,j,ct,at,ot,Xt)}function ef(I){let j=0;for(let ct of I)ct.texture!==null&&j++;return j}function Gs(I,j,ct){j.isScene!==!0&&(j=ge);let at=re.get(I),ot=w.state.lights,Xt=w.state.shadowsArray,ie=ot.state.version,Wt=tt.getParameters(I,ot.state,Xt,j,ct,w.state.lightProbeGridArray),qt=tt.getProgramCacheKey(Wt),ce=at.programs;at.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,at.fog=j.fog;let Ie=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;at.envMap=z.get(I.envMap||at.environment,Ie),at.envMapRotation=at.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,ce===void 0&&(I.addEventListener("dispose",Fe),ce=new Map,at.programs=ce,at.programVariants=new Map);let Ge=ce.get(qt);if(Ge!==void 0){if(at.currentProgram===Ge&&at.lightsStateVersion===ie)return oc(I,Wt),Ge}else Wt.uniforms=tt.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,ct,Wt),I.onBeforeCompile(Wt,L),Ge=tt.acquireProgram(Wt,qt),ce.set(qt,Ge),at.uniforms=Wt.uniforms;let ae=at.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ae.clippingPlanes=pt.uniform),oc(I,Wt),at.needsLights=ma(I),at.lightsStateVersion=ie,at.needsLights&&(ae.ambientLightColor.value=ot.state.ambient,ae.lightProbe.value=ot.state.probe,ae.sunLights.value=ot.state.sun,ae.sunLightShadows.value=ot.state.sunShadow,ae.directionalLights.value=ot.state.directional,ae.directionalLightShadows.value=ot.state.directionalShadow,ae.spotLights.value=ot.state.spot,ae.spotLightShadows.value=ot.state.spotShadow,ae.rectAreaLights.value=ot.state.rectArea,ae.ltc_1.value=ot.state.rectAreaLTC1,ae.ltc_2.value=ot.state.rectAreaLTC2,ae.pointLights.value=ot.state.point,ae.pointLightShadows.value=ot.state.pointShadow,ae.hemisphereLights.value=ot.state.hemi,ae.sunShadowMatrix.value=ot.state.sunShadowMatrix,ae.sunShadowCascade.value=ot.state.sunShadowCascade,ae.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,ae.spotLightMatrix.value=ot.state.spotLightMatrix,ae.spotLightMap.value=ot.state.spotLightMap,ae.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.numLightProbeGrids=ef(w.state.lightProbeGridArray),at.currentProgram=Ge,at.uniformsList=null,Ge}function nf(I,j,ct,at,ot){let Xt=re.get(I),ie=Xt.currentProgram.id+","+at+","+ot,Wt=Xt.programVariants.get(ie);return Wt===void 0?(Wt=Gs(I,j,ct),Xt.programVariants.set(ie,Wt)):(Xt.currentProgram=Wt,Xt.uniformsList=null,Xt.outputColorSpace=at,Xt.toneMapping=ot),Wt}function ac(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=no.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function oc(I,j){let ct=re.get(I);ct.outputColorSpace=j.outputColorSpace,ct.batching=j.batching,ct.batchingColor=j.batchingColor,ct.instancing=j.instancing,ct.instancingColor=j.instancingColor,ct.instancingMorph=j.instancingMorph,ct.skinning=j.skinning,ct.morphTargets=j.morphTargets,ct.morphNormals=j.morphNormals,ct.morphColors=j.morphColors,ct.morphTargetsCount=j.morphTargetsCount,ct.numClippingPlanes=j.numClippingPlanes,ct.numIntersection=j.numClipIntersection,ct.vertexAlphas=j.vertexAlphas,ct.vertexTangents=j.vertexTangents,ct.toneMapping=j.toneMapping}function rf(I,j,ct,at,ot){j.isScene!==!0&&(j=ge),_e.resetTextureUnits();let Xt=j.fog,ie=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?j.environment:null,Wt=O===null?L.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$e.workingColorSpace,qt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ce=z.get(at.envMap||ie,qt),Ie=at.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Ge=!!ct.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ae=!!ct.morphAttributes.position,Ye=!!ct.morphAttributes.normal,zn=!!ct.morphAttributes.color,pn=Pr;at.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(pn=L.toneMapping);let dn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,bn=dn!==void 0?dn.length:0,oe=re.get(at),ci=w.state.lights;if(Pt===!0&&(Zt===!0||I!==nt)){let En=I===nt&&at.id===Y;pt.setState(at,I,En)}let an=!1,Hr=!1;at.version===oe.__version?oe.needsLights&&oe.lightsStateVersion!==ci.state.version||ot.isBatchedMesh&&oe.batching===!1||!ot.isBatchedMesh&&oe.batching===!0||ot.isBatchedMesh&&oe.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&oe.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&oe.instancing===!1||!ot.isInstancedMesh&&oe.instancing===!0||ot.isSkinnedMesh&&oe.skinning===!1||!ot.isSkinnedMesh&&oe.skinning===!0||ot.isInstancedMesh&&oe.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&oe.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&oe.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&oe.instancingMorph===!1&&ot.morphTexture!==null||oe.envMap!==ce||at.fog===!0&&oe.fog!==Xt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==pt.numPlanes||oe.numIntersection!==pt.numIntersection)||oe.vertexAlphas!==Ie||oe.vertexTangents!==Ge||oe.morphTargets!==ae||oe.morphNormals!==Ye||oe.morphColors!==zn||oe.morphTargetsCount!==bn||oe.numLightProbeGrids!==ef(w.state.lightProbeGridArray)?an=!0:(oe.outputColorSpace!==Wt||oe.toneMapping!==pn)&&(Hr=!0):(an=!0,oe.__version=at.version);let Zn=oe.currentProgram;(an===!0||Hr===!0)&&(Zn=Hr===!0?nf(at,j,ot,Wt,pn):Gs(at,j,ot),C&&at.isNodeMaterial&&C.onUpdateProgram(at,Zn,oe));let Ws=!1,yr=!1,Gr=!1,Je=Zn.getUniforms(),Fn=oe.uniforms;if(kt.useProgram(Zn.program)&&(Ws=!0,yr=!0,Gr=!0),at.id!==Y&&(Y=at.id,yr=!0),Ws||nt!==I){kt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Je.setValue(J,"projectionMatrix",I.projectionMatrix),Je.setValue(J,"viewMatrix",I.matrixWorldInverse);let ye=Je.map.cameraPosition;ye!==void 0&&ye.setValue(J,me.setFromMatrixPosition(I.matrixWorld)),we.logarithmicDepthBuffer&&Je.setValue(J,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Je.setValue(J,"isOrthographic",I.isOrthographicCamera===!0),nt!==I&&(nt=I,yr=!0,Gr=!0)}if(oe.needsLights&&(ci.state.sunShadowMap.length>0&&Je.setValue(J,"sunShadowMap",ci.state.sunShadowMap,_e),ci.state.directionalShadowMap.length>0&&Je.setValue(J,"directionalShadowMap",ci.state.directionalShadowMap,_e),ci.state.spotShadowMap.length>0&&Je.setValue(J,"spotShadowMap",ci.state.spotShadowMap,_e),ci.state.pointShadowMap.length>0&&Je.setValue(J,"pointShadowMap",ci.state.pointShadowMap,_e)),ot.isSkinnedMesh){Je.setOptional(J,ot,"bindMatrix"),Je.setOptional(J,ot,"bindMatrixInverse");let En=ot.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Je.setValue(J,"boneTexture",En.boneTexture,_e))}ot.isBatchedMesh&&(Je.setOptional(J,ot,"batchingTexture"),Je.setValue(J,"batchingTexture",ot._matricesTexture,_e),Je.setOptional(J,ot,"batchingIdTexture"),Je.setValue(J,"batchingIdTexture",ot._indirectTexture,_e),Je.setOptional(J,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Je.setValue(J,"batchingColorTexture",ot._colorsTexture,_e));let Hn=ct.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&gt.update(ot,ct,Zn),(yr||oe.receiveShadow!==ot.receiveShadow)&&(oe.receiveShadow=ot.receiveShadow,Je.setValue(J,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&j.environment!==null&&(Fn.envMapIntensity.value=j.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=HS()),yr){if(Je.setValue(J,"toneMappingExposure",L.toneMappingExposure),oe.needsLights&&So(Fn,Gr),Xt&&at.fog===!0&&Tt.refreshFogUniforms(Fn,Xt),Tt.refreshMaterialUniforms(Fn,at,vt,wt,w.state.transmissionRenderTarget[I.id]),oe.needsLights&&oe.numLightProbeGrids>0){let En=S,ye=0;for(let Ln of w.state.lightProbeGridArray)Ln.texture!==null&&(En.textures[ye]=Ln.texture,En.min[ye]=Ln.boundingBox.min,En.max[ye]=Ln.boundingBox.max,En.resolution[ye]=Ln.resolution,ye++);for(let Ln in En)En[Ln].length=ye;Fn.probesSH.value=En.textures,Fn.probesMin.value=En.min,Fn.probesMax.value=En.max,Fn.probesResolution.value=En.resolution}no.upload(J,ac(oe),Fn,_e)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(no.upload(J,ac(oe),Fn,_e),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Je.setValue(J,"center",ot.center),Je.setValue(J,"modelViewMatrix",ot.modelViewMatrix),Je.setValue(J,"normalMatrix",ot.normalMatrix),Je.setValue(J,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){let En=at.uniformsGroups;for(let ye=0,Ln=En.length;ye<Ln;ye++){let qi=En[ye];fe.update(qi,Zn),fe.bind(qi,Zn)}}return Zn}function So(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.sunLights.needsUpdate=j,I.sunLightShadows.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function ma(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(I,j,ct){let at=re.get(I);at.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),re.get(I.texture).__webglTexture=j,re.get(I.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ct,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let ct=re.get(I);ct.__webglFramebuffer=j,ct.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ct=0){O=I,Z=j,N=ct;let at=null,ot=!1,Xt=!1;if(I){let Wt=re.get(I);if(Wt.__useDefaultFramebuffer!==void 0){kt.bindFramebuffer(J.FRAMEBUFFER,Wt.__webglFramebuffer),ut.copy(I.viewport),Rt.copy(I.scissor),te=I.scissorTest,kt.viewport(ut),kt.scissor(Rt),kt.setScissorTest(te),Y=-1;return}else if(Wt.__webglFramebuffer===void 0)_e.setupRenderTarget(I);else if(Wt.__hasExternalTextures)_e.rebindTextures(I,re.get(I.texture).__webglTexture,re.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ie=I.depthTexture;if(Wt.__boundDepthTexture!==Ie){if(Ie!==null&&re.has(Ie)&&(I.width!==Ie.image.width||I.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(I)}}let qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Xt=!0);let ce=re.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ce[j])?at=ce[j][ct]:at=ce[j],ot=!0):I.samples>0&&_e.useMultisampledRTT(I)===!1?at=re.get(I).__webglMultisampledFramebuffer:Array.isArray(ce)?at=ce[ct]:at=ce,ut.copy(I.viewport),Rt.copy(I.scissor),te=I.scissorTest}else ut.copy(ue).multiplyScalar(vt).floor(),Rt.copy(be).multiplyScalar(vt).floor(),te=Ce;if(ct!==0&&(at=F),kt.bindFramebuffer(J.FRAMEBUFFER,at)&&kt.drawBuffers(I,at),kt.viewport(ut),kt.scissor(Rt),kt.setScissorTest(te),ot){let Wt=re.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+j,Wt.__webglTexture,ct)}else if(Xt){let Wt=j;for(let qt=0;qt<I.textures.length;qt++){let ce=re.get(I.textures[qt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+qt,ce.__webglTexture,ct,Wt)}}else if(I!==null&&ct!==0){let Wt=re.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Wt.__webglTexture,ct)}Y=-1};function Vs(I){let j=re.get(I);return(j.__readFormat!==I.format||j.__readType!==I.type)&&(j.__readFormat=I.format,j.__readType=I.type,j.__formatReadable=we.textureFormatReadable(I.format),j.__typeReadable=we.textureTypeReadable(I.type)),j}this.readRenderTargetPixels=function(I,j,ct,at,ot,Xt,ie,Wt=0){if(!(I&&I.isWebGLRenderTarget)){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=re.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ie!==void 0&&(qt=qt[ie],Array.isArray(qt)&&(qt=qt[0])),qt){kt.bindFramebuffer(J.FRAMEBUFFER,qt);try{let ce=I.textures[Wt],Ie=ce.format,Ge=ce.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Wt);let ae=Vs(ce);if(ae.__formatReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-at&&ct>=0&&ct<=I.height-ot&&J.readPixels(j,ct,at,ot,Nt.convert(Ie),Nt.convert(Ge),Xt)}finally{let ce=O!==null?re.get(O).__webglFramebuffer:null;kt.bindFramebuffer(J.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(I,j,ct,at,ot,Xt,ie,Wt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=re.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ie!==void 0&&(qt=qt[ie],Array.isArray(qt)&&(qt=qt[0])),qt)if(j>=0&&j<=I.width-at&&ct>=0&&ct<=I.height-ot){kt.bindFramebuffer(J.FRAMEBUFFER,qt);let ce=I.textures[Wt],Ie=ce.format,Ge=ce.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Wt);let ae=Vs(ce);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ye),J.bufferData(J.PIXEL_PACK_BUFFER,Xt.byteLength,J.STREAM_READ),J.readPixels(j,ct,at,ot,Nt.convert(Ie),Nt.convert(Ge),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let zn=O!==null?re.get(O).__webglFramebuffer:null;kt.bindFramebuffer(J.FRAMEBUFFER,zn);let pn=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await nm(J,pn,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ye),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Xt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Ye),J.deleteSync(pn),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,ct=0){let at=Math.pow(2,-ct),ot=Math.floor(I.image.width*at),Xt=Math.floor(I.image.height*at),ie=j!==null?j.x:0,Wt=j!==null?j.y:0;_e.setTexture2D(I,0),J.copyTexSubImage2D(J.TEXTURE_2D,ct,0,0,ie,Wt,ot,Xt),kt.unbindTexture()},this.copyTextureToTexture=function(I,j,ct=null,at=null,ot=0,Xt=0){let ie,Wt,qt,ce,Ie,Ge,ae,Ye,zn,pn=I.isCompressedTexture?I.mipmaps[Xt]:I.image;if(ct!==null)ie=ct.max.x-ct.min.x,Wt=ct.max.y-ct.min.y,qt=ct.isBox3?ct.max.z-ct.min.z:1,ce=ct.min.x,Ie=ct.min.y,Ge=ct.isBox3?ct.min.z:0;else{let Je=Math.pow(2,-ot);ie=Math.floor(pn.width*Je),Wt=Math.floor(pn.height*Je),I.isDataArrayTexture?qt=pn.depth:I.isData3DTexture?qt=Math.floor(pn.depth*Je):qt=1,ce=0,Ie=0,Ge=0}at!==null?(ae=at.x,Ye=at.y,zn=at.z):(ae=0,Ye=0,zn=0);let dn=Nt.convert(j.format),bn=Nt.convert(j.type),oe;j.isData3DTexture?(_e.setTexture3D(j,0),oe=J.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(_e.setTexture2DArray(j,0),oe=J.TEXTURE_2D_ARRAY):(_e.setTexture2D(j,0),oe=J.TEXTURE_2D),kt.activeTexture(J.TEXTURE0),kt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,j.flipY),kt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),kt.pixelStorei(J.UNPACK_ALIGNMENT,j.unpackAlignment);let ci=kt.getParameter(J.UNPACK_ROW_LENGTH),an=kt.getParameter(J.UNPACK_IMAGE_HEIGHT),Hr=kt.getParameter(J.UNPACK_SKIP_PIXELS),Zn=kt.getParameter(J.UNPACK_SKIP_ROWS),Ws=kt.getParameter(J.UNPACK_SKIP_IMAGES);kt.pixelStorei(J.UNPACK_ROW_LENGTH,pn.width),kt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,pn.height),kt.pixelStorei(J.UNPACK_SKIP_PIXELS,ce),kt.pixelStorei(J.UNPACK_SKIP_ROWS,Ie),kt.pixelStorei(J.UNPACK_SKIP_IMAGES,Ge);let yr=I.isDataArrayTexture||I.isData3DTexture,Gr=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let Je=re.get(I),Fn=re.get(j),Hn=re.get(Je.__renderTarget),En=re.get(Fn.__renderTarget);kt.bindFramebuffer(J.READ_FRAMEBUFFER,Hn.__webglFramebuffer),kt.bindFramebuffer(J.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let ye=0;ye<qt;ye++)yr&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,re.get(I).__webglTexture,ot,Ge+ye),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,re.get(j).__webglTexture,Xt,zn+ye)),J.blitFramebuffer(ce,Ie,ce+ie,Ie+Wt,ae,Ye,ae+ie,Ye+Wt,J.DEPTH_BUFFER_BIT,J.NEAREST);kt.bindFramebuffer(J.READ_FRAMEBUFFER,null),kt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ot!==0||I.isRenderTargetTexture||re.has(I)){let Je=re.get(I),Fn=re.get(j);kt.bindFramebuffer(J.READ_FRAMEBUFFER,D),kt.bindFramebuffer(J.DRAW_FRAMEBUFFER,K);for(let Hn=0;Hn<qt;Hn++)yr?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Je.__webglTexture,ot,Ge+Hn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Je.__webglTexture,ot),Gr?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Fn.__webglTexture,Xt,zn+Hn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Fn.__webglTexture,Xt),ot!==0?J.blitFramebuffer(ce,Ie,ce+ie,Ie+Wt,ae,Ye,ae+ie,Ye+Wt,J.COLOR_BUFFER_BIT,J.NEAREST):Gr?J.copyTexSubImage3D(oe,Xt,ae,Ye,zn+Hn,ce,Ie,ie,Wt):J.copyTexSubImage2D(oe,Xt,ae,Ye,ce,Ie,ie,Wt);kt.bindFramebuffer(J.READ_FRAMEBUFFER,null),kt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Gr?I.isDataTexture||I.isData3DTexture?J.texSubImage3D(oe,Xt,ae,Ye,zn,ie,Wt,qt,dn,bn,pn.data):j.isCompressedArrayTexture?J.compressedTexSubImage3D(oe,Xt,ae,Ye,zn,ie,Wt,qt,dn,pn.data):J.texSubImage3D(oe,Xt,ae,Ye,zn,ie,Wt,qt,dn,bn,pn):I.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Xt,ae,Ye,ie,Wt,dn,bn,pn.data):I.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Xt,ae,Ye,pn.width,pn.height,dn,pn.data):J.texSubImage2D(J.TEXTURE_2D,Xt,ae,Ye,ie,Wt,dn,bn,pn);kt.pixelStorei(J.UNPACK_ROW_LENGTH,ci),kt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,an),kt.pixelStorei(J.UNPACK_SKIP_PIXELS,Hr),kt.pixelStorei(J.UNPACK_SKIP_ROWS,Zn),kt.pixelStorei(J.UNPACK_SKIP_IMAGES,Ws),Xt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&J.generateMipmap(oe),kt.unbindTexture()},this.initRenderTarget=function(I){re.get(I).__webglFramebuffer===void 0&&_e.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?_e.setTextureCube(I,0):I.isData3DTexture?_e.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?_e.setTexture2DArray(I,0):_e.setTexture2D(I,0),kt.unbindTexture()},this.resetState=function(){Z=0,N=0,O=null,kt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}};var gh=class extends wr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Jn;t.deleteAttribute("uv");let e=new $n({side:jn}),i=new $n,r=new dl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new le(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ei(t,i,6),o=new An;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new le(t,so(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new le(t,so(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new le(t,so(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new le(t,so(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new le(t,so(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new le(t,so(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function so(n){return new Ti({color:0,emissive:16777215,emissiveIntensity:n})}function ao(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Mn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let d=n[u],f=0,h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let f=0;f<n.length;++f){let h=n[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=Zm(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let y=0;y<a[u].length;++y)h.push(a[u][y][f]);let p=Zm(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Zm(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let a=new t(s),o=new Un(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<e;p++){let y=u.getComponent(f,p);o.setComponent(f+d,p,y)}}else a.set(u.array,l);l+=u.count*e}return r!==void 0&&(o.gpuType=r),o}var Cl=new $;function tr(n,t,e,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Cl.copy(t),Cl[i]=0,Cl.normalize();let c=.5*a/(a+o),u=1-Cl.angleTo(n)/l;return Math.sign(Cl[e])===1?u*c:o/(a+o)+c+c*(1-u)}var xh=class n extends Jn{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new $,c=new $,u=new $(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=d.length/6,y=new $,x=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[m+0]=u.x*Math.sign(l.x)+c.x*s,d[m+1]=u.y*Math.sign(l.y)+c.y*s,d[m+2]=u.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),h[_+0]=tr(y,c,"z","y",s,i),h[_+1]=1-tr(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),h[_+0]=1-tr(y,c,"z","y",s,i),h[_+1]=1-tr(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),h[_+0]=1-tr(y,c,"x","z",s,t),h[_+1]=tr(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),h[_+0]=1-tr(y,c,"x","z",s,t),h[_+1]=1-tr(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),h[_+0]=1-tr(y,c,"x","y",s,t),h[_+1]=1-tr(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),h[_+0]=tr(y,c,"x","y",s,t),h[_+1]=1-tr(y,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var nn=(n,t,e)=>new $(n,t,e),Kt=(n,t={})=>new $n(Object.assign({color:n,roughness:.62,metalness:0},t)),Me=(n,t,e,i=0,r=0,s=0)=>new Jn(n,t,e).translate(i,r,s),ht=(n,t,e,i=.04)=>new xh(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),rt=(n,t,e,i=16)=>new xn(n,t,e,i);function E(n,t,e,i=0,r=0,s=0,a=0,o=0,l=0){let c=new le(t,e);return c.position.set(i,r,s),c.rotation.set(a,o,l),n.add(c),c}function We(n){let t=new es;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function He(n,t,e=.05){return new ta(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Ai(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let s=new js(r);return s.colorSpace=ui,s.anisotropy=4,i&&(s.wrapS=s.wrapT=Fa),s}function qm(n,t){let e=n.attributes.position,i=n.attributes.normal,r=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let a=Math.abs(i.getX(s)),o=Math.abs(i.getY(s)),l=Math.abs(i.getZ(s)),c=e.getX(s),u=e.getY(s),d=e.getZ(s),f,h;l>=a&&l>=o?(f=c,h=u):o>=a?(f=c,h=d):(f=d,h=u),r[s*2]=f*t,r[s*2+1]=h*t}return n.setAttribute("uv",new Un(r,2)),n}function Se(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(t.clone().multiply(r.matrixWorld)),e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(s),r.geometry.dispose()});let i=new At;return e.forEach((r,s)=>{let a=ao(r);s.userData.kutuUv&&qm(a,s.userData.kutuUv);let o=new le(a,s);o.castShadow=!s.transparent,o.receiveShadow=!s.transparent,i.add(o)}),i}function fi(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var X={celik:Kt(7370879,{roughness:.42,metalness:.45}),koyu:Kt(3883335,{roughness:.6,metalness:.25}),siyah:Kt(1908771,{roughness:.8}),lastik:Kt(2369322,{roughness:.92}),krom:Kt(11450044,{roughness:.35,metalness:.6}),pirinc:Kt(13279562,{roughness:.42,metalness:.5}),isin:Kt(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Kt(15327156,{roughness:.35}),stop:Kt(10238768,{roughness:.4}),kirmizi:Kt(11883066),bez:Kt(8024137,{roughness:.95}),beyaz:Kt(14015198,{roughness:.5}),pervane:new Cn({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})};var Jm={t1:{r:["#EDF2F5","#C9D3DA","#74838E","#94A3AD"]},t2:{r:["#DDBF86","#B98F55","#6E5130","#8E6A3C"]},t3:{r:["#6E9A86","#3F6B5B","#1F3D36","#2F5348"]},t4:{r:["#7A8793","#4B5763","#252D35","#36424D"]},t5:{r:["#8C5A48","#5E3A31","#2E1D1A","#40302D"]}},$m=[null,[[-.62,-.7],[-.34,-1],[.1,-.96],[.74,-.16],[.74,.16],[.1,.96],[-.34,1],[-.62,.7]],[[-.86,-.6],[-.52,-.88],[.18,-.92],[.6,-.4],[.6,.4],[.18,.92],[-.52,.88],[-.86,.6]],[[-.56,-.5],[-.28,-.98],[.26,-.98],[.56,-.5],[.56,.5],[.26,.98],[-.28,.98],[-.56,.5]],[[-.8,-.96],[-.46,-1.14],[.3,-.84],[.82,-.2],[.82,.2],[.3,.84],[-.46,1.14],[-.8,.96]],[[-.74,-.98],[-.4,-1.2],[.3,-1.2],[.68,-.62],[.68,.62],[.3,1.2],[-.4,1.2],[-.74,.98]]],wi=Kt(12083502,{roughness:.55}),oa=Kt(13081141,{roughness:.6}),Vd=Kt(7244953,{roughness:.2,metalness:.4}),RA=Kt(9069112,{roughness:.9}),Vi=Kt(13607482,{roughness:.35,metalness:.6}),je=Math.PI,ri=[-1,1];function jm(n,t,e){let{eg0:i,g:r,q:s,kule:a,ic:o,E:l,on:c,ar:u,yb:d,yt:f,hh:h,tw:p,th:y,e2:x,B:m,gv:_}=n,A=e||{},S=[],P=n.ex,w=l+.06+P,g=(C,F,D,K,Z,N=0)=>{E(C,rt(Z,Z*.8,Z*1.1,16),X.siyah,F,D,K,0,0,-je/2+N),E(C,rt(Z*.84,Z*.84,.03,16),X.far,F+Z*.56*Math.cos(N),D+Z*.56*Math.sin(N),K,0,0,-je/2+N)},b=(C,F,D,K,Z,N,O)=>{let Y=new At;Z(Y);let nt=Se(Y);return nt.position.set(F,D,K),C.add(nt),S.push([nt,N,O||"y"]),nt},B=0;if(t===1&&(ri.forEach(C=>{A.db||E(r,He(We([[0,0],[.7,0],[.95,.12],[1.12,.36],[1.06,.39],[.9,.18],[.68,.07],[0,.07]]),.34,.02),wi,c-.2,.04,C*(l-.95)),A.db||E(r,rt(.035,.035,.6,10),X.krom,c+.16,.34,C*(l-.95),0,0,.5),E(r,ht(1.7,.05,.12,.02),wi,-.35,f+.12,C*(l-.1)),E(r,ht(1.7,.05,.12,.02),wi,-.35,f+.12,C*(l-.26)),[-.6,.6].forEach(F=>E(r,ht(.08,.16,.4,.02),X.siyah,-.35+F,f+.08,C*(l-.18))),[0,1,2].forEach(F=>E(s,ht(.3,.035,.02,.005),X.siyah,p*(.02+F*.05),y*(.5+F*.12),C*x*(.99-F*.05),C*-.3,0,.9))}),E(s,He(We([[0,0],[.5,0],[.32,.26],[0,.26]]),x*.9,.03),m.koyu,-p*.08,y-.02,x*.12),E(s,ht(.03,.14,x*.72,.01),Vd,p*.29,y+.13,x*.12,0,0,.6),[-.5,.5].forEach(C=>E(r,rt(.13,.13,.5,16),X.krom,u-.04,d+h*.9,C*l*.6,je/2,0,0))),t===2){ri.forEach(K=>{for(let Z=0;Z<4;Z++)E(r,ht(.34,.46,.17,.04),Z%2?wi:m.acik,u+.6+Z*.42,d+.3,K*(w+.02)),E(r,rt(.04,.04,.07,8),X.siyah,u+.7+Z*.42,d+.56,K*(w+.02));E(r,ht(2.4,.05,.05,.01),X.koyu,u+1.2,d+.3,K*(w+.13)),E(r,He(We([[0,0],[1.1,0],[.9,-.42],[.1,-.42]]),.05,.01),m.koyu,c-1.3,d-.02,K*(w+.05))});let C=-p*.72,F=y*.8,D=2.2;for(let K=0;K<6;K++){let Z=.17-K*.017,N=.34;E(s,ht(N,Z*2,Z*2.2,.05),K%2?m.koyu:m.ana,C+Math.cos(D)*N/2,F+Math.sin(D)*N/2,0,0,0,D),E(s,rt(Z*.95,Z*.95,Z*2.5,12),X.koyu,C,F,0,je/2),C+=Math.cos(D)*N,F+=Math.sin(D)*N,D-=.46}E(s,new yn(.09,.34,12),X.krom,C+.12,F-.06,0,0,0,-je/2-.5),E(s,ht(.2,.16,.26,.03),X.siyah,C-.02,F+.05,0),g(s,C+.1,F+.08,0,.07),B=1.1,E(s,rt(.15,.15,x*1.5,12),X.bez,-p*.9,.36,0,je/2)}t===3&&(ri.forEach(C=>{E(r,new Rr(.2,2.9,6,16).rotateZ(je/2),m.acik,-.1,d+.3,C*(w+.02)),[-1.1,0,1.1].forEach(F=>E(r,rt(.212,.212,.07,18),X.koyu,-.1+F,d+.3,C*(w+.02),0,0,je/2)),E(r,new Vn(.3,.05,8,24),X.koyu,u-.3,.62,C*l*.5,0,je/2,0),E(r,ht(.34,.07,.07,.02),X.celik,u-.16,.62,C*l*.5),b(o,u-.3,.62,C*l*.5,F=>{E(F,rt(.06,.03,.14,12),X.pirinc,-.02,0,0,0,0,je/2);for(let D=0;D<3;D++){let K=D*2.0944;E(F,ht(.03,.24,.13,.01),X.pirinc,0,Math.cos(K)*.14,Math.sin(K)*.14,K,.5,0)}},1,"yol");for(let F=0;F<5;F++)E(r,new yn(.06,.2,8),X.beyaz,c-.02-F*.02,d-.02,C*(.18+F*.24),0,0,je);E(s,new _n(.17,16,12),m.koyu,p*.36,y*.96,C*x*.5),E(s,new _n(.1,14,10),oa,p*.42,y*1,C*x*.54)}),E(r,ht(.07,.62,2*l-.2,.03),m.koyu,c-.55,f+.1,0,0,0,.42),[-.5,0,.5].forEach(C=>E(r,ht(.05,.5,.07,.01),X.koyu,c-.49,f+.1,C*l,0,0,.42)),E(s,rt(.09,.09,1.3,14),m.koyu,-p*.5,y+.5,-x*.62),E(s,rt(.09,.09,.34,14),m.koyu,-p*.43,y+1.14,-x*.62,0,0,je/2),E(s,new Vn(.17,.05,8,18),wi,-p*.62,y*.5,x*.7,0,je/2,0),B=1.2),t===4&&(ri.forEach(C=>{E(s,He(We([[-.5,0],[.5,0],[.1,.5],[-.5,.62]]),.07,.02),m.ana,-p*.42,y*.8,C*x*1,C*.5,0,0),E(s,ht(.5,.05,.09,.01),wi,-p*.44,y*.8+.5,C*(x*1+.27),C*.5,0,0),E(s,ht(.95,.36,.34,.05),m.koyu,p*0,y*.48,C*(x*1+.2)),[-.08,.08].forEach(F=>[-.08,.08].forEach(D=>{E(s,rt(.06,.06,.04,12),X.siyah,p*0+.49,y*.48+F,C*(x*1+.2)+D,0,0,je/2),E(s,new yn(.05,.12,12),wi,p*0+.53,y*.48+F,C*(x*1+.2)+D,0,0,-je/2)})),E(r,He(We([[0,0],[.9,0],[.55,.42],[0,.42]]),.5,.04),m.koyu,u+.15,f-.02,C*l*.6),E(r,ht(.05,.26,.38,.02),X.siyah,u+.88,f+.16,C*l*.6,0,0,.7)}),E(s,new _n(.34,20,14,0,7,0,1.6).scale(1.5,.75,1),Vd,p*.22,y-.02,0),E(s,ht(.95,.03,.05,.01),X.koyu,p*.22,y+.23,0),[0,1,2,3].forEach(C=>E(r,ht(.44,.05,.16,.01),oa,c-i*.5+.03,d+h*.5,(C-1.5)*.52,0,0,-Math.atan2(h,i))),B=.5),t===5&&(ri.forEach(C=>{let F=p*.4,D=y*.95,K=2.5;for(let Z=0;Z<5;Z++){let N=.12-Z*.021;E(s,rt(N*.8,N,.28,14),Z>2?Vi:X.koyu,F+Math.cos(K)*.13,D+Math.sin(K)*.13,C*x*.7,0,0,K-je/2),E(s,new _n(N*.98,12,8),Z>2?Vi:X.koyu,F,D,C*x*.7),F+=Math.cos(K)*.26,D+=Math.sin(K)*.26,K-=.3}for(let Z=0;Z<3;Z++)E(s,He(We([[-.2,0],[.22,0],[-.16,.42-Z*.05]]),.09,.02),Vi,-p*.2-Z*.36,y*.9,C*x*.8,C*.35,0,0);E(r,He(We([[0,0],[.75,-.1],[.95,.16],[.6,.3],[0,.42]]),.28,.05),m.koyu,c-.35,d-.32,C*(l-.62)),[.35,.6,.82].forEach((Z,N)=>E(r,new yn(.065,.24,8),X.beyaz,c-.35+Z,d-.02-N*.05,C*(l-.62))),g(r,c-i*.6,d+h*.72,C*l*.44,.13,.5),[0,.24].forEach(Z=>{E(r,rt(.1,.1,.8,14),X.koyu,u+.26+Z,f+.32,C*(l-.2)),E(r,rt(.125,.125,.12,14),Vi,u+.26+Z,f+.68,C*(l-.2))});for(let Z=0;Z<4;Z++)E(r,He(We([[-.26,0],[.26,0],[.2,-.5],[0,-.66],[-.2,-.5]]),.08,.02),Z%2?m.ana:m.koyu,u+.7+Z*.95,d+.12,C*(w+.1))}),E(r,rt(.08,.1,.4,12),oa,u+.5,f+.2,0),E(r,ht(1,.12,.12,.02),oa,u+.1,f+.44,0,0,0,-.35),E(r,rt(.02,.02,.5,6),X.siyah,u-.34,f+.34,0),E(r,new Vn(.08,.025,8,14,4.6),X.celik,u-.34,f+.06,0),B=.7);let L=null;if(A.db){let C=new At,F=2*w+.34,D=c+.62-(c-.35),K=A.db,Z=[[.1,0],[.02,.3],[0,.55],[.06,.82],[.14,.98],[.2,.96],[.12,.8],[.07,.55],[.09,.3],[.18,.02]];if(E(C,He(We(Z.map(([N,O])=>[N+.1,O])),F,.015),K>2?m.ana:X.celik,D,-.36,0),E(C,ht(.09,.1,F,.02),X.krom,D+.22,-.34,0),ri.forEach(N=>{E(C,ht(D+.1,.13,.13,.03),m.koyu,D/2,-.06,N*(l-.62)),E(C,rt(.1,.1,.2,14),X.koyu,0,-.06,N*(l-.62),je/2)}),[-.36,0,.36].forEach(N=>E(C,ht(.07,.8,.09,.02),m.koyu,D+.08,.08,N*F)),K>1){ri.forEach(O=>{E(C,rt(.065,.065,.5,12),oa,D*.35,.18,O*(l-.62),0,0,-1.1),E(C,rt(.038,.038,.55,12),X.krom,D*.66,.04,O*(l-.62),0,0,-1.1)});let N=9;for(let O=0;O<N;O++)E(C,He(We([[0,0],[.24,-.06],[.24,-.02],[.02,.14]]),.13,.015),X.krom,D+.2,-.34,(O/(N-1)-.5)*(F-.2));for(let O=0;O<6;O++)E(C,ht(.03,.12,F/12,.005),O%2?X.siyah:oa,D+.27,.56,(O-2.5)*F/6)}K>2&&(ri.forEach(N=>{E(C,He(We(Z.map(([O,Y])=>[O+.1,Y*1.06])),.6,.015),m.koyu,D+.14,-.38,N*(F/2+.22),0,N*-.55,0),g(C,D+.16,.78,N*F*.3,.11),E(C,ht(.05,.05,.5,.01),Vi,D+.3,.63,N*F*.16),E(C,He(We([[0,0],[.5,-.05],[0,.22]]),.12,.02),Vi,D+.2,.1,N*F*.26)}),E(C,ht(.05,.3,F*.5,.01),X.koyu,D+.2,.75,0),[-2,-1,0,1,2].forEach(N=>E(C,ht(.07,.22,.05,.01),X.krom,D+.21,.75,N*F*.1))),L=Se(C),L.position.set(c-.35,.5,0),o.add(L)}if(A.zh){let C=A.zh,F=d+.16,D=7,K=(n.L-.9)/D;ri.forEach(N=>{let O=N*(w+(t===2||t===3?.27:.13));if(C===1){for(let Y=0;Y<4;Y++)E(r,ht(n.L-.7,.045,.045,.01),X.celik,0,F+Y*.13,O);for(let Y=0;Y<6;Y++)E(r,ht(.05,.5,.06,.01),X.koyu,u+.5+Y*(n.L-1)/5,F+.2,O-N*.03)}else for(let Y=0;Y<D;Y++)for(let nt=0;nt<2;nt++){let ut=u+.45+(Y+.5)*K;E(r,ht(K-.05,.25,.13,.03),C>2&&(Y+nt)%2?m.acik:m.koyu,ut,F+.02+nt*.28,O,N*-.12,0,0),C>2?E(r,ht(K-.16,.04,.03,.01),Vi,ut,F+.02+nt*.28,O+N*.07,N*-.12,0,0):E(r,rt(.025,.025,.03,8),X.celik,ut,F+.02+nt*.28,O+N*.07,je/2)}for(let Y=0;Y<2+C;Y++)E(s,ht(.28,.2,.13,.03),C>2?m.acik:m.koyu,p*.3-Y*.31,y*.36,N*(x*(t===4?.9:.86+Y*.055)+.14),0,N*(Y<1?.75:0),0)});let Z=5;for(let N=0;N<Z;N++)E(r,ht(.3,.11,l*.34,.03),C>2?m.acik:X.koyu,c-i*.46+.02,d+h*.46,(N-2)*l*.37,0,0,-Math.atan2(h,i));if(C>1)for(let N=0;N<7;N++)E(r,ht(.04,h*.75,.04,.01),X.celik,u-.42,d+h*.5,(N/6-.5)*l*1.7);C>1&&[.18,.82].forEach(N=>E(r,ht(.05,.05,l*1.8,.01),X.koyu,u-.42,d+h*N,0)),C>2&&(E(r,He(We([[0,0],[.34,.16],[.24,.5],[0,.62],[-.24,.5],[-.34,.16]]),.09,.03),Vi,u-.48,d+h*.2,0,0,je/2,0),E(r,He(We([[0,.06],[.27,.19],[.19,.46],[0,.55],[-.19,.46],[-.27,.19]]),.1,.02),m.ana,u-.5,d+h*.2,0,0,je/2,0))}if(A.pj){let C=A.pj,F=p*.2,D=y+.2;C<3&&ri.slice(0,C).forEach(K=>{E(s,ht(.12,.3,.12,.02),X.koyu,F,D-.06,K*x*.56),g(s,F+.06,D+.14,K*x*.56,.17),E(s,ht(.2,.05,.4,.02),m.koyu,F+.04,D+.34,K*x*.56)}),C>1&&(E(s,ht(.34,.26,.34,.04),m.koyu,F-.02,D+.02,0),E(s,rt(.09,.09,.04,16),Vd,F+.17,D+.04,.07,0,0,je/2),E(s,rt(.05,.05,.04,12),X.isin,F+.17,D+.04,-.08,0,0,je/2)),C>2&&(E(s,ht(.12,.08,x*1.5,.02),X.koyu,F,D+.3,0),[-.62,-.22,.22,.62].forEach(K=>{g(s,F+.08,D+.44,K*x,.15),E(s,new Vn(.155,.022,8,20),Vi,F+.17,D+.44,K*x,0,je/2,0)}),ri.forEach(K=>E(s,ht(.08,.4,.08,.02),X.koyu,F,D+.1,K*x*.66))),B=Math.max(B,.8)}if(A.mt){let C=A.mt,F=d+h*.52;if(ri.forEach(D=>{let K=D*l*.68;if(E(r,rt(.1,.1,.62+C*.1,16),C>2?X.krom:X.koyu,u-.12,f+.24,K),E(r,rt(.13,.12,.12,16),C>2?Vi:X.celik,u-.12,f+.52+C*.05,K),E(r,rt(.085,.085,.13,14),X.siyah,u-.12,f+.525+C*.05,K),E(r,rt(.09,.09,.36,14),C>2?X.krom:X.koyu,u+.02,f-.02,K,0,0,je/2),C>1)for(let Z=0;Z<4;Z++)E(r,rt(.135,.135,.025,16),X.celik,u-.12,f+.08+Z*.09,K)}),C>1&&(C>2?[-.36,.36]:[0]).forEach(D=>{let K=D*l,Z=C>2?.27:.32;E(r,rt(Z+.07,Z+.05,.3,24,1),m.koyu,u-.14,F,K,0,0,je/2),E(r,rt(Z,Z,.31,24),X.siyah,u-.15,F,K,0,0,je/2),E(r,new Vn(Z+.03,.04,8,26),C>2?Vi:X.celik,u-.3,F,K,0,je/2,0),b(o,u-.31,F,K,N=>{E(N,rt(.07,.05,.08,12),X.celik,0,0,0,0,0,je/2);for(let O=0;O<5;O++){let Y=O*1.2566;E(N,ht(.02,Z*.8,Z*.34,.008),X.koyu,0,Math.cos(Y)*Z*.52,Math.sin(Y)*Z*.52,Y,.5,0)}},1.7,"x")}),C>2){E(r,ht(.5,.2,l*.5,.05),X.krom,u+.5,f+.12,0);for(let D=0;D<6;D++)E(r,rt(.045,.045,.44,10),D%2?Vi:X.krom,u+.5,f+.24,(D-2.5)*l*.17,0,0,je/2-.5)}}if(A.rd){let C=A.rd,F=-p*.5,D=x*.66,K=y+.06;E(s,rt(.05,.08,.7+C*.12,12),X.koyu,F,K+.3,D),E(s,rt(.13,.15,.12,16),X.celik,F,K+.02,D);let Z=K+.68+C*.06;b(a,F,Z,D,N=>{if(E(N,rt(.09,.09,.12,14),X.siyah),C===1)E(N,ht(.12,.16,.8,.03),X.beyaz,.02,.12,0),E(N,ht(.02,.05,.7,.005),wi,.09,.12,0);else{let O=[[.001,0],[.16,.02],[.32,.09],[.44,.2],[.46,.19],[.33,.06],[.17,-.015],[.001,-.03]].map(([Y,nt])=>new Et(Y,nt));E(N,new ns(O,24),X.beyaz,.04,.34,0,0,0,-1.2),E(N,rt(.018,.018,.4,8),X.koyu,.2,.4,0,0,0,-1.2),E(N,new _n(.05,12,10),wi,.38,.47,0),E(N,ht(.1,.36,.1,.02),X.koyu,-.02,.16,0)}C>2&&(ri.forEach(O=>{E(N,ht(.06,.44,.26,.02),m.koyu,-.06,.3,O*.52,0,O*.3,0);for(let Y=0;Y<3;Y++)E(N,ht(.02,.09,.2,.01),X.isin,-.02,.18+Y*.12,O*.52,0,O*.3,0)}),E(N,new Vn(.45,.02,8,30),Vi,.11,.4,0,0,je/2,.36))},.9,"y"),C>1&&E(s,ht(.34,.22,.3,.03),m.koyu,F+.1,K+.08,D-.36),B=Math.max(B,C>1?1.2:.95)}let V=n.kit;return V==="zincir"&&ri.forEach(C=>{for(let F=0;F<9;F++)E(r,new Vn(.1,.03,6,12),F%2?wi:X.krom,u+.3+F*(n.L-.6)/8,d+.05,C*(w+.17),F%2?je/2:0,0,0);E(r,new Vn(.26,.05,8,18),wi,u+.5,f+.1,C*l*.5,je/2,0,0)}),V==="filtre"&&ri.forEach(C=>{E(r,rt(.26,.26,.66,20),oa,u+.5,f+.33,C*l*.46);for(let F=0;F<5;F++)E(r,rt(.275,.275,.05,20),X.koyu,u+.5,f+.1+F*.12,C*l*.46);E(r,rt(.32,.28,.12,20),X.celik,u+.5,f+.7,C*l*.46)}),V==="snorkel"&&(E(r,rt(.12,.12,1.7,16),wi,u+.36,f+.85,l*.62),E(r,new Vn(.24,.12,10,16,je).rotateY(je/2),wi,u+.36,f+1.7,l*.62-.24),[.4,.9,1.4].forEach(C=>E(r,rt(.15,.15,.07,16),X.koyu,u+.36,f+C,l*.62)),ri.forEach(C=>E(r,new Vn(.3,.1,8,20),C>0?X.beyaz:wi,u-.2,d+h*.85,C*l*.62,0,je/2,0)),B=Math.max(B,1.6)),{tepe:B,bic:L,adim(C,F){S.forEach(([D,K,Z])=>{Z==="y"?D.rotation.y=F*K:D.rotation.x=Z==="yol"?C*1.6:F*K})}}}function Qm(n,t,e,i,r){let s=n.length,a=[0],o=0;for(let f=0;f<s;f++){let h=n[f],p=n[(f+1)%s];o+=Math.hypot(p[0]-h[0],p[1]-h[1]),a.push(o)}let l=Math.round(o/.42),c=new At;E(c,ht(.09,.12,t*.96,.02),r>1?X.celik:X.lastik,0,.03,0),r>1&&ri.forEach(f=>E(c,He(We([[-.06,0],[.06,0],[0,.15]]),.06,.01),X.krom,0,.07,f*t*.32)),r>2&&E(c,ht(.1,.05,t*.3,.01),wi,0,.09,0);let u=Se(c).children.map(f=>{let h=new Ei(f.geometry,f.material,l*2);return h.castShadow=!1,h.receiveShadow=!0,h.frustumCulled=!1,h}),d=new An;return{L:u,adim(f){for(let h=0;h<l;h++){let p=((h/l*o-f)%o+o)%o,y=0;for(;y<s-1&&a[y+1]<p;)y++;let x=n[y],m=n[(y+1)%s],_=a[y+1]-a[y]||1,A=(p-a[y])/_,S=(m[0]-x[0])/_,P=(m[1]-x[1])/_;ri.forEach((w,g)=>{d.position.set(x[0]+S*A*_+P*.01,x[1]+P*A*_-S*.01,w*e),d.rotation.set(0,0,Math.atan2(P,S)+(i?je:0)),d.updateMatrix(),u.forEach(b=>b.setMatrixAt(h*2+g,d.matrix))})}u.forEach(h=>{h.instanceMatrix.needsUpdate=!0})}}}var Wd={};function GS(n,t){if(Wd[t])return Wd[t];let e=(n.BOYA[t]||Jm[t]).r,i=n.rng(41+t.length*7),r=Ai(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,u=i()*256,d=16+i()*32,f=9+i()*15,h=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(y=>{o.beginPath(),o.ellipse(c+p,u+y,d,f,h,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,u+y+f*.7,d*.6,f*.9,h+1,0,7),o.fill()}))}o.globalAlpha=1},!0),s=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Kt(16777215,Object.assign({map:r},s));return a.userData.kutuUv=.42,Wd[t]={ana:a,koyu:Kt(new ee(e[2]).lerp(new ee(e[1]),.35),s),acik:Kt(e[0],s)}}function VS(n,t,e){let i=[],r=n.length,s=0,a=[0];for(let h=0;h<r;h++){let p=n[h],y=n[(h+1)%r];s+=Math.hypot(y[0]-p[0],y[1]-p[1]),a.push(s)}let o=Math.round(s/.62),l=n.map((h,p)=>{let y=n[(p+r-1)%r],x=n[(p+1)%r],m=x[0]-y[0],_=x[1]-y[1],A=Math.hypot(m,_);return[_/A,-m/A]}),c=[],u=[],d=(h,p,y,x,m,_,A,S)=>{[h,p,y,h,y,x].forEach(P=>c.push(...P)),u.push(m,A,_,A,_,S,m,A,_,S,m,S)};for(let h=0;h<r;h++){let p=(h+1)%r,y=n[h],x=n[p],m=[y[0]-l[h][0]*e,y[1]-l[h][1]*e],_=[x[0]-l[p][0]*e,x[1]-l[p][1]*e],A=a[h]/s*o,S=a[h+1]/s*o,P=t/2;d([y[0],y[1],P],[x[0],x[1],P],[x[0],x[1],-P],[y[0],y[1],-P],A,S,0,1),d([m[0],m[1],-P],[_[0],_[1],-P],[_[0],_[1],P],[m[0],m[1],P],A,S,0,1),d([m[0],m[1],P],[_[0],_[1],P],[x[0],x[1],P],[y[0],y[1],P],A,S,0,.12),d([y[0],y[1],-P],[x[0],x[1],-P],[_[0],_[1],-P],[m[0],m[1],-P],A,S,0,.12)}let f=new Mn;return f.setAttribute("position",new Le(c,3)),f.setAttribute("uv",new Le(u,2)),f.computeVertexNormals(),f}function yh(n,t,e,i,r,s){let a=[];for(let o=0;o<=s;o++){let l=i+(r-i)*o/s;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function tg(n,t,e,i){let r=n.length,s=[],a=(u,d,f)=>s.push(...u,...d,...f),o=n.map(u=>[u[0],e,u[1]]),l=t.map(u=>[u[0],i,u[1]]);for(let u=0;u<r;u++){let d=(u+1)%r;a(o[u],l[d],o[d]),a(o[u],l[u],l[d]),u>0&&u<r-1&&(a(l[0],l[u+1],l[u]),a(o[0],o[u],o[u+1]))}let c=new Mn;return c.setAttribute("position",new Le(s,3)),c.setAttribute("uv",new Le(new Float32Array(s.length/3*2),2)),c.computeVertexNormals(),c}var eg={};function ng(n,t){let e=[.95,1.4,1.25,1.05,1.65,.75][t.tp||0],i=n.GOVDE[t.gv],r=t.gv,s=t.nm||0,a=t.sl||{},o=t.tp||0,l=t.pr||{},c=GS(n,o&&t.boya==="orman"?"t"+o:t.boya),u=1/50,d=i.L*u,f=i.hh*u*[1,.82,.74,.95,.8,1.1][t.tp||0],h=i.tw*u,p=i.th*u,y=1.05+r*.075,x=new At,m=new At;m.rotation.y=Math.PI/2,m.scale.setScalar(i.s),m.position.y=l.kp?.05+l.kp*.015:0,x.add(m);let _=new At,A=.78,S=A+f,P=d/2,w=-d/2,g=l.kp?.05+l.kp*.05:0,b=.5+r*.02+g,B=y-b/2+.06+g;E(_,He(We([[w+.1,.34],[P-.45,.34],[P+.05,A-.08],[P-e,S],[w+.12,S],[w-.05,A]]),2*(y-b)+.1,.03),c.ana),E(_,He(We([[w,A-.02],[P-.05,A-.02],[P-e,S],[w+.14,S]]),2*y-.12,.06),c.ana),[-1,1].forEach(G=>{E(_,ht(d+.16,.06,b+.12,.02),c.koyu,0,A,G*B),E(_,ht(.34,.05,b+.12,.02),c.koyu,P+.18,A-.09,G*B,0,0,-.55),E(_,ht(.3,.05,b+.12,.02),c.koyu,w-.17,A-.08,G*B,0,0,.55),E(_,rt(.1,.1,.08,14),X.siyah,P-.28,A+.16,G*(y-.26),0,0,-Math.PI/2),E(_,rt(.075,.075,.1,14),X.far,P-.26,A+.16,G*(y-.26),0,0,-Math.PI/2),E(_,ht(.06,.12,.2,.02),X.stop,w-.03,A+.14,G*(y-.22)),E(_,new Vn(.09,.028,8,14),X.celik,P+.02,.46,G*(y-b-.16),0,0,0),E(_,new Vn(.09,.028,8,14),X.celik,w+.02,.5,G*(y-b-.16))});for(let G=0;G<5;G++)E(_,ht(.05,.05,y*1.15,.015),X.koyu,w+.03,A+.08+G*f*.17,0);for(let G=0;G<6;G++)E(_,ht(.07,.04,y*1.1,.015),X.koyu,w+.3+G*.12,S+.015,0);if((r>=3?[-.2,.2]:[-.32]).forEach(G=>{E(_,rt(.085,.085,.36,14),X.koyu,w-.14,A-.1,G*y,0,0,Math.PI/2),E(_,rt(.062,.062,.37,12),X.siyah,w-.145,A-.1,G*y,0,0,Math.PI/2)}),r>=2&&[-1,1].forEach(G=>{E(_,ht(.42,.24,.26,.04),c.koyu,w+.34,A+.16,G*(y-.14))}),r>=3&&[-1,1].forEach(G=>{E(_,rt(.17,.17,.62,16),c.acik,w-.2,A+f*.62,G*y*.52,Math.PI/2,0,0),[-.2,.2].forEach(tt=>E(_,rt(.178,.178,.04,16),X.koyu,w-.2,A+f*.62,G*y*.52+tt,Math.PI/2,0,0))}),r>=5&&[-1,1].forEach(G=>{E(_,rt(.09,.09,.75,14),X.koyu,w+.2,S+.28,G*y*.72),E(_,rt(.11,.11,.1,14),X.celik,w+.2,S+.62,G*y*.72),E(_,rt(.07,.07,.11,12),X.siyah,w+.2,S+.625,G*y*.72)}),E(_,rt(.025,.025,.9,8),X.bez,-.1,S+.03,y*.8,0,0,Math.PI/2),E(_,ht(.24,.03,.17,.01),X.celik,.44,S+.03,y*.8),E(_,rt(.03,.03,1.3,8),X.koyu,-.1,S+.03,-y*.8,0,0,Math.PI/2),E(_,rt(.2,.23,.08,16),c.koyu,P-e-.11,S+.03,-y*.35),E(_,ht(.1,.09,.26,.02),X.siyah,P-e+.03,S+.05,-y*.35),r>=2){let G=r+1,tt=(d-.36)/G,Tt=r>=4?.44:.32;[-1,1].forEach(Dt=>{for(let ft=0;ft<G;ft++){let pt=w+.18+(ft+.5)*tt;E(_,ht(tt-.05,Tt,.07,.025),c.ana,pt,A-Tt/2+.02,Dt*(y+.12+g)),[-1,1].forEach(Lt=>E(_,rt(.026,.026,.03,8),X.celik,pt+Lt*(tt/2-.09),A-.06,Dt*(y+.16+g),Math.PI/2,0,0))}})}if(r>=4){[-1,1].forEach(G=>{for(let tt=0;tt<r+1;tt++)E(_,ht(.3,.2,.12,.03),c.koyu,w+.75+tt*((d-1.9)/r),A+.2,G*(y+0))});for(let G=-2;G<=2;G++)E(_,ht(.26,.1,y*.3,.03),c.koyu,P-e*.52,A+f*.56,G*y*.33,0,0,-Math.atan2(f,e))}if(r>=6&&!l.db&&!o){E(_,He(We([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*y+.4,.02),X.celik,P,0,0);for(let G=-3;G<=3;G++)E(_,He(We([[0,0],[.34,0],[0,.2]]),.1,.02),X.krom,P+.42,.06,G*y*.31);[-1,1].forEach(G=>E(_,ht(.5,.1,.1,.02),X.koyu,P-.02,.5,G*y*.5))}let V=.27,C=.09,F=P-.12,D=w+.12,K=A-.13,Z=[...yh(F-V-.02,K-V*.86,V,Math.PI/2,-.7,6),...yh(F-.62,.12,.12,-.7,-Math.PI/2,2),...yh(D+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...yh(D+V+.02,K-V*.86,V,-Math.PI+.7,-Math.PI*1.5,6)],N=Ai(128,64,G=>{G.fillStyle="#363b3f",G.fillRect(0,0,128,64);for(let tt=0;tt<4;tt++)G.fillStyle="#454b50",G.fillRect(tt*32+4,0,22,64),G.fillStyle="#4b5156",G.fillRect(tt*32+9,0,6,64),G.fillStyle="#31363a",G.fillRect(tt*32+4,18,22,4),G.fillRect(tt*32+4,42,22,4)},!0),O=Kt(16777215,{map:N,roughness:.75,metalness:.2}),Y=VS(Z.reverse(),b,C),nt=l.kp?Qm(Z,b,B,0,l.kp):null;nt&&nt.L.forEach(G=>m.add(G));let ut=ao([Y.clone().translate(0,0,B),Y.translate(0,0,-B)]),Rt=new le(ut,O);Rt.castShadow=Rt.receiveShadow=!0,m.add(Rt);let te=new At,lt=Math.min(.3,(d-1.2)/i.n*.52);E(te,rt(lt,lt,b*.86,20),X.lastik,0,0,0,Math.PI/2),E(te,rt(lt*.78,lt*.78,b*.9,20),c.koyu,0,0,0,Math.PI/2),E(te,rt(lt*.24,lt*.3,b*1.02,12),X.celik,0,0,0,Math.PI/2);for(let G=0;G<6;G++)E(te,rt(lt*.11,lt*.11,b*.94,8),X.siyah,Math.cos(G*1.047)*lt*.53,Math.sin(G*1.047)*lt*.53,0,Math.PI/2);let yt=[];for(let G=0;G<i.n;G++)[-1,1].forEach(tt=>yt.push([D+.62+(F-D-1.24)*G/(i.n-1),.12+lt*.86,tt*B,1]));[D+V+.02,F-V-.02].forEach(G=>[-1,1].forEach(tt=>yt.push([G,K-V*.86,tt*B,.62])));let St=Se(te).children.slice().map(G=>{let tt=new Ei(G.geometry,G.material,yt.length);return tt.castShadow=!1,tt.receiveShadow=!0,m.add(tt),tt}),wt=new At;wt.position.set(-6*u,S,0),m.add(wt);let vt=new At,_t=y*(r<=2?.66:.72),Bt=h*.02;E(vt,rt(h*.36,h*.38,.1,28),X.koyu,0,.03,0);let ue=jm({kit:t.kit,eg0:e,g:_,q:vt,kule:wt,ic:m,E:y,on:P,ar:w,yb:A,yt:S,hh:f,tw:h,th:p,e2:_t,B:c,gv:r,L:d,ex:g},o,l);m.add(Se(_));let be=o?$m[o].map(([G,tt])=>[G*h,tt*_t]):r<=2?[[-h*.44,-_t*.62],[-h*.2,-_t*.98],[h*.2,-_t*.94],[h*.47,-_t*.42],[h*.47,_t*.42],[h*.2,_t*.94],[-h*.2,_t*.98],[-h*.44,_t*.62]]:r<=4?[[-h*.6,-_t*.74],[-h*.3,-_t*1.04],[h*.2,-_t*1.02],[h*.54,-_t*.44],[h*.54,_t*.44],[h*.2,_t*1.02],[-h*.3,_t*1.04],[-h*.6,_t*.74]]:[[-h*.68,-_t*.86],[-h*.34,-_t*1.08],[h*.16,-_t*1.12],[h*.62,-_t*.36],[h*.62,_t*.36],[h*.16,_t*1.12],[-h*.34,_t*1.08],[-h*.68,_t*.86]],Ce=be.map(([G,tt])=>[G*.8-Bt-h*.05,tt*.78]),xt=be.map(([G,tt])=>[G*1.02,tt*1.02]);if(E(vt,tg(be.map(([G,tt])=>[G*.86,tt*.86]),xt,.05,p*.36),c.ana),E(vt,tg(xt,Ce,p*.36,p),c.ana),E(vt,rt(.25,.28,.13,18),c.koyu,-h*.12,p+.05,-_t*.34),E(vt,rt(.2,.2,.05,18),c.acik,-h*.12,p+.13,-_t*.34),E(vt,ht(.18,.13,.2,.03),X.siyah,h*.12,p+.05,_t*.3),r>=2){let G=-h*(r<=2?.52:r<=4?.7:.8);[.12,.3].forEach(tt=>E(vt,ht(.04,.04,_t*1.5,.01),X.koyu,G-.12,tt+.08,0)),[-1,-.33,.33,1].forEach(tt=>E(vt,ht(.04,.28,.04,.01),X.koyu,G-.12,.29,tt*_t*.74)),E(vt,rt(.12,.12,_t*1.25,12),X.bez,G+.04,.3,0,Math.PI/2),[-.4,.4].forEach(tt=>E(vt,rt(.127,.127,.05,12),X.koyu,G+.04,.3,tt*_t,Math.PI/2))}r>=3&&[-1,1].forEach(G=>{for(let tt=0;tt<3;tt++)E(vt,rt(.055,.055,.24,10),X.koyu,h*.12+tt*.13,p*.55,G*(_t*1),G*.9,0,-.5)}),r>=5&&!o&&!l.zh&&[-1,1].forEach(G=>{for(let tt=0;tt<3;tt++)E(vt,ht(.3,.22,.12,.03),c.koyu,-h*.26+tt*.34,p*.5,G*_t*1.04,G*-.25,0,0)}),(r>=3||a.mk)&&(E(vt,rt(.012,.022,1+r*.06,6),X.siyah,-h*.46,p+.42,_t*.5,0,0,.09),E(vt,rt(.05,.06,.1,10),X.koyu,-h*.42,p*.95,_t*.5));let It=eg[r+o]||(eg[r+o]=Ai(128,96,G=>{G.fillStyle="rgba(244,240,228,.92)",G.font='900 84px "Arial Black",Arial,sans-serif',G.textAlign="center",G.textBaseline="middle",G.fillText(String(r+o).padStart(2,"0"),64,52)})),Pt=new $n({map:It,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),Zt=p*.66,Ut=Math.atan2(_t*.22,p*.64);[-1,1].forEach(G=>{let tt=G*(_t*1*(1.02-(Zt-p*.36)/(p*.64)*.24)+.03);E(vt,new In(p*.6,p*.45),Pt,-h*.12,Zt,tt,G>0?-Ut:Ut,G>0?0:Math.PI,0)}),_.clear(),E(_,ht(.06,.36,.56,.02),c.koyu,w-.06,A+f*.5,0);let me=null;if(t.pl){let G=Ai(320,84,tt=>{tt.fillStyle="#EDEFF0",tt.fillRect(0,0,320,84),tt.strokeStyle="#22282C",tt.lineWidth=7,tt.strokeRect(4,4,312,76),tt.fillStyle="#2F5C96",tt.fillRect(8,8,26,68),tt.fillStyle="#22282C",tt.font="900 54px Arial,sans-serif",tt.textAlign="center",tt.textBaseline="middle",tt.fillText(t.pl,176,45,268)});me=new $n({map:G,roughness:.6}),E(_,new In(1.06,.28),me,w-(l.zh>1?.46:l.mt>1?.36:.12),A+(l.mt>1||l.zh>1?0:f*.5),0,0,-Math.PI/2,0)}else E(_,new In(.46,.34),Pt,w-.096,A+f*.5,0,0,-Math.PI/2,0);m.add(_);let jt=new At;if(a.mk){E(vt,rt(.05,.07,.24,10),X.koyu,h*.02,p+.1,_t*.02),jt.position.set(h*.02,p+.26,_t*.02);let G=new At;E(G,ht(.46,.2,.2,.03),X.koyu),E(G,ht(.2,.2,.16,.02),X.pirinc,-.05,-.02,.18),[-.05,.05].forEach(tt=>E(G,rt(.026,.026,.6,10),X.celik,.5,.02,tt,0,0,Math.PI/2)),E(G,ht(.09,.12,.2,.02),X.siyah,.8,.02,0),E(G,ht(.05,.34,.5,.02),c.koyu,.2,.05,0),jt.add(Se(G)),wt.add(jt)}if(a.rk){let G=new At;E(G,ht(.95,.5,.96,.05),c.ana),E(G,ht(.06,.52,.98,.02),X.siyah,.46,0,0),E(G,ht(.06,.52,.98,.02),c.koyu,-.46,0,0),[-.12,.12].forEach(tt=>[-.24,.24].forEach(Tt=>{E(G,rt(.1,.1,.1,14),X.beyaz,.5,tt,Tt,0,0,Math.PI/2),E(G,new yn(.1,.24,14),X.kirmizi,.66,tt,Tt,0,0,-Math.PI/2),E(G,rt(.105,.105,.04,14),X.siyah,-.48,tt,Tt,0,0,Math.PI/2)})),G.position.set(-h*.42,p+.42,0),G.rotation.z=.3,vt.add(G),E(vt,ht(.24,.26,.3,.03),X.koyu,-h*.4,p+.08,0)}if(wt.add(Se(vt)),a.hv){let G=new At;E(G,ht(.5,.12,.5,.03),X.koyu),E(G,rt(.15,.17,.95,18),X.celik,.16,.46,0,0,0,-.35),E(G,rt(.185,.185,.12,18),X.koyu,.3,.86,0,0,0,-.35),E(G,rt(.115,.115,.13,16),X.siyah,.305,.875,0,0,0,-.35),E(G,rt(.03,.03,.7,8),X.koyu,.36,.34,.12,.2,0,.3),E(G,rt(.03,.03,.7,8),X.koyu,.36,.34,-.12,-.2,0,.3);let tt=Se(G);tt.position.set(w+.42,S+.06,-y*.62),m.add(tt)}let ge=new At;ge.position.set(h*.26+h*.14,p*.5,0),wt.add(ge);let xe=new At,Qt=(h*.24+(58+s*4.6)*u)*(o===2?1.22:1),J=(9+s*.85)*u,Ot=s>=8,$t=Ot?J*.4:J*.5;E(xe,ht(.34,p*.5,Ot?J*2.6:J*2.1,.06),c.koyu,.06,0,0),(Ot?[-J*.62,J*.62]:[0]).forEach(G=>{if(E(xe,rt($t*.86,$t*1.1,Qt,18),X.celik,Qt/2,0,G,0,0,-Math.PI/2),E(xe,rt($t*.6,$t*.6,.02,14),X.siyah,Qt+.004,0,G,0,0,-Math.PI/2),s>=2&&E(xe,rt($t*1.36,$t*1.36,.46,18),c.ana,Qt*.36+.24,0,G,0,0,-Math.PI/2),s>=4&&(E(xe,rt($t*1.55,$t*1.55,.34,18),X.koyu,Qt-.16,0,G,0,0,-Math.PI/2),[-.24,-.1].forEach(tt=>E(xe,ht(.06,$t*1.2,$t*3.2,.01),X.siyah,Qt+tt,0,G)),E(xe,rt($t*.8,$t*.8,.03,14),X.siyah,Qt+.01,0,G,0,0,-Math.PI/2)),a.ry)for(let tt=0;tt<4;tt++)E(xe,rt($t*1.42,$t*1.42,.08,18),X.isin,Qt*.36+.6+tt*.17,0,G,0,0,-Math.PI/2)});let we=Se(xe);ge.add(we);let kt=new en,sn=new Pi,re=nn(0,0,1),_e=nn(0,0,0),z=nn(1,1,1),R=null,st={kok:x,kule:wt,namlu:ge,olcu:{L:d*i.s,yuk:(S+p)*i.s,en:(y+.15)*i.s,tepe:(S+p+Math.max(ue.tepe,a.rk?.75:a.mk?.4:.2))*i.s,bic:l.db?(P+.85)*i.s:0},bic:ue.bic,uz:Qt,goz:nn(h*.34,p+.62,0),icGor(G,tt){wt.children.forEach(Tt=>{Tt!==ge&&(Tt.visible=!G)}),G&&!R&&(R=new le(new xn(.07,.1,Qt,14).rotateZ(-Math.PI/2).translate(Qt/2,0,0),new $n({color:7239549,roughness:.7})),ge.add(R)),R&&R.material.color.set(tt?11845316:7239549),ge.children.forEach(Tt=>{Tt.visible=Tt===R?!!G:!G})},guncelle(G,tt,Tt){ue.adim(G,Tt),nt&&nt.adim(G/i.s),N.offset.x=G/i.s/.62%1,sn.setFromAxisAngle(re,-G/i.s/lt),yt.forEach(([Dt,ft,pt,Lt],q)=>{kt.compose(_e.set(Dt,ft,pt),sn,z.set(Lt,Lt,1)),St.forEach(gt=>gt.setMatrixAt(q,kt))}),St.forEach(Dt=>{Dt.instanceMatrix.needsUpdate=!0}),we.position.x=-tt,jt.rotation.z=ge.rotation.z*.9},ucu(G){return x.updateMatrixWorld(!0),ge.localToWorld(G.set(Qt+.08,0,0))},mili(G){return x.updateMatrixWorld(!0),ge.getWorldPosition(G)},mkUcu(G){return jt.localToWorld(G.set(.8,0,0))},rkUcu(G){return wt.localToWorld(G.set(-h*.3,p+.7,0))},hvUcu(G){return m.localToWorld(G.set(w+.7,S+1,-y*.62))},at(){fi(x),O.dispose(),N.dispose(),Pt.dispose(),me&&(me.map.dispose(),me.dispose())}};return st.guncelle(0,0,0),st}var vh=[["K\u0131rm\u0131z\u0131",11090478],["Turuncu",12871722],["Sar\u0131",13213747],["Ye\u015Fil",5143098],["Turkuaz",3114368],["Mavi",3106467],["Lacivert",2570335],["Mor",6768271],["Pembe",12146815],["Beyaz",13225939],["Gri",7107964],["Siyah",2830132]],ig=Kt(5204856,{roughness:.2,metalness:.4}),hn=Math.PI,la=[-1,1],Xd={};function rg(n){if(!Xd[n]){let t=new ee(vh[n][1]),e=t.clone().lerp(new ee(16777215),.28),i=t.clone().multiplyScalar(.55);Xd[n]={ana:Kt(t,{roughness:.42,metalness:.15}),acik:Kt(e,{roughness:.45}),koyu:Kt(i,{roughness:.55})}}return Xd[n]}function sg(n,t,e=.34,i=3.1){E(n,rt(e,e,i,28),X.beyaz,0,0,0,0,0,-hn/2),[-.36,.2].forEach(s=>E(n,rt(e*1.015,e*1.015,i*.085,28),t.ana,i*s,0,0,0,0,-hn/2)),E(n,rt(e*1.02,e*1.02,.05,28),X.koyu,i*.38,0,0,0,0,-hn/2);let r=[];for(let s=0;s<=14;s++)r.push(new Et(e*Math.cos(s/14*hn/2)**.8,s/14*e*2.9));E(n,new ns(r,28),t.ana,i/2,0,0,0,0,-hn/2),E(n,rt(e*.72,e*.9,.24,24),X.koyu,-i/2-.1,0,0,0,0,-hn/2),E(n,rt(e*.6,e*.6,.03,20),X.siyah,-i/2-.22,0,0,0,0,-hn/2);for(let s=0;s<4;s++){let a=new le(He(We([[-i/2-.12,e*.9],[-i/2+.72,e*.9],[-i/2+.2,e*2.15],[-i/2-.12,e*2.15]]),.05,.012),t.ana),o=new At;o.rotation.x=s*hn/2+hn/4,o.add(a),n.add(o)}}function ag(n,t){let e=rg(t.fr||0),i=t.fs||0,r=t.pr||{},s=.92+(t.gv||1)*.055,a=new At,o=new At;o.rotation.y=hn/2,o.scale.setScalar(s),a.add(o);let l=new At,c=1.18,u=.47,d=[2.05,.82,-1.3,-2.32],f=u;if(E(l,ht(5.7,.26,1,.04),X.koyu,-.1,.8,0),E(l,ht(4.2,.13,2*c,.03),e.koyu,-.92,1.12,0),E(l,ht(4.1,.05,2*c-.24,.02),X.celik,-.92,1.2,0),la.forEach(O=>{[[-1.81,2.1],[.82,1.12]].forEach(([Y,nt])=>{E(l,ht(nt,.07,.5,.02),e.ana,Y,1.03,O*(c-.2))}),E(l,ht(.9,.42,.34,.04),e.ana,-.22,.78,O*(c-.16)),E(l,ht(.7,.05,.02,.01),X.krom,-.22,.86,O*(c+.02)),E(l,ht(.18,.74,.2,.03),X.koyu,-2.92,.78,O*(c-.1)),E(l,rt(.17,.2,.08,14),X.celik,-2.92,.36,O*(c-.1)),E(l,ht(.05,.14,.3,.02),X.stop,-3,1.12,O*(c-.3)),E(l,ht(4,.05,.03,.01),X.beyaz,-.92,1.12,O*(c+.005))}),E(l,He(We([[1.22,.62],[2.86,.62],[2.98,.86],[2.95,1.28],[2.66,2.06],[2.5,2.14],[1.22,2.14]]),2*c-.06,.06),e.ana),E(l,ht(1.2,.07,2*c-.3,.03),e.acik,1.86,2.16,0),E(l,ht(.03,.74,2*c-.42,.01),ig,2.845,1.67,0,0,0,.356),E(l,ht(.05,.76,.06,.01),e.koyu,2.85,1.67,0,0,0,.356),[1.24,1.12,1].forEach(O=>E(l,ht(.05,.05,1.25,.015),X.koyu,2.985,O,0)),E(l,ht(.24,.26,2*c+.08,.05),X.koyu,2.98,.6,0),la.forEach(O=>{E(l,He(We([[1.62,1.36],[2.72,1.36],[2.5,1.98],[1.62,1.98]]),.03,.01),ig,0,0,O*(c-.025)),E(l,ht(.02,1.2,.02,.005),e.koyu,1.5,1.4,O*(c-.02)),E(l,ht(.18,.04,.03,.01),X.krom,1.72,1.24,O*(c-.01)),E(l,ht(.6,.06,.16,.02),X.celik,1.55,.6,O*(c-.04)),E(l,rt(.12,.12,.06,18),X.far,2.99,.98,O*(c-.27),0,0,-hn/2),E(l,ht(.05,.1,.14,.02),X.pirinc,2.98,.78,O*(c-.2)),E(l,rt(.02,.02,.34,6),X.siyah,2.7,1.9,O*(c+.1),O*.9),E(l,ht(.07,.36,.18,.03),X.siyah,2.7,1.72,O*(c+.2)),E(l,rt(.07,.07,1.25+(i>1?.3:0),14),X.krom,1.06,1.8,O*(c-.24)),E(l,rt(.095,.095,.55,14),X.koyu,1.06,1.6,O*(c-.24)),i>1&&(E(l,rt(.07,.07,1.55,14),X.krom,.86,1.95,O*(c-.24)),E(l,ht(.3,.3,.3,.05),e.koyu,.96,1.36,O*(c-.24)))}),[-.6,-.3,0,.3,.6].forEach(O=>E(l,ht(.12,.07,.14,.02),X.pirinc,2.4,2.21,O)),r.db){let O=r.db;E(l,He(We([[.2,0],[.12,.32],[.1,.58],[.16,.86],[.24,.84],[.17,.58],[.19,.32],[.28,.02]]),2*c+.36,.015),O>2?e.ana:X.celik,3.2,.12,0),E(l,ht(.08,.1,2*c+.36,.02),X.krom,3.44,.14,0),la.forEach(Y=>E(l,ht(.6,.12,.12,.02),X.koyu,3.05,.46,Y*.62))}t.kit==="snorkel"&&(E(l,rt(.09,.09,1.7,14),X.koyu,1.32,2.4,-c+.02),E(l,rt(.09,.09,.3,12),X.koyu,1.44,3.22,-c+.02,0,0,hn/2)),t.kit==="filtre"&&(E(l,rt(.24,.24,.5,18),X.pirinc,.96,2.35,0),E(l,rt(.28,.28,.08,18),X.koyu,.96,2.62,0)),r.zh&&la.forEach(O=>{for(let Y=0;Y<3;Y++)E(l,ht(.42,.44,.06,.02),r.zh>2?X.pirinc:e.koyu,-2.4+Y*.5,1.4,O*(c-.01))});let h=null;if(E(l,ht(.05,.36,1.2,.02),X.siyah,-3.03,.9,0),t.pl){let O=Ai(320,84,nt=>{nt.fillStyle="#EDEFF0",nt.fillRect(0,0,320,84),nt.strokeStyle="#22282C",nt.lineWidth=7,nt.strokeRect(4,4,312,76),nt.fillStyle="#2F5C96",nt.fillRect(8,8,26,68),nt.fillStyle="#22282C",nt.font="900 54px Arial,sans-serif",nt.textAlign="center",nt.textBaseline="middle",nt.fillText(t.pl,176,45,268)});h=new $n({map:O,roughness:.6});let Y=E(o,new In(1.06,.28),h,-3.065,.9,0,0,-hn/2,0);Y.userData.dis=1}o.add(Se(l));let p=new At;E(p,rt(u,u,.42,26),X.lastik,0,0,0,hn/2),E(p,rt(u*.6,u*.6,.44,22),e.acik,0,0,0,hn/2),E(p,rt(u*.24,u*.28,.49,14),X.krom,0,0,0,hn/2);for(let O=0;O<6;O++)E(p,rt(u*.09,u*.09,.46,8),X.siyah,Math.cos(O*1.047)*u*.43,Math.sin(O*1.047)*u*.43,0,hn/2);if(r.kp||t.kit==="zincir")for(let Y=0;Y<8;Y++)E(p,ht(.06,.05,.46,.01),t.kit==="zincir"?X.krom:X.koyu,Math.cos(Y*2*hn/8)*u*1,Math.sin(Y*2*hn/8)*u*1,0,0,0,Y*2*hn/8+hn/2);let y=[];d.forEach(O=>la.forEach(Y=>y.push([O,f,Y*(c-.18)])));let x=Se(p).children.slice().map(O=>{let Y=new Ei(O.geometry,O.material,y.length);return Y.receiveShadow=!0,Y.castShadow=!1,o.add(Y),Y}),m=new At;m.position.set(-1.95,1.22,0),o.add(m);let _=new At;E(_,rt(.72,.8,.16,28),X.koyu,0,.06,0),E(_,ht(.9,.22,1.3,.04),e.koyu,0,.22,0),la.forEach(O=>{E(_,He(We([[-.38,.2],[.38,.2],[.14,1.36],[-.14,1.36]]),.13,.03),e.ana,0,0,O*.56),E(_,rt(.13,.13,.2,16),X.krom,0,1.24,O*.6,hn/2)}),m.add(Se(_));let A=new At;A.position.set(0,1.24,0),m.add(A);let S=new At,P=2.55;E(S,ht(3.5,.12,.62,.03),e.koyu,1.05,-.06,0),[-.3,.9,2.1].forEach(O=>E(S,He(We([[-.42,0],[.42,0],[.42,.34],[.33,.36],[.2,.14],[-.2,.14],[-.33,.36],[-.42,.34]]),.12,.02),X.koyu,O,0,0,0,hn/2,0)),la.forEach(O=>{E(S,rt(.15,.15,2.3,18),e.ana,1.35,.02,O*.42,0,0,-hn/2),E(S,rt(.165,.165,.14,18),X.koyu,2.45,.02,O*.42,0,0,-hn/2),E(S,rt(.12,.12,.02,16),X.siyah,2.53,.02,O*.42,0,0,-hn/2),E(S,rt(.165,.165,.1,18),X.koyu,.24,.02,O*.42,0,0,-hn/2)});let w=Se(S);A.add(w);let g=new At,b=.5;(i>2?[-.4,.4]:[0]).forEach(O=>{let Y=new At;sg(Y,e,i>2?.32:.42,i>2?3.1:3.4),Y.position.set(1.15,i>2?b:b+.08,O),g.add(Y)});let B=Se(g);if(A.add(B),r.rd){let O=new At;E(O,rt(.05,.06,.5,10),X.koyu,1.5,2.42,.7),E(O,new _n(.3,18,8,0,7,0,1.1).rotateZ(-hn/2),X.beyaz,1.4,2.76,.7),o.add(Se(O))}let L=new en,V=new Pi,C=nn(0,0,1),F=nn(0,0,0),D=nn(1,1,1),K=null,Z=1,N={kok:a,kule:m,namlu:A,olcu:{L:6.1*s,yuk:3*s,en:(c+.06)*s,tepe:3.5*s,bic:r.db?3.5*s:0},bic:null,uz:P,kamyon:1,goz:nn(1,1.95,0),fuzeDolu(O){Z=O,(!K||!K.visible)&&(B.visible=O>.04),B.position.x=-(1-O)*1.1},icGor(O,Y){o.children.forEach(nt=>{nt!==m&&(nt.visible=!O)}),m.children.forEach(nt=>{nt!==A&&(nt.visible=!O)}),O&&!K&&(K=new le(new xn(.07,.1,P,14).rotateZ(-hn/2).translate(P/2,0,0),new $n({roughness:.7})),A.add(K)),K&&K.material.color.set(Y?11845316:7239549),A.children.forEach(nt=>{nt.visible=nt===K?!!O:!O}),O||N.fuzeDolu(Z)},guncelle(O,Y){V.setFromAxisAngle(C,-O/s/u),y.forEach(([nt,ut,Rt],te)=>{L.compose(F.set(nt,ut,Rt),V,D),x.forEach(lt=>lt.setMatrixAt(te,L))}),x.forEach(nt=>{nt.instanceMatrix.needsUpdate=!0}),w.position.x=-Y*.4},ucu(O){return a.updateMatrixWorld(!0),A.localToWorld(O.set(P+.08,0,0))},mili(O){return a.updateMatrixWorld(!0),A.getWorldPosition(O)},mkUcu(O){return m.localToWorld(O.set(.6,1.5,0))},rkUcu(O){return A.localToWorld(O.set(1.6,b,0))},hvUcu(O){return o.localToWorld(O.set(-2.4,2,0))},at(){fi(a),h&&(h.map.dispose(),h.dispose())}};return N.guncelle(0,0),N}var Yd={};vh.forEach((n,t)=>{[["fz",.4,2.8],["kf",.13,.85]].forEach(([e,i,r])=>{Yd[e+t]=()=>{let s=new At,a=new At;return sg(a,rg(t),i,r),a.rotation.y=hn/2,s.add(a),Se(s)}})});var WS=Kt(3817800,{roughness:.5,metalness:.25}),XS=Kt(5860165,{roughness:.6}),Zd=Kt(12083502,{roughness:.6}),og=Kt(2372412,{roughness:.2,metalness:.3}),Kd=Kt(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),YS=new Ti({color:2764595});function KS(n,t){let e=new At,i=new At,r=[],s=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?XS:WS,l=null;E(i,ht(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),E(i,ht(.26,.1,.46,.04),X.celik,0,.13,.04),E(i,ht(.3,.13,.16,.05),og,0,.02,-.4),E(i,ht(.05,.05,.1,.01),X.stop,0,.06,.42),E(i,rt(.012,.012,.3,6),X.siyah,.09,.28,.2);for(let c=0;c<s;c++){let u=(c+.5)*Math.PI*2/s,d=Math.sin(u)*a,f=Math.cos(u)*a;E(i,ht(.07,.06,a,.02),c%2?X.siyah:o,d/2,.03,f/2,0,u,0),E(i,rt(.055,.075,.16,12),X.celik,d,.08,f),E(i,rt(.078,.078,.03,12),c%2?Zd:X.koyu,d,.02,f);let h=new At;E(h,new Ms(.33,22),X.pervane,0,0,0,-Math.PI/2),E(h,ht(.6,.012,.05,.005),YS),E(h,rt(.03,.03,.05,8),X.krom),h.position.set(d,.19,f),h.userData.y=c%2?1:-1,e.add(h),r.push(h)}if([-1,1].forEach(c=>{E(i,rt(.018,.018,.26,6),X.siyah,c*.2,-.2,-.16,0,0,c*.3),E(i,rt(.018,.018,.26,6),X.siyah,c*.2,-.2,.18,0,0,c*.3),E(i,rt(.02,.02,.62,6),X.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")E(i,ht(.24,.1,.3,.03),X.koyu,0,-.14,0),l=qd(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(E(i,rt(.035,.035,.5,10),X.celik,.12,-.13,-.28,Math.PI/2),E(i,ht(.14,.12,.26,.03),X.koyu,.12,-.12,-.02),E(i,new _n(.085,14,10),og,-.11,-.13,-.3),t){E(i,ht(.18,.13,.34,.04),X.beyaz,0,.24,-.1),E(i,rt(.045,.06,.24,14),X.koyu,0,.24,-.36,-Math.PI/2),E(i,rt(.034,.034,.03,12),Kd,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)E(i,rt(.075,.075,.03,14),Kd,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>E(i,ht(.03,.16,.2,.01),X.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>E(i,ht(.26,.02,.18,.01),Kd,c*.3,.1,.2,0,0,c*.25))}return e.add(Se(i)),e.traverse(c=>{c.isMesh&&c.material!==X.pervane&&(c.castShadow=!0)}),{g:e,perv:r,bomba:l}}function qd(){let n=new At;return E(n,new _n(.2,16,12).scale(1,1.25,1),X.koyu),E(n,rt(.205,.205,.05,16),Zd,0,.02,0),E(n,rt(.05,.12,.16,10),X.celik,0,.27,0),[0,1].forEach(t=>E(n,ht(t?.02:.3,.14,t?.3:.02,.005),Zd,0,.33,0)),Se(n)}var Lr=Math.sin,lg=(n,t)=>Math.max(-t,Math.min(t,n));function cg(n){let t={},e=new Cn({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new le(new xn(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),r=new le(i.geometry,new Cn({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,r.scale.set(.4,.4,1),i.add(r),n.add(i);let s=nn(0,0,0),a=nn(0,0,0);function o(p,y){[["sl",p>=0,p],["bd",!!y,0]].forEach(([x,m,_])=>{let A=t[x];if(A&&(!m||A.lz!==_)&&(A.g.parent&&A.g.parent.remove(A.g),A.g.traverse(S=>{S.isMesh&&S.geometry.dispose()}),delete t[x]),m&&!t[x]){let S=KS(x,Math.max(0,_));t[x]=Object.assign(S,{t:x,lz:_,p:nn(0,0,0),v:nn(0,0,0),a:nn(0,0,0),y:0,rx:0,rz:0,faz:x==="sl"?0:2.4}),S.bomba&&(S.bomba.visible=!0),n.add(S.g)}})}let l=p=>{Object.values(t).forEach(y=>{y.g.parent!==p&&p.add(y.g)})};function c(p,y,x){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*y*13})}function u(p,y,x){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(_=>{let A=_.t==="sl"?-1:1;_.g.position.set(A*(m.en+.75),m.tepe*.8+.5+Lr(y*1.3+_.faz)*.12,_.t==="sl"?-.6:.9),_.g.rotation.set(Lr(y*.9+_.faz)*.05,A*.12+Lr(y*.5)*.1,Lr(y*1.1+_.faz)*.05),_.g.scale.setScalar(1.05),c(_,x||.016)})}function d(p,y,x,m){p.p.set(y,x,m),p.v.set(0,0,0)}function f(p,y,x,m,_,A,S){l(n);let P=A+p.faz*3;s.set(y.x+Lr(P*1.1)*.22+Lr(P*2.3)*.08+(S||0)*.25,y.y+Lr(P*1.7)*.14,y.z+Lr(P*.9+1)*.2).sub(p.p);let w=s.length(),g=Math.min(w*2.6,m);s.multiplyScalar(w>.001?g/w:0).sub(p.v).multiplyScalar(3.4);let b=s.length();b>16&&s.multiplyScalar(16/b),p.a.lerp(s,1-Math.exp(-_*9)),p.v.addScaledVector(p.a,_),p.p.addScaledVector(p.v,_);let L=Math.atan2(-(x.x-p.p.x),-(x.z-p.p.z))-p.y;L=Math.atan2(Lr(L),Math.cos(L));let V=L*(1-Math.exp(-_*4));p.y+=V;let C=Lr(p.y),F=Math.cos(p.y),D=-(p.a.x*C+p.a.z*F),K=-(p.v.x*C+p.v.z*F),Z=p.a.x*F-p.a.z*C,N=p.v.x*F-p.v.z*C;return p.rx+=(lg(-D*.034-K*.026,.62)-p.rx)*(1-Math.exp(-_*7)),p.rz+=(lg(-Z*.034-N*.026-(S||0)*.08,.6)-p.rz)*(1-Math.exp(-_*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,_),w}function h(p,y,x,m,_){if(i.visible=_>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-y,a.y*2-x,a.z*2-m);let A=Math.hypot(y-a.x,x-a.y,m-a.z),S=.8+(p.lz||1)*.3;i.scale.set(S,S,A),e.opacity=.5*_,r.material.opacity=.6*_}return{L:t,kur:o,bag:l,evde:u,birak:d,uc:f,lazer:h,lazerKapa:()=>{i.visible=!1},namlu:(p,y)=>y.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var ZS=[Kt(7241612,{roughness:.55,metalness:.25}),Kt(9071429,{roughness:.75}),Kt(6190432,{roughness:.6,metalness:.15})],qS=Kt(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),Jd={};function JS(n,t){let e=n+"|"+t;if(Jd[e])return Jd[e];let i=ZS[n%3],r=new At,s=new At,a=new At;return[-1,1].forEach(o=>{E(r,ht(.36,.5,1.7,.16),X.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{E(r,rt(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),E(r,rt(.07,.07,.42,10),X.celik,o*.62,.27,l,0,0,Math.PI/2)})}),E(r,ht(.95,.3,1.3,.06),X.koyu,0,.45,0),E(r,rt(.2,.26,.3,14),X.celik,0,.7,0),E(s,ht(1.35,1.25,.85,.1),i,0,1.45,-.55),E(s,ht(1.42,.12,.92,.03),X.koyu,0,2.02,-.55),E(s,ht(1.42,.12,.92,.03),X.koyu,0,.92,-.55),[-1,1].forEach(o=>{E(s,rt(.2,.2,.2,14),X.celik,o*.78,1.78,-.55,0,0,Math.PI/2),E(s,rt(.05,.05,.6,8),X.koyu,o*.42,1.75,-1.05)}),E(s,rt(.13,.16,.18,12),X.celik,0,2.15,-.55),E(s,ht(.86,.6,.66,.1),i,0,2.52,-.52),E(s,ht(.7,.24,.06,.03),X.siyah,0,2.58,-.18),[-1,1].forEach(o=>{E(s,rt(.085,.085,.05,16),qS,o*.18,2.58,-.14,Math.PI/2),E(s,ht(.08,.26,.26,.03),X.koyu,o*.47,2.52,-.52)}),E(s,rt(.018,.018,.42,6),X.siyah,.26,3,-.6),E(s,new _n(.06,10,8),X.kirmizi,.26,3.22,-.6),E(s,ht(.36,.05,.04,.01),X.celik,0,2.33,-.18),E(s,ht(.2,.86,.24,.05),i,-.86,1.38,-.5),E(s,He(We([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),X.celik,-.86,.86,-.5),t?(E(a,ht(.26,.26,.5,.06),i,0,0,0),E(a,rt(.17,.2,.9,16),X.celik,0,0,.6,Math.PI/2),E(a,rt(.22,.22,.12,16),X.koyu,0,0,1,Math.PI/2),E(a,rt(.15,.15,.13,14),X.siyah,0,0,1,Math.PI/2),E(a,new _n(.24,14,10),X.pirinc,0,.26,.05)):(E(a,ht(.2,.2,.86,.05),i,0,0,.3),E(a,rt(.1,.1,.24,12),X.celik,0,0,.78)),Jd[e]={alt:Se(r),ust:Se(s),kol:Se(a)}}function Il(n,t){let e=JS(n,t),i=new At,r=e.alt.clone(),s=e.ust.clone(),a=e.kol.clone();return a.position.set(.9,1.76,-.55),s.add(a),i.add(r,s),{g:i,alt:r,ust:s,kol:a}}function Pl(){let n=new le(new Cr(.95,1.25,36).rotateX(-Math.PI/2),new Cn({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var Nr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function ug(n,t,e){let i=new wr,r=new Gn(42,1,.3,200);i.environment=e,i.environmentIntensity=.42;let s=new Ts(16777215,8091498,1.35),a=new As(16773852,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),a.shadow.normalBias=.05,i.add(s,a,a.target);let o=Ai(64,64,w=>{let g=w.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,"rgba(255,255,255,.95)"),g.addColorStop(.5,"rgba(255,255,255,.5)"),g.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=g,w.fillRect(0,0,64,64)}),l=[];for(let w=0;w<40;w++){let g=new $s(new vs({map:o,transparent:!0,opacity:0,depthWrite:!1}));g.visible=!1,i.add(g),l.push({m:g,t:9})}let c=0,u=(w,g,b,B,L,V=0,C=.5,F=0)=>{let D=l[c++%40];Object.assign(D,{t:0,r:B,vx:V,vy:C,vz:F}),D.m.material.color.set(L),D.m.position.set(w,g,b),D.m.visible=!0},d=null,f=Kt(16777215,{roughness:1,vertexColors:!0}),h=Kt(8017974,{roughness:.95}),p=Kt(13213802,{roughness:.9}),y=Kt(8225414,{roughness:1,flatShading:!0});function x(w,g,b,B){E(w,rt(.14,.2,1,8),h,g,.5,b),[0,1,2].forEach(L=>E(w,new yn(1.5-L*.38,1.6,9),B?m[1]:m[0],g,1.5+L*.95,b))}let m=[Kt(5204803,{roughness:1,flatShading:!0}),Kt(12175564,{roughness:1,flatShading:!0})];function _(w,g,b,B){P();let L=w==="kp"||w==="t1",V=w==="t2",C=n.rng(g*31+w.charCodeAt(0)*7),F=new At,D=b.olcu;i.add(F);let K=L?12898520:V?14529416:11122877;i.background=new ee(K),i.fog=new ys(K,26,95);let Z=w==="kp"?yt=>1.25*Math.exp(-((yt+15)**2)/14):()=>0,N=new In(130,150,40,150).rotateX(-Math.PI/2).translate(0,0,-45),O=N.attributes.position,Y=new Float32Array(O.count*3),nt=new ee(L?13030106:V?12947292:7635021),ut=new ee(L?11715020:V?11763021:6648127),Rt=new ee;for(let yt=0;yt<O.count;yt++){let St=O.getX(yt),wt=O.getZ(yt);O.setY(yt,Z(wt)+Nr(12,45,Math.abs(St))*5),Rt.copy(nt).lerp(ut,.5+.5*Math.sin(St*.31+wt*.17)*Math.sin(St*.07-wt*.23)),Y.set([Rt.r,Rt.g,Rt.b],yt*3)}N.setAttribute("color",new Un(Y,3)),N.computeVertexNormals();let te=new le(N,f);te.receiveShadow=!0,F.add(te);let lt=new At;for(let yt=0;yt<26;yt++){let St=(yt%2?1:-1)*(9+C()*16),wt=12-yt*4+C()*3;if(V||C()<.25){let vt=E(lt,new ji(.6+C()*.9,0),y,St,.3,wt,C()*3,C()*3,0);vt.scale.y=.7}else x(lt,St,wt,L)}if(F.add(Se(lt)),d={tur:w,as:g,T:b,q:F,t:0,yol:0,v:0,ses:B,tepe:Z,sure:5.8,es:b.kok.parent,is:0,kar:L,n:0,x:0},i.add(b.kok),b.kule.rotation.y=0,b.namlu.rotation.z=.1,w==="db"){d.kut=[];for(let yt=0;yt<2+g;yt++){let St=new At,wt=.36+C()*.12,vt=4.6+C()*1.6;E(St,rt(wt,wt,vt,14),h,0,0,0,0,0,Math.PI/2),[-1,1].forEach(Bt=>E(St,rt(wt*.9,wt*.9,.03,14),p,Bt*vt/2,0,0,0,0,Math.PI/2));let _t=Se(St);_t.position.set((C()-.5)*.8,wt,-D.L/2-6-yt*2.4),F.add(_t),d.kut.push({m:_t,r:wt})}}if(w==="zh"){let yt=Il(1,1);yt.g.position.set(-3.5,0,-15),yt.g.rotation.y=-.2,F.add(yt.g),d.rb=yt,d.top=[]}if(w==="pj"){d.hd=[-.42,0,.42].map((St,wt)=>{let vt=new At;E(vt,rt(.9,.9,.12,24),X.beyaz,0,1.7,0,Math.PI/2),E(vt,rt(.6,.6,.13,24),X.kirmizi,0,1.7,.01,Math.PI/2),E(vt,rt(.27,.27,.14,20),X.beyaz,0,1.7,.02,Math.PI/2),E(vt,Me(.14,1.6,.1),h,0,.8,-.05);let _t=Se(vt),Bt=15+wt*1.5;return _t.position.set(-Math.sin(St)*Bt,-3,-Math.cos(St)*Bt),F.add(_t),{m:_t,a:St,g:0}});let yt=new xn(.12,1.5+g*.35,15,24,1,!0).translate(0,-7.5,0).rotateX(Math.PI/2);d.isin=new le(yt,new Cn({color:16774095,transparent:!0,opacity:.2,depthWrite:!1,side:hi})),d.isin.position.set(b.olcu.L*.1,0,0),F.add(d.isin)}w==="rd"&&(d.hd=[[-5,-9],[4.5,-12],[-1,-16]].slice(0,g).map(([yt,St])=>{let wt=E(F,new ji(1.7,0),y,yt,.8,St);wt.scale.set(1.2,.8,.8),wt.castShadow=!0;let vt=Il(yt>0?2:0,0);vt.g.position.set(yt,0,St-1.6),F.add(vt.g);let _t=E(F,new yn(.34,.7,4).rotateX(Math.PI),Kt(14263083),yt,5,St-1.6);return _t.scale.setScalar(.001),{o:_t,u:Math.hypot(yt,St),g:0}}),d.hlk=new le(new Cr(.94,1,64).rotateX(-Math.PI/2),new Cn({color:5148579,transparent:!0,opacity:.55,depthWrite:!1})),d.hlk.position.y=.08,F.add(d.hlk),d.sure=5.4),w[0]==="t"&&(d.yol=-11,d.sure=6.6),w==="mt"&&(d.sure=5.2)}function A(w){if(!d)return!0;let g=d,b=g.T,B=b.olcu;g.t+=w;let L=g.t,V=g.tur[0]==="t",C=g.tur==="db"?2.7:g.tur==="kp"?3.9:g.tur==="mt"?1.2+Nr(.6,3,L)*(6+g.as*1.6):V?Math.min(6,Math.max(0,-g.yol)*1.6):0;g.v+=(C-g.v)*(1-Math.exp(-w*3)),g.yol+=g.v*w;let F=-g.yol,D=B.L*.4,K=g.tepe(F-D),Z=g.tepe(F+D);if(b.kok.position.set(0,Math.max((K+Z)/2,g.tepe(F)-.05),F),b.kok.rotation.set(Math.atan2(K-Z,2*D),0,0),(g.is-=w)<0&&g.v>.6){g.is=.09;let N=g.kar?15134193:11115650;[-1,1].forEach(O=>u(O*B.en*.82,.3+Z,F+B.L*.5,.35+g.v*.05,N,O*.4,.5+g.v*.08,1)),g.tur==="mt"&&[-1,1].forEach(O=>u(O*B.en*.6,B.yuk*.78,F+B.L*.52,.3,8750986,0,1.2,1.2))}if(g.tur==="db"){let O=F-B.bic-.1;g.kut.forEach(Y=>{let nt=Y.m,ut=O-Y.r;nt.position.z>ut&&(nt.rotation.x-=(nt.position.z-ut)/Y.r,Y.deg||(Y.deg=1,g.ses("tik"),u(nt.position.x,.4,nt.position.z,.8,11115650)),nt.position.z=ut),Y.deg&&(O=nt.position.z-Y.r)})}if(g.tur==="zh"){if(g.rb.kol.rotation.x=-(.2+.8*Math.max(0,Math.sin((L-.2)*3.3))),g.n<3&&L>.9+g.n*1.25){let N=E(g.q,new _n(.42,16,12),Kt(10127978),-3.2,2.6,-14.4);N.castShadow=!0;let O=(g.n-1)*.5,Y=B.yuk*.55,nt=F-B.L*.5,ut=.95;g.top.push({m:N,vx:(O+3.2)/ut,vy:(Y-2.6)/ut+4.9*ut,vz:(nt+14.4)/ut,S:ut}),g.n++,g.ses("havan")}g.top.forEach(N=>{N.vy-=9.8*w,N.m.position.x+=N.vx*w,N.m.position.y+=N.vy*w,N.m.position.z+=N.vz*w,(N.S-=w)<=0&&!N.s&&(N.s=1,N.vz*=-.42,N.vx=-N.vx*.6-1.5,N.vy=4.5,g.ses("celik"),u(N.m.position.x,N.m.position.y,N.m.position.z,.5,12104872)),N.m.position.y<.42&&N.s&&(N.m.position.y=.42,N.vy=Math.abs(N.vy)*.45,N.vx*=.8,N.vz*=.8)})}if(g.tur==="pj"){let N=-.62+Nr(.4,4.6,L)*1.24;b.kule.rotation.y=N,g.isin.position.set(0,B.yuk+.35,-.6),g.isin.rotation.set(-.1,N,0),g.hd.forEach(O=>{N>O.a-.1&&!O.s&&(O.s=1,g.ses("tam")),O.g+=((O.s?1:0)-O.g)*(1-Math.exp(-w*4)),O.m.position.y=-3+3*O.g,O.m.rotation.y=O.a})}if(g.tur==="rd"){let N=Nr(.4,3.8,L)*21;g.hlk.scale.set(N+.01,1,N+.01),g.hlk.material.opacity=.55*(1-Nr(15,21,N)),g.hd.forEach(O=>{N>O.u&&!O.s&&(O.s=1,g.ses("tam")),O.g+=((O.s?1:0)-O.g)*(1-Math.exp(-w*5)),O.o.scale.setScalar(Math.max(.001,O.g)),O.o.position.y=3.6+Math.sin(L*2)*.12,O.o.rotation.y=L})}if(V){if(b.kule.rotation.y=Math.sin(Nr(2,5.4,L)*Math.PI*2)*.5,b.namlu.rotation.z=.08+Nr(2.2,4.2,L)*.3-Nr(4.6,5.6,L)*.2,L>4.3&&!g.ates){g.ates=1,g.gr=.32;let N=b.ucu(nn(0,0,0));for(let O=0;O<5;O++)u(N.x,N.y,N.z-O*.3,.45+O*.1,12171700,0,.5,-2-O);g.ses("top")}g.gr=(g.gr||0)*Math.exp(-w*9)}return b.guncelle(g.yol,g.gr||0,L),l.forEach(N=>{if(!N.m.visible)return;if(N.t+=w,N.t>1.5){N.m.visible=!1;return}N.m.position.x+=N.vx*w,N.m.position.y+=N.vy*w,N.m.position.z+=N.vz*w;let O=N.t/1.5;N.m.scale.setScalar(N.r*(1.6+O*3.4)),N.m.material.opacity=.6*Math.min(1,N.t*5)*(1-O)}),L>g.sure}function S(w,g){if(!d)return;let b=d,B=b.T.olcu,L=-b.yol,V=w<g?1.55:1,F=(6.5+B.L*.95)*V;r.aspect=w/g,r.updateProjectionMatrix();let D=-.72,K=B.yuk*1.05+1.2,Z=L,N=L-1.2,O=B.yuk*.5;b.tur==="pj"||b.tur==="rd"?(D=Math.PI-.5,K=B.yuk*1.9+1.5,N=L-6,O=1):b.tur==="zh"?(D=-1.35,K=B.yuk+1.4,N=L-1.6,F*=1.12):b.tur==="mt"?(D=2.45-Nr(0,5,b.t)*.75,N=L+.6,O=B.yuk*.6):b.tur[0]==="t"?(D=-.9+Nr(1,6.4,b.t)*1.7,Z=N=Math.min(L,3)*.6,K=B.yuk*.9+1,O=B.yuk*.62):D=-.82+b.t*.03,r.position.set(Math.sin(D)*F,K,Z-Math.cos(D)*F),r.lookAt(0,O,N),a.target.position.set(0,0,L-3),a.position.set(-9,17,L-12),t.render(i,r)}function P(){if(!d)return;let w=d;d=null,l.forEach(g=>{g.m.visible=!1}),i.remove(w.T.kok),w.T.kok.position.set(0,0,0),w.T.kok.rotation.set(0,0,0),w.es&&w.es.add(w.T.kok),fi(w.q)}return{basla:_,adim:A,ciz:S,bitir:P}}var hg=(n,t)=>t.fk?ag(n,t):ng(n,t),fr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function si(n){return ao(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new ee(e),r=t.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return t.setAttribute("color",new Un(s,3)),t}))}var $S=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function fg(n,t){let e=new dh({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=ea,e.toneMapping=gl,e.toneMappingExposure=.86;let i=new wr,r=new Gn(44,1,.5,420),s=new Gn(44,1,.5,420),a=new io(e),o=a.fromScene(new gh,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new Ts(16777215,8947848,1.2),c=new As(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new ys(16777215,40,190);let u=new Ti({vertexColors:!0,flatShading:!0}),d=new Ti({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],h=0,p=0,y=0,x=1,m=1;function _(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[h])),e.setSize(x,m,!1),c.castShadow=h<4}function A(v){if(p++,y+=v,p<80)return;let T=y/p;p=0,y=0,T>.026&&h<f.length-1&&(h++,_())}let S=null;function P(v,T){x=v,m=T,S&&S(),[r,s].forEach(k=>{k.aspect=v/T,k.fov=v>=T?50:57,k.updateProjectionMatrix()}),_()}function w(v,T){let k=t.rng(T);return Ai(256,256,U=>{for(let H=0;H<4;H++){U.fillStyle=v[Math.floor(k()*3)],U.fillRect(0,H*64,256,64),U.strokeStyle="rgba(80,48,18,.3)",U.lineWidth=2;for(let et=0;et<5;et++){let it=H*64+6+k()*52,Mt=k()*8-4;U.beginPath(),U.moveTo(0,it),U.bezierCurveTo(80,it+Mt,170,it-Mt,256,it),U.stroke()}U.fillStyle="rgba(66,38,14,.75)",U.fillRect(0,H*64,256,3),U.beginPath(),U.arc(12,H*64+32,3.4,0,7),U.arc(244,H*64+32,3.4,0,7),U.fill()}},!0)}let g={a:Kt(16777215,{map:w(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Kt(16777215,{map:w(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Kt(16777215,{map:w(["#80552C","#744A25","#8C6034"],13),roughness:.9})};g.a.userData.kutuUv=g.b.userData.kutuUv=g.k.userData.kutuUv=.42;let b=Kt(5857642,{roughness:.5,metalness:.4}),B=Kt(2365197,{roughness:1}),L=Kt(14997176,{roughness:.95,side:hi}),V=Kt(13482894,{roughness:1}),C=Kt(8226445,{roughness:.4,metalness:.5}),F=[];function D(v){let T=0;for(let k of F){let U=(v-k.z)/k.w;if(U>-.5&&U<.5){let H=Math.cos(U*Math.PI);T+=k.h*H*H}}return T}let K=v=>1-fr(26,62,v),Z=null,N=null,O=null,Y=null,nt=0,ut=new le(new _n(330,24,16),new Cn({side:jn,fog:!1,depthWrite:!1}));ut.renderOrder=-2,i.add(ut);function Rt(v,T,k,U){let H=new Ei(v,T,Math.max(1,k.length)),et=new An;return H.count=k.length,k.forEach((it,Mt)=>{et.position.set(it[0],it[1],it[2]),et.rotation.set(0,it[4]||0,0),et.scale.setScalar(it[3]),it[5]&&(et.scale.y*=it[5]),et.updateMatrix(),H.setMatrixAt(Mt,et.matrix)}),H.castShadow=!!U,H.receiveShadow=!!U,H.frustumCulled=!1,Z.add(H),H}function te(v,T,k,U,H){F=U||[],Z&&(fi(Z),fi(N)),O=$S[v];let et=O,it=t.rng(T*313+7);Z=new At,N=new At,i.add(Z,N),nt=k,i.fog.color.set(et.sis),i.fog.near=45,i.fog.far=et.bitki==="us"||et.bitki==="volkan"?210:230,l.color.set(et.goge[0]),l.groundColor.set(et.goge[1]),l.intensity=et.goge[2],c.color.set(et.gunes[0]),c.intensity=et.gunes[1],ut.material.map&&ut.material.map.dispose();let Mt="#"+new ee(et.sis).getHexString();ut.material.map=Ai(512,512,(Gt,se,Ae)=>{let Be=Gt.createLinearGradient(0,0,0,Ae);if(Be.addColorStop(0,et.gok[0]),Be.addColorStop(.3,et.gok[0]),Be.addColorStop(.42,et.gok[1]),Be.addColorStop(.495,et.gok[2]),Be.addColorStop(.51,Mt),Be.addColorStop(1,Mt),Gt.fillStyle=Be,Gt.fillRect(0,0,se,Ae),et.bitki==="us"){Gt.fillStyle="rgba(215,226,242,.75)";for(let ei=0;ei<190;ei++)Gt.beginPath(),Gt.arc(it()*se,Ae*(.1+it()*.36),.35+it()*.5,0,7),Gt.fill()}}),ut.material.needsUpdate=!0;let Ft=34,Yt=-(k+190),ve=new In(200,Ft-Yt,66,Math.round((Ft-Yt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Ft+Yt)/2),he=ve.attributes.position,Ve=new Float32Array(he.count*3),De=et.yer.map(Gt=>new ee(Gt)),ze=new ee(et.yol),mn=new ee;for(let Gt=0;Gt<he.count;Gt++){let se=he.getX(Gt),Ae=he.getZ(Gt),Be=Math.abs(se),ei=Math.sin(se*.19+Ae*.11)+Math.sin(se*.07-Ae*.17+2)*1.2,gn=fr(13,40,Be)*(2.4+ei*1.7)+Math.max(0,Be-38)*.16+(Be>4?Math.sin(se*.9+Ae*.7)*.05:0)+D(Ae)*K(Be);he.setY(Gt,gn),mn.copy(De[0]).lerp(De[1],fr(-1,1.6,ei)).lerp(De[2],fr(.55,1,Math.sin(se*.37-Ae*.29))*.6),mn.lerp(ze,(1-fr(2.6,5.2,Be))*.85),Ve.set([mn.r,mn.g,mn.b],Gt*3)}ve.setAttribute("color",new Un(Ve,3)),ve.computeVertexNormals();let Ze=new le(ve,new Ti({vertexColors:!0}));Ze.receiveShadow=!0,Z.add(Ze);let Xn=Gt=>{let se=new In(.62,Ft-Yt,1,Math.round((Ft-Yt)/1.6)).rotateX(-Math.PI/2).translate(Gt,.02,(Ft+Yt)/2),Ae=se.attributes.position;for(let Be=0;Be<Ae.count;Be++)Ae.setY(Be,Ae.getY(Be)+D(Ae.getZ(Be)));return se.computeVertexNormals(),se},Fi=[];[-1.05,1.05].forEach(Gt=>Fi.push([Xn(Gt),ze.clone().multiplyScalar(.84)]));let mi=new le(si(Fi),u);mi.receiveShadow=!0,Z.add(mi);let Vr=(Gt,se)=>{let Ae=Math.abs(Gt),Be=Math.sin(Gt*.19+se*.11)+Math.sin(Gt*.07-se*.17+2)*1.2;return fr(13,40,Ae)*(2.4+Be*1.7)+Math.max(0,Ae-38)*.16+D(se)*K(Ae)},Mr=[],fs=[],Np=[],ff=()=>it()<.5?-1:1;for(let Gt=Ft-14;Gt>Yt+20;Gt-=2.1){let se=ff()*(17+it()*it()*62);Mr.push([se,Vr(se,Gt)-.1,Gt,.9+it()*.9,it()*6])}for(let Gt=Ft-10;Gt>Yt+20;Gt-=5.5){let se=ff()*(16.5+it()*40);fs.push([se,Vr(se,Gt)-.2,Gt+it()*3,.8+it()*1.1,it()*6])}for(let Gt=Ft;Gt>Yt+30;Gt-=1.5){let se=ff()*(4.6+it()*13);Np.push([se,Vr(se,Gt),Gt,.12+it()*.22,it()*6,.7])}let To=(Gt,se)=>si([[new ji(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Gt],[new ji(.8,0).translate(1.2,.35,.4),se]]),Up=(Gt,se,Ae)=>si([[rt(.18,.26,1.2,7).translate(0,.6,0),Ae?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Be=>[[new yn(1.7-Be*.36,1.9,8).translate(0,1.9+Be*1,0),Be%2?Gt:se],...Ae?[[new yn(1.2-Be*.26,1.34,8).translate(0,2.2+Be*1,0),"#BFCDD4"]]:[]])]),Ox=(Gt,se)=>si([0,1,2,3].map(Ae=>[rt(2.3-Ae*.35,2.7-Ae*.35,1.8,7).rotateY(Ae).translate(Math.sin(Ae)*.25,.9+Ae*1.75,0),Ae%2?Gt:se]).concat([[rt(2,1.5,.9,7).translate(.2,7.6,0),Gt]])),Sr=et.bitki;if(Sr==="cam"&&(Rt(Up("#3d5234","#33472d"),u,Mr),Rt(To("#7c8078","#6d716a"),u,fs)),Sr==="kar"&&(Rt(Up("#94a9a8","#8b9f9f",!0),u,Mr),Rt(To("#b9c6cf","#abb9c4"),u,fs)),Sr==="kanyon"&&(Rt(Ox("#a35c3e","#b56d48"),u,fs.map(Gt=>[Gt[0]*1.35,Gt[1]-.4,Gt[2],Gt[3],Gt[4]])),Rt(To("#a8623f","#8f5236"),u,Mr.filter((Gt,se)=>se%2)),Rt(si([[new Rr(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Gt=>[[new Rr(.17,.5,3,7).rotateZ(Math.PI/2).translate(Gt*.5,1.2+Gt*.25,0),"#577246"],[new Rr(.17,.7,3,7).translate(Gt*.82,1.65+Gt*.25,0),"#5e7a4c"]])]),u,Mr.filter((Gt,se)=>se%2===0))),Sr==="volkan"&&(Rt(si([[new yn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new yn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),u,Mr.filter((Gt,se)=>se%2)),Rt(To("#4a3a3b","#3d2f31"),u,fs),Rt(si([[new xn(1.5,1.7,.1,9),"#a8482b"],[new xn(.95,1,.13,8),"#c9683a"]]),new Cn({vertexColors:!0}),fs.map((Gt,se)=>[Math.sign(Gt[0])*(15+se*7%9),Vr(15+se*7%9,Gt[2])+.22,Gt[2]-4,1,0]).filter((Gt,se)=>se%2))),Sr==="us"){let Gt=si([[Me(6,3.4,5,0,1.7,0),"#3c4b57"],[new xn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[Me(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),se=si([...[-1,1].flatMap(gn=>[-1,1].map(Ys=>[rt(.1,.12,6,6).translate(gn*.9,3,Ys*.9),"#46535e"])),[Me(2.6,.2,2.6,0,6,0),"#46535e"],[Me(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[Me(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),Ae=si([[Me(.12,1.7,.12,-1.6,.85,0),"#53616b"],[Me(3.2,.09,.06,0,1.45,0),"#5b6973"],[Me(3.2,.09,.06,0,.8,0),"#5b6973"]]),Be=fs.filter((gn,Ys)=>Ys%3===0).map(gn=>[Math.sign(gn[0])*(24+Math.abs(gn[0])*.5),.4+Vr(24+Math.abs(gn[0])*.5,gn[2])*.6,gn[2],1,0]);Rt(Gt,u,Be),Rt(new In(1.5,.7).translate(1.9,2.6,2.56),new Cn({color:12560744}),Be),Rt(se,u,fs.filter((gn,Ys)=>Ys%3===1));let ei=[];for(let gn=Ft;gn>Yt+20;gn-=3.2)ei.push([-15.5,.2,gn,1,Math.PI/2],[15.5,.2,gn,1,Math.PI/2]);Rt(Ae,u,ei),Rt(To("#4a5a5e","#3e4c52"),u,Mr.filter((gn,Ys)=>Ys%3===0))}Rt(new ji(1,0),new Ti({color:new ee(et.yer[1]).lerp(new ee(9079430),.35),flatShading:!0}),Np),Fx(T,k,Vr,H);let Ao=[],Hx=new ee(et.sis);for(let Gt=0;Gt<46;Gt++){let se=-2.9+5.8*(Gt+it()*.7)/46,Ae=215+it()*60,Be=20+it()*34*(.45+Math.min(1,Math.abs(se)*1.5)),ei=new ee(et.dag[Gt%2]).lerp(Hx,(Ae-215)/110+.12),gn=Sr==="kanyon"?new xn(15+it()*9,24+it()*10,Be*.8,7):new yn(26+it()*24,Be,7,3);gn.rotateY(it()*6).translate(Math.sin(se)*Ae,Be*.36-3,-Math.cos(se)*Ae),Ao.push([gn,ei]),Sr==="kar"&&Ao.push([new yn(9+it()*5,Be*.3,7).translate(Math.sin(se)*(Ae-1),Be*.76-2,-Math.cos(se)*(Ae-1)),"#d9e3e9"])}Sr==="volkan"&&(Ao.push([new xn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new xn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Gt,se])=>{for(let Ae=0;Ae<7*se;Ae++){let Be=13+Ae*6.63,ei=70-Ae*9.4,gn=Gt+Math.sin(Ae*1.7)*.07;Ao.push([Me(2.6+Ae*.35,12.4,2.6).rotateX(-.62).rotateY(-gn).translate(52+Math.sin(-gn)*Be*.97,ei,-205+Math.cos(gn)*Be*.97),Ae%2?"#b9552f":"#c26238"])}}));let Gx=new le(si(Ao),new Ti({vertexColors:!0,flatShading:!0,fog:!1}));if(N.add(Gx),Sr==="us"){let Gt=new le(new Ms(15,40),new Cn({fog:!1,map:Ai(256,256,se=>{se.fillStyle="#cdd7e2",se.fillRect(0,0,256,256),se.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(Ae=>{se.beginPath(),se.arc(...Ae,0,7),se.fill()})})}));Gt.position.set(74,96,-260),Gt.lookAt(0,0,0),N.add(Gt)}let zp=[];for(let Gt=0;Gt<13;Gt++){let se=-2.4+4.8*it(),Ae=235,Be=62+it()*60,ei=3.4+it()*3.4;for(let gn=0;gn<5;gn++)zp.push([new cl(1,2).scale(ei*(1.7+it()),ei*(.55+it()*.3),ei).translate(Math.sin(se)*Ae+(gn-2)*ei*1.5,Be+it()*ei*.6,-Math.cos(se)*Ae),"#ffffff"])}let Vx=new le(si(zp),new Ti({color:new ee(et.gok[1]).lerp(new ee(16777215),Sr==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new ee(et.gok[1]).multiplyScalar(.25)}));N.add(Vx),[Z,N].forEach(Gt=>Gt.traverse(se=>{se!==Gt&&(se.updateMatrix(),se.matrixAutoUpdate=!1)})),yt.count=0,St.length=0,xt.forEach(Gt=>{Gt.visible=!1}),Ot()}let lt=170,yt=new Ei(new Jn(1,1,1),Kt(16777215,{roughness:.85}),lt),St=[],wt=new An,vt=new ee;for(let v=0;v<lt;v++)yt.setColorAt(v,vt.set(16777215));yt.count=0,yt.frustumCulled=!1,yt.castShadow=!0,i.add(yt);let _t=["#B9854C","#A97540","#C29158","#8a5a2c"],Bt=Math.random;function ue(v,T,k,U,H,et,it=1){ye.on&&(et=Math.ceil(et*.4),U*=.75);for(let Mt=0;Mt<et;Mt++){let Ft=Bt()*6.28,Yt=Bt()*U*.8;St.push({x:v+Math.cos(Ft)*Yt,y:T+Math.sin(Ft)*Yt,z:k+Bt()*.2,vx:(Math.cos(Ft)*2.6+(Bt()-.5)*2)*it,vy:(2+Math.sin(Ft)*2.4+Bt()*3)*it,vz:(-1.2-Bt()*3.4)*it,a:Bt()*6,b:Bt()*6,va:(Bt()-.5)*9,vb:(Bt()-.5)*7,w:U*(.22+Bt()*.34),h:U*(.12+Bt()*.16),d:.1+Bt()*.08,om:1.5+Bt()*.6,c:H&&Mt%3===0?H:_t[Mt%4]})}St.length>lt&&St.splice(0,St.length-lt)}function be(v){for(let T=St.length-1;T>=0;T--){let k=St[T];k.vy-=12*v,k.x+=k.vx*v,k.y+=k.vy*v,k.z+=k.vz*v,k.a+=k.va*v,k.b+=k.vb*v;let U=D(k.z)+.08;k.y<U&&(k.y=U,k.vy<-1?k.vy*=-.28:k.vy=0,k.vx*=.7,k.vz*=.7,k.va*=.6,k.vb*=.6),(k.om-=v)<=0&&St.splice(T,1)}yt.count=St.length,St.forEach((T,k)=>{let U=Math.min(1,T.om*2.4);wt.position.set(T.x,T.y,T.z),wt.rotation.set(T.a,T.b,T.a*.6),wt.scale.set(T.w*U,T.h*U,T.d*U),wt.updateMatrix(),yt.setMatrixAt(k,wt.matrix),yt.setColorAt(k,vt.set(T.c))}),yt.instanceMatrix.needsUpdate=!0,yt.instanceColor.needsUpdate=!0}let Ce=Ai(64,64,v=>{let T=v.createRadialGradient(32,32,2,32,32,31);T.addColorStop(0,"rgba(255,255,255,.85)"),T.addColorStop(.5,"rgba(255,255,255,.4)"),T.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=T,v.fillRect(0,0,64,64)}),xt=[];for(let v=0;v<44;v++){let T=new $s(new vs({map:Ce,transparent:!0,opacity:0,depthWrite:!1}));T.visible=!1,i.add(T),xt.push(T)}function It(v,T,k,U,H,et,it=0,Mt=0,Ft=0,Yt=.42){for(let ve=0;ve<U;ve++){let he=xt.find(Ve=>!Ve.visible);if(!he)return;he.visible=!0,he.material.color.set(et||O.yol).multiplyScalar(.8),he.material.opacity=0,he.position.set(v+(Bt()-.5)*H,T+(Bt()-.5)*H*.6,k+(Bt()-.5)*H),he.userData={vx:it*(.4+Bt()*.6)+(Bt()-.5)*.7,vy:Mt*(.4+Bt()*.6)+.25+Bt()*.4,vz:Ft*(.4+Bt()*.6)+(Bt()-.5)*.7,r:H*(.8+Bt()*.5),t:0,om:.9+Bt()*.5,g:Yt},he.scale.setScalar(.01)}}function Pt(v){xt.forEach(T=>{if(!T.visible)return;let k=T.userData;if(k.t+=v,k.t>=k.om){T.visible=!1;return}let U=k.t/k.om;k.vx*=Math.exp(-v*2),k.vz*=Math.exp(-v*2),T.position.x+=k.vx*v,T.position.y+=k.vy*v,T.position.z+=k.vz*v,T.scale.setScalar(k.r*(.8+U*1.5)),T.material.opacity=Math.min(1,U*7)*(1-U)*k.g})}let Zt={};function Ut(v,T,k,U,H){let et=[v,T,k,U,H].join("|");if(Zt[et])return Zt[et];let it=v==="kapak"?t.kapak(64):t.tahta(v,64,T,k,U,H),Mt=new js(it);Mt.colorSpace=ui,Mt.anisotropy=4;let Ft=Kt(16777215,{map:Mt,alphaTest:.5,roughness:.8});return Ft.userData.oran=it.olcu/64,Zt[et]=Ft}let me=(()=>{let v=new es;return v.moveTo(-1,.9),v.lineTo(0,1),v.lineTo(1,.9),v.lineTo(.94,-.15),v.quadraticCurveTo(.7,-.75,0,-1),v.quadraticCurveTo(-.7,-.75,-.94,-.15),v.closePath(),v})(),jt={yuvarlak:new xn(1,1,.2,32).rotateX(Math.PI/2),kare:new Jn(2,2,.2),kalkan:new ta(me,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};jt.kapak=jt.yuvarlak;let ge=new In(1,1),xe=new Jn(1,1,1),Qt=[],J=[];function Ot(){Vt.visible=Fe.visible=!1,re.forEach(v=>{v.visible=!1}),G([],0),Qt.forEach(v=>i.remove(v)),Qt=[],J.forEach(v=>fi(v.g)),J=[],li&&(fi(li.g),li=null),Lp(),Object.values(So).forEach(v=>v.forEach(T=>{T.visible=!1}))}let $t=new _n(.5,18,14),we={kar:Kt(14542572,{roughness:.95}),cam:Kt(11106618),kanyon:Kt(6258566),volkan:Kt(10129034),us:Kt(9075270)},kt=()=>{let v=new le($t,we[O.bitki]);return v.castShadow=!0,i.add(v),Qt.push(v),v},sn=()=>we[O.bitki].color.getHex(),re=[Pl(),Pl(),Pl(),Pl()];re.forEach(v=>i.add(v));let _e=(v,T,k,U)=>{let H=re[v];H.visible=U>.01,H.visible&&(H.position.set(T,D(k)+.09,k),H.material.opacity=.8*U)},z=new yn(.26,.5,4).rotateX(Math.PI),R=Kt(14263083,{roughness:.6}),st=[0,1,2].map(()=>{let v=new le(z,R);return v.visible=!1,i.add(v),v}),G=(v,T)=>st.forEach((k,U)=>{let H=v[U];k.visible=!!H,H&&(k.position.set(H.x,H.y+H.r+(H.guc?2.1:H.tip==="robot"?1.3:.55)+Math.sin(T*2)*.08,H.z),k.rotation.y=T*.8)});function tt(v,T,k){let U=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let H=0;H<20;H++){let et=Bt()*6.28;St.push({x:v+Math.cos(et)*.5,y:T-.7+Bt()*1.7,z:k-.4+Bt()*.4,vx:Math.cos(et)*2.6,vy:2+Bt()*3.4,vz:Math.sin(et)*2.2,a:Bt()*6,b:Bt()*6,va:(Bt()-.5)*6,vb:(Bt()-.5)*5,w:.25+Bt()*.4,h:.18+Bt()*.3,d:.14+Bt()*.2,om:1.9+Bt()*.7,c:U[H%4]})}}function Tt(v){if(v.tip==="fici"){Lx(v);return}let T=new At,k=new At;T.add(k),T.userData={tb:k,k:""},v.nes=T;let U=v.kilit?"kapak":v.sekil,H=new le(jt[U],v.zirh||v.kilit?b:g.k);H.scale.set(v.r*(v.zirh?1.05:.99),v.r*(v.zirh?1.05:.99),1),H.castShadow=!0,H.receiveShadow=!0;let et=new le(ge,Ut(U,v.renk,0,v.no,v.zirh));if(et.position.z=.108,et.receiveShadow=!0,k.add(H,et),T.userData.yz=et,T.userData.bd=H,v.tip==="robot"){let it=Il(v.tn,v.atar);T.add(it.g),T.userData.rb=it,v.guc&&(T.userData.cb=pt(T),it.g.scale.setScalar(1.16))}if(v.tip==="balon"){let it=Dx(v.renk).clone();it.position.y=v.r,T.add(it)}if(v.tip==="araba"){let it=new le(xe,g.a);it.castShadow=!0,T.add(it),T.userData.kz=it;let Mt=new At;E(Mt,Me(1.9,.3,1.1),g.b,0,.62,0),[-.6,.6].forEach(Yt=>[-.5,.5].forEach(ve=>E(Mt,rt(.3,.3,.16,14),X.siyah,Yt,.3,ve,Math.PI/2)));let Ft=Se(Mt);Ft.traverse(Yt=>{Yt.castShadow=!0}),T.add(Ft),T.userData.ar=Ft}if(v.tip==="dik"||v.tip==="cik"||v.tip==="kacak"){let it=new le(xe,g.a);if(it.castShadow=!0,T.add(it),T.userData.kz=it,v.tip!=="cik"){let Mt=new le(xe,g.k);Mt.castShadow=!0,T.add(Mt),T.userData.ay=Mt}}v.tip==="ip"&&[-1,1].forEach(it=>{let Mt=new le(xe,V);T.add(Mt),T.userData["i"+it]=Mt}),i.add(T),Qt.push(T)}let Dt=[2238508,13208110,15327172].map(v=>new Cn({color:v,fog:!1})),ft=new In(1,1),pt=v=>{let T=new At;return Dt.forEach((k,U)=>{let H=new le(ft,k);H.position.z=U*.012,T.add(H)}),T.children[0].scale.set(2.14,.34,1),T.children[2].scale.set(.05,.34,1),T.children[2].position.x=-1+2*.35,v.add(T),T};function Lt(v){v.nes&&(i.remove(v.nes),Qt=Qt.filter(T=>T!==v.nes),v.nes=null)}function q(v,T){let k=v.nes;if(!k)return;let U=k.userData;if(v.tip==="fici"){Nx(v,T);return}let H=(v.k===void 0?1:v.k)*(v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)));if(v.k!==void 0&&k.scale.setScalar(.3+.7*H),k.visible=H>.01,!k.visible)return;let et=v.kilit?"kapak":v.sekil,it=Math.max(0,Math.min(3,Math.ceil((1-v.hp/v.mhp)*3))),Mt=et+it;if(U.k!==Mt){U.k=Mt;let he=Ut(et,v.renk,et==="kapak"?0:it,v.no,v.zirh);U.yz.material=he,U.yz.scale.setScalar(he.userData.oran*v.r),et!=="kapak"&&U.bd.geometry!==jt[et]&&(U.bd.geometry=jt[et])}let Ft=1-(1-H)*(1-H),Yt=v.tip==="dik"||v.tip==="kacak"||v.tip==="cik"||v.tip==="araba";U.ar&&U.ar.position.set(0,-v.y,-.25);let ve=Yt?(1-Ft)*(v.y+v.r+.4):0;if(k.position.set(v.x,v.y-ve,v.z),U.tb.scale.setScalar(Yt?1:.25+.75*Ft),U.tb.rotation.set(-v.sal*.16+Math.sin(T*11)*v.sal*.05,Yt?Math.PI*(1-fr(.62,1,H)):0,(v.a||0)*.6+(v.don||0)),U.cb){let he=Math.max(.001,v.hp/v.mhp),Ve=U.cb.children[1];U.cg=(U.cg===void 0?1:U.cg)+(he-(U.cg===void 0?1:U.cg))*.14,Ve.scale.set(2*U.cg,.2,1),Ve.position.x=-1+U.cg,U.cb.position.set(0,2.55,.3)}if(U.rb){let he=U.rb;he.g.position.y=-v.y,he.alt.rotation.y=v.ay||0,he.ust.rotation.z=(v.eg||0)+Math.sin(T*11)*v.sal*.03,he.kol.rotation.x=-(v.kolA||0)+(v.atar?0:.7),k.scale.setScalar(.6+.4*Ft)}if(U.kz){let he=v.y-0;U.kz.scale.set(.2,he+.2,.16),U.kz.position.set(0,-he/2,-.2),U.ay&&(U.ay.scale.set(1,.16,.5),U.ay.position.set(0,-v.y+.08,-.2))}v.tip==="ip"&&[-1,1].forEach(he=>{let Ve=U["i"+he],De=he*v.r*.55,ze=v.r*.6,mn=v.bx+he*v.r*.55-v.x,Ze=v.by-v.y,Xn=Math.hypot(mn-De,Ze-ze);Ve.scale.set(.055,Xn*Ft,.055),Ve.position.set((De+mn)/2,(ze+Ze)/2,0),Ve.rotation.z=-Math.atan2(mn-De,Ze-ze)})}function gt(v,T){let k=new At;v(k);let U=Se(k);U.position.z=T,i.add(U);let H={g:U,gel:0,git:null,h:9};return J.push(H),H}let dt=(v,T,k,U)=>gt(H=>{k.forEach(it=>{E(H,Me(T-v+.5,.12,.12),C,(v+T)/2,it,-.26),E(H,Me(T-v+.5,.05,.2),b,(v+T)/2,it-.09,-.26)});let et=Math.max(...k)+.6;[v-.35,T+.35].forEach(it=>{E(H,Me(.34,et,.34),b,it,et/2,-.26),E(H,Me(.9,.2,1.1),g.k,it,.1,-.26)})},U),Ht=(v,T,k,U)=>gt(H=>{E(H,Me(T-v+1.6,.38,.38),g.a,(v+T)/2,k+.2,0),[v-.3,T+.3].forEach((et,it)=>{E(H,Me(.4,k+.4,.4),g.a,et,k/2+.2,0),E(H,Me(.24,1.9,.24),g.k,et+(it?-.65:.65),k-.65,0,0,0,it?-.78:.78),E(H,Me(1.3,.24,1.3),g.k,et,.12,0),[-1,1].forEach(Mt=>E(H,Me(.2,1.5,.2),g.k,et,.7,Mt*.45,Mt*.6))})},U),Nt=(v,T)=>gt(k=>{v.forEach(([U,H])=>{let et=fe(H).clone();et.position.set(U,H/2,.55),k.add(et),et.children.forEach(it=>{it.geometry=it.geometry.clone()})})},T),zt={};function fe(v){if(zt[v])return zt[v];let T=new At,k=v*.13;E(T,Me(v*.94,v*.94,v*.94),g.b);for(let U of[-1,1])for(let H of[-1,1])E(T,Me(v,k,k),g.k,0,U*(v-k)/2,H*(v-k)/2),E(T,Me(k,v,k),g.k,U*(v-k)/2,0,H*(v-k)/2),E(T,Me(k,k,v),g.k,U*(v-k)/2,H*(v-k)/2,0);return[-1,1].forEach(U=>{E(T,Me(k,v*1.2,k*.7),g.k,0,0,U*v*.465,0,0,.785),E(T,Me(k*.7,v*1.2,k),g.k,U*v*.465,0,0,.785,0,0)}),zt[v]=Se(T)}function Ue(v,T,k){let U=fe(k).clone();return U.position.set(v,k/2+D(T),T),U.rotation.y=v*7%.6,i.add(U),Qt.push(U),U}let Ct=[new $n({color:8017974,roughness:.95}),new $n({color:13213802,roughness:.9}),new $n({color:8225414,roughness:1,flatShading:!0})],de={};function Ne(v,T,k,U){let H=k+"_"+U;if(!de[H]){let it=new At;U?(E(it,rt(k,k,U,14),Ct[0],0,0,0,0,0,Math.PI/2),[-1,1].forEach(Mt=>{E(it,rt(k*.86,k*.86,.04,14),Ct[1],Mt*U/2,0,0,0,0,Math.PI/2),E(it,rt(.09,.12,.5,8),Ct[0],Mt*U*.22,k+.08,0,.3,0,.3*Mt)})):E(it,new ji(k,0),Ct[2]),de[H]=Se(it),de[H].traverse(Mt=>{Mt.isMesh&&(Mt.castShadow=!0)})}let et=de[H].clone();return et.position.set(v,k+D(T),T),et.rotation.order="YXZ",i.add(et),Qt.push(et),et}let Vt=new le(new xn(.1,1,1,24,1,!0).translate(0,-.5,0).rotateX(Math.PI/2),new Cn({color:16773314,vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1,side:hi}));{let v=Vt.geometry,T=v.attributes.position,k=new Float32Array(T.count*4);for(let U=0;U<T.count;U++)k.set([1,1,1,T.getZ(U)<-.5?0:1],U*4);v.setAttribute("color",new Un(k,4))}Vt.visible=!1,i.add(Vt);let Fe=new le(new Cr(.36,.64,32),new Cn({color:14856764,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,side:hi}));Fe.renderOrder=5,Fe.visible=!1,i.add(Fe);function Wn(v,T){if(Vt.visible=v>0&&!ye.on,!Vt.visible)return;let k=Y.olcu,U=Y.kok.position,H=1.3+v*.45;Vt.position.set(U.x,U.y+k.yuk*.98,U.z-.6),Vt.rotation.set(-.07,T,0,"YXZ"),Vt.scale.set(H,H,15+v*3)}let Zi=nn(0,0,0);function ec(v,T){let k=x<m;Zi.set(T.x+(v.x-T.x)*(k?.4:.1),16,T.z+(k?22:20)),r.position.copy(Zi),r.lookAt(Zi.x,4,T.z-1),r.updateMatrixWorld(!0)}function Mo(v){Fe.visible=!!v,v&&(Fe.position.set(v.x,v.y,v.z),v.yer?Fe.rotation.set(-Math.PI/2,0,0):Fe.rotation.set(0,0,0),Fe.scale.setScalar((v.yer?1.7:1.3)*(1+r.position.distanceTo(Fe.position)/30)),Fe.material.color.set(v.on?7323466:14856764))}let tf=Kt(5998487,{roughness:.22,metalness:.25,transparent:!0,opacity:.86}),nc=Kt(8022860,{roughness:1}),ic=Kt(8751756,{roughness:1,flatShading:!0});function Or(v,T){let k=new At;E(k,new In(120,T+1.6).rotateX(-Math.PI/2),nc,0,.045,0);let U=E(k,new In(120,T).rotateX(-Math.PI/2),tf,0,.085,0);U.receiveShadow=!0;let H=[];for(let it=0;it<16;it++){let Mt=(it%2?1:-1)*(4.8+Bt()*14),Ft=new le(new ji(.3+Bt()*.4,0),ic);Ft.position.set(Mt,.1,(Bt()<.5?-1:1)*T*.5+Bt()*.6),Ft.scale.y=.6,H.push(Ft)}let et=new At;return H.forEach(it=>et.add(it)),k.add(Se(et)),k.position.set(0,0,v),Z.add(k),k}function pa(v){i.remove(v),Qt=Qt.filter(T=>T!==v)}function rc(v){for(let T=J.length-1;T>=0;T--){let k=J[T];if(k.git!==null){if(k.git+=ye.on?9:v,k.git>1.4){fi(k.g),J.splice(T,1);continue}k.g.position.y=-fr(.1,1.4,k.git)*11}else k.gel=Math.min(1,k.gel+v*1.6),k.g.position.y=-(1-fr(0,1,k.gel))*11}}function sc(){J.forEach(v=>{v.git===null&&(v.git=0)})}let li=null,pe=1/40,ef=(v,T)=>new In(v*pe,T*pe);function Gs(v){let T=new At;return v.forEach(k=>{let U=new At;k({k:(Mt,Ft,Yt,ve,he,Ve,De=0,ze=0,mn=0,Ze=0)=>E(U,ht(ve*pe,he*pe,Ve*pe,.05),Mt,(Ft+ve/2-190)*pe,(400-Yt-he/2)*pe,De*pe,mn,Ze,ze),s:(Mt,Ft,Yt,ve,he,Ve=0,De)=>E(U,rt(ve*pe,(De||ve)*pe,he*pe,26),Mt,(Ft-190)*pe,(400-Yt)*pe,Ve*pe,Math.PI/2),q:U,g:(Mt,Ft,Yt,ve,he=0,Ve=0,De=0,ze=0)=>E(U,Mt,Ft,(Yt-190)*pe,(400-ve)*pe,he*pe,Ve,De,ze)});let H=Se(U),et=new ki().setFromObject(H),it=et.getCenter(nn(0,0,0));H.children.forEach(Mt=>Mt.geometry.translate(-it.x,-it.y,-it.z)),H.position.copy(it),H.userData={o:it.clone()},T.add(H)}),T}let nf={kale:{on:66,kur:()=>{let v=(T,k)=>U=>{U.k(g.a,T,40,96,360,96);for(let H=0;H<3;H++)[-1,1].forEach(et=>U.k(g.b,T-4+H*38,14,28,32,24,et*40));[-1,1].forEach(H=>U.k(g.b,T-6+(H>0?80:0),14,28,32,24,0)),U.k(g.k,T-6,40,108,12,108),U.k(g.k,T-6,178,108,12,106),U.k(g.k,T-8,376,112,24,112),U.k(B,T+40,316,16,46,100),U.k(g.k,T+45,-46,6,62,6),U.g(He(We([[0,0],[1.3,-.35],[0,-.75]]),.06,0),k,T+51,-44,0)};return[v(14,X.kirmizi),v(270,X.kirmizi),T=>{T.k(g.b,106,128,84,272,60),T.k(g.k,106,126,84,10,70),[110,152].forEach(k=>T.k(g.a,k,100,30,30,26,18))},T=>{T.k(g.b,190,128,84,272,60),T.k(g.k,190,126,84,10,70),[196,239].forEach(k=>T.k(g.a,k,100,30,30,26,18))},T=>{T.k(B,146,318,88,82,64),T.g(rt(44*pe,44*pe,64*pe,24),B,190,322,0,Math.PI/2),[158,180,202,222].forEach(k=>T.k(b,k-3,292,6,108,6,34)),[330,364].forEach(k=>T.k(b,146,k,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let v=(k,U,H)=>et=>{et.g(rt(5*pe,7*pe,H*pe,12),g.k,k,U+H/2,0)},T=(k,U,H,et)=>it=>{let Mt=new xn(H*.62*pe,H*.62*pe,et*pe,14,1,!0,-.95,1.9).scale(1,1,.55);it.g(Mt,L,k+H/2,U+et/2,-14),it.k(g.k,k-8,U-5,H+16,9,9,4),it.k(g.k,k-4,U+et-3,H+8,7,7,4)};return[k=>{k.g(He(We([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),g.a,190,400,0),k.g(He(We([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),g.k,190,400,0),k.g(He(We([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),g.k,190,400,0),[120,160,220,260].forEach(U=>{k.k(B,U-11,334,22,20,126),k.g(rt(6*pe,6*pe,30*pe,12),b,U,344,70,Math.PI/2)})},k=>{k.k(g.b,292,196,62,50,90),k.k(g.k,288,190,70,9,98)},v(96,10,250),v(286,24,220),v(190,0,260),T(34,40,124,140),T(226,50,120,140),T(140,18,100,120),k=>{k.k(g.k,-40,214,78,9,9,0,.32),k.g(He(We([[0,0],[1.3,-.35],[0,-.75]]),.06,0),X.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[v=>{let T=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([k,U])=>new Et(k,U));v.g(new ns(T,20).rotateZ(-Math.PI/2),g.a,190,140,0),[90,160,240,310].forEach((k,U)=>v.g(new Vn([1.24,1.26,1.12,.8][U],.05,6,26),g.k,k,140,0,0,Math.PI/2)),v.g(new _n(.55,18,12,0,7,0,1.6),X.isin,160,96,0)},v=>v.k(g.b,86,206,208,14,300,0,0),v=>v.k(g.b,96,74,176,12,270,-10,0),v=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([T,k])=>v.k(g.k,T,80,8,134,8,k*96))},v=>{v.g(He(We([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),g.b,340,150,0),v.k(g.b,318,132,52,9,130,0)},v=>{v.k(b,2,62,10,164,20,0,0),v.g(rt(.36,.3,.5,16),X.kirmizi,6,144,0,0,0,Math.PI/2)},v=>{[140,210].forEach(T=>{v.k(g.k,T,220,8,36,8,30),v.k(g.k,T,220,8,36,8,-30)}),[-34,34].forEach(T=>v.s(X.siyah,178,262,17,12,T))}]},cark:{on:34,kur:()=>{let v=(k,U)=>{let H=new es;return H.absarc(0,0,164*pe,k,U,!1),H.absarc(0,0,122*pe,U,k,!0),H.closePath(),He(H,1,.05)},T=[k=>{k.s(g.k,190,172,62,48),k.s(b,190,172,30,62)}];for(let k=0;k<4;k++)T.push(U=>{U.g(v(k*Math.PI/2,(k+1)*Math.PI/2),k%2?g.a:g.b,190,172,0),[.25,.75].forEach(H=>{let et=(k+H)*Math.PI/2;U.g(Me(122*pe,.55,.5,61*pe,0,0),g.k,190,172,0,0,0,et)});for(let H=0;H<4;H++){let et=(k+(H+.5)/4)*Math.PI/2;U.g(Me(.22,.9,1.3,167*pe,0,0),g.k,190,172,0,0,0,et)}});return T}},robot:{on:62,kur:()=>[v=>{v.k(g.b,134,14,112,104,96),v.k(g.k,128,8,124,10,106),[156,206].forEach(T=>{v.k(B,T-2,92,28,12,100)}),v.k(b,120,44,14,38,40),v.k(b,246,44,14,38,40),v.k(b,186,-24,8,36,8),v.s(X.kirmizi,190,-28,9,14)},v=>{v.k(g.a,104,140,172,166,110),v.k(g.k,98,136,184,12,120),v.k(g.k,98,296,184,14,120),v.k(b,172,116,36,26,40)},v=>{v.k(g.b,22,150,56,128,70),v.k(g.k,76,172,30,26,34),v.k(g.k,16,144,68,14,82),v.k(b,26,276,14,34,40),v.k(b,60,276,14,34,40)},v=>{v.k(g.b,302,150,56,128,70),v.k(g.k,274,172,30,26,34),v.k(g.k,296,144,68,14,82),v.k(b,306,276,14,34,40),v.k(b,340,276,14,34,40)},v=>{v.k(g.a,98,306,58,78,76),v.k(g.k,88,378,76,22,116,10)},v=>{v.k(g.a,224,306,58,78,76),v.k(g.k,214,378,76,22,116,10)}]}};function ac(v,T,k,U,H){let et=nf[v],it=new At,Mt=Gs(et.kur()),Ft=t.DEV[v].don?172:200;Mt.position.y=-(400-Ft)*pe;let Yt=new At;return Yt.add(Mt),it.add(Yt),it.scale.setScalar(T*40),it.position.set(k,U+(400-Ft)*T,H),i.add(it),li={g:it,dn:Yt,ic:Mt,tip:v,t:0,dus:!1,gel:0,y0:U+(400-Ft)*T,h:11},t.DEV[v].don&&(li.tk=gt(ve=>{let he=U+(400-Ft)*T;[-1,1].forEach(Ve=>{[-1,1].forEach(De=>E(ve,Me(.42,Math.hypot(he,2.2)+.4,.34),g.k,De*1.1+k,he/2,Ve*1-.15,0,0,De*Math.atan2(2.2,he))),E(ve,Me(5.2,.3,.7),g.a,k,.15,Ve*1-.15)})},H)),t.DEV[v].asili&&(li.tk=Ht(k-220*T,k+220*T,U+432*T,H-.3)),et.on*T}function oc(v,T){if(!li)return;let k=li;if(k.gel=Math.min(1,k.gel+v*.9),!k.dus){k.g.position.y=k.y0-(1-fr(0,1,k.gel))*12,k.dn.rotation.z=-T;return}k.t+=v,k.ic.children.forEach((U,H)=>{let et=U.userData;et.v||(et.v=nn(et.o.x*.16+(H*37%7-3)*.03,.3+H%3*.12,.25+H%2*.2),et.w=nn(.16+H%3*.06,.05,-Math.sign(et.o.x||1)*(.14+H%4*.04))),!(k.t<H*.09)&&(et.v.y-=v*1.9,U.position.addScaledVector(et.v,v),U.rotation.x+=et.w.x*v,U.rotation.z+=et.w.z*v)}),k.t>3.4?(fi(k.g),li=null):k.t>1.8&&(k.g.position.y-=v*4*(k.t-1.8))}function rf(){li&&(li.dus=!0)}let So={},ma={...Yd,top:()=>{let v=new At;return E(v,rt(.17,.19,.6,14),X.pirinc,0,0,.1,-Math.PI/2),E(v,new yn(.17,.42,14),X.koyu,0,0,-.4,-Math.PI/2),Se(v)},ry:()=>{let v=new At;return E(v,rt(.17,.19,.7,14),X.isin,0,0,.1,-Math.PI/2),E(v,new yn(.17,.5,14),X.beyaz,0,0,-.48,-Math.PI/2),Se(v)},mk:()=>{let v=new At;return E(v,rt(.045,.05,.5,8),X.pirinc,0,0,0,-Math.PI/2),Se(v)},rk:()=>{let v=new At;return E(v,rt(.14,.14,.8,12),X.beyaz,0,0,.1,-Math.PI/2),E(v,new yn(.14,.34,12),X.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(T=>E(v,Me(T?.03:.5,T?.5:.03,.26),X.kirmizi,0,0,.42)),Se(v)},hv:()=>{let v=new At;return E(v,new _n(.3,16,12),X.koyu),E(v,rt(.12,.2,.3,10),X.celik,0,0,.32,-Math.PI/2),Se(v)}};ma.dr=ma.mk,ma.bm=qd;let Vs=cg(i);function I(v){let T=So[v]||(So[v]=[]),k=T.find(U=>!U.visible);return k||(k=ma[v](),k.traverse(U=>{U.receiveShadow=!1}),i.add(k),T.push(k)),k.visible=!0,k}let j=nn(0,0,0);function ct(v,T,k,U,H,et,it,Mt){v.position.set(T,k,U),v.lookAt(j.set(T-H,k-et,U-it)),v.scale.setScalar(Mt)}let at=(v,T,k,U)=>{let H=new Ei(new _n(U,8,6),new Cn({color:T,transparent:!0,opacity:k,depthWrite:!1}),v);return H.frustumCulled=!1,H.visible=!1,i.add(H),H},ot=at(60,16777215,.8,.085),Xt=at(60,16777215,.3,.06);function ie(v,T){if(v.visible=!!T&&T.length>2,!v.visible)return;let k=Math.min(60,T.length/3|0);v.count=k;for(let U=0;U<k;U++)wt.position.set(T[U*3],T[U*3+1],T[U*3+2]),wt.rotation.set(0,0,0),wt.scale.setScalar(1+U*.045),wt.updateMatrix(),v.setMatrixAt(U,wt.matrix);v.instanceMatrix.needsUpdate=!0}let Wt=v=>ie(ot,v),qt=v=>ie(Xt,v),ce=[Kt(12165228,{roughness:1}),Kt(10849628,{roughness:1})],Ie=Kt(13214780,{roughness:.7}),Ge=Kt(10127954,{roughness:.8}),ae=new Rr(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),Ye=(v,T)=>gt(k=>{v.forEach(U=>{let H=Math.round(U.h/.42),et=Math.max(2,Math.round(U.w/.95));for(let it=0;it<H;it++)for(let Mt=0;Mt<et;Mt++)E(k,ae,ce[(it+Mt)%2],U.x-U.w/2+(Mt+.5)*U.w/et+(it%2?.12:-.12),.2+it*.42,U.z-T)})},T),zn=(v,T,k,U)=>{let H=new At,et=new At;E(H,Me(.14,9,.14),b,-v/2-.14,4.5,0),E(H,Me(.14,9,.14),b,v/2+.14,4.5,0),E(et,Me(v,T,.16),C,0,0,0),[-.3,.3].forEach(Mt=>E(et,Me(v,T*.1,.02),Ge,0,T*Mt,.1)),et.name="p";let it=Se(et);return H.add(it),H.position.set(k,0,U),H.userData.p=it,i.add(H),Qt.push(H),H},pn=(v,T,k,U,H)=>{let et=new At,it=new At;E(it,new Vn(U*.62,.13,6,36),g.k);for(let Ft=0;Ft<H;Ft++)E(it,Me(U,.22,.2,U/2,0,0),g.k,0,0,0,0,0,Ft*6.2832/H);E(it,rt(.42,.42,.5,16),b,0,0,0,Math.PI/2);let Mt=Se(it);return Mt.position.set(0,T,-.35),et.add(Mt),[-1,1].forEach(Ft=>E(et,Me(.32,Math.hypot(T,1.5)+.2,.3),g.a,Ft*.75,T/2,-.75,0,0,Ft*Math.atan2(1.5,T))),et.position.set(v,0,k),et.userData.d=Mt,i.add(et),Qt.push(et),et},dn=v=>pa(v),bn=null;function oe(v,T){bn&&i.remove(bn);let k=new At,U=new At,H=D(v);E(k,Me(.36,1.5,.36),b,-T,.75,0),E(k,Me(.3,1.1,.3),b,T,.55,0);let et=6,it=Mt=>{let Ft=new At;for(let ve=0;ve<et;ve++)E(Ft,Me(T/et-.01,.2,.16,Mt*(ve+.5)*T/et,0,0),ve%2?b:Ie);let Yt=Se(Ft);return Yt.position.set(-Mt*T,1.05,0),k.add(Yt),Yt};k.userData.k=[it(1),it(-1)],k.position.set(0,H,v),i.add(k),bn=k}function ci(v){bn&&bn.userData.k.forEach((T,k)=>{T.rotation.z=(k?-1:1)*v*1.35})}function an(){bn&&i.remove(bn),bn=null}function Hr(v){return Vs.bag(i),Y&&Y.at(),Y=hg(t,v),i.add(Y.kok),Y}let Zn=()=>x<m?0:1.3+Y.olcu.en*.95;function Ws(v,T,k,U){let H=D(T)*.45,et=Y.olcu,it=(x<m?2.4:1.9)+et.yuk,Mt=4.8+et.L*1.12,Ft=v.fov*Math.PI/360,Yt=Math.atan2(it,Mt-et.L/2-.1),ve=Yt-Math.atan(Math.tan(Ft)*(x<m?.72:.93)),he=Math.sin(k),Ve=Math.cos(k),De=Zn();v.position.set(he*Mt+Ve*De+(U||0),it+H,T+Ve*Mt-he*De);let ze=nn(0,0,0).set(-he*Math.cos(ve),-Math.sin(ve),-Ve*Math.cos(ve));v.lookAt(v.position.clone().add(ze)),v.updateMatrixWorld(!0)}function yr(v){return Ws(s,v,0),s}function Gr(v,T){let k=Y.olcu,U=-.62+Math.sin(T*.16)*.22,H=(4.8+k.L*1.7)*(x<m?1.42:1);r.position.set(Math.sin(U)*H,1.3+k.yuk*.62,v-Math.cos(U)*H),r.lookAt(0,k.yuk*(x<m?1.35:1.05)+.3,v),r.updateMatrixWorld(!0)}let Je=new bi(336,210),Fn=new Gn(58,1.6,.5,300),Hn=new le(new In(1,1),new Cn({map:Je.texture,fog:!1,depthTest:!1,depthWrite:!1}));Hn.renderOrder=999,Hn.visible=!1,Hn.frustumCulled=!1,r.add(Hn),i.add(r);let En=e.toneMappingExposure,ye={on:0,n:0,hz:0},Ln=nn(0,0,0),qi=nn(0,0,0),sf=nn(0,0,0);function Rp(){e.toneMappingExposure=En*(ye.kr?ye.on?.5:.68:x<m?ye.on?.85:.74:1)}S=Rp;function mx(v,T,k){if(ye.on=v,ye.kr=k,Rp(),ye.hz=0,Hn.visible=!!v,Y&&Y.icGor(!!v,k),v||Object.values(Vs.L||{}).forEach(U=>{U.g.visible=!0}),v&&T){let U=Math.tan(r.fov*Math.PI/360),H=x/m;Hn.position.set(((T.x+T.w/2)/x*2-1)*U*H,(1-(T.y+T.h/2)/m*2)*U,-1),Hn.scale.set(T.w/m*2*U,T.h/m*2*U,1)}}function gx(v){Y.kok.updateMatrixWorld(!0),Ln.copy(Y.goz),Y.kule.localToWorld(Ln),qi.copy(Y.goz),qi.x+=10,qi.y+=Math.tan(Math.min(.9,v*.62))*10-(x<m?-.9:1.3),x<m&&(Ln.y+=.35),Y.kule.localToWorld(qi);let T=Math.tan(Math.min(.9,v*.62))*.8,k=-(x<m?-.9:1.3)+(qi.y-Ln.y-T*12.5+(x<m?-.9:1.3))*.05,U=Math.atan2(qi.x-Ln.x,-(qi.z-Ln.z))*(x<m?.35:0);ye.hz||(ye.y=Ln.y,ye.e=k,ye.b=U,ye.k=T,ye.x=Ln.x,ye.hz=1),ye.x+=(Ln.x-ye.x)*.1,ye.y+=(Ln.y-ye.y)*.07,ye.e+=(k-ye.e)*.04,ye.b+=Math.max(-.003,Math.min(.003,(U-ye.b)*.05)),ye.k+=Math.max(-.05,Math.min(.05,(T-ye.k)*.08)),Object.values(Vs.L||{}).forEach(H=>{H.g.visible=H.p.distanceTo(Ln)>7}),r.position.set(ye.x,ye.y,Ln.z),qi.set(ye.x+Math.sin(ye.b)*10,ye.y+ye.e+ye.k,Ln.z-Math.cos(ye.b)*10),r.lookAt(qi),r.updateMatrixWorld(!0)}function xx(v,T,k){k?sf.copy(T):sf.lerp(T,.06),Fn.position.set(v.x,v.y-.35,v.z),Fn.lookAt(sf),Fn.updateMatrixWorld(!0)}let bo=nn(0,0,0);function yx(v,T,k,U){U=U||r,bo.set(v,T,k).applyMatrix4(U.matrixWorldInverse);let H=-bo.z;return bo.applyMatrix4(U.projectionMatrix),{x:(bo.x+1)/2*x,y:(1-bo.y)/2*m,k:m/2/Math.tan(U.fov*Math.PI/360)/H,on:H>0}}let af=new ml,Cp=new Et;function vx(v,T,k,U){Cp.set(v/x*2-1,1-T/m*2),af.setFromCamera(Cp,U||r);let H=af.ray.origin,et=af.ray.direction,it=et.z<-.01?(k-H.z)/et.z:60;return et.y<0&&H.y+et.y*it<.05&&(it=(.05-H.y)/et.y),nn(H.x+et.x*it,H.y+et.y*it,H.z+et.z*it)}function _x(v,T,k){Dp(v),Bx(v,k||0),be(v),Pt(v),rc(v),oc(v,T)}function Mx(v){ut.position.set(0,0,v),N.position.set(0,0,v);let T=34/1536,k=Math.round(v/T)*T;c.target.position.set(0,0,k-10),c.position.set(-15,27,k+9),Y&&(Y.kok.position.z=v),ye.on&&ye.n++%4===0&&(Hn.visible=!1,Y.icGor(!1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(Je),e.render(i,Fn),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,Y.icGor(!0),Hn.visible=!0),e.render(i,r)}let vr=new wr;vr.background=new ee(8160909),vr.environment=o,vr.environmentIntensity=.5,vr.fog=new ys(8160909,24,52),vr.add(new Ts(16777215,7827818,1.5));let ga=new As(16773852,2.6);ga.position.set(6,11,-9),ga.castShadow=!0,ga.shadow.mapSize.set(1024,1024),Object.assign(ga.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),ga.shadow.normalBias=.04,vr.add(ga);{let v=new le(new Ms(60,40).rotateX(-Math.PI/2),Kt(6055018,{roughness:.9}));v.receiveShadow=!0;let T=new le(new Cr(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Kt(13214780,{roughness:.9}));T.receiveShadow=!0;let k=new le(new xn(4.55,4.55,.02,56),Kt(7042170,{roughness:.85}));k.receiveShadow=!0,vr.add(v,T,k)}let Eo=new Gn(30,1,.5,120);function Ip(v,T,k,U,H,et){let it=v.width,Mt=v.height;if(!it||!Mt)return;let Ft=T.kok.parent;vr.add(T.kok);let Yt=T.kok.position.clone(),ve=T.kok.rotation.clone();T.kok.position.set(0,0,0),T.kok.rotation.set(0,0,0),T.kok.scale.setScalar(et||1),Eo.aspect=it/Mt;let he=H||7+T.olcu.L*.85;Eo.position.set(Math.sin(k)*he,U,-Math.cos(k)*he),Eo.lookAt(0,H?T.olcu.tepe*.42:T.olcu.tepe*.46,0),Eo.updateProjectionMatrix();let Ve=Math.min(1,1e3/it);e.setPixelRatio(1),e.setSize(Math.round(it*Ve),Math.round(Mt*Ve),!1),e.render(vr,Eo),v.getContext("2d").drawImage(n,0,0,it,Mt),T.kok.scale.setScalar(1),T.kok.position.copy(Yt),T.kok.rotation.copy(ve),vr.remove(T.kok),Ft&&Ft.add(T.kok)}let lc=ug(t,e,o),Sx={basla:(v,T,k)=>lc.basla(v,T,Y,k),adim:lc.adim,ciz:()=>lc.ciz(x,m),bitir:lc.bitir},cc={},Pp=v=>[v.gv,v.nm,v.boya,v.tp,JSON.stringify(v.pr||0),v.aci,v.kit,v.pl,v.fk,v.fr,v.fs].join("|"),bx=v=>!!cc[Pp(v)];function Ex(v,T){let k=Pp(T);if(!cc[k]){let U=hg(t,Object.assign({sl:{}},T)),H=t.tuval(300,156);U.guncelle(0,0,.4),Ip(H,U,T.aci||.95,1.6+U.olcu.yuk*.9,(T.yakin?3:4.4)+U.olcu.L*(T.yakin?1.05:1.42)),U.at(),cc[k]=H}v.drawImage(cc[k],-150,-78)}function Tx(v){let T=!1,k=()=>{T||(T=!0,v())};setTimeout(k,6e3);let U=["top","mk"].map(I);e.compileAsync(i,r).then(k,k),U.forEach(H=>{H.visible=!1})}let Ax={a:g.a,b:g.b,k:g.k,dm:b,kr:B,kz:X.kirmizi,bz:L},S2=window.BOSS,wx=Kt(8094860,{roughness:.5,metalness:.4}),qn=null,xa=[],hs=v=>(v-190)*pe,_r=v=>(400-v)*pe;function Rx(v,T){let k=Ax[T[1]];if(T[0]==="k")E(v,ht(T[4]*pe,T[5]*pe,T[6]*pe,.04),k,hs(T[2]+T[4]/2),_r(T[3]+T[5]/2),(T[7]||0)*pe);else if(T[0]==="d")E(v,rt(T[4]*pe,T[4]*pe,T[5]*pe,24),k,hs(T[2]),_r(T[3]),(T[6]||0)*pe,Math.PI/2);else if(T[0]==="p"){let U=T[2].map(H=>[hs(H[0]),_r(H[1])]);Jr.area(U.map(H=>new Et(H[0],H[1])))<0&&(U=U.reverse()),E(v,He(We(U),T[3]*pe,T[3]>12?.05:.02),k,0,0,(T[4]||0)*pe)}else{let U=new _n(1,26,18).scale(T[4]*pe,T[5]*pe,T[5]*pe);E(v,U,k,hs(T[2]),_r(T[3]),0),[.35,.94].forEach(H=>[-1,1].forEach(et=>{H>.9&&E(v,new Vn(T[5]*pe*.62,.06,6,24),g.k,hs(T[2]+et*T[4]*.78),_r(T[3]),0,0,Math.PI/2)}))}}function kp(v,T){let k=T.pr?T.pr.q.o:v.Q.govde,U=0;return k.forEach(H=>{let et,it,Mt,Ft,Yt;if(H[0]==="k")et=H[2],it=H[3],Mt=et+H[4],Ft=it+H[5],Yt=H[6]/2+(H[7]||0);else if(H[0]==="d")et=H[2]-H[4],Mt=H[2]+H[4],it=H[3]-H[4],Ft=H[3]+H[4],Yt=H[5]/2+(H[6]||0);else if(H[0]==="p"){let ve=H[2].map(Ve=>Ve[0]),he=H[2].map(Ve=>Ve[1]);et=Math.min(...ve),Mt=Math.max(...ve),it=Math.min(...he),Ft=Math.max(...he),Yt=H[3]/2+(H[4]||0)}else et=H[2]-H[4],Mt=H[2]+H[4],it=H[3]-H[5],Ft=H[3]+H[5],Yt=H[5];et<T.px+T.r*.7&&Mt>T.px-T.r*.7&&it<T.py+T.r*.7&&Ft>T.py-T.r*.7&&(U=Math.max(U,Yt))}),U}function Cx(v){Lp();let T=new At,k=new At,U=new At;T.add(k),k.add(U),U.position.set(0,-_r(300),0);let H=Ze=>{let Xn=new At;return Ze.forEach(Fi=>Rx(Xn,Fi)),Se(Xn)},et=v.Q.govde,it=[];for(let Ze=0;Ze<et.length;Ze+=2)it.push(et.slice(Ze,Ze+2));let Mt=it.map(Ze=>{let Xn=H(Ze);return U.add(Xn),Xn}),Ft=v.L.map(Ze=>{if(Ze.yok)return null;let Xn=Ze.q.pv||[190,200],Fi=new At,mi=H(Ze.q.o);return mi.position.set(-hs(Xn[0]),-_r(Xn[1]),0),Fi.add(mi),U.add(Fi),Fi}),Yt=v.Q.cek,ve=(Yt[2]+7)*pe,he=kp(v,v.H[v.H.length-1])*pe,Ve=new At,De=[-1,1].map(Ze=>{let Xn=E(Ve,Me(1,ve*2,.16),wx,0,0,.36);return Xn.castShadow=!0,Xn.userData.s=Ze,Xn}),ze=new At;[-1,1].forEach(Ze=>{E(ze,Me(.2,ve*2+.4,.5),b,Ze*(ve+.1),0,.2),E(ze,Me(ve*2+.4,.2,.5),b,0,Ze*(ve+.1),.2)}),E(ze,Me(ve*2,ve*2,.06),B,0,0,.02);let mn=Se(ze);Ve.add(mn),Ve.position.set(hs(Yt[0]),_r(Yt[1]),he),U.add(Ve),T.scale.setScalar(v.o*40),T.position.set(v.X,v.taban,v.z),i.add(T),qn={d:v,g:T,gv:k,ic:U,govde:Mt,par:Ft,kn:De,kp:Ve,r:ve,gel:0},Dp(0)}function Dp(v){for(let Ft=xa.length-1;Ft>=0;Ft--){let Yt=xa[Ft];(Yt.t+=v)<0||(Yt.v.y-=v*Yt.yc,Yt.m.position.addScaledVector(Yt.v,v),Yt.m.rotation.x+=Yt.w.x*v,Yt.m.rotation.z+=Yt.w.z*v,Yt.m.position.y<Yt.alt&&Yt.v.y<0&&(Yt.v.set(Yt.v.x*.4,0,Yt.v.z*.4),Yt.w.multiplyScalar(.3),Yt.yc=0,Yt.bat||(Yt.bat=Yt.t)),Yt.bat&&Yt.t>Yt.bat+.8&&(Yt.m.position.y-=v*1.6),Yt.t>3.4&&(fi(Yt.m),xa.splice(Ft,1)))}if(!qn)return;let{d:T,g:k,gv:U,par:H,kn:et,r:it}=qn;qn.gel=Math.min(1,qn.gel+v*.7),k.position.y=T.taban-(1-fr(0,1,qn.gel))*12,U.position.set(T.bx*pe,_r(300)-T.by*pe,0),U.rotation.z=-T.ba,H.forEach((Ft,Yt)=>{if(!Ft)return;let ve=T.L[Yt],he=ve.q.pv||[190,200];Ft.position.set(hs(he[0]+ve.dx),_r(he[1]+ve.dy),0),Ft.rotation.z=-ve.a});let Mt=it*(1-T.kapi*.86);et.forEach(Ft=>{Ft.scale.x=Mt,Ft.position.x=Ft.userData.s*(it-Mt/2)})}function uc(v,T,k){v.updateMatrixWorld(!0);let U=new ki().setFromObject(v),H=U.getCenter(nn(0,0,0)),et=new At;et.position.copy(H),i.add(et),et.updateMatrixWorld(!0),et.attach(v),xa.push({m:et,t:-(T||0)*.08,yc:k,alt:Math.min(H.y,(U.max.y-U.min.y)*.3+.2),v:nn((H.x-qn.d.X)*.22,.7,.9),w:nn(.35,0,-Math.sign(H.x-qn.d.X||1)*.4)})}function Ix(v){let T=qn.par[v];if(!T)return;let k=new ki().setFromObject(T),U=k.getCenter(nn(0,0,0));qn.par[v]=null,uc(T,0,5),ue(U.x,U.y,U.z+.8,1.6,null,12,.9),It(U.x,U.y,U.z+1,3,2,10521454,0,0,0,.3)}function Px(){if(!qn)return;let v=0;qn.par.forEach(T=>{T&&uc(T,v++,2.6)}),qn.govde.forEach(T=>uc(T,v++,2.6)),uc(qn.kp,v,2.6),fi(qn.g),qn=null}function Lp(){qn&&(fi(qn.g),qn=null),xa.forEach(v=>fi(v.m)),xa=[]}function kx(v,T,k){for(let U=0;U<26;U++)St.push({x:v+(Bt()-.5)*4,y:T+(Bt()-.5)*2,z:k,vx:(Bt()-.5)*7,vy:5+Bt()*5,vz:1+Bt()*4,a:0,b:Bt()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+Bt()*.6,c:"#E2B23C"})}let of={};function Dx(v){if(of[v])return of[v];let T=new At,k=Kt({kirmizi:11030591,mavi:5010321,sari:12096074}[v],{roughness:.55});return E(T,new _n(.95,20,16).scale(1,1.12,1),k,0,1.75,0),E(T,new yn(.42,.6,14).rotateX(Math.PI),k,0,.72,0),[-1,1].forEach(U=>E(T,Me(.05,.75,.05),V,U*.28,.12,0,0,0,U*-.3)),of[v]=Se(T)}let lf=null;function Lx(v){if(!lf){let H=new At,et=Kt(10238764,{roughness:.6});E(H,rt(.78,.78,1.9,22),et),[-.62,.62].forEach(it=>E(H,rt(.82,.82,.16,22),b,0,it,0)),E(H,rt(.7,.7,.06,22),b,0,.95,0),E(H,He(We([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),X.pirinc,0,.02,.8),E(H,Me(.08,.3,.06),X.siyah,0,.02,.87),E(H,Me(.08,.08,.06),X.siyah,0,-.22,.87),lf=Se(H)}let T=new At,k=lf.clone(),U=new le(xe,g.k);U.castShadow=!0,T.add(k,U),T.userData={b:k,kz:U},v.nes=T,i.add(T),Qt.push(T)}function Nx(v,T){let k=v.nes,U=v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)),H=1-(1-U)*(1-U);k.visible=U>.01,k.position.set(v.x,v.y-(1-H)*(v.y+1.6),v.z),k.userData.b.rotation.z=Math.sin(T*11)*v.sal*.05,k.userData.kz.scale.set(1.5,Math.max(.05,v.y-.95),1.2),k.userData.kz.position.y=-.95-Math.max(.05,v.y-.95)/2}function Ux(v,T,k,U,H){let et=new At;E(et,Me(v,T,.18),C,0,T/2,0),[.2,.5,.8].forEach(Mt=>E(et,Me(v,.16,.08),b,0,T*Mt,.12)),E(et,Me(.3,T+.3,.4),Ge,-H*(v/2-.15),T/2,.02);let it=Se(et);return it.position.set(k,0,U),i.add(it),Qt.push(it),it}let Xs=new At,hc=new At;E(Xs,rt(.05,.07,3.6,8),b,0,1.8,0);{let v=new At;for(let T=0;T<4;T++)E(v,new xn(.34-T*.055,.34-(T+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),T%2?L:Kt(11556159,{side:hi}),.21+T*.42,0,0);hc.add(Se(v))}hc.position.y=3.5,Xs.add(hc),Xs.visible=!1,i.add(Xs);let cf=0;function zx(v,T,k){Xs.visible=!!v,cf=v,v&&Xs.position.set(-k,D(T),T)}let uf=[],Ii=null,hf=0;function Fx(v,T,k,U){let H=t.rng(v*313+11),et=(De,ze,mn,Ze,Xn,Fi,mi,Vr)=>{let Mr=new Jn(De,ze,mn);return Vr&&Mr.rotateZ(Vr),[Mr.translate(Ze,Xn,Fi),mi]};uf=[];let it=si([...[-1,1].flatMap(De=>[-1,1].map(ze=>et(.22,5,.22,De*1.1,2.5,ze*1.1,"#5f4226"))),et(3,.2,3,0,5,0,"#75532f"),et(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new yn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],et(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),Mt=si([[new xn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new yn(1.25,1.2,8).translate(0,6,0),"#4a331d"],et(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Ft=si([[new yn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],et(.1,.7,.1,0,3.1,0,"#4f3820")]),Yt=si([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([De,ze])=>[new xn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(De,ze,0),ze>1?"#7d5a34":"#6f4f2d"])),ve=[[],[],[],[]],he=1;for(let De=-16;De>-T;De-=17+H()*9){let ze=Math.floor(H()*4),mn=he*(9.5+H()*4);he=-he,ve[ze].push([mn,k(mn,De)-.05,De,1,-he*(.3+H()*.5)])}[it,Mt,Ft,Yt].forEach((De,ze)=>{ve[ze].length&&Rt(De,u,ve[ze])});let Ve=si([0,1,2,3].flatMap(De=>{let ze=De*Math.PI/2;return[[new Jn(.16,3,.12).translate(0,1.5,0).rotateZ(ze),"#4f3820"],[new Jn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(ze),"#a8987a"]]}));if(ve[1].forEach(De=>{let ze=new le(Ve,u),mn=new At;mn.position.set(De[0],De[1]+5.3,De[2]),mn.rotation.y=De[4],ze.position.z=1.35,mn.add(ze),Z.add(mn),uf.push(ze)}),U&&v>1){let De=Ai(512,208,mi=>{mi.fillStyle=U[0]==="BOSS"?"#A97540":"#8F3F2C",mi.fillRect(0,0,512,208),mi.fillStyle="#CDB083",mi.textAlign="center",mi.font="900 84px Arial,sans-serif",mi.fillText(U[0],256,92),mi.font="900 52px Arial,sans-serif",mi.fillText(U[1],256,168,490)}),ze=8.2,mn=-22,Ze=new At,Xn=new le(si([et(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),et(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),et(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),u),Fi=new le(new In(3.9,1.58).translate(0,2.9,.07),new Ti({map:De}));Fi.name="tabela",Ze.add(Xn,Fi),Ze.position.set(ze,k(ze,mn),mn),Ze.rotation.y=-.3,Z.add(Ze)}if(Ii&&(Ii.geometry.dispose(),i.remove(Ii),Ii=null),v>=3){let ze=new Mn,mn=new Float32Array(270);ze.setAttribute("position",new Un(mn,3));let Ze={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[O.bitki];Ii=new Jo(ze,new Ka({color:Ze[0],size:Ze[1],transparent:!0,opacity:.7,depthWrite:!1})),Ii.userData={L:Array.from({length:90},()=>[H()*34,H()*13,H()*30]),H:Ze},Ii.frustumCulled=!1,i.add(Ii)}}function Bx(v,T){if(uf.forEach(Mt=>{Mt.rotation.z-=v*(.25+Math.abs(T)*.4)}),Xs.visible){let Mt=Math.min(1,Math.abs(cf)*1.3);hc.rotation.set(0,cf>0?0:Math.PI,-(1-Mt)*1.35+Math.sin(hf*2.2)*.05)}if(!Ii)return;hf+=v;let{L:k,H:U}=Ii.userData,H=Ii.geometry.attributes.position,et=r.position.z,it=(Mt,Ft)=>(Mt%Ft+Ft)%Ft;Ii.userData.x=(Ii.userData.x||0)+v*(T*6-U[3]*.5),k.forEach((Mt,Ft)=>{H.setXYZ(Ft,it(Mt[0]+Ii.userData.x,34)-17,it(Mt[1]-hf*U[2],13),et-5-it(Mt[2]+et,30))}),H.needsUpdate=!0}return n.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:Vs,icAc:mx,icKam:gx,dronKam:xx,dereKoy:Or,deneme:Sx,resimVar:bx,topAl:kt,topRenk:sn,halka:_e,isaret:G,robotDagil:tt,hazirla:Tx,kayma:Zn,boyut:P,bolumKur:te,tankTak:Hr,get tank(){return Y},get dev(){return li},kamera:r,duragan:yr,durus:Ws,menuKam:Gr,ekran:yx,isin:vx,hedefKur:Tt,hedefSil:Lt,hedefCiz:q,rayTakim:dt,ipTakim:Ht,kutuTakim:Nt,takimGit:sc,sandikKoy:Ue,kutukKoy:Ne,projektor:Wn,dusecek:Mo,dronTakip:ec,fkRenk:vh,sandikSil:pa,devKur:ac,devYik:rf,parcala:ue,duman:It,mermiAl:I,mermiKoy:ct,nisanCiz:Wt,izCiz:qt,yuk:D,siperTakim:Ye,plakaKoy:zn,kapiKoy:Ux,bossKoy:Cx,bossOn:kp,bossDok:Ix,bossYik:Px,altinSac:kx,ruzgarKoy:zx,carkKoy:pn,nesneSil:dn,bariyer:oe,bariyerAc:ci,bariyerSil:an,adim:_x,ciz:Mx,olc:A,garajCiz:Ip,resim:Ex,geriDon:_,temizle:Ot,bilgi:()=>({kal:h,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var mt=function(n){return document.getElementById(n)},ne=window.CIZ,ai=window.BOSS,Bn=Math.PI*2,tn=Math.random,da=window.TK_DENE||"",Ah=da+"tk_kayit",Ig=da+"tk_kayit_yedek",Pg="tk_ayar";function Hl(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0},pr:{}}}function gr(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function wn(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function cs(n,t){if(!t||typeof t!="object")return n;var e=Hl();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(wn(n[i],1e8),wn(t[i],1e8))}),e.bol=Math.max(1,wn(n.bol,9999),wn(t.bol,9999)),e.gv=Math.max(1,wn(n.gv,6),wn(t.gv,6)),e.nm=Math.max(wn(n.nm,Gl),wn(t.nm,Gl)),e.hz=Math.max(wn(n.hz,Vl),wn(t.hz,Vl)),wh.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(ne.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(r){/^\d{1,4}$/.test(r)&&(e.yl[r]=Math.max(e.yl[r]||0,wn(i[r],3)))})}),ai.SIRA.forEach(function(i){var r=Math.max(wn((n.bs||{})[i],9999),wn((t.bs||{})[i],9999));r&&(e.bs[i]=r)}),e.dn=dp(n.dn,t.dn),e.pr=hp(n.pr,t.pr),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Gl=12,Vl=10,wh=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],Fr=[null,{ad:"Kar Leopar\u0131",p:2500,y:"H\u0131zl\u0131d\u0131r, karda daha da h\u0131zlan\u0131r."},{ad:"\xC7\xF6l Akrebi",p:3500,y:"Uzun namlu: ni\u015Fan \xE7izgisi \xE7ok uzar, mermi g\xFC\xE7lenir."},{ad:"Nehir Timsah\u0131",p:4500,y:"Tepelerde az sallan\u0131r, yana \xE7abuk ka\xE7ar."},{ad:"F\u0131rt\u0131na Kartal\u0131",p:6e3,y:"En \xE7abuk dolduran tank. Makinelisi iki kat g\xFC\xE7l\xFC."},{ad:"Da\u011F Ejderi",p:8e3,y:"\u0130ki kalkan fazla. Mermisi en g\xFC\xE7l\xFC olan."}],jS=["","\xC7elik","G\xFC\xE7lendirilmi\u015F","Efsane"],Wl={db:{ad:"Dozer b\u0131\xE7a\u011F\u0131",p:[900,1600,2600],y:["Yola k\xFCt\xFCkler \xE7\u0131kar: it, yoldan at, alt\u0131n kazan.","Di\u015Fli b\u0131\xE7ak: daha \xE7ok ve kal\u0131n k\xFCt\xFCk, daha \xE7ok alt\u0131n.","Kanatl\u0131 b\u0131\xE7ak: kocaman kayalar\u0131 da iter."]},kp:{ad:"Kar paleti",p:[900,1600,2600],y:["Geni\u015F palet: yana daha \xE7abuk ka\xE7ars\u0131n.","\xC7elik pen\xE7eler: karda kaymaz, h\u0131zlan\u0131r.","En geni\u015F palet: yana en \xE7abuk ka\xE7an tank."]},zh:{ad:"Ek z\u0131rh",p:[1100,1900,3e3],y:["Kalkan\u0131n 4 olur.","\xC7ift s\u0131ra z\u0131rh: kalkan\u0131n 5 olur.","Alt\u0131n kenarl\u0131 z\u0131rh: kalkan\u0131n 6 olur."]},pj:{ad:"Projekt\xF6r",p:[800,1400,2300],y:["Merminin d\xFC\u015Fece\u011Fi yeri sar\u0131 halkayla g\xF6sterir.","\u0130kiz projekt\xF6r: hedefi tutturunca halka ye\u015Fil olur.","D\xF6rtl\xFC projekt\xF6r: en uzun ni\u015Fan \xE7izgisi, en geni\u015F \u0131\u015F\u0131k."]},mt:{ad:"Motor",p:[1e3,1700,2800],y:["\u0130ki egzoz: tank h\u0131zlan\u0131r.","Turbo fan: daha h\u0131zl\u0131.","\xC7ift t\xFCrbin: en h\u0131zl\u0131 tank."]},rd:{ad:"Radar",p:[1e3,1800,2900],y:["Her durakta bir hedefi i\u015Faretler: ona vuru\u015Fun g\xFC\xE7l\xFC.","\xC7anak radar: 2 hedef i\u015Faretler, vuru\u015Fun daha g\xFC\xE7l\xFC.","\xDC\xE7 panelli radar: 3 hedef i\u015Faretler, dronlar en \xE7abuk."]}},Ls=["db1","kp1","t1","zh1","pj1","db2","t2","mt1","rd1","kp2","zh2","t3","pj2","db3","mt2","t4","rd2","kp3","zh3","pj3","t5","mt3","rd3"];function ha(n){return W.gv>=(n[0]==="t"?6:3)&&Ls.indexOf(n)<=W.pr.n}function QS(n){return n[0]==="t"||+n[2]==1||W.pr[n.slice(0,2)]>=+n[2]-1}function kg(n){return n[0]==="t"?!!W.pr.ac[n[1]]:W.pr[n.slice(0,2)]>=+n[2]}function Dg(n){return n[0]==="t"?0:Wl[n.slice(0,2)].p[+n[2]-1]}function up(n){return n[0]==="t"?Fr[+n[1]].ad:jS[+n[2]]+" "+Wl[n.slice(0,2)].ad.toLocaleLowerCase("tr")}function hp(n,t){n=n||{},t=t||{};var e={n:Math.max(wn(n.n,1e6),wn(t.n,1e6)),fn:Math.max(wn(n.fn,1e6),wn(t.fn,1e6)),fa:wn(t.fa===void 0?n.fa:t.fa,1),fr:wn(t.fr===void 0?n.fr:t.fr,11),ac:{},tp:0,ia:n.ia||t.ia?1:0};Object.keys(Wl).forEach(function(s){e[s]=Math.max(wn(n[s],3),wn(t[s],3))});for(var i=1;i<Fr.length;i++)((n.ac||{})[i]||(t.ac||{})[i])&&(e.ac[i]=1);var r=t.tp===void 0?n.tp:t.tp;return e.tp=e.ac[r]?+r:0,e}var co=[1,3,6,9],Lg=["H\u0131zl\u0131 gider, kocaman f\xFCzesi bir s\xFCr\xFC hedefi birden vurur.","F\xFCzesi daha \xE7abuk dolar.","Turbo motor: daha da h\u0131zl\u0131.","\xC7ift f\xFCze: iki yeri birden vurur!"];function Oh(){return W.pr.fn>=co[0]}function Ui(){return Oh()&&!!W.pr.fa}function Xl(){return co.filter(function(n){return W.pr.fn>=n}).length-1}function xr(n){return W.pr.tp===n&&W.gv>=6}function fp(){return!!M&&Yg(M.b,M.gr)===2}function dg(){return(Ui()?Xl()>1?.32:.24:0)+1+.07*W.pr.mt+(xr(1)?.1:0)+(fp()?.05*Math.max(0,W.pr.kp-1)+(xr(1)?.12:0):0)}function tb(){return(Ui()?.15:0)+1+.15*W.pr.kp+(xr(3)?.25:0)}function uo(){return 3+W.pr.zh+(xr(5)?2:0)}function eb(){return(Ui()?1.35:1)*(xr(5)?1.2:xr(2)?1.1:1)}var pg=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function Ng(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function Ug(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function nr(n){return Math.pow(1.22,n)}function nb(n){return .85*Math.pow(.915,n)}function Ns(){return Math.max(0,W.kz-W.hc)}var ib=[700,1300,2200,0];function zg(){var n=pg[0],t=null;return pg.forEach(function(e){W.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var Fg=da+"tk_boss",W=cs(cs(Hl(),cs(cs(Hl(),gr(Ig)),gr(Ah))),{bs:gr(Fg)||{},sb:(gr(Ah)||{}).sb}),tp=da+"tk_dron";function dp(n,t){return n=n||{},t=t||{},{lz:Math.max(wn(n.lz,3),wn(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(wn(n.rb,1e6),wn(t.rb,1e6))}}W.dn=dp(W.dn,gr(tp));var ep=da+"tk_parca";W.pr=hp(W.pr,gr(ep)||void 0);function rb(){W.pr.ia||(W.pr.ia=1,Object.keys(W.pr.ac).forEach(function(n){W.kz+=Fr[n].p}),zi())}rb();da&&(W.kz=Math.max(W.kz,W.hc+9e4),W.pr.n=Math.max(W.pr.n,30),W.pr.fn=Math.max(W.pr.fn,9),W.sl.dr=1,W.dn.bd=1);function zi(){try{W=cs(cs(Hl(),gr(Ah)),W);var n=JSON.stringify(W);localStorage.setItem(Ah,n),localStorage.setItem(Ig,n),localStorage.setItem(Fg,JSON.stringify(W.bs)),W.dn=dp(W.dn,gr(tp)),localStorage.setItem(tp,JSON.stringify(W.dn)),W.pr=hp(gr(ep),W.pr),localStorage.setItem(ep,JSON.stringify(W.pr))}catch{}}var Bg=da+"tk_ad",Ri=Object.assign({ad:{},pl:{},g:{}},gr(Bg)||{});function pp(){try{localStorage.setItem(Bg,JSON.stringify(Ri))}catch{}}function sb(n){return Ri.ad[n]||(n?Fr[n].ad:ne.GOVDE[W.gv].ad)}var fn=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0,goz:0},gr(Pg)||{});function jl(){try{localStorage.setItem(Pg,JSON.stringify(fn))}catch{}}var Qe=null,Ll,Yl,Rh,np,ab=[0,.28,.6];function On(){if(Qe){Qe.state!=="running"&&Qe.resume();return}try{Qe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Ll=Qe.createGain(),Ll.connect(Qe.destination),Yl=Qe.createGain(),Yl.connect(Ll),Rh=Qe.createGain(),Rh.connect(Ll),np=Qe.createBuffer(1,Qe.sampleRate,Qe.sampleRate);for(var n=np.getChannelData(0),t=0;t<n.length;t++)n[t]=tn()*2-1;mp()}function mp(){Qe&&(Ll.gain.setTargetAtTime(ab[fn.ses],Qe.currentTime,.08),Yl.gain.setTargetAtTime(fn.muzik?.5:0,Qe.currentTime,.15))}function di(n,t,e,i,r,s,a){var o=Qe.createOscillator(),l=Qe.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(s||Rh),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function dr(n,t,e,i,r){var s=Qe.createBufferSource(),a=Qe.createBiquadFilter(),o=Qe.createGain();s.buffer=np,s.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),s.connect(a),a.connect(o),o.connect(r||Rh),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.start(n,tn()*.5),s.stop(n+t+.03)}var ob={top:function(n){dr(n,.32,.55,900+W.nm*20),di(130-W.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){dr(n,.06,.14,2200)},roket:function(n){dr(n,.7,.3,1800)},havan:function(n){di(90,n,.35,"sine",.7,null,45),dr(n,.2,.3,500)},tik:function(n){di(240,n,.09,"square",.1),dr(n,.08,.3,1500)},kir:function(n){dr(n,.22,.55,2600),dr(n+.05,.2,.35,1300),di(170,n,.12,"square",.13,null,80)},buyuk:function(n){dr(n,1.1,.7,1500),di(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)dr(n+.12+t*.11,.12,.3,2400)},tam:function(n){di(880,n,.12,"sine",.2),di(1318,n+.08,.2,"sine",.18)},celik:function(n){di(620,n,.22,"triangle",.16),di(930,n,.16,"sine",.1)},yanlis:function(n){di(200,n,.16,"sine",.25)},yumus:function(n){dr(n,.3,.4,700),di(120,n,.18,"sine",.3,null,70)},lazer:function(n){di(330,n,.8,"sine",.07,null,392),di(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){di(t,n+e*.09,.32,"triangle",.26)}),dr(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){di(t,n+e*.13,.3,"triangle",.26),di(t/2,n+e*.13,.3,"square",.05)})}};function Re(n){Qe&&fn.ses&&Qe.state==="running"&&ob[n](Qe.currentTime)}var Pn={t:0,a:0,ac:!1,r:null};function lb(n){if(Qe){var t=ne.rng(n*77+5),e=[0,3,5,7,10];Pn.m=[];for(var i=0;i<32;i++)Pn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);Pn.k=[98,110,87,104][n%4],Pn.a=0,Pn.t=Qe.currentTime+.1,Pn.ac=!0}}function mg(n,t,e,i){var r=Qe.createOscillator(),s=Qe.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.connect(s),s.connect(Yl),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e*.4),s.gain.linearRampToValueAtTime(1e-4,t+e),r.start(t),r.stop(t+e+.03)}function cb(){if(!(!Qe||!Pn.ac||!fn.muzik||!fn.ses||Qe.state!=="running"))for(Pn.t<Qe.currentTime-.5&&(Pn.t=Qe.currentTime+.05);Pn.t<Qe.currentTime+.22;){var n=Pn.a,t=Pn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(mg(t*2,Pn.t,3.6,.05),mg(t*3,Pn.t,3.6,.035));var e=Pn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&di(Pn.k*2*Math.pow(2,e/12),Pn.t,.24,"triangle",.13,Yl),Pn.t+=.155,Pn.a++}}var Og=mt("sahne"),Q=fg(Og,ne),Dn=1,kn=1,Ch="";function Hg(){Dn=innerWidth,kn=innerHeight,Q.boyut(Dn,kn),ln==="garaj"&&Jl(1)}function ub(){return JSON.stringify([W.gv,W.nm,W.sb,W.sl,W.dn.lz,W.dn.bd,Us()])}function Us(){var n=W.pr;return{tp:W.gv>=6?n.tp:0,pr:{db:n.db,kp:n.kp,zh:n.zh,pj:n.pj,mt:n.mt,rd:n.rd},kit:M&&M.gr?M.gr.kit:void 0,pl:Ri.pl[W.gv>=6?n.tp:0]||"",fk:Ui()?1:0,fr:n.fr,fs:Xl()}}var Kl="",gg="";function Bs(){var n=ub();if(Kl!==n){Kl=n;var t=JSON.stringify([W.sl.dr,W.dn.lz,W.dn.bd]);if(Q.tankTak(Object.assign({gv:W.gv,nm:W.nm,sl:W.sl,boya:W.sb},Us())),ln==="oyun"&&gg===t)return Q.tank;gg=t,Q.filo.kur(W.sl.dr?W.dn.lz:-1,W.dn.bd),ln==="oyun"&&M&&Jg()}return Q.tank}function gp(n,t,e,i){var r=n+"|"+t+"|"+e;if(Ch===r){Q.temizle();return}Ch=r,Q.bolumKur(n,t,e,i,ai.tabela(t))}var ln="menu",M=null,ke=0,Xe=0,Sn=1,hb=42,Yi=26,Hh=18,Gg=7.2,Gh=17,Vh=4.2,Li={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},vn=0,as=0,oo=0,xg=0,Zl=3,vi=0,zl=0,Fl=0,kl=0,Dl=0,os=0,er=.08,Ih=0,bh=0,ir=!1,yg=0,vg=0,go=0,xo=0,zs=0,Ph=0;var Ni=[];function _o(){return Q.kamera.position.clone()}var Kn=_o(),ql=_o(),Vg=_o(),Xi={x:0,y:0,p:null},qe={x:0,y:0,p:null};function xp(n){return Math.max(-1,Math.min(1,n))}function Wg(){return xp((Li.ileri?1:0)-(Li.geri?1:0)+Xi.y)}function Xg(){return xp((Li.ksag?1:0)-(Li.ksol?1:0)+Xi.x)}var Fs={kar:{ad:"Karl\u0131 yol",tn:2,kit:"zincir",tank:1,ipucu:"Yol kaygan. Kaymayan bir \u015Fey laz\u0131m!",renk:"#DCE5EA"},col:{ad:"\xC7\xF6l yolu",tn:1,kit:"filtre",tank:2,ipucu:"Kum motora doluyor. Kumu tutan bir \u015Fey laz\u0131m!",renk:"#D9A869"},dere:{ad:"Dere yolu",tn:0,kit:"snorkel",tank:3,ipucu:"Yolu dereler kesiyor. Suda nefes alan bir \u015Fey laz\u0131m!",renk:"#7FA7B4"}},_g={zincir:"Kar zinciri",filtre:"Kum filtresi",snorkel:"\u015Enorkel"};function Wh(n){return n>=8&&!!W.sl.dr&&!ai.bossMu(n)&&n%4===2}function ip(n){var t=Object.keys(Fs),e=Math.floor(n/4),i=e%3,r=e%2;return[0,1].map(function(s){var a=s===r;return{ar:t[(i+s)%3],zor:a,D:fb(n,a)}})}function fb(n,t){var e=ai.duraklar(n,ne.rng),i=e.length-1;return(t?[1,2,i-1]:[Math.max(1,i-2)]).forEach(function(r){r>0&&r<i&&(e[r]="robot")}),e}function db(n){return n.filter(function(t){return t==="robot"}).length}function yp(){var n=M&&M.gr;return!!n&&(n.kit===Fs[n.ar].kit||xr(Fs[n.ar].tank))}function Eh(n){return!!(M&&M.gr&&M.gr.ar===n&&!yp())}function Yg(n,t){return t?Fs[t.ar].tn:ho(n)}function ho(n){return Math.floor((n-1)/3)%ne.TEMA.length}function pb(n){return 1+.17*Math.min(n-1,60)}var Mg=["kale","cark","gemi","ucak","robot"];function mb(n){var t=ai.duraklar(n,ne.rng);if(n>=6){var e=ai.bossMu(n)||!ai.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function kh(){return nr(W.nm)*(W.sl.ry?1.3:1)}var gb=.35;function xb(n){return Math.min(5,Math.floor(W.dn.rb/2),Math.floor((n-6)/2))}var vp={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function Ur(n){var t=-M.sx,e=Q.duragan(t),i=Q.tank.olcu,r=Math.max(kn*.17,96),s=t-n,a=Q.kayma(),o=Q.isin(Dn*.955,r,s,e),l=Q.isin(Dn*.045,r,s,e),c=Kg(e),u=Q.isin(Dn/2,c.y0-kn*.012,s,e),d=a?Q.isin(Math.min(Dn*.5,c.x1+Dn*.012),kn*.4,s,e).x:0,f=Math.max(-13,l.x),h=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:h,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,u.y),z:s}}function Kg(n){var t=Q.tank.olcu,e=-M.sx,i=Q.yuk(-M.sx),r=1e9,s=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var u=Q.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);r=Math.min(r,u.x),s=Math.max(s,u.x),a=Math.min(a,u.y)})})}),{x0:r,x1:s,y0:a}}function Nl(n,t,e){for(var i=Q.duragan(-M.sx),r=Kg(i),s=[],a=0,o=[14.5,17.5,20.5].map(Ur);s.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var u=Q.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=u.x,c.ey=u.y,c.er=t*u.k,!(c.ey+c.er*.8>r.y0&&c.ex+c.er*.8>r.x0&&c.ex-c.er*.8<r.x1)&&s.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&s.push(c)}return s}function Zg(){var n=M.b,t=M.D[M.di],e=ne.rng(n*131+M.di*37+3),i=pb(n),r=[],s=["yuvarlak","kare","kalkan"],a=Dn<kn*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(W.gv-1)*.035),l;M.gorev=null,M.tip=t,M.duvar=[],M.donen=null,M.dv=0,M.rz=ai.ruzgar(n,M.di,t,ne.rng),Q.ruzgarKoy(M.rz,-M.sx-Q.tank.olcu.L*.5-2.6,Q.tank.olcu.en+Zl+1);function c(Ot){return Ot=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:s[Math.floor(e()*3)],tip:"dik",faz:e()*Bn,sal:0,gel:-r.length*.12,no:"",hiz:1,x:0,y:0,z:0},Ot),Ot.bx=Ot.x,Ot.by=Ot.y,Ot.mhp=Ot.hp,Q.hedefKur(Ot),r.push(Ot),Ot}function u(Ot,$t,we,kt,sn){var re=we*.95;M.duvar.push({plaka:!0,x:Ot,w:we,h:re,by:$t,z:kt,g:we*1.05,hiz:sn,faz:e()*Bn,m:Q.plakaKoy(we,re,Ot,kt)})}if(t==="dev"){Ab(i,e,u);return}if(t==="boss"){yb(i);return}function d(Ot){for(var $t=Ur(18.5),we=Math.max(1.15,Math.min(o,($t.x1-$t.x0)/Ot/2.3)),kt=2.7+Math.min(1,n*.06),sn=[],re=0;re<Ot;re++){var _e=$t.x0+we+($t.x1-$t.x0-2*we)*(Ot<2?.5:re/(Ot-1));c({x:_e,y:we+.35,z:$t.z,r:we}),sn.push({x:_e,w:we*2+.4,h:Math.min(3.5,kt*(.85+e()*.25)),z:$t.z+2.9})}Q.siperTakim(sn,$t.z),sn.forEach(function(z){z.y0=0,z.y1=z.h,M.duvar.push(z)})}var f=Math.min(6,4+Math.floor(n/4)),h=Ur(Gh),p=(h.x0+h.x1)/2,y=h.x1-h.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var x=[],m=t==="karma"?2.6:h.y1-Math.max(h.y0,.3),_=Math.max(2,Math.min(f,Math.floor(m/1.9))),A=Math.min(o,m/_/2*.98);for(l=0;l<_;l++)x.push(h.y1-A-(m-2*A)*(l/(_-1)));for(l=0;l<f;l++){var S=l%_,P=S+_<f||l>=_,w=l>=_?1:-1;c({tip:"ray",y:x[S],x:P?p+w*y/4:p,z:h.z,r:A,g:(P?y/4:y/2)-A-(P?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}Q.rayTakim(h.x0+.3,h.x1-.3,x,h.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"ip",x:h.x0+2+(y-4)*((l+.5)/f),y:h.y1,z:h.z,ip:o+1.1+e()*Math.max(.3,h.y1-h.y0-2*o-1.2),hiz:1.1+e()*.3});Q.ipTakim(h.x0+.9,h.x1-.9,h.y1,h.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,y/f/2.15);var g=[];for(l=0;l<f;l++){var b=h.x0+o+(y-2*o)*(f<2?.5:l/(f-1)),B=Math.max(h.y0+o*.9,3);g.push([b,1.9]),c({tip:"cik",x:b,y:.4,z:h.z,yuk:B+e()*Math.max(.2,h.y1-o-B)-.4,hiz:.75+e()*.35,r:o})}Q.kutuTakim(g,h.z)}else if(t==="donen"){var L=Math.min(3.6,y/2-o-.2,(h.y1-h.y0)/2-o*.6),V=n<7?4:5;L<o*1.75&&(o=L/1.75);var C=Math.max(L+o+.4,h.y0+L+o*.6);for(M.donen={x:p,y:C,z:h.z,r:L,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:Q.carkKoy(p,C,h.z,L,V)},l=0;l<V;l++)c({tip:"donen",faz:l*Bn/V,x:p,y:C,z:h.z})}else if(t==="araba"){f=n<9?3:4;var F=[15,18,21,16.5];for(l=0;l<f;l++){var D=Ur(F[l]),K=(D.x1-D.x0)/2-o-.2;c({tip:"araba",x:(D.x0+D.x1)/2,y:o+1+l%2*1.1,z:D.z,g:K,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,y/f/2.4),l=0;l<f;l++){var Z=h.x0+o+(y-2*o)*(l/(f-1)),N=Math.max(h.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,h.y1-2*o-.6));c({x:Z,y:N,z:h.z}),u(Z,N,o*2.3,h.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"balon",x:h.x0+o+.3+(y-2*o-.6)*(l/(f-1)),y:Math.max(h.y0,.4)+o*.5,z:h.z-l%2*2,yuk:Math.max(2.4,h.y1-Math.max(h.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var O=y<11?1:2,Y=Math.min(o,1.15),nt=Y*2.05;for(l=0;l<O;l++){var ut=p+(O<2?0:(l-.5)*y*.52),Rt=Math.max(h.y0+.9,1.2);c({tip:"fici",x:ut,y:Rt,z:h.z,r:.95,hp:i*.4}),[[-nt,.35],[nt,.35],[0,nt*1.12]].forEach(function(Ot){c({x:ut+Ot[0],y:Rt+Ot[1],z:h.z-.4,r:Y,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var te=Math.max(2.9,4.4-n*.06),lt=e()*Bn,yt=.6+Math.min(.4,n*.01),St=y*.62,wt=Math.min(6.4,h.y1*.8),vt=Math.max(1.2,y/2-te/2-1.6);for([-1,1].forEach(function(Ot){M.duvar.push({plaka:!0,yan:!0,x:p,x0:p+Ot*(St+te)/2,w:St,h:wt,z:h.z+2.4,g:vt,hiz:yt,faz:lt,y0:0,y1:wt,m:Q.kapiKoy(St,wt,p+Ot*(St+te)/2,h.z+2.4,Ot)})}),o=Math.min(o,y/9),l=0;l<4;l++)c({x:h.x0+o+.4+(y-2*o-.8)*(l/3),y:Math.max(h.y0,.4)+o+e()*Math.max(.3,Math.min(wt-1.4,h.y1-2*o)-Math.max(h.y0,.4)-o),z:h.z})}else if(t==="kacak")Nl(2,o,e).forEach(function(Ot){c({tip:"kacak",x:Ot.x,y:Ot.y,z:Ot.z})});else if(t==="robot"){var _t=M.ras=xb(n),Bt=Math.min(4,2+Math.floor((_t+1)/2)),ue=_t<1?0:_t<3?1:2,be=Ur(15.5),Ce=Ur(23),xt=Math.max(be.x0,Ce.x0)+1,It=Math.min(12.5,be.x1,Ce.x1)-1;It-xt<4&&(It=Math.min(8.5,Ce.x1),xt=Math.max(-6,It-6)),M.alan={x0:xt,x1:It,z0:be.z,z1:Ce.z},M.atB=3.4;var Pt=_t<2?0:_t<4?1:2;for(l=0;l<Bt;l++){var Zt=xt+(It-xt)*((l+.5)/Bt);c({tip:"robot",atar:l>=Bt-ue?1:0,tn:l+M.di,x:Zt,y:1.55,z:be.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,kh()*(_t?1.6:.9)),guc:l>=Bt-Pt?1:0,sekil:"yuvarlak",renk:l>=Bt-ue?"kirmizi":"mavi",hz:1.5+_t*.18+e()*.4,bekR:.3+l*.35})}}else if(t==="renk"){var Ut=["kirmizi","mavi","sari","yesil"],me=Ut[Math.floor(e()*4)],jt=Ut.filter(function(Ot){return Ot!==me})[Math.floor(e()*3)];Nl(7,o*.96,e).forEach(function(Ot,$t){c({x:Ot.x,y:Ot.y,z:Ot.z,r:o*.96,renk:$t<4?me:jt})}),M.gorev={tur:"renk",renk:me}}else if(t==="sira"){for(var ge=[];ge.length<4;){var xe=1+Math.floor(e()*Math.min(99,12+n*3));ge.indexOf(xe)<0&&ge.push(xe)}Nl(4,o*1.12,e).forEach(function(Ot,$t){c({x:Ot.x,y:Ot.y,z:Ot.z,r:o*1.12,renk:"mavi",no:ge[$t]})}),M.gorev={tur:"sira"}}else if(Nl(f,o,e).forEach(function(Ot,$t){var we=t==="zirh"&&$t%2===0;c({x:Ot.x,y:Ot.y,z:Ot.z,zirh:we,hp:we?i*2.4:i})}),t==="altin"){var Qt=Ur(22.5);c({tip:"ray",x:(Qt.x0+Qt.x1)/2,y:Qt.y1-o*.9,z:Qt.z,g:(Qt.x1-Qt.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),Q.rayTakim(Qt.x0+.3,Qt.x1-.3,[Qt.y1-o*.9],Qt.z)}n>=20&&!M.gorev&&r.forEach(function(Ot,$t){!Ot.zirh&&Ot.tip!=="fici"&&Ot.tip!=="kacak"&&Ot.tip!=="robot"&&($t+M.di)%3===0&&(Ot.zirh=!0,Ot.hp=Ot.mhp=Ot.hp*1.8,Q.hedefSil(Ot),Q.hedefKur(Ot))}),r.forEach(function(Ot){Ot.guc&&(Ot.hp=Ot.mhp=Math.max(i*3.2,kh()*(5+Math.min(3,(M.ras-2)*.7))))}),M.T=r,M.hal="vur",Nb();var J=M.gorev;cn(t==="renk"?"Yaln\u0131z "+vp[J.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:M.ras===2&&!M.gucS&&(M.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":M.ras<1?"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!M.di?fn.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(M.rz?" R\xFCzg\xE2r "+(M.rz>0?"\u25B6":"\u25C0"):""),J?0:2800)}function yb(n){var t=Ur(20),e=M.boss&&!M.boss.dus?M.boss:null,i=e||ai.kur(M.b,n,60),r=t.x1-t.x0;!e&&M.b>=15&&(i.top=0,i.H.forEach(function(s){s.hp=Math.max(s.hp,kh()*(s.cek?8:2.2)),i.top+=s.hp})),i.o=Math.min(.0275,r/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(r-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,M.boss=i,Q.bossKoy(i),M.T=i.H.filter(function(s){return!s.pr||!s.pr.yok}).map(function(s){var a={tip:"boss",q:s,cek:s.cek,r:s.r*i.o*1.08,hp:s.can===void 0?s.hp:s.can,mhp:s.hp,guc:s.cek&&M.b>=15?1:0,renk:s.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:s.zirh,x:0,y:0,z:i.z+Q.bossOn(i,s)*i.o+.14};return Q.hedefKur(a),a}),M.hal="vur",e||cn(i.Q.cag,2600)}function _p(n,t,e){var i=M.boss,r=ai.yeri(i,e,n,t);return{x:i.X+(r.x-190)*i.o,y:i.taban+(400-r.y)*i.o}}function vb(n){var t=M.boss,e=n.q.pr,i=t.Q;Q.bossDok(e.no),e.yok=!0;var r=M.T.filter(function(s){return!s.cek}).length;r?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(s){return t.p[s].yok})?cn(i.dus,2400):cn("Par\xE7a koptu! Kalan: "+r,1500):(t.asama=2,t.kt=0,Re("celik"),cn("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function _b(n){var t=M.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,Q.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),Q.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),cn(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function Mb(){var n=M.boss,t=_p(190,200),e=!W.bs[n.id],i=ai.odul(M.b,e);n.dus=1,Q.bossYik(),M.at.forEach(function(s){Q.sandikSil(s.m)}),M.at=[],Re("buyuk"),W.bs[n.id]=(W.bs[n.id]||0)+1,M.odul=i,M.ilk=e,us(i);for(var r=0;r<9;r++)Q.duman(t.x+(tn()-.5)*330*n.o,t.y+(tn()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);Q.altinSac(t.x,t.y,n.z+2),Os(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),Sp(),cn(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function Sb(n){var t=M.boss;if(t&&M.hal==="vur"&&!t.dus&&(ai.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-M.b*.05)+tn()*1.2;var e=_p(t.Q.at[0],t.Q.at[1]),i=2.3,r=8,s=(tn()-.5)*4,a=-Xe-Q.tank.olcu.L*.3,o=t.z+2.2,l=Q.sandikKoy(e.x,o,1.3);Re("roket"),M.at.push({m:l,x:e.x,y:e.y,z:o,vx:(s-e.x)/i,vy:(1.4+Q.yuk(a)-e.y)/i+r*i/2,vz:(a-o)/i,yc:r,a:0,r:.95}),M.atS||(M.atS=1,cn("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function Xh(n){if(Q.sandikSil(n.m),n.tur){Q.duman(n.x,n.y,n.z,4,1.5,Q.topRenk());return}Q.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),Q.duman(n.x,n.y,n.z,2,1.1)}function bb(n,t,e,i){for(var r=0;r<M.at.length;r++){var s=M.at[r],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((s.x-t)*a+(s.y-e)*o+(s.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-s.x,e+o*c-s.y,i+l*c-s.z)<s.r+n.r){var u=6+Math.min(24,Math.floor(M.b/2));return M.at.splice(r,1),Xh(s),Re("kir"),us(u),Os(s.x,s.y+1,s.z,"Havada! +"+u,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&M.isabet++),!0}}return!1}function Eb(n){Re("buyuk"),Q.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),Q.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),M.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&ua(t,1e6,!1,!1)}),cn("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function Tb(n){var t=Nl(6,n.r,tn).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!M.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function Ab(n,t,e){var i=Mg[(M.b-1)%Mg.length],r=ne.DEV[i],s=Ur(19),a=r.don?344:400,o=Math.max(0,s.y0-.7),l=Math.min(.0285,(s.x1-s.x0)/(r.asili?450:392),(s.y1+(r.asili?2.4:.5)-o)/(r.asili?440:a));r.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(s.x0+s.x1)/2,u=Q.devKur(i,l,c,o,s.z);M.dev={tip:i,o:l,x:c,y:o,z:s.z,don:r.don,asili:r.asili,aci:0,dus:0,pv:r.don?172:200},M.T=r.P.map(function(d,f){var h=f===r.P.length-1,p={tip:"dev",son:h,kilit:h,px:d[0],py:d[1],r:d[2]*l*1.06,hp:h?n*3.2:n*1.5,mhp:h?n*3.2:n*1.5,renk:h?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!h&&M.b>5&&f%2===0,x:0,y:0,z:s.z+u+.25};return Q.hedefKur(p),p}),M.b>=3&&e(c,o+250*l,128*l,s.z+u+2.6,.8+Math.min(.6,M.b*.03)),M.hal="vur",cn(r.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function wb(n,t){var e=M.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,r=(n.py-e.pv)*e.o,s=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-r*s,n.y=e.y+(400-e.pv)*e.o-(i*s+r*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=M.boss,l=n.q,c=_p(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var u=ke*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){u=(ke*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,u*9,(1-u)*9)),n.x=n.bx+Math.sin(ke*.8+n.faz*9)*.3,n.y=n.by+u*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){Rb(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=M.donen,f=ke*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(u)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(u)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var h=Math.max(0,Math.min(1,.5+Math.sin(u)*1.15));h=h*h*(3-2*h),n.c=h,n.y=n.by+h*n.yuk,n.x=n.bx,n.vur=h>.35}else n.x=n.bx,n.y=n.by}function qg(n){for(var t=M.alan,e=null,i=-1,r=0;r<7;r++){var s=t.x0+tn()*(t.x1-t.x0),a=t.z0-tn()*(t.z0-t.z1),o=Math.min(6,Math.hypot(s-n.bx,a-n.z))*.6;M.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(s-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[s,a])}n.wx=e[0],n.wz=e[1]}function Rb(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),M.hal!=="vur"||M.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&Ib(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&qg(n);var e=n.wx-n.bx,i=n.wz-n.z,r=Math.hypot(e,i),s=n.hz*(n.kos?1.8:1);if(r<.15)n.wx=void 0,n.bekR=.5+tn()*.9;else{s=Math.min(s,r*3+.3),n.vx=e/r*s,n.vz=i/r*s,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}M.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,u=(n.guc||l.guc?3:2.5)-Math.abs(c);u>0&&(n.bx=Math.max(M.alan.x0,Math.min(M.alan.x1,n.bx+((c||M.T.indexOf(n)-M.T.indexOf(l))>0?1:-1)*Math.min(u,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function Cb(n){if(!(M.tip!=="robot"||M.hal!=="vur"||M.tamir>0||pi()||bt.iz>0)&&!((M.atB-=n)>0)){var t=M.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(tn()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,M.atB=Math.max(3,5.4-M.ras*.42)+tn()}}}function Ib(n){var t=M.ras>=5&&tn()<.5?2:1,e=Q.tank.olcu,i=Math.max(1.9,2.7-M.ras*.14),r=7.5;Re("havan"),n.bekR=.5;for(var s=0;s<t;s++){var a=Math.max(-Zl,Math.min(Zl,vn+(M.ras>=3?as*.35:0)+(t>1?(s?1:-1)*(e.en+.7):0))),o=-Xe-e.L*.25,l=n.x+.9,c=2.3,u=n.z+.6;Q.duman(l,c,u,2,.7,12171700),M.at.push({tur:"top",m:Q.topAl(),x:l,y:c,z:u,vx:(a-l)/i,vy:(e.yuk*.55+Q.yuk(o)-c)/i+r*i/2,vz:(o-u)/i,yc:r,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var Sg=3;function Pb(n){M.tamir>0||(M.kal--,Re(W.pr.zh?"celik":"yumus"),W.pr.zh&&Q.parcala(n.x,n.y+.3,n.z-.4,.5,"#8b939a",7,.9),Q.duman(n.x,n.y,n.z,5,1.7,Q.topRenk(),0,.4,.4,.5),M.kal<=0?(M.tamir=Sg,Hs(),cn("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",Sg*1e3)):cn("Kalkan: "+M.kal+" kald\u0131. Yana ka\xE7!",1500))}function kb(n){for(var t=M.at.length-1;t>=0;t--){var e=M.at[t],i=Q.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var r=Math.abs(e.x-vn)<i.en+(e.tur?.25:0)&&e.z>-Xe-i.L*.6;if(e.tur){e.t+=n,r&&e.y<i.yuk+Fl+.2?(Pb(e),Q.sandikSil(e.m),M.at.splice(t,1)):e.y<Q.yuk(e.z)+.35&&(Q.duman(e.x,e.y,e.z,3,1.3,Q.topRenk()),Q.sandikSil(e.m),M.at.splice(t,1),!e.say&&Math.abs(e.hx-vn)<i.en+2.4&&(M.kac=(M.kac||0)+1,M.kac===1&&cn("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<Q.yuk(e.z)+(r?i.yuk*.8:.5)&&(Xh(e),Re("kir"),M.at.splice(t,1))}var s=M.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=s[t];Q.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var rn=Q.filo,bt={},pr=_o(),mr=_o(),rp=_o(),Db={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function Jg(){var n=Q.tank.olcu;bt.bm==="pilot"&&setTimeout(Mp,0),bt={iz:0,lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){rn.L[t]&&rn.birak(rn.L[t],vn+(e?1:-1)*(n.en+1.4),n.tepe+1,-Xe+1)}),rn.L.bd&&(rn.L.bd.bomba.visible=!0),rn.lazerKapa()}function Lb(n,t){return!!rn.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function Nb(){if(!(!M.gz&&!W.pr.rd)){var n=M.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!M.gorev||M.gorev.tur!=="renk"||t.renk===M.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,Math.max(W.pr.rd,M.gz?M.b<12?1:M.b<25?2:3:0)).forEach(function(t){t.isr=1})}}function Ub(n){var t=Q.tank.olcu,e=rn.L.sl,i=rn.L.bd,r=Q.yuk(-Xe),s=M.hal==="vur"&&ke-M.sonAt<6;if(Q.isaret(M.hal==="vur"?M.T.filter(function(S){return S.isr}):[],ke),e){var a=bt.he;if(!a||a.hp<=0||!Ki(a)||(bt.heT-=n)<0){var o=s?bp(e.p.x,e.p.y,e.p.z):[];a=bt.he=o.length?o[Math.min(o.length-1,Math.floor(tn()*2))]:null,bt.heT=4+tn()*2,bt.yn=tn()<.5?-1:1}var l=W.dn.lz>=2&&M.at.filter(function(S){return S.tur&&S.t>.25&&S.t<S.T-.5&&Math.abs(S.hx-vn)<t.en+.4})[0];if((bt.sT-=n)<0&&(bt.sT=3+tn()*3,bt.slot=Math.floor(tn()*3)),M.hal==="git"&&M.gz)pr.set(Math.sin(ke*.8)*5,5.2+Math.sin(ke*.5),-M.sx-9),mr.set(Math.sin(ke*1.3)*9,1,-M.sx-19),!M.gzS&&Math.abs(e.p.z-pr.z)<6&&(M.gzS=1,cn("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+Db[M.D[M.di]]+" var!",2600)),rn.uc(e,pr,mr,17,n,ke,M.rz);else if(s&&a){var c=8.2+Math.sin(ke*.5)*1.2;pr.set(a.x+bt.yn*(3.2+Math.sin(ke*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(ke*.9)*.7)),a.z+c),mr.set(a.x,a.y,a.z),rn.uc(e,pr,mr,12,n,ke,M.rz)}else{var u=[[-t.en-1.4,t.tepe+.7,.4],[-t.en-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][bt.slot];pr.set(vn+u[0],r+u[1],-Xe+u[2]),mr.set(vn+Math.sin(ke*.6)*5,2,-Xe-16),rn.uc(e,pr,mr,14,n,ke,M.rz)}if(s&&a&&(vg-=n)<0&&e.p.distanceTo(mr)<15&&!(bt.lzS>0)){vg=1.9-.3*W.pr.rd;var d=rn.namlu(e,Kn),f=Vg.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();Ni.push({t:"dr",g:Q.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:nr(W.nm)*.55,om:1})}if(W.dn.lz&&(bt.lzT-=n,!(bt.lzS>0)&&bt.lzT<0&&M.hal==="vur"&&(l||s&&a)&&(bt.lzS=bt.lzB=l?.75:1.3,bt.lzH=l||a,Re("lazer")),bt.lzS>0)){var h=bt.lzH,p=h.tur?M.at.indexOf(h)<0:h.hp<=0||M.hal!=="vur";p?bt.lzS>.3&&(bt.lzS=.3):(bt.lx=h.x,bt.ly=h.y,bt.lz=h.z+(h.tur?0:.15)),bt.lzS-=n,rn.lazer(e,bt.lx,bt.ly,bt.lz,Math.min(1,(bt.lzB-bt.lzS)/.3,bt.lzS/.3)),!p&&bt.lzS<=.3&&!bt.lzV&&(bt.lzV=1,h.tur?(M.at.splice(M.at.indexOf(h),1),Q.sandikSil(h.m),Q.duman(h.x,h.y,h.z,3,1.1,Q.topRenk()),Os(h.x,h.y+1,h.z,"Dron korudu!","#fff")):(Q.duman(h.x,h.y,h.z+.3,2,.8,9079430),ua(h,nr(W.nm)*(.8+W.dn.lz*.5),!1,!1))),bt.lzS<=0&&(bt.lzV=0,bt.lzT=7-W.dn.lz*1.1,rn.lazerKapa())}}if(i&&(bt.bmT=Math.max(0,bt.bmT-n),bt.bm==="pilot"))if(M.hal!=="vur")sp(),bt.bmT=0;else{var y=Xg(),x=Wg(),m;if(Math.abs(y)+Math.abs(x)>.12)bt.dur=0,bt.px+=Math.max(-1,Math.min(1,i.p.x+y*3.4-bt.px))*n*14,bt.pz+=Math.max(-1,Math.min(1,i.p.z-x*3.4-bt.pz))*n*14;else if(bt.dur||(bt.dur=1,bt.px=i.p.x+i.v.x*.12,bt.pz=i.p.z+i.v.z*.12),m=Yh(bt.px,bt.pz),m){var _=1-Math.exp(-n*3);bt.px+=(m.x-bt.px)*_,bt.pz+=(m.z-bt.pz)*_}bt.px=Math.max(-13,Math.min(13,bt.px)),bt.pz=Math.max(-M.sx-Gh-13,Math.min(-Xe-3,bt.pz));var A=7.5;M.T.forEach(function(S){S.gel!==0&&Math.hypot(S.x-bt.px,S.z-bt.pz)<4&&(A=Math.max(A,S.y+S.r+2.2))}),bt.py+=(Math.min(13,A)-bt.py)*(1-Math.exp(-n*2.5)),pr.set(bt.px,bt.py,bt.pz),mr.set(bt.px,0,bt.pz-20),rn.uc(i,pr,mr,19,n,ke,0),(bt.ps-=n)<=0&&(sp(),bt.bmT=bt.bmM=3,cn("Dron pilini doldurmaya d\xF6nd\xFC. Bomba h\xE2l\xE2 sende!",1800))}i&&bt.bm!=="pilot"&&(pr.set(vn+t.en*.4+Math.sin(ke*.35)*1.3,r+t.tepe+1.5+Math.sin(ke*.6)*.3,-Xe-1.6+Math.cos(ke*.35)*.9),mr.set(vn,2,-Xe-18),rn.uc(i,pr,mr,15,n,ke,M.rz),!i.bomba.visible&&bt.bmT<1&&(i.bomba.visible=!0))}function pi(){return bt.bm==="pilot"}function Yh(n,t){var e=null,i=3.2;return M.T.forEach(function(r){if(Ki(r)){var s=Math.hypot(r.x-n,r.z-t)-r.r*.5;s<i&&(i=s,e=r)}}),e}function zb(){if(pi())return $g();if(!(!W.dn.bd||!rn.L.bd||!M||M.hal!=="vur"||M.tamir>0||bt.bmT>0)){var n=rn.L.bd.p;bt.bm="pilot",bt.px=n.x,bt.pz=n.z-2,bt.py=Math.max(7.5,n.y),bt.ps=18,bt.iz=0,rp.copy(n);var t=M.T.filter(Ki),e=Math.max(1,t.length);bt.or={x:0,z:t.length?0:-Xe-16},t.forEach(function(i){bt.or.x+=i.x/e,bt.or.z+=i.z/e}),Hs(),ir=!1,M.at=M.at.filter(function(i){return i.tur?(Xh(i),!1):!0}),Re("roket"),Mp(),cn("Dronu sen u\xE7ur! Hedefin \xFCst\xFCnde BIRAK!",2600)}}function sp(){bt.bm="esle",ir=!1,Hs(),Mp()}function Mp(){var n=pi();mt("bAtes").textContent=n?"BIRAK":"ATE\u015E",mt("tus").classList.toggle("pilot",n),Br()}function $g(){var n=rn.L.bd,t=Yh(n.p.x,n.p.z);n.bomba.visible=!1,Re("tik"),Ni.push({t:"bm",g:Q.mermiAl("bm"),x:n.p.x,y:n.p.y-.5,z:n.p.z,vy:-1,ty:t?t.y:.3,he:t,h:nr(W.nm)*2.6,r:.3,el:1}),bt.bmT=bt.bmM=t?11-1.6*W.pr.rd:4,bt.iz=1.5,sp()}function Ki(n){if(!n.vur||n.hp<=0)return!1;var t=M.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,M.T.map(function(e){return e.no})):!0}var Fb={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function ua(n,t,e,i){if(n.kilit)return Re("celik"),n.sal=.5,i&&cn("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return Re("celik"),i&&cn("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!Ki(n))return n.sal=1,i&&(Re("yanlis"),M.gorev&&cn(M.gorev.tur==="renk"?"Yaln\u0131z "+vp[M.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=W.pr.rd>1?1.5:1.3),n.guc&&!i){var r=n.mhp*gb;if(n.hp<=r)return Re("celik"),n.sal=.4,t>nr(W.nm)*.8&&!(M.gucT>ke)&&(M.gucT=ke+3,cn("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-r)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=nr(W.nm)*.5)&&(n.kos=1.1,n.sarj=0,n.bekR=0,qg(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<nr(W.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,M.hasar+=t,e&&i&&(M.tam++,W.tm++,Os(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),Re("tam"),us(1)),n.hp<=.001?(Bb(n),!0):(Re("tik"),Q.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&_b(n),n.tip==="kacak"&&t>=nr(W.nm)*.8&&Tb(n),!0)}function us(n){M.para+=n,W.kz+=n}function Bb(n){n.hp=0,M.T.splice(M.T.indexOf(n),1),W.th++,M.kirik++,Re("kir");var t=M.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?n.guc?22:n.atar?12:8:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(us(e),Os(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&Q.robotDagil(n.x,n.y,n.z),Q.hedefSil(n),Q.parcala(n.x,n.y,n.z+.2,n.r,Fb[n.renk],n.son?14:18,1),Q.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&Eb(n),M.hal==="vur")if(n.tip==="boss")n.cek?Mb():vb(n);else if(n.tip==="dev"){if(n.son)Ob();else if(M.T.length===1){var i=M.T[0];i.kilit=!1,Re("celik"),Q.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),cn("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else M.T.some(function(r){return r.tip!=="fici"&&(!M.gorev||M.gorev.tur!=="renk"||r.renk===M.gorev.renk)})||Sp()}function Ob(){var n=M.dev;n.dus=1,Re("buyuk"),Q.devYik();for(var t=0;t<9;t++)Q.duman(n.x+(tn()-.5)*330*n.o,n.y+tn()*tn()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);Sp(),cn(ne.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function Sp(){M.tip==="robot"&&W.dn.rb++,M.kal=Math.min(uo(),M.kal+1),M.tamir=0,M.at=M.at.filter(function(n){return n.tur?(Xh(n),!1):!0}),M.T.forEach(function(n){n.git=1}),M.gidenler=M.T,M.T=[],M.hal="bitti",M.bek=M.tip==="boss"?3.8:M.tip==="dev"?3:1.5,ir=!1,Q.nisanCiz(null),Q.takimGit(),M.tip!=="dev"&&M.tip!=="boss"&&cn(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][M.di%4],1200),zi()}var Kh=[],Hb=0;for($d=0;$d<8;$d++)_h=document.createElement("div"),_h.className="uc",document.body.appendChild(_h),Kh.push({e:_h,om:0});var _h,$d;function Os(n,t,e,i,r,s){var a=Kh[Hb++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=r,a.e.style.fontSize=s?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function Gb(n){Kh.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||ln!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=Q.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function Ql(){var n=Q.tank;return n.ucu(Kn),n.mili(ql),Vg.copy(Kn).sub(ql).normalize()}function Vb(){var n=Ql(),t=Kn;Ni.push({t:"top",g:Q.mermiAl(Ui()?"kf"+W.pr.fr:W.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*Yi,vy:n.y*Yi,vz:n.z*Yi,r:.2+W.gv*.05,h:kh()*eb(),del:!!W.sl.ry,v:[],om:4.5,is:0,iz:[],say0:M.hal==="vur"}),M.sonAt=ke,M.hal==="vur"&&M.atis++,Ih=.32,bh=nb(W.hz)*(xr(4)?.82:1)*(Ui()?.72:1),Q.duman(t.x,t.y,t.z-.2,4,.5+W.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),Re("top")}function Wb(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function Xb(){for(var n=Ql(),t=Kn.x,e=Kn.y,i=Kn.z,r=n.x*Yi,s=n.y*Yi,a=n.z*Yi,o=[],l=Math.min(3.2,Wb(M.b)*(M.gz?1.6:1)*(Eh("col")?.6:1)*(1+.4*W.pr.pj+(xr(2)?.5:0))),c=0;c<l&&o.length<180;){for(var u=0;u<3;u++){var d=i,f=e,h=t;if(s-=Hh/60,r+=M.rz*Vh/60,t+=r/60,e+=s/60,i+=a/60,c+=1/60,e<Q.yuk(i)||Zh(h,f,d,t,e,i))return o}o.push(t,e,i)}return o}function Yb(){for(var n=Ql(),t=Kn.x,e=Kn.y,i=Kn.z,r=n.x*Yi,s=n.y*Yi,a=n.z*Yi,o=0;o<230;o++){var l=t,c=e,u=i;s-=Hh/60,r+=M.rz*Vh/60,t+=r/60,e+=s/60,i+=a/60;for(var d=null,f=0;f<M.T.length;f++){var h=M.T[f];if(!(u<h.z||i>h.z||u===i)){var p=(u-h.z)/(u-i),y=l+(t-l)*p,x=c+(e-c)*p;Math.hypot(y-h.x,x-h.y)<h.r+.12&&(d={x:y,y:x,z:h.z+.4,on:W.pr.pj>1&&Ki(h)})}}if(d)return d;var m=Zh(l,c,u,t,e,i);if(m)return{x:t,y:e,z:m.z+.4};if(e<Q.yuk(i)+.08)return{x:t,y:Q.yuk(i)+.14,z:i,yer:1}}return null}function Kb(n,t){(M.kt||[]).forEach(function(c){Q.sandikSil(c.m)}),M.kt=[];var e=W.pr.db;if(!(!e||t-n<8))for(var i=Math.min(1+e,Math.floor((t-n)/5)),r=0;r<i;r++){var s=e>2&&r%2===1,a=s?.85:e>1&&r%2===0?.56:.4,o=-(n+3+(t-n-3)*r/i),l=(tn()-.5)*1.2;M.sn=M.sn.filter(function(c){return Math.abs(c.z-o)>a+c.s*.6?!0:(Q.sandikSil(c.m),!1)}),M.kt.push({x:l,z:o,r:a,l:s?0:a>.5?8:7,y:r%2?1:-1,h:0,d:0,m:Q.kutukKoy(l,o,a,s?0:a>.5?8:7)})}}function Zb(n){var t=Q.tank.olcu,e=-Xe-(t.bic||t.L*.52),i=0;return M.kt?(M.kt=M.kt.filter(function(r){var s=r.m;if(r.h<2){var a=e-i-r.r;if(r.z>a&&r.z<-Xe+t.L*.5&&Math.abs(r.x-vn)<t.en+(r.l/2||r.r)){r.h||(r.h=1,Re("tik"),Q.duman(r.x,Q.yuk(r.z)+.4,r.z,3,1),M.ktM||(M.ktM=1,cn("K\xFCt\xFC\u011F\xFC it, yoldan at!",1500)));var o=r.z-a;r.d+=o,r.z=a,s.rotation.x-=o/r.r,r.l||(r.x+=(vn-r.x)*Math.min(1,n*2))}if(r.h&&(i=e-r.z+r.r),r.d>6||r.h&&r.z<-M.sx-Q.tank.olcu.L*.5+.4){r.h=2,r.v=r.y*(5.5+tn()*1.5),r.vy=2.6;var l=[0,5,8,12][W.pr.db];Re("kir"),us(l),Os(r.x,Q.yuk(r.z)+2.2,r.z,"Yol a\xE7\u0131ld\u0131! +"+l,"#F7DF93",!0)}return s.position.set(r.x,Q.yuk(r.z)+r.r,r.z),!0}return r.x+=r.v*n,r.vy-=12*n,r.yk=Math.max(0,(r.yk||0)+r.vy*n),!r.yk&&r.vy<0&&(r.vy*=-.35),r.l&&(s.rotation.y+=(r.y*-1.35-s.rotation.y)*Math.min(1,n*3)),s.rotation.x-=Math.abs(r.v)*n/r.r,s.position.set(r.x,Q.yuk(r.z)+r.r+r.yk,r.z),Math.abs(r.x)>12?(Q.duman(r.x,.6,r.z,3,1.2),Q.sandikSil(s),!1):!0}),i):0}function Zh(n,t,e,i,r,s){var a=M.duvar;if(M.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||s>l.z||e===s)){var c=(e-l.z)/(e-s),u=n+(i-n)*c,d=t+(r-t)*c;if(Math.abs(u-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function qb(n){if(M.seri=(M.seri||0)+1,M.seri%3===0){var t=Math.min(8,M.seri/3+1);us(t),Os(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+M.seri+"! +"+t,"#F7DF93",!0)}}function fa(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function bp(n,t,e){var i=M.T.filter(Ki);return i.sort(function(r,s){return fa(r,n,t,e)-fa(s,n,t,e)}),i}function Jb(){if(!(!W.sl.rk||go>0||M&&M.tamir>0||!M||M.hal!=="vur")){var n=bp(0,2,-Xe-Gh);if(n.length){go=9,Re("roket");for(var t=0;t<4;t++){var e=Q.tank.rkUcu(Kn),i=t%2?1:-1;Ni.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:nr(W.nm)*1.2,r:.3,om:4})}}}}var ap=13;function $b(){if(!Ui()||zs>0||!M||M.tamir>0||M.hal!=="vur"||pi())return;var n=M.T.filter(Ki),t=[];if(!n.length)return;function e(s){return n.filter(function(a){return fa(s,a.x,a.y,a.z)<6}).length}var i=n.slice().sort(function(s,a){return e(a)-e(s)});if(t.push(i[0]),Xl()>2){var r=i.filter(function(s){return fa(s,i[0].x,i[0].y,i[0].z)>=6})[0];t.push(r||i[0])}ap=Xl()>0?11:13,zs=ap,Re("roket"),Ih=.5,t.forEach(function(s,a){var o=Q.tank.rkUcu(Kn);Q.duman(o.x,o.y,o.z+1.6,6,1.5,11842218,0,.6,2.4,.5),Ni.push({t:"fz",g:Q.mermiAl("fz"+W.pr.fr),x:o.x,y:o.y,z:o.z,x0:o.x+(t.length>1?a-.5:0),y0:o.y,z0:o.z,x1:s.x,y1:s.y,z1:s.z,he:s,p:-a*.18,su:1.45,yk:7,yr:6,h:nr(W.nm)*(t.length>1?2.6:3.6),r:.5})})}function jg(){ln!=="oyun"||!M||!Oh()||Ph>0||pi()||bt.iz>0||M.tamir>0||(Ph=.8,M.dg=1,ir=!1,Re("tik"))}function jb(){M.dg=0,W.pr.fa=Ui()?0:1,zi(),Bs(),er=Math.min(1.45,Math.max(-.18,er)),sx(),Br(),cn(Ui()?"F\xFCze kamyonu geldi!":"Tank geldi!",1300)}function Qb(){if(!(!W.sl.hv||xo>0||M&&M.tamir>0||!M||M.hal!=="vur")){var n=M.T.filter(Ki);if(n.length){var t=null,e=-1;n.forEach(function(r){var s=n.filter(function(a){return fa(r,a.x,a.y,a.z)<4.6}).length;s>e&&(e=s,t=r)}),xo=12,Re("havan");var i=Q.tank.hvUcu(Kn);Q.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),Ni.push({t:"hv",g:Q.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:nr(W.nm)*2,r:.4})}}}function t2(n,t,e,i){var r=null,s=2;return M.T.forEach(function(a){if(!(a.gel<.3||a.cek&&M.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!Ki(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(M.tip==="siper"||M.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&s>1){s=1,r=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=s)){var u=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(u-a.x,d-a.y);f<a.r+n.r*.6&&(s=c,r=a,n.dx=f,n.cx=u,n.cy=d)}}}}),r}function e2(n){for(var t=Ni.length-1;t>=0;t--){var e=Ni[t],i=e.x,r=e.y,s=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr"&&(e.vy-=Hh*n,e.vx+=M.rz*Vh*n),e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),M.at.length&&bb(e,i,r,s)){e.g&&(e.g.visible=!1),Ni.splice(t,1);continue}var o=M.hal==="vur"&&t2(e,i,r,s);if(o)if(e.t==="top"){var l=e.dx<o.r*.2,c=Ki(o)||o.cek;ua(o,e.h,l,!0)&&!e.say&&(e.say=1,e.say0&&M.isabet++,qb(o)),e.del||!c?e.v.push(o):a=!0}else ua(o,e.h,!1,!1),a=!0;if(!a&&e.t!=="dr"){var u=Zh(i,r,s,e.x,e.y,e.z);u&&(a=!0,e.t==="top"&&(Re(u.plaka?"celik":"tik"),Q.parcala(e.x,e.y,u.z+.4,.5,u.plaka?"#8b939a":"#cbb58a",5,.7),Q.duman(e.x,e.y,u.z+.5,3,.8),!u.plaka&&(M.dv=(M.dv||0)+1)%4===0&&cn("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,Q.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var d=Q.yuk(e.z);e.y<d+.1&&(a=!0,e.t==="top"&&Q.duman(e.x,d+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(M.seri=0),M.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=Q.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=bp(e.x,e.y,e.z)[0]),e.he){var f=e.he.x-e.x,h=e.he.y-e.y,p=e.he.z+.2-e.z,y=Math.hypot(f,h,p)||1,x=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(f/y*21-e.vx)*x,e.vy+=(h/y*21-e.vy)*x,e.vz+=(p/y*21-e.vz)*x,y<e.he.r*.8+.3&&(Q.duman(e.x,e.y,e.z,3,1.2,11579046),ua(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,Q.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||M.hal!=="vur")&&(a=!0)}else if(e.t==="bm"){if(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)){a=!0,Q.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),Q.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),Re("buyuk");var m=0;M.T.slice().forEach(function(_){M.hal==="vur"&&Ki(_)&&fa(_,e.x,e.y,e.z)<5.2&&(m++,ua(_,e.h,!1,!1))}),e.el&&cn(m>1?"Tam \xFCst\xFCne! "+m+" hedef birden!":m?"Tam \xFCst\xFCne!":"Az kald\u0131! Dron birazdan yine haz\u0131r.",1500)}}else{if(e.p+=n/(e.su||1.15),e.p<0){e.g.visible=!1;continue}e.g.visible=!0,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*(e.yk||5.5),e.t==="fz"&&(e.is=(e.is||0)-n)<0&&(e.is=.05,Q.duman(e.x,e.y,e.z+1.2,1,.8,12500666,0,0,.5,.4)),e.vx=e.x-i,e.vy=e.y-r,e.vz=e.z-s,e.p>=1&&(a=!0,Q.duman(e.x,e.y,e.z+.5,e.t==="fz"?8:6,e.t==="fz"?3:2.4,11051670),Re("buyuk"),e.t==="fz"&&M.hal==="vur"&&Q.parcala(e.x,e.y,e.z+.3,1,"#"+("00000"+Q.fkRenk[W.pr.fr][1].toString(16)).slice(-6),10,1),M.T.slice().forEach(function(_){M.hal==="vur"&&Ki(_)&&fa(_,e.x,e.y,e.z)<(e.yr||4.6)&&ua(_,e.h,!1,!1)}))}a?(e.g&&(e.g.visible=!1),Ni.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):Q.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+W.gv*.14:1)}}function Qg(){Ni.forEach(function(n){n.g&&(n.g.visible=!1)}),Ni=[]}function n2(n,t){var e=ne.rng(n*577+29),i=[],r=[],s=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){r.push(a?r[a-1]+hb:30);var c=r[a]+6,u=a?r[a-1]+26:7;for(l=c;l-u>6;)o=Math.min(l-u,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*s*(.62+e()*.38)}),l-=o+e()*1.5}return{X:r,T:i}}function Ep(n){Wh(n)?x2(n):Dh(n)}function Dh(n,t){M&&qh(),M=t?{gr:t}:null,Bs(),M=null;var e=t?t.D:mb(n),i=n2(n,e.length);Xe=0,vi=0,zl=0,Fl=0,vn=as=oo=0,Ch="";var r=[];t&&t.ar==="dere"&&(e.forEach(function(s,a){var o=a?i.X[a-1]+16:16;i.X[a]-o>9&&r.push({z:-o,w:5.4})}),i.T=i.T.filter(function(s){return!r.some(function(a){return Math.abs(a.z-s.z)<(a.w+s.w)/2+.8})})),Ch="",gp(Yg(n,t),n,i.X[e.length-1],i.T),r.forEach(function(s){Q.dereKoy(s.z,s.w)}),M={gr:t||null,dr:r,b:n,D:e,at:[],rz:0,X:i.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:i.X[0],kal:uo(),tamir:0},Ni=[],Jg(),go=xo=zs=0,os=0,er=.16,Hs(),ir=!1,oi("oyun"),Br(),lb(n),tx(),cn(n===1?fn.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":t?yp()?"Do\u011Fru se\xE7im! Sonunda fazladan alt\u0131n var.":Fs[t.ar].ad+" zorlu! Dikkatli s\xFCr.":ai.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+ne.TEMA[ho(n)].ad,3200)}function qh(){Qg(),Q.temizle(),Q.ruzgarKoy(0),Q.nisanCiz(null),Q.izCiz(null),Q.bariyerSil()}function tx(){(M.gidenler||[]).forEach(Q.hedefSil),M.duvar.forEach(function(l){l.m&&Q.nesneSil(l.m)}),M.donen&&Q.nesneSil(M.donen.g),M.duvar=[],M.donen=null,M.hal="git",M.di++,M.sx=M.X[M.di],M.gidenler=null,M.dev=null,M.gorev=null,M.iz=null,M.gz=Lb(M.b,M.di),M.gzS=0,$l(),M.sn.forEach(function(l){Q.sandikSil(l.m)});var n=ne.rng(M.b*71+M.di*13),t=M.di?M.X[M.di-1]+8:8,e=M.sx-3,i=3+Math.floor(n()*2);M.sn=[];for(var r=0;r<i;r++){var s=1+Math.floor(n()*3)*.16,a=(n()-.5)*(M.b<3?2.2:5.4),o=-(t+(e-t)*((r+.2+n()*.6)/i));M.sn.push({x:a,z:o,s,m:Q.sandikKoy(a,o,s)})}Kb(t,e),M.bar=0,Q.bariyer(-M.sx-Q.tank.olcu.L*.5-1.1,Q.tank.olcu.en+Zl+.3),Q.bariyerAc(0)}function i2(n){ke+=n,Ih*=Math.exp(-n*9),bh=Math.max(0,bh-n),go=Math.max(0,go-n),xo=Math.max(0,xo-n),zs=Math.max(0,zs-n),Ph=Math.max(0,Ph-n),Q.tank.fuzeDolu&&Q.tank.fuzeDolu(Math.max(0,1-zs/1.4));var t=Q.tank,e=t.olcu;M.gidenler&&M.gidenler.forEach(function(C){C.git=Math.max(0,C.git-n*1.3)}),M.tamir>0&&(M.tamir-=n)<=0&&(M.kal=uo(),M.tamir=0,cn("Tank haz\u0131r!",1200));var i=M.tamir>0;i&&tn()<n*2.5&&Q.duman(vn+(tn()-.5)*e.en,e.yuk,-Xe,1,.8,10132118,0,.6,0,.3);var r=M.dr.some(function(C){return Math.abs(-Xe-C.z)<C.w/2+e.L*.4}),s=i||pi()?0:Wg(),a=s*Gg*(fp()?Math.min(1.12,dg()):dg())*(r&&Eh("dere")?.5:r?.85:Eh("kar")?Math.min(1,.85+.05*W.pr.kp):1)*(s<0?.7:1);vi+=Math.max(-26*n,Math.min(26*n,a-vi));var o=Math.max(0,M.di?M.X[M.di-1]-2:0,M.sx-26),l=Xe+vi*n;l>M.sx&&(l=Math.max(Xe>M.sx?Xe:M.sx,Math.min(l,M.sx)),vi>0&&(vi=0),s>.3&&M.hal==="vur"&&!(M.uyT>0)&&(M.uyT!==void 0&&cn("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),M.uyT=5)),l<o&&(l=Math.max(l,Math.min(Xe,o)),vi<0&&(vi=0)),M.uyT&&(M.uyT=Math.max(0,M.uyT-n)),Xe=l,r&&Math.abs(vi)>1.5&&tn()<n*16&&Q.duman(vn+(tn()<.5?-1:1)*e.en*.9,.4,-Xe-e.L*.35+tn()*e.L*.7,1,1,14477548,(tn()-.5)*2,1.6,0,.4);var c=Eh("kar")&&W.pr.kp<2?5+3*W.pr.kp:17;as+=Math.max(-c*n,Math.min(c*n,(i||pi()?0:Xg())*4.6*tb()-as)),vn+=as*n;var u=Dn<kn?2.1:Zl;Math.abs(vn)>u&&(vn=u*Math.sign(vn),as=0),oo+=(-as*.055-oo)*(1-Math.exp(-n*6)),xg+=(Math.abs(vi)>.3?vi:Math.abs(as)*.6)*n;var d=e.L*.42,f=Q.yuk(-Xe-d),h=Q.yuk(-Xe+d);Fl+=(Math.max((f+h)/2,Q.yuk(-Xe)-.06)-Fl)*(1-Math.exp(-n*20)),zl+=(Math.atan2(f-h,2*d)*(1-.07*W.pr.db-(xr(3)?.35:0))-zl)*(1-Math.exp(-n*6)),Math.abs(vi)+Math.abs(as)>2&&tn()<n*7&&Q.duman(vn+(tn()<.5?-1:1)*e.en*.8,Q.yuk(-Xe+e.L*.5)+.25,-Xe+e.L*.5*(vi<0?-1:1),1,.9,0,0,.2,1,.3);var p=pi()?0:(Li.yuk?1:0)-(Li.asa?1:0),y=pi()?0:(Li.sag?1:0)-(Li.sol?1:0);if(p!==M.ny&&(M.ny=p,Dl=0),y!==M.nx&&(M.nx=y,kl=0),p?(Dl=Math.min(1,Dl+n*1.8),er=Math.max(-.2,Math.min(1.46,er+p*n*(.17+Dl*.95)))):Dl=0,y?(kl=Math.min(1,kl+n*1.8),os=Math.max(-1.15,Math.min(1.15,os+y*n*(.17+kl*1.05)))):kl=0,pi()&&(qe.x=qe.y=0),qe.x||qe.y){var x=1-Math.exp(-n*20),m=Math.max(-1.15,Math.min(1.15,os+qe.x*x)),_=Math.max(-.2,Math.min(1.46,er+qe.y*x));qe.x=m===os?0:qe.x*(1-x),qe.y=_===er?0:qe.y*(1-x),os=m,er=_,Math.abs(qe.x)+Math.abs(qe.y)<1e-5&&(qe.x=qe.y=0)}var A=Zb(n);if(M.sn=M.sn.filter(function(C){if(-Xe-C.z<(e.bic||e.L*.52)+A+C.s*.5&&C.z+Xe<e.L*.52+C.s*.5&&Math.abs(C.x-vn)<e.en+C.s*.45){var F=Q.yuk(C.z);Q.sandikSil(C.m),Q.parcala(C.x,F+C.s*.5,C.z,C.s*.8,"#D2A566",14,.9),Q.duman(C.x,F+.5,C.z,3,1.1),Re("kir");var D=[1,2,3,5][W.pr.db];return us(D),Os(C.x,F+2+e.yuk,C.z,"+"+D,"#F7DF93",!0),!1}return!0}),M.hal==="git"){var S=M.sx-Xe;(S<.6||S<9&&Math.abs(vi)<.6)&&Zg()}else if(M.hal==="bitti"&&(M.bek-=n)<=0)if(M.di+1<M.D.length)tx();else{r2();return}if(M.bar+=((M.hal==="bitti"?1:0)-M.bar)*(1-Math.exp(-n*4)),Q.bariyerAc(M.bar),M.dev&&!M.dev.dus){var P=M.dev;P.don?P.aci+=n*.32:P.tip==="gemi"?P.aci=Math.sin(ke*.9)*.045:P.asili&&(P.aci=Math.sin(ke*.8)*.06)}bt.iz>0&&(bt.iz-=n);var w=pi()||bt.iz>0;Sb(w?0:n),kb(n),Cb(n),M.T.slice().forEach(function(C){wb(C,w?n*.5:n)});var g=M.hal==="bitti"?Math.min(1,Math.max(0,M.bek/1.5)):1;M.gd=M.hal==="vur"?Math.min(1,(M.gd||0)+n*1.1):M.hal==="git"?0:g,M.duvar.forEach(function(C){C.yan?(C.x=C.x0+Math.sin(ke*C.hiz+C.faz)*C.g,C.m.position.x=C.x,C.m.position.y=-(1-M.gd)*9):C.plaka&&(C.y=C.by+Math.sin(ke*C.hiz+C.faz)*C.g,C.y0=C.y-C.h/2,C.y1=C.y+C.h/2,C.m.userData.p.position.y=Math.max(C.h/2,C.y),C.m.position.y=-(1-M.gd)*11)}),M.donen&&(M.donen.g.userData.d.rotation.z=ke*M.donen.h,M.donen.g.position.y=-(1-M.gd)*11),t.kule.rotation.y=-os-oo,t.namlu.rotation.z=er,t.kok.position.set(vn,Fl,-Xe),t.kok.rotation.set(zl,oo,0),t.guncelle(xg,Ih,ke),Q.durus(Q.kamera,-Xe,0,vn*(Dn<kn?.45:.75)),Nh()&&(Q.icKam(er),d2()),op=pi()||bt.iz>0?1:0,fo&&bt.or&&(pi()&&rp.lerp(rn.L.bd.p,1-Math.exp(-n*2)),Q.dronTakip(rp,bt.or)),Nh()!==!!Tp&&Br(),pi()&&ir&&(ir=!1,$g());var b=pi();if(!i&&!b&&!(bt.iz>0)&&(Li.ates||ir)&&bh<=0&&(Vb(),ir=!1),W.sl.mk&&Li.ates&&!i&&!b&&(yg-=n)<0){yg=.15;var B=Ql(),L=t.mkUcu(ql);B.x+=(tn()-.5)*.06,B.y+=(tn()-.5)*.06,Ni.push({t:"mk",g:Q.mermiAl("mk"),x:L.x,y:L.y,z:L.z,vx:B.x*Yi,vy:B.y*Yi,vz:B.z*Yi,r:.1,h:nr(W.nm)*(xr(4)?.18:.09),om:3}),Re("mk")}Q.projektor(W.gv>=3?W.pr.pj:0,-os-oo);var V=b?Yh(rn.L.bd.p.x,rn.L.bd.p.z):null;Q.dusecek(b?{x:V?V.x:rn.L.bd.p.x,y:Q.yuk(V?V.z:rn.L.bd.p.z)+.16,z:V?V.z:rn.L.bd.p.z,yer:1,on:V}:W.pr.pj&&W.gv>=3&&M.hal==="vur"&&!i?Yb():null),Ub(n),e2(n),Q.adim(n,M.dev?M.dev.aci:0,M.rz)}function r2(){var n=M.atis?M.isabet/M.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(M.b,40));us(e);var i=yp()?Math.round(M.para*.4):0,r=M.gr&&M.gr.zor?Math.round(M.para*.3):0;us(i+r),W.yl[M.b]=Math.max(W.yl[M.b]||0,t),M.b>=W.bol&&(W.bol=M.b+1),W.gv>=3&&W.pr.n++,W.pr.fn++;var s=co.indexOf(W.pr.fn),a=Us().tp;Ri.g[a]=(Ri.g[a]||0)+1,pp();var o=W.gv>=3&&Ls[W.pr.n];o&&(!ha(o)||kg(o))&&(o=""),Sn=Math.min(W.bol,M.b+1),zi(),Re("bitis"),Pn.ac=!1,mt("sBas").textContent=M.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+M.b+" tamam!",mt("sYil").innerHTML="";for(var l=0;l<3;l++){var c=ne.tuval(128,128),u=c.getContext("2d");u.translate(64,66),s2(u,54,l<t),mt("sYil").appendChild(c)}mt("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+M.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+M.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(i?"<tr><td>Do\u011Fru donan\u0131m \xF6d\xFCl\xFC</td><td>+"+i+"</td></tr>":"")+(r?"<tr><td>Zorlu yol \xF6d\xFCl\xFC</td><td>+"+r+"</td></tr>":"")+(M.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(M.ilk?" ve kupa":"")+"</td><td>+"+M.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+M.para+"</td></tr>";var d=ex();mt("sNot").textContent=o?(o[0]==="t"?"Yeni tank hediye: ":"Yeni par\xE7a a\xE7\u0131ld\u0131: ")+up(o)+(o[0]==="t"?"! Garajdan al.":"!"):d?"Garajda alabilece\u011Fin yeni par\xE7a var: "+d+"!":"R\xFCtben: "+zg().ad;var f=W.gv>=6?Ls.filter(function(h){return h[0]==="t"&&!ha(h)})[0]:"";s>=0?mt("sNot").textContent=s?"F\xFCze kamyonun geli\u015Fti! "+Lg[s]:"Hediye: F\xDCZE KAMYONU! Oyunda KAMYON d\xFC\u011Fmesine bas.":f&&(mt("sNot").textContent+=" Gizli tanka "+(Ls.indexOf(f)-W.pr.n)+" b\xF6l\xFCm kald\u0131."),mt("sGaraj").className=d||o&&o[0]==="t"?"al":"",mt("sDevam").textContent=ai.bossMu(M.b+1)?"Boss b\xF6l\xFCm\xFC!":Wh(M.b+1)?"G\xF6zc\xFC g\xF6revi!":"B\xF6l\xFCm "+(M.b+1),oi("sonuc"),Lh()}function ex(){var n=Ns();if(W.gv<6&&n>=ne.GOVDE[W.gv+1].p)return ne.GOVDE[W.gv+1].ad+" g\xF6vde";var t=wh.filter(function(i){return!W.sl[i.id]&&W.gv>=i.gv&&n>=i.p})[0];if(t)return t.ad;if(W.nm<Gl&&n>=Ng(W.nm))return"g\xFC\xE7l\xFC namlu";if(W.hz<Vl&&n>=Ug(W.hz))return"h\u0131zl\u0131 doldurma";var e=Ls.filter(function(i){return ha(i)&&!kg(i)&&QS(i)&&n>=Dg(i)})[0];return e?up(e):""}function s2(n,t,e){n.beginPath();for(var i=0;i<10;i++){var r=-Math.PI/2+i*Math.PI/5,s=i%2?t*.45:t;i?n.lineTo(Math.cos(r)*s,Math.sin(r)*s):n.moveTo(Math.cos(r)*s,Math.sin(r)*s)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function a2(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,Bn),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,Bn),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var r=0;r<10;r++){var s=-Math.PI/2+r*Math.PI/5,a=r%2?i*.25:i*.56;r?n.lineTo(Math.cos(s)*a,Math.sin(s)*a):n.moveTo(Math.cos(s)*a,Math.sin(s)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var jd="";function Lh(){if(M&&(jd=""),ln==="menu"||!M){var n=Bs();!M&&jd!==ho(Sn)+"|"+Sn&&(jd=ho(Sn)+"|"+Sn,gp(ho(Sn),Sn,60)),Xe=0,vn=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(ke*.4)*.12,n.namlu.rotation.z=.12+Math.sin(ke*.5)*.04,n.guncelle(0,0,ke),rn.evde(n,ke),Q.menuKam(0,ke),window.__CIZME||Q.ciz(0);return}M.T.concat(M.gidenler||[]).forEach(function(t){Q.hedefCiz(t,ke)}),Q.nisanCiz(M.hal==="vur"&&!fo?Xb():null),Q.izCiz(M.hal==="vur"?M.iz:null),window.__CIZME||Q.ciz(-Xe),M.dg&&(window.__CIZME||bg(),jb()),fo!==op&&(window.__CIZME||bg(),fo=op,Nh()!==!!Tp&&Br())}var fo=0,op=0,Ul=0;function bg(){var n=mt("gecis"),t=mt("sahne");n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),Ul=.7,n.style.opacity=1}function o2(n){if(Ul>0){Ul=Math.max(0,Ul-n);var t=Ul/.7;mt("gecis").style.opacity=t*t*(3-2*t)}}function lp(){var n=M.b!==1||M.di?"":M.hal==="git"?"bIleri":M.hal==="vur"&&!M.atis?"bAtes":"";n!==lp.h&&(lp.h=n,["bIleri","bAtes"].forEach(function(t){mt(t).classList.toggle("goster",t===n)}))}var Th=1;function Jl(n){var t=mt("gtank"),e=t.clientWidth,i=t.clientHeight,r=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*r)||n)&&(t.width=Math.round(e*r),t.height=Math.round(i*r));var s=Bs();s.fuzeDolu&&s.fuzeDolu(1),Th+=(1-Th)*.07,s.kule.rotation.y=Math.sin(ke*.35)*.2,s.namlu.rotation.z=.1,s.guncelle(0,0,ke),rn.evde(s,ke),window.__CIZME||Q.garajCiz(t,s,.85+ke*.22,2.4+s.olcu.yuk*.7,0,Th)}}function Wi(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=ne.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var r=document.createElement("b");if(r.textContent=n.ad,t.appendChild(r),n.kd){var s=document.createElement("div");s.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),s.appendChild(o)}t.appendChild(s)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):Ns()<n.p?(c.textContent=n.p-Ns()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p?n.p+" alt\u0131na al":"Hediye! Takal\u0131m",c.onclick=function(){Ns()<n.p||(W.hc+=n.p,n.al(),zi(),On(),Re("al"),po(),n.dene&&c2(n.dene,n.ad,n.y))}),t.appendChild(c),t}var ks=[];function Jh(n,t){Q.resimVar(t)?Q.resim(n,t):ks.push([n,t])}function Qd(n,t){return function(e){Jh(e,Object.assign({gv:t,nm:W.nm,boya:W.sb},n))}}var Ci={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=ne.celik(n,-18,18),ne.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=ne.dik(n,-40,40,ne.BOYA.orman.r.slice(0,3)),ne.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",ne.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",ne.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=ne.celik(n,-110,0),ne.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,Bn),n.fill()},dr:function(n){ne.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),ne.tankDron(n,-44,-8,2.2)},bd:function(n){ne.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,Bn),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=ne.celik(n,-17,17),ne.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)ne.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",ne.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=ne.celik(n,-17,17),ne.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=ne.BOYA[W.sb].r[1],ne.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",ne.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",ne.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function Eg(n){var t=Ls.indexOf(n)-W.pr.n;return Wi({id:"kp_"+n,ad:n[0]==="t"?"Gizli tank":"Gizli par\xE7a",y:t+" b\xF6l\xFCm daha bitir, a\xE7\u0131ls\u0131n.",ciz:function(e){e.fillStyle="#39424A",ne.yuv(e,-52,-30,104,84,12),e.fill(),e.strokeStyle="#39424A",e.lineWidth=12,e.beginPath(),e.arc(0,-32,28,Math.PI,0),e.stroke(),e.fillStyle="#E2B23C",e.font="900 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("?",0,15)},kilit:t+" b\xF6l\xFCm sonra"})}function Tg(n){var t=n?Fr[n]:{ad:"Titan",y:"\u0130lk b\xFCy\xFCk tank\u0131n."},e=!n||W.pr.ac[n],i=W.pr.tp===n;return Wi({id:"t"+n,ad:t.ad,y:t.y,ciz:function(r){Jh(r,{gv:6,nm:W.nm,boya:W.sb,tp:n,sl:{}})},p:0,var:i,bitti:e?i?"Se\xE7ili":"Se\xE7":"",tikla:e&&!i?function(){W.pr.tp=n,zi(),On(),Re("al"),po()}:null,dene:"t"+n,al:function(){W.pr.ac[n]=1,W.pr.tp=n}})}var l2={db:"K\xFCt\xFCkleri \xF6n\xFCne katt\u0131!",kp:"Karl\u0131 tepeye t\u0131rman\u0131yor!",zh:"Toplar z\u0131rhtan sekiyor!",pj:"Hedefleri tek tek buluyor!",mt:"H\u0131zlan\u0131yor!",rd:"Saklanan robotlar\u0131 buldu!"},nx=0;function c2(n,t){var e=n[0]==="t";nx=mt("garaj").scrollTop,Bs(),mt("dnA").textContent=t,mt("dnY").textContent=e?Fr[+n[1]].y:l2[n.slice(0,2)],oi("deneme"),Q.deneme.basla(e?n:n.slice(0,2),+n[e?1:2],Re)}function ix(){ln==="deneme"&&(Q.deneme.bitir(),Kl="",oi("garaj"),mt("garaj").scrollTop=nx)}mt("dnG").onclick=ix;function po(){mt("gPara").textContent=Ns();var n=mt("gliste");n.innerHTML="",ks=[];function t(u){var d=document.createElement("h3");d.textContent=u,n.appendChild(d);var f=document.createElement("div");return f.className="gr",n.appendChild(f),f}var e=t("F\xFCze kamyonu");if(!Oh())e.appendChild(Wi({id:"fk",ad:"Gizli kamyon",y:co[0]-W.pr.fn+" b\xF6l\xFCm daha bitir, hediye a\xE7\u0131ls\u0131n.",ciz:Ci.nm,kilit:co[0]-W.pr.fn+" b\xF6l\xFCm sonra"}));else{var i=Xl(),r=co[i+1];e.appendChild(Wi({id:"fk",ad:"F\xFCze kamyonu",kd:[i+1,4],y:Lg[i]+(r?" "+(r-W.pr.fn)+" b\xF6l\xFCm sonra geli\u015Fir.":""),ciz:Qd({fk:1,fr:W.pr.fr,fs:i,aci:.95},W.gv),p:0,var:Ui(),bitti:Ui()?"Se\xE7ili, tanka d\xF6n":"Se\xE7",tikla:function(){W.pr.fa=Ui()?0:1,zi(),On(),Re("al"),po(),Jl(1)}}));var s=document.createElement("div");s.className="kr fkr",s.innerHTML="<b>Kamyonun rengi</b><span>Hepsi bedava, istedi\u011Fin zaman de\u011Fi\u015Ftir.</span><div></div>",Q.fkRenk.forEach(function(u,d){var f=document.createElement("button");f.style.background="#"+("00000"+u[1].toString(16)).slice(-6),f.setAttribute("aria-label",u[0]),f.dataset.id="fr"+d,W.pr.fr===d&&(f.className="sc"),f.onclick=function(){var h=mt("garaj").scrollTop;W.pr.fr=d,W.pr.fa=1,zi(),On(),Re("al"),po(),Jl(1),mt("garaj").scrollTop=h},s.lastChild.appendChild(f)}),e.appendChild(s)}e=t("Tank\u0131n\u0131 b\xFCy\xFCt");var a=W.gv<6?W.gv+1:6,o=wh.filter(function(u){return u.gv===a})[0];if(e.appendChild(Wi({id:"gv",ad:W.gv<6?ne.GOVDE[a].ad+" g\xF6vde":"Titan g\xF6vde",kd:[W.gv,6],y:W.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(o?o.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:Qd({},a),p:ne.GOVDE[a].p,bitti:W.gv>=6?"En b\xFCy\xFCk!":"",al:function(){Th=ne.GOVDE[W.gv].s/ne.GOVDE[W.gv+1].s,W.gv++}})),e.appendChild(Wi({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[W.nm,Gl],y:W.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:Ci.nm,p:Ng(W.nm),bitti:W.nm>=Gl?"En g\xFC\xE7l\xFC!":"",al:function(){W.nm++}})),e.appendChild(Wi({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[W.hz,Vl],y:"Tank daha s\u0131k ate\u015F eder.",ciz:Ci.hz,p:Ug(W.hz),bitti:W.hz>=Vl?"En h\u0131zl\u0131!":"",al:function(){W.hz++}})),W.gv>=3){e=t("Usta par\xE7alar\u0131");var l=Ls.filter(function(u){return!ha(u)&&(u[0]!=="t"||W.gv>=6)})[0];if(["db","kp","zh","pj","mt","rd"].forEach(function(u){var d=Wl[u],f=W.pr[u],h=u+Math.min(3,f+1),p={};if(!f&&!ha(h)){h===l&&e.appendChild(Eg(h));return}Object.keys(Wl).forEach(function(y){p[y]=y===u?Math.min(3,f+1):0}),e.appendChild(Wi({id:u,ad:f>=3?"Efsane "+d.ad.toLocaleLowerCase("tr"):up(h),kd:[f,3],y:f>=3?d.y[2]:d.y[f],ciz:function(y){Jh(y,{gv:Math.max(3,W.gv),nm:W.nm,boya:W.sb,tp:Us().tp,pr:p,aci:u==="mt"?3.75:u==="rd"||u==="pj"?.5:.85,yakin:u})},p:Dg(h),var:f,bitti:f>=3?"Son a\u015Fama!":"",kilit:ha(h)?"":Ls.indexOf(h)-W.pr.n+" b\xF6l\xFCm sonra",dene:u+Math.min(3,f+1),al:function(){W.pr[u]++}}))}),W.gv>=6){e=t("Tanklar"),e.appendChild(Tg(0));for(var c=1;c<Fr.length;c++)if(W.pr.ac[c]||ha("t"+c))e.appendChild(Tg(c));else{e.appendChild(Eg("t"+c));break}}}e=t("Yeni silahlar"),wh.forEach(function(u){e.appendChild(Wi({id:u.id,ad:u.ad,y:u.y,ciz:Ci[u.id],p:u.p,var:W.sl[u.id],bitti:W.sl[u.id]?"Tak\u0131l\u0131":"",kilit:W.gv<u.gv?"\xD6nce "+ne.GOVDE[u.gv].ad+" g\xF6vde":"",al:function(){W.sl[u.id]=1}}))}),e.appendChild(Wi({id:"lz",ad:"Dron lazeri",kd:[W.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][W.dn.lz],ciz:Ci.lz,p:ib[W.dn.lz],var:W.dn.lz,bitti:W.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:W.sl.dr?"":"\xD6nce dron",al:function(){W.dn.lz++}})),e.appendChild(Wi({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas, dronu kendin u\xE7ur, bombay\u0131 sen b\u0131rak.",ciz:Ci.bd,p:1500,var:W.dn.bd,bitti:W.dn.bd?"Tak\u0131l\u0131":"",kilit:W.sl.dr?"":"\xD6nce dron",al:function(){W.dn.bd=1}})),e=t("Boss kupalar\u0131"),ai.SIRA.forEach(function(u,d){var f=W.bs[u]||0;e.appendChild(Wi({id:"k_"+u,ad:ai.B[u].ad,y:f?f+" kez y\u0131kt\u0131n.":d*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(h){h.scale(.36,.36),h.translate(-190,-200),f||(h.globalAlpha=.28),ai.ciz(h,u)},var:f,bitti:f?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(ne.BOYA).forEach(function(u){var d=ne.BOYA[u];e.appendChild(Wi({id:"b_"+u,ad:u==="orman"&&Us().tp?"Kendi boyas\u0131":d.ad,ciz:Qd({boya:u,tp:Us().tp},W.gv),p:d.p,var:W.sb===u,bitti:W.by[u]?W.sb===u?"Se\xE7ili":"Se\xE7":"",tikla:W.by[u]&&W.sb!==u?function(){W.sb=u,zi(),po()}:null,al:function(){W.by[u]=1,W.sb=u}}))})}var yo=null,u2=0,cp=null,Tp=0;function Nh(){return fn.goz&&!fo}function Br(){var n=Tp=Nh()&&ln==="oyun";mt("gozB").style.display=ln==="oyun"?"flex":"none",mt("gozB").lastChild.textContent=fn.goz?"D\u0131\u015Far\u0131":"\u0130\xE7eri",mt("kokC").style.display=mt("gosC").style.display=n?"block":"none",mt("mesaj").classList.toggle("ic",!!n),n&&(h2(),cp=null),Q.icAc(n?1:0,n&&yo.s,fp())}function h2(){var n=Dn<kn,t,e,i,r,s=mt("tus").querySelectorAll(".el"),a=s[0].getBoundingClientRect(),o=s[1].getBoundingClientRect();if(n)t=98,e=Dn-10,i=Math.max(148,mt("molaB").offsetTop+62),r=108;else if(t=a.right+14,e=o.left-14,r=Math.max(96,Math.min(180,kn*.25)),i=kn-r-8,e-t>r*4.1){var l=(t+e)/2,c=r*2.05;l=Math.max(t+c,Math.min(e-c,Dn/2)),t=l-c,e=l+c}var u=e-t,d=Math.min(r*.4,u*.13),f=Math.min((r-20)*1.6,u-d*4-44),h=f/1.6;yo={x:t,y:i,w:u,h:r,r:d,s:{x:t+u/2-f/2,y:i+r/2-h/2,w:f,h}},f2(n)}function f2(n){var t=mt("kokC"),e=Math.min(2,devicePixelRatio||1),i=t.getContext("2d"),r=yo,s;t.width=Dn*e,t.height=kn*e,i.scale(e,e);var a=Math.max(12,Math.min(Dn,kn)*.035),o=i.createLinearGradient(0,0,0,kn);for(o.addColorStop(0,"#2C3338"),o.addColorStop(1,"#1F2529"),i.fillStyle=o,i.beginPath(),i.rect(0,0,Dn,kn),i.roundRect?i.roundRect(a,a,Dn-2*a,kn-2*a-(n?0:r.h*.5),34):i.rect(a,a,Dn-2*a,kn-2*a-(n?0:r.h*.5)),i.fill("evenodd"),i.strokeStyle="#4A545B",i.lineWidth=3,ne.yuv(i,a,a,Dn-2*a,kn-2*a-(n?0:r.h*.5),34),i.stroke(),i.fillStyle="#59636A",s=0;s<9;s++){var l=Dn*(s+.5)/9;[a*.5,kn-a*.5].forEach(function(d){i.beginPath(),i.arc(l,d,3.4,0,Bn),i.fill()})}i.fillStyle="#2A3136",ne.yuv(i,r.x,r.y,r.w,r.h,18),i.fill(),i.strokeStyle="#56616A",i.lineWidth=3,i.stroke(),[[r.x+10,r.y+10],[r.x+r.w-10,r.y+10],[r.x+10,r.y+r.h-10],[r.x+r.w-10,r.y+r.h-10]].forEach(function(d){i.fillStyle="#6A757D",i.beginPath(),i.arc(d[0],d[1],3,0,Bn),i.fill()});var c=r.s;i.clearRect(c.x,c.y,c.w,c.h),i.strokeStyle="#12161A",i.lineWidth=6,i.strokeRect(c.x-2,c.y-2,c.w+4,c.h+4),i.fillStyle="rgba(18,22,26,.75)",i.fillRect(c.x+1,c.y+1,62,19),i.fillStyle="#E4F4F5",i.font="800 12px Arial",i.textBaseline="middle",i.textAlign="center",i.fillText(rn.L.sl?"DRON":"\xDCSTTEN",c.x+32,c.y+11),[[0,"HIZ"],[1,"NAMLU"]].forEach(function(d){var f=rx(d[0]),h=r.r;for(i.fillStyle="#12161A",i.beginPath(),i.arc(f[0],f[1],h,0,Bn),i.fill(),i.strokeStyle="#7A858D",i.lineWidth=3,i.stroke(),s=0;s<=8;s++){var p=Math.PI*(.8+1.4*s/8);i.strokeStyle=s>6&&!d[0]?"#C7622B":"#D5DADE",i.lineWidth=s%2?1.5:3,i.beginPath(),i.moveTo(f[0]+Math.cos(p)*h*.72,f[1]+Math.sin(p)*h*.72),i.lineTo(f[0]+Math.cos(p)*h*.88,f[1]+Math.sin(p)*h*.88),i.stroke()}i.fillStyle="#D5DADE",i.font="800 "+Math.max(10,h*.25)+"px Arial",i.fillText(d[1],f[0],f[1]+h*.66)});var u=mt("gosC");u.width=r.w*e,u.height=r.h*e,u.style.left=r.x+"px",u.style.top=r.y+"px",u.style.width=r.w+"px",u.style.height=r.h+"px"}function rx(n){var t=yo,e=(t.s.x-t.x)/2;return n?[t.x+t.w-e,t.y+t.h*.5]:[t.x+e,t.y+t.h*.5]}function d2(){if(yo){var n=rn.L.sl,t=!cp;if(n){var e=bt.he&&M.hal==="vur"?bt.he:null;Kn.set(e?e.x:vn*.5,e?e.y:1,e?e.z:-M.sx-Gh*.6),Q.dronKam(n.p,Kn,t)}else ql.set(vn,17,-Xe+7),Kn.set(vn,0,-Xe-6),Q.dronKam(ql,Kn,t);if(cp=1,!(u2++%3)){var i=mt("gosC"),r=Math.min(2,devicePixelRatio||1),s=i.getContext("2d"),a=yo;s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,a.w,a.h),[Math.abs(vi)/(Gg*1.5),(er+.2)/1.66].forEach(function(o,l){var c=rx(l),u=Math.PI*(.8+1.4*Math.max(0,Math.min(1,o))),d=c[0]-a.x,f=c[1]-a.y;s.strokeStyle="#E2B23C",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(d-Math.cos(u)*a.r*.14,f-Math.sin(u)*a.r*.14),s.lineTo(d+Math.cos(u)*a.r*.66,f+Math.sin(u)*a.r*.66),s.stroke(),s.fillStyle="#7A858D",s.beginPath(),s.arc(d,f,a.r*.12,0,Bn),s.fill()})}}}mt("gozB").onclick=function(){On(),fn.goz=fn.goz?0:1,jl(),Re("tik"),fn.goz||Q.durus(Q.kamera,-Xe,0,vn*(Dn<kn?.45:.75)),Br()};var Ag="ABCDEFGHJKLMNPRSTUVYZ";function p2(){for(var n=function(){return Ag[Math.floor(tn()*Ag.length)]},t=n()+n();/AM|SK|SG|GT|PK|OC|MK|PC|AG/.test(t);)t=n()+n();return("0"+(1+Math.floor(tn()*81))).slice(-2)+" "+t+" "+(100+Math.floor(tn()*900))}function Bl(){var n=mt("alL");n.innerHTML="",ks=[];var t=[0].concat(W.gv>=6?Object.keys(W.pr.ac).map(Number):[]),e=W.pr;t.forEach(function(r){var s=document.createElement("div");s.className="alk"+(Us().tp===r?" sc":""),s.dataset.t=r;var a=ne.tuval(300,156),o=a.getContext("2d");o.translate(150,78),Jh(o,{gv:W.gv,nm:W.nm,boya:W.sb,tp:r,sl:W.sl,pr:Us().pr}),s.appendChild(a);var l=document.createElement("b");l.textContent=sb(r),s.appendChild(l);var c=document.createElement("small");c.textContent=(Ri.ad[r]?(r?Fr[r].ad:ne.GOVDE[W.gv].ad+" g\xF6vde")+" \xB7 ":"")+(Ri.g[r]||0)+" b\xF6l\xFCm kazand\u0131",s.appendChild(c);var u=document.createElement("i");u.textContent=Ri.pl[r]||"Plakas\u0131z",Ri.pl[r]||(u.className="yok");var d=document.createElement("div");if(d.appendChild(u),s.appendChild(d),[["Ad ver",function(){lo=-1,ca=ca===r?-1:r,Bl(),ca===r&&mt("alG").focus()}],[Ri.pl[r]?"Plaka de\u011Fi\u015Ftir":"Plaka tak",function(){ca=-1,lo=lo===r?-1:r,Bl()}]].forEach(function(y,x){var m=document.createElement("button");m.textContent=y[0],m.dataset.is=x,m.onclick=function(){On(),y[1]()},s.appendChild(m)}),ca===r){var f=document.createElement("input");f.id="alG",f.maxLength=14,f.value=Ri.ad[r]||"",f.placeholder="Tank\u0131n ad\u0131",f.autocomplete="off";var h=document.createElement("button");h.className="al",h.textContent="Kaydet",h.id="alT";var p=function(){var y=f.value.replace(/\s+/g," ").trim().slice(0,14);y?Ri.ad[r]=y:delete Ri.ad[r],ca=-1,pp(),Re("al"),Bl()};h.onclick=p,f.onkeydown=function(y){y.key==="Enter"&&p()},s.appendChild(f),s.appendChild(h)}lo===r&&g2(s,r,u),n.appendChild(s)});var i=Fr.length-t.length;mt("alN").textContent=(i>0?"Alb\xFCmde "+i+" bo\u015F yer daha var. ":"Alb\xFCm tamam! ")+"Ad ve plaka yaln\u0131z bu cihazda durur."}var lo=-1;function m2(n){return n.toLocaleUpperCase("tr").replace(/[ÇĞİÖŞÜ]/g,function(t){return{\u00C7:"C",\u011E:"G",\u0130:"I",\u00D6:"O",\u015E:"S",\u00DC:"U"}[t]}).replace(/[^A-Z]|[QWX]/g,"").slice(0,3)}function g2(n,t,e){var i=(Ri.pl[t]||"").split(" "),r=document.createElement("div"),s=[];r.className="plk",[["\u015Eehir",i[0]||"",2,"34"],["Harf",i[1]||"",3,"TNK"],["Say\u0131",i[2]||"",4,"123"]].forEach(function(d,f){var h=document.createElement("label");h.textContent=d[0];var p=document.createElement("input");p.value=d[1],p.maxLength=d[2],p.placeholder=d[3],p.autocomplete="off",p.dataset.p=f,f!==1?p.inputMode="numeric":p.setAttribute("autocapitalize","characters"),p.oninput=function(){var y=f===1?m2(p.value):p.value.replace(/\D/g,"").slice(0,d[2]);y!==p.value&&(p.value=y),u(),y.length===d[2]&&s[f+1]&&s[f+1].focus()},p.onkeydown=function(y){y.key==="Enter"&&!l.disabled&&l.onclick()},h.appendChild(p),r.appendChild(h),s.push(p)});var a=document.createElement("p"),o=document.createElement("button"),l=document.createElement("button");o.textContent="\u015Eans\u0131ma",o.id="plS",l.textContent="Tak",l.id="plT",l.className="al";function c(){var d=+s[0].value;return{s:d,ok:d>=1&&d<=81&&s[1].value.length>0&&s[2].value.length>1,m:("0"+d).slice(-2)+" "+s[1].value+" "+s[2].value}}function u(){var d=c();l.disabled=!d.ok,e.className=d.ok?"":"yok",e.textContent=d.ok?d.m:(s[0].value||"__")+" "+(s[1].value||"__")+" "+(s[2].value||"___"),a.textContent=s[0].value&&(d.s<1||d.s>81)?"\u015Eehir numaras\u0131 01 ile 81 aras\u0131nda olur.":"\u015Eehir numaras\u0131, 1-3 harf, 2-4 rakam yaz."}o.onclick=function(){p2().split(" ").forEach(function(d,f){s[f].value=d}),Re("tik"),u()},l.onclick=function(){var d=c();d.ok&&(Ri.pl[t]=d.m,lo=-1,pp(),On(),Re("al"),Bl())},r.appendChild(a),r.appendChild(o),r.appendChild(l),n.appendChild(r),u()}var ca=-1;mt("albume").onclick=function(){On(),ca=lo=-1,oi("album"),Bl()};mt("alB").onclick=function(){oi("menu")};var on=null,Mh=1e3,Sh=500;function Ds(n,t){var e=n?1:-1,i=90+t*820,r=250+e*Math.sin(t*Math.PI)*150+Math.sin(t*9+n*2)*18*Math.sin(t*Math.PI);return[i,r]}function x2(n){M&&(qh(),M=null);var t=ip(n);on={b:n,Y:t,t:0,sec:-1,kit:"",g:y2(n,t),ses:{}},mt("hrA").textContent="G\xF6zc\xFC g\xF6revi \xB7 B\xF6l\xFCm "+n,oi("harita"),Ol()}function y2(n,t){var e=ne.tuval(Mh,Sh),i=e.getContext("2d"),r=ne.rng(n*97+3),s,a;for(i.fillStyle="#7C8A58",i.fillRect(0,0,Mh,Sh),s=0;s<90;s++)i.fillStyle=s%2?"rgba(92,107,64,.35)":"rgba(150,160,110,.28)",i.beginPath(),i.ellipse(r()*Mh,r()*Sh,30+r()*70,14+r()*30,r()*3,0,Bn),i.fill();for(t.forEach(function(o,l){for(i.save(),i.fillStyle=o.ar==="dere"?"#8B9A62":Fs[o.ar].renk,i.beginPath(),s=0;s<=40;s++){var c=.1+.8*s/40,u=Ds(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.sin(s*1.7)*5;s?i.lineTo(u[0],u[1]-d):i.moveTo(u[0],u[1]-d)}for(s=40;s>=0;s--)c=.1+.8*s/40,u=Ds(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.cos(s*1.3)*5,i.lineTo(u[0],u[1]+d);for(i.closePath(),i.fill(),i.clip(),s=0;s<26;s++){c=.14+.72*r(),u=Ds(l,c);var f=u[0]+(r()-.5)*30,h=u[1]+(r()<.5?-1:1)*(30+r()*32);o.ar==="kar"?(i.fillStyle="#9FB3BE",ne.cok(i,[f-17,h+13,f,h-17,f+17,h+13]),i.fill(),i.fillStyle="#fff",ne.cok(i,[f-7,h-5,f,h-17,f+7,h-5]),i.fill()):o.ar==="col"?(i.strokeStyle="#B27F47",i.lineWidth=4,i.beginPath(),i.arc(f,h+10,17,Math.PI*1.15,Math.PI*1.85),i.stroke()):(i.fillStyle="#4F6B43",i.beginPath(),i.arc(f,h,9,0,Bn),i.fill(),i.fillStyle="#5F7F50",i.beginPath(),i.arc(f-2,h-3,6,0,Bn),i.fill())}o.ar==="dere"&&o.D.forEach(function(p,y){var x=Ds(l,(y+.55)/(o.D.length+.4));i.strokeStyle="#5B8797",i.lineWidth=17,i.beginPath(),i.moveTo(x[0]-14,x[1]-90),i.quadraticCurveTo(x[0]+16,x[1],x[0]-8,x[1]+90),i.stroke(),i.strokeStyle="#8FB4C0",i.lineWidth=3,i.stroke()}),i.restore()}),t.forEach(function(o,l){i.lineCap="round",[["#5d4f36",17],["#CDBB8C",11]].forEach(function(c){for(i.strokeStyle=c[0],i.lineWidth=c[1],i.beginPath(),s=0;s<=50;s++){var u=Ds(l,s/50);s?i.lineTo(u[0],u[1]):i.moveTo(u[0],u[1])}i.stroke()})}),i.strokeStyle="rgba(30,40,30,.13)",i.lineWidth=2,s=1;s<10;s++)i.beginPath(),i.moveTo(s*100,0),i.lineTo(s*100,Sh),i.stroke();for(s=1;s<5;s++)i.beginPath(),i.moveTo(0,s*100),i.lineTo(Mh,s*100),i.stroke();return e}function v2(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#B23A30",n.beginPath(),n.arc(0,0,27,0,Bn),n.fill(),n.strokeStyle="#fff",n.lineWidth=4,n.stroke(),n.fillStyle="#E9EEF0",ne.yuv(n,-14,-12,28,22,5),n.fill(),n.fillStyle="#22282C",n.fillRect(-10,-6,20,8),n.fillStyle="#E2B23C",n.beginPath(),n.arc(-5,-2,3,0,Bn),n.arc(5,-2,3,0,Bn),n.fill(),n.strokeStyle="#E9EEF0",n.lineWidth=3,n.beginPath(),n.moveTo(0,-12),n.lineTo(0,-20),n.stroke(),n.restore()}function _2(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),[["#fff",17],["#2F6A9E",13],["#fff",8],["#2F6A9E",4]].forEach(function(r){n.fillStyle=r[0],n.beginPath(),n.arc(0,0,r[1],0,Bn),n.fill()}),n.restore()}var wg=2.7;function M2(n){if(on){on.t+=n;var t=mt("hrC"),e=t.getContext("2d");e.setTransform(1,0,0,1,0,0),e.drawImage(on.g,0,0),on.Y.forEach(function(i,r){var s=(on.t-.4-r*(wg+.4))/wg;if(on.sec===r){e.strokeStyle="#E2B23C",e.lineWidth=7,e.setLineDash([22,16]),e.lineDashOffset=-on.t*26,e.beginPath();for(var a=0;a<=50;a++){var o=Ds(r,a/50);a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])}e.stroke(),e.setLineDash([])}if(i.D.forEach(function(c,u){var d=(u+1)/(i.D.length+.4),f=Math.max(0,Math.min(1,(s-d)*7));if(on.gec&&(f=1),!!f){var h=Ds(r,d);c==="robot"?(v2(e,h[0],h[1],f),on.ses[r+"_"+u]||(on.ses[r+"_"+u]=1,on.gec||Re("tik"))):_2(e,h[0],h[1],f)}}),s>-.1&&s<1.1&&!on.gec){var l=Ds(r,Math.max(0,Math.min(1,s)));e.fillStyle="rgba(255,255,255,.2)",e.beginPath(),e.arc(l[0],l[1],66,0,Bn),e.fill(),ne.tankDron(e,l[0],l[1]-46+Math.sin(ke*3)*3,1.15)}}),e.fillStyle="#37442A",ne.yuv(e,52,226,62,48,10),e.fill(),e.fillStyle="#8FA06A",ne.yuv(e,60,233,46,34,8),e.fill(),e.fillStyle="#2b2f33",e.fillRect(84,246,52,8),e.fillStyle="#5F7142",e.beginPath(),e.arc(83,250,12,0,Bn),e.fill(),e.fillStyle="#3b3124",e.fillRect(912,200,6,66),e.fillStyle="#C7622B",ne.cok(e,[918,200,966,216,918,232]),e.fill()}}function Ol(){var n=mt("hrL");n.innerHTML="";var t=on.sec>=0?on.Y[on.sec]:null;mt("hrS").textContent=t?Fs[t.ar].ipucu:"Dron \xF6nden u\xE7tu. Hangi yoldan gidelim?";function e(s,a,o,l,c){var u=document.createElement("button");if(u.className="hk"+(l?" sc":""),o){var d=ne.tuval(300,156),f=d.getContext("2d");f.translate(150,78),o(f),u.appendChild(d)}var h=document.createElement("b");return h.textContent=s,u.appendChild(h),a&&(h=document.createElement("small"),h.textContent=a,u.appendChild(h)),u.onclick=function(){On(),c()},n.appendChild(u),u}t?Object.keys(_g).forEach(function(s){e(_g[s],"",Ci["k_"+s],on.kit===s,function(){on.kit=s,Re("tik"),Ol()}).dataset.kit=s}):on.Y.forEach(function(s,a){var o=db(s.D);e(Fs[s.ar].ad,(a?"Alttaki yol":"\xDCstteki yol")+" \xB7 "+o+" robot dura\u011F\u0131"+(s.zor?" \xB7 daha \xE7ok alt\u0131n":""),null,0,function(){on.sec=a,on.gec=1,on.kit="",Re("tam"),Ol()}).dataset.yol=a}),mt("hrB").style.display=t?"":"none",mt("hrB").disabled=!on.kit,mt("hrG").textContent=t?"Yolu de\u011Fi\u015Ftir":"Geri";var i=mt("hrT");i.innerHTML="";var r=W.gv>=6?Object.keys(W.pr.ac):[];i.style.display=t&&r.length?"":"none",t&&r.length&&[0].concat(r.map(Number)).forEach(function(s){var a=document.createElement("button");a.textContent=s?Fr[s].ad:"Titan",a.className=W.pr.tp===s?"sc":"",a.onclick=function(){W.pr.tp=s,zi(),Re("tik"),Ol()},i.appendChild(a)})}mt("hrG").onclick=function(){on.sec>=0?(on.sec=-1,Ol()):(on=null,oi("menu"))};mt("hrB").onclick=function(){if(!(!on||!on.kit)){On();var n=on.Y[on.sec],t={ar:n.ar,zor:n.zor,D:n.D.slice(),kit:on.kit},e=on.b;on=null,Dh(e,t)}};Ci.k_zincir=function(n){for(var t=0;t<6;t++)n.strokeStyle=t%2?"#C7622B":"#7d868d",n.lineWidth=9,n.beginPath(),n.ellipse(-88+t*35,Math.sin(t*1.1)*12,24,14,t%2?.5:-.35,0,Bn),n.stroke()};Ci.k_filtre=function(n){n.fillStyle="#C79A35",ne.yuv(n,-42,-46,84,104,12),n.fill(),n.fillStyle="#3B4147";for(var t=0;t<5;t++)n.fillRect(-42,-32+t*19,84,8);n.fillStyle="#70787F",ne.yuv(n,-52,-62,104,20,8),n.fill()};Ci.fz=function(n){n.rotate(-.5),n.fillStyle="#D5DADE",ne.yuv(n,-58,-17,100,34,8),n.fill(),n.fillStyle="#E2B23C",ne.cok(n,[40,-17,84,0,40,17]),n.fill(),n.fillStyle="#E2B23C",ne.cok(n,[-58,-14,-20,-17,-52,-42,-74,-42]),n.fill(),ne.cok(n,[-58,14,-20,17,-52,42,-74,42]),n.fill(),n.fillStyle="#3B4147",n.fillRect(-72,-11,14,22)};Ci.k_snorkel=function(n){n.strokeStyle="#B8612E",n.lineWidth=24,n.lineCap="butt",n.beginPath(),n.moveTo(28,68),n.lineTo(28,-20),n.arc(0,-20,28,0,Math.PI,!0),n.lineTo(-28,-2),n.stroke(),n.fillStyle="#3B4147",n.fillRect(13,6,30,9),n.fillRect(13,38,30,9),n.strokeStyle="#5B8797",n.lineWidth=7,n.beginPath();for(var t=-120;t<=120;t+=6)t>-120?n.lineTo(t,60+Math.sin(t*.12)*6):n.moveTo(t,60);n.stroke()};function oi(n){var t=ln;ln=n,["menu","garaj","sonuc","ayarlar","deneme","harita","album"].forEach(function(i){mt(i).classList.toggle("acik",i===n)});var e=n==="oyun";Uh(),mt("hud").style.display=e?"flex":"none",mt("tus").style.display=e?"flex":"none",e||(Hs(),Kh.forEach(function(i){i.om=0,i.e.style.opacity=0}),ir=!1,mt("mesaj").style.opacity=0),Og.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&(Q.geriDon(),M&&Q.tank&&n!=="deneme"&&Lh()),n==="menu"&&(Ap(),Pn.ac=!1),n==="garaj"&&(po(),mt("garaj").scrollTop=0,Jl(1),Pn.ac=!1),n==="ayarlar"&&$h(),e?(sx(),$l()):mt("kmB").style.display="none",Qh(),Br()}function sx(){var n=Ui(),t=function(e,i){mt(e).style.display=i?"inline-block":"none"};t("bRk",W.sl.rk&&!n),t("bHv",W.sl.hv&&!n),t("bFz",n),t("bBm",W.dn.bd),mt("kmB").style.display=Oh()?"flex":"none",mt("kmB").lastChild.textContent=n?"Tank":"Kamyon",mt("kmB").classList.toggle("t",n)}function Ap(){Sn=Math.max(1,Math.min(W.bol,Sn));var n=zg();mt("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-W.th)+" tahta sonra "+n.sonra[1]:""),mt("mPara").textContent=Ns();var t=W.yl[Sn]||0;mt("mBol").innerHTML=(ai.bossMu(Sn)?"Boss "+Sn:Wh(Sn)?"G\xF6zc\xFC "+Sn:"B\xF6l\xFCm "+Sn)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",mt("bg").disabled=Sn<=1,mt("bi").disabled=Sn>=W.bol,mt("garaja").className=ex()?"al":""}function $l(){if(M){mt("hPara").textContent=Ns(),mt("hBol").textContent="B\xF6l\xFCm "+M.b;var n=M.D.map(function(i,r){return'<i class="'+(r===M.D.length-1?i==="boss"?"son boss ":"son ":"")+(r<M.di||r===M.di&&M.hal==="bitti"?"ok":r===M.di?"su":"")+'"></i>'}).join(" ");mt("durak")._h!==n&&(mt("durak")._h=n,mt("durak").innerHTML=n),mt("bRk").lastChild.style.height=go/9*100+"%",mt("bHv").lastChild.style.height=xo/12*100+"%",mt("bFz").lastChild.style.height=zs/ap*100+"%",mt("bBm").lastChild.style.height=(pi()?1-bt.ps/18:(bt.bmT||0)/(bt.bmM||11))*100+"%";var t=M.tip==="robot"&&M.ras>0&&M.hal==="vur"||M.kal<uo(),e=t?M.kal+"/"+uo()+(M.tamir>0?"t":""):"";$l.k!==e&&($l.k=e,mt("kalkan").style.display=t?"flex":"none",mt("kalkan").innerHTML=M.tamir>0?"\u{1F527} Tamir":Array.from({length:uo()},function(i,r){return r+1}).map(function(i){return'<i class="'+(i<=M.kal?"d":"")+'"></i>'}).join("")),Uh()}}function Uh(){var n=M&&M.boss,t=!!(n&&M.hal==="vur"&&ln==="oyun"&&!n.dus);if(Uh.a!==t&&(Uh.a=t,mt("boss").style.display=t?"block":"none",mt("mesaj").classList.toggle("alt",t),t&&(mt("boss").firstChild.textContent=n.ad)),t){var e=M.T.reduce(function(i,r){return i+Math.max(0,r.hp)},0);mt("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var ax=0;function cn(n,t){mt("mesaj").firstChild.textContent=n,mt("mesaj").style.opacity=1,ax=t?t/1e3:1e9}function $h(){mt("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][fn.ses],mt("aMuz").textContent="M\xFCzik: "+(fn.muzik?"A\xE7\u0131k":"Kapal\u0131"),mt("aKum").textContent="Kumanda: "+(fn.kum==="joy"?"Joystick":"Tu\u015Flar"),mt("kNot").textContent="",mt("kod").value=""}mt("basla").onclick=function(){On(),Ep(Sn)};mt("garaja").onclick=function(){On(),tc="menu",oi("garaj")};mt("ayara").onclick=function(){oi("ayarlar")};mt("bg").onclick=function(){Sn--,Ap()};mt("bi").onclick=function(){Sn++,Ap()};var tc="menu";mt("gGeri").onclick=function(){tc==="mola"?zh():(qh(),M=null,oi("menu"))};mt("gOyna").onclick=function(){On(),tc==="mola"?zh():Ep(Sn)};mt("sDevam").onclick=function(){On(),Ep(Sn)};mt("sGaraj").onclick=function(){tc="menu",oi("garaj")};mt("sMenu").onclick=function(){qh(),M=null,oi("menu")};function zh(){var n=Kl;Bs(),oi("oyun"),n!==Kl&&M.hal==="vur"&&dx(),Br(),Qe&&(Pn.ac=!0),M.gorev&&cn(M.gorev.tur==="renk"?"Yaln\u0131z "+vp[M.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return ln==="oyun"},dur:function(){zi(),Pn.ac=!1,oi("mola")},devam:function(){On(),zh()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return fn.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){On(),fx(),zh()}},{ad:"Garaja git",yap:function(){On(),tc="mola",oi("garaj")}}]};mt("aSes").onclick=function(){fn.ses=(fn.ses+1)%3,jl(),On(),mp(),$h(),Re("tam")};mt("aMuz").onclick=function(){fn.muzik=!fn.muzik,jl(),mp(),$h()};mt("aKum").onclick=function(){fx(),$h()};mt("aGeri").onclick=function(){oi("menu")};mt("kGoster").onclick=function(){mt("kod").value="TK1-"+btoa(JSON.stringify(W)),mt("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";mt("kNot").textContent=n;try{navigator.clipboard.writeText(mt("kod").value).then(function(){mt("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};mt("kYukle").onclick=function(){try{var n=mt("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;W=cs(W,t),zi(),Sn=W.bol,mt("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{mt("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",Jb],["bHv",Qb],["bFz",$b],["kmB",jg],["bBm",zb]].forEach(function(n){mt(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),On(),n[1]()})});(function(){var n=mt("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),Ci.rk(n),n=mt("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),Ci.hv(n),n=mt("bFz").querySelector("canvas").getContext("2d"),n.translate(50,40),n.scale(.56,.56),Ci.fz(n),n=mt("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),Ci.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){a2(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Ps={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},ls={};function mo(){Object.keys(Ps).forEach(function(n){Li[Ps[n]]=jh[Ps[n]]?1:0}),Object.keys(ls).forEach(function(n){ls[n]&&(Li[Ps[ls[n]]]=1)}),Object.keys(Ps).forEach(function(n){mt(n).classList.toggle("bas",!!Li[Ps[n]])})}function Hs(){ls={},jh={},cx(),qe.p=null,qe.x=qe.y=0,mo()}var jh={},vo=mt("joyB"),zr={x:0,y:0};function Fh(){return vo.offsetWidth/2||60}function ox(){if(Xi.p===null){var n=Fh(),t=mt("tus").querySelector(".silah").getBoundingClientRect();zr.x=n+26,zr.y=(t.height>20?t.top:kn-24)-n-18,lx(0,0)}}function lx(n,t){vo.style.transform="translate("+zr.x.toFixed(1)+"px,"+zr.y.toFixed(1)+"px)",vo.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function cx(){Xi.p=null,Xi.x=Xi.y=0,vo.classList.remove("on"),ox()}function Rg(n){var t=Fh(),e=n.clientX-zr.x,i=n.clientY-zr.y,r=Math.hypot(e,i);r>t&&(zr.x+=e*(1-t/r),zr.y+=i*(1-t/r),e*=t/r,i*=t/r);var s=e/t,a=-i/t,o=Math.abs(s),l=Math.abs(a),c=function(u){return u=Math.abs(u)<.2?0:(Math.abs(u)-.2)/.6*Math.sign(u),xp(u)};o<l*.42?s=0:l<o*.42&&(a=0),Xi.x=c(s),Xi.y=c(a),lx(e,i)}function ux(n){qe.p=n.pointerId,qe.ex=n.clientX,qe.ey=n.clientY,qe.et=n.timeStamp}function hx(n){var t=n.clientX-qe.ex,e=n.clientY-qe.ey,i=Math.max(4,n.timeStamp-qe.et),r=Math.hypot(t,e)/i*1e3,s=(.0015+.0031*Math.max(0,Math.min(1,(r-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(Dn,kn)));qe.x+=t*s,qe.y-=e*s,qe.ex=n.clientX,qe.ey=n.clientY,qe.et=n.timeStamp,fn.ogr<400&&(fn.ogr+=Math.abs(t)+Math.abs(e))>=400&&(jl(),Qh())}(function(){var n=mt("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),On();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<Dn*.5){if(Xi.p!==null)return;Xi.p=t.pointerId,zr.x=Math.max(Fh()*.6,t.clientX),zr.y=Math.min(kn-Fh()*.6,t.clientY),vo.classList.add("on"),Rg(t)}else qe.p===null&&ux(t)}),n.addEventListener("pointermove",function(t){t.pointerId===Xi.p?Rg(t):t.pointerId===qe.p&&hx(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===Xi.p?cx():e.pointerId===qe.p&&(qe.p=null)})})})();function Qh(){var n=fn.kum==="joy",t=ln==="oyun";mt("tus").classList.toggle("joy",n),mt("alan").style.display=vo.style.display=n&&t?"block":"none",mt("nisI").style.display=n&&t&&fn.ogr<400?"block":"none",n&&t&&(ox(),mt("nisI").style.setProperty("--n",mt("bAtes").offsetHeight+34+"px"))}function fx(){fn.kum=fn.kum==="joy"?"tus":"joy",jl(),Hs(),Qh(),Br()}Object.keys(Ps).forEach(function(n){var t=mt(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),On();try{t.setPointerCapture(e.pointerId)}catch{}ls[e.pointerId]=n,n==="bAtes"&&(ir=!0,fn.kum==="joy"&&qe.p===null&&ux(e)),mo()}),t.addEventListener("pointermove",function(e){if(e.pointerId in ls){if(fn.kum==="joy"){e.pointerId===qe.p&&hx(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),r=i&&i.closest?i.closest("button"):null;r=r&&Ps[r.id]?r.id:null,r!==ls[e.pointerId]&&(ls[e.pointerId]=r,mo())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete ls[i.pointerId],i.pointerId===qe.p&&(qe.p=null),mo()})})});var Bh={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){ln!=="oyun"||!Bh[n.key]||(n.preventDefault(),!n.repeat&&(On(),jh[Bh[n.key]]=1,n.key===" "&&(ir=!0),mo()))});addEventListener("keyup",function(n){Bh[n.key]&&(delete jh[Bh[n.key]],mo())});addEventListener("blur",Hs);document.addEventListener("touchmove",function(n){ln==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(zi(),Qe&&Qe.suspend()):Qe&&ln!=="mola"&&Qe.resume()});addEventListener("pagehide",zi);function dx(){var n=M.hal;Qg(),Q.temizle(),M.at=[],M.iz=null,M.duvar=[],M.donen=null,M.sn.forEach(function(t){t.m=Q.sandikKoy(t.x,t.z,t.s)}),(M.kt||[]).forEach(function(t){t.m=Q.kutukKoy(t.x,t.z,t.r,t.l)}),n==="vur"&&Zg()}addEventListener("resize",function(){Hg(),Hs(),Qh(),Br(),M&&M.hal==="vur"&&dx()});window.CIKIS_GIZLE=function(){return ln==="oyun"||ln==="garaj"||ln==="deneme"||ln==="harita"||ln==="album"};var Cg=0;function px(n){if(requestAnimationFrame(px),!window.__DUR){var t=Math.min(.05,(n-Cg)/1e3||0);Cg=n,wp(t)}}function wp(n){if(ln==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&ln==="oyun";e++)i2(n/t);$l(),ln==="oyun"&&lp(),o2(n),(ax-=n)<0&&(mt("mesaj").style.opacity=0),Gb(n),Lh(),Q.olc(n),cb()}else if(ln==="garaj"){if(ke+=n,ks.length){var i=ks.shift();Q.resim(i[0],i[1])}Jl()}else ln==="harita"?(ke+=n,M2(n)):ln==="album"?ks.length&&(i=ks.shift(),Q.resim(i[0],i[1]),ks.length||Q.geriDon()):ln==="deneme"?Q.deneme.adim(n)?ix():window.__CIZME||Q.deneme.ciz():ln==="menu"&&(ke+=n,Lh())}window.TANK={degis:jg,fk:Ui,fzT:function(){return zs},pk:function(){return fo},pilot:function(){return pi()?{x:rn.L.bd.p.x,z:rn.L.bd.p.z,on:!!Yh(rn.L.bd.p.x,rn.L.bd.p.z)}:null},tik:wp,durum:function(){return{ekran:ln,oy:M,K:W,VW:Dn,VH:kn,yol:Xe,yan:vn,z:ke,hiz:vi,egim:zl,yon:os,kalk:er,tus:Li,joy:Xi,kum:fn.kum,rz:M?M.rz*Vh:0}},yer:function(n){return Q.ekran(n.x,n.y,n.z)},istenen:Ki,duvarda:Zh,TOP:Yi,YC:Hh,yonu:function(){var n=Ql();return{x:Kn.x,y:Kn.y,z:Kn.z,dx:n.x,dy:n.y,dz:n.z}},basla:Dh,gorevMi:Wh,yollar:ip,gorev:function(n,t,e){var i=ip(n)[t];Dh(n,{ar:i.ar,zor:i.zor,D:i.D,kit:e})},alan:Ur,birles:cs,para:Ns,S:Q,yukle:function(n){W=cs(Hl(),n),Bs()}};Sn=W.bol;Hg();oi("menu");Bs();gp(ho(Sn),Sn,60);Q.hazirla(function(){wp(0),mt("hazir").remove(),requestAnimationFrame(px)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
