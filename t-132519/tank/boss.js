/* Tank Ustası: bosslar ve bölüm kuralları. 2 boyutlu ve 3 boyutlu oyun aynı dosyayı kullanır.
   Her boss 380x400 ölçülü bir çizimdir (y aşağı). Parçalar tek listeden hem tuvale hem 3 boyuta kurulur.
   Boss ceza vermez: fırlattığı sandık tanka çarpınca dağılır, havada vurulursa altın kazandırır. */
(function(kok){
'use strict';
var TAU = Math.PI*2, S = Math.sin, C = Math.cos;
/* Parça ögeleri: ['k',malzeme,x,y,en,boy,derinlik,z] kutu · ['d',m,x,y,yarıçap,derinlik,z] yuvarlak · ['p',m,[[x,y]..],derinlik,z] çokgen · ['e',m,x,y,rx,ry] şişkin gövde
   Malzeme: a,b,k tahta tonları · dm çelik · kr siyah · kz kırmızı · bz bez */
function teker(x, y, r, z){ z = z||0; return [['d','k',x,y,r,34,z],['d','b',x,y,r*.72,38,z],['k','k',x-4,y-r*.8,8,r*1.6,42,z],['k','k',x-r*.8,y-4,r*1.6,8,42,z]]; }

var B = {
  robot:{ad:'Dev Robot', cag:'Dev Robot yolu kesti!', at:[50,280],
    cek:[190,222,44], on:62,
    govde:[['k','dm',172,112,36,34,40,0],['k','a',104,140,172,166,110,0],['k','k',98,134,184,14,120,0],['k','k',98,294,184,16,120,0],['k','dm',112,156,14,130,116,0],['k','dm',254,156,14,130,116,0]],
    P:[
      {id:'solb', h:[128,356,29], pv:[128,300], o:[['k','a',98,300,58,82,76,0],['k','k',86,376,80,24,116,8]]},
      {id:'sagb', h:[252,356,29], pv:[252,300], o:[['k','a',224,300,58,82,76,0],['k','k',214,376,80,24,116,8]]},
      {id:'solk', h:[48,262,30], pv:[76,166], o:[['k','k',58,152,50,30,40,0],['k','b',20,146,56,146,70,0],['k','k',14,140,68,16,82,0],['k','dm',22,290,18,34,40,0],['k','dm',56,290,18,34,40,0]]},
      {id:'sagk', h:[332,262,30], pv:[304,166], o:[['k','k',272,152,50,30,40,0],['k','b',304,146,56,146,70,0],['k','k',298,140,68,16,82,0],['k','dm',306,290,18,34,40,0],['k','dm',340,290,18,34,40,0]]},
      {id:'kafa', h:[190,48,27], pv:[190,122], o:[['k','dm',186,-26,8,38,8,0],['d','kz',190,-28,9,14,0],['k','b',130,8,120,112,96,0],['k','k',124,2,132,14,106,0],['k','dm',116,40,16,42,40,0],['k','dm',248,40,16,42,40,0],['p','kr',[[142,70],[180,84],[180,96],[142,88]],8,48],['p','kr',[[238,70],[200,84],[200,96],[238,88]],8,48],['p','kz',[[150,76],[176,86],[176,91],[150,85]],8,51],['p','kz',[[230,76],[204,86],[204,91],[230,85]],8,51],['k','kr',148,102,84,12,8,48],['k','dm',156,102,8,12,10,49],['k','dm',176,102,8,12,10,49],['k','dm',196,102,8,12,10,49],['k','dm',216,102,8,12,10,49]]}],
    har:function(d, t, p){ var y = d.yer; d.by = -Math.abs(S(t*1.7))*6*y+(1-y)*84; d.ba = S(t*.85)*.028; p.solb.a = S(t*1.7)*.17; p.sagb.a = -S(t*1.7)*.17; p.solk.a = .45+S(t*.8)*.6; p.sagk.a = -.45-S(t*.8+1.3)*.6; p.kafa.a = S(t*.6)*.13; },
    yuru:['solb','sagb'], dus:'Bacakları kırıldı, yere oturdu!'},
  kale:{ad:'Yürüyen Kale', cag:'Yürüyen Kale geliyor!', at:[190,60],
    cek:[190,232,44], on:66,
    govde:[['k','b',96,150,188,190,84,0],['k','k',92,146,196,14,94,0],['k','a',104,116,34,34,40,18],['k','a',150,116,34,34,40,18],['k','a',196,116,34,34,40,18],['k','a',242,116,34,34,40,18],['k','k',20,330,340,22,110,0],['k','dm',130,296,120,10,92,0],['k','kr',160,306,60,24,90,0]],
    P:[
      {id:'bayrak', h:[190,24,26], pv:[190,150], o:[['k','k',185,-8,10,158,10,-20],['p','kz',[[195,-10],[262,8],[195,28]],4,-20]]},
      {id:'sol', h:[58,92,32], pv:[58,330], o:[['k','a',16,48,84,312,88,0],['k','k',10,48,96,12,98,0],['k','k',10,190,96,12,96,0],['k','b',10,20,28,30,30,34],['k','b',44,20,28,30,30,34],['k','b',78,20,28,30,30,34],['k','kr',50,224,16,50,92,0]]},
      {id:'sag', h:[322,92,32], pv:[322,330], o:[['k','a',280,48,84,312,88,0],['k','k',274,48,96,12,98,0],['k','k',274,190,96,12,96,0],['k','b',274,20,28,30,30,34],['k','b',308,20,28,30,30,34],['k','b',342,20,28,30,30,34],['k','kr',314,224,16,50,92,0]]},
      {id:'tek1', h:[84,360,30], pv:[84,360], tk:40, o:teker(84,360,40,46)},
      {id:'tek2', h:[296,360,30], pv:[296,360], tk:40, o:teker(296,360,40,46)}],
    har:function(d, t, p){ d.by = (1-d.yer)*34; d.ba = S(t*1.1)*.014*d.yer; p.sol.dy = S(t*.7)*30; p.sag.dy = -S(t*.7)*30; p.bayrak.a = S(t*.9)*.3; },
    yuru:['tek1','tek2'], dus:'Tekerleri gitti, kale durdu!'},
  tank:{ad:'Demir Pençe Tankı', cag:'Karşıdan dev tahta tank geliyor!', at:[70,120],
    cek:[226,268,44], on:60,
    govde:[['p','a',[[14,250],[60,206],[336,206],[372,244],[360,326],[40,326]],120,0],['k','k',22,318,342,16,130,0],['k','dm',66,214,262,10,124,0],['k','dm',120,236,10,76,124,0],['k','dm',322,236,10,76,124,0]],
    P:[
      {id:'kutu', h:[330,146,30], pv:[300,206], o:[['k','k',290,190,30,20,60,0],['k','b',288,112,84,74,80,0],['k','dm',284,106,92,12,88,0],['k','kr',288,126,8,46,70,4]]},
      {id:'perisk', h:[236,60,26], pv:[236,120], o:[['k','dm',229,60,14,76,14,0]]},
      {id:'namlu', h:[24,150,28], pv:[150,156], o:[['k','dm',10,142,150,28,28,0],['k','k',40,136,22,40,40,0],['k','k',96,136,22,40,40,0],['k','kr',-6,134,28,44,44,0]]},
      {id:'kule', gv:1, o:[['p','b',[[128,206],[118,160],[150,116],[262,116],[292,150],[292,206]],100,0],['k','k',150,108,110,14,90,0],['p','kr',[[134,158],[176,172],[176,184],[134,172]],8,50],['p','kz',[[142,163],[170,173],[170,179],[142,170]],8,53]]},
      {id:'tek1', h:[84,352,31], pv:[84,352], tk:44, o:teker(84,352,46,52)},
      {id:'orta', gv:1, pv:[190,356], tk:40, o:teker(190,356,42,52)},
      {id:'tek2', h:[296,352,31], pv:[296,352], tk:44, o:teker(296,352,46,52)}],
    har:function(d, t, p){ d.by = (1-d.yer)*40; d.ba = S(t*1.2)*.02*d.yer; p.namlu.a = .06+S(t*.75)*.3; p.perisk.dy = -Math.max(-.2, S(t*.9))*34+26; p.kutu.a = Math.max(0, S(t*.6))*.35; },
    yuru:['tek1','tek2'], dus:'Tekerleri gitti, tank durdu!'},
  zeplin:{ad:'Fırtına Zeplini', cag:'Yukarı bak, zeplin geliyor!', at:[190,320], ucar:1,
    cek:[190,140,46], on:92,
    govde:[['e','a',190,140,182,92],['k','k',96,58,10,164,150,0],['k','k',274,58,10,164,150,0],['k','dm',150,226,8,40,20,0],['k','dm',222,226,8,40,20,0]],
    P:[
      {id:'kuyruk', h:[352,64,28], pv:[330,140], o:[['p','b',[[300,112],[340,26],[386,22],[372,140]],16,0],['p','b',[[300,168],[340,250],[386,254],[372,140]],16,0],['k','k',318,130,60,18,60,0]]},
      {id:'burun', h:[28,140,28], pv:[28,140], tk:-34, o:[['k','k',22,72,12,136,14,60],['k','k',-40,134,136,12,14,60],['d','dm',28,140,18,40,40]]},
      {id:'perv1', h:[112,252,27], pv:[112,252], tk:30, o:[['k','k',106,200,12,104,12,70],['k','k',60,246,104,12,12,70]]},
      {id:'perv2', h:[270,252,27], pv:[270,252], tk:30, o:[['k','k',264,200,12,104,12,70],['k','k',218,246,104,12,12,70]]},
      {id:'gondol', h:[190,308,29], pv:[190,240], o:[['k','k',154,240,6,30,6,0],['k','k',220,240,6,30,6,0],['p','a',[[122,268],[258,268],[240,348],[140,348]],80,0],['k','k',118,262,144,14,90,0],['k','kr',132,282,20,22,84,0],['k','kr',228,282,20,22,84,0]]}],
    har:function(d, t, p){ d.by = S(t*.55)*36-10; d.ba = S(t*.4)*.05; p.kuyruk.a = S(t*.7)*.16; p.gondol.a = S(t*.9)*.2; p.burun.a = t*.55; p.perv1.a = t*.7; p.perv2.a = -t*.7; }},
  tren:{ad:'Kara Tren', cag:'Kara Tren raydan çıktı!', at:[86,70],
    cek:[196,226,44], on:66,
    govde:[['k','a',70,164,190,124,100,0],['k','dm',84,158,12,136,108,0],['k','dm',146,158,10,30,108,0],['k','dm',236,158,12,136,108,0],['k','k',24,292,336,24,116,0],['k','k',58,176,16,104,104,0]],
    P:[
      {id:'baca', h:[106,82,28], pv:[106,164], o:[['k','k',90,84,32,84,40,0],['p','dm',[[78,46],[134,46],[122,90],[90,90]],50,0]]},
      {id:'kabin', h:[310,140,31], pv:[310,292], o:[['k','b',256,86,104,208,112,0],['k','k',246,72,124,18,126,0],['k','k',256,190,104,10,118,0],['k','kr',274,210,68,44,116,0]]},
      {id:'fener', h:[34,214,26], pv:[60,214], o:[['k','dm',30,206,34,16,20,0]]},
      {id:'mahmuz', h:[22,330,27], pv:[60,310], o:[['p','dm',[[60,296],[60,372],[-12,376]],90,0],['k','k',36,300,26,14,100,0]]},
      {id:'tek1', h:[120,348,29], pv:[120,348], tk:44, o:teker(120,348,46,50)},
      {id:'tek2', h:[272,348,29], pv:[272,348], tk:44, o:teker(272,348,46,50)}],
    har:function(d, t, p){ d.by = -Math.abs(S(t*2.2))*3*d.yer+(1-d.yer)*38; d.ba = S(t*1.3)*.012*d.yer; p.baca.a = S(t*1.1)*.16; p.kabin.a = S(t*.9)*.035; p.fener.dy = S(t*.8)*34; p.mahmuz.a = Math.max(0, S(t*.7))*.4; },
    yuru:['tek1','tek2'], dus:'Tekerleri gitti, tren durdu!'}
};
var SIRA = ['robot','kale','tank','zeplin','tren'];

function bossMu(b){ return b%5 === 0; }
function boss(b){ return SIRA[(b/5-1)%5]; }
/* Yeni bir boss kurar. can = o bölümün tahta canı, G = sağa sola gezeceği yol (380'lik ölçüde) */
function kur(b, can, G){ var id = boss(b), Q = B[id], tur = Math.floor((b/5-1)/5); can *= 1+b*.035; var d = {id:id, Q:Q, ad:(tur ? 'Kızgın ' : '')+Q.ad, tur:tur, G:G, t:0, yer:1, hk:.85+Math.min(.5, b*.012), kapi:0, kt:0, asama:1, bx:0, by:0, ba:0, atT:3.5, p:{}, L:[]};
  Q.P.forEach(function(q, i){ var p = {id:q.id, q:q, a:0, dx:0, dy:0, no:i}; d.p[q.id] = p; d.L.push(p); });
  d.H = d.L.filter(function(p){ return p.q.h; }).map(function(p, i){ return {pr:p, px:p.q.h[0], py:p.q.h[1], r:p.q.h[2], hp:can*(1.5+tur*.3), zirh:tur > 0 && i%2 === 0}; });
  d.H.push({cek:true, px:Q.cek[0], py:Q.cek[1], r:Q.cek[2], hp:can*(4.4+tur)}); d.top = d.H.reduce(function(a, h){ return a+h.hp; }, 0); adim(d, 0); return d; }
function adim(d, dt){ var Q = d.Q, y = Q.yuru, dur = y && y.every(function(k){ return d.p[k].yok; }); d.t += dt*d.hk; d.yer += ((dur ? 0 : 1)-d.yer)*(1-Math.exp(-dt*2)); d.fz = (d.fz||0)+dt*d.hk*.5*d.yer; d.bx = S(d.fz)*d.G; Q.har(d, d.t, d.p);
  d.L.forEach(function(p){ if (p.q.tk && Q.yuru) p.a = d.bx/p.q.tk; });
  /* son aşama: çekirdeğin kapısı açılıp kapanır, açık kalma süresi turla kısalır */
  if (d.asama === 2){ d.kt += dt; var T = 4.6, ac = Math.max(1.9, 2.9-d.tur*.3), u = d.kt%T, k = u < ac ? 1 : 0; d.kapi += (k-d.kapi)*(1-Math.exp(-dt*7)); } }
/* Parça üstündeki noktanın boss çizimindeki o anki yeri; parça yoksa gövde */
function yeri(d, p, x, y){ if (p){ var v = p.q.pv||[190,200], s = S(p.a), k = C(p.a), X = x-v[0], Y = y-v[1]; x = v[0]+X*k-Y*s+p.dx; y = v[1]+X*s+Y*k+p.dy; } var a = d.ba, c = C(a), n = S(a), U = x-190, W = y-300; return {x:190+U*c-W*n+d.bx, y:300+U*n+W*c+d.by}; }
function odul(b, ilk){ return Math.round((70+Math.min(b, 60)*9)*(ilk ? 1 : .5)/5)*5; }

/* ---------- Bölüm kuralları ---------- */
/* Her birkaç bölümde yeni bir durak türü: açıldığı bölümde mutlaka çıkar */
var YENI = [[6,'balon','Uçan balonlar!'],[9,'fici','Kırmızı fıçıyı vur, hepsi dağılsın!'],[12,'gecit','Kayan kapı! Aradan geçir.'],[16,'kacak','Kaçak tahta! Vurunca yer değiştirir.']], RUZ = 8;
function duraklar(b, rng){ var r = rng(b*991+17), tipler = ['dik','ray'];
  if (b >= 2) tipler.push('siper','ip','cik'); if (b >= 3) tipler.push('renk','donen'); if (b >= 4) tipler.push('zirh','kalkan'); if (b >= 5) tipler.push('sira','araba'); if (b >= 7) tipler.push('altin','karma'); YENI.forEach(function(y){ if (b >= y[0]) tipler.push(y[1]); });
  if (b > 12) tipler = tipler.filter(function(t){ return t !== 'dik'; });
  var D = [], n = bossMu(b) ? 3 : b < 3 ? 3 : b < 8 ? 4 : 5; for (var i=0;i<n;i++){ var t, d = 0; do t = b === 1 ? ['dik','ray','dik'][i] : tipler[Math.floor(r()*tipler.length)]; while (b > 1 && D.indexOf(t) >= 0 && d++ < 60); D.push(t); }
  YENI.forEach(function(y){ if (b === y[0] && D.indexOf(y[1]) < 0) D[1] = y[1]; }); D.push(bossMu(b) ? 'boss' : 'dev'); return D; }
/* Rüzgâr: -1..1. Mermiyi iter, bayrak yönünü gösterir. Boss durağında esmez. */
function ruzgar(b, di, tip, rng){ if (b < RUZ || tip === 'boss' || tip === 'dev') return 0; var r = rng(b*53+di*7+5); r(); if (b === RUZ ? di !== 1 : r() > (b < 20 ? .4 : .6)) return 0; var g = .45+Math.min(.55, r()*.35+(b-RUZ)*.015); /* duvar arkasına ancak dik inen mermi girer: orada rüzgâr hep karşıdan eser */ return r() < .5 || tip === 'siper' || tip === 'karma' ? -g : g; }
function haber(b){ if (bossMu(b)) return 'BOSS BÖLÜMÜ!'; if (b === RUZ) return 'Yeni: rüzgâr var!'; var y = YENI.filter(function(q){ return q[0] === b; })[0]; return y ? 'Yeni: '+y[2] : ''; }
function tabela(b){ var k = (5-b%5)%5; return k ? ['BOSS', k+' BÖLÜM SONRA'] : ['DİKKAT', 'BOSS BÖLÜMÜ']; }

/* ---------- 2 boyutlu çizim ---------- */
function rng(s){ return function(){ s |= 0; s = s+0x6D2B79F5|0; var t = Math.imul(s^s>>>15, 1|s); t = t+Math.imul(t^t>>>7, 61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
var TON = {a:['#B4814A','#A97540','#BC8A52'], b:['#CF9F60','#C79558','#D6A96A'], k:['#6F4724','#75492A','#694321']}, DUZ = {dm:'#69727a', kr:'#1f1a17', kz:'#A8402F', bz:'#E2D3AE'};
function doldur(c, m, x, y, w, h, t){ if (DUZ[m]){ c.fillStyle = DUZ[m]; c.fillRect(x, y, w, h); if (m === 'dm'){ c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x, y, w, Math.min(5, h*.3)); } return; }
  var r = rng(t), dik = h > w*1.3, L = dik ? w : h, n = Math.max(1, Math.round(L/26)), q = L/n; for (var i=0;i<n;i++){ c.fillStyle = TON[m][Math.floor(r()*3)]; dik ? c.fillRect(x+i*q, y, q+.5, h) : c.fillRect(x, y+i*q, w, q+.5); c.strokeStyle = 'rgba(70,40,14,.28)'; c.lineWidth = 1.2; c.beginPath(); if (i){ dik ? (c.moveTo(x+i*q, y), c.lineTo(x+i*q, y+h)) : (c.moveTo(x, y+i*q), c.lineTo(x+w, y+i*q)); } for (var j=0;j<2;j++){ var o = i*q+q*(.3+r()*.45); if (dik){ c.moveTo(x+o, y); c.bezierCurveTo(x+o+3, y+h*.3, x+o-3, y+h*.6, x+o, y+h); } else { c.moveTo(x, y+o); c.bezierCurveTo(x+w*.3, y+o+3, x+w*.6, y+o-3, x+w, y+o); } } c.stroke(); }
  var g = dik ? c.createLinearGradient(x, 0, x+w, 0) : c.createLinearGradient(0, y, 0, y+h); g.addColorStop(0, 'rgba(255,236,200,.2)'); g.addColorStop(.45, 'rgba(255,236,200,0)'); g.addColorStop(1, 'rgba(35,16,4,.34)'); c.fillStyle = g; c.fillRect(x, y, w, h); }
function oge(c, o, i){ var m = o[1], x, y, w, h; function yol(){ c.beginPath(); if (o[0] === 'k') c.rect(o[2], o[3], o[4], o[5]); else if (o[0] === 'd') c.arc(o[2], o[3], o[4], 0, TAU); else if (o[0] === 'e') c.ellipse(o[2], o[3], o[4], o[5], 0, 0, TAU); else { o[2].forEach(function(p, j){ j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); } }
  if (o[0] === 'k'){ x = o[2]; y = o[3]; w = o[4]; h = o[5]; } else if (o[0] === 'd'){ x = o[2]-o[4]; y = o[3]-o[4]; w = h = o[4]*2; } else if (o[0] === 'e'){ x = o[2]-o[4]; y = o[3]-o[5]; w = o[4]*2; h = o[5]*2; } else { var X = o[2].map(function(p){ return p[0]; }), Y = o[2].map(function(p){ return p[1]; }); x = Math.min.apply(0, X); y = Math.min.apply(0, Y); w = Math.max.apply(0, X)-x; h = Math.max.apply(0, Y)-y; }
  if (!c) return [x, y, w, h]; c.save(); yol(); c.clip(); doldur(c, m, x, y, w, h, i*31+Math.round(x)); if (o[0] === 'e'){ for (var j=1;j<6;j++){ c.strokeStyle = 'rgba(74,46,20,.55)'; c.lineWidth = 3; c.beginPath(); c.ellipse(o[2], o[3], o[4], o[5]*Math.abs(1-j*.333), 0, 0, TAU); c.stroke(); } } c.restore();
  yol(); c.lineJoin = 'round'; c.strokeStyle = m === 'dm' || m === 'kr' ? '#23272b' : m === 'kz' ? '#5f1f16' : '#43290f'; c.lineWidth = m === 'kz' || w < 14 ? 2 : 3.4; c.stroke();
  if (o[0] === 'k' && !DUZ[m] && w > 40 && h > 12){ c.fillStyle = '#3b4147'; [[8,8],[w-8,8],[8,h-8],[w-8,h-8]].forEach(function(p){ if (h < 24) p[1] = h/2; c.beginPath(); c.arc(x+p[0], y+p[1], 2.6, 0, TAU); c.fill(); }); } }
var on = {};
/* Parçanın hazır resmi: im, x, y, w, h (380x400 ölçüsünde) */
function resim(id, k){ var a = id+k; if (on[a]) return on[a]; var L = k === 'govde' ? B[id].govde : B[id].P[k].o, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; L.forEach(function(o){ var q = oge(null, o); x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]+q[2]); y1 = Math.max(y1, q[1]+q[3]); }); x0 -= 4; y0 -= 4; var w = x1-x0+4, h = y1-y0+4, T = document.createElement('canvas'); T.width = Math.ceil(w*2); T.height = Math.ceil(h*2); var c = T.getContext('2d'); c.scale(2, 2); c.translate(-x0, -y0); L.forEach(function(o, i){ oge(c, o, i+1); }); return (on[a] = {im:T, x:x0, y:y0, w:w, h:h}); }
/* Çekirdeğin çelik kapısı: k = açıklık (0 kapalı, 1 açık) */
function kapi(c, Q, k){ var x = Q.cek[0], y = Q.cek[1], r = Q.cek[2]+7, w = r*(1-k*.86); c.lineWidth = 3; [-1,1].forEach(function(s){ var X = s < 0 ? x-r : x+r-w; c.fillStyle = '#7b848c'; c.fillRect(X, y-r, w, r*2); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(X, y-r, w, 7); c.strokeStyle = '#23272b'; c.strokeRect(X, y-r, w, r*2); if (k < .5){ c.fillStyle = '#B08A34'; c.fillRect(X+w*.2, y-6, w*.6, 12); } }); c.strokeStyle = '#3b4147'; c.lineWidth = 7; c.strokeRect(x-r-3, y-r-3, r*2+6, r*2+6); }
/* Bütün boss (garaj kupası ve oyun). d yoksa duran hâli çizilir. arka: bir parça çizilmeden önce çağrılır */
function ciz(c, id, d){ var Q = B[id]; c.save(); if (d){ c.translate(d.bx+190, d.by+300); c.rotate(d.ba); c.translate(-190, -300); }
  function pr(i){ var q = Q.P[i], p = d && d.L[i]; if (p && p.yok) return; var R = resim(id, i), v = q.pv||[0,0]; c.save(); if (p){ c.translate(v[0]+p.dx, v[1]+p.dy); c.rotate(p.a); c.translate(-v[0], -v[1]); } c.drawImage(R.im, R.x, R.y, R.w, R.h); c.restore(); }
  var arka = {bayrak:1, kuyruk:1, perisk:1, kutu:1, baca:1, namlu:1, gondol:1}; Q.P.forEach(function(q, i){ if (arka[q.id]) pr(i); }); var G = resim(id, 'govde'); c.drawImage(G.im, G.x, G.y, G.w, G.h); Q.P.forEach(function(q, i){ if (!arka[q.id]) pr(i); }); c.restore(); }

kok.BOSS = {B:B, SIRA:SIRA, bossMu:bossMu, boss:boss, kur:kur, adim:adim, yeri:yeri, odul:odul, duraklar:duraklar, ruzgar:ruzgar, haber:haber, tabela:tabela, YENI:YENI, resim:resim, kapi:kapi, ciz:ciz, rng:rng};
})(window);
