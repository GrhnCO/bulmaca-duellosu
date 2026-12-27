/* Baba da bütün oyunları oynasın, kayıtları çocuğunkine karışmasın (28.12).
   Oyunlar eskiden beri tek kayıt tutar; o kayıt Tofita-san'ındır ve hiç değişmedi. Ana ekranda Baba seçiliyken aynı kayıtların başına
   'baba_' gelir: oyun kodu hiçbir şey bilmez, yalnız başka yere yazar.
   Her oyun sayfasında yedek.js'den hemen sonra, bekleterek yüklenir. Ana sayfada data-ana ile yüklenir, orada hiçbir kaydı yönlendirmez.
   Ortak kalanlar: bd_ ve bdc_ ile başlayanlar (şifre, sakin ekran, süre listesi...). bd_maden* oyun kaydıdır, ayrılır.
   Kim oynuyor bilgisi yalnız bu sekmede durur (sessionStorage). Yarım saat kullanılmamış sayfa yeniden açılırsa ana ekrana döner, kim oynuyor diye yeniden seçilir. */
(function(){
'use strict';
var IZ='bd_oynayan',ONEK='baba_',ESKI=30*60000,ANA=!!(document.currentScript&&document.currentScript.hasAttribute('data-ana'));
function oku(){try{return JSON.parse(sessionStorage.getItem(IZ)||'null');}catch(e){return null;}}
function kim(){var z=oku();return z&&z.w==='baba'&&Date.now()-z.t<ESKI?'baba':'';}
function sec(w){try{if(w==='baba')sessionStorage.setItem(IZ,JSON.stringify({w:w,t:Date.now()}));else sessionStorage.removeItem(IZ);}catch(e){}}
function ayri(k){k=String(k);return k.indexOf('bd_maden')===0||!/^(bd_|bdc_|baba_)/.test(k);}
/* Baba ilk kez oynarken bu cihazdaki oyunların bir KOPYASIYLA başlar: açılmış bölümler ve araçlar onda da açık olur. Asıl kayıtlar yalnız okunur. */
function kur(){var L=localStorage,y=[],i,k;try{if(L.getItem(ONEK+'kuruldu'))return false;
  var A=[];for(i=0;i<L.length;i++){k=L.key(i);if(/^(ay|dt|dt3d|kasi|kosu|sy|tk|renk|bd_maden)/.test(k))A.push(k);}
  A.forEach(function(k){if(L.getItem(ONEK+k)===null){y.push(ONEK+k);L.setItem(ONEK+k,L.getItem(k));}});L.setItem(ONEK+'kuruldu',String(Date.now()));return true;}
 catch(e){y.forEach(function(k){try{L.removeItem(k);}catch(e2){}});return false;}}
window.OYUNCU={kim:kim,sec:sec,kur:kur,ONEK:ONEK,simdi:''};
if(ANA)return;
var z=oku();if(z&&z.w==='baba'&&!kim()){sec('');location.replace('../');return;}
if(kim()!=='baba')return pencere('');
window.OYUNCU.simdi='baba';
var S=Storage.prototype,D=localStorage;
['getItem','setItem','removeItem'].forEach(function(f){var a=S[f];S[f]=function(k){if(this!==D||!ayri(k))return a.apply(this,arguments);var x=[].slice.call(arguments);x[0]=ONEK+k;return a.apply(this,x);};});
var st=document.createElement('style');st.textContent='#cikB:before{content:"👨 Baba oynuyor";position:absolute;left:50%;transform:translateX(-50%);bottom:100%;margin-bottom:5px;white-space:nowrap;font:800 15px/1.2 system-ui,-apple-system,sans-serif;color:#fff;background:#2E7D32;border-radius:10px;padding:3px 10px;pointer-events:none}#cikP h2:after{content:" · 👨 Baba"}';
document.head.appendChild(st);
setInterval(function(){if(!document.hidden&&(oku()||{}).w==='baba')sec('baba');},30000);
pencere('baba');
/* "geri" ile eski hâliyle gelen sayfa başka oyuncununsa baştan açılır */
function pencere(w){window.addEventListener('pageshow',function(e){if(e.persisted&&kim()!==w)location.reload();});}
})();
