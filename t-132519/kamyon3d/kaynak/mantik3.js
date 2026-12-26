/* Canavar Kamyon 3B'nin kendi sürüş ve bölüm mantığı (24.12 istekleri).
   Eski oyunun mantığı mantik.js'te aynen durur; buradan yalnız araç listesi, zemin ve kayıt işleri alınır.
   Yeni: geri vites ileriyle aynı hızda, nitro, süper zıplama, ön takla, fırıl, 10 bölüm.
   Altınlar elle dizilmez: önce bir araç bölümü gerçekten sürer, altınlar onun uçtuğu yola konur. Böylece hepsi toplanabilir. */
import CK from './mantik.js';

var WB = 55, ALTIN_YARICAP = 105, BOLUM_SAYISI = 20, V_TAVAN = 780;
var NITRO = {hiz:1.4, ivme:2.1, harca:1/2.6, dol:1/8, enAz:0.15, zipla:0.2, altin:0.03};
var ZIPLA = 430, SUPER = 690, FIRIL_SURE = 1.15;
var ODUL = Object.assign({}, CK.ODUL, {firil:5, tam:20, atla:3, surat:4, hedef:5, carp:2, engel:4, boss:75, gorev:25});
var ARACLAR = ['turuncu','yesil','ari','mavi','gece','kaplan','dozer','cekirge','tank1','elmas','mor','yaris7','lav','buz','dedektif','seker','tank2','ejder','gumus','alevtank','mamut'];
var HAZIR = ['turuncu','yesil','ari'];
function arac(id){ return CK.KAMYONLAR.filter(function(k){ return k.id === id; })[0] || CK.KAMYONLAR[0]; }
/* Sahneler: ilk beşi eski oyundan, altıdan sonrası yeni. Ay'da yerçekimi az. */
var TEMALAR = CK.TEMALAR.slice(0, 5).concat([{ad:'Sonbahar'}, {ad:'Akşam'}, {ad:'Şeker diyarı'}, {ad:'Ay', yer:720}, {ad:'Festival'}]);
/* Bölüme ilk kez gelen yenilik (başta bir kez yazıyla söylenir) */
var YENI = {3:'🪵 Yeni! Kütüklerin üstünden zıpla!', 4:'🟠 Yeni! Trambolin seni uçurur!', 6:'🍂 Yeni sahne: Sonbahar!', 7:'🟤 Yeni! Çamur yavaşlatır, nitro kurtarır!', 9:'🌙 Ay\'dasın! Burada daha yükseğe uçulur!', 11:'🏀 Yeni! Top yukarıdayken altından geç!', 13:'🪵 Kütükler ve toplar peş peşe!', 16:'🍂 Artık ustalar için! Her şey bir arada!'};
/* Görev: her araçla yapılabilir, yapılmazsa bir şey kaybedilmez */
var GOREV = [['takla',2],['altin',30],['firil',2],['takla',3],['altin',35],['superz',2],['takla',4],['firil',4],['takla',4],['altin',50],['engel',2],['takla',5],['engel',3],['firil',5],['superz',3],['takla',6],['engel',3],['firil',6],['takla',7],['altin',60]];
var GOREV_AD = {takla:'takla at', altin:'altın topla', firil:'fırıl yap', superz:'süper zıplama yap', engel:'engeli değmeden geç'};
function gorev(no){ var g = GOREV[no-1]; return {tur:g[0], n:g[1], yazi:g[1] + ' ' + GOREV_AD[g[0]]}; }
/* --- Dev (boss): 5, 10, 15, 20. bölümün sonunda. Can biter, parça parça dağılır. Oyuncu hiçbir şey kaybetmez. ---
   Her araç sarı düğmelere basıp top fırlatır (2). Ezebilen araç hızlanıp çarpar (2). Tank ateş eder (1). */
var BOSSLAR = {5:{ad:'Hurda Robot', tur:'robot', can:12, ara:4.2, hiz:230}, 10:{ad:'Koca Kamyon', tur:'kamyon', can:16, ara:3.6, hiz:270}, 15:{ad:'Teneke Ejder', tur:'ejder', can:20, ara:3.1, hiz:310}, 20:{ad:'Robotlar Kralı', tur:'kral', can:24, ara:2.7, hiz:340}};
function bossAdim(b, s, k, dt, de){
  var B = b.boss, i; if (!B) return;
  function vur(n){ if (B.can <= 0) return; if (B.sure > 90) n *= 2; B.can = Math.max(0, B.can - n); B.vurT = 1; B.durgun = 0; B.ok = -1; de('bossVur', {kalan:B.can}); if (B.can <= 0){ B.lastik.length = B.top.length = 0; de('bossBitti', {}); } }
  B.vur = vur; B.vurT = Math.max(0, B.vurT - dt*1.4); B.bekle = Math.max(0, B.bekle - dt);
  if (B.can <= 0){ B.yikT = Math.min(3, B.yikT + dt); return; }
  if (!B.acik){ if (s.x > B.basla){ B.acik = true; de('bossGeldi', {}); } else return; }
  B.sure += dt; B.durgun += dt;
  /* basılan düğme 3 sn sonra kendiliğinden yine hazır: yalnız gaza basan da yenebilsin */
  B.dugme.forEach(function(q){ if (!q.hazir && (q.t = (q.t || 0) + dt) > 3){ q.hazir = true; q.t = 0; } });
  /* çarpan araç kendiliğinden geri seker, sonra yeniden hızlanır */
  if (B.sek > 0){ B.sek -= dt; if (s.x < B.x - 660) B.sek = 0; else if (s.yerde) s.vx += (-420 - s.vx)*Math.min(1, dt*6); }
  /* 5 sn vuruş yoksa en yakın hazır düğmede ok */
  if (B.durgun > 5){ var en = -1; B.dugme.forEach(function(q, j){ if (q.hazir && (en < 0 || Math.abs(q.x - s.x) < Math.abs(B.dugme[en].x - s.x))) en = j; }); if (B.ok < 0 || !B.dugme[B.ok].hazir) B.ok = en;
    B.soz -= dt; if (B.soz <= 0 && B.ok >= 0){ B.soz = 7; de('bossIpucu', {geri:B.dugme[B.ok].x < s.x}); } } else B.soz = 0;
  if (s.x > B.x - 185){ var v = s.vx; s.x = B.x - 185; if (v > 0){ s.vx = -Math.max(140, v*0.55); B.sek = 2.6; if (B.bekle <= 0 && v > 60){ B.bekle = 0.6; if (ezebilir(k) && v > k.hiz*0.4) vur(2); else de('tampon', {}); } } }
  for (i=0;i<B.dugme.length;i++){ var d = B.dugme[i]; if (d.hazir && s.yerde && Math.abs(s.x - d.x) < 60){ B.dugme.forEach(function(q){ if (q === d){ q.hazir = false; q.t = 0; } else q.hazir = true; }); B.ok = -1; B.top.push({x0:d.x, t:0}); de('dugme', {x:d.x}); } }
  for (i=B.top.length-1;i>=0;i--){ B.top[i].t += dt/0.9; if (B.top[i].t >= 1){ B.top.splice(i, 1); vur(2); if (B.can <= 0) return; } }
  B.sayac -= dt; if (B.sayac <= 0 && B.lastik.length < 4){ B.sayac = B.ara; B.lastik.push({x:B.x - 150, e:s.x}); de('lastikGel', {}); }
  for (i=B.lastik.length-1;i>=0;i--){ var l = B.lastik[i], once = l.x - l.e; l.x -= B.hiz*dt; var y = s.y - k.teker - CK.zemin(b, s.x);
    if (!l.dev && Math.abs(l.x - s.x) < WB + 34 && y < 58){ l.dev = 1; s.vx *= ezebilir(k) ? 0.7 : 0.4; de('boing', {x:l.x}); }
    else if (!l.dev && !l.gec && once > 0 && l.x - s.x <= 0){ l.gec = 1; if (B.atla++ < 10) de('engel', {x:l.x}); }
    l.e = s.x; if (l.dev) l.dt = (l.dt || 0) + dt; if (l.x < B.basla - 500 || l.dt > 1.2) B.lastik.splice(i, 1); }
}
/* --- Engeller: kütük yığını ve zıplayan top. Değince yalnız yavaşlatır; değmeden geçene altın var. --- */
var TOP_H = 235, TOP_SN = 1.9;
function topY(b, t){ return TOP_H*Math.abs(Math.sin(Math.PI*((b.sure || 0)/TOP_SN + t.faz))); }
function engelAdim(b, s, k, dt, de){
  if (!b.engeller) return; var ex = s.engX === undefined ? s.x : s.engX; s.engX = s.x; b.sure = (b.sure || 0) + dt;
  for (var i=0;i<b.engeller.length;i++){ var e = b.engeller[i], y = s.y - k.teker - CK.zemin(b, s.x), dx = Math.abs(s.x - e.x), deg = false;
    e.bek = Math.max(0, (e.bek || 0) - dt);
    if (e.tur === 'kutuk'){ if (e.dev) continue; deg = dx < WB + 52 && y < 52; }
    else { var ty = topY(b, e); deg = !e.bek && dx < WB + 24 && ty < y + 92 && ty + 78 > y; }
    if (deg){ e.degdi = 1; e.bek = 1.2; if (e.tur === 'kutuk') e.dev = s.vx < 0 ? -1 : 1; s.vx *= ezebilir(k) ? 0.75 : 0.5; de('boing', {x:e.x}); }
    else if (!e.degdi && !e.gecti && ex < e.x + 110 && s.x >= e.x + 110){ e.gecti = 1; de('engel', {x:e.x}); }
  }
}
function camurda(b, x){ for (var i=0;i<(b.camur||[]).length;i++) if (x > b.camur[i][0] && x < b.camur[i][1]) return true; return false; }
function fiyat(k){ return k.altinFiyat || k.fiyat; }
/* --- Araba parçaları: düz araba ezemez, dört parça takılınca ezer. Takılan parça çıkarılabilir, sahibi değişmez. --- */
var PARCA = [
  {id:'teker', ad:'Dev teker',         im:'🛞', fiyat:60, not:'Araba yükselir'},
  {id:'yay',   ad:'Yüksek süspansiyon', im:'🌀', fiyat:40, not:'Daha yükseğe zıplar'},
  {id:'motor', ad:'Güçlü motor',       im:'🔥', fiyat:50, not:'Daha hızlı gider'},
  {id:'demir', ad:'Koruma demiri',     im:'🛡️', fiyat:50, not:'Önü sapasağlam olur'}
];
function parcaVar(kayit, id, p){ return !!(kayit.parca && kayit.parca[id] && kayit.parca[id][p]); }
function parcaTakili(kayit, id, p){ return parcaVar(kayit, id, p) && !(kayit.cikan && kayit.cikan[id] && kayit.cikan[id][p]); }
function donat(k, kayit){
  var h = (kayit.mod || {})[k.id] || {}, m = {}, gor = k.id, ar = k.tur === 'araba';
  YUVA.forEach(function(y){ if (h[y.id] && modUyar(k, y) && modBul(y.id + ':' + h[y.id])){ m[y.id] = h[y.id]; gor += '|' + y.id + ':' + h[y.id]; } });
  if (gor === k.id) return k;
  var t = {teker:!!m.teker, yay:!!m.yay, motor:!!m.motor, demir:!!m.on};
  return Object.assign({}, k, {mod:m, parca:t, ezer:t.teker && t.yay && t.motor && t.demir, gor:gor, renk:m.boya ? modBul('boya:' + m.boya).renk : k.renk,
    teker:!t.teker ? k.teker : ar ? Math.max(32, k.teker + 6) : k.teker + 3, hiz:k.hiz*(t.motor ? (ar ? 1.06 : 1.04) : 1), ivme:k.ivme*(t.motor ? 1.15 : 1), zip:t.yay ? (ar ? 1.15 : 1.08) : 1});
}
/* --- Modifiye (25.12): bütün araçlara, parasız. Seçenek bir kez açılınca her araçta kullanılır; her biten bölüm sıradaki 1, dev bölümü 3 seçenek açar. --- */
var YUVA = [
  {id:'teker', ad:'Teker', im:'⚫', yok:['tank'], s:[['dev','Dev teker'],['altin','Altın jant'],['diken','Dikenli teker'],['cicek','Çiçek jant'],['zincir','Kar zinciri']]},
  {id:'yay', ad:'Yay', im:'🌀', yok:['tank'], s:[['yuksek','Yüksek yay'],['cift','Çift yay'],['zipzip','Zıpzıp yay']]},
  {id:'motor', ad:'Motor', im:'🔥', yok:['tank'], s:[['guc','Güçlü motor'],['boru','Sekiz borulu motor'],['turbo','Çift turbo']]},
  {id:'on', ad:'Ön', im:'🛡️', yok:[], s:[['koruma','Koruma demiri'],['kurek','Kar küreği'],['boynuz','Dev boynuz'],['dis','Köpek balığı ağzı'],['kanca','Kancalı vinç']]},
  {id:'egzoz', ad:'Egzoz', im:'💨', yok:[], s:[['yan','Yan egzoz'],['dik','Upuzun egzoz'],['trompet','Trompet egzoz']]},
  {id:'tavan', ad:'Tavan', im:'🎩', yok:[], s:[['bayrak','Yarış bayrağı'],['yuzgec','Köpek balığı yüzgeci'],['sapka','Parti şapkası'],['lamba','Tavan lambaları'],['kulak','Tavşan kulağı'],['pervane','Pervane'],['tac','Şampiyon tacı']]},
  {id:'arka', ad:'Arka', im:'🚀', yok:[], s:[['ruzgar','Rüzgârlık'],['yedek','Yedek teker'],['balon','Balonlar'],['roket','İkiz roket'],['cift','İki katlı rüzgârlık'],['kanat','Kartal kanadı']]},
  {id:'boya', ad:'Boya', im:'🎨', yok:[], s:[['kirmizi','Kırmızı','#c4473c'],['turuncu','Turuncu','#dd8a3c'],['mavi','Mavi','#4a8fd1'],['turkuaz','Turkuaz','#3fa9a5'],['limon','Limon','#d8c451'],['mor','Mor','#8a6fc0'],['cimen','Çimen','#6aa84f'],['pembe','Pembe','#d58aa8'],['gece','Gece mavisi','#3f5c8f'],['seftali','Şeftali','#e0a074'],['gumus','Gümüş','#a9b0b8'],['cikolata','Çikolata','#8a6248'],['altin','Altın','#c9a24a']]},
  {id:'sus', ad:'Süs', im:'⭐', yok:[], s:[['yildiz','Yıldızlar'],['simsek','Şimşek'],['pati','Pati izi'],['dalga','Dalga'],['dama','Yarış daması'],['alev','Alev'],['kalp','Kalpler'],['bir','1 numara'],['gezegen','Gezegenler']]}
];
var MOD_BAS = ['boya:turkuaz','sus:yildiz','tavan:bayrak','teker:dev'];
/* boyalar hep açık (26.12); sıradaki boya hediyeleri kendiliğinden atlanır */
YUVA.forEach(function(y){ if (y.id === 'boya') y.s.forEach(function(s){ if (MOD_BAS.indexOf('boya:' + s[0]) < 0) MOD_BAS.push('boya:' + s[0]); }); });
var MOD_SIRA = ['yay:yuksek','motor:guc','on:koruma','arka:ruzgar','boya:limon','sus:simsek','egzoz:yan','tavan:yuzgec','teker:altin','on:kurek','boya:mor','arka:yedek','sus:pati','motor:boru','tavan:sapka','teker:diken','boya:cimen','on:boynuz','arka:balon','sus:dalga','yay:cift','egzoz:dik','boya:pembe','tavan:lamba','sus:dama','arka:roket','teker:cicek','boya:gece','on:dis','tavan:kulak','sus:alev','motor:turbo','boya:seftali','arka:cift','egzoz:trompet','sus:kalp','tavan:pervane','boya:gumus','on:kanca','teker:zincir','sus:bir','boya:cikolata','yay:zipzip','arka:kanat','sus:gezegen','boya:altin','tavan:tac'];
var ESKI_YUVA = {teker:['teker','dev'], yay:['yay','yuksek'], motor:['motor','guc'], demir:['on','koruma']};
function modBul(anahtar){ var p = anahtar.split(':'), y = YUVA.filter(function(q){ return q.id === p[0]; })[0], s = y && y.s.filter(function(q){ return q[0] === p[1]; })[0]; return s ? {yuva:y, id:s[0], ad:s[1], renk:s[2]} : null; }
function modUyar(k, yuva){ return yuva.yok.indexOf(k.tur) < 0; }
function modAcik(kayit, anahtar){ return !!(kayit.acik && kayit.acik[anahtar]); }
/* sıradaki n seçeneği açar, açılanları verir */
function modAc(kayit, n){ var l = []; MOD_SIRA.forEach(function(a){ if (l.length < n && !kayit.acik[a]){ kayit.acik[a] = 1; kayit.yeni[a] = 1; l.push(a); } }); return l; }
/* eski kayıt: araçta takılı dört parça olduğu gibi yeni yuvalara geçer; sahip olunan her parça açık sayılır. Kaybolan bir şey yoktur, eski alanlar da silinmez */
function modHazirla(kayit){
  var id, p, ilk = !kayit.acik; kayit.yeni = kayit.yeni || {}; kayit.acik = kayit.acik || {}; MOD_BAS.forEach(function(a){ kayit.acik[a] = 1; });
  if (!kayit.mod){ kayit.mod = {}; for (id in kayit.parca) for (p in ESKI_YUVA) if (parcaTakili(kayit, id, p)) (kayit.mod[id] = kayit.mod[id] || {})[ESKI_YUVA[p][0]] = ESKI_YUVA[p][1]; }
  for (id in kayit.parca) for (p in ESKI_YUVA) if (kayit.parca[id][p]) kayit.acik[ESKI_YUVA[p].join(':')] = 1;
  for (id in kayit.mod) for (p in kayit.mod[id]) kayit.acik[p + ':' + kayit.mod[id][p]] = 1;
  /* oyunda ilerlemiş oyuncuya birkaç hediye; hepsi birden değil */
  return ilk ? modAc(kayit, Math.min(6, Math.floor((kayit.enBolum || 1)/2))) : [];
}
function ezebilir(k){ return k.tur !== 'araba' || !!k.ezer; }
/* Eski kayıt (parçalardan önce): o gün garajdaki arabalar ezebiliyordu, dört parçaları hediye takılı gelir */
function eskiyeHediye(kayit){
  var l = []; if (kayit.parca) return l; kayit.parca = {};
  kayit.sahip.forEach(function(id){ if (arac(id).id === id && arac(id).tur === 'araba'){ var o = kayit.parca[id] = {}; PARCA.forEach(function(p){ o[p.id] = 1; }); l.push(id); } });
  return l;
}
/* Ezemeyen araba için hurda arabaların üstünde tahta köprü */
var KOPRU = 54, KOPRU_EGIM = 90;
function kopruYuk(b, x){
  for (var i=0;i<b.siralar.length;i++){ var q = b.siralar[i];
    if (x > q[0]-KOPRU_EGIM && x < q[1]+KOPRU_EGIM) return KOPRU*Math.min(1, (x-q[0]+KOPRU_EGIM)/KOPRU_EGIM, (q[1]+KOPRU_EGIM-x)/KOPRU_EGIM); }
  return 0;
}
/* --- Tank topu: mermi yavaş yavaş düşer; hurda araba, varil kulesi ve tahta hedef vurulur --- */
var TOP = {bekle:0.7, hiz:950, g:700, omur:0.95};
function topcu(b, s, k, g, dt, de){
  if (k.tur !== 'tank') return;
  var i, j;
  s.topT = Math.max(0, s.topT - dt); s.tepme = Math.max(0, s.tepme - dt*2.2);
  if (g.ates && !g.dur && s.topT <= 0){
    var c = Math.cos(s.aci), n = Math.sin(s.aci), R = k.teker + 34;
    s.topT = TOP.bekle; s.tepme = 1;
    var m = {x:s.x + 125*c - R*n, y:s.y + s.tumsek + 125*n + R*c, vx:TOP.hiz*c + s.vx*0.8, vy:TOP.hiz*n + (s.yerde ? 0 : s.vy*0.5), t:0, px:s.x + 30*c};
    s.mermi.push(m); de('ates', {x:m.x, y:m.y});
  }
  for (i=s.mermi.length-1;i>=0;i--){ var q = s.mermi[i], son = null;
    q.t += dt; q.vy -= TOP.g*dt; var x0 = q.px === undefined ? q.x : q.px; q.px = undefined; q.x += q.vx*dt; q.y += q.vy*dt;
    var a0 = Math.min(x0, q.x), a1 = Math.max(x0, q.x);
    for (j=0;j<b.arabalar.length && !son;j++){ var h = b.arabalar[j]; if (!h.ezik && a1 > h.x-8 && a0 < h.x+h.w+8 && q.y < CK.zemin(b, h.x+h.w/2) + h.h + 46){ h.ezik = true; h.t = 0; son = 1; de('vurus', {x:h.x+h.w/2}); } }
    for (j=0;j<b.hedefler.length && !son;j++){ var w = b.hedefler[j]; if (!w.dev && a1 > w.x-42 && a0 < w.x+42 && q.y < CK.zemin(b, w.x) + w.h + 14){ w.dev = 1; son = 1; de('hedef', {x:w.x, tur:w.tur}); } }
    for (j=0;j<b.engeller.length && !son;j++){ var u = b.engeller[j]; if (u.tur === 'kutuk' && !u.dev && a1 > u.x-45 && a0 < u.x+45 && q.y < CK.zemin(b, u.x) + 74){ u.dev = 1; u.degdi = 1; son = 1; de('hedef', {x:u.x, tur:'varil'}); } }
    if (!son && b.boss && b.boss.acik && b.boss.can > 0 && a1 > b.boss.x - 105){ son = 1; b.boss.vur(1); de('bos', {x:b.boss.x-90}); }
    if (!son && q.y <= CK.zemin(b, q.x)){ son = 1; de('bos', {x:q.x}); }
    if (son || q.t > TOP.omur) s.mermi.splice(i, 1);
  }
  for (j=0;j<b.hedefler.length;j++){ var v = b.hedefler[j]; if (!v.dev && Math.abs(s.x - v.x) < WB + 62 && s.y - CK.zemin(b, v.x) < k.teker + v.h){ v.dev = s.vx < 0 ? -1 : 1; de('carp', {x:v.x, tur:v.tur}); } }
}
function sar(a){ return Math.atan2(Math.sin(a), Math.cos(a)); }

function aracYeni(k){ return Object.assign(CK.kamyonYeni(k), {nitro:1, nitroAcik:false, nitroBos:false, fir:0, firDon:false, firSay:0, superz:false, kegim:0, mermi:[], topT:0, tepme:0, eskiX:120}); }
function altinEksik(b){ return b.altinlar.filter(function(a){ return !a.alindi; }).length; }

/* g: {gaz, fren, gosteri, nitro, firil, ates, dur} */
function adim(b, s, k, g, dt, olay){
  var R = k.teker, de = olay || function(){}, G = b.yer || 1000;
  function zem(x){ return CK.zemin(b, x); }
  function egim(x){ return Math.atan2(zem(x+WB)-zem(x-WB), 2*WB); }
  topcu(b, s, k, g, dt, de); engelAdim(b, s, k, dt, de); bossAdim(b, s, k, dt, de);
  /* fırıl: kendi ekseninde bir tur; yere inse de yumuşakça tamamlanır */
  if (s.firDon){
    s.fir += 2*Math.PI/FIRIL_SURE*dt;
    if (s.fir >= 2*Math.PI){ if (!s.yerde) s.firSay++; if (g.firil && !s.yerde) s.fir -= 2*Math.PI; else { s.fir = 0; s.firDon = false; } }
  }
  if (s.devrik > 0){
    s.nitroAcik = false; s.devrik -= dt; var ga0 = egim(s.x);
    s.aci += (ga0 - s.aci) * Math.min(1, dt*4); s.vx *= (1 - dt*1.5); s.x = Math.max(60, s.x + s.vx*dt); s.y = (zem(s.x-WB)+zem(s.x+WB))/2 + R;
    if (s.devrik <= 0){ s.aci = ga0; s.yerde = true; s.vy = 0; }
    return;
  }
  /* nitro deposu: basılıyken azalır, bırakınca kendiliğinden dolar */
  if (!g.nitro) s.nitroBos = false;
  var nAc = !!g.nitro && !g.dur && !s.nitroBos && (s.nitroAcik ? s.nitro > 0 : s.nitro >= NITRO.enAz);
  if (nAc && !s.nitroAcik) de('nitro', {});
  if (s.nitroAcik && !nAc && g.nitro) s.nitroBos = true;
  s.nitroAcik = nAc;
  s.nitro = Math.max(0, Math.min(1, s.nitro + (nAc ? -NITRO.harca : NITRO.dol)*dt));
  var enHiz = k.hiz*(nAc ? NITRO.hiz : 1), ivme = k.ivme*(nAc ? NITRO.ivme : 1), camur = s.yerde && !nAc && k.tur !== 'tank' && camurda(b, s.x), ileri = g.gaz || (nAc && !g.fren);
  if (camur) enHiz *= ezebilir(k) ? 0.75 : 0.6;   /* tankın paleti çamura batmaz */
  function hizSinir(){ var f = Math.abs(s.vx) - enHiz; if (f > 0) s.vx -= Math.sign(s.vx)*Math.min(f, (600 + ivme)*dt); }

  if (s.yerde){
    var ga = egim(s.x);
    if (g.gosteri && !s.ziplaKilit && !g.dur){
      s.ziplaKilit = true; s.elle = true; s.yerde = false; s.superz = nAc && s.nitro >= NITRO.zipla;
      if (s.superz) s.nitro -= NITRO.zipla;
      /* rampada zıplayan daha yükseğe uçar: yolun yukarı hızı eklenir */
      s.vy = Math.min(V_TAVAN, s.superz ? Math.max(SUPER, s.vy + SUPER*0.4) : Math.max(ZIPLA, s.vy + ZIPLA*0.6)*(k.zip || 1));
      s.havaT = 0; s.donus = 0; s.av = 0; s.firSay = 0; s.x = Math.max(60, s.x + s.vx*dt);
      s.y = Math.max(s.y, (zem(s.x-WB) + zem(s.x+WB))/2 + R) + 2;
      de('zipla', {superz:s.superz}); return;
    }
    /* trambolin: üstünden geçeni uçurur */
    for (var yi=0;yi<(b.yaylar||[]).length;yi++){ var yb = b.yaylar[yi]; if (s.x >= yb && s.x < yb+90 && Math.abs(s.vx) > 80){ s.yerde = false; s.elle = false; s.superz = false; s.vy = 620; s.havaT = 0; s.donus = 0; s.av = 0; s.firSay = 0; s.y += 2; s.x += s.vx*dt; de('yay', {x:yb, i:yi}); return; } }
    if (!g.gosteri) s.ziplaKilit = false;
    if (g.dur) s.vx -= Math.sign(s.vx)*Math.min(Math.abs(s.vx), 900*dt);
    else if (ileri) s.vx += (s.vx < 0 ? 1100 : ivme)*dt;
    else if (g.fren) s.vx -= (s.vx > 0 ? 1100 : ivme)*dt;   /* geri vites: ileriyle aynı ivme ve hız */
    else s.vx -= Math.sign(s.vx)*Math.min(Math.abs(s.vx), 140*dt);
    s.vx -= G*Math.sin(ga)*0.33*dt;
    hizSinir();
    var eskiY = s.y;
    s.x += s.vx*dt;
    if (s.x < 60){ s.x = 60; s.vx = 0; }
    var yeniZ = (zem(s.x-WB) + zem(s.x+WB))/2 + R, zeminV = (yeniZ - eskiY)/dt;
    if (zeminV < s.vy - G*dt*1.05 && s.vy > 40){
      s.yerde = false; s.elle = false; s.superz = false; s.vy = Math.min(s.vy, V_TAVAN) - G*dt; s.y = Math.max(yeniZ, eskiY + s.vy*dt); s.havaT = 0; s.donus = 0; s.av = 0; s.firSay = 0;
    } else {
      s.vy = zeminV; s.y = yeniZ;
      s.aci += (egim(s.x) - s.aci) * Math.min(1, dt*12);
    }
  } else {
    s.havaT += dt;
    if (nAc) s.vx += (g.fren && !g.gaz && !g.gosteri ? -1 : 1)*k.ivme*0.7*dt;
    hizSinir();
    s.vy -= G*dt; s.x += s.vx*dt; s.y += s.vy*dt;
    if (s.x < 60){ s.x = 60; s.vx = 0; }
    if (g.gosteri && s.havaT > 0.08) s.av += (g.fren ? -1 : 1)*k.donus*dt*4;   /* FREN ile birlikte: ön takla */
    else { var dz = sar(-s.aci - 0.15); s.av += (dz*3.2 - s.av)*Math.min(1, dt*4); }
    s.av = Math.max(-k.donus, Math.min(k.donus, s.av));
    s.aci += s.av*dt; s.donus += s.av*dt;
    if (g.firil && !s.firDon && !s.firKilit && s.havaT > 0.05){ s.firDon = true; s.fir = 0; s.firKilit = true; }
    var gz = (zem(s.x-WB) + zem(s.x+WB))/2 + R;
    if (s.y <= gz){
      var fark = sar(s.aci - egim(s.x)), takla = Math.floor((Math.abs(s.donus) + 0.9) / (2*Math.PI));
      var firil = s.firSay + (s.firDon && s.fir > Math.PI ? 1 : 0), o = {takla:takla, on:s.donus < 0, firil:firil, superz:s.superz, hava:s.elle ? 0 : s.havaT, temiz:Math.abs(fark) < 0.35};
      s.yayV = Math.min(260, -s.vy*0.35); s.y = gz; s.yerde = true; s.vy = 0; s.firSay = 0; s.superz = false;
      if (Math.abs(fark) < 1.05){ s.aci -= fark*0.5; de('inis', o); }
      else { s.devrik = 0.9; s.vx *= 0.6; de('devrildi', o); }
      s.aci = sar(s.aci); s.donus = 0; s.av = 0;
    }
  }
  if (!g.firil) s.firKilit = false;
  s.yayV += (-s.yay*90 - s.yayV*9)*dt; s.yay += s.yayV*dt;
  var ez = ezebilir(k), bosluk = s.yerde ? 0 : Math.max(0, s.y - R - (zem(s.x-WB) + zem(s.x+WB))/2), t1 = 0, t2 = 0, tum;
  if (ez) tum = Math.max(CK.arabaYuk(b, s.x-WB), CK.arabaYuk(b, s.x+WB));
  else { t1 = kopruYuk(b, s.x-WB); t2 = kopruYuk(b, s.x+WB); tum = Math.max(0, (t1+t2)/2 - bosluk); }
  s.tumsek += (tum - s.tumsek)*Math.min(1, dt*18);
  s.kegim += ((s.yerde ? Math.atan2(t2-t1, 2*WB) : 0) - s.kegim)*Math.min(1, dt*16);
  if (k.tur === 'araba') for (var n=0;n<(b.isaret||[]).length;n++){ var m = b.isaret[n]; if (m.tur === 'duz' && !m.gecti && s.eskiX < m.x && s.x >= m.x && s.vx > k.hiz*0.93){ m.gecti = 1; de('surat', {x:m.x}); } }
  for (var i=0;i<b.arabalar.length;i++){ var c = b.arabalar[i], orta = c.x + c.w/2;
    if (!ez){ if (!c.gecti && (s.eskiX - orta)*(s.x - orta) <= 0 && s.eskiX !== s.x && bosluk > KOPRU*0.6){ c.gecti = true; de('atla', {araba:c}); } continue; }
    if (!c.ezik && s.x+WB+R*0.6 > c.x+6 && s.x-WB < c.x+c.w && s.y - zem(c.x+c.w/2) < R + c.h + 20){ c.ezik = true; c.t = 0; de('ezme', {araba:c}); }
    if (c.ezik && c.t < 1) c.t = Math.min(1, c.t + dt*2.2);
  }
  for (var j=0;j<b.altinlar.length;j++){ var a = b.altinlar[j];
    if (!a.alindi){ var dx = a.x-s.x, dy = a.y-(s.y+20); if (dx*dx+dy*dy < ALTIN_YARICAP*ALTIN_YARICAP*(b.yer ? 1.5 : 1)){ a.alindi = true; s.nitro = Math.min(1, s.nitro + NITRO.altin); de('altin', {altin:a}); } } }
  s.eskiX = s.x;
}

/* --- Bölümler: aynı numara => aynı yol --- */
/* Her bölümün parçaları sırayla. r: küçük rampa, b: büyük rampa, d: dev rampa (altında arabalar), c: çift rampa,
   t: tepeler, w: dalga, a: arabalar, z: düz yol altını, s: süper zıplama altını, n: nitroyla geçilen büyük rampa,
   e: kütük yığını, y: trambolin, m: çamur, h: zıplayan top */
var PLAN = [
  'r a z b a t r a d a',
  'r z a c a b t n a z d a',
  'z r a w b a e s d a t c a',
  'r a n a y w c z a d t a y s b a',
  'z a b w a s c a d a n t a r a',
  'r a d z e a n w y a b s a d t c a',
  'z c a d m a w s a n b a t e d a z a',
  'r a n w e a d s m a c b a z d y a n a',
  'z a d c y a s w n a e d b a t s a d a',
  'r a d n e a w s a m d c a z b a y n t a d a',
  'r h a d y a e n w a b h s a m d a t c a',
  'z e c a h d a y s w a n m b a e t d a z a',
  'r a e h n a w d y a e h s a c m b a d a n a',
  'z y a d e a c h s w a n y a m d b e a t s a',
  'r a h d n e a w y s a d m c a h z b a e a',
  'e r a y d h a n w e a s m b h a d y a t c e a',
  'z h c a e d a y w s a h n m b a e d t a y z a',
  'r e a h n y a w d m a e s h a c b y a d e n a',
  'z a h d e c y a s h w n a e m d b a h y t s a d a',
  'r e a h d y n a e w s h a m d c a y z e b a h n a'
];
function bolumUret(no){
  no = Math.max(1, Math.min(BOLUM_SAYISI, no));
  var r = CK.rng(4211 + no*6007), x = 400, h = 0, pts = [[-400,0],[0,0],[400,0]], arabalar = [], altinlar = [], isaret = [], siralar = [], hedefler = [{x:525, tur:'tahta', h:112}], engeller = [], yaylar = [], camur = [], boss = null, yer = TEMALAR[(no-1)%TEMALAR.length].yer;
  function ekle(dx, dh){ x += dx; h += dh; pts.push([x,h]); }
  function hedef(hx, tur){ if (hx - hedefler[hedefler.length-1].x < 150) return; hedefler.push({x:hx, tur:tur, h:tur === 'varil' ? 92 : 112}); }
  function arabaKoy(x0, n){ siralar.push([x0, x0+n*86-6]); for (var i=0;i<n;i++) arabalar.push({x:x0+i*86, w:80, h:34, ezik:false, t:0, renk:Math.floor(r()*6)}); }
  function rampa(boy, yuk, dik, dus, inis, tur){
    ekle(tur === 'nitro' ? 420 : 240, 0); ekle(boy, yuk); isaret.push({tur:tur, x:x}); ekle(30, -10); ekle(dik, -yuk + dus*0.2); ekle(inis, -dus); ekle(120, 0);
  }
  var P = {
    r:function(){ rampa(150, 75+r()*30, 70, 70+r()*25, 300, 'rampa'); },
    b:function(){ rampa(210, 145+r()*30, 70, 130+r()*40, 460, 'rampa'); },
    n:function(){ rampa(230, 160+r()*20, 80, 150+r()*40, 640, 'nitro'); },
    d:function(){ var yuk = 235+r()*35; ekle(320, 0); ekle(320, yuk); isaret.push({tur:'rampa', x:x}); ekle(30, -10); ekle(110, -yuk+70);
      arabaKoy(x+20, 4); ekle(4*86+30, 0); ekle(560, -190-r()*40); ekle(160, 0); },
    c:function(){ rampa(170, 95, 60, 40, 200, 'rampa'); rampa(190, 125+r()*20, 70, 120, 420, 'rampa'); },
    t:function(){ for (var i=0;i<3;i++){ var a = 45+r()*60; ekle(180+r()*70, a); ekle(180+r()*70, -a); } ekle(100, 0); },
    w:function(){ for (var i=0;i<5;i++){ ekle(130, 34); ekle(130, -34); } ekle(80, 0); },
    a:function(){ var n = 3+Math.floor(r()*3); ekle(100, 0); arabaKoy(x+20, n); ekle(n*86+80, 0); hedef(x+70, n%2 ? 'varil' : 'tahta'); },
    z:function(){ ekle(200, 0); isaret.push({tur:'duz', x:x}); hedef(x-70, 'varil'); ekle(440, 0); },
    s:function(){ ekle(380, 0); isaret.push({tur:'super', x:x}); hedef(x+880, 'varil'); hedef(x+1070, 'tahta'); ekle(1150, 0); },
    e:function(){ engeller.push({tur:'kutuk', x:x+420}); ekle(860, 0); },
    y:function(){ ekle(380, 0); isaret.push({tur:'yay', x:x}); yaylar.push(x); ekle(1150, 0); },
    m:function(){ ekle(140, 0); camur.push([x, x+440]); ekle(900, 0); },
    h:function(){ engeller.push({tur:'top', x:x+430, faz:(engeller.length*0.37)%1}); ekle(860, 0); }
  };
  PLAN[no-1].split(' ').forEach(function(p){ P[p]();
    if (h > 260) ekle(420, -170); if (h < -260) ekle(520, 170); });
  ekle(300, 0);
  if (BOSSLAR[no]){ var bk = BOSSLAR[no], bas0 = x; ekle(2500, 0);
    boss = {ad:bk.ad, tur:bk.tur, can:bk.can, tamCan:bk.can, ara:bk.ara, hiz:bk.hiz, basla:bas0+350, x:bas0+1800, sayac:2.5, sure:0, durgun:0, ok:-1, soz:0, sek:0, bekle:0, vurT:0, yikT:0, atla:0, acik:false, lastik:[], top:[], dugme:[{x:bas0+780, hazir:true}, {x:bas0+1240, hazir:true}]}; }
  var bitis = x; ekle(1400, 0);
  var b = {no:no, pts:pts, bitis:bitis, arabalar:arabalar, altinlar:altinlar, isaret:isaret, siralar:siralar, hedefler:hedefler, engeller:engeller, yaylar:yaylar, camur:camur, boss:boss, yer:yer, tema:(no-1)%TEMALAR.length, muzik:1000+no*31};

  /* örnek sürüş: altınlar onun geçtiği yere */
  var k = {hiz:520, ivme:620, donus:7, teker:31}, s = aracYeni(k), yol = [], i = 0, dt = 1/120, bos = {pts:pts, arabalar:[], altinlar:[], siralar:[], hedefler:[], yaylar:yaylar, yer:yer};
  s.y = CK.zemin(b, s.x) + k.teker;
  for (var t=0; t<120*120 && s.x<bitis; t++){
    while (i < isaret.length && isaret[i].x < s.x - 40) i++;
    var m = isaret[i], g = {gaz:true, nitro:false, gosteri:false};
    if (m && m.tur === 'nitro') g.nitro = m.x - s.x < 620;
    if (m && m.tur === 'super'){ g.nitro = m.x - s.x < 60; g.gosteri = s.x >= m.x; }
    s.nitro = Math.max(s.nitro, 0.6); adim(bos, s, k, g, dt);
    yol.push([s.x, s.y+20, s.yerde, s.vx]);
  }
  isaret.forEach(function(m){
    if (m.tur === 'duz'){ for (var q=0;q<6;q++) altinlar.push({x:m.x+q*75, y:CK.zemin(b, m.x+q*75)+52, alindi:false}); return; }
    var bas = 0; while (bas < yol.length && (yol[bas][0] < m.x-70 || yol[bas][2])) bas++;
    if (bas >= yol.length || yol[bas][0] > m.x + 140) return;
    var son = bas; while (son < yol.length && !yol[son][2]) son++;
    var n = m.tur === 'super' ? 5 : Math.max(4, Math.min(8, Math.round((son-bas)*dt*6))), f0 = m.tur === 'super' ? 0.25 : 0.12, f1 = m.tur === 'super' ? 0.75 : 0.7;
    m.v = yol[bas][3];
    for (var q2=0;q2<n;q2++){ var u = yol[bas + Math.floor((son-bas)*(f0+(f1-f0)*q2/(n-1)))]; altinlar.push({x:u[0], y:u[1], alindi:false}); }
  });
  return b;
}

/* --- Kayıt: eski birleştirmenin üstüne "bütün altınları toplanan bölümler" --- */
function birlestir(a, b){
  var o = CK.birlestir(a, b); o.tam = Object.assign({}, a && a.tam, b && b.tam);
  /* alınan parçalar iki kayıttan toplanır; hiç parça alanı yoksa eski kayıttır, boş bırakılır (eskiyeHediye tamamlar) */
  if ((a && a.parca) || (b && b.parca)){ o.parca = {}; [a, b].forEach(function(q){ if (q && q.parca) for (var id in q.parca) o.parca[id] = Object.assign({}, o.parca[id], q.parca[id]); }); }
  o.gorev = Object.assign({}, a && a.gorev, b && b.gorev); o.kupa = Object.assign({}, a && a.kupa, b && b.kupa); o.surum = Math.max((a && a.surum) || 0, (b && b.surum) || 0);
  /* modifiye: açılanlar iki kayıttan toplanır, takılı olanlarda ilk kayıt geçerlidir */
  if ((a && a.acik) || (b && b.acik)) o.acik = Object.assign({}, a && a.acik, b && b.acik);
  if ((a && a.mod) || (b && b.mod)) o.mod = Object.assign({}, b && b.mod, a && a.mod);
  o.yeni = (a && a.yeni) || (b && b.yeni) || {};
  o.cikan = (a && a.cikan) || (b && b.cikan) || {}; return o;
}
export default Object.assign({}, CK, {ODUL:ODUL, ARACLAR:ARACLAR, TEMALAR:TEMALAR, YENI:YENI, gorev:gorev, BOSSLAR:BOSSLAR, topY:topY, HAZIR:HAZIR, BOLUM_SAYISI:BOLUM_SAYISI, NITRO:NITRO, arac:arac, kamyonYeni:aracYeni, adim:adim, bolumUret:bolumUret, birlestir:birlestir, PARCA:PARCA, YUVA:YUVA, MOD_BAS:MOD_BAS, MOD_SIRA:MOD_SIRA, modBul:modBul, modUyar:modUyar, modAcik:modAcik, modAc:modAc, modHazirla:modHazirla, fiyat:fiyat, donat:donat, ezebilir:ezebilir, parcaVar:parcaVar, parcaTakili:parcaTakili, eskiyeHediye:eskiyeHediye, kopruYuk:kopruYuk, KOPRU_EGIM:KOPRU_EGIM, altinEksik:altinEksik});
