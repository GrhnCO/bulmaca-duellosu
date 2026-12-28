/* Babadan kutu: Tofita-san seçilince bir kez açılan kısa sahne.
   Baba otobüsün camından el sallar, kutu yollar; kutu sallanınca açılmaz, parmak üstünde tutulunca yavaşça açılır (babanın sözünü tutan ilerler); çorap, muz ve korna çıkar, sonunda kâğıda çizilecek bir iş verir.
   Kayıt: bdc_kutu = {ac:2} (ac:1 = 5.6 öncesi izleyen; ona bir kez daha baştan oynar. yalnız bu cihazda; yedek koduna ve eşitlemeye girmez, başka cihazda izlenince burada izlenmiş sayılmaz).
     Kutu açılınca ya da sahne geçilince yazılır; daha önce kapanırsa sonraki girişte yeniden çıkar.
   Sonra ana ekranda "Babanın otobüsü" düğmesi kalır: korna ve gizli iş yeniden açılır.
   Babanın kendi sesi iki parça: baba-1.mp3 kutu alınınca, baba-2.mp3 gizli iş kâğıdı açılınca çalar. Dosya değişirse SURE artar. Kayıtta gerçek ad geçmesin. */
(function(){
'use strict';
if(typeof document==='undefined')return;
var SES=['baba-1.mp3','baba-2.mp3'],SURE=2;
/* babanın sözleri ve kayıtta başladıkları saniye; kayıttaki aralar okuma hızına göre açık. Kayıt değişirse bunlar da değişir */
var SOZ=[[[0,'Tofita-san!'],[1.9,'Baban konuşuyor.'],[4.5,'Sana bir kutu yolladım, sakın sallama!'],[10.3,'İçinde bir şey var, bir de gizli iş.']],
 [[0,'Tankımız, helikopterimiz nerede uyuyacak?'],[4.4,'Bize gizli bir üs lazım!'],[9.4,'İlk odamız ne olsun?'],[16.4,'Çiz, akşam bana göster.'],[20.8,'Ortak, sana güveniyorum!']]];
var KOK=(function(){try{return document.currentScript.src.replace(/[^\/]*$/,'');}catch(e){return 'kutu/';}})();
var GOM=window.KUTU_GOMULU||{},YUZ=GOM.yuz||KOK+'baba.webp?v=1',KAYIT=GOM.ses||SES.map(function(a){return KOK+a+'?v='+SURE;}),hazir=[];
var ANAH='bdc_kutu';
function oku(){try{return JSON.parse(localStorage.getItem(ANAH)||'null')||{};}catch(e){return {};}}
function yaz(){try{localStorage.setItem(ANAH,'{"ac":2}');}catch(e){}}
function az(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}}
function sesAcik(){try{return localStorage.getItem('bd_ses')!=='0';}catch(e){return true;}}

/* ---- sesler ---- */
var AC=null,kayit=null;
function sesKur(){var A=window.AudioContext||window.webkitAudioContext;if(!AC&&A)try{AC=new A();}catch(e){}if(AC&&AC.state!=='running')try{var p=AC.resume();if(p&&p.catch)p.catch(function(){});}catch(e){}}
function ton(t,sure,f,tip,g,f2){var o=AC.createOscillator(),k=AC.createGain(),s=AC.createBiquadFilter();s.type='lowpass';s.frequency.value=1500;o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+sure);
 k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(g,t+.03);k.gain.setValueAtTime(g,t+Math.max(.03,sure-.08));k.gain.linearRampToValueAtTime(0,t+sure);o.connect(s);s.connect(k);k.connect(AC.destination);o.start(t);o.stop(t+sure+.02);}
var CAL={
 korna:function(t){[0,.26].forEach(function(d,i){var s=i?.55:.18;ton(t+d,s,233,'sawtooth',.09);ton(t+d,s,294,'sawtooth',.09);});},
 agiz:function(t){[0,.3].forEach(function(d){ton(t+d,.2,210,'triangle',.2,185);});},
 salla:function(t){[0,.12,.24].forEach(function(d){ton(t+d,.09,150,'triangle',.3,80);});},
 firla:function(t){ton(t,.35,260,'sine',.14,720);},
 kon:function(t){ton(t,.14,140,'triangle',.35,60);},
 kapi:function(t){ton(t,.5,170,'sine',.05);ton(t+.3,.25,120,'triangle',.06);},
 ac:function(t){[392,494,587,784].forEach(function(f,i){ton(t+i*.11,.24,f,'triangle',.14);});}};
function cal(a,zorla){if(!AC||(!zorla&&!sesAcik()))return;try{if(AC.state==='running')CAL[a](AC.currentTime+.02);else AC.resume().then(function(){CAL[a](AC.currentTime+.02);}).catch(function(){});}catch(e){}}
/* sahne açılınca iki parça önceden yüklenir ki dokununca beklemesin */
function sesYukle(){KAYIT.forEach(function(a,i){if(!hazir[i])try{hazir[i]=new Audio(a);hazir[i].preload='auto';}catch(e){}});}
function konus(i){sesYukle();sus();kayit=hazir[i]||null;if(kayit)try{kayit.currentTime=0;var p=kayit.play();if(p&&p.catch)p.catch((function(a){return function(){if(kayit===a&&a.paused)kayit=null;};})(kayit));}catch(e){}}
/* i. kaydı çalar; hangi söz söyleniyorsa goster(k) onu yazar. Kayıt biter, kesilir ya da çalamazsa bitti() */
var anZ=0;
function anlat(i,goster,bitti){clearInterval(anZ);konus(i);var a=kayit,L=SOZ[i],k0=-1,t0=-1,dur=0,n=no;
 anZ=setInterval(function(){var son=!P||n!==no||!a||kayit!==a||a.ended||a.error,t=a?a.currentTime:0,k=L.length-1;
  if(t===t0)dur++;else dur=0;t0=t;
  if(son||dur>50){clearInterval(anZ);if(!son)sus();if(P&&n===no&&bitti)bitti();return;}
  while(k>0&&t<L[k][0]-.05)k--;if(k!==k0){k0=k;goster(k);}},80);}
/* dokununca sıradaki söze geçer */
function sonraki(i){if(!kayit)return;var t=kayit.currentTime,L=SOZ[i],k=0;while(k<L.length&&L[k][0]<=t+.05)k++;var Y=kayit.seekable,y=Y&&Y.length?Y.end(Y.length-1):0;
 if(k<L.length&&y>L[k][0])try{kayit.currentTime=L[k][0]+.02;}catch(e){sus();}else sus();}
function gizliDinle(){var K=$('.is'),S=K.querySelectorAll('.sz');K.classList.add('oku');
 anlat(1,function(k){[].forEach.call(S,function(e,j){e.classList.toggle('su',j===k);});},function(){K.classList.remove('oku');});}
function sus(){if(kayit){try{kayit.pause();}catch(e){}kayit=null;}}

/* ---- çizimler ---- */
var CAM='#5d7a92';
function teker(x){return '<g transform="translate('+x+' 330)"><circle r="46" fill="#20262d"/><g class="kt-tek"><circle r="27" fill="#aeb8c0"/><circle r="9" fill="#59636c"/>'+[0,60,120,180,240,300].map(function(a){return '<circle r="3.6" cy="-18" fill="#59636c" transform="rotate('+a+')"/>';}).join('')+'</g></g>';}
function pencere(x,w){return '<rect x="'+x+'" y="78" width="'+w+'" height="132" rx="12" fill="'+CAM+'"/><path d="M'+(x+18)+' 200L'+(x+62)+' 88h26L'+(x+44)+' 200z" fill="#fff" opacity=".12"/>';}
/* el: aynı parmaklar önce koyu ve kalın (kenar), sonra ten rengi çizilir */
var EL=(function(){var P=[[36,96,29,34,15],[50,92,49,20,16],[64,94,69,30,15],[77,102,89,54,13],[34,132,9,92,16]];
 function kat(r,ek){return P.map(function(p){return '<path d="M'+p[0]+' '+p[1]+'L'+p[2]+' '+p[3]+'" stroke="'+r+'" stroke-width="'+(p[4]+ek)+'" stroke-linecap="round"/>';}).join('')+'<path d="M29 92Q54 80 83 98Q86 130 70 146L68 190H38L37 148Q26 130 29 92z" fill="'+r+'" stroke="'+r+'" stroke-width="'+ek+'" stroke-linejoin="round"/>';}
 return kat('#9c6242',6)+kat('#dfa27c',0)+'<path d="M40 100Q56 108 76 106M38 116Q54 112 66 124M40 142Q50 128 38 112" fill="none" stroke="#b97a55" stroke-width="3" stroke-linecap="round"/>';})();
/* ön kapı açılınca görünen yer: koltuğunda oturan şoför, elleri ağzında */
var KAPI='<g class="kt-ici"><rect x="708" y="76" width="92" height="242" rx="7" fill="#8f7a5c"/><rect x="708" y="76" width="92" height="60" rx="7" fill="#a89070"/><path d="M708 292H800V312Q800 318 794 318H714Q708 318 708 312z" fill="#4d4335"/><path d="M714 292h80" stroke="#f0b23c" stroke-width="4"/>'+
 '<path d="M720 140Q720 120 740 120H770Q789 120 789 140V244H720z" fill="#3e4a63"/><rect x="714" y="232" width="80" height="22" rx="9" fill="#4d5b78"/><rect x="744" y="254" width="20" height="38" fill="#2f3542"/>'+
 '<path d="M730 236Q727 190 754 186Q782 190 779 236z" fill="#27405f"/><path d="M754 188v44" stroke="#e8e2d2" stroke-width="3"/><rect x="712" y="238" width="84" height="18" rx="8" fill="#5a698a"/><path d="M728 254H748L746 286H731zM760 254H780L777 286H762z" fill="#2b3547"/><path d="M727 250Q727 228 739 228 751 228 751 250 749 262 739 262 729 262 727 250zM757 250Q757 228 769 228 781 228 781 250 779 262 769 262 759 262 757 250z" fill="#3b4963"/><path d="M724 292q-1-10 8-10h16v10zM760 292v-10h16q9 0 8 10z" fill="#1d1a18"/><path d="M714 214v24M794 214v24" stroke="#2f3850" stroke-width="8" stroke-linecap="round"/>'+
 '<circle cx="754" cy="158" r="27" fill="#e0a981"/><path d="M727 150Q727 122 754 121 781 122 781 150 754 140 727 150z" fill="#22324a"/><path d="M726 151Q754 138 782 151 780 158 754 151 728 158 726 151z" fill="#182537"/><circle cx="744" cy="158" r="3.2" fill="#2a1c14"/><circle cx="764" cy="158" r="3.2" fill="#2a1c14"/><path d="M741 169Q754 160 767 169 754 175 741 169z" fill="#4a3022"/><ellipse class="kt-agiz" cx="754" cy="177" rx="7" ry="6" fill="#7c3030"/>'+
 '<g class="kt-eller"><path d="M732 206Q716 194 733 180" stroke="#27405f" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M777 206Q793 194 775 180" stroke="#27405f" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="736" cy="176" rx="7" ry="9" fill="#e0a981" transform="rotate(20 736 176)"/><ellipse cx="772" cy="176" rx="7" ry="9" fill="#e0a981" transform="rotate(-20 772 176)"/></g></g>';
function otobus(){return '<svg viewBox="0 0 1000 390" role="img" aria-label="Baba otobüsün camından el sallıyor"><defs><clipPath id="ktc"><rect x="215" y="72" width="180" height="140" rx="12"/></clipPath></defs>'+
 '<ellipse cx="500" cy="376" rx="480" ry="12" fill="#000" opacity=".28"/>'+
 '<path d="M46 34H900Q952 34 964 84L984 220V318Q984 332 968 332H34Q18 332 18 316V62Q18 34 46 34z" fill="#1f7a78"/><path d="M18 236H985V286H18z" fill="#f0b23c"/><path d="M18 286H985V318Q984 332 968 332H34Q18 332 18 316z" fill="#165a59"/>'+
 '<path d="M46 34H900Q930 34 946 54H22Q28 34 46 34z" fill="#2b9390"/>'+
 pencere(50,150)+pencere(410,130)+pencere(555,130)+
 /* baba: açık pencere. Kol omuzdan çıkar, dirsek pencere kenarına dayanır, ön kol sallanır */
 '<rect x="215" y="72" width="180" height="140" rx="12" fill="#33475a"/><g clip-path="url(#ktc)"><path d="M206 216Q206 178 252 172H338Q384 176 392 216z" fill="#3b4a34"/><path d="M272 170H326L316 190H284z" fill="#2c3827"/><image href="'+YUZ+'" x="255" y="78" width="88" height="108"/><path d="M356 180Q388 186 398 216H352Q346 196 356 180z" fill="#435439"/></g><path d="M215 212h180" stroke="#dfe7ea" stroke-width="7" stroke-linecap="round"/><rect x="215" y="72" width="180" height="140" rx="12" fill="none" stroke="#dfe7ea" stroke-width="5"/>'+
 '<path d="M358 184Q384 184 408 206Q410 226 390 224Q364 218 350 206z" fill="#435439"/><path d="M352 207Q370 219 390 224" fill="none" stroke="#2c3827" stroke-width="2"/>'+
 '<g class="kt-kol"><g transform="translate(390 126) scale(.27)">'+EL+'</g><path d="M383 211L393 172H415L410 212A13.5 13.5 0 0 1 383 211z" fill="#435439"/><path d="M383 211L393 172" stroke="#2c3827" stroke-width="2"/><path d="M392.500 171.500H415.500" stroke="#2c3827" stroke-width="7" stroke-linecap="round"/></g>'+
 /* kapı */
 '<rect x="702" y="70" width="104" height="254" rx="10" fill="#0f4443"/>'+KAPI+'<g class="kn1"><rect x="710" y="78" width="42" height="238" rx="6" fill="'+CAM+'"/><path d="M748 180v44" stroke="#f0b23c" stroke-width="5" stroke-linecap="round"/></g><g class="kn2"><rect x="756" y="78" width="42" height="238" rx="6" fill="'+CAM+'"/><path d="M760 180v44" stroke="#f0b23c" stroke-width="5" stroke-linecap="round"/></g>'+
 /* şoför */
 '<path d="M824 78H908Q926 78 930 94L946 210H824z" fill="'+CAM+'"/><g class="kt-on"><path d="M836 210Q838 168 876 166Q912 168 916 210z" fill="#27405f"/><circle cx="878" cy="136" r="29" fill="#e0a981"/><path d="M848 126Q850 98 880 98Q906 100 908 122L922 127Q920 133 906 131z" fill="#22324a"/><circle cx="893" cy="136" r="3.4" fill="#2a1c14"/><path d="M886 130q7-4 13-1" stroke="#4a3022" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M905 138q8 4 1 9" stroke="#b87a55" stroke-width="2.5" fill="#e0a981"/><path d="M880 149Q892 143 903 149Q892 155 880 149z" fill="#4a3022"/><ellipse class="kt-agiz" cx="897" cy="156" rx="6" ry="5" fill="#7c3030"/><path d="M922 204L934 172" stroke="#22262b" stroke-width="7" stroke-linecap="round"/></g>'+
 '<rect x="560" y="38" width="146" height="27" rx="6" fill="#14181d"/><text x="633" y="59" text-anchor="middle" font-size="22" font-weight="800" fill="#ffb84a" font-family="system-ui,sans-serif">ÜS YOLU</text>'+
 '<rect x="954" y="244" width="28" height="28" rx="8" fill="#ffe9b8"/><rect x="18" y="246" width="12" height="28" rx="4" fill="#a63d3d"/><path d="M952 96q30-6 34 14v34" fill="none" stroke="#14181d" stroke-width="6"/><rect x="976" y="134" width="18" height="40" rx="7" fill="#14181d"/>'+
 teker(250)+teker(870-20)+'</svg>';}
function kutuSvg(){return '<svg viewBox="0 0 220 200" aria-hidden="true"><path d="M30 78L52 56H168L190 78z" fill="#6f4a26"/><g class="kt-ks"><path d="M30 78L52 56H110V78z" fill="#d9a869" stroke="#8f6232" stroke-width="2"/></g><g class="kt-kg"><path d="M190 78L168 56H110V78z" fill="#cf9c5c" stroke="#8f6232" stroke-width="2"/></g><rect x="30" y="78" width="160" height="112" rx="4" fill="#c28f51" stroke="#8f6232" stroke-width="2"/><path d="M98 78h24v34l-6-5-6 5-6-5-6 5z" fill="#e8d3a8"/><g transform="rotate(-3 110 150)"><rect x="42" y="120" width="136" height="56" rx="4" fill="#fbf4e4"/><text x="110" y="143" text-anchor="middle" font-size="17" font-weight="800" fill="#33261a" font-family="system-ui,sans-serif">Tofita-san’a</text><text x="110" y="166" text-anchor="middle" font-size="17" font-weight="800" fill="#a63d3d" font-family="system-ui,sans-serif">SALLAMA!</text></g></svg>';}
var CIZ={
 corap:'<svg viewBox="0 0 120 130"><path d="M38 10h40v58q0 10 10 16l14 9q14 10 4 24-8 10-24 6L48 110Q34 104 36 86z" fill="#5b7fb0" stroke="#2c4468" stroke-width="4" stroke-linejoin="round"/><path d="M38 10h40v14H38zM37 38h41v10H37zM36 62h42v10H37z" fill="#f0e6cf"/><circle cx="96" cy="104" r="8" fill="#e4b08a" stroke="#2c4468" stroke-width="3"/></svg>',
 muz:'<svg viewBox="0 0 130 120"><path d="M20 22q2 62 58 76 22 4 36-6-46-8-62-32-10-16-12-44l4-8-14-4z" fill="#f2c53d" stroke="#8a6a1c" stroke-width="4" stroke-linejoin="round"/><path d="M30 24q4 48 52 66" fill="none" stroke="#c99a24" stroke-width="4" stroke-linecap="round"/><path d="M22 20l4-14 14 3-4 11z" fill="#6b4d1c"/></svg>',
 korna:'<svg viewBox="0 0 260 170"><path d="M96 74L196 30Q214 24 218 40V128Q214 144 196 138L96 94z" fill="#e0a936" stroke="#7c5714" stroke-width="5" stroke-linejoin="round"/><ellipse cx="214" cy="84" rx="16" ry="50" fill="#7c5714"/><ellipse cx="216" cy="84" rx="9" ry="38" fill="#4a340c"/><path d="M112 78L190 44" stroke="#f8dc94" stroke-width="7" stroke-linecap="round"/><rect x="76" y="70" width="30" height="28" rx="6" fill="#b5842a" stroke="#7c5714" stroke-width="4"/><g class="kt-top"><ellipse cx="46" cy="84" rx="36" ry="32" fill="#2c333b"/><path d="M24 70q10-12 24-10" fill="none" stroke="#7d8892" stroke-width="6" stroke-linecap="round"/></g></svg>'};
var MINI='<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M6 4h46q6 0 7 7l3 14v10H3V8q0-4 3-4z" fill="#1f7a78"/><path d="M3 24h59v6H3z" fill="#f0b23c"/><path d="M8 9h11v11H8zM22 9h13v11H22zM38 9h7v11h-7zM48 9h6l3 11h-9z" fill="#cfe0ea"/><circle cx="17" cy="36" r="6.5" fill="#20262d"/><circle cx="49" cy="36" r="6.5" fill="#20262d"/><circle cx="17" cy="36" r="2.6" fill="#aeb8c0"/><circle cx="49" cy="36" r="2.6" fill="#aeb8c0"/></svg>';

var CSS='#kutuP{position:fixed;inset:0;z-index:9300;overflow:hidden;background:linear-gradient(#273659,#54597b 38%,#a27f7c 66%);font:800 21px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#22324a;-webkit-user-select:none;user-select:none;touch-action:manipulation;animation:ktAc .9s ease-out}'+
'#kutuP *{box-sizing:border-box}#kutuP svg{display:block;width:100%;height:auto;overflow:visible}@keyframes ktAc{from{opacity:0}}#kutuP.git{opacity:0;transition:opacity .6s}'+
'#kutuP .tepe{position:absolute;left:0;right:0;bottom:24vh;height:26vh}#kutuP .tepe svg{height:100%}#kutuP .yol{position:absolute;left:0;right:0;bottom:0;height:25vh;background:linear-gradient(#3b414c 0 52%,#c9c3bb 52% 57%,#989590 57%)}'+
'#kutuP .oto{position:absolute;--w:min(94vw,1040px,150vh);width:var(--w);left:calc(50% - var(--w)/2);bottom:11.5vh}@media(orientation:portrait){#kutuP .oto{--w:min(165vw,1100px);left:calc(50% - var(--w)*.4)}}'+
'#kutuP .durak{position:absolute;right:2.5vw;bottom:4vh;width:min(12vh,76px)}'+
'.kt-kol{transform-box:view-box;transform-origin:397px 211px;animation:ktEl 1.3s ease-in-out infinite alternate}@keyframes ktEl{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}'+
'#ktyer{display:flex;align-items:center;gap:10px}#ktyer .ktdug{flex:1;min-width:0}#ktyer .kurek{flex:none}'+
'#kutuP .kurem{position:absolute;left:50%;top:55%;width:min(96vw,74vh,760px);transform:translate(-50%,-50%);border:0;padding:0;background:none;border-radius:50%;cursor:pointer;-webkit-tap-highlight-color:transparent}#kutuP .etk{position:absolute;z-index:3;right:9%;top:24%;transform:rotate(8deg);background:#f6e6bd;color:#a5322c;font:900 clamp(10px,min(3.4vw,2.6vh),19px)/1.1 system-ui,sans-serif;padding:.5em .65em;border-radius:6px;border:.16em solid #a5322c;transition:opacity .4s}'+
'#kutuP .oto{transform-origin:75.4% 100%;transition:transform 1.1s ease-in-out}#kutuP .durak{transition:opacity .6s}#kutuP.kapi .durak{opacity:0}.kn1,.kn2{transition:transform .9s ease-in-out}.kn1{transform-origin:710px 0}.kn2{transform-origin:798px 0}#kutuP.acik .kn1,#kutuP.acik .kn2{transform:scaleX(.2)}.kt-on{transition:opacity .3s}#kutuP.acik .kt-on{opacity:0}.kt-ici{opacity:0;transition:opacity .3s}#kutuP.acik .kt-ici{opacity:1}'+
'.kt-agiz{transform-box:fill-box;transform-origin:50% 50%;transform:scale(.35)}#kutuP.dut .kt-agiz{transform:scale(1.5)}.kt-tek{transform-box:fill-box;transform-origin:50% 50%}'+
'#kutuP .balon{position:absolute;left:50%;top:max(4vh,16px);transform:translateX(-50%);width:max-content;max-width:min(86vw,620px);background:#fffdf7;border-radius:22px;padding:14px 22px;text-align:center;font-size:clamp(21px,3.2vw,30px);box-shadow:0 5px 0 rgba(20,28,48,.28)}#kutuP .balon small{display:block;font-size:.62em;color:#6b5a48}'+
'#kutuP .sofor{position:absolute;background:#fffdf7;border-radius:16px;padding:8px 14px;font-size:clamp(17px,2.2vw,22px);max-width:60vw;opacity:0;transition:opacity .4s}#kutuP .sofor.on{opacity:1}'+
'#kutuP .kut{position:absolute;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;visibility:hidden}'+
'.kt-ks,.kt-kg{transform-box:view-box;transition:transform .7s ease-out}.kt-ks{transform-origin:30px 78px}.kt-kg{transform-origin:190px 78px}.acik .kt-ks{transform:rotate(-128deg)}.acik .kt-kg{transform:rotate(128deg)}'+
'#kutuP .esya{position:absolute;pointer-events:none}#kutuP .per{position:absolute;inset:0;background:#1b2440;opacity:0;pointer-events:none;transition:opacity .8s}#kutuP.ic .per{opacity:.5}'+
'#kutuP button.d{font:inherit;font-size:clamp(21px,3vw,27px);border:0;border-radius:20px;background:#e0660f;color:#fff;padding:14px 28px;min-height:58px;box-shadow:0 5px 0 #a8480a;cursor:pointer}#kutuP .alt{position:absolute;left:50%;bottom:max(3.5vh,18px);transform:translateX(-50%);display:flex;gap:12px;width:max-content;max-width:94vw}#kutuP .alt.sol{left:auto;right:calc(100vw - var(--sol,40vw));transform:none}'+
'#kutuP .kut{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#kutuP .tut{position:absolute;left:50%;width:min(46vw,240px);height:16px;margin-left:calc(min(46vw,240px)/-2);border-radius:9px;background:rgba(255,253,247,.35);overflow:hidden}#kutuP .tut i{display:block;height:100%;width:100%;background:#e0660f;border-radius:9px;transform:scaleX(0);transform-origin:left}#kutuP .tut.dol i{transform:scaleX(1);transition:transform 1.3s linear}'+
'#kutuP button.i{background:#fce6d3;color:#5a2e0e;box-shadow:0 5px 0 #c9a582}#kutuP .gec{position:absolute;right:max(12px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));font:inherit;font-size:17px;border:0;border-radius:22px;min-height:44px;padding:8px 16px;background:rgba(255,253,247,.88);color:#3a2418;cursor:pointer;z-index:5}@media(max-width:760px){#kutuP .balon{top:68px}}'+
'#kutuP .korna{position:absolute;left:50%;top:34%;width:min(62vw,360px,44vh);transform:translate(-50%,-50%);border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}.kt-top{transform-box:fill-box;transform-origin:100% 50%;transition:transform .12s}.bas .kt-top{transform:scale(.72,.86)}'+
'#kutuP .is{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%) rotate(-1.2deg);width:min(88vw,560px);background:#fbf4e4;border-radius:6px;padding:26px 28px 22px;box-shadow:0 12px 30px rgba(10,16,34,.4);font-size:clamp(20px,2.9vw,26px);line-height:1.32}#kutuP .is h2{margin:0 0 10px;font-size:1.15em;color:#a63d3d}#kutuP .is p{margin:0 0 10px}#kutuP .is .soru{font-size:1.5em;font-weight:900;line-height:1.15;color:#a63d3d;margin:14px 0 6px}#kutuP .is .ip{font-size:.86em;color:#6b5a48;margin-bottom:14px}#kutuP .is .sz{transition:opacity .3s}#kutuP .is.oku .sz{opacity:.4}#kutuP .is.oku .sz.su{opacity:1}#kutuP .is .im{text-align:right;font-size:.8em;margin:0;color:#6b5a48}'+
'#kutuP button:focus-visible,.ktdug:focus-visible{outline:4px solid #f0b23c;outline-offset:3px}'+
'.ktdug{display:flex;align-items:center;gap:12px;width:100%;margin-top:12px;border:0;border-radius:20px;background:#dcebea;color:#173f3e;padding:10px 16px;min-height:62px;font:800 19px/1.25 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left;cursor:pointer}.ktdug svg{width:62px;flex:none}.ktdug small{display:block;font-size:15px;font-weight:700}'+
'@media(max-height:500px){#kutuP .balon{top:8px;font-size:18px;max-width:62vw;padding:7px 18px}#kutuP .korna{left:57%;top:50%}#kutuP .is{top:43%;max-width:58vw;padding:9px 20px 6px;font-size:16px}#kutuP .is h2,#kutuP .is p{margin-bottom:4px}#kutuP .is .soru{margin:5px 0 2px;font-size:1.35em}#kutuP .is .ip{margin-bottom:5px}}'+
'@media(prefers-reduced-motion:reduce){#kutuP,#kutuP *{animation:none!important;transition:none!important}}';

/* ---- sahne ---- */
var P=null,no=0;
function $(q){return P.querySelector(q);}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;}
function bekle(ms,f){var n=no;setTimeout(function(){if(P&&n===no)f();},az()?Math.min(ms,60):ms);}
/* öğeyi oynatır; hareket azaltılmışsa ya da desteklenmiyorsa hemen bitirir */
function oynat(e,k,ms,ez,f){var n=no,bit=false,son=function(){if(bit)return;bit=true;if(P&&n===no&&f)f();};if(az()||!e.animate){son();return;}
 var a=e.animate(k,{duration:ms,easing:ez||'ease-out',fill:'none'});a.onfinish=son;setTimeout(son,ms+400);}
/* söz okununca sürer, ekrana dokunan beklemez */
function okut(t,ms,f){var n=no,g=function(){if(P&&n===no)f();};if(window.OKU)OKU.bekle(t,ms,g);else setTimeout(g,ms+t.split(' ').length*800);}
function balon(t,k){var b=$('.balon');if(!b){b=el('<div class="balon" role="status"></div>');P.appendChild(b);}b.innerHTML=(k?'<small>'+k+'</small>':'')+t;}
function sil(q){[].forEach.call(P.querySelectorAll(q),function(e){e.remove();});}
function alt(L){sil('.alt');var d=el('<div class="alt"></div>');L.forEach(function(x){var b=el('<button class="d'+(x[2]?' i':'')+'" type="button">'+x[0]+'</button>');b.onclick=x[1];d.appendChild(b);});P.appendChild(d);var b=d.querySelector('.d:last-child');if(b)try{b.focus({preventScroll:true});}catch(e){}}
function sofor(t){var b=$('.sofor'),r=$('.oto').getBoundingClientRect();if(!b){b=el('<div class="sofor"></div>');P.appendChild(b);}b.textContent=t;b.style.right=Math.max(10,innerWidth-r.left-r.width*.97)+'px';b.style.bottom=(innerHeight-r.top-r.height*.2)+'px';void b.offsetWidth;b.classList.add('on');P.classList.add('dut');bekle(700,function(){P.classList.remove('dut');});}
function yer(kutu,x,y,w){kutu.style.width=w+'px';kutu.style.left=(x-w/2)+'px';kutu.style.top=(y-w*.91/2)+'px';}
function orta(){var w=Math.min(innerWidth*.6,innerHeight*.44,330);return [innerWidth/2,innerHeight*.53,w];}
function bicim(){if(document.getElementById('kutuC'))return;var s=document.createElement('style');s.id='kutuC';s.textContent=CSS;document.head.appendChild(s);}
function kur(){no++;bicim();
 P=el('<div id="kutuP" role="dialog" aria-modal="true" aria-label="Babadan kutu"><div class="tepe"><svg viewBox="0 0 1000 200" preserveAspectRatio="none"><path d="M0 200V110L140 40 250 100 390 20 540 108 680 46 820 104 930 60 1000 96V200z" fill="#47506f"/><path d="M390 20l40 24-22 8-16-8-26 14-16-14zM140 40l34 19-20 6-16-7-20 12-16-10z" fill="#c9cfdd"/><path d="M0 200V150Q200 104 420 148T1000 132V200z" fill="#38425c"/></svg></div><div class="yol"></div><div class="oto">'+otobus()+'</div>'+
 '<div class="durak"><svg viewBox="0 0 80 210"><path d="M40 40V204" stroke="#c3cad1" stroke-width="7"/><ellipse cx="40" cy="205" rx="17" ry="4" fill="#55534f"/><rect x="4" y="4" width="72" height="72" rx="9" fill="#235a9c" stroke="#fff" stroke-width="3"/><text x="40" y="36" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">OTOBÜS</text><text x="40" y="56" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">DURAĞI</text></svg></div><div class="per"></div><button class="gec" type="button">Geç ✕</button></div>');
 var t0=Date.now();sesYukle();$('.gec').onclick=function(){if(Date.now()-t0<700)return;yaz();kapat();};document.body.appendChild(P);document.documentElement.style.overflow='hidden';}
function tekerDon(ms,tur){[].forEach.call(P.querySelectorAll('.kt-tek'),function(t){oynat(t,[{transform:'rotate(0)'},{transform:'rotate('+tur+'deg)'}],ms,'cubic-bezier(.2,.6,.3,1)');});}
function kapat(){if(!P)return;sus();no++;var e=P;P=null;document.documentElement.style.overflow='';e.classList.add('git');e.style.pointerEvents='none';setTimeout(function(){e.remove();dugmeYenile();},az()?0:600);}

/* 1. otobüs gelir, kutu iner */
function ac(){if(P)return;kur();if(typeof window.KUTU_SUS==='function')window.KUTU_SUS();sesKur();
 var o=$('.oto');tekerDon(3600,900);oynat(o,[{transform:'translateX(-115vw)'},{transform:'none'}],3600,'cubic-bezier(.2,.6,.3,1)',function(){cal('korna');balon('Tofita-san! Sana bir kutu yolluyorum!','Baba');okut('Sana bir kutu yolluyorum!',1500,gonder);});}
function gonder(){var k=el('<button class="kut" type="button" aria-label="Kutu">'+kutuSvg()+'</button>');P.appendChild(k);
 var r=$('.oto').getBoundingClientRect(),w=Math.min(r.width*.17,150),x0=r.left+r.width*.33,y0=r.top+r.height*.5,x1=Math.min(innerWidth*.62,r.left+r.width*.56),y1=innerHeight-w*.62;
 yer(k,x1,y1,w);P.style.setProperty('--sol',(x1-w/2-16)+'px');k.style.visibility='visible';cal('firla');var dx=x0-x1,dy=y0-y1;
 oynat(k,[{transform:'translate('+dx+'px,'+dy+'px) scale(.35)'},{transform:'translate('+dx*.5+'px,'+(dy-innerHeight*.16)+'px) scale(.75) rotate(12deg)',offset:.45},{transform:'translate(0,0) rotate(0)',offset:.82},{transform:'translate(0,-14px)',offset:.91},{transform:'none'}],1300,'ease-in-out',function(){cal('kon');balon('Kutuyu al ama sakın sallama!','Baba');k.onclick=al;alt([['Kutuyu al',al]]);$('.alt').classList.add('sol');});}

/* 2. kutu ortaya gelir. Dokunup çekmek ya da sürüklemek sallamaktır: kutu kapalı kalır, ceza yok. Parmağını üstünde tutunca açılır */
var sayi=0,TUT=1300,NASIL='Parmağını kutunun üstünde tut, yavaşça açılsın.';
function al(){sesKur();var k=$('.kut');k.onclick=null;sil('.alt');sayi=0;P.classList.add('ic');P.appendChild(k);
 var r=k.getBoundingClientRect(),o=orta();yer(k,o[0],o[1],o[2]);var dx=r.left+r.width/2-o[0],dy=r.top+r.height/2-o[1];
 var hazirK=function(){if(!P)return;P.onclick=null;balon(NASIL,'Sallamadan aç');tutmaKur(k);},ses=sesAcik();
 if(ses){anlat(0,function(j){balon(SOZ[0][j][1],'Baba');},hazirK);bekle(500,function(){if(kayit)P.onclick=function(){sonraki(0);};});}
 oynat(k,[{transform:'translate('+dx+'px,'+dy+'px) scale('+r.width/o[2]+')'},{transform:'none'}],800,'ease-in-out',function(){if(!ses)hazirK();});}
function firlat(ad,yon){var o=orta(),w=o[2]*.42,e=el('<div class="esya">'+CIZ[ad]+'</div>'),x=o[0]+yon*Math.min(innerWidth*.34,o[2]*1.02),y=o[1]+o[2]*.34;e.style.width=w+'px';e.style.left=(x-w/2)+'px';e.style.top=(y-w/2)+'px';P.appendChild(e);
 var dx=o[0]-x,dy=o[1]-o[2]*.2-y;cal('firla');oynat(e,[{transform:'translate('+dx+'px,'+dy+'px) scale(.3)'},{transform:'translate('+dx*.5+'px,'+(dy-o[2]*.5)+'px) scale(.9) rotate('+yon*50+'deg)',offset:.45},{transform:'none'}],900,'ease-in-out');}
function tutmaKur(k){var bas=0,z=0,x0=0,y0=0,yol=0,bitti=false,mesgul=false,c=el('<div class="tut"><i></i></div>');P.appendChild(c);var r=k.getBoundingClientRect();c.style.top=(r.bottom+14)+'px';
 function birak(){clearTimeout(z);bas=0;c.classList.remove('dol');}
 function ac2(){if(bitti)return;bitti=true;birak();c.remove();ac3(k);}
 function salla(){if(mesgul)return;mesgul=true;sayi++;cal('salla');balon(NASIL,'Hop, sallanıyor!');
  oynat(k,[{transform:'none'},{transform:'translateX(-9px) rotate(-3deg)'},{transform:'translateX(9px) rotate(3deg)'},{transform:'none'}],650,'ease-in-out',function(){mesgul=false;});if(sayi===2)dugmeAc();}
 function dugmeAc(){if(!bitti&&!$('.alt'))alt([['Yavaşça aç',ac2]]);}
 k.onpointerdown=function(e){if(bitti)return;bas=Date.now();x0=e.clientX;y0=e.clientY;yol=0;try{k.setPointerCapture(e.pointerId);}catch(h){}c.classList.add('dol');z=setTimeout(ac2,TUT);};
 k.onpointermove=function(e){if(!bas)return;yol+=Math.abs(e.clientX-x0)+Math.abs(e.clientY-y0);x0=e.clientX;y0=e.clientY;if(yol>110){birak();salla();}};
 k.onpointerup=function(){if(bas){birak();if(!bitti)salla();}};k.onpointercancel=birak;k.oncontextmenu=function(e){e.preventDefault();};
 k.onclick=function(e){if(e.detail===0)ac2();}; /* klavye */
 bekle(9000,dugmeAc);}
function ac3(k){k.onpointerdown=k.onpointerup=k.onpointermove=k.onclick=null;sil('.alt');yaz();cal('ac');k.classList.add('acik');var t='Yavaşça açtın, aferin ortak! Çorabım da muzum da dökülmedi.';balon(t,'Baba');
 bekle(500,function(){firlat('corap',-1);});bekle(1300,function(){firlat('muz',1);});okut(t,2600,window.KURE?kureCik:hediye);}

/* kutunun kırılacak eşyası: kar küresi. "Sallama" sözünün nedeni burada anlaşılır */
function kureCik(){sil('.esya');var k=$('.kut'),d=el('<button class="kurem" type="button" aria-label="Kar küresini nazikçe çevir"><span class="etk">CAM<br>KIRILIR!</span></button>'),bir=false;k.style.pointerEvents='none';P.appendChild(d);
 var K=KURE.kur(d,{bitti:function(){if(!P||!d.isConnected)return;balon(bir?'Dokun, bir daha çevir!':'Küre artık senin! Ne zaman istersen kar yağdır.','Baba');bir=true;sonra();}});
 function sonra(){alt([['Kutuda bir şey daha var',function(){sil('.alt');d.onclick=null;oynat(d,[{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate(-50%,-50%) scale(.5)',opacity:0}],600,'ease-in',function(){K.sil();d.remove();});bekle(500,hediye);}]]);}
 oynat(k,[{transform:'none',opacity:1},{transform:'translateY(16vh) scale(.8)',opacity:0}],1300,'ease-in',function(){k.style.visibility='hidden';});
 oynat(d,[{transform:'translate(-50%,-10%) scale(.25)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],1500);
 balon('Bir kar küresi! Hem de camdan!','Baba');
 okut('Bir kar küresi! Hem de camdan!',1800,function(){balon('Neden "sallama" dedim, buldun mu?','Baba');okut('Neden sallama dedim, buldun mu?',2400,function(){balon('Dokun, küreyi nazikçe çevir','');d.onclick=function(){if(K.mesgul())return;sil('.balon,.alt');var e=d.querySelector('.etk');if(e){e.style.opacity=0;setTimeout(function(){e.remove();},500);}K.cevir();};});});}

/* 3. hediye: otobüsün kornası */
function korna(f){var b=el('<button class="korna" type="button" aria-label="Kornayı çal">'+CIZ.korna+'</button>'),n=0;b.onclick=function(){sus();sesKur();cal('korna',1);b.classList.add('bas');bekle(180,function(){b.classList.remove('bas');});if(f)f(++n);};return b;}
function hediye(){sil('.esya');var k=$('.kut');k.style.pointerEvents='none';oynat(k,[{transform:'none',opacity:1},{transform:'translateY(16vh) scale(.8)',opacity:0}],600,'ease-in',function(){k.remove();});
 var b=korna(function(n){if(n!==1)return;bekle(900,function(){balon('Korna artık senin!','Baba');okut('Korna artık senin!',2600,soforKapi);});});
 P.appendChild(b);oynat(b,[{transform:'translate(-50%,-10%) scale(.4)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],700);balon('Otobüsün kornasını söktüm, sana yolladım!','Dokun, çal');}

/* şoför ön kapıyı açar, koltuğundan söyler. Dar ekranda otobüsün önü görünmediği için sahne kapıya yaklaşır */
function kapiya(ac){var o=$('.oto');P.classList.toggle('kapi',ac);if(!ac){P.classList.remove('acik');o.style.transform='';return;}var r=o.getBoundingClientRect(),k=Math.max(1,Math.min(1.9,innerHeight*.52/(r.height*.65)));o.style.transform='translateX('+(innerWidth/2-(r.left+r.width*.754)).toFixed(0)+'px) scale('+k.toFixed(2)+')';}
function soforKapi(){var b=$('.korna');if(b){b.onclick=null;oynat(b,[{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate(-50%,-50%) scale(.6)',opacity:0}],500,'ease-in',function(){b.remove();});}
 sil('.balon');P.classList.remove('ic');kapiya(true);bekle(1200,function(){P.classList.add('acik');cal('kapi');});
 bekle(2300,function(){balon('Korna gitti mi? Dert değil, ben ağzımla çalarım!','Şoför');dut();okut('Korna gitti mi? Dert değil, ben ağzımla çalarım!',2600,function(){balon('Düt düüüt!','Şoför');cal('agiz');dut();bekle(900,function(){alt([['Bir de gizli iş var',is]]);});});});}
function dut(){P.classList.add('dut');bekle(700,function(){P.classList.remove('dut');});}

/* 4. gizli iş */
function isKagit(){var z=SOZ[1].map(function(a){return '<span class="sz">'+a[1]+'</span>';});
 return '<div class="is"><h2>Gizli iş</h2><p>'+z[0]+' '+z[1]+'</p><p class="soru">'+z[2]+'</p><p class="ip">Garaj mı, muz deposu mu, bambaşka bir şey mi?</p><p>'+z[3]+' '+z[4]+'</p><p class="im">Baba</p></div>';}
function is(){kapiya(false);sil('.korna,.balon,.alt,.sofor');P.classList.add('ic');P.appendChild(el(isKagit()));alt([['Babanı dinle',gizliDinle,1],['Anlaştık ortak!',gidis]]);if(sesAcik())gizliDinle();}
function gidis(){sus();yaz();sil('.is,.alt,.gec');P.classList.remove('ic');balon('Görüşürüz ortak!','Baba');cal('agiz');sofor('Düt düt!');okut('Görüşürüz ortak! Düt düt!',1300,function(){sil('.sofor');tekerDon(3400,900);var o=$('.oto');oynat(o,[{transform:'none'},{transform:'translateX(130vw)'}],3300,'cubic-bezier(.5,0,.8,.6)',function(){o.style.visibility='hidden';kapat();});});}

/* ana ekrandaki düğme: sahne baştan oynar; "Gizli iş" düğmesi doğrudan kâğıda (korna + gizli iş) geçirir */
function tekrar(){if(P)return;ac();$('.gec').textContent='Gizli iş ➜';$('.gec').onclick=function(){sus();P.remove();P=null;kagit();};}
function kagit(){if(P)return;kur();sesKur();$('.gec').textContent='Kapat ✕';$('.gec').onclick=kapat;P.classList.add('ic');P.appendChild(el(isKagit()));$('.is').style.top='36%';
 var b=korna();b.style.top='72%';b.style.left='50%';b.style.width='min(44vw,240px,30vh)';P.appendChild(b);alt([['Babanı dinle',gizliDinle,1]]);b.style.top='70%';try{b.focus({preventScroll:true});}catch(e){}}
/* yenilikler 28.12.2026 saat 10.00'da (Türkiye) görünür; öncesinde sahne ve düğme yok, kayıt da yazılmaz */
function erken(){return Date.now()<1798441200000;}
function dugme(){return erken()?'':oku().ac?'<button class="ktdug" id="ktdug" type="button">'+MINI+'<span>Babanın otobüsü<small>Kutuyu yeniden aç</small></span></button>':'';}
function bagla(){var b=document.getElementById('ktdug');if(b)b.onclick=tekrar;}
function dugmeYenile(){var y=document.getElementById('ktyer');if(y){bicim();y.innerHTML=dugme()+(window.KURE&&oku().ac>1?KURE.kucuk():'');bagla();}}
/* ana ekran her çizildiğinde çağrılır. Simge giriş ekranı (ortak/giris.js) varsa önce o biter */
var sirada=false;
function ana(){dugmeYenile();if(erken()||oku().ac>1||P||sirada)return;var G=window.GIRIS;if(!G||!G.bitti||!G.acik){ac();return;}
 sirada=true;var f=function(){sirada=false;if(!(oku().ac>1)&&!P&&document.getElementById('ktyer'))ac();};G.bitti.then(f,f);}
/* yalnız deneme sayfası için: sahneyi ortasından başlatır */
function dene(t){if(P)return;kur();sesKur();var k=el('<button class="kut acik" type="button">'+kutuSvg()+'</button>');P.appendChild(k);var o=orta();yer(k,o[0],o[1],o[2]);P.classList.add('ic');(t==='kure'?kureCik:hediye)();}
window.KUTU={ana:ana,ac:ac,tekrar:tekrar,dene:dene};
})();
