/* Ek oyunlarda her ekranda aynı yerde duran çıkış düğmesi. Oyun isterse window.CIKIS_SOR ile önce sorar (true dönerse hemen çıkılmaz). */
(function(){
if(typeof document==='undefined')return;
var st=document.createElement('style');
st.textContent='#cikB{position:fixed;left:max(10px,env(safe-area-inset-left));top:max(8px,env(safe-area-inset-top));z-index:30;margin:0;width:auto;min-height:48px;font:800 19px/1.1 system-ui,-apple-system,"Segoe UI",sans-serif;padding:10px 16px;border:3px solid #fff;border-radius:16px;background:#C2410C;color:#fff;box-shadow:0 3px 10px rgba(60,30,10,.35);cursor:pointer;touch-action:manipulation}'+
'#cikP{position:fixed;inset:0;z-index:40;background:rgba(50,35,25,.45);display:flex;align-items:center;justify-content:center;padding:16px}#cikP>div{background:#fff;color:#3E2723;border-radius:22px;padding:20px;max-width:420px;width:100%;text-align:center;font:700 20px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif}#cikP button{display:block;width:100%;margin:12px 0 0;padding:14px;border:0;border-radius:16px;font:800 21px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;background:#2E7D32;box-shadow:none}#cikP button.c{background:#C2410C}';
document.head.appendChild(st);
function cik(){location.href='../';}
var b=document.createElement('button');b.id='cikB';b.type='button';b.textContent='⬅ Oyundan çık';
b.onclick=function(){if(window.CIKIS_SOR&&window.CIKIS_SOR())return;cik();};
document.body.appendChild(b);
window.CIKIS={cik:cik,goster:function(v){b.style.display=v?'':'none';},sor:function(yazi){if(document.getElementById('cikP'))return;var d=document.createElement('div');d.id='cikP';d.innerHTML='<div role="dialog" aria-label="Oyundan çık"><div></div><button type="button">▶ Oyuna devam</button><button type="button" class="c">⬅ Oyundan çık</button></div>';d.querySelector('[role] div').textContent=yazi;var B=d.querySelectorAll('button');B[0].onclick=function(){d.remove();};B[1].onclick=cik;document.body.appendChild(d);}};
})();
