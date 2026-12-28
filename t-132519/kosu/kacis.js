/* Bölüm: evde kaçış. Tableti bırakmaz, odasını toplamaz, gülerek kaçar; annesi söylenir ve arkasından yumuşak şeyler fırlatır.
   Baba hep çocuğun tarafındadır: kendisi de dağınıktır, laf etmez, onunla kaçar, isabeti de o alır, odayı onunla toplar.
   Kural: kaçış kısa, iş bitmeden bölüm ilerlemez. En komik kısım (dev yastık, uçan anne baba, yastığa atlama) yalnız işler bitince açılır.
   Sıra: koltuk > kaç1 > ders (toplar havada bekler, doğru topu seç; süre yok) > kaç2 > oda (arkasına bakmadan sepete at) > dev > uç > atla > son.
   Isabet can yakmaz: çorap başa konar, battaniye hayalet yapar. Kayıp ve ceza yok. */
'use strict';
(function(){
if(typeof document==='undefined')return;
/* Babanın sekiz sözü, kayıt sırasıyla. Kayıt gelince SESLI=1 yap, dosyaları ses/b1.mp3 ... ses/b8.mp3 diye koy. Öteki sözler yalnız yazı. */
var BABA=['Şşşt, ben de dağınığım, annene söyleme!','Annen geliyor, kaç kaç kaç!','Eğil, yastık geliyor!','Hadi, gel birlikte toplayalım!','Çorapları bana at, ben tutarım!','Tüh, kaçırdım!','Oda tertemiz, biz neymişiz be!','Helal olsun, çak bakalım!'],SESLI=0,KAC_SES={};
BABA.forEach(function(m,i){if(SESLI)KAC_SES[m]='ses/b'+(i+1)+'.mp3';});
var TOPZ=.45,TOPH=470,K=null,ZE=650,UF=300,L=230,ZA=.62,TUR=['yastik','corap','pelus','corap','yastik','tisort'];
var MODLAR=['koltuk','kac1','ders','kac2','oda','dev'];
/* fırlatma düzeni (hep anne atar). n: ne, x: nereye ('*' çocuğa, 'y' yanına, 'b' babaya), d: uçuş süresi, w: sonraki için bekleme, s: söz */
var DALGA={
 koltuk:[{n:'corap',x:-.5,d:1.7,w:2.3},{n:'yastik',x:.5,d:1.7,w:2.4,s:['b',BABA[0],2.6]},{n:'corap',x:'b',d:1.5,w:2.2},{n:'pelus',x:-.5,d:1.5,w:2},{n:'yastik',x:.5,d:1.35,w:1.4}],
 kac1:[{n:'corap',x:'*',d:1.6,w:2.2,s:['b',BABA[1]]},{n:'yastik',x:'*',d:1.55,w:1.2,s:['a','Gelin buraya kaçaklar!']},{n:'terlik',x:'b',d:1.5,w:1.8},{n:'pelus',x:'*',d:1.45,w:2},{n:'yastik',x:'*',d:1.4,w:1.7,s:['a','Ders sizi bekliyor!']},{n:'corap',x:'*',d:1.35,w:0},{n:'tisort',x:'b',d:1.6,w:1.8}],
 kac2:[{n:'battaniye',uz:1,x:0,d:1.9,w:3,s:['b',BABA[2]]},{n:'corap',x:'*',d:1.35,w:0,s:['a','Yerdeki çoraplar ne olacak?']},{n:'corap',x:'b',d:1.5,w:2.4},{n:'yastik',x:'*',d:1.25,w:.8},{n:'pelus',x:'*',d:1.25,w:2,s:['a','Kitaplar yatağın altında!']},{n:'battaniye',x:0,d:1.6,w:3},{n:'yastik',x:'*',d:1.2,w:0},{n:'terlik',x:'b',d:1.3,w:1.6}],
 dev:[{n:'dev',x:-.6,d:2,w:3.6},{n:'dev',x:.6,d:1.7,w:3.2},{n:'dev',x:-.6,d:1.45,w:3}]};
/* oda toplanırken anne söylenir, çocuk cevap verir; baba laf etmez, yardım eder */
var SOYLEN=[['a','Bu kocaman çorap kimin?'],['c','Babamın!'],['a','Arabalar halıda mı uyuyor?'],['a','Bu tişört kaç gündür burada?'],['a','İkiniz de aynısınız!'],['c','Biz bir takımız!'],['a','Kitaplar yerde mi okunuyor?'],['a','Bir çorap daha! Bunun teki nerede?'],['a','Halının rengini unutmuştum!']];
var YARI={yastik:.36,corap:.34,pelus:.36,terlik:.34,tisort:.34,battaniye:9,dev:.95};
/* oda toplama: üç yer, on iki eşya */
var YER=[{x:-.85,ad:'ÇAMAŞIR',m:'Burası çamaşır sepeti!'},{x:0,ad:'OYUNCAK',m:'Oyuncak kutusuna olmaz!'},{x:.85,ad:'KİTAP',m:'Rafta yalnız kitap durur!'}];
var ESYA=[['corap',0],['araba',1],['kitap',2],['pelus',1],['tisort',0],['kitap',2],['corap',0],['blok',1],['kitap',2],['tisort',0],['araba',1],['corap',0]];
var NEYE={corap:'Çorap',araba:'Oyuncak araba',kitap:'Kitap',pelus:'Pelüş ayı',tisort:'Tişört',blok:'Oyuncak blok'};
function yeni(){K={mod:'bekle',t:0,mt:0,px:0,v:0,ph:0,yol:0,hiz:0,at:[],yer:[],bas:[],tuy:[],balon:null,ip:null,di:0,dw:1.4,egil:0,hay:0,kac:0,deg:0,
 basB:[],hayB:0,egB:0,yan:1,A:{x:0,z:ZA,ph:1,kol:0,v:0},B:{x:1,z:.2,ph:2,kol:0,v:0},soru:null,dog:0,topla:0,sen:0,biz:0,sure:0,uc:null,yig:[],gec:0};window.__kc=K;}
function soz(k,m,s){var g=K;k={a:'anne',b:'baba',c:'cocuk'}[k]||k;OKU.konus(g,k,m,s||2.3);if(KAC_SES[m])try{var o=new Audio(KAC_SES[m]);o.play().catch(function(){});}catch(e){}}
function ipucu(m,s){K.ip={m:m,t:Math.max(s||3.6,OKU.sure(m))};}
function gir(m){var g=K;g.mod=m;g.mt=0;g.at=[];g.yer=[];g.di=0;g.dw=2.6;g.gec=1;g.hay=0;g.egil=0;g.uc=null;g.tuy=[];g.bek=0;g.son=0;ORTAK.sifirla();
 if(m!=='kac1'){g.bas=[];g.basB=[];}g.hayB=g.egB=0;g.yan=1;g.A.x=m==='ders'||m==='dev'?0:-.7;g.A.z=ZA;if(m==='ders')g.yan=-1;g.B.x=m==='koltuk'?1.05:m==='ders'?-1.45:1.05;g.B.z=m==='koltuk'?.3:.2;
 if(m==='koltuk'){g.px=0;soz('a','Tableti bırakıyoruz, ders zamanı!',2.4);ipucu('Başını sağa sola çek, yumuşak şeylerden kaç!',5);}
 if(m==='kac1'){soz('c','Birazcık daha oynayayım! Hihihi!',2.4);ipucu('Sağa sola kaç!',4);}
 if(m==='ders'){g.px=0;soz('c','Tamam tamam, tableti ben kapatıyorum.',2.8);g.kap=1;}
 if(m==='kac2'){soz('c','Odamı sonra toplarım! Hihihi!',2.6);ipucu('Uzun yastık gelince EĞİL!',5);}
 if(m==='oda'){g.px=0;g.topla=g.sen=g.biz=0;g.sure=0;g.el=null;g.don=null;soz('a','Bu oda ne böyle? Çorap yağmuru mu yağdı?',2.6);g.nag=0;g.ni=0;}
 if(m==='dev'){soz('a','İşler bitti. DEV YASTIK ZAMANI!',3);ipucu('Boş tarafa kaç!',4);}}
function basla(){ORTAK.sesAc();yeni();gir('koltuk');}
function surdur(o){basla();var i=MODLAR.indexOf(o.m);if(i>0){gir(o.m);K.dog=o.m==='ders'?kl(o.d|0,0,4):0;K.kac=o.k|0;K.deg=o.g|0;K.kap=i>2?1:0;K.rek=o.r||0;}}
function yarim(){var g=K;if(!g||g.mod==='bekle'||g.mod==='son')return null;var m=g.mod==='uc'||g.mod==='atla'?'dev':g.mod;return m==='koltuk'?null:{m:m,d:g.dog,k:g.kac,g:g.deg,r:g.rek||0};}
/* evde yapılan gerçek görev: anne baba görünce onaylar, sonraki oyunda dev yastık altın olur */
function altin(){try{return localStorage.getItem('kosu_altinyastik')==='1';}catch(e){return false;}}

/* ders: seçilen topu anne atar, çocuk önüne geçip yakalar. Seçilene kadar her şey bekler. */
function yakin(){var g=K,k=0;g.soru.bek.forEach(function(q,i,l){if(Math.abs(q.x-g.px)<Math.abs(l[k].x-g.px))k=i;});return k;}
function bekler(){var g=K;return !!(g&&g.mod==='ders'&&g.soru&&g.soru.bek&&g.soru.t>1.7&&!g.soru.sec);}
function sec(i){var g=K,s=g.soru,q=s.bek[i];s.sec=1;s.bek.splice(i,1);g.A.kol=.55;ORTAK.ses('zip');g.ip=null;g.at.push({n:'top',x:q.x,x0:q.x,z0:TOPZ,e0:TOPH,t:0,d:1.3,r:.36,don:0,no:q.no,ok:q.ok});}
function tus(){var g=K;if(!g)return;
 if(bekler()){sec(yakin());return;}
 if(g.mod==='kac2'&&g.egil<=0){g.egil=.85;ORTAK.ses('zip');}
 else if(g.mod==='oda'&&g.el&&!g.el.u&&g.mt>1){g.el.u=.001;g.el.x0=g.px;ORTAK.ses('zip');var e=-1;YER.forEach(function(y,i){if(Math.abs(y.x-g.px)<.34)e=i;});g.el.h=e;}
 else if(g.mod==='atla'&&!g.zp&&g.mt>.5){g.zp=.001;ORTAK.ses('zip');soz('c','YASTIĞAAAA!',1.6);}}

/* sıradaki fırlatma */
function firlat(q){var g=K,x=q.x,n=q.n,hb=x==='b';if(hb)x=g.B.x;else if(x==='*')x=g.px;else if(x==='y')x=g.px>0?g.px-.85:g.px+.85;if(!hb)x=kl(x,-1,1);g.A.kol=.55;
 g.at.push({hb:hb,n:n,x:x,t:-.55,d:q.d,r:YARI[n],don:g.di*1.7,x0:g.A.x,no:q.no,ok:q.ok,uz:q.uz});if(q.s)soz(q.s[0],q.s[1],q.s[2]||1.9);}
function tuyler(x,y,n){for(var i=0;i<n;i++)K.tuy.push({x:x+(Math.random()-.5)*70,y:y+(Math.random()-.5)*60,vx:(Math.random()-.5)*120,vy:-60-Math.random()*70,t:0,r:Math.random()*6});}
function vardi(a){/* nesne çocuğun hizasında */var g=K,d=Math.abs(g.px-a.x);a.bitti=1;
 if(a.hb){a.tut=1;ORTAK.ses('top');g.basB.push(a.n);if(g.basB.length>3)g.basB.shift();soz('c',K.mod==='koltuk'?'Seni de buldu baba!':a.n==='corap'?'Babamın kafasında çorap var!':a.n==='terlik'?'Babam terlik takmış!':'Babama bir şapka daha!',1.7);return;}
 if(a.n==='top'){if(!g.yakala){g.yakala=1;if(a.ok){g.dog++;g.deg++;ORTAK.ses('al');soz('c',['Yakaladım!','Doğru top bu!','Bildim!','Hop, bende!','Hepsi tamam!'][g.dog-1]||'Bildim!',1.6);a.tut=1;}else{ORTAK.ses('top');soz('a','O top '+a.no+'. Acele yok, bir daha bak!',2.2);a.sek=1;g.tekrar=1;}}return;}
 if(a.n==='battaniye'){if(!a.uz&&!g.ilkB){g.ilkB=1;g.hayB=3;}if(g.egil>0){g.kac++;if(g.hayB>2.9)soz('c','Babam hayalet oldu!',2);else soz('c','Altından geçtim!',1.4);}else if(a.uz){a.tut=1;ORTAK.ses('top');tuyler(SX(g.px,0),ZE-190,12);soz('c','Puf! Her yer tüy!',1.6);}else{g.hay=3.2;a.tut=1;ORTAK.ses('dusur');soz('c','Huuu! Ben hayaletim!',2.2);}return;}
 if(d<a.r){a.tut=1;ORTAK.ses(a.n==='dev'?'dus':'top');
  if(a.n==='dev'){tuyler(SX(g.px,0),ZE-130,16);soz('c','PUUUF! Her yer tüy!',1.9);g.ez=.9;}
  else if(a.n==='yastik'){tuyler(SX(g.px,0),ZE-190,7);soz('c',['Puf! Hihihi!','Tüyler gıdıklıyor!'][g.di%2],1.5);}
  else{g.bas.push(a.n);if(g.bas.length>3)g.bas.shift();soz('c',{corap:'Kafamda çorap var!',pelus:'Ayı bana sarıldı!',terlik:'Terlikten şapka!',tisort:'Bu bana büyük!'}[a.n],1.6);}}
 else{g.kac++;ORTAK.ses('gec');if(a.n==='dev'){/* yan taraf babanın yeri: dev yastık ona gelir */a.tut=1;a.tb=1;g.ezB=1.1;tuyler(SX(g.B.x,.2),ZE-170,16);soz('c',['Babam yastık oldu!','Yine babam! Hahaha!','Yastık babamı seviyor!'][g.di-1]||'Hahaha!',1.9);return;}if(g.kac%4===2)soz('a','Aaa, ıskaladım!',1.5);else if(g.kac%4===0)soz('c',['Tutamazsınız!','Hihihi, kaçtım!'][g.kac/4%2|0],1.4);}}
function sor(){var g=K,q=[[8,5,1],[14,6,-1],[7,9,1],[20,8,-1],[15,7,1],[13,5,-1],[6,8,1],[18,9,-1],[9,9,1],[16,7,-1]],a;if(!g.sira){g.sira=q.map(function(v){return[Math.random(),v];}).sort(function(a,b){return a[0]-b[0];}).map(function(v){return v[1];});}
 if(!g.tekrar||!g.soru){a=g.sira[g.dog%g.sira.length];var c=a[0]+a[1]*a[2],y=[c-2,c-1,c+1,c+2,c+10].filter(function(v){return v>0;}),i=Math.random()*y.length|0,b=y.splice(i,1)[0],e=y[Math.random()*y.length|0],s=[c,b,e];g.soru={m:a[0]+(a[2]>0?' + ':' − ')+a[1],c:c,s:s};}
 g.tekrar=0;g.yakala=0;g.soru.s.sort(function(){return Math.random()-.5;});g.soru.t=0;g.soru.bek=null;g.soru.sec=0;g.soru.bt=0;}
function esya(){var g=K,e=ESYA[g.sen];g.el=e?{n:e[0],y:e[1],u:0}:null;}
function adim(dt){var g=K;if(!g||g.mod==='bekle')return;g.t+=dt;g.mt+=dt;g.gec=Math.max(0,g.gec-dt*1.6);
 OKU.konusAdim(g,dt);if(g.ip&&(g.ip.t-=dt)<=0)g.ip=null;g.hay=Math.max(0,g.hay-dt);g.egil=Math.max(0,g.egil-dt);g.ez=Math.max(0,(g.ez||0)-dt);g.ezB=Math.max(0,(g.ezB||0)-dt);g.hayB=Math.max(0,g.hayB-dt);g.egB=Math.max(0,g.egB-dt);
 g.tuy=g.tuy.filter(function(q){q.t+=dt;q.vy=Math.min(46,q.vy+90*dt);q.vx*=1-dt;q.x+=(q.vx+Math.sin(g.t*3+q.r)*22)*dt;q.y+=q.vy*dt;return q.t<3.4;});
 var h=ORTAK.hiz(),m=g.mod,kos=m==='kac1'||m==='kac2',ox=g.px;if(h<0)h/=.6;h=kl(h,-1,1);
 if(m==='koltuk')g.px+=(h*.95-g.px)*Math.min(1,dt*7);
 else if(m==='son'||m==='atla'||(m==='uc'&&g.uc&&g.uc.kil)||(m==='ders'&&g.soru&&g.soru.sec)){}
 else g.px=kl(g.px+h*(m==='oda'?1.9:2.5)*dt*(g.ez>0?.2:1),-1.05,1.05);
 g.v+=((g.px-ox)/Math.max(dt,.001)-g.v)*Math.min(1,dt*9);
 g.hiz+=((kos?1:0)-g.hiz)*Math.min(1,dt*2.4);g.yol+=g.hiz*1.15*dt;g.ph+=dt*(g.hiz*8.4+(1-g.hiz)*Math.min(1,Math.abs(g.v))*8);
 /* baba çocuğun boş yanında koşar, çocuk kenara gelince arkasından öbür yana geçer; anne arkada babanın ters yanında */
 var ax=g.A.x,bx=g.B.x;if(kos||m==='ders'||m==='dev'){if(m!=='ders'&&g.px*g.yan>.4)g.yan=-g.yan;var hx=m==='ders'?-1.45:m==='dev'?g.yan*1.3:kl(g.px+g.yan*1.05,-1.35,1.35);g.B.x+=kl((hx-g.B.x)*3,-2.4,2.4)*dt*(g.ezB>0?.1:1);g.B.z=.2+(kos?Math.sin(g.t*.7)*.03:0);
  if(kos){hx=-g.yan*.75+Math.sin(g.t*.8)*.12;g.A.x+=(hx-g.A.x)*Math.min(1,dt*1.6);g.A.z=ZA+Math.sin(g.t*.7+2)*.05;}}
 if(m==='kac2'&&g.at.some(function(a){return a.uz&&!a.bitti&&a.d-a.t<.4;}))g.egB=Math.max(g.egB,.5);
 [[g.A,ax],[g.B,bx]].forEach(function(q){var o=q[0];o.kol=Math.max(0,o.kol-dt);o.v=m==='uc'||m==='atla'||m==='oda'?0:o.v+((o.x-q[1])/Math.max(dt,.001)-o.v)*Math.min(1,dt*9);o.ph+=dt*Math.max(g.hiz*7,Math.min(1,Math.abs(o.v))*7);});
 g.yer=g.yer.filter(function(q){q.z+=g.hiz*1.15*dt;return q.z<5;});
 g.at=g.at.filter(function(a){a.t+=dt;var u=a.t/a.d;if(!a.bitti&&u>=1)vardi(a);if(a.bitti){a.s=(a.s||0)+dt;if(a.tut)return a.s<(a.n==='dev'?.8:.25);if(a.s>.42){if(a.n!=='top'&&a.n!=='battaniye'&&a.n!=='dev')g.yer.push({n:a.n,x:a.x,z:-.13,r:a.don+a.d*4});return false;}}return true;});
 var D=DALGA[m];
 if(D){g.dw-=dt;while(g.dw<=0&&g.di<D.length){var q=D[g.di];g.di++;firlat(q);g.dw+=q.w;}
  if(g.di>=D.length&&!g.at.length&&g.dw<=0){g.son+=dt;
   if(m==='koltuk'){if(!g.s0){g.s0=1;soz('c','Tutamazsınız ki! Hihihi!',1.6);}if(g.son>1.5)gir('kac1');}
   if(m==='kac1'){if(g.son<=dt)soz('c','Of, çok güldüm! Tamam, ders zamanı.',2.2);if(g.son>2.3)gir('ders');}
   if(m==='kac2'){if(g.son<=dt)soz('c','Nefesim bitti! Tamam, topluyorum.',2.2);if(g.son>2.3)gir('oda');}
   if(m==='dev'){if(g.son<=dt)soz('c','Yastık bitti. Şimdi ne uçacak?',2.4);if(g.son>2.5){g.mod='uc';g.mt=0;g.bas=[];g.basB=[];g.ucn=0;}}}}
 if(m==='ders'&&g.mt>3.2){if(!g.soru){sor();ipucu('Acele yok! Cevabı yazan topu seç.',7);}var s=g.soru;s.t+=dt;
  if(!s.bek&&s.t>1.2)s.bek=s.s.map(function(v,i){return{no:v,ok:v===s.c,x:(i-1)*.9};});
  if(s.sec){var tp=g.at[0];if(tp)g.px+=(tp.x-g.px)*Math.min(1,dt*6);if(g.yakala)s.bt+=dt;
   if(g.dog>=5){if(!g.db&&s.bt>1){g.db=g.mt;soz('a','Beş soru, beş doğru! Şimdi sıra odanda.',2.8);ORTAK.ses('var');}if(g.db&&g.mt-g.db>2.9)gir('kac2');}else if(s.bt>(g.tekrar?2:1.3))sor();}}
 if(m==='oda')oda(dt);
 if(m==='uc')ucus(dt);
 if(m==='atla'){g.px+=(-.35-g.px)*Math.min(1,dt*3);if(!g.as&&g.mt>.3){g.as=1;soz('a','Sıra sende! Yastıklara atla!',9);ipucu('ATLA düğmesine bas!',30);}if(g.zp){g.zp+=dt;if(g.zp>1.05){g.mod='son';g.mt=0;g.ip=null;g.balon=null;ORTAK.ses('dus');tuyler(SX(.35,0),ZE-120,18);}}}
 if(m==='son'){[[.7,'c','Bir daha! Bir daha!',1.8],[2.9,'a','Aferin sana, gel sarılalım!',2.4],[5.6,'b',BABA[7],2.4]].forEach(function(q,i){if(g.mt>q[0]&&!g['z'+i]){g['z'+i]=1;soz(q[1],q[2],q[3]);if(i===2)ORTAK.ses('bal');}});
  if(g.mt>8.4&&!g.bit&&!OKU.konusuyor(g)){g.bit=1;ORTAK.ses('var');bitir();}}}
function oda(dt){var g=K,e=g.el;[[2.8,'b',BABA[3],2.4],[5.3,'a','Çoraplar sepete, kitaplar rafa!',2],[7.4,'b',BABA[4],2.6]].forEach(function(q,i){if(g.mt>q[0]&&!g['o'+i]){g['o'+i]=1;soz(q[1],q[2],q[3]);if(i===2)ipucu('Doğru yerin önüne geç, arkana bakmadan AT!',5.5);}});if(g.mt<7.6)return;if(g.sen<ESYA.length)g.sure+=dt;
 if(!e&&g.sen<ESYA.length&&!g.don)esya();
 if(g.tt){g.tt+=dt/.45;if(g.tt>=1){g.tt=0;g.par=[0,g.t];}}
 if(e&&e.u){e.u+=dt/.75;if(e.n==='corap'&&e.h===0&&e.u>.45)g.B.kol=.3;if(e.u>=1){if(e.h===e.y){g.sen++;ORTAK.ses('al');if(e.n==='corap')g.tt=.001;else g.par=[e.h,g.t];if(g.sen%4===1)soz('c',['Basket!','Arkama bakmadan!','Bir tane daha!'][g.sen/4|0],1.3);g.el=null;}
   else{ORTAK.ses('dusur');soz('c',e.h<0?'Boşa gitti, geri geldi!':YER[e.h].m,1.7);e.g=.001;e.u=0;}}}
 if(e&&e.g){e.g+=dt/.6;if(e.g>=1)e.g=0;}
 /* anne söylenir; cevabı varsa baba hemen verir */
 g.nag+=g.balon?0:dt;if(g.sen<ESYA.length&&g.nag>(SOYLEN[g.ni%SOYLEN.length][0]==='c'?.15:1.7)){var n=SOYLEN[g.ni++%SOYLEN.length];g.nag=0;soz(n[0],n[1],2);}
 /* baba da toplar, bir kere kaçırır; çocuk önce bitirirse kalanı hızla atar */
 g.bt=(g.bt||0)+dt;if(g.biz<6&&g.bt>(g.sen<ESYA.length?4.2:.1)&&!g.bu){var b=g.biz%2;g.bu={t:0,n:b?'araba':'tisort',y:b?1:0,kac:g.biz===2&&!g.bk};g.B.kol=.5;}
 if(g.bu){g.bu.t+=dt/.9;if(g.bu.t>=1){if(g.bu.kac){g.bk=1;soz('b',BABA[5],1.6);}else{g.biz++;ORTAK.ses('al');g.par=[g.bu.y,g.t];}g.bu=null;g.bt=0;}}
 if(g.sen>=ESYA.length&&g.biz>=6){g.bek+=dt;if(g.bek<=dt*1.5){soz('a','Vay be, oda pırıl pırıl olmuş!',2.6);ORTAK.ses('var');var r=Math.round(g.sure),o=0;try{o=+localStorage.getItem('kosu_oda_rekor')||0;}catch(x){}g.yeni=!o||r<o;g.rek=r;if(g.yeni)try{localStorage.setItem('kosu_oda_rekor',r);}catch(x){}ipucu(g.yeni?'Yeni rekor: '+r+' saniye!':r+' saniye! Rekorun '+o+' saniye.',5);}
  if(g.bek>2.9&&!g.b2){g.b2=1;soz('b',BABA[6],2.4);}if(g.bek>5.4&&!OKU.konusuyor(g))gir('dev');}}
/* önce baba anneyi, sonra anne babayı fırlatır; ikisi de yastık yığınına düşer */
function ucus(dt){var g=K,u=g.uc,i=g.ucn,kim=i?g.B:g.A,atan=i?g.A:g.B;
 if(!u){if(i>1){g.mod='atla';g.mt=0;g.zp=0;return;}g.uc=u={t:0};}
 u.t+=dt;g.B.z+=(ZA-g.B.z)*Math.min(1,dt*3.5);if(!i&&u.t<2.7)g.B.x+=(1-g.B.x)*Math.min(1,dt*3);
 if(u.t<1.5){var h=atan.x;kim.x+=(h*.55-kim.x)*Math.min(1,dt*2.6);if(!u.s){u.s=1;soz('a',i?'Ooo, şimdi sıra babanda!':'Hey, bana niye öyle bakıyorsun?',2);}}
 else if(u.t<2.7){u.kal=yum((u.t-1.5)/.8);kim.x+=(atan.x-kim.x)*Math.min(1,dt*6);if(!u.s2){u.s2=1;ipucu('Yastıkların önünden çekil!',2.4);}}
 else if(u.t<4.7){u.kal=1;if(!u.f){u.f=1;ORTAK.ses('vin');soz(i?'a':'c',i?'Baban uçuyor, kaçılın!':'Annem uçuyooor!',2.2);}u.p=(u.t-2.7)/2;if(u.p>.72&&!u.kil){u.kil=1;u.alt=g.px>-.12;if(u.alt)g.egil=1;}}
 else{u.p=1;if(!u.d){u.d=1;ORTAK.ses('dus');tuyler(SX(.62,0),ZE-110,14);g.yig.push(i?'b':'a');soz(i?'c':'a',i?'Babam da uçtu! Hahaha!':'Yuppiii! Çok güzeldi!',2);u.kil=0;}
  if(!i&&u.t>6.9){g.yig=[];g.uc=null;g.ucn=1;g.A.x=-.5;g.A.geri=.001;}if(i&&u.t>6.9){g.uc=null;g.ucn=2;}}
 if(g.A.geri){g.A.geri+=dt/1.2;if(g.A.geri>=1)g.A.geri=0;}}
function bitir(){var a=altin();bolumBitti('Tableti kendin kapattın, beş soruyu bildin, odayı babanla <b>'+(K.rek||'')+' saniyede</b> topladın. Dev yastık bu yüzden açıldı!<br><br><b>Gerçek görev:</b> Şimdi kendi odandan 5 şey topla. İstersen babandan yardım iste. Annen ya da baban görünce düğmeye bassın.<br><button id="gorev5" style="margin-top:10px">'+(a?'Yine yaptı, gördüm!':'Gördüm, 5 şey topladı!')+'</button>');
 var d=document.getElementById('gorev5');if(d)d.onclick=function(){try{localStorage.setItem('kosu_altinyastik','1');}catch(e){}ORTAK.ses('var');d.outerHTML='<b style="display:block;margin-top:10px;font-size:22px">Helal olsun! Dev yastık artık ALTIN. Bir dahaki oyunda bak!</b>';};}
function dokun(e){var g=K,p=ORTAK.nk(e),dug=g&&(g.mod==='kac2'||g.mod==='oda'||g.mod==='atla');if(!g||g.mod==='son')return;if(g.mod==='atla'){tus();return;}
 if(bekler()){var i,q;for(i=0;i<g.soru.bek.length;i++){q=topYeri(g.soru.bek[i]);if(Math.hypot(p.x-q.x,p.y-q.y)<62){sec(i);return;}}if(Math.hypot(p.x-(VW-104),p.y-(H0+KY*.8-96))<88){tus();return;}}
 if(!dug&&p.x>VW*.6){ORTAK.kol(e,{x:VW*.6,y:p.y},tus);ORTAK.merkez(p);}else ORTAK.kol(e,p,tus);}

/* ---- çizimler ---- */
/* derinlik: z=0 çocuğun hizası, büyüdükçe arkaya gider */
function OLC(z){return 1/(1+z);}
function SX(x,z){return VW/2+x*L*OLC(z);}
function SY(z,h){return UF+(ZE-UF-(h||0))*OLC(z);}
function kutuG(c,x,y,w,h,r,k){c.fillStyle=k;yr(c,x,y,w,h,r);c.fill();}
function nesne(c,n,x,y,s,a,no){c.save();c.translate(x,y);c.rotate(a||0);c.scale(s,s);var i;
 if(n==='yastik'||n==='dev'){var al=n==='dev'&&altin(),R=n==='dev'?(al?['#d9b659','#b98f35']:['#8fa5b4','#6d8596']):['#c9beA6','#a99c81'],w=n==='dev'?150:44,h=n==='dev'?96:30;c.fillStyle=R[1];c.beginPath();c.moveTo(-w,-h+4);c.quadraticCurveTo(0,-h*.8,w,-h+4);c.quadraticCurveTo(w*.9,0,w,h+4);c.quadraticCurveTo(0,h*.86,-w,h+4);c.quadraticCurveTo(-w*.9,0,-w,-h+4);c.fill();c.fillStyle=R[0];c.beginPath();c.moveTo(-w,-h);c.quadraticCurveTo(0,-h*.8,w,-h);c.quadraticCurveTo(w*.9,0,w,h-3);c.quadraticCurveTo(0,h*.74,-w,h-3);c.quadraticCurveTo(-w*.9,0,-w,-h);c.fill();c.strokeStyle=R[1];c.lineWidth=n==='dev'?5:2.5;c.beginPath();c.moveTo(-w*.8,-h*.66);c.quadraticCurveTo(-w*.5,-h*.4,-w*.42,-h*.1);c.moveTo(w*.8,h*.5);c.quadraticCurveTo(w*.5,h*.3,w*.4,0);c.stroke();if(n==='dev')for(i=0;i<3;i++)yildizD(c,-62+i*62,-4,20,al?'#efd894':'#b7c6cf');}
 else if(n==='corap'){c.fillStyle='#7e95a3';c.beginPath();c.moveTo(-13,-30);c.lineTo(11,-30);c.lineTo(11,2);c.quadraticCurveTo(30,8,32,20);c.quadraticCurveTo(30,30,14,28);c.quadraticCurveTo(-14,27,-13,4);c.closePath();c.fill();c.fillStyle='#c98a5e';c.fillRect(-13,-24,24,6);c.fillRect(-13,-12,24,6);c.beginPath();c.arc(24,20,9,-1.2,1.9);c.fill();}
 else if(n==='pelus'){var k=['#c39a6d','#a27a50','#74532f'];kure(c,-15,-34,9,k);kure(c,15,-34,9,k);kure(c,-20,4,9,k);kure(c,20,4,9,k);kure(c,-12,27,10,k);kure(c,12,27,10,k);kure(c,0,8,22,k);kure(c,0,-22,19,k);c.fillStyle='#d9bf98';c.beginPath();c.ellipse(0,-16,9,7,0,0,TAU);c.fill();c.fillStyle='#33261a';c.beginPath();c.arc(-7,-26,2.6,0,TAU);c.arc(7,-26,2.6,0,TAU);c.arc(0,-19,3,0,TAU);c.fill();}
 else if(n==='terlik')terlik(c,0,0,0,1.15);
 else if(n==='tisort'){c.fillStyle='#8a9f74';cok(c,[-12,-26,12,-26,34,-12,25,2,16,-4,16,28,-16,28,-16,-4,-25,2,-34,-12]);c.fill();c.fillStyle='#6c8158';c.beginPath();c.ellipse(0,-26,10,6,0,0,Math.PI);c.fill();yildizD(c,0,2,10,'#d2bd72');}
 else if(n==='kitap'){kutuG(c,-26,-19,52,40,3,'#8b5a6a');c.fillStyle='#ddd5c2';c.fillRect(-22,14,46,5);kutuG(c,-26,-19,8,40,2,'#6c4250');c.fillStyle='#d2bd72';c.fillRect(-8,-8,26,5);c.fillRect(-8,2,18,4);}
 else if(n==='araba'){kutuG(c,-30,-8,60,18,7,'#b0623f');kutuG(c,-17,-22,34,17,7,'#b0623f');kutuG(c,-12,-18,24,11,4,'#93a9b3');kure(c,-17,11,8,['#5f6467','#3b4043','#24282a']);kure(c,17,11,8,['#5f6467','#3b4043','#24282a']);}
 else if(n==='blok'){kutuG(c,-26,-2,26,24,3,'#5f86a0');kutuG(c,2,-2,26,24,3,'#a98f3f');kutuG(c,-12,-28,26,24,3,'#7a935f');}
 else if(n==='top'){kure(c,0,0,38,['#8fb0c0','#5c8297','#35566a']);c.fillStyle='#f0ece0';c.beginPath();c.arc(0,0,25,0,TAU);c.fill();c.fillStyle='#24343d';c.font='800 30px system-ui,sans-serif';c.textAlign='center';c.fillText(no,0,11);}
 else if(n==='uzun'){/* uzun yastık */kutuG(c,-250,-34,500,74,34,'#a99c81');kutuG(c,-250,-38,500,68,34,'#c9beA6');c.strokeStyle='#a99c81';c.lineWidth=5;[-190,-70,70,190].forEach(function(x){c.beginPath();c.moveTo(x-8,-34);c.quadraticCurveTo(x+8,-4,x-8,26);c.stroke();});}
 else if(n==='battaniye'){c.fillStyle='#8c7f9c';c.beginPath();c.moveTo(-250,-34);for(i=0;i<=10;i++)c.lineTo(-250+i*50,-34+(i%2?9:0));for(i=10;i>=0;i--)c.lineTo(-250+i*50,34+(i%2?14:0));c.closePath();c.fill();c.strokeStyle='#a99cb6';c.lineWidth=6;c.beginPath();c.moveTo(-246,-14);c.lineTo(246,-14);c.moveTo(-246,14);c.lineTo(246,14);c.stroke();}
 c.restore();}
/* odalar: kapalı oda ya da arkaya doğru uzanan koridor. Renkler birbirine yakın, akış yavaş: ışık sınırı için */
var DUV=['#b0a58f','#a3aca4','#a9a7af','#b1a294'],DUK=['#9d927d','#929b93','#97959e','#9e9083'];
function yan(c,s,G,z1,z2,h1,h2,k){c.fillStyle=k;cok(c,[SX(s*G,z1),SY(z1,h1),SX(s*G,z2),SY(z2,h1),SX(s*G,z2),SY(z2,h2),SX(s*G,z1),SY(z1,h2)]);c.fill();}
function kabuk(c,G,Z,d,dk,yer){var tv=560;c.fillStyle='#bfb8a9';c.fillRect(0,-KY-4,VW,H0+KY*2+8);/* tavan */
 [-1,1].forEach(function(s){yan(c,s,G,-.72,Z,-40,tv,dk);});c.fillStyle=yer;cok(c,[SX(-G,-.72),SY(-.72),SX(G,-.72),SY(-.72),SX(G,Z),SY(Z),SX(-G,Z),SY(Z)]);c.fill();if(SY(-.72)<H0+KY)c.fillRect(0,SY(-.72)-1,VW,H0+KY-SY(-.72)+6);
 c.fillStyle='rgba(50,34,20,.10)';for(var i=-5;i<=5;i++){var a=i*G/5.5;cok(c,[SX(a,-.72)-5,SY(-.72),SX(a,-.72)+5,SY(-.72),SX(a,Z)+1,SY(Z),SX(a,Z)-1,SY(Z)]);c.fill();}
 c.fillStyle=d;c.fillRect(SX(-G,Z),SY(Z,tv),SX(G,Z)-SX(-G,Z),SY(Z)-SY(Z,tv));
 [-1,1].forEach(function(s){yan(c,s,G,-.72,Z,0,16,'#b9b09c');});c.fillStyle='#b9b09c';c.fillRect(SX(-G,Z),SY(Z,16),SX(G,Z)-SX(-G,Z),SY(Z)-SY(Z,16));}
function koridor(c,g){var G=1.95,Z=7,i,n,z,a=4.2;kabuk(c,G,Z,'#aaa190','#a0967f','#8d745a');
 for(i=3;i>=-1;i--){n=Math.floor(g.yol/a);z=(g.yol%a)+(i-1)*a+a*.2;if(z<-1.4||z>Z)continue;var r=((i-n)%4+4)%4,z1=Math.max(-.7,z),z2;
  z2=Math.min(Z,z+1.1);if(z2>z1){yan(c,-1,G,z1,z2,0,350,'#7d6450');yan(c,-1,G,z1+(z2-z1)*.1,z2-(z2-z1)*.1,0,334,'#8f7560');}
  z1=Math.max(-.7,z+.5);z2=Math.min(Z,z+1.3);if(z2>z1){yan(c,1,G,z1,z2,190,330,'#85705a');yan(c,1,G,z1+(z2-z1)*.1,z2-(z2-z1)*.1,204,316,['#8ea0a4','#9a9c82','#a48e86','#8b97a5'][r]);}
  z1=z+2.3;if(z1>-.55&&z1<Z){var s=OLC(z1);c.save();c.translate(SX((r%2?1:-1)*1.6,z1),SY(z1));c.scale(s,s);esyaE(c,r);c.restore();}}}
function esyaE(c,r){golge(c,0,0,62,10,.35);if(r===0){kutuG(c,-26,-56,52,56,8,'#94674f');for(var i=0;i<7;i++){var a=-2.6+i*.36;c.strokeStyle=['#6b8560','#5d7753'][i%2];c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(0,-56);c.quadraticCurveTo(Math.cos(a)*34,-120,Math.cos(a)*66,-120+Math.sin(a)*54);c.stroke();}}
 else if(r===1){kutuG(c,-66,-96,132,96,5,'#7a604a');[-88,-44].forEach(function(y){kutuG(c,-58,y,116,38,3,'#8b705a');kure(c,0,y+19,4,['#c9b68a','#a08c60','#6b5b38']);});}
 else if(r===2){kutuG(c,-4,-190,8,190,3,'#6b655b');c.fillStyle='#c2b48f';cok(c,[-24,-236,24,-236,42,-182,-42,-182]);c.fill();kutuG(c,-26,-8,52,8,4,'#6b655b');}
 else{kutuG(c,-52,-150,104,150,5,'#7a604a');for(i=0;i<3;i++){kutuG(c,-45,-142+i*48,90,38,2,'#5f4937');for(var j=0;j<6;j++){c.fillStyle=['#8b6a62','#6f8490','#89905f','#9c8a5e'][(i+j)%4];c.fillRect(-42+j*14,-138+i*48+(j%3)*4,11,34-(j%3)*4);}}}}
function hali(c,k,k2){c.fillStyle=k;c.beginPath();c.ellipse(VW/2,SY(.42),330,58,0,0,TAU);c.fill();c.strokeStyle=k2;c.lineWidth=5;c.beginPath();c.ellipse(VW/2,SY(.42),296,48,0,0,TAU);c.stroke();}
function avize(c,k){var x=VW/2,y=SY(.9,560);c.fillStyle='#6b655b';c.fillRect(x-2,y,4,34);c.fillStyle=k;c.beginPath();c.moveTo(x-20,y+32);c.lineTo(x+20,y+32);c.quadraticCurveTo(x+52,y+48,x+58,y+66);c.lineTo(x-58,y+66);c.quadraticCurveTo(x-52,y+48,x-20,y+32);c.fill();}
function agacY(c){/* yılbaşı ağacı */golge(c,0,2,90,12,.35);kutuG(c,-10,-40,20,40,3,'#6d5039');for(var i=0;i<4;i++){c.fillStyle=['#4f6f58','#587a61','#4f6f58','#5d8067'][i];cok(c,[-98+i*20,-34-i*74,98-i*20,-34-i*74,0,-170-i*66]);c.fill();}for(i=0;i<13;i++)kure(c,Math.sin(i*2.4)*(74-i*4.6),-54-i*22,8,i%2?['#d6c58c','#b39c58','#7d6a34']:['#b97468','#97503f','#5f2f24']);yildizD(c,0,-376,22,'#d2b65c');}
function salon(c,g){kabuk(c,3.6,1.5,'#b0a58f','#a0967f','#8d745a');hali(c,'#8a6a5c','#a0806c');avize(c,'#c2b48f');var z=1.5,s=OLC(z);c.save();c.translate(SX(0,z),SY(z));c.scale(s,s);gokPencere(c,-330,-430,250,190,.5);kutuG(c,150,-420,120,150,4,'#6d5039');c.fillStyle='#8c9c9c';c.fillRect(160,-410,100,130);c.fillStyle='#7c8d72';c.beginPath();c.ellipse(210,-280,50,42,0,Math.PI,TAU);c.fill();c.translate(470,0);esyaE(c,3);c.translate(-960,0);esyaE(c,2);c.restore();c.save();c.translate(SX(-2.55,.8),SY(.8));c.scale(.62,.62);agacY(c);c.restore();}
/* çocuk odası: k kadar dağınık (1 darmadağın, 0 toplu) */
var DAG=[];(function(){var R=rast(41),i;for(i=0;i<18;i++)DAG.push({n:['corap','kitap','araba','tisort','blok','corap','pelus','kitap','corap'][i%9],x:(R()*2-1)*1.9,z:.12+R()*.95,r:(R()-.5)*2.4});DAG.sort(function(a,b){return b.z-a.z;});})();
function cocukOda(c,g,k){kabuk(c,3.6,1.5,'#98a6b3','#8896a4','#927a60');hali(c,'#7d8f9c','#93a4ae');avize(c,'#b9b48c');var z=1.5,s=OLC(z),i;c.save();c.translate(SX(0,z),SY(z));c.scale(s,s);for(i=0;i<16;i++)yildizD(c,-620+i*82,-470+(i*67)%150,10,'rgba(214,204,166,.42)');gokPencere(c,-470,-420,200,170,.5);
 /* yatak */golge(c,420,4,220,12,.35);kutuG(c,230,-190,26,190,6,'#7a5f48');kutuG(c,590,-130,24,130,6,'#7a5f48');kutuG(c,240,-92,360,64,10,'#6f8596');kutuG(c,250,-122,100,40,14,'#c3bba8');/* çalışma masası, raf, posterler */kutuG(c,-560,-130,10,130,2,'#6b4b33');kutuG(c,-390,-130,10,130,2,'#6b4b33');kutuG(c,-575,-144,210,16,5,'#8c6546');kutuG(c,-470,-176,60,32,3,'#7f8f98');kutuG(c,-540,-168,14,24,3,'#a5674a');kutuG(c,20,-400,120,150,4,'#8b9a86');yildizD(c,80,-325,38,'#c9b97c');kutuG(c,180,-360,96,110,4,'#a08a84');kure(c,228,-305,30,['#b7a58f','#93806a','#5f5142']);kutuG(c,330,-330,230,10,2,'#7a604a');kutuG(c,350,-366,36,36,4,'#5f86a0');kutuG(c,392,-366,36,36,4,'#a98f3f');kutuG(c,372,-400,36,34,4,'#7a935f');c.restore();
 var kal=Math.round(k*DAG.length);DAG.forEach(function(q,i){if((i*7)%DAG.length>=kal)return;nesne(c,q.n,SX(q.x,q.z),SY(q.z,18),OLC(q.z)*.95,q.r);});}
function yerler(c,g){YER.forEach(function(q,i){var z=.55,s=OLC(z)*1.18,X0=VW/2+q.x*L,y=SY(z),p=g.par&&g.par[0]===i?Math.max(0,1-(g.t-g.par[1])/.35):0;c.save();c.translate(X0,y);c.scale(s*(1+p*.06),s*(1-p*.07));golge(c,0,0,84,12,.4);
  if(i===0){c.fillStyle='#a88d63';cok(c,[-66,-104,66,-104,54,0,-54,0]);c.fill();c.strokeStyle='#8a7049';c.lineWidth=4;for(var j=1;j<4;j++){c.beginPath();c.moveTo(-64+j*3,-104+j*26);c.lineTo(64-j*3,-104+j*26);c.stroke();}kutuG(c,-72,-114,144,16,7,'#b99d72');if(g.sen>0)nesne(c,'corap',-20,-122,.8,.5);if(g.sen>4)nesne(c,'tisort',22,-120,.8,.2);}
  else if(i===1){kutuG(c,-74,-90,148,90,8,'#7f9a72');kutuG(c,-80,-100,160,18,6,'#68835c');for(j=0;j<3;j++)yildizD(c,-44+j*44,-44,14,'#a9bc94');if(g.sen>1)nesne(c,'araba',-28,-112,.8,-.2);if(g.sen>3)nesne(c,'pelus',30,-122,.8,.1);}
  else{kutuG(c,-66,-168,132,168,6,'#7a604a');for(j=0;j<2;j++)kutuG(c,-57,-158+j*78,114,68,3,'#5b4534');var n=g.sen>8?3:g.sen>5?2:g.sen>2?1:0;for(j=0;j<n*3;j++){c.fillStyle=['#8b5a6a','#6f8490','#89905f'][j%3];c.fillRect(-52+(j%6)*17,(j<6?-146:-68),14,56);}}
  kutuG(c,-62,i===2?-206:-150,124,30,8,'rgba(240,236,224,.92)');c.fillStyle='#2b3236';c.font='800 21px system-ui,sans-serif';c.textAlign='center';c.fillText(q.ad,0,i===2?-184:-128);c.restore();
  if(Math.abs(q.x-g.px)<.34&&g.el&&!g.el.u){c.strokeStyle='#d0a44a';c.lineWidth=6;c.beginPath();c.ellipse(X0,y+4,74,13,0,0,TAU);c.stroke();}});}
function yigin(c){var i,x=SX(.62,0),R=[['#a9b8a0','#8b9c82'],['#c0ab8c','#a18c6d'],['#9fb0bb','#80929e'],['#b99a92','#9a7c75']];golge(c,x,ZE+16,200,18,.4);for(i=0;i<13;i++){var s=i<5?0:i<9?1:i<12?2:3,b=[5,4,3,1][s],k=i-[0,5,9,12][s],q=R[i*3%4];c.save();c.translate(x+(k-(b-1)/2)*78,ZE+2-s*34);c.rotate(((i*37)%9-4)*.05);c.fillStyle=q[1];yr(c,-50,-26,100,46,20);c.fill();c.fillStyle=q[0];yr(c,-50,-28,100,40,18);c.fill();c.restore();}}
function sofa(c){var x=VW/2,y=ZE;golge(c,x,y+4,250,18,.45);kutuG(c,x-210,y-196,420,150,30,'#6f8a86');[-1,1].forEach(function(d){kutuG(c,x+d*103-98,y-186,196,120,22,'#7a9490');});}
function sofaOn(c){var x=VW/2,y=ZE;kutuG(c,x-196,y-92,392,56,16,'#7f9a95');kutuG(c,x-196,y-44,392,40,8,'#5e7773');kutuG(c,x-246,y-140,60,142,24,'#64807b');kutuG(c,x+186,y-140,60,142,24,'#64807b');}
/* nesnenin yeri */
function konum(a){var g=K,u=a.t/a.d,dv=a.n==='dev',e0=dv?345:285,ht=a.n==='battaniye'?188:a.n==='top'?150:dv?120:K.mod==='koltuk'?215:170,z,x,h;
 if(u<0)return{x:a.x0+(dv?0:.16),z:ZA-.02,h:e0+Math.sin(g.t*9)*(dv?4:2)};
 if(u<=1||a.tut){u=Math.min(1,u);var hz=a.hb||a.tb?g.B.z:0;z=kar(a.z0||ZA,hz,u);e0=a.e0||e0;if(a.hb)ht=K.mod==='koltuk'?225:330;x=kar(a.x0,a.x,u);h=kar(e0,ht,u)+Math.sin(u*Math.PI)*(dv?90:70);return{x:a.hb||a.tb?kar(a.x0,g.B.x,u):a.tut?g.px*(a.n==='top'||a.n==='dev'?1:.9)+a.x*.1:x,z:z,h:h};}
 var v=a.s/.42;return{x:a.x+(a.sek?v*.5:0),z:-.13*v,h:kar(ht,a.n==='battaniye'?150:20,v*v)};}
function atCiz(c,a){var p=konum(a),s=a.z0?kar(1.15,1,kl(a.t/a.d,0,1)):OLC(p.z),sb=a.n==='battaniye',don=a.n==='top'?0:sb?Math.sin(K.t*3)*.05:a.n==='dev'?Math.sin(a.t*2.2)*.16:a.don+(a.t>0?a.t*3.4:0);if(a.bitti&&(a.n==='battaniye'||a.n==='dev')){c.save();c.globalAlpha=1-kl(a.s/(a.tut?.8:.42),0,1);}else c.save();nesne(c,a.uz?'uzun':a.n,SX(p.x,p.z),SY(p.z,p.h),s*(sb?(a.t<0?.42:.42+.6*kl(a.t/a.d,0,1)):1),don,a.no);c.restore();}
/* düşeceği yer: yerde dolan halka */
function topYeri(q,i){return{x:SX(q.x,TOPZ),y:SY(TOPZ,TOPH)+Math.sin(K.t*1.8+q.x*3)*5};}
function toplar(c){/* seçilmeyi bekleyen toplar; önünde durulan top halkalı */var g=K,b=g.mod==='ders'&&g.soru&&g.soru.bek;if(!b)return;var k=bekler()?yakin():-1;c.save();c.globalAlpha=g.soru.sec?Math.max(0,1-(g.soru.bt+(g.at[0]?g.at[0].t:1.3))/.5):kl((g.soru.t-1.2)/.4,0,1);
 b.forEach(function(q,i){var p=topYeri(q);if(i===k){c.strokeStyle='#c65f12';c.lineWidth=7;c.beginPath();c.arc(p.x,p.y,52,0,TAU);c.stroke();}nesne(c,'top',p.x,p.y,1.15,0,q.no);});c.restore();}
function halka(c,a){if(a.bitti||a.t<0||a.n==='top'||a.hb)return;var u=a.t/a.d,kt=K.mod==='koltuk',x=SX(a.x*(kt?.62:1),0),y=kt?ZE-196:ZE+8,w=a.n==='battaniye'?1.15*L:Math.min(a.r,.95)*L*(kt?.6:.9),x0=a.n==='battaniye'?VW/2:x;c.save();c.globalAlpha=.25+.4*u;c.fillStyle='#a5552f';c.beginPath();c.ellipse(x0,y,w*(.35+.65*u),(kt?9:17)*(.35+.65*u),0,0,TAU);c.fill();c.strokeStyle='#8a4323';c.lineWidth=4;c.beginPath();c.ellipse(x0,y,w,kt?9:17,0,0,TAU);c.stroke();c.restore();}
function buyuk(c,k,o,e){/* anne ya da baba, yüzü bize dönük */var g=K,an=k==='anne',s=OLC(o.z)*(an?1.12:1.08+.42*kl((ZA-o.z)/.42,0,1)),kt=!an&&g.mod==='koltuk',ey=an?0:g.egB>0?Math.sin(Math.min(1,g.egB/.5)*Math.PI/2):g.ezB>0?Math.min(1,g.ezB*2):0,soyl=an&&g.mod==='oda',kn=g.balon&&g.balon.k===k,q=o.kol,ku=q>0?1:0,am=Math.max(g.hiz,Math.min(1,Math.abs(o.v||0)*.8)),tut=q>0?[[2.75-(.55-q)*.8,.1],[-2.75+(.55-q)*.8,-.1]]:e&&e.kal?[[-2.8,0],[2.8,0]]:soyl?[kn?[-1.5-Math.sin(g.t*7)*.12,-.9]:[-.95,1.75],[.95,-1.75]]:null;if(!an&&g.hayB>0){c.save();c.translate(SX(o.x,o.z),SY(o.z));c.scale(s*1.25,s*1.45);hayalet(c,0,-Math.abs(Math.cos(o.ph))*6*am);c.restore();return;}if(!kt)golge(c,SX(o.x,o.z),SY(o.z)+3,46*s,8*s,.4);
 var sal=am*.7*Math.sin(o.ph);c.save();if(kt){c.beginPath();c.rect(0,-KY,VW,KY+ZE-70);c.clip();}c.translate(SX(o.x,o.z),SY(o.z)+(kt?112:0));c.scale(1+ey*.1,1-ey*.42);kisi(c,k+'Ev',{x:0,y:0,s:s,onden:1,ph:o.ph,amp:am,hava:Math.abs(Math.cos(o.ph))*7*am,bas:k+(kn||ku?2:1),tut:ku?[[-2.7+(.55-q)*.7,0],[2.7-(.55-q)*.7,0]]:tut||[[-.3-am*.25,.1+am*2.1+sal*.6],[.3+am*.25,-.1-am*2.1+sal*.6]],basDon:Math.sin(g.t*1.3+(an?0:2))*.05});
 if(!an)g.basB.forEach(function(n,i){nesne(c,n,i%2?5:-5,(-308-i*21)*s-Math.abs(Math.cos(o.ph))*7*am,.8*s,n==='corap'?1.4:i*.2);});c.restore();}
function hayalet(c,x,y){c.fillStyle='#8c7f9c';c.beginPath();c.moveTo(x-52,y);c.quadraticCurveTo(x-60,y-150,x-40,y-196);c.quadraticCurveTo(x,y-250,x+40,y-196);c.quadraticCurveTo(x+60,y-150,x+52,y);for(var i=0;i<5;i++)c.quadraticCurveTo(x+42-i*21,y-16,x+31-i*21,y);c.fill();c.strokeStyle='#a99cb6';c.lineWidth=6;c.beginPath();c.moveTo(x-52,y-60);c.quadraticCurveTo(x,y-44,x+52,y-60);c.stroke();c.fillStyle='#3b3444';c.beginPath();c.ellipse(x-15,y-178,6,9,0,0,TAU);c.ellipse(x+15,y-178,6,9,0,0,TAU);c.fill();}
function cocuk(c){var g=K,m=g.mod,x=SX(g.px*(m==='koltuk'?.3:1),0),kos=g.hiz,am=Math.max(kos,Math.min(1,Math.abs(g.v)*.8)*(m==='koltuk'?0:1)),kn=g.balon&&g.balon.k==='cocuk',bv=g.v,otur=m==='koltuk',tab=otur||m==='kac1'||(m==='ders'&&g.mt<2.4),bas=Math.abs(bv)>.35&&!otur?'c_q3':kn||kos>.4||g.ez>0?'c_agiz':'c_on',eg=otur?g.px*.34:kl(bv*.07,-.2,.2),y=ZE+(otur?-14:4),comel=g.egil>0?Math.sin(Math.min(1,g.egil/.85)*Math.PI):0,s=1.16,tut;
 if(g.zp){var u=kl(g.zp/1.05,0,1);x=kar(SX(-.35,0),SX(.4,0),u);y-=Math.sin(u*Math.PI*.8)*190+u*30;golge(c,x,ZE+6,44,8,.25);kisi(c,'cocukEv',{x:x,y:y,s:s,onden:1,bas:'c_agiz',tut:[[-2.2,-.2],[2.2,.2]],don:u*.5});return;}
 if(!otur)golge(c,x,ZE+6,48,9,.42);
 if(g.hay>0){hayalet(c,x,ZE+4-Math.abs(Math.cos(g.ph))*6*kos);return;}
 if(tab)tut=[[-.42,1.55],[.42,-1.55]];else if(m==='oda'&&g.el&&!g.el.u)tut=[[-.42,1.5],[.42,-1.5]];else if(m==='oda'&&g.el&&g.el.u<.4)tut=[[-2.8,0],[2.8,0]];else if(m==='ders'&&g.at.length)tut=[[-1.2,-.7],[1.2,.7]];else if((m==='uc'&&g.uc&&g.uc.d))tut=[[-2.4,-.2],[2.4,.2]];else tut=[[-.4-am*.2,.3+am*1.8+Math.sin(g.ph)*.6*am],[.4+am*.2,-.3-am*1.8+Math.sin(g.ph)*.6*am]];
 c.save();c.translate(x,y);c.scale(1+comel*.12,1-comel*.42);
 kisi(c,'cocukEv',{x:0,y:0,s:s,onden:1,otur:otur,ph:g.ph,amp:am,hava:Math.abs(Math.cos(g.ph))*7*am,bas:bas,cevir:bas==='c_q3'&&bv>0,egim:eg,basDon:kl(bv*.1,-.22,.22)+Math.sin(g.t*2.1)*.05,tut:tut});
 var ta=otur?-92:-136;if(tab){c.save();c.translate(eg*60,ta*s*.86-Math.abs(Math.cos(g.ph))*7*am);c.rotate(eg);c.scale(.92,.92);tabletCiz(c,g.t);c.restore();}
 /* başında biriken komik şapkalar */g.bas.forEach(function(n,i){var hy=(otur?-198:-262)-i*22-Math.abs(Math.cos(g.ph))*7*am;nesne(c,n,eg*150+(i%2?5:-5),hy,.74,n==='corap'?1.4:i*.2);});
 c.restore();
 if(m==='oda'&&g.el){var e=g.el,X0=x,Y0=ZE-150,X1=e.h>=0&&YER[e.h]?VW/2+YER[e.h].x*L:x,Y1=SY(.55,120),u;if(e.g){u=e.g;nesne(c,e.n,kar(X1,x,u),kar(Y1,Y0,u)-Math.sin(u*Math.PI)*120,kar(.7,1.1,u),u*6);}else if(e.u);else nesne(c,e.n,X0,Y0,1.1,Math.sin(g.t*2)*.08);}}
function ucanEl(c){/* çocuğun arkaya attığı eşya, çocuktan önce çizilir */var g=K,e=g.el;if(e&&e.u){var u=e.u,bt=e.n==='corap'&&e.h===0,X1=bt?SX(g.B.x,.2)+34:e.h>=0?VW/2+YER[e.h].x*L:SX(g.px,0);nesne(c,e.n,kar(SX(e.x0,0),X1,u),kar(ZE-260,bt?SY(.2,330):SY(.55,e.h===2?90:110),u)-Math.sin(u*Math.PI)*110,kar(1.1,.66,u),u*7);}
 if(g.tt)nesne(c,'corap',kar(SX(g.B.x,.2)+34,VW/2+YER[0].x*L,g.tt),kar(SY(.2,330),SY(.55,110),g.tt*g.tt),.7,g.tt*4);
 if(g.bu){var b=g.bu,o=g.B;u=b.t;X1=VW/2+YER[b.y].x*L+(b.kac?70:0);nesne(c,b.n,kar(SX(o.x,o.z),X1,u),kar(SY(o.z,280),SY(.55,b.kac?10:110),u)-Math.sin(u*Math.PI)*60,.66,u*6);}}
function ucanKisi(c){var g=K,u=g.uc;if(!u||!u.f||u.d)return;var i=g.ucn,p=u.p,k=i?'baba':'anne',o=i?g.A:g.B,z=ZA*(1-p),s=OLC(z)*(i?1.02:1.06),X1=kar(SX(o.x,ZA),SX(.62,0),p),Y1=kar(SY(ZA,330),ZE-90,p)-Math.sin(p*Math.PI)*190,j;
 c.strokeStyle='rgba(236,230,214,.6)';c.lineWidth=5;c.lineCap='round';for(j=0;j<3;j++){var q=Math.max(0,p-.1-j*.05),r=Math.max(0,p-.17-j*.05);c.beginPath();c.moveTo(kar(SX(o.x,ZA),SX(.62,0),q),kar(SY(ZA,330),ZE-90,q)-Math.sin(q*Math.PI)*190+(j-1)*24);c.lineTo(kar(SX(o.x,ZA),SX(.62,0),r),kar(SY(ZA,330),ZE-90,r)-Math.sin(r*Math.PI)*190+(j-1)*24);c.stroke();}
 golge(c,X1,SY(z)+6,70*s,11*s,.3);c.save();c.translate(X1,Y1);c.rotate(-1.45+p*TAU*.5);kisi(c,k+'Ev',{x:0,y:130*s,s:s,onden:1,ph:g.t*7,amp:.7,bas:k+'2',tut:[[-2.5,-.3+Math.sin(g.t*9)*.3],[2.5,.3+Math.sin(g.t*9)*.3]]});c.restore();}
function tasinan(c){var g=K,u=g.uc,i=g.ucn;if(!u||!u.kal||u.f)return;var o=i?g.A:g.B,k=i?'baba':'anne',s=OLC(ZA)*1.1,x=SX(o.x,ZA),y=SY(ZA,kar(130,345,u.kal))+Math.sin(g.t*11)*3;c.save();c.translate(x,y);c.rotate(-Math.PI/2*u.kal);kisi(c,k+'Ev',{x:0,y:130*s,s:s,onden:1,ph:g.t*6,amp:.6,bas:k+'2',tut:[[-1.9,-.4],[1.9,.4]]});c.restore();}
function yiginKisi(c,k,x,y,s,kol){kisi(c,k+'Ev',{x:x,y:y,s:s,onden:1,otur:1,bas:k==='cocuk'?'c_agiz':k+'2',tut:kol,basDon:Math.sin(K.t*2+x)*.06});}
function sahne(){var g=K;if(!g)return;var c=X,z=OL*DP,m=g.mod,i;c.setTransform(z,0,0,z,0,KY*z);
 if(m==='kac1'||m==='kac2')koridor(c,g);else if(m==='oda'||m==='dev'||m==='uc'||m==='atla'||m==='son')cocukOda(c,g,m==='oda'?kl(1-(g.sen+g.biz)/18,0,1):0);else salon(c,g);
 g.yer.filter(function(q){return q.z>ZA;}).sort(function(a,b){return b.z-a.z;}).forEach(function(q){nesne(c,q.n,SX(q.x,q.z),SY(q.z,14),OLC(q.z)*.95,q.r);});
 if(m==='oda')yerler(c,g);
 var u=g.uc,gizA=g.yig.indexOf('a')>=0||(u&&g.ucn===0&&u.kal)||m==='son',gizB=g.yig.indexOf('b')>=0||(u&&g.ucn===1&&u.kal)||m==='son';
 if(m==='oda'){[g.A,g.B].forEach(function(o,i){o.x=i?-1.62:1.62;o.z=i?.2:.36;});}
 if(m==='dev'&&g.at.some(function(a){return a.t<0;}))g.A.kol=.5;
 if(!gizA&&!g.A.geri&&!g.zp)buyuk(c,'anne',g.A,u&&g.ucn===1?u:null);if(!gizB)buyuk(c,'baba',g.B,u&&g.ucn===0?u:null);
 tasinan(c);
 if(m==='ders'&&g.mt>2.4){/* tablet uyuyor */var sx=SX(1.75,.3),sy=SY(.3);c.save();c.translate(sx,sy);c.scale(.8,.8);golge(c,0,0,80,10,.35);kutuG(c,-60,-84,8,84,2,'#6b4b33');kutuG(c,52,-84,8,84,2,'#6b4b33');kutuG(c,-74,-96,148,14,5,'#8c6546');c.translate(0,-124);c.fillStyle='#2b3033';yr(c,-38,-27,76,54,6);c.fill();c.fillStyle='#454d51';c.fillRect(-32,-21,64,42);c.fillStyle='#c9c4b4';c.font='800 22px system-ui,sans-serif';c.textAlign='center';c.fillText('z z z',0,8+Math.sin(g.t)*3);c.restore();}
 if(m==='koltuk'){sofa(c);sofaOn(c);}
 if(m==='dev'||m==='uc'||m==='atla'||m==='son'){if(m!=='dev'){c.save();if(m==='uc'&&!g.ucn)c.globalAlpha=yum(u?u.t/1.1:0);yigin(c);c.restore();}}
 toplar(c);g.at.forEach(function(a){halka(c,a);});if(m==='uc'&&u&&u.f&&!u.d){c.save();c.globalAlpha=.25+.35*u.p;c.fillStyle='#a5552f';c.beginPath();c.ellipse(SX(.55,0),ZE+20,150*(.4+.6*u.p),18*(.4+.6*u.p),0,0,TAU);c.fill();c.restore();}
 if(g.yig.length&&m!=='son')g.yig.forEach(function(k){yiginKisi(c,k==='a'?'anne':'baba',SX(.62,0)+(k==='a'?-30:30),ZE-70,.98,[[-2.3,-.2+Math.sin(g.t*3)*.15],[2.3,.2+Math.sin(g.t*3)*.15]]);});
 if(g.A.geri){var q=yum(g.A.geri);g.A.ph+=.12;buyuk(c,'anne',{x:kar(.4,-.5,q),z:kar(0,ZA,q),ph:g.A.ph,kol:0});}
 if(m==='atla'&&g.zp){q=yum(g.zp/1.05);g.A.ph+=.12;buyuk(c,'anne',{x:kar(-.5,.3,q),z:kar(ZA,.02,q),ph:g.A.ph,kol:0});}
 if(m==='oda')ucanEl(c);
 var ar=g.at.filter(function(a){return !(a.bitti&&!a.tut)&&a.n!=='battaniye';});
 g.at.forEach(function(a){if(a.t<a.d*.8)atCiz(c,a);});
 if(m==='son'){var ck=yum((g.mt-5.4)/.5)*(1-yum((g.mt-7.6)/.6)),sr=yum((g.mt-2.8)/.6),sx0=SX(.62,0);yiginKisi(c,'anne',sx0-86+sr*16,ZE-74,.98,sr>.5?[[-.5,.9],[1.15,.5]]:[[-2.3,-.2],[2.3,.2]]);yiginKisi(c,'baba',sx0+88-sr*12,ZE-72,.96,ck>.1?[[-.4-1.9*ck,-.1],[.4,-.5]]:sr>.5?[[-1.15,-.5],[.5,-.9]]:[[-2.3,-.2],[2.3,.2]]);yiginKisi(c,'cocuk',sx0,ZE-52-Math.abs(Math.sin(g.mt*2.2))*5*(1-sr),1.12,ck>.1?[[-.5,.6],[.4+1.9*ck,.1]]:sr>.5?[[-.7,.9],[.7,-.9]]:[[-2.4,-.2],[2.4,.2]]);}
 else cocuk(c);
 g.at.forEach(function(a){if(a.t>=a.d*.8)atCiz(c,a);});ucanKisi(c);
 g.yer.filter(function(q){return q.z<=ZA;}).sort(function(a,b){return b.z-a.z;}).forEach(function(q){nesne(c,q.n,SX(q.x,q.z),SY(q.z,14),OLC(q.z)*.95,q.r);});
 g.tuy.forEach(function(q){c.save();c.translate(q.x,q.y);c.rotate(Math.sin(q.t*3+q.r));c.globalAlpha=.75*kl(3.4-q.t,0,1);c.fillStyle='#d9d3c4';c.beginPath();c.ellipse(0,0,11,4,0,0,TAU);c.fill();c.restore();});
 if(g.gec>0){c.save();c.globalAlpha=yum(g.gec);c.fillStyle='#a49b89';c.fillRect(0,-KY-4,VW,H0+KY*2+8);c.restore();}
 /* sözler */if(g.balon){var k=g.balon.k,bx,by;if(k==='cocuk'){bx=m==='son'?SX(.62,0):SX(g.px,0);by=m==='son'?ZE-238:m==='koltuk'?ZE-240:ZE-296-g.bas.length*20;}else{var a=k==='anne'?g.A:g.B,yk=m==='son'||g.yig.indexOf(k==='anne'?'a':'b')>=0;bx=yk?SX(.62,0)+(k==='anne'?-90:90):SX(a.x,a.z);by=yk?ZE-290:SY(a.z,k==='anne'?344:m==='koltuk'?300:350+100*kl((ZA-a.z)/.42,0,1)+g.basB.length*22);if(u&&u.f&&!u.d&&!yk)by=SY(a.z,170);}ORTAK.balonYaz(bx,by,g.balon.m);}
 /* üst bilgi */var yb=8-Math.min(KY,KY*.6);
 if(m==='ders'&&g.soru){c.font='800 40px system-ui,sans-serif';c.fillStyle='rgba(35,40,44,.86)';yr(c,VW/2-150,yb,300,64,14);c.fill();c.fillStyle='#f4f1ea';c.textAlign='center';c.fillText(g.soru.m+' = ?',VW/2,yb+46);for(i=0;i<5;i++){c.fillStyle=i<g.dog?'#d8a94a':'rgba(60,64,66,.4)';c.beginPath();c.arc(VW/2-56+i*28,yb+82,9,0,TAU);c.fill();}}
 else if(m==='oda'){c.fillStyle='rgba(35,40,44,.86)';yr(c,VW/2-190,yb,380,50,14);c.fill();c.fillStyle='#f4f1ea';c.font='800 22px system-ui,sans-serif';c.textAlign='center';c.fillText('Sen '+g.sen+' + Baban '+g.biz+' = '+(g.sen+g.biz)+'/18    '+Math.floor(g.sure)+' sn',VW/2,yb+33);if(g.el&&!g.ip)ORTAK.serit(NEYE[g.el.n]+' nereye gider?',yb+58);}
 else if(m!=='son'&&m!=='bekle'&&m!=='atla'){/* sıradaki iş: ödül işten sonra */var ad=['Ders','Oda','Ödül'],n=MODLAR.indexOf(m),b=n<0||n>4?2:n<3?0:1;c.fillStyle='rgba(35,40,44,.8)';yr(c,VW/2-165,yb,330,42,14);c.fill();c.font='800 20px system-ui,sans-serif';c.textAlign='center';ad.forEach(function(t,i){c.fillStyle=i<b?'#9fbf8c':i===b?'#ecc46a':'rgba(236,232,220,.55)';c.fillText((i<b?'✓ ':'')+t,VW/2-105+i*105,yb+28);});}
 if(g.ip)ORTAK.serit(g.ip.m,yb+(m==='ders'?100:58)+(KY>200?52:0));
 if(m==='ders')ORTAK.kumanda(bekler()?['BU TOP!']:null,1,1);else if(m==='kac2')ORTAK.kumanda(['EĞİL'],g.at.some(function(a){return a.n==='battaniye'&&!a.bitti;}),1);else if(m==='oda')ORTAK.kumanda(g.el&&!g.el.u?['AT!']:null,YER.some(function(y){return Math.abs(y.x-g.px)<.34;}),1);else if(m==='atla'){if(!g.zp)ORTAK.dugme(['ATLA!'],true);}else if(m!=='son'&&m!=='bekle')ORTAK.kumanda(null,0,1);}
function resim(c,w,h){var z=h/560,s=K,vw=VW,ky=KY;c.scale(z,z);w/=z;yeni();var g=K;g.mod='kac1';g.hiz=1;g.t=1;g.ph=1;g.yol=1.2;g.px=.15;g.v=-.2;g.A.x=-.75;g.B.x=1.15;g.B.z=.2;g.A.kol=.3;VW=w;KY=0;c.save();c.translate(0,-150);koridor(c,g);buyuk(c,'anne',g.A);buyuk(c,'baba',g.B);cocuk(c);nesne(c,'yastik',w*.3,300,.9,.4);nesne(c,'corap',w*.72,330,.9,.8);c.restore();VW=vw;KY=ky;K=s;window.__kc=s;}
bolumEkle({id:'kacis',ad:'Yastıktan kaç!',alt:'Annen yastık fırlatıyor, baban seninle kaçıyor! İşini bitirince dev yastık açılır.',resim:resim,basla:basla,bosalt:yeni,adim:adim,sahne:sahne,tus:tus,dokun:dokun,yarim:yarim,surdur:surdur,dur:ORTAK.sifirla});
})();
