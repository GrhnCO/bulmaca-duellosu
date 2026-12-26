(()=>{var Id=0,Eu=1,Pd=2;var rr=1,Ld=2,ia=3,ks=0,Tn=1,li=2,ar=0,sa=1,Tu=2,Au=3,wu=4,Dd=5;var or=100,Nd=101,Ud=102,Fd=103,kd=104,Od=200,Bd=201,zd=202,Gd=203,Ru=204,Cu=205,Hd=206,Vd=207,Wd=208,Xd=209,Yd=210,qd=211,Zd=212,Kd=213,Jd=214,Nl=0,Ul=1,Fl=2,Or=3,kl=4,Ol=5,Bl=6,zl=7,mc=0,$d=1,jd=2,$i=0,Iu=1,Pu=2,Lu=3,_o=4,Du=5,Nu=6,Uu=7;var Fu=300,lr=301,ra=302,gc=303,xc=304,Br=1e3,Yi=1001,Gl=1002,Dn=1003,Qd=1004;var yo=1005;var Gn=1006,_c=1007;var _s=1008;var qn=1009,ku=1010,Ou=1011,aa=1012,yc=1013,Ui=1014,yi=1015,Fi=1016,vc=1017,Mc=1018,cr=1020,Bu=35902,zu=35899,Gu=1021,Hu=1022,ki=1023,ds=1026,ys=1027,Sc=1028,bc=1029,Os=1030,Ec=1031;var Tc=1033,vo=33776,Mo=33777,So=33778,bo=33779,Ac=35840,wc=35841,Rc=35842,Cc=35843,Ic=36196,Pc=37492,Lc=37496,Dc=37488,Nc=37489,Eo=37490,Uc=37491,Fc=37808,kc=37809,Oc=37810,Bc=37811,zc=37812,Gc=37813,Hc=37814,Vc=37815,Wc=37816,Xc=37817,Yc=37818,qc=37819,Zc=37820,Kc=37821,Jc=36492,$c=36494,jc=36495,Qc=36283,th=36284,To=36285,eh=36286;var Oa=2300,Hl=2301,Ll=2302,hu=2303,uu=2400,fu=2401,du=2402;var tp=3200;var Ao=0,ep=1,vs="",Un="srgb",Ba="srgb-linear",za="linear",Ke="srgb";var Dl=7680;var np=519,ip=512,sp=513,rp=514,Vu=515,ap=516,op=517,Wu=518,Xu=519,Yu=35044;var qu="300 es",mi=2e3,zr=2001;function Zm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Km(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lp(){let n=Ga("canvas");return n.style.display="block",n}var Yf={},Gr=null;function Ha(...n){let t="THREE."+n.shift();Gr?Gr("log",t,...n):console.log(t,...n)}function cp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function de(...n){n=cp(n);let t="THREE."+n.shift();if(Gr)Gr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=cp(n);let t="THREE."+n.shift();if(Gr)Gr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ua(...n){let t=n.join(" ");t in Yf||(Yf[t]=!0,de(...n))}function hp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var up={[Nl]:Nl,[Fl]:Bl,[kl]:kl,[Or]:Ol,[Ul]:Ul,[Bl]:Fl,[zl]:zl,[Ol]:Or},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oh=Math.PI/180,Vl=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function Jm(n,t){return(n%t+t)%t}function Bh(n,t,e){return(1-e)*n+e*t}function fp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dp(n,t){if(t.constructor===Float32Array)return n;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function pp(n,t){if(t.constructor===Float32Array)return n;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Qu=class Qu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qu.prototype.isVector2=!0;var vt=Qu,gi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*_;m<0&&(f=-f,u=-u,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tf=class tf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tf.prototype.isVector3=!0;var B=tf,zh=new B,qf=new gi,ef=class ef{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],T=s[4],S=s[7],R=s[2],E=s[5],x=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*m+o*T+l*E,r[6]=a*p+o*S+l*x,r[1]=c*_+h*v+d*R,r[4]=c*m+h*T+d*E,r[7]=c*p+h*S+d*x,r[2]=f*_+u*v+g*R,r[5]=f*m+u*T+g*E,r[8]=f*p+u*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=e*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(t,e)),this}rotate(t){return Ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-t)),this}translate(t,e){return Ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ef.prototype.isMatrix3=!0;var ye=ef,Gh=new ye,Zf=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let n={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ba]:{primaries:t,whitePoint:i,transfer:za,toXYZ:Zf,fromXYZ:Kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:i,transfer:Ke,toXYZ:Zf,fromXYZ:Kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var Be=$m();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yr,Wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yr===void 0&&(yr=Ga("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=yr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jm=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hh(s[a].image)):r.push(Hh(s[a]))}else r=Hh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var Qm=0,Vh=new B,Hn=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yi,s=Yi,r=Gn,a=_s,o=ki,l=qn,c=n.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Bs(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Fu;Hn.DEFAULT_ANISOTROPY=1;var nf=class nf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(u+1)/2,R=(p+1)/2,E=(h+f)/4,x=(d+_)/4,M=(g+m)/4;return T>S&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=x/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=M/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=M/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(De(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nf.prototype.isVector4=!0;var an=nf,Xl=class extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Xl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Va=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pc=class pc{constructor(t,e,i,s,r,a,o,l,c,h,d,f,u,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f+_*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f-_*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t0,t,e0)}lookAt(t,e,i){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ts.crossVectors(i,ni),Ts.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ts.crossVectors(i,ni)),Ts.normalize(),sl.crossVectors(ni,Ts),s[0]=Ts.x,s[4]=sl.x,s[8]=ni.x,s[1]=Ts.y,s[5]=sl.y,s[9]=ni.y,s[2]=Ts.z,s[6]=sl.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],T=i[7],S=i[11],R=i[15],E=s[0],x=s[4],M=s[8],F=s[12],L=s[1],O=s[5],H=s[9],j=s[13],N=s[2],K=s[6],it=s[10],$=s[14],pt=s[3],Q=s[7],lt=s[11],ot=s[15];return r[0]=a*E+o*L+l*N+c*pt,r[4]=a*x+o*O+l*K+c*Q,r[8]=a*M+o*H+l*it+c*lt,r[12]=a*F+o*j+l*$+c*ot,r[1]=h*E+d*L+f*N+u*pt,r[5]=h*x+d*O+f*K+u*Q,r[9]=h*M+d*H+f*it+u*lt,r[13]=h*F+d*j+f*$+u*ot,r[2]=g*E+_*L+m*N+p*pt,r[6]=g*x+_*O+m*K+p*Q,r[10]=g*M+_*H+m*it+p*lt,r[14]=g*F+_*j+m*$+p*ot,r[3]=v*E+T*L+S*N+R*pt,r[7]=v*x+T*O+S*K+R*Q,r[11]=v*M+T*H+S*it+R*lt,r[15]=v*F+T*j+S*$+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15],v=l*u-c*f,T=o*u-c*d,S=o*f-l*d,R=a*u-c*h,E=a*f-l*h,x=a*d-o*h;return e*(_*v-m*T+p*S)-i*(g*v-m*R+p*E)+s*(g*T-_*R+p*x)-r*(g*S-_*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=e*o-i*a,T=e*l-s*a,S=e*c-r*a,R=i*l-s*o,E=i*c-r*o,x=s*c-r*l,M=h*_-d*g,F=h*m-f*g,L=h*p-u*g,O=d*m-f*_,H=d*p-u*_,j=f*p-u*m,N=v*j-T*H+S*O+R*L-E*F+x*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/N;return t[0]=(o*j-l*H+c*O)*K,t[1]=(s*H-i*j-r*O)*K,t[2]=(_*x-m*E+p*R)*K,t[3]=(f*E-d*x-u*R)*K,t[4]=(l*L-a*j-c*F)*K,t[5]=(e*j-s*L+r*F)*K,t[6]=(m*S-g*x-p*T)*K,t[7]=(h*x-f*S+u*T)*K,t[8]=(a*H-o*L+c*M)*K,t[9]=(i*L-e*H-r*M)*K,t[10]=(g*E-_*S+p*v)*K,t[11]=(d*S-h*E-u*v)*K,t[12]=(o*F-a*O-l*M)*K,t[13]=(e*O-i*F+s*M)*K,t[14]=(_*T-g*R-m*v)*K,t[15]=(h*R-d*T+f*v)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,_=a*h,m=a*d,p=o*d,v=l*c,T=l*h,S=l*d,R=i.x,E=i.y,x=i.z;return s[0]=(1-(_+p))*R,s[1]=(u+S)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(u-S)*E,s[5]=(1-(f+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+T)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ci.copy(this);let c=1/a,h=1/o,d=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=d,Ci.elements[9]*=d,Ci.elements[10]*=d,e.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=mi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===mi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===zr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=mi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===mi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===zr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};pc.prototype.isMatrix4=!0;var Ye=pc,vr=new B,Ci=new Ye,t0=new B(0,0,0),e0=new B(1,1,1),Ts=new B,sl=new B,ni=new B,Jf=new Ye,$f=new gi,Zi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n0=0,jf=new B,Mr=new gi,rs=new Ye,rl=new B,Ta=new B,i0=new B,s0=new gi,Qf=new B(1,0,0),td=new B(0,1,0),ed=new B(0,0,1),nd={type:"added"},r0={type:"removed"},Sr={type:"childadded",child:null},Wh={type:"childremoved",child:null},fn=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Zi,i=new gi,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ye}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Qf,t)}rotateY(t){return this.rotateOnAxis(td,t)}rotateZ(t){return this.rotateOnAxis(ed,t)}translateOnAxis(t,e){return jf.copy(t).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qf,t)}translateY(t){return this.translateOnAxis(td,t)}translateZ(t){return this.translateOnAxis(ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rl.copy(t):rl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Ta,rl,this.up):rs.lookAt(rl,Ta,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(rs),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r0),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,s0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new B(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},al={h:0,s:0,l:0};function Xh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=i,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Be.workingColorSpace){if(t=Jm(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xh(a,r,t+1/3),this.g=Xh(a,r,t),this.b=Xh(a,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function i(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let i=mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return Be.workingToColorSpace(On.copy(this),t),Math.round(De(On.r*255,0,255))*65536+Math.round(De(On.g*255,0,255))*256+Math.round(De(On.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Un){Be.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(al);let i=Bh(As.h,al.h,e),s=Bh(As.s,al.s,e),r=Bh(As.l,al.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new re;re.NAMES=mp;var Xr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new B,as=new B,Yh=new B,os=new B,br=new B,Er=new B,id=new B,qh=new B,Zh=new B,Kh=new B,Jh=new an,$h=new an,jh=new an,hs=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),as.subVectors(i,e),Yh.subVectors(t,e);let a=Ii.dot(Ii),o=Ii.dot(as),l=Ii.dot(Yh),c=as.dot(as),h=as.dot(Yh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Jh.setScalar(0),$h.setScalar(0),jh.setScalar(0),Jh.fromBufferAttribute(t,e),$h.fromBufferAttribute(t,i),jh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jh,r.x),a.addScaledVector($h,r.y),a.addScaledVector(jh,r.z),a}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),as.subVectors(t,e),Ii.cross(as).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ii.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,i),Er.subVectors(r,i),qh.subVectors(t,i);let l=br.dot(qh),c=Er.dot(qh);if(l<=0&&c<=0)return e.copy(i);Zh.subVectors(t,s);let h=br.dot(Zh),d=Er.dot(Zh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(br,a);Kh.subVectors(t,r);let u=br.dot(Kh),g=Er.dot(Kh);if(g>=0&&u<=g)return e.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Er,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return id.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(id,o);let p=1/(m+_+f);return a=_*p,o=f*p,e.copy(i).addScaledVector(br,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),ll.subVectors(this.max,Aa),Tr.subVectors(t.a,Aa),Ar.subVectors(t.b,Aa),wr.subVectors(t.c,Aa),ws.subVectors(Ar,Tr),Rs.subVectors(wr,Ar),$s.subVectors(Tr,wr);let e=[0,-ws.z,ws.y,0,-Rs.z,Rs.y,0,-$s.z,$s.y,ws.z,0,-ws.x,Rs.z,0,-Rs.x,$s.z,0,-$s.x,-ws.y,ws.x,0,-Rs.y,Rs.x,0,-$s.y,$s.x,0];return!Qh(e,Tr,Ar,wr,ll)||(e=[1,0,0,0,1,0,0,0,1],!Qh(e,Tr,Ar,wr,ll))?!1:(cl.crossVectors(ws,Rs),e=[cl.x,cl.y,cl.z],Qh(e,Tr,Ar,wr,ll))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new B,new B,new B,new B,new B,new B,new B,new B],Pi=new B,ol=new Yn,Tr=new B,Ar=new B,wr=new B,ws=new B,Rs=new B,$s=new B,Aa=new B,ll=new B,cl=new B,js=new B;function Qh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){js.fromArray(n,r);let o=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),h=i.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new B,hl=new vt,o0=0,vn=class extends qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)hl.fromBufferAttribute(this,e),hl.applyMatrix3(t),this.setXY(e,hl.x,hl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pp(t,this.array)}};var Wa=class extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xa=class extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}},l0=new Yn,wa=new B,tu=new B,ps=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):l0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);let e=wa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(tu)),this.expandByPoint(wa.copy(t.center).sub(tu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},c0=0,pi=new Ye,eu=new fn,Rr=new B,ii=new Yn,Ra=new Yn,Pn=new B,tn=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zm(t)?Xa:Wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return eu.lookAt(t),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Pn.addVectors(ii.min,Ra.min),ii.expandByPoint(Pn),Pn.addVectors(ii.max,Ra.max),ii.expandByPoint(Pn)):(ii.expandByPoint(Ra.min),ii.expandByPoint(Ra.max))}ii.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pn.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(t,c),Pn.add(Rr)),s=Math.max(s,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new B,l[F]=new B;let h=new B,d=new B,f=new B,u=new vt,g=new vt,_=new vt,m=new B,p=new B;function v(F,L,O){c[F]=c[L]=c[O]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,O),u.fromBufferAttribute(r,F),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,O),d.sub(h),f.sub(h),g.sub(u),_.sub(u);let H=1/(g.x*_.y-_.x*g.y);isFinite(H)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(H),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(H),o[F].add(m),o[L].add(m),o[O].add(m),l[F].add(p),l[L].add(p),l[O].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,L=T.length;F<L;++F){let O=T[F],H=O.start,j=O.count;for(let N=H,K=H+j;N<K;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new B,R=new B,E=new B,x=new B;function M(F){E.fromBufferAttribute(s,F),x.copy(E);let L=o[F];S.copy(L),S.sub(E.multiplyScalar(E.dot(L))).normalize(),R.crossVectors(x,L);let H=R.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,H)}for(let F=0,L=i.count;F<L;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new vn(f,h,d)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yu,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function sd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var zn=new B,Yr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?nh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pp(t,this.data.array)}},nu=new B,h0=new B,u0=new ye,Li=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nu.subVectors(i,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||u0.getNormalMatrix(t),s=this.coplanarPoint(nu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},f0=0,Di=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=sa,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Cu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qr=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cr,Ca=new B,Ir=new B,Pr=new B,Lr=new vt,Ia=new vt,gp=new Ye,ul=new B,Pa=new B,fl=new B,rd=new vt,iu=new vt,ad=new vt,qa=class extends fn{constructor(t=new qr){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new tn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ya(e,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Yr(i,3,0,!1)),Cr.setAttribute("uv",new Yr(i,2,3,!1))}this.geometry=Cr,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),gp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;dl(ul.set(-.5,-.5,0),Pr,a,Ir,s,r),dl(Pa.set(.5,-.5,0),Pr,a,Ir,s,r),dl(fl.set(.5,.5,0),Pr,a,Ir,s,r),rd.set(0,0),iu.set(1,0),ad.set(1,1);let o=t.ray.intersectTriangle(ul,Pa,fl,!1,Ca);if(o===null&&(dl(Pa.set(-.5,.5,0),Pr,a,Ir,s,r),iu.set(0,1),o=t.ray.intersectTriangle(ul,fl,Pa,!1,Ca),o===null))return;let l=t.ray.origin.distanceTo(Ca);l<t.near||l>t.far||e.push({distance:l,point:Ca.clone(),uv:hs.getInterpolation(Ca,ul,Pa,fl,rd,iu,ad,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function dl(n,t,e,i,s,r){Lr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ia.x=r*Lr.x-s*Lr.y,Ia.y=s*Lr.x+r*Lr.y):Ia.copy(Lr),n.copy(t),n.x+=Ia.x,n.y+=Ia.y,n.applyMatrix4(gp)}var cs=new B,su=new B,pl=new B,ml=new B,Zr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){su.copy(t).add(e).multiplyScalar(.5),pl.copy(e).sub(t).normalize(),ml.copy(this.origin).sub(su);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pl),o=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(su).addScaledVector(pl,f),u}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,_=e.y-a.y,m=e.z-a.z,p=i.x-a.x,v=i.y-a.y,T=i.z-a.z,S=Math.abs(l),R=Math.abs(c),E=Math.abs(h),x,M,F,L,O,H,j,N,K,it,$,pt;if(S>=R&&S>=E?(F=l,H=d,K=g,pt=p,l>=0?(x=c,M=h,L=f,O=u,j=_,N=m,it=v,$=T):(x=h,M=c,L=u,O=f,j=m,N=_,it=T,$=v)):R>=E?(F=c,H=f,K=_,pt=v,c>=0?(x=h,M=l,L=u,O=d,j=m,N=g,it=T,$=p):(x=l,M=h,L=d,O=u,j=g,N=m,it=p,$=T)):(F=h,H=u,K=m,pt=T,h>=0?(x=l,M=c,L=d,O=f,j=g,N=_,it=p,$=v):(x=c,M=l,L=f,O=d,j=_,N=g,it=v,$=p)),F===0)return null;let Q=x/F,lt=M/F,ot=1/F,Ht=L-Q*H,Gt=O-lt*H,W=j-Q*K,Et=N-lt*K,Lt=it-Q*pt,ee=$-lt*pt,kt=Lt*Et-ee*W,At=Ht*ee-Gt*Lt,Fe=W*Gt-Et*Ht;if(s){if(kt<0||At<0||Fe<0)return null}else if((kt<0||At<0||Fe<0)&&(kt>0||At>0||Fe>0))return null;let ae=kt+At+Fe;if(ae===0)return null;let me=ot*(kt*H+At*K+Fe*pt);return(ae>0?me<0:me>0)?null:this.at(me/ae,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new Ye,Qs=new Zr,gl=new ps,ld=new B,xl=new B,_l=new B,yl=new B,ru=new B,vl=new B,cd=new B,Ml=new B,Se=class extends fn{constructor(t=new tn,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){vl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ru.fromBufferAttribute(d,t),a?vl.addScaledVector(ru,h):vl.addScaledVector(ru.sub(e),h))}e.add(vl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(gl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(gl,ld)===null||Qs.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(od.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(od),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=v,R=T;S<R;S+=3){let E=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);s=Sl(this,p,t,i,c,h,d,E,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=Sl(this,a,t,i,c,h,d,v,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=v,R=T;S<R;S+=3){let E=S,x=S+1,M=S+2;s=Sl(this,p,t,i,c,h,d,E,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){let v=m,T=m+1,S=m+2;s=Sl(this,a,t,i,c,h,d,v,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function d0(n,t,e,i,s,r,a,o){let l;if(t.side===Tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ks,o),l===null)return null;Ml.copy(o),Ml.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ml);return c<e.near||c>e.far?null:{distance:c,point:Ml.clone(),object:n}}function Sl(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,xl),n.getVertexPosition(l,_l),n.getVertexPosition(c,yl);let h=d0(n,t,e,i,xl,_l,yl,cd);if(h){let d=new B;hs.getBarycoord(cd,xl,_l,yl,d),s&&(h.uv=hs.getInterpolatedAttribute(s,o,l,c,d,new vt)),r&&(h.uv1=hs.getInterpolatedAttribute(r,o,l,c,d,new vt)),a&&(h.normal=hs.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};hs.getNormal(xl,_l,yl,f.normal),h.face=f,h.barycoord=d}return h}var Za=class extends Hn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Dn,h=Dn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends vn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new Ye,hd=new Ye,bl=[],ud=new Yn,p0=new Ye,La=new Se,Da=new ps,Ni=class extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),ud.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Da.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),t.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),hd.multiplyMatrices(i,Dr),La.matrixWorld=hd,La.raycast(t,bl);for(let a=0,o=bl.length;a<o;a++){let l=bl[a];l.instanceId=r,l.object=this,e.push(l)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(s*this.count),s,this.count,Sc,yi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tr=new ps,m0=new vt(.5,.5),El=new B,Ps=class{constructor(t=new Li,e=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,u-h,p-g,R-v).normalize(),s[1].setComponents(c+a,u+h,p+g,R+v).normalize(),s[2].setComponents(c+o,u+d,p+_,R+T).normalize(),s[3].setComponents(c-o,u-d,p-_,R-T).normalize(),i)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,u-f,p-m,R-S).normalize();else if(s[4].setComponents(c-l,u-f,p-m,R-S).normalize(),e===mi)s[5].setComponents(c+l,u+f,p+m,R+S).normalize();else if(e===zr)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=m0.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(El.x=s.normal.x>0?t.max.x:t.min.x,El.y=s.normal.y>0?t.max.y:t.min.y,El.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new Ye,ql=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Jr=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dd=new Ye,pu=new Zr,Tl=new ps,Al=new B,Ka=class extends fn{constructor(t=new tn,e=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;dd.copy(s).invert(),pu.copy(t.ray).applyMatrix4(dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,_=u;g<_;g++){let m=c.getX(g);Al.fromBufferAttribute(d,m),pd(Al,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,_=u;g<_;g++)Al.fromBufferAttribute(d,g),pd(Al,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pd(n,t,e,i,s,r,a){let o=pu.distanceSqToPoint(n);if(o<e){let l=new B;pu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ja=class extends Hn{constructor(t=[],e=lr,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},er=class extends Hn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends Hn{constructor(t,e,i=Ui,s,r,a,o=Dn,l=Dn,c,h=ds,d=1){if(h!==ds&&h!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$a=class extends ms{constructor(t,e=Ui,i=lr,s,r,a=Dn,o=Dn,l,c=ds){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ja=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class n extends tn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(d,2));function g(_,m,p,v,T,S,R,E,x,M,F){let L=S/x,O=R/M,H=S/2,j=R/2,N=E/2,K=x+1,it=M+1,$=0,pt=0,Q=new B;for(let lt=0;lt<it;lt++){let ot=lt*O-j;for(let Ht=0;Ht<K;Ht++){let Gt=Ht*L-H;Q[_]=Gt*v,Q[m]=ot*T,Q[p]=N,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Ht/x),d.push(1-lt/M),$+=1}}for(let lt=0;lt<M;lt++)for(let ot=0;ot<x;ot++){let Ht=f+ot+K*lt,Gt=f+ot+K*(lt+1),W=f+(ot+1)+K*(lt+1),Et=f+(ot+1)+K*lt;l.push(Ht,Gt,Et),l.push(Gt,W,Et),pt+=6}o.addGroup(u,pt,F),u+=pt,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ls=class n extends tn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,g=i*2+r,_=s+1,m=new B,p=new B;for(let v=0;v<=g;v++){let T=0,S=0,R=0,E=0;if(v<=i){let F=v/i,L=F*Math.PI/2;S=-h-t*Math.cos(L),R=t*Math.sin(L),E=-t*Math.cos(L),T=F*d}else if(v<=i+r){let F=(v-i)/r;S=-h+F*e,R=t,E=0,T=d+F*f}else{let F=(v-i-r)/i,L=F*Math.PI/2;S=h+t*Math.sin(L),R=t*Math.cos(L),E=t*Math.sin(L),T=d+f+F*d}let x=Math.max(0,Math.min(1,T/u)),M=0;v===0?M=.5/s:v===g&&(M=-.5/s);for(let F=0;F<=s;F++){let L=F/s,O=L*Math.PI*2,H=Math.sin(O),j=Math.cos(O);p.x=-R*j,p.y=S,p.z=R*H,o.push(p.x,p.y,p.z),m.set(-R*j,E,R*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(L+M,x)}if(v>0){let F=(v-1)*_;for(let L=0;L<s;L++){let O=F+L,H=F+L+1,j=v*_+L,N=v*_+L+1;a.push(O,H,j),a.push(H,N,j)}}}this.setIndex(a),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ds=class n extends tn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class n extends tn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,_=[],m=i/2,p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(u,2));function v(){let S=new B,R=new B,E=0,x=(e-t)/i;for(let M=0;M<=r;M++){let F=[],L=M/r,O=L*(e-t)+t;for(let H=0;H<=s;H++){let j=H/s,N=j*l+o,K=Math.sin(N),it=Math.cos(N);R.x=O*K,R.y=-L*i+m,R.z=O*it,d.push(R.x,R.y,R.z),S.set(K,x,it).normalize(),f.push(S.x,S.y,S.z),u.push(j,1-L),F.push(g++)}_.push(F)}for(let M=0;M<s;M++)for(let F=0;F<r;F++){let L=_[F][M],O=_[F+1][M],H=_[F+1][M+1],j=_[F][M+1];(t>0||F!==0)&&(h.push(L,O,j),E+=3),(e>0||F!==r-1)&&(h.push(O,H,j),E+=3)}c.addGroup(p,E,0),p+=E}function T(S){let R=g,E=new vt,x=new B,M=0,F=S===!0?t:e,L=S===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*L,0),f.push(0,L,0),u.push(.5,.5),g++;let O=g;for(let H=0;H<=s;H++){let N=H/s*l+o,K=Math.cos(N),it=Math.sin(N);x.x=F*it,x.y=m*L,x.z=F*K,d.push(x.x,x.y,x.z),f.push(0,L,0),E.x=K*.5+.5,E.y=it*.5*L+.5,u.push(E.x,E.y),g++}for(let H=0;H<s;H++){let j=R+H,N=O+H;S===!0?h.push(N,N+1,j):h.push(N+1,N,j),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},En=class n extends bn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class n extends tn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new B,S=new B,R=new B;for(let E=0;E<e.length;E+=3)u(e[E+0],T),u(e[E+1],S),u(e[E+2],R),l(T,S,R,v)}function l(v,T,S,R){let E=R+1,x=[];for(let M=0;M<=E;M++){x[M]=[];let F=v.clone().lerp(S,M/E),L=T.clone().lerp(S,M/E),O=E-M;for(let H=0;H<=O;H++)H===0&&M===E?x[M][H]=F:x[M][H]=F.clone().lerp(L,H/O)}for(let M=0;M<E;M++)for(let F=0;F<2*(E-M)-1;F++){let L=Math.floor(F/2);F%2===0?(f(x[M][L+1]),f(x[M+1][L]),f(x[M][L])):(f(x[M][L+1]),f(x[M+1][L+1]),f(x[M+1][L]))}}function c(v){let T=new B;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(v),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let v=new B;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let S=m(v)/2/Math.PI+.5,R=p(v)/Math.PI+.5;a.push(S,1-R)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let T=a[v+0],S=a[v+2],R=a[v+4],E=Math.max(T,S,R),x=Math.min(T,S,R);E>.9&&x<.1&&(T<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,T){let S=v*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function g(){let v=new B,T=new B,S=new B,R=new B,E=new vt,x=new vt,M=new vt;for(let F=0,L=0;F<r.length;F+=9,L+=6){v.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),S.set(r[F+6],r[F+7],r[F+8]),E.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),M.set(a[L+4],a[L+5]),R.copy(v).add(T).add(S).divideScalar(3);let O=m(R);_(E,L+0,v,O),_(x,L+2,T,O),_(M,L+4,S,O)}}function _(v,T,S,R){R<0&&v.x===1&&(a[T]=v.x-1),S.x===0&&S.z===0&&(a[T]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},nr=class n extends Qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new Ye;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(De(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(De(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends ri{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zl=class extends $r{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var md=new B,gd=new B,au=new Zu,ou=new Zu,lu=new Zu,Kl=class extends ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(gd.subVectors(s[0],s[1]).add(s[0]),c=gd);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(md.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=md),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),au.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,m),ou.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,m),lu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(au.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ou.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),lu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(au.calc(l),ou.calc(l),lu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function g0(n,t){let e=1-n;return e*e*t}function x0(n,t){return 2*(1-n)*n*t}function _0(n,t){return n*n*t}function Fa(n,t,e,i){return g0(n,t)+x0(n,e)+_0(n,i)}function y0(n,t){let e=1-n;return e*e*e*t}function v0(n,t){let e=1-n;return 3*e*e*n*t}function M0(n,t){return 3*(1-n)*n*n*t}function S0(n,t){return n*n*n*t}function ka(n,t,e,i,s){return y0(n,t)+v0(n,e)+M0(n,i)+S0(n,s)}var to=class extends ri{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends ri{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y),ka(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends ri{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends ri{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends ri{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Fa(t,s.x,r.x,a.x),Fa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends ri{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Fa(t,s.x,r.x,a.x),Fa(t,s.y,r.y,a.y),Fa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(xd(o,l.x,c.x,h.x,d.x),xd(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},mu=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:Kl,CubicBezierCurve:to,CubicBezierCurve3:Jl,EllipseCurve:$r,LineCurve:eo,LineCurve3:$l,QuadraticBezierCurve:no,QuadraticBezierCurve3:jl,SplineCurve:io}),Ql=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new mu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},so=class extends Ql{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new eo(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new no(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new to(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new io(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new $r(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gs=class extends so{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new so().fromJSON(s))}return this}};function b0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=R0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<s;f+=e){let u=n[f],g=n[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ro(r,a,e,o,l,c,0),a}function xp(n,t,e,i,s){let r;if(s===B0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=_d(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=_d(a/i|0,n[a],n[a+1],r);return r&&jr(r,r.next)&&(oo(r),r=r.next),r}function ir(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jr(e,e.next)||un(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ro(n,t,e,i,s,r,a){if(!n)return;!a&&r&&D0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?T0(n,i,s,r):E0(n)){t.push(l.i,n.i,c.i),oo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=A0(ir(n),t),ro(n,t,e,i,s,r,2)):a===2&&w0(n,t,e,i,s,r):ro(ir(n),t,e,i,s,r,1);break}}}function E0(n){let t=n.prev,e=n,i=n.next;if(un(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Na(s,o,r,l,a,c,g.x,g.y)&&un(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function T0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(un(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),g=Math.min(h,d,f),_=Math.max(o,l,c),m=Math.max(h,d,f),p=gu(u,g,t,e,i),v=gu(_,m,t,e,i),T=n.prevZ,S=n.nextZ;for(;T&&T.z>=p&&S&&S.z<=v;){if(T.x>=u&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Na(o,h,l,d,c,f,T.x,T.y)&&un(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=u&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Na(o,h,l,d,c,f,S.x,S.y)&&un(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=p;){if(T.x>=u&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Na(o,h,l,d,c,f,T.x,T.y)&&un(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Na(o,h,l,d,c,f,S.x,S.y)&&un(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function A0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!jr(i,s)&&yp(i,e,e.next,s)&&ao(i,s)&&ao(s,i)&&(t.push(i.i,e.i,s.i),oo(e),oo(e.next),e=n=s),e=e.next}while(e!==n);return ir(e)}function w0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&F0(a,o)){let l=vp(a,o);a=ir(a,a.next),l=ir(l,l.next),ro(a,t,e,i,s,r,0),ro(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function R0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=xp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(U0(c))}s.sort(C0);for(let r=0;r<s.length;r++)e=I0(s[r],e);return e}function C0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function I0(n,t){let e=P0(n,t);if(!e)return t;let i=vp(e,n);return ir(i,i.next),ir(e,e.next)}function P0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(jr(n,e))return e;do{if(jr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&_p(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);ao(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&L0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function L0(n,t){return un(n.prev,n,t.prev)<0&&un(t.next,n,n.next)<0}function D0(n,t,e,i){let s=n;do s.z===0&&(s.z=gu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,N0(s)}function N0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function gu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function U0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function _p(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Na(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&_p(n,t,e,i,s,r,a,o)}function F0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!k0(n,t)&&(ao(n,t)&&ao(t,n)&&O0(n,t)&&(un(n.prev,n,t.prev)||un(n,t.prev,t))||jr(n,t)&&un(n.prev,n,n.next)>0&&un(t.prev,t,t.next)>0)}function un(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jr(n,t){return n.x===t.x&&n.y===t.y}function yp(n,t,e,i){let s=Rl(un(n,t,e)),r=Rl(un(n,t,i)),a=Rl(un(e,i,n)),o=Rl(un(e,i,t));return!!(s!==r&&a!==o||s===0&&wl(n,e,t)||r===0&&wl(n,i,t)||a===0&&wl(e,n,i)||o===0&&wl(e,t,i))}function wl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Rl(n){return n>0?1:n<0?-1:0}function k0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ao(n,t){return un(n.prev,n,n.next)<0?un(n,t,n.next)>=0&&un(n,n.prev,t)>=0:un(n,t,n.prev)<0||un(n,n.next,t)<0}function O0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vp(n,t){let e=xu(n.i,n.x,n.y),i=xu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _d(n,t,e,i){let s=xu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var _u=class{static triangulate(t,e,i=2){return b0(t,e,i)}},us=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];yd(t),vd(i,t);let a=t.length;e.forEach(yd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,vd(i,e[l]);let o=_u.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function vd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var sr=class n extends tn{constructor(t=new gs([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:z0,T,S=!1,R,E,x,M;if(p){T=p.getSpacedPoints(h),S=!0,f=!1;let rt=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,rt),E=new B,x=new B,M=new B}f||(m=0,u=0,g=0,_=0);let F=o.extractPoints(c),L=F.shape,O=F.holes;if(!us.isClockWise(L)){L=L.reverse();for(let rt=0,yt=O.length;rt<yt;rt++){let nt=O[rt];us.isClockWise(nt)&&(O[rt]=nt.reverse())}}function j(rt){let nt=10000000000000001e-36,Mt=rt[0];for(let xt=1;xt<=rt.length;xt++){let qt=xt%rt.length,Zt=rt[qt],ie=Zt.x-Mt.x,ce=Zt.y-Mt.y,xe=ie*ie+ce*ce,G=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Mt.x),Math.abs(Mt.y)),rn=nt*G*G;if(xe<=rn){rt.splice(qt,1),xt--;continue}Mt=Zt}}j(L),O.forEach(j);let N=O.length,K=L;for(let rt=0;rt<N;rt++){let yt=O[rt];L=L.concat(yt)}function it(rt,yt,nt){return yt||fe("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(yt,nt)}let $=L.length;function pt(rt,yt,nt){let Mt,xt,qt,Zt=rt.x-yt.x,ie=rt.y-yt.y,ce=nt.x-rt.x,xe=nt.y-rt.y,G=Zt*Zt+ie*ie,rn=Zt*xe-ie*ce;if(Math.abs(rn)>Number.EPSILON){let Te=Math.sqrt(G),Ze=Math.sqrt(ce*ce+xe*xe),wt=yt.x-ie/Te,X=yt.y+Zt/Te,ht=nt.x-xe/Ze,jt=nt.y+ce/Ze,C=((ht-wt)*xe-(jt-X)*ce)/(Zt*xe-ie*ce);Mt=wt+Zt*C-rt.x,xt=X+ie*C-rt.y;let b=Mt*Mt+xt*xt;if(b<=2)return new vt(Mt,xt);qt=Math.sqrt(b/2)}else{let Te=!1;Zt>Number.EPSILON?ce>Number.EPSILON&&(Te=!0):Zt<-Number.EPSILON?ce<-Number.EPSILON&&(Te=!0):Math.sign(ie)===Math.sign(xe)&&(Te=!0),Te?(Mt=-ie,xt=Zt,qt=Math.sqrt(G)):(Mt=Zt,xt=ie,qt=Math.sqrt(G/2))}return new vt(Mt/qt,xt/qt)}let Q=[];for(let rt=0,yt=K.length,nt=yt-1,Mt=rt+1;rt<yt;rt++,nt++,Mt++)nt===yt&&(nt=0),Mt===yt&&(Mt=0),Q[rt]=pt(K[rt],K[nt],K[Mt]);let lt=[],ot,Ht=Q.concat();for(let rt=0,yt=N;rt<yt;rt++){let nt=O[rt];ot=[];for(let Mt=0,xt=nt.length,qt=xt-1,Zt=Mt+1;Mt<xt;Mt++,qt++,Zt++)qt===xt&&(qt=0),Zt===xt&&(Zt=0),ot[Mt]=pt(nt[Mt],nt[qt],nt[Zt]);lt.push(ot),Ht=Ht.concat(ot)}let Gt;if(m===0)Gt=us.triangulateShape(K,O);else{let rt=[],yt=[];for(let nt=0;nt<m;nt++){let Mt=nt/m,xt=u*Math.cos(Mt*Math.PI/2),qt=g*Math.sin(Mt*Math.PI/2)+_;for(let Zt=0,ie=K.length;Zt<ie;Zt++){let ce=it(K[Zt],Q[Zt],qt);At(ce.x,ce.y,-xt),Mt===0&&rt.push(ce)}for(let Zt=0,ie=N;Zt<ie;Zt++){let ce=O[Zt];ot=lt[Zt];let xe=[];for(let G=0,rn=ce.length;G<rn;G++){let Te=it(ce[G],ot[G],qt);At(Te.x,Te.y,-xt),Mt===0&&xe.push(Te)}Mt===0&&yt.push(xe)}}Gt=us.triangulateShape(rt,yt)}let W=Gt.length,Et=g+_;for(let rt=0;rt<$;rt++){let yt=f?it(L[rt],Ht[rt],Et):L[rt];S?(x.copy(R.normals[0]).multiplyScalar(yt.x),E.copy(R.binormals[0]).multiplyScalar(yt.y),M.copy(T[0]).add(x).add(E),At(M.x,M.y,M.z)):At(yt.x,yt.y,0)}for(let rt=1;rt<=h;rt++)for(let yt=0;yt<$;yt++){let nt=f?it(L[yt],Ht[yt],Et):L[yt];S?(x.copy(R.normals[rt]).multiplyScalar(nt.x),E.copy(R.binormals[rt]).multiplyScalar(nt.y),M.copy(T[rt]).add(x).add(E),At(M.x,M.y,M.z)):At(nt.x,nt.y,d/h*rt)}for(let rt=m-1;rt>=0;rt--){let yt=rt/m,nt=u*Math.cos(yt*Math.PI/2),Mt=g*Math.sin(yt*Math.PI/2)+_;for(let xt=0,qt=K.length;xt<qt;xt++){let Zt=it(K[xt],Q[xt],Mt);At(Zt.x,Zt.y,d+nt)}for(let xt=0,qt=O.length;xt<qt;xt++){let Zt=O[xt];ot=lt[xt];for(let ie=0,ce=Zt.length;ie<ce;ie++){let xe=it(Zt[ie],ot[ie],Mt);S?At(xe.x,xe.y+T[h-1].y,T[h-1].x+nt):At(xe.x,xe.y,d+nt)}}}Lt(),ee();function Lt(){let rt=s.length/3;if(f){let yt=0,nt=$*yt;for(let Mt=0;Mt<W;Mt++){let xt=Gt[Mt];Fe(xt[2]+nt,xt[1]+nt,xt[0]+nt)}yt=h+m*2,nt=$*yt;for(let Mt=0;Mt<W;Mt++){let xt=Gt[Mt];Fe(xt[0]+nt,xt[1]+nt,xt[2]+nt)}}else{for(let yt=0;yt<W;yt++){let nt=Gt[yt];Fe(nt[2],nt[1],nt[0])}for(let yt=0;yt<W;yt++){let nt=Gt[yt];Fe(nt[0]+$*h,nt[1]+$*h,nt[2]+$*h)}}i.addGroup(rt,s.length/3-rt,0)}function ee(){let rt=s.length/3,yt=0;kt(K,yt),yt+=K.length;for(let nt=0,Mt=O.length;nt<Mt;nt++){let xt=O[nt];kt(xt,yt),yt+=xt.length}i.addGroup(rt,s.length/3-rt,1)}function kt(rt,yt){let nt=rt.length;for(;--nt>=0;){let Mt=nt,xt=nt-1;xt<0&&(xt=rt.length-1);for(let qt=0,Zt=h+m*2;qt<Zt;qt++){let ie=$*qt,ce=$*(qt+1),xe=yt+Mt+ie,G=yt+xt+ie,rn=yt+xt+ce,Te=yt+Mt+ce;ae(xe,G,rn,Te)}}}function At(rt,yt,nt){l.push(rt),l.push(yt),l.push(nt)}function Fe(rt,yt,nt){me(rt),me(yt),me(nt);let Mt=s.length/3,xt=v.generateTopUV(i,s,Mt-3,Mt-2,Mt-1);ue(xt[0]),ue(xt[1]),ue(xt[2])}function ae(rt,yt,nt,Mt){me(rt),me(yt),me(Mt),me(yt),me(nt),me(Mt);let xt=s.length/3,qt=v.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);ue(qt[0]),ue(qt[1]),ue(qt[3]),ue(qt[1]),ue(qt[2]),ue(qt[3])}function me(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ue(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return G0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mu[s.type]().fromJSON(s)),new n(i,t.options)}},z0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-d),new vt(f,1-g),new vt(_,1-p)]:[new vt(o,1-l),new vt(h,1-d),new vt(u,1-g),new vt(m,1-p)]}};function G0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var lo=class n extends Qa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},co=class n extends tn{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new B,f=new vt,u=new B,g=new B,_=new B,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let v=0;v<=e;v++){let T=i+v*h*s,S=Math.sin(T),R=Math.cos(T);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*S,d.y=t[E].y,d.z=t[E].x*R,a.push(d.x,d.y,d.z),f.x=v/e,f.y=E/(t.length-1),o.push(f.x,f.y);let x=l[3*E+0]*S,M=l[3*E+1],F=l[3*E+0]*R;c.push(x,M,F)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let S=T+v*t.length,R=S,E=S+t.length,x=S+t.length+1,M=S+1;r.push(R,E,M),r.push(x,M,E)}this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("uv",new Me(o,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Vn=class n extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let T=0;T<c;T++){let S=T*d-r;g.push(S,-v,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let T=v+c*p,S=v+c*(p+1),R=v+1+c*(p+1),E=v+1+c*p;u.push(T,S,E),u.push(S,R,E)}this.setIndex(u),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ho=class n extends tn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new B,g=new vt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let v=p+m,T=v,S=v+i+1,R=v+i+2,E=v+1;o.push(T,S,E),o.push(S,R,E)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _i=class n extends tn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,f=new B,u=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],T=p/i,S=a+T*o,R=t*Math.cos(S),E=Math.sqrt(t*t-R*R),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let F=M/e,L=s+F*r;d.x=-E*Math.cos(L),d.y=R,d.z=E*Math.sin(L),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(F+x,1-T),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let T=h[p][v+1],S=h[p][v],R=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&u.push(T,S,E),(p!==i-1||l<Math.PI)&&u.push(S,R,E)}this.setIndex(u),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ki=class n extends tn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new B,u=new B,g=new B;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let v=p/s*r;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(p,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Md(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Bn(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function Md(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function H0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ku(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var Mp={clone:hr,merge:Bn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new an().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tc=class extends Ji{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xs=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ai=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ec=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Cl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ic=class extends Ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fu:r=t,o=2*e-i;break;case du:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:a=t,l=2*i-e;break;case du:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,T=(-1-u)*m+(1.5+u)*_+.5*g,S=u*m-u*_;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+v*a[c+R]+T*a[l+R]+S*a[d+R];return r}},sc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},rc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends Ns{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=u*f+g*2,v=d[p],T=d[p+1],S=t*f+g*2,R=h[S],E=h[S+1],x=Y0(i,e,v,R,s);r[g]=Sp(x,_,T,E,m)}return r}};function Sp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function X0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Y0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Sp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=X0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Cl(t.settings)&&(i.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Ll:e=this.InterpolantFactoryMethodSmooth;break;case hu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return de("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Cl(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Cl(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){fe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Km(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Hl;var Us=class extends oi{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Oa;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="color";var lc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};lc.prototype.ValueTypeName="number";var cc=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},uo=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends oi{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Oa;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends oi{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="vector";var uc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new uc,fc=class{constructor(t){this.manager=t!==void 0?t:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ta=class extends Qr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cu=new Ye,Ed=new B,Td=new B,fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),Td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Td),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Il=new B,Pl=new gi,Xi=new B,po=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Il,Pl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Pl,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Il,Pl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Pl,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new B,Ad=new vt,wd=new vt,Ln=class extends po{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,wd),e.subVectors(wd,Ad)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yu=class extends fo{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},mo=class extends Qr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},go=class extends po{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vu=class extends fo{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new vu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ur=-90,Fr=1,na=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Ur,Fr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Ur,Fr,t,e);r.layers=this.layers,this.add(r);let a=new Ln(Ur,Fr,t,e);a.layers=this.layers,this.add(a);let o=new Ln(Ur,Fr,t,e);o.layers=this.layers,this.add(o);let l=new Ln(Ur,Fr,t,e);l.layers=this.layers,this.add(l);let c=new Ln(Ur,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dc=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ju="\\[\\]\\.:\\/",q0=new RegExp("["+Ju+"]","g"),$u="[^"+Ju+"]",Z0="[^"+Ju.replace("\\.","")+"]",K0=/((?:WC+[\/:])*)/.source.replace("WC",$u),J0=/(WCOD+)?/.source.replace("WCOD",Z0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),Q0=new RegExp("^"+K0+J0+$0+j0+"$"),tg=["material","materials","bones","map"],Mu=class{constructor(t,e,i){let s=i||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},nn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=Q0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Mu;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FM=new Float32Array(1);var Rd=new Ye,xo=class{constructor(t,e,i=0,s=1/0){this.ray=new Zr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rd),this}intersectObject(t,e=!0,i=[]){return Su(t,this,i,e),i.sort(Cd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Su(t[s],this,i,e);return i.sort(Cd),i}};function Cd(n,t){return n.distance-t.distance}function Su(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Su(r[a],t,e,!0)}}var sf=class sf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};sf.prototype.isMatrix2=!0;var bu=sf;function ju(n,t,e,i){let s=eg(i);switch(e){case Gu:return n*t;case Sc:return n*t/s.components*s.byteLength;case bc:return n*t/s.components*s.byteLength;case Os:return n*t*2/s.components*s.byteLength;case Ec:return n*t*2/s.components*s.byteLength;case Hu:return n*t*3/s.components*s.byteLength;case ki:return n*t*4/s.components*s.byteLength;case Tc:return n*t*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:case Cc:return Math.max(n,16)*Math.max(t,8)/4;case Ac:case Rc:return Math.max(n,8)*Math.max(t,8)/2;case Ic:case Pc:case Dc:case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Eo:case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jc:case $c:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Qc:case th:return Math.ceil(n/4)*Math.ceil(t/4)*8;case To:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(n){switch(n){case qn:case ku:return{byteLength:1,components:1};case aa:case Ou:case Fi:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case Ui:case yc:case yi:return{byteLength:4,components:1};case Bu:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function og(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let _=d[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qg=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,rx=`uniform sampler2D dfgLUT;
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
}`,ax=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,_x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform float backgroundBlurriness;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,p_=`#if DEPTH_PACKING == 3200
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
}`,m_=`#define DISTANCE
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
}`,g_=`#define DISTANCE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,S_=`uniform vec3 diffuse;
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
}`,b_=`#define LAMBERT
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
}`,E_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,A_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,I_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,L_=`#define STANDARD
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
}`,D_=`#define TOON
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
}`,k_=`#include <common>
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
}`,z_=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:fg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:_g,beginnormal_vertex:yg,bsdfs:vg,iridescence_fragment:Mg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Ag,color_fragment:wg,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Ig,common:Pg,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Dg,displacementmap_vertex:Ng,emissivemap_fragment:Ug,emissivemap_pars_fragment:Fg,colorspace_fragment:kg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Gg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Qg,envmap_vertex:Vg,fog_vertex:Wg,fog_pars_vertex:Xg,fog_fragment:Yg,fog_pars_fragment:qg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Kg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:$g,lights_pars_begin:jg,lights_toon_fragment:tx,lights_toon_pars_fragment:ex,lights_phong_fragment:nx,lights_phong_pars_fragment:ix,lights_physical_fragment:sx,lights_physical_pars_fragment:rx,lights_fragment_begin:ax,lights_fragment_maps:ox,lights_fragment_end:lx,lightprobes_pars_fragment:cx,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:xx,metalnessmap_fragment:_x,metalnessmap_pars_fragment:yx,morphinstance_vertex:vx,morphcolor_vertex:Mx,morphnormal_vertex:Sx,morphtarget_pars_vertex:bx,morphtarget_vertex:Ex,normal_fragment_begin:Tx,normal_fragment_maps:Ax,normal_pars_fragment:wx,normal_pars_vertex:Rx,normal_vertex:Cx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Nx,opaque_fragment:Ux,packing:Fx,premultiplied_alpha_fragment:kx,project_vertex:Ox,dithering_fragment:Bx,dithering_pars_fragment:zx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Wx,shadowmap_vertex:Xx,shadowmask_pars_fragment:Yx,skinbase_vertex:qx,skinning_pars_vertex:Zx,skinning_vertex:Kx,skinnormal_vertex:Jx,specularmap_fragment:$x,specularmap_pars_fragment:jx,tonemapping_fragment:Qx,tonemapping_pars_fragment:t_,transmission_fragment:e_,transmission_pars_fragment:n_,uv_pars_fragment:i_,uv_pars_vertex:s_,uv_vertex:r_,worldpos_vertex:a_,background_vert:o_,background_frag:l_,backgroundCube_vert:c_,backgroundCube_frag:h_,cube_vert:u_,cube_frag:f_,depth_vert:d_,depth_frag:p_,distance_vert:m_,distance_frag:g_,equirect_vert:x_,equirect_frag:__,linedashed_vert:y_,linedashed_frag:v_,meshbasic_vert:M_,meshbasic_frag:S_,meshlambert_vert:b_,meshlambert_frag:E_,meshmatcap_vert:T_,meshmatcap_frag:A_,meshnormal_vert:w_,meshnormal_frag:R_,meshphong_vert:C_,meshphong_frag:I_,meshphysical_vert:P_,meshphysical_frag:L_,meshtoon_vert:D_,meshtoon_frag:N_,points_vert:U_,points_frag:F_,shadow_vert:k_,shadow_frag:O_,sprite_vert:B_,sprite_frag:z_},Xt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Qi={basic:{uniforms:Bn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Bn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Bn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Bn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Bn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new re(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Bn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Bn([Xt.points,Xt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Bn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Bn([Xt.common,Xt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Bn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Bn([Xt.sprite,Xt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Bn([Xt.common,Xt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Bn([Xt.lights,Xt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Qi.physical={uniforms:Bn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var ih={r:0,b:0,g:0},G_=new Ye,Yp=new ye;Yp.set(-1,0,0,0,1,0,0,0,1);function H_(n,t,e,i,s,r){let a=new re(0),o=s===!0?0:1,l,c,h=null,d=0,f=null;function u(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let S=v.backgroundBlurriness>0;T=t.get(T,S)}return T}function g(v){let T=!1,S=u(v);S===null?m(a,o):S&&S.isColor&&(m(S,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,T){let S=u(T);S&&S.isCubeTexture?(c===void 0&&(c=new Se(new Sn(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:hr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=Be.getTransfer(S.colorSpace)!==Ke,(h!==S||d!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Se(new Vn(2,2),new Ji({name:"BackgroundMaterial",uniforms:hr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Be.getTransfer(S.colorSpace)!==Ke,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(ih,Ku(n)),e.buffers.color.setClear(ih.r,ih.g,ih.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:p}}function V_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(O,H,j,N,K){let it=!1,$=d(O,N,j,H);r!==$&&(r=$,c(r.object)),it=u(O,N,j,K),it&&g(O,N,j,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,S(O,H,j,N),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,H,j,N){let K=N.wireframe===!0,it=i[H.id];it===void 0&&(it={},i[H.id]=it);let $=O.isInstancedMesh===!0?O.id:0,pt=it[$];pt===void 0&&(pt={},it[$]=pt);let Q=pt[j.id];Q===void 0&&(Q={},pt[j.id]=Q);let lt=Q[K];return lt===void 0&&(lt=f(l()),Q[K]=lt),lt}function f(O){let H=[],j=[],N=[];for(let K=0;K<e;K++)H[K]=0,j[K]=0,N[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:j,attributeDivisors:N,object:O,attributes:{},index:null}}function u(O,H,j,N){let K=r.attributes,it=H.attributes,$=0,pt=j.getAttributes();for(let Q in pt)if(pt[Q].location>=0){let ot=K[Q],Ht=it[Q];if(Ht===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(Ht=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(Ht=O.instanceColor)),ot===void 0||ot.attribute!==Ht||Ht&&ot.data!==Ht.data)return!0;$++}return r.attributesNum!==$||r.index!==N}function g(O,H,j,N){let K={},it=H.attributes,$=0,pt=j.getAttributes();for(let Q in pt)if(pt[Q].location>=0){let ot=it[Q];ot===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(ot=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(ot=O.instanceColor));let Ht={};Ht.attribute=ot,ot&&ot.data&&(Ht.data=ot.data),K[Q]=Ht,$++}r.attributes=K,r.attributesNum=$,r.index=N}function _(){let O=r.newAttributes;for(let H=0,j=O.length;H<j;H++)O[H]=0}function m(O){p(O,0)}function p(O,H){let j=r.newAttributes,N=r.enabledAttributes,K=r.attributeDivisors;j[O]=1,N[O]===0&&(n.enableVertexAttribArray(O),N[O]=1),K[O]!==H&&(n.vertexAttribDivisor(O,H),K[O]=H)}function v(){let O=r.newAttributes,H=r.enabledAttributes;for(let j=0,N=H.length;j<N;j++)H[j]!==O[j]&&(n.disableVertexAttribArray(j),H[j]=0)}function T(O,H,j,N,K,it,$){$===!0?n.vertexAttribIPointer(O,H,j,K,it):n.vertexAttribPointer(O,H,j,N,K,it)}function S(O,H,j,N){_();let K=N.attributes,it=j.getAttributes(),$=H.defaultAttributeValues;for(let pt in it){let Q=it[pt];if(Q.location>=0){let lt=K[pt];if(lt===void 0&&(pt==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),pt==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor)),lt!==void 0){let ot=lt.normalized,Ht=lt.itemSize,Gt=t.get(lt);if(Gt===void 0)continue;let W=Gt.buffer,Et=Gt.type,Lt=Gt.bytesPerElement,ee=Et===n.INT||Et===n.UNSIGNED_INT||lt.gpuType===yc;if(lt.isInterleavedBufferAttribute){let kt=lt.data,At=kt.isInterleavedBuffer===!0?kt.stride:kt.itemSize,Fe=lt.offset;if(kt.isInstancedInterleavedBuffer||kt.isInstancedBufferAttribute){for(let ae=0;ae<Q.locationSize;ae++)p(Q.location+ae,kt.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let ae=0;ae<Q.locationSize;ae++)m(Q.location+ae);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ae=0;ae<Q.locationSize;ae++)T(Q.location+ae,Ht/Q.locationSize,Et,ot,At*Lt,(Fe+Ht/Q.locationSize*ae)*Lt,ee)}else{if(lt.isInstancedBufferAttribute){for(let kt=0;kt<Q.locationSize;kt++)p(Q.location+kt,lt.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let kt=0;kt<Q.locationSize;kt++)m(Q.location+kt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let kt=0;kt<Q.locationSize;kt++)T(Q.location+kt,Ht/Q.locationSize,Et,ot,Ht*Lt,Ht/Q.locationSize*kt*Lt,ee)}}else if($!==void 0){let ot=$[pt];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(Q.location,ot);break;case 3:n.vertexAttrib3fv(Q.location,ot);break;case 4:n.vertexAttrib4fv(Q.location,ot);break;default:n.vertexAttrib1fv(Q.location,ot)}}}}v()}function R(){F();for(let O in i){let H=i[O];for(let j in H){let N=H[j];for(let K in N){let it=N[K];for(let $ in it)h(it[$].object),delete it[$];delete N[K]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;let H=i[O.id];for(let j in H){let N=H[j];for(let K in N){let it=N[K];for(let $ in it)h(it[$].object),delete it[$];delete N[K]}}delete i[O.id]}function x(O){for(let H in i){let j=i[H];for(let N in j){let K=j[N];if(K[O.id]===void 0)continue;let it=K[O.id];for(let $ in it)h(it[$].object),delete it[$];delete K[O.id]}}}function M(O){for(let H in i){let j=i[H],N=O.isInstancedMesh===!0?O.id:0,K=j[N];if(K!==void 0){for(let it in K){let $=K[it];for(let pt in $)h($[pt].object),delete $[pt];delete K[it]}delete j[N],Object.keys(j).length===0&&delete i[H]}}}function F(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function W_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ki&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==qn&&x!==yi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:E}}function Y_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Li,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,T=v*4,S=p.clippingState||null;l.value=S,S=h(g,f,T,u);for(let R=0;R!==T;++R)S[R]=e[R];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=u+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,S=u;T!==_;++T,S+=4)a.copy(d[T]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Co=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ar});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=Gn),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ep=256,q_=3,Z_=20,qp=256,Zp=16,K_=3,J_=new B,$_=new re,la=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new Se(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=J_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor($_));let m=new na(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ep,fp(t))}_fromTexture(t,e){t.mapping===lr||t.mapping===ra?this._setSize(t.image.length===0?Ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Tp(t,!1,!1),i=Math.log2(t)-q_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lr||t.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ap()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=j_(),this._integrationMaterial=Q_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-K_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ty());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Tp(n,t,e){return new Co(n,{minFilter:_s,generateMipmaps:t,type:Fi,colorSpace:Ba,depthBuffer:e})}function Io(n,t,e){return new Ji({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Tn,blending:ar,depthTest:!1,depthWrite:!1})}function j_(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qp}u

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
	`)}function Q_(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zp}},`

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
	`)}function ty(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z_}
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
	`)}function Ap(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ey(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===gc||u===xc)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new Co(g.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===gc||u===xc,_=u===lr||u===ra;if(g||_){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new la(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new la(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===gc?f.mapping=lr:u===xc&&(f.mapping=ra),f}function l(f){let u=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function ny(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ua("WebGLRenderer: "+i+" extension not supported."),s}}}function iy(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?Xa:Wa,S=new T(Math.ceil(v/3)*6,1),R=S.array;if(_!==null){let x=_.array;p=_.version;for(let M=0,F=0;M<v;M+=3){let L=x[M+0],O=x[M+1],H=x[M+2];R[F++]=L,R[F++]=O,R[F++]=O,R[F++]=H,R[F++]=H,R[F++]=L}}else{p=m.version;for(let x=0,M=0;x<v;x+=3){let F=x+0,L=x+1,O=x+2;R[M++]=F,R[M++]=L,R[M++]=L,R[M++]=O,R[M++]=O,R[M++]=F}}S.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function f(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function sy(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let _=0;for(let m=0;m<u;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ry(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ay(n,t,e){let i=new WeakMap,s=new an;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*R*4*d),x=new Va(E,S,R,d);x.type=yi,x.needsUpdate=!0;let M=T*4;for(let L=0;L<d;L++){let O=m[L],H=p[L],j=v[L],N=S*R*4*L;for(let K=0;K<O.count;K++){let it=K*M;u===!0&&(s.fromBufferAttribute(O,K),E[N+it+0]=s.x,E[N+it+1]=s.y,E[N+it+2]=s.z,E[N+it+3]=0),g===!0&&(s.fromBufferAttribute(H,K),E[N+it+4]=s.x,E[N+it+5]=s.y,E[N+it+6]=s.z,E[N+it+7]=0),_===!0&&(s.fromBufferAttribute(j,K),E[N+it+8]=s.x,E[N+it+9]=s.y,E[N+it+10]=s.z,E[N+it+11]=j.itemSize===4?s.w:1)}}f={count:d,texture:x,size:new vt(S,R)},i.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function oy(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ly={[Iu]:"LINEAR_TONE_MAPPING",[Pu]:"REINHARD_TONE_MAPPING",[Lu]:"CINEON_TONE_MAPPING",[_o]:"ACES_FILMIC_TONE_MAPPING",[Nu]:"AGX_TONE_MAPPING",[Uu]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function cy(n,t,e,i,s,r){let a=new si(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Me([0,2,0,0,2,0],2));let d=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Se(h,d),u=new go(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,T=[],S=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let x=0;x<T.length;x++){let M=T[x];M.setSize&&M.setSize(R,E)}},this.setEffects=function(R){T=R,S=T.length>0&&T[0].isRenderPass===!0;let E=a.width,x=a.height;T.length>0&&o===null&&(o=new si(E,x,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new si(E,x,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&T.some(F=>F.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ms(E,x),r===!0&&(c.format=ys,c.type=cr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let F=0;F<T.length;F++){let L=T[F];L.setSize&&L.setSize(E,x),M&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,E){if(m||R.toneMapping===$i&&T.length===0)return!1;if(v=E,E!==null){let x=E.width,M=E.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return S===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=$i,!0},this.hasRenderPass=function(){return S},this.end=function(R,E){R.toneMapping=p,m=!0;let x=a,M=o;for(let F=0;F<T.length;F++){let L=T[F];L.enabled!==!1&&(L.render(R,M,x,E),L.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,d.defines={},Be.getTransfer(g)===Ke&&(d.defines.SRGB_TRANSFER="");let F=ly[_];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(v),R.render(f,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Kp=new Hn,Jp=new ms(1,1),$p=new $a(1),jp=new Va,Qp=new Yl,tm=new Ja,Rp=[],Cp=[],Ip=new Float32Array(16),Pp=new Float32Array(9),Lp=new Float32Array(4);function ca(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function An(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function wn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ah(n,t){let e=Cp[t];e===void 0&&(e=new Int32Array(t),Cp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;n.uniform2fv(this.addr,t),wn(e,t)}}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;n.uniform3fv(this.addr,t),wn(e,t)}}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;n.uniform4fv(this.addr,t),wn(e,t)}}function py(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(An(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(An(e,i))return;Lp.set(i),n.uniformMatrix2fv(this.addr,!1,Lp),wn(e,i)}}function my(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(An(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(An(e,i))return;Pp.set(i),n.uniformMatrix3fv(this.addr,!1,Pp),wn(e,i)}}function gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(An(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(An(e,i))return;Ip.set(i),n.uniformMatrix4fv(this.addr,!1,Ip),wn(e,i)}}function xy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;n.uniform2iv(this.addr,t),wn(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;n.uniform3iv(this.addr,t),wn(e,t)}}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;n.uniform4iv(this.addr,t),wn(e,t)}}function My(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;n.uniform2uiv(this.addr,t),wn(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;n.uniform3uiv(this.addr,t),wn(e,t)}}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;n.uniform4uiv(this.addr,t),wn(e,t)}}function oh(n){return n.version===0&&(n.compareFunction=Xu,n.needsUpdate=!0),n}function Ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oh(Jp):r=Kp,e.setTexture2D(t||r,s)}function Ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qp,s)}function wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oh($p):r=tm,e.setTextureCube(t||r,s)}function Ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jp,s)}function Cy(n){switch(n){case 5126:return hy;case 35664:return uy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return _y;case 35668:case 35672:return yy;case 35669:case 35673:return vy;case 5125:return My;case 36294:return Sy;case 36295:return by;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ry}}function Iy(n,t){n.uniform1fv(this.addr,t)}function Py(n,t){let e=ca(t,this.size,2);n.uniform2fv(this.addr,e)}function Ly(n,t){let e=ca(t,this.size,3);n.uniform3fv(this.addr,e)}function Dy(n,t){let e=ca(t,this.size,4);n.uniform4fv(this.addr,e)}function Ny(n,t){let e=ca(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Uy(n,t){let e=ca(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Fy(n,t){let e=ca(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ky(n,t){n.uniform1iv(this.addr,t)}function Oy(n,t){n.uniform2iv(this.addr,t)}function By(n,t){n.uniform3iv(this.addr,t)}function zy(n,t){n.uniform4iv(this.addr,t)}function Gy(n,t){n.uniform1uiv(this.addr,t)}function Hy(n,t){n.uniform2uiv(this.addr,t)}function Vy(n,t){n.uniform3uiv(this.addr,t)}function Wy(n,t){n.uniform4uiv(this.addr,t)}function Xy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);An(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=oh(Jp):a=Kp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Yy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);An(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qp,r[a])}function qy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);An(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=oh($p):a=tm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Zy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);An(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jp,r[a])}function Ky(n){switch(n){case 5126:return Iy;case 35664:return Py;case 35665:return Ly;case 35666:return Dy;case 35674:return Ny;case 35675:return Uy;case 35676:return Fy;case 5124:case 35670:return ky;case 35667:case 35671:return Oy;case 35668:case 35672:return By;case 35669:case 35673:return zy;case 5125:return Gy;case 36294:return Hy;case 36295:return Vy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Zy}}var of=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cy(e.type)}},lf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ky(e.type)}},cf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},rf=/(\w+)(\])?(\[|\.)?/g;function Dp(n,t){n.seq.push(t),n.map[t.id]=t}function Jy(n,t,e){let i=n.name,s=i.length;for(rf.lastIndex=0;;){let r=rf.exec(i),a=rf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dp(e,c===void 0?new of(o,n,t):new lf(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new cf(o),Dp(e,d)),e=d}}}var oa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Jy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Np(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var $y=37297,jy=0;function Qy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Up=new ye;function tv(n){Be._getMatrix(Up,Be.workingColorSpace,n);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(n)){case za:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Qy(n.getShaderSource(t),o)}else return r}function ev(n,t){let e=tv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nv={[Iu]:"Linear",[Pu]:"Reinhard",[Lu]:"Cineon",[_o]:"ACESFilmic",[Nu]:"AgX",[Uu]:"Neutral",[Du]:"Custom"};function iv(n,t){let e=nv[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sh=new B;function sv(){Be.getLuminanceCoefficients(sh);let n=sh.x.toFixed(4),t=sh.y.toFixed(4),e=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function av(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ov(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ro(n){return n!==""}function kp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Op(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(n){return n.replace(lv,cv)}function cv(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hf(e)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(n){return n.replace(hv,uv)}function uv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var fv={[rr]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function dv(n){return fv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pv={[ra]:"ENVMAP_MODE_REFRACTION"};function mv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gv={[mc]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function xv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gv[n.combine]||"ENVMAP_BLENDING_NONE"}function _v(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=dv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mv(e),d=xv(e),f=rv(e),u=av(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ro).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ro).join(`
`),m.length>0&&(m+=`
`)):(_=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),m=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Ie.tonemapping_pars_fragment:"",e.toneMapping!==$i?iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,ev("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),a=hf(a),a=kp(a,e),a=Op(a,e),o=hf(o),o=kp(o,e),o=Op(o,e),a=Bp(a),o=Bp(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,T=p+m+o,S=Np(s,s.VERTEX_SHADER,v),R=Np(s,s.FRAGMENT_SHADER,T);s.attachShader(g,S),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(S)||"",j=s.getShaderInfoLog(R)||"",N=O.trim(),K=H.trim(),it=j.trim(),$=!0,pt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,R);else{let Q=Fp(s,S,"vertex"),lt=Fp(s,R,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+Q+`
`+lt)}else N!==""?de("WebGLProgram: Program Info Log:",N):(K===""||it==="")&&(pt=!1);pt&&(L.diagnostics={runnable:$,programLog:N,vertexShader:{log:K,prefix:_},fragmentShader:{log:it,prefix:m}})}s.deleteShader(S),s.deleteShader(R),x=new oa(s,g),M=ov(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,$y)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=R,this}var yv=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ff(t),e.set(t,i)),i}},ff=class{constructor(t){this.id=yv++,this.code=t,this.usedTimes=0}};function vv(n){return n===Os||n===Eo||n===To}function Mv(n,t,e,i,s,r){let a=new Vr,o=new uf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,F,L,O,H){let j=L.fog,N=O.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,it=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=t.get(x.envMap||K,it),pt=f[x.type],Q=i.precision;x.precision!==null&&(Q=i.getMaxPrecision(x.precision),Q!==x.precision&&de("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));let lt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=lt!==void 0?lt.length:0,Ht=0;N.morphAttributes.position!==void 0&&(Ht=1),N.morphAttributes.normal!==void 0&&(Ht=2),N.morphAttributes.color!==void 0&&(Ht=3);let Gt,W,Et,Lt;if(pt){let Vt=Qi[pt];Gt=Vt.vertexShader,W=Vt.fragmentShader}else{Gt=x.vertexShader,W=x.fragmentShader;let Vt=o.getVertexShaderStage(x),qe=o.getFragmentShaderStage(x);o.update(x,Vt,qe),Et=Vt.id,Lt=qe.id}let ee=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),At=O.isInstancedMesh===!0,Fe=O.isBatchedMesh===!0,ae=!!x.map,me=!!x.matcap,ue=!!$,rt=ue&&$.isPMREMTexture===!0,yt=!!x.aoMap,nt=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,xt=!!x.normalMap,qt=!!x.displacementMap,Zt=!!x.emissiveMap,ie=!!x.metalnessMap,ce=!!x.roughnessMap,xe=x.anisotropy>0,G=x.clearcoat>0,rn=x.diffuseRoughness>0,Te=x.dispersion>0,Ze=x.retroreflectivity>0,wt=x.iridescence>0,X=x.sheen>0,ht=x.transmission>0,jt=xe&&!!x.anisotropyMap,C=G&&!!x.clearcoatMap,b=G&&!!x.clearcoatNormalMap,q=G&&!!x.clearcoatRoughnessMap,gt=rn&&!!x.diffuseRoughnessMap,dt=wt&&!!x.iridescenceMap,Rt=wt&&!!x.iridescenceThicknessMap,St=X&&!!x.sheenColorMap,V=X&&!!x.sheenRoughnessMap,ut=!!x.specularMap,Dt=!!x.specularColorMap,U=!!x.specularIntensityMap,ft=ht&&!!x.transmissionMap,at=ht&&!!x.thicknessMap,Nt=!!x.gradientMap,Tt=!!x.alphaMap,Ct=x.alphaTest>0,se=!!x.alphaHash,Ae=!!x.extensions,bt=$i;x.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(bt=n.toneMapping);let oe=rt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,be={shaderID:pt,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:W,defines:x.defines,customVertexShaderID:Et,customFragmentShaderID:Lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:Fe,batchingColor:Fe&&O._colorsTexture!==null,instancing:At,instancingColor:At&&O.instanceColor!==null,instancingMorph:At&&O.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:me,envMap:ue,envMapMode:ue&&$.mapping,envMapPMREM:rt,envMapMaxLod:rt?oe.length-1:null,envMapSize:rt?oe[0].width:null,aoMap:yt,lightMap:nt,bumpMap:Mt,normalMap:xt,displacementMap:qt,emissiveMap:Zt,normalMapObjectSpace:xt&&x.normalMapType===ep,normalMapTangentSpace:xt&&x.normalMapType===Ao,packedNormalMap:xt&&x.normalMapType===Ao&&vv(x.normalMap.format),metalnessMap:ie,roughnessMap:ce,anisotropy:xe,anisotropyMap:jt,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:rn,diffuseRoughnessMap:gt,dispersion:Te,retroreflection:Ze,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:Rt,sheen:X,sheenColorMap:St,sheenRoughnessMap:V,specularMap:ut,specularColorMap:Dt,specularIntensityMap:U,transmission:ht,transmissionMap:ft,thicknessMap:at,gradientMap:Nt,opaque:x.transparent===!1&&x.blending===sa&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ct,alphaHash:se,combine:x.combine,mapUv:ae&&u(x.map.channel),aoMapUv:yt&&u(x.aoMap.channel),lightMapUv:nt&&u(x.lightMap.channel),bumpMapUv:Mt&&u(x.bumpMap.channel),normalMapUv:xt&&u(x.normalMap.channel),displacementMapUv:qt&&u(x.displacementMap.channel),emissiveMapUv:Zt&&u(x.emissiveMap.channel),metalnessMapUv:ie&&u(x.metalnessMap.channel),roughnessMapUv:ce&&u(x.roughnessMap.channel),anisotropyMapUv:jt&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:V&&u(x.sheenRoughnessMap.channel),specularMapUv:ut&&u(x.specularMap.channel),specularColorMapUv:Dt&&u(x.specularColorMap.channel),specularIntensityMapUv:U&&u(x.specularIntensityMap.channel),transmissionMapUv:ft&&u(x.transmissionMap.channel),thicknessMapUv:at&&u(x.thicknessMap.channel),alphaMapUv:Tt&&u(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xt||xe),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(ae||Tt),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:kt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Ht,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:H.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&Be.getTransfer(x.map.colorSpace)===Ke,decodeVideoTextureEmissive:Zt&&x.emissiveMap.isVideoTexture===!0&&Be.getTransfer(x.emissiveMap.colorSpace)===Ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===li,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&x.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)M.push(F),M.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let M=f[x.type],F;if(M){let L=Qi[M];F=Mp.clone(L.uniforms)}else F=x.uniforms;return F}function T(x,M){let F=h.get(M);return F!==void 0?++F.usedTimes:(F=new _v(n,M,x,s),c.push(F),h.set(M,F)),F}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:E}}function Sv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function bv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,_,m,p){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:p},n[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=g,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=p),t++,v}function l(f,u,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let T=o(f,u,g,_,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(f,u,g,_,m,p){let v=o(f,u,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||bv),i.length>1&&i.sort(u||Gp),s.length>1&&s.sort(u||Gp)}function d(){for(let f=t,u=n.length;f<u;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ev(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Hp,n.set(i,[a])):s>=r.length?(a=new Hp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new re};break;case"SpotLight":e={position:new B,direction:new B,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Av(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var wv=0;function Rv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cv(n){let t=new Tv,e=Av(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Ye,a=new Ye;function o(c){let h=0,d=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,v=0,T=0,S=0,R=0,E=0,x=0,M=0,F=0,L=0;c.sort(Rv);for(let H=0,j=c.length;H<j;H++){let N=c[H],K=N.color,it=N.intensity,$=N.distance,pt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Os?pt=N.shadow.map.texture:pt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=K.r*it,d+=K.g*it,f+=K.b*it;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(N.sh.coefficients[Q],it);L++}else if(N.isSunLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),i.sunShadow[g]=ot,i.sunShadowMap[g]=pt;let Ht=lt.getViewportCount();for(let Gt=0;Gt<Ht;Gt++)i.sunShadowMatrix[_+Gt]=lt.getMatrix(Gt),i.sunShadowCascade[_+Gt]=lt._cascadeData[Gt];_+=Ht,g++}i.sun[u]=Q,u++}else if(N.isDirectionalLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,i.directionalShadow[m]=ot,i.directionalShadowMap[m]=pt,i.directionalShadowMatrix[m]=N.shadow.matrix,R++}i.directional[m]=Q,m++}else if(N.isSpotLight){let Q=t.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(K).multiplyScalar(it),Q.distance=$,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[v]=Q;let lt=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,lt.updateMatrices(N),N.castShadow&&F++),i.spotLightMatrix[v]=lt.matrix,N.castShadow){let ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,i.spotShadow[v]=ot,i.spotShadowMap[v]=pt,x++}v++}else if(N.isRectAreaLight){let Q=t.get(N);Q.color.copy(K).multiplyScalar(it),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=Q,T++}else if(N.isPointLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let lt=N.shadow,ot=e.get(N);ot.shadowIntensity=lt.intensity,ot.shadowBias=lt.bias,ot.shadowNormalBias=lt.normalBias,ot.shadowRadius=lt.radius,ot.shadowMapSize=lt.mapSize,ot.shadowCameraNear=lt.camera.near,ot.shadowCameraFar=lt.camera.far,i.pointShadow[p]=ot,i.pointShadowMap[p]=pt,i.pointShadowMatrix[p]=N.shadow.matrix,E++}i.point[p]=Q,p++}else if(N.isHemisphereLight){let Q=t.get(N);Q.skyColor.copy(N.color).multiplyScalar(it),Q.groundColor.copy(N.groundColor).multiplyScalar(it),i.hemi[S]=Q,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let O=i.hash;(O.sunLength!==u||O.directionalLength!==m||O.pointLength!==p||O.spotLength!==v||O.rectAreaLength!==T||O.hemiLength!==S||O.numSunShadows!==g||O.numDirectionalShadows!==R||O.numPointShadows!==E||O.numSpotShadows!==x||O.numSpotMaps!==M||O.numLightProbes!==L)&&(i.sun.length=u,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-F,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=L,O.sunLength=u,O.directionalLength=m,O.pointLength=p,O.spotLength=v,O.rectAreaLength=T,O.hemiLength=S,O.numSunShadows=g,O.numDirectionalShadows=R,O.numPointShadows=E,O.numSpotShadows=x,O.numSpotMaps=M,O.numLightProbes=L,i.version=wv++)}function l(c,h){let d=0,f=0,u=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let S=c[v];if(S.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),f++}else if(S.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=i.point[u];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Vp(n){let t=new Cv(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Iv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vp(n),t.set(s,[o])):r>=a.length?(o=new Vp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Nv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Wp=new Ye,wo=new B,af=new B;function Uv(n,t,e){let i=new Ps,s=new vt,r=new vt,a=new an,o=new ec,l=new nc,c={},h=e.maxTextureSize,d={[ks]:Tn,[Tn]:ks,[li]:li},f=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Pv,fragmentShader:Lv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let p=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Ld&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let F=n.getRenderTarget(),L=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),H=n.state;H.setBlending(ar),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let j=p!==this.type;j&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(K=>K.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,K=E.length;N<K;N++){let it=E[N],$=it.shadow;if($===void 0){de("WebGLShadowMap:",it,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let pt=$.getFrameExtents();s.multiply(pt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,$.mapSize.y=r.y));let Q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=Q,$.map===null||j===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ia){if(it.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new si(s.x,s.y,{format:Os,type:Fi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),$.map.texture.name=it.name+".shadowMap",$.map.depthTexture=new ms(s.x,s.y,yi),$.map.depthTexture.name=it.name+".shadowMapDepth",$.map.depthTexture.format=ds,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Dn,$.map.depthTexture.magFilter=Dn}else it.isPointLight?($.map=new Co(s.x),$.map.depthTexture=new $a(s.x,Ui)):($.map=new si(s.x,s.y),$.map.depthTexture=new ms(s.x,s.y,Ui)),$.map.depthTexture.name=it.name+".shadowMap",$.map.depthTexture.format=ds,this.type===rr?($.map.depthTexture.compareFunction=Q?Wu:Vu,$.map.depthTexture.minFilter=Gn,$.map.depthTexture.magFilter=Gn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Dn,$.map.depthTexture.magFilter=Dn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let lt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();it.isPointLight!==!0&&$.updateMatrices(it,M);let ot=($.camera.layers.mask&4294967294)!==0?$.camera.layers:M.layers;for(let Ht=0;Ht<lt;Ht++){let Gt=$.getCamera(Ht);if(it.isPointLight){let W=$.camera,Et=$.matrix,Lt=it.distance||W.far;Lt!==W.far&&(W.far=Lt,W.updateProjectionMatrix()),wo.setFromMatrixPosition(it.matrixWorld),W.position.copy(wo),af.copy(W.position),af.add(Dv[Ht]),W.up.copy(Nv[Ht]),W.lookAt(af),W.updateMatrixWorld(),Et.makeTranslation(-wo.x,-wo.y,-wo.z),Wp.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Wp,W.coordinateSystem,W.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ht),n.clear();else{Ht===0&&(n.setRenderTarget($.map),n.clear());let W=$.getViewport(Ht);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),H.viewport(a)}i=$.getFrustum(Ht),S(x,M,Gt,it,ot,this.type)}$.isPointLightShadow!==!0&&this.type===ia&&v($,M),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(F,L,O)};function v(E,x){let M=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new si(s.x,s.y,{format:Os,type:Fi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,M,u,_,null)}function T(E,x,M,F){let L=null,O=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)L=O;else if(L=M.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=L.uuid,j=x.uuid,N=c[H];N===void 0&&(N={},c[H]=N);let K=N[j];K===void 0&&(K=L.clone(),N[j]=K,x.addEventListener("dispose",R)),L=K}if(L.visible=x.visible,L.wireframe=x.wireframe,F===ia?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,M.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let H=n.properties.get(L);H.light=M}return L}function S(E,x,M,F,L,O){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===ia)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let N=t.update(E),K=E.material;if(Array.isArray(K)){let it=N.groups;for(let $=0,pt=it.length;$<pt;$++){let Q=it[$],lt=K[Q.materialIndex];if(lt&&lt.visible){let ot=T(E,lt,F,O);E.onBeforeShadow(n,E,x,M,N,ot,Q),n.renderBufferDirect(M,null,N,ot,E,Q),E.onAfterShadow(n,E,x,M,N,ot,Q)}}}else if(K.visible){let it=T(E,K,F,O);E.onBeforeShadow(n,E,x,M,N,it,null),n.renderBufferDirect(M,null,N,it,E,null),E.onAfterShadow(n,E,x,M,N,it,null)}}let j=E.children;for(let N=0,K=j.length;N<K;N++)S(j[N],x,M,F,L,O)}function R(E){E.target.removeEventListener("dispose",R);for(let M in c){let F=c[M],L=E.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function Fv(n,t){function e(){let U=!1,ft=new an,at=null,Nt=new an(0,0,0,0);return{setMask:function(Tt){at!==Tt&&!U&&(n.colorMask(Tt,Tt,Tt,Tt),at=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,Ct,se,Ae,bt){bt===!0&&(Tt*=Ae,Ct*=Ae,se*=Ae),ft.set(Tt,Ct,se,Ae),Nt.equals(ft)===!1&&(n.clearColor(Tt,Ct,se,Ae),Nt.copy(ft))},reset:function(){U=!1,at=null,Nt.set(-1,0,0,0)}}}function i(){let U=!1,ft=!1,at=null,Nt=null,Tt=null;return{setReversed:function(Ct){if(ft!==Ct){let se=t.get("EXT_clip_control");Ct?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),ft=Ct;let Ae=Tt;Tt=null,this.setClear(Ae)}},getReversed:function(){return ft},setTest:function(Ct){Ct?kt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(Ct){at!==Ct&&!U&&(n.depthMask(Ct),at=Ct)},setFunc:function(Ct){if(ft&&(Ct=up[Ct]),Nt!==Ct){switch(Ct){case Nl:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Fl:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case kl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Tt!==Ct&&(Tt=Ct,ft&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){U=!1,at=null,Nt=null,Tt=null,ft=!1}}}function s(){let U=!1,ft=null,at=null,Nt=null,Tt=null,Ct=null,se=null,Ae=null,bt=null;return{setTest:function(oe){U||(oe?kt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(oe){ft!==oe&&!U&&(n.stencilMask(oe),ft=oe)},setFunc:function(oe,be,Vt){(at!==oe||Nt!==be||Tt!==Vt)&&(n.stencilFunc(oe,be,Vt),at=oe,Nt=be,Tt=Vt)},setOp:function(oe,be,Vt){(Ct!==oe||se!==be||Ae!==Vt)&&(n.stencilOp(oe,be,Vt),Ct=oe,se=be,Ae=Vt)},setLocked:function(oe){U=oe},setClear:function(oe){bt!==oe&&(n.clearStencil(oe),bt=oe)},reset:function(){U=!1,ft=null,at=null,Nt=null,Tt=null,Ct=null,se=null,Ae=null,bt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],_=null,m=!1,p=null,v=null,T=null,S=null,R=null,E=null,x=null,M=new re(0,0,0),F=0,L=!1,O=null,H=null,j=null,N=null,K=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,pt=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),$=pt>=1):Q.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),$=pt>=2);let lt=null,ot={},Ht=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),W=new an().fromArray(Ht),Et=new an().fromArray(Gt);function Lt(U,ft,at,Nt){let Tt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(U,Ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<at;se++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(ft+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Ct}let ee={};ee[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),kt(n.DEPTH_TEST),a.setFunc(Or),Mt(!1),xt(Eu),kt(n.CULL_FACE),yt(ar);function kt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function At(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Fe(U,ft){return f[U]!==ft?(n.bindFramebuffer(U,ft),f[U]=ft,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ft),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function ae(U,ft){let at=g,Nt=!1;if(U){at=u.get(ft),at===void 0&&(at=[],u.set(ft,at));let Tt=U.textures;if(at.length!==Tt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,se=Tt.length;Ct<se;Ct++)at[Ct]=n.COLOR_ATTACHMENT0+Ct;at.length=Tt.length,Nt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(at)}function me(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let ue={[or]:n.FUNC_ADD,[Nd]:n.FUNC_SUBTRACT,[Ud]:n.FUNC_REVERSE_SUBTRACT};ue[Fd]=n.MIN,ue[kd]=n.MAX;let rt={[Od]:n.ZERO,[Bd]:n.ONE,[zd]:n.SRC_COLOR,[Ru]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[Wd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[Gd]:n.ONE_MINUS_SRC_COLOR,[Cu]:n.ONE_MINUS_SRC_ALPHA,[Xd]:n.ONE_MINUS_DST_COLOR,[Vd]:n.ONE_MINUS_DST_ALPHA,[qd]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[Jd]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(U,ft,at,Nt,Tt,Ct,se,Ae,bt,oe){if(U===ar){m===!0&&(At(n.BLEND),m=!1);return}if(m===!1&&(kt(n.BLEND),m=!0),U!==Dd){if(U!==p||oe!==L){if((v!==or||R!==or)&&(n.blendEquation(n.FUNC_ADD),v=or,R=or),oe)switch(U){case sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tu:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",U);break}else switch(U){case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Au:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",U);break}T=null,S=null,E=null,x=null,M.set(0,0,0),F=0,p=U,L=oe}return}Tt=Tt||ft,Ct=Ct||at,se=se||Nt,(ft!==v||Tt!==R)&&(n.blendEquationSeparate(ue[ft],ue[Tt]),v=ft,R=Tt),(at!==T||Nt!==S||Ct!==E||se!==x)&&(n.blendFuncSeparate(rt[at],rt[Nt],rt[Ct],rt[se]),T=at,S=Nt,E=Ct,x=se),(Ae.equals(M)===!1||bt!==F)&&(n.blendColor(Ae.r,Ae.g,Ae.b,bt),M.copy(Ae),F=bt),p=U,L=!1}function nt(U,ft){U.side===li?At(n.CULL_FACE):kt(n.CULL_FACE);let at=U.side===Tn;ft&&(at=!at),Mt(at),U.blending===sa&&U.transparent===!1?yt(ar):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Nt=U.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Zt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?kt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function xt(U){U!==Id?(kt(n.CULL_FACE),U!==H&&(U===Eu?n.cullFace(n.BACK):U===Pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),H=U}function qt(U){U!==j&&($&&n.lineWidth(U),j=U)}function Zt(U,ft,at){U?(kt(n.POLYGON_OFFSET_FILL),(N!==ft||K!==at)&&(N=ft,K=at,a.getReversed()&&(ft=-ft,at=-at),n.polygonOffset(ft,at))):At(n.POLYGON_OFFSET_FILL)}function ie(U){U?kt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function ce(U){U===void 0&&(U=n.TEXTURE0+it-1),lt!==U&&(n.activeTexture(U),lt=U)}function xe(U,ft,at){at===void 0&&(lt===null?at=n.TEXTURE0+it-1:at=lt);let Nt=ot[at];Nt===void 0&&(Nt={type:void 0,texture:void 0},ot[at]=Nt),(Nt.type!==U||Nt.texture!==ft)&&(lt!==at&&(n.activeTexture(at),lt=at),n.bindTexture(U,ft||ee[U]),Nt.type=U,Nt.texture=ft)}function G(){let U=ot[lt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function rn(){try{n.compressedTexImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function Ze(){try{n.texSubImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function wt(){try{n.texSubImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function ht(){try{n.compressedTexSubImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function jt(){try{n.texStorage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function C(){try{n.texStorage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function b(){try{n.texImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function gt(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function dt(U,ft){d[U]!==ft&&(n.pixelStorei(U,ft),d[U]=ft)}function Rt(U){W.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function St(U){Et.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Et.copy(U))}function V(U,ft){let at=c.get(ft);at===void 0&&(at=new WeakMap,c.set(ft,at));let Nt=at.get(U);Nt===void 0&&(Nt=n.getUniformBlockIndex(ft,U.name),n.uniformBlockBinding(ft,Nt,Nt),at.set(U,Nt))}function ut(U,ft,at){let Tt=c.get(ft).get(U);l[Tt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,at),l[Tt]=at)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},lt=null,ot={},f={},l={},u=new WeakMap,g=[],_=null,m=!1,p=null,v=null,T=null,S=null,R=null,E=null,x=null,M=new re(0,0,0),F=0,L=!1,O=null,H=null,j=null,N=null,K=null,W.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:kt,disable:At,bindFramebuffer:Fe,drawBuffers:ae,useProgram:me,setBlending:yt,setMaterial:nt,setFlipSided:Mt,setCullFace:xt,setLineWidth:qt,setPolygonOffset:Zt,setScissorTest:ie,activeTexture:ce,bindTexture:xe,unbindTexture:G,compressedTexImage2D:rn,compressedTexImage3D:Te,texImage2D:b,texImage3D:q,pixelStorei:dt,getParameter:gt,updateUBOMapping:V,uniformBlockBinding:ut,texStorage2D:jt,texStorage3D:C,texSubImage2D:Ze,texSubImage3D:wt,compressedTexSubImage2D:X,compressedTexSubImage3D:ht,scissor:Rt,viewport:St,reset:Dt}}function kv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return m?new OffscreenCanvas(C,b):Ga("canvas")}function v(C,b,q){let gt=1,dt=jt(C);if((dt.width>q||dt.height>q)&&(gt=q/Math.max(dt.width,dt.height)),gt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Rt=Math.floor(gt*dt.width),St=Math.floor(gt*dt.height);f===void 0&&(f=p(Rt,St));let V=b?p(Rt,St):f;return V.width=Rt,V.height=St,V.getContext("2d").drawImage(C,0,0,Rt,St),de("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Rt+"x"+St+")."),V}else return"data"in C&&de("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),C;return C}function T(C){return C.generateMipmaps}function S(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,b,q,gt,dt,Rt=!1){if(C!==null){if(n[C]!==void 0)return n[C];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;gt&&(St=t.get("EXT_texture_norm16"),St||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=b;if(b===n.RED&&(q===n.FLOAT&&(V=n.R32F),q===n.HALF_FLOAT&&(V=n.R16F),q===n.UNSIGNED_BYTE&&(V=n.R8),q===n.UNSIGNED_SHORT&&St&&(V=St.R16_EXT),q===n.SHORT&&St&&(V=St.R16_SNORM_EXT)),b===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.R8UI),q===n.UNSIGNED_SHORT&&(V=n.R16UI),q===n.UNSIGNED_INT&&(V=n.R32UI),q===n.BYTE&&(V=n.R8I),q===n.SHORT&&(V=n.R16I),q===n.INT&&(V=n.R32I)),b===n.RG&&(q===n.FLOAT&&(V=n.RG32F),q===n.HALF_FLOAT&&(V=n.RG16F),q===n.UNSIGNED_BYTE&&(V=n.RG8),q===n.UNSIGNED_SHORT&&St&&(V=St.RG16_EXT),q===n.SHORT&&St&&(V=St.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RG8UI),q===n.UNSIGNED_SHORT&&(V=n.RG16UI),q===n.UNSIGNED_INT&&(V=n.RG32UI),q===n.BYTE&&(V=n.RG8I),q===n.SHORT&&(V=n.RG16I),q===n.INT&&(V=n.RG32I)),b===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RGB8UI),q===n.UNSIGNED_SHORT&&(V=n.RGB16UI),q===n.UNSIGNED_INT&&(V=n.RGB32UI),q===n.BYTE&&(V=n.RGB8I),q===n.SHORT&&(V=n.RGB16I),q===n.INT&&(V=n.RGB32I)),b===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),q===n.UNSIGNED_INT&&(V=n.RGBA32UI),q===n.BYTE&&(V=n.RGBA8I),q===n.SHORT&&(V=n.RGBA16I),q===n.INT&&(V=n.RGBA32I)),b===n.RGB&&(q===n.UNSIGNED_SHORT&&St&&(V=St.RGB16_EXT),q===n.SHORT&&St&&(V=St.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),b===n.RGBA){let ut=Rt?za:Be.getTransfer(dt);q===n.FLOAT&&(V=n.RGBA32F),q===n.HALF_FLOAT&&(V=n.RGBA16F),q===n.UNSIGNED_BYTE&&(V=ut===Ke?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&St&&(V=St.RGBA16_EXT),q===n.SHORT&&St&&(V=St.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function x(C,b){let q;return C?b===null||b===Ui||b===cr?q=n.DEPTH24_STENCIL8:b===yi?q=n.DEPTH32F_STENCIL8:b===aa&&(q=n.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ui||b===cr?q=n.DEPTH_COMPONENT24:b===yi?q=n.DEPTH_COMPONENT32F:b===aa&&(q=n.DEPTH_COMPONENT16),q}function M(C,b){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dn&&C.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function F(C){let b=new WeakRef(C);i.get(C).__ref=b,g.add(b),_.register(C,b,b)}function L(C){let b=i.get(C).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function O(C){j(C.target)}function H(C){N(C.target)}function j(C){C.removeEventListener("dispose",O),L(C),it(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function N(C){C.removeEventListener("dispose",H),L(C),pt(C)}function K(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):j(b))}g.clear(),d.clear()}function it(C){let b=i.get(C);if(b.__webglInit===void 0)return;let q=C.source,gt=u.get(q);if(gt){let dt=gt[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&$(C),Object.keys(gt).length===0&&u.delete(q)}i.remove(C)}function $(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let q=C.source,gt=u.get(q);delete gt[b.__cacheKey],a.memory.textures--}function pt(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&j(q),C.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(b.__webglFramebuffer[dt]))for(let Rt=0;Rt<b.__webglFramebuffer[dt].length;Rt++)n.deleteFramebuffer(b.__webglFramebuffer[dt][Rt]);else n.deleteFramebuffer(b.__webglFramebuffer[dt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[dt])}else{if(Array.isArray(b.__webglFramebuffer))for(let dt=0;dt<b.__webglFramebuffer.length;dt++)n.deleteFramebuffer(b.__webglFramebuffer[dt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let dt=0;dt<b.__webglColorRenderbuffer.length;dt++)b.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[dt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let gt=C.textures;for(let dt=0,Rt=gt.length;dt<Rt;dt++){let St=i.get(gt[dt]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(gt[dt])}i.remove(C)}let Q=0;function lt(){Q=0}function ot(){return Q}function Ht(C){Q=C}function Gt(){let C=Q;return C>=s.maxTextures&&de("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,C}function W(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Et(C,b){let q=i.get(C);if(C.isVideoTexture&&X(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let gt=C.image;if(gt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(q,C,b);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+b)}function Lt(C,b){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){nt(q,C,b);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+b)}function ee(C,b){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){nt(q,C,b);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+b)}function kt(C,b){let q=i.get(C);if(C.version>0&&q.__version!==C.version){Mt(q,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+b)}let At={[Br]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Gl]:n.MIRRORED_REPEAT},Fe={[Dn]:n.NEAREST,[Qd]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},ae={[ip]:n.NEVER,[Xu]:n.ALWAYS,[sp]:n.LESS,[Vu]:n.LEQUAL,[rp]:n.EQUAL,[Wu]:n.GEQUAL,[ap]:n.GREATER,[op]:n.NOTEQUAL};function me(C,b){if(b.type===yi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Gn||b.magFilter===_c||b.magFilter===yo||b.magFilter===_s||b.minFilter===Gn||b.minFilter===_c||b.minFilter===yo||b.minFilter===_s)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,At[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,At[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,At[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Fe[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Fe[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dn||b.minFilter!==yo&&b.minFilter!==_s||b.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ue(C,b){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",O),F(b));let gt=b.source,dt=u.get(gt);dt===void 0&&(dt={},u.set(gt,dt));let Rt=W(b);if(Rt!==C.__cacheKey){dt[Rt]===void 0&&(dt[Rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),dt[Rt].usedTimes++;let St=dt[C.__cacheKey];St!==void 0&&(dt[C.__cacheKey].usedTimes--,St.usedTimes===0&&$(b)),C.__cacheKey=Rt,C.__webglTexture=dt[Rt].texture}return q}function rt(C,b,q){return Math.floor(Math.floor(C/q)/b)}function yt(C,b,q,gt){let Rt=C.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,q,gt,b.data);else{Rt.sort((U,ft)=>U.start-ft.start);let St=0;for(let U=1;U<Rt.length;U++){let ft=Rt[St],at=Rt[U],Nt=ft.start+ft.count,Tt=rt(at.start,b.width,4),Ct=rt(ft.start,b.width,4);at.start<=Nt+1&&Tt===Ct&&rt(at.start+at.count-1,b.width,4)===Tt?ft.count=Math.max(ft.count,at.start+at.count-ft.start):(++St,Rt[St]=at)}Rt.length=St+1;let V=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let U=0,ft=Rt.length;U<ft;U++){let at=Rt[U],Nt=Math.floor(at.start/4),Tt=Math.ceil(at.count/4),Ct=Nt%b.width,se=Math.floor(Nt/b.width),Ae=Tt,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,se),e.texSubImage2D(n.TEXTURE_2D,0,Ct,se,Ae,bt,q,gt,b.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,V),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function nt(C,b,q){let gt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(gt=n.TEXTURE_3D);let dt=ue(C,b),Rt=b.source;e.bindTexture(gt,C.__webglTexture,n.TEXTURE0+q);let St=i.get(Rt);if(Rt.version!==St.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let bt=Be.getPrimaries(Be.workingColorSpace),oe=b.colorSpace===vs?null:Be.getPrimaries(b.colorSpace),be=b.colorSpace===vs||bt===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ut=v(b.image,!1,s.maxTextureSize);ut=ht(b,ut);let Dt=r.convert(b.format,b.colorSpace),U=r.convert(b.type),ft=E(b.internalFormat,Dt,U,b.normalized,b.colorSpace,b.isVideoTexture);me(gt,b);let at,Nt=b.mipmaps,Tt=b.isVideoTexture!==!0,Ct=St.__version===void 0||dt===!0,se=Rt.dataReady,Ae=M(b,ut);if(b.isDepthTexture)ft=x(b.format===ys,b.type),Ct&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,ft,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Dt,U,null));else if(b.isDataTexture)if(Nt.length>0){Tt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Ae,ft,Nt[0].width,Nt[0].height);for(let bt=0,oe=Nt.length;bt<oe;bt++)at=Nt[bt],Tt?se&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,U,at.data):e.texImage2D(n.TEXTURE_2D,bt,ft,at.width,at.height,0,Dt,U,at.data);b.generateMipmaps=!1}else Tt?(Ct&&e.texStorage2D(n.TEXTURE_2D,Ae,ft,ut.width,ut.height),se&&yt(b,ut,Dt,U)):e.texImage2D(n.TEXTURE_2D,0,ft,ut.width,ut.height,0,Dt,U,ut.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Tt&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ft,Nt[0].width,Nt[0].height,ut.depth);for(let bt=0,oe=Nt.length;bt<oe;bt++)if(at=Nt[bt],b.format!==ki)if(Dt!==null)if(Tt){if(se)if(b.layerUpdates.size>0){let be=ju(at.width,at.height,b.format,b.type);for(let Vt of b.layerUpdates){let qe=at.data.subarray(Vt*be/at.data.BYTES_PER_ELEMENT,(Vt+1)*be/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,Vt,at.width,at.height,1,Dt,qe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,at.width,at.height,ut.depth,Dt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,ft,at.width,at.height,ut.depth,0,at.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?se&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,at.width,at.height,ut.depth,Dt,U,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,ft,at.width,at.height,ut.depth,0,Dt,U,at.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Tt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Ae,ft,Nt[0].width,Nt[0].height);for(let bt=0,oe=Nt.length;bt<oe;bt++)at=Nt[bt],b.format!==ki?Dt!==null?Tt?se&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,ft,at.width,at.height,0,at.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?se&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,U,at.data):e.texImage2D(n.TEXTURE_2D,bt,ft,at.width,at.height,0,Dt,U,at.data)}else if(b.isDataArrayTexture)if(Tt){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ft,ut.width,ut.height,ut.depth),se)if(b.layerUpdates.size>0){let bt=ju(ut.width,ut.height,b.format,b.type);for(let oe of b.layerUpdates){let be=ut.data.subarray(oe*bt/ut.data.BYTES_PER_ELEMENT,(oe+1)*bt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,ut.width,ut.height,1,Dt,U,be)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Dt,U,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,ut.width,ut.height,ut.depth,0,Dt,U,ut.data);else if(b.isData3DTexture)Tt?(Ct&&e.texStorage3D(n.TEXTURE_3D,Ae,ft,ut.width,ut.height,ut.depth),se&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Dt,U,ut.data)):e.texImage3D(n.TEXTURE_3D,0,ft,ut.width,ut.height,ut.depth,0,Dt,U,ut.data);else if(b.isFramebufferTexture){if(Ct)if(Tt)e.texStorage2D(n.TEXTURE_2D,Ae,ft,ut.width,ut.height);else{let bt=ut.width,oe=ut.height;for(let be=0;be<Ae;be++)e.texImage2D(n.TEXTURE_2D,be,ft,bt,oe,0,Dt,U,null),bt>>=1,oe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let bt=n.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),ut.parentNode!==bt){bt.appendChild(ut),d.add(b),bt.onpaint=oe=>{let be=oe.changedElements;for(let Vt of d)be.includes(Vt.image)&&(Vt.needsUpdate=!0)},bt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ut);else{let be=n.RGBA,Vt=n.RGBA,qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,be,Vt,qe,ut)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Tt&&Ct){let bt=jt(Nt[0]);e.texStorage2D(n.TEXTURE_2D,Ae,ft,bt.width,bt.height)}for(let bt=0,oe=Nt.length;bt<oe;bt++)at=Nt[bt],Tt?se&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,Dt,U,at):e.texImage2D(n.TEXTURE_2D,bt,ft,Dt,U,at);b.generateMipmaps=!1}else if(Tt){if(Ct){let bt=jt(ut);e.texStorage2D(n.TEXTURE_2D,Ae,ft,bt.width,bt.height)}se&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,U,ut)}else e.texImage2D(n.TEXTURE_2D,0,ft,Dt,U,ut);T(b)&&b.mipmapsAutoUpdate===!0&&S(gt),St.__version=Rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Mt(C,b,q){if(b.image.length!==6)return;let gt=ue(C,b),dt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);let Rt=i.get(dt);if(dt.version!==Rt.__version||gt===!0){e.activeTexture(n.TEXTURE0+q);let St=Be.getPrimaries(Be.workingColorSpace),V=b.colorSpace===vs?null:Be.getPrimaries(b.colorSpace),ut=b.colorSpace===vs||St===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let Vt=0;Vt<6;Vt++)!Dt&&!U?ft[Vt]=v(b.image[Vt],!0,s.maxCubemapSize):ft[Vt]=U?b.image[Vt].image:b.image[Vt],ft[Vt]=ht(b,ft[Vt]);let at=ft[0],Nt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),Ct=E(b.internalFormat,Nt,Tt,b.normalized,b.colorSpace),se=b.isVideoTexture!==!0,Ae=Rt.__version===void 0||gt===!0,bt=dt.dataReady,oe=M(b,at);me(n.TEXTURE_CUBE_MAP,b);let be;if(b.isDepthTexture){if(Ct=x(b.format===ys,b.type),Ae)if(se)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ct,at.width,at.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ct,at.width,at.height,0,Nt,Tt,null)}else if(Dt){se&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Ct,at.width,at.height);for(let Vt=0;Vt<6;Vt++){be=ft[Vt].mipmaps;for(let qe=0;qe<be.length;qe++){let gn=be[qe];b.format!==ki?Nt!==null?se?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,qe,0,0,gn.width,gn.height,Nt,gn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,qe,Ct,gn.width,gn.height,0,gn.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,qe,0,0,gn.width,gn.height,Nt,Tt,gn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,qe,Ct,gn.width,gn.height,0,Nt,Tt,gn.data)}}}else{if(be=b.mipmaps,se&&Ae){be.length>0&&oe++;let Vt=jt(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Ct,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(U){se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,ft[Vt].width,ft[Vt].height,Nt,Tt,ft[Vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ct,ft[Vt].width,ft[Vt].height,0,Nt,Tt,ft[Vt].data);for(let qe=0;qe<be.length;qe++){let Bi=be[qe].image[Vt].image;se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,qe+1,0,0,Bi.width,Bi.height,Nt,Tt,Bi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,qe+1,Ct,Bi.width,Bi.height,0,Nt,Tt,Bi.data)}}else{se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Nt,Tt,ft[Vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ct,Nt,Tt,ft[Vt]);for(let qe=0;qe<be.length;qe++){let gn=be[qe];se?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,qe+1,0,0,Nt,Tt,gn.image[Vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,qe+1,Ct,Nt,Tt,gn.image[Vt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Rt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function xt(C,b,q,gt,dt,Rt){let St=r.convert(q.format,q.colorSpace),V=r.convert(q.type),ut=E(q.internalFormat,St,V,q.normalized,q.colorSpace),Dt=i.get(b),U=i.get(q);if(U.__renderTarget=b,!Dt.__hasExternalTextures){let ft=Math.max(1,b.width>>Rt),at=Math.max(1,b.height>>Rt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,Rt,ut,ft,at,b.depth,0,St,V,null):e.texImage2D(dt,Rt,ut,ft,at,0,St,V,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),wt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,dt,U.__webglTexture,0,Ze(b)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,dt,U.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(C,b,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let gt=b.depthTexture,dt=gt&&gt.isDepthTexture?gt.type:null,Rt=x(b.stencilBuffer,dt),St=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(b),Rt,b.width,b.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(b),Rt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,C)}else{let gt=b.textures;for(let dt=0;dt<gt.length;dt++){let Rt=gt[dt],St=r.convert(Rt.format,Rt.colorSpace),V=r.convert(Rt.type),ut=E(Rt.internalFormat,St,V,Rt.normalized,Rt.colorSpace);wt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(b),ut,b.width,b.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(b),ut,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ut,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(C,b,q){let gt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(b.depthTexture);dt.__renderTarget=b;let Rt=gt?b.depthTexture.image[0]:b.depthTexture.image;(!dt.__webglTexture||Rt.width!==b.width||Rt.height!==b.height)&&(Rt.width=b.width,Rt.height=b.height,b.depthTexture.needsUpdate=!0),gt?kt(b.depthTexture,0):Et(b.depthTexture,0);let St=dt.__webglTexture,V=Ze(b),ut=gt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Dt=b.depthTexture.format===ys?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ds)wt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,ut,St,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,ut,St,0);else if(b.depthTexture.format===ys)wt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,ut,St,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,ut,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(C){let b=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let gt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),gt){let dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,gt.removeEventListener("dispose",dt)};gt.addEventListener("dispose",dt),b.__depthDisposeCallback=dt}b.__boundDepthTexture=gt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let gt=0;gt<6;gt++)Zt(b.__webglFramebuffer[gt],C,gt);else C.texture.mipmaps.length>0?Zt(b.__webglFramebuffer[0],C,0):Zt(b.__webglFramebuffer,C,0);else if(q){b.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[gt]),b.__webglDepthbuffer[gt]===void 0)b.__webglDepthbuffer[gt]=n.createRenderbuffer(),qt(b.__webglDepthbuffer[gt],C,!1);else{let dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=b.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Rt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),qt(b.__webglDepthbuffer,C,!1);else{let dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,b,q){let gt=i.get(C);b!==void 0&&xt(gt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ie(C)}function xe(C){let b=C.texture,q=i.get(C),gt=i.get(b);C.addEventListener("dispose",H),F(C);let dt=C.textures,Rt=C.isWebGLCubeRenderTarget===!0,St=dt.length>1;if(St||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=b.version,a.memory.textures++),Rt){q.__webglFramebuffer=[];for(let V=0;V<6;V++)if(b.mipmaps.length>0){q.__webglFramebuffer[V]=[];for(let ut=0;ut<b.mipmaps.length;ut++)q.__webglFramebuffer[V][ut]=n.createFramebuffer()}else q.__webglFramebuffer[V]=n.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let V=0;V<b.mipmaps.length;V++)q.__webglFramebuffer[V]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(St)for(let V=0,ut=dt.length;V<ut;V++){let Dt=i.get(dt[V]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&wt(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let V=0;V<dt.length;V++){let ut=dt[V];q.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[V]);let Dt=r.convert(ut.format,ut.colorSpace),U=r.convert(ut.type),ft=E(ut.internalFormat,Dt,U,ut.normalized,ut.colorSpace,C.isXRRenderTarget===!0),at=Ze(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ft,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,q.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),me(n.TEXTURE_CUBE_MAP,b);for(let V=0;V<6;V++)if(b.mipmaps.length>0)for(let ut=0;ut<b.mipmaps.length;ut++)xt(q.__webglFramebuffer[V][ut],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,ut);else xt(q.__webglFramebuffer[V],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);T(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(St){for(let V=0,ut=dt.length;V<ut;V++){let Dt=dt[V],U=i.get(Dt),ft=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,U.__webglTexture),me(ft,Dt),xt(q.__webglFramebuffer,C,Dt,n.COLOR_ATTACHMENT0+V,ft,0),T(Dt)&&S(ft)}e.unbindTexture()}else{let V=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(V=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,gt.__webglTexture),me(V,b),b.mipmaps.length>0)for(let ut=0;ut<b.mipmaps.length;ut++)xt(q.__webglFramebuffer[ut],C,b,n.COLOR_ATTACHMENT0,V,ut);else xt(q.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,V,0);T(b)?S(V):b.mipmaps.length>0&&n.texParameteri(V,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ie(C)}function G(C){let b=C.textures;for(let q=0,gt=b.length;q<gt;q++){let dt=b[q];if(T(dt)&&dt.mipmapsAutoUpdate===!0){let Rt=R(C),St=i.get(dt).__webglTexture;e.bindTexture(Rt,St),S(Rt),e.unbindTexture()}}}let rn=[];function Te(C){if(C.samples>0){if(wt(C)===!1){let b=C.textures,q=C.width,gt=C.height,dt=n.COLOR_BUFFER_BIT,Rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(C),V=b.length>1;if(V)for(let Dt=0;Dt<b.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[Dt]);let U=i.get(b[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,gt,0,0,q,gt,dt,n.NEAREST),l===!0&&(rn.length=0,rn.push(n.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&rn.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let Dt=0;Dt<b.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,St.__webglColorRenderbuffer[Dt]);let U=i.get(b[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ze(C){return Math.min(s.maxSamples,C.samples)}function wt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function X(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function ht(C,b){let q=C.colorSpace,gt=C.format,dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Ba&&q!==vs&&(Be.getTransfer(q)===Ke?(gt!==ki||dt!==qn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",q)),b}function jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=lt,this.getTextureUnits=ot,this.setTextureUnits=Ht,this.setTexture2D=Et,this.setTexture2DArray=Lt,this.setTexture3D=ee,this.setTextureCube=kt,this.rebindTextures=ce,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=wt,this.dispose=K}function Ov(n,t){function e(i,s=vs){let r,a=Be.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return n.BYTE;if(i===Ou)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===yc)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Fi)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===Hu)return n.RGB;if(i===ki)return n.RGBA;if(i===ds)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===Sc)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===Ec)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===vo||i===Mo||i===So||i===bo)if(a===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ac||i===wc||i===Rc||i===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Eo||i===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Pc)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return r.COMPRESSED_RG11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===kc||i===Oc||i===Bc||i===zc||i===Gc||i===Hc||i===Vc||i===Wc||i===Xc||i===Yc||i===qc||i===Zc||i===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jc||i===$c||i===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jc)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===th||i===To||i===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ji({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,_=typeof XRWebGLBinding<"u",m=new df,p={},v=e.getContextAttributes(),T=null,S=null,R=[],E=[],x=new vt,M=null,F=null,L=new Ln;L.viewport=new an;let O=new Ln;O.viewport=new an;let H=[L,O],j=new dc,N=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Et=R[W];return Et===void 0&&(Et=new Wr,R[W]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(W){let Et=R[W];return Et===void 0&&(Et=new Wr,R[W]=Et),Et.getGripSpace()},this.getHand=function(W){let Et=R[W];return Et===void 0&&(Et=new Wr,R[W]=Et),Et.getHandSpace()};function it(W){let Et=E.indexOf(W.inputSource);if(Et===-1)return;let Lt=R[Et];Lt!==void 0&&(Lt.update(W.inputSource,W.frame,c||a),Lt.dispatchEvent({type:W.type,data:W.inputSource}))}function $(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",pt);for(let W=0;W<R.length;W++){let Et=E[W];Et!==null&&(E[W]=null,R[W].disconnect(Et))}N=null,K=null,m.reset();for(let W in p)delete p[W];if(t.setRenderTarget(T),u=null,f=null,d=null,s=null,S=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),F!==null){let W=F.camera;W.fov=F.fov,W.zoom=F.zoom,W.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",$),s.addEventListener("inputsourceschange",pt),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,ee=null,kt=null;v.depth&&(kt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=v.stencil?ys:ds,ee=v.stencil?cr:Ui);let At={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new si(f.textureWidth,f.textureHeight,{format:ki,type:qn,depthTexture:new ms(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new si(u.framebufferWidth,u.framebufferHeight,{format:ki,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pt(W){for(let Et=0;Et<W.removed.length;Et++){let Lt=W.removed[Et],ee=E.indexOf(Lt);ee>=0&&(E[ee]=null,R[ee].disconnect(Lt))}for(let Et=0;Et<W.added.length;Et++){let Lt=W.added[Et],ee=E.indexOf(Lt);if(ee===-1){for(let At=0;At<R.length;At++)if(At>=E.length){E.push(Lt),ee=At;break}else if(E[At]===null){E[At]=Lt,ee=At;break}if(ee===-1)break}let kt=R[ee];kt&&kt.connect(Lt)}}function Q(W,Et){Et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Et=W.near,Lt=W.far;m.texture!==null&&(m.depthNear>0&&(Et=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),j.near=O.near=L.near=Et,j.far=O.far=L.far=Lt,(N!==j.near||K!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),N=j.near,K=j.far),j.layers.mask=W.layers.mask|6,L.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let ee=W.parent,kt=j.cameras;Q(j,ee);for(let At=0;At<kt.length;At++)Q(kt[At],ee);j.projectionMatrix.copy(L.projectionMatrix),j.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&W.isPerspectiveCamera&&(F={camera:W,fov:W.fov,zoom:W.zoom}),lt(W,j,ee)};function lt(W,Et,Lt){Lt===null?W.matrix.copy(Et.matrixWorld):(W.matrix.copy(Lt.matrixWorld),W.matrix.invert(),W.matrix.multiply(Et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Et.projectionMatrix),W.projectionMatrixInverse.copy(Et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Vl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(W){return p[W]};let ot=null;function Ht(W,Et){if(h=Et.getViewerPose(c||a),g=Et,h!==null){let Lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let ee=!1;Lt.length!==j.cameras.length&&(j.cameras.length=0,ee=!0);for(let ae=0;ae<Lt.length;ae++){let me=Lt[ae],ue=null;if(u!==null)ue=u.getViewport(me);else{let yt=d.getViewSubImage(f,me);ue=yt.viewport,ae===0&&(t.setRenderTargetTextures(S,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(S))}let rt=H[ae];rt===void 0&&(rt=new Ln,rt.layers.enable(ae),rt.viewport=new an,H[ae]=rt),rt.matrix.fromArray(me.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(me.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ue.x,ue.y,ue.width,ue.height),ae===0&&(j.matrix.copy(rt.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),ee===!0&&j.cameras.push(rt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ae=d.getDepthInformation(Lt[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(kt&&kt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let ae=0;ae<Lt.length;ae++){let me=Lt[ae].camera;if(me){let ue=p[me];ue||(ue=new ja,p[me]=ue);let rt=d.getCameraImage(me);ue.sourceTexture=rt}}}}for(let Lt=0;Lt<R.length;Lt++){let ee=E[Lt],kt=R[Lt];ee!==null&&kt!==void 0&&kt.update(ee,Et,c||a)}ot&&ot(W,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),g=null}let Gt=new Xp;Gt.setAnimationLoop(Ht),this.setAnimationLoop=function(W){ot=W},this.dispose=function(){}}},Gv=new Ye,em=new ye;em.set(-1,0,0,0,1,0,0,0,1);function Hv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ku(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,S=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(em),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vv(n,t,e,i){let s={},r={};function a(v,T){let S=T.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,T){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(v,R);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let T=n.createBuffer(),S=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],S=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,x=S.length;E<x;E++){let M=S[E];if(Array.isArray(M))for(let F=0,L=M.length;F<L;F++)h(M[F],E,F,R);else h(M,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,S,R){if(f(v,T,S,R)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let F=0;F<x.length;F++){let L=x[F],O=_(L,!0);d(L,v.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function d(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function f(v,T,S,R){let E=v.value,x=T+"_"+S;if(Array.isArray(E)){R[x]===void 0&&(R[x]=[]);let M=R[x],F=!1;for(let L=0;L<E.length;L++)u(E[L],M,L)===!0&&(F=!0);return F}return u(E,R,x)}function u(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{let R=T[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let T=v.uniforms,S=0,R=16;for(let x=0,M=T.length;x<M;x++){let F=Array.isArray(T[x])?T[x]:[T[x]];for(let L=0,O=F.length;L<O;L++){let H=F[L],j=Array.isArray(H.value)?H.value:[H.value],N=Array.isArray(T[x])||Array.isArray(H.value),K=S;for(let $=0,pt=j.length;$<pt;$++){let Q=j[$],lt=_(Q,N),ot=S%R,Ht=ot%lt.boundary,Gt=ot+Ht;S+=Ht,Gt!==0&&R-Gt<lt.storage&&(S+=R-Gt),$===0&&(K=S),S+=lt.storage}let it=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new it((S-K)/Float32Array.BYTES_PER_ELEMENT),H.__offset=K}}let E=S%R;return E>0&&(S+=R-E),v.__size=S,v.__cache={},this}function _(v,T){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):de("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function Xv(){return ji===null&&(ji=new Za(Wv,16,16,Os,Fi),ji.name="DFG_LUT",ji.minFilter=Gn,ji.magFilter=Gn,ji.wrapS=Yi,ji.wrapT=Yi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var rh=class{constructor(t={}){let{canvas:e=lp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=qn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=u,m=new Set([Tc,Ec,bc]),p=new Set([qn,Ui,aa,cr,vc,Mc]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},R=null,E=null,x=[],M=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,O=!1,H=null,j=null,N=null,K=null;this._outputColorSpace=Un;let it=0,$=0,pt=null,Q=-1,lt=null,ot=new an,Ht=new an,Gt=null,W=new re(0),Et=0,Lt=e.width,ee=e.height,kt=1,At=null,Fe=null,ae=new an(0,0,Lt,ee),me=new an(0,0,Lt,ee),ue=!1,rt=new Ps,yt=new ql,nt=!1,Mt=!1,xt=new Ye,qt=new B,Zt=new an,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function xe(){return pt===null?kt:1}let G=i;function rn(A,z){return e.getContext(A,z)}let Te,Ze,wt,X,ht,jt,C,b,q,gt,dt,Rt,St,V,ut,Dt,U,ft,at,Nt,Tt,Ct,se;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",be,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),G===null){let z="webgl2";if(G=rn(z,A),G===null)throw rn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(A){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",be,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),fe("WebGLRenderer: "+A.message),A}function Ae(){Te=new ny(G),Te.init(),Tt=new Ov(G,Te),Ze=new X_(G,Te,t,Tt),wt=new Fv(G,Te),Ze.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),j=G.createFramebuffer(),N=G.createFramebuffer(),K=G.createFramebuffer(),X=new ry(G),ht=new Sv,jt=new kv(G,Te,wt,ht,Ze,Tt,X),C=new ey(L),b=new og(G),Ct=new V_(G,b),q=new iy(G,b,X,Ct),gt=new oy(G,q,b,Ct,X),ft=new ay(G,Ze,jt),ut=new Y_(ht),dt=new Mv(L,C,Te,Ze,Ct,ut),Rt=new Hv(L,ht),St=new Ev,V=new Iv(Te),U=new H_(L,C,wt,gt,g,l),Dt=new Uv(L,gt,Ze),se=new Vv(G,X,Ze,wt),at=new W_(G,Te,X),Nt=new sy(G,Te,X),X.programs=dt.programs,L.capabilities=Ze,L.extensions=Te,L.properties=ht,L.renderLists=St,L.shadowMap=Dt,L.state=wt,L.info=X}_!==qn&&(F=new cy(_,e.width,e.height,o,s,r));let bt=new pf(L,G);this.xr=bt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=Te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return kt},this.setPixelRatio=function(A){A!==void 0&&(kt=A,this.setSize(Lt,ee,!1))},this.getSize=function(A){return A.set(Lt,ee)},this.setSize=function(A,z,st=!0){if(bt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=A,ee=z,e.width=Math.floor(A*kt),e.height=Math.floor(z*kt),st===!0&&(e.style.width=A+"px",e.style.height=z+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Lt*kt,ee*kt).floor()},this.setDrawingBufferSize=function(A,z,st){Lt=A,ee=z,kt=st,e.width=Math.floor(A*st),e.height=Math.floor(z*st),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===qn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ot)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,z,st,J){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,z,st,J),wt.viewport(ot.copy(ae).multiplyScalar(xe()).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,z,st,J){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,z,st,J),wt.scissor(Ht.copy(me).multiplyScalar(xe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(A){wt.setScissorTest(ue=A)},this.setOpaqueSort=function(A){At=A},this.setTransparentSort=function(A){Fe=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,st=!0){let J=0;if(A){let Y=!1;if(pt!==null){let It=pt.texture.format;Y=m.has(It)}if(Y){let It=pt.texture.type,Yt=p.has(It),Ut=U.getClearColor(),Wt=U.getClearAlpha(),ne=Ut.r,_e=Ut.g,Pe=Ut.b;Yt?(v[0]=ne,v[1]=_e,v[2]=Pe,v[3]=Wt,G.clearBufferuiv(G.COLOR,0,v)):(T[0]=ne,T[1]=_e,T[2]=Pe,T[3]=Wt,G.clearBufferiv(G.COLOR,0,T))}else J|=G.COLOR_BUFFER_BIT}z&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",be,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),U.dispose(),St.dispose(),V.dispose(),jt.dispose(),ht.dispose(),C.dispose(),gt.dispose(),q.dispose(),Ct.dispose(),se.dispose(),dt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Ko),bt.removeEventListener("sessionend",Jo),is.stop()};function oe(A){A.preventDefault(),Ha("WebGLRenderer: Context Lost."),O=!0}function be(){Ha("WebGLRenderer: Context Restored."),O=!1;let A=X.autoReset,z=Dt.enabled,st=Dt.autoUpdate,J=Dt.needsUpdate,Y=Dt.type;Ae(),X.autoReset=A,Dt.enabled=z,Dt.autoUpdate=st,Dt.needsUpdate=J,Dt.type=Y}function Vt(A){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qe(A){let z=A.target;z.removeEventListener("dispose",qe),gn(z)}function gn(A){Bi(A),ht.remove(A)}function Bi(A){let z=ht.get(A).programs;z!==void 0&&(z.forEach(function(st){dt.releaseProgram(st)}),A.isShaderMaterial&&dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,st,J,Y,It){z===null&&(z=ie);let Yt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ut=Lh(A,z,st,J,Y);wt.setMaterial(J,Yt);let Wt=st.index,ne=1;if(J.wireframe===!0){if(Wt=q.getWireframeAttribute(st),Wt===void 0)return;ne=2}let _e=st.drawRange,Pe=st.attributes.position,Qt=_e.start*ne,Le=(_e.start+_e.count)*ne;It!==null&&(Qt=Math.max(Qt,It.start*ne),Le=Math.min(Le,(It.start+It.count)*ne)),Wt!==null?(Qt=Math.max(Qt,0),Le=Math.min(Le,Wt.count)):Pe!=null&&(Qt=Math.max(Qt,0),Le=Math.min(Le,Pe.count));let Ce=Le-Qt;if(Ce<0||Ce===1/0)return;Ct.setup(Y,J,Ut,st,Wt);let We,ke=at;if(Wt!==null&&(We=b.get(Wt),ke=Nt,ke.setIndex(We)),Y.isMesh)J.wireframe===!0?(wt.setLineWidth(J.wireframeLinewidth*xe()),ke.setMode(G.LINES)):ke.setMode(G.TRIANGLES);else if(Y.isLine){let je=J.linewidth;je===void 0&&(je=1),wt.setLineWidth(je*xe()),Y.isLineSegments?ke.setMode(G.LINES):Y.isLineLoop?ke.setMode(G.LINE_LOOP):ke.setMode(G.LINE_STRIP)}else Y.isPoints?ke.setMode(G.POINTS):Y.isSprite&&ke.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))ke.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let je=Y._multiDrawStarts,Jt=Y._multiDrawCounts,Cn=Y._multiDrawCount,Xe=Wt?b.get(Wt).bytesPerElement:1,zi=ht.get(J).currentProgram.getUniforms();for(let dn=0;dn<Cn;dn++)zi.setValue(G,"_gl_DrawID",dn),ke.render(je[dn]/Xe,Jt[dn])}else if(Y.isInstancedMesh)ke.renderInstances(Qt,Ce,Y.count);else if(st.isInstancedBufferGeometry){let je=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Jt=Math.min(st.instanceCount,je);ke.renderInstances(Qt,Ce,Jt)}else ke.render(Qt,Ce)};function qo(A,z,st,J){H!==null&&A.isNodeMaterial&&H.setObject(J,A),nt===!0&&ut.setState(A,st,!1),A.transparent===!0&&A.side===li&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,qs(A,z,J),A.side=ks,A.needsUpdate=!0,qs(A,z,J),A.side=li):qs(A,z,J)}this.compile=function(A,z,st=null){st===null&&(st=A),H!==null&&H.renderStart(A,z,st),E=V.get(st),E.init(z),M.push(E),st.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),A!==st&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),Mt=this.localClippingEnabled,nt=ut.init(this.clippingPlanes,Mt),nt===!0&&ut.setGlobalState(this.clippingPlanes,z),H!==null&&Dt.render(E.state.shadowsArray,st,z);let J=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let It=Y.material;if(It)if(Array.isArray(It))for(let Yt=0;Yt<It.length;Yt++){let Ut=It[Yt];qo(Ut,st,z,Y),J.add(Ut)}else qo(It,st,z,Y),J.add(It)}),E=M.pop(),H!==null&&H.renderEnd(),J},this.compileAsync=function(A,z,st=null){let J=this.compile(A,z,st);return new Promise(Y=>{function It(){if(J.forEach(function(Yt){let Wt=ht.get(Yt).currentProgram;(Wt===void 0||Wt.isReady())&&J.delete(Yt)}),J.size===0){Y(A);return}setTimeout(It,10)}Te.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let va=null;function Zo(A){va&&va(A)}function Ko(){is.stop()}function Jo(){is.start()}let is=new Xp;is.setAnimationLoop(Zo),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(A){va=A,bt.setAnimationLoop(A),A===null?is.stop():is.start()},bt.addEventListener("sessionstart",Ko),bt.addEventListener("sessionend",Jo),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(A,z);let st=bt.enabled===!0&&bt.isPresenting===!0,J=F!==null&&(pt===null||st)&&F.begin(L,pt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(z),z=bt.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,z,pt),E=V.get(A,M.length),E.init(z),E.state.textureUnits=jt.getTextureUnits(),M.push(E),xt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?yt.setFromArrayCamera(z):rt.setFromProjectionMatrix(xt,mi,z.reversedDepth),Mt=this.localClippingEnabled,nt=ut.init(this.clippingPlanes,Mt),R=St.get(A,x.length),R.init(),x.push(R),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Yt=L.xr.getDepthSensingMesh();Yt!==null&&Ma(Yt,z,-1/0,L.sortObjects)}Ma(A,z,0,L.sortObjects),R.finish(),H!==null&&H.updateLights(E.state.lightsArray),L.sortObjects===!0&&R.sort(At,Fe),ce=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,ce&&U.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),nt===!0&&ut.beginShadows();let Y=E.state.shadowsArray;if(Dt.render(Y,A,z),nt===!0&&ut.endShadows(),(J&&F.hasRenderPass())===!1){let Yt=R.opaque,Ut=R.transmissive;if(E.setupLights(),z.isArrayCamera){let Wt=z.cameras;if(Ut.length>0)for(let ne=0,_e=Wt.length;ne<_e;ne++){let Pe=Wt[ne];wi(Yt,Ut,A,Pe)}ce&&U.render(A);for(let ne=0,_e=Wt.length;ne<_e;ne++){let Pe=Wt[ne];$o(R,A,Pe,Pe.viewport)}}else Ut.length>0&&wi(Yt,Ut,A,z),ce&&U.render(A),$o(R,A,z)}pt!==null&&$===0&&(jt.updateMultisampleRenderTarget(pt),jt.updateRenderTargetMipmap(pt)),J&&F.end(L),A.isScene===!0&&A.onAfterRender(L,A,z),Ct.resetDefaultState(),Q=-1,lt=null,M.pop(),M.length>0?(E=M[M.length-1],jt.setTextureUnits(E.state.textureUnits),nt===!0&&ut.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,H!==null&&H.renderEnd()};function Ma(A,z,st,J){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Yt=z.isArrayCamera?yt:rt;if(!A.frustumCulled||A.intersectsFrustum(Yt)){J&&Zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);let Ut=gt.update(A),Wt=A.material;Wt.visible&&R.push(A,Ut,Wt,st,Zt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Yt=z.isArrayCamera?yt:rt;if(!A.frustumCulled||A.intersectsFrustum(Yt)){let Ut=gt.update(A),Wt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Zt.copy(A.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Zt.copy(Ut.boundingSphere.center)),Zt.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(Wt)){let ne=Ut.groups;for(let _e=0,Pe=ne.length;_e<Pe;_e++){let Qt=ne[_e],Le=Wt[Qt.materialIndex];Le&&Le.visible&&R.push(A,Ut,Le,st,Zt.z,Qt,z)}}else Wt.visible&&R.push(A,Ut,Wt,st,Zt.z,null,z)}}}let It=A.children;for(let Yt=0,Ut=It.length;Yt<Ut;Yt++)Ma(It[Yt],z,st,J)}function $o(A,z,st,J){let{opaque:Y,transmissive:It,transparent:Yt}=A;E.setupLightsView(st),nt===!0&&ut.setGlobalState(L.clippingPlanes,st),J&&wt.viewport(ot.copy(J)),Y.length>0&&gr(Y,z,st),It.length>0&&gr(It,z,st),Yt.length>0&&gr(Yt,z,st),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function wi(A,z,st,J){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let Qt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new si(1,1,{generateMipmaps:!0,type:Qt?Fi:qn,minFilter:_s,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let It=E.state.transmissionRenderTarget[J.id],Yt=J.viewport||ot;It.setSize(Yt.z*L.transmissionResolutionScale,Yt.w*L.transmissionResolutionScale);let Ut=L.getRenderTarget(),Wt=L.getActiveCubeFace(),ne=L.getActiveMipmapLevel();L.setRenderTarget(It),L.getClearColor(W),Et=L.getClearAlpha(),Et<1&&L.setClearColor(16777215,.5),L.clear(),ce&&U.render(st);let _e=L.toneMapping;L.toneMapping=$i;let Pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),nt===!0&&ut.setGlobalState(L.clippingPlanes,J),gr(A,st,J),jt.updateMultisampleRenderTarget(It),jt.updateRenderTargetMipmap(It),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Le=0,Ce=z.length;Le<Ce;Le++){let We=z[Le],{object:ke,geometry:je,material:Jt,group:Cn}=We;if(Jt.side===li&&ke.layers.test(J.layers)){let Xe=Jt.side;Jt.side=Tn,Jt.needsUpdate=!0,jo(ke,st,J,je,Jt,Cn),Jt.side=Xe,Jt.needsUpdate=!0,Qt=!0}}Qt===!0&&(jt.updateMultisampleRenderTarget(It),jt.updateRenderTargetMipmap(It))}L.setRenderTarget(Ut,Wt,ne),L.setClearColor(W,Et),Pe!==void 0&&(J.viewport=Pe),L.toneMapping=_e}function gr(A,z,st){let J=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,It=A.length;Y<It;Y++){let Yt=A[Y],{object:Ut,geometry:Wt,group:ne}=Yt,_e=Yt.material;_e.allowOverride===!0&&J!==null&&(_e=J),Ut.layers.test(st.layers)&&jo(Ut,z,st,Wt,_e,ne)}}function jo(A,z,st,J,Y,It){H!==null&&Y.isNodeMaterial&&H.setObject(A,Y),A.onBeforeRender(L,z,st,J,Y,It),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(L,z,st,J,A,It),Y.transparent===!0&&Y.side===li&&Y.forceSinglePass===!1?(Y.side=Tn,Y.needsUpdate=!0,L.renderBufferDirect(st,z,J,Y,A,It),Y.side=ks,Y.needsUpdate=!0,L.renderBufferDirect(st,z,J,Y,A,It),Y.side=li):L.renderBufferDirect(st,z,J,Y,A,It),A.onAfterRender(L,z,st,J,Y,It)}function Qo(A){let z=0;for(let st of A)st.texture!==null&&z++;return z}function qs(A,z,st){z.isScene!==!0&&(z=ie);let J=ht.get(A),Y=E.state.lights,It=E.state.shadowsArray,Yt=Y.state.version,Ut=dt.getParameters(A,Y.state,It,z,st,E.state.lightProbeGridArray),Wt=dt.getProgramCacheKey(Ut),ne=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let _e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=C.get(A.envMap||J.environment,_e),J.envMapRotation=J.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,ne===void 0&&(A.addEventListener("dispose",qe),ne=new Map,J.programs=ne,J.programVariants=new Map);let Pe=ne.get(Wt);if(Pe!==void 0){if(J.currentProgram===Pe&&J.lightsStateVersion===Yt)return el(A,Ut),Pe}else Ut.uniforms=dt.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,st,Ut),A.onBeforeCompile(Ut,L),Pe=dt.acquireProgram(Ut,Wt),ne.set(Wt,Pe),J.uniforms=Ut.uniforms;let Qt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qt.clippingPlanes=ut.uniform),el(A,Ut),J.needsLights=Dh(A),J.lightsStateVersion=Yt,J.needsLights&&(Qt.ambientLightColor.value=Y.state.ambient,Qt.lightProbe.value=Y.state.probe,Qt.sunLights.value=Y.state.sun,Qt.sunLightShadows.value=Y.state.sunShadow,Qt.directionalLights.value=Y.state.directional,Qt.directionalLightShadows.value=Y.state.directionalShadow,Qt.spotLights.value=Y.state.spot,Qt.spotLightShadows.value=Y.state.spotShadow,Qt.rectAreaLights.value=Y.state.rectArea,Qt.ltc_1.value=Y.state.rectAreaLTC1,Qt.ltc_2.value=Y.state.rectAreaLTC2,Qt.pointLights.value=Y.state.point,Qt.pointLightShadows.value=Y.state.pointShadow,Qt.hemisphereLights.value=Y.state.hemi,Qt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Qt.sunShadowCascade.value=Y.state.sunShadowCascade,Qt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Qt.spotLightMatrix.value=Y.state.spotLightMatrix,Qt.spotLightMap.value=Y.state.spotLightMap,Qt.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.numLightProbeGrids=Qo(E.state.lightProbeGridArray),J.currentProgram=Pe,J.uniformsList=null,Pe}function tl(A,z,st,J,Y){let It=ht.get(A),Yt=It.currentProgram.id+","+J+","+Y,Ut=It.programVariants.get(Yt);return Ut===void 0?(Ut=qs(A,z,st),It.programVariants.set(Yt,Ut)):(It.currentProgram=Ut,It.uniformsList=null,It.outputColorSpace=J,It.toneMapping=Y),Ut}function Sa(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=oa.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function el(A,z){let st=ht.get(A);st.outputColorSpace=z.outputColorSpace,st.batching=z.batching,st.batchingColor=z.batchingColor,st.instancing=z.instancing,st.instancingColor=z.instancingColor,st.instancingMorph=z.instancingMorph,st.skinning=z.skinning,st.morphTargets=z.morphTargets,st.morphNormals=z.morphNormals,st.morphColors=z.morphColors,st.morphTargetsCount=z.morphTargetsCount,st.numClippingPlanes=z.numClippingPlanes,st.numIntersection=z.numClipIntersection,st.vertexAlphas=z.vertexAlphas,st.vertexTangents=z.vertexTangents,st.toneMapping=z.toneMapping}function Lh(A,z,st,J,Y){z.isScene!==!0&&(z=ie),jt.resetTextureUnits();let It=z.fog,Yt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,Ut=pt===null?L.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Be.workingColorSpace,Wt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ne=C.get(J.envMap||Yt,Wt),_e=J.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Pe=!!st.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Qt=!!st.morphAttributes.position,Le=!!st.morphAttributes.normal,Ce=!!st.morphAttributes.color,We=$i;J.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(We=L.toneMapping);let ke=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,je=ke!==void 0?ke.length:0,Jt=ht.get(J),Cn=E.state.lights;if(nt===!0&&(Mt===!0||A!==lt)){let Qe=A===lt&&J.id===Q;ut.setState(J,A,Qe)}let Xe=!1,zi=!1;J.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Cn.state.version||Y.isBatchedMesh&&Jt.batching===!1||!Y.isBatchedMesh&&Jt.batching===!0||Y.isBatchedMesh&&Jt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Jt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Jt.instancing===!1||!Y.isInstancedMesh&&Jt.instancing===!0||Y.isSkinnedMesh&&Jt.skinning===!1||!Y.isSkinnedMesh&&Jt.skinning===!0||Y.isInstancedMesh&&Jt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Jt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Jt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Jt.instancingMorph===!1&&Y.morphTexture!==null||Jt.envMap!==ne||J.fog===!0&&Jt.fog!==It||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==ut.numPlanes||Jt.numIntersection!==ut.numIntersection)||Jt.vertexAlphas!==_e||Jt.vertexTangents!==Pe||Jt.morphTargets!==Qt||Jt.morphNormals!==Le||Jt.morphColors!==Ce||Jt.morphTargetsCount!==je||Jt.numLightProbeGrids!==Qo(E.state.lightProbeGridArray)?Xe=!0:(Jt.outputColorSpace!==Ut||Jt.toneMapping!==We)&&(zi=!0):(Xe=!0,Jt.__version=J.version);let dn=Jt.currentProgram;(Xe===!0||zi===!0)&&(dn=zi===!0?tl(J,z,Y,Ut,We):qs(J,z,Y),H&&J.isNodeMaterial&&H.onUpdateProgram(J,dn,Jt));let _r=!1,Gi=!1,Hi=!1,Ge=dn.getUniforms(),pn=Jt.uniforms;if(wt.useProgram(dn.program)&&(_r=!0,Gi=!0,Hi=!0),J.id!==Q&&(Q=J.id,Gi=!0),_r||lt!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ge.setValue(G,"projectionMatrix",A.projectionMatrix),Ge.setValue(G,"viewMatrix",A.matrixWorldInverse);let xn=Ge.map.cameraPosition;xn!==void 0&&xn.setValue(G,qt.setFromMatrixPosition(A.matrixWorld)),Ze.logarithmicDepthBuffer&&Ge.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ge.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),lt!==A&&(lt=A,Gi=!0,Hi=!0)}if(Jt.needsLights&&(Cn.state.sunShadowMap.length>0&&Ge.setValue(G,"sunShadowMap",Cn.state.sunShadowMap,jt),Cn.state.directionalShadowMap.length>0&&Ge.setValue(G,"directionalShadowMap",Cn.state.directionalShadowMap,jt),Cn.state.spotShadowMap.length>0&&Ge.setValue(G,"spotShadowMap",Cn.state.spotShadowMap,jt),Cn.state.pointShadowMap.length>0&&Ge.setValue(G,"pointShadowMap",Cn.state.pointShadowMap,jt)),Y.isSkinnedMesh){Ge.setOptional(G,Y,"bindMatrix"),Ge.setOptional(G,Y,"bindMatrixInverse");let Qe=Y.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ge.setValue(G,"boneTexture",Qe.boneTexture,jt))}Y.isBatchedMesh&&(Ge.setOptional(G,Y,"batchingTexture"),Ge.setValue(G,"batchingTexture",Y._matricesTexture,jt),Ge.setOptional(G,Y,"batchingIdTexture"),Ge.setValue(G,"batchingIdTexture",Y._indirectTexture,jt),Ge.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ge.setValue(G,"batchingColorTexture",Y._colorsTexture,jt));let ti=st.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ft.update(Y,st,dn),(Gi||Jt.receiveShadow!==Y.receiveShadow)&&(Jt.receiveShadow=Y.receiveShadow,Ge.setValue(G,"receiveShadow",Y.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Xv()),Gi){if(Ge.setValue(G,"toneMappingExposure",L.toneMappingExposure),Jt.needsLights&&Zs(pn,Hi),It&&J.fog===!0&&Rt.refreshFogUniforms(pn,It),Rt.refreshMaterialUniforms(pn,J,kt,ee,E.state.transmissionRenderTarget[A.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Qe=S,xn=0;for(let Ri of E.state.lightProbeGridArray)Ri.texture!==null&&(Qe.textures[xn]=Ri.texture,Qe.min[xn]=Ri.boundingBox.min,Qe.max[xn]=Ri.boundingBox.max,Qe.resolution[xn]=Ri.resolution,xn++);for(let Ri in Qe)Qe[Ri].length=xn;pn.probesSH.value=Qe.textures,pn.probesMin.value=Qe.min,pn.probesMax.value=Qe.max,pn.probesResolution.value=Qe.resolution}oa.upload(G,Sa(Jt),pn,jt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(oa.upload(G,Sa(Jt),pn,jt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ge.setValue(G,"center",Y.center),Ge.setValue(G,"modelViewMatrix",Y.modelViewMatrix),Ge.setValue(G,"normalMatrix",Y.normalMatrix),Ge.setValue(G,"modelMatrix",Y.matrixWorld),J.uniformsGroups!==void 0){let Qe=J.uniformsGroups;for(let xn=0,Ri=Qe.length;xn<Ri;xn++){let nl=Qe[xn];se.update(nl,dn),se.bind(nl,dn)}}return dn}function Zs(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Dh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(A,z,st){let J=ht.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ht.get(A.texture).__webglTexture=z,ht.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:st,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let st=ht.get(A);st.__webglFramebuffer=z,st.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,st=0){pt=A,it=z,$=st;let J=null,Y=!1,It=!1;if(A){let Ut=ht.get(A);if(Ut.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(G.FRAMEBUFFER,Ut.__webglFramebuffer),ot.copy(A.viewport),Ht.copy(A.scissor),Gt=A.scissorTest,wt.viewport(ot),wt.scissor(Ht),wt.setScissorTest(Gt),Q=-1;return}else if(Ut.__webglFramebuffer===void 0)jt.setupRenderTarget(A);else if(Ut.__hasExternalTextures)jt.rebindTextures(A,ht.get(A.texture).__webglTexture,ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let _e=A.depthTexture;if(Ut.__boundDepthTexture!==_e){if(_e!==null&&ht.has(_e)&&(A.width!==_e.image.width||A.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(A)}}let Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(It=!0);let ne=ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[z])?J=ne[z][st]:J=ne[z],Y=!0):A.samples>0&&jt.useMultisampledRTT(A)===!1?J=ht.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?J=ne[st]:J=ne,ot.copy(A.viewport),Ht.copy(A.scissor),Gt=A.scissorTest}else ot.copy(ae).multiplyScalar(kt).floor(),Ht.copy(me).multiplyScalar(kt).floor(),Gt=ue;if(st!==0&&(J=j),wt.bindFramebuffer(G.FRAMEBUFFER,J)&&wt.drawBuffers(A,J),wt.viewport(ot),wt.scissor(Ht),wt.setScissorTest(Gt),Y){let Ut=ht.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ut.__webglTexture,st)}else if(It){let Ut=z;for(let Wt=0;Wt<A.textures.length;Wt++){let ne=ht.get(A.textures[Wt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Wt,ne.__webglTexture,st,Ut)}}else if(A!==null&&st!==0){let Ut=ht.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ut.__webglTexture,st)}Q=-1};function xr(A){let z=ht.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Ze.textureFormatReadable(A.format),z.__typeReadable=Ze.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,st,J,Y,It,Yt,Ut=0){if(!(A&&A.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt){wt.bindFramebuffer(G.FRAMEBUFFER,Wt);try{let ne=A.textures[Ut],_e=ne.format,Pe=ne.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ut);let Qt=xr(ne);if(Qt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-J&&st>=0&&st<=A.height-Y&&G.readPixels(z,st,J,Y,Tt.convert(_e),Tt.convert(Pe),It)}finally{let ne=pt!==null?ht.get(pt).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(A,z,st,J,Y,It,Yt,Ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt)if(z>=0&&z<=A.width-J&&st>=0&&st<=A.height-Y){wt.bindFramebuffer(G.FRAMEBUFFER,Wt);let ne=A.textures[Ut],_e=ne.format,Pe=ne.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ut);let Qt=xr(ne);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Le),G.bufferData(G.PIXEL_PACK_BUFFER,It.byteLength,G.STREAM_READ),G.readPixels(z,st,J,Y,Tt.convert(_e),Tt.convert(Pe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ce=pt!==null?ht.get(pt).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,Ce);let We=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await hp(G,We,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Le),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,It),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Le),G.deleteSync(We),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,st=0){let J=Math.pow(2,-st),Y=Math.floor(A.image.width*J),It=Math.floor(A.image.height*J),Yt=z!==null?z.x:0,Ut=z!==null?z.y:0;jt.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,st,0,0,Yt,Ut,Y,It),wt.unbindTexture()},this.copyTextureToTexture=function(A,z,st=null,J=null,Y=0,It=0){let Yt,Ut,Wt,ne,_e,Pe,Qt,Le,Ce,We=A.isCompressedTexture?A.mipmaps[It]:A.image;if(st!==null)Yt=st.max.x-st.min.x,Ut=st.max.y-st.min.y,Wt=st.isBox3?st.max.z-st.min.z:1,ne=st.min.x,_e=st.min.y,Pe=st.isBox3?st.min.z:0;else{let Ge=Math.pow(2,-Y);Yt=Math.floor(We.width*Ge),Ut=Math.floor(We.height*Ge),A.isDataArrayTexture?Wt=We.depth:A.isData3DTexture?Wt=Math.floor(We.depth*Ge):Wt=1,ne=0,_e=0,Pe=0}J!==null?(Qt=J.x,Le=J.y,Ce=J.z):(Qt=0,Le=0,Ce=0);let ke=Tt.convert(z.format),je=Tt.convert(z.type),Jt;z.isData3DTexture?(jt.setTexture3D(z,0),Jt=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(jt.setTexture2DArray(z,0),Jt=G.TEXTURE_2D_ARRAY):(jt.setTexture2D(z,0),Jt=G.TEXTURE_2D),wt.activeTexture(G.TEXTURE0),wt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),wt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),wt.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let Cn=wt.getParameter(G.UNPACK_ROW_LENGTH),Xe=wt.getParameter(G.UNPACK_IMAGE_HEIGHT),zi=wt.getParameter(G.UNPACK_SKIP_PIXELS),dn=wt.getParameter(G.UNPACK_SKIP_ROWS),_r=wt.getParameter(G.UNPACK_SKIP_IMAGES);wt.pixelStorei(G.UNPACK_ROW_LENGTH,We.width),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,We.height),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,ne),wt.pixelStorei(G.UNPACK_SKIP_ROWS,_e),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,Pe);let Gi=A.isDataArrayTexture||A.isData3DTexture,Hi=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Ge=ht.get(A),pn=ht.get(z),ti=ht.get(Ge.__renderTarget),Qe=ht.get(pn.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,ti.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let xn=0;xn<Wt;xn++)Gi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ht.get(A).__webglTexture,Y,Pe+xn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ht.get(z).__webglTexture,It,Ce+xn)),G.blitFramebuffer(ne,_e,ne+Yt,_e+Ut,Qt,Le,Qt+Yt,Le+Ut,G.DEPTH_BUFFER_BIT,G.NEAREST);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||ht.has(A)){let Ge=ht.get(A),pn=ht.get(z);wt.bindFramebuffer(G.READ_FRAMEBUFFER,N),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,K);for(let ti=0;ti<Wt;ti++)Gi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ge.__webglTexture,Y,Pe+ti):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ge.__webglTexture,Y),Hi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,It,Ce+ti):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,It),Y!==0?G.blitFramebuffer(ne,_e,ne+Yt,_e+Ut,Qt,Le,Qt+Yt,Le+Ut,G.COLOR_BUFFER_BIT,G.NEAREST):Hi?G.copyTexSubImage3D(Jt,It,Qt,Le,Ce+ti,ne,_e,Yt,Ut):G.copyTexSubImage2D(Jt,It,Qt,Le,ne,_e,Yt,Ut);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Hi?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Jt,It,Qt,Le,Ce,Yt,Ut,Wt,ke,je,We.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Jt,It,Qt,Le,Ce,Yt,Ut,Wt,ke,We.data):G.texSubImage3D(Jt,It,Qt,Le,Ce,Yt,Ut,Wt,ke,je,We):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,It,Qt,Le,Yt,Ut,ke,je,We.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,It,Qt,Le,We.width,We.height,ke,We.data):G.texSubImage2D(G.TEXTURE_2D,It,Qt,Le,Yt,Ut,ke,je,We);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Cn),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xe),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,zi),wt.pixelStorei(G.UNPACK_SKIP_ROWS,dn),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,_r),It===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Jt),wt.unbindTexture()},this.initRenderTarget=function(A){ht.get(A).__webglFramebuffer===void 0&&jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?jt.setTextureCube(A,0):A.isData3DTexture?jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?jt.setTexture2DArray(A,0):jt.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){it=0,$=0,pt=null,wt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var lh=class extends Is{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Sn;t.deleteAttribute("uv");let e=new xs({side:Tn}),i=new xs,s=new mo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Se(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ni(t,i,6),o=new fn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Se(t,ha(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(t,ha(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Se(t,ha(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Se(t,ha(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Se(t,ha(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new Se(t,ha(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ha(n){return new ai({color:0,emissive:16777215,emissiveIntensity:n})}function Po(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=im(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][f]);let g=im(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function im(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new vn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);o.setComponent(f+d,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Lo=new B;function vi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Lo.copy(t),Lo[i]=0,Lo.normalize();let c=.5*a/(a+o),h=1-Lo.angleTo(n)/l;return Math.sign(Lo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var ch=class n extends Sn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,_=new B,m=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[v+0]=vi(_,c,"z","y",r,i),u[v+1]=1-vi(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[v+0]=1-vi(_,c,"z","y",r,i),u[v+1]=1-vi(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[v+0]=1-vi(_,c,"x","z",r,t),u[v+1]=vi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[v+0]=1-vi(_,c,"x","z",r,t),u[v+1]=1-vi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[v+0]=1-vi(_,c,"x","y",r,t),u[v+1]=1-vi(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[v+0]=vi(_,c,"x","y",r,t),u[v+1]=1-vi(_,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Wn=(n,t,e)=>new B(n,t,e),Ne=(n,t={})=>new xs(Object.assign({color:n,roughness:.62,metalness:0},t)),pe=(n,t,e,i=0,s=0,r=0)=>new Sn(n,t,e).translate(i,s,r),He=(n,t,e,i=.04)=>new ch(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),te=(n,t,e,i=16)=>new bn(n,t,e,i);function et(n,t,e,i=0,s=0,r=0,a=0,o=0,l=0){let c=new Se(t,e);return c.position.set(i,s,r),c.rotation.set(a,o,l),n.add(c),c}function ci(n){let t=new gs;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function Zn(n,t,e=.05){return new sr(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function Ms(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new er(s);return r.colorSpace=Un,r.anisotropy=4,i&&(r.wrapS=r.wrapT=Br),r}function Yv(n,t){let e=n.attributes.position,i=n.attributes.normal,s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let a=Math.abs(i.getX(r)),o=Math.abs(i.getY(r)),l=Math.abs(i.getZ(r)),c=e.getX(r),h=e.getY(r),d=e.getZ(r),f,u;l>=a&&l>=o?(f=c,u=h):o>=a?(f=c,u=d):(f=d,u=h),s[r*2]=f*t,s[r*2+1]=u*t}return n.setAttribute("uv",new vn(s,2)),n}function en(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();Object.keys(r.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&r.deleteAttribute(a)}),r.clearGroups(),r.applyMatrix4(t.clone().multiply(s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(r),s.geometry.dispose()});let i=new $t;return e.forEach((s,r)=>{let a=Po(s);r.userData.kutuUv&&Yv(a,r.userData.kutuUv);let o=new Se(a,r);o.castShadow=!r.transparent,o.receiveShadow=!r.transparent,i.add(o)}),i}function Mi(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var Ft={celik:Ne(7370879,{roughness:.42,metalness:.45}),koyu:Ne(3883335,{roughness:.6,metalness:.25}),siyah:Ne(1908771,{roughness:.8}),lastik:Ne(2369322,{roughness:.92}),krom:Ne(11450044,{roughness:.35,metalness:.6}),pirinc:Ne(13279562,{roughness:.42,metalness:.5}),isin:Ne(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Ne(15327156,{roughness:.35}),stop:Ne(10238768,{roughness:.4}),kirmizi:Ne(11883066),bez:Ne(8024137,{roughness:.95}),beyaz:Ne(14015198,{roughness:.5}),pervane:new xi({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})},mf={};function qv(n,t){if(mf[t])return mf[t];let e=n.BOYA[t].r,i=n.rng(41+t.length*7),s=Ms(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,h=i()*256,d=16+i()*32,f=9+i()*15,u=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(g=>[-256,0,256].forEach(_=>{o.beginPath(),o.ellipse(c+g,h+_,d,f,u,0,7),o.fill(),o.beginPath(),o.ellipse(c+g+d*.6,h+_+f*.7,d*.6,f*.9,u+1,0,7),o.fill()}))}o.globalAlpha=1},!0),r=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Ne(16777215,Object.assign({map:s},r));return a.userData.kutuUv=.42,mf[t]={ana:a,koyu:Ne(new re(e[2]).lerp(new re(e[1]),.35),r),acik:Ne(e[0],r)}}function Zv(n,t,e){let i=[],s=n.length,r=0,a=[0];for(let u=0;u<s;u++){let g=n[u],_=n[(u+1)%s];r+=Math.hypot(_[0]-g[0],_[1]-g[1]),a.push(r)}let o=Math.round(r/.62),l=n.map((u,g)=>{let _=n[(g+s-1)%s],m=n[(g+1)%s],p=m[0]-_[0],v=m[1]-_[1],T=Math.hypot(p,v);return[v/T,-p/T]}),c=[],h=[],d=(u,g,_,m,p,v,T,S)=>{[u,g,_,u,_,m].forEach(R=>c.push(...R)),h.push(p,T,v,T,v,S,p,T,v,S,p,S)};for(let u=0;u<s;u++){let g=(u+1)%s,_=n[u],m=n[g],p=[_[0]-l[u][0]*e,_[1]-l[u][1]*e],v=[m[0]-l[g][0]*e,m[1]-l[g][1]*e],T=a[u]/r*o,S=a[u+1]/r*o,R=t/2;d([_[0],_[1],R],[m[0],m[1],R],[m[0],m[1],-R],[_[0],_[1],-R],T,S,0,1),d([p[0],p[1],-R],[v[0],v[1],-R],[v[0],v[1],R],[p[0],p[1],R],T,S,0,1),d([p[0],p[1],R],[v[0],v[1],R],[m[0],m[1],R],[_[0],_[1],R],T,S,0,.12),d([_[0],_[1],-R],[m[0],m[1],-R],[v[0],v[1],-R],[p[0],p[1],-R],T,S,0,.12)}let f=new tn;return f.setAttribute("position",new Me(c,3)),f.setAttribute("uv",new Me(h,2)),f.computeVertexNormals(),f}function hh(n,t,e,i,s,r){let a=[];for(let o=0;o<=r;o++){let l=i+(s-i)*o/r;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function sm(n,t,e,i){let s=n.length,r=[],a=(h,d,f)=>r.push(...h,...d,...f),o=n.map(h=>[h[0],e,h[1]]),l=t.map(h=>[h[0],i,h[1]]);for(let h=0;h<s;h++){let d=(h+1)%s;a(o[h],l[d],o[d]),a(o[h],l[h],l[d]),h>0&&h<s-1&&(a(l[0],l[h+1],l[h]),a(o[0],o[h],o[h+1]))}let c=new tn;return c.setAttribute("position",new Me(r,3)),c.setAttribute("uv",new Me(new Float32Array(r.length/3*2),2)),c.computeVertexNormals(),c}var rm={};function gf(n,t){let e=n.GOVDE[t.gv],i=t.gv,s=t.nm||0,r=t.sl||{},a=qv(n,t.boya),o=1/50,l=e.L*o,c=e.hh*o,h=e.tw*o,d=e.th*o,f=1.05+i*.075,u=new $t,g=new $t;g.rotation.y=Math.PI/2,g.scale.setScalar(e.s),u.add(g);let _=new $t,m=.78,p=m+c,v=l/2,T=-l/2,S=.5+i*.02,R=f-S/2+.06;et(_,Zn(ci([[T+.1,.34],[v-.45,.34],[v+.05,m-.08],[v-.95,p],[T+.12,p],[T-.05,m]]),2*(f-S)+.1,.03),a.ana),et(_,Zn(ci([[T,m-.02],[v-.05,m-.02],[v-.95,p],[T+.14,p]]),2*f-.12,.06),a.ana),[-1,1].forEach(X=>{et(_,He(l+.16,.06,S+.12,.02),a.koyu,0,m,X*R),et(_,He(.34,.05,S+.12,.02),a.koyu,v+.18,m-.09,X*R,0,0,-.55),et(_,He(.3,.05,S+.12,.02),a.koyu,T-.17,m-.08,X*R,0,0,.55),et(_,te(.1,.1,.08,14),Ft.siyah,v-.28,m+.16,X*(f-.26),0,0,-Math.PI/2),et(_,te(.075,.075,.1,14),Ft.far,v-.26,m+.16,X*(f-.26),0,0,-Math.PI/2),et(_,He(.06,.12,.2,.02),Ft.stop,T-.03,m+.14,X*(f-.22)),et(_,new Ki(.09,.028,8,14),Ft.celik,v+.02,.46,X*(f-S-.16),0,0,0),et(_,new Ki(.09,.028,8,14),Ft.celik,T+.02,.5,X*(f-S-.16))});for(let X=0;X<5;X++)et(_,He(.05,.05,f*1.15,.015),Ft.koyu,T+.03,m+.08+X*c*.17,0);for(let X=0;X<6;X++)et(_,He(.07,.04,f*1.1,.015),Ft.koyu,T+.3+X*.12,p+.015,0);if((i>=3?[-.2,.2]:[-.32]).forEach(X=>{et(_,te(.085,.085,.36,14),Ft.koyu,T-.14,m-.1,X*f,0,0,Math.PI/2),et(_,te(.062,.062,.37,12),Ft.siyah,T-.145,m-.1,X*f,0,0,Math.PI/2)}),i>=2&&[-1,1].forEach(X=>{et(_,He(.42,.24,.26,.04),a.koyu,T+.34,m+.16,X*(f-.14))}),i>=3&&[-1,1].forEach(X=>{et(_,te(.17,.17,.62,16),a.acik,T-.2,m+c*.62,X*f*.52,Math.PI/2,0,0),[-.2,.2].forEach(ht=>et(_,te(.178,.178,.04,16),Ft.koyu,T-.2,m+c*.62,X*f*.52+ht,Math.PI/2,0,0))}),i>=5&&[-1,1].forEach(X=>{et(_,te(.09,.09,.75,14),Ft.koyu,T+.2,p+.28,X*f*.72),et(_,te(.11,.11,.1,14),Ft.celik,T+.2,p+.62,X*f*.72),et(_,te(.07,.07,.11,12),Ft.siyah,T+.2,p+.625,X*f*.72)}),et(_,te(.025,.025,.9,8),Ft.bez,-.1,p+.03,f*.8,0,0,Math.PI/2),et(_,He(.24,.03,.17,.01),Ft.celik,.44,p+.03,f*.8),et(_,te(.03,.03,1.3,8),Ft.koyu,-.1,p+.03,-f*.8,0,0,Math.PI/2),et(_,te(.2,.23,.08,16),a.koyu,v-1.06,p+.03,-f*.35),et(_,He(.1,.09,.26,.02),Ft.siyah,v-.92,p+.05,-f*.35),i>=2){let X=i+1,ht=(l-.36)/X,jt=i>=4?.44:.32;[-1,1].forEach(C=>{for(let b=0;b<X;b++){let q=T+.18+(b+.5)*ht;et(_,He(ht-.05,jt,.07,.025),a.ana,q,m-jt/2+.02,C*(f+.12)),[-1,1].forEach(gt=>et(_,te(.026,.026,.03,8),Ft.celik,q+gt*(ht/2-.09),m-.06,C*(f+.16),Math.PI/2,0,0))}})}if(i>=4){[-1,1].forEach(X=>{for(let ht=0;ht<i+1;ht++)et(_,He(.3,.2,.12,.03),a.koyu,T+.75+ht*((l-1.9)/i),m+.2,X*(f+0))});for(let X=-2;X<=2;X++)et(_,He(.26,.1,f*.3,.03),a.koyu,v-.5,m+c*.56,X*f*.33,0,0,-Math.atan2(c,.95))}if(i>=6){et(_,Zn(ci([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*f+.4,.02),Ft.celik,v,0,0);for(let X=-3;X<=3;X++)et(_,Zn(ci([[0,0],[.34,0],[0,.2]]),.1,.02),Ft.krom,v+.42,.06,X*f*.31);[-1,1].forEach(X=>et(_,He(.5,.1,.1,.02),Ft.koyu,v-.02,.5,X*f*.5))}let x=.27,M=.09,F=v-.12,L=T+.12,O=m-.13,H=[...hh(F-x-.02,O-x*.86,x,Math.PI/2,-.7,6),...hh(F-.62,.12,.12,-.7,-Math.PI/2,2),...hh(L+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...hh(L+x+.02,O-x*.86,x,-Math.PI+.7,-Math.PI*1.5,6)],j=Ms(128,64,X=>{X.fillStyle="#363b3f",X.fillRect(0,0,128,64);for(let ht=0;ht<4;ht++)X.fillStyle="#454b50",X.fillRect(ht*32+4,0,22,64),X.fillStyle="#4b5156",X.fillRect(ht*32+9,0,6,64),X.fillStyle="#31363a",X.fillRect(ht*32+4,18,22,4),X.fillRect(ht*32+4,42,22,4)},!0),N=Ne(16777215,{map:j,roughness:.75,metalness:.2}),K=Zv(H.reverse(),S,M),it=Po([K.clone().translate(0,0,R),K.translate(0,0,-R)]),$=new Se(it,N);$.castShadow=$.receiveShadow=!0,g.add($);let pt=new $t,Q=Math.min(.3,(l-1.2)/e.n*.52);et(pt,te(Q,Q,S*.86,20),Ft.lastik,0,0,0,Math.PI/2),et(pt,te(Q*.78,Q*.78,S*.9,20),a.koyu,0,0,0,Math.PI/2),et(pt,te(Q*.24,Q*.3,S*1.02,12),Ft.celik,0,0,0,Math.PI/2);for(let X=0;X<6;X++)et(pt,te(Q*.11,Q*.11,S*.94,8),Ft.siyah,Math.cos(X*1.047)*Q*.53,Math.sin(X*1.047)*Q*.53,0,Math.PI/2);let lt=[];for(let X=0;X<e.n;X++)[-1,1].forEach(ht=>lt.push([L+.62+(F-L-1.24)*X/(e.n-1),.12+Q*.86,ht*R,1]));[L+x+.02,F-x-.02].forEach(X=>[-1,1].forEach(ht=>lt.push([X,O-x*.86,ht*R,.62])));let ot=en(pt).children.slice().map(X=>{let ht=new Ni(X.geometry,X.material,lt.length);return ht.castShadow=!1,ht.receiveShadow=!0,g.add(ht),ht});g.add(en(_));let Ht=new $t;Ht.position.set(-6*o,p,0),g.add(Ht);let Gt=new $t,W=f*(i<=2?.66:.72),Et=h*.02;et(Gt,te(h*.36,h*.38,.1,28),Ft.koyu,0,.03,0);let Lt=i<=2?[[-h*.44,-W*.62],[-h*.2,-W*.98],[h*.2,-W*.94],[h*.47,-W*.42],[h*.47,W*.42],[h*.2,W*.94],[-h*.2,W*.98],[-h*.44,W*.62]]:i<=4?[[-h*.6,-W*.74],[-h*.3,-W*1.04],[h*.2,-W*1.02],[h*.54,-W*.44],[h*.54,W*.44],[h*.2,W*1.02],[-h*.3,W*1.04],[-h*.6,W*.74]]:[[-h*.68,-W*.86],[-h*.34,-W*1.08],[h*.16,-W*1.12],[h*.62,-W*.36],[h*.62,W*.36],[h*.16,W*1.12],[-h*.34,W*1.08],[-h*.68,W*.86]],ee=Lt.map(([X,ht])=>[X*.8-Et-h*.05,ht*.78]),kt=Lt.map(([X,ht])=>[X*1.02,ht*1.02]);if(et(Gt,sm(Lt.map(([X,ht])=>[X*.86,ht*.86]),kt,.05,d*.36),a.ana),et(Gt,sm(kt,ee,d*.36,d),a.ana),et(Gt,te(.25,.28,.13,18),a.koyu,-h*.12,d+.05,-W*.34),et(Gt,te(.2,.2,.05,18),a.acik,-h*.12,d+.13,-W*.34),et(Gt,He(.18,.13,.2,.03),Ft.siyah,h*.12,d+.05,W*.3),i>=2){let X=-h*(i<=2?.52:i<=4?.7:.8);[.12,.3].forEach(ht=>et(Gt,He(.04,.04,W*1.5,.01),Ft.koyu,X-.12,ht+.08,0)),[-1,-.33,.33,1].forEach(ht=>et(Gt,He(.04,.28,.04,.01),Ft.koyu,X-.12,.29,ht*W*.74)),et(Gt,te(.12,.12,W*1.25,12),Ft.bez,X+.04,.3,0,Math.PI/2),[-.4,.4].forEach(ht=>et(Gt,te(.127,.127,.05,12),Ft.koyu,X+.04,.3,ht*W,Math.PI/2))}i>=3&&[-1,1].forEach(X=>{for(let ht=0;ht<3;ht++)et(Gt,te(.055,.055,.24,10),Ft.koyu,h*.12+ht*.13,d*.55,X*(W*1),X*.9,0,-.5)}),i>=5&&[-1,1].forEach(X=>{for(let ht=0;ht<3;ht++)et(Gt,He(.3,.22,.12,.03),a.koyu,-h*.26+ht*.34,d*.5,X*W*1.04,X*-.25,0,0)}),(i>=3||r.mk)&&(et(Gt,te(.012,.022,1+i*.06,6),Ft.siyah,-h*.46,d+.42,W*.5,0,0,.09),et(Gt,te(.05,.06,.1,10),Ft.koyu,-h*.42,d*.95,W*.5));let At=rm[i]||(rm[i]=Ms(128,96,X=>{X.fillStyle="rgba(244,240,228,.92)",X.font='900 84px "Arial Black",Arial,sans-serif',X.textAlign="center",X.textBaseline="middle",X.fillText("0"+i,64,52)})),Fe=new xs({map:At,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),ae=d*.66,me=Math.atan2(W*.22,d*.64);[-1,1].forEach(X=>{let ht=X*(W*1*(1.02-(ae-d*.36)/(d*.64)*.24)+.03);et(Gt,new Vn(d*.6,d*.45),Fe,-h*.12,ae,ht,X>0?-me:me,X>0?0:Math.PI,0)}),_.clear(),et(_,He(.06,.36,.56,.02),a.koyu,T-.06,m+c*.5,0),et(_,new Vn(.46,.34),Fe,T-.096,m+c*.5,0,0,-Math.PI/2,0),g.add(_);let ue=new $t;if(r.mk){et(Gt,te(.05,.07,.24,10),Ft.koyu,h*.02,d+.1,W*.02),ue.position.set(h*.02,d+.26,W*.02);let X=new $t;et(X,He(.46,.2,.2,.03),Ft.koyu),et(X,He(.2,.2,.16,.02),Ft.pirinc,-.05,-.02,.18),[-.05,.05].forEach(ht=>et(X,te(.026,.026,.6,10),Ft.celik,.5,.02,ht,0,0,Math.PI/2)),et(X,He(.09,.12,.2,.02),Ft.siyah,.8,.02,0),et(X,He(.05,.34,.5,.02),a.koyu,.2,.05,0),ue.add(en(X)),Ht.add(ue)}if(r.rk){let X=new $t;et(X,He(.95,.5,.96,.05),a.ana),et(X,He(.06,.52,.98,.02),Ft.siyah,.46,0,0),et(X,He(.06,.52,.98,.02),a.koyu,-.46,0,0),[-.12,.12].forEach(ht=>[-.24,.24].forEach(jt=>{et(X,te(.1,.1,.1,14),Ft.beyaz,.5,ht,jt,0,0,Math.PI/2),et(X,new En(.1,.24,14),Ft.kirmizi,.66,ht,jt,0,0,-Math.PI/2),et(X,te(.105,.105,.04,14),Ft.siyah,-.48,ht,jt,0,0,Math.PI/2)})),X.position.set(-h*.42,d+.42,0),X.rotation.z=.3,Gt.add(X),et(Gt,He(.24,.26,.3,.03),Ft.koyu,-h*.4,d+.08,0)}if(Ht.add(en(Gt)),r.hv){let X=new $t;et(X,He(.5,.12,.5,.03),Ft.koyu),et(X,te(.15,.17,.95,18),Ft.celik,.16,.46,0,0,0,-.35),et(X,te(.185,.185,.12,18),Ft.koyu,.3,.86,0,0,0,-.35),et(X,te(.115,.115,.13,16),Ft.siyah,.305,.875,0,0,0,-.35),et(X,te(.03,.03,.7,8),Ft.koyu,.36,.34,.12,.2,0,.3),et(X,te(.03,.03,.7,8),Ft.koyu,.36,.34,-.12,-.2,0,.3);let ht=en(X);ht.position.set(T+.42,p+.06,-f*.62),g.add(ht)}let rt=new $t;rt.position.set(h*.26+h*.14,d*.5,0),Ht.add(rt);let yt=new $t,nt=h*.24+(58+s*4.6)*o,Mt=(9+s*.85)*o,xt=s>=8,qt=xt?Mt*.4:Mt*.5;et(yt,He(.34,d*.5,xt?Mt*2.6:Mt*2.1,.06),a.koyu,.06,0,0),(xt?[-Mt*.62,Mt*.62]:[0]).forEach(X=>{if(et(yt,te(qt*.86,qt*1.1,nt,18),Ft.celik,nt/2,0,X,0,0,-Math.PI/2),et(yt,te(qt*.6,qt*.6,.02,14),Ft.siyah,nt+.004,0,X,0,0,-Math.PI/2),s>=2&&et(yt,te(qt*1.36,qt*1.36,.46,18),a.ana,nt*.36+.24,0,X,0,0,-Math.PI/2),s>=4&&(et(yt,te(qt*1.55,qt*1.55,.34,18),Ft.koyu,nt-.16,0,X,0,0,-Math.PI/2),[-.24,-.1].forEach(ht=>et(yt,He(.06,qt*1.2,qt*3.2,.01),Ft.siyah,nt+ht,0,X)),et(yt,te(qt*.8,qt*.8,.03,14),Ft.siyah,nt+.01,0,X,0,0,-Math.PI/2)),r.ry)for(let ht=0;ht<4;ht++)et(yt,te(qt*1.42,qt*1.42,.08,18),Ft.isin,nt*.36+.6+ht*.17,0,X,0,0,-Math.PI/2)});let Zt=en(yt);rt.add(Zt);let ie=null,ce=[];if(r.dr){ie=new $t;let X=new $t;et(X,He(.62,.22,.4,.09),Ft.koyu),et(X,He(.3,.1,.26,.04),Ft.celik,-.04,.13,0),et(X,new _i(.08,14,10),Ft.isin,.31,0,0),et(X,te(.03,.03,.42,8),Ft.siyah,.24,-.15,0,0,0,-Math.PI/2),[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([jt,C])=>{et(X,He(.06,.05,.62,.02),Ft.siyah,jt*.3,.04,C*.32,0,jt*C*.7,0),et(X,te(.045,.06,.13,10),Ft.celik,jt*.48,.09,C*.55);let b=et(ie,new Ds(.3,20),Ft.pervane,jt*.48,.17,C*.55,-Math.PI/2);ce.push(b)}),ie.add(en(X)),ie.scale.setScalar(.8+i*.06);let ht=new $t;ht.rotation.y=Math.PI/2,ht.add(ie),u.add(ht)}let xe=new Ye,G=new gi,rn=Wn(0,0,1),Te=Wn(0,0,0),Ze=Wn(1,1,1),wt={kok:u,kule:Ht,namlu:rt,dron:ie,olcu:{L:l*e.s,yuk:(p+d)*e.s,en:(f+.15)*e.s,tepe:(p+d+(r.rk?.75:r.mk?.4:.2))*e.s},uz:nt,guncelle(X,ht,jt){j.offset.x=X/e.s/.62%1,G.setFromAxisAngle(rn,-X/e.s/Q),lt.forEach(([C,b,q,gt],dt)=>{xe.compose(Te.set(C,b,q),G,Ze.set(gt,gt,1)),ot.forEach(Rt=>Rt.setMatrixAt(dt,xe))}),ot.forEach(C=>{C.instanceMatrix.needsUpdate=!0}),Zt.position.x=-ht,ue.rotation.z=rt.rotation.z*.9,ie&&(ie.position.set(-l*.12*e.s,(p+d*.9)*e.s+.25+Math.sin(jt*1.6)*.1,-f*e.s-.75),ie.rotation.x=Math.sin(jt*1.1)*.05)},ucu(X){return u.updateMatrixWorld(!0),rt.localToWorld(X.set(nt+.08,0,0))},mili(X){return u.updateMatrixWorld(!0),rt.getWorldPosition(X)},mkUcu(X){return ue.localToWorld(X.set(.8,0,0))},rkUcu(X){return Ht.localToWorld(X.set(-h*.3,d+.7,0))},hvUcu(X){return g.localToWorld(X.set(T+.7,p+1,-f*.62))},drUcu(X){return ie.localToWorld(X.set(.4,-.1,0))},at(){Mi(u),N.dispose(),j.dispose(),Fe.dispose()}};return wt.guncelle(0,0,0),wt}var Oi=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Nn(n){return Po(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new re(e),s=t.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=i.r,r[a*3+1]=i.g,r[a*3+2]=i.b;return t.setAttribute("color",new vn(r,3)),t}))}var Kv=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function am(n,t){let e=new rh({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=rr,e.toneMapping=_o,e.toneMappingExposure=.86;let i=new Is,s=new Ln(44,1,.5,420),r=new Ln(44,1,.5,420),a=new la(e),o=a.fromScene(new lh,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new ta(16777215,8947848,1.2),c=new ea(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new Xr(16777215,40,190);let h=new ai({vertexColors:!0,flatShading:!0}),d=new ai({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],u=0,g=0,_=0,m=1,p=1;function v(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[u])),e.setSize(m,p,!1),c.castShadow=u<4}function T(y){if(g++,_+=y,g<80)return;let w=_/g;g=0,_=0,w>.026&&u<f.length-1&&(u++,v())}function S(y,w){m=y,p=w,[s,r].forEach(I=>{I.aspect=y/w,I.fov=y>=w?50:57,I.updateProjectionMatrix()}),v()}function R(y,w){let I=t.rng(w);return Ms(256,256,D=>{for(let k=0;k<4;k++){D.fillStyle=y[Math.floor(I()*3)],D.fillRect(0,k*64,256,64),D.strokeStyle="rgba(80,48,18,.3)",D.lineWidth=2;for(let Z=0;Z<5;Z++){let tt=k*64+6+I()*52,_t=I()*8-4;D.beginPath(),D.moveTo(0,tt),D.bezierCurveTo(80,tt+_t,170,tt-_t,256,tt),D.stroke()}D.fillStyle="rgba(66,38,14,.75)",D.fillRect(0,k*64,256,3),D.beginPath(),D.arc(12,k*64+32,3.4,0,7),D.arc(244,k*64+32,3.4,0,7),D.fill()}},!0)}let E={a:Ne(16777215,{map:R(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Ne(16777215,{map:R(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Ne(16777215,{map:R(["#80552C","#744A25","#8C6034"],13),roughness:.9})};E.a.userData.kutuUv=E.b.userData.kutuUv=E.k.userData.kutuUv=.42;let x=Ne(5857642,{roughness:.5,metalness:.4}),M=Ne(2365197,{roughness:1}),F=Ne(14997176,{roughness:.95,side:li}),L=Ne(13482894,{roughness:1}),O=Ne(8226445,{roughness:.4,metalness:.5}),H=[];function j(y){let w=0;for(let I of H){let D=(y-I.z)/I.w;if(D>-.5&&D<.5){let k=Math.cos(D*Math.PI);w+=I.h*k*k}}return w}let N=y=>1-Oi(26,62,y),K=null,it=null,$=null,pt=null,Q=0,lt=new Se(new _i(330,24,16),new xi({side:Tn,fog:!1,depthWrite:!1}));lt.renderOrder=-2,i.add(lt);function ot(y,w,I,D){let k=new Ni(y,w,Math.max(1,I.length)),Z=new fn;return k.count=I.length,I.forEach((tt,_t)=>{Z.position.set(tt[0],tt[1],tt[2]),Z.rotation.set(0,tt[4]||0,0),Z.scale.setScalar(tt[3]),tt[5]&&(Z.scale.y*=tt[5]),Z.updateMatrix(),k.setMatrixAt(_t,Z.matrix)}),k.castShadow=!!D,k.receiveShadow=!!D,k.frustumCulled=!1,K.add(k),k}function Ht(y,w,I,D,k){H=D||[],K&&(Mi(K),Mi(it)),$=Kv[y];let Z=$,tt=t.rng(w*313+7);K=new $t,it=new $t,i.add(K,it),Q=I,i.fog.color.set(Z.sis),i.fog.near=45,i.fog.far=Z.bitki==="us"||Z.bitki==="volkan"?210:230,l.color.set(Z.goge[0]),l.groundColor.set(Z.goge[1]),l.intensity=Z.goge[2],c.color.set(Z.gunes[0]),c.intensity=Z.gunes[1],lt.material.map&&lt.material.map.dispose();let _t="#"+new re(Z.sis).getHexString();lt.material.map=Ms(512,512,(Pt,Kt,ge)=>{let Re=Pt.createLinearGradient(0,0,0,ge);if(Re.addColorStop(0,Z.gok[0]),Re.addColorStop(.3,Z.gok[0]),Re.addColorStop(.42,Z.gok[1]),Re.addColorStop(.495,Z.gok[2]),Re.addColorStop(.51,_t),Re.addColorStop(1,_t),Pt.fillStyle=Re,Pt.fillRect(0,0,Kt,ge),Z.bitki==="us"){Pt.fillStyle="rgba(215,226,242,.75)";for(let In=0;In<190;In++)Pt.beginPath(),Pt.arc(tt()*Kt,ge*(.1+tt()*.36),.35+tt()*.5,0,7),Pt.fill()}}),lt.material.needsUpdate=!0;let Ot=34,Bt=-(I+190),le=new Vn(200,Ot-Bt,66,Math.round((Ot-Bt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(Ot+Bt)/2),he=le.attributes.position,Oe=new Float32Array(he.count*3),ve=Z.yer.map(Pt=>new re(Pt)),we=new re(Z.yol),Je=new re;for(let Pt=0;Pt<he.count;Pt++){let Kt=he.getX(Pt),ge=he.getZ(Pt),Re=Math.abs(Kt),In=Math.sin(Kt*.19+ge*.11)+Math.sin(Kt*.07-ge*.17+2)*1.2,$e=Oi(13,40,Re)*(2.4+In*1.7)+Math.max(0,Re-38)*.16+(Re>4?Math.sin(Kt*.9+ge*.7)*.05:0)+j(ge)*N(Re);he.setY(Pt,$e),Je.copy(ve[0]).lerp(ve[1],Oi(-1,1.6,In)).lerp(ve[2],Oi(.55,1,Math.sin(Kt*.37-ge*.29))*.6),Je.lerp(we,(1-Oi(2.6,5.2,Re))*.85),Oe.set([Je.r,Je.g,Je.b],Pt*3)}le.setAttribute("color",new vn(Oe,3)),le.computeVertexNormals();let Ue=new Se(le,new ai({vertexColors:!0}));Ue.receiveShadow=!0,K.add(Ue);let _n=Pt=>{let Kt=new Vn(.62,Ot-Bt,1,Math.round((Ot-Bt)/1.6)).rotateX(-Math.PI/2).translate(Pt,.02,(Ot+Bt)/2),ge=Kt.attributes.position;for(let Re=0;Re<ge.count;Re++)ge.setY(Re,ge.getY(Re)+j(ge.getZ(Re)));return Kt.computeVertexNormals(),Kt},ei=[];[-1.05,1.05].forEach(Pt=>ei.push([_n(Pt),we.clone().multiplyScalar(.84)]));let Fn=new Se(Nn(ei),h);Fn.receiveShadow=!0,K.add(Fn);let ss=(Pt,Kt)=>{let ge=Math.abs(Pt),Re=Math.sin(Pt*.19+Kt*.11)+Math.sin(Pt*.07-Kt*.17+2)*1.2;return Oi(13,40,ge)*(2.4+Re*1.7)+Math.max(0,ge-38)*.16+j(Kt)*N(ge)},Vi=[],Es=[],Vf=[],kh=()=>tt()<.5?-1:1;for(let Pt=Ot-14;Pt>Bt+20;Pt-=2.1){let Kt=kh()*(17+tt()*tt()*62);Vi.push([Kt,ss(Kt,Pt)-.1,Pt,.9+tt()*.9,tt()*6])}for(let Pt=Ot-10;Pt>Bt+20;Pt-=5.5){let Kt=kh()*(16.5+tt()*40);Es.push([Kt,ss(Kt,Pt)-.2,Pt+tt()*3,.8+tt()*1.1,tt()*6])}for(let Pt=Ot;Pt>Bt+30;Pt-=1.5){let Kt=kh()*(4.6+tt()*13);Vf.push([Kt,ss(Kt,Pt),Pt,.12+tt()*.22,tt()*6,.7])}let ba=(Pt,Kt)=>Nn([[new nr(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Pt],[new nr(.8,0).translate(1.2,.35,.4),Kt]]),Wf=(Pt,Kt,ge)=>Nn([[te(.18,.26,1.2,7).translate(0,.6,0),ge?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Re=>[[new En(1.7-Re*.36,1.9,8).translate(0,1.9+Re*1,0),Re%2?Pt:Kt],...ge?[[new En(1.2-Re*.26,1.34,8).translate(0,2.2+Re*1,0),"#BFCDD4"]]:[]])]),Wm=(Pt,Kt)=>Nn([0,1,2,3].map(ge=>[te(2.3-ge*.35,2.7-ge*.35,1.8,7).rotateY(ge).translate(Math.sin(ge)*.25,.9+ge*1.75,0),ge%2?Pt:Kt]).concat([[te(2,1.5,.9,7).translate(.2,7.6,0),Pt]])),Wi=Z.bitki;if(Wi==="cam"&&(ot(Wf("#3d5234","#33472d"),h,Vi),ot(ba("#7c8078","#6d716a"),h,Es)),Wi==="kar"&&(ot(Wf("#94a9a8","#8b9f9f",!0),h,Vi),ot(ba("#b9c6cf","#abb9c4"),h,Es)),Wi==="kanyon"&&(ot(Wm("#a35c3e","#b56d48"),h,Es.map(Pt=>[Pt[0]*1.35,Pt[1]-.4,Pt[2],Pt[3],Pt[4]])),ot(ba("#a8623f","#8f5236"),h,Vi.filter((Pt,Kt)=>Kt%2)),ot(Nn([[new Ls(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Pt=>[[new Ls(.17,.5,3,7).rotateZ(Math.PI/2).translate(Pt*.5,1.2+Pt*.25,0),"#577246"],[new Ls(.17,.7,3,7).translate(Pt*.82,1.65+Pt*.25,0),"#5e7a4c"]])]),h,Vi.filter((Pt,Kt)=>Kt%2===0))),Wi==="volkan"&&(ot(Nn([[new En(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new En(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),h,Vi.filter((Pt,Kt)=>Kt%2)),ot(ba("#4a3a3b","#3d2f31"),h,Es),ot(Nn([[new bn(1.5,1.7,.1,9),"#a8482b"],[new bn(.95,1,.13,8),"#c9683a"]]),new xi({vertexColors:!0}),Es.map((Pt,Kt)=>[Math.sign(Pt[0])*(15+Kt*7%9),ss(15+Kt*7%9,Pt[2])+.22,Pt[2]-4,1,0]).filter((Pt,Kt)=>Kt%2))),Wi==="us"){let Pt=Nn([[pe(6,3.4,5,0,1.7,0),"#3c4b57"],[new bn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[pe(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),Kt=Nn([...[-1,1].flatMap($e=>[-1,1].map(Js=>[te(.1,.12,6,6).translate($e*.9,3,Js*.9),"#46535e"])),[pe(2.6,.2,2.6,0,6,0),"#46535e"],[pe(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[pe(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),ge=Nn([[pe(.12,1.7,.12,-1.6,.85,0),"#53616b"],[pe(3.2,.09,.06,0,1.45,0),"#5b6973"],[pe(3.2,.09,.06,0,.8,0),"#5b6973"]]),Re=Es.filter(($e,Js)=>Js%3===0).map($e=>[Math.sign($e[0])*(24+Math.abs($e[0])*.5),.4+ss(24+Math.abs($e[0])*.5,$e[2])*.6,$e[2],1,0]);ot(Pt,h,Re),ot(new Vn(1.5,.7).translate(1.9,2.6,2.56),new xi({color:12560744}),Re),ot(Kt,h,Es.filter(($e,Js)=>Js%3===1));let In=[];for(let $e=Ot;$e>Bt+20;$e-=3.2)In.push([-15.5,.2,$e,1,Math.PI/2],[15.5,.2,$e,1,Math.PI/2]);ot(ge,h,In),ot(ba("#4a5a5e","#3e4c52"),h,Vi.filter(($e,Js)=>Js%3===0))}ot(new nr(1,0),new ai({color:new re(Z.yer[1]).lerp(new re(9079430),.35),flatShading:!0}),Vf),Hm(w,I,ss,k);let Ea=[],Xm=new re(Z.sis);for(let Pt=0;Pt<46;Pt++){let Kt=-2.9+5.8*(Pt+tt()*.7)/46,ge=215+tt()*60,Re=20+tt()*34*(.45+Math.min(1,Math.abs(Kt)*1.5)),In=new re(Z.dag[Pt%2]).lerp(Xm,(ge-215)/110+.12),$e=Wi==="kanyon"?new bn(15+tt()*9,24+tt()*10,Re*.8,7):new En(26+tt()*24,Re,7,3);$e.rotateY(tt()*6).translate(Math.sin(Kt)*ge,Re*.36-3,-Math.cos(Kt)*ge),Ea.push([$e,In]),Wi==="kar"&&Ea.push([new En(9+tt()*5,Re*.3,7).translate(Math.sin(Kt)*(ge-1),Re*.76-2,-Math.cos(Kt)*(ge-1)),"#d9e3e9"])}Wi==="volkan"&&(Ea.push([new bn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new bn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Pt,Kt])=>{for(let ge=0;ge<7*Kt;ge++){let Re=13+ge*6.63,In=70-ge*9.4,$e=Pt+Math.sin(ge*1.7)*.07;Ea.push([pe(2.6+ge*.35,12.4,2.6).rotateX(-.62).rotateY(-$e).translate(52+Math.sin(-$e)*Re*.97,In,-205+Math.cos($e)*Re*.97),ge%2?"#b9552f":"#c26238"])}}));let Ym=new Se(Nn(Ea),new ai({vertexColors:!0,flatShading:!0,fog:!1}));if(it.add(Ym),Wi==="us"){let Pt=new Se(new Ds(15,40),new xi({fog:!1,map:Ms(256,256,Kt=>{Kt.fillStyle="#cdd7e2",Kt.fillRect(0,0,256,256),Kt.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(ge=>{Kt.beginPath(),Kt.arc(...ge,0,7),Kt.fill()})})}));Pt.position.set(74,96,-260),Pt.lookAt(0,0,0),it.add(Pt)}let Xf=[];for(let Pt=0;Pt<13;Pt++){let Kt=-2.4+4.8*tt(),ge=235,Re=62+tt()*60,In=3.4+tt()*3.4;for(let $e=0;$e<5;$e++)Xf.push([new lo(1,2).scale(In*(1.7+tt()),In*(.55+tt()*.3),In).translate(Math.sin(Kt)*ge+($e-2)*In*1.5,Re+tt()*In*.6,-Math.cos(Kt)*ge),"#ffffff"])}let qm=new Se(Nn(Xf),new ai({color:new re(Z.gok[1]).lerp(new re(16777215),Wi==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new re(Z.gok[1]).multiplyScalar(.25)}));it.add(qm),[K,it].forEach(Pt=>Pt.traverse(Kt=>{Kt!==Pt&&(Kt.updateMatrix(),Kt.matrixAutoUpdate=!1)})),W.count=0,Et.length=0,ue.forEach(Pt=>{Pt.visible=!1}),G()}let Gt=170,W=new Ni(new Sn(1,1,1),Ne(16777215,{roughness:.85}),Gt),Et=[],Lt=new fn,ee=new re;for(let y=0;y<Gt;y++)W.setColorAt(y,ee.set(16777215));W.count=0,W.frustumCulled=!1,W.castShadow=!0,i.add(W);let kt=["#B9854C","#A97540","#C29158","#8a5a2c"],At=Math.random;function Fe(y,w,I,D,k,Z,tt=1){for(let _t=0;_t<Z;_t++){let Ot=At()*6.28,Bt=At()*D*.8;Et.push({x:y+Math.cos(Ot)*Bt,y:w+Math.sin(Ot)*Bt,z:I+At()*.2,vx:(Math.cos(Ot)*2.6+(At()-.5)*2)*tt,vy:(2+Math.sin(Ot)*2.4+At()*3)*tt,vz:(-1.2-At()*3.4)*tt,a:At()*6,b:At()*6,va:(At()-.5)*9,vb:(At()-.5)*7,w:D*(.22+At()*.34),h:D*(.12+At()*.16),d:.1+At()*.08,om:1.5+At()*.6,c:k&&_t%3===0?k:kt[_t%4]})}Et.length>Gt&&Et.splice(0,Et.length-Gt)}function ae(y){for(let w=Et.length-1;w>=0;w--){let I=Et[w];I.vy-=12*y,I.x+=I.vx*y,I.y+=I.vy*y,I.z+=I.vz*y,I.a+=I.va*y,I.b+=I.vb*y;let D=j(I.z)+.08;I.y<D&&(I.y=D,I.vy<-1?I.vy*=-.28:I.vy=0,I.vx*=.7,I.vz*=.7,I.va*=.6,I.vb*=.6),(I.om-=y)<=0&&Et.splice(w,1)}W.count=Et.length,Et.forEach((w,I)=>{let D=Math.min(1,w.om*2.4);Lt.position.set(w.x,w.y,w.z),Lt.rotation.set(w.a,w.b,w.a*.6),Lt.scale.set(w.w*D,w.h*D,w.d*D),Lt.updateMatrix(),W.setMatrixAt(I,Lt.matrix),W.setColorAt(I,ee.set(w.c))}),W.instanceMatrix.needsUpdate=!0,W.instanceColor.needsUpdate=!0}let me=Ms(64,64,y=>{let w=y.createRadialGradient(32,32,2,32,32,31);w.addColorStop(0,"rgba(255,255,255,.85)"),w.addColorStop(.5,"rgba(255,255,255,.4)"),w.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=w,y.fillRect(0,0,64,64)}),ue=[];for(let y=0;y<44;y++){let w=new qa(new qr({map:me,transparent:!0,opacity:0,depthWrite:!1}));w.visible=!1,i.add(w),ue.push(w)}function rt(y,w,I,D,k,Z,tt=0,_t=0,Ot=0,Bt=.42){for(let le=0;le<D;le++){let he=ue.find(Oe=>!Oe.visible);if(!he)return;he.visible=!0,he.material.color.set(Z||$.yol).multiplyScalar(.8),he.material.opacity=0,he.position.set(y+(At()-.5)*k,w+(At()-.5)*k*.6,I+(At()-.5)*k),he.userData={vx:tt*(.4+At()*.6)+(At()-.5)*.7,vy:_t*(.4+At()*.6)+.25+At()*.4,vz:Ot*(.4+At()*.6)+(At()-.5)*.7,r:k*(.8+At()*.5),t:0,om:.9+At()*.5,g:Bt},he.scale.setScalar(.01)}}function yt(y){ue.forEach(w=>{if(!w.visible)return;let I=w.userData;if(I.t+=y,I.t>=I.om){w.visible=!1;return}let D=I.t/I.om;I.vx*=Math.exp(-y*2),I.vz*=Math.exp(-y*2),w.position.x+=I.vx*y,w.position.y+=I.vy*y,w.position.z+=I.vz*y,w.scale.setScalar(I.r*(.8+D*1.5)),w.material.opacity=Math.min(1,D*7)*(1-D)*I.g})}let nt={};function Mt(y,w,I,D,k){let Z=[y,w,I,D,k].join("|");if(nt[Z])return nt[Z];let tt=y==="kapak"?t.kapak(64):t.tahta(y,64,w,I,D,k),_t=new er(tt);_t.colorSpace=Un,_t.anisotropy=4;let Ot=Ne(16777215,{map:_t,alphaTest:.5,roughness:.8});return Ot.userData.oran=tt.olcu/64,nt[Z]=Ot}let xt=(()=>{let y=new gs;return y.moveTo(-1,.9),y.lineTo(0,1),y.lineTo(1,.9),y.lineTo(.94,-.15),y.quadraticCurveTo(.7,-.75,0,-1),y.quadraticCurveTo(-.7,-.75,-.94,-.15),y.closePath(),y})(),qt={yuvarlak:new bn(1,1,.2,32).rotateX(Math.PI/2),kare:new Sn(2,2,.2),kalkan:new sr(xt,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};qt.kapak=qt.yuvarlak;let Zt=new Vn(1,1),ie=new Sn(1,1,1),ce=[],xe=[];function G(){ce.forEach(y=>i.remove(y)),ce=[],xe.forEach(y=>Mi(y.g)),xe=[],St&&(Mi(St.g),St=null),Hi(),Object.values(Tt).forEach(y=>y.forEach(w=>{w.visible=!1}))}function rn(y){if(y.tip==="fici"){xn(y);return}let w=new $t,I=new $t;w.add(I),w.userData={tb:I,k:""},y.nes=w;let D=y.kilit?"kapak":y.sekil,k=new Se(qt[D],y.zirh||y.kilit?x:E.k);k.scale.set(y.r*(y.zirh?1.05:.99),y.r*(y.zirh?1.05:.99),1),k.castShadow=!0,k.receiveShadow=!0;let Z=new Se(Zt,Mt(D,y.renk,0,y.no,y.zirh));if(Z.position.z=.108,Z.receiveShadow=!0,I.add(k,Z),w.userData.yz=Z,w.userData.bd=k,y.tip==="balon"){let tt=ti(y.renk).clone();tt.position.y=y.r,w.add(tt)}if(y.tip==="araba"){let tt=new Se(ie,E.a);tt.castShadow=!0,w.add(tt),w.userData.kz=tt;let _t=new $t;et(_t,pe(1.9,.3,1.1),E.b,0,.62,0),[-.6,.6].forEach(Bt=>[-.5,.5].forEach(le=>et(_t,te(.3,.3,.16,14),Ft.siyah,Bt,.3,le,Math.PI/2)));let Ot=en(_t);Ot.traverse(Bt=>{Bt.castShadow=!0}),w.add(Ot),w.userData.ar=Ot}if(y.tip==="dik"||y.tip==="cik"||y.tip==="kacak"){let tt=new Se(ie,E.a);if(tt.castShadow=!0,w.add(tt),w.userData.kz=tt,y.tip!=="cik"){let _t=new Se(ie,E.k);_t.castShadow=!0,w.add(_t),w.userData.ay=_t}}y.tip==="ip"&&[-1,1].forEach(tt=>{let _t=new Se(ie,L);w.add(_t),w.userData["i"+tt]=_t}),i.add(w),ce.push(w)}function Te(y){y.nes&&(i.remove(y.nes),ce=ce.filter(w=>w!==y.nes),y.nes=null)}function Ze(y,w){let I=y.nes;if(!I)return;let D=I.userData;if(y.tip==="fici"){Ri(y,w);return}let k=(y.k===void 0?1:y.k)*(y.git!==void 0?y.git:Math.max(0,Math.min(1,y.gel)));if(y.k!==void 0&&I.scale.setScalar(.3+.7*k),I.visible=k>.01,!I.visible)return;let Z=y.kilit?"kapak":y.sekil,tt=Math.max(0,Math.min(3,Math.ceil((1-y.hp/y.mhp)*3))),_t=Z+tt;if(D.k!==_t){D.k=_t;let he=Mt(Z,y.renk,Z==="kapak"?0:tt,y.no,y.zirh);D.yz.material=he,D.yz.scale.setScalar(he.userData.oran*y.r),Z!=="kapak"&&D.bd.geometry!==qt[Z]&&(D.bd.geometry=qt[Z])}let Ot=1-(1-k)*(1-k),Bt=y.tip==="dik"||y.tip==="kacak"||y.tip==="cik"||y.tip==="araba";D.ar&&D.ar.position.set(0,-y.y,-.25);let le=Bt?(1-Ot)*(y.y+y.r+.4):0;if(I.position.set(y.x,y.y-le,y.z),D.tb.scale.setScalar(Bt?1:.25+.75*Ot),D.tb.rotation.set(-y.sal*.16+Math.sin(w*11)*y.sal*.05,Bt?Math.PI*(1-Oi(.62,1,k)):0,(y.a||0)*.6+(y.don||0)),D.kz){let he=y.y-0;D.kz.scale.set(.2,he+.2,.16),D.kz.position.set(0,-he/2,-.2),D.ay&&(D.ay.scale.set(1,.16,.5),D.ay.position.set(0,-y.y+.08,-.2))}y.tip==="ip"&&[-1,1].forEach(he=>{let Oe=D["i"+he],ve=he*y.r*.55,we=y.r*.6,Je=y.bx+he*y.r*.55-y.x,Ue=y.by-y.y,_n=Math.hypot(Je-ve,Ue-we);Oe.scale.set(.055,_n*Ot,.055),Oe.position.set((ve+Je)/2,(we+Ue)/2,0),Oe.rotation.z=-Math.atan2(Je-ve,Ue-we)})}function wt(y,w){let I=new $t;y(I);let D=en(I);D.position.z=w,i.add(D);let k={g:D,gel:0,git:null,h:9};return xe.push(k),k}let X=(y,w,I,D)=>wt(k=>{I.forEach(tt=>{et(k,pe(w-y+.5,.12,.12),O,(y+w)/2,tt,-.26),et(k,pe(w-y+.5,.05,.2),x,(y+w)/2,tt-.09,-.26)});let Z=Math.max(...I)+.6;[y-.35,w+.35].forEach(tt=>{et(k,pe(.34,Z,.34),x,tt,Z/2,-.26),et(k,pe(.9,.2,1.1),E.k,tt,.1,-.26)})},D),ht=(y,w,I,D)=>wt(k=>{et(k,pe(w-y+1.6,.38,.38),E.a,(y+w)/2,I+.2,0),[y-.3,w+.3].forEach((Z,tt)=>{et(k,pe(.4,I+.4,.4),E.a,Z,I/2+.2,0),et(k,pe(.24,1.9,.24),E.k,Z+(tt?-.65:.65),I-.65,0,0,0,tt?-.78:.78),et(k,pe(1.3,.24,1.3),E.k,Z,.12,0),[-1,1].forEach(_t=>et(k,pe(.2,1.5,.2),E.k,Z,.7,_t*.45,_t*.6))})},D),jt=(y,w)=>wt(I=>{y.forEach(([D,k])=>{let Z=b(k).clone();Z.position.set(D,k/2,.55),I.add(Z),Z.children.forEach(tt=>{tt.geometry=tt.geometry.clone()})})},w),C={};function b(y){if(C[y])return C[y];let w=new $t,I=y*.13;et(w,pe(y*.94,y*.94,y*.94),E.b);for(let D of[-1,1])for(let k of[-1,1])et(w,pe(y,I,I),E.k,0,D*(y-I)/2,k*(y-I)/2),et(w,pe(I,y,I),E.k,D*(y-I)/2,0,k*(y-I)/2),et(w,pe(I,I,y),E.k,D*(y-I)/2,k*(y-I)/2,0);return[-1,1].forEach(D=>{et(w,pe(I,y*1.2,I*.7),E.k,0,0,D*y*.465,0,0,.785),et(w,pe(I*.7,y*1.2,I),E.k,D*y*.465,0,0,.785,0,0)}),C[y]=en(w)}function q(y,w,I){let D=b(I).clone();return D.position.set(y,I/2+j(w),w),D.rotation.y=y*7%.6,i.add(D),ce.push(D),D}function gt(y){i.remove(y),ce=ce.filter(w=>w!==y)}function dt(y){for(let w=xe.length-1;w>=0;w--){let I=xe[w];if(I.git!==null){if(I.git+=y,I.git>1.4){Mi(I.g),xe.splice(w,1);continue}I.g.position.y=-Oi(.1,1.4,I.git)*11}else I.gel=Math.min(1,I.gel+y*1.6),I.g.position.y=-(1-Oi(0,1,I.gel))*11}}function Rt(){xe.forEach(y=>{y.git===null&&(y.git=0)})}let St=null,V=1/40,ut=(y,w)=>new Vn(y*V,w*V);function Dt(y){let w=new $t;return y.forEach(I=>{let D=new $t;I({k:(_t,Ot,Bt,le,he,Oe,ve=0,we=0,Je=0,Ue=0)=>et(D,He(le*V,he*V,Oe*V,.05),_t,(Ot+le/2-190)*V,(400-Bt-he/2)*V,ve*V,Je,Ue,we),s:(_t,Ot,Bt,le,he,Oe=0,ve)=>et(D,te(le*V,(ve||le)*V,he*V,26),_t,(Ot-190)*V,(400-Bt)*V,Oe*V,Math.PI/2),q:D,g:(_t,Ot,Bt,le,he=0,Oe=0,ve=0,we=0)=>et(D,_t,Ot,(Bt-190)*V,(400-le)*V,he*V,Oe,ve,we)});let k=en(D),Z=new Yn().setFromObject(k),tt=Z.getCenter(Wn(0,0,0));k.children.forEach(_t=>_t.geometry.translate(-tt.x,-tt.y,-tt.z)),k.position.copy(tt),k.userData={o:tt.clone()},w.add(k)}),w}let U={kale:{on:66,kur:()=>{let y=(w,I)=>D=>{D.k(E.a,w,40,96,360,96);for(let k=0;k<3;k++)[-1,1].forEach(Z=>D.k(E.b,w-4+k*38,14,28,32,24,Z*40));[-1,1].forEach(k=>D.k(E.b,w-6+(k>0?80:0),14,28,32,24,0)),D.k(E.k,w-6,40,108,12,108),D.k(E.k,w-6,178,108,12,106),D.k(E.k,w-8,376,112,24,112),D.k(M,w+40,316,16,46,100),D.k(E.k,w+45,-46,6,62,6),D.g(Zn(ci([[0,0],[1.3,-.35],[0,-.75]]),.06,0),I,w+51,-44,0)};return[y(14,Ft.kirmizi),y(270,Ft.kirmizi),w=>{w.k(E.b,106,128,84,272,60),w.k(E.k,106,126,84,10,70),[110,152].forEach(I=>w.k(E.a,I,100,30,30,26,18))},w=>{w.k(E.b,190,128,84,272,60),w.k(E.k,190,126,84,10,70),[196,239].forEach(I=>w.k(E.a,I,100,30,30,26,18))},w=>{w.k(M,146,318,88,82,64),w.g(te(44*V,44*V,64*V,24),M,190,322,0,Math.PI/2),[158,180,202,222].forEach(I=>w.k(x,I-3,292,6,108,6,34)),[330,364].forEach(I=>w.k(x,146,I,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let y=(I,D,k)=>Z=>{Z.g(te(5*V,7*V,k*V,12),E.k,I,D+k/2,0)},w=(I,D,k,Z)=>tt=>{let _t=new bn(k*.62*V,k*.62*V,Z*V,14,1,!0,-.95,1.9).scale(1,1,.55);tt.g(_t,F,I+k/2,D+Z/2,-14),tt.k(E.k,I-8,D-5,k+16,9,9,4),tt.k(E.k,I-4,D+Z-3,k+8,7,7,4)};return[I=>{I.g(Zn(ci([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),E.a,190,400,0),I.g(Zn(ci([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),E.k,190,400,0),I.g(Zn(ci([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),E.k,190,400,0),[120,160,220,260].forEach(D=>{I.k(M,D-11,334,22,20,126),I.g(te(6*V,6*V,30*V,12),x,D,344,70,Math.PI/2)})},I=>{I.k(E.b,292,196,62,50,90),I.k(E.k,288,190,70,9,98)},y(96,10,250),y(286,24,220),y(190,0,260),w(34,40,124,140),w(226,50,120,140),w(140,18,100,120),I=>{I.k(E.k,-40,214,78,9,9,0,.32),I.g(Zn(ci([[0,0],[1.3,-.35],[0,-.75]]),.06,0),Ft.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[y=>{let w=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([I,D])=>new vt(I,D));y.g(new co(w,20).rotateZ(-Math.PI/2),E.a,190,140,0),[90,160,240,310].forEach((I,D)=>y.g(new Ki([1.24,1.26,1.12,.8][D],.05,6,26),E.k,I,140,0,0,Math.PI/2)),y.g(new _i(.55,18,12,0,7,0,1.6),Ft.isin,160,96,0)},y=>y.k(E.b,86,206,208,14,300,0,0),y=>y.k(E.b,96,74,176,12,270,-10,0),y=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([w,I])=>y.k(E.k,w,80,8,134,8,I*96))},y=>{y.g(Zn(ci([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),E.b,340,150,0),y.k(E.b,318,132,52,9,130,0)},y=>{y.k(x,2,62,10,164,20,0,0),y.g(te(.36,.3,.5,16),Ft.kirmizi,6,144,0,0,0,Math.PI/2)},y=>{[140,210].forEach(w=>{y.k(E.k,w,220,8,36,8,30),y.k(E.k,w,220,8,36,8,-30)}),[-34,34].forEach(w=>y.s(Ft.siyah,178,262,17,12,w))}]},cark:{on:34,kur:()=>{let y=(I,D)=>{let k=new gs;return k.absarc(0,0,164*V,I,D,!1),k.absarc(0,0,122*V,D,I,!0),k.closePath(),Zn(k,1,.05)},w=[I=>{I.s(E.k,190,172,62,48),I.s(x,190,172,30,62)}];for(let I=0;I<4;I++)w.push(D=>{D.g(y(I*Math.PI/2,(I+1)*Math.PI/2),I%2?E.a:E.b,190,172,0),[.25,.75].forEach(k=>{let Z=(I+k)*Math.PI/2;D.g(pe(122*V,.55,.5,61*V,0,0),E.k,190,172,0,0,0,Z)});for(let k=0;k<4;k++){let Z=(I+(k+.5)/4)*Math.PI/2;D.g(pe(.22,.9,1.3,167*V,0,0),E.k,190,172,0,0,0,Z)}});return w}},robot:{on:62,kur:()=>[y=>{y.k(E.b,134,14,112,104,96),y.k(E.k,128,8,124,10,106),[156,206].forEach(w=>{y.k(M,w-2,92,28,12,100)}),y.k(x,120,44,14,38,40),y.k(x,246,44,14,38,40),y.k(x,186,-24,8,36,8),y.s(Ft.kirmizi,190,-28,9,14)},y=>{y.k(E.a,104,140,172,166,110),y.k(E.k,98,136,184,12,120),y.k(E.k,98,296,184,14,120),y.k(x,172,116,36,26,40)},y=>{y.k(E.b,22,150,56,128,70),y.k(E.k,76,172,30,26,34),y.k(E.k,16,144,68,14,82),y.k(x,26,276,14,34,40),y.k(x,60,276,14,34,40)},y=>{y.k(E.b,302,150,56,128,70),y.k(E.k,274,172,30,26,34),y.k(E.k,296,144,68,14,82),y.k(x,306,276,14,34,40),y.k(x,340,276,14,34,40)},y=>{y.k(E.a,98,306,58,78,76),y.k(E.k,88,378,76,22,116,10)},y=>{y.k(E.a,224,306,58,78,76),y.k(E.k,214,378,76,22,116,10)}]}};function ft(y,w,I,D,k){let Z=U[y],tt=new $t,_t=Dt(Z.kur()),Ot=t.DEV[y].don?172:200;_t.position.y=-(400-Ot)*V;let Bt=new $t;return Bt.add(_t),tt.add(Bt),tt.scale.setScalar(w*40),tt.position.set(I,D+(400-Ot)*w,k),i.add(tt),St={g:tt,dn:Bt,ic:_t,tip:y,t:0,dus:!1,gel:0,y0:D+(400-Ot)*w,h:11},t.DEV[y].don&&(St.tk=wt(le=>{let he=D+(400-Ot)*w;[-1,1].forEach(Oe=>{[-1,1].forEach(ve=>et(le,pe(.42,Math.hypot(he,2.2)+.4,.34),E.k,ve*1.1+I,he/2,Oe*1-.15,0,0,ve*Math.atan2(2.2,he))),et(le,pe(5.2,.3,.7),E.a,I,.15,Oe*1-.15)})},k)),t.DEV[y].asili&&(St.tk=ht(I-220*w,I+220*w,D+432*w,k-.3)),Z.on*w}function at(y,w){if(!St)return;let I=St;if(I.gel=Math.min(1,I.gel+y*.9),!I.dus){I.g.position.y=I.y0-(1-Oi(0,1,I.gel))*12,I.dn.rotation.z=-w;return}I.t+=y,I.ic.children.forEach((D,k)=>{let Z=D.userData;Z.v||(Z.v=Wn(Z.o.x*.16+(k*37%7-3)*.03,.3+k%3*.12,.25+k%2*.2),Z.w=Wn(.16+k%3*.06,.05,-Math.sign(Z.o.x||1)*(.14+k%4*.04))),!(I.t<k*.09)&&(Z.v.y-=y*1.9,D.position.addScaledVector(Z.v,y),D.rotation.x+=Z.w.x*y,D.rotation.z+=Z.w.z*y)}),I.t>3.4?(Mi(I.g),St=null):I.t>1.8&&(I.g.position.y-=y*4*(I.t-1.8))}function Nt(){St&&(St.dus=!0)}let Tt={},Ct={top:()=>{let y=new $t;return et(y,te(.17,.19,.6,14),Ft.pirinc,0,0,.1,-Math.PI/2),et(y,new En(.17,.42,14),Ft.koyu,0,0,-.4,-Math.PI/2),en(y)},ry:()=>{let y=new $t;return et(y,te(.17,.19,.7,14),Ft.isin,0,0,.1,-Math.PI/2),et(y,new En(.17,.5,14),Ft.beyaz,0,0,-.48,-Math.PI/2),en(y)},mk:()=>{let y=new $t;return et(y,te(.045,.05,.5,8),Ft.pirinc,0,0,0,-Math.PI/2),en(y)},rk:()=>{let y=new $t;return et(y,te(.14,.14,.8,12),Ft.beyaz,0,0,.1,-Math.PI/2),et(y,new En(.14,.34,12),Ft.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(w=>et(y,pe(w?.03:.5,w?.5:.03,.26),Ft.kirmizi,0,0,.42)),en(y)},hv:()=>{let y=new $t;return et(y,new _i(.3,16,12),Ft.koyu),et(y,te(.12,.2,.3,10),Ft.celik,0,0,.32,-Math.PI/2),en(y)}};Ct.dr=Ct.mk;function se(y){let w=Tt[y]||(Tt[y]=[]),I=w.find(D=>!D.visible);return I||(I=Ct[y](),I.traverse(D=>{D.receiveShadow=!1}),i.add(I),w.push(I)),I.visible=!0,I}let Ae=Wn(0,0,0);function bt(y,w,I,D,k,Z,tt,_t){y.position.set(w,I,D),y.lookAt(Ae.set(w-k,I-Z,D-tt)),y.scale.setScalar(_t)}let oe=(y,w,I,D)=>{let k=new Ni(new _i(D,8,6),new xi({color:w,transparent:!0,opacity:I,depthWrite:!1}),y);return k.frustumCulled=!1,k.visible=!1,i.add(k),k},be=oe(60,16777215,.8,.085),Vt=oe(60,16777215,.3,.06);function qe(y,w){if(y.visible=!!w&&w.length>2,!y.visible)return;let I=Math.min(60,w.length/3|0);y.count=I;for(let D=0;D<I;D++)Lt.position.set(w[D*3],w[D*3+1],w[D*3+2]),Lt.rotation.set(0,0,0),Lt.scale.setScalar(1+D*.045),Lt.updateMatrix(),y.setMatrixAt(D,Lt.matrix);y.instanceMatrix.needsUpdate=!0}let gn=y=>qe(be,y),Bi=y=>qe(Vt,y),qo=[Ne(12165228,{roughness:1}),Ne(10849628,{roughness:1})],va=Ne(13214780,{roughness:.7}),Zo=Ne(10127954,{roughness:.8}),Ko=new Ls(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),Jo=(y,w)=>wt(I=>{y.forEach(D=>{let k=Math.round(D.h/.42),Z=Math.max(2,Math.round(D.w/.95));for(let tt=0;tt<k;tt++)for(let _t=0;_t<Z;_t++)et(I,Ko,qo[(tt+_t)%2],D.x-D.w/2+(_t+.5)*D.w/Z+(tt%2?.12:-.12),.2+tt*.42,D.z-w)})},w),is=(y,w,I,D)=>{let k=new $t,Z=new $t;et(k,pe(.14,9,.14),x,-y/2-.14,4.5,0),et(k,pe(.14,9,.14),x,y/2+.14,4.5,0),et(Z,pe(y,w,.16),O,0,0,0),[-.3,.3].forEach(_t=>et(Z,pe(y,w*.1,.02),Zo,0,w*_t,.1)),Z.name="p";let tt=en(Z);return k.add(tt),k.position.set(I,0,D),k.userData.p=tt,i.add(k),ce.push(k),k},Ma=(y,w,I,D,k)=>{let Z=new $t,tt=new $t;et(tt,new Ki(D*.62,.13,6,36),E.k);for(let Ot=0;Ot<k;Ot++)et(tt,pe(D,.22,.2,D/2,0,0),E.k,0,0,0,0,0,Ot*6.2832/k);et(tt,te(.42,.42,.5,16),x,0,0,0,Math.PI/2);let _t=en(tt);return _t.position.set(0,w,-.35),Z.add(_t),[-1,1].forEach(Ot=>et(Z,pe(.32,Math.hypot(w,1.5)+.2,.3),E.a,Ot*.75,w/2,-.75,0,0,Ot*Math.atan2(1.5,w))),Z.position.set(y,0,I),Z.userData.d=_t,i.add(Z),ce.push(Z),Z},$o=y=>gt(y),wi=null;function gr(y,w){wi&&i.remove(wi);let I=new $t,D=new $t,k=j(y);et(I,pe(.36,1.5,.36),x,-w,.75,0),et(I,pe(.3,1.1,.3),x,w,.55,0);let Z=6,tt=_t=>{let Ot=new $t;for(let le=0;le<Z;le++)et(Ot,pe(w/Z-.01,.2,.16,_t*(le+.5)*w/Z,0,0),le%2?x:va);let Bt=en(Ot);return Bt.position.set(-_t*w,1.05,0),I.add(Bt),Bt};I.userData.k=[tt(1),tt(-1)],I.position.set(0,k,y),i.add(I),wi=I}function jo(y){wi&&wi.userData.k.forEach((w,I)=>{w.rotation.z=(I?-1:1)*y*1.35})}function Qo(){wi&&i.remove(wi),wi=null}function qs(y){return pt&&pt.at(),pt=gf(t,y),i.add(pt.kok),pt}let tl=()=>m<p?0:1.3+pt.olcu.en*.95;function Sa(y,w,I,D){let k=j(w)*.45,Z=pt.olcu,tt=(m<p?2.4:1.9)+Z.yuk,_t=4.8+Z.L*1.12,Ot=y.fov*Math.PI/360,Bt=Math.atan2(tt,_t-Z.L/2-.1),le=Bt-Math.atan(Math.tan(Ot)*(m<p?.72:.93)),he=Math.sin(I),Oe=Math.cos(I),ve=tl();y.position.set(he*_t+Oe*ve+(D||0),tt+k,w+Oe*_t-he*ve);let we=Wn(0,0,0).set(-he*Math.cos(le),-Math.sin(le),-Oe*Math.cos(le));y.lookAt(y.position.clone().add(we)),y.updateMatrixWorld(!0)}function el(y){return Sa(r,y,0),r}function Lh(y,w){let I=pt.olcu,D=-.62+Math.sin(w*.16)*.22,k=(4.8+I.L*1.7)*(m<p?1.42:1);s.position.set(Math.sin(D)*k,1.3+I.yuk*.62,y-Math.cos(D)*k),s.lookAt(0,I.yuk*(m<p?1.35:1.05)+.3,y),s.updateMatrixWorld(!0)}let Zs=Wn(0,0,0);function Dh(y,w,I,D){D=D||s,Zs.set(y,w,I).applyMatrix4(D.matrixWorldInverse);let k=-Zs.z;return Zs.applyMatrix4(D.projectionMatrix),{x:(Zs.x+1)/2*m,y:(1-Zs.y)/2*p,k:p/2/Math.tan(D.fov*Math.PI/360)/k,on:k>0}}let xr=new xo,A=new vt;function z(y,w,I,D){A.set(y/m*2-1,1-w/p*2),xr.setFromCamera(A,D||s);let k=xr.ray.origin,Z=xr.ray.direction,tt=Z.z<-.01?(I-k.z)/Z.z:60;return Z.y<0&&k.y+Z.y*tt<.05&&(tt=(.05-k.y)/Z.y),Wn(k.x+Z.x*tt,k.y+Z.y*tt,k.z+Z.z*tt)}function st(y,w,I){zi(y),Vm(y,I||0),ae(y),yt(y),dt(y),at(y,w)}function J(y){lt.position.set(0,0,y),it.position.set(0,0,y);let w=34/1536,I=Math.round(y/w)*w;c.target.position.set(0,0,I-10),c.position.set(-15,27,I+9),pt&&(pt.kok.position.z=y),e.render(i,s)}let Y=new Is;Y.background=new re(8160909),Y.environment=o,Y.environmentIntensity=.5,Y.fog=new Xr(8160909,24,52),Y.add(new ta(16777215,7827818,1.5));let It=new ea(16773852,2.6);It.position.set(6,11,-9),It.castShadow=!0,It.shadow.mapSize.set(1024,1024),Object.assign(It.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),It.shadow.normalBias=.04,Y.add(It);{let y=new Se(new Ds(60,40).rotateX(-Math.PI/2),Ne(6055018,{roughness:.9}));y.receiveShadow=!0;let w=new Se(new ho(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Ne(13214780,{roughness:.9}));w.receiveShadow=!0;let I=new Se(new bn(4.55,4.55,.02,56),Ne(7042170,{roughness:.85}));I.receiveShadow=!0,Y.add(y,w,I)}let Yt=new Ln(30,1,.5,120);function Ut(y,w,I,D,k,Z){let tt=y.width,_t=y.height;if(!tt||!_t)return;let Ot=w.kok.parent;Y.add(w.kok);let Bt=w.kok.position.clone(),le=w.kok.rotation.clone();w.kok.position.set(0,0,0),w.kok.rotation.set(0,0,0),w.kok.scale.setScalar(Z||1),Yt.aspect=tt/_t;let he=k||7+w.olcu.L*.85;Yt.position.set(Math.sin(I)*he,D,-Math.cos(I)*he),Yt.lookAt(0,k?w.olcu.tepe*.42:w.olcu.tepe*.46,0),Yt.updateProjectionMatrix();let Oe=Math.min(1,1e3/tt);e.setPixelRatio(1),e.setSize(Math.round(tt*Oe),Math.round(_t*Oe),!1),e.render(Y,Yt),y.getContext("2d").drawImage(n,0,0,tt,_t),w.kok.scale.setScalar(1),w.kok.position.copy(Bt),w.kok.rotation.copy(le),Y.remove(w.kok),Ot&&Ot.add(w.kok)}let Wt={};function ne(y,w){let I=[w.gv,w.nm,w.boya].join("|");if(!Wt[I]){let D=gf(t,Object.assign({sl:{}},w)),k=t.tuval(300,156);Ut(k,D,.95,1.6+D.olcu.yuk*.9,4.4+D.olcu.L*1.42),D.at(),Wt[I]=k}y.drawImage(Wt[I],-150,-78)}function _e(y){let w=!1,I=()=>{w||(w=!0,y())};setTimeout(I,6e3);let D=["top","mk"].map(se);e.compileAsync(i,s).then(I,I),D.forEach(k=>{k.visible=!1})}let Pe={a:E.a,b:E.b,k:E.k,dm:x,kr:M,kz:Ft.kirmizi,bz:F},Qt=window.BOSS,Le=Ne(8094860,{roughness:.5,metalness:.4}),Ce=null,We=[],ke=y=>(y-190)*V,je=y=>(400-y)*V;function Jt(y,w){let I=Pe[w[1]];if(w[0]==="k")et(y,He(w[4]*V,w[5]*V,w[6]*V,.04),I,ke(w[2]+w[4]/2),je(w[3]+w[5]/2),(w[7]||0)*V);else if(w[0]==="d")et(y,te(w[4]*V,w[4]*V,w[5]*V,24),I,ke(w[2]),je(w[3]),(w[6]||0)*V,Math.PI/2);else if(w[0]==="p"){let D=w[2].map(k=>[ke(k[0]),je(k[1])]);us.area(D.map(k=>new vt(k[0],k[1])))<0&&(D=D.reverse()),et(y,Zn(ci(D),w[3]*V,w[3]>12?.05:.02),I,0,0,(w[4]||0)*V)}else{let D=new _i(1,26,18).scale(w[4]*V,w[5]*V,w[5]*V);et(y,D,I,ke(w[2]),je(w[3]),0),[.35,.94].forEach(k=>[-1,1].forEach(Z=>{k>.9&&et(y,new Ki(w[5]*V*.62,.06,6,24),E.k,ke(w[2]+Z*w[4]*.78),je(w[3]),0,0,Math.PI/2)}))}}function Cn(y,w){let I=w.pr?w.pr.q.o:y.Q.govde,D=0;return I.forEach(k=>{let Z,tt,_t,Ot,Bt;if(k[0]==="k")Z=k[2],tt=k[3],_t=Z+k[4],Ot=tt+k[5],Bt=k[6]/2+(k[7]||0);else if(k[0]==="d")Z=k[2]-k[4],_t=k[2]+k[4],tt=k[3]-k[4],Ot=k[3]+k[4],Bt=k[5]/2+(k[6]||0);else if(k[0]==="p"){let le=k[2].map(Oe=>Oe[0]),he=k[2].map(Oe=>Oe[1]);Z=Math.min(...le),_t=Math.max(...le),tt=Math.min(...he),Ot=Math.max(...he),Bt=k[3]/2+(k[4]||0)}else Z=k[2]-k[4],_t=k[2]+k[4],tt=k[3]-k[5],Ot=k[3]+k[5],Bt=k[5];Z<w.px+w.r*.7&&_t>w.px-w.r*.7&&tt<w.py+w.r*.7&&Ot>w.py-w.r*.7&&(D=Math.max(D,Bt))}),D}function Xe(y){Hi();let w=new $t,I=new $t,D=new $t;w.add(I),I.add(D),D.position.set(0,-je(300),0);let k=Ue=>{let _n=new $t;return Ue.forEach(ei=>Jt(_n,ei)),en(_n)},Z=y.Q.govde,tt=[];for(let Ue=0;Ue<Z.length;Ue+=2)tt.push(Z.slice(Ue,Ue+2));let _t=tt.map(Ue=>{let _n=k(Ue);return D.add(_n),_n}),Ot=y.L.map(Ue=>{if(Ue.yok)return null;let _n=Ue.q.pv||[190,200],ei=new $t,Fn=k(Ue.q.o);return Fn.position.set(-ke(_n[0]),-je(_n[1]),0),ei.add(Fn),D.add(ei),ei}),Bt=y.Q.cek,le=(Bt[2]+7)*V,he=Cn(y,y.H[y.H.length-1])*V,Oe=new $t,ve=[-1,1].map(Ue=>{let _n=et(Oe,pe(1,le*2,.16),Le,0,0,.36);return _n.castShadow=!0,_n.userData.s=Ue,_n}),we=new $t;[-1,1].forEach(Ue=>{et(we,pe(.2,le*2+.4,.5),x,Ue*(le+.1),0,.2),et(we,pe(le*2+.4,.2,.5),x,0,Ue*(le+.1),.2)}),et(we,pe(le*2,le*2,.06),M,0,0,.02);let Je=en(we);Oe.add(Je),Oe.position.set(ke(Bt[0]),je(Bt[1]),he),D.add(Oe),w.scale.setScalar(y.o*40),w.position.set(y.X,y.taban,y.z),i.add(w),Ce={d:y,g:w,gv:I,ic:D,govde:_t,par:Ot,kn:ve,kp:Oe,r:le,gel:0},zi(0)}function zi(y){for(let Ot=We.length-1;Ot>=0;Ot--){let Bt=We[Ot];(Bt.t+=y)<0||(Bt.v.y-=y*Bt.yc,Bt.m.position.addScaledVector(Bt.v,y),Bt.m.rotation.x+=Bt.w.x*y,Bt.m.rotation.z+=Bt.w.z*y,Bt.m.position.y<Bt.alt&&Bt.v.y<0&&(Bt.v.set(Bt.v.x*.4,0,Bt.v.z*.4),Bt.w.multiplyScalar(.3),Bt.yc=0,Bt.bat||(Bt.bat=Bt.t)),Bt.bat&&Bt.t>Bt.bat+.8&&(Bt.m.position.y-=y*1.6),Bt.t>3.4&&(Mi(Bt.m),We.splice(Ot,1)))}if(!Ce)return;let{d:w,g:I,gv:D,par:k,kn:Z,r:tt}=Ce;Ce.gel=Math.min(1,Ce.gel+y*.7),I.position.y=w.taban-(1-Oi(0,1,Ce.gel))*12,D.position.set(w.bx*V,je(300)-w.by*V,0),D.rotation.z=-w.ba,k.forEach((Ot,Bt)=>{if(!Ot)return;let le=w.L[Bt],he=le.q.pv||[190,200];Ot.position.set(ke(he[0]+le.dx),je(he[1]+le.dy),0),Ot.rotation.z=-le.a});let _t=tt*(1-w.kapi*.86);Z.forEach(Ot=>{Ot.scale.x=_t,Ot.position.x=Ot.userData.s*(tt-_t/2)})}function dn(y,w,I){y.updateMatrixWorld(!0);let D=new Yn().setFromObject(y),k=D.getCenter(Wn(0,0,0)),Z=new $t;Z.position.copy(k),i.add(Z),Z.updateMatrixWorld(!0),Z.attach(y),We.push({m:Z,t:-(w||0)*.08,yc:I,alt:Math.min(k.y,(D.max.y-D.min.y)*.3+.2),v:Wn((k.x-Ce.d.X)*.22,.7,.9),w:Wn(.35,0,-Math.sign(k.x-Ce.d.X||1)*.4)})}function _r(y){let w=Ce.par[y];if(!w)return;let I=new Yn().setFromObject(w),D=I.getCenter(Wn(0,0,0));Ce.par[y]=null,dn(w,0,5),Fe(D.x,D.y,D.z+.8,1.6,null,12,.9),rt(D.x,D.y,D.z+1,3,2,10521454,0,0,0,.3)}function Gi(){if(!Ce)return;let y=0;Ce.par.forEach(w=>{w&&dn(w,y++,2.6)}),Ce.govde.forEach(w=>dn(w,y++,2.6)),dn(Ce.kp,y,2.6),Mi(Ce.g),Ce=null}function Hi(){Ce&&(Mi(Ce.g),Ce=null),We.forEach(y=>Mi(y.m)),We=[]}function Ge(y,w,I){for(let D=0;D<26;D++)Et.push({x:y+(At()-.5)*4,y:w+(At()-.5)*2,z:I,vx:(At()-.5)*7,vy:5+At()*5,vz:1+At()*4,a:0,b:At()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+At()*.6,c:"#E2B23C"})}let pn={};function ti(y){if(pn[y])return pn[y];let w=new $t,I=Ne({kirmizi:11030591,mavi:5010321,sari:12096074}[y],{roughness:.55});return et(w,new _i(.95,20,16).scale(1,1.12,1),I,0,1.75,0),et(w,new En(.42,.6,14).rotateX(Math.PI),I,0,.72,0),[-1,1].forEach(D=>et(w,pe(.05,.75,.05),L,D*.28,.12,0,0,0,D*-.3)),pn[y]=en(w)}let Qe=null;function xn(y){if(!Qe){let k=new $t,Z=Ne(10238764,{roughness:.6});et(k,te(.78,.78,1.9,22),Z),[-.62,.62].forEach(tt=>et(k,te(.82,.82,.16,22),x,0,tt,0)),et(k,te(.7,.7,.06,22),x,0,.95,0),et(k,Zn(ci([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),Ft.pirinc,0,.02,.8),et(k,pe(.08,.3,.06),Ft.siyah,0,.02,.87),et(k,pe(.08,.08,.06),Ft.siyah,0,-.22,.87),Qe=en(k)}let w=new $t,I=Qe.clone(),D=new Se(ie,E.k);D.castShadow=!0,w.add(I,D),w.userData={b:I,kz:D},y.nes=w,i.add(w),ce.push(w)}function Ri(y,w){let I=y.nes,D=y.git!==void 0?y.git:Math.max(0,Math.min(1,y.gel)),k=1-(1-D)*(1-D);I.visible=D>.01,I.position.set(y.x,y.y-(1-k)*(y.y+1.6),y.z),I.userData.b.rotation.z=Math.sin(w*11)*y.sal*.05,I.userData.kz.scale.set(1.5,Math.max(.05,y.y-.95),1.2),I.userData.kz.position.y=-.95-Math.max(.05,y.y-.95)/2}function nl(y,w,I,D,k){let Z=new $t;et(Z,pe(y,w,.18),O,0,w/2,0),[.2,.5,.8].forEach(_t=>et(Z,pe(y,.16,.08),x,0,w*_t,.12)),et(Z,pe(.3,w+.3,.4),Zo,-k*(y/2-.15),w/2,.02);let tt=en(Z);return tt.position.set(I,0,D),i.add(tt),ce.push(tt),tt}let Ks=new $t,il=new $t;et(Ks,te(.05,.07,3.6,8),x,0,1.8,0);{let y=new $t;for(let w=0;w<4;w++)et(y,new bn(.34-w*.055,.34-(w+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),w%2?F:Ne(11556159,{side:li}),.21+w*.42,0,0);il.add(en(y))}il.position.y=3.5,Ks.add(il),Ks.visible=!1,i.add(Ks);let Nh=0;function Gm(y,w,I){Ks.visible=!!y,Nh=y,y&&Ks.position.set(-I,j(w),w)}let Uh=[],Xn=null,Fh=0;function Hm(y,w,I,D){let k=t.rng(y*313+11),Z=(ve,we,Je,Ue,_n,ei,Fn,ss)=>{let Vi=new Sn(ve,we,Je);return ss&&Vi.rotateZ(ss),[Vi.translate(Ue,_n,ei),Fn]};Uh=[];let tt=Nn([...[-1,1].flatMap(ve=>[-1,1].map(we=>Z(.22,5,.22,ve*1.1,2.5,we*1.1,"#5f4226"))),Z(3,.2,3,0,5,0,"#75532f"),Z(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new En(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],Z(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),_t=Nn([[new bn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new En(1.25,1.2,8).translate(0,6,0),"#4a331d"],Z(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),Ot=Nn([[new En(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],Z(.1,.7,.1,0,3.1,0,"#4f3820")]),Bt=Nn([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([ve,we])=>[new bn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(ve,we,0),we>1?"#7d5a34":"#6f4f2d"])),le=[[],[],[],[]],he=1;for(let ve=-16;ve>-w;ve-=17+k()*9){let we=Math.floor(k()*4),Je=he*(9.5+k()*4);he=-he,le[we].push([Je,I(Je,ve)-.05,ve,1,-he*(.3+k()*.5)])}[tt,_t,Ot,Bt].forEach((ve,we)=>{le[we].length&&ot(ve,h,le[we])});let Oe=Nn([0,1,2,3].flatMap(ve=>{let we=ve*Math.PI/2;return[[new Sn(.16,3,.12).translate(0,1.5,0).rotateZ(we),"#4f3820"],[new Sn(.62,2.1,.05).translate(.38,1.8,0).rotateZ(we),"#a8987a"]]}));if(le[1].forEach(ve=>{let we=new Se(Oe,h),Je=new $t;Je.position.set(ve[0],ve[1]+5.3,ve[2]),Je.rotation.y=ve[4],we.position.z=1.35,Je.add(we),K.add(Je),Uh.push(we)}),D&&y>1){let ve=Ms(512,208,Fn=>{Fn.fillStyle=D[0]==="BOSS"?"#A97540":"#8F3F2C",Fn.fillRect(0,0,512,208),Fn.fillStyle="#CDB083",Fn.textAlign="center",Fn.font="900 84px Arial,sans-serif",Fn.fillText(D[0],256,92),Fn.font="900 52px Arial,sans-serif",Fn.fillText(D[1],256,168,490)}),we=8.2,Je=-22,Ue=new $t,_n=new Se(Nn([Z(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),Z(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),Z(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),h),ei=new Se(new Vn(3.9,1.58).translate(0,2.9,.07),new ai({map:ve}));ei.name="tabela",Ue.add(_n,ei),Ue.position.set(we,I(we,Je),Je),Ue.rotation.y=-.3,K.add(Ue)}if(Xn&&(Xn.geometry.dispose(),i.remove(Xn),Xn=null),y>=3){let we=new tn,Je=new Float32Array(270);we.setAttribute("position",new vn(Je,3));let Ue={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[$.bitki];Xn=new Ka(we,new Jr({color:Ue[0],size:Ue[1],transparent:!0,opacity:.7,depthWrite:!1})),Xn.userData={L:Array.from({length:90},()=>[k()*34,k()*13,k()*30]),H:Ue},Xn.frustumCulled=!1,i.add(Xn)}}function Vm(y,w){if(Uh.forEach(_t=>{_t.rotation.z-=y*(.25+Math.abs(w)*.4)}),Ks.visible){let _t=Math.min(1,Math.abs(Nh)*1.3);il.rotation.set(0,Nh>0?0:Math.PI,-(1-_t)*1.35+Math.sin(Fh*2.2)*.05)}if(!Xn)return;Fh+=y;let{L:I,H:D}=Xn.userData,k=Xn.geometry.attributes.position,Z=s.position.z,tt=(_t,Ot)=>(_t%Ot+Ot)%Ot;Xn.userData.x=(Xn.userData.x||0)+y*(w*6-D[3]*.5),I.forEach((_t,Ot)=>{k.setXYZ(Ot,tt(_t[0]+Xn.userData.x,34)-17,tt(_t[1]-Fh*D[2],13),Z-5-tt(_t[2]+Z,30))}),k.needsUpdate=!0}return n.addEventListener("webglcontextlost",y=>{y.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,hazirla:_e,kayma:tl,boyut:S,bolumKur:Ht,tankTak:qs,get tank(){return pt},get dev(){return St},kamera:s,duragan:el,durus:Sa,menuKam:Lh,ekran:Dh,isin:z,hedefKur:rn,hedefSil:Te,hedefCiz:Ze,rayTakim:X,ipTakim:ht,kutuTakim:jt,takimGit:Rt,sandikKoy:q,sandikSil:gt,devKur:ft,devYik:Nt,parcala:Fe,duman:rt,mermiAl:se,mermiKoy:bt,nisanCiz:gn,izCiz:Bi,yuk:j,siperTakim:Jo,plakaKoy:is,kapiKoy:nl,bossKoy:Xe,bossOn:Cn,bossDok:_r,bossYik:Gi,altinSac:Ge,ruzgarKoy:Gm,carkKoy:Ma,nesneSil:$o,bariyer:gr,bariyerAc:jo,bariyerSil:Qo,adim:st,ciz:J,olc:T,garajCiz:Ut,resim:ne,geriDon:v,temizle:G,bilgi:()=>({kal:u,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var zt=function(n){return document.getElementById(n)},Ee=window.CIZ,Qn=window.BOSS,ur=Math.PI*2,jn=Math.random,Ef=window.TK_DENE||"",mh=Ef+"tk_kayit",gm=Ef+"tk_kayit_yedek",xm="tk_ayar";function Go(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{}}}function fa(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function hi(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function bs(n,t){if(!t||typeof t!="object")return n;var e=Go();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(hi(n[i],1e8),hi(t[i],1e8))}),e.bol=Math.max(1,hi(n.bol,9999),hi(t.bol,9999)),e.gv=Math.max(1,hi(n.gv,6),hi(t.gv,6)),e.nm=Math.max(hi(n.nm,Ho),hi(t.nm,Ho)),e.hz=Math.max(hi(n.hz,Vo),hi(t.hz,Vo)),gh.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys(Ee.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(s){/^\d{1,4}$/.test(s)&&(e.yl[s]=Math.max(e.yl[s]||0,hi(i[s],3)))})}),Qn.SIRA.forEach(function(i){var s=Math.max(hi((n.bs||{})[i],9999),hi((t.bs||{})[i],9999));s&&(e.bs[i]=s)}),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var Ho=12,Vo=10,gh=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"\xDCst\xFCnde u\xE7ar, sana yard\u0131m eder."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],om=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function _m(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function ym(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function fr(n){return Math.pow(1.22,n)}function Jv(n){return .85*Math.pow(.915,n)}function Xs(){return Math.max(0,mt.kz-mt.hc)}function vm(){var n=om[0],t=null;return om.forEach(function(e){mt.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var Mm=Ef+"tk_boss",mt=bs(bs(Go(),bs(bs(Go(),fa(gm)),fa(mh))),{bs:fa(Mm)||{},sb:(fa(mh)||{}).sb});function Ys(){try{mt=bs(bs(Go(),fa(mh)),mt);var n=JSON.stringify(mt);localStorage.setItem(mh,n),localStorage.setItem(gm,n),localStorage.setItem(Mm,JSON.stringify(mt.bs))}catch{}}var sn=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0},fa(xm)||{});function Th(){try{localStorage.setItem(xm,JSON.stringify(sn))}catch{}}var ze=null,Uo,Wo,xh,yf,$v=[0,.28,.6];function di(){if(ze){ze.state!=="running"&&ze.resume();return}try{ze=new(window.AudioContext||window.webkitAudioContext)}catch{return}Uo=ze.createGain(),Uo.connect(ze.destination),Wo=ze.createGain(),Wo.connect(Uo),xh=ze.createGain(),xh.connect(Uo),yf=ze.createBuffer(1,ze.sampleRate,ze.sampleRate);for(var n=yf.getChannelData(0),t=0;t<n.length;t++)n[t]=jn()*2-1;Tf()}function Tf(){ze&&(Uo.gain.setTargetAtTime($v[sn.ses],ze.currentTime,.08),Wo.gain.setTargetAtTime(sn.muzik?.5:0,ze.currentTime,.15))}function Kn(n,t,e,i,s,r,a){var o=ze.createOscillator(),l=ze.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(r||xh),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(s,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function ts(n,t,e,i,s){var r=ze.createBufferSource(),a=ze.createBiquadFilter(),o=ze.createGain();r.buffer=yf,r.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),r.connect(a),a.connect(o),o.connect(s||xh),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),r.start(n,jn()*.5),r.stop(n+t+.03)}var jv={top:function(n){ts(n,.32,.55,900+mt.nm*20),Kn(130-mt.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){ts(n,.06,.14,2200)},roket:function(n){ts(n,.7,.3,1800)},havan:function(n){Kn(90,n,.35,"sine",.7,null,45),ts(n,.2,.3,500)},tik:function(n){Kn(240,n,.09,"square",.1),ts(n,.08,.3,1500)},kir:function(n){ts(n,.22,.55,2600),ts(n+.05,.2,.35,1300),Kn(170,n,.12,"square",.13,null,80)},buyuk:function(n){ts(n,1.1,.7,1500),Kn(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)ts(n+.12+t*.11,.12,.3,2400)},tam:function(n){Kn(880,n,.12,"sine",.2),Kn(1318,n+.08,.2,"sine",.18)},celik:function(n){Kn(620,n,.22,"triangle",.16),Kn(930,n,.16,"sine",.1)},yanlis:function(n){Kn(200,n,.16,"sine",.25)},al:function(n){[196,294,392,587].forEach(function(t,e){Kn(t,n+e*.09,.32,"triangle",.26)}),ts(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){Kn(t,n+e*.13,.3,"triangle",.26),Kn(t/2,n+e*.13,.3,"square",.05)})}};function hn(n){ze&&sn.ses&&ze.state==="running"&&jv[n](ze.currentTime)}var on={t:0,a:0,ac:!1,r:null};function Qv(n){if(ze){var t=Ee.rng(n*77+5),e=[0,3,5,7,10];on.m=[];for(var i=0;i<32;i++)on.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);on.k=[98,110,87,104][n%4],on.a=0,on.t=ze.currentTime+.1,on.ac=!0}}function lm(n,t,e,i){var s=ze.createOscillator(),r=ze.createGain();s.type="triangle",s.frequency.setValueAtTime(n,t),s.connect(r),r.connect(Wo),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(i,t+e*.4),r.gain.linearRampToValueAtTime(1e-4,t+e),s.start(t),s.stop(t+e+.03)}function tM(){if(!(!ze||!on.ac||!sn.muzik||!sn.ses||ze.state!=="running"))for(on.t<ze.currentTime-.5&&(on.t=ze.currentTime+.05);on.t<ze.currentTime+.22;){var n=on.a,t=on.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(lm(t*2,on.t,3.6,.05),lm(t*3,on.t,3.6,.035));var e=on.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&Kn(on.k*2*Math.pow(2,e/12),on.t,.24,"triangle",.13,Wo),on.t+=.155,on.a++}}var Sm=zt("sahne"),ct=am(Sm,Ee),ui=1,Ei=1,vf="";function bm(){ui=innerWidth,Ei=innerHeight,ct.boyut(ui,Ei),Rn==="garaj"&&Of(1)}function eM(){return JSON.stringify([mt.gv,mt.nm,mt.sb,mt.sl])}var _h="";function _a(){var n=eM();return _h!==n&&(_h=n,ct.tankTak({gv:mt.gv,nm:mt.nm,sl:mt.sl,boya:mt.sb})),ct.tank}function Af(n,t,e,i){var s=n+"|"+t+"|"+e;if(vf===s){ct.temizle();return}vf=s,ct.bolumKur(n,t,e,i,Qn.tabela(t))}var Rn="menu",P=null,ln=0,mn=0,cn=1,nM=42,ns=26,wf=18,iM=7.2,Em=17,Rf=4.2,$n={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},Si=0,zs=0,Fo=0,cm=0,Cf=3,Jn=0,Bo=0,fh=0,Do=0,No=0,Gs=0,Hs=.08,Mf=0,dh=0,dr=!1,hm=0,um=0,ma=0,ga=0;var bi=[];function If(){return ct.kamera.position.clone()}var Ti=If(),Sf=If(),Tm=If(),fi={x:0,y:0,p:null},Ve={x:0,y:0,p:null};function Pf(n){return Math.max(-1,Math.min(1,n))}function sM(){return Pf(($n.ileri?1:0)-($n.geri?1:0)+fi.y)}function rM(){return Pf(($n.ksag?1:0)-($n.ksol?1:0)+fi.x)}function da(n){return Math.floor((n-1)/3)%Ee.TEMA.length}function aM(n){return 1+.17*Math.min(n-1,60)}var fm=["kale","cark","gemi","ucak","robot"];function oM(n){return Qn.duraklar(n,Ee.rng)}var Lf={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function Ws(n){var t=-P.sx,e=ct.duragan(t),i=ct.tank.olcu,s=Math.max(Ei*.17,96),r=t-n,a=ct.kayma(),o=ct.isin(ui*.955,s,r,e),l=ct.isin(ui*.045,s,r,e),c=Am(e),h=ct.isin(ui/2,c.y0-Ei*.012,r,e),d=a?ct.isin(Math.min(ui*.5,c.x1+ui*.012),Ei*.4,r,e).x:0,f=Math.max(-13,l.x),u=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:u,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,h.y),z:r}}function Am(n){var t=ct.tank.olcu,e=-P.sx,i=ct.yuk(-P.sx),s=1e9,r=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var h=ct.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);s=Math.min(s,h.x),r=Math.max(r,h.x),a=Math.min(a,h.y)})})}),{x0:s,x1:r,y0:a}}function ko(n,t,e){for(var i=ct.duragan(-P.sx),s=Am(i),r=[],a=0,o=[14.5,17.5,20.5].map(Ws);r.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var h=ct.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=h.x,c.ey=h.y,c.er=t*h.k,!(c.ey+c.er*.8>s.y0&&c.ex+c.er*.8>s.x0&&c.ex-c.er*.8<s.x1)&&r.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&r.push(c)}return r}function wm(){var n=P.b,t=P.D[P.di],e=Ee.rng(n*131+P.di*37+3),i=aM(n),s=[],r=["yuvarlak","kare","kalkan"],a=ui<Ei*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(mt.gv-1)*.035),l;P.gorev=null,P.tip=t,P.duvar=[],P.donen=null,P.dv=0,P.rz=Qn.ruzgar(n,P.di,t,Ee.rng),ct.ruzgarKoy(P.rz,-P.sx-ct.tank.olcu.L*.5-2.6,ct.tank.olcu.en+Cf+1);function c(nt){return nt=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:r[Math.floor(e()*3)],tip:"dik",faz:e()*ur,sal:0,gel:-s.length*.12,no:"",hiz:1,x:0,y:0,z:0},nt),nt.bx=nt.x,nt.by=nt.y,nt.mhp=nt.hp,ct.hedefKur(nt),s.push(nt),nt}function h(nt,Mt,xt,qt,Zt){var ie=xt*.95;P.duvar.push({plaka:!0,x:nt,w:xt,h:ie,by:Mt,z:qt,g:xt*1.05,hiz:Zt,faz:e()*ur,m:ct.plakaKoy(xt,ie,nt,qt)})}if(t==="dev"){gM(i,e,h);return}if(t==="boss"){lM(i);return}function d(nt){for(var Mt=Ws(18.5),xt=Math.max(1.15,Math.min(o,(Mt.x1-Mt.x0)/nt/2.3)),qt=2.7+Math.min(1,n*.06),Zt=[],ie=0;ie<nt;ie++){var ce=Mt.x0+xt+(Mt.x1-Mt.x0-2*xt)*(nt<2?.5:ie/(nt-1));c({x:ce,y:xt+.35,z:Mt.z,r:xt}),Zt.push({x:ce,w:xt*2+.4,h:Math.min(3.5,qt*(.85+e()*.25)),z:Mt.z+2.9})}ct.siperTakim(Zt,Mt.z),Zt.forEach(function(xe){xe.y0=0,xe.y1=xe.h,P.duvar.push(xe)})}var f=Math.min(6,4+Math.floor(n/4)),u=Ws(Em),g=(u.x0+u.x1)/2,_=u.x1-u.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var m=[],p=t==="karma"?2.6:u.y1-Math.max(u.y0,.3),v=Math.max(2,Math.min(f,Math.floor(p/1.9))),T=Math.min(o,p/v/2*.98);for(l=0;l<v;l++)m.push(u.y1-T-(p-2*T)*(l/(v-1)));for(l=0;l<f;l++){var S=l%v,R=S+v<f||l>=v,E=l>=v?1:-1;c({tip:"ray",y:m[S],x:R?g+E*_/4:g,z:u.z,r:T,g:(R?_/4:_/2)-T-(R?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}ct.rayTakim(u.x0+.3,u.x1-.3,m,u.z),t==="karma"&&d(2)}else if(t==="ip"){for(f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,_/f/2.3),l=0;l<f;l++)c({tip:"ip",x:u.x0+2+(_-4)*((l+.5)/f),y:u.y1,z:u.z,ip:o+1.1+e()*Math.max(.3,u.y1-u.y0-2*o-1.2),hiz:1.1+e()*.3});ct.ipTakim(u.x0+.9,u.x1-.9,u.y1,u.z)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,_/f/2.15);var x=[];for(l=0;l<f;l++){var M=u.x0+o+(_-2*o)*(f<2?.5:l/(f-1)),F=Math.max(u.y0+o*.9,3);x.push([M,1.9]),c({tip:"cik",x:M,y:.4,z:u.z,yuk:F+e()*Math.max(.2,u.y1-o-F)-.4,hiz:.75+e()*.35,r:o})}ct.kutuTakim(x,u.z)}else if(t==="donen"){var L=Math.min(3.6,_/2-o-.2,(u.y1-u.y0)/2-o*.6),O=n<7?4:5;L<o*1.75&&(o=L/1.75);var H=Math.max(L+o+.4,u.y0+L+o*.6);for(P.donen={x:g,y:H,z:u.z,r:L,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:ct.carkKoy(g,H,u.z,L,O)},l=0;l<O;l++)c({tip:"donen",faz:l*ur/O,x:g,y:H,z:u.z})}else if(t==="araba"){f=n<9?3:4;var j=[15,18,21,16.5];for(l=0;l<f;l++){var N=Ws(j[l]),K=(N.x1-N.x0)/2-o-.2;c({tip:"araba",x:(N.x0+N.x1)/2,y:o+1+l%2*1.1,z:N.z,g:K,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,_/f/2.4),l=0;l<f;l++){var it=u.x0+o+(_-2*o)*(l/(f-1)),$=Math.max(u.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,u.y1-2*o-.6));c({x:it,y:$,z:u.z}),h(it,$,o*2.3,u.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,_/f/2.3),l=0;l<f;l++)c({tip:"balon",x:u.x0+o+.3+(_-2*o-.6)*(l/(f-1)),y:Math.max(u.y0,.4)+o*.5,z:u.z-l%2*2,yuk:Math.max(2.4,u.y1-Math.max(u.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var pt=_<11?1:2,Q=Math.min(o,1.15),lt=Q*2.05;for(l=0;l<pt;l++){var ot=g+(pt<2?0:(l-.5)*_*.52),Ht=Math.max(u.y0+.9,1.2);c({tip:"fici",x:ot,y:Ht,z:u.z,r:.95,hp:i*.4}),[[-lt,.35],[lt,.35],[0,lt*1.12]].forEach(function(nt){c({x:ot+nt[0],y:Ht+nt[1],z:u.z-.4,r:Q,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var Gt=Math.max(2.9,4.4-n*.06),W=e()*ur,Et=.6+Math.min(.4,n*.01),Lt=_*.62,ee=Math.min(6.4,u.y1*.8),kt=Math.max(1.2,_/2-Gt/2-1.6);for([-1,1].forEach(function(nt){P.duvar.push({plaka:!0,yan:!0,x:g,x0:g+nt*(Lt+Gt)/2,w:Lt,h:ee,z:u.z+2.4,g:kt,hiz:Et,faz:W,y0:0,y1:ee,m:ct.kapiKoy(Lt,ee,g+nt*(Lt+Gt)/2,u.z+2.4,nt)})}),o=Math.min(o,_/9),l=0;l<4;l++)c({x:u.x0+o+.4+(_-2*o-.8)*(l/3),y:Math.max(u.y0,.4)+o+e()*Math.max(.3,Math.min(ee-1.4,u.y1-2*o)-Math.max(u.y0,.4)-o),z:u.z})}else if(t==="kacak")ko(2,o,e).forEach(function(nt){c({tip:"kacak",x:nt.x,y:nt.y,z:nt.z})});else if(t==="renk"){var At=["kirmizi","mavi","sari","yesil"],Fe=At[Math.floor(e()*4)],ae=At.filter(function(nt){return nt!==Fe})[Math.floor(e()*3)];ko(7,o*.96,e).forEach(function(nt,Mt){c({x:nt.x,y:nt.y,z:nt.z,r:o*.96,renk:Mt<4?Fe:ae})}),P.gorev={tur:"renk",renk:Fe}}else if(t==="sira"){for(var me=[];me.length<4;){var ue=1+Math.floor(e()*Math.min(99,12+n*3));me.indexOf(ue)<0&&me.push(ue)}ko(4,o*1.12,e).forEach(function(nt,Mt){c({x:nt.x,y:nt.y,z:nt.z,r:o*1.12,renk:"mavi",no:me[Mt]})}),P.gorev={tur:"sira"}}else if(ko(f,o,e).forEach(function(nt,Mt){var xt=t==="zirh"&&Mt%2===0;c({x:nt.x,y:nt.y,z:nt.z,zirh:xt,hp:xt?i*2.4:i})}),t==="altin"){var rt=Ws(22.5);c({tip:"ray",x:(rt.x0+rt.x1)/2,y:rt.y1-o*.9,z:rt.z,g:(rt.x1-rt.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),ct.rayTakim(rt.x0+.3,rt.x1-.3,[rt.y1-o*.9],rt.z)}n>=20&&!P.gorev&&s.forEach(function(nt,Mt){!nt.zirh&&nt.tip!=="fici"&&nt.tip!=="kacak"&&(Mt+P.di)%3===0&&(nt.zirh=!0,nt.hp=nt.mhp=nt.hp*1.8,ct.hedefSil(nt),ct.hedefKur(nt))}),P.T=s,P.hal="vur";var yt=P.gorev;Mn(t==="renk"?"Yaln\u0131z "+Lf[yt.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur."}[t]||(n===1&&!P.di?sn.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(P.rz?" R\xFCzg\xE2r "+(P.rz>0?"\u25B6":"\u25C0"):""),yt?0:2800)}function lM(n){var t=Ws(20),e=P.boss&&!P.boss.dus?P.boss:null,i=e||Qn.kur(P.b,n,60),s=t.x1-t.x0;i.o=Math.min(.0275,s/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(s-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,P.boss=i,ct.bossKoy(i),P.T=i.H.filter(function(r){return!r.pr||!r.pr.yok}).map(function(r){var a={tip:"boss",q:r,cek:r.cek,r:r.r*i.o*1.08,hp:r.can===void 0?r.hp:r.can,mhp:r.hp,renk:r.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:r.zirh,x:0,y:0,z:i.z+ct.bossOn(i,r)*i.o+.14};return ct.hedefKur(a),a}),P.hal="vur",e||Mn(i.Q.cag,2600)}function Df(n,t,e){var i=P.boss,s=Qn.yeri(i,e,n,t);return{x:i.X+(s.x-190)*i.o,y:i.taban+(400-s.y)*i.o}}function cM(n){var t=P.boss,e=n.q.pr,i=t.Q;ct.bossDok(e.no),e.yok=!0;var s=P.T.filter(function(r){return!r.cek}).length;s?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(r){return t.p[r].yok})?Mn(i.dus,2400):Mn("Par\xE7a koptu! Kalan: "+s,1500):(t.asama=2,t.kt=0,hn("celik"),Mn("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function hM(n){var t=P.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,ct.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),ct.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),Mn(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function uM(){var n=P.boss,t=Df(190,200),e=!mt.bs[n.id],i=Qn.odul(P.b,e);n.dus=1,ct.bossYik(),P.at.forEach(function(r){ct.sandikSil(r.m)}),P.at=[],hn("buyuk"),mt.bs[n.id]=(mt.bs[n.id]||0)+1,P.odul=i,P.ilk=e,mr(i);for(var s=0;s<9;s++)ct.duman(t.x+(jn()-.5)*330*n.o,t.y+(jn()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);ct.altinSac(t.x,t.y,n.z+2),ya(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),Nf(),Mn(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function fM(n){var t=P.boss;if(t){if(P.hal==="vur"&&!t.dus&&(Qn.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-P.b*.05)+jn()*1.2;var e=Df(t.Q.at[0],t.Q.at[1]),i=2.3,s=8,r=(jn()-.5)*4,a=-mn-ct.tank.olcu.L*.3,o=t.z+2.2,l=ct.sandikKoy(e.x,o,1.3);hn("roket"),P.at.push({m:l,x:e.x,y:e.y,z:o,vx:(r-e.x)/i,vy:(1.4+ct.yuk(a)-e.y)/i+s*i/2,vz:(a-o)/i,yc:s,a:0,r:.95}),P.atS||(P.atS=1,Mn("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}for(var c=P.at.length-1;c>=0;c--){var h=P.at[c];h.vy-=h.yc*n,h.x+=h.vx*n,h.y+=h.vy*n,h.z+=h.vz*n,h.a+=n*1.2,h.m.position.set(h.x,h.y,h.z),h.m.rotation.set(h.a,.5,h.a*.6),h.y<ct.yuk(h.z)+(Math.abs(h.x-Si)<ct.tank.olcu.en&&h.z>-mn-ct.tank.olcu.L*.6?ct.tank.olcu.yuk*.8:.5)&&(Rm(h),hn("kir"),P.at.splice(c,1))}}}function Rm(n){ct.sandikSil(n.m),ct.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),ct.duman(n.x,n.y,n.z,2,1.1)}function dM(n,t,e,i){for(var s=0;s<P.at.length;s++){var r=P.at[s],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((r.x-t)*a+(r.y-e)*o+(r.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-r.x,e+o*c-r.y,i+l*c-r.z)<r.r+n.r){var h=6+Math.min(24,Math.floor(P.b/2));return P.at.splice(s,1),Rm(r),hn("kir"),mr(h),ya(r.x,r.y+1,r.z,"Havada! +"+h,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&P.isabet++),!0}}return!1}function pM(n){hn("buyuk"),ct.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),ct.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),P.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&Oo(t,1e6,!1,!1)}),Mn("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function mM(n){var t=ko(6,n.r,jn).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!P.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function gM(n,t,e){var i=fm[(P.b-1)%fm.length],s=Ee.DEV[i],r=Ws(19),a=s.don?344:400,o=Math.max(0,r.y0-.7),l=Math.min(.0285,(r.x1-r.x0)/(s.asili?450:392),(r.y1+(s.asili?2.4:.5)-o)/(s.asili?440:a));s.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(r.x0+r.x1)/2,h=ct.devKur(i,l,c,o,r.z);P.dev={tip:i,o:l,x:c,y:o,z:r.z,don:s.don,asili:s.asili,aci:0,dus:0,pv:s.don?172:200},P.T=s.P.map(function(d,f){var u=f===s.P.length-1,g={tip:"dev",son:u,kilit:u,px:d[0],py:d[1],r:d[2]*l*1.06,hp:u?n*3.2:n*1.5,mhp:u?n*3.2:n*1.5,renk:u?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!u&&P.b>5&&f%2===0,x:0,y:0,z:r.z+h+.25};return ct.hedefKur(g),g}),P.b>=3&&e(c,o+250*l,128*l,r.z+h+2.6,.8+Math.min(.6,P.b*.03)),P.hal="vur",Mn(s.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function xM(n,t){var e=P.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,s=(n.py-e.pv)*e.o,r=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-s*r,n.y=e.y+(400-e.pv)*e.o-(i*r+s*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=P.boss,l=n.q,c=Df(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var h=ln*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){h=(ln*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,h*9,(1-h)*9)),n.x=n.bx+Math.sin(ln*.8+n.faz*9)*.3,n.y=n.by+h*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=P.donen,f=ln*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(h)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(h)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var u=Math.max(0,Math.min(1,.5+Math.sin(h)*1.15));u=u*u*(3-2*u),n.c=u,n.y=n.by+u*n.yuk,n.x=n.bx,n.vur=u>.35}else n.x=n.bx,n.y=n.by}function pr(n){if(!n.vur||n.hp<=0)return!1;var t=P.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,P.T.map(function(e){return e.no})):!0}var _M={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function Oo(n,t,e,i){return n.kilit?(hn("celik"),n.sal=.5,i&&Mn("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1):n.cek&&!n.vur?(hn("celik"),i&&Mn("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1):pr(n)?(n.hp-=n.tip==="kacak"?n.mhp*(t<fr(mt.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,P.hasar+=t,e&&i&&(P.tam++,mt.tm++,ya(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),hn("tam"),mr(1)),n.hp<=.001?(yM(n),!0):(hn("tik"),ct.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&hM(n),n.tip==="kacak"&&t>=fr(mt.nm)*.8&&mM(n),!0)):(n.sal=1,i&&(hn("yanlis"),P.gorev&&Mn(P.gorev.tur==="renk"?"Yaln\u0131z "+Lf[P.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1)}function mr(n){P.para+=n,mt.kz+=n}function yM(n){n.hp=0,P.T.splice(P.T.indexOf(n),1),mt.th++,P.kirik++,hn("kir");var t=P.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="boss"?8:n.tip==="fici"?2:n.zirh?6:3)*(1+Math.min(t-1,40)*.075));if(mr(e),ya(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),ct.hedefSil(n),ct.parcala(n.x,n.y,n.z+.2,n.r,_M[n.renk],n.son?14:18,1),ct.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&pM(n),P.hal==="vur")if(n.tip==="boss")n.cek?uM():cM(n);else if(n.tip==="dev"){if(n.son)vM();else if(P.T.length===1){var i=P.T[0];i.kilit=!1,hn("celik"),ct.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),Mn("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else P.T.some(function(s){return s.tip!=="fici"&&(!P.gorev||P.gorev.tur!=="renk"||s.renk===P.gorev.renk)})||Nf()}function vM(){var n=P.dev;n.dus=1,hn("buyuk"),ct.devYik();for(var t=0;t<9;t++)ct.duman(n.x+(jn()-.5)*330*n.o,n.y+jn()*jn()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);Nf(),Mn(Ee.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function Nf(){P.T.forEach(function(n){n.git=1}),P.gidenler=P.T,P.T=[],P.hal="bitti",P.bek=P.tip==="boss"?3.8:P.tip==="dev"?3:1.5,dr=!1,ct.nisanCiz(null),ct.takimGit(),P.tip!=="dev"&&P.tip!=="boss"&&Mn(["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][P.di%4],1200),Ys()}var Ah=[],MM=0;for(xf=0;xf<8;xf++)uh=document.createElement("div"),uh.className="uc",document.body.appendChild(uh),Ah.push({e:uh,om:0});var uh,xf;function ya(n,t,e,i,s,r){var a=Ah[MM++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=s,a.e.style.fontSize=r?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function SM(n){Ah.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||Rn!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=ct.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function wh(){var n=ct.tank;return n.ucu(Ti),n.mili(Sf),Tm.copy(Ti).sub(Sf).normalize()}function bM(){var n=wh(),t=Ti;bi.push({t:"top",g:ct.mermiAl(mt.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*ns,vy:n.y*ns,vz:n.z*ns,r:.2+mt.gv*.05,h:fr(mt.nm)*(mt.sl.ry?1.3:1),del:!!mt.sl.ry,v:[],om:4.5,is:0,iz:[],say0:P.hal==="vur"}),P.sonAt=ln,P.hal==="vur"&&P.atis++,Mf=.32,dh=Jv(mt.hz),ct.duman(t.x,t.y,t.z-.2,4,.5+mt.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),hn("top")}function EM(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function TM(){for(var n=wh(),t=Ti.x,e=Ti.y,i=Ti.z,s=n.x*ns,r=n.y*ns,a=n.z*ns,o=[],l=EM(P.b),c=0;c<l&&o.length<180;){for(var h=0;h<3;h++){var d=i,f=e,u=t;if(r-=wf/60,s+=P.rz*Rf/60,t+=s/60,e+=r/60,i+=a/60,c+=1/60,e<ct.yuk(i)||Uf(u,f,d,t,e,i))return o}o.push(t,e,i)}return o}function Uf(n,t,e,i,s,r){var a=P.duvar;if(P.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||r>l.z||e===r)){var c=(e-l.z)/(e-r),h=n+(i-n)*c,d=t+(s-t)*c;if(Math.abs(h-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function AM(n){if(P.seri=(P.seri||0)+1,P.seri%3===0){var t=Math.min(8,P.seri/3+1);mr(t),ya(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+P.seri+"! +"+t,"#F7DF93",!0)}}function yh(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function Ff(n,t,e){var i=P.T.filter(pr);return i.sort(function(s,r){return yh(s,n,t,e)-yh(r,n,t,e)}),i}function wM(){if(!(!mt.sl.rk||ma>0||!P||P.hal!=="vur")){var n=Ff(0,2,-mn-Em);if(n.length){ma=9,hn("roket");for(var t=0;t<4;t++){var e=ct.tank.rkUcu(Ti),i=t%2?1:-1;bi.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:fr(mt.nm)*1.2,r:.3,om:4})}}}}function RM(){if(!(!mt.sl.hv||ga>0||!P||P.hal!=="vur")){var n=P.T.filter(pr);if(n.length){var t=null,e=-1;n.forEach(function(s){var r=n.filter(function(a){return yh(s,a.x,a.y,a.z)<4.6}).length;r>e&&(e=r,t=s)}),ga=12,hn("havan");var i=ct.tank.hvUcu(Ti);ct.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),bi.push({t:"hv",g:ct.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:fr(mt.nm)*2,r:.4})}}}function CM(n,t,e,i){var s=null,r=2;return P.T.forEach(function(a){if(!(a.gel<.3||a.cek&&P.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!pr(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(P.tip==="siper"||P.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&r>1){r=1,s=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=r)){var h=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(h-a.x,d-a.y);f<a.r+n.r*.6&&(r=c,s=a,n.dx=f,n.cx=h,n.cy=d)}}}}),s}function IM(n){for(var t=bi.length-1;t>=0;t--){var e=bi[t],i=e.x,s=e.y,r=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr"&&(e.vy-=wf*n,e.vx+=P.rz*Rf*n),e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),P.at.length&&dM(e,i,s,r)){e.g&&(e.g.visible=!1),bi.splice(t,1);continue}var o=P.hal==="vur"&&CM(e,i,s,r);if(o)if(e.t==="top"){var l=e.dx<o.r*.2,c=pr(o)||o.cek;Oo(o,e.h,l,!0)&&!e.say&&(e.say=1,e.say0&&P.isabet++,AM(o)),e.del||!c?e.v.push(o):a=!0}else Oo(o,e.h,!1,!1),a=!0;if(!a&&e.t!=="dr"){var h=Uf(i,s,r,e.x,e.y,e.z);h&&(a=!0,e.t==="top"&&(hn(h.plaka?"celik":"tik"),ct.parcala(e.x,e.y,h.z+.4,.5,h.plaka?"#8b939a":"#cbb58a",5,.7),ct.duman(e.x,e.y,h.z+.5,3,.8),!h.plaka&&(P.dv=(P.dv||0)+1)%4===0&&Mn("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,ct.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var d=ct.yuk(e.z);e.y<d+.1&&(a=!0,e.t==="top"&&ct.duman(e.x,d+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(P.seri=0),P.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=ct.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=Ff(e.x,e.y,e.z)[0]),e.he){var f=e.he.x-e.x,u=e.he.y-e.y,g=e.he.z+.2-e.z,_=Math.hypot(f,u,g)||1,m=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(f/_*21-e.vx)*m,e.vy+=(u/_*21-e.vy)*m,e.vz+=(g/_*21-e.vz)*m,_<e.he.r*.8+.3&&(ct.duman(e.x,e.y,e.z,3,1.2,11579046),Oo(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,ct.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||P.hal!=="vur")&&(a=!0)}else e.p+=n/1.15,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*5.5,e.vx=e.x-i,e.vy=e.y-s,e.vz=e.z-r,e.p>=1&&(a=!0,ct.duman(e.x,e.y,e.z+.5,6,2.4,11051670),hn("buyuk"),P.T.slice().forEach(function(p){P.hal==="vur"&&pr(p)&&yh(p,e.x,e.y,e.z)<4.6&&Oo(p,e.h,!1,!1)}));a?(e.g&&(e.g.visible=!1),bi.splice(t,1)):ct.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+mt.gv*.14:1)}}function Cm(){bi.forEach(function(n){n.g&&(n.g.visible=!1)}),bi=[]}function PM(n,t){var e=Ee.rng(n*577+29),i=[],s=[],r=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){s.push(a?s[a-1]+nM:30);var c=s[a]+6,h=a?s[a-1]+26:7;for(l=c;l-h>6;)o=Math.min(l-h,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*r*(.62+e()*.38)}),l-=o+e()*1.5}return{X:s,T:i}}function Rh(n){P&&kf(),_a();var t=oM(n),e=PM(n,t.length);mn=0,Jn=0,Bo=0,fh=0,Si=zs=Fo=0,vf="",Af(da(n),n,e.X[t.length-1],e.T),P={b:n,D:t,at:[],rz:0,X:e.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:e.X[0]},bi=[],ma=ga=0,Gs=0,Hs=.16,Yo(),dr=!1,Ai("oyun"),Qv(n),Im(),Mn(n===1?sn.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":Qn.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+Ee.TEMA[da(n)].ad,3200)}function kf(){Cm(),ct.temizle(),ct.ruzgarKoy(0),ct.nisanCiz(null),ct.izCiz(null),ct.bariyerSil()}function Im(){(P.gidenler||[]).forEach(ct.hedefSil),P.duvar.forEach(function(l){l.m&&ct.nesneSil(l.m)}),P.donen&&ct.nesneSil(P.donen.g),P.duvar=[],P.donen=null,P.hal="git",P.di++,P.sx=P.X[P.di],P.gidenler=null,P.dev=null,P.gorev=null,P.iz=null,Gf(),P.sn.forEach(function(l){ct.sandikSil(l.m)});var n=Ee.rng(P.b*71+P.di*13),t=P.di?P.X[P.di-1]+8:8,e=P.sx-3,i=3+Math.floor(n()*2);P.sn=[];for(var s=0;s<i;s++){var r=1+Math.floor(n()*3)*.16,a=(n()-.5)*(P.b<3?2.2:5.4),o=-(t+(e-t)*((s+.2+n()*.6)/i));P.sn.push({x:a,z:o,s:r,m:ct.sandikKoy(a,o,r)})}P.bar=0,ct.bariyer(-P.sx-ct.tank.olcu.L*.5-1.1,ct.tank.olcu.en+Cf+.3),ct.bariyerAc(0)}function LM(n){ln+=n,Mf*=Math.exp(-n*9),dh=Math.max(0,dh-n),ma=Math.max(0,ma-n),ga=Math.max(0,ga-n);var t=ct.tank,e=t.olcu;P.gidenler&&P.gidenler.forEach(function(M){M.git=Math.max(0,M.git-n*1.3)});var i=sM(),s=i*iM*(i<0?.7:1);Jn+=Math.max(-26*n,Math.min(26*n,s-Jn));var r=Math.max(0,P.di?P.X[P.di-1]-2:0,P.sx-26),a=mn+Jn*n;a>P.sx&&(a=Math.max(mn>P.sx?mn:P.sx,Math.min(a,P.sx)),Jn>0&&(Jn=0),i>.3&&P.hal==="vur"&&!(P.uyT>0)&&(P.uyT!==void 0&&Mn("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),P.uyT=5)),a<r&&(a=Math.max(a,Math.min(mn,r)),Jn<0&&(Jn=0)),P.uyT&&(P.uyT=Math.max(0,P.uyT-n)),mn=a,zs+=Math.max(-17*n,Math.min(17*n,rM()*4.6-zs)),Si+=zs*n;var o=ui<Ei?2.1:Cf;Math.abs(Si)>o&&(Si=o*Math.sign(Si),zs=0),Fo+=(-zs*.055-Fo)*(1-Math.exp(-n*6)),cm+=(Math.abs(Jn)>.3?Jn:Math.abs(zs)*.6)*n;var l=e.L*.42,c=ct.yuk(-mn-l),h=ct.yuk(-mn+l);fh+=(Math.max((c+h)/2,ct.yuk(-mn)-.06)-fh)*(1-Math.exp(-n*20)),Bo+=(Math.atan2(c-h,2*l)-Bo)*(1-Math.exp(-n*6)),Math.abs(Jn)+Math.abs(zs)>2&&jn()<n*7&&ct.duman(Si+(jn()<.5?-1:1)*e.en*.8,ct.yuk(-mn+e.L*.5)+.25,-mn+e.L*.5*(Jn<0?-1:1),1,.9,0,0,.2,1,.3);var d=($n.yuk?1:0)-($n.asa?1:0),f=($n.sag?1:0)-($n.sol?1:0);if(d!==P.ny&&(P.ny=d,No=0),f!==P.nx&&(P.nx=f,Do=0),d?(No=Math.min(1,No+n*1.8),Hs=Math.max(-.2,Math.min(1.46,Hs+d*n*(.17+No*.95)))):No=0,f?(Do=Math.min(1,Do+n*1.8),Gs=Math.max(-1.15,Math.min(1.15,Gs+f*n*(.17+Do*1.05)))):Do=0,Ve.x||Ve.y){var u=1-Math.exp(-n*20),g=Math.max(-1.15,Math.min(1.15,Gs+Ve.x*u)),_=Math.max(-.2,Math.min(1.46,Hs+Ve.y*u));Ve.x=g===Gs?0:Ve.x*(1-u),Ve.y=_===Hs?0:Ve.y*(1-u),Gs=g,Hs=_,Math.abs(Ve.x)+Math.abs(Ve.y)<1e-5&&(Ve.x=Ve.y=0)}if(P.sn=P.sn.filter(function(M){if(Math.abs(-mn-M.z)<e.L*.52+M.s*.5&&Math.abs(M.x-Si)<e.en+M.s*.45){var F=ct.yuk(M.z);return ct.sandikSil(M.m),ct.parcala(M.x,F+M.s*.5,M.z,M.s*.8,"#D2A566",14,.9),ct.duman(M.x,F+.5,M.z,3,1.1),hn("kir"),mr(1),ya(M.x,F+2+e.yuk,M.z,"+1","#F7DF93",!0),!1}return!0}),P.hal==="git"){var m=P.sx-mn;(m<.6||m<9&&Math.abs(Jn)<.6)&&wm()}else if(P.hal==="bitti"&&(P.bek-=n)<=0)if(P.di+1<P.D.length)Im();else{DM();return}if(P.bar+=((P.hal==="bitti"?1:0)-P.bar)*(1-Math.exp(-n*4)),ct.bariyerAc(P.bar),P.dev&&!P.dev.dus){var p=P.dev;p.don?p.aci+=n*.32:p.tip==="gemi"?p.aci=Math.sin(ln*.9)*.045:p.asili&&(p.aci=Math.sin(ln*.8)*.06)}fM(n),P.T.slice().forEach(function(M){xM(M,n)});var v=P.hal==="bitti"?Math.min(1,Math.max(0,P.bek/1.5)):1;if(P.gd=P.hal==="vur"?Math.min(1,(P.gd||0)+n*1.1):P.hal==="git"?0:v,P.duvar.forEach(function(M){M.yan?(M.x=M.x0+Math.sin(ln*M.hiz+M.faz)*M.g,M.m.position.x=M.x,M.m.position.y=-(1-P.gd)*9):M.plaka&&(M.y=M.by+Math.sin(ln*M.hiz+M.faz)*M.g,M.y0=M.y-M.h/2,M.y1=M.y+M.h/2,M.m.userData.p.position.y=Math.max(M.h/2,M.y),M.m.position.y=-(1-P.gd)*11)}),P.donen&&(P.donen.g.userData.d.rotation.z=ln*P.donen.h,P.donen.g.position.y=-(1-P.gd)*11),t.kule.rotation.y=-Gs-Fo,t.namlu.rotation.z=Hs,t.kok.position.set(Si,fh,-mn),t.kok.rotation.set(Bo,Fo,0),t.guncelle(cm,Mf,ln),ct.durus(ct.kamera,-mn,0,Si*(ui<Ei?.45:.75)),($n.ates||dr)&&dh<=0&&(bM(),dr=!1),mt.sl.mk&&$n.ates&&(hm-=n)<0){hm=.15;var T=wh(),S=t.mkUcu(Sf);T.x+=(jn()-.5)*.06,T.y+=(jn()-.5)*.06,bi.push({t:"mk",g:ct.mermiAl("mk"),x:S.x,y:S.y,z:S.z,vx:T.x*ns,vy:T.y*ns,vz:T.z*ns,r:.1,h:fr(mt.nm)*.09,om:3}),hn("mk")}if(mt.sl.dr&&P.hal==="vur"&&(um-=n)<0&&ln-P.sonAt<5){t.kok.updateMatrixWorld(!0);var R=t.drUcu(Ti),E=Ff(R.x,R.y,R.z);if(E.length){um=2.2;var x=Tm.set(E[0].x-R.x,E[0].y-R.y,E[0].z-R.z).normalize();bi.push({t:"dr",g:ct.mermiAl("dr"),x:R.x,y:R.y,z:R.z,vx:x.x*60,vy:x.y*60,vz:x.z*60,r:.15,h:fr(mt.nm)*.55,om:1})}}IM(n),ct.adim(n,P.dev?P.dev.aci:0,P.rz)}function DM(){var n=P.atis?P.isabet/P.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(P.b,40));mr(e),mt.yl[P.b]=Math.max(mt.yl[P.b]||0,t),P.b>=mt.bol&&(mt.bol=P.b+1),cn=Math.min(mt.bol,P.b+1),Ys(),hn("bitis"),on.ac=!1,zt("sBas").textContent=P.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+P.b+" tamam!",zt("sYil").innerHTML="";for(var i=0;i<3;i++){var s=Ee.tuval(128,128),r=s.getContext("2d");r.translate(64,66),NM(r,54,i<t),zt("sYil").appendChild(s)}zt("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+P.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+P.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(P.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(P.ilk?" ve kupa":"")+"</td><td>+"+P.odul+"</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+P.para+"</td></tr>";var a=Pm();zt("sNot").textContent=a?"Garajda alabilece\u011Fin yeni par\xE7a var: "+a+"!":"R\xFCtben: "+vm().ad,zt("sGaraj").className=a?"al":"",zt("sDevam").textContent=Qn.bossMu(P.b+1)?"Boss b\xF6l\xFCm\xFC!":"B\xF6l\xFCm "+(P.b+1),Ai("sonuc"),vh()}function Pm(){var n=Xs();if(mt.gv<6&&n>=Ee.GOVDE[mt.gv+1].p)return Ee.GOVDE[mt.gv+1].ad+" g\xF6vde";var t=gh.filter(function(e){return!mt.sl[e.id]&&mt.gv>=e.gv&&n>=e.p})[0];return t?t.ad:mt.nm<Ho&&n>=_m(mt.nm)?"g\xFC\xE7l\xFC namlu":mt.hz<Vo&&n>=ym(mt.hz)?"h\u0131zl\u0131 doldurma":""}function NM(n,t,e){n.beginPath();for(var i=0;i<10;i++){var s=-Math.PI/2+i*Math.PI/5,r=i%2?t*.45:t;i?n.lineTo(Math.cos(s)*r,Math.sin(s)*r):n.moveTo(Math.cos(s)*r,Math.sin(s)*r)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function UM(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,ur),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,ur),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var s=0;s<10;s++){var r=-Math.PI/2+s*Math.PI/5,a=s%2?i*.25:i*.56;s?n.lineTo(Math.cos(r)*a,Math.sin(r)*a):n.moveTo(Math.cos(r)*a,Math.sin(r)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var _f="";function vh(){if(P&&(_f=""),Rn==="menu"||!P){var n=_a();!P&&_f!==da(cn)+"|"+cn&&(_f=da(cn)+"|"+cn,Af(da(cn),cn,60)),mn=0,Si=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(ln*.4)*.12,n.namlu.rotation.z=.12+Math.sin(ln*.5)*.04,n.guncelle(0,0,ln),ct.menuKam(0,ln),window.__CIZME||ct.ciz(0);return}P.T.concat(P.gidenler||[]).forEach(function(t){ct.hedefCiz(t,ln)}),ct.nisanCiz(P.hal==="vur"?TM():null),ct.izCiz(P.hal==="vur"?P.iz:null),window.__CIZME||ct.ciz(-mn)}function bf(){var n=P.b!==1||P.di?"":P.hal==="git"?"bIleri":P.hal==="vur"&&!P.atis?"bAtes":"";n!==bf.h&&(bf.h=n,["bIleri","bAtes"].forEach(function(t){zt(t).classList.toggle("goster",t===n)}))}var ph=1;function Of(n){var t=zt("gtank"),e=t.clientWidth,i=t.clientHeight,s=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*s)||n)&&(t.width=Math.round(e*s),t.height=Math.round(i*s));var r=_a();ph+=(1-ph)*.07,r.kule.rotation.y=Math.sin(ln*.35)*.2,r.namlu.rotation.z=.1,r.guncelle(0,0,ln),window.__CIZME||ct.garajCiz(t,r,.85+ln*.22,2.4+r.olcu.yuk*.7,0,ph)}}function ua(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=Ee.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var s=document.createElement("b");if(s.textContent=n.ad,t.appendChild(s),n.kd){var r=document.createElement("div");r.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),r.appendChild(o)}t.appendChild(r)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):Xs()<n.p?(c.textContent=n.p-Xs()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p+" alt\u0131na al",c.onclick=function(){Xs()<n.p||(mt.hc+=n.p,n.al(),Ys(),di(),hn("al"),Bf())}),t.appendChild(c),t}function dm(n,t){return function(e){ct.resim(e,Object.assign({gv:t,nm:mt.nm,boya:mt.sb},n))}}var zo={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=Ee.celik(n,-18,18),Ee.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=Ee.dik(n,-40,40,Ee.BOYA.orman.r.slice(0,3)),Ee.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",Ee.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",Ee.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=Ee.celik(n,-110,0),Ee.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,ur),n.fill()},dr:function(n){Ee.tankDron(n,0,12,2.6)},ry:function(n){n.rotate(-.12),n.fillStyle=Ee.celik(n,-17,17),Ee.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)Ee.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",Ee.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=Ee.celik(n,-17,17),Ee.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=Ee.BOYA[mt.sb].r[1],Ee.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",Ee.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",Ee.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function Bf(){zt("gPara").textContent=Xs();var n=zt("gliste");n.innerHTML="";function t(r){var a=document.createElement("h3");a.textContent=r,n.appendChild(a);var o=document.createElement("div");return o.className="gr",n.appendChild(o),o}var e=t("Tank\u0131n\u0131 b\xFCy\xFCt"),i=mt.gv<6?mt.gv+1:6,s=gh.filter(function(r){return r.gv===i})[0];e.appendChild(ua({id:"gv",ad:mt.gv<6?Ee.GOVDE[i].ad+" g\xF6vde":"Titan g\xF6vde",kd:[mt.gv,6],y:mt.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(s?s.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:dm({},i),p:Ee.GOVDE[i].p,bitti:mt.gv>=6?"En b\xFCy\xFCk!":"",al:function(){ph=Ee.GOVDE[mt.gv].s/Ee.GOVDE[mt.gv+1].s,mt.gv++}})),e.appendChild(ua({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[mt.nm,Ho],y:mt.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:zo.nm,p:_m(mt.nm),bitti:mt.nm>=Ho?"En g\xFC\xE7l\xFC!":"",al:function(){mt.nm++}})),e.appendChild(ua({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[mt.hz,Vo],y:"Tank daha s\u0131k ate\u015F eder.",ciz:zo.hz,p:ym(mt.hz),bitti:mt.hz>=Vo?"En h\u0131zl\u0131!":"",al:function(){mt.hz++}})),e=t("Yeni silahlar"),gh.forEach(function(r){e.appendChild(ua({id:r.id,ad:r.ad,y:r.y,ciz:zo[r.id],p:r.p,var:mt.sl[r.id],bitti:mt.sl[r.id]?"Tak\u0131l\u0131":"",kilit:mt.gv<r.gv?"\xD6nce "+Ee.GOVDE[r.gv].ad+" g\xF6vde":"",al:function(){mt.sl[r.id]=1}}))}),e=t("Boss kupalar\u0131"),Qn.SIRA.forEach(function(r,a){var o=mt.bs[r]||0;e.appendChild(ua({id:"k_"+r,ad:Qn.B[r].ad,y:o?o+" kez y\u0131kt\u0131n.":a*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(l){l.scale(.36,.36),l.translate(-190,-200),o||(l.globalAlpha=.28),Qn.ciz(l,r)},var:o,bitti:o?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),e=t("Boya"),Object.keys(Ee.BOYA).forEach(function(r){var a=Ee.BOYA[r];e.appendChild(ua({id:"b_"+r,ad:a.ad,ciz:dm({boya:r},mt.gv),p:a.p,var:mt.sb===r,bitti:mt.by[r]?mt.sb===r?"Se\xE7ili":"Se\xE7":"",tikla:mt.by[r]&&mt.sb!==r?function(){mt.sb=r,Ys(),Bf()}:null,al:function(){mt.by[r]=1,mt.sb=r}}))})}function Ai(n){var t=Rn;Rn=n,["menu","garaj","sonuc","ayarlar"].forEach(function(i){zt(i).classList.toggle("acik",i===n)});var e=n==="oyun";Mh(),zt("hud").style.display=e?"flex":"none",zt("tus").style.display=e?"flex":"none",e||(Yo(),Ah.forEach(function(i){i.om=0,i.e.style.opacity=0}),dr=!1,zt("mesaj").style.opacity=0),Sm.style.visibility=n==="garaj"?"hidden":"",t==="garaj"&&n!==t&&(ct.geriDon(),P&&ct.tank&&vh()),n==="menu"&&(zf(),on.ac=!1),n==="garaj"&&(Bf(),zt("garaj").scrollTop=0,Of(1),on.ac=!1),n==="ayarlar"&&Ch(),e&&(zt("bRk").style.display=mt.sl.rk?"inline-block":"none",zt("bHv").style.display=mt.sl.hv?"inline-block":"none",Gf()),Ph()}function zf(){cn=Math.max(1,Math.min(mt.bol,cn));var n=vm();zt("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-mt.th)+" tahta sonra "+n.sonra[1]:""),zt("mPara").textContent=Xs();var t=mt.yl[cn]||0;zt("mBol").innerHTML=(Qn.bossMu(cn)?"Boss "+cn:"B\xF6l\xFCm "+cn)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",zt("bg").disabled=cn<=1,zt("bi").disabled=cn>=mt.bol,zt("garaja").className=Pm()?"al":""}function Gf(){if(P){zt("hPara").textContent=Xs(),zt("hBol").textContent="B\xF6l\xFCm "+P.b;var n=P.D.map(function(t,e){return'<i class="'+(e===P.D.length-1?t==="boss"?"son boss ":"son ":"")+(e<P.di||e===P.di&&P.hal==="bitti"?"ok":e===P.di?"su":"")+'"></i>'}).join(" ");zt("durak")._h!==n&&(zt("durak")._h=n,zt("durak").innerHTML=n),zt("bRk").lastChild.style.height=ma/9*100+"%",zt("bHv").lastChild.style.height=ga/12*100+"%",Mh()}}function Mh(){var n=P&&P.boss,t=!!(n&&P.hal==="vur"&&Rn==="oyun"&&!n.dus);if(Mh.a!==t&&(Mh.a=t,zt("boss").style.display=t?"block":"none",zt("mesaj").classList.toggle("alt",t),t&&(zt("boss").firstChild.textContent=n.ad)),t){var e=P.T.reduce(function(i,s){return i+Math.max(0,s.hp)},0);zt("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var Lm=0;function Mn(n,t){zt("mesaj").firstChild.textContent=n,zt("mesaj").style.opacity=1,Lm=t?t/1e3:1e9}function Ch(){zt("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][sn.ses],zt("aMuz").textContent="M\xFCzik: "+(sn.muzik?"A\xE7\u0131k":"Kapal\u0131"),zt("aKum").textContent="Kumanda: "+(sn.kum==="joy"?"Joystick":"Tu\u015Flar"),zt("kNot").textContent="",zt("kod").value=""}zt("basla").onclick=function(){di(),Rh(cn)};zt("garaja").onclick=function(){di(),Xo="menu",Ai("garaj")};zt("ayara").onclick=function(){Ai("ayarlar")};zt("bg").onclick=function(){cn--,zf()};zt("bi").onclick=function(){cn++,zf()};var Xo="menu";zt("gGeri").onclick=function(){Xo==="mola"?Sh():(kf(),P=null,Ai("menu"))};zt("gOyna").onclick=function(){di(),Xo==="mola"?Sh():Rh(cn)};zt("sDevam").onclick=function(){di(),Rh(cn)};zt("sGaraj").onclick=function(){Xo="menu",Ai("garaj")};zt("sMenu").onclick=function(){kf(),P=null,Ai("menu")};function Sh(){var n=_h;_a(),Ai("oyun"),n!==_h&&P.hal==="vur"&&Bm(),ze&&(on.ac=!0),P.gorev&&Mn(P.gorev.tur==="renk"?"Yaln\u0131z "+Lf[P.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return Rn==="oyun"},dur:function(){Ys(),on.ac=!1,Ai("mola")},devam:function(){di(),Sh()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return sn.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){di(),Om(),Sh()}},{ad:"Garaja git",yap:function(){di(),Xo="mola",Ai("garaj")}}]};zt("aSes").onclick=function(){sn.ses=(sn.ses+1)%3,Th(),di(),Tf(),Ch(),hn("tam")};zt("aMuz").onclick=function(){sn.muzik=!sn.muzik,Th(),Tf(),Ch()};zt("aKum").onclick=function(){Om(),Ch()};zt("aGeri").onclick=function(){Ai("menu")};zt("kGoster").onclick=function(){zt("kod").value="TK1-"+btoa(JSON.stringify(mt)),zt("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";zt("kNot").textContent=n;try{navigator.clipboard.writeText(zt("kod").value).then(function(){zt("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};zt("kYukle").onclick=function(){try{var n=zt("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;mt=bs(mt,t),Ys(),cn=mt.bol,zt("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{zt("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",wM],["bHv",RM]].forEach(function(n){zt(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),di(),n[1]()})});(function(){var n=zt("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),zo.rk(n),n=zt("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),zo.hv(n),document.querySelectorAll("[data-altin]").forEach(function(t){UM(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Vs={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},Ss={};function pa(){Object.keys(Vs).forEach(function(n){$n[Vs[n]]=Ih[Vs[n]]?1:0}),Object.keys(Ss).forEach(function(n){Ss[n]&&($n[Vs[Ss[n]]]=1)}),Object.keys(Vs).forEach(function(n){zt(n).classList.toggle("bas",!!$n[Vs[n]])})}function Yo(){Ss={},Ih={},Um(),Ve.p=null,Ve.x=Ve.y=0,pa()}var Ih={},xa=zt("joyB"),es={x:0,y:0};function bh(){return xa.offsetWidth/2||60}function Dm(){if(fi.p===null){var n=bh(),t=zt("tus").querySelector(".silah").getBoundingClientRect();es.x=n+26,es.y=(t.height>20?t.top:Ei-24)-n-18,Nm(0,0)}}function Nm(n,t){xa.style.transform="translate("+es.x.toFixed(1)+"px,"+es.y.toFixed(1)+"px)",xa.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function Um(){fi.p=null,fi.x=fi.y=0,xa.classList.remove("on"),Dm()}function pm(n){var t=bh(),e=n.clientX-es.x,i=n.clientY-es.y,s=Math.hypot(e,i);s>t&&(es.x+=e*(1-t/s),es.y+=i*(1-t/s),e*=t/s,i*=t/s);var r=e/t,a=-i/t,o=Math.abs(r),l=Math.abs(a),c=function(h){return h=Math.abs(h)<.2?0:(Math.abs(h)-.2)/.6*Math.sign(h),Pf(h)};o<l*.42?r=0:l<o*.42&&(a=0),fi.x=c(r),fi.y=c(a),Nm(e,i)}function Fm(n){Ve.p=n.pointerId,Ve.ex=n.clientX,Ve.ey=n.clientY,Ve.et=n.timeStamp}function km(n){var t=n.clientX-Ve.ex,e=n.clientY-Ve.ey,i=Math.max(4,n.timeStamp-Ve.et),s=Math.hypot(t,e)/i*1e3,r=(.0015+.0031*Math.max(0,Math.min(1,(s-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(ui,Ei)));Ve.x+=t*r,Ve.y-=e*r,Ve.ex=n.clientX,Ve.ey=n.clientY,Ve.et=n.timeStamp,sn.ogr<400&&(sn.ogr+=Math.abs(t)+Math.abs(e))>=400&&(Th(),Ph())}(function(){var n=zt("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),di();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<ui*.5){if(fi.p!==null)return;fi.p=t.pointerId,es.x=Math.max(bh()*.6,t.clientX),es.y=Math.min(Ei-bh()*.6,t.clientY),xa.classList.add("on"),pm(t)}else Ve.p===null&&Fm(t)}),n.addEventListener("pointermove",function(t){t.pointerId===fi.p?pm(t):t.pointerId===Ve.p&&km(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===fi.p?Um():e.pointerId===Ve.p&&(Ve.p=null)})})})();function Ph(){var n=sn.kum==="joy",t=Rn==="oyun";zt("tus").classList.toggle("joy",n),zt("alan").style.display=xa.style.display=n&&t?"block":"none",zt("nisI").style.display=n&&t&&sn.ogr<400?"block":"none",n&&t&&(Dm(),zt("nisI").style.setProperty("--n",zt("bAtes").offsetHeight+34+"px"))}function Om(){sn.kum=sn.kum==="joy"?"tus":"joy",Th(),Yo(),Ph()}Object.keys(Vs).forEach(function(n){var t=zt(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),di();try{t.setPointerCapture(e.pointerId)}catch{}Ss[e.pointerId]=n,n==="bAtes"&&(dr=!0,sn.kum==="joy"&&Ve.p===null&&Fm(e)),pa()}),t.addEventListener("pointermove",function(e){if(e.pointerId in Ss){if(sn.kum==="joy"){e.pointerId===Ve.p&&km(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),s=i&&i.closest?i.closest("button"):null;s=s&&Vs[s.id]?s.id:null,s!==Ss[e.pointerId]&&(Ss[e.pointerId]=s,pa())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete Ss[i.pointerId],i.pointerId===Ve.p&&(Ve.p=null),pa()})})});var Eh={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){Rn!=="oyun"||!Eh[n.key]||(n.preventDefault(),!n.repeat&&(di(),Ih[Eh[n.key]]=1,n.key===" "&&(dr=!0),pa()))});addEventListener("keyup",function(n){Eh[n.key]&&(delete Ih[Eh[n.key]],pa())});addEventListener("blur",Yo);document.addEventListener("touchmove",function(n){Rn==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(Ys(),ze&&ze.suspend()):ze&&Rn!=="mola"&&ze.resume()});addEventListener("pagehide",Ys);function Bm(){var n=P.hal;Cm(),ct.temizle(),P.at=[],P.iz=null,P.duvar=[],P.donen=null,P.sn.forEach(function(t){t.m=ct.sandikKoy(t.x,t.z,t.s)}),n==="vur"&&wm()}addEventListener("resize",function(){bm(),Yo(),Ph(),P&&P.hal==="vur"&&Bm()});window.CIKIS_GIZLE=function(){return Rn==="oyun"||Rn==="garaj"};var mm=0;function zm(n){if(requestAnimationFrame(zm),!window.__DUR){var t=Math.min(.05,(n-mm)/1e3||0);mm=n,Hf(t)}}function Hf(n){if(Rn==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&Rn==="oyun";e++)LM(n/t);Gf(),Rn==="oyun"&&bf(),(Lm-=n)<0&&(zt("mesaj").style.opacity=0),SM(n),vh(),ct.olc(n),tM()}else Rn==="garaj"?(ln+=n,Of()):Rn==="menu"&&(ln+=n,vh())}window.TANK={tik:Hf,durum:function(){return{ekran:Rn,oy:P,K:mt,VW:ui,VH:Ei,yol:mn,yan:Si,z:ln,hiz:Jn,egim:Bo,yon:Gs,kalk:Hs,tus:$n,joy:fi,kum:sn.kum,rz:P?P.rz*Rf:0}},yer:function(n){return ct.ekran(n.x,n.y,n.z)},istenen:pr,duvarda:Uf,TOP:ns,YC:wf,yonu:function(){var n=wh();return{x:Ti.x,y:Ti.y,z:Ti.z,dx:n.x,dy:n.y,dz:n.z}},basla:Rh,alan:Ws,birles:bs,para:Xs,S:ct,yukle:function(n){mt=bs(Go(),n),_a()}};cn=mt.bol;bm();Ai("menu");_a();Af(da(cn),cn,60);ct.hazirla(function(){Hf(0),zt("hazir").remove(),requestAnimationFrame(zm)});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
