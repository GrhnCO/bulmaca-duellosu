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
window.OKU={yeter:yeter,sinir:sinir,sira:sira,satir:satir,goster:goster,
 bas:function(t){yazi=t;bas=Date.now();},
 bitti:function(){if(!bas)return false;var ok=yeter(Date.now()-bas,yazi);bas=0;var o=ok&&sira();if(o)goster(o);return !!o;}};
})();
