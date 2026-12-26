(()=>{var Rd=Object.create;var Yu=Object.defineProperty;var Cd=Object.getOwnPropertyDescriptor;var Id=Object.getOwnPropertyNames;var Pd=Object.getPrototypeOf,Dd=Object.prototype.hasOwnProperty;var Ld=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Nd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Id(e))!Dd.call(i,r)&&r!==t&&Yu(i,r,{get:()=>e[r],enumerable:!(n=Cd(e,r))||n.enumerable});return i};var Ud=(i,e,t)=>(t=i!=null?Rd(Pd(i)):{},Nd(e||!i||!i.__esModule?Yu(t,"default",{value:i,enumerable:!0}):t,i));var qu=Ld((gy,sc)=>{"use strict";var Fd=(function(){function i(p){var m=p>>>0;return function(){m|=0,m=m+1831565813|0;var x=Math.imul(m^m>>>15,1|m);return x=x+Math.imul(x^x>>>7,61|x)^x,((x^x>>>14)>>>0)/4294967296}}var e=[{id:"turuncu",ad:"Turuncu Dev",fiyat:0,tur:"kamyon",renk:"#e8913a",renk2:"#f6c27a",jant:"#f3d35a",desen:"cizgi",hiz:470,ivme:560,donus:6.6,teker:30},{id:"mavi",ad:"Mavi Bulut",fiyat:120,tur:"kamyon",renk:"#4a8fd1",renk2:"#a9d1f2",jant:"#ffffff",desen:"bulut",hiz:500,ivme:600,donus:6.4,teker:31},{id:"yesil",ad:"Kurba\u011Fa",fiyat:200,tur:"kamyon",renk:"#5bb25e",renk2:"#b6e3a0",jant:"#f7e27a",desen:"goz",hiz:520,ivme:620,donus:7,teker:32},{id:"kaplan",ad:"Kaplan",fiyat:280,tur:"kamyon",renk:"#f0b23c",renk2:"#3b3b3b",jant:"#3b3b3b",desen:"kaplan",hiz:550,ivme:660,donus:7.2,teker:33},{id:"tank1",ad:"Pa\u015Fa Tank",fiyat:360,tur:"tank",renk:"#7d8f55",renk2:"#a9b77d",jant:"#55603b",desen:"tank",hiz:470,ivme:700,donus:5.6,teker:28},{id:"mor",ad:"Mor Roket",fiyat:450,tur:"kamyon",renk:"#8d6cc9",renk2:"#d6c5f2",jant:"#f2a6d0",desen:"yildiz",hiz:580,ivme:700,donus:7.6,teker:33},{id:"buz",ad:"Buz Ay\u0131s\u0131",fiyat:550,tur:"kamyon",renk:"#bcdcf2",renk2:"#5f9fcf",jant:"#ffffff",desen:"ayi",hiz:600,ivme:720,donus:7.8,teker:35},{id:"tank2",ad:"\xC7\xF6l Tank\u0131",fiyat:650,tur:"tank",renk:"#c9a46a",renk2:"#e7cfa0",jant:"#8a6d3e",desen:"tank",hiz:540,ivme:760,donus:6.4,teker:29},{id:"dozer",ad:"Buldozer Kamyon",fiyat:0,maden:"k_dozer",altinFiyat:300,tur:"kamyon",renk:"#f4c430",renk2:"#3b3b3b",jant:"#3b3b3b",desen:"uyari",hiz:560,ivme:700,donus:7.2,teker:34},{id:"elmas",ad:"Elmas Kamyon",fiyat:0,maden:"k_elmas",altinFiyat:420,tur:"kamyon",renk:"#7e57c2",renk2:"#e1bee7",jant:"#ffffff",desen:"elmas",hiz:600,ivme:730,donus:7.8,teker:35},{id:"lav",ad:"Lav Kamyonu",fiyat:0,maden:"k_lav",altinFiyat:520,tur:"kamyon",renk:"#2b2b2b",renk2:"#ff8f00",jant:"#ff8f00",desen:"lav",hiz:620,ivme:750,donus:7.9,teker:35},{id:"alevtank",ad:"Alevli Siyah Tank",fiyat:0,maden:"k_alevtank",altinFiyat:900,tur:"tank",renk:"#1d1d1f",renk2:"#3a3a3d",jant:"#ff7043",desen:"alev",hiz:580,ivme:800,donus:6.8,teker:29},{id:"ejder",ad:"Ejderha Kamyon",fiyat:0,maden:"k_ejder",altinFiyat:700,tur:"kamyon",renk:"#2e7d32",renk2:"#a5d6a7",jant:"#f7e27a",desen:"pul",hiz:640,ivme:770,donus:8,teker:36},{id:"dedektif",ad:"Dedektif Kamyonu",fiyat:0,maden:"k_dedektif",altinFiyat:600,tur:"kamyon",renk:"#5d4037",renk2:"#ffe082",jant:"#ffe082",desen:"dedektif",hiz:630,ivme:780,donus:8,teker:36},{id:"ari",ad:"Sar\u0131 Ar\u0131",fiyat:150,tur:"araba",renk:"#f2c230",renk2:"#3b3b3b",jant:"#ffffff",desen:"serit",hiz:560,ivme:640,donus:6.8,teker:24},{id:"gece",ad:"Gece Mavisi",fiyat:250,tur:"araba",renk:"#2f5d9e",renk2:"#9cc3ee",jant:"#d7e3f0",desen:"yildiz",hiz:590,ivme:660,donus:7,teker:24},{id:"cekirge",ad:"\xC7ekirge Arazi",fiyat:350,tur:"araba",renk:"#6fb04a",renk2:"#d6edc3",jant:"#f7e27a",desen:"arazi",hiz:580,ivme:700,donus:7.4,teker:28},{id:"yaris7",ad:"Yar\u0131\u015F\xE7\u0131 7",fiyat:480,tur:"araba",renk:"#ef8a2b",renk2:"#ffffff",jant:"#3b3b3b",desen:"numara",hiz:640,ivme:720,donus:7.2,teker:24},{id:"seker",ad:"Pembe \u015Eeker",fiyat:600,tur:"araba",renk:"#ef8fb8",renk2:"#ffffff",jant:"#ffffff",desen:"nokta",hiz:620,ivme:700,donus:7.6,teker:25},{id:"gumus",ad:"G\xFCm\xFC\u015F Ok",fiyat:800,tur:"araba",renk:"#b9c3cc",renk2:"#5c6b78",jant:"#5c6b78",desen:"ok",hiz:670,ivme:760,donus:7.8,teker:25},{id:"mamut",ad:"Mamut S\xFCper Tank",fiyat:950,tur:"tank",ezmeEk:2,renk:"#3f5a73",renk2:"#9fb8cc",jant:"#f2c94c",desen:"super",hiz:620,ivme:860,donus:7,teker:34}],t=[{ad:"\xC7ay\u0131r",gok1:"#bfe2f6",gok2:"#e8f5fb",tepe:"#a9d3a0",zemin:"#8cbf6e",zemin2:"#7aa95f",toz:"#cdbb93"},{ad:"\xC7\xF6l",gok1:"#f6dcb5",gok2:"#fbf0dc",tepe:"#e8c58f",zemin:"#dcb276",zemin2:"#c99f66",toz:"#e3cfa5"},{ad:"Kar",gok1:"#d4e6f3",gok2:"#f1f7fb",tepe:"#e3edf5",zemin:"#eef4f8",zemin2:"#cfdde8",toz:"#ffffff"},{ad:"Sahil",gok1:"#bde3f0",gok2:"#eef9fc",tepe:"#9fd0de",zemin:"#ecd9a6",zemin2:"#d9c38c",toz:"#efe2bf"},{ad:"Ta\u015F oca\u011F\u0131",gok1:"#d7dfe6",gok2:"#f0f3f6",tepe:"#b9b2a6",zemin:"#a89f90",zemin2:"#958c7d",toz:"#c8c0b2"}],n={ezme:3,ezmeTank:4,takla:10,zipla:2,altin:1,bitis:15},r=1e3;function s(p){var m=i(9173+p*7919),x=[[-400,0],[0,0],[400,0]],g=400,y=0,M=[],_=[],T=0,b=6500+Math.min(p,10)*450;function v(oe,W){g+=oe,y+=W,x.push([g,y])}function A(){y>260&&v(300+m()*200,-120-m()*60),y<-260&&v(300+m()*200,120+m()*60)}function L(oe){v(80,0);for(var W=0;W<oe;W++)M.push({x:g+20+W*86,w:80,h:34,ezik:!1,t:0,renk:Math.floor(m()*6)});v(oe*86+60,0)}function R(oe,W,ie,he){for(var xe=0;xe<ie;xe++){var Ne=xe/(ie-1||1);_.push({x:oe+Ne*260,y:W+Math.sin(Ne*Math.PI)*he,alindi:!1})}}function U(oe){T++,v(120,0);var W=oe?150+m()*40:70+m()*40,ie=oe?200:140,he=g,xe=y;v(ie,W),v(30,-10);var Ne=oe?120+m()*60:60+m()*30;v(70,-W+Ne*.2),v(oe?420:260,-Ne),R(he+ie,xe+W+60,oe?6:4,oe?160:80),v(100,0)}function B(){for(var oe=2+Math.floor(m()*3),W=0;W<oe;W++){var ie=40+m()*70;v(160+m()*80,ie),v(160+m()*80,-ie)}v(60,0)}function te(){v(200+m()*200,0)}var I=["araba","rampa","tepe","araba","buyuk","duz","araba","rampa","tepe","buyuk","araba"],Y=0;for(U(!1);g<b;){var q=I[(Y+Math.floor(m()*I.length))%I.length];Y++,q==="araba"?L(3+Math.floor(m()*Math.min(3,1+p/2))):q==="rampa"?U(!1):q==="buyuk"?U(!0):q==="tepe"?B():te(),A()}L(4),v(250,0);var G=g;return v(1200,0),{no:p,pts:x,bitis:G,arabalar:M,altinlar:_,tema:(p-1)%t.length,muzik:1e3+p*31}}function a(p,m){var x=p.pts,g=0,y=x.length-1;if(m<=x[0][0])return x[0][1];if(m>=x[y][0])return x[y][1];for(;y-g>1;){var M=g+y>>1;x[M][0]<=m?g=M:y=M}var _=x[g],T=x[y];return _[1]+(T[1]-_[1])*(m-_[0])/(T[0]-_[0])}function o(p,m){for(var x=0;x<p.arabalar.length;x++){var g=p.arabalar[x];if(m>g.x&&m<g.x+g.w){var y=Math.min(m-g.x,g.x+g.w-m),M=Math.min(1,y/14);return(g.ezik?9:g.h)*M}}return 0}function c(p){return{x:120,y:p.teker+2,vx:0,vy:0,aci:0,av:0,yerde:!0,havaT:0,donus:0,devrik:0,yay:0,yayV:0,tumsek:0}}function u(p,m,x,g,y,M){var _=55,T=x.teker;if(m.devrik>0){m.devrik-=y;var b=(a(p,m.x-_)+a(p,m.x+_))/2,v=Math.atan2(a(p,m.x+_)-a(p,m.x-_),2*_);m.aci+=(v-m.aci)*Math.min(1,y*4),m.y=b+T,m.vx*=1-y*1.5,m.x+=m.vx*y,m.devrik<=0&&(m.aci=v,m.yerde=!0);return}if(m.yerde){var A=a(p,m.x-_),L=a(p,m.x+_),v=Math.atan2(L-A,2*_);if(g.gosteri&&!m.ziplaKilit){m.ziplaKilit=!0,m.elle=!0,m.yerde=!1,m.vy=430,m.y+=2,m.havaT=0,m.donus=0,m.av=0,m.x+=m.vx*y,M&&M("zipla",{});return}g.gosteri||(m.ziplaKilit=!1),g.gaz?m.vx+=x.ivme*y:g.fren?m.vx-=(m.vx>0?1100:420)*y:m.vx-=Math.sign(m.vx)*Math.min(Math.abs(m.vx),140*y),m.vx-=r*Math.sin(v)*.33*y,m.vx>x.hiz&&(m.vx=x.hiz),m.vx<-220&&(m.vx=-220);var R=m.y;m.x+=m.vx*y,m.x<60&&(m.x=60,m.vx=0);var U=(a(p,m.x-_)+a(p,m.x+_))/2+T,B=(U-R)/y;if(B<m.vy-r*y*1.05&&m.vy>40)m.yerde=!1,m.elle=!1,m.vy-=r*y,m.y=R+m.vy*y,m.havaT=0,m.donus=0,m.av=0;else{m.vy=(U-R)/y,m.y=U;var te=a(p,m.x-_),I=a(p,m.x+_),Y=Math.atan2(I-te,2*_);m.aci+=(Y-m.aci)*Math.min(1,y*12)}}else{if(m.havaT+=y,m.vy-=r*y,m.x+=m.vx*y,m.y+=m.vy*y,g.gosteri&&m.havaT>.08)m.av+=x.donus*y*4;else{var q=Math.atan2(Math.sin(-m.aci-.15),Math.cos(-m.aci-.15));m.av+=(q*3.2-m.av)*Math.min(1,y*4)}m.av>x.donus&&(m.av=x.donus),m.av<-x.donus&&(m.av=-x.donus),m.aci+=m.av*y,m.donus+=m.av*y;var G=(a(p,m.x-_)+a(p,m.x+_))/2+T;if(m.y<=G){var oe=Math.atan2(a(p,m.x+_)-a(p,m.x-_),2*_),W=m.aci-oe;W=Math.atan2(Math.sin(W),Math.cos(W));var ie=Math.floor((Math.abs(m.donus)+.9)/(2*Math.PI));m.yayV=Math.min(260,-m.vy*.35),m.y=G,m.yerde=!0,Math.abs(W)<1.05?(m.aci=m.aci-W*.5,m.vy=0,M&&M("inis",{takla:ie,hava:m.elle?0:m.havaT,temiz:Math.abs(W)<.35,geri:m.donus>0})):(m.devrik=.9,m.vx*=.6,m.vy=0,M&&M("devrildi",{takla:ie,hava:m.elle?0:m.havaT})),m.aci=Math.atan2(Math.sin(m.aci),Math.cos(m.aci)),m.donus=0,m.av=0}}m.yayV+=(-m.yay*90-m.yayV*9)*y,m.yay+=m.yayV*y;var he=Math.max(o(p,m.x-_),o(p,m.x+_));m.tumsek+=(he-m.tumsek)*Math.min(1,y*18);for(var xe=0;xe<p.arabalar.length;xe++){var Ne=p.arabalar[xe];!Ne.ezik&&m.x+_+T*.6>Ne.x+6&&m.x-_<Ne.x+Ne.w&&m.y-a(p,Ne.x+Ne.w/2)<T+Ne.h+20&&(Ne.ezik=!0,Ne.t=0,M&&M("ezme",{araba:Ne})),Ne.ezik&&Ne.t<1&&(Ne.t=Math.min(1,Ne.t+y*2.2))}for(var ae=0;ae<p.altinlar.length;ae++){var Te=p.altinlar[ae];if(!Te.alindi){var Oe=Te.x-m.x,Qe=Te.y-(m.y+20);Oe*Oe+Qe*Qe<4900&&(Te.alindi=!0,M&&M("altin",{altin:Te}))}}}function l(){return{s:1,para:0,kazanilan:0,sahip:["turuncu"],secili:"turuncu",enBolum:1,ezilen:0,takla:0,bolumBitti:0}}function f(p,m){p=p||l(),m=m||l();var x=l(),g={};return(p.sahip||[]).concat(m.sahip||[]).forEach(function(y){g[y]=1}),x.sahip=e.filter(function(y){return g[y.id]}).map(function(y){return y.id}),x.sahip.indexOf("turuncu")<0&&x.sahip.unshift("turuncu"),["kazanilan","enBolum","ezilen","takla","bolumBitti"].forEach(function(y){x[y]=Math.max(+p[y]||0,+m[y]||0)}),x.enBolum=Math.max(1,x.enBolum),x.para=(+p.kazanilan||0)>=(+m.kazanilan||0)?+p.para||0:+m.para||0,x.secili=x.sahip.indexOf(p.secili)>=0?p.secili:x.sahip.indexOf(m.secili)>=0?m.secili:"turuncu",x}function h(p){var m=JSON.stringify(p),x=typeof btoa<"u"?btoa(unescape(encodeURIComponent(m))):Buffer.from(m,"utf8").toString("base64");return"DT1-"+x}function d(p){if(p=String(p||"").trim(),p.indexOf("DT1-")!==0)return null;try{var m=p.slice(4),x=typeof atob<"u"?decodeURIComponent(escape(atob(m))):Buffer.from(m,"base64").toString("utf8"),g=JSON.parse(x);return g&&g.s===1?g:null}catch{return null}}return{rng:i,KAMYONLAR:e,TEMALAR:t,ODUL:n,bolumUret:s,zemin:a,arabaYuk:o,kamyonYeni:c,adim:u,kayitBos:l,birlestir:f,kodYap:h,kodCoz:d}})();typeof sc<"u"&&(sc.exports=Fd)});var on=Ud(qu()),Qt=55,Zu=105,ju=20,Ku=780,Fi={hiz:1.4,ivme:2.1,harca:1/2.6,dol:1/8,enAz:.15,zipla:.2,altin:.03},Ju=430,$u=690,kd=1.15,Bd=Object.assign({},on.default.ODUL,{firil:5,tam:20,atla:3,surat:4,hedef:5,carp:2,engel:4,boss:75,gorev:25}),Od=["turuncu","yesil","ari","mavi","gece","kaplan","dozer","cekirge","tank1","elmas","mor","yaris7","lav","buz","dedektif","seker","tank2","ejder","gumus","alevtank","mamut"],zd=["turuncu","yesil","ari"];function oc(i){return on.default.KAMYONLAR.filter(function(e){return e.id===i})[0]||on.default.KAMYONLAR[0]}var Ga=on.default.TEMALAR.slice(0,5).concat([{ad:"Sonbahar"},{ad:"Ak\u015Fam"},{ad:"\u015Eeker diyar\u0131"},{ad:"Ay",yer:720},{ad:"Festival"}]),Gd={3:"\u{1FAB5} Yeni! K\xFCt\xFCklerin \xFCst\xFCnden z\u0131pla!",4:"\u{1F7E0} Yeni! Trambolin seni u\xE7urur!",6:"\u{1F342} Yeni sahne: Sonbahar!",7:"\u{1F7E4} Yeni! \xC7amur yava\u015Flat\u0131r, nitro kurtar\u0131r!",9:"\u{1F319} Ay'das\u0131n! Burada daha y\xFCkse\u011Fe u\xE7ulur!",11:"\u{1F3C0} Yeni! Top yukar\u0131dayken alt\u0131ndan ge\xE7!",13:"\u{1FAB5} K\xFCt\xFCkler ve toplar pe\u015F pe\u015Fe!",16:"\u{1F342} Art\u0131k ustalar i\xE7in! Her \u015Fey bir arada!"},Hd=[["takla",2],["altin",30],["firil",2],["takla",3],["altin",35],["superz",2],["takla",4],["firil",4],["takla",4],["altin",50],["engel",2],["takla",5],["engel",3],["firil",5],["superz",3],["takla",6],["engel",3],["firil",6],["takla",7],["altin",60]],Vd={takla:"takla at",altin:"alt\u0131n topla",firil:"f\u0131r\u0131l yap",superz:"s\xFCper z\u0131plama yap",engel:"engeli de\u011Fmeden ge\xE7"};function Wd(i){var e=Hd[i-1];return{tur:e[0],n:e[1],yazi:e[1]+" "+Vd[e[0]]}}var lc={5:{ad:"Hurda Robot",tur:"robot",can:12,ara:4.2,hiz:230},10:{ad:"Koca Kamyon",tur:"kamyon",can:16,ara:3.6,hiz:270},15:{ad:"Teneke Ejder",tur:"ejder",can:20,ara:3.1,hiz:310},20:{ad:"Robotlar Kral\u0131",tur:"kral",can:24,ara:2.7,hiz:340}};function Xd(i,e,t,n,r){var s=i.boss,a;if(!s)return;function o(p){s.can<=0||(s.sure>90&&(p*=2),s.can=Math.max(0,s.can-p),s.vurT=1,s.durgun=0,s.ok=-1,r("bossVur",{kalan:s.can}),s.can<=0&&(s.lastik.length=s.top.length=0,r("bossBitti",{})))}if(s.vur=o,s.vurT=Math.max(0,s.vurT-n*1.4),s.bekle=Math.max(0,s.bekle-n),s.can<=0){s.yikT=Math.min(3,s.yikT+n);return}if(!s.acik)if(e.x>s.basla)s.acik=!0,r("bossGeldi",{});else return;if(s.sure+=n,s.durgun+=n,s.dugme.forEach(function(p){!p.hazir&&(p.t=(p.t||0)+n)>3&&(p.hazir=!0,p.t=0)}),s.sek>0&&(s.sek-=n,e.x<s.x-660?s.sek=0:e.yerde&&(e.vx+=(-420-e.vx)*Math.min(1,n*6))),s.durgun>5){var c=-1;s.dugme.forEach(function(p,m){p.hazir&&(c<0||Math.abs(p.x-e.x)<Math.abs(s.dugme[c].x-e.x))&&(c=m)}),(s.ok<0||!s.dugme[s.ok].hazir)&&(s.ok=c),s.soz-=n,s.soz<=0&&s.ok>=0&&(s.soz=7,r("bossIpucu",{geri:s.dugme[s.ok].x<e.x}))}else s.soz=0;if(e.x>s.x-185){var u=e.vx;e.x=s.x-185,u>0&&(e.vx=-Math.max(140,u*.55),s.sek=2.6,s.bekle<=0&&u>60&&(s.bekle=.6,Fr(t)&&u>t.hiz*.4?o(2):r("tampon",{})))}for(a=0;a<s.dugme.length;a++){var l=s.dugme[a];l.hazir&&e.yerde&&Math.abs(e.x-l.x)<60&&(s.dugme.forEach(function(p){p===l?(p.hazir=!1,p.t=0):p.hazir=!0}),s.ok=-1,s.top.push({x0:l.x,t:0}),r("dugme",{x:l.x}))}for(a=s.top.length-1;a>=0;a--)if(s.top[a].t+=n/.9,s.top[a].t>=1&&(s.top.splice(a,1),o(2),s.can<=0))return;for(s.sayac-=n,s.sayac<=0&&s.lastik.length<4&&(s.sayac=s.ara,s.lastik.push({x:s.x-150,e:e.x}),r("lastikGel",{})),a=s.lastik.length-1;a>=0;a--){var f=s.lastik[a],h=f.x-f.e;f.x-=s.hiz*n;var d=e.y-t.teker-on.default.zemin(i,e.x);!f.dev&&Math.abs(f.x-e.x)<Qt+34&&d<58?(f.dev=1,e.vx*=Fr(t)?.7:.4,r("boing",{x:f.x})):!f.dev&&!f.gec&&h>0&&f.x-e.x<=0&&(f.gec=1,s.atla++<10&&r("engel",{x:f.x})),f.e=e.x,f.dev&&(f.dt=(f.dt||0)+n),(f.x<s.basla-500||f.dt>1.2)&&s.lastik.splice(a,1)}}var Yd=235,qd=1.9;function Qu(i,e){return Yd*Math.abs(Math.sin(Math.PI*((i.sure||0)/qd+e.faz)))}function Zd(i,e,t,n,r){if(i.engeller){var s=e.engX===void 0?e.x:e.engX;e.engX=e.x,i.sure=(i.sure||0)+n;for(var a=0;a<i.engeller.length;a++){var o=i.engeller[a],c=e.y-t.teker-on.default.zemin(i,e.x),u=Math.abs(e.x-o.x),l=!1;if(o.bek=Math.max(0,(o.bek||0)-n),o.tur==="kutuk"){if(o.dev)continue;l=u<Qt+52&&c<52}else{var f=Qu(i,o);l=!o.bek&&u<Qt+24&&f<c+92&&f+78>c}l?(o.degdi=1,o.bek=1.2,o.tur==="kutuk"&&(o.dev=e.vx<0?-1:1),e.vx*=Fr(t)?.75:.5,r("boing",{x:o.x})):!o.degdi&&!o.gecti&&s<o.x+110&&e.x>=o.x+110&&(o.gecti=1,r("engel",{x:o.x}))}}}function Kd(i,e){for(var t=0;t<(i.camur||[]).length;t++)if(e>i.camur[t][0]&&e<i.camur[t][1])return!0;return!1}function Jd(i){return i.altinFiyat||i.fiyat}var eh=[{id:"teker",ad:"Dev teker",im:"\u{1F6DE}",fiyat:60,not:"Araba y\xFCkselir"},{id:"yay",ad:"Y\xFCksek s\xFCspansiyon",im:"\u{1F300}",fiyat:40,not:"Daha y\xFCkse\u011Fe z\u0131plar"},{id:"motor",ad:"G\xFC\xE7l\xFC motor",im:"\u{1F525}",fiyat:50,not:"Daha h\u0131zl\u0131 gider"},{id:"demir",ad:"Koruma demiri",im:"\u{1F6E1}\uFE0F",fiyat:50,not:"\xD6n\xFC sapasa\u011Flam olur"}];function th(i,e,t){return!!(i.parca&&i.parca[e]&&i.parca[e][t])}function nh(i,e,t){return th(i,e,t)&&!(i.cikan&&i.cikan[e]&&i.cikan[e][t])}function $d(i,e){var t=(e.mod||{})[i.id]||{},n={},r=i.id,s=i.tur==="araba";if(Va.forEach(function(o){t[o.id]&&rh(i,o)&&cc(o.id+":"+t[o.id])&&(n[o.id]=t[o.id],r+="|"+o.id+":"+t[o.id])}),r===i.id)return i;var a={teker:!!n.teker,yay:!!n.yay,motor:!!n.motor,demir:!!n.on};return Object.assign({},i,{mod:n,parca:a,ezer:a.teker&&a.yay&&a.motor&&a.demir,gor:r,renk:n.boya?cc("boya:"+n.boya).renk:i.renk,teker:a.teker?s?Math.max(32,i.teker+6):i.teker+3:i.teker,hiz:i.hiz*(a.motor?s?1.06:1.04:1),ivme:i.ivme*(a.motor?1.15:1),zip:a.yay?s?1.15:1.08:1})}var Va=[{id:"teker",ad:"Teker",im:"\u26AB",yok:["tank"],s:[["dev","Dev teker"],["altin","Alt\u0131n jant"],["diken","Dikenli teker"],["cicek","\xC7i\xE7ek jant"],["zincir","Kar zinciri"]]},{id:"yay",ad:"Yay",im:"\u{1F300}",yok:["tank"],s:[["yuksek","Y\xFCksek yay"],["cift","\xC7ift yay"],["zipzip","Z\u0131pz\u0131p yay"]]},{id:"motor",ad:"Motor",im:"\u{1F525}",yok:["tank"],s:[["guc","G\xFC\xE7l\xFC motor"],["boru","Sekiz borulu motor"],["turbo","\xC7ift turbo"]]},{id:"on",ad:"\xD6n",im:"\u{1F6E1}\uFE0F",yok:[],s:[["koruma","Koruma demiri"],["kurek","Kar k\xFCre\u011Fi"],["boynuz","Dev boynuz"],["dis","K\xF6pek bal\u0131\u011F\u0131 a\u011Fz\u0131"],["kanca","Kancal\u0131 vin\xE7"]]},{id:"egzoz",ad:"Egzoz",im:"\u{1F4A8}",yok:[],s:[["yan","Yan egzoz"],["dik","Upuzun egzoz"],["trompet","Trompet egzoz"]]},{id:"tavan",ad:"Tavan",im:"\u{1F3A9}",yok:[],s:[["bayrak","Yar\u0131\u015F bayra\u011F\u0131"],["yuzgec","K\xF6pek bal\u0131\u011F\u0131 y\xFCzgeci"],["sapka","Parti \u015Fapkas\u0131"],["lamba","Tavan lambalar\u0131"],["kulak","Tav\u015Fan kula\u011F\u0131"],["pervane","Pervane"],["tac","\u015Eampiyon tac\u0131"]]},{id:"arka",ad:"Arka",im:"\u{1F680}",yok:[],s:[["ruzgar","R\xFCzg\xE2rl\u0131k"],["yedek","Yedek teker"],["balon","Balonlar"],["roket","\u0130kiz roket"],["cift","\u0130ki katl\u0131 r\xFCzg\xE2rl\u0131k"],["kanat","Kartal kanad\u0131"]]},{id:"boya",ad:"Boya",im:"\u{1F3A8}",yok:[],s:[["kirmizi","K\u0131rm\u0131z\u0131","#c4473c"],["turuncu","Turuncu","#dd8a3c"],["mavi","Mavi","#4a8fd1"],["turkuaz","Turkuaz","#3fa9a5"],["limon","Limon","#d8c451"],["mor","Mor","#8a6fc0"],["cimen","\xC7imen","#6aa84f"],["pembe","Pembe","#d58aa8"],["gece","Gece mavisi","#3f5c8f"],["seftali","\u015Eeftali","#e0a074"],["gumus","G\xFCm\xFC\u015F","#a9b0b8"],["cikolata","\xC7ikolata","#8a6248"],["altin","Alt\u0131n","#c9a24a"]]},{id:"sus",ad:"S\xFCs",im:"\u2B50",yok:[],s:[["yildiz","Y\u0131ld\u0131zlar"],["simsek","\u015Eim\u015Fek"],["pati","Pati izi"],["dalga","Dalga"],["dama","Yar\u0131\u015F damas\u0131"],["alev","Alev"],["kalp","Kalpler"],["bir","1 numara"],["gezegen","Gezegenler"]]}],Ha=["boya:turkuaz","sus:yildiz","tavan:bayrak","teker:dev"];Va.forEach(function(i){i.id==="boya"&&i.s.forEach(function(e){Ha.indexOf("boya:"+e[0])<0&&Ha.push("boya:"+e[0])})});var ih=["yay:yuksek","motor:guc","on:koruma","arka:ruzgar","boya:limon","sus:simsek","egzoz:yan","tavan:yuzgec","teker:altin","on:kurek","boya:mor","arka:yedek","sus:pati","motor:boru","tavan:sapka","teker:diken","boya:cimen","on:boynuz","arka:balon","sus:dalga","yay:cift","egzoz:dik","boya:pembe","tavan:lamba","sus:dama","arka:roket","teker:cicek","boya:gece","on:dis","tavan:kulak","sus:alev","motor:turbo","boya:seftali","arka:cift","egzoz:trompet","sus:kalp","tavan:pervane","boya:gumus","on:kanca","teker:zincir","sus:bir","boya:cikolata","yay:zipzip","arka:kanat","sus:gezegen","boya:altin","tavan:tac"],Ls={teker:["teker","dev"],yay:["yay","yuksek"],motor:["motor","guc"],demir:["on","koruma"]};function cc(i){var e=i.split(":"),t=Va.filter(function(r){return r.id===e[0]})[0],n=t&&t.s.filter(function(r){return r[0]===e[1]})[0];return n?{yuva:t,id:n[0],ad:n[1],renk:n[2]}:null}function rh(i,e){return e.yok.indexOf(i.tur)<0}function jd(i,e){return!!(i.acik&&i.acik[e])}function sh(i,e){var t=[];return ih.forEach(function(n){t.length<e&&!i.acik[n]&&(i.acik[n]=1,i.yeni[n]=1,t.push(n))}),t}function Qd(i){var e,t,n=!i.acik;if(i.yeni=i.yeni||{},i.acik=i.acik||{},Ha.forEach(function(r){i.acik[r]=1}),!i.mod){i.mod={};for(e in i.parca)for(t in Ls)nh(i,e,t)&&((i.mod[e]=i.mod[e]||{})[Ls[t][0]]=Ls[t][1])}for(e in i.parca)for(t in Ls)i.parca[e][t]&&(i.acik[Ls[t].join(":")]=1);for(e in i.mod)for(t in i.mod[e])i.acik[t+":"+i.mod[e][t]]=1;return n?sh(i,Math.min(6,Math.floor((i.enBolum||1)/2))):[]}function Fr(i){return i.tur!=="araba"||!!i.ezer}function ep(i){var e=[];return i.parca||(i.parca={},i.sahip.forEach(function(t){if(oc(t).id===t&&oc(t).tur==="araba"){var n=i.parca[t]={};eh.forEach(function(r){n[r.id]=1}),e.push(t)}})),e}var ah=54,xr=90;function uc(i,e){for(var t=0;t<i.siralar.length;t++){var n=i.siralar[t];if(e>n[0]-xr&&e<n[1]+xr)return ah*Math.min(1,(e-n[0]+xr)/xr,(n[1]+xr-e)/xr)}return 0}var Ns={bekle:.7,hiz:950,g:700,omur:.95};function tp(i,e,t,n,r,s){if(t.tur==="tank"){var a,o;if(e.topT=Math.max(0,e.topT-r),e.tepme=Math.max(0,e.tepme-r*2.2),n.ates&&!n.dur&&e.topT<=0){var c=Math.cos(e.aci),u=Math.sin(e.aci),l=t.teker+34;e.topT=Ns.bekle,e.tepme=1;var f={x:e.x+125*c-l*u,y:e.y+e.tumsek+125*u+l*c,vx:Ns.hiz*c+e.vx*.8,vy:Ns.hiz*u+(e.yerde?0:e.vy*.5),t:0,px:e.x+30*c};e.mermi.push(f),s("ates",{x:f.x,y:f.y})}for(a=e.mermi.length-1;a>=0;a--){var h=e.mermi[a],d=null;h.t+=r,h.vy-=Ns.g*r;var p=h.px===void 0?h.x:h.px;h.px=void 0,h.x+=h.vx*r,h.y+=h.vy*r;var m=Math.min(p,h.x),x=Math.max(p,h.x);for(o=0;o<i.arabalar.length&&!d;o++){var g=i.arabalar[o];!g.ezik&&x>g.x-8&&m<g.x+g.w+8&&h.y<on.default.zemin(i,g.x+g.w/2)+g.h+46&&(g.ezik=!0,g.t=0,d=1,s("vurus",{x:g.x+g.w/2}))}for(o=0;o<i.hedefler.length&&!d;o++){var y=i.hedefler[o];!y.dev&&x>y.x-42&&m<y.x+42&&h.y<on.default.zemin(i,y.x)+y.h+14&&(y.dev=1,d=1,s("hedef",{x:y.x,tur:y.tur}))}for(o=0;o<i.engeller.length&&!d;o++){var M=i.engeller[o];M.tur==="kutuk"&&!M.dev&&x>M.x-45&&m<M.x+45&&h.y<on.default.zemin(i,M.x)+74&&(M.dev=1,M.degdi=1,d=1,s("hedef",{x:M.x,tur:"varil"}))}!d&&i.boss&&i.boss.acik&&i.boss.can>0&&x>i.boss.x-105&&(d=1,i.boss.vur(1),s("bos",{x:i.boss.x-90})),!d&&h.y<=on.default.zemin(i,h.x)&&(d=1,s("bos",{x:h.x})),(d||h.t>Ns.omur)&&e.mermi.splice(a,1)}for(o=0;o<i.hedefler.length;o++){var _=i.hedefler[o];!_.dev&&Math.abs(e.x-_.x)<Qt+62&&e.y-on.default.zemin(i,_.x)<t.teker+_.h&&(_.dev=e.vx<0?-1:1,s("carp",{x:_.x,tur:_.tur}))}}}function ac(i){return Math.atan2(Math.sin(i),Math.cos(i))}function oh(i){return Object.assign(on.default.kamyonYeni(i),{nitro:1,nitroAcik:!1,nitroBos:!1,fir:0,firDon:!1,firSay:0,superz:!1,kegim:0,mermi:[],topT:0,tepme:0,eskiX:120})}function np(i){return i.altinlar.filter(function(e){return!e.alindi}).length}function lh(i,e,t,n,r,s){var a=t.teker,o=s||function(){},c=i.yer||1e3;function u(Pe){return on.default.zemin(i,Pe)}function l(Pe){return Math.atan2(u(Pe+Qt)-u(Pe-Qt),2*Qt)}if(tp(i,e,t,n,r,o),Zd(i,e,t,r,o),Xd(i,e,t,r,o),e.firDon&&(e.fir+=2*Math.PI/kd*r,e.fir>=2*Math.PI&&(e.yerde||e.firSay++,n.firil&&!e.yerde?e.fir-=2*Math.PI:(e.fir=0,e.firDon=!1))),e.devrik>0){e.nitroAcik=!1,e.devrik-=r;var f=l(e.x);e.aci+=(f-e.aci)*Math.min(1,r*4),e.vx*=1-r*1.5,e.x=Math.max(60,e.x+e.vx*r),e.y=(u(e.x-Qt)+u(e.x+Qt))/2+a,e.devrik<=0&&(e.aci=f,e.yerde=!0,e.vy=0);return}n.nitro||(e.nitroBos=!1);var h=!!n.nitro&&!n.dur&&!e.nitroBos&&(e.nitroAcik?e.nitro>0:e.nitro>=Fi.enAz);h&&!e.nitroAcik&&o("nitro",{}),e.nitroAcik&&!h&&n.nitro&&(e.nitroBos=!0),e.nitroAcik=h,e.nitro=Math.max(0,Math.min(1,e.nitro+(h?-Fi.harca:Fi.dol)*r));var d=t.hiz*(h?Fi.hiz:1),p=t.ivme*(h?Fi.ivme:1),m=e.yerde&&!h&&t.tur!=="tank"&&Kd(i,e.x),x=n.gaz||h&&!n.fren;m&&(d*=Fr(t)?.75:.6);function g(){var Pe=Math.abs(e.vx)-d;Pe>0&&(e.vx-=Math.sign(e.vx)*Math.min(Pe,(600+p)*r))}if(e.yerde){var y=l(e.x);if(n.gosteri&&!e.ziplaKilit&&!n.dur){e.ziplaKilit=!0,e.elle=!0,e.yerde=!1,e.superz=h&&e.nitro>=Fi.zipla,e.superz&&(e.nitro-=Fi.zipla),e.vy=Math.min(Ku,e.superz?Math.max($u,e.vy+$u*.4):Math.max(Ju,e.vy+Ju*.6)*(t.zip||1)),e.havaT=0,e.donus=0,e.av=0,e.firSay=0,e.x=Math.max(60,e.x+e.vx*r),e.y=Math.max(e.y,(u(e.x-Qt)+u(e.x+Qt))/2+a)+2,o("zipla",{superz:e.superz});return}for(var M=0;M<(i.yaylar||[]).length;M++){var _=i.yaylar[M];if(e.x>=_&&e.x<_+90&&Math.abs(e.vx)>80){e.yerde=!1,e.elle=!1,e.superz=!1,e.vy=620,e.havaT=0,e.donus=0,e.av=0,e.firSay=0,e.y+=2,e.x+=e.vx*r,o("yay",{x:_,i:M});return}}n.gosteri||(e.ziplaKilit=!1),n.dur?e.vx-=Math.sign(e.vx)*Math.min(Math.abs(e.vx),900*r):x?e.vx+=(e.vx<0?1100:p)*r:n.fren?e.vx-=(e.vx>0?1100:p)*r:e.vx-=Math.sign(e.vx)*Math.min(Math.abs(e.vx),140*r),e.vx-=c*Math.sin(y)*.33*r,g();var T=e.y;e.x+=e.vx*r,e.x<60&&(e.x=60,e.vx=0);var b=(u(e.x-Qt)+u(e.x+Qt))/2+a,v=(b-T)/r;v<e.vy-c*r*1.05&&e.vy>40?(e.yerde=!1,e.elle=!1,e.superz=!1,e.vy=Math.min(e.vy,Ku)-c*r,e.y=Math.max(b,T+e.vy*r),e.havaT=0,e.donus=0,e.av=0,e.firSay=0):(e.vy=v,e.y=b,e.aci+=(l(e.x)-e.aci)*Math.min(1,r*12))}else{if(e.havaT+=r,h&&(e.vx+=(n.fren&&!n.gaz&&!n.gosteri?-1:1)*t.ivme*.7*r),g(),e.vy-=c*r,e.x+=e.vx*r,e.y+=e.vy*r,e.x<60&&(e.x=60,e.vx=0),n.gosteri&&e.havaT>.08)e.av+=(n.fren?-1:1)*t.donus*r*4;else{var A=ac(-e.aci-.15);e.av+=(A*3.2-e.av)*Math.min(1,r*4)}e.av=Math.max(-t.donus,Math.min(t.donus,e.av)),e.aci+=e.av*r,e.donus+=e.av*r,n.firil&&!e.firDon&&!e.firKilit&&e.havaT>.05&&(e.firDon=!0,e.fir=0,e.firKilit=!0);var L=(u(e.x-Qt)+u(e.x+Qt))/2+a;if(e.y<=L){var R=ac(e.aci-l(e.x)),U=Math.floor((Math.abs(e.donus)+.9)/(2*Math.PI)),B=e.firSay+(e.firDon&&e.fir>Math.PI?1:0),te={takla:U,on:e.donus<0,firil:B,superz:e.superz,hava:e.elle?0:e.havaT,temiz:Math.abs(R)<.35};e.yayV=Math.min(260,-e.vy*.35),e.y=L,e.yerde=!0,e.vy=0,e.firSay=0,e.superz=!1,Math.abs(R)<1.05?(e.aci-=R*.5,o("inis",te)):(e.devrik=.9,e.vx*=.6,o("devrildi",te)),e.aci=ac(e.aci),e.donus=0,e.av=0}}n.firil||(e.firKilit=!1),e.yayV+=(-e.yay*90-e.yayV*9)*r,e.yay+=e.yayV*r;var I=Fr(t),Y=e.yerde?0:Math.max(0,e.y-a-(u(e.x-Qt)+u(e.x+Qt))/2),q=0,G=0,oe;if(I?oe=Math.max(on.default.arabaYuk(i,e.x-Qt),on.default.arabaYuk(i,e.x+Qt)):(q=uc(i,e.x-Qt),G=uc(i,e.x+Qt),oe=Math.max(0,(q+G)/2-Y)),e.tumsek+=(oe-e.tumsek)*Math.min(1,r*18),e.kegim+=((e.yerde?Math.atan2(G-q,2*Qt):0)-e.kegim)*Math.min(1,r*16),t.tur==="araba")for(var W=0;W<(i.isaret||[]).length;W++){var ie=i.isaret[W];ie.tur==="duz"&&!ie.gecti&&e.eskiX<ie.x&&e.x>=ie.x&&e.vx>t.hiz*.93&&(ie.gecti=1,o("surat",{x:ie.x}))}for(var he=0;he<i.arabalar.length;he++){var xe=i.arabalar[he],Ne=xe.x+xe.w/2;if(!I){!xe.gecti&&(e.eskiX-Ne)*(e.x-Ne)<=0&&e.eskiX!==e.x&&Y>ah*.6&&(xe.gecti=!0,o("atla",{araba:xe}));continue}!xe.ezik&&e.x+Qt+a*.6>xe.x+6&&e.x-Qt<xe.x+xe.w&&e.y-u(xe.x+xe.w/2)<a+xe.h+20&&(xe.ezik=!0,xe.t=0,o("ezme",{araba:xe})),xe.ezik&&xe.t<1&&(xe.t=Math.min(1,xe.t+r*2.2))}for(var ae=0;ae<i.altinlar.length;ae++){var Te=i.altinlar[ae];if(!Te.alindi){var Oe=Te.x-e.x,Qe=Te.y-(e.y+20);Oe*Oe+Qe*Qe<Zu*Zu*(i.yer?1.5:1)&&(Te.alindi=!0,e.nitro=Math.min(1,e.nitro+Fi.altin),o("altin",{altin:Te}))}}e.eskiX=e.x}var ip=["r a z b a t r a d a","r z a c a b t n a z d a","z r a w b a e s d a t c a","r a n a y w c z a d t a y s b a","z a b w a s c a d a n t a r a","r a d z e a n w y a b s a d t c a","z c a d m a w s a n b a t e d a z a","r a n w e a d s m a c b a z d y a n a","z a d c y a s w n a e d b a t s a d a","r a d n e a w s a m d c a z b a y n t a d a","r h a d y a e n w a b h s a m d a t c a","z e c a h d a y s w a n m b a e t d a z a","r a e h n a w d y a e h s a c m b a d a n a","z y a d e a c h s w a n y a m d b e a t s a","r a h d n e a w y s a d m c a h z b a e a","e r a y d h a n w e a s m b h a d y a t c e a","z h c a e d a y w s a h n m b a e d t a y z a","r e a h n y a w d m a e s h a c b y a d e n a","z a h d e c y a s h w n a e m d b a h y t s a d a","r e a h d y n a e w s h a m d c a y z e b a h n a"];function rp(i){i=Math.max(1,Math.min(ju,i));var e=on.default.rng(4211+i*6007),t=400,n=0,r=[[-400,0],[0,0],[400,0]],s=[],a=[],o=[],c=[],u=[{x:525,tur:"tahta",h:112}],l=[],f=[],h=[],d=null,p=Ga[(i-1)%Ga.length].yer;function m(G,oe){t+=G,n+=oe,r.push([t,n])}function x(G,oe){G-u[u.length-1].x<150||u.push({x:G,tur:oe,h:oe==="varil"?92:112})}function g(G,oe){c.push([G,G+oe*86-6]);for(var W=0;W<oe;W++)s.push({x:G+W*86,w:80,h:34,ezik:!1,t:0,renk:Math.floor(e()*6)})}function y(G,oe,W,ie,he,xe){m(xe==="nitro"?420:240,0),m(G,oe),o.push({tur:xe,x:t}),m(30,-10),m(W,-oe+ie*.2),m(he,-ie),m(120,0)}var M={r:function(){y(150,75+e()*30,70,70+e()*25,300,"rampa")},b:function(){y(210,145+e()*30,70,130+e()*40,460,"rampa")},n:function(){y(230,160+e()*20,80,150+e()*40,640,"nitro")},d:function(){var G=235+e()*35;m(320,0),m(320,G),o.push({tur:"rampa",x:t}),m(30,-10),m(110,-G+70),g(t+20,4),m(374,0),m(560,-190-e()*40),m(160,0)},c:function(){y(170,95,60,40,200,"rampa"),y(190,125+e()*20,70,120,420,"rampa")},t:function(){for(var G=0;G<3;G++){var oe=45+e()*60;m(180+e()*70,oe),m(180+e()*70,-oe)}m(100,0)},w:function(){for(var G=0;G<5;G++)m(130,34),m(130,-34);m(80,0)},a:function(){var G=3+Math.floor(e()*3);m(100,0),g(t+20,G),m(G*86+80,0),x(t+70,G%2?"varil":"tahta")},z:function(){m(200,0),o.push({tur:"duz",x:t}),x(t-70,"varil"),m(440,0)},s:function(){m(380,0),o.push({tur:"super",x:t}),x(t+880,"varil"),x(t+1070,"tahta"),m(1150,0)},e:function(){l.push({tur:"kutuk",x:t+420}),m(860,0)},y:function(){m(380,0),o.push({tur:"yay",x:t}),f.push(t),m(1150,0)},m:function(){m(140,0),h.push([t,t+440]),m(900,0)},h:function(){l.push({tur:"top",x:t+430,faz:l.length*.37%1}),m(860,0)}};if(ip[i-1].split(" ").forEach(function(G){M[G](),n>260&&m(420,-170),n<-260&&m(520,170)}),m(300,0),lc[i]){var _=lc[i],T=t;m(2500,0),d={ad:_.ad,tur:_.tur,can:_.can,tamCan:_.can,ara:_.ara,hiz:_.hiz,basla:T+350,x:T+1800,sayac:2.5,sure:0,durgun:0,ok:-1,soz:0,sek:0,bekle:0,vurT:0,yikT:0,atla:0,acik:!1,lastik:[],top:[],dugme:[{x:T+780,hazir:!0},{x:T+1240,hazir:!0}]}}var b=t;m(1400,0);var v={no:i,pts:r,bitis:b,arabalar:s,altinlar:a,isaret:o,siralar:c,hedefler:u,engeller:l,yaylar:f,camur:h,boss:d,yer:p,tema:(i-1)%Ga.length,muzik:1e3+i*31},A={hiz:520,ivme:620,donus:7,teker:31},L=oh(A),R=[],U=0,B=1/120,te={pts:r,arabalar:[],altinlar:[],siralar:[],hedefler:[],yaylar:f,yer:p};L.y=on.default.zemin(v,L.x)+A.teker;for(var I=0;I<14400&&L.x<b;I++){for(;U<o.length&&o[U].x<L.x-40;)U++;var Y=o[U],q={gaz:!0,nitro:!1,gosteri:!1};Y&&Y.tur==="nitro"&&(q.nitro=Y.x-L.x<620),Y&&Y.tur==="super"&&(q.nitro=Y.x-L.x<60,q.gosteri=L.x>=Y.x),L.nitro=Math.max(L.nitro,.6),lh(te,L,A,q,B),R.push([L.x,L.y+20,L.yerde,L.vx])}return o.forEach(function(G){if(G.tur==="duz"){for(var oe=0;oe<6;oe++)a.push({x:G.x+oe*75,y:on.default.zemin(v,G.x+oe*75)+52,alindi:!1});return}for(var W=0;W<R.length&&(R[W][0]<G.x-70||R[W][2]);)W++;if(!(W>=R.length||R[W][0]>G.x+140)){for(var ie=W;ie<R.length&&!R[ie][2];)ie++;var he=G.tur==="super"?5:Math.max(4,Math.min(8,Math.round((ie-W)*B*6))),xe=G.tur==="super"?.25:.12,Ne=G.tur==="super"?.75:.7;G.v=R[W][3];for(var ae=0;ae<he;ae++){var Te=R[W+Math.floor((ie-W)*(xe+(Ne-xe)*ae/(he-1)))];a.push({x:Te[0],y:Te[1],alindi:!1})}}}),v}function sp(i,e){var t=on.default.birlestir(i,e);return t.tam=Object.assign({},i&&i.tam,e&&e.tam),(i&&i.parca||e&&e.parca)&&(t.parca={},[i,e].forEach(function(n){if(n&&n.parca)for(var r in n.parca)t.parca[r]=Object.assign({},t.parca[r],n.parca[r])})),t.gorev=Object.assign({},i&&i.gorev,e&&e.gorev),t.kupa=Object.assign({},i&&i.kupa,e&&e.kupa),t.surum=Math.max(i&&i.surum||0,e&&e.surum||0),(i&&i.acik||e&&e.acik)&&(t.acik=Object.assign({},i&&i.acik,e&&e.acik)),(i&&i.mod||e&&e.mod)&&(t.mod=Object.assign({},e&&e.mod,i&&i.mod)),t.yeni=i&&i.yeni||e&&e.yeni||{},t.cikan=i&&i.cikan||e&&e.cikan||{},t}var it=Object.assign({},on.default,{ODUL:Bd,ARACLAR:Od,TEMALAR:Ga,YENI:Gd,gorev:Wd,BOSSLAR:lc,topY:Qu,HAZIR:zd,BOLUM_SAYISI:ju,NITRO:Fi,arac:oc,kamyonYeni:oh,adim:lh,bolumUret:rp,birlestir:sp,PARCA:eh,YUVA:Va,MOD_BAS:Ha,MOD_SIRA:ih,modBul:cc,modUyar:rh,modAcik:jd,modAc:sh,modHazirla:Qd,fiyat:Jd,donat:$d,ezebilir:Fr,parcaVar:th,parcaTakili:nh,eskiyeHediye:ep,kopruYuk:uc,KOPRU_EGIM:xr,altinEksik:np});var Vh=0,Kc=1,Wh=2;var Ar=1,Xh=2,Ms=3,ur=0,Pn=1,ci=2,wr=0,Ss=1,Jc=2,$c=3,jc=4,Yh=5;var Rr=100,qh=101,Zh=102,Kh=103,Jh=104,$h=200,jh=201,Qh=202,ef=203,Qc=204,eu=205,tf=206,nf=207,rf=208,sf=209,af=210,of=211,lf=212,cf=213,uf=214,yo=0,vo=1,Mo=2,ns=3,So=4,bo=5,Eo=6,To=7,tl=0,hf=1,ff=2,Di=0,tu=1,nu=2,iu=3,ba=4,ru=5,su=6,au=7;var ou=300,Cr=301,bs=302,nl=303,il=304,is=1e3,Ei=1001,Ao=1002,Sn=1003,df=1004;var Ea=1005;var zn=1006,rl=1007;var qi=1008;var Yn=1009,lu=1010,cu=1011,Es=1012,sl=1013,vi=1014,ui=1015,Mi=1016,al=1017,ol=1018,Ir=1020,uu=35902,hu=35899,fu=1021,du=1022,Si=1023,Wi=1026,Zi=1027,ll=1028,cl=1029,hr=1030,ul=1031;var hl=1033,Ta=33776,Aa=33777,wa=33778,Ra=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,_l=37496,yl=37488,vl=37489,Ca=37490,Ml=37491,Sl=37808,bl=37809,El=37810,Tl=37811,Al=37812,wl=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Dl=37818,Ll=37819,Nl=37820,Ul=37821,Fl=36492,kl=36494,Bl=36495,Ol=36283,zl=36284,Ia=36285,Gl=36286;var Zs=2300,wo=2301,xo=2302,kc=2303,Bc=2400,Oc=2401,zc=2402;var pf=3200;var Pa=0,mf=1,Ki="",Fn="srgb",Ks="srgb-linear",Js="linear",zt="srgb";var _o=7680;var gf=519,xf=512,_f=513,yf=514,pu=515,vf=516,Mf=517,mu=518,gu=519,xu=35044;var _u="300 es",si=2e3,rs=2001;function ap(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=$s("canvas");return i.style.display="block",i}var ch={},ss=null;function js(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function bf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=bf(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=bf(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xs(...i){let e=i.join(" ");e in ch||(ch[e]=!0,ut(...i))}function Ef(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Tf={[yo]:yo,[Mo]:Eo,[So]:So,[ns]:bo,[vo]:vo,[Eo]:Mo,[To]:To,[bo]:ns},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hc=Math.PI/180,Ro=180/Math.PI;function fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function lp(i,e){return(i%e+e)%e}function fc(i,e,t){return(1-t)*i+t*e}function Af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(i,e){if(e.constructor===Float32Array)return i;let t=Hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rf(i,e){if(e.constructor===Float32Array)return i;let t=Hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Eu=class Eu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eu.prototype.isVector2=!0;var Ee=Eu,ai=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],u=n[r+1],l=n[r+2],f=n[r+3],h=s[a+0],d=s[a+1],p=s[a+2],m=s[a+3];if(f!==m||c!==h||u!==d||l!==p){let x=c*h+u*d+l*p+f*m;x<0&&(h=-h,d=-d,p=-p,m=-m,x=-x);let g=1-o;if(x<.9995){let y=Math.acos(x),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,c=c*g+h*o,u=u*g+d*o,l=l*g+p*o,f=f*g+m*o}else{c=c*g+h*o,u=u*g+d*o,l=l*g+p*o,f=f*g+m*o;let y=1/Math.sqrt(c*c+u*u+l*l+f*f);c*=y,u*=y,l*=y,f*=y}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],u=n[r+2],l=n[r+3],f=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+l*f+c*d-u*h,e[t+1]=c*p+l*h+u*f-o*d,e[t+2]=u*p+l*d+o*h-c*f,e[t+3]=l*p-o*f-c*h-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(n/2),l=o(r/2),f=o(s/2),h=c(n/2),d=c(r/2),p=c(s/2);switch(a){case"XYZ":this._x=h*l*f+u*d*p,this._y=u*d*f-h*l*p,this._z=u*l*p+h*d*f,this._w=u*l*f-h*d*p;break;case"YXZ":this._x=h*l*f+u*d*p,this._y=u*d*f-h*l*p,this._z=u*l*p-h*d*f,this._w=u*l*f+h*d*p;break;case"ZXY":this._x=h*l*f-u*d*p,this._y=u*d*f+h*l*p,this._z=u*l*p+h*d*f,this._w=u*l*f-h*d*p;break;case"ZYX":this._x=h*l*f-u*d*p,this._y=u*d*f+h*l*p,this._z=u*l*p-h*d*f,this._w=u*l*f+h*d*p;break;case"YZX":this._x=h*l*f+u*d*p,this._y=u*d*f+h*l*p,this._z=u*l*p-h*d*f,this._w=u*l*f-h*d*p;break;case"XZY":this._x=h*l*f-u*d*p,this._y=u*d*f-h*l*p,this._z=u*l*p+h*d*f,this._w=u*l*f+h*d*p;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],u=t[2],l=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-c)*d,this._y=(s-u)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(l-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+u)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-u)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+u)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,u=t._z,l=t._w;return this._x=n*l+a*o+r*u-s*c,this._y=r*l+a*c+s*o-n*u,this._z=s*l+a*u+n*c-r*o,this._w=a*l-n*o-r*c-s*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let u=Math.acos(o),l=Math.sin(u);c=Math.sin(c*u)/l,t=Math.sin(t*u)/l,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tu=class Tu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*r-o*n),l=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+c*u+a*f-o*l,this.y=n+c*l+o*u-s*f,this.z=r+c*f+s*l-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tu.prototype.isVector3=!0;var z=Tu,dc=new z,uh=new ai,Au=class Au{constructor(e,t,n,r,s,a,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,u)}set(e,t,n,r,s,a,o,c,u){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=s,l[5]=c,l[6]=n,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],l=n[4],f=n[7],h=n[2],d=n[5],p=n[8],m=r[0],x=r[3],g=r[6],y=r[1],M=r[4],_=r[7],T=r[2],b=r[5],v=r[8];return s[0]=a*m+o*y+c*T,s[3]=a*x+o*M+c*b,s[6]=a*g+o*_+c*v,s[1]=u*m+l*y+f*T,s[4]=u*x+l*M+f*b,s[7]=u*g+l*_+f*v,s[2]=h*m+d*y+p*T,s[5]=h*x+d*M+p*b,s[8]=h*g+d*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8];return t*a*l-t*o*u-n*s*l+n*o*c+r*s*u-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8],f=l*a-o*u,h=o*c-l*s,d=u*s-a*c,p=t*f+n*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(r*u-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=h*m,e[4]=(l*t-r*c)*m,e[5]=(r*s-o*t)*m,e[6]=d*m,e[7]=(n*c-u*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*a+u*o)+a+e,-r*u,r*c,-r*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(e,t)),this}rotate(e){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Au.prototype.isMatrix3=!0;var gt=Au,pc=new gt,hh=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===zt&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(r.r=ts(r.r),r.g=ts(r.g),r.b=ts(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ki?Js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:e,whitePoint:n,transfer:Js,toXYZ:hh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:hh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var Pt=cp();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kr,Co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=$s("canvas")),kr.width=e.width,kr.height=e.height;let r=kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},up=0,as=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(mc(r[a].image)):s.push(mc(r[a]))}else s=mc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var hp=0,gc=new z,Gn=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,r=Ei,s=zn,a=qi,o=Si,c=Yn,u=i.DEFAULT_ANISOTROPY,l=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=fr(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=ou;Gn.DEFAULT_ANISOTROPY=1;var wu=class wu{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,u=c[0],l=c[4],f=c[8],h=c[1],d=c[5],p=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(l-h)<.01&&Math.abs(f-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+h)<.1&&Math.abs(f+m)<.1&&Math.abs(p+x)<.1&&Math.abs(u+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(u+1)/2,_=(d+1)/2,T=(g+1)/2,b=(l+h)/4,v=(f+m)/4,A=(p+x)/4;return M>_&&M>T?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=v/n):_>T?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=b/r,s=A/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=v/s,r=A/s),this.set(n,r,s,t),this}let y=Math.sqrt((x-p)*(x-p)+(f-m)*(f-m)+(h-l)*(h-l));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(f-m)/y,this.z=(h-l)/y,this.w=Math.acos((u+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wu.prototype.isVector4=!0;var en=wu,Io=class extends Ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Gn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new as(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qs=class extends Gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends Gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var el=class el{constructor(e,t,n,r,s,a,o,c,u,l,f,h,d,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,u,l,f,h,d,p,m,x)}set(e,t,n,r,s,a,o,c,u,l,f,h,d,p,m,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=u,g[6]=l,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Br.setFromMatrixColumn(e,0).length(),s=1/Br.setFromMatrixColumn(e,1).length(),a=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),u=Math.sin(r),l=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*l,d=a*f,p=o*l,m=o*f;t[0]=c*l,t[4]=-c*f,t[8]=u,t[1]=d+p*u,t[5]=h-m*u,t[9]=-o*c,t[2]=m-h*u,t[6]=p+d*u,t[10]=a*c}else if(e.order==="YXZ"){let h=c*l,d=c*f,p=u*l,m=u*f;t[0]=h+m*o,t[4]=p*o-d,t[8]=a*u,t[1]=a*f,t[5]=a*l,t[9]=-o,t[2]=d*o-p,t[6]=m+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*l,d=c*f,p=u*l,m=u*f;t[0]=h-m*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*l,t[9]=m-h*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*l,d=a*f,p=o*l,m=o*f;t[0]=c*l,t[4]=p*u-d,t[8]=h*u+m,t[1]=c*f,t[5]=m*u+h,t[9]=d*u-p,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*u,p=o*c,m=o*u;t[0]=c*l,t[4]=m-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*l,t[9]=-o*l,t[2]=-u*l,t[6]=d*f+p,t[10]=h-m*f}else if(e.order==="XZY"){let h=a*c,d=a*u,p=o*c,m=o*u;t[0]=c*l,t[4]=-f,t[8]=u*l,t[1]=h*f+m,t[5]=a*l,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*l,t[10]=m*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fp,e,dp)}lookAt(e,t,n){let r=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ji.crossVectors(n,Jn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ji.crossVectors(n,Jn)),Ji.normalize(),Wa.crossVectors(Jn,Ji),r[0]=Ji.x,r[4]=Wa.x,r[8]=Jn.x,r[1]=Ji.y,r[5]=Wa.y,r[9]=Jn.y,r[2]=Ji.z,r[6]=Wa.z,r[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],l=n[1],f=n[5],h=n[9],d=n[13],p=n[2],m=n[6],x=n[10],g=n[14],y=n[3],M=n[7],_=n[11],T=n[15],b=r[0],v=r[4],A=r[8],L=r[12],R=r[1],U=r[5],B=r[9],te=r[13],I=r[2],Y=r[6],q=r[10],G=r[14],oe=r[3],W=r[7],ie=r[11],he=r[15];return s[0]=a*b+o*R+c*I+u*oe,s[4]=a*v+o*U+c*Y+u*W,s[8]=a*A+o*B+c*q+u*ie,s[12]=a*L+o*te+c*G+u*he,s[1]=l*b+f*R+h*I+d*oe,s[5]=l*v+f*U+h*Y+d*W,s[9]=l*A+f*B+h*q+d*ie,s[13]=l*L+f*te+h*G+d*he,s[2]=p*b+m*R+x*I+g*oe,s[6]=p*v+m*U+x*Y+g*W,s[10]=p*A+m*B+x*q+g*ie,s[14]=p*L+m*te+x*G+g*he,s[3]=y*b+M*R+_*I+T*oe,s[7]=y*v+M*U+_*Y+T*W,s[11]=y*A+M*B+_*q+T*ie,s[15]=y*L+M*te+_*G+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],u=e[13],l=e[2],f=e[6],h=e[10],d=e[14],p=e[3],m=e[7],x=e[11],g=e[15],y=c*d-u*h,M=o*d-u*f,_=o*h-c*f,T=a*d-u*l,b=a*h-c*l,v=a*f-o*l;return t*(m*y-x*M+g*_)-n*(p*y-x*T+g*b)+r*(p*M-m*T+g*v)-s*(p*_-m*b+x*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],u=e[6],l=e[10];return t*(a*l-o*u)-n*(s*l-o*c)+r*(s*u-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8],f=e[9],h=e[10],d=e[11],p=e[12],m=e[13],x=e[14],g=e[15],y=t*o-n*a,M=t*c-r*a,_=t*u-s*a,T=n*c-r*o,b=n*u-s*o,v=r*u-s*c,A=l*m-f*p,L=l*x-h*p,R=l*g-d*p,U=f*x-h*m,B=f*g-d*m,te=h*g-d*x,I=y*te-M*B+_*U+T*R-b*L+v*A;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/I;return e[0]=(o*te-c*B+u*U)*Y,e[1]=(r*B-n*te-s*U)*Y,e[2]=(m*v-x*b+g*T)*Y,e[3]=(h*b-f*v-d*T)*Y,e[4]=(c*R-a*te-u*L)*Y,e[5]=(t*te-r*R+s*L)*Y,e[6]=(x*_-p*v-g*M)*Y,e[7]=(l*v-h*_+d*M)*Y,e[8]=(a*B-o*R+u*A)*Y,e[9]=(n*R-t*B-s*A)*Y,e[10]=(p*b-m*_+g*y)*Y,e[11]=(f*_-l*b-d*y)*Y,e[12]=(o*L-a*U-c*A)*Y,e[13]=(t*U-n*L+r*A)*Y,e[14]=(m*M-p*T-x*y)*Y,e[15]=(l*T-f*M+h*y)*Y,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,u=s*a,l=s*o;return this.set(u*a+n,u*o-r*c,u*c+r*o,0,u*o+r*c,l*o+n,l*c-r*a,0,u*c-r*o,l*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,u=s+s,l=a+a,f=o+o,h=s*u,d=s*l,p=s*f,m=a*l,x=a*f,g=o*f,y=c*u,M=c*l,_=c*f,T=n.x,b=n.y,v=n.z;return r[0]=(1-(m+g))*T,r[1]=(d+_)*T,r[2]=(p-M)*T,r[3]=0,r[4]=(d-_)*b,r[5]=(1-(h+g))*b,r[6]=(x+y)*b,r[7]=0,r[8]=(p+M)*v,r[9]=(x-y)*v,r[10]=(1-(h+m))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Br.set(r[0],r[1],r[2]).length(),o=Br.set(r[4],r[5],r[6]).length(),c=Br.set(r[8],r[9],r[10]).length();s<0&&(a=-a),mi.copy(this);let u=1/a,l=1/o,f=1/c;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=l,mi.elements[5]*=l,mi.elements[6]*=l,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=si,c=!1){let u=this.elements,l=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),p,m;if(c)p=s/(a-s),m=a*s/(a-s);else if(o===si)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===rs)p=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=si,c=!1){let u=this.elements,l=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),p,m;if(c)p=1/(a-s),m=a/(a-s);else if(o===si)p=-2/(a-s),m=-(a+s)/(a-s);else if(o===rs)p=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};el.prototype.isMatrix4=!0;var Bt=el,Br=new z,mi=new Bt,fp=new z(0,0,0),dp=new z(1,1,1),Ji=new z,Wa=new z,Jn=new z,dh=new Bt,ph=new ai,oi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],u=r[5],l=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pp=0,mh=new z,Or=new ai,ki=new Bt,Xa=new z,Us=new z,mp=new z,gp=new ai,gh=new z(1,0,0),xh=new z(0,1,0),_h=new z(0,0,1),yh={type:"added"},xp={type:"removed"},zr={type:"childadded",child:null},xc={type:"childremoved",child:null},ln=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new oi,n=new ai,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new gt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(xh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(xh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Us,Xa,this.up):ki.lookAt(Xa,Us,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(ki),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yh),zr.child=e,this.dispatchEvent(zr),zr.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xp),xc.child=e,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yh),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let f=c[u];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),u=a(e.textures),l=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let c=[];for(let u in o){let l=o[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new z(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,n),g=this._getHandJoint(u,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let l=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],h=l.position.distanceTo(f.position),d=.02,p=.005;u.inputState.pinching&&h>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function _c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Pt.workingColorSpace){if(e=lp(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=_c(a,s,e+1/3),this.g=_c(a,s,e),this.b=_c(a,s,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fn){function n(s){s!==void 0&&parseFloat(s)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let n=Cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return Pt.workingToColorSpace(Un.copy(this),e),Math.round(wt(Un.r*255,0,255))*65536+Math.round(wt(Un.g*255,0,255))*256+Math.round(wt(Un.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Un.copy(this),t);let n=Un.r,r=Un.g,s=Un.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,u,l=(o+a)/2;if(o===a)c=0,u=0;else{let f=a-o;switch(u=l<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Fn){Pt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,r=Un.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ya);let n=fc($i.h,Ya.h,t),r=fc($i.s,Ya.s,t),s=fc($i.l,Ya.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new ht;ht.NAMES=Cf;var ls=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new z,Bi=new z,yc=new z,Oi=new z,Gr=new z,Hr=new z,vh=new z,vc=new z,Mc=new z,Sc=new z,bc=new en,Ec=new en,Tc=new en,Hi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gi.subVectors(e,t),r.cross(gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gi.subVectors(r,t),Bi.subVectors(n,t),yc.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Bi),c=gi.dot(yc),u=Bi.dot(Bi),l=Bi.dot(yc),f=a*u-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(u*c-o*l)*h,p=(a*l-o*c)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Oi.x),c.addScaledVector(a,Oi.y),c.addScaledVector(o,Oi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return bc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),bc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bc,s.x),a.addScaledVector(Ec,s.y),a.addScaledVector(Tc,s.z),a}static isFrontFacing(e,t,n,r){return gi.subVectors(n,t),Bi.subVectors(e,t),gi.cross(Bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),gi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Gr.subVectors(r,n),Hr.subVectors(s,n),vc.subVectors(e,n);let c=Gr.dot(vc),u=Hr.dot(vc);if(c<=0&&u<=0)return t.copy(n);Mc.subVectors(e,r);let l=Gr.dot(Mc),f=Hr.dot(Mc);if(l>=0&&f<=l)return t.copy(r);let h=c*f-l*u;if(h<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),t.copy(n).addScaledVector(Gr,a);Sc.subVectors(e,s);let d=Gr.dot(Sc),p=Hr.dot(Sc);if(p>=0&&d<=p)return t.copy(s);let m=d*u-c*p;if(m<=0&&u>=0&&p<=0)return o=u/(u-p),t.copy(n).addScaledVector(Hr,o);let x=l*p-d*f;if(x<=0&&f-l>=0&&d-p>=0)return vh.subVectors(s,r),o=(f-l)/(f-l+(d-p)),t.copy(r).addScaledVector(vh,o);let g=1/(x+m+h);return a=m*g,o=h*g,t.copy(n).addScaledVector(Gr,a).addScaledVector(Hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(s,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Za.subVectors(this.max,Fs),Vr.subVectors(e.a,Fs),Wr.subVectors(e.b,Fs),Xr.subVectors(e.c,Fs),ji.subVectors(Wr,Vr),Qi.subVectors(Xr,Wr),_r.subVectors(Vr,Xr);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-_r.z,_r.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,_r.z,0,-_r.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-_r.y,_r.x,0];return!Ac(t,Vr,Wr,Xr,Za)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,Vr,Wr,Xr,Za))?!1:(Ka.crossVectors(ji,Qi),t=[Ka.x,Ka.y,Ka.z],Ac(t,Vr,Wr,Xr,Za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new z,new z,new z,new z,new z,new z,new z,new z],xi=new z,qa=new wi,Vr=new z,Wr=new z,Xr=new z,ji=new z,Qi=new z,_r=new z,Fs=new z,Za=new z,Ka=new z,yr=new z;function Ac(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){yr.fromArray(i,s);let o=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),c=e.dot(yr),u=t.dot(yr),l=n.dot(yr);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}var fn=new z,Ja=new Ee,yp=0,In=class extends Ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?Hl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rf(e,this.array)}};var ta=class extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var na=class extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}},vp=new wi,ks=new z,wc=new z,Ri=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ks,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(wc)),this.expandByPoint(ks.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mp=0,ri=new Bt,Rc=new ln,Yr=new z,$n=new wi,Bs=new wi,Mn=new z,rn=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ap(e)?na:ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new gt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];$n.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors($n.min,Bs.min),$n.expandByPoint(Mn),Mn.addVectors($n.max,Bs.max),$n.expandByPoint(Mn)):($n.expandByPoint(Bs.min),$n.expandByPoint(Bs.max))}$n.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Mn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Mn.fromBufferAttribute(o,u),c&&(Yr.fromBufferAttribute(e,u),Mn.add(Yr)),r=Math.max(r,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],u=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new z,c[L]=new z;let l=new z,f=new z,h=new z,d=new Ee,p=new Ee,m=new Ee,x=new z,g=new z;function y(L,R,U){u[L]=u[R]=u[U]=1,l.fromBufferAttribute(n,L),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,U),d.fromBufferAttribute(s,L),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,U),f.sub(l),h.sub(l),p.sub(d),m.sub(d);let B=1/(p.x*m.y-m.x*p.y);isFinite(B)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(B),o[L].add(x),o[R].add(x),o[U].add(x),c[L].add(g),c[R].add(g),c[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,R=M.length;L<R;++L){let U=M[L],B=U.start,te=U.count;for(let I=B,Y=B+te;I<Y;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new z,T=new z,b=new z,v=new z;function A(L){b.fromBufferAttribute(r,L),v.copy(b);let R=o[L];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),T.crossVectors(v,R);let B=T.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,B)}for(let L=0,R=n.count;L<R;++L)u[L]&&A(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new z,s=new z,a=new z,o=new z,c=new z,u=new z,l=new z,f=new z;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),m=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),l.subVectors(a,s),f.subVectors(r,s),l.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),u.fromBufferAttribute(n,x),o.add(l),c.add(l),u.add(l),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),l.subVectors(a,s),f.subVectors(r,s),l.cross(f),n.setXYZ(h+0,l.x,l.y,l.z),n.setXYZ(h+1,l.x,l.y,l.z),n.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,c){let u=o.array,l=o.itemSize,f=o.normalized,h=new u.constructor(c.length*l),d=0,p=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?d=c[m]*o.data.stride+o.offset:d=c[m]*l;for(let g=0;g<l;g++)h[p++]=u[d++]}return new In(h,l,f)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],u=e(c,n);t.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let c=[],u=s[o];for(let l=0,f=u.length;l<f;l++){let h=u[l],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let f=0,h=u.length;f<h;f++){let d=u[f];l.push(d.toJSON(e.data))}l.length>0&&(r[c]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let u in r){let l=r[u];this.setAttribute(u,l.clone(t))}let s=e.morphAttributes;for(let u in s){let l=[],f=s[u];for(let h=0,d=f.length;h<d;h++)l.push(f[h].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,l=a.length;u<l;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ia=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var On=new z,cs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Hl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){js("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new In(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){js("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rf(e,this.data.array)}},Cc=new z,Sp=new z,bp=new gt,_i=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cc.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bp.getNormalMatrix(e),r=this.coplanarPoint(Cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ep=0,Ci=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Ss,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=eu,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},us=class extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Os=new z,Zr=new z,Kr=new z,Jr=new Ee,zs=new Ee,If=new Bt,$a=new z,Gs=new z,ja=new z,Sh=new Ee,Ic=new Ee,bh=new Ee,ra=class extends ln{constructor(e=new us){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new rn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ia(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new cs(n,3,0,!1)),qr.setAttribute("uv",new cs(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),If.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Kr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;Qa($a.set(-.5,-.5,0),Kr,a,Zr,r,s),Qa(Gs.set(.5,-.5,0),Kr,a,Zr,r,s),Qa(ja.set(.5,.5,0),Kr,a,Zr,r,s),Sh.set(0,0),Ic.set(1,0),bh.set(1,1);let o=e.ray.intersectTriangle($a,Gs,ja,!1,Os);if(o===null&&(Qa(Gs.set(-.5,.5,0),Kr,a,Zr,r,s),Ic.set(0,1),o=e.ray.intersectTriangle($a,ja,Gs,!1,Os),o===null))return;let c=e.ray.origin.distanceTo(Os);c<e.near||c>e.far||t.push({distance:c,point:Os.clone(),uv:Hi.getInterpolation(Os,$a,Gs,ja,Sh,Ic,bh,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qa(i,e,t,n,r,s){Jr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(zs.x=s*Jr.x-r*Jr.y,zs.y=r*Jr.x+s*Jr.y):zs.copy(Jr),i.copy(e),i.x+=zs.x,i.y+=zs.y,i.applyMatrix4(If)}var Gi=new z,Pc=new z,eo=new z,to=new z,Do=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Pc.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(Pc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(eo),o=to.dot(this.direction),c=-to.dot(eo),u=to.lengthSq(),l=Math.abs(1-a*a),f,h,d,p;if(l>0)if(f=a*c-o,h=a*o-c,p=s*l,f>=0)if(h>=-p)if(h<=p){let m=1/l;f*=m,h*=m,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+u}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+u;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+u;else h<=-p?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+u):h<=p?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+u):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+u);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Pc).addScaledVector(eo,h),d}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),r=Gi.dot(Gi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,u=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,h=this.origin;return u>=0?(n=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(n=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),l>=0?(s=(e.min.y-h.y)*l,a=(e.max.y-h.y)*l):(s=(e.max.y-h.y)*l,a=(e.min.y-h.y)*l),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,c=o.x,u=o.y,l=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,m=t.y-a.y,x=t.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,_=Math.abs(c),T=Math.abs(u),b=Math.abs(l),v,A,L,R,U,B,te,I,Y,q,G,oe;if(_>=T&&_>=b?(L=c,B=f,Y=p,oe=g,c>=0?(v=u,A=l,R=h,U=d,te=m,I=x,q=y,G=M):(v=l,A=u,R=d,U=h,te=x,I=m,q=M,G=y)):T>=b?(L=u,B=h,Y=m,oe=y,u>=0?(v=l,A=c,R=d,U=f,te=x,I=p,q=M,G=g):(v=c,A=l,R=f,U=d,te=p,I=x,q=g,G=M)):(L=l,B=d,Y=x,oe=M,l>=0?(v=c,A=u,R=f,U=h,te=p,I=m,q=g,G=y):(v=u,A=c,R=h,U=f,te=m,I=p,q=y,G=g)),L===0)return null;let W=v/L,ie=A/L,he=1/L,xe=R-W*B,Ne=U-ie*B,ae=te-W*Y,Te=I-ie*Y,Oe=q-W*oe,Qe=G-ie*oe,Pe=Oe*Te-Qe*ae,Ye=xe*Qe-Ne*Oe,Rt=ae*Ne-Te*xe;if(r){if(Pe<0||Ye<0||Rt<0)return null}else if((Pe<0||Ye<0||Rt<0)&&(Pe>0||Ye>0||Rt>0))return null;let et=Pe+Ye+Rt;if(et===0)return null;let Xe=he*(Pe*B+Ye*Y+Rt*oe);return(et>0?Xe<0:Xe>0)?null:this.at(Xe/et,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sr=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eh=new Bt,vr=new Do,no=new Ri,Th=new z,io=new z,ro=new z,so=new z,Dc=new z,ao=new z,Ah=new z,oo=new z,Tt=class extends ln{constructor(e=new rn,t=new Sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ao.set(0,0,0);for(let c=0,u=s.length;c<u;c++){let l=o[c],f=s[c];l!==0&&(Dc.fromBufferAttribute(f,e),a?ao.addScaledVector(Dc,l):ao.addScaledVector(Dc.sub(t),l))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),vr.copy(e.ray).recast(e.near),!(no.containsPoint(vr.origin)===!1&&(vr.intersectSphere(no,Th)===null||vr.origin.distanceToSquared(Th)>(e.far-e.near)**2))&&(Eh.copy(s).invert(),vr.copy(e.ray).applyMatrix4(Eh),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,u=s.attributes.uv,l=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let _=y,T=M;_<T;_+=3){let b=o.getX(_),v=o.getX(_+1),A=o.getX(_+2);r=lo(this,g,e,n,u,l,f,b,v,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let y=o.getX(x),M=o.getX(x+1),_=o.getX(x+2);r=lo(this,a,e,n,u,l,f,y,M,_),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let _=y,T=M;_<T;_+=3){let b=_,v=_+1,A=_+2;r=lo(this,g,e,n,u,l,f,b,v,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let y=x,M=x+1,_=x+2;r=lo(this,a,e,n,u,l,f,y,M,_),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Tp(i,e,t,n,r,s,a,o){let c;if(e.side===Pn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===ur,o),c===null)return null;oo.copy(o),oo.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(oo);return u<t.near||u>t.far?null:{distance:u,point:oo.clone(),object:i}}function lo(i,e,t,n,r,s,a,o,c,u){i.getVertexPosition(o,io),i.getVertexPosition(c,ro),i.getVertexPosition(u,so);let l=Tp(i,e,t,n,io,ro,so,Ah);if(l){let f=new z;Hi.getBarycoord(Ah,io,ro,so,f),r&&(l.uv=Hi.getInterpolatedAttribute(r,o,c,u,f,new Ee)),s&&(l.uv1=Hi.getInterpolatedAttribute(s,o,c,u,f,new Ee)),a&&(l.normal=Hi.getInterpolatedAttribute(a,o,c,u,f,new z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let h={a:o,b:c,c:u,normal:new z,materialIndex:0};Hi.getNormal(io,ro,so,h.normal),l.face=h,l.barycoord=f}return l}var sa=class extends Gn{constructor(e=null,t=1,n=1,r,s,a,o,c,u=Sn,l=Sn,f,h){super(null,a,o,c,u,l,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends In{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new Bt,wh=new Bt,co=[],Rh=new wi,Ap=new Bt,Hs=new Tt,Vs=new Ri,Qn=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Rh.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(Rh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Vs.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,$r),wh.multiplyMatrices(n,$r),Hs.matrixWorld=wh,Hs.raycast(e,co);for(let a=0,o=co.length;a<o;a++){let c=co[a];c.instanceId=s,c.object=this,t.push(c)}co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(r*this.count),r,this.count,ll,ui));let s=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mr=new Ri,wp=new Ee(.5,.5),uo=new z,nr=class{constructor(e=new _i,t=new _i,n=new _i,r=new _i,s=new _i,a=new _i){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],u=s[3],l=s[4],f=s[5],h=s[6],d=s[7],p=s[8],m=s[9],x=s[10],g=s[11],y=s[12],M=s[13],_=s[14],T=s[15];if(r[0].setComponents(u-a,d-l,g-p,T-y).normalize(),r[1].setComponents(u+a,d+l,g+p,T+y).normalize(),r[2].setComponents(u+o,d+f,g+m,T+M).normalize(),r[3].setComponents(u-o,d-f,g-m,T-M).normalize(),n)r[4].setComponents(c,h,x,_).normalize(),r[5].setComponents(u-c,d-h,g-x,T-_).normalize();else if(r[4].setComponents(u-c,d-h,g-x,T-_).normalize(),t===si)r[5].setComponents(u+c,d+h,g+x,T+_).normalize();else if(t===rs)r[5].setComponents(c,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){Mr.center.set(0,0,0);let t=wp.distanceTo(e.center);return Mr.radius=.7071067811865476+t,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uo.x=r.normal.x>0?e.max.x:e.min.x,uo.y=r.normal.y>0?e.max.y:e.min.y,uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new Bt,Lo=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ch.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new nr),n[r].setFromProjectionMatrix(Ch,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends Gn{constructor(e=[],t=Cr,n,r,s,a,o,c,u,l){super(e,t,n,r,s,a,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fs=class extends Gn{constructor(e,t,n,r,s,a,o,c,u){super(e,t,n,r,s,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Gn{constructor(e,t,n=vi,r,s,a,o=Sn,c=Sn,u,l=Wi,f=1){if(l!==Wi&&l!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,c,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends Xi{constructor(e,t=vi,n=Cr,r,s,a=Sn,o=Sn,c,u=Wi){let l={width:e,height:e,depth:1},f=[l,l,l,l,l,l];super(e,e,t,n,r,s,a,o,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},la=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bn=class i extends rn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],u=[],l=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(f,2));function p(m,x,g,y,M,_,T,b,v,A,L){let R=_/v,U=T/A,B=_/2,te=T/2,I=b/2,Y=v+1,q=A+1,G=0,oe=0,W=new z;for(let ie=0;ie<q;ie++){let he=ie*U-te;for(let xe=0;xe<Y;xe++){let Ne=xe*R-B;W[m]=Ne*y,W[x]=he*M,W[g]=I,u.push(W.x,W.y,W.z),W[m]=0,W[x]=0,W[g]=b>0?1:-1,l.push(W.x,W.y,W.z),f.push(xe/v),f.push(1-ie/A),G+=1}}for(let ie=0;ie<A;ie++)for(let he=0;he<v;he++){let xe=h+he+Y*ie,Ne=h+he+Y*(ie+1),ae=h+(he+1)+Y*(ie+1),Te=h+(he+1)+Y*ie;c.push(xe,Ne,Te),c.push(Ne,ae,Te),oe+=6}o.addGroup(d,oe,L),d+=oe,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ir=class i extends rn{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],u=[],l=t/2,f=Math.PI/2*e,h=t,d=2*f+h,p=n*2+s,m=r+1,x=new z,g=new z;for(let y=0;y<=p;y++){let M=0,_=0,T=0,b=0;if(y<=n){let L=y/n,R=L*Math.PI/2;_=-l-e*Math.cos(R),T=e*Math.sin(R),b=-e*Math.cos(R),M=L*f}else if(y<=n+s){let L=(y-n)/s;_=-l+L*t,T=e,b=0,M=f+L*h}else{let L=(y-n-s)/n,R=L*Math.PI/2;_=l+e*Math.sin(R),T=e*Math.cos(R),b=e*Math.sin(R),M=f+h+L*f}let v=Math.max(0,Math.min(1,M/d)),A=0;y===0?A=.5/r:y===p&&(A=-.5/r);for(let L=0;L<=r;L++){let R=L/r,U=R*Math.PI*2,B=Math.sin(U),te=Math.cos(U);g.x=-T*te,g.y=_,g.z=T*B,o.push(g.x,g.y,g.z),x.set(-T*te,b,T*B),x.normalize(),c.push(x.x,x.y,x.z),u.push(R+A,v)}if(y>0){let L=(y-1)*m;for(let R=0;R<r;R++){let U=L+R,B=L+R+1,te=y*m+R,I=y*m+R+1;a.push(U,B,te),a.push(B,I,te)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},br=class i extends rn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],u=new z,l=new Ee;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*r;u.x=e*Math.cos(d),u.y=e*Math.sin(d),a.push(u.x,u.y,u.z),o.push(0,0,1),l.x=(a[h]/e+1)/2,l.y=(a[h+1]/e+1)/2,c.push(l.x,l.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yi=class i extends rn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let u=this;r=Math.floor(r),s=Math.floor(s);let l=[],f=[],h=[],d=[],p=0,m=[],x=n/2,g=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function y(){let _=new z,T=new z,b=0,v=(t-e)/n;for(let A=0;A<=s;A++){let L=[],R=A/s,U=R*(t-e)+e;for(let B=0;B<=r;B++){let te=B/r,I=te*c+o,Y=Math.sin(I),q=Math.cos(I);T.x=U*Y,T.y=-R*n+x,T.z=U*q,f.push(T.x,T.y,T.z),_.set(Y,v,q).normalize(),h.push(_.x,_.y,_.z),d.push(te,1-R),L.push(p++)}m.push(L)}for(let A=0;A<r;A++)for(let L=0;L<s;L++){let R=m[L][A],U=m[L+1][A],B=m[L+1][A+1],te=m[L][A+1];(e>0||L!==0)&&(l.push(R,U,te),b+=3),(t>0||L!==s-1)&&(l.push(U,B,te),b+=3)}u.addGroup(g,b,0),g+=b}function M(_){let T=p,b=new Ee,v=new z,A=0,L=_===!0?e:t,R=_===!0?1:-1;for(let B=1;B<=r;B++)f.push(0,x*R,0),h.push(0,R,0),d.push(.5,.5),p++;let U=p;for(let B=0;B<=r;B++){let I=B/r*c+o,Y=Math.cos(I),q=Math.sin(I);v.x=L*q,v.y=x*R,v.z=L*Y,f.push(v.x,v.y,v.z),h.push(0,R,0),b.x=Y*.5+.5,b.y=q*.5*R+.5,d.push(b.x,b.y),p++}for(let B=0;B<r;B++){let te=T+B,I=U+B;_===!0?l.push(I,I+1,te):l.push(I+1,I,te),A+=3}u.addGroup(g,A,_===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ft=class i extends Yi{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ds=class i extends rn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),u(n),l(),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(s.slice(),3)),this.setAttribute("uv",new _t(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new z,_=new z,T=new z;for(let b=0;b<t.length;b+=3)d(t[b+0],M),d(t[b+1],_),d(t[b+2],T),c(M,_,T,y)}function c(y,M,_,T){let b=T+1,v=[];for(let A=0;A<=b;A++){v[A]=[];let L=y.clone().lerp(_,A/b),R=M.clone().lerp(_,A/b),U=b-A;for(let B=0;B<=U;B++)B===0&&A===b?v[A][B]=L:v[A][B]=L.clone().lerp(R,B/U)}for(let A=0;A<b;A++)for(let L=0;L<2*(b-A)-1;L++){let R=Math.floor(L/2);L%2===0?(h(v[A][R+1]),h(v[A+1][R]),h(v[A][R])):(h(v[A][R+1]),h(v[A+1][R+1]),h(v[A+1][R]))}}function u(y){let M=new z;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(y),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function l(){let y=new z;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];let _=x(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(_,1-T)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],T=a[y+4],b=Math.max(M,_,T),v=Math.min(M,_,T);b>.9&&v<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){let y=new z,M=new z,_=new z,T=new z,b=new Ee,v=new Ee,A=new Ee;for(let L=0,R=0;L<s.length;L+=9,R+=6){y.set(s[L+0],s[L+1],s[L+2]),M.set(s[L+3],s[L+4],s[L+5]),_.set(s[L+6],s[L+7],s[L+8]),b.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),A.set(a[R+4],a[R+5]),T.copy(y).add(M).add(_).divideScalar(3);let U=x(T);m(b,R+0,y,U),m(v,R+2,M,U),m(A,R+4,_,U)}}function m(y,M,_,T){T<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=T/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Er=class i extends ds{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,u;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),u=n[r]-a,u<0)o=r+1;else if(u>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let l=n[r],h=n[r+1]-l,d=(a-l)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Ee:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],s=[],a=[],o=new z,c=new Bt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new z)}s[0]=new z,a[0]=new z;let u=Number.MAX_VALUE,l=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);l<=u&&(u=l,n.set(1,0,0)),f<=u&&(u=f,n.set(0,1,0)),h<=u&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(wt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(wt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ps=class extends ei{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ee){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=u-this.aY;c=h*l-d*f+this.aX,u=h*f+d*l+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},No=class extends ps{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yu(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,u){r(a,o,u*(o-s),u*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,u,l,f){let h=(a-s)/u-(o-s)/(u+l)+(o-a)/l,d=(o-a)/l-(c-a)/(l+f)+(c-o)/f;h*=l,d*=l,r(a,o,h,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Ih=new z,Ph=new z,Lc=new yu,Nc=new yu,Uc=new yu,Uo=class extends ei{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let u,l;this.closed||o>0?u=r[(o-1)%s]:(Ph.subVectors(r[0],r[1]).add(r[0]),u=Ph);let f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?l=r[(o+2)%s]:(Ih.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ih),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(l),d);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),Lc.initNonuniformCatmullRom(u.x,f.x,h.x,l.x,p,m,x),Nc.initNonuniformCatmullRom(u.y,f.y,h.y,l.y,p,m,x),Uc.initNonuniformCatmullRom(u.z,f.z,h.z,l.z,p,m,x)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(u.x,f.x,h.x,l.x,this.tension),Nc.initCatmullRom(u.y,f.y,h.y,l.y,this.tension),Uc.initCatmullRom(u.z,f.z,h.z,l.z,this.tension));return n.set(Lc.calc(c),Nc.calc(c),Uc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dh(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function Rp(i,e){let t=1-i;return t*t*e}function Cp(i,e){return 2*(1-i)*i*e}function Ip(i,e){return i*i*e}function Ys(i,e,t,n){return Rp(i,e)+Cp(i,t)+Ip(i,n)}function Pp(i,e){let t=1-i;return t*t*t*e}function Dp(i,e){let t=1-i;return 3*t*t*i*e}function Lp(i,e){return 3*(1-i)*i*i*e}function Np(i,e){return i*i*i*e}function qs(i,e,t,n,r){return Pp(i,e)+Dp(i,t)+Lp(i,n)+Np(i,r)}var ca=class extends ei{constructor(e=new Ee,t=new Ee,n=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,r.x,s.x,a.x,o.x),qs(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends ei{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,r.x,s.x,a.x,o.x),qs(e,r.y,s.y,a.y,o.y),qs(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends ei{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends ei{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends ei{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ys(e,r.x,s.x,a.x),Ys(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends ei{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ys(e,r.x,s.x,a.x),Ys(e,r.y,s.y,a.y),Ys(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],u=r[a],l=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return n.set(Dh(o,c.x,u.x,l.x,f.x),Dh(o,c.y,u.y,l.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Gc=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:Uo,CubicBezierCurve:ca,CubicBezierCurve3:Fo,EllipseCurve:ps,LineCurve:ua,LineCurve3:ko,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Bo,SplineCurve:fa}),Oo=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){let l=c[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Gc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},rr=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ua(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ha(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new ca(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r),new Ee(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let u=new ps(e,t,n,r,s,a,o,c);if(this.curves.length>0){let f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},li=class extends rr{constructor(e){super(e),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new rr().fromJSON(r))}return this}};function Up(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Pf(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,u;if(n&&(s=zp(i,e,s,t)),i.length>80*t){o=i[0],c=i[1];let l=o,f=c;for(let h=t;h<r;h+=t){let d=i[h],p=i[h+1];d<o&&(o=d),p<c&&(c=p),d>l&&(l=d),p>f&&(f=p)}u=Math.max(l-o,f-c),u=u!==0?32767/u:0}return da(s,a,t,o,c,u,0),a}function Pf(i,e,t,n,r){let s;if(r===$p(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Lh(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Lh(a/n|0,i[a],i[a+1],s);return s&&ms(s,s.next)&&(ma(s),s=s.next),s}function Tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ms(t,t.next)||nn(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Xp(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(s?kp(i,n,r,s):Fp(i)){e.push(c.i,i.i,u.i),ma(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=Bp(Tr(i),e),da(i,e,t,n,r,s,2)):a===2&&Op(i,e,t,n,r,s):da(Tr(i),e,t,n,r,s,1);break}}}function Fp(i){let e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,u=n.y,l=Math.min(r,s,a),f=Math.min(o,c,u),h=Math.max(r,s,a),d=Math.max(o,c,u),p=n.next;for(;p!==e;){if(p.x>=l&&p.x<=h&&p.y>=f&&p.y<=d&&Ws(r,o,s,c,a,u,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kp(i,e,t,n){let r=i.prev,s=i,a=i.next;if(nn(r,s,a)>=0)return!1;let o=r.x,c=s.x,u=a.x,l=r.y,f=s.y,h=a.y,d=Math.min(o,c,u),p=Math.min(l,f,h),m=Math.max(o,c,u),x=Math.max(l,f,h),g=Hc(d,p,e,t,n),y=Hc(m,x,e,t,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==r&&M!==a&&Ws(o,l,c,f,u,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=m&&_.y>=p&&_.y<=x&&_!==r&&_!==a&&Ws(o,l,c,f,u,h,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==r&&M!==a&&Ws(o,l,c,f,u,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=m&&_.y>=p&&_.y<=x&&_!==r&&_!==a&&Ws(o,l,c,f,u,h,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Bp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ms(n,r)&&Lf(n,t,t.next,r)&&pa(n,r)&&pa(r,n)&&(e.push(n.i,t.i,r.i),ma(t),ma(t.next),t=i=r),t=t.next}while(t!==i);return Tr(t)}function Op(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zp(a,o)){let c=Nf(a,o);a=Tr(a,a.next),c=Tr(c,c.next),da(a,e,t,n,r,s,0),da(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function zp(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,u=Pf(i,o,c,n,!1);u===u.next&&(u.steiner=!0),r.push(qp(u))}r.sort(Gp);for(let s=0;s<r.length;s++)t=Hp(r[s],t);return t}function Gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Hp(i,e){let t=Vp(i,e);if(!t)return e;let n=Nf(t,i);return Tr(n,n.next),Tr(t,t.next)}function Vp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(ms(i,t))return t;do{if(ms(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,u=a.y,l=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Df(r<u?n:s,r,c,u,r<u?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);pa(t,i)&&(f<l||f===l&&(t.x>a.x||t.x===a.x&&Wp(a,t)))&&(a=t,l=f)}t=t.next}while(t!==o);return a}function Wp(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function Xp(i,e,t,n){let r=i;do r.z===0&&(r.z=Hc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Yp(r)}function Yp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Hc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Df(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ws(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Df(i,e,t,n,r,s,a,o)}function Zp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kp(i,e)&&(pa(i,e)&&pa(e,i)&&Jp(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||ms(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ms(i,e){return i.x===e.x&&i.y===e.y}function Lf(i,e,t,n){let r=fo(nn(i,e,t)),s=fo(nn(i,e,n)),a=fo(nn(t,n,i)),o=fo(nn(t,n,e));return!!(r!==s&&a!==o||r===0&&ho(i,t,e)||s===0&&ho(i,n,e)||a===0&&ho(t,i,n)||o===0&&ho(t,e,n))}function ho(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fo(i){return i>0?1:i<0?-1:0}function Kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pa(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function Jp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nf(i,e){let t=Vc(i.i,i.x,i.y),n=Vc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Lh(i,e,t,n){let r=Vc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $p(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Wc=class{static triangulate(e,t,n=2){return Up(e,t,n)}},Ti=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Nh(e),Uh(n,e);let a=e.length;t.forEach(Nh);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Uh(n,t[c]);let o=Wc.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sr=class i extends rn{constructor(e=new li([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let u=e[o];a(u)}this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(s,2)),this.computeVertexNormals();function a(o){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:jp,M,_=!1,T,b,v,A;if(g){M=g.getSpacedPoints(l),_=!0,h=!1;let pe=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(l,pe),b=new z,v=new z,A=new z}h||(x=0,d=0,p=0,m=0);let L=o.extractPoints(u),R=L.shape,U=L.holes;if(!Ti.isClockWise(R)){R=R.reverse();for(let pe=0,De=U.length;pe<De;pe++){let ge=U[pe];Ti.isClockWise(ge)&&(U[pe]=ge.reverse())}}function te(pe){let ge=10000000000000001e-36,Re=pe[0];for(let de=1;de<=pe.length;de++){let nt=de%pe.length,Be=pe[nt],st=Be.x-Re.x,_e=Be.y-Re.y,yt=st*st+_e*_e,O=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Re.x),Math.abs(Re.y)),Vt=ge*O*O;if(yt<=Vt){pe.splice(nt,1),de--;continue}Re=Be}}te(R),U.forEach(te);let I=U.length,Y=R;for(let pe=0;pe<I;pe++){let De=U[pe];R=R.concat(De)}function q(pe,De,ge){return De||dt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(De,ge)}let G=R.length;function oe(pe,De,ge){let Re,de,nt,Be=pe.x-De.x,st=pe.y-De.y,_e=ge.x-pe.x,yt=ge.y-pe.y,O=Be*Be+st*st,Vt=Be*yt-st*_e;if(Math.abs(Vt)>Number.EPSILON){let pt=Math.sqrt(O),It=Math.sqrt(_e*_e+yt*yt),Ce=De.x-st/pt,qt=De.y+Be/pt,H=ge.x-yt/It,V=ge.y+_e/It,E=((H-Ce)*yt-(V-qt)*_e)/(Be*yt-st*_e);Re=Ce+Be*E-pe.x,de=qt+st*E-pe.y;let S=Re*Re+de*de;if(S<=2)return new Ee(Re,de);nt=Math.sqrt(S/2)}else{let pt=!1;Be>Number.EPSILON?_e>Number.EPSILON&&(pt=!0):Be<-Number.EPSILON?_e<-Number.EPSILON&&(pt=!0):Math.sign(st)===Math.sign(yt)&&(pt=!0),pt?(Re=-st,de=Be,nt=Math.sqrt(O)):(Re=Be,de=st,nt=Math.sqrt(O/2))}return new Ee(Re/nt,de/nt)}let W=[];for(let pe=0,De=Y.length,ge=De-1,Re=pe+1;pe<De;pe++,ge++,Re++)ge===De&&(ge=0),Re===De&&(Re=0),W[pe]=oe(Y[pe],Y[ge],Y[Re]);let ie=[],he,xe=W.concat();for(let pe=0,De=I;pe<De;pe++){let ge=U[pe];he=[];for(let Re=0,de=ge.length,nt=de-1,Be=Re+1;Re<de;Re++,nt++,Be++)nt===de&&(nt=0),Be===de&&(Be=0),he[Re]=oe(ge[Re],ge[nt],ge[Be]);ie.push(he),xe=xe.concat(he)}let Ne;if(x===0)Ne=Ti.triangulateShape(Y,U);else{let pe=[],De=[];for(let ge=0;ge<x;ge++){let Re=ge/x,de=d*Math.cos(Re*Math.PI/2),nt=p*Math.sin(Re*Math.PI/2)+m;for(let Be=0,st=Y.length;Be<st;Be++){let _e=q(Y[Be],W[Be],nt);Ye(_e.x,_e.y,-de),Re===0&&pe.push(_e)}for(let Be=0,st=I;Be<st;Be++){let _e=U[Be];he=ie[Be];let yt=[];for(let O=0,Vt=_e.length;O<Vt;O++){let pt=q(_e[O],he[O],nt);Ye(pt.x,pt.y,-de),Re===0&&yt.push(pt)}Re===0&&De.push(yt)}}Ne=Ti.triangulateShape(pe,De)}let ae=Ne.length,Te=p+m;for(let pe=0;pe<G;pe++){let De=h?q(R[pe],xe[pe],Te):R[pe];_?(v.copy(T.normals[0]).multiplyScalar(De.x),b.copy(T.binormals[0]).multiplyScalar(De.y),A.copy(M[0]).add(v).add(b),Ye(A.x,A.y,A.z)):Ye(De.x,De.y,0)}for(let pe=1;pe<=l;pe++)for(let De=0;De<G;De++){let ge=h?q(R[De],xe[De],Te):R[De];_?(v.copy(T.normals[pe]).multiplyScalar(ge.x),b.copy(T.binormals[pe]).multiplyScalar(ge.y),A.copy(M[pe]).add(v).add(b),Ye(A.x,A.y,A.z)):Ye(ge.x,ge.y,f/l*pe)}for(let pe=x-1;pe>=0;pe--){let De=pe/x,ge=d*Math.cos(De*Math.PI/2),Re=p*Math.sin(De*Math.PI/2)+m;for(let de=0,nt=Y.length;de<nt;de++){let Be=q(Y[de],W[de],Re);Ye(Be.x,Be.y,f+ge)}for(let de=0,nt=U.length;de<nt;de++){let Be=U[de];he=ie[de];for(let st=0,_e=Be.length;st<_e;st++){let yt=q(Be[st],he[st],Re);_?Ye(yt.x,yt.y+M[l-1].y,M[l-1].x+ge):Ye(yt.x,yt.y,f+ge)}}}Oe(),Qe();function Oe(){let pe=r.length/3;if(h){let De=0,ge=G*De;for(let Re=0;Re<ae;Re++){let de=Ne[Re];Rt(de[2]+ge,de[1]+ge,de[0]+ge)}De=l+x*2,ge=G*De;for(let Re=0;Re<ae;Re++){let de=Ne[Re];Rt(de[0]+ge,de[1]+ge,de[2]+ge)}}else{for(let De=0;De<ae;De++){let ge=Ne[De];Rt(ge[2],ge[1],ge[0])}for(let De=0;De<ae;De++){let ge=Ne[De];Rt(ge[0]+G*l,ge[1]+G*l,ge[2]+G*l)}}n.addGroup(pe,r.length/3-pe,0)}function Qe(){let pe=r.length/3,De=0;Pe(Y,De),De+=Y.length;for(let ge=0,Re=U.length;ge<Re;ge++){let de=U[ge];Pe(de,De),De+=de.length}n.addGroup(pe,r.length/3-pe,1)}function Pe(pe,De){let ge=pe.length;for(;--ge>=0;){let Re=ge,de=ge-1;de<0&&(de=pe.length-1);for(let nt=0,Be=l+x*2;nt<Be;nt++){let st=G*nt,_e=G*(nt+1),yt=De+Re+st,O=De+de+st,Vt=De+de+_e,pt=De+Re+_e;et(yt,O,Vt,pt)}}}function Ye(pe,De,ge){c.push(pe),c.push(De),c.push(ge)}function Rt(pe,De,ge){Xe(pe),Xe(De),Xe(ge);let Re=r.length/3,de=y.generateTopUV(n,r,Re-3,Re-2,Re-1);ct(de[0]),ct(de[1]),ct(de[2])}function et(pe,De,ge,Re){Xe(pe),Xe(De),Xe(Re),Xe(De),Xe(ge),Xe(Re);let de=r.length/3,nt=y.generateSideWallUV(n,r,de-6,de-3,de-2,de-1);ct(nt[0]),ct(nt[1]),ct(nt[3]),ct(nt[1]),ct(nt[2]),ct(nt[3])}function Xe(pe){r.push(c[pe*3+0]),r.push(c[pe*3+1]),r.push(c[pe*3+2])}function ct(pe){s.push(pe.x),s.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Gc[r.type]().fromJSON(r)),new i(n,e.options)}},jp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],u=e[r*3],l=e[r*3+1];return[new Ee(s,a),new Ee(o,c),new Ee(u,l)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[n*3],l=e[n*3+1],f=e[n*3+2],h=e[r*3],d=e[r*3+1],p=e[r*3+2],m=e[s*3],x=e[s*3+1],g=e[s*3+2];return Math.abs(o-l)<Math.abs(a-u)?[new Ee(a,1-c),new Ee(u,1-f),new Ee(h,1-p),new Ee(m,1-g)]:[new Ee(o,1-c),new Ee(l,1-f),new Ee(d,1-p),new Ee(x,1-g)]}};function Qp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ar=class i extends ds{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ga=class i extends rn{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=wt(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],u=[],l=1/t,f=new z,h=new Ee,d=new z,p=new z,m=new z,x=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:x=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-x,d.z=g*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:m.normalize(),c.push(m.x,m.y,m.z);break;default:x=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-x,d.z=g*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(p)}for(let y=0;y<=t;y++){let M=n+y*l*r,_=Math.sin(M),T=Math.cos(M);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*_,f.y=e[b].y,f.z=e[b].x*T,a.push(f.x,f.y,f.z),h.x=y/t,h.y=b/(e.length-1),o.push(h.x,h.y);let v=c[3*b+0]*_,A=c[3*b+1],L=c[3*b+0]*T;u.push(v,A,L)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let _=M+y*e.length,T=_,b=_+e.length,v=_+e.length+1,A=_+1;s.push(T,b,A),s.push(v,A,b)}this.setIndex(s),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},gs=class i extends ds{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yi=class i extends rn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),u=o+1,l=c+1,f=e/o,h=t/c,d=[],p=[],m=[],x=[];for(let g=0;g<l;g++){let y=g*h-a;for(let M=0;M<u;M++){let _=M*f-s;p.push(_,-y,0),m.push(0,0,1),x.push(M/o),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let M=y+u*g,_=y+u*(g+1),T=y+1+u*(g+1),b=y+1+u*g;d.push(M,_,b),d.push(_,T,b)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xa=class i extends rn{constructor(e=new li([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(o,c,l),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(s,3)),this.setAttribute("uv",new _t(a,2));function u(l){let f=r.length/3,h=l.extractPoints(t),d=h.shape,p=h.holes;Ti.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,g=p.length;x<g;x++){let y=p[x];Ti.isClockWise(y)===!0&&(p[x]=y.reverse())}let m=Ti.triangulateShape(d,p);for(let x=0,g=p.length;x<g;x++){let y=p[x];d=d.concat(y)}for(let x=0,g=d.length;x<g;x++){let y=d[x];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let x=0,g=m.length;x<g;x++){let y=m[x],M=y[0]+f,_=y[1]+f,T=y[2]+f;n.push(M,_,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return e0(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function e0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var vt=class i extends rn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),u=0,l=[],f=new z,h=new z,d=[],p=[],m=[],x=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=a+M*o,T=e*Math.cos(_),b=Math.sqrt(e*e-T*T),v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let L=A/t,R=r+L*s;f.x=-b*Math.cos(R),f.y=T,f.z=b*Math.sin(R),p.push(f.x,f.y,f.z),h.copy(f).normalize(),m.push(h.x,h.y,h.z),x.push(L+v,1-M),y.push(u++)}l.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=l[g][y+1],_=l[g][y],T=l[g+1][y],b=l[g+1][y+1];(g!==0||a>0)&&d.push(M,_,b),(g!==n-1||c<Math.PI)&&d.push(_,T,b)}this.setIndex(d),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var En=class i extends rn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let c=[],u=[],l=[],f=[],h=new z,d=new z,p=new z;for(let m=0;m<=n;m++){let x=a+m/n*o;for(let g=0;g<=r;g++){let y=g/r*s;d.x=(e+t*Math.cos(x))*Math.cos(y),d.y=(e+t*Math.cos(x))*Math.sin(y),d.z=t*Math.sin(x),u.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),f.push(g/r),f.push(m/n)}}for(let m=1;m<=n;m++)for(let x=1;x<=r;x++){let g=(r+1)*m+x-1,y=(r+1)*(m-1)+x-1,M=(r+1)*(m-1)+x,_=(r+1)*m+x;c.push(g,y,_),c.push(y,M,_)}this.setIndex(c),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Fh(r))r.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Fh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=Pr(i[t]);for(let r in n)e[r]=n[r]}return e}function Fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function t0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Uf={clone:Pr,merge:kn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[n].value=new z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new en().fromArray(r.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zo=class extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pi=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var dn=class extends Ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var or=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends or{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:s=e,o=2*t-n;break;case zc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oc:a=e,c=2*n-t;break;case zc:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let u=(n-t)*.5,l=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(c-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),m=p*p,x=m*p,g=-h*x+2*h*m-h*p,y=(1+h)*x+(-1.5-2*h)*m+(-.5+h)*p+1,M=(-1-d)*x+(1.5+d)*m+.5*p,_=d*x-d*m;for(let T=0;T!==o;++T)s[T]=g*a[l+T]+y*a[u+T]+M*a[c+T]+_*a[f+T];return s}},Wo=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=(n-t)/(r-t),f=1-l;for(let h=0;h!==o;++h)s[h]=a[u+h]*f+a[c+h]*l;return s}},Xo=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yo=class extends or{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,u=c-o,l=this.inTangents,f=this.outTangents;if(!l||!f){let p=(n-t)/(r-t),m=1-p;for(let x=0;x!==o;++x)s[x]=a[u+x]*m+a[c+x]*p;return s}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let m=a[u+p],x=a[c+p],g=d*h+p*2,y=f[g],M=f[g+1],_=e*h+p*2,T=l[_],b=l[_+1],v=s0(n,t,y,T,r);s[p]=Ff(v,m,M,b,x)}return s}};function Ff(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function r0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function s0(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Ff(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let c=r0(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var ti=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),po(e.settings)&&(n.settings={inTangents:jr(e.settings.inTangents,Array),outTangents:jr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;po(this.settings)&&(kh(this.settings.inTangents,e),kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;po(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){dt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&op(r))for(let o=0,c=r.length;o!==c;++o){let u=r[o];if(isNaN(u)){dt("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,u=e[o],l=e[o+1];if(u!==l&&(o!==1||u!==e[0]))if(r)c=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let m=t[f+p];if(m!==t[h+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,u=0;u!==n;++u)t[c+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,po(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function kh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=wo;var lr=class extends ti{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Zs;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName="color";var Zo=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName="number";var Ko=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),u=e*o;for(let l=u+o;u!==l;u+=4)ai.slerpFlat(s,0,a,u-o,a,u,c);return s}},_a=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends ti{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Zs;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};Jo.prototype.ValueTypeName="vector";var $o=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,s===!1&&r.onStart!==void 0&&r.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,r.onProgress!==void 0&&r.onProgress(l,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,f){return u.push(l,f),this},this.removeHandler=function(l){let f=u.indexOf(l);return f!==-1&&u.splice(f,2),this},this.getHandler=function(l){for(let f=0,h=u.length;f<h;f+=2){let d=u[f],p=u[f+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new $o,jo=class{constructor(e){this.manager=e!==void 0?e:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_s=class extends xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fc=new Bt,Oh=new z,zh=new z,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===rs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mo=new z,go=new ai,bi=new z,va=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,go,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mo,go,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},er=new z,Gh=new Ee,Hh=new Ee,Cn=class extends va{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Gh,Hh),t.subVectors(Hh,Gh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/u,r*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xc=class extends ya{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},Ma=class extends xs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sa=class extends va{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yc=class extends ya{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qr=-90,es=1,vs=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cn(Qr,es,e,t);r.layers=this.layers,this.add(r);let s=new Cn(Qr,es,e,t);s.layers=this.layers,this.add(s);let a=new Cn(Qr,es,e,t);a.layers=this.layers,this.add(a);let o=new Cn(Qr,es,e,t);o.layers=this.layers,this.add(o);let c=new Cn(Qr,es,e,t);c.layers=this.layers,this.add(c);let u=new Cn(Qr,es,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let u of t)this.remove(u);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,u,l]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qo=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mu="\\[\\]\\.:\\/",a0=new RegExp("["+Mu+"]","g"),Su="[^"+Mu+"]",o0="[^"+Mu.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",Su),c0=/(WCOD+)?/.source.replace("WCOD",o0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),f0=new RegExp("^"+l0+c0+u0+h0+"$"),d0=["material","materials","bones","map"],qc=class{constructor(e,t,n){let r=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);d0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===u){u=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[r];if(a===void 0){let u=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=qc;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _y=new Float32Array(1);var Ru=class Ru{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Ru.prototype.isMatrix2=!0;var Zc=Ru;function bu(i,e,t,n){let r=p0(n);switch(t){case fu:return i*e;case ll:return i*e/r.components*r.byteLength;case cl:return i*e/r.components*r.byteLength;case hr:return i*e*2/r.components*r.byteLength;case ul:return i*e*2/r.components*r.byteLength;case du:return i*e*3/r.components*r.byteLength;case Si:return i*e*4/r.components*r.byteLength;case hl:return i*e*4/r.components*r.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case xl:case yl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case Ca:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fl:case kl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ia:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p0(i){switch(i){case Yn:case lu:return{byteLength:1,components:1};case Es:case cu:case Mi:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case vi:case sl:case ui:return{byteLength:4,components:1};case uu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sd(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function v0(i){let e=new WeakMap;function t(o,c){let u=o.array,l=o.usage,f=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,l),o.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,u){let l=c.array,f=c.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,l);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],m=f[d];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++h,f[h]=m)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let m=f[d];i.bufferSubData(u,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:s,update:a}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
}`,ym=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform float backgroundBlurriness;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,$g=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:M0,alphahash_pars_fragment:S0,alphamap_fragment:b0,alphamap_pars_fragment:E0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:w0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:I0,begin_vertex:P0,beginnormal_vertex:D0,bsdfs:L0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:O0,color_fragment:z0,color_pars_fragment:G0,color_pars_vertex:H0,color_vertex:V0,common:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:Y0,displacementmap_vertex:q0,emissivemap_fragment:Z0,emissivemap_pars_fragment:K0,colorspace_fragment:J0,colorspace_pars_fragment:$0,envmap_fragment:j0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:fm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:rm,fog_fragment:sm,fog_pars_fragment:am,gradientmap_pars_fragment:om,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:um,lights_pars_begin:hm,lights_toon_fragment:dm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:_m,lights_fragment_begin:ym,lights_fragment_maps:vm,lights_fragment_end:Mm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Am,map_fragment:wm,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Im,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Lm,morphcolor_vertex:Nm,morphnormal_vertex:Um,morphtarget_pars_vertex:Fm,morphtarget_vertex:km,normal_fragment_begin:Bm,normal_fragment_maps:Om,normal_pars_fragment:zm,normal_pars_vertex:Gm,normal_vertex:Hm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:qm,opaque_fragment:Zm,packing:Km,premultiplied_alpha_fragment:Jm,project_vertex:$m,dithering_fragment:jm,dithering_pars_fragment:Qm,roughnessmap_fragment:eg,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:rg,shadowmask_pars_fragment:sg,skinbase_vertex:ag,skinning_pars_vertex:og,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:ug,specularmap_pars_fragment:hg,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:xg,uv_vertex:_g,worldpos_vertex:yg,background_vert:vg,background_frag:Mg,backgroundCube_vert:Sg,backgroundCube_frag:bg,cube_vert:Eg,cube_frag:Tg,depth_vert:Ag,depth_frag:wg,distance_vert:Rg,distance_frag:Cg,equirect_vert:Ig,equirect_frag:Pg,linedashed_vert:Dg,linedashed_frag:Lg,meshbasic_vert:Ng,meshbasic_frag:Ug,meshlambert_vert:Fg,meshlambert_frag:kg,meshmatcap_vert:Bg,meshmatcap_frag:Og,meshnormal_vert:zg,meshnormal_frag:Gg,meshphong_vert:Hg,meshphong_frag:Vg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:Yg,meshtoon_frag:qg,points_vert:Zg,points_frag:Kg,shadow_vert:Jg,shadow_frag:$g,sprite_vert:jg,sprite_frag:Qg},Ve={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Ni={basic:{uniforms:kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:kn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:kn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ht(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:kn([Ve.points,Ve.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:kn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:kn([Ve.common,Ve.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:kn([Ve.sprite,Ve.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:kn([Ve.common,Ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:kn([Ve.lights,Ve.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Ni.physical={uniforms:kn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Vl={r:0,b:0,g:0},ex=new Bt,ad=new gt;ad.set(-1,0,0,0,1,0,0,0,1);function tx(i,e,t,n,r,s){let a=new ht(0),o=r===!0?0:1,c,u,l=null,f=0,h=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function p(y){let M=!1,_=d(y);_===null?x(a,o):_&&_.isColor&&(x(_,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let _=d(M);_&&_.isCubeTexture?(u===void 0&&(u=new Tt(new bn(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Pr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ad),u.material.toneMapped=Pt.getTransfer(_.colorSpace)!==zt,(l!==_||f!==_.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,l=_,f=_.version,h=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Tt(new yi(2,2),new Ii({name:"BackgroundMaterial",uniforms:Pr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(_.colorSpace)!==zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(l!==_||f!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,l=_,f=_.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function x(y,M){y.getRGB(Vl,vu(i)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,M,s)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,x(a,o)},render:p,addToRenderList:m,dispose:g}}function nx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(U,B,te,I,Y){let q=!1,G=f(U,I,te,B);s!==G&&(s=G,u(s.object)),q=d(U,I,te,Y),q&&p(U,I,te,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(U,B,te,I),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function u(U){return i.bindVertexArray(U)}function l(U){return i.deleteVertexArray(U)}function f(U,B,te,I){let Y=I.wireframe===!0,q=n[B.id];q===void 0&&(q={},n[B.id]=q);let G=U.isInstancedMesh===!0?U.id:0,oe=q[G];oe===void 0&&(oe={},q[G]=oe);let W=oe[te.id];W===void 0&&(W={},oe[te.id]=W);let ie=W[Y];return ie===void 0&&(ie=h(c()),W[Y]=ie),ie}function h(U){let B=[],te=[],I=[];for(let Y=0;Y<t;Y++)B[Y]=0,te[Y]=0,I[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:te,attributeDivisors:I,object:U,attributes:{},index:null}}function d(U,B,te,I){let Y=s.attributes,q=B.attributes,G=0,oe=te.getAttributes();for(let W in oe)if(oe[W].location>=0){let he=Y[W],xe=q[W];if(xe===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(xe=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(xe=U.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;G++}return s.attributesNum!==G||s.index!==I}function p(U,B,te,I){let Y={},q=B.attributes,G=0,oe=te.getAttributes();for(let W in oe)if(oe[W].location>=0){let he=q[W];he===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(he=U.instanceColor));let xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),Y[W]=xe,G++}s.attributes=Y,s.attributesNum=G,s.index=I}function m(){let U=s.newAttributes;for(let B=0,te=U.length;B<te;B++)U[B]=0}function x(U){g(U,0)}function g(U,B){let te=s.newAttributes,I=s.enabledAttributes,Y=s.attributeDivisors;te[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),Y[U]!==B&&(i.vertexAttribDivisor(U,B),Y[U]=B)}function y(){let U=s.newAttributes,B=s.enabledAttributes;for(let te=0,I=B.length;te<I;te++)B[te]!==U[te]&&(i.disableVertexAttribArray(te),B[te]=0)}function M(U,B,te,I,Y,q,G){G===!0?i.vertexAttribIPointer(U,B,te,Y,q):i.vertexAttribPointer(U,B,te,I,Y,q)}function _(U,B,te,I){m();let Y=I.attributes,q=te.getAttributes(),G=B.defaultAttributeValues;for(let oe in q){let W=q[oe];if(W.location>=0){let ie=Y[oe];if(ie===void 0&&(oe==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),oe==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor)),ie!==void 0){let he=ie.normalized,xe=ie.itemSize,Ne=e.get(ie);if(Ne===void 0)continue;let ae=Ne.buffer,Te=Ne.type,Oe=Ne.bytesPerElement,Qe=Te===i.INT||Te===i.UNSIGNED_INT||ie.gpuType===sl;if(ie.isInterleavedBufferAttribute){let Pe=ie.data,Ye=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,Rt=ie.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let et=0;et<W.locationSize;et++)g(W.location+et,Pe.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let et=0;et<W.locationSize;et++)x(W.location+et);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let et=0;et<W.locationSize;et++)M(W.location+et,xe/W.locationSize,Te,he,Ye*Oe,(Rt+xe/W.locationSize*et)*Oe,Qe)}else{if(ie.isInstancedBufferAttribute){for(let Pe=0;Pe<W.locationSize;Pe++)g(W.location+Pe,ie.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Pe=0;Pe<W.locationSize;Pe++)x(W.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Pe=0;Pe<W.locationSize;Pe++)M(W.location+Pe,xe/W.locationSize,Te,he,xe*Oe,xe/W.locationSize*Pe*Oe,Qe)}}else if(G!==void 0){let he=G[oe];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(W.location,he);break;case 3:i.vertexAttrib3fv(W.location,he);break;case 4:i.vertexAttrib4fv(W.location,he);break;default:i.vertexAttrib1fv(W.location,he)}}}}y()}function T(){L();for(let U in n){let B=n[U];for(let te in B){let I=B[te];for(let Y in I){let q=I[Y];for(let G in q)l(q[G].object),delete q[G];delete I[Y]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let te in B){let I=B[te];for(let Y in I){let q=I[Y];for(let G in q)l(q[G].object),delete q[G];delete I[Y]}}delete n[U.id]}function v(U){for(let B in n){let te=n[B];for(let I in te){let Y=te[I];if(Y[U.id]===void 0)continue;let q=Y[U.id];for(let G in q)l(q[G].object),delete q[G];delete Y[U.id]}}}function A(U){for(let B in n){let te=n[B],I=U.isInstancedMesh===!0?U.id:0,Y=te[I];if(Y!==void 0){for(let q in Y){let G=Y[q];for(let oe in G)l(G[oe].object),delete G[oe];delete Y[q]}delete te[I],Object.keys(te).length===0&&delete n[B]}}}function L(){R(),a=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:x,disableUnusedAttributes:y}}function ix(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,l){l!==0&&(i.drawArraysInstanced(n,c,u,l),t.update(u,n,l))}function o(c,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,l);let h=0;for(let d=0;d<l;d++)h+=u[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function rx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Si&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Yn&&v!==ui&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",l=c(u);l!==u&&(ut("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:T,samples:b}}function sx(i){let e=this,t=null,n=0,r=!1,s=!1,a=new _i,o=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=l(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,m=f.clipIntersection,x=f.clipShadows,g=i.get(f);if(!r||p===null||p.length===0||s&&!x)s?l(null):u();else{let y=s?0:n,M=y*4,_=g.clippingState||null;c.value=_,_=l(p,h,M,d);for(let T=0;T!==M;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(f,h,d,p){let m=f!==null?f.length:0,x=null;if(m!==0){if(x=c.value,p!==!0||x===null){let g=d+m*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,_=d;M!==m;++M,_+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(x,_),x[_+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}}var Na=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new aa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bn(5,5,5),s=new Ii({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:wr});s.uniforms.tEquirect.value=t;let a=new Tt(r,s),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=zn),new vs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Bf=256,ax=3,ox=20,od=256,ld=16,lx=3,cx=new z,ux=new ht,As=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vs(1,10,null),this._boxMesh=new Tt(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=cx}=s,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor(ux));let x=new vs(n,r,l);return x.position.copy(o),x.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,Af(e))}_fromTexture(e,t){e.mapping===Cr||e.mapping===bs?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Of(e,!1,!1),n=Math.log2(e)-ax;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Of(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Cr||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=fx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ld);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-lx)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(od*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dx());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Of(i,e,t){return new Na(i,{minFilter:qi,generateMipmaps:e,type:Mi,colorSpace:Ks,depthBuffer:t})}function Ua(i,e,t){return new Ii({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Pn,blending:wr,depthTest:!1,depthWrite:!1})}function hx(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${od}u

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
	`)}function fx(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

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
	`)}function dx(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ox}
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
	`)}function zf(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gf(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function px(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===nl||d===il)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let m=new Na(p.height);return m.fromEquirectangularTexture(i,h),e.set(h,m),h.addEventListener("dispose",u),o(m.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===nl||d===il,m=d===Cr||d===bs;if(p||m){let x=t.get(h),g=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new As(i)),x=p?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let y=h.image;return p&&y&&y.height>0||m&&y&&c(y)?(n===null&&(n=new As(i)),x=p?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",l),x.texture):null}}}return h}function o(h,d){return d===nl?h.mapping=Cr:d===il&&(h.mapping=bs),h}function c(h){let d=0,p=6;for(let m=0;m<p;m++)h[m]!==void 0&&d++;return d===p}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xs("WebGLRenderer: "+n+" extension not supported."),r}}}function gx(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let m=s.get(p);m&&(e.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function u(p,m){return r[m.id]!==void 0||(m.addEventListener("dispose",o),r[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function l(p){let m=p.attributes;for(let x in m)e.update(m[x],i.ARRAY_BUFFER)}function f(p){let m=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let y=m!==null?m.array.length:x.array.length/3-1,M=x.count>=65535?na:ta,_=new M(Math.ceil(y/3)*6,1),T=_.array;if(m!==null){let v=m.array;g=m.version;for(let A=0,L=0;A<y;A+=3){let R=v[A+0],U=v[A+1],B=v[A+2];T[L++]=R,T[L++]=U,T[L++]=U,T[L++]=B,T[L++]=B,T[L++]=R}}else{g=x.version;for(let v=0,A=0;v<y;v+=3){let L=v+0,R=v+1,U=v+2;T[A++]=L,T[A++]=R,T[A++]=R,T[A++]=U,T[A++]=U,T[A++]=L}}_.version=g;let b=s.get(p);b&&e.remove(b),s.set(p,_)}function h(p){let m=s.get(p);if(m){let x=p.index;x!==null&&m.version<x.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let m=r[p].deref();m!==void 0&&c(m)}}return{get:u,update:l,getWireframeAttribute:h,dispose:d}}function xx(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,h){i.drawElements(n,h,s,f*a),t.update(h,n,1)}function u(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*a,d),t.update(h,n,d))}function l(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x];t.update(m,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function _x(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function yx(i,e,t){let n=new WeakMap,r=new en;function s(a,o,c){let u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=l!==void 0?l.length:0,h=n.get(o);if(h===void 0||h.count!==f){let L=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),m===!0&&(M=3);let _=o.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*T*4*f),v=new Qs(b,_,T,f);v.type=ui,v.needsUpdate=!0;let A=M*4;for(let R=0;R<f;R++){let U=x[R],B=g[R],te=y[R],I=_*T*4*R;for(let Y=0;Y<U.count;Y++){let q=Y*A;d===!0&&(r.fromBufferAttribute(U,Y),b[I+q+0]=r.x,b[I+q+1]=r.y,b[I+q+2]=r.z,b[I+q+3]=0),p===!0&&(r.fromBufferAttribute(B,Y),b[I+q+4]=r.x,b[I+q+5]=r.y,b[I+q+6]=r.z,b[I+q+7]=0),m===!0&&(r.fromBufferAttribute(te,Y),b[I+q+8]=r.x,b[I+q+9]=r.y,b[I+q+10]=r.z,b[I+q+11]=te.itemSize===4?r.w:1)}}h={count:f,texture:v,size:new Ee(_,T)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let m=0;m<u.length;m++)d+=u[m];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function vx(i,e,t,n,r){let s=new WeakMap;function a(u){let l=r.render.frame,f=u.geometry,h=e.get(u,f);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,l))),u.isSkinnedMesh){let d=u.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function c(u){let l=u.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}var Mx={[tu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[ba]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function Sx(i,e,t,n,r,s){let a=new jn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,u=null,l=new rn;l.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Tt(l,f),d=new Sa(-1,1,1,-1,0,1),p=null,m=null,x=!1,g,y=null,M=[],_=!1;this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),c!==null&&c.setSize(T,b);for(let v=0;v<M.length;v++){let A=M[v];A.setSize&&A.setSize(T,b)}},this.setEffects=function(T){M=T,_=M.length>0&&M[0].isRenderPass===!0;let b=a.width,v=a.height;M.length>0&&o===null&&(o=new jn(b,v,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),c=new jn(b,v,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let A=r===!0&&M.some(L=>L.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&u===null&&(u=new Xi(b,v),s===!0&&(u.format=Zi,u.type=Ir)),a.dispose(),a.depthTexture=A?u:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let L=0;L<M.length;L++){let R=M[L];R.setSize&&R.setSize(b,v),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(T,b){if(x||T.toneMapping===Di&&M.length===0)return!1;if(y=b,b!==null){let v=b.width,A=b.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return _===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Di,!0},this.hasRenderPass=function(){return _},this.end=function(T,b){T.toneMapping=g,x=!0;let v=a,A=o;for(let L=0;L<M.length;L++){let R=M[L];R.enabled!==!1&&(R.render(T,A,v,b),R.needsSwap!==!1&&(v=A,A=A===o?c:o))}if(p!==T.outputColorSpace||m!==T.toneMapping){p=T.outputColorSpace,m=T.toneMapping,f.defines={},Pt.getTransfer(p)===zt&&(f.defines.SRGB_TRANSFER="");let L=Mx[m];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(h,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var cd=new Gn,ud=new Xi(1,1),hd=new oa(1),fd=new Qs,dd=new Po,pd=new aa,Hf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),Yf=new Float32Array(4);function ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Hf[r];if(s===void 0&&(s=new Float32Array(r),Hf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yl(i,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),xn(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),xn(t,n)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),xn(t,n)}}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function ql(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function Bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ql(ud):s=cd,t.setTexture2D(e||s,r)}function Ox(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||dd,r)}function zx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ql(hd):s=pd,t.setTextureCube(e||s,r)}function Gx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||fd,r)}function Hx(i){switch(i){case 5126:return bx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return wx;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Ix;case 35667:case 35671:return Px;case 35668:case 35672:return Dx;case 35669:case 35673:return Lx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Vx(i,e){i.uniform1fv(this.addr,e)}function Wx(i,e){let t=ws(e,this.size,2);i.uniform2fv(this.addr,t)}function Xx(i,e){let t=ws(e,this.size,3);i.uniform3fv(this.addr,t)}function Yx(i,e){let t=ws(e,this.size,4);i.uniform4fv(this.addr,t)}function qx(i,e){let t=ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zx(i,e){let t=ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kx(i,e){let t=ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jx(i,e){i.uniform1iv(this.addr,e)}function $x(i,e){i.uniform2iv(this.addr,e)}function jx(i,e){i.uniform3iv(this.addr,e)}function Qx(i,e){i.uniform4iv(this.addr,e)}function e_(i,e){i.uniform1uiv(this.addr,e)}function t_(i,e){i.uniform2uiv(this.addr,e)}function n_(i,e){i.uniform3uiv(this.addr,e)}function i_(i,e){i.uniform4uiv(this.addr,e)}function r_(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql(ud):a=cd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function s_(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||dd,s[a])}function a_(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ql(hd):a=pd;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function o_(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||fd,s[a])}function l_(i){switch(i){case 5126:return Vx;case 35664:return Wx;case 35665:return Xx;case 35666:return Yx;case 35674:return qx;case 35675:return Zx;case 35676:return Kx;case 5124:case 35670:return Jx;case 35667:case 35671:return $x;case 35668:case 35672:return jx;case 35669:case 35673:return Qx;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hx(t.type)}},Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function qf(i,e){i.seq.push(e),i.map[e.id]=e}function c_(i,e,t){let n=i.name,r=n.length;for(Cu.lastIndex=0;;){let s=Cu.exec(n),a=Cu.lastIndex,o=s[1],c=s[2]==="]",u=s[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===r){qf(t,u===void 0?new Pu(o,i,e):new Du(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Lu(o),qf(t,f)),t=f}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);c_(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var u_=37297,h_=0;function f_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Kf=new gt;function d_(i){Pt._getMatrix(Kf,Pt.workingColorSpace,i);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case Js:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+f_(i.getShaderSource(e),o)}else return s}function p_(i,e){let t=d_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m_={[tu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[ba]:"ACESFilmic",[su]:"AgX",[au]:"Neutral",[ru]:"Custom"};function g_(i,e){let t=m_[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new z;function x_(){Pt.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function y_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function La(i){return i!==""}function $f(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(M_,S_)}function S_(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nu(t)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(b_,E_)}function E_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ed(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var T_={[Ar]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function A_(i){return T_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w_={[bs]:"ENVMAP_MODE_REFRACTION"};function R_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C_={[tl]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function I_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C_[i.combine]||"ENVMAP_BLENDING_NONE"}function P_(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=A_(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=R_(t),f=I_(t),h=__(t),d=y_(s),p=r.createProgram(),m,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),x.length>0&&(x+=`
`)):(m=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),x=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?St.tonemapping_pars_fragment:"",t.toneMapping!==Di?g_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,p_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),a=Nu(a),a=$f(a,t),a=jf(a,t),o=Nu(o),o=$f(o,t),o=jf(o,t),a=Qf(a),o=Qf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+m+a,M=g+x+o,_=Zf(r,r.VERTEX_SHADER,y),T=Zf(r,r.FRAGMENT_SHADER,M);r.attachShader(p,_),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function b(R){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(p)||"",B=r.getShaderInfoLog(_)||"",te=r.getShaderInfoLog(T)||"",I=U.trim(),Y=B.trim(),q=te.trim(),G=!0,oe=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,_,T);else{let W=Jf(r,_,"vertex"),ie=Jf(r,T,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+W+`
`+ie)}else I!==""?ut("WebGLProgram: Program Info Log:",I):(Y===""||q==="")&&(oe=!1);oe&&(R.diagnostics={runnable:G,programLog:I,vertexShader:{log:Y,prefix:m},fragmentShader:{log:q,prefix:x}})}r.deleteShader(_),r.deleteShader(T),v=new Ts(r,p),A=v_(r,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let A;this.getAttributes=function(){return A===void 0&&b(this),A};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(p,u_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var D_=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};function L_(i){return i===hr||i===Ca||i===Ia}function N_(i,e,t,n,r,s){let a=new ea,o=new Uu,c=new Set,u=[],l=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,A,L,R,U,B){let te=R.fog,I=U.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||Y,q),oe=h[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&ut("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,he=ie!==void 0?ie.length:0,xe=0;I.morphAttributes.position!==void 0&&(xe=1),I.morphAttributes.normal!==void 0&&(xe=2),I.morphAttributes.color!==void 0&&(xe=3);let Ne,ae,Te,Oe;if(oe){let ue=Ni[oe];Ne=ue.vertexShader,ae=ue.fragmentShader}else{Ne=v.vertexShader,ae=v.fragmentShader;let ue=o.getVertexShaderStage(v),He=o.getFragmentShaderStage(v);o.update(v,ue,He),Te=ue.id,Oe=He.id}let Qe=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ye=U.isInstancedMesh===!0,Rt=U.isBatchedMesh===!0,et=!!v.map,Xe=!!v.matcap,ct=!!G,pe=ct&&G.isPMREMTexture===!0,De=!!v.aoMap,ge=!!v.lightMap,Re=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,nt=!!v.displacementMap,Be=!!v.emissiveMap,st=!!v.metalnessMap,_e=!!v.roughnessMap,yt=v.anisotropy>0,O=v.clearcoat>0,Vt=v.diffuseRoughness>0,pt=v.dispersion>0,It=v.retroreflectivity>0,Ce=v.iridescence>0,qt=v.sheen>0,H=v.transmission>0,V=yt&&!!v.anisotropyMap,E=O&&!!v.clearcoatMap,S=O&&!!v.clearcoatNormalMap,F=O&&!!v.clearcoatRoughnessMap,Z=Vt&&!!v.diffuseRoughnessMap,J=Ce&&!!v.iridescenceMap,Q=Ce&&!!v.iridescenceThicknessMap,le=qt&&!!v.sheenColorMap,X=qt&&!!v.sheenRoughnessMap,$=!!v.specularMap,ce=!!v.specularColorMap,P=!!v.specularIntensityMap,ee=H&&!!v.transmissionMap,se=H&&!!v.thicknessMap,be=!!v.gradientMap,ye=!!v.alphaMap,Ae=v.alphaTest>0,Le=!!v.alphaHash,Ze=!!v.extensions,Me=Di;v.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(Me=i.toneMapping);let $e=pe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,me={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:ae,defines:v.defines,customVertexShaderID:Te,customFragmentShaderID:Oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Rt,batchingColor:Rt&&U._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&U.instanceColor!==null,instancingMorph:Ye&&U.morphTexture!==null,outputColorSpace:Qe===null?i.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:et,matcap:Xe,envMap:ct,envMapMode:ct&&G.mapping,envMapPMREM:pe,envMapMaxLod:pe?$e.length-1:null,envMapSize:pe?$e[0].width:null,aoMap:De,lightMap:ge,bumpMap:Re,normalMap:de,displacementMap:nt,emissiveMap:Be,normalMapObjectSpace:de&&v.normalMapType===mf,normalMapTangentSpace:de&&v.normalMapType===Pa,packedNormalMap:de&&v.normalMapType===Pa&&L_(v.normalMap.format),metalnessMap:st,roughnessMap:_e,anisotropy:yt,anisotropyMap:V,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:F,diffuseRoughness:Vt,diffuseRoughnessMap:Z,dispersion:pt,retroreflection:It,iridescence:Ce,iridescenceMap:J,iridescenceThicknessMap:Q,sheen:qt,sheenColorMap:le,sheenRoughnessMap:X,specularMap:$,specularColorMap:ce,specularIntensityMap:P,transmission:H,transmissionMap:ee,thicknessMap:se,gradientMap:be,opaque:v.transparent===!1&&v.blending===Ss&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ae,alphaHash:Le,combine:v.combine,mapUv:et&&d(v.map.channel),aoMapUv:De&&d(v.aoMap.channel),lightMapUv:ge&&d(v.lightMap.channel),bumpMapUv:Re&&d(v.bumpMap.channel),normalMapUv:de&&d(v.normalMap.channel),displacementMapUv:nt&&d(v.displacementMap.channel),emissiveMapUv:Be&&d(v.emissiveMap.channel),metalnessMapUv:st&&d(v.metalnessMap.channel),roughnessMapUv:_e&&d(v.roughnessMap.channel),anisotropyMapUv:V&&d(v.anisotropyMap.channel),clearcoatMapUv:E&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(v.sheenRoughnessMap.channel),specularMapUv:$&&d(v.specularMap.channel),specularColorMapUv:ce&&d(v.specularColorMap.channel),specularIntensityMapUv:P&&d(v.specularIntensityMap.channel),transmissionMapUv:ee&&d(v.transmissionMap.channel),thicknessMapUv:se&&d(v.thicknessMap.channel),alphaMapUv:ye&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(de||yt),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(et||ye),fog:!!te,useFog:v.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Pe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:xe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.filter(ue=>ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:et&&v.map.isVideoTexture===!0&&Pt.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ci,flipSided:v.side===Pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function m(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)A.push(L),A.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(x(A,v),g(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function x(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let A=h[v.type],L;if(A){let R=Ni[A];L=Uf.clone(R.uniforms)}else L=v.uniforms;return L}function M(v,A){let L=l.get(A);return L!==void 0?++L.usedTimes:(L=new P_(i,A,v,r),u.push(L),l.set(A,L)),L}function _(v){if(--v.usedTimes===0){let A=u.indexOf(v);u[A]=u[u.length-1],u.pop(),l.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:T,programs:u,dispose:b}}function U_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function F_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,m,x,g){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=a(h),y.groupOrder=m,y.renderOrder=h.renderOrder,y.z=x,y.group=g),e++,y}function c(h,d,p,m,x,g,y){y.reversedDepth===!0&&(x=-x);let M=o(h,d,p,m,x,g);p.transmission>0?n.push(M):p.transparent===!0?r.push(M):t.push(M)}function u(h,d,p,m,x,g){let y=o(h,d,p,m,x,g);p.transmission>0?n.unshift(y):p.transparent===!0?r.unshift(y):t.unshift(y)}function l(h,d){t.length>1&&t.sort(h||F_),n.length>1&&n.sort(d||td),r.length>1&&r.sort(d||td)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:f,sort:l}}function k_(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new nd,i.set(n,[a])):r>=s.length?(a=new nd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new ht};break;case"SpotLight":t={position:new z,direction:new z,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var z_=0;function G_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H_(i){let e=new B_,t=O_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new z);let r=new z,s=new Bt,a=new Bt;function o(u){let l=0,f=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,p=0,m=0,x=0,g=0,y=0,M=0,_=0,T=0,b=0,v=0,A=0,L=0,R=0;u.sort(G_);for(let B=0,te=u.length;B<te;B++){let I=u[B],Y=I.color,q=I.intensity,G=I.distance,oe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hr?oe=I.shadow.map.texture:oe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)l+=Y.r*q,f+=Y.g*q,h+=Y.b*q;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],q);R++}else if(I.isSunLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,he=t.get(I);he.shadowIntensity=ie.intensity,he.shadowBias=ie.bias,he.shadowNormalBias=ie.normalBias,he.shadowRadius=ie.radius,he.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[p]=he,n.sunShadowMap[p]=oe;let xe=ie.getViewportCount();for(let Ne=0;Ne<xe;Ne++)n.sunShadowMatrix[m+Ne]=ie.getMatrix(Ne),n.sunShadowCascade[m+Ne]=ie._cascadeData[Ne];m+=xe,p++}n.sun[d]=W,d++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,he=t.get(I);he.shadowIntensity=ie.intensity,he.shadowBias=ie.bias,he.shadowNormalBias=ie.normalBias,he.shadowRadius=ie.radius,he.shadowMapSize=ie.mapSize,n.directionalShadow[x]=he,n.directionalShadowMap[x]=oe,n.directionalShadowMatrix[x]=I.shadow.matrix,T++}n.directional[x]=W,x++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(Y).multiplyScalar(q),W.distance=G,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[y]=W;let ie=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,ie.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[y]=ie.matrix,I.castShadow){let he=t.get(I);he.shadowIntensity=ie.intensity,he.shadowBias=ie.bias,he.shadowNormalBias=ie.normalBias,he.shadowRadius=ie.radius,he.shadowMapSize=ie.mapSize,n.spotShadow[y]=he,n.spotShadowMap[y]=oe,v++}y++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(Y).multiplyScalar(q),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=W,M++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let ie=I.shadow,he=t.get(I);he.shadowIntensity=ie.intensity,he.shadowBias=ie.bias,he.shadowNormalBias=ie.normalBias,he.shadowRadius=ie.radius,he.shadowMapSize=ie.mapSize,he.shadowCameraNear=ie.camera.near,he.shadowCameraFar=ie.camera.far,n.pointShadow[g]=he,n.pointShadowMap[g]=oe,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(q),W.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[_]=W,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=f,n.ambient[2]=h;let U=n.hash;(U.sunLength!==d||U.directionalLength!==x||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==M||U.hemiLength!==_||U.numSunShadows!==p||U.numDirectionalShadows!==T||U.numPointShadows!==b||U.numSpotShadows!==v||U.numSpotMaps!==A||U.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=x,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-L,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,U.sunLength=d,U.directionalLength=x,U.pointLength=g,U.spotLength=y,U.rectAreaLength=M,U.hemiLength=_,U.numSunShadows=p,U.numDirectionalShadows=T,U.numPointShadows=b,U.numSpotShadows=v,U.numSpotMaps=A,U.numLightProbes=R,n.version=z_++)}function c(u,l){let f=0,h=0,d=0,p=0,m=0,x=0,g=l.matrixWorldInverse;for(let y=0,M=u.length;y<M;y++){let _=u[y];if(_.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function id(i){let e=new H_(i),t=[],n=[],r=[];function s(f){l.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function u(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:l,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function V_(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new id(i),e.set(r,[o])):s>=a.length?(o=new id(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],q_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],rd=new Bt,Da=new z,Iu=new z;function Z_(i,e,t){let n=new nr,r=new Ee,s=new Ee,a=new en,o=new Go,c=new Ho,u={},l=t.maxTextureSize,f={[ur]:Pn,[Pn]:ur,[ci]:ci},h=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new rn;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Tt(p,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let g=this.type;this.render=function(b,v,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===Xh&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(wr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let te=g!==this.type;te&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Y=>Y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Y=b.length;I<Y;I++){let q=b[I],G=q.shadow;if(G===void 0){ut("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let oe=G.getFrameExtents();r.multiply(oe),s.copy(G.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/oe.x),r.x=s.x*oe.x,G.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/oe.y),r.y=s.y*oe.y,G.mapSize.y=s.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||te===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ms){if(q.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new jn(r.x,r.y,{format:hr,type:Mi,minFilter:zn,magFilter:zn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Xi(r.x,r.y,ui),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=Wi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn}else q.isPointLight?(G.map=new Na(r.x),G.map.depthTexture=new oa(r.x,vi)):(G.map=new jn(r.x,r.y),G.map.depthTexture=new Xi(r.x,r.y,vi)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=Wi,this.type===Ar?(G.map.depthTexture.compareFunction=W?mu:pu,G.map.depthTexture.minFilter=zn,G.map.depthTexture.magFilter=zn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let ie=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,A);let he=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:A.layers;for(let xe=0;xe<ie;xe++){let Ne=G.getCamera(xe);if(q.isPointLight){let ae=G.camera,Te=G.matrix,Oe=q.distance||ae.far;Oe!==ae.far&&(ae.far=Oe,ae.updateProjectionMatrix()),Da.setFromMatrixPosition(q.matrixWorld),ae.position.copy(Da),Iu.copy(ae.position),Iu.add(Y_[xe]),ae.up.copy(q_[xe]),ae.lookAt(Iu),ae.updateMatrixWorld(),Te.makeTranslation(-Da.x,-Da.y,-Da.z),rd.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),G._frustum.setFromProjectionMatrix(rd,ae.coordinateSystem,ae.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(G.map),i.clear());let ae=G.getViewport(xe);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),B.viewport(a)}n=G.getFrustum(xe),_(v,A,Ne,q,he,this.type)}G.isPointLightShadow!==!0&&this.type===Ms&&y(G,A),G.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(L,R,U)};function y(b,v){let A=e.update(m);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new jn(r.x,r.y,{format:hr,type:Mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,A,h,m,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,A,d,m,null)}function M(b,v,A,L){let R=null,U=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=A.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=R.uuid,te=v.uuid,I=u[B];I===void 0&&(I={},u[B]=I);let Y=I[te];Y===void 0&&(Y=R.clone(),I[te]=Y,v.addEventListener("dispose",T)),R=Y}if(R.visible=v.visible,R.wireframe=v.wireframe,L===Ms?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,A.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=A}return R}function _(b,v,A,L,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Ms)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let I=e.update(b),Y=b.material;if(Array.isArray(Y)){let q=I.groups;for(let G=0,oe=q.length;G<oe;G++){let W=q[G],ie=Y[W.materialIndex];if(ie&&ie.visible){let he=M(b,ie,L,U);b.onBeforeShadow(i,b,v,A,I,he,W),i.renderBufferDirect(A,null,I,he,b,W),b.onAfterShadow(i,b,v,A,I,he,W)}}}else if(Y.visible){let q=M(b,Y,L,U);b.onBeforeShadow(i,b,v,A,I,q,null),i.renderBufferDirect(A,null,I,q,b,null),b.onAfterShadow(i,b,v,A,I,q,null)}}let te=b.children;for(let I=0,Y=te.length;I<Y;I++)_(te[I],v,A,L,R,U)}function T(b){b.target.removeEventListener("dispose",T);for(let A in u){let L=u[A],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function K_(i,e){function t(){let P=!1,ee=new en,se=null,be=new en(0,0,0,0);return{setMask:function(ye){se!==ye&&!P&&(i.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){P=ye},setClear:function(ye,Ae,Le,Ze,Me){Me===!0&&(ye*=Ze,Ae*=Ze,Le*=Ze),ee.set(ye,Ae,Le,Ze),be.equals(ee)===!1&&(i.clearColor(ye,Ae,Le,Ze),be.copy(ee))},reset:function(){P=!1,se=null,be.set(-1,0,0,0)}}}function n(){let P=!1,ee=!1,se=null,be=null,ye=null;return{setReversed:function(Ae){if(ee!==Ae){let Le=e.get("EXT_clip_control");Ae?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ee=Ae;let Ze=ye;ye=null,this.setClear(Ze)}},getReversed:function(){return ee},setTest:function(Ae){Ae?Pe(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(Ae){se!==Ae&&!P&&(i.depthMask(Ae),se=Ae)},setFunc:function(Ae){if(ee&&(Ae=Tf[Ae]),be!==Ae){switch(Ae){case yo:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ae}},setLocked:function(Ae){P=Ae},setClear:function(Ae){ye!==Ae&&(ye=Ae,ee&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){P=!1,se=null,be=null,ye=null,ee=!1}}}function r(){let P=!1,ee=null,se=null,be=null,ye=null,Ae=null,Le=null,Ze=null,Me=null;return{setTest:function($e){P||($e?Pe(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function($e){ee!==$e&&!P&&(i.stencilMask($e),ee=$e)},setFunc:function($e,me,ue){(se!==$e||be!==me||ye!==ue)&&(i.stencilFunc($e,me,ue),se=$e,be=me,ye=ue)},setOp:function($e,me,ue){(Ae!==$e||Le!==me||Ze!==ue)&&(i.stencilOp($e,me,ue),Ae=$e,Le=me,Ze=ue)},setLocked:function($e){P=$e},setClear:function($e){Me!==$e&&(i.clearStencil($e),Me=$e)},reset:function(){P=!1,ee=null,se=null,be=null,ye=null,Ae=null,Le=null,Ze=null,Me=null}}}let s=new t,a=new n,o=new r,c={},u=new WeakMap,l={},f={},h={},d=new WeakMap,p=[],m=null,x=!1,g=null,y=null,M=null,_=null,T=null,b=null,v=null,A=new ht(0,0,0),L=0,R=!1,U=null,B=null,te=null,I=null,Y=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,oe=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=oe>=1):W.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=oe>=2);let ie=null,he={},xe=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),ae=new en().fromArray(xe),Te=new en().fromArray(Ne);function Oe(P,ee,se,be){let ye=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(P,Ae),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<se;Le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ee+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Ae}let Qe={};Qe[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Qe[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Qe[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(i.DEPTH_TEST),a.setFunc(ns),Re(!1),de(Kc),Pe(i.CULL_FACE),De(wr);function Pe(P){l[P]!==!0&&(i.enable(P),l[P]=!0)}function Ye(P){l[P]!==!1&&(i.disable(P),l[P]=!1)}function Rt(P,ee){return h[P]!==ee?(i.bindFramebuffer(P,ee),h[P]=ee,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ee),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function et(P,ee){let se=p,be=!1;if(P){se=d.get(ee),se===void 0&&(se=[],d.set(ee,se));let ye=P.textures;if(se.length!==ye.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Le=ye.length;Ae<Le;Ae++)se[Ae]=i.COLOR_ATTACHMENT0+Ae;se.length=ye.length,be=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,be=!0);be&&i.drawBuffers(se)}function Xe(P){return m!==P?(i.useProgram(P),m=P,!0):!1}let ct={[Rr]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};ct[Kh]=i.MIN,ct[Jh]=i.MAX;let pe={[$h]:i.ZERO,[jh]:i.ONE,[Qh]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[eu]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function De(P,ee,se,be,ye,Ae,Le,Ze,Me,$e){if(P===wr){x===!0&&(Ye(i.BLEND),x=!1);return}if(x===!1&&(Pe(i.BLEND),x=!0),P!==Yh){if(P!==g||$e!==R){if((y!==Rr||T!==Rr)&&(i.blendEquation(i.FUNC_ADD),y=Rr,T=Rr),$e)switch(P){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jc:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",P);break}M=null,_=null,b=null,v=null,A.set(0,0,0),L=0,g=P,R=$e}return}ye=ye||ee,Ae=Ae||se,Le=Le||be,(ee!==y||ye!==T)&&(i.blendEquationSeparate(ct[ee],ct[ye]),y=ee,T=ye),(se!==M||be!==_||Ae!==b||Le!==v)&&(i.blendFuncSeparate(pe[se],pe[be],pe[Ae],pe[Le]),M=se,_=be,b=Ae,v=Le),(Ze.equals(A)===!1||Me!==L)&&(i.blendColor(Ze.r,Ze.g,Ze.b,Me),A.copy(Ze),L=Me),g=P,R=!1}function ge(P,ee){P.side===ci?Ye(i.CULL_FACE):Pe(i.CULL_FACE);let se=P.side===Pn;ee&&(se=!se),Re(se),P.blending===Ss&&P.transparent===!1?De(wr):De(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let be=P.stencilWrite;o.setTest(be),be&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Be(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function de(P){P!==Vh?(Pe(i.CULL_FACE),P!==B&&(P===Kc?i.cullFace(i.BACK):P===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),B=P}function nt(P){P!==te&&(G&&i.lineWidth(P),te=P)}function Be(P,ee,se){P?(Pe(i.POLYGON_OFFSET_FILL),(I!==ee||Y!==se)&&(I=ee,Y=se,a.getReversed()&&(ee=-ee,se=-se),i.polygonOffset(ee,se))):Ye(i.POLYGON_OFFSET_FILL)}function st(P){P?Pe(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function _e(P){P===void 0&&(P=i.TEXTURE0+q-1),ie!==P&&(i.activeTexture(P),ie=P)}function yt(P,ee,se){se===void 0&&(ie===null?se=i.TEXTURE0+q-1:se=ie);let be=he[se];be===void 0&&(be={type:void 0,texture:void 0},he[se]=be),(be.type!==P||be.texture!==ee)&&(ie!==se&&(i.activeTexture(se),ie=se),i.bindTexture(P,ee||Qe[P]),be.type=P,be.texture=ee)}function O(){let P=he[ie];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function It(){try{i.texSubImage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function V(){try{i.texStorage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function S(){try{i.texImage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function F(){try{i.texImage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function Z(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function J(P,ee){f[P]!==ee&&(i.pixelStorei(P,ee),f[P]=ee)}function Q(P){ae.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ae.copy(P))}function le(P){Te.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Te.copy(P))}function X(P,ee){let se=u.get(ee);se===void 0&&(se=new WeakMap,u.set(ee,se));let be=se.get(P);be===void 0&&(be=i.getUniformBlockIndex(ee,P.name),i.uniformBlockBinding(ee,be,be),se.set(P,be))}function $(P,ee,se){let ye=u.get(ee).get(P);c[ye]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,se),c[ye]=se)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},f={},ie=null,he={},h={},c={},d=new WeakMap,p=[],m=null,x=!1,g=null,y=null,M=null,_=null,T=null,b=null,v=null,A=new ht(0,0,0),L=0,R=!1,U=null,B=null,te=null,I=null,Y=null,ae.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Pe,disable:Ye,bindFramebuffer:Rt,drawBuffers:et,useProgram:Xe,setBlending:De,setMaterial:ge,setFlipSided:Re,setCullFace:de,setLineWidth:nt,setPolygonOffset:Be,setScissorTest:st,activeTexture:_e,bindTexture:yt,unbindTexture:O,compressedTexImage2D:Vt,compressedTexImage3D:pt,texImage2D:S,texImage3D:F,pixelStorei:J,getParameter:Z,updateUBOMapping:X,uniformBlockBinding:$,texStorage2D:V,texStorage3D:E,texSubImage2D:It,texSubImage3D:Ce,compressedTexSubImage2D:qt,compressedTexSubImage3D:H,scissor:Q,viewport:le,reset:ce}}function J_(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ee,l=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,m=new FinalizationRegistry(E=>p.delete(E)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return x?new OffscreenCanvas(E,S):$s("canvas")}function y(E,S,F){let Z=1,J=V(E);if((J.width>F||J.height>F)&&(Z=F/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(Z*J.width),le=Math.floor(Z*J.height);h===void 0&&(h=g(Q,le));let X=S?g(Q,le):h;return X.width=Q,X.height=le,X.getContext("2d").drawImage(E,0,0,Q,le),ut("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Q+"x"+le+")."),X}else return"data"in E&&ut("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function M(E){return E.generateMipmaps}function _(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,S,F,Z,J,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let le;Z&&(le=e.get("EXT_texture_norm16"),le||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=S;if(S===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8),F===i.UNSIGNED_SHORT&&le&&(X=le.R16_EXT),F===i.SHORT&&le&&(X=le.R16_SNORM_EXT)),S===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),S===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8),F===i.UNSIGNED_SHORT&&le&&(X=le.RG16_EXT),F===i.SHORT&&le&&(X=le.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),S===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),S===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),S===i.RGB&&(F===i.UNSIGNED_SHORT&&le&&(X=le.RGB16_EXT),F===i.SHORT&&le&&(X=le.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),S===i.RGBA){let $=Q?Js:Pt.getTransfer(J);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=$===zt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&le&&(X=le.RGBA16_EXT),F===i.SHORT&&le&&(X=le.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(E,S){let F;return E?S===null||S===vi||S===Ir?F=i.DEPTH24_STENCIL8:S===ui?F=i.DEPTH32F_STENCIL8:S===Es&&(F=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===Ir?F=i.DEPTH_COMPONENT24:S===ui?F=i.DEPTH_COMPONENT32F:S===Es&&(F=i.DEPTH_COMPONENT16),F}function A(E,S){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==Sn&&E.minFilter!==zn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function L(E){let S=new WeakRef(E);n.get(E).__ref=S,p.add(S),m.register(E,S,S)}function R(E){let S=n.get(E).__ref;S!==void 0&&(p.delete(S),m.unregister(S))}function U(E){te(E.target)}function B(E){I(E.target)}function te(E){E.removeEventListener("dispose",U),R(E),q(E),E.isVideoTexture&&l.delete(E),E.isHTMLTexture&&f.delete(E)}function I(E){E.removeEventListener("dispose",B),R(E),oe(E)}function Y(){for(let E of p){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):te(S))}p.clear(),f.clear()}function q(E){let S=n.get(E);if(S.__webglInit===void 0)return;let F=E.source,Z=d.get(F);if(Z){let J=Z[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(E),Object.keys(Z).length===0&&d.delete(F)}n.remove(E)}function G(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let F=E.source,Z=d.get(F);delete Z[S.__cacheKey],a.memory.textures--}function oe(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&te(F),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let Q=0;Q<S.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=E.textures;for(let J=0,Q=Z.length;J<Q;J++){let le=n.get(Z[J]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(Z[J])}n.remove(E)}let W=0;function ie(){W=0}function he(){return W}function xe(E){W=E}function Ne(){let E=W;return E>=r.maxTextures&&ut("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,E}function ae(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function Te(E,S){let F=n.get(E);if(E.isVideoTexture&&qt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let Z=E.image;if(Z===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(F,E,S);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+S)}function Oe(E,S){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){ge(F,E,S);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+S)}function Qe(E,S){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){ge(F,E,S);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+S)}function Pe(E,S){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Re(F,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+S)}let Ye={[is]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},Rt={[Sn]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[rl]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},et={[xf]:i.NEVER,[gu]:i.ALWAYS,[_f]:i.LESS,[pu]:i.LEQUAL,[yf]:i.EQUAL,[mu]:i.GEQUAL,[vf]:i.GREATER,[Mf]:i.NOTEQUAL};function Xe(E,S){if(S.type===ui&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===zn||S.magFilter===rl||S.magFilter===Ea||S.magFilter===qi||S.minFilter===zn||S.minFilter===rl||S.minFilter===Ea||S.minFilter===qi)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ye[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ye[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ye[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Rt[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Rt[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Sn||S.minFilter!==Ea&&S.minFilter!==qi||S.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ct(E,S){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",U),L(S));let Z=S.source,J=d.get(Z);J===void 0&&(J={},d.set(Z,J));let Q=ae(S);if(Q!==E.__cacheKey){J[Q]===void 0&&(J[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[Q].usedTimes++;let le=J[E.__cacheKey];le!==void 0&&(J[E.__cacheKey].usedTimes--,le.usedTimes===0&&G(S)),E.__cacheKey=Q,E.__webglTexture=J[Q].texture}return F}function pe(E,S,F){return Math.floor(Math.floor(E/F)/S)}function De(E,S,F,Z){let Q=E.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,F,Z,S.data);else{Q.sort((P,ee)=>P.start-ee.start);let le=0;for(let P=1;P<Q.length;P++){let ee=Q[le],se=Q[P],be=ee.start+ee.count,ye=pe(se.start,S.width,4),Ae=pe(ee.start,S.width,4);se.start<=be+1&&ye===Ae&&pe(se.start+se.count-1,S.width,4)===ye?ee.count=Math.max(ee.count,se.start+se.count-ee.start):(++le,Q[le]=se)}Q.length=le+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let P=0,ee=Q.length;P<ee;P++){let se=Q[P],be=Math.floor(se.start/4),ye=Math.ceil(se.count/4),Ae=be%S.width,Le=Math.floor(be/S.width),Ze=ye,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Le,Ze,Me,F,Z,S.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function ge(E,S,F){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let J=ct(E,S),Q=S.source;t.bindTexture(Z,E.__webglTexture,i.TEXTURE0+F);let le=n.get(Q);if(Q.version!==le.__version||J===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Me=Pt.getPrimaries(Pt.workingColorSpace),$e=S.colorSpace===Ki?null:Pt.getPrimaries(S.colorSpace),me=S.colorSpace===Ki||Me===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let $=y(S.image,!1,r.maxTextureSize);$=H(S,$);let ce=s.convert(S.format,S.colorSpace),P=s.convert(S.type),ee=b(S.internalFormat,ce,P,S.normalized,S.colorSpace,S.isVideoTexture);Xe(Z,S);let se,be=S.mipmaps,ye=S.isVideoTexture!==!0,Ae=le.__version===void 0||J===!0,Le=Q.dataReady,Ze=A(S,$);if(S.isDepthTexture)ee=v(S.format===Zi,S.type),Ae&&(ye?t.texStorage2D(i.TEXTURE_2D,1,ee,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,ce,P,null));else if(S.isDataTexture)if(be.length>0){ye&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,be[0].width,be[0].height);for(let Me=0,$e=be.length;Me<$e;Me++)se=be[Me],ye?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,ce,P,se.data):t.texImage2D(i.TEXTURE_2D,Me,ee,se.width,se.height,0,ce,P,se.data);S.generateMipmaps=!1}else ye?(Ae&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,$.width,$.height),Le&&De(S,$,ce,P)):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,ce,P,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ee,be[0].width,be[0].height,$.depth);for(let Me=0,$e=be.length;Me<$e;Me++)if(se=be[Me],S.format!==Si)if(ce!==null)if(ye){if(Le)if(S.layerUpdates.size>0){let me=bu(se.width,se.height,S.format,S.type);for(let ue of S.layerUpdates){let He=se.data.subarray(ue*me/se.data.BYTES_PER_ELEMENT,(ue+1)*me/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ue,se.width,se.height,1,ce,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,se.width,se.height,$.depth,ce,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ee,se.width,se.height,$.depth,0,se.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,se.width,se.height,$.depth,ce,P,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ee,se.width,se.height,$.depth,0,ce,P,se.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,be[0].width,be[0].height);for(let Me=0,$e=be.length;Me<$e;Me++)se=be[Me],S.format!==Si?ce!==null?ye?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,ce,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ee,se.width,se.height,0,se.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,ce,P,se.data):t.texImage2D(i.TEXTURE_2D,Me,ee,se.width,se.height,0,ce,P,se.data)}else if(S.isDataArrayTexture)if(ye){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ee,$.width,$.height,$.depth),Le)if(S.layerUpdates.size>0){let Me=bu($.width,$.height,S.format,S.type);for(let $e of S.layerUpdates){let me=$.data.subarray($e*Me/$.data.BYTES_PER_ELEMENT,($e+1)*Me/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,$.width,$.height,1,ce,P,me)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ce,P,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,ce,P,$.data);else if(S.isData3DTexture)ye?(Ae&&t.texStorage3D(i.TEXTURE_3D,Ze,ee,$.width,$.height,$.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ce,P,$.data)):t.texImage3D(i.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,ce,P,$.data);else if(S.isFramebufferTexture){if(Ae)if(ye)t.texStorage2D(i.TEXTURE_2D,Ze,ee,$.width,$.height);else{let Me=$.width,$e=$.height;for(let me=0;me<Ze;me++)t.texImage2D(i.TEXTURE_2D,me,ee,Me,$e,0,ce,P,null),Me>>=1,$e>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),$.parentNode!==Me){Me.appendChild($),f.add(S),Me.onpaint=$e=>{let me=$e.changedElements;for(let ue of f)me.includes(ue.image)&&(ue.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let me=i.RGBA,ue=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,me,ue,He,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(ye&&Ae){let Me=V(be[0]);t.texStorage2D(i.TEXTURE_2D,Ze,ee,Me.width,Me.height)}for(let Me=0,$e=be.length;Me<$e;Me++)se=be[Me],ye?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ce,P,se):t.texImage2D(i.TEXTURE_2D,Me,ee,ce,P,se);S.generateMipmaps=!1}else if(ye){if(Ae){let Me=V($);t.texStorage2D(i.TEXTURE_2D,Ze,ee,Me.width,Me.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,P,$)}else t.texImage2D(i.TEXTURE_2D,0,ee,ce,P,$);M(S)&&S.mipmapsAutoUpdate===!0&&_(Z),le.__version=Q.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Re(E,S,F){if(S.image.length!==6)return;let Z=ct(E,S),J=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let Q=n.get(J);if(J.version!==Q.__version||Z===!0){t.activeTexture(i.TEXTURE0+F);let le=Pt.getPrimaries(Pt.workingColorSpace),X=S.colorSpace===Ki?null:Pt.getPrimaries(S.colorSpace),$=S.colorSpace===Ki||le===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ce=S.isCompressedTexture||S.image[0].isCompressedTexture,P=S.image[0]&&S.image[0].isDataTexture,ee=[];for(let ue=0;ue<6;ue++)!ce&&!P?ee[ue]=y(S.image[ue],!0,r.maxCubemapSize):ee[ue]=P?S.image[ue].image:S.image[ue],ee[ue]=H(S,ee[ue]);let se=ee[0],be=s.convert(S.format,S.colorSpace),ye=s.convert(S.type),Ae=b(S.internalFormat,be,ye,S.normalized,S.colorSpace),Le=S.isVideoTexture!==!0,Ze=Q.__version===void 0||Z===!0,Me=J.dataReady,$e=A(S,se);Xe(i.TEXTURE_CUBE_MAP,S);let me;if(S.isDepthTexture){if(Ae=v(S.format===Zi,S.type),Ze)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,se.width,se.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ae,se.width,se.height,0,be,ye,null)}else if(ce){Le&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ae,se.width,se.height);for(let ue=0;ue<6;ue++){me=ee[ue].mipmaps;for(let He=0;He<me.length;He++){let ft=me[He];S.format!==Si?be!==null?Le?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,ft.width,ft.height,be,ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,Ae,ft.width,ft.height,0,ft.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,ft.width,ft.height,be,ye,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,Ae,ft.width,ft.height,0,be,ye,ft.data)}}}else{if(me=S.mipmaps,Le&&Ze){me.length>0&&$e++;let ue=V(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ae,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(P){Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee[ue].width,ee[ue].height,be,ye,ee[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ae,ee[ue].width,ee[ue].height,0,be,ye,ee[ue].data);for(let He=0;He<me.length;He++){let Ot=me[He].image[ue].image;Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,Ot.width,Ot.height,be,ye,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,Ae,Ot.width,Ot.height,0,be,ye,Ot.data)}}else{Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,be,ye,ee[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ae,be,ye,ee[ue]);for(let He=0;He<me.length;He++){let ft=me[He];Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,be,ye,ft.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,Ae,be,ye,ft.image[ue])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Q.__version=J.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function de(E,S,F,Z,J,Q){let le=s.convert(F.format,F.colorSpace),X=s.convert(F.type),$=b(F.internalFormat,le,X,F.normalized,F.colorSpace),ce=n.get(S),P=n.get(F);if(P.__renderTarget=S,!ce.__hasExternalTextures){let ee=Math.max(1,S.width>>Q),se=Math.max(1,S.height>>Q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,Q,$,ee,se,S.depth,0,le,X,null):t.texImage2D(J,Q,$,ee,se,0,le,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ce(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,P.__webglTexture,0,It(S)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,P.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(E,S,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let Z=S.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Q=v(S.stencilBuffer,J),le=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(S),Q,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,E)}else{let Z=S.textures;for(let J=0;J<Z.length;J++){let Q=Z[J],le=s.convert(Q.format,Q.colorSpace),X=s.convert(Q.type),$=b(Q.internalFormat,le,X,Q.normalized,Q.colorSpace);Ce(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(S),$,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(S),$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(E,S,F){let Z=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(S.depthTexture);J.__renderTarget=S;let Q=Z?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||Q.width!==S.width||Q.height!==S.height)&&(Q.width=S.width,Q.height=S.height,S.depthTexture.needsUpdate=!0),Z?Pe(S.depthTexture,0):Te(S.depthTexture,0);let le=J.__webglTexture,X=It(S),$=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,ce=S.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Wi)Ce(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,le,0);else if(S.depthTexture.format===Zi)Ce(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(E){let S=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=Z}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let Z=0;Z<6;Z++)Be(S.__webglFramebuffer[Z],E,Z);else E.texture.mipmaps.length>0?Be(S.__webglFramebuffer[0],E,0):Be(S.__webglFramebuffer,E,0);else if(F){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),nt(S.__webglDepthbuffer[Z],E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),nt(S.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(E,S,F){let Z=n.get(E);S!==void 0&&de(Z.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&st(E)}function yt(E){let S=E.texture,F=n.get(E),Z=n.get(S);E.addEventListener("dispose",B),L(E);let J=E.textures,Q=E.isWebGLCubeRenderTarget===!0,le=J.length>1;if(le||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,a.memory.textures++),Q){F.__webglFramebuffer=[];for(let X=0;X<6;X++)if(S.mipmaps.length>0){F.__webglFramebuffer[X]=[];for(let $=0;$<S.mipmaps.length;$++)F.__webglFramebuffer[X][$]=i.createFramebuffer()}else F.__webglFramebuffer[X]=i.createFramebuffer()}else{if(S.mipmaps.length>0){F.__webglFramebuffer=[];for(let X=0;X<S.mipmaps.length;X++)F.__webglFramebuffer[X]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(le)for(let X=0,$=J.length;X<$;X++){let ce=n.get(J[X]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Ce(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let X=0;X<J.length;X++){let $=J[X];F.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[X]);let ce=s.convert($.format,$.colorSpace),P=s.convert($.type),ee=b($.internalFormat,ce,P,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),se=It(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ee,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,F.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,S);for(let X=0;X<6;X++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)de(F.__webglFramebuffer[X][$],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else de(F.__webglFramebuffer[X],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);M(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(le){for(let X=0,$=J.length;X<$;X++){let ce=J[X],P=n.get(ce),ee=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ee=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),Xe(ee,ce),de(F.__webglFramebuffer,E,ce,i.COLOR_ATTACHMENT0+X,ee,0),M(ce)&&_(ee)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(X=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Z.__webglTexture),Xe(X,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)de(F.__webglFramebuffer[$],E,S,i.COLOR_ATTACHMENT0,X,$);else de(F.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,X,0);M(S)?_(X):S.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&st(E)}function O(E){let S=E.textures;for(let F=0,Z=S.length;F<Z;F++){let J=S[F];if(M(J)&&J.mipmapsAutoUpdate===!0){let Q=T(E),le=n.get(J).__webglTexture;t.bindTexture(Q,le),_(Q),t.unbindTexture()}}}let Vt=[];function pt(E){if(E.samples>0){if(Ce(E)===!1){let S=E.textures,F=E.width,Z=E.height,J=i.COLOR_BUFFER_BIT,Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(E),X=S.length>1;if(X)for(let ce=0;ce<S.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<S.length;ce++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let P=n.get(S[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,J,i.NEAREST),c===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+ce),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Vt.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ce=0;ce<S.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let P=n.get(S[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function It(E){return Math.min(r.maxSamples,E.samples)}function Ce(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qt(E){let S=a.render.frame;l.get(E)!==S&&(l.set(E,S),E.update())}function H(E,S){let F=E.colorSpace,Z=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Ks&&F!==Ki&&(Pt.getTransfer(F)===zt?(Z!==Si||J!==Yn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",F)),S}function V(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(u.width=E.naturalWidth||E.width,u.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(u.width=E.displayWidth,u.height=E.displayHeight):(u.width=E.width,u.height=E.height),u}this.allocateTextureUnit=Ne,this.resetTextureUnits=ie,this.getTextureUnits=he,this.setTextureUnits=xe,this.setTexture2D=Te,this.setTexture2DArray=Oe,this.setTexture3D=Qe,this.setTextureCube=Pe,this.rebindTextures=_e,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ce,this.dispose=Y}function $_(i,e){function t(n,r=Ki){let s,a=Pt.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Mi)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===du)return i.RGB;if(n===Si)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===hr)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===wa||n===Ra)if(a===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===_l||n===yl||n===vl||n===Ca||n===Ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gl||n===xl)return a===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_l)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return s.COMPRESSED_R11_EAC;if(n===vl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return s.COMPRESSED_RG11_EAC;if(n===Ml)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===El||n===Tl||n===Al||n===wl||n===Rl||n===Cl||n===Il||n===Pl||n===Dl||n===Ll||n===Nl||n===Ul)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Sl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===kl||n===Bl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fl)return a===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===zl||n===Ia||n===Gl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ol)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new la(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ii({vertexShader:j_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Ai{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,u=null,l=null,f=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",x=new ku,g={},y=t.getContextAttributes(),M=null,_=null,T=[],b=[],v=new Ee,A=null,L=null,R=new Cn;R.viewport=new en;let U=new Cn;U.viewport=new en;let B=[R,U],te=new Qo,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Te=T[ae];return Te===void 0&&(Te=new os,T[ae]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ae){let Te=T[ae];return Te===void 0&&(Te=new os,T[ae]=Te),Te.getGripSpace()},this.getHand=function(ae){let Te=T[ae];return Te===void 0&&(Te=new os,T[ae]=Te),Te.getHandSpace()};function q(ae){let Te=b.indexOf(ae.inputSource);if(Te===-1)return;let Oe=T[Te];Oe!==void 0&&(Oe.update(ae.inputSource,ae.frame,u||a),Oe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function G(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",oe);for(let ae=0;ae<T.length;ae++){let Te=b[ae];Te!==null&&(b[ae]=null,T[ae].disconnect(Te))}I=null,Y=null,x.reset();for(let ae in g)delete g[ae];if(e.setRenderTarget(M),d=null,h=null,f=null,r=null,_=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),L!==null){let ae=L.camera;ae.fov=L.fov,ae.zoom=L.zoom,ae.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ae){u=ae},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",G),r.addEventListener("inputsourceschange",oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Qe=null,Pe=null;y.depth&&(Pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=y.stencil?Zi:Wi,Qe=y.stencil?Ir:vi);let Ye={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Ye),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new jn(h.textureWidth,h.textureHeight,{format:Si,type:Yn,depthTexture:new Xi(h.textureWidth,h.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Oe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new jn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),Ne.setContext(r),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function oe(ae){for(let Te=0;Te<ae.removed.length;Te++){let Oe=ae.removed[Te],Qe=b.indexOf(Oe);Qe>=0&&(b[Qe]=null,T[Qe].disconnect(Oe))}for(let Te=0;Te<ae.added.length;Te++){let Oe=ae.added[Te],Qe=b.indexOf(Oe);if(Qe===-1){for(let Ye=0;Ye<T.length;Ye++)if(Ye>=b.length){b.push(Oe),Qe=Ye;break}else if(b[Ye]===null){b[Ye]=Oe,Qe=Ye;break}if(Qe===-1)break}let Pe=T[Qe];Pe&&Pe.connect(Oe)}}function W(ae,Te){Te===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Te.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let Te=ae.near,Oe=ae.far;x.texture!==null&&(x.depthNear>0&&(Te=x.depthNear),x.depthFar>0&&(Oe=x.depthFar)),te.near=U.near=R.near=Te,te.far=U.far=R.far=Oe,(I!==te.near||Y!==te.far)&&(r.updateRenderState({depthNear:te.near,depthFar:te.far}),I=te.near,Y=te.far),te.layers.mask=ae.layers.mask|6,R.layers.mask=te.layers.mask&-5,U.layers.mask=te.layers.mask&-3;let Qe=ae.parent,Pe=te.cameras;W(te,Qe);for(let Ye=0;Ye<Pe.length;Ye++)W(Pe[Ye],Qe);te.projectionMatrix.copy(R.projectionMatrix),te.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&ae.isPerspectiveCamera&&(L={camera:ae,fov:ae.fov,zoom:ae.zoom}),ie(ae,te,Qe)};function ie(ae,Te,Oe){Oe===null?ae.matrix.copy(Te.matrixWorld):(ae.matrix.copy(Oe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Te.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Te.projectionMatrix),ae.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Ro*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(ae){c=ae,h!==null&&(h.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(te)},this.getCameraTexture=function(ae){return g[ae]};let he=null;function xe(ae,Te){if(l=Te.getViewerPose(u||a),p=Te,l!==null){let Oe=l.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Qe=!1;Oe.length!==te.cameras.length&&(te.cameras.length=0,Qe=!0);for(let et=0;et<Oe.length;et++){let Xe=Oe[et],ct=null;if(d!==null)ct=d.getViewport(Xe);else{let De=f.getViewSubImage(h,Xe);ct=De.viewport,et===0&&(e.setRenderTargetTextures(_,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(_))}let pe=B[et];pe===void 0&&(pe=new Cn,pe.layers.enable(et),pe.viewport=new en,B[et]=pe),pe.matrix.fromArray(Xe.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Xe.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ct.x,ct.y,ct.width,ct.height),et===0&&(te.matrix.copy(pe.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),Qe===!0&&te.cameras.push(pe)}let Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let et=f.getDepthInformation(Oe[0]);et&&et.isValid&&et.texture&&x.init(et,r.renderState)}if(Pe&&Pe.includes("camera-access")&&m){e.state.unbindTexture(),f=n.getBinding();for(let et=0;et<Oe.length;et++){let Xe=Oe[et].camera;if(Xe){let ct=g[Xe];ct||(ct=new la,g[Xe]=ct);let pe=f.getCameraImage(Xe);ct.sourceTexture=pe}}}}for(let Oe=0;Oe<T.length;Oe++){let Qe=b[Oe],Pe=T[Oe];Qe!==null&&Pe!==void 0&&Pe.update(Qe,Te,u||a)}he&&he(ae,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),p=null}let Ne=new sd;Ne.setAnimationLoop(xe),this.setAnimationLoop=function(ae){he=ae},this.dispose=function(){}}},ey=new Bt,md=new gt;md.set(-1,0,0,0,1,0,0,0,1);function ty(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,vu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),f(x,g)):g.isMeshPhongMaterial?(s(x,g),l(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),h(x,g),g.isMeshPhysicalMaterial&&d(x,g,_)):g.isMeshMatcapMaterial?(s(x,g),p(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),m(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?c(x,g,y,M):g.isSpriteMaterial?u(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Pn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Pn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,_=y.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(md),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,y,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=M*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function h(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let y=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ny(i,e,t,n){let r={},s={};function a(y,M){let _=M.program;n.uniformBlockBinding(y,_,r[y.id])}function o(y,M){let _=r[y.id];_===void 0&&(p(y),_=c(y),r[y.id]=_,y.addEventListener("dispose",x));let T=M.program;n.updateUBOMapping(y,T);let b=e.render.frame;s[y.id]!==b&&(u(y),s[y.id]=b)}function c(y){let M=i.createBuffer(),_=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function u(y){let M=r[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,v=_.length;b<v;b++){let A=_[b];if(Array.isArray(A))for(let L=0,R=A.length;L<R;L++)l(A[L],b,L,T);else l(A,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(y,M,_,T){if(h(y,M,_,T)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let A=0;for(let L=0;L<v.length;L++){let R=v[L],U=m(R,!0);f(R,y.__data,A),A+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function h(y,M,_,T){let b=y.value,v=M+"_"+_;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let A=T[v],L=!1;for(let R=0;R<b.length;R++)d(b[R],A,R)===!0&&(L=!0);return L}return d(b,T,v)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let T=M[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,T=16;for(let v=0,A=M.length;v<A;v++){let L=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,U=L.length;R<U;R++){let B=L[R],te=Array.isArray(B.value)?B.value:[B.value],I=Array.isArray(M[v])||Array.isArray(B.value),Y=_;for(let G=0,oe=te.length;G<oe;G++){let W=te[G],ie=m(W,I),he=_%T,xe=he%ie.boundary,Ne=he+xe;_+=xe,Ne!==0&&T-Ne<ie.storage&&(_+=T-Ne),G===0&&(Y=_),_+=ie.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((_-Y)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Y}}let b=_%T;return b>0&&(_+=T-b),y.__size=_,y.__cache={},this}function m(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(y){let M=y.target;M.removeEventListener("dispose",x),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let y in r)i.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:g}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function ry(){return Li===null&&(Li=new sa(iy,16,16,hr,Mi),Li.name="DFG_LUT",Li.minFilter=zn,Li.magFilter=zn,Li.wrapS=Ei,Li.wrapT=Ei,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Xl=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=d,x=new Set([hl,ul,cl]),g=new Set([Yn,vi,Es,Ir,al,ol]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,b=null,v=[],A=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,te=null,I=null,Y=null;this._outputColorSpace=Fn;let q=0,G=0,oe=null,W=-1,ie=null,he=new en,xe=new en,Ne=null,ae=new ht(0),Te=0,Oe=t.width,Qe=t.height,Pe=1,Ye=null,Rt=null,et=new en(0,0,Oe,Qe),Xe=new en(0,0,Oe,Qe),ct=!1,pe=new nr,De=new Lo,ge=!1,Re=!1,de=new Bt,nt=new z,Be=new en,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function yt(){return oe===null?Pe:1}let O=n;function Vt(w,N){return t.getContext(w,N)}let pt,It,Ce,qt,H,V,E,S,F,Z,J,Q,le,X,$,ce,P,ee,se,be,ye,Ae,Le;try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ue,!1),O===null){let N="webgl2";if(O=Vt(N,w),O===null)throw Vt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(w){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),dt("WebGLRenderer: "+w.message),w}function Ze(){pt=new mx(O),pt.init(),ye=new $_(O,pt),It=new rx(O,pt,e,ye),Ce=new K_(O,pt),It.reversedDepthBuffer&&h&&Ce.buffers.depth.setReversed(!0),te=O.createFramebuffer(),I=O.createFramebuffer(),Y=O.createFramebuffer(),qt=new _x(O),H=new U_,V=new J_(O,pt,Ce,H,It,ye,qt),E=new px(R),S=new v0(O),Ae=new nx(O,S),F=new gx(O,S,qt,Ae),Z=new vx(O,F,S,Ae,qt),ee=new yx(O,It,V),$=new sx(H),J=new N_(R,E,pt,It,Ae,$),Q=new ty(R,H),le=new k_,X=new V_(pt),P=new tx(R,E,Ce,Z,p,c),ce=new Z_(R,Z,It),Le=new ny(O,qt,It,Ce),se=new ix(O,pt,qt),be=new xx(O,pt,qt),qt.programs=J.programs,R.capabilities=It,R.extensions=pt,R.properties=H,R.renderLists=le,R.shadowMap=ce,R.state=Ce,R.info=qt}m!==Yn&&(L=new Sx(m,t.width,t.height,o,r,s));let Me=new Bu(R,O);this.xr=Me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(w){w!==void 0&&(Pe=w,this.setSize(Oe,Qe,!1))},this.getSize=function(w){return w.set(Oe,Qe)},this.setSize=function(w,N,j=!0){if(Me.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=w,Qe=N,t.width=Math.floor(w*Pe),t.height=Math.floor(N*Pe),j===!0&&(t.style.width=w+"px",t.style.height=N+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Oe*Pe,Qe*Pe).floor()},this.setDrawingBufferSize=function(w,N,j){Oe=w,Qe=N,Pe=j,t.width=Math.floor(w*j),t.height=Math.floor(N*j),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(m===Yn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(he)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,N,j,K){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,N,j,K),Ce.viewport(he.copy(et).multiplyScalar(yt()).round())},this.getScissor=function(w){return w.copy(Xe)},this.setScissor=function(w,N,j,K){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,N,j,K),Ce.scissor(xe.copy(Xe).multiplyScalar(yt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(w){Ce.setScissorTest(ct=w)},this.setOpaqueSort=function(w){Ye=w},this.setTransparentSort=function(w){Rt=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,j=!0){let K=0;if(w){let ne=!1;if(oe!==null){let Fe=oe.texture.format;ne=x.has(Fe)}if(ne){let Fe=oe.texture.type,Ke=g.has(Fe),Ue=P.getClearColor(),Ge=P.getClearAlpha(),tt=Ue.r,mt=Ue.g,Et=Ue.b;Ke?(y[0]=tt,y[1]=mt,y[2]=Et,y[3]=Ge,O.clearBufferuiv(O.COLOR,0,y)):(M[0]=tt,M[1]=mt,M[2]=Et,M[3]=Ge,O.clearBufferiv(O.COLOR,0,M))}else K|=O.COLOR_BUFFER_BIT}N&&(K|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),P.dispose(),le.dispose(),X.dispose(),V.dispose(),H.dispose(),E.dispose(),Z.dispose(),F.dispose(),Ae.dispose(),Le.dispose(),J.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Zt),Me.removeEventListener("sessionend",fi),cn.stop()};function $e(w){w.preventDefault(),js("WebGLRenderer: Context Lost."),U=!0}function me(){js("WebGLRenderer: Context Restored."),U=!1;let w=qt.autoReset,N=ce.enabled,j=ce.autoUpdate,K=ce.needsUpdate,ne=ce.type;Ze(),qt.autoReset=w,ce.enabled=N,ce.autoUpdate=j,ce.needsUpdate=K,ce.type=ne}function ue(w){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){let N=w.target;N.removeEventListener("dispose",He),ft(N)}function ft(w){Ot(w),H.remove(w)}function Ot(w){let N=H.get(w).programs;N!==void 0&&(N.forEach(function(j){J.releaseProgram(j)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,j,K,ne,Fe){N===null&&(N=st);let Ke=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ue=_n(w,N,j,K,ne);Ce.setMaterial(K,Ke);let Ge=j.index,tt=1;if(K.wireframe===!0){if(Ge=F.getWireframeAttribute(j),Ge===void 0)return;tt=2}let mt=j.drawRange,Et=j.attributes.position,Je=mt.start*tt,At=(mt.start+mt.count)*tt;Fe!==null&&(Je=Math.max(Je,Fe.start*tt),At=Math.min(At,(Fe.start+Fe.count)*tt)),Ge!==null?(Je=Math.max(Je,0),At=Math.min(At,Ge.count)):Et!=null&&(Je=Math.max(Je,0),At=Math.min(At,Et.count));let tn=At-Je;if(tn<0||tn===1/0)return;Ae.setup(ne,K,Ue,j,Ge);let Yt,Gt=se;if(Ge!==null&&(Yt=S.get(Ge),Gt=be,Gt.setIndex(Yt)),ne.isMesh)K.wireframe===!0?(Ce.setLineWidth(K.wireframeLinewidth*yt()),Gt.setMode(O.LINES)):Gt.setMode(O.TRIANGLES);else if(ne.isLine){let yn=K.linewidth;yn===void 0&&(yn=1),Ce.setLineWidth(yn*yt()),ne.isLineSegments?Gt.setMode(O.LINES):ne.isLineLoop?Gt.setMode(O.LINE_LOOP):Gt.setMode(O.LINE_STRIP)}else ne.isPoints?Gt.setMode(O.POINTS):ne.isSprite&&Gt.setMode(O.TRIANGLES);if(ne.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let yn=ne._multiDrawStarts,je=ne._multiDrawCounts,vn=ne._multiDrawCount,Nt=Ge?S.get(Ge).bytesPerElement:1,Dn=H.get(K).currentProgram.getUniforms();for(let un=0;un<vn;un++)Dn.setValue(O,"_gl_DrawID",un),Gt.render(yn[un]/Nt,je[un])}else if(ne.isInstancedMesh)Gt.renderInstances(Je,tn,ne.count);else if(j.isInstancedBufferGeometry){let yn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,je=Math.min(j.instanceCount,yn);Gt.renderInstances(Je,tn,je)}else Gt.render(Je,tn)};function pn(w,N,j,K){B!==null&&w.isNodeMaterial&&B.setObject(K,w),ge===!0&&$.setState(w,j,!1),w.transparent===!0&&w.side===ci&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,xt(w,N,K),w.side=ur,w.needsUpdate=!0,xt(w,N,K),w.side=ci):xt(w,N,K)}this.compile=function(w,N,j=null){j===null&&(j=w),B!==null&&B.renderStart(w,N,j),b=X.get(j),b.init(N),A.push(b),j.traverseVisible(function(ne){ne.isLight&&ne.layers.test(N.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),w!==j&&w.traverseVisible(function(ne){ne.isLight&&ne.layers.test(N.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Re=this.localClippingEnabled,ge=$.init(this.clippingPlanes,Re),ge===!0&&$.setGlobalState(this.clippingPlanes,N),B!==null&&ce.render(b.state.shadowsArray,j,N);let K=new Set;return w.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Fe=ne.material;if(Fe)if(Array.isArray(Fe))for(let Ke=0;Ke<Fe.length;Ke++){let Ue=Fe[Ke];pn(Ue,j,N,ne),K.add(Ue)}else pn(Fe,j,N,ne),K.add(Fe)}),b=A.pop(),B!==null&&B.renderEnd(),K},this.compileAsync=function(w,N,j=null){let K=this.compile(w,N,j);return new Promise(ne=>{function Fe(){if(K.forEach(function(Ke){let Ge=H.get(Ke).currentProgram;(Ge===void 0||Ge.isReady())&&K.delete(Ke)}),K.size===0){ne(w);return}setTimeout(Fe,10)}pt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Wt=null;function Xt(w){Wt&&Wt(w)}function Zt(){cn.stop()}function fi(){cn.start()}let cn=new sd;cn.setAnimationLoop(Xt),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(w){Wt=w,Me.setAnimationLoop(w),w===null?cn.stop():cn.start()},Me.addEventListener("sessionstart",Zt),Me.addEventListener("sessionend",fi),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(w,N);let j=Me.enabled===!0&&Me.isPresenting===!0,K=L!==null&&(oe===null||j)&&L.begin(R,oe);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(N),N=Me.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,oe),b=X.get(w,A.length),b.init(N),b.state.textureUnits=V.getTextureUnits(),A.push(b),de.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?De.setFromArrayCamera(N):pe.setFromProjectionMatrix(de,si,N.reversedDepth),Re=this.localClippingEnabled,ge=$.init(this.clippingPlanes,Re),T=le.get(w,v.length),T.init(),v.push(T),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ke=R.xr.getDepthSensingMesh();Ke!==null&&di(Ke,N,-1/0,R.sortObjects)}di(w,N,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(b.state.lightsArray),R.sortObjects===!0&&T.sort(Ye,Rt),_e=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,_e&&P.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&$.beginShadows();let ne=b.state.shadowsArray;if(ce.render(ne,w,N),ge===!0&&$.endShadows(),(K&&L.hasRenderPass())===!1){let Ke=T.opaque,Ue=T.transmissive;if(b.setupLights(),N.isArrayCamera){let Ge=N.cameras;if(Ue.length>0)for(let tt=0,mt=Ge.length;tt<mt;tt++){let Et=Ge[tt];re(Ke,Ue,w,Et)}_e&&P.render(w);for(let tt=0,mt=Ge.length;tt<mt;tt++){let Et=Ge[tt];C(T,w,Et,Et.viewport)}}else Ue.length>0&&re(Ke,Ue,w,N),_e&&P.render(w),C(T,w,N)}oe!==null&&G===0&&(V.updateMultisampleRenderTarget(oe),V.updateRenderTargetMipmap(oe)),K&&L.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),Ae.resetDefaultState(),W=-1,ie=null,A.pop(),A.length>0?(b=A[A.length-1],V.setTextureUnits(b.state.textureUnits),ge===!0&&$.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,B!==null&&B.renderEnd()};function di(w,N,j,K){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Ke=N.isArrayCamera?De:pe;if(!w.frustumCulled||w.intersectsFrustum(Ke)){K&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(de);let Ue=Z.update(w),Ge=w.material;Ge.visible&&T.push(w,Ue,Ge,j,Be.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Ke=N.isArrayCamera?De:pe;if(!w.frustumCulled||w.intersectsFrustum(Ke)){let Ue=Z.update(w),Ge=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Be.copy(Ue.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(de)),Array.isArray(Ge)){let tt=Ue.groups;for(let mt=0,Et=tt.length;mt<Et;mt++){let Je=tt[mt],At=Ge[Je.materialIndex];At&&At.visible&&T.push(w,Ue,At,j,Be.z,Je,N)}}else Ge.visible&&T.push(w,Ue,Ge,j,Be.z,null,N)}}}let Fe=w.children;for(let Ke=0,Ue=Fe.length;Ke<Ue;Ke++)di(Fe[Ke],N,j,K)}function C(w,N,j,K){let{opaque:ne,transmissive:Fe,transparent:Ke}=w;b.setupLightsView(j),ge===!0&&$.setGlobalState(R.clippingPlanes,j),K&&Ce.viewport(he.copy(K)),ne.length>0&&fe(ne,N,j),Fe.length>0&&fe(Fe,N,j),Ke.length>0&&fe(Ke,N,j),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function re(w,N,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let Je=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new jn(1,1,{generateMipmaps:!0,type:Je?Mi:Yn,minFilter:qi,samples:Math.max(4,It.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Fe=b.state.transmissionRenderTarget[K.id],Ke=K.viewport||he;Fe.setSize(Ke.z*R.transmissionResolutionScale,Ke.w*R.transmissionResolutionScale);let Ue=R.getRenderTarget(),Ge=R.getActiveCubeFace(),tt=R.getActiveMipmapLevel();R.setRenderTarget(Fe),R.getClearColor(ae),Te=R.getClearAlpha(),Te<1&&R.setClearColor(16777215,.5),R.clear(),_e&&P.render(j);let mt=R.toneMapping;R.toneMapping=Di;let Et=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),ge===!0&&$.setGlobalState(R.clippingPlanes,K),fe(w,j,K),V.updateMultisampleRenderTarget(Fe),V.updateRenderTargetMipmap(Fe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let At=0,tn=N.length;At<tn;At++){let Yt=N[At],{object:Gt,geometry:yn,material:je,group:vn}=Yt;if(je.side===ci&&Gt.layers.test(K.layers)){let Nt=je.side;je.side=Pn,je.needsUpdate=!0,ke(Gt,j,K,yn,je,vn),je.side=Nt,je.needsUpdate=!0,Je=!0}}Je===!0&&(V.updateMultisampleRenderTarget(Fe),V.updateRenderTargetMipmap(Fe))}R.setRenderTarget(Ue,Ge,tt),R.setClearColor(ae,Te),Et!==void 0&&(K.viewport=Et),R.toneMapping=mt}function fe(w,N,j){let K=N.isScene===!0?N.overrideMaterial:null;for(let ne=0,Fe=w.length;ne<Fe;ne++){let Ke=w[ne],{object:Ue,geometry:Ge,group:tt}=Ke,mt=Ke.material;mt.allowOverride===!0&&K!==null&&(mt=K),Ue.layers.test(j.layers)&&ke(Ue,N,j,Ge,mt,tt)}}function ke(w,N,j,K,ne,Fe){B!==null&&ne.isNodeMaterial&&B.setObject(w,ne),w.onBeforeRender(R,N,j,K,ne,Fe),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ne.onBeforeRender(R,N,j,K,w,Fe),ne.transparent===!0&&ne.side===ci&&ne.forceSinglePass===!1?(ne.side=Pn,ne.needsUpdate=!0,R.renderBufferDirect(j,N,K,ne,w,Fe),ne.side=ur,ne.needsUpdate=!0,R.renderBufferDirect(j,N,K,ne,w,Fe),ne.side=ci):R.renderBufferDirect(j,N,K,ne,w,Fe),w.onAfterRender(R,N,j,K,ne,Fe)}function lt(w){let N=0;for(let j of w)j.texture!==null&&N++;return N}function xt(w,N,j){N.isScene!==!0&&(N=st);let K=H.get(w),ne=b.state.lights,Fe=b.state.shadowsArray,Ke=ne.state.version,Ue=J.getParameters(w,ne.state,Fe,N,j,b.state.lightProbeGridArray),Ge=J.getProgramCacheKey(Ue),tt=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,K.fog=N.fog;let mt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=E.get(w.envMap||K.environment,mt),K.envMapRotation=K.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,tt===void 0&&(w.addEventListener("dispose",He),tt=new Map,K.programs=tt,K.programVariants=new Map);let Et=tt.get(Ge);if(Et!==void 0){if(K.currentProgram===Et&&K.lightsStateVersion===Ke)return mn(w,Ue),Et}else Ue.uniforms=J.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,j,Ue),w.onBeforeCompile(Ue,R),Et=J.acquireProgram(Ue,Ge),tt.set(Ge,Et),K.uniforms=Ue.uniforms;let Je=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Je.clippingPlanes=$.uniform),mn(w,Ue),K.needsLights=Wn(w),K.lightsStateVersion=Ke,K.needsLights&&(Je.ambientLightColor.value=ne.state.ambient,Je.lightProbe.value=ne.state.probe,Je.sunLights.value=ne.state.sun,Je.sunLightShadows.value=ne.state.sunShadow,Je.directionalLights.value=ne.state.directional,Je.directionalLightShadows.value=ne.state.directionalShadow,Je.spotLights.value=ne.state.spot,Je.spotLightShadows.value=ne.state.spotShadow,Je.rectAreaLights.value=ne.state.rectArea,Je.ltc_1.value=ne.state.rectAreaLTC1,Je.ltc_2.value=ne.state.rectAreaLTC2,Je.pointLights.value=ne.state.point,Je.pointLightShadows.value=ne.state.pointShadow,Je.hemisphereLights.value=ne.state.hemi,Je.sunShadowMatrix.value=ne.state.sunShadowMatrix,Je.sunShadowCascade.value=ne.state.sunShadowCascade,Je.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Je.spotLightMatrix.value=ne.state.spotLightMatrix,Je.spotLightMap.value=ne.state.spotLightMap,Je.pointShadowMatrix.value=ne.state.pointShadowMatrix),K.numLightProbeGrids=lt(b.state.lightProbeGridArray),K.currentProgram=Et,K.uniformsList=null,Et}function Mt(w,N,j,K,ne){let Fe=H.get(w),Ke=Fe.currentProgram.id+","+K+","+ne,Ue=Fe.programVariants.get(Ke);return Ue===void 0?(Ue=xt(w,N,j),Fe.programVariants.set(Ke,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=K,Fe.toneMapping=ne),Ue}function bt(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Ts.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function mn(w,N){let j=H.get(w);j.outputColorSpace=N.outputColorSpace,j.batching=N.batching,j.batchingColor=N.batchingColor,j.instancing=N.instancing,j.instancingColor=N.instancingColor,j.instancingMorph=N.instancingMorph,j.skinning=N.skinning,j.morphTargets=N.morphTargets,j.morphNormals=N.morphNormals,j.morphColors=N.morphColors,j.morphTargetsCount=N.morphTargetsCount,j.numClippingPlanes=N.numClippingPlanes,j.numIntersection=N.numClipIntersection,j.vertexAlphas=N.vertexAlphas,j.vertexTangents=N.vertexTangents,j.toneMapping=N.toneMapping}function _n(w,N,j,K,ne){N.isScene!==!0&&(N=st),V.resetTextureUnits();let Fe=N.fog,Ke=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?N.environment:null,Ue=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Pt.workingColorSpace,Ge=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,tt=E.get(K.envMap||Ke,Ge),mt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Et=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Je=!!j.morphAttributes.position,At=!!j.morphAttributes.normal,tn=!!j.morphAttributes.color,Yt=Di;K.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Yt=R.toneMapping);let Gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yn=Gt!==void 0?Gt.length:0,je=H.get(K),vn=b.state.lights;if(ge===!0&&(Re===!0||w!==ie)){let Kt=w===ie&&K.id===W;$.setState(K,w,Kt)}let Nt=!1,Dn=!1;K.version===je.__version?je.needsLights&&je.lightsStateVersion!==vn.state.version||ne.isBatchedMesh&&je.batching===!1||!ne.isBatchedMesh&&je.batching===!0||ne.isBatchedMesh&&je.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&je.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&je.instancing===!1||!ne.isInstancedMesh&&je.instancing===!0||ne.isSkinnedMesh&&je.skinning===!1||!ne.isSkinnedMesh&&je.skinning===!0||ne.isInstancedMesh&&je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&je.instancingMorph===!1&&ne.morphTexture!==null||je.envMap!==tt||K.fog===!0&&je.fog!==Fe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==$.numPlanes||je.numIntersection!==$.numIntersection)||je.vertexAlphas!==mt||je.vertexTangents!==Et||je.morphTargets!==Je||je.morphNormals!==At||je.morphColors!==tn||je.morphTargetsCount!==yn||je.numLightProbeGrids!==lt(b.state.lightProbeGridArray)?Nt=!0:(je.outputColorSpace!==Ue||je.toneMapping!==Yt)&&(Dn=!0):(Nt=!0,je.__version=K.version);let un=je.currentProgram;(Nt===!0||Dn===!0)&&(un=Dn===!0?Mt(K,N,ne,Ue,Yt):xt(K,N,ne),B&&K.isNodeMaterial&&B.onUpdateProgram(K,un,je));let mr=!1,Zn=!1,pi=!1,Ct=un.getUniforms(),an=je.uniforms;if(Ce.useProgram(un.program)&&(mr=!0,Zn=!0,pi=!0),K.id!==W&&(W=K.id,Zn=!0),mr||ie!==w){Ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ct.setValue(O,"projectionMatrix",w.projectionMatrix),Ct.setValue(O,"viewMatrix",w.matrixWorldInverse);let hn=Ct.map.cameraPosition;hn!==void 0&&hn.setValue(O,nt.setFromMatrixPosition(w.matrixWorld)),It.logarithmicDepthBuffer&&Ct.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ct.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),ie!==w&&(ie=w,Zn=!0,pi=!0)}if(je.needsLights&&(vn.state.sunShadowMap.length>0&&Ct.setValue(O,"sunShadowMap",vn.state.sunShadowMap,V),vn.state.directionalShadowMap.length>0&&Ct.setValue(O,"directionalShadowMap",vn.state.directionalShadowMap,V),vn.state.spotShadowMap.length>0&&Ct.setValue(O,"spotShadowMap",vn.state.spotShadowMap,V),vn.state.pointShadowMap.length>0&&Ct.setValue(O,"pointShadowMap",vn.state.pointShadowMap,V)),ne.isSkinnedMesh){Ct.setOptional(O,ne,"bindMatrix"),Ct.setOptional(O,ne,"bindMatrixInverse");let Kt=ne.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Ct.setValue(O,"boneTexture",Kt.boneTexture,V))}ne.isBatchedMesh&&(Ct.setOptional(O,ne,"batchingTexture"),Ct.setValue(O,"batchingTexture",ne._matricesTexture,V),Ct.setOptional(O,ne,"batchingIdTexture"),Ct.setValue(O,"batchingIdTexture",ne._indirectTexture,V),Ct.setOptional(O,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Ct.setValue(O,"batchingColorTexture",ne._colorsTexture,V));let Bn=j.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ee.update(ne,j,un),(Zn||je.receiveShadow!==ne.receiveShadow)&&(je.receiveShadow=ne.receiveShadow,Ct.setValue(O,"receiveShadow",ne.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&N.environment!==null&&(an.envMapIntensity.value=N.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=ry()),Zn){if(Ct.setValue(O,"toneMappingExposure",R.toneMappingExposure),je.needsLights&&Lt(an,pi),Fe&&K.fog===!0&&Q.refreshFogUniforms(an,Fe),Q.refreshMaterialUniforms(an,K,Pe,Qe,b.state.transmissionRenderTarget[w.id]),je.needsLights&&je.numLightProbeGrids>0){let Kt=_,hn=0;for(let ii of b.state.lightProbeGridArray)ii.texture!==null&&(Kt.textures[hn]=ii.texture,Kt.min[hn]=ii.boundingBox.min,Kt.max[hn]=ii.boundingBox.max,Kt.resolution[hn]=ii.resolution,hn++);for(let ii in Kt)Kt[ii].length=hn;an.probesSH.value=Kt.textures,an.probesMin.value=Kt.min,an.probesMax.value=Kt.max,an.probesResolution.value=Kt.resolution}Ts.upload(O,bt(je),an,V)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ts.upload(O,bt(je),an,V),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ct.setValue(O,"center",ne.center),Ct.setValue(O,"modelViewMatrix",ne.modelViewMatrix),Ct.setValue(O,"normalMatrix",ne.normalMatrix),Ct.setValue(O,"modelMatrix",ne.matrixWorld),K.uniformsGroups!==void 0){let Kt=K.uniformsGroups;for(let hn=0,ii=Kt.length;hn<ii;hn++){let gr=Kt[hn];Le.update(gr,un),Le.bind(gr,un)}}return un}function Lt(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Wn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(w,N,j){let K=H.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),H.get(w.texture).__webglTexture=N,H.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let j=H.get(w);j.__webglFramebuffer=N,j.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,j=0){oe=w,q=N,G=j;let K=null,ne=!1,Fe=!1;if(w){let Ue=H.get(w);if(Ue.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(O.FRAMEBUFFER,Ue.__webglFramebuffer),he.copy(w.viewport),xe.copy(w.scissor),Ne=w.scissorTest,Ce.viewport(he),Ce.scissor(xe),Ce.setScissorTest(Ne),W=-1;return}else if(Ue.__webglFramebuffer===void 0)V.setupRenderTarget(w);else if(Ue.__hasExternalTextures)V.rebindTextures(w,H.get(w.texture).__webglTexture,H.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let mt=w.depthTexture;if(Ue.__boundDepthTexture!==mt){if(mt!==null&&H.has(mt)&&(w.width!==mt.image.width||w.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Fe=!0);let tt=H.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(tt[N])?K=tt[N][j]:K=tt[N],ne=!0):w.samples>0&&V.useMultisampledRTT(w)===!1?K=H.get(w).__webglMultisampledFramebuffer:Array.isArray(tt)?K=tt[j]:K=tt,he.copy(w.viewport),xe.copy(w.scissor),Ne=w.scissorTest}else he.copy(et).multiplyScalar(Pe).floor(),xe.copy(Xe).multiplyScalar(Pe).floor(),Ne=ct;if(j!==0&&(K=te),Ce.bindFramebuffer(O.FRAMEBUFFER,K)&&Ce.drawBuffers(w,K),Ce.viewport(he),Ce.scissor(xe),Ce.setScissorTest(Ne),ne){let Ue=H.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ue.__webglTexture,j)}else if(Fe){let Ue=N;for(let Ge=0;Ge<w.textures.length;Ge++){let tt=H.get(w.textures[Ge]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ge,tt.__webglTexture,j,Ue)}}else if(w!==null&&j!==0){let Ue=H.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue.__webglTexture,j)}W=-1};function Tn(w){let N=H.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=It.textureFormatReadable(w.format),N.__typeReadable=It.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,j,K,ne,Fe,Ke,Ue=0){if(!(w&&w.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=H.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ce.bindFramebuffer(O.FRAMEBUFFER,Ge);try{let tt=w.textures[Ue],mt=tt.format,Et=tt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ue);let Je=Tn(tt);if(Je.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-K&&j>=0&&j<=w.height-ne&&O.readPixels(N,j,K,ne,ye.convert(mt),ye.convert(Et),Fe)}finally{let tt=oe!==null?H.get(oe).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(w,N,j,K,ne,Fe,Ke,Ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=H.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(N>=0&&N<=w.width-K&&j>=0&&j<=w.height-ne){Ce.bindFramebuffer(O.FRAMEBUFFER,Ge);let tt=w.textures[Ue],mt=tt.format,Et=tt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ue);let Je=Tn(tt);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,At),O.bufferData(O.PIXEL_PACK_BUFFER,Fe.byteLength,O.STREAM_READ),O.readPixels(N,j,K,ne,ye.convert(mt),ye.convert(Et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let tn=oe!==null?H.get(oe).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,tn);let Yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ef(O,Yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,At),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Fe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(At),O.deleteSync(Yt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,j=0){let K=Math.pow(2,-j),ne=Math.floor(w.image.width*K),Fe=Math.floor(w.image.height*K),Ke=N!==null?N.x:0,Ue=N!==null?N.y:0;V.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Ke,Ue,ne,Fe),Ce.unbindTexture()},this.copyTextureToTexture=function(w,N,j=null,K=null,ne=0,Fe=0){let Ke,Ue,Ge,tt,mt,Et,Je,At,tn,Yt=w.isCompressedTexture?w.mipmaps[Fe]:w.image;if(j!==null)Ke=j.max.x-j.min.x,Ue=j.max.y-j.min.y,Ge=j.isBox3?j.max.z-j.min.z:1,tt=j.min.x,mt=j.min.y,Et=j.isBox3?j.min.z:0;else{let Ct=Math.pow(2,-ne);Ke=Math.floor(Yt.width*Ct),Ue=Math.floor(Yt.height*Ct),w.isDataArrayTexture?Ge=Yt.depth:w.isData3DTexture?Ge=Math.floor(Yt.depth*Ct):Ge=1,tt=0,mt=0,Et=0}K!==null?(Je=K.x,At=K.y,tn=K.z):(Je=0,At=0,tn=0);let Gt=ye.convert(N.format),yn=ye.convert(N.type),je;N.isData3DTexture?(V.setTexture3D(N,0),je=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(V.setTexture2DArray(N,0),je=O.TEXTURE_2D_ARRAY):(V.setTexture2D(N,0),je=O.TEXTURE_2D),Ce.activeTexture(O.TEXTURE0),Ce.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),Ce.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Ce.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let vn=Ce.getParameter(O.UNPACK_ROW_LENGTH),Nt=Ce.getParameter(O.UNPACK_IMAGE_HEIGHT),Dn=Ce.getParameter(O.UNPACK_SKIP_PIXELS),un=Ce.getParameter(O.UNPACK_SKIP_ROWS),mr=Ce.getParameter(O.UNPACK_SKIP_IMAGES);Ce.pixelStorei(O.UNPACK_ROW_LENGTH,Yt.width),Ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Yt.height),Ce.pixelStorei(O.UNPACK_SKIP_PIXELS,tt),Ce.pixelStorei(O.UNPACK_SKIP_ROWS,mt),Ce.pixelStorei(O.UNPACK_SKIP_IMAGES,Et);let Zn=w.isDataArrayTexture||w.isData3DTexture,pi=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let Ct=H.get(w),an=H.get(N),Bn=H.get(Ct.__renderTarget),Kt=H.get(an.__renderTarget);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let hn=0;hn<Ge;hn++)Zn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,H.get(w).__webglTexture,ne,Et+hn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,H.get(N).__webglTexture,Fe,tn+hn)),O.blitFramebuffer(tt,mt,tt+Ke,mt+Ue,Je,At,Je+Ke,At+Ue,O.DEPTH_BUFFER_BIT,O.NEAREST);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ne!==0||w.isRenderTargetTexture||H.has(w)){let Ct=H.get(w),an=H.get(N);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,I),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Y);for(let Bn=0;Bn<Ge;Bn++)Zn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.__webglTexture,ne,Et+Bn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,ne),pi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,Fe,tn+Bn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,Fe),ne!==0?O.blitFramebuffer(tt,mt,tt+Ke,mt+Ue,Je,At,Je+Ke,At+Ue,O.COLOR_BUFFER_BIT,O.NEAREST):pi?O.copyTexSubImage3D(je,Fe,Je,At,tn+Bn,tt,mt,Ke,Ue):O.copyTexSubImage2D(je,Fe,Je,At,tt,mt,Ke,Ue);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pi?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(je,Fe,Je,At,tn,Ke,Ue,Ge,Gt,yn,Yt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(je,Fe,Je,At,tn,Ke,Ue,Ge,Gt,Yt.data):O.texSubImage3D(je,Fe,Je,At,tn,Ke,Ue,Ge,Gt,yn,Yt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Fe,Je,At,Ke,Ue,Gt,yn,Yt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Fe,Je,At,Yt.width,Yt.height,Gt,Yt.data):O.texSubImage2D(O.TEXTURE_2D,Fe,Je,At,Ke,Ue,Gt,yn,Yt);Ce.pixelStorei(O.UNPACK_ROW_LENGTH,vn),Ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt),Ce.pixelStorei(O.UNPACK_SKIP_PIXELS,Dn),Ce.pixelStorei(O.UNPACK_SKIP_ROWS,un),Ce.pixelStorei(O.UNPACK_SKIP_IMAGES,mr),Fe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(je),Ce.unbindTexture()},this.initRenderTarget=function(w){H.get(w).__webglFramebuffer===void 0&&V.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?V.setTextureCube(w,0):w.isData3DTexture?V.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?V.setTexture2DArray(w,0):V.setTexture2D(w,0),Ce.unbindTexture()},this.resetState=function(){q=0,G=0,oe=null,Ce.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Fa=new z;function hi(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;Fa.copy(e),Fa[n]=0,Fa.normalize();let u=.5*a/(a+o),l=1-Fa.angleTo(i)/c;return Math.sign(Fa[t])===1?l*u:o/(a+o)+u+u*(1-l)}var Zl=class i extends bn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new z,u=new z,l=new z(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,m=new z,x=.5/a;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(c.fromArray(f,g),u.copy(c),u.x-=Math.sign(u.x)*x,u.y-=Math.sign(u.y)*x,u.z-=Math.sign(u.z)*x,u.normalize(),f[g+0]=l.x*Math.sign(c.x)+u.x*s,f[g+1]=l.y*Math.sign(c.y)+u.y*s,f[g+2]=l.z*Math.sign(c.z)+u.z*s,h[g+0]=u.x,h[g+1]=u.y,h[g+2]=u.z,Math.floor(g/p)){case 0:m.set(1,0,0),d[y+0]=hi(m,u,"z","y",s,n),d[y+1]=1-hi(m,u,"y","z",s,t);break;case 1:m.set(-1,0,0),d[y+0]=1-hi(m,u,"z","y",s,n),d[y+1]=1-hi(m,u,"y","z",s,t);break;case 2:m.set(0,1,0),d[y+0]=1-hi(m,u,"x","z",s,e),d[y+1]=hi(m,u,"z","x",s,n);break;case 3:m.set(0,-1,0),d[y+0]=1-hi(m,u,"x","z",s,e),d[y+1]=1-hi(m,u,"z","x",s,n);break;case 4:m.set(0,0,1),d[y+0]=1-hi(m,u,"x","y",s,e),d[y+1]=1-hi(m,u,"y","x",s,t);break;case 5:m.set(0,0,-1),d[y+0]=hi(m,u,"x","y",s,e),d[y+1]=1-hi(m,u,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Kl=class extends tr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new bn;e.deleteAttribute("uv");let t=new Pi({side:Pn}),n=new Pi,r=new Ma(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Tt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Qn(e,n,6),o=new ln;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Tt(e,Rs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new Tt(e,Rs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let l=new Tt(e,Rs(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let f=new Tt(e,Rs(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Tt(e,Rs(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Tt(e,Rs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Rs(i){return new dn({color:0,emissive:16777215,emissiveIntensity:i})}function Jl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new rn;c.morphTargetsRelative=o;let u=0;for(let l=0;l<i.length;++l){let f=i[l],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,p,l),u+=p}}if(t){let l=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+l);l+=i[h].attributes.position.count}c.setIndex(f)}for(let l in s){let f=gd(s[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,f)}for(let l in a){let f=a[l][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let h=0;h<f;++h){let d=[];for(let m=0;m<a[l].length;++m)d.push(a[l][m][h]);let p=gd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}}return c}function gd(i){let e,t,n,r=-1,s=0;for(let u=0;u<i.length;++u){let l=i[u];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=l.gpuType),r!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let a=new e(s),o=new In(a,t,n),c=0;for(let u=0;u<i.length;++u){let l=i[u];if(l.isInterleavedBufferAttribute){let f=c/t;for(let h=0,d=l.count;h<d;h++)for(let p=0;p<t;p++){let m=l.getComponent(h,p);o.setComponent(h+f,p,m)}}else a.set(l.array,c);c+=l.count*t}return r!==void 0&&(o.gpuType=r),o}var ze=1/50,Dr=(i,e,t)=>new z(i,e,t);function xd(i){let e=i>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}var Ou=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ut=(i,e={})=>new Pi(Object.assign({color:i,roughness:.6,metalness:0},e));function dr(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(e.clone().multiply(r.matrixWorld)),t.has(r.material)||t.set(r.material,[]),t.get(r.material).push(s)});let n=new Dt;return t.forEach((r,s)=>{let a=new Tt(Jl(r),s);a.castShadow=!s.transparent,a.receiveShadow=!s.transparent,s.transparent&&(a.renderOrder=2),n.add(a)}),n}function sn(i){return Jl(i.map(([e,t])=>{e=e.index?e.toNonIndexed():e,e.deleteAttribute("uv"),e.clearGroups();let n=new ht(t),r=e.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=n.r,s[a*3+1]=n.g,s[a*3+2]=n.b;return e.setAttribute("color",new In(s,3)),e}))}var jl=i=>.2126*i.r+.7152*i.g+.0722*i.b,jt=(i,e,t,n,r,s,a=1,o=1,c=1)=>new bn(i,e,t,a,o,c).translate(n,r,s);function D(i,e,t,n=0,r=0,s=0,a=0,o=0,c=0){let u=new Tt(e,t);return u.position.set(n,r,s),u.rotation.set(a,o,c),i.add(u),u}var we=(i,e,t,n=.05)=>new Zl(i,e,t,1,Math.min(n,i/2.01,e/2.01,t/2.01)),Ie=(i,e,t,n=16)=>new Yi(i,e,t,n);function qn(i){let e=new li;return i.forEach((t,n)=>{n?t.length===2?e.lineTo(t[0],t[1]):e.quadraticCurveTo(t[0],t[1],t[2],t[3]):e.moveTo(t[0],t[1])}),e.closePath(),e}function Vn(i,e,t=.06){return new sr(i,{depth:e-2*t,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:3,curveSegments:14}).translate(0,0,-e/2+t)}function Cs(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new fs(n);return r.colorSpace=Fn,r.anisotropy=4,r}var Is=(i,e=.3)=>{let t=new ht(i),n=jl(t);return n>=e?t:(t.multiplyScalar(Math.min(e/n,.95/Math.max(t.r,t.g,t.b))),n=jl(t),n<e?t.lerp(new ht(1,1,1),(e-n)/(1-n)):t)},Se={lastik:Ut(7105648,{roughness:.92}),siyah:Ut(5592924,{roughness:.7}),sasi:Ut(4869460,{roughness:.5,metalness:.4}),krom:Ut(13225427,{roughness:.32,metalness:.85}),yay:Ut(14245947,{roughness:.5}),far:Ut(16774872,{roughness:.3}),stop:Ut(12735568,{roughness:.4}),cam:Ut(8829654,{roughness:.12,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1}),ic:Ut(5922408,{roughness:.9}),kask:Ut(16052712,{roughness:.35}),vizor:Ut(2572380,{roughness:.2,metalness:.3}),tulum:Ut(4157360,{roughness:.8}),parca:Ut(10330792,{roughness:.75,metalness:.15}),beyaz:Ut(16448245,{roughness:.35}),goz:Ut(1973794,{roughness:.25})},zu={},ka=i=>zu[i]||(zu[i]=Ut(i,{roughness:.38,metalness:.15})),Gu={},$t=i=>Gu[i]||(Gu[i]=Ut(i,{roughness:.85,metalness:.03}));function Ps(i,e,t,n,r){r==="altin"&&(t="#C9A24A");let s=new Dt,a=e/2,o=i*(n?.52:.62),c=[[o,-a*.86],[i*.84,-a],[i*.95,-a*.82],[i*.955,a*.82],[i*.84,a],[o,a*.86]].map(l=>new Ee(l[0],l[1]));if(D(s,new ga(c,24),Se.lastik,0,0,0,Math.PI/2),n)for(let l=0;l<16;l++)[-1,1].forEach(f=>{let h=(l+(f>0?.5:0))/16*Math.PI*2,d=new Dt;d.rotation.z=h,s.add(d),D(d,new bn(i*.12,i*.17,a*1),Se.lastik,i*.94,0,f*a*.52,f*.35)});let u=ka(t);if(D(s,Ie(o,o,e*.5,28),Se.sasi,0,0,0,Math.PI/2),[-1,1].forEach(l=>{D(s,new En(o*.95,o*.09,8,28),u,0,0,l*a*.86),D(s,Ie(o*.3,o*.36,.1,16),u,0,0,l*a*.72,l*Math.PI/2);for(let f=0;f<5;f++){let h=new Dt;h.rotation.z=f*Math.PI*2/5,s.add(h),D(h,we(o*.72,o*.27,.07,.03),u,o*.56,0,l*a*.68)}if(D(s,Ie(o*.15,o*.15,.08,12),Se.krom,0,0,l*a*.8,Math.PI/2),r==="altin"&&D(s,Ie(o*.34,o*.42,.14,8),$t("#C9A24A"),0,0,l*a*.92,l*Math.PI/2),r==="diken"){for(let f=0;f<7;f++){let h=f*Math.PI*2/7;D(s,new Ft(i*.1,i*.36,8),Se.parca,Math.cos(h)*i*.72,Math.sin(h)*i*.72,l*(a+i*.12),l*Math.PI/2)}D(s,new Ft(o*.3,i*.5,10),Se.parca,0,0,l*(a+i*.12),l*Math.PI/2)}if(r==="cicek"){for(let f=0;f<7;f++){let h=f*Math.PI*2/7;D(s,new vt(o*.34,12,8).scale(1.2,.8,.3).rotateZ(h),$t("#D99AB0"),Math.cos(h)*o*.58,Math.sin(h)*o*.58,l*a*.9)}D(s,new vt(o*.27,14,8).scale(1,1,.5),$t("#D9BE62"),0,0,l*a*.98)}r==="zincir"&&D(s,new En(i*.84,.035,6,28),Se.parca,0,0,l*a*1.02)}),r==="zincir")for(let l=0;l<12;l++){let f=l*Math.PI/6;D(s,we(.05,.07,e*1.02,.02),Se.parca,Math.cos(f)*i*1.01,Math.sin(f)*i*1.01,0,0,l%2?.12:-.12,f)}return dr(s)}function Hu(i,e,t,n=1){let r=new Dt;r.position.set(e,t,.28),r.scale.setScalar(n),i.add(r),D(r,we(.3,.42,.42,.1),Se.tulum,0,.05,0),D(r,new vt(.2,20,14),Se.kask,.02,.42,0),D(r,new vt(.17,16,10),Se.vizor,.09,.41,0),D(r,we(.1,.6,.5,.04),Se.ic,-.24,.1,0),D(r,new En(.15,.025,6,16),Se.ic,.4,.1,0,0,Math.PI/2-.3)}var pr=!1;function Hn(i,e,t){if(pr)return;let n=Cs(1024,384,(o,c,u)=>{o.translate(c/2,u),o.scale(c/200,-c/200),t(o)}),r=new Pi({map:n,transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=new yi(4,1.5);D(i,s,r,0,.75,e+.004);let a=s.clone();for(let o=0;o<a.attributes.uv.count;o++)a.attributes.uv.setX(o,1-a.attributes.uv.getX(o));D(i,a,r,0,.75,-e-.004,0,Math.PI)}var Vu=(i,e,t,n)=>{i.beginPath();for(let r=0;r<10;r++){let s=Math.PI/2+r*Math.PI/5,a=r%2?n*.45:n;i[r?"lineTo":"moveTo"](e+Math.cos(s)*a,t+Math.sin(s)*a)}i.closePath(),i.fill()},ni=(i,e,t,n)=>{i.beginPath(),i.arc(e,t,n,0,7),i.fill()},yd=new Sr({color:8368860,transparent:!0,opacity:.5,depthWrite:!1}),vd=new Sr({color:13624305,transparent:!0,opacity:.6,depthWrite:!1});function Wu(i,e,t,n){let r=new Dt;return r.position.set(e,t,0),r.visible=!1,[-n,n].forEach(s=>{D(r,new Ft(.17,1.3,14).rotateZ(Math.PI/2).translate(-.65,0,0),yd,0,0,s),D(r,new Ft(.09,.8,12).rotateZ(Math.PI/2).translate(-.4,0,0),vd,0,0,s)}),i.add(r),r}var ay=(i,e,t,n)=>{i.beginPath(),i.moveTo(e,t-n),i.bezierCurveTo(e-n*1.7,t+n*.1,e-n*.9,t+n*1.3,e,t+n*.45),i.bezierCurveTo(e+n*.9,t+n*1.3,e+n*1.7,t+n*.1,e,t-n),i.fill()},oy={yildiz:(i,e,t,n)=>{i.fillStyle="#EAD9A0";for(let r=0;r<n;r++)Vu(i,-e+(r+.5)*2*e/n,r%2?t*.25:-t*.2,t*(r%2?.5:.75))},simsek:(i,e,t,n)=>{i.fillStyle="#E0C566";let r=Math.max(1,n-2);for(let s=0;s<r;s++){let a=-e+(s+.5)*2*e/r,o=t;i.beginPath(),i.moveTo(a+o*.35,o),i.lineTo(a-o*.65,-o*.12),i.lineTo(a-o*.05,-o*.12),i.lineTo(a-o*.4,-o),i.lineTo(a+o*.7,o*.22),i.lineTo(a+o*.08,o*.22),i.fill()}},pati:(i,e,t,n)=>{i.fillStyle="#EDE6D6";for(let r=0;r<n;r++){let s=-e+(r+.5)*2*e/n,a=r%2?t*.12:-t*.3,o=t*.42;ni(i,s,a,o),[-1.15,-.4,.4,1.15].forEach(c=>ni(i,s+c*o,a+o*(1.65-Math.abs(c)*.45),o*.4))}},dalga:(i,e,t)=>{[["#E4EBEC",.1],["#9CBFCB",-.45]].forEach(([n,r])=>{i.fillStyle=n,i.beginPath(),i.moveTo(-e,-t);for(let s=0;s<=48;s++){let a=-e+s*e/24;i.lineTo(a,t*r+Math.sin(a/t*1.5)*t*.42)}i.lineTo(e,-t),i.fill()})},dama:(i,e,t)=>{let n=t*2/3;for(let r=0;r*n<2*e-.1;r++)for(let s=0;s<3;s++)i.fillStyle=(r+s)%2?"#E6E2D8":"#5C6068",i.fillRect(-e+r*n,-t+s*n,Math.min(n,2*e-r*n),n)},alev:(i,e,t,n)=>{[["#D08A52",1],["#E3BE79",.55]].forEach(([r,s])=>{i.fillStyle=r,i.beginPath(),i.moveTo(e,-t),i.lineTo(e,t*(s*1.6-.8));for(let a=0;a<n;a++){let o=e-(a+.4)*2*e*s/n,c=2*e*s/n;i.quadraticCurveTo(o,t*s*(.9-a*.12),o-c*.75,t*s*(a%2?.1:.75)),i.quadraticCurveTo(o-c*.1,-t*.1,o-c*.5,-t*.55)}i.lineTo(-e*s,-t),i.fill()})},kalp:(i,e,t,n)=>{i.fillStyle="#E9B9C6";for(let r=0;r<n;r++)ay(i,-e+(r+.5)*2*e/n,r%2?t*.12:-t*.14,t*(r%2?.45:.65))},bir:(i,e,t)=>{i.fillStyle="#EDE8DA",i.fillRect(-e,-t*.25,2*e,t*.5),ni(i,0,0,t),i.fillStyle="#4C5A70",i.save(),i.scale(1,-1),i.font="900 "+t*1.6+"px system-ui,-apple-system,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("1",0,t*.08),i.restore()},gezegen:(i,e,t,n)=>{let r=["#D9A86A","#9CBFCB","#B9A3D0","#A9C48F"];for(let s=0;s<n;s++){let a=-e+(s+.5)*2*e/n,o=s%2?t*.2:-t*.15,c=t*(s%2?.36:.55);i.fillStyle=r[s%4],ni(i,a,o,c),s%2||(i.strokeStyle="#EDE6D6",i.lineWidth=t*.12,i.beginPath(),i.ellipse(a,o,c*1.65,c*.45,.35,0,7),i.stroke())}}};function Xu(i,e,t,n){let r=e.mod;if(!r)return;let s=Se.parca,a=t.gen,o=l=>[-1,1].forEach(l),c=$t("#C9A24A"),u=$t("#DDD3B8");if(r.sus&&(pr=!1,Hn(i,t.susZ,l=>{l.translate(0,t.sus[0]),oy[r.sus](l,t.sus[1],t.sus[2],t.sus[3])})),r.motor&&t.kaput){let[l,f]=t.kaput;(r.motor!=="guc"||!t.alcak)&&D(i,we(.56,.2,.6,.05),Se.sasi,l,f+.08,0),r.motor==="guc"&&!t.alcak&&(D(i,we(.44,.18,.5,.05),s,l-.04,f+.26,0),[-.14,.14].forEach(h=>D(i,Ie(.1,.08,.16,14),s,l,f+.42,h))),r.motor==="boru"&&o(h=>{for(let d=0;d<4;d++)D(i,Ie(.06,.05,.42,10),s,l-.22+d*.15,f+.32,h*.24,h*.45),D(i,new En(.06,.018,6,12),c,l-.22+d*.15,f+.51,h*.33,Math.PI/2+h*.45)}),r.motor==="turbo"&&o(h=>{D(i,new En(.15,.09,10,20),s,l,f+.3,h*.24),D(i,Ie(.13,.08,.24,14),c,l+.2,f+.38,h*.24,0,0,-Math.PI/2),D(i,Ie(.09,.09,.12,14),Se.sasi,l,f+.3,h*.24,Math.PI/2)})}if(r.on){let[l,f]=t.on;if(r.on==="koruma"&&([.1,.42].forEach(h=>D(i,Ie(.055,.055,a*.95,10),s,l+.2,f+h,0,Math.PI/2)),[-.5,0,.5].forEach(h=>D(i,Ie(.05,.05,.62,10),s,l+.2,f+.32,h)),D(i,Ie(.05,.05,1.05,10),s,l+.17,f+.63,0,Math.PI/2)),r.on==="kurek"&&D(i,Vn(qn([[0,-.2],[.42,-.3],[.48,-.24],[.2,0],[.14,.28],[.26,.6],[.16,.63],[.02,.3]]),a+.35,.02),$t("#C7A650"),l+.12,f+.1,0),r.on==="boynuz"&&(D(i,we(.18,.2,a*.8,.06),Se.sasi,l+.1,f+.4,0),o(h=>{D(i,Ie(.12,.16,.42,12),u,l+.3,f+.48,h*.5,0,0,-1.15),D(i,new Ft(.12,.62,12),u,l+.6,f+.8,h*.5,0,0,-.35),D(i,new vt(.125,12,8),u,l+.49,f+.55,h*.5)})),r.on==="dis"){D(i,we(.16,.56,a*.8,.08),$t("#7D5560"),l+.06,f+.3,0);for(let h=0;h<6;h++){let d=(h-2.5)*a*.125;D(i,new Ft(.08,.24,4),u,l+.16,f+.46,d,Math.PI),D(i,new Ft(.07,.2,4),u,l+.16,f+.14,d)}}r.on==="kanca"&&(D(i,Ie(.15,.15,.7,16),c,l+.16,f+.28,0,Math.PI/2),[-.4,.4].forEach(h=>D(i,Ie(.23,.23,.08,18),Se.sasi,l+.16,f+.28,h,Math.PI/2)),D(i,Ie(.025,.025,.3,6),s,l+.38,f+.2,0,0,0,Math.PI/2),D(i,new En(.13,.04,8,16,Math.PI*1.5),s,l+.64,f+.16,0,0,0,Math.PI*.75)),r.on!=="kurek"&&r.on!=="dis"&&[-.45,.45].forEach(h=>D(i,we(.34,.1,.1,.02),Se.sasi,l+.04,f+.2,h))}if(r.egzoz==="yan"&&o(l=>{let[f,h,d]=t.yan;[0,.13].forEach(p=>D(i,Ie(.055,.055,1.25,12),s,f,h+p,l*d,0,0,Math.PI/2)),D(i,Ie(.1,.07,.34,12),s,f-.72,h+.12,l*d,0,0,1)}),r.egzoz==="dik"&&o(l=>{let[f,h,d]=t.dik;D(i,Ie(.085,.085,1.35,14),s,f,h+.62,l*d),D(i,Ie(.12,.12,.5,14),Se.sasi,f,h+.45,l*d),D(i,Ie(.09,.085,.26,14),s,f-.07,h+1.36,l*d,0,0,.6)}),r.egzoz==="trompet"&&o(l=>{let[f,h]=t.arkaAlt;[0,1].forEach(d=>{D(i,Ie(.05,.05,.4,10),c,f+.1,h+d*.3,l*(.3+d*.12),0,0,1.35),D(i,Ie(.19,.05,.26,16),c,f-.2,h+.07+d*.3,l*(.3+d*.12),0,0,1.35)})}),r.tavan){let[l,f]=t.tavan;if(r.tavan==="bayrak"&&(D(i,Ie(.025,.025,1.05,8),Se.sasi,l-.3,f+.5,0),[0,1,2,3,4,5].forEach(h=>D(i,we(.17,.2,.03,.01),$t(h%2?"#DCD6C6":"#6C7684"),l-.45-h%3*.17,f+.9-Math.floor(h/3)*.2,Math.sin(h%3)*.05))),r.tavan==="yuzgec"&&D(i,Vn(qn([[.5,0],[.1,.5,-.42,.78],[-.3,.35,-.42,0]]),.14,.05),$t("#7C93A8"),l,f-.03,0),r.tavan==="sapka"&&(D(i,new Ft(.36,.86,20),$t("#8E79B8"),l,f+.42,0),[[.1,.32],[.34,.225],[.56,.135]].forEach(([h,d])=>D(i,new En(d,.035,6,20),$t("#D9BE62"),l,f+h,0,Math.PI/2)),D(i,new vt(.12,12,8),$t("#DCD6C6"),l,f+.88,0)),r.tavan==="lamba"&&(D(i,we(.1,.08,1.2,.03),Se.sasi,l+.3,f+.05,0),[-.48,-.24,0,.24,.48].forEach(h=>{D(i,Ie(.13,.1,.14,16),Se.sasi,l+.32,f+.2,h,0,0,-Math.PI/2),D(i,Ie(.105,.105,.02,16),$t("#D6CCA6"),l+.4,f+.2,h,0,0,-Math.PI/2)})),r.tavan==="kulak"&&o(h=>{D(i,new vt(.2,14,10).scale(.5,2.3,.85),$t("#DCD3C8"),l,f+.42,h*.28,h*.16),D(i,new vt(.13,12,8).scale(.5,2.3,.85),$t("#D3A3AE"),l+.055,f+.42,h*.28,h*.16)}),r.tavan==="pervane"&&(D(i,Ie(.04,.05,.4,10),Se.sasi,l,f+.2,0),D(i,new vt(.09,12,8),c,l,f+.42,0),[0,1,2].forEach(h=>{let d=new Dt;d.position.set(l,f+.42,0),d.rotation.y=.5+h*Math.PI*2/3,i.add(d),D(d,we(.8,.03,.18,.01),$t("#B48A66"),.44,0,0,.2)})),r.tavan==="tac"){D(i,Ie(.42,.36,.26,20),c,l,f+.12,0);for(let h=0;h<7;h++){let d=h*Math.PI*2/7;D(i,new Ft(.11,.32,8),c,l+Math.cos(d)*.36,f+.36,Math.sin(d)*.36),D(i,new vt(.05,8,6),$t(h%2?"#7FA9C6":"#B9A3D0"),l+Math.cos(d)*.41,f+.13,Math.sin(d)*.41)}}}if(r.arka){let[l,f]=t.arka,h=(d,p)=>D(i,we(.42,.06,a+p,.025),n,l-.05,f+d,0,0,0,.14);if(r.arka==="ruzgar"||r.arka==="cift"){let d=r.arka==="cift"?.85:.5;[-.5,.5].forEach(p=>D(i,we(.12,d,.06,.02),Se.sasi,l,f+d/2,p)),h(d,.1),r.arka==="cift"&&(h(.45,.1),o(p=>D(i,we(.5,.62,.05,.02),n,l-.05,f+.66,p*(a/2+.05))))}if(r.arka==="yedek"){let d=Ps(.44,.34,e.jant,!0);d.position.set(l-.06,f+.42,0),d.rotation.y=Math.PI/2,i.add(d),D(i,we(.3,.14,.5,.04),Se.sasi,l+.05,f+.02,0)}r.arka==="balon"&&[["#8FB3CC",1.45,-.42,0],["#D9B46A",1.75,.05,-.12],["#C79AB4",1.4,.45,.08]].forEach(([d,p,m,x])=>{D(i,new vt(.29,18,12).scale(1,1.15,1),$t(d),l+x,f+p,m),D(i,new Ft(.06,.09,8),$t(d),l+x,f+p-.36,m),D(i,Ie(.01,.01,p-.36,4),s,l+x/2,f+(p-.36)/2,m*.5,m*.9,0,0)}),r.arka==="roket"&&o(d=>{D(i,Ie(.17,.17,.95,16),$t("#D3CFC4"),l+.1,f+.3,d*.42,0,0,Math.PI/2),D(i,new Ft(.17,.36,16),$t("#C98B55"),l+.75,f+.3,d*.42,0,0,-Math.PI/2),D(i,Ie(.1,.17,.18,14),Se.sasi,l-.46,f+.3,d*.42,0,0,-Math.PI/2),[0,1,2].forEach(p=>{let m=new Dt;m.position.set(l-.25,f+.3,d*.42),m.rotation.x=p*Math.PI*2/3,i.add(m),D(m,we(.32,.2,.04,.015),$t("#C98B55"),0,.22,0,0,0,.35)}),D(i,we(.5,.16,.14,.03),Se.sasi,l+.1,f+.08,d*.42)}),r.arka==="kanat"&&o(d=>[[0,"#D8CFBC",1],[.05,"#B79C78",.72]].forEach(([p,m,x])=>D(i,Vn(qn([[.3,0],[.1,.8],[-.95,1.35],[-.72,1.02],[-1,.98],[-.72,.72],[-.95,.62],[-.6,.42],[-.72,.28],[-.3,.02]].map(([g,y])=>[g*x,y*x])),.06,.015),$t(m),l+.45,f-.05,d*(a/2+p),d*.32)))}}function Md(i,e,t,n,r){[-t,t].forEach(s=>[-1,1].forEach(a=>(e==="cift"?[-.13,.13]:[0]).forEach(o=>{let c=a*n,u=e==="zipzip"?.16:.1,l=e==="cift"?$t("#5F8FB3"):e==="zipzip"?$t("#C9A24A"):Se.yay;D(i,Ie(.04,.04,.75*r,10),Se.krom,s*.93+o,.26*r,c);for(let f=0;f<6;f++)D(i,new En(u,e==="zipzip"?.04:.026,6,14),l,s*.93+o,(.02+f*.085)*r,c,Math.PI/2)})))}function ly(i){let e=i.mod||{},t=new Dt,n=e.yay?.2:0;pr=!!e.sus;let r=new Dt,s=new Dt,a=i.teker*ze,o=55*ze,c=(i.teker-30)*ze;s.position.y=n,t.add(s);let u=Ut(Is(i.renk),{roughness:.32,metalness:.08}),l=Ut(Is(i.renk).multiplyScalar(.8),{roughness:.5}),f=Ut(i.renk2,{roughness:.4});[-.42,.42].forEach(M=>D(s,we(2.9,.13,.12,.03),Se.sasi,0,.54+c,M)),[-.9,0,.9].forEach(M=>D(s,we(.12,.1,.9,.03),Se.sasi,M,.54+c,0)),[-o,o].forEach(M=>{[-.55,.55].forEach(T=>{let b=new Dt;b.position.set(M*.86,.42+c/2,T),b.rotation.z=M>0?.32:-.32,s.add(b),D(b,Ie(.035,.035,.85,10),Se.krom);for(let v=0;v<6;v++)D(b,new En(.085,.022,6,14),Se.yay,0,-.26+v*.1,0,Math.PI/2)}),D(s,Ie(.035,.035,.95,8),Se.sasi,M*.55,.32+c/2,.36,0,0,M>0?1:-1).updateMatrix()});let h=.7+c;D(s,Vn(qn([[-1.64,h],[1.52,h],[1.7,h+.16],[1.68,h+.5],[1.62,h+.6,1.5,h+.62],[.95,h+.7],[-.4,h+.7],[-.42,h+.66],[-1.66,h+.66]]),1.6,.07),u),D(s,we(1.12,.05,1.28,.02),Se.ic,-1.04,h+.655,0),[-1,1].forEach(M=>D(s,we(1.26,.13,.13,.05),u,-1.02,h+.68,M*.72)),D(s,we(.12,.13,1.5,.05),u,-1.6,h+.68,0),D(s,we(3.1,.12,1.66,.05),l,-.06,h+.06,0),[-o,o].forEach(M=>[-1,1].forEach(_=>{let T=Vn(qn([[-.62,0],[-.5,.26],[-.36,.34],[.36,.34],[.5,.26],[.62,0],[.48,0],[.32,.18],[-.32,.18],[-.48,0]]),.26,.03);D(s,T,l,M,h-.02,_*.86)})),D(s,we(.55,.08,.72,.03),l,1.22,h+.68,0,0,0,-.1);let d=h+.66,p=.72;D(s,Vn(qn([[-.36,d],[-.3,d+p],[.56,d+p],[1,d]]),1.34,.02),Se.cam),D(s,we(1.02,.1,1.46,.05),u,.12,d+p+.02,0),[-1,1].forEach(M=>{D(s,we(.12,p,.1,.03),u,-.33,d+p/2,M*.67,0,0,-.08),D(s,we(.09,p,.09,.03),u,.24,d+p/2,M*.67),D(s,we(.1,.85,.1,.03),u,.8,d+p/2,M*.67,0,0,.55),D(s,we(.12,.16,.18,.04),l,.82,d+.12,M*.86),D(s,we(.16,.04,.04,.015),Se.krom,.02,h+.5,M*.82),D(s,Ie(.055,.055,.8,12),Se.krom,-.55,h+1,M*.62),D(s,Ie(.055,.055,.22,12),Se.krom,-.62,h+1.46,M*.62,0,0,.7),D(s,Ie(.045,.045,.95,10),Se.siyah,-1.06,h+.98,M*.55,0,0,-.95)}),D(s,we(.07,p,1.3,.02),u,-.35,d+p/2-.2,0),Hu(s,.12,d+.02),!e.tavan&&i.desen!=="goz"&&i.desen!=="dedektif"&&(D(s,we(.08,.06,1.1,.02),Se.siyah,.52,d+p+.1,0),[-.42,-.14,.14,.42].forEach(M=>{D(s,Ie(.1,.08,.1,16),Se.siyah,.54,d+p+.2,M,0,0,-Math.PI/2),D(s,Ie(.08,.08,.02,16),Se.far,.6,d+p+.2,M,0,0,-Math.PI/2)})),D(s,we(.06,.26,.8,.02),Se.siyah,1.68,h+.36,0);for(let M=0;M<3;M++)D(s,we(.04,.03,.76,.01),Se.krom,1.71,h+.28+M*.08,0);if([-.57,.57].forEach(M=>{D(s,we(.08,.2,.26,.04),Se.far,1.68,h+.38,M),D(s,we(.06,.16,.2,.03),Se.stop,-1.65,h+.42,M)}),D(s,we(.16,.16,1.64,.06),Se.sasi,1.72,h+.06,0),D(s,we(.14,.16,1.5,.05),Se.sasi,-1.7,h+.06,0),i.desen==="cizgi"&&(Hn(s,.8,M=>{M.fillStyle=i.renk2,M.beginPath(),M.moveTo(-80,54+c*50),M.lineTo(40,54+c*50),M.lineTo(81,60+c*50),M.lineTo(81,66+c*50),M.lineTo(36,62+c*50),M.lineTo(-80,62+c*50),M.fill()}),D(s,we(.62,.02,.2,.01),f,1.25,h+.735,0,0,0,-.1),D(s,we(.9,.02,.24,.01),f,.08,d+p+.07,0)),i.desen==="goz"){let M=Dr(.72,.12,.62).normalize();[-.4,.4].forEach(_=>{let T=Dr(.32,d+p+.24,_);D(s,new vt(.31,22,14,0,Math.PI*2,0,Math.PI*.62),u,T.x-.05,T.y-.02,T.z,0,0,.55),D(s,new vt(.27,24,16),Se.beyaz,T.x,T.y,T.z),D(s,new vt(.15,18,12),Se.goz,T.x+M.x*.155,T.y+M.y*.155,T.z+M.z*.155),D(s,new vt(.035,10,8),Se.beyaz,T.x+M.x*.29+.02,T.y+.1,T.z+M.z*.29)}),Hn(s,.8,_=>{let T=c*50;_.fillStyle=i.renk2,_.beginPath(),_.moveTo(-80,46+T),_.quadraticCurveTo(0,56+T,80,46+T),_.lineTo(80,42+T),_.lineTo(-80,42+T),_.fill(),[[-64,64,6],[-46,58,4],[-30,66,5],[-12,60,3.5]].forEach(([b,v,A])=>{_.beginPath(),_.arc(b,v+T,A,0,7),_.fill()}),_.strokeStyle="#2f6b33",_.lineWidth=3.4,_.lineCap="round",_.beginPath(),_.arc(56,72+T,17,Math.PI*1.08,Math.PI*1.85),_.stroke(),_.fillStyle="#f2a9a0",_.beginPath(),_.arc(34,68+T,4,0,7),_.fill()})}if(i.desen==="bulut"&&(Hn(s,.8,M=>{let _=c*50;M.fillStyle="#ffffff",[[-50,50,1],[10,54,1.15],[58,48,.8]].forEach(([T,b,v])=>{ni(M,T,b+_,8*v),ni(M,T-9*v,b-2+_,5.5*v),ni(M,T+10*v,b-1.5+_,6*v),M.fillRect(T-13*v,b-7.5*v+_,27*v,6*v)})}),[[1.2,.24,.1],[1.42,-.2,.12]].forEach(([M,_,T])=>D(s,new vt(T*1.6,14,8).scale(1.3,.25,1),f,M,h+.74,_,0,0,-.1))),i.desen==="kaplan"&&(Hn(s,.8,M=>{let _=c*50;M.fillStyle=i.renk2;for(let T=0;T<8;T++){let b=-72+T*20,v=T%2;M.beginPath(),M.moveTo(b,(v?67:41)+_),M.lineTo(b+9,(v?67:41)+_),M.lineTo(b+7,(v?47:60)+_),M.fill()}}),[.98,1.2,1.42].forEach((M,_)=>D(s,we(.09,.02,.9-_*.16,.01),f,M,h+.745-_*.02,0,0,0,-.1)),[-.2,.1,.4].forEach(M=>D(s,we(.1,.02,.9,.01),f,M,d+p+.07,0)),[-.5,.5].forEach(M=>D(s,new Ft(.17,.32,4),u,-.25,d+p+.2,M))),i.desen==="yildiz"&&(Hn(s,.8,M=>{let _=c*50;M.fillStyle=i.renk2,[[-60,54,9],[-34,50,5],[-10,56,8],[18,50,5],[46,55,9],[70,49,5]].forEach(([T,b,v])=>Vu(M,T,b+_,v))}),e.arka||[-1,1].forEach(M=>{D(s,Ie(.15,.15,.9,16),f,-1.15,h+.95,M*.3,0,0,Math.PI/2),D(s,new Ft(.15,.3,16),ka(i.jant),-.55,h+.95,M*.3,0,0,-Math.PI/2)})),i.desen==="ayi"&&([-.48,.48].forEach(M=>{D(s,new vt(.23,18,12),u,-.12,d+p+.2,M),D(s,new vt(.13,14,10),f,.02,d+p+.21,M)}),D(s,new vt(.2,16,12).scale(.7,.7,1.1),Se.goz,1.74,h+.6,0),Hn(s,.8,M=>{let _=c*50;M.fillStyle=i.renk2,[-52,0,50].forEach(T=>{ni(M,T,49+_,6.5),[-7,0,7].forEach(b=>ni(M,T+b,59+_-Math.abs(b)*.3,2.9))})})),i.desen==="uyari"&&(Hn(s,.8,M=>{let _=c*50;M.save(),M.beginPath(),M.rect(-80,44+_,160,13),M.clip(),M.fillStyle="#6b6a66";for(let T=0;T<12;T++)M.beginPath(),M.moveTo(-92+T*16,44+_),M.lineTo(-84+T*16,44+_),M.lineTo(-74+T*16,57+_),M.lineTo(-82+T*16,57+_),M.fill();M.restore()}),e.on||D(s,Vn(qn([[0,-.3],[.34,-.42],[.42,-.36],[.16,-.18],[.1,.12],[.24,.5],[.14,.54],[-.02,.2]]),2.3,.02),Ut(11112261,{roughness:.85}),2.02,h-.1,0),[-.6,.6].forEach(M=>D(s,we(.7,.12,.12,.03),l,1.75,h+.02,M)),D(s,we(.5,.3,1,.06),l,-1.1,h+.84,0)),i.desen==="elmas"){Hn(s,.8,_=>{let T=c*50;_.fillStyle=i.renk2,[-56,-28,0,28,56].forEach((b,v)=>{let A=v%2?7:11;_.beginPath(),_.moveTo(b,54+A+T),_.lineTo(b+A*.8,54+T),_.lineTo(b,54-A+T),_.lineTo(b-A*.8,54+T),_.fill()})});let M=Ut(12178406,{roughness:.3,metalness:.15,flatShading:!0});[[-1.05,0,.42],[-1.36,.36,.26],[-.8,-.38,.28],[-1.4,-.3,.22]].forEach(([_,T,b])=>D(s,new gs(b,0).scale(.75,1.25,.75),M,_,h+.72+b,T)),D(s,new gs(.17,0),M,1.52,h+.86,0)}if(i.desen==="lav"){Hn(s,.8,T=>{let b=c*50;[["#d98a45",0],["#e6bb74",5]].forEach(([v,A])=>{T.fillStyle=v,T.beginPath(),T.moveTo(-80,42+b);for(let L=0;L<9;L++)T.lineTo(-74+L*18,(L%2?53:65)-A*1.6+b);T.lineTo(80,42+b),T.fill()})});let M=Ut(7827820,{roughness:.9,flatShading:!0}),_=Ut(14256709,{roughness:.6});D(s,new Yi(.2,.6,.62,9),M,-1.05,h+.98,0),D(s,Ie(.17,.2,.06,9),_,-1.05,h+1.3,0),[.4,2.1,4.2].forEach(T=>D(s,we(.09,.4,.1,.03),_,-1.05+Math.cos(T)*.33,h+1.12,Math.sin(T)*.33,0,-T,.5))}if(i.desen==="pul"&&(Hn(s,.8,M=>{let _=c*50;M.fillStyle=i.renk2;for(let T=0;T<2;T++)for(let b=0;b<9;b++)M.beginPath(),M.arc(-72+b*18+T*9,62-T*10+_,7.5,Math.PI,0),M.fill()}),[-.36,.36].forEach(M=>{D(s,new Ft(.11,.55,10),Se.beyaz,-.02,d+p+.27,M,0,0,.55),D(s,new vt(.17,16,12),Se.beyaz,1.28,h+.82,M*.9),D(s,new vt(.085,12,8),Se.goz,1.4,h+.86,M*.9+.05),D(s,new Ft(.07,.2,8),Se.beyaz,1.74,h+.12,M*.7,0,0,Math.PI)}),[[-.62,.3],[-.95,.36],[-1.3,.3]].forEach(([M,_])=>D(s,new Ft(.16,_*1.5,4),f,M,h+.7+_*.7,0)),D(s,new Ft(.2,1,10),u,-2.05,h+.62,0,0,0,1.1),D(s,new Ft(.17,.3,4),f,-2.52,h+.9,0,0,0,.9),[-1,1].forEach(M=>D(s,Vn(qn([[0,0],[-.25,.75],[-1.05,.95],[-.8,.55],[-.95,.35],[-.6,.25],[-.62,.05]]),.05,.01),f,-.5,h+.68,M*.76,M*.35))),i.desen==="dedektif"){Hn(s,.8,_=>{let T=c*50;_.fillStyle=i.renk2,_.fillRect(-80,42+T,160,3),_.fillRect(-80,62+T,116,3),[-58,-22,14,50].forEach(b=>{_.beginPath(),_.ellipse(b,52+T,7,4.6,.3,0,7),_.fill(),[-7,-2.3,2.3,7].forEach((v,A)=>ni(_,b+v,58.6+T-Math.abs(v)*.25,1.9))})});let M=Ut(12755054,{roughness:.85});D(s,Ie(.62,.66,.06,28).scale(1.15,1,1),M,.12,d+p+.1,0),D(s,Ie(.36,.42,.36,24).scale(1.15,1,1),M,.12,d+p+.3,0),D(s,Ie(.425,.43,.09,24).scale(1.15,1,1),l,.12,d+p+.17,0),D(s,new En(.33,.055,8,28),Se.krom,-1.1,h+1.3,0,0,.4),D(s,Ie(.3,.3,.03,24),Se.cam,-1.1,h+1.3,0,Math.PI/2,0,.4),D(s,Ie(.055,.065,.5,10),l,-1.1,h+.8,0)}pr=!1,Xu(s,i,{gen:1.7,on:[1.76,h-.02],kaput:[1.15,h+.72],yan:[-.05,h-.1,.92],dik:[-.55,h+.66,.62],arkaAlt:[-1.78,h+.1],tavan:[.12,d+p+.07+({goz:.42,dedektif:.42}[i.desen]||0)],arka:[-1.42,h+.72],sus:[55+c*50,78,10,7],susZ:.8},l),n&&Md(t,e.yay,o,.55,1.05);let m=dr(t);r.add(m);let x=new Dt;[-o,o].forEach(M=>{D(x,Ie(.07,.07,1.7,12),Se.sasi,M,0,0,Math.PI/2),D(x,new vt(.19,16,12),Se.sasi,M,0,0)}),r.add(dr(x));let g=Ps(a,.66,i.jant,!0,e.teker),y=[];return[-o,o].forEach(M=>[-1,1].forEach(_=>{let T=g.clone();T.position.set(M,0,_*.98),r.add(T),y.push(T)})),{kok:r,govde:m,tekerler:y,R:a,kal:n,alev:Wu(r,-1.78,.98+c+n,.42)}}function cy(i){pr=!!(i.mod||{}).sus;let t=new Dt,n=new Dt,r=i.teker*ze,s=55*ze,a=Ut(Is(i.renk),{roughness:.6,metalness:.08}),o=Ut(i.renk2,{roughness:.6}),c=Ut(Is(i.renk).multiplyScalar(.8),{roughness:.65}),u=g=>{let y=new li;return y.moveTo(-s,-g),y.lineTo(s,-g),y.absarc(s,0,g,-Math.PI/2,Math.PI/2,!1),y.lineTo(-s,g),y.absarc(-s,0,g,Math.PI/2,Math.PI*1.5,!1),y};[-1,1].forEach(g=>{D(n,Vn(u(r*.97),.52,.04),Se.lastik,0,0,g*.86);for(let y=0;y<9;y++)[-1,1].forEach(M=>D(n,we(.12,.05,.56,.015),Se.sasi,-s+y*s/4,M*r*.98,g*.86));for(let y=0;y<5;y++)[0,1].forEach(M=>{let _=-Math.PI/2+(y+.5)*Math.PI/5+(M?Math.PI:0);D(n,we(.05,.12,.56,.015),Se.sasi,(M?-s:s)+Math.cos(_)*r*.98,Math.sin(_)*r*.98,g*.86,0,0,_)});D(n,we(3.5,.07,.62,.03),c,0,r+.08,g*.86)});let l=r+.04;D(n,Vn(qn([[-1.6,.12],[1.35,.12],[1.85,.42],[1.45,l+.36],[-1.5,l+.36],[-1.72,.5]]),1.5,.05),a),D(n,Vn(qn([[-.95,0],[.55,0],[.85,.2],[.5,.52],[-.75,.52],[-1.05,.25]]),1.24,.08),o,-.05,l+.36,0);let f=i.desen==="super";(f?[-.24,.24]:[0]).forEach(g=>{D(n,Ie(.1,.12,1.7,16),c,1.55,l+.64,g,0,0,-Math.PI/2),D(n,Ie(.15,.15,.3,16),c,2.35,l+.64,g,0,0,-Math.PI/2)}),f&&(Hn(n,.75,g=>{g.fillStyle=i.jant;for(let y=0;y<7;y++)ni(g,-66+y*20,l*50+10,2.6)}),[-1,1].forEach(g=>{let y=new li;for(let M=0;M<10;M++){let _=Math.PI/2+M*Math.PI/5,T=M%2?.1:.21;y[M?"lineTo":"moveTo"](Math.cos(_)*T,Math.sin(_)*T)}y.closePath(),D(n,new sr(y,{depth:.04,bevelEnabled:!1}).translate(0,0,-.02),ka(i.jant),-.2,l+.62,g*.65),D(n,we(.9,.26,.3,.06),c,-1,r+.24,g*.9)})),i.desen==="alev"&&Hn(n,.75,g=>{[["#cf7a4c",0],["#e0b368",6]].forEach(([y,M])=>{g.fillStyle=y;let _=r*50-14;g.beginPath(),g.moveTo(-84+M,_);for(let T=0;T<5;T++){let b=-84+M+T*32;g.quadraticCurveTo(b+3,_+18,b+14,_+38-M*1.6),g.quadraticCurveTo(b+16,_+18,b+28,_+14),g.quadraticCurveTo(b+29,_+6,b+32,_)}g.fill()})}),i.id==="tank2"&&([-1,1].forEach(g=>{D(n,we(.55,.3,.26,.05),c,-1.2,r+.26,g*.92),D(n,Ie(.12,.12,.4,14),o,-.6,r+.24,g*.92,0,0,Math.PI/2)}),D(n,Ie(.16,.16,1.2,14),Ut(12032620,{roughness:.9}),-1.62,l+.5,0,Math.PI/2)),D(n,we(.3,.32,.5,.08),c,.75,l+.62,0),D(n,Ie(.3,.33,.12,20),c,-.35,l+.92,0),Hu(n,-.4,l+.95,.85),D(n,Ie(.015,.015,1.1,6),Se.siyah,-.95,l+1.35,-.4),D(n,we(.34,.2,.02,.005),ka("#E39A3B"),-.78,l+1.78,-.4),[-.5,.5].forEach(g=>{D(n,we(.1,.14,.2,.04),Se.far,1.68,.62,g),D(n,Ie(.07,.07,.3,12),Se.krom,-1.72,.55,g*.7,0,0,Math.PI/2)}),[[-.5,.28,.2],[.05,.2,.15],[-.85,.35,.12]].forEach(([g,y,M])=>[-1,1].forEach(_=>D(n,new vt(M,12,8).scale(1.3,.8,.12),c,g,l+.36+y,_*.63))),pr=!1,Xu(n,i,{gen:1.5,on:[1.62,.28],yan:[-.1,r+.2,1.1],dik:[-1.35,l+.36,.5],arkaAlt:[-1.72,.45],tavan:[-.75,l+.86],arka:[-1.4,l+.36],sus:[r*50+13,66,6.5,9],susZ:.75},c);let h=dr(n);t.add(h);let d=new Dt,p=ka(i.renk2);D(d,Ie(.33,.33,.1,22),p,0,0,0,Math.PI/2),D(d,Ie(.12,.12,.16,14),Se.krom,0,0,0,Math.PI/2);for(let g=0;g<5;g++){let y=g*Math.PI*2/5;D(d,Ie(.045,.045,.13,8),Se.siyah,Math.cos(y)*.22,Math.sin(y)*.22,0,Math.PI/2)}let m=dr(d),x=[];return[-s,0,s].forEach(g=>[-1,1].forEach(y=>{let M=m.clone();M.position.set(g,0,y*1.14),t.add(M),x.push(M)})),{kok:t,govde:h,tekerler:x,R:r,alev:Wu(t,-1.85,.55,.35)}}function uy(i){let e=i.parca||{},t=i.mod||{},n=new Dt,r=(e.yay?.34:0)+(e.teker?.1:0),s=new Dt,a=new Dt,o=i.teker*ze,c=55*ze,u=(e.teker?Math.max(24,i.teker-7)*ze:o)+.09,l=-.06;a.position.y=r,n.add(a),pr=!!t.sus;let f=Ut(Is(i.renk),{roughness:.26,metalness:.08}),h=Ut(i.renk2,{roughness:.45}),d=new li,p=Math.asin(-l/u),m=Math.cos(p)*u;d.moveTo(-1.7,l),d.lineTo(-c-m,l),d.absarc(-c,0,u,Math.PI+p,-p,!0),d.lineTo(c-m,l),d.absarc(c,0,u,Math.PI+p,-p,!0),d.lineTo(1.72,l),d.quadraticCurveTo(1.86,.02,1.84,.3),d.quadraticCurveTo(1.82,.56,1.55,.64),d.quadraticCurveTo(1.2,.78,.9,.82),d.lineTo(-1.1,.88),d.quadraticCurveTo(-1.6,.9,-1.76,.8),d.quadraticCurveTo(-1.86,.5,-1.8,.1),d.closePath(),D(a,Vn(d,1.62,.08),f),D(a,we(3.3,.6,1,.05),Se.ic,0,.28,0),D(a,we(1,.12,1.66,.04),h,0,0,0),D(a,Vn(qn([[-1.12,.84],[-.78,1.42,-.2,1.42],[.35,1.42,.9,.8]]),1.26,.03),Se.cam);let x=qn([[-1.24,.82],[-.86,1.5,-.2,1.5],[.42,1.5,1.02,.78]]),g=new rr;g.moveTo(-.98,.9),g.quadraticCurveTo(-.7,1.38,-.28,1.39),g.lineTo(-.28,.9),g.closePath();let y=new rr;y.moveTo(-.17,.9),y.lineTo(-.17,1.39),y.quadraticCurveTo(.3,1.36,.76,.88),y.closePath(),x.holes.push(g,y),[-1,1].forEach(b=>{D(a,Vn(x,.1,.02),f,0,0,b*.62).updateMatrix()}),D(a,we(.95,.08,1.26,.035),f,-.24,1.43,0),Hu(a,-.12,.74,.92),(i.desen==="serit"||i.desen==="numara")&&[-.2,.2].forEach(b=>{D(a,we(.9,.02,.2,.01),h,-.24,1.475,b),D(a,we(.72,.02,.2,.01),h,1.23,.755,b,0,0,-.26),D(a,we(.5,.02,.2,.01),h,-1.44,.885,b)}),Hn(a,.81,b=>{b.fillStyle=i.renk2,i.desen==="serit"&&(b.fillRect(-86,30.5,170,4.6),b.fillRect(-86,25.8,174,2.4)),i.desen==="yildiz"&&[[-84,37,4.5],[-22,32,4],[-8,21,6.5],[8,33,5],[22,18,4],[80,28,4]].forEach(([v,A,L])=>Vu(b,v,A,L)),i.desen==="arazi"&&(b.beginPath(),b.moveTo(-22,8),b.lineTo(-12,26),b.lineTo(-5,18),b.lineTo(6,34),b.lineTo(22,8),b.fill(),b.fillRect(-88,36,176,2.6)),i.desen==="numara"&&(b.fillRect(-86,32,170,3),ni(b,0,21,13),b.fillStyle="#2f3338",b.save(),b.translate(0,21),b.scale(1,-1),b.font="900 21px system-ui,-apple-system,sans-serif",b.textAlign="center",b.textBaseline="middle",b.fillText("7",0,1.5),b.restore()),i.desen==="nokta"&&[[-84,35],[-20,14],[-14,32],[0,22],[12,35],[20,13],[82,26],[-86,22],[44,36],[-44,38]].forEach(([v,A])=>ni(b,v,A,3.8)),i.desen==="ok"&&(b.fillRect(-86,28,128,4.5),b.beginPath(),b.moveTo(40,21),b.lineTo(76,30.2),b.lineTo(40,39.5),b.fill())}),!t.arka&&(i.desen==="numara"||i.desen==="ok")&&(D(a,we(.34,.05,1.6,.02),h,-1.62,1.22,0,0,0,.12),[-.55,.55].forEach(b=>D(a,we(.1,.36,.05,.02),h,-1.58,1.04,b))),i.desen==="arazi"&&!t.tavan&&([-.48,.48].forEach(b=>D(a,Ie(.03,.03,1.1,8),Se.siyah,-.24,1.56,b,0,0,Math.PI/2)),[-.6,-.24,.12].forEach(b=>D(a,Ie(.025,.025,1,8),Se.siyah,b,1.57,0,Math.PI/2)),D(a,we(.5,.24,.6,.05),h,-.42,1.7,0),D(a,new En(.26,.1,10,22),Se.lastik,-1.92,.62,0,0,Math.PI/2),D(a,Ie(.05,.05,1.5,10),Se.krom,1.93,.42,0,Math.PI/2)),i.desen==="nokta"&&!t.tavan&&([-.16,.16].forEach(b=>D(a,new vt(.15,14,10).scale(.5,.8,1.1),h,.02,1.56,b*1.3)),D(a,new vt(.08,12,8),h,.02,1.55,0)),[-.52,.52].forEach(b=>{D(a,we(.16,.16,.34,.06),Se.far,1.74,.42,b,0,0,.15),D(a,we(.08,.14,.34,.03),Se.stop,-1.8,.6,b),D(a,Ie(.055,.055,.16,12),Se.krom,-1.84,.04,b*.6,0,0,Math.PI/2)}),D(a,we(.08,.16,.7,.03),Se.siyah,1.83,.2,0),[-1,1].forEach(b=>{D(a,we(.14,.13,.2,.05),f,.68,.98,b*.78),D(a,we(.16,.035,.03,.01),Se.krom,-.26,.76,b*.82)}),e.yay&&Md(n,t.yay,c,.42,1),r&&[-.36,.36].forEach(b=>D(n,we(2.6,.1,.1,.03),Se.sasi,0,r-.1,b)),t.motor==="guc"&&(D(a,we(.56,.2,.56,.05),Se.sasi,1.16,.86,0),D(a,we(.44,.16,.46,.05),Se.parca,1.12,1.02,0),[-.13,.13].forEach(b=>D(a,Ie(.09,.07,.14,14),Se.parca,1.16,1.15,b)),[-1,1].forEach(b=>{D(a,Ie(.055,.055,1.3,12),Se.parca,-.1,.1,b*.86,0,0,Math.PI/2),D(a,Ie(.055,.055,.3,12),Se.parca,-.82,.2,b*.86,0,0,.8)})),t.on==="koruma"&&([-1,1].forEach(b=>{D(a,Ie(.05,.05,.8,10),Se.parca,-1,1.2,b*.52,0,0,.3),D(a,Ie(.045,.045,.75,10),Se.parca,-1.38,1.18,b*.52,0,0,-.75)}),D(a,Ie(.05,.05,1.08,10),Se.parca,-1.12,1.57,0,Math.PI/2)),pr=!1,Xu(a,i,{alcak:!0,gen:1.58,on:[1.86,0],kaput:[1.16,.77],yan:[-.1,.1,.88],dik:[-1.2,.86,.48],arkaAlt:[-1.86,.16],tavan:[-.24,1.47],arka:[-1.52,.88],sus:[22,26,11,3],susZ:.81},h);let M=dr(n);if(s.add(M),e.teker||e.yay){let b=new Dt;[-c,c].forEach(v=>{D(b,Ie(.065,.065,1.7,12),Se.sasi,v,0,0,Math.PI/2),D(b,new vt(.15,14,10),Se.sasi,v,0,0)}),s.add(dr(b))}let _=e.teker?Ps(o,.56,i.jant,!0,t.teker):Ps(o,.36,i.jant,!1),T=[];return[-c,c].forEach(b=>[-1,1].forEach(v=>{let A=_.clone();A.position.set(b,0,v*(e.teker?1:.68)),s.add(A),T.push(A)})),{kok:s,govde:M,tekerler:T,R:o,alcak:!0,kal:r,alev:Wu(s,-1.9,.06+r,.31)}}var Ba={},hy=()=>new Set([...Object.values(Se),...Object.values(zu),...Object.values(Gu),yd,vd]);function fy(i){let e=Object.keys(Ba).filter(n=>n.includes("|"));if(e.length<=6)return;let t=hy();e.slice(0,e.length-6).forEach(n=>{let r=Ba[n];i.includes(r)||r.kok.parent||(r.kok.traverse(s=>{s.isMesh&&(s.geometry.dispose(),t.has(s.material)||(s.material.map&&s.material.map.dispose(),s.material.dispose()))}),delete Ba[n])})}function _d(i){let e=i.gor||i.id;return Ba[e]||(Ba[e]=i.tur==="araba"?uy(i):i.tur==="tank"?cy(i):ly(i))}var dy=["#8FA3B8","#C08A66","#7FAE92","#CDB367","#A08FC0","#C48C8C"];function py(i,e){let t=new ht(i),n=t.clone().multiplyScalar(.72),r=sn([[jt(1.5,.36,3,0,.37,0,5,2,8),t],[jt(1.54,.1,3.06,0,.2,0,4,1,6),n],[new Yi(.72,1,.36,4,2).rotateY(Math.PI/4).scale(1.02,1,1.28).translate(0,.72,-.2),"#BFD6E2"],[jt(1.06,.06,1.34,0,.92,-.2,4,1,4),t],...[-1,1].flatMap(u=>[[jt(.06,.4,.08,u*.6,.73,-.2),t],[jt(.3,.14,.06,u*.52,.42,1.52),"#F5EFD6"],[jt(.26,.12,.06,u*.54,.42,-1.52),"#B8605A"],...[-.95,.95].map(l=>[new Yi(.21,.21,.2,14).rotateZ(Math.PI/2).translate(u*.68,.21,l),"#3A3A3D"])]),[jt(.6,.12,.06,0,.4,1.52),"#4A4D52"],[jt(1.5,.1,.12,0,.24,1.54),"#B9BEC4"],[jt(.36,.1,.03,0,.26,1.61),"#F4F4EE"]]),s=r.attributes.position,a=new Float32Array(s.count*3),o=Dr(),c=(u,l,f)=>Math.sin(u*7.1+f*4.3+e)*.5+Math.sin(f*8.7-u*3.1+l*5+e*2)*.5;for(let u=0;u<s.count;u++){o.fromBufferAttribute(s,u);let l=c(o.x,o.y,o.z);a[u*3]=o.x*.05+l*.03,a[u*3+1]=-o.y*.7+(o.y>.3?l*.045:0),a[u*3+2]=o.z*.05+l*.05}return r.morphAttributes.position=[new In(a,3)],r.morphTargetsRelative=!0,r.boundingSphere=new Ri(Dr(0,.4,0),2.1),r}var $l=[{gok:["#8fc6ea","#c6e4f4","#e4f1f3"],sis:12769760,yer:["#86b862","#6fa350","#a4c873"],yol:["#c39a6b","#a57d52"],dag:["#9CC3A0","#A9CBB0","#8FB99A"],cicek:["#F6D35E","#F3F1EA","#E9A0B4","#B7A2DA"],toz:13217414,bitki:"cayir"},{gok:["#a9cfe0","#e8dcc0","#f0e2c6"],sis:14667956,yer:["#d3ae77","#c9a26b","#d9b782"],yol:["#c49869","#b1865a"],dag:["#D9B48A","#CFA57C","#E0C09A"],cicek:["#E9A05E","#D98484","#F3E3B0","#C9B36A"],toz:14269580,bitki:"col"},{gok:["#9dbdd6","#c9dce8","#dbe6ec"],sis:12899036,yer:["#bccad5","#b1c1ce","#c4d1db"],yol:["#b7aca0","#a89d92"],dag:["#B4C8D8","#C3D3DF","#A6BCCE"],cicek:["#C3D3DF","#B9CBDA","#CBD8E2","#D3DEE6"],toz:13358814,bitki:"kar"},{gok:["#86c3df","#c0e2ee","#e3f0f0"],sis:12572378,yer:["#cdb988","#c4ae7d","#b7ba7f"],yol:["#c7a67a","#b89467"],dag:["#A3C6B4","#B4D0BE","#93BAA8"],cicek:["#F3F1EA","#E9A0B4","#F6D35E","#E9A05E"],toz:14469018,bitki:"sahil"},{gok:["#a3b9c9","#cbd6dc","#dde1e0"],sis:12897230,yer:["#a79d8c","#9b9182","#a0a383"],yol:["#9a8c7c","#897b6d"],dag:["#A8A297","#B7B1A5","#99948B"],cicek:["#F6D35E","#C9B36A","#E3DCCB","#B7A2DA"],toz:12168862,kaya:"#9C9283",bitki:"ocak"},{gok:["#9fc0d2","#dcdcc6","#ecdfc4"],sis:14077880,yer:["#b3a463","#a39459","#bfae70"],yol:["#b08a60","#98764f"],dag:["#C2A57E","#B79A78","#CDB48D"],cicek:["#D9A05E","#E3C98A","#C98F6A","#D9B25E"],toz:13217414,bitki:"cayir",yaprak:["#C98A4B","#BC7A44","#D09A55","#D6A85E","#B98348"],hava:["#C98A4B","#D6A85E","#B9764A"]},{gok:["#8c9cc4","#dcb9ad","#eecfae"],sis:13810092,yer:["#8c9a69","#7f8d60","#98a573"],yol:["#a98464","#957253"],dag:["#A392AE","#B09DB4","#94859F"],cicek:["#E3B58A","#D9A0A8","#E9D3A6","#B7A2DA"],toz:13216142,bitki:"cayir",yaprak:["#84945F","#7A8A58","#8D9C67","#95A36D","#81905C"]},{gok:["#b9c8ea","#ecd6e4","#f6e6e4"],sis:14930910,yer:["#cdb1c6","#c2a5bc","#d6bccd"],yol:["#c49c86","#b38b76"],dag:["#D9B3C8","#C9B0D9","#E3C3CB"],cicek:["#F0D28A","#F0A9BC","#A9CFE3","#BBDDB2"],toz:14928320,bitki:"seker"},{gok:["#5f6f94","#8894b0","#a9b0c0"],sis:10134196,yer:["#a3a5ab","#96989f","#adafb4"],yol:["#8f9199","#82848c"],dag:["#8C90A0","#9A9EAC","#7F8495"],cicek:["#A9B4C9","#B7BAC4","#C6C8CF","#9FA8BC"],toz:11843261,kaya:"#9A9CA4",bitki:"ocak",ay:!0},{gok:["#86bfe0","#c9e2ee","#f0e6da"],sis:13359836,yer:["#8fb873","#82aa67","#9cc37f"],yol:["#c2a07c","#b08e6b"],dag:["#A9C0D0","#B9CCD9","#9BB3C5"],cicek:["#E9A05E","#D98CA4","#7FB2D6","#E9CF72"],toz:13481365,bitki:"cayir",yaprak:["#7DB07A","#74A671","#88BB82","#91C28A","#79AC76"],hava:["#D9A05E","#C98CA4","#7FA9C6","#A6BE7A"]}];$l[2].hava=["#DDE6ED","#D3DEE6","#E3EAEF"];function Sd(i,e){let t=new Xl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Ar,t.toneMapping=ba,t.toneMappingExposure=.6;let n=new tr,r=new Cn(34,1,2,190),s=new As(t),a=s.fromScene(new Kl,.04).texture;s.dispose(),n.environment=a,n.environmentIntensity=.38,n.add(new _s(15398143,10128754,1.65));let o=new ys(16773334,1.4);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:60}),o.shadow.bias=-6e-4,o.shadow.normalBias=.04,n.add(o,o.target);let c=1,u=1,l=1,f=null,h=null,d=null,p=0,m=0,x=0,g=0,y=[1.5,1.2,1,.8,.8],M=0,_=0,T=0;function b(){t.setPixelRatio(Math.min(window.devicePixelRatio||1,y[M])),t.setSize(c,u,!1),o.castShadow=M<4}function v(H){if(_++,T+=H,_<90)return;let V=T/_;_=0,T=0,V>.025&&M<y.length-1&&(M++,b())}function A(H,V){c=H,u=V,l=Math.max(.42,Math.min(u/720,c/620)),r.aspect=c/u,r.updateProjectionMatrix(),b()}let L=null,R=0,U=60,B=H=>e.zemin(d,H/ze)*ze;function te(H){let V=Math.max(0,Math.min(L.length-1.001,(H/ze-R)/U)),E=Math.floor(V);return L[E]+(L[E+1]-L[E])*(V-E)}let I=[];function Y(H,V){for(let E of I)if(H>E[0]&&H<E[2])return Math.min(V,E[1]+(E[3]-E[1])*(H-E[0])/(E[2]-E[0]));return V}function q(H,V){let E=B(H),S=Math.abs(V);if(S<=2.45)return E;if(V>0)return Y(H,E)-(V-2.5)*.36-Math.max(0,V-9)*1.2;let F=Ou(2.5,13,S),Z=Math.sin(H*.21+V*.13)*.9+Math.sin(H*.083-V*.21+2)*1.3,J=Y(H,E),Q=J+(te(H)-J)*F+Z*Ou(8,30,S)+Math.max(0,S-26)*.07;return G===null?Q:Q+(Math.min(Q,G-1.5)-Q)*Ou(15,30,S)}let G=null,oe=!1,W=[];function ie(H,V,E){if(d=H,!f||f.userData.no!==H.no){f&&(n.remove(f),f.traverse(S=>{S.geometry&&S.geometry.dispose(),S.isInstancedMesh&&S.dispose(),S.material&&(S.material.map&&S.material.map.dispose(),S.material.dispose())})),L=[],R=-2200;for(let S=R;S<H.bitis+4200;S+=U){let F=0;for(let Z=-12;Z<=12;Z++)F+=e.zemin(H,S+Z*75);L.push(F/25*ze)}I=[];for(let S=1;S<H.pts.length-2;S++){let F=H.pts[S-1],Z=H.pts[S],J=H.pts[S+1],Q=H.pts[S+2];Math.abs(J[0]-Z[0]-30)<.5&&Math.abs(J[1]-Z[1]+10)<.5&&I.push([F[0]*ze,F[1]*ze,Q[0]*ze,Q[1]*ze])}G=$l[H.tema].bitki==="sahil"?Math.min(...L)-.6:null,f=he(H),f.userData.no=H.no,n.add(f)}H.arabalar.forEach((S,F)=>{f.userData.hurda[F].userData.c=S,f.userData.hurda[F].morphTargetInfluences[0]=0}),H.altinlar.forEach(S=>{S.t3=0}),f.userData.altinSay=-1,Ne.forEach(S=>{S.visible=!1}),f.userData.kopru.visible=!e.ezebilir(V),f.userData.hizli.visible=V.tur==="araba",oe=V.tur==="tank",f.userData.varil.visible=f.userData.tahta.visible=oe,W=H.hedefler.map(()=>0),Vt(0,!0),Re=H.engeller.map(()=>0),nt(0,!0),_e(),f.userData.dev&&f.userData.dev.p.forEach(S=>{S.userData.t=0}),pt.forEach(S=>{S.visible=!1}),h&&n.remove(h.kok),h=_d(V),n.add(h.kok),p=E.x,m=E.y,x=0,g=0,Ye=Rt=et=0,_=T=0}function he(H){let V=new Dt,E=xd(77+H.no),S=$l[H.tema],F=-34,Z=H.bitis*ze+52,J=document.createElement("canvas");J.width=4,J.height=256;let Q=J.getContext("2d"),le=Q.createLinearGradient(0,0,0,256);S.gok.forEach((k,ve)=>le.addColorStop([0,.55,1][ve],k)),Q.fillStyle=le,Q.fillRect(0,0,4,256);let X=new fs(J);X.colorSpace=Fn,n.background&&n.background.dispose(),n.background=X,n.fog=new ls(S.sis,20,125),Ne.forEach(k=>k.material.color.set(S.toz));let $=[16,9,6.5,4.6,3.4,2.7,2.5,2.4,1.35,1.1,.6,0,-.6,-1.1,-1.35,-2.4,-2.5,-2.7,-3.6,-5.2,-7.5,-11,-16,-24,-36,-56,-90],ce=[];for(let k=F;k<=Z;k+=.28)ce.push(k);H.pts.forEach(k=>{let ve=k[0]*ze;ve>F&&ve<Z&&ce.push(ve)}),ce.sort((k,ve)=>k-ve);let P=ce.filter((k,ve)=>!ve||k-ce[ve-1]>.02),[ee,se,be,ye,Ae]=[...S.yer,...S.yol].map(k=>new ht(k)),Le=new ht,Ze=$.length,Me=160,$e=new dn({vertexColors:!0,map:Cs(256,256,(k,ve,We)=>{let at=k.createImageData(ve,We),rt=xd(5);for(let ot=0;ot<ve*We;ot++){let qe=222+rt()*33;at.data.set([qe,qe,qe,255],ot*4)}k.putImageData(at,0,0),k.globalAlpha=.1;for(let ot=0;ot<260;ot++)k.fillStyle=ot%2?"#fff":"#777",k.beginPath(),k.ellipse(rt()*ve,rt()*We,2+rt()*7,1+rt()*4,rt()*3,0,7),k.fill()})});$e.map.wrapS=$e.map.wrapT=is;for(let k=0;k<P.length-1;k+=Me){let ve=Math.min(P.length-1,k+Me),We=ve-k+1,at=[],rt=[],ot=[],qe=[],kt=[];for(let An=0;An<We;An++)for(let Kn=0;Kn<Ze;Kn++){let Xn=P[k+An],wn=$[Kn],Ds=q(Xn,wn);at.push(Xn,Ds,wn),ot.push(Xn/3,wn/3);let Rn=.3,Ui=-(q(Xn+Rn,wn)-q(Xn-Rn,wn))/(2*Rn),Nr=-(q(Xn,wn+Rn)-q(Xn,wn-Rn))/(2*Rn),nc=Math.hypot(Ui,1,Nr);rt.push(Ui/nc,1/nc,Nr/nc);let ic=Math.abs(wn),rc=Math.sin(Xn*.5+wn*.9)*.5+Math.sin(Xn*.17-wn*.33)*.5;if(ic<2.45?Le.copy(ye).lerp(Ae,ic>.5&&ic<1.3?.75:.15+.2*Math.abs(rc)):Le.copy(ee).lerp(rc>0?be:se,Math.abs(rc)*.55),qe.push(Le.r,Le.g,Le.b),An<We-1&&Kn<Ze-1){let Ur=An*Ze+Kn;kt.push(Ur,Ur+Ze,Ur+1,Ur+1,Ur+Ze,Ur+Ze+1)}}let Ht=new rn;Ht.setAttribute("position",new _t(at,3)),Ht.setAttribute("normal",new _t(rt,3)),Ht.setAttribute("uv",new _t(ot,2)),Ht.setAttribute("color",new _t(qe,3)),Ht.setIndex(kt);let Ln=new Tt(Ht,$e);Ln.receiveShadow=!0,V.add(Ln)}let me=new dn({vertexColors:!0}),ue=new Bt,He=new ai,ft=new oi;function Ot(k,ve,We,at){let rt={};We.forEach(ot=>{let qe=Math.floor(ot[0]/34);(rt[qe]=rt[qe]||[]).push(ot)}),Object.values(rt).forEach(ot=>{let qe=new Qn(k,ve,ot.length);ot.forEach(([kt,Ht,Ln,An=1,Kn=0,Xn=0,wn,Ds=1],Rn)=>{ft.set(0,Kn,Xn),He.setFromEuler(ft),ue.compose(Dr(kt,Ht,Ln),He,Dr(An*Ds,An,An)),qe.setMatrixAt(Rn,ue),wn&&qe.setColorAt(Rn,Le.set(wn))}),qe.castShadow=!!at,qe.receiveShadow=!!at,qe.computeBoundingSphere(),V.add(qe)})}if(G!==null){let k=new Tt(new yi(Z-F+240,130).rotateX(-Math.PI/2).translate((F+Z)/2,G,-82),new dn({color:9680313}));V.add(k)}let pn=[],Wt=[],Xt=[];for(let k=1;k<H.pts.length-1;k++){let ve=H.pts[k-1],We=H.pts[k],at=H.pts[k+1],rt=H.pts[k+2];if(Math.abs(at[0]-We[0]-30)>.5||Math.abs(at[1]-We[1]+10)>.5)continue;let ot=ve[0]*ze,qe=ve[1]*ze,kt=We[0]*ze,Ht=We[1]*ze,Ln=at[0]*ze,An=at[1]*ze,Kn=Math.hypot(kt-ot,Ht-qe),Xn=Math.atan2(Ht-qe,kt-ot),wn=Math.round(Kn/.34);for(let Rn=0;Rn<wn;Rn++){let Ui=(Rn+.5)/wn,Nr=new bn(Kn/wn*.93,.06,4.98);Nr.rotateZ(Xn),Nr.translate(ot+(kt-ot)*Ui,qe+(Ht-qe)*Ui-.012,0),pn.push([Nr,Rn%2?"#c89a62":"#bf9058"])}let Ds=qn([[ot,qe-.02],[kt,Ht-.05],[Ln,An-.04],[rt[0]*ze,rt[1]*ze-.03],[rt[0]*ze,rt[1]*ze-.5],[ot,qe-.5]]);[-1,1].forEach(Rn=>{Wt.push([new sr(Ds,{depth:.12,bevelEnabled:!1}).translate(0,0,Rn*2.54-.06),"#5b93bd"]);let Ui=new bn(Kn,.16,.16);Ui.rotateZ(Xn),Ui.translate((ot+kt)/2,(qe+Ht)/2+.03,Rn*2.54),Xt.push([Ui,"#f3e7cc"])})}if(pn.length){let k=new Tt(sn([...pn,...Wt,...Xt]),me);k.receiveShadow=!0,k.castShadow=!0,V.add(k)}let Zt=[],fi=[],cn=4;for(let k=F+2;k<Z-2;k+=cn){let ve=q(k,-3.1),We=q(k+cn,-3.1),at=Math.hypot(cn,We-ve),rt=Math.atan2(We-ve,cn);Zt.push([k,ve+.32,-3.1]),[.28,.55].forEach(ot=>fi.push([k+cn/2,(ve+We)/2+ot,-3.1,1,0,rt,null,at]))}let di=new dn({color:12160866});Ot(new bn(.16,.95,.16),di,Zt),Ot(new bn(1,.1,.07),di,fi);let C=sn([[Ie(.16,.24,1,7).translate(0,.5,0),"#80603F"],...[0,1,2].map(k=>[new Ft(1.25-k*.32,1.5,9).translate(0,1.6+k*.85,0),S.yaprak?S.yaprak[3+k%2]||S.yaprak[0]:k%2?"#5E9A5A":"#549050"])]),re=(k,ve,We,at,rt)=>[new ar(k,1).translate(ve,We,at),rt],fe=sn([[Ie(.17,.26,1.7,7).translate(0,.85,0),"#8A6846"],...[[1.15,0,2.4,0],[.8,.8,2.05,.25],[.82,-.75,2.15,.2],[.7,.1,3.1,-.1]].map((k,ve)=>re(...k,(S.yaprak||["#78B457","#6CA84E","#83BD61","#8AC468"])[ve]))]),ke=sn([re(.42,0,.25,0,"#74AE55"),re(.32,.4,.18,.1,"#69A34C"),re(.3,-.36,.17,.06,"#80B860")]),lt=sn([[Ie(.015,.02,.26,4).translate(0,.13,0),"#5E9A48"],[new ar(.085,0).scale(1,.6,1).translate(0,.28,0),"#ffffff"]]),xt=k=>Math.abs(k-3)>9&&Math.abs(k-H.bitis*ze)>10,Mt=[],bt=[],mn=[],_n=[],Lt=[];for(let k=F;k<Z;k+=1.15){let ve=E()<.6,We=ve?-13-E()*34:-6.2-E()*7,at=k+E();!ve&&(E()<.45||!xt(at))||(E()<.42?Mt:bt).push([at,q(at,We)-.08,We,.8+E()*.75,E()*6])}for(let k=F;k<Z;k+=1.3){let ve=E()<.7?-3.9-E()*4:5.2+E()*3;(xt(k)||ve>0)&&mn.push([k,q(k,ve)-.05,ve,.7+E()*.7,E()*6])}let Wn=S.cicek;for(let k=F;k<Z;k+=.4){let ve=E()<.5?-3.5-E()*3:3+E()*4;_n.push([k,q(k,ve)-.02,ve,.8+E()*.6,0,0,Wn[Math.floor(E()*4)]])}for(let k=F;k<Z;k+=1.7){let ve=E()<.5?-2.75:2.75+E();Lt.push([k+E(),q(k,ve),ve,.12+E()*.2,E()*6,E(),null,1.3])}let Tn=jl(ee),w=k=>{let ve=k.attributes.color;for(let We=0;We<ve.count;We++){Le.fromBufferAttribute(ve,We);let at=jl(Le),rt=Math.min(3,(at+(Tn-at)*.85)/Math.max(.02,at));Le.multiplyScalar(rt);let ot=Math.max(Le.r,Le.g,Le.b);ot>1&&Le.multiplyScalar(1/ot),ve.setXYZ(We,Le.r,Le.g,Le.b)}return k},N=new dn({vertexColors:!0,flatShading:!0,emissive:2106396}),j=S.bitki,K=()=>sn([[new Er(1.1,0).scale(1.2,.8,1).translate(0,.5,0),S.kaya||S.dag[0]],[new Er(.7,0).translate(1.1,.3,.4),S.kaya||S.dag[2]]]),ne=()=>sn([[new ir(.3,2.2,4,9).translate(0,1.3,0),"#7FA873"],...[-1,1].flatMap(k=>[[new ir(.17,.5,3,8).rotateZ(Math.PI/2).translate(k*.5,1.2+k*.25,0),"#76A06B"],[new ir(.17,.7,3,8).translate(k*.82,1.65+k*.25,0),"#7FA873"]])]),Fe=()=>sn([[Ie(.16,.24,1,7).translate(0,.5,0),"#7A6350"],...[0,1,2].flatMap(k=>[[new Ft(1.25-k*.32,1.5,9).translate(0,1.6+k*.85,0),"#6F9A88"],[new Ft(.85-k*.22,1.02,9).translate(0,1.87+k*.85,0),"#DCE6EC"]])]),Ke=()=>sn([...[0,1,2,3].map(k=>[Ie(.13,.17,.95,7).rotateZ(-.08*k).translate(.03*k*k,.45+k*.88,0),k%2?"#A98660":"#9A7853"]),...[0,1,2,3,4,5,6].map(k=>[new Ft(.3,1.9,4).scale(1,1,.3).translate(0,.95,0).rotateZ(-1.85).rotateY(k*.9).translate(.3,3.75,0),k%2?"#6FA85C":"#7DB56A"])]),Ue=(k,ve)=>sn([[Ie(.09,.09,1.9,8).translate(0,.95,0),"#EBDDD8"],[Ie(.85,.85,.28,24).rotateX(Math.PI/2).translate(0,2.5,0),k],[new En(.5,.1,8,24).translate(0,2.5,.14),ve],[Ie(.2,.2,.06,14).rotateX(Math.PI/2).translate(0,2.5,.15),ve]]),Ge=j==="seker"?Ue("#D995AE","#EBC6D0"):j==="col"?ne():j==="kar"?Fe():j==="sahil"?Ke():j==="ocak"?K():C,tt=j==="seker"?Ue("#94B9D0","#C6DAE5"):j==="col"||j==="ocak"?K():j==="kar"?Fe():j==="sahil"?Ke():fe,mt=j==="cayir"?k=>k:k=>k.filter((ve,We)=>We%5<3),Et=k=>G===null?k:k.filter(ve=>ve[2]>-16);w(Ge),tt!==Ge&&w(tt),w(ke),Ot(Ge,N,Et(mt(Mt))),Ot(tt,N,Et(mt(bt))),j!=="kar"&&(Ot(ke,N,j==="cayir"?mn:mn.filter((k,ve)=>ve%3===0)),Ot(lt,me,j==="cayir"?_n:_n.filter((k,ve)=>ve%3===0))),Ot(new Er(1,0),new dn({color:11117979,flatShading:!0}),Lt);let Je=[],At=S.dag;for(let k=F-60;k<Z+60;k+=13){let ve=9+E()*12,We=-88-E()*30;Je.push([new ar(1,2).scale(14+E()*12,ve,10).translate(k+E()*8,te(k)-1.5,We),At[Math.floor(E()*3)]])}V.add(new Tt(sn(Je),me));let tn=[];for(let k=F-40;k<Z+60;k+=24){let ve=te(Math.max(F,Math.min(Z,k)))+15+E()*10,We=-105-E()*20,at=1.5+E()*1.3;[[0,0,3],[3,-.4,2.3],[-3,-.5,2.2],[1.2,1.3,2.2],[5.2,-.9,1.5]].forEach(([rt,ot,qe])=>tn.push([new ar(qe*at,2).scale(1.15,.72,.8).translate(k+rt*at,ve+ot*at,We),"#ffffff"]))}S.ay||V.add(new Tt(sn(tn),new dn({vertexColors:!0,emissive:10335426,emissiveIntensity:.55,fog:!1})));let Yt=sn([[new ir(.2,.26,3,8).translate(0,.3,0),"#ffffff"]]),Gt=new vt(.17,10,8),yn=["#E8913A","#4A8FD1","#5BB25E","#8D6CC9","#F0B23C","#D98484","#EDE6D6"],je=["#F0CDA8","#DDB08A","#B98560","#8E6244"],vn=[],Nt=[],Dn=[];[[3.2,"CANAVAR KAMYON","#2d4a6b"],[H.bitis*ze-.6,"B\u0130T\u0130\u015E","#3a7a44"]].forEach(([k,ve,We])=>{let at=q(k,-6.2)-.1,rt=11;for(let qe=0;qe<4;qe++){Dn.push([jt(rt,.55+qe*.62,1,k,at+(.55+qe*.62)/2-.4,-5.2-qe),qe%2?"#C9B591":"#D6C4A2"]);for(let kt=-rt/2+.5;kt<rt/2-.3;kt+=.68){if(E()<.1)continue;let Ht=k+kt+qe%2*.25,Ln=at+.15+qe*.62;vn.push([Ht,Ln,-5.2-qe,1,0,0,yn[Math.floor(E()*7)]]),Nt.push([Ht,Ln+.76,-5.2-qe,1,0,0,je[Math.floor(E()*4)]])}}[-1,1].forEach(qe=>Dn.push([jt(.22,6.2,.22,k+qe*5.2,at+2.7,-8.9),"#8A8F96"]));let ot=new Tt(new yi(9.6,1.7),new dn({map:Cs(1024,180,(qe,kt,Ht)=>{qe.fillStyle=We,qe.fillRect(0,0,kt,Ht),qe.strokeStyle="#f6e7c4",qe.lineWidth=10,qe.strokeRect(9,9,kt-18,Ht-18),qe.fillStyle="#fff4d6",qe.font="900 104px system-ui,-apple-system,sans-serif",qe.textAlign="center",qe.textBaseline="middle",qe.fillText(ve,kt/2,Ht/2+6)})}));ot.position.set(k,at+4.9,-8.76),V.add(ot),Dn.push([jt(9.9,2,.16,k,at+4.9,-8.88),"#E8DCC0"])});let un={};H.isaret.forEach(k=>{let ve=k.tur==="nitro"?"N\u0130TRO":k.tur==="super"?"N\u0130TRO + ZIPLA":null;if(!ve)return;let We=(k.x-(k.tur==="nitro"?620:330))*ze,at=q(We,-3.9);un[ve]=un[ve]||new dn({map:Cs(512,160,(ot,qe,kt)=>{ot.fillStyle="#3f6f9c",ot.fillRect(0,0,qe,kt),ot.strokeStyle="#f3e7cc",ot.lineWidth=10,ot.strokeRect(9,9,qe-18,kt-18),ot.fillStyle="#fff4d6",ot.font="900 "+(ve.length>6?58:92)+"px system-ui,-apple-system,sans-serif",ot.textAlign="center",ot.textBaseline="middle",ot.fillText(ve,qe/2,kt/2+4)})});let rt=new Tt(new yi(3.2,1),un[ve]);rt.position.set(We,at+2.1,-3.82),V.add(rt),Dn.push([jt(3.36,1.14,.1,We,at+2.1,-3.9),"#E8DCC0"],[jt(.14,1.9,.14,We-1.2,at+.7,-3.92),"#8A8F96"],[jt(.14,1.9,.14,We+1.2,at+.7,-3.92),"#8A8F96"])});let mr=V.userData.kopru=new Dt,Zn=[],pi=k=>(e.zemin(H,k)+e.kopruYuk(H,k))*ze;if(V.add(mr),H.siralar.forEach(([k,ve])=>{let We=k-e.KOPRU_EGIM,at=ve+e.KOPRU_EGIM,rt=Math.round((at-We)/17);for(let qe=0;qe<rt;qe++){let kt=We+(at-We)*qe/rt,Ht=We+(at-We)*(qe+1)/rt,Ln=pi(kt),An=pi(Ht),Kn=Math.hypot((Ht-kt)*ze,An-Ln);Zn.push([new bn(Kn*.95,.08,2.3).rotateZ(Math.atan2(An-Ln,(Ht-kt)*ze)).translate((kt+Ht)/2*ze,(Ln+An)/2-.04,0),qe%2?"#c89a62":"#bf9058"])}let ot=Math.round((ve-k+6)/86);for(let qe=0;qe<=ot;qe++){let kt=k-3+qe*86,Ht=e.zemin(H,kt)*ze,Ln=pi(kt)-Ht;[-1,1].forEach(An=>Zn.push([jt(.1,Ln,.14,kt*ze,Ht+Ln/2-.06,An*1.05),"#a97c4b"]))}}),Zn.length){let k=new Tt(sn(Zn),me);k.castShadow=k.receiveShadow=!0,mr.add(k)}let Ct=V.userData.hizli=new Dt;V.add(Ct);let an=null,Bn=[];H.isaret.forEach(k=>{if(k.tur!=="duz")return;let ve=k.x*ze,We=q(ve,-3.9);an=an||new dn({map:Cs(512,160,(rt,ot,qe)=>{rt.fillStyle="#4d8a63",rt.fillRect(0,0,ot,qe),rt.strokeStyle="#f3e7cc",rt.lineWidth=10,rt.strokeRect(9,9,ot-18,qe-18),rt.fillStyle="#fff4d6",rt.font="900 74px system-ui,-apple-system,sans-serif",rt.textAlign="center",rt.textBaseline="middle",rt.fillText("HIZLI GE\xC7",ot/2,qe/2+4)})});let at=new Tt(new yi(3.2,1),an);at.position.set(ve,We+2.1,-3.82),Ct.add(at),Bn.push([jt(3.36,1.14,.1,ve,We+2.1,-3.9),"#E8DCC0"],[jt(.14,1.9,.14,ve-1.2,We+.7,-3.92),"#8A8F96"],[jt(.14,1.9,.14,ve+1.2,We+.7,-3.92),"#8A8F96"])}),Bn.length&&Ct.add(new Tt(sn(Bn),me));let Kt=sn([[Ie(.27,.27,.6,16),"#7C9BB0"],...[-.2,.2].map(k=>[Ie(.285,.285,.05,16).translate(0,k,0),"#93AEC0"])]),hn=sn([[jt(.12,1.3,.14,0,.65,0),"#A97C4B"],[Ie(.75,.75,.1,28).rotateZ(Math.PI/2).translate(0,1.5,0),"#D9C6A0"],...[[.56,"#C98F6A"],[.36,"#D9C6A0"],[.17,"#C98F6A"]].map(([k,ve],We)=>[Ie(k,k,.12+We*.015,24).rotateZ(Math.PI/2).translate(0,1.5,0),ve])]).rotateY(.75),ii=H.hedefler.filter(k=>k.tur==="varil").length,gr=new dn({vertexColors:!0});V.userData.varil=new Qn(Kt,gr,Math.max(1,ii*6)),V.userData.tahta=new Qn(hn,gr,Math.max(1,H.hedefler.length-ii)),[V.userData.varil,V.userData.tahta].forEach(k=>{k.frustumCulled=!1,k.castShadow=k.receiveShadow=!0,V.add(k)});let bd=sn([[Ie(.3,.3,2.2,14).rotateX(Math.PI/2),"#9A7550"],...[-1,1].map(k=>[Ie(.24,.24,.04,14).rotateX(Math.PI/2).translate(0,0,k*1.11),"#C4A37A"])]),Ql=H.engeller.filter(k=>k.tur==="kutuk").length,Ed=sn([[new vt(.78,24,16),"#C98B55"],...[0,Math.PI/2].map(k=>[new En(.775,.03,6,32).rotateY(k),"#8F6644"])]);V.userData.kutuk=new Qn(bd,gr,Math.max(1,Ql*3)),V.userData.toplar=new Qn(Ed,gr,Math.max(1,H.engeller.length-Ql)),V.userData.toplar.count=H.engeller.length-Ql,[V.userData.kutuk,V.userData.toplar].forEach(k=>{k.frustumCulled=!1,k.castShadow=k.receiveShadow=!0,V.add(k)});let Lr=[];if(H.yaylar.forEach(k=>{let ve=(k+45)*ze,We=B(ve);Lr.push([jt(1.8,.16,2.6,ve,We+.12,0),"#CF9152"],[jt(1.5,.05,2.2,ve,We+.22,0),"#DDBB80"]),[-.8,.8].forEach(at=>[-1.2,1.2].forEach(rt=>Lr.push([Ie(.07,.07,.2,8).translate(ve+at,We+.08,rt),"#8A8F96"])))}),H.camur.forEach(([k,ve])=>{let We=new li,at=k*ze,rt=(ve-k)*ze;We.absellipse(0,0,rt/2,2.1,0,Math.PI*2),Lr.push([new xa(We,24).rotateX(-Math.PI/2).translate(at+rt/2,B(at+rt/2)+.03,0),S.ay?"#74767e":"#86684a"]);for(let ot=0;ot<7;ot++)Lr.push([new br(.16+ot%3*.08,14).rotateX(-Math.PI/2).scale(1.5,1,1).translate(at+rt*(.14+ot*.12),B(at+1)+.045,(ot*5%7-3)*.4),S.ay?"#7e8088":"#93745477".slice(0,7)])}),Lr.length){let k=new Tt(sn(Lr),me);k.receiveShadow=!0,V.add(k)}V.userData.dev=H.boss?De(H,V):null;let Oa=H.bitis*ze,ec=B(Oa);[-2.75,2.75].forEach(k=>{for(let ve=0;ve<10;ve++)Dn.push([jt(.34,.5,.34,Oa,ec+.2+ve*.5,k),ve%2?"#6B7178":"#EFECE2"])});for(let k=0;k<12;k++)Dn.push([jt(.4,.5,.5,Oa,ec+5.25,-2.75+k*.5),k%2?"#6B7178":"#EFECE2"]),k<9&&[0,1].forEach(ve=>Dn.push([jt(.45,.03,.52,Oa+ve*.45,ec+.012,-2.08+k*.52),(k+ve)%2?"#7A7F85":"#EFECE2"]));let tc=new Tt(sn(Dn),me);tc.castShadow=tc.receiveShadow=!0,V.add(tc),Ot(Yt,me,vn),Ot(Gt,new dn,Nt);let Td=dy.map(py),Ad=new Pi({vertexColors:!0,flatShading:!0,roughness:.55,metalness:.1});V.userData.hurda=H.arabalar.map((k,ve)=>{let We=new Tt(Td[k.renk],Ad);return We.position.set((k.x+k.w/2)*ze,e.zemin(H,k.x+k.w/2)*ze,(E()-.5)*.25),We.rotation.y=(ve%3===1?Math.PI:0)+(E()-.5)*.05,We.castShadow=We.receiveShadow=!0,V.add(We),We});let wd=Jl([Ie(.29,.29,.09,28).rotateX(Math.PI/2).toNonIndexed(),...[-1,1].flatMap(k=>{let ve=new li;for(let We=0;We<10;We++){let at=Math.PI/2+We*Math.PI/5,rt=We%2?.075:.165;ve[We?"lineTo":"moveTo"](Math.cos(at)*rt,Math.sin(at)*rt)}return ve.closePath(),[new En(.265,.03,6,28).translate(0,0,k*.045).toNonIndexed(),new sr(ve,{depth:.03,bevelEnabled:!1}).translate(0,0,k>0?.04:-.07)]})]),za=new Qn(wd,Ut(15776830,{roughness:.42,metalness:.55}),Math.max(1,H.altinlar.length));if(za.frustumCulled=!1,za.castShadow=!0,V.add(za),V.userData.altin=za,V.traverse(k=>{k!==V&&!k.isLight&&(k.updateMatrix(),k.matrixAutoUpdate=!1)}),V.userData.dev){let k=V.userData.dev;[...k.p,...k.dg,...k.ls,...k.tp,k.ok].forEach(ve=>{ve.matrixAutoUpdate=!0})}return V}let xe=Cs(64,64,H=>{let V=H.createRadialGradient(32,32,2,32,32,31);V.addColorStop(0,"rgba(255,255,255,.9)"),V.addColorStop(.5,"rgba(255,255,255,.45)"),V.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=V,H.fillRect(0,0,64,64)}),Ne=[];for(let H=0;H<26;H++){let V=new ra(new us({map:xe,color:13217414,transparent:!0,opacity:0,depthWrite:!1}));V.visible=!1,V.userData={},n.add(V),Ne.push(V)}let ae=0;function Te(H,V,E,S,F,Z,J){let Q=Ne.find(le=>!le.visible);Q&&(Q.visible=!0,Q.position.set(H,V,E),Q.userData={vx:S,vy:F,r:Z,t:0,omur:J},Q.material.opacity=0)}function Oe(H,V,E,S){E=S?Math.ceil(E/2):E;for(let F=0;F<E;F++)Te(H*ze+(Math.random()-.5)*2.2,V*ze+.1+Math.random()*.3,(Math.random()-.3)*2.4,(Math.random()-.5)*(S?.8:1.4),.35+Math.random()*.5,.5+Math.random()*.4,S?1.6:1.3)}let Qe=[[[-1.1,0],[1.1,0],[-1.66,1.36,.05],[1.6,1.3,.05],[-.62,2.2,.05],[.6,2.25,.05]],[[-1.1,0],[1.1,0],[-1.7,.85,.05],[1.7,.65,.05],[-.7,1.45,.05],[.3,1.45,.05]]],Pe={uzak:1.42,ky:3},Ye=0,Rt=0,et=0,Xe=new ln,ct=0;function pe(H,V){let E=h.kok.position,S=f.userData.altin,F=0;d.altinlar.forEach((Z,J)=>{Z.alindi&&(Z.t3=Math.min(1,(Z.t3||0)+H*2.2));let Q=Z.x*ze;if(Z.t3>=1||Math.abs(Q-p*ze)>26)return;let le=Z.t3||0;Xe.position.set(Q+(E.x-Q)*le,Z.y*ze+(E.y-Z.y*ze)*le,0),Xe.rotation.set(0,V?.35:.35+Math.sin(ct*1.3+J*.5)*.7,0),Xe.scale.setScalar(1-le*le),Xe.updateMatrix(),S.setMatrixAt(F++,Xe.matrix)}),S.count=F,S.instanceMatrix.needsUpdate=!0}function De(H,V){let E=H.boss,S=new Dt,F=[],Z=(me,ue)=>Ut(Is(me),Object.assign({roughness:.75,metalness:.05},ue)),J=Z("#8C939B"),Q=Z("#6F757D"),le=Z("#A7ACB0"),X=Z("#B07F5C"),$=Z("#6F92AD"),ce=Z("#CDA95A"),P=Z("#7FA07A");S.position.set(E.x*ze,B(E.x*ze),0),V.add(S);let ee=(me,ue,He,ft)=>{let Ot=new Dt;ft(Ot);let pn=dr(Ot);pn.position.set(me,ue,He),pn.userData.ev=Dr(me,ue,He),S.add(pn),F.push(pn)},se=(me,ue)=>He=>{if(D(He,we(1.5,1.2,1.5,.16),me),[-.36,.36].forEach(ft=>{D(He,new vt(.27,18,12),Se.beyaz,-.72,.12,ft),D(He,new vt(.13,12,8),Se.goz,-.95,.1,ft)}),D(He,we(.12,.16,.9,.05),Q,-.76,-.36,0),[-.8,.8].forEach(ft=>D(He,Ie(.18,.18,.16,14),ce,0,.05,ft,Math.PI/2)),ue){D(He,Ie(.62,.56,.3,20),ce,0,.75,0);for(let ft=0;ft<6;ft++)D(He,new Ft(.14,.4,8),ce,Math.cos(ft*Math.PI/3)*.52,1.05,Math.sin(ft*Math.PI/3)*.52)}else D(He,Ie(.03,.03,.5,6),Q,0,.8,0),D(He,new vt(.12,12,8),X,0,1.08,0)},be=(me,ue)=>He=>{let ft=Ps(me,ue,"#A9A07C",!0);He.add(ft)};if(E.tur==="robot"||E.tur==="kral"){let me=E.tur==="kral",ue=me?$:X;ee(-.55,3.1,1.35,He=>{D(He,we(.5,1.7,.5,.12),J,0,-.5,0,0,0,-.35),D(He,we(.7,.6,.7,.14),ce,-.4,-1.45,0)}),ee(-.55,3.1,-1.35,He=>{D(He,we(.5,1.7,.5,.12),J,0,-.5,0,0,0,-.35),D(He,we(.7,.6,.7,.14),ce,-.4,-1.45,0)}),me&&[-1.1,1.1].forEach(He=>ee(.1,4.05,He,be(.55,.5))),ee(.1,3,0,He=>{D(He,we(1.5,1.5,2,.16),ue),D(He,we(.08,.7,1.1,.03),le,-.76,.05,0),[-.3,0,.3].forEach(ft=>D(He,Ie(.11,.11,.08,12),ce,-.82,.12,ft,0,0,Math.PI/2))}),ee(0,me?4.75:4.4,0,se(me?le:J,me)),ee(.1,1.85,0,He=>{D(He,we(1.3,.8,1.7,.14),Q)}),[-.6,.6].forEach(He=>ee(0,.75,He,ft=>{D(ft,we(.6,1.3,.6,.1),J,0,.1,0),D(ft,we(1.3,.45,.8,.12),ue,-.15,-.5,0)}))}else E.tur==="kamyon"?(ee(-.3,5,0,me=>{[-.5,.5].forEach(ue=>D(me,Ie(.12,.12,1.2,12),le,1,-.1,ue)),D(me,we(1.6,.16,1.9,.06),Q,0,0,0)}),ee(0,4.2,0,me=>{D(me,we(1.8,1.3,1.9,.18),$),[-.45,.45].forEach(ue=>{D(me,new vt(.34,18,12),Se.beyaz,-.85,.12,ue),D(me,new vt(.16,12,8),Se.goz,-1.14,.1,ue),D(me,we(.12,.14,.6,.04),Q,-.98,.5,ue,ue*.6)})}),ee(-.2,2.9,0,me=>{D(me,we(3.4,1.2,2.2,.2),$),D(me,we(.1,.5,1.5,.03),le,-1.72,0,0);for(let ue=0;ue<5;ue++)D(me,new Ft(.12,.3,4),Se.beyaz,-1.78,.02,-.56+ue*.28,0,0,Math.PI)}),ee(0,1.95,0,me=>{D(me,we(3.2,.3,1.6,.08),Q),[-1.1,1.1].forEach(ue=>D(me,Ie(.12,.12,2.3,12),J,ue,-.6,0,Math.PI/2))}),[[-1.25,1.25],[1.25,1.25],[-1.25,-1.25],[1.25,-1.25]].forEach(([me,ue])=>ee(me,1.25,ue,be(1.22,.9)))):([-1,1].forEach(me=>ee(.7,3.2,me*1,ue=>D(ue,Vn(qn([[0,0],[.4,1.4],[1.9,1.9],[1.6,1.1],[2,.7],[1.2,.5],[1.1,.05]]),.1,.02),le,0,0,0,me*.4))),ee(-1.6,5.3,0,me=>{D(me,we(1.5,.75,1.2,.16),P,-.2,0,0),D(me,we(1.1,.2,1,.06),Q,-.4,-.5,0,0,0,.18),[-.36,.36].forEach(ue=>{D(me,new vt(.25,16,12),Se.beyaz,-.35,.42,ue),D(me,new vt(.12,12,8),Se.goz,-.55,.45,ue),D(me,new Ft(.13,.7,10),ce,.45,.6,ue,0,0,-.6)})}),[[-1.35,4.5],[-1,3.75]].forEach(([me,ue])=>ee(me,ue,0,be(.5,.6))),ee(.3,2.6,0,me=>{D(me,we(2.8,1.6,1.8,.3),P);for(let ue=0;ue<4;ue++)D(me,new Ft(.22,.6,4),ce,-.9+ue*.6,1,0)}),ee(2.4,2,0,me=>D(me,new Ft(.5,2.2,12),P,0,0,0,0,0,-1.9)),[[-.7,.6],[1.2,.6],[-.7,-.6],[1.2,-.6]].forEach(([me,ue])=>ee(me,.9,ue,He=>{D(He,we(.55,1.6,.55,.12),J),D(He,we(.8,.3,.7,.08),Q,-.12,-.7,0)})));F.forEach(me=>{me.userData.t=0});let ye=E.dugme.map(me=>{let ue=new Dt,He=me.x*ze;D(ue,Ie(1.05,1.15,.1,28),Se.sasi,0,.05,0);let ft=D(ue,Ie(.82,.86,.2,28),ce,0,.16,0);return ft.castShadow=!1,ue.position.set(He,B(He),0),V.add(ue),ft}),Ae=[0,1,2,3].map(()=>{let me=Ps(.62,.7,"#A9A07C",!0);return me.visible=!1,V.add(me),me}),Le=[0,1,2].map(()=>{let me=new Tt(new vt(.4,18,12),ce);return me.castShadow=!0,me.visible=!1,V.add(me),me}),Ze=new Dt,Me=Z("#E8E2D0",{roughness:1}),$e=Z("#3F6E9A",{roughness:1});return D(Ze,new Ft(.78,.95,4),$e,0,.48,0,Math.PI,Math.PI/4),D(Ze,we(.55,1.1,.55,.08),$e,0,1.45,0),D(Ze,we(.72,.16,.72,.05),Me,0,2.05,0),Ze.visible=!1,V.add(Ze),{K:S,p:F,dg:ye,ls:Ae,tp:Le,ok:Ze,okB:0,sal:0}}function ge(H){let V=d.boss,E=f.userData.dev;if(!E)return;let S=E.p.length,F=V.can<=0?S:Math.floor((1-V.can/V.tamCan)*S+.001);E.sal+=H;let Z=Math.sin(E.sal*1.1)*.025+Math.sin(Math.PI*V.vurT)*.09;E.p.forEach((Q,le)=>{let X=Q.userData.ev,$=Q.userData;if(le<F){$.t=Math.min(1.5,$.t+H);let ce=$.t,P=(le%2?1:-1)*(.5+le%3*.35);Q.position.set(X.x+P*ce*1.3+(le%4-1.5)*.2*ce,Math.max(.35,X.y+1.4*ce-4.6*ce*ce),X.z-ce*(2.6+le%3*.7+X.z*.5)),Q.rotation.set(ce*.9,0,-P*ce*1.2)}else Q.position.set(X.x+Math.sin(Z)*X.y,X.y,X.z),Q.rotation.set(0,0,-Z)});let J=V.can>0&&V.ok>=0?V.dugme[V.ok]:null;if(J&&E.okB<.02&&(E.okX=J.x),E.okB+=((J&&J.x===E.okX?1:0)-E.okB)*Math.min(1,H*4),E.ok.visible=E.okB>.02,E.ok.visible){let Q=E.okX*ze;E.ok.position.set(Q,B(Q)+2.9+Math.sin(E.sal*3)*.28,0),E.ok.scale.setScalar(E.okB)}V.dugme.forEach((Q,le)=>{let X=Q.hazir&&V.can>0?.16:.04;E.dg[le].position.y+=(X-E.dg[le].position.y)*Math.min(1,H*8)}),E.ls.forEach((Q,le)=>{let X=V.lastik[le];if(Q.visible=!!X,X){let $=X.x*ze,ce=X.dt||0;Q.position.set($,B($)+.62+Math.max(0,2.4*ce-2.4*ce*ce),-ce*3),Q.rotation.set(ce*2,0,-$/.62*-1)}}),E.tp.forEach((Q,le)=>{let X=V.top[le];if(Q.visible=!!X,X){let $=X.x0*ze,ce=(V.x-40)*ze,P=X.t;Q.position.set($+(ce-$)*P,B($)+.4+(3-.4)*P+4*P*(1-P)*2.2,0)}})}let Re=[],de=[[-.32,.3],[.32,.3],[0,.84]];function nt(H,V){let E=V,S=0,F=0,Z=f.userData.kutuk,J=f.userData.toplar;d.engeller.forEach((Q,le)=>{Q.tur==="kutuk"&&Q.dev&&Re[le]<1.4&&(Re[le]=Math.min(1.4,Re[le]+H),E=!0)}),Xe.scale.setScalar(1),E&&(d.engeller.forEach((Q,le)=>{if(Q.tur!=="kutuk")return;let X=Re[le],$=X*(1.8-X*.64),ce=Q.x*ze;de.forEach(([P,ee],se)=>{let be=(.8+se*.55)*(Q.dev||1),ye=ce+P+be*$;Xe.position.set(ye,Math.max(B(ye)+.3,B(ce)+ee+(X?.8*X-4*X*X:0)),-$*(.4+se*.3)),Xe.rotation.set(0,0,-be*$/.3),Xe.updateMatrix(),Z.setMatrixAt(S++,Xe.matrix)})}),Z.count=S,Z.instanceMatrix.needsUpdate=!0),J.count&&(d.engeller.forEach(Q=>{if(Q.tur!=="top")return;let le=Q.x*ze;Xe.position.set(le,B(le)+.78+e.topY(d,Q)*ze,0),Xe.rotation.set(0,.4,.3),Xe.updateMatrix(),J.setMatrixAt(F++,Xe.matrix)}),J.instanceMatrix.needsUpdate=!0)}let Be=34,st=new Qn(new br(.09,6),new dn({side:ci}),Be);st.frustumCulled=!1,st.visible=!1,n.add(st);function _e(){let H=$l[d.tema].hava;if(st.visible=!!H,H){let V=new ht;for(let E=0;E<Be;E++)st.setColorAt(E,V.set(H[E%H.length]));st.instanceColor.needsUpdate=!0}}function yt(){if(!st.visible)return;let H=34,V=20;for(let E=0;E<Be;E++){let S=-9+E*7%13,F=(E*9.7+ct*.35+Math.sin(ct*.5+E)*.5-p*ze)%H,Z=(F+H)%H-H/2+p*ze,J=((E*5.3-ct*(.5+E%4*.12)-m*ze)%V+V)%V-V/2+m*ze+3;Xe.position.set(Z,J,S),Xe.rotation.set(ct*.5+E,ct*.4+E*2,0),Xe.scale.setScalar(1),Xe.updateMatrix(),st.setMatrixAt(E,Xe.matrix)}st.instanceMatrix.needsUpdate=!0}let O=[[-.58,.3],[0,.3],[.58,.3],[-.29,.9],[.29,.9],[0,1.5]];function Vt(H,V){let E=V,S=0,F=0,Z=f.userData.varil,J=f.userData.tahta;d.hedefler.forEach((Q,le)=>{Q.dev&&W[le]<1.6&&(W[le]=Math.min(1.6,W[le]+H),E=!0)}),E&&(d.hedefler.forEach((Q,le)=>{let X=W[le],$=Q.x*ze,ce=Q.dev||1;if(Q.tur==="varil")O.forEach(([P,ee],se)=>{let be=(.7+(se*7+le*3)%5*.28)*ce,ye=((se*5+le)%4-1.5)*.45,Ae=X*(1.6-X*.5)/1.28,Le=$+P+be*Ae*1.1,Ze=B(Le)+.28;Xe.position.set(Le,X?Math.max(Ze,B($)+ee+1.2*X-4.2*X*X):B($)+ee,ye*Ae),Xe.rotation.set(0,0,0),X&&Xe.rotation.set(Math.min(1,X*2.2)*Math.PI/2,0,-be*Ae*1.5,"YXZ"),Xe.scale.setScalar(1),Xe.updateMatrix(),Z.setMatrixAt(S++,Xe.matrix)});else{let P=Math.min(1,X/.9);Xe.position.set($,B($),0),Xe.rotation.set(0,0,-ce*P*P*(3-2*P)*1.45),Xe.scale.setScalar(1),Xe.updateMatrix(),J.setMatrixAt(F++,Xe.matrix)}}),Z.count=S,J.count=F,Z.instanceMatrix.needsUpdate=J.instanceMatrix.needsUpdate=!0)}let pt=[0,1,2,3].map(()=>{let H=new Tt(new vt(.15,14,10),Se.sasi);return H.castShadow=!0,H.visible=!1,n.add(H),H});function It(H,V,E,S){ct+=H,S&&v(H);let F=d.boss,Z=F&&F.acik&&F.yikT<2?1:0,J=Z?V.x+Math.max(0,Math.min(330,(F.x-V.x)*.5-60)):V.x+Math.max(-60,Math.min(160,V.vx*.3)),Q=V.y+40,le=Math.abs(Q-m),X=Math.max(0,V.y-e.zemin(d,V.x)-90);p+=(J-p)*Math.min(1,H*(Z?1.6:3)),m+=(Q-m)*Math.min(1,H*((E?Pe.ky:3.4)+Math.max(0,le-60)*.045)),Rt+=((V.nitroAcik?1:0)-Rt)*Math.min(1,H*4),et+=(Math.min(.34,X/750)+(E?.05:.1)*Rt+Z*.12-et)*Math.min(1,H*1.6);let $=u/l*ze*Pe.uzak*(1+et),ce=$/2/Math.tan(r.fov*Math.PI/360),P=p*ze,ee=m*ze,se=.2,be=.2,ye=$*(c/u)*(c<u?.08:.1),Ae=-$*.02;r.position.set(P+ye+Math.sin(be)*ce,ee+Ae+Math.sin(se)*ce,Math.cos(be)*Math.cos(se)*ce),r.lookAt(P+ye,ee+Ae,0);let Le=26/1024,Ze=Math.round(P/Le)*Le,Me=Math.round(ee/Le)*Le;o.target.position.set(Ze+1,Me,0),o.position.set(Ze-8,Me+20,13);let $e=Math.max(-14,Math.min(14,V.yay*.08))*ze,me=H>0?(V.vx-g)/H:0;g=V.vx,x+=((V.yerde?Math.max(-.05,Math.min(.05,me*7e-5))+(V.nitroAcik?.09:0):0)-x)*Math.min(1,H*5);let ue=0,He=V.aci+(V.kegim||0),ft=Math.cos(He),Ot=Math.sin(He),pn=(V.y+V.tumsek)*ze;Qe[h.alcak?1:0].forEach(([Wt,Xt,Zt])=>{Xt>1&&h.kal&&(Xt+=h.kal);let fi=V.x*ze+Wt*ft-Xt*Ot;ue=Math.max(ue,B(fi)+(Zt||h.R)-(pn+Wt*Ot+Xt*ft))}),Ye+=(ue-Ye)*Math.min(1,H*(ue>Ye?22:9)),h.kok.position.set(V.x*ze,pn+Ye,0),h.kok.rotation.set(0,V.fir-Math.sin(V.fir)*.35,He,"ZYX"),h.alev.visible=Rt>.03,h.alev.scale.set(Math.max(.01,Rt),.5+Rt*.5,.5+Rt*.5),h.alev.scale.z=1,nt(H),ge(H),yt(),oe&&(Vt(H),pt.forEach((Wt,Xt)=>{let Zt=V.mermi[Xt];Wt.visible=!!Zt,Zt&&Wt.position.set(Zt.x*ze,Zt.y*ze,0)})),h.govde.position.x=-.12*Math.sin(Math.PI*(V.tepme||0)),h.govde.position.y=$e,h.govde.rotation.z=x,h.tekerler.forEach(Wt=>{Wt.rotation.z=-(V.x*ze)/h.R}),f.userData.hurda.forEach(Wt=>{let Xt=Wt.userData.c,Zt=Xt.ezik?1-(1-Xt.t)*(1-Xt.t):0;Wt.morphTargetInfluences[0]=Zt}),pe(H,E),ae+=H,S&&V.yerde&&Math.abs(V.vx)>160&&ae>(E?.26:.16)&&(ae=0,Te((V.x-60)*ze,V.y*ze-h.R+.15,.9+Math.random()*.4,V.vx*ze*.12,.35,.34,1.1)),Ne.forEach(Wt=>{if(!Wt.visible)return;let Xt=Wt.userData;if(Xt.t+=H,Xt.t>=Xt.omur){Wt.visible=!1;return}let Zt=Xt.t/Xt.omur;Wt.position.x+=Xt.vx*H,Wt.position.y+=Xt.vy*H,Wt.scale.setScalar(Xt.r*(1+Zt*1.8)),Wt.material.opacity=Math.min(1,Zt*6)*(1-Zt)*.4}),t.render(n,r)}let Ce={};function qt(H,V){let E=H.gor||H.id;if(!Ce[E]){let S=new tr,F=h&&h.kok.parent,Z=_d(H);S.background=new ht(14478301),S.environment=a,S.environmentIntensity=.5,S.add(new _s(16777215,10127978,1.1));let J=new ys(16773334,2.4);J.position.set(3,7,6),J.castShadow=!0,J.shadow.mapSize.set(1024,1024),Object.assign(J.shadow.camera,{left:-4,right:4,top:4,bottom:-4}),J.shadow.normalBias=.03,S.add(J);let Q=new Tt(new br(30,32),new dn({color:13483674}));Q.rotation.x=-Math.PI/2,Q.position.y=-Z.R,Q.receiveShadow=!0,S.add(Q),S.fog=new ls(14478301,14,26),Z.kok.position.set(0,0,0),Z.kok.rotation.set(0,0,0),Z.alev.visible=!1,Z.govde.position.y=Z.govde.position.x=0,Z.govde.rotation.z=0,S.add(Z.kok);let le=new Cn(28,380/220,.5,60),X=H.mod||{},$=X.tavan||X.egzoz==="dik"||X.arka?H.tur==="araba"?.3:.42:0;le.position.set(4.4*(1+$*.42),2.3+$,6.9*(1+$*.42)),le.lookAt(0,(H.tur==="araba"?.42+(Z.kal||0)*.6:.78)+$*.7+(X.arka==="balon"?.2:0),0),t.setPixelRatio(1),t.setSize(380,220,!1),t.render(S,le);let ce=document.createElement("canvas");ce.width=380,ce.height=220,ce.getContext("2d").drawImage(i,0,0),Ce[E]=ce;{let P=Object.keys(Ce).filter(ee=>ee.includes("|"));P.length>24&&delete Ce[P[0]]}S.remove(Z.kok),J.dispose(),Q.geometry.dispose(),F&&h===Z&&n.add(Z.kok),b(),fy([Z,h])}V.getContext("2d").drawImage(Ce[E],0,0)}return i.addEventListener("webglcontextlost",H=>{H.preventDefault(),document.getElementById("hata").style.display="flex"}),{boyut:A,bolumKur:ie,ciz:It,toz:Oe,resim:qt,bilgi:()=>({kal:M,cagri:t.info.render.calls,ucgen:t.info.render.triangles,geo:t.info.memory.geometries,doku:t.info.memory.textures})}}(function(){var i=function(C){return document.getElementById(C)},e=0,t=0,n=null;try{n=Sd(i("sahne"),it)}catch(C){window.console&&console.warn(C),i("yukl").style.display="none",i("hata").style.display="flex";return}function r(){e=window.innerWidth,t=window.innerHeight,n.boyut(e,t)}window.addEventListener("resize",function(){r(),ue=!0}),r();var s="dt3d_kayit",a="dt3d_kayit_yedek",o=it.ARACLAR,c=it.BOLUM_SAYISI;function u(C){try{return JSON.parse(localStorage.getItem(C))}catch{return null}}var l=it.birlestir(u(s),u(a));it.HAZIR.forEach(function(C){l.sahip.indexOf(C)<0&&l.sahip.push(C)}),o.indexOf(l.secili)<0&&(l.secili="turuncu");var f=it.eskiyeHediye((u(s)||u(a)||(l.parca={}),l));function h(){try{var C=JSON.stringify(l);localStorage.setItem(s,C),localStorage.setItem(a,C)}catch{}}h(),it.modHazirla(l),h(),l.surum>=2||(l.enBolum>=10&&(l.enBolum=Math.max(11,l.enBolum)),l.surum=2,h());var d="dt3d_ayar",p=Object.assign({ses:1,muzik:!0,anlat:!0,sakin:!0},u(d)||{}),m=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function x(){return p.sakin||m}function g(){try{localStorage.setItem(d,JSON.stringify(p))}catch{}}var y=[0,.18,.4],M=["\u{1F507} Kapal\u0131","\u{1F508} K\u0131s\u0131k","\u{1F509} Orta"],_=null,T=null,b=null,v=null;function A(){if(_){_.state==="suspended"&&_.resume();return}try{_=new(window.AudioContext||window.webkitAudioContext)}catch{return}T=_.createGain(),T.connect(_.destination),b=_.createGain(),b.connect(T),v=_.createGain(),v.connect(T),L()}function L(){_&&(T.gain.setTargetAtTime(y[p.ses],_.currentTime,.1),b.gain.setTargetAtTime(p.muzik?.55:0,_.currentTime,.2),v.gain.setTargetAtTime(1,_.currentTime,.05))}function R(C,re,fe,ke,lt,xt){var Mt=_.createOscillator(),bt=_.createGain();Mt.type=ke,Mt.frequency.value=C,Mt.connect(bt),bt.connect(xt||v),bt.gain.setValueAtTime(1e-4,re),bt.gain.exponentialRampToValueAtTime(lt,re+.02),bt.gain.exponentialRampToValueAtTime(1e-4,re+fe),Mt.start(re),Mt.stop(re+fe+.05)}var U=null;function B(C,re,fe,ke,lt){if(!U){U=_.createBuffer(1,_.sampleRate,_.sampleRate);for(var xt=U.getChannelData(0),Mt=0;Mt<xt.length;Mt++)xt[Mt]=Math.random()*2-1}var bt=_.createBufferSource(),mn=_.createBiquadFilter(),_n=_.createGain();bt.buffer=U,mn.type="lowpass",mn.frequency.value=ke,bt.connect(mn),mn.connect(_n),_n.connect(lt||v),_n.gain.setValueAtTime(fe,C),_n.gain.exponentialRampToValueAtTime(1e-4,C+re),bt.start(C),bt.stop(C+re+.05)}var te={dosya:null,notalar:[[330,0,.5,"square",.12],[415,0,.5,"square",.1]]},I={ezme:function(){if(_){var C=_.currentTime;B(C,.35,.5,700),R(110,C,.25,"triangle",.35)}},altin:function(){if(_){var C=_.currentTime;R(988,C,.12,"sine",.18),R(1319,C+.07,.18,"sine",.15)}},inis:function(){if(_){var C=_.currentTime;B(C,.25,.35,400)}},takla:function(){if(_){var C=_.currentTime;[523,659,784,1047].forEach(function(re,fe){R(re,C+fe*.09,.22,"triangle",.2)})}},top:function(){if(_){var C=_.currentTime;B(C,.4,.4,320),R(82,C,.3,"triangle",.4)}},alkis:function(){if(_)for(var C=_.currentTime,re=0;re<14;re++)B(C+.15+re*.085+Math.random()*.04,.09,.1+.06*Math.sin(re/13*Math.PI),2600)},korna:function(){if(_){if(te.dosya){var C=new Audio(te.dosya);C.volume=Math.min(1,y[p.ses]*2);var re=C.play();re&&re.catch&&re.catch(function(){});return}var fe=_.currentTime;te.notalar.forEach(function(ke){R(ke[0],fe+ke[1],ke[2],ke[3],ke[4])})}},nitro:function(){if(_){var C=_.currentTime;B(C,.9,.22,900),R(150,C,.7,"triangle",.16)}},firil:function(){if(_){var C=_.currentTime;[659,784,988].forEach(function(re,fe){R(re,C+fe*.07,.18,"sine",.16)})}},satin:function(){if(_){var C=_.currentTime;[392,523,659,784,1047].forEach(function(re,fe){R(re,C+fe*.1,.3,"triangle",.2)})}},bitis:function(){if(_){var C=_.currentTime;[523,523,659,784,659,784,1047].forEach(function(re,fe){R(re,C+fe*.13,.25,"triangle",.2)})}}},Y=null,q=null;function G(){if(!(!_||Y)){Y=_.createOscillator(),q=_.createGain();var C=_.createBiquadFilter();C.type="lowpass",C.frequency.value=300,Y.type="sawtooth",Y.frequency.value=45,Y.connect(C),C.connect(q),q.connect(v),q.gain.value=1e-4,Y.start()}}function oe(){if(Y){try{Y.stop()}catch{}Y=null,q=null}}function W(C,re){if(Y){var fe=_.currentTime;Y.frequency.setTargetAtTime(40+Math.min(700,Math.abs(C))*.09+(re?12:0),fe,.1),q.gain.setTargetAtTime(re?.07:.035,fe,.15)}}var ie={zaman:0,adim:0,aktif:!1,parca:null},he=[[0,2,4,7,9],[0,2,4,5,7,9,11],[0,3,5,7,10],[0,2,4,7,9]];function xe(C){var re=it.rng(C),fe=[196,220,247,262,294][Math.floor(re()*5)],ke=he[Math.floor(re()*he.length)],lt=104+Math.floor(re()*28),xt=[0,3,4,0,5,3,4,4].map(function(){return[0,3,4,5][Math.floor(re()*4)]});xt[0]=0;for(var Mt=[],bt=0;bt<32;bt++)Mt.push(re()<.62?ke[Math.floor(re()*ke.length)]+(re()<.25?12:0):null);var mn=Math.floor(re()*3);return{kok:fe,gam:ke,tempo:lt,akor:xt,mel:Mt,bateri:mn,melTip:re()<.5?"triangle":"square"}}function Ne(C){_&&(ie.parca=xe(C),ie.adim=0,ie.zaman=_.currentTime+.15,ie.aktif=!0)}function ae(){ie.aktif=!1}function Te(){if(!(!_||!ie.aktif||!p.muzik))for(var C=ie.parca,re=60/C.tempo/2;ie.zaman<_.currentTime+.25;){var fe=ie.zaman,ke=ie.adim,lt=Math.floor(ke/8)%8,xt=C.akor[lt],Mt=C.kok*Math.pow(2,[0,2,4,5,7,9][xt%6]/12);ke%4===0&&R(Mt/2,fe,re*3.5,"triangle",.22,b);var bt=C.mel[ke%32];(bt!==null&&ke%2===0||bt!==null&&C.tempo<115)&&R(Mt*Math.pow(2,bt/12),fe,re*1.6,C.melTip,C.melTip==="square"?.05:.11,b),C.bateri>0&&ke%4===0&&B(fe,.08,.12,200,b),C.bateri>1&&ke%4===2&&B(fe,.05,.06,4e3,b),ie.zaman+=re,ie.adim++}}var Oe={basla:["Motorlar haz\u0131r m\u0131? Hadi gidelim!","G\xF6steri ba\u015Fl\u0131yor!","Kemerler tak\u0131ld\u0131, yola \xE7\u0131k\u0131yoruz!","Seyirciler seni bekliyor!","Bug\xFCn \xE7ok g\xFCzel bir g\xFCn, haydi s\xFCr!","Kemer tamam, kask tamam, kuyruk da tamam! Hadi!","Teker teker de\u011Fil, dev teker dev teker!","Bug\xFCn \xE7amur bizden korksun!","\xDC\xE7, iki, bir... Gaz!","Hurda arabalar titriyor, sen geliyorsun!","Hav hav! Yani hadi gidelim!","Motor g\xFCrl\xFCyor, ben de kuyruk sall\u0131yorum!","Bu yolda bizi kimse durduramaz!","Seyirciler patlam\u0131\u015F m\u0131s\u0131rlar\u0131n\u0131 haz\u0131rlad\u0131!","Kamyon parl\u0131yor, s\xFCr\xFCc\xFC haz\u0131r, g\xF6steri ba\u015Flas\u0131n!","Bak bakal\u0131m bu b\xF6l\xFCmde neler var!","G\xF6zlerini yoldan ay\u0131rma, ben de ay\u0131rmayaca\u011F\u0131m!"],ezme:["Ezdin!","\xC7at\u0131r \xE7at\u0131r!","Hurda araba d\xFCmd\xFCz oldu!","Bir tane daha!","Krak! Harika!","Ezme ustas\u0131!","Pat! Araba g\xF6zleme oldu!","Bu arabadan art\u0131k tost olur!","K\u0131rt k\u0131rt k\u0131rt!","Hurda araba: ah! Kamyon: hah!","D\xFCmd\xFCz, t\u0131pk\u0131 k\xE2\u011F\u0131t gibi!","Bir daha, bir daha!","Ezdik ge\xE7tik!","Ooo, bu sesi \xE7ok sevdim!","Hurdac\u0131 amca \xE7ok sevinecek!","Araba dedi ki: Bana da m\u0131?","Tekerin alt\u0131nda ne vard\u0131 \xF6yle?","Ezme \u015Fampiyonu geliyor!","\xC7\u0131t\u0131r \xE7\u0131t\u0131r, kurabiye gibi!","Bir hurda daha tarihe kar\u0131\u015Ft\u0131!"],takla:["Takla! Muhte\u015Fem!","Vay, bir tur d\xF6nd\xFCn!","Seyirciler alk\u0131\u015Fl\u0131yor!","Bu taklaya bay\u0131ld\u0131m!","U\xE7an kamyon!","D\xFCnya bir d\xF6nd\xFC, sen bir d\xF6nd\xFCn!","Havada pervane gibisin!","Benim bile ba\u015F\u0131m d\xF6nd\xFC!","Takla ustas\u0131 sahnede!","Kuyru\u011Fumu kovalar gibi d\xF6nd\xFCn!","Ters, d\xFCz, yine d\xFCz! Bravo!","Kamyon u\xE7tu, kamyon d\xF6nd\xFC, kamyon kondu!","O ne \xF6yle, ku\u015F mu, u\xE7ak m\u0131? Kamyon!","Seyirciler aya\u011Fa kalkt\u0131!","Bu takla ders kitab\u0131na girer!","Yuvarlak yuvarlak, harika!","Ooo, tam tur!"],ciftTakla:["\u0130ki takla! \u0130nan\u0131lmaz!","\xC7ift takla! \u015Eampiyon!","Bu bir rekor olabilir!","\u0130ki tur! Ba\u015F\u0131m f\u0131r\u0131l f\u0131r\u0131l!","\xC7ift takla, \xE7ifte alk\u0131\u015F!","Bunu g\xF6ren bir daha g\xF6rmek ister!","Kamyon de\u011Fil, sanki topa\xE7!","\u0130ki kere d\xF6nd\xFCn, iki kere alk\u0131\u015Fl\u0131yorum!","Hav hav hav! Bu inan\u0131lmazd\u0131!"],zipla:["U\xE7tun!","Ne g\xFCzel z\u0131plad\u0131n!","Havada s\xFCz\xFCl\xFCyorsun!","Y\xFCksek z\u0131plama!","Bulutlara az kald\u0131!","Hop! Havaday\u0131z!","Kanatlar\u0131n m\u0131 var senin?","U\xE7u\u015F ba\u015Far\u0131l\u0131!","Y\xFCkseklik \xE7ok g\xFCzel, ini\u015F de g\xFCzel olsun!","Z\u0131p z\u0131p, kurba\u011Fa gibi!","Rampa seni sevdi!","Bir ku\u015F el sallad\u0131 sana!","Havada biraz bekle, manzaraya bak!","Oha, ne kadar y\xFCksek!"],devrildi:["Ups! Sorun yok, kalk\u0131yoruz.","Hop! Kamyon hemen do\u011Fruldu.","Bir daha deneriz!","Hop! Kamyon biraz uyudu, \u015Fimdi uyand\u0131.","Ters d\xF6nd\xFCk ama dert de\u011Fil!","Kamyon yere bir \xF6p\xFCc\xFCk verdi!","Toz toprak, sorun yok, devam!","Kalk bakal\u0131m dev teker, kalk!","Her \u015Fampiyon bazen d\xFC\u015Fer, sonra kalkar!","Bu da bir hareket say\u0131l\u0131r!","Hi\xE7 \xF6nemli de\u011Fil, yola devam!"],temiz:["Tertemiz ini\u015F!","M\xFCkemmel ini\u015F!","T\xFCy gibi indin!","Pamuk gibi ini\u015F!","Tam on puan!","\u0130ni\u015F kusursuz, hav!","Sanki yere konan kelebek!","D\xF6rt teker birden, harika!"],bitis:["Biti\u015F \xE7izgisi! S\xFCpersin!","B\xF6l\xFCm tamam! \xC7ok iyi s\xFCrd\xFCn!","G\xF6steri bitti, herkes alk\u0131\u015Fl\u0131yor!","Biti\u015F! Kuyru\u011Fum durmadan sallan\u0131yor!","Yapt\u0131n! Herkes alk\u0131\u015Fl\u0131yor!","B\xF6l\xFCm cepte!","Biti\u015F \xE7izgisi seni bekliyordu!","Bu g\xF6steri \xE7ok e\u011Flenceliydi!","Kupalar, alk\u0131\u015Flar, konfeti gibi bir g\xFCn!","Bir b\xF6l\xFCm daha m\u0131? Bence evet!","S\xFCr\xFC\u015F harikayd\u0131, kamyon da \xE7ok mutlu!"],satin:["Yeni kamyon garajda!","Bu kamyon art\u0131k senin!","Harika se\xE7im!","Garaja yeni bir dev geldi!","Bunu s\xFCrmek i\xE7in sab\u0131rs\u0131zlan\u0131yorum!","Yeni teker, yeni macera!","Ooo, \xE7ok haval\u0131!","Bu ara\xE7la \xE7ok e\u011Flenece\u011Fiz!","Anahtar senin, yol senin!"],garaj:["Garaja ho\u015F geldin!","Bug\xFCn hangisini s\xFCrece\u011Fiz?","Hepsi parl\u0131yor, se\xE7mesi zor!","Bir kamyon se\xE7, yola \xE7\u0131kal\u0131m!","Garaj kokusu, motor kokusu!","Alt\u0131nlar\u0131n\u0131 say, belki yeni biri gelir!","Tank m\u0131, kamyon mu, araba m\u0131?","Bu garaj gittik\xE7e kalabal\u0131kla\u015F\u0131yor!"]},Qe={},Pe={},Ye=-99999,Rt={},et=null;function Xe(C){var re=Oe[C],fe=Qe[C];if(!fe||!fe.length){fe=Qe[C]=re.map(function(Mt,bt){return bt});for(var ke=fe.length-1;ke>0;ke--){var lt=Math.floor(Math.random()*(ke+1)),xt=fe[ke];fe[ke]=fe[lt],fe[lt]=xt}fe.length>1&&fe[fe.length-1]===Pe[C]&&fe.unshift(fe.pop())}return Pe[C]=fe.pop()}function ct(C,re){var fe=performance.now();if(!Oe[C]||fe-Ye<(re?1500:8e3))return!1;Ye=fe;var ke=Xe(C);return ge(Oe[C][ke]),p.anlat&&p.ses&&pe("../ses/oyun/kamyon_"+C+"_"+(ke+1)+".mp3"),!0}function pe(C){if(!Rt[C])try{et&&et.pause();var re=new Audio(C);et=re,re.volume=Math.min(1,y[p.ses]*2.2),re.onerror=function(){Rt[C]=1};var fe=re.play();fe&&fe.catch&&fe.catch(function(){})}catch{}}var De=0;function ge(C){var re=i("mesaj");re.textContent=C,re.style.opacity=1,De=performance.now()}var Re="menu",de=null,nt=null,Be=null,st={gaz:!1,fren:!1,gosteri:!1,nitro:!1,firil:!1,ates:!1},_e=null,yt=0,O=Math.min(c,l.enBolum);function Vt(C){return it.KAMYONLAR.filter(function(re){return re.id===C})[0]||it.KAMYONLAR[0]}document.head.insertAdjacentHTML("beforeend","<style>#bossCan{position:fixed;top:max(66px,calc(env(safe-area-inset-top) + 58px));left:50%;transform:translateX(-50%);width:min(340px,52vw);z-index:9;opacity:0;transition:opacity .6s ease;pointer-events:none;background:rgba(255,255,255,.85);border-radius:14px;padding:6px 12px 9px;font-size:17px;font-weight:800;color:#2d4a6b;text-align:center;box-sizing:border-box}#bossCan>div{height:12px;border-radius:6px;background:#d9d2c2;overflow:hidden;margin-top:3px}#bossDolu{height:100%;width:100%;background:#c98a4b;transition:width .6s ease}#mesaj{top:max(136px,17%)}@media(max-height:480px){#mesaj{top:112px}}#ates{right:calc(var(--p)*0.85 + 12px);background:#b0704a}#parca{justify-content:flex-start}#parcaResim{position:static;width:min(380px,80vw);height:auto;border-radius:18px}#parcaYuva,#parcaListe{margin-top:12px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:min(900px,96vw)}#parcaYuva button,#parcaListe button{margin:0}#parcaYuva button{position:relative;display:flex;flex-direction:column;align-items:center;min-width:76px;padding:8px 8px;font-size:22px;line-height:1.15}#parcaYuva button span{font-size:15px}#parcaListe{min-height:112px;align-content:flex-start}#parcaListe .sec{position:relative;display:flex;align-items:center;gap:8px;background:#fff;color:#2d3f5c;border:3px solid #cfd8dc;box-shadow:none;font-size:17px;padding:10px 14px;min-height:50px}#parcaListe .takili{border-color:#4c9d50;background:#e6f2e2}#parcaListe .kapali{background:#e8e5dc;color:#75736c}#parcaListe em{width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #9aa}#parca i{position:absolute;top:-8px;right:-6px;background:#b0704a;color:#fff;font-style:normal;font-size:13px;font-weight:800;border-radius:9px;padding:1px 7px}#parcaDurum{margin:2px 0;text-align:center}@media(max-height:480px){#parcaResim{width:150px}#parcaYuva button{min-width:60px;padding:5px}}#sonucParca{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;font-size:19px;font-weight:800;color:#2d4a6b;margin:0 0 6px}#sonucParca:empty{display:none}.kart .guc{font-size:15px;font-weight:800;color:#3a7a44}.kart button.kucuk{font-size:16px;padding:8px 12px}</style>"),document.body.insertAdjacentHTML("beforeend",'<div id="bossCan"><span id="bossAd"></span><div><div id="bossDolu"></div></div></div><div class="ped ust" id="ates">\u{1F3AF}<br>ATE\u015E</div><div class="ekran" id="parca"><h2 id="parcaBaslik"></h2><canvas id="parcaResim" width="380" height="220"></canvas><div id="parcaYuva"></div><div id="parcaListe"></div><p id="parcaDurum"></p><div class="satir"><button class="yesil" id="parcaSur">Bunu s\xFCr</button><button class="turuncu" id="parcaKar">\u{1F3B2} Kar\u0131\u015Ft\u0131r</button><button class="mavi" id="parcaSade">\u{1F9FD} Kendi h\xE2li</button><button class="gri" id="parcaKapat">\u2B05 Garaj</button></div></div>');var pt=null,It="boya";function Ce(C){return it.YUVA.filter(function(re){return it.modUyar(C,re)})}function qt(C,re){pt=Vt(C);var fe=Ce(pt).map(function(ke){return ke.id});re&&(It=re),fe.indexOf(It)<0&&(It=fe[0]),S("parca")}function H(C,re,fe){var ke=l.mod[C]=l.mod[C]||{};fe?ke[re]=fe:delete ke[re]}function V(){var C=pt,re=it.donat(C,l),fe=l.mod[C.id]||{},ke=it.YUVA.filter(function(Lt){return Lt.id===It})[0],lt=0,xt=0;i("parcaBaslik").textContent="\u{1F527} "+C.ad,n.resim(re,i("parcaResim"));var Mt=i("parcaYuva");Mt.innerHTML="",Ce(C).forEach(function(Lt){var Wn=Lt.s.some(function(w){return l.yeni[Lt.id+":"+w[0]]}),Tn=document.createElement("button");Tn.className=Lt.id===It?"mavi sec":"gri",Tn.innerHTML=Lt.im+"<span>"+Lt.ad+"</span>"+(Wn?"<i>yeni</i>":""),Tn.onclick=function(){It=Lt.id,I.inis(),V()},Mt.appendChild(Tn)});var bt=i("parcaListe");bt.innerHTML="",ke.id==="boya"?bt.appendChild(ARENK.pano({kendi:C.renk,secili:fe.boya,sec:function(Lt){H(C.id,"boya",Lt),h(),I.inis(),n.resim(it.donat(C,l),i("parcaResim"))}})):[[null,"Kendi h\xE2li"]].concat(ke.s).forEach(function(Lt){var Wn=ke.id+":"+Lt[0],Tn=!Lt[0]||it.modAcik(l,Wn),w=Lt[0]?fe[ke.id]===Lt[0]:!fe[ke.id],N=document.createElement("button");N.className="sec"+(w?" takili":"")+(Tn?"":" kapali"),N.disabled=!Tn,N.innerHTML=(Tn?"":"\u{1F512} ")+Lt[1]+(w?" \u2714":"")+(l.yeni[Wn]?"<i>yeni</i>":""),N.onclick=function(){H(C.id,ke.id,Lt[0]),h(),Lt[0]?I.satin():I.inis(),V()},bt.appendChild(N)}),ke.s.forEach(function(Lt){delete l.yeni[ke.id+":"+Lt[0]]}),h(),it.YUVA.forEach(function(Lt){Lt.s.forEach(function(Wn){xt++,it.modAcik(l,Lt.id+":"+Wn[0])&&lt++})});var mn=["teker","yay","motor","on"],_n=mn.filter(function(Lt){return fe[Lt]}).length;i("parcaDurum").textContent=(C.tur!=="araba"?"":_n===4?"\u{1F4AA} Bu araba hurdalar\u0131 ezer! ":"\u{1F527} Teker, yay, motor ve \xF6n par\xE7a tak, hurdalar\u0131 ezsin! ("+_n+"/4) ")+"\u{1F381} "+lt+"/"+xt+(lt<xt?" par\xE7a a\xE7\u0131k. B\xF6l\xFCm bitir, yenisi gelsin!":" par\xE7a. Hepsi senin!")}function E(){var C=pt;Ce(C).forEach(function(re){var fe=re.s.filter(function(lt){return it.modAcik(l,re.id+":"+lt[0])}),ke=["teker","yay","motor","on"].indexOf(re.id)>=0;fe.length&&(!ke&&Math.random()<.25?H(C.id,re.id,null):H(C.id,re.id,fe[Math.floor(Math.random()*fe.length)][0]))}),h(),I.firil(),V()}function S(C){["menu","bolumler","garaj","parca","ayarlar","durdu","sonuc"].forEach(function(fe){i(fe).classList.toggle("acik",fe===C)});var re=C==="oyun";i("hud").style.display=re||C==="durdu"?"flex":"none",["gaz","fren","gosteri","nitro","firil"].forEach(function(fe){i(fe).style.display=re?"flex":"none"}),i("ates").style.display=re&&Be&&Be.tur==="tank"?"flex":"none",i("korna").style.display=re?"block":"none",re?ye():i("bossCan").style.opacity=0,Re=C,C==="menu"&&F(),C==="garaj"&&Xt(),C==="parca"&&V(),C==="bolumler"&&Q(),C==="ayarlar"&&Zt()}function F(){i("menuPara").textContent="\u{1FA99} "+l.para,i("oyna").textContent="B\xF6l\xFCm "+O+" \u25B6"}function Z(C){return it.TEMALAR[(C-1)%it.TEMALAR.length].ad+(C>it.TEMALAR.length?" 2":"")}function J(C){return C==="superz"?_e.superz:_e[C]}function Q(){var C=i("bolumListe");C.innerHTML="";for(var re=1;re<=c;re++)(function(fe){var ke=fe<=l.enBolum,lt=document.createElement("button");lt.className="bolumK"+(ke?fe===O?" yesil":"":" gri"),lt.disabled=!ke,lt.innerHTML="<b>"+fe+"</b><span>"+Z(fe)+"</span><i>"+(it.BOSSLAR[fe]?(l.kupa[fe]?"\u{1F3C6}":"\u{1F916} Dev")+" ":"")+(ke?(l.tam[fe]?"\u2B50":"\u2728")+(l.gorev[fe]?"\u{1F3AF}":""):"\u{1F512}")+"</i>",lt.onclick=function(){O=fe,le(fe)},C.appendChild(lt)})(re)}function le(C){A(),O=C,de=it.bolumUret(C),Be=it.donat(Vt(l.secili),l),nt=it.kamyonYeni(Be),nt.y=it.zemin(de,nt.x)+Be.teker,_e={engel:0,boss:0,superz:0,gorev:0,atla:0,surat:0,vurus:0,hedef:0,carp:0,ezme:0,takla:0,zipla:0,altin:0,temiz:0,firil:0,tam:0},ce=0,yt=0,n.bolumKur(de,Be,nt),i("hudBolum").textContent=(e<520?"B":"B\xF6l\xFCm ")+C+(e<520?"":" \xB7 "+Z(C)),ee(),se=-1,ye(),S("oyun"),Ne(de.muzik),G(),setTimeout(function(){ct("basla",!0)},400);var re=it.gorev(C);setTimeout(function(){Re==="oyun"&&de&&de.no===C&&ge("\u{1F3AF} G\xF6rev: "+re.yazi)},5200),it.YENI[C]&&setTimeout(function(){Re==="oyun"&&de&&de.no===C&&ge(it.YENI[C])},7600);var fe=Be.tur==="tank"?"tank":it.ezebilir(Be)?"":"araba",ke=p.ipucu=p.ipucu||{};fe&&(ke[fe]||0)<3&&(ke[fe]=(ke[fe]||0)+1,g(),setTimeout(function(){Re==="oyun"&&ge(fe==="tank"?"\u{1F3AF} ATE\u015E d\xFC\u011Fmesiyle hedefleri vur!":"\u{1F998} K\xF6pr\xFCde ZIPLA, arabalar\u0131n \xFCst\xFCnden u\xE7!")},3e3))}function X(){var C=it.ODUL;return(Be.tur==="tank"?C.ezmeTank:C.ezme)+(Be.ezmeEk||0)}function $(){var C=it.ODUL;return _e.engel*C.engel+_e.boss*C.boss+_e.gorev*C.gorev+_e.atla*C.atla+_e.surat*C.surat+_e.vurus*X()+_e.hedef*C.hedef+_e.carp*C.carp+_e.ezme*X()+_e.takla*C.takla+_e.zipla*C.zipla+_e.altin*C.altin+_e.firil*C.firil+_e.tam*C.tam}var ce=0;function P(){if(_e){var C=$()-ce;C>0&&(l.para+=C,l.kazanilan+=C,ce+=C,h())}}function ee(){P(),i("hudPara").textContent="\u{1FA99} "+l.para,_e&&(i("hudAltin").textContent="\u2728 "+_e.altin+"/"+de.altinlar.length)}var se=-1;function be(){var C=Math.round(nt.nitro*50)*2;C!==se&&(se=C,i("nitroDolu").style.height=C+"%")}function ye(){var C=de&&de.boss,re=i("bossCan"),fe=C&&C.acik&&C.can>0;re.style.opacity=fe?1:0,fe&&(i("bossAd").textContent="\u{1F916} "+C.ad,i("bossDolu").style.width=Math.round(C.can/C.tamCan*100)+"%")}function Ae(C,re){if(_e){if(/^(boss|dugme|tampon|lastikGel|boing|yay)/.test(C)){var fe=de.boss;C==="bossGeldi"?(Ye=performance.now(),ge("\u{1F916} "+fe.ad+" yolu kesti! "+(Be.tur==="tank"?"ATE\u015E et!":it.ezebilir(Be)?"H\u0131zlan, \xE7arp!":"Sar\u0131 d\xFC\u011Fmelere bas!")),I.nitro()):C==="bossIpucu"?(Ye=performance.now(),ge(Be.tur==="tank"?"\u{1F3AF} ATE\u015E d\xFC\u011Fmesine bas!":re.geri?"\u2B05\uFE0F GER\u0130 git, oklu d\xFC\u011Fmeye bas!":"\u27A1\uFE0F GAZA bas, oklu d\xFC\u011Fmeye git!")):C==="dugme"?(I.firil(),ge("Top f\u0131rlad\u0131! \u{1F7E1}")):C==="tampon"?(I.inis(),it.ezebilir(Be)||ge("Sek! Sar\u0131 d\xFC\u011Fmeye bas!")):C==="boing"?(I.inis(),performance.now()-Ye>2500&&ge("Boing! Sorun yok, devam!")):C==="yay"?I.firil():C==="bossVur"?(I.ezme(),Ze(fe.x,it.zemin(de,fe.x)+90,6)):C==="bossBitti"&&(_e.boss=1,l.kupa[de.no]=1,I.takla(),I.alkis(),Ze(fe.x,it.zemin(de,fe.x)+40,12),Ye=performance.now(),ge("\u{1F3C6} "+fe.ad+" da\u011F\u0131ld\u0131! +"+it.ODUL.boss),ee()),ye();return}if(C==="engel"){_e.engel++,I.altin(),performance.now()-Ye>2500&&ge("De\u011Fmeden ge\xE7tin! +"+it.ODUL.engel),ee(),Le();return}if(C==="zipla"){I.inis(),re.superz&&(_e.superz++,I.nitro(),ge("S\xFCper z\u0131plama!"),Le());return}if(C==="nitro"){I.nitro();return}if(C==="ates"){I.top(),Ze(re.x,re.y-10,2);return}if(C==="bos"){Ze(re.x,it.zemin(de,re.x),3);return}C==="vurus"||C==="hedef"||C==="carp"?(_e[C]++,I.ezme(),Ze(re.x,it.zemin(de,re.x)+20,6),C!=="carp"&&((_e.vurus+_e.hedef)%3===0&&I.alkis(),performance.now()-Ye>2500&&ge(C==="vurus"?"Tam isabet!":re.tur==="varil"?"Variller devrildi!":"Hedefi vurdun!"))):C==="atla"?(_e.atla++,I.altin(),performance.now()-Ye>2500&&ge("\xDCst\xFCnden u\xE7tun! \u{1F998}")):C==="surat"?(_e.surat++,I.firil(),performance.now()-Ye>2500&&ge("R\xFCzg\xE2r gibi ge\xE7tin! \u{1F4A8}")):C==="ezme"?(_e.ezme++,I.ezme(),Ze(re.araba.x+40,it.zemin(de,re.araba.x+40)+20,6),_e.ezme%4===1&&ct("ezme")):C==="altin"?(_e.altin++,I.altin(),_e.altin===de.altinlar.length&&(_e.tam=1,l.tam[de.no]=1,I.takla(),ge("B\xFCt\xFCn alt\u0131nlar senin! \u2B50 +"+it.ODUL.tam))):(C==="inis"||C==="devrildi")&&(I.inis(),Ze(nt.x,it.zemin(de,nt.x),C==="inis"?5:8),re.firil>0&&(_e.firil+=re.firil,I.firil(),re.takla||ge(re.firil>1?re.firil+" f\u0131r\u0131l!":"F\u0131r\u0131l f\u0131r\u0131l!")),re.takla>0?(_e.takla+=re.takla,I.takla(),ct(re.takla>1?"ciftTakla":"takla")||ge(re.takla>1?re.takla+" takla!":"Takla!"),re.firil>0?ge("Takla + f\u0131r\u0131l! S\xFCper hareket!"):re.on&&ge("\xD6n takla! Harika!")):re.firil>0?re.hava>.55&&_e.zipla++:re.hava>.55&&(_e.zipla++,C==="inis"&&ct(re.temiz?"temiz":"zipla")),C==="devrildi"&&re.takla===0&&ct("devrildi"),C==="inis"&&re.temiz&&re.hava>.55&&_e.temiz++),ee(),Le()}}function Le(){var C=it.gorev(de.no);_e.gorev||J(C.tur)<C.n||(_e.gorev=1,l.gorev[de.no]=1,I.takla(),ge("\u{1F3AF} G\xF6rev tamam! +"+it.ODUL.gorev),ee())}function Ze(C,re,fe){n.toz(C,re,fe,x())}function Me(){var C=it.ODUL,re=$()+C.bitis;P(),l.para+=C.bitis,l.kazanilan+=C.bitis,l.ezilen+=_e.ezme+_e.vurus,l.takla+=_e.takla,l.bolumBitti++,l.enBolum=Math.max(l.enBolum,Math.min(c,de.no+1));var fe=it.modAc(l,de.boss?3:1);h();function ke(lt,xt,Mt){return xt?"<tr><td>"+lt+" \xD7 "+xt+"</td><td>\u{1FA99} "+xt*Mt+"</td></tr>":""}i("sonucTablo").innerHTML=(it.ezebilir(Be)?"<tr><td>\u{1F697} Ezilen araba \xD7 "+_e.ezme+"</td><td>\u{1FA99} "+_e.ezme*X()+"</td></tr>":"")+ke("\u{1F998} \xDCst\xFCnden u\xE7ulan araba",_e.atla,C.atla)+ke("\u{1F4A8} H\u0131zl\u0131 ge\xE7i\u015F",_e.surat,C.surat)+ke("\u{1F3AF} Vurulan araba",_e.vurus,X())+ke("\u{1F3AF} Vurulan hedef",_e.hedef,C.hedef)+ke("\u{1F6E2}\uFE0F Devrilen hedef",_e.carp,C.carp)+"<tr><td>\u{1F504} Takla \xD7 "+_e.takla+"</td><td>\u{1FA99} "+_e.takla*C.takla+"</td></tr><tr><td>\u{1F300} F\u0131r\u0131l \xD7 "+_e.firil+"</td><td>\u{1FA99} "+_e.firil*C.firil+"</td></tr><tr><td>\u{1F998} Z\u0131plama \xD7 "+_e.zipla+"</td><td>\u{1FA99} "+_e.zipla*C.zipla+"</td></tr><tr><td>\u2728 Alt\u0131n "+_e.altin+"/"+de.altinlar.length+"</td><td>\u{1FA99} "+_e.altin*C.altin+"</td></tr>"+ke("\u{1F6A7} Ge\xE7ilen engel",_e.engel,C.engel)+ke("\u{1F3C6} Yenilen dev",_e.boss,C.boss)+ke("\u{1F3AF} G\xF6rev",_e.gorev,C.gorev)+(_e.tam?"<tr><td>\u2B50 B\xFCt\xFCn alt\u0131nlar</td><td>\u{1FA99} "+C.tam+"</td></tr>":"")+"<tr><td>\u{1F3C1} Biti\u015F \xF6d\xFCl\xFC</td><td>\u{1FA99} "+C.bitis+"</td></tr>",i("sonucToplam").textContent="+"+re+" alt\u0131n \xB7 Toplam \u{1FA99} "+l.para,$e(fe),i("sonraki").style.display=de.no<c?"":"none",_e=null,ae(),oe(),S("sonuc"),I.bitis()}function $e(C){var re=i("sonucParca");if(re.innerHTML="",!!C.length){var fe=C.map(it.modBul),ke=document.createElement("span");ke.textContent="\u{1F381} Yeni par\xE7a: "+fe.map(function(bt){return bt.yuva.im+" "+bt.ad}).join(", "),re.appendChild(ke);var lt=fe.filter(function(bt){return it.modUyar(Be,bt.yuva)})[0];if(lt){var xt=document.createElement("button"),Mt=Be.id;xt.className="turuncu",xt.textContent="\u{1F527} Tak",xt.onclick=function(){de=null,qt(Mt,lt.yuva.id)},re.appendChild(xt)}}}var me=0,ue=!0;function He(C){requestAnimationFrame(He);var re=Math.min(.05,(C-me)/1e3||.016);if(me=C,Te(),i("mesaj").style.opacity==="1"&&performance.now()-De>1800&&(i("mesaj").style.opacity=0),Re==="oyun"&&de){for(var fe=3,ke=0;ke<fe&&Re==="oyun";ke++)ft(re/fe);Re==="oyun"&&(W(nt.vx,st.gaz||nt.nitroAcik),be())}de&&(Re==="oyun"||ue)&&(n.ciz(re,nt,x(),Re==="oyun"),ue=Re==="oyun")}function ft(C){var re=yt?{dur:!0}:st;it.adim(de,nt,Be,re,C,Ae),!yt&&nt.x>=de.bitis&&(yt=.001,I.bitis(),ct("bitis",!0)),yt&&(yt+=C,yt>1.6&&Me())}var Ot=[],pn=0;function Wt(){pn=0;var C=Ot.shift();if(!C||Re!=="garaj"){Ot=[];return}n.resim(C[0],C[1]),Ot.length&&(pn=setTimeout(Wt,16))}function Xt(){Ot=[],i("garajPara").textContent="\u{1FA99} "+l.para+" \xB7 \u{1F527} Modifiye paras\u0131z!";var C=i("garajListe");C.innerHTML="";var re=i("renkP"),fe=Vt(l.secili),ke=ARENK.pano({ad:fe.ad,kendi:fe.renk,secili:(l.mod[fe.id]||{}).boya,resim:function(lt){n.resim(it.donat(fe,l),lt)},sec:function(lt){H(fe.id,"boya",lt),h(),I.inis();var xt=C.querySelector(".secili canvas");xt&&n.resim(it.donat(fe,l),xt)}});ke.id="renkP",ke.className+=" rnkUst",re&&re.remove(),C.parentNode.insertBefore(ke,C),o.map(Vt).forEach(function(lt){var xt=l.secili===lt.id,Mt=document.createElement("div");Mt.className="kart"+(xt?" secili":"");var bt=document.createElement("canvas");bt.width=380,bt.height=220,Mt.appendChild(bt);var mn=l.sahip.indexOf(lt.id)>=0,_n=it.fiyat(lt),Lt=mn?it.donat(lt,l):lt;Ot.push([Lt,bt]);var Wn=document.createElement("div");Wn.className="ad",Wn.textContent=(lt.tur==="tank"?"\u{1FA96} ":lt.tur==="araba"?"\u{1F3CE}\uFE0F ":"")+lt.ad,Mt.appendChild(Wn);var Tn=document.createElement("div");Tn.className="bilgi",Tn.textContent="H\u0131z "+"\u2605".repeat(Math.max(1,Math.round((Lt.hiz-440)/50)+1))+" \xB7 Takla "+"\u2605".repeat(Math.max(1,Math.round((lt.donus-5.6)/.6)+1)),Mt.appendChild(Tn);var w=document.createElement("div");w.className="guc",w.textContent=lt.tur==="tank"?"\u{1F3AF} Ate\u015F eder, ezer":it.ezebilir(Lt)?"\u{1F4AA} Arabalar\u0131 ezer":"\u{1F998} Arabalar\u0131n \xFCst\xFCnden u\xE7ar",Mt.appendChild(w);var N=document.createElement("button");if(xt)N.textContent="\u2714 Se\xE7ili",N.className="gri",N.disabled=!0;else if(mn)N.textContent="Bunu s\xFCr",N.className="yesil",N.onclick=function(){l.secili=lt.id,h(),Xt()};else{var j=l.para>=_n;N.textContent="\u{1FA99} "+_n+(j?" Al":""),N.className=j?"turuncu":"gri",N.disabled=!j,N.onclick=function(){l.para<_n||l.sahip.indexOf(lt.id)>=0||(l.para-=_n,l.sahip.push(lt.id),l.secili=lt.id,h(),I.satin(),ct("satin",!0),Xt())}}if(Mt.appendChild(N),mn){var K=document.createElement("button");K.className="kucuk",K.textContent="\u{1F527} Modifiye et",K.onclick=function(){qt(lt.id)},Mt.appendChild(K)}C.appendChild(Mt)}),pn||(pn=setTimeout(Wt,16))}function Zt(){i("aSes").textContent=M[p.ses],i("aMuzik").textContent=p.muzik?"\u{1F3B5} A\xE7\u0131k":"\u{1F515} Kapal\u0131",i("aAnlat").textContent=p.anlat?"\u{1F5E3}\uFE0F A\xE7\u0131k":"\u{1F910} Kapal\u0131",i("aSakin").textContent=x()?"\u{1F319} A\xE7\u0131k":"Kapal\u0131",i("sakinNot").textContent=m?'Cihazda "Hareketi azalt" a\xE7\u0131k, sakin ekran hep a\xE7\u0131k kal\u0131r.':"Sakin ekran: daha az toz, daha yumu\u015Fak hareket.",i("hudSes").textContent=M[p.ses].split(" ")[0],i("menuSes").textContent=M[p.ses]}function fi(){p.ses=(p.ses+1)%3,g(),A(),L(),Zt(),et&&(!p.ses||!p.anlat)&&et.pause()}i("aSes").onclick=fi,i("hudSes").onclick=fi,i("menuSes").onclick=fi,i("aMuzik").onclick=function(){p.muzik=!p.muzik,g(),L(),Zt()},i("aAnlat").onclick=function(){p.anlat=!p.anlat,g(),Zt(),et&&(!p.ses||!p.anlat)&&et.pause()},i("aSakin").onclick=function(){p.sakin=!p.sakin,g(),Zt()},i("oyna").onclick=function(){le(O)},i("bolumAc").onclick=function(){A(),S("bolumler")},i("bolumKapat").onclick=function(){S("menu")},i("garajAc").onclick=function(){A(),S("garaj"),ct("garaj")},i("garajKapat").onclick=function(){S("menu")},i("parcaKar").onclick=E,i("parcaSade").onclick=function(){l.mod[pt.id]={},h(),I.inis(),V()},i("sonucToplam").insertAdjacentHTML("afterend",'<div id="sonucParca"></div>'),i("parcaKapat").onclick=function(){S("garaj")},i("parcaSur").onclick=function(){l.secili=pt.id,h(),le(O)},i("ayarAc").onclick=function(){A(),S("ayarlar")},i("ayarKapat").onclick=function(){S("menu")},i("menuCik").onclick=i("durduCik").onclick=i("sonucCik").onclick=function(){location.href="../"},i("hudDur").onclick=function(){if(Re==="oyun"){for(var C in st)st[C]=!1;S("durdu"),ae(),oe()}},i("devam").onclick=function(){S("oyun"),ie.aktif=!0,ie.zaman=_?_.currentTime+.1:0,G()},i("bastan").onclick=function(){le(de.no)},i("anaMenu").onclick=function(){de=null,_e=null,ae(),oe(),S("menu")},i("sonraki").onclick=function(){le(Math.min(c,de.no+1))},i("tekrar").onclick=function(){le(de.no)},i("sonucGaraj").onclick=function(){de=null,S("garaj")},i("sonucMenu").onclick=function(){de=null,S("bolumler")},i("korna").addEventListener("pointerdown",function(C){C.preventDefault(),I.korna()});function cn(C,re){var fe=i(C),ke={};function lt(){st[re]=Object.keys(ke).length>0,fe.classList.toggle("basili",st[re])}fe.addEventListener("pointerdown",function(xt){xt.preventDefault(),A(),ke[xt.pointerId]=1;try{fe.setPointerCapture(xt.pointerId)}catch{}lt()}),["pointerup","pointercancel","lostpointercapture"].forEach(function(xt){fe.addEventListener(xt,function(Mt){delete ke[Mt.pointerId],lt()})})}cn("gaz","gaz"),cn("fren","fren"),cn("gosteri","gosteri"),cn("nitro","nitro"),cn("firil","firil"),cn("ates","ates");var di={ArrowRight:"gaz",KeyD:"gaz",ArrowLeft:"fren",KeyA:"fren",ArrowUp:"gosteri",KeyW:"gosteri",ShiftLeft:"nitro",ShiftRight:"nitro",KeyN:"nitro",ArrowDown:"firil",KeyS:"firil",KeyF:"ates",Enter:"ates"};window.addEventListener("keydown",function(C){C.target&&C.target.closest&&C.target.closest("input,textarea,select")||C.code==="Enter"&&Re!=="oyun"||(di[C.code]&&(st[di[C.code]]=!0,A(),C.preventDefault()),C.code==="Space"&&Re==="oyun"&&I.korna())}),window.addEventListener("keyup",function(C){di[C.code]&&(st[di[C.code]]=!1)}),document.addEventListener("visibilitychange",function(){document.hidden&&Re==="oyun"&&i("hudDur").onclick()}),document.addEventListener("gesturestart",function(C){C.preventDefault()}),["touchstart","touchmove"].forEach(function(C){document.addEventListener(C,function(re){re.target&&re.target.closest&&(re.target.closest(".ekran")&&!re.target.closest(".ped")||re.target.closest("#tgate,input,textarea,select"))||re.cancelable&&re.preventDefault()},{passive:!1})}),window.addEventListener("pagehide",function(){P(),h()}),window.__DT={soz:Xe,cumle:Oe,durum:function(){return{ekran:Re,s:nt,sayac:_e,kayit:l,ayar:p,bolum:de}},sahne:n,girdi:st,CK:it,basla:le,kare:function(C,re){for(var fe=0;fe<3&&Re==="oyun";fe++)ft(C/3);de&&re&&n.ciz(C,nt,x(),!0)}},Zt(),S("menu"),i("yukl").style.display="none",requestAnimationFrame(He),window.DY&&DY.molaGoster&&DY.molaGoster()})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
