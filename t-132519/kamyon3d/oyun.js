(()=>{var $f=Object.create;var bh=Object.defineProperty;var jf=Object.getOwnPropertyDescriptor;var Qf=Object.getOwnPropertyNames;var ed=Object.getPrototypeOf,td=Object.prototype.hasOwnProperty;var nd=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var id=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Qf(e))!td.call(i,r)&&r!==t&&bh(i,r,{get:()=>e[r],enumerable:!(n=jf(e,r))||n.enumerable});return i};var rd=(i,e,t)=>(t=i!=null?$f(ed(i)):{},id(e||!i||!i.__esModule?bh(t,"default",{value:i,enumerable:!0}):t,i));var Eh=nd((Tx,Gl)=>{"use strict";var sd=(function(){function i(_){var x=_>>>0;return function(){x|=0,x=x+1831565813|0;var u=Math.imul(x^x>>>15,1|x);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296}}var e=[{id:"turuncu",ad:"Turuncu Dev",fiyat:0,tur:"kamyon",renk:"#e8913a",renk2:"#f6c27a",jant:"#f3d35a",desen:"cizgi",hiz:470,ivme:560,donus:6.6,teker:30},{id:"mavi",ad:"Mavi Bulut",fiyat:120,tur:"kamyon",renk:"#4a8fd1",renk2:"#a9d1f2",jant:"#ffffff",desen:"bulut",hiz:500,ivme:600,donus:6.4,teker:31},{id:"yesil",ad:"Kurba\u011Fa",fiyat:200,tur:"kamyon",renk:"#5bb25e",renk2:"#b6e3a0",jant:"#f7e27a",desen:"goz",hiz:520,ivme:620,donus:7,teker:32},{id:"kaplan",ad:"Kaplan",fiyat:280,tur:"kamyon",renk:"#f0b23c",renk2:"#3b3b3b",jant:"#3b3b3b",desen:"kaplan",hiz:550,ivme:660,donus:7.2,teker:33},{id:"tank1",ad:"Pa\u015Fa Tank",fiyat:360,tur:"tank",renk:"#7d8f55",renk2:"#a9b77d",jant:"#55603b",desen:"tank",hiz:470,ivme:700,donus:5.6,teker:28},{id:"mor",ad:"Mor Roket",fiyat:450,tur:"kamyon",renk:"#8d6cc9",renk2:"#d6c5f2",jant:"#f2a6d0",desen:"yildiz",hiz:580,ivme:700,donus:7.6,teker:33},{id:"buz",ad:"Buz Ay\u0131s\u0131",fiyat:550,tur:"kamyon",renk:"#bcdcf2",renk2:"#5f9fcf",jant:"#ffffff",desen:"ayi",hiz:600,ivme:720,donus:7.8,teker:35},{id:"tank2",ad:"\xC7\xF6l Tank\u0131",fiyat:650,tur:"tank",renk:"#c9a46a",renk2:"#e7cfa0",jant:"#8a6d3e",desen:"tank",hiz:540,ivme:760,donus:6.4,teker:29},{id:"dozer",ad:"Buldozer Kamyon",fiyat:0,maden:"k_dozer",altinFiyat:300,tur:"kamyon",renk:"#f4c430",renk2:"#3b3b3b",jant:"#3b3b3b",desen:"uyari",hiz:560,ivme:700,donus:7.2,teker:34},{id:"elmas",ad:"Elmas Kamyon",fiyat:0,maden:"k_elmas",altinFiyat:420,tur:"kamyon",renk:"#7e57c2",renk2:"#e1bee7",jant:"#ffffff",desen:"elmas",hiz:600,ivme:730,donus:7.8,teker:35},{id:"lav",ad:"Lav Kamyonu",fiyat:0,maden:"k_lav",altinFiyat:520,tur:"kamyon",renk:"#2b2b2b",renk2:"#ff8f00",jant:"#ff8f00",desen:"lav",hiz:620,ivme:750,donus:7.9,teker:35},{id:"alevtank",ad:"Alevli Siyah Tank",fiyat:0,maden:"k_alevtank",altinFiyat:900,tur:"tank",renk:"#1d1d1f",renk2:"#3a3a3d",jant:"#ff7043",desen:"alev",hiz:580,ivme:800,donus:6.8,teker:29},{id:"ejder",ad:"Ejderha Kamyon",fiyat:0,maden:"k_ejder",altinFiyat:700,tur:"kamyon",renk:"#2e7d32",renk2:"#a5d6a7",jant:"#f7e27a",desen:"pul",hiz:640,ivme:770,donus:8,teker:36},{id:"dedektif",ad:"Dedektif Kamyonu",fiyat:0,maden:"k_dedektif",altinFiyat:600,tur:"kamyon",renk:"#5d4037",renk2:"#ffe082",jant:"#ffe082",desen:"dedektif",hiz:630,ivme:780,donus:8,teker:36},{id:"ari",ad:"Sar\u0131 Ar\u0131",fiyat:150,tur:"araba",renk:"#f2c230",renk2:"#3b3b3b",jant:"#ffffff",desen:"serit",hiz:560,ivme:640,donus:6.8,teker:24},{id:"gece",ad:"Gece Mavisi",fiyat:250,tur:"araba",renk:"#2f5d9e",renk2:"#9cc3ee",jant:"#d7e3f0",desen:"yildiz",hiz:590,ivme:660,donus:7,teker:24},{id:"cekirge",ad:"\xC7ekirge Arazi",fiyat:350,tur:"araba",renk:"#6fb04a",renk2:"#d6edc3",jant:"#f7e27a",desen:"arazi",hiz:580,ivme:700,donus:7.4,teker:28},{id:"yaris7",ad:"Yar\u0131\u015F\xE7\u0131 7",fiyat:480,tur:"araba",renk:"#ef8a2b",renk2:"#ffffff",jant:"#3b3b3b",desen:"numara",hiz:640,ivme:720,donus:7.2,teker:24},{id:"seker",ad:"Pembe \u015Eeker",fiyat:600,tur:"araba",renk:"#ef8fb8",renk2:"#ffffff",jant:"#ffffff",desen:"nokta",hiz:620,ivme:700,donus:7.6,teker:25},{id:"gumus",ad:"G\xFCm\xFC\u015F Ok",fiyat:800,tur:"araba",renk:"#b9c3cc",renk2:"#5c6b78",jant:"#5c6b78",desen:"ok",hiz:670,ivme:760,donus:7.8,teker:25},{id:"mamut",ad:"Mamut S\xFCper Tank",fiyat:950,tur:"tank",ezmeEk:2,renk:"#3f5a73",renk2:"#9fb8cc",jant:"#f2c94c",desen:"super",hiz:620,ivme:860,donus:7,teker:34}],t=[{ad:"\xC7ay\u0131r",gok1:"#bfe2f6",gok2:"#e8f5fb",tepe:"#a9d3a0",zemin:"#8cbf6e",zemin2:"#7aa95f",toz:"#cdbb93"},{ad:"\xC7\xF6l",gok1:"#f6dcb5",gok2:"#fbf0dc",tepe:"#e8c58f",zemin:"#dcb276",zemin2:"#c99f66",toz:"#e3cfa5"},{ad:"Kar",gok1:"#d4e6f3",gok2:"#f1f7fb",tepe:"#e3edf5",zemin:"#eef4f8",zemin2:"#cfdde8",toz:"#ffffff"},{ad:"Sahil",gok1:"#bde3f0",gok2:"#eef9fc",tepe:"#9fd0de",zemin:"#ecd9a6",zemin2:"#d9c38c",toz:"#efe2bf"},{ad:"Ta\u015F oca\u011F\u0131",gok1:"#d7dfe6",gok2:"#f0f3f6",tepe:"#b9b2a6",zemin:"#a89f90",zemin2:"#958c7d",toz:"#c8c0b2"}],n={ezme:3,ezmeTank:4,takla:10,zipla:2,altin:1,bitis:15},r=1e3;function s(_){var x=i(9173+_*7919),u=[[-400,0],[0,0],[400,0]],f=400,m=0,M=[],v=[],b=0,A=6500+Math.min(_,10)*450;function y(te,W){f+=te,m+=W,u.push([f,m])}function T(){m>260&&y(300+x()*200,-120-x()*60),m<-260&&y(300+x()*200,120+x()*60)}function D(te){y(80,0);for(var W=0;W<te;W++)M.push({x:f+20+W*86,w:80,h:34,ezik:!1,t:0,renk:Math.floor(x()*6)});y(te*86+60,0)}function w(te,W,Q,ae){for(var Le=0;Le<Q;Le++){var Ce=Le/(Q-1||1);v.push({x:te+Ce*260,y:W+Math.sin(Ce*Math.PI)*ae,alindi:!1})}}function P(te){b++,y(120,0);var W=te?150+x()*40:70+x()*40,Q=te?200:140,ae=f,Le=m;y(Q,W),y(30,-10);var Ce=te?120+x()*60:60+x()*30;y(70,-W+Ce*.2),y(te?420:260,-Ce),w(ae+Q,Le+W+60,te?6:4,te?160:80),y(100,0)}function U(){for(var te=2+Math.floor(x()*3),W=0;W<te;W++){var Q=40+x()*70;y(160+x()*80,Q),y(160+x()*80,-Q)}y(60,0)}function X(){y(200+x()*200,0)}var I=["araba","rampa","tepe","araba","buyuk","duz","araba","rampa","tepe","buyuk","araba"],z=0;for(P(!1);f<A;){var H=I[(z+Math.floor(x()*I.length))%I.length];z++,H==="araba"?D(3+Math.floor(x()*Math.min(3,1+_/2))):H==="rampa"?P(!1):H==="buyuk"?P(!0):H==="tepe"?U():X(),T()}D(4),y(250,0);var V=f;return y(1200,0),{no:_,pts:u,bitis:V,arabalar:M,altinlar:v,tema:(_-1)%t.length,muzik:1e3+_*31}}function a(_,x){var u=_.pts,f=0,m=u.length-1;if(x<=u[0][0])return u[0][1];if(x>=u[m][0])return u[m][1];for(;m-f>1;){var M=f+m>>1;u[M][0]<=x?f=M:m=M}var v=u[f],b=u[m];return v[1]+(b[1]-v[1])*(x-v[0])/(b[0]-v[0])}function o(_,x){for(var u=0;u<_.arabalar.length;u++){var f=_.arabalar[u];if(x>f.x&&x<f.x+f.w){var m=Math.min(x-f.x,f.x+f.w-x),M=Math.min(1,m/14);return(f.ezik?9:f.h)*M}}return 0}function c(_){return{x:120,y:_.teker+2,vx:0,vy:0,aci:0,av:0,yerde:!0,havaT:0,donus:0,devrik:0,yay:0,yayV:0,tumsek:0}}function l(_,x,u,f,m,M){var v=55,b=u.teker;if(x.devrik>0){x.devrik-=m;var A=(a(_,x.x-v)+a(_,x.x+v))/2,y=Math.atan2(a(_,x.x+v)-a(_,x.x-v),2*v);x.aci+=(y-x.aci)*Math.min(1,m*4),x.y=A+b,x.vx*=1-m*1.5,x.x+=x.vx*m,x.devrik<=0&&(x.aci=y,x.yerde=!0);return}if(x.yerde){var T=a(_,x.x-v),D=a(_,x.x+v),y=Math.atan2(D-T,2*v);if(f.gosteri&&!x.ziplaKilit){x.ziplaKilit=!0,x.elle=!0,x.yerde=!1,x.vy=430,x.y+=2,x.havaT=0,x.donus=0,x.av=0,x.x+=x.vx*m,M&&M("zipla",{});return}f.gosteri||(x.ziplaKilit=!1),f.gaz?x.vx+=u.ivme*m:f.fren?x.vx-=(x.vx>0?1100:420)*m:x.vx-=Math.sign(x.vx)*Math.min(Math.abs(x.vx),140*m),x.vx-=r*Math.sin(y)*.33*m,x.vx>u.hiz&&(x.vx=u.hiz),x.vx<-220&&(x.vx=-220);var w=x.y;x.x+=x.vx*m,x.x<60&&(x.x=60,x.vx=0);var P=(a(_,x.x-v)+a(_,x.x+v))/2+b,U=(P-w)/m;if(U<x.vy-r*m*1.05&&x.vy>40)x.yerde=!1,x.elle=!1,x.vy-=r*m,x.y=w+x.vy*m,x.havaT=0,x.donus=0,x.av=0;else{x.vy=(P-w)/m,x.y=P;var X=a(_,x.x-v),I=a(_,x.x+v),z=Math.atan2(I-X,2*v);x.aci+=(z-x.aci)*Math.min(1,m*12)}}else{if(x.havaT+=m,x.vy-=r*m,x.x+=x.vx*m,x.y+=x.vy*m,f.gosteri&&x.havaT>.08)x.av+=u.donus*m*4;else{var H=Math.atan2(Math.sin(-x.aci-.15),Math.cos(-x.aci-.15));x.av+=(H*3.2-x.av)*Math.min(1,m*4)}x.av>u.donus&&(x.av=u.donus),x.av<-u.donus&&(x.av=-u.donus),x.aci+=x.av*m,x.donus+=x.av*m;var V=(a(_,x.x-v)+a(_,x.x+v))/2+b;if(x.y<=V){var te=Math.atan2(a(_,x.x+v)-a(_,x.x-v),2*v),W=x.aci-te;W=Math.atan2(Math.sin(W),Math.cos(W));var Q=Math.floor((Math.abs(x.donus)+.9)/(2*Math.PI));x.yayV=Math.min(260,-x.vy*.35),x.y=V,x.yerde=!0,Math.abs(W)<1.05?(x.aci=x.aci-W*.5,x.vy=0,M&&M("inis",{takla:Q,hava:x.elle?0:x.havaT,temiz:Math.abs(W)<.35,geri:x.donus>0})):(x.devrik=.9,x.vx*=.6,x.vy=0,M&&M("devrildi",{takla:Q,hava:x.elle?0:x.havaT})),x.aci=Math.atan2(Math.sin(x.aci),Math.cos(x.aci)),x.donus=0,x.av=0}}x.yayV+=(-x.yay*90-x.yayV*9)*m,x.yay+=x.yayV*m;var ae=Math.max(o(_,x.x-v),o(_,x.x+v));x.tumsek+=(ae-x.tumsek)*Math.min(1,m*18);for(var Le=0;Le<_.arabalar.length;Le++){var Ce=_.arabalar[Le];!Ce.ezik&&x.x+v+b*.6>Ce.x+6&&x.x-v<Ce.x+Ce.w&&x.y-a(_,Ce.x+Ce.w/2)<b+Ce.h+20&&(Ce.ezik=!0,Ce.t=0,M&&M("ezme",{araba:Ce})),Ce.ezik&&Ce.t<1&&(Ce.t=Math.min(1,Ce.t+m*2.2))}for(var ee=0;ee<_.altinlar.length;ee++){var Ee=_.altinlar[ee];if(!Ee.alindi){var Fe=Ee.x-x.x,je=Ee.y-(x.y+20);Fe*Fe+je*je<4900&&(Ee.alindi=!0,M&&M("altin",{altin:Ee}))}}}function h(){return{s:1,para:0,kazanilan:0,sahip:["turuncu"],secili:"turuncu",enBolum:1,ezilen:0,takla:0,bolumBitti:0}}function p(_,x){_=_||h(),x=x||h();var u=h(),f={};return(_.sahip||[]).concat(x.sahip||[]).forEach(function(m){f[m]=1}),u.sahip=e.filter(function(m){return f[m.id]}).map(function(m){return m.id}),u.sahip.indexOf("turuncu")<0&&u.sahip.unshift("turuncu"),["kazanilan","enBolum","ezilen","takla","bolumBitti"].forEach(function(m){u[m]=Math.max(+_[m]||0,+x[m]||0)}),u.enBolum=Math.max(1,u.enBolum),u.para=(+_.kazanilan||0)>=(+x.kazanilan||0)?+_.para||0:+x.para||0,u.secili=u.sahip.indexOf(_.secili)>=0?_.secili:u.sahip.indexOf(x.secili)>=0?x.secili:"turuncu",u}function d(_){var x=JSON.stringify(_),u=typeof btoa<"u"?btoa(unescape(encodeURIComponent(x))):Buffer.from(x,"utf8").toString("base64");return"DT1-"+u}function g(_){if(_=String(_||"").trim(),_.indexOf("DT1-")!==0)return null;try{var x=_.slice(4),u=typeof atob<"u"?decodeURIComponent(escape(atob(x))):Buffer.from(x,"base64").toString("utf8"),f=JSON.parse(u);return f&&f.s===1?f:null}catch{return null}}return{rng:i,KAMYONLAR:e,TEMALAR:t,ODUL:n,bolumUret:s,zemin:a,arabaYuk:o,kamyonYeni:c,adim:l,kayitBos:h,birlestir:p,kodYap:d,kodCoz:g}})();typeof Gl<"u"&&(Gl.exports=sd)});var ln=rd(Eh()),Ca=1e3,Jt=55,Th=105,Ch=10,Ah=780,Ai={hiz:1.4,ivme:2.1,harca:1/2.6,dol:1/8,enAz:.15,zipla:.2,altin:.03},wh=430,Rh=690,ad=1.15,od=Object.assign({},ln.default.ODUL,{firil:5,tam:20,atla:3,surat:4,hedef:5,carp:2}),ld=["turuncu","yesil","ari","mavi","gece","kaplan","dozer","cekirge","tank1","elmas","mor","yaris7","lav","buz","dedektif","seker","tank2","ejder","gumus","alevtank","mamut"],cd=["turuncu","yesil","ari"];function Vl(i){return ln.default.KAMYONLAR.filter(function(e){return e.id===i})[0]||ln.default.KAMYONLAR[0]}function hd(i){return i.altinFiyat||i.fiyat}var Ms=[{id:"teker",ad:"Dev teker",im:"\u{1F6DE}",fiyat:60,not:"Araba y\xFCkselir"},{id:"yay",ad:"Y\xFCksek s\xFCspansiyon",im:"\u{1F300}",fiyat:40,not:"Daha y\xFCkse\u011Fe z\u0131plar"},{id:"motor",ad:"G\xFC\xE7l\xFC motor",im:"\u{1F525}",fiyat:50,not:"Daha h\u0131zl\u0131 gider"},{id:"demir",ad:"Koruma demiri",im:"\u{1F6E1}\uFE0F",fiyat:50,not:"\xD6n\xFC sapasa\u011Flam olur"}];function Ih(i,e,t){return!!(i.parca&&i.parca[e]&&i.parca[e][t])}function Ph(i,e,t){return Ih(i,e,t)&&!(i.cikan&&i.cikan[e]&&i.cikan[e][t])}function ud(i,e){if(i.tur!=="araba")return i;var t={},n=0;return Ms.forEach(function(r){t[r.id]=Ph(e,i.id,r.id),t[r.id]&&n++}),n?Object.assign({},i,{parca:t,ezer:n===Ms.length,gor:i.id+Ms.map(function(r){return t[r.id]?1:0}).join(""),teker:t.teker?Math.max(32,i.teker+6):i.teker,hiz:i.hiz*(t.motor?1.06:1),ivme:i.ivme*(t.motor?1.15:1),zip:t.yay?1.15:1}):i}function Lh(i){return i.tur!=="araba"||!!i.ezer}function fd(i){var e=[];return i.parca||(i.parca={},i.sahip.forEach(function(t){if(Vl(t).id===t&&Vl(t).tur==="araba"){var n=i.parca[t]={};Ms.forEach(function(r){n[r.id]=1}),e.push(t)}})),e}var Dh=54,sr=90;function Wl(i,e){for(var t=0;t<i.siralar.length;t++){var n=i.siralar[t];if(e>n[0]-sr&&e<n[1]+sr)return Dh*Math.min(1,(e-n[0]+sr)/sr,(n[1]+sr-e)/sr)}return 0}var ys={bekle:.7,hiz:950,g:700,omur:.95};function dd(i,e,t,n,r,s){if(t.tur==="tank"){var a,o;if(e.topT=Math.max(0,e.topT-r),e.tepme=Math.max(0,e.tepme-r*2.2),n.ates&&!n.dur&&e.topT<=0){var c=Math.cos(e.aci),l=Math.sin(e.aci),h=t.teker+34;e.topT=ys.bekle,e.tepme=1;var p={x:e.x+125*c-h*l,y:e.y+e.tumsek+125*l+h*c,vx:ys.hiz*c+e.vx*.8,vy:ys.hiz*l+(e.yerde?0:e.vy*.5),t:0,px:e.x+30*c};e.mermi.push(p),s("ates",{x:p.x,y:p.y})}for(a=e.mermi.length-1;a>=0;a--){var d=e.mermi[a],g=null;d.t+=r,d.vy-=ys.g*r;var _=d.px===void 0?d.x:d.px;d.px=void 0,d.x+=d.vx*r,d.y+=d.vy*r;var x=Math.min(_,d.x),u=Math.max(_,d.x);for(o=0;o<i.arabalar.length&&!g;o++){var f=i.arabalar[o];!f.ezik&&u>f.x-8&&x<f.x+f.w+8&&d.y<ln.default.zemin(i,f.x+f.w/2)+f.h+46&&(f.ezik=!0,f.t=0,g=1,s("vurus",{x:f.x+f.w/2}))}for(o=0;o<i.hedefler.length&&!g;o++){var m=i.hedefler[o];!m.dev&&u>m.x-42&&x<m.x+42&&d.y<ln.default.zemin(i,m.x)+m.h+14&&(m.dev=1,g=1,s("hedef",{x:m.x,tur:m.tur}))}!g&&d.y<=ln.default.zemin(i,d.x)&&(g=1,s("bos",{x:d.x})),(g||d.t>ys.omur)&&e.mermi.splice(a,1)}for(o=0;o<i.hedefler.length;o++){var M=i.hedefler[o];!M.dev&&Math.abs(e.x-M.x)<Jt+62&&e.y-ln.default.zemin(i,M.x)<t.teker+M.h&&(M.dev=e.vx<0?-1:1,s("carp",{x:M.x,tur:M.tur}))}}}function Hl(i){return Math.atan2(Math.sin(i),Math.cos(i))}function Nh(i){return Object.assign(ln.default.kamyonYeni(i),{nitro:1,nitroAcik:!1,nitroBos:!1,fir:0,firDon:!1,firSay:0,superz:!1,kegim:0,mermi:[],topT:0,tepme:0,eskiX:120})}function pd(i){return i.altinlar.filter(function(e){return!e.alindi}).length}function Uh(i,e,t,n,r,s){var a=t.teker,o=s||function(){};function c(ee){return ln.default.zemin(i,ee)}function l(ee){return Math.atan2(c(ee+Jt)-c(ee-Jt),2*Jt)}if(dd(i,e,t,n,r,o),e.firDon&&(e.fir+=2*Math.PI/ad*r,e.fir>=2*Math.PI&&(e.yerde||e.firSay++,n.firil&&!e.yerde?e.fir-=2*Math.PI:(e.fir=0,e.firDon=!1))),e.devrik>0){e.nitroAcik=!1,e.devrik-=r;var h=l(e.x);e.aci+=(h-e.aci)*Math.min(1,r*4),e.vx*=1-r*1.5,e.x=Math.max(60,e.x+e.vx*r),e.y=(c(e.x-Jt)+c(e.x+Jt))/2+a,e.devrik<=0&&(e.aci=h,e.yerde=!0,e.vy=0);return}n.nitro||(e.nitroBos=!1);var p=!!n.nitro&&!n.dur&&!e.nitroBos&&(e.nitroAcik?e.nitro>0:e.nitro>=Ai.enAz);p&&!e.nitroAcik&&o("nitro",{}),e.nitroAcik&&!p&&n.nitro&&(e.nitroBos=!0),e.nitroAcik=p,e.nitro=Math.max(0,Math.min(1,e.nitro+(p?-Ai.harca:Ai.dol)*r));var d=t.hiz*(p?Ai.hiz:1),g=t.ivme*(p?Ai.ivme:1),_=n.gaz||p&&!n.fren;function x(){var ee=Math.abs(e.vx)-d;ee>0&&(e.vx-=Math.sign(e.vx)*Math.min(ee,(600+g)*r))}if(e.yerde){var u=l(e.x);if(n.gosteri&&!e.ziplaKilit&&!n.dur){e.ziplaKilit=!0,e.elle=!0,e.yerde=!1,e.superz=p&&e.nitro>=Ai.zipla,e.superz&&(e.nitro-=Ai.zipla),e.vy=Math.min(Ah,e.superz?Math.max(Rh,e.vy+Rh*.4):Math.max(wh,e.vy+wh*.6)*(t.zip||1)),e.havaT=0,e.donus=0,e.av=0,e.firSay=0,e.x=Math.max(60,e.x+e.vx*r),e.y=Math.max(e.y,(c(e.x-Jt)+c(e.x+Jt))/2+a)+2,o("zipla",{superz:e.superz});return}n.gosteri||(e.ziplaKilit=!1),n.dur?e.vx-=Math.sign(e.vx)*Math.min(Math.abs(e.vx),900*r):_?e.vx+=(e.vx<0?1100:g)*r:n.fren?e.vx-=(e.vx>0?1100:g)*r:e.vx-=Math.sign(e.vx)*Math.min(Math.abs(e.vx),140*r),e.vx-=Ca*Math.sin(u)*.33*r,x();var f=e.y;e.x+=e.vx*r,e.x<60&&(e.x=60,e.vx=0);var m=(c(e.x-Jt)+c(e.x+Jt))/2+a,M=(m-f)/r;M<e.vy-Ca*r*1.05&&e.vy>40?(e.yerde=!1,e.elle=!1,e.superz=!1,e.vy=Math.min(e.vy,Ah)-Ca*r,e.y=Math.max(m,f+e.vy*r),e.havaT=0,e.donus=0,e.av=0,e.firSay=0):(e.vy=M,e.y=m,e.aci+=(l(e.x)-e.aci)*Math.min(1,r*12))}else{if(e.havaT+=r,p&&(e.vx+=(n.fren&&!n.gaz&&!n.gosteri?-1:1)*t.ivme*.7*r),x(),e.vy-=Ca*r,e.x+=e.vx*r,e.y+=e.vy*r,e.x<60&&(e.x=60,e.vx=0),n.gosteri&&e.havaT>.08)e.av+=(n.fren?-1:1)*t.donus*r*4;else{var v=Hl(-e.aci-.15);e.av+=(v*3.2-e.av)*Math.min(1,r*4)}e.av=Math.max(-t.donus,Math.min(t.donus,e.av)),e.aci+=e.av*r,e.donus+=e.av*r,n.firil&&!e.firDon&&!e.firKilit&&e.havaT>.05&&(e.firDon=!0,e.fir=0,e.firKilit=!0);var b=(c(e.x-Jt)+c(e.x+Jt))/2+a;if(e.y<=b){var A=Hl(e.aci-l(e.x)),y=Math.floor((Math.abs(e.donus)+.9)/(2*Math.PI)),T=e.firSay+(e.firDon&&e.fir>Math.PI?1:0),D={takla:y,on:e.donus<0,firil:T,superz:e.superz,hava:e.elle?0:e.havaT,temiz:Math.abs(A)<.35};e.yayV=Math.min(260,-e.vy*.35),e.y=b,e.yerde=!0,e.vy=0,e.firSay=0,e.superz=!1,Math.abs(A)<1.05?(e.aci-=A*.5,o("inis",D)):(e.devrik=.9,e.vx*=.6,o("devrildi",D)),e.aci=Hl(e.aci),e.donus=0,e.av=0}}n.firil||(e.firKilit=!1),e.yayV+=(-e.yay*90-e.yayV*9)*r,e.yay+=e.yayV*r;var w=Lh(t),P=e.yerde?0:Math.max(0,e.y-a-(c(e.x-Jt)+c(e.x+Jt))/2),U=0,X=0,I;if(w?I=Math.max(ln.default.arabaYuk(i,e.x-Jt),ln.default.arabaYuk(i,e.x+Jt)):(U=Wl(i,e.x-Jt),X=Wl(i,e.x+Jt),I=Math.max(0,(U+X)/2-P)),e.tumsek+=(I-e.tumsek)*Math.min(1,r*18),e.kegim+=((e.yerde?Math.atan2(X-U,2*Jt):0)-e.kegim)*Math.min(1,r*16),t.tur==="araba")for(var z=0;z<(i.isaret||[]).length;z++){var H=i.isaret[z];H.tur==="duz"&&!H.gecti&&e.eskiX<H.x&&e.x>=H.x&&e.vx>t.hiz*.93&&(H.gecti=1,o("surat",{x:H.x}))}for(var V=0;V<i.arabalar.length;V++){var te=i.arabalar[V],W=te.x+te.w/2;if(!w){!te.gecti&&(e.eskiX-W)*(e.x-W)<=0&&e.eskiX!==e.x&&P>Dh*.6&&(te.gecti=!0,o("atla",{araba:te}));continue}!te.ezik&&e.x+Jt+a*.6>te.x+6&&e.x-Jt<te.x+te.w&&e.y-c(te.x+te.w/2)<a+te.h+20&&(te.ezik=!0,te.t=0,o("ezme",{araba:te})),te.ezik&&te.t<1&&(te.t=Math.min(1,te.t+r*2.2))}for(var Q=0;Q<i.altinlar.length;Q++){var ae=i.altinlar[Q];if(!ae.alindi){var Le=ae.x-e.x,Ce=ae.y-(e.y+20);Le*Le+Ce*Ce<Th*Th&&(ae.alindi=!0,e.nitro=Math.min(1,e.nitro+Ai.altin),o("altin",{altin:ae}))}}e.eskiX=e.x}var md=["r a z b a t r a d a","r z a c a b t n a z d a","z r a w b a s d a t c a","r a n a w c z a d t a s b a","z a b w a s c a d a n t a r a","r a d z a n w a b s a d t c a","z c a d a w s a n b a t d a z a","r a n w a d s a c b a z d a n a","z a d c a s w n a d b a t s a d a","r a d n a w s a d c a z b a n t a d a"];function gd(i){i=Math.max(1,Math.min(Ch,i));var e=ln.default.rng(4211+i*6007),t=400,n=0,r=[[-400,0],[0,0],[400,0]],s=[],a=[],o=[],c=[],l=[{x:525,tur:"tahta",h:112}];function h(w,P){t+=w,n+=P,r.push([t,n])}function p(w,P){w-l[l.length-1].x<150||l.push({x:w,tur:P,h:P==="varil"?92:112})}function d(w,P){c.push([w,w+P*86-6]);for(var U=0;U<P;U++)s.push({x:w+U*86,w:80,h:34,ezik:!1,t:0,renk:Math.floor(e()*6)})}function g(w,P,U,X,I,z){h(z==="nitro"?420:240,0),h(w,P),o.push({tur:z,x:t}),h(30,-10),h(U,-P+X*.2),h(I,-X),h(120,0)}var _={r:function(){g(150,75+e()*30,70,70+e()*25,300,"rampa")},b:function(){g(210,145+e()*30,70,130+e()*40,460,"rampa")},n:function(){g(230,160+e()*20,80,150+e()*40,640,"nitro")},d:function(){var w=235+e()*35;h(320,0),h(320,w),o.push({tur:"rampa",x:t}),h(30,-10),h(110,-w+70),d(t+20,4),h(374,0),h(560,-190-e()*40),h(160,0)},c:function(){g(170,95,60,40,200,"rampa"),g(190,125+e()*20,70,120,420,"rampa")},t:function(){for(var w=0;w<3;w++){var P=45+e()*60;h(180+e()*70,P),h(180+e()*70,-P)}h(100,0)},w:function(){for(var w=0;w<5;w++)h(130,34),h(130,-34);h(80,0)},a:function(){var w=3+Math.floor(e()*3);h(100,0),d(t+20,w),h(w*86+80,0),p(t+70,w%2?"varil":"tahta")},z:function(){h(200,0),o.push({tur:"duz",x:t}),p(t-70,"varil"),h(440,0)},s:function(){h(380,0),o.push({tur:"super",x:t}),p(t+880,"varil"),p(t+1070,"tahta"),h(1150,0)}};md[i-1].split(" ").forEach(function(w){_[w](),n>260&&h(420,-170),n<-260&&h(520,170)}),h(300,0);var x=t;h(1400,0);var u={no:i,pts:r,bitis:x,arabalar:s,altinlar:a,isaret:o,siralar:c,hedefler:l,tema:(i-1)%ln.default.TEMALAR.length,muzik:1e3+i*31},f={hiz:520,ivme:620,donus:7,teker:31},m=Nh(f),M=[],v=0,b=1/120,A={pts:r,arabalar:[],altinlar:[],siralar:[],hedefler:[]};m.y=ln.default.zemin(u,m.x)+f.teker;for(var y=0;y<14400&&m.x<x;y++){for(;v<o.length&&o[v].x<m.x-40;)v++;var T=o[v],D={gaz:!0,nitro:!1,gosteri:!1};T&&T.tur==="nitro"&&(D.nitro=T.x-m.x<620),T&&T.tur==="super"&&(D.nitro=T.x-m.x<60,D.gosteri=m.x>=T.x),m.nitro=Math.max(m.nitro,.6),Uh(A,m,f,D,b),M.push([m.x,m.y+20,m.yerde,m.vx])}return o.forEach(function(w){if(w.tur==="duz"){for(var P=0;P<6;P++)a.push({x:w.x+P*75,y:ln.default.zemin(u,w.x+P*75)+52,alindi:!1});return}for(var U=0;U<M.length&&(M[U][0]<w.x-70||M[U][2]);)U++;if(!(U>=M.length||M[U][0]>w.x+140)){for(var X=U;X<M.length&&!M[X][2];)X++;var I=w.tur==="super"?5:Math.max(4,Math.min(8,Math.round((X-U)*b*6))),z=w.tur==="super"?.25:.12,H=w.tur==="super"?.75:.7;w.v=M[U][3];for(var V=0;V<I;V++){var te=M[U+Math.floor((X-U)*(z+(H-z)*V/(I-1)))];a.push({x:te[0],y:te[1],alindi:!1})}}}),u}function _d(i,e){var t=ln.default.birlestir(i,e);return t.tam=Object.assign({},i&&i.tam,e&&e.tam),(i&&i.parca||e&&e.parca)&&(t.parca={},[i,e].forEach(function(n){if(n&&n.parca)for(var r in n.parca)t.parca[r]=Object.assign({},t.parca[r],n.parca[r])})),t.cikan=i&&i.cikan||e&&e.cikan||{},t}var Et=Object.assign({},ln.default,{ODUL:od,ARACLAR:ld,HAZIR:cd,BOLUM_SAYISI:Ch,NITRO:Ai,arac:Vl,kamyonYeni:Nh,adim:Uh,bolumUret:gd,birlestir:_d,PARCA:Ms,fiyat:hd,donat:ud,ezebilir:Lh,parcaVar:Ih,parcaTakili:Ph,eskiyeHediye:fd,kopruYuk:Wl,KOPRU_EGIM:sr,altinEksik:pd});var gu=0,Cc=1,_u=2;var pr=1,xu=2,ls=3,tr=0,yn=1,vi=2,mr=0,cs=1,Ic=2,Pc=3,Lc=4,vu=5;var gr=100,yu=101,Mu=102,Su=103,bu=104,Eu=200,Tu=201,Au=202,wu=203,Dc=204,Nc=205,Ru=206,Cu=207,Iu=208,Pu=209,Lu=210,Du=211,Nu=212,Uu=213,Fu=214,ro=0,so=1,ao=2,Vr=3,oo=4,lo=5,co=6,ho=7,Go=0,Ou=1,Bu=2,yi=0,Uc=1,Fc=2,Oc=3,ha=4,Bc=5,kc=6,zc=7;var Gc=300,_r=301,hs=302,Ho=303,Vo=304,Wr=1e3,hi=1001,uo=1002,hn=1003,ku=1004;var ua=1005;var Cn=1006,Wo=1007;var Oi=1008;var Nn=1009,Hc=1010,Vc=1011,us=1012,Xo=1013,ii=1014,Zn=1015,ri=1016,Yo=1017,qo=1018,xr=1020,Wc=35902,Xc=35899,Yc=1021,qc=1022,si=1023,Ni=1026,Bi=1027,Zo=1028,Ko=1029,nr=1030,Jo=1031;var $o=1033,fa=33776,da=33777,pa=33778,ma=33779,jo=35840,Qo=35841,el=35842,tl=35843,nl=36196,il=37492,rl=37496,sl=37488,al=37489,ga=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,_l=37817,xl=37818,vl=37819,yl=37820,Ml=37821,Sl=36492,bl=36494,El=36495,Tl=36283,Al=36284,_a=36285,wl=36286;var Us=2300,fo=2301,no=2302,_c=2303,xc=2400,vc=2401,yc=2402;var zu=3200;var xa=0,Gu=1,ki="",An="srgb",Fs="srgb-linear",Os="linear",Bt="srgb";var io=7680;var Hu=519,Vu=512,Wu=513,Xu=514,Zc=515,Yu=516,qu=517,Kc=518,Jc=519,$c=35044;var jc="300 es",Xn=2e3,Xr=2001;function xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zu(){let i=Bs("canvas");return i.style.display="block",i}var Fh={},Yr=null;function ks(...i){let e="THREE."+i.shift();Yr?Yr("log",e,...i):console.log(e,...i)}function Ku(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=Ku(i);let e="THREE."+i.shift();if(Yr)Yr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Ku(i);let e="THREE."+i.shift();if(Yr)Yr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ls(...i){let e=i.join(" ");e in Fh||(Fh[e]=!0,ut(...i))}function Ju(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var $u={[ro]:ro,[ao]:co,[oo]:oo,[Vr]:lo,[so]:so,[co]:ao,[ho]:ho,[lo]:Vr},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,po=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function yd(i,e){return(i%e+e)%e}function Yl(i,e,t){return(1-t)*i+t*e}function ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(i,e){if(e.constructor===Float32Array)return i;let t=Rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ef(i,e){if(e.constructor===Float32Array)return i;let t=Rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rh=class rh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rh.prototype.isVector2=!0;var ye=rh,Yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],p=n[r+3],d=s[a+0],g=s[a+1],_=s[a+2],x=s[a+3];if(p!==x||c!==d||l!==g||h!==_){let u=c*d+l*g+h*_+p*x;u<0&&(d=-d,g=-g,_=-_,x=-x,u=-u);let f=1-o;if(u<.9995){let m=Math.acos(u),M=Math.sin(m);f=Math.sin(f*m)/M,o=Math.sin(o*m)/M,c=c*f+d*o,l=l*f+g*o,h=h*f+_*o,p=p*f+x*o}else{c=c*f+d*o,l=l*f+g*o,h=h*f+_*o,p=p*f+x*o;let m=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=m,l*=m,h*=m,p*=m}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],p=s[a],d=s[a+1],g=s[a+2],_=s[a+3];return e[t]=o*_+h*p+c*g-l*d,e[t+1]=c*_+h*d+l*p-o*g,e[t+2]=l*_+h*g+o*d-c*p,e[t+3]=h*_-o*p-c*d-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),p=o(s/2),d=c(n/2),g=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=d*h*p+l*g*_,this._y=l*g*p-d*h*_,this._z=l*h*_+d*g*p,this._w=l*h*p-d*g*_;break;case"YXZ":this._x=d*h*p+l*g*_,this._y=l*g*p-d*h*_,this._z=l*h*_-d*g*p,this._w=l*h*p+d*g*_;break;case"ZXY":this._x=d*h*p-l*g*_,this._y=l*g*p+d*h*_,this._z=l*h*_+d*g*p,this._w=l*h*p-d*g*_;break;case"ZYX":this._x=d*h*p-l*g*_,this._y=l*g*p+d*h*_,this._z=l*h*_-d*g*p,this._w=l*h*p+d*g*_;break;case"YZX":this._x=d*h*p+l*g*_,this._y=l*g*p+d*h*_,this._z=l*h*_-d*g*p,this._w=l*h*p-d*g*_;break;case"XZY":this._x=d*h*p-l*g*_,this._y=l*g*p-d*h*_,this._z=l*h*_+d*g*p,this._w=l*h*p+d*g*_;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-c)*g,this._y=(s-l)*g,this._z=(a-r)*g}else if(n>o&&n>p){let g=2*Math.sqrt(1+n-o-p);this._w=(h-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+l)/g}else if(o>p){let g=2*Math.sqrt(1+o-n-p);this._w=(s-l)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+p-n-o);this._w=(a-r)/g,this._x=(s+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sh=class sh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),p=2*(s*n-a*t);return this.x=t+c*l+a*p-o*h,this.y=n+c*h+o*l-s*p,this.z=r+c*p+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;var O=sh,ql=new O,Oh=new Yn,ah=class ah{constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],d=n[2],g=n[5],_=n[8],x=r[0],u=r[3],f=r[6],m=r[1],M=r[4],v=r[7],b=r[2],A=r[5],y=r[8];return s[0]=a*x+o*m+c*b,s[3]=a*u+o*M+c*A,s[6]=a*f+o*v+c*y,s[1]=l*x+h*m+p*b,s[4]=l*u+h*M+p*A,s[7]=l*f+h*v+p*y,s[2]=d*x+g*m+_*b,s[5]=d*u+g*M+_*A,s[8]=d*f+g*v+_*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*a-o*l,d=o*c-h*s,g=l*s-a*c,_=t*p+n*d+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=p*x,e[1]=(r*l-h*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=g*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return Ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return Ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ah.prototype.isMatrix3=!0;var _t=ah,Zl=new _t,Bh=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Bt&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?Os:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:e,whitePoint:n,transfer:Os,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var Rt=Md();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Bs("canvas")),Er.width=e.width,Er.height=e.height;let r=Er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Di(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sd=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Kl(r[a].image)):s.push(Kl(r[a]))}else s=Kl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var bd=0,Jl=new O,In=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,r=hi,s=Cn,a=Oi,o=si,c=Nn,l=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ir(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wr:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wr:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Gc;In.DEFAULT_ANISOTROPY=1;var oh=class oh{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],p=c[8],d=c[1],g=c[5],_=c[9],x=c[2],u=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(p-x)<.01&&Math.abs(_-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+x)<.1&&Math.abs(_+u)<.1&&Math.abs(l+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(g+1)/2,b=(f+1)/2,A=(h+d)/4,y=(p+x)/4,T=(_+u)/4;return M>v&&M>b?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=y/n):v>b?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=T/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=y/s,r=T/s),this.set(n,r,s,t),this}let m=Math.sqrt((u-_)*(u-_)+(p-x)*(p-x)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(u-_)/m,this.y=(p-x)/m,this.z=(d-h)/m,this.w=Math.acos((l+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oh.prototype.isVector4=!0;var Xt=oh,go=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new In({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zs=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zo=class zo{constructor(e,t,n,r,s,a,o,c,l,h,p,d,g,_,x,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,p,d,g,_,x,u)}set(e,t,n,r,s,a,o,c,l,h,p,d,g,_,x,u){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=p,f[14]=d,f[3]=g,f[7]=_,f[11]=x,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),s=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=a*h,g=a*p,_=o*h,x=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=g+_*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=_+g*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,g=c*p,_=l*h,x=l*p;t[0]=d+x*o,t[4]=_*o-g,t[8]=a*l,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=g*o-_,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,g=c*p,_=l*h,x=l*p;t[0]=d-x*o,t[4]=-a*p,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,g=a*p,_=o*h,x=o*p;t[0]=c*h,t[4]=_*l-g,t[8]=d*l+x,t[1]=c*p,t[5]=x*l+d,t[9]=g*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,g=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=x-d*p,t[8]=_*p+g,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=g*p+_,t[10]=d-x*p}else if(e.order==="XZY"){let d=a*c,g=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=d*p+x,t[5]=a*h,t[9]=g*p-_,t[2]=_*p-g,t[6]=o*h,t[10]=x*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ed,e,Td)}lookAt(e,t,n){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Gi.crossVectors(n,Bn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Gi.crossVectors(n,Bn)),Gi.normalize(),Ia.crossVectors(Bn,Gi),r[0]=Gi.x,r[4]=Ia.x,r[8]=Bn.x,r[1]=Gi.y,r[5]=Ia.y,r[9]=Bn.y,r[2]=Gi.z,r[6]=Ia.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],d=n[9],g=n[13],_=n[2],x=n[6],u=n[10],f=n[14],m=n[3],M=n[7],v=n[11],b=n[15],A=r[0],y=r[4],T=r[8],D=r[12],w=r[1],P=r[5],U=r[9],X=r[13],I=r[2],z=r[6],H=r[10],V=r[14],te=r[3],W=r[7],Q=r[11],ae=r[15];return s[0]=a*A+o*w+c*I+l*te,s[4]=a*y+o*P+c*z+l*W,s[8]=a*T+o*U+c*H+l*Q,s[12]=a*D+o*X+c*V+l*ae,s[1]=h*A+p*w+d*I+g*te,s[5]=h*y+p*P+d*z+g*W,s[9]=h*T+p*U+d*H+g*Q,s[13]=h*D+p*X+d*V+g*ae,s[2]=_*A+x*w+u*I+f*te,s[6]=_*y+x*P+u*z+f*W,s[10]=_*T+x*U+u*H+f*Q,s[14]=_*D+x*X+u*V+f*ae,s[3]=m*A+M*w+v*I+b*te,s[7]=m*y+M*P+v*z+b*W,s[11]=m*T+M*U+v*H+b*Q,s[15]=m*D+M*X+v*V+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],d=e[10],g=e[14],_=e[3],x=e[7],u=e[11],f=e[15],m=c*g-l*d,M=o*g-l*p,v=o*d-c*p,b=a*g-l*h,A=a*d-c*h,y=a*p-o*h;return t*(x*m-u*M+f*v)-n*(_*m-u*b+f*A)+r*(_*M-x*b+f*y)-s*(_*v-x*A+u*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(s*h-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],d=e[10],g=e[11],_=e[12],x=e[13],u=e[14],f=e[15],m=t*o-n*a,M=t*c-r*a,v=t*l-s*a,b=n*c-r*o,A=n*l-s*o,y=r*l-s*c,T=h*x-p*_,D=h*u-d*_,w=h*f-g*_,P=p*u-d*x,U=p*f-g*x,X=d*f-g*u,I=m*X-M*U+v*P+b*w-A*D+y*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return e[0]=(o*X-c*U+l*P)*z,e[1]=(r*U-n*X-s*P)*z,e[2]=(x*y-u*A+f*b)*z,e[3]=(d*A-p*y-g*b)*z,e[4]=(c*w-a*X-l*D)*z,e[5]=(t*X-r*w+s*D)*z,e[6]=(u*v-_*y-f*M)*z,e[7]=(h*y-d*v+g*M)*z,e[8]=(a*U-o*w+l*T)*z,e[9]=(n*w-t*U-s*T)*z,e[10]=(_*A-x*v+f*m)*z,e[11]=(p*v-h*A-g*m)*z,e[12]=(o*D-a*P-c*T)*z,e[13]=(t*P-n*D+r*T)*z,e[14]=(x*M-_*b-u*m)*z,e[15]=(h*b-p*M+d*m)*z,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,p=o+o,d=s*l,g=s*h,_=s*p,x=a*h,u=a*p,f=o*p,m=c*l,M=c*h,v=c*p,b=n.x,A=n.y,y=n.z;return r[0]=(1-(x+f))*b,r[1]=(g+v)*b,r[2]=(_-M)*b,r[3]=0,r[4]=(g-v)*A,r[5]=(1-(d+f))*A,r[6]=(u+m)*A,r[7]=0,r[8]=(_+M)*y,r[9]=(u-m)*y,r[10]=(1-(d+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Tr.set(r[0],r[1],r[2]).length(),o=Tr.set(r[4],r[5],r[6]).length(),c=Tr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),$n.copy(this);let l=1/a,h=1/o,p=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=p,$n.elements[9]*=p,$n.elements[10]*=p,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=Xn,c=!1){let l=this.elements,h=2*s/(t-e),p=2*s/(n-r),d=(t+e)/(t-e),g=(n+r)/(n-r),_,x;if(c)_=s/(a-s),x=a*s/(a-s);else if(o===Xn)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Xr)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=p,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Xn,c=!1){let l=this.elements,h=2/(t-e),p=2/(n-r),d=-(t+e)/(t-e),g=-(n+r)/(n-r),_,x;if(c)_=1/(a-s),x=a/(a-s);else if(o===Xn)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===Xr)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=p,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};zo.prototype.isMatrix4=!0;var Ut=zo,Tr=new O,$n=new Ut,Ed=new O(0,0,0),Td=new O(1,1,1),Gi=new O,Ia=new O,Bn=new O,zh=new Ut,Gh=new Yn,qn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],p=r[2],d=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Tt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ad=0,Hh=new O,Ar=new Yn,wi=new Ut,Pa=new O,Ss=new O,wd=new O,Rd=new Yn,Vh=new O(1,0,0),Wh=new O(0,1,0),Xh=new O(0,0,1),Yh={type:"added"},Cd={type:"removed"},wr={type:"childadded",child:null},$l={type:"childremoved",child:null},$t=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new qn,n=new Yn,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ut},normalMatrix:{value:new _t}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(Vh,e)}rotateY(e){return this.rotateOnAxis(Wh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vh,e)}translateY(e){return this.translateOnAxis(Wh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ss,Pa,this.up):wi.lookAt(Pa,Ss,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),Ar.setFromRotationMatrix(wi),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),wr.child=e,this.dispatchEvent(wr),wr.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cd),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new O(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let u=t.getJointPose(x,n),f=this._getHandJoint(l,x);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=h.position.distanceTo(p.position),g=.02,_=.005;l.inputState.pinching&&d>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},La={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Rt.workingColorSpace){if(e=yd(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=jl(a,s,e+1/3),this.g=jl(a,s,e),this.b=jl(a,s,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=An){function n(s){s!==void 0&&parseFloat(s)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let n=tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return Rt.workingToColorSpace(Tn.copy(this),e),Math.round(Tt(Tn.r*255,0,255))*65536+Math.round(Tt(Tn.g*255,0,255))*256+Math.round(Tt(Tn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,r=Tn.g,s=Tn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-n)/p+2;break;case s:c=(n-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=An){Rt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,r=Tn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(La);let n=Yl(Hi.h,La.h,t),r=Yl(Hi.s,La.s,t),s=Yl(Hi.l,La.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new mt;mt.NAMES=tf;var Kr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yi=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new O,Ri=new O,Ql=new O,Ci=new O,Rr=new O,Cr=new O,qh=new O,ec=new O,tc=new O,nc=new O,ic=new Xt,rc=new Xt,sc=new Xt,Li=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jn.subVectors(e,t),r.cross(jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){jn.subVectors(r,t),Ri.subVectors(n,t),Ql.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Ri),c=jn.dot(Ql),l=Ri.dot(Ri),h=Ri.dot(Ql),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,g=(l*c-o*h)*d,_=(a*h-o*c)*d;return s.set(1-g-_,_,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return ic.setScalar(0),rc.setScalar(0),sc.setScalar(0),ic.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ic,s.x),a.addScaledVector(rc,s.y),a.addScaledVector(sc,s.z),a}static isFrontFacing(e,t,n,r){return jn.subVectors(n,t),Ri.subVectors(e,t),jn.cross(Ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),jn.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Rr.subVectors(r,n),Cr.subVectors(s,n),ec.subVectors(e,n);let c=Rr.dot(ec),l=Cr.dot(ec);if(c<=0&&l<=0)return t.copy(n);tc.subVectors(e,r);let h=Rr.dot(tc),p=Cr.dot(tc);if(h>=0&&p<=h)return t.copy(r);let d=c*p-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Rr,a);nc.subVectors(e,s);let g=Rr.dot(nc),_=Cr.dot(nc);if(_>=0&&g<=_)return t.copy(s);let x=g*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Cr,o);let u=h*_-g*p;if(u<=0&&p-h>=0&&g-_>=0)return qh.subVectors(s,r),o=(p-h)/(p-h+(g-_)),t.copy(r).addScaledVector(qh,o);let f=1/(u+x+d);return a=x*f,o=d*f,t.copy(n).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(s,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),Na.subVectors(this.max,bs),Ir.subVectors(e.a,bs),Pr.subVectors(e.b,bs),Lr.subVectors(e.c,bs),Vi.subVectors(Pr,Ir),Wi.subVectors(Lr,Pr),ar.subVectors(Ir,Lr);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-ar.z,ar.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,ar.z,0,-ar.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-ar.y,ar.x,0];return!ac(t,Ir,Pr,Lr,Na)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,Ir,Pr,Lr,Na))?!1:(Ua.crossVectors(Vi,Wi),t=[Ua.x,Ua.y,Ua.z],ac(t,Ir,Pr,Lr,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new O,new O,new O,new O,new O,new O,new O,new O],Qn=new O,Da=new fi,Ir=new O,Pr=new O,Lr=new O,Vi=new O,Wi=new O,ar=new O,bs=new O,Na=new O,Ua=new O,or=new O;function ac(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){or.fromArray(i,s);let o=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),h=n.dot(or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var tn=new O,Fa=new ye,Pd=0,xn=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ef(e,this.array)}};var Hs=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ld=new fi,Es=new O,oc=new O,di=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ld.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(oc)),this.expandByPoint(Es.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dd=0,Wn=new Ut,lc=new $t,Dr=new O,kn=new fi,Ts=new fi,cn=new O,jt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?Vs:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new _t().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(kn.min,Ts.min),kn.expandByPoint(cn),cn.addVectors(kn.max,Ts.max),kn.expandByPoint(cn)):(kn.expandByPoint(Ts.min),kn.expandByPoint(Ts.max))}kn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(cn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)cn.fromBufferAttribute(o,l),c&&(Dr.fromBufferAttribute(e,l),cn.add(Dr)),r=Math.max(r,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,c[D]=new O;let h=new O,p=new O,d=new O,g=new ye,_=new ye,x=new ye,u=new O,f=new O;function m(D,w,P){l[D]=l[w]=l[P]=1,h.fromBufferAttribute(n,D),p.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),g.fromBufferAttribute(s,D),_.fromBufferAttribute(s,w),x.fromBufferAttribute(s,P),p.sub(h),d.sub(h),_.sub(g),x.sub(g);let U=1/(_.x*x.y-x.x*_.y);isFinite(U)&&(u.copy(p).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(U),f.copy(d).multiplyScalar(_.x).addScaledVector(p,-x.x).multiplyScalar(U),o[D].add(u),o[w].add(u),o[P].add(u),c[D].add(f),c[w].add(f),c[P].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,w=M.length;D<w;++D){let P=M[D],U=P.start,X=P.count;for(let I=U,z=U+X;I<z;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new O,b=new O,A=new O,y=new O;function T(D){A.fromBufferAttribute(r,D),y.copy(A);let w=o[D];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),b.crossVectors(y,w);let U=b.dot(c[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,U)}for(let D=0,w=n.count;D<w;++D)l[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,h=new O,p=new O;if(e)for(let d=0,g=e.count;d<g;d+=3){let _=e.getX(d+0),x=e.getX(d+1),u=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,u),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,u),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(u,l.x,l.y,l.z)}else for(let d=0,g=t.count;d<g;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,p=o.normalized,d=new l.constructor(c.length*h),g=0,_=0;for(let x=0,u=c.length;x<u;x++){o.isInterleavedBufferAttribute?g=c[x]*o.data.stride+o.offset:g=c[x]*h;for(let f=0;f<h;f++)d[_++]=l[g++]}return new xn(d,h,p)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,p=l.length;h<p;h++){let d=l[h],g=e(d,n);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,d=l.length;p<d;p++){let g=l[p];h.push(g.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],p=s[l];for(let d=0,g=p.length;d<g;d++)h.push(p[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ir()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new O,Jr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Rl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ks("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ks("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ef(e,this.data.array)}},cc=new O,Nd=new O,Ud=new _t,ei=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cc.subVectors(n,t).cross(Nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ud.getNormalMatrix(e),r=this.coplanarPoint(cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fd=0,pi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=cs,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Nc,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$r=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nr,As=new O,Ur=new O,Fr=new O,Or=new ye,ws=new ye,nf=new Ut,Oa=new O,Rs=new O,Ba=new O,Kh=new ye,hc=new ye,Jh=new ye,Xs=class extends $t{constructor(e=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ws(t,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new Jr(n,3,0,!1)),Nr.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=Nr,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Fr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;ka(Oa.set(-.5,-.5,0),Fr,a,Ur,r,s),ka(Rs.set(.5,-.5,0),Fr,a,Ur,r,s),ka(Ba.set(.5,.5,0),Fr,a,Ur,r,s),Kh.set(0,0),hc.set(1,0),Jh.set(1,1);let o=e.ray.intersectTriangle(Oa,Rs,Ba,!1,As);if(o===null&&(ka(Rs.set(-.5,.5,0),Fr,a,Ur,r,s),hc.set(0,1),o=e.ray.intersectTriangle(Oa,Ba,Rs,!1,As),o===null))return;let c=e.ray.origin.distanceTo(As);c<e.near||c>e.far||t.push({distance:c,point:As.clone(),uv:Li.getInterpolation(As,Oa,Rs,Ba,Kh,hc,Jh,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ka(i,e,t,n,r,s){Or.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ws.x=s*Or.x-r*Or.y,ws.y=r*Or.x+s*Or.y):ws.copy(Or),i.copy(e),i.x+=ws.x,i.y+=ws.y,i.applyMatrix4(nf)}var Pi=new O,uc=new O,za=new O,Ga=new O,xo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uc.copy(e).add(t).multiplyScalar(.5),za.copy(t).sub(e).normalize(),Ga.copy(this.origin).sub(uc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(za),o=Ga.dot(this.direction),c=-Ga.dot(za),l=Ga.lengthSq(),h=Math.abs(1-a*a),p,d,g,_;if(h>0)if(p=a*c-o,d=a*o-c,_=s*h,p>=0)if(d>=-_)if(d<=_){let x=1/h;p*=x,d*=x,g=p*(p+a*d+2*o)+d*(a*p+d+2*c)+l}else d=s,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*c)+l;else d=-s,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*c)+l;else d<=-_?(p=Math.max(0,-(-a*s+o)),d=p>0?-s:Math.min(Math.max(-s,-c),s),g=-p*p+d*(d+2*c)+l):d<=_?(p=0,d=Math.min(Math.max(-s,-c),s),g=d*(d+2*c)+l):(p=Math.max(0,-(a*s+o)),d=p>0?s:Math.min(Math.max(-s,-c),s),g=-p*p+d*(d+2*c)+l);else d=a>0?-s:s,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(uc).addScaledVector(za,d),g}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),r=Pi.dot(Pi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-d.z)*p,c=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,c=(e.min.z-d.z)*p),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,g=e.z-a.z,_=t.x-a.x,x=t.y-a.y,u=t.z-a.z,f=n.x-a.x,m=n.y-a.y,M=n.z-a.z,v=Math.abs(c),b=Math.abs(l),A=Math.abs(h),y,T,D,w,P,U,X,I,z,H,V,te;if(v>=b&&v>=A?(D=c,U=p,z=_,te=f,c>=0?(y=l,T=h,w=d,P=g,X=x,I=u,H=m,V=M):(y=h,T=l,w=g,P=d,X=u,I=x,H=M,V=m)):b>=A?(D=l,U=d,z=x,te=m,l>=0?(y=h,T=c,w=g,P=p,X=u,I=_,H=M,V=f):(y=c,T=h,w=p,P=g,X=_,I=u,H=f,V=M)):(D=h,U=g,z=u,te=M,h>=0?(y=c,T=l,w=p,P=d,X=_,I=x,H=f,V=m):(y=l,T=c,w=d,P=p,X=x,I=_,H=m,V=f)),D===0)return null;let W=y/D,Q=T/D,ae=1/D,Le=w-W*U,Ce=P-Q*U,ee=X-W*z,Ee=I-Q*z,Fe=H-W*te,je=V-Q*te,De=Fe*Ee-je*ee,Xe=Le*je-Ce*Fe,At=ee*Ce-Ee*Le;if(r){if(De<0||Xe<0||At<0)return null}else if((De<0||Xe<0||At<0)&&(De>0||Xe>0||At>0))return null;let qe=De+Xe+At;if(qe===0)return null;let nt=ae*(De*U+Xe*z+At*te);return(qe>0?nt<0:nt>0)?null:this.at(nt/qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ur=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$h=new Ut,lr=new xo,Ha=new di,jh=new O,Va=new O,Wa=new O,Xa=new O,fc=new O,Ya=new O,Qh=new O,qa=new O,wt=class extends $t{constructor(e=new jt,t=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ya.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],p=s[c];h!==0&&(fc.fromBufferAttribute(p,e),a?Ya.addScaledVector(fc,h):Ya.addScaledVector(fc.sub(t),h))}t.add(Ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),lr.copy(e.ray).recast(e.near),!(Ha.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Ha,jh)===null||lr.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&($h.copy(s).invert(),lr.copy(e.ray).applyMatrix4($h),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,d=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let u=d[_],f=a[u.materialIndex],m=Math.max(u.start,g.start),M=Math.min(o.count,Math.min(u.start+u.count,g.start+g.count));for(let v=m,b=M;v<b;v+=3){let A=o.getX(v),y=o.getX(v+1),T=o.getX(v+2);r=Za(this,f,e,n,l,h,p,A,y,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let _=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let u=_,f=x;u<f;u+=3){let m=o.getX(u),M=o.getX(u+1),v=o.getX(u+2);r=Za(this,a,e,n,l,h,p,m,M,v),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let u=d[_],f=a[u.materialIndex],m=Math.max(u.start,g.start),M=Math.min(c.count,Math.min(u.start+u.count,g.start+g.count));for(let v=m,b=M;v<b;v+=3){let A=v,y=v+1,T=v+2;r=Za(this,f,e,n,l,h,p,A,y,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=u.materialIndex,t.push(r))}}else{let _=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let u=_,f=x;u<f;u+=3){let m=u,M=u+1,v=u+2;r=Za(this,a,e,n,l,h,p,m,M,v),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}}}};function Od(i,e,t,n,r,s,a,o){let c;if(e.side===yn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===tr,o),c===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(qa);return l<t.near||l>t.far?null:{distance:l,point:qa.clone(),object:i}}function Za(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Va),i.getVertexPosition(c,Wa),i.getVertexPosition(l,Xa);let h=Od(i,e,t,n,Va,Wa,Xa,Qh);if(h){let p=new O;Li.getBarycoord(Qh,Va,Wa,Xa,p),r&&(h.uv=Li.getInterpolatedAttribute(r,o,c,l,p,new ye)),s&&(h.uv1=Li.getInterpolatedAttribute(s,o,c,l,p,new ye)),a&&(h.normal=Li.getInterpolatedAttribute(a,o,c,l,p,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};Li.getNormal(Va,Wa,Xa,d.normal),h.face=d,h.barycoord=p}return h}var Ys=class extends In{constructor(e=null,t=1,n=1,r,s,a,o,c,l=hn,h=hn,p,d){super(null,a,o,c,l,h,r,s,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends xn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Ut,eu=new Ut,Ka=[],tu=new fi,Bd=new Ut,Cs=new wt,Is=new di,mi=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Bd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),tu.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Is.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Br),eu.multiplyMatrices(n,Br),Cs.matrixWorld=eu,Cs.raycast(e,Ka);for(let a=0,o=Ka.length;a<o;a++){let c=Ka[a];c.instanceId=s,c.object=this,t.push(c)}Ka.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(r*this.count),r,this.count,Zo,Zn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new di,kd=new ye(.5,.5),Ja=new O,qi=class{constructor(e=new ei,t=new ei,n=new ei,r=new ei,s=new ei,a=new ei){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],p=s[5],d=s[6],g=s[7],_=s[8],x=s[9],u=s[10],f=s[11],m=s[12],M=s[13],v=s[14],b=s[15];if(r[0].setComponents(l-a,g-h,f-_,b-m).normalize(),r[1].setComponents(l+a,g+h,f+_,b+m).normalize(),r[2].setComponents(l+o,g+p,f+x,b+M).normalize(),r[3].setComponents(l-o,g-p,f-x,b-M).normalize(),n)r[4].setComponents(c,d,u,v).normalize(),r[5].setComponents(l-c,g-d,f-u,b-v).normalize();else if(r[4].setComponents(l-c,g-d,f-u,b-v).normalize(),t===Xn)r[5].setComponents(l+c,g+d,f+u,b+v).normalize();else if(t===Xr)r[5].setComponents(c,d,u,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=kd.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ja.x=r.normal.x>0?e.max.x:e.min.x,Ja.y=r.normal.y>0?e.max.y:e.min.y,Ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nu=new Ut,vo=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];nu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new qi),n[r].setFromProjectionMatrix(nu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new qi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var qs=class extends In{constructor(e=[],t=_r,n,r,s,a,o,c,l,h){super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qr=class extends In{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends In{constructor(e,t,n=ii,r,s,a,o=hn,c=hn,l,h=Ni,p=1){if(h!==Ni&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zs=class extends Ui{constructor(e,t=ii,n=_r,r,s,a=hn,o=hn,c,l=Ni){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ks=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},un=class i extends jt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],p=[],d=0,g=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(p,2));function _(x,u,f,m,M,v,b,A,y,T,D){let w=v/y,P=b/T,U=v/2,X=b/2,I=A/2,z=y+1,H=T+1,V=0,te=0,W=new O;for(let Q=0;Q<H;Q++){let ae=Q*P-X;for(let Le=0;Le<z;Le++){let Ce=Le*w-U;W[x]=Ce*m,W[u]=ae*M,W[f]=I,l.push(W.x,W.y,W.z),W[x]=0,W[u]=0,W[f]=A>0?1:-1,h.push(W.x,W.y,W.z),p.push(Le/y),p.push(1-Q/T),V+=1}}for(let Q=0;Q<T;Q++)for(let ae=0;ae<y;ae++){let Le=d+ae+z*Q,Ce=d+ae+z*(Q+1),ee=d+(ae+1)+z*(Q+1),Ee=d+(ae+1)+z*Q;c.push(Le,Ce,Ee),c.push(Ce,ee,Ee),te+=6}o.addGroup(g,te,D),g+=te,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Zi=class i extends jt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,p=Math.PI/2*e,d=t,g=2*p+d,_=n*2+s,x=r+1,u=new O,f=new O;for(let m=0;m<=_;m++){let M=0,v=0,b=0,A=0;if(m<=n){let D=m/n,w=D*Math.PI/2;v=-h-e*Math.cos(w),b=e*Math.sin(w),A=-e*Math.cos(w),M=D*p}else if(m<=n+s){let D=(m-n)/s;v=-h+D*t,b=e,A=0,M=p+D*d}else{let D=(m-n-s)/n,w=D*Math.PI/2;v=h+e*Math.sin(w),b=e*Math.cos(w),A=e*Math.sin(w),M=p+d+D*p}let y=Math.max(0,Math.min(1,M/g)),T=0;m===0?T=.5/r:m===_&&(T=-.5/r);for(let D=0;D<=r;D++){let w=D/r,P=w*Math.PI*2,U=Math.sin(P),X=Math.cos(P);f.x=-b*X,f.y=v,f.z=b*U,o.push(f.x,f.y,f.z),u.set(-b*X,A,b*U),u.normalize(),c.push(u.x,u.y,u.z),l.push(w+T,y)}if(m>0){let D=(m-1)*x;for(let w=0;w<r;w++){let P=D+w,U=D+w+1,X=m*x+w,I=m*x+w+1;a.push(P,U,X),a.push(U,I,X)}}}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Js=class i extends jt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new O,h=new ye;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let g=n+p/t*r;l.x=e*Math.cos(g),l.y=e*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fi=class i extends jt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],p=[],d=[],g=[],_=0,x=[],u=n/2,f=0;m(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(g,2));function m(){let v=new O,b=new O,A=0,y=(t-e)/n;for(let T=0;T<=s;T++){let D=[],w=T/s,P=w*(t-e)+e;for(let U=0;U<=r;U++){let X=U/r,I=X*c+o,z=Math.sin(I),H=Math.cos(I);b.x=P*z,b.y=-w*n+u,b.z=P*H,p.push(b.x,b.y,b.z),v.set(z,y,H).normalize(),d.push(v.x,v.y,v.z),g.push(X,1-w),D.push(_++)}x.push(D)}for(let T=0;T<r;T++)for(let D=0;D<s;D++){let w=x[D][T],P=x[D+1][T],U=x[D+1][T+1],X=x[D][T+1];(e>0||D!==0)&&(h.push(w,P,X),A+=3),(t>0||D!==s-1)&&(h.push(P,U,X),A+=3)}l.addGroup(f,A,0),f+=A}function M(v){let b=_,A=new ye,y=new O,T=0,D=v===!0?e:t,w=v===!0?1:-1;for(let U=1;U<=r;U++)p.push(0,u*w,0),d.push(0,w,0),g.push(.5,.5),_++;let P=_;for(let U=0;U<=r;U++){let I=U/r*c+o,z=Math.cos(I),H=Math.sin(I);y.x=D*H,y.y=u*w,y.z=D*z,p.push(y.x,y.y,y.z),d.push(0,w,0),A.x=z*.5+.5,A.y=H*.5*w+.5,g.push(A.x,A.y),_++}for(let U=0;U<r;U++){let X=b+U,I=P+U;v===!0?h.push(I,I+1,X):h.push(I+1,I,X),T+=3}l.addGroup(f,T,v===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vn=class i extends Fi{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},es=class i extends jt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),l(n),h(),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(s.slice(),3)),this.setAttribute("uv",new yt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let M=new O,v=new O,b=new O;for(let A=0;A<t.length;A+=3)g(t[A+0],M),g(t[A+1],v),g(t[A+2],b),c(M,v,b,m)}function c(m,M,v,b){let A=b+1,y=[];for(let T=0;T<=A;T++){y[T]=[];let D=m.clone().lerp(v,T/A),w=M.clone().lerp(v,T/A),P=A-T;for(let U=0;U<=P;U++)U===0&&T===A?y[T][U]=D:y[T][U]=D.clone().lerp(w,U/P)}for(let T=0;T<A;T++)for(let D=0;D<2*(A-T)-1;D++){let w=Math.floor(D/2);D%2===0?(d(y[T][w+1]),d(y[T+1][w]),d(y[T][w])):(d(y[T][w+1]),d(y[T+1][w+1]),d(y[T+1][w]))}}function l(m){let M=new O;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(m),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){let m=new O;for(let M=0;M<s.length;M+=3){m.x=s[M+0],m.y=s[M+1],m.z=s[M+2];let v=u(m)/2/Math.PI+.5,b=f(m)/Math.PI+.5;a.push(v,1-b)}_(),p()}function p(){for(let m=0;m<a.length;m+=6){let M=a[m+0],v=a[m+2],b=a[m+4],A=Math.max(M,v,b),y=Math.min(M,v,b);A>.9&&y<.1&&(M<.2&&(a[m+0]+=1),v<.2&&(a[m+2]+=1),b<.2&&(a[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function g(m,M){let v=m*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function _(){let m=new O,M=new O,v=new O,b=new O,A=new ye,y=new ye,T=new ye;for(let D=0,w=0;D<s.length;D+=9,w+=6){m.set(s[D+0],s[D+1],s[D+2]),M.set(s[D+3],s[D+4],s[D+5]),v.set(s[D+6],s[D+7],s[D+8]),A.set(a[w+0],a[w+1]),y.set(a[w+2],a[w+3]),T.set(a[w+4],a[w+5]),b.copy(m).add(M).add(v).divideScalar(3);let P=u(b);x(A,w+0,m,P),x(y,w+2,M,P),x(T,w+4,v,P)}}function x(m,M,v,b){b<0&&m.x===1&&(a[M]=m.x-1),v.x===0&&v.z===0&&(a[M]=b/2/Math.PI+.5)}function u(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},fr=class i extends es{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let h=n[r],d=n[r+1]-h,g=(a-h)/d;return(r+g)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new ye:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,r=[],s=[],a=[],o=new O,c=new Ut;for(let g=0;g<=e;g++){let _=g/e;r[g]=this.getTangentAt(_,new O)}s[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(r[g-1],r[g]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Tt(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(c.makeRotationAxis(o,_))}a[g].crossVectors(r[g],s[g])}if(t===!0){let g=Math.acos(Tt(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(g=-g);for(let _=1;_<=e;_++)s[_].applyMatrix4(c.makeRotationAxis(r[_],g*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ts=class extends Gn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=c-this.aX,g=l-this.aY;c=d*h-g*p+this.aX,l=d*p+g*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yo=class extends ts{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,p){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,g=(o-a)/h-(c-a)/(h+p)+(c-o)/p;d*=h,g*=h,r(a,o,d,g)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var iu=new O,ru=new O,dc=new Qc,pc=new Qc,mc=new Qc,Mo=class extends Gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new O){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(ru.subVectors(r[0],r[1]).add(r[0]),l=ru);let p=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(iu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=iu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(p),g),x=Math.pow(p.distanceToSquared(d),g),u=Math.pow(d.distanceToSquared(h),g);x<1e-4&&(x=1),_<1e-4&&(_=x),u<1e-4&&(u=x),dc.initNonuniformCatmullRom(l.x,p.x,d.x,h.x,_,x,u),pc.initNonuniformCatmullRom(l.y,p.y,d.y,h.y,_,x,u),mc.initNonuniformCatmullRom(l.z,p.z,d.z,h.z,_,x,u)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(l.x,p.x,d.x,h.x,this.tension),pc.initCatmullRom(l.y,p.y,d.y,h.y,this.tension),mc.initCatmullRom(l.z,p.z,d.z,h.z,this.tension));return n.set(dc.calc(c),pc.calc(c),mc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function zd(i,e){let t=1-i;return t*t*e}function Gd(i,e){return 2*(1-i)*i*e}function Hd(i,e){return i*i*e}function Ds(i,e,t,n){return zd(i,e)+Gd(i,t)+Hd(i,n)}function Vd(i,e){let t=1-i;return t*t*t*e}function Wd(i,e){let t=1-i;return 3*t*t*i*e}function Xd(i,e){return 3*(1-i)*i*i*e}function Yd(i,e){return i*i*i*e}function Ns(i,e,t,n,r){return Vd(i,e)+Wd(i,t)+Xd(i,n)+Yd(i,r)}var $s=class extends Gn{constructor(e=new ye,t=new ye,n=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ns(e,r.x,s.x,a.x,o.x),Ns(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends Gn{constructor(e=new O,t=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ns(e,r.x,s.x,a.x,o.x),Ns(e,r.y,s.y,a.y,o.y),Ns(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},js=class extends Gn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Gn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Gn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ds(e,r.x,s.x,a.x),Ds(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends Gn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ds(e,r.x,s.x,a.x),Ds(e,r.y,s.y,a.y),Ds(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return n.set(su(o,c.x,l.x,h.x,p.x),su(o,c.y,l.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:Mo,CubicBezierCurve:$s,CubicBezierCurve3:So,EllipseCurve:ts,LineCurve:js,LineCurve3:bo,QuadraticBezierCurve:Qs,QuadraticBezierCurve3:Eo,SplineCurve:ea}),To=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Mc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ki=class extends To{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new js(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Qs(this.currentPoint.clone(),new ye(e,t),new ye(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new $s(this.currentPoint.clone(),new ye(e,t),new ye(n,r),new ye(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new ts(e,t,n,r,s,a,o,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gi=class extends Ki{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ki().fromJSON(r))}return this}};function qd(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=rf(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=jd(i,e,s,t)),i.length>80*t){o=i[0],c=i[1];let h=o,p=c;for(let d=t;d<r;d+=t){let g=i[d],_=i[d+1];g<o&&(o=g),_<c&&(c=_),g>h&&(h=g),_>p&&(p=_)}l=Math.max(h-o,p-c),l=l!==0?32767/l:0}return ta(s,a,t,o,c,l,0),a}function rf(i,e,t,n,r){let s;if(r===cp(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=au(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=au(a/n|0,i[a],i[a+1],s);return s&&ns(s,s.next)&&(ia(s),s=s.next),s}function dr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ns(t,t.next)||Yt(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,r,s,a){if(!i)return;!a&&s&&ip(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Kd(i,n,r,s):Zd(i)){e.push(c.i,i.i,l.i),ia(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Jd(dr(i),e),ta(i,e,t,n,r,s,2)):a===2&&$d(i,e,t,n,r,s):ta(dr(i),e,t,n,r,s,1);break}}}function Zd(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,s,a),p=Math.min(o,c,l),d=Math.max(r,s,a),g=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=p&&_.y<=g&&Ps(r,o,s,c,a,l,_.x,_.y)&&Yt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Kd(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Yt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,p=s.y,d=a.y,g=Math.min(o,c,l),_=Math.min(h,p,d),x=Math.max(o,c,l),u=Math.max(h,p,d),f=Sc(g,_,e,t,n),m=Sc(x,u,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=f&&v&&v.z<=m;){if(M.x>=g&&M.x<=x&&M.y>=_&&M.y<=u&&M!==r&&M!==a&&Ps(o,h,c,p,l,d,M.x,M.y)&&Yt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=g&&v.x<=x&&v.y>=_&&v.y<=u&&v!==r&&v!==a&&Ps(o,h,c,p,l,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=f;){if(M.x>=g&&M.x<=x&&M.y>=_&&M.y<=u&&M!==r&&M!==a&&Ps(o,h,c,p,l,d,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=m;){if(v.x>=g&&v.x<=x&&v.y>=_&&v.y<=u&&v!==r&&v!==a&&Ps(o,h,c,p,l,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Jd(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ns(n,r)&&af(n,t,t.next,r)&&na(n,r)&&na(r,n)&&(e.push(n.i,t.i,r.i),ia(t),ia(t.next),t=i=r),t=t.next}while(t!==i);return dr(t)}function $d(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ap(a,o)){let c=of(a,o);a=dr(a,a.next),c=dr(c,c.next),ta(a,e,t,n,r,s,0),ta(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=rf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(sp(l))}r.sort(Qd);for(let s=0;s<r.length;s++)t=ep(r[s],t);return t}function Qd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function ep(i,e){let t=tp(i,e);if(!t)return e;let n=of(t,i);return dr(n,n.next),dr(t,t.next)}function tp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(ns(i,t))return t;do{if(ns(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>s&&(s=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&sf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let p=Math.abs(r-t.y)/(n-t.x);na(t,i)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&np(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function np(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function ip(i,e,t,n){let r=i;do r.z===0&&(r.z=Sc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,rp(r)}function rp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Sc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sf(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ps(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&sf(i,e,t,n,r,s,a,o)}function ap(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!op(i,e)&&(na(i,e)&&na(e,i)&&lp(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||ns(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ns(i,e){return i.x===e.x&&i.y===e.y}function af(i,e,t,n){let r=ja(Yt(i,e,t)),s=ja(Yt(i,e,n)),a=ja(Yt(t,n,i)),o=ja(Yt(t,n,e));return!!(r!==s&&a!==o||r===0&&$a(i,t,e)||s===0&&$a(i,n,e)||a===0&&$a(t,i,n)||o===0&&$a(t,e,n))}function $a(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ja(i){return i>0?1:i<0?-1:0}function op(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&af(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function lp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function of(i,e){let t=bc(i.i,i.x,i.y),n=bc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function au(i,e,t,n){let r=bc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cp(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Ec=class{static triangulate(e,t,n=2){return qd(e,t,n)}},hr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];ou(e),lu(n,e);let a=e.length;t.forEach(ou);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,lu(n,t[c]);let o=Ec.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function ou(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ji=class i extends jt{constructor(e=new gi([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:g-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:hp,M,v=!1,b,A,y,T;if(f){M=f.getSpacedPoints(h),v=!0,d=!1;let ce=f.isCatmullRomCurve3?f.closed:!1;b=f.computeFrenetFrames(h,ce),A=new O,y=new O,T=new O}d||(u=0,g=0,_=0,x=0);let D=o.extractPoints(l),w=D.shape,P=D.holes;if(!hr.isClockWise(w)){w=w.reverse();for(let ce=0,Te=P.length;ce<Te;ce++){let me=P[ce];hr.isClockWise(me)&&(P[ce]=me.reverse())}}function X(ce){let me=10000000000000001e-36,Ae=ce[0];for(let ue=1;ue<=ce.length;ue++){let $e=ue%ce.length,ke=ce[$e],J=ke.x-Ae.x,k=ke.y-Ae.y,oe=J*J+k*k,C=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ae.x),Math.abs(Ae.y)),Ze=me*C*C;if(oe<=Ze){ce.splice($e,1),ue--;continue}Ae=ke}}X(w),P.forEach(X);let I=P.length,z=w;for(let ce=0;ce<I;ce++){let Te=P[ce];w=w.concat(Te)}function H(ce,Te,me){return Te||pt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Te,me)}let V=w.length;function te(ce,Te,me){let Ae,ue,$e,ke=ce.x-Te.x,J=ce.y-Te.y,k=me.x-ce.x,oe=me.y-ce.y,C=ke*ke+J*J,Ze=ke*oe-J*k;if(Math.abs(Ze)>Number.EPSILON){let ve=Math.sqrt(C),rt=Math.sqrt(k*k+oe*oe),le=Te.x-J/ve,Ye=Te.y+ke/ve,Ue=me.x-oe/rt,Ke=me.y+k/rt,R=((Ue-le)*oe-(Ke-Ye)*k)/(ke*oe-J*k);Ae=le+ke*R-ce.x,ue=Ye+J*R-ce.y;let S=Ae*Ae+ue*ue;if(S<=2)return new ye(Ae,ue);$e=Math.sqrt(S/2)}else{let ve=!1;ke>Number.EPSILON?k>Number.EPSILON&&(ve=!0):ke<-Number.EPSILON?k<-Number.EPSILON&&(ve=!0):Math.sign(J)===Math.sign(oe)&&(ve=!0),ve?(Ae=-J,ue=ke,$e=Math.sqrt(C)):(Ae=ke,ue=J,$e=Math.sqrt(C/2))}return new ye(Ae/$e,ue/$e)}let W=[];for(let ce=0,Te=z.length,me=Te-1,Ae=ce+1;ce<Te;ce++,me++,Ae++)me===Te&&(me=0),Ae===Te&&(Ae=0),W[ce]=te(z[ce],z[me],z[Ae]);let Q=[],ae,Le=W.concat();for(let ce=0,Te=I;ce<Te;ce++){let me=P[ce];ae=[];for(let Ae=0,ue=me.length,$e=ue-1,ke=Ae+1;Ae<ue;Ae++,$e++,ke++)$e===ue&&($e=0),ke===ue&&(ke=0),ae[Ae]=te(me[Ae],me[$e],me[ke]);Q.push(ae),Le=Le.concat(ae)}let Ce;if(u===0)Ce=hr.triangulateShape(z,P);else{let ce=[],Te=[];for(let me=0;me<u;me++){let Ae=me/u,ue=g*Math.cos(Ae*Math.PI/2),$e=_*Math.sin(Ae*Math.PI/2)+x;for(let ke=0,J=z.length;ke<J;ke++){let k=H(z[ke],W[ke],$e);Xe(k.x,k.y,-ue),Ae===0&&ce.push(k)}for(let ke=0,J=I;ke<J;ke++){let k=P[ke];ae=Q[ke];let oe=[];for(let C=0,Ze=k.length;C<Ze;C++){let ve=H(k[C],ae[C],$e);Xe(ve.x,ve.y,-ue),Ae===0&&oe.push(ve)}Ae===0&&Te.push(oe)}}Ce=hr.triangulateShape(ce,Te)}let ee=Ce.length,Ee=_+x;for(let ce=0;ce<V;ce++){let Te=d?H(w[ce],Le[ce],Ee):w[ce];v?(y.copy(b.normals[0]).multiplyScalar(Te.x),A.copy(b.binormals[0]).multiplyScalar(Te.y),T.copy(M[0]).add(y).add(A),Xe(T.x,T.y,T.z)):Xe(Te.x,Te.y,0)}for(let ce=1;ce<=h;ce++)for(let Te=0;Te<V;Te++){let me=d?H(w[Te],Le[Te],Ee):w[Te];v?(y.copy(b.normals[ce]).multiplyScalar(me.x),A.copy(b.binormals[ce]).multiplyScalar(me.y),T.copy(M[ce]).add(y).add(A),Xe(T.x,T.y,T.z)):Xe(me.x,me.y,p/h*ce)}for(let ce=u-1;ce>=0;ce--){let Te=ce/u,me=g*Math.cos(Te*Math.PI/2),Ae=_*Math.sin(Te*Math.PI/2)+x;for(let ue=0,$e=z.length;ue<$e;ue++){let ke=H(z[ue],W[ue],Ae);Xe(ke.x,ke.y,p+me)}for(let ue=0,$e=P.length;ue<$e;ue++){let ke=P[ue];ae=Q[ue];for(let J=0,k=ke.length;J<k;J++){let oe=H(ke[J],ae[J],Ae);v?Xe(oe.x,oe.y+M[h-1].y,M[h-1].x+me):Xe(oe.x,oe.y,p+me)}}}Fe(),je();function Fe(){let ce=r.length/3;if(d){let Te=0,me=V*Te;for(let Ae=0;Ae<ee;Ae++){let ue=Ce[Ae];At(ue[2]+me,ue[1]+me,ue[0]+me)}Te=h+u*2,me=V*Te;for(let Ae=0;Ae<ee;Ae++){let ue=Ce[Ae];At(ue[0]+me,ue[1]+me,ue[2]+me)}}else{for(let Te=0;Te<ee;Te++){let me=Ce[Te];At(me[2],me[1],me[0])}for(let Te=0;Te<ee;Te++){let me=Ce[Te];At(me[0]+V*h,me[1]+V*h,me[2]+V*h)}}n.addGroup(ce,r.length/3-ce,0)}function je(){let ce=r.length/3,Te=0;De(z,Te),Te+=z.length;for(let me=0,Ae=P.length;me<Ae;me++){let ue=P[me];De(ue,Te),Te+=ue.length}n.addGroup(ce,r.length/3-ce,1)}function De(ce,Te){let me=ce.length;for(;--me>=0;){let Ae=me,ue=me-1;ue<0&&(ue=ce.length-1);for(let $e=0,ke=h+u*2;$e<ke;$e++){let J=V*$e,k=V*($e+1),oe=Te+Ae+J,C=Te+ue+J,Ze=Te+ue+k,ve=Te+Ae+k;qe(oe,C,Ze,ve)}}}function Xe(ce,Te,me){c.push(ce),c.push(Te),c.push(me)}function At(ce,Te,me){nt(ce),nt(Te),nt(me);let Ae=r.length/3,ue=m.generateTopUV(n,r,Ae-3,Ae-2,Ae-1);ft(ue[0]),ft(ue[1]),ft(ue[2])}function qe(ce,Te,me,Ae){nt(ce),nt(Te),nt(Ae),nt(Te),nt(me),nt(Ae);let ue=r.length/3,$e=m.generateSideWallUV(n,r,ue-6,ue-3,ue-2,ue-1);ft($e[0]),ft($e[1]),ft($e[3]),ft($e[1]),ft($e[2]),ft($e[3])}function nt(ce){r.push(c[ce*3+0]),r.push(c[ce*3+1]),r.push(c[ce*3+2])}function ft(ce){s.push(ce.x),s.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return up(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Mc[r.type]().fromJSON(r)),new i(n,e.options)}},hp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new ye(s,a),new ye(o,c),new ye(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],p=e[n*3+2],d=e[r*3],g=e[r*3+1],_=e[r*3+2],x=e[s*3],u=e[s*3+1],f=e[s*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ye(a,1-c),new ye(l,1-p),new ye(d,1-_),new ye(x,1-f)]:[new ye(o,1-c),new ye(h,1-p),new ye(g,1-_),new ye(u,1-f)]}};function up(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $i=class i extends es{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ra=class i extends jt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Tt(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],h=1/t,p=new O,d=new ye,g=new O,_=new O,x=new O,u=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:u=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,g.x=f*1,g.y=-u,g.z=f*0,x.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:u=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,g.x=f*1,g.y=-u,g.z=f*0,_.copy(g),g.x+=x.x,g.y+=x.y,g.z+=x.z,g.normalize(),c.push(g.x,g.y,g.z),x.copy(_)}for(let m=0;m<=t;m++){let M=n+m*h*r,v=Math.sin(M),b=Math.cos(M);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*v,p.y=e[A].y,p.z=e[A].x*b,a.push(p.x,p.y,p.z),d.x=m/t,d.y=A/(e.length-1),o.push(d.x,d.y);let y=c[3*A+0]*v,T=c[3*A+1],D=c[3*A+0]*b;l.push(y,T,D)}}for(let m=0;m<t;m++)for(let M=0;M<e.length-1;M++){let v=M+m*e.length,b=v,A=v+e.length,y=v+e.length+1,T=v+1;s.push(b,A,T),s.push(y,T,A)}this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},is=class i extends es{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ti=class i extends jt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,p=e/o,d=t/c,g=[],_=[],x=[],u=[];for(let f=0;f<h;f++){let m=f*d-a;for(let M=0;M<l;M++){let v=M*p-s;_.push(v,-m,0),x.push(0,0,1),u.push(M/o),u.push(1-f/c)}}for(let f=0;f<c;f++)for(let m=0;m<o;m++){let M=m+l*f,v=m+l*(f+1),b=m+1+l*(f+1),A=m+1+l*f;g.push(M,v,A),g.push(v,b,A)}this.setIndex(g),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qt=class i extends jt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],p=new O,d=new O,g=[],_=[],x=[],u=[];for(let f=0;f<=n;f++){let m=[],M=f/n,v=a+M*o,b=e*Math.cos(v),A=Math.sqrt(e*e-b*b),y=0;f===0&&a===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let D=T/t,w=r+D*s;p.x=-A*Math.cos(w),p.y=b,p.z=A*Math.sin(w),_.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),u.push(D+y,1-M),m.push(l++)}h.push(m)}for(let f=0;f<n;f++)for(let m=0;m<t;m++){let M=h[f][m+1],v=h[f][m],b=h[f+1][m],A=h[f+1][m+1];(f!==0||a>0)&&g.push(M,v,A),(f!==n-1||c<Math.PI)&&g.push(v,b,A)}this.setIndex(g),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ni=class i extends jt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],h=[],p=[],d=new O,g=new O,_=new O;for(let x=0;x<=n;x++){let u=a+x/n*o;for(let f=0;f<=r;f++){let m=f/r*s;g.x=(e+t*Math.cos(u))*Math.cos(m),g.y=(e+t*Math.cos(u))*Math.sin(m),g.z=t*Math.sin(u),l.push(g.x,g.y,g.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),_.subVectors(g,d).normalize(),h.push(_.x,_.y,_.z),p.push(f/r),p.push(x/n)}}for(let x=1;x<=n;x++)for(let u=1;u<=r;u++){let f=(r+1)*x+u-1,m=(r+1)*(x-1)+u-1,M=(r+1)*(x-1)+u,v=(r+1)*x+u;c.push(f,m,v),c.push(m,M,v)}this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(cu(r))r.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(cu(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=vr(i[t]);for(let r in n)e[r]=n[r]}return e}function cu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var lf={clone:vr,merge:wn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[n].value=new O().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new _t().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xi=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sn=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wo=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Co=class extends ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vc:s=e,o=2*t-n;break;case yc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vc:a=e,c=2*n-t;break;case yc:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,g=this._weightNext,_=(n-t)/(r-t),x=_*_,u=x*_,f=-d*u+2*d*x-d*_,m=(1+d)*u+(-1.5-2*d)*x+(-.5+d)*_+1,M=(-1-g)*u+(1.5+g)*x+.5*_,v=g*u-g*x;for(let b=0;b!==o;++b)s[b]=f*a[h+b]+m*a[l+b]+M*a[c+b]+v*a[p+b];return s}},Io=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),p=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*p+a[c+d]*h;return s}},Po=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Lo=class extends ji{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(n-t)/(r-t),x=1-_;for(let u=0;u!==o;++u)s[u]=a[l+u]*x+a[c+u]*_;return s}let d=o*2,g=e-1;for(let _=0;_!==o;++_){let x=a[l+_],u=a[c+_],f=g*d+_*2,m=p[f],M=p[f+1],v=e*d+_*2,b=h[v],A=h[v+1],y=gp(n,t,m,b,r);s[_]=cf(y,x,M,A,u)}return s}};function cf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function mp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function gp(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=cf(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let c=mp(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Qa(e.settings)&&(n.settings={inTangents:kr(e.settings.inTangents,Array),outTangents:kr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break;case _c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Qa(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Qa(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){pt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){pt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&vd(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){pt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===no,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let p=o*n,d=p-n,g=p+n;for(let _=0;_!==n;++_){let x=t[p+_];if(x!==t[d+_]||x!==t[g+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let g=0;g!==n;++g)t[d+g]=t[p+g]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Qa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=fo;var Qi=class extends Hn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Us;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};Do.prototype.ValueTypeName="color";var No=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};No.prototype.ValueTypeName="number";var Uo=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Yn.slerpFlat(s,0,a,l-o,a,l,c);return s}},sa=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Hn{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Us;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};Fo.prototype.ValueTypeName="vector";var Oo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=l.length;p<d;p+=2){let g=l[p],_=l[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Oo,Bo=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ss=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gc=new Ut,fu=new O,du=new O,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eo=new O,to=new Yn,ci=new O,oa=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eo,to,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(eo,to,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eo,to,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new O,pu=new ye,mu=new ye,_n=class extends oa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Tc=class extends aa{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},la=class extends rs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Tc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ca=class extends oa{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ac=class extends aa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zr=-90,Gr=1,os=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _n(zr,Gr,e,t);r.layers=this.layers,this.add(r);let s=new _n(zr,Gr,e,t);s.layers=this.layers,this.add(s);let a=new _n(zr,Gr,e,t);a.layers=this.layers,this.add(a);let o=new _n(zr,Gr,e,t);o.layers=this.layers,this.add(o);let c=new _n(zr,Gr,e,t);c.layers=this.layers,this.add(c);let l=new _n(zr,Gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ko=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var th="\\[\\]\\.:\\/",_p=new RegExp("["+th+"]","g"),nh="[^"+th+"]",xp="[^"+th.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",nh),yp=/(WCOD+)?/.source.replace("WCOD",xp),Mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),Sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),bp=new RegExp("^"+vp+yp+Mp+Sp+"$"),Ep=["material","materials","bones","map"],wc=class{constructor(e,t,n){let r=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_p,"")}static parseTrackName(e){let t=bp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ep.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=wc;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wx=new Float32Array(1);var lh=class lh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};lh.prototype.isMatrix2=!0;var Rc=lh;function ih(i,e,t,n){let r=Tp(n);switch(t){case Yc:return i*e;case Zo:return i*e/r.components*r.byteLength;case Ko:return i*e/r.components*r.byteLength;case nr:return i*e*2/r.components*r.byteLength;case Jo:return i*e*2/r.components*r.byteLength;case qc:return i*e*3/r.components*r.byteLength;case si:return i*e*4/r.components*r.byteLength;case $o:return i*e*4/r.components*r.byteLength;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case tl:return Math.max(i,16)*Math.max(e,8)/4;case jo:case el:return Math.max(i,8)*Math.max(e,8)/2;case nl:case il:case sl:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rl:case ga:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sl:case bl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _a:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tp(i){switch(i){case Nn:case Hc:return{byteLength:1,components:1};case us:case Vc:case ri:return{byteLength:2,components:1};case Yo:case qo:return{byteLength:2,components:4};case ii:case Xo:case Zn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lf(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Pp(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,p=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,h);else{p.sort((g,_)=>g.start-_.start);let d=0;for(let g=1;g<p.length;g++){let _=p[d],x=p[g];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,p[d]=x)}p.length=d+1;for(let g=0,_=p.length;g<_;g++){let x=p[g];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Cm=`uniform sampler2D dfgLUT;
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
}`,Im=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform float backgroundBlurriness;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,rg=`#define TOON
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
}`,sg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:kp,batching_pars_vertex:zp,batching_vertex:Gp,begin_vertex:Hp,beginnormal_vertex:Vp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:Jp,color_fragment:$p,color_pars_fragment:jp,color_pars_vertex:Qp,color_vertex:em,common:tm,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:rm,emissivemap_fragment:sm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:bm,envmap_vertex:dm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:_m,gradientmap_pars_fragment:xm,lightmap_pars_fragment:vm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:Sm,lights_toon_fragment:Em,lights_toon_pars_fragment:Tm,lights_phong_fragment:Am,lights_phong_pars_fragment:wm,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Im,lights_fragment_maps:Pm,lights_fragment_end:Lm,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:km,map_particle_fragment:zm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:Ym,morphtarget_pars_vertex:qm,morphtarget_vertex:Zm,normal_fragment_begin:Km,normal_fragment_maps:Jm,normal_pars_fragment:$m,normal_pars_vertex:jm,normal_vertex:Qm,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:r0,opaque_fragment:s0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:_0,skinning_pars_vertex:x0,skinning_vertex:v0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:E0,transmission_fragment:T0,transmission_pars_fragment:A0,uv_pars_fragment:w0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:I0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:N0,cube_vert:U0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distance_vert:k0,distance_frag:z0,equirect_vert:G0,equirect_frag:H0,linedashed_vert:V0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:Y0,meshlambert_vert:q0,meshlambert_frag:Z0,meshmatcap_vert:K0,meshmatcap_frag:J0,meshnormal_vert:$0,meshnormal_frag:j0,meshphong_vert:Q0,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:rg,points_vert:sg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Be={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Si={basic:{uniforms:wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:wn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:wn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new mt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:wn([Be.points,Be.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:wn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:wn([Be.common,Be.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:wn([Be.sprite,Be.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:wn([Be.common,Be.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:wn([Be.lights,Be.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Si.physical={uniforms:wn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Cl={r:0,b:0,g:0},ug=new Ut,Df=new _t;Df.set(-1,0,0,0,1,0,0,0,1);function fg(i,e,t,n,r,s){let a=new mt(0),o=r===!0?0:1,c,l,h=null,p=0,d=null;function g(m){let M=m.isScene===!0?m.background:null;if(M&&M.isTexture){let v=m.backgroundBlurriness>0;M=e.get(M,v)}return M}function _(m){let M=!1,v=g(m);v===null?u(a,o):v&&v.isColor&&(u(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(m,M){let v=g(M);v&&v.isCubeTexture?(l===void 0&&(l=new wt(new un(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:vr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Df),l.material.toneMapped=Rt.getTransfer(v.colorSpace)!==Bt,(h!==v||p!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,d=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new wt(new ti(2,2),new _i({name:"BackgroundMaterial",uniforms:vr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(v.colorSpace)!==Bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,p=v.version,d=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function u(m,M){m.getRGB(Cl,eh(i)),t.buffers.color.setClear(Cl.r,Cl.g,Cl.b,M,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,M=1){a.set(m),o=M,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,u(a,o)},render:_,addToRenderList:x,dispose:f}}function dg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(P,U,X,I,z){let H=!1,V=p(P,I,X,U);s!==V&&(s=V,l(s.object)),H=g(P,I,X,z),H&&_(P,I,X,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(P,U,X,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function p(P,U,X,I){let z=I.wireframe===!0,H=n[U.id];H===void 0&&(H={},n[U.id]=H);let V=P.isInstancedMesh===!0?P.id:0,te=H[V];te===void 0&&(te={},H[V]=te);let W=te[X.id];W===void 0&&(W={},te[X.id]=W);let Q=W[z];return Q===void 0&&(Q=d(c()),W[z]=Q),Q}function d(P){let U=[],X=[],I=[];for(let z=0;z<t;z++)U[z]=0,X[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:I,object:P,attributes:{},index:null}}function g(P,U,X,I){let z=s.attributes,H=U.attributes,V=0,te=X.getAttributes();for(let W in te)if(te[W].location>=0){let ae=z[W],Le=H[W];if(Le===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Le=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Le=P.instanceColor)),ae===void 0||ae.attribute!==Le||Le&&ae.data!==Le.data)return!0;V++}return s.attributesNum!==V||s.index!==I}function _(P,U,X,I){let z={},H=U.attributes,V=0,te=X.getAttributes();for(let W in te)if(te[W].location>=0){let ae=H[W];ae===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor));let Le={};Le.attribute=ae,ae&&ae.data&&(Le.data=ae.data),z[W]=Le,V++}s.attributes=z,s.attributesNum=V,s.index=I}function x(){let P=s.newAttributes;for(let U=0,X=P.length;U<X;U++)P[U]=0}function u(P){f(P,0)}function f(P,U){let X=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;X[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),z[P]!==U&&(i.vertexAttribDivisor(P,U),z[P]=U)}function m(){let P=s.newAttributes,U=s.enabledAttributes;for(let X=0,I=U.length;X<I;X++)U[X]!==P[X]&&(i.disableVertexAttribArray(X),U[X]=0)}function M(P,U,X,I,z,H,V){V===!0?i.vertexAttribIPointer(P,U,X,z,H):i.vertexAttribPointer(P,U,X,I,z,H)}function v(P,U,X,I){x();let z=I.attributes,H=X.getAttributes(),V=U.defaultAttributeValues;for(let te in H){let W=H[te];if(W.location>=0){let Q=z[te];if(Q===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let ae=Q.normalized,Le=Q.itemSize,Ce=e.get(Q);if(Ce===void 0)continue;let ee=Ce.buffer,Ee=Ce.type,Fe=Ce.bytesPerElement,je=Ee===i.INT||Ee===i.UNSIGNED_INT||Q.gpuType===Xo;if(Q.isInterleavedBufferAttribute){let De=Q.data,Xe=De.isInterleavedBuffer===!0?De.stride:De.itemSize,At=Q.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let qe=0;qe<W.locationSize;qe++)f(W.location+qe,De.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let qe=0;qe<W.locationSize;qe++)u(W.location+qe);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let qe=0;qe<W.locationSize;qe++)M(W.location+qe,Le/W.locationSize,Ee,ae,Xe*Fe,(At+Le/W.locationSize*qe)*Fe,je)}else{if(Q.isInstancedBufferAttribute){for(let De=0;De<W.locationSize;De++)f(W.location+De,Q.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let De=0;De<W.locationSize;De++)u(W.location+De);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let De=0;De<W.locationSize;De++)M(W.location+De,Le/W.locationSize,Ee,ae,Le*Fe,Le/W.locationSize*De*Fe,je)}}else if(V!==void 0){let ae=V[te];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(W.location,ae);break;case 3:i.vertexAttrib3fv(W.location,ae);break;case 4:i.vertexAttrib4fv(W.location,ae);break;default:i.vertexAttrib1fv(W.location,ae)}}}}m()}function b(){D();for(let P in n){let U=n[P];for(let X in U){let I=U[X];for(let z in I){let H=I[z];for(let V in H)h(H[V].object),delete H[V];delete I[z]}}delete n[P]}}function A(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let X in U){let I=U[X];for(let z in I){let H=I[z];for(let V in H)h(H[V].object),delete H[V];delete I[z]}}delete n[P.id]}function y(P){for(let U in n){let X=n[U];for(let I in X){let z=X[I];if(z[P.id]===void 0)continue;let H=z[P.id];for(let V in H)h(H[V].object),delete H[V];delete z[P.id]}}}function T(P){for(let U in n){let X=n[U],I=P.isInstancedMesh===!0?P.id:0,z=X[I];if(z!==void 0){for(let H in z){let V=z[H];for(let te in V)h(V[te].object),delete V[te];delete z[H]}delete X[I],Object.keys(X).length===0&&delete n[U]}}}function D(){w(),a=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:u,disableUnusedAttributes:m}}function pg(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let g=0;g<h;g++)d+=l[g];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function mg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==si&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Nn&&y!==Zn&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ut("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:m,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:A}}function gg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ei,o=new _t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let g=p.length!==0||d||n!==0||r;return r=d,n=p.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,g){let _=p.clippingPlanes,x=p.clipIntersection,u=p.clipShadows,f=i.get(p);if(!r||_===null||_.length===0||s&&!u)s?h(null):l();else{let m=s?0:n,M=m*4,v=f.clippingState||null;c.value=v,v=h(_,d,M,g);for(let b=0;b!==M;++b)v[b]=t[b];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,g,_){let x=p!==null?p.length:0,u=null;if(x!==0){if(u=c.value,_!==!0||u===null){let f=g+x*4,m=d.matrixWorldInverse;o.getNormalMatrix(m),(u===null||u.length<f)&&(u=new Float32Array(f));for(let M=0,v=g;M!==x;++M,v+=4)a.copy(p[M]).applyMatrix4(m,o),a.normal.toArray(u,v),u[v+3]=a.constant}c.value=u,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,u}}var Ma=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new qs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new un(5,5,5),s=new _i({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:mr});s.uniforms.tEquirect.value=t;let a=new wt(r,s),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Cn),new os(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},uf=256,_g=3,xg=20,Nf=256,Uf=16,vg=3,yg=new O,Mg=new mt,ds=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new os(1,10,null),this._boxMesh=new wt(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=yg}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Mg));let u=new os(n,r,h);return u.position.copy(o),u.update(c,e),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=_,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,ju(e))}_fromTexture(e,t){e.mapping===_r||e.mapping===hs?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ff(e,!1,!1),n=Math.log2(e)-_g;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_r||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=bg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-vg)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function ff(i,e,t){return new Ma(i,{minFilter:Oi,generateMipmaps:e,type:ri,colorSpace:Fs,depthBuffer:t})}function Sa(i,e,t){return new _i({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:yn,blending:mr,depthTest:!1,depthWrite:!1})}function Sg(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function bg(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function Eg(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xg}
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
	`)}function df(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,g=!1){return d==null?null:g?a(d):s(d)}function s(d){if(d&&d.isTexture){let g=d.mapping;if(g===Ho||g===Vo)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new Ma(_.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,_=g===Ho||g===Vo,x=g===_r||g===hs;if(_||x){let u=t.get(d),f=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new ds(i)),u=_?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),u.texture;if(u!==void 0)return u.texture;{let m=d.image;return _&&m&&m.height>0||x&&m&&c(m)?(n===null&&(n=new ds(i)),u=_?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function o(d,g){return g===Ho?d.mapping=_r:g===Vo&&(d.mapping=hs),d}function c(d){let g=0,_=6;for(let x=0;x<_;x++)d[x]!==void 0&&g++;return g===_}function l(d){let g=d.target;g.removeEventListener("dispose",l);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function Ag(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ls("WebGLRenderer: "+n+" extension not supported."),r}}}function wg(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let u in _.attributes)e.remove(_.attributes[u]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);let x=s.get(_);x&&(e.remove(x),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(_){let x=_.attributes;for(let u in x)e.update(x[u],i.ARRAY_BUFFER)}function p(_){let x=_.index,u=_.attributes.position,f=0;if(u===void 0)return;let m=x!==null?x.array.length:u.array.length/3-1,M=u.count>=65535?Vs:Hs,v=new M(Math.ceil(m/3)*6,1),b=v.array;if(x!==null){let y=x.array;f=x.version;for(let T=0,D=0;T<m;T+=3){let w=y[T+0],P=y[T+1],U=y[T+2];b[D++]=w,b[D++]=P,b[D++]=P,b[D++]=U,b[D++]=U,b[D++]=w}}else{f=u.version;for(let y=0,T=0;y<m;y+=3){let D=y+0,w=y+1,P=y+2;b[T++]=D,b[T++]=w,b[T++]=w,b[T++]=P,b[T++]=P,b[T++]=D}}v.version=f;let A=s.get(_);A&&e.remove(A),s.set(_,v)}function d(_){let x=s.get(_);if(x){let u=_.index;u!==null&&x.version<u.version&&p(_)}else p(_);return s.get(_)}function g(){for(let _ in r){let x=r[_].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:g}}function Rg(i,e,t){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,d){i.drawElements(n,d,s,p*a),t.update(d,n,1)}function l(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,p*a,g),t.update(d,n,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,g);let x=0;for(let u=0;u<g;u++)x+=d[u];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Cg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ig(i,e,t){let n=new WeakMap,r=new Xt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let D=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],M=0;g===!0&&(M=1),_===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*b*4*p),y=new zs(A,v,b,p);y.type=Zn,y.needsUpdate=!0;let T=M*4;for(let w=0;w<p;w++){let P=u[w],U=f[w],X=m[w],I=v*b*4*w;for(let z=0;z<P.count;z++){let H=z*T;g===!0&&(r.fromBufferAttribute(P,z),A[I+H+0]=r.x,A[I+H+1]=r.y,A[I+H+2]=r.z,A[I+H+3]=0),_===!0&&(r.fromBufferAttribute(U,z),A[I+H+4]=r.x,A[I+H+5]=r.y,A[I+H+6]=r.z,A[I+H+7]=0),x===!0&&(r.fromBufferAttribute(X,z),A[I+H+8]=r.x,A[I+H+9]=r.y,A[I+H+10]=r.z,A[I+H+11]=X.itemSize===4?r.w:1)}}d={count:p,texture:y,size:new ye(v,b)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let x=0;x<l.length;x++)g+=l[x];let _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Pg(i,e,t,n,r){let s=new WeakMap;function a(l){let h=r.render.frame,p=l.geometry,d=e.get(l,p);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return d}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Lg={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function Dg(i,e,t,n,r,s){let a=new zn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new jt;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let p=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new wt(h,p),g=new ca(-1,1,1,-1,0,1),_=null,x=null,u=!1,f,m=null,M=[],v=!1;this.setSize=function(b,A){a.setSize(b,A),o!==null&&o.setSize(b,A),c!==null&&c.setSize(b,A);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(b,A)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let A=a.width,y=a.height;M.length>0&&o===null&&(o=new zn(A,y,{type:ri,depthBuffer:!1,stencilBuffer:!1}),c=new zn(A,y,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&M.some(D=>D.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Ui(A,y),s===!0&&(l.format=Bi,l.type=xr)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let D=0;D<M.length;D++){let w=M[D];w.setSize&&w.setSize(A,y),T&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(b,A){if(u||b.toneMapping===yi&&M.length===0)return!1;if(m=A,A!==null){let y=A.width,T=A.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return v===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return v},this.end=function(b,A){b.toneMapping=f,u=!0;let y=a,T=o;for(let D=0;D<M.length;D++){let w=M[D];w.enabled!==!1&&(w.render(b,T,y,A),w.needsSwap!==!1&&(y=T,T=T===o?c:o))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,p.defines={},Rt.getTransfer(_)===Bt&&(p.defines.SRGB_TRANSFER="");let D=Lg[x];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(m),b.render(d,g),m=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Ff=new In,Of=new Ui(1,1),Bf=new Zs(1),kf=new zs,zf=new _o,Gf=new qs,mf=[],gf=[],_f=new Float32Array(16),xf=new Float32Array(9),vf=new Float32Array(4);function ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=mf[r];if(s===void 0&&(s=new Float32Array(r),mf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ll(i,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),on(t,n)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),on(t,n)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),on(t,n)}}function Gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Dl(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function Kg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Dl(Of):s=Ff,t.setTexture2D(e||s,r)}function Jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||zf,r)}function $g(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Dl(Bf):s=Gf,t.setTextureCube(e||s,r)}function jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||kf,r)}function Qg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return kg;case 35676:return zg;case 5124:case 35670:return Gg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return Yg;case 36295:return qg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return jg}}function e_(i,e){i.uniform1fv(this.addr,e)}function t_(i,e){let t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function n_(i,e){let t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function i_(i,e){let t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function r_(i,e){let t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s_(i,e){let t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function a_(i,e){let t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o_(i,e){i.uniform1iv(this.addr,e)}function l_(i,e){i.uniform2iv(this.addr,e)}function c_(i,e){i.uniform3iv(this.addr,e)}function h_(i,e){i.uniform4iv(this.addr,e)}function u_(i,e){i.uniform1uiv(this.addr,e)}function f_(i,e){i.uniform2uiv(this.addr,e)}function d_(i,e){i.uniform3uiv(this.addr,e)}function p_(i,e){i.uniform4uiv(this.addr,e)}function m_(i,e,t){let n=this.cache,r=e.length,s=Ll(t,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dl(Of):a=Ff;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function g_(i,e,t){let n=this.cache,r=e.length,s=Ll(t,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||zf,s[a])}function __(i,e,t){let n=this.cache,r=e.length,s=Ll(t,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Dl(Bf):a=Gf;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function x_(i,e,t){let n=this.cache,r=e.length,s=Ll(t,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||kf,s[a])}function v_(i){switch(i){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return r_;case 35675:return s_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}var uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qg(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v_(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function yf(i,e){i.seq.push(e),i.map[e.id]=e}function y_(i,e,t){let n=i.name,r=n.length;for(ch.lastIndex=0;;){let s=ch.exec(n),a=ch.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){yf(t,l===void 0?new uh(o,i,e):new fh(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new dh(o),yf(t,p)),t=p}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);y_(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var M_=37297,S_=0;function b_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Sf=new _t;function E_(i){Rt._getMatrix(Sf,Rt.workingColorSpace,i);let e=`mat3( ${Sf.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Os:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+b_(i.getShaderSource(e),o)}else return s}function T_(i,e){let t=E_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A_={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[ha]:"ACESFilmic",[kc]:"AgX",[zc]:"Neutral",[Bc]:"Custom"};function w_(i,e){let t=A_[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new O;function R_(){Rt.getLuminanceCoefficients(Il);let i=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function I_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ya(i){return i!==""}function Ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(L_,D_)}function D_(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(t)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(N_,U_)}function U_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var F_={[pr]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function O_(i){return F_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[hs]:"ENVMAP_MODE_REFRACTION"};function k_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":B_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z_={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function G_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":z_[i.combine]||"ENVMAP_BLENDING_NONE"}function H_(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=O_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k_(t),p=G_(t),d=C_(t),g=I_(s),_=r.createProgram(),x,u,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ya).join(`
`),x.length>0&&(x+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ya).join(`
`),u.length>0&&(u+=`
`)):(x=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),u=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==yi?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,T_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),a=ph(a),a=Ef(a,t),a=Tf(a,t),o=ph(o),o=Ef(o,t),o=Tf(o,t),a=Af(a),o=Af(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,u=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let m=f+x+a,M=f+u+o,v=Mf(r,r.VERTEX_SHADER,m),b=Mf(r,r.FRAGMENT_SHADER,M);r.attachShader(_,v),r.attachShader(_,b),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(w){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(_)||"",U=r.getShaderInfoLog(v)||"",X=r.getShaderInfoLog(b)||"",I=P.trim(),z=U.trim(),H=X.trim(),V=!0,te=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,v,b);else{let W=bf(r,v,"vertex"),Q=bf(r,b,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+W+`
`+Q)}else I!==""?ut("WebGLProgram: Program Info Log:",I):(z===""||H==="")&&(te=!1);te&&(w.diagnostics={runnable:V,programLog:I,vertexShader:{log:z,prefix:x},fragmentShader:{log:H,prefix:u}})}r.deleteShader(v),r.deleteShader(b),y=new fs(r,_),T=P_(r,_)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(_,M_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=b,this}var V_=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gh(e),t.set(e,n)),n}},gh=class{constructor(e){this.id=V_++,this.code=e,this.usedTimes=0}};function W_(i){return i===nr||i===ga||i===_a}function X_(i,e,t,n,r,s){let a=new Gs,o=new mh,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function _(y,T,D,w,P,U){let X=w.fog,I=P.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||z,H),te=d[y.type],W=n.precision;y.precision!==null&&(W=n.getMaxPrecision(y.precision),W!==y.precision&&ut("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ae=Q!==void 0?Q.length:0,Le=0;I.morphAttributes.position!==void 0&&(Le=1),I.morphAttributes.normal!==void 0&&(Le=2),I.morphAttributes.color!==void 0&&(Le=3);let Ce,ee,Ee,Fe;if(te){let Re=Si[te];Ce=Re.vertexShader,ee=Re.fragmentShader}else{Ce=y.vertexShader,ee=y.fragmentShader;let Re=o.getVertexShaderStage(y),St=o.getFragmentShaderStage(y);o.update(y,Re,St),Ee=Re.id,Fe=St.id}let je=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Xe=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,qe=!!y.map,nt=!!y.matcap,ft=!!V,ce=ft&&V.isPMREMTexture===!0,Te=!!y.aoMap,me=!!y.lightMap,Ae=!!y.bumpMap&&y.wireframe===!1,ue=!!y.normalMap,$e=!!y.displacementMap,ke=!!y.emissiveMap,J=!!y.metalnessMap,k=!!y.roughnessMap,oe=y.anisotropy>0,C=y.clearcoat>0,Ze=y.diffuseRoughness>0,ve=y.dispersion>0,rt=y.retroreflectivity>0,le=y.iridescence>0,Ye=y.sheen>0,Ue=y.transmission>0,Ke=oe&&!!y.anisotropyMap,R=C&&!!y.clearcoatMap,S=C&&!!y.clearcoatNormalMap,G=C&&!!y.clearcoatRoughnessMap,fe=Ze&&!!y.diffuseRoughnessMap,se=le&&!!y.iridescenceMap,ge=le&&!!y.iridescenceThicknessMap,Me=Ye&&!!y.sheenColorMap,Z=Ye&&!!y.sheenRoughnessMap,ie=!!y.specularMap,be=!!y.specularColorMap,L=!!y.specularIntensityMap,re=Ue&&!!y.transmissionMap,ne=Ue&&!!y.thicknessMap,Se=!!y.gradientMap,_e=!!y.alphaMap,he=y.alphaTest>0,we=!!y.alphaHash,Qe=!!y.extensions,de=yi;y.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(de=i.toneMapping);let et=ce?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ot={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:Ce,fragmentShader:ee,defines:y.defines,customVertexShaderID:Ee,customFragmentShaderID:Fe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&P.instanceColor!==null,instancingMorph:Xe&&P.morphTexture!==null,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:qe,matcap:nt,envMap:ft,envMapMode:ft&&V.mapping,envMapPMREM:ce,envMapMaxLod:ce?et.length-1:null,envMapSize:ce?et[0].width:null,aoMap:Te,lightMap:me,bumpMap:Ae,normalMap:ue,displacementMap:$e,emissiveMap:ke,normalMapObjectSpace:ue&&y.normalMapType===Gu,normalMapTangentSpace:ue&&y.normalMapType===xa,packedNormalMap:ue&&y.normalMapType===xa&&W_(y.normalMap.format),metalnessMap:J,roughnessMap:k,anisotropy:oe,anisotropyMap:Ke,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Ze,diffuseRoughnessMap:fe,dispersion:ve,retroreflection:rt,iridescence:le,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:Ye,sheenColorMap:Me,sheenRoughnessMap:Z,specularMap:ie,specularColorMap:be,specularIntensityMap:L,transmission:Ue,transmissionMap:re,thicknessMap:ne,gradientMap:Se,opaque:y.transparent===!1&&y.blending===cs&&y.alphaToCoverage===!1,alphaMap:_e,alphaTest:he,alphaHash:we,combine:y.combine,mapUv:qe&&g(y.map.channel),aoMapUv:Te&&g(y.aoMap.channel),lightMapUv:me&&g(y.lightMap.channel),bumpMapUv:Ae&&g(y.bumpMap.channel),normalMapUv:ue&&g(y.normalMap.channel),displacementMapUv:$e&&g(y.displacementMap.channel),emissiveMapUv:ke&&g(y.emissiveMap.channel),metalnessMapUv:J&&g(y.metalnessMap.channel),roughnessMapUv:k&&g(y.roughnessMap.channel),anisotropyMapUv:Ke&&g(y.anisotropyMap.channel),clearcoatMapUv:R&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:se&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(y.sheenRoughnessMap.channel),specularMapUv:ie&&g(y.specularMap.channel),specularColorMapUv:be&&g(y.specularColorMap.channel),specularIntensityMapUv:L&&g(y.specularIntensityMap.channel),transmissionMapUv:re&&g(y.transmissionMap.channel),thicknessMapUv:ne&&g(y.thicknessMap.channel),alphaMapUv:_e&&g(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||oe),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(qe||_e),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:De,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Le,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:qe&&y.map.isVideoTexture===!0&&Rt.getTransfer(y.map.colorSpace)===Bt,decodeVideoTextureEmissive:ke&&y.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(y.emissiveMap.colorSpace)===Bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vi,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)T.push(D),T.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(u(T,y),f(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function u(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function f(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function m(y){let T=d[y.type],D;if(T){let w=Si[T];D=lf.clone(w.uniforms)}else D=y.uniforms;return D}function M(y,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new H_(i,T,y,r),l.push(D),h.set(T,D)),D}function v(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){o.remove(y)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:m,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:l,dispose:A}}function Y_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,_,x,u,f){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:g,material:_,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:u,group:f},i[e]=m):(m.id=d.id,m.object=d,m.geometry=g,m.material=_,m.materialVariant=a(d),m.groupOrder=x,m.renderOrder=d.renderOrder,m.z=u,m.group=f),e++,m}function c(d,g,_,x,u,f,m){m.reversedDepth===!0&&(u=-u);let M=o(d,g,_,x,u,f);_.transmission>0?n.push(M):_.transparent===!0?r.push(M):t.push(M)}function l(d,g,_,x,u,f){let m=o(d,g,_,x,u,f);_.transmission>0?n.unshift(m):_.transparent===!0?r.unshift(m):t.unshift(m)}function h(d,g){t.length>1&&t.sort(d||q_),n.length>1&&n.sort(g||Rf),r.length>1&&r.sort(g||Rf)}function p(){for(let d=e,g=i.length;d<g;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:p,sort:h}}function Z_(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Cf,i.set(n,[a])):r>=s.length?(a=new Cf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function K_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new mt};break;case"SpotLight":t={position:new O,direction:new O,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function J_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $_=0;function j_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Q_(i){let e=new K_,t=J_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let r=new O,s=new Ut,a=new Ut;function o(l){let h=0,p=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let g=0,_=0,x=0,u=0,f=0,m=0,M=0,v=0,b=0,A=0,y=0,T=0,D=0,w=0;l.sort(j_);for(let U=0,X=l.length;U<X;U++){let I=l[U],z=I.color,H=I.intensity,V=I.distance,te=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===nr?te=I.shadow.map.texture:te=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*H,p+=z.g*H,d+=z.b*H;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],H);w++}else if(I.isSunLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,ae=t.get(I);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=ae,n.sunShadowMap[_]=te;let Le=Q.getViewportCount();for(let Ce=0;Ce<Le;Ce++)n.sunShadowMatrix[x+Ce]=Q.getMatrix(Ce),n.sunShadowCascade[x+Ce]=Q._cascadeData[Ce];x+=Le,_++}n.sun[g]=W,g++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,ae=t.get(I);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,n.directionalShadow[u]=ae,n.directionalShadowMap[u]=te,n.directionalShadowMatrix[u]=I.shadow.matrix,b++}n.directional[u]=W,u++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(z).multiplyScalar(H),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[m]=W;let Q=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,Q.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[m]=Q.matrix,I.castShadow){let ae=t.get(I);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,n.spotShadow[m]=ae,n.spotShadowMap[m]=te,y++}m++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(z).multiplyScalar(H),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=W,M++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let Q=I.shadow,ae=t.get(I);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,ae.shadowCameraNear=Q.camera.near,ae.shadowCameraFar=Q.camera.far,n.pointShadow[f]=ae,n.pointShadowMap[f]=te,n.pointShadowMatrix[f]=I.shadow.matrix,A++}n.point[f]=W,f++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(H),W.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[v]=W,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let P=n.hash;(P.sunLength!==g||P.directionalLength!==u||P.pointLength!==f||P.spotLength!==m||P.rectAreaLength!==M||P.hemiLength!==v||P.numSunShadows!==_||P.numDirectionalShadows!==b||P.numPointShadows!==A||P.numSpotShadows!==y||P.numSpotMaps!==T||P.numLightProbes!==w)&&(n.sun.length=g,n.directional.length=u,n.spot.length=m,n.rectArea.length=M,n.point.length=f,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=w,P.sunLength=g,P.directionalLength=u,P.pointLength=f,P.spotLength=m,P.rectAreaLength=M,P.hemiLength=v,P.numSunShadows=_,P.numDirectionalShadows=b,P.numPointShadows=A,P.numSpotShadows=y,P.numSpotMaps=T,P.numLightProbes=w,n.version=$_++)}function c(l,h){let p=0,d=0,g=0,_=0,x=0,u=0,f=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let v=l[m];if(v.isSunLight){let b=n.sun[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(f),p++}else if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),d++}else if(v.isSpotLight){let b=n.spot[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),_++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=n.point[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),g++}else if(v.isHemisphereLight){let b=n.hemi[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(f),u++}}}return{setup:o,setupView:c,state:n}}function If(i){let e=new Q_(i),t=[],n=[],r=[];function s(p){h.camera=p,t.length=0,n.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):t.push(p)}function o(p){n.push(p)}function c(){e.setup(t),r.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function l(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ex(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new If(i),e.set(r,[o])):s>=a.length?(o=new If(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`,ix=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],rx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Pf=new Ut,va=new O,hh=new O;function sx(i,e,t){let n=new qi,r=new ye,s=new ye,a=new Xt,o=new wo,c=new Ro,l={},h=t.maxTextureSize,p={[tr]:yn,[yn]:tr,[vi]:vi},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:tx,fragmentShader:nx}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let _=new jt;_.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(_,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let f=this.type;this.render=function(A,y,T){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||A.length===0)return;this.type===xu&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let D=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(mr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let X=f!==this.type;X&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=A.length;I<z;I++){let H=A[I],V=H.shadow;if(V===void 0){ut("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let te=V.getFrameExtents();r.multiply(te),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/te.x),r.x=s.x*te.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/te.y),r.y=s.y*te.y,V.mapSize.y=s.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ls){if(H.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new zn(r.x,r.y,{format:nr,type:ri,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new Ui(r.x,r.y,Zn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=Ni,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=hn,V.map.depthTexture.magFilter=hn}else H.isPointLight?(V.map=new Ma(r.x),V.map.depthTexture=new Zs(r.x,ii)):(V.map=new zn(r.x,r.y),V.map.depthTexture=new Ui(r.x,r.y,ii)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=Ni,this.type===pr?(V.map.depthTexture.compareFunction=W?Kc:Zc,V.map.depthTexture.minFilter=Cn,V.map.depthTexture.magFilter=Cn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=hn,V.map.depthTexture.magFilter=hn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,T);let ae=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let Le=0;Le<Q;Le++){let Ce=V.getCamera(Le);if(H.isPointLight){let ee=V.camera,Ee=V.matrix,Fe=H.distance||ee.far;Fe!==ee.far&&(ee.far=Fe,ee.updateProjectionMatrix()),va.setFromMatrixPosition(H.matrixWorld),ee.position.copy(va),hh.copy(ee.position),hh.add(ix[Le]),ee.up.copy(rx[Le]),ee.lookAt(hh),ee.updateMatrixWorld(),Ee.makeTranslation(-va.x,-va.y,-va.z),Pf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Pf,ee.coordinateSystem,ee.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Le),i.clear();else{Le===0&&(i.setRenderTarget(V.map),i.clear());let ee=V.getViewport(Le);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),U.viewport(a)}n=V.getFrustum(Le),v(y,T,Ce,H,ae,this.type)}V.isPointLightShadow!==!0&&this.type===ls&&m(V,T),V.needsUpdate=!1}f=this.type,u.needsUpdate=!1,i.setRenderTarget(D,w,P)};function m(A,y){let T=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new zn(r.x,r.y,{format:nr,type:ri}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,T,d,x,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,T,g,x,null)}function M(A,y,T,D){let w=null,P=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)w=P;else if(w=T.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=w.uuid,X=y.uuid,I=l[U];I===void 0&&(I={},l[U]=I);let z=I[X];z===void 0&&(z=w.clone(),I[X]=z,y.addEventListener("dispose",b)),w=z}if(w.visible=y.visible,w.wireframe=y.wireframe,D===ls?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:p[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=i.properties.get(w);U.light=T}return w}function v(A,y,T,D,w,P){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===ls)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let I=e.update(A),z=A.material;if(Array.isArray(z)){let H=I.groups;for(let V=0,te=H.length;V<te;V++){let W=H[V],Q=z[W.materialIndex];if(Q&&Q.visible){let ae=M(A,Q,D,P);A.onBeforeShadow(i,A,y,T,I,ae,W),i.renderBufferDirect(T,null,I,ae,A,W),A.onAfterShadow(i,A,y,T,I,ae,W)}}}else if(z.visible){let H=M(A,z,D,P);A.onBeforeShadow(i,A,y,T,I,H,null),i.renderBufferDirect(T,null,I,H,A,null),A.onAfterShadow(i,A,y,T,I,H,null)}}let X=A.children;for(let I=0,z=X.length;I<z;I++)v(X[I],y,T,D,w,P)}function b(A){A.target.removeEventListener("dispose",b);for(let T in l){let D=l[T],w=A.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}function ax(i,e){function t(){let L=!1,re=new Xt,ne=null,Se=new Xt(0,0,0,0);return{setMask:function(_e){ne!==_e&&!L&&(i.colorMask(_e,_e,_e,_e),ne=_e)},setLocked:function(_e){L=_e},setClear:function(_e,he,we,Qe,de){de===!0&&(_e*=Qe,he*=Qe,we*=Qe),re.set(_e,he,we,Qe),Se.equals(re)===!1&&(i.clearColor(_e,he,we,Qe),Se.copy(re))},reset:function(){L=!1,ne=null,Se.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,ne=null,Se=null,_e=null;return{setReversed:function(he){if(re!==he){let we=e.get("EXT_clip_control");he?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),re=he;let Qe=_e;_e=null,this.setClear(Qe)}},getReversed:function(){return re},setTest:function(he){he?De(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(he){ne!==he&&!L&&(i.depthMask(he),ne=he)},setFunc:function(he){if(re&&(he=$u[he]),Se!==he){switch(he){case ro:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=he}},setLocked:function(he){L=he},setClear:function(he){_e!==he&&(_e=he,re&&(he=1-he),i.clearDepth(he))},reset:function(){L=!1,ne=null,Se=null,_e=null,re=!1}}}function r(){let L=!1,re=null,ne=null,Se=null,_e=null,he=null,we=null,Qe=null,de=null;return{setTest:function(et){L||(et?De(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(et){re!==et&&!L&&(i.stencilMask(et),re=et)},setFunc:function(et,ot,Re){(ne!==et||Se!==ot||_e!==Re)&&(i.stencilFunc(et,ot,Re),ne=et,Se=ot,_e=Re)},setOp:function(et,ot,Re){(he!==et||we!==ot||Qe!==Re)&&(i.stencilOp(et,ot,Re),he=et,we=ot,Qe=Re)},setLocked:function(et){L=et},setClear:function(et){de!==et&&(i.clearStencil(et),de=et)},reset:function(){L=!1,re=null,ne=null,Se=null,_e=null,he=null,we=null,Qe=null,de=null}}}let s=new t,a=new n,o=new r,c={},l=new WeakMap,h={},p={},d={},g=new WeakMap,_=[],x=null,u=!1,f=null,m=null,M=null,v=null,b=null,A=null,y=null,T=new mt(0,0,0),D=0,w=!1,P=null,U=null,X=null,I=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=te>=2);let Q=null,ae={},Le=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),ee=new Xt().fromArray(Le),Ee=new Xt().fromArray(Ce);function Fe(L,re,ne,Se){let _e=new Uint8Array(4),he=i.createTexture();i.bindTexture(L,he),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ne;we++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(re+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return he}let je={};je[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),je[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),je[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(i.DEPTH_TEST),a.setFunc(Vr),Ae(!1),ue(Cc),De(i.CULL_FACE),Te(mr);function De(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Xe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function At(L,re){return d[L]!==re?(i.bindFramebuffer(L,re),d[L]=re,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function qe(L,re){let ne=_,Se=!1;if(L){ne=g.get(re),ne===void 0&&(ne=[],g.set(re,ne));let _e=L.textures;if(ne.length!==_e.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let he=0,we=_e.length;he<we;he++)ne[he]=i.COLOR_ATTACHMENT0+he;ne.length=_e.length,Se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ne)}function nt(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let ft={[gr]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[Mu]:i.FUNC_REVERSE_SUBTRACT};ft[Su]=i.MIN,ft[bu]=i.MAX;let ce={[Eu]:i.ZERO,[Tu]:i.ONE,[Au]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Iu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[Nc]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Cu]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Fu]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(L,re,ne,Se,_e,he,we,Qe,de,et){if(L===mr){u===!0&&(Xe(i.BLEND),u=!1);return}if(u===!1&&(De(i.BLEND),u=!0),L!==vu){if(L!==f||et!==w){if((m!==gr||b!==gr)&&(i.blendEquation(i.FUNC_ADD),m=gr,b=gr),et)switch(L){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ic:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",L);break}else switch(L){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ic:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pc:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",L);break}M=null,v=null,A=null,y=null,T.set(0,0,0),D=0,f=L,w=et}return}_e=_e||re,he=he||ne,we=we||Se,(re!==m||_e!==b)&&(i.blendEquationSeparate(ft[re],ft[_e]),m=re,b=_e),(ne!==M||Se!==v||he!==A||we!==y)&&(i.blendFuncSeparate(ce[ne],ce[Se],ce[he],ce[we]),M=ne,v=Se,A=he,y=we),(Qe.equals(T)===!1||de!==D)&&(i.blendColor(Qe.r,Qe.g,Qe.b,de),T.copy(Qe),D=de),f=L,w=!1}function me(L,re){L.side===vi?Xe(i.CULL_FACE):De(i.CULL_FACE);let ne=L.side===yn;re&&(ne=!ne),Ae(ne),L.blending===cs&&L.transparent===!1?Te(mr):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let Se=L.stencilWrite;o.setTest(Se),Se&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ke(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function ue(L){L!==gu?(De(i.CULL_FACE),L!==U&&(L===Cc?i.cullFace(i.BACK):L===_u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),U=L}function $e(L){L!==X&&(V&&i.lineWidth(L),X=L)}function ke(L,re,ne){L?(De(i.POLYGON_OFFSET_FILL),(I!==re||z!==ne)&&(I=re,z=ne,a.getReversed()&&(re=-re,ne=-ne),i.polygonOffset(re,ne))):Xe(i.POLYGON_OFFSET_FILL)}function J(L){L?De(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function k(L){L===void 0&&(L=i.TEXTURE0+H-1),Q!==L&&(i.activeTexture(L),Q=L)}function oe(L,re,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+H-1:ne=Q);let Se=ae[ne];Se===void 0&&(Se={type:void 0,texture:void 0},ae[ne]=Se),(Se.type!==L||Se.texture!==re)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(L,re||je[L]),Se.type=L,Se.texture=re)}function C(){let L=ae[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function rt(){try{i.texSubImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function le(){try{i.texSubImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function Ke(){try{i.texStorage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function R(){try{i.texStorage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){pt("WebGLState:",L)}}function G(){try{i.texImage3D(...arguments)}catch(L){pt("WebGLState:",L)}}function fe(L){return p[L]!==void 0?p[L]:i.getParameter(L)}function se(L,re){p[L]!==re&&(i.pixelStorei(L,re),p[L]=re)}function ge(L){ee.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function Me(L){Ee.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ee.copy(L))}function Z(L,re){let ne=l.get(re);ne===void 0&&(ne=new WeakMap,l.set(re,ne));let Se=ne.get(L);Se===void 0&&(Se=i.getUniformBlockIndex(re,L.name),i.uniformBlockBinding(re,Se,Se),ne.set(L,Se))}function ie(L,re,ne){let _e=l.get(re).get(L);c[_e]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,ne),c[_e]=ne)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Q=null,ae={},d={},c={},g=new WeakMap,_=[],x=null,u=!1,f=null,m=null,M=null,v=null,b=null,A=null,y=null,T=new mt(0,0,0),D=0,w=!1,P=null,U=null,X=null,I=null,z=null,ee.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:De,disable:Xe,bindFramebuffer:At,drawBuffers:qe,useProgram:nt,setBlending:Te,setMaterial:me,setFlipSided:Ae,setCullFace:ue,setLineWidth:$e,setPolygonOffset:ke,setScissorTest:J,activeTexture:k,bindTexture:oe,unbindTexture:C,compressedTexImage2D:Ze,compressedTexImage3D:ve,texImage2D:S,texImage3D:G,pixelStorei:se,getParameter:fe,updateUBOMapping:Z,uniformBlockBinding:ie,texStorage2D:Ke,texStorage3D:R,texSubImage2D:rt,texSubImage3D:le,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ue,scissor:ge,viewport:Me,reset:be}}function ox(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,p=new Set,d,g=new WeakMap,_=new Set,x=new FinalizationRegistry(R=>_.delete(R)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,S){return u?new OffscreenCanvas(R,S):Bs("canvas")}function m(R,S,G){let fe=1,se=Ke(R);if((se.width>G||se.height>G)&&(fe=G/Math.max(se.width,se.height)),fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(fe*se.width),Me=Math.floor(fe*se.height);d===void 0&&(d=f(ge,Me));let Z=S?f(ge,Me):d;return Z.width=ge,Z.height=Me,Z.getContext("2d").drawImage(R,0,0,ge,Me),ut("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+Me+")."),Z}else return"data"in R&&ut("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function M(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,S,G,fe,se,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;fe&&(Me=e.get("EXT_texture_norm16"),Me||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.R16_EXT),G===i.SHORT&&Me&&(Z=Me.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),S===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RG16_EXT),G===i.SHORT&&Me&&(Z=Me.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGB16_EXT),G===i.SHORT&&Me&&(Z=Me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let ie=ge?Os:Rt.getTransfer(se);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=ie===Bt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Me&&(Z=Me.RGBA16_EXT),G===i.SHORT&&Me&&(Z=Me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(R,S){let G;return R?S===null||S===ii||S===xr?G=i.DEPTH24_STENCIL8:S===Zn?G=i.DEPTH32F_STENCIL8:S===us&&(G=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ii||S===xr?G=i.DEPTH_COMPONENT24:S===Zn?G=i.DEPTH_COMPONENT32F:S===us&&(G=i.DEPTH_COMPONENT16),G}function T(R,S){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==Cn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function D(R){let S=new WeakRef(R);n.get(R).__ref=S,_.add(S),x.register(R,S,S)}function w(R){let S=n.get(R).__ref;S!==void 0&&(_.delete(S),x.unregister(S))}function P(R){X(R.target)}function U(R){I(R.target)}function X(R){R.removeEventListener("dispose",P),w(R),H(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function I(R){R.removeEventListener("dispose",U),w(R),te(R)}function z(){for(let R of _){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):X(S))}_.clear(),p.clear()}function H(R){let S=n.get(R);if(S.__webglInit===void 0)return;let G=R.source,fe=g.get(G);if(fe){let se=fe[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&V(R),Object.keys(fe).length===0&&g.delete(G)}n.remove(R)}function V(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let G=R.source,fe=g.get(G);delete fe[S.__cacheKey],a.memory.textures--}function te(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&X(G),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let ge=0;ge<S.__webglFramebuffer[se].length;ge++)i.deleteFramebuffer(S.__webglFramebuffer[se][ge]);else i.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)i.deleteFramebuffer(S.__webglFramebuffer[se]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let fe=R.textures;for(let se=0,ge=fe.length;se<ge;se++){let Me=n.get(fe[se]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(fe[se])}n.remove(R)}let W=0;function Q(){W=0}function ae(){return W}function Le(R){W=R}function Ce(){let R=W;return R>=r.maxTextures&&ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,R}function ee(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Ee(R,S){let G=n.get(R);if(R.isVideoTexture&&Ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let fe=R.image;if(fe===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{me(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function Fe(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){me(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function je(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){me(G,R,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function De(R,S){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Ae(G,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let Xe={[Wr]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},At={[hn]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},qe={[Vu]:i.NEVER,[Jc]:i.ALWAYS,[Wu]:i.LESS,[Zc]:i.LEQUAL,[Xu]:i.EQUAL,[Kc]:i.GEQUAL,[Yu]:i.GREATER,[qu]:i.NOTEQUAL};function nt(R,S){if(S.type===Zn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Cn||S.magFilter===Wo||S.magFilter===ua||S.magFilter===Oi||S.minFilter===Cn||S.minFilter===Wo||S.minFilter===ua||S.minFilter===Oi)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Xe[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Xe[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Xe[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,At[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,At[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==ua&&S.minFilter!==Oi||S.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ft(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P),D(S));let fe=S.source,se=g.get(fe);se===void 0&&(se={},g.set(fe,se));let ge=ee(S);if(ge!==R.__cacheKey){se[ge]===void 0&&(se[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[ge].usedTimes++;let Me=se[R.__cacheKey];Me!==void 0&&(se[R.__cacheKey].usedTimes--,Me.usedTimes===0&&V(S)),R.__cacheKey=ge,R.__webglTexture=se[ge].texture}return G}function ce(R,S,G){return Math.floor(Math.floor(R/G)/S)}function Te(R,S,G,fe){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,fe,S.data);else{ge.sort((L,re)=>L.start-re.start);let Me=0;for(let L=1;L<ge.length;L++){let re=ge[Me],ne=ge[L],Se=re.start+re.count,_e=ce(ne.start,S.width,4),he=ce(re.start,S.width,4);ne.start<=Se+1&&_e===he&&ce(ne.start+ne.count-1,S.width,4)===_e?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++Me,ge[Me]=ne)}ge.length=Me+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,re=ge.length;L<re;L++){let ne=ge[L],Se=Math.floor(ne.start/4),_e=Math.ceil(ne.count/4),he=Se%S.width,we=Math.floor(Se/S.width),Qe=_e,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,he,we,Qe,de,G,fe,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function me(R,S,G){let fe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(fe=i.TEXTURE_3D);let se=ft(R,S),ge=S.source;t.bindTexture(fe,R.__webglTexture,i.TEXTURE0+G);let Me=n.get(ge);if(ge.version!==Me.__version||se===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let de=Rt.getPrimaries(Rt.workingColorSpace),et=S.colorSpace===ki?null:Rt.getPrimaries(S.colorSpace),ot=S.colorSpace===ki||de===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=m(S.image,!1,r.maxTextureSize);ie=Ue(S,ie);let be=s.convert(S.format,S.colorSpace),L=s.convert(S.type),re=A(S.internalFormat,be,L,S.normalized,S.colorSpace,S.isVideoTexture);nt(fe,S);let ne,Se=S.mipmaps,_e=S.isVideoTexture!==!0,he=Me.__version===void 0||se===!0,we=ge.dataReady,Qe=T(S,ie);if(S.isDepthTexture)re=y(S.format===Bi,S.type),he&&(_e?t.texStorage2D(i.TEXTURE_2D,1,re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,be,L,null));else if(S.isDataTexture)if(Se.length>0){_e&&he&&t.texStorage2D(i.TEXTURE_2D,Qe,re,Se[0].width,Se[0].height);for(let de=0,et=Se.length;de<et;de++)ne=Se[de],_e?we&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,be,L,ne.data):t.texImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,be,L,ne.data);S.generateMipmaps=!1}else _e?(he&&t.texStorage2D(i.TEXTURE_2D,Qe,re,ie.width,ie.height),we&&Te(S,ie,be,L)):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,be,L,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_e&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,re,Se[0].width,Se[0].height,ie.depth);for(let de=0,et=Se.length;de<et;de++)if(ne=Se[de],S.format!==si)if(be!==null)if(_e){if(we)if(S.layerUpdates.size>0){let ot=ih(ne.width,ne.height,S.format,S.type);for(let Re of S.layerUpdates){let St=ne.data.subarray(Re*ot/ne.data.BYTES_PER_ELEMENT,(Re+1)*ot/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Re,ne.width,ne.height,1,be,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,ie.depth,be,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,re,ne.width,ne.height,ie.depth,0,ne.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,ie.depth,be,L,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,re,ne.width,ne.height,ie.depth,0,be,L,ne.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_e&&he&&t.texStorage2D(i.TEXTURE_2D,Qe,re,Se[0].width,Se[0].height);for(let de=0,et=Se.length;de<et;de++)ne=Se[de],S.format!==si?be!==null?_e?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,be,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,ne.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?we&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,be,L,ne.data):t.texImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,be,L,ne.data)}else if(S.isDataArrayTexture)if(_e){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,re,ie.width,ie.height,ie.depth),we)if(S.layerUpdates.size>0){let de=ih(ie.width,ie.height,S.format,S.type);for(let et of S.layerUpdates){let ot=ie.data.subarray(et*de/ie.data.BYTES_PER_ELEMENT,(et+1)*de/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ie.width,ie.height,1,be,L,ot)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,L,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,be,L,ie.data);else if(S.isData3DTexture)_e?(he&&t.texStorage3D(i.TEXTURE_3D,Qe,re,ie.width,ie.height,ie.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,L,ie.data)):t.texImage3D(i.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,be,L,ie.data);else if(S.isFramebufferTexture){if(he)if(_e)t.texStorage2D(i.TEXTURE_2D,Qe,re,ie.width,ie.height);else{let de=ie.width,et=ie.height;for(let ot=0;ot<Qe;ot++)t.texImage2D(i.TEXTURE_2D,ot,re,de,et,0,be,L,null),de>>=1,et>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ie.parentNode!==de){de.appendChild(ie),p.add(S),de.onpaint=et=>{let ot=et.changedElements;for(let Re of p)ot.includes(Re.image)&&(Re.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let ot=i.RGBA,Re=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,Re,St,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(_e&&he){let de=Ke(Se[0]);t.texStorage2D(i.TEXTURE_2D,Qe,re,de.width,de.height)}for(let de=0,et=Se.length;de<et;de++)ne=Se[de],_e?we&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,be,L,ne):t.texImage2D(i.TEXTURE_2D,de,re,be,L,ne);S.generateMipmaps=!1}else if(_e){if(he){let de=Ke(ie);t.texStorage2D(i.TEXTURE_2D,Qe,re,de.width,de.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,L,ie)}else t.texImage2D(i.TEXTURE_2D,0,re,be,L,ie);M(S)&&S.mipmapsAutoUpdate===!0&&v(fe),Me.__version=ge.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ae(R,S,G){if(S.image.length!==6)return;let fe=ft(R,S),se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let ge=n.get(se);if(se.version!==ge.__version||fe===!0){t.activeTexture(i.TEXTURE0+G);let Me=Rt.getPrimaries(Rt.workingColorSpace),Z=S.colorSpace===ki?null:Rt.getPrimaries(S.colorSpace),ie=S.colorSpace===ki||Me===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let be=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,re=[];for(let Re=0;Re<6;Re++)!be&&!L?re[Re]=m(S.image[Re],!0,r.maxCubemapSize):re[Re]=L?S.image[Re].image:S.image[Re],re[Re]=Ue(S,re[Re]);let ne=re[0],Se=s.convert(S.format,S.colorSpace),_e=s.convert(S.type),he=A(S.internalFormat,Se,_e,S.normalized,S.colorSpace),we=S.isVideoTexture!==!0,Qe=ge.__version===void 0||fe===!0,de=se.dataReady,et=T(S,ne);nt(i.TEXTURE_CUBE_MAP,S);let ot;if(S.isDepthTexture){if(he=y(S.format===Bi,S.type),Qe)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,he,ne.width,ne.height,0,Se,_e,null)}else if(be){we&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,he,ne.width,ne.height);for(let Re=0;Re<6;Re++){ot=re[Re].mipmaps;for(let St=0;St<ot.length;St++){let Ht=ot[St];S.format!==si?Se!==null?we?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,St,0,0,Ht.width,Ht.height,Se,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,St,he,Ht.width,Ht.height,0,Ht.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,St,0,0,Ht.width,Ht.height,Se,_e,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,St,he,Ht.width,Ht.height,0,Se,_e,Ht.data)}}}else{if(ot=S.mipmaps,we&&Qe){ot.length>0&&et++;let Re=Ke(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,he,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(L){we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,re[Re].width,re[Re].height,Se,_e,re[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,he,re[Re].width,re[Re].height,0,Se,_e,re[Re].data);for(let St=0;St<ot.length;St++){let N=ot[St].image[Re].image;we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,St+1,0,0,N.width,N.height,Se,_e,N.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,St+1,he,N.width,N.height,0,Se,_e,N.data)}}else{we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Se,_e,re[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,he,Se,_e,re[Re]);for(let St=0;St<ot.length;St++){let Ht=ot[St];we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,St+1,0,0,Se,_e,Ht.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,St+1,he,Se,_e,Ht.image[Re])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ge.__version=se.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ue(R,S,G,fe,se,ge){let Me=s.convert(G.format,G.colorSpace),Z=s.convert(G.type),ie=A(G.internalFormat,Me,Z,G.normalized,G.colorSpace),be=n.get(S),L=n.get(G);if(L.__renderTarget=S,!be.__hasExternalTextures){let re=Math.max(1,S.width>>ge),ne=Math.max(1,S.height>>ge);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ie,re,ne,S.depth,0,Me,Z,null):t.texImage2D(se,ge,ie,re,ne,0,Me,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,se,L.__webglTexture,0,rt(S)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,se,L.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(R,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let fe=S.depthTexture,se=fe&&fe.isDepthTexture?fe.type:null,ge=y(S.stencilBuffer,se),Me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(S),ge,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(S),ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,R)}else{let fe=S.textures;for(let se=0;se<fe.length;se++){let ge=fe[se],Me=s.convert(ge.format,ge.colorSpace),Z=s.convert(ge.type),ie=A(ge.internalFormat,Me,Z,ge.normalized,ge.colorSpace);le(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(S),ie,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(S),ie,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ie,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(R,S,G){let fe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(S.depthTexture);se.__renderTarget=S;let ge=fe?S.depthTexture.image[0]:S.depthTexture.image;(!se.__webglTexture||ge.width!==S.width||ge.height!==S.height)&&(ge.width=S.width,ge.height=S.height,S.depthTexture.needsUpdate=!0),fe?De(S.depthTexture,0):Ee(S.depthTexture,0);let Me=se.__webglTexture,Z=rt(S),ie=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,be=S.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ni)le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,Me,0);else if(S.depthTexture.format===Bi)le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,Me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(R){let S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let fe=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),fe){let se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,fe.removeEventListener("dispose",se)};fe.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=fe}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let fe=0;fe<6;fe++)ke(S.__webglFramebuffer[fe],R,fe);else R.texture.mipmaps.length>0?ke(S.__webglFramebuffer[0],R,0):ke(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[fe]),S.__webglDepthbuffer[fe]===void 0)S.__webglDepthbuffer[fe]=i.createRenderbuffer(),$e(S.__webglDepthbuffer[fe],R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),$e(S.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(R,S,G){let fe=n.get(R);S!==void 0&&ue(fe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&J(R)}function oe(R){let S=R.texture,G=n.get(R),fe=n.get(S);R.addEventListener("dispose",U),D(R);let se=R.textures,ge=R.isWebGLCubeRenderTarget===!0,Me=se.length>1;if(Me||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=S.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let ie=0;ie<S.mipmaps.length;ie++)G.__webglFramebuffer[Z][ie]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let Z=0,ie=se.length;Z<ie;Z++){let be=n.get(se[Z]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&le(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<se.length;Z++){let ie=se[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let be=s.convert(ie.format,ie.colorSpace),L=s.convert(ie.type),re=A(ie.internalFormat,be,L,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),ne=rt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),nt(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)ue(G.__webglFramebuffer[Z][ie],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie);else ue(G.__webglFramebuffer[Z],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Z=0,ie=se.length;Z<ie;Z++){let be=se[Z],L=n.get(be),re=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,L.__webglTexture),nt(re,be),ue(G.__webglFramebuffer,R,be,i.COLOR_ATTACHMENT0+Z,re,0),M(be)&&v(re)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,fe.__webglTexture),nt(Z,S),S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)ue(G.__webglFramebuffer[ie],R,S,i.COLOR_ATTACHMENT0,Z,ie);else ue(G.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Z,0);M(S)?v(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&J(R)}function C(R){let S=R.textures;for(let G=0,fe=S.length;G<fe;G++){let se=S[G];if(M(se)&&se.mipmapsAutoUpdate===!0){let ge=b(R),Me=n.get(se).__webglTexture;t.bindTexture(ge,Me),v(ge),t.unbindTexture()}}}let Ze=[];function ve(R){if(R.samples>0){if(le(R)===!1){let S=R.textures,G=R.width,fe=R.height,se=i.COLOR_BUFFER_BIT,ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(R),Z=S.length>1;if(Z)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let be=0;be<S.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let L=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,G,fe,0,0,G,fe,se,i.NEAREST),c===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ze.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let L=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(R){return Math.min(r.maxSamples,R.samples)}function le(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ue(R,S){let G=R.colorSpace,fe=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Fs&&G!==ki&&(Rt.getTransfer(G)===Bt?(fe!==si||se!==Nn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",G)),S}function Ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ce,this.resetTextureUnits=Q,this.getTextureUnits=ae,this.setTextureUnits=Le,this.setTexture2D=Ee,this.setTexture2DArray=Fe,this.setTexture3D=je,this.setTextureCube=De,this.rebindTextures=k,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=le,this.dispose=z}function lx(i,e){function t(n,r=ki){let s,a=Rt.getTransfer(r);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===qc)return i.RGB;if(n===si)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Zo)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(a===Bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Qo||n===el||n===tl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===jo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===rl||n===sl||n===al||n===ga||n===ol)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nl||n===il)return a===Bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===rl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return s.COMPRESSED_R11_EAC;if(n===al)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return s.COMPRESSED_RG11_EAC;if(n===ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ll)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===bl||n===El)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Sl)return a===Bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===Al||n===_a||n===wl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _i({vertexShader:cx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends ui{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,d=null,g=null,_=null,x=typeof XRWebGLBinding<"u",u=new _h,f={},m=t.getContextAttributes(),M=null,v=null,b=[],A=[],y=new ye,T=null,D=null,w=new _n;w.viewport=new Xt;let P=new _n;P.viewport=new Xt;let U=[w,P],X=new ko,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Ee=b[ee];return Ee===void 0&&(Ee=new Zr,b[ee]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ee){let Ee=b[ee];return Ee===void 0&&(Ee=new Zr,b[ee]=Ee),Ee.getGripSpace()},this.getHand=function(ee){let Ee=b[ee];return Ee===void 0&&(Ee=new Zr,b[ee]=Ee),Ee.getHandSpace()};function H(ee){let Ee=A.indexOf(ee.inputSource);if(Ee===-1)return;let Fe=b[Ee];Fe!==void 0&&(Fe.update(ee.inputSource,ee.frame,l||a),Fe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function V(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",te);for(let ee=0;ee<b.length;ee++){let Ee=A[ee];Ee!==null&&(A[ee]=null,b[ee].disconnect(Ee))}I=null,z=null,u.reset();for(let ee in f)delete f[ee];if(e.setRenderTarget(M),g=null,d=null,p=null,r=null,v=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),D!==null){let ee=D.camera;ee.fov=D.fov,ee.zoom=D.zoom,ee.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",V),r.addEventListener("inputsourceschange",te),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,je=null,De=null;m.depth&&(De=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=m.stencil?Bi:Ni,je=m.stencil?xr:ii);let Xe={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(Xe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new zn(d.textureWidth,d.textureHeight,{format:si,type:Nn,depthTexture:new Ui(d.textureWidth,d.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,Fe),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new zn(g.framebufferWidth,g.framebufferHeight,{format:si,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function te(ee){for(let Ee=0;Ee<ee.removed.length;Ee++){let Fe=ee.removed[Ee],je=A.indexOf(Fe);je>=0&&(A[je]=null,b[je].disconnect(Fe))}for(let Ee=0;Ee<ee.added.length;Ee++){let Fe=ee.added[Ee],je=A.indexOf(Fe);if(je===-1){for(let Xe=0;Xe<b.length;Xe++)if(Xe>=A.length){A.push(Fe),je=Xe;break}else if(A[Xe]===null){A[Xe]=Fe,je=Xe;break}if(je===-1)break}let De=b[je];De&&De.connect(Fe)}}function W(ee,Ee){Ee===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Ee.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let Ee=ee.near,Fe=ee.far;u.texture!==null&&(u.depthNear>0&&(Ee=u.depthNear),u.depthFar>0&&(Fe=u.depthFar)),X.near=P.near=w.near=Ee,X.far=P.far=w.far=Fe,(I!==X.near||z!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),I=X.near,z=X.far),X.layers.mask=ee.layers.mask|6,w.layers.mask=X.layers.mask&-5,P.layers.mask=X.layers.mask&-3;let je=ee.parent,De=X.cameras;W(X,je);for(let Xe=0;Xe<De.length;Xe++)W(De[Xe],je);X.projectionMatrix.copy(w.projectionMatrix),X.projectionMatrixInverse.copy(w.projectionMatrixInverse),D===null&&ee.isPerspectiveCamera&&(D={camera:ee,fov:ee.fov,zoom:ee.zoom}),Q(ee,X,je)};function Q(ee,Ee,Fe){Fe===null?ee.matrix.copy(Ee.matrixWorld):(ee.matrix.copy(Fe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Ee.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Ee.projectionMatrix),ee.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=po*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ee)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(X)},this.getCameraTexture=function(ee){return f[ee]};let ae=null;function Le(ee,Ee){if(h=Ee.getViewerPose(l||a),_=Ee,h!==null){let Fe=h.views;g!==null&&(e.setRenderTargetFramebuffer(v,g.framebuffer),e.setRenderTarget(v));let je=!1;Fe.length!==X.cameras.length&&(X.cameras.length=0,je=!0);for(let qe=0;qe<Fe.length;qe++){let nt=Fe[qe],ft=null;if(g!==null)ft=g.getViewport(nt);else{let Te=p.getViewSubImage(d,nt);ft=Te.viewport,qe===0&&(e.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(v))}let ce=U[qe];ce===void 0&&(ce=new _n,ce.layers.enable(qe),ce.viewport=new Xt,U[qe]=ce),ce.matrix.fromArray(nt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(nt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ft.x,ft.y,ft.width,ft.height),qe===0&&(X.matrix.copy(ce.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),je===!0&&X.cameras.push(ce)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let qe=p.getDepthInformation(Fe[0]);qe&&qe.isValid&&qe.texture&&u.init(qe,r.renderState)}if(De&&De.includes("camera-access")&&x){e.state.unbindTexture(),p=n.getBinding();for(let qe=0;qe<Fe.length;qe++){let nt=Fe[qe].camera;if(nt){let ft=f[nt];ft||(ft=new Ks,f[nt]=ft);let ce=p.getCameraImage(nt);ft.sourceTexture=ce}}}}for(let Fe=0;Fe<b.length;Fe++){let je=A[Fe],De=b[Fe];je!==null&&De!==void 0&&De.update(je,Ee,l||a)}ae&&ae(ee,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),_=null}let Ce=new Lf;Ce.setAnimationLoop(Le),this.setAnimationLoop=function(ee){ae=ee},this.dispose=function(){}}},ux=new Ut,Hf=new _t;Hf.set(-1,0,0,0,1,0,0,0,1);function fx(i,e){function t(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function n(u,f){f.color.getRGB(u.fogColor.value,eh(i)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function r(u,f,m,M,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(u,f):f.isMeshLambertMaterial?(s(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(u,f),p(u,f)):f.isMeshPhongMaterial?(s(u,f),h(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(u,f),d(u,f),f.isMeshPhysicalMaterial&&g(u,f,v)):f.isMeshMatcapMaterial?(s(u,f),_(u,f)):f.isMeshDepthMaterial?s(u,f):f.isMeshDistanceMaterial?(s(u,f),x(u,f)):f.isMeshNormalMaterial?s(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?c(u,f,m,M):f.isSpriteMaterial?l(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,t(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===yn&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,t(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===yn&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,t(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,t(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let m=e.get(f),M=m.envMap,v=m.envMapRotation;M&&(u.envMap.value=M,u.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Hf),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function c(u,f,m,M){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*m,u.scale.value=M*.5,f.map&&(u.map.value=f.map,t(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function l(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function p(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function d(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function g(u,f,m){u.ior.value=f.ior,f.diffuseRoughness>0&&(u.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===yn&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.retroreflectivity>0&&(u.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=m.texture,u.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,u.specularIntensityMapTransform))}function _(u,f){f.matcap&&(u.matcap.value=f.matcap)}function x(u,f){let m=e.get(f).light;u.referencePosition.value.setFromMatrixPosition(m.matrixWorld),u.nearDistance.value=m.shadow.camera.near,u.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function dx(i,e,t,n){let r={},s={};function a(m,M){let v=M.program;n.uniformBlockBinding(m,v,r[m.id])}function o(m,M){let v=r[m.id];v===void 0&&(_(m),v=c(m),r[m.id]=v,m.addEventListener("dispose",u));let b=M.program;n.updateUBOMapping(m,b);let A=e.render.frame;s[m.id]!==A&&(l(m),s[m.id]=A)}function c(m){let M=i.createBuffer(),v=m.__size,b=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(m){let M=r[m.id],v=m.uniforms,b=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,y=v.length;A<y;A++){let T=v[A];if(Array.isArray(T))for(let D=0,w=T.length;D<w;D++)h(T[D],A,D,b);else h(T,A,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(m,M,v,b){if(d(m,M,v,b)===!0){let A=m.__offset,y=m.value;if(Array.isArray(y)){let T=0;for(let D=0;D<y.length;D++){let w=y[D],P=x(w,!0);p(w,m.__data,T),T+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,m.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,m.__data)}}function p(m,M,v){typeof m=="number"||typeof m=="boolean"?M[v]=m:m.isMatrix3?(M[v]=m.elements[0],M[v+1]=m.elements[1],M[v+2]=m.elements[2],M[v+3]=0,M[v+4]=m.elements[3],M[v+5]=m.elements[4],M[v+6]=m.elements[5],M[v+7]=0,M[v+8]=m.elements[6],M[v+9]=m.elements[7],M[v+10]=m.elements[8],M[v+11]=0):ArrayBuffer.isView(m)?M.set(m.subarray(0,M.length-v),v):m.toArray(M,v)}function d(m,M,v,b){let A=m.value,y=M+"_"+v;if(Array.isArray(A)){b[y]===void 0&&(b[y]=[]);let T=b[y],D=!1;for(let w=0;w<A.length;w++)g(A[w],T,w)===!0&&(D=!0);return D}return g(A,b,y)}function g(m,M,v){if(M[v]===void 0)return typeof m=="number"||typeof m=="boolean"?M[v]=m:ArrayBuffer.isView(m)?M[v]=m.slice():M[v]=m.clone(),!0;{let b=M[v];if(typeof m=="number"||typeof m=="boolean"){if(b!==m)return M[v]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(b.equals(m)===!1)return b.copy(m),!0}}return!1}function _(m){let M=m.uniforms,v=0,b=16;for(let y=0,T=M.length;y<T;y++){let D=Array.isArray(M[y])?M[y]:[M[y]];for(let w=0,P=D.length;w<P;w++){let U=D[w],X=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(M[y])||Array.isArray(U.value),z=v;for(let V=0,te=X.length;V<te;V++){let W=X[V],Q=x(W,I),ae=v%b,Le=ae%Q.boundary,Ce=ae+Le;v+=Le,Ce!==0&&b-Ce<Q.storage&&(v+=b-Ce),V===0&&(z=v),v+=Q.storage}let H=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new H((v-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let A=v%b;return A>0&&(v+=b-A),m.__size=v,m.__cache={},this}function x(m,M){let v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=16,v.storage=48):m.isMatrix4?(v.boundary=16,v.storage=64):m.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(v.boundary=16,v.storage=m.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",m),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function u(m){let M=m.target;M.removeEventListener("dispose",u),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(let m in r)i.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:f}}var px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function mx(){return Mi===null&&(Mi=new Ys(px,16,16,nr,ri),Mi.name="DFG_LUT",Mi.minFilter=Cn,Mi.magFilter=Cn,Mi.wrapS=hi,Mi.wrapT=hi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Pl=class{constructor(e={}){let{canvas:t=Zu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Nn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=g,u=new Set([$o,Jo,Ko]),f=new Set([Nn,ii,us,xr,Yo,qo]),m=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,A=null,y=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,U=null,X=null,I=null,z=null;this._outputColorSpace=An;let H=0,V=0,te=null,W=-1,Q=null,ae=new Xt,Le=new Xt,Ce=null,ee=new mt(0),Ee=0,Fe=t.width,je=t.height,De=1,Xe=null,At=null,qe=new Xt(0,0,Fe,je),nt=new Xt(0,0,Fe,je),ft=!1,ce=new qi,Te=new vo,me=!1,Ae=!1,ue=new Ut,$e=new O,ke=new Xt,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function oe(){return te===null?De:1}let C=n;function Ze(E,F){return t.getContext(E,F)}let ve,rt,le,Ye,Ue,Ke,R,S,G,fe,se,ge,Me,Z,ie,be,L,re,ne,Se,_e,he,we;try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Re,!1),C===null){let F="webgl2";if(C=Ze(F,E),C===null)throw Ze(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(E){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),pt("WebGLRenderer: "+E.message),E}function Qe(){ve=new Ag(C),ve.init(),_e=new lx(C,ve),rt=new mg(C,ve,e,_e),le=new ax(C,ve),rt.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),X=C.createFramebuffer(),I=C.createFramebuffer(),z=C.createFramebuffer(),Ye=new Cg(C),Ue=new Y_,Ke=new ox(C,ve,le,Ue,rt,_e,Ye),R=new Tg(w),S=new Pp(C),he=new dg(C,S),G=new wg(C,S,Ye,he),fe=new Pg(C,G,S,he,Ye),re=new Ig(C,rt,Ke),ie=new gg(Ue),se=new X_(w,R,ve,rt,he,ie),ge=new fx(w,Ue),Me=new Z_,Z=new ex(ve),L=new fg(w,R,le,fe,_,c),be=new sx(w,fe,rt),we=new dx(C,Ye,rt,le),ne=new pg(C,ve,Ye),Se=new Rg(C,ve,Ye),Ye.programs=se.programs,w.capabilities=rt,w.extensions=ve,w.properties=Ue,w.renderLists=Me,w.shadowMap=be,w.state=le,w.info=Ye}x!==Nn&&(D=new Dg(x,t.width,t.height,o,r,s));let de=new xh(w,C);this.xr=de,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(E){E!==void 0&&(De=E,this.setSize(Fe,je,!1))},this.getSize=function(E){return E.set(Fe,je)},this.setSize=function(E,F,j=!0){if(de.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=E,je=F,t.width=Math.floor(E*De),t.height=Math.floor(F*De),j===!0&&(t.style.width=E+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Fe*De,je*De).floor()},this.setDrawingBufferSize=function(E,F,j){Fe=E,je=F,De=j,t.width=Math.floor(E*j),t.height=Math.floor(F*j),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===Nn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ae)},this.getViewport=function(E){return E.copy(qe)},this.setViewport=function(E,F,j,Y){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,F,j,Y),le.viewport(ae.copy(qe).multiplyScalar(oe()).round())},this.getScissor=function(E){return E.copy(nt)},this.setScissor=function(E,F,j,Y){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,F,j,Y),le.scissor(Le.copy(nt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){le.setScissorTest(ft=E)},this.setOpaqueSort=function(E){Xe=E},this.setTransparentSort=function(E){At=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,j=!0){let Y=0;if(E){let q=!1;if(te!==null){let Pe=te.texture.format;q=u.has(Pe)}if(q){let Pe=te.texture.type,We=f.has(Pe),Ie=L.getClearColor(),Oe=L.getClearAlpha(),Je=Ie.r,gt=Ie.g,xt=Ie.b;We?(m[0]=Je,m[1]=gt,m[2]=xt,m[3]=Oe,C.clearBufferuiv(C.COLOR,0,m)):(M[0]=Je,M[1]=gt,M[2]=xt,M[3]=Oe,C.clearBufferiv(C.COLOR,0,M))}else Y|=C.COLOR_BUFFER_BIT}F&&(Y|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&C.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),L.dispose(),Me.dispose(),Z.dispose(),Ke.dispose(),Ue.dispose(),R.dispose(),fe.dispose(),G.dispose(),he.dispose(),we.dispose(),se.dispose(),de.dispose(),de.removeEventListener("sessionstart",dt),de.removeEventListener("sessionend",Pt),vt.stop()};function et(E){E.preventDefault(),ks("WebGLRenderer: Context Lost."),P=!0}function ot(){ks("WebGLRenderer: Context Restored."),P=!1;let E=Ye.autoReset,F=be.enabled,j=be.autoUpdate,Y=be.needsUpdate,q=be.type;Qe(),Ye.autoReset=E,be.enabled=F,be.autoUpdate=j,be.needsUpdate=Y,be.type=q}function Re(E){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){let F=E.target;F.removeEventListener("dispose",St),Ht(F)}function Ht(E){N(E),Ue.remove(E)}function N(E){let F=Ue.get(E).programs;F!==void 0&&(F.forEach(function(j){se.releaseProgram(j)}),E.isShaderMaterial&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,j,Y,q,Pe){F===null&&(F=J);let We=q.isMesh&&q.matrixWorld.determinantAffine()<0,Ie=wa(E,F,j,Y,q);le.setMaterial(Y,We);let Oe=j.index,Je=1;if(Y.wireframe===!0){if(Oe=G.getWireframeAttribute(j),Oe===void 0)return;Je=2}let gt=j.drawRange,xt=j.attributes.position,He=gt.start*Je,bt=(gt.start+gt.count)*Je;Pe!==null&&(He=Math.max(He,Pe.start*Je),bt=Math.min(bt,(Pe.start+Pe.count)*Je)),Oe!==null?(He=Math.max(He,0),bt=Math.min(bt,Oe.count)):xt!=null&&(He=Math.max(He,0),bt=Math.min(bt,xt.count));let Vt=bt-He;if(Vt<0||Vt===1/0)return;he.setup(q,Y,Ie,j,Oe);let Ot,Dt=ne;if(Oe!==null&&(Ot=S.get(Oe),Dt=Se,Dt.setIndex(Ot)),q.isMesh)Y.wireframe===!0?(le.setLineWidth(Y.wireframeLinewidth*oe()),Dt.setMode(C.LINES)):Dt.setMode(C.TRIANGLES);else if(q.isLine){let en=Y.linewidth;en===void 0&&(en=1),le.setLineWidth(en*oe()),q.isLineSegments?Dt.setMode(C.LINES):q.isLineLoop?Dt.setMode(C.LINE_LOOP):Dt.setMode(C.LINE_STRIP)}else q.isPoints?Dt.setMode(C.POINTS):q.isSprite&&Dt.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let en=q._multiDrawStarts,Ve=q._multiDrawCounts,dn=q._multiDrawCount,Lt=Oe?S.get(Oe).bytesPerElement:1,li=Ue.get(Y).currentProgram.getUniforms();for(let nn=0;nn<dn;nn++)li.setValue(C,"_gl_DrawID",nn),Dt.render(en[nn]/Lt,Ve[nn])}else if(q.isInstancedMesh)Dt.renderInstances(He,Vt,q.count);else if(j.isInstancedBufferGeometry){let en=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ve=Math.min(j.instanceCount,en);Dt.renderInstances(He,Vt,Ve)}else Dt.render(He,Vt)};function $(E,F,j,Y){U!==null&&E.isNodeMaterial&&U.setObject(Y,E),me===!0&&ie.setState(E,j,!1),E.transparent===!0&&E.side===vi&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,Ln(E,F,Y),E.side=tr,E.needsUpdate=!0,Ln(E,F,Y),E.side=vi):Ln(E,F,Y)}this.compile=function(E,F,j=null){j===null&&(j=E),U!==null&&U.renderStart(E,F,j),A=Z.get(j),A.init(F),T.push(A),j.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),E!==j&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),Ae=this.localClippingEnabled,me=ie.init(this.clippingPlanes,Ae),me===!0&&ie.setGlobalState(this.clippingPlanes,F),U!==null&&be.render(A.state.shadowsArray,j,F);let Y=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Pe=q.material;if(Pe)if(Array.isArray(Pe))for(let We=0;We<Pe.length;We++){let Ie=Pe[We];$(Ie,j,F,q),Y.add(Ie)}else $(Pe,j,F,q),Y.add(Pe)}),A=T.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(E,F,j=null){let Y=this.compile(E,F,j);return new Promise(q=>{function Pe(){if(Y.forEach(function(We){let Oe=Ue.get(We).currentProgram;(Oe===void 0||Oe.isReady())&&Y.delete(We)}),Y.size===0){q(E);return}setTimeout(Pe,10)}ve.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let xe=null;function it(E){xe&&xe(E)}function dt(){vt.stop()}function Pt(){vt.start()}let vt=new Lf;vt.setAnimationLoop(it),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(E){xe=E,de.setAnimationLoop(E),E===null?vt.stop():vt.start()},de.addEventListener("sessionstart",dt),de.addEventListener("sessionend",Pt),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,F);let j=de.enabled===!0&&de.isPresenting===!0,Y=D!==null&&(te===null||j)&&D.begin(w,te);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(F),F=de.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,F,te),A=Z.get(E,T.length),A.init(F),A.state.textureUnits=Ke.getTextureUnits(),T.push(A),ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Te.setFromArrayCamera(F):ce.setFromProjectionMatrix(ue,Xn,F.reversedDepth),Ae=this.localClippingEnabled,me=ie.init(this.clippingPlanes,Ae),b=Me.get(E,y.length),b.init(),y.push(b),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let We=w.xr.getDepthSensingMesh();We!==null&&Ct(We,F,-1/0,w.sortObjects)}Ct(E,F,0,w.sortObjects),b.finish(),U!==null&&U.updateLights(A.state.lightsArray),w.sortObjects===!0&&b.sort(Xe,At),k=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,k&&L.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&ie.beginShadows();let q=A.state.shadowsArray;if(be.render(q,E,F),me===!0&&ie.endShadows(),(Y&&D.hasRenderPass())===!1){let We=b.opaque,Ie=b.transmissive;if(A.setupLights(),F.isArrayCamera){let Oe=F.cameras;if(Ie.length>0)for(let Je=0,gt=Oe.length;Je<gt;Je++){let xt=Oe[Je];Qt(We,Ie,E,xt)}k&&L.render(E);for(let Je=0,gt=Oe.length;Je<gt;Je++){let xt=Oe[Je];Kt(b,E,xt,xt.viewport)}}else Ie.length>0&&Qt(We,Ie,E,F),k&&L.render(E),Kt(b,E,F)}te!==null&&V===0&&(Ke.updateMultisampleRenderTarget(te),Ke.updateRenderTargetMipmap(te)),Y&&D.end(w),E.isScene===!0&&E.onAfterRender(w,E,F),he.resetDefaultState(),W=-1,Q=null,T.pop(),T.length>0?(A=T[T.length-1],Ke.setTextureUnits(A.state.textureUnits),me===!0&&ie.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,U!==null&&U.renderEnd()};function Ct(E,F,j,Y){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let We=F.isArrayCamera?Te:ce;if(!E.frustumCulled||E.intersectsFrustum(We)){Y&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ue);let Ie=fe.update(E),Oe=E.material;Oe.visible&&b.push(E,Ie,Oe,j,ke.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let We=F.isArrayCamera?Te:ce;if(!E.frustumCulled||E.intersectsFrustum(We)){let Ie=fe.update(E),Oe=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ke.copy(Ie.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(ue)),Array.isArray(Oe)){let Je=Ie.groups;for(let gt=0,xt=Je.length;gt<xt;gt++){let He=Je[gt],bt=Oe[He.materialIndex];bt&&bt.visible&&b.push(E,Ie,bt,j,ke.z,He,F)}}else Oe.visible&&b.push(E,Ie,Oe,j,ke.z,null,F)}}}let Pe=E.children;for(let We=0,Ie=Pe.length;We<Ie;We++)Ct(Pe[We],F,j,Y)}function Kt(E,F,j,Y){let{opaque:q,transmissive:Pe,transparent:We}=E;A.setupLightsView(j),me===!0&&ie.setGlobalState(w.clippingPlanes,j),Y&&le.viewport(ae.copy(Y)),q.length>0&&Pn(q,F,j),Pe.length>0&&Pn(Pe,F,j),We.length>0&&Pn(We,F,j),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Qt(E,F,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let He=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new zn(1,1,{generateMipmaps:!0,type:He?ri:Nn,minFilter:Oi,samples:Math.max(4,rt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Pe=A.state.transmissionRenderTarget[Y.id],We=Y.viewport||ae;Pe.setSize(We.z*w.transmissionResolutionScale,We.w*w.transmissionResolutionScale);let Ie=w.getRenderTarget(),Oe=w.getActiveCubeFace(),Je=w.getActiveMipmapLevel();w.setRenderTarget(Pe),w.getClearColor(ee),Ee=w.getClearAlpha(),Ee<1&&w.setClearColor(16777215,.5),w.clear(),k&&L.render(j);let gt=w.toneMapping;w.toneMapping=yi;let xt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),me===!0&&ie.setGlobalState(w.clippingPlanes,Y),Pn(E,j,Y),Ke.updateMultisampleRenderTarget(Pe),Ke.updateRenderTargetMipmap(Pe),ve.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let bt=0,Vt=F.length;bt<Vt;bt++){let Ot=F[bt],{object:Dt,geometry:en,material:Ve,group:dn}=Ot;if(Ve.side===vi&&Dt.layers.test(Y.layers)){let Lt=Ve.side;Ve.side=yn,Ve.needsUpdate=!0,Mn(Dt,j,Y,en,Ve,dn),Ve.side=Lt,Ve.needsUpdate=!0,He=!0}}He===!0&&(Ke.updateMultisampleRenderTarget(Pe),Ke.updateRenderTargetMipmap(Pe))}w.setRenderTarget(Ie,Oe,Je),w.setClearColor(ee,Ee),xt!==void 0&&(Y.viewport=xt),w.toneMapping=gt}function Pn(E,F,j){let Y=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Pe=E.length;q<Pe;q++){let We=E[q],{object:Ie,geometry:Oe,group:Je}=We,gt=We.material;gt.allowOverride===!0&&Y!==null&&(gt=Y),Ie.layers.test(j.layers)&&Mn(Ie,F,j,Oe,gt,Je)}}function Mn(E,F,j,Y,q,Pe){U!==null&&q.isNodeMaterial&&U.setObject(E,q),E.onBeforeRender(w,F,j,Y,q,Pe),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(w,F,j,Y,E,Pe),q.transparent===!0&&q.side===vi&&q.forceSinglePass===!1?(q.side=yn,q.needsUpdate=!0,w.renderBufferDirect(j,F,Y,q,E,Pe),q.side=tr,q.needsUpdate=!0,w.renderBufferDirect(j,F,Y,q,E,Pe),q.side=vi):w.renderBufferDirect(j,F,Y,q,E,Pe),E.onAfterRender(w,F,j,Y,q,Pe)}function oi(E){let F=0;for(let j of E)j.texture!==null&&F++;return F}function Ln(E,F,j){F.isScene!==!0&&(F=J);let Y=Ue.get(E),q=A.state.lights,Pe=A.state.shadowsArray,We=q.state.version,Ie=se.getParameters(E,q.state,Pe,F,j,A.state.lightProbeGridArray),Oe=se.getProgramCacheKey(Ie),Je=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,Y.fog=F.fog;let gt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=R.get(E.envMap||Y.environment,gt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Je===void 0&&(E.addEventListener("dispose",St),Je=new Map,Y.programs=Je,Y.programVariants=new Map);let xt=Je.get(Oe);if(xt!==void 0){if(Y.currentProgram===xt&&Y.lightsStateVersion===We)return Aa(E,Ie),xt}else Ie.uniforms=se.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,j,Ie),E.onBeforeCompile(Ie,w),xt=se.acquireProgram(Ie,Oe),Je.set(Oe,xt),Y.uniforms=Ie.uniforms;let He=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=ie.uniform),Aa(E,Ie),Y.needsLights=xs(E),Y.lightsStateVersion=We,Y.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.lightProbe.value=q.state.probe,He.sunLights.value=q.state.sun,He.sunLightShadows.value=q.state.sunShadow,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.sunShadowMatrix.value=q.state.sunShadowMatrix,He.sunShadowCascade.value=q.state.sunShadowCascade,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=oi(A.state.lightProbeGridArray),Y.currentProgram=xt,Y.uniformsList=null,xt}function Sn(E,F,j,Y,q){let Pe=Ue.get(E),We=Pe.currentProgram.id+","+Y+","+q,Ie=Pe.programVariants.get(We);return Ie===void 0?(Ie=Ln(E,F,j),Pe.programVariants.set(We,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=Y,Pe.toneMapping=q),Ie}function rr(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=fs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Aa(E,F){let j=Ue.get(E);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function wa(E,F,j,Y,q){F.isScene!==!0&&(F=J),Ke.resetTextureUnits();let Pe=F.fog,We=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?F.environment:null,Ie=te===null?w.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Rt.workingColorSpace,Oe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Je=R.get(Y.envMap||We,Oe),gt=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xt=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),He=!!j.morphAttributes.position,bt=!!j.morphAttributes.normal,Vt=!!j.morphAttributes.color,Ot=yi;Y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ot=w.toneMapping);let Dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,en=Dt!==void 0?Dt.length:0,Ve=Ue.get(Y),dn=A.state.lights;if(me===!0&&(Ae===!0||E!==Q)){let zt=E===Q&&Y.id===W;ie.setState(Y,E,zt)}let Lt=!1,li=!1;Y.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==dn.state.version||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Je||Y.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==gt||Ve.vertexTangents!==xt||Ve.morphTargets!==He||Ve.morphNormals!==bt||Ve.morphColors!==Vt||Ve.morphTargetsCount!==en||Ve.numLightProbeGrids!==oi(A.state.lightProbeGridArray)?Lt=!0:(Ve.outputColorSpace!==Ie||Ve.toneMapping!==Ot)&&(li=!0):(Lt=!0,Ve.__version=Y.version);let nn=Ve.currentProgram;(Lt===!0||li===!0)&&(nn=li===!0?Sn(Y,F,q,Ie,Ot):Ln(Y,F,q),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,nn,Ve));let Ei=!1,Vn=!1,Jn=!1,It=nn.getUniforms(),rn=Ve.uniforms;if(le.useProgram(nn.program)&&(Ei=!0,Vn=!0,Jn=!0),Y.id!==W&&(W=Y.id,Vn=!0),Ei||Q!==E){le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),It.setValue(C,"projectionMatrix",E.projectionMatrix),It.setValue(C,"viewMatrix",E.matrixWorldInverse);let B=It.map.cameraPosition;B!==void 0&&B.setValue(C,$e.setFromMatrixPosition(E.matrixWorld)),rt.logarithmicDepthBuffer&&It.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&It.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Vn=!0,Jn=!0)}if(Ve.needsLights&&(dn.state.sunShadowMap.length>0&&It.setValue(C,"sunShadowMap",dn.state.sunShadowMap,Ke),dn.state.directionalShadowMap.length>0&&It.setValue(C,"directionalShadowMap",dn.state.directionalShadowMap,Ke),dn.state.spotShadowMap.length>0&&It.setValue(C,"spotShadowMap",dn.state.spotShadowMap,Ke),dn.state.pointShadowMap.length>0&&It.setValue(C,"pointShadowMap",dn.state.pointShadowMap,Ke)),q.isSkinnedMesh){It.setOptional(C,q,"bindMatrix"),It.setOptional(C,q,"bindMatrixInverse");let zt=q.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),It.setValue(C,"boneTexture",zt.boneTexture,Ke))}q.isBatchedMesh&&(It.setOptional(C,q,"batchingTexture"),It.setValue(C,"batchingTexture",q._matricesTexture,Ke),It.setOptional(C,q,"batchingIdTexture"),It.setValue(C,"batchingIdTexture",q._indirectTexture,Ke),It.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(C,"batchingColorTexture",q._colorsTexture,Ke));let Fn=j.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&re.update(q,j,nn),(Vn||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,It.setValue(C,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=mx()),Vn){if(It.setValue(C,"toneMappingExposure",w.toneMappingExposure),Ve.needsLights&&Ra(rn,Jn),Pe&&Y.fog===!0&&ge.refreshFogUniforms(rn,Pe),ge.refreshMaterialUniforms(rn,Y,De,je,A.state.transmissionRenderTarget[E.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let zt=v,B=0;for(let pe of A.state.lightProbeGridArray)pe.texture!==null&&(zt.textures[B]=pe.texture,zt.min[B]=pe.boundingBox.min,zt.max[B]=pe.boundingBox.max,zt.resolution[B]=pe.resolution,B++);for(let pe in zt)zt[pe].length=B;rn.probesSH.value=zt.textures,rn.probesMin.value=zt.min,rn.probesMax.value=zt.max,rn.probesResolution.value=zt.resolution}fs.upload(C,rr(Ve),rn,Ke)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(fs.upload(C,rr(Ve),rn,Ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&It.setValue(C,"center",q.center),It.setValue(C,"modelViewMatrix",q.modelViewMatrix),It.setValue(C,"normalMatrix",q.normalMatrix),It.setValue(C,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){let zt=Y.uniformsGroups;for(let B=0,pe=zt.length;B<pe;B++){let ze=zt[B];we.update(ze,nn),we.bind(ze,nn)}}return nn}function Ra(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function xs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(E,F,j){let Y=Ue.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ue.get(E.texture).__webglTexture=F,Ue.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let j=Ue.get(E);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,j=0){te=E,H=F,V=j;let Y=null,q=!1,Pe=!1;if(E){let Ie=Ue.get(E);if(Ie.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(C.FRAMEBUFFER,Ie.__webglFramebuffer),ae.copy(E.viewport),Le.copy(E.scissor),Ce=E.scissorTest,le.viewport(ae),le.scissor(Le),le.setScissorTest(Ce),W=-1;return}else if(Ie.__webglFramebuffer===void 0)Ke.setupRenderTarget(E);else if(Ie.__hasExternalTextures)Ke.rebindTextures(E,Ue.get(E.texture).__webglTexture,Ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let gt=E.depthTexture;if(Ie.__boundDepthTexture!==gt){if(gt!==null&&Ue.has(gt)&&(E.width!==gt.image.width||E.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(E)}}let Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Pe=!0);let Je=Ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[F])?Y=Je[F][j]:Y=Je[F],q=!0):E.samples>0&&Ke.useMultisampledRTT(E)===!1?Y=Ue.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?Y=Je[j]:Y=Je,ae.copy(E.viewport),Le.copy(E.scissor),Ce=E.scissorTest}else ae.copy(qe).multiplyScalar(De).floor(),Le.copy(nt).multiplyScalar(De).floor(),Ce=ft;if(j!==0&&(Y=X),le.bindFramebuffer(C.FRAMEBUFFER,Y)&&le.drawBuffers(E,Y),le.viewport(ae),le.scissor(Le),le.setScissorTest(Ce),q){let Ie=Ue.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ie.__webglTexture,j)}else if(Pe){let Ie=F;for(let Oe=0;Oe<E.textures.length;Oe++){let Je=Ue.get(E.textures[Oe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Oe,Je.__webglTexture,j,Ie)}}else if(E!==null&&j!==0){let Ie=Ue.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ie.__webglTexture,j)}W=-1};function Mr(E){let F=Ue.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=rt.textureFormatReadable(E.format),F.__typeReadable=rt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,j,Y,q,Pe,We,Ie=0){if(!(E&&E.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){le.bindFramebuffer(C.FRAMEBUFFER,Oe);try{let Je=E.textures[Ie],gt=Je.format,xt=Je.type;E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie);let He=Mr(Je);if(He.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Y&&j>=0&&j<=E.height-q&&C.readPixels(F,j,Y,q,_e.convert(gt),_e.convert(xt),Pe)}finally{let Je=te!==null?Ue.get(te).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(E,F,j,Y,q,Pe,We,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(F>=0&&F<=E.width-Y&&j>=0&&j<=E.height-q){le.bindFramebuffer(C.FRAMEBUFFER,Oe);let Je=E.textures[Ie],gt=Je.format,xt=Je.type;E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie);let He=Mr(Je);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,bt),C.bufferData(C.PIXEL_PACK_BUFFER,Pe.byteLength,C.STREAM_READ),C.readPixels(F,j,Y,q,_e.convert(gt),_e.convert(xt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);let Vt=te!==null?Ue.get(te).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,Vt);let Ot=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ju(C,Ot,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,bt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Pe),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(bt),C.deleteSync(Ot),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,j=0){let Y=Math.pow(2,-j),q=Math.floor(E.image.width*Y),Pe=Math.floor(E.image.height*Y),We=F!==null?F.x:0,Ie=F!==null?F.y:0;Ke.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,We,Ie,q,Pe),le.unbindTexture()},this.copyTextureToTexture=function(E,F,j=null,Y=null,q=0,Pe=0){let We,Ie,Oe,Je,gt,xt,He,bt,Vt,Ot=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(j!==null)We=j.max.x-j.min.x,Ie=j.max.y-j.min.y,Oe=j.isBox3?j.max.z-j.min.z:1,Je=j.min.x,gt=j.min.y,xt=j.isBox3?j.min.z:0;else{let It=Math.pow(2,-q);We=Math.floor(Ot.width*It),Ie=Math.floor(Ot.height*It),E.isDataArrayTexture?Oe=Ot.depth:E.isData3DTexture?Oe=Math.floor(Ot.depth*It):Oe=1,Je=0,gt=0,xt=0}Y!==null?(He=Y.x,bt=Y.y,Vt=Y.z):(He=0,bt=0,Vt=0);let Dt=_e.convert(F.format),en=_e.convert(F.type),Ve;F.isData3DTexture?(Ke.setTexture3D(F,0),Ve=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ke.setTexture2DArray(F,0),Ve=C.TEXTURE_2D_ARRAY):(Ke.setTexture2D(F,0),Ve=C.TEXTURE_2D),le.activeTexture(C.TEXTURE0),le.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),le.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),le.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let dn=le.getParameter(C.UNPACK_ROW_LENGTH),Lt=le.getParameter(C.UNPACK_IMAGE_HEIGHT),li=le.getParameter(C.UNPACK_SKIP_PIXELS),nn=le.getParameter(C.UNPACK_SKIP_ROWS),Ei=le.getParameter(C.UNPACK_SKIP_IMAGES);le.pixelStorei(C.UNPACK_ROW_LENGTH,Ot.width),le.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ot.height),le.pixelStorei(C.UNPACK_SKIP_PIXELS,Je),le.pixelStorei(C.UNPACK_SKIP_ROWS,gt),le.pixelStorei(C.UNPACK_SKIP_IMAGES,xt);let Vn=E.isDataArrayTexture||E.isData3DTexture,Jn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let It=Ue.get(E),rn=Ue.get(F),Fn=Ue.get(It.__renderTarget),zt=Ue.get(rn.__renderTarget);le.bindFramebuffer(C.READ_FRAMEBUFFER,Fn.__webglFramebuffer),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let B=0;B<Oe;B++)Vn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.get(E).__webglTexture,q,xt+B),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.get(F).__webglTexture,Pe,Vt+B)),C.blitFramebuffer(Je,gt,Je+We,gt+Ie,He,bt,He+We,bt+Ie,C.DEPTH_BUFFER_BIT,C.NEAREST);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Ue.has(E)){let It=Ue.get(E),rn=Ue.get(F);le.bindFramebuffer(C.READ_FRAMEBUFFER,I),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let Fn=0;Fn<Oe;Fn++)Vn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,It.__webglTexture,q,xt+Fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,It.__webglTexture,q),Jn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,rn.__webglTexture,Pe,Vt+Fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,rn.__webglTexture,Pe),q!==0?C.blitFramebuffer(Je,gt,Je+We,gt+Ie,He,bt,He+We,bt+Ie,C.COLOR_BUFFER_BIT,C.NEAREST):Jn?C.copyTexSubImage3D(Ve,Pe,He,bt,Vt+Fn,Je,gt,We,Ie):C.copyTexSubImage2D(Ve,Pe,He,bt,Je,gt,We,Ie);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Jn?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ve,Pe,He,bt,Vt,We,Ie,Oe,Dt,en,Ot.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Ve,Pe,He,bt,Vt,We,Ie,Oe,Dt,Ot.data):C.texSubImage3D(Ve,Pe,He,bt,Vt,We,Ie,Oe,Dt,en,Ot):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Pe,He,bt,We,Ie,Dt,en,Ot.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Pe,He,bt,Ot.width,Ot.height,Dt,Ot.data):C.texSubImage2D(C.TEXTURE_2D,Pe,He,bt,We,Ie,Dt,en,Ot);le.pixelStorei(C.UNPACK_ROW_LENGTH,dn),le.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Lt),le.pixelStorei(C.UNPACK_SKIP_PIXELS,li),le.pixelStorei(C.UNPACK_SKIP_ROWS,nn),le.pixelStorei(C.UNPACK_SKIP_IMAGES,Ei),Pe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&C.generateMipmap(Ve),le.unbindTexture()},this.initRenderTarget=function(E){Ue.get(E).__webglFramebuffer===void 0&&Ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ke.setTextureCube(E,0):E.isData3DTexture?Ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ke.setTexture2DArray(E,0):Ke.setTexture2D(E,0),le.unbindTexture()},this.resetState=function(){H=0,V=0,te=null,le.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var ba=new O;function Kn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;ba.copy(e),ba[n]=0,ba.normalize();let l=.5*a/(a+o),h=1-ba.angleTo(i)/c;return Math.sign(ba[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Nl=class i extends un{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new O,l=new O,h=new O(e,t,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,d=this.attributes.normal.array,g=this.attributes.uv.array,_=p.length/6,x=new O,u=.5/a;for(let f=0,m=0;f<p.length;f+=3,m+=2)switch(c.fromArray(p,f),l.copy(c),l.x-=Math.sign(l.x)*u,l.y-=Math.sign(l.y)*u,l.z-=Math.sign(l.z)*u,l.normalize(),p[f+0]=h.x*Math.sign(c.x)+l.x*s,p[f+1]=h.y*Math.sign(c.y)+l.y*s,p[f+2]=h.z*Math.sign(c.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/_)){case 0:x.set(1,0,0),g[m+0]=Kn(x,l,"z","y",s,n),g[m+1]=1-Kn(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),g[m+0]=1-Kn(x,l,"z","y",s,n),g[m+1]=1-Kn(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),g[m+0]=1-Kn(x,l,"x","z",s,e),g[m+1]=Kn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),g[m+0]=1-Kn(x,l,"x","z",s,e),g[m+1]=1-Kn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),g[m+0]=1-Kn(x,l,"x","y",s,e),g[m+1]=1-Kn(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),g[m+0]=Kn(x,l,"x","y",s,e),g[m+1]=1-Kn(x,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ul=class extends Yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new un;e.deleteAttribute("uv");let t=new xi({side:yn}),n=new xi,r=new la(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new wt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new mi(e,n,6),o=new $t;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new wt(e,ms(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new wt(e,ms(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new wt(e,ms(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let p=new wt(e,ms(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let d=new wt(e,ms(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let g=new wt(e,ms(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ms(i){return new sn({color:0,emissive:16777215,emissiveIntensity:i})}function Fl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new jt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let p=i[h],d=0,g=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in p.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(p.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in p.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(p.morphAttributes[_]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,_,h),l+=_}}if(t){let h=0,p=[];for(let d=0;d<i.length;++d){let g=i[d].index;for(let _=0;_<g.count;++_)p.push(g.getX(_)+h);h+=i[d].attributes.position.count}c.setIndex(p)}for(let h in s){let p=Vf(s[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<p;++d){let g=[];for(let x=0;x<a[h].length;++x)g.push(a[h][x][d]);let _=Vf(g);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}}return c}function Vf(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new xn(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let p=c/t;for(let d=0,g=h.count;d<g;d++)for(let _=0;_<t;_++){let x=h.getComponent(d,_);o.setComponent(d+p,_,x)}}else a.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var tt=1/50,_s=(i,e,t)=>new O(i,e,t);function Wf(i){let e=i>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}var vh=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ft=(i,e={})=>new xi(Object.assign({color:i,roughness:.6,metalness:0},e));function yr(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(e.clone().multiply(r.matrixWorld)),t.has(r.material)||t.set(r.material,[]),t.get(r.material).push(s)});let n=new Gt;return t.forEach((r,s)=>{let a=new wt(Fl(r),s);a.castShadow=!s.transparent,a.receiveShadow=!s.transparent,s.transparent&&(a.renderOrder=2),n.add(a)}),n}function fn(i){return Fl(i.map(([e,t])=>{e=e.index?e.toNonIndexed():e,e.deleteAttribute("uv"),e.clearGroups();let n=new mt(t),r=e.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=n.r,s[a*3+1]=n.g,s[a*3+2]=n.b;return e.setAttribute("color",new xn(s,3)),e}))}var Ol=i=>.2126*i.r+.7152*i.g+.0722*i.b,Zt=(i,e,t,n,r,s,a=1,o=1,c=1)=>new un(i,e,t,a,o,c).translate(n,r,s);function K(i,e,t,n=0,r=0,s=0,a=0,o=0,c=0){let l=new wt(e,t);return l.position.set(n,r,s),l.rotation.set(a,o,c),i.add(l),l}var st=(i,e,t,n=.05)=>new Nl(i,e,t,1,Math.min(n,i/2.01,e/2.01,t/2.01)),at=(i,e,t,n=16)=>new Fi(i,e,t,n);function bi(i){let e=new gi;return i.forEach((t,n)=>{n?t.length===2?e.lineTo(t[0],t[1]):e.quadraticCurveTo(t[0],t[1],t[2],t[3]):e.moveTo(t[0],t[1])}),e.closePath(),e}function ai(i,e,t=.06){return new Ji(i,{depth:e-2*t,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:3,curveSegments:14}).translate(0,0,-e/2+t)}function gs(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Qr(n);return r.colorSpace=An,r.anisotropy=4,r}var Ta=(i,e=.3)=>{let t=new mt(i),n=Ol(t);return n>=e?t:(t.multiplyScalar(Math.min(e/n,.95/Math.max(t.r,t.g,t.b))),n=Ol(t),n<e?t.lerp(new mt(1,1,1),(e-n)/(1-n)):t)},Ne={lastik:Ft(7105648,{roughness:.92}),siyah:Ft(5592924,{roughness:.7}),sasi:Ft(4869460,{roughness:.5,metalness:.4}),krom:Ft(13225427,{roughness:.32,metalness:.85}),yay:Ft(14245947,{roughness:.5}),far:Ft(16774872,{roughness:.3}),stop:Ft(12735568,{roughness:.4}),cam:Ft(8829654,{roughness:.12,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1}),ic:Ft(5922408,{roughness:.9}),kask:Ft(16052712,{roughness:.35}),vizor:Ft(2572380,{roughness:.2,metalness:.3}),tulum:Ft(4157360,{roughness:.8}),parca:Ft(10330792,{roughness:.75,metalness:.15}),beyaz:Ft(16448245,{roughness:.35}),goz:Ft(1973794,{roughness:.25})},Xf={},Ea=i=>Xf[i]||(Xf[i]=Ft(i,{roughness:.38,metalness:.15}));function yh(i,e,t,n){let r=new Gt,s=e/2,a=i*(n?.52:.62),o=[[a,-s*.86],[i*.84,-s],[i*.95,-s*.82],[i*.955,s*.82],[i*.84,s],[a,s*.86]].map(l=>new ye(l[0],l[1]));if(K(r,new ra(o,24),Ne.lastik,0,0,0,Math.PI/2),n)for(let l=0;l<16;l++)[-1,1].forEach(h=>{let p=(l+(h>0?.5:0))/16*Math.PI*2,d=new Gt;d.rotation.z=p,r.add(d),K(d,new un(i*.12,i*.17,s*1),Ne.lastik,i*.94,0,h*s*.52,h*.35)});let c=Ea(t);return K(r,at(a,a,e*.5,28),Ne.sasi,0,0,0,Math.PI/2),[-1,1].forEach(l=>{K(r,new ni(a*.95,a*.09,8,28),c,0,0,l*s*.86),K(r,at(a*.3,a*.36,.1,16),c,0,0,l*s*.72,l*Math.PI/2);for(let h=0;h<5;h++){let p=new Gt;p.rotation.z=h*Math.PI*2/5,r.add(p),K(p,st(a*.72,a*.27,.07,.03),c,a*.56,0,l*s*.68)}K(r,at(a*.15,a*.15,.08,12),Ne.krom,0,0,l*s*.8,Math.PI/2)}),yr(r)}function Mh(i,e,t,n=1){let r=new Gt;r.position.set(e,t,.28),r.scale.setScalar(n),i.add(r),K(r,st(.3,.42,.42,.1),Ne.tulum,0,.05,0),K(r,new qt(.2,20,14),Ne.kask,.02,.42,0),K(r,new qt(.17,16,10),Ne.vizor,.09,.41,0),K(r,st(.1,.6,.5,.04),Ne.ic,-.24,.1,0),K(r,new ni(.15,.025,6,16),Ne.ic,.4,.1,0,0,Math.PI/2-.3)}function Un(i,e,t){let n=gs(1024,384,(o,c,l)=>{o.translate(c/2,l),o.scale(c/200,-c/200),t(o)}),r=new xi({map:n,transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=new ti(4,1.5);K(i,s,r,0,.75,e+.004);let a=s.clone();for(let o=0;o<a.attributes.uv.count;o++)a.attributes.uv.setX(o,1-a.attributes.uv.getX(o));K(i,a,r,0,.75,-e-.004,0,Math.PI)}var Kf=(i,e,t,n)=>{i.beginPath();for(let r=0;r<10;r++){let s=Math.PI/2+r*Math.PI/5,a=r%2?n*.45:n;i[r?"lineTo":"moveTo"](e+Math.cos(s)*a,t+Math.sin(s)*a)}i.closePath(),i.fill()},zi=(i,e,t,n)=>{i.beginPath(),i.arc(e,t,n,0,7),i.fill()},_x=new ur({color:8368860,transparent:!0,opacity:.5,depthWrite:!1}),xx=new ur({color:13624305,transparent:!0,opacity:.6,depthWrite:!1});function Sh(i,e,t,n){let r=new Gt;return r.position.set(e,t,0),r.visible=!1,[-n,n].forEach(s=>{K(r,new vn(.17,1.3,14).rotateZ(Math.PI/2).translate(-.65,0,0),_x,0,0,s),K(r,new vn(.09,.8,12).rotateZ(Math.PI/2).translate(-.4,0,0),xx,0,0,s)}),i.add(r),r}function vx(i){let e=new Gt,t=new Gt,n=i.teker*tt,r=55*tt,s=(i.teker-30)*tt,a=Ft(Ta(i.renk),{roughness:.32,metalness:.08}),o=Ft(Ta(i.renk).multiplyScalar(.8),{roughness:.5}),c=Ft(i.renk2,{roughness:.4});[-.42,.42].forEach(u=>K(t,st(2.9,.13,.12,.03),Ne.sasi,0,.54+s,u)),[-.9,0,.9].forEach(u=>K(t,st(.12,.1,.9,.03),Ne.sasi,u,.54+s,0)),[-r,r].forEach(u=>{[-.55,.55].forEach(m=>{let M=new Gt;M.position.set(u*.86,.42+s/2,m),M.rotation.z=u>0?.32:-.32,t.add(M),K(M,at(.035,.035,.85,10),Ne.krom);for(let v=0;v<6;v++)K(M,new ni(.085,.022,6,14),Ne.yay,0,-.26+v*.1,0,Math.PI/2)}),K(t,at(.035,.035,.95,8),Ne.sasi,u*.55,.32+s/2,.36,0,0,u>0?1:-1).updateMatrix()});let l=.7+s;K(t,ai(bi([[-1.64,l],[1.52,l],[1.7,l+.16],[1.68,l+.5],[1.62,l+.6,1.5,l+.62],[.95,l+.7],[-.4,l+.7],[-.42,l+.66],[-1.66,l+.66]]),1.6,.07),a),K(t,st(1.12,.05,1.28,.02),Ne.ic,-1.04,l+.655,0),[-1,1].forEach(u=>K(t,st(1.26,.13,.13,.05),a,-1.02,l+.68,u*.72)),K(t,st(.12,.13,1.5,.05),a,-1.6,l+.68,0),K(t,st(3.1,.12,1.66,.05),o,-.06,l+.06,0),[-r,r].forEach(u=>[-1,1].forEach(f=>{let m=ai(bi([[-.62,0],[-.5,.26],[-.36,.34],[.36,.34],[.5,.26],[.62,0],[.48,0],[.32,.18],[-.32,.18],[-.48,0]]),.26,.03);K(t,m,o,u,l-.02,f*.86)})),K(t,st(.55,.08,.72,.03),o,1.22,l+.68,0,0,0,-.1);let h=l+.66,p=.72;K(t,ai(bi([[-.36,h],[-.3,h+p],[.56,h+p],[1,h]]),1.34,.02),Ne.cam),K(t,st(1.02,.1,1.46,.05),a,.12,h+p+.02,0),[-1,1].forEach(u=>{K(t,st(.12,p,.1,.03),a,-.33,h+p/2,u*.67,0,0,-.08),K(t,st(.09,p,.09,.03),a,.24,h+p/2,u*.67),K(t,st(.1,.85,.1,.03),a,.8,h+p/2,u*.67,0,0,.55),K(t,st(.12,.16,.18,.04),o,.82,h+.12,u*.86),K(t,st(.16,.04,.04,.015),Ne.krom,.02,l+.5,u*.82),K(t,at(.055,.055,.8,12),Ne.krom,-.55,l+1,u*.62),K(t,at(.055,.055,.22,12),Ne.krom,-.62,l+1.46,u*.62,0,0,.7),K(t,at(.045,.045,.95,10),Ne.siyah,-1.06,l+.98,u*.55,0,0,-.95)}),K(t,st(.07,p,1.3,.02),a,-.35,h+p/2-.2,0),Mh(t,.12,h+.02),i.desen!=="goz"&&i.desen!=="dedektif"&&(K(t,st(.08,.06,1.1,.02),Ne.siyah,.52,h+p+.1,0),[-.42,-.14,.14,.42].forEach(u=>{K(t,at(.1,.08,.1,16),Ne.siyah,.54,h+p+.2,u,0,0,-Math.PI/2),K(t,at(.08,.08,.02,16),Ne.far,.6,h+p+.2,u,0,0,-Math.PI/2)})),K(t,st(.06,.26,.8,.02),Ne.siyah,1.68,l+.36,0);for(let u=0;u<3;u++)K(t,st(.04,.03,.76,.01),Ne.krom,1.71,l+.28+u*.08,0);if([-.57,.57].forEach(u=>{K(t,st(.08,.2,.26,.04),Ne.far,1.68,l+.38,u),K(t,st(.06,.16,.2,.03),Ne.stop,-1.65,l+.42,u)}),K(t,st(.16,.16,1.64,.06),Ne.sasi,1.72,l+.06,0),K(t,st(.14,.16,1.5,.05),Ne.sasi,-1.7,l+.06,0),i.desen==="cizgi"&&(Un(t,.8,u=>{u.fillStyle=i.renk2,u.beginPath(),u.moveTo(-80,54+s*50),u.lineTo(40,54+s*50),u.lineTo(81,60+s*50),u.lineTo(81,66+s*50),u.lineTo(36,62+s*50),u.lineTo(-80,62+s*50),u.fill()}),K(t,st(.62,.02,.2,.01),c,1.25,l+.735,0,0,0,-.1),K(t,st(.9,.02,.24,.01),c,.08,h+p+.07,0)),i.desen==="goz"){let u=_s(.72,.12,.62).normalize();[-.4,.4].forEach(f=>{let m=_s(.32,h+p+.24,f);K(t,new qt(.31,22,14,0,Math.PI*2,0,Math.PI*.62),a,m.x-.05,m.y-.02,m.z,0,0,.55),K(t,new qt(.27,24,16),Ne.beyaz,m.x,m.y,m.z),K(t,new qt(.15,18,12),Ne.goz,m.x+u.x*.155,m.y+u.y*.155,m.z+u.z*.155),K(t,new qt(.035,10,8),Ne.beyaz,m.x+u.x*.29+.02,m.y+.1,m.z+u.z*.29)}),Un(t,.8,f=>{let m=s*50;f.fillStyle=i.renk2,f.beginPath(),f.moveTo(-80,46+m),f.quadraticCurveTo(0,56+m,80,46+m),f.lineTo(80,42+m),f.lineTo(-80,42+m),f.fill(),[[-64,64,6],[-46,58,4],[-30,66,5],[-12,60,3.5]].forEach(([M,v,b])=>{f.beginPath(),f.arc(M,v+m,b,0,7),f.fill()}),f.strokeStyle="#2f6b33",f.lineWidth=3.4,f.lineCap="round",f.beginPath(),f.arc(56,72+m,17,Math.PI*1.08,Math.PI*1.85),f.stroke(),f.fillStyle="#f2a9a0",f.beginPath(),f.arc(34,68+m,4,0,7),f.fill()})}if(i.desen==="bulut"&&(Un(t,.8,u=>{let f=s*50;u.fillStyle="#ffffff",[[-50,50,1],[10,54,1.15],[58,48,.8]].forEach(([m,M,v])=>{zi(u,m,M+f,8*v),zi(u,m-9*v,M-2+f,5.5*v),zi(u,m+10*v,M-1.5+f,6*v),u.fillRect(m-13*v,M-7.5*v+f,27*v,6*v)})}),[[1.2,.24,.1],[1.42,-.2,.12]].forEach(([u,f,m])=>K(t,new qt(m*1.6,14,8).scale(1.3,.25,1),c,u,l+.74,f,0,0,-.1))),i.desen==="kaplan"&&(Un(t,.8,u=>{let f=s*50;u.fillStyle=i.renk2;for(let m=0;m<8;m++){let M=-72+m*20,v=m%2;u.beginPath(),u.moveTo(M,(v?67:41)+f),u.lineTo(M+9,(v?67:41)+f),u.lineTo(M+7,(v?47:60)+f),u.fill()}}),[.98,1.2,1.42].forEach((u,f)=>K(t,st(.09,.02,.9-f*.16,.01),c,u,l+.745-f*.02,0,0,0,-.1)),[-.2,.1,.4].forEach(u=>K(t,st(.1,.02,.9,.01),c,u,h+p+.07,0)),[-.5,.5].forEach(u=>K(t,new vn(.17,.32,4),a,-.25,h+p+.2,u))),i.desen==="yildiz"&&(Un(t,.8,u=>{let f=s*50;u.fillStyle=i.renk2,[[-60,54,9],[-34,50,5],[-10,56,8],[18,50,5],[46,55,9],[70,49,5]].forEach(([m,M,v])=>Kf(u,m,M+f,v))}),[-1,1].forEach(u=>{K(t,at(.15,.15,.9,16),c,-1.15,l+.95,u*.3,0,0,Math.PI/2),K(t,new vn(.15,.3,16),Ea(i.jant),-.55,l+.95,u*.3,0,0,-Math.PI/2)})),i.desen==="ayi"&&([-.48,.48].forEach(u=>{K(t,new qt(.23,18,12),a,-.12,h+p+.2,u),K(t,new qt(.13,14,10),c,.02,h+p+.21,u)}),K(t,new qt(.2,16,12).scale(.7,.7,1.1),Ne.goz,1.74,l+.6,0),Un(t,.8,u=>{let f=s*50;u.fillStyle=i.renk2,[-52,0,50].forEach(m=>{zi(u,m,49+f,6.5),[-7,0,7].forEach(M=>zi(u,m+M,59+f-Math.abs(M)*.3,2.9))})})),i.desen==="uyari"&&(Un(t,.8,u=>{let f=s*50;u.save(),u.beginPath(),u.rect(-80,44+f,160,13),u.clip(),u.fillStyle="#6b6a66";for(let m=0;m<12;m++)u.beginPath(),u.moveTo(-92+m*16,44+f),u.lineTo(-84+m*16,44+f),u.lineTo(-74+m*16,57+f),u.lineTo(-82+m*16,57+f),u.fill();u.restore()}),K(t,ai(bi([[0,-.3],[.34,-.42],[.42,-.36],[.16,-.18],[.1,.12],[.24,.5],[.14,.54],[-.02,.2]]),2.3,.02),Ft(11112261,{roughness:.85}),2.02,l-.1,0),[-.6,.6].forEach(u=>K(t,st(.7,.12,.12,.03),o,1.75,l+.02,u)),K(t,st(.5,.3,1,.06),o,-1.1,l+.84,0)),i.desen==="elmas"){Un(t,.8,f=>{let m=s*50;f.fillStyle=i.renk2,[-56,-28,0,28,56].forEach((M,v)=>{let b=v%2?7:11;f.beginPath(),f.moveTo(M,54+b+m),f.lineTo(M+b*.8,54+m),f.lineTo(M,54-b+m),f.lineTo(M-b*.8,54+m),f.fill()})});let u=Ft(12178406,{roughness:.3,metalness:.15,flatShading:!0});[[-1.05,0,.42],[-1.36,.36,.26],[-.8,-.38,.28],[-1.4,-.3,.22]].forEach(([f,m,M])=>K(t,new is(M,0).scale(.75,1.25,.75),u,f,l+.72+M,m)),K(t,new is(.17,0),u,1.52,l+.86,0)}if(i.desen==="lav"){Un(t,.8,m=>{let M=s*50;[["#d98a45",0],["#e6bb74",5]].forEach(([v,b])=>{m.fillStyle=v,m.beginPath(),m.moveTo(-80,42+M);for(let A=0;A<9;A++)m.lineTo(-74+A*18,(A%2?53:65)-b*1.6+M);m.lineTo(80,42+M),m.fill()})});let u=Ft(7827820,{roughness:.9,flatShading:!0}),f=Ft(14256709,{roughness:.6});K(t,new Fi(.2,.6,.62,9),u,-1.05,l+.98,0),K(t,at(.17,.2,.06,9),f,-1.05,l+1.3,0),[.4,2.1,4.2].forEach(m=>K(t,st(.09,.4,.1,.03),f,-1.05+Math.cos(m)*.33,l+1.12,Math.sin(m)*.33,0,-m,.5))}if(i.desen==="pul"&&(Un(t,.8,u=>{let f=s*50;u.fillStyle=i.renk2;for(let m=0;m<2;m++)for(let M=0;M<9;M++)u.beginPath(),u.arc(-72+M*18+m*9,62-m*10+f,7.5,Math.PI,0),u.fill()}),[-.36,.36].forEach(u=>{K(t,new vn(.11,.55,10),Ne.beyaz,-.02,h+p+.27,u,0,0,.55),K(t,new qt(.17,16,12),Ne.beyaz,1.28,l+.82,u*.9),K(t,new qt(.085,12,8),Ne.goz,1.4,l+.86,u*.9+.05),K(t,new vn(.07,.2,8),Ne.beyaz,1.74,l+.12,u*.7,0,0,Math.PI)}),[[-.62,.3],[-.95,.36],[-1.3,.3]].forEach(([u,f])=>K(t,new vn(.16,f*1.5,4),c,u,l+.7+f*.7,0)),K(t,new vn(.2,1,10),a,-2.05,l+.62,0,0,0,1.1),K(t,new vn(.17,.3,4),c,-2.52,l+.9,0,0,0,.9),[-1,1].forEach(u=>K(t,ai(bi([[0,0],[-.25,.75],[-1.05,.95],[-.8,.55],[-.95,.35],[-.6,.25],[-.62,.05]]),.05,.01),c,-.5,l+.68,u*.76,u*.35))),i.desen==="dedektif"){Un(t,.8,f=>{let m=s*50;f.fillStyle=i.renk2,f.fillRect(-80,42+m,160,3),f.fillRect(-80,62+m,116,3),[-58,-22,14,50].forEach(M=>{f.beginPath(),f.ellipse(M,52+m,7,4.6,.3,0,7),f.fill(),[-7,-2.3,2.3,7].forEach((v,b)=>zi(f,M+v,58.6+m-Math.abs(v)*.25,1.9))})});let u=Ft(12755054,{roughness:.85});K(t,at(.62,.66,.06,28).scale(1.15,1,1),u,.12,h+p+.1,0),K(t,at(.36,.42,.36,24).scale(1.15,1,1),u,.12,h+p+.3,0),K(t,at(.425,.43,.09,24).scale(1.15,1,1),o,.12,h+p+.17,0),K(t,new ni(.33,.055,8,28),Ne.krom,-1.1,l+1.3,0,0,.4),K(t,at(.3,.3,.03,24),Ne.cam,-1.1,l+1.3,0,Math.PI/2,0,.4),K(t,at(.055,.065,.5,10),o,-1.1,l+.8,0)}let d=yr(t);e.add(d);let g=new Gt;[-r,r].forEach(u=>{K(g,at(.07,.07,1.7,12),Ne.sasi,u,0,0,Math.PI/2),K(g,new qt(.19,16,12),Ne.sasi,u,0,0)}),e.add(yr(g));let _=yh(n,.66,i.jant,!0),x=[];return[-r,r].forEach(u=>[-1,1].forEach(f=>{let m=_.clone();m.position.set(u,0,f*.98),e.add(m),x.push(m)})),{kok:e,govde:d,tekerler:x,R:n,alev:Sh(e,-1.78,.98+s,.42)}}function yx(i){let e=new Gt,t=new Gt,n=i.teker*tt,r=55*tt,s=Ft(Ta(i.renk),{roughness:.6,metalness:.08}),a=Ft(i.renk2,{roughness:.6}),o=Ft(Ta(i.renk).multiplyScalar(.8),{roughness:.65}),c=u=>{let f=new gi;return f.moveTo(-r,-u),f.lineTo(r,-u),f.absarc(r,0,u,-Math.PI/2,Math.PI/2,!1),f.lineTo(-r,u),f.absarc(-r,0,u,Math.PI/2,Math.PI*1.5,!1),f};[-1,1].forEach(u=>{K(t,ai(c(n*.97),.52,.04),Ne.lastik,0,0,u*.86);for(let f=0;f<9;f++)[-1,1].forEach(m=>K(t,st(.12,.05,.56,.015),Ne.sasi,-r+f*r/4,m*n*.98,u*.86));for(let f=0;f<5;f++)[0,1].forEach(m=>{let M=-Math.PI/2+(f+.5)*Math.PI/5+(m?Math.PI:0);K(t,st(.05,.12,.56,.015),Ne.sasi,(m?-r:r)+Math.cos(M)*n*.98,Math.sin(M)*n*.98,u*.86,0,0,M)});K(t,st(3.5,.07,.62,.03),o,0,n+.08,u*.86)});let l=n+.04;K(t,ai(bi([[-1.6,.12],[1.35,.12],[1.85,.42],[1.45,l+.36],[-1.5,l+.36],[-1.72,.5]]),1.5,.05),s),K(t,ai(bi([[-.95,0],[.55,0],[.85,.2],[.5,.52],[-.75,.52],[-1.05,.25]]),1.24,.08),a,-.05,l+.36,0);let h=i.desen==="super";(h?[-.24,.24]:[0]).forEach(u=>{K(t,at(.1,.12,1.7,16),o,1.55,l+.64,u,0,0,-Math.PI/2),K(t,at(.15,.15,.3,16),o,2.35,l+.64,u,0,0,-Math.PI/2)}),h&&(Un(t,.75,u=>{u.fillStyle=i.jant;for(let f=0;f<7;f++)zi(u,-66+f*20,l*50+10,2.6)}),[-1,1].forEach(u=>{let f=new gi;for(let m=0;m<10;m++){let M=Math.PI/2+m*Math.PI/5,v=m%2?.1:.21;f[m?"lineTo":"moveTo"](Math.cos(M)*v,Math.sin(M)*v)}f.closePath(),K(t,new Ji(f,{depth:.04,bevelEnabled:!1}).translate(0,0,-.02),Ea(i.jant),-.2,l+.62,u*.65),K(t,st(.9,.26,.3,.06),o,-1,n+.24,u*.9)})),i.desen==="alev"&&Un(t,.75,u=>{[["#cf7a4c",0],["#e0b368",6]].forEach(([f,m])=>{u.fillStyle=f;let M=n*50-14;u.beginPath(),u.moveTo(-84+m,M);for(let v=0;v<5;v++){let b=-84+m+v*32;u.quadraticCurveTo(b+3,M+18,b+14,M+38-m*1.6),u.quadraticCurveTo(b+16,M+18,b+28,M+14),u.quadraticCurveTo(b+29,M+6,b+32,M)}u.fill()})}),i.id==="tank2"&&([-1,1].forEach(u=>{K(t,st(.55,.3,.26,.05),o,-1.2,n+.26,u*.92),K(t,at(.12,.12,.4,14),a,-.6,n+.24,u*.92,0,0,Math.PI/2)}),K(t,at(.16,.16,1.2,14),Ft(12032620,{roughness:.9}),-1.62,l+.5,0,Math.PI/2)),K(t,st(.3,.32,.5,.08),o,.75,l+.62,0),K(t,at(.3,.33,.12,20),o,-.35,l+.92,0),Mh(t,-.4,l+.95,.85),K(t,at(.015,.015,1.1,6),Ne.siyah,-.95,l+1.35,-.4),K(t,st(.34,.2,.02,.005),Ea("#E39A3B"),-.78,l+1.78,-.4),[-.5,.5].forEach(u=>{K(t,st(.1,.14,.2,.04),Ne.far,1.68,.62,u),K(t,at(.07,.07,.3,12),Ne.krom,-1.72,.55,u*.7,0,0,Math.PI/2)}),[[-.5,.28,.2],[.05,.2,.15],[-.85,.35,.12]].forEach(([u,f,m])=>[-1,1].forEach(M=>K(t,new qt(m,12,8).scale(1.3,.8,.12),o,u,l+.36+f,M*.63)));let p=yr(t);e.add(p);let d=new Gt,g=Ea(i.renk2);K(d,at(.33,.33,.1,22),g,0,0,0,Math.PI/2),K(d,at(.12,.12,.16,14),Ne.krom,0,0,0,Math.PI/2);for(let u=0;u<5;u++){let f=u*Math.PI*2/5;K(d,at(.045,.045,.13,8),Ne.siyah,Math.cos(f)*.22,Math.sin(f)*.22,0,Math.PI/2)}let _=yr(d),x=[];return[-r,0,r].forEach(u=>[-1,1].forEach(f=>{let m=_.clone();m.position.set(u,0,f*1.14),e.add(m),x.push(m)})),{kok:e,govde:p,tekerler:x,R:n,alev:Sh(e,-1.85,.55,.35)}}function Mx(i){let e=i.parca||{},t=new Gt,n=(e.yay?.34:0)+(e.teker?.1:0),r=new Gt,s=new Gt,a=i.teker*tt,o=55*tt,c=(e.teker?Math.max(24,i.teker-7)*tt:a)+.09,l=-.06;s.position.y=n,t.add(s);let h=Ft(Ta(i.renk),{roughness:.26,metalness:.08}),p=Ft(i.renk2,{roughness:.45}),d=new gi,g=Math.asin(-l/c),_=Math.cos(g)*c;d.moveTo(-1.7,l),d.lineTo(-o-_,l),d.absarc(-o,0,c,Math.PI+g,-g,!0),d.lineTo(o-_,l),d.absarc(o,0,c,Math.PI+g,-g,!0),d.lineTo(1.72,l),d.quadraticCurveTo(1.86,.02,1.84,.3),d.quadraticCurveTo(1.82,.56,1.55,.64),d.quadraticCurveTo(1.2,.78,.9,.82),d.lineTo(-1.1,.88),d.quadraticCurveTo(-1.6,.9,-1.76,.8),d.quadraticCurveTo(-1.86,.5,-1.8,.1),d.closePath(),K(s,ai(d,1.62,.08),h),K(s,st(3.3,.6,1,.05),Ne.ic,0,.28,0),K(s,st(1,.12,1.66,.04),p,0,0,0),K(s,ai(bi([[-1.12,.84],[-.78,1.42,-.2,1.42],[.35,1.42,.9,.8]]),1.26,.03),Ne.cam);let x=bi([[-1.24,.82],[-.86,1.5,-.2,1.5],[.42,1.5,1.02,.78]]),u=new Ki;u.moveTo(-.98,.9),u.quadraticCurveTo(-.7,1.38,-.28,1.39),u.lineTo(-.28,.9),u.closePath();let f=new Ki;f.moveTo(-.17,.9),f.lineTo(-.17,1.39),f.quadraticCurveTo(.3,1.36,.76,.88),f.closePath(),x.holes.push(u,f),[-1,1].forEach(b=>{K(s,ai(x,.1,.02),h,0,0,b*.62).updateMatrix()}),K(s,st(.95,.08,1.26,.035),h,-.24,1.43,0),Mh(s,-.12,.74,.92),(i.desen==="serit"||i.desen==="numara")&&[-.2,.2].forEach(b=>{K(s,st(.9,.02,.2,.01),p,-.24,1.475,b),K(s,st(.72,.02,.2,.01),p,1.23,.755,b,0,0,-.26),K(s,st(.5,.02,.2,.01),p,-1.44,.885,b)}),Un(s,.81,b=>{b.fillStyle=i.renk2,i.desen==="serit"&&(b.fillRect(-86,30.5,170,4.6),b.fillRect(-86,25.8,174,2.4)),i.desen==="yildiz"&&[[-84,37,4.5],[-22,32,4],[-8,21,6.5],[8,33,5],[22,18,4],[80,28,4]].forEach(([A,y,T])=>Kf(b,A,y,T)),i.desen==="arazi"&&(b.beginPath(),b.moveTo(-22,8),b.lineTo(-12,26),b.lineTo(-5,18),b.lineTo(6,34),b.lineTo(22,8),b.fill(),b.fillRect(-88,36,176,2.6)),i.desen==="numara"&&(b.fillRect(-86,32,170,3),zi(b,0,21,13),b.fillStyle="#2f3338",b.save(),b.translate(0,21),b.scale(1,-1),b.font="900 21px system-ui,-apple-system,sans-serif",b.textAlign="center",b.textBaseline="middle",b.fillText("7",0,1.5),b.restore()),i.desen==="nokta"&&[[-84,35],[-20,14],[-14,32],[0,22],[12,35],[20,13],[82,26],[-86,22],[44,36],[-44,38]].forEach(([A,y])=>zi(b,A,y,3.8)),i.desen==="ok"&&(b.fillRect(-86,28,128,4.5),b.beginPath(),b.moveTo(40,21),b.lineTo(76,30.2),b.lineTo(40,39.5),b.fill())}),(i.desen==="numara"||i.desen==="ok")&&(K(s,st(.34,.05,1.6,.02),p,-1.62,1.22,0,0,0,.12),[-.55,.55].forEach(b=>K(s,st(.1,.36,.05,.02),p,-1.58,1.04,b))),i.desen==="arazi"&&([-.48,.48].forEach(b=>K(s,at(.03,.03,1.1,8),Ne.siyah,-.24,1.56,b,0,0,Math.PI/2)),[-.6,-.24,.12].forEach(b=>K(s,at(.025,.025,1,8),Ne.siyah,b,1.57,0,Math.PI/2)),K(s,st(.5,.24,.6,.05),p,-.42,1.7,0),K(s,new ni(.26,.1,10,22),Ne.lastik,-1.92,.62,0,0,Math.PI/2),K(s,at(.05,.05,1.5,10),Ne.krom,1.93,.42,0,Math.PI/2)),i.desen==="nokta"&&([-.16,.16].forEach(b=>K(s,new qt(.15,14,10).scale(.5,.8,1.1),p,.02,1.56,b*1.3)),K(s,new qt(.08,12,8),p,.02,1.55,0)),[-.52,.52].forEach(b=>{K(s,st(.16,.16,.34,.06),Ne.far,1.74,.42,b,0,0,.15),K(s,st(.08,.14,.34,.03),Ne.stop,-1.8,.6,b),K(s,at(.055,.055,.16,12),Ne.krom,-1.84,.04,b*.6,0,0,Math.PI/2)}),K(s,st(.08,.16,.7,.03),Ne.siyah,1.83,.2,0),[-1,1].forEach(b=>{K(s,st(.14,.13,.2,.05),h,.68,.98,b*.78),K(s,st(.16,.035,.03,.01),Ne.krom,-.26,.76,b*.82)}),e.yay&&[-o,o].forEach(b=>[-.42,.42].forEach(A=>{K(t,at(.04,.04,.75,10),Ne.krom,b*.93,.26,A);for(let y=0;y<6;y++)K(t,new ni(.1,.026,6,14),Ne.yay,b*.93,.02+y*.085,A,Math.PI/2)})),n&&[-.36,.36].forEach(b=>K(t,st(2.6,.1,.1,.03),Ne.sasi,0,n-.1,b)),e.motor&&(K(s,st(.56,.2,.56,.05),Ne.sasi,1.16,.86,0),K(s,st(.44,.16,.46,.05),Ne.parca,1.12,1.02,0),[-.13,.13].forEach(b=>K(s,at(.09,.07,.14,14),Ne.parca,1.16,1.15,b)),[-1,1].forEach(b=>{K(s,at(.055,.055,1.3,12),Ne.parca,-.1,.1,b*.86,0,0,Math.PI/2),K(s,at(.055,.055,.3,12),Ne.parca,-.82,.2,b*.86,0,0,.8)})),e.demir&&([.1,.42].forEach(b=>K(s,at(.055,.055,1.5,10),Ne.parca,2.06,b,0,Math.PI/2)),[-.5,0,.5].forEach(b=>K(s,at(.05,.05,.62,10),Ne.parca,2.06,.32,b)),K(s,at(.05,.05,1.05,10),Ne.parca,2.03,.63,0,Math.PI/2),[-.45,.45].forEach(b=>K(s,st(.3,.08,.08,.02),Ne.sasi,1.92,.12,b)),[-1,1].forEach(b=>{K(s,at(.05,.05,.8,10),Ne.parca,-1,1.2,b*.52,0,0,.3),K(s,at(.045,.045,.75,10),Ne.parca,-1.38,1.18,b*.52,0,0,-.75)}),K(s,at(.05,.05,1.08,10),Ne.parca,-1.12,1.57,0,Math.PI/2));let m=yr(t);if(r.add(m),e.teker||e.yay){let b=new Gt;[-o,o].forEach(A=>{K(b,at(.065,.065,1.7,12),Ne.sasi,A,0,0,Math.PI/2),K(b,new qt(.15,14,10),Ne.sasi,A,0,0)}),r.add(yr(b))}let M=e.teker?yh(a,.56,i.jant,!0):yh(a,.36,i.jant,!1),v=[];return[-o,o].forEach(b=>[-1,1].forEach(A=>{let y=M.clone();y.position.set(b,0,A*(e.teker?1:.68)),r.add(y),v.push(y)})),{kok:r,govde:m,tekerler:v,R:a,alcak:!0,kal:n,alev:Sh(r,-1.9,.06+n,.31)}}var Yf={};function qf(i){let e=i.gor||i.id;return Yf[e]||(Yf[e]=i.tur==="araba"?Mx(i):i.tur==="tank"?yx(i):vx(i))}var Sx=["#8FA3B8","#C08A66","#7FAE92","#CDB367","#A08FC0","#C48C8C"];function bx(i,e){let t=new mt(i),n=t.clone().multiplyScalar(.72),r=fn([[Zt(1.5,.36,3,0,.37,0,5,2,8),t],[Zt(1.54,.1,3.06,0,.2,0,4,1,6),n],[new Fi(.72,1,.36,4,2).rotateY(Math.PI/4).scale(1.02,1,1.28).translate(0,.72,-.2),"#BFD6E2"],[Zt(1.06,.06,1.34,0,.92,-.2,4,1,4),t],...[-1,1].flatMap(l=>[[Zt(.06,.4,.08,l*.6,.73,-.2),t],[Zt(.3,.14,.06,l*.52,.42,1.52),"#F5EFD6"],[Zt(.26,.12,.06,l*.54,.42,-1.52),"#B8605A"],...[-.95,.95].map(h=>[new Fi(.21,.21,.2,14).rotateZ(Math.PI/2).translate(l*.68,.21,h),"#3A3A3D"])]),[Zt(.6,.12,.06,0,.4,1.52),"#4A4D52"],[Zt(1.5,.1,.12,0,.24,1.54),"#B9BEC4"],[Zt(.36,.1,.03,0,.26,1.61),"#F4F4EE"]]),s=r.attributes.position,a=new Float32Array(s.count*3),o=_s(),c=(l,h,p)=>Math.sin(l*7.1+p*4.3+e)*.5+Math.sin(p*8.7-l*3.1+h*5+e*2)*.5;for(let l=0;l<s.count;l++){o.fromBufferAttribute(s,l);let h=c(o.x,o.y,o.z);a[l*3]=o.x*.05+h*.03,a[l*3+1]=-o.y*.7+(o.y>.3?h*.045:0),a[l*3+2]=o.z*.05+h*.05}return r.morphAttributes.position=[new xn(a,3)],r.morphTargetsRelative=!0,r.boundingSphere=new di(_s(0,.4,0),2.1),r}var Zf=[{gok:["#8fc6ea","#c6e4f4","#e4f1f3"],sis:12769760,yer:["#86b862","#6fa350","#a4c873"],yol:["#c39a6b","#a57d52"],dag:["#9CC3A0","#A9CBB0","#8FB99A"],cicek:["#F6D35E","#F3F1EA","#E9A0B4","#B7A2DA"],toz:13217414,bitki:"cayir"},{gok:["#a9cfe0","#e8dcc0","#f0e2c6"],sis:14667956,yer:["#d3ae77","#c9a26b","#d9b782"],yol:["#c49869","#b1865a"],dag:["#D9B48A","#CFA57C","#E0C09A"],cicek:["#E9A05E","#D98484","#F3E3B0","#C9B36A"],toz:14269580,bitki:"col"},{gok:["#9dbdd6","#c9dce8","#dbe6ec"],sis:12899036,yer:["#bccad5","#b1c1ce","#c4d1db"],yol:["#b7aca0","#a89d92"],dag:["#B4C8D8","#C3D3DF","#A6BCCE"],cicek:["#C3D3DF","#B9CBDA","#CBD8E2","#D3DEE6"],toz:13358814,bitki:"kar"},{gok:["#86c3df","#c0e2ee","#e3f0f0"],sis:12572378,yer:["#cdb988","#c4ae7d","#b7ba7f"],yol:["#c7a67a","#b89467"],dag:["#A3C6B4","#B4D0BE","#93BAA8"],cicek:["#F3F1EA","#E9A0B4","#F6D35E","#E9A05E"],toz:14469018,bitki:"sahil"},{gok:["#a3b9c9","#cbd6dc","#dde1e0"],sis:12897230,yer:["#a79d8c","#9b9182","#a0a383"],yol:["#9a8c7c","#897b6d"],dag:["#A8A297","#B7B1A5","#99948B"],cicek:["#F6D35E","#C9B36A","#E3DCCB","#B7A2DA"],toz:12168862,kaya:"#9C9283",bitki:"ocak"}];function Jf(i,e){let t=new Pl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=pr,t.toneMapping=ha,t.toneMappingExposure=.6;let n=new Yi,r=new _n(34,1,2,190),s=new ds(t),a=s.fromScene(new Ul,.04).texture;s.dispose(),n.environment=a,n.environmentIntensity=.38,n.add(new ss(15398143,10128754,1.65));let o=new as(16773334,1.4);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:60}),o.shadow.bias=-6e-4,o.shadow.normalBias=.04,n.add(o,o.target);let c=1,l=1,h=1,p=null,d=null,g=null,_=0,x=0,u=0,f=0,m=[1.5,1.2,1,.8,.8],M=0,v=0,b=0;function A(){t.setPixelRatio(Math.min(window.devicePixelRatio||1,m[M])),t.setSize(c,l,!1),o.castShadow=M<4}function y(J){if(v++,b+=J,v<90)return;let k=b/v;v=0,b=0,k>.025&&M<m.length-1&&(M++,A())}function T(J,k){c=J,l=k,h=Math.max(.42,Math.min(l/720,c/620)),r.aspect=c/l,r.updateProjectionMatrix(),A()}let D=null,w=0,P=60,U=J=>e.zemin(g,J/tt)*tt;function X(J){let k=Math.max(0,Math.min(D.length-1.001,(J/tt-w)/P)),oe=Math.floor(k);return D[oe]+(D[oe+1]-D[oe])*(k-oe)}let I=[];function z(J,k){for(let oe of I)if(J>oe[0]&&J<oe[2])return Math.min(k,oe[1]+(oe[3]-oe[1])*(J-oe[0])/(oe[2]-oe[0]));return k}function H(J,k){let oe=U(J),C=Math.abs(k);if(C<=2.45)return oe;if(k>0)return z(J,oe)-(k-2.5)*.36-Math.max(0,k-9)*1.2;let Ze=vh(2.5,13,C),ve=Math.sin(J*.21+k*.13)*.9+Math.sin(J*.083-k*.21+2)*1.3,rt=z(J,oe),le=rt+(X(J)-rt)*Ze+ve*vh(8,30,C)+Math.max(0,C-26)*.07;return V===null?le:le+(Math.min(le,V-1.5)-le)*vh(15,30,C)}let V=null,te=!1,W=[];function Q(J,k,oe){if(g=J,!p||p.userData.no!==J.no){p&&(n.remove(p),p.traverse(C=>{C.geometry&&C.geometry.dispose(),C.isInstancedMesh&&C.dispose(),C.material&&(C.material.map&&C.material.map.dispose(),C.material.dispose())})),D=[],w=-2200;for(let C=w;C<J.bitis+4200;C+=P){let Ze=0;for(let ve=-12;ve<=12;ve++)Ze+=e.zemin(J,C+ve*75);D.push(Ze/25*tt)}I=[];for(let C=1;C<J.pts.length-2;C++){let Ze=J.pts[C-1],ve=J.pts[C],rt=J.pts[C+1],le=J.pts[C+2];Math.abs(rt[0]-ve[0]-30)<.5&&Math.abs(rt[1]-ve[1]+10)<.5&&I.push([Ze[0]*tt,Ze[1]*tt,le[0]*tt,le[1]*tt])}V=Zf[J.tema].bitki==="sahil"?Math.min(...D)-.6:null,p=ae(J),p.userData.no=J.no,n.add(p)}J.arabalar.forEach((C,Ze)=>{p.userData.hurda[Ze].userData.c=C,p.userData.hurda[Ze].morphTargetInfluences[0]=0}),J.altinlar.forEach(C=>{C.t3=0}),p.userData.altinSay=-1,Ce.forEach(C=>{C.visible=!1}),p.userData.kopru.visible=!e.ezebilir(k),p.userData.hizli.visible=k.tur==="araba",te=k.tur==="tank",p.userData.varil.visible=p.userData.tahta.visible=te,W=J.hedefler.map(()=>0),me(0,!0),Ae.forEach(C=>{C.visible=!1}),d&&n.remove(d.kok),d=qf(k),n.add(d.kok),_=oe.x,x=oe.y,u=0,f=0,Xe=At=qe=0,v=b=0}function ae(J){let k=new Gt,oe=Wf(77+J.no),C=Zf[J.tema],Ze=-34,ve=J.bitis*tt+52,rt=document.createElement("canvas");rt.width=4,rt.height=256;let le=rt.getContext("2d"),Ye=le.createLinearGradient(0,0,0,256);C.gok.forEach((B,pe)=>Ye.addColorStop([0,.55,1][pe],B)),le.fillStyle=Ye,le.fillRect(0,0,4,256);let Ue=new Qr(rt);Ue.colorSpace=An,n.background&&n.background.dispose(),n.background=Ue,n.fog=new Kr(C.sis,20,125),Ce.forEach(B=>B.material.color.set(C.toz));let Ke=[16,9,6.5,4.6,3.4,2.7,2.5,2.4,1.35,1.1,.6,0,-.6,-1.1,-1.35,-2.4,-2.5,-2.7,-3.6,-5.2,-7.5,-11,-16,-24,-36,-56,-90],R=[];for(let B=Ze;B<=ve;B+=.28)R.push(B);J.pts.forEach(B=>{let pe=B[0]*tt;pe>Ze&&pe<ve&&R.push(pe)}),R.sort((B,pe)=>B-pe);let S=R.filter((B,pe)=>!pe||B-R[pe-1]>.02),[G,fe,se,ge,Me]=[...C.yer,...C.yol].map(B=>new mt(B)),Z=new mt,ie=Ke.length,be=160,L=new sn({vertexColors:!0,map:gs(256,256,(B,pe,ze)=>{let ht=B.createImageData(pe,ze),lt=Wf(5);for(let ct=0;ct<pe*ze;ct++){let Ge=222+lt()*33;ht.data.set([Ge,Ge,Ge,255],ct*4)}B.putImageData(ht,0,0),B.globalAlpha=.1;for(let ct=0;ct<260;ct++)B.fillStyle=ct%2?"#fff":"#777",B.beginPath(),B.ellipse(lt()*pe,lt()*ze,2+lt()*7,1+lt()*4,lt()*3,0,7),B.fill()})});L.map.wrapS=L.map.wrapT=Wr;for(let B=0;B<S.length-1;B+=be){let pe=Math.min(S.length-1,B+be),ze=pe-B+1,ht=[],lt=[],ct=[],Ge=[],Nt=[];for(let pn=0;pn<ze;pn++)for(let On=0;On<ie;On++){let Dn=S[B+pn],mn=Ke[On],vs=H(Dn,mn);ht.push(Dn,vs,mn),ct.push(Dn/3,mn/3);let gn=.3,Ti=-(H(Dn+gn,mn)-H(Dn-gn,mn))/(2*gn),Sr=-(H(Dn,mn+gn)-H(Dn,mn-gn))/(2*gn),Bl=Math.hypot(Ti,1,Sr);lt.push(Ti/Bl,1/Bl,Sr/Bl);let kl=Math.abs(mn),zl=Math.sin(Dn*.5+mn*.9)*.5+Math.sin(Dn*.17-mn*.33)*.5;if(kl<2.45?Z.copy(ge).lerp(Me,kl>.5&&kl<1.3?.75:.15+.2*Math.abs(zl)):Z.copy(G).lerp(zl>0?se:fe,Math.abs(zl)*.55),Ge.push(Z.r,Z.g,Z.b),pn<ze-1&&On<ie-1){let br=pn*ie+On;Nt.push(br,br+ie,br+1,br+1,br+ie,br+ie+1)}}let kt=new jt;kt.setAttribute("position",new yt(ht,3)),kt.setAttribute("normal",new yt(lt,3)),kt.setAttribute("uv",new yt(ct,2)),kt.setAttribute("color",new yt(Ge,3)),kt.setIndex(Nt);let bn=new wt(kt,L);bn.receiveShadow=!0,k.add(bn)}let re=new sn({vertexColors:!0}),ne=new Ut,Se=new Yn,_e=new qn;function he(B,pe,ze,ht){let lt={};ze.forEach(ct=>{let Ge=Math.floor(ct[0]/34);(lt[Ge]=lt[Ge]||[]).push(ct)}),Object.values(lt).forEach(ct=>{let Ge=new mi(B,pe,ct.length);ct.forEach(([Nt,kt,bn,pn=1,On=0,Dn=0,mn,vs=1],gn)=>{_e.set(0,On,Dn),Se.setFromEuler(_e),ne.compose(_s(Nt,kt,bn),Se,_s(pn*vs,pn,pn)),Ge.setMatrixAt(gn,ne),mn&&Ge.setColorAt(gn,Z.set(mn))}),Ge.castShadow=!!ht,Ge.receiveShadow=!!ht,Ge.computeBoundingSphere(),k.add(Ge)})}if(V!==null){let B=new wt(new ti(ve-Ze+240,130).rotateX(-Math.PI/2).translate((Ze+ve)/2,V,-82),new sn({color:9680313}));k.add(B)}let we=[],Qe=[],de=[];for(let B=1;B<J.pts.length-1;B++){let pe=J.pts[B-1],ze=J.pts[B],ht=J.pts[B+1],lt=J.pts[B+2];if(Math.abs(ht[0]-ze[0]-30)>.5||Math.abs(ht[1]-ze[1]+10)>.5)continue;let ct=pe[0]*tt,Ge=pe[1]*tt,Nt=ze[0]*tt,kt=ze[1]*tt,bn=ht[0]*tt,pn=ht[1]*tt,On=Math.hypot(Nt-ct,kt-Ge),Dn=Math.atan2(kt-Ge,Nt-ct),mn=Math.round(On/.34);for(let gn=0;gn<mn;gn++){let Ti=(gn+.5)/mn,Sr=new un(On/mn*.93,.06,4.98);Sr.rotateZ(Dn),Sr.translate(ct+(Nt-ct)*Ti,Ge+(kt-Ge)*Ti-.012,0),we.push([Sr,gn%2?"#c89a62":"#bf9058"])}let vs=bi([[ct,Ge-.02],[Nt,kt-.05],[bn,pn-.04],[lt[0]*tt,lt[1]*tt-.03],[lt[0]*tt,lt[1]*tt-.5],[ct,Ge-.5]]);[-1,1].forEach(gn=>{Qe.push([new Ji(vs,{depth:.12,bevelEnabled:!1}).translate(0,0,gn*2.54-.06),"#5b93bd"]);let Ti=new un(On,.16,.16);Ti.rotateZ(Dn),Ti.translate((ct+Nt)/2,(Ge+kt)/2+.03,gn*2.54),de.push([Ti,"#f3e7cc"])})}if(we.length){let B=new wt(fn([...we,...Qe,...de]),re);B.receiveShadow=!0,B.castShadow=!0,k.add(B)}let et=[],ot=[],Re=4;for(let B=Ze+2;B<ve-2;B+=Re){let pe=H(B,-3.1),ze=H(B+Re,-3.1),ht=Math.hypot(Re,ze-pe),lt=Math.atan2(ze-pe,Re);et.push([B,pe+.32,-3.1]),[.28,.55].forEach(ct=>ot.push([B+Re/2,(pe+ze)/2+ct,-3.1,1,0,lt,null,ht]))}let St=new sn({color:12160866});he(new un(.16,.95,.16),St,et),he(new un(1,.1,.07),St,ot);let Ht=fn([[at(.16,.24,1,7).translate(0,.5,0),"#80603F"],...[0,1,2].map(B=>[new vn(1.25-B*.32,1.5,9).translate(0,1.6+B*.85,0),B%2?"#5E9A5A":"#549050"])]),N=(B,pe,ze,ht,lt)=>[new $i(B,1).translate(pe,ze,ht),lt],$=fn([[at(.17,.26,1.7,7).translate(0,.85,0),"#8A6846"],N(1.15,0,2.4,0,"#78B457"),N(.8,.8,2.05,.25,"#6CA84E"),N(.82,-.75,2.15,.2,"#83BD61"),N(.7,.1,3.1,-.1,"#8AC468")]),xe=fn([N(.42,0,.25,0,"#74AE55"),N(.32,.4,.18,.1,"#69A34C"),N(.3,-.36,.17,.06,"#80B860")]),it=fn([[at(.015,.02,.26,4).translate(0,.13,0),"#5E9A48"],[new $i(.085,0).scale(1,.6,1).translate(0,.28,0),"#ffffff"]]),dt=B=>Math.abs(B-3)>9&&Math.abs(B-J.bitis*tt)>10,Pt=[],vt=[],Ct=[],Kt=[],Qt=[];for(let B=Ze;B<ve;B+=1.15){let pe=oe()<.6,ze=pe?-13-oe()*34:-6.2-oe()*7,ht=B+oe();!pe&&(oe()<.45||!dt(ht))||(oe()<.42?Pt:vt).push([ht,H(ht,ze)-.08,ze,.8+oe()*.75,oe()*6])}for(let B=Ze;B<ve;B+=1.3){let pe=oe()<.7?-3.9-oe()*4:5.2+oe()*3;(dt(B)||pe>0)&&Ct.push([B,H(B,pe)-.05,pe,.7+oe()*.7,oe()*6])}let Pn=C.cicek;for(let B=Ze;B<ve;B+=.4){let pe=oe()<.5?-3.5-oe()*3:3+oe()*4;Kt.push([B,H(B,pe)-.02,pe,.8+oe()*.6,0,0,Pn[Math.floor(oe()*4)]])}for(let B=Ze;B<ve;B+=1.7){let pe=oe()<.5?-2.75:2.75+oe();Qt.push([B+oe(),H(B,pe),pe,.12+oe()*.2,oe()*6,oe(),null,1.3])}let Mn=Ol(G),oi=B=>{let pe=B.attributes.color;for(let ze=0;ze<pe.count;ze++){Z.fromBufferAttribute(pe,ze);let ht=Ol(Z),lt=Math.min(3,(ht+(Mn-ht)*.85)/Math.max(.02,ht));Z.multiplyScalar(lt);let ct=Math.max(Z.r,Z.g,Z.b);ct>1&&Z.multiplyScalar(1/ct),pe.setXYZ(ze,Z.r,Z.g,Z.b)}return B},Ln=new sn({vertexColors:!0,flatShading:!0,emissive:2106396}),Sn=C.bitki,rr=()=>fn([[new fr(1.1,0).scale(1.2,.8,1).translate(0,.5,0),C.kaya||C.dag[0]],[new fr(.7,0).translate(1.1,.3,.4),C.kaya||C.dag[2]]]),Aa=()=>fn([[new Zi(.3,2.2,4,9).translate(0,1.3,0),"#7FA873"],...[-1,1].flatMap(B=>[[new Zi(.17,.5,3,8).rotateZ(Math.PI/2).translate(B*.5,1.2+B*.25,0),"#76A06B"],[new Zi(.17,.7,3,8).translate(B*.82,1.65+B*.25,0),"#7FA873"]])]),wa=()=>fn([[at(.16,.24,1,7).translate(0,.5,0),"#7A6350"],...[0,1,2].flatMap(B=>[[new vn(1.25-B*.32,1.5,9).translate(0,1.6+B*.85,0),"#6F9A88"],[new vn(.85-B*.22,1.02,9).translate(0,1.87+B*.85,0),"#DCE6EC"]])]),Ra=()=>fn([...[0,1,2,3].map(B=>[at(.13,.17,.95,7).rotateZ(-.08*B).translate(.03*B*B,.45+B*.88,0),B%2?"#A98660":"#9A7853"]),...[0,1,2,3,4,5,6].map(B=>[new vn(.3,1.9,4).scale(1,1,.3).translate(0,.95,0).rotateZ(-1.85).rotateY(B*.9).translate(.3,3.75,0),B%2?"#6FA85C":"#7DB56A"])]),xs=Sn==="col"?Aa():Sn==="kar"?wa():Sn==="sahil"?Ra():Sn==="ocak"?rr():Ht,Mr=Sn==="col"||Sn==="ocak"?rr():Sn==="kar"?wa():Sn==="sahil"?Ra():$,E=Sn==="cayir"?B=>B:B=>B.filter((pe,ze)=>ze%5<3),F=B=>V===null?B:B.filter(pe=>pe[2]>-16);oi(xs),Mr!==xs&&oi(Mr),oi(xe),he(xs,Ln,F(E(Pt))),he(Mr,Ln,F(E(vt))),Sn!=="kar"&&(he(xe,Ln,Sn==="cayir"?Ct:Ct.filter((B,pe)=>pe%3===0)),he(it,re,Sn==="cayir"?Kt:Kt.filter((B,pe)=>pe%3===0))),he(new fr(1,0),new sn({color:11117979,flatShading:!0}),Qt);let j=[],Y=C.dag;for(let B=Ze-60;B<ve+60;B+=13){let pe=9+oe()*12,ze=-88-oe()*30;j.push([new $i(1,2).scale(14+oe()*12,pe,10).translate(B+oe()*8,X(B)-1.5,ze),Y[Math.floor(oe()*3)]])}k.add(new wt(fn(j),re));let q=[];for(let B=Ze-40;B<ve+60;B+=24){let pe=X(Math.max(Ze,Math.min(ve,B)))+15+oe()*10,ze=-105-oe()*20,ht=1.5+oe()*1.3;[[0,0,3],[3,-.4,2.3],[-3,-.5,2.2],[1.2,1.3,2.2],[5.2,-.9,1.5]].forEach(([lt,ct,Ge])=>q.push([new $i(Ge*ht,2).scale(1.15,.72,.8).translate(B+lt*ht,pe+ct*ht,ze),"#ffffff"]))}k.add(new wt(fn(q),new sn({vertexColors:!0,emissive:10335426,emissiveIntensity:.55,fog:!1})));let Pe=fn([[new Zi(.2,.26,3,8).translate(0,.3,0),"#ffffff"]]),We=new qt(.17,10,8),Ie=["#E8913A","#4A8FD1","#5BB25E","#8D6CC9","#F0B23C","#D98484","#EDE6D6"],Oe=["#F0CDA8","#DDB08A","#B98560","#8E6244"],Je=[],gt=[],xt=[];[[3.2,"DEV TEKER \u015EOV","#2d4a6b"],[J.bitis*tt-.6,"B\u0130T\u0130\u015E","#3a7a44"]].forEach(([B,pe,ze])=>{let ht=H(B,-6.2)-.1,lt=11;for(let Ge=0;Ge<4;Ge++){xt.push([Zt(lt,.55+Ge*.62,1,B,ht+(.55+Ge*.62)/2-.4,-5.2-Ge),Ge%2?"#C9B591":"#D6C4A2"]);for(let Nt=-lt/2+.5;Nt<lt/2-.3;Nt+=.68){if(oe()<.1)continue;let kt=B+Nt+Ge%2*.25,bn=ht+.15+Ge*.62;Je.push([kt,bn,-5.2-Ge,1,0,0,Ie[Math.floor(oe()*7)]]),gt.push([kt,bn+.76,-5.2-Ge,1,0,0,Oe[Math.floor(oe()*4)]])}}[-1,1].forEach(Ge=>xt.push([Zt(.22,6.2,.22,B+Ge*5.2,ht+2.7,-8.9),"#8A8F96"]));let ct=new wt(new ti(9.6,1.7),new sn({map:gs(1024,180,(Ge,Nt,kt)=>{Ge.fillStyle=ze,Ge.fillRect(0,0,Nt,kt),Ge.strokeStyle="#f6e7c4",Ge.lineWidth=10,Ge.strokeRect(9,9,Nt-18,kt-18),Ge.fillStyle="#fff4d6",Ge.font="900 104px system-ui,-apple-system,sans-serif",Ge.textAlign="center",Ge.textBaseline="middle",Ge.fillText(pe,Nt/2,kt/2+6)})}));ct.position.set(B,ht+4.9,-8.76),k.add(ct),xt.push([Zt(9.9,2,.16,B,ht+4.9,-8.88),"#E8DCC0"])});let He={};J.isaret.forEach(B=>{let pe=B.tur==="nitro"?"N\u0130TRO":B.tur==="super"?"N\u0130TRO + ZIPLA":null;if(!pe)return;let ze=(B.x-(B.tur==="nitro"?620:330))*tt,ht=H(ze,-3.9);He[pe]=He[pe]||new sn({map:gs(512,160,(ct,Ge,Nt)=>{ct.fillStyle="#3f6f9c",ct.fillRect(0,0,Ge,Nt),ct.strokeStyle="#f3e7cc",ct.lineWidth=10,ct.strokeRect(9,9,Ge-18,Nt-18),ct.fillStyle="#fff4d6",ct.font="900 "+(pe.length>6?58:92)+"px system-ui,-apple-system,sans-serif",ct.textAlign="center",ct.textBaseline="middle",ct.fillText(pe,Ge/2,Nt/2+4)})});let lt=new wt(new ti(3.2,1),He[pe]);lt.position.set(ze,ht+2.1,-3.82),k.add(lt),xt.push([Zt(3.36,1.14,.1,ze,ht+2.1,-3.9),"#E8DCC0"],[Zt(.14,1.9,.14,ze-1.2,ht+.7,-3.92),"#8A8F96"],[Zt(.14,1.9,.14,ze+1.2,ht+.7,-3.92),"#8A8F96"])});let bt=k.userData.kopru=new Gt,Vt=[],Ot=B=>(e.zemin(J,B)+e.kopruYuk(J,B))*tt;if(k.add(bt),J.siralar.forEach(([B,pe])=>{let ze=B-e.KOPRU_EGIM,ht=pe+e.KOPRU_EGIM,lt=Math.round((ht-ze)/17);for(let Ge=0;Ge<lt;Ge++){let Nt=ze+(ht-ze)*Ge/lt,kt=ze+(ht-ze)*(Ge+1)/lt,bn=Ot(Nt),pn=Ot(kt),On=Math.hypot((kt-Nt)*tt,pn-bn);Vt.push([new un(On*.95,.08,2.3).rotateZ(Math.atan2(pn-bn,(kt-Nt)*tt)).translate((Nt+kt)/2*tt,(bn+pn)/2-.04,0),Ge%2?"#c89a62":"#bf9058"])}let ct=Math.round((pe-B+6)/86);for(let Ge=0;Ge<=ct;Ge++){let Nt=B-3+Ge*86,kt=e.zemin(J,Nt)*tt,bn=Ot(Nt)-kt;[-1,1].forEach(pn=>Vt.push([Zt(.1,bn,.14,Nt*tt,kt+bn/2-.06,pn*1.05),"#a97c4b"]))}}),Vt.length){let B=new wt(fn(Vt),re);B.castShadow=B.receiveShadow=!0,bt.add(B)}let Dt=k.userData.hizli=new Gt;k.add(Dt);let en=null,Ve=[];J.isaret.forEach(B=>{if(B.tur!=="duz")return;let pe=B.x*tt,ze=H(pe,-3.9);en=en||new sn({map:gs(512,160,(lt,ct,Ge)=>{lt.fillStyle="#4d8a63",lt.fillRect(0,0,ct,Ge),lt.strokeStyle="#f3e7cc",lt.lineWidth=10,lt.strokeRect(9,9,ct-18,Ge-18),lt.fillStyle="#fff4d6",lt.font="900 74px system-ui,-apple-system,sans-serif",lt.textAlign="center",lt.textBaseline="middle",lt.fillText("HIZLI GE\xC7",ct/2,Ge/2+4)})});let ht=new wt(new ti(3.2,1),en);ht.position.set(pe,ze+2.1,-3.82),Dt.add(ht),Ve.push([Zt(3.36,1.14,.1,pe,ze+2.1,-3.9),"#E8DCC0"],[Zt(.14,1.9,.14,pe-1.2,ze+.7,-3.92),"#8A8F96"],[Zt(.14,1.9,.14,pe+1.2,ze+.7,-3.92),"#8A8F96"])}),Ve.length&&Dt.add(new wt(fn(Ve),re));let dn=fn([[at(.27,.27,.6,16),"#7C9BB0"],...[-.2,.2].map(B=>[at(.285,.285,.05,16).translate(0,B,0),"#93AEC0"])]),Lt=fn([[Zt(.12,1.3,.14,0,.65,0),"#A97C4B"],[at(.75,.75,.1,28).rotateZ(Math.PI/2).translate(0,1.5,0),"#D9C6A0"],...[[.56,"#C98F6A"],[.36,"#D9C6A0"],[.17,"#C98F6A"]].map(([B,pe],ze)=>[at(B,B,.12+ze*.015,24).rotateZ(Math.PI/2).translate(0,1.5,0),pe])]).rotateY(.75),li=J.hedefler.filter(B=>B.tur==="varil").length,nn=new sn({vertexColors:!0});k.userData.varil=new mi(dn,nn,Math.max(1,li*6)),k.userData.tahta=new mi(Lt,nn,Math.max(1,J.hedefler.length-li)),[k.userData.varil,k.userData.tahta].forEach(B=>{B.frustumCulled=!1,B.castShadow=B.receiveShadow=!0,k.add(B)});let Ei=J.bitis*tt,Vn=U(Ei);[-2.75,2.75].forEach(B=>{for(let pe=0;pe<10;pe++)xt.push([Zt(.34,.5,.34,Ei,Vn+.2+pe*.5,B),pe%2?"#6B7178":"#EFECE2"])});for(let B=0;B<12;B++)xt.push([Zt(.4,.5,.5,Ei,Vn+5.25,-2.75+B*.5),B%2?"#6B7178":"#EFECE2"]),B<9&&[0,1].forEach(pe=>xt.push([Zt(.45,.03,.52,Ei+pe*.45,Vn+.012,-2.08+B*.52),(B+pe)%2?"#7A7F85":"#EFECE2"]));let Jn=new wt(fn(xt),re);Jn.castShadow=Jn.receiveShadow=!0,k.add(Jn),he(Pe,re,Je),he(We,new sn,gt);let It=Sx.map(bx),rn=new xi({vertexColors:!0,flatShading:!0,roughness:.55,metalness:.1});k.userData.hurda=J.arabalar.map((B,pe)=>{let ze=new wt(It[B.renk],rn);return ze.position.set((B.x+B.w/2)*tt,e.zemin(J,B.x+B.w/2)*tt,(oe()-.5)*.25),ze.rotation.y=(pe%3===1?Math.PI:0)+(oe()-.5)*.05,ze.castShadow=ze.receiveShadow=!0,k.add(ze),ze});let Fn=Fl([at(.29,.29,.09,28).rotateX(Math.PI/2).toNonIndexed(),...[-1,1].flatMap(B=>{let pe=new gi;for(let ze=0;ze<10;ze++){let ht=Math.PI/2+ze*Math.PI/5,lt=ze%2?.075:.165;pe[ze?"lineTo":"moveTo"](Math.cos(ht)*lt,Math.sin(ht)*lt)}return pe.closePath(),[new ni(.265,.03,6,28).translate(0,0,B*.045).toNonIndexed(),new Ji(pe,{depth:.03,bevelEnabled:!1}).translate(0,0,B>0?.04:-.07)]})]),zt=new mi(Fn,Ft(15776830,{roughness:.42,metalness:.55}),Math.max(1,J.altinlar.length));return zt.frustumCulled=!1,zt.castShadow=!0,k.add(zt),k.userData.altin=zt,k.traverse(B=>{B!==k&&!B.isLight&&(B.updateMatrix(),B.matrixAutoUpdate=!1)}),k}let Le=gs(64,64,J=>{let k=J.createRadialGradient(32,32,2,32,32,31);k.addColorStop(0,"rgba(255,255,255,.9)"),k.addColorStop(.5,"rgba(255,255,255,.45)"),k.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=k,J.fillRect(0,0,64,64)}),Ce=[];for(let J=0;J<26;J++){let k=new Xs(new $r({map:Le,color:13217414,transparent:!0,opacity:0,depthWrite:!1}));k.visible=!1,k.userData={},n.add(k),Ce.push(k)}let ee=0;function Ee(J,k,oe,C,Ze,ve,rt){let le=Ce.find(Ye=>!Ye.visible);le&&(le.visible=!0,le.position.set(J,k,oe),le.userData={vx:C,vy:Ze,r:ve,t:0,omur:rt},le.material.opacity=0)}function Fe(J,k,oe,C){oe=C?Math.ceil(oe/2):oe;for(let Ze=0;Ze<oe;Ze++)Ee(J*tt+(Math.random()-.5)*2.2,k*tt+.1+Math.random()*.3,(Math.random()-.3)*2.4,(Math.random()-.5)*(C?.8:1.4),.35+Math.random()*.5,.5+Math.random()*.4,C?1.6:1.3)}let je=[[[-1.1,0],[1.1,0],[-1.66,1.36,.05],[1.6,1.3,.05],[-.62,2.2,.05],[.6,2.25,.05]],[[-1.1,0],[1.1,0],[-1.7,.85,.05],[1.7,.65,.05],[-.7,1.45,.05],[.3,1.45,.05]]],De={uzak:1.42,ky:3},Xe=0,At=0,qe=0,nt=new $t,ft=0;function ce(J,k){let oe=d.kok.position,C=p.userData.altin,Ze=0;g.altinlar.forEach((ve,rt)=>{ve.alindi&&(ve.t3=Math.min(1,(ve.t3||0)+J*2.2));let le=ve.x*tt;if(ve.t3>=1||Math.abs(le-_*tt)>26)return;let Ye=ve.t3||0;nt.position.set(le+(oe.x-le)*Ye,ve.y*tt+(oe.y-ve.y*tt)*Ye,0),nt.rotation.set(0,k?.35:.35+Math.sin(ft*1.3+rt*.5)*.7,0),nt.scale.setScalar(1-Ye*Ye),nt.updateMatrix(),C.setMatrixAt(Ze++,nt.matrix)}),C.count=Ze,C.instanceMatrix.needsUpdate=!0}let Te=[[-.58,.3],[0,.3],[.58,.3],[-.29,.9],[.29,.9],[0,1.5]];function me(J,k){let oe=k,C=0,Ze=0,ve=p.userData.varil,rt=p.userData.tahta;g.hedefler.forEach((le,Ye)=>{le.dev&&W[Ye]<1.6&&(W[Ye]=Math.min(1.6,W[Ye]+J),oe=!0)}),oe&&(g.hedefler.forEach((le,Ye)=>{let Ue=W[Ye],Ke=le.x*tt,R=le.dev||1;if(le.tur==="varil")Te.forEach(([S,G],fe)=>{let se=(.7+(fe*7+Ye*3)%5*.28)*R,ge=((fe*5+Ye)%4-1.5)*.45,Me=Ue*(1.6-Ue*.5)/1.28,Z=Ke+S+se*Me*1.1,ie=U(Z)+.28;nt.position.set(Z,Ue?Math.max(ie,U(Ke)+G+1.2*Ue-4.2*Ue*Ue):U(Ke)+G,ge*Me),nt.rotation.set(0,0,0),Ue&&nt.rotation.set(Math.min(1,Ue*2.2)*Math.PI/2,0,-se*Me*1.5,"YXZ"),nt.scale.setScalar(1),nt.updateMatrix(),ve.setMatrixAt(C++,nt.matrix)});else{let S=Math.min(1,Ue/.9);nt.position.set(Ke,U(Ke),0),nt.rotation.set(0,0,-R*S*S*(3-2*S)*1.45),nt.scale.setScalar(1),nt.updateMatrix(),rt.setMatrixAt(Ze++,nt.matrix)}}),ve.count=C,rt.count=Ze,ve.instanceMatrix.needsUpdate=rt.instanceMatrix.needsUpdate=!0)}let Ae=[0,1,2,3].map(()=>{let J=new wt(new qt(.15,14,10),Ne.sasi);return J.castShadow=!0,J.visible=!1,n.add(J),J});function ue(J,k,oe,C){ft+=J,C&&y(J);let Ze=k.x+Math.max(-60,Math.min(160,k.vx*.3)),ve=k.y+40,rt=Math.abs(ve-x),le=Math.max(0,k.y-e.zemin(g,k.x)-90);_+=(Ze-_)*Math.min(1,J*3),x+=(ve-x)*Math.min(1,J*((oe?De.ky:3.4)+Math.max(0,rt-60)*.045)),At+=((k.nitroAcik?1:0)-At)*Math.min(1,J*4),qe+=(Math.min(.34,le/750)+(oe?.05:.1)*At-qe)*Math.min(1,J*1.6);let Ye=l/h*tt*De.uzak*(1+qe),Ue=Ye/2/Math.tan(r.fov*Math.PI/360),Ke=_*tt,R=x*tt,S=.2,G=.2,fe=Ye*(c/l)*(c<l?.08:.1),se=-Ye*.02;r.position.set(Ke+fe+Math.sin(G)*Ue,R+se+Math.sin(S)*Ue,Math.cos(G)*Math.cos(S)*Ue),r.lookAt(Ke+fe,R+se,0);let ge=26/1024,Me=Math.round(Ke/ge)*ge,Z=Math.round(R/ge)*ge;o.target.position.set(Me+1,Z,0),o.position.set(Me-8,Z+20,13);let ie=Math.max(-14,Math.min(14,k.yay*.08))*tt,be=J>0?(k.vx-f)/J:0;f=k.vx,u+=((k.yerde?Math.max(-.05,Math.min(.05,be*7e-5))+(k.nitroAcik?.09:0):0)-u)*Math.min(1,J*5);let L=0,re=k.aci+(k.kegim||0),ne=Math.cos(re),Se=Math.sin(re),_e=(k.y+k.tumsek)*tt;je[d.alcak?1:0].forEach(([he,we,Qe])=>{we>1&&d.kal&&(we+=d.kal);let de=k.x*tt+he*ne-we*Se;L=Math.max(L,U(de)+(Qe||d.R)-(_e+he*Se+we*ne))}),Xe+=(L-Xe)*Math.min(1,J*(L>Xe?22:9)),d.kok.position.set(k.x*tt,_e+Xe,0),d.kok.rotation.set(0,k.fir-Math.sin(k.fir)*.35,re,"ZYX"),d.alev.visible=At>.03,d.alev.scale.set(Math.max(.01,At),.5+At*.5,.5+At*.5),d.alev.scale.z=1,te&&(me(J),Ae.forEach((he,we)=>{let Qe=k.mermi[we];he.visible=!!Qe,Qe&&he.position.set(Qe.x*tt,Qe.y*tt,0)})),d.govde.position.x=-.12*Math.sin(Math.PI*(k.tepme||0)),d.govde.position.y=ie,d.govde.rotation.z=u,d.tekerler.forEach(he=>{he.rotation.z=-(k.x*tt)/d.R}),p.userData.hurda.forEach(he=>{let we=he.userData.c,Qe=we.ezik?1-(1-we.t)*(1-we.t):0;he.morphTargetInfluences[0]=Qe}),ce(J,oe),ee+=J,C&&k.yerde&&Math.abs(k.vx)>160&&ee>(oe?.26:.16)&&(ee=0,Ee((k.x-60)*tt,k.y*tt-d.R+.15,.9+Math.random()*.4,k.vx*tt*.12,.35,.34,1.1)),Ce.forEach(he=>{if(!he.visible)return;let we=he.userData;if(we.t+=J,we.t>=we.omur){he.visible=!1;return}let Qe=we.t/we.omur;he.position.x+=we.vx*J,he.position.y+=we.vy*J,he.scale.setScalar(we.r*(1+Qe*1.8)),he.material.opacity=Math.min(1,Qe*6)*(1-Qe)*.4}),t.render(n,r)}let $e={};function ke(J,k){let oe=J.gor||J.id;if(!$e[oe]){let C=new Yi,Ze=d&&d.kok.parent,ve=qf(J);C.background=new mt(14478301),C.environment=a,C.environmentIntensity=.5,C.add(new ss(16777215,10127978,1.1));let rt=new as(16773334,2.4);rt.position.set(3,7,6),rt.castShadow=!0,rt.shadow.mapSize.set(1024,1024),Object.assign(rt.shadow.camera,{left:-4,right:4,top:4,bottom:-4}),rt.shadow.normalBias=.03,C.add(rt);let le=new wt(new Js(30,32),new sn({color:13483674}));le.rotation.x=-Math.PI/2,le.position.y=-ve.R,le.receiveShadow=!0,C.add(le),C.fog=new Kr(14478301,14,26),ve.kok.position.set(0,0,0),ve.kok.rotation.set(0,0,0),ve.alev.visible=!1,ve.govde.position.y=ve.govde.position.x=0,ve.govde.rotation.z=0,C.add(ve.kok);let Ye=new _n(28,380/220,.5,60);Ye.position.set(4.4,2.3,6.9),Ye.lookAt(0,J.tur==="araba"?.42+(ve.kal||0)*.6:.78,0),t.setPixelRatio(1),t.setSize(380,220,!1),t.render(C,Ye);let Ue=document.createElement("canvas");Ue.width=380,Ue.height=220,Ue.getContext("2d").drawImage(i,0,0),$e[oe]=Ue,C.remove(ve.kok),rt.dispose(),le.geometry.dispose(),Ze&&d===ve&&n.add(ve.kok),A()}k.getContext("2d").drawImage($e[oe],0,0)}return i.addEventListener("webglcontextlost",J=>{J.preventDefault(),document.getElementById("hata").style.display="flex"}),{boyut:T,bolumKur:Q,ciz:ue,toz:Fe,resim:ke,bilgi:()=>({kal:M,cagri:t.info.render.calls,ucgen:t.info.render.triangles,geo:t.info.memory.geometries,doku:t.info.memory.textures})}}(function(){var i=function(N){return document.getElementById(N)},e=0,t=0,n=null;try{n=Jf(i("sahne"),Et)}catch(N){window.console&&console.warn(N),i("yukl").style.display="none",i("hata").style.display="flex";return}function r(){e=window.innerWidth,t=window.innerHeight,n.boyut(e,t)}window.addEventListener("resize",function(){r(),Se=!0}),r();var s="dt3d_kayit",a="dt3d_kayit_yedek",o=Et.ARACLAR,c=Et.BOLUM_SAYISI;function l(N){try{return JSON.parse(localStorage.getItem(N))}catch{return null}}var h=Et.birlestir(l(s),l(a));Et.HAZIR.forEach(function(N){h.sahip.indexOf(N)<0&&h.sahip.push(N)}),o.indexOf(h.secili)<0&&(h.secili="turuncu");var p=Et.eskiyeHediye((l(s)||l(a)||(h.parca={}),h));function d(){try{var N=JSON.stringify(h);localStorage.setItem(s,N),localStorage.setItem(a,N)}catch{}}d();var g="dt3d_ayar",_=Object.assign({ses:1,muzik:!0,anlat:!0,sakin:!0},l(g)||{}),x=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function u(){return _.sakin||x}function f(){try{localStorage.setItem(g,JSON.stringify(_))}catch{}}var m=[0,.18,.4],M=["\u{1F507} Kapal\u0131","\u{1F508} K\u0131s\u0131k","\u{1F509} Orta"],v=null,b=null,A=null,y=null;function T(){if(v){v.state==="suspended"&&v.resume();return}try{v=new(window.AudioContext||window.webkitAudioContext)}catch{return}b=v.createGain(),b.connect(v.destination),A=v.createGain(),A.connect(b),y=v.createGain(),y.connect(b),D()}function D(){v&&(b.gain.setTargetAtTime(m[_.ses],v.currentTime,.1),A.gain.setTargetAtTime(_.muzik?.55:0,v.currentTime,.2),y.gain.setTargetAtTime(1,v.currentTime,.05))}function w(N,$,xe,it,dt,Pt){var vt=v.createOscillator(),Ct=v.createGain();vt.type=it,vt.frequency.value=N,vt.connect(Ct),Ct.connect(Pt||y),Ct.gain.setValueAtTime(1e-4,$),Ct.gain.exponentialRampToValueAtTime(dt,$+.02),Ct.gain.exponentialRampToValueAtTime(1e-4,$+xe),vt.start($),vt.stop($+xe+.05)}var P=null;function U(N,$,xe,it,dt){if(!P){P=v.createBuffer(1,v.sampleRate,v.sampleRate);for(var Pt=P.getChannelData(0),vt=0;vt<Pt.length;vt++)Pt[vt]=Math.random()*2-1}var Ct=v.createBufferSource(),Kt=v.createBiquadFilter(),Qt=v.createGain();Ct.buffer=P,Kt.type="lowpass",Kt.frequency.value=it,Ct.connect(Kt),Kt.connect(Qt),Qt.connect(dt||y),Qt.gain.setValueAtTime(xe,N),Qt.gain.exponentialRampToValueAtTime(1e-4,N+$),Ct.start(N),Ct.stop(N+$+.05)}var X={dosya:null,notalar:[[330,0,.5,"square",.12],[415,0,.5,"square",.1]]},I={ezme:function(){if(v){var N=v.currentTime;U(N,.35,.5,700),w(110,N,.25,"triangle",.35)}},altin:function(){if(v){var N=v.currentTime;w(988,N,.12,"sine",.18),w(1319,N+.07,.18,"sine",.15)}},inis:function(){if(v){var N=v.currentTime;U(N,.25,.35,400)}},takla:function(){if(v){var N=v.currentTime;[523,659,784,1047].forEach(function($,xe){w($,N+xe*.09,.22,"triangle",.2)})}},top:function(){if(v){var N=v.currentTime;U(N,.4,.4,320),w(82,N,.3,"triangle",.4)}},alkis:function(){if(v)for(var N=v.currentTime,$=0;$<14;$++)U(N+.15+$*.085+Math.random()*.04,.09,.1+.06*Math.sin($/13*Math.PI),2600)},korna:function(){if(v){if(X.dosya){var N=new Audio(X.dosya);N.volume=Math.min(1,m[_.ses]*2);var $=N.play();$&&$.catch&&$.catch(function(){});return}var xe=v.currentTime;X.notalar.forEach(function(it){w(it[0],xe+it[1],it[2],it[3],it[4])})}},nitro:function(){if(v){var N=v.currentTime;U(N,.9,.22,900),w(150,N,.7,"triangle",.16)}},firil:function(){if(v){var N=v.currentTime;[659,784,988].forEach(function($,xe){w($,N+xe*.07,.18,"sine",.16)})}},satin:function(){if(v){var N=v.currentTime;[392,523,659,784,1047].forEach(function($,xe){w($,N+xe*.1,.3,"triangle",.2)})}},bitis:function(){if(v){var N=v.currentTime;[523,523,659,784,659,784,1047].forEach(function($,xe){w($,N+xe*.13,.25,"triangle",.2)})}}},z=null,H=null;function V(){if(!(!v||z)){z=v.createOscillator(),H=v.createGain();var N=v.createBiquadFilter();N.type="lowpass",N.frequency.value=300,z.type="sawtooth",z.frequency.value=45,z.connect(N),N.connect(H),H.connect(y),H.gain.value=1e-4,z.start()}}function te(){if(z){try{z.stop()}catch{}z=null,H=null}}function W(N,$){if(z){var xe=v.currentTime;z.frequency.setTargetAtTime(40+Math.min(700,Math.abs(N))*.09+($?12:0),xe,.1),H.gain.setTargetAtTime($?.07:.035,xe,.15)}}var Q={zaman:0,adim:0,aktif:!1,parca:null},ae=[[0,2,4,7,9],[0,2,4,5,7,9,11],[0,3,5,7,10],[0,2,4,7,9]];function Le(N){var $=Et.rng(N),xe=[196,220,247,262,294][Math.floor($()*5)],it=ae[Math.floor($()*ae.length)],dt=104+Math.floor($()*28),Pt=[0,3,4,0,5,3,4,4].map(function(){return[0,3,4,5][Math.floor($()*4)]});Pt[0]=0;for(var vt=[],Ct=0;Ct<32;Ct++)vt.push($()<.62?it[Math.floor($()*it.length)]+($()<.25?12:0):null);var Kt=Math.floor($()*3);return{kok:xe,gam:it,tempo:dt,akor:Pt,mel:vt,bateri:Kt,melTip:$()<.5?"triangle":"square"}}function Ce(N){v&&(Q.parca=Le(N),Q.adim=0,Q.zaman=v.currentTime+.15,Q.aktif=!0)}function ee(){Q.aktif=!1}function Ee(){if(!(!v||!Q.aktif||!_.muzik))for(var N=Q.parca,$=60/N.tempo/2;Q.zaman<v.currentTime+.25;){var xe=Q.zaman,it=Q.adim,dt=Math.floor(it/8)%8,Pt=N.akor[dt],vt=N.kok*Math.pow(2,[0,2,4,5,7,9][Pt%6]/12);it%4===0&&w(vt/2,xe,$*3.5,"triangle",.22,A);var Ct=N.mel[it%32];(Ct!==null&&it%2===0||Ct!==null&&N.tempo<115)&&w(vt*Math.pow(2,Ct/12),xe,$*1.6,N.melTip,N.melTip==="square"?.05:.11,A),N.bateri>0&&it%4===0&&U(xe,.08,.12,200,A),N.bateri>1&&it%4===2&&U(xe,.05,.06,4e3,A),Q.zaman+=$,Q.adim++}}var Fe={basla:["Motorlar haz\u0131r m\u0131? Hadi gidelim!","G\xF6steri ba\u015Fl\u0131yor!","Kemerler tak\u0131ld\u0131, yola \xE7\u0131k\u0131yoruz!","Seyirciler seni bekliyor!","Bug\xFCn \xE7ok g\xFCzel bir g\xFCn, haydi s\xFCr!","Kemer tamam, kask tamam, kuyruk da tamam! Hadi!","Teker teker de\u011Fil, dev teker dev teker!","Bug\xFCn \xE7amur bizden korksun!","\xDC\xE7, iki, bir... Gaz!","Hurda arabalar titriyor, sen geliyorsun!","Hav hav! Yani hadi gidelim!","Motor g\xFCrl\xFCyor, ben de kuyruk sall\u0131yorum!","Bu yolda bizi kimse durduramaz!","Seyirciler patlam\u0131\u015F m\u0131s\u0131rlar\u0131n\u0131 haz\u0131rlad\u0131!","Kamyon parl\u0131yor, s\xFCr\xFCc\xFC haz\u0131r, g\xF6steri ba\u015Flas\u0131n!","Bak bakal\u0131m bu b\xF6l\xFCmde neler var!","G\xF6zlerini yoldan ay\u0131rma, ben de ay\u0131rmayaca\u011F\u0131m!"],ezme:["Ezdin!","\xC7at\u0131r \xE7at\u0131r!","Hurda araba d\xFCmd\xFCz oldu!","Bir tane daha!","Krak! Harika!","Ezme ustas\u0131!","Pat! Araba g\xF6zleme oldu!","Bu arabadan art\u0131k tost olur!","K\u0131rt k\u0131rt k\u0131rt!","Hurda araba: ah! Kamyon: hah!","D\xFCmd\xFCz, t\u0131pk\u0131 k\xE2\u011F\u0131t gibi!","Bir daha, bir daha!","Ezdik ge\xE7tik!","Ooo, bu sesi \xE7ok sevdim!","Hurdac\u0131 amca \xE7ok sevinecek!","Araba dedi ki: Bana da m\u0131?","Tekerin alt\u0131nda ne vard\u0131 \xF6yle?","Ezme \u015Fampiyonu geliyor!","\xC7\u0131t\u0131r \xE7\u0131t\u0131r, kurabiye gibi!","Bir hurda daha tarihe kar\u0131\u015Ft\u0131!"],takla:["Takla! Muhte\u015Fem!","Vay, bir tur d\xF6nd\xFCn!","Seyirciler alk\u0131\u015Fl\u0131yor!","Bu taklaya bay\u0131ld\u0131m!","U\xE7an kamyon!","D\xFCnya bir d\xF6nd\xFC, sen bir d\xF6nd\xFCn!","Havada pervane gibisin!","Benim bile ba\u015F\u0131m d\xF6nd\xFC!","Takla ustas\u0131 sahnede!","Kuyru\u011Fumu kovalar gibi d\xF6nd\xFCn!","Ters, d\xFCz, yine d\xFCz! Bravo!","Kamyon u\xE7tu, kamyon d\xF6nd\xFC, kamyon kondu!","O ne \xF6yle, ku\u015F mu, u\xE7ak m\u0131? Kamyon!","Seyirciler aya\u011Fa kalkt\u0131!","Bu takla ders kitab\u0131na girer!","Yuvarlak yuvarlak, harika!","Ooo, tam tur!"],ciftTakla:["\u0130ki takla! \u0130nan\u0131lmaz!","\xC7ift takla! \u015Eampiyon!","Bu bir rekor olabilir!","\u0130ki tur! Ba\u015F\u0131m f\u0131r\u0131l f\u0131r\u0131l!","\xC7ift takla, \xE7ifte alk\u0131\u015F!","Bunu g\xF6ren bir daha g\xF6rmek ister!","Kamyon de\u011Fil, sanki topa\xE7!","\u0130ki kere d\xF6nd\xFCn, iki kere alk\u0131\u015Fl\u0131yorum!","Hav hav hav! Bu inan\u0131lmazd\u0131!"],zipla:["U\xE7tun!","Ne g\xFCzel z\u0131plad\u0131n!","Havada s\xFCz\xFCl\xFCyorsun!","Y\xFCksek z\u0131plama!","Bulutlara az kald\u0131!","Hop! Havaday\u0131z!","Kanatlar\u0131n m\u0131 var senin?","U\xE7u\u015F ba\u015Far\u0131l\u0131!","Y\xFCkseklik \xE7ok g\xFCzel, ini\u015F de g\xFCzel olsun!","Z\u0131p z\u0131p, kurba\u011Fa gibi!","Rampa seni sevdi!","Bir ku\u015F el sallad\u0131 sana!","Havada biraz bekle, manzaraya bak!","Oha, ne kadar y\xFCksek!"],devrildi:["Ups! Sorun yok, kalk\u0131yoruz.","Hop! Kamyon hemen do\u011Fruldu.","Bir daha deneriz!","Hop! Kamyon biraz uyudu, \u015Fimdi uyand\u0131.","Ters d\xF6nd\xFCk ama dert de\u011Fil!","Kamyon yere bir \xF6p\xFCc\xFCk verdi!","Toz toprak, sorun yok, devam!","Kalk bakal\u0131m dev teker, kalk!","Her \u015Fampiyon bazen d\xFC\u015Fer, sonra kalkar!","Bu da bir hareket say\u0131l\u0131r!","Hi\xE7 \xF6nemli de\u011Fil, yola devam!"],temiz:["Tertemiz ini\u015F!","M\xFCkemmel ini\u015F!","T\xFCy gibi indin!","Pamuk gibi ini\u015F!","Tam on puan!","\u0130ni\u015F kusursuz, hav!","Sanki yere konan kelebek!","D\xF6rt teker birden, harika!"],bitis:["Biti\u015F \xE7izgisi! S\xFCpersin!","B\xF6l\xFCm tamam! \xC7ok iyi s\xFCrd\xFCn!","G\xF6steri bitti, herkes alk\u0131\u015Fl\u0131yor!","Biti\u015F! Kuyru\u011Fum durmadan sallan\u0131yor!","Yapt\u0131n! Herkes alk\u0131\u015Fl\u0131yor!","B\xF6l\xFCm cepte!","Biti\u015F \xE7izgisi seni bekliyordu!","Bu g\xF6steri \xE7ok e\u011Flenceliydi!","Kupalar, alk\u0131\u015Flar, konfeti gibi bir g\xFCn!","Bir b\xF6l\xFCm daha m\u0131? Bence evet!","S\xFCr\xFC\u015F harikayd\u0131, kamyon da \xE7ok mutlu!"],satin:["Yeni kamyon garajda!","Bu kamyon art\u0131k senin!","Harika se\xE7im!","Garaja yeni bir dev geldi!","Bunu s\xFCrmek i\xE7in sab\u0131rs\u0131zlan\u0131yorum!","Yeni teker, yeni macera!","Ooo, \xE7ok haval\u0131!","Bu ara\xE7la \xE7ok e\u011Flenece\u011Fiz!","Anahtar senin, yol senin!"],garaj:["Garaja ho\u015F geldin!","Bug\xFCn hangisini s\xFCrece\u011Fiz?","Hepsi parl\u0131yor, se\xE7mesi zor!","Bir kamyon se\xE7, yola \xE7\u0131kal\u0131m!","Garaj kokusu, motor kokusu!","Alt\u0131nlar\u0131n\u0131 say, belki yeni biri gelir!","Tank m\u0131, kamyon mu, araba m\u0131?","Bu garaj gittik\xE7e kalabal\u0131kla\u015F\u0131yor!"]},je={},De={},Xe=-99999,At={},qe=null;function nt(N){var $=Fe[N],xe=je[N];if(!xe||!xe.length){xe=je[N]=$.map(function(vt,Ct){return Ct});for(var it=xe.length-1;it>0;it--){var dt=Math.floor(Math.random()*(it+1)),Pt=xe[it];xe[it]=xe[dt],xe[dt]=Pt}xe.length>1&&xe[xe.length-1]===De[N]&&xe.unshift(xe.pop())}return De[N]=xe.pop()}function ft(N,$){var xe=performance.now();if(!Fe[N]||xe-Xe<($?1500:8e3))return!1;Xe=xe;var it=nt(N);return me(Fe[N][it]),_.anlat&&_.ses&&ce("../ses/oyun/kamyon_"+N+"_"+(it+1)+".mp3"),!0}function ce(N){if(!At[N])try{qe&&qe.pause();var $=new Audio(N);qe=$,$.volume=Math.min(1,m[_.ses]*2.2),$.onerror=function(){At[N]=1};var xe=$.play();xe&&xe.catch&&xe.catch(function(){})}catch{}}var Te=0;function me(N){var $=i("mesaj");$.textContent=N,$.style.opacity=1,Te=performance.now()}var Ae="menu",ue=null,$e=null,ke=null,J={gaz:!1,fren:!1,gosteri:!1,nitro:!1,firil:!1,ates:!1},k=null,oe=0,C=Math.min(c,h.enBolum);function Ze(N){return Et.KAMYONLAR.filter(function($){return $.id===N})[0]||Et.KAMYONLAR[0]}document.head.insertAdjacentHTML("beforeend","<style>#ates{right:calc(var(--p)*0.85 + 12px);background:#b0704a}#parca{justify-content:flex-start}#parcaResim{position:static;width:min(380px,80vw);height:auto;border-radius:18px}#parcaListe{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;width:min(820px,94vw)}#parcaListe .kart{width:auto}#parcaListe .im{font-size:34px;line-height:1.2}#parcaListe .ad{font-size:17px}@media(max-width:640px){#parcaListe{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-height:480px){#parcaResim{width:190px}}.kart .guc{font-size:15px;font-weight:800;color:#3a7a44}.kart button.kucuk{font-size:16px;padding:8px 12px}</style>"),document.body.insertAdjacentHTML("beforeend",'<div class="ped ust" id="ates">\u{1F3AF}<br>ATE\u015E</div><div class="ekran" id="parca"><h2 id="parcaBaslik"></h2><canvas id="parcaResim" width="380" height="220"></canvas><p class="para" id="parcaPara"></p><p id="parcaDurum"></p><div id="parcaListe"></div><div class="satir"><button class="yesil" id="parcaSur">Bunu s\xFCr</button><button class="gri" id="parcaKapat">\u2B05 Garaj</button></div></div>');var ve=null;function rt(N){ve=Ze(N),Ye("parca")}function le(){var N=ve,$=Et.donat(N,h),xe=0,it=i("parcaListe");it.innerHTML="",i("parcaBaslik").textContent="\u{1F527} "+N.ad,i("parcaPara").textContent="\u{1FA99} "+h.para,n.resim($,i("parcaResim")),Et.PARCA.forEach(function(dt){var Pt=Et.parcaVar(h,N.id,dt.id),vt=Et.parcaTakili(h,N.id,dt.id),Ct=h.para>=dt.fiyat;vt&&xe++;var Kt=document.createElement("div");Kt.className="kart"+(vt?" secili":""),Kt.innerHTML='<div class="im">'+dt.im+'</div><div class="ad">'+dt.ad+'</div><div class="bilgi">'+dt.not+"</div>";var Qt=document.createElement("button");Qt.className=vt?"gri":Pt||Ct?"turuncu":"gri",Qt.textContent=vt?"\xC7\u0131kar":Pt?"\u{1F527} Tak":"\u{1FA99} "+dt.fiyat+(Ct?" Al":""),Qt.disabled=!Pt&&!Ct,Qt.onclick=function(){var Pn=h.cikan[N.id]=h.cikan[N.id]||{};if(Et.parcaVar(h,N.id,dt.id))vt?Pn[dt.id]=1:delete Pn[dt.id],I.inis();else{if(h.para<dt.fiyat)return;h.para-=dt.fiyat,(h.parca[N.id]=h.parca[N.id]||{})[dt.id]=1,delete Pn[dt.id],I.satin()}d(),le()},Kt.appendChild(Qt),it.appendChild(Kt)}),i("parcaDurum").textContent=xe===4?"\u{1F4AA} D\xF6rt par\xE7a tamam! Bu araba art\u0131k hurdalar\u0131 ezer.":"\u{1F527} "+(4-xe)+" par\xE7a daha tak, hurdalar\u0131 ezsin!"}function Ye(N){["menu","bolumler","garaj","parca","ayarlar","durdu","sonuc"].forEach(function(xe){i(xe).classList.toggle("acik",xe===N)});var $=N==="oyun";i("hud").style.display=$||N==="durdu"?"flex":"none",["gaz","fren","gosteri","nitro","firil"].forEach(function(xe){i(xe).style.display=$?"flex":"none"}),i("ates").style.display=$&&ke&&ke.tur==="tank"?"flex":"none",i("korna").style.display=$?"block":"none",Ae=N,N==="menu"&&Ue(),N==="garaj"&&et(),N==="parca"&&le(),N==="bolumler"&&R(),N==="ayarlar"&&ot()}function Ue(){i("menuPara").textContent="\u{1FA99} "+h.para,i("oyna").textContent="B\xF6l\xFCm "+C+" \u25B6"}function Ke(N){return Et.TEMALAR[(N-1)%Et.TEMALAR.length].ad+(N>Et.TEMALAR.length?" 2":"")}function R(){var N=i("bolumListe");N.innerHTML="";for(var $=1;$<=c;$++)(function(xe){var it=xe<=h.enBolum,dt=document.createElement("button");dt.className="bolumK"+(it?xe===C?" yesil":"":" gri"),dt.disabled=!it,dt.innerHTML="<b>"+xe+"</b><span>"+Ke(xe)+"</span><i>"+(it?h.tam[xe]?"\u2B50 hepsi":"\u2728":"\u{1F512}")+"</i>",dt.onclick=function(){C=xe,S(xe)},N.appendChild(dt)})($)}function S(N){T(),C=N,ue=Et.bolumUret(N),ke=Et.donat(Ze(h.secili),h),$e=Et.kamyonYeni(ke),$e.y=Et.zemin(ue,$e.x)+ke.teker,k={atla:0,surat:0,vurus:0,hedef:0,carp:0,ezme:0,takla:0,zipla:0,altin:0,temiz:0,firil:0,tam:0},se=0,oe=0,n.bolumKur(ue,ke,$e),i("hudBolum").textContent=(e<520?"B":"B\xF6l\xFCm ")+N+(e<520?"":" \xB7 "+Ke(N)),Me(),Z=-1,Ye("oyun"),Ce(ue.muzik),V(),setTimeout(function(){ft("basla",!0)},400);var $=ke.tur==="tank"?"tank":Et.ezebilir(ke)?"":"araba",xe=_.ipucu=_.ipucu||{};$&&(xe[$]||0)<3&&(xe[$]=(xe[$]||0)+1,f(),setTimeout(function(){Ae==="oyun"&&me($==="tank"?"\u{1F3AF} ATE\u015E d\xFC\u011Fmesiyle hedefleri vur!":"\u{1F998} K\xF6pr\xFCde ZIPLA, arabalar\u0131n \xFCst\xFCnden u\xE7!")},3e3))}function G(){var N=Et.ODUL;return(ke.tur==="tank"?N.ezmeTank:N.ezme)+(ke.ezmeEk||0)}function fe(){var N=Et.ODUL;return k.atla*N.atla+k.surat*N.surat+k.vurus*G()+k.hedef*N.hedef+k.carp*N.carp+k.ezme*G()+k.takla*N.takla+k.zipla*N.zipla+k.altin*N.altin+k.firil*N.firil+k.tam*N.tam}var se=0;function ge(){if(k){var N=fe()-se;N>0&&(h.para+=N,h.kazanilan+=N,se+=N,d())}}function Me(){ge(),i("hudPara").textContent="\u{1FA99} "+h.para,k&&(i("hudAltin").textContent="\u2728 "+k.altin+"/"+ue.altinlar.length)}var Z=-1;function ie(){var N=Math.round($e.nitro*50)*2;N!==Z&&(Z=N,i("nitroDolu").style.height=N+"%")}function be(N,$){if(k){if(N==="zipla"){I.inis(),$.superz&&(I.nitro(),me("S\xFCper z\u0131plama!"));return}if(N==="nitro"){I.nitro();return}if(N==="ates"){I.top(),L($.x,$.y-10,2);return}if(N==="bos"){L($.x,Et.zemin(ue,$.x),3);return}N==="vurus"||N==="hedef"||N==="carp"?(k[N]++,I.ezme(),L($.x,Et.zemin(ue,$.x)+20,6),N!=="carp"&&((k.vurus+k.hedef)%3===0&&I.alkis(),performance.now()-Xe>2500&&me(N==="vurus"?"Tam isabet!":$.tur==="varil"?"Variller devrildi!":"Hedefi vurdun!"))):N==="atla"?(k.atla++,I.altin(),performance.now()-Xe>2500&&me("\xDCst\xFCnden u\xE7tun! \u{1F998}")):N==="surat"?(k.surat++,I.firil(),performance.now()-Xe>2500&&me("R\xFCzg\xE2r gibi ge\xE7tin! \u{1F4A8}")):N==="ezme"?(k.ezme++,I.ezme(),L($.araba.x+40,Et.zemin(ue,$.araba.x+40)+20,6),k.ezme%4===1&&ft("ezme")):N==="altin"?(k.altin++,I.altin(),k.altin===ue.altinlar.length&&(k.tam=1,h.tam[ue.no]=1,I.takla(),me("B\xFCt\xFCn alt\u0131nlar senin! \u2B50 +"+Et.ODUL.tam))):(N==="inis"||N==="devrildi")&&(I.inis(),L($e.x,Et.zemin(ue,$e.x),N==="inis"?5:8),$.firil>0&&(k.firil+=$.firil,I.firil(),$.takla||me($.firil>1?$.firil+" f\u0131r\u0131l!":"F\u0131r\u0131l f\u0131r\u0131l!")),$.takla>0?(k.takla+=$.takla,I.takla(),ft($.takla>1?"ciftTakla":"takla")||me($.takla>1?$.takla+" takla!":"Takla!"),$.firil>0?me("Takla + f\u0131r\u0131l! S\xFCper hareket!"):$.on&&me("\xD6n takla! Harika!")):$.firil>0?$.hava>.55&&k.zipla++:$.hava>.55&&(k.zipla++,N==="inis"&&ft($.temiz?"temiz":"zipla")),N==="devrildi"&&$.takla===0&&ft("devrildi"),N==="inis"&&$.temiz&&$.hava>.55&&k.temiz++),Me()}}function L(N,$,xe){n.toz(N,$,xe,u())}function re(){var N=Et.ODUL,$=fe()+N.bitis;ge(),h.para+=N.bitis,h.kazanilan+=N.bitis,h.ezilen+=k.ezme+k.vurus,h.takla+=k.takla,h.bolumBitti++,h.enBolum=Math.max(h.enBolum,Math.min(c,ue.no+1)),d();function xe(it,dt,Pt){return dt?"<tr><td>"+it+" \xD7 "+dt+"</td><td>\u{1FA99} "+dt*Pt+"</td></tr>":""}i("sonucTablo").innerHTML=(Et.ezebilir(ke)?"<tr><td>\u{1F697} Ezilen araba \xD7 "+k.ezme+"</td><td>\u{1FA99} "+k.ezme*G()+"</td></tr>":"")+xe("\u{1F998} \xDCst\xFCnden u\xE7ulan araba",k.atla,N.atla)+xe("\u{1F4A8} H\u0131zl\u0131 ge\xE7i\u015F",k.surat,N.surat)+xe("\u{1F3AF} Vurulan araba",k.vurus,G())+xe("\u{1F3AF} Vurulan hedef",k.hedef,N.hedef)+xe("\u{1F6E2}\uFE0F Devrilen hedef",k.carp,N.carp)+"<tr><td>\u{1F504} Takla \xD7 "+k.takla+"</td><td>\u{1FA99} "+k.takla*N.takla+"</td></tr><tr><td>\u{1F300} F\u0131r\u0131l \xD7 "+k.firil+"</td><td>\u{1FA99} "+k.firil*N.firil+"</td></tr><tr><td>\u{1F998} Z\u0131plama \xD7 "+k.zipla+"</td><td>\u{1FA99} "+k.zipla*N.zipla+"</td></tr><tr><td>\u2728 Alt\u0131n "+k.altin+"/"+ue.altinlar.length+"</td><td>\u{1FA99} "+k.altin*N.altin+"</td></tr>"+(k.tam?"<tr><td>\u2B50 B\xFCt\xFCn alt\u0131nlar</td><td>\u{1FA99} "+N.tam+"</td></tr>":"")+"<tr><td>\u{1F3C1} Biti\u015F \xF6d\xFCl\xFC</td><td>\u{1FA99} "+N.bitis+"</td></tr>",i("sonucToplam").textContent="+"+$+" alt\u0131n \xB7 Toplam \u{1FA99} "+h.para,i("sonraki").style.display=ue.no<c?"":"none",k=null,ee(),te(),Ye("sonuc"),I.bitis()}var ne=0,Se=!0;function _e(N){requestAnimationFrame(_e);var $=Math.min(.05,(N-ne)/1e3||.016);if(ne=N,Ee(),i("mesaj").style.opacity==="1"&&performance.now()-Te>1800&&(i("mesaj").style.opacity=0),Ae==="oyun"&&ue){for(var xe=3,it=0;it<xe&&Ae==="oyun";it++)he($/xe);Ae==="oyun"&&(W($e.vx,J.gaz||$e.nitroAcik),ie())}ue&&(Ae==="oyun"||Se)&&(n.ciz($,$e,u(),Ae==="oyun"),Se=Ae==="oyun")}function he(N){var $=oe?{dur:!0}:J;Et.adim(ue,$e,ke,$,N,be),!oe&&$e.x>=ue.bitis&&(oe=.001,I.bitis(),ft("bitis",!0)),oe&&(oe+=N,oe>1.6&&re())}var we=[],Qe=0;function de(){Qe=0;var N=we.shift();if(!N||Ae!=="garaj"){we=[];return}n.resim(N[0],N[1]),we.length&&(Qe=setTimeout(de,16))}function et(){we=[],i("garajPara").textContent="\u{1FA99} "+h.para+(p.length?" \xB7 \u{1F381} Arabalar\u0131na par\xE7alar hediye!":"");var N=i("garajListe");N.innerHTML="",o.map(Ze).forEach(function($){var xe=h.secili===$.id,it=document.createElement("div");it.className="kart"+(xe?" secili":"");var dt=document.createElement("canvas");dt.width=380,dt.height=220,it.appendChild(dt);var Pt=h.sahip.indexOf($.id)>=0,vt=Et.fiyat($),Ct=Pt?Et.donat($,h):$;we.push([Ct,dt]);var Kt=document.createElement("div");Kt.className="ad",Kt.textContent=($.tur==="tank"?"\u{1FA96} ":$.tur==="araba"?"\u{1F3CE}\uFE0F ":"")+$.ad,it.appendChild(Kt);var Qt=document.createElement("div");Qt.className="bilgi",Qt.textContent="H\u0131z "+"\u2605".repeat(Math.max(1,Math.round((Ct.hiz-440)/50)+1))+" \xB7 Takla "+"\u2605".repeat(Math.max(1,Math.round(($.donus-5.6)/.6)+1)),it.appendChild(Qt);var Pn=document.createElement("div");Pn.className="guc",Pn.textContent=$.tur==="tank"?"\u{1F3AF} Ate\u015F eder, ezer":Et.ezebilir(Ct)?"\u{1F4AA} Arabalar\u0131 ezer":"\u{1F998} Arabalar\u0131n \xFCst\xFCnden u\xE7ar",it.appendChild(Pn);var Mn=document.createElement("button");if(xe)Mn.textContent="\u2714 Se\xE7ili",Mn.className="gri",Mn.disabled=!0;else if(Pt)Mn.textContent="Bunu s\xFCr",Mn.className="yesil",Mn.onclick=function(){h.secili=$.id,d(),et()};else{var oi=h.para>=vt;Mn.textContent="\u{1FA99} "+vt+(oi?" Al":""),Mn.className=oi?"turuncu":"gri",Mn.disabled=!oi,Mn.onclick=function(){h.para<vt||h.sahip.indexOf($.id)>=0||(h.para-=vt,h.sahip.push($.id),h.secili=$.id,d(),I.satin(),ft("satin",!0),et())}}if(it.appendChild(Mn),Pt&&$.tur==="araba"){var Ln=document.createElement("button"),Sn=Et.PARCA.filter(function(rr){return Et.parcaTakili(h,$.id,rr.id)}).length;Ln.className="kucuk",Ln.textContent="\u{1F527} Par\xE7alar "+Sn+"/4",Ln.onclick=function(){rt($.id)},it.appendChild(Ln)}N.appendChild(it)}),Qe||(Qe=setTimeout(de,16))}function ot(){i("aSes").textContent=M[_.ses],i("aMuzik").textContent=_.muzik?"\u{1F3B5} A\xE7\u0131k":"\u{1F515} Kapal\u0131",i("aAnlat").textContent=_.anlat?"\u{1F5E3}\uFE0F A\xE7\u0131k":"\u{1F910} Kapal\u0131",i("aSakin").textContent=u()?"\u{1F319} A\xE7\u0131k":"Kapal\u0131",i("sakinNot").textContent=x?'Cihazda "Hareketi azalt" a\xE7\u0131k, sakin ekran hep a\xE7\u0131k kal\u0131r.':"Sakin ekran: daha az toz, daha yumu\u015Fak hareket.",i("hudSes").textContent=M[_.ses].split(" ")[0],i("menuSes").textContent=M[_.ses]}function Re(){_.ses=(_.ses+1)%3,f(),T(),D(),ot(),qe&&(!_.ses||!_.anlat)&&qe.pause()}i("aSes").onclick=Re,i("hudSes").onclick=Re,i("menuSes").onclick=Re,i("aMuzik").onclick=function(){_.muzik=!_.muzik,f(),D(),ot()},i("aAnlat").onclick=function(){_.anlat=!_.anlat,f(),ot(),qe&&(!_.ses||!_.anlat)&&qe.pause()},i("aSakin").onclick=function(){_.sakin=!_.sakin,f(),ot()},i("oyna").onclick=function(){S(C)},i("bolumAc").onclick=function(){T(),Ye("bolumler")},i("bolumKapat").onclick=function(){Ye("menu")},i("garajAc").onclick=function(){T(),Ye("garaj"),ft("garaj")},i("garajKapat").onclick=function(){Ye("menu")},i("parcaKapat").onclick=function(){Ye("garaj")},i("parcaSur").onclick=function(){h.secili=ve.id,d(),S(C)},i("ayarAc").onclick=function(){T(),Ye("ayarlar")},i("ayarKapat").onclick=function(){Ye("menu")},i("menuCik").onclick=i("durduCik").onclick=i("sonucCik").onclick=function(){location.href="../"},i("hudDur").onclick=function(){if(Ae==="oyun"){for(var N in J)J[N]=!1;Ye("durdu"),ee(),te()}},i("devam").onclick=function(){Ye("oyun"),Q.aktif=!0,Q.zaman=v?v.currentTime+.1:0,V()},i("bastan").onclick=function(){S(ue.no)},i("anaMenu").onclick=function(){ue=null,k=null,ee(),te(),Ye("menu")},i("sonraki").onclick=function(){S(Math.min(c,ue.no+1))},i("tekrar").onclick=function(){S(ue.no)},i("sonucGaraj").onclick=function(){ue=null,Ye("garaj")},i("sonucMenu").onclick=function(){ue=null,Ye("bolumler")},i("korna").addEventListener("pointerdown",function(N){N.preventDefault(),I.korna()});function St(N,$){var xe=i(N),it={};function dt(){J[$]=Object.keys(it).length>0,xe.classList.toggle("basili",J[$])}xe.addEventListener("pointerdown",function(Pt){Pt.preventDefault(),T(),it[Pt.pointerId]=1;try{xe.setPointerCapture(Pt.pointerId)}catch{}dt()}),["pointerup","pointercancel","lostpointercapture"].forEach(function(Pt){xe.addEventListener(Pt,function(vt){delete it[vt.pointerId],dt()})})}St("gaz","gaz"),St("fren","fren"),St("gosteri","gosteri"),St("nitro","nitro"),St("firil","firil"),St("ates","ates");var Ht={ArrowRight:"gaz",KeyD:"gaz",ArrowLeft:"fren",KeyA:"fren",ArrowUp:"gosteri",KeyW:"gosteri",ShiftLeft:"nitro",ShiftRight:"nitro",KeyN:"nitro",ArrowDown:"firil",KeyS:"firil",KeyF:"ates",Enter:"ates"};window.addEventListener("keydown",function(N){N.target&&N.target.closest&&N.target.closest("input,textarea,select")||N.code==="Enter"&&Ae!=="oyun"||(Ht[N.code]&&(J[Ht[N.code]]=!0,T(),N.preventDefault()),N.code==="Space"&&Ae==="oyun"&&I.korna())}),window.addEventListener("keyup",function(N){Ht[N.code]&&(J[Ht[N.code]]=!1)}),document.addEventListener("visibilitychange",function(){document.hidden&&Ae==="oyun"&&i("hudDur").onclick()}),document.addEventListener("gesturestart",function(N){N.preventDefault()}),["touchstart","touchmove"].forEach(function(N){document.addEventListener(N,function($){$.target&&$.target.closest&&($.target.closest(".ekran")&&!$.target.closest(".ped")||$.target.closest("#tgate,input,textarea,select"))||$.cancelable&&$.preventDefault()},{passive:!1})}),window.addEventListener("pagehide",function(){ge(),d()}),window.__DT={soz:nt,cumle:Fe,durum:function(){return{ekran:Ae,s:$e,sayac:k,kayit:h,ayar:_,bolum:ue}},sahne:n,girdi:J,CK:Et,basla:S,kare:function(N,$){for(var xe=0;xe<3&&Ae==="oyun";xe++)he(N/3);ue&&$&&n.ciz(N,$e,u(),!0)}},ot(),Ye("menu"),i("yukl").style.display="none",requestAnimationFrame(_e),window.DY&&DY.molaGoster&&DY.molaGoster()})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
