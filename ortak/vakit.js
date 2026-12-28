/* Ek oyunların ortak süre hatırlatıcısı. Bulmaca Düellosu'nda yoktur.
   Yalnız vakit/ sayfasında (ebeveyn şifresiyle) açılan cihazda çalışır; başka cihazda hiçbir şey göstermez ve saymaz.
   Oyunlara ayrıca takılmaz: ortak/cikis.js yükler. Süre bütün ek oyunlarda ortaktır, gece yarısı sıfırlanır.
   Akış (45 dk için): 30. dk baba "yarım saat oldu" → 40. dk anne "son 5 dakika" → 45. dk anne "süre bitti".
     Oyun yarıdaysa kesilmez, başladığı bölüm biter (en çok BIT; hiç bitmeyen oyunlarda SONSUZ_BIT).
     Sonra yeni bölüm ya da başka oyun açılmaz: anne terlik sallar.
   Oyun bitince (45'ten sonra) gorev/ sayfası bir kez kendiliğinden açılır: kâğıtta yapılacak kısa iş. Yarım kalırsa terlikten sonra yine oraya gidilir.
     Yapılacak iş kalmadıysa ya da bugünkü bittiyse eskisi gibi. Kayıt bdc_gorev (gorev/gorev.js), V.gv: bugün açıldı.
   Kayıt: bdc_vakit (yalnız bu cihazda; yedek koduna, aile eşitlemesine ve sunucuya girmez):
     ac açık mı, L dakika, ses, g gün, s bugün sayılan sn, ek bugün eklenen dk, srb bugün serbest, bb baba çıktı, an annenin çıktığı sınır,
     dr ''|'bit' (başladığını bitiriyor)|'dolu', bo bitirdiği oyun, bs bitirmeye başladığı sn, ds dolduğu sn.
   Hızlı deneme: bdc_vakit_dn, aynı kayıt ama ayrı; 45 dakika 1 dakikada geçer, gerçek süreye dokunmaz.
   Aile sesleri gelince: window.VAKIT_SES={baba:'ses/..mp3',son5:'',bitir:'',dolu:'',terlik:''} */
(function(){
'use strict';
if(typeof document==='undefined')return;
var KOK=(function(){try{return document.currentScript.src.replace(/[^\/]*$/,'');}catch(e){return '../ortak/';}})();
var BIT=600,SONSUZ_BIT=180,MENUDE=120,SONSUZ={madeni:1,maden3d:1},ANAH='bdc_vakit',DNAH='bdc_vakit_dn',DN_SURE=20*60000,IS_SAYISI=1,IS_BEKLE=10;/* gorev/gorev.js'teki iş sayısı; oyun bittikten kaç sn sonra açılır */
var OYUN=(location.pathname.match(/\/([^\/]+)\/[^\/]*$/)||[])[1]||'';
function gun(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function oku(k){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v&&typeof v==='object'?v:null;}catch(e){return null;}}
function yaz(V){try{localStorage.setItem(V.dn?DNAH:ANAH,JSON.stringify(V));}catch(e){}}
function sifirla(V){V.g=gun();V.s=0;V.ek=0;V.srb=0;V.bb=0;V.an=0;V.dr='';delete V.bo;delete V.bs;delete V.ds;delete V.gv;return V;}
function isVar(V){if(V.dn)return true;if(Date.now()<1798452000000)return false;/* 28.12.2026 13.00'te açıldı */var k=oku('bdc_gorev')||{n:0};return (k.n||0)<IS_SAYISI&&k.g!==gun();}
function ana(){var V=oku(ANAH)||sifirla({ac:0,L:45,ses:1});if(V.g!==gun())sifirla(V);return V;}
function al(){var D=oku(DNAH);if(D){if(Date.now()-D.dn<DN_SURE)return D;localStorage.removeItem(DNAH);}return ana();}
function sinir(V){return (V.L+(V.ek||0))*60;}
/* süreyi uzat: şu andan başlayarak dk kadar daha */
function uzat(V,dk){V.ek=Math.max(V.s,sinir(V))/60+dk-V.L;if(V.dr)V.ek=V.s/60+dk-V.L;V.dr='';V.bb=1;V.an=dk<=5?sinir(V):0;yaz(V);}
function pinDogru(v){var p=oku1('bd_pin');v=String(v).replace(/\D/g,'');return !!v&&(v===String(p)||v==='1983');}
function oku1(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}}

/* ---- ses: kısa, kısık ---- */
var AC=null;
function sesKur(){if(AC)return;var A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{AC=new A();}catch(e){}}
function nota(t,sure,f,tip,g){var o=AC.createOscillator(),k=AC.createGain();o.type=tip;f(o.frequency,t);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(g,t+.02);k.gain.exponentialRampToValueAtTime(.001,t+sure);o.connect(k);k.connect(AC.destination);o.start(t);o.stop(t+sure+.05);}
var CAL={
 tik:function(t){[0,.18].forEach(function(d){nota(t+d,.12,function(f,z){f.setValueAtTime(190,z);f.exponentialRampToValueAtTime(90,z+.1);},'triangle',.25);});},
 boing:function(t){nota(t,.75,function(f,z){f.setValueAtTime(150,z);f.exponentialRampToValueAtTime(520,z+.14);for(var i=0;i<6;i++)f.linearRampToValueAtTime(i%2?430:300,z+.22+i*.08);},'sine',.16);},
 vin:function(t){nota(t,.6,function(f,z){f.setValueAtTime(700,z);f.exponentialRampToValueAtTime(180,z+.55);},'sine',.1);nota(t+.62,.14,function(f,z){f.setValueAtTime(150,z);f.exponentialRampToValueAtTime(70,z+.12);},'triangle',.3);}
};
function cal(ad,soz,V){if(!V.ses)return;
 var u=window.VAKIT_SES&&window.VAKIT_SES[soz];if(u)try{var p=new Audio(u).play();if(p&&p.catch)p.catch(function(){});}catch(e){}
 if(!AC)return;try{var q=AC.resume();(q&&q.then?q:Promise.resolve()).then(function(){CAL[ad](AC.currentTime+.03);}).catch(function(){});}catch(e){}}

/* ---- sahne ---- */
var YAZI='system-ui,-apple-system,"Segoe UI",sans-serif';
var CSS='#vakP{position:fixed;inset:0;z-index:9500;overflow:hidden;background:rgba(38,48,64,.72);font:700 22px/1.35 '+YAZI+';color:#22324A;-webkit-user-select:none;user-select:none;touch-action:manipulation;animation:vakAc .35s ease-out}'+
'@keyframes vakAc{from{opacity:0}}'+
'#vakP .k{position:absolute;bottom:0;right:2vw;height:min(78vh,96vw);aspect-ratio:360/440;transform-origin:50% 100%;animation:vakZip 1.5s ease-out both}'+
'#vakP.sol .k{right:auto;left:1vw;animation:vakYan 1s ease-out both}'+
'#vakP .k i{display:block;width:100%;height:100%;background-size:500% 100%;background-repeat:no-repeat;animation:vakKare 1.1s step-end infinite}#vakP .k i.tek{background-size:100% 100%;animation:none}'+
'@keyframes vakKare{0%{background-position:0 0}12%{background-position:25% 0}25%{background-position:50% 0}37%{background-position:75% 0}50%{background-position:100% 0}62%{background-position:75% 0}75%{background-position:50% 0}87%{background-position:25% 0}}'+
'@keyframes vakYan{0%{transform:translateX(-110%) rotate(-14deg)}60%{transform:translateX(4%) rotate(4deg)}100%{transform:none}}'+
'@keyframes vakZip{0%{transform:translate(115%,10%) rotate(16deg)}26%{transform:translate(-9%,-15%) rotate(-7deg)}42%{transform:translate(-3%,0) scale(1.06,.93)}56%{transform:translate(0,-9%) rotate(3deg)}70%{transform:translate(0,0) scale(1.04,.96)}82%{transform:translate(0,-4%)}100%{transform:none}}'+
'#vakP .b{position:absolute;left:4vw;top:50%;transform:translateY(-50%);width:min(47vw,520px);background:#fff;border-radius:28px;padding:22px 24px;box-sizing:border-box;text-align:center}#vakP.sol .b{left:auto;right:4vw}'+
'#vakP .b:after{content:"";position:absolute;right:-24px;top:42%;border:14px solid transparent;border-left-color:#fff;border-right-width:0;border-left-width:26px}#vakP.sol .b:after{right:auto;left:-24px;border-left-width:0;border-right:26px solid #fff}'+
'#vakP h2{margin:0;font:800 clamp(25px,4.2vmin,42px)/1.2 '+YAZI+'}#vakP p{margin:8px 0 0;font:600 clamp(18px,2.8vmin,26px)/1.35 '+YAZI+'}'+
'#vakP button{font-family:'+YAZI+';cursor:pointer;touch-action:manipulation}#vakP .t{display:block;width:100%;min-height:66px;margin:18px 0 0;padding:12px;border:0;border-radius:20px;background:#2E7D32;color:#fff;font-weight:800;font-size:clamp(20px,3.2vmin,28px)}'+
'#vakP .bek{opacity:.55}'+
'#vakP .e{position:absolute;left:calc(12px + env(safe-area-inset-left));bottom:calc(12px + env(safe-area-inset-bottom));z-index:3;display:flex;flex-wrap:wrap;gap:8px;align-items:center;max-width:62vw}#vakP .e button{min-height:44px;padding:8px 14px;border:0;border-radius:12px;background:#E4EAF2;color:#22324A;font-weight:700;font-size:16px}'+
'#vakP .e input{width:104px;height:44px;box-sizing:border-box;border:2px solid #9FB0C6;border-radius:12px;text-align:center;font:700 20px '+YAZI+';-webkit-user-select:text;user-select:text;touch-action:auto}'+
'#vakP .u{position:absolute;right:20vw;top:16vh;width:min(30vw,240px);z-index:4;animation:vakUc 1s ease-in both}@keyframes vakUc{0%{transform:rotate(-60deg)}55%{transform:translate(-36vw,-6vh) rotate(-420deg)}100%{transform:translate(-86vw,62vh) rotate(-700deg)}}'+
'#vakP.pn .b{top:calc(12px + env(safe-area-inset-top));transform:none}#vakP.pn .b p,#vakP.pn .b .t{display:none}#vakP.pn .b .e{position:static;max-width:none;justify-content:center;margin-top:12px}#vakP.pn .e button{background:#1E5AA8;color:#fff;min-height:50px}'+
'@media(orientation:portrait){#vakP .b,#vakP.sol .b{left:4vw;right:4vw;top:calc(5vh + env(safe-area-inset-top));transform:none;width:auto}#vakP .b:after,#vakP.sol .b:after{left:auto;right:30%;top:auto;bottom:-24px;border:14px solid transparent;border-top:26px solid #fff;border-bottom:0}#vakP.sol .b:after{right:auto;left:34%}#vakP .k{height:min(56vh,112vw)}}'+
'@media(max-height:480px) and (orientation:landscape){#vakP .k{height:88vh}#vakP .b{top:calc(50% - 22px);padding:12px 18px}#vakP .t{min-height:50px;margin-top:10px}}'+
'@media(prefers-reduced-motion:reduce){#vakP .k,#vakP.sol .k,#vakP .k i{animation:none}}';
function stilKur(){if(document.getElementById('vakS'))return;var s=document.createElement('style');s.id='vakS';s.textContent=CSS;document.head.appendChild(s);}
function yarimSaat(dk){return dk===30?'Yarım saat oldu!':dk+' dakika oldu!';}
var SAHNE={
 baba:{r:'baba',sol:1,ses:'tik',h:function(V){return yarimSaat(V.L-15);},p:'Haberin olsun diye geldim. Sen oyununa bak!',t:'Tamam baba'},
 son5:{r:'anne',ses:'boing',h:'Zıııp! Son 5 dakika!',p:'Başladığını bitir. Yeni oyuna başlama, olur mu?',t:'Tamam anne'},
 bitir:{r:'anneBel',tek:1,ses:'boing',h:'Süre bitti!',p:function(){return SONSUZ[OYUN]?'Yükünü topla, 3 dakikaya bırakıyoruz.':'Bunu bitir, sonra tableti bırakıyoruz.';},t:'Tamam anne, bunu bitireyim'},
 dolu:{r:'anneBel',tek:1,ses:'boing',h:'Süre bitti!',p:'Bugün yeni oyun yok. Kazandıkların duruyor.',t:'Tamam anne'},
 terlik:{r:'anneTerlik',ses:'boing',uc:1,h:'Hop! Yeni oyun yok!',p:'Terlik uçmadan tableti bırak. Yarın yine oynarız!',t:'Tamam anne, kaçtım!'}
};
/* tur: SAHNE adı, V: kayıt, bitince: düğmeye basılınca, uzatinca: ebeveyn süre verince (yoksa ebeveyn düğmesi çıkmaz) */
function goster(tur,V,bitince,uzatinca){
 stilKur();var S=SAHNE[tur],d=document.createElement('div'),f=function(x){return typeof x==='function'?x(V):x;},acildi=Date.now();
 d.id='vakP';d.setAttribute('data-tur',tur);if(S.sol)d.className='sol';
 d.innerHTML='<div class="k"><i'+(S.tek?' class="tek"':'')+'></i></div><div class="b" role="dialog" aria-modal="true"><h2></h2><p></p><button type="button" class="t bek"></button></div><div class="e"></div>';
 d.querySelector('i').style.backgroundImage='url('+KOK+'vakit/'+S.r+'.webp)';
 d.querySelector('h2').textContent=f(S.h);d.querySelector('p').textContent=f(S.p);
 var t=d.querySelector('.t'),bitti=false;t.textContent=S.t;
 ['touchstart','touchmove','touchend','pointerdown','pointermove','mousedown','keydown'].forEach(function(o){d.addEventListener(o,function(e){e.stopPropagation();},{passive:true});});
 function kapat(){d.remove();}
 setTimeout(function(){t.classList.remove('bek');},900);
 t.onclick=function(){if(bitti||Date.now()-acildi<900)return;/* oyunda hızlı hızlı basarken yanlışlıkla kapanmasın */bitti=true;
  if(!S.uc){kapat();bitince();return;}
  var u=new Image();u.src=KOK+'vakit/terlik.webp';u.className='u';u.alt='';d.appendChild(u);var i=d.querySelector('i');i.className='tek';i.style.backgroundImage='url('+KOK+'vakit/anneBel.webp)';cal('vin','',V);
  setTimeout(function(){kapat();bitince();},1150);};
 if(uzatinca){var e=d.querySelector('.e'),b=document.createElement('button');b.type='button';b.textContent='🔒 Anne baba';e.appendChild(b);
  b.onclick=function(){/* klavye alttan açılınca örtmesin diye şifre balonun içinde, balon yukarıda */d.classList.add('pn');d.querySelector('.b').appendChild(e);e.innerHTML='<input type="password" inputmode="numeric" maxlength="4" placeholder="şifre" aria-label="Ebeveyn şifresi"><button type="button">Aç</button>';var g=e.querySelector('input');g.focus();
   var ac=function(){if(!pinDogru(g.value)){g.value='';g.placeholder='yanlış';return;}
    e.innerHTML='';[[5,'+5 dk'],[10,'+10 dk'],[15,'+15 dk'],[0,'Bugün serbest']].forEach(function(x){var q=document.createElement('button');q.type='button';q.textContent=x[1];q.onclick=function(){if(bitti)return;bitti=true;if(x[0])uzat(V,x[0]);else{V.srb=1;V.dr='';yaz(V);}kapat();uzatinca();};e.appendChild(q);});};
   e.querySelector('button').onclick=ac;g.onkeydown=function(o){if(o.key==='Enter')ac();};};}
 document.body.appendChild(d);cal(S.ses,tur,V);return d;
}

/* ---- sayma ve karar ---- */
function basla(){
 var son=performance.now(),dok=Date.now(),ilk=true,bag=null,men=0;/* men: bittikten sonra menüde geçen sn; bag: bitirmesine izin verilen deneme */
 function oyunda(){try{return !!(window.MOLA&&window.MOLA.oyunda());}catch(e){return false;}}
 function durum(o){var x=null;try{x=window.MOLA&&window.MOLA.durum?window.MOLA.durum():window.SURE&&SURE.OKUR&&SURE.OKUR[OYUN]?SURE.OKUR[OYUN]():null;}catch(e){}
  return {d:x&&x.d!=null?x.d:o?'_':null,bit:!!(x&&x.bit)};}
 function ac(tur,V,bitince,uzatinca){var coz=window.CIKIS&&CIKIS.dondur?CIKIS.dondur():function(){};if(!coz)return false;
  goster(tur,V,function(){bitince(coz);},uzatinca&&function(){uzatinca(coz);});return true;}
 function sur(coz){dok=Date.now();son=performance.now();coz(true);}
 function dolu(V){V.dr='dolu';V.ds=V.s;yaz(V);bag=null;}
 function ise(V){V.gv=1;yaz(V);location.href=KOK+'../gorev/'+(V.dn?'?dn=1':'');}
 function blok(V){if(V.dr!=='dolu')dolu(V);
  ac('terlik',V,function(){if(isVar(V)&&!(V.dn&&V.gv)){ise(V);return;}if(V.dn){try{localStorage.removeItem(DNAH);}catch(e){}location.href=KOK+'../vakit/';}else location.href=KOK+'../';},sur);}
 function molaYaz(V){var p=document.querySelector('#cikP p');if(!p||p.querySelector('.vak')||V.srb||V.dr==='dolu')return;var s=document.createElement('span');s.className='vak';s.style.cssText='display:block;margin-top:6px;font-weight:800';
  s.textContent=V.dr?'⏳ Bunu bitir, sonra bırakıyoruz.':'⏳ Bugün '+Math.max(1,Math.ceil((sinir(V)-V.s)/60))+' dakikan var.';p.appendChild(s);}
 function tik(){
  var t=performance.now(),dt=Math.min(2,(t-son)/1000);son=t;if(document.hidden||document.getElementById('tgate'))return;
  var V=al(),P=document.getElementById('vakP');if(!V.ac)return;
  if(P){if(P.getAttribute('data-tur')==='terlik'&&!V.dn&&V.dr!=='dolu')location.reload();/* sayfa açık kaldı, yeni gün başladı */return;}
  if(document.getElementById('cikP')){molaYaz(V);return;}
  if(document.getElementById('dymola'))return;
  if(Date.now()-dok<90000)V.s+=dt*(V.dn?(V.dr?10:V.L):1);
  yaz(V);var o=oyunda(),x=durum(o),L=sinir(V),yeniSayfa=ilk;ilk=false;if(V.srb)return;
  if(V.dr==='dolu'){if(!V.gv&&!yeniSayfa&&!o&&isVar(V)){men+=dt;if(men>=IS_BEKLE&&window.CIKIS&&CIKIS.dondur&&CIKIS.dondur())ise(V);return;}if(yeniSayfa||o||V.s-V.ds>MENUDE)blok(V);return;}
  if(V.dr==='bit'){
   if(yeniSayfa&&V.bo!==OYUN){blok(V);return;}
   if(o&&bag==null)bag=x.d;
   if(o&&x.d!==bag){blok(V);return;}
   if(bag!=null&&!SONSUZ[OYUN]&&(x.bit||(!o&&x.d!==bag))){dolu(V);return;}
   if(V.s-V.bs>(SONSUZ[OYUN]?SONSUZ_BIT:BIT))blok(V);
   return;}
  if(V.s>=L){
   if(o&&!x.bit)ac('bitir',V,function(coz){V.dr='bit';V.bo=OYUN;V.bs=V.s;bag=x.d;yaz(V);sur(coz);},sur);
   else ac('dolu',V,function(coz){dolu(V);sur(coz);},sur);
   return;}
  if(V.s>=L-300){if(V.an!==L&&ac('son5',V,sur)){V.an=L;V.bb=1;yaz(V);}return;}
  if(!V.bb&&V.L>20&&V.s>=(V.L-15)*60&&ac('baba',V,sur)){V.bb=1;yaz(V);}
 }
 ['pointerdown','pointermove','touchstart','touchmove','keydown'].forEach(function(e){window.addEventListener(e,function(){dok=Date.now();},{capture:true,passive:true});});
 ['touchend','click'].forEach(function(e){window.addEventListener(e,function(){if(!AC&&al().ac)sesKur();},{capture:true,passive:true});});
 document.addEventListener('visibilitychange',function(){son=performance.now();if(!document.hidden)dok=Date.now();});
 window.addEventListener('pageshow',function(e){if(e.persisted){son=performance.now();dok=Date.now();ilk=true;}});
 setInterval(tik,1000);
}
window.VAKIT={ana:ana,yaz:yaz,sinir:sinir,uzat:uzat,sifirla:sifirla,pinDogru:pinDogru,goster:goster,sesKur:sesKur,DNAH:DNAH,
 deneme:function(L){var V=sifirla({ac:1,L:L||45,ses:ana().ses,dn:Date.now()});yaz(V);}};
/* hafta sonu sabahı oyun sayfası akşamdan açık kaldıysa da önce ana ekrandaki kahvaltı görünür (haber/haber.js, aynı saatler) */
function kahvalti(){var d=new Date(),h=d.getHours()+d.getMinutes()/60,k=oku('bdc_kahvalti')||{};if(!document.hidden&&ana().ac&&(d.getDay()===0||d.getDay()===6)&&h>=4&&h<11.5&&!(k.g===gun()&&k.ok))location.replace(KOK+'../');}
if(!window.VAKIT_ELLE&&!(window.OYUNCU&&window.OYUNCU.simdi)){kahvalti();document.addEventListener('visibilitychange',kahvalti);}
if(!window.VAKIT_ELLE&&!(window.OYUNCU&&window.OYUNCU.simdi))basla();/* Baba oynarken çocuğun süresi işlemez */
})();
