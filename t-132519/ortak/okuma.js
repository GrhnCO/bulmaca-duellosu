/* Okumaya teşvik (28.12): yazılar artık sesli okunmaz. Ekrandaki yazının başında yeterince duran çocuğa Dokuz ya da Mırmır
   ara sıra kısa bir söz söyler. Yalnız süreye bakılır: gerçekten okuduğunu kanıtlamaz, bu yüzden puan ve anahtar vermez.
   Çabuk geçene hiçbir şey denmez. Söz doğru/yanlış fark etmeden gelir, seslendirilmez.
   OKU.bas(yazi)  yazı ekrana gelince · OKU.bitti() yazıdan çıkınca, gerekiyorsa üstte balon gösterir
   OKU.yeter(ms,yazi) süre yetti mi · OKU.sira() sırası geldiyse {k,ad,m,resim}, yoksa null (ilk seferde, sonra her üçte bir) */
(function(){
'use strict';
var KOK='';try{KOK=document.currentScript.src.replace(/[^\/]*$/,'');}catch(e){}
var KISI={dokuz:{ad:'Dokuz',resim:KOK+'dokuz.webp'},mirmir:{ad:'Mırmır',resim:KOK+'mirmir.webp'}};
var SOZ=[['dokuz','Hav! Güzel gidiyor, böyle devam.'],['mirmir','Kendin okuyorsun, aferin sana.'],['dokuz','Acele etmedin, bu iyi oldu.'],['mirmir','Sakin sakin baktın, güzel gidiyor.'],['dokuz','Okudukça daha kolay geliyor, değil mi?'],['mirmir','Mırr, seninle okumak güzel.']];
var say=0,no=0,bas=0,yazi='',zam=0;
function kelime(t){return String(t||'').replace(/<[^>]*>/g,' ').split(/\s+/).filter(function(x){return /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(x);}).length;}
/* Eşik düşük tutuldu ki yavaş okuyan da hızlı okuyan da duysun: kelime başına 0,3 sn, en az 2,5, en çok 15 sn */
function sinir(t){return Math.min(15000,Math.max(2500,kelime(t)*300));}
function yeter(ms,t){return ms>=sinir(t);}
function sira(){if(say++%3)return null;var s=SOZ[no++%SOZ.length],k=KISI[s[0]];return {k:s[0],ad:k.ad,m:s[1],resim:k.resim};}
function satir(o){return '<div class="okuS" style="display:flex;gap:10px;align-items:center;justify-content:center;margin:8px 0;font-size:19px;font-weight:700"><img src="'+o.resim+'" alt="" width="52" height="52" style="border-radius:50%;flex:none"><span>'+o.ad+': '+o.m+'</span></div>';}
function goster(o){var e=document.getElementById('okuB');if(e)e.remove();clearTimeout(zam);e=document.createElement('div');e.id='okuB';e.setAttribute('role','status');
 e.style.cssText='position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9200;width:max-content;max-width:92vw;box-sizing:border-box;padding:2px 18px;border-radius:20px;background:#fffdf7;color:#3a2418;border:2px solid #e8c9a8;font-family:system-ui,-apple-system,sans-serif;pointer-events:none;opacity:0;transition:opacity .4s';
 e.innerHTML=satir(o);document.body.appendChild(e);void e.offsetWidth;e.style.opacity=1;zam=setTimeout(function(){e.style.opacity=0;setTimeout(function(){e.remove();},450);},3800);}
/* Okuma süresi (28.12): kendiliğinden kaybolan yazı, yavaş okuyan bitirmeden gitmez.
   Hız ölçülmedi, yavaş bir 2. sınıf okuru varsayıldı: 1 sn + kelime başına 0,8 sn. Değiştirmek için yalnız KEL ve ILK.
   OKU.sure(yazi)            gereken saniye
   OKU.hat(goster,gizle)     tek satırlık oyun yazısı: okunmadan yenisi gelirse sırada bekler. h.yaz(t,sn) sn=0 ise kalır · h.adim(dt) · h.sil()
   OKU.konus(g,kim,soz,sn)   koşu oyununun balonu (g.balon) · OKU.konusAdim(g,dt) · OKU.konusuyor(g) balon daha okunmadı ya da sırada söz var
   OKU.bekle(yazi,ms,f)      yazı okununca f; ekrana dokunan beklemez */
var ILK=1,KEL=.8,ACIL=/^Dikkat|^Dur |üstünden atla|(^|\s)kaç!/i;
function sure(t){return ILK+KEL*String(t||'').replace(/<[^>]*>/g,' ').split(/\s+/).filter(function(x){return /[0-9A-Za-zÇĞİÖŞÜçğıöşü]/.test(x);}).length;}
function hat(goster,gizle){var su=null,sira=null;
 function ac(o){su=o;o.gec=0;o.oku=sure(o.t);sira=null;goster(o.t);}
 return {yaz:function(t,sn){var o={t:t,sn:sn||0,yas:0};if(su&&su.t===t){su.sn=sn?su.gec+sn:0;return;}
   if(!su||su.gec>=su.oku||ACIL.test(t))ac(o);else if(!(sira&&!sira.sn&&o.sn))sira=o;},
  adim:function(dt){if(!su)return;su.gec+=dt;if(sira){sira.yas+=dt;if(sira.sn&&sira.yas>6)sira=null;}
   if(su.gec<su.oku)return;if(sira)ac(sira);else if(su.sn&&su.gec>=su.sn){su=null;gizle();}},
  sil:function(){su=sira=null;gizle();}};}
function konusuyor(g){return !!(g.balon&&g.balon.gec<g.balon.oku||g.balonS&&g.balonS.length);}
function konus(g,k,m,s){var o=sure(m),b={k:k,m:m,t:Math.max(s,o),oku:o,gec:0,yas:0};if(!g.balon)g.balonS=[];
 /* s>=10: oyuncunun hemen yapacağı iş. Yoldan geçen (h0, d1) meşgulken konuşmaz */
 if(g.balon&&g.balon.gec<g.balon.oku&&s<10&&!ACIL.test(m)){if(/^[hd]\d/.test(k))return;g.balonS=(g.balonS||[]).concat(b).slice(-2);return;}
 g.balonS=[];g.balon=b;}
function konusAdim(g,dt){var S=g.balonS=(g.balonS||[]).filter(function(b){b.yas+=dt;return b.yas<(b.oku<3?2.5:8);}),b=g.balon;
 if(b){b.gec=(b.gec||0)+dt;b.t-=dt;if(b.t<=0||S.length&&b.gec>=b.oku)g.balon=null;}
 if(!g.balon&&S.length)g.balon=S.shift();}
function bekle(t,ms,f){var bit=false,t0=Date.now(),z=setTimeout(son,Math.max(ms,sure(t)*1000));
 function son(){if(bit)return;bit=true;clearTimeout(z);document.removeEventListener('pointerup',dok,true);f();}
 function dok(){if(Date.now()-t0>600)son();}
 document.addEventListener('pointerup',dok,true);return function(){bit=true;clearTimeout(z);document.removeEventListener('pointerup',dok,true);};}
window.OKU={sure:sure,hat:hat,konus:konus,konusAdim:konusAdim,konusuyor:konusuyor,bekle:bekle,yeter:yeter,sinir:sinir,sira:sira,satir:satir,goster:goster,
 bas:function(t){yazi=t;bas=Date.now();},
 bitti:function(){if(!bas)return false;var ok=yeter(Date.now()-bas,yazi);bas=0;var o=ok&&sira();if(o)goster(o);return !!o;}};
})();
