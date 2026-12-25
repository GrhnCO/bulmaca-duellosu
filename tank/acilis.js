/* Açılış videosu: ilk girişte bir kez gösterilir, sonra Ayarlar > "Açılışı izle" ile (ya da adrese ?acilis eklenerek) yine izlenir.
   Ses için dokunuş gerekir, bu yüzden kapakta "Başlat" var. Video açılmazsa oyun beklemeden gelir. */
(function(){
'use strict';
var AN = 'tk_acilis', acik = null;
var st = document.createElement('style');
st.textContent = '#acl{position:fixed;inset:0;z-index:50;background:#56616d;opacity:1;transition:opacity .9s ease}#acl.git{opacity:0;pointer-events:none}'+
'#acl video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#56616d}#acl.dolu video{object-fit:cover}'+
'#acl .alt{position:absolute;left:0;right:0;bottom:calc(14px + env(safe-area-inset-bottom));display:flex;justify-content:center;gap:12px}'+
'#acl .alt button{margin:0;min-height:60px}#acl .ana{font-size:26px;padding:14px 44px}#acl .gec{background:rgba(24,29,33,.78);box-shadow:none}';
document.head.appendChild(st);
function gordu(){ try { return !!localStorage.getItem(AN); } catch(e){ return true; } }
function yaz(){ try { localStorage.setItem(AN, '1'); } catch(e){} }
function sessiz(){ try { return JSON.parse(localStorage.getItem('tk_ayar')||'{}').ses === 0; } catch(e){ return false; } }
function yon(){ return innerWidth >= innerHeight ? 'yatay' : 'dikey'; }
function ac(){
  if (acik) return;
  var k = document.createElement('div'), v = document.createElement('video'), alt = document.createElement('div'), bas = document.createElement('button'), gec = document.createElement('button'), y = '', bitti = false, basladi = false, bekci = 0;
  k.id = 'acl'; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.preload = 'auto'; v.disablePictureInPicture = true; v.muted = sessiz();
  alt.className = 'alt'; bas.className = 'ana'; bas.textContent = '▶ Başlat'; gec.className = 'gec'; gec.textContent = 'Geç'; alt.appendChild(bas); alt.appendChild(gec); k.appendChild(v); k.appendChild(alt); document.body.appendChild(k); acik = k;
  function sigdir(){ var o = innerWidth/innerHeight, d = y === 'yatay' ? 4/3 : 3/4; k.classList.toggle('dolu', Math.abs(Math.log(o/d)) < .12); }
  /* Tablet izlerken dönerse öteki dosyaya aynı saniyeden geçilir */
  function kaynak(){ var n = yon(); if (n !== y){ var t = v.currentTime||0, oynuyor = basladi && !v.ended; y = n; v.poster = 'acilis/kapak_'+n+'.webp'; v.src = 'acilis/acilis_'+n+'.mp4'; if (basladi){ v.addEventListener('loadedmetadata', function f(){ v.removeEventListener('loadedmetadata', f); v.currentTime = t; if (oynuyor) oynat(); }); v.load(); } } sigdir(); }
  function oynat(){ var p = v.play(); if (p && p.catch) p.catch(function(){ if (!bitti){ basladi = false; bas.style.display = ''; } }); }
  function son(){ if (bitti) return; bitti = true; yaz(); clearInterval(bekci); removeEventListener('resize', kaynak); document.removeEventListener('visibilitychange', gizli); v.pause(); window.__DUR = 0; k.classList.add('git'); setTimeout(function(){ v.removeAttribute('src'); v.load(); k.remove(); acik = null; }, 1000); }
  function gizli(){ if (document.hidden) v.pause(); else if (basladi && !bitti) oynat(); }
  bas.onclick = function(){ basladi = true; bas.style.display = 'none'; oynat();
    /* 12 saniye hiç ilerlemezse (bağlantı koptu) oyuna geç */
    var o = -1, n = 0; clearInterval(bekci); bekci = setInterval(function(){ if (document.hidden || !basladi) return; if (v.currentTime !== o){ o = v.currentTime; n = 0; } else if (++n >= 12) son(); }, 1000); };
  gec.onclick = son; v.addEventListener('ended', son); v.addEventListener('error', function(){ if (v.getAttribute('src')) son(); });
  addEventListener('resize', kaynak); document.addEventListener('visibilitychange', gizli);
  setTimeout(function(){ if (!bitti) window.__DUR = 1; }, 400); /* menü bir kez çizilsin, sonra video sürerken oyun dursun */
  kaynak();
}
window.ACILIS = ac;
var d = document.getElementById('aAcilis'); if (d) d.onclick = ac;
if (!gordu() || /[?&]acilis\b/.test(location.search)) ac();
})();
