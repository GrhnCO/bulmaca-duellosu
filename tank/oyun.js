/* Tank Ustası: oyun. Dokunduğun yere namlu döner ve ateş eder; basılı tutunca ateş sürer.
   Ceza yok: mermi bitmez, süre yok. İsabet yalnız yıldız sayısını değiştirir. */
(function(){
'use strict';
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
/* Önce diskteki kayıtla birleşir: 3 boyutlu oyun ayrı sekmede açıksa biri ötekinin kazancını ezmesin */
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

/* ---------- Ekran ve ölçü ---------- */
var cv = $('sahne'), c = cv.getContext('2d'), VW = 960, VH = 720, OL = 1, ZY = 576, S = null, SK = '';
function olcu(){ var w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio||1); cv.width = Math.round(w*d); cv.height = Math.round(h*d); OL = Math.min(h/720, w/900); VW = w/OL; VH = h/OL; ZY = Math.round(VH > 900 ? VH*.7 : VH*.80); OLD = OL*d; SK = ''; if (typeof ekran !== 'undefined' && ekran === 'garaj') gCiz(1); }
var OLD = 1;
function sahneHazir(tn){ var k = tn+'|'+Math.round(VW)+'|'+Math.round(VH); if (SK === k) return; SK = k; S = C.sahne(tn, Math.ceil(Math.max(1300, VW)), Math.ceil(VH), ZY); }

/* ---------- Oyun durumu ---------- */
var ekran = 'menu', oy = null, z = 0, kay = 0, yol = 0, sec = 1;
var gosGv = K.gv; /* garajda büyüme animasyonu */
var nisan = {bas:false, x:0, y:0, var:false}, aci = -.12, geri = 0, dolu = 0, tekAt = false, mkT = 0, drT = 0, rkT = 0, hvT = 0;
var mer = [], par = [], duman = [], yazi = [];
function tankX(){ return Math.min(196, VW*.205); }
function alan(){ var gv = K.gv, X0 = tankX()+C.mil(gv).x+C.namluBoy(gv, K.nm)+78; return {x0:Math.max(X0, VW*.47), x1:VW-58, y0:ZY-Math.min(400, ZY-150), y1:ZY-92}; }
function temaNo(b){ return Math.floor((b-1)/3)%C.TEMA.length; }
function can(b){ return 1+.17*Math.min(b-1, 60); }
var DEVS = ['kale','cark','gemi','ucak','robot'];

/* Bölümün durak listesi: aynı bölüm hep aynı durakları verir */
function duraklar(b){ var r = C.rng(b*991+17), tipler = ['dik'];
  if (b >= 1) tipler.push('ray'); if (b >= 2) tipler.push('ip','cik'); if (b >= 3) tipler.push('renk'); if (b >= 4) tipler.push('zirh'); if (b >= 5) tipler.push('sira'); if (b >= 7) tipler.push('altin');
  var D = [], son = '', n = b < 3 ? 3 : b < 10 ? 4 : 5; for (var i=0;i<n;i++){ var t; do t = i === 0 && b < 3 ? 'dik' : tipler[Math.floor(r()*tipler.length)]; while (t === son && tipler.length > 1 && !(i === 0 && b < 3)); son = t; D.push(t); } return D; }
var AD = {kirmizi:'KIRMIZI', mavi:'MAVİ', sari:'SARI', yesil:'YEŞİL'};

function yerler(n, r, R, dik){ var A = alan(), L = [], den = 0; while (L.length < n && den < 900){ den++; var p = {x:A.x0+R()*(A.x1-A.x0), y:A.y0+R()*(A.y1-A.y0)}; var bos = r*2+16-(den>400?14:0); if (L.every(function(q){ return Math.hypot(q.x-p.x, q.y-p.y) > bos && (!dik || Math.abs(q.x-p.x) > r*.7); })) L.push(p); } return L; }

function durakKur(){
  var b = oy.b, tip = oy.D[oy.di], R = C.rng(b*131+oy.di*37+3), A = alan(), h = can(b), T = [], r = Math.max(33, 45-b*.4), sekil = ['yuvarlak','kare','kalkan'];
  oy.gorev = null; oy.tip = tip;
  function ekle(o){ o = Object.assign({r:r, hp:h, renk:'kirmizi', sekil:sekil[Math.floor(R()*3)], tip:'dik', faz:R()*TAU, sal:0, gel:-T.length*.12, no:'', hiz:1, x:0, y:0}, o); o.bx = o.x; o.by = o.y; o.mhp = o.hp; T.push(o); return o; }
  if (tip === 'dev'){ devKur(h, R); return; }
  var n = Math.min(6, 4+Math.floor(b/4)); if (tip === 'ray'){ n = Math.min(5, 3+Math.floor(b/5)); for (var i=0;i<n;i++) ekle({tip:'ray', y:A.y0+20+(A.y1-A.y0-30)*(i/(n-1)), x:(A.x0+A.x1)/2, g:(A.x1-A.x0)/2, hiz:(.5+R()*.25+Math.min(.5, b*.02))*(i%2?1:-1)}); }
  else if (tip === 'ip'){ n = Math.min(4, 3+Math.floor(b/8)); for (i=0;i<n;i++) ekle({tip:'ip', x:A.x0+(A.x1-A.x0)*((i+.5)/n), y:A.y0-14, ip:110+R()*Math.max(40, ZY-A.y0-250), hiz:1.1+R()*.3}); }
  else if (tip === 'cik'){ n = Math.min(5, 3+Math.floor(b/5)); for (i=0;i<n;i++) ekle({tip:'cik', x:A.x0+(A.x1-A.x0)*(n<2?.5:i/(n-1)), y:ZY-60, yuk:90+R()*150, hiz:.75+R()*.35, r:Math.min(r, (A.x1-A.x0)/(n-1)/2-3)}); }
  else if (tip === 'renk'){ var rk = ['kirmizi','mavi','sari','yesil'], hed = rk[Math.floor(R()*4)], bas = rk.filter(function(x){ return x !== hed; })[Math.floor(R()*3)]; yerler(7, r, R).forEach(function(p, i){ ekle({x:p.x, y:p.y, tip:'dik', renk:i<4?hed:bas}); }); oy.gorev = {tur:'renk', renk:hed}; }
  else if (tip === 'sira'){ var s = []; while (s.length < 4){ var q = 1+Math.floor(R()*Math.min(99, 12+b*3)); if (s.indexOf(q) < 0) s.push(q); } yerler(4, r+6, R).forEach(function(p, i){ ekle({x:p.x, y:p.y, r:r+6, renk:'mavi', no:s[i]}); }); oy.gorev = {tur:'sira'}; }
  else { yerler(n, r, R, true).forEach(function(p, i){ var zr = tip === 'zirh' && i%2 === 0; ekle({x:p.x, y:p.y, zirh:zr, hp:zr?h*2.4:h}); }); if (tip === 'altin') ekle({tip:'ray', x:(A.x0+A.x1)/2, y:A.y0, g:(A.x1-A.x0)/2, hiz:1.15, renk:'altin', altin:true, r:r*.85, hp:h}); }
  oy.T = T; oy.hal = 'vur';
  mesaj(tip === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : tip === 'sira' ? 'Küçük sayıdan büyüğe vur!' : tip === 'zirh' ? 'Demir kenarlılar daha sağlam!' : tip === 'altin' ? 'Altın tahtayı yakala!' : tip === 'ip' ? 'Sallanan tahtalar!' : tip === 'ray' ? 'Kayan tahtalar! Önüne nişan al.' : tip === 'cik' ? 'Çıkınca vur!' : b === 1 && oy.di === 0 ? 'Tahtaya dokun, tank ateş etsin!' : 'Hedefleri vur!', tip === 'renk' || tip === 'sira' ? 0 : 2600);
}
function devKur(h, R){ var tip = DEVS[(oy.b-1)%DEVS.length], Q = C.DEV[tip], A = alan(), o = Math.min(1, (A.x1-A.x0+76)/380, (ZY-120)/400); oy.dev = {tip:tip, o:o, x:(A.x0+A.x1)/2-190*o, y:Q.asili ? ZY-80-380*o : ZY-(Q.don?344:400)*o+2, ust:ZY-(Q.don?344:400)*o, asili:Q.asili, don:Q.don, aci:0, dus:0, gor:0};
  oy.T = Q.P.map(function(p, i){ var son = i === Q.P.length-1; return {tip:'dev', son:son, kilit:son, px:p[0], py:p[1], r:p[2]*o, hp:son?h*3.2:h*1.5, mhp:son?h*3.2:h*1.5, renk:son?'sari':'kirmizi', sekil:'yuvarlak', sal:0, gel:-.6, no:'', zirh:!son && oy.b > 5 && i%2 === 0, x:0, y:0}; });
  oy.hal = 'vur'; mesaj(Q.ad+'! Önce kırmızı hedefler.', 3000); }

function hedefYeri(t, dt){ var d = oy.dev;
  t.gel = Math.min(1, t.gel+dt*2.2); t.sal *= Math.exp(-dt*5);
  if (t.tip === 'dev'){ var x = (t.px-190)*d.o, y = (t.py-(d.don?172:200))*d.o, s = Math.sin(d.aci), k = Math.cos(d.aci); t.x = d.x+190*d.o+x*k-y*s; t.y = d.y+(d.don?172:200)*d.o+x*s+y*k; t.vur = !t.kilit; return; }
  var u = z*t.hiz+t.faz; t.vur = t.gel > .6;
  if (t.tip === 'ray'){ t.x = t.bx+Math.sin(u)*t.g; t.y = t.by; }
  else if (t.tip === 'ip'){ t.a = Math.sin(u)*.42; t.x = t.bx+Math.sin(t.a)*t.ip; t.y = t.by+Math.cos(t.a)*t.ip; }
  else if (t.tip === 'cik'){ var p = Math.max(0, Math.min(1, .5+Math.sin(u)*1.15)); p = p*p*(3-2*p); t.c = p; t.y = t.by+20-p*(t.yuk+20); t.x = t.bx; t.vur = p > .35; }
  else { t.x = t.bx; t.y = t.by+(1-Math.max(0, t.gel))*26; } }
/* Şu an vurulması istenen tahtalar (roket, dron ve makineli de buna uyar) */
function istenen(t){ if (!t.vur || t.hp <= 0) return false; var g = oy.gorev; if (!g) return true; if (g.tur === 'renk') return t.renk === g.renk; return t.no === Math.min.apply(null, oy.T.map(function(q){ return q.no; })); }

/* ---------- Vurma ---------- */
function vur(t, h, tam, anaMi){
  if (t.kilit){ cal('celik'); t.sal = .5; if (anaMi) mesaj('Önce kırmızı hedefler!', 1300); return false; }
  if (!istenen(t)){ t.sal = 1; if (anaMi){ cal('yanlis'); if (oy.gorev) mesaj(oy.gorev.tur === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : 'Önce daha küçük sayı var.', 0); } return false; }
  t.hp -= h*(tam ? 1.5 : 1); t.sal = 1; oy.hasar += h;
  if (tam && anaMi){ oy.tam++; K.tm++; yaz(t.x, t.y-t.r-8, 'Tam isabet!', '#fff'); cal('tam'); kazan(1); }
  if (t.hp <= .001){ kir(t); return true; }
  cal('tik'); kiymik(t.x, t.y, 4); return true; }
function kazan(n){ oy.para += n; K.kz += n; }
function kir(t){ t.hp = 0; oy.T.splice(oy.T.indexOf(t), 1); K.th++; oy.kirik++; cal('kir'); var b = oy.b, n = Math.round((t.altin ? 16 : t.son ? 14 : t.zirh ? 6 : 3)*(1+Math.min(b-1, 40)*.075)); kazan(n); yaz(t.x, t.y, '+'+n, '#F7DF93', true);
  var im = C.tahta(t.sekil, t.r, t.renk, 3, t.no, t.zirh); if (!t.son) parcala(im, t.x-im.olcu/2, t.y-im.olcu/2, im.olcu, im.olcu, 3, 3, 1); toz(t.x, t.y, 5, t.r*.6);
  if (t.tip === 'dev'){ if (t.son) devYik(); else if (oy.T.length === 1){ var s = oy.T[0]; s.kilit = false; cal('celik'); var kp = C.kapak(s.r); parcala(kp, s.x-kp.olcu/2, s.y-kp.olcu/2, kp.olcu, kp.olcu, 2, 2, 1); mesaj('Kapak düştü! Ortayı vur!', 2600); } }
  else if (!oy.T.some(function(q){ return !oy.gorev || oy.gorev.tur !== 'renk' || q.renk === oy.gorev.renk; })) durakBitti(); }
function devYik(){ var d = oy.dev, im = C.devResim(d.tip); d.dus = 1; cal('buyuk'); parcala(im, d.x, d.y, 380*d.o, 400*d.o, 3, 3, .16, .5, 1.3, 70); for (var i=0;i<7;i++) toz(d.x+rnd()*380*d.o, d.y+rnd()*400*d.o, 2, 46); durakBitti(); mesaj(C.DEV[d.tip].ad+' yıkıldı!', 2600); }
function durakBitti(){ oy.T.forEach(function(q){ q.git = 1; }); oy.gidenler = oy.T; oy.T = []; oy.hal = 'bitti'; oy.bek = oy.tip === 'dev' ? 2.6 : 1; tekAt = false; if (oy.tip !== 'dev') mesaj(['Durak temiz!','Harika atış!','Hepsi kırıldı!','İleri!'][oy.di%4], 1200); kaydet(); }

/* don: dönme hızı, yc: düşme hızı. Dev tahta ağır çekimde dağılıp solar: tahta çizgileri hızlı geçerse titreşim gibi görünür (ışık güvenliği). */
function parcala(im, x, y, w, h, nx, ny, g, don, om, yc){ var sw = im.width/nx, sh = im.height/ny; for (var i=0;i<nx;i++) for (var j=0;j<ny;j++) par.push({im:im, sx:i*sw, sy:j*sh, sw:sw, sh:sh, w:w/nx, h:h/ny, x:x+(i+.5)*w/nx, y:y+(j+.5)*h/ny, vx:(40+rnd()*150)*g, vy:(-60-rnd()*220)*g, a:0, va:(rnd()-.5)*(don||4), om:om||1.1+rnd()*.3, yc:yc||640}); if (par.length > 130) par.splice(0, par.length-130); }
function kiymik(x, y, n){ for (var i=0;i<n;i++) par.push({r:i%2?'#C29158':'#7A4F26', w:4+rnd()*4, h:10+rnd()*9, x:x, y:y, vx:rnd()*150-40, vy:-60-rnd()*170, a:rnd()*3, va:rnd()*10-5, om:.9}); }
function toz(x, y, n, r, renk, vx){ for (var i=0;i<n;i++) duman.push({x:x+(rnd()-.5)*r, y:y+(rnd()-.5)*r, r:r*(.35+rnd()*.3), vx:(vx||0)*(.5+rnd()*.5)+(rnd()-.5)*24, vy:-10-rnd()*22, om:1, t:.9+rnd()*.5, renk:renk||'150,132,108'}); if (duman.length > 60) duman.splice(0, duman.length-60); }
function yaz(x, y, m, r, b){ yazi.push({x:x, y:y, m:m, r:r, b:b, om:1.1}); }

/* ---------- Ateş ---------- */
function uc(){ var m = C.mil(K.gv), b = C.namluBoy(K.gv, K.nm); return {x:tankX()+m.x+Math.cos(aci)*b, y:ZY+6+m.y+Math.sin(aci)*b, mx:tankX()+m.x, my:ZY+6+m.y}; }
function dokunulan(){ var en = null, d = 1e9; oy.T.forEach(function(t){ var q = Math.hypot(t.x-nisan.x, t.y-nisan.y); if (q < t.r+16 && q < d){ d = q; en = t; } }); return en; }
function atesEt(){ var u = uc(), h = 1150, r = 6+K.gv*1.5; mer.push({t:'top', x:u.x, y:u.y, vx:Math.cos(aci)*h, vy:Math.sin(aci)*h, a:aci, r:r, h:hasar(K.nm)*(K.sl.ry?1.3:1), del:!!K.sl.ry, v:[], hed:dokunulan()}); oy.atis++; geri = 13; dolu = bekle(K.hz); toz(u.x+Math.cos(aci)*12, u.y+Math.sin(aci)*12, 3, 13+K.gv*2, '205,205,200', Math.cos(aci)*70); cal('top'); }
function yakin(x, y){ var L = oy.T.filter(istenen); L.sort(function(a, b){ return Math.hypot(a.x-x, a.y-y)-Math.hypot(b.x-x, b.y-y); }); return L; }
function roketAt(){ if (!K.sl.rk || rkT > 0 || !oy || oy.hal !== 'vur') return; var L = yakin(nisan.x||VW, nisan.y||0); if (!L.length) return; rkT = 9; cal('roket'); var G = C.GOVDE[K.gv]; for (var i=0;i<4;i++) mer.push({t:'rk', bek:i*.14, x:tankX()-G.tw*.35*G.s, y:ZY-(66+G.hh+G.th)*G.s, vx:260, vy:-430-i*30, he:L[i%L.length], h:hasar(K.nm)*1.2, r:9, om:4}); }
function havanAt(){ if (!K.sl.hv || hvT > 0 || !oy || oy.hal !== 'vur') return; var L = oy.T.filter(istenen); if (!L.length) return; var en = null, p = -1; L.forEach(function(a){ var s = L.filter(function(b){ return Math.hypot(a.x-b.x, a.y-b.y) < 150; }).length; if (s > p){ p = s; en = a; } }); hvT = 12; cal('havan'); var G = C.GOVDE[K.gv], x = tankX()-G.L*.2*G.s, y = ZY-(80+G.hh)*G.s; toz(x, y-20, 3, 18, '205,205,200'); mer.push({t:'hv', x:x, y:y, x0:x, y0:y, x1:en.x, y1:en.y, he:en, p:0, h:hasar(K.nm)*2, r:12}); }
function carp(m, x0, y0){ /* bu karede geçilen yol üstündeki ilk tahta */ var en = null, ek = 2, dx = m.x-x0, dy = m.y-y0, L2 = dx*dx+dy*dy||1; oy.T.forEach(function(t){ if (t.gel < .3 || (t.tip === 'cik' && t.c < .3) || (m.v && m.v.indexOf(t) >= 0)) return; /* dokunulan tahtanın önünde vurulmayacak bir tahta duruyorsa mermi onun önünden geçer, yoksa durak bitmezdi */ if (!istenen(t) && (m.t !== 'top' || (m.hed && m.hed !== t && m.hed.hp > 0))) return; var k = Math.max(0, Math.min(1, ((t.x-x0)*dx+(t.y-y0)*dy)/L2)), d = Math.hypot(x0+dx*k-t.x, y0+dy*k-t.y); if (d < t.r+m.r*.6 && k < ek){ ek = k; en = t; m.dx = Math.abs((t.x-m.x)*Math.sin(m.a||0)-(t.y-m.y)*Math.cos(m.a||0)); } }); return en; }
function mermiler(dt){ for (var i=mer.length-1;i>=0;i--){ var m = mer[i], x0 = m.x, y0 = m.y, bit = false;
  if (m.t === 'top' || m.t === 'mk' || m.t === 'dr'){ m.x += m.vx*dt; m.y += m.vy*dt; var t = oy.hal === 'vur' && carp(m, x0, y0);
    if (t){ if (m.t === 'top'){ var tam = m.dx < t.r*.2; if (vur(t, m.h, tam, true) && !m.say){ m.say = 1; oy.isabet++; } if (m.del) m.v.push(t); else bit = true; } else { vur(t, m.h, false, false); bit = true; } }
    if (m.y > ZY+12){ bit = true; toz(m.x, ZY+8, 2, 16); } if (m.x > VW+60 || m.y < -60) bit = true; }
  else if (m.t === 'rk'){ if ((m.bek -= dt) > 0) continue; m.om -= dt; if (!m.he || m.he.hp <= 0) m.he = yakin(m.x, m.y)[0]; if (m.he){ var a = Math.atan2(m.he.y-m.y, m.he.x-m.x), k = 1-Math.exp(-dt*(4.5-m.om)*1.6); m.vx += (Math.cos(a)*620-m.vx)*k; m.vy += (Math.sin(a)*620-m.vy)*k; } m.x += m.vx*dt; m.y += m.vy*dt; if ((m.is = (m.is||0)-dt) < 0){ m.is = .05; toz(m.x, m.y, 1, 10, '190,190,186'); }
    if (m.he && Math.hypot(m.he.x-m.x, m.he.y-m.y) < m.he.r+12){ toz(m.x, m.y, 4, 26); vur(m.he, m.h, false, false); bit = true; } if (m.om < 0 || oy.hal !== 'vur') bit = true; }
  else { m.p += dt/1.15; if (m.he && m.he.hp > 0){ m.x1 = m.he.x; m.y1 = m.he.y; } m.x = m.x0+(m.x1-m.x0)*m.p; m.y = m.y0+(m.y1-m.y0)*m.p-Math.sin(m.p*Math.PI)*Math.min(300, ZY*.42); if (m.p >= 1){ bit = true; toz(m.x, m.y, 9, 70); cal('buyuk'); oy.T.slice().forEach(function(t){ if (oy.hal === 'vur' && istenen(t) && Math.hypot(t.x-m.x, t.y-m.y) < 150) vur(t, m.h, false, false); }); } }
  if (bit) mer.splice(i, 1); } }

/* ---------- Adım ---------- */
function basla(b){ oy = {b:b, D:duraklar(b).concat('dev'), di:-1, T:[], hal:'git', bek:0, git:0, para:0, atis:0, isabet:0, tam:0, kirik:0, hasar:0, sn:[]}; mer = []; par = []; duman = []; yazi = []; rkT = hvT = 0; aci = -.12; nisan.bas = false; nisan.var = false; tekAt = false; sahneHazir(temaNo(b)); goster('oyun'); muzikAc(b); surBasla(); mesaj('Bölüm '+b+' · '+C.TEMA[temaNo(b)].ad, 2200); }
function surBasla(){ oy.hal = 'git'; oy.git = 0; oy.di++; oy.gidenler = null; oy.dev = null; oy.gorev = null; nisan.var = false; hudYaz();
  oy.sn = oy.di ? [VW*.72, VW*.98].slice(0, 1+oy.di%2).map(function(x){ return {x:x+rnd()*40, s:44+oy.b%3*4}; }) : []; }
function adim(dt){ z += dt; geri *= Math.exp(-dt*11); dolu = Math.max(0, dolu-dt); rkT = Math.max(0, rkT-dt); hvT = Math.max(0, hvT-dt);
  var i, p; for (i=par.length-1;i>=0;i--){ p = par[i]; p.vy += (p.yc||640)*dt; p.x += p.vx*dt; p.y += p.vy*dt; p.a += p.va*dt; p.om -= dt; if (p.y > ZY+14 && p.vy > 0){ p.y = ZY+14; p.vy *= -.25; p.vx *= .5; p.va *= .4; } if (p.om <= 0) par.splice(i, 1); }
  for (i=duman.length-1;i>=0;i--){ p = duman[i]; p.x += p.vx*dt; p.y += p.vy*dt; p.vx *= Math.exp(-dt*2); p.r += dt*16; p.om -= dt/p.t; if (p.om <= 0) duman.splice(i, 1); }
  for (i=yazi.length-1;i>=0;i--){ p = yazi[i]; p.y -= 42*dt; if ((p.om -= dt) <= 0) yazi.splice(i, 1); }
  if (oy.gidenler) oy.gidenler.forEach(function(t){ t.git = Math.max(0, t.git-dt*2); });
  if (oy.hal === 'git'){ var hz = 250*Math.min(1, oy.git*2.2, Math.max(.12, (2.3-oy.git)*2)); oy.git += dt; kay += hz*dt; yol += hz*dt; par.concat(duman).forEach(function(q){ q.x -= hz*dt; }); aci += (-.12-aci)*(1-Math.exp(-dt*3)); if (rnd() < dt*7) toz(tankX()-C.GOVDE[K.gv].L*.5*C.GOVDE[K.gv].s, ZY, 1, 20);
    var on = tankX()+C.GOVDE[K.gv].L*.53*C.GOVDE[K.gv].s; oy.sn = oy.sn.filter(function(s){ s.x -= hz*dt; if (s.x-s.s/2 < on){ var im = C.sandik(s.s); parcala(im, s.x-s.s/2, ZY+4-s.s, s.s, s.s, 3, 3, .8); toz(s.x, ZY-14, 3, 24); cal('kir'); kazan(1); yaz(s.x, ZY-s.s, '+1', '#F7DF93', true); return false; } return true; });
    if (oy.git >= 2.3 && !oy.sn.length) durakKur(); else if (oy.git >= 2.3) oy.git = 2; }
  else if (oy.hal === 'bitti'){ if ((oy.bek -= dt) <= 0){ if (oy.di+1 < oy.D.length) surBasla(); else bolumSonu(); } }
  if (oy.dev && !oy.dev.dus){ var d = oy.dev; d.gor = Math.min(1, d.gor+dt*1.4); if (d.don) d.aci += dt*.32; else if (d.tip === 'gemi') d.aci = Math.sin(z*.9)*.045; else if (d.asili){ d.aci = Math.sin(z*.8)*.06; } }
  oy.T.forEach(function(t){ hedefYeri(t, dt); });
  if (oy.hal === 'vur'){ var u = uc();
    if (nisan.var){ var ha = Math.atan2(nisan.y-u.my, nisan.x-u.mx); if (nisan.x < u.mx) ha = nisan.y < u.my ? -1.35 : .2; ha = Math.max(-1.35, Math.min(.3, ha)); var f = ha-aci, mx = 5.2*dt; aci += Math.max(-mx, Math.min(mx, f)); if ((nisan.bas || tekAt) && dolu <= 0 && Math.abs(ha-aci) < .02){ atesEt(); tekAt = false; } }
    if (K.sl.mk && nisan.bas && (mkT -= dt) < 0){ mkT = .15; var G = C.GOVDE[K.gv], mx0 = tankX()+34*G.s, my0 = ZY-(58+G.hh+G.th)*G.s, ma = Math.atan2(nisan.y-my0, nisan.x-mx0)+(rnd()-.5)*.07; mer.push({t:'mk', x:mx0, y:my0, vx:Math.cos(ma)*1250, vy:Math.sin(ma)*1250, a:ma, r:3, h:hasar(K.nm)*.09}); cal('mk'); }
    if (K.sl.dr && (drT -= dt) < 0){ var Q = C.dronYeri(K.gv, z), dx = tankX()+Q.x, dy = ZY+Q.y, L = yakin(dx, dy); if (L.length){ drT = 2.2; var da = Math.atan2(L[0].y-dy, L[0].x-dx); mer.push({t:'dr', x:dx+10, y:dy+6, vx:Math.cos(da)*900, vy:Math.sin(da)*900, a:da, r:4, h:hasar(K.nm)*.55});  } } }
  mermiler(dt); }

function bolumSonu(){ var o = oy.atis ? oy.isabet/oy.atis : 1, y = o >= .8 ? 3 : o >= .55 ? 2 : 1, ek = y*(8+Math.min(oy.b, 40)); kazan(ek); K.yl[oy.b] = Math.max(K.yl[oy.b]||0, y); if (oy.b >= K.bol) K.bol = oy.b+1; sec = Math.min(K.bol, oy.b+1); kaydet(); cal('bitis'); mz.ac = false;
  $('sBas').textContent = 'Bölüm '+oy.b+' tamam!'; $('sYil').innerHTML = ''; for (var i=0;i<3;i++){ var q = C.tuval(128, 128), d = q.getContext('2d'); d.translate(64, 66); yildiz(d, 54, i < y); $('sYil').appendChild(q); }
  $('sTab').innerHTML = '<tr><td>Kırılan tahta</td><td>'+oy.kirik+'</td></tr><tr><td>Tam isabet</td><td>'+oy.tam+'</td></tr><tr><td>Yıldız ödülü</td><td>+'+ek+'</td></tr><tr><td>Bu bölümde altın</td><td>+'+oy.para+'</td></tr>';
  var al = alinabilir(); $('sNot').textContent = al ? 'Garajda alabileceğin yeni parça var: '+al+'!' : 'Rütben: '+rutbe().ad; $('sGaraj').className = al ? 'al' : ''; $('sDevam').textContent = 'Bölüm '+(oy.b+1); goster('sonuc'); }
function alinabilir(){ var p = para(); if (K.gv < 6 && p >= C.GOVDE[K.gv+1].p) return C.GOVDE[K.gv+1].ad+' gövde'; var s = SILAH.filter(function(x){ return !K.sl[x.id] && K.gv >= x.gv && p >= x.p; })[0]; if (s) return s.ad; if (K.nm < NM && p >= nmP(K.nm)) return 'güçlü namlu'; if (K.hz < HZ && p >= hzP(K.hz)) return 'hızlı doldurma'; return ''; }
function yildiz(d, r, dolu){ d.beginPath(); for (var i=0;i<10;i++){ var a = -Math.PI/2+i*Math.PI/5, q = i%2 ? r*.45 : r; i ? d.lineTo(Math.cos(a)*q, Math.sin(a)*q) : d.moveTo(Math.cos(a)*q, Math.sin(a)*q); } d.closePath(); d.lineJoin = 'round'; d.fillStyle = dolu ? '#E2B23C' : '#d6d1c4'; d.fill(); d.lineWidth = r*.1; d.strokeStyle = dolu ? '#8a6414' : '#b5af9f'; d.stroke(); }
function altinCiz(d, x, y, r){ d.fillStyle = '#8a6414'; d.beginPath(); d.arc(x, y, r, 0, TAU); d.fill(); d.fillStyle = '#E2B23C'; d.beginPath(); d.arc(x, y, r*.86, 0, TAU); d.fill(); d.save(); d.translate(x, y); d.beginPath(); for (var i=0;i<10;i++){ var a = -Math.PI/2+i*Math.PI/5, q = i%2 ? r*.25 : r*.56; i ? d.lineTo(Math.cos(a)*q, Math.sin(a)*q) : d.moveTo(Math.cos(a)*q, Math.sin(a)*q); } d.closePath(); d.fillStyle = '#FFF0BE'; d.fill(); d.restore(); }

/* ---------- Çizim ---------- */
function ayak(t){ c.strokeStyle = '#5b3a1b'; c.lineWidth = 9; c.beginPath(); c.moveTo(t.x, t.y); c.lineTo(t.bx, ZY+4); c.stroke(); c.strokeStyle = '#8a5a2c'; c.lineWidth = 4; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#5b3a1b'; c.beginPath(); c.moveTo(t.bx-15, ZY+7); c.lineTo(t.bx, ZY-13); c.lineTo(t.bx+15, ZY+7); c.stroke(); }
function hedefCiz(t){ var im = t.kilit ? C.kapak(t.r) : C.tahta(t.sekil, t.r, t.renk, Math.max(0, Math.min(3, Math.ceil((1-t.hp/t.mhp)*3))), t.no, t.zirh), g = t.git !== undefined ? t.git : Math.max(0, Math.min(1, t.gel)); if (g <= 0) return; c.save(); c.globalAlpha = g; c.translate(t.x, t.y); c.rotate(Math.sin(z*13)*t.sal*.09+(t.a||0)*-.6); c.scale(.6+g*.4, .6+g*.4); c.drawImage(im, -im.olcu/2, -im.olcu/2, im.olcu, im.olcu); c.restore(); }
function direk(L){ var A = alan(), y = A.y0-22; if (L.some(function(t){ return t.tip === 'ip'; })){ c.strokeStyle = '#5b3a1b'; c.lineWidth = 12; c.beginPath(); c.moveTo(A.x0-26, ZY+4); c.lineTo(A.x0-26, y); c.lineTo(A.x1+34, y); c.lineTo(A.x1+34, ZY+4); c.moveTo(A.x0-26, y+44); c.lineTo(A.x0+20, y); c.moveTo(A.x1+34, y+44); c.lineTo(A.x1-12, y); c.stroke(); }
  L.forEach(function(t){ c.globalAlpha = t.git !== undefined ? t.git : Math.max(0, Math.min(1, t.gel)); if (t.tip === 'ip'){ c.strokeStyle = '#d8c79c'; c.lineWidth = 4; c.beginPath(); c.moveTo(t.bx, t.by-6); c.lineTo(t.x, t.y); c.stroke(); } else if (t.tip === 'ray'){ c.strokeStyle = '#2f353a'; c.lineWidth = 8; c.beginPath(); c.moveTo(t.bx-t.g-20, t.by); c.lineTo(t.bx+t.g+20, t.by); c.stroke(); c.strokeStyle = '#8b939a'; c.lineWidth = 2.5; c.stroke(); } else if (t.tip === 'cik'){ c.strokeStyle = '#5b3a1b'; c.lineWidth = 9; c.beginPath(); c.moveTo(t.x, t.y); c.lineTo(t.x, ZY); c.stroke(); } else if (t.tip === 'dik') ayak(t); c.globalAlpha = 1; });
  if (L.some(function(t){ return t.tip === 'ray'; })){ c.fillStyle = '#3b4147'; c.fillRect(A.x1+44, A.y0-14, 10, ZY-A.y0+18); c.fillRect(A.x0-54, A.y0-14, 10, ZY-A.y0+18); } }
function ciz(){ c.setTransform(OLD, 0, 0, OLD, 0, 0); sahneHazir(oy ? temaNo(oy.b) : temaNo(sec)); C.katman(c, S.gok, kay*.04, 0, VW); C.katman(c, S.uz, kay*.12, 0, VW); C.katman(c, S.or, kay*.4, 0, VW); C.katman(c, S.yer, kay, ZY-8, VW);
  var tx = tankX(); if (ekran === 'menu' || !oy){ menuTank(); return; }
  var d = oy.dev; if (d && !d.dus){ c.globalAlpha = d.gor; var im = C.devResim(d.tip), py = d.don ? 172 : 200; if (d.asili){ c.strokeStyle = '#5b3a1b'; c.lineWidth = 13; c.beginPath(); c.moveTo(d.x-8, ZY+4); c.lineTo(d.x-8, d.y-6); c.lineTo(d.x+388*d.o, d.y-6); c.lineTo(d.x+388*d.o, ZY+4); c.stroke(); } if (d.don){ c.strokeStyle = '#5b3a1b'; c.lineWidth = 16; c.beginPath(); c.moveTo(d.x+100*d.o, ZY+6); c.lineTo(d.x+190*d.o, d.y+172*d.o); c.lineTo(d.x+280*d.o, ZY+6); c.stroke(); }
    c.save(); c.translate(d.x+190*d.o, d.y+py*d.o); c.rotate(d.aci); c.drawImage(im, -190*d.o, -py*d.o, 380*d.o, 400*d.o); c.restore(); c.globalAlpha = 1; }
  var H = oy.gidenler && oy.gidenler.length ? oy.gidenler.concat(oy.T) : oy.T; if (H.length && H[0].tip !== 'dev') direk(H); H.forEach(hedefCiz); H.forEach(function(t){ if (t.tip === 'cik'){ var s = C.sandik(74); c.drawImage(s, t.bx-37, ZY-62, 74, 74); } });
  oy.sn.forEach(function(s){ var im = C.sandik(s.s); c.drawImage(im, s.x-s.s/2, ZY+6-s.s, s.s, s.s); });
  var u = uc(); if (oy.hal === 'vur' && nisan.var){ c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.setLineDash([4,13]); c.lineCap = 'round'; c.beginPath(); c.moveTo(u.x+Math.cos(aci)*18, u.y+Math.sin(aci)*18); var ds = Math.max(60, Math.hypot(nisan.x-u.x, nisan.y-u.y)); c.lineTo(u.x+Math.cos(aci)*ds, u.y+Math.sin(aci)*ds); c.stroke(); c.setLineDash([]); c.lineCap = 'butt'; if (nisan.bas){ c.strokeStyle = '#fff'; c.beginPath(); c.arc(nisan.x, nisan.y, 24, 0, TAU); c.moveTo(nisan.x-34, nisan.y); c.lineTo(nisan.x-14, nisan.y); c.moveTo(nisan.x+34, nisan.y); c.lineTo(nisan.x+14, nisan.y); c.moveTo(nisan.x, nisan.y-34); c.lineTo(nisan.x, nisan.y-14); c.moveTo(nisan.x, nisan.y+34); c.lineTo(nisan.x, nisan.y+14); c.stroke(); } }
  mer.forEach(function(m){ if (m.bek > 0) return; c.save(); c.translate(m.x, m.y); if (m.t === 'hv'){ c.fillStyle = '#23272b'; c.beginPath(); c.arc(0, 0, m.r, 0, TAU); c.fill(); c.fillStyle = '#6a727a'; c.beginPath(); c.arc(-3, -4, m.r*.35, 0, TAU); c.fill(); } else { c.rotate(m.t === 'rk' ? Math.atan2(m.vy, m.vx) : m.a); if (m.t === 'rk'){ c.fillStyle = '#d5dade'; c.fillRect(-13, -4, 20, 8); c.fillStyle = '#b5523a'; C.cok(c, [7,-5, 18,0, 7,5]); c.fill(); C.cok(c, [-13,-8, -5,-3, -5,3, -13,8]); c.fill(); } else if (m.t === 'top'){ c.fillStyle = 'rgba(230,226,214,.28)'; c.fillRect(-m.r*7, -m.r*.4, m.r*7, m.r*.8); c.fillStyle = K.sl.ry ? '#7fc4d6' : '#caa14a'; C.yuv(c, -m.r*1.5, -m.r*.62, m.r*2, m.r*1.24, 2); c.fill(); c.fillStyle = '#2b2f33'; C.cok(c, [m.r*.4,-m.r*.62, m.r*1.7,0, m.r*.4,m.r*.62]); c.fill(); } else { c.fillStyle = m.t === 'dr' ? '#7fc4d6' : '#caa14a'; c.fillRect(-9, -1.8, 14, 3.6); } } c.restore(); });
  c.save(); c.translate(tx, ZY+6); C.tank(c, {gv:K.gv, nm:K.nm, sl:K.sl, boya:K.sb, aci:aci, geri:geri/C.GOVDE[K.gv].s, yol:yol, z:z}); c.restore();
  par.forEach(function(p){ c.save(); c.globalAlpha = Math.min(1, p.om*(p.yc === 70 ? .8 : 2)); c.translate(p.x, p.y); c.rotate(p.a); if (p.im) c.drawImage(p.im, p.sx, p.sy, p.sw, p.sh, -p.w/2, -p.h/2, p.w, p.h); else { c.fillStyle = p.r; c.fillRect(-p.w/2, -p.h/2, p.w, p.h); } c.restore(); });
  duman.forEach(function(p){ c.fillStyle = 'rgba('+p.renk+','+(Math.max(0, p.om)*.42).toFixed(3)+')'; c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill(); });
  c.textAlign = 'center'; yazi.forEach(function(p){ c.globalAlpha = Math.min(1, p.om*1.6); c.font = '900 '+(p.b?30:25)+'px Arial,sans-serif'; c.lineWidth = 6; c.lineJoin = 'round'; c.strokeStyle = 'rgba(24,29,33,.85)'; c.strokeText(p.m, p.x, p.y); c.fillStyle = p.r; c.fillText(p.m, p.x, p.y); }); c.globalAlpha = 1;
  if (oy.b === 1 && oy.di === 0 && oy.hal === 'vur' && !oy.atis && oy.T[0]) el(oy.T[0].x, oy.T[0].y+8+Math.sin(z*3)*9);
}
function el(x, y){ c.save(); c.translate(x, y); c.rotate(-.25); c.fillStyle = '#F4D3B0'; c.strokeStyle = '#3A2418'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-7, 2); c.quadraticCurveTo(0, -9, 7, 2); c.lineTo(8, 34); c.quadraticCurveTo(34, 32, 36, 46); c.lineTo(32, 76); c.lineTo(-6, 76); c.quadraticCurveTo(-28, 54, -24, 46); c.quadraticCurveTo(-18, 42, -7, 52); c.closePath(); c.fill(); c.stroke(); c.restore(); }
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
function garajYaz(){ $('gPara').textContent = para(); var L = $('gliste'); L.innerHTML = ''; function bol(ad){ var h = document.createElement('h3'); h.textContent = ad; L.appendChild(h); var g = document.createElement('div'); g.className = 'gr'; L.appendChild(g); return g; }
  var g = bol('Tankını büyüt'), sg = K.gv < 6 ? K.gv+1 : 6, acilan = SILAH.filter(function(s){ return s.gv === sg; })[0];
  g.appendChild(kart({id:'gv', ad:K.gv < 6 ? C.GOVDE[sg].ad+' gövde' : 'Titan gövde', kd:[K.gv,6], y:K.gv < 6 ? 'Tank ve mermi büyür. '+(acilan ? acilan.ad+' takılabilir olur.' : '') : 'En büyük tank senin!', ciz:ornek({}, sg, -14, 70, .92-sg*.055), p:C.GOVDE[sg].p, bitti:K.gv >= 6 ? 'En büyük!' : '', al:function(){ K.gv++; }}));
  g.appendChild(kart({id:'nm', ad:'Güçlü namlu', kd:[K.nm,NM], y:K.nm === 7 ? 'Sırada çift namlu var!' : 'Tahtalar daha az atışta kırılır.', ciz:RES.nm, p:nmP(K.nm), bitti:K.nm >= NM ? 'En güçlü!' : '', al:function(){ K.nm++; }}));
  g.appendChild(kart({id:'hz', ad:'Hızlı doldurma', kd:[K.hz,HZ], y:'Tank daha sık ateş eder.', ciz:RES.hz, p:hzP(K.hz), bitti:K.hz >= HZ ? 'En hızlı!' : '', al:function(){ K.hz++; }}));
  g = bol('Yeni silahlar'); SILAH.forEach(function(s){ g.appendChild(kart({id:s.id, ad:s.ad, y:s.y, ciz:RES[s.id], p:s.p, var:K.sl[s.id], bitti:K.sl[s.id] ? 'Takılı' : '', kilit:K.gv < s.gv ? 'Önce '+C.GOVDE[s.gv].ad+' gövde' : '', al:function(){ K.sl[s.id] = 1; }})); });
  g = bol('Boya'); Object.keys(C.BOYA).forEach(function(b){ var B = C.BOYA[b]; g.appendChild(kart({id:'b_'+b, ad:B.ad, ciz:ornek({boya:b}, K.gv, -8, 70, .86-K.gv*.05), p:B.p, var:K.sb === b, bitti:K.by[b] ? (K.sb === b ? 'Seçili' : 'Seç') : '', tikla:K.by[b] && K.sb !== b ? function(){ K.sb = b; kaydet(); garajYaz(); } : null, al:function(){ K.by[b] = 1; K.sb = b; }})); }); }

/* ---------- Ekranlar ---------- */
function goster(e){ ekran = e; ['menu','garaj','sonuc','durdu','ayarlar'].forEach(function(i){ $(i).classList.toggle('acik', i === e); }); var o = e === 'oyun'; $('hud').style.display = o ? 'flex' : 'none'; $('tus').style.display = o ? 'flex' : 'none'; if (!o){ nisan.bas = false; tekAt = false; $('mesaj').style.opacity = 0; }
  if (e === 'menu'){ menuYaz(); mz.ac = false; } if (e === 'garaj'){ garajYaz(); $('garaj').scrollTop = 0; gCiz(1); mz.ac = false; } if (e === 'ayarlar') ayarYaz(); if (o){ $('bRk').style.display = K.sl.rk ? 'block' : 'none'; $('bHv').style.display = K.sl.hv ? 'block' : 'none'; hudYaz(); } }
function menuYaz(){ sec = Math.max(1, Math.min(K.bol, sec)); var r = rutbe(); $('rutbe').textContent = 'Rütben: '+r.ad+(r.sonra ? ' · '+(r.sonra[0]-K.th)+' tahta sonra '+r.sonra[1] : ''); $('mPara').textContent = para(); var y = K.yl[sec]||0; $('mBol').innerHTML = 'Bölüm '+sec+'<br><small style="font-size:17px;color:#6b5a2a">'+(y ? '★★★'.slice(0, y)+'☆☆☆'.slice(0, 3-y) : 'Yeni')+'</small>'; $('bg').disabled = sec <= 1; $('bi').disabled = sec >= K.bol; $('garaja').className = alinabilir() ? 'al' : ''; }
function hudYaz(){ if (!oy) return; $('hPara').textContent = para(); $('hBol').textContent = 'Bölüm '+oy.b; var h = oy.D.map(function(x, i){ return '<i class="'+(i === oy.D.length-1 ? 'son ' : '')+(i < oy.di || (i === oy.di && oy.hal === 'bitti') ? 'ok' : i === oy.di ? 'su' : '')+'"></i>'; }).join(' '); if ($('durak')._h !== h){ $('durak')._h = h; $('durak').innerHTML = h; } $('bRk').lastChild.style.height = rkT/9*100+'%'; $('bHv').lastChild.style.height = hvT/12*100+'%'; }
var msT = 0; function mesaj(m, s){ $('mesaj').firstChild.textContent = m; $('mesaj').style.opacity = 1; msT = s ? s/1000 : 1e9; }
function ayarYaz(){ $('aSes').textContent = 'Ses: '+['Kapalı','Kısık','Orta'][ayar.ses]; $('aMuz').textContent = 'Müzik: '+(ayar.muzik ? 'Açık' : 'Kapalı'); $('kNot').textContent = ''; $('kod').value = ''; }
$('basla').onclick = function(){ sesAc(); basla(sec); }; $('garaja').onclick = function(){ sesAc(); gDon = 'menu'; goster('garaj'); }; $('ayara').onclick = function(){ goster('ayarlar'); };
$('bg').onclick = function(){ sec--; menuYaz(); }; $('bi').onclick = function(){ sec++; menuYaz(); };
var gDon = 'menu'; $('gGeri').onclick = function(){ if (gDon === 'durdu'){ goster('durdu'); } else { oy = null; goster('menu'); } }; $('gOyna').onclick = function(){ sesAc(); if (gDon === 'durdu') surDevam(); else basla(sec); };
$('sDevam').onclick = function(){ sesAc(); basla(sec); }; $('sGaraj').onclick = function(){ gDon = 'menu'; goster('garaj'); }; $('sMenu').onclick = function(){ oy = null; goster('menu'); };
function surDevam(){ goster('oyun'); if (AC){ mz.ac = true; } if (oy.gorev) mesaj(oy.gorev.tur === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : 'Küçük sayıdan büyüğe vur!', 0); }
$('dur').onclick = function(){ kaydet(); mz.ac = false; goster('durdu'); }; $('devam').onclick = function(){ sesAc(); surDevam(); }; $('dGaraj').onclick = function(){ gDon = 'durdu'; goster('garaj'); };
$('aSes').onclick = function(){ ayar.ses = (ayar.ses+1)%3; ayarKaydet(); sesAc(); sesUygula(); ayarYaz(); cal('tam'); }; $('aMuz').onclick = function(){ ayar.muzik = !ayar.muzik; ayarKaydet(); sesUygula(); ayarYaz(); }; $('aGeri').onclick = function(){ goster('menu'); };
$('kGoster').onclick = function(){ $('kod').value = 'TK1-'+btoa(JSON.stringify(K)); $('kod').select(); var y = 'Kodun tamamını kopyala.'; $('kNot').textContent = y; try { navigator.clipboard.writeText($('kod').value).then(function(){ $('kNot').textContent = 'Kod kopyalandı.'; }, function(){}); } catch(e){} };
$('kYukle').onclick = function(){ try { var m = $('kod').value.replace(/\s/g, ''); if (m.indexOf('TK1-') !== 0) throw 0; var j = JSON.parse(atob(m.slice(4))); if (!j || j.v !== 1) throw 0; K = birles(K, j); kaydet(); sec = K.bol; gosS = C.GOVDE[K.gv].s; $('kNot').textContent = 'Kayıt yüklendi.'; } catch(e){ $('kNot').textContent = 'Kod eksik ya da yanlış. Kodun tamamını yapıştır.'; } };
[['bRk',roketAt],['bHv',havanAt]].forEach(function(a){ $(a[0]).addEventListener('pointerdown', function(e){ e.preventDefault(); e.stopPropagation(); sesAc(); a[1](); }); });
(function(){ var a = $('bRk').querySelector('canvas').getContext('2d'); a.translate(48, 40); a.scale(.5, .5); RES.rk(a); a = $('bHv').querySelector('canvas').getContext('2d'); a.translate(44, 42); a.scale(.55, .55); RES.hv(a); document.querySelectorAll('[data-altin]').forEach(function(q){ altinCiz(q.getContext('2d'), q.width/2, q.height/2, q.width/2-1); }); })();

/* Dokunma: tek parmak nişan alır. Dokununca en az bir mermi çıkar, basılı tutunca ateş sürer. */
var pid = null; function yer(e){ nisan.x = e.clientX/OL; nisan.y = e.clientY/OL; }
cv.addEventListener('pointerdown', function(e){ if (ekran !== 'oyun') return; e.preventDefault(); sesAc(); pid = e.pointerId; try { cv.setPointerCapture(pid); } catch(x){} yer(e); if (oy.hal !== 'vur') return; nisan.bas = true; nisan.var = true; tekAt = true; });
cv.addEventListener('pointermove', function(e){ if (ekran !== 'oyun' || e.pointerId !== pid) return; yer(e); if (e.buttons && oy.hal === 'vur' && !nisan.bas){ nisan.bas = nisan.var = true; } });
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){ cv.addEventListener(n, function(e){ if (e.pointerId === pid){ nisan.bas = false; pid = null; } }); });
document.addEventListener('gesturestart', function(e){ e.preventDefault(); }); document.addEventListener('contextmenu', function(e){ e.preventDefault(); });
document.addEventListener('visibilitychange', function(){ if (document.hidden){ kaydet(); if (AC) AC.suspend(); if (ekran === 'oyun') $('dur').onclick(); } else if (AC) AC.resume(); }); addEventListener('pagehide', kaydet);
/* Yön değişince: süren durak yeni ölçüye göre yeniden kurulur (kazanılan altın durur) */
addEventListener('resize', function(){ olcu(); if (oy && oy.hal === 'vur'){ mer = []; durakKur(); } });
window.CIKIS_GIZLE = function(){ return ekran === 'oyun' || ekran === 'garaj'; };

var son = 0; function kare(t){ requestAnimationFrame(kare); if (window.__DUR) return; var dt = Math.min(.05, (t-son)/1000||0); son = t; tik(dt); }
function tik(dt){ if (ekran === 'oyun'){ var n = Math.max(1, Math.ceil(dt/.017)); for (var i=0;i<n && ekran === 'oyun';i++) adim(dt/n); hudYaz(); if ((msT -= dt) < 0) $('mesaj').style.opacity = 0; ciz(); muzikSur(); } else if (ekran === 'garaj'){ z += dt; gCiz(); } else if (ekran === 'menu'){ z += dt; ciz(); } }
window.TANK = {tik:tik, durum:function(){ return {ekran:ekran, oy:oy, K:K, OL:OL, VW:VW, VH:VH, ZY:ZY, nisan:nisan, par:par}; }, istenen:istenen, basla:basla, birles:birles, para:para, yukle:function(k){ K = birles(bos(), k); gosS = C.GOVDE[K.gv].s; }};
sec = K.bol; olcu(); goster('menu'); requestAnimationFrame(kare); if (window.DY && DY.molaGoster) DY.molaGoster();
})();
