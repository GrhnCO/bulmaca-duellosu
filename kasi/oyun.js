/* Kaşı Kaşı: oyunun kendisi.
   Bir kaşıma üç bölümdür: 1) kaşınan yeri tepkilerden bul, 2) numaralı bölgeleri söylenen sırayla kaşı, 3) tişörtün altında kaçan kaşıntıyı yakala.
   Ceza, süre, can yok; yanlış yer yalnız komik bir tepki verir. İki kişilikte sırtın sahibi kaşıntıyı saklar, öbürü bulur. */
'use strict';
(function(){
var $=function(i){return document.getElementById(i);},cv=$('t'),c=cv.getContext('2d'),W=0,H=0,DP=1,yer,ay,taban,olc,oda;
var RES={},GOM=window.GOMULU||null;['cocuk','anne','baba'].forEach(function(a){var i=new Image();i.onload=function(){RES[a]=i;menuCiz();};i.src=GOM?GOM[a]:'img/'+a+'.webp?v=1';});
var KAY={n:0,c:{},arac:'el'};try{var o=JSON.parse(localStorage.getItem('kasi_v1'));if(o&&typeof o.n==='number'&&o.c)KAY=o;}catch(e){}
if(!ARAC[KAY.arac]||ARAC[KAY.arac].g>KAY.n)KAY.arac='el';
/* sırt haritası: numaraların yerini çocuk seçer (KAY.h = [[u,v],...]); aynı harita herkesin sırtında geçerli */
if(!Array.isArray(KAY.h)||!KAY.h.every(function(q){return q&&isFinite(q[0])&&isFinite(q[1]);}))KAY.h=[];
function bolSay(lv){return lv<1?3:lv<3?4:5;}
function yerB(i){return S.faz==='harita'?S.yeni[i-1]:KAY.h[i-1]||BOLGE[i];}
function kaydet(){try{localStorage.setItem('kasi_v1',JSON.stringify(KAY));}catch(e){}}
var S={ekran:'menu',kim:'cocuk',el:'baba'},T=0,dur=false,no=0;
var P={b:0,x:0,y:0,ox:0,oy:0,hiz:0,elx:0,ely:0,say:0,yon:0};/* parmak */
var G={sal:0,egX:0,egH:0,bas:0,basH:0,cok:0,cokH:0};/* gövde hareketi */
var BAL={y:'',t:0,on:0},IF={f:'not',t:0},IZ=[],YAZ=[],SIRA=null;
function rnd(a){return a[Math.random()*a.length|0];}

/* ---- ekran ölçüsü ---- */
var kat={};
function boyut(){W=innerWidth;H=innerHeight;DP=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*DP);cv.height=Math.round(H*DP);kur();}
function kur(){
 var K=KISI[S.kim],dik=H>W*1.05;
 if(dik){olc=Math.min(H*.64/(K.boy*K.z),W*.94/(K.hp*3.9*K.z));taban={x:W*.5,y:H-Math.max(118,H*.135)};var r=Math.min(W*.42,H*.24);ay={x:W-r/2-14,y:70+r*.56,w:r*.92,h:r*1.1,dik:1};}
 else{olc=Math.min(H*.86/(K.boy*K.z),W*.6/(K.hp*3.9*K.z));taban={x:W*.42,y:H-H*.055};var q=Math.min(W*.25,H*.42);ay={x:W*.835,y:66+q*.58,w:q*.94,h:q*1.12};}
 yer=taban.y-olc*K.z*(dik?150:170);
 if(!oda)oda=document.createElement('canvas');oda.width=cv.width;oda.height=cv.height;var x=oda.getContext('2d');x.setTransform(DP,0,0,DP,0,0);odaCiz(x,W,H,yer,ay);haliCiz(x,taban.x,taban.y+4,Math.min(W*.62,olc*K.z*K.hp*2.9),olc*K.z*96);aynaCerceve(x);
 var o=olc*K.z*DP;kat={o:o};
 kat.g=katman(-K.hp*2.2,-K.h-80,K.hp*4.4,K.h+160,o,function(x){govdeCiz(x,S.kim);});
 kat.b=katman(-170,-K.bas-150,340,K.bas+330,o,function(x){basCiz(x,S.kim);});
}
function katman(x,y,w,h,o,f){var k=document.createElement('canvas');k.width=Math.ceil(w*o);k.height=Math.ceil(h*o);var q=k.getContext('2d');q.scale(o,o);q.translate(-x,-y);f(q);return{k:k,x:x,y:y,w:k.width/o,h:k.height/o};}
function bas_(q,k,dx,dy){q.drawImage(k.k,k.x+(dx||0),k.y+(dy||0),k.w,k.h);}
function aynaCerceve(x){var a=ay,k=Math.max(8,a.w*.055);x.save();leke(x,a.x+6,a.y+10,a.w*.68,a.h*.66,'#1c1612',.45);x.fillStyle=dag(x,a.x-a.w/2,a.y-a.h/2,a.x+a.w/2,a.y+a.h/2,['#b98149','#8c5a2e','#6d421f']);yr(x,a.x-a.w/2-k,a.y-a.h/2-k,a.w+k*2,a.h+k*2,a.w*.16+k);x.fill();x.strokeStyle='#d9a868';x.lineWidth=2;yr(x,a.x-a.w/2-k*.45,a.y-a.h/2-k*.45,a.w+k*.9,a.h+k*.9,a.w*.16+k*.4);x.stroke();x.restore();}

/* ---- konuşma ---- */
function de(k,ms,on,ifade){/* söz anahtarı */
 on=on||0;var dolu=BAL.t>0&&on<BAL.on;if(dolu&&on<2)return false;var L=SOZ[S.kim][k],ses=!dolu&&SES.soyle(S.kim,k),y=ses?L[0]:rnd(L);
 return yazi(y,ms||1700,on,ifade);}
function yazi(y,ms,on,ifade){on=on||0;/* okunmayan söz kapanmaz; az önemli söz sırada bekler */if(BAL.t>0&&(on<BAL.on||on===BAL.on&&on<2&&T-BAL.b<BAL.oku)){if(!SIRA||on>=SIRA.a[2]||T-SIRA.b>4)SIRA={a:[y,ms,on,ifade],b:T,no:S.no,faz:S.faz};return false;}y=y.replace('{k}',SOZ[S.el].isim);var o=OKU.sure(y);SIRA=null;BAL={y:y,t:Math.max(ms/1000,o),on:on,b:T,oku:o};if(ifade)yuz(ifade,ms/1000);return true;}
function yuz(f,s){IF={f:f,t:s||1.5};}

/* ---- oyunun akışı ---- */
var uSay={cocuk:3,anne:3,baba:3};
function basla(kim,el,iki){
 var gk=bolSay(KAY.c[el+'>'+kim]||0);if(!iki&&KAY.h.length<gk){harita(gk,KAY.h,function(){basla(kim,el);});return;}
 S={ekran:'oyna',kim:kim,el:el,iki:iki||0,no:++no,faz:0,i:0,dolu:0,sonra:null,lv:KAY.c[el+'>'+kim]||0,hat:0,zaman:0};
 G.cokH=G.basH=G.egH=0;IZ=[];YAZ=[];BAL.t=0;IF={f:'not',t:0};P.b=0;elDinlen();kur();
 $('bas').hidden=$('bit').hidden=$('ver').hidden=true;aracKur();
 if(iki)sakla();else fazBasla(1);
 dugmeler();/* haritanın düğmeleri ekranda kalmasın */
}
/* n numaraya kadar yerleri sorar; bitip onaylanmadan eski harita silinmez */
function harita(n,eski,f){S={ekran:'oyna',kim:'cocuk',el:'baba',no:++no,faz:'harita',yeni:eski.slice(),ilk:eski.length,bol:n,bitince:f,lv:0,i:0,zaman:0};
 G.cokH=G.basH=G.egH=0;IZ=[];YAZ=[];BAL.t=0;IF={f:'not',t:0};P.b=0;kur();$('bas').hidden=$('bit').hidden=$('ver').hidden=$('arac').hidden=true;
 haritaSor(eski.length?'Haritama yeni numara geldi! ':'Haritamı yapalım! ');}
function haritaSor(on){var k=S.yeni.length+1;if(k>S.bol){S.gor=['Haritan hazır!',1];yazi('Oldu! Numaraları aklında tut!',3500,3,'gul');}else{S.gor=[k+' numara neresi? Dokun!',1];yazi((on||'')+k+' numara neresi?',3500,3,'merak');}gorev();dugmeler();}
function haritaDokun(q){var n=neresi(q[0],q[1]),u=sirtUV('cocuk',q[0],q[1]);if(S.yeni.length>=S.bol)return;
 if(n!=='sirt'){yazi(SOZ.cocuk[n==='koltuk'?'kol':n][0]+' Sırtıma dokun!',2000,4,'hayir');SES.degil();return;}
 u=[kl(u[0],-.76,.76),kl(u[1],.08,.9)];var p=sirtXY('cocuk',u[0],u[1]);
 if(S.yeni.some(function(b){var z=sirtXY('cocuk',b[0],b[1]);return Math.hypot(z[0]-p[0],z[1]-p[1])<62;})){yazi('Hahaha, burası dolu! Yanına koy!',2200,4,'gul');G.sal=.7;SES.degil();return;}
 S.yeni.push(u);S.yapT=T;SES.tik();BAL.t=0;haritaSor(S.yeni.length+' burada! ');}
/* numarayı koyan dokunuş, o anda altında beliren düğmeye de basmasın */
function yeniKondu(){return T-(S.yapT||-9)<.45;}
$('geri').onclick=function(){if(!yeniKondu()&&S.faz==='harita'&&S.yeni.length>S.ilk){S.yeni.pop();BAL.t=0;haritaSor();}};
$('hartamam').onclick=function(){if(yeniKondu()||S.faz!=='harita'||S.yeni.length<S.bol)return;SES.ac();SES.buldu();KAY.h=S.yeni;kaydet();S.bitince();};
$('hardeg').onclick=function(){SES.ac();harita(Math.max(3,KAY.h.length),[],menu);};
function elDinlen(){P.elx=taban?taban.x+W*.16:0;P.ely=H*.86;}
function sonra(s,f){S.sonra={t:s,f:f};}
function fazBasla(n){S.faz=n;S.i=0;S.dolu=0;S.hat=0;
 if(n===1){S.kac=3+Math.min(1,S.lv);S.gor=['Kaşınan yeri bul',S.kac];yazi('Sırtım kaşınıyor!',1500,1,'merak');yeniYer();}
 else if(n===2){var z=bolSay(S.lv);S.bol=z;S.uz=S.lv<1?[2,3]:S.lv<2?[3,3,4]:[3,4,Math.min(5,z)];S.kac=S.uz.length;S.gor=['Numaraları sırayla kaşı',S.kac];yeniDizi();}
 else{S.kac=1;S.gor=['Kaçan kaşıntıyı yakala',1];S.bump={u:0,v:.45,a:Math.random()*TAU,x:0,y:0};S.dolu=0;S.hizli=70+Math.min(4,S.lv)*18;de('kacti',2300,3,'sas');SES.kac();}
 gorev();}
function yeniYer(){var e=S.hedef,u,v,k=0;do{u=(Math.random()*2-1)*.74;v=.1+Math.random()*.78;k++;}while(e&&k<40&&Math.hypot((u-e.u)*.8,v-e.v)<.42);if(!e&&Math.abs(u)<.3)u=u<0?-.5:.5;S.hedef={u:u,v:v};S.dolu=0;S.sonK='';S.sonS=0;}
function yeniDizi(){var a=[],s,i;for(i=1;i<=S.bol;i++)a.push(i);for(i=a.length-1;i>0;i--){s=Math.random()*(i+1)|0;var q=a[i];a[i]=a[s];a[s]=q;}
 S.dizi=a.slice(0,S.uz[S.i]);S.ters=S.lv>=3&&S.i===S.uz.length-1;if(S.ters)S.soyle_=S.dizi.slice().reverse();S.sira=0;S.dolu=0;S.hat=0;diziSoyle();}
function diziSoyle(){S.anlat=Math.max(.5,BAL.t+.2);S.anI=-1;S.yanB=0;$('dizi').hidden=true;}
function anlatAdim(dt){S.anlat-=dt;if(S.anlat>0)return;S.anI++;var L=S.ters?S.soyle_:S.dizi,i=S.anI,n=L.length;
 if(i<n){S.yanB=L[i];S.yanT=0;S.anlat=2;yazi((i===0?'Önce ':i===n-1?'En son ':'Sonra ')+L[i]+'!',1250,3,'merak');BAL.t=BAL.oku=2;SES.yakin();}
 else{S.yanB=0;S.anlat=0;yazi(S.ters?'Şimdi TERSTEN kaşı! En sondan başla.':'Hadi, aynı sırayla kaşı!',2200,2,'not');dugmeler();}}
function dugmeler(){var t=S.ekran==='oyna'&&S.faz===2&&!S.anlat&&!S.sonra,s=S.ekran==='oyna'&&S.faz==='sakla'&&!!S.hedef,h=S.ekran==='oyna'&&S.faz==='harita',g=h&&S.yeni.length>S.ilk,m=h&&S.yeni.length>=S.bol;$('geri').hidden=!g;$('hartamam').hidden=!m;$('tekrar').hidden=!t;$('sakdug').hidden=!s;$('dizi').hidden=!(t||s||g||m);}
function gorev(){var g=$('gorev');g.hidden=S.ekran!=='oyna'||!S.gor;if(g.hidden)return;g.firstChild.textContent=S.gor[0];var h='',i;if(S.gor[1]>1)for(i=0;i<S.gor[1];i++)h+='<b'+(i<S.i?' class="t"':'')+'></b>';g.lastChild.innerHTML=h;}
function oldu(){/* bir kaşıntı ya da dizi bitti */
 S.i++;gorev();SES.buldu();de('oh',2000,4,'oh');G.cokH=.6;S.dolu=0;$('dizi').hidden=true;
 sonra(2.1,function(){G.cokH=0;
  if(S.i<S.kac){if(S.faz===1){S.sonK='';de('kacti',1900,3,'sas');SES.kac();yeniYer();}else yeniDizi();}
  else fazBasla(S.faz+1);});}
function yakalandi(){S.i=1;S.gor=['Yakaladın!',1];gorev();SES.yakala();de('oh',3200,5,'eri');G.cokH=1;var q=ekranda(0,-KISI[S.kim].h-10);S.cin={x:q[0]+30,y:q[1],vx:W*.16,vy:-H*.62,t:0};S.bump=null;sonra(4,bitir);}
function bitir(){S.ekran='bitis';var an=S.el+'>'+S.kim,eski=KAY.n;KAY.n++;KAY.c[an]=(KAY.c[an]||0)+1;var yeni=ARAC_SIRA.filter(function(a){return ARAC[a].g===KAY.n&&KAY.n>eski;})[0];if(yeni)KAY.arac=yeni;kaydet();
 $('gorev').hidden=true;$('dizi').hidden=true;$('arac').hidden=true;$('bitb').textContent='Ohhh, pelte gibi oldu!';$('bity').textContent=S.kim==='cocuk'?'Tofita-san’ın sırtında kaşıntı kalmadı.':S.kim==='baba'?'Baba’nın sırtında kaşıntı kalmadı.':'Anne’nin sırtında kaşıntı kalmadı.';
 var h=$('hediye');h.innerHTML='';h.hidden=!yeni;if(yeni){h.appendChild(aracResmi(yeni,184));h.appendChild(document.createTextNode('Yeni kaşıma aracı: '+ARAC[yeni].ad+'!'));}
 $('sira').textContent='Sırayı değiştir: '+(S.el==='cocuk'?'Tofita-san’ı kaşı':S.el==='baba'?'Baba’yı kaşı':'Anne’yi kaşı');$('sira').onclick=function(){SES.ac();basla(S.el,S.kim);};$('yine').onclick=function(){SES.ac();basla(S.kim,S.el);};$('yine').textContent='Bir daha kaşı';$('bit').hidden=false;}

/* ---- iki kişi: sakla, bul ---- */
function ver(b,y,d,f){S.ekran='ver';$('gorev').hidden=$('arac').hidden=$('dizi').hidden=true;$('verb').textContent=b;$('very').textContent=y;$('verd').textContent=d;$('ver').hidden=false;$('verd').onclick=function(){SES.ac();$('ver').hidden=true;f();};}
function sakla(){var s=SOZ[S.kim].isim,e=SOZ[S.el].isim;S.faz='bekle';S.hedef=null;ver('Sıra sende, '+s+'!','Bu senin sırtın. Neren kaşınıyor, yalnız sen bil! '+e+' gözünü kapatsın.','Hazırım',function(){S.ekran='oyna';S.faz='sakla';S.hedef=null;S.gor=['Kaşıntıyı saklayacağın yere dokun',1];gorev();BAL.t=0;});}
$('sakdug').onclick=function(){if(S.faz!=='sakla'||!S.hedef)return;var e=SOZ[S.el].isim;S.faz='bekle';ver('Tableti '+(S.el==='cocuk'?'Tofita-san’a':S.el==='baba'?'Baba’ya':'Anne’ye')+' ver',e+', kaşıntıyı bul! Yüzüne ve sözlerine bak.','Aramaya başla',function(){S.ekran='oyna';S.faz='ara';S.dolu=0;S.kac=1;S.i=0;S.sonK='';S.sonS=0;S.gor=['Saklanan kaşıntıyı bul',1];gorev();aracKur();yazi('Hadi, bul bakalım!',1900,3,'merak');});};
function araBitti(){S.i=1;SES.yakala();de('oh',2800,5,'oh');G.cokH=.8;S.gor=['Buldun!',1];gorev();sonra(3,function(){var k=S.kim,e=S.el,t=(S.tur||S.iki);
  if(t<2){basla(e,k,t+1);return;}
  S.ekran='bitis';$('gorev').hidden=$('arac').hidden=true;$('bitb').textContent='İkiniz de buldunuz!';$('bity').textContent='Birbirinizin sırtını artık iyi biliyorsunuz.';$('hediye').hidden=true;$('sira').textContent='Yeniden sakla';$('sira').onclick=function(){SES.ac();basla(e,k,1);};$('yine').textContent='Yer değiştir: önce öbürü saklasın';$('yine').onclick=function(){SES.ac();basla(k,e,1);};$('bit').hidden=false;});}

/* ---- kaşıma ---- */
function yerel(x,y){var k=olc*KISI[S.kim].z;return[(x-taban.x)/k,(y-taban.y)/k];}
function ekranda(x,y){var k=olc*KISI[S.kim].z;return[taban.x+x*k,taban.y+y*k];}
function neresi(x,y){var K=KISI[S.kim],q=sirtUV(S.kim,x,y),u=Math.abs(q[0]);if(y<-K.h-4)return Math.hypot(x,y+K.h+K.bas)<K.bas+46?'kafa':'bosluk';if(q[1]>=-.08&&q[1]<=1.07&&u<=1.12)return'sirt';if(y>-46)return Math.abs(x)<K.hp*2?'bacak':'bosluk';if(q[1]>.16&&q[1]<.36&&u>1.12&&u<1.3)return'koltuk';return Math.abs(x)<K.sh+66?'kol':'bosluk';}
function kasi(m){/* m: bu karede kaşınan yol, yerel ölçü */
 if(S.ekran!=='oyna'||S.sonra||S.anlat||S.faz==='sakla'||S.faz==='bekle'||S.faz==='harita')return;
 var q=yerel(P.x,P.y),n=neresi(q[0],q[1]),A=ARAC[KAY.arac];S.zaman+=m;
 if(n!=='sirt'){if(T-(S.sonDis||-9)>1.6&&S.zaman>40){S.sonDis=T;S.zaman=0;if(n==='koltuk'){de('gidik',1600,2,'gul');G.sal=1;}else{de(n,1700,1,n==='bosluk'?'merak':'hayir');G.sal=.5;SES.degil();}}return;}
 if(A.tuy&&T-(S.sonGid||0)>5&&S.zaman>300){S.sonGid=T;S.zaman=0;de('gidik',1500,2,'gul');G.sal=1;}
 var f=S.faz;
 if(f===1||f==='ara')bulKasi(q,m);else if(f===2)diziKasi(q,m);else if(f===3&&S.bump){var d=Math.hypot(q[0]-S.bump.x,q[1]-S.bump.y);if(d<78){S.dolu+=m;if(T-(S.sonS||0)>1.5){S.sonS=T;de('evet',1300,1,'oh');}var g=900+Math.min(5,S.lv)*180;if(S.dolu>=g)yakalandi();}else if(T-(S.sonS||0)>2.2){S.sonS=T;yazi(rnd(['Orada değil, kaçıyor!','Şurada geziyor!','Peşinden git!']),1300,1,'sas');}}
}
function bulKasi(q,m){var h=S.hedef,p=sirtXY(S.kim,h.u,h.v),dx=p[0]-q[0],dy=p[1]-q[1],d=Math.hypot(dx,dy),r=48-Math.min(3,S.lv)*3,b=KISI[S.kim].h;
 if(d<r){S.dolu+=m;G.basH=dx<0?-.09:.09;G.cokH=.3;if(S.sonK!=='evet'||T-S.sonS>1.9){if(S.sonK!=='evet')SES.yakin();S.sonK='evet';S.sonS=T;de('evet',1700,3,'oh');}
  if(S.dolu>=620){G.basH=0;if(S.faz===1)oldu();else araBitti();}return;}
 G.cokH=0;G.basH=0;if(T-S.sonS<(S.sonK==='evet'?.7:1.5)||S.zaman<60)return;S.zaman=0;S.sonS=T;
 var tarif=S.faz==='ara'?false:S.lv<2||Math.random()<.5;S.tek=!S.tek;
 if(d<b*.36){S.sonK='yakin';if(tarif&&S.tek)yonSoyle(dx,dy);else de('yakin',1500,2,'merak');SES.yakin();}
 else{S.sonK='hayir';G.sal=.6;SES.degil();if(tarif&&!S.tek)yonSoyle(dx,dy);else de('hayir',1500,2,'hayir');}}
function yonSoyle(dx,dy){de(Math.abs(dx)>Math.abs(dy)?(dx>0?'saga':'sola'):(dy>0?'asagi':'yukari'),1600,2,'merak');}
function diziKasi(q,m){var i,en=0,ed=1e9;for(i=1;i<=S.bol;i++){var b=yerB(i),p=sirtXY(S.kim,b[0],b[1]),d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(i===S.dizi[S.sira]&&d<44)d=0;/* yakın duran numaralarda sıradaki kazanır */if(d<ed){ed=d;en=i;}}if(ed>62){return;}
 if(en===S.bitenB)return;/* az önce kaşınan bölge */
 if(S.uzer!==en){S.uzer=en;S.dolu=0;}S.dolu+=m;
 if(en===S.dizi[S.sira]){if(T-(S.sonS||0)>1.2){S.sonS=T;de('evet',1200,2,'oh');}if(S.dolu>=250){S.sira++;S.bitenB=en;S.uzer=0;S.dolu=0;S.hat=0;SES.tik();if(S.sira>=S.dizi.length){S.bitenB=0;oldu();}}}
 else if(S.dolu>150){S.dolu=0;S.hat++;S.bitenB=en;G.sal=.7;SES.degil();yazi(S.hat>1?'Orası '+en+'. Sıradaki '+S.dizi[S.sira]+'!':'Cık, orası '+en+'! Sıradaki neydi?',2100,3,'hayir');}}

/* ---- parmak ---- */
function bas(e){SES.ac();if(S.ekran!=='oyna'||dur)return;if(P.b&&P.id!==e.pointerId)return;P.id=e.pointerId;P.b=1;P.x=P.ox=e.clientX;P.y=P.oy=e.clientY;try{cv.setPointerCapture(e.pointerId);}catch(x){}
 if(S.faz==='harita'){haritaDokun(yerel(P.x,P.y));P.b=0;}
 else if(S.faz==='sakla'){var q=yerel(P.x,P.y),u=sirtUV(S.kim,q[0],q[1]);if(neresi(q[0],q[1])==='sirt'){S.hedef={u:kl(u[0],-.82,.82),v:kl(u[1],.08,.92)};SES.tik();yazi('Hihi, burası kaşınıyor!',1500,2,'gul');dugmeler();}else yazi('Sırtıma dokun!',1300,1,'merak');P.b=0;}
 else{S.zaman=(S.zaman||0)+24;kasi(14);}}
function oyn(e){if(!P.b||e.pointerId!==P.id)return;var L=e.clientX,Y=e.clientY,k=olc*KISI[S.kim].z,m=Math.hypot(L-P.x,Y-P.y)/k;P.x=L;P.y=Y;P.say+=m;
 var yon=Math.abs(L-P.ox)>Math.abs(Y-P.oy)?L-P.ox:Y-P.oy;if(Math.hypot(L-P.ox,Y-P.oy)/k>34){IZ.push({x:P.ox,y:P.oy,x2:L,y2:Y,t:.7,k:S.kim});if(IZ.length>14)IZ.shift();P.ox=L;P.oy=Y;}
 kasi(Math.min(m,70));}
function birak(e){if(e.pointerId===P.id)P.b=0;}
cv.addEventListener('pointerdown',bas);cv.addEventListener('pointermove',oyn);cv.addEventListener('pointerup',birak);cv.addEventListener('pointercancel',birak);
document.addEventListener('touchmove',function(e){if(e.target===cv)e.preventDefault();},{passive:false});

/* ---- adım ---- */
function adim(dt){T+=dt;var k=Math.min(1,dt*7);
 P.hiz=kar(P.hiz,Math.min(1.4,P.say/dt/900),Math.min(1,dt*12));P.say=0;var kasiyor=P.b&&P.hiz>.05?1:0;
 SES.hisir(P.b&&S.ekran==='oyna'?P.hiz:0,KAY.arac==='tuy'?4200:KAY.arac==='tahta'||KAY.arac==='robot'?1300:KAY.arac==='dino'?900:2200);
 if(P.b){P.elx=P.x;P.ely=P.y;}else if(taban){P.elx=kar(P.elx,taban.x+Math.min(W*.2,olc*230),dt*2.2);P.ely=kar(P.ely,taban.y-olc*40,dt*2.2);}
 G.sal=Math.max(0,G.sal-dt*1.1);G.bas=kar(G.bas,G.basH,k*.6);G.cok=kar(G.cok,G.cokH,k*.35);if(!P.b){G.basH=0;if(!S.sonra)G.cokH=0;}
 G.egX=kar(G.egX,P.b&&taban?kl((P.x-taban.x)/W,-.4,.4)*P.hiz*.05:0,k*.5);
 if(BAL.t>0)BAL.t-=dt;if(BAL.t<=0&&SIRA&&!S.sonra){var q=SIRA;SIRA=null;if(T-q.b<4&&q.no===S.no&&q.faz===S.faz)yazi.apply(null,q.a);}if(IF.t>0){IF.t-=dt;if(IF.t<=0)IF.f='not';}
 IZ.forEach(function(q){q.t-=dt;});while(IZ.length&&IZ[0].t<=0)IZ.shift();
 if(S.ekran!=='oyna'&&!S.cin)return;
 if(kasiyor&&S.ekran==='oyna'&&T-(S.sonY||0)>.75){S.sonY=T;YAZ.push({y:rnd(KAY.arac==='tuy'?['fıtı fıtı','pıt pıt']:['hırt','hırç hırç','kırt kırt']),x:P.x+(Math.random()<.5?-1:1)*62,k:P.y-34,t:0});}
 YAZ.forEach(function(y){y.t+=dt;y.k-=dt*26;});YAZ=YAZ.filter(function(y){return y.t<1.1;});
 if(S.cin){var n=S.cin;n.t+=dt;if(!n.yer){n.x+=n.vx*dt;n.y+=n.vy*dt;n.vy+=H*1.5*dt;if(n.y>taban.y-24&&n.vy>0){n.yer=1;n.y=taban.y-24;}}else if(n.t>1.9)n.x+=W*.2*dt;}
 if(S.sonra){S.sonra.t-=dt;if(S.sonra.t<=0){var f=S.sonra.f;S.sonra=null;f();dugmeler();}return;}
 if(S.faz===2&&S.anlat)anlatAdim(dt);if(S.faz===2)S.yanT=(S.yanT||0)+dt;
 if(S.faz===3&&S.bump){var b=S.bump,v=S.hizli*(1-.35*S.dolu/1400),K=KISI[S.kim];if(P.b){var q=yerel(P.x,P.y),d=Math.hypot(b.x-q[0],b.y-q[1]);if(d<150)b.a+=Math.atan2(Math.sin(Math.atan2(b.y-q[1],b.x-q[0])-b.a),Math.cos(Math.atan2(b.y-q[1],b.x-q[0])-b.a))*dt*2.2;}
  b.a+=Math.sin(T*1.3)*dt*1.2;b.x+=Math.cos(b.a)*v*dt;b.y+=Math.sin(b.a)*v*dt;if(!b.y||b.y>-10)b.y=-K.h*.5;var uv=sirtUV(S.kim,b.x,b.y);if(Math.abs(uv[0])>.74||uv[1]<.1||uv[1]>.88){var o=sirtXY(S.kim,0,.5),h=Math.atan2(o[1]-b.y,o[0]-b.x);b.a=h+Math.sin(T)*.5;b.x+=Math.cos(h)*2;b.y+=Math.sin(h)*2;}
  if(T-(S.sonS||0)>4){S.sonS=T;yazi('Tişörtümün altında geziyor!',1700,1,'sas');}}
}

/* ---- çizim ---- */
function ciz(){
 c.setTransform(1,0,0,1,0,0);c.drawImage(oda,0,0);c.setTransform(DP,0,0,DP,0,0);aynaCiz();
 var K=KISI[S.kim],k=olc*K.z,sal=Math.sin(T*9)*G.sal*.028,ne=Math.sin(T*1.7)*.004;
 c.save();c.translate(taban.x,taban.y);c.rotate(sal+G.egX);c.scale(k*(1+G.cok*.035),k*(1-G.cok*.05+ne));
 bas_(c,kat.g);
 var q=yerel(P.elx,P.ely);
 /* kumaş parmakla birlikte çekilir */
 if(P.b&&neresi(q[0],q[1])==='sirt'){var cx=Math.sin(T*24)*6*Math.min(1,P.hiz),cy=Math.cos(T*19)*5*Math.min(1,P.hiz)-3;for(var i=0;i<7;i++){var t=(i+1)/7;c.save();c.beginPath();c.arc(q[0],q[1],92*(1-t*.86),0,TAU);c.clip();bas_(c,kat.g,cx*t,cy*t);c.restore();}
  c.strokeStyle='rgba(20,10,6,.2)';c.lineWidth=3;c.lineCap='round';c.beginPath();for(i=0;i<5;i++){var a=i/5*TAU+.4;c.moveTo(q[0]+Math.cos(a)*44,q[1]+Math.sin(a)*40);c.quadraticCurveTo(q[0]+Math.cos(a+.2)*62,q[1]+Math.sin(a+.2)*56,q[0]+Math.cos(a+.1)*86,q[1]+Math.sin(a+.1)*78);}c.stroke();}
 if((S.faz===2||S.faz==='harita')&&S.ekran==='oyna')bolgeCiz();
 if(S.bump){var b=S.bump,w=1+Math.sin(T*6)*.05;leke(c,b.x+9,b.y+15,54,40,'#120a06',.6);c.fillStyle=dag(c,b.x-34,b.y-34,b.x+34,b.y+34,[K.ust[0],K.ust[1],K.ust[2]]);c.beginPath();c.ellipse(b.x,b.y,40*w,33/w,b.a*.2,0,TAU);c.fill();leke(c,b.x-11,b.y-12,24,17,'#ffffff',.42);c.strokeStyle='rgba(20,10,6,.3)';c.lineWidth=3;c.beginPath();for(i=-1;i<2;i++){c.moveTo(b.x-Math.cos(b.a)*46+Math.sin(b.a)*i*16,b.y-Math.sin(b.a)*46-Math.cos(b.a)*i*16);c.lineTo(b.x-Math.cos(b.a)*72+Math.sin(b.a)*i*22,b.y-Math.sin(b.a)*72-Math.cos(b.a)*i*22);}c.stroke();}
 if(S.faz==='sakla'&&S.hedef&&S.ekran==='oyna'){var p=sirtXY(S.kim,S.hedef.u,S.hedef.v);cinCiz(c,p[0],p[1],30,T);}
 c.save();c.translate(0,-K.h+4+G.cok*12);c.rotate(G.bas+G.cok*.13-sal*1.8+Math.sin(T*7)*(IF.f==='hayir'?.05:0));bas_(c,kat.b);c.restore();
 c.restore();
 /* kaşıma izleri */
 c.lineCap='round';IZ.forEach(function(z){var dx=z.x2-z.x,dy=z.y2-z.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;c.strokeStyle='rgba(255,244,220,'+(z.t*.42)+')';c.lineWidth=2.5;c.beginPath();for(var i=-1;i<2;i++){c.moveTo(z.x+nx*i*11,z.y+ny*i*11);c.lineTo(z.x2+nx*i*11,z.y2+ny*i*11);}c.stroke();});
 if(S.ekran==='oyna'&&S.faz!=='sakla'&&S.faz!=='harita'&&!(S.cin)){c.save();c.translate(P.elx,P.ely);c.rotate(kl((P.elx-taban.x)/W,-.4,.4)*-.5);c.scale(olc*1.08,olc*1.08);aracCiz(c,KAY.arac,S.el,T,P.b?Math.min(1,P.hiz*1.4):0);c.restore();}
 YAZ.forEach(function(y){c.save();c.globalAlpha=kl(Math.min(y.t*5,(1.1-y.t)*3),0,1);c.translate(y.x,y.k);c.rotate(-.12);c.font='900 '+Math.round(20+olc*10)+'px "Trebuchet MS",sans-serif';c.textAlign='center';c.lineWidth=6;c.lineJoin='round';c.strokeStyle='#2c211b';c.strokeText(y.y,0,0);c.fillStyle='#ffdf9c';c.fillText(y.y,0,0);c.restore();});
 if(S.cin)cinCiz(c,S.cin.x,S.cin.y,28*Math.max(.7,olc*1.3),T,S.cin.yer&&S.cin.t>1.9?'kos':'');
 if(S.ekran==='oyna')mutluCiz();
 balonCiz();
}
function bolgeCiz(){var i,j,n=S.faz==='harita'?S.yeni.length:S.bol,Y=[],R=46;for(i=1;i<=n;i++){var e=yerB(i);Y[i]=sirtXY(S.kim,e[0],e[1]);for(j=1;j<i;j++)R=Math.min(R,Math.hypot(Y[i][0]-Y[j][0],Y[i][1]-Y[j][1])/2-1);}
 for(i=1;i<=n;i++){var p=Y[i],y=S.yanB===i,b=!S.anlat&&S.dizi&&S.dizi.slice(0,S.sira).indexOf(i)>=0,r=R+(y?Math.sin(Math.min(1,S.yanT/1.1)*Math.PI)*8:0)+(S.faz==='harita'&&i===n?Math.max(0,1-(T-(S.yapT||0))*2.5)*14:0);
 c.fillStyle=b?'rgba(74,128,88,.92)':y?'#f0b95a':'rgba(251,243,228,.86)';c.beginPath();c.arc(p[0],p[1],r,0,TAU);c.fill();c.strokeStyle='#2c211b';c.lineWidth=3;c.setLineDash([10,7]);c.beginPath();c.arc(p[0],p[1],r-7,0,TAU);c.stroke();c.setLineDash([]);c.fillStyle=b?'#fbf3e4':'#2c211b';c.font='900 '+Math.round(R*1.08)+'px "Trebuchet MS",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(i,p[0],p[1]+3);c.textBaseline='alphabetic';}}
function aynaCiz(){var a=ay,im=RES[S.kim];c.save();yr(c,a.x-a.w/2,a.y-a.h/2,a.w,a.h,a.w*.16);c.clip();c.fillStyle='#f5eee0';c.fillRect(a.x-a.w/2,a.y-a.h/2,a.w,a.h);
 if(im){var Y=KISI[S.kim].yuz,s=S.kim==='cocuk'?a.w/345:a.w/400,f=IF.f,sall=f==='hayir'?Math.sin(T*7)*.05:f==='gul'?Math.sin(T*8)*.03:0;c.translate(a.x,a.y+a.h/2+(G.cok*8));c.rotate(sall+G.bas*.8+(f==='eri'?.1:0));c.scale(s,s);c.translate(-Y.w/2,-Y.h+(S.kim==='cocuk'?64:0)+2);yuzCiz(c,S.kim,im,f,T);}
 c.restore();c.save();yr(c,a.x-a.w/2,a.y-a.h/2,a.w,a.h,a.w*.16);c.clip();c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.moveTo(a.x-a.w*.5,a.y-a.h*.1);c.lineTo(a.x-a.w*.12,a.y-a.h*.5);c.lineTo(a.x+a.w*.02,a.y-a.h*.5);c.lineTo(a.x-a.w*.5,a.y+a.h*.06);c.fill();c.restore();}
function mutluCiz(){/* aynanın yanında dolan mutluluk çubuğu */
 var g=S.faz===1||S.faz==='ara'?S.dolu/620:S.faz===3?S.dolu/(900+Math.min(5,S.lv)*180):S.faz===2&&S.dizi?S.sira/S.dizi.length:0;if(S.sonra)g=1;if(S.faz==='sakla'||S.faz==='harita')return;S.gd=kar(S.gd||0,kl(g,0,1),.12);
 var x=ay.x-ay.w/2-ay.w*.055-26,h=ay.h*.94,y=ay.y-h/2;c.fillStyle='#2c211b';yr(c,x-9,y,18,h,9);c.fill();var d=(h-6)*S.gd;if(d>8){c.fillStyle='#e58a3c';yr(c,x-6,y+h-3-d,12,d,6);c.fill();}c.fillStyle='#e58a3c';c.strokeStyle='#2c211b';c.lineWidth=3;c.beginPath();c.moveTo(x,y+h+18);c.bezierCurveTo(x-24,y+h+2,x-13,y+h-15,x,y+h-3);c.bezierCurveTo(x+13,y+h-15,x+24,y+h+2,x,y+h+18);c.fill();c.stroke();}
function balonCiz(){if(BAL.t<=0||S.ekran==='menu'||S.ekran==='ver'||S.ekran==='bitis')return;var a=ay,dik=a.dik,px=Math.round(kl(dik?W*.037:Math.min(W,H*1.5)*.027,16,32)),gen=dik?a.x-a.w/2-46-(W<600?98:104):Math.min(a.w*1.24,W*.3),L=[],s='',i;c.font='800 '+px+'px "Trebuchet MS",system-ui,sans-serif';
 BAL.y.split(' ').forEach(function(k){var d=s?s+' '+k:k;if(c.measureText(d).width>gen-44&&s){L.push(s);s=k;}else s=d;});L.push(s);var w=0;L.forEach(function(q){w=Math.max(w,c.measureText(q).width);});w+=32;var h=L.length*px*1.22+24,x=dik?(W<600?98:104)+gen/2:Math.min(a.x,W-w/2-10),y=dik?a.y+a.h*.06:a.y+a.h/2+a.w*.07+30+h/2;
 c.save();c.globalAlpha=kl(Math.min((T-BAL.b)*7,BAL.t*5),0,1);c.fillStyle='#fbf3e4';c.strokeStyle='#2c211b';c.lineWidth=3.5;c.lineJoin='round';yr(c,x-w/2,y-h/2,w,h,18);c.stroke();c.fill();
 c.beginPath();if(dik){c.moveTo(x+w/2-2,y-10);c.lineTo(x+w/2+14,y-14);c.lineTo(x+w/2-2,y+12);}else{c.moveTo(x-14,y-h/2+2);c.lineTo(x+2,y-h/2-24);c.lineTo(x+16,y-h/2+2);}c.stroke();c.fill();c.fillStyle='#2c211b';c.textAlign='center';L.forEach(function(q,i){c.fillText(q,x,y-h/2+12+px*(.95+i*1.22));});c.restore();}

/* ---- menü ---- */
function aracResmi(a,b){var k=document.createElement('canvas');k.width=k.height=b;var x=k.getContext('2d'),A=ARAC[a];x.translate(b*.5,b*.2);var o=b/(a==='el'?185:A.eldiven?210:260);x.scale(o,o);x.rotate(a==='el'||A.eldiven?0:-.35);if(!A.ciz)elCiz(x,'baba',0,0);else A.ciz(x,0,0);return k;}
function aracKur(){var d=$('arac'),L=ARAC_SIRA.filter(function(a){return ARAC[a].g<=KAY.n;});d.innerHTML='';d.hidden=L.length<2||S.ekran!=='oyna';L.forEach(function(a){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',ARAC[a].ad);b.className=a===KAY.arac?'s':'';b.appendChild(aracResmi(a,152));b.onclick=function(){KAY.arac=a;kaydet();SES.ac();SES.tik();for(var i=0;i<d.children.length;i++)d.children[i].className='';b.className='s';};d.appendChild(b);});}
var CIFT=[['cocuk','baba','Tofita-san’ın sırtı','Baba kaşıyor'],['baba','cocuk','Baba’nın sırtı','Tofita-san kaşıyor'],['cocuk','anne','Tofita-san’ın sırtı','Anne kaşıyor'],['anne','cocuk','Anne’nin sırtı','Tofita-san kaşıyor']];
function menuCiz(){var d=$('secim');d.innerHTML='';CIFT.forEach(function(q){var b=document.createElement('button'),k=document.createElement('canvas'),s=document.createElement('span'),x=k.getContext('2d'),K=KISI[q[0]];b.type='button';k.width=k.height=176;x.fillStyle='#6f8f86';x.fillRect(0,0,176,176);var o=.235*K.z*(q[0]==='cocuk'?1.12:1);x.save();x.translate(88,172);x.scale(o,o);govdeCiz(x,q[0]);x.translate(0,-K.h+4);basCiz(x,q[0]);x.restore();x.save();x.translate(118,112);x.scale(.36,.36);elCiz(x,q[1],0,0);x.restore();s.textContent=q[2];var m=document.createElement('small');m.textContent=q[3];s.appendChild(m);b.appendChild(k);b.appendChild(s);b.onclick=function(){SES.ac();basla(q[0],q[1]);};d.appendChild(b);});}
document.querySelectorAll('[data-iki]').forEach(function(b){b.onclick=function(){SES.ac();basla('cocuk',b.getAttribute('data-iki'),1);};});
function menu(){S={ekran:'menu',kim:'cocuk',el:'baba',no:++no};BAL.t=0;IF={f:'not',t:0};G.cokH=G.basH=0;IZ=[];YAZ=[];P.b=0;$('gorev').hidden=$('dizi').hidden=$('arac').hidden=$('bit').hidden=$('ver').hidden=true;$('bas').hidden=false;$('hardeg').hidden=!KAY.h.length;kur();}
$('menuye').onclick=menu;$('tekrar').onclick=function(){if(S.faz===2&&!S.anlat&&!S.sonra){S.sira=0;S.bitenB=0;S.dolu=0;diziSoyle();}};
function sesYaz(){$('ses').textContent=SES.acik()?'Ses açık':'Ses kapalı';}$('ses').onclick=function(){SES.ac();SES.degis();sesYaz();};sesYaz();
window.MOLA={oyunda:function(){return S.ekran==='oyna';},dur:function(){dur=true;P.b=0;SES.hisir(0,2000);},devam:function(){dur=false;son=0;},ana:function(){dur=false;son=0;menu();},not:function(){return 'Kaşıntı seni bekler.';},
 durum:function(){return{d:S.ekran==='menu'?null:S.no,b:S.iki?'sakla':String(S.faz||''),bit:S.ekran==='bitis',kz:KAY.n,hc:0};}};
var son=0;function dongu(t){if(!window.__elle){if(!dur){var dt=son?Math.min(.05,(t-son)/1000):.016;son=t;if(dt>0)adim(dt);ciz();}requestAnimationFrame(dongu);}}
addEventListener('resize',function(){boyut();if(!P.b)elDinlen();});
$('hardeg').hidden=!KAY.h.length;boyut();menuCiz();elDinlen();requestAnimationFrame(dongu);
window.__kasi={S:function(){return S;},P:P,K:KAY,adim:adim,ciz:ciz,nokta:function(u,v){var q=sirtXY(S.kim,u,v);return ekranda(q[0],q[1]);},yer:function(x,y){return ekranda(x,y);},bal:function(){return BAL;},basla:basla,yuz:yuz,yazi:yazi};
})();
