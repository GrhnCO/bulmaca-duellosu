/* "Hata Avcısı" ekranı (28.12): Tofita-san'ın bulduğu hatayı ve oyunda neyin düzeldiğini anlatır, onu kutlar.
   Yeni buluş eklemek: LISTE'nin sonuna bir satır, istenirse ortak/bulus/ içine iki resim. Oyun açılınca görülmemiş olanlar sırayla bir kez çıkar.
   Oyunda: BULUS.yeni('tank3d', {ses:f, dene:f, bitti:f}) ; hepsini yeniden göstermek: BULUS.hepsi('tank3d', {...}).
   İsteğe bağlı alanlar: kapak, baslik, sol, ov (sözler), cal (ekranı kapatmadan ses çalan düğme; oyun o.cal verir). o.dokun: belge düzeyinde dokunmayı kesen oyunlarda düğmeler çalışsın.
   Baba oynarken kendiliğinden çıkmaz ve görüldü sayılmaz. Para vermez, ceza yok. */
(function(){
'use strict';
var LISTE = [
  {id:'heli-kutu', oyun:'tank3d', gordun:'Helikopter havadayken yerdeki kutular kırılıyordu.', simdi:'Helikopter kutuların üstünden uçuyor. Vurursan kutu kırılıyor, altın çıkıyor.', resim:'kutu', dene:'Helikopterle dene'},
  {id:'korna', oyun:'kamyon', kapak:'Kamyonun kornasını beğenmemiştin. Bak ne oldu!', baslik:'Söyledin, değişti!', sol:'Sen söyledin', gordun:'Kamyonun eski kornası hoşuna gitmedi.', simdi:'Artık babanın otobüsünün kornası çalıyor!', ov:'Dikkatli dinledin ve söyledin. Oyun senin sayende güzelleşti!', resim:'korna', cal:'Kornayı çal'}
];
/* bugünkü iki buluş 28.12.2026 saat 10.00'da (Türkiye) görünür; öncesinde çıkmaz, görüldü sayılmaz */
function erken(){ return Date.now() < 1798441200000; }
var A = 'bd_bulus', kok = (document.currentScript.src||'').replace(/bulus\.js.*$/, 'bulus/'), acik = null;
function oku(){ try { return JSON.parse(localStorage.getItem(A)||'{}')||{}; } catch(e){ return {}; } }
function gordu(id){ var o = oku(); if (!o[id]) o[id] = Date.now(); try { localStorage.setItem(A, JSON.stringify(o)); } catch(e){} }
function baba(){ return !!(window.OYUNCU && OYUNCU.simdi === 'baba'); }
function liste(oyun){ return LISTE.filter(function(b){ return b.oyun === oyun; }); }
var CSS = '#bulus{position:fixed;inset:0;z-index:60;background:#7C868D;color:#22282c;overflow:auto;-webkit-overflow-scrolling:touch;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-align:center}'
 +'#bulus canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}#bulus .bo{min-height:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:max(14px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom))}'
 +'#bulus .bp{position:relative;z-index:2;background:#E9E3D4;border-radius:22px;padding:20px 22px;max-width:860px;width:100%;box-sizing:border-box}#bulus h2{margin:2px 0 10px;font-size:clamp(26px,4.6vmin,40px);font-weight:900}#bulus p{margin:8px auto;font-size:clamp(18px,2.9vmin,24px);font-weight:700;line-height:1.35;max-width:640px}'
 +'#bulus .bi{display:flex;gap:14px}#bulus .bk{flex:1 1 0;min-width:0;background:#fff;border-radius:16px;overflow:hidden;border:4px solid #8b8576;font-size:clamp(17px,2.6vmin,22px);font-weight:700;line-height:1.3}#bulus .bk.y{border-color:#3F7D46}#bulus .bk img{display:block;width:100%;aspect-ratio:510/390;max-height:36vh;object-fit:cover}#bulus .bk b{display:block;padding:8px 8px 0;font-size:1.15em;font-weight:900;color:#5c5646}#bulus .bk.y b{color:#2f6637}#bulus .bk span{display:block;padding:2px 10px 12px}'
 +'#bulus .bb{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}#bulus svg{width:clamp(76px,15vmin,120px);height:auto;display:block;margin:0 auto}#bulus .kc svg{width:clamp(52px,9vmin,72px)}@media(max-width:560px){#bulus .bp{padding:16px 12px}#bulus .bi{gap:8px}}@media(max-height:480px){#bulus .kc svg{display:none}#bulus .bp{padding:8px 14px}#bulus .bk img{max-height:27vh}#bulus p{margin:4px auto}#bulus .bb{margin-top:2px}}';
/* rozet: büyüteç ve yıldız */
var ROZET = '<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="76" y="72" width="18" height="46" rx="8" transform="rotate(-42 85 82)" fill="#7a4a24"/><circle cx="52" cy="50" r="42" fill="#C7622B"/><circle cx="52" cy="50" r="33" fill="#DCE6E4"/><path d="M52 25l7.6 16 17.4 2.2-12.8 12 3.3 17.3L52 64l-15.5 8.5 3.3-17.3L27 43.2 44.4 41z" fill="#E2B23C"/></svg>';
function ekran(ic){ var d = document.getElementById('bulus'); if (!d){ var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); d = document.createElement('div'); d.id = 'bulus'; document.body.appendChild(d); } d.innerHTML = '<canvas></canvas><div class="bo">'+ic+'</div>'; d.scrollTop = 0; return d; }
/* renkli kâğıtlar: bir kez, yavaş ve soluk renkle düşer (yanıp sönme yok) */
function kagit(q){ var c = q.getContext('2d'), w = q.width = innerWidth, h = q.height = innerHeight, R = ['#C7622B','#3F7D46','#4F7F9B','#B9973F','#8A6A9A'], k = [], t0 = 0; for (var i=0;i<(w < h ? 34 : 50);i++) k.push({x:Math.random()*w, y:-20-Math.random()*h*.9, v:80+Math.random()*50, s:8+Math.random()*7, a:Math.random()*6, va:(Math.random()-.5)*1.5, r:R[i%5]});
  requestAnimationFrame(function f(t){ if (!q.isConnected) return; var dt = Math.min(.05, t0 ? (t-t0)/1000 : 0), kal = 0; t0 = t; c.clearRect(0, 0, w, h); k.forEach(function(p){ p.y += p.v*dt; p.a += p.va*dt; if (p.y > h+20) return; kal++; c.save(); c.translate(p.x+Math.sin(p.a)*12, p.y); c.rotate(p.a); c.fillStyle = p.r; c.fillRect(-p.s/2, -p.s/3, p.s, p.s*.66); c.restore(); }); if (kal) requestAnimationFrame(f); }); }
function dokun(d){ if (d.dk) return; d.dk = 1; ['touchstart','touchmove'].forEach(function(t){ d.addEventListener(t, function(e){ e.stopPropagation(); }, {passive:true}); }); }
function goster(L, o, yeni){ o = o||{}; if (!L.length || acik) return false; acik = L.slice(); var i = 0;
  function kapat(f){ var d = document.getElementById('bulus'); if (d) d.remove(); acik = null; if (f) f(); else if (o.bitti) o.bitti(); }
  function kart(){ var b = L[i], son = i === L.length-1, dn = b.dene && o.dene && (!o.denenir || o.denenir(b.id));
    var d = ekran('<div class="bp kc">'+ROZET+'<h2>'+(b.baslik||'Haklıydın Tofita-san!')+'</h2><div class="bi"><div class="bk"><img alt="" src="'+kok+b.resim+'-once.jpg"><b>'+(b.sol||'Sen gördün')+'</b><span>'+b.gordun+'</span></div><div class="bk y"><img alt="" src="'+kok+b.resim+'-simdi.jpg"><b>Şimdi</b><span>'+b.simdi+'</span></div></div><p>'+(b.ov||'Dikkatli baktın, fark ettin, söyledin. Oyun senin sayende düzeldi!')+'</p><div class="bb">'+(dn ? '<button class="ana" data-d>'+b.dene+'</button>' : '')+(b.cal && o.cal ? '<button data-c>'+b.cal+'</button>' : '')+'<button class="'+(dn ? '' : 'ana')+'" data-t>'+(son ? 'Tamam' : 'Sıradaki')+'</button></div></div>');
    [].forEach.call(d.querySelectorAll('img'), function(m){ m.onerror = function(){ m.remove(); }; });
    gordu(b.id); if (o.ses) o.ses(); kagit(d.firstChild);
    if (o.dokun) dokun(d); var cd = d.querySelector('[data-c]'); if (cd) cd.onclick = function(){ o.cal(b.id); };
    d.querySelector('[data-t]').onclick = function(){ if (son) kapat(); else { i++; kart(); } }; if (dn) d.querySelector('[data-d]').onclick = function(){ kapat(function(){ o.dene(b.id); }); }; }
  if (!yeni){ kart(); return true; }
  /* önce kapak: dokunuş olmadan tablet ses çalmaz */
  var kp = ekran('<div class="bp" style="max-width:560px">'+ROZET+'<h2>Hata Avcısı Tofita-san!</h2><p>'+(L[0].kapak||'Oyunda bir hata bulmuştun. Bak ne oldu!')+'</p><div class="bb"><button class="ana" data-a>Göster</button></div></div>'); if (o.dokun) dokun(kp); kp.querySelector('[data-a]').onclick = kart; return true; }
window.BULUS = {
  yeni:function(oyun, o){ if (erken() || baba()) return false; var g = oku(); return goster(liste(oyun).filter(function(b){ return !g[b.id]; }), o, true); },
  hepsi:function(oyun, o){ return goster(liste(oyun), o, false); },
  ilk:function(oyun, o){ return goster(liste(oyun), o, true); },
  gorulen:function(oyun){ if (erken()) return 0; var g = oku(); return liste(oyun).filter(function(b){ return g[b.id]; }).length; },
  acik:function(){ return !!acik; }
};
})();
