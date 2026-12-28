/* Günün ilk açılışı: ekip atölyede yeniliği gösterir, yenilik yoksa izindedir. Hafta sonu sabahı önce kahvaltı.
   YENİ BİR ŞEY YAYINLANINCA: LISTE'nin başına satır ekle. Yalnız çocuğu ilgilendiren şey yazılır; resim oyundan gerçek görüntü (800x430, haber/img/h_...webp).
     cik: bu saatten önce gösterilmez (cihaz saati). Hafta içi 13:00, hafta sonu 06:00. Kod gece çıksa da haber saatinde görünür.
     oynadi: bu kayıt cihazda varsa çocuk onu zaten bulmuştur, haberi gösterilmez.
   Günde en çok bir haber çıkar; birikenler sonraki günlere kalır, kaçırılan haber kaybolmaz.
   Kayıt: bdc_haber = {g:son gösterilen gün, id:[görülenler], n:kaçıncı haber, iz:son izin günü, m:kaçıncı izin}, bdc_kahvalti = {g:gün, t:başladığı an, ok:1}. Yalnız bu cihazda.
   Kahvaltı yalnız ebeveynin süre hatırlatıcısını açtığı cihazda (bdc_vakit.ac) çıkar. "Yedin mi?" diye sorulmaz: herkes için aynı süre geçer, acele etmek bir şey kazandırmaz.
   Tabağın fotoğrafı kaydedilmez ve hiçbir yere gönderilmez.
   Işık güvenliği: hiçbir şey yanıp sönmez, büyük alanlar yavaş değişir. */
(function(){
'use strict';
if(typeof document==='undefined')return;
var LISTE=[
 {id:'kure',cik:'2026-12-28T13:00',soz:'Kar küresi geldi!',alt:'Dokun, içine kar yağsın!',resim:'h_kure',git:'kure',oynadi:'bdc_kure'},
 {id:'ucak',cik:'2026-12-28T13:00',soz:'Savaş uçağı geldi!',alt:'Üç parçasını bul, kendin uçur!',resim:'h_ucak',git:'tank3d/'},
 {id:'yastik',cik:'2026-12-28T13:00',soz:'Yastıktan kaç!',alt:'Koşu oyununda yeni bölüm var.',resim:'h_yastik',git:'kosu/',oynadi:'kosu_oda_rekor'},
 {id:'kasi',cik:'2026-12-28T13:00',soz:'Kaşı Kaşı!',alt:'Kaşıntı cini kaçıyor, yakala!',resim:'h_kasi',git:'kasi/',oynadi:'kasi_v1'}];
/* civcivin bahaneleri: her gün sıradaki söylenir, liste bitince başa döner. Yenisini sona ekle */
var OVUN=['Ben Tofita-san’a yenilmezdim. Ayağım kaydı!','Kanatlarım ıslaktı. Kuru olsa uçar, onu geçerdim!','Yarışın ortasında uyuyakaldım. Yoksa kesin geçerdim!','O gün tacım gözüme düştü. Hiçbir şey görmedim!',
 'Ben ona bilerek yenildim. Çok kibarım!','Burnum kaşındı, durup kaşıdım. O arada geçti!','Yumurtamın kabuğu ağırdı. Boş olsa roket gibi giderdim!','Hem ben ondan korkmam ki! Hiç korkmam!',
 'Yolda solucan gördüm. İnsan solucanı bırakır mı?','Bacaklarım kısa. Uzun olsa onu iki kere geçerdim!','Rüzgâr bana esti, ona esmedi. Haksızlık!','O gün pazartesiydi. Ben pazartesi yarışmam!',
 'Yarış başladı da bana haber vermediler!','Gözüme toz kaçtı. Hem de iki gözüme!','Ben kazandım aslında. Kimse görmedi!','Kaplan beni güldürdü. Gülerken koşulmaz!',
 'Karnım çok toktu. Üç tabak darı yemiştim!','Kanadımı çırptım, yanlışlıkla geriye uçtum!','Tacımı düzeltiyordum. Güzel görünmek önemli!','Bitiş çizgisini ip sandım, üstünden atladım!',
 'Yumurtadan yeni çıkmıştım. O yarış sayılmaz!','Robotun pili bitti diye bekledim. Çok iyi kalpliyim!','Ayakkabım çözüldü. Ayakkabım yok ama çözüldü!','Bir dahaki sefere gözüm kapalı yenerim onu!'];
var UYAR=[['kaplan','Patron... arkanda!'],['robot','Patron... arkana bak!'],['kaplan','Şşş! Patron, geldi!'],['robot','Patron, sus. Seni duyuyor!']];
var PANIK=['Ho... ho... hoş geldin boss!','Aaa! Boss! Ben de seni övüyordum!','Bo... boss! Ne zaman geldin?','Hoş geldin boss! Başka birini anlatıyordum!','Şey... Boss! Ben bir şey demedim!'];
var SON=[['Hepsini tek başıma yaptım!','kaplan','Sen uyuyordun patron.'],['Bunu ben düşündüm!','robot','Sen düşünmedin, ben düşündüm.'],['Çok yoruldum boss!','kaplan','Patron yalnız çay içti.'],['Gece gündüz çalıştım!','robot','Kaydettim: üç dakika çalıştın.'],['En zor yerini ben yaptım!','kaplan','Evet. Örtüyü örttün.'],['Bensiz olmazdı!','robot','Sensiz daha çabuk biterdi.'],['Ellerim ağrıdı boss!','kaplan','Patron, senin elin yok.']];
var OKUMA=450;                                 /* kelime başına en az bekleme (ms). Sonra Devam düğmesi çıkar; yazı çocuk dokunana kadar kalır */
var KAH={bit:11.5,dk:20};                      /* saat 11.30'dan sonra sorulmaz; ekip 20 dakika yer */
var KOK=(function(){try{return document.currentScript.src.replace(/[^\/]*$/,'');}catch(e){return 'haber/';}})();
var ANASAYFA=!!(document.currentScript&&document.currentScript.hasAttribute('data-ana'));   /* ana ekran betiği data-ana ile yükler: kahvaltı kendiliğinden bakılır */
var BASLA=1798452000000;                        /* 28.12.2026 13:00 (Türkiye): bundan önce hiçbir şey çıkmaz */
var ANAH='bdc_haber',KANAH='bdc_kahvalti';
function oku(k){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v&&typeof v==='object'?v:{};}catch(e){return {};}}
function yaz(k,v){if(deneme)return;try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function gun(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function az(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}}
function sesAcik(){try{return localStorage.getItem('bd_ses')!=='0';}catch(e){return true;}}
function yeni(H){var i,x;for(i=0;i<LISTE.length;i++){x=LISTE[i];if((H.id||[]).indexOf(x.id)>=0||Date.now()<new Date(x.cik).getTime())continue;
 try{if(x.oynadi&&localStorage.getItem(x.oynadi)!==null)continue;}catch(e){}return x;}return null;}

/* ---- ses ---- */
var AC=null;
function sesKur(){var A=window.AudioContext||window.webkitAudioContext;if(!AC&&A)try{AC=new A();}catch(e){}if(AC&&AC.state!=='running')try{AC.resume().catch(function(){});}catch(e){}}
function ton(d,sure,f,tip,g,f2){if(!AC||!sesAcik())return;var t=AC.currentTime+.02+d,o=AC.createOscillator(),k=AC.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+sure);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(g,t+.02);k.gain.exponentialRampToValueAtTime(.001,t+sure);o.connect(k);k.connect(AC.destination);o.start(t);o.stop(t+sure+.03);}
var MIR={kaplan:120,robot:210,civ:170};
function mir(k,n){for(var j=0;j<n;j++)ton(j*.1,.09,MIR[k]*(1+.12*((n*3+j*5)%4)/2),k==='robot'?'square':'triangle',k==='robot'?.03:.12);}

/* ---- çizim ---- */
var F='font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-weight="800"';
function duvar(){return '<svg class="hb-ark" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0H1200V800H0z" fill="#46515f"/><path d="M0 560H1200V800H0z" fill="#5d5349"/><path d="M0 560H1200" stroke="#2c343f" stroke-width="10"/><path d="M0 650H1200M160 560L60 800M480 560L440 800M760 560L800 800M1060 560L1160 800" stroke="#50473e" stroke-width="5"/>'+
 '<path d="M70 90H370V330H70z" fill="#38424f"/>'+
 '<path d="M110 130l70 70M104 150q-14-26 14-34l10 20 18-4q8 24-20 30M180 200q26-8 32 16-6 20-28 12z" fill="#9fb0bf" stroke="#9fb0bf" stroke-width="12" stroke-linejoin="round"/><path d="M262 120v130" stroke="#b98a52" stroke-width="16" stroke-linecap="round"/><path d="M224 108h76v34h-76z" fill="#8493a2"/><path d="M326 116v110M318 226h16v44h-16z" stroke="#d0603a" stroke-width="12" fill="#d0603a"/>'+
 '<path d="M850 80H1130V310H850z" fill="#26303d"/><path d="M864 94H982V296H864zM998 94H1116V296H998z" fill="#6f8ba6"/><path d="M864 240q60-50 118-10v66H864zM998 226q60-30 118 20v50H998z" fill="#dfe8ef"/>'+
 '<path d="M600 0V54" stroke="#20262f" stroke-width="7"/><path d="M548 88Q600 20 652 88z" fill="#20262f"/><ellipse cx="600" cy="90" rx="38" ry="8" fill="#ffdf9e"/></svg>';}
/* örtü: iki yana kıvrılan kumaş */
function ortu(){return '<svg viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true"><path d="M-8 10Q200 -14 408 10L414 236Q386 250 366 234T318 236T268 234T218 238T166 234T116 238T66 234T14 238T-14 234z" fill="#a8453a"/><path d="M60 4Q44 120 62 234M140 -2Q152 120 134 236M232 -2Q216 120 236 236M318 2Q334 120 316 236" stroke="#85342b" stroke-width="7" fill="none"/><path d="M-8 10Q200 -14 408 10" stroke="#c9685a" stroke-width="9" fill="none"/><text x="200" y="160" text-anchor="middle" font-size="110" fill="#f6dfc4" '+F+'>?</text></svg>';}
/* robotun tabağında pil, bardağında yağ var */
/* tabaktaki yiyecekler zamanla biter: kalan 0..1 */
function tabak(x,kalan,pil){var P=pil?[-46,-16,14,44].map(function(q){return '<g transform="translate('+q+' -10)"><path d="M-5 -26h10v8h-10z" fill="#cfd8de"/><path d="M-11 -19h22v36h-22z" fill="#2f3b49"/><path d="M-11 -19h22v12h-22z" fill="#e0a936"/></g>';}):[
 '<g transform="translate(-34 -26)"><circle r="21" fill="none" stroke="#b8742c" stroke-width="14"/><circle r="21" fill="none" stroke="#e9c88a" stroke-width="3" stroke-dasharray="3 9"/></g>',
 '<path d="M8 -44h40v22H8z" fill="#fbf3d9" stroke="#d9cda6" stroke-width="3"/>',
 '<g transform="translate(24 -4)"><circle r="13" fill="#cf3f2e"/><path d="M-6 -11l6 4 6-4" stroke="#3f7a35" stroke-width="4" fill="none"/></g>',
 '<g fill="#3a3340"><ellipse cx="-14" cy="6" rx="8" ry="6"/><ellipse cx="2" cy="12" rx="8" ry="6"/></g>'],n=Math.ceil(kalan*4-.001),s='';for(var i=4-n;i<4;i++)s+=P[i];
 return '<g transform="translate('+x+' 118)"><ellipse rx="92" ry="34" cy="4" fill="#cfd8de"/><ellipse rx="88" ry="30" fill="#f7fafb"/><ellipse rx="60" ry="19" fill="#e6edf1"/>'+s+'</g>';}
function bardak(x,kalan,yag){return '<g transform="translate('+x+' 60)"><path d="M-20 0H20L15 58H-15z" fill="#dfeaf1" opacity=".75"/><path d="M'+(-19+4*(1-kalan))+' '+(8+44*(1-kalan))+'H'+(19-4*(1-kalan))+'L15 58H-15z" fill="'+(yag?'#c98a1e':'#fff')+'"/></g>';}
function sofra(kalan){var X=[190,600,1010];return '<svg viewBox="0 0 1200 330" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><path d="M-900 70H2100V1400H-900z" fill="#c9503f"/><path d="M-900 70H2100" stroke="#8e3428" stroke-width="8"/><path d="M-900 230H2100" stroke="#f3e3cf" stroke-width="16"/><path d="M-900 262H2100" stroke="#f3e3cf" stroke-width="5"/>'+
 X.map(function(x,i){return tabak(x,kalan,i===2)+bardak(x+128,kalan,i===2);}).join('')+'</svg>';}
function kablo(){return '<svg class="hb-kab" viewBox="0 0 300 200" aria-hidden="true"><path d="M10 60C90 20 100 190 190 150S260 60 292 64" fill="none" stroke="#1d232c" stroke-width="10" stroke-linecap="round"/><path d="M-6 30h34v60H-6z" fill="#e8ecef" stroke="#1d232c" stroke-width="5"/><path d="M6 48v8M16 48v8" stroke="#1d232c" stroke-width="5"/></svg>';}

var CSS='#hbP{position:fixed;inset:0;z-index:9250;overflow:hidden;background:#46515f;font:800 24px/1.25 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1f2a38;-webkit-user-select:none;user-select:none;touch-action:manipulation;animation:hbAc .8s ease-out;--k:min(46vh,40vw)}@keyframes hbAc{from{opacity:0}}#hbP.git{opacity:0;transition:opacity .6s}'+
'#hbP *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}#hbP svg{display:block}#hbP .hb-ark{position:absolute;inset:0;width:100%;height:100%}'+
'#hbP button{font:inherit;cursor:pointer;touch-action:manipulation}#hbP button:focus-visible{outline:4px solid #f0b23c;outline-offset:3px}'+
'#hbP .kisi{position:absolute;z-index:2;bottom:-1vh;width:var(--k);height:var(--k);transition:transform .8s cubic-bezier(.3,1.1,.5,1),left .8s,right .8s}#hbP .kisi img{position:absolute;inset:0;width:100%;height:100%;transform-origin:50% 100%;animation:hbN 2.8s ease-in-out infinite}@keyframes hbN{50%{transform:scale(1.012,.988)}}'+
'#hbP .kisi.kon img{animation:hbK .44s ease-in-out infinite}@keyframes hbK{50%{transform:scale(.985,1.03)}}#hbP .kisi.is img{animation:hbI 1.1s ease-in-out infinite}@keyframes hbI{50%{transform:translateY(2.5%) rotate(1.5deg)}}'+
'#hbP .kisi.don{animation:hbD .5s ease-in-out}@keyframes hbD{50%{transform:scaleX(.08)}}#hbP .kisi.zip{animation:hbZ .7s ease-out}@keyframes hbZ{30%{transform:translateY(-16%)}60%{transform:none}78%{transform:translateY(-5%)}}'+
'#hbP .kaplan{left:0}#hbP .kaplan.sagda{left:auto;right:0}#hbP .dis.kaplan.sagda{transform:translateX(120%)}#hbP.izn .civ{left:8vw}#hbP.izn .kaplan{left:auto;right:4vw}#hbP .robot{right:0}#hbP .civ{left:calc(50% - var(--k)*.45);bottom:0;width:calc(var(--k)*.9);height:calc(var(--k)*.9)}#hbP .dis.kaplan{transform:translateX(-120%)}#hbP .dis.robot{transform:translateX(120%)}'+
'#hbP .balon{text-wrap:balance;position:absolute;z-index:4;left:50%;top:max(4.5vh,calc(env(safe-area-inset-top) + 14px));transform:translateX(-50%);width:max-content;max-width:min(74vw,900px);background:#fffdf7;border-radius:26px;padding:14px 26px;text-align:center;font-size:clamp(25px,4.3vw,46px);line-height:1.2;box-shadow:0 6px 0 rgba(10,16,28,.32)}#hbP .balon span{opacity:.14;transition:opacity .2s}#hbP .balon span.on{opacity:1}'+
'#hbP .dv{position:absolute;right:18px;top:calc(100% - 5px);border:0;border-radius:18px;background:#e0660f;color:#fff;min-height:50px;padding:8px 22px;font-size:clamp(20px,2.6vw,28px);box-shadow:0 5px 0 #a8480a;white-space:nowrap}'+
'#hbP .sehpa{position:absolute;z-index:1;left:50%;top:21vh;--w:min(52vw,98vh);width:var(--w);transform:translateX(-50%);transition:transform .8s ease-in-out}#hbP .cer{position:relative;aspect-ratio:800/430;background:#8a5f36;border-radius:12px;padding:12px;width:100%}#hbP .cer img{display:block;width:100%;height:100%;object-fit:cover;border-radius:5px}#hbP .ayak{position:absolute;left:12%;right:12%;top:96%;height:40vh;z-index:-1}'+
'#hbP .ort{position:absolute;inset:-3% -2.5% -7%;padding:0;border:0;background:none;transition:transform 1.3s ease-in,opacity 1.3s ease-in}#hbP .ort svg{width:100%;height:100%;overflow:visible}#hbP .ort.haz{animation:hbO 1.8s ease-in-out infinite}@keyframes hbO{50%{transform:translateY(-1.6%) scale(1.012)}}#hbP .ort.ac{animation:none;transform:translateY(75%) scale(.9,.3);opacity:0}'+
'#hbP .ad{position:absolute;left:50%;top:calc(100% + 10px);transform:translateX(-50%);width:max-content;max-width:100%;background:#fffdf7;border-radius:18px;padding:8px 22px;text-align:center;font-size:clamp(26px,4vw,44px);line-height:1.15;opacity:0;transition:opacity .6s}#hbP .ad small{display:block;font-size:.55em;font-weight:700;color:#4c5a6b;margin-top:3px}#hbP .ad.on{opacity:1}'+
'#hbP .alt{position:absolute;z-index:5;left:50%;bottom:max(3vh,calc(env(safe-area-inset-bottom) + 12px));transform:translateX(-50%);display:flex;gap:14px;width:max-content;max-width:96vw}#hbP .d{border:0;border-radius:22px;min-height:66px;padding:12px 32px;background:#2e7d32;color:#fff;font-size:clamp(23px,3vw,34px);box-shadow:0 6px 0 #1c5220}#hbP .d.i{background:#fdeedd;color:#5a2e0e;box-shadow:0 6px 0 #c9a582}#hbP .d:disabled{background:#8d98a4;box-shadow:0 6px 0 #6d7884;cursor:default}'+
'#hbP .gec{position:absolute;z-index:6;right:max(12px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));font-size:17px;border:0;border-radius:22px;min-height:44px;padding:8px 16px;background:rgba(255,253,247,.88);color:#2b3644}'+
'#hbP .levha{position:absolute;left:50%;top:27vh;transform:translateX(-50%) rotate(-2deg);background:#f0c24a;border:8px solid #3a2f18;border-radius:14px;padding:12px 34px;font-size:clamp(34px,6vw,66px);color:#2a2110;white-space:nowrap}'+
'#hbP .hb-kab{position:absolute;overflow:visible;right:calc(var(--k)*.78);bottom:6vh;width:calc(var(--k)*.8)}#hbP.yalniz .civ{transform:none}'+
'#hbP .masa{position:absolute;z-index:3;left:0;right:0;bottom:0;height:min(37vh,34vw)}#hbP .masa>svg{width:100%;height:100%;overflow:visible}#hbP.sab .kisi{bottom:min(24vh,22vw)}#hbP.sab .kaplan{left:calc(15.8vw - var(--k)*.5)}#hbP.sab .robot{right:calc(15.8vw - var(--k)*.5)}#hbP .per{position:absolute;inset:0;z-index:4;background:#141b28;opacity:0;pointer-events:none;transition:opacity 2s}#hbP.uyku .per{opacity:.62}#hbP.uyku .kisi img{animation-duration:5s}'+
'#hbP .kucuk{position:absolute;z-index:6;left:max(12px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom));border:0;border-radius:12px;min-height:44px;padding:8px 14px;background:rgba(228,234,242,.9);color:#22324a;font-size:16px}#hbP .pin{position:absolute;z-index:7;left:12px;top:12px;display:flex;gap:8px}#hbP .pin input{width:110px;height:50px;border:2px solid #9fb0c6;border-radius:12px;text-align:center;font:700 22px system-ui;-webkit-user-select:text;user-select:text}#hbP .pin button{border:0;border-radius:12px;background:#1e5aa8;color:#fff;padding:0 20px;font-size:19px}'+
'#hbP .foto{position:absolute;z-index:4;left:50%;top:24vh;width:min(46vw,58vh);transform:translateX(-50%) rotate(-2deg);border:10px solid #fff;box-shadow:0 5px 18px rgba(0,0,0,.35)}#hbP .foto img{display:block;width:100%;max-height:42vh;object-fit:cover}'+
'@media(orientation:portrait){#hbP{--k:min(34vh,50vw)}#hbP .balon{max-width:90vw;top:max(68px,8vh)}#hbP .sehpa{--w:92vw;top:25vh}#hbP .levha{top:30vh}#hbP.sab{--k:min(26vh,34vw)}#hbP.sab .kisi{bottom:min(20vh,30vw)}#hbP .masa{height:min(29vh,44vw)}#hbP.sab .balon{top:14vh}#hbP .foto{width:70vw;top:28vh}#hbP .son .kisi{bottom:12vh}}'+
'@media(max-height:500px) and (orientation:landscape){#hbP .d{min-height:50px;padding:8px 24px;font-size:20px}#hbP .balon{font-size:23px;padding:8px 18px;top:8px}#hbP .ad{font-size:22px;padding:5px 16px}#hbP .sehpa{top:18vh;--w:86vh}}'+
'@media(prefers-reduced-motion:reduce){#hbP,#hbP *{animation:none!important;transition:none!important}}';

/* ---- sahne araçları ---- */
var P=null,no=0,deneme='',bitince=null,acik=false,saat=0;
function $(q){return P.querySelector(q);}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;}
function sil(q){[].forEach.call(P.querySelectorAll(q),function(e){e.remove();});}
function sonra(ms,f){var n=no;setTimeout(function(){if(P&&n===no)f();},ms);}
function kisi(k,resim,ek){var e=el('<div class="kisi '+k+' '+(ek||'')+'" data-k="'+k+'"><img alt="" src="'+KOK+'img/'+resim+'.webp?v=1"></div>');P.appendChild(e);return e;}
function poz(k,resim){var e=$('.'+k);if(e)e.querySelector('img').src=KOK+'img/'+resim+'.webp?v=1';return e;}
function don(k,resim){var e=$('.'+k);e.classList.remove('is');e.classList.add('don');sonra(az()?0:240,function(){poz(k,resim);});sonra(560,function(){e.classList.remove('don');});}
/* f: çocuk Devam'a (ya da ekrana) dokununca. oto: dokunmadan, okuma süresi dolunca. f yoksa yazı kalır */
var dvm=null;
function soyle(k,t,f,oto){var e=$('.'+k),w=t.split(' '),b,d=no;dvm=null;sil('.balon');b=el('<div class="balon" role="status">'+w.map(function(s){return '<span>'+s+'</span>';}).join(' ')+'</div>');P.appendChild(b);[].forEach.call(P.querySelectorAll('.kon'),function(q){q.classList.remove('kon');});
 if(e)e.classList.add('kon');w.forEach(function(s,i){sonra(i*250,function(){if(!b.parentNode)return;b.children[i].classList.add('on');if(e)mir(k,Math.min(2,Math.ceil(s.length/3)));});});
 sonra(w.length*250,function(){if(e&&b.parentNode)e.classList.remove('kon');});
 if(f)sonra(oto?1000+w.length*800:w.length*OKUMA+500,function(){if(!b.parentNode)return;if(oto){f();return;}dvm=function(){dvm=null;f();};b.appendChild(el('<button type="button" class="dv">Devam ➜</button>'));});}
function alt(L){sil('.alt');var d=el('<div class="alt"></div>');L.forEach(function(x){var b=el('<button type="button" class="d'+(x[2]?' i':'')+'">'+x[0]+'</button>');b.onclick=x[1];d.appendChild(b);});P.appendChild(d);return d;}
function kur(ad,gecilir){no++;dvm=null;acik=true;if(!document.getElementById('hbC')){var s=document.createElement('style');s.id='hbC';s.textContent=CSS;document.head.appendChild(s);}
 P=el('<div id="hbP" role="dialog" aria-modal="true" aria-label="'+ad+'">'+duvar()+'</div>');if(gecilir){var g=el('<button type="button" class="gec">Geç ✕</button>');g.onclick=kapat;P.appendChild(g);}
 P.addEventListener('click',function(e){if(dvm&&!(e.target.closest&&e.target.closest('.gec,.kucuk,.pin,.alt')))dvm();});document.body.appendChild(P);document.documentElement.style.overflow='hidden';}
function kapat(){if(!P)return;clearInterval(saat);no++;var e=P;P=null;document.documentElement.style.overflow='';e.classList.add('git');e.style.pointerEvents='none';setTimeout(function(){e.remove();acik=false;var f=bitince;bitince=null;if(f)f();},az()?0:600);}

/* ---- yenilik günü ---- */
function yenilik(x,n){kur('Ekip yeniliği gösteriyor',1);
 var s=el('<div class="sehpa"><svg class="ayak" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M60 0L20 200M240 0L280 200" stroke="#6b4826" stroke-width="16"/></svg><div class="cer"><img alt="'+x.soz+'" src="'+KOK+'img/'+x.resim+'.webp?v=1"><button type="button" class="ort" aria-label="Örtüyü aç" disabled>'+ortu()+'</button></div><div class="ad">'+x.soz+'<small>'+x.alt+'</small></div></div>');P.appendChild(s);
 kisi('kaplan','kaplan','is');kisi('robot','robot','is');$('.robot').querySelector('img').style.animationDelay='-.5s';kisi('civ','civ_sirt','sirt');
 var u=UYAR[n%UYAR.length],z=SON[n%SON.length],kan=0,kol=setInterval(function(){var c=P&&$('.civ.sirt');if(!c){clearInterval(kol);return;}poz('civ',c.classList.contains('kon')&&(kan=!kan)?'civ_sirt1':'civ_sirt');},600);
 sonra(900,function(){soyle('civ',OVUN[n%OVUN.length],function(){
  [].forEach.call(P.querySelectorAll('.is'),function(q){q.classList.remove('is');});soyle(u[0],u[1],function(){
   sil('.balon');$('.civ').classList.remove('sirt');don('civ','civ_pan');sonra(650,function(){$('.civ').classList.add('zip');soyle('civ',PANIK[n%PANIK.length],function(){
    poz('civ','civ_ol');$('.civ').style.left='1vw';$('.kaplan').classList.add('dis');$('.robot').classList.add('dis');
    soyle('civ','Bak ne getirdik! Örtüye dokun!');var o=$('.ort');o.disabled=false;o.classList.add('haz');
    o.onclick=function(){o.onclick=null;o.disabled=true;o.classList.add('ac');sil('.balon');ton(0,.5,240,'sine',.12,520);
     sonra(1100,function(){o.remove();$('.ad').classList.add('on');[392,494,587].forEach(function(f,i){ton(i*.12,.28,f,'triangle',.12);});});
     /* önce yeniliğin adı okunsun, sonra konuşma */
     sonra(1600+(x.soz+' '+x.alt).split(' ').length*OKUMA,function(){soyle('civ',z[0],function(){var kz=$('.'+z[1]);if(z[1]==='kaplan'){kz.style.transition='none';kz.classList.add('sagda');void kz.offsetWidth;kz.style.transition='';}kz.classList.remove('dis');
       sil('.balon');sonra(600,function(){soyle(z[1],z[2]);sonra(1200,function(){alt([['Sonra bakarım',kapat,1],['Dene!',function(){if(deneme){kapat();return;}if(x.git==='kure'){kapat();if(window.KURE)KURE.ac();return;}location.href=KOK+'../'+x.git;}]]);});});});});};});});});});});}

/* ---- izin günü: 3 sahne, her birinde 3 ayrı konuşma. poz: konuşan civcivin duruşu ---- */
var IZIN=[
 {k:['robot','civ'],d:[[['robot','Pilim bitti! Ben yokum!'],['civ','O zaman ben de yatıyorum.','civ_uyku']],[['robot','Bugün şarj oluyorum. Rahatsız etme!'],['civ','Bana da bir priz bulun!','civ_ov']],[['robot','Yüzde üç doldum. Akşama kadar yatarım.'],['civ','Ben yüzde yüz doluyum! Karnım da dolu!','civ_ov']]]},
 {k:['civ'],d:[[['civ','Aaa? Herkes nereye gitti?','civ_pan'],['civ','Haa... Bugün izin günüymüş.','civ_ol']],[['civ','Kaplan tatilde, robot tatilde. Bir ben buradayım!','civ_ov'],['civ','Ben de gidiyorum. Yarın görüşürüz!','civ_ol']],[['civ','Bugün iş yok boss! Patron izin verdi.','civ_ov'],['civ','Patron benim. Kendime izin verdim!','civ_pan']]]},
 {k:['kaplan','civ'],uyku:1,d:[[['kaplan','Şşş! Patron uyuyor.'],['kaplan','Bugün iş yok boss, dinleniyoruz.']],[['kaplan','Patron rüyasında yarış kazanıyor.'],['civ','Hıı... birinciyim... hıı...','civ_uyku']],[['kaplan','Bugün izinliyim. Balığa gidiyorum!'],['civ','Bana solucan getir!','civ_ol']]]}];
function izin(n){kur('Ekip bugün izinli',1);P.classList.add('izn');P.appendChild(el('<div class="levha">BUGÜN İZİN</div>'));
 var q=IZIN[n%IZIN.length],D=q.d[(n/IZIN.length|0)%q.d.length];q.k.forEach(function(k){kisi(k,k==='civ'?(q.uyku?'civ_uyku':'civ_ol'):k);});if(q.k[0]==='robot')P.insertBefore(el(kablo()),$('.robot'));
 (function bir(i){if(i===D.length){kapat();return;}if(D[i][2])poz('civ',D[i][2]);soyle(D[i][0],D[i][1],function(){bir(i+1);});})(0);}

/* ---- hafta sonu kahvaltısı ---- */
function kahSure(){return deneme?15000:KAH.dk*60000;}
function kahGerek(){var d=new Date(),h=d.getHours()+d.getMinutes()/60,k=oku(KANAH);return oku('bdc_vakit').ac&&(d.getDay()===0||d.getDay()===6)&&h>=4&&h<KAH.bit&&!(k.g===gun()&&k.ok);}
function kahvalti(){var K=deneme?{}:oku(KANAH);if(K.g!==gun())K={g:gun()};kur('Önce kahvaltı');P.classList.add('sab');
 kisi('kaplan','kaplan');kisi('robot','robot');kisi('civ','civ_ol');P.appendChild(el('<div class="masa"></div>'));P.appendChild(el('<div class="per"></div>'));
 var kalan=-1;function masa(){var y=K.t?Math.max(0,1-(Date.now()-K.t)/kahSure()):1,q=Math.ceil(y*4-.001)/4;if(q!==kalan){kalan=q;$('.masa').innerHTML=sofra(q);}return y;}
 function bitti(){K.ok=1;yaz(KANAH,K);}
 function ac(){clearInterval(saat);bitti();sil('.alt,.kucuk,.pin');P.classList.remove('uyku');soyle('civ','Dükkân açık! Hoş geldin boss!',kapat,1);}
 function hazir(){P.classList.remove('uyku');sil('.balon,.alt');soyle('kaplan','Biz doyduk! Boş tabağını göster!');
  var a=alt([['Tabağımı göstereyim',function(){sesKur();g.click();sonra(6000,yedek);}]]),g=el('<input type="file" accept="image/*" capture="environment" hidden>');a.appendChild(g);
  function yedek(){if(!$('.alt')||$('.alt .i'))return;var b=el('<button type="button" class="d i">Fotoğraf çekemedim</button>');b.onclick=ac;$('.alt').insertBefore(b,$('.alt').firstChild);}
  g.onchange=function(){var f=g.files&&g.files[0];if(!f)return yedek();var u=URL.createObjectURL(f),r=new Image();r.onload=function(){sil('.alt,.balon');var k=el('<div class="foto"></div>');k.appendChild(r);P.appendChild(k);[392,494,587].forEach(function(q,i){ton(i*.12,.28,q,'triangle',.12);});sonra(1900,function(){k.remove();URL.revokeObjectURL(u);ac();});};r.onerror=yedek;r.src=u;};}
 /* sayaç ve bitiş sesi bilerek yok: sofradan kalkmaya çağırmasın, ekran başında beklenmesin */
 function git(){sil('.alt');if(!K.t){K.t=Date.now();yaz(KANAH,K);}P.classList.add('uyku');soyle('civ','Afiyet olsun! Tableti bırak, sofraya koş!');bak();}
 function bak(){clearInterval(saat);var f=function(){if(!P)return clearInterval(saat);if(!deneme&&!kahGerek()){clearInterval(saat);kapat();return;}if(masa()<=0){clearInterval(saat);hazir();}};saat=setInterval(f,deneme?500:5000);f();}
 var ab=el('<button type="button" class="kucuk">🔒 Anne baba</button>');ab.onclick=function(){sil('.pin');var p=el('<div class="pin"><input type="password" inputmode="numeric" maxlength="4" placeholder="şifre" aria-label="Ebeveyn şifresi"><button type="button">Aç</button></div>');P.appendChild(p);p.querySelector('input').focus();
  p.querySelector('button').onclick=function(){var v=p.querySelector('input').value,d;try{d=JSON.parse(localStorage.getItem('bd_pin')||'null');}catch(e){}if(v&&v===String(d)){bitti();kapat();}else p.querySelector('input').value='';};};P.appendChild(ab);
 masa();if(K.t){if(masa()<=0)hazir();else{P.classList.add('uyku');soyle('kaplan','Biz daha doymadık boss! Sen de sofraya!');bak();}return;}
 sonra(700,function(){soyle('kaplan','Günaydın boss! Önce kahvaltı!',function(){soyle('civ','Aç karnına oyun olmaz. Biz de yiyoruz!',function(){alt([['Kahvaltıya gidiyorum',function(){sesKur();git();}]]);},1);});});}

/* ---- dışarıya ---- */
/* ana ekran çocuk seçiliyken çizildiğinde. Günde bir haber. Sabah izin sahnesi çıktıysa öğlen gelen haber yine gösterilir.
   Babadan kutu yeni açıldıysa arka arkaya sahne olmasın: haber, sayfa yeniden açılınca ya da 5 dakika sonra çıkar */
var kutuZ=0;
function ana(){if(acik||P||Date.now()<BASLA)return;var H=oku(ANAH),x;if(H.g===gun())return;
 if(document.getElementById('kutuP')||window.KUTU&&(oku('bdc_kutu').ac||0)<2){kutuZ=Date.now();return;}if(Date.now()-kutuZ<300000)return;
 x=yeni(H);if(!x&&H.iz===gun())return;var n;if(x){n=H.n||0;H.g=gun();H.n=n+1;(H.id=H.id||[]).push(x.id);}else{n=H.m||0;H.iz=gun();H.m=n+1;}
 yaz(ANAH,H);sesKur();if(typeof window.KUTU_SUS==='function')window.KUTU_SUS();if(x)yenilik(x,n);else izin(n);}
/* sayfa açılınca, oyuncu seçilmeden önce */
function sabah(){if(Date.now()>=BASLA&&!acik&&!P&&kahGerek())kahvalti();}
/* yalnız bakmak için: kayıt yazmaz */
function dene(tur,n,f){if(acik||P)return;deneme=tur;bitince=function(){deneme='';if(f)f();};sesKur();if(tur==='izin')izin(n||0);else if(tur==='sabah')kahvalti();else yenilik(LISTE[(n||0)%LISTE.length],n||0);}
window.HABER={ana:ana,sabah:sabah,dene:dene,acik:function(){return acik;}};
if(ANASAYFA){sabah();document.addEventListener('visibilitychange',function(){if(!document.hidden)sabah();});}
})();
