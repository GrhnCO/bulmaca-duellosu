/* 3 boyutlu oyunların ortak görüntü bekçisi. Oyun dosyasından ÖNCE yüklenir.
   1) Sayfadan çıkarken 3B görüntüyü bellekten bırakır (tablette oyundan oyuna geçince bellek dolmasın).
   2) Görüntü oyun sürerken kesilirse kazanılanı kaydettirip sayfayı kendiliğinden yeniden açar.
   3) Görüntü hiç açılamazsa iki kez kendiliğinden yeniden dener, olmazsa ne yapılacağını yazar. */
(function () {
  var acik = [], gidiyor = false, isliyor = false, AN = 'gl_deneme', EN = 2;
  var say = function (v) { try { if (v === undefined) return +sessionStorage.getItem(AN) || 0; sessionStorage.setItem(AN, v); } catch (e) {} return EN; };
  function perde(son) {
    var d = document.getElementById('glP'); if (!d) { d = document.createElement('div'); d.id = 'glP'; d.setAttribute('role', 'status'); (document.body || document.documentElement).appendChild(d); }
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;background:#DAD6CA;color:#2b343b;font:800 24px/1.4 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-align:center';
    d.innerHTML = son ? '<div>3 boyutlu görüntü açılamadı.<br>Tarayıcıyı tamamen kapatıp yeniden aç.<br>Kazandıkların duruyor.</div>' : '<div>Görüntü yenileniyor…<br>Kazandıkların duruyor.</div>'; if (!son) return;
    [['Yeniden dene', function () { say(0); location.reload(); }], ['Oyunlar', function () { location.href = '../#oyunlar'; }]].forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.textContent = x[0]; b.style.cssText = 'font:inherit;font-size:21px;min-height:56px;min-width:220px;border:0;border-radius:14px;background:#4b5963;color:#fff;touch-action:manipulation'; b.onclick = x[1]; d.appendChild(b); });
  }
  function yenile() {
    if (gidiyor || isliyor) return; isliyor = true;
    try { var M = window.MOLA; if (M && M.oyunda && M.oyunda() && M.dur) M.dur(); } catch (e) {}
    var n = say(), son = n >= EN, ciz = function () { perde(son); }; if (document.body) ciz(); else document.addEventListener('DOMContentLoaded', ciz);
    if (!son) { say(n + 1); setTimeout(function () { location.reload(); }, 1200 + n * 1500); }
  }
  var P = HTMLCanvasElement.prototype, eski = P.getContext;
  P.getContext = function (tur) {
    var c = eski.apply(this, arguments); if (!/^(webgl|experimental-webgl)/.test(tur)) return c;
    if (!c) { if (tur === 'webgl2') yenile(); return c; }
    var k = this; if (acik.some(function (a) { return a.k === k; })) return c;
    acik.push({ k: k, c: c }); k.addEventListener('webglcontextlost', function (e) { e.preventDefault(); yenile(); });
    setTimeout(function () { if (!isliyor && !c.isContextLost()) say(0); }, 15000);
    return c;
  };
  window.addEventListener('pagehide', function () { gidiyor = true; acik.forEach(function (a) { try { var u = a.c.getExtension('WEBGL_lose_context'); a.k.width = a.k.height = 1; if (u) u.loseContext(); } catch (e) {} }); });
  /* geri tuşuyla dönülen sayfanın görüntüsü bırakılmıştı: baştan açılır */
  window.addEventListener('pageshow', function (e) { if (e.persisted && acik.length) location.reload(); });
})();
