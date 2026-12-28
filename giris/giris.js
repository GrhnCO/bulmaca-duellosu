/* Giriş ekranı: oyun ana ekran simgesinden açılınca bir kez görünür, sonra sayfa açılır. Sahne her pazartesi değişir.
   Yeni hafta sahnesi eklemek: SAHNE'ye bir fonksiyon, SIRA'ya adını yaz; belli tarihte çıkacaksa OZEL'e ekle.
   GIRIS.bitti: ekran kapanınca (ya da hiç çıkmayacaksa hemen) tamamlanan söz. Açılışta başka sahne varsa bunu bekler.
   GIRIS.git doluysa kapanınca sayfa açılmadan o adrese geçilir.
   Deneme: adrese ?giris=kale yazınca o sahne tarayıcıda da açılır ve dokunana kadar kalır. Yanıp sönen hiçbir şey yok. */
(function(){
'use strict';
var KOK=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,''),SURE=3200;
var OL={baba_uzay:[635,649,-6,0,649],cocuk_uzay:[404,668,0,0,668],baba_futbol:[626,649,1,0,649],cocuk_futbol:[567,660,0,9,669],
 baba_tank:[656,689,1,-40,649],cocuk_tank:[401,708,0,-40,668],baba_yil:[608,719,8,-70,649],cocuk_yil:[565,737,1,-68,669],
 baba_park:[720,712,2,-64,648],cocuk_park:[401,696,0,-28,668],baba_balon:[616,649,7,0,649],cocuk_balon:[565,660,1,9,669],
 dokuz:[376,543],mirmir:[455,621]};   /* [en, boy, kayma x, kayma y, asıl boy]: kıyafetli çizimler asıl karakterin üstüne oturur */
function R(ad,x,y,h){var o=OL[ad];var q=h/(o[4]||o[1]);return '<image href="'+KOK+'img/'+ad+'.webp" x="'+(x+(o[2]||0)*q).toFixed(1)+'" y="'+(y+(o[3]||0)*q).toFixed(1)+'" height="'+(o[1]*q).toFixed(1)+'" width="'+(o[0]*q).toFixed(1)+'"/>';}
/* uzay kaskının camı */
function cam(x,yy,r){return d(x,yy,r,'#BFE3FF','fill-opacity=".13" stroke="#DCEBFA" stroke-width="7" stroke-opacity=".85"')+'<path d="M'+(x-r*.74)+' '+(yy-r*.3)+'Q'+(x-r*.6)+' '+(yy-r*.72)+' '+(x-r*.2)+' '+(yy-r*.82)+'" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".7"/>';}
function k(x,y,w,h,f,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(r?' rx="'+r+'"':'')+'/>';}
function d(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e||'')+'/>';}
function y(p,f,e){return '<path d="'+p+'" fill="'+(f||'none')+'" '+(e||'')+'/>';}
function gec(id,a,b){return '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>';}
function dizi(n,f){var s='',i;for(i=0;i<n;i++)s+=f(i);return s;}
function top5(x,yy,r){ /* futbol topu */
  function a(i,q){var t=(i*72-90)*Math.PI/180;return (x+Math.cos(t)*q).toFixed(1)+' '+(yy+Math.sin(t)*q).toFixed(1);}
  return d(x,yy,r,'#FAFAF7','stroke="#22303A" stroke-width="5"')+y('M'+[0,1,2,3,4].map(function(i){return a(i,r*.38);}).join('L')+'Z','#22303A')+
    [0,1,2,3,4].map(function(i){return y('M'+a(i,r*.38)+'L'+a(i,r*.76),'','stroke="#22303A" stroke-width="5"')+'<path d="M'+a(i-.28,r*.94)+'L'+a(i,r*.72)+'L'+a(i+.28,r*.94)+'" fill="#22303A"/>';}).join('');}

/* Her sahne: ark (arka plan), kisi (karakterler), on (öndeki eşya, bellerini örter), yazi. Güvenli alan 1000 x 900. */
var SAHNE={
 yilbasi:function(){return {renk:'#7A3B32',yazi:new Date().getMonth()===0?'Mutlu yıllar!':'Yeni yıla hazır mıyız?',
  ark:k(-2000,-2000,5000,4000,'#7A3B32')+dizi(42,function(i){return k(-2000+i*120,-2000,4,4000,'#6B322B');})+
   k(330,170,340,300,'#F2E6D5',10)+k(350,190,300,260,'#1D3557')+y('M350 400Q430 350 510 392T650 380V450H350Z','#EAF2F8')+y('M430 392l-34 -0 20 -34h-12l18 -30h-9l17 -32 17 32h-9l18 30h-12l20 34Z','#2C6E58')+
   dizi(26,function(i){return d(362+(i*83)%280,202+(i*47)%180,3+i%3,'#FFFFFF');})+k(494,190,12,260,'#F2E6D5')+k(350,312,300,12,'#F2E6D5')+k(314,462,372,20,'#F2E6D5',6)+
   k(-2000,760,5000,2000,'#5A2A22')+
   /* çam */ k(858,700,34,90,'#4A2F1E')+y('M875 210L960 370H925L1000 505H955L1040 660H710L795 505H750L825 370H790Z','#23684F')+
   y('M812 372Q880 420 942 374M775 508Q880 575 975 508M748 592Q880 665 1003 592','','stroke="#F3C04B" stroke-width="7" stroke-linecap="round"')+
   dizi(9,function(i){return d([850,900,870,820,915,790,865,940,760][i],[330,345,460,450,470,600,590,600,640][i],12,['#E4572E','#F3C04B','#7FC8E8'][i%3]);})+y('M875 165l11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3Z','#F3C04B'),
  kisi:R('baba_yil',70,240,560)+R('cocuk_yil',450,310,500),
  on:k(-60,730,1120,260,'#2F6F73',44)+k(-60,730,1120,60,'#3A8489',30)+k(-60,960,1120,900,'#2F6F73')+k(495,790,10,900,'#24595D')+
   k(90,650,150,110,'#D94F3D',8)+k(155,650,20,110,'#F6E7C8')+y('M165 650q-50 -46 -58 -12 0 18 58 12q50 -46 58 -12 0 18 -58 12Z','#F6E7C8')+
   k(800,670,120,90,'#F3C04B',8)+k(851,670,18,90,'#2C6E58')+y('M860 670q-40 -38 -47 -10 0 15 47 10q40 -38 47 -10 0 15 -47 10Z','#2C6E58')};},

 tank:function(){return {renk:'#6F8190',yazi:'Tank hazır, komutan!',
  ark:gec('gt','#4C5C6A','#C5CDD0')+k(-2000,-300,5000,1100,'url(#gt)')+k(-2000,-2000,5000,1710,'#4C5C6A')+
   y('M-600 250q120 -60 260 -20 120 -70 260 0 130 -40 170 30H-600ZM560 180q90 -70 220 -20 130 -60 240 10 140 -40 200 40H560Z','#5F707E')+
   y('M-2000 640L-900 380-500 560-60 330 260 560 520 400 820 590 1120 350 1500 560 2100 400 3000 640V900H-2000Z','#7B8C93')+
   y('M-2000 720Q-600 560 300 690T3000 660V2500H-2000Z','#5E7350')+dizi(26,function(i){var x=-1500+i*160+(i*53)%70;return (x>60&&x<900)?'':y('M'+x+' 720l44 -150 44 150Z','#3E5440');}),
  kisi:R('baba_tank',90,190,560)+R('cocuk_tank',545,275,500),
  on:y('M-2000 880Q500 830 3000 880V2500H-2000Z','#4C5F41')+
   /* gövde, önden */ y('M70 740L190 650H810L930 740V840H70Z','#5F7440','stroke="#2F3B22" stroke-width="8" stroke-linejoin="round"')+y('M190 650H810L840 676H160Z','#748B50')+
   k(20,730,170,190,'#2B2F2C',26)+k(810,730,170,190,'#2B2F2C',26)+dizi(5,function(i){return k(20,748+i*34,170,14,'#4A504B',4)+k(810,748+i*34,170,14,'#4A504B',4);})+
   d(268,752,26,'#FFE9A8','stroke="#2F3B22" stroke-width="8"')+d(732,752,26,'#FFE9A8','stroke="#2F3B22" stroke-width="8"')+
   k(400,712,200,74,'#4E6035',14)+'<text x="500" y="766" font-size="50" font-weight="800" fill="#F2EBCF" text-anchor="middle">01</text>'+
   dizi(8,function(i){return d(215+i*81.5,824,6,'#2F3B22');})};},

 uzay:function(){return {renk:'#141B3A',yazi:'Kalkışa hazır mısın?',
  ark:k(-2000,-2000,5000,5000,'#141B3A')+dizi(110,function(i){return d(30+(i*617)%940,150+(i*389)%590,1.5+i%4,i%7?'#FFFFFF':'#FFD98A','opacity="'+(.4+(i%5)*.12)+'"');})+
   '<g transform="translate(852 250) scale(.62)">'+d(0,0,120,'#D9824A')+y('M-113 -40q110 40 226 0M-118 18q118 44 236 0','','stroke="#B9652F" stroke-width="16"')+'<g transform="rotate(-14)"><ellipse rx="190" ry="36" fill="none" stroke="#F2D3A2" stroke-width="15"/></g>'+y('M-119 -14A120 120 0 0 1 117 -28Q10 -2 -119 -14Z','#D9824A')+'</g>'+
   d(110,190,62,'#C9D1DC')+d(90,175,13,'#A9B3C2')+d(130,210,18,'#A9B3C2')+d(122,158,8,'#A9B3C2')+
   /* pencere çerçevesi */ y('M-2000 -2000H3000V3000H-2000ZM60 140Q30 140 24 170L-60 760H1060L976 170Q970 140 940 140Z','#3B4668','fill-rule="evenodd" ')+y('M60 140Q30 140 24 170L-60 760H1060L976 170Q970 140 940 140Z','','stroke="#8C9AC4" stroke-width="14"'),
  kisi:R('baba_uzay',90,225,560)+R('cocuk_uzay',545,305,480)+cam(364,372,196)+cam(708,428,152),
  on:y('M-2000 800L-100 730Q500 660 1100 730L3000 800V3000H-2000Z','#59668F')+y('M-2000 800L-100 730Q500 660 1100 730L3000 800','','stroke="#8C9AC4" stroke-width="12"')+
   k(370,745,260,130,'#0E1530',16)+y('M390 840L450 800 500 822 560 775 610 790','','stroke="#6FE3C4" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"')+
   dizi(4,function(i){return d(120+i*62,810-i*8,20,['#E4572E','#F3C04B','#6FE3C4','#7FC8E8'][i],'stroke="#2B3557" stroke-width="7"');})+
   k(690,800,30,60,'#2B3557',8)+d(705,795,20,'#E4572E')+k(770,790,130,16,'#2B3557',8)+k(770,824,130,16,'#2B3557',8)+k(800,782,20,32,'#F3C04B',6)+k(850,816,20,32,'#F3C04B',6)};},

 kale:function(){return {renk:'#5FA9D6',yazi:'Bugün kim gol atacak?',
  ark:k(-2000,-2000,5000,4000,'#7CC0E6')+k(-2000,330,5000,240,'#3E5A73')+dizi(170,function(i){return d(-1100+(i%57)*56+(i%2)*14,362+Math.floor(i/57)*62,17,['#E8B48F','#C98F66','#F0C9A8','#A86F4B'][i*7%4])+k(-1122+(i%57)*56+(i%2)*14,382+Math.floor(i/57)*62,44,34,['#D94F3D','#F3C04B','#F6F1E4','#2F7FC1','#3E8E5A'][i*11%5],12);})+
   k(-2000,560,5000,60,'#24405A')+dizi(10,function(i){return k(-2000+i*500,620,250,2000,'#4C9A4F')+k(-1750+i*500,620,250,2000,'#57A85A');})+
   '<g stroke="#FFFFFF" stroke-width="3" opacity=".75">'+dizi(21,function(i){return '<path d="M'+(40+i*46)+' 190V720"/>';})+dizi(12,function(i){return '<path d="M40 '+(190+i*46)+'H960"/>';})+'</g>'+
   y('M34 730V184H966V730','','stroke="#FFFFFF" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"'),
  kisi:R('baba_futbol',60,215,560)+R('cocuk_futbol',510,295,500),
  on:k(-2000,765,5000,2000,'#4C9A4F')+k(-2000,765,5000,12,'#FFFFFF')+
   '<g>'+k(-30,690,1060,150,'#1F4E79',10)+k(-30,690,1060,16,'#F3C04B')+dizi(5,function(i){return y('M'+(110+i*195)+' 733l9 20 22 2-16 15 5 22-20-12-20 12 5-22-16-15 22-2Z','#F3C04B');})+'</g>'+top5(500,828,60)};},

 dostlar:function(){return {renk:'#8CCBE8',yazi:'Hadi oynayalım!',
  ark:k(-2000,-2000,5000,4000,'#9AD3EC')+d(150,160,64,'#FFD766')+y('M560 210q10 -52 66 -46 34 -50 86 -12 56 -8 58 40 40 6 32 40H548q-20 -14 12 -22Z','#FFFFFF')+y('M-420 240q10 -52 66 -46 34 -50 86 -12 56 -8 58 40 40 6 32 40H-432q-20 -14 12 -22Z','#FFFFFF')+
   y('M-2000 600Q-700 430 200 560T3000 520V2500H-2000Z','#7DBB6A')+
   [[-420,480],[-170,520],[1130,500],[1400,470],[30,500],[955,480]].map(function(p){return k(p[0]-16,p[1],32,190,'#7A5230')+d(p[0],p[1]-50,95,'#3F8A4D')+d(p[0]-58,p[1]+5,64,'#4B9A58')+d(p[0]+60,p[1]+2,68,'#36793F');}).join('')+k(-2000,690,5000,2000,'#69AC58'),
  kisi:R('baba_park',60,200,560)+R('cocuk_park',560,280,490),
  on:dizi(44,function(i){return d(-1050+i*72,748+(i%3)*7,54,i%2?'#3F8A4D':'#4B9A58');})+k(-2000,750,5000,90,'#3F8A4D')+dizi(60,function(i){return d(-1050+i*52,782+(i*31)%46,7,'#5DB06B');})+y('M-2000 835Q500 815 3000 835V2600H-2000Z','#6DB35C')+R('dokuz',90,560,330)+R('mirmir',690,610,285)+
   dizi(12,function(i){var x=-520+i*190+(i*37)%60,yy=880+(i*29)%50;return dizi(5,function(j){var t=j*72*Math.PI/180;return d((x+Math.cos(t)*11).toFixed(1),(yy+Math.sin(t)*11).toFixed(1),8,i%2?'#FFFFFF':'#FFB3C1');})+d(x,yy,7,'#F3C04B');})};},

 balon:function(){return {renk:'#6DB7E0',yazi:'Rüzgâr bizi nereye götürsün?',
  ark:gec('gb','#4E9FD0','#CFEAF5')+k(-2000,-2000,5000,2010,'#4E9FD0')+k(-2000,0,5000,1000,'url(#gb)')+k(-2000,990,5000,2000,'#CFEAF5')+
   y('M-560 420q14 -60 78 -52 40 -58 100 -14 66 -8 68 46 46 8 36 46H-572q-24 -16 12 -26ZM960 330q14 -60 78 -52 40 -58 100 -14 66 -8 68 46 46 8 36 46H948q-24 -16 12 -26Z','#FFFFFF')+
   y('M-2000 900L-800 740-300 880 200 760 700 890 1200 730 3000 900V3000H-2000Z','#6FA56B')+y('M-2000 960Q500 860 3000 960V3000H-2000Z','#5B9359')+
   /* balonun alt kısmı ve ipler */ y('M-320 -900H1320Q1320 -60 640 130H360Q-320 -60 -320 -900Z','#D94F3D')+y('M-40 -900H1040Q1040 -60 590 130H410Q-40 -60 -40 -900Z','#F3C04B')+y('M250 -900H750Q750 -60 540 130H460Q250 -60 250 -900Z','#D94F3D')+k(352,122,296,22,'#8A5A33',8)+
   y('M365 144L110 720M635 144L890 720','','stroke="#6B4527" stroke-width="9"')+k(455,144,90,26,'#59636B',8),
  kisi:R('baba_balon',90,235,540)+R('cocuk_balon',465,300,490),
  on:y('M60 725H940L890 1010Q885 1040 855 1040H145Q115 1040 110 1010Z','#B97A44','stroke="#7A4B26" stroke-width="8"')+
   dizi(4,function(i){return dizi(9,function(j){return (i+j)%2?k(100+j*89,775+i*56,80,40,'#A56935',8):'';});})+k(38,700,924,46,'#8A5A33',23)}; }
};
var SIRA=['tank','kale','uzay','dostlar','balon'];
var OZEL=[{ad:'yilbasi',bas:'12-21',son:'01-10'}];           /* her yıl bu günler arasında */
function haftaSahnesi(t){
  var g=('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2),i,o;
  for(i=0;i<OZEL.length;i++){o=OZEL[i];if(o.bas<=o.son?(g>=o.bas&&g<=o.son):(g>=o.bas||g<=o.son))return o.ad;}
  var h=Math.round((Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())-Date.UTC(2027,0,11))/864e5);   /* 11.01.2027 pazartesi */
  return SIRA[((Math.floor(h/7)%SIRA.length)+SIRA.length)%SIRA.length];
}
var sor=/[?&]giris=([a-z]+)/.exec(location.search),deneme=sor&&SAHNE[sor[1]]?sor[1]:'';
var uyg=navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
var gordu=false;try{gordu=sessionStorage.getItem('giris')==='1';}catch(e){}
var tamam,G=window.GIRIS={acik:false,git:'',bitti:new Promise(function(r){tamam=r;}),haftaSahnesi:haftaSahnesi,sahneler:Object.keys(SAHNE)};
if(!deneme&&(!uyg||gordu||Date.now()<1798441200000)){   /* 28.12.2026 10.00'dan önce çıkmaz */
  tamam();return;}
try{sessionStorage.setItem('giris','1');}catch(e){}

var s=SAHNE[deneme||haftaSahnesi(new Date())](),el=document.createElement('div'),cerceve=document.createElement('div'),kapandi=false,sayac;
G.acik=true;
el.id='giris';el.setAttribute('role','button');el.setAttribute('tabindex','0');el.setAttribute('aria-label',s.yazi+' Geçmek için dokun.');
el.style.cssText='position:fixed;inset:0;z-index:2147483000;background:'+s.renk+';opacity:1;transition:opacity .45s ease;cursor:pointer;overflow:hidden;touch-action:manipulation;-webkit-user-select:none;user-select:none;outline:none';
cerceve.style.cssText='position:absolute;inset:0';el.appendChild(cerceve);
function ciz(){
  /* 1000 x 900'lük güvenli alan hep tam görünür; ekranın fazlası arka planla dolar */
  var W=innerWidth||1000,H=innerHeight||900,o=Math.min(W/1000,H/900),w=W/o,h=H/o,yy=(900-h)*.62;
  cerceve.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true" viewBox="'+[(1000-w)/2,yy,w,h].join(' ')+'" preserveAspectRatio="xMidYMid slice" style="display:block" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">'+
    s.ark+s.kisi+s.on+
    '<text x="500" y="'+Math.min(98,Math.max(98-(h-900)*.3,yy+150))+'" text-anchor="middle" font-size="62" font-weight="800" fill="#FFFFFF" stroke="#1B2530" stroke-width="12" stroke-linejoin="round" paint-order="stroke">'+s.yazi+'</text></svg>';
}
function kapat(){if(kapandi)return;kapandi=true;clearTimeout(sayac);removeEventListener('resize',ciz);if(G.git){location.replace(G.git);return;}el.style.opacity='0';el.style.pointerEvents='none';setTimeout(function(){el.remove();G.acik=false;tamam();},470);}
G.kapat=kapat;ciz();document.body.appendChild(el);addEventListener('resize',ciz);
var acildi=Date.now();
el.addEventListener('click',function(){if(Date.now()-acildi>400)kapat();});
el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '||e.key==='Escape'){e.preventDefault();kapat();}});
if(!deneme){
  /* süre, resimler gelince başlar; gelmezse de ekran en çok 6 saniye durur */
  var im=[].map.call(el.querySelectorAll('image'),function(q){return new Promise(function(r){var i=new Image();i.onload=i.onerror=r;i.src=q.getAttribute('href');});});
  sayac=setTimeout(kapat,6000);
  Promise.all(im).then(function(){if(kapandi)return;clearTimeout(sayac);sayac=setTimeout(kapat,SURE);});
}
})();
