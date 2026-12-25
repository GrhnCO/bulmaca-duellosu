/* Tank Ustası 3B: oyun. Dokunduğun yere namlu döner ve ateş eder; basılı tutunca ateş sürer.
   Ceza yok: mermi bitmez, süre yok. İsabet yalnız yıldız sayısını değiştirir.
   Kayıt 2 boyutlu oyunla ORTAK (tk_kayit): altın, tank, silah ve yıldızlar iki oyunda da aynıdır. */
import { sahneKur } from './sahne.js';
var $ = function(i){ return document.getElementById(i); }, C = window.CIZ, TAU = Math.PI*2, rnd = Math.random;

/* ---------- Kayıt: hiçbir şey azalmaz, kazanılan ve harcanan ayrı tutulur ---------- */
var A1 = 'tk_kayit', A2 = 'tk_kayit_yedek', AYR = 'tk_ayar';
function bos(){ return {v:1, kz:0, hc:0, bol:1, yl:{}, gv:1, nm:0, hz:0, sl:{}, by:{orman:1}, sb:'orman', th:0, tm:0}; }
function oku(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }
function sayi(x, en){ x = Math.floor(+x); return x > 0 ? Math.min(x, en) : 0; }
function birles(a, b){ if (!b || typeof b !== 'object') return a; var r = bos();
  ['kz','hc','th','tm'].forEach(function(k){ r[k] = Math.max(sayi(a[k],1e8), sayi(b[k],1e8)); });
  r.bol = Math.max(1, sayi(a.bol,9999), sayi(b.bol,9999)); r.gv = Math.max(1, sayi(a.gv,6), sayi(b.gv,6)); r.nm = Math.max(sayi(a.nm,NM), sayi(b.nm,NM)); r.hz = Math.max(sayi(a.hz,HZ), sayi(b.hz,HZ));
  SILAH.forEach(function(s){ if ((a.sl||{})[s.id] || (b.sl||{})[s.id]) r.sl[s.id] = 1; });
  Object.keys(C.BOYA).forEach(function(s){ if ((a.by||{})[s] || (b.by||{})[s]) r.by[s] = 1; });
  [a.yl||{}, b.yl||{}].forEach(function(y){ Object.keys(y).forEach(function(n){ if (/^\d{1,4}$/.test(n)) r.yl[n] = Math.max(r.yl[n]||0, sayi(y[n],3)); }); });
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

var K = birles(bos(), birles(birles(bos(), oku(A2)), oku(A1)));
/* Önce diskteki kayıtla birleşir: iki oyun ayrı sekmede açıksa biri ötekinin kazancını ezmesin */
function kaydet(){ try { K = birles(birles(bos(), oku(A1)), K); var j = JSON.stringify(K); localStorage.setItem(A1, j); localStorage.setItem(A2, j); } catch(e){} }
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

/* ---------- Ekran ve sahne ---------- */
var cv = $('sahne'), S = sahneKur(cv, C), VW = 1, VH = 1, SK = '';
function olcu(){ VW = innerWidth; VH = innerHeight; S.boyut(VW, VH); if (ekran === 'garaj') gCiz(1); }
function tankAnahtar(){ return JSON.stringify([K.gv, K.nm, K.sb, K.sl]); }
var TKA = ''; function tankHazir(){ var k = tankAnahtar(); if (TKA !== k){ TKA = k; S.tankTak({gv:K.gv, nm:K.nm, sl:K.sl, boya:K.sb}); } return S.tank; }
function sahneHazir(tn, b, uz){ var k = tn+'|'+b+'|'+uz; if (SK === k){ S.temizle(); return; } SK = k; S.bolumKur(tn, b, uz); }

/* ---------- Oyun durumu: ölçü metre, tank -z yönünde ilerler ---------- */
var ekran = 'menu', oy = null, z = 0, yol = 0, sec = 1, ADIM = 24, TOP = 78, UZAK = 17;
var nisan = {bas:false, var:false, x:0, y:0, n:{x:0, y:2, z:-20}, hed:null}, yon = 0, kalk = .08, geri = 0, dolu = 0, tekAt = false, mkT = 0, drT = 0, rkT = 0, hvT = 0, sal = 0;
var mer = [], v1 = {x:0,y:0,z:0}; function vek(){ return S.kamera.position.clone(); }
var A3 = vek(), B3 = vek(), D3 = vek();
function temaNo(b){ return Math.floor((b-1)/3)%C.TEMA.length; }
function can(b){ return 1+.17*Math.min(b-1, 60); }
var DEVS = ['kale','cark','gemi','ucak','robot'];

/* Bölümün durak listesi: 2 boyutlu oyundakiyle aynı */
function duraklar(b){ var r = C.rng(b*991+17), tipler = ['dik'];
  if (b >= 1) tipler.push('ray'); if (b >= 2) tipler.push('ip','cik'); if (b >= 3) tipler.push('renk'); if (b >= 4) tipler.push('zirh'); if (b >= 5) tipler.push('sira'); if (b >= 7) tipler.push('altin');
  var D = [], son = '', n = b < 3 ? 3 : b < 10 ? 4 : 5; for (var i=0;i<n;i++){ var t; do t = i === 0 && b < 3 ? 'dik' : tipler[Math.floor(r()*tipler.length)]; while (t === son && tipler.length > 1 && !(i === 0 && b < 3)); son = t; D.push(t); } return D; }
var AD = {kirmizi:'KIRMIZI', mavi:'MAVİ', sari:'SARI', yesil:'YEŞİL'};

/* Durağın görünen alanı: d metre ilerideki düzlemde ekranın kullanılabilir kısmı */
function alan(d){ var tz = -yol, k = S.duragan(tz), O = S.tank.olcu, ust = Math.max(VH*.17, 96), wz = tz-d, kx = S.kayma(), sag = S.isin(VW*.955, ust, wz, k), sol = S.isin(VW*.045, ust, wz, k), tk = tankKutu(k), alt = S.isin(VW/2, tk.y0-VH*.012, wz, k), yanX = kx ? S.isin(Math.min(VW*.5, tk.x1+VW*.012), VH*.4, wz, k).x : 0;
  var X0 = Math.max(-13, sol.x), X1 = Math.min(13, sag.x); return {tx0:X0, x0:kx ? yanX : X0, x1:X1, y1:Math.min(12, sag.y), y0:kx ? .15 : Math.max(.15, alt.y), z:wz}; }
/* Tankın ekranda kapladığı yer: tahta bunun arkasına saklanmasın */
function tankKutu(k){ var O = S.tank.olcu, tz = -yol, x0 = 1e9, x1 = -1e9, y0 = 1e9; [-1,1].forEach(function(q){ [-.35,.5].forEach(function(l){ [[.35,1.1],[1,.8]].forEach(function(h){ var e = S.ekran(q*O.en*h[1], O.tepe*h[0], tz+l*O.L, k); x0 = Math.min(x0, e.x); x1 = Math.max(x1, e.x); y0 = Math.min(y0, e.y); }); }); }); return {x0:x0, x1:x1, y0:y0}; }
/* Tahtalar farklı uzaklıkta durur ama ekranda üst üste binmez */
function yerler(n, r, R){ var k = S.duragan(-yol), tk = tankKutu(k), L = [], den = 0, Al = [14.5, 17.5, 20.5].map(alan);
  while (L.length < n && den < 2500){ den++; var A = Al[Math.floor(R()*3)], p = {x:A.tx0+r+R()*(A.x1-A.tx0-2*r), z:A.z-R()*1.2}; p.y = r+.35+R()*Math.max(.2, A.y1-2*r-.35);
    var e = S.ekran(p.x, p.y, p.z, k), pay = den > 1200 ? .92 : 1.14; p.ex = e.x; p.ey = e.y; p.er = r*e.k; if (p.ey+p.er*.8 > tk.y0 && p.ex+p.er*.8 > tk.x0 && p.ex-p.er*.8 < tk.x1) continue; if (L.every(function(q){ return Math.hypot(q.ex-p.ex, q.ey-p.ey) > (q.er+p.er)*pay; })) L.push(p); }
  return L; }

function durakKur(){
  var b = oy.b, tip = oy.D[oy.di], R = C.rng(b*131+oy.di*37+3), h = can(b), T = [], sekil = ['yuvarlak','kare','kalkan'], dar = VW < VH*.62, r = Math.max(1.12, 1.5-b*.012)*(dar ? .88 : 1)*(1+(K.gv-1)*.035), i;
  oy.gorev = null; oy.tip = tip; S.nisanCiz(null);
  function ekle(o){ o = Object.assign({r:r, hp:h, renk:'kirmizi', sekil:sekil[Math.floor(R()*3)], tip:'dik', faz:R()*TAU, sal:0, gel:-T.length*.12, no:'', hiz:1, x:0, y:0, z:0}, o); o.bx = o.x; o.by = o.y; o.mhp = o.hp; S.hedefKur(o); T.push(o); return o; }
  if (tip === 'dev'){ devKur(h, R); return; }
  var n = Math.min(6, 4+Math.floor(b/4)), A = alan(UZAK), or = (A.x0+A.x1)/2, en = A.x1-A.x0;
  if (tip === 'ray'){ n = Math.min(5, 3+Math.floor(b/5)); var ry = [], yk = A.y1-Math.max(A.y0, .3), ms = Math.max(2, Math.min(n, Math.floor(yk/1.9))), rr = Math.min(r, yk/ms/2*.98); for (i=0;i<ms;i++) ry.push(A.y1-rr-(yk-2*rr)*(i/(ms-1)));
    for (i=0;i<n;i++){ var m = i%ms, cf = m+ms < n || i >= ms, yp = i >= ms ? 1 : -1; ekle({tip:'ray', y:ry[m], x:cf ? or+yp*en/4 : or, z:A.z, r:rr, g:(cf ? en/4 : en/2)-rr-(cf ? .25 : .5), hiz:(.5+R()*.25+Math.min(.5, b*.02))*(i%2?1:-1)}); } S.rayTakim(A.x0+.3, A.x1-.3, ry, A.z); }
  else if (tip === 'ip'){ n = Math.min(4, 3+Math.floor(b/8)); r = Math.min(r, en/n/2.3); for (i=0;i<n;i++) ekle({tip:'ip', x:A.x0+2+(en-4)*((i+.5)/n), y:A.y1, z:A.z, ip:r+1.1+R()*Math.max(.3, A.y1-A.y0-2*r-1.2), hiz:1.1+R()*.3}); S.ipTakim(A.x0+.9, A.x1-.9, A.y1, A.z); }
  else if (tip === 'cik'){ n = Math.min(5, 3+Math.floor(b/5)); r = Math.min(r, en/n/2.15); var L = []; for (i=0;i<n;i++){ var x = A.x0+r+(en-2*r)*(n<2?.5:i/(n-1)), et = Math.max(A.y0+r*.9, 3); L.push([x, 1.9]); ekle({tip:'cik', x:x, y:.4, z:A.z, yuk:et+R()*Math.max(.2, A.y1-r-et)-.4, hiz:.75+R()*.35, r:r}); } S.kutuTakim(L, A.z); }
  else if (tip === 'renk'){ var rk = ['kirmizi','mavi','sari','yesil'], hed = rk[Math.floor(R()*4)], bas = rk.filter(function(x){ return x !== hed; })[Math.floor(R()*3)]; yerler(7, r*.96, R).forEach(function(p, i){ ekle({x:p.x, y:p.y, z:p.z, r:r*.96, renk:i<4?hed:bas}); }); oy.gorev = {tur:'renk', renk:hed}; }
  else if (tip === 'sira'){ var s = []; while (s.length < 4){ var q = 1+Math.floor(R()*Math.min(99, 12+b*3)); if (s.indexOf(q) < 0) s.push(q); } yerler(4, r*1.12, R).forEach(function(p, i){ ekle({x:p.x, y:p.y, z:p.z, r:r*1.12, renk:'mavi', no:s[i]}); }); oy.gorev = {tur:'sira'}; }
  else { yerler(n, r, R).forEach(function(p, i){ var zr = tip === 'zirh' && i%2 === 0; ekle({x:p.x, y:p.y, z:p.z, zirh:zr, hp:zr?h*2.4:h}); }); if (tip === 'altin'){ var A2_ = alan(22.5); ekle({tip:'ray', x:(A2_.x0+A2_.x1)/2, y:A2_.y1-r*.9, z:A2_.z, g:(A2_.x1-A2_.x0)/2-r-.4, hiz:1.15, renk:'altin', altin:true, r:r*.9, hp:h}); S.rayTakim(A2_.x0+.3, A2_.x1-.3, [A2_.y1-r*.9], A2_.z); } }
  oy.T = T; oy.hal = 'vur';
  mesaj(tip === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : tip === 'sira' ? 'Küçük sayıdan büyüğe vur!' : tip === 'zirh' ? 'Demir kenarlılar daha sağlam!' : tip === 'altin' ? 'Altın tahtayı yakala!' : tip === 'ip' ? 'Sallanan tahtalar!' : tip === 'ray' ? 'Kayan tahtalar! Önüne nişan al.' : tip === 'cik' ? 'Çıkınca vur!' : b === 1 && oy.di === 0 ? 'Tahtaya dokun, tank ateş etsin!' : 'Hedefleri vur!', tip === 'renk' || tip === 'sira' ? 0 : 2600);
}
function devKur(h, R){ var tip = DEVS[(oy.b-1)%DEVS.length], Q = C.DEV[tip], A = alan(19), py = Q.don ? 344 : 400, taban = Math.max(0, A.y0-.7), o = Math.min(.0285, (A.x1-A.x0)/(Q.asili ? 450 : 392), (A.y1+(Q.asili ? 2.4 : .5)-taban)/(Q.asili ? 440 : py)); if (Q.asili) taban = Math.max(taban+.5, 1.6); o = Math.max(.015, o);
  var mx = (A.x0+A.x1)/2, on = S.devKur(tip, o, mx, taban, A.z); oy.dev = {tip:tip, o:o, x:mx, y:taban, z:A.z, don:Q.don, asili:Q.asili, aci:0, dus:0, pv:Q.don ? 172 : 200};
  oy.T = Q.P.map(function(p, i){ var son = i === Q.P.length-1, t = {tip:'dev', son:son, kilit:son, px:p[0], py:p[1], r:p[2]*o*1.06, hp:son?h*3.2:h*1.5, mhp:son?h*3.2:h*1.5, renk:son?'sari':'kirmizi', sekil:'yuvarlak', sal:0, gel:-1.5, no:'', zirh:!son && oy.b > 5 && i%2 === 0, x:0, y:0, z:A.z+on+.25}; S.hedefKur(t); return t; });
  oy.hal = 'vur'; mesaj(Q.ad+'! Önce kırmızı hedefler.', 3000); }

function hedefYeri(t, dt){ var d = oy.dev;
  t.gel = Math.min(1, t.gel+dt*2.2); t.sal *= Math.exp(-dt*5);
  if (t.tip === 'dev'){ var x = (t.px-190)*d.o, y = (t.py-d.pv)*d.o, s = Math.sin(d.aci), k = Math.cos(d.aci); t.x = d.x+x*k-y*s; t.y = d.y+(400-d.pv)*d.o-(x*s+y*k); t.don = -d.aci; t.vur = !t.kilit; return; }
  var u = z*t.hiz+t.faz; t.vur = t.gel > .6;
  if (t.tip === 'ray'){ t.x = t.bx+Math.sin(u)*t.g; t.y = t.by; }
  else if (t.tip === 'ip'){ t.a = Math.sin(u)*.42; t.x = t.bx+Math.sin(t.a)*t.ip; t.y = t.by-Math.cos(t.a)*t.ip; }
  else if (t.tip === 'cik'){ var p = Math.max(0, Math.min(1, .5+Math.sin(u)*1.15)); p = p*p*(3-2*p); t.c = p; t.y = t.by+p*t.yuk; t.x = t.bx; t.vur = p > .35; }
  else { t.x = t.bx; t.y = t.by; } }
/* Şu an vurulması istenen tahtalar (roket, dron ve makineli de buna uyar) */
function istenen(t){ if (!t.vur || t.hp <= 0) return false; var g = oy.gorev; if (!g) return true; if (g.tur === 'renk') return t.renk === g.renk; return t.no === Math.min.apply(null, oy.T.map(function(q){ return q.no; })); }

/* ---------- Vurma ---------- */
var RENK3 = {kirmizi:'#B23A30', mavi:'#2F6A9E', sari:'#D9A32B', yesil:'#4C8A4A', altin:'#E2B23C'};
function vur(t, h, tam, anaMi){
  if (t.kilit){ cal('celik'); t.sal = .5; if (anaMi) mesaj('Önce kırmızı hedefler!', 1300); return false; }
  if (!istenen(t)){ t.sal = 1; if (anaMi){ cal('yanlis'); if (oy.gorev) mesaj(oy.gorev.tur === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : 'Önce daha küçük sayı var.', 0); } return false; }
  t.hp -= h*(tam ? 1.5 : 1); t.sal = 1; oy.hasar += h;
  if (tam && anaMi){ oy.tam++; K.tm++; yaz(t.x, t.y+t.r+.3, t.z, 'Tam isabet!', '#fff'); cal('tam'); kazan(1); }
  if (t.hp <= .001){ kir(t); return true; }
  cal('tik'); S.parcala(t.x, t.y, t.z+.3, t.r*.6, null, 4, .7); return true; }
function kazan(n){ oy.para += n; K.kz += n; }
function kir(t){ t.hp = 0; oy.T.splice(oy.T.indexOf(t), 1); K.th++; oy.kirik++; cal('kir'); var b = oy.b, n = Math.round((t.altin ? 16 : t.son ? 14 : t.zirh ? 6 : 3)*(1+Math.min(b-1, 40)*.075)); kazan(n); yaz(t.x, t.y, t.z, '+'+n, '#F7DF93', true);
  S.hedefSil(t); S.parcala(t.x, t.y, t.z+.2, t.r, RENK3[t.renk], t.son ? 14 : 18, 1); S.duman(t.x, t.y, t.z+.4, 3, t.r*1.1, 0xA08B6E, 0, 0, 0, .3);
  if (t.tip === 'dev'){ if (t.son) devYik(); else if (oy.T.length === 1){ var s = oy.T[0]; s.kilit = false; cal('celik'); S.parcala(s.x, s.y, s.z+.3, s.r, '#6a727a', 8, .8); mesaj('Kapak düştü! Ortayı vur!', 2600); } }
  else if (!oy.T.some(function(q){ return !oy.gorev || oy.gorev.tur !== 'renk' || q.renk === oy.gorev.renk; })) durakBitti(); }
function devYik(){ var d = oy.dev; d.dus = 1; cal('buyuk'); S.devYik(); for (var i=0;i<9;i++) S.duman(d.x+(rnd()-.5)*330*d.o, d.y+rnd()*rnd()*300*d.o, d.z+1.5, 1, 3, 0xA08B6E, 0, 0, 0, .3); durakBitti(); mesaj(C.DEV[d.tip].ad+' yıkıldı!', 2600); }
function durakBitti(){ oy.T.forEach(function(q){ q.git = 1; }); oy.gidenler = oy.T; oy.T = []; oy.hal = 'bitti'; oy.bek = oy.tip === 'dev' ? 3 : 1; tekAt = false; S.nisanCiz(null); S.takimGit(); if (oy.tip !== 'dev') mesaj(['Durak temiz!','Harika atış!','Hepsi kırıldı!','İleri!'][oy.di%4], 1200); kaydet(); }

/* Uçan yazılar: sayfa öğesi, 8 tane döner */
var YZ = [], yzS = 0; for (var yi=0;yi<8;yi++){ var ye = document.createElement('div'); ye.className = 'uc'; document.body.appendChild(ye); YZ.push({e:ye, om:0}); }
function yaz(x, y, wz, m, r, b){ var q = YZ[yzS++%8]; q.x = x; q.y = y; q.z = wz; q.om = 1.1; q.e.textContent = m; q.e.style.color = r; q.e.style.fontSize = b ? 'clamp(24px,4.6vmin,38px)' : 'clamp(18px,3.4vmin,28px)'; }
function yazAdim(dt){ YZ.forEach(function(q){ if (q.om <= 0) return; q.om -= dt; if (q.om <= 0 || ekran !== 'oyun'){ q.om = 0; q.e.style.opacity = 0; return; } q.y += dt*1.5; var e = S.ekran(q.x, q.y, q.z); q.e.style.opacity = Math.min(1, q.om*1.6); q.e.style.transform = 'translate(-50%,-50%) translate('+e.x.toFixed(1)+'px,'+e.y.toFixed(1)+'px)'; }); }

/* ---------- Nişan ve ateş ---------- */
function dokunulan(){ var en = null, d = 1e9; oy.T.forEach(function(t){ var e = S.ekran(t.x, t.y, t.z), q = Math.hypot(e.x-nisan.x, e.y-nisan.y); if (q < t.r*e.k+18 && q < d){ d = q; en = t; } }); return en; }
function nisanBul(){ var h = dokunulan(); nisan.hed = h; var p = S.isin(nisan.x, nisan.y, h ? h.z : -yol-UZAK-1); if (h){ var q = Math.hypot(p.x-h.x, p.y-h.y); if (q > h.r*.9){ p.x = h.x+(p.x-h.x)*h.r*.9/q; p.y = h.y+(p.y-h.y)*h.r*.9/q; } } nisan.n = p; }
function hesapla(){ var T = S.tank; T.kule.getWorldPosition(A3); var n = nisan.n, dx = n.x-A3.x, dz = A3.z-n.z, ha = Math.max(-1.15, Math.min(1.15, Math.atan2(dx, dz))); T.mili(B3); var y = Math.hypot(n.x-B3.x, n.z-B3.z), hk = Math.max(-.2, Math.min(1.1, Math.atan2(n.y-B3.y, y))); return {y:ha, k:hk}; }
function atesEt(){ var T = S.tank, u = T.ucu(A3).clone(), n = nisan.n, d = D3.set(n.x-u.x, n.y-u.y, n.z-u.z); if (d.z > -1){ T.mili(B3); d.copy(u).sub(B3); } d.normalize(); var h = TOP; mer.push({t:'top', g:S.mermiAl(K.sl.ry ? 'ry' : 'top'), x:u.x, y:u.y, z:u.z, vx:d.x*h, vy:d.y*h, vz:d.z*h, r:.2+K.gv*.05, h:hasar(K.nm)*(K.sl.ry?1.3:1), del:!!K.sl.ry, v:[], hed:nisan.hed, om:1.1, is:0}); oy.atis++; geri = .32; dolu = bekle(K.hz); S.duman(u.x, u.y, u.z-.2, 4, .5+K.gv*.09, 0xB9B9B4, d.x*4, d.y*4+.4, d.z*4, .4); cal('top'); }
function uzak3(a, x, y, wz){ return Math.hypot(a.x-x, a.y-y, (a.z-wz)*.6); }
function yakin(x, y, wz){ var L = oy.T.filter(istenen); L.sort(function(a, b){ return uzak3(a,x,y,wz)-uzak3(b,x,y,wz); }); return L; }
function roketAt(){ if (!K.sl.rk || rkT > 0 || !oy || oy.hal !== 'vur') return; var L = yakin(nisan.n.x, nisan.n.y, nisan.n.z); if (!L.length) return; rkT = 9; cal('roket'); for (var i=0;i<4;i++){ var u = S.tank.rkUcu(A3), s = i%2 ? 1 : -1; mer.push({t:'rk', bek:i*.14, x:u.x+s*.3, y:u.y, z:u.z, vx:s*(2+i), vy:11+i*.8, vz:-7, he:L[i%L.length], h:hasar(K.nm)*1.2, r:.3, om:4}); } }
function havanAt(){ if (!K.sl.hv || hvT > 0 || !oy || oy.hal !== 'vur') return; var L = oy.T.filter(istenen); if (!L.length) return; var en = null, p = -1; L.forEach(function(a){ var s = L.filter(function(b){ return uzak3(a, b.x, b.y, b.z) < 4.6; }).length; if (s > p){ p = s; en = a; } }); hvT = 12; cal('havan'); var u = S.tank.hvUcu(A3); S.duman(u.x, u.y, u.z, 3, .8, 0xB9B9B4, 0, 1.5, 0, .4); mer.push({t:'hv', g:S.mermiAl('hv'), x:u.x, y:u.y, z:u.z, x0:u.x, y0:u.y, z0:u.z, x1:en.x, y1:en.y, z1:en.z, he:en, p:0, h:hasar(K.nm)*2, r:.4}); }
/* Bu karede geçilen yol üstündeki ilk tahta. Dokunulan tahtanın önünde vurulmayacak bir tahta duruyorsa mermi onun yanından geçer, yoksa durak bitmezdi. */
function carp(m, x0, y0, z0){ var en = null, ek = 2; oy.T.forEach(function(t){ if (t.gel < .3 || (t.tip === 'cik' && t.c < .3) || (m.v && m.v.indexOf(t) >= 0)) return; if (!istenen(t) && (m.t !== 'top' || (m.hed && m.hed !== t && m.hed.hp > 0))) return; var dz = z0-m.z; if (dz <= 0) return; var k = (z0-t.z)/dz; if (k < 0 || k > 1 || k >= ek) return; var x = x0+(m.x-x0)*k, y = y0+(m.y-y0)*k, d = Math.hypot(x-t.x, y-t.y); if (d < t.r+m.r*.6){ ek = k; en = t; m.dx = d; m.cx = x; m.cy = y; } }); return en; }
function mermiler(dt){ for (var i=mer.length-1;i>=0;i--){ var m = mer[i], x0 = m.x, y0 = m.y, z0 = m.z, bit = false;
  if (m.t === 'top' || m.t === 'mk' || m.t === 'dr'){ m.x += m.vx*dt; m.y += m.vy*dt; m.z += m.vz*dt; var t = oy.hal === 'vur' && carp(m, x0, y0, z0);
    if (t){ if (m.t === 'top'){ var tam = m.dx < t.r*.2; if (vur(t, m.h, tam, true) && !m.say){ m.say = 1; oy.isabet++; } if (m.del) m.v.push(t); else bit = true; } else { vur(t, m.h, false, false); bit = true; } }
    if (m.t === 'top' && (m.is -= dt) < 0){ m.is = .03; S.duman(m.x, m.y, m.z+.4, 1, .3, 0xC4C2BA, 0, 0, 0, .22); }
    if (m.y < .1){ bit = true; if (m.t === 'top') S.duman(m.x, .2, m.z, 3, .9); } if ((m.om = (m.om||1.1)-dt) < 0) bit = true; }
  else if (m.t === 'rk'){ if ((m.bek -= dt) > 0) continue; if (!m.g) m.g = S.mermiAl('rk'); m.om -= dt; if (!m.he || m.he.hp <= 0) m.he = yakin(m.x, m.y, m.z)[0]; if (m.he){ var dx = m.he.x-m.x, dy = m.he.y-m.y, dz = m.he.z+.2-m.z, l = Math.hypot(dx, dy, dz)||1, k = 1-Math.exp(-dt*(4.5-m.om)*1.9); m.vx += (dx/l*21-m.vx)*k; m.vy += (dy/l*21-m.vy)*k; m.vz += (dz/l*21-m.vz)*k; if (l < m.he.r*.8+.3){ S.duman(m.x, m.y, m.z, 3, 1.2, 0xB0AEA6); vur(m.he, m.h, false, false); bit = true; } } m.x += m.vx*dt; m.y += m.vy*dt; m.z += m.vz*dt; if ((m.is = (m.is||0)-dt) < 0){ m.is = .06; S.duman(m.x, m.y, m.z+.3, 1, .4, 0xBEBEBA, 0, 0, 0, .3); } if (m.om < 0 || oy.hal !== 'vur') bit = true; }
  else { m.p += dt/1.15; if (m.he && m.he.hp > 0){ m.x1 = m.he.x; m.y1 = m.he.y; m.z1 = m.he.z; } m.x = m.x0+(m.x1-m.x0)*m.p; m.z = m.z0+(m.z1-m.z0)*m.p; m.y = m.y0+(m.y1-m.y0)*m.p+Math.sin(m.p*Math.PI)*5.5; m.vx = m.x-x0; m.vy = m.y-y0; m.vz = m.z-z0; if (m.p >= 1){ bit = true; S.duman(m.x, m.y, m.z+.5, 6, 2.4, 0xA8A296); cal('buyuk'); oy.T.slice().forEach(function(t){ if (oy.hal === 'vur' && istenen(t) && uzak3(t, m.x, m.y, m.z) < 4.6) vur(t, m.h, false, false); }); } }
  if (bit){ if (m.g) m.g.visible = false; mer.splice(i, 1); } else S.mermiKoy(m.g, m.x, m.y, m.z, m.vx, m.vy, m.vz, m.t === 'top' ? .8+K.gv*.14 : 1); } }
function merTemiz(){ mer.forEach(function(m){ if (m.g) m.g.visible = false; }); mer = []; }

/* ---------- Adım ---------- */
function basla(b){ if (oy) oyTemiz(); tankHazir(); var D = duraklar(b).concat('dev'); yol = 0; sahneHazir(temaNo(b), b, D.length*ADIM); oy = {b:b, D:D, di:-1, T:[], hal:'git', bek:0, git:0, para:0, atis:0, isabet:0, tam:0, kirik:0, hasar:0, sn:[]}; mer = []; rkT = hvT = 0; yon = 0; kalk = .08; nisan.bas = false; nisan.var = false; tekAt = false; goster('oyun'); muzikAc(b); surBasla(); mesaj('Bölüm '+b+' · '+C.TEMA[temaNo(b)].ad, 2200); }
function oyTemiz(){ merTemiz(); S.temizle(); S.nisanCiz(null); }
function surBasla(){ (oy.gidenler||[]).forEach(S.hedefSil); oy.hal = 'git'; oy.git = 0; oy.y0 = yol; oy.di++; oy.gidenler = null; oy.dev = null; oy.gorev = null; nisan.var = false; hudYaz();
  oy.sn = oy.di ? [9, 15.5].slice(0, 1+oy.di%2).map(function(d, i){ var s = 1.1+(oy.b+i)%3*.12, x = (i ? 1 : -1)*(.35+rnd()*.35), wz = -yol-d-S.tank.olcu.L*.5; return {x:x, z:wz, s:s, m:S.sandikKoy(x, wz, s)}; }) : []; }
function don(a, h, mx){ var f = h-a; return a+Math.max(-mx, Math.min(mx, f)); }
function adim(dt){ z += dt; geri *= Math.exp(-dt*9); dolu = Math.max(0, dolu-dt); rkT = Math.max(0, rkT-dt); hvT = Math.max(0, hvT-dt); var T = S.tank, O = T.olcu;
  if (oy.gidenler) oy.gidenler.forEach(function(t){ t.git = Math.max(0, t.git-dt*1.3); });
  if (oy.hal === 'git'){ oy.git += dt; var kal = oy.y0+ADIM-yol, hz = Math.min(8.6, .6+oy.git*9, .35+kal*1.9); yol += Math.min(kal, hz*dt); yon += (0-yon)*(1-Math.exp(-dt*3)); kalk += (.08-kalk)*(1-Math.exp(-dt*3)); if (rnd() < dt*7) S.duman((rnd()<.5?-1:1)*O.en*.8, .25, -yol+O.L*.5, 1, .9, 0, 0, .2, 1, .3);
    oy.sn = oy.sn.filter(function(s){ if (-yol-O.L*.52 < s.z+s.s*.5){ S.sandikSil(s.m); S.parcala(s.x, s.s*.5, s.z, s.s*.8, '#D2A566', 14, .9); S.duman(s.x, .5, s.z, 3, 1.1); cal('kir'); kazan(1); yaz(s.x, 2+O.yuk, s.z, '+1', '#F7DF93', true); return false; } return true; });
    if (kal < .04) durakKur(); }
  else if (oy.hal === 'bitti'){ if ((oy.bek -= dt) <= 0){ if (oy.di+1 < oy.D.length) surBasla(); else { bolumSonu(); return; } } }
  if (oy.dev && !oy.dev.dus){ var d = oy.dev; if (d.don) d.aci += dt*.32; else if (d.tip === 'gemi') d.aci = Math.sin(z*.9)*.045; else if (d.asili) d.aci = Math.sin(z*.8)*.06; }
  oy.T.forEach(function(t){ hedefYeri(t, dt); });
  /* yan bakış: yol alırken kamera tankın yanına doğru yavaşça kayar, durakta geri gelir */
  var sh = oy.hal === 'git' && oy.git > .1 && oy.y0+ADIM-yol > 9 ? .22*(oy.di%2 ? 1 : -1) : 0; sal += (sh-sal)*(1-Math.exp(-dt*1.9)); if (oy.hal === 'vur') sal *= Math.exp(-dt*4); if (Math.abs(sal) < .0008) sal = 0;
  T.kule.rotation.y = -yon; T.namlu.rotation.z = kalk; T.kok.position.z = -yol; T.guncelle(yol, geri, z); S.durus(S.kamera, -yol, sal);
  if (oy.hal === 'vur'){
    if (nisan.var){ if (nisan.bas || tekAt || !nisan.n) nisanBul(); var h = hesapla(); yon = don(yon, h.y, 3.6*dt); kalk = don(kalk, h.k, 3*dt); T.kule.rotation.y = -yon; T.namlu.rotation.z = kalk; if ((nisan.bas || tekAt) && dolu <= 0 && Math.abs(h.y-yon) < .02 && Math.abs(h.k-kalk) < .03){ atesEt(); tekAt = false; } }
    if (K.sl.mk && nisan.bas && (mkT -= dt) < 0){ mkT = .15; T.kok.updateMatrixWorld(true); var u = T.mkUcu(A3), n = nisan.n, v = D3.set(n.x-u.x+(rnd()-.5)*1.1, n.y-u.y+(rnd()-.5)*1.1, n.z-u.z).normalize(); if (v.z < -.2){ mer.push({t:'mk', g:S.mermiAl('mk'), x:u.x, y:u.y, z:u.z, vx:v.x*85, vy:v.y*85, vz:v.z*85, r:.1, h:hasar(K.nm)*.09, om:.8}); cal('mk'); } }
    if (K.sl.dr && (drT -= dt) < 0){ T.kok.updateMatrixWorld(true); var q = T.drUcu(A3), L = yakin(q.x, q.y, q.z); if (L.length){ drT = 2.2; var w = D3.set(L[0].x-q.x, L[0].y-q.y, L[0].z-q.z).normalize(); mer.push({t:'dr', g:S.mermiAl('dr'), x:q.x, y:q.y, z:q.z, vx:w.x*60, vy:w.y*60, vz:w.z*60, r:.15, h:hasar(K.nm)*.55, om:1});  } } }
  mermiler(dt); S.adim(dt, oy.dev ? oy.dev.aci : 0); }

function bolumSonu(){ var o = oy.atis ? oy.isabet/oy.atis : 1, y = o >= .8 ? 3 : o >= .55 ? 2 : 1, ek = y*(8+Math.min(oy.b, 40)); kazan(ek); K.yl[oy.b] = Math.max(K.yl[oy.b]||0, y); if (oy.b >= K.bol) K.bol = oy.b+1; sec = Math.min(K.bol, oy.b+1); kaydet(); cal('bitis'); mz.ac = false;
  $('sBas').textContent = 'Bölüm '+oy.b+' tamam!'; $('sYil').innerHTML = ''; for (var i=0;i<3;i++){ var q = C.tuval(128, 128), d = q.getContext('2d'); d.translate(64, 66); yildiz(d, 54, i < y); $('sYil').appendChild(q); }
  $('sTab').innerHTML = '<tr><td>Kırılan tahta</td><td>'+oy.kirik+'</td></tr><tr><td>Tam isabet</td><td>'+oy.tam+'</td></tr><tr><td>Yıldız ödülü</td><td>+'+ek+'</td></tr><tr><td>Bu bölümde altın</td><td>+'+oy.para+'</td></tr>';
  var al = alinabilir(); $('sNot').textContent = al ? 'Garajda alabileceğin yeni parça var: '+al+'!' : 'Rütben: '+rutbe().ad; $('sGaraj').className = al ? 'al' : ''; $('sDevam').textContent = 'Bölüm '+(oy.b+1); goster('sonuc'); ciz(); }
function alinabilir(){ var p = para(); if (K.gv < 6 && p >= C.GOVDE[K.gv+1].p) return C.GOVDE[K.gv+1].ad+' gövde'; var s = SILAH.filter(function(x){ return !K.sl[x.id] && K.gv >= x.gv && p >= x.p; })[0]; if (s) return s.ad; if (K.nm < NM && p >= nmP(K.nm)) return 'güçlü namlu'; if (K.hz < HZ && p >= hzP(K.hz)) return 'hızlı doldurma'; return ''; }
function yildiz(d, r, dolu){ d.beginPath(); for (var i=0;i<10;i++){ var a = -Math.PI/2+i*Math.PI/5, q = i%2 ? r*.45 : r; i ? d.lineTo(Math.cos(a)*q, Math.sin(a)*q) : d.moveTo(Math.cos(a)*q, Math.sin(a)*q); } d.closePath(); d.lineJoin = 'round'; d.fillStyle = dolu ? '#E2B23C' : '#d6d1c4'; d.fill(); d.lineWidth = r*.1; d.strokeStyle = dolu ? '#8a6414' : '#b5af9f'; d.stroke(); }
function altinCiz(d, x, y, r){ d.fillStyle = '#8a6414'; d.beginPath(); d.arc(x, y, r, 0, TAU); d.fill(); d.fillStyle = '#E2B23C'; d.beginPath(); d.arc(x, y, r*.86, 0, TAU); d.fill(); d.save(); d.translate(x, y); d.beginPath(); for (var i=0;i<10;i++){ var a = -Math.PI/2+i*Math.PI/5, q = i%2 ? r*.25 : r*.56; i ? d.lineTo(Math.cos(a)*q, Math.sin(a)*q) : d.moveTo(Math.cos(a)*q, Math.sin(a)*q); } d.closePath(); d.fillStyle = '#FFF0BE'; d.fill(); d.restore(); }

/* ---------- Çizim ---------- */
function ciz(){ if (ekran === 'menu' || !oy){ var T = tankHazir(); if (!oy && SK === '') sahneHazir(temaNo(sec), sec, 60); yol = 0; T.kule.rotation.y = Math.sin(z*.4)*.12; T.namlu.rotation.z = .12+Math.sin(z*.5)*.04; T.guncelle(0, 0, z); S.menuKam(0, z); if (!window.__CIZME) S.ciz(0); return; }
  oy.T.concat(oy.gidenler||[]).forEach(function(t){ S.hedefCiz(t, z); });
  if (oy.hal === 'vur' && nisan.var){ S.nisanCiz(S.tank.ucu(A3), nisan.n); } else S.nisanCiz(null);
  var b = nisan.bas && oy.hal === 'vur'; if (b !== arti._b){ arti._b = b; arti.style.opacity = b ? 1 : 0; } if (b) arti.style.transform = 'translate('+(nisan.x-36)+'px,'+(nisan.y-36)+'px)';
  var e = oy.b === 1 && oy.di === 0 && oy.hal === 'vur' && !oy.atis && oy.T[0]; if (e !== elm._b){ elm._b = e; elm.style.opacity = e ? 1 : 0; } if (e){ var q = S.ekran(oy.T[0].x, oy.T[0].y, oy.T[0].z); elm.style.transform = 'translate('+(q.x-34)+'px,'+(q.y-4+Math.sin(z*3)*8)+'px)'; }
  if (!window.__CIZME) S.ciz(-yol); }
function el(c){ c.translate(45, 14); c.rotate(-.25); c.fillStyle = '#F4D3B0'; c.strokeStyle = '#3A2418'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-7, 2); c.quadraticCurveTo(0, -9, 7, 2); c.lineTo(8, 34); c.quadraticCurveTo(34, 32, 36, 46); c.lineTo(32, 76); c.lineTo(-6, 76); c.quadraticCurveTo(-28, 54, -24, 46); c.quadraticCurveTo(-18, 42, -7, 52); c.closePath(); c.fill(); c.stroke(); }
var arti = C.tuval(144, 144), elm = C.tuval(90, 100); arti.className = elm.className = 'ust'; arti.style.width = arti.style.height = '72px'; el(elm.getContext('2d')); (function(c){ c.scale(2, 2); c.translate(36, 36); [['rgba(24,29,33,.7)',6],['#fff',3]].forEach(function(s){ c.strokeStyle = s[0]; c.lineWidth = s[1]; c.beginPath(); c.arc(0, 0, 22, 0, TAU); [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ c.moveTo(d[0]*13, d[1]*13); c.lineTo(d[0]*32, d[1]*32); }); c.stroke(); }); })(arti.getContext('2d')); document.body.appendChild(arti); document.body.appendChild(elm);

/* ---------- Garaj ---------- */
/* büyüme görülsün: ölçek bütün gövdelerde aynı, yeni gövde alınca tank yavaşça büyür */
var gosS = 1, gz = 0; function gCiz(son){ var q = $('gtank'), w = q.clientWidth, h = q.clientHeight, d = Math.min(1.5, devicePixelRatio||1); if (!w) return; if (q.width !== Math.round(w*d) || son){ q.width = Math.round(w*d); q.height = Math.round(h*d); } var T = tankHazir(); gosS += (1-gosS)*.07; T.kule.rotation.y = Math.sin(z*.35)*.2; T.namlu.rotation.z = .1; T.guncelle(0, 0, z); if (!window.__CIZME) S.garajCiz(q, T, .85+z*.22, 2.4+T.olcu.yuk*.7, 0, gosS); }
function kart(o){ var k = document.createElement('div'); k.className = 'kr'+(o.var ? ' var' : ''); if (o.ciz){ var q = C.tuval(300, 156), d = q.getContext('2d'); d.translate(150, 78); o.ciz(d); k.appendChild(q); } var b = document.createElement('b'); b.textContent = o.ad; k.appendChild(b); if (o.kd){ var kd = document.createElement('div'); kd.className = 'kd'; for (var i=0;i<o.kd[1];i++){ var ii = document.createElement('i'); if (i < o.kd[0]) ii.className = 'd'; kd.appendChild(ii); } k.appendChild(kd); } if (o.y){ var s = document.createElement('span'); s.textContent = o.y; k.appendChild(s); }
  var t = document.createElement('button'); t.dataset.id = o.id; if (o.bitti){ t.textContent = o.bitti; t.disabled = !o.tikla; if (o.tikla) t.onclick = o.tikla; } else if (o.kilit){ t.textContent = o.kilit; t.disabled = true; } else if (para() < o.p){ t.textContent = (o.p-para())+' altın daha'; t.disabled = true; } else { t.className = 'al'; t.textContent = o.p+' altına al'; t.onclick = function(){ if (para() < o.p) return; K.hc += o.p; o.al(); kaydet(); sesAc(); cal('al'); garajYaz(); }; } k.appendChild(t); return k; }
function ornek(ek, gv){ return function(d){ S.resim(d, Object.assign({gv:gv, nm:K.nm, boya:K.sb}, ek)); }; }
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
function garajYaz(){ $('gPara').textContent = para(); var L = $('gliste'); L.innerHTML = ''; function bol(ad){ var h = document.createElement('h3'); h.textContent = ad; L.appendChild(h); var g = document.createElement('div'); g.className = 'gr'; L.appendChild(g); return g; }
  var g = bol('Tankını büyüt'), sg = K.gv < 6 ? K.gv+1 : 6, acilan = SILAH.filter(function(s){ return s.gv === sg; })[0];
  g.appendChild(kart({id:'gv', ad:K.gv < 6 ? C.GOVDE[sg].ad+' gövde' : 'Titan gövde', kd:[K.gv,6], y:K.gv < 6 ? 'Tank ve mermi büyür. '+(acilan ? acilan.ad+' takılabilir olur.' : '') : 'En büyük tank senin!', ciz:ornek({}, sg), p:C.GOVDE[sg].p, bitti:K.gv >= 6 ? 'En büyük!' : '', al:function(){ gosS = C.GOVDE[K.gv].s/C.GOVDE[K.gv+1].s; K.gv++; }}));
  g.appendChild(kart({id:'nm', ad:'Güçlü namlu', kd:[K.nm,NM], y:K.nm === 7 ? 'Sırada çift namlu var!' : 'Tahtalar daha az atışta kırılır.', ciz:RES.nm, p:nmP(K.nm), bitti:K.nm >= NM ? 'En güçlü!' : '', al:function(){ K.nm++; }}));
  g.appendChild(kart({id:'hz', ad:'Hızlı doldurma', kd:[K.hz,HZ], y:'Tank daha sık ateş eder.', ciz:RES.hz, p:hzP(K.hz), bitti:K.hz >= HZ ? 'En hızlı!' : '', al:function(){ K.hz++; }}));
  g = bol('Yeni silahlar'); SILAH.forEach(function(s){ g.appendChild(kart({id:s.id, ad:s.ad, y:s.y, ciz:RES[s.id], p:s.p, var:K.sl[s.id], bitti:K.sl[s.id] ? 'Takılı' : '', kilit:K.gv < s.gv ? 'Önce '+C.GOVDE[s.gv].ad+' gövde' : '', al:function(){ K.sl[s.id] = 1; }})); });
  g = bol('Boya'); Object.keys(C.BOYA).forEach(function(b){ var B = C.BOYA[b]; g.appendChild(kart({id:'b_'+b, ad:B.ad, ciz:ornek({boya:b}, K.gv), p:B.p, var:K.sb === b, bitti:K.by[b] ? (K.sb === b ? 'Seçili' : 'Seç') : '', tikla:K.by[b] && K.sb !== b ? function(){ K.sb = b; kaydet(); garajYaz(); } : null, al:function(){ K.by[b] = 1; K.sb = b; }})); }); }

/* ---------- Ekranlar ---------- */
function goster(e){ var es = ekran; ekran = e; ['menu','garaj','sonuc','durdu','ayarlar'].forEach(function(i){ $(i).classList.toggle('acik', i === e); }); var o = e === 'oyun'; $('hud').style.display = o ? 'flex' : 'none'; $('tus').style.display = o ? 'flex' : 'none'; if (!o){ nisan.bas = false; arti.style.opacity = 0; arti._b = false; elm.style.opacity = 0; elm._b = null; YZ.forEach(function(q){ q.om = 0; q.e.style.opacity = 0; }); tekAt = false; $('mesaj').style.opacity = 0; }
  cv.style.visibility = e === 'garaj' ? 'hidden' : ''; if (es === 'garaj' && e !== es){ S.geriDon(); if (oy && S.tank) ciz(); } if (e === 'menu'){ menuYaz(); mz.ac = false; } if (e === 'garaj'){ garajYaz(); $('garaj').scrollTop = 0; gCiz(1); mz.ac = false; } if (e === 'ayarlar') ayarYaz(); if (o){ $('bRk').style.display = K.sl.rk ? 'block' : 'none'; $('bHv').style.display = K.sl.hv ? 'block' : 'none'; hudYaz(); } }
function menuYaz(){ sec = Math.max(1, Math.min(K.bol, sec)); var r = rutbe(); $('rutbe').textContent = 'Rütben: '+r.ad+(r.sonra ? ' · '+(r.sonra[0]-K.th)+' tahta sonra '+r.sonra[1] : ''); $('mPara').textContent = para(); var y = K.yl[sec]||0; $('mBol').innerHTML = 'Bölüm '+sec+'<br><small style="font-size:17px;color:#6b5a2a">'+(y ? '★★★'.slice(0, y)+'☆☆☆'.slice(0, 3-y) : 'Yeni')+'</small>'; $('bg').disabled = sec <= 1; $('bi').disabled = sec >= K.bol; $('garaja').className = alinabilir() ? 'al' : ''; }
function hudYaz(){ if (!oy) return; $('hPara').textContent = para(); $('hBol').textContent = 'Bölüm '+oy.b; var h = oy.D.map(function(x, i){ return '<i class="'+(i === oy.D.length-1 ? 'son ' : '')+(i < oy.di || (i === oy.di && oy.hal === 'bitti') ? 'ok' : i === oy.di ? 'su' : '')+'"></i>'; }).join(' '); if ($('durak')._h !== h){ $('durak')._h = h; $('durak').innerHTML = h; } $('bRk').lastChild.style.height = rkT/9*100+'%'; $('bHv').lastChild.style.height = hvT/12*100+'%'; }
var msT = 0; function mesaj(m, s){ $('mesaj').firstChild.textContent = m; $('mesaj').style.opacity = 1; msT = s ? s/1000 : 1e9; }
function ayarYaz(){ $('aSes').textContent = 'Ses: '+['Kapalı','Kısık','Orta'][ayar.ses]; $('aMuz').textContent = 'Müzik: '+(ayar.muzik ? 'Açık' : 'Kapalı'); $('kNot').textContent = ''; $('kod').value = ''; }
$('basla').onclick = function(){ sesAc(); basla(sec); }; $('garaja').onclick = function(){ sesAc(); gDon = 'menu'; goster('garaj'); }; $('ayara').onclick = function(){ goster('ayarlar'); };
$('bg').onclick = function(){ sec--; menuYaz(); }; $('bi').onclick = function(){ sec++; menuYaz(); };
var gDon = 'menu'; $('gGeri').onclick = function(){ if (gDon === 'durdu'){ goster('durdu'); } else { oyTemiz(); oy = null; goster('menu'); } }; $('gOyna').onclick = function(){ sesAc(); if (gDon === 'durdu') surDevam(); else basla(sec); };
$('sDevam').onclick = function(){ sesAc(); basla(sec); }; $('sGaraj').onclick = function(){ gDon = 'menu'; goster('garaj'); }; $('sMenu').onclick = function(){ oyTemiz(); oy = null; goster('menu'); };
function surDevam(){ var e = TKA; tankHazir(); goster('oyun'); if (e !== TKA && oy.hal === 'vur') yenidenKur(); if (AC){ mz.ac = true; } if (oy.gorev) mesaj(oy.gorev.tur === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : 'Küçük sayıdan büyüğe vur!', 0); }
$('dur').onclick = function(){ kaydet(); mz.ac = false; goster('durdu'); }; $('devam').onclick = function(){ sesAc(); surDevam(); }; $('dGaraj').onclick = function(){ gDon = 'durdu'; goster('garaj'); };
$('aSes').onclick = function(){ ayar.ses = (ayar.ses+1)%3; ayarKaydet(); sesAc(); sesUygula(); ayarYaz(); cal('tam'); }; $('aMuz').onclick = function(){ ayar.muzik = !ayar.muzik; ayarKaydet(); sesUygula(); ayarYaz(); }; $('aGeri').onclick = function(){ goster('menu'); };
$('kGoster').onclick = function(){ $('kod').value = 'TK1-'+btoa(JSON.stringify(K)); $('kod').select(); var y = 'Kodun tamamını kopyala.'; $('kNot').textContent = y; try { navigator.clipboard.writeText($('kod').value).then(function(){ $('kNot').textContent = 'Kod kopyalandı.'; }, function(){}); } catch(e){} };
$('kYukle').onclick = function(){ try { var m = $('kod').value.replace(/\s/g, ''); if (m.indexOf('TK1-') !== 0) throw 0; var j = JSON.parse(atob(m.slice(4))); if (!j || j.v !== 1) throw 0; K = birles(K, j); kaydet(); sec = K.bol; $('kNot').textContent = 'Kayıt yüklendi.'; } catch(e){ $('kNot').textContent = 'Kod eksik ya da yanlış. Kodun tamamını yapıştır.'; } };
[['bRk',roketAt],['bHv',havanAt]].forEach(function(a){ $(a[0]).addEventListener('pointerdown', function(e){ e.preventDefault(); e.stopPropagation(); sesAc(); a[1](); }); });
(function(){ var a = $('bRk').querySelector('canvas').getContext('2d'); a.translate(48, 40); a.scale(.5, .5); RES.rk(a); a = $('bHv').querySelector('canvas').getContext('2d'); a.translate(44, 42); a.scale(.55, .55); RES.hv(a); document.querySelectorAll('[data-altin]').forEach(function(q){ altinCiz(q.getContext('2d'), q.width/2, q.height/2, q.width/2-1); }); })();

/* Dokunma: tek parmak nişan alır. Dokununca en az bir mermi çıkar, basılı tutunca ateş sürer. */
var pid = null; function yer(e){ nisan.x = e.clientX; nisan.y = e.clientY; }
cv.addEventListener('pointerdown', function(e){ if (ekran !== 'oyun') return; e.preventDefault(); sesAc(); pid = e.pointerId; try { cv.setPointerCapture(pid); } catch(x){} yer(e); if (oy.hal !== 'vur') return; nisan.bas = true; nisan.var = true; tekAt = true; });
cv.addEventListener('pointermove', function(e){ if (ekran !== 'oyun' || e.pointerId !== pid) return; yer(e); if (e.buttons && oy.hal === 'vur' && !nisan.bas){ nisan.bas = nisan.var = true; } });
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){ cv.addEventListener(n, function(e){ if (e.pointerId === pid){ nisan.bas = false; pid = null; } }); });
document.addEventListener('gesturestart', function(e){ e.preventDefault(); }); document.addEventListener('contextmenu', function(e){ e.preventDefault(); });
document.addEventListener('visibilitychange', function(){ if (document.hidden){ kaydet(); if (AC) AC.suspend(); if (ekran === 'oyun') $('dur').onclick(); } else if (AC) AC.resume(); }); addEventListener('pagehide', kaydet);
/* Yön ya da tank değişince: süren durak yeni ölçüye göre yeniden kurulur (kazanılan altın durur) */
function yenidenKur(){ merTemiz(); S.temizle(); durakKur(); }
addEventListener('resize', function(){ olcu(); if (oy && oy.hal === 'vur') yenidenKur(); });
window.CIKIS_GIZLE = function(){ return ekran === 'oyun' || ekran === 'garaj'; };

var son = 0; function kare(t){ requestAnimationFrame(kare); if (window.__DUR) return; var dt = Math.min(.05, (t-son)/1000||0); son = t; tik(dt); }
function tik(dt){ if (ekran === 'oyun'){ var n = Math.max(1, Math.ceil(dt/.017)); for (var i=0;i<n && ekran === 'oyun';i++) adim(dt/n); hudYaz(); if ((msT -= dt) < 0) $('mesaj').style.opacity = 0; yazAdim(dt); ciz(); S.olc(dt); muzikSur(); } else if (ekran === 'garaj'){ z += dt; gCiz(); } else if (ekran === 'menu'){ z += dt; ciz(); } }
window.TANK = {tik:tik, durum:function(){ return {ekran:ekran, oy:oy, K:K, VW:VW, VH:VH, nisan:nisan, yol:yol}; }, yer:function(t){ return S.ekran(t.x, t.y, t.z); }, istenen:istenen, basla:basla, alan:alan, birles:birles, para:para, S:S, yukle:function(k){ K = birles(bos(), k); tankHazir(); }};
sec = K.bol; olcu(); goster('menu'); tankHazir(); sahneHazir(temaNo(sec), sec, 60);
S.hazirla(function(){ tik(0); $('hazir').remove(); requestAnimationFrame(kare); }); if (window.DY && DY.molaGoster) DY.molaGoster();
