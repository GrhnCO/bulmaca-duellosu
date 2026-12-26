/* Tank Ustası 3B: oyun. Tankı oyuncu sürer (ileri, geri), namluyu dört yöne kendisi çevirir ve ateş eder.
   Yol engebelidir: tank eğime göre yatar, mermi tankın eğimi + namlu açısıyla çıkar ve yerçekimiyle düşer.
   Ceza yok: mermi bitmez, süre yok. İsabet yalnız yıldız sayısını değiştirir.
   Kayıt 2 boyutlu oyunla ORTAK (tk_kayit): altın, tank, silah ve yıldızlar iki oyunda da aynıdır. */
import { sahneKur } from './sahne.js';
var $ = function(i){ return document.getElementById(i); }, C = window.CIZ, B_ = window.BOSS, TAU = Math.PI*2, rnd = Math.random;

/* ---------- Kayıt: hiçbir şey azalmaz, kazanılan ve harcanan ayrı tutulur ---------- */
var ON = window.TK_DENE||'', A1 = ON+'tk_kayit', A2 = ON+'tk_kayit_yedek', AYR = 'tk_ayar'; /* ON: yalnız deneme sayfasında dolu */
function bos(){ return {v:1, kz:0, hc:0, bol:1, yl:{}, gv:1, nm:0, hz:0, sl:{}, by:{orman:1}, sb:'orman', th:0, tm:0, bs:{}, dn:{lz:0, bd:0, rb:0}, pr:{}}; }
function oku(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }
function sayi(x, en){ x = Math.floor(+x); return x > 0 ? Math.min(x, en) : 0; }
function birles(a, b){ if (!b || typeof b !== 'object') return a; var r = bos();
  ['kz','hc','th','tm'].forEach(function(k){ r[k] = Math.max(sayi(a[k],1e8), sayi(b[k],1e8)); });
  r.bol = Math.max(1, sayi(a.bol,9999), sayi(b.bol,9999)); r.gv = Math.max(1, sayi(a.gv,6), sayi(b.gv,6)); r.nm = Math.max(sayi(a.nm,NM), sayi(b.nm,NM)); r.hz = Math.max(sayi(a.hz,HZ), sayi(b.hz,HZ));
  SILAH.forEach(function(s){ if ((a.sl||{})[s.id] || (b.sl||{})[s.id]) r.sl[s.id] = 1; });
  Object.keys(C.BOYA).forEach(function(s){ if ((a.by||{})[s] || (b.by||{})[s]) r.by[s] = 1; });
  [a.yl||{}, b.yl||{}].forEach(function(y){ Object.keys(y).forEach(function(n){ if (/^\d{1,4}$/.test(n)) r.yl[n] = Math.max(r.yl[n]||0, sayi(y[n],3)); }); });
  B_.SIRA.forEach(function(s){ var n = Math.max(sayi((a.bs||{})[s],9999), sayi((b.bs||{})[s],9999)); if (n) r.bs[s] = n; });
  r.dn = dronOku(a.dn, b.dn); r.pr = prOku(a.pr, b.pr);
  r.sb = r.by[b.sb] ? b.sb : r.by[a.sb] ? a.sb : 'orman'; return r; }

var NM = 12, HZ = 10;
var SILAH = [
  {id:'mk', ad:'Makineli',   p:160,  gv:2, y:'Sen ateş ederken o da ateş eder.'},
  {id:'rk', ad:'Roketatar',  p:400,  gv:3, y:'Düğmeye bas: 4 roket hedefini kendi bulur.'},
  {id:'hv', ad:'Havan topu', p:750,  gv:4, y:'Düğmeye bas: yan yana duran tahtaları birden vurur.'},
  {id:'dr', ad:'Dron',       p:1300, gv:5, y:'Hedefe uçar, ateş eder, öne gözcü gider.'},
  {id:'ry', ad:'Ray topu',   p:2200, gv:6, y:'Mermin tahtayı deler, arkadakini de vurur.'}];
/* Yeni tanklar ve üç aşamalı parçalar. Her biten bölüm sıradakini açar (K.pr.n sayar); ne kadar ilerlemiş olursa olsun herkes baştan sırayla görür. */
var TANKLAR = [null,
  {ad:'Kar Leoparı',      p:2500, y:'Hızlıdır, karda daha da hızlanır.'},
  {ad:'Çöl Akrebi',       p:3500, y:'Uzun namlu: nişan çizgisi çok uzar, mermi güçlenir.'},
  {ad:'Nehir Timsahı',    p:4500, y:'Tepelerde az sallanır, yana çabuk kaçar.'},
  {ad:'Fırtına Kartalı',  p:6000, y:'En çabuk dolduran tank. Makinelisi iki kat güçlü.'},
  {ad:'Dağ Ejderi',       p:8000, y:'İki kalkan fazla. Mermisi en güçlü olan.'}];
var ASAMA = ['', 'Çelik', 'Güçlendirilmiş', 'Efsane'], PARCA = {
  db:{ad:'Dozer bıçağı', p:[900,1600,2600],  y:['Yoldaki sandıktan 2 altın çıkar, tank az sallanır.','Dişli bıçak: sandıktan 3 altın.','Kanatlı bıçak: sandıktan 5 altın.']},
  kp:{ad:'Kar paleti',   p:[900,1600,2600],  y:['Geniş palet: yana daha çabuk kaçarsın.','Çelik pençeler: karda hızlanır.','En geniş palet: her yerde tutunur.']},
  zh:{ad:'Ek zırh',      p:[1100,1900,3000], y:['Kalkanın 4 olur.','Çift sıra zırh: kalkanın 5 olur.','Altın kenarlı zırh: kalkanın 6 olur.']},
  pj:{ad:'Projektör',    p:[800,1400,2300],  y:['Nişan çizgisi uzar.','İkiz projektör ve kamera: çizgi daha da uzar.','Dörtlü projektör: en uzun nişan çizgisi.']},
  mt:{ad:'Motor',        p:[1000,1700,2800], y:['İki egzoz: tank hızlanır.','Turbo fan: daha hızlı.','Çift türbin: en hızlı tank.']},
  rd:{ad:'Radar',        p:[1000,1800,2900], y:['Dronların daha çabuk hazır olur.','Çanak radar: işaretli hedefe vuruşun güçlenir.','Üç panelli radar: dronlar en çabuk hâlinde.']}};
var ACILIS = ['db1','kp1','t1','zh1','pj1','db2','t2','mt1','rd1','kp2','zh2','t3','pj2','db3','mt2','t4','rd2','kp3','zh3','pj3','t5','mt3','rd3'];
function acikMi(k){ return K.gv >= (k[0] === 't' ? 6 : 3) && ACILIS.indexOf(k) <= K.pr.n; }
function onceki(k){ return k[0] === 't' || +k[2] === 1 || K.pr[k.slice(0, 2)] >= +k[2]-1; }
function varMi(k){ return k[0] === 't' ? !!K.pr.ac[k[1]] : K.pr[k.slice(0, 2)] >= +k[2]; }
function fiyat(k){ return k[0] === 't' ? TANKLAR[+k[1]].p : PARCA[k.slice(0, 2)].p[+k[2]-1]; }
function adi(k){ return k[0] === 't' ? TANKLAR[+k[1]].ad : ASAMA[+k[2]]+' '+PARCA[k.slice(0, 2)].ad.toLocaleLowerCase('tr'); }
function prOku(a, b){ a = a||{}; b = b||{}; var r = {n:Math.max(sayi(a.n,1e6), sayi(b.n,1e6)), ac:{}, tp:0}; Object.keys(PARCA).forEach(function(k){ r[k] = Math.max(sayi(a[k],3), sayi(b[k],3)); }); for (var i=1;i<TANKLAR.length;i++) if ((a.ac||{})[i] || (b.ac||{})[i]) r.ac[i] = 1; var t = b.tp === undefined ? a.tp : b.tp; r.tp = r.ac[t] ? +t : 0; return r; }
/* Takılı tank ve parçaların oyundaki etkisi */
function tp(i){ return K.pr.tp === i && K.gv >= 6; }
function karda(){ return !!oy && temaAl(oy.b, oy.gr) === 2; }
function hizK(){ return 1+.07*K.pr.mt+(tp(1) ? .1 : 0)+(karda() ? .05*Math.max(0, K.pr.kp-1)+(tp(1) ? .12 : 0) : 0); }
function yanK(){ return 1+.09*K.pr.kp+(tp(3) ? .25 : 0); }
function kalkM(){ return 3+K.pr.zh+(tp(5) ? 2 : 0); }
function vurK(){ return tp(5) ? 1.2 : tp(2) ? 1.1 : 1; }
var RUTBE = [[0,'Acemi Nişancı'],[60,'Nişancı'],[200,'Keskin Göz'],[450,'Usta Nişancı'],[900,'Tank Kaptanı'],[1600,'Demir Komutan'],[3000,'Efsane Komutan']];
function nmP(k){ return Math.round(60*Math.pow(1.35, k)/10)*10; }
function hzP(k){ return Math.round(50*Math.pow(1.4, k)/10)*10; }
function hasar(nm){ return Math.pow(1.22, nm); }
function bekle(hz){ return .85*Math.pow(.915, hz); }
function para(){ return Math.max(0, K.kz-K.hc); }
var LZP = [700, 1300, 2200, 0]; function rutbe(){ var r = RUTBE[0], s = null; RUTBE.forEach(function(x){ if (K.th >= x[0]) r = x; else if (!s) s = x; }); return {ad:r[1], sonra:s}; }

/* Kupalar ayrıca kendi yerinde de durur: eski sürüm açılırsa silinmesin */
var A3 = ON+'tk_boss', K = birles(birles(bos(), birles(birles(bos(), oku(A2)), oku(A1))), {bs:oku(A3)||{}, sb:(oku(A1)||{}).sb});
/* Dron parçaları ve robot tecrübesi ayrı anahtarda da durur: 2 boyutlu oyunun eski sürümü bunları tanımaz, silmesin */
var A4 = ON+'tk_dron'; function dronOku(a, b){ a = a||{}; b = b||{}; return {lz:Math.max(sayi(a.lz,3), sayi(b.lz,3)), bd:a.bd || b.bd ? 1 : 0, rb:Math.max(sayi(a.rb,1e6), sayi(b.rb,1e6))}; }
K.dn = dronOku(K.dn, oku(A4)); var A5 = ON+'tk_parca'; K.pr = prOku(K.pr, oku(A5)||undefined);
if (ON){ K.kz = Math.max(K.kz, K.hc+90000); K.pr.n = Math.max(K.pr.n, 30); } /* deneme sayfası: hepsi açık, altın bol */
/* Önce diskteki kayıtla birleşir: iki oyun ayrı sekmede açıksa biri ötekinin kazancını ezmesin */
function kaydet(){ try { K = birles(birles(bos(), oku(A1)), K); var j = JSON.stringify(K); localStorage.setItem(A1, j); localStorage.setItem(A2, j); localStorage.setItem(A3, JSON.stringify(K.bs)); K.dn = dronOku(K.dn, oku(A4)); localStorage.setItem(A4, JSON.stringify(K.dn)); K.pr = prOku(oku(A5), K.pr); localStorage.setItem(A5, JSON.stringify(K.pr)); } catch(e){} }
/* Tank albümü: çocuğun verdiği ad ve plaka YALNIZ bu cihazda durur; kayıt koduna ve sunucuya gitmez */
var A6 = ON+'tk_ad', ALB = Object.assign({ad:{}, pl:{}, g:{}}, oku(A6)||{}); function adKaydet(){ try { localStorage.setItem(A6, JSON.stringify(ALB)); } catch(e){} }
function tankAdi(i){ return ALB.ad[i] || (i ? TANKLAR[i].ad : C.GOVDE[K.gv].ad); }
var ayar = Object.assign({ses:1, muzik:true, kum:'joy', ogr:0, goz:0}, oku(AYR)||{});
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
  yumus:function(t){ hisirt(t, .3, .4, 700); nota(120, t, .18, 'sine', .3, null, 70); }, lazer:function(t){ nota(330, t, .8, 'sine', .07, null, 392); nota(495, t, .8, 'sine', .04, null, 588); },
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
function tankAnahtar(){ return JSON.stringify([K.gv, K.nm, K.sb, K.sl, K.dn.lz, K.dn.bd, tankPr()]); }
function tankPr(){ var p = K.pr; return {tp:K.gv >= 6 ? p.tp : 0, pr:{db:p.db, kp:p.kp, zh:p.zh, pj:p.pj, mt:p.mt, rd:p.rd}, kit:oy && oy.gr ? oy.gr.kit : undefined, pl:ALB.pl[K.gv >= 6 ? p.tp : 0]||''}; }
var TKA = ''; function tankHazir(){ var k = tankAnahtar(); if (TKA !== k){ TKA = k; S.tankTak(Object.assign({gv:K.gv, nm:K.nm, sl:K.sl, boya:K.sb}, tankPr())); S.filo.kur(K.sl.dr ? K.dn.lz : -1, K.dn.bd); if (ekran === 'oyun' && oy) dronBas(); } return S.tank; }
function sahneHazir(tn, b, uz, tepe){ var k = tn+'|'+b+'|'+uz; if (SK === k){ S.temizle(); return; } SK = k; S.bolumKur(tn, b, uz, tepe, B_.tabela(b)); }

/* ---------- Oyun durumu: ölçü metre, tank -z yönünde ilerler ---------- */
var ekran = 'menu', oy = null, z = 0, yol = 0, sec = 1, ADIM = 42, TOP = 26, YC = 18, SUR = 7.2, UZAK = 17, RUZ = 4.2;
var tus = {ileri:0, geri:0, ksol:0, ksag:0, yuk:0, asa:0, sol:0, sag:0, ates:0}, yan = 0, yanH = 0, donus = 0, pal = 0, YM = 3, hiz = 0, egim = 0, tyk = 0, yonT = 0, kalkT = 0;
var yon = 0, kalk = .08, geri = 0, dolu = 0, tekAt = false, mkT = 0, drT = 0, rkT = 0, hvT = 0, sal = 0;
var mer = [], v1 = {x:0,y:0,z:0}; function vek(){ return S.kamera.position.clone(); }
var V3 = vek(), B3 = vek(), D3 = vek();
/* Joystick: x sağ, y ileri (-1..1). nis: parmağın istediği ama namlunun henüz dönmediği açı */
var joy = {x:0, y:0, p:null}, nis = {x:0, y:0, p:null};
function kis(x){ return Math.max(-1, Math.min(1, x)); }
function ileriG(){ return kis((tus.ileri?1:0)-(tus.geri?1:0)+joy.y); }
function yanG(){ return kis((tus.ksag?1:0)-(tus.ksol?1:0)+joy.x); }
/* ---------- Gözcü görevi: dron önden uçar, haritada robotları gösterir, yolu ve donanımı oyuncu seçer ---------- */
var ARAZI = {
  kar:{ad:'Karlı yol', tn:2, kit:'zincir', tank:1, ipucu:'Yol kaygan. Kaymayan bir şey lazım!', renk:'#DCE5EA'},
  col:{ad:'Çöl yolu', tn:1, kit:'filtre', tank:2, ipucu:'Kum motora doluyor. Kumu tutan bir şey lazım!', renk:'#D9A869'},
  dere:{ad:'Dere yolu', tn:0, kit:'snorkel', tank:3, ipucu:'Yolu dereler kesiyor. Suda nefes alan bir şey lazım!', renk:'#7FA7B4'}};
var KIT = {zincir:'Kar zinciri', filtre:'Kum filtresi', snorkel:'Şnorkel'};
function gorevMi(b){ return b >= 8 && !!K.sl.dr && !B_.bossMu(b) && b%4 === 2; }
/* İki yol: biri kolay, öbürü robotlu ama daha çok altın verir */
function yollar(b){ var A = Object.keys(ARAZI), n = Math.floor(b/4), i = n%3, zor = n%2; return [0,1].map(function(k){ var z_ = k === zor; return {ar:A[(i+k)%3], zor:z_, D:gorevDurak(b, z_)}; }); }
function gorevDurak(b, zor){ var D = B_.duraklar(b, C.rng), n = D.length-1; (zor ? [1, 2, n-1] : [Math.max(1, n-2)]).forEach(function(i){ if (i > 0 && i < n) D[i] = 'robot'; }); return D; }
function robotSay(D){ return D.filter(function(x){ return x === 'robot'; }).length; }
function uygunMu(){ var g = oy && oy.gr; return !!g && (g.kit === ARAZI[g.ar].kit || tp(ARAZI[g.ar].tank)); }
function gZor(ar){ return !!(oy && oy.gr && oy.gr.ar === ar && !uygunMu()); }
function temaAl(b, g){ return g ? ARAZI[g.ar].tn : temaNo(b); }
function temaNo(b){ return Math.floor((b-1)/3)%C.TEMA.length; }
function can(b){ return 1+.17*Math.min(b-1, 60); }
var DEVS = ['kale','cark','gemi','ucak','robot'];

/* Durak listesi, rüzgâr ve bosslar boss.js'te: iki oyunda aynı */
/* Robot durakları yalnız 3 boyutlu oyunda: 6. bölümden sonra her bölümde bir, 20'den sonra iki */
function duraklar(b){ var D = B_.duraklar(b, C.rng); if (b >= 6){ var s = B_.bossMu(b) || !B_.haber(b) ? 1 : 2, n = D.length-1; if (n > 3) s = Math.max(s, 1+b%2); D[s] = 'robot'; if (b >= 20 && n > 3) D[n-1] = 'robot'; } return D; }
/* Robotlar oyuncunun robot tecrübesiyle zorlaşır: ilk iki durakta yalnız kaçarlar, sonra yavaş yavaş ateş etmeye başlarlar */
/* Topun bir atışının gücü. Güçlü düşmanın enerjisi buna göre kurulur: tank ne kadar gelişmiş olursa olsun birkaç isabet ister */
function atisGuc(){ return hasar(K.nm)*(K.sl.ry ? 1.3 : 1); }
var GUCT = .35; /* güçlü düşmanda roket, havan, bomba, dron ve makineli enerjiyi en çok buraya kadar indirir; gerisi topla */
function robotAs(b){ return Math.min(5, Math.floor(K.dn.rb/2), Math.floor((b-6)/2)); }
var AD = {kirmizi:'KIRMIZI', mavi:'MAVİ', sari:'SARI', yesil:'YEŞİL'};

/* Durağın görünen alanı: d metre ilerideki düzlemde ekranın kullanılabilir kısmı */
function alan(d){ var tz = -oy.sx, k = S.duragan(tz), O = S.tank.olcu, ust = Math.max(VH*.17, 96), wz = tz-d, kx = S.kayma(), sag = S.isin(VW*.955, ust, wz, k), sol = S.isin(VW*.045, ust, wz, k), tk = tankKutu(k), alt = S.isin(VW/2, tk.y0-VH*.012, wz, k), yanX = kx ? S.isin(Math.min(VW*.5, tk.x1+VW*.012), VH*.4, wz, k).x : 0;
  var X0 = Math.max(-13, sol.x), X1 = Math.min(13, sag.x); return {tx0:X0, x0:kx ? yanX : X0, x1:X1, y1:Math.min(12, sag.y), y0:kx ? .15 : Math.max(.15, alt.y), z:wz}; }
/* Tankın ekranda kapladığı yer: tahta bunun arkasına saklanmasın */
function tankKutu(k){ var O = S.tank.olcu, tz = -oy.sx, hy = S.yuk(-oy.sx), x0 = 1e9, x1 = -1e9, y0 = 1e9; [-1,1].forEach(function(q){ [-.35,.5].forEach(function(l){ [[.35,1.1],[1,.8]].forEach(function(h){ var e = S.ekran(q*O.en*h[1], O.tepe*h[0]+hy, tz+l*O.L, k); x0 = Math.min(x0, e.x); x1 = Math.max(x1, e.x); y0 = Math.min(y0, e.y); }); }); }); return {x0:x0, x1:x1, y0:y0}; }
/* Tahtalar farklı uzaklıkta durur ama ekranda üst üste binmez */
function yerler(n, r, R){ var k = S.duragan(-oy.sx), tk = tankKutu(k), L = [], den = 0, Al = [14.5, 17.5, 20.5].map(alan);
  while (L.length < n && den < 2500){ den++; var A = Al[Math.floor(R()*3)], p = {x:A.tx0+r+R()*(A.x1-A.tx0-2*r), z:A.z-R()*1.2}; p.y = r+.35+R()*Math.max(.2, A.y1-2*r-.35);
    var e = S.ekran(p.x, p.y, p.z, k), pay = den > 1200 ? .92 : 1.14; p.ex = e.x; p.ey = e.y; p.er = r*e.k; if (p.ey+p.er*.8 > tk.y0 && p.ex+p.er*.8 > tk.x0 && p.ex-p.er*.8 < tk.x1) continue; if (L.every(function(q){ return Math.hypot(q.ex-p.ex, q.ey-p.ey) > (q.er+p.er)*pay; })) L.push(p); }
  return L; }
function durakKur(){
  var b = oy.b, tip = oy.D[oy.di], R = C.rng(b*131+oy.di*37+3), h = can(b), T = [], sekil = ['yuvarlak','kare','kalkan'], dar = VW < VH*.62, r = Math.max(1.12, 1.5-b*.012)*(dar ? .88 : 1)*(1+(K.gv-1)*.035), i;
  oy.gorev = null; oy.tip = tip; oy.duvar = []; oy.donen = null; oy.dv = 0; oy.rz = B_.ruzgar(b, oy.di, tip, C.rng); S.ruzgarKoy(oy.rz, -oy.sx-S.tank.olcu.L*.5-2.6, S.tank.olcu.en+YM+1);
  function ekle(o){ o = Object.assign({r:r, hp:h, renk:'kirmizi', sekil:sekil[Math.floor(R()*3)], tip:'dik', faz:R()*TAU, sal:0, gel:-T.length*.12, no:'', hiz:1, x:0, y:0, z:0}, o); o.bx = o.x; o.by = o.y; o.mhp = o.hp; S.hedefKur(o); T.push(o); return o; }
  function plaka(x, y, w, wz, hz){ var h2 = w*.95; oy.duvar.push({plaka:true, x:x, w:w, h:h2, by:y, z:wz, g:w*1.05, hiz:hz, faz:R()*TAU, m:S.plakaKoy(w, h2, x, wz)}); }
  if (tip === 'dev'){ devKur(h, R, plaka); return; } if (tip === 'boss'){ bossKur(h); return; }
  /* siper: kum torbası duvarın arkasındaki tahta, üstünden aşırtmak gerekir */
  function siperler(k){ var B = alan(18.5), sr = Math.max(1.15, Math.min(r, (B.x1-B.x0)/k/2.3)), yk = 2.7+Math.min(1, b*.06), L = []; for (var j=0;j<k;j++){ var x = B.x0+sr+(B.x1-B.x0-2*sr)*(k < 2 ? .5 : j/(k-1)); ekle({x:x, y:sr+.35, z:B.z, r:sr}); L.push({x:x, w:sr*2+.4, h:Math.min(3.5, yk*(.85+R()*.25)), z:B.z+2.9}); } S.siperTakim(L, B.z); L.forEach(function(d){ d.y0 = 0; d.y1 = d.h; oy.duvar.push(d); }); }
  var n = Math.min(6, 4+Math.floor(b/4)), A = alan(UZAK), or = (A.x0+A.x1)/2, en = A.x1-A.x0;
  if (tip === 'siper') siperler(Math.min(4, 2+Math.floor(b/4)));
  else if (tip === 'ray' || tip === 'karma'){ n = tip === 'karma' ? 2 : Math.min(5, 3+Math.floor(b/5)); var ry = [], yk = tip === 'karma' ? 2.6 : A.y1-Math.max(A.y0, .3), ms = Math.max(2, Math.min(n, Math.floor(yk/1.9))), rr = Math.min(r, yk/ms/2*.98); for (i=0;i<ms;i++) ry.push(A.y1-rr-(yk-2*rr)*(i/(ms-1)));
    for (i=0;i<n;i++){ var m = i%ms, cf = m+ms < n || i >= ms, yp = i >= ms ? 1 : -1; ekle({tip:'ray', y:ry[m], x:cf ? or+yp*en/4 : or, z:A.z, r:rr, g:(cf ? en/4 : en/2)-rr-(cf ? .25 : .5), hiz:(.5+R()*.25+Math.min(.5, b*.02))*(i%2?1:-1)}); } S.rayTakim(A.x0+.3, A.x1-.3, ry, A.z); if (tip === 'karma') siperler(2); }
  else if (tip === 'ip'){ n = Math.min(4, 3+Math.floor(b/8)); r = Math.min(r, en/n/2.3); for (i=0;i<n;i++) ekle({tip:'ip', x:A.x0+2+(en-4)*((i+.5)/n), y:A.y1, z:A.z, ip:r+1.1+R()*Math.max(.3, A.y1-A.y0-2*r-1.2), hiz:1.1+R()*.3}); S.ipTakim(A.x0+.9, A.x1-.9, A.y1, A.z); }
  else if (tip === 'cik'){ n = Math.min(5, 3+Math.floor(b/5)); r = Math.min(r, en/n/2.15); var L = []; for (i=0;i<n;i++){ var x = A.x0+r+(en-2*r)*(n<2?.5:i/(n-1)), et = Math.max(A.y0+r*.9, 3); L.push([x, 1.9]); ekle({tip:'cik', x:x, y:.4, z:A.z, yuk:et+R()*Math.max(.2, A.y1-r-et)-.4, hiz:.75+R()*.35, r:r}); } S.kutuTakim(L, A.z); }
  else if (tip === 'donen'){ var ck = Math.min(3.6, en/2-r-.2, (A.y1-A.y0)/2-r*.6), cn = b < 7 ? 4 : 5; if (ck < r*1.75){ r = ck/1.75; } var cy = Math.max(ck+r+.4, A.y0+ck+r*.6); oy.donen = {x:or, y:cy, z:A.z, r:ck, h:(.4+Math.min(.45, b*.03))*(R()<.5?1:-1), g:S.carkKoy(or, cy, A.z, ck, cn)}; for (i=0;i<cn;i++) ekle({tip:'donen', faz:i*TAU/cn, x:or, y:cy, z:A.z}); }
  else if (tip === 'araba'){ n = b < 9 ? 3 : 4; var ax = [15, 18, 21, 16.5]; for (i=0;i<n;i++){ var Q = alan(ax[i]), ag = (Q.x1-Q.x0)/2-r-.2; ekle({tip:'araba', x:(Q.x0+Q.x1)/2, y:r+1+(i%2)*1.1, z:Q.z, g:ag, hiz:(.45+R()*.2+Math.min(.35, b*.02))*(i%2?1:-1)}); } }
  else if (tip === 'kalkan'){ n = Math.min(4, 3+Math.floor(b/9)); r = Math.min(r, en/n/2.4); for (i=0;i<n;i++){ var kx = A.x0+r+(en-2*r)*(i/(n-1)), ky = Math.max(A.y0, r+.4)+r*.4+R()*Math.max(.2, Math.min(3.4, A.y1-2*r-.6)); ekle({x:kx, y:ky, z:A.z}); plaka(kx, ky, r*2.3, A.z+2.2, 1+R()*.4+Math.min(.5, b*.02)); } }
  else if (tip === 'balon'){ n = Math.min(5, 3+Math.floor(b/9)); r = Math.min(r, en/n/2.3); for (i=0;i<n;i++) ekle({tip:'balon', x:A.x0+r+.3+(en-2*r-.6)*(i/(n-1)), y:Math.max(A.y0, .4)+r*.5, z:A.z-(i%2)*2, yuk:Math.max(2.4, A.y1-Math.max(A.y0, .4)-r*1.2), hiz:.085+R()*.03+Math.min(.05, b*.0018), faz:i*.37+R()*.2, renk:['kirmizi','mavi','sari'][i%3], r:r}); }
  /* fıçı: vurulunca çevresindeki bütün tahtalar dağılır */
  else if (tip === 'fici'){ var ks = en < 11 ? 1 : 2, fr = Math.min(r, 1.15), fa = fr*2.05; for (i=0;i<ks;i++){ var fx = or+(ks < 2 ? 0 : (i-.5)*en*.52), fy = Math.max(A.y0+.9, 1.2); ekle({tip:'fici', x:fx, y:fy, z:A.z, r:.95, hp:h*.4}); [[-fa,.35],[fa,.35],[0,fa*1.12]].forEach(function(q){ ekle({x:fx+q[0], y:fy+q[1], z:A.z-.4, r:fr, zirh:true, hp:h*3}); }); } }
  /* geçit: iki demir kapının arasındaki boşluk sağa sola kayar */
  else if (tip === 'gecit'){ var gp = Math.max(2.9, 4.4-b*.06), gf = R()*TAU, gz = .6+Math.min(.4, b*.01), gw = en*.62, gh = Math.min(6.4, A.y1*.8), gg = Math.max(1.2, en/2-gp/2-1.6); [-1,1].forEach(function(q){ oy.duvar.push({plaka:true, yan:true, x:or, x0:or+q*(gw+gp)/2, w:gw, h:gh, z:A.z+2.4, g:gg, hiz:gz, faz:gf, y0:0, y1:gh, m:S.kapiKoy(gw, gh, or+q*(gw+gp)/2, A.z+2.4, q)}); }); r = Math.min(r, en/9); for (i=0;i<4;i++) ekle({x:A.x0+r+.4+(en-2*r-.8)*(i/3), y:Math.max(A.y0, .4)+r+R()*Math.max(.3, Math.min(gh-1.4, A.y1-2*r)-Math.max(A.y0, .4)-r), z:A.z}); }
  else if (tip === 'kacak'){ yerler(2, r, R).forEach(function(p){ ekle({tip:'kacak', x:p.x, y:p.y, z:p.z}); }); }
  else if (tip === 'robot'){ var ra = oy.ras = robotAs(b), rn = Math.min(4, 2+Math.floor((ra+1)/2)), at_ = ra < 1 ? 0 : ra < 3 ? 1 : 2, Q1 = alan(15.5), Q2 = alan(23), sol = Math.max(Q1.x0, Q2.x0)+1, sag = Math.min(12.5, Q1.x1, Q2.x1)-1; if (sag-sol < 4){ sag = Math.min(8.5, Q2.x1); sol = Math.max(-6, sag-6); } oy.alan = {x0:sol, x1:sag, z0:Q1.z, z1:Q2.z}; oy.atB = 3.4; var gc = ra < 2 ? 0 : ra < 4 ? 1 : 2;
    for (i=0;i<rn;i++){ var rx = sol+(sag-sol)*((i+.5)/rn); ekle({tip:'robot', atar:i >= rn-at_ ? 1 : 0, tn:i+oy.di, x:rx, y:1.55, z:Q1.z-(i%2)*4-1, r:.98, hp:Math.max(h*1.5, atisGuc()*(ra ? 1.6 : .9)), guc:i >= rn-gc ? 1 : 0, sekil:'yuvarlak', renk:i >= rn-at_ ? 'kirmizi' : 'mavi', hz:1.5+ra*.18+R()*.4, bekR:.3+i*.35}); } }
  else if (tip === 'renk'){ var rk = ['kirmizi','mavi','sari','yesil'], hed = rk[Math.floor(R()*4)], bas = rk.filter(function(x){ return x !== hed; })[Math.floor(R()*3)]; yerler(7, r*.96, R).forEach(function(p, i){ ekle({x:p.x, y:p.y, z:p.z, r:r*.96, renk:i<4?hed:bas}); }); oy.gorev = {tur:'renk', renk:hed}; }
  else if (tip === 'sira'){ var s = []; while (s.length < 4){ var q = 1+Math.floor(R()*Math.min(99, 12+b*3)); if (s.indexOf(q) < 0) s.push(q); } yerler(4, r*1.12, R).forEach(function(p, i){ ekle({x:p.x, y:p.y, z:p.z, r:r*1.12, renk:'mavi', no:s[i]}); }); oy.gorev = {tur:'sira'}; }
  else { yerler(n, r, R).forEach(function(p, i){ var zr = tip === 'zirh' && i%2 === 0; ekle({x:p.x, y:p.y, z:p.z, zirh:zr, hp:zr?h*2.4:h}); }); if (tip === 'altin'){ var A2_ = alan(22.5); ekle({tip:'ray', x:(A2_.x0+A2_.x1)/2, y:A2_.y1-r*.9, z:A2_.z, g:(A2_.x1-A2_.x0)/2-r-.4, hiz:1.15, renk:'altin', altin:true, r:r*.9, hp:h}); S.rayTakim(A2_.x0+.3, A2_.x1-.3, [A2_.y1-r*.9], A2_.z); } }
  if (b >= 20 && !oy.gorev) T.forEach(function(t, i){ if (!t.zirh && t.tip !== 'fici' && t.tip !== 'kacak' && t.tip !== 'robot' && (i+oy.di)%3 === 0){ t.zirh = true; t.hp = t.mhp = t.hp*1.8; S.hedefSil(t); S.hedefKur(t); } });
  T.forEach(function(t){ if (t.guc) t.hp = t.mhp = Math.max(h*3.2, atisGuc()*(5+Math.min(3, (oy.ras-2)*.7))); });
  oy.T = T; oy.hal = 'vur'; gozcuIsaret();
  var g = oy.gorev; mesaj(tip === 'renk' ? 'Yalnız '+AD[g.renk]+' tahtaları vur!' : tip === 'sira' ? 'Küçük sayıdan büyüğe vur!' : {zirh:'Demir kenarlılar daha sağlam!', altin:'Altın tahtayı yakala!', ip:'Sallanan tahtalar!', ray:'Kayan tahtalar! Önüne nişan al.', cik:'Çıkınca vur!', siper:'Duvarın üstünden aşırt!', karma:'Duvarın arkasında da var!', donen:'Dönen çark! Zamanını bekle.', araba:'Kaçan arabalar!', kalkan:'Demir plaka çekilince vur!', balon:'Balonlar kaçmadan vur!', fici:'Kırmızı fıçıyı vur, hepsi dağılsın!', gecit:'Kapının aralığından geçir!', kacak:'Kaçak tahta! 3 kez vur.', robot:oy.ras === 2 && !oy.gucS && (oy.gucS = 1) ? 'Güçlü robot! Roket yetmez, topla da vur.' : oy.ras < 1 ? 'Robotlar kaçıyor! Önlerine nişan al.' : 'Kırmızılar top atıyor! Tankı yana kaçır.'}[tip] || (b === 1 && !oy.di ? (ayar.kum === 'joy' ? 'Sağda parmağını kaydır, nişan al, ATEŞ!' : 'Oklarla namluyu ayarla, ATEŞ!') : 'Hedefleri vur!')+(oy.rz ? ' Rüzgâr '+(oy.rz > 0 ? '▶' : '◀') : ''), g ? 0 : 2800);
}

/* ---------- Boss: çizim ölçüsü 380x400, burada metre ---------- */
function bossKur(h){ var A = alan(20), eski = oy.boss && !oy.boss.dus ? oy.boss : null, d = eski || B_.kur(oy.b, h, 60), en = A.x1-A.x0; if (!eski && oy.b >= 15){ d.top = 0; d.H.forEach(function(q){ q.hp = Math.max(q.hp, atisGuc()*(q.cek ? 8 : 2.2)); d.top += q.hp; }); } d.o = Math.min(.0275, en/440, (A.y1+.4-Math.max(0, A.y0-.7))/430); d.taban = Math.max(0, A.y0-.7)+(d.Q.ucar ? 1.2 : 0); d.G = Math.max(22, Math.min(120, (en-380*d.o)/2/d.o)); d.X = (A.x0+A.x1)/2; d.z = A.z; oy.boss = d; S.bossKoy(d);
  oy.T = d.H.filter(function(q){ return !q.pr || !q.pr.yok; }).map(function(q){ var t = {tip:'boss', q:q, cek:q.cek, r:q.r*d.o*1.08, hp:q.can === undefined ? q.hp : q.can, mhp:q.hp, guc:q.cek && oy.b >= 15 ? 1 : 0, renk:q.cek ? 'sari' : 'kirmizi', sekil:'yuvarlak', sal:0, gel:-1.2, no:'', zirh:q.zirh, x:0, y:0, z:d.z+S.bossOn(d, q)*d.o+.14}; S.hedefKur(t); return t; }); oy.hal = 'vur'; if (!eski) mesaj(d.Q.cag, 2600); }
function bossYer(x, y, pr){ var d = oy.boss, p = B_.yeri(d, pr, x, y); return {x:d.X+(p.x-190)*d.o, y:d.taban+(400-p.y)*d.o}; }
function bossParca(t){ var d = oy.boss, p = t.q.pr, Q = d.Q; S.bossDok(p.no); p.yok = true; var kal = oy.T.filter(function(q){ return !q.cek; }).length;
  if (!kal){ d.asama = 2; d.kt = 0; cal('celik'); mesaj('Kapı açılınca sarı hedefi vur!', 3200); } else if (Q.yuru && Q.yuru.indexOf(p.id) >= 0 && Q.yuru.every(function(k){ return d.p[k].yok; })) mesaj(Q.dus, 2400); else mesaj('Parça koptu! Kalan: '+kal, 1500); }
/* Çekirdeğin canı her üçte bir azaldığında gövdeden parça dökülür ve boss hızlanır */
function bossSars(t){ var d = oy.boss, k = Math.ceil(t.hp/t.mhp*3); if (d.k3 === undefined) d.k3 = 3; if (k < d.k3 && t.hp > 0){ d.k3 = k; d.hk *= 1.14; S.parcala(t.x, t.y+1, t.z+.4, 3, null, 14, .9); S.duman(t.x, t.y, t.z+.6, 5, 2.4, 0xA08B6E, 0, 0, 0, .3); mesaj(k === 2 ? 'Sallanıyor! Devam!' : 'Az kaldı, yıkılıyor!', 1800); } }
function bossYik(){ var d = oy.boss, m = bossYer(190, 200), ilk = !K.bs[d.id], n = B_.odul(oy.b, ilk); d.dus = 1; S.bossYik(); oy.at.forEach(function(s){ S.sandikSil(s.m); }); oy.at = []; cal('buyuk'); K.bs[d.id] = (K.bs[d.id]||0)+1; oy.odul = n; oy.ilk = ilk; kazan(n); for (var i=0;i<9;i++) S.duman(m.x+(rnd()-.5)*330*d.o, m.y+(rnd()-.5)*260*d.o, d.z+1.5, 1, 3, 0xA08B6E, 0, 0, 0, .3); S.altinSac(m.x, m.y, d.z+2); yaz(m.x, m.y+1.6, d.z+2, '+'+n+' altın!', '#F7DF93', true); durakBitti(); mesaj(d.ad+' yıkıldı!'+(ilk ? ' Kupa senin!' : ''), 3000); }
/* Boss arada sandık fırlatır. Zararı yok: tanka ya da yola çarpınca dağılır, havada vurulursa altın verir. */
function bossAdim(dt){ var d = oy.boss; if (!d) return; if (oy.hal === 'vur' && !d.dus){ B_.adim(d, dt); if ((d.atT -= dt) < 0){ d.atT = Math.max(3.4, 6-oy.b*.05)+rnd()*1.2; var u = bossYer(d.Q.at[0], d.Q.at[1]), T = 2.3, yc = 8, hx = (rnd()-.5)*4, hz = -yol-S.tank.olcu.L*.3, uz = d.z+2.2, m = S.sandikKoy(u.x, uz, 1.3); cal('roket'); oy.at.push({m:m, x:u.x, y:u.y, z:uz, vx:(hx-u.x)/T, vy:(1.4+S.yuk(hz)-u.y)/T+yc*T/2, vz:(hz-uz)/T, yc:yc, a:0, r:.95}); if (!oy.atS){ oy.atS = 1; mesaj('Sandık fırlattı! Havada vurursan altın.', 2400); } } } }
function sandikKir(s){ S.sandikSil(s.m); if (s.tur){ S.duman(s.x, s.y, s.z, 4, 1.5, S.topRenk()); return; } S.parcala(s.x, s.y, s.z, .9, '#D2A566', 12, .8); S.duman(s.x, s.y, s.z, 2, 1.1); }
function sandikta(m, x0, y0, z0){ for (var i=0;i<oy.at.length;i++){ var s = oy.at[i], dx = m.x-x0, dy = m.y-y0, dz = m.z-z0, k = Math.max(0, Math.min(1, ((s.x-x0)*dx+(s.y-y0)*dy+(s.z-z0)*dz)/(dx*dx+dy*dy+dz*dz||1))); if (Math.hypot(x0+dx*k-s.x, y0+dy*k-s.y, z0+dz*k-s.z) < s.r+m.r){ var n = 6+Math.min(24, Math.floor(oy.b/2)); oy.at.splice(i, 1); sandikKir(s); cal('kir'); kazan(n); yaz(s.x, s.y+1, s.z, 'Havada! +'+n, '#F7DF93', true); if (m.t === 'top' && !m.say){ m.say = 1; if (m.say0) oy.isabet++; } return true; } } return false; }
/* Fıçı: çevresindeki tahtaları birden dağıtır */
function patla(t){ cal('buyuk'); S.duman(t.x, t.y, t.z+.6, 7, 3, 0xA8A296, 0, 0, 0, .34); S.parcala(t.x, t.y, t.z+.3, 1.2, '#9C3B2C', 14, 1); oy.T.slice().forEach(function(q){ if (q.tip !== 'fici' && Math.hypot(q.x-t.x, q.y-t.y) < 3.9) vur(q, 1e6, false, false); }); mesaj('Hepsi birden dağıldı!', 1600); }
/* Kaçak tahta: vurulunca başka yere kayar */
function kacir(t){ var L = yerler(6, t.r, rnd).filter(function(p){ return Math.hypot(p.x-t.bx, p.y-t.by) > 3 && !oy.T.some(function(q){ return q !== t && Math.hypot(p.x-(q.nx === undefined ? q.bx : q.nx), p.y-(q.ny === undefined ? q.by : q.ny)) < 2.8; }); })[0]; if (L){ t.nx = L.x; t.ny = L.y; } }
function devKur(h, R, plaka){ var tip = DEVS[(oy.b-1)%DEVS.length], Q = C.DEV[tip], A = alan(19), py = Q.don ? 344 : 400, taban = Math.max(0, A.y0-.7), o = Math.min(.0285, (A.x1-A.x0)/(Q.asili ? 450 : 392), (A.y1+(Q.asili ? 2.4 : .5)-taban)/(Q.asili ? 440 : py)); if (Q.asili) taban = Math.max(taban+.5, 1.6); o = Math.max(.015, o);
  var mx = (A.x0+A.x1)/2, on = S.devKur(tip, o, mx, taban, A.z); oy.dev = {tip:tip, o:o, x:mx, y:taban, z:A.z, don:Q.don, asili:Q.asili, aci:0, dus:0, pv:Q.don ? 172 : 200};
  oy.T = Q.P.map(function(p, i){ var son = i === Q.P.length-1, t = {tip:'dev', son:son, kilit:son, px:p[0], py:p[1], r:p[2]*o*1.06, hp:son?h*3.2:h*1.5, mhp:son?h*3.2:h*1.5, renk:son?'sari':'kirmizi', sekil:'yuvarlak', sal:0, gel:-1.5, no:'', zirh:!son && oy.b > 5 && i%2 === 0, x:0, y:0, z:A.z+on+.25}; S.hedefKur(t); return t; });
  if (oy.b >= 3) plaka(mx, taban+250*o, 128*o, A.z+on+2.6, .8+Math.min(.6, oy.b*.03));
  oy.hal = 'vur'; mesaj(Q.ad+'! Önce kırmızı hedefler.', 3000); }
function hedefYeri(t, dt){ var d = oy.dev;
  t.gel = Math.min(1, t.gel+dt*2.2); t.sal *= Math.exp(-dt*5);
  if (t.tip === 'dev'){ var x = (t.px-190)*d.o, y = (t.py-d.pv)*d.o, s = Math.sin(d.aci), k = Math.cos(d.aci); t.x = d.x+x*k-y*s; t.y = d.y+(400-d.pv)*d.o-(x*s+y*k); t.don = -d.aci; t.vur = !t.kilit; return; }
  if (t.tip === 'boss'){ var B = oy.boss, q = t.q, w = bossYer(q.px, q.py, q.pr); t.x = w.x; t.y = w.y; t.don = -B.ba; q.can = t.hp; t.vur = !t.cek || (B.asama === 2 && B.kapi > .55); return; }
  var u = z*t.hiz+t.faz; t.vur = t.gel > .6;
  if (t.tip === 'balon'){ u = (z*t.hiz+t.faz)%1; t.k = Math.max(0, Math.min(1, u*9, (1-u)*9)); t.x = t.bx+Math.sin(z*.8+t.faz*9)*.3; t.y = t.by+u*t.yuk; t.vur = t.vur && t.k > .5; return; }
  if (t.tip === 'robot'){ robotAdim(t, dt); return; }
  if (t.tip === 'kacak'){ if (t.nx !== undefined){ var kk = 1-Math.exp(-dt*5); t.bx += (t.nx-t.bx)*kk; t.by += (t.ny-t.by)*kk; t.vur = t.vur && Math.hypot(t.nx-t.bx, t.ny-t.by) < .15; } t.x = t.bx; t.y = t.by; return; }
  if (t.tip === 'donen'){ var q = oy.donen, a = z*q.h+t.faz; t.x = q.x+Math.cos(a)*q.r; t.y = q.y+Math.sin(a)*q.r; }
  else if (t.tip === 'ray' || t.tip === 'araba'){ t.x = t.bx+Math.sin(u)*t.g; t.y = t.by; }
  else if (t.tip === 'ip'){ t.a = Math.sin(u)*.42; t.x = t.bx+Math.sin(t.a)*t.ip; t.y = t.by-Math.cos(t.a)*t.ip; }
  else if (t.tip === 'cik'){ var p = Math.max(0, Math.min(1, .5+Math.sin(u)*1.15)); p = p*p*(3-2*p); t.c = p; t.y = t.by+p*t.yuk; t.x = t.bx; t.vur = p > .35; }
  else { t.x = t.bx; t.y = t.by; } }
/* Robot: gideceği yere sürer, biraz bekler, yer değiştirir. Vurulunca hızla kaçar. Atıcı olan durup kolunu kaldırır, sonra atar. */
function robotYer(t){ var A = oy.alan, en = null, eu = -1; for (var i=0;i<7;i++){ var x = A.x0+rnd()*(A.x1-A.x0), wz = A.z0-rnd()*(A.z0-A.z1), u = Math.min(6, Math.hypot(x-t.bx, wz-t.z))*.6; oy.T.forEach(function(q){ if (q !== t && q.tip === 'robot') u = Math.min(u, Math.hypot(x-(q.wx === undefined ? q.bx : q.wx), (wz-(q.wz === undefined ? q.z : q.wz)))-1.6); }); if (u > eu){ eu = u; en = [x, wz]; } } t.wx = en[0]; t.wz = en[1]; }
function robotAdim(t, dt){ t.vur = t.gel > .5; t.vx = t.vz = 0; t.y = t.by; t.kos = Math.max(0, (t.kos||0)-dt); if (oy.hal !== 'vur' || oy.tamir > 0){ t.kolA = (t.kolA||0)*Math.exp(-dt*4); t.x = t.bx; return; }
  if (t.sarj > 0){ t.sarj -= dt; t.kolA += (1-t.kolA)*(1-Math.exp(-dt*3)); if (t.sarj <= 0) robotAt(t); }
  else { t.kolA = (t.kolA||0)*Math.exp(-dt*2.5); if (t.bekR > 0) t.bekR -= dt; else { if (t.wx === undefined) robotYer(t); var dx = t.wx-t.bx, dz = t.wz-t.z, l = Math.hypot(dx, dz), h = t.hz*(t.kos ? 1.8 : 1); if (l < .15){ t.wx = undefined; t.bekR = .5+rnd()*.9; } else { h = Math.min(h, l*3+.3); t.vx = dx/l*h; t.vz = dz/l*h; t.bx += t.vx*dt; t.z += t.vz*dt; var a = Math.atan2(dx, dz); if (Math.cos(a-(t.ay||0)) < 0) a += Math.PI; var f = a-(t.ay||0); t.ay = (t.ay||0)+Math.atan2(Math.sin(f), Math.cos(f))*(1-Math.exp(-dt*5)); } } }
  oy.T.forEach(function(q){ if (q === t || q.tip !== 'robot') return; var ax = t.bx-q.bx, l = (t.guc || q.guc ? 3 : 2.5)-Math.abs(ax); if (l > 0) t.bx = Math.max(oy.alan.x0, Math.min(oy.alan.x1, t.bx+((ax || oy.T.indexOf(t)-oy.T.indexOf(q)) > 0 ? 1 : -1)*Math.min(l, 1)*dt*2.2)); });
  t.eg = (t.eg||0)+(-t.vx*.03-(t.eg||0))*(1-Math.exp(-dt*5)); t.x = t.bx; }
/* Atış sırası: aynı anda tek robot hazırlanır, araları açık kalır */
function robotSira(dt){ if (oy.tip !== 'robot' || oy.hal !== 'vur' || oy.tamir > 0) return; if ((oy.atB -= dt) > 0) return; var L = oy.T.filter(function(t){ return t.atar && !(t.sarj > 0) && !t.kos && t.gel >= 1; }); if (!L.length) return; var t = L[Math.floor(rnd()*L.length)]; t.sarj = 1.3; t.kolA = t.kolA||0; oy.atB = Math.max(3, 5.4-oy.ras*.42)+rnd(); }
function robotAt(t){ var n = oy.ras >= 5 && rnd() < .5 ? 2 : 1, O = S.tank.olcu, T = Math.max(1.9, 2.7-oy.ras*.14), yc = 7.5; cal('havan'); t.bekR = .5; for (var i=0;i<n;i++){ var hx = Math.max(-YM, Math.min(YM, yan+(oy.ras >= 3 ? yanH*.35 : 0)+(n > 1 ? (i ? 1 : -1)*(O.en+.7) : 0))), hz = -yol-O.L*.25, x = t.x+.9, y = 2.3, wz = t.z+.6; S.duman(x, y, wz, 2, .7, 0xB9B9B4); oy.at.push({tur:'top', m:S.topAl(), x:x, y:y, z:wz, vx:(hx-x)/T, vy:(O.yuk*.55+S.yuk(hz)-y)/T+yc*T/2, vz:(hz-wz)/T, yc:yc, a:0, r:.72, hx:hx, hz:hz, t:0, T:T}); } }
/* Kalkan: 3 isabette biter, tank kısa bir süre tamir olur. Altın, bölüm ve durak yerinde kalır. */
var TAMIR = 3;
function isabetAl(s){ if (oy.tamir > 0) return; oy.kal--; cal('yumus'); S.duman(s.x, s.y, s.z, 5, 1.7, S.topRenk(), 0, .4, .4, .5); if (oy.kal <= 0){ oy.tamir = TAMIR; tuslarBirak(); mesaj('Kısa tamir! Altınların duruyor.', TAMIR*1000); } else mesaj('Kalkan: '+oy.kal+' kaldı. Yana kaç!', 1500); }
/* Uçan sandık ve toplar. Zararsız yere düşer ya da havada vurulur. */
function atAdim(dt){ for (var i=oy.at.length-1;i>=0;i--){ var s = oy.at[i], O = S.tank.olcu; s.vy -= s.yc*dt; s.x += s.vx*dt; s.y += s.vy*dt; s.z += s.vz*dt; s.a += dt*1.2; s.m.position.set(s.x, s.y, s.z); s.m.rotation.set(s.a, .5, s.a*.6); var ustte = Math.abs(s.x-yan) < O.en+(s.tur ? .25 : 0) && s.z > -yol-O.L*.6;
    if (s.tur){ s.t += dt; if (ustte && s.y < O.yuk+tyk+.2){ isabetAl(s); S.sandikSil(s.m); oy.at.splice(i, 1); } else if (s.y < S.yuk(s.z)+.35){ S.duman(s.x, s.y, s.z, 3, 1.3, S.topRenk()); S.sandikSil(s.m); oy.at.splice(i, 1); if (!s.say && Math.abs(s.hx-yan) < O.en+2.4){ oy.kac = (oy.kac||0)+1; if (oy.kac === 1) mesaj('Kaçtın! Çok iyi.', 1300); } } continue; }
    if (s.y < S.yuk(s.z)+(ustte ? O.yuk*.8 : .5)){ sandikKir(s); cal('kir'); oy.at.splice(i, 1); } }
  var L = oy.at.filter(function(s){ return s.tur; }); for (i=0;i<4;i++){ var q = L[i]; S.halka(i, q ? q.hx : 0, q ? q.hz : 0, q ? Math.min(1, q.t*2.2) : 0); } }

/* ---------- Dronlar ---------- */
var F = S.filo, drn = {}, HE = vek(), BA = vek();
var GAD = {dik:'tahtalar', ray:'kayan tahtalar', siper:'duvar', ip:'sallanan tahtalar', cik:'çıkan tahtalar', renk:'renkli tahtalar', donen:'dönen çark', zirh:'demir tahtalar', kalkan:'demir plakalar', sira:'sayılı tahtalar', araba:'kaçan arabalar', altin:'altın tahta', karma:'duvar', balon:'balonlar', fici:'fıçılar', gecit:'kayan kapı', kacak:'kaçak tahta', robot:'robotlar', dev:'dev tahta', boss:'BOSS'};
function dronBas(){ var O = S.tank.olcu; drn = {lzT:3, sT:0, slot:0, g:0, bm:'esle', bmT:0, yuk:1}; ['sl','bd'].forEach(function(k, i){ if (F.L[k]) F.birak(F.L[k], yan+(i ? 1 : -1)*(O.en+1.4), O.tepe+1, -yol+1); }); if (F.L.bd) F.L.bd.bomba.visible = true; F.lazerKapa(); }
/* Gözcülük: ilk bölümlerde üç durakta bir, sonra iki durakta bir, 20. bölümden sonra her durakta öne uçar */
function gozcuMu(b, di){ return !!F.L.sl && (b >= 20 || di%(b < 10 ? 3 : 2) === (b < 10 ? 1 : 0)); }
function gozcuIsaret(){ if (!oy.gz) return; var L = oy.T.filter(function(t){ return t.tip !== 'fici' && !t.kilit && !t.cek && (!oy.gorev || oy.gorev.tur !== 'renk' || t.renk === oy.gorev.renk); }); L.sort(function(a, b){ return (b.atar||0)-(a.atar||0) || b.hp-a.hp; }); L.slice(0, oy.b < 12 ? 1 : oy.b < 25 ? 2 : 3).forEach(function(t){ t.isr = 1; }); }
function dronAdim(dt){ var O = S.tank.olcu, d = F.L.sl, e = F.L.bd, ty = S.yuk(-yol), hedefli = oy.hal === 'vur' && z-oy.sonAt < 6;
  S.isaret(oy.hal === 'vur' ? oy.T.filter(function(t){ return t.isr; }) : [], z);
  if (d){ var t = drn.he; if (!t || t.hp <= 0 || !istenen(t) || (drn.heT -= dt) < 0){ var L = hedefli ? yakin(d.p.x, d.p.y, d.p.z) : []; t = drn.he = L.length ? L[Math.min(L.length-1, Math.floor(rnd()*2))] : null; drn.heT = 4+rnd()*2; drn.yn = rnd() < .5 ? -1 : 1; }
    var top = K.dn.lz >= 2 && oy.at.filter(function(s){ return s.tur && s.t > .25 && s.t < s.T-.5 && Math.abs(s.hx-yan) < O.en+.4; })[0];
    if ((drn.sT -= dt) < 0){ drn.sT = 3+rnd()*3; drn.slot = Math.floor(rnd()*3); }
    if (oy.hal === 'git' && oy.gz){ /* önden uçar, durak yerini tarar */ HE.set(Math.sin(z*.8)*5, 5.2+Math.sin(z*.5), -oy.sx-9); BA.set(Math.sin(z*1.3)*9, 1, -oy.sx-19); if (!oy.gzS && Math.abs(d.p.z-HE.z) < 6){ oy.gzS = 1; mesaj('Gözcü dron gördü: önde '+GAD[oy.D[oy.di]]+' var!', 2600); } F.uc(d, HE, BA, 17, dt, z, oy.rz); }
    else if (hedefli && t){ var u = 8.2+Math.sin(z*.5)*1.2; HE.set(t.x+drn.yn*(3.2+Math.sin(z*.7)*1.6), Math.max(3.2, Math.min(9, t.y+1.8+Math.sin(z*.9)*.7)), t.z+u); BA.set(t.x, t.y, t.z); F.uc(d, HE, BA, 12, dt, z, oy.rz); }
    else { var s = [[-O.en-1.4, O.tepe+.7, .4], [-O.en-1.9, O.tepe+1.5, -3.4], [-.5, O.tepe+2.3, -2.2]][drn.slot]; HE.set(yan+s[0], ty+s[1], -yol+s[2]); BA.set(yan+Math.sin(z*.6)*5, 2, -yol-16); F.uc(d, HE, BA, 14, dt, z, oy.rz); }
    if (hedefli && t && (drT -= dt) < 0 && d.p.distanceTo(BA) < 15 && !(drn.lzS > 0)){ drT = 1.9-.3*K.pr.rd; var q = F.namlu(d, V3), w = D3.set(t.x-q.x, t.y-q.y, t.z-q.z).normalize(); mer.push({t:'dr', g:S.mermiAl('dr'), x:q.x, y:q.y, z:q.z, vx:w.x*42, vy:w.y*42, vz:w.z*42, r:.15, h:hasar(K.nm)*.55, om:1}); }
    /* lazer: 2. seviyeden sonra tanka gelen topu da havada eritir */
    if (K.dn.lz){ drn.lzT -= dt; if (!(drn.lzS > 0) && drn.lzT < 0 && oy.hal === 'vur' && (top || (hedefli && t))){ drn.lzS = drn.lzB = top ? .75 : 1.3; drn.lzH = top || t; cal('lazer'); }
      if (drn.lzS > 0){ var lh = drn.lzH, son = lh.tur ? oy.at.indexOf(lh) < 0 : lh.hp <= 0 || oy.hal !== 'vur'; if (!son){ drn.lx = lh.x; drn.ly = lh.y; drn.lz = lh.z+(lh.tur ? 0 : .15); } else if (drn.lzS > .3) drn.lzS = .3; drn.lzS -= dt; F.lazer(d, drn.lx, drn.ly, drn.lz, Math.min(1, (drn.lzB-drn.lzS)/.3, drn.lzS/.3)); if (!son && drn.lzS <= .3 && !drn.lzV){ drn.lzV = 1; if (lh.tur){ oy.at.splice(oy.at.indexOf(lh), 1); S.sandikSil(lh.m); S.duman(lh.x, lh.y, lh.z, 3, 1.1, S.topRenk()); yaz(lh.x, lh.y+1, lh.z, 'Dron korudu!', '#fff'); } else { S.duman(lh.x, lh.y, lh.z+.3, 2, .8, 0x8A8A86); vur(lh, hasar(K.nm)*(.8+K.dn.lz*.5), false, false); } } if (drn.lzS <= 0){ drn.lzV = 0; drn.lzT = 7-K.dn.lz*1.1; F.lazerKapa(); } } } }
  if (e){ drn.bmT = Math.max(0, drn.bmT-dt); var bh = drn.bh; if (drn.bm === 'git'){ if (oy.hal !== 'vur') drn.bm = 'esle'; else { if (!bh || bh.hp <= 0 || !oy.T.includes(bh)) bh = drn.bh = bombaHedef(); if (!bh) drn.bm = 'esle'; else { HE.set(bh.x, Math.min(12, Math.max(6, bh.y+4)), bh.z+.7); BA.set(bh.x, 0, bh.z-6); F.uc(e, HE, BA, 19, dt, z, 0); drn.bs += dt; var yk = Math.hypot(e.p.x-bh.x, e.p.z-bh.z-.7); if ((yk < .9 && Math.hypot(e.v.x, e.v.z) < 4) || drn.bs > 4){ drn.bm = 'esle'; e.bomba.visible = false; cal('tik'); mer.push({t:'bm', g:S.mermiAl('bm'), x:e.p.x, y:e.p.y-.5, z:e.p.z, vy:-1, ty:bh.y, he:bh, h:hasar(K.nm)*2.6, r:.3}); } } } }
    if (drn.bm !== 'git'){ HE.set(yan+O.en*.4+Math.sin(z*.35)*1.3, ty+O.tepe+1.5+Math.sin(z*.6)*.3, -yol-1.6+Math.cos(z*.35)*.9); BA.set(yan, 2, -yol-18); F.uc(e, HE, BA, 15, dt, z, oy.rz); if (!e.bomba.visible && drn.bmT < 1) e.bomba.visible = true; } } }
function bombaHedef(){ var L = oy.T.filter(istenen), en = null, p = -1; L.forEach(function(a){ var s = L.filter(function(b){ return uzak3(a, b.x, b.y, b.z) < 5.2; }).length+(a.atar ? .5 : 0); if (s > p){ p = s; en = a; } }); return en; }
function bombaAt(){ if (!K.dn.bd || !oy || oy.hal !== 'vur' || oy.tamir > 0 || drn.bmT > 0 || drn.bm === 'git') return; var h = bombaHedef(); if (!h) return; drn.bh = h; drn.bm = 'git'; drn.bs = 0; drn.bmT = drn.bmM = 11-1.6*K.pr.rd; cal('roket'); }

/* Şu an vurulması istenen tahtalar (roket, dron ve makineli de buna uyar) */
function istenen(t){ if (!t.vur || t.hp <= 0) return false; var g = oy.gorev; if (!g) return true; if (g.tur === 'renk') return t.renk === g.renk; return t.no === Math.min.apply(null, oy.T.map(function(q){ return q.no; })); }

/* ---------- Vurma ---------- */
var RENK3 = {kirmizi:'#B23A30', mavi:'#2F6A9E', sari:'#D9A32B', yesil:'#4C8A4A', altin:'#E2B23C'};
function vur(t, h, tam, anaMi){
  if (t.kilit){ cal('celik'); t.sal = .5; if (anaMi) mesaj('Önce kırmızı hedefler!', 1300); return false; }
  if (t.cek && !t.vur){ cal('celik'); if (anaMi) mesaj('Kapı açılınca vur!', 1200); return false; }
  if (!istenen(t)){ t.sal = 1; if (anaMi){ cal('yanlis'); if (oy.gorev) mesaj(oy.gorev.tur === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : 'Önce daha küçük sayı var.', 0); } return false; }
  if (t.isr && anaMi) h *= K.pr.rd > 1 ? 1.5 : 1.3;
  if (t.guc && !anaMi){ var tb_ = t.mhp*GUCT; if (t.hp <= tb_){ cal('celik'); t.sal = .4; if (h > hasar(K.nm)*.8 && !(oy.gucT > z)){ oy.gucT = z+3; mesaj('Zırhı indi! Şimdi topla bitir.', 1600); } return false; } h = Math.min(h, t.hp-tb_); }
  if (t.tip === 'robot' && (t.guc ? anaMi && tam : anaMi || h >= hasar(K.nm)*.5)){ t.kos = 1.1; t.sarj = 0; t.bekR = 0; robotYer(t); }
  t.hp -= t.tip === 'kacak' ? t.mhp*(h < hasar(K.nm)*.8 ? .04 : tam ? .5 : .34) : h*(tam ? 1.5 : 1); t.sal = 1; oy.hasar += h;
  if (tam && anaMi){ oy.tam++; K.tm++; yaz(t.x, t.y+t.r+.3, t.z, 'Tam isabet!', '#fff'); cal('tam'); kazan(1); }
  if (t.hp <= .001){ kir(t); return true; }
  cal('tik'); S.parcala(t.x, t.y, t.z+.3, t.r*.6, null, 4, .7); if (t.cek) bossSars(t); if (t.tip === 'kacak' && h >= hasar(K.nm)*.8) kacir(t); return true; }
function kazan(n){ oy.para += n; K.kz += n; }
function kir(t){ t.hp = 0; oy.T.splice(oy.T.indexOf(t), 1); K.th++; oy.kirik++; cal('kir'); var b = oy.b, n = Math.round((t.altin ? 16 : t.son ? 14 : t.tip === 'kacak' ? 10 : t.tip === 'robot' ? (t.guc ? 22 : t.atar ? 12 : 8) : t.tip === 'boss' ? 8 : t.tip === 'fici' ? 2 : t.zirh ? 6 : 3)*(1+Math.min(b-1, 40)*.075)); kazan(n); yaz(t.x, t.y, t.z, '+'+n, '#F7DF93', true);
  if (t.tip === 'robot') S.robotDagil(t.x, t.y, t.z); S.hedefSil(t); S.parcala(t.x, t.y, t.z+.2, t.r, RENK3[t.renk], t.son ? 14 : 18, 1); S.duman(t.x, t.y, t.z+.4, 3, t.r*1.1, 0xA08B6E, 0, 0, 0, .3);
  if (t.tip === 'fici') patla(t); if (oy.hal !== 'vur') return;
  if (t.tip === 'boss'){ if (t.cek) bossYik(); else bossParca(t); }
  else if (t.tip === 'dev'){ if (t.son) devYik(); else if (oy.T.length === 1){ var s = oy.T[0]; s.kilit = false; cal('celik'); S.parcala(s.x, s.y, s.z+.3, s.r, '#6a727a', 8, .8); mesaj('Kapak düştü! Ortayı vur!', 2600); } }
  else if (!oy.T.some(function(q){ return q.tip !== 'fici' && (!oy.gorev || oy.gorev.tur !== 'renk' || q.renk === oy.gorev.renk); })) durakBitti(); }
function devYik(){ var d = oy.dev; d.dus = 1; cal('buyuk'); S.devYik(); for (var i=0;i<9;i++) S.duman(d.x+(rnd()-.5)*330*d.o, d.y+rnd()*rnd()*300*d.o, d.z+1.5, 1, 3, 0xA08B6E, 0, 0, 0, .3); durakBitti(); mesaj(C.DEV[d.tip].ad+' yıkıldı!', 2600); }
function durakBitti(){ if (oy.tip === 'robot') K.dn.rb++; oy.kal = Math.min(kalkM(), oy.kal+1); oy.tamir = 0; oy.at = oy.at.filter(function(s){ if (!s.tur) return true; sandikKir(s); return false; }); oy.T.forEach(function(q){ q.git = 1; }); oy.gidenler = oy.T; oy.T = []; oy.hal = 'bitti'; oy.bek = oy.tip === 'boss' ? 3.8 : oy.tip === 'dev' ? 3 : 1.5; tekAt = false; S.nisanCiz(null); S.takimGit(); if (oy.tip !== 'dev' && oy.tip !== 'boss') mesaj(['Durak temiz!','Harika atış!','Hepsi kırıldı!','İleri!'][oy.di%4], 1200); kaydet(); }

/* Uçan yazılar: sayfa öğesi, 8 tane döner */
var YZ = [], yzS = 0; for (var yi=0;yi<8;yi++){ var ye = document.createElement('div'); ye.className = 'uc'; document.body.appendChild(ye); YZ.push({e:ye, om:0}); }
function yaz(x, y, wz, m, r, b){ var q = YZ[yzS++%8]; q.x = x; q.y = y; q.z = wz; q.om = 1.1; q.e.textContent = m; q.e.style.color = r; q.e.style.fontSize = b ? 'clamp(24px,4.6vmin,38px)' : 'clamp(18px,3.4vmin,28px)'; }
function yazAdim(dt){ YZ.forEach(function(q){ if (q.om <= 0) return; q.om -= dt; if (q.om <= 0 || ekran !== 'oyun'){ q.om = 0; q.e.style.opacity = 0; return; } q.y += dt*1.5; var e = S.ekran(q.x, q.y, q.z); q.e.style.opacity = Math.min(1, q.om*1.6); q.e.style.transform = 'translate(-50%,-50%) translate('+e.x.toFixed(1)+'px,'+e.y.toFixed(1)+'px)'; }); }

/* ---------- Nişan ve ateş ---------- */
/* Atış yönü: tankın eğimi + kule + namlu ne gösteriyorsa o */
function namluYon(){ var T = S.tank; T.ucu(V3); T.mili(B3); return D3.copy(V3).sub(B3).normalize(); }
function atesEt(){ var d = namluYon(), u = V3; mer.push({t:'top', g:S.mermiAl(K.sl.ry ? 'ry' : 'top'), x:u.x, y:u.y, z:u.z, vx:d.x*TOP, vy:d.y*TOP, vz:d.z*TOP, r:.2+K.gv*.05, h:atisGuc()*vurK(), del:!!K.sl.ry, v:[], om:4.5, is:0, iz:[], say0:oy.hal === 'vur'}); oy.sonAt = z; if (oy.hal === 'vur') oy.atis++; geri = .32; dolu = bekle(K.hz)*(tp(4) ? .82 : 1); S.duman(u.x, u.y, u.z-.2, 4, .5+K.gv*.09, 0xB9B9B4, d.x*4, d.y*4+.4, d.z*4, .4); cal('top'); }
/* Nişan yolu: ilk bölümlerde merminin yolunun tamamı, sonra giderek kısalan başı görünür */
function nisanBoy(b){ return b <= 2 ? 3.2 : b <= 5 ? .8 : b <= 9 ? .55 : .36; }
function yolIzi(){ var d = namluYon(), x = V3.x, y = V3.y, wz = V3.z, vx = d.x*TOP, vy = d.y*TOP, vz = d.z*TOP, L = [], bo = Math.min(3.2, nisanBoy(oy.b)*(oy.gz ? 1.6 : 1)*(gZor('col') ? .6 : 1)*(1+.22*K.pr.pj+(tp(2) ? .5 : 0))); for (var t=0;t<bo && L.length<180;){ for (var i=0;i<3;i++){ var z0 = wz, y0 = y, x0 = x; vy -= YC/60; vx += oy.rz*RUZ/60; x += vx/60; y += vy/60; wz += vz/60; t += 1/60; if (y < S.yuk(wz) || duvarda(x0, y0, z0, x, y, wz)) return L; } L.push(x, y, wz); } return L; }
/* Bu adımda önünden geçilen siper ya da plaka */
function duvarda(x0, y0, z0, x, y, wz){ var L = oy.duvar; if (oy.hal !== 'vur') return null; for (var i=0;i<L.length;i++){ var d = L[i]; if (z0 < d.z || wz > d.z || z0 === wz) continue; var k = (z0-d.z)/(z0-wz), px = x0+(x-x0)*k, py = y0+(y-y0)*k; if (Math.abs(px-d.x) < d.w/2+.1 && py < d.y1 && py > d.y0) return d; } return null; }
function seri(t){ oy.seri = (oy.seri||0)+1; if (oy.seri%3 === 0){ var n = Math.min(8, oy.seri/3+1); kazan(n); yaz(t.x, t.y+t.r+1.2, t.z, 'Üst üste '+oy.seri+'! +'+n, '#F7DF93', true); } }
function uzak3(a, x, y, wz){ return Math.hypot(a.x-x, a.y-y, (a.z-wz)*.6); }
function yakin(x, y, wz){ var L = oy.T.filter(istenen); L.sort(function(a, b){ return uzak3(a,x,y,wz)-uzak3(b,x,y,wz); }); return L; }
function roketAt(){ if (!K.sl.rk || rkT > 0 || (oy && oy.tamir > 0) || !oy || oy.hal !== 'vur') return; var L = yakin(0, 2, -yol-UZAK); if (!L.length) return; rkT = 9; cal('roket'); for (var i=0;i<4;i++){ var u = S.tank.rkUcu(V3), s = i%2 ? 1 : -1; mer.push({t:'rk', bek:i*.14, x:u.x+s*.3, y:u.y, z:u.z, vx:s*(2+i), vy:11+i*.8, vz:-7, he:L[i%L.length], h:hasar(K.nm)*1.2, r:.3, om:4}); } }
function havanAt(){ if (!K.sl.hv || hvT > 0 || (oy && oy.tamir > 0) || !oy || oy.hal !== 'vur') return; var L = oy.T.filter(istenen); if (!L.length) return; var en = null, p = -1; L.forEach(function(a){ var s = L.filter(function(b){ return uzak3(a, b.x, b.y, b.z) < 4.6; }).length; if (s > p){ p = s; en = a; } }); hvT = 12; cal('havan'); var u = S.tank.hvUcu(V3); S.duman(u.x, u.y, u.z, 3, .8, 0xB9B9B4, 0, 1.5, 0, .4); mer.push({t:'hv', g:S.mermiAl('hv'), x:u.x, y:u.y, z:u.z, x0:u.x, y0:u.y, z0:u.z, x1:en.x, y1:en.y, z1:en.z, he:en, p:0, h:hasar(K.nm)*2, r:.4}); }
/* Bu karede geçilen yol üstündeki ilk tahta. İstenmeyen tahta mermiyi durdurmaz, yalnız sallanır: yoksa arkasındaki vurulamazdı. */
function carp(m, x0, y0, z0){ var en = null, ek = 2; oy.T.forEach(function(t){ if (t.gel < .3 || (t.cek && oy.boss.asama < 2) || (t.tip === 'balon' && t.k < .5) || (t.tip === 'cik' && t.c < .3) || (m.v && m.v.indexOf(t) >= 0)) return; if (!istenen(t) && m.t !== 'top') return; var dz = z0-m.z; /* dik inen mermi ince tahtayı sıyırıp geçmesin: ortasına yakın geçen de vurur */ var kr = t.r*(oy.tip === 'siper' || oy.tip === 'karma' ? 1.15 : .9); if (m.t === 'top' && Math.hypot(m.x-t.x, m.y-t.y, m.z-t.z) < kr && ek > 1){ ek = 1; en = t; m.dx = t.r; return; } if (dz <= 0) return; var k = (z0-t.z)/dz; if (k < 0 || k > 1 || k >= ek) return; var x = x0+(m.x-x0)*k, y = y0+(m.y-y0)*k, d = Math.hypot(x-t.x, y-t.y); if (d < t.r+m.r*.6){ ek = k; en = t; m.dx = d; m.cx = x; m.cy = y; } }); return en; }
function mermiler(dt){ for (var i=mer.length-1;i>=0;i--){ var m = mer[i], x0 = m.x, y0 = m.y, z0 = m.z, bit = false;
  if (m.t === 'top' || m.t === 'mk' || m.t === 'dr'){ if (m.t !== 'dr'){ m.vy -= YC*dt; m.vx += oy.rz*RUZ*dt; } m.x += m.vx*dt; m.y += m.vy*dt; m.z += m.vz*dt; if (m.iz && (m.in = (m.in||0)+1)%3 === 0) m.iz.push(m.x, m.y, m.z); if (oy.at.length && sandikta(m, x0, y0, z0)){ if (m.g) m.g.visible = false; mer.splice(i, 1); continue; } var t = oy.hal === 'vur' && carp(m, x0, y0, z0);
    if (t){ if (m.t === 'top'){ var tam = m.dx < t.r*.2, is = istenen(t) || t.cek; if (vur(t, m.h, tam, true) && !m.say){ m.say = 1; if (m.say0) oy.isabet++; seri(t); } if (m.del || !is) m.v.push(t); else bit = true; } else { vur(t, m.h, false, false); bit = true; } }
    if (!bit && m.t !== 'dr'){ var w = duvarda(x0, y0, z0, m.x, m.y, m.z); if (w){ bit = true; if (m.t === 'top'){ cal(w.plaka ? 'celik' : 'tik'); S.parcala(m.x, m.y, w.z+.4, .5, w.plaka ? '#8b939a' : '#cbb58a', 5, .7); S.duman(m.x, m.y, w.z+.5, 3, .8); if (!w.plaka && (oy.dv = (oy.dv||0)+1)%4 === 0) mesaj('Namluyu iyice kaldır ya da GERİ ile uzaklaş!', 2200); } } }
    if (m.t === 'top' && (m.is -= dt) < 0){ m.is = .03; S.duman(m.x, m.y, m.z+.4, 1, .3, 0xC4C2BA, 0, 0, 0, .22); }
    var yy = S.yuk(m.z); if (m.y < yy+.1){ bit = true; if (m.t === 'top') S.duman(m.x, yy+.2, m.z, 3, .9); } if ((m.om = (m.om||1.1)-dt) < 0) bit = true; if (bit && m.t === 'top'){ if (!m.say && m.say0) oy.seri = 0; oy.iz = m.iz; } }
  else if (m.t === 'rk'){ if ((m.bek -= dt) > 0) continue; if (!m.g) m.g = S.mermiAl('rk'); m.om -= dt; if (!m.he || m.he.hp <= 0) m.he = yakin(m.x, m.y, m.z)[0]; if (m.he){ var dx = m.he.x-m.x, dy = m.he.y-m.y, dz = m.he.z+.2-m.z, l = Math.hypot(dx, dy, dz)||1, k = 1-Math.exp(-dt*(4.5-m.om)*1.9); m.vx += (dx/l*21-m.vx)*k; m.vy += (dy/l*21-m.vy)*k; m.vz += (dz/l*21-m.vz)*k; if (l < m.he.r*.8+.3){ S.duman(m.x, m.y, m.z, 3, 1.2, 0xB0AEA6); vur(m.he, m.h, false, false); bit = true; } } m.x += m.vx*dt; m.y += m.vy*dt; m.z += m.vz*dt; if ((m.is = (m.is||0)-dt) < 0){ m.is = .06; S.duman(m.x, m.y, m.z+.3, 1, .4, 0xBEBEBA, 0, 0, 0, .3); } if (m.om < 0 || oy.hal !== 'vur') bit = true; }
  else if (m.t === 'bm'){ m.vy -= 15*dt; m.y += m.vy*dt; m.vx = m.vz = 0; if (m.he && m.he.hp > 0){ m.x += (m.he.x-m.x)*Math.min(1, dt*4); m.ty = m.he.y; } if (m.y < Math.max(.3, m.ty)){ bit = true; S.duman(m.x, m.y, m.z+.6, 7, 3, 0xA8A296, 0, 0, 0, .36); S.parcala(m.x, m.y, m.z+.3, 1, '#59616A', 9, 1); cal('buyuk'); oy.T.slice().forEach(function(t){ if (oy.hal === 'vur' && istenen(t) && uzak3(t, m.x, m.y, m.z) < 5.2) vur(t, m.h, false, false); }); } }
  else { m.p += dt/1.15; if (m.he && m.he.hp > 0){ m.x1 = m.he.x; m.y1 = m.he.y; m.z1 = m.he.z; } m.x = m.x0+(m.x1-m.x0)*m.p; m.z = m.z0+(m.z1-m.z0)*m.p; m.y = m.y0+(m.y1-m.y0)*m.p+Math.sin(m.p*Math.PI)*5.5; m.vx = m.x-x0; m.vy = m.y-y0; m.vz = m.z-z0; if (m.p >= 1){ bit = true; S.duman(m.x, m.y, m.z+.5, 6, 2.4, 0xA8A296); cal('buyuk'); oy.T.slice().forEach(function(t){ if (oy.hal === 'vur' && istenen(t) && uzak3(t, m.x, m.y, m.z) < 4.6) vur(t, m.h, false, false); }); } }
  if (bit){ if (m.g) m.g.visible = false; mer.splice(i, 1); } else if (m.t === 'bm') m.g.position.set(m.x, m.y, m.z); else S.mermiKoy(m.g, m.x, m.y, m.z, m.vx, m.vy, m.vz, m.t === 'top' ? .8+K.gv*.14 : 1); } }
function merTemiz(){ mer.forEach(function(m){ if (m.g) m.g.visible = false; }); mer = []; }

/* ---------- Adım ---------- */
/* Yol: durak yerleri ve aradaki tepeler. Hedef alanı düz kalır, tank çoğu durakta eğimde durur. */
function haritaKur(b, n){ var R = C.rng(b*577+29), T = [], X = [], dik = .05+.055*Math.min(1, (b-1)/8), i, w, p; for (i=0;i<n;i++){ X.push(i ? X[i-1]+ADIM : 30); var son = X[i]+6, bas = i ? X[i-1]+26 : 7; p = son; while (p-bas > 6){ w = Math.min(p-bas, 13+R()*8); T.push({z:-(p-w/2), w:w, h:w*dik*(.62+R()*.38)}); p -= w+R()*1.5; } } return {X:X, T:T}; }
function oynat(b){ if (gorevMi(b)) haritaAc(b); else basla(b); }
function basla(b, g){ if (oy) oyTemiz(); oy = g ? {gr:g} : null; tankHazir(); oy = null; var D = g ? g.D : duraklar(b), H = haritaKur(b, D.length); yol = 0; hiz = 0; egim = 0; tyk = 0; yan = yanH = donus = 0; SK = ''; var dr = []; if (g && g.ar === 'dere'){ D.forEach(function(_, i){ var q = i ? H.X[i-1]+16 : 16; if (H.X[i]-q > 9) dr.push({z:-q, w:5.4}); }); H.T = H.T.filter(function(t){ return !dr.some(function(d){ return Math.abs(d.z-t.z) < (d.w+t.w)/2+.8; }); }); } SK = ''; sahneHazir(temaAl(b, g), b, H.X[D.length-1], H.T); dr.forEach(function(d){ S.dereKoy(d.z, d.w); }); oy = {gr:g||null, dr:dr, b:b, D:D, at:[], rz:0, X:H.X, di:-1, T:[], hal:'git', bek:0, para:0, atis:0, isabet:0, tam:0, kirik:0, hasar:0, sn:[], duvar:[], sonAt:-9, sx:H.X[0], kal:kalkM(), tamir:0}; mer = []; dronBas(); rkT = hvT = 0; yon = 0; kalk = .16; tuslarBirak(); tekAt = false; goster('oyun'); muzikAc(b); surBasla(); mesaj(b === 1 ? (ayar.kum === 'joy' ? 'Sol parmağını yukarı it, tankı sür!' : 'İLERİ tuşuna basılı tut, tankı sür!') : g ? (uygunMu() ? 'Doğru seçim! Sonunda fazladan altın var.' : ARAZI[g.ar].ad+' zorlu! Dikkatli sür.') : B_.haber(b) || 'Bölüm '+b+' · '+C.TEMA[temaNo(b)].ad, 3200); }
function oyTemiz(){ merTemiz(); S.temizle(); S.ruzgarKoy(0); S.nisanCiz(null); S.izCiz(null); S.bariyerSil(); }
/* Durak arasındaki sandıklar: tank yavaşlamadan ezer geçer */
function surBasla(){ (oy.gidenler||[]).forEach(S.hedefSil); oy.duvar.forEach(function(d){ if (d.m) S.nesneSil(d.m); }); if (oy.donen) S.nesneSil(oy.donen.g); oy.duvar = []; oy.donen = null; oy.hal = 'git'; oy.di++; oy.sx = oy.X[oy.di]; oy.gidenler = null; oy.dev = null; oy.gorev = null; oy.iz = null; oy.gz = gozcuMu(oy.b, oy.di); oy.gzS = 0; hudYaz();
  oy.sn.forEach(function(s){ S.sandikSil(s.m); }); var R = C.rng(oy.b*71+oy.di*13), a = oy.di ? oy.X[oy.di-1]+8 : 8, son = oy.sx-3, n = 3+Math.floor(R()*2); oy.sn = []; for (var i=0;i<n;i++){ var s = 1+Math.floor(R()*3)*.16, x = (R()-.5)*(oy.b < 3 ? 2.2 : 5.4), wz = -(a+(son-a)*((i+.2+R()*.6)/n)); oy.sn.push({x:x, z:wz, s:s, m:S.sandikKoy(x, wz, s)}); }
  oy.bar = 0; S.bariyer(-oy.sx-S.tank.olcu.L*.5-1.1, S.tank.olcu.en+YM+.3); S.bariyerAc(0); }
function adim(dt){ z += dt; geri *= Math.exp(-dt*9); dolu = Math.max(0, dolu-dt); rkT = Math.max(0, rkT-dt); hvT = Math.max(0, hvT-dt); var T = S.tank, O = T.olcu;
  if (oy.gidenler) oy.gidenler.forEach(function(t){ t.git = Math.max(0, t.git-dt*1.3); });
  if (oy.tamir > 0 && (oy.tamir -= dt) <= 0){ oy.kal = kalkM(); oy.tamir = 0; mesaj('Tank hazır!', 1200); } var tm = oy.tamir > 0; if (tm && rnd() < dt*2.5) S.duman(yan+(rnd()-.5)*O.en, O.yuk, -yol, 1, .8, 0x9A9A96, 0, .6, 0, .3);
  /* sürüş: basılıyken gider, bırakınca durur; hızı yalnız oyuncu belirler */
  var suda = oy.dr.some(function(d){ return Math.abs(-yol-d.z) < d.w/2+O.L*.4; }), gy = tm ? 0 : ileriG(), hh = gy*SUR*hizK()*(suda && gZor('dere') ? .5 : suda ? .85 : gZor('kar') ? .85 : 1)*(gy < 0 ? .7 : 1); hiz += Math.max(-26*dt, Math.min(26*dt, hh-hiz)); var taban = Math.max(0, oy.di ? oy.X[oy.di-1]-2 : 0, oy.sx-26), yx = yol+hiz*dt;
  if (yx > oy.sx){ yx = Math.max(yol > oy.sx ? yol : oy.sx, Math.min(yx, oy.sx)); if (hiz > 0) hiz = 0; if (gy > .3 && oy.hal === 'vur' && !(oy.uyT > 0)){ if (oy.uyT !== undefined) mesaj('Yol kapalı. Hedefleri vur, bariyer açılsın!', 1600); oy.uyT = 5; } } if (yx < taban){ yx = Math.max(yx, Math.min(yol, taban)); if (hiz < 0) hiz = 0; } if (oy.uyT) oy.uyT = Math.max(0, oy.uyT-dt); yol = yx;
  /* yana kaçış: tank yol genişliğinde sağa sola geçer, burnu gittiği yana döner */
  if (suda && Math.abs(hiz) > 1.5 && rnd() < dt*16) S.duman(yan+(rnd()<.5?-1:1)*O.en*.9, .4, -yol-O.L*.35+rnd()*O.L*.7, 1, 1, 0xDCE8EC, (rnd()-.5)*2, 1.6, 0, .4); var kay = gZor('kar') ? 5 : 17; yanH += Math.max(-kay*dt, Math.min(kay*dt, (tm ? 0 : yanG())*4.6*yanK()-yanH)); yan += yanH*dt; var ym = VW < VH ? 2.1 : YM; if (Math.abs(yan) > ym){ yan = ym*Math.sign(yan); yanH = 0; } donus += (-yanH*.055-donus)*(1-Math.exp(-dt*6)); pal += (Math.abs(hiz) > .3 ? hiz : Math.abs(yanH)*.6)*dt;
  /* tank yolun eğimine yatar */
  var l = O.L*.42, h1 = S.yuk(-yol-l), h2 = S.yuk(-yol+l); tyk += (Math.max((h1+h2)/2, S.yuk(-yol)-.06)-tyk)*(1-Math.exp(-dt*20)); egim += (Math.atan2(h1-h2, 2*l)*(1-.07*K.pr.db-(tp(3) ? .35 : 0))-egim)*(1-Math.exp(-dt*6));
  if (Math.abs(hiz)+Math.abs(yanH) > 2 && rnd() < dt*7) S.duman(yan+(rnd()<.5?-1:1)*O.en*.8, S.yuk(-yol+O.L*.5)+.25, -yol+O.L*.5*(hiz < 0 ? -1 : 1), 1, .9, 0, 0, .2, 1, .3);
  /* namlu: kısa dokunuş ince ayar, basılı tutunca hızlanır */
  var ny = (tus.yuk?1:0)-(tus.asa?1:0), nx = (tus.sag?1:0)-(tus.sol?1:0); if (ny !== oy.ny){ oy.ny = ny; kalkT = 0; } if (nx !== oy.nx){ oy.nx = nx; yonT = 0; } if (ny){ kalkT = Math.min(1, kalkT+dt*1.8); kalk = Math.max(-.2, Math.min(1.46, kalk+ny*dt*(.17+kalkT*.95))); } else kalkT = 0; if (nx){ yonT = Math.min(1, yonT+dt*1.8); yon = Math.max(-1.15, Math.min(1.15, yon+nx*dt*(.17+yonT*1.05))); } else yonT = 0;
  if (nis.x || nis.y){ var nk = 1-Math.exp(-dt*20), n1 = Math.max(-1.15, Math.min(1.15, yon+nis.x*nk)), n2 = Math.max(-.2, Math.min(1.46, kalk+nis.y*nk)); nis.x = n1 === yon ? 0 : nis.x*(1-nk); nis.y = n2 === kalk ? 0 : nis.y*(1-nk); yon = n1; kalk = n2; if (Math.abs(nis.x)+Math.abs(nis.y) < 1e-5) nis.x = nis.y = 0; }
  oy.sn = oy.sn.filter(function(s){ if ((-yol-s.z < (O.bic || O.L*.52)+s.s*.5 && s.z+yol < O.L*.52+s.s*.5) && Math.abs(s.x-yan) < O.en+s.s*.45){ var y = S.yuk(s.z); S.sandikSil(s.m); S.parcala(s.x, y+s.s*.5, s.z, s.s*.8, '#D2A566', 14, .9); S.duman(s.x, y+.5, s.z, 3, 1.1); cal('kir'); var sa = [1,2,3,5][K.pr.db]; kazan(sa); yaz(s.x, y+2+O.yuk, s.z, '+'+sa, '#F7DF93', true); return false; } return true; });
  if (oy.hal === 'git'){ var kal = oy.sx-yol; if (kal < .6 || (kal < 9 && Math.abs(hiz) < .6)) durakKur(); }
  else if (oy.hal === 'bitti'){ if ((oy.bek -= dt) <= 0){ if (oy.di+1 < oy.D.length) surBasla(); else { bolumSonu(); return; } } }
  oy.bar += ((oy.hal === 'bitti' ? 1 : 0)-oy.bar)*(1-Math.exp(-dt*4)); S.bariyerAc(oy.bar);
  if (oy.dev && !oy.dev.dus){ var d = oy.dev; if (d.don) d.aci += dt*.32; else if (d.tip === 'gemi') d.aci = Math.sin(z*.9)*.045; else if (d.asili) d.aci = Math.sin(z*.8)*.06; }
  bossAdim(dt); atAdim(dt); robotSira(dt); oy.T.slice().forEach(function(t){ hedefYeri(t, dt); }); var gd = oy.hal === 'bitti' ? Math.min(1, Math.max(0, oy.bek/1.5)) : 1; oy.gd = oy.hal === 'vur' ? Math.min(1, (oy.gd||0)+dt*1.1) : oy.hal === 'git' ? 0 : gd;
  oy.duvar.forEach(function(d){ if (d.yan){ d.x = d.x0+Math.sin(z*d.hiz+d.faz)*d.g; d.m.position.x = d.x; d.m.position.y = -(1-oy.gd)*9; } else if (d.plaka){ d.y = d.by+Math.sin(z*d.hiz+d.faz)*d.g; d.y0 = d.y-d.h/2; d.y1 = d.y+d.h/2; d.m.userData.p.position.y = Math.max(d.h/2, d.y); d.m.position.y = -(1-oy.gd)*11; } }); if (oy.donen){ oy.donen.g.userData.d.rotation.z = z*oy.donen.h; oy.donen.g.position.y = -(1-oy.gd)*11; }
  T.kule.rotation.y = -yon-donus; T.namlu.rotation.z = kalk; T.kok.position.set(yan, tyk, -yol); T.kok.rotation.set(egim, donus, 0); T.guncelle(pal, geri, z); S.durus(S.kamera, -yol, 0, yan*(VW < VH ? .45 : .75)); if (ayar.goz){ S.icKam(kalk); icAdim(); }
  if (!tm && (tus.ates || tekAt) && dolu <= 0){ atesEt(); tekAt = false; }
  if (K.sl.mk && tus.ates && !tm && (mkT -= dt) < 0){ mkT = .15; var v = namluYon(), u = T.mkUcu(B3); v.x += (rnd()-.5)*.06; v.y += (rnd()-.5)*.06; mer.push({t:'mk', g:S.mermiAl('mk'), x:u.x, y:u.y, z:u.z, vx:v.x*TOP, vy:v.y*TOP, vz:v.z*TOP, r:.1, h:hasar(K.nm)*(tp(4) ? .18 : .09), om:3}); cal('mk'); }
  dronAdim(dt);
  mermiler(dt); S.adim(dt, oy.dev ? oy.dev.aci : 0, oy.rz); }

function bolumSonu(){ var o = oy.atis ? oy.isabet/oy.atis : 1, y = o >= .6 ? 3 : o >= .35 ? 2 : 1, ek = y*(8+Math.min(oy.b, 40)); kazan(ek); var ekU = uygunMu() ? Math.round(oy.para*.4) : 0, ekZ = oy.gr && oy.gr.zor ? Math.round(oy.para*.3) : 0; kazan(ekU+ekZ); K.yl[oy.b] = Math.max(K.yl[oy.b]||0, y); if (oy.b >= K.bol) K.bol = oy.b+1; if (K.gv >= 3) K.pr.n++; var gt = tankPr().tp; ALB.g[gt] = (ALB.g[gt]||0)+1; adKaydet(); var yeniP = K.gv >= 3 && ACILIS[K.pr.n]; if (yeniP && (!acikMi(yeniP) || varMi(yeniP))) yeniP = ''; sec = Math.min(K.bol, oy.b+1); kaydet(); cal('bitis'); mz.ac = false;
  $('sBas').textContent = oy.boss ? 'Boss yıkıldı!' : 'Bölüm '+oy.b+' tamam!'; $('sYil').innerHTML = ''; for (var i=0;i<3;i++){ var q = C.tuval(128, 128), d = q.getContext('2d'); d.translate(64, 66); yildiz(d, 54, i < y); $('sYil').appendChild(q); }
  $('sTab').innerHTML = '<tr><td>Kırılan tahta</td><td>'+oy.kirik+'</td></tr><tr><td>Tam isabet</td><td>'+oy.tam+'</td></tr><tr><td>Yıldız ödülü</td><td>+'+ek+'</td></tr>'+(ekU ? '<tr><td>Doğru donanım ödülü</td><td>+'+ekU+'</td></tr>' : '')+(ekZ ? '<tr><td>Zorlu yol ödülü</td><td>+'+ekZ+'</td></tr>' : '')+(oy.odul ? '<tr><td>Boss ödülü'+(oy.ilk ? ' ve kupa' : '')+'</td><td>+'+oy.odul+'</td></tr>' : '')+'<tr><td>Bu bölümde altın</td><td>+'+oy.para+'</td></tr>';
  var al = alinabilir(); $('sNot').textContent = yeniP ? (yeniP[0] === 't' ? 'Yeni tank açıldı: ' : 'Yeni parça açıldı: ')+adi(yeniP)+'!' : al ? 'Garajda alabileceğin yeni parça var: '+al+'!' : 'Rütben: '+rutbe().ad; $('sGaraj').className = al ? 'al' : ''; $('sDevam').textContent = B_.bossMu(oy.b+1) ? 'Boss bölümü!' : gorevMi(oy.b+1) ? 'Gözcü görevi!' : 'Bölüm '+(oy.b+1); goster('sonuc'); ciz(); }
function alinabilir(){ var p = para(); if (K.gv < 6 && p >= C.GOVDE[K.gv+1].p) return C.GOVDE[K.gv+1].ad+' gövde'; var s = SILAH.filter(function(x){ return !K.sl[x.id] && K.gv >= x.gv && p >= x.p; })[0]; if (s) return s.ad; if (K.nm < NM && p >= nmP(K.nm)) return 'güçlü namlu'; if (K.hz < HZ && p >= hzP(K.hz)) return 'hızlı doldurma'; var y = ACILIS.filter(function(k){ return acikMi(k) && !varMi(k) && onceki(k) && p >= fiyat(k); })[0]; return y ? adi(y) : ''; }
function yildiz(d, r, dolu){ d.beginPath(); for (var i=0;i<10;i++){ var a = -Math.PI/2+i*Math.PI/5, q = i%2 ? r*.45 : r; i ? d.lineTo(Math.cos(a)*q, Math.sin(a)*q) : d.moveTo(Math.cos(a)*q, Math.sin(a)*q); } d.closePath(); d.lineJoin = 'round'; d.fillStyle = dolu ? '#E2B23C' : '#d6d1c4'; d.fill(); d.lineWidth = r*.1; d.strokeStyle = dolu ? '#8a6414' : '#b5af9f'; d.stroke(); }
function altinCiz(d, x, y, r){ d.fillStyle = '#8a6414'; d.beginPath(); d.arc(x, y, r, 0, TAU); d.fill(); d.fillStyle = '#E2B23C'; d.beginPath(); d.arc(x, y, r*.86, 0, TAU); d.fill(); d.save(); d.translate(x, y); d.beginPath(); for (var i=0;i<10;i++){ var a = -Math.PI/2+i*Math.PI/5, q = i%2 ? r*.25 : r*.56; i ? d.lineTo(Math.cos(a)*q, Math.sin(a)*q) : d.moveTo(Math.cos(a)*q, Math.sin(a)*q); } d.closePath(); d.fillStyle = '#FFF0BE'; d.fill(); d.restore(); }

/* ---------- Çizim ---------- */
var MSK = ''; function ciz(){ if (oy) MSK = ''; if (ekran === 'menu' || !oy){ var T = tankHazir(); if (!oy && MSK !== temaNo(sec)+'|'+sec){ MSK = temaNo(sec)+'|'+sec; sahneHazir(temaNo(sec), sec, 60); } yol = 0; yan = 0; T.kok.position.set(0, 0, 0); T.kok.rotation.set(0, 0, 0); T.kule.rotation.y = Math.sin(z*.4)*.12; T.namlu.rotation.z = .12+Math.sin(z*.5)*.04; T.guncelle(0, 0, z); F.evde(T, z); S.menuKam(0, z); if (!window.__CIZME) S.ciz(0); return; }
  oy.T.concat(oy.gidenler||[]).forEach(function(t){ S.hedefCiz(t, z); });
  S.nisanCiz(oy.hal === 'vur' ? yolIzi() : null); S.izCiz(oy.hal === 'vur' ? oy.iz : null);
  if (!window.__CIZME) S.ciz(-yol); }
/* İlk bölümde sıradaki tuşun çevresi beyaz çizgiyle gösterilir */
function ipucu(){ var h = oy.b !== 1 || oy.di ? '' : oy.hal === 'git' ? 'bIleri' : oy.hal === 'vur' && !oy.atis ? 'bAtes' : ''; if (h === ipucu.h) return; ipucu.h = h; ['bIleri','bAtes'].forEach(function(i){ $(i).classList.toggle('goster', i === h); }); }

/* ---------- Garaj ---------- */
/* büyüme görülsün: ölçek bütün gövdelerde aynı, yeni gövde alınca tank yavaşça büyür */
var gosS = 1, gz = 0; function gCiz(son){ var q = $('gtank'), w = q.clientWidth, h = q.clientHeight, d = Math.min(1.5, devicePixelRatio||1); if (!w) return; if (q.width !== Math.round(w*d) || son){ q.width = Math.round(w*d); q.height = Math.round(h*d); } var T = tankHazir(); gosS += (1-gosS)*.07; T.kule.rotation.y = Math.sin(z*.35)*.2; T.namlu.rotation.z = .1; T.guncelle(0, 0, z); F.evde(T, z); if (!window.__CIZME) S.garajCiz(q, T, .85+z*.22, 2.4+T.olcu.yuk*.7, 0, gosS); }
function kart(o){ var k = document.createElement('div'); k.className = 'kr'+(o.var ? ' var' : ''); if (o.ciz){ var q = C.tuval(300, 156), d = q.getContext('2d'); d.translate(150, 78); o.ciz(d); k.appendChild(q); } var b = document.createElement('b'); b.textContent = o.ad; k.appendChild(b); if (o.kd){ var kd = document.createElement('div'); kd.className = 'kd'; for (var i=0;i<o.kd[1];i++){ var ii = document.createElement('i'); if (i < o.kd[0]) ii.className = 'd'; kd.appendChild(ii); } k.appendChild(kd); } if (o.y){ var s = document.createElement('span'); s.textContent = o.y; k.appendChild(s); }
  var t = document.createElement('button'); t.dataset.id = o.id; if (o.bitti){ t.textContent = o.bitti; t.disabled = !o.tikla; if (o.tikla) t.onclick = o.tikla; } else if (o.kilit){ t.textContent = o.kilit; t.disabled = true; } else if (para() < o.p){ t.textContent = (o.p-para())+' altın daha'; t.disabled = true; } else { t.className = 'al'; t.textContent = o.p+' altına al'; t.onclick = function(){ if (para() < o.p) return; K.hc += o.p; o.al(); kaydet(); sesAc(); cal('al'); garajYaz(); if (o.dene) deneBasla(o.dene, o.ad, o.y); }; } k.appendChild(t); return k; }
/* Kart resimleri sırayla, karede bir tane çizilir; garaj beklemeden açılır */
var RSM = []; function resimKoy(d, o){ if (S.resimVar(o)) S.resim(d, o); else RSM.push([d, o]); }
function ornek(ek, gv){ return function(d){ resimKoy(d, Object.assign({gv:gv, nm:K.nm, boya:K.sb}, ek)); }; }
/* Silah resimleri: silahın kendisi, büyük */
var RES = {
  mk:function(d){ d.fillStyle = '#2b2f33'; d.fillRect(-8, 10, 16, 40); d.fillStyle = C.celik(d, -18, 18); C.yuv(d, -62, -18, 74, 34, 7); d.fill(); d.fillStyle = '#4b5157'; d.fillRect(12, -13, 84, 9); d.fillRect(12, 2, 84, 9); d.fillStyle = '#23272b'; d.fillRect(90, -17, 14, 32); d.fillStyle = '#caa14a'; for (var i=0;i<5;i++) d.fillRect(-52+i*11, 18, 7, 18); },
  rk:function(d){ d.rotate(-.18); d.fillStyle = C.dik(d, -40, 40, C.BOYA.orman.r.slice(0,3)); C.yuv(d, -80, -40, 120, 80, 9); d.fill(); d.fillStyle = '#17191c'; d.fillRect(26, -32, 14, 64); [-18,18].forEach(function(y){ d.fillStyle = '#d5dade'; d.fillRect(36, y-9, 26, 18); d.fillStyle = '#b5523a'; C.cok(d, [60,y-12, 88,y, 60,y+12]); d.fill(); }); },
  hv:function(d){ d.fillStyle = '#2b2f33'; C.yuv(d, -50, 44, 100, 18, 6); d.fill(); d.translate(0, 44); d.rotate(.5); d.fillStyle = C.celik(d, -110, 0); C.yuv(d, -23, -108, 46, 108, 8); d.fill(); d.fillStyle = '#17191c'; d.beginPath(); d.ellipse(0, -106, 21, 8, 0, 0, TAU); d.fill(); },
  dr:function(d){ C.tankDron(d, 0, 12, 2.6); },
  lz:function(d){ d.strokeStyle = 'rgba(127,196,214,.55)'; d.lineWidth = 12; d.beginPath(); d.moveTo(10, 4); d.lineTo(140, 52); d.stroke(); d.strokeStyle = '#E4F4F5'; d.lineWidth = 4; d.stroke(); C.tankDron(d, -44, -8, 2.2); },
  bd:function(d){ C.tankDron(d, 0, -22, 2.4); d.fillStyle = '#3B4147'; d.beginPath(); d.ellipse(0, 38, 17, 22, 0, 0, TAU); d.fill(); d.fillStyle = '#B8612E'; d.fillRect(-17, 34, 34, 6); d.fillStyle = '#69727a'; d.fillRect(-7, 6, 14, 12); d.fillStyle = '#B8612E'; d.fillRect(-16, 8, 32, 5); },
  ry:function(d){ d.rotate(-.12); d.fillStyle = C.celik(d, -17, 17); C.yuv(d, -110, -15, 210, 30, 5); d.fill(); d.fillStyle = '#7fc4d6'; for (var i=0;i<6;i++){ C.yuv(d, -30+i*20, -23, 10, 46, 4); d.fill(); } d.fillStyle = '#23272b'; C.yuv(d, 92, -22, 22, 44, 4); d.fill(); },
  nm:function(d){ d.rotate(-.12); d.fillStyle = C.celik(d, -17, 17); C.yuv(d, -110, -15, 200, 30, 5); d.fill(); d.fillStyle = C.BOYA[K.sb].r[1]; C.yuv(d, -50, -21, 56, 42, 6); d.fill(); d.fillStyle = '#3b4147'; C.yuv(d, 74, -24, 36, 48, 5); d.fill(); d.fillStyle = '#17191c'; d.fillRect(82, -13, 6, 26); d.fillRect(95, -13, 6, 26); },
  hz:function(d){ [-60,-10,40].forEach(function(x, i){ d.fillStyle = '#caa14a'; C.yuv(d, x, -14, 34, 66, 4); d.fill(); d.fillStyle = '#8a6414'; d.fillRect(x, 42, 34, 8); d.fillStyle = '#5b636a'; d.beginPath(); d.moveTo(x, -14); d.quadraticCurveTo(x+4, -50, x+17, -62); d.quadraticCurveTo(x+30, -50, x+34, -14); d.closePath(); d.fill(); }); }
};
/* Sırası gelmemiş olanın yalnız gölgesi görünür */
function kapali(k){ var n = ACILIS.indexOf(k)-K.pr.n; return kart({id:'kp_'+k, ad:k[0] === 't' ? 'Gizli tank' : 'Gizli parça', y:n+' bölüm daha bitir, açılsın.', ciz:function(d){ d.fillStyle = '#39424A'; C.yuv(d, -52, -30, 104, 84, 12); d.fill(); d.strokeStyle = '#39424A'; d.lineWidth = 12; d.beginPath(); d.arc(0, -32, 28, Math.PI, 0); d.stroke(); d.fillStyle = '#E2B23C'; d.font = '900 58px Arial'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillText('?', 0, 15); }, kilit:n+' bölüm sonra'}); }
function tankKart(i){ var T = i ? TANKLAR[i] : {ad:'Titan', y:'İlk büyük tankın.'}, v = !i || K.pr.ac[i], s = K.pr.tp === i; return kart({id:'t'+i, ad:T.ad, y:T.y, ciz:function(d){ resimKoy(d, {gv:6, nm:K.nm, boya:K.sb, tp:i, sl:{}}); }, p:T.p, var:s, bitti:v ? (s ? 'Seçili' : 'Seç') : '', tikla:v && !s ? function(){ K.pr.tp = i; kaydet(); sesAc(); cal('al'); garajYaz(); } : null, dene:'t'+i, al:function(){ K.pr.ac[i] = 1; K.pr.tp = i; }}); }
/* Yeni parça denemesi: birkaç saniyelik sahne */
var DNY = {db:'Kütükleri önüne kattı!', kp:'Karlı tepeye tırmanıyor!', zh:'Toplar zırhtan sekiyor!', pj:'Hedefleri tek tek buluyor!', mt:'Hızlanıyor!', rd:'Saklanan robotları buldu!'}, dnK = 0;
function deneBasla(k, ad){ var t = k[0] === 't'; dnK = $('garaj').scrollTop; tankHazir(); $('dnA').textContent = ad; $('dnY').textContent = t ? TANKLAR[+k[1]].y : DNY[k.slice(0, 2)]; goster('deneme'); S.deneme.basla(t ? k : k.slice(0, 2), +k[t ? 1 : 2], cal); }
function deneBitir(){ if (ekran !== 'deneme') return; S.deneme.bitir(); TKA = ''; goster('garaj'); $('garaj').scrollTop = dnK; }
$('dnG').onclick = deneBitir;
function garajYaz(){ $('gPara').textContent = para(); var L = $('gliste'); L.innerHTML = ''; RSM = []; function bol(ad){ var h = document.createElement('h3'); h.textContent = ad; L.appendChild(h); var g = document.createElement('div'); g.className = 'gr'; L.appendChild(g); return g; }
  var g = bol('Tankını büyüt'), sg = K.gv < 6 ? K.gv+1 : 6, acilan = SILAH.filter(function(s){ return s.gv === sg; })[0];
  g.appendChild(kart({id:'gv', ad:K.gv < 6 ? C.GOVDE[sg].ad+' gövde' : 'Titan gövde', kd:[K.gv,6], y:K.gv < 6 ? 'Tank ve mermi büyür. '+(acilan ? acilan.ad+' takılabilir olur.' : '') : 'En büyük tank senin!', ciz:ornek({}, sg), p:C.GOVDE[sg].p, bitti:K.gv >= 6 ? 'En büyük!' : '', al:function(){ gosS = C.GOVDE[K.gv].s/C.GOVDE[K.gv+1].s; K.gv++; }}));
  g.appendChild(kart({id:'nm', ad:'Güçlü namlu', kd:[K.nm,NM], y:K.nm === 7 ? 'Sırada çift namlu var!' : 'Tahtalar daha az atışta kırılır.', ciz:RES.nm, p:nmP(K.nm), bitti:K.nm >= NM ? 'En güçlü!' : '', al:function(){ K.nm++; }}));
  g.appendChild(kart({id:'hz', ad:'Hızlı doldurma', kd:[K.hz,HZ], y:'Tank daha sık ateş eder.', ciz:RES.hz, p:hzP(K.hz), bitti:K.hz >= HZ ? 'En hızlı!' : '', al:function(){ K.hz++; }}));
  if (K.gv >= 3){ g = bol('Usta parçaları'); var sirada = ACILIS.filter(function(k){ return !acikMi(k) && (k[0] !== 't' || K.gv >= 6); })[0];
    ['db','kp','zh','pj','mt','rd'].forEach(function(id){ var P = PARCA[id], v = K.pr[id], k = id+Math.min(3, v+1), ek = {}; if (!v && !acikMi(k)){ if (k === sirada) g.appendChild(kapali(k)); return; } Object.keys(PARCA).forEach(function(q){ ek[q] = q === id ? Math.min(3, v+1) : 0; });
      g.appendChild(kart({id:id, ad:v >= 3 ? 'Efsane '+P.ad.toLocaleLowerCase('tr') : adi(k), kd:[v,3], y:v >= 3 ? P.y[2] : P.y[v], ciz:function(d){ resimKoy(d, {gv:Math.max(3, K.gv), nm:K.nm, boya:K.sb, tp:tankPr().tp, pr:ek, aci:id === 'mt' ? 3.75 : id === 'rd' || id === 'pj' ? .5 : .85, yakin:id}); }, p:fiyat(k), var:v, bitti:v >= 3 ? 'Son aşama!' : '', kilit:acikMi(k) ? '' : ACILIS.indexOf(k)-K.pr.n+' bölüm sonra', dene:id+Math.min(3, v+1), al:function(){ K.pr[id]++; }})); });
    if (K.gv >= 6){ g = bol('Tanklar'); g.appendChild(tankKart(0)); for (var ti=1;ti<TANKLAR.length;ti++){ if (K.pr.ac[ti] || acikMi('t'+ti)) g.appendChild(tankKart(ti)); else { g.appendChild(kapali('t'+ti)); break; } } } }
  g = bol('Yeni silahlar'); SILAH.forEach(function(s){ g.appendChild(kart({id:s.id, ad:s.ad, y:s.y, ciz:RES[s.id], p:s.p, var:K.sl[s.id], bitti:K.sl[s.id] ? 'Takılı' : '', kilit:K.gv < s.gv ? 'Önce '+C.GOVDE[s.gv].ad+' gövde' : '', al:function(){ K.sl[s.id] = 1; }})); });
  g.appendChild(kart({id:'lz', ad:'Dron lazeri', kd:[K.dn.lz,3], y:['Dronun arada lazer kullanır.','Tanka gelen topları da havada eritir.','En güçlü ışın, en kısa bekleme.','Dronun son hâli.'][K.dn.lz], ciz:RES.lz, p:LZP[K.dn.lz], var:K.dn.lz, bitti:K.dn.lz >= 3 ? 'En güçlü!' : '', kilit:K.sl.dr ? '' : 'Önce dron', al:function(){ K.dn.lz++; }}));
  g.appendChild(kart({id:'bd', ad:'Bomba dronu', y:'Tuşa bas: hedefin üstüne uçar, bomba bırakır.', ciz:RES.bd, p:1500, var:K.dn.bd, bitti:K.dn.bd ? 'Takılı' : '', kilit:K.sl.dr ? '' : 'Önce dron', al:function(){ K.dn.bd = 1; }}));
  g = bol('Boss kupaları'); B_.SIRA.forEach(function(id, i){ var n = K.bs[id]||0; g.appendChild(kart({id:'k_'+id, ad:B_.B[id].ad, y:n ? n+' kez yıktın.' : (i*5+5)+'. bölümde seni bekliyor.', ciz:function(d){ d.scale(.36, .36); d.translate(-190, -200); if (!n) d.globalAlpha = .28; B_.ciz(d, id); }, var:n, bitti:n ? 'Kupa senin!' : 'Henüz yıkılmadı'})); });
  g = bol('Boya'); Object.keys(C.BOYA).forEach(function(b){ var B = C.BOYA[b]; g.appendChild(kart({id:'b_'+b, ad:b === 'orman' && tankPr().tp ? 'Kendi boyası' : B.ad, ciz:ornek({boya:b, tp:tankPr().tp}, K.gv), p:B.p, var:K.sb === b, bitti:K.by[b] ? (K.sb === b ? 'Seçili' : 'Seç') : '', tikla:K.by[b] && K.sb !== b ? function(){ K.sb = b; kaydet(); garajYaz(); } : null, al:function(){ K.by[b] = 1; K.sb = b; }})); }); }

/* ---------- Tankın içi: çerçeve, göstergeler, dron ekranı ---------- */
var ky = null, kyI = 0, icP = null; function gozUygula(){ var a = ayar.goz && ekran === 'oyun'; $('gozB').style.display = ekran === 'oyun' ? 'flex' : 'none'; $('gozB').lastChild.textContent = ayar.goz ? 'Dışarı' : 'İçeri'; $('kokC').style.display = $('gosC').style.display = a ? 'block' : 'none'; $('mesaj').classList.toggle('ic', !!a); if (a){ kokYer(); icP = null; } S.icAc(a ? 1 : 0, a && ky.s); }
function kokYer(){ var dik = VW < VH, x0, x1, y0, h, E = $('tus').querySelectorAll('.el'), a = E[0].getBoundingClientRect(), b = E[1].getBoundingClientRect(); if (dik){ x0 = 98; x1 = VW-10; y0 = Math.max(148, $('molaB').offsetTop+62); h = 108; } else { x0 = a.right+14; x1 = b.left-14; h = Math.max(96, Math.min(180, VH*.25)); y0 = VH-h-8; if (x1-x0 > h*4.1){ var o = (x0+x1)/2, y = h*2.05; o = Math.max(x0+y, Math.min(x1-y, VW/2)); x0 = o-y; x1 = o+y; } }
  var w = x1-x0, r = Math.min(h*.4, w*.13), sw = Math.min((h-20)*1.6, w-r*4-44), sh = sw/1.6; ky = {x:x0, y:y0, w:w, h:h, r:r, s:{x:x0+w/2-sw/2, y:y0+h/2-sh/2, w:sw, h:sh}}; kokCiz(dik); }
function kokCiz(dik){ var q = $('kokC'), p = Math.min(2, devicePixelRatio||1), d = q.getContext('2d'), k = ky, i; q.width = VW*p; q.height = VH*p; d.scale(p, p); var c = Math.max(12, Math.min(VW, VH)*.035), g = d.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#2C3338'); g.addColorStop(1, '#1F2529'); d.fillStyle = g; d.beginPath(); d.rect(0, 0, VW, VH); d.roundRect ? d.roundRect(c, c, VW-2*c, VH-2*c-(dik ? 0 : k.h*.5), 34) : d.rect(c, c, VW-2*c, VH-2*c-(dik ? 0 : k.h*.5)); d.fill('evenodd');
  d.strokeStyle = '#4A545B'; d.lineWidth = 3; C.yuv(d, c, c, VW-2*c, VH-2*c-(dik ? 0 : k.h*.5), 34); d.stroke(); d.fillStyle = '#59636A'; for (i=0;i<9;i++){ var x = VW*(i+.5)/9; [c*.5, VH-c*.5].forEach(function(y){ d.beginPath(); d.arc(x, y, 3.4, 0, TAU); d.fill(); }); }
  d.fillStyle = '#2A3136'; C.yuv(d, k.x, k.y, k.w, k.h, 18); d.fill(); d.strokeStyle = '#56616A'; d.lineWidth = 3; d.stroke(); [[k.x+10, k.y+10],[k.x+k.w-10, k.y+10],[k.x+10, k.y+k.h-10],[k.x+k.w-10, k.y+k.h-10]].forEach(function(v){ d.fillStyle = '#6A757D'; d.beginPath(); d.arc(v[0], v[1], 3, 0, TAU); d.fill(); });
  var s = k.s; d.clearRect(s.x, s.y, s.w, s.h); d.strokeStyle = '#12161A'; d.lineWidth = 6; d.strokeRect(s.x-2, s.y-2, s.w+4, s.h+4); d.fillStyle = 'rgba(18,22,26,.75)'; d.fillRect(s.x+1, s.y+1, 62, 19); d.fillStyle = '#E4F4F5'; d.font = '800 12px Arial'; d.textBaseline = 'middle'; d.textAlign = 'center'; d.fillText(F.L.sl ? 'DRON' : 'ÜSTTEN', s.x+32, s.y+11);
  [[0, 'HIZ'],[1, 'NAMLU']].forEach(function(v){ var o = gosO(v[0]), r = k.r; d.fillStyle = '#12161A'; d.beginPath(); d.arc(o[0], o[1], r, 0, TAU); d.fill(); d.strokeStyle = '#7A858D'; d.lineWidth = 3; d.stroke(); for (i=0;i<=8;i++){ var a = Math.PI*(.8+1.4*i/8); d.strokeStyle = i > 6 && !v[0] ? '#C7622B' : '#D5DADE'; d.lineWidth = i%2 ? 1.5 : 3; d.beginPath(); d.moveTo(o[0]+Math.cos(a)*r*.72, o[1]+Math.sin(a)*r*.72); d.lineTo(o[0]+Math.cos(a)*r*.88, o[1]+Math.sin(a)*r*.88); d.stroke(); } d.fillStyle = '#D5DADE'; d.font = '800 '+Math.max(10, r*.25)+'px Arial'; d.fillText(v[1], o[0], o[1]+r*.66); });
  var gq = $('gosC'); gq.width = k.w*p; gq.height = k.h*p; gq.style.left = k.x+'px'; gq.style.top = k.y+'px'; gq.style.width = k.w+'px'; gq.style.height = k.h+'px'; }
function gosO(i){ var k = ky, b = (k.s.x-k.x)/2; return i ? [k.x+k.w-b, k.y+k.h*.5] : [k.x+b, k.y+k.h*.5]; }
function icAdim(){ if (!ky) return; var d_ = F.L.sl, ilk = !icP; if (d_){ var t = drn.he && oy.hal === 'vur' ? drn.he : null; V3.set(t ? t.x : yan*.5, t ? t.y : 1, t ? t.z : -oy.sx-UZAK*.6); S.dronKam(d_.p, V3, ilk); } else { B3.set(yan, 17, -yol+7); V3.set(yan, 0, -yol-6); S.dronKam(B3, V3, ilk); } icP = 1; if (kyI++%3) return;
  var q = $('gosC'), p = Math.min(2, devicePixelRatio||1), c = q.getContext('2d'), k = ky; c.setTransform(p, 0, 0, p, 0, 0); c.clearRect(0, 0, k.w, k.h); [Math.abs(hiz)/(SUR*1.5), (kalk+.2)/1.66].forEach(function(v, i){ var o = gosO(i), a = Math.PI*(.8+1.4*Math.max(0, Math.min(1, v))), x = o[0]-k.x, y = o[1]-k.y; c.strokeStyle = '#E2B23C'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x-Math.cos(a)*k.r*.14, y-Math.sin(a)*k.r*.14); c.lineTo(x+Math.cos(a)*k.r*.66, y+Math.sin(a)*k.r*.66); c.stroke(); c.fillStyle = '#7A858D'; c.beginPath(); c.arc(x, y, k.r*.12, 0, TAU); c.fill(); }); }
$('gozB').onclick = function(){ sesAc(); ayar.goz = ayar.goz ? 0 : 1; ayarKaydet(); cal('tik'); if (!ayar.goz) S.durus(S.kamera, -yol, 0, yan*(VW < VH ? .45 : .75)); gozUygula(); };

/* ---------- Tank albümü ---------- */
var PLH = 'ABCDEFGHJKLMNPRSTUVYZ'; function plakaYap(){ var h = function(){ return PLH[Math.floor(rnd()*PLH.length)]; }; var c = h()+h(); while (/AM|SK|SG|GT|PK|OC|MK|PC|AG/.test(c)) c = h()+h(); return ('0'+(1+Math.floor(rnd()*81))).slice(-2)+' '+c+' '+(100+Math.floor(rnd()*900)); }
function albumYaz(){ var L = $('alL'); L.innerHTML = ''; RSM = []; var V = [0].concat(K.gv >= 6 ? Object.keys(K.pr.ac).map(Number) : []), P = K.pr; V.forEach(function(i){ var k = document.createElement('div'); k.className = 'alk'+(tankPr().tp === i ? ' sc' : ''); k.dataset.t = i; var q = C.tuval(300, 156), d = q.getContext('2d'); d.translate(150, 78); resimKoy(d, {gv:K.gv, nm:K.nm, boya:K.sb, tp:i, sl:K.sl, pr:tankPr().pr}); k.appendChild(q);
    var b = document.createElement('b'); b.textContent = tankAdi(i); k.appendChild(b); var s = document.createElement('small'); s.textContent = (ALB.ad[i] ? (i ? TANKLAR[i].ad : C.GOVDE[K.gv].ad+' gövde')+' · ' : '')+(ALB.g[i]||0)+' bölüm kazandı'; k.appendChild(s); var pl = document.createElement('i'); pl.textContent = ALB.pl[i] || 'Plakasız'; if (!ALB.pl[i]) pl.className = 'yok'; var ps = document.createElement('div'); ps.appendChild(pl); k.appendChild(ps);
    [['Ad ver', function(){ alAc = alAc === i ? -1 : i; albumYaz(); if (alAc === i) $('alG').focus(); }], [ALB.pl[i] ? 'Plaka değiştir' : 'Plaka tak', function(){ ALB.pl[i] = plakaYap(); adKaydet(); cal('al'); albumYaz(); }]].forEach(function(x, n){ var t = document.createElement('button'); t.textContent = x[0]; t.dataset.is = n; t.onclick = function(){ sesAc(); x[1](); }; k.appendChild(t); });
    if (alAc === i){ var g = document.createElement('input'); g.id = 'alG'; g.maxLength = 14; g.value = ALB.ad[i]||''; g.placeholder = 'Tankın adı'; g.autocomplete = 'off'; var t = document.createElement('button'); t.className = 'al'; t.textContent = 'Kaydet'; t.id = 'alT'; var bit = function(){ var v = g.value.replace(/\s+/g, ' ').trim().slice(0, 14); if (v) ALB.ad[i] = v; else delete ALB.ad[i]; alAc = -1; adKaydet(); cal('al'); albumYaz(); }; t.onclick = bit; g.onkeydown = function(e){ if (e.key === 'Enter') bit(); }; k.appendChild(g); k.appendChild(t); } L.appendChild(k); });
  var kal = TANKLAR.length-V.length; $('alN').textContent = (kal > 0 ? 'Albümde '+kal+' boş yer daha var. ' : 'Albüm tamam! ')+'Ad ve plaka yalnız bu cihazda durur.'; }
var alAc = -1; $('albume').onclick = function(){ sesAc(); alAc = -1; goster('album'); albumYaz(); }; $('alB').onclick = function(){ goster('menu'); };

/* ---------- Gözcü haritası ---------- */
var hr = null, HW = 1000, HH = 500;
function yolNok(k, u){ var yy = k ? 1 : -1, x = 90+u*820, y = 250+yy*Math.sin(u*Math.PI)*150+Math.sin(u*9+k*2)*18*Math.sin(u*Math.PI); return [x, y]; }
function haritaAc(b){ if (oy){ oyTemiz(); oy = null; } var Y = yollar(b); hr = {b:b, Y:Y, t:0, sec:-1, kit:'', g:haritaZemin(b, Y), ses:{}}; $('hrA').textContent = 'Gözcü görevi · Bölüm '+b; goster('harita'); haritaYaz(); }
function haritaZemin(b, Y){ var q = C.tuval(HW, HH), d = q.getContext('2d'), R = C.rng(b*97+3), i, k; d.fillStyle = '#7C8A58'; d.fillRect(0, 0, HW, HH); for (i=0;i<90;i++){ d.fillStyle = i%2 ? 'rgba(92,107,64,.35)' : 'rgba(150,160,110,.28)'; d.beginPath(); d.ellipse(R()*HW, R()*HH, 30+R()*70, 14+R()*30, R()*3, 0, TAU); d.fill(); }
  Y.forEach(function(y, k){ /* arazi lekesi: yolun çevresi */ d.save(); d.fillStyle = y.ar === 'dere' ? '#8B9A62' : ARAZI[y.ar].renk; d.beginPath(); for (i=0;i<=40;i++){ var u = .1+.8*i/40, p = yolNok(k, u), w = 62*Math.sin(Math.PI*i/40)+10+Math.sin(i*1.7)*5; i ? d.lineTo(p[0], p[1]-w) : d.moveTo(p[0], p[1]-w); } for (i=40;i>=0;i--){ u = .1+.8*i/40; p = yolNok(k, u); w = 62*Math.sin(Math.PI*i/40)+10+Math.cos(i*1.3)*5; d.lineTo(p[0], p[1]+w); } d.closePath(); d.fill(); d.clip();
    for (i=0;i<26;i++){ u = .14+.72*R(); p = yolNok(k, u); var x = p[0]+(R()-.5)*30, yy = p[1]+(R() < .5 ? -1 : 1)*(30+R()*32); if (y.ar === 'kar'){ d.fillStyle = '#9FB3BE'; C.cok(d, [x-17, yy+13, x, yy-17, x+17, yy+13]); d.fill(); d.fillStyle = '#fff'; C.cok(d, [x-7, yy-5, x, yy-17, x+7, yy-5]); d.fill(); } else if (y.ar === 'col'){ d.strokeStyle = '#B27F47'; d.lineWidth = 4; d.beginPath(); d.arc(x, yy+10, 17, Math.PI*1.15, Math.PI*1.85); d.stroke(); } else { d.fillStyle = '#4F6B43'; d.beginPath(); d.arc(x, yy, 9, 0, TAU); d.fill(); d.fillStyle = '#5F7F50'; d.beginPath(); d.arc(x-2, yy-3, 6, 0, TAU); d.fill(); } }
    if (y.ar === 'dere') y.D.forEach(function(_, i){ var p = yolNok(k, (i+.55)/(y.D.length+.4)); d.strokeStyle = '#5B8797'; d.lineWidth = 17; d.beginPath(); d.moveTo(p[0]-14, p[1]-90); d.quadraticCurveTo(p[0]+16, p[1], p[0]-8, p[1]+90); d.stroke(); d.strokeStyle = '#8FB4C0'; d.lineWidth = 3; d.stroke(); }); d.restore(); });
  Y.forEach(function(y, k){ d.lineCap = 'round'; [['#5d4f36', 17],['#CDBB8C', 11]].forEach(function(s){ d.strokeStyle = s[0]; d.lineWidth = s[1]; d.beginPath(); for (i=0;i<=50;i++){ var p = yolNok(k, i/50); i ? d.lineTo(p[0], p[1]) : d.moveTo(p[0], p[1]); } d.stroke(); }); });
  d.strokeStyle = 'rgba(30,40,30,.13)'; d.lineWidth = 2; for (i=1;i<10;i++){ d.beginPath(); d.moveTo(i*100, 0); d.lineTo(i*100, HH); d.stroke(); } for (i=1;i<5;i++){ d.beginPath(); d.moveTo(0, i*100); d.lineTo(HW, i*100); d.stroke(); } return q; }
function robotSimge(d, x, y, s){ d.save(); d.translate(x, y); d.scale(s, s); d.fillStyle = '#B23A30'; d.beginPath(); d.arc(0, 0, 27, 0, TAU); d.fill(); d.strokeStyle = '#fff'; d.lineWidth = 4; d.stroke(); d.fillStyle = '#E9EEF0'; C.yuv(d, -14, -12, 28, 22, 5); d.fill(); d.fillStyle = '#22282C'; d.fillRect(-10, -6, 20, 8); d.fillStyle = '#E2B23C'; d.beginPath(); d.arc(-5, -2, 3, 0, TAU); d.arc(5, -2, 3, 0, TAU); d.fill(); d.strokeStyle = '#E9EEF0'; d.lineWidth = 3; d.beginPath(); d.moveTo(0, -12); d.lineTo(0, -20); d.stroke(); d.restore(); }
function hedefSimge(d, x, y, s){ d.save(); d.translate(x, y); d.scale(s, s); [['#fff', 17],['#2F6A9E', 13],['#fff', 8],['#2F6A9E', 4]].forEach(function(c){ d.fillStyle = c[0]; d.beginPath(); d.arc(0, 0, c[1], 0, TAU); d.fill(); }); d.restore(); }
/* Dron önce üst, sonra alt yolu tarar; geçtiği durak haritada belirir */
var HSUR = 2.7; function haritaAdim(dt){ if (!hr) return; hr.t += dt; var q = $('hrC'), d = q.getContext('2d'); d.setTransform(1, 0, 0, 1, 0, 0); d.drawImage(hr.g, 0, 0);
  hr.Y.forEach(function(y, k){ var u = (hr.t-.4-k*(HSUR+.4))/HSUR; if (hr.sec === k){ d.strokeStyle = '#E2B23C'; d.lineWidth = 7; d.setLineDash([22, 16]); d.lineDashOffset = -hr.t*26; d.beginPath(); for (var i=0;i<=50;i++){ var p = yolNok(k, i/50); i ? d.lineTo(p[0], p[1]) : d.moveTo(p[0], p[1]); } d.stroke(); d.setLineDash([]); }
    y.D.forEach(function(x, i){ var v = (i+1)/(y.D.length+.4), g = Math.max(0, Math.min(1, (u-v)*7)); if (hr.gec) g = 1; if (!g) return; var p = yolNok(k, v); if (x === 'robot'){ robotSimge(d, p[0], p[1], g); if (!hr.ses[k+'_'+i]){ hr.ses[k+'_'+i] = 1; if (!hr.gec) cal('tik'); } } else hedefSimge(d, p[0], p[1], g); });
    if (u > -.1 && u < 1.1 && !hr.gec){ var a = yolNok(k, Math.max(0, Math.min(1, u))); d.fillStyle = 'rgba(255,255,255,.2)'; d.beginPath(); d.arc(a[0], a[1], 66, 0, TAU); d.fill(); C.tankDron(d, a[0], a[1]-46+Math.sin(z*3)*3, 1.15); } });
  d.fillStyle = '#37442A'; C.yuv(d, 52, 226, 62, 48, 10); d.fill(); d.fillStyle = '#8FA06A'; C.yuv(d, 60, 233, 46, 34, 8); d.fill(); d.fillStyle = '#2b2f33'; d.fillRect(84, 246, 52, 8); d.fillStyle = '#5F7142'; d.beginPath(); d.arc(83, 250, 12, 0, TAU); d.fill();
  d.fillStyle = '#3b3124'; d.fillRect(912, 200, 6, 66); d.fillStyle = '#C7622B'; C.cok(d, [918, 200, 966, 216, 918, 232]); d.fill(); }
function haritaYaz(){ var L = $('hrL'); L.innerHTML = ''; var y = hr.sec >= 0 ? hr.Y[hr.sec] : null; $('hrS').textContent = !y ? 'Dron önden uçtu. Hangi yoldan gidelim?' : ARAZI[y.ar].ipucu;
  function kr(ad, alt, ciz, sc, tik){ var b = document.createElement('button'); b.className = 'hk'+(sc ? ' sc' : ''); if (ciz){ var q = C.tuval(300, 156), d = q.getContext('2d'); d.translate(150, 78); ciz(d); b.appendChild(q); } var e = document.createElement('b'); e.textContent = ad; b.appendChild(e); if (alt){ e = document.createElement('small'); e.textContent = alt; b.appendChild(e); } b.onclick = function(){ sesAc(); tik(); }; L.appendChild(b); return b; }
  if (!y){ hr.Y.forEach(function(q, k){ var n = robotSay(q.D); kr(ARAZI[q.ar].ad, (k ? 'Alttaki yol' : 'Üstteki yol')+' · '+n+' robot durağı'+(q.zor ? ' · daha çok altın' : ''), null, 0, function(){ hr.sec = k; hr.gec = 1; hr.kit = ''; cal('tam'); haritaYaz(); }).dataset.yol = k; }); }
  else { Object.keys(KIT).forEach(function(k){ kr(KIT[k], '', RES['k_'+k], hr.kit === k, function(){ hr.kit = k; cal('tik'); haritaYaz(); }).dataset.kit = k; }); }
  $('hrB').style.display = y ? '' : 'none'; $('hrB').disabled = !hr.kit; $('hrG').textContent = y ? 'Yolu değiştir' : 'Geri';
  var T = $('hrT'); T.innerHTML = ''; var var_ = K.gv >= 6 ? Object.keys(K.pr.ac) : []; T.style.display = y && var_.length ? '' : 'none'; if (y && var_.length) [0].concat(var_.map(Number)).forEach(function(i){ var b = document.createElement('button'); b.textContent = i ? TANKLAR[i].ad : 'Titan'; b.className = K.pr.tp === i ? 'sc' : ''; b.onclick = function(){ K.pr.tp = i; kaydet(); cal('tik'); haritaYaz(); }; T.appendChild(b); }); }
$('hrG').onclick = function(){ if (hr.sec >= 0){ hr.sec = -1; haritaYaz(); } else { hr = null; goster('menu'); } };
$('hrB').onclick = function(){ if (!hr || !hr.kit) return; sesAc(); var y = hr.Y[hr.sec], g = {ar:y.ar, zor:y.zor, D:y.D.slice(), kit:hr.kit}, b = hr.b; hr = null; basla(b, g); };
RES.k_zincir = function(d){ for (var i=0;i<6;i++){ d.strokeStyle = i%2 ? '#C7622B' : '#7d868d'; d.lineWidth = 9; d.beginPath(); d.ellipse(-88+i*35, Math.sin(i*1.1)*12, 24, 14, (i%2 ? .5 : -.35), 0, TAU); d.stroke(); } };
RES.k_filtre = function(d){ d.fillStyle = '#C79A35'; C.yuv(d, -42, -46, 84, 104, 12); d.fill(); d.fillStyle = '#3B4147'; for (var i=0;i<5;i++) d.fillRect(-42, -32+i*19, 84, 8); d.fillStyle = '#70787F'; C.yuv(d, -52, -62, 104, 20, 8); d.fill(); };
RES.k_snorkel = function(d){ d.strokeStyle = '#B8612E'; d.lineWidth = 24; d.lineCap = 'butt'; d.beginPath(); d.moveTo(28, 68); d.lineTo(28, -20); d.arc(0, -20, 28, 0, Math.PI, true); d.lineTo(-28, -2); d.stroke(); d.fillStyle = '#3B4147'; d.fillRect(13, 6, 30, 9); d.fillRect(13, 38, 30, 9); d.strokeStyle = '#5B8797'; d.lineWidth = 7; d.beginPath(); for (var x=-120;x<=120;x+=6) x > -120 ? d.lineTo(x, 60+Math.sin(x*.12)*6) : d.moveTo(x, 60); d.stroke(); };

/* ---------- Ekranlar ---------- */
function goster(e){ var es = ekran; ekran = e; ['menu','garaj','sonuc','ayarlar','deneme','harita','album'].forEach(function(i){ $(i).classList.toggle('acik', i === e); }); var o = e === 'oyun'; bossCubuk(); $('hud').style.display = o ? 'flex' : 'none'; $('tus').style.display = o ? 'flex' : 'none'; if (!o){ tuslarBirak(); YZ.forEach(function(q){ q.om = 0; q.e.style.opacity = 0; }); tekAt = false; $('mesaj').style.opacity = 0; }
  cv.style.visibility = e === 'garaj' ? 'hidden' : ''; if (es === 'garaj' && e !== es){ S.geriDon(); if (oy && S.tank && e !== 'deneme') ciz(); } if (e === 'menu'){ menuYaz(); mz.ac = false; } if (e === 'garaj'){ garajYaz(); $('garaj').scrollTop = 0; gCiz(1); mz.ac = false; } if (e === 'ayarlar') ayarYaz(); if (o){ $('bRk').style.display = K.sl.rk ? 'inline-block' : 'none'; $('bHv').style.display = K.sl.hv ? 'inline-block' : 'none'; $('bBm').style.display = K.dn.bd ? 'inline-block' : 'none'; hudYaz(); } kumUygula(); gozUygula(); }
function menuYaz(){ sec = Math.max(1, Math.min(K.bol, sec)); var r = rutbe(); $('rutbe').textContent = 'Rütben: '+r.ad+(r.sonra ? ' · '+(r.sonra[0]-K.th)+' tahta sonra '+r.sonra[1] : ''); $('mPara').textContent = para(); var y = K.yl[sec]||0; $('mBol').innerHTML = (B_.bossMu(sec) ? 'Boss '+sec : gorevMi(sec) ? 'Gözcü '+sec : 'Bölüm '+sec)+'<br><small style="font-size:17px;color:#6b5a2a">'+(y ? '★★★'.slice(0, y)+'☆☆☆'.slice(0, 3-y) : 'Yeni')+'</small>'; $('bg').disabled = sec <= 1; $('bi').disabled = sec >= K.bol; $('garaja').className = alinabilir() ? 'al' : ''; }
function hudYaz(){ if (!oy) return; $('hPara').textContent = para(); $('hBol').textContent = 'Bölüm '+oy.b; var h = oy.D.map(function(x, i){ return '<i class="'+(i === oy.D.length-1 ? x === 'boss' ? 'son boss ' : 'son ' : '')+(i < oy.di || (i === oy.di && oy.hal === 'bitti') ? 'ok' : i === oy.di ? 'su' : '')+'"></i>'; }).join(' '); if ($('durak')._h !== h){ $('durak')._h = h; $('durak').innerHTML = h; } $('bRk').lastChild.style.height = rkT/9*100+'%'; $('bHv').lastChild.style.height = hvT/12*100+'%'; $('bBm').lastChild.style.height = (drn.bmT||0)/(drn.bmM||11)*100+'%'; var kg = oy.tip === 'robot' && oy.ras > 0 && oy.hal === 'vur' || oy.kal < kalkM(), kh = kg ? oy.kal+'/'+kalkM()+(oy.tamir > 0 ? 't' : '') : ''; if (hudYaz.k !== kh){ hudYaz.k = kh; $('kalkan').style.display = kg ? 'flex' : 'none'; $('kalkan').innerHTML = oy.tamir > 0 ? '🔧 Tamir' : Array.from({length:kalkM()}, function(_, i){ return i+1; }).map(function(i){ return '<i class="'+(i <= oy.kal ? 'd' : '')+'"></i>'; }).join(''); } bossCubuk(); }
/* Bossun canı: bütün parçaların toplamı */
function bossCubuk(){ var d = oy && oy.boss, ac = !!(d && oy.hal === 'vur' && ekran === 'oyun' && !d.dus); if (bossCubuk.a !== ac){ bossCubuk.a = ac; $('boss').style.display = ac ? 'block' : 'none'; $('mesaj').classList.toggle('alt', ac); if (ac) $('boss').firstChild.textContent = d.ad; } if (ac){ var h = oy.T.reduce(function(a, t){ return a+Math.max(0, t.hp); }, 0); $('boss').lastChild.firstChild.style.width = (h/d.top*100).toFixed(1)+'%'; } }

var msT = 0; function mesaj(m, s){ $('mesaj').firstChild.textContent = m; $('mesaj').style.opacity = 1; msT = s ? s/1000 : 1e9; }
function ayarYaz(){ $('aSes').textContent = 'Ses: '+['Kapalı','Kısık','Orta'][ayar.ses]; $('aMuz').textContent = 'Müzik: '+(ayar.muzik ? 'Açık' : 'Kapalı'); $('aKum').textContent = 'Kumanda: '+(ayar.kum === 'joy' ? 'Joystick' : 'Tuşlar'); $('kNot').textContent = ''; $('kod').value = ''; }
$('basla').onclick = function(){ sesAc(); oynat(sec); }; $('garaja').onclick = function(){ sesAc(); gDon = 'menu'; goster('garaj'); }; $('ayara').onclick = function(){ goster('ayarlar'); };
$('bg').onclick = function(){ sec--; menuYaz(); }; $('bi').onclick = function(){ sec++; menuYaz(); };
var gDon = 'menu'; $('gGeri').onclick = function(){ if (gDon === 'mola'){ surDevam(); } else { oyTemiz(); oy = null; goster('menu'); } }; $('gOyna').onclick = function(){ sesAc(); if (gDon === 'mola') surDevam(); else oynat(sec); };
$('sDevam').onclick = function(){ sesAc(); oynat(sec); }; $('sGaraj').onclick = function(){ gDon = 'menu'; goster('garaj'); }; $('sMenu').onclick = function(){ oyTemiz(); oy = null; goster('menu'); };
function surDevam(){ var e = TKA; tankHazir(); goster('oyun'); if (e !== TKA && oy.hal === 'vur') yenidenKur(); gozUygula(); if (AC){ mz.ac = true; } if (oy.gorev) mesaj(oy.gorev.tur === 'renk' ? 'Yalnız '+AD[oy.gorev.renk]+' tahtaları vur!' : 'Küçük sayıdan büyüğe vur!', 0); }
/* Durdurma menüsü bütün oyunlarda ortak: ../ortak/cikis.js */
window.MOLA = {oyunda:function(){ return ekran === 'oyun'; }, dur:function(){ kaydet(); mz.ac = false; goster('mola'); }, devam:function(){ sesAc(); surDevam(); }, not:'Altınların kayıtlı.', ek:[{get ad(){ return ayar.kum === 'joy' ? 'Tuşlarla oyna' : 'Joystick ile oyna'; }, yap:function(){ sesAc(); kumDegis(); surDevam(); }}, {ad:'Garaja git', yap:function(){ sesAc(); gDon = 'mola'; goster('garaj'); }}]};
$('aSes').onclick = function(){ ayar.ses = (ayar.ses+1)%3; ayarKaydet(); sesAc(); sesUygula(); ayarYaz(); cal('tam'); }; $('aMuz').onclick = function(){ ayar.muzik = !ayar.muzik; ayarKaydet(); sesUygula(); ayarYaz(); }; $('aKum').onclick = function(){ kumDegis(); ayarYaz(); }; $('aGeri').onclick = function(){ goster('menu'); };
$('kGoster').onclick = function(){ $('kod').value = 'TK1-'+btoa(JSON.stringify(K)); $('kod').select(); var y = 'Kodun tamamını kopyala.'; $('kNot').textContent = y; try { navigator.clipboard.writeText($('kod').value).then(function(){ $('kNot').textContent = 'Kod kopyalandı.'; }, function(){}); } catch(e){} };
$('kYukle').onclick = function(){ try { var m = $('kod').value.replace(/\s/g, ''); if (m.indexOf('TK1-') !== 0) throw 0; var j = JSON.parse(atob(m.slice(4))); if (!j || j.v !== 1) throw 0; K = birles(K, j); kaydet(); sec = K.bol; $('kNot').textContent = 'Kayıt yüklendi.'; } catch(e){ $('kNot').textContent = 'Kod eksik ya da yanlış. Kodun tamamını yapıştır.'; } };
[['bRk',roketAt],['bHv',havanAt],['bBm',bombaAt]].forEach(function(a){ $(a[0]).addEventListener('pointerdown', function(e){ e.preventDefault(); e.stopPropagation(); sesAc(); a[1](); }); });
(function(){ var a = $('bRk').querySelector('canvas').getContext('2d'); a.translate(48, 40); a.scale(.5, .5); RES.rk(a); a = $('bHv').querySelector('canvas').getContext('2d'); a.translate(44, 42); a.scale(.55, .55); RES.hv(a); a = $('bBm').querySelector('canvas').getContext('2d'); a.translate(52, 40); a.scale(.62, .62); RES.bd(a); document.querySelectorAll('[data-altin]').forEach(function(q){ altinCiz(q.getContext('2d'), q.width/2, q.height/2, q.width/2-1); }); })();

/* Tuşlar: her tuş kendi parmağını izler, iki el aynı anda çalışır. Parmak bir tuştan yanındakine kayarsa o tuşa geçer. */
var TUS = {bGeri:'geri', bIleri:'ileri', bKSol:'ksol', bKSag:'ksag', bYuk:'yuk', bAsa:'asa', bSol:'sol', bSag:'sag', bAtes:'ates'}, parmak = {};
function tusYaz(){ Object.keys(TUS).forEach(function(i){ tus[TUS[i]] = klv[TUS[i]] ? 1 : 0; }); Object.keys(parmak).forEach(function(p){ if (parmak[p]) tus[TUS[parmak[p]]] = 1; }); Object.keys(TUS).forEach(function(i){ $(i).classList.toggle('bas', !!tus[TUS[i]]); }); }
function tuslarBirak(){ parmak = {}; klv = {}; joyBirak(); nis.p = null; nis.x = nis.y = 0; tusYaz(); }
var klv = {};
/* ---------- Joystick düzeni ---------- */
var jB = $('joyB'), jE = {x:0, y:0}; function joyR(){ return jB.offsetWidth/2 || 60; }
/* Boştayken sol altta, silahların üstünde silik durur; parmak nereye değerse oraya gelir */
function joyDin(){ if (joy.p !== null) return; var r = joyR(), s = $('tus').querySelector('.silah').getBoundingClientRect(); jE.x = r+26; jE.y = (s.height > 20 ? s.top : VH-24)-r-18; joyCiz(0, 0); }
function joyCiz(x, y){ jB.style.transform = 'translate('+jE.x.toFixed(1)+'px,'+jE.y.toFixed(1)+'px)'; jB.lastChild.style.transform = 'translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'; }
function joyBirak(){ joy.p = null; joy.x = joy.y = 0; jB.classList.remove('on'); joyDin(); }
function joyGit(e){ var r = joyR(), dx = e.clientX-jE.x, dy = e.clientY-jE.y, l = Math.hypot(dx, dy); if (l > r){ /* parmak dışarı taşarsa daire arkasından gelir, tutuş kaçmaz */ jE.x += dx*(1-r/l); jE.y += dy*(1-r/l); dx *= r/l; dy *= r/l; }
  var x = dx/r, y = -dy/r, a = Math.abs(x), b = Math.abs(y), f = function(v){ v = Math.abs(v) < .2 ? 0 : (Math.abs(v)-.2)/.6*Math.sign(v); return kis(v); }; /* düz giderken yana, yana kaçarken ileri kaymasın */ if (a < b*.42) x = 0; else if (b < a*.42) y = 0; joy.x = f(x); joy.y = f(y); joyCiz(dx, dy); }
function nisBas(e){ nis.p = e.pointerId; nis.ex = e.clientX; nis.ey = e.clientY; nis.et = e.timeStamp; }
/* Yavaş kaydırma ince ayar, hızlı kaydırma büyük dönüş */
function nisGit(e){ var dx = e.clientX-nis.ex, dy = e.clientY-nis.ey, t = Math.max(4, e.timeStamp-nis.et), v = Math.hypot(dx, dy)/t*1000, g = (.0015+.0031*Math.max(0, Math.min(1, (v-60)/650)))*Math.max(1, Math.min(1.6, 700/Math.min(VW, VH))); nis.x += dx*g; nis.y -= dy*g; nis.ex = e.clientX; nis.ey = e.clientY; nis.et = e.timeStamp; if (ayar.ogr < 400 && (ayar.ogr += Math.abs(dx)+Math.abs(dy)) >= 400){ ayarKaydet(); kumUygula(); } }
(function(){ var A = $('alan'); A.addEventListener('pointerdown', function(e){ e.preventDefault(); sesAc(); try { A.setPointerCapture(e.pointerId); } catch(x){} if (e.clientX < VW*.5){ if (joy.p !== null) return; joy.p = e.pointerId; jE.x = Math.max(joyR()*.6, e.clientX); jE.y = Math.min(VH-joyR()*.6, e.clientY); jB.classList.add('on'); joyGit(e); } else if (nis.p === null) nisBas(e); });
  A.addEventListener('pointermove', function(e){ if (e.pointerId === joy.p) joyGit(e); else if (e.pointerId === nis.p) nisGit(e); });
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){ A.addEventListener(n, function(e){ if (e.pointerId === joy.p) joyBirak(); else if (e.pointerId === nis.p) nis.p = null; }); }); })();
function kumUygula(){ var j = ayar.kum === 'joy', o = ekran === 'oyun'; $('tus').classList.toggle('joy', j); $('alan').style.display = jB.style.display = j && o ? 'block' : 'none'; $('nisI').style.display = j && o && ayar.ogr < 400 ? 'block' : 'none'; if (j && o){ joyDin(); $('nisI').style.setProperty('--n', ($('bAtes').offsetHeight+34)+'px'); } }
function kumDegis(){ ayar.kum = ayar.kum === 'joy' ? 'tus' : 'joy'; ayarKaydet(); tuslarBirak(); kumUygula(); gozUygula(); }
Object.keys(TUS).forEach(function(i){ var q = $(i);
  q.addEventListener('pointerdown', function(e){ e.preventDefault(); sesAc(); try { q.setPointerCapture(e.pointerId); } catch(x){} parmak[e.pointerId] = i; if (i === 'bAtes'){ tekAt = true; if (ayar.kum === 'joy' && nis.p === null) nisBas(e); } tusYaz(); });
  q.addEventListener('pointermove', function(e){ if (!(e.pointerId in parmak)) return; if (ayar.kum === 'joy'){ if (e.pointerId === nis.p) nisGit(e); return; } /* ATEŞ basılıyken kaydırınca da nişan alınır */ var h = document.elementFromPoint(e.clientX, e.clientY), y = h && h.closest ? h.closest('button') : null; y = y && TUS[y.id] ? y.id : null; if (y === parmak[e.pointerId]) return; parmak[e.pointerId] = y; tusYaz(); });
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){ q.addEventListener(n, function(e){ delete parmak[e.pointerId]; if (e.pointerId === nis.p) nis.p = null; tusYaz(); }); }); });
var KLV = {ArrowUp:'ileri', ArrowDown:'geri', ArrowLeft:'ksol', ArrowRight:'ksag', ' ':'ates', a:'sol', d:'sag', w:'yuk', s:'asa'};
addEventListener('keydown', function(e){ if (ekran !== 'oyun' || !KLV[e.key]) return; e.preventDefault(); if (e.repeat) return; sesAc(); klv[KLV[e.key]] = 1; if (e.key === ' ') tekAt = true; tusYaz(); });
addEventListener('keyup', function(e){ if (KLV[e.key]){ delete klv[KLV[e.key]]; tusYaz(); } }); addEventListener('blur', tuslarBirak);
document.addEventListener('touchmove', function(e){ if (ekran === 'oyun') e.preventDefault(); }, {passive:false});
document.addEventListener('gesturestart', function(e){ e.preventDefault(); }); document.addEventListener('contextmenu', function(e){ e.preventDefault(); });
document.addEventListener('visibilitychange', function(){ if (document.hidden){ kaydet(); if (AC) AC.suspend(); } else if (AC && ekran !== 'mola') AC.resume(); }); addEventListener('pagehide', kaydet);
/* Yön ya da tank değişince: süren durak yeni ölçüye göre yeniden kurulur (kazanılan altın durur) */
function yenidenKur(){ var bh = oy.hal; merTemiz(); S.temizle(); oy.at = []; oy.iz = null; oy.duvar = []; oy.donen = null; oy.sn.forEach(function(s){ s.m = S.sandikKoy(s.x, s.z, s.s); }); if (bh === 'vur') durakKur(); }
addEventListener('resize', function(){ olcu(); tuslarBirak(); kumUygula(); gozUygula(); if (oy && oy.hal === 'vur') yenidenKur(); });
window.CIKIS_GIZLE = function(){ return ekran === 'oyun' || ekran === 'garaj' || ekran === 'deneme' || ekran === 'harita' || ekran === 'album'; };

var son = 0; function kare(t){ requestAnimationFrame(kare); if (window.__DUR) return; var dt = Math.min(.05, (t-son)/1000||0); son = t; tik(dt); }
function tik(dt){ if (ekran === 'oyun'){ var n = Math.max(1, Math.ceil(dt/.017)); for (var i=0;i<n && ekran === 'oyun';i++) adim(dt/n); hudYaz(); if (ekran === 'oyun') ipucu(); if ((msT -= dt) < 0) $('mesaj').style.opacity = 0; yazAdim(dt); ciz(); S.olc(dt); muzikSur(); } else if (ekran === 'garaj'){ z += dt; if (RSM.length){ var rs = RSM.shift(); S.resim(rs[0], rs[1]); } gCiz(); } else if (ekran === 'harita'){ z += dt; haritaAdim(dt); } else if (ekran === 'album'){ if (RSM.length){ rs = RSM.shift(); S.resim(rs[0], rs[1]); if (!RSM.length) S.geriDon(); } } else if (ekran === 'deneme'){ if (S.deneme.adim(dt)) deneBitir(); else if (!window.__CIZME) S.deneme.ciz(); } else if (ekran === 'menu'){ z += dt; ciz(); } }
window.TANK = {tik:tik, durum:function(){ return {ekran:ekran, oy:oy, K:K, VW:VW, VH:VH, yol:yol, yan:yan, z:z, hiz:hiz, egim:egim, yon:yon, kalk:kalk, tus:tus, joy:joy, kum:ayar.kum, rz:oy ? oy.rz*RUZ : 0}; }, yer:function(t){ return S.ekran(t.x, t.y, t.z); }, istenen:istenen, duvarda:duvarda, TOP:TOP, YC:YC, yonu:function(){ var d = namluYon(); return {x:V3.x, y:V3.y, z:V3.z, dx:d.x, dy:d.y, dz:d.z}; }, basla:basla, gorevMi:gorevMi, yollar:yollar, gorev:function(b, k, kit){ var y = yollar(b)[k]; basla(b, {ar:y.ar, zor:y.zor, D:y.D, kit:kit}); }, alan:alan, birles:birles, para:para, S:S, yukle:function(k){ K = birles(bos(), k); tankHazir(); }};
sec = K.bol; olcu(); goster('menu'); tankHazir(); sahneHazir(temaNo(sec), sec, 60);
S.hazirla(function(){ tik(0); $('hazir').remove(); requestAnimationFrame(kare); }); if (window.DY && DY.molaGoster) DY.molaGoster();
