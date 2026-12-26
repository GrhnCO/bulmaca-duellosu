(()=>{var _0=0,jf=1,M0=2;var js=1,S0=2,$a=3,As=0,Jn=1,ci=2,Qs=0,ja=1,Qf=2,td=3,ed=4,b0=5;var ta=100,E0=101,T0=102,A0=103,w0=104,R0=200,C0=201,I0=202,P0=203,nd=204,id=205,k0=206,D0=207,L0=208,N0=209,U0=210,z0=211,F0=212,B0=213,O0=214,Vc=0,Wc=1,Xc=2,Ua=3,Yc=4,Kc=5,Zc=6,qc=7,Eu=0,H0=1,G0=2,Dr=0,rd=1,sd=2,ad=3,xl=4,od=5,ld=6,cd=7;var ud=300,ea=301,Qa=302,Tu=303,Au=304,za=1e3,Ar=1001,Jc=1002,ni=1003,V0=1004;var yl=1005;var _i=1006,wu=1007;var es=1008;var ki=1009,hd=1010,fd=1011,to=1012,Ru=1013,or=1014,$i=1015,lr=1016,Cu=1017,Iu=1018,na=1020,dd=35902,pd=35899,md=1021,gd=1022,cr=1023,Jr=1026,ns=1027,Pu=1028,ku=1029,ws=1030,Du=1031;var Lu=1033,vl=33776,_l=33777,Ml=33778,Sl=33779,Nu=35840,Uu=35841,zu=35842,Fu=35843,Bu=36196,Ou=37492,Hu=37496,Gu=37488,Vu=37489,bl=37490,Wu=37491,Xu=37808,Yu=37809,Ku=37810,Zu=37811,qu=37812,Ju=37813,$u=37814,ju=37815,Qu=37816,th=37817,eh=37818,nh=37819,ih=37820,rh=37821,sh=36492,ah=36494,oh=36495,lh=36283,ch=36284,El=36285,uh=36286;var Ho=2300,$c=2301,Hc=2302,Ff=2303,Bf=2400,Of=2401,Hf=2402;var W0=3200;var Tl=0,X0=1,is="",li="srgb",Go="srgb-linear",Vo="linear",fn="srgb";var Gc=7680;var Y0=519,K0=512,Z0=513,q0=514,xd=515,J0=516,$0=517,yd=518,vd=519,_d=35044;var Md="300 es",qi=2e3,Fa=2001;function Gx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j0(){let n=Wo("canvas");return n.style.display="block",n}var Up={},Ba=null;function Xo(...n){let t="THREE."+n.shift();Ba?Ba("log",t,...n):console.log(t,...n)}function Q0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Te(...n){n=Q0(n);let t="THREE."+n.shift();if(Ba)Ba("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ee(...n){n=Q0(n);let t="THREE."+n.shift();if(Ba)Ba("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Fo(...n){let t=n.join(" ");t in Up||(Up[t]=!0,Te(...n))}function tm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var em={[Vc]:Vc,[Xc]:Zc,[Yc]:Yc,[Ua]:Kc,[Wc]:Wc,[Zc]:Xc,[qc]:qc,[Kc]:Ua},wr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ff=Math.PI/180,jc=180/Math.PI;function Rs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[n&255]+pi[n>>8&255]+pi[n>>16&255]+pi[n>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function Wx(n,t){return(n%t+t)%t}function df(n,t,e){return(1-e)*n+e*t}function nm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function im(n,t){if(t.constructor===Float32Array)return n;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function rm(n,t){if(t.constructor===Float32Array)return n;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var wd=class wd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wd.prototype.isVector2=!0;var Et=wd,Ii=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[a+0],h=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==f||c!==h||u!==p){let g=l*f+c*h+u*p+d*y;g<0&&(f=-f,h=-h,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+f*o,c=c*m+h*o,u=u*m+p*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+h*o,u=u*m+p*o,d=d*m+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],h=s[a+2],p=s[a+3];return t[e]=o*p+u*d+l*h-c*f,t[e+1]=l*p+u*f+c*d-o*h,t[e+2]=c*p+u*h+o*f-l*d,t[e+3]=u*p-o*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),h=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rd=class Rd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),u=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this.z=Ke(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this.z=Ke(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pf.copy(this).projectOnVector(t),this.sub(pf)}reflect(t){return this.sub(pf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rd.prototype.isVector3=!0;var $=Rd,pf=new $,zp=new Ii,Cd=class Cd{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],y=r[0],g=r[3],m=r[6],_=r[1],w=r[4],b=r[7],P=r[2],M=r[5],x=r[8];return s[0]=a*y+o*_+l*P,s[3]=a*g+o*w+l*M,s[6]=a*m+o*b+l*x,s[1]=c*y+u*_+d*P,s[4]=c*g+u*w+d*M,s[7]=c*m+u*b+d*x,s[2]=f*y+h*_+p*P,s[5]=f*g+h*w+p*M,s[8]=f*m+h*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*s,h=c*s-a*l,p=e*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(r*c-u*i)*y,t[2]=(o*i-r*a)*y,t[3]=f*y,t[4]=(u*e-r*l)*y,t[5]=(r*s-o*e)*y,t[6]=h*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mf.makeScale(t,e)),this}rotate(t){return Fo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mf.makeRotation(-t)),this}translate(t,e){return Fo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cd.prototype.isMatrix3=!0;var Pe=Cd,mf=new Pe,Fp=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bp=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xx(){let n={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===fn&&(r.r=qr(r.r),r.g=qr(r.g),r.b=qr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fn&&(r.r=Na(r.r),r.g=Na(r.g),r.b=Na(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===is?Vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Go]:{primaries:t,whitePoint:i,transfer:Vo,toXYZ:Fp,fromXYZ:Bp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:i,transfer:fn,toXYZ:Fp,fromXYZ:Bp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),n}var $e=Xx();function qr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xa,Qc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xa===void 0&&(xa=Wo("canvas")),xa.width=t.width,xa.height=t.height;let r=xa.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=xa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qr(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qr(e[i]/255)*255):e[i]=qr(e[i]);return{data:e,width:t.width,height:t.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yx=0,Oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(gf(r[a].image)):s.push(gf(r[a]))}else s=gf(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var Kx=0,xf=new $,Mi=class n extends wr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ar,r=Ar,s=_i,a=es,o=cr,l=ki,c=n.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Rs(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Te(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case Ar:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case Ar:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=ud;Mi.DEFAULT_ANISOTROPY=1;var Id=class Id{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(h+1)/2,P=(m+1)/2,M=(u+f)/4,x=(d+y)/4,T=(p+g)/4;return w>b&&w>P?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=M/i,s=x/i):b>P?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=T/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=x/s,r=T/s),this.set(i,r,s,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ke(this.x,t.x,e.x),this.y=Ke(this.y,t.y,e.y),this.z=Ke(this.z,t.z,e.z),this.w=Ke(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ke(this.x,t,e),this.y=Ke(this.y,t,e),this.z=Ke(this.z,t,e),this.w=Ke(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Id.prototype.isVector4=!0;var Rn=Id,tu=class extends wr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Rn(0,0,t,e),this.scissorTest=!1,this.viewport=new Rn(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Mi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Oa(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends tu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Yo=class extends Mi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eu=class extends Mi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bu=class bu{constructor(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,g)}set(t,e,i,r,s,a,o,l,c,u,d,f,h,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bu().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/ya.setFromMatrixColumn(t,0).length(),s=1/ya.setFromMatrixColumn(t,1).length(),a=1/ya.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*u,h=a*d,p=o*u,y=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+h*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,p=c*u,y=c*d;e[0]=f+y*o,e[4]=p*o-h,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,p=c*u,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=p+h*o,e[1]=h+p*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,h=a*d,p=o*u,y=o*d;e[0]=l*u,e[4]=p*c-h,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=h*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,h=a*c,p=o*l,y=o*c;e[0]=l*u,e[4]=y-f*d,e[8]=p*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,h=a*c,p=o*l,y=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+y,e[5]=a*u,e[9]=h*d-p,e[2]=p*d-h,e[6]=o*u,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zx,t,qx)}lookAt(t,e,i){let r=this.elements;return Bi.subVectors(t,e),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),fs.crossVectors(i,Bi),fs.lengthSq()===0&&(Math.abs(i.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),fs.crossVectors(i,Bi)),fs.normalize(),dc.crossVectors(Bi,fs),r[0]=fs.x,r[4]=dc.x,r[8]=Bi.x,r[1]=fs.y,r[5]=dc.y,r[9]=Bi.y,r[2]=fs.z,r[6]=dc.z,r[10]=Bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],y=i[6],g=i[10],m=i[14],_=i[3],w=i[7],b=i[11],P=i[15],M=r[0],x=r[4],T=r[8],O=r[12],L=r[1],G=r[5],C=r[9],B=r[13],D=r[2],V=r[6],Z=r[10],N=r[14],U=r[3],q=r[7],et=r[11],ut=r[15];return s[0]=a*M+o*L+l*D+c*U,s[4]=a*x+o*G+l*V+c*q,s[8]=a*T+o*C+l*Z+c*et,s[12]=a*O+o*B+l*N+c*ut,s[1]=u*M+d*L+f*D+h*U,s[5]=u*x+d*G+f*V+h*q,s[9]=u*T+d*C+f*Z+h*et,s[13]=u*O+d*B+f*N+h*ut,s[2]=p*M+y*L+g*D+m*U,s[6]=p*x+y*G+g*V+m*q,s[10]=p*T+y*C+g*Z+m*et,s[14]=p*O+y*B+g*N+m*ut,s[3]=_*M+w*L+b*D+P*U,s[7]=_*x+w*G+b*V+P*q,s[11]=_*T+w*C+b*Z+P*et,s[15]=_*O+w*B+b*N+P*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=l*h-c*f,w=o*h-c*d,b=o*f-l*d,P=a*h-c*u,M=a*f-l*u,x=a*d-o*u;return e*(y*_-g*w+m*b)-i*(p*_-g*P+m*M)+r*(p*w-y*P+m*x)-s*(p*b-y*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*o-i*a,w=e*l-r*a,b=e*c-s*a,P=i*l-r*o,M=i*c-s*o,x=r*c-s*l,T=u*y-d*p,O=u*g-f*p,L=u*m-h*p,G=d*g-f*y,C=d*m-h*y,B=f*m-h*g,D=_*B-w*C+b*G+P*L-M*O+x*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(o*B-l*C+c*G)*V,t[1]=(r*C-i*B-s*G)*V,t[2]=(y*x-g*M+m*P)*V,t[3]=(f*M-d*x-h*P)*V,t[4]=(l*L-a*B-c*O)*V,t[5]=(e*B-r*L+s*O)*V,t[6]=(g*b-p*x-m*w)*V,t[7]=(u*x-f*b+h*w)*V,t[8]=(a*C-o*L+c*T)*V,t[9]=(i*L-e*C-s*T)*V,t[10]=(p*M-y*b+m*_)*V,t[11]=(d*b-u*M-h*_)*V,t[12]=(o*O-a*G-l*T)*V,t[13]=(e*G-i*O+r*T)*V,t[14]=(y*w-p*P-g*_)*V,t[15]=(u*P-d*w+f*_)*V,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,d=o+o,f=s*c,h=s*u,p=s*d,y=a*u,g=a*d,m=o*d,_=l*c,w=l*u,b=l*d,P=i.x,M=i.y,x=i.z;return r[0]=(1-(y+m))*P,r[1]=(h+b)*P,r[2]=(p-w)*P,r[3]=0,r[4]=(h-b)*M,r[5]=(1-(f+m))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(p+w)*x,r[9]=(g-_)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=ya.set(r[0],r[1],r[2]).length(),o=ya.set(r[4],r[5],r[6]).length(),l=ya.set(r[8],r[9],r[10]).length();s<0&&(a=-a),nr.copy(this);let c=1/a,u=1/o,d=1/l;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=u,nr.elements[5]*=u,nr.elements[6]*=u,nr.elements[8]*=d,nr.elements[9]*=d,nr.elements[10]*=d,e.setFromRotationMatrix(nr),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=qi,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),h=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===qi)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Fa)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=qi,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),h=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===qi)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===Fa)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};bu.prototype.isMatrix4=!0;var nn=bu,ya=new $,nr=new nn,Zx=new $(0,0,0),qx=new $(1,1,1),fs=new $,dc=new $,Bi=new $,Op=new nn,Hp=new Ii,Rr=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Op.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Op,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hp.setFromEuler(this),this.setFromQuaternion(Hp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rr.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jx=0,Gp=new $,va=new Ii,Gr=new nn,pc=new $,Ro=new $,$x=new $,jx=new Ii,Vp=new $(1,0,0),Wp=new $(0,1,0),Xp=new $(0,0,1),Yp={type:"added"},Qx={type:"removed"},_a={type:"childadded",child:null},yf={type:"childremoved",child:null},An=class n extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Rr,i=new Ii,r=new $(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nn},normalMatrix:{value:new Pe}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.multiply(va),this}rotateOnWorldAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.premultiply(va),this}rotateX(t){return this.rotateOnAxis(Vp,t)}rotateY(t){return this.rotateOnAxis(Wp,t)}rotateZ(t){return this.rotateOnAxis(Xp,t)}translateOnAxis(t,e){return Gp.copy(t).applyQuaternion(this.quaternion),this.position.add(Gp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vp,t)}translateY(t){return this.translateOnAxis(Wp,t)}translateZ(t){return this.translateOnAxis(Xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pc.copy(t):pc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gr.lookAt(Ro,pc,this.up):Gr.lookAt(pc,Ro,this.up),this.quaternion.setFromRotationMatrix(Gr),r&&(Gr.extractRotation(r.matrixWorld),va.setFromRotationMatrix(Gr),this.quaternion.premultiply(va.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yp),_a.child=t,this.dispatchEvent(_a),_a.child=null):Ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qx),yf.child=t,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yp),_a.child=t,this.dispatchEvent(_a),_a.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,t,$x),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,jx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new $(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var At=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},ty={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ty)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},mc={h:0,s:0,l:0};function vf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=$e.workingColorSpace){return this.r=t,this.g=e,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=$e.workingColorSpace){if(t=Wx(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=vf(a,s,t+1/3),this.g=vf(a,s,t),this.b=vf(a,s,t-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(t,e=li){function i(s){s!==void 0&&parseFloat(s)<1&&Te("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Te("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let i=sm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}copyLinearToSRGB(t){return this.r=Na(t.r),this.g=Na(t.g),this.b=Na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return $e.workingToColorSpace(mi.copy(this),t),Math.round(Ke(mi.r*255,0,255))*65536+Math.round(Ke(mi.g*255,0,255))*256+Math.round(Ke(mi.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(mi.copy(this),e);let i=mi.r,r=mi.g,s=mi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=li){$e.workingToColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,r=mi.b;return t!==li?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(mc);let i=df(ds.h,mc.h,e),r=df(ds.s,mc.s,e),s=df(ds.l,mc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new Qt;Qt.NAMES=sm;var xs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rr,this.environmentIntensity=1,this.environmentRotation=new Rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ir=new $,Vr=new $,_f=new $,Wr=new $,Ma=new $,Sa=new $,Kp=new $,Mf=new $,Sf=new $,bf=new $,Ef=new Rn,Tf=new Rn,Af=new Rn,Kr=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),ir.subVectors(t,e),r.cross(ir);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){ir.subVectors(r,e),Vr.subVectors(i,e),_f.subVectors(t,e);let a=ir.dot(ir),o=ir.dot(Vr),l=ir.dot(_f),c=Vr.dot(Vr),u=Vr.dot(_f),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,p=(a*u-o*l)*f;return s.set(1-h-p,p,h)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Wr)===null?!1:Wr.x>=0&&Wr.y>=0&&Wr.x+Wr.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,Wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wr.x),l.addScaledVector(a,Wr.y),l.addScaledVector(o,Wr.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Ef.setScalar(0),Tf.setScalar(0),Af.setScalar(0),Ef.fromBufferAttribute(t,e),Tf.fromBufferAttribute(t,i),Af.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ef,s.x),a.addScaledVector(Tf,s.y),a.addScaledVector(Af,s.z),a}static isFrontFacing(t,e,i,r){return ir.subVectors(i,e),Vr.subVectors(t,e),ir.cross(Vr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ir.subVectors(this.c,this.b),Vr.subVectors(this.a,this.b),ir.cross(Vr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;Ma.subVectors(r,i),Sa.subVectors(s,i),Mf.subVectors(t,i);let l=Ma.dot(Mf),c=Sa.dot(Mf);if(l<=0&&c<=0)return e.copy(i);Sf.subVectors(t,r);let u=Ma.dot(Sf),d=Sa.dot(Sf);if(u>=0&&d<=u)return e.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Ma,a);bf.subVectors(t,s);let h=Ma.dot(bf),p=Sa.dot(bf);if(p>=0&&h<=p)return e.copy(s);let y=h*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Sa,o);let g=u*p-h*d;if(g<=0&&d-u>=0&&h-p>=0)return Kp.subVectors(s,r),o=(d-u)/(d-u+(h-p)),e.copy(r).addScaledVector(Kp,o);let m=1/(g+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(Ma,a).addScaledVector(Sa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(rr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(rr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=rr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rr):rr.fromBufferAttribute(s,a),rr.applyMatrix4(t.matrixWorld),this.expandByPoint(rr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gc.copy(i.boundingBox)),gc.applyMatrix4(t.matrixWorld),this.union(gc)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rr),rr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Co),xc.subVectors(this.max,Co),ba.subVectors(t.a,Co),Ea.subVectors(t.b,Co),Ta.subVectors(t.c,Co),ps.subVectors(Ea,ba),ms.subVectors(Ta,Ea),Ws.subVectors(ba,Ta);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ws.z,Ws.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ws.z,0,-Ws.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ws.y,Ws.x,0];return!wf(e,ba,Ea,Ta,xc)||(e=[1,0,0,0,1,0,0,0,1],!wf(e,ba,Ea,Ta,xc))?!1:(yc.crossVectors(ps,ms),e=[yc.x,yc.y,yc.z],wf(e,ba,Ea,Ta,xc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xr=[new $,new $,new $,new $,new $,new $,new $,new $],rr=new $,gc=new Pi,ba=new $,Ea=new $,Ta=new $,ps=new $,ms=new $,Ws=new $,Co=new $,xc=new $,yc=new $,Xs=new $;function wf(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xs.fromArray(n,s);let o=r.x*Math.abs(Xs.x)+r.y*Math.abs(Xs.y)+r.z*Math.abs(Xs.z),l=t.dot(Xs),c=e.dot(Xs),u=i.dot(Xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Vn=new $,vc=new Et,ey=0,Nn=class extends wr{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ey++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vc.fromBufferAttribute(this,e),vc.applyMatrix3(t),this.setXY(e,vc.x,vc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix3(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):im(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rm(t,this.array)}};var Ko=class extends Nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zo=class extends Nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends Nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},ny=new Pi,Io=new $,Rf=new $,$r=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ny.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Io.subVectors(t,this.center);let e=Io.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Io,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Io.copy(t.center).add(Rf)),this.expandByPoint(Io.copy(t.center).sub(Rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},iy=0,Zi=new nn,Cf=new An,Aa=new $,Oi=new Pi,Po=new Pi,ei=new $,bn=class n extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gx(t)?Zo:Ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Pe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zi.makeRotationFromQuaternion(t),this.applyMatrix4(Zi),this}rotateX(t){return Zi.makeRotationX(t),this.applyMatrix4(Zi),this}rotateY(t){return Zi.makeRotationY(t),this.applyMatrix4(Zi),this}rotateZ(t){return Zi.makeRotationZ(t),this.applyMatrix4(Zi),this}translate(t,e,i){return Zi.makeTranslation(t,e,i),this.applyMatrix4(Zi),this}scale(t,e,i){return Zi.makeScale(t,e,i),this.applyMatrix4(Zi),this}lookAt(t){return Cf.lookAt(t),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Oi.setFromBufferAttribute(s),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Po.setFromBufferAttribute(o),this.morphTargetsRelative?(ei.addVectors(Oi.min,Po.min),Oi.expandByPoint(ei),ei.addVectors(Oi.max,Po.max),Oi.expandByPoint(ei)):(Oi.expandByPoint(Po.min),Oi.expandByPoint(Po.max))}Oi.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)ei.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ei));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ei.fromBufferAttribute(o,c),l&&(Aa.fromBufferAttribute(t,c),ei.add(Aa)),r=Math.max(r,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new $,l[O]=new $;let u=new $,d=new $,f=new $,h=new Et,p=new Et,y=new Et,g=new $,m=new $;function _(O,L,G){c[O]=c[L]=c[G]=1,u.fromBufferAttribute(i,O),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,G),h.fromBufferAttribute(s,O),p.fromBufferAttribute(s,L),y.fromBufferAttribute(s,G),d.sub(u),f.sub(u),p.sub(h),y.sub(h);let C=1/(p.x*y.y-y.x*p.y);isFinite(C)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(C),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(C),o[O].add(g),o[L].add(g),o[G].add(g),l[O].add(m),l[L].add(m),l[G].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let O=0,L=w.length;O<L;++O){let G=w[O],C=G.start,B=G.count;for(let D=C,V=C+B;D<V;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new $,P=new $,M=new $,x=new $;function T(O){M.fromBufferAttribute(r,O),x.copy(M);let L=o[O];b.copy(L),b.sub(M.multiplyScalar(M.dot(L))).normalize(),P.crossVectors(x,L);let C=P.dot(l[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,C)}for(let O=0,L=i.count;O<L;++O)c[O]&&T(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new $,s=new $,a=new $,o=new $,l=new $,c=new $,u=new $,d=new $;if(t)for(let f=0,h=t.count;f<h;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*u;for(let m=0;m<u;m++)f[p++]=c[h++]}return new Nn(f,u,d)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_d,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Zp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Rs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var vi=new $,Va=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?hh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix4(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyNormalMatrix(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.transformDirection(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):im(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rm(t,this.data.array)}},If=new $,ry=new $,sy=new Pe,sr=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=If.subVectors(i,e).cross(ry.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(If),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sy.getNormalMatrix(t),r=this.coplanarPoint(If).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ay=0,ar=class extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=ja,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gc,this.stencilZFail=Gc,this.stencilZPass=Gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Te(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new sr().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ys=class extends ar{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wa,ko=new $,Ra=new $,Ca=new $,Ia=new Et,Do=new Et,am=new nn,_c=new $,Lo=new $,Mc=new $,qp=new Et,Pf=new Et,Jp=new Et,Zs=class extends An{constructor(t=new ys){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new bn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qo(e,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new Va(i,3,0,!1)),wa.setAttribute("uv",new Va(i,2,3,!1))}this.geometry=wa,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ra.setFromMatrixScale(this.matrixWorld),am.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ca.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ra.multiplyScalar(-Ca.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Sc(_c.set(-.5,-.5,0),Ca,a,Ra,r,s),Sc(Lo.set(.5,-.5,0),Ca,a,Ra,r,s),Sc(Mc.set(.5,.5,0),Ca,a,Ra,r,s),qp.set(0,0),Pf.set(1,0),Jp.set(1,1);let o=t.ray.intersectTriangle(_c,Lo,Mc,!1,ko);if(o===null&&(Sc(Lo.set(-.5,.5,0),Ca,a,Ra,r,s),Pf.set(0,1),o=t.ray.intersectTriangle(_c,Mc,Lo,!1,ko),o===null))return;let l=t.ray.origin.distanceTo(ko);l<t.near||l>t.far||e.push({distance:l,point:ko.clone(),uv:Kr.getInterpolation(ko,_c,Lo,Mc,qp,Pf,Jp,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Sc(n,t,e,i,r,s){Ia.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Do.x=s*Ia.x-r*Ia.y,Do.y=r*Ia.x+s*Ia.y):Do.copy(Ia),n.copy(t),n.x+=Do.x,n.y+=Do.y,n.applyMatrix4(am)}var Yr=new $,kf=new $,bc=new $,Ec=new $,Wa=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yr.copy(this.origin).addScaledVector(this.direction,e),Yr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){kf.copy(t).add(e).multiplyScalar(.5),bc.copy(e).sub(t).normalize(),Ec.copy(this.origin).sub(kf);let s=t.distanceTo(e)*.5,a=-this.direction.dot(bc),o=Ec.dot(this.direction),l=-Ec.dot(bc),c=Ec.lengthSq(),u=Math.abs(1-a*a),d,f,h,p;if(u>0)if(d=a*l-o,f=a*o-l,p=s*u,d>=0)if(f>=-p)if(f<=p){let y=1/u;d*=y,f*=y,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(kf).addScaledVector(bc,f),h}intersectSphere(t,e){if(t.radius<0)return null;Yr.subVectors(t.center,this.origin);let i=Yr.dot(this.direction),r=Yr.dot(Yr)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Yr)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,w=i.z-a.z,b=Math.abs(l),P=Math.abs(c),M=Math.abs(u),x,T,O,L,G,C,B,D,V,Z,N,U;if(b>=P&&b>=M?(O=l,C=d,V=p,U=m,l>=0?(x=c,T=u,L=f,G=h,B=y,D=g,Z=_,N=w):(x=u,T=c,L=h,G=f,B=g,D=y,Z=w,N=_)):P>=M?(O=c,C=f,V=y,U=_,c>=0?(x=u,T=l,L=h,G=d,B=g,D=p,Z=w,N=m):(x=l,T=u,L=d,G=h,B=p,D=g,Z=m,N=w)):(O=u,C=h,V=g,U=w,u>=0?(x=l,T=c,L=d,G=f,B=p,D=y,Z=m,N=_):(x=c,T=l,L=f,G=d,B=y,D=p,Z=_,N=m)),O===0)return null;let q=x/O,et=T/O,ut=1/O,Xt=L-q*C,$t=G-et*C,ct=B-q*V,xt=D-et*V,bt=Z-q*U,kt=N-et*U,_t=bt*xt-kt*ct,ot=Xt*kt-$t*bt,ze=ct*$t-xt*Xt;if(r){if(_t<0||ot<0||ze<0)return null}else if((_t<0||ot<0||ze<0)&&(_t>0||ot>0||ze>0))return null;let he=_t+ot+ze;if(he===0)return null;let be=ut*(_t*C+ot*V+ze*U);return(he>0?be<0:be>0)?null:this.at(be/he,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$p=new nn,Ys=new Wa,Tc=new $r,jp=new $,Ac=new $,wc=new $,Rc=new $,Df=new $,Cc=new $,Qp=new $,Ic=new $,se=class extends An{constructor(t=new bn,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Cc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Df.fromBufferAttribute(d,t),a?Cc.addScaledVector(Df,u):Cc.addScaledVector(Df.sub(e),u))}e.add(Cc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(s),Ys.copy(t.ray).recast(t.near),!(Tc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Tc,jp)===null||Ys.origin.distanceToSquared(jp)>(t.far-t.near)**2))&&($p.copy(s).invert(),Ys.copy(t.ray).applyMatrix4($p),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,h.start),w=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let b=_,P=w;b<P;b+=3){let M=o.getX(b),x=o.getX(b+1),T=o.getX(b+2);r=Pc(this,m,t,i,c,u,d,M,x,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);r=Pc(this,a,t,i,c,u,d,_,w,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,h.start),w=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let b=_,P=w;b<P;b+=3){let M=b,x=b+1,T=b+2;r=Pc(this,m,t,i,c,u,d,M,x,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let g=p,m=y;g<m;g+=3){let _=g,w=g+1,b=g+2;r=Pc(this,a,t,i,c,u,d,_,w,b),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function oy(n,t,e,i,r,s,a,o){let l;if(t.side===Jn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===As,o),l===null)return null;Ic.copy(o),Ic.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ic);return c<e.near||c>e.far?null:{distance:c,point:Ic.clone(),object:n}}function Pc(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,Ac),n.getVertexPosition(l,wc),n.getVertexPosition(c,Rc);let u=oy(n,t,e,i,Ac,wc,Rc,Qp);if(u){let d=new $;Kr.getBarycoord(Qp,Ac,wc,Rc,d),r&&(u.uv=Kr.getInterpolatedAttribute(r,o,l,c,d,new Et)),s&&(u.uv1=Kr.getInterpolatedAttribute(s,o,l,c,d,new Et)),a&&(u.normal=Kr.getInterpolatedAttribute(a,o,l,c,d,new $),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new $,materialIndex:0};Kr.getNormal(Ac,wc,Rc,f.normal),u.face=f,u.barycoord=d}return u}var Jo=class extends Mi{constructor(t=null,e=1,i=1,r,s,a,o,l,c=ni,u=ni,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xa=class extends Nn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pa=new nn,t0=new nn,kc=[],e0=new Pi,ly=new nn,No=new se,Uo=new $r,bi=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ly)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pa),e0.copy(t.boundingBox).applyMatrix4(Pa),this.boundingBox.union(e0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $r),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pa),Uo.copy(t.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Pa),t0.multiplyMatrices(i,Pa),No.matrixWorld=t0,No.raycast(t,kc);for(let a=0,o=kc.length;a<o;a++){let l=kc[a];l.instanceId=s,l.object=this,e.push(l)}kc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jo(new Float32Array(r*this.count),r,this.count,Pu,$i));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new $r,cy=new Et(.5,.5),Dc=new $,vs=class{constructor(t=new sr,e=new sr,i=new sr,r=new sr,s=new sr,a=new sr){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],y=s[9],g=s[10],m=s[11],_=s[12],w=s[13],b=s[14],P=s[15];if(r[0].setComponents(c-a,h-u,m-p,P-_).normalize(),r[1].setComponents(c+a,h+u,m+p,P+_).normalize(),r[2].setComponents(c+o,h+d,m+y,P+w).normalize(),r[3].setComponents(c-o,h-d,m-y,P-w).normalize(),i)r[4].setComponents(l,f,g,b).normalize(),r[5].setComponents(c-l,h-f,m-g,P-b).normalize();else if(r[4].setComponents(c-l,h-f,m-g,P-b).normalize(),e===qi)r[5].setComponents(c+l,h+f,m+g,P+b).normalize();else if(e===Fa)r[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=cy.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Dc.x=r.normal.x>0?t.max.x:t.min.x,Dc.y=r.normal.y>0?t.max.y:t.min.y,Dc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},n0=new nn,nu=class n{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];n0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new vs),i[r].setFromProjectionMatrix(n0,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new vs),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ya=class extends ar{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},i0=new nn,Gf=new Wa,Lc=new $r,Nc=new $,$o=class extends An{constructor(t=new bn,e=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(r),Lc.radius+=s,t.ray.intersectsSphere(Lc)===!1)return;i0.copy(r).invert(),Gf.copy(t.ray).applyMatrix4(i0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=f,y=h;p<y;p++){let g=c.getX(p);Nc.fromBufferAttribute(d,g),r0(Nc,g,l,r,t,e,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let p=f,y=h;p<y;p++)Nc.fromBufferAttribute(d,p),r0(Nc,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function r0(n,t,e,i,r,s,a){let o=Gf.distanceSqToPoint(n);if(o<e){let l=new $;Gf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class extends Mi{constructor(t=[],e=ea,i,r,s,a,o,l,c,u){super(t,e,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qs=class extends Mi{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jr=class extends Mi{constructor(t,e,i=or,r,s,a,o=ni,l=ni,c,u=Jr,d=1){if(u!==Jr&&u!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qo=class extends jr{constructor(t,e=or,i=ea,r,s,a=ni,o=ni,l,c=Jr){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tl=class extends Mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zn=class n extends bn{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function p(y,g,m,_,w,b,P,M,x,T,O){let L=b/x,G=P/T,C=b/2,B=P/2,D=M/2,V=x+1,Z=T+1,N=0,U=0,q=new $;for(let et=0;et<Z;et++){let ut=et*G-B;for(let Xt=0;Xt<V;Xt++){let $t=Xt*L-C;q[y]=$t*_,q[g]=ut*w,q[m]=D,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[m]=M>0?1:-1,u.push(q.x,q.y,q.z),d.push(Xt/x),d.push(1-et/T),N+=1}}for(let et=0;et<T;et++)for(let ut=0;ut<x;ut++){let Xt=f+ut+V*et,$t=f+ut+V*(et+1),ct=f+(ut+1)+V*(et+1),xt=f+(ut+1)+V*et;l.push(Xt,$t,xt),l.push($t,ct,xt),U+=6}o.addGroup(h,U,O),h+=U,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ir=class n extends bn{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,f=e,h=2*d+f,p=i*2+s,y=r+1,g=new $,m=new $;for(let _=0;_<=p;_++){let w=0,b=0,P=0,M=0;if(_<=i){let O=_/i,L=O*Math.PI/2;b=-u-t*Math.cos(L),P=t*Math.sin(L),M=-t*Math.cos(L),w=O*d}else if(_<=i+s){let O=(_-i)/s;b=-u+O*e,P=t,M=0,w=d+O*f}else{let O=(_-i-s)/i,L=O*Math.PI/2;b=u+t*Math.sin(L),P=t*Math.cos(L),M=t*Math.sin(L),w=d+f+O*d}let x=Math.max(0,Math.min(1,w/h)),T=0;_===0?T=.5/r:_===p&&(T=-.5/r);for(let O=0;O<=r;O++){let L=O/r,G=L*Math.PI*2,C=Math.sin(G),B=Math.cos(G);m.x=-P*B,m.y=b,m.z=P*C,o.push(m.x,m.y,m.z),g.set(-P*B,M,P*C),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+T,x)}if(_>0){let O=(_-1)*y;for(let L=0;L<r;L++){let G=O+L,C=O+L+1,B=_*y+L,D=_*y+L+1;a.push(G,C,B),a.push(C,D,B)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_s=class n extends bn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new $,u=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let h=i+d/e*r;c.x=t*Math.cos(h),c.y=t*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class n extends bn{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],p=0,y=[],g=i/2,m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(h,2));function _(){let b=new $,P=new $,M=0,x=(e-t)/i;for(let T=0;T<=s;T++){let O=[],L=T/s,G=L*(e-t)+t;for(let C=0;C<=r;C++){let B=C/r,D=B*l+o,V=Math.sin(D),Z=Math.cos(D);P.x=G*V,P.y=-L*i+g,P.z=G*Z,d.push(P.x,P.y,P.z),b.set(V,x,Z).normalize(),f.push(b.x,b.y,b.z),h.push(B,1-L),O.push(p++)}y.push(O)}for(let T=0;T<r;T++)for(let O=0;O<s;O++){let L=y[O][T],G=y[O+1][T],C=y[O+1][T+1],B=y[O][T+1];(t>0||O!==0)&&(u.push(L,G,B),M+=3),(e>0||O!==s-1)&&(u.push(G,C,B),M+=3)}c.addGroup(m,M,0),m+=M}function w(b){let P=p,M=new Et,x=new $,T=0,O=b===!0?t:e,L=b===!0?1:-1;for(let C=1;C<=r;C++)d.push(0,g*L,0),f.push(0,L,0),h.push(.5,.5),p++;let G=p;for(let C=0;C<=r;C++){let D=C/r*l+o,V=Math.cos(D),Z=Math.sin(D);x.x=O*Z,x.y=g*L,x.z=O*V,d.push(x.x,x.y,x.z),f.push(0,L,0),M.x=V*.5+.5,M.y=Z*.5*L+.5,h.push(M.x,M.y),p++}for(let C=0;C<r;C++){let B=P+C,D=G+C;b===!0?u.push(D,D+1,B):u.push(D+1,D,B),T+=3}c.addGroup(m,T,b===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vn=class n extends yn{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class n extends bn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new $,b=new $,P=new $;for(let M=0;M<e.length;M+=3)h(e[M+0],w),h(e[M+1],b),h(e[M+2],P),l(w,b,P,_)}function l(_,w,b,P){let M=P+1,x=[];for(let T=0;T<=M;T++){x[T]=[];let O=_.clone().lerp(b,T/M),L=w.clone().lerp(b,T/M),G=M-T;for(let C=0;C<=G;C++)C===0&&T===M?x[T][C]=O:x[T][C]=O.clone().lerp(L,C/G)}for(let T=0;T<M;T++)for(let O=0;O<2*(M-T)-1;O++){let L=Math.floor(O/2);O%2===0?(f(x[T][L+1]),f(x[T+1][L]),f(x[T][L])):(f(x[T][L+1]),f(x[T+1][L+1]),f(x[T+1][L]))}}function c(_){let w=new $;for(let b=0;b<s.length;b+=3)w.x=s[b+0],w.y=s[b+1],w.z=s[b+2],w.normalize().multiplyScalar(_),s[b+0]=w.x,s[b+1]=w.y,s[b+2]=w.z}function u(){let _=new $;for(let w=0;w<s.length;w+=3){_.x=s[w+0],_.y=s[w+1],_.z=s[w+2];let b=g(_)/2/Math.PI+.5,P=m(_)/Math.PI+.5;a.push(b,1-P)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let w=a[_+0],b=a[_+2],P=a[_+4],M=Math.max(w,b,P),x=Math.min(w,b,P);M>.9&&x<.1&&(w<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function h(_,w){let b=_*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function p(){let _=new $,w=new $,b=new $,P=new $,M=new Et,x=new Et,T=new Et;for(let O=0,L=0;O<s.length;O+=9,L+=6){_.set(s[O+0],s[O+1],s[O+2]),w.set(s[O+3],s[O+4],s[O+5]),b.set(s[O+6],s[O+7],s[O+8]),M.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),T.set(a[L+4],a[L+5]),P.copy(_).add(w).add(b).divideScalar(3);let G=g(P);y(M,L+0,_,G),y(x,L+2,w,G),y(T,L+4,b,G)}}function y(_,w,b,P){P<0&&_.x===1&&(a[w]=_.x-1),b.x===0&&b.z===0&&(a[w]=P/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Ji=class n extends el{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],f=i[r+1]-u,h=(a-u)/f;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Et:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,r=[],s=[],a=[],o=new $,l=new nn;for(let h=0;h<=t;h++){let p=h/t;r[h]=this.getTangentAt(p,new $)}s[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ke(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(Ke(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ka=class extends Hi{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},iu=class extends Ka{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sd(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,r(a,o,f,h)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var s0=new $,a0=new $,Lf=new Sd,Nf=new Sd,Uf=new Sd,ru=class extends Hi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new $){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(a0.subVectors(r[0],r[1]).add(r[0]),c=a0);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(s0.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=s0),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Lf.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,y,g),Nf.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,y,g),Uf.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,y,g)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Nf.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Uf.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Lf.calc(l),Nf.calc(l),Uf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new $().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function o0(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function uy(n,t){let e=1-n;return e*e*t}function hy(n,t){return 2*(1-n)*n*t}function fy(n,t){return n*n*t}function Bo(n,t,e,i){return uy(n,t)+hy(n,e)+fy(n,i)}function dy(n,t){let e=1-n;return e*e*e*t}function py(n,t){let e=1-n;return 3*e*e*n*t}function my(n,t){return 3*(1-n)*n*n*t}function gy(n,t){return n*n*n*t}function Oo(n,t,e,i,r){return dy(n,t)+py(n,e)+my(n,i)+gy(n,r)}var nl=class extends Hi{constructor(t=new Et,e=new Et,i=new Et,r=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Et){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Oo(t,r.x,s.x,a.x,o.x),Oo(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},su=class extends Hi{constructor(t=new $,e=new $,i=new $,r=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new $){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Oo(t,r.x,s.x,a.x,o.x),Oo(t,r.y,s.y,a.y,o.y),Oo(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Hi{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},au=class extends Hi{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Hi{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Bo(t,r.x,s.x,a.x),Bo(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ou=class extends Hi{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Bo(t,r.x,s.x,a.x),Bo(t,r.y,s.y,a.y),Bo(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(o0(o,l.x,c.x,u.x,d.x),o0(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Et().fromArray(r))}return this}},Vf=Object.freeze({__proto__:null,ArcCurve:iu,CatmullRomCurve3:ru,CubicBezierCurve:nl,CubicBezierCurve3:su,EllipseCurve:Ka,LineCurve:il,LineCurve3:au,QuadraticBezierCurve:rl,QuadraticBezierCurve3:ou,SplineCurve:sl}),lu=class extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Vf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},al=class extends lu{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new il(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new rl(this.currentPoint.clone(),new Et(t,e),new Et(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){let o=new nl(this.currentPoint.clone(),new Et(t,e),new Et(i,r),new Et(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new sl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){let c=new Ka(t,e,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qr=class extends al{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new al().fromJSON(r))}return this}};function xy(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=om(n,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Sy(n,t,s,e)),n.length>80*e){o=n[0],l=n[1];let u=o,d=l;for(let f=e;f<r;f+=e){let h=n[f],p=n[f+1];h<o&&(o=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ol(s,a,e,o,l,c,0),a}function om(n,t,e,i,r){let s;if(r===Dy(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=l0(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=l0(a/i|0,n[a],n[a+1],s);return s&&Za(s,s.next)&&(cl(s),s=s.next),s}function Js(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Za(e,e.next)||Ln(e.prev,e,e.next)===0)){if(cl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ol(n,t,e,i,r,s,a){if(!n)return;!a&&s&&wy(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?vy(n,i,r,s):yy(n)){t.push(l.i,n.i,c.i),cl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=_y(Js(n),t),ol(n,t,e,i,r,s,2)):a===2&&My(n,t,e,i,r,s):ol(Js(n),t,e,i,r,s,1);break}}}function yy(n){let t=n.prev,e=n,i=n.next;if(Ln(t,e,i)>=0)return!1;let r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),h=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&zo(r,o,s,l,a,c,p.x,p.y)&&Ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vy(n,t,e,i){let r=n.prev,s=n,a=n.next;if(Ln(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,f=a.y,h=Math.min(o,l,c),p=Math.min(u,d,f),y=Math.max(o,l,c),g=Math.max(u,d,f),m=Wf(h,p,t,e,i),_=Wf(y,g,t,e,i),w=n.prevZ,b=n.nextZ;for(;w&&w.z>=m&&b&&b.z<=_;){if(w.x>=h&&w.x<=y&&w.y>=p&&w.y<=g&&w!==r&&w!==a&&zo(o,u,l,d,c,f,w.x,w.y)&&Ln(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=h&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&zo(o,u,l,d,c,f,b.x,b.y)&&Ln(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=m;){if(w.x>=h&&w.x<=y&&w.y>=p&&w.y<=g&&w!==r&&w!==a&&zo(o,u,l,d,c,f,w.x,w.y)&&Ln(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=_;){if(b.x>=h&&b.x<=y&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&zo(o,u,l,d,c,f,b.x,b.y)&&Ln(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _y(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Za(i,r)&&cm(i,e,e.next,r)&&ll(i,r)&&ll(r,i)&&(t.push(i.i,e.i,r.i),cl(e),cl(e.next),e=n=r),e=e.next}while(e!==n);return Js(e)}function My(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Iy(a,o)){let l=um(a,o);a=Js(a,a.next),l=Js(l,l.next),ol(a,t,e,i,r,s,0),ol(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Sy(n,t,e,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=om(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Cy(c))}r.sort(by);for(let s=0;s<r.length;s++)e=Ey(r[s],e);return e}function by(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Ey(n,t){let e=Ty(n,t);if(!e)return t;let i=um(e,n);return Js(i,i.next),Js(e,e.next)}function Ty(n,t){let e=t,i=n.x,r=n.y,s=-1/0,a;if(Za(n,e))return e;do{if(Za(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&lm(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let d=Math.abs(r-e.y)/(i-e.x);ll(e,n)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Ay(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Ay(n,t){return Ln(n.prev,n,t.prev)<0&&Ln(t.next,n,n.next)<0}function wy(n,t,e,i){let r=n;do r.z===0&&(r.z=Wf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Ry(r)}function Ry(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,e*=2}while(t>1);return n}function Wf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Cy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lm(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function zo(n,t,e,i,r,s,a,o){return!(n===a&&t===o)&&lm(n,t,e,i,r,s,a,o)}function Iy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Py(n,t)&&(ll(n,t)&&ll(t,n)&&ky(n,t)&&(Ln(n.prev,n,t.prev)||Ln(n,t.prev,t))||Za(n,t)&&Ln(n.prev,n,n.next)>0&&Ln(t.prev,t,t.next)>0)}function Ln(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Za(n,t){return n.x===t.x&&n.y===t.y}function cm(n,t,e,i){let r=zc(Ln(n,t,e)),s=zc(Ln(n,t,i)),a=zc(Ln(e,i,n)),o=zc(Ln(e,i,t));return!!(r!==s&&a!==o||r===0&&Uc(n,e,t)||s===0&&Uc(n,i,t)||a===0&&Uc(e,n,i)||o===0&&Uc(e,t,i))}function Uc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function zc(n){return n>0?1:n<0?-1:0}function Py(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&cm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ll(n,t){return Ln(n.prev,n,n.next)<0?Ln(n,t,n.next)>=0&&Ln(n,n.prev,t)>=0:Ln(n,t,n.prev)<0||Ln(n,n.next,t)<0}function ky(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function um(n,t){let e=Xf(n.i,n.x,n.y),i=Xf(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function l0(n,t,e,i){let r=Xf(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function cl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dy(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Yf=class{static triangulate(t,e,i=2){return xy(t,e,i)}},Zr=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];c0(t),u0(i,t);let a=t.length;e.forEach(c0);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,u0(i,e[l]);let o=Yf.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function c0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function u0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var $s=class n extends bn{constructor(t=new Qr([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ly,w,b=!1,P,M,x,T;if(m){w=m.getSpacedPoints(u),b=!0,f=!1;let yt=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(u,yt),M=new $,x=new $,T=new $}f||(g=0,h=0,p=0,y=0);let O=o.extractPoints(c),L=O.shape,G=O.holes;if(!Zr.isClockWise(L)){L=L.reverse();for(let yt=0,Ct=G.length;yt<Ct;yt++){let Rt=G[yt];Zr.isClockWise(Rt)&&(G[yt]=Rt.reverse())}}function B(yt){let Rt=10000000000000001e-36,Kt=yt[0];for(let Ut=1;Ut<=yt.length;Ut++){let de=Ut%yt.length,jt=yt[de],pe=jt.x-Kt.x,ae=jt.y-Kt.y,oe=pe*pe+ae*ae,J=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(Kt.x),Math.abs(Kt.y)),Bt=Rt*J*J;if(oe<=Bt){yt.splice(de,1),Ut--;continue}Kt=jt}}B(L),G.forEach(B);let D=G.length,V=L;for(let yt=0;yt<D;yt++){let Ct=G[yt];L=L.concat(Ct)}function Z(yt,Ct,Rt){return Ct||Ee("ExtrudeGeometry: vec does not exist"),yt.clone().addScaledVector(Ct,Rt)}let N=L.length;function U(yt,Ct,Rt){let Kt,Ut,de,jt=yt.x-Ct.x,pe=yt.y-Ct.y,ae=Rt.x-yt.x,oe=Rt.y-yt.y,J=jt*jt+pe*pe,Bt=jt*oe-pe*ae;if(Math.abs(Bt)>Number.EPSILON){let Zt=Math.sqrt(J),Ie=Math.sqrt(ae*ae+oe*oe),Pt=Ct.x-pe/Zt,en=Ct.y+jt/Zt,le=Rt.x-oe/Ie,ve=Rt.y+ae/Ie,F=((le-Pt)*oe-(ve-en)*ae)/(jt*oe-pe*ae);Kt=Pt+jt*F-yt.x,Ut=en+pe*F-yt.y;let R=Kt*Kt+Ut*Ut;if(R<=2)return new Et(Kt,Ut);de=Math.sqrt(R/2)}else{let Zt=!1;jt>Number.EPSILON?ae>Number.EPSILON&&(Zt=!0):jt<-Number.EPSILON?ae<-Number.EPSILON&&(Zt=!0):Math.sign(pe)===Math.sign(oe)&&(Zt=!0),Zt?(Kt=-pe,Ut=jt,de=Math.sqrt(J)):(Kt=jt,Ut=pe,de=Math.sqrt(J/2))}return new Et(Kt/de,Ut/de)}let q=[];for(let yt=0,Ct=V.length,Rt=Ct-1,Kt=yt+1;yt<Ct;yt++,Rt++,Kt++)Rt===Ct&&(Rt=0),Kt===Ct&&(Kt=0),q[yt]=U(V[yt],V[Rt],V[Kt]);let et=[],ut,Xt=q.concat();for(let yt=0,Ct=D;yt<Ct;yt++){let Rt=G[yt];ut=[];for(let Kt=0,Ut=Rt.length,de=Ut-1,jt=Kt+1;Kt<Ut;Kt++,de++,jt++)de===Ut&&(de=0),jt===Ut&&(jt=0),ut[Kt]=U(Rt[Kt],Rt[de],Rt[jt]);et.push(ut),Xt=Xt.concat(ut)}let $t;if(g===0)$t=Zr.triangulateShape(V,G);else{let yt=[],Ct=[];for(let Rt=0;Rt<g;Rt++){let Kt=Rt/g,Ut=h*Math.cos(Kt*Math.PI/2),de=p*Math.sin(Kt*Math.PI/2)+y;for(let jt=0,pe=V.length;jt<pe;jt++){let ae=Z(V[jt],q[jt],de);ot(ae.x,ae.y,-Ut),Kt===0&&yt.push(ae)}for(let jt=0,pe=D;jt<pe;jt++){let ae=G[jt];ut=et[jt];let oe=[];for(let J=0,Bt=ae.length;J<Bt;J++){let Zt=Z(ae[J],ut[J],de);ot(Zt.x,Zt.y,-Ut),Kt===0&&oe.push(Zt)}Kt===0&&Ct.push(oe)}}$t=Zr.triangulateShape(yt,Ct)}let ct=$t.length,xt=p+y;for(let yt=0;yt<N;yt++){let Ct=f?Z(L[yt],Xt[yt],xt):L[yt];b?(x.copy(P.normals[0]).multiplyScalar(Ct.x),M.copy(P.binormals[0]).multiplyScalar(Ct.y),T.copy(w[0]).add(x).add(M),ot(T.x,T.y,T.z)):ot(Ct.x,Ct.y,0)}for(let yt=1;yt<=u;yt++)for(let Ct=0;Ct<N;Ct++){let Rt=f?Z(L[Ct],Xt[Ct],xt):L[Ct];b?(x.copy(P.normals[yt]).multiplyScalar(Rt.x),M.copy(P.binormals[yt]).multiplyScalar(Rt.y),T.copy(w[yt]).add(x).add(M),ot(T.x,T.y,T.z)):ot(Rt.x,Rt.y,d/u*yt)}for(let yt=g-1;yt>=0;yt--){let Ct=yt/g,Rt=h*Math.cos(Ct*Math.PI/2),Kt=p*Math.sin(Ct*Math.PI/2)+y;for(let Ut=0,de=V.length;Ut<de;Ut++){let jt=Z(V[Ut],q[Ut],Kt);ot(jt.x,jt.y,d+Rt)}for(let Ut=0,de=G.length;Ut<de;Ut++){let jt=G[Ut];ut=et[Ut];for(let pe=0,ae=jt.length;pe<ae;pe++){let oe=Z(jt[pe],ut[pe],Kt);b?ot(oe.x,oe.y+w[u-1].y,w[u-1].x+Rt):ot(oe.x,oe.y,d+Rt)}}}bt(),kt();function bt(){let yt=r.length/3;if(f){let Ct=0,Rt=N*Ct;for(let Kt=0;Kt<ct;Kt++){let Ut=$t[Kt];ze(Ut[2]+Rt,Ut[1]+Rt,Ut[0]+Rt)}Ct=u+g*2,Rt=N*Ct;for(let Kt=0;Kt<ct;Kt++){let Ut=$t[Kt];ze(Ut[0]+Rt,Ut[1]+Rt,Ut[2]+Rt)}}else{for(let Ct=0;Ct<ct;Ct++){let Rt=$t[Ct];ze(Rt[2],Rt[1],Rt[0])}for(let Ct=0;Ct<ct;Ct++){let Rt=$t[Ct];ze(Rt[0]+N*u,Rt[1]+N*u,Rt[2]+N*u)}}i.addGroup(yt,r.length/3-yt,0)}function kt(){let yt=r.length/3,Ct=0;_t(V,Ct),Ct+=V.length;for(let Rt=0,Kt=G.length;Rt<Kt;Rt++){let Ut=G[Rt];_t(Ut,Ct),Ct+=Ut.length}i.addGroup(yt,r.length/3-yt,1)}function _t(yt,Ct){let Rt=yt.length;for(;--Rt>=0;){let Kt=Rt,Ut=Rt-1;Ut<0&&(Ut=yt.length-1);for(let de=0,jt=u+g*2;de<jt;de++){let pe=N*de,ae=N*(de+1),oe=Ct+Kt+pe,J=Ct+Ut+pe,Bt=Ct+Ut+ae,Zt=Ct+Kt+ae;he(oe,J,Bt,Zt)}}}function ot(yt,Ct,Rt){l.push(yt),l.push(Ct),l.push(Rt)}function ze(yt,Ct,Rt){be(yt),be(Ct),be(Rt);let Kt=r.length/3,Ut=_.generateTopUV(i,r,Kt-3,Kt-2,Kt-1);Ae(Ut[0]),Ae(Ut[1]),Ae(Ut[2])}function he(yt,Ct,Rt,Kt){be(yt),be(Ct),be(Kt),be(Ct),be(Rt),be(Kt);let Ut=r.length/3,de=_.generateSideWallUV(i,r,Ut-6,Ut-3,Ut-2,Ut-1);Ae(de[0]),Ae(de[1]),Ae(de[3]),Ae(de[1]),Ae(de[2]),Ae(de[3])}function be(yt){r.push(l[yt*3+0]),r.push(l[yt*3+1]),r.push(l[yt*3+2])}function Ae(yt){s.push(yt.x),s.push(yt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ny(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Vf[r.type]().fromJSON(r)),new n(i,t.options)}},Ly={generateTopUV:function(n,t,e,i,r){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new Et(s,a),new Et(o,l),new Et(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],f=t[r*3],h=t[r*3+1],p=t[r*3+2],y=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Et(a,1-l),new Et(c,1-d),new Et(f,1-p),new Et(y,1-m)]:[new Et(o,1-l),new Et(u,1-d),new Et(h,1-p),new Et(g,1-m)]}};function Ny(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ul=class n extends el{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ts=class n extends bn{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Ke(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/e,d=new $,f=new Et,h=new $,p=new $,y=new $,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,h.x=m*1,h.y=-g,h.z=m*0,y.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,h.x=m*1,h.y=-g,h.z=m*0,p.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),l.push(h.x,h.y,h.z),y.copy(p)}for(let _=0;_<=e;_++){let w=i+_*u*r,b=Math.sin(w),P=Math.cos(w);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*b,d.y=t[M].y,d.z=t[M].x*P,a.push(d.x,d.y,d.z),f.x=_/e,f.y=M/(t.length-1),o.push(f.x,f.y);let x=l[3*M+0]*b,T=l[3*M+1],O=l[3*M+0]*P;c.push(x,T,O)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let b=w+_*t.length,P=b,M=b+t.length,x=b+t.length+1,T=b+1;s.push(P,M,T),s.push(x,T,M)}this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class n extends bn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=t/o,f=e/l,h=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let w=0;w<c;w++){let b=w*d-s;p.push(b,-_,0),y.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let w=_+c*m,b=_+c*(m+1),P=_+1+c*(m+1),M=_+1+c*m;h.push(w,b,M),h.push(b,P,M)}this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Pr=class n extends bn{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],u=[],d=t,f=(e-t)/r,h=new $,p=new Et;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){let m=s+g/i*a;h.x=d*Math.cos(m),h.y=d*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}d+=f}for(let y=0;y<r;y++){let g=y*(i+1);for(let m=0;m<i;m++){let _=m+g,w=_,b=_+i+1,P=_+i+2,M=_+1;o.push(w,b,M),o.push(b,P,M)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Sn=class n extends bn{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new $,f=new $,h=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let _=[],w=m/i,b=a+w*o,P=t*Math.cos(b),M=Math.sqrt(t*t-P*P),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let O=T/e,L=r+O*s;d.x=-M*Math.cos(L),d.y=P,d.z=M*Math.sin(L),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(O+x,1-w),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let w=u[m][_+1],b=u[m][_],P=u[m+1][_],M=u[m+1][_+1];(m!==0||a>0)&&h.push(w,b,M),(m!==i-1||l<Math.PI)&&h.push(b,P,M)}this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hn=class n extends bn{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=new $,h=new $,p=new $;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let m=0;m<=r;m++){let _=m/r*s;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),c.push(h.x,h.y,h.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(m/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){let m=(r+1)*y+g-1,_=(r+1)*(y-1)+g-1,w=(r+1)*(y-1)+g,b=(r+1)*y+g;l.push(m,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ia(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(h0(r))r.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(h0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function gi(n){let t={};for(let e=0;e<n.length;e++){let i=ia(n[e]);for(let r in i)t[r]=i[r]}return t}function h0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Uy(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var hm={clone:ia,merge:gi},zy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kr=class extends ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zy,this.fragmentShader=Fy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ia(t.uniforms),this.uniformsGroups=Uy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(r.value);break;case"v3":this.uniforms[i].value=new $().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Rn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Pe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new nn().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cu=class extends kr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qn=class extends ar{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ei=class extends ar{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.combine=Eu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uu=class extends ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hu=class extends ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ka(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ms=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fu=class extends Ms{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bf,endingEnd:Bf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Of:s=t,o=2*e-i;break;case Hf:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Of:a=t,l=2*i-e;break;case Hf:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-e)/(r-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,w=(-1-h)*g+(1.5+h)*y+.5*p,b=h*g-h*y;for(let P=0;P!==o;++P)s[P]=m*a[u+P]+_*a[c+P]+w*a[l+P]+b*a[d+P];return s}},du=class extends Ms{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(r-e),d=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*u;return s}},pu=class extends Ms{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},mu=class extends Ms{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-e)/(r-e),y=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*y+a[l+g]*p;return s}let f=o*2,h=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=h*f+p*2,_=d[m],w=d[m+1],b=t*f+p*2,P=u[b],M=u[b+1],x=Oy(i,e,_,P,r);s[p]=fm(x,y,w,M,g)}return s}};function fm(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function By(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function Oy(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=fm(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=By(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Gi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ka(e,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ka(t.times,Array),values:ka(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),Fc(t.settings)&&(i.settings={inTangents:ka(t.settings.inTangents,Array),outTangents:ka(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ho:e=this.InterpolantFactoryMethodDiscrete;break;case $c:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break;case Ff:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return Ff}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;Fc(this.settings)&&(f0(this.settings.inTangents,t),f0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;Fc(this.settings)&&(d0(this.settings.inTangents,t),d0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Vx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hc,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[h+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let h=0;h!==i;++h)e[f+h]=e[d+h]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,Fc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function f0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function d0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=$c;var Ss=class extends Gi{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ho;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends Gi{constructor(t,e,i,r){super(t,e,i,r)}};gu.prototype.ValueTypeName="color";var xu=class extends Gi{constructor(t,e,i,r){super(t,e,i,r)}};xu.prototype.ValueTypeName="number";var yu=class extends Ms{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ii.slerpFlat(s,0,a,c-o,a,c,l);return s}},hl=class extends Gi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new yu(this.times,this.values,this.getValueSize(),t)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Gi{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ho;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var vu=class extends Gi{constructor(t,e,i,r){super(t,e,i,r)}};vu.prototype.ValueTypeName="vector";var _u=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new _u,Mu=class{constructor(t){this.manager=t!==void 0?t:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mu.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Es=class extends qa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zf=new nn,p0=new $,m0=new $,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;p0.setFromMatrixPosition(t.matrixWorld),e.position.copy(p0),m0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(m0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){zf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(zf,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Fa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(zf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bc=new $,Oc=new Ii,Tr=new $,dl=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bc,Oc,Tr),Tr.x===1&&Tr.y===1&&Tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Oc,Tr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Bc,Oc,Tr),Tr.x===1&&Tr.y===1&&Tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Oc,Tr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new $,g0=new Et,x0=new Et,On=class extends dl{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,g0,x0),e.subVectors(x0,g0)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ff*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kf=class extends fl{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},pl=class extends qa{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ml=class extends dl{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zf=class extends fl{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Zf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Da=-90,La=1,Ja=class extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new On(Da,La,t,e);r.layers=this.layers,this.add(r);let s=new On(Da,La,t,e);s.layers=this.layers,this.add(s);let a=new On(Da,La,t,e);a.layers=this.layers,this.add(a);let o=new On(Da,La,t,e);o.layers=this.layers,this.add(o);let l=new On(Da,La,t,e);l.layers=this.layers,this.add(l);let c=new On(Da,La,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Su=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ed="\\[\\]\\.:\\/",Hy=new RegExp("["+Ed+"]","g"),Td="[^"+Ed+"]",Gy="[^"+Ed.replace("\\.","")+"]",Vy=/((?:WC+[\/:])*)/.source.replace("WC",Td),Wy=/(WCOD+)?/.source.replace("WCOD",Gy),Xy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Td),Yy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Td),Ky=new RegExp("^"+Vy+Wy+Xy+Yy+"$"),Zy=["material","materials","bones","map"],qf=class{constructor(t,e,i){let r=i||Tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hy,"")}static parseTrackName(t){let e=Ky.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Zy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Ee("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=qf;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M2=new Float32Array(1);var y0=new nn,gl=class{constructor(t,e,i=0,r=1/0){this.ray=new Wa(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return y0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(y0),this}intersectObject(t,e=!0,i=[]){return Jf(t,this,i,e),i.sort(v0),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Jf(t[r],this,i,e);return i.sort(v0),i}};function v0(n,t){return n.distance-t.distance}function Jf(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Jf(s[a],t,e,!0)}}var Pd=class Pd{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};Pd.prototype.isMatrix2=!0;var $f=Pd;function Ad(n,t,e,i){let r=qy(i);switch(e){case md:return n*t;case Pu:return n*t/r.components*r.byteLength;case ku:return n*t/r.components*r.byteLength;case ws:return n*t*2/r.components*r.byteLength;case Du:return n*t*2/r.components*r.byteLength;case gd:return n*t*3/r.components*r.byteLength;case cr:return n*t*4/r.components*r.byteLength;case Lu:return n*t*4/r.components*r.byteLength;case vl:case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uu:case Fu:return Math.max(n,16)*Math.max(t,8)/4;case Nu:case zu:return Math.max(n,8)*Math.max(t,8)/2;case Bu:case Ou:case Gu:case Vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hu:case bl:case Wu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ku:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $u:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ju:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sh:case ah:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case lh:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case El:case uh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qy(n){switch(n){case ki:case hd:return{byteLength:1,components:1};case to:case fd:case lr:return{byteLength:2,components:1};case Cu:case Iu:return{byteLength:2,components:4};case or:case Ru:case $i:return{byteLength:4,components:1};case dd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nm(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function e1(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],y=d[h];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let y=d[h];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l1=`#ifdef USE_AOMAP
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
#endif`,c1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u1=`#ifdef USE_BATCHING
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
#endif`,h1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m1=`#ifdef USE_IRIDESCENCE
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
#endif`,g1=`#ifdef USE_BUMPMAP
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T1=`#define PI 3.141592653589793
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
} // validated`,A1=`vec3 transformedNormal = objectNormal;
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
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",k1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G1=`#ifdef USE_GRADIENTMAP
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
}`,V1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j1=`PhysicalMaterial material;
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
#endif`,Q1=`uniform sampler2D dfgLUT;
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
}`,tv=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`#ifdef USE_MORPHTARGETS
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
#endif`,yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ev=`#ifdef USE_NORMALMAP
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
#endif`,Tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ov=`float getShadowMask() {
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
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform float backgroundBlurriness;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,l_=`#if DEPTH_PACKING == 3200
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
}`,c_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,__=`#define MATCAP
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
}`,M_=`#define NORMAL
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
}`,S_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,E_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,A_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,R_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:r1,alphamap_pars_fragment:s1,alphatest_fragment:a1,alphatest_pars_fragment:o1,aomap_fragment:l1,aomap_pars_fragment:c1,batching_pars_vertex:u1,batching_vertex:h1,begin_vertex:f1,beginnormal_vertex:d1,bsdfs:p1,iridescence_fragment:m1,bumpmap_pars_fragment:g1,clipping_planes_fragment:x1,clipping_planes_pars_fragment:y1,clipping_planes_pars_vertex:v1,clipping_planes_vertex:_1,color_fragment:M1,color_pars_fragment:S1,color_pars_vertex:b1,color_vertex:E1,common:T1,defaultnormal_vertex:A1,displacementmap_pars_vertex:w1,displacementmap_vertex:R1,emissivemap_fragment:C1,emissivemap_pars_fragment:I1,colorspace_fragment:P1,colorspace_pars_fragment:k1,envmap_fragment:D1,envmap_common_pars_fragment:L1,envmap_pars_fragment:N1,envmap_pars_vertex:U1,envmap_physical_pars_fragment:K1,envmap_vertex:z1,fog_vertex:F1,fog_pars_vertex:B1,fog_fragment:O1,fog_pars_fragment:H1,gradientmap_pars_fragment:G1,lightmap_pars_fragment:V1,lights_lambert_fragment:W1,lights_lambert_pars_fragment:X1,lights_pars_begin:Y1,lights_toon_fragment:Z1,lights_toon_pars_fragment:q1,lights_phong_fragment:J1,lights_phong_pars_fragment:$1,lights_physical_fragment:j1,lights_physical_pars_fragment:Q1,lights_fragment_begin:tv,lights_fragment_maps:ev,lights_fragment_end:nv,lightprobes_pars_fragment:iv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:sv,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:ov,map_fragment:lv,map_pars_fragment:cv,map_particle_fragment:uv,map_particle_pars_fragment:hv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:dv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:xv,morphtarget_vertex:yv,normal_fragment_begin:vv,normal_fragment_maps:_v,normal_pars_fragment:Mv,normal_pars_vertex:Sv,normal_vertex:bv,normalmap_pars_fragment:Ev,clearcoat_normal_fragment_begin:Tv,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:wv,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Iv,premultiplied_alpha_fragment:Pv,project_vertex:kv,dithering_fragment:Dv,dithering_pars_fragment:Lv,roughnessmap_fragment:Nv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:zv,shadowmap_pars_vertex:Fv,shadowmap_vertex:Bv,shadowmask_pars_fragment:Ov,skinbase_vertex:Hv,skinning_pars_vertex:Gv,skinning_vertex:Vv,skinnormal_vertex:Wv,specularmap_fragment:Xv,specularmap_pars_fragment:Yv,tonemapping_fragment:Kv,tonemapping_pars_fragment:Zv,transmission_fragment:qv,transmission_pars_fragment:Jv,uv_pars_fragment:$v,uv_pars_vertex:jv,uv_vertex:Qv,worldpos_vertex:t_,background_vert:e_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:r_,cube_vert:s_,cube_frag:a_,depth_vert:o_,depth_frag:l_,distance_vert:c_,distance_frag:u_,equirect_vert:h_,equirect_frag:f_,linedashed_vert:d_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:x_,meshlambert_frag:y_,meshmatcap_vert:v_,meshmatcap_frag:__,meshnormal_vert:M_,meshnormal_frag:S_,meshphong_vert:b_,meshphong_frag:E_,meshphysical_vert:T_,meshphysical_frag:A_,meshtoon_vert:w_,meshtoon_frag:R_,points_vert:C_,points_frag:I_,shadow_vert:P_,shadow_frag:k_,sprite_vert:D_,sprite_frag:L_},Jt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},Nr={basic:{uniforms:gi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:gi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:gi([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:gi([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:gi([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:gi([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:gi([Jt.points,Jt.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:gi([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:gi([Jt.common,Jt.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:gi([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:gi([Jt.sprite,Jt.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:gi([Jt.common,Jt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:gi([Jt.lights,Jt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Nr.physical={uniforms:gi([Nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var fh={r:0,b:0,g:0},N_=new nn,Um=new Pe;Um.set(-1,0,0,0,1,0,0,0,1);function U_(n,t,e,i,r,s){let a=new Qt(0),o=r===!0?0:1,l,c,u=null,d=0,f=null;function h(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let b=_.backgroundBlurriness>0;w=t.get(w,b)}return w}function p(_){let w=!1,b=h(_);b===null?g(a,o):b&&b.isColor&&(g(b,1),w=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,w){let b=h(w);b&&b.isCubeTexture?(c===void 0&&(c=new se(new Zn(1,1,1),new kr({name:"BackgroundCubeMaterial",uniforms:ia(Nr.backgroundCube.uniforms),vertexShader:Nr.backgroundCube.vertexShader,fragmentShader:Nr.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Um),c.material.toneMapped=$e.getTransfer(b.colorSpace)!==fn,(u!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new se(new In(2,2),new kr({name:"BackgroundMaterial",uniforms:ia(Nr.background.uniforms),vertexShader:Nr.background.vertexShader,fragmentShader:Nr.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=$e.getTransfer(b.colorSpace)!==fn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,w){_.getRGB(fh,bd(n)),e.buffers.color.setClear(fh.r,fh.g,fh.b,w,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:y,dispose:m}}function z_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(G,C,B,D,V){let Z=!1,N=d(G,D,B,C);s!==N&&(s=N,c(s.object)),Z=h(G,D,B,V),Z&&p(G,D,B,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(G,C,B,D),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(G){return n.bindVertexArray(G)}function u(G){return n.deleteVertexArray(G)}function d(G,C,B,D){let V=D.wireframe===!0,Z=i[C.id];Z===void 0&&(Z={},i[C.id]=Z);let N=G.isInstancedMesh===!0?G.id:0,U=Z[N];U===void 0&&(U={},Z[N]=U);let q=U[B.id];q===void 0&&(q={},U[B.id]=q);let et=q[V];return et===void 0&&(et=f(l()),q[V]=et),et}function f(G){let C=[],B=[],D=[];for(let V=0;V<e;V++)C[V]=0,B[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:D,object:G,attributes:{},index:null}}function h(G,C,B,D){let V=s.attributes,Z=C.attributes,N=0,U=B.getAttributes();for(let q in U)if(U[q].location>=0){let ut=V[q],Xt=Z[q];if(Xt===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(Xt=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(Xt=G.instanceColor)),ut===void 0||ut.attribute!==Xt||Xt&&ut.data!==Xt.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function p(G,C,B,D){let V={},Z=C.attributes,N=0,U=B.getAttributes();for(let q in U)if(U[q].location>=0){let ut=Z[q];ut===void 0&&(q==="instanceMatrix"&&G.instanceMatrix&&(ut=G.instanceMatrix),q==="instanceColor"&&G.instanceColor&&(ut=G.instanceColor));let Xt={};Xt.attribute=ut,ut&&ut.data&&(Xt.data=ut.data),V[q]=Xt,N++}s.attributes=V,s.attributesNum=N,s.index=D}function y(){let G=s.newAttributes;for(let C=0,B=G.length;C<B;C++)G[C]=0}function g(G){m(G,0)}function m(G,C){let B=s.newAttributes,D=s.enabledAttributes,V=s.attributeDivisors;B[G]=1,D[G]===0&&(n.enableVertexAttribArray(G),D[G]=1),V[G]!==C&&(n.vertexAttribDivisor(G,C),V[G]=C)}function _(){let G=s.newAttributes,C=s.enabledAttributes;for(let B=0,D=C.length;B<D;B++)C[B]!==G[B]&&(n.disableVertexAttribArray(B),C[B]=0)}function w(G,C,B,D,V,Z,N){N===!0?n.vertexAttribIPointer(G,C,B,V,Z):n.vertexAttribPointer(G,C,B,D,V,Z)}function b(G,C,B,D){y();let V=D.attributes,Z=B.getAttributes(),N=C.defaultAttributeValues;for(let U in Z){let q=Z[U];if(q.location>=0){let et=V[U];if(et===void 0&&(U==="instanceMatrix"&&G.instanceMatrix&&(et=G.instanceMatrix),U==="instanceColor"&&G.instanceColor&&(et=G.instanceColor)),et!==void 0){let ut=et.normalized,Xt=et.itemSize,$t=t.get(et);if($t===void 0)continue;let ct=$t.buffer,xt=$t.type,bt=$t.bytesPerElement,kt=xt===n.INT||xt===n.UNSIGNED_INT||et.gpuType===Ru;if(et.isInterleavedBufferAttribute){let _t=et.data,ot=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ze=et.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)m(q.location+he,_t.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let he=0;he<q.locationSize;he++)g(q.location+he);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let he=0;he<q.locationSize;he++)w(q.location+he,Xt/q.locationSize,xt,ut,ot*bt,(ze+Xt/q.locationSize*he)*bt,kt)}else{if(et.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)m(q.location+_t,et.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let _t=0;_t<q.locationSize;_t++)g(q.location+_t);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let _t=0;_t<q.locationSize;_t++)w(q.location+_t,Xt/q.locationSize,xt,ut,Xt*bt,Xt/q.locationSize*_t*bt,kt)}}else if(N!==void 0){let ut=N[U];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(q.location,ut);break;case 3:n.vertexAttrib3fv(q.location,ut);break;case 4:n.vertexAttrib4fv(q.location,ut);break;default:n.vertexAttrib1fv(q.location,ut)}}}}_()}function P(){O();for(let G in i){let C=i[G];for(let B in C){let D=C[B];for(let V in D){let Z=D[V];for(let N in Z)u(Z[N].object),delete Z[N];delete D[V]}}delete i[G]}}function M(G){if(i[G.id]===void 0)return;let C=i[G.id];for(let B in C){let D=C[B];for(let V in D){let Z=D[V];for(let N in Z)u(Z[N].object),delete Z[N];delete D[V]}}delete i[G.id]}function x(G){for(let C in i){let B=i[C];for(let D in B){let V=B[D];if(V[G.id]===void 0)continue;let Z=V[G.id];for(let N in Z)u(Z[N].object),delete Z[N];delete V[G.id]}}}function T(G){for(let C in i){let B=i[C],D=G.isInstancedMesh===!0?G.id:0,V=B[D];if(V!==void 0){for(let Z in V){let N=V[Z];for(let U in N)u(N[U].object),delete N[U];delete V[Z]}delete B[D],Object.keys(B).length===0&&delete i[C]}}}function O(){L(),a=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function F_(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function B_(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==cr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ki&&x!==$i&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:P,samples:M}}function O_(n){let t=this,e=null,i=0,r=!1,s=!1,a=new sr,o=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||s&&!g)s?u(null):c();else{let _=s?0:i,w=_*4,b=m.clippingState||null;l.value=b,b=u(p,f,w,h);for(let P=0;P!==w;++P)b[P]=e[P];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,h,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=h+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,b=h;w!==y;++w,b+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Rl=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new jo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zn(5,5,5),s=new kr({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Qs});s.uniforms.tEquirect.value=e;let a=new se(r,s),o=e.minFilter;return e.minFilter===es&&(e.minFilter=_i),new Ja(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},pm=256,H_=3,G_=20,zm=256,Fm=16,V_=3,W_=new $,X_=new Qt,no=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ja(1,10,null),this._boxMesh=new se(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=W_}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(X_));let g=new Ja(i,r,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pm,nm(t))}_fromTexture(t,e){t.mapping===ea||t.mapping===Qa?this._setSize(t.image.length===0?pm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=mm(t,!1,!1),i=Math.log2(t)-H_;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ea||t.mapping===Qa?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y_(),this._integrationMaterial=K_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Fm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-V_)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zm*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z_());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function mm(n,t,e){return new Rl(n,{minFilter:es,generateMipmaps:t,type:lr,colorSpace:Go,depthBuffer:e})}function Cl(n,t,e){return new kr({name:n,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:e,side:Jn,blending:Qs,depthTest:!1,depthWrite:!1})}function Y_(){return Cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zm}u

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
	`)}function K_(){return Cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fm}},`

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
	`)}function Z_(){return Cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G_}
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
	`)}function gm(){return Cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xm(){return Cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q_(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){let h=f.mapping;if(h===Tu||h===Au)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Rl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===Tu||h===Au,y=h===ea||h===Qa;if(p||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new no(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new no(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,h){return h===Tu?f.mapping=ea:h===Au&&(f.mapping=Qa),f}function l(f){let h=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function J_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Fo("WebGLRenderer: "+i+" extension not supported."),r}}}function $_(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let y=s.get(p);y&&(t.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,w=g.count>=65535?Zo:Ko,b=new w(Math.ceil(_/3)*6,1),P=b.array;if(y!==null){let x=y.array;m=y.version;for(let T=0,O=0;T<_;T+=3){let L=x[T+0],G=x[T+1],C=x[T+2];P[O++]=L,P[O++]=G,P[O++]=G,P[O++]=C,P[O++]=C,P[O++]=L}}else{m=g.version;for(let x=0,T=0;x<_;x+=3){let O=x+0,L=x+1,G=x+2;P[T++]=O,P[T++]=L,P[T++]=L,P[T++]=G,P[T++]=G,P[T++]=O}}b.version=m;let M=s.get(p);M&&t.remove(M),s.set(p,b)}function f(p){let y=s.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return s.get(p)}function h(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function j_(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*a,h),e.update(f,i,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let y=0;for(let g=0;g<h;g++)y+=f[g];e.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Q_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:Ee("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function tM(n,t,e){let i=new WeakMap,r=new Rn;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let O=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;h===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let b=o.attributes.position.count*w,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*P*4*d),x=new Yo(M,b,P,d);x.type=$i,x.needsUpdate=!0;let T=w*4;for(let L=0;L<d;L++){let G=g[L],C=m[L],B=_[L],D=b*P*4*L;for(let V=0;V<G.count;V++){let Z=V*T;h===!0&&(r.fromBufferAttribute(G,V),M[D+Z+0]=r.x,M[D+Z+1]=r.y,M[D+Z+2]=r.z,M[D+Z+3]=0),p===!0&&(r.fromBufferAttribute(C,V),M[D+Z+4]=r.x,M[D+Z+5]=r.y,M[D+Z+6]=r.z,M[D+Z+7]=0),y===!0&&(r.fromBufferAttribute(B,V),M[D+Z+8]=r.x,M[D+Z+9]=r.y,M[D+Z+10]=r.z,M[D+Z+11]=B.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new Et(b,P)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function eM(n,t,e,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var nM={[rd]:"LINEAR_TONE_MAPPING",[sd]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[xl]:"ACES_FILMIC_TONE_MAPPING",[ld]:"AGX_TONE_MAPPING",[cd]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function iM(n,t,e,i,r,s){let a=new Si(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new bn;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(u,d),h=new ml(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,w=[],b=!1;this.setSize=function(P,M){a.setSize(P,M),o!==null&&o.setSize(P,M),l!==null&&l.setSize(P,M);for(let x=0;x<w.length;x++){let T=w[x];T.setSize&&T.setSize(P,M)}},this.setEffects=function(P){w=P,b=w.length>0&&w[0].isRenderPass===!0;let M=a.width,x=a.height;w.length>0&&o===null&&(o=new Si(M,x,{type:lr,depthBuffer:!1,stencilBuffer:!1}),l=new Si(M,x,{type:lr,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&w.some(O=>O.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new jr(M,x),s===!0&&(c.format=ns,c.type=na)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let O=0;O<w.length;O++){let L=w[O];L.setSize&&L.setSize(M,x),T&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(P,M){if(g||P.toneMapping===Dr&&w.length===0)return!1;if(_=M,M!==null){let x=M.width,T=M.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return b===!1&&P.setRenderTarget(a),m=P.toneMapping,P.toneMapping=Dr,!0},this.hasRenderPass=function(){return b},this.end=function(P,M){P.toneMapping=m,g=!0;let x=a,T=o;for(let O=0;O<w.length;O++){let L=w[O];L.enabled!==!1&&(L.render(P,T,x,M),L.needsSwap!==!1&&(x=T,T=T===o?l:o))}if(p!==P.outputColorSpace||y!==P.toneMapping){p=P.outputColorSpace,y=P.toneMapping,d.defines={},$e.getTransfer(p)===fn&&(d.defines.SRGB_TRANSFER="");let O=nM[y];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,P.setRenderTarget(_),P.render(f,h),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Bm=new Mi,Om=new jr(1,1),Hm=new Qo(1),Gm=new Yo,Vm=new eu,Wm=new jo,ym=[],vm=[],_m=new Float32Array(16),Mm=new Float32Array(9),Sm=new Float32Array(4);function io(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=ym[r];if(s===void 0&&(s=new Float32Array(r),ym[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function $n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function jn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mh(n,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2fv(this.addr,t),jn(e,t)}}function aM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($n(e,t))return;n.uniform3fv(this.addr,t),jn(e,t)}}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4fv(this.addr,t),jn(e,t)}}function lM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),jn(e,t)}else{if($n(e,i))return;Sm.set(i),n.uniformMatrix2fv(this.addr,!1,Sm),jn(e,i)}}function cM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),jn(e,t)}else{if($n(e,i))return;Mm.set(i),n.uniformMatrix3fv(this.addr,!1,Mm),jn(e,i)}}function uM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),jn(e,t)}else{if($n(e,i))return;_m.set(i),n.uniformMatrix4fv(this.addr,!1,_m),jn(e,i)}}function hM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2iv(this.addr,t),jn(e,t)}}function dM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;n.uniform3iv(this.addr,t),jn(e,t)}}function pM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4iv(this.addr,t),jn(e,t)}}function mM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2uiv(this.addr,t),jn(e,t)}}function xM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;n.uniform3uiv(this.addr,t),jn(e,t)}}function yM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4uiv(this.addr,t),jn(e,t)}}function gh(n){return n.version===0&&(n.compareFunction=vd,n.needsUpdate=!0),n}function vM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=gh(Om):s=Bm,e.setTexture2D(t||s,r)}function _M(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Vm,r)}function MM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=gh(Hm):s=Wm,e.setTextureCube(t||s,r)}function SM(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Gm,r)}function bM(n){switch(n){case 5126:return rM;case 35664:return sM;case 35665:return aM;case 35666:return oM;case 35674:return lM;case 35675:return cM;case 35676:return uM;case 5124:case 35670:return hM;case 35667:case 35671:return fM;case 35668:case 35672:return dM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}function EM(n,t){n.uniform1fv(this.addr,t)}function TM(n,t){let e=io(t,this.size,2);n.uniform2fv(this.addr,e)}function AM(n,t){let e=io(t,this.size,3);n.uniform3fv(this.addr,e)}function wM(n,t){let e=io(t,this.size,4);n.uniform4fv(this.addr,e)}function RM(n,t){let e=io(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function CM(n,t){let e=io(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function IM(n,t){let e=io(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function PM(n,t){n.uniform1iv(this.addr,t)}function kM(n,t){n.uniform2iv(this.addr,t)}function DM(n,t){n.uniform3iv(this.addr,t)}function LM(n,t){n.uniform4iv(this.addr,t)}function NM(n,t){n.uniform1uiv(this.addr,t)}function UM(n,t){n.uniform2uiv(this.addr,t)}function zM(n,t){n.uniform3uiv(this.addr,t)}function FM(n,t){n.uniform4uiv(this.addr,t)}function BM(n,t,e){let i=this.cache,r=t.length,s=mh(e,r);$n(i,s)||(n.uniform1iv(this.addr,s),jn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=gh(Om):a=Bm;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function OM(n,t,e){let i=this.cache,r=t.length,s=mh(e,r);$n(i,s)||(n.uniform1iv(this.addr,s),jn(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Vm,s[a])}function HM(n,t,e){let i=this.cache,r=t.length,s=mh(e,r);$n(i,s)||(n.uniform1iv(this.addr,s),jn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=gh(Hm):a=Wm;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function GM(n,t,e){let i=this.cache,r=t.length,s=mh(e,r);$n(i,s)||(n.uniform1iv(this.addr,s),jn(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Gm,s[a])}function VM(n){switch(n){case 5126:return EM;case 35664:return TM;case 35665:return AM;case 35666:return wM;case 35674:return RM;case 35675:return CM;case 35676:return IM;case 5124:case 35670:return PM;case 35667:case 35671:return kM;case 35668:case 35672:return DM;case 35669:case 35673:return LM;case 5125:return NM;case 36294:return UM;case 36295:return zM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return GM}}var Ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bM(e.type)}},Nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=VM(e.type)}},Ud=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},kd=/(\w+)(\])?(\[|\.)?/g;function bm(n,t){n.seq.push(t),n.map[t.id]=t}function WM(n,t,e){let i=n.name,r=i.length;for(kd.lastIndex=0;;){let s=kd.exec(i),a=kd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){bm(e,c===void 0?new Ld(o,n,t):new Nd(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Ud(o),bm(e,d)),e=d}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);WM(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Em(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var XM=37297,YM=0;function KM(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tm=new Pe;function ZM(n){$e._getMatrix(Tm,$e.workingColorSpace,n);let t=`mat3( ${Tm.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(n)){case Vo:return[t,"LinearTransferOETF"];case fn:return[t,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Am(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+KM(n.getShaderSource(t),o)}else return s}function qM(n,t){let e=ZM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var JM={[rd]:"Linear",[sd]:"Reinhard",[ad]:"Cineon",[xl]:"ACESFilmic",[ld]:"AgX",[cd]:"Neutral",[od]:"Custom"};function $M(n,t){let e=JM[t];return e===void 0?(Te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dh=new $;function jM(){$e.getLuminanceCoefficients(dh);let n=dh.x.toFixed(4),t=dh.y.toFixed(4),e=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function tS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function eS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function wl(n){return n!==""}function wm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nS=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(n){return n.replace(nS,iS)}function iS(n,t){let e=Be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zd(e)}var rS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(n){return n.replace(rS,sS)}function sS(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Im(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var aS={[js]:"SHADOWMAP_TYPE_PCF",[$a]:"SHADOWMAP_TYPE_VSM"};function oS(n){return aS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lS={[Qa]:"ENVMAP_MODE_REFRACTION"};function cS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uS={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[G0]:"ENVMAP_BLENDING_ADD"};function hS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":uS[n.combine]||"ENVMAP_BLENDING_NONE"}function fS(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=oS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cS(e),d=hS(e),f=QM(e),h=tS(s),p=r.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(wl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(wl).join(`
`),g.length>0&&(g+=`
`)):(y=[Im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),g=[Im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dr?"#define TONE_MAPPING":"",e.toneMapping!==Dr?Be.tonemapping_pars_fragment:"",e.toneMapping!==Dr?$M("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,qM("linearToOutputTexel",e.outputColorSpace),jM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wl).join(`
`)),a=zd(a),a=wm(a,e),a=Rm(a,e),o=zd(o),o=wm(o,e),o=Rm(o,e),a=Cm(a),o=Cm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,w=m+g+o,b=Em(r,r.VERTEX_SHADER,_),P=Em(r,r.FRAGMENT_SHADER,w);r.attachShader(p,b),r.attachShader(p,P),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(L){if(n.debug.checkShaderErrors){let G=r.getProgramInfoLog(p)||"",C=r.getShaderInfoLog(b)||"",B=r.getShaderInfoLog(P)||"",D=G.trim(),V=C.trim(),Z=B.trim(),N=!0,U=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,b,P);else{let q=Am(r,b,"vertex"),et=Am(r,P,"fragment");Ee("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+q+`
`+et)}else D!==""?Te("WebGLProgram: Program Info Log:",D):(V===""||Z==="")&&(U=!1);U&&(L.diagnostics={runnable:N,programLog:D,vertexShader:{log:V,prefix:y},fragmentShader:{log:Z,prefix:g}})}r.deleteShader(b),r.deleteShader(P),x=new eo(r,p),T=eS(r,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(p,XM)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=YM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=P,this}var dS=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bd(t),e.set(t,i)),i}},Bd=class{constructor(t){this.id=dS++,this.code=t,this.usedTimes=0}};function pS(n){return n===ws||n===bl||n===El}function mS(n,t,e,i,r,s){let a=new Ha,o=new Fd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,O,L,G,C){let B=L.fog,D=G.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||V,Z),U=f[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Te("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let et=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ut=et!==void 0?et.length:0,Xt=0;D.morphAttributes.position!==void 0&&(Xt=1),D.morphAttributes.normal!==void 0&&(Xt=2),D.morphAttributes.color!==void 0&&(Xt=3);let $t,ct,xt,bt;if(U){let Ft=Nr[U];$t=Ft.vertexShader,ct=Ft.fragmentShader}else{$t=x.vertexShader,ct=x.fragmentShader;let Ft=o.getVertexShaderStage(x),cn=o.getFragmentShaderStage(x);o.update(x,Ft,cn),xt=Ft.id,bt=cn.id}let kt=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),ot=G.isInstancedMesh===!0,ze=G.isBatchedMesh===!0,he=!!x.map,be=!!x.matcap,Ae=!!N,yt=Ae&&N.isPMREMTexture===!0,Ct=!!x.aoMap,Rt=!!x.lightMap,Kt=!!x.bumpMap&&x.wireframe===!1,Ut=!!x.normalMap,de=!!x.displacementMap,jt=!!x.emissiveMap,pe=!!x.metalnessMap,ae=!!x.roughnessMap,oe=x.anisotropy>0,J=x.clearcoat>0,Bt=x.diffuseRoughness>0,Zt=x.dispersion>0,Ie=x.retroreflectivity>0,Pt=x.iridescence>0,en=x.sheen>0,le=x.transmission>0,ve=oe&&!!x.anisotropyMap,F=J&&!!x.clearcoatMap,R=J&&!!x.clearcoatNormalMap,st=J&&!!x.clearcoatRoughnessMap,W=Bt&&!!x.diffuseRoughnessMap,tt=Pt&&!!x.iridescenceMap,Tt=Pt&&!!x.iridescenceThicknessMap,Dt=en&&!!x.sheenColorMap,pt=en&&!!x.sheenRoughnessMap,mt=!!x.specularMap,Lt=!!x.specularColorMap,K=!!x.specularIntensityMap,vt=le&&!!x.transmissionMap,dt=le&&!!x.thicknessMap,Ht=!!x.gradientMap,It=!!x.alphaMap,zt=x.alphaTest>0,me=!!x.alphaHash,De=!!x.extensions,wt=Dr;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(wt=n.toneMapping);let ge=yt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Me={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:$t,fragmentShader:ct,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:ze,batchingColor:ze&&G._colorsTexture!==null,instancing:ot,instancingColor:ot&&G.instanceColor!==null,instancingMorph:ot&&G.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:be,envMap:Ae,envMapMode:Ae&&N.mapping,envMapPMREM:yt,envMapMaxLod:yt?ge.length-1:null,envMapSize:yt?ge[0].width:null,aoMap:Ct,lightMap:Rt,bumpMap:Kt,normalMap:Ut,displacementMap:de,emissiveMap:jt,normalMapObjectSpace:Ut&&x.normalMapType===X0,normalMapTangentSpace:Ut&&x.normalMapType===Tl,packedNormalMap:Ut&&x.normalMapType===Tl&&pS(x.normalMap.format),metalnessMap:pe,roughnessMap:ae,anisotropy:oe,anisotropyMap:ve,clearcoat:J,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:st,diffuseRoughness:Bt,diffuseRoughnessMap:W,dispersion:Zt,retroreflection:Ie,iridescence:Pt,iridescenceMap:tt,iridescenceThicknessMap:Tt,sheen:en,sheenColorMap:Dt,sheenRoughnessMap:pt,specularMap:mt,specularColorMap:Lt,specularIntensityMap:K,transmission:le,transmissionMap:vt,thicknessMap:dt,gradientMap:Ht,opaque:x.transparent===!1&&x.blending===ja&&x.alphaToCoverage===!1,alphaMap:It,alphaTest:zt,alphaHash:me,combine:x.combine,mapUv:he&&h(x.map.channel),aoMapUv:Ct&&h(x.aoMap.channel),lightMapUv:Rt&&h(x.lightMap.channel),bumpMapUv:Kt&&h(x.bumpMap.channel),normalMapUv:Ut&&h(x.normalMap.channel),displacementMapUv:de&&h(x.displacementMap.channel),emissiveMapUv:jt&&h(x.emissiveMap.channel),metalnessMapUv:pe&&h(x.metalnessMap.channel),roughnessMapUv:ae&&h(x.roughnessMap.channel),anisotropyMapUv:ve&&h(x.anisotropyMap.channel),clearcoatMapUv:F&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:pt&&h(x.sheenRoughnessMap.channel),specularMapUv:mt&&h(x.specularMap.channel),specularColorMapUv:Lt&&h(x.specularColorMap.channel),specularIntensityMapUv:K&&h(x.specularIntensityMap.channel),transmissionMapUv:vt&&h(x.transmissionMap.channel),thicknessMapUv:dt&&h(x.thicknessMap.channel),alphaMapUv:It&&h(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ut||oe),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!D.attributes.uv&&(he||It),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Xt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:C.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&$e.getTransfer(x.map.colorSpace)===fn,decodeVideoTextureEmissive:jt&&x.emissiveMap.isVideoTexture===!0&&$e.getTransfer(x.emissiveMap.colorSpace)===fn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ci,flipSided:x.side===Jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:De&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&x.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)T.push(O),T.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(g(T,x),m(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=f[x.type],O;if(T){let L=Nr[T];O=hm.clone(L.uniforms)}else O=x.uniforms;return O}function w(x,T){let O=u.get(T);return O!==void 0?++O.usedTimes:(O=new fS(n,T,x,r),c.push(O),u.set(T,O)),O}function b(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:P,programs:c,dispose:M}}function gS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function xS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Pm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function km(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,y,g,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:h,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,h,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let w=o(f,h,p,y,g,m);p.transmission>0?i.push(w):p.transparent===!0?r.push(w):e.push(w)}function c(f,h,p,y,g,m){let _=o(f,h,p,y,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function u(f,h){e.length>1&&e.sort(f||xS),i.length>1&&i.sort(h||Pm),r.length>1&&r.sort(h||Pm)}function d(){for(let f=t,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function yS(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new km,n.set(i,[a])):r>=s.length?(a=new km,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function vS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Qt};break;case"SpotLight":e={position:new $,direction:new $,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function _S(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var MS=0;function SS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function bS(n){let t=new vS,e=_S(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let r=new $,s=new nn,a=new nn;function o(c){let u=0,d=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let h=0,p=0,y=0,g=0,m=0,_=0,w=0,b=0,P=0,M=0,x=0,T=0,O=0,L=0;c.sort(SS);for(let C=0,B=c.length;C<B;C++){let D=c[C],V=D.color,Z=D.intensity,N=D.distance,U=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ws?U=D.shadow.map.texture:U=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=V.r*Z,d+=V.g*Z,f+=V.b*Z;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],Z);L++}else if(D.isSunLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let et=D.shadow,ut=e.get(D);ut.shadowIntensity=et.intensity,ut.shadowBias=et.bias,ut.shadowNormalBias=et.normalBias,ut.shadowRadius=et.radius,ut.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),i.sunShadow[p]=ut,i.sunShadowMap[p]=U;let Xt=et.getViewportCount();for(let $t=0;$t<Xt;$t++)i.sunShadowMatrix[y+$t]=et.getMatrix($t),i.sunShadowCascade[y+$t]=et._cascadeData[$t];y+=Xt,p++}i.sun[h]=q,h++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let et=D.shadow,ut=e.get(D);ut.shadowIntensity=et.intensity,ut.shadowBias=et.bias,ut.shadowNormalBias=et.normalBias,ut.shadowRadius=et.radius,ut.shadowMapSize=et.mapSize,i.directionalShadow[g]=ut,i.directionalShadowMap[g]=U,i.directionalShadowMatrix[g]=D.shadow.matrix,P++}i.directional[g]=q,g++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(V).multiplyScalar(Z),q.distance=N,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[_]=q;let et=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,et.updateMatrices(D),D.castShadow&&O++),i.spotLightMatrix[_]=et.matrix,D.castShadow){let ut=e.get(D);ut.shadowIntensity=et.intensity,ut.shadowBias=et.bias,ut.shadowNormalBias=et.normalBias,ut.shadowRadius=et.radius,ut.shadowMapSize=et.mapSize,i.spotShadow[_]=ut,i.spotShadowMap[_]=U,x++}_++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(V).multiplyScalar(Z),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=q,w++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let et=D.shadow,ut=e.get(D);ut.shadowIntensity=et.intensity,ut.shadowBias=et.bias,ut.shadowNormalBias=et.normalBias,ut.shadowRadius=et.radius,ut.shadowMapSize=et.mapSize,ut.shadowCameraNear=et.camera.near,ut.shadowCameraFar=et.camera.far,i.pointShadow[m]=ut,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=q,m++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(Z),q.groundColor.copy(D.groundColor).multiplyScalar(Z),i.hemi[b]=q,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Jt.LTC_FLOAT_1,i.rectAreaLTC2=Jt.LTC_FLOAT_2):(i.rectAreaLTC1=Jt.LTC_HALF_1,i.rectAreaLTC2=Jt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let G=i.hash;(G.sunLength!==h||G.directionalLength!==g||G.pointLength!==m||G.spotLength!==_||G.rectAreaLength!==w||G.hemiLength!==b||G.numSunShadows!==p||G.numDirectionalShadows!==P||G.numPointShadows!==M||G.numSpotShadows!==x||G.numSpotMaps!==T||G.numLightProbes!==L)&&(i.sun.length=h,i.directional.length=g,i.spot.length=_,i.rectArea.length=w,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-O,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=L,G.sunLength=h,G.directionalLength=g,G.pointLength=m,G.spotLength=_,G.rectAreaLength=w,G.hemiLength=b,G.numSunShadows=p,G.numDirectionalShadows=P,G.numPointShadows=M,G.numSpotShadows=x,G.numSpotMaps=T,G.numLightProbes=L,i.version=MS++)}function l(c,u){let d=0,f=0,h=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),f++}else if(b.isSpotLight){let P=i.spot[p];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let P=i.rectArea[y];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let P=i.point[h];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let P=i.hemi[g];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Dm(n){let t=new bS(n),e=[],i=[],r=[];function s(d){u.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ES(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Dm(n),t.set(r,[o])):s>=a.length?(o=new Dm(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var TS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AS=`uniform sampler2D shadow_pass;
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
}`,wS=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],RS=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Lm=new nn,Al=new $,Dd=new $;function CS(n,t,e){let i=new vs,r=new Et,s=new Et,a=new Rn,o=new uu,l=new hu,c={},u=e.maxTextureSize,d={[As]:Jn,[Jn]:As,[ci]:ci},f=new kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:TS,fragmentShader:AS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new bn;p.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new se(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(M,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===S0&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let O=n.getRenderTarget(),L=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Qs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=M.length;D<V;D++){let Z=M[D],N=Z.shadow;if(N===void 0){Te("WebGLShadowMap:",Z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let U=N.getFrameExtents();r.multiply(U),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/U.x),r.x=s.x*U.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/U.y),r.y=s.y*U.y,N.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=q,N.map===null||B===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===$a){if(Z.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Si(r.x,r.y,{format:ws,type:lr,minFilter:_i,magFilter:_i,generateMipmaps:!1}),N.map.texture.name=Z.name+".shadowMap",N.map.depthTexture=new jr(r.x,r.y,$i),N.map.depthTexture.name=Z.name+".shadowMapDepth",N.map.depthTexture.format=Jr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ni,N.map.depthTexture.magFilter=ni}else Z.isPointLight?(N.map=new Rl(r.x),N.map.depthTexture=new Qo(r.x,or)):(N.map=new Si(r.x,r.y),N.map.depthTexture=new jr(r.x,r.y,or)),N.map.depthTexture.name=Z.name+".shadowMap",N.map.depthTexture.format=Jr,this.type===js?(N.map.depthTexture.compareFunction=q?yd:xd,N.map.depthTexture.minFilter=_i,N.map.depthTexture.magFilter=_i):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ni,N.map.depthTexture.magFilter=ni);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let et=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Z.isPointLight!==!0&&N.updateMatrices(Z,T);let ut=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:T.layers;for(let Xt=0;Xt<et;Xt++){let $t=N.getCamera(Xt);if(Z.isPointLight){let ct=N.camera,xt=N.matrix,bt=Z.distance||ct.far;bt!==ct.far&&(ct.far=bt,ct.updateProjectionMatrix()),Al.setFromMatrixPosition(Z.matrixWorld),ct.position.copy(Al),Dd.copy(ct.position),Dd.add(wS[Xt]),ct.up.copy(RS[Xt]),ct.lookAt(Dd),ct.updateMatrixWorld(),xt.makeTranslation(-Al.x,-Al.y,-Al.z),Lm.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Lm,ct.coordinateSystem,ct.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,Xt),n.clear();else{Xt===0&&(n.setRenderTarget(N.map),n.clear());let ct=N.getViewport(Xt);a.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),C.viewport(a)}i=N.getFrustum(Xt),b(x,T,$t,Z,ut,this.type)}N.isPointLightShadow!==!0&&this.type===$a&&_(N,T),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,L,G)};function _(M,x){let T=t.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Si(r.x,r.y,{format:ws,type:lr}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,T,f,y,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,T,h,y,null)}function w(M,x,T,O){let L=null,G=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)L=G;else if(L=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=L.uuid,B=x.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let V=D[B];V===void 0&&(V=L.clone(),D[B]=V,x.addEventListener("dispose",P)),L=V}if(L.visible=x.visible,L.wireframe=x.wireframe,O===$a?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let C=n.properties.get(L);C.light=T}return L}function b(M,x,T,O,L,G){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&G===$a)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let D=t.update(M),V=M.material;if(Array.isArray(V)){let Z=D.groups;for(let N=0,U=Z.length;N<U;N++){let q=Z[N],et=V[q.materialIndex];if(et&&et.visible){let ut=w(M,et,O,G);M.onBeforeShadow(n,M,x,T,D,ut,q),n.renderBufferDirect(T,null,D,ut,M,q),M.onAfterShadow(n,M,x,T,D,ut,q)}}}else if(V.visible){let Z=w(M,V,O,G);M.onBeforeShadow(n,M,x,T,D,Z,null),n.renderBufferDirect(T,null,D,Z,M,null),M.onAfterShadow(n,M,x,T,D,Z,null)}}let B=M.children;for(let D=0,V=B.length;D<V;D++)b(B[D],x,T,O,L,G)}function P(M){M.target.removeEventListener("dispose",P);for(let T in c){let O=c[T],L=M.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function IS(n,t){function e(){let K=!1,vt=new Rn,dt=null,Ht=new Rn(0,0,0,0);return{setMask:function(It){dt!==It&&!K&&(n.colorMask(It,It,It,It),dt=It)},setLocked:function(It){K=It},setClear:function(It,zt,me,De,wt){wt===!0&&(It*=De,zt*=De,me*=De),vt.set(It,zt,me,De),Ht.equals(vt)===!1&&(n.clearColor(It,zt,me,De),Ht.copy(vt))},reset:function(){K=!1,dt=null,Ht.set(-1,0,0,0)}}}function i(){let K=!1,vt=!1,dt=null,Ht=null,It=null;return{setReversed:function(zt){if(vt!==zt){let me=t.get("EXT_clip_control");zt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),vt=zt;let De=It;It=null,this.setClear(De)}},getReversed:function(){return vt},setTest:function(zt){zt?_t(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(zt){dt!==zt&&!K&&(n.depthMask(zt),dt=zt)},setFunc:function(zt){if(vt&&(zt=em[zt]),Ht!==zt){switch(zt){case Vc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case Xc:n.depthFunc(n.LESS);break;case Ua:n.depthFunc(n.LEQUAL);break;case Yc:n.depthFunc(n.EQUAL);break;case Kc:n.depthFunc(n.GEQUAL);break;case Zc:n.depthFunc(n.GREATER);break;case qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ht=zt}},setLocked:function(zt){K=zt},setClear:function(zt){It!==zt&&(It=zt,vt&&(zt=1-zt),n.clearDepth(zt))},reset:function(){K=!1,dt=null,Ht=null,It=null,vt=!1}}}function r(){let K=!1,vt=null,dt=null,Ht=null,It=null,zt=null,me=null,De=null,wt=null;return{setTest:function(ge){K||(ge?_t(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(ge){vt!==ge&&!K&&(n.stencilMask(ge),vt=ge)},setFunc:function(ge,Me,Ft){(dt!==ge||Ht!==Me||It!==Ft)&&(n.stencilFunc(ge,Me,Ft),dt=ge,Ht=Me,It=Ft)},setOp:function(ge,Me,Ft){(zt!==ge||me!==Me||De!==Ft)&&(n.stencilOp(ge,Me,Ft),zt=ge,me=Me,De=Ft)},setLocked:function(ge){K=ge},setClear:function(ge){wt!==ge&&(n.clearStencil(ge),wt=ge)},reset:function(){K=!1,vt=null,dt=null,Ht=null,It=null,zt=null,me=null,De=null,wt=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],y=null,g=!1,m=null,_=null,w=null,b=null,P=null,M=null,x=null,T=new Qt(0,0,0),O=0,L=!1,G=null,C=null,B=null,D=null,V=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,U=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(q)[1]),N=U>=1):q.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),N=U>=2);let et=null,ut={},Xt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),ct=new Rn().fromArray(Xt),xt=new Rn().fromArray($t);function bt(K,vt,dt,Ht){let It=new Uint8Array(4),zt=n.createTexture();n.bindTexture(K,zt),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<dt;me++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Ht,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(vt+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return zt}let kt={};kt[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(Ua),Kt(!1),Ut(jf),_t(n.CULL_FACE),Ct(Qs);function _t(K){u[K]!==!0&&(n.enable(K),u[K]=!0)}function ot(K){u[K]!==!1&&(n.disable(K),u[K]=!1)}function ze(K,vt){return f[K]!==vt?(n.bindFramebuffer(K,vt),f[K]=vt,K===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),K===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function he(K,vt){let dt=p,Ht=!1;if(K){dt=h.get(vt),dt===void 0&&(dt=[],h.set(vt,dt));let It=K.textures;if(dt.length!==It.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let zt=0,me=It.length;zt<me;zt++)dt[zt]=n.COLOR_ATTACHMENT0+zt;dt.length=It.length,Ht=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,Ht=!0);Ht&&n.drawBuffers(dt)}function be(K){return y!==K?(n.useProgram(K),y=K,!0):!1}let Ae={[ta]:n.FUNC_ADD,[E0]:n.FUNC_SUBTRACT,[T0]:n.FUNC_REVERSE_SUBTRACT};Ae[A0]=n.MIN,Ae[w0]=n.MAX;let yt={[R0]:n.ZERO,[C0]:n.ONE,[I0]:n.SRC_COLOR,[nd]:n.SRC_ALPHA,[U0]:n.SRC_ALPHA_SATURATE,[L0]:n.DST_COLOR,[k0]:n.DST_ALPHA,[P0]:n.ONE_MINUS_SRC_COLOR,[id]:n.ONE_MINUS_SRC_ALPHA,[N0]:n.ONE_MINUS_DST_COLOR,[D0]:n.ONE_MINUS_DST_ALPHA,[z0]:n.CONSTANT_COLOR,[F0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[O0]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(K,vt,dt,Ht,It,zt,me,De,wt,ge){if(K===Qs){g===!0&&(ot(n.BLEND),g=!1);return}if(g===!1&&(_t(n.BLEND),g=!0),K!==b0){if(K!==m||ge!==L){if((_!==ta||P!==ta)&&(n.blendEquation(n.FUNC_ADD),_=ta,P=ta),ge)switch(K){case ja:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qf:n.blendFunc(n.ONE,n.ONE);break;case td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ed:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ee("WebGLState: Invalid blending: ",K);break}else switch(K){case ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case td:Ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:Ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ee("WebGLState: Invalid blending: ",K);break}w=null,b=null,M=null,x=null,T.set(0,0,0),O=0,m=K,L=ge}return}It=It||vt,zt=zt||dt,me=me||Ht,(vt!==_||It!==P)&&(n.blendEquationSeparate(Ae[vt],Ae[It]),_=vt,P=It),(dt!==w||Ht!==b||zt!==M||me!==x)&&(n.blendFuncSeparate(yt[dt],yt[Ht],yt[zt],yt[me]),w=dt,b=Ht,M=zt,x=me),(De.equals(T)===!1||wt!==O)&&(n.blendColor(De.r,De.g,De.b,wt),T.copy(De),O=wt),m=K,L=!1}function Rt(K,vt){K.side===ci?ot(n.CULL_FACE):_t(n.CULL_FACE);let dt=K.side===Jn;vt&&(dt=!dt),Kt(dt),K.blending===ja&&K.transparent===!1?Ct(Qs):Ct(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),s.setMask(K.colorWrite);let Ht=K.stencilWrite;o.setTest(Ht),Ht&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),jt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(K){G!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),G=K)}function Ut(K){K!==_0?(_t(n.CULL_FACE),K!==C&&(K===jf?n.cullFace(n.BACK):K===M0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),C=K}function de(K){K!==B&&(N&&n.lineWidth(K),B=K)}function jt(K,vt,dt){K?(_t(n.POLYGON_OFFSET_FILL),(D!==vt||V!==dt)&&(D=vt,V=dt,a.getReversed()&&(vt=-vt,dt=-dt),n.polygonOffset(vt,dt))):ot(n.POLYGON_OFFSET_FILL)}function pe(K){K?_t(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function ae(K){K===void 0&&(K=n.TEXTURE0+Z-1),et!==K&&(n.activeTexture(K),et=K)}function oe(K,vt,dt){dt===void 0&&(et===null?dt=n.TEXTURE0+Z-1:dt=et);let Ht=ut[dt];Ht===void 0&&(Ht={type:void 0,texture:void 0},ut[dt]=Ht),(Ht.type!==K||Ht.texture!==vt)&&(et!==dt&&(n.activeTexture(dt),et=dt),n.bindTexture(K,vt||kt[K]),Ht.type=K,Ht.texture=vt)}function J(){let K=ut[et];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Bt(){try{n.compressedTexImage2D(...arguments)}catch(K){Ee("WebGLState:",K)}}function Zt(){try{n.compressedTexImage3D(...arguments)}catch(K){Ee("WebGLState:",K)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(K){Ee("WebGLState:",K)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(K){Ee("WebGLState:",K)}}function en(){try{n.compressedTexSubImage2D(...arguments)}catch(K){Ee("WebGLState:",K)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(K){Ee("WebGLState:",K)}}function ve(){try{n.texStorage2D(...arguments)}catch(K){Ee("WebGLState:",K)}}function F(){try{n.texStorage3D(...arguments)}catch(K){Ee("WebGLState:",K)}}function R(){try{n.texImage2D(...arguments)}catch(K){Ee("WebGLState:",K)}}function st(){try{n.texImage3D(...arguments)}catch(K){Ee("WebGLState:",K)}}function W(K){return d[K]!==void 0?d[K]:n.getParameter(K)}function tt(K,vt){d[K]!==vt&&(n.pixelStorei(K,vt),d[K]=vt)}function Tt(K){ct.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),ct.copy(K))}function Dt(K){xt.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),xt.copy(K))}function pt(K,vt){let dt=c.get(vt);dt===void 0&&(dt=new WeakMap,c.set(vt,dt));let Ht=dt.get(K);Ht===void 0&&(Ht=n.getUniformBlockIndex(vt,K.name),n.uniformBlockBinding(vt,Ht,Ht),dt.set(K,Ht))}function mt(K,vt,dt){let It=c.get(vt).get(K);l[It]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,It,dt),l[It]=dt)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},et=null,ut={},f={},l={},h=new WeakMap,p=[],y=null,g=!1,m=null,_=null,w=null,b=null,P=null,M=null,x=null,T=new Qt(0,0,0),O=0,L=!1,G=null,C=null,B=null,D=null,V=null,ct.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:_t,disable:ot,bindFramebuffer:ze,drawBuffers:he,useProgram:be,setBlending:Ct,setMaterial:Rt,setFlipSided:Kt,setCullFace:Ut,setLineWidth:de,setPolygonOffset:jt,setScissorTest:pe,activeTexture:ae,bindTexture:oe,unbindTexture:J,compressedTexImage2D:Bt,compressedTexImage3D:Zt,texImage2D:R,texImage3D:st,pixelStorei:tt,getParameter:W,updateUBOMapping:pt,uniformBlockBinding:mt,texStorage2D:ve,texStorage3D:F,texSubImage2D:Ie,texSubImage3D:Pt,compressedTexSubImage2D:en,compressedTexSubImage3D:le,scissor:Tt,viewport:Dt,reset:Lt}}function PS(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,y=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,R){return g?new OffscreenCanvas(F,R):Wo("canvas")}function _(F,R,st){let W=1,tt=ve(F);if((tt.width>st||tt.height>st)&&(W=st/Math.max(tt.width,tt.height)),W<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Tt=Math.floor(W*tt.width),Dt=Math.floor(W*tt.height);f===void 0&&(f=m(Tt,Dt));let pt=R?m(Tt,Dt):f;return pt.width=Tt,pt.height=Dt,pt.getContext("2d").drawImage(F,0,0,Tt,Dt),Te("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Tt+"x"+Dt+")."),pt}else return"data"in F&&Te("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),F;return F}function w(F){return F.generateMipmaps}function b(F){n.generateMipmap(F)}function P(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(F,R,st,W,tt,Tt=!1){if(F!==null){if(n[F]!==void 0)return n[F];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Dt;W&&(Dt=t.get("EXT_texture_norm16"),Dt||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=R;if(R===n.RED&&(st===n.FLOAT&&(pt=n.R32F),st===n.HALF_FLOAT&&(pt=n.R16F),st===n.UNSIGNED_BYTE&&(pt=n.R8),st===n.UNSIGNED_SHORT&&Dt&&(pt=Dt.R16_EXT),st===n.SHORT&&Dt&&(pt=Dt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.R8UI),st===n.UNSIGNED_SHORT&&(pt=n.R16UI),st===n.UNSIGNED_INT&&(pt=n.R32UI),st===n.BYTE&&(pt=n.R8I),st===n.SHORT&&(pt=n.R16I),st===n.INT&&(pt=n.R32I)),R===n.RG&&(st===n.FLOAT&&(pt=n.RG32F),st===n.HALF_FLOAT&&(pt=n.RG16F),st===n.UNSIGNED_BYTE&&(pt=n.RG8),st===n.UNSIGNED_SHORT&&Dt&&(pt=Dt.RG16_EXT),st===n.SHORT&&Dt&&(pt=Dt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RG8UI),st===n.UNSIGNED_SHORT&&(pt=n.RG16UI),st===n.UNSIGNED_INT&&(pt=n.RG32UI),st===n.BYTE&&(pt=n.RG8I),st===n.SHORT&&(pt=n.RG16I),st===n.INT&&(pt=n.RG32I)),R===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),st===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),st===n.UNSIGNED_INT&&(pt=n.RGB32UI),st===n.BYTE&&(pt=n.RGB8I),st===n.SHORT&&(pt=n.RGB16I),st===n.INT&&(pt=n.RGB32I)),R===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),st===n.UNSIGNED_INT&&(pt=n.RGBA32UI),st===n.BYTE&&(pt=n.RGBA8I),st===n.SHORT&&(pt=n.RGBA16I),st===n.INT&&(pt=n.RGBA32I)),R===n.RGB&&(st===n.UNSIGNED_SHORT&&Dt&&(pt=Dt.RGB16_EXT),st===n.SHORT&&Dt&&(pt=Dt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),R===n.RGBA){let mt=Tt?Vo:$e.getTransfer(tt);st===n.FLOAT&&(pt=n.RGBA32F),st===n.HALF_FLOAT&&(pt=n.RGBA16F),st===n.UNSIGNED_BYTE&&(pt=mt===fn?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Dt&&(pt=Dt.RGBA16_EXT),st===n.SHORT&&Dt&&(pt=Dt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function x(F,R){let st;return F?R===null||R===or||R===na?st=n.DEPTH24_STENCIL8:R===$i?st=n.DEPTH32F_STENCIL8:R===to&&(st=n.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===or||R===na?st=n.DEPTH_COMPONENT24:R===$i?st=n.DEPTH_COMPONENT32F:R===to&&(st=n.DEPTH_COMPONENT16),st}function T(F,R){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==ni&&F.minFilter!==_i?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function O(F){let R=new WeakRef(F);i.get(F).__ref=R,p.add(R),y.register(F,R,R)}function L(F){let R=i.get(F).__ref;R!==void 0&&(p.delete(R),y.unregister(R))}function G(F){B(F.target)}function C(F){D(F.target)}function B(F){F.removeEventListener("dispose",G),L(F),Z(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&d.delete(F)}function D(F){F.removeEventListener("dispose",C),L(F),U(F)}function V(){for(let F of p){let R=F.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):B(R))}p.clear(),d.clear()}function Z(F){let R=i.get(F);if(R.__webglInit===void 0)return;let st=F.source,W=h.get(st);if(W){let tt=W[R.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&N(F),Object.keys(W).length===0&&h.delete(st)}i.remove(F)}function N(F){let R=i.get(F);n.deleteTexture(R.__webglTexture);let st=F.source,W=h.get(st);delete W[R.__cacheKey],a.memory.textures--}function U(F){let R=i.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();let st=F.depthTexture;if(st&&st.renderTarget===F&&B(st),F.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let Tt=0;Tt<R.__webglFramebuffer[tt].length;Tt++)n.deleteFramebuffer(R.__webglFramebuffer[tt][Tt]);else n.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)n.deleteFramebuffer(R.__webglFramebuffer[tt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let W=F.textures;for(let tt=0,Tt=W.length;tt<Tt;tt++){let Dt=i.get(W[tt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),a.memory.textures--),i.remove(W[tt])}i.remove(F)}let q=0;function et(){q=0}function ut(){return q}function Xt(F){q=F}function $t(){let F=q;return F>=r.maxTextures&&Te("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,F}function ct(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function xt(F,R){let st=i.get(F);if(F.isVideoTexture&&en(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&st.__version!==F.version){let W=F.image;if(W===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(st,F,R);return}}else F.isExternalTexture&&(st.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+R)}function bt(F,R){let st=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&st.__version!==F.version){Rt(st,F,R);return}else F.isExternalTexture&&(st.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+R)}function kt(F,R){let st=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&st.__version!==F.version){Rt(st,F,R);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+R)}function _t(F,R){let st=i.get(F);if(F.version>0&&st.__version!==F.version){Kt(st,F,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+R)}let ot={[za]:n.REPEAT,[Ar]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},ze={[ni]:n.NEAREST,[V0]:n.NEAREST_MIPMAP_NEAREST,[yl]:n.NEAREST_MIPMAP_LINEAR,[_i]:n.LINEAR,[wu]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},he={[K0]:n.NEVER,[vd]:n.ALWAYS,[Z0]:n.LESS,[xd]:n.LEQUAL,[q0]:n.EQUAL,[yd]:n.GEQUAL,[J0]:n.GREATER,[$0]:n.NOTEQUAL};function be(F,R){if(R.type===$i&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===_i||R.magFilter===wu||R.magFilter===yl||R.magFilter===es||R.minFilter===_i||R.minFilter===wu||R.minFilter===yl||R.minFilter===es)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,ot[R.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,ot[R.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,ot[R.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,ze[R.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,ze[R.minFilter]),R.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,he[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ni||R.minFilter!==yl&&R.minFilter!==es||R.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ae(F,R){let st=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",G),O(R));let W=R.source,tt=h.get(W);tt===void 0&&(tt={},h.set(W,tt));let Tt=ct(R);if(Tt!==F.__cacheKey){tt[Tt]===void 0&&(tt[Tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,st=!0),tt[Tt].usedTimes++;let Dt=tt[F.__cacheKey];Dt!==void 0&&(tt[F.__cacheKey].usedTimes--,Dt.usedTimes===0&&N(R)),F.__cacheKey=Tt,F.__webglTexture=tt[Tt].texture}return st}function yt(F,R,st){return Math.floor(Math.floor(F/st)/R)}function Ct(F,R,st,W){let Tt=F.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,st,W,R.data);else{Tt.sort((K,vt)=>K.start-vt.start);let Dt=0;for(let K=1;K<Tt.length;K++){let vt=Tt[Dt],dt=Tt[K],Ht=vt.start+vt.count,It=yt(dt.start,R.width,4),zt=yt(vt.start,R.width,4);dt.start<=Ht+1&&It===zt&&yt(dt.start+dt.count-1,R.width,4)===It?vt.count=Math.max(vt.count,dt.start+dt.count-vt.start):(++Dt,Tt[Dt]=dt)}Tt.length=Dt+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let K=0,vt=Tt.length;K<vt;K++){let dt=Tt[K],Ht=Math.floor(dt.start/4),It=Math.ceil(dt.count/4),zt=Ht%R.width,me=Math.floor(Ht/R.width),De=It,wt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(n.UNPACK_SKIP_ROWS,me),e.texSubImage2D(n.TEXTURE_2D,0,zt,me,De,wt,st,W,R.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function Rt(F,R,st){let W=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(W=n.TEXTURE_3D);let tt=Ae(F,R),Tt=R.source;e.bindTexture(W,F.__webglTexture,n.TEXTURE0+st);let Dt=i.get(Tt);if(Tt.version!==Dt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let wt=$e.getPrimaries($e.workingColorSpace),ge=R.colorSpace===is?null:$e.getPrimaries(R.colorSpace),Me=R.colorSpace===is||wt===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let mt=_(R.image,!1,r.maxTextureSize);mt=le(R,mt);let Lt=s.convert(R.format,R.colorSpace),K=s.convert(R.type),vt=M(R.internalFormat,Lt,K,R.normalized,R.colorSpace,R.isVideoTexture);be(W,R);let dt,Ht=R.mipmaps,It=R.isVideoTexture!==!0,zt=Dt.__version===void 0||tt===!0,me=Tt.dataReady,De=T(R,mt);if(R.isDepthTexture)vt=x(R.format===ns,R.type),zt&&(It?e.texStorage2D(n.TEXTURE_2D,1,vt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,vt,mt.width,mt.height,0,Lt,K,null));else if(R.isDataTexture)if(Ht.length>0){It&&zt&&e.texStorage2D(n.TEXTURE_2D,De,vt,Ht[0].width,Ht[0].height);for(let wt=0,ge=Ht.length;wt<ge;wt++)dt=Ht[wt],It?me&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,dt.width,dt.height,Lt,K,dt.data):e.texImage2D(n.TEXTURE_2D,wt,vt,dt.width,dt.height,0,Lt,K,dt.data);R.generateMipmaps=!1}else It?(zt&&e.texStorage2D(n.TEXTURE_2D,De,vt,mt.width,mt.height),me&&Ct(R,mt,Lt,K)):e.texImage2D(n.TEXTURE_2D,0,vt,mt.width,mt.height,0,Lt,K,mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){It&&zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,De,vt,Ht[0].width,Ht[0].height,mt.depth);for(let wt=0,ge=Ht.length;wt<ge;wt++)if(dt=Ht[wt],R.format!==cr)if(Lt!==null)if(It){if(me)if(R.layerUpdates.size>0){let Me=Ad(dt.width,dt.height,R.format,R.type);for(let Ft of R.layerUpdates){let cn=dt.data.subarray(Ft*Me/dt.data.BYTES_PER_ELEMENT,(Ft+1)*Me/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,Ft,dt.width,dt.height,1,Lt,cn)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,dt.width,dt.height,mt.depth,Lt,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,vt,dt.width,dt.height,mt.depth,0,dt.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?me&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,dt.width,dt.height,mt.depth,Lt,K,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,vt,dt.width,dt.height,mt.depth,0,Lt,K,dt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{It&&zt&&e.texStorage2D(n.TEXTURE_2D,De,vt,Ht[0].width,Ht[0].height);for(let wt=0,ge=Ht.length;wt<ge;wt++)dt=Ht[wt],R.format!==cr?Lt!==null?It?me&&e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,dt.width,dt.height,Lt,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,vt,dt.width,dt.height,0,dt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?me&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,dt.width,dt.height,Lt,K,dt.data):e.texImage2D(n.TEXTURE_2D,wt,vt,dt.width,dt.height,0,Lt,K,dt.data)}else if(R.isDataArrayTexture)if(It){if(zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,De,vt,mt.width,mt.height,mt.depth),me)if(R.layerUpdates.size>0){let wt=Ad(mt.width,mt.height,R.format,R.type);for(let ge of R.layerUpdates){let Me=mt.data.subarray(ge*wt/mt.data.BYTES_PER_ELEMENT,(ge+1)*wt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,mt.width,mt.height,1,Lt,K,Me)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Lt,K,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,mt.width,mt.height,mt.depth,0,Lt,K,mt.data);else if(R.isData3DTexture)It?(zt&&e.texStorage3D(n.TEXTURE_3D,De,vt,mt.width,mt.height,mt.depth),me&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Lt,K,mt.data)):e.texImage3D(n.TEXTURE_3D,0,vt,mt.width,mt.height,mt.depth,0,Lt,K,mt.data);else if(R.isFramebufferTexture){if(zt)if(It)e.texStorage2D(n.TEXTURE_2D,De,vt,mt.width,mt.height);else{let wt=mt.width,ge=mt.height;for(let Me=0;Me<De;Me++)e.texImage2D(n.TEXTURE_2D,Me,vt,wt,ge,0,Lt,K,null),wt>>=1,ge>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let wt=n.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),mt.parentNode!==wt){wt.appendChild(mt),d.add(R),wt.onpaint=ge=>{let Me=ge.changedElements;for(let Ft of d)Me.includes(Ft.image)&&(Ft.needsUpdate=!0)},wt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,mt);else{let Me=n.RGBA,Ft=n.RGBA,cn=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,Ft,cn,mt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(It&&zt){let wt=ve(Ht[0]);e.texStorage2D(n.TEXTURE_2D,De,vt,wt.width,wt.height)}for(let wt=0,ge=Ht.length;wt<ge;wt++)dt=Ht[wt],It?me&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Lt,K,dt):e.texImage2D(n.TEXTURE_2D,wt,vt,Lt,K,dt);R.generateMipmaps=!1}else if(It){if(zt){let wt=ve(mt);e.texStorage2D(n.TEXTURE_2D,De,vt,wt.width,wt.height)}me&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,K,mt)}else e.texImage2D(n.TEXTURE_2D,0,vt,Lt,K,mt);w(R)&&R.mipmapsAutoUpdate===!0&&b(W),Dt.__version=Tt.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Kt(F,R,st){if(R.image.length!==6)return;let W=Ae(F,R),tt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+st);let Tt=i.get(tt);if(tt.version!==Tt.__version||W===!0){e.activeTexture(n.TEXTURE0+st);let Dt=$e.getPrimaries($e.workingColorSpace),pt=R.colorSpace===is?null:$e.getPrimaries(R.colorSpace),mt=R.colorSpace===is||Dt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Lt=R.isCompressedTexture||R.image[0].isCompressedTexture,K=R.image[0]&&R.image[0].isDataTexture,vt=[];for(let Ft=0;Ft<6;Ft++)!Lt&&!K?vt[Ft]=_(R.image[Ft],!0,r.maxCubemapSize):vt[Ft]=K?R.image[Ft].image:R.image[Ft],vt[Ft]=le(R,vt[Ft]);let dt=vt[0],Ht=s.convert(R.format,R.colorSpace),It=s.convert(R.type),zt=M(R.internalFormat,Ht,It,R.normalized,R.colorSpace),me=R.isVideoTexture!==!0,De=Tt.__version===void 0||W===!0,wt=tt.dataReady,ge=T(R,dt);be(n.TEXTURE_CUBE_MAP,R);let Me;if(R.isDepthTexture){if(zt=x(R.format===ns,R.type),De)if(me)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,zt,dt.width,dt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,zt,dt.width,dt.height,0,Ht,It,null)}else if(Lt){me&&De&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,zt,dt.width,dt.height);for(let Ft=0;Ft<6;Ft++){Me=vt[Ft].mipmaps;for(let cn=0;cn<Me.length;cn++){let Un=Me[cn];R.format!==cr?Ht!==null?me?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,cn,0,0,Un.width,Un.height,Ht,Un.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,cn,zt,Un.width,Un.height,0,Un.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,cn,0,0,Un.width,Un.height,Ht,It,Un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,cn,zt,Un.width,Un.height,0,Ht,It,Un.data)}}}else{if(Me=R.mipmaps,me&&De){Me.length>0&&ge++;let Ft=ve(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,zt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(K){me?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,vt[Ft].width,vt[Ft].height,Ht,It,vt[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,zt,vt[Ft].width,vt[Ft].height,0,Ht,It,vt[Ft].data);for(let cn=0;cn<Me.length;cn++){let gr=Me[cn].image[Ft].image;me?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,cn+1,0,0,gr.width,gr.height,Ht,It,gr.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,cn+1,zt,gr.width,gr.height,0,Ht,It,gr.data)}}else{me?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Ht,It,vt[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,zt,Ht,It,vt[Ft]);for(let cn=0;cn<Me.length;cn++){let Un=Me[cn];me?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,cn+1,0,0,Ht,It,Un.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,cn+1,zt,Ht,It,Un.image[Ft])}}}w(R)&&R.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Tt.__version=tt.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Ut(F,R,st,W,tt,Tt){let Dt=s.convert(st.format,st.colorSpace),pt=s.convert(st.type),mt=M(st.internalFormat,Dt,pt,st.normalized,st.colorSpace),Lt=i.get(R),K=i.get(st);if(K.__renderTarget=R,!Lt.__hasExternalTextures){let vt=Math.max(1,R.width>>Tt),dt=Math.max(1,R.height>>Tt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Tt,mt,vt,dt,R.depth,0,Dt,pt,null):e.texImage2D(tt,Tt,mt,vt,dt,0,Dt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Pt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,tt,K.__webglTexture,0,Ie(R)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,tt,K.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(F,R,st){if(n.bindRenderbuffer(n.RENDERBUFFER,F),R.depthBuffer){let W=R.depthTexture,tt=W&&W.isDepthTexture?W.type:null,Tt=x(R.stencilBuffer,tt),Dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(R),Tt,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(R),Tt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,F)}else{let W=R.textures;for(let tt=0;tt<W.length;tt++){let Tt=W[tt],Dt=s.convert(Tt.format,Tt.colorSpace),pt=s.convert(Tt.type),mt=M(Tt.internalFormat,Dt,pt,Tt.normalized,Tt.colorSpace);Pt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(R),mt,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(R),mt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,mt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(F,R,st){let W=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(R.depthTexture);tt.__renderTarget=R;let Tt=W?R.depthTexture.image[0]:R.depthTexture.image;(!tt.__webglTexture||Tt.width!==R.width||Tt.height!==R.height)&&(Tt.width=R.width,Tt.height=R.height,R.depthTexture.needsUpdate=!0),W?_t(R.depthTexture,0):xt(R.depthTexture,0);let Dt=tt.__webglTexture,pt=Ie(R),mt=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,Lt=R.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Jr)Pt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,mt,Dt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,mt,Dt,0);else if(R.depthTexture.format===ns)Pt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,mt,Dt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,mt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(F){let R=i.get(F),st=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let W=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),W){let tt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,W.removeEventListener("dispose",tt)};W.addEventListener("dispose",tt),R.__depthDisposeCallback=tt}R.__boundDepthTexture=W}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(st)for(let W=0;W<6;W++)jt(R.__webglFramebuffer[W],F,W);else F.texture.mipmaps.length>0?jt(R.__webglFramebuffer[0],F,0):jt(R.__webglFramebuffer,F,0);else if(st){R.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[W]),R.__webglDepthbuffer[W]===void 0)R.__webglDepthbuffer[W]=n.createRenderbuffer(),de(R.__webglDepthbuffer[W],F,!1);else{let tt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=R.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Tt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),de(R.__webglDepthbuffer,F,!1);else{let tt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(F,R,st){let W=i.get(F);R!==void 0&&Ut(W.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&pe(F)}function oe(F){let R=F.texture,st=i.get(F),W=i.get(R);F.addEventListener("dispose",C),O(F);let tt=F.textures,Tt=F.isWebGLCubeRenderTarget===!0,Dt=tt.length>1;if(Dt||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=R.version,a.memory.textures++),Tt){st.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(R.mipmaps.length>0){st.__webglFramebuffer[pt]=[];for(let mt=0;mt<R.mipmaps.length;mt++)st.__webglFramebuffer[pt][mt]=n.createFramebuffer()}else st.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){st.__webglFramebuffer=[];for(let pt=0;pt<R.mipmaps.length;pt++)st.__webglFramebuffer[pt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let pt=0,mt=tt.length;pt<mt;pt++){let Lt=i.get(tt[pt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&Pt(F)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let pt=0;pt<tt.length;pt++){let mt=tt[pt];st.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let Lt=s.convert(mt.format,mt.colorSpace),K=s.convert(mt.type),vt=M(mt.internalFormat,Lt,K,mt.normalized,mt.colorSpace,F.isXRRenderTarget===!0),dt=Ie(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,vt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,st.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),de(st.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),be(n.TEXTURE_CUBE_MAP,R);for(let pt=0;pt<6;pt++)if(R.mipmaps.length>0)for(let mt=0;mt<R.mipmaps.length;mt++)Ut(st.__webglFramebuffer[pt][mt],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,mt);else Ut(st.__webglFramebuffer[pt],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);w(R)?b(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let pt=0,mt=tt.length;pt<mt;pt++){let Lt=tt[pt],K=i.get(Lt),vt=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(vt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,K.__webglTexture),be(vt,Lt),Ut(st.__webglFramebuffer,F,Lt,n.COLOR_ATTACHMENT0+pt,vt,0),w(Lt)&&b(vt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(pt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,W.__webglTexture),be(pt,R),R.mipmaps.length>0)for(let mt=0;mt<R.mipmaps.length;mt++)Ut(st.__webglFramebuffer[mt],F,R,n.COLOR_ATTACHMENT0,pt,mt);else Ut(st.__webglFramebuffer,F,R,n.COLOR_ATTACHMENT0,pt,0);w(R)?b(pt):R.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&pe(F)}function J(F){let R=F.textures;for(let st=0,W=R.length;st<W;st++){let tt=R[st];if(w(tt)&&tt.mipmapsAutoUpdate===!0){let Tt=P(F),Dt=i.get(tt).__webglTexture;e.bindTexture(Tt,Dt),b(Tt),e.unbindTexture()}}}let Bt=[];function Zt(F){if(F.samples>0){if(Pt(F)===!1){let R=F.textures,st=F.width,W=F.height,tt=n.COLOR_BUFFER_BIT,Tt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(F),pt=R.length>1;if(pt)for(let Lt=0;Lt<R.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Lt=0;Lt<R.length;Lt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let K=i.get(R[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,st,W,0,0,st,W,tt,n.NEAREST),l===!0&&(Bt.length=0,Bt.push(n.COLOR_ATTACHMENT0+Lt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Bt.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Lt=0;Lt<R.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let K=i.get(R[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,K,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let R=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Ie(F){return Math.min(r.maxSamples,F.samples)}function Pt(F){let R=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function en(F){let R=a.render.frame;u.get(F)!==R&&(u.set(F,R),F.update())}function le(F,R){let st=F.colorSpace,W=F.format,tt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||st!==Go&&st!==is&&($e.getTransfer(st)===fn?(W!==cr||tt!==ki)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ee("WebGLTextures: Unsupported texture color space:",st)),R}function ve(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=et,this.getTextureUnits=ut,this.setTextureUnits=Xt,this.setTexture2D=xt,this.setTexture2DArray=bt,this.setTexture3D=kt,this.setTextureCube=_t,this.rebindTextures=ae,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=Pt,this.dispose=V}function kS(n,t){function e(i,r=is){let s,a=$e.getTransfer(r);if(i===ki)return n.UNSIGNED_BYTE;if(i===Cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Iu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hd)return n.BYTE;if(i===fd)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===Ru)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===lr)return n.HALF_FLOAT;if(i===md)return n.ALPHA;if(i===gd)return n.RGB;if(i===cr)return n.RGBA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===Pu)return n.RED;if(i===ku)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===Du)return n.RG_INTEGER;if(i===Lu)return n.RGBA_INTEGER;if(i===vl||i===_l||i===Ml||i===Sl)if(a===fn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===vl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===vl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_l)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nu||i===Uu||i===zu||i===Fu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bu||i===Ou||i===Hu||i===Gu||i===Vu||i===bl||i===Wu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bu||i===Ou)return a===fn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hu)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gu)return s.COMPRESSED_R11_EAC;if(i===Vu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===bl)return s.COMPRESSED_RG11_EAC;if(i===Wu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xu||i===Yu||i===Ku||i===Zu||i===qu||i===Ju||i===$u||i===ju||i===Qu||i===th||i===eh||i===nh||i===ih||i===rh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xu)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yu)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ku)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zu)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qu)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ju)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$u)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ju)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qu)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eh)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nh)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ih)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return a===fn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===ah||i===oh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===sh)return a===fn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lh||i===ch||i===El||i===uh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===lh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var DS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LS=`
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

}`,Od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new tl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new kr({vertexShader:DS,fragmentShader:LS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hd=class extends wr{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,y=typeof XRWebGLBinding<"u",g=new Od,m={},_=e.getContextAttributes(),w=null,b=null,P=[],M=[],x=new Et,T=null,O=null,L=new On;L.viewport=new Rn;let G=new On;G.viewport=new Rn;let C=[L,G],B=new Su,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let xt=P[ct];return xt===void 0&&(xt=new Ga,P[ct]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ct){let xt=P[ct];return xt===void 0&&(xt=new Ga,P[ct]=xt),xt.getGripSpace()},this.getHand=function(ct){let xt=P[ct];return xt===void 0&&(xt=new Ga,P[ct]=xt),xt.getHandSpace()};function Z(ct){let xt=M.indexOf(ct.inputSource);if(xt===-1)return;let bt=P[xt];bt!==void 0&&(bt.update(ct.inputSource,ct.frame,c||a),bt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function N(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",U);for(let ct=0;ct<P.length;ct++){let xt=M[ct];xt!==null&&(M[ct]=null,P[ct].disconnect(xt))}D=null,V=null,g.reset();for(let ct in m)delete m[ct];if(t.setRenderTarget(w),h=null,f=null,d=null,r=null,b=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),O!==null){let ct=O.camera;ct.fov=O.fov,ct.zoom=O.zoom,ct.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){s=ct,i.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,i.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ct){if(r=ct,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",N),r.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,kt=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=_.stencil?ns:Jr,kt=_.stencil?na:or);let ot={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ot),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Si(f.textureWidth,f.textureHeight,{format:cr,type:ki,depthTexture:new jr(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,bt),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Si(h.framebufferWidth,h.framebufferHeight,{format:cr,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),$t.setContext(r),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(ct){for(let xt=0;xt<ct.removed.length;xt++){let bt=ct.removed[xt],kt=M.indexOf(bt);kt>=0&&(M[kt]=null,P[kt].disconnect(bt))}for(let xt=0;xt<ct.added.length;xt++){let bt=ct.added[xt],kt=M.indexOf(bt);if(kt===-1){for(let ot=0;ot<P.length;ot++)if(ot>=M.length){M.push(bt),kt=ot;break}else if(M[ot]===null){M[ot]=bt,kt=ot;break}if(kt===-1)break}let _t=P[kt];_t&&_t.connect(bt)}}function q(ct,xt){xt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(xt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(r===null)return;let xt=ct.near,bt=ct.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),B.near=G.near=L.near=xt,B.far=G.far=L.far=bt,(D!==B.near||V!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,V=B.far),B.layers.mask=ct.layers.mask|6,L.layers.mask=B.layers.mask&-5,G.layers.mask=B.layers.mask&-3;let kt=ct.parent,_t=B.cameras;q(B,kt);for(let ot=0;ot<_t.length;ot++)q(_t[ot],kt);B.projectionMatrix.copy(L.projectionMatrix),B.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&ct.isPerspectiveCamera&&(O={camera:ct,fov:ct.fov,zoom:ct.zoom}),et(ct,B,kt)};function et(ct,xt,bt){bt===null?ct.matrix.copy(xt.matrixWorld):(ct.matrix.copy(bt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(xt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=jc*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(ct){l=ct,f!==null&&(f.fixedFoveation=ct),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(ct){return m[ct]};let ut=null;function Xt(ct,xt){if(u=xt.getViewerPose(c||a),p=xt,u!==null){let bt=u.views;h!==null&&(t.setRenderTargetFramebuffer(b,h.framebuffer),t.setRenderTarget(b));let kt=!1;bt.length!==B.cameras.length&&(B.cameras.length=0,kt=!0);for(let he=0;he<bt.length;he++){let be=bt[he],Ae=null;if(h!==null)Ae=h.getViewport(be);else{let Ct=d.getViewSubImage(f,be);Ae=Ct.viewport,he===0&&(t.setRenderTargetTextures(b,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(b))}let yt=C[he];yt===void 0&&(yt=new On,yt.layers.enable(he),yt.viewport=new Rn,C[he]=yt),yt.matrix.fromArray(be.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(be.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),he===0&&(B.matrix.copy(yt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),kt===!0&&B.cameras.push(yt)}let _t=r.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let he=d.getDepthInformation(bt[0]);he&&he.isValid&&he.texture&&g.init(he,r.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let he=0;he<bt.length;he++){let be=bt[he].camera;if(be){let Ae=m[be];Ae||(Ae=new tl,m[be]=Ae);let yt=d.getCameraImage(be);Ae.sourceTexture=yt}}}}for(let bt=0;bt<P.length;bt++){let kt=M[bt],_t=P[bt];kt!==null&&_t!==void 0&&_t.update(kt,xt,c||a)}ut&&ut(ct,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),p=null}let $t=new Nm;$t.setAnimationLoop(Xt),this.setAnimationLoop=function(ct){ut=ct},this.dispose=function(){}}},NS=new nn,Xm=new Pe;Xm.set(-1,0,0,0,1,0,0,0,1);function US(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,bd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&h(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Jn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Jn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,b=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(NS.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function zS(n,t,e,i){let r={},s={};function a(_,w){let b=w.program;i.uniformBlockBinding(_,b,r[_.id])}function o(_,w){let b=r[_.id];b===void 0&&(p(_),b=l(_),r[_.id]=b,_.addEventListener("dispose",g));let P=w.program;i.updateUBOMapping(_,P);let M=t.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let w=n.createBuffer(),b=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,P),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=r[_.id],b=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,x=b.length;M<x;M++){let T=b[M];if(Array.isArray(T))for(let O=0,L=T.length;O<L;O++)u(T[O],M,O,P);else u(T,M,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,w,b,P){if(f(_,w,b,P)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let O=0;O<x.length;O++){let L=x[O],G=y(L,!0);d(L,_.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function f(_,w,b,P){let M=_.value,x=w+"_"+b;if(Array.isArray(M)){P[x]===void 0&&(P[x]=[]);let T=P[x],O=!1;for(let L=0;L<M.length;L++)h(M[L],T,L)===!0&&(O=!0);return O}return h(M,P,x)}function h(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let P=w[b];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function p(_){let w=_.uniforms,b=0,P=16;for(let x=0,T=w.length;x<T;x++){let O=Array.isArray(w[x])?w[x]:[w[x]];for(let L=0,G=O.length;L<G;L++){let C=O[L],B=Array.isArray(C.value)?C.value:[C.value],D=Array.isArray(w[x])||Array.isArray(C.value),V=b;for(let N=0,U=B.length;N<U;N++){let q=B[N],et=y(q,D),ut=b%P,Xt=ut%et.boundary,$t=ut+Xt;b+=Xt,$t!==0&&P-$t<et.storage&&(b+=P-$t),N===0&&(V=b),b+=et.storage}let Z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new Z((b-V)/Float32Array.BYTES_PER_ELEMENT),C.__offset=V}}let M=b%P;return M>0&&(b+=P-M),_.__size=b,_.__cache={},this}function y(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let w=_.target;w.removeEventListener("dispose",g),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var FS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Lr=null;function BS(){return Lr===null&&(Lr=new Jo(FS,16,16,ws,lr),Lr.name="DFG_LUT",Lr.minFilter=_i,Lr.magFilter=_i,Lr.wrapS=Ar,Lr.wrapT=Ar,Lr.generateMipmaps=!1,Lr.needsUpdate=!0),Lr}var ph=class{constructor(t={}){let{canvas:e=j0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=ki}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=h,g=new Set([Lu,Du,ku]),m=new Set([ki,or,to,na,Cu,Iu]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},P=null,M=null,x=[],T=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,G=!1,C=null,B=null,D=null,V=null;this._outputColorSpace=li;let Z=0,N=0,U=null,q=-1,et=null,ut=new Rn,Xt=new Rn,$t=null,ct=new Qt(0),xt=0,bt=e.width,kt=e.height,_t=1,ot=null,ze=null,he=new Rn(0,0,bt,kt),be=new Rn(0,0,bt,kt),Ae=!1,yt=new vs,Ct=new nu,Rt=!1,Kt=!1,Ut=new nn,de=new $,jt=new Rn,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function oe(){return U===null?_t:1}let J=i;function Bt(I,j){return e.getContext(I,j)}let Zt,Ie,Pt,en,le,ve,F,R,st,W,tt,Tt,Dt,pt,mt,Lt,K,vt,dt,Ht,It,zt,me;try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),J===null){let j="webgl2";if(J=Bt(j,I),J===null)throw Bt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(I){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Ee("WebGLRenderer: "+I.message),I}function De(){Zt=new J_(J),Zt.init(),It=new kS(J,Zt),Ie=new B_(J,Zt,t,It),Pt=new IS(J,Zt),Ie.reversedDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),B=J.createFramebuffer(),D=J.createFramebuffer(),V=J.createFramebuffer(),en=new Q_(J),le=new gS,ve=new PS(J,Zt,Pt,le,Ie,It,en),F=new q_(L),R=new e1(J),zt=new z_(J,R),st=new $_(J,R,en,zt),W=new eM(J,st,R,zt,en),vt=new tM(J,Ie,ve),mt=new O_(le),tt=new mS(L,F,Zt,Ie,zt,mt),Tt=new US(L,le),Dt=new yS,pt=new ES(Zt),K=new U_(L,F,Pt,W,p,l),Lt=new CS(L,W,Ie),me=new zS(J,en,Ie,Pt),dt=new F_(J,Zt,en),Ht=new j_(J,Zt,en),en.programs=tt.programs,L.capabilities=Ie,L.extensions=Zt,L.properties=le,L.renderLists=Dt,L.shadowMap=Lt,L.state=Pt,L.info=en}y!==ki&&(O=new iM(y,e.width,e.height,o,r,s));let wt=new Hd(L,J);this.xr=wt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let I=Zt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Zt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(I){I!==void 0&&(_t=I,this.setSize(bt,kt,!1))},this.getSize=function(I){return I.set(bt,kt)},this.setSize=function(I,j,ht=!0){if(wt.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=I,kt=j,e.width=Math.floor(I*_t),e.height=Math.floor(j*_t),ht===!0&&(e.style.width=I+"px",e.style.height=j+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(bt*_t,kt*_t).floor()},this.setDrawingBufferSize=function(I,j,ht){bt=I,kt=j,_t=ht,e.width=Math.floor(I*ht),e.height=Math.floor(j*ht),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(y===ki){Ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ut)},this.getViewport=function(I){return I.copy(he)},this.setViewport=function(I,j,ht,at){I.isVector4?he.set(I.x,I.y,I.z,I.w):he.set(I,j,ht,at),Pt.viewport(ut.copy(he).multiplyScalar(oe()).round())},this.getScissor=function(I){return I.copy(be)},this.setScissor=function(I,j,ht,at){I.isVector4?be.set(I.x,I.y,I.z,I.w):be.set(I,j,ht,at),Pt.scissor(Xt.copy(be).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(I){Pt.setScissorTest(Ae=I)},this.setOpaqueSort=function(I){ot=I},this.setTransparentSort=function(I){ze=I},this.getClearColor=function(I){return I.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,ht=!0){let at=0;if(I){let lt=!1;if(U!==null){let Gt=U.texture.format;lt=g.has(Gt)}if(lt){let Gt=U.texture.type,ee=m.has(Gt),Vt=K.getClearColor(),qt=K.getClearAlpha(),ce=Vt.r,Re=Vt.g,We=Vt.b;ee?(_[0]=ce,_[1]=Re,_[2]=We,_[3]=qt,J.clearBufferuiv(J.COLOR,0,_)):(w[0]=ce,w[1]=Re,w[2]=We,w[3]=qt,J.clearBufferiv(J.COLOR,0,w))}else at|=J.COLOR_BUFFER_BIT}j&&(at|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(at|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&J.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),K.dispose(),Dt.dispose(),pt.dispose(),ve.dispose(),le.dispose(),F.dispose(),W.dispose(),st.dispose(),zt.dispose(),me.dispose(),tt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",ic),wt.removeEventListener("sessionend",rc),xr.stop()};function ge(I){I.preventDefault(),Xo("WebGLRenderer: Context Lost."),G=!0}function Me(){Xo("WebGLRenderer: Context Restored."),G=!1;let I=en.autoReset,j=Lt.enabled,ht=Lt.autoUpdate,at=Lt.needsUpdate,lt=Lt.type;De(),en.autoReset=I,Lt.enabled=j,Lt.autoUpdate=ht,Lt.needsUpdate=at,Lt.type=lt}function Ft(I){Ee("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function cn(I){let j=I.target;j.removeEventListener("dispose",cn),Un(j)}function Un(I){gr(I),le.remove(I)}function gr(I){let j=le.get(I).programs;j!==void 0&&(j.forEach(function(ht){tt.releaseProgram(ht)}),I.isShaderMaterial&&tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ht,at,lt,Gt){j===null&&(j=pe);let ee=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Vt=So(I,j,ht,at,lt);Pt.setMaterial(at,ee);let qt=ht.index,ce=1;if(at.wireframe===!0){if(qt=st.getWireframeAttribute(ht),qt===void 0)return;ce=2}let Re=ht.drawRange,We=ht.attributes.position,ie=Re.start*ce,Xe=(Re.start+Re.count)*ce;Gt!==null&&(ie=Math.max(ie,Gt.start*ce),Xe=Math.min(Xe,(Gt.start+Gt.count)*ce)),qt!==null?(ie=Math.max(ie,0),Xe=Math.min(Xe,qt.count)):We!=null&&(ie=Math.max(ie,0),Xe=Math.min(Xe,We.count));let zn=Xe-ie;if(zn<0||zn===1/0)return;zt.setup(lt,at,Vt,ht,qt);let mn,Je=dt;if(qt!==null&&(mn=R.get(qt),Je=Ht,Je.setIndex(mn)),lt.isMesh)at.wireframe===!0?(Pt.setLineWidth(at.wireframeLinewidth*oe()),Je.setMode(J.LINES)):Je.setMode(J.TRIANGLES);else if(lt.isLine){let Qn=at.linewidth;Qn===void 0&&(Qn=1),Pt.setLineWidth(Qn*oe()),lt.isLineSegments?Je.setMode(J.LINES):lt.isLineLoop?Je.setMode(J.LINE_LOOP):Je.setMode(J.LINE_STRIP)}else lt.isPoints?Je.setMode(J.POINTS):lt.isSprite&&Je.setMode(J.TRIANGLES);if(lt.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Je.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Qn=lt._multiDrawStarts,re=lt._multiDrawCounts,oi=lt._multiDrawCount,an=qt?R.get(qt).bytesPerElement:1,yr=le.get(at).currentProgram.getUniforms();for(let Xn=0;Xn<oi;Xn++)yr.setValue(J,"_gl_DrawID",Xn),Je.render(Qn[Xn]/an,re[Xn])}else if(lt.isInstancedMesh)Je.renderInstances(ie,zn,lt.count);else if(ht.isInstancedBufferGeometry){let Qn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,re=Math.min(ht.instanceCount,Qn);Je.renderInstances(ie,zn,re)}else Je.render(ie,zn)};function nc(I,j,ht,at){C!==null&&I.isNodeMaterial&&C.setObject(at,I),Rt===!0&&mt.setState(I,ht,!1),I.transparent===!0&&I.side===ci&&I.forceSinglePass===!1?(I.side=Jn,I.needsUpdate=!0,Hs(I,j,at),I.side=As,I.needsUpdate=!0,Hs(I,j,at),I.side=ci):Hs(I,j,at)}this.compile=function(I,j,ht=null){ht===null&&(ht=I),C!==null&&C.renderStart(I,j,ht),M=pt.get(ht),M.init(j),T.push(M),ht.traverseVisible(function(lt){lt.isLight&&lt.layers.test(j.layers)&&(M.pushLight(lt),lt.castShadow&&M.pushShadow(lt))}),I!==ht&&I.traverseVisible(function(lt){lt.isLight&&lt.layers.test(j.layers)&&(M.pushLight(lt),lt.castShadow&&M.pushShadow(lt))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),Kt=this.localClippingEnabled,Rt=mt.init(this.clippingPlanes,Kt),Rt===!0&&mt.setGlobalState(this.clippingPlanes,j),C!==null&&Lt.render(M.state.shadowsArray,ht,j);let at=new Set;return I.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Gt=lt.material;if(Gt)if(Array.isArray(Gt))for(let ee=0;ee<Gt.length;ee++){let Vt=Gt[ee];nc(Vt,ht,j,lt),at.add(Vt)}else nc(Gt,ht,j,lt),at.add(Gt)}),M=T.pop(),C!==null&&C.renderEnd(),at},this.compileAsync=function(I,j,ht=null){let at=this.compile(I,j,ht);return new Promise(lt=>{function Gt(){if(at.forEach(function(ee){let qt=le.get(ee).currentProgram;(qt===void 0||qt.isReady())&&at.delete(ee)}),at.size===0){lt(I);return}setTimeout(Gt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let _o=null;function ef(I){_o&&_o(I)}function ic(){xr.stop()}function rc(){xr.start()}let xr=new Nm;xr.setAnimationLoop(ef),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(I){_o=I,wt.setAnimationLoop(I),I===null?xr.stop():xr.start()},wt.addEventListener("sessionstart",ic),wt.addEventListener("sessionend",rc),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){Ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;C!==null&&C.renderStart(I,j);let ht=wt.enabled===!0&&wt.isPresenting===!0,at=O!==null&&(U===null||ht)&&O.begin(L,U);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(j),j=wt.getCamera()),I.isScene===!0&&I.onBeforeRender(L,I,j,U),M=pt.get(I,T.length),M.init(j),M.state.textureUnits=ve.getTextureUnits(),T.push(M),Ut.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Ct.setFromArrayCamera(j):yt.setFromProjectionMatrix(Ut,qi,j.reversedDepth),Kt=this.localClippingEnabled,Rt=mt.init(this.clippingPlanes,Kt),P=Dt.get(I,x.length),P.init(),x.push(P),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let ee=L.xr.getDepthSensingMesh();ee!==null&&Mo(ee,j,-1/0,L.sortObjects)}Mo(I,j,0,L.sortObjects),P.finish(),C!==null&&C.updateLights(M.state.lightsArray),L.sortObjects===!0&&P.sort(ot,ze),ae=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,ae&&K.addToRenderList(P,I),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&mt.beginShadows();let lt=M.state.shadowsArray;if(Lt.render(lt,I,j),Rt===!0&&mt.endShadows(),(at&&O.hasRenderPass())===!1){let ee=P.opaque,Vt=P.transmissive;if(M.setupLights(),j.isArrayCamera){let qt=j.cameras;if(Vt.length>0)for(let ce=0,Re=qt.length;ce<Re;ce++){let We=qt[ce];yi(ee,Vt,I,We)}ae&&K.render(I);for(let ce=0,Re=qt.length;ce<Re;ce++){let We=qt[ce];sc(P,I,We,We.viewport)}}else Vt.length>0&&yi(ee,Vt,I,j),ae&&K.render(I),sc(P,I,j)}U!==null&&N===0&&(ve.updateMultisampleRenderTarget(U),ve.updateRenderTargetMipmap(U)),at&&O.end(L),I.isScene===!0&&I.onAfterRender(L,I,j),zt.resetDefaultState(),q=-1,et=null,T.pop(),T.length>0?(M=T[T.length-1],ve.setTextureUnits(M.state.textureUnits),Rt===!0&&mt.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,C!==null&&C.renderEnd()};function Mo(I,j,ht,at){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ht=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let ee=j.isArrayCamera?Ct:yt;if(!I.frustumCulled||I.intersectsFrustum(ee)){at&&jt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ut);let Vt=W.update(I),qt=I.material;qt.visible&&P.push(I,Vt,qt,ht,jt.z,null,j)}}else if(I.isMesh||I.isLine||I.isPoints){let ee=j.isArrayCamera?Ct:yt;if(!I.frustumCulled||I.intersectsFrustum(ee)){let Vt=W.update(I),qt=I.material;if(at&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),jt.copy(I.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),jt.copy(Vt.boundingSphere.center)),jt.applyMatrix4(I.matrixWorld).applyMatrix4(Ut)),Array.isArray(qt)){let ce=Vt.groups;for(let Re=0,We=ce.length;Re<We;Re++){let ie=ce[Re],Xe=qt[ie.materialIndex];Xe&&Xe.visible&&P.push(I,Vt,Xe,ht,jt.z,ie,j)}}else qt.visible&&P.push(I,Vt,qt,ht,jt.z,null,j)}}}let Gt=I.children;for(let ee=0,Vt=Gt.length;ee<Vt;ee++)Mo(Gt[ee],j,ht,at)}function sc(I,j,ht,at){let{opaque:lt,transmissive:Gt,transparent:ee}=I;M.setupLightsView(ht),Rt===!0&&mt.setGlobalState(L.clippingPlanes,ht),at&&Pt.viewport(ut.copy(at)),lt.length>0&&fe(lt,j,ht),Gt.length>0&&fe(Gt,j,ht),ee.length>0&&fe(ee,j,ht),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function yi(I,j,ht,at){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[at.id]===void 0){let ie=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[at.id]=new Si(1,1,{generateMipmaps:!0,type:ie?lr:ki,minFilter:es,samples:Math.max(4,Ie.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let Gt=M.state.transmissionRenderTarget[at.id],ee=at.viewport||ut;Gt.setSize(ee.z*L.transmissionResolutionScale,ee.w*L.transmissionResolutionScale);let Vt=L.getRenderTarget(),qt=L.getActiveCubeFace(),ce=L.getActiveMipmapLevel();L.setRenderTarget(Gt),L.getClearColor(ct),xt=L.getClearAlpha(),xt<1&&L.setClearColor(16777215,.5),L.clear(),ae&&K.render(ht);let Re=L.toneMapping;L.toneMapping=Dr;let We=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),M.setupLightsView(at),Rt===!0&&mt.setGlobalState(L.clippingPlanes,at),fe(I,ht,at),ve.updateMultisampleRenderTarget(Gt),ve.updateRenderTargetMipmap(Gt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Xe=0,zn=j.length;Xe<zn;Xe++){let mn=j[Xe],{object:Je,geometry:Qn,material:re,group:oi}=mn;if(re.side===ci&&Je.layers.test(at.layers)){let an=re.side;re.side=Jn,re.needsUpdate=!0,nf(Je,ht,at,Qn,re,oi),re.side=an,re.needsUpdate=!0,ie=!0}}ie===!0&&(ve.updateMultisampleRenderTarget(Gt),ve.updateRenderTargetMipmap(Gt))}L.setRenderTarget(Vt,qt,ce),L.setClearColor(ct,xt),We!==void 0&&(at.viewport=We),L.toneMapping=Re}function fe(I,j,ht){let at=j.isScene===!0?j.overrideMaterial:null;for(let lt=0,Gt=I.length;lt<Gt;lt++){let ee=I[lt],{object:Vt,geometry:qt,group:ce}=ee,Re=ee.material;Re.allowOverride===!0&&at!==null&&(Re=at),Vt.layers.test(ht.layers)&&nf(Vt,j,ht,qt,Re,ce)}}function nf(I,j,ht,at,lt,Gt){C!==null&&lt.isNodeMaterial&&C.setObject(I,lt),I.onBeforeRender(L,j,ht,at,lt,Gt),I.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),lt.onBeforeRender(L,j,ht,at,I,Gt),lt.transparent===!0&&lt.side===ci&&lt.forceSinglePass===!1?(lt.side=Jn,lt.needsUpdate=!0,L.renderBufferDirect(ht,j,at,lt,I,Gt),lt.side=As,lt.needsUpdate=!0,L.renderBufferDirect(ht,j,at,lt,I,Gt),lt.side=ci):L.renderBufferDirect(ht,j,at,lt,I,Gt),I.onAfterRender(L,j,ht,at,lt,Gt)}function ac(I){let j=0;for(let ht of I)ht.texture!==null&&j++;return j}function Hs(I,j,ht){j.isScene!==!0&&(j=pe);let at=le.get(I),lt=M.state.lights,Gt=M.state.shadowsArray,ee=lt.state.version,Vt=tt.getParameters(I,lt.state,Gt,j,ht,M.state.lightProbeGridArray),qt=tt.getProgramCacheKey(Vt),ce=at.programs;at.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,at.fog=j.fog;let Re=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;at.envMap=F.get(I.envMap||at.environment,Re),at.envMapRotation=at.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,ce===void 0&&(I.addEventListener("dispose",cn),ce=new Map,at.programs=ce,at.programVariants=new Map);let We=ce.get(qt);if(We!==void 0){if(at.currentProgram===We&&at.lightsStateVersion===ee)return lc(I,Vt),We}else Vt.uniforms=tt.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,ht,Vt),I.onBeforeCompile(Vt,L),We=tt.acquireProgram(Vt,qt),ce.set(qt,We),at.uniforms=Vt.uniforms;let ie=at.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ie.clippingPlanes=mt.uniform),lc(I,Vt),at.needsLights=fa(I),at.lightsStateVersion=ee,at.needsLights&&(ie.ambientLightColor.value=lt.state.ambient,ie.lightProbe.value=lt.state.probe,ie.sunLights.value=lt.state.sun,ie.sunLightShadows.value=lt.state.sunShadow,ie.directionalLights.value=lt.state.directional,ie.directionalLightShadows.value=lt.state.directionalShadow,ie.spotLights.value=lt.state.spot,ie.spotLightShadows.value=lt.state.spotShadow,ie.rectAreaLights.value=lt.state.rectArea,ie.ltc_1.value=lt.state.rectAreaLTC1,ie.ltc_2.value=lt.state.rectAreaLTC2,ie.pointLights.value=lt.state.point,ie.pointLightShadows.value=lt.state.pointShadow,ie.hemisphereLights.value=lt.state.hemi,ie.sunShadowMatrix.value=lt.state.sunShadowMatrix,ie.sunShadowCascade.value=lt.state.sunShadowCascade,ie.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,ie.spotLightMatrix.value=lt.state.spotLightMatrix,ie.spotLightMap.value=lt.state.spotLightMap,ie.pointShadowMatrix.value=lt.state.pointShadowMatrix),at.numLightProbeGrids=ac(M.state.lightProbeGridArray),at.currentProgram=We,at.uniformsList=null,We}function rf(I,j,ht,at,lt){let Gt=le.get(I),ee=Gt.currentProgram.id+","+at+","+lt,Vt=Gt.programVariants.get(ee);return Vt===void 0?(Vt=Hs(I,j,ht),Gt.programVariants.set(ee,Vt)):(Gt.currentProgram=Vt,Gt.uniformsList=null,Gt.outputColorSpace=at,Gt.toneMapping=lt),Vt}function oc(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=eo.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function lc(I,j){let ht=le.get(I);ht.outputColorSpace=j.outputColorSpace,ht.batching=j.batching,ht.batchingColor=j.batchingColor,ht.instancing=j.instancing,ht.instancingColor=j.instancingColor,ht.instancingMorph=j.instancingMorph,ht.skinning=j.skinning,ht.morphTargets=j.morphTargets,ht.morphNormals=j.morphNormals,ht.morphColors=j.morphColors,ht.morphTargetsCount=j.morphTargetsCount,ht.numClippingPlanes=j.numClippingPlanes,ht.numIntersection=j.numClipIntersection,ht.vertexAlphas=j.vertexAlphas,ht.vertexTangents=j.vertexTangents,ht.toneMapping=j.toneMapping}function So(I,j,ht,at,lt){j.isScene!==!0&&(j=pe),ve.resetTextureUnits();let Gt=j.fog,ee=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?j.environment:null,Vt=U===null?L.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:$e.workingColorSpace,qt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ce=F.get(at.envMap||ee,qt),Re=at.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,We=!!ht.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ie=!!ht.morphAttributes.position,Xe=!!ht.morphAttributes.normal,zn=!!ht.morphAttributes.color,mn=Dr;at.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(mn=L.toneMapping);let Je=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Qn=Je!==void 0?Je.length:0,re=le.get(at),oi=M.state.lights;if(Rt===!0&&(Kt===!0||I!==et)){let xe=I===et&&at.id===q;mt.setState(at,I,xe)}let an=!1,yr=!1;at.version===re.__version?re.needsLights&&re.lightsStateVersion!==oi.state.version||lt.isBatchedMesh&&re.batching===!1||!lt.isBatchedMesh&&re.batching===!0||lt.isBatchedMesh&&re.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&re.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&re.instancing===!1||!lt.isInstancedMesh&&re.instancing===!0||lt.isSkinnedMesh&&re.skinning===!1||!lt.isSkinnedMesh&&re.skinning===!0||lt.isInstancedMesh&&re.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&re.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&re.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&re.instancingMorph===!1&&lt.morphTexture!==null||re.envMap!==ce||at.fog===!0&&re.fog!==Gt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==mt.numPlanes||re.numIntersection!==mt.numIntersection)||re.vertexAlphas!==Re||re.vertexTangents!==We||re.morphTargets!==ie||re.morphNormals!==Xe||re.morphColors!==zn||re.morphTargetsCount!==Qn||re.numLightProbeGrids!==ac(M.state.lightProbeGridArray)?an=!0:(re.outputColorSpace!==Vt||re.toneMapping!==mn)&&(yr=!0):(an=!0,re.__version=at.version);let Xn=re.currentProgram;(an===!0||yr===!0)&&(Xn=yr===!0?rf(at,j,lt,Vt,mn):Hs(at,j,lt),C&&at.isNodeMaterial&&C.onUpdateProgram(at,Xn,re));let da=!1,vr=!1,_r=!1,Ye=Xn.getUniforms(),Mn=re.uniforms;if(Pt.useProgram(Xn.program)&&(da=!0,vr=!0,_r=!0),at.id!==q&&(q=at.id,vr=!0),da||et!==I){Pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ye.setValue(J,"projectionMatrix",I.projectionMatrix),Ye.setValue(J,"viewMatrix",I.matrixWorldInverse);let ln=Ye.map.cameraPosition;ln!==void 0&&ln.setValue(J,de.setFromMatrixPosition(I.matrixWorld)),Ie.logarithmicDepthBuffer&&Ye.setValue(J,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ye.setValue(J,"isOrthographic",I.isOrthographicCamera===!0),et!==I&&(et=I,vr=!0,_r=!0)}if(re.needsLights&&(oi.state.sunShadowMap.length>0&&Ye.setValue(J,"sunShadowMap",oi.state.sunShadowMap,ve),oi.state.directionalShadowMap.length>0&&Ye.setValue(J,"directionalShadowMap",oi.state.directionalShadowMap,ve),oi.state.spotShadowMap.length>0&&Ye.setValue(J,"spotShadowMap",oi.state.spotShadowMap,ve),oi.state.pointShadowMap.length>0&&Ye.setValue(J,"pointShadowMap",oi.state.pointShadowMap,ve)),lt.isSkinnedMesh){Ye.setOptional(J,lt,"bindMatrix"),Ye.setOptional(J,lt,"bindMatrixInverse");let xe=lt.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),Ye.setValue(J,"boneTexture",xe.boneTexture,ve))}lt.isBatchedMesh&&(Ye.setOptional(J,lt,"batchingTexture"),Ye.setValue(J,"batchingTexture",lt._matricesTexture,ve),Ye.setOptional(J,lt,"batchingIdTexture"),Ye.setValue(J,"batchingIdTexture",lt._indirectTexture,ve),Ye.setOptional(J,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Ye.setValue(J,"batchingColorTexture",lt._colorsTexture,ve));let zi=ht.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&vt.update(lt,ht,Xn),(vr||re.receiveShadow!==lt.receiveShadow)&&(re.receiveShadow=lt.receiveShadow,Ye.setValue(J,"receiveShadow",lt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&j.environment!==null&&(Mn.envMapIntensity.value=j.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=BS()),vr){if(Ye.setValue(J,"toneMappingExposure",L.toneMappingExposure),re.needsLights&&ha(Mn,_r),Gt&&at.fog===!0&&Tt.refreshFogUniforms(Mn,Gt),Tt.refreshMaterialUniforms(Mn,at,_t,kt,M.state.transmissionRenderTarget[I.id]),re.needsLights&&re.numLightProbeGrids>0){let xe=b,ln=0;for(let Yn of M.state.lightProbeGridArray)Yn.texture!==null&&(xe.textures[ln]=Yn.texture,xe.min[ln]=Yn.boundingBox.min,xe.max[ln]=Yn.boundingBox.max,xe.resolution[ln]=Yn.resolution,ln++);for(let Yn in xe)xe[Yn].length=ln;Mn.probesSH.value=xe.textures,Mn.probesMin.value=xe.min,Mn.probesMax.value=xe.max,Mn.probesResolution.value=xe.resolution}eo.upload(J,oc(re),Mn,ve)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(eo.upload(J,oc(re),Mn,ve),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ye.setValue(J,"center",lt.center),Ye.setValue(J,"modelViewMatrix",lt.modelViewMatrix),Ye.setValue(J,"normalMatrix",lt.normalMatrix),Ye.setValue(J,"modelMatrix",lt.matrixWorld),at.uniformsGroups!==void 0){let xe=at.uniformsGroups;for(let ln=0,Yn=xe.length;ln<Yn;ln++){let pa=xe[ln];me.update(pa,Xn),me.bind(pa,Xn)}}return Xn}function ha(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.sunLights.needsUpdate=j,I.sunLightShadows.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function fa(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,j,ht){let at=le.get(I);at.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),le.get(I.texture).__webglTexture=j,le.get(I.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ht,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let ht=le.get(I);ht.__webglFramebuffer=j,ht.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ht=0){U=I,Z=j,N=ht;let at=null,lt=!1,Gt=!1;if(I){let Vt=le.get(I);if(Vt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(J.FRAMEBUFFER,Vt.__webglFramebuffer),ut.copy(I.viewport),Xt.copy(I.scissor),$t=I.scissorTest,Pt.viewport(ut),Pt.scissor(Xt),Pt.setScissorTest($t),q=-1;return}else if(Vt.__webglFramebuffer===void 0)ve.setupRenderTarget(I);else if(Vt.__hasExternalTextures)ve.rebindTextures(I,le.get(I.texture).__webglTexture,le.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Re=I.depthTexture;if(Vt.__boundDepthTexture!==Re){if(Re!==null&&le.has(Re)&&(I.width!==Re.image.width||I.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(I)}}let qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Gt=!0);let ce=le.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ce[j])?at=ce[j][ht]:at=ce[j],lt=!0):I.samples>0&&ve.useMultisampledRTT(I)===!1?at=le.get(I).__webglMultisampledFramebuffer:Array.isArray(ce)?at=ce[ht]:at=ce,ut.copy(I.viewport),Xt.copy(I.scissor),$t=I.scissorTest}else ut.copy(he).multiplyScalar(_t).floor(),Xt.copy(be).multiplyScalar(_t).floor(),$t=Ae;if(ht!==0&&(at=B),Pt.bindFramebuffer(J.FRAMEBUFFER,at)&&Pt.drawBuffers(I,at),Pt.viewport(ut),Pt.scissor(Xt),Pt.setScissorTest($t),lt){let Vt=le.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+j,Vt.__webglTexture,ht)}else if(Gt){let Vt=j;for(let qt=0;qt<I.textures.length;qt++){let ce=le.get(I.textures[qt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+qt,ce.__webglTexture,ht,Vt)}}else if(I!==null&&ht!==0){let Vt=le.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Vt.__webglTexture,ht)}q=-1};function bo(I){let j=le.get(I);return(j.__readFormat!==I.format||j.__readType!==I.type)&&(j.__readFormat=I.format,j.__readType=I.type,j.__formatReadable=Ie.textureFormatReadable(I.format),j.__typeReadable=Ie.textureTypeReadable(I.type)),j}this.readRenderTargetPixels=function(I,j,ht,at,lt,Gt,ee,Vt=0){if(!(I&&I.isWebGLRenderTarget)){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ee!==void 0&&(qt=qt[ee],Array.isArray(qt)&&(qt=qt[0])),qt){Pt.bindFramebuffer(J.FRAMEBUFFER,qt);try{let ce=I.textures[Vt],Re=ce.format,We=ce.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Vt);let ie=bo(ce);if(ie.__formatReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-at&&ht>=0&&ht<=I.height-lt&&J.readPixels(j,ht,at,lt,It.convert(Re),It.convert(We),Gt)}finally{let ce=U!==null?le.get(U).__webglFramebuffer:null;Pt.bindFramebuffer(J.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(I,j,ht,at,lt,Gt,ee,Vt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ee!==void 0&&(qt=qt[ee],Array.isArray(qt)&&(qt=qt[0])),qt)if(j>=0&&j<=I.width-at&&ht>=0&&ht<=I.height-lt){Pt.bindFramebuffer(J.FRAMEBUFFER,qt);let ce=I.textures[Vt],Re=ce.format,We=ce.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Vt);let ie=bo(ce);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Xe),J.bufferData(J.PIXEL_PACK_BUFFER,Gt.byteLength,J.STREAM_READ),J.readPixels(j,ht,at,lt,It.convert(Re),It.convert(We),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let zn=U!==null?le.get(U).__webglFramebuffer:null;Pt.bindFramebuffer(J.FRAMEBUFFER,zn);let mn=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await tm(J,mn,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Xe),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Gt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Xe),J.deleteSync(mn),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,ht=0){let at=Math.pow(2,-ht),lt=Math.floor(I.image.width*at),Gt=Math.floor(I.image.height*at),ee=j!==null?j.x:0,Vt=j!==null?j.y:0;ve.setTexture2D(I,0),J.copyTexSubImage2D(J.TEXTURE_2D,ht,0,0,ee,Vt,lt,Gt),Pt.unbindTexture()},this.copyTextureToTexture=function(I,j,ht=null,at=null,lt=0,Gt=0){let ee,Vt,qt,ce,Re,We,ie,Xe,zn,mn=I.isCompressedTexture?I.mipmaps[Gt]:I.image;if(ht!==null)ee=ht.max.x-ht.min.x,Vt=ht.max.y-ht.min.y,qt=ht.isBox3?ht.max.z-ht.min.z:1,ce=ht.min.x,Re=ht.min.y,We=ht.isBox3?ht.min.z:0;else{let Ye=Math.pow(2,-lt);ee=Math.floor(mn.width*Ye),Vt=Math.floor(mn.height*Ye),I.isDataArrayTexture?qt=mn.depth:I.isData3DTexture?qt=Math.floor(mn.depth*Ye):qt=1,ce=0,Re=0,We=0}at!==null?(ie=at.x,Xe=at.y,zn=at.z):(ie=0,Xe=0,zn=0);let Je=It.convert(j.format),Qn=It.convert(j.type),re;j.isData3DTexture?(ve.setTexture3D(j,0),re=J.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(ve.setTexture2DArray(j,0),re=J.TEXTURE_2D_ARRAY):(ve.setTexture2D(j,0),re=J.TEXTURE_2D),Pt.activeTexture(J.TEXTURE0),Pt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,j.flipY),Pt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Pt.pixelStorei(J.UNPACK_ALIGNMENT,j.unpackAlignment);let oi=Pt.getParameter(J.UNPACK_ROW_LENGTH),an=Pt.getParameter(J.UNPACK_IMAGE_HEIGHT),yr=Pt.getParameter(J.UNPACK_SKIP_PIXELS),Xn=Pt.getParameter(J.UNPACK_SKIP_ROWS),da=Pt.getParameter(J.UNPACK_SKIP_IMAGES);Pt.pixelStorei(J.UNPACK_ROW_LENGTH,mn.width),Pt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,mn.height),Pt.pixelStorei(J.UNPACK_SKIP_PIXELS,ce),Pt.pixelStorei(J.UNPACK_SKIP_ROWS,Re),Pt.pixelStorei(J.UNPACK_SKIP_IMAGES,We);let vr=I.isDataArrayTexture||I.isData3DTexture,_r=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let Ye=le.get(I),Mn=le.get(j),zi=le.get(Ye.__renderTarget),xe=le.get(Mn.__renderTarget);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,zi.__webglFramebuffer),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ln=0;ln<qt;ln++)vr&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,le.get(I).__webglTexture,lt,We+ln),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,le.get(j).__webglTexture,Gt,zn+ln)),J.blitFramebuffer(ce,Re,ce+ee,Re+Vt,ie,Xe,ie+ee,Xe+Vt,J.DEPTH_BUFFER_BIT,J.NEAREST);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(lt!==0||I.isRenderTargetTexture||le.has(I)){let Ye=le.get(I),Mn=le.get(j);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,D),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,V);for(let zi=0;zi<qt;zi++)vr?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ye.__webglTexture,lt,We+zi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ye.__webglTexture,lt),_r?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Mn.__webglTexture,Gt,zn+zi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Mn.__webglTexture,Gt),lt!==0?J.blitFramebuffer(ce,Re,ce+ee,Re+Vt,ie,Xe,ie+ee,Xe+Vt,J.COLOR_BUFFER_BIT,J.NEAREST):_r?J.copyTexSubImage3D(re,Gt,ie,Xe,zn+zi,ce,Re,ee,Vt):J.copyTexSubImage2D(re,Gt,ie,Xe,ce,Re,ee,Vt);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else _r?I.isDataTexture||I.isData3DTexture?J.texSubImage3D(re,Gt,ie,Xe,zn,ee,Vt,qt,Je,Qn,mn.data):j.isCompressedArrayTexture?J.compressedTexSubImage3D(re,Gt,ie,Xe,zn,ee,Vt,qt,Je,mn.data):J.texSubImage3D(re,Gt,ie,Xe,zn,ee,Vt,qt,Je,Qn,mn):I.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Gt,ie,Xe,ee,Vt,Je,Qn,mn.data):I.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Gt,ie,Xe,mn.width,mn.height,Je,mn.data):J.texSubImage2D(J.TEXTURE_2D,Gt,ie,Xe,ee,Vt,Je,Qn,mn);Pt.pixelStorei(J.UNPACK_ROW_LENGTH,oi),Pt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,an),Pt.pixelStorei(J.UNPACK_SKIP_PIXELS,yr),Pt.pixelStorei(J.UNPACK_SKIP_ROWS,Xn),Pt.pixelStorei(J.UNPACK_SKIP_IMAGES,da),Gt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&J.generateMipmap(re),Pt.unbindTexture()},this.initRenderTarget=function(I){le.get(I).__webglFramebuffer===void 0&&ve.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ve.setTextureCube(I,0):I.isData3DTexture?ve.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ve.setTexture2DArray(I,0):ve.setTexture2D(I,0),Pt.unbindTexture()},this.resetState=function(){Z=0,N=0,U=null,Pt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}};var xh=class extends Cr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Zn;t.deleteAttribute("uv");let e=new qn({side:Jn}),i=new qn,r=new pl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new se(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new bi(t,i,6),o=new An;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new se(t,ro(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new se(t,ro(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new se(t,ro(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new se(t,ro(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new se(t,ro(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new se(t,ro(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ro(n){return new Ei({color:0,emissive:16777215,emissiveIntensity:n})}function so(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new bn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let d=n[u],f=0,h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let f=0;f<n.length;++f){let h=n[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=Ym(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let y=0;y<a[u].length;++y)h.push(a[u][y][f]);let p=Ym(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Ym(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let a=new t(s),o=new Nn(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<e;p++){let y=u.getComponent(f,p);o.setComponent(f+d,p,y)}}else a.set(u.array,l);l+=u.count*e}return r!==void 0&&(o.gpuType=r),o}var Il=new $;function ji(n,t,e,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Il.copy(t),Il[i]=0,Il.normalize();let c=.5*a/(a+o),u=1-Il.angleTo(n)/l;return Math.sign(Il[e])===1?u*c:o/(a+o)+c+c*(1-u)}var yh=class n extends Zn{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new $,c=new $,u=new $(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=d.length/6,y=new $,g=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=u.x*Math.sign(l.x)+c.x*s,d[m+1]=u.y*Math.sign(l.y)+c.y*s,d[m+2]=u.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),h[_+0]=ji(y,c,"z","y",s,i),h[_+1]=1-ji(y,c,"y","z",s,e);break;case 1:y.set(-1,0,0),h[_+0]=1-ji(y,c,"z","y",s,i),h[_+1]=1-ji(y,c,"y","z",s,e);break;case 2:y.set(0,1,0),h[_+0]=1-ji(y,c,"x","z",s,t),h[_+1]=ji(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),h[_+0]=1-ji(y,c,"x","z",s,t),h[_+1]=1-ji(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),h[_+0]=1-ji(y,c,"x","y",s,t),h[_+1]=1-ji(y,c,"y","x",s,e);break;case 5:y.set(0,0,-1),h[_+0]=ji(y,c,"x","y",s,t),h[_+1]=1-ji(y,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var rn=(n,t,e)=>new $(n,t,e),Yt=(n,t={})=>new qn(Object.assign({color:n,roughness:.62,metalness:0},t)),_e=(n,t,e,i=0,r=0,s=0)=>new Zn(n,t,e).translate(i,r,s),ft=(n,t,e,i=.04)=>new yh(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),rt=(n,t,e,i=16)=>new yn(n,t,e,i);function E(n,t,e,i=0,r=0,s=0,a=0,o=0,l=0){let c=new se(t,e);return c.position.set(i,r,s),c.rotation.set(a,o,l),n.add(c),c}function Ge(n){let t=new Qr;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function Oe(n,t,e=.05){return new $s(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Ti(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let s=new qs(r);return s.colorSpace=li,s.anisotropy=4,i&&(s.wrapS=s.wrapT=za),s}function Km(n,t){let e=n.attributes.position,i=n.attributes.normal,r=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let a=Math.abs(i.getX(s)),o=Math.abs(i.getY(s)),l=Math.abs(i.getZ(s)),c=e.getX(s),u=e.getY(s),d=e.getZ(s),f,h;l>=a&&l>=o?(f=c,h=u):o>=a?(f=c,h=d):(f=d,h=u),r[s*2]=f*t,r[s*2+1]=h*t}return n.setAttribute("uv",new Nn(r,2)),n}function Se(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(t.clone().multiply(r.matrixWorld)),e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(s),r.geometry.dispose()});let i=new At;return e.forEach((r,s)=>{let a=so(r);s.userData.kutuUv&&Km(a,s.userData.kutuUv);let o=new se(a,s);o.castShadow=!s.transparent,o.receiveShadow=!s.transparent,i.add(o)}),i}function ui(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var Y={celik:Yt(7370879,{roughness:.42,metalness:.45}),koyu:Yt(3883335,{roughness:.6,metalness:.25}),siyah:Yt(1908771,{roughness:.8}),lastik:Yt(2369322,{roughness:.92}),krom:Yt(11450044,{roughness:.35,metalness:.6}),pirinc:Yt(13279562,{roughness:.42,metalness:.5}),isin:Yt(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Yt(15327156,{roughness:.35}),stop:Yt(10238768,{roughness:.4}),kirmizi:Yt(11883066),bez:Yt(8024137,{roughness:.95}),beyaz:Yt(14015198,{roughness:.5}),pervane:new Cn({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})};var Zm={t1:{r:["#EDF2F5","#C9D3DA","#74838E","#94A3AD"]},t2:{r:["#DDBF86","#B98F55","#6E5130","#8E6A3C"]},t3:{r:["#6E9A86","#3F6B5B","#1F3D36","#2F5348"]},t4:{r:["#7A8793","#4B5763","#252D35","#36424D"]},t5:{r:["#8C5A48","#5E3A31","#2E1D1A","#40302D"]}},qm=[null,[[-.62,-.7],[-.34,-1],[.1,-.96],[.74,-.16],[.74,.16],[.1,.96],[-.34,1],[-.62,.7]],[[-.86,-.6],[-.52,-.88],[.18,-.92],[.6,-.4],[.6,.4],[.18,.92],[-.52,.88],[-.86,.6]],[[-.56,-.5],[-.28,-.98],[.26,-.98],[.56,-.5],[.56,.5],[.26,.98],[-.28,.98],[-.56,.5]],[[-.8,-.96],[-.46,-1.14],[.3,-.84],[.82,-.2],[.82,.2],[.3,.84],[-.46,1.14],[-.8,.96]],[[-.74,-.98],[-.4,-1.2],[.3,-1.2],[.68,-.62],[.68,.62],[.3,1.2],[-.4,1.2],[-.74,.98]]],Ai=Yt(12083502,{roughness:.55}),ra=Yt(13081141,{roughness:.6}),Gd=Yt(7244953,{roughness:.2,metalness:.4}),AA=Yt(9069112,{roughness:.9}),Vi=Yt(13607482,{roughness:.35,metalness:.6}),je=Math.PI,ii=[-1,1];function Jm(n,t,e){let{eg0:i,g:r,q:s,kule:a,ic:o,E:l,on:c,ar:u,yb:d,yt:f,hh:h,tw:p,th:y,e2:g,B:m,gv:_}=n,w=e||{},b=[],P=n.ex,M=l+.06+P,x=(C,B,D,V,Z,N=0)=>{E(C,rt(Z,Z*.8,Z*1.1,16),Y.siyah,B,D,V,0,0,-je/2+N),E(C,rt(Z*.84,Z*.84,.03,16),Y.far,B+Z*.56*Math.cos(N),D+Z*.56*Math.sin(N),V,0,0,-je/2+N)},T=(C,B,D,V,Z,N,U)=>{let q=new At;Z(q);let et=Se(q);return et.position.set(B,D,V),C.add(et),b.push([et,N,U||"y"]),et},O=0;if(t===1&&(ii.forEach(C=>{w.db||E(r,Oe(Ge([[0,0],[.7,0],[.95,.12],[1.12,.36],[1.06,.39],[.9,.18],[.68,.07],[0,.07]]),.34,.02),Ai,c-.2,.04,C*(l-.95)),w.db||E(r,rt(.035,.035,.6,10),Y.krom,c+.16,.34,C*(l-.95),0,0,.5),E(r,ft(1.7,.05,.12,.02),Ai,-.35,f+.12,C*(l-.1)),E(r,ft(1.7,.05,.12,.02),Ai,-.35,f+.12,C*(l-.26)),[-.6,.6].forEach(B=>E(r,ft(.08,.16,.4,.02),Y.siyah,-.35+B,f+.08,C*(l-.18))),[0,1,2].forEach(B=>E(s,ft(.3,.035,.02,.005),Y.siyah,p*(.02+B*.05),y*(.5+B*.12),C*g*(.99-B*.05),C*-.3,0,.9))}),E(s,Oe(Ge([[0,0],[.5,0],[.32,.26],[0,.26]]),g*.9,.03),m.koyu,-p*.08,y-.02,g*.12),E(s,ft(.03,.14,g*.72,.01),Gd,p*.29,y+.13,g*.12,0,0,.6),[-.5,.5].forEach(C=>E(r,rt(.13,.13,.5,16),Y.krom,u-.04,d+h*.9,C*l*.6,je/2,0,0))),t===2){ii.forEach(V=>{for(let Z=0;Z<4;Z++)E(r,ft(.34,.46,.17,.04),Z%2?Ai:m.acik,u+.6+Z*.42,d+.3,V*(M+.02)),E(r,rt(.04,.04,.07,8),Y.siyah,u+.7+Z*.42,d+.56,V*(M+.02));E(r,ft(2.4,.05,.05,.01),Y.koyu,u+1.2,d+.3,V*(M+.13)),E(r,Oe(Ge([[0,0],[1.1,0],[.9,-.42],[.1,-.42]]),.05,.01),m.koyu,c-1.3,d-.02,V*(M+.05))});let C=-p*.72,B=y*.8,D=2.2;for(let V=0;V<6;V++){let Z=.17-V*.017,N=.34;E(s,ft(N,Z*2,Z*2.2,.05),V%2?m.koyu:m.ana,C+Math.cos(D)*N/2,B+Math.sin(D)*N/2,0,0,0,D),E(s,rt(Z*.95,Z*.95,Z*2.5,12),Y.koyu,C,B,0,je/2),C+=Math.cos(D)*N,B+=Math.sin(D)*N,D-=.46}E(s,new vn(.09,.34,12),Y.krom,C+.12,B-.06,0,0,0,-je/2-.5),E(s,ft(.2,.16,.26,.03),Y.siyah,C-.02,B+.05,0),x(s,C+.1,B+.08,0,.07),O=1.1,E(s,rt(.15,.15,g*1.5,12),Y.bez,-p*.9,.36,0,je/2)}t===3&&(ii.forEach(C=>{E(r,new Ir(.2,2.9,6,16).rotateZ(je/2),m.acik,-.1,d+.3,C*(M+.02)),[-1.1,0,1.1].forEach(B=>E(r,rt(.212,.212,.07,18),Y.koyu,-.1+B,d+.3,C*(M+.02),0,0,je/2)),E(r,new Hn(.3,.05,8,24),Y.koyu,u-.3,.62,C*l*.5,0,je/2,0),E(r,ft(.34,.07,.07,.02),Y.celik,u-.16,.62,C*l*.5),T(o,u-.3,.62,C*l*.5,B=>{E(B,rt(.06,.03,.14,12),Y.pirinc,-.02,0,0,0,0,je/2);for(let D=0;D<3;D++){let V=D*2.0944;E(B,ft(.03,.24,.13,.01),Y.pirinc,0,Math.cos(V)*.14,Math.sin(V)*.14,V,.5,0)}},1,"yol");for(let B=0;B<5;B++)E(r,new vn(.06,.2,8),Y.beyaz,c-.02-B*.02,d-.02,C*(.18+B*.24),0,0,je);E(s,new Sn(.17,16,12),m.koyu,p*.36,y*.96,C*g*.5),E(s,new Sn(.1,14,10),ra,p*.42,y*1,C*g*.54)}),E(r,ft(.07,.62,2*l-.2,.03),m.koyu,c-.55,f+.1,0,0,0,.42),[-.5,0,.5].forEach(C=>E(r,ft(.05,.5,.07,.01),Y.koyu,c-.49,f+.1,C*l,0,0,.42)),E(s,rt(.09,.09,1.3,14),m.koyu,-p*.5,y+.5,-g*.62),E(s,rt(.09,.09,.34,14),m.koyu,-p*.43,y+1.14,-g*.62,0,0,je/2),E(s,new Hn(.17,.05,8,18),Ai,-p*.62,y*.5,g*.7,0,je/2,0),O=1.2),t===4&&(ii.forEach(C=>{E(s,Oe(Ge([[-.5,0],[.5,0],[.1,.5],[-.5,.62]]),.07,.02),m.ana,-p*.42,y*.8,C*g*1,C*.5,0,0),E(s,ft(.5,.05,.09,.01),Ai,-p*.44,y*.8+.5,C*(g*1+.27),C*.5,0,0),E(s,ft(.95,.36,.34,.05),m.koyu,p*0,y*.48,C*(g*1+.2)),[-.08,.08].forEach(B=>[-.08,.08].forEach(D=>{E(s,rt(.06,.06,.04,12),Y.siyah,p*0+.49,y*.48+B,C*(g*1+.2)+D,0,0,je/2),E(s,new vn(.05,.12,12),Ai,p*0+.53,y*.48+B,C*(g*1+.2)+D,0,0,-je/2)})),E(r,Oe(Ge([[0,0],[.9,0],[.55,.42],[0,.42]]),.5,.04),m.koyu,u+.15,f-.02,C*l*.6),E(r,ft(.05,.26,.38,.02),Y.siyah,u+.88,f+.16,C*l*.6,0,0,.7)}),E(s,new Sn(.34,20,14,0,7,0,1.6).scale(1.5,.75,1),Gd,p*.22,y-.02,0),E(s,ft(.95,.03,.05,.01),Y.koyu,p*.22,y+.23,0),[0,1,2,3].forEach(C=>E(r,ft(.44,.05,.16,.01),ra,c-i*.5+.03,d+h*.5,(C-1.5)*.52,0,0,-Math.atan2(h,i))),O=.5),t===5&&(ii.forEach(C=>{let B=p*.4,D=y*.95,V=2.5;for(let Z=0;Z<5;Z++){let N=.12-Z*.021;E(s,rt(N*.8,N,.28,14),Z>2?Vi:Y.koyu,B+Math.cos(V)*.13,D+Math.sin(V)*.13,C*g*.7,0,0,V-je/2),E(s,new Sn(N*.98,12,8),Z>2?Vi:Y.koyu,B,D,C*g*.7),B+=Math.cos(V)*.26,D+=Math.sin(V)*.26,V-=.3}for(let Z=0;Z<3;Z++)E(s,Oe(Ge([[-.2,0],[.22,0],[-.16,.42-Z*.05]]),.09,.02),Vi,-p*.2-Z*.36,y*.9,C*g*.8,C*.35,0,0);E(r,Oe(Ge([[0,0],[.75,-.1],[.95,.16],[.6,.3],[0,.42]]),.28,.05),m.koyu,c-.35,d-.32,C*(l-.62)),[.35,.6,.82].forEach((Z,N)=>E(r,new vn(.065,.24,8),Y.beyaz,c-.35+Z,d-.02-N*.05,C*(l-.62))),x(r,c-i*.6,d+h*.72,C*l*.44,.13,.5),[0,.24].forEach(Z=>{E(r,rt(.1,.1,.8,14),Y.koyu,u+.26+Z,f+.32,C*(l-.2)),E(r,rt(.125,.125,.12,14),Vi,u+.26+Z,f+.68,C*(l-.2))});for(let Z=0;Z<4;Z++)E(r,Oe(Ge([[-.26,0],[.26,0],[.2,-.5],[0,-.66],[-.2,-.5]]),.08,.02),Z%2?m.ana:m.koyu,u+.7+Z*.95,d+.12,C*(M+.1))}),E(r,rt(.08,.1,.4,12),ra,u+.5,f+.2,0),E(r,ft(1,.12,.12,.02),ra,u+.1,f+.44,0,0,0,-.35),E(r,rt(.02,.02,.5,6),Y.siyah,u-.34,f+.34,0),E(r,new Hn(.08,.025,8,14,4.6),Y.celik,u-.34,f+.06,0),O=.7);let L=null;if(w.db){let C=new At,B=2*M+.34,D=c+.62-(c-.35),V=w.db,Z=[[.1,0],[.02,.3],[0,.55],[.06,.82],[.14,.98],[.2,.96],[.12,.8],[.07,.55],[.09,.3],[.18,.02]];if(E(C,Oe(Ge(Z.map(([N,U])=>[N+.1,U])),B,.015),V>2?m.ana:Y.celik,D,-.36,0),E(C,ft(.09,.1,B,.02),Y.krom,D+.22,-.34,0),ii.forEach(N=>{E(C,ft(D+.1,.13,.13,.03),m.koyu,D/2,-.06,N*(l-.62)),E(C,rt(.1,.1,.2,14),Y.koyu,0,-.06,N*(l-.62),je/2)}),[-.36,0,.36].forEach(N=>E(C,ft(.07,.8,.09,.02),m.koyu,D+.08,.08,N*B)),V>1){ii.forEach(U=>{E(C,rt(.065,.065,.5,12),ra,D*.35,.18,U*(l-.62),0,0,-1.1),E(C,rt(.038,.038,.55,12),Y.krom,D*.66,.04,U*(l-.62),0,0,-1.1)});let N=9;for(let U=0;U<N;U++)E(C,Oe(Ge([[0,0],[.24,-.06],[.24,-.02],[.02,.14]]),.13,.015),Y.krom,D+.2,-.34,(U/(N-1)-.5)*(B-.2));for(let U=0;U<6;U++)E(C,ft(.03,.12,B/12,.005),U%2?Y.siyah:ra,D+.27,.56,(U-2.5)*B/6)}V>2&&(ii.forEach(N=>{E(C,Oe(Ge(Z.map(([U,q])=>[U+.1,q*1.06])),.6,.015),m.koyu,D+.14,-.38,N*(B/2+.22),0,N*-.55,0),x(C,D+.16,.78,N*B*.3,.11),E(C,ft(.05,.05,.5,.01),Vi,D+.3,.63,N*B*.16),E(C,Oe(Ge([[0,0],[.5,-.05],[0,.22]]),.12,.02),Vi,D+.2,.1,N*B*.26)}),E(C,ft(.05,.3,B*.5,.01),Y.koyu,D+.2,.75,0),[-2,-1,0,1,2].forEach(N=>E(C,ft(.07,.22,.05,.01),Y.krom,D+.21,.75,N*B*.1))),L=Se(C),L.position.set(c-.35,.5,0),o.add(L)}if(w.zh){let C=w.zh,B=d+.16,D=7,V=(n.L-.9)/D;ii.forEach(N=>{let U=N*(M+(t===2||t===3?.27:.13));if(C===1){for(let q=0;q<4;q++)E(r,ft(n.L-.7,.045,.045,.01),Y.celik,0,B+q*.13,U);for(let q=0;q<6;q++)E(r,ft(.05,.5,.06,.01),Y.koyu,u+.5+q*(n.L-1)/5,B+.2,U-N*.03)}else for(let q=0;q<D;q++)for(let et=0;et<2;et++){let ut=u+.45+(q+.5)*V;E(r,ft(V-.05,.25,.13,.03),C>2&&(q+et)%2?m.acik:m.koyu,ut,B+.02+et*.28,U,N*-.12,0,0),C>2?E(r,ft(V-.16,.04,.03,.01),Vi,ut,B+.02+et*.28,U+N*.07,N*-.12,0,0):E(r,rt(.025,.025,.03,8),Y.celik,ut,B+.02+et*.28,U+N*.07,je/2)}for(let q=0;q<2+C;q++)E(s,ft(.28,.2,.13,.03),C>2?m.acik:m.koyu,p*.3-q*.31,y*.36,N*(g*(t===4?.9:.86+q*.055)+.14),0,N*(q<1?.75:0),0)});let Z=5;for(let N=0;N<Z;N++)E(r,ft(.3,.11,l*.34,.03),C>2?m.acik:Y.koyu,c-i*.46+.02,d+h*.46,(N-2)*l*.37,0,0,-Math.atan2(h,i));if(C>1)for(let N=0;N<7;N++)E(r,ft(.04,h*.75,.04,.01),Y.celik,u-.42,d+h*.5,(N/6-.5)*l*1.7);C>1&&[.18,.82].forEach(N=>E(r,ft(.05,.05,l*1.8,.01),Y.koyu,u-.42,d+h*N,0)),C>2&&(E(r,Oe(Ge([[0,0],[.34,.16],[.24,.5],[0,.62],[-.24,.5],[-.34,.16]]),.09,.03),Vi,u-.48,d+h*.2,0,0,je/2,0),E(r,Oe(Ge([[0,.06],[.27,.19],[.19,.46],[0,.55],[-.19,.46],[-.27,.19]]),.1,.02),m.ana,u-.5,d+h*.2,0,0,je/2,0))}if(w.pj){let C=w.pj,B=p*.2,D=y+.2;C<3&&ii.slice(0,C).forEach(V=>{E(s,ft(.12,.3,.12,.02),Y.koyu,B,D-.06,V*g*.56),x(s,B+.06,D+.14,V*g*.56,.17),E(s,ft(.2,.05,.4,.02),m.koyu,B+.04,D+.34,V*g*.56)}),C>1&&(E(s,ft(.34,.26,.34,.04),m.koyu,B-.02,D+.02,0),E(s,rt(.09,.09,.04,16),Gd,B+.17,D+.04,.07,0,0,je/2),E(s,rt(.05,.05,.04,12),Y.isin,B+.17,D+.04,-.08,0,0,je/2)),C>2&&(E(s,ft(.12,.08,g*1.5,.02),Y.koyu,B,D+.3,0),[-.62,-.22,.22,.62].forEach(V=>{x(s,B+.08,D+.44,V*g,.15),E(s,new Hn(.155,.022,8,20),Vi,B+.17,D+.44,V*g,0,je/2,0)}),ii.forEach(V=>E(s,ft(.08,.4,.08,.02),Y.koyu,B,D+.1,V*g*.66))),O=Math.max(O,.8)}if(w.mt){let C=w.mt,B=d+h*.52;if(ii.forEach(D=>{let V=D*l*.68;if(E(r,rt(.1,.1,.62+C*.1,16),C>2?Y.krom:Y.koyu,u-.12,f+.24,V),E(r,rt(.13,.12,.12,16),C>2?Vi:Y.celik,u-.12,f+.52+C*.05,V),E(r,rt(.085,.085,.13,14),Y.siyah,u-.12,f+.525+C*.05,V),E(r,rt(.09,.09,.36,14),C>2?Y.krom:Y.koyu,u+.02,f-.02,V,0,0,je/2),C>1)for(let Z=0;Z<4;Z++)E(r,rt(.135,.135,.025,16),Y.celik,u-.12,f+.08+Z*.09,V)}),C>1&&(C>2?[-.36,.36]:[0]).forEach(D=>{let V=D*l,Z=C>2?.27:.32;E(r,rt(Z+.07,Z+.05,.3,24,1),m.koyu,u-.14,B,V,0,0,je/2),E(r,rt(Z,Z,.31,24),Y.siyah,u-.15,B,V,0,0,je/2),E(r,new Hn(Z+.03,.04,8,26),C>2?Vi:Y.celik,u-.3,B,V,0,je/2,0),T(o,u-.31,B,V,N=>{E(N,rt(.07,.05,.08,12),Y.celik,0,0,0,0,0,je/2);for(let U=0;U<5;U++){let q=U*1.2566;E(N,ft(.02,Z*.8,Z*.34,.008),Y.koyu,0,Math.cos(q)*Z*.52,Math.sin(q)*Z*.52,q,.5,0)}},1.7,"x")}),C>2){E(r,ft(.5,.2,l*.5,.05),Y.krom,u+.5,f+.12,0);for(let D=0;D<6;D++)E(r,rt(.045,.045,.44,10),D%2?Vi:Y.krom,u+.5,f+.24,(D-2.5)*l*.17,0,0,je/2-.5)}}if(w.rd){let C=w.rd,B=-p*.5,D=g*.66,V=y+.06;E(s,rt(.05,.08,.7+C*.12,12),Y.koyu,B,V+.3,D),E(s,rt(.13,.15,.12,16),Y.celik,B,V+.02,D);let Z=V+.68+C*.06;T(a,B,Z,D,N=>{if(E(N,rt(.09,.09,.12,14),Y.siyah),C===1)E(N,ft(.12,.16,.8,.03),Y.beyaz,.02,.12,0),E(N,ft(.02,.05,.7,.005),Ai,.09,.12,0);else{let U=[[.001,0],[.16,.02],[.32,.09],[.44,.2],[.46,.19],[.33,.06],[.17,-.015],[.001,-.03]].map(([q,et])=>new Et(q,et));E(N,new ts(U,24),Y.beyaz,.04,.34,0,0,0,-1.2),E(N,rt(.018,.018,.4,8),Y.koyu,.2,.4,0,0,0,-1.2),E(N,new Sn(.05,12,10),Ai,.38,.47,0),E(N,ft(.1,.36,.1,.02),Y.koyu,-.02,.16,0)}C>2&&(ii.forEach(U=>{E(N,ft(.06,.44,.26,.02),m.koyu,-.06,.3,U*.52,0,U*.3,0);for(let q=0;q<3;q++)E(N,ft(.02,.09,.2,.01),Y.isin,-.02,.18+q*.12,U*.52,0,U*.3,0)}),E(N,new Hn(.45,.02,8,30),Vi,.11,.4,0,0,je/2,.36))},.9,"y"),C>1&&E(s,ft(.34,.22,.3,.03),m.koyu,B+.1,V+.08,D-.36),O=Math.max(O,C>1?1.2:.95)}let G=n.kit;return G==="zincir"&&ii.forEach(C=>{for(let B=0;B<9;B++)E(r,new Hn(.1,.03,6,12),B%2?Ai:Y.krom,u+.3+B*(n.L-.6)/8,d+.05,C*(M+.17),B%2?je/2:0,0,0);E(r,new Hn(.26,.05,8,18),Ai,u+.5,f+.1,C*l*.5,je/2,0,0)}),G==="filtre"&&ii.forEach(C=>{E(r,rt(.26,.26,.66,20),ra,u+.5,f+.33,C*l*.46);for(let B=0;B<5;B++)E(r,rt(.275,.275,.05,20),Y.koyu,u+.5,f+.1+B*.12,C*l*.46);E(r,rt(.32,.28,.12,20),Y.celik,u+.5,f+.7,C*l*.46)}),G==="snorkel"&&(E(r,rt(.12,.12,1.7,16),Ai,u+.36,f+.85,l*.62),E(r,new Hn(.24,.12,10,16,je).rotateY(je/2),Ai,u+.36,f+1.7,l*.62-.24),[.4,.9,1.4].forEach(C=>E(r,rt(.15,.15,.07,16),Y.koyu,u+.36,f+C,l*.62)),ii.forEach(C=>E(r,new Hn(.3,.1,8,20),C>0?Y.beyaz:Ai,u-.2,d+h*.85,C*l*.62,0,je/2,0)),O=Math.max(O,1.6)),{tepe:O,bic:L,adim(C,B){b.forEach(([D,V,Z])=>{Z==="y"?D.rotation.y=B*V:D.rotation.x=Z==="yol"?C*1.6:B*V})}}}function $m(n,t,e,i,r){let s=n.length,a=[0],o=0;for(let f=0;f<s;f++){let h=n[f],p=n[(f+1)%s];o+=Math.hypot(p[0]-h[0],p[1]-h[1]),a.push(o)}let l=Math.round(o/.42),c=new At;E(c,ft(.09,.12,t*.96,.02),r>1?Y.celik:Y.lastik,0,.03,0),r>1&&ii.forEach(f=>E(c,Oe(Ge([[-.06,0],[.06,0],[0,.15]]),.06,.01),Y.krom,0,.07,f*t*.32)),r>2&&E(c,ft(.1,.05,t*.3,.01),Ai,0,.09,0);let u=Se(c).children.map(f=>{let h=new bi(f.geometry,f.material,l*2);return h.castShadow=!1,h.receiveShadow=!0,h.frustumCulled=!1,h}),d=new An;return{L:u,adim(f){for(let h=0;h<l;h++){let p=((h/l*o-f)%o+o)%o,y=0;for(;y<s-1&&a[y+1]<p;)y++;let g=n[y],m=n[(y+1)%s],_=a[y+1]-a[y]||1,w=(p-a[y])/_,b=(m[0]-g[0])/_,P=(m[1]-g[1])/_;ii.forEach((M,x)=>{d.position.set(g[0]+b*w*_+P*.01,g[1]+P*w*_-b*.01,M*e),d.rotation.set(0,0,Math.atan2(P,b)+(i?je:0)),d.updateMatrix(),u.forEach(T=>T.setMatrixAt(h*2+x,d.matrix))})}u.forEach(h=>{h.instanceMatrix.needsUpdate=!0})}}}var Vd={};function OS(n,t){if(Vd[t])return Vd[t];let e=(n.BOYA[t]||Zm[t]).r,i=n.rng(41+t.length*7),r=Ti(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,u=i()*256,d=16+i()*32,f=9+i()*15,h=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(y=>{o.beginPath(),o.ellipse(c+p,u+y,d,f,h,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,u+y+f*.7,d*.6,f*.9,h+1,0,7),o.fill()}))}o.globalAlpha=1},!0),s=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Yt(16777215,Object.assign({map:r},s));return a.userData.kutuUv=.42,Vd[t]={ana:a,koyu:Yt(new Qt(e[2]).lerp(new Qt(e[1]),.35),s),acik:Yt(e[0],s)}}function HS(n,t,e){let i=[],r=n.length,s=0,a=[0];for(let h=0;h<r;h++){let p=n[h],y=n[(h+1)%r];s+=Math.hypot(y[0]-p[0],y[1]-p[1]),a.push(s)}let o=Math.round(s/.62),l=n.map((h,p)=>{let y=n[(p+r-1)%r],g=n[(p+1)%r],m=g[0]-y[0],_=g[1]-y[1],w=Math.hypot(m,_);return[_/w,-m/w]}),c=[],u=[],d=(h,p,y,g,m,_,w,b)=>{[h,p,y,h,y,g].forEach(P=>c.push(...P)),u.push(m,w,_,w,_,b,m,w,_,b,m,b)};for(let h=0;h<r;h++){let p=(h+1)%r,y=n[h],g=n[p],m=[y[0]-l[h][0]*e,y[1]-l[h][1]*e],_=[g[0]-l[p][0]*e,g[1]-l[p][1]*e],w=a[h]/s*o,b=a[h+1]/s*o,P=t/2;d([y[0],y[1],P],[g[0],g[1],P],[g[0],g[1],-P],[y[0],y[1],-P],w,b,0,1),d([m[0],m[1],-P],[_[0],_[1],-P],[_[0],_[1],P],[m[0],m[1],P],w,b,0,1),d([m[0],m[1],P],[_[0],_[1],P],[g[0],g[1],P],[y[0],y[1],P],w,b,0,.12),d([y[0],y[1],-P],[g[0],g[1],-P],[_[0],_[1],-P],[m[0],m[1],-P],w,b,0,.12)}let f=new bn;return f.setAttribute("position",new Ne(c,3)),f.setAttribute("uv",new Ne(u,2)),f.computeVertexNormals(),f}function vh(n,t,e,i,r,s){let a=[];for(let o=0;o<=s;o++){let l=i+(r-i)*o/s;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function jm(n,t,e,i){let r=n.length,s=[],a=(u,d,f)=>s.push(...u,...d,...f),o=n.map(u=>[u[0],e,u[1]]),l=t.map(u=>[u[0],i,u[1]]);for(let u=0;u<r;u++){let d=(u+1)%r;a(o[u],l[d],o[d]),a(o[u],l[u],l[d]),u>0&&u<r-1&&(a(l[0],l[u+1],l[u]),a(o[0],o[u],o[u+1]))}let c=new bn;return c.setAttribute("position",new Ne(s,3)),c.setAttribute("uv",new Ne(new Float32Array(s.length/3*2),2)),c.computeVertexNormals(),c}var Qm={};function tg(n,t){let e=[.95,1.4,1.25,1.05,1.65,.75][t.tp||0],i=n.GOVDE[t.gv],r=t.gv,s=t.nm||0,a=t.sl||{},o=t.tp||0,l=t.pr||{},c=OS(n,o&&t.boya==="orman"?"t"+o:t.boya),u=1/50,d=i.L*u,f=i.hh*u*[1,.82,.74,.95,.8,1.1][t.tp||0],h=i.tw*u,p=i.th*u,y=1.05+r*.075,g=new At,m=new At;m.rotation.y=Math.PI/2,m.scale.setScalar(i.s),m.position.y=l.kp?.05+l.kp*.015:0,g.add(m);let _=new At,w=.78,b=w+f,P=d/2,M=-d/2,x=l.kp?.05+l.kp*.05:0,T=.5+r*.02+x,O=y-T/2+.06+x;E(_,Oe(Ge([[M+.1,.34],[P-.45,.34],[P+.05,w-.08],[P-e,b],[M+.12,b],[M-.05,w]]),2*(y-T)+.1,.03),c.ana),E(_,Oe(Ge([[M,w-.02],[P-.05,w-.02],[P-e,b],[M+.14,b]]),2*y-.12,.06),c.ana),[-1,1].forEach(W=>{E(_,ft(d+.16,.06,T+.12,.02),c.koyu,0,w,W*O),E(_,ft(.34,.05,T+.12,.02),c.koyu,P+.18,w-.09,W*O,0,0,-.55),E(_,ft(.3,.05,T+.12,.02),c.koyu,M-.17,w-.08,W*O,0,0,.55),E(_,rt(.1,.1,.08,14),Y.siyah,P-.28,w+.16,W*(y-.26),0,0,-Math.PI/2),E(_,rt(.075,.075,.1,14),Y.far,P-.26,w+.16,W*(y-.26),0,0,-Math.PI/2),E(_,ft(.06,.12,.2,.02),Y.stop,M-.03,w+.14,W*(y-.22)),E(_,new Hn(.09,.028,8,14),Y.celik,P+.02,.46,W*(y-T-.16),0,0,0),E(_,new Hn(.09,.028,8,14),Y.celik,M+.02,.5,W*(y-T-.16))});for(let W=0;W<5;W++)E(_,ft(.05,.05,y*1.15,.015),Y.koyu,M+.03,w+.08+W*f*.17,0);for(let W=0;W<6;W++)E(_,ft(.07,.04,y*1.1,.015),Y.koyu,M+.3+W*.12,b+.015,0);if((r>=3?[-.2,.2]:[-.32]).forEach(W=>{E(_,rt(.085,.085,.36,14),Y.koyu,M-.14,w-.1,W*y,0,0,Math.PI/2),E(_,rt(.062,.062,.37,12),Y.siyah,M-.145,w-.1,W*y,0,0,Math.PI/2)}),r>=2&&[-1,1].forEach(W=>{E(_,ft(.42,.24,.26,.04),c.koyu,M+.34,w+.16,W*(y-.14))}),r>=3&&[-1,1].forEach(W=>{E(_,rt(.17,.17,.62,16),c.acik,M-.2,w+f*.62,W*y*.52,Math.PI/2,0,0),[-.2,.2].forEach(tt=>E(_,rt(.178,.178,.04,16),Y.koyu,M-.2,w+f*.62,W*y*.52+tt,Math.PI/2,0,0))}),r>=5&&[-1,1].forEach(W=>{E(_,rt(.09,.09,.75,14),Y.koyu,M+.2,b+.28,W*y*.72),E(_,rt(.11,.11,.1,14),Y.celik,M+.2,b+.62,W*y*.72),E(_,rt(.07,.07,.11,12),Y.siyah,M+.2,b+.625,W*y*.72)}),E(_,rt(.025,.025,.9,8),Y.bez,-.1,b+.03,y*.8,0,0,Math.PI/2),E(_,ft(.24,.03,.17,.01),Y.celik,.44,b+.03,y*.8),E(_,rt(.03,.03,1.3,8),Y.koyu,-.1,b+.03,-y*.8,0,0,Math.PI/2),E(_,rt(.2,.23,.08,16),c.koyu,P-e-.11,b+.03,-y*.35),E(_,ft(.1,.09,.26,.02),Y.siyah,P-e+.03,b+.05,-y*.35),r>=2){let W=r+1,tt=(d-.36)/W,Tt=r>=4?.44:.32;[-1,1].forEach(Dt=>{for(let pt=0;pt<W;pt++){let mt=M+.18+(pt+.5)*tt;E(_,ft(tt-.05,Tt,.07,.025),c.ana,mt,w-Tt/2+.02,Dt*(y+.12+x)),[-1,1].forEach(Lt=>E(_,rt(.026,.026,.03,8),Y.celik,mt+Lt*(tt/2-.09),w-.06,Dt*(y+.16+x),Math.PI/2,0,0))}})}if(r>=4){[-1,1].forEach(W=>{for(let tt=0;tt<r+1;tt++)E(_,ft(.3,.2,.12,.03),c.koyu,M+.75+tt*((d-1.9)/r),w+.2,W*(y+0))});for(let W=-2;W<=2;W++)E(_,ft(.26,.1,y*.3,.03),c.koyu,P-e*.52,w+f*.56,W*y*.33,0,0,-Math.atan2(f,e))}if(r>=6&&!l.db&&!o){E(_,Oe(Ge([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*y+.4,.02),Y.celik,P,0,0);for(let W=-3;W<=3;W++)E(_,Oe(Ge([[0,0],[.34,0],[0,.2]]),.1,.02),Y.krom,P+.42,.06,W*y*.31);[-1,1].forEach(W=>E(_,ft(.5,.1,.1,.02),Y.koyu,P-.02,.5,W*y*.5))}let G=.27,C=.09,B=P-.12,D=M+.12,V=w-.13,Z=[...vh(B-G-.02,V-G*.86,G,Math.PI/2,-.7,6),...vh(B-.62,.12,.12,-.7,-Math.PI/2,2),...vh(D+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...vh(D+G+.02,V-G*.86,G,-Math.PI+.7,-Math.PI*1.5,6)],N=Ti(128,64,W=>{W.fillStyle="#363b3f",W.fillRect(0,0,128,64);for(let tt=0;tt<4;tt++)W.fillStyle="#454b50",W.fillRect(tt*32+4,0,22,64),W.fillStyle="#4b5156",W.fillRect(tt*32+9,0,6,64),W.fillStyle="#31363a",W.fillRect(tt*32+4,18,22,4),W.fillRect(tt*32+4,42,22,4)},!0),U=Yt(16777215,{map:N,roughness:.75,metalness:.2}),q=HS(Z.reverse(),T,C),et=l.kp?$m(Z,T,O,0,l.kp):null;et&&et.L.forEach(W=>m.add(W));let ut=so([q.clone().translate(0,0,O),q.translate(0,0,-O)]),Xt=new se(ut,U);Xt.castShadow=Xt.receiveShadow=!0,m.add(Xt);let $t=new At,ct=Math.min(.3,(d-1.2)/i.n*.52);E($t,rt(ct,ct,T*.86,20),Y.lastik,0,0,0,Math.PI/2),E($t,rt(ct*.78,ct*.78,T*.9,20),c.koyu,0,0,0,Math.PI/2),E($t,rt(ct*.24,ct*.3,T*1.02,12),Y.celik,0,0,0,Math.PI/2);for(let W=0;W<6;W++)E($t,rt(ct*.11,ct*.11,T*.94,8),Y.siyah,Math.cos(W*1.047)*ct*.53,Math.sin(W*1.047)*ct*.53,0,Math.PI/2);let xt=[];for(let W=0;W<i.n;W++)[-1,1].forEach(tt=>xt.push([D+.62+(B-D-1.24)*W/(i.n-1),.12+ct*.86,tt*O,1]));[D+G+.02,B-G-.02].forEach(W=>[-1,1].forEach(tt=>xt.push([W,V-G*.86,tt*O,.62])));let bt=Se($t).children.slice().map(W=>{let tt=new bi(W.geometry,W.material,xt.length);return tt.castShadow=!1,tt.receiveShadow=!0,m.add(tt),tt}),kt=new At;kt.position.set(-6*u,b,0),m.add(kt);let _t=new At,ot=y*(r<=2?.66:.72),ze=h*.02;E(_t,rt(h*.36,h*.38,.1,28),Y.koyu,0,.03,0);let he=Jm({kit:t.kit,eg0:e,g:_,q:_t,kule:kt,ic:m,E:y,on:P,ar:M,yb:w,yt:b,hh:f,tw:h,th:p,e2:ot,B:c,gv:r,L:d,ex:x},o,l);m.add(Se(_));let be=o?qm[o].map(([W,tt])=>[W*h,tt*ot]):r<=2?[[-h*.44,-ot*.62],[-h*.2,-ot*.98],[h*.2,-ot*.94],[h*.47,-ot*.42],[h*.47,ot*.42],[h*.2,ot*.94],[-h*.2,ot*.98],[-h*.44,ot*.62]]:r<=4?[[-h*.6,-ot*.74],[-h*.3,-ot*1.04],[h*.2,-ot*1.02],[h*.54,-ot*.44],[h*.54,ot*.44],[h*.2,ot*1.02],[-h*.3,ot*1.04],[-h*.6,ot*.74]]:[[-h*.68,-ot*.86],[-h*.34,-ot*1.08],[h*.16,-ot*1.12],[h*.62,-ot*.36],[h*.62,ot*.36],[h*.16,ot*1.12],[-h*.34,ot*1.08],[-h*.68,ot*.86]],Ae=be.map(([W,tt])=>[W*.8-ze-h*.05,tt*.78]),yt=be.map(([W,tt])=>[W*1.02,tt*1.02]);if(E(_t,jm(be.map(([W,tt])=>[W*.86,tt*.86]),yt,.05,p*.36),c.ana),E(_t,jm(yt,Ae,p*.36,p),c.ana),E(_t,rt(.25,.28,.13,18),c.koyu,-h*.12,p+.05,-ot*.34),E(_t,rt(.2,.2,.05,18),c.acik,-h*.12,p+.13,-ot*.34),E(_t,ft(.18,.13,.2,.03),Y.siyah,h*.12,p+.05,ot*.3),r>=2){let W=-h*(r<=2?.52:r<=4?.7:.8);[.12,.3].forEach(tt=>E(_t,ft(.04,.04,ot*1.5,.01),Y.koyu,W-.12,tt+.08,0)),[-1,-.33,.33,1].forEach(tt=>E(_t,ft(.04,.28,.04,.01),Y.koyu,W-.12,.29,tt*ot*.74)),E(_t,rt(.12,.12,ot*1.25,12),Y.bez,W+.04,.3,0,Math.PI/2),[-.4,.4].forEach(tt=>E(_t,rt(.127,.127,.05,12),Y.koyu,W+.04,.3,tt*ot,Math.PI/2))}r>=3&&[-1,1].forEach(W=>{for(let tt=0;tt<3;tt++)E(_t,rt(.055,.055,.24,10),Y.koyu,h*.12+tt*.13,p*.55,W*(ot*1),W*.9,0,-.5)}),r>=5&&!o&&!l.zh&&[-1,1].forEach(W=>{for(let tt=0;tt<3;tt++)E(_t,ft(.3,.22,.12,.03),c.koyu,-h*.26+tt*.34,p*.5,W*ot*1.04,W*-.25,0,0)}),(r>=3||a.mk)&&(E(_t,rt(.012,.022,1+r*.06,6),Y.siyah,-h*.46,p+.42,ot*.5,0,0,.09),E(_t,rt(.05,.06,.1,10),Y.koyu,-h*.42,p*.95,ot*.5));let Ct=Qm[r+o]||(Qm[r+o]=Ti(128,96,W=>{W.fillStyle="rgba(244,240,228,.92)",W.font='900 84px "Arial Black",Arial,sans-serif',W.textAlign="center",W.textBaseline="middle",W.fillText(String(r+o).padStart(2,"0"),64,52)})),Rt=new qn({map:Ct,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),Kt=p*.66,Ut=Math.atan2(ot*.22,p*.64);[-1,1].forEach(W=>{let tt=W*(ot*1*(1.02-(Kt-p*.36)/(p*.64)*.24)+.03);E(_t,new In(p*.6,p*.45),Rt,-h*.12,Kt,tt,W>0?-Ut:Ut,W>0?0:Math.PI,0)}),_.clear(),E(_,ft(.06,.36,.56,.02),c.koyu,M-.06,w+f*.5,0);let de=null;if(t.pl){let W=Ti(320,84,tt=>{tt.fillStyle="#EDEFF0",tt.fillRect(0,0,320,84),tt.strokeStyle="#22282C",tt.lineWidth=7,tt.strokeRect(4,4,312,76),tt.fillStyle="#2F5C96",tt.fillRect(8,8,26,68),tt.fillStyle="#22282C",tt.font="900 54px Arial,sans-serif",tt.textAlign="center",tt.textBaseline="middle",tt.fillText(t.pl,176,45,268)});de=new qn({map:W,roughness:.6}),E(_,new In(1.06,.28),de,M-(l.zh>1?.46:l.mt>1?.36:.12),w+(l.mt>1||l.zh>1?0:f*.5),0,0,-Math.PI/2,0)}else E(_,new In(.46,.34),Rt,M-.096,w+f*.5,0,0,-Math.PI/2,0);m.add(_);let jt=new At;if(a.mk){E(_t,rt(.05,.07,.24,10),Y.koyu,h*.02,p+.1,ot*.02),jt.position.set(h*.02,p+.26,ot*.02);let W=new At;E(W,ft(.46,.2,.2,.03),Y.koyu),E(W,ft(.2,.2,.16,.02),Y.pirinc,-.05,-.02,.18),[-.05,.05].forEach(tt=>E(W,rt(.026,.026,.6,10),Y.celik,.5,.02,tt,0,0,Math.PI/2)),E(W,ft(.09,.12,.2,.02),Y.siyah,.8,.02,0),E(W,ft(.05,.34,.5,.02),c.koyu,.2,.05,0),jt.add(Se(W)),kt.add(jt)}if(a.rk){let W=new At;E(W,ft(.95,.5,.96,.05),c.ana),E(W,ft(.06,.52,.98,.02),Y.siyah,.46,0,0),E(W,ft(.06,.52,.98,.02),c.koyu,-.46,0,0),[-.12,.12].forEach(tt=>[-.24,.24].forEach(Tt=>{E(W,rt(.1,.1,.1,14),Y.beyaz,.5,tt,Tt,0,0,Math.PI/2),E(W,new vn(.1,.24,14),Y.kirmizi,.66,tt,Tt,0,0,-Math.PI/2),E(W,rt(.105,.105,.04,14),Y.siyah,-.48,tt,Tt,0,0,Math.PI/2)})),W.position.set(-h*.42,p+.42,0),W.rotation.z=.3,_t.add(W),E(_t,ft(.24,.26,.3,.03),Y.koyu,-h*.4,p+.08,0)}if(kt.add(Se(_t)),a.hv){let W=new At;E(W,ft(.5,.12,.5,.03),Y.koyu),E(W,rt(.15,.17,.95,18),Y.celik,.16,.46,0,0,0,-.35),E(W,rt(.185,.185,.12,18),Y.koyu,.3,.86,0,0,0,-.35),E(W,rt(.115,.115,.13,16),Y.siyah,.305,.875,0,0,0,-.35),E(W,rt(.03,.03,.7,8),Y.koyu,.36,.34,.12,.2,0,.3),E(W,rt(.03,.03,.7,8),Y.koyu,.36,.34,-.12,-.2,0,.3);let tt=Se(W);tt.position.set(M+.42,b+.06,-y*.62),m.add(tt)}let pe=new At;pe.position.set(h*.26+h*.14,p*.5,0),kt.add(pe);let ae=new At,oe=(h*.24+(58+s*4.6)*u)*(o===2?1.22:1),J=(9+s*.85)*u,Bt=s>=8,Zt=Bt?J*.4:J*.5;E(ae,ft(.34,p*.5,Bt?J*2.6:J*2.1,.06),c.koyu,.06,0,0),(Bt?[-J*.62,J*.62]:[0]).forEach(W=>{if(E(ae,rt(Zt*.86,Zt*1.1,oe,18),Y.celik,oe/2,0,W,0,0,-Math.PI/2),E(ae,rt(Zt*.6,Zt*.6,.02,14),Y.siyah,oe+.004,0,W,0,0,-Math.PI/2),s>=2&&E(ae,rt(Zt*1.36,Zt*1.36,.46,18),c.ana,oe*.36+.24,0,W,0,0,-Math.PI/2),s>=4&&(E(ae,rt(Zt*1.55,Zt*1.55,.34,18),Y.koyu,oe-.16,0,W,0,0,-Math.PI/2),[-.24,-.1].forEach(tt=>E(ae,ft(.06,Zt*1.2,Zt*3.2,.01),Y.siyah,oe+tt,0,W)),E(ae,rt(Zt*.8,Zt*.8,.03,14),Y.siyah,oe+.01,0,W,0,0,-Math.PI/2)),a.ry)for(let tt=0;tt<4;tt++)E(ae,rt(Zt*1.42,Zt*1.42,.08,18),Y.isin,oe*.36+.6+tt*.17,0,W,0,0,-Math.PI/2)});let Ie=Se(ae);pe.add(Ie);let Pt=new nn,en=new Ii,le=rn(0,0,1),ve=rn(0,0,0),F=rn(1,1,1),R=null,st={kok:g,kule:kt,namlu:pe,olcu:{L:d*i.s,yuk:(b+p)*i.s,en:(y+.15)*i.s,tepe:(b+p+Math.max(he.tepe,a.rk?.75:a.mk?.4:.2))*i.s,bic:l.db?(P+.85)*i.s:0},bic:he.bic,uz:oe,goz:rn(h*.34,p+.62,0),icGor(W,tt){kt.children.forEach(Tt=>{Tt!==pe&&(Tt.visible=!W)}),W&&!R&&(R=new se(new yn(.07,.1,oe,14).rotateZ(-Math.PI/2).translate(oe/2,0,0),new qn({color:7239549,roughness:.7})),pe.add(R)),R&&R.material.color.set(tt?11845316:7239549),pe.children.forEach(Tt=>{Tt.visible=Tt===R?!!W:!W})},guncelle(W,tt,Tt){he.adim(W,Tt),et&&et.adim(W/i.s),N.offset.x=W/i.s/.62%1,en.setFromAxisAngle(le,-W/i.s/ct),xt.forEach(([Dt,pt,mt,Lt],K)=>{Pt.compose(ve.set(Dt,pt,mt),en,F.set(Lt,Lt,1)),bt.forEach(vt=>vt.setMatrixAt(K,Pt))}),bt.forEach(Dt=>{Dt.instanceMatrix.needsUpdate=!0}),Ie.position.x=-tt,jt.rotation.z=pe.rotation.z*.9},ucu(W){return g.updateMatrixWorld(!0),pe.localToWorld(W.set(oe+.08,0,0))},mili(W){return g.updateMatrixWorld(!0),pe.getWorldPosition(W)},mkUcu(W){return jt.localToWorld(W.set(.8,0,0))},rkUcu(W){return kt.localToWorld(W.set(-h*.3,p+.7,0))},hvUcu(W){return m.localToWorld(W.set(M+.7,b+1,-y*.62))},at(){ui(g),U.dispose(),N.dispose(),Rt.dispose(),de&&(de.map.dispose(),de.dispose())}};return st.guncelle(0,0,0),st}var _h=[["K\u0131rm\u0131z\u0131",11090478],["Turuncu",12871722],["Sar\u0131",13213747],["Ye\u015Fil",5143098],["Turkuaz",3114368],["Mavi",3106467],["Lacivert",2570335],["Mor",6768271],["Pembe",12146815],["Beyaz",13225939],["Gri",7107964],["Siyah",2830132]],eg=Yt(5204856,{roughness:.2,metalness:.4}),dn=Math.PI,sa=[-1,1],Wd={};function ng(n){if(!Wd[n]){let t=new Qt(_h[n][1]),e=t.clone().lerp(new Qt(16777215),.28),i=t.clone().multiplyScalar(.55);Wd[n]={ana:Yt(t,{roughness:.42,metalness:.15}),acik:Yt(e,{roughness:.45}),koyu:Yt(i,{roughness:.55})}}return Wd[n]}function ig(n,t,e=.34,i=3.1){E(n,rt(e,e,i,28),Y.beyaz,0,0,0,0,0,-dn/2),[-.36,.2].forEach(s=>E(n,rt(e*1.015,e*1.015,i*.085,28),t.ana,i*s,0,0,0,0,-dn/2)),E(n,rt(e*1.02,e*1.02,.05,28),Y.koyu,i*.38,0,0,0,0,-dn/2);let r=[];for(let s=0;s<=14;s++)r.push(new Et(e*Math.cos(s/14*dn/2)**.8,s/14*e*2.9));E(n,new ts(r,28),t.ana,i/2,0,0,0,0,-dn/2),E(n,rt(e*.72,e*.9,.24,24),Y.koyu,-i/2-.1,0,0,0,0,-dn/2),E(n,rt(e*.6,e*.6,.03,20),Y.siyah,-i/2-.22,0,0,0,0,-dn/2);for(let s=0;s<4;s++){let a=new se(Oe(Ge([[-i/2-.12,e*.9],[-i/2+.72,e*.9],[-i/2+.2,e*2.15],[-i/2-.12,e*2.15]]),.05,.012),t.ana),o=new At;o.rotation.x=s*dn/2+dn/4,o.add(a),n.add(o)}}function rg(n,t){let e=ng(t.fr||0),i=t.fs||0,r=t.pr||{},s=.92+(t.gv||1)*.055,a=new At,o=new At;o.rotation.y=dn/2,o.scale.setScalar(s),a.add(o);let l=new At,c=1.18,u=.47,d=[2.05,.82,-1.3,-2.32],f=u;if(E(l,ft(5.7,.26,1,.04),Y.koyu,-.1,.8,0),E(l,ft(4.2,.13,2*c,.03),e.koyu,-.92,1.12,0),E(l,ft(4.1,.05,2*c-.24,.02),Y.celik,-.92,1.2,0),sa.forEach(U=>{[[-1.81,2.1],[.82,1.12]].forEach(([q,et])=>{E(l,ft(et,.07,.5,.02),e.ana,q,1.03,U*(c-.2))}),E(l,ft(.9,.42,.34,.04),e.ana,-.22,.78,U*(c-.16)),E(l,ft(.7,.05,.02,.01),Y.krom,-.22,.86,U*(c+.02)),E(l,ft(.18,.74,.2,.03),Y.koyu,-2.92,.78,U*(c-.1)),E(l,rt(.17,.2,.08,14),Y.celik,-2.92,.36,U*(c-.1)),E(l,ft(.05,.14,.3,.02),Y.stop,-3,1.12,U*(c-.3)),E(l,ft(4,.05,.03,.01),Y.beyaz,-.92,1.12,U*(c+.005))}),E(l,Oe(Ge([[1.22,.62],[2.86,.62],[2.98,.86],[2.95,1.28],[2.66,2.06],[2.5,2.14],[1.22,2.14]]),2*c-.06,.06),e.ana),E(l,ft(1.2,.07,2*c-.3,.03),e.acik,1.86,2.16,0),E(l,ft(.03,.74,2*c-.42,.01),eg,2.845,1.67,0,0,0,.356),E(l,ft(.05,.76,.06,.01),e.koyu,2.85,1.67,0,0,0,.356),[1.24,1.12,1].forEach(U=>E(l,ft(.05,.05,1.25,.015),Y.koyu,2.985,U,0)),E(l,ft(.24,.26,2*c+.08,.05),Y.koyu,2.98,.6,0),sa.forEach(U=>{E(l,Oe(Ge([[1.62,1.36],[2.72,1.36],[2.5,1.98],[1.62,1.98]]),.03,.01),eg,0,0,U*(c-.025)),E(l,ft(.02,1.2,.02,.005),e.koyu,1.5,1.4,U*(c-.02)),E(l,ft(.18,.04,.03,.01),Y.krom,1.72,1.24,U*(c-.01)),E(l,ft(.6,.06,.16,.02),Y.celik,1.55,.6,U*(c-.04)),E(l,rt(.12,.12,.06,18),Y.far,2.99,.98,U*(c-.27),0,0,-dn/2),E(l,ft(.05,.1,.14,.02),Y.pirinc,2.98,.78,U*(c-.2)),E(l,rt(.02,.02,.34,6),Y.siyah,2.7,1.9,U*(c+.1),U*.9),E(l,ft(.07,.36,.18,.03),Y.siyah,2.7,1.72,U*(c+.2)),E(l,rt(.07,.07,1.25+(i>1?.3:0),14),Y.krom,1.06,1.8,U*(c-.24)),E(l,rt(.095,.095,.55,14),Y.koyu,1.06,1.6,U*(c-.24)),i>1&&(E(l,rt(.07,.07,1.55,14),Y.krom,.86,1.95,U*(c-.24)),E(l,ft(.3,.3,.3,.05),e.koyu,.96,1.36,U*(c-.24)))}),[-.6,-.3,0,.3,.6].forEach(U=>E(l,ft(.12,.07,.14,.02),Y.pirinc,2.4,2.21,U)),r.db){let U=r.db;E(l,Oe(Ge([[.2,0],[.12,.32],[.1,.58],[.16,.86],[.24,.84],[.17,.58],[.19,.32],[.28,.02]]),2*c+.36,.015),U>2?e.ana:Y.celik,3.2,.12,0),E(l,ft(.08,.1,2*c+.36,.02),Y.krom,3.44,.14,0),sa.forEach(q=>E(l,ft(.6,.12,.12,.02),Y.koyu,3.05,.46,q*.62))}t.kit==="snorkel"&&(E(l,rt(.09,.09,1.7,14),Y.koyu,1.32,2.4,-c+.02),E(l,rt(.09,.09,.3,12),Y.koyu,1.44,3.22,-c+.02,0,0,dn/2)),t.kit==="filtre"&&(E(l,rt(.24,.24,.5,18),Y.pirinc,.96,2.35,0),E(l,rt(.28,.28,.08,18),Y.koyu,.96,2.62,0)),r.zh&&sa.forEach(U=>{for(let q=0;q<3;q++)E(l,ft(.42,.44,.06,.02),r.zh>2?Y.pirinc:e.koyu,-2.4+q*.5,1.4,U*(c-.01))});let h=null;if(E(l,ft(.05,.36,1.2,.02),Y.siyah,-3.03,.9,0),t.pl){let U=Ti(320,84,et=>{et.fillStyle="#EDEFF0",et.fillRect(0,0,320,84),et.strokeStyle="#22282C",et.lineWidth=7,et.strokeRect(4,4,312,76),et.fillStyle="#2F5C96",et.fillRect(8,8,26,68),et.fillStyle="#22282C",et.font="900 54px Arial,sans-serif",et.textAlign="center",et.textBaseline="middle",et.fillText(t.pl,176,45,268)});h=new qn({map:U,roughness:.6});let q=E(o,new In(1.06,.28),h,-3.065,.9,0,0,-dn/2,0);q.userData.dis=1}o.add(Se(l));let p=new At;E(p,rt(u,u,.42,26),Y.lastik,0,0,0,dn/2),E(p,rt(u*.6,u*.6,.44,22),e.acik,0,0,0,dn/2),E(p,rt(u*.24,u*.28,.49,14),Y.krom,0,0,0,dn/2);for(let U=0;U<6;U++)E(p,rt(u*.09,u*.09,.46,8),Y.siyah,Math.cos(U*1.047)*u*.43,Math.sin(U*1.047)*u*.43,0,dn/2);if(r.kp||t.kit==="zincir")for(let q=0;q<8;q++)E(p,ft(.06,.05,.46,.01),t.kit==="zincir"?Y.krom:Y.koyu,Math.cos(q*2*dn/8)*u*1,Math.sin(q*2*dn/8)*u*1,0,0,0,q*2*dn/8+dn/2);let y=[];d.forEach(U=>sa.forEach(q=>y.push([U,f,q*(c-.18)])));let g=Se(p).children.slice().map(U=>{let q=new bi(U.geometry,U.material,y.length);return q.receiveShadow=!0,q.castShadow=!1,o.add(q),q}),m=new At;m.position.set(-1.95,1.22,0),o.add(m);let _=new At;E(_,rt(.72,.8,.16,28),Y.koyu,0,.06,0),E(_,ft(.9,.22,1.3,.04),e.koyu,0,.22,0),sa.forEach(U=>{E(_,Oe(Ge([[-.38,.2],[.38,.2],[.14,1.36],[-.14,1.36]]),.13,.03),e.ana,0,0,U*.56),E(_,rt(.13,.13,.2,16),Y.krom,0,1.24,U*.6,dn/2)}),m.add(Se(_));let w=new At;w.position.set(0,1.24,0),m.add(w);let b=new At,P=2.55;E(b,ft(3.5,.12,.62,.03),e.koyu,1.05,-.06,0),[-.3,.9,2.1].forEach(U=>E(b,Oe(Ge([[-.42,0],[.42,0],[.42,.34],[.33,.36],[.2,.14],[-.2,.14],[-.33,.36],[-.42,.34]]),.12,.02),Y.koyu,U,0,0,0,dn/2,0)),sa.forEach(U=>{E(b,rt(.15,.15,2.3,18),e.ana,1.35,.02,U*.42,0,0,-dn/2),E(b,rt(.165,.165,.14,18),Y.koyu,2.45,.02,U*.42,0,0,-dn/2),E(b,rt(.12,.12,.02,16),Y.siyah,2.53,.02,U*.42,0,0,-dn/2),E(b,rt(.165,.165,.1,18),Y.koyu,.24,.02,U*.42,0,0,-dn/2)});let M=Se(b);w.add(M);let x=new At,T=.5;(i>2?[-.4,.4]:[0]).forEach(U=>{let q=new At;ig(q,e,i>2?.32:.42,i>2?3.1:3.4),q.position.set(1.15,i>2?T:T+.08,U),x.add(q)});let O=Se(x);if(w.add(O),r.rd){let U=new At;E(U,rt(.05,.06,.5,10),Y.koyu,1.5,2.42,.7),E(U,new Sn(.3,18,8,0,7,0,1.1).rotateZ(-dn/2),Y.beyaz,1.4,2.76,.7),o.add(Se(U))}let L=new nn,G=new Ii,C=rn(0,0,1),B=rn(0,0,0),D=rn(1,1,1),V=null,Z=1,N={kok:a,kule:m,namlu:w,olcu:{L:6.1*s,yuk:3*s,en:(c+.06)*s,tepe:3.5*s,bic:r.db?3.5*s:0},bic:null,uz:P,kamyon:1,goz:rn(1,1.95,0),fuzeDolu(U){Z=U,(!V||!V.visible)&&(O.visible=U>.04),O.position.x=-(1-U)*1.1},icGor(U,q){o.children.forEach(et=>{et!==m&&(et.visible=!U)}),m.children.forEach(et=>{et!==w&&(et.visible=!U)}),U&&!V&&(V=new se(new yn(.07,.1,P,14).rotateZ(-dn/2).translate(P/2,0,0),new qn({roughness:.7})),w.add(V)),V&&V.material.color.set(q?11845316:7239549),w.children.forEach(et=>{et.visible=et===V?!!U:!U}),U||N.fuzeDolu(Z)},guncelle(U,q){G.setFromAxisAngle(C,-U/s/u),y.forEach(([et,ut,Xt],$t)=>{L.compose(B.set(et,ut,Xt),G,D),g.forEach(ct=>ct.setMatrixAt($t,L))}),g.forEach(et=>{et.instanceMatrix.needsUpdate=!0}),M.position.x=-q*.4},ucu(U){return a.updateMatrixWorld(!0),w.localToWorld(U.set(P+.08,0,0))},mili(U){return a.updateMatrixWorld(!0),w.getWorldPosition(U)},mkUcu(U){return m.localToWorld(U.set(.6,1.5,0))},rkUcu(U){return w.localToWorld(U.set(1.6,T,0))},hvUcu(U){return o.localToWorld(U.set(-2.4,2,0))},at(){ui(a),h&&(h.map.dispose(),h.dispose())}};return N.guncelle(0,0),N}var Xd={};_h.forEach((n,t)=>{[["fz",.4,2.8],["kf",.13,.85]].forEach(([e,i,r])=>{Xd[e+t]=()=>{let s=new At,a=new At;return ig(a,ng(t),i,r),a.rotation.y=dn/2,s.add(a),Se(s)}})});var GS=Yt(3817800,{roughness:.5,metalness:.25}),VS=Yt(5860165,{roughness:.6}),Kd=Yt(12083502,{roughness:.6}),sg=Yt(2372412,{roughness:.2,metalness:.3}),Yd=Yt(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),WS=new Ei({color:2764595});function XS(n,t){let e=new At,i=new At,r=[],s=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?VS:GS,l=null;E(i,ft(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),E(i,ft(.26,.1,.46,.04),Y.celik,0,.13,.04),E(i,ft(.3,.13,.16,.05),sg,0,.02,-.4),E(i,ft(.05,.05,.1,.01),Y.stop,0,.06,.42),E(i,rt(.012,.012,.3,6),Y.siyah,.09,.28,.2);for(let c=0;c<s;c++){let u=(c+.5)*Math.PI*2/s,d=Math.sin(u)*a,f=Math.cos(u)*a;E(i,ft(.07,.06,a,.02),c%2?Y.siyah:o,d/2,.03,f/2,0,u,0),E(i,rt(.055,.075,.16,12),Y.celik,d,.08,f),E(i,rt(.078,.078,.03,12),c%2?Kd:Y.koyu,d,.02,f);let h=new At;E(h,new _s(.33,22),Y.pervane,0,0,0,-Math.PI/2),E(h,ft(.6,.012,.05,.005),WS),E(h,rt(.03,.03,.05,8),Y.krom),h.position.set(d,.19,f),h.userData.y=c%2?1:-1,e.add(h),r.push(h)}if([-1,1].forEach(c=>{E(i,rt(.018,.018,.26,6),Y.siyah,c*.2,-.2,-.16,0,0,c*.3),E(i,rt(.018,.018,.26,6),Y.siyah,c*.2,-.2,.18,0,0,c*.3),E(i,rt(.02,.02,.62,6),Y.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")E(i,ft(.24,.1,.3,.03),Y.koyu,0,-.14,0),l=Zd(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(E(i,rt(.035,.035,.5,10),Y.celik,.12,-.13,-.28,Math.PI/2),E(i,ft(.14,.12,.26,.03),Y.koyu,.12,-.12,-.02),E(i,new Sn(.085,14,10),sg,-.11,-.13,-.3),t){E(i,ft(.18,.13,.34,.04),Y.beyaz,0,.24,-.1),E(i,rt(.045,.06,.24,14),Y.koyu,0,.24,-.36,-Math.PI/2),E(i,rt(.034,.034,.03,12),Yd,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)E(i,rt(.075,.075,.03,14),Yd,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>E(i,ft(.03,.16,.2,.01),Y.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>E(i,ft(.26,.02,.18,.01),Yd,c*.3,.1,.2,0,0,c*.25))}return e.add(Se(i)),e.traverse(c=>{c.isMesh&&c.material!==Y.pervane&&(c.castShadow=!0)}),{g:e,perv:r,bomba:l}}function Zd(){let n=new At;return E(n,new Sn(.2,16,12).scale(1,1.25,1),Y.koyu),E(n,rt(.205,.205,.05,16),Kd,0,.02,0),E(n,rt(.05,.12,.16,10),Y.celik,0,.27,0),[0,1].forEach(t=>E(n,ft(t?.02:.3,.14,t?.3:.02,.005),Kd,0,.33,0)),Se(n)}var Ur=Math.sin,ag=(n,t)=>Math.max(-t,Math.min(t,n));function og(n){let t={},e=new Cn({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new se(new yn(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),r=new se(i.geometry,new Cn({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,r.scale.set(.4,.4,1),i.add(r),n.add(i);let s=rn(0,0,0),a=rn(0,0,0);function o(p,y){[["sl",p>=0,p],["bd",!!y,0]].forEach(([g,m,_])=>{let w=t[g];if(w&&(!m||w.lz!==_)&&(w.g.parent&&w.g.parent.remove(w.g),w.g.traverse(b=>{b.isMesh&&b.geometry.dispose()}),delete t[g]),m&&!t[g]){let b=XS(g,Math.max(0,_));t[g]=Object.assign(b,{t:g,lz:_,p:rn(0,0,0),v:rn(0,0,0),a:rn(0,0,0),y:0,rx:0,rz:0,faz:g==="sl"?0:2.4}),b.bomba&&(b.bomba.visible=!0),n.add(b.g)}})}let l=p=>{Object.values(t).forEach(y=>{y.g.parent!==p&&p.add(y.g)})};function c(p,y,g){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*y*13})}function u(p,y,g){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(_=>{let w=_.t==="sl"?-1:1;_.g.position.set(w*(m.en+.75),m.tepe*.8+.5+Ur(y*1.3+_.faz)*.12,_.t==="sl"?-.6:.9),_.g.rotation.set(Ur(y*.9+_.faz)*.05,w*.12+Ur(y*.5)*.1,Ur(y*1.1+_.faz)*.05),_.g.scale.setScalar(1.05),c(_,g||.016)})}function d(p,y,g,m){p.p.set(y,g,m),p.v.set(0,0,0)}function f(p,y,g,m,_,w,b){l(n);let P=w+p.faz*3;s.set(y.x+Ur(P*1.1)*.22+Ur(P*2.3)*.08+(b||0)*.25,y.y+Ur(P*1.7)*.14,y.z+Ur(P*.9+1)*.2).sub(p.p);let M=s.length(),x=Math.min(M*2.6,m);s.multiplyScalar(M>.001?x/M:0).sub(p.v).multiplyScalar(3.4);let T=s.length();T>16&&s.multiplyScalar(16/T),p.a.lerp(s,1-Math.exp(-_*9)),p.v.addScaledVector(p.a,_),p.p.addScaledVector(p.v,_);let L=Math.atan2(-(g.x-p.p.x),-(g.z-p.p.z))-p.y;L=Math.atan2(Ur(L),Math.cos(L));let G=L*(1-Math.exp(-_*4));p.y+=G;let C=Ur(p.y),B=Math.cos(p.y),D=-(p.a.x*C+p.a.z*B),V=-(p.v.x*C+p.v.z*B),Z=p.a.x*B-p.a.z*C,N=p.v.x*B-p.v.z*C;return p.rx+=(ag(-D*.034-V*.026,.62)-p.rx)*(1-Math.exp(-_*7)),p.rz+=(ag(-Z*.034-N*.026-(b||0)*.08,.6)-p.rz)*(1-Math.exp(-_*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,_),M}function h(p,y,g,m,_){if(i.visible=_>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-y,a.y*2-g,a.z*2-m);let w=Math.hypot(y-a.x,g-a.y,m-a.z),b=.8+(p.lz||1)*.3;i.scale.set(b,b,w),e.opacity=.5*_,r.material.opacity=.6*_}return{L:t,kur:o,bag:l,evde:u,birak:d,uc:f,lazer:h,lazerKapa:()=>{i.visible=!1},namlu:(p,y)=>y.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var YS=[Yt(7241612,{roughness:.55,metalness:.25}),Yt(9071429,{roughness:.75}),Yt(6190432,{roughness:.6,metalness:.15})],KS=Yt(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),qd={};function ZS(n,t){let e=n+"|"+t;if(qd[e])return qd[e];let i=YS[n%3],r=new At,s=new At,a=new At;return[-1,1].forEach(o=>{E(r,ft(.36,.5,1.7,.16),Y.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{E(r,rt(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),E(r,rt(.07,.07,.42,10),Y.celik,o*.62,.27,l,0,0,Math.PI/2)})}),E(r,ft(.95,.3,1.3,.06),Y.koyu,0,.45,0),E(r,rt(.2,.26,.3,14),Y.celik,0,.7,0),E(s,ft(1.35,1.25,.85,.1),i,0,1.45,-.55),E(s,ft(1.42,.12,.92,.03),Y.koyu,0,2.02,-.55),E(s,ft(1.42,.12,.92,.03),Y.koyu,0,.92,-.55),[-1,1].forEach(o=>{E(s,rt(.2,.2,.2,14),Y.celik,o*.78,1.78,-.55,0,0,Math.PI/2),E(s,rt(.05,.05,.6,8),Y.koyu,o*.42,1.75,-1.05)}),E(s,rt(.13,.16,.18,12),Y.celik,0,2.15,-.55),E(s,ft(.86,.6,.66,.1),i,0,2.52,-.52),E(s,ft(.7,.24,.06,.03),Y.siyah,0,2.58,-.18),[-1,1].forEach(o=>{E(s,rt(.085,.085,.05,16),KS,o*.18,2.58,-.14,Math.PI/2),E(s,ft(.08,.26,.26,.03),Y.koyu,o*.47,2.52,-.52)}),E(s,rt(.018,.018,.42,6),Y.siyah,.26,3,-.6),E(s,new Sn(.06,10,8),Y.kirmizi,.26,3.22,-.6),E(s,ft(.36,.05,.04,.01),Y.celik,0,2.33,-.18),E(s,ft(.2,.86,.24,.05),i,-.86,1.38,-.5),E(s,Oe(Ge([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),Y.celik,-.86,.86,-.5),t?(E(a,ft(.26,.26,.5,.06),i,0,0,0),E(a,rt(.17,.2,.9,16),Y.celik,0,0,.6,Math.PI/2),E(a,rt(.22,.22,.12,16),Y.koyu,0,0,1,Math.PI/2),E(a,rt(.15,.15,.13,14),Y.siyah,0,0,1,Math.PI/2),E(a,new Sn(.24,14,10),Y.pirinc,0,.26,.05)):(E(a,ft(.2,.2,.86,.05),i,0,0,.3),E(a,rt(.1,.1,.24,12),Y.celik,0,0,.78)),qd[e]={alt:Se(r),ust:Se(s),kol:Se(a)}}function Pl(n,t){let e=ZS(n,t),i=new At,r=e.alt.clone(),s=e.ust.clone(),a=e.kol.clone();return a.position.set(.9,1.76,-.55),s.add(a),i.add(r,s),{g:i,alt:r,ust:s,kol:a}}function kl(){let n=new se(new Pr(.95,1.25,36).rotateX(-Math.PI/2),new Cn({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var zr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function lg(n,t,e){let i=new Cr,r=new On(42,1,.3,200);i.environment=e,i.environmentIntensity=.42;let s=new Es(16777215,8091498,1.35),a=new Ts(16773852,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),a.shadow.normalBias=.05,i.add(s,a,a.target);let o=Ti(64,64,M=>{let x=M.createRadialGradient(32,32,2,32,32,31);x.addColorStop(0,"rgba(255,255,255,.95)"),x.addColorStop(.5,"rgba(255,255,255,.5)"),x.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=x,M.fillRect(0,0,64,64)}),l=[];for(let M=0;M<40;M++){let x=new Zs(new ys({map:o,transparent:!0,opacity:0,depthWrite:!1}));x.visible=!1,i.add(x),l.push({m:x,t:9})}let c=0,u=(M,x,T,O,L,G=0,C=.5,B=0)=>{let D=l[c++%40];Object.assign(D,{t:0,r:O,vx:G,vy:C,vz:B}),D.m.material.color.set(L),D.m.position.set(M,x,T),D.m.visible=!0},d=null,f=Yt(16777215,{roughness:1,vertexColors:!0}),h=Yt(8017974,{roughness:.95}),p=Yt(13213802,{roughness:.9}),y=Yt(8225414,{roughness:1,flatShading:!0});function g(M,x,T,O){E(M,rt(.14,.2,1,8),h,x,.5,T),[0,1,2].forEach(L=>E(M,new vn(1.5-L*.38,1.6,9),O?m[1]:m[0],x,1.5+L*.95,T))}let m=[Yt(5204803,{roughness:1,flatShading:!0}),Yt(12175564,{roughness:1,flatShading:!0})];function _(M,x,T,O){P();let L=M==="kp"||M==="t1",G=M==="t2",C=n.rng(x*31+M.charCodeAt(0)*7),B=new At,D=T.olcu;i.add(B);let V=L?12898520:G?14529416:11122877;i.background=new Qt(V),i.fog=new xs(V,26,95);let Z=M==="kp"?xt=>1.25*Math.exp(-((xt+15)**2)/14):()=>0,N=new In(130,150,40,150).rotateX(-Math.PI/2).translate(0,0,-45),U=N.attributes.position,q=new Float32Array(U.count*3),et=new Qt(L?13030106:G?12947292:7635021),ut=new Qt(L?11715020:G?11763021:6648127),Xt=new Qt;for(let xt=0;xt<U.count;xt++){let bt=U.getX(xt),kt=U.getZ(xt);U.setY(xt,Z(kt)+zr(12,45,Math.abs(bt))*5),Xt.copy(et).lerp(ut,.5+.5*Math.sin(bt*.31+kt*.17)*Math.sin(bt*.07-kt*.23)),q.set([Xt.r,Xt.g,Xt.b],xt*3)}N.setAttribute("color",new Nn(q,3)),N.computeVertexNormals();let $t=new se(N,f);$t.receiveShadow=!0,B.add($t);let ct=new At;for(let xt=0;xt<26;xt++){let bt=(xt%2?1:-1)*(9+C()*16),kt=12-xt*4+C()*3;if(G||C()<.25){let _t=E(ct,new Ji(.6+C()*.9,0),y,bt,.3,kt,C()*3,C()*3,0);_t.scale.y=.7}else g(ct,bt,kt,L)}if(B.add(Se(ct)),d={tur:M,as:x,T,q:B,t:0,yol:0,v:0,ses:O,tepe:Z,sure:5.8,es:T.kok.parent,is:0,kar:L,n:0,x:0},i.add(T.kok),T.kule.rotation.y=0,T.namlu.rotation.z=.1,M==="db"){d.kut=[];for(let xt=0;xt<2+x;xt++){let bt=new At,kt=.36+C()*.12,_t=4.6+C()*1.6;E(bt,rt(kt,kt,_t,14),h,0,0,0,0,0,Math.PI/2),[-1,1].forEach(ze=>E(bt,rt(kt*.9,kt*.9,.03,14),p,ze*_t/2,0,0,0,0,Math.PI/2));let ot=Se(bt);ot.position.set((C()-.5)*.8,kt,-D.L/2-6-xt*2.4),B.add(ot),d.kut.push({m:ot,r:kt})}}if(M==="zh"){let xt=Pl(1,1);xt.g.position.set(-3.5,0,-15),xt.g.rotation.y=-.2,B.add(xt.g),d.rb=xt,d.top=[]}if(M==="pj"){d.hd=[-.42,0,.42].map((bt,kt)=>{let _t=new At;E(_t,rt(.9,.9,.12,24),Y.beyaz,0,1.7,0,Math.PI/2),E(_t,rt(.6,.6,.13,24),Y.kirmizi,0,1.7,.01,Math.PI/2),E(_t,rt(.27,.27,.14,20),Y.beyaz,0,1.7,.02,Math.PI/2),E(_t,_e(.14,1.6,.1),h,0,.8,-.05);let ot=Se(_t),ze=15+kt*1.5;return ot.position.set(-Math.sin(bt)*ze,-3,-Math.cos(bt)*ze),B.add(ot),{m:ot,a:bt,g:0}});let xt=new yn(.12,1.5+x*.35,15,24,1,!0).translate(0,-7.5,0).rotateX(Math.PI/2);d.isin=new se(xt,new Cn({color:16774095,transparent:!0,opacity:.2,depthWrite:!1,side:ci})),d.isin.position.set(T.olcu.L*.1,0,0),B.add(d.isin)}M==="rd"&&(d.hd=[[-5,-9],[4.5,-12],[-1,-16]].slice(0,x).map(([xt,bt])=>{let kt=E(B,new Ji(1.7,0),y,xt,.8,bt);kt.scale.set(1.2,.8,.8),kt.castShadow=!0;let _t=Pl(xt>0?2:0,0);_t.g.position.set(xt,0,bt-1.6),B.add(_t.g);let ot=E(B,new vn(.34,.7,4).rotateX(Math.PI),Yt(14263083),xt,5,bt-1.6);return ot.scale.setScalar(.001),{o:ot,u:Math.hypot(xt,bt),g:0}}),d.hlk=new se(new Pr(.94,1,64).rotateX(-Math.PI/2),new Cn({color:5148579,transparent:!0,opacity:.55,depthWrite:!1})),d.hlk.position.y=.08,B.add(d.hlk),d.sure=5.4),M[0]==="t"&&(d.yol=-11,d.sure=6.6),M==="mt"&&(d.sure=5.2)}function w(M){if(!d)return!0;let x=d,T=x.T,O=T.olcu;x.t+=M;let L=x.t,G=x.tur[0]==="t",C=x.tur==="db"?2.7:x.tur==="kp"?3.9:x.tur==="mt"?1.2+zr(.6,3,L)*(6+x.as*1.6):G?Math.min(6,Math.max(0,-x.yol)*1.6):0;x.v+=(C-x.v)*(1-Math.exp(-M*3)),x.yol+=x.v*M;let B=-x.yol,D=O.L*.4,V=x.tepe(B-D),Z=x.tepe(B+D);if(T.kok.position.set(0,Math.max((V+Z)/2,x.tepe(B)-.05),B),T.kok.rotation.set(Math.atan2(V-Z,2*D),0,0),(x.is-=M)<0&&x.v>.6){x.is=.09;let N=x.kar?15134193:11115650;[-1,1].forEach(U=>u(U*O.en*.82,.3+Z,B+O.L*.5,.35+x.v*.05,N,U*.4,.5+x.v*.08,1)),x.tur==="mt"&&[-1,1].forEach(U=>u(U*O.en*.6,O.yuk*.78,B+O.L*.52,.3,8750986,0,1.2,1.2))}if(x.tur==="db"){let U=B-O.bic-.1;x.kut.forEach(q=>{let et=q.m,ut=U-q.r;et.position.z>ut&&(et.rotation.x-=(et.position.z-ut)/q.r,q.deg||(q.deg=1,x.ses("tik"),u(et.position.x,.4,et.position.z,.8,11115650)),et.position.z=ut),q.deg&&(U=et.position.z-q.r)})}if(x.tur==="zh"){if(x.rb.kol.rotation.x=-(.2+.8*Math.max(0,Math.sin((L-.2)*3.3))),x.n<3&&L>.9+x.n*1.25){let N=E(x.q,new Sn(.42,16,12),Yt(10127978),-3.2,2.6,-14.4);N.castShadow=!0;let U=(x.n-1)*.5,q=O.yuk*.55,et=B-O.L*.5,ut=.95;x.top.push({m:N,vx:(U+3.2)/ut,vy:(q-2.6)/ut+4.9*ut,vz:(et+14.4)/ut,S:ut}),x.n++,x.ses("havan")}x.top.forEach(N=>{N.vy-=9.8*M,N.m.position.x+=N.vx*M,N.m.position.y+=N.vy*M,N.m.position.z+=N.vz*M,(N.S-=M)<=0&&!N.s&&(N.s=1,N.vz*=-.42,N.vx=-N.vx*.6-1.5,N.vy=4.5,x.ses("celik"),u(N.m.position.x,N.m.position.y,N.m.position.z,.5,12104872)),N.m.position.y<.42&&N.s&&(N.m.position.y=.42,N.vy=Math.abs(N.vy)*.45,N.vx*=.8,N.vz*=.8)})}if(x.tur==="pj"){let N=-.62+zr(.4,4.6,L)*1.24;T.kule.rotation.y=N,x.isin.position.set(0,O.yuk+.35,-.6),x.isin.rotation.set(-.1,N,0),x.hd.forEach(U=>{N>U.a-.1&&!U.s&&(U.s=1,x.ses("tam")),U.g+=((U.s?1:0)-U.g)*(1-Math.exp(-M*4)),U.m.position.y=-3+3*U.g,U.m.rotation.y=U.a})}if(x.tur==="rd"){let N=zr(.4,3.8,L)*21;x.hlk.scale.set(N+.01,1,N+.01),x.hlk.material.opacity=.55*(1-zr(15,21,N)),x.hd.forEach(U=>{N>U.u&&!U.s&&(U.s=1,x.ses("tam")),U.g+=((U.s?1:0)-U.g)*(1-Math.exp(-M*5)),U.o.scale.setScalar(Math.max(.001,U.g)),U.o.position.y=3.6+Math.sin(L*2)*.12,U.o.rotation.y=L})}if(G){if(T.kule.rotation.y=Math.sin(zr(2,5.4,L)*Math.PI*2)*.5,T.namlu.rotation.z=.08+zr(2.2,4.2,L)*.3-zr(4.6,5.6,L)*.2,L>4.3&&!x.ates){x.ates=1,x.gr=.32;let N=T.ucu(rn(0,0,0));for(let U=0;U<5;U++)u(N.x,N.y,N.z-U*.3,.45+U*.1,12171700,0,.5,-2-U);x.ses("top")}x.gr=(x.gr||0)*Math.exp(-M*9)}return T.guncelle(x.yol,x.gr||0,L),l.forEach(N=>{if(!N.m.visible)return;if(N.t+=M,N.t>1.5){N.m.visible=!1;return}N.m.position.x+=N.vx*M,N.m.position.y+=N.vy*M,N.m.position.z+=N.vz*M;let U=N.t/1.5;N.m.scale.setScalar(N.r*(1.6+U*3.4)),N.m.material.opacity=.6*Math.min(1,N.t*5)*(1-U)}),L>x.sure}function b(M,x){if(!d)return;let T=d,O=T.T.olcu,L=-T.yol,G=M<x?1.55:1,B=(6.5+O.L*.95)*G;r.aspect=M/x,r.updateProjectionMatrix();let D=-.72,V=O.yuk*1.05+1.2,Z=L,N=L-1.2,U=O.yuk*.5;T.tur==="pj"||T.tur==="rd"?(D=Math.PI-.5,V=O.yuk*1.9+1.5,N=L-6,U=1):T.tur==="zh"?(D=-1.35,V=O.yuk+1.4,N=L-1.6,B*=1.12):T.tur==="mt"?(D=2.45-zr(0,5,T.t)*.75,N=L+.6,U=O.yuk*.6):T.tur[0]==="t"?(D=-.9+zr(1,6.4,T.t)*1.7,Z=N=Math.min(L,3)*.6,V=O.yuk*.9+1,U=O.yuk*.62):D=-.82+T.t*.03,r.position.set(Math.sin(D)*B,V,Z-Math.cos(D)*B),r.lookAt(0,U,N),a.target.position.set(0,0,L-3),a.position.set(-9,17,L-12),t.render(i,r)}function P(){if(!d)return;let M=d;d=null,l.forEach(x=>{x.m.visible=!1}),i.remove(M.T.kok),M.T.kok.position.set(0,0,0),M.T.kok.rotation.set(0,0,0),M.es&&M.es.add(M.T.kok),ui(M.q)}return{basla:_,adim:w,ciz:b,bitir:P}}var cg=(n,t)=>t.fk?rg(n,t):tg(n,t),ur=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function ri(n){return so(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new Qt(e),r=t.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return t.setAttribute("color",new Nn(s,3)),t}))}var qS=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function ug(n,t){let e=new ph({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=js,e.toneMapping=xl,e.toneMappingExposure=.86;let i=new Cr,r=new On(44,1,.5,420),s=new On(44,1,.5,420),a=new no(e),o=a.fromScene(new xh,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new Es(16777215,8947848,1.2),c=new Ts(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new xs(16777215,40,190);let u=new Ei({vertexColors:!0,flatShading:!0}),d=new Ei({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],h=0,p=0,y=0,g=1,m=1;function _(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[h])),e.setSize(g,m,!1),c.castShadow=h<4}function w(v){if(p++,y+=v,p<80)return;let A=y/p;p=0,y=0,A>.026&&h<f.length-1&&(h++,_())}function b(v,A){g=v,m=A,[r,s].forEach(k=>{k.aspect=v/A,k.fov=v>=A?50:57,k.updateProjectionMatrix()}),_()}function P(v,A){let k=t.rng(A);return Ti(256,256,z=>{for(let H=0;H<4;H++){z.fillStyle=v[Math.floor(k()*3)],z.fillRect(0,H*64,256,64),z.strokeStyle="rgba(80,48,18,.3)",z.lineWidth=2;for(let nt=0;nt<5;nt++){let it=H*64+6+k()*52,Mt=k()*8-4;z.beginPath(),z.moveTo(0,it),z.bezierCurveTo(80,it+Mt,170,it-Mt,256,it),z.stroke()}z.fillStyle="rgba(66,38,14,.75)",z.fillRect(0,H*64,256,3),z.beginPath(),z.arc(12,H*64+32,3.4,0,7),z.arc(244,H*64+32,3.4,0,7),z.fill()}},!0)}let M={a:Yt(16777215,{map:P(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Yt(16777215,{map:P(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Yt(16777215,{map:P(["#80552C","#744A25","#8C6034"],13),roughness:.9})};M.a.userData.kutuUv=M.b.userData.kutuUv=M.k.userData.kutuUv=.42;let x=Yt(5857642,{roughness:.5,metalness:.4}),T=Yt(2365197,{roughness:1}),O=Yt(14997176,{roughness:.95,side:ci}),L=Yt(13482894,{roughness:1}),G=Yt(8226445,{roughness:.4,metalness:.5}),C=[];function B(v){let A=0;for(let k of C){let z=(v-k.z)/k.w;if(z>-.5&&z<.5){let H=Math.cos(z*Math.PI);A+=k.h*H*H}}return A}let D=v=>1-ur(26,62,v),V=null,Z=null,N=null,U=null,q=0,et=new se(new Sn(330,24,16),new Cn({side:Jn,fog:!1,depthWrite:!1}));et.renderOrder=-2,i.add(et);function ut(v,A,k,z){let H=new bi(v,A,Math.max(1,k.length)),nt=new An;return H.count=k.length,k.forEach((it,Mt)=>{nt.position.set(it[0],it[1],it[2]),nt.rotation.set(0,it[4]||0,0),nt.scale.setScalar(it[3]),it[5]&&(nt.scale.y*=it[5]),nt.updateMatrix(),H.setMatrixAt(Mt,nt.matrix)}),H.castShadow=!!z,H.receiveShadow=!!z,H.frustumCulled=!1,V.add(H),H}function Xt(v,A,k,z,H){C=z||[],V&&(ui(V),ui(Z)),N=qS[v];let nt=N,it=t.rng(A*313+7);V=new At,Z=new At,i.add(V,Z),q=k,i.fog.color.set(nt.sis),i.fog.near=45,i.fog.far=nt.bitki==="us"||nt.bitki==="volkan"?210:230,l.color.set(nt.goge[0]),l.groundColor.set(nt.goge[1]),l.intensity=nt.goge[2],c.color.set(nt.gunes[0]),c.intensity=nt.gunes[1],et.material.map&&et.material.map.dispose();let Mt="#"+new Qt(nt.sis).getHexString();et.material.map=Ti(512,512,(Ot,ne,we)=>{let Fe=Ot.createLinearGradient(0,0,0,we);if(Fe.addColorStop(0,nt.gok[0]),Fe.addColorStop(.3,nt.gok[0]),Fe.addColorStop(.42,nt.gok[1]),Fe.addColorStop(.495,nt.gok[2]),Fe.addColorStop(.51,Mt),Fe.addColorStop(1,Mt),Ot.fillStyle=Fe,Ot.fillRect(0,0,ne,we),nt.bitki==="us"){Ot.fillStyle="rgba(215,226,242,.75)";for(let ti=0;ti<190;ti++)Ot.beginPath(),Ot.arc(it()*ne,we*(.1+it()*.36),.35+it()*.5,0,7),Ot.fill()}}),et.material.needsUpdate=!0;let Nt=34,Wt=-(k+190),ye=new In(200,Nt-Wt,66,Math.round((Nt-Wt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Nt+Wt)/2),ue=ye.attributes.position,He=new Float32Array(ue.count*3),Le=nt.yer.map(Ot=>new Qt(Ot)),Ue=new Qt(nt.yol),gn=new Qt;for(let Ot=0;Ot<ue.count;Ot++){let ne=ue.getX(Ot),we=ue.getZ(Ot),Fe=Math.abs(ne),ti=Math.sin(ne*.19+we*.11)+Math.sin(ne*.07-we*.17+2)*1.2,xn=ur(13,40,Fe)*(2.4+ti*1.7)+Math.max(0,Fe-38)*.16+(Fe>4?Math.sin(ne*.9+we*.7)*.05:0)+B(we)*D(Fe);ue.setY(Ot,xn),gn.copy(Le[0]).lerp(Le[1],ur(-1,1.6,ti)).lerp(Le[2],ur(.55,1,Math.sin(ne*.37-we*.29))*.6),gn.lerp(Ue,(1-ur(2.6,5.2,Fe))*.85),He.set([gn.r,gn.g,gn.b],Ot*3)}ye.setAttribute("color",new Nn(He,3)),ye.computeVertexNormals();let Ze=new se(ye,new Ei({vertexColors:!0}));Ze.receiveShadow=!0,V.add(Ze);let Gn=Ot=>{let ne=new In(.62,Nt-Wt,1,Math.round((Nt-Wt)/1.6)).rotateX(-Math.PI/2).translate(Ot,.02,(Nt+Wt)/2),we=ne.attributes.position;for(let Fe=0;Fe<we.count;Fe++)we.setY(Fe,we.getY(Fe)+B(we.getZ(Fe)));return ne.computeVertexNormals(),ne},Fi=[];[-1.05,1.05].forEach(Ot=>Fi.push([Gn(Ot),Ue.clone().multiplyScalar(.84)]));let di=new se(ri(Fi),u);di.receiveShadow=!0,V.add(di);let Hr=(Ot,ne)=>{let we=Math.abs(Ot),Fe=Math.sin(Ot*.19+ne*.11)+Math.sin(Ot*.07-ne*.17+2)*1.2;return ur(13,40,we)*(2.4+Fe*1.7)+Math.max(0,we-38)*.16+B(ne)*D(we)},br=[],hs=[],Dp=[],hf=()=>it()<.5?-1:1;for(let Ot=Nt-14;Ot>Wt+20;Ot-=2.1){let ne=hf()*(17+it()*it()*62);br.push([ne,Hr(ne,Ot)-.1,Ot,.9+it()*.9,it()*6])}for(let Ot=Nt-10;Ot>Wt+20;Ot-=5.5){let ne=hf()*(16.5+it()*40);hs.push([ne,Hr(ne,Ot)-.2,Ot+it()*3,.8+it()*1.1,it()*6])}for(let Ot=Nt;Ot>Wt+30;Ot-=1.5){let ne=hf()*(4.6+it()*13);Dp.push([ne,Hr(ne,Ot),Ot,.12+it()*.22,it()*6,.7])}let Ao=(Ot,ne)=>ri([[new Ji(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Ot],[new Ji(.8,0).translate(1.2,.35,.4),ne]]),Lp=(Ot,ne,we)=>ri([[rt(.18,.26,1.2,7).translate(0,.6,0),we?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Fe=>[[new vn(1.7-Fe*.36,1.9,8).translate(0,1.9+Fe*1,0),Fe%2?Ot:ne],...we?[[new vn(1.2-Fe*.26,1.34,8).translate(0,2.2+Fe*1,0),"#BFCDD4"]]:[]])]),Fx=(Ot,ne)=>ri([0,1,2,3].map(we=>[rt(2.3-we*.35,2.7-we*.35,1.8,7).rotateY(we).translate(Math.sin(we)*.25,.9+we*1.75,0),we%2?Ot:ne]).concat([[rt(2,1.5,.9,7).translate(.2,7.6,0),Ot]])),Er=nt.bitki;if(Er==="cam"&&(ut(Lp("#3d5234","#33472d"),u,br),ut(Ao("#7c8078","#6d716a"),u,hs)),Er==="kar"&&(ut(Lp("#94a9a8","#8b9f9f",!0),u,br),ut(Ao("#b9c6cf","#abb9c4"),u,hs)),Er==="kanyon"&&(ut(Fx("#a35c3e","#b56d48"),u,hs.map(Ot=>[Ot[0]*1.35,Ot[1]-.4,Ot[2],Ot[3],Ot[4]])),ut(Ao("#a8623f","#8f5236"),u,br.filter((Ot,ne)=>ne%2)),ut(ri([[new Ir(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Ot=>[[new Ir(.17,.5,3,7).rotateZ(Math.PI/2).translate(Ot*.5,1.2+Ot*.25,0),"#577246"],[new Ir(.17,.7,3,7).translate(Ot*.82,1.65+Ot*.25,0),"#5e7a4c"]])]),u,br.filter((Ot,ne)=>ne%2===0))),Er==="volkan"&&(ut(ri([[new vn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new vn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),u,br.filter((Ot,ne)=>ne%2)),ut(Ao("#4a3a3b","#3d2f31"),u,hs),ut(ri([[new yn(1.5,1.7,.1,9),"#a8482b"],[new yn(.95,1,.13,8),"#c9683a"]]),new Cn({vertexColors:!0}),hs.map((Ot,ne)=>[Math.sign(Ot[0])*(15+ne*7%9),Hr(15+ne*7%9,Ot[2])+.22,Ot[2]-4,1,0]).filter((Ot,ne)=>ne%2))),Er==="us"){let Ot=ri([[_e(6,3.4,5,0,1.7,0),"#3c4b57"],[new yn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[_e(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),ne=ri([...[-1,1].flatMap(xn=>[-1,1].map(Vs=>[rt(.1,.12,6,6).translate(xn*.9,3,Vs*.9),"#46535e"])),[_e(2.6,.2,2.6,0,6,0),"#46535e"],[_e(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[_e(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),we=ri([[_e(.12,1.7,.12,-1.6,.85,0),"#53616b"],[_e(3.2,.09,.06,0,1.45,0),"#5b6973"],[_e(3.2,.09,.06,0,.8,0),"#5b6973"]]),Fe=hs.filter((xn,Vs)=>Vs%3===0).map(xn=>[Math.sign(xn[0])*(24+Math.abs(xn[0])*.5),.4+Hr(24+Math.abs(xn[0])*.5,xn[2])*.6,xn[2],1,0]);ut(Ot,u,Fe),ut(new In(1.5,.7).translate(1.9,2.6,2.56),new Cn({color:12560744}),Fe),ut(ne,u,hs.filter((xn,Vs)=>Vs%3===1));let ti=[];for(let xn=Nt;xn>Wt+20;xn-=3.2)ti.push([-15.5,.2,xn,1,Math.PI/2],[15.5,.2,xn,1,Math.PI/2]);ut(we,u,ti),ut(Ao("#4a5a5e","#3e4c52"),u,br.filter((xn,Vs)=>Vs%3===0))}ut(new Ji(1,0),new Ei({color:new Qt(nt.yer[1]).lerp(new Qt(9079430),.35),flatShading:!0}),Dp),Ux(A,k,Hr,H);let wo=[],Bx=new Qt(nt.sis);for(let Ot=0;Ot<46;Ot++){let ne=-2.9+5.8*(Ot+it()*.7)/46,we=215+it()*60,Fe=20+it()*34*(.45+Math.min(1,Math.abs(ne)*1.5)),ti=new Qt(nt.dag[Ot%2]).lerp(Bx,(we-215)/110+.12),xn=Er==="kanyon"?new yn(15+it()*9,24+it()*10,Fe*.8,7):new vn(26+it()*24,Fe,7,3);xn.rotateY(it()*6).translate(Math.sin(ne)*we,Fe*.36-3,-Math.cos(ne)*we),wo.push([xn,ti]),Er==="kar"&&wo.push([new vn(9+it()*5,Fe*.3,7).translate(Math.sin(ne)*(we-1),Fe*.76-2,-Math.cos(ne)*(we-1)),"#d9e3e9"])}Er==="volkan"&&(wo.push([new yn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new yn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Ot,ne])=>{for(let we=0;we<7*ne;we++){let Fe=13+we*6.63,ti=70-we*9.4,xn=Ot+Math.sin(we*1.7)*.07;wo.push([_e(2.6+we*.35,12.4,2.6).rotateX(-.62).rotateY(-xn).translate(52+Math.sin(-xn)*Fe*.97,ti,-205+Math.cos(xn)*Fe*.97),we%2?"#b9552f":"#c26238"])}}));let Ox=new se(ri(wo),new Ei({vertexColors:!0,flatShading:!0,fog:!1}));if(Z.add(Ox),Er==="us"){let Ot=new se(new _s(15,40),new Cn({fog:!1,map:Ti(256,256,ne=>{ne.fillStyle="#cdd7e2",ne.fillRect(0,0,256,256),ne.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(we=>{ne.beginPath(),ne.arc(...we,0,7),ne.fill()})})}));Ot.position.set(74,96,-260),Ot.lookAt(0,0,0),Z.add(Ot)}let Np=[];for(let Ot=0;Ot<13;Ot++){let ne=-2.4+4.8*it(),we=235,Fe=62+it()*60,ti=3.4+it()*3.4;for(let xn=0;xn<5;xn++)Np.push([new ul(1,2).scale(ti*(1.7+it()),ti*(.55+it()*.3),ti).translate(Math.sin(ne)*we+(xn-2)*ti*1.5,Fe+it()*ti*.6,-Math.cos(ne)*we),"#ffffff"])}let Hx=new se(ri(Np),new Ei({color:new Qt(nt.gok[1]).lerp(new Qt(16777215),Er==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new Qt(nt.gok[1]).multiplyScalar(.25)}));Z.add(Hx),[V,Z].forEach(Ot=>Ot.traverse(ne=>{ne!==Ot&&(ne.updateMatrix(),ne.matrixAutoUpdate=!1)})),ct.count=0,xt.length=0,Ae.forEach(Ot=>{Ot.visible=!1}),J()}let $t=170,ct=new bi(new Zn(1,1,1),Yt(16777215,{roughness:.85}),$t),xt=[],bt=new An,kt=new Qt;for(let v=0;v<$t;v++)ct.setColorAt(v,kt.set(16777215));ct.count=0,ct.frustumCulled=!1,ct.castShadow=!0,i.add(ct);let _t=["#B9854C","#A97540","#C29158","#8a5a2c"],ot=Math.random;function ze(v,A,k,z,H,nt,it=1){xe.on&&(nt=Math.ceil(nt*.4),z*=.75);for(let Mt=0;Mt<nt;Mt++){let Nt=ot()*6.28,Wt=ot()*z*.8;xt.push({x:v+Math.cos(Nt)*Wt,y:A+Math.sin(Nt)*Wt,z:k+ot()*.2,vx:(Math.cos(Nt)*2.6+(ot()-.5)*2)*it,vy:(2+Math.sin(Nt)*2.4+ot()*3)*it,vz:(-1.2-ot()*3.4)*it,a:ot()*6,b:ot()*6,va:(ot()-.5)*9,vb:(ot()-.5)*7,w:z*(.22+ot()*.34),h:z*(.12+ot()*.16),d:.1+ot()*.08,om:1.5+ot()*.6,c:H&&Mt%3===0?H:_t[Mt%4]})}xt.length>$t&&xt.splice(0,xt.length-$t)}function he(v){for(let A=xt.length-1;A>=0;A--){let k=xt[A];k.vy-=12*v,k.x+=k.vx*v,k.y+=k.vy*v,k.z+=k.vz*v,k.a+=k.va*v,k.b+=k.vb*v;let z=B(k.z)+.08;k.y<z&&(k.y=z,k.vy<-1?k.vy*=-.28:k.vy=0,k.vx*=.7,k.vz*=.7,k.va*=.6,k.vb*=.6),(k.om-=v)<=0&&xt.splice(A,1)}ct.count=xt.length,xt.forEach((A,k)=>{let z=Math.min(1,A.om*2.4);bt.position.set(A.x,A.y,A.z),bt.rotation.set(A.a,A.b,A.a*.6),bt.scale.set(A.w*z,A.h*z,A.d*z),bt.updateMatrix(),ct.setMatrixAt(k,bt.matrix),ct.setColorAt(k,kt.set(A.c))}),ct.instanceMatrix.needsUpdate=!0,ct.instanceColor.needsUpdate=!0}let be=Ti(64,64,v=>{let A=v.createRadialGradient(32,32,2,32,32,31);A.addColorStop(0,"rgba(255,255,255,.85)"),A.addColorStop(.5,"rgba(255,255,255,.4)"),A.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=A,v.fillRect(0,0,64,64)}),Ae=[];for(let v=0;v<44;v++){let A=new Zs(new ys({map:be,transparent:!0,opacity:0,depthWrite:!1}));A.visible=!1,i.add(A),Ae.push(A)}function yt(v,A,k,z,H,nt,it=0,Mt=0,Nt=0,Wt=.42){for(let ye=0;ye<z;ye++){let ue=Ae.find(He=>!He.visible);if(!ue)return;ue.visible=!0,ue.material.color.set(nt||N.yol).multiplyScalar(.8),ue.material.opacity=0,ue.position.set(v+(ot()-.5)*H,A+(ot()-.5)*H*.6,k+(ot()-.5)*H),ue.userData={vx:it*(.4+ot()*.6)+(ot()-.5)*.7,vy:Mt*(.4+ot()*.6)+.25+ot()*.4,vz:Nt*(.4+ot()*.6)+(ot()-.5)*.7,r:H*(.8+ot()*.5),t:0,om:.9+ot()*.5,g:Wt},ue.scale.setScalar(.01)}}function Ct(v){Ae.forEach(A=>{if(!A.visible)return;let k=A.userData;if(k.t+=v,k.t>=k.om){A.visible=!1;return}let z=k.t/k.om;k.vx*=Math.exp(-v*2),k.vz*=Math.exp(-v*2),A.position.x+=k.vx*v,A.position.y+=k.vy*v,A.position.z+=k.vz*v,A.scale.setScalar(k.r*(.8+z*1.5)),A.material.opacity=Math.min(1,z*7)*(1-z)*k.g})}let Rt={};function Kt(v,A,k,z,H){let nt=[v,A,k,z,H].join("|");if(Rt[nt])return Rt[nt];let it=v==="kapak"?t.kapak(64):t.tahta(v,64,A,k,z,H),Mt=new qs(it);Mt.colorSpace=li,Mt.anisotropy=4;let Nt=Yt(16777215,{map:Mt,alphaTest:.5,roughness:.8});return Nt.userData.oran=it.olcu/64,Rt[nt]=Nt}let Ut=(()=>{let v=new Qr;return v.moveTo(-1,.9),v.lineTo(0,1),v.lineTo(1,.9),v.lineTo(.94,-.15),v.quadraticCurveTo(.7,-.75,0,-1),v.quadraticCurveTo(-.7,-.75,-.94,-.15),v.closePath(),v})(),de={yuvarlak:new yn(1,1,.2,32).rotateX(Math.PI/2),kare:new Zn(2,2,.2),kalkan:new $s(Ut,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};de.kapak=de.yuvarlak;let jt=new In(1,1),pe=new Zn(1,1,1),ae=[],oe=[];function J(){Me.visible=Ft.visible=!1,en.forEach(v=>{v.visible=!1}),st([],0),ae.forEach(v=>i.remove(v)),ae=[],oe.forEach(v=>ui(v.g)),oe=[],yi&&(ui(yi.g),yi=null),kp(),Object.values(So).forEach(v=>v.forEach(A=>{A.visible=!1}))}let Bt=new Sn(.5,18,14),Zt={kar:Yt(14542572,{roughness:.95}),cam:Yt(11106618),kanyon:Yt(6258566),volkan:Yt(10129034),us:Yt(9075270)},Ie=()=>{let v=new se(Bt,Zt[N.bitki]);return v.castShadow=!0,i.add(v),ae.push(v),v},Pt=()=>Zt[N.bitki].color.getHex(),en=[kl(),kl(),kl(),kl()];en.forEach(v=>i.add(v));let le=(v,A,k,z)=>{let H=en[v];H.visible=z>.01,H.visible&&(H.position.set(A,B(k)+.09,k),H.material.opacity=.8*z)},ve=new vn(.26,.5,4).rotateX(Math.PI),F=Yt(14263083,{roughness:.6}),R=[0,1,2].map(()=>{let v=new se(ve,F);return v.visible=!1,i.add(v),v}),st=(v,A)=>R.forEach((k,z)=>{let H=v[z];k.visible=!!H,H&&(k.position.set(H.x,H.y+H.r+(H.guc?2.1:H.tip==="robot"?1.3:.55)+Math.sin(A*2)*.08,H.z),k.rotation.y=A*.8)});function W(v,A,k){let z=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let H=0;H<20;H++){let nt=ot()*6.28;xt.push({x:v+Math.cos(nt)*.5,y:A-.7+ot()*1.7,z:k-.4+ot()*.4,vx:Math.cos(nt)*2.6,vy:2+ot()*3.4,vz:Math.sin(nt)*2.2,a:ot()*6,b:ot()*6,va:(ot()-.5)*6,vb:(ot()-.5)*5,w:.25+ot()*.4,h:.18+ot()*.3,d:.14+ot()*.2,om:1.9+ot()*.7,c:z[H%4]})}}function tt(v){if(v.tip==="fici"){kx(v);return}let A=new At,k=new At;A.add(k),A.userData={tb:k,k:""},v.nes=A;let z=v.kilit?"kapak":v.sekil,H=new se(de[z],v.zirh||v.kilit?x:M.k);H.scale.set(v.r*(v.zirh?1.05:.99),v.r*(v.zirh?1.05:.99),1),H.castShadow=!0,H.receiveShadow=!0;let nt=new se(jt,Kt(z,v.renk,0,v.no,v.zirh));if(nt.position.z=.108,nt.receiveShadow=!0,k.add(H,nt),A.userData.yz=nt,A.userData.bd=H,v.tip==="robot"){let it=Pl(v.tn,v.atar);A.add(it.g),A.userData.rb=it,v.guc&&(A.userData.cb=pt(A),it.g.scale.setScalar(1.16))}if(v.tip==="balon"){let it=Px(v.renk).clone();it.position.y=v.r,A.add(it)}if(v.tip==="araba"){let it=new se(pe,M.a);it.castShadow=!0,A.add(it),A.userData.kz=it;let Mt=new At;E(Mt,_e(1.9,.3,1.1),M.b,0,.62,0),[-.6,.6].forEach(Wt=>[-.5,.5].forEach(ye=>E(Mt,rt(.3,.3,.16,14),Y.siyah,Wt,.3,ye,Math.PI/2)));let Nt=Se(Mt);Nt.traverse(Wt=>{Wt.castShadow=!0}),A.add(Nt),A.userData.ar=Nt}if(v.tip==="dik"||v.tip==="cik"||v.tip==="kacak"){let it=new se(pe,M.a);if(it.castShadow=!0,A.add(it),A.userData.kz=it,v.tip!=="cik"){let Mt=new se(pe,M.k);Mt.castShadow=!0,A.add(Mt),A.userData.ay=Mt}}v.tip==="ip"&&[-1,1].forEach(it=>{let Mt=new se(pe,L);A.add(Mt),A.userData["i"+it]=Mt}),i.add(A),ae.push(A)}let Tt=[2238508,13208110,15327172].map(v=>new Cn({color:v,fog:!1})),Dt=new In(1,1),pt=v=>{let A=new At;return Tt.forEach((k,z)=>{let H=new se(Dt,k);H.position.z=z*.012,A.add(H)}),A.children[0].scale.set(2.14,.34,1),A.children[2].scale.set(.05,.34,1),A.children[2].position.x=-1+2*.35,v.add(A),A};function mt(v){v.nes&&(i.remove(v.nes),ae=ae.filter(A=>A!==v.nes),v.nes=null)}function Lt(v,A){let k=v.nes;if(!k)return;let z=k.userData;if(v.tip==="fici"){Dx(v,A);return}let H=(v.k===void 0?1:v.k)*(v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)));if(v.k!==void 0&&k.scale.setScalar(.3+.7*H),k.visible=H>.01,!k.visible)return;let nt=v.kilit?"kapak":v.sekil,it=Math.max(0,Math.min(3,Math.ceil((1-v.hp/v.mhp)*3))),Mt=nt+it;if(z.k!==Mt){z.k=Mt;let ue=Kt(nt,v.renk,nt==="kapak"?0:it,v.no,v.zirh);z.yz.material=ue,z.yz.scale.setScalar(ue.userData.oran*v.r),nt!=="kapak"&&z.bd.geometry!==de[nt]&&(z.bd.geometry=de[nt])}let Nt=1-(1-H)*(1-H),Wt=v.tip==="dik"||v.tip==="kacak"||v.tip==="cik"||v.tip==="araba";z.ar&&z.ar.position.set(0,-v.y,-.25);let ye=Wt?(1-Nt)*(v.y+v.r+.4):0;if(k.position.set(v.x,v.y-ye,v.z),z.tb.scale.setScalar(Wt?1:.25+.75*Nt),z.tb.rotation.set(-v.sal*.16+Math.sin(A*11)*v.sal*.05,Wt?Math.PI*(1-ur(.62,1,H)):0,(v.a||0)*.6+(v.don||0)),z.cb){let ue=Math.max(.001,v.hp/v.mhp),He=z.cb.children[1];z.cg=(z.cg===void 0?1:z.cg)+(ue-(z.cg===void 0?1:z.cg))*.14,He.scale.set(2*z.cg,.2,1),He.position.x=-1+z.cg,z.cb.position.set(0,2.55,.3)}if(z.rb){let ue=z.rb;ue.g.position.y=-v.y,ue.alt.rotation.y=v.ay||0,ue.ust.rotation.z=(v.eg||0)+Math.sin(A*11)*v.sal*.03,ue.kol.rotation.x=-(v.kolA||0)+(v.atar?0:.7),k.scale.setScalar(.6+.4*Nt)}if(z.kz){let ue=v.y-0;z.kz.scale.set(.2,ue+.2,.16),z.kz.position.set(0,-ue/2,-.2),z.ay&&(z.ay.scale.set(1,.16,.5),z.ay.position.set(0,-v.y+.08,-.2))}v.tip==="ip"&&[-1,1].forEach(ue=>{let He=z["i"+ue],Le=ue*v.r*.55,Ue=v.r*.6,gn=v.bx+ue*v.r*.55-v.x,Ze=v.by-v.y,Gn=Math.hypot(gn-Le,Ze-Ue);He.scale.set(.055,Gn*Nt,.055),He.position.set((Le+gn)/2,(Ue+Ze)/2,0),He.rotation.z=-Math.atan2(gn-Le,Ze-Ue)})}function K(v,A){let k=new At;v(k);let z=Se(k);z.position.z=A,i.add(z);let H={g:z,gel:0,git:null,h:9};return oe.push(H),H}let vt=(v,A,k,z)=>K(H=>{k.forEach(it=>{E(H,_e(A-v+.5,.12,.12),G,(v+A)/2,it,-.26),E(H,_e(A-v+.5,.05,.2),x,(v+A)/2,it-.09,-.26)});let nt=Math.max(...k)+.6;[v-.35,A+.35].forEach(it=>{E(H,_e(.34,nt,.34),x,it,nt/2,-.26),E(H,_e(.9,.2,1.1),M.k,it,.1,-.26)})},z),dt=(v,A,k,z)=>K(H=>{E(H,_e(A-v+1.6,.38,.38),M.a,(v+A)/2,k+.2,0),[v-.3,A+.3].forEach((nt,it)=>{E(H,_e(.4,k+.4,.4),M.a,nt,k/2+.2,0),E(H,_e(.24,1.9,.24),M.k,nt+(it?-.65:.65),k-.65,0,0,0,it?-.78:.78),E(H,_e(1.3,.24,1.3),M.k,nt,.12,0),[-1,1].forEach(Mt=>E(H,_e(.2,1.5,.2),M.k,nt,.7,Mt*.45,Mt*.6))})},z),Ht=(v,A)=>K(k=>{v.forEach(([z,H])=>{let nt=zt(H).clone();nt.position.set(z,H/2,.55),k.add(nt),nt.children.forEach(it=>{it.geometry=it.geometry.clone()})})},A),It={};function zt(v){if(It[v])return It[v];let A=new At,k=v*.13;E(A,_e(v*.94,v*.94,v*.94),M.b);for(let z of[-1,1])for(let H of[-1,1])E(A,_e(v,k,k),M.k,0,z*(v-k)/2,H*(v-k)/2),E(A,_e(k,v,k),M.k,z*(v-k)/2,0,H*(v-k)/2),E(A,_e(k,k,v),M.k,z*(v-k)/2,H*(v-k)/2,0);return[-1,1].forEach(z=>{E(A,_e(k,v*1.2,k*.7),M.k,0,0,z*v*.465,0,0,.785),E(A,_e(k*.7,v*1.2,k),M.k,z*v*.465,0,0,.785,0,0)}),It[v]=Se(A)}function me(v,A,k){let z=zt(k).clone();return z.position.set(v,k/2+B(A),A),z.rotation.y=v*7%.6,i.add(z),ae.push(z),z}let De=[new qn({color:8017974,roughness:.95}),new qn({color:13213802,roughness:.9}),new qn({color:8225414,roughness:1,flatShading:!0})],wt={};function ge(v,A,k,z){let H=k+"_"+z;if(!wt[H]){let it=new At;z?(E(it,rt(k,k,z,14),De[0],0,0,0,0,0,Math.PI/2),[-1,1].forEach(Mt=>{E(it,rt(k*.86,k*.86,.04,14),De[1],Mt*z/2,0,0,0,0,Math.PI/2),E(it,rt(.09,.12,.5,8),De[0],Mt*z*.22,k+.08,0,.3,0,.3*Mt)})):E(it,new Ji(k,0),De[2]),wt[H]=Se(it),wt[H].traverse(Mt=>{Mt.isMesh&&(Mt.castShadow=!0)})}let nt=wt[H].clone();return nt.position.set(v,k+B(A),A),nt.rotation.order="YXZ",i.add(nt),ae.push(nt),nt}let Me=new se(new yn(.1,1,1,24,1,!0).translate(0,-.5,0).rotateX(Math.PI/2),new Cn({color:16773314,vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1,side:ci}));{let v=Me.geometry,A=v.attributes.position,k=new Float32Array(A.count*4);for(let z=0;z<A.count;z++)k.set([1,1,1,A.getZ(z)<-.5?0:1],z*4);v.setAttribute("color",new Nn(k,4))}Me.visible=!1,i.add(Me);let Ft=new se(new Pr(.36,.64,32),new Cn({color:14856764,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,side:ci}));Ft.renderOrder=5,Ft.visible=!1,i.add(Ft);function cn(v,A){if(Me.visible=v>0&&!xe.on,!Me.visible)return;let k=U.olcu,z=U.kok.position,H=1.3+v*.45;Me.position.set(z.x,z.y+k.yuk*.98,z.z-.6),Me.rotation.set(-.07,A,0,"YXZ"),Me.scale.set(H,H,15+v*3)}let Un=rn(0,0,0);function gr(v,A){let k=g<m;Un.set(A.x+(v.x-A.x)*(k?.4:.1),16,A.z+(k?22:20)),r.position.copy(Un),r.lookAt(Un.x,4,A.z-1),r.updateMatrixWorld(!0)}function nc(v){Ft.visible=!!v,v&&(Ft.position.set(v.x,v.y,v.z),v.yer?Ft.rotation.set(-Math.PI/2,0,0):Ft.rotation.set(0,0,0),Ft.scale.setScalar((v.yer?1.7:1.3)*(1+r.position.distanceTo(Ft.position)/30)),Ft.material.color.set(v.on?7323466:14856764))}let _o=Yt(5998487,{roughness:.22,metalness:.25,transparent:!0,opacity:.86}),ef=Yt(8022860,{roughness:1}),ic=Yt(8751756,{roughness:1,flatShading:!0});function rc(v,A){let k=new At;E(k,new In(120,A+1.6).rotateX(-Math.PI/2),ef,0,.045,0);let z=E(k,new In(120,A).rotateX(-Math.PI/2),_o,0,.085,0);z.receiveShadow=!0;let H=[];for(let it=0;it<16;it++){let Mt=(it%2?1:-1)*(4.8+ot()*14),Nt=new se(new Ji(.3+ot()*.4,0),ic);Nt.position.set(Mt,.1,(ot()<.5?-1:1)*A*.5+ot()*.6),Nt.scale.y=.6,H.push(Nt)}let nt=new At;return H.forEach(it=>nt.add(it)),k.add(Se(nt)),k.position.set(0,0,v),V.add(k),k}function xr(v){i.remove(v),ae=ae.filter(A=>A!==v)}function Mo(v){for(let A=oe.length-1;A>=0;A--){let k=oe[A];if(k.git!==null){if(k.git+=xe.on?9:v,k.git>1.4){ui(k.g),oe.splice(A,1);continue}k.g.position.y=-ur(.1,1.4,k.git)*11}else k.gel=Math.min(1,k.gel+v*1.6),k.g.position.y=-(1-ur(0,1,k.gel))*11}}function sc(){oe.forEach(v=>{v.git===null&&(v.git=0)})}let yi=null,fe=1/40,nf=(v,A)=>new In(v*fe,A*fe);function ac(v){let A=new At;return v.forEach(k=>{let z=new At;k({k:(Mt,Nt,Wt,ye,ue,He,Le=0,Ue=0,gn=0,Ze=0)=>E(z,ft(ye*fe,ue*fe,He*fe,.05),Mt,(Nt+ye/2-190)*fe,(400-Wt-ue/2)*fe,Le*fe,gn,Ze,Ue),s:(Mt,Nt,Wt,ye,ue,He=0,Le)=>E(z,rt(ye*fe,(Le||ye)*fe,ue*fe,26),Mt,(Nt-190)*fe,(400-Wt)*fe,He*fe,Math.PI/2),q:z,g:(Mt,Nt,Wt,ye,ue=0,He=0,Le=0,Ue=0)=>E(z,Mt,Nt,(Wt-190)*fe,(400-ye)*fe,ue*fe,He,Le,Ue)});let H=Se(z),nt=new Pi().setFromObject(H),it=nt.getCenter(rn(0,0,0));H.children.forEach(Mt=>Mt.geometry.translate(-it.x,-it.y,-it.z)),H.position.copy(it),H.userData={o:it.clone()},A.add(H)}),A}let Hs={kale:{on:66,kur:()=>{let v=(A,k)=>z=>{z.k(M.a,A,40,96,360,96);for(let H=0;H<3;H++)[-1,1].forEach(nt=>z.k(M.b,A-4+H*38,14,28,32,24,nt*40));[-1,1].forEach(H=>z.k(M.b,A-6+(H>0?80:0),14,28,32,24,0)),z.k(M.k,A-6,40,108,12,108),z.k(M.k,A-6,178,108,12,106),z.k(M.k,A-8,376,112,24,112),z.k(T,A+40,316,16,46,100),z.k(M.k,A+45,-46,6,62,6),z.g(Oe(Ge([[0,0],[1.3,-.35],[0,-.75]]),.06,0),k,A+51,-44,0)};return[v(14,Y.kirmizi),v(270,Y.kirmizi),A=>{A.k(M.b,106,128,84,272,60),A.k(M.k,106,126,84,10,70),[110,152].forEach(k=>A.k(M.a,k,100,30,30,26,18))},A=>{A.k(M.b,190,128,84,272,60),A.k(M.k,190,126,84,10,70),[196,239].forEach(k=>A.k(M.a,k,100,30,30,26,18))},A=>{A.k(T,146,318,88,82,64),A.g(rt(44*fe,44*fe,64*fe,24),T,190,322,0,Math.PI/2),[158,180,202,222].forEach(k=>A.k(x,k-3,292,6,108,6,34)),[330,364].forEach(k=>A.k(x,146,k,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let v=(k,z,H)=>nt=>{nt.g(rt(5*fe,7*fe,H*fe,12),M.k,k,z+H/2,0)},A=(k,z,H,nt)=>it=>{let Mt=new yn(H*.62*fe,H*.62*fe,nt*fe,14,1,!0,-.95,1.9).scale(1,1,.55);it.g(Mt,O,k+H/2,z+nt/2,-14),it.k(M.k,k-8,z-5,H+16,9,9,4),it.k(M.k,k-4,z+nt-3,H+8,7,7,4)};return[k=>{k.g(Oe(Ge([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),M.a,190,400,0),k.g(Oe(Ge([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),M.k,190,400,0),k.g(Oe(Ge([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),M.k,190,400,0),[120,160,220,260].forEach(z=>{k.k(T,z-11,334,22,20,126),k.g(rt(6*fe,6*fe,30*fe,12),x,z,344,70,Math.PI/2)})},k=>{k.k(M.b,292,196,62,50,90),k.k(M.k,288,190,70,9,98)},v(96,10,250),v(286,24,220),v(190,0,260),A(34,40,124,140),A(226,50,120,140),A(140,18,100,120),k=>{k.k(M.k,-40,214,78,9,9,0,.32),k.g(Oe(Ge([[0,0],[1.3,-.35],[0,-.75]]),.06,0),Y.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[v=>{let A=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([k,z])=>new Et(k,z));v.g(new ts(A,20).rotateZ(-Math.PI/2),M.a,190,140,0),[90,160,240,310].forEach((k,z)=>v.g(new Hn([1.24,1.26,1.12,.8][z],.05,6,26),M.k,k,140,0,0,Math.PI/2)),v.g(new Sn(.55,18,12,0,7,0,1.6),Y.isin,160,96,0)},v=>v.k(M.b,86,206,208,14,300,0,0),v=>v.k(M.b,96,74,176,12,270,-10,0),v=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([A,k])=>v.k(M.k,A,80,8,134,8,k*96))},v=>{v.g(Oe(Ge([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),M.b,340,150,0),v.k(M.b,318,132,52,9,130,0)},v=>{v.k(x,2,62,10,164,20,0,0),v.g(rt(.36,.3,.5,16),Y.kirmizi,6,144,0,0,0,Math.PI/2)},v=>{[140,210].forEach(A=>{v.k(M.k,A,220,8,36,8,30),v.k(M.k,A,220,8,36,8,-30)}),[-34,34].forEach(A=>v.s(Y.siyah,178,262,17,12,A))}]},cark:{on:34,kur:()=>{let v=(k,z)=>{let H=new Qr;return H.absarc(0,0,164*fe,k,z,!1),H.absarc(0,0,122*fe,z,k,!0),H.closePath(),Oe(H,1,.05)},A=[k=>{k.s(M.k,190,172,62,48),k.s(x,190,172,30,62)}];for(let k=0;k<4;k++)A.push(z=>{z.g(v(k*Math.PI/2,(k+1)*Math.PI/2),k%2?M.a:M.b,190,172,0),[.25,.75].forEach(H=>{let nt=(k+H)*Math.PI/2;z.g(_e(122*fe,.55,.5,61*fe,0,0),M.k,190,172,0,0,0,nt)});for(let H=0;H<4;H++){let nt=(k+(H+.5)/4)*Math.PI/2;z.g(_e(.22,.9,1.3,167*fe,0,0),M.k,190,172,0,0,0,nt)}});return A}},robot:{on:62,kur:()=>[v=>{v.k(M.b,134,14,112,104,96),v.k(M.k,128,8,124,10,106),[156,206].forEach(A=>{v.k(T,A-2,92,28,12,100)}),v.k(x,120,44,14,38,40),v.k(x,246,44,14,38,40),v.k(x,186,-24,8,36,8),v.s(Y.kirmizi,190,-28,9,14)},v=>{v.k(M.a,104,140,172,166,110),v.k(M.k,98,136,184,12,120),v.k(M.k,98,296,184,14,120),v.k(x,172,116,36,26,40)},v=>{v.k(M.b,22,150,56,128,70),v.k(M.k,76,172,30,26,34),v.k(M.k,16,144,68,14,82),v.k(x,26,276,14,34,40),v.k(x,60,276,14,34,40)},v=>{v.k(M.b,302,150,56,128,70),v.k(M.k,274,172,30,26,34),v.k(M.k,296,144,68,14,82),v.k(x,306,276,14,34,40),v.k(x,340,276,14,34,40)},v=>{v.k(M.a,98,306,58,78,76),v.k(M.k,88,378,76,22,116,10)},v=>{v.k(M.a,224,306,58,78,76),v.k(M.k,214,378,76,22,116,10)}]}};function rf(v,A,k,z,H){let nt=Hs[v],it=new At,Mt=ac(nt.kur()),Nt=t.DEV[v].don?172:200;Mt.position.y=-(400-Nt)*fe;let Wt=new At;return Wt.add(Mt),it.add(Wt),it.scale.setScalar(A*40),it.position.set(k,z+(400-Nt)*A,H),i.add(it),yi={g:it,dn:Wt,ic:Mt,tip:v,t:0,dus:!1,gel:0,y0:z+(400-Nt)*A,h:11},t.DEV[v].don&&(yi.tk=K(ye=>{let ue=z+(400-Nt)*A;[-1,1].forEach(He=>{[-1,1].forEach(Le=>E(ye,_e(.42,Math.hypot(ue,2.2)+.4,.34),M.k,Le*1.1+k,ue/2,He*1-.15,0,0,Le*Math.atan2(2.2,ue))),E(ye,_e(5.2,.3,.7),M.a,k,.15,He*1-.15)})},H)),t.DEV[v].asili&&(yi.tk=dt(k-220*A,k+220*A,z+432*A,H-.3)),nt.on*A}function oc(v,A){if(!yi)return;let k=yi;if(k.gel=Math.min(1,k.gel+v*.9),!k.dus){k.g.position.y=k.y0-(1-ur(0,1,k.gel))*12,k.dn.rotation.z=-A;return}k.t+=v,k.ic.children.forEach((z,H)=>{let nt=z.userData;nt.v||(nt.v=rn(nt.o.x*.16+(H*37%7-3)*.03,.3+H%3*.12,.25+H%2*.2),nt.w=rn(.16+H%3*.06,.05,-Math.sign(nt.o.x||1)*(.14+H%4*.04))),!(k.t<H*.09)&&(nt.v.y-=v*1.9,z.position.addScaledVector(nt.v,v),z.rotation.x+=nt.w.x*v,z.rotation.z+=nt.w.z*v)}),k.t>3.4?(ui(k.g),yi=null):k.t>1.8&&(k.g.position.y-=v*4*(k.t-1.8))}function lc(){yi&&(yi.dus=!0)}let So={},ha={...Xd,top:()=>{let v=new At;return E(v,rt(.17,.19,.6,14),Y.pirinc,0,0,.1,-Math.PI/2),E(v,new vn(.17,.42,14),Y.koyu,0,0,-.4,-Math.PI/2),Se(v)},ry:()=>{let v=new At;return E(v,rt(.17,.19,.7,14),Y.isin,0,0,.1,-Math.PI/2),E(v,new vn(.17,.5,14),Y.beyaz,0,0,-.48,-Math.PI/2),Se(v)},mk:()=>{let v=new At;return E(v,rt(.045,.05,.5,8),Y.pirinc,0,0,0,-Math.PI/2),Se(v)},rk:()=>{let v=new At;return E(v,rt(.14,.14,.8,12),Y.beyaz,0,0,.1,-Math.PI/2),E(v,new vn(.14,.34,12),Y.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(A=>E(v,_e(A?.03:.5,A?.5:.03,.26),Y.kirmizi,0,0,.42)),Se(v)},hv:()=>{let v=new At;return E(v,new Sn(.3,16,12),Y.koyu),E(v,rt(.12,.2,.3,10),Y.celik,0,0,.32,-Math.PI/2),Se(v)}};ha.dr=ha.mk,ha.bm=Zd;let fa=og(i);function bo(v){let A=So[v]||(So[v]=[]),k=A.find(z=>!z.visible);return k||(k=ha[v](),k.traverse(z=>{z.receiveShadow=!1}),i.add(k),A.push(k)),k.visible=!0,k}let I=rn(0,0,0);function j(v,A,k,z,H,nt,it,Mt){v.position.set(A,k,z),v.lookAt(I.set(A-H,k-nt,z-it)),v.scale.setScalar(Mt)}let ht=(v,A,k,z)=>{let H=new bi(new Sn(z,8,6),new Cn({color:A,transparent:!0,opacity:k,depthWrite:!1}),v);return H.frustumCulled=!1,H.visible=!1,i.add(H),H},at=ht(60,16777215,.8,.085),lt=ht(60,16777215,.3,.06);function Gt(v,A){if(v.visible=!!A&&A.length>2,!v.visible)return;let k=Math.min(60,A.length/3|0);v.count=k;for(let z=0;z<k;z++)bt.position.set(A[z*3],A[z*3+1],A[z*3+2]),bt.rotation.set(0,0,0),bt.scale.setScalar(1+z*.045),bt.updateMatrix(),v.setMatrixAt(z,bt.matrix);v.instanceMatrix.needsUpdate=!0}let ee=v=>Gt(at,v),Vt=v=>Gt(lt,v),qt=[Yt(12165228,{roughness:1}),Yt(10849628,{roughness:1})],ce=Yt(13214780,{roughness:.7}),Re=Yt(10127954,{roughness:.8}),We=new Ir(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),ie=(v,A)=>K(k=>{v.forEach(z=>{let H=Math.round(z.h/.42),nt=Math.max(2,Math.round(z.w/.95));for(let it=0;it<H;it++)for(let Mt=0;Mt<nt;Mt++)E(k,We,qt[(it+Mt)%2],z.x-z.w/2+(Mt+.5)*z.w/nt+(it%2?.12:-.12),.2+it*.42,z.z-A)})},A),Xe=(v,A,k,z)=>{let H=new At,nt=new At;E(H,_e(.14,9,.14),x,-v/2-.14,4.5,0),E(H,_e(.14,9,.14),x,v/2+.14,4.5,0),E(nt,_e(v,A,.16),G,0,0,0),[-.3,.3].forEach(Mt=>E(nt,_e(v,A*.1,.02),Re,0,A*Mt,.1)),nt.name="p";let it=Se(nt);return H.add(it),H.position.set(k,0,z),H.userData.p=it,i.add(H),ae.push(H),H},zn=(v,A,k,z,H)=>{let nt=new At,it=new At;E(it,new Hn(z*.62,.13,6,36),M.k);for(let Nt=0;Nt<H;Nt++)E(it,_e(z,.22,.2,z/2,0,0),M.k,0,0,0,0,0,Nt*6.2832/H);E(it,rt(.42,.42,.5,16),x,0,0,0,Math.PI/2);let Mt=Se(it);return Mt.position.set(0,A,-.35),nt.add(Mt),[-1,1].forEach(Nt=>E(nt,_e(.32,Math.hypot(A,1.5)+.2,.3),M.a,Nt*.75,A/2,-.75,0,0,Nt*Math.atan2(1.5,A))),nt.position.set(v,0,k),nt.userData.d=Mt,i.add(nt),ae.push(nt),nt},mn=v=>xr(v),Je=null;function Qn(v,A){Je&&i.remove(Je);let k=new At,z=new At,H=B(v);E(k,_e(.36,1.5,.36),x,-A,.75,0),E(k,_e(.3,1.1,.3),x,A,.55,0);let nt=6,it=Mt=>{let Nt=new At;for(let ye=0;ye<nt;ye++)E(Nt,_e(A/nt-.01,.2,.16,Mt*(ye+.5)*A/nt,0,0),ye%2?x:ce);let Wt=Se(Nt);return Wt.position.set(-Mt*A,1.05,0),k.add(Wt),Wt};k.userData.k=[it(1),it(-1)],k.position.set(0,H,v),i.add(k),Je=k}function re(v){Je&&Je.userData.k.forEach((A,k)=>{A.rotation.z=(k?-1:1)*v*1.35})}function oi(){Je&&i.remove(Je),Je=null}function an(v){return fa.bag(i),U&&U.at(),U=cg(t,v),i.add(U.kok),U}let yr=()=>g<m?0:1.3+U.olcu.en*.95;function Xn(v,A,k,z){let H=B(A)*.45,nt=U.olcu,it=(g<m?2.4:1.9)+nt.yuk,Mt=4.8+nt.L*1.12,Nt=v.fov*Math.PI/360,Wt=Math.atan2(it,Mt-nt.L/2-.1),ye=Wt-Math.atan(Math.tan(Nt)*(g<m?.72:.93)),ue=Math.sin(k),He=Math.cos(k),Le=yr();v.position.set(ue*Mt+He*Le+(z||0),it+H,A+He*Mt-ue*Le);let Ue=rn(0,0,0).set(-ue*Math.cos(ye),-Math.sin(ye),-He*Math.cos(ye));v.lookAt(v.position.clone().add(Ue)),v.updateMatrixWorld(!0)}function da(v){return Xn(s,v,0),s}function vr(v,A){let k=U.olcu,z=-.62+Math.sin(A*.16)*.22,H=(4.8+k.L*1.7)*(g<m?1.42:1);r.position.set(Math.sin(z)*H,1.3+k.yuk*.62,v-Math.cos(z)*H),r.lookAt(0,k.yuk*(g<m?1.35:1.05)+.3,v),r.updateMatrixWorld(!0)}let _r=new Si(336,210),Ye=new On(58,1.6,.5,300),Mn=new se(new In(1,1),new Cn({map:_r.texture,fog:!1,depthTest:!1,depthWrite:!1}));Mn.renderOrder=999,Mn.visible=!1,Mn.frustumCulled=!1,r.add(Mn),i.add(r);let zi=e.toneMappingExposure,xe={on:0,n:0,hz:0},ln=rn(0,0,0),Yn=rn(0,0,0),pa=rn(0,0,0);function dx(v,A,k){if(e.toneMappingExposure=zi*(v&&k?.5:1),xe.on=v,xe.hz=0,Mn.visible=!!v,U&&U.icGor(!!v,k),v||Object.values(fa.L||{}).forEach(z=>{z.g.visible=!0}),v&&A){let z=Math.tan(r.fov*Math.PI/360),H=g/m;Mn.position.set(((A.x+A.w/2)/g*2-1)*z*H,(1-(A.y+A.h/2)/m*2)*z,-1),Mn.scale.set(A.w/m*2*z,A.h/m*2*z,1)}}function px(v){U.kok.updateMatrixWorld(!0),ln.copy(U.goz),U.kule.localToWorld(ln),Yn.copy(U.goz),Yn.x+=10,Yn.y+=Math.tan(Math.min(.9,v*.62))*10-(g<m?-.9:1.3),g<m&&(ln.y+=.35),U.kule.localToWorld(Yn);let A=Math.tan(Math.min(.9,v*.62))*.8,k=-(g<m?-.9:1.3)+(Yn.y-ln.y-A*12.5+(g<m?-.9:1.3))*.05,z=Math.atan2(Yn.x-ln.x,-(Yn.z-ln.z))*(g<m?.35:0);xe.hz||(xe.y=ln.y,xe.e=k,xe.b=z,xe.k=A,xe.x=ln.x,xe.hz=1),xe.x+=(ln.x-xe.x)*.1,xe.y+=(ln.y-xe.y)*.07,xe.e+=(k-xe.e)*.04,xe.b+=Math.max(-.003,Math.min(.003,(z-xe.b)*.05)),xe.k+=Math.max(-.05,Math.min(.05,(A-xe.k)*.08)),Object.values(fa.L||{}).forEach(H=>{H.g.visible=H.p.distanceTo(ln)>7}),r.position.set(xe.x,xe.y,ln.z),Yn.set(xe.x+Math.sin(xe.b)*10,xe.y+xe.e+xe.k,ln.z-Math.cos(xe.b)*10),r.lookAt(Yn),r.updateMatrixWorld(!0)}function mx(v,A,k){k?pa.copy(A):pa.lerp(A,.06),Ye.position.set(v.x,v.y-.35,v.z),Ye.lookAt(pa),Ye.updateMatrixWorld(!0)}let Eo=rn(0,0,0);function gx(v,A,k,z){z=z||r,Eo.set(v,A,k).applyMatrix4(z.matrixWorldInverse);let H=-Eo.z;return Eo.applyMatrix4(z.projectionMatrix),{x:(Eo.x+1)/2*g,y:(1-Eo.y)/2*m,k:m/2/Math.tan(z.fov*Math.PI/360)/H,on:H>0}}let sf=new gl,wp=new Et;function xx(v,A,k,z){wp.set(v/g*2-1,1-A/m*2),sf.setFromCamera(wp,z||r);let H=sf.ray.origin,nt=sf.ray.direction,it=nt.z<-.01?(k-H.z)/nt.z:60;return nt.y<0&&H.y+nt.y*it<.05&&(it=(.05-H.y)/nt.y),rn(H.x+nt.x*it,H.y+nt.y*it,H.z+nt.z*it)}function yx(v,A,k){Pp(v),zx(v,k||0),he(v),Ct(v),Mo(v),oc(v,A)}function vx(v){et.position.set(0,0,v),Z.position.set(0,0,v);let A=34/1536,k=Math.round(v/A)*A;c.target.position.set(0,0,k-10),c.position.set(-15,27,k+9),U&&(U.kok.position.z=v),xe.on&&xe.n++%4===0&&(Mn.visible=!1,U.icGor(!1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(_r),e.render(i,Ye),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,U.icGor(!0),Mn.visible=!0),e.render(i,r)}let Mr=new Cr;Mr.background=new Qt(8160909),Mr.environment=o,Mr.environmentIntensity=.5,Mr.fog=new xs(8160909,24,52),Mr.add(new Es(16777215,7827818,1.5));let ma=new Ts(16773852,2.6);ma.position.set(6,11,-9),ma.castShadow=!0,ma.shadow.mapSize.set(1024,1024),Object.assign(ma.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),ma.shadow.normalBias=.04,Mr.add(ma);{let v=new se(new _s(60,40).rotateX(-Math.PI/2),Yt(6055018,{roughness:.9}));v.receiveShadow=!0;let A=new se(new Pr(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Yt(13214780,{roughness:.9}));A.receiveShadow=!0;let k=new se(new yn(4.55,4.55,.02,56),Yt(7042170,{roughness:.85}));k.receiveShadow=!0,Mr.add(v,A,k)}let To=new On(30,1,.5,120);function Rp(v,A,k,z,H,nt){let it=v.width,Mt=v.height;if(!it||!Mt)return;let Nt=A.kok.parent;Mr.add(A.kok);let Wt=A.kok.position.clone(),ye=A.kok.rotation.clone();A.kok.position.set(0,0,0),A.kok.rotation.set(0,0,0),A.kok.scale.setScalar(nt||1),To.aspect=it/Mt;let ue=H||7+A.olcu.L*.85;To.position.set(Math.sin(k)*ue,z,-Math.cos(k)*ue),To.lookAt(0,H?A.olcu.tepe*.42:A.olcu.tepe*.46,0),To.updateProjectionMatrix();let He=Math.min(1,1e3/it);e.setPixelRatio(1),e.setSize(Math.round(it*He),Math.round(Mt*He),!1),e.render(Mr,To),v.getContext("2d").drawImage(n,0,0,it,Mt),A.kok.scale.setScalar(1),A.kok.position.copy(Wt),A.kok.rotation.copy(ye),Mr.remove(A.kok),Nt&&Nt.add(A.kok)}let cc=lg(t,e,o),_x={basla:(v,A,k)=>cc.basla(v,A,U,k),adim:cc.adim,ciz:()=>cc.ciz(g,m),bitir:cc.bitir},uc={},Cp=v=>[v.gv,v.nm,v.boya,v.tp,JSON.stringify(v.pr||0),v.aci,v.kit,v.pl,v.fk,v.fr,v.fs].join("|"),Mx=v=>!!uc[Cp(v)];function Sx(v,A){let k=Cp(A);if(!uc[k]){let z=cg(t,Object.assign({sl:{}},A)),H=t.tuval(300,156);z.guncelle(0,0,.4),Rp(H,z,A.aci||.95,1.6+z.olcu.yuk*.9,(A.yakin?3:4.4)+z.olcu.L*(A.yakin?1.05:1.42)),z.at(),uc[k]=H}v.drawImage(uc[k],-150,-78)}function bx(v){let A=!1,k=()=>{A||(A=!0,v())};setTimeout(k,6e3);let z=["top","mk"].map(bo);e.compileAsync(i,r).then(k,k),z.forEach(H=>{H.visible=!1})}let Ex={a:M.a,b:M.b,k:M.k,dm:x,kr:T,kz:Y.kirmizi,bz:O},_2=window.BOSS,Tx=Yt(8094860,{roughness:.5,metalness:.4}),Kn=null,ga=[],us=v=>(v-190)*fe,Sr=v=>(400-v)*fe;function Ax(v,A){let k=Ex[A[1]];if(A[0]==="k")E(v,ft(A[4]*fe,A[5]*fe,A[6]*fe,.04),k,us(A[2]+A[4]/2),Sr(A[3]+A[5]/2),(A[7]||0)*fe);else if(A[0]==="d")E(v,rt(A[4]*fe,A[4]*fe,A[5]*fe,24),k,us(A[2]),Sr(A[3]),(A[6]||0)*fe,Math.PI/2);else if(A[0]==="p"){let z=A[2].map(H=>[us(H[0]),Sr(H[1])]);Zr.area(z.map(H=>new Et(H[0],H[1])))<0&&(z=z.reverse()),E(v,Oe(Ge(z),A[3]*fe,A[3]>12?.05:.02),k,0,0,(A[4]||0)*fe)}else{let z=new Sn(1,26,18).scale(A[4]*fe,A[5]*fe,A[5]*fe);E(v,z,k,us(A[2]),Sr(A[3]),0),[.35,.94].forEach(H=>[-1,1].forEach(nt=>{H>.9&&E(v,new Hn(A[5]*fe*.62,.06,6,24),M.k,us(A[2]+nt*A[4]*.78),Sr(A[3]),0,0,Math.PI/2)}))}}function Ip(v,A){let k=A.pr?A.pr.q.o:v.Q.govde,z=0;return k.forEach(H=>{let nt,it,Mt,Nt,Wt;if(H[0]==="k")nt=H[2],it=H[3],Mt=nt+H[4],Nt=it+H[5],Wt=H[6]/2+(H[7]||0);else if(H[0]==="d")nt=H[2]-H[4],Mt=H[2]+H[4],it=H[3]-H[4],Nt=H[3]+H[4],Wt=H[5]/2+(H[6]||0);else if(H[0]==="p"){let ye=H[2].map(He=>He[0]),ue=H[2].map(He=>He[1]);nt=Math.min(...ye),Mt=Math.max(...ye),it=Math.min(...ue),Nt=Math.max(...ue),Wt=H[3]/2+(H[4]||0)}else nt=H[2]-H[4],Mt=H[2]+H[4],it=H[3]-H[5],Nt=H[3]+H[5],Wt=H[5];nt<A.px+A.r*.7&&Mt>A.px-A.r*.7&&it<A.py+A.r*.7&&Nt>A.py-A.r*.7&&(z=Math.max(z,Wt))}),z}function wx(v){kp();let A=new At,k=new At,z=new At;A.add(k),k.add(z),z.position.set(0,-Sr(300),0);let H=Ze=>{let Gn=new At;return Ze.forEach(Fi=>Ax(Gn,Fi)),Se(Gn)},nt=v.Q.govde,it=[];for(let Ze=0;Ze<nt.length;Ze+=2)it.push(nt.slice(Ze,Ze+2));let Mt=it.map(Ze=>{let Gn=H(Ze);return z.add(Gn),Gn}),Nt=v.L.map(Ze=>{if(Ze.yok)return null;let Gn=Ze.q.pv||[190,200],Fi=new At,di=H(Ze.q.o);return di.position.set(-us(Gn[0]),-Sr(Gn[1]),0),Fi.add(di),z.add(Fi),Fi}),Wt=v.Q.cek,ye=(Wt[2]+7)*fe,ue=Ip(v,v.H[v.H.length-1])*fe,He=new At,Le=[-1,1].map(Ze=>{let Gn=E(He,_e(1,ye*2,.16),Tx,0,0,.36);return Gn.castShadow=!0,Gn.userData.s=Ze,Gn}),Ue=new At;[-1,1].forEach(Ze=>{E(Ue,_e(.2,ye*2+.4,.5),x,Ze*(ye+.1),0,.2),E(Ue,_e(ye*2+.4,.2,.5),x,0,Ze*(ye+.1),.2)}),E(Ue,_e(ye*2,ye*2,.06),T,0,0,.02);let gn=Se(Ue);He.add(gn),He.position.set(us(Wt[0]),Sr(Wt[1]),ue),z.add(He),A.scale.setScalar(v.o*40),A.position.set(v.X,v.taban,v.z),i.add(A),Kn={d:v,g:A,gv:k,ic:z,govde:Mt,par:Nt,kn:Le,kp:He,r:ye,gel:0},Pp(0)}function Pp(v){for(let Nt=ga.length-1;Nt>=0;Nt--){let Wt=ga[Nt];(Wt.t+=v)<0||(Wt.v.y-=v*Wt.yc,Wt.m.position.addScaledVector(Wt.v,v),Wt.m.rotation.x+=Wt.w.x*v,Wt.m.rotation.z+=Wt.w.z*v,Wt.m.position.y<Wt.alt&&Wt.v.y<0&&(Wt.v.set(Wt.v.x*.4,0,Wt.v.z*.4),Wt.w.multiplyScalar(.3),Wt.yc=0,Wt.bat||(Wt.bat=Wt.t)),Wt.bat&&Wt.t>Wt.bat+.8&&(Wt.m.position.y-=v*1.6),Wt.t>3.4&&(ui(Wt.m),ga.splice(Nt,1)))}if(!Kn)return;let{d:A,g:k,gv:z,par:H,kn:nt,r:it}=Kn;Kn.gel=Math.min(1,Kn.gel+v*.7),k.position.y=A.taban-(1-ur(0,1,Kn.gel))*12,z.position.set(A.bx*fe,Sr(300)-A.by*fe,0),z.rotation.z=-A.ba,H.forEach((Nt,Wt)=>{if(!Nt)return;let ye=A.L[Wt],ue=ye.q.pv||[190,200];Nt.position.set(us(ue[0]+ye.dx),Sr(ue[1]+ye.dy),0),Nt.rotation.z=-ye.a});let Mt=it*(1-A.kapi*.86);nt.forEach(Nt=>{Nt.scale.x=Mt,Nt.position.x=Nt.userData.s*(it-Mt/2)})}function hc(v,A,k){v.updateMatrixWorld(!0);let z=new Pi().setFromObject(v),H=z.getCenter(rn(0,0,0)),nt=new At;nt.position.copy(H),i.add(nt),nt.updateMatrixWorld(!0),nt.attach(v),ga.push({m:nt,t:-(A||0)*.08,yc:k,alt:Math.min(H.y,(z.max.y-z.min.y)*.3+.2),v:rn((H.x-Kn.d.X)*.22,.7,.9),w:rn(.35,0,-Math.sign(H.x-Kn.d.X||1)*.4)})}function Rx(v){let A=Kn.par[v];if(!A)return;let k=new Pi().setFromObject(A),z=k.getCenter(rn(0,0,0));Kn.par[v]=null,hc(A,0,5),ze(z.x,z.y,z.z+.8,1.6,null,12,.9),yt(z.x,z.y,z.z+1,3,2,10521454,0,0,0,.3)}function Cx(){if(!Kn)return;let v=0;Kn.par.forEach(A=>{A&&hc(A,v++,2.6)}),Kn.govde.forEach(A=>hc(A,v++,2.6)),hc(Kn.kp,v,2.6),ui(Kn.g),Kn=null}function kp(){Kn&&(ui(Kn.g),Kn=null),ga.forEach(v=>ui(v.m)),ga=[]}function Ix(v,A,k){for(let z=0;z<26;z++)xt.push({x:v+(ot()-.5)*4,y:A+(ot()-.5)*2,z:k,vx:(ot()-.5)*7,vy:5+ot()*5,vz:1+ot()*4,a:0,b:ot()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+ot()*.6,c:"#E2B23C"})}let af={};function Px(v){if(af[v])return af[v];let A=new At,k=Yt({kirmizi:11030591,mavi:5010321,sari:12096074}[v],{roughness:.55});return E(A,new Sn(.95,20,16).scale(1,1.12,1),k,0,1.75,0),E(A,new vn(.42,.6,14).rotateX(Math.PI),k,0,.72,0),[-1,1].forEach(z=>E(A,_e(.05,.75,.05),L,z*.28,.12,0,0,0,z*-.3)),af[v]=Se(A)}let of=null;function kx(v){if(!of){let H=new At,nt=Yt(10238764,{roughness:.6});E(H,rt(.78,.78,1.9,22),nt),[-.62,.62].forEach(it=>E(H,rt(.82,.82,.16,22),x,0,it,0)),E(H,rt(.7,.7,.06,22),x,0,.95,0),E(H,Oe(Ge([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),Y.pirinc,0,.02,.8),E(H,_e(.08,.3,.06),Y.siyah,0,.02,.87),E(H,_e(.08,.08,.06),Y.siyah,0,-.22,.87),of=Se(H)}let A=new At,k=of.clone(),z=new se(pe,M.k);z.castShadow=!0,A.add(k,z),A.userData={b:k,kz:z},v.nes=A,i.add(A),ae.push(A)}function Dx(v,A){let k=v.nes,z=v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)),H=1-(1-z)*(1-z);k.visible=z>.01,k.position.set(v.x,v.y-(1-H)*(v.y+1.6),v.z),k.userData.b.rotation.z=Math.sin(A*11)*v.sal*.05,k.userData.kz.scale.set(1.5,Math.max(.05,v.y-.95),1.2),k.userData.kz.position.y=-.95-Math.max(.05,v.y-.95)/2}function Lx(v,A,k,z,H){let nt=new At;E(nt,_e(v,A,.18),G,0,A/2,0),[.2,.5,.8].forEach(Mt=>E(nt,_e(v,.16,.08),x,0,A*Mt,.12)),E(nt,_e(.3,A+.3,.4),Re,-H*(v/2-.15),A/2,.02);let it=Se(nt);return it.position.set(k,0,z),i.add(it),ae.push(it),it}let Gs=new At,fc=new At;E(Gs,rt(.05,.07,3.6,8),x,0,1.8,0);{let v=new At;for(let A=0;A<4;A++)E(v,new yn(.34-A*.055,.34-(A+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),A%2?O:Yt(11556159,{side:ci}),.21+A*.42,0,0);fc.add(Se(v))}fc.position.y=3.5,Gs.add(fc),Gs.visible=!1,i.add(Gs);let lf=0;function Nx(v,A,k){Gs.visible=!!v,lf=v,v&&Gs.position.set(-k,B(A),A)}let cf=[],Ci=null,uf=0;function Ux(v,A,k,z){let H=t.rng(v*313+11),nt=(Le,Ue,gn,Ze,Gn,Fi,di,Hr)=>{let br=new Zn(Le,Ue,gn);return Hr&&br.rotateZ(Hr),[br.translate(Ze,Gn,Fi),di]};cf=[];let it=ri([...[-1,1].flatMap(Le=>[-1,1].map(Ue=>nt(.22,5,.22,Le*1.1,2.5,Ue*1.1,"#5f4226"))),nt(3,.2,3,0,5,0,"#75532f"),nt(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new vn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],nt(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),Mt=ri([[new yn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new vn(1.25,1.2,8).translate(0,6,0),"#4a331d"],nt(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Nt=ri([[new vn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],nt(.1,.7,.1,0,3.1,0,"#4f3820")]),Wt=ri([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([Le,Ue])=>[new yn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(Le,Ue,0),Ue>1?"#7d5a34":"#6f4f2d"])),ye=[[],[],[],[]],ue=1;for(let Le=-16;Le>-A;Le-=17+H()*9){let Ue=Math.floor(H()*4),gn=ue*(9.5+H()*4);ue=-ue,ye[Ue].push([gn,k(gn,Le)-.05,Le,1,-ue*(.3+H()*.5)])}[it,Mt,Nt,Wt].forEach((Le,Ue)=>{ye[Ue].length&&ut(Le,u,ye[Ue])});let He=ri([0,1,2,3].flatMap(Le=>{let Ue=Le*Math.PI/2;return[[new Zn(.16,3,.12).translate(0,1.5,0).rotateZ(Ue),"#4f3820"],[new Zn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(Ue),"#a8987a"]]}));if(ye[1].forEach(Le=>{let Ue=new se(He,u),gn=new At;gn.position.set(Le[0],Le[1]+5.3,Le[2]),gn.rotation.y=Le[4],Ue.position.z=1.35,gn.add(Ue),V.add(gn),cf.push(Ue)}),z&&v>1){let Le=Ti(512,208,di=>{di.fillStyle=z[0]==="BOSS"?"#A97540":"#8F3F2C",di.fillRect(0,0,512,208),di.fillStyle="#CDB083",di.textAlign="center",di.font="900 84px Arial,sans-serif",di.fillText(z[0],256,92),di.font="900 52px Arial,sans-serif",di.fillText(z[1],256,168,490)}),Ue=8.2,gn=-22,Ze=new At,Gn=new se(ri([nt(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),nt(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),nt(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),u),Fi=new se(new In(3.9,1.58).translate(0,2.9,.07),new Ei({map:Le}));Fi.name="tabela",Ze.add(Gn,Fi),Ze.position.set(Ue,k(Ue,gn),gn),Ze.rotation.y=-.3,V.add(Ze)}if(Ci&&(Ci.geometry.dispose(),i.remove(Ci),Ci=null),v>=3){let Ue=new bn,gn=new Float32Array(270);Ue.setAttribute("position",new Nn(gn,3));let Ze={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[N.bitki];Ci=new $o(Ue,new Ya({color:Ze[0],size:Ze[1],transparent:!0,opacity:.7,depthWrite:!1})),Ci.userData={L:Array.from({length:90},()=>[H()*34,H()*13,H()*30]),H:Ze},Ci.frustumCulled=!1,i.add(Ci)}}function zx(v,A){if(cf.forEach(Mt=>{Mt.rotation.z-=v*(.25+Math.abs(A)*.4)}),Gs.visible){let Mt=Math.min(1,Math.abs(lf)*1.3);fc.rotation.set(0,lf>0?0:Math.PI,-(1-Mt)*1.35+Math.sin(uf*2.2)*.05)}if(!Ci)return;uf+=v;let{L:k,H:z}=Ci.userData,H=Ci.geometry.attributes.position,nt=r.position.z,it=(Mt,Nt)=>(Mt%Nt+Nt)%Nt;Ci.userData.x=(Ci.userData.x||0)+v*(A*6-z[3]*.5),k.forEach((Mt,Nt)=>{H.setXYZ(Nt,it(Mt[0]+Ci.userData.x,34)-17,it(Mt[1]-uf*z[2],13),nt-5-it(Mt[2]+nt,30))}),H.needsUpdate=!0}return n.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:fa,icAc:dx,icKam:px,dronKam:mx,dereKoy:rc,deneme:_x,resimVar:Mx,topAl:Ie,topRenk:Pt,halka:le,isaret:st,robotDagil:W,hazirla:bx,kayma:yr,boyut:b,bolumKur:Xt,tankTak:an,get tank(){return U},get dev(){return yi},kamera:r,duragan:da,durus:Xn,menuKam:vr,ekran:gx,isin:xx,hedefKur:tt,hedefSil:mt,hedefCiz:Lt,rayTakim:vt,ipTakim:dt,kutuTakim:Ht,takimGit:sc,sandikKoy:me,kutukKoy:ge,projektor:cn,dusecek:nc,dronTakip:gr,fkRenk:_h,sandikSil:xr,devKur:rf,devYik:lc,parcala:ze,duman:yt,mermiAl:bo,mermiKoy:j,nisanCiz:ee,izCiz:Vt,yuk:B,siperTakim:ie,plakaKoy:Xe,kapiKoy:Lx,bossKoy:wx,bossOn:Ip,bossDok:Rx,bossYik:Cx,altinSac:Ix,ruzgarKoy:Nx,carkKoy:zn,nesneSil:mn,bariyer:Qn,bariyerAc:re,bariyerSil:oi,adim:yx,ciz:vx,olc:w,garajCiz:Rp,resim:Sx,geriDon:_,temizle:J,bilgi:()=>({kal:h,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var gt=function(n){return document.getElementById(n)},te=window.CIZ,si=window.BOSS,Fn=Math.PI*2,tn=Math.random,ua=window.TK_DENE||"",wh=ua+"tk_kayit",Rg=ua+"tk_kayit_yedek",Cg="tk_ayar";function Gl(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0},pr:{}}}function pr(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function wn(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function os(n,t){if(!t||typeof t!="object")return n;var e=Gl();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(wn(n[i],1e8),wn(t[i],1e8))}),e.bol=Math.max(1,wn(n.bol,9999),wn(t.bol,9999)),e.gv=Math.max(1,wn(n.gv,6),wn(t.gv,6)),e.nm=Math.max(wn(n.nm,Vl),wn(t.nm,Vl)),e.hz=Math.max(wn(n.hz,Wl),wn(t.hz,Wl)),Rh.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(te.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(r){/^\d{1,4}$/.test(r)&&(e.yl[r]=Math.max(e.yl[r]||0,wn(i[r],3)))})}),si.SIRA.forEach(function(i){var r=Math.max(wn((n.bs||{})[i],9999),wn((t.bs||{})[i],9999));r&&(e.bs[i]=r)}),e.dn=fp(n.dn,t.dn),e.pr=up(n.pr,t.pr),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Vl=12,Wl=10,Rh=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],Or=[null,{ad:"Kar Leopar\u0131",p:2500,y:"H\u0131zl\u0131d\u0131r, karda daha da h\u0131zlan\u0131r."},{ad:"\xC7\xF6l Akrebi",p:3500,y:"Uzun namlu: ni\u015Fan \xE7izgisi \xE7ok uzar, mermi g\xFC\xE7lenir."},{ad:"Nehir Timsah\u0131",p:4500,y:"Tepelerde az sallan\u0131r, yana \xE7abuk ka\xE7ar."},{ad:"F\u0131rt\u0131na Kartal\u0131",p:6e3,y:"En \xE7abuk dolduran tank. Makinelisi iki kat g\xFC\xE7l\xFC."},{ad:"Da\u011F Ejderi",p:8e3,y:"\u0130ki kalkan fazla. Mermisi en g\xFC\xE7l\xFC olan."}],JS=["","\xC7elik","G\xFC\xE7lendirilmi\u015F","Efsane"],Xl={db:{ad:"Dozer b\u0131\xE7a\u011F\u0131",p:[900,1600,2600],y:["Yola k\xFCt\xFCkler \xE7\u0131kar: it, yoldan at, alt\u0131n kazan.","Di\u015Fli b\u0131\xE7ak: daha \xE7ok ve kal\u0131n k\xFCt\xFCk, daha \xE7ok alt\u0131n.","Kanatl\u0131 b\u0131\xE7ak: kocaman kayalar\u0131 da iter."]},kp:{ad:"Kar paleti",p:[900,1600,2600],y:["Geni\u015F palet: yana daha \xE7abuk ka\xE7ars\u0131n.","\xC7elik pen\xE7eler: karda kaymaz, h\u0131zlan\u0131r.","En geni\u015F palet: yana en \xE7abuk ka\xE7an tank."]},zh:{ad:"Ek z\u0131rh",p:[1100,1900,3e3],y:["Kalkan\u0131n 4 olur.","\xC7ift s\u0131ra z\u0131rh: kalkan\u0131n 5 olur.","Alt\u0131n kenarl\u0131 z\u0131rh: kalkan\u0131n 6 olur."]},pj:{ad:"Projekt\xF6r",p:[800,1400,2300],y:["Merminin d\xFC\u015Fece\u011Fi yeri sar\u0131 halkayla g\xF6sterir.","\u0130kiz projekt\xF6r: hedefi tutturunca halka ye\u015Fil olur.","D\xF6rtl\xFC projekt\xF6r: en uzun ni\u015Fan \xE7izgisi, en geni\u015F \u0131\u015F\u0131k."]},mt:{ad:"Motor",p:[1e3,1700,2800],y:["\u0130ki egzoz: tank h\u0131zlan\u0131r.","Turbo fan: daha h\u0131zl\u0131.","\xC7ift t\xFCrbin: en h\u0131zl\u0131 tank."]},rd:{ad:"Radar",p:[1e3,1800,2900],y:["Her durakta bir hedefi i\u015Faretler: ona vuru\u015Fun g\xFC\xE7l\xFC.","\xC7anak radar: 2 hedef i\u015Faretler, vuru\u015Fun daha g\xFC\xE7l\xFC.","\xDC\xE7 panelli radar: 3 hedef i\u015Faretler, dronlar en \xE7abuk."]}},Ds=["db1","kp1","t1","zh1","pj1","db2","t2","mt1","rd1","kp2","zh2","t3","pj2","db3","mt2","t4","rd2","kp3","zh3","pj3","t5","mt3","rd3"];function la(n){return X.gv>=(n[0]==="t"?6:3)&&Ds.indexOf(n)<=X.pr.n}function $S(n){return n[0]==="t"||+n[2]==1||X.pr[n.slice(0,2)]>=+n[2]-1}function Ig(n){return n[0]==="t"?!!X.pr.ac[n[1]]:X.pr[n.slice(0,2)]>=+n[2]}function Pg(n){return n[0]==="t"?0:Xl[n.slice(0,2)].p[+n[2]-1]}function cp(n){return n[0]==="t"?Or[+n[1]].ad:JS[+n[2]]+" "+Xl[n.slice(0,2)].ad.toLocaleLowerCase("tr")}function up(n,t){n=n||{},t=t||{};var e={n:Math.max(wn(n.n,1e6),wn(t.n,1e6)),fn:Math.max(wn(n.fn,1e6),wn(t.fn,1e6)),fa:wn(t.fa===void 0?n.fa:t.fa,1),fr:wn(t.fr===void 0?n.fr:t.fr,11),ac:{},tp:0,ia:n.ia||t.ia?1:0};Object.keys(Xl).forEach(function(s){e[s]=Math.max(wn(n[s],3),wn(t[s],3))});for(var i=1;i<Or.length;i++)((n.ac||{})[i]||(t.ac||{})[i])&&(e.ac[i]=1);var r=t.tp===void 0?n.tp:t.tp;return e.tp=e.ac[r]?+r:0,e}var lo=[1,3,6,9],kg=["H\u0131zl\u0131 gider, kocaman f\xFCzesi bir s\xFCr\xFC hedefi birden vurur.","F\xFCzesi daha \xE7abuk dolar.","Turbo motor: daha da h\u0131zl\u0131.","\xC7ift f\xFCze: iki yeri birden vurur!"];function Hh(){return X.pr.fn>=lo[0]}function Ni(){return Hh()&&!!X.pr.fa}function Yl(){return lo.filter(function(n){return X.pr.fn>=n}).length-1}function mr(n){return X.pr.tp===n&&X.gv>=6}function hp(){return!!S&&Wg(S.b,S.gr)===2}function hg(){return(Ni()?Yl()>1?.32:.24:0)+1+.07*X.pr.mt+(mr(1)?.1:0)+(hp()?.05*Math.max(0,X.pr.kp-1)+(mr(1)?.12:0):0)}function jS(){return(Ni()?.15:0)+1+.15*X.pr.kp+(mr(3)?.25:0)}function co(){return 3+X.pr.zh+(mr(5)?2:0)}function QS(){return(Ni()?1.35:1)*(mr(5)?1.2:mr(2)?1.1:1)}var fg=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function Dg(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function Lg(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function tr(n){return Math.pow(1.22,n)}function tb(n){return .85*Math.pow(.915,n)}function Ls(){return Math.max(0,X.kz-X.hc)}var eb=[700,1300,2200,0];function Ng(){var n=fg[0],t=null;return fg.forEach(function(e){X.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var Ug=ua+"tk_boss",X=os(os(Gl(),os(os(Gl(),pr(Rg)),pr(wh))),{bs:pr(Ug)||{},sb:(pr(wh)||{}).sb}),Qd=ua+"tk_dron";function fp(n,t){return n=n||{},t=t||{},{lz:Math.max(wn(n.lz,3),wn(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(wn(n.rb,1e6),wn(t.rb,1e6))}}X.dn=fp(X.dn,pr(Qd));var tp=ua+"tk_parca";X.pr=up(X.pr,pr(tp)||void 0);function nb(){X.pr.ia||(X.pr.ia=1,Object.keys(X.pr.ac).forEach(function(n){X.kz+=Or[n].p}),Ui())}nb();ua&&(X.kz=Math.max(X.kz,X.hc+9e4),X.pr.n=Math.max(X.pr.n,30),X.pr.fn=Math.max(X.pr.fn,9),X.sl.dr=1,X.dn.bd=1);function Ui(){try{X=os(os(Gl(),pr(wh)),X);var n=JSON.stringify(X);localStorage.setItem(wh,n),localStorage.setItem(Rg,n),localStorage.setItem(Ug,JSON.stringify(X.bs)),X.dn=fp(X.dn,pr(Qd)),localStorage.setItem(Qd,JSON.stringify(X.dn)),X.pr=up(pr(tp),X.pr),localStorage.setItem(tp,JSON.stringify(X.pr))}catch{}}var zg=ua+"tk_ad",wi=Object.assign({ad:{},pl:{},g:{}},pr(zg)||{});function dp(){try{localStorage.setItem(zg,JSON.stringify(wi))}catch{}}function ib(n){return wi.ad[n]||(n?Or[n].ad:te.GOVDE[X.gv].ad)}var pn=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0,goz:0},pr(Cg)||{});function Ql(){try{localStorage.setItem(Cg,JSON.stringify(pn))}catch{}}var Qe=null,Nl,Kl,Ch,ep,rb=[0,.28,.6];function Bn(){if(Qe){Qe.state!=="running"&&Qe.resume();return}try{Qe=new(window.AudioContext||window.webkitAudioContext)}catch{return}Nl=Qe.createGain(),Nl.connect(Qe.destination),Kl=Qe.createGain(),Kl.connect(Nl),Ch=Qe.createGain(),Ch.connect(Nl),ep=Qe.createBuffer(1,Qe.sampleRate,Qe.sampleRate);for(var n=ep.getChannelData(0),t=0;t<n.length;t++)n[t]=tn()*2-1;pp()}function pp(){Qe&&(Nl.gain.setTargetAtTime(rb[pn.ses],Qe.currentTime,.08),Kl.gain.setTargetAtTime(pn.muzik?.5:0,Qe.currentTime,.15))}function hi(n,t,e,i,r,s,a){var o=Qe.createOscillator(),l=Qe.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(s||Ch),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function hr(n,t,e,i,r){var s=Qe.createBufferSource(),a=Qe.createBiquadFilter(),o=Qe.createGain();s.buffer=ep,s.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),s.connect(a),a.connect(o),o.connect(r||Ch),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.start(n,tn()*.5),s.stop(n+t+.03)}var sb={top:function(n){hr(n,.32,.55,900+X.nm*20),hi(130-X.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){hr(n,.06,.14,2200)},roket:function(n){hr(n,.7,.3,1800)},havan:function(n){hi(90,n,.35,"sine",.7,null,45),hr(n,.2,.3,500)},tik:function(n){hi(240,n,.09,"square",.1),hr(n,.08,.3,1500)},kir:function(n){hr(n,.22,.55,2600),hr(n+.05,.2,.35,1300),hi(170,n,.12,"square",.13,null,80)},buyuk:function(n){hr(n,1.1,.7,1500),hi(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)hr(n+.12+t*.11,.12,.3,2400)},tam:function(n){hi(880,n,.12,"sine",.2),hi(1318,n+.08,.2,"sine",.18)},celik:function(n){hi(620,n,.22,"triangle",.16),hi(930,n,.16,"sine",.1)},yanlis:function(n){hi(200,n,.16,"sine",.25)},yumus:function(n){hr(n,.3,.4,700),hi(120,n,.18,"sine",.3,null,70)},lazer:function(n){hi(330,n,.8,"sine",.07,null,392),hi(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){hi(t,n+e*.09,.32,"triangle",.26)}),hr(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){hi(t,n+e*.13,.3,"triangle",.26),hi(t/2,n+e*.13,.3,"square",.05)})}};function Ce(n){Qe&&pn.ses&&Qe.state==="running"&&sb[n](Qe.currentTime)}var Pn={t:0,a:0,ac:!1,r:null};function ab(n){if(Qe){var t=te.rng(n*77+5),e=[0,3,5,7,10];Pn.m=[];for(var i=0;i<32;i++)Pn.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);Pn.k=[98,110,87,104][n%4],Pn.a=0,Pn.t=Qe.currentTime+.1,Pn.ac=!0}}function dg(n,t,e,i){var r=Qe.createOscillator(),s=Qe.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.connect(s),s.connect(Kl),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e*.4),s.gain.linearRampToValueAtTime(1e-4,t+e),r.start(t),r.stop(t+e+.03)}function ob(){if(!(!Qe||!Pn.ac||!pn.muzik||!pn.ses||Qe.state!=="running"))for(Pn.t<Qe.currentTime-.5&&(Pn.t=Qe.currentTime+.05);Pn.t<Qe.currentTime+.22;){var n=Pn.a,t=Pn.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(dg(t*2,Pn.t,3.6,.05),dg(t*3,Pn.t,3.6,.035));var e=Pn.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&hi(Pn.k*2*Math.pow(2,e/12),Pn.t,.24,"triangle",.13,Kl),Pn.t+=.155,Pn.a++}}var Fg=gt("sahne"),Q=ug(Fg,te),Dn=1,kn=1,Ih="";function Bg(){Dn=innerWidth,kn=innerHeight,Q.boyut(Dn,kn),un==="garaj"&&$l(1)}function lb(){return JSON.stringify([X.gv,X.nm,X.sb,X.sl,X.dn.lz,X.dn.bd,Ns()])}function Ns(){var n=X.pr;return{tp:X.gv>=6?n.tp:0,pr:{db:n.db,kp:n.kp,zh:n.zh,pj:n.pj,mt:n.mt,rd:n.rd},kit:S&&S.gr?S.gr.kit:void 0,pl:wi.pl[X.gv>=6?n.tp:0]||"",fk:Ni()?1:0,fr:n.fr,fs:Yl()}}var Zl="",pg="";function Fs(){var n=lb();if(Zl!==n){Zl=n;var t=JSON.stringify([X.sl.dr,X.dn.lz,X.dn.bd]);if(Q.tankTak(Object.assign({gv:X.gv,nm:X.nm,sl:X.sl,boya:X.sb},Ns())),un==="oyun"&&pg===t)return Q.tank;pg=t,Q.filo.kur(X.sl.dr?X.dn.lz:-1,X.dn.bd),un==="oyun"&&S&&Zg()}return Q.tank}function mp(n,t,e,i){var r=n+"|"+t+"|"+e;if(Ih===r){Q.temizle();return}Ih=r,Q.bolumKur(n,t,e,i,si.tabela(t))}var un="menu",S=null,ke=0,Ve=0,En=1,cb=42,Yi=26,Gh=18,Og=7.2,Vh=17,Wh=4.2,Di={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},_n=0,rs=0,ao=0,mg=0,ql=3,xi=0,Fl=0,Bl=0,Dl=0,Ll=0,ss=0,Qi=.08,Ph=0,Eh=0,er=!1,gg=0,xg=0,mo=0,go=0,Us=0,kh=0;var Li=[];function vo(){return Q.kamera.position.clone()}var Wn=vo(),Jl=vo(),Hg=vo(),Xi={x:0,y:0,p:null},qe={x:0,y:0,p:null};function gp(n){return Math.max(-1,Math.min(1,n))}function Gg(){return gp((Di.ileri?1:0)-(Di.geri?1:0)+Xi.y)}function Vg(){return gp((Di.ksag?1:0)-(Di.ksol?1:0)+Xi.x)}var zs={kar:{ad:"Karl\u0131 yol",tn:2,kit:"zincir",tank:1,ipucu:"Yol kaygan. Kaymayan bir \u015Fey laz\u0131m!",renk:"#DCE5EA"},col:{ad:"\xC7\xF6l yolu",tn:1,kit:"filtre",tank:2,ipucu:"Kum motora doluyor. Kumu tutan bir \u015Fey laz\u0131m!",renk:"#D9A869"},dere:{ad:"Dere yolu",tn:0,kit:"snorkel",tank:3,ipucu:"Yolu dereler kesiyor. Suda nefes alan bir \u015Fey laz\u0131m!",renk:"#7FA7B4"}},yg={zincir:"Kar zinciri",filtre:"Kum filtresi",snorkel:"\u015Enorkel"};function Xh(n){return n>=8&&!!X.sl.dr&&!si.bossMu(n)&&n%4===2}function np(n){var t=Object.keys(zs),e=Math.floor(n/4),i=e%3,r=e%2;return[0,1].map(function(s){var a=s===r;return{ar:t[(i+s)%3],zor:a,D:ub(n,a)}})}function ub(n,t){var e=si.duraklar(n,te.rng),i=e.length-1;return(t?[1,2,i-1]:[Math.max(1,i-2)]).forEach(function(r){r>0&&r<i&&(e[r]="robot")}),e}function hb(n){return n.filter(function(t){return t==="robot"}).length}function xp(){var n=S&&S.gr;return!!n&&(n.kit===zs[n.ar].kit||mr(zs[n.ar].tank))}function Th(n){return!!(S&&S.gr&&S.gr.ar===n&&!xp())}function Wg(n,t){return t?zs[t.ar].tn:uo(n)}function uo(n){return Math.floor((n-1)/3)%te.TEMA.length}function fb(n){return 1+.17*Math.min(n-1,60)}var vg=["kale","cark","gemi","ucak","robot"];function db(n){var t=si.duraklar(n,te.rng);if(n>=6){var e=si.bossMu(n)||!si.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function Dh(){return tr(X.nm)*(X.sl.ry?1.3:1)}var pb=.35;function mb(n){return Math.min(5,Math.floor(X.dn.rb/2),Math.floor((n-6)/2))}var yp={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function Fr(n){var t=-S.sx,e=Q.duragan(t),i=Q.tank.olcu,r=Math.max(kn*.17,96),s=t-n,a=Q.kayma(),o=Q.isin(Dn*.955,r,s,e),l=Q.isin(Dn*.045,r,s,e),c=Xg(e),u=Q.isin(Dn/2,c.y0-kn*.012,s,e),d=a?Q.isin(Math.min(Dn*.5,c.x1+Dn*.012),kn*.4,s,e).x:0,f=Math.max(-13,l.x),h=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:h,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,u.y),z:s}}function Xg(n){var t=Q.tank.olcu,e=-S.sx,i=Q.yuk(-S.sx),r=1e9,s=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var u=Q.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);r=Math.min(r,u.x),s=Math.max(s,u.x),a=Math.min(a,u.y)})})}),{x0:r,x1:s,y0:a}}function Ul(n,t,e){for(var i=Q.duragan(-S.sx),r=Xg(i),s=[],a=0,o=[14.5,17.5,20.5].map(Fr);s.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var u=Q.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=u.x,c.ey=u.y,c.er=t*u.k,!(c.ey+c.er*.8>r.y0&&c.ex+c.er*.8>r.x0&&c.ex-c.er*.8<r.x1)&&s.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&s.push(c)}return s}function Yg(){var n=S.b,t=S.D[S.di],e=te.rng(n*131+S.di*37+3),i=fb(n),r=[],s=["yuvarlak","kare","kalkan"],a=Dn<kn*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(X.gv-1)*.035),l;S.gorev=null,S.tip=t,S.duvar=[],S.donen=null,S.dv=0,S.rz=si.ruzgar(n,S.di,t,te.rng),Q.ruzgarKoy(S.rz,-S.sx-Q.tank.olcu.L*.5-2.6,Q.tank.olcu.en+ql+1);function c(Bt){return Bt=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:s[Math.floor(e()*3)],tip:"dik",faz:e()*Fn,sal:0,gel:-r.length*.12,no:"",hiz:1,x:0,y:0,z:0},Bt),Bt.bx=Bt.x,Bt.by=Bt.y,Bt.mhp=Bt.hp,Q.hedefKur(Bt),r.push(Bt),Bt}function u(Bt,Zt,Ie,Pt,en){var le=Ie*.95;S.duvar.push({plaka:!0,x:Bt,w:Ie,h:le,by:Zt,z:Pt,g:Ie*1.05,hiz:en,faz:e()*Fn,m:Q.plakaKoy(Ie,le,Bt,Pt)})}if(t==="dev"){Eb(i,e,u);return}if(t==="boss"){gb(i);return}function d(Bt){for(var Zt=Fr(18.5),Ie=Math.max(1.15,Math.min(o,(Zt.x1-Zt.x0)/Bt/2.3)),Pt=2.7+Math.min(1,n*.06),en=[],le=0;le<Bt;le++){var ve=Zt.x0+Ie+(Zt.x1-Zt.x0-2*Ie)*(Bt<2?.5:le/(Bt-1));c({x:ve,y:Ie+.35,z:Zt.z,r:Ie}),en.push({x:ve,w:Ie*2+.4,h:Math.min(3.5,Pt*(.85+e()*.25)),z:Zt.z+2.9})}Q.siperTakim(en,Zt.z),en.forEach(function(F){F.y0=0,F.y1=F.h,S.duvar.push(F)})}var f=Math.min(6,4+Math.floor(n/4)),h=Fr(Vh),p=(h.x0+h.x1)/2,y=h.x1-h.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var g=[],m=t==="karma"?2.6:h.y1-Math.max(h.y0,.3),_=Math.max(2,Math.min(f,Math.floor(m/1.9))),w=Math.min(o,m/_/2*.98);for(l=0;l<_;l++)g.push(h.y1-w-(m-2*w)*(l/(_-1)));for(l=0;l<f;l++){var b=l%_,P=b+_<f||l>=_,M=l>=_?1:-1;c({tip:"ray",y:g[b],x:P?p+M*y/4:p,z:h.z,r:w,g:(P?y/4:y/2)-w-(P?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}Q.rayTakim(h.x0+.3,h.x1-.3,g,h.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"ip",x:h.x0+2+(y-4)*((l+.5)/f),y:h.y1,z:h.z,ip:o+1.1+e()*Math.max(.3,h.y1-h.y0-2*o-1.2),hiz:1.1+e()*.3});Q.ipTakim(h.x0+.9,h.x1-.9,h.y1,h.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,y/f/2.15);var x=[];for(l=0;l<f;l++){var T=h.x0+o+(y-2*o)*(f<2?.5:l/(f-1)),O=Math.max(h.y0+o*.9,3);x.push([T,1.9]),c({tip:"cik",x:T,y:.4,z:h.z,yuk:O+e()*Math.max(.2,h.y1-o-O)-.4,hiz:.75+e()*.35,r:o})}Q.kutuTakim(x,h.z)}else if(t==="donen"){var L=Math.min(3.6,y/2-o-.2,(h.y1-h.y0)/2-o*.6),G=n<7?4:5;L<o*1.75&&(o=L/1.75);var C=Math.max(L+o+.4,h.y0+L+o*.6);for(S.donen={x:p,y:C,z:h.z,r:L,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:Q.carkKoy(p,C,h.z,L,G)},l=0;l<G;l++)c({tip:"donen",faz:l*Fn/G,x:p,y:C,z:h.z})}else if(t==="araba"){f=n<9?3:4;var B=[15,18,21,16.5];for(l=0;l<f;l++){var D=Fr(B[l]),V=(D.x1-D.x0)/2-o-.2;c({tip:"araba",x:(D.x0+D.x1)/2,y:o+1+l%2*1.1,z:D.z,g:V,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,y/f/2.4),l=0;l<f;l++){var Z=h.x0+o+(y-2*o)*(l/(f-1)),N=Math.max(h.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,h.y1-2*o-.6));c({x:Z,y:N,z:h.z}),u(Z,N,o*2.3,h.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,y/f/2.3),l=0;l<f;l++)c({tip:"balon",x:h.x0+o+.3+(y-2*o-.6)*(l/(f-1)),y:Math.max(h.y0,.4)+o*.5,z:h.z-l%2*2,yuk:Math.max(2.4,h.y1-Math.max(h.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var U=y<11?1:2,q=Math.min(o,1.15),et=q*2.05;for(l=0;l<U;l++){var ut=p+(U<2?0:(l-.5)*y*.52),Xt=Math.max(h.y0+.9,1.2);c({tip:"fici",x:ut,y:Xt,z:h.z,r:.95,hp:i*.4}),[[-et,.35],[et,.35],[0,et*1.12]].forEach(function(Bt){c({x:ut+Bt[0],y:Xt+Bt[1],z:h.z-.4,r:q,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var $t=Math.max(2.9,4.4-n*.06),ct=e()*Fn,xt=.6+Math.min(.4,n*.01),bt=y*.62,kt=Math.min(6.4,h.y1*.8),_t=Math.max(1.2,y/2-$t/2-1.6);for([-1,1].forEach(function(Bt){S.duvar.push({plaka:!0,yan:!0,x:p,x0:p+Bt*(bt+$t)/2,w:bt,h:kt,z:h.z+2.4,g:_t,hiz:xt,faz:ct,y0:0,y1:kt,m:Q.kapiKoy(bt,kt,p+Bt*(bt+$t)/2,h.z+2.4,Bt)})}),o=Math.min(o,y/9),l=0;l<4;l++)c({x:h.x0+o+.4+(y-2*o-.8)*(l/3),y:Math.max(h.y0,.4)+o+e()*Math.max(.3,Math.min(kt-1.4,h.y1-2*o)-Math.max(h.y0,.4)-o),z:h.z})}else if(t==="kacak")Ul(2,o,e).forEach(function(Bt){c({tip:"kacak",x:Bt.x,y:Bt.y,z:Bt.z})});else if(t==="robot"){var ot=S.ras=mb(n),ze=Math.min(4,2+Math.floor((ot+1)/2)),he=ot<1?0:ot<3?1:2,be=Fr(15.5),Ae=Fr(23),yt=Math.max(be.x0,Ae.x0)+1,Ct=Math.min(12.5,be.x1,Ae.x1)-1;Ct-yt<4&&(Ct=Math.min(8.5,Ae.x1),yt=Math.max(-6,Ct-6)),S.alan={x0:yt,x1:Ct,z0:be.z,z1:Ae.z},S.atB=3.4;var Rt=ot<2?0:ot<4?1:2;for(l=0;l<ze;l++){var Kt=yt+(Ct-yt)*((l+.5)/ze);c({tip:"robot",atar:l>=ze-he?1:0,tn:l+S.di,x:Kt,y:1.55,z:be.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,Dh()*(ot?1.6:.9)),guc:l>=ze-Rt?1:0,sekil:"yuvarlak",renk:l>=ze-he?"kirmizi":"mavi",hz:1.5+ot*.18+e()*.4,bekR:.3+l*.35})}}else if(t==="renk"){var Ut=["kirmizi","mavi","sari","yesil"],de=Ut[Math.floor(e()*4)],jt=Ut.filter(function(Bt){return Bt!==de})[Math.floor(e()*3)];Ul(7,o*.96,e).forEach(function(Bt,Zt){c({x:Bt.x,y:Bt.y,z:Bt.z,r:o*.96,renk:Zt<4?de:jt})}),S.gorev={tur:"renk",renk:de}}else if(t==="sira"){for(var pe=[];pe.length<4;){var ae=1+Math.floor(e()*Math.min(99,12+n*3));pe.indexOf(ae)<0&&pe.push(ae)}Ul(4,o*1.12,e).forEach(function(Bt,Zt){c({x:Bt.x,y:Bt.y,z:Bt.z,r:o*1.12,renk:"mavi",no:pe[Zt]})}),S.gorev={tur:"sira"}}else if(Ul(f,o,e).forEach(function(Bt,Zt){var Ie=t==="zirh"&&Zt%2===0;c({x:Bt.x,y:Bt.y,z:Bt.z,zirh:Ie,hp:Ie?i*2.4:i})}),t==="altin"){var oe=Fr(22.5);c({tip:"ray",x:(oe.x0+oe.x1)/2,y:oe.y1-o*.9,z:oe.z,g:(oe.x1-oe.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),Q.rayTakim(oe.x0+.3,oe.x1-.3,[oe.y1-o*.9],oe.z)}n>=20&&!S.gorev&&r.forEach(function(Bt,Zt){!Bt.zirh&&Bt.tip!=="fici"&&Bt.tip!=="kacak"&&Bt.tip!=="robot"&&(Zt+S.di)%3===0&&(Bt.zirh=!0,Bt.hp=Bt.mhp=Bt.hp*1.8,Q.hedefSil(Bt),Q.hedefKur(Bt))}),r.forEach(function(Bt){Bt.guc&&(Bt.hp=Bt.mhp=Math.max(i*3.2,Dh()*(5+Math.min(3,(S.ras-2)*.7))))}),S.T=r,S.hal="vur",Db();var J=S.gorev;hn(t==="renk"?"Yaln\u0131z "+yp[J.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:S.ras===2&&!S.gucS&&(S.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":S.ras<1?"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!S.di?pn.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(S.rz?" R\xFCzg\xE2r "+(S.rz>0?"\u25B6":"\u25C0"):""),J?0:2800)}function gb(n){var t=Fr(20),e=S.boss&&!S.boss.dus?S.boss:null,i=e||si.kur(S.b,n,60),r=t.x1-t.x0;!e&&S.b>=15&&(i.top=0,i.H.forEach(function(s){s.hp=Math.max(s.hp,Dh()*(s.cek?8:2.2)),i.top+=s.hp})),i.o=Math.min(.0275,r/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(r-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,S.boss=i,Q.bossKoy(i),S.T=i.H.filter(function(s){return!s.pr||!s.pr.yok}).map(function(s){var a={tip:"boss",q:s,cek:s.cek,r:s.r*i.o*1.08,hp:s.can===void 0?s.hp:s.can,mhp:s.hp,guc:s.cek&&S.b>=15?1:0,renk:s.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:s.zirh,x:0,y:0,z:i.z+Q.bossOn(i,s)*i.o+.14};return Q.hedefKur(a),a}),S.hal="vur",e||hn(i.Q.cag,2600)}function vp(n,t,e){var i=S.boss,r=si.yeri(i,e,n,t);return{x:i.X+(r.x-190)*i.o,y:i.taban+(400-r.y)*i.o}}function xb(n){var t=S.boss,e=n.q.pr,i=t.Q;Q.bossDok(e.no),e.yok=!0;var r=S.T.filter(function(s){return!s.cek}).length;r?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(s){return t.p[s].yok})?hn(i.dus,2400):hn("Par\xE7a koptu! Kalan: "+r,1500):(t.asama=2,t.kt=0,Ce("celik"),hn("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function yb(n){var t=S.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,Q.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),Q.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),hn(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function vb(){var n=S.boss,t=vp(190,200),e=!X.bs[n.id],i=si.odul(S.b,e);n.dus=1,Q.bossYik(),S.at.forEach(function(s){Q.sandikSil(s.m)}),S.at=[],Ce("buyuk"),X.bs[n.id]=(X.bs[n.id]||0)+1,S.odul=i,S.ilk=e,ls(i);for(var r=0;r<9;r++)Q.duman(t.x+(tn()-.5)*330*n.o,t.y+(tn()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);Q.altinSac(t.x,t.y,n.z+2),Bs(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),Mp(),hn(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function _b(n){var t=S.boss;if(t&&S.hal==="vur"&&!t.dus&&(si.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-S.b*.05)+tn()*1.2;var e=vp(t.Q.at[0],t.Q.at[1]),i=2.3,r=8,s=(tn()-.5)*4,a=-Ve-Q.tank.olcu.L*.3,o=t.z+2.2,l=Q.sandikKoy(e.x,o,1.3);Ce("roket"),S.at.push({m:l,x:e.x,y:e.y,z:o,vx:(s-e.x)/i,vy:(1.4+Q.yuk(a)-e.y)/i+r*i/2,vz:(a-o)/i,yc:r,a:0,r:.95}),S.atS||(S.atS=1,hn("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function Yh(n){if(Q.sandikSil(n.m),n.tur){Q.duman(n.x,n.y,n.z,4,1.5,Q.topRenk());return}Q.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),Q.duman(n.x,n.y,n.z,2,1.1)}function Mb(n,t,e,i){for(var r=0;r<S.at.length;r++){var s=S.at[r],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((s.x-t)*a+(s.y-e)*o+(s.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-s.x,e+o*c-s.y,i+l*c-s.z)<s.r+n.r){var u=6+Math.min(24,Math.floor(S.b/2));return S.at.splice(r,1),Yh(s),Ce("kir"),ls(u),Bs(s.x,s.y+1,s.z,"Havada! +"+u,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&S.isabet++),!0}}return!1}function Sb(n){Ce("buyuk"),Q.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),Q.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),S.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&oa(t,1e6,!1,!1)}),hn("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function bb(n){var t=Ul(6,n.r,tn).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!S.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function Eb(n,t,e){var i=vg[(S.b-1)%vg.length],r=te.DEV[i],s=Fr(19),a=r.don?344:400,o=Math.max(0,s.y0-.7),l=Math.min(.0285,(s.x1-s.x0)/(r.asili?450:392),(s.y1+(r.asili?2.4:.5)-o)/(r.asili?440:a));r.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(s.x0+s.x1)/2,u=Q.devKur(i,l,c,o,s.z);S.dev={tip:i,o:l,x:c,y:o,z:s.z,don:r.don,asili:r.asili,aci:0,dus:0,pv:r.don?172:200},S.T=r.P.map(function(d,f){var h=f===r.P.length-1,p={tip:"dev",son:h,kilit:h,px:d[0],py:d[1],r:d[2]*l*1.06,hp:h?n*3.2:n*1.5,mhp:h?n*3.2:n*1.5,renk:h?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!h&&S.b>5&&f%2===0,x:0,y:0,z:s.z+u+.25};return Q.hedefKur(p),p}),S.b>=3&&e(c,o+250*l,128*l,s.z+u+2.6,.8+Math.min(.6,S.b*.03)),S.hal="vur",hn(r.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function Tb(n,t){var e=S.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,r=(n.py-e.pv)*e.o,s=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-r*s,n.y=e.y+(400-e.pv)*e.o-(i*s+r*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=S.boss,l=n.q,c=vp(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var u=ke*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){u=(ke*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,u*9,(1-u)*9)),n.x=n.bx+Math.sin(ke*.8+n.faz*9)*.3,n.y=n.by+u*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){Ab(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=S.donen,f=ke*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(u)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(u)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var h=Math.max(0,Math.min(1,.5+Math.sin(u)*1.15));h=h*h*(3-2*h),n.c=h,n.y=n.by+h*n.yuk,n.x=n.bx,n.vur=h>.35}else n.x=n.bx,n.y=n.by}function Kg(n){for(var t=S.alan,e=null,i=-1,r=0;r<7;r++){var s=t.x0+tn()*(t.x1-t.x0),a=t.z0-tn()*(t.z0-t.z1),o=Math.min(6,Math.hypot(s-n.bx,a-n.z))*.6;S.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(s-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[s,a])}n.wx=e[0],n.wz=e[1]}function Ab(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),S.hal!=="vur"||S.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&Rb(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&Kg(n);var e=n.wx-n.bx,i=n.wz-n.z,r=Math.hypot(e,i),s=n.hz*(n.kos?1.8:1);if(r<.15)n.wx=void 0,n.bekR=.5+tn()*.9;else{s=Math.min(s,r*3+.3),n.vx=e/r*s,n.vz=i/r*s,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}S.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,u=(n.guc||l.guc?3:2.5)-Math.abs(c);u>0&&(n.bx=Math.max(S.alan.x0,Math.min(S.alan.x1,n.bx+((c||S.T.indexOf(n)-S.T.indexOf(l))>0?1:-1)*Math.min(u,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function wb(n){if(!(S.tip!=="robot"||S.hal!=="vur"||S.tamir>0||fi()||St.iz>0)&&!((S.atB-=n)>0)){var t=S.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(tn()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,S.atB=Math.max(3,5.4-S.ras*.42)+tn()}}}function Rb(n){var t=S.ras>=5&&tn()<.5?2:1,e=Q.tank.olcu,i=Math.max(1.9,2.7-S.ras*.14),r=7.5;Ce("havan"),n.bekR=.5;for(var s=0;s<t;s++){var a=Math.max(-ql,Math.min(ql,_n+(S.ras>=3?rs*.35:0)+(t>1?(s?1:-1)*(e.en+.7):0))),o=-Ve-e.L*.25,l=n.x+.9,c=2.3,u=n.z+.6;Q.duman(l,c,u,2,.7,12171700),S.at.push({tur:"top",m:Q.topAl(),x:l,y:c,z:u,vx:(a-l)/i,vy:(e.yuk*.55+Q.yuk(o)-c)/i+r*i/2,vz:(o-u)/i,yc:r,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var _g=3;function Cb(n){S.tamir>0||(S.kal--,Ce(X.pr.zh?"celik":"yumus"),X.pr.zh&&Q.parcala(n.x,n.y+.3,n.z-.4,.5,"#8b939a",7,.9),Q.duman(n.x,n.y,n.z,5,1.7,Q.topRenk(),0,.4,.4,.5),S.kal<=0?(S.tamir=_g,Os(),hn("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",_g*1e3)):hn("Kalkan: "+S.kal+" kald\u0131. Yana ka\xE7!",1500))}function Ib(n){for(var t=S.at.length-1;t>=0;t--){var e=S.at[t],i=Q.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var r=Math.abs(e.x-_n)<i.en+(e.tur?.25:0)&&e.z>-Ve-i.L*.6;if(e.tur){e.t+=n,r&&e.y<i.yuk+Bl+.2?(Cb(e),Q.sandikSil(e.m),S.at.splice(t,1)):e.y<Q.yuk(e.z)+.35&&(Q.duman(e.x,e.y,e.z,3,1.3,Q.topRenk()),Q.sandikSil(e.m),S.at.splice(t,1),!e.say&&Math.abs(e.hx-_n)<i.en+2.4&&(S.kac=(S.kac||0)+1,S.kac===1&&hn("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<Q.yuk(e.z)+(r?i.yuk*.8:.5)&&(Yh(e),Ce("kir"),S.at.splice(t,1))}var s=S.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=s[t];Q.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var sn=Q.filo,St={},fr=vo(),dr=vo(),ip=vo(),Pb={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function Zg(){var n=Q.tank.olcu;St.bm==="pilot"&&setTimeout(_p,0),St={iz:0,lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){sn.L[t]&&sn.birak(sn.L[t],_n+(e?1:-1)*(n.en+1.4),n.tepe+1,-Ve+1)}),sn.L.bd&&(sn.L.bd.bomba.visible=!0),sn.lazerKapa()}function kb(n,t){return!!sn.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function Db(){if(!(!S.gz&&!X.pr.rd)){var n=S.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!S.gorev||S.gorev.tur!=="renk"||t.renk===S.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,Math.max(X.pr.rd,S.gz?S.b<12?1:S.b<25?2:3:0)).forEach(function(t){t.isr=1})}}function Lb(n){var t=Q.tank.olcu,e=sn.L.sl,i=sn.L.bd,r=Q.yuk(-Ve),s=S.hal==="vur"&&ke-S.sonAt<6;if(Q.isaret(S.hal==="vur"?S.T.filter(function(b){return b.isr}):[],ke),e){var a=St.he;if(!a||a.hp<=0||!Ki(a)||(St.heT-=n)<0){var o=s?Sp(e.p.x,e.p.y,e.p.z):[];a=St.he=o.length?o[Math.min(o.length-1,Math.floor(tn()*2))]:null,St.heT=4+tn()*2,St.yn=tn()<.5?-1:1}var l=X.dn.lz>=2&&S.at.filter(function(b){return b.tur&&b.t>.25&&b.t<b.T-.5&&Math.abs(b.hx-_n)<t.en+.4})[0];if((St.sT-=n)<0&&(St.sT=3+tn()*3,St.slot=Math.floor(tn()*3)),S.hal==="git"&&S.gz)fr.set(Math.sin(ke*.8)*5,5.2+Math.sin(ke*.5),-S.sx-9),dr.set(Math.sin(ke*1.3)*9,1,-S.sx-19),!S.gzS&&Math.abs(e.p.z-fr.z)<6&&(S.gzS=1,hn("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+Pb[S.D[S.di]]+" var!",2600)),sn.uc(e,fr,dr,17,n,ke,S.rz);else if(s&&a){var c=8.2+Math.sin(ke*.5)*1.2;fr.set(a.x+St.yn*(3.2+Math.sin(ke*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(ke*.9)*.7)),a.z+c),dr.set(a.x,a.y,a.z),sn.uc(e,fr,dr,12,n,ke,S.rz)}else{var u=[[-t.en-1.4,t.tepe+.7,.4],[-t.en-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][St.slot];fr.set(_n+u[0],r+u[1],-Ve+u[2]),dr.set(_n+Math.sin(ke*.6)*5,2,-Ve-16),sn.uc(e,fr,dr,14,n,ke,S.rz)}if(s&&a&&(xg-=n)<0&&e.p.distanceTo(dr)<15&&!(St.lzS>0)){xg=1.9-.3*X.pr.rd;var d=sn.namlu(e,Wn),f=Hg.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();Li.push({t:"dr",g:Q.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:tr(X.nm)*.55,om:1})}if(X.dn.lz&&(St.lzT-=n,!(St.lzS>0)&&St.lzT<0&&S.hal==="vur"&&(l||s&&a)&&(St.lzS=St.lzB=l?.75:1.3,St.lzH=l||a,Ce("lazer")),St.lzS>0)){var h=St.lzH,p=h.tur?S.at.indexOf(h)<0:h.hp<=0||S.hal!=="vur";p?St.lzS>.3&&(St.lzS=.3):(St.lx=h.x,St.ly=h.y,St.lz=h.z+(h.tur?0:.15)),St.lzS-=n,sn.lazer(e,St.lx,St.ly,St.lz,Math.min(1,(St.lzB-St.lzS)/.3,St.lzS/.3)),!p&&St.lzS<=.3&&!St.lzV&&(St.lzV=1,h.tur?(S.at.splice(S.at.indexOf(h),1),Q.sandikSil(h.m),Q.duman(h.x,h.y,h.z,3,1.1,Q.topRenk()),Bs(h.x,h.y+1,h.z,"Dron korudu!","#fff")):(Q.duman(h.x,h.y,h.z+.3,2,.8,9079430),oa(h,tr(X.nm)*(.8+X.dn.lz*.5),!1,!1))),St.lzS<=0&&(St.lzV=0,St.lzT=7-X.dn.lz*1.1,sn.lazerKapa())}}if(i&&(St.bmT=Math.max(0,St.bmT-n),St.bm==="pilot"))if(S.hal!=="vur")rp(),St.bmT=0;else{var y=Vg(),g=Gg(),m;if(Math.abs(y)+Math.abs(g)>.12)St.dur=0,St.px+=Math.max(-1,Math.min(1,i.p.x+y*3.4-St.px))*n*14,St.pz+=Math.max(-1,Math.min(1,i.p.z-g*3.4-St.pz))*n*14;else if(St.dur||(St.dur=1,St.px=i.p.x+i.v.x*.12,St.pz=i.p.z+i.v.z*.12),m=Kh(St.px,St.pz),m){var _=1-Math.exp(-n*3);St.px+=(m.x-St.px)*_,St.pz+=(m.z-St.pz)*_}St.px=Math.max(-13,Math.min(13,St.px)),St.pz=Math.max(-S.sx-Vh-13,Math.min(-Ve-3,St.pz));var w=7.5;S.T.forEach(function(b){b.gel!==0&&Math.hypot(b.x-St.px,b.z-St.pz)<4&&(w=Math.max(w,b.y+b.r+2.2))}),St.py+=(Math.min(13,w)-St.py)*(1-Math.exp(-n*2.5)),fr.set(St.px,St.py,St.pz),dr.set(St.px,0,St.pz-20),sn.uc(i,fr,dr,19,n,ke,0),(St.ps-=n)<=0&&(rp(),St.bmT=St.bmM=3,hn("Dron pilini doldurmaya d\xF6nd\xFC. Bomba h\xE2l\xE2 sende!",1800))}i&&St.bm!=="pilot"&&(fr.set(_n+t.en*.4+Math.sin(ke*.35)*1.3,r+t.tepe+1.5+Math.sin(ke*.6)*.3,-Ve-1.6+Math.cos(ke*.35)*.9),dr.set(_n,2,-Ve-18),sn.uc(i,fr,dr,15,n,ke,S.rz),!i.bomba.visible&&St.bmT<1&&(i.bomba.visible=!0))}function fi(){return St.bm==="pilot"}function Kh(n,t){var e=null,i=3.2;return S.T.forEach(function(r){if(Ki(r)){var s=Math.hypot(r.x-n,r.z-t)-r.r*.5;s<i&&(i=s,e=r)}}),e}function Nb(){if(fi())return qg();if(!(!X.dn.bd||!sn.L.bd||!S||S.hal!=="vur"||S.tamir>0||St.bmT>0)){var n=sn.L.bd.p;St.bm="pilot",St.px=n.x,St.pz=n.z-2,St.py=Math.max(7.5,n.y),St.ps=18,St.iz=0,ip.copy(n);var t=S.T.filter(Ki),e=Math.max(1,t.length);St.or={x:0,z:t.length?0:-Ve-16},t.forEach(function(i){St.or.x+=i.x/e,St.or.z+=i.z/e}),Os(),er=!1,S.at=S.at.filter(function(i){return i.tur?(Yh(i),!1):!0}),Ce("roket"),_p(),hn("Dronu sen u\xE7ur! Hedefin \xFCst\xFCnde BIRAK!",2600)}}function rp(){St.bm="esle",er=!1,Os(),_p()}function _p(){var n=fi();gt("bAtes").textContent=n?"BIRAK":"ATE\u015E",gt("tus").classList.toggle("pilot",n),cs()}function qg(){var n=sn.L.bd,t=Kh(n.p.x,n.p.z);n.bomba.visible=!1,Ce("tik"),Li.push({t:"bm",g:Q.mermiAl("bm"),x:n.p.x,y:n.p.y-.5,z:n.p.z,vy:-1,ty:t?t.y:.3,he:t,h:tr(X.nm)*2.6,r:.3,el:1}),St.bmT=St.bmM=t?11-1.6*X.pr.rd:4,St.iz=1.5,rp()}function Ki(n){if(!n.vur||n.hp<=0)return!1;var t=S.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,S.T.map(function(e){return e.no})):!0}var Ub={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function oa(n,t,e,i){if(n.kilit)return Ce("celik"),n.sal=.5,i&&hn("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return Ce("celik"),i&&hn("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!Ki(n))return n.sal=1,i&&(Ce("yanlis"),S.gorev&&hn(S.gorev.tur==="renk"?"Yaln\u0131z "+yp[S.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=X.pr.rd>1?1.5:1.3),n.guc&&!i){var r=n.mhp*pb;if(n.hp<=r)return Ce("celik"),n.sal=.4,t>tr(X.nm)*.8&&!(S.gucT>ke)&&(S.gucT=ke+3,hn("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-r)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=tr(X.nm)*.5)&&(n.kos=1.1,n.sarj=0,n.bekR=0,Kg(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<tr(X.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,S.hasar+=t,e&&i&&(S.tam++,X.tm++,Bs(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),Ce("tam"),ls(1)),n.hp<=.001?(zb(n),!0):(Ce("tik"),Q.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&yb(n),n.tip==="kacak"&&t>=tr(X.nm)*.8&&bb(n),!0)}function ls(n){S.para+=n,X.kz+=n}function zb(n){n.hp=0,S.T.splice(S.T.indexOf(n),1),X.th++,S.kirik++,Ce("kir");var t=S.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?n.guc?22:n.atar?12:8:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(ls(e),Bs(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&Q.robotDagil(n.x,n.y,n.z),Q.hedefSil(n),Q.parcala(n.x,n.y,n.z+.2,n.r,Ub[n.renk],n.son?14:18,1),Q.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&Sb(n),S.hal==="vur")if(n.tip==="boss")n.cek?vb():xb(n);else if(n.tip==="dev"){if(n.son)Fb();else if(S.T.length===1){var i=S.T[0];i.kilit=!1,Ce("celik"),Q.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),hn("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else S.T.some(function(r){return r.tip!=="fici"&&(!S.gorev||S.gorev.tur!=="renk"||r.renk===S.gorev.renk)})||Mp()}function Fb(){var n=S.dev;n.dus=1,Ce("buyuk"),Q.devYik();for(var t=0;t<9;t++)Q.duman(n.x+(tn()-.5)*330*n.o,n.y+tn()*tn()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);Mp(),hn(te.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function Mp(){S.tip==="robot"&&X.dn.rb++,S.kal=Math.min(co(),S.kal+1),S.tamir=0,S.at=S.at.filter(function(n){return n.tur?(Yh(n),!1):!0}),S.T.forEach(function(n){n.git=1}),S.gidenler=S.T,S.T=[],S.hal="bitti",S.bek=S.tip==="boss"?3.8:S.tip==="dev"?3:1.5,er=!1,Q.nisanCiz(null),Q.takimGit(),S.tip!=="dev"&&S.tip!=="boss"&&hn(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][S.di%4],1200),Ui()}var Zh=[],Bb=0;for(Jd=0;Jd<8;Jd++)Mh=document.createElement("div"),Mh.className="uc",document.body.appendChild(Mh),Zh.push({e:Mh,om:0});var Mh,Jd;function Bs(n,t,e,i,r,s){var a=Zh[Bb++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=r,a.e.style.fontSize=s?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function Ob(n){Zh.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||un!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=Q.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function tc(){var n=Q.tank;return n.ucu(Wn),n.mili(Jl),Hg.copy(Wn).sub(Jl).normalize()}function Hb(){var n=tc(),t=Wn;Li.push({t:"top",g:Q.mermiAl(Ni()?"kf"+X.pr.fr:X.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*Yi,vy:n.y*Yi,vz:n.z*Yi,r:.2+X.gv*.05,h:Dh()*QS(),del:!!X.sl.ry,v:[],om:4.5,is:0,iz:[],say0:S.hal==="vur"}),S.sonAt=ke,S.hal==="vur"&&S.atis++,Ph=.32,Eh=tb(X.hz)*(mr(4)?.82:1)*(Ni()?.72:1),Q.duman(t.x,t.y,t.z-.2,4,.5+X.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),Ce("top")}function Gb(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function Vb(){for(var n=tc(),t=Wn.x,e=Wn.y,i=Wn.z,r=n.x*Yi,s=n.y*Yi,a=n.z*Yi,o=[],l=Math.min(3.2,Gb(S.b)*(S.gz?1.6:1)*(Th("col")?.6:1)*(1+.4*X.pr.pj+(mr(2)?.5:0))),c=0;c<l&&o.length<180;){for(var u=0;u<3;u++){var d=i,f=e,h=t;if(s-=Gh/60,r+=S.rz*Wh/60,t+=r/60,e+=s/60,i+=a/60,c+=1/60,e<Q.yuk(i)||qh(h,f,d,t,e,i))return o}o.push(t,e,i)}return o}function Wb(){for(var n=tc(),t=Wn.x,e=Wn.y,i=Wn.z,r=n.x*Yi,s=n.y*Yi,a=n.z*Yi,o=0;o<230;o++){var l=t,c=e,u=i;s-=Gh/60,r+=S.rz*Wh/60,t+=r/60,e+=s/60,i+=a/60;for(var d=null,f=0;f<S.T.length;f++){var h=S.T[f];if(!(u<h.z||i>h.z||u===i)){var p=(u-h.z)/(u-i),y=l+(t-l)*p,g=c+(e-c)*p;Math.hypot(y-h.x,g-h.y)<h.r+.12&&(d={x:y,y:g,z:h.z+.4,on:X.pr.pj>1&&Ki(h)})}}if(d)return d;var m=qh(l,c,u,t,e,i);if(m)return{x:t,y:e,z:m.z+.4};if(e<Q.yuk(i)+.08)return{x:t,y:Q.yuk(i)+.14,z:i,yer:1}}return null}function Xb(n,t){(S.kt||[]).forEach(function(c){Q.sandikSil(c.m)}),S.kt=[];var e=X.pr.db;if(!(!e||t-n<8))for(var i=Math.min(1+e,Math.floor((t-n)/5)),r=0;r<i;r++){var s=e>2&&r%2===1,a=s?.85:e>1&&r%2===0?.56:.4,o=-(n+3+(t-n-3)*r/i),l=(tn()-.5)*1.2;S.sn=S.sn.filter(function(c){return Math.abs(c.z-o)>a+c.s*.6?!0:(Q.sandikSil(c.m),!1)}),S.kt.push({x:l,z:o,r:a,l:s?0:a>.5?8:7,y:r%2?1:-1,h:0,d:0,m:Q.kutukKoy(l,o,a,s?0:a>.5?8:7)})}}function Yb(n){var t=Q.tank.olcu,e=-Ve-(t.bic||t.L*.52),i=0;return S.kt?(S.kt=S.kt.filter(function(r){var s=r.m;if(r.h<2){var a=e-i-r.r;if(r.z>a&&r.z<-Ve+t.L*.5&&Math.abs(r.x-_n)<t.en+(r.l/2||r.r)){r.h||(r.h=1,Ce("tik"),Q.duman(r.x,Q.yuk(r.z)+.4,r.z,3,1),S.ktM||(S.ktM=1,hn("K\xFCt\xFC\u011F\xFC it, yoldan at!",1500)));var o=r.z-a;r.d+=o,r.z=a,s.rotation.x-=o/r.r,r.l||(r.x+=(_n-r.x)*Math.min(1,n*2))}if(r.h&&(i=e-r.z+r.r),r.d>6||r.h&&r.z<-S.sx-Q.tank.olcu.L*.5+.4){r.h=2,r.v=r.y*(5.5+tn()*1.5),r.vy=2.6;var l=[0,5,8,12][X.pr.db];Ce("kir"),ls(l),Bs(r.x,Q.yuk(r.z)+2.2,r.z,"Yol a\xE7\u0131ld\u0131! +"+l,"#F7DF93",!0)}return s.position.set(r.x,Q.yuk(r.z)+r.r,r.z),!0}return r.x+=r.v*n,r.vy-=12*n,r.yk=Math.max(0,(r.yk||0)+r.vy*n),!r.yk&&r.vy<0&&(r.vy*=-.35),r.l&&(s.rotation.y+=(r.y*-1.35-s.rotation.y)*Math.min(1,n*3)),s.rotation.x-=Math.abs(r.v)*n/r.r,s.position.set(r.x,Q.yuk(r.z)+r.r+r.yk,r.z),Math.abs(r.x)>12?(Q.duman(r.x,.6,r.z,3,1.2),Q.sandikSil(s),!1):!0}),i):0}function qh(n,t,e,i,r,s){var a=S.duvar;if(S.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||s>l.z||e===s)){var c=(e-l.z)/(e-s),u=n+(i-n)*c,d=t+(r-t)*c;if(Math.abs(u-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function Kb(n){if(S.seri=(S.seri||0)+1,S.seri%3===0){var t=Math.min(8,S.seri/3+1);ls(t),Bs(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+S.seri+"! +"+t,"#F7DF93",!0)}}function ca(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function Sp(n,t,e){var i=S.T.filter(Ki);return i.sort(function(r,s){return ca(r,n,t,e)-ca(s,n,t,e)}),i}function Zb(){if(!(!X.sl.rk||mo>0||S&&S.tamir>0||!S||S.hal!=="vur")){var n=Sp(0,2,-Ve-Vh);if(n.length){mo=9,Ce("roket");for(var t=0;t<4;t++){var e=Q.tank.rkUcu(Wn),i=t%2?1:-1;Li.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:tr(X.nm)*1.2,r:.3,om:4})}}}}var sp=13;function qb(){if(!Ni()||Us>0||!S||S.tamir>0||S.hal!=="vur"||fi())return;var n=S.T.filter(Ki),t=[];if(!n.length)return;function e(s){return n.filter(function(a){return ca(s,a.x,a.y,a.z)<6}).length}var i=n.slice().sort(function(s,a){return e(a)-e(s)});if(t.push(i[0]),Yl()>2){var r=i.filter(function(s){return ca(s,i[0].x,i[0].y,i[0].z)>=6})[0];t.push(r||i[0])}sp=Yl()>0?11:13,Us=sp,Ce("roket"),Ph=.5,t.forEach(function(s,a){var o=Q.tank.rkUcu(Wn);Q.duman(o.x,o.y,o.z+1.6,6,1.5,11842218,0,.6,2.4,.5),Li.push({t:"fz",g:Q.mermiAl("fz"+X.pr.fr),x:o.x,y:o.y,z:o.z,x0:o.x+(t.length>1?a-.5:0),y0:o.y,z0:o.z,x1:s.x,y1:s.y,z1:s.z,he:s,p:-a*.18,su:1.45,yk:7,yr:6,h:tr(X.nm)*(t.length>1?2.6:3.6),r:.5})})}function Jg(){un!=="oyun"||!S||!Hh()||kh>0||fi()||St.iz>0||S.tamir>0||(kh=.8,S.dg=1,er=!1,Ce("tik"))}function Jb(){S.dg=0,X.pr.fa=Ni()?0:1,Ui(),Fs(),Qi=Math.min(1.45,Math.max(-.18,Qi)),ix(),cs(),hn(Ni()?"F\xFCze kamyonu geldi!":"Tank geldi!",1300)}function $b(){if(!(!X.sl.hv||go>0||S&&S.tamir>0||!S||S.hal!=="vur")){var n=S.T.filter(Ki);if(n.length){var t=null,e=-1;n.forEach(function(r){var s=n.filter(function(a){return ca(r,a.x,a.y,a.z)<4.6}).length;s>e&&(e=s,t=r)}),go=12,Ce("havan");var i=Q.tank.hvUcu(Wn);Q.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),Li.push({t:"hv",g:Q.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:tr(X.nm)*2,r:.4})}}}function jb(n,t,e,i){var r=null,s=2;return S.T.forEach(function(a){if(!(a.gel<.3||a.cek&&S.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!Ki(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(S.tip==="siper"||S.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&s>1){s=1,r=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=s)){var u=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(u-a.x,d-a.y);f<a.r+n.r*.6&&(s=c,r=a,n.dx=f,n.cx=u,n.cy=d)}}}}),r}function Qb(n){for(var t=Li.length-1;t>=0;t--){var e=Li[t],i=e.x,r=e.y,s=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr"&&(e.vy-=Gh*n,e.vx+=S.rz*Wh*n),e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),S.at.length&&Mb(e,i,r,s)){e.g&&(e.g.visible=!1),Li.splice(t,1);continue}var o=S.hal==="vur"&&jb(e,i,r,s);if(o)if(e.t==="top"){var l=e.dx<o.r*.2,c=Ki(o)||o.cek;oa(o,e.h,l,!0)&&!e.say&&(e.say=1,e.say0&&S.isabet++,Kb(o)),e.del||!c?e.v.push(o):a=!0}else oa(o,e.h,!1,!1),a=!0;if(!a&&e.t!=="dr"){var u=qh(i,r,s,e.x,e.y,e.z);u&&(a=!0,e.t==="top"&&(Ce(u.plaka?"celik":"tik"),Q.parcala(e.x,e.y,u.z+.4,.5,u.plaka?"#8b939a":"#cbb58a",5,.7),Q.duman(e.x,e.y,u.z+.5,3,.8),!u.plaka&&(S.dv=(S.dv||0)+1)%4===0&&hn("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,Q.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var d=Q.yuk(e.z);e.y<d+.1&&(a=!0,e.t==="top"&&Q.duman(e.x,d+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(S.seri=0),S.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=Q.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=Sp(e.x,e.y,e.z)[0]),e.he){var f=e.he.x-e.x,h=e.he.y-e.y,p=e.he.z+.2-e.z,y=Math.hypot(f,h,p)||1,g=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(f/y*21-e.vx)*g,e.vy+=(h/y*21-e.vy)*g,e.vz+=(p/y*21-e.vz)*g,y<e.he.r*.8+.3&&(Q.duman(e.x,e.y,e.z,3,1.2,11579046),oa(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,Q.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||S.hal!=="vur")&&(a=!0)}else if(e.t==="bm"){if(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)){a=!0,Q.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),Q.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),Ce("buyuk");var m=0;S.T.slice().forEach(function(_){S.hal==="vur"&&Ki(_)&&ca(_,e.x,e.y,e.z)<5.2&&(m++,oa(_,e.h,!1,!1))}),e.el&&hn(m>1?"Tam \xFCst\xFCne! "+m+" hedef birden!":m?"Tam \xFCst\xFCne!":"Az kald\u0131! Dron birazdan yine haz\u0131r.",1500)}}else{if(e.p+=n/(e.su||1.15),e.p<0){e.g.visible=!1;continue}e.g.visible=!0,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*(e.yk||5.5),e.t==="fz"&&(e.is=(e.is||0)-n)<0&&(e.is=.05,Q.duman(e.x,e.y,e.z+1.2,1,.8,12500666,0,0,.5,.4)),e.vx=e.x-i,e.vy=e.y-r,e.vz=e.z-s,e.p>=1&&(a=!0,Q.duman(e.x,e.y,e.z+.5,e.t==="fz"?8:6,e.t==="fz"?3:2.4,11051670),Ce("buyuk"),e.t==="fz"&&S.hal==="vur"&&Q.parcala(e.x,e.y,e.z+.3,1,"#"+("00000"+Q.fkRenk[X.pr.fr][1].toString(16)).slice(-6),10,1),S.T.slice().forEach(function(_){S.hal==="vur"&&Ki(_)&&ca(_,e.x,e.y,e.z)<(e.yr||4.6)&&oa(_,e.h,!1,!1)}))}a?(e.g&&(e.g.visible=!1),Li.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):Q.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+X.gv*.14:1)}}function $g(){Li.forEach(function(n){n.g&&(n.g.visible=!1)}),Li=[]}function t2(n,t){var e=te.rng(n*577+29),i=[],r=[],s=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){r.push(a?r[a-1]+cb:30);var c=r[a]+6,u=a?r[a-1]+26:7;for(l=c;l-u>6;)o=Math.min(l-u,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*s*(.62+e()*.38)}),l-=o+e()*1.5}return{X:r,T:i}}function bp(n){Xh(n)?m2(n):Lh(n)}function Lh(n,t){S&&Jh(),S=t?{gr:t}:null,Fs(),S=null;var e=t?t.D:db(n),i=t2(n,e.length);Ve=0,xi=0,Fl=0,Bl=0,_n=rs=ao=0,Ih="";var r=[];t&&t.ar==="dere"&&(e.forEach(function(s,a){var o=a?i.X[a-1]+16:16;i.X[a]-o>9&&r.push({z:-o,w:5.4})}),i.T=i.T.filter(function(s){return!r.some(function(a){return Math.abs(a.z-s.z)<(a.w+s.w)/2+.8})})),Ih="",mp(Wg(n,t),n,i.X[e.length-1],i.T),r.forEach(function(s){Q.dereKoy(s.z,s.w)}),S={gr:t||null,dr:r,b:n,D:e,at:[],rz:0,X:i.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:i.X[0],kal:co(),tamir:0},Li=[],Zg(),mo=go=Us=0,ss=0,Qi=.16,Os(),er=!1,ai("oyun"),ab(n),jg(),hn(n===1?pn.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":t?xp()?"Do\u011Fru se\xE7im! Sonunda fazladan alt\u0131n var.":zs[t.ar].ad+" zorlu! Dikkatli s\xFCr.":si.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+te.TEMA[uo(n)].ad,3200)}function Jh(){$g(),Q.temizle(),Q.ruzgarKoy(0),Q.nisanCiz(null),Q.izCiz(null),Q.bariyerSil()}function jg(){(S.gidenler||[]).forEach(Q.hedefSil),S.duvar.forEach(function(l){l.m&&Q.nesneSil(l.m)}),S.donen&&Q.nesneSil(S.donen.g),S.duvar=[],S.donen=null,S.hal="git",S.di++,S.sx=S.X[S.di],S.gidenler=null,S.dev=null,S.gorev=null,S.iz=null,S.gz=kb(S.b,S.di),S.gzS=0,jl(),S.sn.forEach(function(l){Q.sandikSil(l.m)});var n=te.rng(S.b*71+S.di*13),t=S.di?S.X[S.di-1]+8:8,e=S.sx-3,i=3+Math.floor(n()*2);S.sn=[];for(var r=0;r<i;r++){var s=1+Math.floor(n()*3)*.16,a=(n()-.5)*(S.b<3?2.2:5.4),o=-(t+(e-t)*((r+.2+n()*.6)/i));S.sn.push({x:a,z:o,s,m:Q.sandikKoy(a,o,s)})}Xb(t,e),S.bar=0,Q.bariyer(-S.sx-Q.tank.olcu.L*.5-1.1,Q.tank.olcu.en+ql+.3),Q.bariyerAc(0)}function e2(n){ke+=n,Ph*=Math.exp(-n*9),Eh=Math.max(0,Eh-n),mo=Math.max(0,mo-n),go=Math.max(0,go-n),Us=Math.max(0,Us-n),kh=Math.max(0,kh-n),Q.tank.fuzeDolu&&Q.tank.fuzeDolu(Math.max(0,1-Us/1.4));var t=Q.tank,e=t.olcu;S.gidenler&&S.gidenler.forEach(function(C){C.git=Math.max(0,C.git-n*1.3)}),S.tamir>0&&(S.tamir-=n)<=0&&(S.kal=co(),S.tamir=0,hn("Tank haz\u0131r!",1200));var i=S.tamir>0;i&&tn()<n*2.5&&Q.duman(_n+(tn()-.5)*e.en,e.yuk,-Ve,1,.8,10132118,0,.6,0,.3);var r=S.dr.some(function(C){return Math.abs(-Ve-C.z)<C.w/2+e.L*.4}),s=i||fi()?0:Gg(),a=s*Og*(hp()?Math.min(1.12,hg()):hg())*(r&&Th("dere")?.5:r?.85:Th("kar")?Math.min(1,.85+.05*X.pr.kp):1)*(s<0?.7:1);xi+=Math.max(-26*n,Math.min(26*n,a-xi));var o=Math.max(0,S.di?S.X[S.di-1]-2:0,S.sx-26),l=Ve+xi*n;l>S.sx&&(l=Math.max(Ve>S.sx?Ve:S.sx,Math.min(l,S.sx)),xi>0&&(xi=0),s>.3&&S.hal==="vur"&&!(S.uyT>0)&&(S.uyT!==void 0&&hn("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),S.uyT=5)),l<o&&(l=Math.max(l,Math.min(Ve,o)),xi<0&&(xi=0)),S.uyT&&(S.uyT=Math.max(0,S.uyT-n)),Ve=l,r&&Math.abs(xi)>1.5&&tn()<n*16&&Q.duman(_n+(tn()<.5?-1:1)*e.en*.9,.4,-Ve-e.L*.35+tn()*e.L*.7,1,1,14477548,(tn()-.5)*2,1.6,0,.4);var c=Th("kar")&&X.pr.kp<2?5+3*X.pr.kp:17;rs+=Math.max(-c*n,Math.min(c*n,(i||fi()?0:Vg())*4.6*jS()-rs)),_n+=rs*n;var u=Dn<kn?2.1:ql;Math.abs(_n)>u&&(_n=u*Math.sign(_n),rs=0),ao+=(-rs*.055-ao)*(1-Math.exp(-n*6)),mg+=(Math.abs(xi)>.3?xi:Math.abs(rs)*.6)*n;var d=e.L*.42,f=Q.yuk(-Ve-d),h=Q.yuk(-Ve+d);Bl+=(Math.max((f+h)/2,Q.yuk(-Ve)-.06)-Bl)*(1-Math.exp(-n*20)),Fl+=(Math.atan2(f-h,2*d)*(1-.07*X.pr.db-(mr(3)?.35:0))-Fl)*(1-Math.exp(-n*6)),Math.abs(xi)+Math.abs(rs)>2&&tn()<n*7&&Q.duman(_n+(tn()<.5?-1:1)*e.en*.8,Q.yuk(-Ve+e.L*.5)+.25,-Ve+e.L*.5*(xi<0?-1:1),1,.9,0,0,.2,1,.3);var p=fi()?0:(Di.yuk?1:0)-(Di.asa?1:0),y=fi()?0:(Di.sag?1:0)-(Di.sol?1:0);if(p!==S.ny&&(S.ny=p,Ll=0),y!==S.nx&&(S.nx=y,Dl=0),p?(Ll=Math.min(1,Ll+n*1.8),Qi=Math.max(-.2,Math.min(1.46,Qi+p*n*(.17+Ll*.95)))):Ll=0,y?(Dl=Math.min(1,Dl+n*1.8),ss=Math.max(-1.15,Math.min(1.15,ss+y*n*(.17+Dl*1.05)))):Dl=0,fi()&&(qe.x=qe.y=0),qe.x||qe.y){var g=1-Math.exp(-n*20),m=Math.max(-1.15,Math.min(1.15,ss+qe.x*g)),_=Math.max(-.2,Math.min(1.46,Qi+qe.y*g));qe.x=m===ss?0:qe.x*(1-g),qe.y=_===Qi?0:qe.y*(1-g),ss=m,Qi=_,Math.abs(qe.x)+Math.abs(qe.y)<1e-5&&(qe.x=qe.y=0)}var w=Yb(n);if(S.sn=S.sn.filter(function(C){if(-Ve-C.z<(e.bic||e.L*.52)+w+C.s*.5&&C.z+Ve<e.L*.52+C.s*.5&&Math.abs(C.x-_n)<e.en+C.s*.45){var B=Q.yuk(C.z);Q.sandikSil(C.m),Q.parcala(C.x,B+C.s*.5,C.z,C.s*.8,"#D2A566",14,.9),Q.duman(C.x,B+.5,C.z,3,1.1),Ce("kir");var D=[1,2,3,5][X.pr.db];return ls(D),Bs(C.x,B+2+e.yuk,C.z,"+"+D,"#F7DF93",!0),!1}return!0}),S.hal==="git"){var b=S.sx-Ve;(b<.6||b<9&&Math.abs(xi)<.6)&&Yg()}else if(S.hal==="bitti"&&(S.bek-=n)<=0)if(S.di+1<S.D.length)jg();else{n2();return}if(S.bar+=((S.hal==="bitti"?1:0)-S.bar)*(1-Math.exp(-n*4)),Q.bariyerAc(S.bar),S.dev&&!S.dev.dus){var P=S.dev;P.don?P.aci+=n*.32:P.tip==="gemi"?P.aci=Math.sin(ke*.9)*.045:P.asili&&(P.aci=Math.sin(ke*.8)*.06)}St.iz>0&&(St.iz-=n);var M=fi()||St.iz>0;_b(M?0:n),Ib(n),wb(n),S.T.slice().forEach(function(C){Tb(C,M?n*.5:n)});var x=S.hal==="bitti"?Math.min(1,Math.max(0,S.bek/1.5)):1;S.gd=S.hal==="vur"?Math.min(1,(S.gd||0)+n*1.1):S.hal==="git"?0:x,S.duvar.forEach(function(C){C.yan?(C.x=C.x0+Math.sin(ke*C.hiz+C.faz)*C.g,C.m.position.x=C.x,C.m.position.y=-(1-S.gd)*9):C.plaka&&(C.y=C.by+Math.sin(ke*C.hiz+C.faz)*C.g,C.y0=C.y-C.h/2,C.y1=C.y+C.h/2,C.m.userData.p.position.y=Math.max(C.h/2,C.y),C.m.position.y=-(1-S.gd)*11)}),S.donen&&(S.donen.g.userData.d.rotation.z=ke*S.donen.h,S.donen.g.position.y=-(1-S.gd)*11),t.kule.rotation.y=-ss-ao,t.namlu.rotation.z=Qi,t.kok.position.set(_n,Bl,-Ve),t.kok.rotation.set(Fl,ao,0),t.guncelle(mg,Ph,ke),Q.durus(Q.kamera,-Ve,0,_n*(Dn<kn?.45:.75)),Uh()&&(Q.icKam(Qi),h2()),ap=fi()||St.iz>0?1:0,ho&&St.or&&(fi()&&ip.lerp(sn.L.bd.p,1-Math.exp(-n*2)),Q.dronTakip(ip,St.or)),Uh()!==!!Ep&&cs(),fi()&&er&&(er=!1,qg());var T=fi();if(!i&&!T&&!(St.iz>0)&&(Di.ates||er)&&Eh<=0&&(Hb(),er=!1),X.sl.mk&&Di.ates&&!i&&!T&&(gg-=n)<0){gg=.15;var O=tc(),L=t.mkUcu(Jl);O.x+=(tn()-.5)*.06,O.y+=(tn()-.5)*.06,Li.push({t:"mk",g:Q.mermiAl("mk"),x:L.x,y:L.y,z:L.z,vx:O.x*Yi,vy:O.y*Yi,vz:O.z*Yi,r:.1,h:tr(X.nm)*(mr(4)?.18:.09),om:3}),Ce("mk")}Q.projektor(X.gv>=3?X.pr.pj:0,-ss-ao);var G=T?Kh(sn.L.bd.p.x,sn.L.bd.p.z):null;Q.dusecek(T?{x:G?G.x:sn.L.bd.p.x,y:Q.yuk(G?G.z:sn.L.bd.p.z)+.16,z:G?G.z:sn.L.bd.p.z,yer:1,on:G}:X.pr.pj&&X.gv>=3&&S.hal==="vur"&&!i?Wb():null),Lb(n),Qb(n),Q.adim(n,S.dev?S.dev.aci:0,S.rz)}function n2(){var n=S.atis?S.isabet/S.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(S.b,40));ls(e);var i=xp()?Math.round(S.para*.4):0,r=S.gr&&S.gr.zor?Math.round(S.para*.3):0;ls(i+r),X.yl[S.b]=Math.max(X.yl[S.b]||0,t),S.b>=X.bol&&(X.bol=S.b+1),X.gv>=3&&X.pr.n++,X.pr.fn++;var s=lo.indexOf(X.pr.fn),a=Ns().tp;wi.g[a]=(wi.g[a]||0)+1,dp();var o=X.gv>=3&&Ds[X.pr.n];o&&(!la(o)||Ig(o))&&(o=""),En=Math.min(X.bol,S.b+1),Ui(),Ce("bitis"),Pn.ac=!1,gt("sBas").textContent=S.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+S.b+" tamam!",gt("sYil").innerHTML="";for(var l=0;l<3;l++){var c=te.tuval(128,128),u=c.getContext("2d");u.translate(64,66),i2(u,54,l<t),gt("sYil").appendChild(c)}gt("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+S.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+S.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(i?"<tr><td>Do\u011Fru donan\u0131m \xF6d\xFCl\xFC</td><td>+"+i+"</td></tr>":"")+(r?"<tr><td>Zorlu yol \xF6d\xFCl\xFC</td><td>+"+r+"</td></tr>":"")+(S.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(S.ilk?" ve kupa":"")+"</td><td>+"+S.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+S.para+"</td></tr>";var d=Qg();gt("sNot").textContent=o?(o[0]==="t"?"Yeni tank hediye: ":"Yeni par\xE7a a\xE7\u0131ld\u0131: ")+cp(o)+(o[0]==="t"?"! Garajdan al.":"!"):d?"Garajda alabilece\u011Fin yeni par\xE7a var: "+d+"!":"R\xFCtben: "+Ng().ad;var f=X.gv>=6?Ds.filter(function(h){return h[0]==="t"&&!la(h)})[0]:"";s>=0?gt("sNot").textContent=s?"F\xFCze kamyonun geli\u015Fti! "+kg[s]:"Hediye: F\xDCZE KAMYONU! Oyunda KAMYON d\xFC\u011Fmesine bas.":f&&(gt("sNot").textContent+=" Gizli tanka "+(Ds.indexOf(f)-X.pr.n)+" b\xF6l\xFCm kald\u0131."),gt("sGaraj").className=d||o&&o[0]==="t"?"al":"",gt("sDevam").textContent=si.bossMu(S.b+1)?"Boss b\xF6l\xFCm\xFC!":Xh(S.b+1)?"G\xF6zc\xFC g\xF6revi!":"B\xF6l\xFCm "+(S.b+1),ai("sonuc"),Nh()}function Qg(){var n=Ls();if(X.gv<6&&n>=te.GOVDE[X.gv+1].p)return te.GOVDE[X.gv+1].ad+" g\xF6vde";var t=Rh.filter(function(i){return!X.sl[i.id]&&X.gv>=i.gv&&n>=i.p})[0];if(t)return t.ad;if(X.nm<Vl&&n>=Dg(X.nm))return"g\xFC\xE7l\xFC namlu";if(X.hz<Wl&&n>=Lg(X.hz))return"h\u0131zl\u0131 doldurma";var e=Ds.filter(function(i){return la(i)&&!Ig(i)&&$S(i)&&n>=Pg(i)})[0];return e?cp(e):""}function i2(n,t,e){n.beginPath();for(var i=0;i<10;i++){var r=-Math.PI/2+i*Math.PI/5,s=i%2?t*.45:t;i?n.lineTo(Math.cos(r)*s,Math.sin(r)*s):n.moveTo(Math.cos(r)*s,Math.sin(r)*s)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function r2(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,Fn),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,Fn),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var r=0;r<10;r++){var s=-Math.PI/2+r*Math.PI/5,a=r%2?i*.25:i*.56;r?n.lineTo(Math.cos(s)*a,Math.sin(s)*a):n.moveTo(Math.cos(s)*a,Math.sin(s)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var $d="";function Nh(){if(S&&($d=""),un==="menu"||!S){var n=Fs();!S&&$d!==uo(En)+"|"+En&&($d=uo(En)+"|"+En,mp(uo(En),En,60)),Ve=0,_n=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(ke*.4)*.12,n.namlu.rotation.z=.12+Math.sin(ke*.5)*.04,n.guncelle(0,0,ke),sn.evde(n,ke),Q.menuKam(0,ke),window.__CIZME||Q.ciz(0);return}S.T.concat(S.gidenler||[]).forEach(function(t){Q.hedefCiz(t,ke)}),Q.nisanCiz(S.hal==="vur"&&!ho?Vb():null),Q.izCiz(S.hal==="vur"?S.iz:null),window.__CIZME||Q.ciz(-Ve),S.dg&&(window.__CIZME||Mg(),Jb()),ho!==ap&&(window.__CIZME||Mg(),ho=ap,Uh()!==!!Ep&&cs())}var ho=0,ap=0,zl=0;function Mg(){var n=gt("gecis"),t=gt("sahne");n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),zl=.7,n.style.opacity=1}function s2(n){if(zl>0){zl=Math.max(0,zl-n);var t=zl/.7;gt("gecis").style.opacity=t*t*(3-2*t)}}function op(){var n=S.b!==1||S.di?"":S.hal==="git"?"bIleri":S.hal==="vur"&&!S.atis?"bAtes":"";n!==op.h&&(op.h=n,["bIleri","bAtes"].forEach(function(t){gt(t).classList.toggle("goster",t===n)}))}var Ah=1;function $l(n){var t=gt("gtank"),e=t.clientWidth,i=t.clientHeight,r=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*r)||n)&&(t.width=Math.round(e*r),t.height=Math.round(i*r));var s=Fs();s.fuzeDolu&&s.fuzeDolu(1),Ah+=(1-Ah)*.07,s.kule.rotation.y=Math.sin(ke*.35)*.2,s.namlu.rotation.z=.1,s.guncelle(0,0,ke),sn.evde(s,ke),window.__CIZME||Q.garajCiz(t,s,.85+ke*.22,2.4+s.olcu.yuk*.7,0,Ah)}}function Wi(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=te.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var r=document.createElement("b");if(r.textContent=n.ad,t.appendChild(r),n.kd){var s=document.createElement("div");s.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),s.appendChild(o)}t.appendChild(s)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):Ls()<n.p?(c.textContent=n.p-Ls()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p?n.p+" alt\u0131na al":"Hediye! Takal\u0131m",c.onclick=function(){Ls()<n.p||(X.hc+=n.p,n.al(),Ui(),Bn(),Ce("al"),fo(),n.dene&&o2(n.dene,n.ad,n.y))}),t.appendChild(c),t}var Ps=[];function $h(n,t){Q.resimVar(t)?Q.resim(n,t):Ps.push([n,t])}function jd(n,t){return function(e){$h(e,Object.assign({gv:t,nm:X.nm,boya:X.sb},n))}}var Ri={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=te.celik(n,-18,18),te.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=te.dik(n,-40,40,te.BOYA.orman.r.slice(0,3)),te.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",te.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",te.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=te.celik(n,-110,0),te.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,Fn),n.fill()},dr:function(n){te.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),te.tankDron(n,-44,-8,2.2)},bd:function(n){te.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,Fn),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=te.celik(n,-17,17),te.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)te.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",te.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=te.celik(n,-17,17),te.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=te.BOYA[X.sb].r[1],te.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",te.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",te.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function Sg(n){var t=Ds.indexOf(n)-X.pr.n;return Wi({id:"kp_"+n,ad:n[0]==="t"?"Gizli tank":"Gizli par\xE7a",y:t+" b\xF6l\xFCm daha bitir, a\xE7\u0131ls\u0131n.",ciz:function(e){e.fillStyle="#39424A",te.yuv(e,-52,-30,104,84,12),e.fill(),e.strokeStyle="#39424A",e.lineWidth=12,e.beginPath(),e.arc(0,-32,28,Math.PI,0),e.stroke(),e.fillStyle="#E2B23C",e.font="900 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("?",0,15)},kilit:t+" b\xF6l\xFCm sonra"})}function bg(n){var t=n?Or[n]:{ad:"Titan",y:"\u0130lk b\xFCy\xFCk tank\u0131n."},e=!n||X.pr.ac[n],i=X.pr.tp===n;return Wi({id:"t"+n,ad:t.ad,y:t.y,ciz:function(r){$h(r,{gv:6,nm:X.nm,boya:X.sb,tp:n,sl:{}})},p:0,var:i,bitti:e?i?"Se\xE7ili":"Se\xE7":"",tikla:e&&!i?function(){X.pr.tp=n,Ui(),Bn(),Ce("al"),fo()}:null,dene:"t"+n,al:function(){X.pr.ac[n]=1,X.pr.tp=n}})}var a2={db:"K\xFCt\xFCkleri \xF6n\xFCne katt\u0131!",kp:"Karl\u0131 tepeye t\u0131rman\u0131yor!",zh:"Toplar z\u0131rhtan sekiyor!",pj:"Hedefleri tek tek buluyor!",mt:"H\u0131zlan\u0131yor!",rd:"Saklanan robotlar\u0131 buldu!"},tx=0;function o2(n,t){var e=n[0]==="t";tx=gt("garaj").scrollTop,Fs(),gt("dnA").textContent=t,gt("dnY").textContent=e?Or[+n[1]].y:a2[n.slice(0,2)],ai("deneme"),Q.deneme.basla(e?n:n.slice(0,2),+n[e?1:2],Ce)}function ex(){un==="deneme"&&(Q.deneme.bitir(),Zl="",ai("garaj"),gt("garaj").scrollTop=tx)}gt("dnG").onclick=ex;function fo(){gt("gPara").textContent=Ls();var n=gt("gliste");n.innerHTML="",Ps=[];function t(u){var d=document.createElement("h3");d.textContent=u,n.appendChild(d);var f=document.createElement("div");return f.className="gr",n.appendChild(f),f}var e=t("F\xFCze kamyonu");if(!Hh())e.appendChild(Wi({id:"fk",ad:"Gizli kamyon",y:lo[0]-X.pr.fn+" b\xF6l\xFCm daha bitir, hediye a\xE7\u0131ls\u0131n.",ciz:Ri.nm,kilit:lo[0]-X.pr.fn+" b\xF6l\xFCm sonra"}));else{var i=Yl(),r=lo[i+1];e.appendChild(Wi({id:"fk",ad:"F\xFCze kamyonu",kd:[i+1,4],y:kg[i]+(r?" "+(r-X.pr.fn)+" b\xF6l\xFCm sonra geli\u015Fir.":""),ciz:jd({fk:1,fr:X.pr.fr,fs:i,aci:.95},X.gv),p:0,var:Ni(),bitti:Ni()?"Se\xE7ili, tanka d\xF6n":"Se\xE7",tikla:function(){X.pr.fa=Ni()?0:1,Ui(),Bn(),Ce("al"),fo(),$l(1)}}));var s=document.createElement("div");s.className="kr fkr",s.innerHTML="<b>Kamyonun rengi</b><span>Hepsi bedava, istedi\u011Fin zaman de\u011Fi\u015Ftir.</span><div></div>",Q.fkRenk.forEach(function(u,d){var f=document.createElement("button");f.style.background="#"+("00000"+u[1].toString(16)).slice(-6),f.setAttribute("aria-label",u[0]),f.dataset.id="fr"+d,X.pr.fr===d&&(f.className="sc"),f.onclick=function(){var h=gt("garaj").scrollTop;X.pr.fr=d,X.pr.fa=1,Ui(),Bn(),Ce("al"),fo(),$l(1),gt("garaj").scrollTop=h},s.lastChild.appendChild(f)}),e.appendChild(s)}e=t("Tank\u0131n\u0131 b\xFCy\xFCt");var a=X.gv<6?X.gv+1:6,o=Rh.filter(function(u){return u.gv===a})[0];if(e.appendChild(Wi({id:"gv",ad:X.gv<6?te.GOVDE[a].ad+" g\xF6vde":"Titan g\xF6vde",kd:[X.gv,6],y:X.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(o?o.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:jd({},a),p:te.GOVDE[a].p,bitti:X.gv>=6?"En b\xFCy\xFCk!":"",al:function(){Ah=te.GOVDE[X.gv].s/te.GOVDE[X.gv+1].s,X.gv++}})),e.appendChild(Wi({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[X.nm,Vl],y:X.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:Ri.nm,p:Dg(X.nm),bitti:X.nm>=Vl?"En g\xFC\xE7l\xFC!":"",al:function(){X.nm++}})),e.appendChild(Wi({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[X.hz,Wl],y:"Tank daha s\u0131k ate\u015F eder.",ciz:Ri.hz,p:Lg(X.hz),bitti:X.hz>=Wl?"En h\u0131zl\u0131!":"",al:function(){X.hz++}})),X.gv>=3){e=t("Usta par\xE7alar\u0131");var l=Ds.filter(function(u){return!la(u)&&(u[0]!=="t"||X.gv>=6)})[0];if(["db","kp","zh","pj","mt","rd"].forEach(function(u){var d=Xl[u],f=X.pr[u],h=u+Math.min(3,f+1),p={};if(!f&&!la(h)){h===l&&e.appendChild(Sg(h));return}Object.keys(Xl).forEach(function(y){p[y]=y===u?Math.min(3,f+1):0}),e.appendChild(Wi({id:u,ad:f>=3?"Efsane "+d.ad.toLocaleLowerCase("tr"):cp(h),kd:[f,3],y:f>=3?d.y[2]:d.y[f],ciz:function(y){$h(y,{gv:Math.max(3,X.gv),nm:X.nm,boya:X.sb,tp:Ns().tp,pr:p,aci:u==="mt"?3.75:u==="rd"||u==="pj"?.5:.85,yakin:u})},p:Pg(h),var:f,bitti:f>=3?"Son a\u015Fama!":"",kilit:la(h)?"":Ds.indexOf(h)-X.pr.n+" b\xF6l\xFCm sonra",dene:u+Math.min(3,f+1),al:function(){X.pr[u]++}}))}),X.gv>=6){e=t("Tanklar"),e.appendChild(bg(0));for(var c=1;c<Or.length;c++)if(X.pr.ac[c]||la("t"+c))e.appendChild(bg(c));else{e.appendChild(Sg("t"+c));break}}}e=t("Yeni silahlar"),Rh.forEach(function(u){e.appendChild(Wi({id:u.id,ad:u.ad,y:u.y,ciz:Ri[u.id],p:u.p,var:X.sl[u.id],bitti:X.sl[u.id]?"Tak\u0131l\u0131":"",kilit:X.gv<u.gv?"\xD6nce "+te.GOVDE[u.gv].ad+" g\xF6vde":"",al:function(){X.sl[u.id]=1}}))}),e.appendChild(Wi({id:"lz",ad:"Dron lazeri",kd:[X.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][X.dn.lz],ciz:Ri.lz,p:eb[X.dn.lz],var:X.dn.lz,bitti:X.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:X.sl.dr?"":"\xD6nce dron",al:function(){X.dn.lz++}})),e.appendChild(Wi({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas, dronu kendin u\xE7ur, bombay\u0131 sen b\u0131rak.",ciz:Ri.bd,p:1500,var:X.dn.bd,bitti:X.dn.bd?"Tak\u0131l\u0131":"",kilit:X.sl.dr?"":"\xD6nce dron",al:function(){X.dn.bd=1}})),e=t("Boss kupalar\u0131"),si.SIRA.forEach(function(u,d){var f=X.bs[u]||0;e.appendChild(Wi({id:"k_"+u,ad:si.B[u].ad,y:f?f+" kez y\u0131kt\u0131n.":d*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(h){h.scale(.36,.36),h.translate(-190,-200),f||(h.globalAlpha=.28),si.ciz(h,u)},var:f,bitti:f?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(te.BOYA).forEach(function(u){var d=te.BOYA[u];e.appendChild(Wi({id:"b_"+u,ad:u==="orman"&&Ns().tp?"Kendi boyas\u0131":d.ad,ciz:jd({boya:u,tp:Ns().tp},X.gv),p:d.p,var:X.sb===u,bitti:X.by[u]?X.sb===u?"Se\xE7ili":"Se\xE7":"",tikla:X.by[u]&&X.sb!==u?function(){X.sb=u,Ui(),fo()}:null,al:function(){X.by[u]=1,X.sb=u}}))})}var xo=null,l2=0,lp=null,Ep=0;function Uh(){return pn.goz&&!ho}function cs(){var n=Ep=Uh()&&un==="oyun";gt("gozB").style.display=un==="oyun"?"flex":"none",gt("gozB").lastChild.textContent=pn.goz?"D\u0131\u015Far\u0131":"\u0130\xE7eri",gt("kokC").style.display=gt("gosC").style.display=n?"block":"none",gt("mesaj").classList.toggle("ic",!!n),n&&(c2(),lp=null),Q.icAc(n?1:0,n&&xo.s,hp())}function c2(){var n=Dn<kn,t,e,i,r,s=gt("tus").querySelectorAll(".el"),a=s[0].getBoundingClientRect(),o=s[1].getBoundingClientRect();if(n)t=98,e=Dn-10,i=Math.max(148,gt("molaB").offsetTop+62),r=108;else if(t=a.right+14,e=o.left-14,r=Math.max(96,Math.min(180,kn*.25)),i=kn-r-8,e-t>r*4.1){var l=(t+e)/2,c=r*2.05;l=Math.max(t+c,Math.min(e-c,Dn/2)),t=l-c,e=l+c}var u=e-t,d=Math.min(r*.4,u*.13),f=Math.min((r-20)*1.6,u-d*4-44),h=f/1.6;xo={x:t,y:i,w:u,h:r,r:d,s:{x:t+u/2-f/2,y:i+r/2-h/2,w:f,h}},u2(n)}function u2(n){var t=gt("kokC"),e=Math.min(2,devicePixelRatio||1),i=t.getContext("2d"),r=xo,s;t.width=Dn*e,t.height=kn*e,i.scale(e,e);var a=Math.max(12,Math.min(Dn,kn)*.035),o=i.createLinearGradient(0,0,0,kn);for(o.addColorStop(0,"#2C3338"),o.addColorStop(1,"#1F2529"),i.fillStyle=o,i.beginPath(),i.rect(0,0,Dn,kn),i.roundRect?i.roundRect(a,a,Dn-2*a,kn-2*a-(n?0:r.h*.5),34):i.rect(a,a,Dn-2*a,kn-2*a-(n?0:r.h*.5)),i.fill("evenodd"),i.strokeStyle="#4A545B",i.lineWidth=3,te.yuv(i,a,a,Dn-2*a,kn-2*a-(n?0:r.h*.5),34),i.stroke(),i.fillStyle="#59636A",s=0;s<9;s++){var l=Dn*(s+.5)/9;[a*.5,kn-a*.5].forEach(function(d){i.beginPath(),i.arc(l,d,3.4,0,Fn),i.fill()})}i.fillStyle="#2A3136",te.yuv(i,r.x,r.y,r.w,r.h,18),i.fill(),i.strokeStyle="#56616A",i.lineWidth=3,i.stroke(),[[r.x+10,r.y+10],[r.x+r.w-10,r.y+10],[r.x+10,r.y+r.h-10],[r.x+r.w-10,r.y+r.h-10]].forEach(function(d){i.fillStyle="#6A757D",i.beginPath(),i.arc(d[0],d[1],3,0,Fn),i.fill()});var c=r.s;i.clearRect(c.x,c.y,c.w,c.h),i.strokeStyle="#12161A",i.lineWidth=6,i.strokeRect(c.x-2,c.y-2,c.w+4,c.h+4),i.fillStyle="rgba(18,22,26,.75)",i.fillRect(c.x+1,c.y+1,62,19),i.fillStyle="#E4F4F5",i.font="800 12px Arial",i.textBaseline="middle",i.textAlign="center",i.fillText(sn.L.sl?"DRON":"\xDCSTTEN",c.x+32,c.y+11),[[0,"HIZ"],[1,"NAMLU"]].forEach(function(d){var f=nx(d[0]),h=r.r;for(i.fillStyle="#12161A",i.beginPath(),i.arc(f[0],f[1],h,0,Fn),i.fill(),i.strokeStyle="#7A858D",i.lineWidth=3,i.stroke(),s=0;s<=8;s++){var p=Math.PI*(.8+1.4*s/8);i.strokeStyle=s>6&&!d[0]?"#C7622B":"#D5DADE",i.lineWidth=s%2?1.5:3,i.beginPath(),i.moveTo(f[0]+Math.cos(p)*h*.72,f[1]+Math.sin(p)*h*.72),i.lineTo(f[0]+Math.cos(p)*h*.88,f[1]+Math.sin(p)*h*.88),i.stroke()}i.fillStyle="#D5DADE",i.font="800 "+Math.max(10,h*.25)+"px Arial",i.fillText(d[1],f[0],f[1]+h*.66)});var u=gt("gosC");u.width=r.w*e,u.height=r.h*e,u.style.left=r.x+"px",u.style.top=r.y+"px",u.style.width=r.w+"px",u.style.height=r.h+"px"}function nx(n){var t=xo,e=(t.s.x-t.x)/2;return n?[t.x+t.w-e,t.y+t.h*.5]:[t.x+e,t.y+t.h*.5]}function h2(){if(xo){var n=sn.L.sl,t=!lp;if(n){var e=St.he&&S.hal==="vur"?St.he:null;Wn.set(e?e.x:_n*.5,e?e.y:1,e?e.z:-S.sx-Vh*.6),Q.dronKam(n.p,Wn,t)}else Jl.set(_n,17,-Ve+7),Wn.set(_n,0,-Ve-6),Q.dronKam(Jl,Wn,t);if(lp=1,!(l2++%3)){var i=gt("gosC"),r=Math.min(2,devicePixelRatio||1),s=i.getContext("2d"),a=xo;s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,a.w,a.h),[Math.abs(xi)/(Og*1.5),(Qi+.2)/1.66].forEach(function(o,l){var c=nx(l),u=Math.PI*(.8+1.4*Math.max(0,Math.min(1,o))),d=c[0]-a.x,f=c[1]-a.y;s.strokeStyle="#E2B23C",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(d-Math.cos(u)*a.r*.14,f-Math.sin(u)*a.r*.14),s.lineTo(d+Math.cos(u)*a.r*.66,f+Math.sin(u)*a.r*.66),s.stroke(),s.fillStyle="#7A858D",s.beginPath(),s.arc(d,f,a.r*.12,0,Fn),s.fill()})}}}gt("gozB").onclick=function(){Bn(),pn.goz=pn.goz?0:1,Ql(),Ce("tik"),pn.goz||Q.durus(Q.kamera,-Ve,0,_n*(Dn<kn?.45:.75)),cs()};var Eg="ABCDEFGHJKLMNPRSTUVYZ";function f2(){for(var n=function(){return Eg[Math.floor(tn()*Eg.length)]},t=n()+n();/AM|SK|SG|GT|PK|OC|MK|PC|AG/.test(t);)t=n()+n();return("0"+(1+Math.floor(tn()*81))).slice(-2)+" "+t+" "+(100+Math.floor(tn()*900))}function Ol(){var n=gt("alL");n.innerHTML="",Ps=[];var t=[0].concat(X.gv>=6?Object.keys(X.pr.ac).map(Number):[]),e=X.pr;t.forEach(function(r){var s=document.createElement("div");s.className="alk"+(Ns().tp===r?" sc":""),s.dataset.t=r;var a=te.tuval(300,156),o=a.getContext("2d");o.translate(150,78),$h(o,{gv:X.gv,nm:X.nm,boya:X.sb,tp:r,sl:X.sl,pr:Ns().pr}),s.appendChild(a);var l=document.createElement("b");l.textContent=ib(r),s.appendChild(l);var c=document.createElement("small");c.textContent=(wi.ad[r]?(r?Or[r].ad:te.GOVDE[X.gv].ad+" g\xF6vde")+" \xB7 ":"")+(wi.g[r]||0)+" b\xF6l\xFCm kazand\u0131",s.appendChild(c);var u=document.createElement("i");u.textContent=wi.pl[r]||"Plakas\u0131z",wi.pl[r]||(u.className="yok");var d=document.createElement("div");if(d.appendChild(u),s.appendChild(d),[["Ad ver",function(){oo=-1,aa=aa===r?-1:r,Ol(),aa===r&&gt("alG").focus()}],[wi.pl[r]?"Plaka de\u011Fi\u015Ftir":"Plaka tak",function(){aa=-1,oo=oo===r?-1:r,Ol()}]].forEach(function(y,g){var m=document.createElement("button");m.textContent=y[0],m.dataset.is=g,m.onclick=function(){Bn(),y[1]()},s.appendChild(m)}),aa===r){var f=document.createElement("input");f.id="alG",f.maxLength=14,f.value=wi.ad[r]||"",f.placeholder="Tank\u0131n ad\u0131",f.autocomplete="off";var h=document.createElement("button");h.className="al",h.textContent="Kaydet",h.id="alT";var p=function(){var y=f.value.replace(/\s+/g," ").trim().slice(0,14);y?wi.ad[r]=y:delete wi.ad[r],aa=-1,dp(),Ce("al"),Ol()};h.onclick=p,f.onkeydown=function(y){y.key==="Enter"&&p()},s.appendChild(f),s.appendChild(h)}oo===r&&p2(s,r,u),n.appendChild(s)});var i=Or.length-t.length;gt("alN").textContent=(i>0?"Alb\xFCmde "+i+" bo\u015F yer daha var. ":"Alb\xFCm tamam! ")+"Ad ve plaka yaln\u0131z bu cihazda durur."}var oo=-1;function d2(n){return n.toLocaleUpperCase("tr").replace(/[ÇĞİÖŞÜ]/g,function(t){return{\u00C7:"C",\u011E:"G",\u0130:"I",\u00D6:"O",\u015E:"S",\u00DC:"U"}[t]}).replace(/[^A-Z]|[QWX]/g,"").slice(0,3)}function p2(n,t,e){var i=(wi.pl[t]||"").split(" "),r=document.createElement("div"),s=[];r.className="plk",[["\u015Eehir",i[0]||"",2,"34"],["Harf",i[1]||"",3,"TNK"],["Say\u0131",i[2]||"",4,"123"]].forEach(function(d,f){var h=document.createElement("label");h.textContent=d[0];var p=document.createElement("input");p.value=d[1],p.maxLength=d[2],p.placeholder=d[3],p.autocomplete="off",p.dataset.p=f,f!==1?p.inputMode="numeric":p.setAttribute("autocapitalize","characters"),p.oninput=function(){var y=f===1?d2(p.value):p.value.replace(/\D/g,"").slice(0,d[2]);y!==p.value&&(p.value=y),u(),y.length===d[2]&&s[f+1]&&s[f+1].focus()},p.onkeydown=function(y){y.key==="Enter"&&!l.disabled&&l.onclick()},h.appendChild(p),r.appendChild(h),s.push(p)});var a=document.createElement("p"),o=document.createElement("button"),l=document.createElement("button");o.textContent="\u015Eans\u0131ma",o.id="plS",l.textContent="Tak",l.id="plT",l.className="al";function c(){var d=+s[0].value;return{s:d,ok:d>=1&&d<=81&&s[1].value.length>0&&s[2].value.length>1,m:("0"+d).slice(-2)+" "+s[1].value+" "+s[2].value}}function u(){var d=c();l.disabled=!d.ok,e.className=d.ok?"":"yok",e.textContent=d.ok?d.m:(s[0].value||"__")+" "+(s[1].value||"__")+" "+(s[2].value||"___"),a.textContent=s[0].value&&(d.s<1||d.s>81)?"\u015Eehir numaras\u0131 01 ile 81 aras\u0131nda olur.":"\u015Eehir numaras\u0131, 1-3 harf, 2-4 rakam yaz."}o.onclick=function(){f2().split(" ").forEach(function(d,f){s[f].value=d}),Ce("tik"),u()},l.onclick=function(){var d=c();d.ok&&(wi.pl[t]=d.m,oo=-1,dp(),Bn(),Ce("al"),Ol())},r.appendChild(a),r.appendChild(o),r.appendChild(l),n.appendChild(r),u()}var aa=-1;gt("albume").onclick=function(){Bn(),aa=oo=-1,ai("album"),Ol()};gt("alB").onclick=function(){ai("menu")};var on=null,Sh=1e3,bh=500;function ks(n,t){var e=n?1:-1,i=90+t*820,r=250+e*Math.sin(t*Math.PI)*150+Math.sin(t*9+n*2)*18*Math.sin(t*Math.PI);return[i,r]}function m2(n){S&&(Jh(),S=null);var t=np(n);on={b:n,Y:t,t:0,sec:-1,kit:"",g:g2(n,t),ses:{}},gt("hrA").textContent="G\xF6zc\xFC g\xF6revi \xB7 B\xF6l\xFCm "+n,ai("harita"),Hl()}function g2(n,t){var e=te.tuval(Sh,bh),i=e.getContext("2d"),r=te.rng(n*97+3),s,a;for(i.fillStyle="#7C8A58",i.fillRect(0,0,Sh,bh),s=0;s<90;s++)i.fillStyle=s%2?"rgba(92,107,64,.35)":"rgba(150,160,110,.28)",i.beginPath(),i.ellipse(r()*Sh,r()*bh,30+r()*70,14+r()*30,r()*3,0,Fn),i.fill();for(t.forEach(function(o,l){for(i.save(),i.fillStyle=o.ar==="dere"?"#8B9A62":zs[o.ar].renk,i.beginPath(),s=0;s<=40;s++){var c=.1+.8*s/40,u=ks(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.sin(s*1.7)*5;s?i.lineTo(u[0],u[1]-d):i.moveTo(u[0],u[1]-d)}for(s=40;s>=0;s--)c=.1+.8*s/40,u=ks(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.cos(s*1.3)*5,i.lineTo(u[0],u[1]+d);for(i.closePath(),i.fill(),i.clip(),s=0;s<26;s++){c=.14+.72*r(),u=ks(l,c);var f=u[0]+(r()-.5)*30,h=u[1]+(r()<.5?-1:1)*(30+r()*32);o.ar==="kar"?(i.fillStyle="#9FB3BE",te.cok(i,[f-17,h+13,f,h-17,f+17,h+13]),i.fill(),i.fillStyle="#fff",te.cok(i,[f-7,h-5,f,h-17,f+7,h-5]),i.fill()):o.ar==="col"?(i.strokeStyle="#B27F47",i.lineWidth=4,i.beginPath(),i.arc(f,h+10,17,Math.PI*1.15,Math.PI*1.85),i.stroke()):(i.fillStyle="#4F6B43",i.beginPath(),i.arc(f,h,9,0,Fn),i.fill(),i.fillStyle="#5F7F50",i.beginPath(),i.arc(f-2,h-3,6,0,Fn),i.fill())}o.ar==="dere"&&o.D.forEach(function(p,y){var g=ks(l,(y+.55)/(o.D.length+.4));i.strokeStyle="#5B8797",i.lineWidth=17,i.beginPath(),i.moveTo(g[0]-14,g[1]-90),i.quadraticCurveTo(g[0]+16,g[1],g[0]-8,g[1]+90),i.stroke(),i.strokeStyle="#8FB4C0",i.lineWidth=3,i.stroke()}),i.restore()}),t.forEach(function(o,l){i.lineCap="round",[["#5d4f36",17],["#CDBB8C",11]].forEach(function(c){for(i.strokeStyle=c[0],i.lineWidth=c[1],i.beginPath(),s=0;s<=50;s++){var u=ks(l,s/50);s?i.lineTo(u[0],u[1]):i.moveTo(u[0],u[1])}i.stroke()})}),i.strokeStyle="rgba(30,40,30,.13)",i.lineWidth=2,s=1;s<10;s++)i.beginPath(),i.moveTo(s*100,0),i.lineTo(s*100,bh),i.stroke();for(s=1;s<5;s++)i.beginPath(),i.moveTo(0,s*100),i.lineTo(Sh,s*100),i.stroke();return e}function x2(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#B23A30",n.beginPath(),n.arc(0,0,27,0,Fn),n.fill(),n.strokeStyle="#fff",n.lineWidth=4,n.stroke(),n.fillStyle="#E9EEF0",te.yuv(n,-14,-12,28,22,5),n.fill(),n.fillStyle="#22282C",n.fillRect(-10,-6,20,8),n.fillStyle="#E2B23C",n.beginPath(),n.arc(-5,-2,3,0,Fn),n.arc(5,-2,3,0,Fn),n.fill(),n.strokeStyle="#E9EEF0",n.lineWidth=3,n.beginPath(),n.moveTo(0,-12),n.lineTo(0,-20),n.stroke(),n.restore()}function y2(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),[["#fff",17],["#2F6A9E",13],["#fff",8],["#2F6A9E",4]].forEach(function(r){n.fillStyle=r[0],n.beginPath(),n.arc(0,0,r[1],0,Fn),n.fill()}),n.restore()}var Tg=2.7;function v2(n){if(on){on.t+=n;var t=gt("hrC"),e=t.getContext("2d");e.setTransform(1,0,0,1,0,0),e.drawImage(on.g,0,0),on.Y.forEach(function(i,r){var s=(on.t-.4-r*(Tg+.4))/Tg;if(on.sec===r){e.strokeStyle="#E2B23C",e.lineWidth=7,e.setLineDash([22,16]),e.lineDashOffset=-on.t*26,e.beginPath();for(var a=0;a<=50;a++){var o=ks(r,a/50);a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])}e.stroke(),e.setLineDash([])}if(i.D.forEach(function(c,u){var d=(u+1)/(i.D.length+.4),f=Math.max(0,Math.min(1,(s-d)*7));if(on.gec&&(f=1),!!f){var h=ks(r,d);c==="robot"?(x2(e,h[0],h[1],f),on.ses[r+"_"+u]||(on.ses[r+"_"+u]=1,on.gec||Ce("tik"))):y2(e,h[0],h[1],f)}}),s>-.1&&s<1.1&&!on.gec){var l=ks(r,Math.max(0,Math.min(1,s)));e.fillStyle="rgba(255,255,255,.2)",e.beginPath(),e.arc(l[0],l[1],66,0,Fn),e.fill(),te.tankDron(e,l[0],l[1]-46+Math.sin(ke*3)*3,1.15)}}),e.fillStyle="#37442A",te.yuv(e,52,226,62,48,10),e.fill(),e.fillStyle="#8FA06A",te.yuv(e,60,233,46,34,8),e.fill(),e.fillStyle="#2b2f33",e.fillRect(84,246,52,8),e.fillStyle="#5F7142",e.beginPath(),e.arc(83,250,12,0,Fn),e.fill(),e.fillStyle="#3b3124",e.fillRect(912,200,6,66),e.fillStyle="#C7622B",te.cok(e,[918,200,966,216,918,232]),e.fill()}}function Hl(){var n=gt("hrL");n.innerHTML="";var t=on.sec>=0?on.Y[on.sec]:null;gt("hrS").textContent=t?zs[t.ar].ipucu:"Dron \xF6nden u\xE7tu. Hangi yoldan gidelim?";function e(s,a,o,l,c){var u=document.createElement("button");if(u.className="hk"+(l?" sc":""),o){var d=te.tuval(300,156),f=d.getContext("2d");f.translate(150,78),o(f),u.appendChild(d)}var h=document.createElement("b");return h.textContent=s,u.appendChild(h),a&&(h=document.createElement("small"),h.textContent=a,u.appendChild(h)),u.onclick=function(){Bn(),c()},n.appendChild(u),u}t?Object.keys(yg).forEach(function(s){e(yg[s],"",Ri["k_"+s],on.kit===s,function(){on.kit=s,Ce("tik"),Hl()}).dataset.kit=s}):on.Y.forEach(function(s,a){var o=hb(s.D);e(zs[s.ar].ad,(a?"Alttaki yol":"\xDCstteki yol")+" \xB7 "+o+" robot dura\u011F\u0131"+(s.zor?" \xB7 daha \xE7ok alt\u0131n":""),null,0,function(){on.sec=a,on.gec=1,on.kit="",Ce("tam"),Hl()}).dataset.yol=a}),gt("hrB").style.display=t?"":"none",gt("hrB").disabled=!on.kit,gt("hrG").textContent=t?"Yolu de\u011Fi\u015Ftir":"Geri";var i=gt("hrT");i.innerHTML="";var r=X.gv>=6?Object.keys(X.pr.ac):[];i.style.display=t&&r.length?"":"none",t&&r.length&&[0].concat(r.map(Number)).forEach(function(s){var a=document.createElement("button");a.textContent=s?Or[s].ad:"Titan",a.className=X.pr.tp===s?"sc":"",a.onclick=function(){X.pr.tp=s,Ui(),Ce("tik"),Hl()},i.appendChild(a)})}gt("hrG").onclick=function(){on.sec>=0?(on.sec=-1,Hl()):(on=null,ai("menu"))};gt("hrB").onclick=function(){if(!(!on||!on.kit)){Bn();var n=on.Y[on.sec],t={ar:n.ar,zor:n.zor,D:n.D.slice(),kit:on.kit},e=on.b;on=null,Lh(e,t)}};Ri.k_zincir=function(n){for(var t=0;t<6;t++)n.strokeStyle=t%2?"#C7622B":"#7d868d",n.lineWidth=9,n.beginPath(),n.ellipse(-88+t*35,Math.sin(t*1.1)*12,24,14,t%2?.5:-.35,0,Fn),n.stroke()};Ri.k_filtre=function(n){n.fillStyle="#C79A35",te.yuv(n,-42,-46,84,104,12),n.fill(),n.fillStyle="#3B4147";for(var t=0;t<5;t++)n.fillRect(-42,-32+t*19,84,8);n.fillStyle="#70787F",te.yuv(n,-52,-62,104,20,8),n.fill()};Ri.fz=function(n){n.rotate(-.5),n.fillStyle="#D5DADE",te.yuv(n,-58,-17,100,34,8),n.fill(),n.fillStyle="#E2B23C",te.cok(n,[40,-17,84,0,40,17]),n.fill(),n.fillStyle="#E2B23C",te.cok(n,[-58,-14,-20,-17,-52,-42,-74,-42]),n.fill(),te.cok(n,[-58,14,-20,17,-52,42,-74,42]),n.fill(),n.fillStyle="#3B4147",n.fillRect(-72,-11,14,22)};Ri.k_snorkel=function(n){n.strokeStyle="#B8612E",n.lineWidth=24,n.lineCap="butt",n.beginPath(),n.moveTo(28,68),n.lineTo(28,-20),n.arc(0,-20,28,0,Math.PI,!0),n.lineTo(-28,-2),n.stroke(),n.fillStyle="#3B4147",n.fillRect(13,6,30,9),n.fillRect(13,38,30,9),n.strokeStyle="#5B8797",n.lineWidth=7,n.beginPath();for(var t=-120;t<=120;t+=6)t>-120?n.lineTo(t,60+Math.sin(t*.12)*6):n.moveTo(t,60);n.stroke()};function ai(n){var t=un;un=n,["menu","garaj","sonuc","ayarlar","deneme","harita","album"].forEach(function(i){gt(i).classList.toggle("acik",i===n)});var e=n==="oyun";zh(),gt("hud").style.display=e?"flex":"none",gt("tus").style.display=e?"flex":"none",e||(Os(),Zh.forEach(function(i){i.om=0,i.e.style.opacity=0}),er=!1,gt("mesaj").style.opacity=0),Fg.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&(Q.geriDon(),S&&Q.tank&&n!=="deneme"&&Nh()),n==="menu"&&(Tp(),Pn.ac=!1),n==="garaj"&&(fo(),gt("garaj").scrollTop=0,$l(1),Pn.ac=!1),n==="ayarlar"&&jh(),e?(ix(),jl()):gt("kmB").style.display="none",tf(),cs()}function ix(){var n=Ni(),t=function(e,i){gt(e).style.display=i?"inline-block":"none"};t("bRk",X.sl.rk&&!n),t("bHv",X.sl.hv&&!n),t("bFz",n),t("bBm",X.dn.bd),gt("kmB").style.display=Hh()?"flex":"none",gt("kmB").lastChild.textContent=n?"Tank":"Kamyon",gt("kmB").classList.toggle("t",n)}function Tp(){En=Math.max(1,Math.min(X.bol,En));var n=Ng();gt("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-X.th)+" tahta sonra "+n.sonra[1]:""),gt("mPara").textContent=Ls();var t=X.yl[En]||0;gt("mBol").innerHTML=(si.bossMu(En)?"Boss "+En:Xh(En)?"G\xF6zc\xFC "+En:"B\xF6l\xFCm "+En)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",gt("bg").disabled=En<=1,gt("bi").disabled=En>=X.bol,gt("garaja").className=Qg()?"al":""}function jl(){if(S){gt("hPara").textContent=Ls(),gt("hBol").textContent="B\xF6l\xFCm "+S.b;var n=S.D.map(function(i,r){return'<i class="'+(r===S.D.length-1?i==="boss"?"son boss ":"son ":"")+(r<S.di||r===S.di&&S.hal==="bitti"?"ok":r===S.di?"su":"")+'"></i>'}).join(" ");gt("durak")._h!==n&&(gt("durak")._h=n,gt("durak").innerHTML=n),gt("bRk").lastChild.style.height=mo/9*100+"%",gt("bHv").lastChild.style.height=go/12*100+"%",gt("bFz").lastChild.style.height=Us/sp*100+"%",gt("bBm").lastChild.style.height=(fi()?1-St.ps/18:(St.bmT||0)/(St.bmM||11))*100+"%";var t=S.tip==="robot"&&S.ras>0&&S.hal==="vur"||S.kal<co(),e=t?S.kal+"/"+co()+(S.tamir>0?"t":""):"";jl.k!==e&&(jl.k=e,gt("kalkan").style.display=t?"flex":"none",gt("kalkan").innerHTML=S.tamir>0?"\u{1F527} Tamir":Array.from({length:co()},function(i,r){return r+1}).map(function(i){return'<i class="'+(i<=S.kal?"d":"")+'"></i>'}).join("")),zh()}}function zh(){var n=S&&S.boss,t=!!(n&&S.hal==="vur"&&un==="oyun"&&!n.dus);if(zh.a!==t&&(zh.a=t,gt("boss").style.display=t?"block":"none",gt("mesaj").classList.toggle("alt",t),t&&(gt("boss").firstChild.textContent=n.ad)),t){var e=S.T.reduce(function(i,r){return i+Math.max(0,r.hp)},0);gt("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var rx=0;function hn(n,t){gt("mesaj").firstChild.textContent=n,gt("mesaj").style.opacity=1,rx=t?t/1e3:1e9}function jh(){gt("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][pn.ses],gt("aMuz").textContent="M\xFCzik: "+(pn.muzik?"A\xE7\u0131k":"Kapal\u0131"),gt("aKum").textContent="Kumanda: "+(pn.kum==="joy"?"Joystick":"Tu\u015Flar"),gt("kNot").textContent="",gt("kod").value=""}gt("basla").onclick=function(){Bn(),bp(En)};gt("garaja").onclick=function(){Bn(),ec="menu",ai("garaj")};gt("ayara").onclick=function(){ai("ayarlar")};gt("bg").onclick=function(){En--,Tp()};gt("bi").onclick=function(){En++,Tp()};var ec="menu";gt("gGeri").onclick=function(){ec==="mola"?Fh():(Jh(),S=null,ai("menu"))};gt("gOyna").onclick=function(){Bn(),ec==="mola"?Fh():bp(En)};gt("sDevam").onclick=function(){Bn(),bp(En)};gt("sGaraj").onclick=function(){ec="menu",ai("garaj")};gt("sMenu").onclick=function(){Jh(),S=null,ai("menu")};function Fh(){var n=Zl;Fs(),ai("oyun"),n!==Zl&&S.hal==="vur"&&hx(),cs(),Qe&&(Pn.ac=!0),S.gorev&&hn(S.gorev.tur==="renk"?"Yaln\u0131z "+yp[S.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return un==="oyun"},dur:function(){Ui(),Pn.ac=!1,ai("mola")},devam:function(){Bn(),Fh()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return pn.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){Bn(),ux(),Fh()}},{ad:"Garaja git",yap:function(){Bn(),ec="mola",ai("garaj")}}]};gt("aSes").onclick=function(){pn.ses=(pn.ses+1)%3,Ql(),Bn(),pp(),jh(),Ce("tam")};gt("aMuz").onclick=function(){pn.muzik=!pn.muzik,Ql(),pp(),jh()};gt("aKum").onclick=function(){ux(),jh()};gt("aGeri").onclick=function(){ai("menu")};gt("kGoster").onclick=function(){gt("kod").value="TK1-"+btoa(JSON.stringify(X)),gt("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";gt("kNot").textContent=n;try{navigator.clipboard.writeText(gt("kod").value).then(function(){gt("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};gt("kYukle").onclick=function(){try{var n=gt("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;X=os(X,t),Ui(),En=X.bol,gt("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{gt("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",Zb],["bHv",$b],["bFz",qb],["kmB",Jg],["bBm",Nb]].forEach(function(n){gt(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),Bn(),n[1]()})});(function(){var n=gt("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),Ri.rk(n),n=gt("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),Ri.hv(n),n=gt("bFz").querySelector("canvas").getContext("2d"),n.translate(50,40),n.scale(.56,.56),Ri.fz(n),n=gt("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),Ri.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){r2(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Is={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},as={};function po(){Object.keys(Is).forEach(function(n){Di[Is[n]]=Qh[Is[n]]?1:0}),Object.keys(as).forEach(function(n){as[n]&&(Di[Is[as[n]]]=1)}),Object.keys(Is).forEach(function(n){gt(n).classList.toggle("bas",!!Di[Is[n]])})}function Os(){as={},Qh={},ox(),qe.p=null,qe.x=qe.y=0,po()}var Qh={},yo=gt("joyB"),Br={x:0,y:0};function Bh(){return yo.offsetWidth/2||60}function sx(){if(Xi.p===null){var n=Bh(),t=gt("tus").querySelector(".silah").getBoundingClientRect();Br.x=n+26,Br.y=(t.height>20?t.top:kn-24)-n-18,ax(0,0)}}function ax(n,t){yo.style.transform="translate("+Br.x.toFixed(1)+"px,"+Br.y.toFixed(1)+"px)",yo.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function ox(){Xi.p=null,Xi.x=Xi.y=0,yo.classList.remove("on"),sx()}function Ag(n){var t=Bh(),e=n.clientX-Br.x,i=n.clientY-Br.y,r=Math.hypot(e,i);r>t&&(Br.x+=e*(1-t/r),Br.y+=i*(1-t/r),e*=t/r,i*=t/r);var s=e/t,a=-i/t,o=Math.abs(s),l=Math.abs(a),c=function(u){return u=Math.abs(u)<.2?0:(Math.abs(u)-.2)/.6*Math.sign(u),gp(u)};o<l*.42?s=0:l<o*.42&&(a=0),Xi.x=c(s),Xi.y=c(a),ax(e,i)}function lx(n){qe.p=n.pointerId,qe.ex=n.clientX,qe.ey=n.clientY,qe.et=n.timeStamp}function cx(n){var t=n.clientX-qe.ex,e=n.clientY-qe.ey,i=Math.max(4,n.timeStamp-qe.et),r=Math.hypot(t,e)/i*1e3,s=(.0015+.0031*Math.max(0,Math.min(1,(r-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(Dn,kn)));qe.x+=t*s,qe.y-=e*s,qe.ex=n.clientX,qe.ey=n.clientY,qe.et=n.timeStamp,pn.ogr<400&&(pn.ogr+=Math.abs(t)+Math.abs(e))>=400&&(Ql(),tf())}(function(){var n=gt("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),Bn();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<Dn*.5){if(Xi.p!==null)return;Xi.p=t.pointerId,Br.x=Math.max(Bh()*.6,t.clientX),Br.y=Math.min(kn-Bh()*.6,t.clientY),yo.classList.add("on"),Ag(t)}else qe.p===null&&lx(t)}),n.addEventListener("pointermove",function(t){t.pointerId===Xi.p?Ag(t):t.pointerId===qe.p&&cx(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===Xi.p?ox():e.pointerId===qe.p&&(qe.p=null)})})})();function tf(){var n=pn.kum==="joy",t=un==="oyun";gt("tus").classList.toggle("joy",n),gt("alan").style.display=yo.style.display=n&&t?"block":"none",gt("nisI").style.display=n&&t&&pn.ogr<400?"block":"none",n&&t&&(sx(),gt("nisI").style.setProperty("--n",gt("bAtes").offsetHeight+34+"px"))}function ux(){pn.kum=pn.kum==="joy"?"tus":"joy",Ql(),Os(),tf(),cs()}Object.keys(Is).forEach(function(n){var t=gt(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),Bn();try{t.setPointerCapture(e.pointerId)}catch{}as[e.pointerId]=n,n==="bAtes"&&(er=!0,pn.kum==="joy"&&qe.p===null&&lx(e)),po()}),t.addEventListener("pointermove",function(e){if(e.pointerId in as){if(pn.kum==="joy"){e.pointerId===qe.p&&cx(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),r=i&&i.closest?i.closest("button"):null;r=r&&Is[r.id]?r.id:null,r!==as[e.pointerId]&&(as[e.pointerId]=r,po())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete as[i.pointerId],i.pointerId===qe.p&&(qe.p=null),po()})})});var Oh={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){un!=="oyun"||!Oh[n.key]||(n.preventDefault(),!n.repeat&&(Bn(),Qh[Oh[n.key]]=1,n.key===" "&&(er=!0),po()))});addEventListener("keyup",function(n){Oh[n.key]&&(delete Qh[Oh[n.key]],po())});addEventListener("blur",Os);document.addEventListener("touchmove",function(n){un==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(Ui(),Qe&&Qe.suspend()):Qe&&un!=="mola"&&Qe.resume()});addEventListener("pagehide",Ui);function hx(){var n=S.hal;$g(),Q.temizle(),S.at=[],S.iz=null,S.duvar=[],S.donen=null,S.sn.forEach(function(t){t.m=Q.sandikKoy(t.x,t.z,t.s)}),(S.kt||[]).forEach(function(t){t.m=Q.kutukKoy(t.x,t.z,t.r,t.l)}),n==="vur"&&Yg()}addEventListener("resize",function(){Bg(),Os(),tf(),cs(),S&&S.hal==="vur"&&hx()});window.CIKIS_GIZLE=function(){return un==="oyun"||un==="garaj"||un==="deneme"||un==="harita"||un==="album"};var wg=0;function fx(n){if(requestAnimationFrame(fx),!window.__DUR){var t=Math.min(.05,(n-wg)/1e3||0);wg=n,Ap(t)}}function Ap(n){if(un==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&un==="oyun";e++)e2(n/t);jl(),un==="oyun"&&op(),s2(n),(rx-=n)<0&&(gt("mesaj").style.opacity=0),Ob(n),Nh(),Q.olc(n),ob()}else if(un==="garaj"){if(ke+=n,Ps.length){var i=Ps.shift();Q.resim(i[0],i[1])}$l()}else un==="harita"?(ke+=n,v2(n)):un==="album"?Ps.length&&(i=Ps.shift(),Q.resim(i[0],i[1]),Ps.length||Q.geriDon()):un==="deneme"?Q.deneme.adim(n)?ex():window.__CIZME||Q.deneme.ciz():un==="menu"&&(ke+=n,Nh())}window.TANK={degis:Jg,fk:Ni,fzT:function(){return Us},pk:function(){return ho},pilot:function(){return fi()?{x:sn.L.bd.p.x,z:sn.L.bd.p.z,on:!!Kh(sn.L.bd.p.x,sn.L.bd.p.z)}:null},tik:Ap,durum:function(){return{ekran:un,oy:S,K:X,VW:Dn,VH:kn,yol:Ve,yan:_n,z:ke,hiz:xi,egim:Fl,yon:ss,kalk:Qi,tus:Di,joy:Xi,kum:pn.kum,rz:S?S.rz*Wh:0}},yer:function(n){return Q.ekran(n.x,n.y,n.z)},istenen:Ki,duvarda:qh,TOP:Yi,YC:Gh,yonu:function(){var n=tc();return{x:Wn.x,y:Wn.y,z:Wn.z,dx:n.x,dy:n.y,dz:n.z}},basla:Lh,gorevMi:Xh,yollar:np,gorev:function(n,t,e){var i=np(n)[t];Lh(n,{ar:i.ar,zor:i.zor,D:i.D,kit:e})},alan:Fr,birles:os,para:Ls,S:Q,yukle:function(n){X=os(Gl(),n),Fs()}};En=X.bol;Bg();ai("menu");Fs();mp(uo(En),En,60);Q.hazirla(function(){Ap(0),gt("hazir").remove(),requestAnimationFrame(fx)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
