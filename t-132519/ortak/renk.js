/* Araç rengi: bütün oyunlarda aynı renkler, aynı görünüm, hep ücretsiz. Ana ve test kopyası birebir aynıdır.
   ARENK.pano({ad (ya da baslik), secili, kendi, liste, resim, svg, sec}) kutuyu verir: ad aracın adı, kendi aracın ilk rengi, resim(tuval) aracı çizer
   ya da svg() çizimi metin olarak verir, sec(id) dokununca çalışır ('' = kendi rengi).
   ARENK.al(oyun, arac) seçilen rengin adını, ARENK.boya(oyun, arac, kendi) renk kodunu verir; ARENK.koy(oyun, arac, id) saklar.
   Seçimler renk_<oyun> anahtarında durur; altın, garaj ve bölüm kayıtlarına dokunmaz. */
(function(){
'use strict';
var LISTE = [['kirmizi','Kırmızı','#c4473c'],['turuncu','Turuncu','#dd8a3c'],['limon','Limon','#d8c451'],['cimen','Çimen','#6aa84f'],['turkuaz','Turkuaz','#3fa9a5'],['mavi','Mavi','#4a8fd1'],['gece','Gece mavisi','#3f5c8f'],['mor','Mor','#8a6fc0'],['pembe','Pembe','#d58aa8'],['seftali','Şeftali','#e0a074'],['cikolata','Çikolata','#8a6248'],['gumus','Gümüş','#a9b0b8'],['altin','Altın','#c9a24a']];
function oku(o){ try { var j = JSON.parse(localStorage.getItem('renk_' + o)); return j && typeof j === 'object' ? j : {}; } catch(e){ return {}; } }
function bul(id){ return LISTE.filter(function(r){ return r[0] === id; })[0]; }
function al(o, a){ var id = oku(o)[a]; return bul(id) ? id : ''; }
function koy(o, a, id){ var j = oku(o); if (id) j[a] = id; else delete j[a]; try { localStorage.setItem('renk_' + o, JSON.stringify(j)); } catch(e){} }
function boya(o, a, kendi){ var r = bul(al(o, a)); return r ? r[2] : kendi; }
function yakin(a, b){ function p(h){ return [1,3,5].map(function(i){ return parseInt(h.substr(i, 2), 16); }); } a = p(a); b = p(b); return Math.abs(a[0]-b[0]) + Math.abs(a[1]-b[1]) + Math.abs(a[2]-b[2]) < 110; }
/* süs rengi yeni boyanın içinde kaybolmasın */
function sus(govde, s){ return !yakin(govde, s) ? s : yakin(govde, '#ffffff') ? '#4a5560' : '#ffffff'; }
var stil = '.rnk{box-sizing:border-box;display:flex;flex:none;align-items:center;gap:12px;width:min(760px,100%);margin:0 auto 12px;padding:10px 12px;background:#fffdf6;border-radius:18px;box-shadow:0 2px 10px rgba(40,40,30,.22);color:#2f3a44;text-align:left}'
 + '.rnk .rnkR{position:static!important;flex:none;width:clamp(96px,22%,150px)!important;height:auto!important;border-radius:12px;display:block}.rnk .rnkS{flex:1 1 0;min-width:0}.rnk .rnkB{font:800 18px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;margin:0 0 7px}'
 + '.rnk .rnkL{display:flex;flex-wrap:wrap;gap:8px}.rnk .rnkL button{all:unset;box-sizing:border-box;flex:none;width:46px;height:46px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #b9bdb6;cursor:pointer;text-align:center;font:900 24px/40px system-ui,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'
 + '.rnk .rnkL button.sc{box-shadow:0 0 0 4px #2f3a44}.rnk .rnkL button:focus-visible{outline:3px solid #1f6fd0;outline-offset:4px}@media(max-width:520px){.rnk .rnkL button{width:42px;height:42px;line-height:36px}.rnk{gap:8px;padding:8px}}'
 + '.rnkUst{position:sticky;top:0;z-index:4}@media(max-height:560px){.rnkUst{position:static}}';
function pano(o){
  if (!document.getElementById('rnkStil')){ var st = document.createElement('style'); st.id = 'rnkStil'; st.textContent = stil; document.head.appendChild(st); }
  function yap(ad, sinif){ var e = document.createElement(ad); e.className = sinif; return e; }
  var d = yap('div', 'rnk'), s = yap('div', 'rnkS'), b = yap('div', 'rnkB'), l = yap('div', 'rnkL'), t = null, sc = o.secili || '';
  function ciz(){ if (!t) return; if (o.svg) t.innerHTML = o.svg(); else o.resim(t); }
  if (o.resim || o.svg){ t = yap(o.svg ? 'div' : 'canvas', 'rnkR'); if (!o.svg){ t.width = 380; t.height = 220; } d.appendChild(t); ciz(); }
  b.textContent = '🎨 ' + (o.baslik ? o.baslik : o.ad ? o.ad + ': rengini seç' : 'Rengini seç'); s.appendChild(b); s.appendChild(l); d.appendChild(s);
  (o.kendi ? [['', 'Kendi rengi', o.kendi]] : []).concat(o.liste || LISTE).forEach(function(r){
    var q = document.createElement('button'); q.type = 'button'; q.setAttribute('data-renk', r[0]); q.style.background = r[2]; q.title = r[1]; q.setAttribute('aria-label', r[1]);
    q.onclick = function(){ sc = r[0]; isaret(); o.sec(r[0]); if (d.isConnected) ciz(); }; l.appendChild(q); });
  function isaret(){ [].forEach.call(l.children, function(q){ var r = q.getAttribute('data-renk'), a = r === sc; q.className = a ? 'sc' : ''; q.setAttribute('aria-pressed', a); q.textContent = a ? '✓' : r ? '' : '↺'; }); }
  isaret(); return d;
}
window.ARENK = {LISTE:LISTE, al:al, koy:koy, boya:boya, sus:sus, pano:pano};
})();
