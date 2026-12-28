/* Kayıtlar Safari'den kopyalandıktan sonra oyun Safari'de açılırsa simge hatırlatılır: iki yerde oynanırsa kayıtlar ayrılır.
   Zorlamaz, "Burada oyna" ile geçilir; tarayıcı sekmesi başına bir kez çıkar. Hiçbir kayda dokunmaz. */
(function(){
'use strict';
var uyg=navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
window.SIMGE={uyg:uyg};
if(uyg)return;
try{if(!localStorage.getItem('bdc_kopya')||sessionStorage.getItem('simge_hatirlat'))return;}catch(e){return;}
var el=document.createElement('div');el.id='simgeH';el.setAttribute('role','dialog');el.setAttribute('aria-label','Oyun artık simgede');
el.style.cssText='position:fixed;inset:0;z-index:2147482000;background:#FFF8F1;color:#3A2418;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;gap:14px;overflow:auto';
var b='font-family:inherit;font-size:19px;font-weight:700;min-height:52px;padding:12px 22px;border:0;border-radius:12px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;';
el.innerHTML='<img src="giris/simge-180.png" alt="" width="150" height="150" style="border-radius:33px"><div style="font-size:28px;font-weight:800;line-height:1.2">Oyunun artık simgede</div><div style="font-size:19px;line-height:1.4;max-width:460px">Ana ekrana dön, bu resimli <b>Oyunlarım</b> simgesine dokun. Kazandıkların orada birikiyor.</div>'+
 '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px"><a href="tasi/" style="'+b+'background:#F1E0CF;color:#3A2418">Simge yok, ekleyelim</a><button type="button" style="'+b+'background:#F1E0CF;color:#3A2418">Burada oyna</button></div>';
el.querySelector('button').onclick=function(){try{sessionStorage.setItem('simge_hatirlat','1');}catch(e){}el.remove();};
document.body.appendChild(el);
})();
