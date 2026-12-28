/* Koşu oyunu, 1. bölüm ve ortak motor. Bölüm listesi bolumler.js'te. Ceza yok: düşünce kalkar, top itince geri adım atar. Arabalar hiçbir zaman çarpmaz. */
'use strict';
if(typeof document!=='undefined'){
var RES={},ADLAR=['c_prof','c_prof2','c_q3','c_on','c_agiz','anne1','anne2','baba1','baba2'];
var tv=document.getElementById('t'),X=tv.getContext('2d'),VW=1000,OL=1,DP=1,KY=0,H0=720;
var $=function(i){return document.getElementById(i);};
function boyut(){DP=Math.min(2,window.devicePixelRatio||1);var w=innerWidth,h=innerHeight;tv.width=Math.round(w*DP);tv.height=Math.round(h*DP);OL=Math.min(h/H0,w/760);VW=w/OL;KY=(h/OL-H0)*.55;}
addEventListener('resize',boyut);boyut();

/* ---- bölüm ---- */
var FY=[374,664],FS=[.84,1];
/* Yol üç parça: 1) apartmanın sokağı ve istasyon üst geçidi, 2) çarşı sokakları, 3) varış yolu. D: üçüncü parçanın başlangıç kayması. */
var D=8680;
function kay(l){return l.map(function(q){if(typeof q==='number')return q+D;var o={};for(var a in q)o[a]=q[a];o.x+=D;return o;});}
var B={bas:220,
 kopru:{a:2900,b:3260,c:4560,d:4920,h:225},ray:[3010,4810],
 cukur:[{x:1080,w:120,k:1},{x:6150,w:140,k:1},{x:7650,w:150,k:1}].concat(kay([{x:1000,w:120,k:1},{x:1980,w:140,k:1},{x:5420,w:150,k:1},{x:7060,w:130,k:0},{x:9420,w:130,k:0}])),
 tas:[{x:1760,w:74,k:1},{x:2430,w:80,k:1},{x:5420,w:74,k:1},{x:7060,w:84,k:1}].concat(kay([{x:4860,w:74,k:1},{x:7520,w:78,k:0},{x:9880,w:78,k:0}])),
 top:[{x:6680,k:1,p:4.2,f:1}].concat(kay([{x:2440,k:1,p:3.8,f:0},{x:6720,k:0,p:3.4,f:1.5}])),
 dusur:[{x:560,e:0},{x:5200,e:1},{x:8300,e:2}].concat(kay([{x:1500,e:3},{x:4640,e:4},{x:6300,e:5}])),
 degis:[1400,2650,5250,7300].concat(kay([700,2560,4560,6500,9150])),
 omuz:{a:2980+D,b:4420+D},
 balon:kay([3230,3380,3530,3700,3870,4040,4200]),
 hava:[3560,3760,3960,4160,4360,5750,5900,7300].concat(kay([8900,9060,9220,10950,11100])),
 gecit:{x:6010+D,dx:80},
 tel:5650+D,
 son:7950+D,/* kapı */ kahve:7950+2665+D, bitis:7950+3520+D,
 park:kay([{r:'maviHac',x:1520,s:.5},{r:'pikap',x:5080,s:.43},{r:'tosbaga',x:8560,s:.47}]),
 fon:[['parmak',0],['bina',0],['sokak',0],['bej',0],['parmak',1],['ist',0],['ist',1],['ist',0],['ist',1],['apt',2],['tas',1],['apt',0],['parmak',2],['sac',0],['beyaz',0],['beyaz',1],['sac',0],['apt',1],['sac',1],['parmak',0],['apt',0],['beyaz',0],['tas',0],['tas',1],['okul',0],['okul',1]]
};
/* üst geçitte ayağın yerden yüksekliği */
function yuk(x){var p=B.kopru;if(O&&O.k!==1)return 0;return x<=p.a||x>=p.d?0:x<p.b?p.h*(x-p.a)/(p.b-p.a):x<=p.c?p.h:p.h*(p.d-x)/(p.d-p.c);}
var FONX=[],fx=-500;B.fon.forEach(function(f){FONX.push({t:f[0],i:f[1],x:fx,w:620});fx+=620;});FONX.splice(2,0,{t:'ev',i:0,x:BAHCE.x,w:1000});
/* kapı bölümü: açıklığın ortası B.son */
FONX=FONX.filter(function(f){return f.x+620<=B.son-505+1;});var _s=FONX[FONX.length-1];FONX.push({t:'okul',i:0,x:B.son-505-620,w:620});FONX.push({t:'kapi',i:0,x:B.son-505,w:1000});FONX.push({t:'parmak',i:1,x:B.son+495,w:620});['apt2','tas0','kahve0','park0','park1','parmak0','tas1'].forEach(function(f,i){FONX.push({t:f.slice(0,-1),i:+f.slice(-1),x:B.son+1115+i*620,w:620});});
var SUS=[{t:'scooter',x:1450,k:0},{t:'duba',x:2130,k:1},{t:'park',x:2700,k:1},{t:'duba',x:5150,k:1},{t:'konteyner',x:5700,k:0},{t:'park',x:6420,k:1},{t:'scooter',x:7200,k:0},{t:'duba',x:7900,k:1}].concat(kay([{t:'direk',x:B.tel+84-D,k:1},{t:'tel',x:B.tel-D,k:1},{t:'duba',x:760,k:1},{t:'duba',x:860,k:1},{t:'park',x:1180,k:1},{t:'scooter',x:2150,k:0},{t:'duba',x:2820,k:1},{t:'duba',x:4500,k:1},{t:'konteyner',x:3500,k:0},{t:'levha',x:5840,k:1},{t:'levha',x:6190,k:0},{t:'bariyer',x:6330,k:1},{t:'park',x:7600,k:0},{t:'scooter',x:6950,k:0}]));
var KUTU=[{x:1240},{x:900+D}],DURAN=[{x:1880,ad:'lacivert'},{x:2280,ad:'yesil'}];
var YAN=[{x:880,ad:'gri'},{x:1195,ad:'gri2'},{x:1515,ad:'beyaz'}],DUBA=[];for(var _d=770;_d<2060;_d+=160)DUBA.push(_d);
var SOKAK=[{x:1010,a:'Koşu Sokağı'},{x:5560,a:'Çınar Sokağı'}].concat(kay([{x:380,a:'Uçurtma Sokağı'},{x:4760,a:'Yaprak Sokağı'},{x:7180,a:'Kâşif Caddesi'}]));
var KAPAK=[[930,522,'#d0a636'],[6500,500,'#8a857d']].concat([[930+D,522,'#d0a636'],[4380+D,436,'#d0a636'],[7420+D,500,'#8a857d']]);
var YAP=[];(function(){var R=rast(21);for(var i=0;i<760;i++){var q=R(),y={x:-300+R()*22600,y:q<.3?326+R()*62:q<.62?404+R()*150:580+R()*190,s:.7+R()*.7,r:R()*6,k:['#96703c','#836335','#a08045','#7a6038','#8f8855'][R()*5|0]};if(y.x<B.ray[0]-20||y.x>B.ray[1]+20)YAP.push(y);}})();

/* ---- durum ---- */
var O=null,S=null;
var AC0=4,AC1=6.2,ACS=8.8,GIY={anne:1.8,baba:2.15,cocuk:2.5};/* açılış: salon, daire kapısı (AC0), asansör ve basamaklar (AC1), bahçe (ACS). Yalnız parmak itince ilerler */
var GIR=2.2;/* bahçe kapısından kaldırıma çıkış, saniye */
function yeni(){
 TABLET.kapat();
 var g={mod:'bekle',t:0,gir:-ACS,k:1,x:B.bas,vx:0,h:0,vh:0,ph:0,cam:0,topla:[],bal:0,balA:{},havA:{},yer:[],ucus:[],on:'anne',di:0,si:0,bal2:0,
  A:{x:B.bas+210,v:0,ph:1,h:0,vh:0},Ba:{x:B.bas-150,v:0,ph:2,h:0,vh:0},balon:null,arac:[],hal:'kos',ht:0,omuz:0,omuzBit:0,gec:null,ipuc:null,say:{cukur:0,top:0,gecit:0},bak:0,ay:0};
 g.cam=g.x-VW*.34;O=g;window.__kosu={o:function(){return O;},it:function(v){S=v;},zip:function(){zipla();},B:B};
}
function soz(kim,m,s){OKU.konus(O,kim,m,s||2.2);}
function ipucu(m,s){O.ipuc={m:m,t:Math.max(s||3,OKU.sure(m))};}
function yerY(k){return FY[k];}
var EL={bas:null,zb:null};
function hiz(){if(S!=null)return S;if(EL.bas){var d=EL.x-EL.bx;return Math.abs(d)<10?0:kl(d/75,-.6,1);}var a=0;if(TUS.ArrowRight||TUS.d)a=1;if(TUS.ArrowLeft||TUS.a)a=-.6;return a;}
var TUS={};
function telYakin(){return O.k===1&&!O.telBit&&O.hal==='kos'&&O.h===0&&O.x>B.tel-170&&O.x<B.tel+110;}
function zipla(){if(!O||O.mod!=='oyna')return;
 if(O.hal==='izle'){if(O.cs===0&&O.ct>.3)durDe();return;}
 if(telYakin()){O.hal='tel';O.ht=0;O.vx=0;O.telBit=1;soz('cocuk','Alo?',1.2);ses('al');return;}
 if(O.hal==='kos'&&O.k===1&&O.x>=B.omuz.a-60&&O.x<B.omuz.b-500&&!O.omuzBit&&!O.Ba.sk&&Math.abs(O.Ba.x-O.x)<190){O.hal='omza';O.ht=0;O.bx0=O.x;ses('zip');return;}
 if(O.hal==='omuz'&&O.Ba.h===0){O.Ba.vh=560;ses('zip');return;}
 if(O.hal==='kos'&&O.h===0){O.vh=790;O.h=.01;ses('zip');}}
function ilerle(o,v,dt,H){o.v+=kl(v-o.v,-1500*dt,1100*dt);o.x+=o.v*dt;o.ph+=Math.abs(o.v)*dt/H;if(o.h>0||o.vh>0){o.vh-=2200*dt;o.h+=o.vh*dt;if(o.h<=0){o.h=0;o.vh=0;}}}
function topZ(q){return Math.sin(O.t*TAU/q.p+q.f);}
function adim(dt){
 var g=O;g.t+=dt;
 OKU.konusAdim(g,dt);if(g.ipuc&&(g.ipuc.t-=dt)<=0)g.ipuc=null;
 trafik(dt);if(g.trn&&g.tx<g.cam+5000)g.tx+=dt*(Math.max(0,g.vx)+300);
 g.ucus=g.ucus.filter(function(u){u.t+=dt/.6;if(u.t>=1){if(u.b)g.bal2++;return false;}return true;});
 g.yer.forEach(function(e){if(e.t<1){e.t=Math.min(1,e.t+dt/.55);}});
 if(g.mod==='gecit'){gecit(dt);kamera(dt);return;}
 if(g.mod==='son'){son(dt);kamera(dt);return;}
 if(g.mod==='ic'){ic(dt);kamera(dt);return;}
 if(g.mod==='kahve'){kahve(dt);kamera(dt);return;}
 if(g.mod!=='oyna'){anneBaba(dt,0);return;}
 if(g.gir<GIR){var g0=g.gir,it=g.gir<0?Math.max(0,hiz()):1;g.iv=(g.iv||0)+kl(it-(g.iv||0),-5*dt,5*dt);g.gir+=dt*(g.gir<0?g.iv:1);if(g.gir<0){if(g.h>0||g.vh>0){g.vh-=2200*dt;g.h+=g.vh*dt;if(g.h<=0){g.h=0;g.vh=0;ses('bas');}}g.av=(g.av||0)+dt*g.iv*9;if(g0<=-ACS&&g.gir>-ACS)ses('zip');if(g0<AC1+.35-ACS&&g.gir>=AC1+.35-ACS)ses('al');if(!g.ipuc&&g.iv<.1)ipucu('Parmağını ileri it, koş',2);return;}if(g0<0){g.h=g.vh=0;g.ipuc=null;}if(g0<1.1&&g.gir>=1.1){ipucu('Parmağını ileri it, koş',3);soz('anne','Koş, yetişelim!',2.4);}if(g0<.4&&g.gir>=.4)birak(['ev','evon','acdaire','acmer','kanat']);var gu=1-yum(g.gir/GIR),gx=B.bas;g.A.x=gx+kar(210,46,gu);g.Ba.x=gx-kar(150,50,gu);g.x=gx;g.vx=g.A.v=g.Ba.v=g.gir<GIR?150:0;g.ph+=dt*4.6;g.A.ph+=dt*4.4;g.Ba.ph+=dt*4.2;kamera(dt);return;}
 var v=hiz();
 if(g.hal==='kos'){
  var hd=v*300;g.vx+=kl(hd-g.vx,-1900*dt,1200*dt);var ox=g.x;g.x=Math.max(60,g.x+g.vx*dt);g.ph+=Math.abs(g.vx)*dt/33;
  if(g.h>0||g.vh>0){g.vh-=2200*dt;g.h+=g.vh*dt;if(g.h<=0){g.h=0;g.vh=0;ses('bas');}}
  g.ay+=Math.abs(g.vx)*dt;if(g.ay>105&&g.h===0){g.ay=0;ses('adim');}
  B.cukur.forEach(function(q){if(q.k!==g.k)return;if(g.h===0&&Math.abs(g.x-q.x)<q.w/2-16){g.hal='dustu';g.ht=0;g.cq=q;g.vx=0;ses('dus');}
   else if(ox<q.x+q.w/2&&g.x>=q.x+q.w/2&&!q['g'+g.no]){q['g'+g.no]=1;g.say.cukur++;}
   if(!q['u'+g.no]&&g.x>q.x-430&&g.x<q.x){q['u'+g.no]=1;soz('geri','Dikkat, çukur!',1.8);if(q===B.cukur[0])ipucu('Çukura gelmeden ZIPLA',3);}});
  B.tas.forEach(function(q,i){if(q.k!==g.k)return;if(g.h<16&&Math.abs(g.x-q.x)<q.w/2-6){g.hal='takil';g.ht=0;g.ix=g.x;g.vx=0;g.h=0;g.vh=0;ses('top');}
   if(!q['u'+g.no]&&g.x>q.x-400&&g.x<q.x){q['u'+g.no]=1;soz('geri','Taş çıkmış, üstünden atla!',1.8);}});
  B.hava.forEach(function(b,i){if(!g.havA[i]&&Math.abs(b-g.x)<44&&g.h>58){g.havA[i]=1;g.ucus.push({t:0,b:1,x:b,y:havY(b)});ses('bal');}});
  if(g.k===1&&!g.kp&&g.x>B.kopru.a-430){g.kp=1;ipucu('Merdivenden yukarı, üst geçide',3);}
  if(g.k===1&&!g.trn&&g.x>B.kopru.b+130){g.trn=1;g.tx=g.cam-500;ses('tren');soz('geri','Bak, altımızdan tren geçiyor!',2.6);}
  B.top.forEach(function(q){if(q.k!==g.k)return;if(!q['u'+g.no]&&g.x>q.x-420){q['u'+g.no]=1;ipucu('Top uzaklaşınca geç',3.6);}
   if(Math.abs(topZ(q))<.34&&Math.abs(g.x-q.x)<50&&g.hal==='kos'){g.hal='itildi';g.ht=0;g.ix=g.x;g.vx=0;g.h=0;g.vh=0;ses('top');}
   if(ox<q.x+60&&g.x>=q.x+60)g.say.top++;});
  if(g.k===1&&g.x>B.omuz.a-420&&g.x<B.omuz.a&&!g.om1){g.om1=1;soz('baba','Gel, omzuma çık!',3.4);}
  if(g.k===1&&!g.telBit&&g.x>B.tel-420&&g.x<B.tel+110){g.tz=(g.tz||0)-dt;if(g.tz<=0){g.tz=1.15;ses('tel');}if(!g.tu){g.tu=1;ipucu('Telefon çalıyor! Yanına gelince AÇ',3.2);}}
  if(g.k===1&&!g.izBit&&g.x>B.tel+112){izleBas();return;}
  if(g.k===1&&g.x>=B.gecit.x){gecitBas();return;}
  if(g.k===0&&!g.cik&&g.x>=B.son-10){g.mod='ic';g.it=0;g.vx=0;g.h=0;g.vh=0;g.tab=[];ses('var');soz('geri','Geldik! Hadi içeri!',1.8);return;}
  if(g.k===0&&g.cik&&!g.kah&&g.x>=B.kahve-10){g.mod='kahve';g.it=0;g.vx=0;g.h=0;g.vh=0;g.kah=1;soz('anne','Sıcak çikolata molası!',2.6);return;}
  if(g.k===0&&g.x>=B.bitis-10){g.mod='son';g.ht=0;ses('var');return;}
 }else if(g.hal==='dustu'){g.ht+=dt;if(g.ht>.55&&!g.dk){g.dk=1;soz('geri','Tut elimi, hop!',1.4);}
  if(g.ht>1.55){g.hal='kos';g.x=g.cq.x+g.cq.w/2+44;g.h=0;g.vh=0;g.dk=0;g.cq['g'+g.no]=1;}}
 else if(g.hal==='tel'){g.ht+=dt;g.x+=(B.tel-34-g.x)*Math.min(1,dt*8);if(g.ht>1.2&&!g.tb){g.tb=1;soz('tel','Sürpriz! 5 balon senin!',2.4);ses('var');for(var bi=0;bi<5;bi++)g.ucus.push({t:-bi*.22,b:1,x:B.tel,y:FY[1]-190});}if(g.ht>2.8){izleBas();}}
 else if(g.hal==='izle'){izle(dt);}
 else if(g.hal==='takil'){g.ht+=dt;g.x=g.ix-yum(g.ht/.35)*62;if(g.ht>.8)g.hal='kos';}
 else if(g.hal==='itildi'){g.ht+=dt;g.x=g.ix-yum(g.ht/.4)*105;if(g.ht>1.15){g.hal='kos';}}
 else if(g.hal==='omza'){g.ht+=dt/.6;if(g.ht>=1){g.hal='omuz';g.x=g.Ba.x;soz('cocuk','Yaşasın!',1.6);ipucu('Balonları topla. Zıplayınca daha yükseğe uzanır',4);}}
 else if(g.hal==='omuz'){ilerle(g.Ba,Math.max(0,v)*335,dt,52);g.x=g.Ba.x;g.vx=g.Ba.v;
  B.balon.forEach(function(b,i){if(!g.balA[i]&&Math.abs(b-g.x-14)<46&&(i%3!==2||g.Ba.h>28)){g.balA[i]=1;g.ucus.push({t:0,b:1,x:b,y:balY(i)});ses('bal');}else if(!g.balA[i]&&i%3===2&&!g.yip&&g.x-b>60&&g.x-b<120){g.yip=1;ipucu('O balon yüksekteydi! ZIPLA, uzanırsın.',3.4);}});
  if(g.x>=B.omuz.b){g.hal='iner';g.ht=0;g.omuzBit=1;}}
 else if(g.hal==='iner'){g.ht+=dt/.6;if(g.ht>=1){g.hal='kos';g.x=g.Ba.x+70;g.vx=0;g.h=0;soz('baba','Hadi, koşmaya devam!',2);}}
 /* öndeki düşürür */
 var d=B.dusur[g.di];if(d&&g.x>=d.x&&g.hal==='kos'){g.di++;var o=g.on==='anne'?g.A:g.Ba,e=ESYA[d.e];var x1=Math.max(o.x-46,g.x+120);g.yer.push({e:d.e,t:0,x0:o.x-14,x:x1,k:g.k});soz(g.on,'Eyvah, '+['kalemim','silgim','kartım','mataram','defterim','atkım'][d.e]+' düştü!',2.2);ses('dusur');}
 g.yer=g.yer.filter(function(e){if(e.t>=.7&&e.k===g.k&&Math.abs(e.x-g.x)<48&&g.h<120){g.topla.push(e.e);g.ucus.push({t:0,e:e.e,x:e.x,y:yerY(e.k)-20-yuk(e.x)});soz('cocuk',ESYA[e.e].a+' bende!',1.5);ses('al');return false;}return true;});
 if(B.degis[g.si]!=null&&g.x>B.degis[g.si]&&g.hal==='kos'){g.si++;g.on=g.on==='anne'?'baba':'anne';soz(g.on,'Ben öne geçiyorum!',1.6);}
 anneBaba(dt,v);kamera(dt);
}
/* Baba elektrik direğine uzanır; çocuk DUR deyince yıldız alır, çöp adam nedenini gösterir. Baba hiçbir zaman dokunmaz, süre baskısı yok. */
function izleBas(){O.Ba.sk=null;O.hal='izle';O.izBit=1;O.ht=0;O.vx=0;O.ct=-1;O.cs=0;}
function izle(dt){var g=O,b=g.Ba,h=B.tel+84+58,d=h-b.x;g.ht+=dt;g.x+=(B.tel-34-g.x)*Math.min(1,dt*(g.x>B.tel?2.2:4));
 if(g.ct<0){ilerle(b,Math.abs(d)<5?0:kl(d*5,-230,260),dt,52);if(Math.abs(d)<7||g.ht>4){g.ct=0;b.v=0;soz('baba','Bu direk neymiş? Bir dokunayım.',60);ipucu('Babanı durdur! DUR düğmesine bas',60);}}
 else if(g.cs===0)g.ct+=dt;
 else{g.at+=dt;if(g.cs===1&&g.at>1.5&&!OKU.konusuyor(g)){g.cs=2;g.an=0;g.balon=null;}
  if(g.cs===2){g.an+=dt;if(g.an>6.2){g.cs=3;g.at=0;soz('baba','Haklısın, beni kurtardın!',2);}}
  if(g.cs===3&&g.at>1.9)g.hal='kos';}}
function durDe(){var g=O;g.cs=1;g.at=0;g.yil=1;g.ipuc=null;soz('cocuk','Dur baba! Işık yanıyor, dokunma!',2);g.ucus.push({t:0,y5:1,x:g.x,y:FY[1]-240});ses('gec');}
function havY(x){return x>B.gecit.x?FY[0]-222:FY[1]-yuk(x)-262;}
function balY(i){return FY[1]-(i%3===2?478:425);}
/* Kural herkese aynı: rögar, taş ve top anneyle babayı da etkiler. Kimin nerede dalgın olduğu baştan belli; zararsız, hemen kalkarlar. */
var DALGIN={cukur:['anne','baba','anne','baba','','','anne','baba'],tas:['','baba','','anne','baba','',''],top:['baba','','anne']};
function sakar(ad,o,dt,s){var g=O,i,q;
 if(o.sk){o.st+=dt;var t=o.st;o.v=0;o.h=o.vh=0;q=o.sq;
  if(o.sk==='dustu'){o.x=t<.3?o.sx+(q.x-o.sx)*yum(t/.3):t<1?q.x:kar(q.x,q.x+q.w/2+44,yum((t-1)/.55));if(t>.5&&!o.ss){o.ss=1;soz(ad,ad==='baba'?'Hop, ben de düştüm!':'Ay, ben de düştüm!',1.7);}if(t>1.55)o.sk=null;}
  else{o.x=o.sx-yum(t/.4)*(o.sk==='itildi'?105:62);if(o.sk==='itildi'&&t>.3&&!o.ss){o.ss=1;soz(ad,'Of, bana da çarptı!',1.7);}if(t>(o.sk==='itildi'?1.15:.8))o.sk=null;}
  return true;}
 if(g.mod!=='oyna'||o.h>16)return false;
 function vur(tur,k,q){if(o[tur+k]===g.no)return false;o[tur+k]=g.no;o.sk=tur==='cukur'?'dustu':tur==='tas'?'takil':'itildi';o.st=0;o.sx=o.x;o.sq=q;o.ss=0;ses(tur==='cukur'?'dus':'top');return true;}
 for(i=0;i<B.cukur.length;i++){q=B.cukur[i];if(q.k===g.k&&Math.abs(o.x-q.x)<q.w/2-16&&o.h===0&&vur('cukur',i,q))return true;}
 for(i=0;i<B.tas.length;i++){q=B.tas[i];if(q.k===g.k&&Math.abs(o.x-q.x)<q.w/2-6&&vur('tas',i,q))return true;}
 for(i=0;i<B.top.length;i++){q=B.top[i];if(q.k===g.k&&Math.abs(topZ(q))<.34&&Math.abs(o.x-q.x)<50&&vur('top',i,q))return true;}
 return false;}
function dalgin(tur,i,ad,o){return DALGIN[tur][i]===ad&&o[tur+i]!==O.no;}
function anneBaba(dt,v){var g=O,omz=g.k===1&&!g.omuzBit&&g.x>B.omuz.a-380&&g.x<B.omuz.b-300,s=FS[g.k];
 [['anne',g.A,48],['baba',g.Ba,52]].forEach(function(p){if(p[0]==='baba'&&g.hal==='izle')return;if(p[0]==='baba'&&(g.hal==='omza'||g.hal==='omuz'||g.hal==='iner')){if(g.hal!=='omuz'){p[1].v=0;}return;}
  var o=p[1],on=g.on===p[0],h=g.x+(on?205:-150)*s;if(sakar(p[0],o,dt,s))return;if(p[0]==='baba'&&omz)h=g.x<B.omuz.a?Math.max(g.x+120,Math.min(B.omuz.a+70,g.x+300)):g.x+80;if(p[0]==='anne'&&omz&&!on)h=g.x-150*s;if(p[0]==='anne'&&omz&&on)h=g.x+300;if(g.hal==='omuz')h=g.x-190;
  if(g.k===1&&g.mod==='oyna')h=Math.min(h,B.gecit.x+(on?70:-60));if(g.k===0)h=Math.min(h,hedef()+(on?66:-66));
  B.top.forEach(function(q,i){if(q.k===g.k&&o.x<q.x-40&&h>q.x-130){if(dalgin('top',i,p[0],o)){/* dalgın: topa bakmadan yürür */if(Math.abs(topZ(q))>.5&&o.x>q.x-100)h=q.x-60;else if(o.x>q.x-100)h=q.x-30;return;}var z=topZ(q),z2=Math.sin((g.t+.5)*TAU/q.p+q.f);if(Math.min(Math.abs(z),Math.abs(z2))<.5||z*z2<0)h=q.x-130;}});
  var d=h-o.x,vv=Math.abs(d)<5?0:kl(d*4.2,-190,d>330?560:Math.max(400,Math.abs(g.vx)+110));if(d<0&&Math.abs(d)<150&&g.vx>30)vv=Math.max(0,g.vx-140);
  ilerle(o,vv,dt,p[2]*s);
  B.cukur.concat(B.tas).forEach(function(q,i){var n=B.cukur.length;if(dalgin(i<n?'cukur':'tas',i<n?i:i-n,p[0],o))return;if(q.k===g.k&&o.h===0&&o.v>60&&o.x>q.x-q.w/2-34&&o.x<q.x){o.vh=640;o.h=.01;}});
 });}
function kamera(dt){var g=O,h=g.x-VW*(g.k===0&&g.x>hedef()-500?kar(.34,.26,yum((g.x-hedef()+500)/500)):.34)-VW*.1*yum(g.ko=kl((g.ko||0)+(g.mod==='gecit'?dt*1.2:-dt*.35),0,1));/* kamera yavaş yakalar: ani kayma olmasın */var kd=(h-g.cam)*Math.min(1,dt*3.6);g.cam+=kl(kd,-420*dt,Math.max(300,(g.hal==='omuz'?345:310))*dt);g.cam=Math.max(-260,g.cam);}

/* ---- trafik: üst şerit sola, alt şerit sağa. Geçitte biri varsa durur. ---- */
function renk(k){var a=RENK[rn++%RENK.length];return k===0&&a==='taksi'?'lacivert':a;}
var SER=[{y:474,s:1.14,yon:-1},{y:552,s:1.26,yon:1}],RENK=['taksi','beyaz','lacivert','yesil','taksi','beyaz'],rn=0;
function gecitX(k){return B.gecit.x+(k===0?B.gecit.dx*.7:B.gecit.dx*.35);}
function trafik(dt){var g=O;
 if(g.cam<B.ray[1]+260){g.arac=g.arac.filter(function(a){return a.x>B.ray[1]+330;});if(g.cam<B.ray[1]+140){g.arac=[];return;}}
 for(var k=0;k<2;k++){var L=SER[k],l=g.arac.filter(function(a){return a.k===k;}),dur=g.gec&&g.gec.t<9;
  l.sort(function(a,b){return (b.x-a.x)*L.yon;});
  l.forEach(function(a,i){var hed=a.vm,m=1e9,sx=gecitX(k)-L.yon*262;if(dur){var u=(sx-a.x)*L.yon;if(u>-6)m=u;}
   if(i>0){var o=l[i-1],u2=(o.x-a.x)*L.yon-352;m=Math.min(m,u2);}
   var iz=Math.sqrt(Math.max(0,2*230*(m-2)));a.fren=iz<a.v-2||a.v<8;hed=Math.min(hed,iz);a.v+=kl(hed-a.v,-420*dt,150*dt);if(m<3)a.v=Math.min(a.v,Math.max(0,m)*4);if(a.v<1&&hed<1)a.v=0;a.x+=a.v*L.yon*dt;a.don+=a.v*dt/(17*L.s);});
  var yakin=Math.abs(g.cam+VW/2-B.gecit.x)<1500,arl=yakin?620:1500,gx=L.yon>0?g.cam-260:g.cam+VW+260;
  if(g.mod!=='bekle'&&!(g.gec&&g.gec.t>.2)&&l.every(function(a){return Math.abs(a.x-gx)>arl;})&&(yakin||k===1||Math.random()<dt*.2))g.arac.push({k:k,ad:renk(k),x:gx,v:230,vm:215+rn%3*22,don:0});}
 g.arac=g.arac.filter(function(a){return a.x>g.cam-420&&a.x<g.cam+VW+420;});}

/* ---- yaya geçidi: dur, sola bak, sağa bak, sola bak, araba durunca geç ---- */
function gecitBas(){var g=O;g.A.sk=g.Ba.sk=null;g.mod='gecit';g.vx=0;g.h=0;g.x=B.gecit.x;g.gec={t:0,a:0,at:0,q:0};
 [0,1].forEach(function(k){var L=SER[k],sx=gecitX(k)-L.yon*262;if(!g.arac.some(function(a){return a.k===k&&(sx-a.x)*L.yon>60&&(sx-a.x)*L.yon<1100;}))g.arac.push({k:k,ad:renk(k),x:L.yon>0?Math.min(g.cam-240,sx-420):Math.max(g.cam+VW+240,sx+420),v:225,vm:225,don:0});});
 ses('dur');}
var GEC=[['Yaya geçidi. Dur!',1.3,0],['Sola bak',1.35,1],['Sağa bak',1.35,2],['Yine sola bak',1.2,1],['Arabalar durdu mu? Bekle',.5,0]];
function gecit(dt){var g=O,c=g.gec;c.t+=dt*.001;c.at+=dt;
 var A=g.A,Bb=g.Ba,on=g.on==='anne'?A:Bb,ar=on===A?Bb:A;
 if(c.a<5){[[on,72],[ar,-72]].forEach(function(p){var d=B.gecit.x+p[1]-p[0].x;ilerle(p[0],Math.abs(d)<4?0:kl(d*5,-240,300),dt,50);});
  g.bak=GEC[c.a][2];
  if(c.at>GEC[c.a][1]){if(c.a<4){c.a++;c.at=0;if(GEC[c.a][2])ses('bak');}
   else if([0,1].every(function(k){var L=SER[k],sx=gecitX(k)-L.yon*262;return g.arac.filter(function(a){return a.k===k&&(sx-a.x)*L.yon>-460&&(sx-a.x)*L.yon<520;}).every(function(a){var u=(sx-a.x)*L.yon;return u<-420||(a.v<2);});})){c.a=5;c.at=0;ses('gec');}}
 }else{g.bak=0;var q=Math.min(1,c.at/2.7);c.q=q;var e=q;g.x=B.gecit.x+B.gecit.dx*e;g.ph+=dt*6.4;A.ph+=dt*5;Bb.ph+=dt*5;on.x=g.x+kar(72,60,e);ar.x=g.x-kar(72,60,e);on.v=ar.v=150;g.vx=150;
  if(q>=1){g.k=0;g.mod='oyna';g.gec=null;g.vx=60;g.say.gecit++;soz('geri','Aferin, çok dikkatliydin!',2.2);}}
}
/* sıradaki durak: kapı, kahve molası, park */
function hedef(){return !O.cik?B.son:!O.kah?B.kahve:B.bitis;}
/* kapıdan içeri: gir, tabletle eğlen, dışarıda bekleyen anne babaya dön. Yalnız oyun: soru, puan, doğru yanlış yok. */
var IC={gir:1.6,kapi:4.4,ac:5.3,kapa:74,bit:74.9,don:77.4,son:79.2};
function duraga(a,b,m,n,h,dt){[[a,m],[b,n]].forEach(function(p){var d=h+p[1]-p[0].x;ilerle(p[0],Math.abs(d)<4?0:kl(d*5,-240,300),dt,50);});}
function ic(dt){var g=O;if(!g.tbt&&g.it>=IC.ac+1.2){/* tablette birkaç soru; bitene kadar sahne bekler */if(!g.tba){g.tba=1;TABLET.ac(function(){g.tbt=1;soz('cocuk','Bitti! Etrafa bakayım.',2);});}return;}var t0=g.it,t=g.it+=dt,on=g.on==='anne';function an(z){return t0<z&&t>=z;}
 duraga(on?g.A:g.Ba,on?g.Ba:g.A,-62,-150,B.son,dt);if(t<IC.gir)g.x+=(B.son-g.x)*Math.min(1,dt*6);
 if(an(IC.gir))soz('geri','İyi eğlenceler! Biz buradayız.',2.4);if((t>IC.gir&&t<IC.kapi)||(t>IC.bit&&t<IC.don))g.ph+=dt*7;
 if(t>IC.ac-.6&&t<IC.bit){if(Math.floor(t0/.9)!==Math.floor(t/.9))tabEk(null);g.tab=g.tab.filter(function(b){b.t+=dt;return b.t<4.5;});}
 [HY.cat,HY.cat+1,HY.cat+1.9,HY.cat+2.6].forEach(function(q){if(an(IC.ac+HY.ev+q))ses('cit');});if(an(IC.ac+HY.ev+HY.kir))ses('kir');if(an(IC.ac+HY.ev+HY.kir+TER.at))ses('vin');if(an(IC.ac+HY.ev+HY.kir+TER.kon))ses('top');
 if(an(IC.bit+.2))soz('cocuk','Çok eğlendim!',2);if(an(IC.don)){birak(['ev','evon']);ses('var');soz('geri','Hoş geldin! Yürüyelim mi?',2);}
 if(t>=IC.son){g.cik=1;g.mod='oyna';g.x=B.son;ipucu('Yola devam! Parmağını ileri it',3);}}
function tabEk(x){var g=O;if(!g.tab||g.tab.length>16)return;g.tn=(g.tn||0)+1;g.tab.push({x:x==null?-120+(g.tn*83)%240:x,t:0,n:g.tn%4});if(x!=null)ses('bal');}
function kahve(dt){var g=O;g.it+=dt;duraga(g.Ba,g.A,92,-92,B.kahve,dt);g.x+=(B.kahve-g.x)*Math.min(1,dt*6);if(g.it>2.9&&!g.kb){g.kb=1;soz('cocuk','Mmm, çok güzel!',2);ses('al');}if(g.it>5.8){g.on='baba';g.mod='oyna';soz('baba','Şimdi parka!',2);}}
function son(dt){var g=O;g.ht+=dt;var A=g.A,Bb=g.Ba,on=g.on==='anne'?A:Bb,ar=on===A?Bb:A;
 [[on,62],[ar,-62]].forEach(function(p){var d=B.bitis+p[1]-p[0].x;ilerle(p[0],Math.abs(d)<4?0:kl(d*5,-240,300),dt,50);});g.x+=(B.bitis-g.x)*Math.min(1,dt*6);g.vx=0;
 if(g.ht>3.4&&!g.bitti&&!OKU.konusuyor(g)){g.bitti=1;var n=g.topla.length;bolumBitti('Parka vardınız! Düşen <b>'+n+' eşyanın</b> '+(n===6?'hepsini':n+' tanesini')+' topladın, toplam <b>'+g.bal2+' balon</b> yakaladın.'+(g.yil?' Babanı elektrik direğinden kurtardığın için <b>1 yıldız</b> aldın.':''));}}

/* ---- çizim ---- */
function ara(x){return x-O.cam;}
function gor(x,w){var q=ara(x);return q>-w&&q<VW+w;}
function balonYaz(x,y,m,alt){X.font='700 21px system-ui,sans-serif';var w=X.measureText(m).width+28;x=kl(x,w/2+8,VW-w/2-8);y=Math.max(y,70);X.fillStyle='#f4f1ea';yr(X,x-w/2,y-38,w,38,12);X.fill();cok(X,[x-8,y-1,x+8,y-1,x,y+10]);X.fill();X.fillStyle='#23282c';X.textAlign='center';X.fillText(m,x,y-12);}
var SIS=.6,KOYU=.2;
function sahne(){var g=O,c=X,i;
 var k=OL*DP;c.setTransform(k,0,0,k,0,KY*k);
 var gk=c.createLinearGradient(0,-KY,0,320);gk.addColorStop(0,'#a7b0b7');gk.addColorStop(1,'#cfd2d1');c.fillStyle=gk;c.fillRect(0,-KY-2,VW,KY+330);
 c.fillStyle='rgba(120,130,139,.22)';for(i=0;i<5;i++){var bx=((i*420-g.cam*.05-g.t*3)%2100+2100)%2100-300;c.beginPath();c.ellipse(bx,-10+i%3*34,230,30,0,0,TAU);c.fill();}
 var u=uzak(),ux=-((g.cam*.3)%u.w+u.w)%u.w;for(;ux<VW;ux+=u.w)koy(c,u,ux,-24);
 FONX.forEach(function(f){if(gor(f.x+f.w/2,f.w/2+10))koy(c,BOL[f.t](f.i),Math.round(ara(f.x)),0);});
 /* hafif sis: arka planın karşıtlığını düşürür (ışık güvenliği), koşanları öne çıkarır */g.ac=kl((g.ac||0)+(g.mod==='son'||g.mod==='ic'?.006:-.006),0,1);c.fillStyle='rgba(118,126,132,'+(SIS-g.ac*.42)+')';c.fillRect(0,-KY,VW,318+KY);
 SOKAK.forEach(function(s){if(gor(s.x,80))sokakLevha(c,ara(s.x),286,s.a);});
 /* zemin */
 var kd=kaldirim(),y;function dose(y,h){c.save();c.beginPath();c.rect(0,y,VW,h);c.clip();for(var x=-((g.cam%kd.w)+kd.w)%kd.w;x<VW;x+=kd.w)koy(c,kd,x,y);c.restore();}
 dose(318,72);c.fillStyle='rgba(20,22,24,.25)';c.fillRect(0,318,VW,7);c.fillStyle='#8c8985';c.fillRect(0,388,VW,6);c.fillStyle='#4a4846';c.fillRect(0,394,VW,9);
 var yd=yolDoku();for(var x=-((g.cam%yd.w)+yd.w)%yd.w;x<VW;x+=yd.w)koy(c,yd,x,402);
 c.fillStyle='rgba(206,200,186,.6)';for(x=-((g.cam%150)+150)%150;x<VW;x+=150)c.fillRect(x,482,78,4);
 /* geçit çizgileri */
 if(gor(B.gecit.x,400)){var a0=ara(B.gecit.x);/* geçtikten sonra çizgiler yavaşça solar: kayan şerit karşıtlığı düşük kalsın */g.zs=g.k===0?Math.max(.3,(g.zs||1)-.02):1;c.save();c.globalAlpha=g.zs;c.fillStyle='#a9a498';for(i=-3;i<=2;i++){var u1=a0+i*46+8,d1=B.gecit.dx+4;cok(c,[u1+d1+2,408,u1+d1+25,408,u1+28,556,u1,556]);c.fill();}c.restore();
  c.fillStyle='rgba(206,200,186,.75)';c.fillRect(ara(gecitX(0))+92+16,408,6,72);c.fillRect(ara(gecitX(1))-114-16,488,6,68);
  c.fillStyle='#c5a63c';c.fillRect(a0+B.gecit.dx-110,378,220,9);c.fillRect(a0-120,574,240,11);}
 c.fillStyle='#4a4846';c.fillRect(0,560,VW,4);for(y=566;y<730+KY;y+=169)dose(y,170);var ks=ara(2050);if(ks>0){var ak=acikKaldirim();c.save();c.beginPath();c.rect(0,566,ks,170+KY);c.clip();for(y=580;y<730+KY;y+=170)for(x=-((g.cam%ak.w)+ak.w)%ak.w;x<VW;x+=ak.w)koy(c,ak,x,y);c.fillStyle='#5e6262';c.fillRect(0,566,ks,15);c.restore();}c.fillStyle='#94918c';c.fillRect(0,560,VW,8);
 /* zemini koyult: kayan taş ve çizgi karşıtlığı düşük kalsın (ışık güvenliği) */c.fillStyle='rgba(58,60,63,'+KOYU+')';c.fillRect(0,318,VW,420+KY);
 KAPAK.forEach(function(q){if(!gor(q[0],60))return;c.save();c.translate(ara(q[0]),q[1]);c.scale(1,.36);c.fillStyle='rgba(20,20,20,.35)';c.beginPath();c.arc(0,4,42,0,TAU);c.fill();c.fillStyle=q[2];c.beginPath();c.arc(0,0,36,0,TAU);c.fill();c.strokeStyle='rgba(70,52,20,.7)';c.lineWidth=2.6;[30,20,10].forEach(function(z){c.beginPath();c.arc(0,0,z,0,TAU);c.stroke();});for(var i=0;i<12;i++){c.beginPath();c.moveTo(Math.cos(i*TAU/12)*10,Math.sin(i*TAU/12)*10);c.lineTo(Math.cos(i*TAU/12)*30,Math.sin(i*TAU/12)*30);c.stroke();}c.restore();});
 /* raylar */
 var r0=Math.max(0,ara(B.ray[0])),r1=Math.min(VW,ara(B.ray[1])),koprude=g.k===1&&gor((B.ray[0]+B.ray[1])/2,1100);
 if(r1>r0){c.save();c.beginPath();c.rect(r0,318,r1-r0,460+KY);c.clip();rayZemin(c,r0,r1);rayHat(c,r0,r1,470,g.cam);rayHat(c,r0,r1,616,g.cam);if(g.trn)trenCiz(c,ara(g.tx),616,.88);c.restore();c.fillStyle='#6d6a67';if(ara(B.ray[0])>0)c.fillRect(r0-10,392,14,340+KY);if(ara(B.ray[1])<VW)c.fillRect(r1-4,392,14,340+KY);}
 YAP.forEach(function(q){if(gor(q.x,20))yaprak(c,ara(q.x),q.y,q.s*(q.y>560?1.25:.85),q.r,q.k);});
 if(gor(BAHCE.x+500,520))koy(c,bahce(),Math.round(ara(BAHCE.x)),318);
 B.cukur.forEach(function(q){if(gor(q.x,160))cukur(c,ara(q.x),FY[q.k]+2,q.w,FS[q.k]);});
 B.tas.forEach(function(q){if(gor(q.x,90))tasCiz(c,ara(q.x),FY[q.k]+2,q.w*FS[q.k]);});
 function sus(kk){SUS.forEach(function(s){if(s.k!==kk||!gor(s.x,140))return;var x=ara(s.x),e=FS[kk];
  if(s.t==='direk')direkLevha(c,x,kk?592:384,1);else if(s.t==='tel')telefon(c,x,kk?606:384,1.12,O.k===1&&!O.telBit&&Math.abs(O.x-B.tel)<450&&O.t%1.15<.6?O.t:0);else if(s.t==='duba')duba(c,x,kk?590:384,e);else if(s.t==='park')parkLevha(c,x,kk?588:330,kk?1.05:.9);else if(s.t==='levha')gecitLevha(c,x,kk?590:334,kk?1.12:.76);
  else if(s.t==='konteyner')konteyner(c,x,kk?600:352,1);else if(s.t==='scooter')scooter(c,x,kk?600:346,1);else engelBariyer(c,x,kk?FY[1]:FY[0],e);});}
 sus(0);
 var geciyor=g.mod==='gecit'&&g.gec.a>=5,yy=geciyor?kar(FY[1],FY[0],g.gec.q):FY[g.k],ss=geciyor?kar(FS[1],FS[0],g.gec.q):FS[g.k];
 if(g.gir<GIR){var gq=yum(g.gir/GIR);yy=kar(356,FY[1],gq);ss=kar(.8,1,gq);}
 function park(){B.park.forEach(function(p){if(!gor(p.x,360))return;var o=window[p.r]();c.drawImage(o.k,ara(p.x)-o.w*p.s/2,(p.r==='pikap'?462:452)-o.h*p.s+12,o.w*p.s,o.h*p.s);});
  KUTU.forEach(function(p){if(gor(p.x,160))kutuluCiz(c,ara(p.x),462,1.14);});DURAN.forEach(function(p){if(gor(p.x,160))arabaCiz(c,p.ad,ara(p.x),462,1.14,-1,0,false);});YAN.forEach(function(p){if(gor(p.x,160))arabaCiz(c,p.ad,ara(p.x),556,1.24,1,0,false);});if(g.k===1)DUBA.forEach(function(x){if(gor(x,30))babaDuba(c,ara(x),592,1);});
  if(gor(8260+D,300)){konteyner(c,ara(8205+D),440,1.12);konteyner(c,ara(8345+D),440,1.12);}
  if(koprude)koprCiz(c,B.kopru,FY[1],g.cam,0);}
 function serit(q){g.arac.forEach(function(a){if(a.k===q&&gor(a.x,200))arabaCiz(c,a.ad,ara(a.x),SER[q].y,SER[q].s,SER[q].yon,a.don,a.fren);});}
 if(geciyor){park();serit(0);serit(1);sus(1);aile(yy,ss);}
 else if(g.k===0){aile(yy,ss);park();serit(0);serit(1);sus(1);}
 else{park();serit(0);serit(1);sus(1);aile(yy,ss);}
 if(koprude)koprCiz(c,B.kopru,FY[1],g.cam,1);
 g.ucus.forEach(function(q){if(q.t<0)return;var t=yum(q.t),i=q.b||q.y5?0:q.e,hx=q.b?VW/2+236:VW/2-190+i*64,px=kar(ara(q.x),hx,t),py=kar(q.y,34,t)-Math.sin(t*3.1)*40;if(q.y5)yildiz(c,kar(ara(q.x),VW/2-248,t),py,kar(26,15,t));else if(q.b)balon(c,px,py,kar(1,.5,t),0);else esyaCiz(c,ESYA[q.e].b,px,py,kar(1.3,.95,t));});
 if(g.gir<.35)acilis(g.gir+ACS);
 ust();
 if(g.mod==='ic'){var oa=Math.min(yum((g.it-IC.kapi)/(IC.ac-IC.kapi)),1-yum((g.it-IC.kapa)/(IC.bit-IC.kapa)));if(oa>0)oda(oa);}
}
function yuz(){var g=O;if(g.mod==='gecit'&&g.bak)return g.bak===2?['c_prof',true]:['c_prof',false];return null;}
function aile(y,s){var g=O,c=X,k=g.k,yur=g.mod==='gecit',A=[],on=g.on;
 function amp(v){return kl(Math.abs(v)/330,0,1.15);}
 B.top.forEach(function(q){if(q.k===k&&gor(q.x,200)){direkCiz(c,ara(q.x),FY[k],FS[k],false);if(topZ(q)<=0)topCiz(c,ara(q.x),FY[k],FS[k],topZ(q));}});
 B.hava.forEach(function(b,i){if((b>B.gecit.x?0:1)===k&&!g.havA[i]&&gor(b,40))balon(c,ara(b),havY(b)+Math.sin(g.t*1.4+i)*4,1,g.t+i);});
 if(k===1&&!g.omuzBit)B.balon.forEach(function(b,i){if(!g.balA[i]&&gor(b,40))balon(c,ara(b),balY(i)+Math.sin(g.t*1.4+i)*5,1,g.t+i);});
 g.yer.forEach(function(e){if(!gor(e.x,60))return;var t=e.t,ey=yerY(e.k)-yuk(e.x)-6-Math.sin(Math.min(1,t)*Math.PI)*50*(1-t*.4)-(1-t)*70;golge(c,ara(kar(e.x0,e.x,t)),yerY(e.k)-yuk(e.x)+4,24,6,.4);esyaCiz(c,ESYA[e.e].b,ara(kar(e.x0,e.x,t)),ey-8,1.25*FS[e.k]);});
 function veli(ad,o){var omz=ad==='baba'&&(g.hal==='omuz'||g.hal==='omza'||g.hal==='iner'),v=o.v,cm=ad==='baba'&&!g.omuzBit&&g.k===1&&g.hal==='kos'&&g.x>B.omuz.a-140&&g.x<B.omuz.b-500&&Math.abs(v)<60;
  var a=yur?(g.gec.a>=5?.5:amp(v)*.8):amp(v);if(o.sk!=='dustu')golge(c,ara(o.x),y+2-yuk(o.x),46*s,9*s,.5);
  var bs=ad==='anne'?(g.balon&&g.balon.k==='anne'||g.mod==='son'||g.mod==='ic'?'anne2':'anne1'):(g.balon&&g.balon.k==='baba'?'baba2':'baba1'),st={x:ara(o.x),y:y-(yur?0:6)-yuk(o.x),s:s,ph:o.ph,amp:a,hava:o.h,zip:o.h>8,bas:bs,sevin:(g.mod==='son'&&g.ht>.6)||(g.mod==='ic'&&g.it>IC.don),comel:cm||(omz&&g.hal!=='omuz'),tasi:omz&&g.hal==='omuz'};
  if(yur&&!o.h)st.tut=o.x>g.x?[null,-.75]:[.75,null];if(yur&&g.bak)st.basDon=(g.bak===2?1:-1)*(ad==='anne'?.12:.12);
  if(ad==='baba'&&g.hal==='izle'){st.ayna=true;st.x=ara(o.x);if(g.ct>=0)st.tut=[1.2*yum(g.ct/1.2)*(g.cs?1-yum(g.at/.5+(g.cs>1?1:0)):1),null];}
  return st;}
 function cizV(ad,o){var st=veli(ad,o),q=o.sq,p=o.st;if(!o.sk)return kisi(c,ad,st);st.amp=0;st.hava=0;st.zip=false;
  if(o.sk!=='dustu'){var h=o.sk==='takil'?p*1.35:p;st.comel=h>.25&&h<.85;st.don=-.28*Math.sin(kl(h/1.1,0,1)*Math.PI);return kisi(c,ad,st);}
  /* rögara girer, kollarını açıp tırmanır */var di=165*s,yy=p<.3?yum(p/.3)*di:p<1?di:kar(di,0,yum(Math.min(1,(p-1)/.55*1.4)))-Math.sin(Math.min(1,(p-1)/.55)*Math.PI)*60;c.save();if(p<1.2){c.beginPath();c.rect(0,-KY,VW,y+KY+4*s);c.ellipse(ara(q.x),y+2,q.w/2,16*s,0,0,TAU);c.clip();}st.y+=yy;st.sevin=p<1;st.zip=p>=1;var r=kisi(c,ad,st);c.restore();return r;}
 if(g.mod==='ic'){var t=g.it,q=t<IC.gir?0:t<IC.kapi?(t-IC.gir)/(IC.kapi-IC.gir):t<IC.bit?1:t<IC.don?1-(t-IC.bit)/(IC.don-IC.bit):0,m=t<IC.bit?'c_prof2':'c_agiz',cs={x:ara(B.son+210*yum(Math.min(1,q*1.3))),y:kar(y,212,q),s:s*kar(1,.44,q),ph:g.ph,amp:q>0&&q<1?.6:0,bas:q>0&&q<1?m:'c_on',cevir:q>0&&q<1&&t<IC.bit};
  if(t>=IC.don){cs.sevin=true;cs.hava=Math.abs(Math.sin(kl(t-IC.don,0,1.6)*Math.PI/.8))*26;}if(t<IC.gir)cs.x=ara(g.x);
  g.icp=[cs.x+g.cam,cs.y-205*cs.s];if(q<.98){c.save();c.globalAlpha=kl((1-q)*7,0,1);if(q<.5)golge(c,cs.x,cs.y+2,34*cs.s,7*cs.s,.45);if(q>.02)kisi(c,'cocuk',cs);c.restore();}
  cizV('baba',g.Ba);cizV('anne',g.A);if(q<=.02)kisi(c,'cocuk',cs);}
 else if(gor(B.kahve,400)&&k===0&&(g.mod==='kahve'||g.cik)){var kx=ara(B.kahve),ot=g.mod==='kahve'&&g.it>.9;
  sandalye(c,kx-92,y,s,1);sandalye(c,kx+92,y,s,-1);
  if(ot){kisi(c,'anne',{x:kx-90,y:y-66*s,s:s,otur:true,bas:'anne2',ph:0,amp:0,tut:[1.2,.9]});kisi(c,'baba',{x:kx+90,y:y-66*s,s:s,otur:true,bas:'baba1',ayna:true,ph:0,amp:0,tut:[1.2,.9]});kisi(c,'cocuk',{x:kx,y:y-22*s,s:s,bas:g.it>2.7?'c_agiz':'c_on',ph:0,amp:0,tut:[.5,-.5]});masaCiz(c,kx,y+4,s);[-32,0,32].forEach(function(q){bugu(c,kx+q*s,y-94*s,g.t+q);});}
  else masaCiz(c,kx,y-6,s);}
 if(g.mod==='ic'||(g.mod==='kahve'&&g.it>.9)){aileSoz(y,s);return;}
 var st={x:ara(g.x),y:y-yuk(g.x),s:s,ph:g.ph,amp:amp(g.vx),hava:g.h,zip:g.h>4,bas:'c_q3',cevir:true};
 if(Math.abs(g.vx)<25&&g.mod!=='gecit'){st.bas=g.hal==='izle'&&g.ct>.4?'c_agiz':'c_on';st.cevir=false;}
 if(g.vx<-30){st.cevir=false;}
 if(yur){st.amp=g.gec.a>=5?.6:0;st.tut=[-.6,.6];st.bas=g.gec.a>=5?'c_prof2':'c_on';st.cevir=g.gec.a>=5;var f=yuz();if(f){st.bas=f[0];st.cevir=f[1];}}
 if(g.mod==='son'){st.bas='c_on';st.cevir=false;st.amp=0;st.sevin=g.ht>.4;st.hava=Math.abs(Math.sin(kl(g.ht-.5,0,1.8)*Math.PI/.9))*34;}
 if(g.hal==='omza'||g.hal==='omuz'||g.hal==='iner'){
  cizV('anne',g.A);var b=veli('baba',g.Ba),t=g.hal==='omuz'?1:g.hal==='omza'?yum(g.ht):1-yum(g.ht),r;
  b.bassiz=true;var sy=kar(y-150*s,y-g.Ba.h-236*s,g.hal==='omuz'?1:t),bx=ara(g.Ba.x);
  if(g.hal==='omuz'){/* önce çocuğun gövdesi, sonra baba, en önde çocuğun ön bacağı */
   r=kisi(c,'baba',b);var oy=r.omuz[1]-20*s,ox=r.omuz[0]-12*s;
   kisi(c,'cocuk',{x:ox,y:oy,s:s,otur:true,bas:'c_q3',cevir:true,ph:0,amp:0,egim:.02});r.basCiz();
   kisiBacak(c,ox,oy,s);
  }else{kisi(c,'baba',Object.assign(b,{bassiz:false}));var x0=g.hal==='omza'?ara(g.bx0):ara(g.Ba.x+70);st.x=kar(x0,bx-9,t);st.y=kar(y,y-236*s*.8+70*s,t)-Math.sin(t*Math.PI)*70;st.hava=0;st.zip=true;st.bas='c_agiz';st.cevir=false;kisi(c,'cocuk',st);}
 }else{
  var ark=on==='anne'?['baba',g.Ba]:['anne',g.A],one=on==='anne'?['anne',g.A]:['baba',g.Ba];cizV(ark[0],ark[1]);cizV(one[0],one[1]);
  if(g.hal==='dustu'){var q=g.cq,p=g.ht,x,yy,dn=0;if(p<.3){x=g.x+(q.x-g.x)*yum(p/.3);yy=yum(p/.3)*112*s;}else if(p<1){x=q.x;yy=112*s;}else{var e=(p-1)/.55;x=kar(q.x,q.x+q.w/2+44,yum(e));yy=kar(112*s,0,yum(Math.min(1,e*1.4)))-Math.sin(Math.min(1,e)*Math.PI)*70;}
   c.save();if(p<1.15){c.beginPath();c.rect(0,-KY,VW,y+KY+4*s);c.ellipse(ara(q.x),y+2,q.w/2,16*s,0,0,TAU);c.clip();}st.x=ara(x);st.y=y+yy;st.hava=0;st.amp=0;st.zip=p>=1;st.bas=p<1?'c_agiz':'c_on';st.cevir=false;st.sevin=p<1;kisi(c,'cocuk',st);c.restore();
  }else if(g.hal==='itildi'||g.hal==='takil'){var h=g.hal==='takil'?g.ht*1.35:g.ht;golge(c,st.x,y+2,40*s,8*s,.5);st.amp=0;st.comel=h>.25&&h<.85;st.don=-.32*Math.sin(kl(h/1.1,0,1)*Math.PI);st.bas='c_agiz';st.cevir=false;kisi(c,'cocuk',st);}
  else{golge(c,st.x,st.y+2,(36-g.h*.06)*s,7*s,.5);kisi(c,'cocuk',st);}
 }
 B.top.forEach(function(q){if(q.k===k&&gor(q.x,200)){if(topZ(q)>0)topCiz(c,ara(q.x),FY[k],FS[k],topZ(q));direkCiz(c,ara(q.x),FY[k],FS[k],true);}});
 aileSoz(y,s);
}
function aileSoz(y,s){var g=O,k=g.k,on=g.on;
 if(g.balon&&!(k===0&&g.ipuc&&g.mod==='oyna')){var w=g.balon.k,px,py=y-300*s;if(w==='geri')w=on==='anne'?'baba':'anne';if(w==='tel'){px=B.tel;py=y-330;}else if(w==='cocuk'&&g.mod==='ic'&&g.icp){px=g.icp[0];py=g.icp[1];}else if(w==='cocuk'){px=g.x;py=y-(g.hal==='omuz'?400:230)*s-g.h;}else{px=(w==='anne'?g.A:g.Ba).x;py=y-((w==='anne'?285:312)-((w==='anne'?g.A:g.Ba).sk==='dustu'?150:0))*s;}balonYaz(ara(px),py-yuk(px),g.balon.m);}}
/* bekleme sahnesi, üstten: içeride çocuk ve yeni arkadaş, sağdaki kafeteryada anne, bahçede böcek inceleyen baba. a saydamlık */
function oda(a){var g=O,c=X,t=g.it,u=t-IC.ac,z=Math.min(VW/960,(H0+KY*2)/690),hi=H0+KY*2;c.save();c.globalAlpha=a;c.fillStyle='#74726f';c.fillRect(-2,-KY-2,VW+4,H0+KY*2+6);c.translate(VW/2-480*z,-KY+(hi-690*z)*.5);c.scale(z,z);
 koy(c,bahceZemin(),-370,-420);
 function de(m,x,y,t0,s,k){k=k||9;if(u<t0||u>t0+s)return;c.save();c.globalAlpha=a*Math.min(1,(u-t0)*4,(t0+s-u)*4);c.font='700 19px system-ui,sans-serif';var w=c.measureText(m).width+24;c.fillStyle='#ece8de';yr(c,x-w/2,y-32,w,32,10);c.fill();cok(c,[x-7,y-1,x+7,y-1,x,y+k]);c.fill();c.fillStyle='#23282c';c.textAlign='center';c.fillText(m,x,y-9);c.restore();}
 function masa(x,y,w){c.fillStyle='rgba(40,36,32,.25)';c.fillRect(x-w/2+4,y+8,w,34);c.fillStyle='#8a6a4a';c.fillRect(x-w/2,y,w,34);c.fillStyle='#a5835d';c.fillRect(x-w/2,y-22,w,26);}
 function tb(x,y){c.fillStyle='#2b3033';yr(c,x-22,y-22,44,24,4);c.fill();c.fillStyle='#5b7f92';c.fillRect(x-18,y-19,36,18);c.fillStyle='#d3a93c';c.beginPath();c.arc(x-6+Math.sin(t*1.2)*6,y-10,4,0,TAU);c.fill();}
 saatCiz(c,330,112,24,kl(u/(IC.kapa-IC.ac),0,1));
 /* sınıf: öbürleri tabletine bakar; o etrafa bakar, oyuncağını sıkar, 3 boyutlu yazıcıyı merak eder */
 function kes(y){c.save();c.beginPath();c.rect(-400,-450,1800,450+y);c.clip();}
 function ogr(i,x,y,s){kisi(c,'ogr'+i,{x:x,y:y,s:s,bas:'y_o'+i,basDon:Math.sin(t*.7+i*2)*.025,ph:0,amp:0,tut:[.45,-.45]});}
 yazici(c,477,198,kl((u-1)/(HY.son-1),0,1),t);
 kes(300);ogr(1,152,318,.6);ogr(3,292,318,.6);c.restore();masa(152,276,96);tb(152,276);masa(292,276,96);tb(292,276);
 kes(362);ogr(0,90,392,.7);ogr(2,354,392,.7);
 var sk=yum((u-5)*2)*(1-yum((u-8.2)*2)),st={x:222,y:392,s:.74,bas:'c_on',basDon:Math.sin(t*1.1)*.03,ph:0,amp:0,tut:[1.15,.75]};
 if(u>2.4&&u<3.6){st.bas='c_prof';}else if(u>3.6&&u<4.8){st.bas='c_prof';st.cevir=true;}else if(u>8.4){st.bas=u>HY.son+2.6?'c_agiz':u>HY.son-.6?'c_on':'c_q3';st.cevir=u<=HY.son-.6;st.basDon=.03;if(u>HY.son-.2&&u<HY.son+2){st.basDon=Math.sin((u-HY.son)*8.5)*.17*Math.sin(kl((u-HY.son+.2)/2.2,0,1)*Math.PI);}}
 kisi(c,'cocukEv',st);sikma(c,266,300,sk*(.5-.5*Math.cos(t*4.2)));
 c.restore();[90,222,354].forEach(function(x){masa(x,350,108);tb(x,350);});
 de('Hop, sık bırak!',222,184,5.4,2.4,40);de('Aa, 3 boyutlu yazıcı!',222,184,8.8,2.6,40);de('Vay, araba yaptı!',222,184,HY.son+3,2.6,40);
 /* düşünce balonu: yazıcıdan neler çıkar? */
 if(u>HY.b1-.3&&u<HY.ev+1.2){var bk=Math.min(1,yum((u-HY.b1+.3)*2));c.save();c.globalAlpha=a*bk;c.fillStyle='#e6e2d8';[[258,222,5],[272,206,8]].forEach(function(q){c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.fill();});hayalBulut(c,330,130,210,142);
  [[HY.b1,HY.b2,0],[HY.b2,HY.b3,1],[HY.b3,HY.b4,3],[HY.b4,99,2]].forEach(function(q){var o=yum((u-q[0])*2.2)*(1-yum((u-q[1]+.45)*2.2));if(o<=0)return;c.globalAlpha=a*bk*o;if(q[2]===0)elKonsol(c,330,130,.95);else if(q[2]===1)buyukKonsol(c,330,132,.8);else if(q[2]===3){var ku=.5+.5*Math.sin((u-HY.b3)*3.2);elKonsol(c,284,132,.5+.16*ku);buyukKonsol(c,384,132,.66-.16*ku);c.fillStyle='#23282c';c.font='800 26px system-ui,sans-serif';c.textAlign='center';c.fillText('?',338,142);}else basiliCiz(c,330,184,.38,yum((u-HY.b4-.2)/1.9));});c.restore();}
 /* kafasını sallar, balon dağılır */
 var dg=(u-HY.son+.7)/2.2;if(dg>0&&dg<1){c.save();for(var bi=0;bi<9;bi++){var ba=bi*TAU/9,bd=kar(40,120,yum(dg));c.globalAlpha=a*.95*(1-yum(dg));c.fillStyle='#e6e2d8';c.beginPath();c.arc(330+Math.cos(ba)*bd*1.3,130+Math.sin(ba)*bd*.6-dg*20,34*(1-dg*.6),0,TAU);c.fill();}c.restore();}
 /* kafeterya */
 var gu=Math.sin(t*2.2)*.05;
 kes(362);kisi(c,'anneYol',{x:704,y:404,s:.56,bas:Math.floor(t/2.6)%2?'anne2':'anne1',basDon:gu,ph:0,amp:0,tut:[1.1,.1]});kisi(c,'veli1',{x:786,y:398,s:.55,bas:'y_v1',basDon:-gu,ph:0,amp:0,tut:[.6,-.6]});kisi(c,'veli2',{x:868,y:404,s:.55,bas:'y_v2',basDon:gu*.8,ayna:true,ph:0,amp:0,tut:[1.1,.1]});
 c.restore();masa(786,346,210);[-62,0,62].forEach(function(q,i){c.fillStyle=i===1?'#a9533c':'#e2ddd0';yr(c,780+q,327,13,13,3);c.fill();bugu(c,786+q,320,t+i);});
 de('Ha ha ha!',704,218,2.6,2);de('Hi hi hi!',868,218,4.4,2);de('Çay mı, kahve mi?',770,208,8,2.4);de('Ha ha ha!',800,208,11.6,2);
 /* bahçe */
 bocekler(c,268,590,t);golge(c,196,604,52,10,.4);kisi(c,'baba',{x:190,y:600,s:.72,bas:u>6&&u<9?'baba2':'baba1',basDon:.24+Math.sin(t*.8)*.04,comel:true,egim:.2,ph:0,amp:0,tut:[.72,.15]});buyutec(c,240,536);
 de('Aa, uğur böceği!',206,424,6.2,2.6);de('Karıncalar yürüyüşte!',216,424,10.6,2.6);
 /* çocuğun oynadığı tablet, yakından */
 c.save();c.translate(738,556);c.fillStyle='#2b3033';yr(c,-172,-108,344,212,18);c.fill();c.fillStyle='#5b7f92';yr(c,-160,-97,320,190,8);c.fill();c.save();yr(c,-160,-97,320,190,8);c.clip();c.fillStyle='#6b8f78';c.beginPath();c.ellipse(-60,120,210,60,0,0,TAU);c.fill();c.fillStyle='#5f836d';c.beginPath();c.ellipse(130,120,170,52,0,0,TAU);c.fill();
 (g.tab||[]).forEach(function(b){var v=b.t/4.5,x=b.x+Math.sin(b.t*1.3+b.n)*9,y=78-v*190;c.globalAlpha=a*Math.min(1,b.t*2.5);if(b.n===3)yildiz(c,x,y,15);else if(b.n===1)esyaCiz(c,ESYA[Math.floor(b.x+150)%6].b,x,y,.8);else balon(c,x,y,.8,b.t);});c.restore();c.restore();
 c.font='800 21px system-ui,sans-serif';c.fillStyle='#ece8de';yr(c,590,412,296,34,10);c.fill();c.fillStyle='#23282c';c.textAlign='center';c.fillText('Tablete dokun, balon uçur',738,436);g.tz0=[VW/2-480*z+738*z,z];c.restore();
 var h=yum((u-HY.ev)/1.2)*(1-yum((u-HY.ev-HY.uz)/.9));if(h>0)ev(a*h,u-HY.ev);}
/* evdeki hayal: basılmış anne salonda kıpırdamadan durur; iki gün boyunca bir oyundan öbürüne geçilir; sonunda figürün plastik kabuğu yumurta gibi çatlayıp dökülür, içinden canlı anne çıkar */
var HY={b1:11.4,b2:13.4,b3:15.4,b4:17.8,ev:20.6,gun:26,tit:26.6,cat:28.2,kir:31.2,uz:40.8};HY.son=HY.ev+HY.uz+.9;
var UGR=[['tab',0,3.6],['kon',3.6,8.4],['vid',8.4,13],['el',13,17.4],['kon',17.4,21.6],['tab',21.6,99]];
function ug(a,v){var o=0;UGR.forEach(function(q){if(q[0]===a)o=Math.max(o,(q[1]?yum((v-q[1])/.6):1)*(1-yum((v-q[2])/.6)));});return o;}
/* salonda montsuz ve çoraplılar; askıdan alınca giyinirler */
function giy(k){return O.gir+ACS>=GIY[k]?k:k+'Ev';}
function askidaMont(c,x,y,s,r){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=r[2];cok(c,[-34,6,-46,66,-32,70,-22,20]);c.fill();cok(c,[34,6,46,66,32,70,22,20]);c.fill();var g=c.createLinearGradient(-34,0,34,0);g.addColorStop(0,r[1]);g.addColorStop(.4,r[0]);g.addColorStop(1,r[2]);c.fillStyle=g;c.beginPath();c.moveTo(-12,-4);c.quadraticCurveTo(-36,0,-34,14);c.lineTo(-30,96);c.lineTo(30,96);c.lineTo(34,14);c.quadraticCurveTo(36,0,12,-4);c.quadraticCurveTo(0,8,-12,-4);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;c.beginPath();c.moveTo(0,4);c.lineTo(1,96);c.stroke();c.restore();}
function askilik(c,v,yer){var x=872,y=618;golge(c,x,y,46,8,.4);c.strokeStyle='#5d4735';c.lineCap='round';c.lineWidth=9;c.beginPath();c.moveTo(x,y-6);c.lineTo(x,y-262);c.moveTo(x-34,y);c.lineTo(x,y-22);c.lineTo(x+34,y);c.stroke();c.lineWidth=6;c.beginPath();c.moveTo(x-40,y-262);c.quadraticCurveTo(x-34,y-240,x,y-240);c.quadraticCurveTo(x+34,y-240,x+40,y-262);c.moveTo(x,y-262);c.lineTo(x,y-276);c.stroke();
 [['baba',30,-250,1.05,-190],['anne',-32,-250,.95,-180],['cocuk',-4,-214,.72,-104]].forEach(function(q){var t=yum((v-GIY[q[0]]+.5)/.5);if(t>=1)return;var p=yer[q[0]];askidaMont(c,kar(x+q[1],p,t),kar(y+q[2],610+q[4],t)-Math.sin(t*Math.PI)*46,q[3],KISI[q[0]].ust);});}
/* oyunun başı: evden çıkış, asansör, basamaklar */
function acilis(v){var c=X,g=O,hi=H0+KY*2,z=Math.min(VW/960,hi/690),A0=1-yum((v-AC0+.2)/.4),A=1-yum((v-AC1+.2)/.4),son=1-yum((v-ACS+.1)/.45),iv=g.iv||0,av=g.av||0,vx=0;
 function uc(y,s,ac,yan,dx){[['baba',-yan*1.05,0,'baba1'],['anne',yan*1.05,0,'anne2'],['cocuk',0,12*s,'c_on']].forEach(function(k,i){var x=480+(dx||0)+k[1];golge(c,x,y+k[2]+2,40*s,8*s,.4);kisi(c,k[0],{x:x,y:y+k[2],s:s,ph:av+i*1.3,amp:ac*iv*.55,bas:k[3],hava:i===2?g.h*s*.7:0,zip:i===2&&g.h>4});});}
 c.save();c.globalAlpha=son;c.fillStyle='#8f8a82';c.fillRect(-2,-KY-2,VW+4,hi+6);c.translate(VW/2-480*z,-KY+(hi-690*z)*.5);c.scale(z,z);
 if(A<1){var w=v-AC1,k=yum((w-.3)/.55),q=yum((w-.75)/1.75);koy(c,acMerdiven(),-370,-420);
  function kap(){c.save();c.beginPath();c.rect(286,42,190,258);c.clip();[-1,1].forEach(function(e){var x=381+(e<0?-95:0)+e*k*93;c.fillStyle='#98a0a4';c.fillRect(x,42,95,258);c.fillStyle='rgba(228,234,236,.18)';c.fillRect(x+30,42,22,258);c.fillStyle='#646b6f';c.fillRect(e<0?x+93.5:x,42,1.5,258);});c.restore();}
  var bs=q*6,kat=Math.floor(bs)+yum((bs%1)*1.7),py=kar(296,606,kat/6),ps=kar(.72,1.02,q),px=kar(-99,0,yum(q*1.6));
  if(q<.02){c.save();c.beginPath();c.rect(286,42,190,258);c.clip();}uc(py,ps,q>0&&q<1?1:0,kar(50,128,yum(q*1.5)),px);if(q<.02)c.restore();
  if(k<1)kap();korkuluk(c);}
 if(A0<1&&A>0){c.save();c.globalAlpha=son*A;koy(c,acDaire(),-370,-420);var d=yum((v-AC0-.15)/.6),m=yum((v-AC0-.7)/1.3);if(m<=.02){c.save();c.beginPath();c.rect(332,122,296,438);c.clip();}else daireKanat(c,d);uc(kar(540,622,m),kar(.8,1.04,m),m>0&&m<1?1:0,kar(66,132,m),kar(26,0,m));if(m<=.02){c.restore();daireKanat(c,d);}c.restore();}
 if(A0>0){/* salon: kanepeden atlar, üçü sağa, kapıya koşar */c.save();c.globalAlpha=son*A0;koy(c,evZemin(),-370,-420);var W=EV.pencere,S=EV.saat;gokPencere(c,W[0],W[1],W[2],W[3],.06);tul(c,W[0],W[1],W[2],W[3]);koy(c,evOn(),-370,-420);saatYuz(c,S[0],S[1],9/24);tvCiz(c,EV.tv[0],EV.tv[1],g.t,0,0);
  var at=yum(v/.42),k2=Math.max(0,v-2.75),yr1=yum((v-.42)/1.05),ko=(v>.42&&v<1.4)||k2>0?1:0,kx=kar(EV.cocuk[0],590,at)+yr1*105+k2*k2*260+k2*60,ky=kar(EV.cocuk[1],622,at)-Math.sin(at*Math.PI)*40;vx=yr1*150+k2*k2*240+k2*60;
  if(at>0)tabletCizAt(c,EV.cocuk[0]-88,EV.cocuk[1]-10,g.t);
  askilik(c,v,{baba:240+vx,anne:400+vx,cocuk:kx});
  [['baba',240+vx,'baba1'],['anne',400+vx,ko>.1?'anne1':'anne2']].forEach(function(p,i){golge(c,p[1],612,46,9,.45);kisi(c,giy(p[0]),{x:p[1],y:610,s:1,ph:av*1.1+i,amp:ko>0?iv:0,bas:p[2]});});
  if(at>=1)golge(c,kx,ky+2,36,7,.45);
  if(at<=0){kisi(c,giy('cocuk'),{x:kx,y:ky,s:1.02,otur:true,bas:'c_on',ph:0,amp:0,tut:[.75,.9]});tabletCizAt(c,EV.cocuk[0]+48,EV.cocuk[1]-46,g.t);}
  else kisi(c,giy('cocuk'),{x:kx,y:ky,s:1.02,bas:ko?'c_q3':v>.42?'c_on':'c_agiz',cevir:!!ko,ph:av*1.3,amp:at>=1&&ko?iv:0,zip:at<1||g.h>4,hava:g.h*.8});
  c.restore();}
 c.restore();
 if(A0>.9)balonYaz(VW/2+(400+vx-480)*z,-KY+(hi-690*z)*.5+308*z,v<1.35?'Hadi, çıkıyoruz!':v<2.7?'Önce montlarımızı giyelim!':'Tamam, koş!');}
function saatYuz(c,x,y,gun){var sa=gun*24,i;c.fillStyle='#4c5357';c.beginPath();c.arc(x,y,47,0,TAU);c.fill();c.fillStyle='#d5d1c5';c.beginPath();c.arc(x,y,42,0,TAU);c.fill();c.strokeStyle='#33393d';c.lineCap='round';c.lineWidth=2.5;for(i=0;i<12;i++){var q=i*TAU/12;c.beginPath();c.moveTo(x+Math.cos(q)*34,y+Math.sin(q)*34);c.lineTo(x+Math.cos(q)*38,y+Math.sin(q)*38);c.stroke();}[[sa/12,20,6],[sa,31,3.5]].forEach(function(k){c.lineWidth=k[2];c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(k[0]*TAU)*k[1],y-Math.cos(k[0]*TAU)*k[1]);c.stroke();});}
function tabletCizAt(c,x,y,t){c.save();c.translate(x,y);c.rotate(-.1);tabletCiz(c,t);c.restore();}
function ev(a,v){var g=O,c=X,t=g.it,z=Math.min(VW/960,(H0+KY*2)/690),hi=H0+KY*2,gun=kl(v/HY.gun,0,1)*2,kon=ug('kon',v),vid=ug('vid',v),el=ug('el',v),tab=ug('tab',v),tv=Math.max(kon,vid),i,W=EV.pencere,S=EV.saat;c.save();c.globalAlpha=a;c.fillStyle='#8a6f54';c.fillRect(-2,-KY-2,VW+4,hi+6);c.translate(VW/2-480*z,-KY+(hi-690*z)*.5);c.scale(z,z);
 koy(c,evZemin(),-370,-420);var ad=gokPencere(c,W[0],W[1],W[2],W[3],gun);tul(c,W[0],W[1],W[2],W[3]);koy(c,evOn(),-370,-420);
 /* pencereden giren ışık: güneş yürüdükçe yerdeki izi kayar, akşam söner */
 var gz=(gun%1)*2,gi=gz<1.1?Math.sin(kl(gz/1.1,0,1)*Math.PI):0,kx=kar(170,-170,kl(gz/1.1,0,1));if(gi>0){c.fillStyle='rgba(222,196,130,'+(.16*gi)+')';cok(c,[W[0]+kx,500,W[0]+W[2]+kx,500,W[0]+W[2]+kx*1.7+20,650,W[0]+kx*1.7-20,650]);c.fill();}
 c.font='700 18px system-ui,sans-serif';c.textAlign='center';c.fillStyle='#e6e2d8';yr(c,W[0]+10,W[1]+W[3]+10,80,28,9);c.fill();c.fillStyle='#23282c';c.fillText(ad,W[0]+50,W[1]+W[3]+30);
 /* saat: bir gün 24 saat; akrep iki tur, yelkovan yirmi dört tur */
 saatYuz(c,S[0],S[1],gun+8/24);
 tvCiz(c,EV.tv[0],EV.tv[1],t,vid,kon);
 var sx=EV.cocuk[0],sy=EV.cocuk[1],sas=v>HY.kir+.4,key=(v>1.1&&v<4.9)||(v>13.9&&v<16.7);
 function esya(w,f,px,py,s){/* w=1 elinde, w=0 koltukta */c.save();c.translate(kar(px,sx+48,w),kar(py,sy-46,w));c.rotate(-.12*w);c.scale(s,s*kar(.42,1,w));f();c.restore();}
 function tE(){tabletCiz(c,t);}function eE(){elKonsol(c,0,0,.62);}
 if(tab<.5)esya(tab,tE,sx-88,sy-8,1);if(el<.5)esya(el,eE,sx-88,sy-30,1);
 /* terlik gelirken başını hızla sağa çeker */
 var tf=v-HY.kir,kac=yum((tf-TER.bas+.34)/.24)*(1-yum((tf-TER.kon-.15)/.5));
 kisi(c,'cocukEv',{x:sx,y:sy,s:1.02,don:kac*.66,otur:true,bas:sas||key?'c_agiz':tv>.5?'c_q3':'c_on',cevir:!sas&&!key&&tv>.5,basDon:sas||tv>.5?0:.07+Math.sin(t*.9)*.02,ph:0,amp:0,tut:vid>.5?[.5,.3]:[.75,.9]});
 if(kon>.02){c.save();c.globalAlpha=a*kon;kumanda(c,sx+48,sy-40,.9);c.restore();}
 if(tab>=.5)esya(tab,tE,sx-88,sy-8,1);if(el>=.5)esya(el,eE,sx-88,sy-30,1);
 golge(c,EV.anne[0],EV.anne[1]+10,80,14,.4);
 var ag=kabukAnne(c,EV.anne[0],EV.anne[1],1.02,yum((v-HY.tit)/1.2),kl((v-HY.cat)/(HY.kir-HY.cat),0,1),tf,t);
 if(tf>TER.al-.3){var ty=terlikYer(tf,[EV.anne[0]+kar(24,-34,yum((tf-TER.al)/.45)),EV.anne[1]-kar(170,292,yum((tf-TER.al)/.45))],sx,sy-150,EV.tv[0]-6,EV.tv[1]-112);c.save();c.globalAlpha=a*kl((tf-TER.al+.3)*5,0,1);terlik(c,ty[0],ty[1],ty[2],1);c.restore();}
 /* gece loşluğu, yavaş */
 var ge=.5-.5*Math.cos(((gun%1)-.25)*TAU);c.fillStyle='rgba(30,36,52,'+(.2*ge)+')';c.fillRect(-370,-420,1700,1500);
 function de(m,x,y,t0,n){var o=Math.min(1,(v-t0)*4,(t0+n-v)*4);if(o<=0)return;c.save();c.globalAlpha=a*o;c.font='800 24px system-ui,sans-serif';c.textAlign='center';var w=c.measureText(m).width+34;var kx0=x;x=Math.max(x,w/2+44);c.fillStyle='#ece8de';yr(c,x-w/2,y-42,w,42,12);c.fill();cok(c,[kx0-9,y-1,kx0+9,y-1,kx0,y+16]);c.fill();c.fillStyle='#23282c';c.fillText(m,x,y-13);c.restore();}
 de('Çıt... çıtır...',ag[0],ag[1]-14,HY.cat+.3,2.4);de('Hadi kapat!',ag[0],ag[1]-14,HY.kir+1.6,1.5);de('Kapat artık, kapat!',ag[0],ag[1]-14,HY.kir+3.2,2.6);de('Oh, ne güzel! Annem hiç laf etmiyor.',sx,sy-196,1.3,3.4);de('Oyna oyna bitmiyor!',sx,sy-196,14,2.6);
 /* hayal çerçevesi */
 c.restore();c.save();c.globalAlpha=a;c.fillStyle='#d9d5ca';var R=46*z,n=Math.ceil(VW/(R*1.3)),m=Math.ceil(hi/(R*1.3));for(i=0;i<=n;i++)[-KY-R*.35,H0+KY+R*.35].forEach(function(y){c.beginPath();c.arc(i*VW/n,y,R,0,TAU);c.fill();});for(i=0;i<=m;i++)[-R*.35,VW+R*.35].forEach(function(x){c.beginPath();c.arc(x,-KY+i*hi/m,R,0,TAU);c.fill();});
 if(v>2&&v<HY.kir){c.fillStyle='#e6e2d8';yr(c,VW-150,H0+KY-92,106,48,14);c.fill();c.fillStyle='#23282c';c.font='800 21px system-ui,sans-serif';c.textAlign='center';c.fillText('Geç',VW-97,H0+KY-61);}c.restore();}
function yb0(){return 8-Math.min(KY,KY*.6);}
function kisiBacak(c,x,y,s){var K=KISI.cocuk;c.save();c.translate(x,y);c.scale(s,s);bacakCiz(c,K,2,-K.ayak*.25,1.22,1.4);c.restore();}
function ust(){var g=O,c=X,i,yb=8-Math.min(KY,KY*.6);
 c.save();c.translate(0,yb);
 var x0=VW/2-222;c.fillStyle='rgba(35,40,44,.85)';yr(c,x0,0,510,52,14);c.fill();
 for(i=0;i<6;i++){var v=g.topla.indexOf(i)>=0&&!g.ucus.some(function(q){return q.e===i;});c.globalAlpha=v?1:.24;esyaCiz(c,ESYA[i].b,VW/2-190+i*64,27,.95);c.globalAlpha=1;}
 if(g.yil&&!g.ucus.some(function(q){return q.y5;})){c.fillStyle='rgba(35,40,44,.85)';yr(c,VW/2-276,0,48,52,14);c.fill();yildiz(c,VW/2-252,27,17);}
 balon(c,VW/2+226,20,.55,0);c.fillStyle='#f4f1ea';c.font='800 22px system-ui,sans-serif';c.textAlign='left';c.fillText(g.bal2,VW/2+248,34);c.restore();
 if(g.hal==='izle'&&g.cs===0&&g.ct>.3){c.save();c.globalAlpha=yum((g.ct-.3)*2);var lx=Math.max(162,VW*.2+60),ly=yb+122;c.fillStyle='rgba(236,233,225,.97)';yr(c,lx-115,ly,230,184,16);c.fill();c.beginPath();c.rect(lx-115,ly,230,184);c.clip();uyari(c,lx,ly+176,.85);c.restore();}
 if(g.hal==='izle'&&g.cs===2){var ax=VW/2,ay=yb+66;c.fillStyle='rgba(236,233,225,.97)';yr(c,ax-215,ay,430,246,16);c.fill();c.fillStyle='#23282c';c.textAlign='center';c.font='800 24px system-ui,sans-serif';c.fillText(g.an<1.7?'Direğe dokunursan...':g.an<3.9?'Elektrik çarpar!':'Çok tehlikeli. Asla dokunma!',ax,ay+36);copAdam(c,ax,ay+222,g.an);}
 if(g.mod==='gecit')bakis(yb+66);
 else if(g.ipuc&&g.mod==='oyna')serit2(g.ipuc.m,yb+66);
 if(g.mod==='oyna'){
  kolCizim();
  var tl=telYakin(),du=g.hal==='izle'&&g.cs===0&&g.ct>.3,om=g.hal==='kos'&&!g.omuzBit&&g.k===1&&g.x>=B.omuz.a-60&&g.x<B.omuz.b-500&&Math.abs(g.Ba.x-g.x)<190;dugme(om?['OMZA','ÇIK']:[du?'DUR!':tl?'AÇ':'ZIPLA'],om||tl||du);}
}
function kolCizim(iki){/* iki: sağa ve sola da itilir */var c=X;
  var r=62,ky=H0+KY*.8-96,kx=108;if(EL.bas){kx=EL.bx;ky=EL.by;}
  c.fillStyle='rgba(35,40,44,.42)';c.beginPath();c.arc(kx,ky,r,0,TAU);c.fill();c.strokeStyle='rgba(244,241,234,.75)';c.lineWidth=3;c.beginPath();c.arc(kx,ky,r,0,TAU);c.stroke();
  var dx=EL.bas?kl(EL.x-EL.bx,-55,75):0;c.fillStyle='#f4f1ea';c.beginPath();c.arc(kx+dx,ky,30,0,TAU);c.fill();c.fillStyle='#c65f12';if(iki){cok(c,[kx+dx+4,ky-10,kx+dx+19,ky,kx+dx+4,ky+10]);c.fill();cok(c,[kx+dx-4,ky-10,kx+dx-19,ky,kx+dx-4,ky+10]);c.fill();}else{cok(c,[kx+dx-8,ky-13,kx+dx+14,ky,kx+dx-8,ky+13]);c.fill();}
  if(!EL.bas){c.fillStyle='rgba(244,241,234,.9)';cok(c,[kx+r+12,ky-14,kx+r+32,ky,kx+r+12,ky+14]);c.fill();if(iki){cok(c,[kx-r-12,ky-14,kx-r-32,ky,kx-r-12,ky+14]);c.fill();}}}
function dugme(m,mavi){var c=X,zx=VW-104,zy=H0+KY*.8-96;EL.zx=zx;EL.zy=zy;c.fillStyle=mavi?'#2f6b8a':'#c65f12';c.beginPath();c.arc(zx,zy,66,0,TAU);c.fill();c.fillStyle='#fff';c.textAlign='center';c.font='800 '+(m[1]?21:24)+'px system-ui,sans-serif';if(m[1]){c.fillText(m[0],zx,zy-3);c.fillText(m[1],zx,zy+21);}else c.fillText(m[0],zx,zy+9);}
function kumanda(m,mavi,iki){kolCizim(iki);if(m)dugme(m,mavi);}
function serit2(m,y){var c=X;c.font='800 24px system-ui,sans-serif';var w=c.measureText(m).width+40;c.fillStyle='rgba(244,241,234,.95)';yr(c,VW/2-w/2,y,w,46,12);c.fill();c.fillStyle='#23282c';c.textAlign='center';c.fillText(m,VW/2,y+32);}
function bakis(y){var g=O,c=X,a=g.gec.a,m=a<5?GEC[a][0]:'Şimdi karşıya geç';var w=430,x=VW/2;c.fillStyle='rgba(244,241,234,.96)';yr(c,x-w/2,y,w,a<5?196:56,16);c.fill();c.fillStyle='#23282c';c.textAlign='center';c.font='800 28px system-ui,sans-serif';c.fillText(m,x,y+38);if(a>=5)return;
 /* yakın yüz: karşıdan bakıldığı için onun solu ekranın solu (yolu karşısına almış) */
 var f=yuz(),im=RES[f?f[0]:'c_on'];c.save();c.beginPath();c.rect(x-80,y+48,160,148);c.clip();c.translate(x,y+190);if(f&&f[1])c.scale(-1,1);c.scale(.72,.72);c.drawImage(im,-90,-200);c.restore();
 [[-1,1],[1,2]].forEach(function(o){var on=g.bak===o[1];c.fillStyle=on?'#c65f12':'#c9c5bb';c.save();c.translate(x+o[0]*140,y+118);c.scale(o[0],1);cok(c,[-34,-13,6,-13,6,-32,42,0,6,32,6,13,-34,13]);c.fill();c.restore();c.fillStyle='#23282c';c.font='700 17px system-ui,sans-serif';c.fillText(o[0]<0?'SOL':'SAĞ',x+o[0]*140,y+176);});}

/* ---- ses ---- */
var AC=null,SESK=true;
function ses(t){if(!SESK||!AC)return;try{var z=AC.currentTime,n=function(f,f2,s,v,tip,g){var o=AC.createOscillator(),k=AC.createGain();o.type=tip||'sine';o.frequency.setValueAtTime(f,z+(g||0));o.frequency.exponentialRampToValueAtTime(f2,z+(g||0)+s);k.gain.setValueAtTime(.0001,z+(g||0));k.gain.linearRampToValueAtTime(v,z+(g||0)+.012);k.gain.exponentialRampToValueAtTime(.0001,z+(g||0)+s);o.connect(k);k.connect(AC.destination);o.start(z+(g||0));o.stop(z+(g||0)+s+.02);};
 ({adim:function(){n(120,70,.06,.05,'triangle');},bas:function(){n(110,60,.1,.1,'triangle');},zip:function(){n(260,560,.2,.09);},dus:function(){n(300,90,.35,.11);},top:function(){n(150,55,.3,.2,'triangle');},al:function(){n(660,665,.12,.09);n(880,885,.2,.09,'sine',.1);},bal:function(){n(780,1100,.16,.08);},vin:function(){n(320,980,.45,.06,'sine');},cit:function(){n(1500,900,.04,.06,'triangle');n(1100,700,.03,.05,'triangle',.07);},kir:function(){for(var i=0;i<7;i++)n(900-i*90,420-i*40,.07,.07,'triangle',i*.1);},tren:function(){for(var i=0;i<16;i++)n(92+i%2*14,70,.11,.05,'triangle',i*.21);},tel:function(){for(var i=0;i<6;i++)n(i%2?1040:860,i%2?1035:855,.07,.045,'triangle',i*.07);},dusur:function(){n(420,240,.18,.07,'triangle');},korna:function(){n(466,464,.13,.07,'triangle');n(466,464,.2,.07,'triangle',.18);},miy:function(){n(620,880,.14,.05);n(880,520,.24,.05,'sine',.14);},vak:function(){for(var i=0;i<3;i++)n(360,250,.09,.05,'triangle',i*.17);},su:function(){for(var i=0;i<6;i++)n(300+i*60,180+i*20,.16,.03,'triangle',i*.05);},mot:function(){n(74,66,.14,.045,'triangle');},dur:function(){n(330,328,.18,.08);n(262,260,.25,.08,'sine',.18);},bak:function(){n(520,540,.1,.06);},gec:function(){n(523,524,.13,.08);n(659,660,.13,.08,'sine',.13);n(784,785,.24,.08,'sine',.26);},var:function(){[523,659,784,1047].forEach(function(f,i){n(f,f+1,.32,.09,'sine',i*.16);});}}[t]||function(){})();}catch(e){}}
$('ses').onclick=function(){SESK=!SESK;this.textContent=SESK?'Ses açık':'Ses kapalı';};

/* ---- dokunma ---- */
function nk(e){return{x:e.clientX/OL,y:e.clientY/OL-KY};}
tv.addEventListener('pointerdown',function(e){e.preventDefault();if(AC&&AC.state==='suspended')AC.resume();if(BOLUM.dokun)BOLUM.dokun(e);});
/* bütün bölümlerin ortak kumandası: solda ileri itme, sağda tek düğme */
function kol(e,p,tus){if(p.x>VW*.62){EL.zb=e.pointerId;tus();}else if(!EL.bas){EL.bas=1;EL.id=e.pointerId;EL.bx=kl(p.x,64,VW);EL.by=kl(p.y,120,H0+KY-66);EL.x=p.x;try{tv.setPointerCapture(e.pointerId);}catch(q){}}}
function parkDokun(e){if(!O||O.mod==='bekle')return;var p=nk(e);if(O.mod==='ic'){var hv=O.it-IC.ac-HY.ev;if(hv>0&&hv<HY.uz+.5){if(hv>2&&hv<HY.tit-.8&&p.x>VW-170&&p.y>H0+KY-112)O.it=IC.ac+HY.ev+HY.tit-.8;return;}if(O.it>IC.kapi&&O.it<IC.kapa)tabEk(O.tz0?kl((p.x-O.tz0[0])/O.tz0[1],-140,140):0);return;}kol(e,p,zipla);}
tv.addEventListener('pointermove',function(e){if(EL.bas&&e.pointerId===EL.id){EL.x=nk(e).x;if(EL.x-EL.bx>95)EL.bx=EL.x-95;if(EL.bx-EL.x>70)EL.bx=EL.x+70;}});
['pointerup','pointercancel'].forEach(function(t){addEventListener(t,function(e){if(EL.bas&&e.pointerId===EL.id)EL.bas=null;});});
addEventListener('blur',function(){EL.bas=null;TUS={};});
document.addEventListener('touchmove',function(e){if(e.target===tv)e.preventDefault();},{passive:false});
addEventListener('keydown',function(e){TUS[e.key]=1;if((e.key===' '||e.key==='ArrowUp')&&!e.repeat){if($('bas').hidden)e.preventDefault();if(BOLUM.tus)BOLUM.tus();}});
addEventListener('keyup',function(e){delete TUS[e.key];});

var no=0,son0=0;
/* öbür bölümlerin kullandığı ortak parçalar */
var ORTAK={hiz:hiz,ses:ses,sesAc:sesAc,nk:nk,kol:kol,balonYaz:balonYaz,serit:serit2,kumanda:kumanda,dugme:dugme,merkez:function(p){if(EL.bas){EL.bx=EL.x=p.x;}},sifirla:function(){EL.bas=null;TUS={};}};
/* sayfa yeni sürüme geçerse oyun aynı yerden sürer */
var KEY=['x','k','topla','bal2','di','si','on','yil','omuzBit','telBit','izBit','balA','havA','om1','tu','kp','trn','cik','kah'];
function surdur(){var h=window.claude&&window.claude.hot;if(!h)return;try{h.snapshot(function(){var o=bolumYarim()||(window.MOLA.oyunda()?{}:null);return o?{kosu:o,bolum:BOLUM.id}:{};});
 var al=function(d){var o=d&&d.kosu,b=d&&BOLUMLER.filter(function(q){return q.id===(d.bolum||'park');})[0];if(o&&b)bolumSec(b,o);};
 if(h.ready)h.ready(al);else al(h.data);}catch(e){}}
function sesAc(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();}catch(e){}}
/* 1. bölüm: evden parka. n>1: bu açılışta yeniden oynanıyor, salonu atlayıp bahçe kapısından başlar */
function parkBasla(n){sesAc();yeni();O.no=++no;O.mod='oyna';if(n>1)O.gir=-.01;else ipucu('Parmağını ileri it, koş',4);}
function parkSurdur(o){if(typeof o.x!=='number'){parkBasla(1);return;}parkBasla(2);O.gir=GIR;KEY.forEach(function(k){if(o[k]!=null)O[k]=o[k];});O.x=Math.max(B.bas,O.x-60);if(O.omuzBit!==1&&O.x>B.omuz.a)O.x=B.omuz.a-200;O.A.x=O.x+(O.on==='anne'?205:-150);O.Ba.x=O.x+(O.on==='baba'?205:-150);O.cam=O.x-VW*.34;if(O.trn)O.tx=O.cam+5000;O.balon=null;ipucu('Kaldığın yerden devam!',3);}
function parkYarim(){if(!O||O.mod==='bekle'||O.mod==='son'||O.gir<GIR)return null;var o={};KEY.forEach(function(k){o[k]=O[k];});return o;}
function parkResim(c,w,h){var z=h/330;c.scale(z,z);w/=z;c.fillStyle='#b9c0c3';c.fillRect(0,0,w,330);c.save();c.beginPath();c.rect(0,0,w,262);c.clip();koy(c,BOL.park(0),-60,-56);c.restore();c.fillStyle='rgba(118,126,132,.18)';c.fillRect(0,0,w,262);c.fillStyle='#8c8985';c.fillRect(0,262,w,68);c.fillStyle='#6f6c69';c.fillRect(0,262,w,5);
 [['baba',110,'baba1',1],['anne',385,'anne1',2],['cocuk',250,'c_q3',0]].forEach(function(p){golge(c,p[1],306,40,7,.4);kisi(c,p[0],{x:p[1],y:304,s:p[0]==='cocuk'?1:.86,ph:p[3],amp:.9,bas:p[2],cevir:p[0]==='cocuk'});});balon(c,315,60,1,1);balon(c,190,44,.9,2);}
bolumEkle({id:'park',ad:'Evden parka',alt:'Annen, baban ve sen: koş, zıpla, düşen eşyaları topla.',resim:parkResim,basla:parkBasla,bosalt:function(){yeni();},adim:adim,sahne:sahne,tus:zipla,dokun:parkDokun,yarim:parkYarim,surdur:parkSurdur,dur:function(){EL.bas=null;TUS={};}});
function dongu(t){requestAnimationFrame(dongu);var d=Math.min(.05,(t-son0)/1000||0);son0=t;if(!document.hidden&&!document.getElementById('cikP')){while(d>0){var q=Math.min(d,1/60);BOLUM.adim(q);d-=q;}BOLUM.sahne();}}
window.__adim=function(d){BOLUM.adim(d);};window.__ciz=function(){BOLUM.sahne();};
var kal=ADLAR.length;ADLAR.forEach(function(a){var i=new Image();i.onload=i.onerror=function(){if(--kal===0){yuzler(RES);yeni();O.no=0;BOLUMLER.forEach(function(b){b.hazir=1;});bolumCiz();surdur();if(!window.__elle)requestAnimationFrame(dongu);else BOLUM.sahne();}};i.src='img/'+a+'.webp?v=1';RES[a]=i;});
}
