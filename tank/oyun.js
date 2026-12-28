/* Tank Ustası: oyun. Tankı oyuncu sürer (ileri, geri), namluyu kendisi kaldırıp indirir ve ateş eder.
   Ceza yok: mermi bitmez, süre yok. İsabet yalnız yıldız sayısını değiştirir. */
(function(){
'use strict';
var $ = function(i){ return document.getElementById(i); }, C = window.CIZ, B_ = window.BOSS, TAU = Math.PI*2, rnd = Math.random;

/* ---------- Kayıt: hiçbir şey azalmaz, kazanılan ve harcanan ayrı tutulur ---------- */
var A1 = 'tk_kayit', A2 = 'tk_kayit_yedek', AYR = 'tk_ayar';
function bos(){ return {v:1, kz:0, hc:0, bol:1, yl:{}, gv:1, nm:0, hz:0, sl:{}, by:{orman:1}, sb:'orman', th:0, tm:0, bs:{}}; }
function oku(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }
function sayi(x, en){ x = Math.floor(+x); return x > 0 ? Math.min(x, en) : 0; }
function birles(a, b){ if (!b || typeof b !== 'object') return a; var r = bos();
  ['kz','hc','th','tm'].forEach(function(k){ r[k] = Math.max(sayi(a[k],1e8), sayi(b[k],1e8)); });
  r.bol = Math.max(1, sayi(a.bol,9999), sayi(b.bol,9999)); r.gv = Math.max(1, sayi(a.gv,6), sayi(b.gv,6)); r.nm = Math.max(sayi(a.nm,NM), sayi(b.nm,NM)); r.hz = Math.max(sayi(a.hz,HZ), sayi(b.hz,HZ));
  SILAH.forEach(function(s){ if ((a.sl||{})[s.id] || (b.sl||{})[s.id]) r.sl[s.id] = 1; });
  Object.keys(C.BOYA).forEach(function(s){ if ((a.by||{})[s] || (b.by||{})[s]) r.by[s] = 1; });
  [a.yl||{}, b.yl||{}].forEach(function(y){ Object.keys(y).forEach(function(n){ if (/^\d{1,4}$/.test(n)) r.yl[n] = Math.max(r.yl[n]||0, sayi(y[n],3)); }); });
  B_.SIRA.forEach(function(s){ var n = Math.max(sayi((a.bs||{})[s],9999), sayi((b.bs||{})[s],9999)); if (n) r.bs[s] = n; });
  r.sb = r.by[b.sb] ? b.sb : r.by[a.sb] ? a.sb : 'orman'; return r; }

var NM = 12, HZ = 10;
var SILAH = [
  {id:'mk', ad:'Makineli',   p:160,  gv:2, y:'Sen ateş ederken o da ateş eder.'},
  {id:'rk', ad:'Roketatar',  p:400,  gv:3, y:'Düğmeye bas: 4 roket hedefini kendi bulur.'},
  {id:'hv', ad:'Havan topu', p:750,  gv:4, y:'Düğmeye bas: yan yana duran tahtaları birden vurur.'},
  {id:'dr', ad:'Dron',       p:1300, gv:5, y:'Üstünde uçar, sana yardım eder.'},
  {id:'ry', ad:'Ray topu',   p:2200, gv:6, y:'Mermin tahtayı deler, arkadakini de vurur.'}];
var RUTBE = [[0,'Acemi Nişancı'],[60,'Nişancı'],[200,'Keskin Göz'],[450,'Usta Nişancı'],[900,'Tank Kaptanı'],[1600,'Demir Komutan'],[3000,'Efsane Komutan']];
function nmP(k){ return Math.round(60*Math.pow(1.35, k)/10)*10; }
function hzP(k){ return Math.round(50*Math.pow(1.4, k)/10)*10; }
function hasar(nm){ return Math.pow(1.22, nm); }
function bekle(hz){ return .85*Math.pow(.915, hz); }
function para(){ return Math.max(0, K.kz-K.hc); }
function rutbe(){ var r = RUTBE[0], s = null; RUTBE.forEach(function(x){ if (K.th >= x[0]) r = x; else if (!s) s = x; }); return {ad:r[1], sonra:s}; }

/* Kupalar ayrıca kendi yerinde de durur: eski sürüm açılırsa silinmesin */
var A3 = 'tk_boss', K = birles(birles(bos(), birles(birles(bos(), oku(A2)), oku(A1))), {bs:oku(A3)||{}, sb:(oku(A1)||{}).sb});
/* Önce diskteki kayıtla birleşir: 3 boyutlu oyun ayrı sekmede açıksa biri ötekinin kazancını ezmesin */
function kaydet(){ try { K = birles(birles(bos(), oku(A1)), K); var j = JSON.stringify(K); localStorage.setItem(A1, j); localStorage.setItem(A2, j); localStorage.setItem(A3, JSON.stringify(K.bs)); } catch(e){} }
/* 3 boyutlu oyunun dronları ve parçaları kendi yerinde durur; kayıt kodu onları da taşır, yüklenen kod hiçbirini azaltmaz */
function enCok(a, b){ if (b && typeof b === 'object'){ var r = Object.assign({}, a && typeof a === 'object' ? a : {}); Object.keys(b).forEach(function(k){ r[k] = enCok(r[k], b[k]); }); return r; } return Math.max(sayi(a,1e8), sayi(b,1e8)); }
function ucB(j){ var r = {}; [['dn','tk_dron'],['pr','tk_parca']].forEach(function(x){ var v = oku(x[1]); if (j && j[x[0]]){ v = enCok(v, j[x[0]]); try { localStorage.setItem(x[1], JSON.stringify(v)); } catch(e){} } if (v) r[x[0]] = v; }); return r; }
var ayar = Object.assign({ses:1, muzik:true}, oku(AYR)||{});
function ayarKaydet(){ try { localStorage.setItem(AYR, JSON.stringify(ayar)); } catch(e){} }

/* ---------- Ses ---------- */
var AC = null, ana, muzG, efG, gur, SEV = [0,.28,.6];
function sesAc(){ if (AC){ if (AC.state !== 'running') AC.resume(); return; } try { AC = new (window.AudioContext||window.webkitAudioContext)(); } catch(e){ return; }
  ana = AC.createGain(); ana.connect(AC.destination); muzG = AC.createGain(); muzG.connect(ana); efG = AC.createGain(); efG.connect(ana); gur = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); var d = gur.getChannelData(0); for (var i=0;i<d.length;i++) d[i] = rnd()*2-1; sesUygula(); }
function sesUygula(){ if (!AC) return; ana.gain.setTargetAtTime(SEV[ayar.ses], AC.currentTime, .08); muzG.gain.setTargetAtTime(ayar.muzik ? .5 : 0, AC.currentTime, .15); }
function nota(f, t, s, tip, v, h, f2){ var o = AC.createOscillator(), g = AC.createGain(); o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t+s); o.connect(g); g.connect(h||efG); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t+.012); g.gain.exponentialRampToValueAtTime(.0001, t+s); o.start(t); o.stop(t+s+.03); }
function hisirt(t, s, v, fr, h){ var b = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); b.buffer = gur; b.loop = true; f.type = 'lowpass'; f.frequency.setValueAtTime(fr, t); f.frequency.exponentialRampToValueAtTime(Math.max(60, fr*.25), t+s); b.connect(f); f.connect(g); g.connect(h||efG); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t+s); b.start(t, rnd()*.5); b.stop(t+s+.03); }
var SES = {
  top:function(t){ hisirt(t, .32, .55, 900+K.nm*20); nota(130-K.gv*8, t, .3, 'triangle', .6, null, 42); },
  mk:function(t){ hisirt(t, .06, .14, 2200); }, roket:function(t){ hisirt(t, .7, .3, 1800); }, havan:function(t){ nota(90, t, .35, 'sine', .7, null, 45); hisirt(t, .2, .3, 500); },
  tik:function(t){ nota(240, t, .09, 'square', .1); hisirt(t, .08, .3, 1500); }, kir:function(t){ hisirt(t, .22, .55, 2600); hisirt(t+.05, .2, .35, 1300); nota(170, t, .12, 'square', .13, null, 80); },
  buyuk:function(t){ hisirt(t, 1.1, .7, 1500); nota(95, t, .8, 'triangle', .6, null, 35); for (var i=0;i<6;i++) hisirt(t+.12+i*.11, .12, .3, 2400); },
  tam:function(t){ nota(880, t, .12, 'sine', .2); nota(1318, t+.08, .2, 'sine', .18); }, celik:function(t){ nota(620, t, .22, 'triangle', .16); nota(930, t, .16, 'sine', .1); }, yanlis:function(t){ nota(200, t, .16, 'sine', .25); },
  al:function(t){ [196,294,392,587].forEach(function(f,i){ nota(f, t+i*.09, .32, 'triangle', .26); }); hisirt(t, .15, .4, 1200); }, bitis:function(t){ [392,392,523,659,523,659,784].forEach(function(f,i){ nota(f, t+i*.13, .3, 'triangle', .26); nota(f/2, t+i*.13, .3, 'square', .05); }); }
};
function cal(a){ if (AC && ayar.ses && AC.state === 'running') SES[a](AC.currentTime); }
var mz = {t:0, a:0, ac:false, r:null}; function muzikAc(b){ if (!AC) return; var r = C.rng(b*77+5), g = [0,3,5,7,10]; mz.m = []; for (var i=0;i<32;i++) mz.m.push(i%2 && r()<.55 || r()<.25 ? null : g[Math.floor(r()*5)]); mz.k = [98,110,87,104][b%4]; mz.a = 0; mz.t = AC.currentTime+.1; mz.ac = true; }
/* Müzik: yalnız yumuşak zemin + ezgi. Davul, bas vuruşu ve hışırtı yok (sürekli "dong dong" yoruyordu); vuruş sesleri yalnız ateş edince. */
function zemin(f, t, s, v){ var o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.connect(g); g.connect(muzG); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t+s*.4); g.gain.linearRampToValueAtTime(.0001, t+s); o.start(t); o.stop(t+s+.03); }
function muzikSur(){ if (!AC || !mz.ac || !ayar.muzik || !ayar.ses || AC.state !== 'running') return; if (mz.t < AC.currentTime-.5) mz.t = AC.currentTime+.05;
  while (mz.t < AC.currentTime+.22){ var a = mz.a, k = mz.k*Math.pow(2, [0,0,-4,-2][Math.floor(a/16)%4]/12); if (a%16 === 0){ zemin(k*2, mz.t, 3.6, .05); zemin(k*3, mz.t, 3.6, .035); } var m = mz.m[a%32]; if (m !== null && (Math.floor(a/32)%2 || a%2 === 0)) nota(mz.k*2*Math.pow(2, m/12), mz.t, .24, 'triangle', .13, muzG); mz.t += .155; mz.a++; } }

/* ---------- Ekran ve ölçü ---------- */
var cv = $('sahne'), c = cv.getContext('2d'), VW = 960, VH = 720, OL = 1, ZY = 576, S = null, SK = '';
function olcu(){ var w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio||1); cv.width = Math.round(w*d); cv.height = Math.round(h*d); OL = Math.min(h/720, w/900); VW = w/OL; VH = h/OL; ZY = Math.round(VH > 900 ? VH*.7 : VH*.80); OLD = OL*d; SK = ''; if (typeof ekran !== 'undefined' && ekran === 'garaj') gCiz(1); }
var OLD = 1;
function sahneHazir(tn){ var k = tn+'|'+Math.round(VW)+'|'+Math.round(VH); if (SK === k) return; SK = k; S = C.sahne(tn, Math.ceil(Math.max(1300, VW)), Math.ceil(VH), ZY); }

/* ---------- Oyun durumu ----------
   Tankı oyuncu sürer. x dünya koordinatıdır, tank ekranda hep aynı yerde durur (kam = tx - tankX).
   Yol engebelidir: tank eğime göre yatar, mermi "tankın eğimi + namlu açısı" ile çıkar ve yerçekimiyle düşer. */
var ekran = 'menu', oy = null, z = 0, sec = 1, YC = 900, HIZ0 = 1000, SUR = 290, RUZ = 300;
var tus = {ileri:0, geri:0, yuk:0, asa:0, ates:0}, tx = 0, hiz = 0, egim = 0, aci = -.2, aciT = 0, geri = 0, dolu = 0, tekAt = false, mkT = 0, drT = 0, rkT = 0, hvT = 0;
var mer = [], par = [], duman = [], yazi = [];
function tankX(){ return Math.min(196, VW*.205); }
function kam(){ return tx-tankX(); }
function burun(){ var G = C.GOVDE[K.gv]; return G.L*.53*G.s; }
/* Hedef alanı, tank durak çizgisindeyken ekrandaki yeriyle */
function alan(){ var gv = K.gv, X0 = tankX()+C.mil(gv).x+C.namluBoy(gv, K.nm)+78; var q = Math.max(X0, Math.min(VW*.5, tankX()+380)); return {x0:q, x1:Math.min(VW-54, tankX()+760), y0:ZY-Math.min(400, ZY-150), y1:ZY-92}; }
function temaNo(b){ return Math.floor((b-1)/3)%C.TEMA.length; }
function can(b){ return 1+.17*Math.min(b-1, 60); }
var DEVS = ['kale','cark','gemi','ucak','robot'];

/* Durak listesi, rüzgâr ve bosslar boss.js'te: iki oyunda aynı */
function duraklar(b){ return B_.duraklar(b, C.rng); }
var AD = {kirmizi:'KIRMIZI', mavi:'MAVİ', sari:'SARI', yesil:'YEŞİL'};

/* ---------- Yol: durak yerleri ve tepeler ---------- */
function haritaKur(){ var b = oy.b, R = C.rng(b*577+29), A = alan(), T = [], X = [], D = VW*.6+900, dik = .045+.075*Math.min(1, (b-1)/8), i, w, h;
  for (i=0;i<oy.D.length;i++){ X.push(i ? X[i-1]+D : 900); var son = X[i]-tankX()+A.x0-50, bas = i ? X[i-1]-tankX()+VW+30 : 190, p = son;
    while (p-bas > 330){ w = Math.min(p-bas, 400+R()*330); h = w*dik*(.62+R()*.38); T.push({x:p-w/2, w:w, h:h}); p -= w+R()*90; }
    for (var j=0;j<5;j++){ w = 70+R()*60; T.push({x:bas+w+R()*Math.max(1, son-bas-2*w), w:w, h:w*.055*Math.min(1, .5+b*.08)}); }
    /* hedef alanında hafif tepe: tahtalar tepenin üstünde durur */
    if (['dik','renk','sira','zirh'].indexOf(oy.D[i]) >= 0 && b > 1){ w = Math.min(520, A.x1-A.x0+34); T.push({x:X[i]-tankX()+(A.x0+A.x1)/2+17, w:w, h:w*dik*R()}); } }
  oy.X = X; oy.tepe = T; }
function yuk(x){ if (!oy || !oy.tepe) return 0; var s = 0, T = oy.tepe; for (var i=0;i<T.length;i++){ var u = (x-T[i].x)/T[i].w; if (u > -.5 && u < .5){ var c0 = Math.cos(u*Math.PI); s += T[i].h*c0*c0; } } return s; }
function yerY(x){ return ZY-yuk(x); }
function durus(){ var G = C.GOVDE[K.gv], l = G.L*.42*G.s, a = yerY(tx-l), b = yerY(tx+l); return {y:Math.min((a+b)/2, yerY(tx)+5), e:Math.atan2(b-a, 2*l)}; }

function yerler(n, r, R, dik){ var A = alan(), L = [], den = 0; while (L.length < n && den < 900){ den++; var p = {x:A.x0+R()*(A.x1-A.x0), y:A.y0+R()*(A.y1-A.y0)}; var bos = r*2+16-(den>400?14:0); if (L.every(function(q){ return Math.hypot(q.x-p.x, q.y-p.y) > bos && (!dik || Math.abs(q.x-p.x) > r*.7); })) L.push(p); } return L; }

function durakKur(){
  var b = oy.b, tip = oy.D[oy.di], R = C.rng(b*131+oy.di*37+3), A = alan(), h = can(b), T = [], r = Math.max(25, 42-b*.9), sekil = ['yuvarlak','kare','kalkan'], n = Math.min(7, 4+Math.floor(b/3)), i, en = A.x1-A.x0, o0 = oy.X[oy.di]-tankX();
  oy.gorev = null; oy.tip = tip; oy.o0 = o0; oy.duvar = []; oy.donen = null; oy.duydu = false; oy.var = false; oy.gor = 0; oy.dev = null; oy.boss = null; oy.at = []; oy.rz = B_.ruzgar(b, oy.di, tip, C.rng);
  function ekle(o){ o = Object.assign({r:r, hp:h, renk:'kirmizi', sekil:sekil[Math.floor(R()*3)], tip:'dik', faz:R()*TAU, sal:0, gel:-T.length*.08, no:'', hiz:1, x:0, y:0}, o); o.x += o0; if (o.tip === 'dik') o.y -= yuk(o.x); o.bx = o.x; o.by = o.y; o.mhp = o.hp; T.push(o); return o; }
  function duvar(x, w, yk){ oy.duvar.push({x:x+o0, w:w, h:yk, k:0}); }
  function plaka(x, y, yk, g, hz, fz){ oy.duvar.push({plaka:true, x:x+o0, w:15, h:yk, by:y, y:y, g:g, hiz:hz, faz:fz === undefined ? R()*TAU : fz, k:0}); }
  if (tip === 'dev'){ devKur(h, R, plaka); return; } if (tip === 'boss'){ bossKur(h); return; }
  if (tip === 'ray' || tip === 'karma'){ n = tip === 'karma' ? 2 : Math.min(5, 3+Math.floor(b/5)); for (i=0;i<n;i++) ekle({tip:'ray', y:A.y0+20+(A.y1-A.y0-30)*(tip === 'karma' ? i*.3 : i/(n-1)), x:(A.x0+A.x1)/2, g:en/2, hiz:(.5+R()*.3+Math.min(.5, b*.025))*(i%2?1:-1)}); if (tip === 'karma') siperler(3); }
  else if (tip === 'siper') siperler(Math.min(4, 2+Math.floor(b/4)));
  else if (tip === 'ip'){ n = Math.min(4, 3+Math.floor(b/8)); for (i=0;i<n;i++) ekle({tip:'ip', x:A.x0+en*((i+.5)/n), y:A.y0-14, ip:110+R()*Math.max(40, ZY-A.y0-250), hiz:1.1+R()*.3+Math.min(.4, b*.02)}); }
  else if (tip === 'cik'){ n = Math.min(5, 3+Math.floor(b/5)); for (i=0;i<n;i++) ekle({tip:'cik', x:A.x0+en*(i/(n-1)), y:ZY-60, yuk:90+R()*150, hiz:.75+R()*.35, r:Math.min(r, en/(n-1)/2-3)}); }
  else if (tip === 'donen'){ var ck = Math.min(150, en/2-r, (ZY-A.y0)/2-r*.4), cn = b < 7 ? 4 : 5; oy.donen = {x:(A.x0+A.x1)/2+o0, y:ZY-ck-r-34, r:ck, h:(.42+Math.min(.45, b*.03))*(R()<.5?1:-1), n:cn}; for (i=0;i<cn;i++) ekle({tip:'donen', faz:i*TAU/cn, x:0, y:0}); }
  else if (tip === 'araba'){ n = b < 9 ? 3 : 4; for (i=0;i<n;i++) ekle({tip:'araba', x:A.x0+en*((i+.5)/n), y:ZY-(74+i%2*52), g:en/n*(.42+R()*.2), hiz:.9+R()*.4+Math.min(.6, b*.03)}); }
  else if (tip === 'kalkan'){ n = Math.min(4, 3+Math.floor(b/9)); for (i=0;i<n;i++){ var kx = A.x0+34+(en-34)*(i/(n-1)), ky = A.y0+50+R()*(A.y1-A.y0-80); ekle({x:kx, y:ky}); plaka(kx-r-24, ky, r*2.3, r*2.5, 1+R()*.4+Math.min(.5, b*.02)); } }
  else if (tip === 'balon'){ n = Math.min(5, 3+Math.floor(b/9)); for (i=0;i<n;i++) ekle({tip:'balon', x:A.x0+en*((i+.5)/n), y:ZY-70, yuk:ZY-110-A.y0, hiz:.085+R()*.03+Math.min(.05, b*.0018), faz:i*.37+R()*.2, renk:['kirmizi','mavi','sari'][i%3], r:Math.max(28, r)}); }
  /* fıçı: vurulunca çevresindeki bütün tahtalar dağılır */
  else if (tip === 'fici'){ var ks = en < 330 ? 1 : 2; for (i=0;i<ks;i++){ var fx = A.x0+en*(ks < 2 ? .5 : .2+i*.6); ekle({tip:'fici', x:fx, y:ZY-30, r:28, hp:h*.4}); [[-62,118],[62,118],[0,196]].forEach(function(q){ ekle({x:fx+q[0], y:ZY-q[1], r:Math.max(29, r), zirh:true, hp:h*3}); }); } }
  /* geçit: iki demir plakanın arasındaki boşluk inip kalkar */
  else if (tip === 'gecit'){ var gp = Math.max(104, 168-b*2.4), gy = (A.y0+ZY)/2-20, gf = R()*TAU, gz = .75+Math.min(.45, b*.012); plaka(A.x0+14, gy-gp/2-125, 250, 80, gz, gf); plaka(A.x0+14, gy+gp/2+125, 250, 80, gz, gf); for (i=0;i<4;i++) ekle({x:A.x0+104+(en-104)*(i/3), y:A.y0+60+R()*(A.y1-A.y0-60)}); }
  else if (tip === 'kacak'){ yerler(2, 38, R, true).forEach(function(p){ ekle({tip:'kacak', x:p.x, y:p.y, r:Math.max(32, r)}); }); }
  else if (tip === 'renk'){ var rk = ['kirmizi','mavi','sari','yesil'], hed = rk[Math.floor(R()*4)], bas = rk.filter(function(x){ return x !== hed; })[Math.floor(R()*3)]; yerler(7, r, R).forEach(function(p, i){ ekle({x:p.x, y:p.y, renk:i<4?hed:bas}); }); oy.gorev = {tur:'renk', renk:hed}; }
  else if (tip === 'sira'){ var s = []; while (s.length < 4){ var q = 1+Math.floor(R()*Math.min(99, 12+b*3)); if (s.indexOf(q) < 0) s.push(q); } var sr = Math.max(r, 34); yerler(4, sr, R).forEach(function(p, i){ ekle({x:p.x, y:p.y, r:sr, renk:'mavi', no:s[i]}); }); oy.gorev = {tur:'sira'}; }
  else { yerler(n, r, R, true).forEach(function(p, i){ var zr = tip === 'zirh' && i%2 === 0; ekle({x:p.x, y:p.y, zirh:zr, hp:zr?h*2.4:h}); }); if (tip === 'altin') ekle({tip:'ray', x:(A.x0+A.x1)/2, y:A.y0, g:en/2, hiz:1.15, renk:'altin', altin:true, r:r*.9, hp:h}); if (tip === 'zirh' && b > 5) duvar(A.x0-26, 26, 90+R()*50); }
  /* siper: kum torbası duvarının arkasındaki tahta. Üstünden aşırtmak gerekir. */
  function siperler(k){ var sr = Math.max(r, 34); for (var i=0;i<k;i++){ var x = A.x0+en*(.3+.7*(i+.5)/k), yk = 96+R()*Math.min(28, 8+b*2); ekle({x:x, y:ZY-sr-32, r:sr, siper:1}); /* kum torbasının arkasında: dik inen mermi sıyırsa da vurur */ duvar(x-sr-62, 30, yk); } }
  if (b >= 20 && !oy.gorev) T.forEach(function(t, i){ if (!t.zirh && t.tip !== 'fici' && t.tip !== 'kacak' && (i+oy.di)%3 === 0){ t.zirh = true; t.hp = t.mhp = t.hp*1.8; } });
  oy.T = T; oy.hal = 'vur'; if (oy.di) mesaj('İleri!', 1600); }
function durakMesaj(){ var tip = oy.tip, g = oy.gorev; if (tip === 'dev'){ mesaj(C.DEV[oy.dev.tip].ad+'! Önce kırmızı hedefler.', 3000); return; } if (tip === 'boss'){ mesaj(oy.boss.Q.cag, 2600); return; }
  mesaj(tip === 'renk' ? 'Yalnız '+AD[g.renk]+' tahtaları vur!' : tip === 'sira' ? 'Küçük sayıdan büyüğe vur!' : {zirh:'Demir kenarlılar daha sağlam!', altin:'Altın tahtayı yakala!', ip:'Sallanan tahtalar!', ray:'Kayan tahtalar! Önüne nişan al.', cik:'Çıkınca vur!', siper:'Duvarın üstünden aşırt!', karma:'Duvarın arkasında da var!', donen:'Dönen çark! Zamanını bekle.', araba:'Kaçan arabalar!', kalkan:'Demir plaka inince vur!', balon:'Balonlar kaçmadan vur!', fici:'Kırmızı fıçıyı vur, hepsi dağılsın!', gecit:'Kapının aralığından geçir!', kacak:'Kaçak tahta! 3 kez vur.'}[tip] || (oy.b === 1 && !oy.di ? '▲ ▼ ile namluyu ayarla, ATEŞ!' : 'Hedefleri vur!')+(oy.rz ? ' Rüzgâr '+(oy.rz > 0 ? '▶' : '◀') : ''), g ? 0 : 2800); }

/* ---------- Boss ---------- */
function bossYerles(d){ var A = alan(), en = A.x1-A.x0+70; d.o = Math.min(.86, en/440, (ZY-128)/430); d.G = Math.max(24, Math.min(110, (en-380*d.o)/2/d.o)); d.X = (A.x0+A.x1)/2+6-190*d.o+oy.X[oy.di]-tankX(); d.Y = ZY+3-(d.Q.ucar ? 74+376*d.o : 400*d.o); }
function bossKur(h){ var d = oy.boss = B_.kur(oy.b, h, 60); bossYerles(d); oy.T = d.H.map(function(q){ return {tip:'boss', q:q, cek:q.cek, r:q.r*d.o*1.04, hp:q.hp, mhp:q.hp, renk:q.cek ? 'sari' : 'kirmizi', sekil:'yuvarlak', sal:0, gel:-.6, no:'', zirh:q.zirh, x:0, y:0}; }); oy.hal = 'vur'; mesaj('İleri! Boss seni bekliyor.', 1800); }
function bossYer(x, y, pr){ var d = oy.boss, p = B_.yeri(d, pr, x, y); return {x:d.X+p.x*d.o, y:d.Y+p.y*d.o}; }
/* Parçayı bulunduğu yerde kırıp döker. Yavaş dağılır: tahta çizgileri hızlı geçerse titreşim gibi görünür (ışık güvenliği). */
function bossDok(k, pr, nx, ny, g){ var d = oy.boss, R = B_.resim(d.id, k), m = bossYer(R.x+R.w/2, R.y+R.h/2, pr), w = R.w*d.o, h = R.h*d.o; parcala(R.im, m.x-w/2, m.y-h/2, w, h, nx, ny, g, .9, 1.7, 190); toz(m.x, m.y, 4, 34); }
function bossParca(t){ var d = oy.boss, p = t.q.pr, Q = d.Q; bossDok(p.no, p, p.q.o.length > 3 ? 2 : 1, 2, .4); p.yok = true; var kal = oy.T.filter(function(q){ return !q.cek; }).length;
  if (!kal){ d.asama = 2; d.kt = 0; cal('celik'); mesaj('Kapı açılınca sarı hedefi vur!', 3200); } else if (Q.yuru && Q.yuru.indexOf(p.id) >= 0 && Q.yuru.every(function(k){ return d.p[k].yok; })) mesaj(Q.dus, 2400); else mesaj('Parça koptu! Kalan: '+kal, 1500); }
/* Çekirdeğin canı her üçte bir azaldığında gövdeden parça dökülür ve boss hızlanır */
function bossSars(t){ var d = oy.boss, k = Math.ceil(t.hp/t.mhp*3); if (d.k3 === undefined) d.k3 = 3; if (k < d.k3 && t.hp > 0){ d.k3 = k; d.hk *= 1.14; var m = bossYer(190, 210); kiymik(m.x-60*d.o, m.y, 6); kiymik(m.x+60*d.o, m.y, 6); toz(m.x, m.y, 5, 60); mesaj(k === 2 ? 'Sallanıyor! Devam!' : 'Az kaldı, yıkılıyor!', 1800); } }
function bossYik(){ var d = oy.boss, m = bossYer(190, 200), ilk = !K.bs[d.id], n = B_.odul(oy.b, ilk); d.L.forEach(function(p){ if (!p.yok) bossDok(p.no, p, 1, 2, .3); }); bossDok('govde', null, 3, 3, .3); d.dus = 1; oy.at = []; cal('buyuk'); K.bs[d.id] = (K.bs[d.id]||0)+1; oy.odul = n; oy.ilk = ilk; kazan(n); for (var i=0;i<6;i++) toz(m.x+(rnd()-.5)*300*d.o, m.y+(rnd()-.5)*260*d.o, 2, 46);
  for (i=0;i<16;i++) par.push({altin:1, x:m.x+(rnd()-.5)*160, y:m.y+(rnd()-.5)*80, vx:(rnd()-.6)*260, vy:-140-rnd()*220, a:0, va:0, om:2.2+rnd()*.5, yc:380}); yaz(m.x, m.y-60, '+'+n+' altın!', '#F7DF93', true); durakBitti(); mesaj(d.ad+' yıkıldı!'+(ilk ? ' Kupa senin!' : ''), 3000); }
/* Boss arada sandık fırlatır. Zararı yok: tanka ya da yola çarpınca dağılır, havada vurulursa altın verir. */
function bossAdim(dt){ var d = oy.boss; if (!d) return; if (oy.var && !d.dus){ B_.adim(d, dt); if ((d.atT -= dt) < 0){ d.atT = Math.max(3.4, 6-oy.b*.05)+rnd()*1.2; var u = bossYer(d.Q.at[0], d.Q.at[1]), T = 2.3, yc = 420, hx = tx+(rnd()-.3)*120; cal('roket'); oy.at.push({x:u.x, y:u.y, vx:(hx-u.x)/T, vy:(yerY(hx)-60-u.y)/T-yc*T/2, yc:yc, a:0, r:27}); if (!oy.atS){ oy.atS = 1; mesaj('Sandık fırlattı! Havada vurursan altın.', 2400); } } }
  for (var i=oy.at.length-1;i>=0;i--){ var s = oy.at[i]; s.vy += s.yc*dt; s.x += s.vx*dt; s.y += s.vy*dt; s.a -= dt*1.4; var t = Math.abs(s.x-tx) < burun()*.8 && s.y > oy.ty-95*C.GOVDE[K.gv].s; if (t || s.y > yerY(s.x)-16){ sandikKir(s); cal('kir'); oy.at.splice(i, 1); } } }
function sandikKir(s){ var im = C.sandik(54); parcala(im, s.x-27, s.y-27, 54, 54, 2, 2, .7); toz(s.x, s.y, 3, 24); }
/* Mermi havadaki sandığa değdi mi */
function sandikta(m, x0, y0){ for (var i=0;i<oy.at.length;i++){ var s = oy.at[i], dx = m.x-x0, dy = m.y-y0, k = Math.max(0, Math.min(1, ((s.x-x0)*dx+(s.y-y0)*dy)/(dx*dx+dy*dy||1))); if (Math.hypot(x0+dx*k-s.x, y0+dy*k-s.y) < s.r+m.r){ var n = 6+Math.min(24, Math.floor(oy.b/2)); oy.at.splice(i, 1); sandikKir(s); cal('kir'); kazan(n); yaz(s.x, s.y-20, 'Havada! +'+n, '#F7DF93', true); if (m.t === 'top' && !m.say){ m.say = 1; if (m.say0) oy.isabet++; } return true; } } return false; }
/* Fıçı: çevresindeki tahtaları birden dağıtır */
function patla(t){ cal('buyuk'); toz(t.x, t.y-20, 8, 80); kiymik(t.x, t.y, 10, '#A8402F', '#69727a'); oy.T.slice().forEach(function(q){ if (q.tip !== 'fici' && Math.hypot(q.x-t.x, q.y-t.y) < 205) vur(q, 1e6, false, false); }); mesaj('Hepsi birden dağıldı!', 1600); }
/* Kaçak tahta: vurulunca başka yere kayar */
function kacir(t){ var A = alan(), x, y, n = 0; do { x = A.x0+50+rnd()*(A.x1-A.x0-50)+oy.o0; y = A.y0+30+rnd()*(A.y1-A.y0-30); } while (n++ < 40 && (Math.hypot(x-t.bx, y-t.by) < 130 || oy.T.some(function(q){ return q !== t && Math.hypot(x-(q.nx||q.bx), y-(q.ny||q.by)) < 90; }))); t.nx = x; t.ny = y; }

function devKur(h, R, plaka){ var tip = DEVS[(oy.b-1)%DEVS.length], Q = C.DEV[tip], A = alan(), o = Math.min(1, (A.x1-A.x0+76)/380, (ZY-120)/400); oy.dev = {tip:tip, o:o, x:(A.x0+A.x1)/2-190*o+oy.o0, y:Q.asili ? ZY-80-380*o : ZY-(Q.don?344:400)*o+2, asili:Q.asili, don:Q.don, aci:0, dus:0};
  oy.T = Q.P.map(function(p, i){ var son = i === Q.P.length-1; return {tip:'dev', son:son, kilit:son, px:p[0], py:p[1], r:p[2]*o, hp:son?h*3.2:h*1.5, mhp:son?h*3.2:h*1.5, renk:son?'sari':'kirmizi', sekil:'yuvarlak', sal:0, gel:-.6, no:'', zirh:!son && oy.b > 5 && i%2 === 0, x:0, y:0}; });
  if (oy.b >= 3) plaka((A.x0+A.x1)/2-190*o-34, ZY-215*o, 120*o, 130*o, .8+Math.min(.6, oy.b*.03));
  oy.hal = 'vur'; mesaj('İleri! Dev tahta geliyor.', 1800); }

function hedefYeri(t, dt){ var d = oy.dev; if (!oy.var) dt = 0;
  t.gel = Math.min(1, t.gel+dt*2.2); t.sal *= Math.exp(-dt*5);
  if (t.tip === 'dev'){ var x = (t.px-190)*d.o, y = (t.py-(d.don?172:200))*d.o, s = Math.sin(d.aci), k = Math.cos(d.aci); t.x = d.x+190*d.o+x*k-y*s; t.y = d.y+(d.don?172:200)*d.o+x*s+y*k; t.vur = !t.kilit; return; }
  if (t.tip === 'boss'){ var B = oy.boss, q = t.q, w = bossYer(q.px, q.py, q.pr); t.x = w.x; t.y = w.y; t.vur = !t.cek || (B.asama === 2 && B.kapi > .55); return; }
  var u = z*t.hiz+t.faz; t.vur = t.gel > .6;
  if (t.tip === 'balon'){ u = (z*t.hiz+t.faz)%1; t.k = Math.max(0, Math.min(1, u*9, (1-u)*9)); t.x = t.bx+Math.sin(z*.8+t.faz*9)*16; t.y = t.by-u*t.yuk; t.vur = t.vur && t.k > .5; return; }
  if (t.tip === 'kacak'){ if (t.nx !== undefined){ var kk = 1-Math.exp(-dt*5); t.bx += (t.nx-t.bx)*kk; t.by += (t.ny-t.by)*kk; t.vur = t.vur && Math.hypot(t.nx-t.bx, t.ny-t.by) < 7; } t.x = t.bx; t.y = t.by; return; }
  if (t.tip === 'ray' || t.tip === 'araba'){ t.x = t.bx+Math.sin(u)*t.g; t.y = t.by; }
  else if (t.tip === 'donen'){ var q = oy.donen, a = z*q.h+t.faz; t.x = q.x+Math.cos(a)*q.r; t.y = q.y+Math.sin(a)*q.r; }
  else if (t.tip === 'ip'){ t.a = Math.sin(u)*.42; t.x = t.bx+Math.sin(t.a)*t.ip; t.y = t.by+Math.cos(t.a)*t.ip; }
  else if (t.tip === 'cik'){ var p = Math.max(0, Math.min(1, .5+Math.sin(u)*1.15)); p = p*p*(3-2*p); t.c = p; t.y = t.by+20-p*(t.yuk+20); t.x = t.bx; t.vur = p > .35; }
  else { t.x = t.bx; t.y = t.by+(1-Math.max(0, t.gel))*26; } }
/* Şu an vurulması istenen tahtalar (roket, dron ve makineli de buna uyar) */
function istenen(t){ if (!t.vur || t.hp <= 0 || t.gel < 0) return false; var g = oy.gorev; if (!g) return true; if (g.tur === 'renk') return t.renk === g.renk; return t.no === Math.min.apply(null, oy.T.map(function(q){ return q.no; })); }
function gorunur(t){ return t.x-kam() < VW-10; }

/* ---------- Vurma ---------- */
function vur(t, h, tam, anaMi){
  if (t.kilit){ cal('celik'); t.sal = .5; if (anaMi) mesaj('Önce kırmızı hedefler!', 1300); return false; }
  if (t.cek && !t.vur){ cal('celik'); if (anaMi) mesaj('Kapı açılınca vur!', 1200); return false; }
  if (!istenen(t)){ t.sal = 1; if (anaMi){ cal('yanlis'); if (oy.gorev) mesaj(oy.gorev.tur === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : 'Önce daha küçük sayı var.', 0); } return false; }
  t.hp -= t.tip === 'kacak' ? t.mhp*(h < hasar(K.nm)*.8 ? .04 : tam ? .5 : .34) : h*(tam ? 1.5 : 1); t.sal = 1; oy.hasar += h;
  if (tam && anaMi){ oy.tam++; K.tm++; yaz(t.x, t.y-t.r-8, 'Tam isabet!', '#fff'); cal('tam'); kazan(1); }
  if (t.hp <= .001){ kir(t); return true; }
  cal('tik'); kiymik(t.x, t.y, 4); if (t.cek) bossSars(t); if (t.tip === 'kacak' && h >= hasar(K.nm)*.8) kacir(t); return true; }
function kazan(n){ oy.para += n; K.kz += n; }
function kir(t){ t.hp = 0; oy.T.splice(oy.T.indexOf(t), 1); K.th++; oy.kirik++; cal('kir'); var b = oy.b, n = Math.round((t.altin ? 16 : t.son ? 14 : t.tip === 'kacak' ? 10 : t.tip === 'boss' ? 8 : t.tip === 'fici' ? 2 : t.zirh ? 6 : 3)*(1+Math.min(b-1, 40)*.075)); kazan(n); yaz(t.x, t.y, '+'+n, '#F7DF93', true);
  var im = C.tahta(t.sekil, t.r, t.renk, 3, t.no, t.zirh); if (!t.son && t.tip !== 'fici') parcala(im, t.x-im.olcu/2, t.y-im.olcu/2, im.olcu, im.olcu, 3, 3, 1); toz(t.x, t.y, 5, t.r*.6);
  if (t.tip === 'fici') patla(t); if (oy.hal !== 'vur') return;
  if (t.tip === 'boss'){ if (t.cek) bossYik(); else bossParca(t); }
  else if (t.tip === 'dev'){ if (t.son) devYik(); else if (oy.T.length === 1){ var s = oy.T[0]; s.kilit = false; cal('celik'); var kp = C.kapak(s.r); parcala(kp, s.x-kp.olcu/2, s.y-kp.olcu/2, kp.olcu, kp.olcu, 2, 2, 1); mesaj('Kapak düştü! Ortayı vur!', 2600); } }
  else if (!oy.T.some(function(q){ return q.tip !== 'fici' && (!oy.gorev || oy.gorev.tur !== 'renk' || q.renk === oy.gorev.renk); })) durakBitti(); }
function devYik(){ var d = oy.dev, im = C.devResim(d.tip); d.dus = 1; cal('buyuk'); parcala(im, d.x, d.y, 380*d.o, 400*d.o, 3, 3, .16, .5, 1.3, 70); for (var i=0;i<7;i++) toz(d.x+rnd()*380*d.o, d.y+rnd()*400*d.o, 2, 46); durakBitti(); mesaj(C.DEV[d.tip].ad+' yıkıldı!', 2600); }
function durakBitti(){ oy.T.forEach(function(q){ q.git = 1; }); oy.gidenler = oy.T; oy.T = []; oy.hal = 'bitti'; oy.bek = oy.tip === 'boss' ? 3.6 : oy.tip === 'dev' ? 2.6 : 1; if (oy.tip !== 'dev' && oy.tip !== 'boss') mesaj(['Durak temiz! Yol açık.','Harika atış! Yol açık.','Hepsi kırıldı! Yol açık.'][oy.di%3], 1500); kaydet(); }

/* don: dönme hızı, yc: düşme hızı. Dev tahta ağır çekimde dağılıp solar: tahta çizgileri hızlı geçerse titreşim gibi görünür (ışık güvenliği). */
function parcala(im, x, y, w, h, nx, ny, g, don, om, yc){ var sw = im.width/nx, sh = im.height/ny; for (var i=0;i<nx;i++) for (var j=0;j<ny;j++) par.push({im:im, sx:i*sw, sy:j*sh, sw:sw, sh:sh, w:w/nx, h:h/ny, x:x+(i+.5)*w/nx, y:y+(j+.5)*h/ny, vx:(40+rnd()*150)*g, vy:(-60-rnd()*220)*g, a:0, va:(rnd()-.5)*(don||4), om:om||1.1+rnd()*.3, yc:yc||640}); if (par.length > 130) par.splice(0, par.length-130); }
function kiymik(x, y, n, r1, r2){ for (var i=0;i<n;i++) par.push({r:i%2?(r1||'#C29158'):(r2||'#7A4F26'), w:4+rnd()*4, h:10+rnd()*9, x:x, y:y, vx:rnd()*150-40, vy:-60-rnd()*170, a:rnd()*3, va:rnd()*10-5, om:.9}); }
function toz(x, y, n, r, renk, vx){ for (var i=0;i<n;i++) duman.push({x:x+(rnd()-.5)*r, y:y+(rnd()-.5)*r, r:r*(.35+rnd()*.3), vx:(vx||0)*(.5+rnd()*.5)+(rnd()-.5)*24, vy:-10-rnd()*22, om:1, t:.9+rnd()*.5, renk:renk||'150,132,108'}); if (duman.length > 60) duman.splice(0, duman.length-60); }
function yaz(x, y, m, r, b){ yazi.push({x:x, y:y, m:m, r:r, b:b, om:1.1}); }

/* ---------- Ateş ---------- */
function yerel(x, y){ var s = Math.sin(egim), k = Math.cos(egim); return {x:tx+x*k-y*s, y:oy.ty+6+x*s+y*k}; }
function uc(){ var m = C.mil(K.gv), b = C.namluBoy(K.gv, K.nm), p = yerel(m.x+Math.cos(aci)*b, m.y+Math.sin(aci)*b); p.a = aci+egim; return p; }
function atesEt(){ var u = uc(), h = HIZ0, r = 6+K.gv*1.5; mer.push({t:'top', x:u.x, y:u.y, vx:Math.cos(u.a)*h, vy:Math.sin(u.a)*h, a:u.a, r:r, h:hasar(K.nm)*(K.sl.ry?1.3:1), del:!!K.sl.ry, v:[], iz:[]}); oy.sonAt = z; if (oy.hal === 'vur' && oy.T.some(gorunur)) { oy.atis++; mer[mer.length-1].say0 = 1; } geri = 13; dolu = bekle(K.hz); toz(u.x+Math.cos(u.a)*12, u.y+Math.sin(u.a)*12, 3, 13+K.gv*2, '205,205,200', Math.cos(u.a)*70); cal('top'); }
function yakin(x, y){ var L = oy.T.filter(function(t){ return istenen(t) && gorunur(t); }); L.sort(function(a, b){ return Math.hypot(a.x-x, a.y-y)-Math.hypot(b.x-x, b.y-y); }); return L; }
function roketAt(){ if (!K.sl.rk || rkT > 0 || !oy || oy.hal !== 'vur') return; var L = yakin(tx, ZY); if (!L.length) return; rkT = 9; cal('roket'); var G = C.GOVDE[K.gv]; for (var i=0;i<4;i++) mer.push({t:'rk', bek:i*.14, x:tx-G.tw*.35*G.s, y:oy.ty-(66+G.hh+G.th)*G.s, vx:260, vy:-430-i*30, he:L[i%L.length], h:hasar(K.nm)*1.2, r:9, om:4}); }
function havanAt(){ if (!K.sl.hv || hvT > 0 || !oy || oy.hal !== 'vur') return; var L = yakin(tx, ZY); if (!L.length) return; var en = null, p = -1; L.forEach(function(a){ var s = L.filter(function(b){ return Math.hypot(a.x-b.x, a.y-b.y) < 150; }).length; if (s > p){ p = s; en = a; } }); hvT = 12; cal('havan'); var G = C.GOVDE[K.gv], x = tx-G.L*.2*G.s, y = oy.ty-(80+G.hh)*G.s; toz(x, y-20, 3, 18, '205,205,200'); mer.push({t:'hv', x:x, y:y, x0:x, y0:y, x1:en.x, y1:en.y, he:en, p:0, h:hasar(K.nm)*2, r:12}); }
/* Bu karede geçilen yol üstündeki ilk tahta. İstenmeyen tahta mermiyi durdurmaz, yalnız sallanır: yoksa arkasındaki vurulamazdı. */
function carp(m, x0, y0){ var en = null, ek = 2, dx = m.x-x0, dy = m.y-y0, L2 = dx*dx+dy*dy||1; oy.T.forEach(function(t){ if (t.gel < .3 || (t.cek && oy.boss.asama < 2) || (t.tip === 'balon' && t.k < .5) || (t.tip === 'cik' && t.c < .3) || (m.v && m.v.indexOf(t) >= 0)) return; if (!istenen(t) && m.t !== 'top') return; var k = Math.max(0, Math.min(1, ((t.x-x0)*dx+(t.y-y0)*dy)/L2)), d = Math.hypot(x0+dx*k-t.x, y0+dy*k-t.y); if (d < t.r*(t.siper ? 1.25 : 1)+m.r*.6 && k < ek){ ek = k; en = t; m.dx = Math.abs((t.x-m.x)*Math.sin(m.a||0)-(t.y-m.y)*Math.cos(m.a||0)); } }); return en; }
function duvarUst(d){ return d.plaka ? d.y-d.h/2 : yerY(d.x)-d.h*(1-d.k); }
function duvarda(x, y){ var L = oy.duvar; for (var i=0;i<L.length;i++){ var d = L[i]; if (d.k > .3 || !oy.var || Math.abs(x-d.x) > d.w/2+3) continue; if (y > duvarUst(d) && (!d.plaka || y < d.y+d.h/2)) return d; } return null; }
function mermiler(dt){ for (var i=mer.length-1;i>=0;i--){ var m = mer[i], x0 = m.x, y0 = m.y, bit = false;
  if (m.t === 'top' || m.t === 'mk' || m.t === 'dr'){ if (m.t !== 'dr'){ m.vy += YC*dt; m.vx += oy.rz*RUZ*dt; m.a = Math.atan2(m.vy, m.vx); } m.x += m.vx*dt; m.y += m.vy*dt; if (m.iz){ m.iz.push(m.x, m.y); } if (oy.at.length && sandikta(m, x0, y0)){ mer.splice(i, 1); continue; } var t = oy.hal === 'vur' && carp(m, x0, y0);
    if (t){ if (m.t === 'top'){ var tam = m.dx < t.r*.22, is = istenen(t) || t.cek; if (vur(t, m.h, tam, true)){ if (!m.say){ m.say = 1; if (m.say0) oy.isabet++; seri(t); } } if (m.del || !is) m.v.push(t); else bit = true; } else { vur(t, m.h, false, false); bit = true; } }
    if (!bit && m.t !== 'dr'){ var w = duvarda(m.x, m.y) || duvarda((m.x+x0)/2, (m.y+y0)/2); if (w){ bit = true; if (m.t === 'top'){ cal(w.plaka ? 'celik' : 'tik'); w.sal = 1; if (!w.plaka && (oy.dv = (oy.dv||0)+1)%4 === 0) mesaj('Namluyu iyice kaldır ya da ◀ ile geri çekil!', 2200); kiymik(m.x-8, m.y, 4, w.plaka ? '#8b939a' : '#cbb58a', w.plaka ? '#4b5157' : '#8f7c57'); toz(m.x, m.y, 3, 20); } } }
    if (!bit && m.y > yerY(m.x)+4){ bit = true; if (m.t === 'top'){ toz(m.x, yerY(m.x), 4, 20); kiymik(m.x, yerY(m.x)-4, 3, '#8b7350', '#5d4a31'); } } if (m.x-kam() > VW+260 || m.y < -900 || m.x < kam()-80) bit = true;
    if (bit && m.t === 'top'){ if (!m.say && m.say0) oy.seri = 0; oy.iz = m.iz; } }
  else if (m.t === 'rk'){ if ((m.bek -= dt) > 0) continue; m.om -= dt; if (!m.he || m.he.hp <= 0) m.he = yakin(m.x, m.y)[0]; if (m.he){ var a = Math.atan2(m.he.y-m.y, m.he.x-m.x), k = 1-Math.exp(-dt*(4.5-m.om)*1.6); m.vx += (Math.cos(a)*620-m.vx)*k; m.vy += (Math.sin(a)*620-m.vy)*k; } m.x += m.vx*dt; m.y += m.vy*dt; if ((m.is = (m.is||0)-dt) < 0){ m.is = .05; toz(m.x, m.y, 1, 10, '190,190,186'); }
    if (m.he && Math.hypot(m.he.x-m.x, m.he.y-m.y) < m.he.r+12){ toz(m.x, m.y, 4, 26); vur(m.he, m.h, false, false); bit = true; } if (m.om < 0 || oy.hal !== 'vur') bit = true; }
  else { m.p += dt/1.15; if (m.he && m.he.hp > 0){ m.x1 = m.he.x; m.y1 = m.he.y; } m.x = m.x0+(m.x1-m.x0)*m.p; m.y = m.y0+(m.y1-m.y0)*m.p-Math.sin(m.p*Math.PI)*Math.min(300, ZY*.42); if (m.p >= 1){ bit = true; toz(m.x, m.y, 9, 70); cal('buyuk'); oy.T.slice().forEach(function(t){ if (oy.hal === 'vur' && istenen(t) && Math.hypot(t.x-m.x, t.y-m.y) < 150) vur(t, m.h, false, false); }); } }
  if (bit) mer.splice(i, 1); } }
/* Üst üste isabet ödülü. Kaçırınca bir şey kaybolmaz, sayaç baştan başlar. */
function seri(t){ oy.seri = (oy.seri||0)+1; if (oy.seri%3 === 0){ var n = Math.min(8, oy.seri/3+1); kazan(n); yaz(t.x, t.y-t.r-40, 'Üst üste '+oy.seri+'! +'+n, '#F7DF93', true); } }
/* Nişan yolu: ilk bölümlerde merminin yolunun tamamı, sonra giderek kısalan başı görünür */
function nisanBoy(b){ return b <= 2 ? 2.2 : b <= 5 ? .62 : b <= 9 ? .42 : .28; }

/* ---------- Adım ---------- */
function basla(b){ hat.sil(); oy = {b:b, D:duraklar(b), at:[], rz:0, di:-1, T:[], hal:'bitti', bek:0, para:0, atis:0, isabet:0, tam:0, kirik:0, hasar:0, sn:[], duvar:[], ty:ZY, sonAt:-9}; mer = []; par = []; duman = []; yazi = []; rkT = hvT = 0; aci = -.2; aciT = 0; tx = 0; hiz = 0; egim = 0; tuslarBirak(); haritaKur(); susKur(); sahneHazir(temaNo(b)); goster('oyun'); muzikAc(b); surBasla(); mesaj(b === 1 ? '▶ tuşuna basılı tut, tankı sür!' : B_.haber(b) || 'Bölüm '+b+' · '+C.TEMA[temaNo(b)].ad, 3200); }
function surBasla(){ oy.di++; oy.gidenler = null; durakKur(); sandikDiz(); hudYaz(); }
/* Durak arasındaki sandıklar: tank yavaşlamadan ezer geçer */
function sandikDiz(){ var R = C.rng(oy.b*71+oy.di*13), a = oy.di ? oy.X[oy.di-1]+burun()+120 : 380, b = oy.X[oy.di]-120, n = 3+Math.floor(R()*2); oy.sn = oy.sn.filter(function(s){ return !s.bar; }); for (var i=0;i<n;i++){ var x = a+(b-a)*((i+.2+R()*.6)/n), s = 40+Math.floor(R()*3)*7; oy.sn.push({x:x, s:s, u:0}); if (R() < .35) oy.sn.push({x:x, s:s*.85, u:s}); } oy.bar = {x:oy.X[oy.di]+burun()+22, a:0}; }
function adim(dt){ z += dt; geri *= Math.exp(-dt*11); dolu = Math.max(0, dolu-dt); rkT = Math.max(0, rkT-dt); hvT = Math.max(0, hvT-dt);
  var i, p; for (i=par.length-1;i>=0;i--){ p = par[i]; p.vy += (p.yc||640)*dt; p.x += p.vx*dt; p.y += p.vy*dt; p.a += p.va*dt; p.om -= dt; var yz = yerY(p.x)+14; if (p.y > yz && p.vy > 0){ p.y = yz; p.vy *= -.25; p.vx *= .5; p.va *= .4; } if (p.om <= 0) par.splice(i, 1); }
  for (i=duman.length-1;i>=0;i--){ p = duman[i]; p.x += p.vx*dt; p.y += p.vy*dt; p.vx *= Math.exp(-dt*2); p.r += dt*16; p.om -= dt/p.t; if (p.om <= 0) duman.splice(i, 1); }
  for (i=yazi.length-1;i>=0;i--){ p = yazi[i]; p.y -= 42*dt; if ((p.om -= dt) <= 0) yazi.splice(i, 1); }
  if (oy.gidenler) oy.gidenler.forEach(function(t){ t.git = Math.max(0, t.git-dt*2); });
  /* sürüş: basılıyken gider, bırakınca durur; hızı yalnız oyuncu belirler */
  var is = (tus.ileri?1:0)-(tus.geri?.75:0), hh = is*SUR; hiz += Math.max(-1500*dt, Math.min(1500*dt, hh-hiz)); var sinir = oy.hal === 'bitti' ? (oy.di+1 < oy.D.length ? oy.X[oy.di]+VW*.5 : oy.X[oy.di]+60) : oy.X[oy.di], taban = oy.di > 0 ? oy.X[oy.di-1]-40 : -30, yx = tx+hiz*dt;
  if (yx > sinir){ yx = Math.max(tx > sinir ? tx : sinir, Math.min(yx, sinir)); if (hiz > 0) hiz = 0; if (tus.ileri && oy.hal === 'vur' && oy.duydu && !(oy.uyT > 0)){ oy.uyT = 4; mesaj('Yol kapalı. Hedefleri vur, bariyer açılsın!', 1600); } } if (yx < taban){ yx = Math.max(yx, Math.min(tx, taban)); if (hiz < 0) hiz = 0; } oy.uyT = Math.max(0, (oy.uyT||0)-dt); tx = yx; var bh = Math.min(1, Math.abs(hiz)/190); oy.bul = (oy.bul||0)+(bh-(oy.bul||0))*(1-Math.exp(-dt*9));
  var du = durus(); oy.ty += (du.y-oy.ty)*(1-Math.exp(-dt*22)); egim += (du.e-hiz*.00006*(is?1:-.4)-egim)*(1-Math.exp(-dt*12)); if (Math.abs(hiz) > 60 && rnd() < dt*8) toz(tx-Math.sign(hiz)*C.GOVDE[K.gv].L*.5*C.GOVDE[K.gv].s, yerY(tx-Math.sign(hiz)*100), 1, 20);
  /* namlu: kısa dokunuş ince ayar, basılı tutunca hızlanır */
  var ny = (tus.yuk?-1:0)+(tus.asa?1:0); if (ny !== oy.ny){ oy.ny = ny; aciT = 0; } if (ny){ aciT = Math.min(1, aciT+dt*1.5); aci = Math.max(-1.6, -1.5-Math.max(egim, -.2), Math.min(.22, aci+ny*dt*(.22+aciT*.95))); } else aciT = 0;
  var on = tx+burun(); oy.sn = oy.sn.filter(function(s){ if (s.x-s.s/2 < on && s.x+s.s/2 > tx-burun()){ var im = C.sandik(s.s), yy = yerY(s.x)+4-s.s-s.u; parcala(im, s.x-s.s/2, yy, s.s, s.s, 3, 3, .8); toz(s.x, yy+s.s, 3, 24); cal('kir'); kazan(1); yaz(s.x, yy, '+1', '#F7DF93', true); return false; } return true; });
  if (oy.bar) oy.bar.a += ((oy.hal === 'bitti' ? 1 : 0)-oy.bar.a)*(1-Math.exp(-dt*4));
  oy.duvar.forEach(function(d){ if (oy.hal === 'bitti') d.k = Math.min(1, d.k+dt*1.8); if (d.plaka) d.y = d.by+Math.sin(z*d.hiz+d.faz)*d.g; d.sal = (d.sal||0)*Math.exp(-dt*6); });
  if (oy.hal === 'bitti'){ if ((oy.bek -= dt) <= 0){ if (oy.di+1 < oy.D.length) surBasla(); else { bolumSonu(); return; } } }
  if (oy.dev && !oy.dev.dus){ var d = oy.dev;  if (d.don) d.aci += dt*.32; else if (d.tip === 'gemi') d.aci = Math.sin(z*.9)*.045; else if (d.asili){ d.aci = Math.sin(z*.8)*.06; } }
  /* Hedefler tank durağa varınca ya da yakınında durunca kalkar: hızla kayan sık halkalar titreşim yapmasın (ışık güvenliği) */
  var kl = oy.X[oy.di]-tx; if (oy.hal === 'vur' && !oy.var && (kl < 40 || (kl < 380 && Math.abs(hiz) < 30))) oy.var = true; if (oy.var) oy.gor = Math.min(1, oy.gor+dt*1.6);
  bossAdim(dt); oy.T.slice().forEach(function(t){ hedefYeri(t, dt); });
  if (!oy.duydu && oy.hal === 'vur' && oy.var){ oy.duydu = true; durakMesaj(); }
  if ((tus.ates || tekAt) && dolu <= 0){ atesEt(); tekAt = false; }
  if (K.sl.mk && tus.ates && (mkT -= dt) < 0){ mkT = .15; var G = C.GOVDE[K.gv], q = yerel(34*G.s, -(58+G.hh+G.th)*G.s), ma = aci+egim+(rnd()-.5)*.07; mer.push({t:'mk', x:q.x, y:q.y, vx:Math.cos(ma)*HIZ0, vy:Math.sin(ma)*HIZ0, a:ma, r:3, h:hasar(K.nm)*.09}); cal('mk'); }
  if (K.sl.dr && (drT -= dt) < 0 && z-oy.sonAt < 5 && oy.hal === 'vur'){ var Q = C.dronYeri(K.gv, z), dx = tx+Q.x, dy = oy.ty+Q.y, L = yakin(dx, dy); if (L.length){ drT = 2.2; var da = Math.atan2(L[0].y-dy, L[0].x-dx); mer.push({t:'dr', x:dx+10, y:dy+6, vx:Math.cos(da)*900, vy:Math.sin(da)*900, a:da, r:4, h:hasar(K.nm)*.55}); } }
  mermiler(dt); }

function bolumSonu(){ var o = oy.atis ? oy.isabet/oy.atis : 1, y = o >= .6 ? 3 : o >= .35 ? 2 : 1, ek = y*(8+Math.min(oy.b, 40)); kazan(ek); K.yl[oy.b] = Math.max(K.yl[oy.b]||0, y); if (oy.b >= K.bol) K.bol = oy.b+1; sec = Math.min(K.bol, oy.b+1); kaydet(); cal('bitis'); mz.ac = false;
  $('sBas').textContent = oy.boss ? 'Boss yıkıldı!' : 'Bölüm '+oy.b+' tamam!'; $('sYil').innerHTML = ''; for (var i=0;i<3;i++){ var q = C.tuval(128, 128), d = q.getContext('2d'); d.translate(64, 66); yildiz(d, 54, i < y); $('sYil').appendChild(q); }
  $('sTab').innerHTML = '<tr><td>Kırılan tahta</td><td>'+oy.kirik+'</td></tr><tr><td>Tam isabet</td><td>'+oy.tam+'</td></tr><tr><td>Yıldız ödülü</td><td>+'+ek+'</td></tr>'+(oy.odul ? '<tr><td>Boss ödülü'+(oy.ilk ? ' ve kupa' : '')+'</td><td>+'+oy.odul+'</td></tr>' : '')+'<tr><td>Bu bölümde altın</td><td>+'+oy.para+'</td></tr>';
  var al = alinabilir(); $('sNot').textContent = al ? 'Garajda alabileceğin yeni parça var: '+al+'!' : 'Rütben: '+rutbe().ad; $('sGaraj').className = al ? 'al' : ''; $('sDevam').textContent = B_.bossMu(oy.b+1) ? 'Boss bölümü!' : 'Bölüm '+(oy.b+1); goster('sonuc'); }
function alinabilir(){ var p = para(); if (K.gv < 6 && p >= C.GOVDE[K.gv+1].p) return C.GOVDE[K.gv+1].ad+' gövde'; var s = SILAH.filter(function(x){ return !K.sl[x.id] && K.gv >= x.gv && p >= x.p; })[0]; if (s) return s.ad; if (K.nm < NM && p >= nmP(K.nm)) return 'güçlü namlu'; if (K.hz < HZ && p >= hzP(K.hz)) return 'hızlı doldurma'; return ''; }
function yildiz(d, r, dolu){ d.beginPath(); for (var i=0;i<10;i++){ var a = -Math.PI/2+i*Math.PI/5, q = i%2 ? r*.45 : r; i ? d.lineTo(Math.cos(a)*q, Math.sin(a)*q) : d.moveTo(Math.cos(a)*q, Math.sin(a)*q); } d.closePath(); d.lineJoin = 'round'; d.fillStyle = dolu ? '#E2B23C' : '#d6d1c4'; d.fill(); d.lineWidth = r*.1; d.strokeStyle = dolu ? '#8a6414' : '#b5af9f'; d.stroke(); }
function altinCiz(d, x, y, r){ d.fillStyle = '#8a6414'; d.beginPath(); d.arc(x, y, r, 0, TAU); d.fill(); d.fillStyle = '#E2B23C'; d.beginPath(); d.arc(x, y, r*.86, 0, TAU); d.fill(); d.save(); d.translate(x, y); d.beginPath(); for (var i=0;i<10;i++){ var a = -Math.PI/2+i*Math.PI/5, q = i%2 ? r*.25 : r*.56; i ? d.lineTo(Math.cos(a)*q, Math.sin(a)*q) : d.moveTo(Math.cos(a)*q, Math.sin(a)*q); } d.closePath(); d.fillStyle = '#FFF0BE'; d.fill(); d.restore(); }

/* ---------- Çizim ---------- */
function solma(t){ return t.git !== undefined ? t.git : Math.max(0, Math.min(1, t.gel)); }
function cizgi(P, renk, kal){ c.strokeStyle = renk; c.lineWidth = kal; c.beginPath(); c.moveTo(P[0], P[1]); for (var i=2;i<P.length;i+=2) c.lineTo(P[i], P[i+1]); c.stroke(); }
function ayak(t){ var y = yerY(t.bx); cizgi([t.x,t.y, t.bx,y+4], '#5b3a1b', 9); cizgi([t.x,t.y, t.bx,y+4], '#8a5a2c', 4); cizgi([t.bx-15,y+7, t.bx,y-13, t.bx+15,y+7], '#5b3a1b', 6); }
/* Hareket bulanıklığı: tank hızlıyken tahtaların sık halkaları ekrandan titreşerek geçmesin (ışık güvenliği), durunca netleşir */
function bulanik(im, n){ if (im.bul) return im.bul; var q = C.tuval(n, n), d = q.getContext('2d'); d.imageSmoothingQuality = 'high'; var y = C.tuval(n*4, n*4), e = y.getContext('2d'); e.imageSmoothingQuality = 'high'; e.drawImage(im, 0, 0, n*4, n*4); d.drawImage(y, 0, 0, n, n); var s = C.tuval(im.width/2, im.height/2), g = s.getContext('2d'); g.drawImage(im, 0, 0, s.width, s.height); g.globalCompositeOperation = 'source-atop'; g.imageSmoothingQuality = 'high'; g.drawImage(q, -s.width/n/2, -s.height/n/2, s.width*(1+1/n), s.height*(1+1/n)); return (im.bul = s); }
/* Yoldaki sandık giderken de sandık gibi görünür: çizgileri yerinde kalır, yalnız açık-koyu farkı azalır (n = 0) */
function sade(im){ if (im.bul) return im.bul; var s = C.tuval(im.width, im.height), g = s.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .58; g.fillStyle = '#A9763F'; g.fillRect(0, 0, s.width, s.height); return (im.bul = s); }
function resim(im, n, x, y, w, h){ var s = oy.bul||0, a = c.globalAlpha; if (s < .98){ c.globalAlpha = a*(1-s*s); c.drawImage(im, x, y, w, h); } if (s > .02){ c.globalAlpha = a*s; c.drawImage(n ? bulanik(im, n) : sade(im), x, y, w, h); } c.globalAlpha = a; }
function hedefCiz(t){ if (t.tip === 'fici'){ ficiCiz(t); return; } var im = t.kilit ? C.kapak(t.r) : C.tahta(t.sekil, t.r, t.renk, Math.max(0, Math.min(3, Math.ceil((1-t.hp/t.mhp)*3))), t.no, t.zirh), g = solma(t)*(t.tip === 'balon' ? t.k : 1); if (g <= 0) return; c.save(); c.globalAlpha = g; c.translate(t.x, t.y); c.rotate(Math.sin(z*13)*t.sal*.09+(t.a||0)*-.6); c.scale(.6+g*.4, .6+g*.4); resim(im, 4, -im.olcu/2, -im.olcu/2, im.olcu, im.olcu); c.restore(); }
function direk(L){ var A = alan(), y = A.y0-22, X0 = A.x0+oy.o0, X1 = A.x1+oy.o0;
  c.globalAlpha = oy.gor; if (L.some(function(t){ return t.tip === 'ip'; })) cizgi([X0-26,ZY+4, X0-26,y, X1+34,y, X1+34,ZY+4], '#5b3a1b', 12);
  if (oy.donen && L[0].tip === 'donen'){ var q = oy.donen, a = z*q.h; c.globalAlpha = solma(L[0]); cizgi([q.x-70,ZY+6, q.x,q.y, q.x+70,ZY+6], '#5b3a1b', 13); c.save(); c.translate(q.x, q.y); c.rotate(a); c.strokeStyle = '#7A4F26'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, q.r*.62, 0, TAU); for (var i=0;i<q.n;i++){ c.moveTo(0, 0); c.lineTo(Math.cos(i*TAU/q.n)*q.r, Math.sin(i*TAU/q.n)*q.r); } c.stroke(); c.restore(); c.fillStyle = '#3b4147'; c.beginPath(); c.arc(q.x, q.y, 17, 0, TAU); c.fill(); c.globalAlpha = 1; }
  L.forEach(function(t){ c.globalAlpha = solma(t); if (t.tip === 'ip') cizgi([t.bx,t.by-6, t.x,t.y], '#d8c79c', 4); else if (t.tip === 'ray'){ cizgi([t.bx-t.g-20,t.by, t.bx+t.g+20,t.by], '#2f353a', 8); cizgi([t.bx-t.g-20,t.by, t.bx+t.g+20,t.by], '#8b939a', 2.5); } else if (t.tip === 'cik') cizgi([t.x,t.y, t.x,ZY], '#5b3a1b', 9); else if (t.tip === 'araba') araba(t); else if (t.tip === 'balon') balonCiz(t); else if (t.tip === 'dik' || t.tip === 'kacak') ayak(t); c.globalAlpha = 1; });
  if (L.some(function(t){ return t.tip === 'ray'; })){ c.globalAlpha = oy.gor; c.fillStyle = '#3b4147'; c.fillRect(X1+44, A.y0-14, 10, ZY-A.y0+18); c.fillRect(X0-54, A.y0-14, 10, ZY-A.y0+18); c.globalAlpha = 1; } }
/* Tahtayı taşıyan balon ve kırmızı fıçı */
var BRENK = {kirmizi:'#A8503F', mavi:'#4C7391', sari:'#B8924A'};
function balonCiz(t){ c.globalAlpha = solma(t)*t.k; var x = t.x, y = t.y-t.r-50; cizgi([x-12,t.y-t.r+8, x-9,y+28], '#5b3a1b', 2.5); cizgi([x+12,t.y-t.r+8, x+9,y+28], '#5b3a1b', 2.5); c.fillStyle = BRENK[t.renk]; c.beginPath(); c.moveTo(x-10, y+34); c.quadraticCurveTo(x-40, y+8, x-34, y-14); c.arc(x, y-10, 34, Math.PI, 0); c.quadraticCurveTo(x+40, y+8, x+10, y+34); c.closePath(); c.fill(); c.strokeStyle = 'rgba(30,24,20,.6)'; c.lineWidth = 2.5; c.stroke(); c.beginPath(); c.ellipse(x, y-8, 13, 37, 0, 0, TAU); c.stroke(); c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(x-15, y-20, 7, 13, .4, 0, TAU); c.fill(); }
function ficiCiz(t){ var g = solma(t); if (g <= 0) return; c.save(); c.globalAlpha = g; c.translate(t.x, yerY(t.x)+4); c.rotate(Math.sin(z*13)*t.sal*.06); c.fillStyle = C.celik(c, -26, 26); c.fillStyle = '#9C3B2C'; C.yuv(c, -25, -64, 50, 64, 9); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(-17, -62, 9, 60); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(12, -62, 12, 60); c.fillStyle = '#59616a'; c.fillRect(-27, -54, 54, 6); c.fillRect(-27, -16, 54, 6); c.strokeStyle = '#2a1512'; c.lineWidth = 3; C.yuv(c, -25, -64, 50, 64, 9); c.stroke(); c.fillStyle = '#E2C25A'; C.cok(c, [0,-47, 14,-22, -14,-22]); c.fill(); c.stroke(); c.fillStyle = '#23272b'; c.fillRect(-2, -40, 4, 10); c.fillRect(-2, -28, 4, 3.5); c.restore(); }
/* Yol kenarı: tabela, gözcü kulesi, yel değirmeni, çadır, varil. Duraklar arasındaki boş yerde durur. */
function susKur(){ var R = C.rng(oy.b*313+7), L = [], tur = ['kule','degirmen','cadir','odun']; oy.sus = L; if (oy.b > 1) L.push({t:'tabela', x:tx+VW*.52}); oy.X.forEach(function(X, i){ var a = i ? oy.X[i-1]-tankX()+VW+60 : 760, b = X-tankX()+alan().x0-90, n = b-a > 520 ? 2 : b-a > 120 ? 1 : 0; for (var k=0;k<n;k++) L.push({t:tur[Math.floor(R()*4)], x:a+(b-a)*((k+.25+R()*.5)/n), f:R()*6}); L.push({t:'bayrak', x:X+burun()-14, i:i}); }); }
function susCiz(k){ (oy.sus||[]).forEach(function(q){ if (q.x-k < -170 || q.x-k > VW+170) return; var y = yerY(q.x)+3; c.save(); c.translate(q.x, y); function kt(x, yy, w, h, r){ c.fillStyle = r; c.fillRect(x, yy, w, h); c.strokeStyle = 'rgba(40,24,10,.75)'; c.lineWidth = 2.5; c.strokeRect(x, yy, w, h); }
  if (q.t === 'tabela'){ var m = B_.tabela(oy.b); kt(-52, -92, 9, 94, '#6F4724'); kt(43, -92, 9, 94, '#6F4724'); kt(-92, -150, 184, 74, B_.bossMu(oy.b) ? '#8F3F2C' : '#A97540'); c.fillStyle = '#F4E9CF'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.font = '900 27px Arial,sans-serif'; c.fillText(m[0], 0, -119); c.font = '900 18px Arial,sans-serif'; c.fillText(m[1], 0, -92, 168); }
  else if (q.t === 'kule'){ [-32,26].forEach(function(x){ kt(x, -128, 7, 130, '#5f4226'); }); cizgi([-28,-6, 28,-64, -28,-122], '#5f4226', 4); kt(-44, -134, 88, 9, '#75532f'); kt(-37, -176, 74, 42, '#86653d'); c.fillStyle = '#4a331d'; C.cok(c, [-50,-174, 0,-206, 50,-174]); c.fill(); c.fillStyle = '#2a1d12'; c.fillRect(-13, -164, 26, 18); }
  else if (q.t === 'degirmen'){ c.fillStyle = '#86653d'; C.cok(c, [-34,2, -20,-132, 20,-132, 34,2]); c.fill(); c.strokeStyle = 'rgba(40,24,10,.75)'; c.lineWidth = 2.5; c.stroke(); c.fillStyle = '#4a331d'; C.cok(c, [-27,-130, 0,-160, 27,-130]); c.fill(); c.fillStyle = '#2a1d12'; c.fillRect(-9, -30, 18, 32); c.translate(0, -126); c.rotate(z*(.25+Math.abs(oy.rz)*.4)+q.f); for (var i=0;i<4;i++){ c.rotate(Math.PI/2); cizgi([0,0, 0,-74], '#4f3820', 5); c.fillStyle = 'rgba(190,172,132,.85)'; c.fillRect(3, -72, 15, 52); } }
  else if (q.t === 'cadir'){ c.fillStyle = '#6d7048'; C.cok(c, [-62,2, 0,-82, 62,2]); c.fill(); c.strokeStyle = 'rgba(30,30,16,.7)'; c.lineWidth = 2.5; c.stroke(); c.fillStyle = '#34361f'; C.cok(c, [-17,2, 0,-52, 17,2]); c.fill(); cizgi([0,-80, 0,-96], '#4f3820', 4); }
  else if (q.t === 'odun'){ [[-28,-13],[0,-13],[28,-13],[-14,-37],[14,-37],[0,-61]].forEach(function(p){ c.fillStyle = '#7d5a34'; c.beginPath(); c.arc(p[0], p[1], 13.5, 0, TAU); c.fill(); c.strokeStyle = '#4a331d'; c.lineWidth = 3; c.stroke(); c.lineWidth = 1.5; c.beginPath(); c.arc(p[0], p[1], 6, 0, TAU); c.stroke(); }); }
  else if (oy.b >= B_.YENI[0][0]+2 && q.i === oy.di){ /* rüzgâr bayrağı */ var g = oy.rz, s = Math.sign(g)||1, u = Math.abs(g); cizgi([0,2, 0,-150], '#3b4147', 5); c.translate(0, -144); c.rotate(s > 0 ? (1-Math.min(1, u*1.3))*1.35+Math.sin(z*2.2)*.05 : -(1-Math.min(1, u*1.3))*1.35-Math.sin(z*2.2)*.05); for (i=0;i<4;i++){ c.fillStyle = i%2 ? '#D8CDB0' : '#B0553F'; C.cok(c, [s*i*16,-12+i*1.6, s*(i+1)*16,-12+(i+1)*1.6, s*(i+1)*16,12-(i+1)*1.6, s*i*16,12-i*1.6]); c.fill(); } }
  c.restore(); }); }
/* Hava: sahneye göre yaprak, toz, kar, kül ya da yağmur. Az, küçük ve yavaş. */
var HAVA = [['rgba(150,128,60,.75)',26,30,5,2.6],['rgba(236,196,150,.5)',70,6,9,1.4],['rgba(255,255,255,.75)',18,40,2.6,2.6],['rgba(150,138,134,.6)',14,22,2.6,2.2],['rgba(190,205,225,.3)',40,330,1.2,9]];
function hava(k){ if (oy.b < 3) return; var H = HAVA[temaNo(oy.b)], vx = -H[1]+oy.rz*150, n = 30; c.fillStyle = H[0]; for (var i=0;i<n;i++){ var h = .6+(i*37%10)/12, x = (((i*173.3+z*vx*h-k*.5)%(VW+40))+VW+40)%(VW+40)-20, y = ((i*97.7+z*H[2]*h)%(ZY+20))-10+Math.sin(z*1.3+i)*6; c.beginPath(); c.ellipse(x, y, H[3]*h, H[4]*h, i, 0, TAU); c.fill(); } }
/* Tahtayı taşıyan küçük tahta araba */
function araba(t){ cizgi([t.x,t.y, t.x,ZY-26], '#5b3a1b', 9); c.fillStyle = '#A9743C'; C.yuv(c, t.x-38, ZY-32, 76, 20, 4); c.fill(); c.strokeStyle = '#5b3a1b'; c.lineWidth = 3; c.stroke(); [-22,22].forEach(function(k){ c.fillStyle = '#2f353a'; c.beginPath(); c.arc(t.x+k, ZY-8, 12, 0, TAU); c.fill(); cizgi([t.x+k-Math.cos(t.x/12)*8,ZY-8-Math.sin(t.x/12)*8, t.x+k+Math.cos(t.x/12)*8,ZY-8+Math.sin(t.x/12)*8], '#8b939a', 3); }); }
/* Kum torbası siper ya da inip kalkan demir plaka */
function duvarCiz(d){ var y, i, j; if (d.k >= 1) return; c.save(); c.globalAlpha = (1-d.k)*oy.gor;
  if (d.plaka){ cizgi([d.x,ZY+4, d.x,d.by-d.g-d.h/2-8], '#2f353a', 5); c.translate(d.x, d.y); c.rotate(Math.sin(z*14)*(d.sal||0)*.03); c.fillStyle = C.celik(c, -d.h/2, d.h/2); C.yuv(c, -d.w/2, -d.h/2, d.w, d.h, 5); c.fill(); c.strokeStyle = '#1f2428'; c.lineWidth = 2.5; c.stroke(); c.fillStyle = '#C9A43C'; for (i=0;i<4;i++) c.fillRect(-d.w/2+2, -d.h/2+d.h*(.12+i*.22), d.w-4, d.h*.08); }
  else { y = yerY(d.x)+5; var n = Math.max(1, Math.round(d.h/21)), th = d.h/n, tw = 27, en = d.w+22; for (i=0;i<n;i++){ var w = en-i*(22/n), kc = Math.max(1, Math.round(w/tw)); for (j=0;j<kc;j++){ c.fillStyle = (i+j)%2 ? '#B9A06C' : '#A58D5C'; C.yuv(c, d.x-w/2+j*w/kc, y-(i+1)*th+d.k*d.h*(i/n), w/kc, th+1, 7); c.fill(); c.strokeStyle = 'rgba(60,45,20,.6)'; c.lineWidth = 2; c.stroke(); } } }
  c.restore(); }
function bariyer(b){ var y = yerY(b.x); c.fillStyle = '#3b4147'; c.fillRect(b.x-7, y-58, 14, 64); c.save(); c.translate(b.x, y-50); c.rotate(-b.a*1.35); c.fillStyle = '#D9A32B'; C.yuv(c, -10, -7, 118, 14, 4); c.fill(); c.fillStyle = '#2f353a'; for (var i=0;i<4;i++) c.fillRect(8+i*27, -7, 12, 14); c.restore(); }
/* Engebeli yol: zemin şeridi tepelerin üstünde dilim dilim yükselir */
function yolCiz(k){ var K = S.yer, w = K.width, h = K.height, D = 4, x = 0; while (x < VW){ var u = yuk(x+k+D/2), sx = (((x+k)%w)+w)%w, g = D; if (u < .3){ while (x+g < VW && sx+g+D <= w && yuk(x+k+g+D/2) < .3) g += D; u = 0; } g = Math.min(g, w-sx); if (g < 1) g = 1; c.drawImage(K, sx, 0, Math.min(g, w-sx)||1, h, x, ZY-8-u, g+.8, h+u); x += g; }
  var P = [], v = false; for (x=0;x<=VW+6;x+=6){ if (yuk(x+k) > .3) v = true; P.push(x, yerY(x+k)); } if (v) cizgi(P, C.TEMA[temaNo(oy.b)].yol, 5); }
function yolIzi(){ var bo = nisanBoy(oy.b), u = uc(), x = u.x, y = u.y, vx = Math.cos(u.a)*HIZ0, vy = Math.sin(u.a)*HIZ0, t = 0; c.fillStyle = 'rgba(255,255,255,.72)'; c.strokeStyle = 'rgba(24,29,33,.55)'; c.lineWidth = 1.5; while (t < bo){ for (var i=0;i<3;i++){ vy += YC/60; vx += oy.rz*RUZ/60; x += vx/60; y += vy/60; } t += .05; if (y > yerY(x) || x-kam() > VW || duvarda(x, y)) break; c.globalAlpha = Math.min(1, (bo-t)/bo*1.6+.25); c.beginPath(); c.arc(x, y, 4.2, 0, TAU); c.fill(); c.stroke(); } c.globalAlpha = 1; }
function ciz(){ var k = oy ? kam() : 0; c.setTransform(OLD, 0, 0, OLD, 0, 0); sahneHazir(oy ? temaNo(oy.b) : temaNo(sec)); C.katman(c, S.gok, k*.04, 0, VW); C.katman(c, S.uz, k*.07, 0, VW); C.katman(c, S.or, k*.2, 0, VW);
  if (ekran === 'menu' || !oy){ C.katman(c, S.yer, 0, ZY-8, VW); menuTank(); return; }
  yolCiz(k); c.save(); c.translate(-k, 0); c.lineJoin = 'round';
  susCiz(k);
  var bo = oy.boss; if (bo && !bo.dus && oy.gor > 0){ c.save(); c.globalAlpha = oy.gor; c.translate(bo.X, bo.Y); c.scale(bo.o, bo.o); B_.ciz(c, bo.id, bo); c.restore(); }
  var d = oy.dev; if (d && !d.dus){ c.globalAlpha = oy.gor; var im = C.devResim(d.tip), py = d.don ? 172 : 200; if (d.asili) cizgi([d.x-8,ZY+4, d.x-8,d.y-6, d.x+388*d.o,d.y-6, d.x+388*d.o,ZY+4], '#5b3a1b', 13); if (d.don) cizgi([d.x+100*d.o,ZY+6, d.x+190*d.o,d.y+172*d.o, d.x+280*d.o,ZY+6], '#5b3a1b', 16);
    c.save(); c.translate(d.x+190*d.o, d.y+py*d.o); c.rotate(d.aci); resim(im, 10, -190*d.o, -py*d.o, 380*d.o, 400*d.o); c.restore(); c.globalAlpha = 1; }
  var H = oy.gidenler && oy.gidenler.length ? oy.gidenler.concat(oy.T) : oy.T; if (H.length && H[0].tip !== 'dev' && H[0].tip !== 'boss') direk(H); if (bo && !bo.dus && oy.gor > 0){ H.forEach(function(t){ if (t.cek) hedefCiz(t); }); c.save(); c.globalAlpha = oy.gor; c.translate(bo.X, bo.Y); c.scale(bo.o, bo.o); c.translate(bo.bx+190, bo.by+300); c.rotate(bo.ba); c.translate(-190, -300); B_.kapi(c, bo.Q, bo.kapi); c.restore(); H = H.filter(function(t){ return !t.cek; }); } H.forEach(hedefCiz); H.forEach(function(t){ if (t.tip === 'cik'){ var s = C.sandik(74); c.globalAlpha = oy.gor; c.drawImage(s, t.bx-37, ZY-62, 74, 74); c.globalAlpha = 1; } });
  oy.duvar.forEach(duvarCiz); if (oy.bar) bariyer(oy.bar);
  oy.sn.forEach(function(s){ var im = C.sandik(s.s); if (s.x-k < -80 || s.x-k > VW+80) return; resim(im, 0, s.x-s.s/2, yerY(s.x)+5-s.s-s.u, s.s, s.s); });
  oy.at.forEach(function(s){ c.save(); c.translate(s.x, s.y); c.rotate(s.a); c.drawImage(C.sandik(54), -27, -27, 54, 54); c.restore(); });
  /* son atışın izi: nereye düştüğünü görüp ayar yapsın */
  if (oy.iz && oy.iz.length > 8){ c.fillStyle = 'rgba(255,255,255,.3)'; for (var i=0;i<oy.iz.length;i+=8){ c.beginPath(); c.arc(oy.iz[i], oy.iz[i+1], 2.6, 0, TAU); c.fill(); } }
  if (oy.hal === 'vur' && oy.duydu) yolIzi();
  mer.forEach(function(m){ if (m.bek > 0) return; c.save(); c.translate(m.x, m.y); if (m.t === 'hv'){ c.fillStyle = '#23272b'; c.beginPath(); c.arc(0, 0, m.r, 0, TAU); c.fill(); c.fillStyle = '#6a727a'; c.beginPath(); c.arc(-3, -4, m.r*.35, 0, TAU); c.fill(); } else { c.rotate(m.t === 'rk' ? Math.atan2(m.vy, m.vx) : m.a); if (m.t === 'rk'){ c.fillStyle = '#d5dade'; c.fillRect(-13, -4, 20, 8); c.fillStyle = '#b5523a'; C.cok(c, [7,-5, 18,0, 7,5]); c.fill(); C.cok(c, [-13,-8, -5,-3, -5,3, -13,8]); c.fill(); } else if (m.t === 'top'){ c.fillStyle = 'rgba(230,226,214,.28)'; c.fillRect(-m.r*7, -m.r*.4, m.r*7, m.r*.8); c.fillStyle = K.sl.ry ? '#7fc4d6' : '#caa14a'; C.yuv(c, -m.r*1.5, -m.r*.62, m.r*2, m.r*1.24, 2); c.fill(); c.fillStyle = '#2b2f33'; C.cok(c, [m.r*.4,-m.r*.62, m.r*1.7,0, m.r*.4,m.r*.62]); c.fill(); } else { c.fillStyle = m.t === 'dr' ? '#7fc4d6' : '#caa14a'; c.fillRect(-9, -1.8, 14, 3.6); } } c.restore(); });
  c.save(); c.translate(tx, oy.ty+6); c.rotate(egim); C.tank(c, {gv:K.gv, nm:K.nm, sl:K.sl, boya:K.sb, aci:aci, geri:geri/C.GOVDE[K.gv].s, yol:tx, z:z}); c.restore();
  par.forEach(function(p){ c.save(); c.globalAlpha = Math.max(0, Math.min(1, p.om*(p.yc === 70 ? .8 : 2))); c.translate(p.x, p.y); c.rotate(p.a); if (p.altin) altinCiz(c, 0, 0, 11); else if (p.im) c.drawImage(p.im, p.sx, p.sy, p.sw, p.sh, -p.w/2, -p.h/2, p.w, p.h); else { c.fillStyle = p.r; c.fillRect(-p.w/2, -p.h/2, p.w, p.h); } c.restore(); });
  duman.forEach(function(p){ c.fillStyle = 'rgba('+p.renk+','+(Math.max(0, p.om)*.42).toFixed(3)+')'; c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill(); });
  c.textAlign = 'center'; yazi.forEach(function(p){ c.globalAlpha = Math.min(1, p.om*1.6); c.font = '900 '+(p.b?30:25)+'px Arial,sans-serif'; c.lineWidth = 6; c.strokeStyle = 'rgba(24,29,33,.85)'; c.strokeText(p.m, p.x, p.y); c.fillStyle = p.r; c.fillText(p.m, p.x, p.y); }); c.globalAlpha = 1; c.restore(); hava(k);
}
/* İlk bölümde sıradaki tuşun çevresi beyaz çizgiyle gösterilir */
function ipucu(){ var h = ''; if (oy.b === 1 && oy.di === 0 && oy.hal === 'vur') h = !oy.duydu || oy.X[0]-tx > 30 && !oy.atis ? 'bIleri' : !oy.atis ? 'bAtes' : ''; if (h === ipucu.h) return; ipucu.h = h; ['bIleri','bAtes'].forEach(function(i){ $(i).classList.toggle('goster', i === h); }); }
function menuTank(){ var o = (VH > 900 ? 2.3 : 1.75)-K.gv*(VH > 900 ? .12 : .11); c.save(); c.translate(VW*.46, ZY+(VH-ZY)*.2); c.scale(o, o); C.tank(c, {gv:K.gv, nm:K.nm, sl:K.sl, boya:K.sb, aci:-.16+Math.sin(z*.5)*.05, yol:0, z:z}); c.restore(); }

/* ---------- Garaj ---------- */
function gCiz(son){ var q = $('gtank'), w = q.clientWidth, h = q.clientHeight, d = Math.min(2, devicePixelRatio||1); if (!w) return; if (q.width !== Math.round(w*d) || son){ q.width = Math.round(w*d); q.height = Math.round(h*d); } var g = q.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = C.dik(g, 0, h, ['#5a656d','#8b959c','#aab0b1']); g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(30,36,40,.22)'; g.lineWidth = 3; for (var x=20;x<w;x+=90){ g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h*.8); g.stroke(); } g.fillStyle = '#4b5257'; g.fillRect(0, h*.8, w, h*.2); g.fillStyle = '#c9a43c'; for (x=-20;x<w;x+=46){ C.cok(g, [x,h*.8, x+20,h*.8, x+13,h*.8+8, x-7,h*.8+8]); g.fill(); }
  /* büyüme görülsün: ölçek bütün gövdelerde aynı, yeni gövde alınca tank yavaşça büyür */
  var hed = C.GOVDE[K.gv].s; gosS += (hed-gosS)*.08; var o = Math.min(h*.78/300, w*.9/520); g.save(); g.translate(w/2-40*o*hed, h*.88); g.scale(o*gosS/hed, o*gosS/hed); C.tank(g, {gv:K.gv, nm:K.nm, sl:K.sl, boya:K.sb, aci:-.14, yol:0, z:z}); g.restore(); }
var gosS = C.GOVDE[K.gv].s;
function kart(o){ var k = document.createElement('div'); k.className = 'kr'+(o.var ? ' var' : ''); if (o.ciz){ var q = C.tuval(300, 156), d = q.getContext('2d'); d.translate(150, 78); o.ciz(d); k.appendChild(q); } var b = document.createElement('b'); b.textContent = o.ad; k.appendChild(b); if (o.kd){ var kd = document.createElement('div'); kd.className = 'kd'; for (var i=0;i<o.kd[1];i++){ var ii = document.createElement('i'); if (i < o.kd[0]) ii.className = 'd'; kd.appendChild(ii); } k.appendChild(kd); } if (o.y){ var s = document.createElement('span'); s.textContent = o.y; k.appendChild(s); }
  var t = document.createElement('button'); t.dataset.id = o.id; if (o.bitti){ t.textContent = o.bitti; t.disabled = !o.tikla; if (o.tikla) t.onclick = o.tikla; } else if (o.kilit){ t.textContent = o.kilit; t.disabled = true; } else if (para() < o.p){ t.textContent = (o.p-para())+' altın daha'; t.disabled = true; } else { t.className = 'al'; t.textContent = o.p+' altına al'; t.onclick = function(){ if (para() < o.p) return; K.hc += o.p; o.al(); kaydet(); sesAc(); cal('al'); garajYaz(); }; } k.appendChild(t); return k; }
function ornek(ek, gv, x, y, o){ return function(d){ d.translate(x||0, y||62); d.scale(o||.8, o||.8); C.tank(d, Object.assign({gv:gv, nm:K.nm, sl:{}, boya:K.sb, aci:-.1, z:0}, ek)); }; }
/* Silah resimleri: silahın kendisi, büyük */
var RES = {
  mk:function(d){ d.fillStyle = '#2b2f33'; d.fillRect(-8, 10, 16, 40); d.fillStyle = C.celik(d, -18, 18); C.yuv(d, -62, -18, 74, 34, 7); d.fill(); d.fillStyle = '#4b5157'; d.fillRect(12, -13, 84, 9); d.fillRect(12, 2, 84, 9); d.fillStyle = '#23272b'; d.fillRect(90, -17, 14, 32); d.fillStyle = '#caa14a'; for (var i=0;i<5;i++) d.fillRect(-52+i*11, 18, 7, 18); },
  rk:function(d){ d.rotate(-.18); d.fillStyle = C.dik(d, -40, 40, C.BOYA.orman.r.slice(0,3)); C.yuv(d, -80, -40, 120, 80, 9); d.fill(); d.fillStyle = '#17191c'; d.fillRect(26, -32, 14, 64); [-18,18].forEach(function(y){ d.fillStyle = '#d5dade'; d.fillRect(36, y-9, 26, 18); d.fillStyle = '#b5523a'; C.cok(d, [60,y-12, 88,y, 60,y+12]); d.fill(); }); },
  hv:function(d){ d.fillStyle = '#2b2f33'; C.yuv(d, -50, 44, 100, 18, 6); d.fill(); d.translate(0, 44); d.rotate(.5); d.fillStyle = C.celik(d, -110, 0); C.yuv(d, -23, -108, 46, 108, 8); d.fill(); d.fillStyle = '#17191c'; d.beginPath(); d.ellipse(0, -106, 21, 8, 0, 0, TAU); d.fill(); },
  dr:function(d){ C.tankDron(d, 0, 12, 2.6); },
  ry:function(d){ d.rotate(-.12); d.fillStyle = C.celik(d, -17, 17); C.yuv(d, -110, -15, 210, 30, 5); d.fill(); d.fillStyle = '#7fc4d6'; for (var i=0;i<6;i++){ C.yuv(d, -30+i*20, -23, 10, 46, 4); d.fill(); } d.fillStyle = '#23272b'; C.yuv(d, 92, -22, 22, 44, 4); d.fill(); },
  nm:function(d){ d.rotate(-.12); d.fillStyle = C.celik(d, -17, 17); C.yuv(d, -110, -15, 200, 30, 5); d.fill(); d.fillStyle = C.BOYA[K.sb].r[1]; C.yuv(d, -50, -21, 56, 42, 6); d.fill(); d.fillStyle = '#3b4147'; C.yuv(d, 74, -24, 36, 48, 5); d.fill(); d.fillStyle = '#17191c'; d.fillRect(82, -13, 6, 26); d.fillRect(95, -13, 6, 26); },
  hz:function(d){ [-60,-10,40].forEach(function(x, i){ d.fillStyle = '#caa14a'; C.yuv(d, x, -14, 34, 66, 4); d.fill(); d.fillStyle = '#8a6414'; d.fillRect(x, 42, 34, 8); d.fillStyle = '#5b636a'; d.beginPath(); d.moveTo(x, -14); d.quadraticCurveTo(x+4, -50, x+17, -62); d.quadraticCurveTo(x+30, -50, x+34, -14); d.closePath(); d.fill(); }); }
};
function garajYaz(){ $('gPara').textContent = para(); var L = $('gliste'); L.innerHTML = ''; /* boyalar ücretsiz (26.12): dokununca hem seçilir hem tankın olur, 3 boyutlu oyunda da açılır */
  L.appendChild(ARENK.pano({baslik:'Tankının rengini seç', liste:Object.keys(C.BOYA).map(function(b){ return [b, C.BOYA[b].ad, C.BOYA[b].r[1]]; }), secili:K.sb, sec:function(b){ K.by[b] = 1; K.sb = b; kaydet(); sesAc(); cal('al'); garajYaz(); gCiz(1); }})); function bol(ad){ var h = document.createElement('h3'); h.textContent = ad; L.appendChild(h); var g = document.createElement('div'); g.className = 'gr'; L.appendChild(g); return g; }
  var g = bol('Tankını büyüt'), sg = K.gv < 6 ? K.gv+1 : 6, acilan = SILAH.filter(function(s){ return s.gv === sg; })[0];
  g.appendChild(kart({id:'gv', ad:K.gv < 6 ? C.GOVDE[sg].ad+' gövde' : 'Titan gövde', kd:[K.gv,6], y:K.gv < 6 ? 'Tank ve mermi büyür. '+(acilan ? acilan.ad+' takılabilir olur.' : '') : 'En büyük tank senin!', ciz:ornek({}, sg, -14, 70, .92-sg*.055), p:C.GOVDE[sg].p, bitti:K.gv >= 6 ? 'En büyük!' : '', al:function(){ K.gv++; }}));
  g.appendChild(kart({id:'nm', ad:'Güçlü namlu', kd:[K.nm,NM], y:K.nm === 7 ? 'Sırada çift namlu var!' : 'Tahtalar daha az atışta kırılır.', ciz:RES.nm, p:nmP(K.nm), bitti:K.nm >= NM ? 'En güçlü!' : '', al:function(){ K.nm++; }}));
  g.appendChild(kart({id:'hz', ad:'Hızlı doldurma', kd:[K.hz,HZ], y:'Tank daha sık ateş eder.', ciz:RES.hz, p:hzP(K.hz), bitti:K.hz >= HZ ? 'En hızlı!' : '', al:function(){ K.hz++; }}));
  g = bol('Yeni silahlar'); SILAH.forEach(function(s){ g.appendChild(kart({id:s.id, ad:s.ad, y:s.y, ciz:RES[s.id], p:s.p, var:K.sl[s.id], bitti:K.sl[s.id] ? 'Takılı' : '', kilit:K.gv < s.gv ? 'Önce '+C.GOVDE[s.gv].ad+' gövde' : '', al:function(){ K.sl[s.id] = 1; }})); });
  g = bol('Boss kupaları'); B_.SIRA.forEach(function(id, i){ var n = K.bs[id]||0; g.appendChild(kart({id:'k_'+id, ad:B_.B[id].ad, y:n ? n+' kez yıktın.' : (i*5+5)+'. bölümde seni bekliyor.', ciz:function(d){ d.scale(.36, .36); d.translate(-190, -200); if (!n) d.globalAlpha = .28; B_.ciz(d, id); }, var:n, bitti:n ? 'Kupa senin!' : 'Henüz yıkılmadı'})); });
}

/* ---------- Ekranlar ---------- */
function goster(e){ ekran = e; ['menu','garaj','sonuc','ayarlar'].forEach(function(i){ $(i).classList.toggle('acik', i === e); }); var o = e === 'oyun'; $('hud').style.display = o ? 'flex' : 'none'; $('tus').style.display = o ? 'flex' : 'none'; bossCubuk(); if (!o){ tuslarBirak(); tekAt = false; $('mesaj').style.opacity = 0; }
  if (e === 'menu'){ menuYaz(); mz.ac = false; } if (e === 'garaj'){ garajYaz(); $('garaj').scrollTop = 0; gCiz(1); mz.ac = false; } if (e === 'ayarlar') ayarYaz(); if (o){ $('bRk').style.display = K.sl.rk ? 'inline-block' : 'none'; $('bHv').style.display = K.sl.hv ? 'inline-block' : 'none'; hudYaz(); } }
function menuYaz(){ sec = Math.max(1, Math.min(K.bol, sec)); var r = rutbe(); $('rutbe').textContent = 'Rütben: '+r.ad+(r.sonra ? ' · '+(r.sonra[0]-K.th)+' tahta sonra '+r.sonra[1] : ''); $('mPara').textContent = para(); var y = K.yl[sec]||0; $('mBol').innerHTML = (B_.bossMu(sec) ? 'Boss '+sec : 'Bölüm '+sec)+'<br><small style="font-size:17px;color:#6b5a2a">'+(y ? '★★★'.slice(0, y)+'☆☆☆'.slice(0, 3-y) : 'Yeni')+'</small>'; $('bg').disabled = sec <= 1; $('bi').disabled = sec >= K.bol; $('garaja').className = alinabilir() ? 'al' : ''; }
function hudYaz(){ if (!oy) return; $('hPara').textContent = para(); $('hBol').textContent = 'Bölüm '+oy.b; var h = oy.D.map(function(x, i){ return '<i class="'+(i === oy.D.length-1 ? x === 'boss' ? 'son boss ' : 'son ' : '')+(i < oy.di || (i === oy.di && oy.hal === 'bitti') ? 'ok' : i === oy.di ? 'su' : '')+'"></i>'; }).join(' '); if ($('durak')._h !== h){ $('durak')._h = h; $('durak').innerHTML = h; } $('bRk').lastChild.style.height = rkT/9*100+'%'; $('bHv').lastChild.style.height = hvT/12*100+'%'; bossCubuk(); }
/* Bossun canı: bütün parçaların toplamı */
function bossCubuk(){ var d = oy && oy.boss, ac = !!(d && oy.var && ekran === 'oyun' && !d.dus); if (bossCubuk.a !== ac){ bossCubuk.a = ac; $('boss').style.display = ac ? 'block' : 'none'; $('mesaj').classList.toggle('alt', ac); if (ac) $('boss').firstChild.textContent = d.ad; } if (ac){ var h = oy.T.reduce(function(a, t){ return a+Math.max(0, t.hp); }, 0); $('boss').lastChild.firstChild.style.width = (h/d.top*100).toFixed(1)+'%'; } }
var hat = OKU.hat(function(t){ $('mesaj').firstChild.textContent = t; $('mesaj').style.opacity = 1; }, function(){ $('mesaj').style.opacity = 0; }); function mesaj(m, s){ hat.yaz(m, s/1000); }
function ayarYaz(){ $('aSes').textContent = 'Ses: '+['Kapalı','Kısık','Orta'][ayar.ses]; $('aMuz').textContent = 'Müzik: '+(ayar.muzik ? 'Açık' : 'Kapalı'); $('kNot').textContent = ''; $('kod').value = ''; }
$('basla').onclick = function(){ sesAc(); basla(sec); }; $('garaja').onclick = function(){ sesAc(); gDon = 'menu'; goster('garaj'); }; $('ayara').onclick = function(){ goster('ayarlar'); };
$('bg').onclick = function(){ sec--; menuYaz(); }; $('bi').onclick = function(){ sec++; menuYaz(); };
var gDon = 'menu'; $('gGeri').onclick = function(){ if (gDon === 'mola'){ surDevam(); } else { oy = null; goster('menu'); } }; $('gOyna').onclick = function(){ sesAc(); if (gDon === 'mola') surDevam(); else basla(sec); };
$('sDevam').onclick = function(){ sesAc(); basla(sec); }; $('sGaraj').onclick = function(){ gDon = 'menu'; goster('garaj'); }; $('sMenu').onclick = function(){ oy = null; goster('menu'); };
function surDevam(){ goster('oyun'); if (AC){ mz.ac = true; } if (oy.gorev && oy.duydu) mesaj(oy.gorev.tur === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : 'Küçük sayıdan büyüğe vur!', 0); }
/* Durdurma menüsü bütün oyunlarda ortak: ../ortak/cikis.js */
window.MOLA = {oyunda:function(){ return ekran === 'oyun'; }, dur:function(){ kaydet(); mz.ac = false; goster('mola'); }, devam:function(){ sesAc(); surDevam(); }, not:'Altınların kayıtlı.', ek:[{ad:'Garaja git', yap:function(){ sesAc(); gDon = 'mola'; goster('garaj'); }}]};
$('aSes').onclick = function(){ ayar.ses = (ayar.ses+1)%3; ayarKaydet(); sesAc(); sesUygula(); ayarYaz(); cal('tam'); }; $('aMuz').onclick = function(){ ayar.muzik = !ayar.muzik; ayarKaydet(); sesUygula(); ayarYaz(); }; $('aGeri').onclick = function(){ goster('menu'); };
$('kGoster').onclick = function(){ $('kod').value = 'TK1-'+btoa(JSON.stringify(Object.assign({}, K, ucB()))); $('kod').select(); var y = 'Kodun tamamını kopyala.'; $('kNot').textContent = y; try { navigator.clipboard.writeText($('kod').value).then(function(){ $('kNot').textContent = 'Kod kopyalandı.'; }, function(){}); } catch(e){} };
$('kYukle').onclick = function(){ try { var m = $('kod').value.replace(/\s/g, ''); if (m.indexOf('TK1-') !== 0) throw 0; var j = JSON.parse(atob(m.slice(4))); if (!j || j.v !== 1) throw 0; K = birles(K, j); kaydet(); ucB(j); sec = K.bol; gosS = C.GOVDE[K.gv].s; $('kNot').textContent = 'Kayıt yüklendi.'; } catch(e){ $('kNot').textContent = 'Kod eksik ya da yanlış. Kodun tamamını yapıştır.'; } };
[['bRk',roketAt],['bHv',havanAt]].forEach(function(a){ $(a[0]).addEventListener('pointerdown', function(e){ e.preventDefault(); e.stopPropagation(); sesAc(); a[1](); }); });
(function(){ var a = $('bRk').querySelector('canvas').getContext('2d'); a.translate(48, 40); a.scale(.5, .5); RES.rk(a); a = $('bHv').querySelector('canvas').getContext('2d'); a.translate(44, 42); a.scale(.55, .55); RES.hv(a); document.querySelectorAll('[data-altin]').forEach(function(q){ altinCiz(q.getContext('2d'), q.width/2, q.height/2, q.width/2-1); }); })();

/* Tuşlar: her tuş kendi parmağını izler, iki el aynı anda çalışır. Parmak bir tuştan yanındakine kayarsa o tuşa geçer. */
var TUS = {bGeri:'geri', bIleri:'ileri', bYuk:'yuk', bAsa:'asa', bAtes:'ates'}, parmak = {};
function tusYaz(){ Object.keys(TUS).forEach(function(i){ tus[TUS[i]] = klv[TUS[i]] ? 1 : 0; }); Object.keys(parmak).forEach(function(p){ if (parmak[p]) tus[TUS[parmak[p]]] = 1; }); Object.keys(TUS).forEach(function(i){ $(i).classList.toggle('bas', !!tus[TUS[i]]); }); }
function tuslarBirak(){ parmak = {}; klv = {}; tusYaz(); }
var klv = {};
Object.keys(TUS).forEach(function(i){ var q = $(i);
  q.addEventListener('pointerdown', function(e){ e.preventDefault(); sesAc(); try { q.setPointerCapture(e.pointerId); } catch(x){} parmak[e.pointerId] = i; if (i === 'bAtes') tekAt = true; tusYaz(); });
  q.addEventListener('pointermove', function(e){ if (!(e.pointerId in parmak)) return; var h = document.elementFromPoint(e.clientX, e.clientY), y = h && h.closest ? h.closest('button') : null; y = y && TUS[y.id] ? y.id : null; if (y === parmak[e.pointerId]) return; parmak[e.pointerId] = y; tusYaz(); });
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){ q.addEventListener(n, function(e){ delete parmak[e.pointerId]; tusYaz(); }); }); });
var KLV = {ArrowRight:'ileri', ArrowLeft:'geri', ArrowUp:'yuk', ArrowDown:'asa', ' ':'ates'};
addEventListener('keydown', function(e){ if (ekran !== 'oyun' || !KLV[e.key]) return; e.preventDefault(); if (e.repeat) return; sesAc(); klv[KLV[e.key]] = 1; if (e.key === ' ') tekAt = true; tusYaz(); });
addEventListener('keyup', function(e){ if (KLV[e.key]){ delete klv[KLV[e.key]]; tusYaz(); } }); addEventListener('blur', tuslarBirak);
document.addEventListener('touchmove', function(e){ if (ekran === 'oyun') e.preventDefault(); }, {passive:false});
document.addEventListener('gesturestart', function(e){ e.preventDefault(); }); document.addEventListener('contextmenu', function(e){ e.preventDefault(); });
document.addEventListener('visibilitychange', function(){ if (document.hidden){ kaydet(); if (AC) AC.suspend(); } else if (AC && ekran !== 'mola') AC.resume(); }); addEventListener('pagehide', kaydet);
/* Yön değişince: süren durak yeni ölçüye göre yeniden kurulur (kazanılan altın durur) */
addEventListener('resize', function(){ olcu(); if (oy && oy.X){ var u = oy.X[oy.di]-tx; mer = []; oy.iz = null; haritaKur(); susKur(); tx = oy.X[oy.di]-u; if (oy.boss){ bossYerles(oy.boss); oy.at = []; } else if (oy.hal === 'vur'){ durakKur(); } sandikDiz(); oy.sn = oy.sn.filter(function(s){ return s.x > tx+burun()+30; }); } });
window.CIKIS_GIZLE = function(){ return ekran === 'oyun' || ekran === 'garaj'; };

var son = 0; function kare(t){ requestAnimationFrame(kare); if (window.__DUR) return; var dt = Math.min(.05, (t-son)/1000||0); son = t; tik(dt); }
function tik(dt){ if (ekran === 'oyun'){ var n = Math.max(1, Math.ceil(dt/.017)); for (var i=0;i<n && ekran === 'oyun';i++) adim(dt/n); hudYaz(); if (ekran === 'oyun') ipucu(); hat.adim(dt); ciz(); muzikSur(); } else if (ekran === 'garaj'){ z += dt; gCiz(); } else if (ekran === 'menu'){ z += dt; ciz(); } }
window.TANK = {tik:tik, durum:function(){ return {ekran:ekran, oy:oy, K:K, OL:OL, VW:VW, VH:VH, ZY:ZY, par:par, tx:tx, hiz:hiz, egim:egim, aci:aci, kam:kam(), uc:oy ? uc() : null, tus:tus, rz:oy ? oy.rz*RUZ : 0}; }, istenen:istenen, duvarda:duvarda, yerY:yerY, HIZ0:HIZ0, YC:YC, basla:basla, birles:birles, para:para, yukle:function(k){ K = birles(bos(), k); gosS = C.GOVDE[K.gv].s; }};
sec = K.bol; olcu(); goster('menu'); requestAnimationFrame(kare); if (window.DY && DY.molaGoster) DY.molaGoster();
})();
