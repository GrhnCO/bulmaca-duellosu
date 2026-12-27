/* Bütün ek oyunların ortak çıkış ve mola düğmesi.
   1) "🎮 Oyunlar" ve "🧩 Bulmaca": oyunun menülerinde, sayfanın EN ALTINDA, ortada, büyük, yan yana.
      (24.12: üstteki düğmeye basarken Safari'nin sekmelerine dokunuluyordu.)
      CIKIS_SOR ile oyun önce sorabilir (true dönerse hemen çıkılmaz), CIKIS_GIZLE ile düğmeyi saklar.
   2) "⏸ Dur": oyun sürerken solda, hep aynı yerde. Basınca oyun da ses de durur, menü açılır:
      Oyuna devam et / Bu oyunun ana sayfası / Oyunlar sayfası / Bulmaca sayfası. (25.12)
      Oyun yalnız şunu tanımlar (bu dosyadan önce ya da sonra, fark etmez):
      window.MOLA={
        oyunda:function(){},   // oyun sürüyor mu? true iken ⏸ görünür, alttaki düğme saklanır
        dur:function(){},      // oyunu durdur, kazanılanı kaydet
        devam:function(){},    // kaldığı yerden sürdür
        ana:function(){},      // oyunun kendi ana sayfasını aç (yazılmazsa sayfa baştan açılır; dur() zaten kaydetmiştir)
        not:'...',             // isteğe bağlı: menüde tek satır (metin ya da metin veren fonksiyon)
        ek:[{ad:'↺ Baştan başla',yap:function(){}}] // isteğe bağlı: oyuna özel küçük düğmeler
      };
      Sesler (Web Audio, ses dosyaları, okuma) ve sayfa animasyonları burada durur, oyun ayrıca uğraşmaz.
      Sayfa arkaya düşünce menü kendiliğinden açılır. Oyun kendi durdurma düğmesini CIKIS.mola'ya bağlayabilir.
      Zamanlayıcı kullanan oyunlar CIKIS.saat'i kullanır: menü açıkken süre de durur. */
(function(){
if(typeof document==='undefined')return;
/* sure.js: süre ve oynayış kaydı, yalnız test adresinde kaydeder; ana adreste yalnız oyunun durumunu okumak için yüklenir.
   vakit.js: süre hatırlatıcısı, yalnız ebeveynin vakit/ sayfasında açtığı cihazda görünür. İkisi de oyunu bekletmez. */
try{var kok=document.currentScript.src.replace(/[^\/]*$/,'');if(!/\/t-132519\//.test(kok))window.SURE_ELLE=1;
 ['sure.js?v=2','vakit.js?v=1'].forEach(function(d){var s=document.createElement('script');s.src=kok+d;s.async=true;document.head.appendChild(s);});}catch(e){}
var ALT='calc(14px + env(safe-area-inset-bottom))',YAZI='system-ui,-apple-system,"Segoe UI",sans-serif';
var st=document.createElement('style');
st.textContent='#cikB{position:fixed;left:50%;transform:translateX(-50%);bottom:'+ALT+';top:auto;z-index:30;display:flex;gap:12px;margin:0;max-width:calc(100vw - 20px)}'+
'#cikB button{flex:0 1 auto;width:auto;margin:0;min-height:60px;white-space:nowrap;font:800 22px/1.1 '+YAZI+';padding:14px 26px;border:3px solid #fff;border-radius:20px;background:#1E5AA8;color:#fff;box-shadow:0 4px 12px rgba(20,30,60,.35);cursor:pointer;touch-action:manipulation}#cikB button+button{background:#B4540A}'+
'#cikB button:active{transform:translateY(2px)}@media(max-width:420px){#cikB button{font-size:19px;padding:14px 18px}}@media(max-height:480px){#cikB button{min-height:48px;padding:8px 22px;font-size:19px}}'+
'body.cikVar{padding-bottom:calc(100px + env(safe-area-inset-bottom))}body.cikVar .ekran{padding-bottom:calc(100px + env(safe-area-inset-bottom))}'+
'#molaB{position:fixed;left:calc(10px + env(safe-area-inset-left));top:calc(84px + env(safe-area-inset-top));z-index:15;margin:0;width:76px;height:76px;min-height:0;padding:0;border:3px solid #fff;border-radius:22px;background:#1E5AA8;color:#fff;box-shadow:0 4px 12px rgba(20,30,60,.35);font:800 17px/1 '+YAZI+';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none}'+
'#molaB i{display:block;width:26px;height:28px;box-sizing:border-box;border:solid #fff;border-width:0 9px}'+
'@media(max-height:420px){#molaB{top:calc(68px + env(safe-area-inset-top));width:64px;height:64px;font-size:15px}#molaB i{height:22px}}'+
'#molaB[hidden]{display:none}#molaB:active{transform:translateY(2px)}'+
'#cikP{position:fixed;inset:0;z-index:40;background:rgba(28,38,56,.94);display:flex;padding:16px;overflow:auto;-webkit-user-select:none;user-select:none;touch-action:manipulation}'+
'#cikP>div{margin:auto;background:#fff;color:#22324A;border-radius:24px;padding:20px;max-width:440px;width:100%;box-sizing:border-box;text-align:center;font:600 18px/1.4 '+YAZI+'}'+
'#cikP h2{margin:0 0 4px;font:800 30px/1.2 '+YAZI+';color:#22324A}#cikP p{margin:0;font:600 18px/1.4 '+YAZI+';color:#22324A}'+
'#cikP button{display:block;width:100%;min-height:64px;margin:12px 0 0;padding:14px;border:0;border-radius:18px;font:800 23px/1.2 '+YAZI+';color:#fff;background:#2E7D32;box-shadow:none;cursor:pointer}'+
'#cikP button.a{background:#5B3F9E}#cikP button.o{background:#1E5AA8}#cikP button.b{background:#B4540A}'+
'#cikP .k{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}#cikP .k:empty{display:none}#cikP .k button{flex:1 1 40%;width:auto;min-height:50px;margin:0;padding:10px;font-size:18px;background:#E4EAF2;color:#22324A}'+
'@media(max-height:480px){#cikP{padding:8px}#cikP>div{max-width:620px;padding:12px 16px}#cikP h2{font-size:22px}#cikP p{font-size:15px}#cikP .y{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}#cikP .y button{min-height:56px;margin:0;font-size:19px;padding:8px}#cikP .k{margin-top:8px}#cikP .k button{min-height:44px;font-size:16px}}';
document.head.appendChild(st);

/* ---- sayfadaki bütün sesleri tek yerden durdur, sürdür ---- */
var sesler=[],calan=[],medya=[],durSes=[],durMedya=[],konusma=false;
['AudioContext','webkitAudioContext'].forEach(function(ad){var A=window[ad];if(!A||A.__cik)return;
 var Y=function(o){var c=o?new A(o):new A();sesler.push(c);return c;};Y.prototype=A.prototype;Y.__cik=1;try{window[ad]=Y;}catch(e){}});
try{var cal=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(medya.indexOf(this)<0){medya=medya.filter(function(m){return !m.paused;});medya.push(this);}return cal.apply(this,arguments);};}catch(e){}
function sesDurdur(){
 durSes=sesler.filter(function(c){return c.state==='running';});durSes.forEach(function(c){try{c.suspend();}catch(e){}});
 durMedya=medya.filter(function(m){return !m.paused&&!m.ended;});durMedya.forEach(function(m){m.pause();});
 try{konusma=!!(window.speechSynthesis&&speechSynthesis.speaking);if(konusma)speechSynthesis.pause();}catch(e){}
}
function sesSur(){
 durSes.forEach(function(c){try{c.resume();}catch(e){}});
 durMedya.forEach(function(m){try{var p=m.play();if(p&&p.catch)p.catch(function(){});}catch(e){}});
 try{if(konusma)speechSynthesis.resume();}catch(e){}
 durSes=[];durMedya=[];konusma=false;
}
function animDurdur(){try{calan=document.getAnimations().filter(function(a){return a.playState==='running';});calan.forEach(function(a){a.pause();});}catch(e){calan=[];}}
function animSur(){calan.forEach(function(a){try{a.play();}catch(e){}});calan=[];}

/* ---- menü açıkken duran saat ---- */
var durma=0,durBas=0,isler={},isNo=0;
function simdi(){return (durBas||performance.now())-durma;}
function kur(i){i.t=window.setTimeout(function(){delete isler[i.no];i.f();},Math.max(0,i.son-simdi()));}
var saat={simdi:simdi,
 sonra:function(f,ms){var i={no:++isNo,f:f,son:simdi()+(ms||0)};isler[i.no]=i;if(!durBas)kur(i);return i.no;},
 iptal:function(no){var i=isler[no];if(i){window.clearTimeout(i.t);delete isler[no];}},
 kare:function(f){return window.requestAnimationFrame(function(){if(durBas)return saat.kare(f);f(simdi());});}};
function saatDurdur(){durBas=performance.now();for(var n in isler)window.clearTimeout(isler[n].t);}
function saatSur(){durma+=performance.now()-durBas;durBas=0;for(var n in isler)kur(isler[n]);}

/* ---- çıkış ---- */
function git(adres){location.href=adres;}
function cik(){git('../#oyunlar');}
function dugme(id){var b=document.createElement('button');b.id=id;b.type='button';dokun(b);return b;}
/* Bazı oyunlar sayfadaki dokunmayı iptal ediyor; o zaman iPad'de düğme çalışmaz. Bizimkiler onlara ulaşmasın. */
function dokun(e){['touchstart','touchmove','touchend','pointerdown'].forEach(function(t){e.addEventListener(t,function(o){o.stopPropagation();},{passive:true});});}
var b=document.createElement('div');b.id='cikB';
[['🎮 Oyunlar',cik],['🧩 Bulmaca',function(){git('../');}]].forEach(function(x){var d=dugme('');d.removeAttribute('id');d.textContent=x[0];d.onclick=function(){if(window.CIKIS_SOR&&window.CIKIS_SOR())return;x[1]();};b.appendChild(d);});
document.body.appendChild(b);document.body.classList.add('cikVar');
var m=dugme('molaB');m.setAttribute('aria-label','Oyunu durdur');m.innerHTML='<i></i>Dur';m.hidden=true;m.onclick=function(){mola();};document.body.appendChild(m);

function oyunda(){try{return !!(window.MOLA&&window.MOLA.oyunda());}catch(e){return false;}}
var elle=true;
function guncelle(){var o=oyunda(),g=!elle||o||(window.CIKIS_GIZLE&&window.CIKIS_GIZLE());b.style.display=g?'none':'';m.hidden=!o;document.body.classList.toggle('cikVar',!g);document.body.classList.toggle('molaVar',o);/* sayfa yazılarını düğmeden kaydırmak isteyen oyun için */}
setInterval(guncelle,250);

function acik(){return document.getElementById('cikP')||document.getElementById('vakP');}
/* oyunu, sesi, animasyonu ve saati durdurur; dönen fonksiyon hepsini çözer (true verilirse oyun da sürer). Zaten durmuşsa null. */
function dondur(){
 if(acik())return null;
 var M=window.MOLA||{},sur=oyunda();
 animDurdur();if(sur&&M.dur)M.dur();sesDurdur();saatDurdur();
 return function(oyunSursun){saatSur();sesSur();animSur();guncelle();if(oyunSursun){if(sur&&M.devam)M.devam();guncelle();}};
}
function mola(yazi){
 var M=window.MOLA||{},sur=oyunda(),coz=dondur();if(!coz)return;
 var d=document.createElement('div');d.id='cikP';dokun(d);
 d.innerHTML='<div role="dialog" aria-modal="true" aria-label="Oyun durdu"><h2>Oyun durdu</h2><p></p><div class="y"><button type="button" class="d">▶ Oyuna devam et</button><button type="button" class="a">🏁 Bu oyunun ana sayfası</button><button type="button" class="o">🎮 Oyunlar sayfası</button><button type="button" class="b">🧩 Bulmaca sayfası</button></div><div class="k"></div></div>';
 var n=typeof yazi==='string'?yazi:typeof M.not==='function'?M.not():M.not;d.querySelector('p').textContent=n||'';
 function kapat(o){d.remove();coz(o===true);}
 d.querySelector('.d').onclick=function(){kapat(true);};
 d.querySelector('.a').onclick=function(){if(sur&&M.ana){kapat();M.ana();guncelle();}else location.reload();};
 d.querySelector('.o').onclick=cik;
 d.querySelector('.b').onclick=function(){git('../');};
 if(sur)(M.ek||[]).forEach(function(e){var k=document.createElement('button');k.type='button';k.textContent=e.ad;k.onclick=function(){kapat();e.yap();guncelle();};d.querySelector('.k').appendChild(k);});
 document.body.appendChild(d);
}
document.addEventListener('visibilitychange',function(){if(document.hidden&&oyunda())mola();});
/* Safari'de "geri" ile dönülünce sayfa menü açık kalmış hâliyle gelebilir; menü durur, devam düğmesi çalışır. */
window.CIKIS={cik:cik,mola:mola,dondur:dondur,saat:saat,goster:function(v){elle=!!v;guncelle();},sor:mola};
guncelle();
})();
