(()=>{var pd=Object.create;var Fh=Object.defineProperty;var md=Object.getOwnPropertyDescriptor;var gd=Object.getOwnPropertyNames;var xd=Object.getPrototypeOf,_d=Object.prototype.hasOwnProperty;var yd=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var vd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of gd(e))!_d.call(i,r)&&r!==t&&Fh(i,r,{get:()=>e[r],enumerable:!(n=md(e,r))||n.enumerable});return i};var Md=(i,e,t)=>(t=i!=null?pd(xd(i)):{},vd(e||!i||!i.__esModule?Fh(t,"default",{value:i,enumerable:!0}):t,i));var Bh=yd((j_,ec)=>{"use strict";var Sd=(function(){function i(x){var m=x>>>0;return function(){m|=0,m=m+1831565813|0;var u=Math.imul(m^m>>>15,1|m);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296}}var e=[{id:"turuncu",ad:"Turuncu Dev",fiyat:0,tur:"kamyon",renk:"#e8913a",renk2:"#f6c27a",jant:"#f3d35a",desen:"cizgi",hiz:470,ivme:560,donus:6.6,teker:30},{id:"mavi",ad:"Mavi Bulut",fiyat:120,tur:"kamyon",renk:"#4a8fd1",renk2:"#a9d1f2",jant:"#ffffff",desen:"bulut",hiz:500,ivme:600,donus:6.4,teker:31},{id:"yesil",ad:"Kurba\u011Fa",fiyat:200,tur:"kamyon",renk:"#5bb25e",renk2:"#b6e3a0",jant:"#f7e27a",desen:"goz",hiz:520,ivme:620,donus:7,teker:32},{id:"kaplan",ad:"Kaplan",fiyat:280,tur:"kamyon",renk:"#f0b23c",renk2:"#3b3b3b",jant:"#3b3b3b",desen:"kaplan",hiz:550,ivme:660,donus:7.2,teker:33},{id:"tank1",ad:"Pa\u015Fa Tank",fiyat:360,tur:"tank",renk:"#7d8f55",renk2:"#a9b77d",jant:"#55603b",desen:"tank",hiz:470,ivme:700,donus:5.6,teker:28},{id:"mor",ad:"Mor Roket",fiyat:450,tur:"kamyon",renk:"#8d6cc9",renk2:"#d6c5f2",jant:"#f2a6d0",desen:"yildiz",hiz:580,ivme:700,donus:7.6,teker:33},{id:"buz",ad:"Buz Ay\u0131s\u0131",fiyat:550,tur:"kamyon",renk:"#bcdcf2",renk2:"#5f9fcf",jant:"#ffffff",desen:"ayi",hiz:600,ivme:720,donus:7.8,teker:35},{id:"tank2",ad:"\xC7\xF6l Tank\u0131",fiyat:650,tur:"tank",renk:"#c9a46a",renk2:"#e7cfa0",jant:"#8a6d3e",desen:"tank",hiz:540,ivme:760,donus:6.4,teker:29},{id:"dozer",ad:"Buldozer Kamyon",fiyat:0,maden:"k_dozer",altinFiyat:300,tur:"kamyon",renk:"#f4c430",renk2:"#3b3b3b",jant:"#3b3b3b",desen:"uyari",hiz:560,ivme:700,donus:7.2,teker:34},{id:"elmas",ad:"Elmas Kamyon",fiyat:0,maden:"k_elmas",altinFiyat:420,tur:"kamyon",renk:"#7e57c2",renk2:"#e1bee7",jant:"#ffffff",desen:"elmas",hiz:600,ivme:730,donus:7.8,teker:35},{id:"lav",ad:"Lav Kamyonu",fiyat:0,maden:"k_lav",altinFiyat:520,tur:"kamyon",renk:"#2b2b2b",renk2:"#ff8f00",jant:"#ff8f00",desen:"lav",hiz:620,ivme:750,donus:7.9,teker:35},{id:"alevtank",ad:"Alevli Siyah Tank",fiyat:0,maden:"k_alevtank",altinFiyat:900,tur:"tank",renk:"#1d1d1f",renk2:"#3a3a3d",jant:"#ff7043",desen:"alev",hiz:580,ivme:800,donus:6.8,teker:29},{id:"ejder",ad:"Ejderha Kamyon",fiyat:0,maden:"k_ejder",altinFiyat:700,tur:"kamyon",renk:"#2e7d32",renk2:"#a5d6a7",jant:"#f7e27a",desen:"pul",hiz:640,ivme:770,donus:8,teker:36},{id:"dedektif",ad:"Dedektif Kamyonu",fiyat:0,maden:"k_dedektif",altinFiyat:600,tur:"kamyon",renk:"#5d4037",renk2:"#ffe082",jant:"#ffe082",desen:"dedektif",hiz:630,ivme:780,donus:8,teker:36},{id:"ari",ad:"Sar\u0131 Ar\u0131",fiyat:150,tur:"araba",renk:"#f2c230",renk2:"#3b3b3b",jant:"#ffffff",desen:"serit",hiz:560,ivme:640,donus:6.8,teker:24},{id:"gece",ad:"Gece Mavisi",fiyat:250,tur:"araba",renk:"#2f5d9e",renk2:"#9cc3ee",jant:"#d7e3f0",desen:"yildiz",hiz:590,ivme:660,donus:7,teker:24},{id:"cekirge",ad:"\xC7ekirge Arazi",fiyat:350,tur:"araba",renk:"#6fb04a",renk2:"#d6edc3",jant:"#f7e27a",desen:"arazi",hiz:580,ivme:700,donus:7.4,teker:28},{id:"yaris7",ad:"Yar\u0131\u015F\xE7\u0131 7",fiyat:480,tur:"araba",renk:"#ef8a2b",renk2:"#ffffff",jant:"#3b3b3b",desen:"numara",hiz:640,ivme:720,donus:7.2,teker:24},{id:"seker",ad:"Pembe \u015Eeker",fiyat:600,tur:"araba",renk:"#ef8fb8",renk2:"#ffffff",jant:"#ffffff",desen:"nokta",hiz:620,ivme:700,donus:7.6,teker:25},{id:"gumus",ad:"G\xFCm\xFC\u015F Ok",fiyat:800,tur:"araba",renk:"#b9c3cc",renk2:"#5c6b78",jant:"#5c6b78",desen:"ok",hiz:670,ivme:760,donus:7.8,teker:25},{id:"mamut",ad:"Mamut S\xFCper Tank",fiyat:950,tur:"tank",ezmeEk:2,renk:"#3f5a73",renk2:"#9fb8cc",jant:"#f2c94c",desen:"super",hiz:620,ivme:860,donus:7,teker:34}],t=[{ad:"\xC7ay\u0131r",gok1:"#bfe2f6",gok2:"#e8f5fb",tepe:"#a9d3a0",zemin:"#8cbf6e",zemin2:"#7aa95f",toz:"#cdbb93"},{ad:"\xC7\xF6l",gok1:"#f6dcb5",gok2:"#fbf0dc",tepe:"#e8c58f",zemin:"#dcb276",zemin2:"#c99f66",toz:"#e3cfa5"},{ad:"Kar",gok1:"#d4e6f3",gok2:"#f1f7fb",tepe:"#e3edf5",zemin:"#eef4f8",zemin2:"#cfdde8",toz:"#ffffff"},{ad:"Sahil",gok1:"#bde3f0",gok2:"#eef9fc",tepe:"#9fd0de",zemin:"#ecd9a6",zemin2:"#d9c38c",toz:"#efe2bf"},{ad:"Ta\u015F oca\u011F\u0131",gok1:"#d7dfe6",gok2:"#f0f3f6",tepe:"#b9b2a6",zemin:"#a89f90",zemin2:"#958c7d",toz:"#c8c0b2"}],n={ezme:3,ezmeTank:4,takla:10,zipla:2,altin:1,bitis:15},r=1e3;function s(x){var m=i(9173+x*7919),u=[[-400,0],[0,0],[400,0]],f=400,_=0,S=[],y=[],E=0,w=6500+Math.min(x,10)*450;function v(oe,H){f+=oe,_+=H,u.push([f,_])}function A(){_>260&&v(300+m()*200,-120-m()*60),_<-260&&v(300+m()*200,120+m()*60)}function D(oe){v(80,0);for(var H=0;H<oe;H++)S.push({x:f+20+H*86,w:80,h:34,ezik:!1,t:0,renk:Math.floor(m()*6)});v(oe*86+60,0)}function R(oe,H,ie,ue){for(var _e=0;_e<ie;_e++){var Pe=_e/(ie-1||1);y.push({x:oe+Pe*260,y:H+Math.sin(Pe*Math.PI)*ue,alindi:!1})}}function L(oe){E++,v(120,0);var H=oe?150+m()*40:70+m()*40,ie=oe?200:140,ue=f,_e=_;v(ie,H),v(30,-10);var Pe=oe?120+m()*60:60+m()*30;v(70,-H+Pe*.2),v(oe?420:260,-Pe),R(ue+ie,_e+H+60,oe?6:4,oe?160:80),v(100,0)}function B(){for(var oe=2+Math.floor(m()*3),H=0;H<oe;H++){var ie=40+m()*70;v(160+m()*80,ie),v(160+m()*80,-ie)}v(60,0)}function Q(){v(200+m()*200,0)}var I=["araba","rampa","tepe","araba","buyuk","duz","araba","rampa","tepe","buyuk","araba"],Y=0;for(L(!1);f<w;){var Z=I[(Y+Math.floor(m()*I.length))%I.length];Y++,Z==="araba"?D(3+Math.floor(m()*Math.min(3,1+x/2))):Z==="rampa"?L(!1):Z==="buyuk"?L(!0):Z==="tepe"?B():Q(),A()}D(4),v(250,0);var z=f;return v(1200,0),{no:x,pts:u,bitis:z,arabalar:S,altinlar:y,tema:(x-1)%t.length,muzik:1e3+x*31}}function a(x,m){var u=x.pts,f=0,_=u.length-1;if(m<=u[0][0])return u[0][1];if(m>=u[_][0])return u[_][1];for(;_-f>1;){var S=f+_>>1;u[S][0]<=m?f=S:_=S}var y=u[f],E=u[_];return y[1]+(E[1]-y[1])*(m-y[0])/(E[0]-y[0])}function o(x,m){for(var u=0;u<x.arabalar.length;u++){var f=x.arabalar[u];if(m>f.x&&m<f.x+f.w){var _=Math.min(m-f.x,f.x+f.w-m),S=Math.min(1,_/14);return(f.ezik?9:f.h)*S}}return 0}function c(x){return{x:120,y:x.teker+2,vx:0,vy:0,aci:0,av:0,yerde:!0,havaT:0,donus:0,devrik:0,yay:0,yayV:0,tumsek:0}}function l(x,m,u,f,_,S){var y=55,E=u.teker;if(m.devrik>0){m.devrik-=_;var w=(a(x,m.x-y)+a(x,m.x+y))/2,v=Math.atan2(a(x,m.x+y)-a(x,m.x-y),2*y);m.aci+=(v-m.aci)*Math.min(1,_*4),m.y=w+E,m.vx*=1-_*1.5,m.x+=m.vx*_,m.devrik<=0&&(m.aci=v,m.yerde=!0);return}if(m.yerde){var A=a(x,m.x-y),D=a(x,m.x+y),v=Math.atan2(D-A,2*y);if(f.gosteri&&!m.ziplaKilit){m.ziplaKilit=!0,m.elle=!0,m.yerde=!1,m.vy=430,m.y+=2,m.havaT=0,m.donus=0,m.av=0,m.x+=m.vx*_,S&&S("zipla",{});return}f.gosteri||(m.ziplaKilit=!1),f.gaz?m.vx+=u.ivme*_:f.fren?m.vx-=(m.vx>0?1100:420)*_:m.vx-=Math.sign(m.vx)*Math.min(Math.abs(m.vx),140*_),m.vx-=r*Math.sin(v)*.33*_,m.vx>u.hiz&&(m.vx=u.hiz),m.vx<-220&&(m.vx=-220);var R=m.y;m.x+=m.vx*_,m.x<60&&(m.x=60,m.vx=0);var L=(a(x,m.x-y)+a(x,m.x+y))/2+E,B=(L-R)/_;if(B<m.vy-r*_*1.05&&m.vy>40)m.yerde=!1,m.elle=!1,m.vy-=r*_,m.y=R+m.vy*_,m.havaT=0,m.donus=0,m.av=0;else{m.vy=(L-R)/_,m.y=L;var Q=a(x,m.x-y),I=a(x,m.x+y),Y=Math.atan2(I-Q,2*y);m.aci+=(Y-m.aci)*Math.min(1,_*12)}}else{if(m.havaT+=_,m.vy-=r*_,m.x+=m.vx*_,m.y+=m.vy*_,f.gosteri&&m.havaT>.08)m.av+=u.donus*_*4;else{var Z=Math.atan2(Math.sin(-m.aci-.15),Math.cos(-m.aci-.15));m.av+=(Z*3.2-m.av)*Math.min(1,_*4)}m.av>u.donus&&(m.av=u.donus),m.av<-u.donus&&(m.av=-u.donus),m.aci+=m.av*_,m.donus+=m.av*_;var z=(a(x,m.x-y)+a(x,m.x+y))/2+E;if(m.y<=z){var oe=Math.atan2(a(x,m.x+y)-a(x,m.x-y),2*y),H=m.aci-oe;H=Math.atan2(Math.sin(H),Math.cos(H));var ie=Math.floor((Math.abs(m.donus)+.9)/(2*Math.PI));m.yayV=Math.min(260,-m.vy*.35),m.y=z,m.yerde=!0,Math.abs(H)<1.05?(m.aci=m.aci-H*.5,m.vy=0,S&&S("inis",{takla:ie,hava:m.elle?0:m.havaT,temiz:Math.abs(H)<.35,geri:m.donus>0})):(m.devrik=.9,m.vx*=.6,m.vy=0,S&&S("devrildi",{takla:ie,hava:m.elle?0:m.havaT})),m.aci=Math.atan2(Math.sin(m.aci),Math.cos(m.aci)),m.donus=0,m.av=0}}m.yayV+=(-m.yay*90-m.yayV*9)*_,m.yay+=m.yayV*_;var ue=Math.max(o(x,m.x-y),o(x,m.x+y));m.tumsek+=(ue-m.tumsek)*Math.min(1,_*18);for(var _e=0;_e<x.arabalar.length;_e++){var Pe=x.arabalar[_e];!Pe.ezik&&m.x+y+E*.6>Pe.x+6&&m.x-y<Pe.x+Pe.w&&m.y-a(x,Pe.x+Pe.w/2)<E+Pe.h+20&&(Pe.ezik=!0,Pe.t=0,S&&S("ezme",{araba:Pe})),Pe.ezik&&Pe.t<1&&(Pe.t=Math.min(1,Pe.t+_*2.2))}for(var ae=0;ae<x.altinlar.length;ae++){var Te=x.altinlar[ae];if(!Te.alindi){var Be=Te.x-m.x,je=Te.y-(m.y+20);Be*Be+je*je<4900&&(Te.alindi=!0,S&&S("altin",{altin:Te}))}}}function h(){return{s:1,para:0,kazanilan:0,sahip:["turuncu"],secili:"turuncu",enBolum:1,ezilen:0,takla:0,bolumBitti:0}}function d(x,m){x=x||h(),m=m||h();var u=h(),f={};return(x.sahip||[]).concat(m.sahip||[]).forEach(function(_){f[_]=1}),u.sahip=e.filter(function(_){return f[_.id]}).map(function(_){return _.id}),u.sahip.indexOf("turuncu")<0&&u.sahip.unshift("turuncu"),["kazanilan","enBolum","ezilen","takla","bolumBitti"].forEach(function(_){u[_]=Math.max(+x[_]||0,+m[_]||0)}),u.enBolum=Math.max(1,u.enBolum),u.para=(+x.kazanilan||0)>=(+m.kazanilan||0)?+x.para||0:+m.para||0,u.secili=u.sahip.indexOf(x.secili)>=0?x.secili:u.sahip.indexOf(m.secili)>=0?m.secili:"turuncu",u}function p(x){var m=JSON.stringify(x),u=typeof btoa<"u"?btoa(unescape(encodeURIComponent(m))):Buffer.from(m,"utf8").toString("base64");return"DT1-"+u}function g(x){if(x=String(x||"").trim(),x.indexOf("DT1-")!==0)return null;try{var m=x.slice(4),u=typeof atob<"u"?decodeURIComponent(escape(atob(m))):Buffer.from(m,"base64").toString("utf8"),f=JSON.parse(u);return f&&f.s===1?f:null}catch{return null}}return{rng:i,KAMYONLAR:e,TEMALAR:t,ODUL:n,bolumUret:s,zemin:a,arabaYuk:o,kamyonYeni:c,adim:l,kayitBos:h,birlestir:d,kodYap:p,kodCoz:g}})();typeof ec<"u"&&(ec.exports=Sd)});var sn=Md(Bh()),Zt=55,Oh=105,Hh=20,kh=780,Ii={hiz:1.4,ivme:2.1,harca:1/2.6,dol:1/8,enAz:.15,zipla:.2,altin:.03},zh=430,Gh=690,bd=1.15,Ed=Object.assign({},sn.default.ODUL,{firil:5,tam:20,atla:3,surat:4,hedef:5,carp:2,engel:4,boss:75,gorev:25}),Td=["turuncu","yesil","ari","mavi","gece","kaplan","dozer","cekirge","tank1","elmas","mor","yaris7","lav","buz","dedektif","seker","tank2","ejder","gumus","alevtank","mamut"],Ad=["turuncu","yesil","ari"];function nc(i){return sn.default.KAMYONLAR.filter(function(e){return e.id===i})[0]||sn.default.KAMYONLAR[0]}var Ba=sn.default.TEMALAR.slice(0,5).concat([{ad:"Sonbahar"},{ad:"Ak\u015Fam"},{ad:"\u015Eeker diyar\u0131"},{ad:"Ay",yer:720},{ad:"Festival"}]),wd={3:"\u{1FAB5} Yeni! K\xFCt\xFCklerin \xFCst\xFCnden z\u0131pla!",4:"\u{1F7E0} Yeni! Trambolin seni u\xE7urur!",6:"\u{1F342} Yeni sahne: Sonbahar!",7:"\u{1F7E4} Yeni! \xC7amur yava\u015Flat\u0131r, nitro kurtar\u0131r!",9:"\u{1F319} Ay'das\u0131n! Burada daha y\xFCkse\u011Fe u\xE7ulur!",11:"\u{1F3C0} Yeni! Top yukar\u0131dayken alt\u0131ndan ge\xE7!",13:"\u{1FAB5} K\xFCt\xFCkler ve toplar pe\u015F pe\u015Fe!",16:"\u{1F342} Art\u0131k ustalar i\xE7in! Her \u015Fey bir arada!"},Rd=[["takla",2],["altin",30],["firil",2],["takla",3],["altin",35],["superz",2],["takla",4],["firil",4],["takla",4],["altin",50],["engel",2],["takla",5],["engel",3],["firil",5],["superz",3],["takla",6],["engel",3],["firil",6],["takla",7],["altin",60]],Cd={takla:"takla at",altin:"alt\u0131n topla",firil:"f\u0131r\u0131l yap",superz:"s\xFCper z\u0131plama yap",engel:"engeli de\u011Fmeden ge\xE7"};function Id(i){var e=Rd[i-1];return{tur:e[0],n:e[1],yazi:e[1]+" "+Cd[e[0]]}}var ic={5:{ad:"Hurda Robot",tur:"robot",can:12,ara:4.2,hiz:230},10:{ad:"Koca Kamyon",tur:"kamyon",can:16,ara:3.6,hiz:270},15:{ad:"Teneke Ejder",tur:"ejder",can:20,ara:3.1,hiz:310},20:{ad:"Robotlar Kral\u0131",tur:"kral",can:24,ara:2.7,hiz:340}};function Pd(i,e,t,n,r){var s=i.boss,a;if(!s)return;function o(x){s.can<=0||(s.sure>90&&(x*=2),s.can=Math.max(0,s.can-x),s.vurT=1,s.durgun=0,s.ok=-1,r("bossVur",{kalan:s.can}),s.can<=0&&(s.lastik.length=s.top.length=0,r("bossBitti",{})))}if(s.vur=o,s.vurT=Math.max(0,s.vurT-n*1.4),s.bekle=Math.max(0,s.bekle-n),s.can<=0){s.yikT=Math.min(3,s.yikT+n);return}if(!s.acik)if(e.x>s.basla)s.acik=!0,r("bossGeldi",{});else return;if(s.sure+=n,s.durgun+=n,s.dugme.forEach(function(x){!x.hazir&&(x.t=(x.t||0)+n)>3&&(x.hazir=!0,x.t=0)}),s.sek>0&&(s.sek-=n,e.x<s.x-660?s.sek=0:e.yerde&&(e.vx+=(-420-e.vx)*Math.min(1,n*6))),s.durgun>5){var c=-1;s.dugme.forEach(function(x,m){x.hazir&&(c<0||Math.abs(x.x-e.x)<Math.abs(s.dugme[c].x-e.x))&&(c=m)}),(s.ok<0||!s.dugme[s.ok].hazir)&&(s.ok=c),s.soz-=n,s.soz<=0&&s.ok>=0&&(s.soz=7,r("bossIpucu",{geri:s.dugme[s.ok].x<e.x}))}else s.soz=0;if(e.x>s.x-185){var l=e.vx;e.x=s.x-185,l>0&&(e.vx=-Math.max(140,l*.55),s.sek=2.6,s.bekle<=0&&l>60&&(s.bekle=.6,Dr(t)&&l>t.hiz*.4?o(2):r("tampon",{})))}for(a=0;a<s.dugme.length;a++){var h=s.dugme[a];h.hazir&&e.yerde&&Math.abs(e.x-h.x)<60&&(s.dugme.forEach(function(x){x===h?(x.hazir=!1,x.t=0):x.hazir=!0}),s.ok=-1,s.top.push({x0:h.x,t:0}),r("dugme",{x:h.x}))}for(a=s.top.length-1;a>=0;a--)if(s.top[a].t+=n/.9,s.top[a].t>=1&&(s.top.splice(a,1),o(2),s.can<=0))return;for(s.sayac-=n,s.sayac<=0&&s.lastik.length<4&&(s.sayac=s.ara,s.lastik.push({x:s.x-150,e:e.x}),r("lastikGel",{})),a=s.lastik.length-1;a>=0;a--){var d=s.lastik[a],p=d.x-d.e;d.x-=s.hiz*n;var g=e.y-t.teker-sn.default.zemin(i,e.x);!d.dev&&Math.abs(d.x-e.x)<Zt+34&&g<58?(d.dev=1,e.vx*=Dr(t)?.7:.4,r("boing",{x:d.x})):!d.dev&&!d.gec&&p>0&&d.x-e.x<=0&&(d.gec=1,s.atla++<10&&r("engel",{x:d.x})),d.e=e.x,d.dev&&(d.dt=(d.dt||0)+n),(d.x<s.basla-500||d.dt>1.2)&&s.lastik.splice(a,1)}}var Dd=235,Ld=1.9;function Vh(i,e){return Dd*Math.abs(Math.sin(Math.PI*((i.sure||0)/Ld+e.faz)))}function Nd(i,e,t,n,r){if(i.engeller){var s=e.engX===void 0?e.x:e.engX;e.engX=e.x,i.sure=(i.sure||0)+n;for(var a=0;a<i.engeller.length;a++){var o=i.engeller[a],c=e.y-t.teker-sn.default.zemin(i,e.x),l=Math.abs(e.x-o.x),h=!1;if(o.bek=Math.max(0,(o.bek||0)-n),o.tur==="kutuk"){if(o.dev)continue;h=l<Zt+52&&c<52}else{var d=Vh(i,o);h=!o.bek&&l<Zt+24&&d<c+92&&d+78>c}h?(o.degdi=1,o.bek=1.2,o.tur==="kutuk"&&(o.dev=e.vx<0?-1:1),e.vx*=Dr(t)?.75:.5,r("boing",{x:o.x})):!o.degdi&&!o.gecti&&s<o.x+110&&e.x>=o.x+110&&(o.gecti=1,r("engel",{x:o.x}))}}}function Ud(i,e){for(var t=0;t<(i.camur||[]).length;t++)if(e>i.camur[t][0]&&e<i.camur[t][1])return!0;return!1}function Fd(i){return i.altinFiyat||i.fiyat}var Cs=[{id:"teker",ad:"Dev teker",im:"\u{1F6DE}",fiyat:60,not:"Araba y\xFCkselir"},{id:"yay",ad:"Y\xFCksek s\xFCspansiyon",im:"\u{1F300}",fiyat:40,not:"Daha y\xFCkse\u011Fe z\u0131plar"},{id:"motor",ad:"G\xFC\xE7l\xFC motor",im:"\u{1F525}",fiyat:50,not:"Daha h\u0131zl\u0131 gider"},{id:"demir",ad:"Koruma demiri",im:"\u{1F6E1}\uFE0F",fiyat:50,not:"\xD6n\xFC sapasa\u011Flam olur"}];function Wh(i,e,t){return!!(i.parca&&i.parca[e]&&i.parca[e][t])}function Xh(i,e,t){return Wh(i,e,t)&&!(i.cikan&&i.cikan[e]&&i.cikan[e][t])}function Bd(i,e){if(i.tur!=="araba")return i;var t={},n=0;return Cs.forEach(function(r){t[r.id]=Xh(e,i.id,r.id),t[r.id]&&n++}),n?Object.assign({},i,{parca:t,ezer:n===Cs.length,gor:i.id+Cs.map(function(r){return t[r.id]?1:0}).join(""),teker:t.teker?Math.max(32,i.teker+6):i.teker,hiz:i.hiz*(t.motor?1.06:1),ivme:i.ivme*(t.motor?1.15:1),zip:t.yay?1.15:1}):i}function Dr(i){return i.tur!=="araba"||!!i.ezer}function Od(i){var e=[];return i.parca||(i.parca={},i.sahip.forEach(function(t){if(nc(t).id===t&&nc(t).tur==="araba"){var n=i.parca[t]={};Cs.forEach(function(r){n[r.id]=1}),e.push(t)}})),e}var Yh=54,fr=90;function rc(i,e){for(var t=0;t<i.siralar.length;t++){var n=i.siralar[t];if(e>n[0]-fr&&e<n[1]+fr)return Yh*Math.min(1,(e-n[0]+fr)/fr,(n[1]+fr-e)/fr)}return 0}var Rs={bekle:.7,hiz:950,g:700,omur:.95};function kd(i,e,t,n,r,s){if(t.tur==="tank"){var a,o;if(e.topT=Math.max(0,e.topT-r),e.tepme=Math.max(0,e.tepme-r*2.2),n.ates&&!n.dur&&e.topT<=0){var c=Math.cos(e.aci),l=Math.sin(e.aci),h=t.teker+34;e.topT=Rs.bekle,e.tepme=1;var d={x:e.x+125*c-h*l,y:e.y+e.tumsek+125*l+h*c,vx:Rs.hiz*c+e.vx*.8,vy:Rs.hiz*l+(e.yerde?0:e.vy*.5),t:0,px:e.x+30*c};e.mermi.push(d),s("ates",{x:d.x,y:d.y})}for(a=e.mermi.length-1;a>=0;a--){var p=e.mermi[a],g=null;p.t+=r,p.vy-=Rs.g*r;var x=p.px===void 0?p.x:p.px;p.px=void 0,p.x+=p.vx*r,p.y+=p.vy*r;var m=Math.min(x,p.x),u=Math.max(x,p.x);for(o=0;o<i.arabalar.length&&!g;o++){var f=i.arabalar[o];!f.ezik&&u>f.x-8&&m<f.x+f.w+8&&p.y<sn.default.zemin(i,f.x+f.w/2)+f.h+46&&(f.ezik=!0,f.t=0,g=1,s("vurus",{x:f.x+f.w/2}))}for(o=0;o<i.hedefler.length&&!g;o++){var _=i.hedefler[o];!_.dev&&u>_.x-42&&m<_.x+42&&p.y<sn.default.zemin(i,_.x)+_.h+14&&(_.dev=1,g=1,s("hedef",{x:_.x,tur:_.tur}))}for(o=0;o<i.engeller.length&&!g;o++){var S=i.engeller[o];S.tur==="kutuk"&&!S.dev&&u>S.x-45&&m<S.x+45&&p.y<sn.default.zemin(i,S.x)+74&&(S.dev=1,S.degdi=1,g=1,s("hedef",{x:S.x,tur:"varil"}))}!g&&i.boss&&i.boss.acik&&i.boss.can>0&&u>i.boss.x-105&&(g=1,i.boss.vur(1),s("bos",{x:i.boss.x-90})),!g&&p.y<=sn.default.zemin(i,p.x)&&(g=1,s("bos",{x:p.x})),(g||p.t>Rs.omur)&&e.mermi.splice(a,1)}for(o=0;o<i.hedefler.length;o++){var y=i.hedefler[o];!y.dev&&Math.abs(e.x-y.x)<Zt+62&&e.y-sn.default.zemin(i,y.x)<t.teker+y.h&&(y.dev=e.vx<0?-1:1,s("carp",{x:y.x,tur:y.tur}))}}}function tc(i){return Math.atan2(Math.sin(i),Math.cos(i))}function qh(i){return Object.assign(sn.default.kamyonYeni(i),{nitro:1,nitroAcik:!1,nitroBos:!1,fir:0,firDon:!1,firSay:0,superz:!1,kegim:0,mermi:[],topT:0,tepme:0,eskiX:120})}function zd(i){return i.altinlar.filter(function(e){return!e.alindi}).length}function Zh(i,e,t,n,r,s){var a=t.teker,o=s||function(){},c=i.yer||1e3;function l(we){return sn.default.zemin(i,we)}function h(we){return Math.atan2(l(we+Zt)-l(we-Zt),2*Zt)}if(kd(i,e,t,n,r,o),Nd(i,e,t,r,o),Pd(i,e,t,r,o),e.firDon&&(e.fir+=2*Math.PI/bd*r,e.fir>=2*Math.PI&&(e.yerde||e.firSay++,n.firil&&!e.yerde?e.fir-=2*Math.PI:(e.fir=0,e.firDon=!1))),e.devrik>0){e.nitroAcik=!1,e.devrik-=r;var d=h(e.x);e.aci+=(d-e.aci)*Math.min(1,r*4),e.vx*=1-r*1.5,e.x=Math.max(60,e.x+e.vx*r),e.y=(l(e.x-Zt)+l(e.x+Zt))/2+a,e.devrik<=0&&(e.aci=d,e.yerde=!0,e.vy=0);return}n.nitro||(e.nitroBos=!1);var p=!!n.nitro&&!n.dur&&!e.nitroBos&&(e.nitroAcik?e.nitro>0:e.nitro>=Ii.enAz);p&&!e.nitroAcik&&o("nitro",{}),e.nitroAcik&&!p&&n.nitro&&(e.nitroBos=!0),e.nitroAcik=p,e.nitro=Math.max(0,Math.min(1,e.nitro+(p?-Ii.harca:Ii.dol)*r));var g=t.hiz*(p?Ii.hiz:1),x=t.ivme*(p?Ii.ivme:1),m=e.yerde&&!p&&t.tur!=="tank"&&Ud(i,e.x),u=n.gaz||p&&!n.fren;m&&(g*=Dr(t)?.75:.6);function f(){var we=Math.abs(e.vx)-g;we>0&&(e.vx-=Math.sign(e.vx)*Math.min(we,(600+x)*r))}if(e.yerde){var _=h(e.x);if(n.gosteri&&!e.ziplaKilit&&!n.dur){e.ziplaKilit=!0,e.elle=!0,e.yerde=!1,e.superz=p&&e.nitro>=Ii.zipla,e.superz&&(e.nitro-=Ii.zipla),e.vy=Math.min(kh,e.superz?Math.max(Gh,e.vy+Gh*.4):Math.max(zh,e.vy+zh*.6)*(t.zip||1)),e.havaT=0,e.donus=0,e.av=0,e.firSay=0,e.x=Math.max(60,e.x+e.vx*r),e.y=Math.max(e.y,(l(e.x-Zt)+l(e.x+Zt))/2+a)+2,o("zipla",{superz:e.superz});return}for(var S=0;S<(i.yaylar||[]).length;S++){var y=i.yaylar[S];if(e.x>=y&&e.x<y+90&&Math.abs(e.vx)>80){e.yerde=!1,e.elle=!1,e.superz=!1,e.vy=620,e.havaT=0,e.donus=0,e.av=0,e.firSay=0,e.y+=2,e.x+=e.vx*r,o("yay",{x:y,i:S});return}}n.gosteri||(e.ziplaKilit=!1),n.dur?e.vx-=Math.sign(e.vx)*Math.min(Math.abs(e.vx),900*r):u?e.vx+=(e.vx<0?1100:x)*r:n.fren?e.vx-=(e.vx>0?1100:x)*r:e.vx-=Math.sign(e.vx)*Math.min(Math.abs(e.vx),140*r),e.vx-=c*Math.sin(_)*.33*r,f();var E=e.y;e.x+=e.vx*r,e.x<60&&(e.x=60,e.vx=0);var w=(l(e.x-Zt)+l(e.x+Zt))/2+a,v=(w-E)/r;v<e.vy-c*r*1.05&&e.vy>40?(e.yerde=!1,e.elle=!1,e.superz=!1,e.vy=Math.min(e.vy,kh)-c*r,e.y=Math.max(w,E+e.vy*r),e.havaT=0,e.donus=0,e.av=0,e.firSay=0):(e.vy=v,e.y=w,e.aci+=(h(e.x)-e.aci)*Math.min(1,r*12))}else{if(e.havaT+=r,p&&(e.vx+=(n.fren&&!n.gaz&&!n.gosteri?-1:1)*t.ivme*.7*r),f(),e.vy-=c*r,e.x+=e.vx*r,e.y+=e.vy*r,e.x<60&&(e.x=60,e.vx=0),n.gosteri&&e.havaT>.08)e.av+=(n.fren?-1:1)*t.donus*r*4;else{var A=tc(-e.aci-.15);e.av+=(A*3.2-e.av)*Math.min(1,r*4)}e.av=Math.max(-t.donus,Math.min(t.donus,e.av)),e.aci+=e.av*r,e.donus+=e.av*r,n.firil&&!e.firDon&&!e.firKilit&&e.havaT>.05&&(e.firDon=!0,e.fir=0,e.firKilit=!0);var D=(l(e.x-Zt)+l(e.x+Zt))/2+a;if(e.y<=D){var R=tc(e.aci-h(e.x)),L=Math.floor((Math.abs(e.donus)+.9)/(2*Math.PI)),B=e.firSay+(e.firDon&&e.fir>Math.PI?1:0),Q={takla:L,on:e.donus<0,firil:B,superz:e.superz,hava:e.elle?0:e.havaT,temiz:Math.abs(R)<.35};e.yayV=Math.min(260,-e.vy*.35),e.y=D,e.yerde=!0,e.vy=0,e.firSay=0,e.superz=!1,Math.abs(R)<1.05?(e.aci-=R*.5,o("inis",Q)):(e.devrik=.9,e.vx*=.6,o("devrildi",Q)),e.aci=tc(e.aci),e.donus=0,e.av=0}}n.firil||(e.firKilit=!1),e.yayV+=(-e.yay*90-e.yayV*9)*r,e.yay+=e.yayV*r;var I=Dr(t),Y=e.yerde?0:Math.max(0,e.y-a-(l(e.x-Zt)+l(e.x+Zt))/2),Z=0,z=0,oe;if(I?oe=Math.max(sn.default.arabaYuk(i,e.x-Zt),sn.default.arabaYuk(i,e.x+Zt)):(Z=rc(i,e.x-Zt),z=rc(i,e.x+Zt),oe=Math.max(0,(Z+z)/2-Y)),e.tumsek+=(oe-e.tumsek)*Math.min(1,r*18),e.kegim+=((e.yerde?Math.atan2(z-Z,2*Zt):0)-e.kegim)*Math.min(1,r*16),t.tur==="araba")for(var H=0;H<(i.isaret||[]).length;H++){var ie=i.isaret[H];ie.tur==="duz"&&!ie.gecti&&e.eskiX<ie.x&&e.x>=ie.x&&e.vx>t.hiz*.93&&(ie.gecti=1,o("surat",{x:ie.x}))}for(var ue=0;ue<i.arabalar.length;ue++){var _e=i.arabalar[ue],Pe=_e.x+_e.w/2;if(!I){!_e.gecti&&(e.eskiX-Pe)*(e.x-Pe)<=0&&e.eskiX!==e.x&&Y>Yh*.6&&(_e.gecti=!0,o("atla",{araba:_e}));continue}!_e.ezik&&e.x+Zt+a*.6>_e.x+6&&e.x-Zt<_e.x+_e.w&&e.y-l(_e.x+_e.w/2)<a+_e.h+20&&(_e.ezik=!0,_e.t=0,o("ezme",{araba:_e})),_e.ezik&&_e.t<1&&(_e.t=Math.min(1,_e.t+r*2.2))}for(var ae=0;ae<i.altinlar.length;ae++){var Te=i.altinlar[ae];if(!Te.alindi){var Be=Te.x-e.x,je=Te.y-(e.y+20);Be*Be+je*je<Oh*Oh*(i.yer?1.5:1)&&(Te.alindi=!0,e.nitro=Math.min(1,e.nitro+Ii.altin),o("altin",{altin:Te}))}}e.eskiX=e.x}var Gd=["r a z b a t r a d a","r z a c a b t n a z d a","z r a w b a e s d a t c a","r a n a y w c z a d t a y s b a","z a b w a s c a d a n t a r a","r a d z e a n w y a b s a d t c a","z c a d m a w s a n b a t e d a z a","r a n w e a d s m a c b a z d y a n a","z a d c y a s w n a e d b a t s a d a","r a d n e a w s a m d c a z b a y n t a d a","r h a d y a e n w a b h s a m d a t c a","z e c a h d a y s w a n m b a e t d a z a","r a e h n a w d y a e h s a c m b a d a n a","z y a d e a c h s w a n y a m d b e a t s a","r a h d n e a w y s a d m c a h z b a e a","e r a y d h a n w e a s m b h a d y a t c e a","z h c a e d a y w s a h n m b a e d t a y z a","r e a h n y a w d m a e s h a c b y a d e n a","z a h d e c y a s h w n a e m d b a h y t s a d a","r e a h d y n a e w s h a m d c a y z e b a h n a"];function Hd(i){i=Math.max(1,Math.min(Hh,i));var e=sn.default.rng(4211+i*6007),t=400,n=0,r=[[-400,0],[0,0],[400,0]],s=[],a=[],o=[],c=[],l=[{x:525,tur:"tahta",h:112}],h=[],d=[],p=[],g=null,x=Ba[(i-1)%Ba.length].yer;function m(z,oe){t+=z,n+=oe,r.push([t,n])}function u(z,oe){z-l[l.length-1].x<150||l.push({x:z,tur:oe,h:oe==="varil"?92:112})}function f(z,oe){c.push([z,z+oe*86-6]);for(var H=0;H<oe;H++)s.push({x:z+H*86,w:80,h:34,ezik:!1,t:0,renk:Math.floor(e()*6)})}function _(z,oe,H,ie,ue,_e){m(_e==="nitro"?420:240,0),m(z,oe),o.push({tur:_e,x:t}),m(30,-10),m(H,-oe+ie*.2),m(ue,-ie),m(120,0)}var S={r:function(){_(150,75+e()*30,70,70+e()*25,300,"rampa")},b:function(){_(210,145+e()*30,70,130+e()*40,460,"rampa")},n:function(){_(230,160+e()*20,80,150+e()*40,640,"nitro")},d:function(){var z=235+e()*35;m(320,0),m(320,z),o.push({tur:"rampa",x:t}),m(30,-10),m(110,-z+70),f(t+20,4),m(374,0),m(560,-190-e()*40),m(160,0)},c:function(){_(170,95,60,40,200,"rampa"),_(190,125+e()*20,70,120,420,"rampa")},t:function(){for(var z=0;z<3;z++){var oe=45+e()*60;m(180+e()*70,oe),m(180+e()*70,-oe)}m(100,0)},w:function(){for(var z=0;z<5;z++)m(130,34),m(130,-34);m(80,0)},a:function(){var z=3+Math.floor(e()*3);m(100,0),f(t+20,z),m(z*86+80,0),u(t+70,z%2?"varil":"tahta")},z:function(){m(200,0),o.push({tur:"duz",x:t}),u(t-70,"varil"),m(440,0)},s:function(){m(380,0),o.push({tur:"super",x:t}),u(t+880,"varil"),u(t+1070,"tahta"),m(1150,0)},e:function(){h.push({tur:"kutuk",x:t+420}),m(860,0)},y:function(){m(380,0),o.push({tur:"yay",x:t}),d.push(t),m(1150,0)},m:function(){m(140,0),p.push([t,t+440]),m(900,0)},h:function(){h.push({tur:"top",x:t+430,faz:h.length*.37%1}),m(860,0)}};if(Gd[i-1].split(" ").forEach(function(z){S[z](),n>260&&m(420,-170),n<-260&&m(520,170)}),m(300,0),ic[i]){var y=ic[i],E=t;m(2500,0),g={ad:y.ad,tur:y.tur,can:y.can,tamCan:y.can,ara:y.ara,hiz:y.hiz,basla:E+350,x:E+1800,sayac:2.5,sure:0,durgun:0,ok:-1,soz:0,sek:0,bekle:0,vurT:0,yikT:0,atla:0,acik:!1,lastik:[],top:[],dugme:[{x:E+780,hazir:!0},{x:E+1240,hazir:!0}]}}var w=t;m(1400,0);var v={no:i,pts:r,bitis:w,arabalar:s,altinlar:a,isaret:o,siralar:c,hedefler:l,engeller:h,yaylar:d,camur:p,boss:g,yer:x,tema:(i-1)%Ba.length,muzik:1e3+i*31},A={hiz:520,ivme:620,donus:7,teker:31},D=qh(A),R=[],L=0,B=1/120,Q={pts:r,arabalar:[],altinlar:[],siralar:[],hedefler:[],yaylar:d,yer:x};D.y=sn.default.zemin(v,D.x)+A.teker;for(var I=0;I<14400&&D.x<w;I++){for(;L<o.length&&o[L].x<D.x-40;)L++;var Y=o[L],Z={gaz:!0,nitro:!1,gosteri:!1};Y&&Y.tur==="nitro"&&(Z.nitro=Y.x-D.x<620),Y&&Y.tur==="super"&&(Z.nitro=Y.x-D.x<60,Z.gosteri=D.x>=Y.x),D.nitro=Math.max(D.nitro,.6),Zh(Q,D,A,Z,B),R.push([D.x,D.y+20,D.yerde,D.vx])}return o.forEach(function(z){if(z.tur==="duz"){for(var oe=0;oe<6;oe++)a.push({x:z.x+oe*75,y:sn.default.zemin(v,z.x+oe*75)+52,alindi:!1});return}for(var H=0;H<R.length&&(R[H][0]<z.x-70||R[H][2]);)H++;if(!(H>=R.length||R[H][0]>z.x+140)){for(var ie=H;ie<R.length&&!R[ie][2];)ie++;var ue=z.tur==="super"?5:Math.max(4,Math.min(8,Math.round((ie-H)*B*6))),_e=z.tur==="super"?.25:.12,Pe=z.tur==="super"?.75:.7;z.v=R[H][3];for(var ae=0;ae<ue;ae++){var Te=R[H+Math.floor((ie-H)*(_e+(Pe-_e)*ae/(ue-1)))];a.push({x:Te[0],y:Te[1],alindi:!1})}}}),v}function Vd(i,e){var t=sn.default.birlestir(i,e);return t.tam=Object.assign({},i&&i.tam,e&&e.tam),(i&&i.parca||e&&e.parca)&&(t.parca={},[i,e].forEach(function(n){if(n&&n.parca)for(var r in n.parca)t.parca[r]=Object.assign({},t.parca[r],n.parca[r])})),t.gorev=Object.assign({},i&&i.gorev,e&&e.gorev),t.kupa=Object.assign({},i&&i.kupa,e&&e.kupa),t.surum=Math.max(i&&i.surum||0,e&&e.surum||0),t.cikan=i&&i.cikan||e&&e.cikan||{},t}var ct=Object.assign({},sn.default,{ODUL:Ed,ARACLAR:Td,TEMALAR:Ba,YENI:wd,gorev:Id,BOSSLAR:ic,topY:Vh,HAZIR:Ad,BOLUM_SAYISI:Hh,NITRO:Ii,arac:nc,kamyonYeni:qh,adim:Zh,bolumUret:Hd,birlestir:Vd,PARCA:Cs,fiyat:Fd,donat:Bd,ezebilir:Dr,parcaVar:Wh,parcaTakili:Xh,eskiyeHediye:Od,kopruYuk:rc,KOPRU_EGIM:fr,altinEksik:zd});var Cu=0,Vc=1,Iu=2;var Mr=1,Pu=2,xs=3,sr=0,En=1,ti=2,Sr=0,_s=1,Wc=2,Xc=3,Yc=4,Du=5;var br=100,Lu=101,Nu=102,Uu=103,Fu=104,Bu=200,Ou=201,ku=202,zu=203,qc=204,Zc=205,Gu=206,Hu=207,Vu=208,Wu=209,Xu=210,Yu=211,qu=212,Zu=213,Ku=214,fo=0,po=1,mo=2,jr=3,go=4,xo=5,_o=6,yo=7,Ko=0,Ju=1,$u=2,Ti=0,Kc=1,Jc=2,$c=3,_a=4,jc=5,Qc=6,eh=7;var th=300,Er=301,ys=302,Jo=303,$o=304,Qr=1e3,xi=1001,vo=1002,xn=1003,ju=1004;var ya=1005;var Un=1006,jo=1007;var Gi=1008;var On=1009,nh=1010,ih=1011,vs=1012,Qo=1013,fi=1014,ni=1015,di=1016,el=1017,tl=1018,Tr=1020,rh=35902,sh=35899,ah=1021,oh=1022,pi=1023,Oi=1026,Hi=1027,nl=1028,il=1029,ar=1030,rl=1031;var sl=1033,va=33776,Ma=33777,Sa=33778,ba=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,Ea=37490,ml=37491,gl=37808,xl=37809,_l=37810,yl=37811,vl=37812,Ml=37813,Sl=37814,bl=37815,El=37816,Tl=37817,Al=37818,wl=37819,Rl=37820,Cl=37821,Il=36492,Pl=36494,Dl=36495,Ll=36283,Nl=36284,Ta=36285,Ul=36286;var Vs=2300,Mo=2301,ho=2302,Pc=2303,Dc=2400,Lc=2401,Nc=2402;var Qu=3200;var Aa=0,ef=1,Vi="",Pn="srgb",Ws="srgb-linear",Xs="linear",kt="srgb";var uo=7680;var tf=519,nf=512,rf=513,sf=514,lh=515,af=516,of=517,ch=518,hh=519,uh=35044;var fh="300 es",$n=2e3,es=2001;function Wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=Ys("canvas");return i.style.display="block",i}var Kh={},ts=null;function qs(...i){let e="THREE."+i.shift();ts?ts("log",e,...i):console.log(e,...i)}function cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=cf(i);let e="THREE."+i.shift();if(ts)ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=cf(i);let e="THREE."+i.shift();if(ts)ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zs(...i){let e=i.join(" ");e in Kh||(Kh[e]=!0,ut(...i))}function hf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var uf={[fo]:fo,[mo]:_o,[go]:go,[jr]:xo,[po]:po,[_o]:mo,[yo]:yo,[xo]:jr},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,So=180/Math.PI;function or(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function Yd(i,e){return(i%e+e)%e}function ac(i,e,t){return(1-t)*i+t*e}function ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(i,e){if(e.constructor===Float32Array)return i;let t=Fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function pf(i,e){if(e.constructor===Float32Array)return i;let t=Fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _h=class _h{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_h.prototype.isVector2=!0;var Ee=_h,jn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3],p=s[a+0],g=s[a+1],x=s[a+2],m=s[a+3];if(d!==m||c!==p||l!==g||h!==x){let u=c*p+l*g+h*x+d*m;u<0&&(p=-p,g=-g,x=-x,m=-m,u=-u);let f=1-o;if(u<.9995){let _=Math.acos(u),S=Math.sin(_);f=Math.sin(f*_)/S,o=Math.sin(o*_)/S,c=c*f+p*o,l=l*f+g*o,h=h*f+x*o,d=d*f+m*o}else{c=c*f+p*o,l=l*f+g*o,h=h*f+x*o,d=d*f+m*o;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[a],p=s[a+1],g=s[a+2],x=s[a+3];return e[t]=o*x+h*d+c*g-l*p,e[t+1]=c*x+h*p+l*d-o*g,e[t+2]=l*x+h*g+o*p-c*d,e[t+3]=h*x-o*d-c*p-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),d=o(s/2),p=c(n/2),g=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=p*h*d+l*g*x,this._y=l*g*d-p*h*x,this._z=l*h*x+p*g*d,this._w=l*h*d-p*g*x;break;case"YXZ":this._x=p*h*d+l*g*x,this._y=l*g*d-p*h*x,this._z=l*h*x-p*g*d,this._w=l*h*d+p*g*x;break;case"ZXY":this._x=p*h*d-l*g*x,this._y=l*g*d+p*h*x,this._z=l*h*x+p*g*d,this._w=l*h*d-p*g*x;break;case"ZYX":this._x=p*h*d-l*g*x,this._y=l*g*d+p*h*x,this._z=l*h*x-p*g*d,this._w=l*h*d+p*g*x;break;case"YZX":this._x=p*h*d+l*g*x,this._y=l*g*d+p*h*x,this._z=l*h*x-p*g*d,this._w=l*h*d-p*g*x;break;case"XZY":this._x=p*h*d-l*g*x,this._y=l*g*d-p*h*x,this._z=l*h*x+p*g*d,this._w=l*h*d+p*g*x;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=n+o+d;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(h-c)*g,this._y=(s-l)*g,this._z=(a-r)*g}else if(n>o&&n>d){let g=2*Math.sqrt(1+n-o-d);this._w=(h-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+l)/g}else if(o>d){let g=2*Math.sqrt(1+o-n-d);this._w=(s-l)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+d-n-o);this._w=(a-r)/g,this._x=(s+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yh=class yh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=r+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;var k=yh,oc=new k,Jh=new jn,vh=class vh{constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],g=n[5],x=n[8],m=r[0],u=r[3],f=r[6],_=r[1],S=r[4],y=r[7],E=r[2],w=r[5],v=r[8];return s[0]=a*m+o*_+c*E,s[3]=a*u+o*S+c*w,s[6]=a*f+o*y+c*v,s[1]=l*m+h*_+d*E,s[4]=l*u+h*S+d*w,s[7]=l*f+h*y+d*v,s[2]=p*m+g*_+x*E,s[5]=p*u+g*S+x*w,s[8]=p*f+g*y+x*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,p=o*c-h*s,g=l*s-a*c,x=t*d+n*p+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return e[0]=d*m,e[1]=(r*l-h*n)*m,e[2]=(o*n-r*a)*m,e[3]=p*m,e[4]=(h*t-r*c)*m,e[5]=(r*s-o*t)*m,e[6]=g*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vh.prototype.isMatrix3=!0;var mt=vh,lc=new mt,$h=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===kt&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(r.r=$r(r.r),r.g=$r(r.g),r.b=$r(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vi?Xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:e,whitePoint:n,transfer:Xs,toXYZ:$h,fromXYZ:jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:$h,fromXYZ:jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var Rt=qd();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=Ys("canvas")),Lr.width=e.width,Lr.height=e.height;let r=Lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Bi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zd=0,ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(cc(r[a].image)):s.push(cc(r[a]))}else s=cc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Kd=0,hc=new k,Fn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xi,r=xi,s=Un,a=Gi,o=pi,c=On,l=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=or(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qr:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qr:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=th;Fn.DEFAULT_ANISOTROPY=1;var Mh=class Mh{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],g=c[5],x=c[9],m=c[2],u=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-m)<.01&&Math.abs(x-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+m)<.1&&Math.abs(x+u)<.1&&Math.abs(l+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(g+1)/2,E=(f+1)/2,w=(h+p)/4,v=(d+m)/4,A=(x+u)/4;return S>y&&S>E?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=w/n,s=v/n):y>E?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=w/r,s=A/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=v/s,r=A/s),this.set(n,r,s,t),this}let _=Math.sqrt((u-x)*(u-x)+(d-m)*(d-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(u-x)/_,this.y=(d-m)/_,this.z=(p-h)/_,this.w=Math.acos((l+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mh.prototype.isVector4=!0;var Kt=Mh,Eo=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Fn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Zo=class Zo{constructor(e,t,n,r,s,a,o,c,l,h,d,p,g,x,m,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,d,p,g,x,m,u)}set(e,t,n,r,s,a,o,c,l,h,d,p,g,x,m,u){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=p,f[3]=g,f[7]=x,f[11]=m,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Nr.setFromMatrixColumn(e,0).length(),s=1/Nr.setFromMatrixColumn(e,1).length(),a=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=a*h,g=a*d,x=o*h,m=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=g+x*l,t[5]=p-m*l,t[9]=-o*c,t[2]=m-p*l,t[6]=x+g*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,g=c*d,x=l*h,m=l*d;t[0]=p+m*o,t[4]=x*o-g,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=g*o-x,t[6]=m+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,g=c*d,x=l*h,m=l*d;t[0]=p-m*o,t[4]=-a*d,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*h,t[9]=m-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,g=a*d,x=o*h,m=o*d;t[0]=c*h,t[4]=x*l-g,t[8]=p*l+m,t[1]=c*d,t[5]=m*l+p,t[9]=g*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,g=a*l,x=o*c,m=o*l;t[0]=c*h,t[4]=m-p*d,t[8]=x*d+g,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=g*d+x,t[10]=p-m*d}else if(e.order==="XZY"){let p=a*c,g=a*l,x=o*c,m=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+m,t[5]=a*h,t[9]=g*d-x,t[2]=x*d-g,t[6]=o*h,t[10]=m*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,$d)}lookAt(e,t,n){let r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Xi.crossVectors(n,Hn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Xi.crossVectors(n,Hn)),Xi.normalize(),Oa.crossVectors(Hn,Xi),r[0]=Xi.x,r[4]=Oa.x,r[8]=Hn.x,r[1]=Xi.y,r[5]=Oa.y,r[9]=Hn.y,r[2]=Xi.z,r[6]=Oa.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],g=n[13],x=n[2],m=n[6],u=n[10],f=n[14],_=n[3],S=n[7],y=n[11],E=n[15],w=r[0],v=r[4],A=r[8],D=r[12],R=r[1],L=r[5],B=r[9],Q=r[13],I=r[2],Y=r[6],Z=r[10],z=r[14],oe=r[3],H=r[7],ie=r[11],ue=r[15];return s[0]=a*w+o*R+c*I+l*oe,s[4]=a*v+o*L+c*Y+l*H,s[8]=a*A+o*B+c*Z+l*ie,s[12]=a*D+o*Q+c*z+l*ue,s[1]=h*w+d*R+p*I+g*oe,s[5]=h*v+d*L+p*Y+g*H,s[9]=h*A+d*B+p*Z+g*ie,s[13]=h*D+d*Q+p*z+g*ue,s[2]=x*w+m*R+u*I+f*oe,s[6]=x*v+m*L+u*Y+f*H,s[10]=x*A+m*B+u*Z+f*ie,s[14]=x*D+m*Q+u*z+f*ue,s[3]=_*w+S*R+y*I+E*oe,s[7]=_*v+S*L+y*Y+E*H,s[11]=_*A+S*B+y*Z+E*ie,s[15]=_*D+S*Q+y*z+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],g=e[14],x=e[3],m=e[7],u=e[11],f=e[15],_=c*g-l*p,S=o*g-l*d,y=o*p-c*d,E=a*g-l*h,w=a*p-c*h,v=a*d-o*h;return t*(m*_-u*S+f*y)-n*(x*_-u*E+f*w)+r*(x*S-m*E+f*v)-s*(x*y-m*w+u*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(s*h-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],g=e[11],x=e[12],m=e[13],u=e[14],f=e[15],_=t*o-n*a,S=t*c-r*a,y=t*l-s*a,E=n*c-r*o,w=n*l-s*o,v=r*l-s*c,A=h*m-d*x,D=h*u-p*x,R=h*f-g*x,L=d*u-p*m,B=d*f-g*m,Q=p*f-g*u,I=_*Q-S*B+y*L+E*R-w*D+v*A;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/I;return e[0]=(o*Q-c*B+l*L)*Y,e[1]=(r*B-n*Q-s*L)*Y,e[2]=(m*v-u*w+f*E)*Y,e[3]=(p*w-d*v-g*E)*Y,e[4]=(c*R-a*Q-l*D)*Y,e[5]=(t*Q-r*R+s*D)*Y,e[6]=(u*y-x*v-f*S)*Y,e[7]=(h*v-p*y+g*S)*Y,e[8]=(a*B-o*R+l*A)*Y,e[9]=(n*R-t*B-s*A)*Y,e[10]=(x*w-m*y+f*_)*Y,e[11]=(d*y-h*w-g*_)*Y,e[12]=(o*D-a*L-c*A)*Y,e[13]=(t*L-n*D+r*A)*Y,e[14]=(m*S-x*E-u*_)*Y,e[15]=(h*E-d*S+p*_)*Y,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,p=s*l,g=s*h,x=s*d,m=a*h,u=a*d,f=o*d,_=c*l,S=c*h,y=c*d,E=n.x,w=n.y,v=n.z;return r[0]=(1-(m+f))*E,r[1]=(g+y)*E,r[2]=(x-S)*E,r[3]=0,r[4]=(g-y)*w,r[5]=(1-(p+f))*w,r[6]=(u+_)*w,r[7]=0,r[8]=(x+S)*v,r[9]=(u-_)*v,r[10]=(1-(p+m))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Nr.set(r[0],r[1],r[2]).length(),o=Nr.set(r[4],r[5],r[6]).length(),c=Nr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),oi.copy(this);let l=1/a,h=1/o,d=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,t.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=$n,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(n-r),p=(t+e)/(t-e),g=(n+r)/(n-r),x,m;if(c)x=s/(a-s),m=a*s/(a-s);else if(o===$n)x=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===es)x=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=$n,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-r),p=-(t+e)/(t-e),g=-(n+r)/(n-r),x,m;if(c)x=1/(a-s),m=a/(a-s);else if(o===$n)x=-2/(a-s),m=-(a+s)/(a-s);else if(o===es)x=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Zo.prototype.isMatrix4=!0;var Bt=Zo,Nr=new k,oi=new Bt,Jd=new k(0,0,0),$d=new k(1,1,1),Xi=new k,Oa=new k,Hn=new k,Qh=new Bt,eu=new jn,Qn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],p=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jd=0,tu=new k,Ur=new jn,Pi=new Bt,ka=new k,Is=new k,Qd=new k,ep=new jn,nu=new k(1,0,0),iu=new k(0,1,0),ru=new k(0,0,1),su={type:"added"},tp={type:"removed"},Fr={type:"childadded",child:null},uc={type:"childremoved",child:null},an=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Qn,n=new jn,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new mt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(ru,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Is,ka,this.up):Pi.lookAt(ka,Is,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),Ur.setFromRotationMatrix(Pi),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tp),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new k(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let m of e.hand.values()){let u=t.getJointPose(m,n),f=this._getHandJoint(l,m);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&p>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},za={h:0,s:0,l:0};function fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Rt.workingColorSpace){if(e=Yd(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=fc(a,s,e+1/3),this.g=fc(a,s,e),this.b=fc(a,s,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pn){function n(s){s!==void 0&&parseFloat(s)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let n=mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Rt.workingToColorSpace(In.copy(this),e),Math.round(Tt(In.r*255,0,255))*65536+Math.round(Tt(In.g*255,0,255))*256+Math.round(Tt(In.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(In.copy(this),t);let n=In.r,r=In.g,s=In.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Pn){Rt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,r=In.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(za);let n=ac(Yi.h,za.h,t),r=ac(Yi.s,za.s,t),s=ac(Yi.l,za.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ft;ft.NAMES=mf;var rs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ji=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new k,Di=new k,dc=new k,Li=new k,Br=new k,Or=new k,au=new k,pc=new k,mc=new k,gc=new k,xc=new Kt,_c=new Kt,yc=new Kt,Fi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){li.subVectors(r,t),Di.subVectors(n,t),dc.subVectors(e,t);let a=li.dot(li),o=li.dot(Di),c=li.dot(dc),l=Di.dot(Di),h=Di.dot(dc),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let p=1/d,g=(l*c-o*h)*p,x=(a*h-o*c)*p;return s.set(1-g-x,x,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Li.x),c.addScaledVector(a,Li.y),c.addScaledVector(o,Li.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return xc.setScalar(0),_c.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xc,s.x),a.addScaledVector(_c,s.y),a.addScaledVector(yc,s.z),a}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),Di.subVectors(e,t),li.cross(Di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),li.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Br.subVectors(r,n),Or.subVectors(s,n),pc.subVectors(e,n);let c=Br.dot(pc),l=Or.dot(pc);if(c<=0&&l<=0)return t.copy(n);mc.subVectors(e,r);let h=Br.dot(mc),d=Or.dot(mc);if(h>=0&&d<=h)return t.copy(r);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Br,a);gc.subVectors(e,s);let g=Br.dot(gc),x=Or.dot(gc);if(x>=0&&g<=x)return t.copy(s);let m=g*l-c*x;if(m<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Or,o);let u=h*x-g*d;if(u<=0&&d-h>=0&&g-x>=0)return au.subVectors(s,r),o=(d-h)/(d-h+(g-x)),t.copy(r).addScaledVector(au,o);let f=1/(u+m+p);return a=m*f,o=p*f,t.copy(n).addScaledVector(Br,a).addScaledVector(Or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(s,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Ha.subVectors(this.max,Ps),kr.subVectors(e.a,Ps),zr.subVectors(e.b,Ps),Gr.subVectors(e.c,Ps),qi.subVectors(zr,kr),Zi.subVectors(Gr,zr),dr.subVectors(kr,Gr);let t=[0,-qi.z,qi.y,0,-Zi.z,Zi.y,0,-dr.z,dr.y,qi.z,0,-qi.x,Zi.z,0,-Zi.x,dr.z,0,-dr.x,-qi.y,qi.x,0,-Zi.y,Zi.x,0,-dr.y,dr.x,0];return!vc(t,kr,zr,Gr,Ha)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,kr,zr,Gr,Ha))?!1:(Va.crossVectors(qi,Zi),t=[Va.x,Va.y,Va.z],vc(t,kr,zr,Gr,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new k,new k,new k,new k,new k,new k,new k,new k],ci=new k,Ga=new vi,kr=new k,zr=new k,Gr=new k,qi=new k,Zi=new k,dr=new k,Ps=new k,Ha=new k,Va=new k,pr=new k;function vc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){pr.fromArray(i,s);let o=r.x*Math.abs(pr.x)+r.y*Math.abs(pr.y)+r.z*Math.abs(pr.z),c=e.dot(pr),l=t.dot(pr),h=n.dot(pr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var cn=new k,Wa=new Ee,ip=0,bn=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Fl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pf(e,this.array)}};var Js=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $s=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},rp=new vi,Ds=new k,Mc=new k,Mi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ds,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(Mc)),this.expandByPoint(Ds.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sp=0,Jn=new Bt,Sc=new an,Hr=new k,Vn=new vi,Ls=new vi,gn=new k,Qt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)?$s:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Vn.min,Ls.min),Vn.expandByPoint(gn),gn.addVectors(Vn.max,Ls.max),Vn.expandByPoint(gn)):(Vn.expandByPoint(Ls.min),Vn.expandByPoint(Ls.max))}Vn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(gn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)gn.fromBufferAttribute(o,l),c&&(Hr.fromBufferAttribute(e,l),gn.add(Hr)),r=Math.max(r,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new k,c[D]=new k;let h=new k,d=new k,p=new k,g=new Ee,x=new Ee,m=new Ee,u=new k,f=new k;function _(D,R,L){l[D]=l[R]=l[L]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,R),p.fromBufferAttribute(n,L),g.fromBufferAttribute(s,D),x.fromBufferAttribute(s,R),m.fromBufferAttribute(s,L),d.sub(h),p.sub(h),x.sub(g),m.sub(g);let B=1/(x.x*m.y-m.x*x.y);isFinite(B)&&(u.copy(d).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(B),f.copy(p).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(B),o[D].add(u),o[R].add(u),o[L].add(u),c[D].add(f),c[R].add(f),c[L].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,R=S.length;D<R;++D){let L=S[D],B=L.start,Q=L.count;for(let I=B,Y=B+Q;I<Y;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new k,E=new k,w=new k,v=new k;function A(D){w.fromBufferAttribute(r,D),v.copy(w);let R=o[D];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(v,R);let B=E.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,B)}for(let D=0,R=n.count;D<R;++D)l[D]&&A(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new k,s=new k,a=new k,o=new k,c=new k,l=new k,h=new k,d=new k;if(e)for(let p=0,g=e.count;p<g;p+=3){let x=e.getX(p+0),m=e.getX(p+1),u=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,u),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,u),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z)}else for(let p=0,g=t.count;p<g;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),g=0,x=0;for(let m=0,u=c.length;m<u;m++){o.isInterleavedBufferAttribute?g=c[m]*o.data.stride+o.offset:g=c[m]*h;for(let f=0;f<h;f++)p[x++]=l[g++]}return new bn(p,h,d)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let p=l[h],g=e(p,n);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let g=l[d];h.push(g.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let p=0,g=d.length;p<g;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ou(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ou(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ou(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=or()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Nn=new k,ss=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Fl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){qs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):df(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pf(e,this.data.array)}},bc=new k,ap=new k,op=new mt,hi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bc.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||op.getNormalMatrix(e),r=this.coplanarPoint(bc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lp=0,Si=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=or(),this.name="",this.type="Material",this.blending=_s,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Zc,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},as=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vr,Ns=new k,Wr=new k,Xr=new k,Yr=new Ee,Us=new Ee,gf=new Bt,Xa=new k,Fs=new k,Ya=new k,lu=new Ee,Ec=new Ee,cu=new Ee,Qs=class extends an{constructor(e=new as){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new Qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new js(t,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new ss(n,3,0,!1)),Vr.setAttribute("uv",new ss(n,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-Xr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;qa(Xa.set(-.5,-.5,0),Xr,a,Wr,r,s),qa(Fs.set(.5,-.5,0),Xr,a,Wr,r,s),qa(Ya.set(.5,.5,0),Xr,a,Wr,r,s),lu.set(0,0),Ec.set(1,0),cu.set(1,1);let o=e.ray.intersectTriangle(Xa,Fs,Ya,!1,Ns);if(o===null&&(qa(Fs.set(-.5,.5,0),Xr,a,Wr,r,s),Ec.set(0,1),o=e.ray.intersectTriangle(Xa,Ya,Fs,!1,Ns),o===null))return;let c=e.ray.origin.distanceTo(Ns);c<e.near||c>e.far||t.push({distance:c,point:Ns.clone(),uv:Fi.getInterpolation(Ns,Xa,Fs,Ya,lu,Ec,cu,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function qa(i,e,t,n,r,s){Yr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Us.x=s*Yr.x-r*Yr.y,Us.y=r*Yr.x+s*Yr.y):Us.copy(Yr),i.copy(e),i.x+=Us.x,i.y+=Us.y,i.applyMatrix4(gf)}var Ui=new k,Tc=new k,Za=new k,Ka=new k,Ao=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tc.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Tc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Za),o=Ka.dot(this.direction),c=-Ka.dot(Za),l=Ka.lengthSq(),h=Math.abs(1-a*a),d,p,g,x;if(h>0)if(d=a*c-o,p=a*o-c,x=s*h,d>=0)if(p>=-x)if(p<=x){let m=1/h;d*=m,p*=m,g=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=s,d=Math.max(0,-(a*p+o)),g=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(a*p+o)),g=-d*d+p*(p+2*c)+l;else p<=-x?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-c),s),g=-d*d+p*(p+2*c)+l):p<=x?(d=0,p=Math.min(Math.max(-s,-c),s),g=p*(p+2*c)+l):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-c),s),g=-d*d+p*(p+2*c)+l);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),g=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Tc).addScaledVector(Za,p),g}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),r=Ui.dot(Ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,p=e.y-a.y,g=e.z-a.z,x=t.x-a.x,m=t.y-a.y,u=t.z-a.z,f=n.x-a.x,_=n.y-a.y,S=n.z-a.z,y=Math.abs(c),E=Math.abs(l),w=Math.abs(h),v,A,D,R,L,B,Q,I,Y,Z,z,oe;if(y>=E&&y>=w?(D=c,B=d,Y=x,oe=f,c>=0?(v=l,A=h,R=p,L=g,Q=m,I=u,Z=_,z=S):(v=h,A=l,R=g,L=p,Q=u,I=m,Z=S,z=_)):E>=w?(D=l,B=p,Y=m,oe=_,l>=0?(v=h,A=c,R=g,L=d,Q=u,I=x,Z=S,z=f):(v=c,A=h,R=d,L=g,Q=x,I=u,Z=f,z=S)):(D=h,B=g,Y=u,oe=S,h>=0?(v=c,A=l,R=d,L=p,Q=x,I=m,Z=f,z=_):(v=l,A=c,R=p,L=d,Q=m,I=x,Z=_,z=f)),D===0)return null;let H=v/D,ie=A/D,ue=1/D,_e=R-H*B,Pe=L-ie*B,ae=Q-H*Y,Te=I-ie*Y,Be=Z-H*oe,je=z-ie*oe,we=Be*Te-je*ae,Xe=_e*je-Pe*Be,At=ae*Pe-Te*_e;if(r){if(we<0||Xe<0||At<0)return null}else if((we<0||Xe<0||At<0)&&(we>0||Xe>0||At>0))return null;let Qe=we+Xe+At;if(Qe===0)return null;let Ve=ue*(we*B+Xe*Y+At*oe);return(Qe>0?Ve<0:Ve>0)?null:this.at(Ve/Qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xr=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hu=new Bt,mr=new Ao,Ja=new Mi,uu=new k,$a=new k,ja=new k,Qa=new k,Ac=new k,eo=new k,fu=new k,to=new k,St=class extends an{constructor(e=new Qt,t=new xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){eo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(Ac.fromBufferAttribute(d,e),a?eo.addScaledVector(Ac,h):eo.addScaledVector(Ac.sub(t),h))}t.add(eo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),mr.copy(e.ray).recast(e.near),!(Ja.containsPoint(mr.origin)===!1&&(mr.intersectSphere(Ja,uu)===null||mr.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(s).invert(),mr.copy(e.ray).applyMatrix4(hu),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,m=p.length;x<m;x++){let u=p[x],f=a[u.materialIndex],_=Math.max(u.start,g.start),S=Math.min(o.count,Math.min(u.start+u.count,g.start+g.count));for(let y=_,E=S;y<E;y+=3){let w=o.getX(y),v=o.getX(y+1),A=o.getX(y+2);r=no(this,f,e,n,l,h,d,w,v,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let x=Math.max(0,g.start),m=Math.min(o.count,g.start+g.count);for(let u=x,f=m;u<f;u+=3){let _=o.getX(u),S=o.getX(u+1),y=o.getX(u+2);r=no(this,a,e,n,l,h,d,_,S,y),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,m=p.length;x<m;x++){let u=p[x],f=a[u.materialIndex],_=Math.max(u.start,g.start),S=Math.min(c.count,Math.min(u.start+u.count,g.start+g.count));for(let y=_,E=S;y<E;y+=3){let w=y,v=y+1,A=y+2;r=no(this,f,e,n,l,h,d,w,v,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let x=Math.max(0,g.start),m=Math.min(c.count,g.start+g.count);for(let u=x,f=m;u<f;u+=3){let _=u,S=u+1,y=u+2;r=no(this,a,e,n,l,h,d,_,S,y),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}}};function cp(i,e,t,n,r,s,a,o){let c;if(e.side===En?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===sr,o),c===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(to);return l<t.near||l>t.far?null:{distance:l,point:to.clone(),object:i}}function no(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,$a),i.getVertexPosition(c,ja),i.getVertexPosition(l,Qa);let h=cp(i,e,t,n,$a,ja,Qa,fu);if(h){let d=new k;Fi.getBarycoord(fu,$a,ja,Qa,d),r&&(h.uv=Fi.getInterpolatedAttribute(r,o,c,l,d,new Ee)),s&&(h.uv1=Fi.getInterpolatedAttribute(s,o,c,l,d,new Ee)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,c,l,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new k,materialIndex:0};Fi.getNormal($a,ja,Qa,p.normal),h.face=p,h.barycoord=d}return h}var ea=class extends Fn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=xn,h=xn,d,p){super(null,a,o,c,l,h,r,s,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new Bt,du=new Bt,io=[],pu=new vi,hp=new Bt,Bs=new St,Os=new Mi,Xn=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,hp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),pu.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Os.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),e.ray.intersectsSphere(Os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qr),du.multiplyMatrices(n,qr),Bs.matrixWorld=du,Bs.raycast(e,io);for(let a=0,o=io.length;a<o;a++){let c=io[a];c.instanceId=s,c.object=this,t.push(c)}io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(r*this.count),r,this.count,nl,ni));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gr=new Mi,up=new Ee(.5,.5),ro=new k,$i=class{constructor(e=new hi,t=new hi,n=new hi,r=new hi,s=new hi,a=new hi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],d=s[5],p=s[6],g=s[7],x=s[8],m=s[9],u=s[10],f=s[11],_=s[12],S=s[13],y=s[14],E=s[15];if(r[0].setComponents(l-a,g-h,f-x,E-_).normalize(),r[1].setComponents(l+a,g+h,f+x,E+_).normalize(),r[2].setComponents(l+o,g+d,f+m,E+S).normalize(),r[3].setComponents(l-o,g-d,f-m,E-S).normalize(),n)r[4].setComponents(c,p,u,y).normalize(),r[5].setComponents(l-c,g-p,f-u,E-y).normalize();else if(r[4].setComponents(l-c,g-p,f-u,E-y).normalize(),t===$n)r[5].setComponents(l+c,g+p,f+u,E+y).normalize();else if(t===es)r[5].setComponents(c,p,u,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=up.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ro.x=r.normal.x>0?e.max.x:e.min.x,ro.y=r.normal.y>0?e.max.y:e.min.y,ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new Bt,wo=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];mu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new $i),n[r].setFromProjectionMatrix(mu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $i),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ta=class extends Fn{constructor(e=[],t=Er,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ls=class extends Fn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Fn{constructor(e,t,n=fi,r,s,a,o=xn,c=xn,l,h=Oi,d=1){if(h!==Oi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},na=class extends ki{constructor(e,t=fi,n=Er,r,s,a=xn,o=xn,c,l=Oi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_n=class i extends Qt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],p=0,g=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function x(m,u,f,_,S,y,E,w,v,A,D){let R=y/v,L=E/A,B=y/2,Q=E/2,I=w/2,Y=v+1,Z=A+1,z=0,oe=0,H=new k;for(let ie=0;ie<Z;ie++){let ue=ie*L-Q;for(let _e=0;_e<Y;_e++){let Pe=_e*R-B;H[m]=Pe*_,H[u]=ue*S,H[f]=I,l.push(H.x,H.y,H.z),H[m]=0,H[u]=0,H[f]=w>0?1:-1,h.push(H.x,H.y,H.z),d.push(_e/v),d.push(1-ie/A),z+=1}}for(let ie=0;ie<A;ie++)for(let ue=0;ue<v;ue++){let _e=p+ue+Y*ie,Pe=p+ue+Y*(ie+1),ae=p+(ue+1)+Y*(ie+1),Te=p+(ue+1)+Y*ie;c.push(_e,Pe,Te),c.push(Pe,ae,Te),oe+=6}o.addGroup(g,oe,D),g+=oe,p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ji=class i extends Qt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,p=t,g=2*d+p,x=n*2+s,m=r+1,u=new k,f=new k;for(let _=0;_<=x;_++){let S=0,y=0,E=0,w=0;if(_<=n){let D=_/n,R=D*Math.PI/2;y=-h-e*Math.cos(R),E=e*Math.sin(R),w=-e*Math.cos(R),S=D*d}else if(_<=n+s){let D=(_-n)/s;y=-h+D*t,E=e,w=0,S=d+D*p}else{let D=(_-n-s)/n,R=D*Math.PI/2;y=h+e*Math.sin(R),E=e*Math.cos(R),w=e*Math.sin(R),S=d+p+D*d}let v=Math.max(0,Math.min(1,S/g)),A=0;_===0?A=.5/r:_===x&&(A=-.5/r);for(let D=0;D<=r;D++){let R=D/r,L=R*Math.PI*2,B=Math.sin(L),Q=Math.cos(L);f.x=-E*Q,f.y=y,f.z=E*B,o.push(f.x,f.y,f.z),u.set(-E*Q,w,E*B),u.normalize(),c.push(u.x,u.y,u.z),l.push(R+A,v)}if(_>0){let D=(_-1)*m;for(let R=0;R<r;R++){let L=D+R,B=D+R+1,Q=_*m+R,I=_*m+R+1;a.push(L,B,Q),a.push(B,I,Q)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_r=class i extends Qt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new k,h=new Ee;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let g=n+d/t*r;l.x=e*Math.cos(g),l.y=e*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zi=class i extends Qt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],p=[],g=[],x=0,m=[],u=n/2,f=0;_(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(p,3)),this.setAttribute("uv",new xt(g,2));function _(){let y=new k,E=new k,w=0,v=(t-e)/n;for(let A=0;A<=s;A++){let D=[],R=A/s,L=R*(t-e)+e;for(let B=0;B<=r;B++){let Q=B/r,I=Q*c+o,Y=Math.sin(I),Z=Math.cos(I);E.x=L*Y,E.y=-R*n+u,E.z=L*Z,d.push(E.x,E.y,E.z),y.set(Y,v,Z).normalize(),p.push(y.x,y.y,y.z),g.push(Q,1-R),D.push(x++)}m.push(D)}for(let A=0;A<r;A++)for(let D=0;D<s;D++){let R=m[D][A],L=m[D+1][A],B=m[D+1][A+1],Q=m[D][A+1];(e>0||D!==0)&&(h.push(R,L,Q),w+=3),(t>0||D!==s-1)&&(h.push(L,B,Q),w+=3)}l.addGroup(f,w,0),f+=w}function S(y){let E=x,w=new Ee,v=new k,A=0,D=y===!0?e:t,R=y===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,u*R,0),p.push(0,R,0),g.push(.5,.5),x++;let L=x;for(let B=0;B<=r;B++){let I=B/r*c+o,Y=Math.cos(I),Z=Math.sin(I);v.x=D*Z,v.y=u*R,v.z=D*Y,d.push(v.x,v.y,v.z),p.push(0,R,0),w.x=Y*.5+.5,w.y=Z*.5*R+.5,g.push(w.x,w.y),x++}for(let B=0;B<r;B++){let Q=E+B,I=L+B;y===!0?h.push(I,I+1,Q):h.push(I+1,I,Q),A+=3}l.addGroup(f,A,y===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class i extends zi{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cs=class i extends Qt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),l(n),h(),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(s.slice(),3)),this.setAttribute("uv",new xt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new k,y=new k,E=new k;for(let w=0;w<t.length;w+=3)g(t[w+0],S),g(t[w+1],y),g(t[w+2],E),c(S,y,E,_)}function c(_,S,y,E){let w=E+1,v=[];for(let A=0;A<=w;A++){v[A]=[];let D=_.clone().lerp(y,A/w),R=S.clone().lerp(y,A/w),L=w-A;for(let B=0;B<=L;B++)B===0&&A===w?v[A][B]=D:v[A][B]=D.clone().lerp(R,B/L)}for(let A=0;A<w;A++)for(let D=0;D<2*(w-A)-1;D++){let R=Math.floor(D/2);D%2===0?(p(v[A][R+1]),p(v[A+1][R]),p(v[A][R])):(p(v[A][R+1]),p(v[A+1][R+1]),p(v[A+1][R]))}}function l(_){let S=new k;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(_),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function h(){let _=new k;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];let y=u(_)/2/Math.PI+.5,E=f(_)/Math.PI+.5;a.push(y,1-E)}x(),d()}function d(){for(let _=0;_<a.length;_+=6){let S=a[_+0],y=a[_+2],E=a[_+4],w=Math.max(S,y,E),v=Math.min(S,y,E);w>.9&&v<.1&&(S<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function p(_){s.push(_.x,_.y,_.z)}function g(_,S){let y=_*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function x(){let _=new k,S=new k,y=new k,E=new k,w=new Ee,v=new Ee,A=new Ee;for(let D=0,R=0;D<s.length;D+=9,R+=6){_.set(s[D+0],s[D+1],s[D+2]),S.set(s[D+3],s[D+4],s[D+5]),y.set(s[D+6],s[D+7],s[D+8]),w.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),A.set(a[R+4],a[R+5]),E.copy(_).add(S).add(y).divideScalar(3);let L=u(E);m(w,R+0,_,L),m(v,R+2,S,L),m(A,R+4,y,L)}}function m(_,S,y,E){E<0&&_.x===1&&(a[S]=_.x-1),y.x===0&&y.z===0&&(a[S]=E/2/Math.PI+.5)}function u(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},yr=class i extends cs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let h=n[r],p=n[r+1]-h,g=(a-h)/p;return(r+g)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new Ee:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,r=[],s=[],a=[],o=new k,c=new Bt;for(let g=0;g<=e;g++){let x=g/e;r[g]=this.getTangentAt(x,new k)}s[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(r[g-1],r[g]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Tt(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(c.makeRotationAxis(o,x))}a[g].crossVectors(r[g],s[g])}if(t===!0){let g=Math.acos(Tt(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(g=-g);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],g*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hs=class extends Yn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ee){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,g=l-this.aY;c=p*h-g*d+this.aX,l=p*d+g*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ro=class extends hs{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let p=(a-s)/l-(o-s)/(l+h)+(o-a)/h,g=(o-a)/h-(c-a)/(h+d)+(c-o)/d;p*=h,g*=h,r(a,o,p,g)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var gu=new k,xu=new k,wc=new dh,Rc=new dh,Cc=new dh,Co=class extends Yn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(xu.subVectors(r[0],r[1]).add(r[0]),l=xu);let d=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(gu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=gu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),g),m=Math.pow(d.distanceToSquared(p),g),u=Math.pow(p.distanceToSquared(h),g);m<1e-4&&(m=1),x<1e-4&&(x=m),u<1e-4&&(u=m),wc.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,x,m,u),Rc.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,x,m,u),Cc.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,x,m,u)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Rc.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Cc.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(wc.calc(c),Rc.calc(c),Cc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _u(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function fp(i,e){let t=1-i;return t*t*e}function dp(i,e){return 2*(1-i)*i*e}function pp(i,e){return i*i*e}function Gs(i,e,t,n){return fp(i,e)+dp(i,t)+pp(i,n)}function mp(i,e){let t=1-i;return t*t*t*e}function gp(i,e){let t=1-i;return 3*t*t*i*e}function xp(i,e){return 3*(1-i)*i*i*e}function _p(i,e){return i*i*i*e}function Hs(i,e,t,n,r){return mp(i,e)+gp(i,t)+xp(i,n)+_p(i,r)}var ra=class extends Yn{constructor(e=new Ee,t=new Ee,n=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Hs(e,r.x,s.x,a.x,o.x),Hs(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends Yn{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Hs(e,r.x,s.x,a.x,o.x),Hs(e,r.y,s.y,a.y,o.y),Hs(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends Yn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Yn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Yn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Gs(e,r.x,s.x,a.x),Gs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Yn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Gs(e,r.x,s.x,a.x),Gs(e,r.y,s.y,a.y),Gs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(_u(o,c.x,l.x,h.x,d.x),_u(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:Co,CubicBezierCurve:ra,CubicBezierCurve3:Io,EllipseCurve:hs,LineCurve:sa,LineCurve3:Po,QuadraticBezierCurve:aa,QuadraticBezierCurve3:Do,SplineCurve:oa}),Lo=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Uc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Qi=class extends Lo{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sa(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new aa(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new ra(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r),new Ee(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new oa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new hs(e,t,n,r,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ei=class extends Qi{constructor(e){super(e),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Qi().fromJSON(r))}return this}};function yp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=xf(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=Ep(i,e,s,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let p=t;p<r;p+=t){let g=i[p],x=i[p+1];g<o&&(o=g),x<c&&(c=x),g>h&&(h=g),x>d&&(d=x)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return la(s,a,t,o,c,l,0),a}function xf(i,e,t,n,r){let s;if(r===Up(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=yu(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=yu(a/n|0,i[a],i[a+1],s);return s&&us(s,s.next)&&(ha(s),s=s.next),s}function vr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(us(t,t.next)||$t(t.prev,t,t.next)===0)){if(ha(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function la(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Cp(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Mp(i,n,r,s):vp(i)){e.push(c.i,i.i,l.i),ha(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Sp(vr(i),e),la(i,e,t,n,r,s,2)):a===2&&bp(i,e,t,n,r,s):la(vr(i),e,t,n,r,s,1);break}}}function vp(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,s,a),d=Math.min(o,c,l),p=Math.max(r,s,a),g=Math.max(o,c,l),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=p&&x.y>=d&&x.y<=g&&ks(r,o,s,c,a,l,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Mp(i,e,t,n){let r=i.prev,s=i,a=i.next;if($t(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,d=s.y,p=a.y,g=Math.min(o,c,l),x=Math.min(h,d,p),m=Math.max(o,c,l),u=Math.max(h,d,p),f=Fc(g,x,e,t,n),_=Fc(m,u,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=f&&y&&y.z<=_;){if(S.x>=g&&S.x<=m&&S.y>=x&&S.y<=u&&S!==r&&S!==a&&ks(o,h,c,d,l,p,S.x,S.y)&&$t(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=g&&y.x<=m&&y.y>=x&&y.y<=u&&y!==r&&y!==a&&ks(o,h,c,d,l,p,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=f;){if(S.x>=g&&S.x<=m&&S.y>=x&&S.y<=u&&S!==r&&S!==a&&ks(o,h,c,d,l,p,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=g&&y.x<=m&&y.y>=x&&y.y<=u&&y!==r&&y!==a&&ks(o,h,c,d,l,p,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!us(n,r)&&yf(n,t,t.next,r)&&ca(n,r)&&ca(r,n)&&(e.push(n.i,t.i,r.i),ha(t),ha(t.next),t=i=r),t=t.next}while(t!==i);return vr(t)}function bp(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dp(a,o)){let c=vf(a,o);a=vr(a,a.next),c=vr(c,c.next),la(a,e,t,n,r,s,0),la(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Ep(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=xf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Pp(l))}r.sort(Tp);for(let s=0;s<r.length;s++)t=Ap(r[s],t);return t}function Tp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Ap(i,e){let t=wp(i,e);if(!t)return e;let n=vf(t,i);return vr(n,n.next),vr(t,t.next)}function wp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(us(i,t))return t;do{if(us(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&_f(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);ca(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Rp(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Rp(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Cp(i,e,t,n){let r=i;do r.z===0&&(r.z=Fc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ip(r)}function Ip(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Fc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Pp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _f(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ks(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&_f(i,e,t,n,r,s,a,o)}function Dp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Lp(i,e)&&(ca(i,e)&&ca(e,i)&&Np(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||us(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function us(i,e){return i.x===e.x&&i.y===e.y}function yf(i,e,t,n){let r=ao($t(i,e,t)),s=ao($t(i,e,n)),a=ao($t(t,n,i)),o=ao($t(t,n,e));return!!(r!==s&&a!==o||r===0&&so(i,t,e)||s===0&&so(i,n,e)||a===0&&so(t,i,n)||o===0&&so(t,e,n))}function so(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ao(i){return i>0?1:i<0?-1:0}function Lp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ca(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Np(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vf(i,e){let t=Bc(i.i,i.x,i.y),n=Bc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function yu(i,e,t,n){let r=Bc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Up(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Oc=class{static triangulate(e,t,n=2){return yp(e,t,n)}},_i=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];vu(e),Mu(n,e);let a=e.length;t.forEach(vu);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Mu(n,t[c]);let o=Oc.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function vu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var er=class i extends Qt{constructor(e=new ei([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new xt(r,3)),this.setAttribute("uv",new xt(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Fp,S,y=!1,E,w,v,A;if(f){S=f.getSpacedPoints(h),y=!0,p=!1;let pe=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(h,pe),w=new k,v=new k,A=new k}p||(u=0,g=0,x=0,m=0);let D=o.extractPoints(l),R=D.shape,L=D.holes;if(!_i.isClockWise(R)){R=R.reverse();for(let pe=0,Re=L.length;pe<Re;pe++){let ge=L[pe];_i.isClockWise(ge)&&(L[pe]=ge.reverse())}}function Q(pe){let ge=10000000000000001e-36,Ae=pe[0];for(let fe=1;fe<=pe.length;fe++){let nt=fe%pe.length,Fe=pe[nt],rt=Fe.x-Ae.x,ye=Fe.y-Ae.y,_t=rt*rt+ye*ye,O=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ae.x),Math.abs(Ae.y)),Wt=ge*O*O;if(_t<=Wt){pe.splice(nt,1),fe--;continue}Ae=Fe}}Q(R),L.forEach(Q);let I=L.length,Y=R;for(let pe=0;pe<I;pe++){let Re=L[pe];R=R.concat(Re)}function Z(pe,Re,ge){return Re||dt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Re,ge)}let z=R.length;function oe(pe,Re,ge){let Ae,fe,nt,Fe=pe.x-Re.x,rt=pe.y-Re.y,ye=ge.x-pe.x,_t=ge.y-pe.y,O=Fe*Fe+rt*rt,Wt=Fe*_t-rt*ye;if(Math.abs(Wt)>Number.EPSILON){let gt=Math.sqrt(O),Ut=Math.sqrt(ye*ye+_t*_t),Ce=Re.x-rt/gt,yt=Re.y+Fe/gt,W=ge.x-_t/Ut,V=ge.y+ye/Ut,b=((W-Ce)*_t-(V-yt)*ye)/(Fe*_t-rt*ye);Ae=Ce+Fe*b-pe.x,fe=yt+rt*b-pe.y;let M=Ae*Ae+fe*fe;if(M<=2)return new Ee(Ae,fe);nt=Math.sqrt(M/2)}else{let gt=!1;Fe>Number.EPSILON?ye>Number.EPSILON&&(gt=!0):Fe<-Number.EPSILON?ye<-Number.EPSILON&&(gt=!0):Math.sign(rt)===Math.sign(_t)&&(gt=!0),gt?(Ae=-rt,fe=Fe,nt=Math.sqrt(O)):(Ae=Fe,fe=rt,nt=Math.sqrt(O/2))}return new Ee(Ae/nt,fe/nt)}let H=[];for(let pe=0,Re=Y.length,ge=Re-1,Ae=pe+1;pe<Re;pe++,ge++,Ae++)ge===Re&&(ge=0),Ae===Re&&(Ae=0),H[pe]=oe(Y[pe],Y[ge],Y[Ae]);let ie=[],ue,_e=H.concat();for(let pe=0,Re=I;pe<Re;pe++){let ge=L[pe];ue=[];for(let Ae=0,fe=ge.length,nt=fe-1,Fe=Ae+1;Ae<fe;Ae++,nt++,Fe++)nt===fe&&(nt=0),Fe===fe&&(Fe=0),ue[Ae]=oe(ge[Ae],ge[nt],ge[Fe]);ie.push(ue),_e=_e.concat(ue)}let Pe;if(u===0)Pe=_i.triangulateShape(Y,L);else{let pe=[],Re=[];for(let ge=0;ge<u;ge++){let Ae=ge/u,fe=g*Math.cos(Ae*Math.PI/2),nt=x*Math.sin(Ae*Math.PI/2)+m;for(let Fe=0,rt=Y.length;Fe<rt;Fe++){let ye=Z(Y[Fe],H[Fe],nt);Xe(ye.x,ye.y,-fe),Ae===0&&pe.push(ye)}for(let Fe=0,rt=I;Fe<rt;Fe++){let ye=L[Fe];ue=ie[Fe];let _t=[];for(let O=0,Wt=ye.length;O<Wt;O++){let gt=Z(ye[O],ue[O],nt);Xe(gt.x,gt.y,-fe),Ae===0&&_t.push(gt)}Ae===0&&Re.push(_t)}}Pe=_i.triangulateShape(pe,Re)}let ae=Pe.length,Te=x+m;for(let pe=0;pe<z;pe++){let Re=p?Z(R[pe],_e[pe],Te):R[pe];y?(v.copy(E.normals[0]).multiplyScalar(Re.x),w.copy(E.binormals[0]).multiplyScalar(Re.y),A.copy(S[0]).add(v).add(w),Xe(A.x,A.y,A.z)):Xe(Re.x,Re.y,0)}for(let pe=1;pe<=h;pe++)for(let Re=0;Re<z;Re++){let ge=p?Z(R[Re],_e[Re],Te):R[Re];y?(v.copy(E.normals[pe]).multiplyScalar(ge.x),w.copy(E.binormals[pe]).multiplyScalar(ge.y),A.copy(S[pe]).add(v).add(w),Xe(A.x,A.y,A.z)):Xe(ge.x,ge.y,d/h*pe)}for(let pe=u-1;pe>=0;pe--){let Re=pe/u,ge=g*Math.cos(Re*Math.PI/2),Ae=x*Math.sin(Re*Math.PI/2)+m;for(let fe=0,nt=Y.length;fe<nt;fe++){let Fe=Z(Y[fe],H[fe],Ae);Xe(Fe.x,Fe.y,d+ge)}for(let fe=0,nt=L.length;fe<nt;fe++){let Fe=L[fe];ue=ie[fe];for(let rt=0,ye=Fe.length;rt<ye;rt++){let _t=Z(Fe[rt],ue[rt],Ae);y?Xe(_t.x,_t.y+S[h-1].y,S[h-1].x+ge):Xe(_t.x,_t.y,d+ge)}}}Be(),je();function Be(){let pe=r.length/3;if(p){let Re=0,ge=z*Re;for(let Ae=0;Ae<ae;Ae++){let fe=Pe[Ae];At(fe[2]+ge,fe[1]+ge,fe[0]+ge)}Re=h+u*2,ge=z*Re;for(let Ae=0;Ae<ae;Ae++){let fe=Pe[Ae];At(fe[0]+ge,fe[1]+ge,fe[2]+ge)}}else{for(let Re=0;Re<ae;Re++){let ge=Pe[Re];At(ge[2],ge[1],ge[0])}for(let Re=0;Re<ae;Re++){let ge=Pe[Re];At(ge[0]+z*h,ge[1]+z*h,ge[2]+z*h)}}n.addGroup(pe,r.length/3-pe,0)}function je(){let pe=r.length/3,Re=0;we(Y,Re),Re+=Y.length;for(let ge=0,Ae=L.length;ge<Ae;ge++){let fe=L[ge];we(fe,Re),Re+=fe.length}n.addGroup(pe,r.length/3-pe,1)}function we(pe,Re){let ge=pe.length;for(;--ge>=0;){let Ae=ge,fe=ge-1;fe<0&&(fe=pe.length-1);for(let nt=0,Fe=h+u*2;nt<Fe;nt++){let rt=z*nt,ye=z*(nt+1),_t=Re+Ae+rt,O=Re+fe+rt,Wt=Re+fe+ye,gt=Re+Ae+ye;Qe(_t,O,Wt,gt)}}}function Xe(pe,Re,ge){c.push(pe),c.push(Re),c.push(ge)}function At(pe,Re,ge){Ve(pe),Ve(Re),Ve(ge);let Ae=r.length/3,fe=_.generateTopUV(n,r,Ae-3,Ae-2,Ae-1);ot(fe[0]),ot(fe[1]),ot(fe[2])}function Qe(pe,Re,ge,Ae){Ve(pe),Ve(Re),Ve(Ae),Ve(Re),Ve(ge),Ve(Ae);let fe=r.length/3,nt=_.generateSideWallUV(n,r,fe-6,fe-3,fe-2,fe-1);ot(nt[0]),ot(nt[1]),ot(nt[3]),ot(nt[1]),ot(nt[2]),ot(nt[3])}function Ve(pe){r.push(c[pe*3+0]),r.push(c[pe*3+1]),r.push(c[pe*3+2])}function ot(pe){s.push(pe.x),s.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Uc[r.type]().fromJSON(r)),new i(n,e.options)}},Fp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new Ee(s,a),new Ee(o,c),new Ee(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],p=e[r*3],g=e[r*3+1],x=e[r*3+2],m=e[s*3],u=e[s*3+1],f=e[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Ee(a,1-c),new Ee(l,1-d),new Ee(p,1-x),new Ee(m,1-f)]:[new Ee(o,1-c),new Ee(h,1-d),new Ee(g,1-x),new Ee(u,1-f)]}};function Bp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tr=class i extends cs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ua=class i extends Qt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Tt(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new k,p=new Ee,g=new k,x=new k,m=new k,u=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:u=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,g.x=f*1,g.y=-u,g.z=f*0,m.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:m.normalize(),c.push(m.x,m.y,m.z);break;default:u=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,g.x=f*1,g.y=-u,g.z=f*0,x.copy(g),g.x+=m.x,g.y+=m.y,g.z+=m.z,g.normalize(),c.push(g.x,g.y,g.z),m.copy(x)}for(let _=0;_<=t;_++){let S=n+_*h*r,y=Math.sin(S),E=Math.cos(S);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*y,d.y=e[w].y,d.z=e[w].x*E,a.push(d.x,d.y,d.z),p.x=_/t,p.y=w/(e.length-1),o.push(p.x,p.y);let v=c[3*w+0]*y,A=c[3*w+1],D=c[3*w+0]*E;l.push(v,A,D)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let y=S+_*e.length,E=y,w=y+e.length,v=y+e.length+1,A=y+1;s.push(E,w,A),s.push(v,A,w)}this.setIndex(s),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fs=class i extends cs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ui=class i extends Qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,d=e/o,p=t/c,g=[],x=[],m=[],u=[];for(let f=0;f<h;f++){let _=f*p-a;for(let S=0;S<l;S++){let y=S*d-s;x.push(y,-_,0),m.push(0,0,1),u.push(S/o),u.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let S=_+l*f,y=_+l*(f+1),E=_+1+l*(f+1),w=_+1+l*f;g.push(S,y,w),g.push(y,E,w)}this.setIndex(g),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(m,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fa=class i extends Qt{constructor(e=new ei([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(s,3)),this.setAttribute("uv",new xt(a,2));function l(h){let d=r.length/3,p=h.extractPoints(t),g=p.shape,x=p.holes;_i.isClockWise(g)===!1&&(g=g.reverse());for(let u=0,f=x.length;u<f;u++){let _=x[u];_i.isClockWise(_)===!0&&(x[u]=_.reverse())}let m=_i.triangulateShape(g,x);for(let u=0,f=x.length;u<f;u++){let _=x[u];g=g.concat(_)}for(let u=0,f=g.length;u<f;u++){let _=g[u];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let u=0,f=m.length;u<f;u++){let _=m[u],S=_[0]+d,y=_[1]+d,E=_[2]+d;n.push(S,y,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Op(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function Op(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Lt=class i extends Qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new k,p=new k,g=[],x=[],m=[],u=[];for(let f=0;f<=n;f++){let _=[],S=f/n,y=a+S*o,E=e*Math.cos(y),w=Math.sqrt(e*e-E*E),v=0;f===0&&a===0?v=.5/t:f===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let D=A/t,R=r+D*s;d.x=-w*Math.cos(R),d.y=E,d.z=w*Math.sin(R),x.push(d.x,d.y,d.z),p.copy(d).normalize(),m.push(p.x,p.y,p.z),u.push(D+v,1-S),_.push(l++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let S=h[f][_+1],y=h[f][_],E=h[f+1][_],w=h[f+1][_+1];(f!==0||a>0)&&g.push(S,y,w),(f!==n-1||c<Math.PI)&&g.push(y,E,w)}this.setIndex(g),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(m,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qn=class i extends Qt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],h=[],d=[],p=new k,g=new k,x=new k;for(let m=0;m<=n;m++){let u=a+m/n*o;for(let f=0;f<=r;f++){let _=f/r*s;g.x=(e+t*Math.cos(u))*Math.cos(_),g.y=(e+t*Math.cos(u))*Math.sin(_),g.z=t*Math.sin(u),l.push(g.x,g.y,g.z),p.x=e*Math.cos(_),p.y=e*Math.sin(_),x.subVectors(g,p).normalize(),h.push(x.x,x.y,x.z),d.push(f/r),d.push(m/n)}}for(let m=1;m<=n;m++)for(let u=1;u<=r;u++){let f=(r+1)*m+u-1,_=(r+1)*(m-1)+u-1,S=(r+1)*(m-1)+u,y=(r+1)*m+u;c.push(f,_,y),c.push(_,S,y)}this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Su(r))r.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Su(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let r in n)e[r]=n[r]}return e}function Su(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Mf={clone:Ar,merge:Dn},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[n].value=new k().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ei=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hn=class extends Si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uo=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var nr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends nr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:s=e,o=2*t-n;break;case Nc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,c=2*n-t;break;case Nc:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-t)/(r-t),m=x*x,u=m*x,f=-p*u+2*p*m-p*x,_=(1+p)*u+(-1.5-2*p)*m+(-.5+p)*x+1,S=(-1-g)*u+(1.5+g)*m+.5*x,y=g*u-g*m;for(let E=0;E!==o;++E)s[E]=f*a[h+E]+_*a[l+E]+S*a[c+E]+y*a[d+E];return s}},Oo=class extends nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),d=1-h;for(let p=0;p!==o;++p)s[p]=a[l+p]*d+a[c+p]*h;return s}},ko=class extends nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zo=class extends nr{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(r-t),m=1-x;for(let u=0;u!==o;++u)s[u]=a[l+u]*m+a[c+u]*x;return s}let p=o*2,g=e-1;for(let x=0;x!==o;++x){let m=a[l+x],u=a[c+x],f=g*p+x*2,_=d[f],S=d[f+1],y=e*p+x*2,E=h[y],w=h[y+1],v=Vp(n,t,_,E,r);s[x]=Sf(v,m,S,w,u)}return s}};function Sf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Hp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Vp(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Sf(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let c=Hp(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Zn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zr(t,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zr(e.times,Array),values:Zr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),oo(e.settings)&&(n.settings={inTangents:Zr(e.settings.inTangents,Array),outTangents:Zr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break;case Pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;oo(this.settings)&&(bu(this.settings.inTangents,e),bu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;oo(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){dt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Xd(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ho,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let d=o*n,p=d-n,g=d+n;for(let x=0;x!==n;++x){let m=t[d+x];if(m!==t[p+x]||m!==t[g+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,p=a*n;for(let g=0;g!==n;++g)t[p+g]=t[d+g]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,oo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Eu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Mo;var ir=class extends Zn{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Vs;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName="color";var Ho=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}};Ho.prototype.ValueTypeName="number";var Vo=class extends nr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)jn.slerpFlat(s,0,a,l-o,a,l,c);return s}},da=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Zn{constructor(e,t,n){super(e,t,n)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Vs;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Zn{constructor(e,t,n,r){super(e,t,n,r)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bf=new Xo,Yo=class{constructor(e){this.manager=e!==void 0?e:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ps=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ic=new Bt,Tu=new k,Au=new k,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),Au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ic,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===es||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lo=new k,co=new jn,gi=new k,ma=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lo,co,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(lo,co,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new k,wu=new Ee,Ru=new Ee,Sn=class extends ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Ru),t.subVectors(Ru,wu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var kc=class extends pa{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends ds{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xa=class extends ma{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zc=class extends pa{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Kr=-90,Jr=1,gs=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sn(Kr,Jr,e,t);r.layers=this.layers,this.add(r);let s=new Sn(Kr,Jr,e,t);s.layers=this.layers,this.add(s);let a=new Sn(Kr,Jr,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Kr,Jr,e,t);o.layers=this.layers,this.add(o);let c=new Sn(Kr,Jr,e,t);c.layers=this.layers,this.add(c);let l=new Sn(Kr,Jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,p,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},qo=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mh="\\[\\]\\.:\\/",Wp=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",Xp="[^"+mh.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",gh),qp=/(WCOD+)?/.source.replace("WCOD",Xp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),Kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),Jp=new RegExp("^"+Yp+qp+Zp+Kp+"$"),$p=["material","materials","bones","map"],Gc=class{constructor(e,t,n){let r=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wp,"")}static parseTrackName(e){let t=Jp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);$p.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Gc;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var Sh=class Sh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Sh.prototype.isMatrix2=!0;var Hc=Sh;function xh(i,e,t,n){let r=jp(n);switch(t){case ah:return i*e;case nl:return i*e/r.components*r.byteLength;case il:return i*e/r.components*r.byteLength;case ar:return i*e*2/r.components*r.byteLength;case rl:return i*e*2/r.components*r.byteLength;case oh:return i*e*3/r.components*r.byteLength;case pi:return i*e*4/r.components*r.byteLength;case sl:return i*e*4/r.components*r.byteLength;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(e,8)/4;case al:case ll:return Math.max(i,8)*Math.max(e,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case Ea:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Pl:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jp(i){switch(i){case On:case nh:return{byteLength:1,components:1};case vs:case ih:case di:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case fi:case Qo:case ni:return{byteLength:4,components:1};case rh:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xf(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function rm(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((g,x)=>g.start-x.start);let p=0;for(let g=1;g<d.length;g++){let x=d[p],m=d[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,d[p]=m)}d.length=p+1;for(let g=0,x=d.length;g<x;g++){let m=d[g];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,i0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform float backgroundBlurriness;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:sm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:_m,bumpmap_pars_fragment:ym,clipping_planes_fragment:vm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:bm,color_fragment:Em,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:wm,common:Rm,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Im,displacementmap_vertex:Pm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Lm,colorspace_fragment:Nm,colorspace_pars_fragment:Um,envmap_fragment:Fm,envmap_common_pars_fragment:Bm,envmap_pars_fragment:Om,envmap_pars_vertex:km,envmap_physical_pars_fragment:Jm,envmap_vertex:zm,fog_vertex:Gm,fog_pars_vertex:Hm,fog_fragment:Vm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:Ym,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Zm,lights_pars_begin:Km,lights_toon_fragment:$m,lights_toon_pars_fragment:jm,lights_phong_fragment:Qm,lights_phong_pars_fragment:e0,lights_physical_fragment:t0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:r0,lights_fragment_end:s0,lightprobes_pars_fragment:a0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:f0,map_particle_fragment:d0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:x0,morphcolor_vertex:_0,morphnormal_vertex:y0,morphtarget_pars_vertex:v0,morphtarget_vertex:M0,normal_fragment_begin:S0,normal_fragment_maps:b0,normal_pars_fragment:E0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:P0,opaque_fragment:D0,packing:L0,premultiplied_alpha_fragment:N0,project_vertex:U0,dithering_fragment:F0,dithering_pars_fragment:B0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:G0,shadowmap_vertex:H0,shadowmask_pars_fragment:V0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:Y0,skinnormal_vertex:q0,specularmap_fragment:Z0,specularmap_pars_fragment:K0,tonemapping_fragment:J0,tonemapping_pars_fragment:$0,transmission_fragment:j0,transmission_pars_fragment:Q0,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:rg,background_frag:sg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distance_vert:fg,distance_frag:dg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:xg,meshbasic_vert:_g,meshbasic_frag:yg,meshlambert_vert:vg,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:bg,meshnormal_vert:Eg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:wg,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Ig,meshtoon_frag:Pg,points_vert:Dg,points_frag:Lg,shadow_vert:Ng,shadow_frag:Ug,sprite_vert:Fg,sprite_frag:Bg},Ge={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},wi={basic:{uniforms:Dn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Dn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Dn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Dn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Dn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ft(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Dn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Dn([Ge.points,Ge.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Dn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Dn([Ge.common,Ge.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Dn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Dn([Ge.sprite,Ge.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Dn([Ge.common,Ge.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Dn([Ge.lights,Ge.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};wi.physical={uniforms:Dn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Bl={r:0,b:0,g:0},Og=new Bt,Yf=new mt;Yf.set(-1,0,0,0,1,0,0,0,1);function kg(i,e,t,n,r,s){let a=new ft(0),o=r===!0?0:1,c,l,h=null,d=0,p=null;function g(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let y=_.backgroundBlurriness>0;S=e.get(S,y)}return S}function x(_){let S=!1,y=g(_);y===null?u(a,o):y&&y.isColor&&(u(y,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,S){let y=g(S);y&&y.isCubeTexture?(l===void 0&&(l=new St(new _n(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Ar(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yf),l.material.toneMapped=Rt.getTransfer(y.colorSpace)!==kt,(h!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new St(new ui(2,2),new bi({name:"BackgroundMaterial",uniforms:Ar(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,S){_.getRGB(Bl,ph(i)),t.buffers.color.setClear(Bl.r,Bl.g,Bl.b,S,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,u(a,o)},render:x,addToRenderList:m,dispose:f}}function zg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,a=!1;function o(L,B,Q,I,Y){let Z=!1,z=d(L,I,Q,B);s!==z&&(s=z,l(s.object)),Z=g(L,I,Q,Y),Z&&x(L,I,Q,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(L,B,Q,I),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,B,Q,I){let Y=I.wireframe===!0,Z=n[B.id];Z===void 0&&(Z={},n[B.id]=Z);let z=L.isInstancedMesh===!0?L.id:0,oe=Z[z];oe===void 0&&(oe={},Z[z]=oe);let H=oe[Q.id];H===void 0&&(H={},oe[Q.id]=H);let ie=H[Y];return ie===void 0&&(ie=p(c()),H[Y]=ie),ie}function p(L){let B=[],Q=[],I=[];for(let Y=0;Y<t;Y++)B[Y]=0,Q[Y]=0,I[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Q,attributeDivisors:I,object:L,attributes:{},index:null}}function g(L,B,Q,I){let Y=s.attributes,Z=B.attributes,z=0,oe=Q.getAttributes();for(let H in oe)if(oe[H].location>=0){let ue=Y[H],_e=Z[H];if(_e===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(_e=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(_e=L.instanceColor)),ue===void 0||ue.attribute!==_e||_e&&ue.data!==_e.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function x(L,B,Q,I){let Y={},Z=B.attributes,z=0,oe=Q.getAttributes();for(let H in oe)if(oe[H].location>=0){let ue=Z[H];ue===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor));let _e={};_e.attribute=ue,ue&&ue.data&&(_e.data=ue.data),Y[H]=_e,z++}s.attributes=Y,s.attributesNum=z,s.index=I}function m(){let L=s.newAttributes;for(let B=0,Q=L.length;B<Q;B++)L[B]=0}function u(L){f(L,0)}function f(L,B){let Q=s.newAttributes,I=s.enabledAttributes,Y=s.attributeDivisors;Q[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),Y[L]!==B&&(i.vertexAttribDivisor(L,B),Y[L]=B)}function _(){let L=s.newAttributes,B=s.enabledAttributes;for(let Q=0,I=B.length;Q<I;Q++)B[Q]!==L[Q]&&(i.disableVertexAttribArray(Q),B[Q]=0)}function S(L,B,Q,I,Y,Z,z){z===!0?i.vertexAttribIPointer(L,B,Q,Y,Z):i.vertexAttribPointer(L,B,Q,I,Y,Z)}function y(L,B,Q,I){m();let Y=I.attributes,Z=Q.getAttributes(),z=B.defaultAttributeValues;for(let oe in Z){let H=Z[oe];if(H.location>=0){let ie=Y[oe];if(ie===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),ie!==void 0){let ue=ie.normalized,_e=ie.itemSize,Pe=e.get(ie);if(Pe===void 0)continue;let ae=Pe.buffer,Te=Pe.type,Be=Pe.bytesPerElement,je=Te===i.INT||Te===i.UNSIGNED_INT||ie.gpuType===Qo;if(ie.isInterleavedBufferAttribute){let we=ie.data,Xe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,At=ie.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Qe=0;Qe<H.locationSize;Qe++)f(H.location+Qe,we.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Qe=0;Qe<H.locationSize;Qe++)u(H.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Qe=0;Qe<H.locationSize;Qe++)S(H.location+Qe,_e/H.locationSize,Te,ue,Xe*Be,(At+_e/H.locationSize*Qe)*Be,je)}else{if(ie.isInstancedBufferAttribute){for(let we=0;we<H.locationSize;we++)f(H.location+we,ie.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<H.locationSize;we++)u(H.location+we);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let we=0;we<H.locationSize;we++)S(H.location+we,_e/H.locationSize,Te,ue,_e*Be,_e/H.locationSize*we*Be,je)}}else if(z!==void 0){let ue=z[oe];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(H.location,ue);break;case 3:i.vertexAttrib3fv(H.location,ue);break;case 4:i.vertexAttrib4fv(H.location,ue);break;default:i.vertexAttrib1fv(H.location,ue)}}}}_()}function E(){D();for(let L in n){let B=n[L];for(let Q in B){let I=B[Q];for(let Y in I){let Z=I[Y];for(let z in Z)h(Z[z].object),delete Z[z];delete I[Y]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let Q in B){let I=B[Q];for(let Y in I){let Z=I[Y];for(let z in Z)h(Z[z].object),delete Z[z];delete I[Y]}}delete n[L.id]}function v(L){for(let B in n){let Q=n[B];for(let I in Q){let Y=Q[I];if(Y[L.id]===void 0)continue;let Z=Y[L.id];for(let z in Z)h(Z[z].object),delete Z[z];delete Y[L.id]}}}function A(L){for(let B in n){let Q=n[B],I=L.isInstancedMesh===!0?L.id:0,Y=Q[I];if(Y!==void 0){for(let Z in Y){let z=Y[Z];for(let oe in z)h(z[oe].object),delete z[oe];delete Y[Z]}delete Q[I],Object.keys(Q).length===0&&delete n[B]}}}function D(){R(),a=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:u,disableUnusedAttributes:_}}function Gg(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let p=0;for(let g=0;g<h;g++)p+=l[g];t.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Hg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==pi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==On&&v!==ni&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ut("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:w}}function Vg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new hi,o=new mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let g=d.length!==0||p||n!==0||r;return r=p,n=d.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,g){let x=d.clippingPlanes,m=d.clipIntersection,u=d.clipShadows,f=i.get(d);if(!r||x===null||x.length===0||s&&!u)s?h(null):l();else{let _=s?0:n,S=_*4,y=f.clippingState||null;c.value=y,y=h(x,p,S,g);for(let E=0;E!==S;++E)y[E]=t[E];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,p,g,x){let m=d!==null?d.length:0,u=null;if(m!==0){if(u=c.value,x!==!0||u===null){let f=g+m*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(u===null||u.length<f)&&(u=new Float32Array(f));for(let S=0,y=g;S!==m;++S,y+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(u,y),u[y+3]=a.constant}c.value=u,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,u}}var Ca=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ta(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _n(5,5,5),s=new bi({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Sr});s.uniforms.tEquirect.value=t;let a=new St(r,s),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Un),new gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ef=256,Wg=3,Xg=20,qf=256,Zf=16,Yg=3,qg=new k,Zg=new ft,Ss=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new St(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=qg}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor(Zg));let u=new gs(n,r,h);return u.position.copy(o),u.update(c,e),c.autoClear=d,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=x,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,ff(e))}_fromTexture(e,t){e.mapping===Er||e.mapping===ys?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tf(e,!1,!1),n=Math.log2(e)-Wg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Er||e.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Kg(),this._integrationMaterial=Jg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Zf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yg)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$g());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Tf(i,e,t){return new Ca(i,{minFilter:Gi,generateMipmaps:e,type:di,colorSpace:Ws,depthBuffer:t})}function Ia(i,e,t){return new bi({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:En,blending:Sr,depthTest:!1,depthWrite:!1})}function Kg(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Jg(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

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
	`)}function $g(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xg}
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
	`)}function Af(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(p,g=!1){return p==null?null:g?a(p):s(p)}function s(p){if(p&&p.isTexture){let g=p.mapping;if(g===Jo||g===$o)if(e.has(p)){let x=e.get(p).texture;return o(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let m=new Ca(x.height);return m.fromEquirectangularTexture(i,p),e.set(p,m),p.addEventListener("dispose",l),o(m.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,x=g===Jo||g===$o,m=g===Er||g===ys;if(x||m){let u=t.get(p),f=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return n===null&&(n=new Ss(i)),u=x?n.fromEquirectangular(p,u):n.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),u.texture;if(u!==void 0)return u.texture;{let _=p.image;return x&&_&&_.height>0||m&&_&&c(_)?(n===null&&(n=new Ss(i)),u=x?n.fromEquirectangular(p):n.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),p.addEventListener("dispose",h),u.texture):null}}}return p}function o(p,g){return g===Jo?p.mapping=Er:g===$o&&(p.mapping=ys),p}function c(p){let g=0,x=6;for(let m=0;m<x;m++)p[m]!==void 0&&g++;return g===x}function l(p){let g=p.target;g.removeEventListener("dispose",l);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(p){let g=p.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function Qg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&zs("WebGLRenderer: "+n+" extension not supported."),r}}}function ex(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(x=>delete r[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let u in x.attributes)e.remove(x.attributes[u]);x.removeEventListener("dispose",o),delete r[x.id],a.unregister(x);let m=s.get(x);m&&(e.remove(m),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,m){return r[m.id]!==void 0||(m.addEventListener("dispose",o),r[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function h(x){let m=x.attributes;for(let u in m)e.update(m[u],i.ARRAY_BUFFER)}function d(x){let m=x.index,u=x.attributes.position,f=0;if(u===void 0)return;let _=m!==null?m.array.length:u.array.length/3-1,S=u.count>=65535?$s:Js,y=new S(Math.ceil(_/3)*6,1),E=y.array;if(m!==null){let v=m.array;f=m.version;for(let A=0,D=0;A<_;A+=3){let R=v[A+0],L=v[A+1],B=v[A+2];E[D++]=R,E[D++]=L,E[D++]=L,E[D++]=B,E[D++]=B,E[D++]=R}}else{f=u.version;for(let v=0,A=0;v<_;v+=3){let D=v+0,R=v+1,L=v+2;E[A++]=D,E[A++]=R,E[A++]=R,E[A++]=L,E[A++]=L,E[A++]=D}}y.version=f;let w=s.get(x);w&&e.remove(w),s.set(x,y)}function p(x){let m=s.get(x);if(m){let u=x.index;u!==null&&m.version<u.version&&d(x)}else d(x);return s.get(x)}function g(){for(let x in r){let m=r[x].deref();m!==void 0&&c(m)}}return{get:l,update:h,getWireframeAttribute:p,dispose:g}}function tx(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,s,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function nx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ix(i,e,t){let n=new WeakMap,r=new Kt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let D=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;g===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*E*4*d),v=new Zs(w,y,E,d);v.type=ni,v.needsUpdate=!0;let A=S*4;for(let R=0;R<d;R++){let L=u[R],B=f[R],Q=_[R],I=y*E*4*R;for(let Y=0;Y<L.count;Y++){let Z=Y*A;g===!0&&(r.fromBufferAttribute(L,Y),w[I+Z+0]=r.x,w[I+Z+1]=r.y,w[I+Z+2]=r.z,w[I+Z+3]=0),x===!0&&(r.fromBufferAttribute(B,Y),w[I+Z+4]=r.x,w[I+Z+5]=r.y,w[I+Z+6]=r.z,w[I+Z+7]=0),m===!0&&(r.fromBufferAttribute(Q,Y),w[I+Z+8]=r.x,w[I+Z+9]=r.y,w[I+Z+10]=r.z,w[I+Z+11]=Q.itemSize===4?r.w:1)}}p={count:d,texture:v,size:new Ee(y,E)},n.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];let x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function rx(i,e,t,n,r){let s=new WeakMap;function a(l){let h=r.render.frame,d=l.geometry,p=e.get(l,d);if(s.get(p)!==h&&(e.update(p),s.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return p}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var sx={[Kc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function ax(i,e,t,n,r,s){let a=new Wn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Qt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new St(h,d),g=new xa(-1,1,1,-1,0,1),x=null,m=null,u=!1,f,_=null,S=[],y=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),c!==null&&c.setSize(E,w);for(let v=0;v<S.length;v++){let A=S[v];A.setSize&&A.setSize(E,w)}},this.setEffects=function(E){S=E,y=S.length>0&&S[0].isRenderPass===!0;let w=a.width,v=a.height;S.length>0&&o===null&&(o=new Wn(w,v,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new Wn(w,v,{type:di,depthBuffer:!1,stencilBuffer:!1}));let A=r===!0&&S.some(D=>D.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new ki(w,v),s===!0&&(l.format=Hi,l.type=Tr)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let D=0;D<S.length;D++){let R=S[D];R.setSize&&R.setSize(w,v),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(E,w){if(u||E.toneMapping===Ti&&S.length===0)return!1;if(_=w,w!==null){let v=w.width,A=w.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return y===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=Ti,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=f,u=!0;let v=a,A=o;for(let D=0;D<S.length;D++){let R=S[D];R.enabled!==!1&&(R.render(E,A,v,w),R.needsSwap!==!1&&(v=A,A=A===o?c:o))}if(x!==E.outputColorSpace||m!==E.toneMapping){x=E.outputColorSpace,m=E.toneMapping,d.defines={},Rt.getTransfer(x)===kt&&(d.defines.SRGB_TRANSFER="");let D=sx[m];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(p,g),_=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Kf=new Fn,Jf=new ki(1,1),$f=new na(1),jf=new Zs,Qf=new To,ed=new ta,Rf=[],Cf=[],If=new Float32Array(16),Pf=new Float32Array(9),Df=new Float32Array(4);function bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Rf[r];if(s===void 0&&(s=new Float32Array(r),Rf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zl(i,e){let t=Cf[e];t===void 0&&(t=new Int32Array(e),Cf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Df.set(n),i.uniformMatrix2fv(this.addr,!1,Df),dn(t,n)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),dn(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;If.set(n),i.uniformMatrix4fv(this.addr,!1,If),dn(t,n)}}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Gl(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function Sx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Gl(Jf):s=Kf,t.setTexture2D(e||s,r)}function bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qf,r)}function Ex(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Gl($f):s=ed,t.setTextureCube(e||s,r)}function Tx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||jf,r)}function Ax(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return yx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}function wx(i,e){i.uniform1fv(this.addr,e)}function Rx(i,e){let t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Cx(i,e){let t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ix(i,e){let t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Px(i,e){let t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dx(i,e){let t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lx(i,e){let t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nx(i,e){i.uniform1iv(this.addr,e)}function Ux(i,e){i.uniform2iv(this.addr,e)}function Fx(i,e){i.uniform3iv(this.addr,e)}function Bx(i,e){i.uniform4iv(this.addr,e)}function Ox(i,e){i.uniform1uiv(this.addr,e)}function kx(i,e){i.uniform2uiv(this.addr,e)}function zx(i,e){i.uniform3uiv(this.addr,e)}function Gx(i,e){i.uniform4uiv(this.addr,e)}function Hx(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gl(Jf):a=Kf;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Vx(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Qf,s[a])}function Wx(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gl($f):a=ed;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Xx(i,e,t){let n=this.cache,r=e.length,s=zl(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||jf,s[a])}function Yx(i){switch(i){case 5126:return wx;case 35664:return Rx;case 35665:return Cx;case 35666:return Ix;case 35674:return Px;case 35675:return Dx;case 35676:return Lx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Fx;case 35669:case 35673:return Bx;case 5125:return Ox;case 36294:return kx;case 36295:return zx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}var Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ax(t.type)}},Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Lf(i,e){i.seq.push(e),i.map[e.id]=e}function qx(i,e,t){let n=i.name,r=n.length;for(bh.lastIndex=0;;){let s=bh.exec(n),a=bh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Lf(t,l===void 0?new Th(o,i,e):new Ah(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new wh(o),Lf(t,d)),t=d}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);qx(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Nf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zx=37297,Kx=0;function Jx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Uf=new mt;function $x(i){Rt._getMatrix(Uf,Rt.workingColorSpace,i);let e=`mat3( ${Uf.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Xs:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ff(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Jx(i.getShaderSource(e),o)}else return s}function jx(i,e){let t=$x(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qx={[Kc]:"Linear",[Jc]:"Reinhard",[$c]:"Cineon",[_a]:"ACESFilmic",[Qc]:"AgX",[eh]:"Neutral",[jc]:"Custom"};function e_(i,e){let t=Qx[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new k;function t_(){Rt.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function i_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ra(i){return i!==""}function Bf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(s_,a_)}function a_(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rh(t)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(i){return i.replace(o_,l_)}function l_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var c_={[Mr]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function h_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u_={[ys]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d_={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function p_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d_[i.combine]||"ENVMAP_BLENDING_NONE"}function m_(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=h_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(t),d=p_(t),p=n_(t),g=i_(s),x=r.createProgram(),m,u,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),u.length>0&&(u+=`
`)):(m=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),u=[zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?vt.tonemapping_pars_fragment:"",t.toneMapping!==Ti?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Rh(a),a=Bf(a,t),a=Of(a,t),o=Rh(o),o=Bf(o,t),o=Of(o,t),a=kf(a),o=kf(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=f+m+a,S=f+u+o,y=Nf(r,r.VERTEX_SHADER,_),E=Nf(r,r.FRAGMENT_SHADER,S);r.attachShader(x,y),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",B=r.getShaderInfoLog(y)||"",Q=r.getShaderInfoLog(E)||"",I=L.trim(),Y=B.trim(),Z=Q.trim(),z=!0,oe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,y,E);else{let H=Ff(r,y,"vertex"),ie=Ff(r,E,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+H+`
`+ie)}else I!==""?ut("WebGLProgram: Program Info Log:",I):(Y===""||Z==="")&&(oe=!1);oe&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:Y,prefix:m},fragmentShader:{log:Z,prefix:u}})}r.deleteShader(y),r.deleteShader(E),v=new Ms(r,x),A=r_(r,x)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(x,Zx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}var g_=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};function x_(i){return i===ar||i===Ea||i===Ta}function __(i,e,t,n,r,s){let a=new Ks,o=new Ch,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,A,D,R,L,B){let Q=R.fog,I=L.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||Y,Z),oe=p[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&ut("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let ie=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ue=ie!==void 0?ie.length:0,_e=0;I.morphAttributes.position!==void 0&&(_e=1),I.morphAttributes.normal!==void 0&&(_e=2),I.morphAttributes.color!==void 0&&(_e=3);let Pe,ae,Te,Be;if(oe){let ce=wi[oe];Pe=ce.vertexShader,ae=ce.fragmentShader}else{Pe=v.vertexShader,ae=v.fragmentShader;let ce=o.getVertexShaderStage(v),ke=o.getFragmentShaderStage(v);o.update(v,ce,ke),Te=ce.id,Be=ke.id}let je=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Xe=L.isInstancedMesh===!0,At=L.isBatchedMesh===!0,Qe=!!v.map,Ve=!!v.matcap,ot=!!z,pe=ot&&z.isPMREMTexture===!0,Re=!!v.aoMap,ge=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,fe=!!v.normalMap,nt=!!v.displacementMap,Fe=!!v.emissiveMap,rt=!!v.metalnessMap,ye=!!v.roughnessMap,_t=v.anisotropy>0,O=v.clearcoat>0,Wt=v.diffuseRoughness>0,gt=v.dispersion>0,Ut=v.retroreflectivity>0,Ce=v.iridescence>0,yt=v.sheen>0,W=v.transmission>0,V=_t&&!!v.anisotropyMap,b=O&&!!v.clearcoatMap,M=O&&!!v.clearcoatNormalMap,N=O&&!!v.clearcoatRoughnessMap,q=Wt&&!!v.diffuseRoughnessMap,K=Ce&&!!v.iridescenceMap,$=Ce&&!!v.iridescenceThicknessMap,le=yt&&!!v.sheenColorMap,X=yt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,he=!!v.specularColorMap,P=!!v.specularIntensityMap,re=W&&!!v.transmissionMap,se=W&&!!v.thicknessMap,xe=!!v.gradientMap,Se=!!v.alphaMap,be=v.alphaTest>0,Ie=!!v.alphaHash,tt=!!v.extensions,Me=Ti;v.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Ye=pe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,de={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:Pe,fragmentShader:ae,defines:v.defines,customVertexShaderID:Te,customFragmentShaderID:Be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:At,batchingColor:At&&L._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&L.instanceColor!==null,instancingMorph:Xe&&L.morphTexture!==null,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qe,matcap:Ve,envMap:ot,envMapMode:ot&&z.mapping,envMapPMREM:pe,envMapMaxLod:pe?Ye.length-1:null,envMapSize:pe?Ye[0].width:null,aoMap:Re,lightMap:ge,bumpMap:Ae,normalMap:fe,displacementMap:nt,emissiveMap:Fe,normalMapObjectSpace:fe&&v.normalMapType===ef,normalMapTangentSpace:fe&&v.normalMapType===Aa,packedNormalMap:fe&&v.normalMapType===Aa&&x_(v.normalMap.format),metalnessMap:rt,roughnessMap:ye,anisotropy:_t,anisotropyMap:V,clearcoat:O,clearcoatMap:b,clearcoatNormalMap:M,clearcoatRoughnessMap:N,diffuseRoughness:Wt,diffuseRoughnessMap:q,dispersion:gt,retroreflection:Ut,iridescence:Ce,iridescenceMap:K,iridescenceThicknessMap:$,sheen:yt,sheenColorMap:le,sheenRoughnessMap:X,specularMap:ee,specularColorMap:he,specularIntensityMap:P,transmission:W,transmissionMap:re,thicknessMap:se,gradientMap:xe,opaque:v.transparent===!1&&v.blending===_s&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:be,alphaHash:Ie,combine:v.combine,mapUv:Qe&&g(v.map.channel),aoMapUv:Re&&g(v.aoMap.channel),lightMapUv:ge&&g(v.lightMap.channel),bumpMapUv:Ae&&g(v.bumpMap.channel),normalMapUv:fe&&g(v.normalMap.channel),displacementMapUv:nt&&g(v.displacementMap.channel),emissiveMapUv:Fe&&g(v.emissiveMap.channel),metalnessMapUv:rt&&g(v.metalnessMap.channel),roughnessMapUv:ye&&g(v.roughnessMap.channel),anisotropyMapUv:V&&g(v.anisotropyMap.channel),clearcoatMapUv:b&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:$&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(v.sheenRoughnessMap.channel),specularMapUv:ee&&g(v.specularMap.channel),specularColorMapUv:he&&g(v.specularColorMap.channel),specularIntensityMapUv:P&&g(v.specularIntensityMap.channel),transmissionMapUv:re&&g(v.transmissionMap.channel),thicknessMapUv:se&&g(v.thicknessMap.channel),alphaMapUv:Se&&g(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(fe||_t),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Qe||Se),fog:!!Q,useFog:v.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:_e,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.filter(ce=>ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Qe&&v.map.isVideoTexture===!0&&Rt.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ti,flipSided:v.side===En,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:tt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&v.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function m(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)A.push(D),A.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(u(A,v),f(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function u(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function f(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let A=p[v.type],D;if(A){let R=wi[A];D=Mf.clone(R.uniforms)}else D=v.uniforms;return D}function S(v,A){let D=h.get(A);return D!==void 0?++D.usedTimes:(D=new m_(i,A,v,r),l.push(D),h.set(A,D)),D}function y(v){if(--v.usedTimes===0){let A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:w}}function y_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function v_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function o(p,g,x,m,u,f){let _=i[e];return _===void 0?(_={id:p.id,object:p,geometry:g,material:x,materialVariant:a(p),groupOrder:m,renderOrder:p.renderOrder,z:u,group:f},i[e]=_):(_.id=p.id,_.object=p,_.geometry=g,_.material=x,_.materialVariant=a(p),_.groupOrder=m,_.renderOrder=p.renderOrder,_.z=u,_.group=f),e++,_}function c(p,g,x,m,u,f,_){_.reversedDepth===!0&&(u=-u);let S=o(p,g,x,m,u,f);x.transmission>0?n.push(S):x.transparent===!0?r.push(S):t.push(S)}function l(p,g,x,m,u,f){let _=o(p,g,x,m,u,f);x.transmission>0?n.unshift(_):x.transparent===!0?r.unshift(_):t.unshift(_)}function h(p,g){t.length>1&&t.sort(p||v_),n.length>1&&n.sort(g||Gf),r.length>1&&r.sort(g||Gf)}function d(){for(let p=e,g=i.length;p<g;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:h}}function M_(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Hf,i.set(n,[a])):r>=s.length?(a=new Hf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function S_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ft};break;case"SpotLight":t={position:new k,direction:new k,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function b_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E_=0;function T_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A_(i){let e=new S_,t=b_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let r=new k,s=new Bt,a=new Bt;function o(l){let h=0,d=0,p=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let g=0,x=0,m=0,u=0,f=0,_=0,S=0,y=0,E=0,w=0,v=0,A=0,D=0,R=0;l.sort(T_);for(let B=0,Q=l.length;B<Q;B++){let I=l[B],Y=I.color,Z=I.intensity,z=I.distance,oe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ar?oe=I.shadow.map.texture:oe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*Z,d+=Y.g*Z,p+=Y.b*Z;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],Z);R++}else if(I.isSunLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,ue=t.get(I);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[x]=ue,n.sunShadowMap[x]=oe;let _e=ie.getViewportCount();for(let Pe=0;Pe<_e;Pe++)n.sunShadowMatrix[m+Pe]=ie.getMatrix(Pe),n.sunShadowCascade[m+Pe]=ie._cascadeData[Pe];m+=_e,x++}n.sun[g]=H,g++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,ue=t.get(I);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,n.directionalShadow[u]=ue,n.directionalShadowMap[u]=oe,n.directionalShadowMatrix[u]=I.shadow.matrix,E++}n.directional[u]=H,u++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(Y).multiplyScalar(Z),H.distance=z,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let ie=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,ie.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[_]=ie.matrix,I.castShadow){let ue=t.get(I);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,n.spotShadow[_]=ue,n.spotShadowMap[_]=oe,v++}_++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(Y).multiplyScalar(Z),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=H,S++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let ie=I.shadow,ue=t.get(I);ue.shadowIntensity=ie.intensity,ue.shadowBias=ie.bias,ue.shadowNormalBias=ie.normalBias,ue.shadowRadius=ie.radius,ue.shadowMapSize=ie.mapSize,ue.shadowCameraNear=ie.camera.near,ue.shadowCameraFar=ie.camera.far,n.pointShadow[f]=ue,n.pointShadowMap[f]=oe,n.pointShadowMatrix[f]=I.shadow.matrix,w++}n.point[f]=H,f++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(Z),H.groundColor.copy(I.groundColor).multiplyScalar(Z),n.hemi[y]=H,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let L=n.hash;(L.sunLength!==g||L.directionalLength!==u||L.pointLength!==f||L.spotLength!==_||L.rectAreaLength!==S||L.hemiLength!==y||L.numSunShadows!==x||L.numDirectionalShadows!==E||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==R)&&(n.sun.length=g,n.directional.length=u,n.spot.length=_,n.rectArea.length=S,n.point.length=f,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-D,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=R,L.sunLength=g,L.directionalLength=u,L.pointLength=f,L.spotLength=_,L.rectAreaLength=S,L.hemiLength=y,L.numSunShadows=x,L.numDirectionalShadows=E,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=R,n.version=E_++)}function c(l,h){let d=0,p=0,g=0,x=0,m=0,u=0,f=h.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let y=l[_];if(y.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),p++}else if(y.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),x++}else if(y.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),a.identity(),s.copy(y.matrixWorld),s.premultiply(f),a.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),g++}else if(y.isHemisphereLight){let E=n.hemi[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),u++}}}return{setup:o,setupView:c,state:n}}function Vf(i){let e=new A_(i),t=[],n=[],r=[];function s(d){h.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),r.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function w_(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Vf(i),e.set(r,[o])):s>=a.length?(o=new Vf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`,I_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],P_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Wf=new Bt,wa=new k,Eh=new k;function D_(i,e,t){let n=new $i,r=new Ee,s=new Ee,a=new Kt,o=new Uo,c=new Fo,l={},h=t.maxTextureSize,d={[sr]:En,[En]:sr,[ti]:ti},p=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new Qt;x.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new St(x,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let f=this.type;this.render=function(w,v,A){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;this.type===Pu&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Sr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Q=f!==this.type;Q&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Y=>Y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Y=w.length;I<Y;I++){let Z=w[I],z=Z.shadow;if(z===void 0){ut("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let oe=z.getFrameExtents();r.multiply(oe),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/oe.x),r.x=s.x*oe.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/oe.y),r.y=s.y*oe.y,z.mapSize.y=s.y));let H=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||Q===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===xs){if(Z.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Wn(r.x,r.y,{format:ar,type:di,minFilter:Un,magFilter:Un,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new ki(r.x,r.y,ni),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=Oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn}else Z.isPointLight?(z.map=new Ca(r.x),z.map.depthTexture=new na(r.x,fi)):(z.map=new Wn(r.x,r.y),z.map.depthTexture=new ki(r.x,r.y,fi)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=Oi,this.type===Mr?(z.map.depthTexture.compareFunction=H?ch:lh,z.map.depthTexture.minFilter=Un,z.map.depthTexture.magFilter=Un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let ie=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,A);let ue=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:A.layers;for(let _e=0;_e<ie;_e++){let Pe=z.getCamera(_e);if(Z.isPointLight){let ae=z.camera,Te=z.matrix,Be=Z.distance||ae.far;Be!==ae.far&&(ae.far=Be,ae.updateProjectionMatrix()),wa.setFromMatrixPosition(Z.matrixWorld),ae.position.copy(wa),Eh.copy(ae.position),Eh.add(I_[_e]),ae.up.copy(P_[_e]),ae.lookAt(Eh),ae.updateMatrixWorld(),Te.makeTranslation(-wa.x,-wa.y,-wa.z),Wf.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Wf,ae.coordinateSystem,ae.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(z.map),i.clear());let ae=z.getViewport(_e);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),B.viewport(a)}n=z.getFrustum(_e),y(v,A,Pe,Z,ue,this.type)}z.isPointLightShadow!==!0&&this.type===xs&&_(z,A),z.needsUpdate=!1}f=this.type,u.needsUpdate=!1,i.setRenderTarget(D,R,L)};function _(w,v){let A=e.update(m);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wn(r.x,r.y,{format:ar,type:di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,A,p,m,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,A,g,m,null)}function S(w,v,A,D){let R=null,L=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=A.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=R.uuid,Q=v.uuid,I=l[B];I===void 0&&(I={},l[B]=I);let Y=I[Q];Y===void 0&&(Y=R.clone(),I[Q]=Y,v.addEventListener("dispose",E)),R=Y}if(R.visible=v.visible,R.wireframe=v.wireframe,D===xs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,A.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=A}return R}function y(w,v,A,D,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===xs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let I=e.update(w),Y=w.material;if(Array.isArray(Y)){let Z=I.groups;for(let z=0,oe=Z.length;z<oe;z++){let H=Z[z],ie=Y[H.materialIndex];if(ie&&ie.visible){let ue=S(w,ie,D,L);w.onBeforeShadow(i,w,v,A,I,ue,H),i.renderBufferDirect(A,null,I,ue,w,H),w.onAfterShadow(i,w,v,A,I,ue,H)}}}else if(Y.visible){let Z=S(w,Y,D,L);w.onBeforeShadow(i,w,v,A,I,Z,null),i.renderBufferDirect(A,null,I,Z,w,null),w.onAfterShadow(i,w,v,A,I,Z,null)}}let Q=w.children;for(let I=0,Y=Q.length;I<Y;I++)y(Q[I],v,A,D,R,L)}function E(w){w.target.removeEventListener("dispose",E);for(let A in l){let D=l[A],R=w.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function L_(i,e){function t(){let P=!1,re=new Kt,se=null,xe=new Kt(0,0,0,0);return{setMask:function(Se){se!==Se&&!P&&(i.colorMask(Se,Se,Se,Se),se=Se)},setLocked:function(Se){P=Se},setClear:function(Se,be,Ie,tt,Me){Me===!0&&(Se*=tt,be*=tt,Ie*=tt),re.set(Se,be,Ie,tt),xe.equals(re)===!1&&(i.clearColor(Se,be,Ie,tt),xe.copy(re))},reset:function(){P=!1,se=null,xe.set(-1,0,0,0)}}}function n(){let P=!1,re=!1,se=null,xe=null,Se=null;return{setReversed:function(be){if(re!==be){let Ie=e.get("EXT_clip_control");be?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),re=be;let tt=Se;Se=null,this.setClear(tt)}},getReversed:function(){return re},setTest:function(be){be?we(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(be){se!==be&&!P&&(i.depthMask(be),se=be)},setFunc:function(be){if(re&&(be=uf[be]),xe!==be){switch(be){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=be}},setLocked:function(be){P=be},setClear:function(be){Se!==be&&(Se=be,re&&(be=1-be),i.clearDepth(be))},reset:function(){P=!1,se=null,xe=null,Se=null,re=!1}}}function r(){let P=!1,re=null,se=null,xe=null,Se=null,be=null,Ie=null,tt=null,Me=null;return{setTest:function(Ye){P||(Ye?we(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Ye){re!==Ye&&!P&&(i.stencilMask(Ye),re=Ye)},setFunc:function(Ye,de,ce){(se!==Ye||xe!==de||Se!==ce)&&(i.stencilFunc(Ye,de,ce),se=Ye,xe=de,Se=ce)},setOp:function(Ye,de,ce){(be!==Ye||Ie!==de||tt!==ce)&&(i.stencilOp(Ye,de,ce),be=Ye,Ie=de,tt=ce)},setLocked:function(Ye){P=Ye},setClear:function(Ye){Me!==Ye&&(i.clearStencil(Ye),Me=Ye)},reset:function(){P=!1,re=null,se=null,xe=null,Se=null,be=null,Ie=null,tt=null,Me=null}}}let s=new t,a=new n,o=new r,c={},l=new WeakMap,h={},d={},p={},g=new WeakMap,x=[],m=null,u=!1,f=null,_=null,S=null,y=null,E=null,w=null,v=null,A=new ft(0,0,0),D=0,R=!1,L=null,B=null,Q=null,I=null,Y=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,oe=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=oe>=1):H.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=oe>=2);let ie=null,ue={},_e=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),ae=new Kt().fromArray(_e),Te=new Kt().fromArray(Pe);function Be(P,re,se,xe){let Se=new Uint8Array(4),be=i.createTexture();i.bindTexture(P,be),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<se;Ie++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(re+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return be}let je={};je[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),je[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),je[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(jr),Ae(!1),fe(Vc),we(i.CULL_FACE),Re(Sr);function we(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Xe(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function At(P,re){return p[P]!==re?(i.bindFramebuffer(P,re),p[P]=re,P===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=re),P===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Qe(P,re){let se=x,xe=!1;if(P){se=g.get(re),se===void 0&&(se=[],g.set(re,se));let Se=P.textures;if(se.length!==Se.length||se[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ie=Se.length;be<Ie;be++)se[be]=i.COLOR_ATTACHMENT0+be;se.length=Se.length,xe=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,xe=!0);xe&&i.drawBuffers(se)}function Ve(P){return m!==P?(i.useProgram(P),m=P,!0):!1}let ot={[br]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};ot[Uu]=i.MIN,ot[Fu]=i.MAX;let pe={[Bu]:i.ZERO,[Ou]:i.ONE,[ku]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[zu]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[qu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(P,re,se,xe,Se,be,Ie,tt,Me,Ye){if(P===Sr){u===!0&&(Xe(i.BLEND),u=!1);return}if(u===!1&&(we(i.BLEND),u=!0),P!==Du){if(P!==f||Ye!==R){if((_!==br||E!==br)&&(i.blendEquation(i.FUNC_ADD),_=br,E=br),Ye)switch(P){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",P);break}else switch(P){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",P);break}S=null,y=null,w=null,v=null,A.set(0,0,0),D=0,f=P,R=Ye}return}Se=Se||re,be=be||se,Ie=Ie||xe,(re!==_||Se!==E)&&(i.blendEquationSeparate(ot[re],ot[Se]),_=re,E=Se),(se!==S||xe!==y||be!==w||Ie!==v)&&(i.blendFuncSeparate(pe[se],pe[xe],pe[be],pe[Ie]),S=se,y=xe,w=be,v=Ie),(tt.equals(A)===!1||Me!==D)&&(i.blendColor(tt.r,tt.g,tt.b,Me),A.copy(tt),D=Me),f=P,R=!1}function ge(P,re){P.side===ti?Xe(i.CULL_FACE):we(i.CULL_FACE);let se=P.side===En;re&&(se=!se),Ae(se),P.blending===_s&&P.transparent===!1?Re(Sr):Re(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let xe=P.stencilWrite;o.setTest(xe),xe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Fe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function fe(P){P!==Cu?(we(i.CULL_FACE),P!==B&&(P===Vc?i.cullFace(i.BACK):P===Iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),B=P}function nt(P){P!==Q&&(z&&i.lineWidth(P),Q=P)}function Fe(P,re,se){P?(we(i.POLYGON_OFFSET_FILL),(I!==re||Y!==se)&&(I=re,Y=se,a.getReversed()&&(re=-re,se=-se),i.polygonOffset(re,se))):Xe(i.POLYGON_OFFSET_FILL)}function rt(P){P?we(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function ye(P){P===void 0&&(P=i.TEXTURE0+Z-1),ie!==P&&(i.activeTexture(P),ie=P)}function _t(P,re,se){se===void 0&&(ie===null?se=i.TEXTURE0+Z-1:se=ie);let xe=ue[se];xe===void 0&&(xe={type:void 0,texture:void 0},ue[se]=xe),(xe.type!==P||xe.texture!==re)&&(ie!==se&&(i.activeTexture(se),ie=se),i.bindTexture(P,re||je[P]),xe.type=P,xe.texture=re)}function O(){let P=ue[ie];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function Ut(){try{i.texSubImage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function V(){try{i.texStorage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function M(){try{i.texImage2D(...arguments)}catch(P){dt("WebGLState:",P)}}function N(){try{i.texImage3D(...arguments)}catch(P){dt("WebGLState:",P)}}function q(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function K(P,re){d[P]!==re&&(i.pixelStorei(P,re),d[P]=re)}function $(P){ae.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ae.copy(P))}function le(P){Te.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Te.copy(P))}function X(P,re){let se=l.get(re);se===void 0&&(se=new WeakMap,l.set(re,se));let xe=se.get(P);xe===void 0&&(xe=i.getUniformBlockIndex(re,P.name),i.uniformBlockBinding(re,xe,xe),se.set(P,xe))}function ee(P,re,se){let Se=l.get(re).get(P);c[Se]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,se),c[Se]=se)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,ue={},p={},c={},g=new WeakMap,x=[],m=null,u=!1,f=null,_=null,S=null,y=null,E=null,w=null,v=null,A=new ft(0,0,0),D=0,R=!1,L=null,B=null,Q=null,I=null,Y=null,ae.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:we,disable:Xe,bindFramebuffer:At,drawBuffers:Qe,useProgram:Ve,setBlending:Re,setMaterial:ge,setFlipSided:Ae,setCullFace:fe,setLineWidth:nt,setPolygonOffset:Fe,setScissorTest:rt,activeTexture:ye,bindTexture:_t,unbindTexture:O,compressedTexImage2D:Wt,compressedTexImage3D:gt,texImage2D:M,texImage3D:N,pixelStorei:K,getParameter:q,updateUBOMapping:X,uniformBlockBinding:ee,texStorage2D:V,texStorage3D:b,texSubImage2D:Ut,texSubImage3D:Ce,compressedTexSubImage2D:yt,compressedTexSubImage3D:W,scissor:$,viewport:le,reset:he}}function N_(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,h=new WeakMap,d=new Set,p,g=new WeakMap,x=new Set,m=new FinalizationRegistry(b=>x.delete(b)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,M){return u?new OffscreenCanvas(b,M):Ys("canvas")}function _(b,M,N){let q=1,K=V(b);if((K.width>N||K.height>N)&&(q=N/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let $=Math.floor(q*K.width),le=Math.floor(q*K.height);p===void 0&&(p=f($,le));let X=M?f($,le):p;return X.width=$,X.height=le,X.getContext("2d").drawImage(b,0,0,$,le),ut("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+$+"x"+le+")."),X}else return"data"in b&&ut("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function S(b){return b.generateMipmaps}function y(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,M,N,q,K,$=!1){if(b!==null){if(i[b]!==void 0)return i[b];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let le;q&&(le=e.get("EXT_texture_norm16"),le||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=M;if(M===i.RED&&(N===i.FLOAT&&(X=i.R32F),N===i.HALF_FLOAT&&(X=i.R16F),N===i.UNSIGNED_BYTE&&(X=i.R8),N===i.UNSIGNED_SHORT&&le&&(X=le.R16_EXT),N===i.SHORT&&le&&(X=le.R16_SNORM_EXT)),M===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.R8UI),N===i.UNSIGNED_SHORT&&(X=i.R16UI),N===i.UNSIGNED_INT&&(X=i.R32UI),N===i.BYTE&&(X=i.R8I),N===i.SHORT&&(X=i.R16I),N===i.INT&&(X=i.R32I)),M===i.RG&&(N===i.FLOAT&&(X=i.RG32F),N===i.HALF_FLOAT&&(X=i.RG16F),N===i.UNSIGNED_BYTE&&(X=i.RG8),N===i.UNSIGNED_SHORT&&le&&(X=le.RG16_EXT),N===i.SHORT&&le&&(X=le.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RG8UI),N===i.UNSIGNED_SHORT&&(X=i.RG16UI),N===i.UNSIGNED_INT&&(X=i.RG32UI),N===i.BYTE&&(X=i.RG8I),N===i.SHORT&&(X=i.RG16I),N===i.INT&&(X=i.RG32I)),M===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGB8UI),N===i.UNSIGNED_SHORT&&(X=i.RGB16UI),N===i.UNSIGNED_INT&&(X=i.RGB32UI),N===i.BYTE&&(X=i.RGB8I),N===i.SHORT&&(X=i.RGB16I),N===i.INT&&(X=i.RGB32I)),M===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),N===i.UNSIGNED_INT&&(X=i.RGBA32UI),N===i.BYTE&&(X=i.RGBA8I),N===i.SHORT&&(X=i.RGBA16I),N===i.INT&&(X=i.RGBA32I)),M===i.RGB&&(N===i.UNSIGNED_SHORT&&le&&(X=le.RGB16_EXT),N===i.SHORT&&le&&(X=le.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),M===i.RGBA){let ee=$?Xs:Rt.getTransfer(K);N===i.FLOAT&&(X=i.RGBA32F),N===i.HALF_FLOAT&&(X=i.RGBA16F),N===i.UNSIGNED_BYTE&&(X=ee===kt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&le&&(X=le.RGBA16_EXT),N===i.SHORT&&le&&(X=le.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(b,M){let N;return b?M===null||M===fi||M===Tr?N=i.DEPTH24_STENCIL8:M===ni?N=i.DEPTH32F_STENCIL8:M===vs&&(N=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fi||M===Tr?N=i.DEPTH_COMPONENT24:M===ni?N=i.DEPTH_COMPONENT32F:M===vs&&(N=i.DEPTH_COMPONENT16),N}function A(b,M){return S(b)===!0||b.isFramebufferTexture&&b.minFilter!==xn&&b.minFilter!==Un?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function D(b){let M=new WeakRef(b);n.get(b).__ref=M,x.add(M),m.register(b,M,M)}function R(b){let M=n.get(b).__ref;M!==void 0&&(x.delete(M),m.unregister(M))}function L(b){Q(b.target)}function B(b){I(b.target)}function Q(b){b.removeEventListener("dispose",L),R(b),Z(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function I(b){b.removeEventListener("dispose",B),R(b),oe(b)}function Y(){for(let b of x){let M=b.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):Q(M))}x.clear(),d.clear()}function Z(b){let M=n.get(b);if(M.__webglInit===void 0)return;let N=b.source,q=g.get(N);if(q){let K=q[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(b),Object.keys(q).length===0&&g.delete(N)}n.remove(b)}function z(b){let M=n.get(b);i.deleteTexture(M.__webglTexture);let N=b.source,q=g.get(N);delete q[M.__cacheKey],a.memory.textures--}function oe(b){let M=n.get(b);M.__depthDisposeCallback&&M.__depthDisposeCallback();let N=b.depthTexture;if(N&&N.renderTarget===b&&Q(N),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let $=0;$<M.__webglFramebuffer[K].length;$++)i.deleteFramebuffer(M.__webglFramebuffer[K][$]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=b.textures;for(let K=0,$=q.length;K<$;K++){let le=n.get(q[K]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(q[K])}n.remove(b)}let H=0;function ie(){H=0}function ue(){return H}function _e(b){H=b}function Pe(){let b=H;return b>=r.maxTextures&&ut("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,b}function ae(b){let M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.mipmapsAutoUpdate),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function Te(b,M){let N=n.get(b);if(b.isVideoTexture&&yt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let q=b.image;if(q===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(N,b,M);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+M)}function Be(b,M){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){ge(N,b,M);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+M)}function je(b,M){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){ge(N,b,M);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+M)}function we(b,M){let N=n.get(b);if(b.version>0&&N.__version!==b.version){Ae(N,b,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+M)}let Xe={[Qr]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},At={[xn]:i.NEAREST,[ju]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Qe={[nf]:i.NEVER,[hh]:i.ALWAYS,[rf]:i.LESS,[lh]:i.LEQUAL,[sf]:i.EQUAL,[ch]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function Ve(b,M){if(M.type===ni&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Un||M.magFilter===jo||M.magFilter===ya||M.magFilter===Gi||M.minFilter===Un||M.minFilter===jo||M.minFilter===ya||M.minFilter===Gi)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Xe[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Xe[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Xe[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,At[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,At[M.minFilter]),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Qe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xn||M.minFilter!==ya&&M.minFilter!==Gi||M.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ot(b,M){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",L),D(M));let q=M.source,K=g.get(q);K===void 0&&(K={},g.set(q,K));let $=ae(M);if($!==b.__cacheKey){K[$]===void 0&&(K[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),K[$].usedTimes++;let le=K[b.__cacheKey];le!==void 0&&(K[b.__cacheKey].usedTimes--,le.usedTimes===0&&z(M)),b.__cacheKey=$,b.__webglTexture=K[$].texture}return N}function pe(b,M,N){return Math.floor(Math.floor(b/N)/M)}function Re(b,M,N,q){let $=b.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,N,q,M.data);else{$.sort((P,re)=>P.start-re.start);let le=0;for(let P=1;P<$.length;P++){let re=$[le],se=$[P],xe=re.start+re.count,Se=pe(se.start,M.width,4),be=pe(re.start,M.width,4);se.start<=xe+1&&Se===be&&pe(se.start+se.count-1,M.width,4)===Se?re.count=Math.max(re.count,se.start+se.count-re.start):(++le,$[le]=se)}$.length=le+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let P=0,re=$.length;P<re;P++){let se=$[P],xe=Math.floor(se.start/4),Se=Math.ceil(se.count/4),be=xe%M.width,Ie=Math.floor(xe/M.width),tt=Se,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,be,Ie,tt,Me,N,q,M.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ge(b,M,N){let q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=i.TEXTURE_3D);let K=ot(b,M),$=M.source;t.bindTexture(q,b.__webglTexture,i.TEXTURE0+N);let le=n.get($);if($.version!==le.__version||K===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Me=Rt.getPrimaries(Rt.workingColorSpace),Ye=M.colorSpace===Vi?null:Rt.getPrimaries(M.colorSpace),de=M.colorSpace===Vi||Me===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=_(M.image,!1,r.maxTextureSize);ee=W(M,ee);let he=s.convert(M.format,M.colorSpace),P=s.convert(M.type),re=w(M.internalFormat,he,P,M.normalized,M.colorSpace,M.isVideoTexture);Ve(q,M);let se,xe=M.mipmaps,Se=M.isVideoTexture!==!0,be=le.__version===void 0||K===!0,Ie=$.dataReady,tt=A(M,ee);if(M.isDepthTexture)re=v(M.format===Hi,M.type),be&&(Se?t.texStorage2D(i.TEXTURE_2D,1,re,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,re,ee.width,ee.height,0,he,P,null));else if(M.isDataTexture)if(xe.length>0){Se&&be&&t.texStorage2D(i.TEXTURE_2D,tt,re,xe[0].width,xe[0].height);for(let Me=0,Ye=xe.length;Me<Ye;Me++)se=xe[Me],Se?Ie&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,he,P,se.data):t.texImage2D(i.TEXTURE_2D,Me,re,se.width,se.height,0,he,P,se.data);M.generateMipmaps=!1}else Se?(be&&t.texStorage2D(i.TEXTURE_2D,tt,re,ee.width,ee.height),Ie&&Re(M,ee,he,P)):t.texImage2D(i.TEXTURE_2D,0,re,ee.width,ee.height,0,he,P,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Se&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,re,xe[0].width,xe[0].height,ee.depth);for(let Me=0,Ye=xe.length;Me<Ye;Me++)if(se=xe[Me],M.format!==pi)if(he!==null)if(Se){if(Ie)if(M.layerUpdates.size>0){let de=xh(se.width,se.height,M.format,M.type);for(let ce of M.layerUpdates){let ke=se.data.subarray(ce*de/se.data.BYTES_PER_ELEMENT,(ce+1)*de/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ce,se.width,se.height,1,he,ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,se.width,se.height,ee.depth,he,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,re,se.width,se.height,ee.depth,0,se.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,se.width,se.height,ee.depth,he,P,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,re,se.width,se.height,ee.depth,0,he,P,se.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Se&&be&&t.texStorage2D(i.TEXTURE_2D,tt,re,xe[0].width,xe[0].height);for(let Me=0,Ye=xe.length;Me<Ye;Me++)se=xe[Me],M.format!==pi?he!==null?Se?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,he,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,re,se.width,se.height,0,se.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ie&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,se.width,se.height,he,P,se.data):t.texImage2D(i.TEXTURE_2D,Me,re,se.width,se.height,0,he,P,se.data)}else if(M.isDataArrayTexture)if(Se){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,re,ee.width,ee.height,ee.depth),Ie)if(M.layerUpdates.size>0){let Me=xh(ee.width,ee.height,M.format,M.type);for(let Ye of M.layerUpdates){let de=ee.data.subarray(Ye*Me/ee.data.BYTES_PER_ELEMENT,(Ye+1)*Me/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,ee.width,ee.height,1,he,P,de)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,he,P,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ee.width,ee.height,ee.depth,0,he,P,ee.data);else if(M.isData3DTexture)Se?(be&&t.texStorage3D(i.TEXTURE_3D,tt,re,ee.width,ee.height,ee.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,he,P,ee.data)):t.texImage3D(i.TEXTURE_3D,0,re,ee.width,ee.height,ee.depth,0,he,P,ee.data);else if(M.isFramebufferTexture){if(be)if(Se)t.texStorage2D(i.TEXTURE_2D,tt,re,ee.width,ee.height);else{let Me=ee.width,Ye=ee.height;for(let de=0;de<tt;de++)t.texImage2D(i.TEXTURE_2D,de,re,Me,Ye,0,he,P,null),Me>>=1,Ye>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ee.parentNode!==Me){Me.appendChild(ee),d.add(M),Me.onpaint=Ye=>{let de=Ye.changedElements;for(let ce of d)de.includes(ce.image)&&(ce.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let de=i.RGBA,ce=i.RGBA,ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,de,ce,ke,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Se&&be){let Me=V(xe[0]);t.texStorage2D(i.TEXTURE_2D,tt,re,Me.width,Me.height)}for(let Me=0,Ye=xe.length;Me<Ye;Me++)se=xe[Me],Se?Ie&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,he,P,se):t.texImage2D(i.TEXTURE_2D,Me,re,he,P,se);M.generateMipmaps=!1}else if(Se){if(be){let Me=V(ee);t.texStorage2D(i.TEXTURE_2D,tt,re,Me.width,Me.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,P,ee)}else t.texImage2D(i.TEXTURE_2D,0,re,he,P,ee);S(M)&&M.mipmapsAutoUpdate===!0&&y(q),le.__version=$.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Ae(b,M,N){if(M.image.length!==6)return;let q=ot(b,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);let $=n.get(K);if(K.version!==$.__version||q===!0){t.activeTexture(i.TEXTURE0+N);let le=Rt.getPrimaries(Rt.workingColorSpace),X=M.colorSpace===Vi?null:Rt.getPrimaries(M.colorSpace),ee=M.colorSpace===Vi||le===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,re=[];for(let ce=0;ce<6;ce++)!he&&!P?re[ce]=_(M.image[ce],!0,r.maxCubemapSize):re[ce]=P?M.image[ce].image:M.image[ce],re[ce]=W(M,re[ce]);let se=re[0],xe=s.convert(M.format,M.colorSpace),Se=s.convert(M.type),be=w(M.internalFormat,xe,Se,M.normalized,M.colorSpace),Ie=M.isVideoTexture!==!0,tt=$.__version===void 0||q===!0,Me=K.dataReady,Ye=A(M,se);Ve(i.TEXTURE_CUBE_MAP,M);let de;if(M.isDepthTexture){if(be=v(M.format===Hi,M.type),tt)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,se.width,se.height);else for(let ce=0;ce<6;ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,be,se.width,se.height,0,xe,Se,null)}else if(he){Ie&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,be,se.width,se.height);for(let ce=0;ce<6;ce++){de=re[ce].mipmaps;for(let ke=0;ke<de.length;ke++){let lt=de[ke];M.format!==pi?xe!==null?Ie?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,0,0,lt.width,lt.height,xe,lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,be,lt.width,lt.height,0,lt.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,0,0,lt.width,lt.height,xe,Se,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,be,lt.width,lt.height,0,xe,Se,lt.data)}}}else{if(de=M.mipmaps,Ie&&tt){de.length>0&&Ye++;let ce=V(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,be,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(P){Ie?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,re[ce].width,re[ce].height,xe,Se,re[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,be,re[ce].width,re[ce].height,0,xe,Se,re[ce].data);for(let ke=0;ke<de.length;ke++){let Ht=de[ke].image[ce].image;Ie?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,0,0,Ht.width,Ht.height,xe,Se,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,be,Ht.width,Ht.height,0,xe,Se,Ht.data)}}else{Ie?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,xe,Se,re[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,be,xe,Se,re[ce]);for(let ke=0;ke<de.length;ke++){let lt=de[ke];Ie?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,0,0,xe,Se,lt.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,be,xe,Se,lt.image[ce])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),$.__version=K.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function fe(b,M,N,q,K,$){let le=s.convert(N.format,N.colorSpace),X=s.convert(N.type),ee=w(N.internalFormat,le,X,N.normalized,N.colorSpace),he=n.get(M),P=n.get(N);if(P.__renderTarget=M,!he.__hasExternalTextures){let re=Math.max(1,M.width>>$),se=Math.max(1,M.height>>$);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,$,ee,re,se,M.depth,0,le,X,null):t.texImage2D(K,$,ee,re,se,0,le,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,P.__webglTexture,0,Ut(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,P.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(b,M,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer){let q=M.depthTexture,K=q&&q.isDepthTexture?q.type:null,$=v(M.stencilBuffer,K),le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(M),$,M.width,M.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(M),$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,b)}else{let q=M.textures;for(let K=0;K<q.length;K++){let $=q[K],le=s.convert($.format,$.colorSpace),X=s.convert($.type),ee=w($.internalFormat,le,X,$.normalized,$.colorSpace);Ce(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(M),ee,M.width,M.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(M),ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(b,M,N){let q=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(M.depthTexture);K.__renderTarget=M;let $=q?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||$.width!==M.width||$.height!==M.height)&&($.width=M.width,$.height=M.height,M.depthTexture.needsUpdate=!0),q?we(M.depthTexture,0):Te(M.depthTexture,0);let le=K.__webglTexture,X=Ut(M),ee=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,he=M.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Oi)Ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ee,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,he,ee,le,0);else if(M.depthTexture.format===Hi)Ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ee,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,he,ee,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(b){let M=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){let q=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=q}if(b.depthTexture&&!M.__autoAllocateDepthBuffer)if(N)for(let q=0;q<6;q++)Fe(M.__webglFramebuffer[q],b,q);else b.texture.mipmaps.length>0?Fe(M.__webglFramebuffer[0],b,0):Fe(M.__webglFramebuffer,b,0);else if(N){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=i.createRenderbuffer(),nt(M.__webglDepthbuffer[q],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,$)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),nt(M.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(b,M,N){let q=n.get(b);M!==void 0&&fe(q.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&rt(b)}function _t(b){let M=b.texture,N=n.get(b),q=n.get(M);b.addEventListener("dispose",B),D(b);let K=b.textures,$=b.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=M.version,a.memory.textures++),$){N.__webglFramebuffer=[];for(let X=0;X<6;X++)if(M.mipmaps.length>0){N.__webglFramebuffer[X]=[];for(let ee=0;ee<M.mipmaps.length;ee++)N.__webglFramebuffer[X][ee]=i.createFramebuffer()}else N.__webglFramebuffer[X]=i.createFramebuffer()}else{if(M.mipmaps.length>0){N.__webglFramebuffer=[];for(let X=0;X<M.mipmaps.length;X++)N.__webglFramebuffer[X]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(le)for(let X=0,ee=K.length;X<ee;X++){let he=n.get(K[X]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Ce(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let X=0;X<K.length;X++){let ee=K[X];N.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[X]);let he=s.convert(ee.format,ee.colorSpace),P=s.convert(ee.type),re=w(ee.internalFormat,he,P,ee.normalized,ee.colorSpace,b.isXRRenderTarget===!0),se=Ut(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,re,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,N.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,M);for(let X=0;X<6;X++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)fe(N.__webglFramebuffer[X][ee],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee);else fe(N.__webglFramebuffer[X],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);S(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(le){for(let X=0,ee=K.length;X<ee;X++){let he=K[X],P=n.get(he),re=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(re=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,P.__webglTexture),Ve(re,he),fe(N.__webglFramebuffer,b,he,i.COLOR_ATTACHMENT0+X,re,0),S(he)&&y(re)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(X=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,q.__webglTexture),Ve(X,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)fe(N.__webglFramebuffer[ee],b,M,i.COLOR_ATTACHMENT0,X,ee);else fe(N.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,X,0);S(M)?y(X):M.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&rt(b)}function O(b){let M=b.textures;for(let N=0,q=M.length;N<q;N++){let K=M[N];if(S(K)&&K.mipmapsAutoUpdate===!0){let $=E(b),le=n.get(K).__webglTexture;t.bindTexture($,le),y($),t.unbindTexture()}}}let Wt=[];function gt(b){if(b.samples>0){if(Ce(b)===!1){let M=b.textures,N=b.width,q=b.height,K=i.COLOR_BUFFER_BIT,$=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(b),X=M.length>1;if(X)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let he=0;he<M.length;he++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[he]);let P=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,N,q,0,0,N,q,K,i.NEAREST),c===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+he),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Wt.push($),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,le.__webglColorRenderbuffer[he]);let P=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let M=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ut(b){return Math.min(r.maxSamples,b.samples)}function Ce(b){let M=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(b){let M=a.render.frame;h.get(b)!==M&&(h.set(b,M),b.update())}function W(b,M){let N=b.colorSpace,q=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Ws&&N!==Vi&&(Rt.getTransfer(N)===kt?(q!==pi||K!==On)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",N)),M}function V(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=ie,this.getTextureUnits=ue,this.setTextureUnits=_e,this.setTexture2D=Te,this.setTexture2DArray=Be,this.setTexture3D=je,this.setTextureCube=we,this.rebindTextures=ye,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ce,this.dispose=Y}function U_(i,e){function t(n,r=Vi){let s,a=Rt.getTransfer(r);if(n===On)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===pi)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===ar)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===va||n===Ma||n===Sa||n===ba)if(a===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===ll||n===cl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===Ea||n===ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hl||n===ul)return a===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return s.COMPRESSED_R11_EAC;if(n===pl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return s.COMPRESSED_RG11_EAC;if(n===ml)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===El||n===Tl||n===Al||n===wl||n===Rl||n===Cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Dl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Il)return a===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Nl||n===Ta||n===Ul)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ll)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bi({vertexShader:F_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends yi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,g=null,x=null,m=typeof XRWebGLBinding<"u",u=new Ph,f={},_=t.getContextAttributes(),S=null,y=null,E=[],w=[],v=new Ee,A=null,D=null,R=new Sn;R.viewport=new Kt;let L=new Sn;L.viewport=new Kt;let B=[R,L],Q=new qo,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Te=E[ae];return Te===void 0&&(Te=new is,E[ae]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ae){let Te=E[ae];return Te===void 0&&(Te=new is,E[ae]=Te),Te.getGripSpace()},this.getHand=function(ae){let Te=E[ae];return Te===void 0&&(Te=new is,E[ae]=Te),Te.getHandSpace()};function Z(ae){let Te=w.indexOf(ae.inputSource);if(Te===-1)return;let Be=E[Te];Be!==void 0&&(Be.update(ae.inputSource,ae.frame,l||a),Be.dispatchEvent({type:ae.type,data:ae.inputSource}))}function z(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",oe);for(let ae=0;ae<E.length;ae++){let Te=w[ae];Te!==null&&(w[ae]=null,E[ae].disconnect(Te))}I=null,Y=null,u.reset();for(let ae in f)delete f[ae];if(e.setRenderTarget(S),g=null,p=null,d=null,r=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),D!==null){let ae=D.camera;ae.fov=D.fov,ae.zoom=D.zoom,ae.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",z),r.addEventListener("inputsourceschange",oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,je=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=_.stencil?Hi:Oi,je=_.stencil?Tr:fi);let Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(Xe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Wn(p.textureWidth,p.textureHeight,{format:pi,type:On,depthTexture:new ki(p.textureWidth,p.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Be={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,Be),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Wn(g.framebufferWidth,g.framebufferHeight,{format:pi,type:On,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function oe(ae){for(let Te=0;Te<ae.removed.length;Te++){let Be=ae.removed[Te],je=w.indexOf(Be);je>=0&&(w[je]=null,E[je].disconnect(Be))}for(let Te=0;Te<ae.added.length;Te++){let Be=ae.added[Te],je=w.indexOf(Be);if(je===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=w.length){w.push(Be),je=Xe;break}else if(w[Xe]===null){w[Xe]=Be,je=Xe;break}if(je===-1)break}let we=E[je];we&&we.connect(Be)}}function H(ae,Te){Te===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Te.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let Te=ae.near,Be=ae.far;u.texture!==null&&(u.depthNear>0&&(Te=u.depthNear),u.depthFar>0&&(Be=u.depthFar)),Q.near=L.near=R.near=Te,Q.far=L.far=R.far=Be,(I!==Q.near||Y!==Q.far)&&(r.updateRenderState({depthNear:Q.near,depthFar:Q.far}),I=Q.near,Y=Q.far),Q.layers.mask=ae.layers.mask|6,R.layers.mask=Q.layers.mask&-5,L.layers.mask=Q.layers.mask&-3;let je=ae.parent,we=Q.cameras;H(Q,je);for(let Xe=0;Xe<we.length;Xe++)H(we[Xe],je);Q.projectionMatrix.copy(R.projectionMatrix),Q.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&ae.isPerspectiveCamera&&(D={camera:ae,fov:ae.fov,zoom:ae.zoom}),ie(ae,Q,je)};function ie(ae,Te,Be){Be===null?ae.matrix.copy(Te.matrixWorld):(ae.matrix.copy(Be.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Te.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Te.projectionMatrix),ae.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=So*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(ae){c=ae,p!==null&&(p.fixedFoveation=ae),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ae)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(Q)},this.getCameraTexture=function(ae){return f[ae]};let ue=null;function _e(ae,Te){if(h=Te.getViewerPose(l||a),x=Te,h!==null){let Be=h.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let je=!1;Be.length!==Q.cameras.length&&(Q.cameras.length=0,je=!0);for(let Qe=0;Qe<Be.length;Qe++){let Ve=Be[Qe],ot=null;if(g!==null)ot=g.getViewport(Ve);else{let Re=d.getViewSubImage(p,Ve);ot=Re.viewport,Qe===0&&(e.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(y))}let pe=B[Qe];pe===void 0&&(pe=new Sn,pe.layers.enable(Qe),pe.viewport=new Kt,B[Qe]=pe),pe.matrix.fromArray(Ve.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Ve.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ot.x,ot.y,ot.width,ot.height),Qe===0&&(Q.matrix.copy(pe.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),je===!0&&Q.cameras.push(pe)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){d=n.getBinding();let Qe=d.getDepthInformation(Be[0]);Qe&&Qe.isValid&&Qe.texture&&u.init(Qe,r.renderState)}if(we&&we.includes("camera-access")&&m){e.state.unbindTexture(),d=n.getBinding();for(let Qe=0;Qe<Be.length;Qe++){let Ve=Be[Qe].camera;if(Ve){let ot=f[Ve];ot||(ot=new ia,f[Ve]=ot);let pe=d.getCameraImage(Ve);ot.sourceTexture=pe}}}}for(let Be=0;Be<E.length;Be++){let je=w[Be],we=E[Be];je!==null&&we!==void 0&&we.update(je,Te,l||a)}ue&&ue(ae,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),x=null}let Pe=new Xf;Pe.setAnimationLoop(_e),this.setAnimationLoop=function(ae){ue=ae},this.dispose=function(){}}},O_=new Bt,td=new mt;td.set(-1,0,0,0,1,0,0,0,1);function k_(i,e){function t(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function n(u,f){f.color.getRGB(u.fogColor.value,ph(i)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function r(u,f,_,S,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(u,f):f.isMeshLambertMaterial?(s(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(u,f),d(u,f)):f.isMeshPhongMaterial?(s(u,f),h(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(u,f),p(u,f),f.isMeshPhysicalMaterial&&g(u,f,y)):f.isMeshMatcapMaterial?(s(u,f),x(u,f)):f.isMeshDepthMaterial?s(u,f):f.isMeshDistanceMaterial?(s(u,f),m(u,f)):f.isMeshNormalMaterial?s(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?c(u,f,_,S):f.isSpriteMaterial?l(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,t(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===En&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,t(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===En&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,t(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,t(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let _=e.get(f),S=_.envMap,y=_.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(td),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function c(u,f,_,S){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*_,u.scale.value=S*.5,f.map&&(u.map.value=f.map,t(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function l(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function d(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function p(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function g(u,f,_){u.ior.value=f.ior,f.diffuseRoughness>0&&(u.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.retroreflectivity>0&&(u.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,f){f.matcap&&(u.matcap.value=f.matcap)}function m(u,f){let _=e.get(f).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function z_(i,e,t,n){let r={},s={};function a(_,S){let y=S.program;n.uniformBlockBinding(_,y,r[_.id])}function o(_,S){let y=r[_.id];y===void 0&&(x(_),y=c(_),r[_.id]=y,_.addEventListener("dispose",u));let E=S.program;n.updateUBOMapping(_,E);let w=e.render.frame;s[_.id]!==w&&(l(_),s[_.id]=w)}function c(_){let S=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=r[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,v=y.length;w<v;w++){let A=y[w];if(Array.isArray(A))for(let D=0,R=A.length;D<R;D++)h(A[D],w,D,E);else h(A,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,y,E){if(p(_,S,y,E)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let A=0;for(let D=0;D<v.length;D++){let R=v[D],L=m(R,!0);d(R,_.__data,A),A+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function d(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function p(_,S,y,E){let w=_.value,v=S+"_"+y;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let A=E[v],D=!1;for(let R=0;R<w.length;R++)g(w[R],A,R)===!0&&(D=!0);return D}return g(w,E,v)}function g(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let E=S[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function x(_){let S=_.uniforms,y=0,E=16;for(let v=0,A=S.length;v<A;v++){let D=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,L=D.length;R<L;R++){let B=D[R],Q=Array.isArray(B.value)?B.value:[B.value],I=Array.isArray(S[v])||Array.isArray(B.value),Y=y;for(let z=0,oe=Q.length;z<oe;z++){let H=Q[z],ie=m(H,I),ue=y%E,_e=ue%ie.boundary,Pe=ue+_e;y+=_e,Pe!==0&&E-Pe<ie.storage&&(y+=E-Pe),z===0&&(Y=y),y+=ie.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((y-Y)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Y}}let w=y%E;return w>0&&(y+=E-w),_.__size=y,_.__cache={},this}function m(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function u(_){let S=_.target;S.removeEventListener("dispose",u),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:f}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function H_(){return Ai===null&&(Ai=new ea(G_,16,16,ar,di),Ai.name="DFG_LUT",Ai.minFilter=Un,Ai.magFilter=Un,Ai.wrapS=xi,Ai.wrapT=xi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var kl=class{constructor(e={}){let{canvas:t=lf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:g=On}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let m=g,u=new Set([sl,rl,il]),f=new Set([On,fi,vs,Tr,el,tl]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,w=null,v=[],A=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,B=null,Q=null,I=null,Y=null;this._outputColorSpace=Pn;let Z=0,z=0,oe=null,H=-1,ie=null,ue=new Kt,_e=new Kt,Pe=null,ae=new ft(0),Te=0,Be=t.width,je=t.height,we=1,Xe=null,At=null,Qe=new Kt(0,0,Be,je),Ve=new Kt(0,0,Be,je),ot=!1,pe=new $i,Re=new wo,ge=!1,Ae=!1,fe=new Bt,nt=new k,Fe=new Kt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function _t(){return oe===null?we:1}let O=n;function Wt(T,F){return t.getContext(T,F)}let gt,Ut,Ce,yt,W,V,b,M,N,q,K,$,le,X,ee,he,P,re,se,xe,Se,be,Ie;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ce,!1),O===null){let F="webgl2";if(O=Wt(F,T),O===null)throw Wt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(T){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),dt("WebGLRenderer: "+T.message),T}function tt(){gt=new Qg(O),gt.init(),Se=new U_(O,gt),Ut=new Hg(O,gt,e,Se),Ce=new L_(O,gt),Ut.reversedDepthBuffer&&p&&Ce.buffers.depth.setReversed(!0),Q=O.createFramebuffer(),I=O.createFramebuffer(),Y=O.createFramebuffer(),yt=new nx(O),W=new y_,V=new N_(O,gt,Ce,W,Ut,Se,yt),b=new jg(R),M=new rm(O),be=new zg(O,M),N=new ex(O,M,yt,be),q=new rx(O,N,M,be,yt),re=new ix(O,Ut,V),ee=new Vg(W),K=new __(R,b,gt,Ut,be,ee),$=new k_(R,W),le=new M_,X=new w_(gt),P=new kg(R,b,Ce,q,x,c),he=new D_(R,q,Ut),Ie=new z_(O,yt,Ut,Ce),se=new Gg(O,gt,yt),xe=new tx(O,gt,yt),yt.programs=K.programs,R.capabilities=Ut,R.extensions=gt,R.properties=W,R.renderLists=le,R.shadowMap=he,R.state=Ce,R.info=yt}m!==On&&(D=new ax(m,t.width,t.height,o,r,s));let Me=new Dh(R,O);this.xr=Me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(T){T!==void 0&&(we=T,this.setSize(Be,je,!1))},this.getSize=function(T){return T.set(Be,je)},this.setSize=function(T,F,ne=!0){if(Me.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=T,je=F,t.width=Math.floor(T*we),t.height=Math.floor(F*we),ne===!0&&(t.style.width=T+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Be*we,je*we).floor()},this.setDrawingBufferSize=function(T,F,ne){Be=T,je=F,we=ne,t.width=Math.floor(T*ne),t.height=Math.floor(F*ne),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(m===On){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ue)},this.getViewport=function(T){return T.copy(Qe)},this.setViewport=function(T,F,ne,J){T.isVector4?Qe.set(T.x,T.y,T.z,T.w):Qe.set(T,F,ne,J),Ce.viewport(ue.copy(Qe).multiplyScalar(_t()).round())},this.getScissor=function(T){return T.copy(Ve)},this.setScissor=function(T,F,ne,J){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,F,ne,J),Ce.scissor(_e.copy(Ve).multiplyScalar(_t()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){Ce.setScissorTest(ot=T)},this.setOpaqueSort=function(T){Xe=T},this.setTransparentSort=function(T){At=T},this.getClearColor=function(T){return T.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,ne=!0){let J=0;if(T){let te=!1;if(oe!==null){let Ne=oe.texture.format;te=u.has(Ne)}if(te){let Ne=oe.texture.type,Ze=f.has(Ne),Le=P.getClearColor(),ze=P.getClearAlpha(),et=Le.r,pt=Le.g,Mt=Le.b;Ze?(_[0]=et,_[1]=pt,_[2]=Mt,_[3]=ze,O.clearBufferuiv(O.COLOR,0,_)):(S[0]=et,S[1]=pt,S[2]=Mt,S[3]=ze,O.clearBufferiv(O.COLOR,0,S))}else J|=O.COLOR_BUFFER_BIT}F&&(J|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),P.dispose(),le.dispose(),X.dispose(),V.dispose(),W.dispose(),b.dispose(),q.dispose(),N.dispose(),be.dispose(),Ie.dispose(),K.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",j),Me.removeEventListener("sessionend",me),We.stop()};function Ye(T){T.preventDefault(),qs("WebGLRenderer: Context Lost."),L=!0}function de(){qs("WebGLRenderer: Context Restored."),L=!1;let T=yt.autoReset,F=he.enabled,ne=he.autoUpdate,J=he.needsUpdate,te=he.type;tt(),yt.autoReset=T,he.enabled=F,he.autoUpdate=ne,he.needsUpdate=J,he.type=te}function ce(T){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ke(T){let F=T.target;F.removeEventListener("dispose",ke),lt(F)}function lt(T){Ht(T),W.remove(T)}function Ht(T){let F=W.get(T).programs;F!==void 0&&(F.forEach(function(ne){K.releaseProgram(ne)}),T.isShaderMaterial&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,ne,J,te,Ne){F===null&&(F=rt);let Ze=te.isMesh&&te.matrixWorld.determinantAffine()<0,Le=cr(T,F,ne,J,te);Ce.setMaterial(J,Ze);let ze=ne.index,et=1;if(J.wireframe===!0){if(ze=N.getWireframeAttribute(ne),ze===void 0)return;et=2}let pt=ne.drawRange,Mt=ne.attributes.position,Je=pt.start*et,Et=(pt.start+pt.count)*et;Ne!==null&&(Je=Math.max(Je,Ne.start*et),Et=Math.min(Et,(Ne.start+Ne.count)*et)),ze!==null?(Je=Math.max(Je,0),Et=Math.min(Et,ze.count)):Mt!=null&&(Je=Math.max(Je,0),Et=Math.min(Et,Mt.count));let Jt=Et-Je;if(Jt<0||Jt===1/0)return;be.setup(te,J,Le,ne,ze);let Vt,zt=se;if(ze!==null&&(Vt=M.get(ze),zt=xe,zt.setIndex(Vt)),te.isMesh)J.wireframe===!0?(Ce.setLineWidth(J.wireframeLinewidth*_t()),zt.setMode(O.LINES)):zt.setMode(O.TRIANGLES);else if(te.isLine){let pn=J.linewidth;pn===void 0&&(pn=1),Ce.setLineWidth(pn*_t()),te.isLineSegments?zt.setMode(O.LINES):te.isLineLoop?zt.setMode(O.LINE_LOOP):zt.setMode(O.LINE_STRIP)}else te.isPoints?zt.setMode(O.POINTS):te.isSprite&&zt.setMode(O.TRIANGLES);if(te.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))zt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let pn=te._multiDrawStarts,$e=te._multiDrawCounts,mn=te._multiDrawCount,It=ze?M.get(ze).bytesPerElement:1,wn=W.get(J).currentProgram.getUniforms();for(let on=0;on<mn;on++)wn.setValue(O,"_gl_DrawID",on),zt.render(pn[on]/It,$e[on])}else if(te.isInstancedMesh)zt.renderInstances(Je,Jt,te.count);else if(ne.isInstancedBufferGeometry){let pn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,$e=Math.min(ne.instanceCount,pn);zt.renderInstances(Je,Jt,$e)}else zt.render(Je,Jt)};function tn(T,F,ne,J){B!==null&&T.isNodeMaterial&&B.setObject(J,T),ge===!0&&ee.setState(T,ne,!1),T.transparent===!0&&T.side===ti&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,Tn(T,F,J),T.side=sr,T.needsUpdate=!0,Tn(T,F,J),T.side=ti):Tn(T,F,J)}this.compile=function(T,F,ne=null){ne===null&&(ne=T),B!==null&&B.renderStart(T,F,ne),w=X.get(ne),w.init(F),A.push(w),ne.traverseVisible(function(te){te.isLight&&te.layers.test(F.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),T!==ne&&T.traverseVisible(function(te){te.isLight&&te.layers.test(F.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Ae=this.localClippingEnabled,ge=ee.init(this.clippingPlanes,Ae),ge===!0&&ee.setGlobalState(this.clippingPlanes,F),B!==null&&he.render(w.state.shadowsArray,ne,F);let J=new Set;return T.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ne=te.material;if(Ne)if(Array.isArray(Ne))for(let Ze=0;Ze<Ne.length;Ze++){let Le=Ne[Ze];tn(Le,ne,F,te),J.add(Le)}else tn(Ne,ne,F,te),J.add(Ne)}),w=A.pop(),B!==null&&B.renderEnd(),J},this.compileAsync=function(T,F,ne=null){let J=this.compile(T,F,ne);return new Promise(te=>{function Ne(){if(J.forEach(function(Ze){let ze=W.get(Ze).currentProgram;(ze===void 0||ze.isReady())&&J.delete(Ze)}),J.size===0){te(T);return}setTimeout(Ne,10)}gt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Ot=null;function C(T){Ot&&Ot(T)}function j(){We.stop()}function me(){We.start()}let We=new Xf;We.setAnimationLoop(C),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(T){Ot=T,Me.setAnimationLoop(T),T===null?We.stop():We.start()},Me.addEventListener("sessionstart",j),Me.addEventListener("sessionend",me),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(T,F);let ne=Me.enabled===!0&&Me.isPresenting===!0,J=D!==null&&(oe===null||ne)&&D.begin(R,oe);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(F),F=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,oe),w=X.get(T,A.length),w.init(F),w.state.textureUnits=V.getTextureUnits(),A.push(w),fe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Re.setFromArrayCamera(F):pe.setFromProjectionMatrix(fe,$n,F.reversedDepth),Ae=this.localClippingEnabled,ge=ee.init(this.clippingPlanes,Ae),E=le.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ze=R.xr.getDepthSensingMesh();Ze!==null&&ht(Ze,F,-1/0,R.sortObjects)}ht(T,F,0,R.sortObjects),E.finish(),B!==null&&B.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Xe,At),ye=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ye&&P.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ee.beginShadows();let te=w.state.shadowsArray;if(he.render(te,T,F),ge===!0&&ee.endShadows(),(J&&D.hasRenderPass())===!1){let Ze=E.opaque,Le=E.transmissive;if(w.setupLights(),F.isArrayCamera){let ze=F.cameras;if(Le.length>0)for(let et=0,pt=ze.length;et<pt;et++){let Mt=ze[et];bt(Ze,Le,T,Mt)}ye&&P.render(T);for(let et=0,pt=ze.length;et<pt;et++){let Mt=ze[et];Pt(E,T,Mt,Mt.viewport)}}else Le.length>0&&bt(Ze,Le,T,F),ye&&P.render(T),Pt(E,T,F)}oe!==null&&z===0&&(V.updateMultisampleRenderTarget(oe),V.updateRenderTargetMipmap(oe)),J&&D.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),be.resetDefaultState(),H=-1,ie=null,A.pop(),A.length>0?(w=A[A.length-1],V.setTextureUnits(w.state.textureUnits),ge===!0&&ee.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,B!==null&&B.renderEnd()};function ht(T,F,ne,J){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ze=F.isArrayCamera?Re:pe;if(!T.frustumCulled||T.intersectsFrustum(Ze)){J&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(fe);let Le=q.update(T),ze=T.material;ze.visible&&E.push(T,Le,ze,ne,Fe.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Ze=F.isArrayCamera?Re:pe;if(!T.frustumCulled||T.intersectsFrustum(Ze)){let Le=q.update(T),ze=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Fe.copy(Le.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(fe)),Array.isArray(ze)){let et=Le.groups;for(let pt=0,Mt=et.length;pt<Mt;pt++){let Je=et[pt],Et=ze[Je.materialIndex];Et&&Et.visible&&E.push(T,Le,Et,ne,Fe.z,Je,F)}}else ze.visible&&E.push(T,Le,ze,ne,Fe.z,null,F)}}}let Ne=T.children;for(let Ze=0,Le=Ne.length;Ze<Le;Ze++)ht(Ne[Ze],F,ne,J)}function Pt(T,F,ne,J){let{opaque:te,transmissive:Ne,transparent:Ze}=T;w.setupLightsView(ne),ge===!0&&ee.setGlobalState(R.clippingPlanes,ne),J&&Ce.viewport(ue.copy(J)),te.length>0&&Ct(te,F,ne),Ne.length>0&&Ct(Ne,F,ne),Ze.length>0&&Ct(Ze,F,ne),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function bt(T,F,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let Je=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new Wn(1,1,{generateMipmaps:!0,type:Je?di:On,minFilter:Gi,samples:Math.max(4,Ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Ne=w.state.transmissionRenderTarget[J.id],Ze=J.viewport||ue;Ne.setSize(Ze.z*R.transmissionResolutionScale,Ze.w*R.transmissionResolutionScale);let Le=R.getRenderTarget(),ze=R.getActiveCubeFace(),et=R.getActiveMipmapLevel();R.setRenderTarget(Ne),R.getClearColor(ae),Te=R.getClearAlpha(),Te<1&&R.setClearColor(16777215,.5),R.clear(),ye&&P.render(ne);let pt=R.toneMapping;R.toneMapping=Ti;let Mt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),ge===!0&&ee.setGlobalState(R.clippingPlanes,J),Ct(T,ne,J),V.updateMultisampleRenderTarget(Ne),V.updateRenderTargetMipmap(Ne),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Et=0,Jt=F.length;Et<Jt;Et++){let Vt=F[Et],{object:zt,geometry:pn,material:$e,group:mn}=Vt;if($e.side===ti&&zt.layers.test(J.layers)){let It=$e.side;$e.side=En,$e.needsUpdate=!0,nn(zt,ne,J,pn,$e,mn),$e.side=It,$e.needsUpdate=!0,Je=!0}}Je===!0&&(V.updateMultisampleRenderTarget(Ne),V.updateRenderTargetMipmap(Ne))}R.setRenderTarget(Le,ze,et),R.setClearColor(ae,Te),Mt!==void 0&&(J.viewport=Mt),R.toneMapping=pt}function Ct(T,F,ne){let J=F.isScene===!0?F.overrideMaterial:null;for(let te=0,Ne=T.length;te<Ne;te++){let Ze=T[te],{object:Le,geometry:ze,group:et}=Ze,pt=Ze.material;pt.allowOverride===!0&&J!==null&&(pt=J),Le.layers.test(ne.layers)&&nn(Le,F,ne,ze,pt,et)}}function nn(T,F,ne,J,te,Ne){B!==null&&te.isNodeMaterial&&B.setObject(T,te),T.onBeforeRender(R,F,ne,J,te,Ne),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),te.onBeforeRender(R,F,ne,J,T,Ne),te.transparent===!0&&te.side===ti&&te.forceSinglePass===!1?(te.side=En,te.needsUpdate=!0,R.renderBufferDirect(ne,F,J,te,T,Ne),te.side=sr,te.needsUpdate=!0,R.renderBufferDirect(ne,F,J,te,T,Ne),te.side=ti):R.renderBufferDirect(ne,F,J,te,T,Ne),T.onAfterRender(R,F,ne,J,te,Ne)}function un(T){let F=0;for(let ne of T)ne.texture!==null&&F++;return F}function Tn(T,F,ne){F.isScene!==!0&&(F=rt);let J=W.get(T),te=w.state.lights,Ne=w.state.shadowsArray,Ze=te.state.version,Le=K.getParameters(T,te.state,Ne,F,ne,w.state.lightProbeGridArray),ze=K.getProgramCacheKey(Le),et=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,J.fog=F.fog;let pt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;J.envMap=b.get(T.envMap||J.environment,pt),J.envMapRotation=J.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,et===void 0&&(T.addEventListener("dispose",ke),et=new Map,J.programs=et,J.programVariants=new Map);let Mt=et.get(ze);if(Mt!==void 0){if(J.currentProgram===Mt&&J.lightsStateVersion===Ze)return si(T,Le),Mt}else Le.uniforms=K.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,ne,Le),T.onBeforeCompile(Le,R),Mt=K.acquireProgram(Le,ze),et.set(ze,Mt),J.uniforms=Le.uniforms;let Je=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Je.clippingPlanes=ee.uniform),si(T,Le),J.needsLights=ql(T),J.lightsStateVersion=Ze,J.needsLights&&(Je.ambientLightColor.value=te.state.ambient,Je.lightProbe.value=te.state.probe,Je.sunLights.value=te.state.sun,Je.sunLightShadows.value=te.state.sunShadow,Je.directionalLights.value=te.state.directional,Je.directionalLightShadows.value=te.state.directionalShadow,Je.spotLights.value=te.state.spot,Je.spotLightShadows.value=te.state.spotShadow,Je.rectAreaLights.value=te.state.rectArea,Je.ltc_1.value=te.state.rectAreaLTC1,Je.ltc_2.value=te.state.rectAreaLTC2,Je.pointLights.value=te.state.point,Je.pointLightShadows.value=te.state.pointShadow,Je.hemisphereLights.value=te.state.hemi,Je.sunShadowMatrix.value=te.state.sunShadowMatrix,Je.sunShadowCascade.value=te.state.sunShadowCascade,Je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Je.spotLightMatrix.value=te.state.spotLightMatrix,Je.spotLightMap.value=te.state.spotLightMap,Je.pointShadowMatrix.value=te.state.pointShadowMatrix),J.numLightProbeGrids=un(w.state.lightProbeGridArray),J.currentProgram=Mt,J.uniformsList=null,Mt}function An(T,F,ne,J,te){let Ne=W.get(T),Ze=Ne.currentProgram.id+","+J+","+te,Le=Ne.programVariants.get(Ze);return Le===void 0?(Le=Tn(T,F,ne),Ne.programVariants.set(Ze,Le)):(Ne.currentProgram=Le,Ne.uniformsList=null,Ne.outputColorSpace=J,Ne.toneMapping=te),Le}function Ri(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Ms.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function si(T,F){let ne=W.get(T);ne.outputColorSpace=F.outputColorSpace,ne.batching=F.batching,ne.batchingColor=F.batchingColor,ne.instancing=F.instancing,ne.instancingColor=F.instancingColor,ne.instancingMorph=F.instancingMorph,ne.skinning=F.skinning,ne.morphTargets=F.morphTargets,ne.morphNormals=F.morphNormals,ne.morphColors=F.morphColors,ne.morphTargetsCount=F.morphTargetsCount,ne.numClippingPlanes=F.numClippingPlanes,ne.numIntersection=F.numClipIntersection,ne.vertexAlphas=F.vertexAlphas,ne.vertexTangents=F.vertexTangents,ne.toneMapping=F.toneMapping}function cr(T,F,ne,J,te){F.isScene!==!0&&(F=rt),V.resetTextureUnits();let Ne=F.fog,Ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?F.environment:null,Le=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Rt.workingColorSpace,ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,et=b.get(J.envMap||Ze,ze),pt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Mt=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Je=!!ne.morphAttributes.position,Et=!!ne.morphAttributes.normal,Jt=!!ne.morphAttributes.color,Vt=Ti;J.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Vt=R.toneMapping);let zt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,pn=zt!==void 0?zt.length:0,$e=W.get(J),mn=w.state.lights;if(ge===!0&&(Ae===!0||T!==ie)){let Xt=T===ie&&J.id===H;ee.setState(J,T,Xt)}let It=!1,wn=!1;J.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==mn.state.version||te.isBatchedMesh&&$e.batching===!1||!te.isBatchedMesh&&$e.batching===!0||te.isBatchedMesh&&$e.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&$e.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&$e.instancing===!1||!te.isInstancedMesh&&$e.instancing===!0||te.isSkinnedMesh&&$e.skinning===!1||!te.isSkinnedMesh&&$e.skinning===!0||te.isInstancedMesh&&$e.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&$e.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&$e.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&$e.instancingMorph===!1&&te.morphTexture!==null||$e.envMap!==et||J.fog===!0&&$e.fog!==Ne||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ee.numPlanes||$e.numIntersection!==ee.numIntersection)||$e.vertexAlphas!==pt||$e.vertexTangents!==Mt||$e.morphTargets!==Je||$e.morphNormals!==Et||$e.morphColors!==Jt||$e.morphTargetsCount!==pn||$e.numLightProbeGrids!==un(w.state.lightProbeGridArray)?It=!0:($e.outputColorSpace!==Le||$e.toneMapping!==Vt)&&(wn=!0):(It=!0,$e.__version=J.version);let on=$e.currentProgram;(It===!0||wn===!0)&&(on=wn===!0?An(J,F,te,Le,Vt):Tn(J,F,te),B&&J.isNodeMaterial&&B.onUpdateProgram(J,on,$e));let hr=!1,zn=!1,ai=!1,wt=on.getUniforms(),rn=$e.uniforms;if(Ce.useProgram(on.program)&&(hr=!0,zn=!0,ai=!0),J.id!==H&&(H=J.id,zn=!0),hr||ie!==T){Ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),wt.setValue(O,"projectionMatrix",T.projectionMatrix),wt.setValue(O,"viewMatrix",T.matrixWorldInverse);let ln=wt.map.cameraPosition;ln!==void 0&&ln.setValue(O,nt.setFromMatrixPosition(T.matrixWorld)),Ut.logarithmicDepthBuffer&&wt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),ie!==T&&(ie=T,zn=!0,ai=!0)}if($e.needsLights&&(mn.state.sunShadowMap.length>0&&wt.setValue(O,"sunShadowMap",mn.state.sunShadowMap,V),mn.state.directionalShadowMap.length>0&&wt.setValue(O,"directionalShadowMap",mn.state.directionalShadowMap,V),mn.state.spotShadowMap.length>0&&wt.setValue(O,"spotShadowMap",mn.state.spotShadowMap,V),mn.state.pointShadowMap.length>0&&wt.setValue(O,"pointShadowMap",mn.state.pointShadowMap,V)),te.isSkinnedMesh){wt.setOptional(O,te,"bindMatrix"),wt.setOptional(O,te,"bindMatrixInverse");let Xt=te.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),wt.setValue(O,"boneTexture",Xt.boneTexture,V))}te.isBatchedMesh&&(wt.setOptional(O,te,"batchingTexture"),wt.setValue(O,"batchingTexture",te._matricesTexture,V),wt.setOptional(O,te,"batchingIdTexture"),wt.setValue(O,"batchingIdTexture",te._indirectTexture,V),wt.setOptional(O,te,"batchingColorTexture"),te._colorsTexture!==null&&wt.setValue(O,"batchingColorTexture",te._colorsTexture,V));let Ln=ne.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&re.update(te,ne,on),(zn||$e.receiveShadow!==te.receiveShadow)&&($e.receiveShadow=te.receiveShadow,wt.setValue(O,"receiveShadow",te.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=H_()),zn){if(wt.setValue(O,"toneMappingExposure",R.toneMappingExposure),$e.needsLights&&Rr(rn,ai),Ne&&J.fog===!0&&$.refreshFogUniforms(rn,Ne),$.refreshMaterialUniforms(rn,J,we,je,w.state.transmissionRenderTarget[T.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Xt=y,ln=0;for(let Kn of w.state.lightProbeGridArray)Kn.texture!==null&&(Xt.textures[ln]=Kn.texture,Xt.min[ln]=Kn.boundingBox.min,Xt.max[ln]=Kn.boundingBox.max,Xt.resolution[ln]=Kn.resolution,ln++);for(let Kn in Xt)Xt[Kn].length=ln;rn.probesSH.value=Xt.textures,rn.probesMin.value=Xt.min,rn.probesMax.value=Xt.max,rn.probesResolution.value=Xt.resolution}Ms.upload(O,Ri($e),rn,V)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ms.upload(O,Ri($e),rn,V),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(O,"center",te.center),wt.setValue(O,"modelViewMatrix",te.modelViewMatrix),wt.setValue(O,"normalMatrix",te.normalMatrix),wt.setValue(O,"modelMatrix",te.matrixWorld),J.uniformsGroups!==void 0){let Xt=J.uniformsGroups;for(let ln=0,Kn=Xt.length;ln<Kn;ln++){let ur=Xt[ln];Ie.update(ur,on),Ie.bind(ur,on)}}return on}function Rr(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function ql(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(T,F,ne){let J=W.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),W.get(T.texture).__webglTexture=F,W.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let ne=W.get(T);ne.__webglFramebuffer=F,ne.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,ne=0){oe=T,Z=F,z=ne;let J=null,te=!1,Ne=!1;if(T){let Le=W.get(T);if(Le.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(O.FRAMEBUFFER,Le.__webglFramebuffer),ue.copy(T.viewport),_e.copy(T.scissor),Pe=T.scissorTest,Ce.viewport(ue),Ce.scissor(_e),Ce.setScissorTest(Pe),H=-1;return}else if(Le.__webglFramebuffer===void 0)V.setupRenderTarget(T);else if(Le.__hasExternalTextures)V.rebindTextures(T,W.get(T.texture).__webglTexture,W.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let pt=T.depthTexture;if(Le.__boundDepthTexture!==pt){if(pt!==null&&W.has(pt)&&(T.width!==pt.image.width||T.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ne=!0);let et=W.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(et[F])?J=et[F][ne]:J=et[F],te=!0):T.samples>0&&V.useMultisampledRTT(T)===!1?J=W.get(T).__webglMultisampledFramebuffer:Array.isArray(et)?J=et[ne]:J=et,ue.copy(T.viewport),_e.copy(T.scissor),Pe=T.scissorTest}else ue.copy(Qe).multiplyScalar(we).floor(),_e.copy(Ve).multiplyScalar(we).floor(),Pe=ot;if(ne!==0&&(J=Q),Ce.bindFramebuffer(O.FRAMEBUFFER,J)&&Ce.drawBuffers(T,J),Ce.viewport(ue),Ce.scissor(_e),Ce.setScissorTest(Pe),te){let Le=W.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Le.__webglTexture,ne)}else if(Ne){let Le=F;for(let ze=0;ze<T.textures.length;ze++){let et=W.get(T.textures[ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ze,et.__webglTexture,ne,Le)}}else if(T!==null&&ne!==0){let Le=W.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Le.__webglTexture,ne)}H=-1};function Na(T){let F=W.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Ut.textureFormatReadable(T.format),F.__typeReadable=Ut.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,ne,J,te,Ne,Ze,Le=0){if(!(T&&T.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=W.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ze!==void 0&&(ze=ze[Ze],Array.isArray(ze)&&(ze=ze[0])),ze){Ce.bindFramebuffer(O.FRAMEBUFFER,ze);try{let et=T.textures[Le],pt=et.format,Mt=et.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);let Je=Na(et);if(Je.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-J&&ne>=0&&ne<=T.height-te&&O.readPixels(F,ne,J,te,Se.convert(pt),Se.convert(Mt),Ne)}finally{let et=oe!==null?W.get(oe).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(T,F,ne,J,te,Ne,Ze,Le=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=W.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ze!==void 0&&(ze=ze[Ze],Array.isArray(ze)&&(ze=ze[0])),ze)if(F>=0&&F<=T.width-J&&ne>=0&&ne<=T.height-te){Ce.bindFramebuffer(O.FRAMEBUFFER,ze);let et=T.textures[Le],pt=et.format,Mt=et.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);let Je=Na(et);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Et),O.bufferData(O.PIXEL_PACK_BUFFER,Ne.byteLength,O.STREAM_READ),O.readPixels(F,ne,J,te,Se.convert(pt),Se.convert(Mt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Jt=oe!==null?W.get(oe).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,Jt);let Vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hf(O,Vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ne),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Et),O.deleteSync(Vt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,ne=0){let J=Math.pow(2,-ne),te=Math.floor(T.image.width*J),Ne=Math.floor(T.image.height*J),Ze=F!==null?F.x:0,Le=F!==null?F.y:0;V.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,ne,0,0,Ze,Le,te,Ne),Ce.unbindTexture()},this.copyTextureToTexture=function(T,F,ne=null,J=null,te=0,Ne=0){let Ze,Le,ze,et,pt,Mt,Je,Et,Jt,Vt=T.isCompressedTexture?T.mipmaps[Ne]:T.image;if(ne!==null)Ze=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,ze=ne.isBox3?ne.max.z-ne.min.z:1,et=ne.min.x,pt=ne.min.y,Mt=ne.isBox3?ne.min.z:0;else{let wt=Math.pow(2,-te);Ze=Math.floor(Vt.width*wt),Le=Math.floor(Vt.height*wt),T.isDataArrayTexture?ze=Vt.depth:T.isData3DTexture?ze=Math.floor(Vt.depth*wt):ze=1,et=0,pt=0,Mt=0}J!==null?(Je=J.x,Et=J.y,Jt=J.z):(Je=0,Et=0,Jt=0);let zt=Se.convert(F.format),pn=Se.convert(F.type),$e;F.isData3DTexture?(V.setTexture3D(F,0),$e=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(V.setTexture2DArray(F,0),$e=O.TEXTURE_2D_ARRAY):(V.setTexture2D(F,0),$e=O.TEXTURE_2D),Ce.activeTexture(O.TEXTURE0),Ce.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),Ce.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Ce.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let mn=Ce.getParameter(O.UNPACK_ROW_LENGTH),It=Ce.getParameter(O.UNPACK_IMAGE_HEIGHT),wn=Ce.getParameter(O.UNPACK_SKIP_PIXELS),on=Ce.getParameter(O.UNPACK_SKIP_ROWS),hr=Ce.getParameter(O.UNPACK_SKIP_IMAGES);Ce.pixelStorei(O.UNPACK_ROW_LENGTH,Vt.width),Ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vt.height),Ce.pixelStorei(O.UNPACK_SKIP_PIXELS,et),Ce.pixelStorei(O.UNPACK_SKIP_ROWS,pt),Ce.pixelStorei(O.UNPACK_SKIP_IMAGES,Mt);let zn=T.isDataArrayTexture||T.isData3DTexture,ai=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let wt=W.get(T),rn=W.get(F),Ln=W.get(wt.__renderTarget),Xt=W.get(rn.__renderTarget);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let ln=0;ln<ze;ln++)zn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,W.get(T).__webglTexture,te,Mt+ln),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,W.get(F).__webglTexture,Ne,Jt+ln)),O.blitFramebuffer(et,pt,et+Ze,pt+Le,Je,Et,Je+Ze,Et+Le,O.DEPTH_BUFFER_BIT,O.NEAREST);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(te!==0||T.isRenderTargetTexture||W.has(T)){let wt=W.get(T),rn=W.get(F);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,I),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Y);for(let Ln=0;Ln<ze;Ln++)zn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.__webglTexture,te,Mt+Ln):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,te),ai?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,Ne,Jt+Ln):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,Ne),te!==0?O.blitFramebuffer(et,pt,et+Ze,pt+Le,Je,Et,Je+Ze,Et+Le,O.COLOR_BUFFER_BIT,O.NEAREST):ai?O.copyTexSubImage3D($e,Ne,Je,Et,Jt+Ln,et,pt,Ze,Le):O.copyTexSubImage2D($e,Ne,Je,Et,et,pt,Ze,Le);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ai?T.isDataTexture||T.isData3DTexture?O.texSubImage3D($e,Ne,Je,Et,Jt,Ze,Le,ze,zt,pn,Vt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D($e,Ne,Je,Et,Jt,Ze,Le,ze,zt,Vt.data):O.texSubImage3D($e,Ne,Je,Et,Jt,Ze,Le,ze,zt,pn,Vt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ne,Je,Et,Ze,Le,zt,pn,Vt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ne,Je,Et,Vt.width,Vt.height,zt,Vt.data):O.texSubImage2D(O.TEXTURE_2D,Ne,Je,Et,Ze,Le,zt,pn,Vt);Ce.pixelStorei(O.UNPACK_ROW_LENGTH,mn),Ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,It),Ce.pixelStorei(O.UNPACK_SKIP_PIXELS,wn),Ce.pixelStorei(O.UNPACK_SKIP_ROWS,on),Ce.pixelStorei(O.UNPACK_SKIP_IMAGES,hr),Ne===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap($e),Ce.unbindTexture()},this.initRenderTarget=function(T){W.get(T).__webglFramebuffer===void 0&&V.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?V.setTextureCube(T,0):T.isData3DTexture?V.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?V.setTexture2DArray(T,0):V.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){Z=0,z=0,oe=null,Ce.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Pa=new k;function ii(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;Pa.copy(e),Pa[n]=0,Pa.normalize();let l=.5*a/(a+o),h=1-Pa.angleTo(i)/c;return Math.sign(Pa[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Hl=class i extends _n{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new k,l=new k,h=new k(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,p=this.attributes.normal.array,g=this.attributes.uv.array,x=d.length/6,m=new k,u=.5/a;for(let f=0,_=0;f<d.length;f+=3,_+=2)switch(c.fromArray(d,f),l.copy(c),l.x-=Math.sign(l.x)*u,l.y-=Math.sign(l.y)*u,l.z-=Math.sign(l.z)*u,l.normalize(),d[f+0]=h.x*Math.sign(c.x)+l.x*s,d[f+1]=h.y*Math.sign(c.y)+l.y*s,d[f+2]=h.z*Math.sign(c.z)+l.z*s,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/x)){case 0:m.set(1,0,0),g[_+0]=ii(m,l,"z","y",s,n),g[_+1]=1-ii(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),g[_+0]=1-ii(m,l,"z","y",s,n),g[_+1]=1-ii(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),g[_+0]=1-ii(m,l,"x","z",s,e),g[_+1]=ii(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),g[_+0]=1-ii(m,l,"x","z",s,e),g[_+1]=1-ii(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),g[_+0]=1-ii(m,l,"x","y",s,e),g[_+1]=1-ii(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),g[_+0]=ii(m,l,"x","y",s,e),g[_+1]=1-ii(m,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Vl=class extends Ji{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new _n;e.deleteAttribute("uv");let t=new Ei({side:En}),n=new Ei,r=new ga(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new St(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Xn(e,n,6),o=new an;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new St(e,Es(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new St(e,Es(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new St(e,Es(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new St(e,Es(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let p=new St(e,Es(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new St(e,Es(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Es(i){return new hn({color:0,emissive:16777215,emissiveIntensity:i})}function Wl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new Qt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],p=0,g=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(d.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(t){let h=0,d=[];for(let p=0;p<i.length;++p){let g=i[p].index;for(let x=0;x<g.count;++x)d.push(g.getX(x)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(let h in s){let d=nd(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){let g=[];for(let m=0;m<a[h].length;++m)g.push(a[h][m][p]);let x=nd(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function nd(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new bn(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let p=0,g=h.count;p<g;p++)for(let x=0;x<t;x++){let m=h.getComponent(p,x);o.setComponent(p+d,x,m)}}else a.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var Oe=1/50,wr=(i,e,t)=>new k(i,e,t);function id(i){let e=i>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}var Lh=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Nt=(i,e={})=>new Ei(Object.assign({color:i,roughness:.6,metalness:0},e));function lr(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(e.clone().multiply(r.matrixWorld)),t.has(r.material)||t.set(r.material,[]),t.get(r.material).push(s)});let n=new Dt;return t.forEach((r,s)=>{let a=new St(Wl(r),s);a.castShadow=!s.transparent,a.receiveShadow=!s.transparent,s.transparent&&(a.renderOrder=2),n.add(a)}),n}function en(i){return Wl(i.map(([e,t])=>{e=e.index?e.toNonIndexed():e,e.deleteAttribute("uv"),e.clearGroups();let n=new ft(t),r=e.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=n.r,s[a*3+1]=n.g,s[a*3+2]=n.b;return e.setAttribute("color",new bn(s,3)),e}))}var Yl=i=>.2126*i.r+.7152*i.g+.0722*i.b,qt=(i,e,t,n,r,s,a=1,o=1,c=1)=>new _n(i,e,t,a,o,c).translate(n,r,s);function G(i,e,t,n=0,r=0,s=0,a=0,o=0,c=0){let l=new St(e,t);return l.position.set(n,r,s),l.rotation.set(a,o,c),i.add(l),l}var Ue=(i,e,t,n=.05)=>new Hl(i,e,t,1,Math.min(n,i/2.01,e/2.01,t/2.01)),Ke=(i,e,t,n=16)=>new zi(i,e,t,n);function mi(i){let e=new ei;return i.forEach((t,n)=>{n?t.length===2?e.lineTo(t[0],t[1]):e.quadraticCurveTo(t[0],t[1],t[2],t[3]):e.moveTo(t[0],t[1])}),e.closePath(),e}function ri(i,e,t=.06){return new er(i,{depth:e-2*t,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:3,curveSegments:14}).translate(0,0,-e/2+t)}function Ts(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new ls(n);return r.colorSpace=Pn,r.anisotropy=4,r}var As=(i,e=.3)=>{let t=new ft(i),n=Yl(t);return n>=e?t:(t.multiplyScalar(Math.min(e/n,.95/Math.max(t.r,t.g,t.b))),n=Yl(t),n<e?t.lerp(new ft(1,1,1),(e-n)/(1-n)):t)},De={lastik:Nt(7105648,{roughness:.92}),siyah:Nt(5592924,{roughness:.7}),sasi:Nt(4869460,{roughness:.5,metalness:.4}),krom:Nt(13225427,{roughness:.32,metalness:.85}),yay:Nt(14245947,{roughness:.5}),far:Nt(16774872,{roughness:.3}),stop:Nt(12735568,{roughness:.4}),cam:Nt(8829654,{roughness:.12,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1}),ic:Nt(5922408,{roughness:.9}),kask:Nt(16052712,{roughness:.35}),vizor:Nt(2572380,{roughness:.2,metalness:.3}),tulum:Nt(4157360,{roughness:.8}),parca:Nt(10330792,{roughness:.75,metalness:.15}),beyaz:Nt(16448245,{roughness:.35}),goz:Nt(1973794,{roughness:.25})},rd={},Da=i=>rd[i]||(rd[i]=Nt(i,{roughness:.38,metalness:.15}));function La(i,e,t,n){let r=new Dt,s=e/2,a=i*(n?.52:.62),o=[[a,-s*.86],[i*.84,-s],[i*.95,-s*.82],[i*.955,s*.82],[i*.84,s],[a,s*.86]].map(l=>new Ee(l[0],l[1]));if(G(r,new ua(o,24),De.lastik,0,0,0,Math.PI/2),n)for(let l=0;l<16;l++)[-1,1].forEach(h=>{let d=(l+(h>0?.5:0))/16*Math.PI*2,p=new Dt;p.rotation.z=d,r.add(p),G(p,new _n(i*.12,i*.17,s*1),De.lastik,i*.94,0,h*s*.52,h*.35)});let c=Da(t);return G(r,Ke(a,a,e*.5,28),De.sasi,0,0,0,Math.PI/2),[-1,1].forEach(l=>{G(r,new qn(a*.95,a*.09,8,28),c,0,0,l*s*.86),G(r,Ke(a*.3,a*.36,.1,16),c,0,0,l*s*.72,l*Math.PI/2);for(let h=0;h<5;h++){let d=new Dt;d.rotation.z=h*Math.PI*2/5,r.add(d),G(d,Ue(a*.72,a*.27,.07,.03),c,a*.56,0,l*s*.68)}G(r,Ke(a*.15,a*.15,.08,12),De.krom,0,0,l*s*.8,Math.PI/2)}),lr(r)}function Nh(i,e,t,n=1){let r=new Dt;r.position.set(e,t,.28),r.scale.setScalar(n),i.add(r),G(r,Ue(.3,.42,.42,.1),De.tulum,0,.05,0),G(r,new Lt(.2,20,14),De.kask,.02,.42,0),G(r,new Lt(.17,16,10),De.vizor,.09,.41,0),G(r,Ue(.1,.6,.5,.04),De.ic,-.24,.1,0),G(r,new qn(.15,.025,6,16),De.ic,.4,.1,0,0,Math.PI/2-.3)}function kn(i,e,t){let n=Ts(1024,384,(o,c,l)=>{o.translate(c/2,l),o.scale(c/200,-c/200),t(o)}),r=new Ei({map:n,transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=new ui(4,1.5);G(i,s,r,0,.75,e+.004);let a=s.clone();for(let o=0;o<a.attributes.uv.count;o++)a.attributes.uv.setX(o,1-a.attributes.uv.getX(o));G(i,a,r,0,.75,-e-.004,0,Math.PI)}var od=(i,e,t,n)=>{i.beginPath();for(let r=0;r<10;r++){let s=Math.PI/2+r*Math.PI/5,a=r%2?n*.45:n;i[r?"lineTo":"moveTo"](e+Math.cos(s)*a,t+Math.sin(s)*a)}i.closePath(),i.fill()},Wi=(i,e,t,n)=>{i.beginPath(),i.arc(e,t,n,0,7),i.fill()},W_=new xr({color:8368860,transparent:!0,opacity:.5,depthWrite:!1}),X_=new xr({color:13624305,transparent:!0,opacity:.6,depthWrite:!1});function Uh(i,e,t,n){let r=new Dt;return r.position.set(e,t,0),r.visible=!1,[-n,n].forEach(s=>{G(r,new jt(.17,1.3,14).rotateZ(Math.PI/2).translate(-.65,0,0),W_,0,0,s),G(r,new jt(.09,.8,12).rotateZ(Math.PI/2).translate(-.4,0,0),X_,0,0,s)}),i.add(r),r}function Y_(i){let e=new Dt,t=new Dt,n=i.teker*Oe,r=55*Oe,s=(i.teker-30)*Oe,a=Nt(As(i.renk),{roughness:.32,metalness:.08}),o=Nt(As(i.renk).multiplyScalar(.8),{roughness:.5}),c=Nt(i.renk2,{roughness:.4});[-.42,.42].forEach(u=>G(t,Ue(2.9,.13,.12,.03),De.sasi,0,.54+s,u)),[-.9,0,.9].forEach(u=>G(t,Ue(.12,.1,.9,.03),De.sasi,u,.54+s,0)),[-r,r].forEach(u=>{[-.55,.55].forEach(_=>{let S=new Dt;S.position.set(u*.86,.42+s/2,_),S.rotation.z=u>0?.32:-.32,t.add(S),G(S,Ke(.035,.035,.85,10),De.krom);for(let y=0;y<6;y++)G(S,new qn(.085,.022,6,14),De.yay,0,-.26+y*.1,0,Math.PI/2)}),G(t,Ke(.035,.035,.95,8),De.sasi,u*.55,.32+s/2,.36,0,0,u>0?1:-1).updateMatrix()});let l=.7+s;G(t,ri(mi([[-1.64,l],[1.52,l],[1.7,l+.16],[1.68,l+.5],[1.62,l+.6,1.5,l+.62],[.95,l+.7],[-.4,l+.7],[-.42,l+.66],[-1.66,l+.66]]),1.6,.07),a),G(t,Ue(1.12,.05,1.28,.02),De.ic,-1.04,l+.655,0),[-1,1].forEach(u=>G(t,Ue(1.26,.13,.13,.05),a,-1.02,l+.68,u*.72)),G(t,Ue(.12,.13,1.5,.05),a,-1.6,l+.68,0),G(t,Ue(3.1,.12,1.66,.05),o,-.06,l+.06,0),[-r,r].forEach(u=>[-1,1].forEach(f=>{let _=ri(mi([[-.62,0],[-.5,.26],[-.36,.34],[.36,.34],[.5,.26],[.62,0],[.48,0],[.32,.18],[-.32,.18],[-.48,0]]),.26,.03);G(t,_,o,u,l-.02,f*.86)})),G(t,Ue(.55,.08,.72,.03),o,1.22,l+.68,0,0,0,-.1);let h=l+.66,d=.72;G(t,ri(mi([[-.36,h],[-.3,h+d],[.56,h+d],[1,h]]),1.34,.02),De.cam),G(t,Ue(1.02,.1,1.46,.05),a,.12,h+d+.02,0),[-1,1].forEach(u=>{G(t,Ue(.12,d,.1,.03),a,-.33,h+d/2,u*.67,0,0,-.08),G(t,Ue(.09,d,.09,.03),a,.24,h+d/2,u*.67),G(t,Ue(.1,.85,.1,.03),a,.8,h+d/2,u*.67,0,0,.55),G(t,Ue(.12,.16,.18,.04),o,.82,h+.12,u*.86),G(t,Ue(.16,.04,.04,.015),De.krom,.02,l+.5,u*.82),G(t,Ke(.055,.055,.8,12),De.krom,-.55,l+1,u*.62),G(t,Ke(.055,.055,.22,12),De.krom,-.62,l+1.46,u*.62,0,0,.7),G(t,Ke(.045,.045,.95,10),De.siyah,-1.06,l+.98,u*.55,0,0,-.95)}),G(t,Ue(.07,d,1.3,.02),a,-.35,h+d/2-.2,0),Nh(t,.12,h+.02),i.desen!=="goz"&&i.desen!=="dedektif"&&(G(t,Ue(.08,.06,1.1,.02),De.siyah,.52,h+d+.1,0),[-.42,-.14,.14,.42].forEach(u=>{G(t,Ke(.1,.08,.1,16),De.siyah,.54,h+d+.2,u,0,0,-Math.PI/2),G(t,Ke(.08,.08,.02,16),De.far,.6,h+d+.2,u,0,0,-Math.PI/2)})),G(t,Ue(.06,.26,.8,.02),De.siyah,1.68,l+.36,0);for(let u=0;u<3;u++)G(t,Ue(.04,.03,.76,.01),De.krom,1.71,l+.28+u*.08,0);if([-.57,.57].forEach(u=>{G(t,Ue(.08,.2,.26,.04),De.far,1.68,l+.38,u),G(t,Ue(.06,.16,.2,.03),De.stop,-1.65,l+.42,u)}),G(t,Ue(.16,.16,1.64,.06),De.sasi,1.72,l+.06,0),G(t,Ue(.14,.16,1.5,.05),De.sasi,-1.7,l+.06,0),i.desen==="cizgi"&&(kn(t,.8,u=>{u.fillStyle=i.renk2,u.beginPath(),u.moveTo(-80,54+s*50),u.lineTo(40,54+s*50),u.lineTo(81,60+s*50),u.lineTo(81,66+s*50),u.lineTo(36,62+s*50),u.lineTo(-80,62+s*50),u.fill()}),G(t,Ue(.62,.02,.2,.01),c,1.25,l+.735,0,0,0,-.1),G(t,Ue(.9,.02,.24,.01),c,.08,h+d+.07,0)),i.desen==="goz"){let u=wr(.72,.12,.62).normalize();[-.4,.4].forEach(f=>{let _=wr(.32,h+d+.24,f);G(t,new Lt(.31,22,14,0,Math.PI*2,0,Math.PI*.62),a,_.x-.05,_.y-.02,_.z,0,0,.55),G(t,new Lt(.27,24,16),De.beyaz,_.x,_.y,_.z),G(t,new Lt(.15,18,12),De.goz,_.x+u.x*.155,_.y+u.y*.155,_.z+u.z*.155),G(t,new Lt(.035,10,8),De.beyaz,_.x+u.x*.29+.02,_.y+.1,_.z+u.z*.29)}),kn(t,.8,f=>{let _=s*50;f.fillStyle=i.renk2,f.beginPath(),f.moveTo(-80,46+_),f.quadraticCurveTo(0,56+_,80,46+_),f.lineTo(80,42+_),f.lineTo(-80,42+_),f.fill(),[[-64,64,6],[-46,58,4],[-30,66,5],[-12,60,3.5]].forEach(([S,y,E])=>{f.beginPath(),f.arc(S,y+_,E,0,7),f.fill()}),f.strokeStyle="#2f6b33",f.lineWidth=3.4,f.lineCap="round",f.beginPath(),f.arc(56,72+_,17,Math.PI*1.08,Math.PI*1.85),f.stroke(),f.fillStyle="#f2a9a0",f.beginPath(),f.arc(34,68+_,4,0,7),f.fill()})}if(i.desen==="bulut"&&(kn(t,.8,u=>{let f=s*50;u.fillStyle="#ffffff",[[-50,50,1],[10,54,1.15],[58,48,.8]].forEach(([_,S,y])=>{Wi(u,_,S+f,8*y),Wi(u,_-9*y,S-2+f,5.5*y),Wi(u,_+10*y,S-1.5+f,6*y),u.fillRect(_-13*y,S-7.5*y+f,27*y,6*y)})}),[[1.2,.24,.1],[1.42,-.2,.12]].forEach(([u,f,_])=>G(t,new Lt(_*1.6,14,8).scale(1.3,.25,1),c,u,l+.74,f,0,0,-.1))),i.desen==="kaplan"&&(kn(t,.8,u=>{let f=s*50;u.fillStyle=i.renk2;for(let _=0;_<8;_++){let S=-72+_*20,y=_%2;u.beginPath(),u.moveTo(S,(y?67:41)+f),u.lineTo(S+9,(y?67:41)+f),u.lineTo(S+7,(y?47:60)+f),u.fill()}}),[.98,1.2,1.42].forEach((u,f)=>G(t,Ue(.09,.02,.9-f*.16,.01),c,u,l+.745-f*.02,0,0,0,-.1)),[-.2,.1,.4].forEach(u=>G(t,Ue(.1,.02,.9,.01),c,u,h+d+.07,0)),[-.5,.5].forEach(u=>G(t,new jt(.17,.32,4),a,-.25,h+d+.2,u))),i.desen==="yildiz"&&(kn(t,.8,u=>{let f=s*50;u.fillStyle=i.renk2,[[-60,54,9],[-34,50,5],[-10,56,8],[18,50,5],[46,55,9],[70,49,5]].forEach(([_,S,y])=>od(u,_,S+f,y))}),[-1,1].forEach(u=>{G(t,Ke(.15,.15,.9,16),c,-1.15,l+.95,u*.3,0,0,Math.PI/2),G(t,new jt(.15,.3,16),Da(i.jant),-.55,l+.95,u*.3,0,0,-Math.PI/2)})),i.desen==="ayi"&&([-.48,.48].forEach(u=>{G(t,new Lt(.23,18,12),a,-.12,h+d+.2,u),G(t,new Lt(.13,14,10),c,.02,h+d+.21,u)}),G(t,new Lt(.2,16,12).scale(.7,.7,1.1),De.goz,1.74,l+.6,0),kn(t,.8,u=>{let f=s*50;u.fillStyle=i.renk2,[-52,0,50].forEach(_=>{Wi(u,_,49+f,6.5),[-7,0,7].forEach(S=>Wi(u,_+S,59+f-Math.abs(S)*.3,2.9))})})),i.desen==="uyari"&&(kn(t,.8,u=>{let f=s*50;u.save(),u.beginPath(),u.rect(-80,44+f,160,13),u.clip(),u.fillStyle="#6b6a66";for(let _=0;_<12;_++)u.beginPath(),u.moveTo(-92+_*16,44+f),u.lineTo(-84+_*16,44+f),u.lineTo(-74+_*16,57+f),u.lineTo(-82+_*16,57+f),u.fill();u.restore()}),G(t,ri(mi([[0,-.3],[.34,-.42],[.42,-.36],[.16,-.18],[.1,.12],[.24,.5],[.14,.54],[-.02,.2]]),2.3,.02),Nt(11112261,{roughness:.85}),2.02,l-.1,0),[-.6,.6].forEach(u=>G(t,Ue(.7,.12,.12,.03),o,1.75,l+.02,u)),G(t,Ue(.5,.3,1,.06),o,-1.1,l+.84,0)),i.desen==="elmas"){kn(t,.8,f=>{let _=s*50;f.fillStyle=i.renk2,[-56,-28,0,28,56].forEach((S,y)=>{let E=y%2?7:11;f.beginPath(),f.moveTo(S,54+E+_),f.lineTo(S+E*.8,54+_),f.lineTo(S,54-E+_),f.lineTo(S-E*.8,54+_),f.fill()})});let u=Nt(12178406,{roughness:.3,metalness:.15,flatShading:!0});[[-1.05,0,.42],[-1.36,.36,.26],[-.8,-.38,.28],[-1.4,-.3,.22]].forEach(([f,_,S])=>G(t,new fs(S,0).scale(.75,1.25,.75),u,f,l+.72+S,_)),G(t,new fs(.17,0),u,1.52,l+.86,0)}if(i.desen==="lav"){kn(t,.8,_=>{let S=s*50;[["#d98a45",0],["#e6bb74",5]].forEach(([y,E])=>{_.fillStyle=y,_.beginPath(),_.moveTo(-80,42+S);for(let w=0;w<9;w++)_.lineTo(-74+w*18,(w%2?53:65)-E*1.6+S);_.lineTo(80,42+S),_.fill()})});let u=Nt(7827820,{roughness:.9,flatShading:!0}),f=Nt(14256709,{roughness:.6});G(t,new zi(.2,.6,.62,9),u,-1.05,l+.98,0),G(t,Ke(.17,.2,.06,9),f,-1.05,l+1.3,0),[.4,2.1,4.2].forEach(_=>G(t,Ue(.09,.4,.1,.03),f,-1.05+Math.cos(_)*.33,l+1.12,Math.sin(_)*.33,0,-_,.5))}if(i.desen==="pul"&&(kn(t,.8,u=>{let f=s*50;u.fillStyle=i.renk2;for(let _=0;_<2;_++)for(let S=0;S<9;S++)u.beginPath(),u.arc(-72+S*18+_*9,62-_*10+f,7.5,Math.PI,0),u.fill()}),[-.36,.36].forEach(u=>{G(t,new jt(.11,.55,10),De.beyaz,-.02,h+d+.27,u,0,0,.55),G(t,new Lt(.17,16,12),De.beyaz,1.28,l+.82,u*.9),G(t,new Lt(.085,12,8),De.goz,1.4,l+.86,u*.9+.05),G(t,new jt(.07,.2,8),De.beyaz,1.74,l+.12,u*.7,0,0,Math.PI)}),[[-.62,.3],[-.95,.36],[-1.3,.3]].forEach(([u,f])=>G(t,new jt(.16,f*1.5,4),c,u,l+.7+f*.7,0)),G(t,new jt(.2,1,10),a,-2.05,l+.62,0,0,0,1.1),G(t,new jt(.17,.3,4),c,-2.52,l+.9,0,0,0,.9),[-1,1].forEach(u=>G(t,ri(mi([[0,0],[-.25,.75],[-1.05,.95],[-.8,.55],[-.95,.35],[-.6,.25],[-.62,.05]]),.05,.01),c,-.5,l+.68,u*.76,u*.35))),i.desen==="dedektif"){kn(t,.8,f=>{let _=s*50;f.fillStyle=i.renk2,f.fillRect(-80,42+_,160,3),f.fillRect(-80,62+_,116,3),[-58,-22,14,50].forEach(S=>{f.beginPath(),f.ellipse(S,52+_,7,4.6,.3,0,7),f.fill(),[-7,-2.3,2.3,7].forEach((y,E)=>Wi(f,S+y,58.6+_-Math.abs(y)*.25,1.9))})});let u=Nt(12755054,{roughness:.85});G(t,Ke(.62,.66,.06,28).scale(1.15,1,1),u,.12,h+d+.1,0),G(t,Ke(.36,.42,.36,24).scale(1.15,1,1),u,.12,h+d+.3,0),G(t,Ke(.425,.43,.09,24).scale(1.15,1,1),o,.12,h+d+.17,0),G(t,new qn(.33,.055,8,28),De.krom,-1.1,l+1.3,0,0,.4),G(t,Ke(.3,.3,.03,24),De.cam,-1.1,l+1.3,0,Math.PI/2,0,.4),G(t,Ke(.055,.065,.5,10),o,-1.1,l+.8,0)}let p=lr(t);e.add(p);let g=new Dt;[-r,r].forEach(u=>{G(g,Ke(.07,.07,1.7,12),De.sasi,u,0,0,Math.PI/2),G(g,new Lt(.19,16,12),De.sasi,u,0,0)}),e.add(lr(g));let x=La(n,.66,i.jant,!0),m=[];return[-r,r].forEach(u=>[-1,1].forEach(f=>{let _=x.clone();_.position.set(u,0,f*.98),e.add(_),m.push(_)})),{kok:e,govde:p,tekerler:m,R:n,alev:Uh(e,-1.78,.98+s,.42)}}function q_(i){let e=new Dt,t=new Dt,n=i.teker*Oe,r=55*Oe,s=Nt(As(i.renk),{roughness:.6,metalness:.08}),a=Nt(i.renk2,{roughness:.6}),o=Nt(As(i.renk).multiplyScalar(.8),{roughness:.65}),c=u=>{let f=new ei;return f.moveTo(-r,-u),f.lineTo(r,-u),f.absarc(r,0,u,-Math.PI/2,Math.PI/2,!1),f.lineTo(-r,u),f.absarc(-r,0,u,Math.PI/2,Math.PI*1.5,!1),f};[-1,1].forEach(u=>{G(t,ri(c(n*.97),.52,.04),De.lastik,0,0,u*.86);for(let f=0;f<9;f++)[-1,1].forEach(_=>G(t,Ue(.12,.05,.56,.015),De.sasi,-r+f*r/4,_*n*.98,u*.86));for(let f=0;f<5;f++)[0,1].forEach(_=>{let S=-Math.PI/2+(f+.5)*Math.PI/5+(_?Math.PI:0);G(t,Ue(.05,.12,.56,.015),De.sasi,(_?-r:r)+Math.cos(S)*n*.98,Math.sin(S)*n*.98,u*.86,0,0,S)});G(t,Ue(3.5,.07,.62,.03),o,0,n+.08,u*.86)});let l=n+.04;G(t,ri(mi([[-1.6,.12],[1.35,.12],[1.85,.42],[1.45,l+.36],[-1.5,l+.36],[-1.72,.5]]),1.5,.05),s),G(t,ri(mi([[-.95,0],[.55,0],[.85,.2],[.5,.52],[-.75,.52],[-1.05,.25]]),1.24,.08),a,-.05,l+.36,0);let h=i.desen==="super";(h?[-.24,.24]:[0]).forEach(u=>{G(t,Ke(.1,.12,1.7,16),o,1.55,l+.64,u,0,0,-Math.PI/2),G(t,Ke(.15,.15,.3,16),o,2.35,l+.64,u,0,0,-Math.PI/2)}),h&&(kn(t,.75,u=>{u.fillStyle=i.jant;for(let f=0;f<7;f++)Wi(u,-66+f*20,l*50+10,2.6)}),[-1,1].forEach(u=>{let f=new ei;for(let _=0;_<10;_++){let S=Math.PI/2+_*Math.PI/5,y=_%2?.1:.21;f[_?"lineTo":"moveTo"](Math.cos(S)*y,Math.sin(S)*y)}f.closePath(),G(t,new er(f,{depth:.04,bevelEnabled:!1}).translate(0,0,-.02),Da(i.jant),-.2,l+.62,u*.65),G(t,Ue(.9,.26,.3,.06),o,-1,n+.24,u*.9)})),i.desen==="alev"&&kn(t,.75,u=>{[["#cf7a4c",0],["#e0b368",6]].forEach(([f,_])=>{u.fillStyle=f;let S=n*50-14;u.beginPath(),u.moveTo(-84+_,S);for(let y=0;y<5;y++){let E=-84+_+y*32;u.quadraticCurveTo(E+3,S+18,E+14,S+38-_*1.6),u.quadraticCurveTo(E+16,S+18,E+28,S+14),u.quadraticCurveTo(E+29,S+6,E+32,S)}u.fill()})}),i.id==="tank2"&&([-1,1].forEach(u=>{G(t,Ue(.55,.3,.26,.05),o,-1.2,n+.26,u*.92),G(t,Ke(.12,.12,.4,14),a,-.6,n+.24,u*.92,0,0,Math.PI/2)}),G(t,Ke(.16,.16,1.2,14),Nt(12032620,{roughness:.9}),-1.62,l+.5,0,Math.PI/2)),G(t,Ue(.3,.32,.5,.08),o,.75,l+.62,0),G(t,Ke(.3,.33,.12,20),o,-.35,l+.92,0),Nh(t,-.4,l+.95,.85),G(t,Ke(.015,.015,1.1,6),De.siyah,-.95,l+1.35,-.4),G(t,Ue(.34,.2,.02,.005),Da("#E39A3B"),-.78,l+1.78,-.4),[-.5,.5].forEach(u=>{G(t,Ue(.1,.14,.2,.04),De.far,1.68,.62,u),G(t,Ke(.07,.07,.3,12),De.krom,-1.72,.55,u*.7,0,0,Math.PI/2)}),[[-.5,.28,.2],[.05,.2,.15],[-.85,.35,.12]].forEach(([u,f,_])=>[-1,1].forEach(S=>G(t,new Lt(_,12,8).scale(1.3,.8,.12),o,u,l+.36+f,S*.63)));let d=lr(t);e.add(d);let p=new Dt,g=Da(i.renk2);G(p,Ke(.33,.33,.1,22),g,0,0,0,Math.PI/2),G(p,Ke(.12,.12,.16,14),De.krom,0,0,0,Math.PI/2);for(let u=0;u<5;u++){let f=u*Math.PI*2/5;G(p,Ke(.045,.045,.13,8),De.siyah,Math.cos(f)*.22,Math.sin(f)*.22,0,Math.PI/2)}let x=lr(p),m=[];return[-r,0,r].forEach(u=>[-1,1].forEach(f=>{let _=x.clone();_.position.set(u,0,f*1.14),e.add(_),m.push(_)})),{kok:e,govde:d,tekerler:m,R:n,alev:Uh(e,-1.85,.55,.35)}}function Z_(i){let e=i.parca||{},t=new Dt,n=(e.yay?.34:0)+(e.teker?.1:0),r=new Dt,s=new Dt,a=i.teker*Oe,o=55*Oe,c=(e.teker?Math.max(24,i.teker-7)*Oe:a)+.09,l=-.06;s.position.y=n,t.add(s);let h=Nt(As(i.renk),{roughness:.26,metalness:.08}),d=Nt(i.renk2,{roughness:.45}),p=new ei,g=Math.asin(-l/c),x=Math.cos(g)*c;p.moveTo(-1.7,l),p.lineTo(-o-x,l),p.absarc(-o,0,c,Math.PI+g,-g,!0),p.lineTo(o-x,l),p.absarc(o,0,c,Math.PI+g,-g,!0),p.lineTo(1.72,l),p.quadraticCurveTo(1.86,.02,1.84,.3),p.quadraticCurveTo(1.82,.56,1.55,.64),p.quadraticCurveTo(1.2,.78,.9,.82),p.lineTo(-1.1,.88),p.quadraticCurveTo(-1.6,.9,-1.76,.8),p.quadraticCurveTo(-1.86,.5,-1.8,.1),p.closePath(),G(s,ri(p,1.62,.08),h),G(s,Ue(3.3,.6,1,.05),De.ic,0,.28,0),G(s,Ue(1,.12,1.66,.04),d,0,0,0),G(s,ri(mi([[-1.12,.84],[-.78,1.42,-.2,1.42],[.35,1.42,.9,.8]]),1.26,.03),De.cam);let m=mi([[-1.24,.82],[-.86,1.5,-.2,1.5],[.42,1.5,1.02,.78]]),u=new Qi;u.moveTo(-.98,.9),u.quadraticCurveTo(-.7,1.38,-.28,1.39),u.lineTo(-.28,.9),u.closePath();let f=new Qi;f.moveTo(-.17,.9),f.lineTo(-.17,1.39),f.quadraticCurveTo(.3,1.36,.76,.88),f.closePath(),m.holes.push(u,f),[-1,1].forEach(E=>{G(s,ri(m,.1,.02),h,0,0,E*.62).updateMatrix()}),G(s,Ue(.95,.08,1.26,.035),h,-.24,1.43,0),Nh(s,-.12,.74,.92),(i.desen==="serit"||i.desen==="numara")&&[-.2,.2].forEach(E=>{G(s,Ue(.9,.02,.2,.01),d,-.24,1.475,E),G(s,Ue(.72,.02,.2,.01),d,1.23,.755,E,0,0,-.26),G(s,Ue(.5,.02,.2,.01),d,-1.44,.885,E)}),kn(s,.81,E=>{E.fillStyle=i.renk2,i.desen==="serit"&&(E.fillRect(-86,30.5,170,4.6),E.fillRect(-86,25.8,174,2.4)),i.desen==="yildiz"&&[[-84,37,4.5],[-22,32,4],[-8,21,6.5],[8,33,5],[22,18,4],[80,28,4]].forEach(([w,v,A])=>od(E,w,v,A)),i.desen==="arazi"&&(E.beginPath(),E.moveTo(-22,8),E.lineTo(-12,26),E.lineTo(-5,18),E.lineTo(6,34),E.lineTo(22,8),E.fill(),E.fillRect(-88,36,176,2.6)),i.desen==="numara"&&(E.fillRect(-86,32,170,3),Wi(E,0,21,13),E.fillStyle="#2f3338",E.save(),E.translate(0,21),E.scale(1,-1),E.font="900 21px system-ui,-apple-system,sans-serif",E.textAlign="center",E.textBaseline="middle",E.fillText("7",0,1.5),E.restore()),i.desen==="nokta"&&[[-84,35],[-20,14],[-14,32],[0,22],[12,35],[20,13],[82,26],[-86,22],[44,36],[-44,38]].forEach(([w,v])=>Wi(E,w,v,3.8)),i.desen==="ok"&&(E.fillRect(-86,28,128,4.5),E.beginPath(),E.moveTo(40,21),E.lineTo(76,30.2),E.lineTo(40,39.5),E.fill())}),(i.desen==="numara"||i.desen==="ok")&&(G(s,Ue(.34,.05,1.6,.02),d,-1.62,1.22,0,0,0,.12),[-.55,.55].forEach(E=>G(s,Ue(.1,.36,.05,.02),d,-1.58,1.04,E))),i.desen==="arazi"&&([-.48,.48].forEach(E=>G(s,Ke(.03,.03,1.1,8),De.siyah,-.24,1.56,E,0,0,Math.PI/2)),[-.6,-.24,.12].forEach(E=>G(s,Ke(.025,.025,1,8),De.siyah,E,1.57,0,Math.PI/2)),G(s,Ue(.5,.24,.6,.05),d,-.42,1.7,0),G(s,new qn(.26,.1,10,22),De.lastik,-1.92,.62,0,0,Math.PI/2),G(s,Ke(.05,.05,1.5,10),De.krom,1.93,.42,0,Math.PI/2)),i.desen==="nokta"&&([-.16,.16].forEach(E=>G(s,new Lt(.15,14,10).scale(.5,.8,1.1),d,.02,1.56,E*1.3)),G(s,new Lt(.08,12,8),d,.02,1.55,0)),[-.52,.52].forEach(E=>{G(s,Ue(.16,.16,.34,.06),De.far,1.74,.42,E,0,0,.15),G(s,Ue(.08,.14,.34,.03),De.stop,-1.8,.6,E),G(s,Ke(.055,.055,.16,12),De.krom,-1.84,.04,E*.6,0,0,Math.PI/2)}),G(s,Ue(.08,.16,.7,.03),De.siyah,1.83,.2,0),[-1,1].forEach(E=>{G(s,Ue(.14,.13,.2,.05),h,.68,.98,E*.78),G(s,Ue(.16,.035,.03,.01),De.krom,-.26,.76,E*.82)}),e.yay&&[-o,o].forEach(E=>[-.42,.42].forEach(w=>{G(t,Ke(.04,.04,.75,10),De.krom,E*.93,.26,w);for(let v=0;v<6;v++)G(t,new qn(.1,.026,6,14),De.yay,E*.93,.02+v*.085,w,Math.PI/2)})),n&&[-.36,.36].forEach(E=>G(t,Ue(2.6,.1,.1,.03),De.sasi,0,n-.1,E)),e.motor&&(G(s,Ue(.56,.2,.56,.05),De.sasi,1.16,.86,0),G(s,Ue(.44,.16,.46,.05),De.parca,1.12,1.02,0),[-.13,.13].forEach(E=>G(s,Ke(.09,.07,.14,14),De.parca,1.16,1.15,E)),[-1,1].forEach(E=>{G(s,Ke(.055,.055,1.3,12),De.parca,-.1,.1,E*.86,0,0,Math.PI/2),G(s,Ke(.055,.055,.3,12),De.parca,-.82,.2,E*.86,0,0,.8)})),e.demir&&([.1,.42].forEach(E=>G(s,Ke(.055,.055,1.5,10),De.parca,2.06,E,0,Math.PI/2)),[-.5,0,.5].forEach(E=>G(s,Ke(.05,.05,.62,10),De.parca,2.06,.32,E)),G(s,Ke(.05,.05,1.05,10),De.parca,2.03,.63,0,Math.PI/2),[-.45,.45].forEach(E=>G(s,Ue(.3,.08,.08,.02),De.sasi,1.92,.12,E)),[-1,1].forEach(E=>{G(s,Ke(.05,.05,.8,10),De.parca,-1,1.2,E*.52,0,0,.3),G(s,Ke(.045,.045,.75,10),De.parca,-1.38,1.18,E*.52,0,0,-.75)}),G(s,Ke(.05,.05,1.08,10),De.parca,-1.12,1.57,0,Math.PI/2));let _=lr(t);if(r.add(_),e.teker||e.yay){let E=new Dt;[-o,o].forEach(w=>{G(E,Ke(.065,.065,1.7,12),De.sasi,w,0,0,Math.PI/2),G(E,new Lt(.15,14,10),De.sasi,w,0,0)}),r.add(lr(E))}let S=e.teker?La(a,.56,i.jant,!0):La(a,.36,i.jant,!1),y=[];return[-o,o].forEach(E=>[-1,1].forEach(w=>{let v=S.clone();v.position.set(E,0,w*(e.teker?1:.68)),r.add(v),y.push(v)})),{kok:r,govde:_,tekerler:y,R:a,alcak:!0,kal:n,alev:Uh(r,-1.9,.06+n,.31)}}var sd={};function ad(i){let e=i.gor||i.id;return sd[e]||(sd[e]=i.tur==="araba"?Z_(i):i.tur==="tank"?q_(i):Y_(i))}var K_=["#8FA3B8","#C08A66","#7FAE92","#CDB367","#A08FC0","#C48C8C"];function J_(i,e){let t=new ft(i),n=t.clone().multiplyScalar(.72),r=en([[qt(1.5,.36,3,0,.37,0,5,2,8),t],[qt(1.54,.1,3.06,0,.2,0,4,1,6),n],[new zi(.72,1,.36,4,2).rotateY(Math.PI/4).scale(1.02,1,1.28).translate(0,.72,-.2),"#BFD6E2"],[qt(1.06,.06,1.34,0,.92,-.2,4,1,4),t],...[-1,1].flatMap(l=>[[qt(.06,.4,.08,l*.6,.73,-.2),t],[qt(.3,.14,.06,l*.52,.42,1.52),"#F5EFD6"],[qt(.26,.12,.06,l*.54,.42,-1.52),"#B8605A"],...[-.95,.95].map(h=>[new zi(.21,.21,.2,14).rotateZ(Math.PI/2).translate(l*.68,.21,h),"#3A3A3D"])]),[qt(.6,.12,.06,0,.4,1.52),"#4A4D52"],[qt(1.5,.1,.12,0,.24,1.54),"#B9BEC4"],[qt(.36,.1,.03,0,.26,1.61),"#F4F4EE"]]),s=r.attributes.position,a=new Float32Array(s.count*3),o=wr(),c=(l,h,d)=>Math.sin(l*7.1+d*4.3+e)*.5+Math.sin(d*8.7-l*3.1+h*5+e*2)*.5;for(let l=0;l<s.count;l++){o.fromBufferAttribute(s,l);let h=c(o.x,o.y,o.z);a[l*3]=o.x*.05+h*.03,a[l*3+1]=-o.y*.7+(o.y>.3?h*.045:0),a[l*3+2]=o.z*.05+h*.05}return r.morphAttributes.position=[new bn(a,3)],r.morphTargetsRelative=!0,r.boundingSphere=new Mi(wr(0,.4,0),2.1),r}var Xl=[{gok:["#8fc6ea","#c6e4f4","#e4f1f3"],sis:12769760,yer:["#86b862","#6fa350","#a4c873"],yol:["#c39a6b","#a57d52"],dag:["#9CC3A0","#A9CBB0","#8FB99A"],cicek:["#F6D35E","#F3F1EA","#E9A0B4","#B7A2DA"],toz:13217414,bitki:"cayir"},{gok:["#a9cfe0","#e8dcc0","#f0e2c6"],sis:14667956,yer:["#d3ae77","#c9a26b","#d9b782"],yol:["#c49869","#b1865a"],dag:["#D9B48A","#CFA57C","#E0C09A"],cicek:["#E9A05E","#D98484","#F3E3B0","#C9B36A"],toz:14269580,bitki:"col"},{gok:["#9dbdd6","#c9dce8","#dbe6ec"],sis:12899036,yer:["#bccad5","#b1c1ce","#c4d1db"],yol:["#b7aca0","#a89d92"],dag:["#B4C8D8","#C3D3DF","#A6BCCE"],cicek:["#C3D3DF","#B9CBDA","#CBD8E2","#D3DEE6"],toz:13358814,bitki:"kar"},{gok:["#86c3df","#c0e2ee","#e3f0f0"],sis:12572378,yer:["#cdb988","#c4ae7d","#b7ba7f"],yol:["#c7a67a","#b89467"],dag:["#A3C6B4","#B4D0BE","#93BAA8"],cicek:["#F3F1EA","#E9A0B4","#F6D35E","#E9A05E"],toz:14469018,bitki:"sahil"},{gok:["#a3b9c9","#cbd6dc","#dde1e0"],sis:12897230,yer:["#a79d8c","#9b9182","#a0a383"],yol:["#9a8c7c","#897b6d"],dag:["#A8A297","#B7B1A5","#99948B"],cicek:["#F6D35E","#C9B36A","#E3DCCB","#B7A2DA"],toz:12168862,kaya:"#9C9283",bitki:"ocak"},{gok:["#9fc0d2","#dcdcc6","#ecdfc4"],sis:14077880,yer:["#b3a463","#a39459","#bfae70"],yol:["#b08a60","#98764f"],dag:["#C2A57E","#B79A78","#CDB48D"],cicek:["#D9A05E","#E3C98A","#C98F6A","#D9B25E"],toz:13217414,bitki:"cayir",yaprak:["#C98A4B","#BC7A44","#D09A55","#D6A85E","#B98348"],hava:["#C98A4B","#D6A85E","#B9764A"]},{gok:["#8c9cc4","#dcb9ad","#eecfae"],sis:13810092,yer:["#8c9a69","#7f8d60","#98a573"],yol:["#a98464","#957253"],dag:["#A392AE","#B09DB4","#94859F"],cicek:["#E3B58A","#D9A0A8","#E9D3A6","#B7A2DA"],toz:13216142,bitki:"cayir",yaprak:["#84945F","#7A8A58","#8D9C67","#95A36D","#81905C"]},{gok:["#b9c8ea","#ecd6e4","#f6e6e4"],sis:14930910,yer:["#cdb1c6","#c2a5bc","#d6bccd"],yol:["#c49c86","#b38b76"],dag:["#D9B3C8","#C9B0D9","#E3C3CB"],cicek:["#F0D28A","#F0A9BC","#A9CFE3","#BBDDB2"],toz:14928320,bitki:"seker"},{gok:["#5f6f94","#8894b0","#a9b0c0"],sis:10134196,yer:["#a3a5ab","#96989f","#adafb4"],yol:["#8f9199","#82848c"],dag:["#8C90A0","#9A9EAC","#7F8495"],cicek:["#A9B4C9","#B7BAC4","#C6C8CF","#9FA8BC"],toz:11843261,kaya:"#9A9CA4",bitki:"ocak",ay:!0},{gok:["#86bfe0","#c9e2ee","#f0e6da"],sis:13359836,yer:["#8fb873","#82aa67","#9cc37f"],yol:["#c2a07c","#b08e6b"],dag:["#A9C0D0","#B9CCD9","#9BB3C5"],cicek:["#E9A05E","#D98CA4","#7FB2D6","#E9CF72"],toz:13481365,bitki:"cayir",yaprak:["#7DB07A","#74A671","#88BB82","#91C28A","#79AC76"],hava:["#D9A05E","#C98CA4","#7FA9C6","#A6BE7A"]}];Xl[2].hava=["#DDE6ED","#D3DEE6","#E3EAEF"];function ld(i,e){let t=new kl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Mr,t.toneMapping=_a,t.toneMappingExposure=.6;let n=new Ji,r=new Sn(34,1,2,190),s=new Ss(t),a=s.fromScene(new Vl,.04).texture;s.dispose(),n.environment=a,n.environmentIntensity=.38,n.add(new ps(15398143,10128754,1.65));let o=new ms(16773334,1.4);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:60}),o.shadow.bias=-6e-4,o.shadow.normalBias=.04,n.add(o,o.target);let c=1,l=1,h=1,d=null,p=null,g=null,x=0,m=0,u=0,f=0,_=[1.5,1.2,1,.8,.8],S=0,y=0,E=0;function w(){t.setPixelRatio(Math.min(window.devicePixelRatio||1,_[S])),t.setSize(c,l,!1),o.castShadow=S<4}function v(W){if(y++,E+=W,y<90)return;let V=E/y;y=0,E=0,V>.025&&S<_.length-1&&(S++,w())}function A(W,V){c=W,l=V,h=Math.max(.42,Math.min(l/720,c/620)),r.aspect=c/l,r.updateProjectionMatrix(),w()}let D=null,R=0,L=60,B=W=>e.zemin(g,W/Oe)*Oe;function Q(W){let V=Math.max(0,Math.min(D.length-1.001,(W/Oe-R)/L)),b=Math.floor(V);return D[b]+(D[b+1]-D[b])*(V-b)}let I=[];function Y(W,V){for(let b of I)if(W>b[0]&&W<b[2])return Math.min(V,b[1]+(b[3]-b[1])*(W-b[0])/(b[2]-b[0]));return V}function Z(W,V){let b=B(W),M=Math.abs(V);if(M<=2.45)return b;if(V>0)return Y(W,b)-(V-2.5)*.36-Math.max(0,V-9)*1.2;let N=Lh(2.5,13,M),q=Math.sin(W*.21+V*.13)*.9+Math.sin(W*.083-V*.21+2)*1.3,K=Y(W,b),$=K+(Q(W)-K)*N+q*Lh(8,30,M)+Math.max(0,M-26)*.07;return z===null?$:$+(Math.min($,z-1.5)-$)*Lh(15,30,M)}let z=null,oe=!1,H=[];function ie(W,V,b){if(g=W,!d||d.userData.no!==W.no){d&&(n.remove(d),d.traverse(M=>{M.geometry&&M.geometry.dispose(),M.isInstancedMesh&&M.dispose(),M.material&&(M.material.map&&M.material.map.dispose(),M.material.dispose())})),D=[],R=-2200;for(let M=R;M<W.bitis+4200;M+=L){let N=0;for(let q=-12;q<=12;q++)N+=e.zemin(W,M+q*75);D.push(N/25*Oe)}I=[];for(let M=1;M<W.pts.length-2;M++){let N=W.pts[M-1],q=W.pts[M],K=W.pts[M+1],$=W.pts[M+2];Math.abs(K[0]-q[0]-30)<.5&&Math.abs(K[1]-q[1]+10)<.5&&I.push([N[0]*Oe,N[1]*Oe,$[0]*Oe,$[1]*Oe])}z=Xl[W.tema].bitki==="sahil"?Math.min(...D)-.6:null,d=ue(W),d.userData.no=W.no,n.add(d)}W.arabalar.forEach((M,N)=>{d.userData.hurda[N].userData.c=M,d.userData.hurda[N].morphTargetInfluences[0]=0}),W.altinlar.forEach(M=>{M.t3=0}),d.userData.altinSay=-1,Pe.forEach(M=>{M.visible=!1}),d.userData.kopru.visible=!e.ezebilir(V),d.userData.hizli.visible=V.tur==="araba",oe=V.tur==="tank",d.userData.varil.visible=d.userData.tahta.visible=oe,H=W.hedefler.map(()=>0),Wt(0,!0),Ae=W.engeller.map(()=>0),nt(0,!0),ye(),d.userData.dev&&d.userData.dev.p.forEach(M=>{M.userData.t=0}),gt.forEach(M=>{M.visible=!1}),p&&n.remove(p.kok),p=ad(V),n.add(p.kok),x=b.x,m=b.y,u=0,f=0,Xe=At=Qe=0,y=E=0}function ue(W){let V=new Dt,b=id(77+W.no),M=Xl[W.tema],N=-34,q=W.bitis*Oe+52,K=document.createElement("canvas");K.width=4,K.height=256;let $=K.getContext("2d"),le=$.createLinearGradient(0,0,0,256);M.gok.forEach((U,ve)=>le.addColorStop([0,.55,1][ve],U)),$.fillStyle=le,$.fillRect(0,0,4,256);let X=new ls(K);X.colorSpace=Pn,n.background&&n.background.dispose(),n.background=X,n.fog=new rs(M.sis,20,125),Pe.forEach(U=>U.material.color.set(M.toz));let ee=[16,9,6.5,4.6,3.4,2.7,2.5,2.4,1.35,1.1,.6,0,-.6,-1.1,-1.35,-2.4,-2.5,-2.7,-3.6,-5.2,-7.5,-11,-16,-24,-36,-56,-90],he=[];for(let U=N;U<=q;U+=.28)he.push(U);W.pts.forEach(U=>{let ve=U[0]*Oe;ve>N&&ve<q&&he.push(ve)}),he.sort((U,ve)=>U-ve);let P=he.filter((U,ve)=>!ve||U-he[ve-1]>.02),[re,se,xe,Se,be]=[...M.yer,...M.yol].map(U=>new ft(U)),Ie=new ft,tt=ee.length,Me=160,Ye=new hn({vertexColors:!0,map:Ts(256,256,(U,ve,He)=>{let st=U.createImageData(ve,He),it=id(5);for(let at=0;at<ve*He;at++){let qe=222+it()*33;st.data.set([qe,qe,qe,255],at*4)}U.putImageData(st,0,0),U.globalAlpha=.1;for(let at=0;at<260;at++)U.fillStyle=at%2?"#fff":"#777",U.beginPath(),U.ellipse(it()*ve,it()*He,2+it()*7,1+it()*4,it()*3,0,7),U.fill()})});Ye.map.wrapS=Ye.map.wrapT=Qr;for(let U=0;U<P.length-1;U+=Me){let ve=Math.min(P.length-1,U+Me),He=ve-U+1,st=[],it=[],at=[],qe=[],Ft=[];for(let yn=0;yn<He;yn++)for(let Gn=0;Gn<tt;Gn++){let Bn=P[U+yn],vn=ee[Gn],ws=Z(Bn,vn);st.push(Bn,ws,vn),at.push(Bn/3,vn/3);let Mn=.3,Ci=-(Z(Bn+Mn,vn)-Z(Bn-Mn,vn))/(2*Mn),Ir=-(Z(Bn,vn+Mn)-Z(Bn,vn-Mn))/(2*Mn),$l=Math.hypot(Ci,1,Ir);it.push(Ci/$l,1/$l,Ir/$l);let jl=Math.abs(vn),Ql=Math.sin(Bn*.5+vn*.9)*.5+Math.sin(Bn*.17-vn*.33)*.5;if(jl<2.45?Ie.copy(Se).lerp(be,jl>.5&&jl<1.3?.75:.15+.2*Math.abs(Ql)):Ie.copy(re).lerp(Ql>0?xe:se,Math.abs(Ql)*.55),qe.push(Ie.r,Ie.g,Ie.b),yn<He-1&&Gn<tt-1){let Pr=yn*tt+Gn;Ft.push(Pr,Pr+tt,Pr+1,Pr+1,Pr+tt,Pr+tt+1)}}let Gt=new Qt;Gt.setAttribute("position",new xt(st,3)),Gt.setAttribute("normal",new xt(it,3)),Gt.setAttribute("uv",new xt(at,2)),Gt.setAttribute("color",new xt(qe,3)),Gt.setIndex(Ft);let Rn=new St(Gt,Ye);Rn.receiveShadow=!0,V.add(Rn)}let de=new hn({vertexColors:!0}),ce=new Bt,ke=new jn,lt=new Qn;function Ht(U,ve,He,st){let it={};He.forEach(at=>{let qe=Math.floor(at[0]/34);(it[qe]=it[qe]||[]).push(at)}),Object.values(it).forEach(at=>{let qe=new Xn(U,ve,at.length);at.forEach(([Ft,Gt,Rn,yn=1,Gn=0,Bn=0,vn,ws=1],Mn)=>{lt.set(0,Gn,Bn),ke.setFromEuler(lt),ce.compose(wr(Ft,Gt,Rn),ke,wr(yn*ws,yn,yn)),qe.setMatrixAt(Mn,ce),vn&&qe.setColorAt(Mn,Ie.set(vn))}),qe.castShadow=!!st,qe.receiveShadow=!!st,qe.computeBoundingSphere(),V.add(qe)})}if(z!==null){let U=new St(new ui(q-N+240,130).rotateX(-Math.PI/2).translate((N+q)/2,z,-82),new hn({color:9680313}));V.add(U)}let tn=[],Ot=[],C=[];for(let U=1;U<W.pts.length-1;U++){let ve=W.pts[U-1],He=W.pts[U],st=W.pts[U+1],it=W.pts[U+2];if(Math.abs(st[0]-He[0]-30)>.5||Math.abs(st[1]-He[1]+10)>.5)continue;let at=ve[0]*Oe,qe=ve[1]*Oe,Ft=He[0]*Oe,Gt=He[1]*Oe,Rn=st[0]*Oe,yn=st[1]*Oe,Gn=Math.hypot(Ft-at,Gt-qe),Bn=Math.atan2(Gt-qe,Ft-at),vn=Math.round(Gn/.34);for(let Mn=0;Mn<vn;Mn++){let Ci=(Mn+.5)/vn,Ir=new _n(Gn/vn*.93,.06,4.98);Ir.rotateZ(Bn),Ir.translate(at+(Ft-at)*Ci,qe+(Gt-qe)*Ci-.012,0),tn.push([Ir,Mn%2?"#c89a62":"#bf9058"])}let ws=mi([[at,qe-.02],[Ft,Gt-.05],[Rn,yn-.04],[it[0]*Oe,it[1]*Oe-.03],[it[0]*Oe,it[1]*Oe-.5],[at,qe-.5]]);[-1,1].forEach(Mn=>{Ot.push([new er(ws,{depth:.12,bevelEnabled:!1}).translate(0,0,Mn*2.54-.06),"#5b93bd"]);let Ci=new _n(Gn,.16,.16);Ci.rotateZ(Bn),Ci.translate((at+Ft)/2,(qe+Gt)/2+.03,Mn*2.54),C.push([Ci,"#f3e7cc"])})}if(tn.length){let U=new St(en([...tn,...Ot,...C]),de);U.receiveShadow=!0,U.castShadow=!0,V.add(U)}let j=[],me=[],We=4;for(let U=N+2;U<q-2;U+=We){let ve=Z(U,-3.1),He=Z(U+We,-3.1),st=Math.hypot(We,He-ve),it=Math.atan2(He-ve,We);j.push([U,ve+.32,-3.1]),[.28,.55].forEach(at=>me.push([U+We/2,(ve+He)/2+at,-3.1,1,0,it,null,st]))}let ht=new hn({color:12160866});Ht(new _n(.16,.95,.16),ht,j),Ht(new _n(1,.1,.07),ht,me);let Pt=en([[Ke(.16,.24,1,7).translate(0,.5,0),"#80603F"],...[0,1,2].map(U=>[new jt(1.25-U*.32,1.5,9).translate(0,1.6+U*.85,0),M.yaprak?M.yaprak[3+U%2]||M.yaprak[0]:U%2?"#5E9A5A":"#549050"])]),bt=(U,ve,He,st,it)=>[new tr(U,1).translate(ve,He,st),it],Ct=en([[Ke(.17,.26,1.7,7).translate(0,.85,0),"#8A6846"],...[[1.15,0,2.4,0],[.8,.8,2.05,.25],[.82,-.75,2.15,.2],[.7,.1,3.1,-.1]].map((U,ve)=>bt(...U,(M.yaprak||["#78B457","#6CA84E","#83BD61","#8AC468"])[ve]))]),nn=en([bt(.42,0,.25,0,"#74AE55"),bt(.32,.4,.18,.1,"#69A34C"),bt(.3,-.36,.17,.06,"#80B860")]),un=en([[Ke(.015,.02,.26,4).translate(0,.13,0),"#5E9A48"],[new tr(.085,0).scale(1,.6,1).translate(0,.28,0),"#ffffff"]]),Tn=U=>Math.abs(U-3)>9&&Math.abs(U-W.bitis*Oe)>10,An=[],Ri=[],si=[],cr=[],Rr=[];for(let U=N;U<q;U+=1.15){let ve=b()<.6,He=ve?-13-b()*34:-6.2-b()*7,st=U+b();!ve&&(b()<.45||!Tn(st))||(b()<.42?An:Ri).push([st,Z(st,He)-.08,He,.8+b()*.75,b()*6])}for(let U=N;U<q;U+=1.3){let ve=b()<.7?-3.9-b()*4:5.2+b()*3;(Tn(U)||ve>0)&&si.push([U,Z(U,ve)-.05,ve,.7+b()*.7,b()*6])}let ql=M.cicek;for(let U=N;U<q;U+=.4){let ve=b()<.5?-3.5-b()*3:3+b()*4;cr.push([U,Z(U,ve)-.02,ve,.8+b()*.6,0,0,ql[Math.floor(b()*4)]])}for(let U=N;U<q;U+=1.7){let ve=b()<.5?-2.75:2.75+b();Rr.push([U+b(),Z(U,ve),ve,.12+b()*.2,b()*6,b(),null,1.3])}let Na=Yl(re),T=U=>{let ve=U.attributes.color;for(let He=0;He<ve.count;He++){Ie.fromBufferAttribute(ve,He);let st=Yl(Ie),it=Math.min(3,(st+(Na-st)*.85)/Math.max(.02,st));Ie.multiplyScalar(it);let at=Math.max(Ie.r,Ie.g,Ie.b);at>1&&Ie.multiplyScalar(1/at),ve.setXYZ(He,Ie.r,Ie.g,Ie.b)}return U},F=new hn({vertexColors:!0,flatShading:!0,emissive:2106396}),ne=M.bitki,J=()=>en([[new yr(1.1,0).scale(1.2,.8,1).translate(0,.5,0),M.kaya||M.dag[0]],[new yr(.7,0).translate(1.1,.3,.4),M.kaya||M.dag[2]]]),te=()=>en([[new ji(.3,2.2,4,9).translate(0,1.3,0),"#7FA873"],...[-1,1].flatMap(U=>[[new ji(.17,.5,3,8).rotateZ(Math.PI/2).translate(U*.5,1.2+U*.25,0),"#76A06B"],[new ji(.17,.7,3,8).translate(U*.82,1.65+U*.25,0),"#7FA873"]])]),Ne=()=>en([[Ke(.16,.24,1,7).translate(0,.5,0),"#7A6350"],...[0,1,2].flatMap(U=>[[new jt(1.25-U*.32,1.5,9).translate(0,1.6+U*.85,0),"#6F9A88"],[new jt(.85-U*.22,1.02,9).translate(0,1.87+U*.85,0),"#DCE6EC"]])]),Ze=()=>en([...[0,1,2,3].map(U=>[Ke(.13,.17,.95,7).rotateZ(-.08*U).translate(.03*U*U,.45+U*.88,0),U%2?"#A98660":"#9A7853"]),...[0,1,2,3,4,5,6].map(U=>[new jt(.3,1.9,4).scale(1,1,.3).translate(0,.95,0).rotateZ(-1.85).rotateY(U*.9).translate(.3,3.75,0),U%2?"#6FA85C":"#7DB56A"])]),Le=(U,ve)=>en([[Ke(.09,.09,1.9,8).translate(0,.95,0),"#EBDDD8"],[Ke(.85,.85,.28,24).rotateX(Math.PI/2).translate(0,2.5,0),U],[new qn(.5,.1,8,24).translate(0,2.5,.14),ve],[Ke(.2,.2,.06,14).rotateX(Math.PI/2).translate(0,2.5,.15),ve]]),ze=ne==="seker"?Le("#D995AE","#EBC6D0"):ne==="col"?te():ne==="kar"?Ne():ne==="sahil"?Ze():ne==="ocak"?J():Pt,et=ne==="seker"?Le("#94B9D0","#C6DAE5"):ne==="col"||ne==="ocak"?J():ne==="kar"?Ne():ne==="sahil"?Ze():Ct,pt=ne==="cayir"?U=>U:U=>U.filter((ve,He)=>He%5<3),Mt=U=>z===null?U:U.filter(ve=>ve[2]>-16);T(ze),et!==ze&&T(et),T(nn),Ht(ze,F,Mt(pt(An))),Ht(et,F,Mt(pt(Ri))),ne!=="kar"&&(Ht(nn,F,ne==="cayir"?si:si.filter((U,ve)=>ve%3===0)),Ht(un,de,ne==="cayir"?cr:cr.filter((U,ve)=>ve%3===0))),Ht(new yr(1,0),new hn({color:11117979,flatShading:!0}),Rr);let Je=[],Et=M.dag;for(let U=N-60;U<q+60;U+=13){let ve=9+b()*12,He=-88-b()*30;Je.push([new tr(1,2).scale(14+b()*12,ve,10).translate(U+b()*8,Q(U)-1.5,He),Et[Math.floor(b()*3)]])}V.add(new St(en(Je),de));let Jt=[];for(let U=N-40;U<q+60;U+=24){let ve=Q(Math.max(N,Math.min(q,U)))+15+b()*10,He=-105-b()*20,st=1.5+b()*1.3;[[0,0,3],[3,-.4,2.3],[-3,-.5,2.2],[1.2,1.3,2.2],[5.2,-.9,1.5]].forEach(([it,at,qe])=>Jt.push([new tr(qe*st,2).scale(1.15,.72,.8).translate(U+it*st,ve+at*st,He),"#ffffff"]))}M.ay||V.add(new St(en(Jt),new hn({vertexColors:!0,emissive:10335426,emissiveIntensity:.55,fog:!1})));let Vt=en([[new ji(.2,.26,3,8).translate(0,.3,0),"#ffffff"]]),zt=new Lt(.17,10,8),pn=["#E8913A","#4A8FD1","#5BB25E","#8D6CC9","#F0B23C","#D98484","#EDE6D6"],$e=["#F0CDA8","#DDB08A","#B98560","#8E6244"],mn=[],It=[],wn=[];[[3.2,"DEV TEKER \u015EOV","#2d4a6b"],[W.bitis*Oe-.6,"B\u0130T\u0130\u015E","#3a7a44"]].forEach(([U,ve,He])=>{let st=Z(U,-6.2)-.1,it=11;for(let qe=0;qe<4;qe++){wn.push([qt(it,.55+qe*.62,1,U,st+(.55+qe*.62)/2-.4,-5.2-qe),qe%2?"#C9B591":"#D6C4A2"]);for(let Ft=-it/2+.5;Ft<it/2-.3;Ft+=.68){if(b()<.1)continue;let Gt=U+Ft+qe%2*.25,Rn=st+.15+qe*.62;mn.push([Gt,Rn,-5.2-qe,1,0,0,pn[Math.floor(b()*7)]]),It.push([Gt,Rn+.76,-5.2-qe,1,0,0,$e[Math.floor(b()*4)]])}}[-1,1].forEach(qe=>wn.push([qt(.22,6.2,.22,U+qe*5.2,st+2.7,-8.9),"#8A8F96"]));let at=new St(new ui(9.6,1.7),new hn({map:Ts(1024,180,(qe,Ft,Gt)=>{qe.fillStyle=He,qe.fillRect(0,0,Ft,Gt),qe.strokeStyle="#f6e7c4",qe.lineWidth=10,qe.strokeRect(9,9,Ft-18,Gt-18),qe.fillStyle="#fff4d6",qe.font="900 104px system-ui,-apple-system,sans-serif",qe.textAlign="center",qe.textBaseline="middle",qe.fillText(ve,Ft/2,Gt/2+6)})}));at.position.set(U,st+4.9,-8.76),V.add(at),wn.push([qt(9.9,2,.16,U,st+4.9,-8.88),"#E8DCC0"])});let on={};W.isaret.forEach(U=>{let ve=U.tur==="nitro"?"N\u0130TRO":U.tur==="super"?"N\u0130TRO + ZIPLA":null;if(!ve)return;let He=(U.x-(U.tur==="nitro"?620:330))*Oe,st=Z(He,-3.9);on[ve]=on[ve]||new hn({map:Ts(512,160,(at,qe,Ft)=>{at.fillStyle="#3f6f9c",at.fillRect(0,0,qe,Ft),at.strokeStyle="#f3e7cc",at.lineWidth=10,at.strokeRect(9,9,qe-18,Ft-18),at.fillStyle="#fff4d6",at.font="900 "+(ve.length>6?58:92)+"px system-ui,-apple-system,sans-serif",at.textAlign="center",at.textBaseline="middle",at.fillText(ve,qe/2,Ft/2+4)})});let it=new St(new ui(3.2,1),on[ve]);it.position.set(He,st+2.1,-3.82),V.add(it),wn.push([qt(3.36,1.14,.1,He,st+2.1,-3.9),"#E8DCC0"],[qt(.14,1.9,.14,He-1.2,st+.7,-3.92),"#8A8F96"],[qt(.14,1.9,.14,He+1.2,st+.7,-3.92),"#8A8F96"])});let hr=V.userData.kopru=new Dt,zn=[],ai=U=>(e.zemin(W,U)+e.kopruYuk(W,U))*Oe;if(V.add(hr),W.siralar.forEach(([U,ve])=>{let He=U-e.KOPRU_EGIM,st=ve+e.KOPRU_EGIM,it=Math.round((st-He)/17);for(let qe=0;qe<it;qe++){let Ft=He+(st-He)*qe/it,Gt=He+(st-He)*(qe+1)/it,Rn=ai(Ft),yn=ai(Gt),Gn=Math.hypot((Gt-Ft)*Oe,yn-Rn);zn.push([new _n(Gn*.95,.08,2.3).rotateZ(Math.atan2(yn-Rn,(Gt-Ft)*Oe)).translate((Ft+Gt)/2*Oe,(Rn+yn)/2-.04,0),qe%2?"#c89a62":"#bf9058"])}let at=Math.round((ve-U+6)/86);for(let qe=0;qe<=at;qe++){let Ft=U-3+qe*86,Gt=e.zemin(W,Ft)*Oe,Rn=ai(Ft)-Gt;[-1,1].forEach(yn=>zn.push([qt(.1,Rn,.14,Ft*Oe,Gt+Rn/2-.06,yn*1.05),"#a97c4b"]))}}),zn.length){let U=new St(en(zn),de);U.castShadow=U.receiveShadow=!0,hr.add(U)}let wt=V.userData.hizli=new Dt;V.add(wt);let rn=null,Ln=[];W.isaret.forEach(U=>{if(U.tur!=="duz")return;let ve=U.x*Oe,He=Z(ve,-3.9);rn=rn||new hn({map:Ts(512,160,(it,at,qe)=>{it.fillStyle="#4d8a63",it.fillRect(0,0,at,qe),it.strokeStyle="#f3e7cc",it.lineWidth=10,it.strokeRect(9,9,at-18,qe-18),it.fillStyle="#fff4d6",it.font="900 74px system-ui,-apple-system,sans-serif",it.textAlign="center",it.textBaseline="middle",it.fillText("HIZLI GE\xC7",at/2,qe/2+4)})});let st=new St(new ui(3.2,1),rn);st.position.set(ve,He+2.1,-3.82),wt.add(st),Ln.push([qt(3.36,1.14,.1,ve,He+2.1,-3.9),"#E8DCC0"],[qt(.14,1.9,.14,ve-1.2,He+.7,-3.92),"#8A8F96"],[qt(.14,1.9,.14,ve+1.2,He+.7,-3.92),"#8A8F96"])}),Ln.length&&wt.add(new St(en(Ln),de));let Xt=en([[Ke(.27,.27,.6,16),"#7C9BB0"],...[-.2,.2].map(U=>[Ke(.285,.285,.05,16).translate(0,U,0),"#93AEC0"])]),ln=en([[qt(.12,1.3,.14,0,.65,0),"#A97C4B"],[Ke(.75,.75,.1,28).rotateZ(Math.PI/2).translate(0,1.5,0),"#D9C6A0"],...[[.56,"#C98F6A"],[.36,"#D9C6A0"],[.17,"#C98F6A"]].map(([U,ve],He)=>[Ke(U,U,.12+He*.015,24).rotateZ(Math.PI/2).translate(0,1.5,0),ve])]).rotateY(.75),Kn=W.hedefler.filter(U=>U.tur==="varil").length,ur=new hn({vertexColors:!0});V.userData.varil=new Xn(Xt,ur,Math.max(1,Kn*6)),V.userData.tahta=new Xn(ln,ur,Math.max(1,W.hedefler.length-Kn)),[V.userData.varil,V.userData.tahta].forEach(U=>{U.frustumCulled=!1,U.castShadow=U.receiveShadow=!0,V.add(U)});let cd=en([[Ke(.3,.3,2.2,14).rotateX(Math.PI/2),"#9A7550"],...[-1,1].map(U=>[Ke(.24,.24,.04,14).rotateX(Math.PI/2).translate(0,0,U*1.11),"#C4A37A"])]),Zl=W.engeller.filter(U=>U.tur==="kutuk").length,hd=en([[new Lt(.78,24,16),"#C98B55"],...[0,Math.PI/2].map(U=>[new qn(.775,.03,6,32).rotateY(U),"#8F6644"])]);V.userData.kutuk=new Xn(cd,ur,Math.max(1,Zl*3)),V.userData.toplar=new Xn(hd,ur,Math.max(1,W.engeller.length-Zl)),V.userData.toplar.count=W.engeller.length-Zl,[V.userData.kutuk,V.userData.toplar].forEach(U=>{U.frustumCulled=!1,U.castShadow=U.receiveShadow=!0,V.add(U)});let Cr=[];if(W.yaylar.forEach(U=>{let ve=(U+45)*Oe,He=B(ve);Cr.push([qt(1.8,.16,2.6,ve,He+.12,0),"#CF9152"],[qt(1.5,.05,2.2,ve,He+.22,0),"#DDBB80"]),[-.8,.8].forEach(st=>[-1.2,1.2].forEach(it=>Cr.push([Ke(.07,.07,.2,8).translate(ve+st,He+.08,it),"#8A8F96"])))}),W.camur.forEach(([U,ve])=>{let He=new ei,st=U*Oe,it=(ve-U)*Oe;He.absellipse(0,0,it/2,2.1,0,Math.PI*2),Cr.push([new fa(He,24).rotateX(-Math.PI/2).translate(st+it/2,B(st+it/2)+.03,0),M.ay?"#74767e":"#86684a"]);for(let at=0;at<7;at++)Cr.push([new _r(.16+at%3*.08,14).rotateX(-Math.PI/2).scale(1.5,1,1).translate(st+it*(.14+at*.12),B(st+1)+.045,(at*5%7-3)*.4),M.ay?"#7e8088":"#93745477".slice(0,7)])}),Cr.length){let U=new St(en(Cr),de);U.receiveShadow=!0,V.add(U)}V.userData.dev=W.boss?Re(W,V):null;let Ua=W.bitis*Oe,Kl=B(Ua);[-2.75,2.75].forEach(U=>{for(let ve=0;ve<10;ve++)wn.push([qt(.34,.5,.34,Ua,Kl+.2+ve*.5,U),ve%2?"#6B7178":"#EFECE2"])});for(let U=0;U<12;U++)wn.push([qt(.4,.5,.5,Ua,Kl+5.25,-2.75+U*.5),U%2?"#6B7178":"#EFECE2"]),U<9&&[0,1].forEach(ve=>wn.push([qt(.45,.03,.52,Ua+ve*.45,Kl+.012,-2.08+U*.52),(U+ve)%2?"#7A7F85":"#EFECE2"]));let Jl=new St(en(wn),de);Jl.castShadow=Jl.receiveShadow=!0,V.add(Jl),Ht(Vt,de,mn),Ht(zt,new hn,It);let ud=K_.map(J_),fd=new Ei({vertexColors:!0,flatShading:!0,roughness:.55,metalness:.1});V.userData.hurda=W.arabalar.map((U,ve)=>{let He=new St(ud[U.renk],fd);return He.position.set((U.x+U.w/2)*Oe,e.zemin(W,U.x+U.w/2)*Oe,(b()-.5)*.25),He.rotation.y=(ve%3===1?Math.PI:0)+(b()-.5)*.05,He.castShadow=He.receiveShadow=!0,V.add(He),He});let dd=Wl([Ke(.29,.29,.09,28).rotateX(Math.PI/2).toNonIndexed(),...[-1,1].flatMap(U=>{let ve=new ei;for(let He=0;He<10;He++){let st=Math.PI/2+He*Math.PI/5,it=He%2?.075:.165;ve[He?"lineTo":"moveTo"](Math.cos(st)*it,Math.sin(st)*it)}return ve.closePath(),[new qn(.265,.03,6,28).translate(0,0,U*.045).toNonIndexed(),new er(ve,{depth:.03,bevelEnabled:!1}).translate(0,0,U>0?.04:-.07)]})]),Fa=new Xn(dd,Nt(15776830,{roughness:.42,metalness:.55}),Math.max(1,W.altinlar.length));if(Fa.frustumCulled=!1,Fa.castShadow=!0,V.add(Fa),V.userData.altin=Fa,V.traverse(U=>{U!==V&&!U.isLight&&(U.updateMatrix(),U.matrixAutoUpdate=!1)}),V.userData.dev){let U=V.userData.dev;[...U.p,...U.dg,...U.ls,...U.tp,U.ok].forEach(ve=>{ve.matrixAutoUpdate=!0})}return V}let _e=Ts(64,64,W=>{let V=W.createRadialGradient(32,32,2,32,32,31);V.addColorStop(0,"rgba(255,255,255,.9)"),V.addColorStop(.5,"rgba(255,255,255,.45)"),V.addColorStop(1,"rgba(255,255,255,0)"),W.fillStyle=V,W.fillRect(0,0,64,64)}),Pe=[];for(let W=0;W<26;W++){let V=new Qs(new as({map:_e,color:13217414,transparent:!0,opacity:0,depthWrite:!1}));V.visible=!1,V.userData={},n.add(V),Pe.push(V)}let ae=0;function Te(W,V,b,M,N,q,K){let $=Pe.find(le=>!le.visible);$&&($.visible=!0,$.position.set(W,V,b),$.userData={vx:M,vy:N,r:q,t:0,omur:K},$.material.opacity=0)}function Be(W,V,b,M){b=M?Math.ceil(b/2):b;for(let N=0;N<b;N++)Te(W*Oe+(Math.random()-.5)*2.2,V*Oe+.1+Math.random()*.3,(Math.random()-.3)*2.4,(Math.random()-.5)*(M?.8:1.4),.35+Math.random()*.5,.5+Math.random()*.4,M?1.6:1.3)}let je=[[[-1.1,0],[1.1,0],[-1.66,1.36,.05],[1.6,1.3,.05],[-.62,2.2,.05],[.6,2.25,.05]],[[-1.1,0],[1.1,0],[-1.7,.85,.05],[1.7,.65,.05],[-.7,1.45,.05],[.3,1.45,.05]]],we={uzak:1.42,ky:3},Xe=0,At=0,Qe=0,Ve=new an,ot=0;function pe(W,V){let b=p.kok.position,M=d.userData.altin,N=0;g.altinlar.forEach((q,K)=>{q.alindi&&(q.t3=Math.min(1,(q.t3||0)+W*2.2));let $=q.x*Oe;if(q.t3>=1||Math.abs($-x*Oe)>26)return;let le=q.t3||0;Ve.position.set($+(b.x-$)*le,q.y*Oe+(b.y-q.y*Oe)*le,0),Ve.rotation.set(0,V?.35:.35+Math.sin(ot*1.3+K*.5)*.7,0),Ve.scale.setScalar(1-le*le),Ve.updateMatrix(),M.setMatrixAt(N++,Ve.matrix)}),M.count=N,M.instanceMatrix.needsUpdate=!0}function Re(W,V){let b=W.boss,M=new Dt,N=[],q=(de,ce)=>Nt(As(de),Object.assign({roughness:.75,metalness:.05},ce)),K=q("#8C939B"),$=q("#6F757D"),le=q("#A7ACB0"),X=q("#B07F5C"),ee=q("#6F92AD"),he=q("#CDA95A"),P=q("#7FA07A");M.position.set(b.x*Oe,B(b.x*Oe),0),V.add(M);let re=(de,ce,ke,lt)=>{let Ht=new Dt;lt(Ht);let tn=lr(Ht);tn.position.set(de,ce,ke),tn.userData.ev=wr(de,ce,ke),M.add(tn),N.push(tn)},se=(de,ce)=>ke=>{if(G(ke,Ue(1.5,1.2,1.5,.16),de),[-.36,.36].forEach(lt=>{G(ke,new Lt(.27,18,12),De.beyaz,-.72,.12,lt),G(ke,new Lt(.13,12,8),De.goz,-.95,.1,lt)}),G(ke,Ue(.12,.16,.9,.05),$,-.76,-.36,0),[-.8,.8].forEach(lt=>G(ke,Ke(.18,.18,.16,14),he,0,.05,lt,Math.PI/2)),ce){G(ke,Ke(.62,.56,.3,20),he,0,.75,0);for(let lt=0;lt<6;lt++)G(ke,new jt(.14,.4,8),he,Math.cos(lt*Math.PI/3)*.52,1.05,Math.sin(lt*Math.PI/3)*.52)}else G(ke,Ke(.03,.03,.5,6),$,0,.8,0),G(ke,new Lt(.12,12,8),X,0,1.08,0)},xe=(de,ce)=>ke=>{let lt=La(de,ce,"#A9A07C",!0);ke.add(lt)};if(b.tur==="robot"||b.tur==="kral"){let de=b.tur==="kral",ce=de?ee:X;re(-.55,3.1,1.35,ke=>{G(ke,Ue(.5,1.7,.5,.12),K,0,-.5,0,0,0,-.35),G(ke,Ue(.7,.6,.7,.14),he,-.4,-1.45,0)}),re(-.55,3.1,-1.35,ke=>{G(ke,Ue(.5,1.7,.5,.12),K,0,-.5,0,0,0,-.35),G(ke,Ue(.7,.6,.7,.14),he,-.4,-1.45,0)}),de&&[-1.1,1.1].forEach(ke=>re(.1,4.05,ke,xe(.55,.5))),re(.1,3,0,ke=>{G(ke,Ue(1.5,1.5,2,.16),ce),G(ke,Ue(.08,.7,1.1,.03),le,-.76,.05,0),[-.3,0,.3].forEach(lt=>G(ke,Ke(.11,.11,.08,12),he,-.82,.12,lt,0,0,Math.PI/2))}),re(0,de?4.75:4.4,0,se(de?le:K,de)),re(.1,1.85,0,ke=>{G(ke,Ue(1.3,.8,1.7,.14),$)}),[-.6,.6].forEach(ke=>re(0,.75,ke,lt=>{G(lt,Ue(.6,1.3,.6,.1),K,0,.1,0),G(lt,Ue(1.3,.45,.8,.12),ce,-.15,-.5,0)}))}else b.tur==="kamyon"?(re(-.3,5,0,de=>{[-.5,.5].forEach(ce=>G(de,Ke(.12,.12,1.2,12),le,1,-.1,ce)),G(de,Ue(1.6,.16,1.9,.06),$,0,0,0)}),re(0,4.2,0,de=>{G(de,Ue(1.8,1.3,1.9,.18),ee),[-.45,.45].forEach(ce=>{G(de,new Lt(.34,18,12),De.beyaz,-.85,.12,ce),G(de,new Lt(.16,12,8),De.goz,-1.14,.1,ce),G(de,Ue(.12,.14,.6,.04),$,-.98,.5,ce,ce*.6)})}),re(-.2,2.9,0,de=>{G(de,Ue(3.4,1.2,2.2,.2),ee),G(de,Ue(.1,.5,1.5,.03),le,-1.72,0,0);for(let ce=0;ce<5;ce++)G(de,new jt(.12,.3,4),De.beyaz,-1.78,.02,-.56+ce*.28,0,0,Math.PI)}),re(0,1.95,0,de=>{G(de,Ue(3.2,.3,1.6,.08),$),[-1.1,1.1].forEach(ce=>G(de,Ke(.12,.12,2.3,12),K,ce,-.6,0,Math.PI/2))}),[[-1.25,1.25],[1.25,1.25],[-1.25,-1.25],[1.25,-1.25]].forEach(([de,ce])=>re(de,1.25,ce,xe(1.22,.9)))):([-1,1].forEach(de=>re(.7,3.2,de*1,ce=>G(ce,ri(mi([[0,0],[.4,1.4],[1.9,1.9],[1.6,1.1],[2,.7],[1.2,.5],[1.1,.05]]),.1,.02),le,0,0,0,de*.4))),re(-1.6,5.3,0,de=>{G(de,Ue(1.5,.75,1.2,.16),P,-.2,0,0),G(de,Ue(1.1,.2,1,.06),$,-.4,-.5,0,0,0,.18),[-.36,.36].forEach(ce=>{G(de,new Lt(.25,16,12),De.beyaz,-.35,.42,ce),G(de,new Lt(.12,12,8),De.goz,-.55,.45,ce),G(de,new jt(.13,.7,10),he,.45,.6,ce,0,0,-.6)})}),[[-1.35,4.5],[-1,3.75]].forEach(([de,ce])=>re(de,ce,0,xe(.5,.6))),re(.3,2.6,0,de=>{G(de,Ue(2.8,1.6,1.8,.3),P);for(let ce=0;ce<4;ce++)G(de,new jt(.22,.6,4),he,-.9+ce*.6,1,0)}),re(2.4,2,0,de=>G(de,new jt(.5,2.2,12),P,0,0,0,0,0,-1.9)),[[-.7,.6],[1.2,.6],[-.7,-.6],[1.2,-.6]].forEach(([de,ce])=>re(de,.9,ce,ke=>{G(ke,Ue(.55,1.6,.55,.12),K),G(ke,Ue(.8,.3,.7,.08),$,-.12,-.7,0)})));N.forEach(de=>{de.userData.t=0});let Se=b.dugme.map(de=>{let ce=new Dt,ke=de.x*Oe;G(ce,Ke(1.05,1.15,.1,28),De.sasi,0,.05,0);let lt=G(ce,Ke(.82,.86,.2,28),he,0,.16,0);return lt.castShadow=!1,ce.position.set(ke,B(ke),0),V.add(ce),lt}),be=[0,1,2,3].map(()=>{let de=La(.62,.7,"#A9A07C",!0);return de.visible=!1,V.add(de),de}),Ie=[0,1,2].map(()=>{let de=new St(new Lt(.4,18,12),he);return de.castShadow=!0,de.visible=!1,V.add(de),de}),tt=new Dt,Me=q("#E8E2D0",{roughness:1}),Ye=q("#3F6E9A",{roughness:1});return G(tt,new jt(.78,.95,4),Ye,0,.48,0,Math.PI,Math.PI/4),G(tt,Ue(.55,1.1,.55,.08),Ye,0,1.45,0),G(tt,Ue(.72,.16,.72,.05),Me,0,2.05,0),tt.visible=!1,V.add(tt),{K:M,p:N,dg:Se,ls:be,tp:Ie,ok:tt,okB:0,sal:0}}function ge(W){let V=g.boss,b=d.userData.dev;if(!b)return;let M=b.p.length,N=V.can<=0?M:Math.floor((1-V.can/V.tamCan)*M+.001);b.sal+=W;let q=Math.sin(b.sal*1.1)*.025+Math.sin(Math.PI*V.vurT)*.09;b.p.forEach(($,le)=>{let X=$.userData.ev,ee=$.userData;if(le<N){ee.t=Math.min(1.5,ee.t+W);let he=ee.t,P=(le%2?1:-1)*(.5+le%3*.35);$.position.set(X.x+P*he*1.3+(le%4-1.5)*.2*he,Math.max(.35,X.y+1.4*he-4.6*he*he),X.z-he*(2.6+le%3*.7+X.z*.5)),$.rotation.set(he*.9,0,-P*he*1.2)}else $.position.set(X.x+Math.sin(q)*X.y,X.y,X.z),$.rotation.set(0,0,-q)});let K=V.can>0&&V.ok>=0?V.dugme[V.ok]:null;if(K&&b.okB<.02&&(b.okX=K.x),b.okB+=((K&&K.x===b.okX?1:0)-b.okB)*Math.min(1,W*4),b.ok.visible=b.okB>.02,b.ok.visible){let $=b.okX*Oe;b.ok.position.set($,B($)+2.9+Math.sin(b.sal*3)*.28,0),b.ok.scale.setScalar(b.okB)}V.dugme.forEach(($,le)=>{let X=$.hazir&&V.can>0?.16:.04;b.dg[le].position.y+=(X-b.dg[le].position.y)*Math.min(1,W*8)}),b.ls.forEach(($,le)=>{let X=V.lastik[le];if($.visible=!!X,X){let ee=X.x*Oe,he=X.dt||0;$.position.set(ee,B(ee)+.62+Math.max(0,2.4*he-2.4*he*he),-he*3),$.rotation.set(he*2,0,-ee/.62*-1)}}),b.tp.forEach(($,le)=>{let X=V.top[le];if($.visible=!!X,X){let ee=X.x0*Oe,he=(V.x-40)*Oe,P=X.t;$.position.set(ee+(he-ee)*P,B(ee)+.4+(3-.4)*P+4*P*(1-P)*2.2,0)}})}let Ae=[],fe=[[-.32,.3],[.32,.3],[0,.84]];function nt(W,V){let b=V,M=0,N=0,q=d.userData.kutuk,K=d.userData.toplar;g.engeller.forEach(($,le)=>{$.tur==="kutuk"&&$.dev&&Ae[le]<1.4&&(Ae[le]=Math.min(1.4,Ae[le]+W),b=!0)}),Ve.scale.setScalar(1),b&&(g.engeller.forEach(($,le)=>{if($.tur!=="kutuk")return;let X=Ae[le],ee=X*(1.8-X*.64),he=$.x*Oe;fe.forEach(([P,re],se)=>{let xe=(.8+se*.55)*($.dev||1),Se=he+P+xe*ee;Ve.position.set(Se,Math.max(B(Se)+.3,B(he)+re+(X?.8*X-4*X*X:0)),-ee*(.4+se*.3)),Ve.rotation.set(0,0,-xe*ee/.3),Ve.updateMatrix(),q.setMatrixAt(M++,Ve.matrix)})}),q.count=M,q.instanceMatrix.needsUpdate=!0),K.count&&(g.engeller.forEach($=>{if($.tur!=="top")return;let le=$.x*Oe;Ve.position.set(le,B(le)+.78+e.topY(g,$)*Oe,0),Ve.rotation.set(0,.4,.3),Ve.updateMatrix(),K.setMatrixAt(N++,Ve.matrix)}),K.instanceMatrix.needsUpdate=!0)}let Fe=34,rt=new Xn(new _r(.09,6),new hn({side:ti}),Fe);rt.frustumCulled=!1,rt.visible=!1,n.add(rt);function ye(){let W=Xl[g.tema].hava;if(rt.visible=!!W,W){let V=new ft;for(let b=0;b<Fe;b++)rt.setColorAt(b,V.set(W[b%W.length]));rt.instanceColor.needsUpdate=!0}}function _t(){if(!rt.visible)return;let W=34,V=20;for(let b=0;b<Fe;b++){let M=-9+b*7%13,N=(b*9.7+ot*.35+Math.sin(ot*.5+b)*.5-x*Oe)%W,q=(N+W)%W-W/2+x*Oe,K=((b*5.3-ot*(.5+b%4*.12)-m*Oe)%V+V)%V-V/2+m*Oe+3;Ve.position.set(q,K,M),Ve.rotation.set(ot*.5+b,ot*.4+b*2,0),Ve.scale.setScalar(1),Ve.updateMatrix(),rt.setMatrixAt(b,Ve.matrix)}rt.instanceMatrix.needsUpdate=!0}let O=[[-.58,.3],[0,.3],[.58,.3],[-.29,.9],[.29,.9],[0,1.5]];function Wt(W,V){let b=V,M=0,N=0,q=d.userData.varil,K=d.userData.tahta;g.hedefler.forEach(($,le)=>{$.dev&&H[le]<1.6&&(H[le]=Math.min(1.6,H[le]+W),b=!0)}),b&&(g.hedefler.forEach(($,le)=>{let X=H[le],ee=$.x*Oe,he=$.dev||1;if($.tur==="varil")O.forEach(([P,re],se)=>{let xe=(.7+(se*7+le*3)%5*.28)*he,Se=((se*5+le)%4-1.5)*.45,be=X*(1.6-X*.5)/1.28,Ie=ee+P+xe*be*1.1,tt=B(Ie)+.28;Ve.position.set(Ie,X?Math.max(tt,B(ee)+re+1.2*X-4.2*X*X):B(ee)+re,Se*be),Ve.rotation.set(0,0,0),X&&Ve.rotation.set(Math.min(1,X*2.2)*Math.PI/2,0,-xe*be*1.5,"YXZ"),Ve.scale.setScalar(1),Ve.updateMatrix(),q.setMatrixAt(M++,Ve.matrix)});else{let P=Math.min(1,X/.9);Ve.position.set(ee,B(ee),0),Ve.rotation.set(0,0,-he*P*P*(3-2*P)*1.45),Ve.scale.setScalar(1),Ve.updateMatrix(),K.setMatrixAt(N++,Ve.matrix)}}),q.count=M,K.count=N,q.instanceMatrix.needsUpdate=K.instanceMatrix.needsUpdate=!0)}let gt=[0,1,2,3].map(()=>{let W=new St(new Lt(.15,14,10),De.sasi);return W.castShadow=!0,W.visible=!1,n.add(W),W});function Ut(W,V,b,M){ot+=W,M&&v(W);let N=g.boss,q=N&&N.acik&&N.yikT<2?1:0,K=q?V.x+Math.max(0,Math.min(330,(N.x-V.x)*.5-60)):V.x+Math.max(-60,Math.min(160,V.vx*.3)),$=V.y+40,le=Math.abs($-m),X=Math.max(0,V.y-e.zemin(g,V.x)-90);x+=(K-x)*Math.min(1,W*(q?1.6:3)),m+=($-m)*Math.min(1,W*((b?we.ky:3.4)+Math.max(0,le-60)*.045)),At+=((V.nitroAcik?1:0)-At)*Math.min(1,W*4),Qe+=(Math.min(.34,X/750)+(b?.05:.1)*At+q*.12-Qe)*Math.min(1,W*1.6);let ee=l/h*Oe*we.uzak*(1+Qe),he=ee/2/Math.tan(r.fov*Math.PI/360),P=x*Oe,re=m*Oe,se=.2,xe=.2,Se=ee*(c/l)*(c<l?.08:.1),be=-ee*.02;r.position.set(P+Se+Math.sin(xe)*he,re+be+Math.sin(se)*he,Math.cos(xe)*Math.cos(se)*he),r.lookAt(P+Se,re+be,0);let Ie=26/1024,tt=Math.round(P/Ie)*Ie,Me=Math.round(re/Ie)*Ie;o.target.position.set(tt+1,Me,0),o.position.set(tt-8,Me+20,13);let Ye=Math.max(-14,Math.min(14,V.yay*.08))*Oe,de=W>0?(V.vx-f)/W:0;f=V.vx,u+=((V.yerde?Math.max(-.05,Math.min(.05,de*7e-5))+(V.nitroAcik?.09:0):0)-u)*Math.min(1,W*5);let ce=0,ke=V.aci+(V.kegim||0),lt=Math.cos(ke),Ht=Math.sin(ke),tn=(V.y+V.tumsek)*Oe;je[p.alcak?1:0].forEach(([Ot,C,j])=>{C>1&&p.kal&&(C+=p.kal);let me=V.x*Oe+Ot*lt-C*Ht;ce=Math.max(ce,B(me)+(j||p.R)-(tn+Ot*Ht+C*lt))}),Xe+=(ce-Xe)*Math.min(1,W*(ce>Xe?22:9)),p.kok.position.set(V.x*Oe,tn+Xe,0),p.kok.rotation.set(0,V.fir-Math.sin(V.fir)*.35,ke,"ZYX"),p.alev.visible=At>.03,p.alev.scale.set(Math.max(.01,At),.5+At*.5,.5+At*.5),p.alev.scale.z=1,nt(W),ge(W),_t(),oe&&(Wt(W),gt.forEach((Ot,C)=>{let j=V.mermi[C];Ot.visible=!!j,j&&Ot.position.set(j.x*Oe,j.y*Oe,0)})),p.govde.position.x=-.12*Math.sin(Math.PI*(V.tepme||0)),p.govde.position.y=Ye,p.govde.rotation.z=u,p.tekerler.forEach(Ot=>{Ot.rotation.z=-(V.x*Oe)/p.R}),d.userData.hurda.forEach(Ot=>{let C=Ot.userData.c,j=C.ezik?1-(1-C.t)*(1-C.t):0;Ot.morphTargetInfluences[0]=j}),pe(W,b),ae+=W,M&&V.yerde&&Math.abs(V.vx)>160&&ae>(b?.26:.16)&&(ae=0,Te((V.x-60)*Oe,V.y*Oe-p.R+.15,.9+Math.random()*.4,V.vx*Oe*.12,.35,.34,1.1)),Pe.forEach(Ot=>{if(!Ot.visible)return;let C=Ot.userData;if(C.t+=W,C.t>=C.omur){Ot.visible=!1;return}let j=C.t/C.omur;Ot.position.x+=C.vx*W,Ot.position.y+=C.vy*W,Ot.scale.setScalar(C.r*(1+j*1.8)),Ot.material.opacity=Math.min(1,j*6)*(1-j)*.4}),t.render(n,r)}let Ce={};function yt(W,V){let b=W.gor||W.id;if(!Ce[b]){let M=new Ji,N=p&&p.kok.parent,q=ad(W);M.background=new ft(14478301),M.environment=a,M.environmentIntensity=.5,M.add(new ps(16777215,10127978,1.1));let K=new ms(16773334,2.4);K.position.set(3,7,6),K.castShadow=!0,K.shadow.mapSize.set(1024,1024),Object.assign(K.shadow.camera,{left:-4,right:4,top:4,bottom:-4}),K.shadow.normalBias=.03,M.add(K);let $=new St(new _r(30,32),new hn({color:13483674}));$.rotation.x=-Math.PI/2,$.position.y=-q.R,$.receiveShadow=!0,M.add($),M.fog=new rs(14478301,14,26),q.kok.position.set(0,0,0),q.kok.rotation.set(0,0,0),q.alev.visible=!1,q.govde.position.y=q.govde.position.x=0,q.govde.rotation.z=0,M.add(q.kok);let le=new Sn(28,380/220,.5,60);le.position.set(4.4,2.3,6.9),le.lookAt(0,W.tur==="araba"?.42+(q.kal||0)*.6:.78,0),t.setPixelRatio(1),t.setSize(380,220,!1),t.render(M,le);let X=document.createElement("canvas");X.width=380,X.height=220,X.getContext("2d").drawImage(i,0,0),Ce[b]=X,M.remove(q.kok),K.dispose(),$.geometry.dispose(),N&&p===q&&n.add(q.kok),w()}V.getContext("2d").drawImage(Ce[b],0,0)}return i.addEventListener("webglcontextlost",W=>{W.preventDefault(),document.getElementById("hata").style.display="flex"}),{boyut:A,bolumKur:ie,ciz:Ut,toz:Be,resim:yt,bilgi:()=>({kal:S,cagri:t.info.render.calls,ucgen:t.info.render.triangles,geo:t.info.memory.geometries,doku:t.info.memory.textures})}}(function(){var i=function(C){return document.getElementById(C)},e=0,t=0,n=null;try{n=ld(i("sahne"),ct)}catch(C){window.console&&console.warn(C),i("yukl").style.display="none",i("hata").style.display="flex";return}function r(){e=window.innerWidth,t=window.innerHeight,n.boyut(e,t)}window.addEventListener("resize",function(){r(),Ie=!0}),r();var s="dt3d_kayit",a="dt3d_kayit_yedek",o=ct.ARACLAR,c=ct.BOLUM_SAYISI;function l(C){try{return JSON.parse(localStorage.getItem(C))}catch{return null}}var h=ct.birlestir(l(s),l(a));ct.HAZIR.forEach(function(C){h.sahip.indexOf(C)<0&&h.sahip.push(C)}),o.indexOf(h.secili)<0&&(h.secili="turuncu");var d=ct.eskiyeHediye((l(s)||l(a)||(h.parca={}),h));function p(){try{var C=JSON.stringify(h);localStorage.setItem(s,C),localStorage.setItem(a,C)}catch{}}p(),h.surum>=2||(h.enBolum>=10&&(h.enBolum=Math.max(11,h.enBolum)),h.surum=2,p());var g="dt3d_ayar",x=Object.assign({ses:1,muzik:!0,anlat:!0,sakin:!0},l(g)||{}),m=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function u(){return x.sakin||m}function f(){try{localStorage.setItem(g,JSON.stringify(x))}catch{}}var _=[0,.18,.4],S=["\u{1F507} Kapal\u0131","\u{1F508} K\u0131s\u0131k","\u{1F509} Orta"],y=null,E=null,w=null,v=null;function A(){if(y){y.state==="suspended"&&y.resume();return}try{y=new(window.AudioContext||window.webkitAudioContext)}catch{return}E=y.createGain(),E.connect(y.destination),w=y.createGain(),w.connect(E),v=y.createGain(),v.connect(E),D()}function D(){y&&(E.gain.setTargetAtTime(_[x.ses],y.currentTime,.1),w.gain.setTargetAtTime(x.muzik?.55:0,y.currentTime,.2),v.gain.setTargetAtTime(1,y.currentTime,.05))}function R(C,j,me,We,ht,Pt){var bt=y.createOscillator(),Ct=y.createGain();bt.type=We,bt.frequency.value=C,bt.connect(Ct),Ct.connect(Pt||v),Ct.gain.setValueAtTime(1e-4,j),Ct.gain.exponentialRampToValueAtTime(ht,j+.02),Ct.gain.exponentialRampToValueAtTime(1e-4,j+me),bt.start(j),bt.stop(j+me+.05)}var L=null;function B(C,j,me,We,ht){if(!L){L=y.createBuffer(1,y.sampleRate,y.sampleRate);for(var Pt=L.getChannelData(0),bt=0;bt<Pt.length;bt++)Pt[bt]=Math.random()*2-1}var Ct=y.createBufferSource(),nn=y.createBiquadFilter(),un=y.createGain();Ct.buffer=L,nn.type="lowpass",nn.frequency.value=We,Ct.connect(nn),nn.connect(un),un.connect(ht||v),un.gain.setValueAtTime(me,C),un.gain.exponentialRampToValueAtTime(1e-4,C+j),Ct.start(C),Ct.stop(C+j+.05)}var Q={dosya:null,notalar:[[330,0,.5,"square",.12],[415,0,.5,"square",.1]]},I={ezme:function(){if(y){var C=y.currentTime;B(C,.35,.5,700),R(110,C,.25,"triangle",.35)}},altin:function(){if(y){var C=y.currentTime;R(988,C,.12,"sine",.18),R(1319,C+.07,.18,"sine",.15)}},inis:function(){if(y){var C=y.currentTime;B(C,.25,.35,400)}},takla:function(){if(y){var C=y.currentTime;[523,659,784,1047].forEach(function(j,me){R(j,C+me*.09,.22,"triangle",.2)})}},top:function(){if(y){var C=y.currentTime;B(C,.4,.4,320),R(82,C,.3,"triangle",.4)}},alkis:function(){if(y)for(var C=y.currentTime,j=0;j<14;j++)B(C+.15+j*.085+Math.random()*.04,.09,.1+.06*Math.sin(j/13*Math.PI),2600)},korna:function(){if(y){if(Q.dosya){var C=new Audio(Q.dosya);C.volume=Math.min(1,_[x.ses]*2);var j=C.play();j&&j.catch&&j.catch(function(){});return}var me=y.currentTime;Q.notalar.forEach(function(We){R(We[0],me+We[1],We[2],We[3],We[4])})}},nitro:function(){if(y){var C=y.currentTime;B(C,.9,.22,900),R(150,C,.7,"triangle",.16)}},firil:function(){if(y){var C=y.currentTime;[659,784,988].forEach(function(j,me){R(j,C+me*.07,.18,"sine",.16)})}},satin:function(){if(y){var C=y.currentTime;[392,523,659,784,1047].forEach(function(j,me){R(j,C+me*.1,.3,"triangle",.2)})}},bitis:function(){if(y){var C=y.currentTime;[523,523,659,784,659,784,1047].forEach(function(j,me){R(j,C+me*.13,.25,"triangle",.2)})}}},Y=null,Z=null;function z(){if(!(!y||Y)){Y=y.createOscillator(),Z=y.createGain();var C=y.createBiquadFilter();C.type="lowpass",C.frequency.value=300,Y.type="sawtooth",Y.frequency.value=45,Y.connect(C),C.connect(Z),Z.connect(v),Z.gain.value=1e-4,Y.start()}}function oe(){if(Y){try{Y.stop()}catch{}Y=null,Z=null}}function H(C,j){if(Y){var me=y.currentTime;Y.frequency.setTargetAtTime(40+Math.min(700,Math.abs(C))*.09+(j?12:0),me,.1),Z.gain.setTargetAtTime(j?.07:.035,me,.15)}}var ie={zaman:0,adim:0,aktif:!1,parca:null},ue=[[0,2,4,7,9],[0,2,4,5,7,9,11],[0,3,5,7,10],[0,2,4,7,9]];function _e(C){var j=ct.rng(C),me=[196,220,247,262,294][Math.floor(j()*5)],We=ue[Math.floor(j()*ue.length)],ht=104+Math.floor(j()*28),Pt=[0,3,4,0,5,3,4,4].map(function(){return[0,3,4,5][Math.floor(j()*4)]});Pt[0]=0;for(var bt=[],Ct=0;Ct<32;Ct++)bt.push(j()<.62?We[Math.floor(j()*We.length)]+(j()<.25?12:0):null);var nn=Math.floor(j()*3);return{kok:me,gam:We,tempo:ht,akor:Pt,mel:bt,bateri:nn,melTip:j()<.5?"triangle":"square"}}function Pe(C){y&&(ie.parca=_e(C),ie.adim=0,ie.zaman=y.currentTime+.15,ie.aktif=!0)}function ae(){ie.aktif=!1}function Te(){if(!(!y||!ie.aktif||!x.muzik))for(var C=ie.parca,j=60/C.tempo/2;ie.zaman<y.currentTime+.25;){var me=ie.zaman,We=ie.adim,ht=Math.floor(We/8)%8,Pt=C.akor[ht],bt=C.kok*Math.pow(2,[0,2,4,5,7,9][Pt%6]/12);We%4===0&&R(bt/2,me,j*3.5,"triangle",.22,w);var Ct=C.mel[We%32];(Ct!==null&&We%2===0||Ct!==null&&C.tempo<115)&&R(bt*Math.pow(2,Ct/12),me,j*1.6,C.melTip,C.melTip==="square"?.05:.11,w),C.bateri>0&&We%4===0&&B(me,.08,.12,200,w),C.bateri>1&&We%4===2&&B(me,.05,.06,4e3,w),ie.zaman+=j,ie.adim++}}var Be={basla:["Motorlar haz\u0131r m\u0131? Hadi gidelim!","G\xF6steri ba\u015Fl\u0131yor!","Kemerler tak\u0131ld\u0131, yola \xE7\u0131k\u0131yoruz!","Seyirciler seni bekliyor!","Bug\xFCn \xE7ok g\xFCzel bir g\xFCn, haydi s\xFCr!","Kemer tamam, kask tamam, kuyruk da tamam! Hadi!","Teker teker de\u011Fil, dev teker dev teker!","Bug\xFCn \xE7amur bizden korksun!","\xDC\xE7, iki, bir... Gaz!","Hurda arabalar titriyor, sen geliyorsun!","Hav hav! Yani hadi gidelim!","Motor g\xFCrl\xFCyor, ben de kuyruk sall\u0131yorum!","Bu yolda bizi kimse durduramaz!","Seyirciler patlam\u0131\u015F m\u0131s\u0131rlar\u0131n\u0131 haz\u0131rlad\u0131!","Kamyon parl\u0131yor, s\xFCr\xFCc\xFC haz\u0131r, g\xF6steri ba\u015Flas\u0131n!","Bak bakal\u0131m bu b\xF6l\xFCmde neler var!","G\xF6zlerini yoldan ay\u0131rma, ben de ay\u0131rmayaca\u011F\u0131m!"],ezme:["Ezdin!","\xC7at\u0131r \xE7at\u0131r!","Hurda araba d\xFCmd\xFCz oldu!","Bir tane daha!","Krak! Harika!","Ezme ustas\u0131!","Pat! Araba g\xF6zleme oldu!","Bu arabadan art\u0131k tost olur!","K\u0131rt k\u0131rt k\u0131rt!","Hurda araba: ah! Kamyon: hah!","D\xFCmd\xFCz, t\u0131pk\u0131 k\xE2\u011F\u0131t gibi!","Bir daha, bir daha!","Ezdik ge\xE7tik!","Ooo, bu sesi \xE7ok sevdim!","Hurdac\u0131 amca \xE7ok sevinecek!","Araba dedi ki: Bana da m\u0131?","Tekerin alt\u0131nda ne vard\u0131 \xF6yle?","Ezme \u015Fampiyonu geliyor!","\xC7\u0131t\u0131r \xE7\u0131t\u0131r, kurabiye gibi!","Bir hurda daha tarihe kar\u0131\u015Ft\u0131!"],takla:["Takla! Muhte\u015Fem!","Vay, bir tur d\xF6nd\xFCn!","Seyirciler alk\u0131\u015Fl\u0131yor!","Bu taklaya bay\u0131ld\u0131m!","U\xE7an kamyon!","D\xFCnya bir d\xF6nd\xFC, sen bir d\xF6nd\xFCn!","Havada pervane gibisin!","Benim bile ba\u015F\u0131m d\xF6nd\xFC!","Takla ustas\u0131 sahnede!","Kuyru\u011Fumu kovalar gibi d\xF6nd\xFCn!","Ters, d\xFCz, yine d\xFCz! Bravo!","Kamyon u\xE7tu, kamyon d\xF6nd\xFC, kamyon kondu!","O ne \xF6yle, ku\u015F mu, u\xE7ak m\u0131? Kamyon!","Seyirciler aya\u011Fa kalkt\u0131!","Bu takla ders kitab\u0131na girer!","Yuvarlak yuvarlak, harika!","Ooo, tam tur!"],ciftTakla:["\u0130ki takla! \u0130nan\u0131lmaz!","\xC7ift takla! \u015Eampiyon!","Bu bir rekor olabilir!","\u0130ki tur! Ba\u015F\u0131m f\u0131r\u0131l f\u0131r\u0131l!","\xC7ift takla, \xE7ifte alk\u0131\u015F!","Bunu g\xF6ren bir daha g\xF6rmek ister!","Kamyon de\u011Fil, sanki topa\xE7!","\u0130ki kere d\xF6nd\xFCn, iki kere alk\u0131\u015Fl\u0131yorum!","Hav hav hav! Bu inan\u0131lmazd\u0131!"],zipla:["U\xE7tun!","Ne g\xFCzel z\u0131plad\u0131n!","Havada s\xFCz\xFCl\xFCyorsun!","Y\xFCksek z\u0131plama!","Bulutlara az kald\u0131!","Hop! Havaday\u0131z!","Kanatlar\u0131n m\u0131 var senin?","U\xE7u\u015F ba\u015Far\u0131l\u0131!","Y\xFCkseklik \xE7ok g\xFCzel, ini\u015F de g\xFCzel olsun!","Z\u0131p z\u0131p, kurba\u011Fa gibi!","Rampa seni sevdi!","Bir ku\u015F el sallad\u0131 sana!","Havada biraz bekle, manzaraya bak!","Oha, ne kadar y\xFCksek!"],devrildi:["Ups! Sorun yok, kalk\u0131yoruz.","Hop! Kamyon hemen do\u011Fruldu.","Bir daha deneriz!","Hop! Kamyon biraz uyudu, \u015Fimdi uyand\u0131.","Ters d\xF6nd\xFCk ama dert de\u011Fil!","Kamyon yere bir \xF6p\xFCc\xFCk verdi!","Toz toprak, sorun yok, devam!","Kalk bakal\u0131m dev teker, kalk!","Her \u015Fampiyon bazen d\xFC\u015Fer, sonra kalkar!","Bu da bir hareket say\u0131l\u0131r!","Hi\xE7 \xF6nemli de\u011Fil, yola devam!"],temiz:["Tertemiz ini\u015F!","M\xFCkemmel ini\u015F!","T\xFCy gibi indin!","Pamuk gibi ini\u015F!","Tam on puan!","\u0130ni\u015F kusursuz, hav!","Sanki yere konan kelebek!","D\xF6rt teker birden, harika!"],bitis:["Biti\u015F \xE7izgisi! S\xFCpersin!","B\xF6l\xFCm tamam! \xC7ok iyi s\xFCrd\xFCn!","G\xF6steri bitti, herkes alk\u0131\u015Fl\u0131yor!","Biti\u015F! Kuyru\u011Fum durmadan sallan\u0131yor!","Yapt\u0131n! Herkes alk\u0131\u015Fl\u0131yor!","B\xF6l\xFCm cepte!","Biti\u015F \xE7izgisi seni bekliyordu!","Bu g\xF6steri \xE7ok e\u011Flenceliydi!","Kupalar, alk\u0131\u015Flar, konfeti gibi bir g\xFCn!","Bir b\xF6l\xFCm daha m\u0131? Bence evet!","S\xFCr\xFC\u015F harikayd\u0131, kamyon da \xE7ok mutlu!"],satin:["Yeni kamyon garajda!","Bu kamyon art\u0131k senin!","Harika se\xE7im!","Garaja yeni bir dev geldi!","Bunu s\xFCrmek i\xE7in sab\u0131rs\u0131zlan\u0131yorum!","Yeni teker, yeni macera!","Ooo, \xE7ok haval\u0131!","Bu ara\xE7la \xE7ok e\u011Flenece\u011Fiz!","Anahtar senin, yol senin!"],garaj:["Garaja ho\u015F geldin!","Bug\xFCn hangisini s\xFCrece\u011Fiz?","Hepsi parl\u0131yor, se\xE7mesi zor!","Bir kamyon se\xE7, yola \xE7\u0131kal\u0131m!","Garaj kokusu, motor kokusu!","Alt\u0131nlar\u0131n\u0131 say, belki yeni biri gelir!","Tank m\u0131, kamyon mu, araba m\u0131?","Bu garaj gittik\xE7e kalabal\u0131kla\u015F\u0131yor!"]},je={},we={},Xe=-99999,At={},Qe=null;function Ve(C){var j=Be[C],me=je[C];if(!me||!me.length){me=je[C]=j.map(function(bt,Ct){return Ct});for(var We=me.length-1;We>0;We--){var ht=Math.floor(Math.random()*(We+1)),Pt=me[We];me[We]=me[ht],me[ht]=Pt}me.length>1&&me[me.length-1]===we[C]&&me.unshift(me.pop())}return we[C]=me.pop()}function ot(C,j){var me=performance.now();if(!Be[C]||me-Xe<(j?1500:8e3))return!1;Xe=me;var We=Ve(C);return ge(Be[C][We]),x.anlat&&x.ses&&pe("../ses/oyun/kamyon_"+C+"_"+(We+1)+".mp3"),!0}function pe(C){if(!At[C])try{Qe&&Qe.pause();var j=new Audio(C);Qe=j,j.volume=Math.min(1,_[x.ses]*2.2),j.onerror=function(){At[C]=1};var me=j.play();me&&me.catch&&me.catch(function(){})}catch{}}var Re=0;function ge(C){var j=i("mesaj");j.textContent=C,j.style.opacity=1,Re=performance.now()}var Ae="menu",fe=null,nt=null,Fe=null,rt={gaz:!1,fren:!1,gosteri:!1,nitro:!1,firil:!1,ates:!1},ye=null,_t=0,O=Math.min(c,h.enBolum);function Wt(C){return ct.KAMYONLAR.filter(function(j){return j.id===C})[0]||ct.KAMYONLAR[0]}document.head.insertAdjacentHTML("beforeend","<style>#bossCan{position:fixed;top:max(66px,calc(env(safe-area-inset-top) + 58px));left:50%;transform:translateX(-50%);width:min(340px,52vw);z-index:9;opacity:0;transition:opacity .6s ease;pointer-events:none;background:rgba(255,255,255,.85);border-radius:14px;padding:6px 12px 9px;font-size:17px;font-weight:800;color:#2d4a6b;text-align:center;box-sizing:border-box}#bossCan>div{height:12px;border-radius:6px;background:#d9d2c2;overflow:hidden;margin-top:3px}#bossDolu{height:100%;width:100%;background:#c98a4b;transition:width .6s ease}#mesaj{top:max(136px,17%)}@media(max-height:480px){#mesaj{top:112px}}#ates{right:calc(var(--p)*0.85 + 12px);background:#b0704a}#parca{justify-content:flex-start}#parcaResim{position:static;width:min(380px,80vw);height:auto;border-radius:18px}#parcaListe{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;width:min(820px,94vw)}#parcaListe .kart{width:auto}#parcaListe .im{font-size:34px;line-height:1.2}#parcaListe .ad{font-size:17px}@media(max-width:640px){#parcaListe{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-height:480px){#parcaResim{width:190px}}.kart .guc{font-size:15px;font-weight:800;color:#3a7a44}.kart button.kucuk{font-size:16px;padding:8px 12px}</style>"),document.body.insertAdjacentHTML("beforeend",'<div id="bossCan"><span id="bossAd"></span><div><div id="bossDolu"></div></div></div><div class="ped ust" id="ates">\u{1F3AF}<br>ATE\u015E</div><div class="ekran" id="parca"><h2 id="parcaBaslik"></h2><canvas id="parcaResim" width="380" height="220"></canvas><p class="para" id="parcaPara"></p><p id="parcaDurum"></p><div id="parcaListe"></div><div class="satir"><button class="yesil" id="parcaSur">Bunu s\xFCr</button><button class="gri" id="parcaKapat">\u2B05 Garaj</button></div></div>');var gt=null;function Ut(C){gt=Wt(C),yt("parca")}function Ce(){var C=gt,j=ct.donat(C,h),me=0,We=i("parcaListe");We.innerHTML="",i("parcaBaslik").textContent="\u{1F527} "+C.ad,i("parcaPara").textContent="\u{1FA99} "+h.para,n.resim(j,i("parcaResim")),ct.PARCA.forEach(function(ht){var Pt=ct.parcaVar(h,C.id,ht.id),bt=ct.parcaTakili(h,C.id,ht.id),Ct=h.para>=ht.fiyat;bt&&me++;var nn=document.createElement("div");nn.className="kart"+(bt?" secili":""),nn.innerHTML='<div class="im">'+ht.im+'</div><div class="ad">'+ht.ad+'</div><div class="bilgi">'+ht.not+"</div>";var un=document.createElement("button");un.className=bt?"gri":Pt||Ct?"turuncu":"gri",un.textContent=bt?"\xC7\u0131kar":Pt?"\u{1F527} Tak":"\u{1FA99} "+ht.fiyat+(Ct?" Al":""),un.disabled=!Pt&&!Ct,un.onclick=function(){var Tn=h.cikan[C.id]=h.cikan[C.id]||{};if(ct.parcaVar(h,C.id,ht.id))bt?Tn[ht.id]=1:delete Tn[ht.id],I.inis();else{if(h.para<ht.fiyat)return;h.para-=ht.fiyat,(h.parca[C.id]=h.parca[C.id]||{})[ht.id]=1,delete Tn[ht.id],I.satin()}p(),Ce()},nn.appendChild(un),We.appendChild(nn)}),i("parcaDurum").textContent=me===4?"\u{1F4AA} D\xF6rt par\xE7a tamam! Bu araba art\u0131k hurdalar\u0131 ezer.":"\u{1F527} "+(4-me)+" par\xE7a daha tak, hurdalar\u0131 ezsin!"}function yt(C){["menu","bolumler","garaj","parca","ayarlar","durdu","sonuc"].forEach(function(me){i(me).classList.toggle("acik",me===C)});var j=C==="oyun";i("hud").style.display=j||C==="durdu"?"flex":"none",["gaz","fren","gosteri","nitro","firil"].forEach(function(me){i(me).style.display=j?"flex":"none"}),i("ates").style.display=j&&Fe&&Fe.tur==="tank"?"flex":"none",i("korna").style.display=j?"block":"none",j?P():i("bossCan").style.opacity=0,Ae=C,C==="menu"&&W(),C==="garaj"&&ke(),C==="parca"&&Ce(),C==="bolumler"&&M(),C==="ayarlar"&&lt()}function W(){i("menuPara").textContent="\u{1FA99} "+h.para,i("oyna").textContent="B\xF6l\xFCm "+O+" \u25B6"}function V(C){return ct.TEMALAR[(C-1)%ct.TEMALAR.length].ad+(C>ct.TEMALAR.length?" 2":"")}function b(C){return C==="superz"?ye.superz:ye[C]}function M(){var C=i("bolumListe");C.innerHTML="";for(var j=1;j<=c;j++)(function(me){var We=me<=h.enBolum,ht=document.createElement("button");ht.className="bolumK"+(We?me===O?" yesil":"":" gri"),ht.disabled=!We,ht.innerHTML="<b>"+me+"</b><span>"+V(me)+"</span><i>"+(ct.BOSSLAR[me]?(h.kupa[me]?"\u{1F3C6}":"\u{1F916} Dev")+" ":"")+(We?(h.tam[me]?"\u2B50":"\u2728")+(h.gorev[me]?"\u{1F3AF}":""):"\u{1F512}")+"</i>",ht.onclick=function(){O=me,N(me)},C.appendChild(ht)})(j)}function N(C){A(),O=C,fe=ct.bolumUret(C),Fe=ct.donat(Wt(h.secili),h),nt=ct.kamyonYeni(Fe),nt.y=ct.zemin(fe,nt.x)+Fe.teker,ye={engel:0,boss:0,superz:0,gorev:0,atla:0,surat:0,vurus:0,hedef:0,carp:0,ezme:0,takla:0,zipla:0,altin:0,temiz:0,firil:0,tam:0},$=0,_t=0,n.bolumKur(fe,Fe,nt),i("hudBolum").textContent=(e<520?"B":"B\xF6l\xFCm ")+C+(e<520?"":" \xB7 "+V(C)),X(),ee=-1,P(),yt("oyun"),Pe(fe.muzik),z(),setTimeout(function(){ot("basla",!0)},400);var j=ct.gorev(C);setTimeout(function(){Ae==="oyun"&&fe&&fe.no===C&&ge("\u{1F3AF} G\xF6rev: "+j.yazi)},5200),ct.YENI[C]&&setTimeout(function(){Ae==="oyun"&&fe&&fe.no===C&&ge(ct.YENI[C])},7600);var me=Fe.tur==="tank"?"tank":ct.ezebilir(Fe)?"":"araba",We=x.ipucu=x.ipucu||{};me&&(We[me]||0)<3&&(We[me]=(We[me]||0)+1,f(),setTimeout(function(){Ae==="oyun"&&ge(me==="tank"?"\u{1F3AF} ATE\u015E d\xFC\u011Fmesiyle hedefleri vur!":"\u{1F998} K\xF6pr\xFCde ZIPLA, arabalar\u0131n \xFCst\xFCnden u\xE7!")},3e3))}function q(){var C=ct.ODUL;return(Fe.tur==="tank"?C.ezmeTank:C.ezme)+(Fe.ezmeEk||0)}function K(){var C=ct.ODUL;return ye.engel*C.engel+ye.boss*C.boss+ye.gorev*C.gorev+ye.atla*C.atla+ye.surat*C.surat+ye.vurus*q()+ye.hedef*C.hedef+ye.carp*C.carp+ye.ezme*q()+ye.takla*C.takla+ye.zipla*C.zipla+ye.altin*C.altin+ye.firil*C.firil+ye.tam*C.tam}var $=0;function le(){if(ye){var C=K()-$;C>0&&(h.para+=C,h.kazanilan+=C,$+=C,p())}}function X(){le(),i("hudPara").textContent="\u{1FA99} "+h.para,ye&&(i("hudAltin").textContent="\u2728 "+ye.altin+"/"+fe.altinlar.length)}var ee=-1;function he(){var C=Math.round(nt.nitro*50)*2;C!==ee&&(ee=C,i("nitroDolu").style.height=C+"%")}function P(){var C=fe&&fe.boss,j=i("bossCan"),me=C&&C.acik&&C.can>0;j.style.opacity=me?1:0,me&&(i("bossAd").textContent="\u{1F916} "+C.ad,i("bossDolu").style.width=Math.round(C.can/C.tamCan*100)+"%")}function re(C,j){if(ye){if(/^(boss|dugme|tampon|lastikGel|boing|yay)/.test(C)){var me=fe.boss;C==="bossGeldi"?(Xe=performance.now(),ge("\u{1F916} "+me.ad+" yolu kesti! "+(Fe.tur==="tank"?"ATE\u015E et!":ct.ezebilir(Fe)?"H\u0131zlan, \xE7arp!":"Sar\u0131 d\xFC\u011Fmelere bas!")),I.nitro()):C==="bossIpucu"?(Xe=performance.now(),ge(Fe.tur==="tank"?"\u{1F3AF} ATE\u015E d\xFC\u011Fmesine bas!":j.geri?"\u2B05\uFE0F GER\u0130 git, oklu d\xFC\u011Fmeye bas!":"\u27A1\uFE0F GAZA bas, oklu d\xFC\u011Fmeye git!")):C==="dugme"?(I.firil(),ge("Top f\u0131rlad\u0131! \u{1F7E1}")):C==="tampon"?(I.inis(),ct.ezebilir(Fe)||ge("Sek! Sar\u0131 d\xFC\u011Fmeye bas!")):C==="boing"?(I.inis(),performance.now()-Xe>2500&&ge("Boing! Sorun yok, devam!")):C==="yay"?I.firil():C==="bossVur"?(I.ezme(),xe(me.x,ct.zemin(fe,me.x)+90,6)):C==="bossBitti"&&(ye.boss=1,h.kupa[fe.no]=1,I.takla(),I.alkis(),xe(me.x,ct.zemin(fe,me.x)+40,12),Xe=performance.now(),ge("\u{1F3C6} "+me.ad+" da\u011F\u0131ld\u0131! +"+ct.ODUL.boss),X()),P();return}if(C==="engel"){ye.engel++,I.altin(),performance.now()-Xe>2500&&ge("De\u011Fmeden ge\xE7tin! +"+ct.ODUL.engel),X(),se();return}if(C==="zipla"){I.inis(),j.superz&&(ye.superz++,I.nitro(),ge("S\xFCper z\u0131plama!"),se());return}if(C==="nitro"){I.nitro();return}if(C==="ates"){I.top(),xe(j.x,j.y-10,2);return}if(C==="bos"){xe(j.x,ct.zemin(fe,j.x),3);return}C==="vurus"||C==="hedef"||C==="carp"?(ye[C]++,I.ezme(),xe(j.x,ct.zemin(fe,j.x)+20,6),C!=="carp"&&((ye.vurus+ye.hedef)%3===0&&I.alkis(),performance.now()-Xe>2500&&ge(C==="vurus"?"Tam isabet!":j.tur==="varil"?"Variller devrildi!":"Hedefi vurdun!"))):C==="atla"?(ye.atla++,I.altin(),performance.now()-Xe>2500&&ge("\xDCst\xFCnden u\xE7tun! \u{1F998}")):C==="surat"?(ye.surat++,I.firil(),performance.now()-Xe>2500&&ge("R\xFCzg\xE2r gibi ge\xE7tin! \u{1F4A8}")):C==="ezme"?(ye.ezme++,I.ezme(),xe(j.araba.x+40,ct.zemin(fe,j.araba.x+40)+20,6),ye.ezme%4===1&&ot("ezme")):C==="altin"?(ye.altin++,I.altin(),ye.altin===fe.altinlar.length&&(ye.tam=1,h.tam[fe.no]=1,I.takla(),ge("B\xFCt\xFCn alt\u0131nlar senin! \u2B50 +"+ct.ODUL.tam))):(C==="inis"||C==="devrildi")&&(I.inis(),xe(nt.x,ct.zemin(fe,nt.x),C==="inis"?5:8),j.firil>0&&(ye.firil+=j.firil,I.firil(),j.takla||ge(j.firil>1?j.firil+" f\u0131r\u0131l!":"F\u0131r\u0131l f\u0131r\u0131l!")),j.takla>0?(ye.takla+=j.takla,I.takla(),ot(j.takla>1?"ciftTakla":"takla")||ge(j.takla>1?j.takla+" takla!":"Takla!"),j.firil>0?ge("Takla + f\u0131r\u0131l! S\xFCper hareket!"):j.on&&ge("\xD6n takla! Harika!")):j.firil>0?j.hava>.55&&ye.zipla++:j.hava>.55&&(ye.zipla++,C==="inis"&&ot(j.temiz?"temiz":"zipla")),C==="devrildi"&&j.takla===0&&ot("devrildi"),C==="inis"&&j.temiz&&j.hava>.55&&ye.temiz++),X(),se()}}function se(){var C=ct.gorev(fe.no);ye.gorev||b(C.tur)<C.n||(ye.gorev=1,h.gorev[fe.no]=1,I.takla(),ge("\u{1F3AF} G\xF6rev tamam! +"+ct.ODUL.gorev),X())}function xe(C,j,me){n.toz(C,j,me,u())}function Se(){var C=ct.ODUL,j=K()+C.bitis;le(),h.para+=C.bitis,h.kazanilan+=C.bitis,h.ezilen+=ye.ezme+ye.vurus,h.takla+=ye.takla,h.bolumBitti++,h.enBolum=Math.max(h.enBolum,Math.min(c,fe.no+1)),p();function me(We,ht,Pt){return ht?"<tr><td>"+We+" \xD7 "+ht+"</td><td>\u{1FA99} "+ht*Pt+"</td></tr>":""}i("sonucTablo").innerHTML=(ct.ezebilir(Fe)?"<tr><td>\u{1F697} Ezilen araba \xD7 "+ye.ezme+"</td><td>\u{1FA99} "+ye.ezme*q()+"</td></tr>":"")+me("\u{1F998} \xDCst\xFCnden u\xE7ulan araba",ye.atla,C.atla)+me("\u{1F4A8} H\u0131zl\u0131 ge\xE7i\u015F",ye.surat,C.surat)+me("\u{1F3AF} Vurulan araba",ye.vurus,q())+me("\u{1F3AF} Vurulan hedef",ye.hedef,C.hedef)+me("\u{1F6E2}\uFE0F Devrilen hedef",ye.carp,C.carp)+"<tr><td>\u{1F504} Takla \xD7 "+ye.takla+"</td><td>\u{1FA99} "+ye.takla*C.takla+"</td></tr><tr><td>\u{1F300} F\u0131r\u0131l \xD7 "+ye.firil+"</td><td>\u{1FA99} "+ye.firil*C.firil+"</td></tr><tr><td>\u{1F998} Z\u0131plama \xD7 "+ye.zipla+"</td><td>\u{1FA99} "+ye.zipla*C.zipla+"</td></tr><tr><td>\u2728 Alt\u0131n "+ye.altin+"/"+fe.altinlar.length+"</td><td>\u{1FA99} "+ye.altin*C.altin+"</td></tr>"+me("\u{1F6A7} Ge\xE7ilen engel",ye.engel,C.engel)+me("\u{1F3C6} Yenilen dev",ye.boss,C.boss)+me("\u{1F3AF} G\xF6rev",ye.gorev,C.gorev)+(ye.tam?"<tr><td>\u2B50 B\xFCt\xFCn alt\u0131nlar</td><td>\u{1FA99} "+C.tam+"</td></tr>":"")+"<tr><td>\u{1F3C1} Biti\u015F \xF6d\xFCl\xFC</td><td>\u{1FA99} "+C.bitis+"</td></tr>",i("sonucToplam").textContent="+"+j+" alt\u0131n \xB7 Toplam \u{1FA99} "+h.para,i("sonraki").style.display=fe.no<c?"":"none",ye=null,ae(),oe(),yt("sonuc"),I.bitis()}var be=0,Ie=!0;function tt(C){requestAnimationFrame(tt);var j=Math.min(.05,(C-be)/1e3||.016);if(be=C,Te(),i("mesaj").style.opacity==="1"&&performance.now()-Re>1800&&(i("mesaj").style.opacity=0),Ae==="oyun"&&fe){for(var me=3,We=0;We<me&&Ae==="oyun";We++)Me(j/me);Ae==="oyun"&&(H(nt.vx,rt.gaz||nt.nitroAcik),he())}fe&&(Ae==="oyun"||Ie)&&(n.ciz(j,nt,u(),Ae==="oyun"),Ie=Ae==="oyun")}function Me(C){var j=_t?{dur:!0}:rt;ct.adim(fe,nt,Fe,j,C,re),!_t&&nt.x>=fe.bitis&&(_t=.001,I.bitis(),ot("bitis",!0)),_t&&(_t+=C,_t>1.6&&Se())}var Ye=[],de=0;function ce(){de=0;var C=Ye.shift();if(!C||Ae!=="garaj"){Ye=[];return}n.resim(C[0],C[1]),Ye.length&&(de=setTimeout(ce,16))}function ke(){Ye=[],i("garajPara").textContent="\u{1FA99} "+h.para+(d.length?" \xB7 \u{1F381} Arabalar\u0131na par\xE7alar hediye!":"");var C=i("garajListe");C.innerHTML="",o.map(Wt).forEach(function(j){var me=h.secili===j.id,We=document.createElement("div");We.className="kart"+(me?" secili":"");var ht=document.createElement("canvas");ht.width=380,ht.height=220,We.appendChild(ht);var Pt=h.sahip.indexOf(j.id)>=0,bt=ct.fiyat(j),Ct=Pt?ct.donat(j,h):j;Ye.push([Ct,ht]);var nn=document.createElement("div");nn.className="ad",nn.textContent=(j.tur==="tank"?"\u{1FA96} ":j.tur==="araba"?"\u{1F3CE}\uFE0F ":"")+j.ad,We.appendChild(nn);var un=document.createElement("div");un.className="bilgi",un.textContent="H\u0131z "+"\u2605".repeat(Math.max(1,Math.round((Ct.hiz-440)/50)+1))+" \xB7 Takla "+"\u2605".repeat(Math.max(1,Math.round((j.donus-5.6)/.6)+1)),We.appendChild(un);var Tn=document.createElement("div");Tn.className="guc",Tn.textContent=j.tur==="tank"?"\u{1F3AF} Ate\u015F eder, ezer":ct.ezebilir(Ct)?"\u{1F4AA} Arabalar\u0131 ezer":"\u{1F998} Arabalar\u0131n \xFCst\xFCnden u\xE7ar",We.appendChild(Tn);var An=document.createElement("button");if(me)An.textContent="\u2714 Se\xE7ili",An.className="gri",An.disabled=!0;else if(Pt)An.textContent="Bunu s\xFCr",An.className="yesil",An.onclick=function(){h.secili=j.id,p(),ke()};else{var Ri=h.para>=bt;An.textContent="\u{1FA99} "+bt+(Ri?" Al":""),An.className=Ri?"turuncu":"gri",An.disabled=!Ri,An.onclick=function(){h.para<bt||h.sahip.indexOf(j.id)>=0||(h.para-=bt,h.sahip.push(j.id),h.secili=j.id,p(),I.satin(),ot("satin",!0),ke())}}if(We.appendChild(An),Pt&&j.tur==="araba"){var si=document.createElement("button"),cr=ct.PARCA.filter(function(Rr){return ct.parcaTakili(h,j.id,Rr.id)}).length;si.className="kucuk",si.textContent="\u{1F527} Par\xE7alar "+cr+"/4",si.onclick=function(){Ut(j.id)},We.appendChild(si)}C.appendChild(We)}),de||(de=setTimeout(ce,16))}function lt(){i("aSes").textContent=S[x.ses],i("aMuzik").textContent=x.muzik?"\u{1F3B5} A\xE7\u0131k":"\u{1F515} Kapal\u0131",i("aAnlat").textContent=x.anlat?"\u{1F5E3}\uFE0F A\xE7\u0131k":"\u{1F910} Kapal\u0131",i("aSakin").textContent=u()?"\u{1F319} A\xE7\u0131k":"Kapal\u0131",i("sakinNot").textContent=m?'Cihazda "Hareketi azalt" a\xE7\u0131k, sakin ekran hep a\xE7\u0131k kal\u0131r.':"Sakin ekran: daha az toz, daha yumu\u015Fak hareket.",i("hudSes").textContent=S[x.ses].split(" ")[0],i("menuSes").textContent=S[x.ses]}function Ht(){x.ses=(x.ses+1)%3,f(),A(),D(),lt(),Qe&&(!x.ses||!x.anlat)&&Qe.pause()}i("aSes").onclick=Ht,i("hudSes").onclick=Ht,i("menuSes").onclick=Ht,i("aMuzik").onclick=function(){x.muzik=!x.muzik,f(),D(),lt()},i("aAnlat").onclick=function(){x.anlat=!x.anlat,f(),lt(),Qe&&(!x.ses||!x.anlat)&&Qe.pause()},i("aSakin").onclick=function(){x.sakin=!x.sakin,f(),lt()},i("oyna").onclick=function(){N(O)},i("bolumAc").onclick=function(){A(),yt("bolumler")},i("bolumKapat").onclick=function(){yt("menu")},i("garajAc").onclick=function(){A(),yt("garaj"),ot("garaj")},i("garajKapat").onclick=function(){yt("menu")},i("parcaKapat").onclick=function(){yt("garaj")},i("parcaSur").onclick=function(){h.secili=gt.id,p(),N(O)},i("ayarAc").onclick=function(){A(),yt("ayarlar")},i("ayarKapat").onclick=function(){yt("menu")},i("menuCik").onclick=i("durduCik").onclick=i("sonucCik").onclick=function(){location.href="../"},i("hudDur").onclick=function(){if(Ae==="oyun"){for(var C in rt)rt[C]=!1;yt("durdu"),ae(),oe()}},i("devam").onclick=function(){yt("oyun"),ie.aktif=!0,ie.zaman=y?y.currentTime+.1:0,z()},i("bastan").onclick=function(){N(fe.no)},i("anaMenu").onclick=function(){fe=null,ye=null,ae(),oe(),yt("menu")},i("sonraki").onclick=function(){N(Math.min(c,fe.no+1))},i("tekrar").onclick=function(){N(fe.no)},i("sonucGaraj").onclick=function(){fe=null,yt("garaj")},i("sonucMenu").onclick=function(){fe=null,yt("bolumler")},i("korna").addEventListener("pointerdown",function(C){C.preventDefault(),I.korna()});function tn(C,j){var me=i(C),We={};function ht(){rt[j]=Object.keys(We).length>0,me.classList.toggle("basili",rt[j])}me.addEventListener("pointerdown",function(Pt){Pt.preventDefault(),A(),We[Pt.pointerId]=1;try{me.setPointerCapture(Pt.pointerId)}catch{}ht()}),["pointerup","pointercancel","lostpointercapture"].forEach(function(Pt){me.addEventListener(Pt,function(bt){delete We[bt.pointerId],ht()})})}tn("gaz","gaz"),tn("fren","fren"),tn("gosteri","gosteri"),tn("nitro","nitro"),tn("firil","firil"),tn("ates","ates");var Ot={ArrowRight:"gaz",KeyD:"gaz",ArrowLeft:"fren",KeyA:"fren",ArrowUp:"gosteri",KeyW:"gosteri",ShiftLeft:"nitro",ShiftRight:"nitro",KeyN:"nitro",ArrowDown:"firil",KeyS:"firil",KeyF:"ates",Enter:"ates"};window.addEventListener("keydown",function(C){C.target&&C.target.closest&&C.target.closest("input,textarea,select")||C.code==="Enter"&&Ae!=="oyun"||(Ot[C.code]&&(rt[Ot[C.code]]=!0,A(),C.preventDefault()),C.code==="Space"&&Ae==="oyun"&&I.korna())}),window.addEventListener("keyup",function(C){Ot[C.code]&&(rt[Ot[C.code]]=!1)}),document.addEventListener("visibilitychange",function(){document.hidden&&Ae==="oyun"&&i("hudDur").onclick()}),document.addEventListener("gesturestart",function(C){C.preventDefault()}),["touchstart","touchmove"].forEach(function(C){document.addEventListener(C,function(j){j.target&&j.target.closest&&(j.target.closest(".ekran")&&!j.target.closest(".ped")||j.target.closest("#tgate,input,textarea,select"))||j.cancelable&&j.preventDefault()},{passive:!1})}),window.addEventListener("pagehide",function(){le(),p()}),window.__DT={soz:Ve,cumle:Be,durum:function(){return{ekran:Ae,s:nt,sayac:ye,kayit:h,ayar:x,bolum:fe}},sahne:n,girdi:rt,CK:ct,basla:N,kare:function(C,j){for(var me=0;me<3&&Ae==="oyun";me++)Me(C/3);fe&&j&&n.ciz(C,nt,u(),!0)}},lt(),yt("menu"),i("yukl").style.display="none",requestAnimationFrame(tt),window.DY&&DY.molaGoster&&DY.molaGoster()})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
