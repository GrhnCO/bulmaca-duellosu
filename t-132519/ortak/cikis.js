/* Ek oyunlarda her ekranda aynı yerde duran çıkış düğmesi: sayfanın EN ALTINDA, ortada, büyük.
   (24.12: üstteki düğmeye basarken Safari'nin sekmelerine dokunuluyordu.) Oyunlar sayfasına döner.
   Oyun isterse window.CIKIS_SOR ile önce sorar (true dönerse hemen çıkılmaz).
   Oyun isterse window.CIKIS_GIZLE ile düğmeyi saklar (true dönerse görünmez; ör. sürüş sırasında). */
(function(){
if(typeof document==='undefined')return;
var ALT='calc(14px + env(safe-area-inset-bottom))';
var st=document.createElement('style');
st.textContent='#cikB{position:fixed;left:50%;transform:translateX(-50%);bottom:'+ALT+';top:auto;z-index:30;margin:0;width:auto;max-width:calc(100vw - 24px);min-height:60px;white-space:nowrap;font:800 22px/1.1 system-ui,-apple-system,"Segoe UI",sans-serif;padding:14px 28px;border:3px solid #fff;border-radius:20px;background:#1E5AA8;color:#fff;box-shadow:0 4px 12px rgba(20,30,60,.35);cursor:pointer;touch-action:manipulation}'+
'#cikB:active{transform:translateX(-50%) translateY(2px)}'+
'body.cikVar{padding-bottom:calc(100px + env(safe-area-inset-bottom))}body.cikVar .ekran{padding-bottom:calc(100px + env(safe-area-inset-bottom))}'+
'#cikP{position:fixed;inset:0;z-index:40;background:rgba(50,35,25,.45);display:flex;align-items:center;justify-content:center;padding:16px}#cikP>div{background:#fff;color:#3E2723;border-radius:22px;padding:20px;max-width:420px;width:100%;text-align:center;font:700 20px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif}#cikP button{display:block;width:100%;margin:12px 0 0;padding:14px;border:0;border-radius:16px;font:800 21px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;background:#2E7D32;box-shadow:none}#cikP button.c{background:#1E5AA8}';
document.head.appendChild(st);
function cik(){location.href='../#oyunlar';}
var b=document.createElement('button');b.id='cikB';b.type='button';b.textContent='🎮 Oyunlara dön';
b.onclick=function(){if(window.CIKIS_SOR&&window.CIKIS_SOR())return;cik();};
document.body.appendChild(b);document.body.classList.add('cikVar');
var elle=true;
function guncelle(){var g=!elle||(window.CIKIS_GIZLE&&window.CIKIS_GIZLE());b.style.display=g?'none':'';document.body.classList.toggle('cikVar',!g);}
setInterval(guncelle,250);
window.CIKIS={cik:cik,goster:function(v){elle=!!v;guncelle();},sor:function(yazi){if(document.getElementById('cikP'))return;var d=document.createElement('div');d.id='cikP';d.innerHTML='<div role="dialog" aria-label="Oyunlara dön"><div></div><button type="button">▶ Oyuna devam</button><button type="button" class="c">🎮 Oyunlara dön</button></div>';d.querySelector('[role] div').textContent=yazi;var B=d.querySelectorAll('button');B[0].onclick=function(){d.remove();};B[1].onclick=cik;document.body.appendChild(d);}};
})();
