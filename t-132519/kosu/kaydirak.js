/* Bölüm: babayla su kaydırağı. Üç kaydırak, her seferinde daha yüksek: merdivenden çık, çift kişilik simide otur, kay.
   Tek düğme ELLER YUKARI: yukarıdaki balonları yakalar. Sonuncusu dev kaydırak. Çarpma, düşme, süre yok. */
'use strict';
(function(){
if(typeof document==='undefined')return;
var W=null,YER=0,BAS=46;/* basamak yüksekliği hesapları için */
/* noktalar: kaydırağın tepesi 0,0; y aşağı doğru. hop: hafif havalanma yeri (yolun oranı), bal: balonların yolu */
var KAY=[
 {ad:'Sarı dalga',r:['#dcb84a','#b48a24','#7c5c12'],n:[[0,0],[190,12],[430,120],[640,150],[860,120],[1090,220],[1300,250],[1520,214],[1780,330],[2010,356],[2240,330],[2480,440],[2700,470]],hop:[.33,.57,.82],bal:[.16,.36,.6,.84]},
 {ad:'Mavi kıvrım',r:['#5f9fc0','#3a7596','#1f4a63'],n:[[0,0],[200,14],[620,90],[1120,160],[1420,186],[1540,236],[1500,296],[1330,318],[900,370],[420,428],[210,446],[90,500],[140,562],[330,582],[800,630],[1300,690],[1640,712]],hop:[.2,.86],bal:[.1,.2,.29,.42,.5,.6,.72,.8,.9]},
 {ad:'Dev turuncu',r:['#dd8a48','#b5622a','#743a12'],dev:1,n:[[0,0],[200,10],[520,60],[900,110],[1260,130],[1500,150],[1640,240],[1790,440],[1960,640],[2160,740],[2380,700],[2560,650],[2740,690],[2900,830],[3080,960],[3330,1010],[3560,975],[3800,1010],[4060,1060],[4240,1072]],tunel:[.08,.27],kenar:.325,hop:[.6,.86],bal:[.06,.3,.37,.4,.43,.46,.49,.56,.61,.68,.74,.8,.87,.93]}
];
KAY.forEach(function(k){/* yumuşak eğri: eşit aralıklı noktalara böl */var P=k.n,L=[],i,t;for(i=0;i<P.length-1;i++){var a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(P.length-1,i+2)];for(t=0;t<1;t+=.02)L.push([0,1].map(function(j){return .5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);}));}L.push(P[P.length-1]);
 var S=[L[0]],kal=0;for(i=1;i<L.length;i++){var dx=L[i][0]-L[i-1][0],dy=L[i][1]-L[i-1][1],u=Math.hypot(dx,dy),q=10-kal;while(q<=u){S.push([L[i-1][0]+dx*q/u,L[i-1][1]+dy*q/u]);q+=10;}kal=(kal+u)%10;}
 k.p=S;k.uz=(S.length-1)*10;k.h=P[P.length-1][1]+36;k.son=S[S.length-1];});
function nok(k,s){s=kl(s,0,k.uz-.01);var i=Math.floor(s/10),f=s/10-i,a=k.p[i],b=k.p[Math.min(k.p.length-1,i+1)],A=k.p[Math.max(0,i-4)],B=k.p[Math.min(k.p.length-1,i+5)],u=Math.hypot(B[0]-A[0],B[1]-A[1])||1;return{x:kar(a[0],b[0],f),y:kar(a[1],b[1],f),cx:(B[0]-A[0])/u,sy:(B[1]-A[1])/u};}

/* merdiven kulesi: kaydırağın solunda, kat kat döner */
var KAT=128,EN=250;
function mer(k,p){var f=Math.floor(p/KAT),r=(p-f*KAT)/KAT,s=f%2?-1:1;return{x:s>0?-60-EN+EN*r:-60-EN*r,y:k.h-p,yon:s};}

function yeni(){W={mod:'bekle',t:0,mt:0,i:0,p:0,s:0,v:0,h:0,vh:0,el:9,top:{},say:0,ucus:[],sic:[],balon:null,ip:null,ph:0,bekl:0,itk:0,cam:-500,cy:0,iv:0};kon(true);window.__kay=W;window.__KAY=KAY;}
function K(){return KAY[W.i];}
function soz(k,m,s){W.balon={k:k,m:m,t:s||2};}
function ipucu(m,s){W.ip={m:m,t:s||3};}
function hedefKam(){var g=W,k=K(),x,y;if(g.mod==='mer'||g.mod==='bekle'||g.mod==='tepe'){var q=mer(k,g.p);x=q.x+(g.mod==='tepe'?150:40)-VW*.5;y=q.y-430;}else{var n=nok(k,g.s);x=n.x+(g.kx||0)-VW*kar(.62,.36,yum((n.cx+1)/2));y=n.y-430;}return[x,Math.min(y,k.h-600)];}
function kon(h){var g=W,q=hedefKam();if(h){g.cam=q[0];g.cy=q[1];}}
function hazirla(i){var g=W;g.i=i;g.mod='mer';g.mt=0;g.p=0;g.s=0;g.v=0;g.h=g.vh=0;g.kx=0;g.bekl=0;g.itk=0;g.kn=0;g.sic=[];kon(true);
 soz('baba',['Hadi, önce sarı olandan!','Şimdi mavi! Bu daha yüksek.','Sıra devinde. Hazır mısın?'][i],2.6);ipucu('Parmağını ileri it, merdiveni çık',4);}
function basla(){ORTAK.sesAc();yeni();hazirla(0);}
function surdur(o){basla();if(typeof o.i!=='number')return;W.top=o.top||{};W.say=o.say||0;hazirla(kl(o.i,0,2));}
function yarim(){return W&&W.mod!=='bekle'&&W.mod!=='son'&&(W.i>0||W.mod==='bitti')?{i:W.mod==='bitti'?W.i+1:W.i,top:W.top,say:W.say}:null;}
function tus(){var g=W;if(!g)return;
 if(g.mod==='tepe'){if(g.mt>.8){g.mod='kay';g.mt=0;g.v=70;g.ip=null;soz('cocuk',g.i===2?'Bu kocaman!':'Yaşasııın!',1.8);ORTAK.ses('su');if(g.i===0)ipucu('Balonlara gelince ELLER YUKARI!',4);}return;}
 if(g.mod==='bitti'){if(g.mt>1)hazirla(g.i+1);return;}
 if(g.mod==='kay'){if(g.kn===1){g.itk++;ORTAK.ses('zip');if(g.itk>=5){g.kn=2;g.v=150;g.ip=null;soz('cocuk','Hooop!',1.6);ORTAK.ses('vin');}return;}g.el=0;}}
function balS(k,j){return k.bal[j]*k.uz;}
function adim(dt){var g=W;if(!g)return;var k=K();g.t+=dt;g.mt+=dt;g.el+=dt;if(g.balon&&(g.balon.t-=dt)<=0)g.balon=null;if(g.ip&&(g.ip.t-=dt)<=0)g.ip=null;
 g.ucus=g.ucus.filter(function(u){u.t+=dt/.8;if(u.t>=1){g.say++;ORTAK.ses('bal');return false;}return true;});g.sic=g.sic.filter(function(d){d.t+=dt;d.vy+=700*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;return d.t<1.5&&d.y<k.h+20;});
 if(g.mod==='mer'){var v=Math.max(0,ORTAK.hiz());g.iv+=kl(v-g.iv,-5*dt,4*dt);g.p=Math.min(k.h,g.p+g.iv*150*dt);g.ph+=g.iv*dt*8;g.as=(g.as||0)+g.iv*dt;if(g.as>.34){g.as=0;ORTAK.ses('adim');}
  if(!g['y'+g.i]&&g.p>k.h*.6){g['y'+g.i]=1;soz(g.i===2?'baba':'cocuk',['Biraz yüksekmiş...','Buradan her yer görünüyor!','Vay canına, ne kadar yüksek!'][g.i],2.4);}
  if(g.p>=k.h){g.mod='tepe';g.mt=0;soz('baba',['Beraber kayarız, ben arkandayım.','Kıvrıla kıvrıla ineceğiz!','En büyüğü bu! Sıkı tutun.'][g.i],60);}}
 else if(g.mod==='kay'){var n=nok(k,g.s),it=Math.max(0,ORTAK.hiz());g.v+=(620*Math.max(-.12,n.sy)+60+90*it-g.v*.62)*dt;g.v=kl(g.v,150,k.dev?455:400);
  if(k.kenar){var ks=k.kenar*k.uz;if(g.kn!==2&&g.s>ks-330){g.v=Math.min(g.v,Math.max(0,Math.sqrt(Math.max(0,2*170*(ks-g.s)))));if(ks-g.s<4){g.v=0;if(!g.kn){g.kn=1;g.balon=null;soz('baba','Kenardayız! Beraber itelim!',60);ipucu('İT düğmesine bas bas bas!',60);}}}else if(g.kn===2&&!g.kk){g.kk=1;g.balon=null;soz('cocuk','Uçuyoruuuz!',2.2);}}
  g.s+=g.v*dt;k.hop.forEach(function(h,j){if(!g['h'+g.i+j]&&g.s>h*k.uz){g['h'+g.i+j]=1;g.vh=250;ORTAK.ses('zip');}});if(g.h>0||g.vh>0){g.vh-=760*dt;g.h+=g.vh*dt;if(g.h<=0){g.h=0;if(g.vh<-60)sicrat(n.x,n.y,6);g.vh=0;}}
  k.bal.forEach(function(b,j){var u=balS(k,j)-g.s,ad=g.i+'_'+j;if(!g.top[ad]&&Math.abs(u)<46&&g.el<.75){g.top[ad]=1;var q=nok(k,balS(k,j));g.ucus.push({t:0,x:q.x,y:q.y-205});}});
  if((g.ss=(g.ss||0)-dt)<=0&&g.v>0){g.ss=.55;ORTAK.ses('su');}
  if(g.s>=k.uz-6){g.mod='su';g.mt=0;g.kx=0;g.sv=g.v;sicrat(k.son[0]+60,k.h-30,k.dev?46:24);ORTAK.ses('dus');ORTAK.ses('su');soz('cocuk',k.dev?'EN BÜYÜĞÜNÜ KAYDIK!':'Şlaaap!',2);}}
 else if(g.mod==='su'){g.sv=Math.max(0,g.sv-210*dt);g.kx+=g.sv*dt;if(g.mt>2.6){g.mt=0;if(g.i<2){g.mod='bitti';soz('cocuk',g.i?'Bir daha! Şimdi devinden!':'Bir daha! Bir daha!',60);}else{g.mod='son';soz('cocuk','Hiç bitmesin!',2.6);}}}
 else if(g.mod==='son'){if(g.mt>3&&!g.s1){g.s1=1;soz('baba','Bir daha gelelim, söz!',2.6);}if(g.mt>6&&!g.bit){g.bit=1;ORTAK.ses('var');bolumBitti('Üç kaydırağı da kaydınız, en büyüğünü bile! <b>'+g.say+' balon</b> yakaladın.');}}
 var q=hedefKam(),h=Math.max(200,g.v+120);g.cam+=kl((q[0]-g.cam)*Math.min(1,dt*3.4),-h*dt,h*dt);g.cy+=kl((q[1]-g.cy)*Math.min(1,dt*3),-h*dt,h*dt);}
function sicrat(x,y,n){for(var i=0;i<n;i++)W.sic.push({x:x+(Math.random()-.35)*(n>20?260:90),y:y,vx:(Math.random()-.4)*260,vy:-150-Math.random()*(n>20?430:180),t:0,r:4+Math.random()*7});}
function dokun(e){var g=W;if(!g)return;if(g.mod==='tepe'||g.mod==='bitti'){tus();return;}if(g.mod==='mer'||g.mod==='kay')ORTAK.kol(e,ORTAK.nk(e),tus);}

/* ---- çizimler ---- */
function arka(){return onb('k_arka',1500,360,function(c,w,h){var R=rast(23),i,x;c.fillStyle='#8fa9a6';c.beginPath();c.moveTo(0,h);for(x=0;x<=w;x+=20)c.lineTo(x,150-Math.sin(x/w*TAU*2)*44-Math.sin(x/w*TAU*5+1)*14);c.lineTo(w,h);c.fill();c.fillStyle='#7e9a80';c.beginPath();c.moveTo(0,h);for(x=0;x<=w;x+=20)c.lineTo(x,226-Math.sin(x/w*TAU*3+2)*18);c.lineTo(w,h);c.fill();for(i=0;i<90;i++){x=R()*w;var y=236+R()*110,r=16+R()*24;c.fillStyle=['#6c8a68','#5e7b5c','#7a9672'][R()*3|0];c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}});}
function semsiye(c,x,y,r){golge(c,x,y,60,8,.3);c.strokeStyle='#b9b2a3';c.lineWidth=6;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-168);c.stroke();for(var i=0;i<6;i++){c.fillStyle=i%2?'#cfc8b8':r;c.beginPath();c.moveTo(x,y-206);c.quadraticCurveTo(x-84+i*28,y-196,x-84+i*28,y-150);c.lineTo(x-56+i*28,y-150);c.quadraticCurveTo(x-56+i*28,y-196,x,y-206);c.fill();}
 c.fillStyle='#c9c2b2';cok(c,[x+34,y-34,x+120,y-34,x+150,y-78,x+158,y-74,x+126,y-24,x+34,y-24]);c.fill();c.strokeStyle='#8d8778';c.lineWidth=5;c.beginPath();c.moveTo(x+46,y-24);c.lineTo(x+46,y);c.moveTo(x+114,y-24);c.lineTo(x+114,y);c.stroke();}
function simit(c,on){/* çift kişilik simit; on: ön yarısı */[[-52,'#d9b64a','#a98320'],[42,'#cf6f55','#9a452f']].forEach(function(q){c.lineWidth=26;c.lineCap='round';c.strokeStyle=q[2];c.beginPath();c.ellipse(q[0],0,48,17,0,on?0:Math.PI,on?Math.PI:TAU);c.stroke();c.lineWidth=18;c.strokeStyle=q[1];c.beginPath();c.ellipse(q[0],-3,48,17,0,on?0:Math.PI,on?Math.PI:TAU);c.stroke();if(on){c.strokeStyle='rgba(255,250,235,.35)';c.lineWidth=4;c.beginPath();c.ellipse(q[0],-7,48,17,0,.5,Math.PI-.5);c.stroke();}});}
function yolcu(c,x,y,rot,sx,s){var g=W,ey=g.el<.8&&g.mod==='kay'||g.mod==='son'||(g.mod==='su'&&g.mt>.6),ag=ey||(g.balon&&g.balon.k==='cocuk');c.save();c.translate(x,y);c.scale(sx*s,s);c.rotate(rot);simit(c,false);
 kisi(c,'babaYaz',{x:-56,y:2,s:.92,otur:true,ba:[[1.5,.12],[1.42,.02]],bas:g.balon&&g.balon.k==='baba'||ey?'baba2':'baba1',ph:0,amp:0,egim:-.08,tut:ey?[-2.5,2.6]:[.75,.95],basDon:-rot*.35});
 kisi(c,'cocukYaz',{x:36,y:2,s:.95,otur:true,ba:[[1.66,.5],[1.56,.4]],bas:ag?'c_agiz':g.mod==='kay'?'c_q3':'c_on',cevir:!ag&&g.mod==='kay',ph:0,amp:0,egim:-.05,tut:ey?[-2.5,2.6]:[.5,.8],basDon:-rot*.35});simit(c,true);c.restore();}
function hat(c,k,dy,w,r,a,b){c.strokeStyle=r;c.lineWidth=w;c.lineCap='butt';c.lineJoin='round';c.beginPath();var ilk=true;for(var i=Math.max(0,Math.floor((a||0)*(k.p.length-1)));i<=Math.min(k.p.length-1,Math.ceil((b==null?1:b)*(k.p.length-1)));i+=2){var p=k.p[i],x=ara(p[0]);ilk?c.moveTo(x,p[1]+dy):c.lineTo(x,p[1]+dy);ilk=false;}c.stroke();}
function ara(x){return x-W.cam;}
function kule(c,k){var i,x0=ara(-60-EN),x1=ara(-60);if(x1<-700||x0>VW+300)return;c.fillStyle='#7f8b8d';[x0-16,x1+8].forEach(function(x){c.fillRect(x,-30,12,k.h+30);});c.fillStyle='rgba(60,74,78,.2)';c.fillRect(x0-4,0,EN+12,k.h);
 for(i=0;i*KAT<k.h;i++){var y=k.h-i*KAT,s=i%2?-1:1,a=s>0?x0:x1,b=s>0?x1:x0,u=Math.min(1,(k.h-i*KAT)/KAT);for(var j=0;j<10*u;j++){c.fillStyle=j%2?'#c2b89f':'#b5ab92';c.fillRect(kar(a,b,j/10)-(s>0?0:27),y-(j+1)*KAT/10+KAT/10-7,27,8);}c.strokeStyle='#6d797c';c.lineWidth=5;c.beginPath();c.moveTo(a,y-2);c.lineTo(kar(a,b,u),y-KAT*u-2);c.moveTo(a,y-86);c.lineTo(kar(a,b,u),y-KAT*u-86);c.stroke();}
 /* tepe: platform, gölgelik */c.fillStyle='#b5ab92';c.fillRect(x1-EN*.75,-2,EN*.75+110,14);c.strokeStyle='#6d797c';c.lineWidth=6;c.beginPath();c.moveTo(x1-EN*.7,0);c.lineTo(x1-EN*.7,-330);c.moveTo(x1+84,0);c.lineTo(x1+84,-330);c.stroke();c.fillStyle=k.r[1];cok(c,[x1-EN*.7-40,-322,x1-40,-410,x1+124,-322]);c.fill();c.fillStyle=k.r[0];cok(c,[x1-EN*.7-40,-322,x1-40,-410,x1-60,-322]);c.fill();}
function sahne(){var g=W;if(!g)return;var c=X,k=K(),z=OL*DP,i,x,ust=-KY-2,alt=H0+KY+4,gz=g.i===2?.5:g.i*.2;c.setTransform(z,0,0,z,0,KY*z);
 var uf=kl(470-g.cy*.16-60,250,640),gk=c.createLinearGradient(0,ust,0,uf);gk.addColorStop(0,'#6fa3c0');gk.addColorStop(1,'#c3d4d2');c.fillStyle=gk;c.fillRect(0,ust,VW,alt-ust);
 if(gz){c.globalAlpha=gz*.5;gk=c.createLinearGradient(0,ust,0,uf);gk.addColorStop(0,'#b59a9a');gk.addColorStop(1,'#dfb58a');c.fillStyle=gk;c.fillRect(0,ust,VW,alt-ust);c.globalAlpha=1;}
 c.fillStyle='rgba(226,228,222,.32)';for(i=0;i<5;i++){x=((i*430-g.cam*.04-g.t*4)%2150+2150)%2150-300;c.beginPath();c.ellipse(x,40+i%3*56-g.cy*.05,150,18,0,0,TAU);c.fill();}
 var u=arka(),ux=-((g.cam*.12)%u.w+u.w)%u.w;for(;ux<VW;ux+=u.w)koy(c,u,ux,uf-170);c.fillStyle='#7e9a80';c.fillRect(0,uf+188,VW,alt);
 c.fillStyle='rgba(158,176,176,.22)';c.fillRect(0,ust,VW,alt-ust);
 c.save();c.translate(0,-g.cy);
 var yy=k.h,hx=k.son[0]-30,hb=hx+980;
 /* zemin, havuz */c.fillStyle='#b9b09b';c.fillRect(0,yy-8,VW,900);c.fillStyle='#a79e89';c.fillRect(0,yy-8,VW,6);for(i=Math.floor(g.cam/120)*120;i<g.cam+VW;i+=120){c.fillStyle='rgba(110,102,86,.22)';c.fillRect(ara(i),yy,3,300);}for(i=0;i<4;i++){c.fillStyle='rgba(110,102,86,.22)';c.fillRect(0,yy+50+i*58,VW,3);}
 for(i=-3;i<14;i++){x=i*560+240;if(x>hx-240&&x<hb+80)continue;if(ara(x)>-240&&ara(x)<VW+240){if(i%2)semsiye(c,ara(x),yy+2,['#5d8f9c','#c06a4e','#c9a040'][(i+3)%3]);else if(typeof BOL!=='undefined')koy(c,palm(),ara(x)-130,yy-318);}}
 var dg=c.createLinearGradient(0,yy-20,0,yy+230);dg.addColorStop(0,'#5fa9b6');dg.addColorStop(1,'#3a7c90');
 /* direkler */for(i=0;i<k.p.length;i+=38){var p=k.p[i];x=ara(p[0]);if(x<-40||x>VW+40||i<6)continue;c.fillStyle='#8e999a';c.fillRect(x-7,p[1]+20,14,yy-p[1]-24);c.fillStyle='#737f81';c.fillRect(x-16,yy-14,32,10);}
 kule(c,k);
 /* kaydırak: arka kenar, tekne, su */hat(c,k,-22,12,k.r[1]);hat(c,k,8,58,k.r[2]);hat(c,k,2,34,'#6fb2bd');hat(c,k,-6,7,'#8cc3c8');
 c.strokeStyle='rgba(212,230,228,.5)';c.lineWidth=3;for(i=0;i<k.uz;i+=170){var s=(i+g.t*150)%k.uz,a=nok(k,s),b=nok(k,s+34);if(ara(a.x)<-60||ara(a.x)>VW+60)continue;c.beginPath();c.moveTo(ara(a.x),a.y+4);c.lineTo(ara(b.x),b.y+4);c.stroke();}
 k.bal.forEach(function(b,j){if(g.top[g.i+'_'+j])return;var q=nok(k,balS(k,j));if(ara(q.x)>-40&&ara(q.x)<VW+40)balon(c,ara(q.x),q.y-228+Math.sin(g.t*1.4+j)*5,1,g.t+j);});
 if(g.mod==='kay'){var n=nok(k,g.s),dn=kl(n.cx*1.6,-1,1);if(Math.abs(dn)<.3)dn=dn<0?-.3:.3;yolcu(c,ara(n.x),n.y-16-g.h,kl(Math.asin(kl(n.sy,-1,1)),-.75,.85)*(Math.abs(n.cx)>.5?1:Math.abs(n.cx)*2),dn,1);}
 /* ön kenar */hat(c,k,28,22,k.r[1]);hat(c,k,21,6,k.r[0]);
 if(k.tunel){hat(c,k,-86,206,k.r[1],k.tunel[0],k.tunel[1]);hat(c,k,-150,40,k.r[0],k.tunel[0],k.tunel[1]);for(i=0;i<8;i++){var o=nok(k,k.uz*kar(k.tunel[0]+.012,k.tunel[1]-.012,i/7));x=ara(o.x);if(x>-80&&x<VW+80){c.fillStyle='#7f4a22';c.beginPath();c.arc(x,o.y-88,46,0,TAU);c.fill();c.fillStyle='#8fb9bd';c.beginPath();c.arc(x,o.y-88,38,0,TAU);c.fill();}}
  if(g.mod==='kay'&&g.s>k.tunel[0]*k.uz-120&&g.s<k.tunel[1]*k.uz+120){/* pencerelerden görünürler */c.save();c.beginPath();for(i=0;i<8;i++){o=nok(k,k.uz*kar(k.tunel[0]+.012,k.tunel[1]-.012,i/7));c.moveTo(ara(o.x)+38,o.y-88);c.arc(ara(o.x),o.y-88,38,0,TAU);}c.clip();n=nok(k,g.s);yolcu(c,ara(n.x),n.y-16,n.sy,1,1);c.restore();}}
 if(g.mod==='mer'||g.mod==='bekle'){var A=mer(k,Math.max(0,g.p-74)),C=mer(k,g.p),am=g.iv*.5;[['babaYaz',A,g.ph+1,'baba1'],['cocukYaz',C,g.ph,'c_q3']].forEach(function(q){var yon=g.p>0?q[1].yon:1;kisi(c,q[0],{x:ara(q[1].x),y:q[1].y-4,s:q[0]==='babaYaz'?.92:.95,ph:q[2],amp:am,bas:g.balon&&(g.balon.k==='cocuk')===(q[0]==='cocukYaz')?(q[0]==='cocukYaz'?'c_agiz':'baba2'):q[3],cevir:q[0]==='cocukYaz'&&!(g.balon&&g.balon.k==='cocuk')&&yon>0,ayna:false,tut:q[0]==='babaYaz'?[.4,2.7]:null});});c.save();c.translate(ara(A.x)+20,A.y-322);c.scale(.8,.8);simit(c,false);simit(c,true);c.restore();}
 if(g.mod==='tepe')yolcu(c,ara(kar(-40,30,yum(g.mt/.7))),-16,0,1,1);
 /* havuz önü */c.fillStyle='#d2ccba';yr(c,ara(hx)-16,yy-26,hb-hx+32,40,10);c.fill();c.save();c.beginPath();c.rect(ara(hx),yy-22,hb-hx,600);c.clip();c.fillStyle=dg;c.fillRect(ara(hx),yy-22,hb-hx,600);c.strokeStyle='rgba(206,226,224,.34)';c.lineWidth=4;for(i=0;i<26;i++){x=ara(hx+(i*157)%(hb-hx))+Math.sin(g.t*.8+i)*14;c.beginPath();c.moveTo(x,yy+i%6*36);c.quadraticCurveTo(x+26,yy+i%6*36-7,x+54,yy+i%6*36);c.stroke();}c.restore();
 if(g.mod==='su'||g.mod==='bitti'||g.mod==='son'){x=ara(k.son[0]+g.kx+30);yolcu(c,x,yy-24+Math.sin(g.t*2)*4+kar(26,0,yum(g.mod==='su'?g.mt/.7:1)),Math.sin(g.t*1.6)*.03,1,1);c.fillStyle='rgba(95,169,182,.6)';c.beginPath();c.ellipse(x,yy+6,132,13,0,0,TAU);c.fill();}
 c.fillStyle='rgba(196,222,224,.85)';g.sic.forEach(function(d){c.beginPath();c.arc(ara(d.x),d.y,d.r*(1-d.t*.4),0,TAU);c.fill();});
 g.ucus.forEach(function(q){var t=yum(q.t);balon(c,kar(ara(q.x),VW/2-24,t),kar(q.y,30-KY*.4+g.cy,t),kar(1,.5,t),0);});
 c.restore();
 if(g.balon){var bx,by,cc=g.balon.k==='cocuk';if(g.mod==='mer'||g.mod==='bekle'){var m=mer(k,Math.max(0,g.p-(cc?0:74)));bx=m.x;by=m.y-(cc?215:330);}else if(g.mod==='tepe'){bx=cc?66:-26;by=cc?-190:-250;}else if(g.mod==='kay'){n=nok(k,g.s);bx=n.x+(cc?36:-52)*(n.cx<0?-1:1);by=n.y-g.h-(cc?208:262);}else{bx=k.son[0]+g.kx+30+(cc?36:-52);by=yy-(cc?216:270);}ORTAK.balonYaz(ara(bx),Math.max(by-g.cy,g.ip?178:70),g.balon.m);}
 var yb=8-Math.min(KY,KY*.6),tp=KAY[0].bal.length+KAY[1].bal.length+KAY[2].bal.length;c.fillStyle='rgba(35,40,44,.85)';yr(c,VW/2-150,yb,300,52,14);c.fill();balon(c,VW/2-116,yb+20,.55,0);c.fillStyle='#f4f1ea';c.font='800 22px system-ui,sans-serif';c.textAlign='left';c.fillText(g.say+' / '+tp,VW/2-94,yb+34);KAY.forEach(function(q,j){c.globalAlpha=j<g.i||g.mod==='son'?1:j===g.i?.75:.28;c.strokeStyle=q.r[0];c.lineWidth=8;c.lineCap='round';c.beginPath();x=VW/2+30+j*36;c.moveTo(x,yb+16);c.bezierCurveTo(x+4,yb+34,x+16,yb+18,x+22,yb+38);c.stroke();c.globalAlpha=1;});
 if(g.ip&&(g.mod==='mer'||g.mod==='kay'))ORTAK.serit(g.ip.m,yb+66);
 if(g.mod==='mer')ORTAK.kumanda();else if(g.mod==='kay')ORTAK.kumanda(g.kn===1?['İT!']:['ELLER','YUKARI'],g.kn===1||k.bal.some(function(b,j){var u=balS(k,j)-g.s;return !g.top[g.i+'_'+j]&&u>-46&&u<120;}));
 if(g.kn===1&&g.mod==='kay'){c.fillStyle='rgba(35,40,44,.85)';yr(c,VW-176,H0+KY*.8-206,144,26,13);c.fill();c.fillStyle='#d8923a';yr(c,VW-172,H0+KY*.8-202,Math.max(18,136*g.itk/5),18,9);c.fill();}
 if((g.mod==='tepe'&&g.mt>.8)||(g.mod==='bitti'&&g.mt>1)){c.fillStyle='#c65f12';yr(c,VW-296,H0+KY*.8-112,270,84,20);c.fill();c.fillStyle='#fff';c.textAlign='center';c.font='800 30px system-ui,sans-serif';c.fillText(g.mod==='tepe'?'KAY!':'BİR DAHA!',VW-161,H0+KY*.8-59);}}
function palm(){return onb('k_palm',260,330,function(c){c.lineCap='round';for(var i=0;i<22;i++){c.lineWidth=17-i*.3;c.strokeStyle=i%2?'#8a765c':'#7b6850';c.beginPath();c.moveTo(130+Math.sin(i/14)*16,322-i*10);c.lineTo(130+Math.sin((i+1)/14)*16,312-i*10);c.stroke();}
 for(i=0;i<11;i++){var a=-2.9+i*.278,e=[146+Math.cos(a)*108,100+Math.sin(a)*66+34],k=[146+Math.cos(a)*66,100+Math.sin(a)*78-12];c.strokeStyle=['#688558','#587449','#789466'][i%3];for(var j=0;j<=22;j++){var t=j/22,x=(1-t)*(1-t)*146+2*(1-t)*t*k[0]+t*t*e[0],y=(1-t)*(1-t)*100+2*(1-t)*t*k[1]+t*t*e[1];c.lineWidth=3.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+(e[0]-146)*.07,y+22*(1-t*.6));c.moveTo(x,y);c.lineTo(x-(e[0]-146)*.03,y+20*(1-t*.5));c.stroke();}}});}
function resim(c,w,h){var z=h/430;c.scale(z,z);w/=z;var g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#6fa3c0');g.addColorStop(1,'#c3d4d2');c.fillStyle=g;c.fillRect(0,0,w,430);koy(c,arka(),-200,120);c.fillStyle='#5fa9b6';c.fillRect(0,372,w,60);
 [[34,58,'#743a12'],[28,34,'#6fb2bd']].forEach(function(q){c.strokeStyle=q[2];c.lineWidth=q[1];c.beginPath();c.moveTo(-20,130+q[0]);c.quadraticCurveTo(240,170+q[0],380,290+q[0]);c.quadraticCurveTo(480,370+q[0],w+30,372+q[0]);c.stroke();});
 var s=W;W={el:0,mod:'kay',balon:null};yolcu(c,318,252,.6,1,1.12);W=s;c.strokeStyle='#b5622a';c.lineWidth=22;c.beginPath();c.moveTo(-20,186);c.quadraticCurveTo(240,226,380,346);c.quadraticCurveTo(480,426,w+30,428);c.stroke();balon(c,520,90,1.3,1);}
ORTAK.semsiye=semsiye;ORTAK.palm=palm;
bolumEkle({id:'kaydirak',ad:'Dev su kaydırağı',alt:'Babanla merdiveni çık, simide otur, ellerini kaldır!',resim:resim,basla:basla,bosalt:yeni,adim:adim,sahne:sahne,tus:tus,dokun:dokun,yarim:yarim,surdur:surdur,dur:ORTAK.sifirla});
})();
