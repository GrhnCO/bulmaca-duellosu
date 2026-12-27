/* Bütün oyunlarda ortak süre ve oynayış kaydı. Çocuğun ekranında hiçbir şey göstermez; özet yalnız şifreli raporda görünür.
   Oyunlara ayrıca takılmaz: ortak/cikis.js bu dosyayı kendisi yükler, durumu aşağıdaki OKUR listesinden okur.
   Yeni oyun ya da daha doğru bilgi için oyun şunu tanımlar (OKUR'dan önce gelir), saniyede bir çağrılır, hiçbir şeyi değiştirmemeli:
     MOLA.durum=function(){return {
       d:nesne,        // sürmekte olan deneme: her yeni başlangıçta BAŞKA bir nesne ya da sayı; deneme yoksa null
       b:'3',          // bölüm adı ya da numarası
       bit:false,      // bu deneme sonuna kadar bitti mi
       il:40,          // isteğe bağlı: bölümün yüzde kaçında
       kz:120,hc:50,   // isteğe bağlı: oyunun başından beri toplam kazanılan ve harcanan (fark burada alınır)
       ek:{isabet:8}   // isteğe bağlı: denemenin kısa ayrıntıları
     };};
   Kayıt (bd_sure = {oyuncu:[...]}): id, o oyun, g gün, b başlangıç, e son an, s oynanan sn, mn menü/garaj sn, dr duraklatma sn, bo boşta sn,
     dn duraklatma sayısı, n deneme sayısı, t biten deneme, k son bölüm, il yüzde, y nerede bıraktı, kz, hc, c cihaz türü, dd denemeler [bölüm, sn, bitti, yüzde, ek].
   Ekran arkadayken hiçbir süre işlemez. 90 sn dokunulmazsa "boşta" sayılır. */
(function(root){
'use strict';
var SON=1500,AYRINTI=250;
function top(r){return (r.s||0)+(r.mn||0)+(r.dr||0)+(r.bo||0);}
/* iki listeyi birleştirir: aynı kaydın uzun olanı kalır; çok eskilerin deneme ayrıntısı atılır, süreleri kalır */
function birles(a,b){var m={};(a||[]).concat(b||[]).forEach(function(r){if(!r||!r.id||!r.o)return;var x=m[r.id];if(!x||top(r)>top(x)||(top(r)===top(x)&&!x.dd&&r.dd))m[r.id]=r;});
 var L=Object.keys(m).map(function(k){return m[k];}).sort(function(p,q){return p.b-q.b||(p.id<q.id?-1:1);}).slice(-SON);
 return L.map(function(r,i){if(i>=L.length-AYRINTI||!r.dd)return r;var o={};for(var k in r)if(k!=='dd')o[k]=r[k];return o;});}
function gun(t){var d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
var AD={bulmaca:'Bulmaca Düellosu',tank:'Tank Ustası',tank3d:'Tank Ustası 3B',kamyon:'Canavar Kamyon',kamyon3d:'Canavar Kamyon 3B',araba:'Akıllı Araba Kupası',madeni:'Dedektif Madeni',maden3d:'Büyük Kazı',kosu:'Koş Tofita-san!',sehir:'Şehir Yarışı',kasi:'Kaşı Kaşı!'};
/* gün ve hafta (pazartesiden beri) toplamları */
function ozet(L,simdi){simdi=simdi||Date.now();var d=new Date(simdi);d.setHours(0,0,0,0);var bg=d.getTime(),h=new Date(bg);h.setDate(h.getDate()-(h.getDay()+6)%7);var hb=h.getTime();
 var o={bugun:0,hafta:0,oyun:{},gunler:[]};
 for(var i=6;i>=0;i--){var x=new Date(bg);x.setDate(x.getDate()-i);o.gunler.push({t:x.getTime(),g:gun(x.getTime()),s:0});}
 (L||[]).forEach(function(r){var s=r.s||0,k=o.oyun[r.o]||(o.oyun[r.o]={o:r.o,bugun:0,hafta:0,hep:0,n:0,t:0,son:null});k.hep+=s;
  if(r.b>=bg){o.bugun+=s;k.bugun+=s;}if(r.b>=hb){o.hafta+=s;k.hafta+=s;k.n+=r.n||0;k.t+=r.t||0;}if(!k.son||r.b>k.son.b)k.son=r;
  o.gunler.forEach(function(q){if(q.g===r.g)q.s+=s;});});
 o.liste=Object.keys(o.oyun).map(function(k){return o.oyun[k];}).sort(function(p,q){return q.hafta-p.hafta||q.hep-p.hep;});return o;}

var SURE={birles:birles,ozet:ozet,AD:AD,gun:gun,top:top};
root.SURE=SURE;if(typeof module!=='undefined'&&module.exports)module.exports=SURE;
if(typeof document==='undefined')return;

function al(k,v){try{var x=JSON.parse(localStorage.getItem(k)||'null');return x==null?v:x;}catch(e){return v;}}
function yaz(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
var ONEK='bdc_sure_s_';
/* sayfadan çıkarken yarım yazılan kayıtlar burada ana listeye geçer; yazılamadan silinmez */
function topla(haric){try{var A=al('bd_sure',{}),sil=[],yeni=al('bdc_surek',{});
 for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(!k||k.indexOf(ONEK)!==0||k===haric)continue;var r=al(k,null);sil.push(k);if(!r||!r.id)continue;var w=r.w||'ali';delete r.w;A[w]=birles(A[w],[r]);if(yeni[r.id]==null)yeni[r.id]=-1;}
 if(sil.length&&yaz('bd_sure',A)&&yaz('bdc_surek',yeni))sil.forEach(function(k){localStorage.removeItem(k);});return A;}catch(e){return al('bd_sure',{});}}
SURE.topla=function(){return topla('');};

/* ---- oyunların durumunu okuma (yalnız okur) ---- */
var OKUR={
 kamyon:function(){var d=root.__DT.durum(),s=d.sayac,h=document.getElementById('hudBolum'),k=d.kayit,no=d.bolum&&d.bolum.no||(h?(h.textContent.match(/\d+/)||[''])[0]:'');
  return {d:s||null,b:no,bit:d.ekran==='sonuc',il:d.s&&d.bolum&&d.bolum.bitis?d.s.x/d.bolum.bitis*100:null,kz:k.kazanilan,hc:k.kazanilan-k.para,ek:s?{ez:s.ezme,tk:s.takla,al:s.altin}:null};},
 tank:function(){var d=root.TANK.durum(),o=d.oy;return {d:o||null,b:o?o.b:'',bit:d.ekran==='sonuc',il:o&&o.D?Math.max(0,o.di)/o.D.length*100:null,kz:d.K.kz,hc:d.K.hc,ek:o?{at:o.atis,is:o.isabet,kr:o.kirik,hs:o.hasar}:null};},
 araba:function(){var S=root.AY,v=S.ekran==='soru'||S.ekran==='yaris'||S.ekran==='sonuc',R=S.sonuc||[];
  return {d:v?S.plan:null,b:S.duo?'Babayla '+S.duoNo:S.bolum,bit:S.ekran==='sonuc',il:S.plan?(S.ekran==='yaris'?95:S.i/S.plan.length*90):null,ek:{so:R.length,dg:R.filter(Boolean).length,yr:S.ekran==='yaris'||S.ekran==='sonuc'?1:0}};},
 maden3d:function(){var o=root.__oyun.O,k=root.__oyun.K(),t=function(i){var e=document.getElementById(i);return e?e.textContent.replace(/\D/g,''):'';};return {d:t('asn')||null,b:t('asn'),bit:false,il:+t('asy')||0,kz:k.al,hc:k.ah,o:o};},
 kosu:function(){var b=root.BOLUM;if(!b||!b.n)return null;var y=b.biter?null:b.yarim&&b.yarim();return {d:document.getElementById('bas').hidden?b.id+'#'+b.n:null,b:b.ad,bit:!!b.biter,il:y&&b.id==='park'&&y.x?y.x/20150*100:null,ek:y?{bl:y.bal2,es:(y.topla||[]).length}:null};}
};
OKUR.kamyon3d=OKUR.kamyon;OKUR.tank3d=OKUR.tank;SURE.OKUR=OKUR;

function kimlik(){var A='abcdefghijkmnpqrstuvwxyz23456789',s='';for(var i=0;i<12;i++)s+=A[Math.floor(Math.random()*A.length)];return s;}
function cihaz(){var u=navigator.userAgent,d=navigator.maxTouchPoints>1;if(/iPad/.test(u)||(/Macintosh/.test(u)&&d)||(/Android/.test(u)&&!/Mobile/.test(u)))return 'tablet';return /iPhone|Android|Mobile/.test(u)?'telefon':'bilgisayar';}

/* oyun: klasör adı. secenek.oku: durum okuyucu, secenek.hal: 'oyun'|'menu'|'dur'|'' (sayma), secenek.kim: oyuncu */
SURE.basla=function(oyun,sec){
 sec=sec||{};var R=null,W=null,D=null,son=performance.now(),dok=Date.now(),yazT=0,anahtar=ONEK+oyun,durdu=false,kz0=null,hc0=null;
 topla('');
 function yeni(w){W=w;D=null;durdu=false;kz0=hc0=null;R={id:kimlik(),o:oyun,g:gun(Date.now()),b:Date.now(),e:Date.now(),s:0,mn:0,dr:0,bo:0,dn:0,n:0,t:0,c:cihaz(),dd:[]};}
 function hal(){if(document.hidden)return '';if(sec.hal)return sec.hal();if(document.getElementById('tgate'))return '';if(document.getElementById('cikP')||document.getElementById('vakP')||document.getElementById('dymola'))return 'dur';
  try{return root.MOLA&&root.MOLA.oyunda()?'oyun':'menu';}catch(e){return 'menu';}}
 function oku(){try{var f=root.MOLA&&root.MOLA.durum||sec.oku||OKUR[oyun];return f?f():null;}catch(e){return null;}}
 function kaydet(kapan){if(!R||top(R)<5)return;var o={};for(var k in R)o[k]=R[k];o.w=W;['s','mn','dr','bo'].forEach(function(k){o[k]=Math.round(o[k]);});
  o.dd=R.dd.slice(-40).map(function(x){var y=[x.b,Math.round(x.s),x.bit?1:0,x.il==null?null:Math.round(x.il)];if(x.ek)y.push(x.ek);return y;});if(!o.dd.length)delete o.dd;yaz(anahtar,o);yazT=Date.now();
  if(kapan&&sec.kapan)sec.kapan();}
 function tik(){var t=performance.now(),dt=Math.min(2,(t-son)/1000);son=t;var w=sec.kim?sec.kim():'ali',h=hal();
  if(!h){return;}
  if(!R||W!==w){if(R){kaydet();topla('');}yeni(w);}
  var x=oku();
  if(h==='oyun'&&Date.now()-dok>90000)R.bo+=dt;else if(h==='oyun')R.s+=dt;else if(h==='dur'){R.dr+=dt;if(!durdu)R.dn++;}else if(Date.now()-dok>90000)R.bo+=dt;else R.mn+=dt;
  durdu=h==='dur';R.e=Date.now();
  if(x){
   if(x.kz!=null&&isFinite(x.kz)){if(kz0==null){kz0=x.kz;hc0=x.hc||0;}R.kz=Math.max(0,Math.round(x.kz-kz0));R.hc=Math.max(0,Math.round((x.hc||0)-hc0));}
   if(x.d!=null&&(!D||D.d!==x.d)&&!x.bit&&h==='oyun'){D={d:x.d,b:String(x.b),s:0,bit:false,il:null,ek:null};R.dd.push(D);R.n++;}
   if(D&&x.d===D.d){D.b=String(x.b);if(h==='oyun'&&Date.now()-dok<=90000)D.s+=dt;if(x.il!=null&&isFinite(x.il))D.il=Math.max(0,Math.min(100,x.il));if(x.ek)D.ek=x.ek;if(x.bit&&!D.bit){D.bit=true;D.il=100;R.t++;}R.k=D.b;R.il=D.il==null?undefined:Math.round(D.il);R.y=D.bit?'bitti':'yarim';}
  }
  if(Date.now()-yazT>10000)kaydet();}
 ['pointerdown','pointermove','touchstart','touchmove','keydown'].forEach(function(e){root.addEventListener(e,function(){dok=Date.now();},{capture:true,passive:true});});
 document.addEventListener('visibilitychange',function(){if(document.hidden){son=performance.now();kaydet(1);}else{son=performance.now();dok=Date.now();}});
 root.addEventListener('pagehide',function(){kaydet(1);});
 root.addEventListener('pageshow',function(o){if(o.persisted){son=performance.now();dok=Date.now();R=null;topla('');}});
 setInterval(tik,1000);SURE.simdi=function(){return R;};SURE.kaydet=kaydet;
};
if(!root.SURE_ELLE){var m=location.pathname.match(/\/([^\/]+)\/(?:index\.html)?$/);if(m&&AD[m[1]]&&m[1]!=='bulmaca')SURE.basla(m[1],{kim:function(){return (root.OYUNCU&&root.OYUNCU.simdi)||'ali';}});}
})(typeof window!=='undefined'?window:this);
