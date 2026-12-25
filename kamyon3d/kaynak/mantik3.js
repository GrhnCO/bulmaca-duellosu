/* Dev Teker Şov 3B'nin kendi sürüş ve bölüm mantığı (24.12 istekleri).
   Eski oyunun mantığı mantik.js'te aynen durur; buradan yalnız araç listesi, zemin ve kayıt işleri alınır.
   Yeni: geri vites ileriyle aynı hızda, nitro, süper zıplama, ön takla, fırıl, 10 bölüm.
   Altınlar elle dizilmez: önce bir araç bölümü gerçekten sürer, altınlar onun uçtuğu yola konur. Böylece hepsi toplanabilir. */
import CK from './mantik.js';

var G = 1000, WB = 55, ALTIN_YARICAP = 105, BOLUM_SAYISI = 10, V_TAVAN = 780;
var NITRO = {hiz:1.4, ivme:2.1, harca:1/2.6, dol:1/8, enAz:0.15, zipla:0.2, altin:0.03};
var ZIPLA = 430, SUPER = 690, FIRIL_SURE = 1.15;
var ODUL = Object.assign({}, CK.ODUL, {firil:5, tam:20, atla:3, surat:4, hedef:5, carp:2});
var ARACLAR = ['turuncu','yesil','ari','mavi','gece','kaplan','dozer','cekirge','tank1','elmas','mor','yaris7','lav','buz','dedektif','seker','tank2','ejder','gumus','alevtank','mamut'];
var HAZIR = ['turuncu','yesil','ari'];
function arac(id){ return CK.KAMYONLAR.filter(function(k){ return k.id === id; })[0] || CK.KAMYONLAR[0]; }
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
  if (k.tur !== 'araba') return k;
  var t = {}, n = 0; PARCA.forEach(function(p){ t[p.id] = parcaTakili(kayit, k.id, p.id); if (t[p.id]) n++; });
  if (!n) return k;
  return Object.assign({}, k, {parca:t, ezer:n === PARCA.length, gor:k.id + PARCA.map(function(p){ return t[p.id] ? 1 : 0; }).join(''),
    teker:t.teker ? Math.max(32, k.teker + 6) : k.teker, hiz:k.hiz*(t.motor ? 1.06 : 1), ivme:k.ivme*(t.motor ? 1.15 : 1), zip:t.yay ? 1.15 : 1});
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
  var R = k.teker, de = olay || function(){};
  function zem(x){ return CK.zemin(b, x); }
  function egim(x){ return Math.atan2(zem(x+WB)-zem(x-WB), 2*WB); }
  topcu(b, s, k, g, dt, de);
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
  var enHiz = k.hiz*(nAc ? NITRO.hiz : 1), ivme = k.ivme*(nAc ? NITRO.ivme : 1), ileri = g.gaz || (nAc && !g.fren);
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
    if (!a.alindi){ var dx = a.x-s.x, dy = a.y-(s.y+20); if (dx*dx+dy*dy < ALTIN_YARICAP*ALTIN_YARICAP){ a.alindi = true; s.nitro = Math.min(1, s.nitro + NITRO.altin); de('altin', {altin:a}); } } }
  s.eskiX = s.x;
}

/* --- Bölümler: aynı numara => aynı yol --- */
/* Her bölümün parçaları sırayla. r: küçük rampa, b: büyük rampa, d: dev rampa (altında arabalar), c: çift rampa,
   t: tepeler, w: dalga, a: arabalar, z: düz yol altını, s: süper zıplama altını, n: nitroyla geçilen büyük rampa */
var PLAN = [
  'r a z b a t r a d a',
  'r z a c a b t n a z d a',
  'z r a w b a s d a t c a',
  'r a n a w c z a d t a s b a',
  'z a b w a s c a d a n t a r a',
  'r a d z a n w a b s a d t c a',
  'z c a d a w s a n b a t d a z a',
  'r a n w a d s a c b a z d a n a',
  'z a d c a s w n a d b a t s a d a',
  'r a d n a w s a d c a z b a n t a d a'
];
function bolumUret(no){
  no = Math.max(1, Math.min(BOLUM_SAYISI, no));
  var r = CK.rng(4211 + no*6007), x = 400, h = 0, pts = [[-400,0],[0,0],[400,0]], arabalar = [], altinlar = [], isaret = [], siralar = [], hedefler = [{x:525, tur:'tahta', h:112}];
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
    s:function(){ ekle(380, 0); isaret.push({tur:'super', x:x}); hedef(x+880, 'varil'); hedef(x+1070, 'tahta'); ekle(1150, 0); }
  };
  PLAN[no-1].split(' ').forEach(function(p){ P[p]();
    if (h > 260) ekle(420, -170); if (h < -260) ekle(520, 170); });
  ekle(300, 0); var bitis = x; ekle(1400, 0);
  var b = {no:no, pts:pts, bitis:bitis, arabalar:arabalar, altinlar:altinlar, isaret:isaret, siralar:siralar, hedefler:hedefler, tema:(no-1)%CK.TEMALAR.length, muzik:1000+no*31};

  /* örnek sürüş: altınlar onun geçtiği yere */
  var k = {hiz:520, ivme:620, donus:7, teker:31}, s = aracYeni(k), yol = [], i = 0, dt = 1/120, bos = {pts:pts, arabalar:[], altinlar:[], siralar:[], hedefler:[]};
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
  o.cikan = (a && a.cikan) || (b && b.cikan) || {}; return o;
}
export default Object.assign({}, CK, {ODUL:ODUL, ARACLAR:ARACLAR, HAZIR:HAZIR, BOLUM_SAYISI:BOLUM_SAYISI, NITRO:NITRO, arac:arac, kamyonYeni:aracYeni, adim:adim, bolumUret:bolumUret, birlestir:birlestir, PARCA:PARCA, fiyat:fiyat, donat:donat, ezebilir:ezebilir, parcaVar:parcaVar, parcaTakili:parcaTakili, eskiyeHediye:eskiyeHediye, kopruYuk:kopruYuk, KOPRU_EGIM:KOPRU_EGIM, altinEksik:altinEksik});
