/* Koşu oyununun bölümleri: seçme ekranı, bitirme kaydı, yarım kalan koşular ve mola menüsü.
   Yeni bölüm kendi dosyasında yazılır, index.html'de oyun.js'ten sonra eklenir ve bir kez şunu çağırır:
   bolumEkle({
     id:'park',               // kayıtlarda kullanılır, sonradan değişmez
     ad:'Evden parka', alt:'Tek satır anlatım',
     resim:function(c,w,h){}, // kartın resmi (kodla çizilir)
     basla:function(n){},     // baştan başlat; n: bu açılışta kaçıncı kez
     bosalt:function(){},     // seçme ekranına dönünce sahneyi başa al
     adim:function(dt){}, sahne:function(){},
     dokun:function(e){},     // tuvale dokunma (yoksa boş geçilir)
     yarim:function(){},      // yarım koşuda saklanacak bilgi (düz nesne) ya da null
     surdur:function(o){}     // o bilgiyle kaldığı yerden sürdür
   });
   Bölüm bitince bolumBitti('kapanış yazısı') çağırır. Bütün bölümler baştan açıktır; kilit ve ceza yok. */
'use strict';
var BOLUMLER=[],BOLUM=null;
var bolumEkle,bolumBitti,bolumSec,bolumYarim,bolumListe,bolumCiz;
(function(){
if(typeof document==='undefined')return;
var BITEN='kosu_bolum';
function el(i){return document.getElementById(i);}
/* ilk bölümün yarım kaydı eski adında kalır: önceki sürümde yarım bırakan da kaldığı yerden sürer */
function yarimAd(b){return b.id==='park'?'kosu_yarim':'kosu_yarim_'+b.id;}
function oku(ad){try{var o=JSON.parse(localStorage.getItem(ad)||'null');return o&&typeof o==='object'?o:null;}catch(e){return null;}}
function yaz(ad,o){try{if(o)localStorage.setItem(ad,JSON.stringify(o));else localStorage.removeItem(ad);}catch(e){}}
function oyunda(){return el('bas').hidden&&el('bit').hidden;}

bolumEkle=function(b){b.n=0;b.biter=false;BOLUMLER.push(b);if(!BOLUM)BOLUM=b;bolumListe();};
bolumSec=function(b,o){BOLUM=b;b.n++;b.biter=false;el('bas').hidden=true;el('bit').hidden=true;if(o)b.surdur(o);else b.basla(b.n);};
bolumYarim=function(){var b=BOLUM;if(!b||b.biter||!oyunda())return null;var o=b.yarim();if(o)yaz(yarimAd(b),o);return o;};
bolumBitti=function(m){var b=BOLUM,k=oku(BITEN)||{};b.biter=true;k[b.id]=(k[b.id]||0)+1;yaz(BITEN,k);yaz(yarimAd(b),null);
 el('bityaz').innerHTML=m;var s=BOLUMLER[BOLUMLER.indexOf(b)+1];el('sonraki').hidden=!s;if(s){el('sonraki').textContent='Sıradaki: '+s.ad;el('sonraki').onclick=function(){bolumSec(s);};}
 el('yine').className=s?'ikinci':'';el('bit').hidden=false;};
function secim(){bolumYarim();el('bit').hidden=true;el('bas').hidden=false;BOLUM.bosalt();bolumListe();}
bolumListe=function(){var l=el('liste'),k=oku(BITEN)||{};l.textContent='';
 function ek(kap,ad,sinif,yazi){var e=document.createElement(ad);if(sinif)e.className=sinif;if(yazi)e.textContent=yazi;kap.appendChild(e);return e;}
 BOLUMLER.forEach(function(b,i){var no=i?i+1:'',y=oku(yarimAd(b)),d=ek(l,'div','bol'),t=ek(d,'canvas'),s=ek(d,'div','yan'),p;t.width=300;t.height=200;t.setAttribute('aria-hidden','true');b.tuval=t;
  ek(s,'h2','',(i+1)+'. '+b.ad);ek(s,'p','',y?'Koşun yarım kaldı, seni bekliyor.':b.alt);if(k[b.id])ek(s,'span','bitti','Bitirdin');
  p=ek(s,'div','dug');if(y){var u=ek(p,'button','','Kaldığın yerden koş');u.id='surer'+no;u.onclick=function(){bolumSec(b,y);};}
  var a=ek(p,'button',y?'ikinci':'',y?'Baştan başla':no===1?'Koşmaya başla':'Başla');a.id='basla'+no;a.onclick=function(){bolumSec(b);};});
 bolumCiz();};
bolumCiz=function(){BOLUMLER.forEach(function(b){if(!b.tuval||!b.hazir)return;var c=b.tuval.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,300,200);c.save();b.resim(c,300,200);c.restore();});};
el('yine').onclick=function(){bolumSec(BOLUM);};el('bolumlere').onclick=secim;
addEventListener('pagehide',bolumYarim);
/* Mola menüsü ortak dosyada (../ortak/cikis.js). Çıkınca koşu yarım kalmaz. */
window.MOLA={oyunda:oyunda,not:'Çıkarsan koşu burada bekler, sonra kaldığın yerden sürer.',dur:function(){if(BOLUM.dur)BOLUM.dur();bolumYarim();},
 ek:[{ad:'↺ Baştan başla',yap:function(){bolumSec(BOLUM);}},{ad:'Bölümler',yap:secim}]};
})();
