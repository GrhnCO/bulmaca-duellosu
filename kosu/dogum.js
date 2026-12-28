/* Bölüm: deniz kıyısında doğum günü. Rüzgâr parti eşyalarını uçurur; kumsalda koş, zıpla, topla.
   Sonra dev pinyata: tam önünden geçerken VUR. Şekerleri yakala, mumları üfle. Kaçan eşyayı anne baba yakalar, ceza yok. */
'use strict';
(function(){
if(typeof document==='undefined')return;
var P=null,ZE=640,PAR=6100,HIZ=300;
/* yoldaki engeller: kale, yengeç, top, dalga. k: kime takılır (anne baba da takılır) */
var EN=[{x:900,t:'kale'},{x:1500,t:'yengec',k:'baba'},{x:1980,t:'dalga',w:230},{x:2420,t:'kale',k:'anne'},{x:2860,t:'top'},{x:3260,t:'yengec'},{x:3440,t:'kale',k:'baba'},{x:3900,t:'dalga',w:300},{x:4320,t:'top',k:'anne'},{x:4640,t:'yengec'},{x:4830,t:'kale'},{x:5120,t:'dalga',w:260},{x:5480,t:'kale',k:'baba'}];
/* uçan eşyalar: y yerden yükseklik, v rüzgârla kaçma hızı */
var ES=[{x:620,y:60,v:0,b:'sapka',a:'Külahlar'},{x:1240,y:250,v:0,b:'bayrak',a:'Bayraklar'},{x:2140,y:90,v:120,b:'tabak',a:'Tabaklar'},{x:3060,y:265,v:60,b:'mum',a:'Mumlar'},{x:4020,y:240,v:150,b:'hediye',a:'Hediye'},{x:4960,y:275,v:120,b:'sopa',a:'Pinyata sopası'}];
var SAP={cocuk:['#4f86a0','#d8b552'],anne:['#7d9a62','#d9cfb8'],baba:['#b45a48','#d8b552']},FAZ=[[.26,1.5,.15],[.46,1.75,.16],[.64,2,.17]];
function yeni(){P={mod:'bekle',t:0,mt:0,x:120,v:0,ph:0,h:0,vh:0,yon:1,A:{x:-80,v:0,ph:1,h:0,vh:0,yon:1},B:{x:20,v:0,ph:2,h:0,vh:0,yon:1},cam:0,al:{},ay:{},en:{},to:0,sk:0,ucus:[],balon:null,ip:null,vur:0,va:9,sira:'cocuk',se:[],sey:0,muz:0,kon:[],ez:{}};window.__dg=P;kam(1);}
function soz(k,m,s){OKU.konus(P,k,m,s||2.2);}
function ipucu(m,s){P.ip={m:m,t:Math.max(s||3.4,OKU.sure(m))};}
function basla(){ORTAK.sesAc();yeni();P.mod='kos';soz('anne','Eyvah, rüzgâr parti eşyalarını uçurdu!',3);ipucu('Koş, zıpla, eşyaları yakala!',4);}
function surdur(o){basla();if(typeof o.x!=='number')return;var g=P;g.al=o.al||{};g.to=Object.keys(g.al).length;if(o.par){g.x=PAR-300;g.balon=null;g.ip=null;}else g.x=Math.max(120,o.x-120);g.A.x=g.x-200;g.B.x=g.x-100;EN.forEach(function(e,i){if(e.x<g.x+80)g.en[i]=g.en['A'+i]=g.en['B'+i]=1;});ES.forEach(function(e,i){if(e.x<g.x-50&&!g.al[i]){g.al[i]=1;g.to++;}});kam(1);soz('baba','Kaldığımız yerden devam!',2.2);}
function yarim(){var g=P;return g&&g.mod!=='bekle'&&g.mod!=='son'&&g.x>400?{x:g.x,al:g.al,par:g.mod!=='kos'?1:0}:null;}
function sars(){return P.fz?FAZ[P.fz.i]:FAZ[0];}
function aci(){var g=P,f=sars();return f[0]*Math.sin((g.fz?g.fz.t:g.t)*f[1])*(1-(g.pat?1:0));}
window.__ACI=function(){return[Math.abs(aci()),sars()[2]];};
function tus(){var g=P;if(!g)return;
 if(g.mod==='kos'){if(g.h===0&&!g.sk){g.vh=800;g.h=.01;ORTAK.ses('zip');}return;}
 if(g.mod==='pin'){if(g.sira!=='cocuk'||g.va<.5||Math.abs(g.x-PAR+52)>24||Math.abs(g.v)>=40)return;vurus('cocuk',Math.abs(aci())<sars()[2]);return;}
 if(g.mod==='pasta'&&g.mt>3.2&&g.muz<5&&g.t-(g.uf||0)>.35){g.uf=g.t;g.muz++;ORTAK.ses('su');if(g.muz>=5){g.mt=0;g.mod='son';ORTAK.ses('var');soz('baba','İyi ki doğdun Tofita-san!',3);}}}
function vurus(k,ok){var g=P;g.va=0;g.vk=k;g.vok=ok;ORTAK.ses(ok?'top':'zip');if(ok){g.vur++;for(var i=0;i<7;i++)g.kon.push({x:PAR+60+(Math.random()-.5)*130,y:350+(Math.random()-.5)*90,vx:(Math.random()-.5)*190,vy:-90-Math.random()*150,r:Math.random()*6,k:i%4,t:0});
  if(k==='cocuk')soz('cocuk',['Hop!','Bir daha!','Pat!'][g.vur%3],1);if(g.vur>=10){g.pat=1;g.mod='seker';g.mt=0;ORTAK.ses('vin');soz('cocuk','ŞEKER YAĞIYOR!',2.6);ipucu('Parmağını oynat, şekerleri yakala!',4);return;}
  if(g.vur===3){g.sira='baba';g.st=0;}if(g.vur===6){g.sira='anne';g.st=0;}}
 else if(k==='cocuk')soz('cocuk','Az kaldı!',1);}
function takil(o,k,t,i){if(t==='kale')P.ez[i]=1;o.sk=.95;o.v=0;ORTAK.ses('dus');soz(k,t==='yengec'?(k==='cocuk'?'Pardon yengeç!':'Ay! Yengeç!'):t==='top'?'Top geldi, puf!':k==='cocuk'?'Puf, kum!':k==='baba'?'Kaleyi görmedim!':'Of, kaleye bastım!',1.5);}
function enX(e,i){return e.t==='yengec'?e.x+Math.sin(P.t*.8+i)*46:e.t==='top'?e.x+Math.sin(P.t*.6+i)*70:e.x;}
function dal(e,i){return yum((Math.sin(P.t*1.05+i*1.3)+.25)/1);}
function hop(o,dt){if(o.h>0||o.vh>0){o.vh-=2100*dt;o.h+=o.vh*dt;if(o.h<=0){o.h=0;o.vh=0;ORTAK.ses('bas');}}}
function yur(o,v,dt,b){if(o.sk>0){o.sk=Math.max(0,o.sk-dt);v=0;}o.v+=kl(v-o.v,-1400*dt,1000*dt);o.x+=o.v*dt;o.ph+=Math.abs(o.v)*dt/b;if(Math.abs(o.v)>16)o.yon=o.v<0?-1:1;hop(o,dt);}
function carp(o,k,ad,v){var g=P,s=1;EN.forEach(function(e,i){var x=enX(e,i);if(e.t==='dalga'){if(Math.abs(o.x-e.x)<e.w/2&&dal(e,i)>.75&&o.h<20){s=.45;if(!o.sl||g.t-o.sl>.5){o.sl=g.t;ORTAK.ses('su');}}return;}
  var u=x-o.x;if(k==='cocuk'){if(!g.en[i]&&Math.abs(u)<44&&o.h<44){g.en[i]=1;takil(o,k,e.t,i);}else if(!g.en[i]&&u<-60)g.en[i]=1;}
  else if(!g.en[ad+i]&&u<(e.k===k?30:92)&&u>-40&&v>0){g.en[ad+i]=1;if(e.k===k)takil(o,k,e.t,i);else if(o.h===0){o.vh=720;o.h=.01;}}});return s;}
function adim(dt){var g=P;if(!g||g.mod==='bekle')return;g.t+=dt;g.mt+=dt;g.va+=dt;OKU.konusAdim(g,dt);if(g.ip&&(g.ip.t-=dt)<=0)g.ip=null;
 g.kon=g.kon.filter(function(q){q.t+=dt;q.vy+=330*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;return q.t<2.6&&q.y<ZE+10;});g.ucus=g.ucus.filter(function(u){u.t+=dt/.9;if(u.t>=1){ORTAK.ses('bal');return false;}return true;});
 var v=ORTAK.hiz()*HIZ;
 if(g.mod==='kos'){if(g.x<80&&v<0)v=0;if(g.x>PAR-330)v=0;yur(g,v*carp(g,'cocuk','',v),dt,26);
  [[g.B,'baba','B',100],[g.A,'anne','A',200]].forEach(function(q){var d=g.x-q[0].x,u=0;if(d>q[3]+14)u=Math.min(d>q[3]+130?520:350,(d-q[3])*4);else if(d<-40)u=Math.max(-340,(d+40)*4);yur(q[0],u*carp(q[0],q[1],q[2],u),dt,36);});
  ES.forEach(function(e,i){if(g.al[i])return;var a=g.ay[i];if(!a){if(e.x-g.x<330)a=g.ay[i]={x:e.x,t:0};else return;}a.t+=dt;if(a.t<4.5)a.x+=e.v*dt;
   var yy=e.y+Math.sin(g.t*2+i)*12,d=Math.abs(a.x-g.x);if(d<56&&yy<g.h+200&&yy>g.h-20)al(i,'cocuk',a.x,yy);else if(g.x-a.x>210)al(i,i%2?'anne':'baba',a.x,yy);});
  if(g.x>=PAR-331&&Object.keys(g.al).length>=ES.length){g.mod='kur';g.mt=0;g.balon=null;g.ip=null;ORTAK.sifirla();soz('anne','Hepsi tamam! Külahları takalım.',2.4);}
  else if(g.x>=PAR-331)ES.forEach(function(e,i){if(!g.al[i])al(i,'baba',g.x,150);});}
 else{var hx=g.mod==='seker'?null:g.mod==='pasta'||g.mod==='son'?PAR-40:g.mod==='pin'&&g.sira!=='cocuk'?PAR-132:PAR-52;
  if(hx==null){v=g.x<PAR-250&&v<0?0:g.x>PAR+400&&v>0?0:v;yur(g,v*1.15,dt,26);}else{var d=hx-g.x;if(g.mod==='kur'&&g.mt<1.2)d=0;yur(g,Math.abs(d)<5?0:kl(d*4,-280,280),dt,26);if(Math.abs(d)<8&&Math.abs(g.v)<30)g.yon=1;}
  [[g.B,g.mod==='pasta'||g.mod==='son'?PAR+255:g.mod==='pin'&&g.sira==='baba'?PAR-66:PAR-205],[g.A,g.mod==='pasta'||g.mod==='son'?PAR-160:g.mod==='pin'&&g.sira==='anne'?PAR-66:PAR-275]].forEach(function(q){var d=q[1]-q[0].x;yur(q[0],Math.abs(d)<6?0:kl(d*4,-300,300),dt,36);if(Math.abs(d)<8&&Math.abs(q[0].v)<30)q[0].yon=q[0]===g.B&&q[1]>PAR+100?-1:1;});
  if(g.mod==='kur'&&g.mt>3.2){g.mod='pin';g.mt=0;g.fz={i:0,t:0};soz('cocuk','Bu pinyata DEV gibi!',2.4);ipucu('Pinyata önüne gelince VUR!',5);}
  if(g.mod==='pin'){g.fz.t+=dt;var fi=g.vur<3?0:g.vur<6?1:2;if(g.fz.i!==fi&&g.sira==='cocuk'&&Math.abs(Math.sin(g.fz.t*FAZ[g.fz.i][1]))<.05){g.fz={i:fi,t:0};if(fi)ipucu(fi===1?'Daha hızlı sallanıyor!':'Son vuruşlar, en hızlısı!',2.6);}
   if(g.sira!=='cocuk'){g.st+=dt;if(g.sira==='baba'){if(g.st<.1)soz('baba','Çekilin, usta geliyor!',1.6);if(g.st>1.9&&!g.b1){g.b1=1;vurus('baba',false);}if(g.st>2.3&&!g.b2){g.b2=1;g.B.sk=1.3;ORTAK.ses('dus');soz('baba','Iskaladım!',1.6);}if(g.st>4){g.sira='cocuk';soz('cocuk','Sıra bende!',1.2);}}
    else{if(g.st<.1)soz('anne','Bir de ben deneyeyim!',1.6);if(g.st>1.9&&!g.a1&&Math.abs(aci())<.1){g.a1=1;vurus('anne',true);soz('anne','Vurdum!',1.4);}if(g.a1&&g.va>1.2){g.sira='cocuk';}}}}
  if(g.mod==='seker'){if(g.mt<9&&(g.sz=(g.sz||0)-dt)<=0){g.sz=.27;g.sn=(g.sn||0)+1;g.se.push({x:PAR+60+((g.sn*137)%600)-300,y:300,v:60,k:g.sn%4,r:g.sn});}
   g.se=g.se.filter(function(s){if(s.y>=ZE-6){s.d=(s.d||0)+dt;}else{s.v=Math.min(215,s.v+190*dt);s.y=Math.min(ZE-6,s.y+s.v*dt);}var o=[[g,150],[g.B,190],[g.A,190]];for(var i=0;i<3;i++)if(Math.abs(s.x-o[i][0].x)<(i?30:54)&&s.y>ZE-o[i][1]){if(!i){g.sey++;ORTAK.ses('al');}else g.pay=(g.pay||0)+1;return false;}return(s.d||0)<2.5;});
   if(g.mt>11.5){g.mod='pasta';g.mt=0;g.se=[];ORTAK.sifirla();soz('anne','Pasta zamanı! Önce bir dilek tut.',3);}}
  if(g.mod==='pasta'&&g.mt>3.2&&!g.p1){g.p1=1;ipucu('ÜFLE düğmesine bas, mumları söndür!',60);}
  if(g.mod==='son'){g.ip=null;if(g.mt>3.4&&!g.s1){g.s1=1;soz('cocuk','En güzel doğum günüm!',3);}if(g.mt>6.6&&!g.bit&&!OKU.konusuyor(g)){g.bit=1;ORTAK.ses('var');bolumBitti('Partiyi kurtardın, dev pinyatayı patlattın! <b>'+g.sey+' şeker</b> yakaladın.');}}}
 kam(dt*3.4);}
function al(i,k,x,y){var g=P;g.al[i]=1;g.to++;g.ucus.push({t:0,x:x,y:ZE-y,i:i});ORTAK.ses('al');soz(k,k==='cocuk'?ES[i].a+' bende!':ES[i].a+' uçtu, ben yakaladım!',1.7);}
function kam(k){var g=P,h=g.mod==='kos'||g.mod==='bekle'?g.x-VW*.36:PAR+50-VW*.5;if(g.mod==='kos')h=Math.min(h,PAR+50-VW*.5);h=Math.max(-20,h);g.cam+=k>=1?h-g.cam:kl((h-g.cam)*k,-7,7);}
function dokun(e){var g=P;if(!g)return;if(g.mod==='pasta'||g.mod==='pin'){tus();return;}if(g.mod==='seker'){var p=ORTAK.nk(e);ORTAK.kol(e,p.x>VW*.6?{x:VW*.6,y:p.y}:p,tus);if(p.x>VW*.6)ORTAK.merkez(p);return;}if(g.mod==='kos')ORTAK.kol(e,ORTAK.nk(e),tus);}

/* ---- çizimler ---- */
function kutuG(c,x,y,w,h,r,k){c.fillStyle=k;yr(c,x,y,w,h,r);c.fill();}
function esya(c,b,x,y,s){c.save();c.translate(x,y);c.scale(s,s);
 if(b==='sapka'){[[-16,'#4f86a0'],[14,'#b45a48']].forEach(function(q){c.fillStyle=q[1];cok(c,[q[0]-17,18,q[0]+17,18,q[0],-26]);c.fill();c.fillStyle='#d8b552';c.beginPath();c.arc(q[0],-26,5,0,TAU);c.fill();});}
 else if(b==='bayrak'){c.strokeStyle='#6d5a45';c.lineWidth=2.5;c.beginPath();c.moveTo(-34,-10);c.quadraticCurveTo(0,8,34,-10);c.stroke();['#b45a48','#d8b552','#4f86a0','#7d9a62'].forEach(function(r,i){var x=-24+i*16;c.fillStyle=r;cok(c,[x-7,-4+(i%3?3:0),x+7,-4+(i%3?3:0),x,15]);c.fill();});}
 else if(b==='tabak'){[8,2,-4].forEach(function(y){c.fillStyle='#b9b2a2';c.beginPath();c.ellipse(0,y+3,30,9,0,0,TAU);c.fill();c.fillStyle='#ded7c6';c.beginPath();c.ellipse(0,y,30,9,0,0,TAU);c.fill();});c.strokeStyle='#4f86a0';c.lineWidth=2.5;c.beginPath();c.ellipse(0,-4,20,5.5,0,0,TAU);c.stroke();}
 else if(b==='mum')['#4f86a0','#b45a48','#7d9a62'].forEach(function(r,i){kutuG(c,-23+i*17,-20,10,40,3,r);c.strokeStyle='#4a4136';c.lineWidth=2;c.beginPath();c.moveTo(-18+i*17,-20);c.lineTo(-18+i*17,-27);c.stroke();});
 else if(b==='hediye'){kutuG(c,-24,-14,48,36,4,'#4f86a0');kutuG(c,-27,-20,54,11,3,'#3b6a80');c.fillStyle='#d8b552';c.fillRect(-5,-20,10,42);c.strokeStyle='#d8b552';c.lineWidth=5;c.beginPath();c.ellipse(-10,-26,9,6,.4,0,TAU);c.ellipse(10,-26,9,6,-.4,0,TAU);c.stroke();}
 else{c.rotate(-.7);kutuG(c,-36,-5,72,10,5,'#8a623f');c.strokeStyle='#d8b552';c.lineWidth=4;for(var i=0;i<4;i++){c.beginPath();c.moveTo(-28+i*10,-5);c.lineTo(-22+i*10,5);c.stroke();}}
 c.restore();}
function kale(c,x,y,ez){golge(c,x,y+2,62,9,.35);if(ez){c.fillStyle='#b3925f';c.beginPath();c.ellipse(x,y,58,17,0,Math.PI,TAU);c.fill();return;}c.fillStyle='#bd9b66';cok(c,[x-52,y,x-44,y-34,x+44,y-34,x+52,y]);c.fill();[-34,0,34].forEach(function(d,i){var h=i===1?66:50;c.fillStyle='#c7a671';cok(c,[x+d-15,y-20,x+d-12,y-h,x+d+12,y-h,x+d+15,y-20]);c.fill();c.fillStyle='#a98850';[-10,-2,6].forEach(function(q){c.fillRect(x+d+q,y-h-6,5,7);});});c.fillStyle='#8e6f40';c.beginPath();c.arc(x,y-10,8,Math.PI,TAU);c.fillRect(x-8,y-10,16,10);c.fill();c.strokeStyle='#6d5a45';c.lineWidth=2.5;c.beginPath();c.moveTo(x,y-70);c.lineTo(x,y-92);c.stroke();c.fillStyle='#b45a48';cok(c,[x,y-92,x+17,y-86,x,y-80]);c.fill();}
function yengec(c,x,y,t){golge(c,x,y+2,34,6,.35);c.strokeStyle='#9c4a35';c.lineWidth=4;c.lineCap='round';for(var i=0;i<3;i++)[-1,1].forEach(function(d){c.beginPath();c.moveTo(x+d*14,y-12);c.lineTo(x+d*(26+i*4),y-14+i*4+Math.sin(t*5+i)*2);c.lineTo(x+d*(28+i*4),y);c.stroke();});[-1,1].forEach(function(d){c.beginPath();c.moveTo(x+d*18,y-18);c.lineTo(x+d*31,y-32);c.stroke();kure(c,x+d*33,y-37,8,['#cf755a','#ad5038','#6e2c1c']);c.fillStyle='#c9a87a';cok(c,[x+d*33-3,y-46,x+d*33+3,y-46,x+d*33,y-37]);c.fill();});c.save();c.translate(x,y-15);c.scale(1,.68);kure(c,0,0,23,['#d47e62','#b2543b','#74301f']);c.restore();[-6,6].forEach(function(d){c.fillStyle='#e6e0d2';c.beginPath();c.arc(x+d,y-32,5,0,TAU);c.fill();c.fillStyle='#24282b';c.beginPath();c.arc(x+d+1,y-32,2.4,0,TAU);c.fill();});}
function top(c,x,y,a){golge(c,x,y+2,32,7,.4);c.save();c.translate(x,y-30);c.rotate(a);for(var i=0;i<6;i++){c.fillStyle=['#b45a48','#d3cbb9','#4f86a0','#d3cbb9','#d8b552','#d3cbb9'][i];c.beginPath();c.moveTo(0,0);c.arc(0,0,30,i*TAU/6,(i+1)*TAU/6);c.fill();}c.restore();}
function arka(c,g){var x,i,ak=yum((g.x-3500)/2600),gk=c.createLinearGradient(0,-KY,0,336),al=H0+KY+4;gk.addColorStop(0,'#7ba5bf');gk.addColorStop(1,'#cfd3c4');c.fillStyle=gk;c.fillRect(0,-KY-4,VW,KY+344);if(ak){c.globalAlpha=ak;gk=c.createLinearGradient(0,-KY,0,336);gk.addColorStop(0,'#8a8ca6');gk.addColorStop(.6,'#c99f8e');gk.addColorStop(1,'#dfb482');c.fillStyle=gk;c.fillRect(0,-KY-4,VW,KY+344);c.globalAlpha=1;}
 kure(c,VW*.74,kar(90,262,ak),44,ak>.5?['#ecc48a','#e0a866','#d4935a']:['#ece0b4','#e2cf95','#d9c07c']);
 for(i=0;i<5;i++){x=((i*390-g.cam*.05-g.t*5)%1950+1950)%1950-250;c.fillStyle='rgba(232,226,216,.35)';c.beginPath();c.ellipse(x,30+i%3*58,130,15,0,0,TAU);c.fill();}
 /* uzak kıyı */c.fillStyle='#8ea3a4';c.beginPath();c.moveTo(0,336);for(x=0;x<=VW+20;x+=20){var q=x+g.cam*.08;c.lineTo(x,336-Math.max(0,Math.sin(q*.0052)*46+Math.sin(q*.017)*9));}c.lineTo(VW,336);c.fill();
 gk=c.createLinearGradient(0,334,0,500);gk.addColorStop(0,'#5d8da3');gk.addColorStop(1,'#7fb0b0');c.fillStyle=gk;c.fillRect(0,334,VW,170);c.strokeStyle='rgba(220,230,226,.35)';c.lineWidth=3;for(i=0;i<26;i++){var de=i%5;x=((i*173-g.cam*(.14+de*.07)+Math.sin(g.t*.5+i)*12)%1500+1500)%1500-120;c.beginPath();c.moveTo(x,352+de*22);c.quadraticCurveTo(x+22+de*5,347+de*22,x+46+de*9,352+de*22);c.stroke();}
 /* yelkenli */x=((700-g.cam*.1+g.t*3)%1700+1700)%1700-120;c.fillStyle='#7a5a42';cok(c,[x-32,350,x+34,350,x+22,363,x-22,363]);c.fill();c.fillStyle='#d6cfbe';cok(c,[x,344,x,282,x+32,344]);c.fill();c.fillStyle='#b9665a';cok(c,[x-4,344,x-4,294,x-24,344]);c.fill();
 c.fillStyle='#cdb283';c.fillRect(0,486,VW,al-486);c.fillStyle='#b79c6e';c.beginPath();c.moveTo(0,484);for(x=0;x<=VW+20;x+=20)c.lineTo(x,498+Math.sin((x+g.cam)*.011+g.t*.7)*7);c.lineTo(VW,484);c.fill();c.fillStyle='#86b2b1';c.beginPath();c.moveTo(0,480);for(x=0;x<=VW+20;x+=20)c.lineTo(x,491+Math.sin((x+g.cam)*.011+g.t*.7)*7);c.lineTo(VW,480);c.fill();
 c.fillStyle='rgba(126,98,58,.24)';for(i=0;i<46;i++){x=((i*211-g.cam)%2300+2300)%2300-60;c.beginPath();c.ellipse(x,526+(i*47)%(al-540),15+i%4*5,3,0,0,TAU);c.fill();}
 for(i=0;i<14;i++){x=((i*367-g.cam)%2600+2600)%2600-60;var y=560+(i*61)%130;if(i%2){c.fillStyle='#d9c2a6';c.beginPath();c.arc(x,y,8,Math.PI,TAU);c.fill();c.strokeStyle='#a98b68';c.lineWidth=1.5;for(q=-1;q<2;q++){c.beginPath();c.moveTo(x,y);c.lineTo(x+q*5,y-7);c.stroke();}}else yildizD(c,x,y,10,'#bf7d57');}}
/* dev pinyata: kâğıt püsküllü yıldız */
function pinyata(c,g){var a=aci(),bx=PAR+60,by=-10,L=330,r=128;c.strokeStyle='#6b5339';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(PAR-250,ZE-20);c.lineTo(PAR-250,by);c.lineTo(PAR+420,by);c.lineTo(PAR+420,ZE-20);c.stroke();
 for(var i=0;i<15;i++){var fx=PAR-240+i*47;c.fillStyle=['#b45a48','#d8b552','#4f86a0','#7d9a62'][i%4];var fy=by+10+Math.sin(i/14*Math.PI)*26;cok(c,[fx-14,fy,fx+14,fy,fx,fy+34]);c.fill();}
 if(g.pat)return;c.save();c.translate(bx,by);c.rotate(-a);c.strokeStyle='#9a8258';c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(0,L-r+20);c.stroke();c.translate(0,L);if(g.va<.35&&g.vok)c.rotate(Math.sin(g.va*18)*.12*(1-g.va/.35));
 var R=['#b45a48','#d8a94a','#4f86a0','#7d9a62','#a0708c'];for(i=0;i<5;i++){c.save();c.rotate(i*TAU/5);var g1=c.createLinearGradient(-50,0,50,0);g1.addColorStop(0,R[i]);g1.addColorStop(1,R[i]);c.fillStyle=g1;cok(c,[-46,-40,46,-40,0,-r-34]);c.fill();c.strokeStyle='rgba(240,228,200,.4)';c.lineWidth=4;for(var j=0;j<4;j++){var w=40-j*9;c.beginPath();for(var k=0;k<=6;k++)c.lineTo(-w+k*w/3,-50-j*22+(k%2?6:0));c.stroke();}c.fillStyle=R[i];for(j=-1;j<2;j++){c.fillRect(j*7-2,-r-58,4,28);}c.restore();}
 kure(c,0,0,64,['#e3bd68','#c4933c','#8f6722']);/* yüzü */c.fillStyle='#33291a';c.beginPath();c.arc(-20,-10,7,0,TAU);c.arc(20,-10,7,0,TAU);c.fill();c.strokeStyle='#33291a';c.lineWidth=5;c.beginPath();c.arc(0,6,24,.35,Math.PI-.35);c.stroke();
 c.strokeStyle='#5a3f1a';c.lineWidth=4;for(i=0;i<Math.min(9,g.vur);i++){var q=i*2.3;c.beginPath();c.moveTo(Math.cos(q)*66,Math.sin(q)*66);c.lineTo(Math.cos(q+.16)*48,Math.sin(q+.16)*48);c.lineTo(Math.cos(q-.06)*34,Math.sin(q-.06)*34);c.stroke();}c.restore();}
function seker(c,x,y,k,r){c.save();c.translate(x,y);c.rotate(Math.sin(r)*.6);c.fillStyle=['#b45a48','#4f86a0','#d8a94a','#7d9a62'][k];cok(c,[-22,-8,-10,0,-22,8]);c.fill();cok(c,[22,-8,10,0,22,8]);c.fill();c.beginPath();c.ellipse(0,0,13,10,0,0,TAU);c.fill();c.strokeStyle='rgba(245,238,222,.6)';c.lineWidth=3;c.beginPath();c.moveTo(-4,-8);c.lineTo(3,8);c.stroke();c.restore();}
function masa(c,g){var x=PAR+110,y=ZE-14,i;golge(c,x,y+4,150,12,.4);c.fillStyle='#6b4b33';c.fillRect(x-112,y-96,12,96);c.fillRect(x+100,y-96,12,96);kutuG(c,x-134,y-112,268,22,5,'#d3c9b3');c.fillStyle='#b45a48';for(i=0;i<9;i++){c.beginPath();c.arc(x-119+i*30,y-91,15,0,Math.PI);c.fill();}
 /* pasta: iki kat */kutuG(c,x-66,y-168,132,56,9,'#c98d80');c.fillStyle='#e0d8c6';for(i=0;i<7;i++){c.beginPath();c.arc(x-57+i*19,y-165,11,0,Math.PI);c.fill();}kutuG(c,x-66,y-174,132,12,6,'#e0d8c6');kutuG(c,x-42,y-216,84,44,8,'#c98d80');for(i=0;i<5;i++){c.fillStyle='#e0d8c6';c.beginPath();c.arc(x-34+i*17,y-212,9,0,Math.PI);c.fill();}kutuG(c,x-42,y-221,84,11,5,'#e0d8c6');for(i=0;i<5;i++)yildizD(c,x-52+i*26,y-138,8,['#d8b552','#4f86a0','#7d9a62'][i%3]);
 for(i=0;i<5;i++){var mx=x-32+i*16;kutuG(c,mx-3,y-250,6,30,2,['#4f86a0','#d8b552','#b45a48','#7d9a62','#a0708c'][i]);if(i>=g.muz){c.fillStyle='#dd9a3c';c.beginPath();c.ellipse(mx,y-259,4.5,9,Math.sin(g.t*1.7+i)*.09,0,TAU);c.fill();c.fillStyle='#ecd590';c.beginPath();c.ellipse(mx,y-256,2.2,5,0,0,TAU);c.fill();}else if(g.mod==='pasta'||g.mt<3)bugu(c,mx,y-254,g.t+i);}
 esya(c,'hediye',x+98,y-134,1);esya(c,'tabak',x-100,y-122,.85);}
function sahne(){var g=P;if(!g)return;var c=X,z=OL*DP,i,x0=g.cam-20,x1=g.cam+VW+20,par=g.mod!=='kos'&&g.mod!=='bekle';c.setTransform(z,0,0,z,0,KY*z);arka(c,g);c.save();c.translate(-g.cam,0);
 for(i=0;i<9;i++){var x=360+i*680;if(x<x0-200||x>x1+200||x>PAR-420)continue;if(i%2)koy(c,ORTAK.palm(),x-130,574-318);else ORTAK.semsiye(c,x,574,['#5d8f9c','#c06a4e','#c9a040'][i%3]);}
 EN.forEach(function(e,i){if(e.x<x0-300||e.x>x1+300)return;var x=enX(e,i);if(e.t==='kale')kale(c,x,ZE-4,g.ez[i]);else if(e.t==='yengec')yengec(c,x,ZE-2,g.t);else if(e.t==='top')top(c,x,ZE,(x-e.x)/30);else{var d=dal(e,i),w=e.w/2+30;c.save();c.beginPath();c.rect(e.x-w,502,w*2,240);c.clip();c.fillStyle='rgba(150,120,76,.4)';c.beginPath();c.ellipse(e.x,520,w,158,0,0,TAU);c.fill();c.restore();c.save();c.globalAlpha=kl(d*4,0,1);c.fillStyle='rgba(118,170,172,.9)';c.beginPath();c.moveTo(e.x-w,494);c.quadraticCurveTo(e.x-w*.8,kar(500,672,d),e.x,kar(504,676,d));c.quadraticCurveTo(e.x+w*.8,kar(500,672,d),e.x+w,494);c.fill();c.strokeStyle='rgba(222,230,224,.75)';c.lineWidth=6;c.beginPath();c.moveTo(e.x-w,494);c.quadraticCurveTo(e.x-w*.8,kar(500,672,d),e.x,kar(504,676,d));c.quadraticCurveTo(e.x+w*.8,kar(500,672,d),e.x+w,494);c.stroke();c.restore();}});
 if(x1>PAR-300)pinyata(c,g);if(g.mod==='pasta'||g.mod==='son')masa(c,g);
 ES.forEach(function(e,i){if(g.al[i]||e.x>x1+500)return;var a=g.ay[i],ex=a?a.x:e.x,ey=ZE-e.y-Math.sin(g.t*2+i)*12;c.strokeStyle='rgba(235,240,236,.5)';c.lineWidth=3;for(var j=0;j<3;j++){c.beginPath();c.moveTo(ex-44-j*8,ey-14+j*14);c.quadraticCurveTo(ex-64-j*8,ey-20+j*14,ex-84-j*6,ey-12+j*14);c.stroke();}esya(c,e.b,ex,ey,1.15);});
 var kn=g.balon&&g.balon.k,sv=g.mod==='son';
 [['anne',g.A,ZE-12,.98],['baba',g.B,ZE-7,.92],['cocuk',g,ZE+4,1]].forEach(function(p){var o=p[1],k=p[0],am=kl(Math.abs(o.v)/260,0,1),ck=k==='cocuk',b=ck?(kn===k||sv?'c_agiz':am>.2||o.yon<0||g.mod==='pin'?'c_q3':'c_on'):k+(kn===k||sv?2:1),vr=g.mod==='pin'||(g.mod==='seker'&&g.mt<.5),el=vr&&(g.sira===k)&&Math.abs(o.v)<40,sw=g.vk===k&&g.va<.4?Math.sin(Math.min(1,g.va/.2)*Math.PI/2)*(g.va<.2?1:1-(g.va-.2)/.2):0,uf=ck&&g.mod==='pasta'&&g.mt>3.2;golge(c,o.x,p[2]+3,40,7,.4*(1-o.h/300));
  var ko=el?kar(2.5,1.75,sw):0;
  if(el){/* sopa, elin ucunda */var kb=ck?[52,126]:[78,196],om=[o.x+10,p[2]-kb[1]*p[3]],ex=om[0]+Math.sin(ko)*kb[0]*p[3],ey=om[1]+Math.cos(ko)*kb[0]*p[3],sa=kar(-1.35,-.5,sw),bo=ck?150:96;c.strokeStyle='#8a623f';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(ex-Math.cos(sa)*14,ey-Math.sin(sa)*14);c.lineTo(ex+Math.cos(sa)*bo,ey+Math.sin(sa)*bo);c.stroke();c.strokeStyle='#d8b552';c.lineWidth=11;c.beginPath();c.moveTo(ex+Math.cos(sa)*bo*.6,ey+Math.sin(sa)*bo*.6);c.lineTo(ex+Math.cos(sa)*bo*.72,ey+Math.sin(sa)*bo*.72);c.stroke();}
  kisi(c,k+'Kum',{x:o.x,y:p[2],s:p[3],hava:o.h,ph:o.ph,amp:am,bas:b,cevir:b==='c_q3',ayna:o.yon<0,zip:o.h>8,comel:o.sk>0,sevin:sv||(g.mod==='seker'&&g.mt<2.4&&!am),tut:el?[ko,ko+.05]:uf?[.3,.5]:null,egim:uf?.12:o.sk>0?.3:0,sapka:par&&(g.mod!=='kur'||g.mt>1.6)?SAP[k]:null});});
 c.fillStyle='#fff';g.se.forEach(function(s){seker(c,s.x,s.y,s.k,s.y*.02+s.r);});g.kon.forEach(function(q){c.save();c.translate(q.x,q.y);c.rotate(q.r+q.t*2);c.globalAlpha=kl(2.6-q.t,0,1);c.fillStyle=['#b45a48','#d8a94a','#4f86a0','#7d9a62'][q.k];c.fillRect(-7,-4,14,8);c.restore();});
 c.restore();
 if(g.balon){var o={cocuk:[g,240],baba:[g.B,308],anne:[g.A,306]}[g.balon.k];ORTAK.balonYaz(o[0].x-g.cam,ZE-o[1]-o[0].h-(par?40:0),g.balon.m);}
 var yb=8-Math.min(KY,KY*.6);g.ucus.forEach(function(u){var t=yum(u.t);esya(c,ES[u.i].b,kar(u.x-g.cam,VW/2-150+u.i*60,t),kar(u.y,yb+34,t),kar(1.1,.72,t));});
 c.fillStyle='rgba(35,40,44,.85)';if(g.mod==='kos'||g.mod==='kur'||g.mod==='bekle'){yr(c,VW/2-188,yb,376,66,14);c.fill();ES.forEach(function(e,i){var v=g.al[i]&&!g.ucus.some(function(u){return u.i===i;});c.globalAlpha=v?1:.25;esya(c,e.b,VW/2-150+i*60,yb+34,.72);c.globalAlpha=1;});}
 else if(g.mod==='pin'){yr(c,VW/2-150,yb,300,46,14);c.fill();for(i=0;i<10;i++){c.fillStyle=i<g.vur?'#d8a94a':'rgba(235,230,218,.25)';c.beginPath();c.arc(VW/2-122+i*27,yb+23,9.5,0,TAU);c.fill();}}
 else if(g.mod==='seker'){yr(c,VW/2-80,yb,160,48,14);c.fill();seker(c,VW/2-40,yb+24,0,0);c.fillStyle='#f4f1ea';c.font='800 24px system-ui,sans-serif';c.textAlign='left';c.fillText(g.sey,VW/2-4,yb+33);}
 if(g.ip)ORTAK.serit(g.ip.m,yb+78);
 if(g.mod==='kos')ORTAK.kumanda(['ZIPLA']);else if(g.mod==='pin'&&g.sira==='cocuk')ORTAK.dugme(['VUR!'],Math.abs(aci())<sars()[2]);else if(g.mod==='seker')ORTAK.kumanda();else if(g.mod==='pasta'&&g.mt>3.2)ORTAK.dugme(['ÜFLE'],true);}
function resim(c,w,h){var z=h/430,s=P,vw=VW,ky=KY;c.scale(z,z);w/=z;P={x:6000,cam:0,t:1,mod:'x',vur:0,va:9,muz:0,mt:9};VW=w;KY=0;c.save();c.translate(0,-215);arka(c,P);c.translate(-PAR+w*.42-30,0);masa(c,P);[['anne',PAR-128,ZE-8,.98],['baba',PAR+268,ZE-6,.92],['cocuk',PAR-22,ZE+2,1]].forEach(function(p){kisi(c,p[0]+'Kum',{x:p[1],y:p[2],s:p[3],bas:p[0]==='cocuk'?'c_agiz':p[0]+'2',sevin:p[0]!=='anne',ph:0,amp:0,ayna:p[0]==='baba',sapka:SAP[p[0]]});});c.restore();VW=vw;KY=ky;P=s;}
bolumEkle({id:'dogum',ad:'Kumsalda doğum günü',alt:'Uçan parti eşyalarını yakala, dev pinyatayı patlat!',resim:resim,basla:basla,bosalt:yeni,adim:adim,sahne:sahne,tus:tus,dokun:dokun,yarim:yarim,surdur:surdur,dur:ORTAK.sifirla});
})();
