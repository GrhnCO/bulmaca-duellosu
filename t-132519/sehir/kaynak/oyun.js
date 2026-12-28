/* Şehir Yarışı: ekranlar, kumanda, ses, kayıt */
import * as Mk from './mantik.js';
import { sahneKur } from './sahne.js';
const $ = (i) => document.getElementById(i), { kis, PIST, TUR, ARABA, ZOR, ODUL } = Mk;
const KA = 'sy_kayit', KY = 'sy_kayit_yedek', AY = 'sy_ayar', AD = ['Tofita-san', 'Baba'];
const oku = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
let K = Mk.birlestir(oku(KA), oku(KY)); const ayar = Object.assign({ ses: 1, muzik: true }, oku(AY) || {});
const kaydet = () => { try { const j = JSON.stringify(K); localStorage.setItem(KA, j); localStorage.setItem(KY, j); } catch (e) {} }, ayarKaydet = () => { try { localStorage.setItem(AY, JSON.stringify(ayar)); } catch (e) {} };
const para = () => K.kz - K.hc;
const S = sahneKur($('sahne'));
/* oyuncunun seçtiği renk (ortak/renk.js); yalnız oyuncuların arabasına uygulanır */
const ARENK = window.ARENK, hex = (n) => '#' + n.toString(16).padStart(6, '0'), sayi = (h) => parseInt(h.slice(1), 16);
const boyali = (k) => { const r = ARENK.boya('sehir', k.id, ''); return r ? { ...k, renk: sayi(r), renk2: sayi(ARENK.sus(r, hex(k.renk2))), gor: k.id + '|' + r } : k; };
const RES = S.resim(ARABA.map(boyali));
const menuAraba = () => { const y = Mk.yarisKur([{ ad: '', araba: K.sec[0] }], 5, 1, 3); y.A.forEach((a) => { if (a.no !== undefined) a.araba = boyali(a.araba); }); S.kur(y); };
let W = 1, H = 1, ekran = 'menu', iki = false, Y = null, oy = [], sonSn = 0, no = 0, tohum = (Date.now() & 0xffff) || 1;

/* ---------- ses: dosya yok; davul ve bas yok (sürekli vuruş istenmiyor) ---------- */
let AC = null, ana, muz, efk, gur, motor = [];
const SEV = [0, 0.3, 0.6];
function sesAc() { if (AC) { if (AC.state === 'suspended' && !document.getElementById('cikP')) AC.resume(); return; } try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } ana = AC.createGain(); ana.connect(AC.destination); muz = AC.createGain(); muz.connect(ana); efk = AC.createGain(); efk.connect(ana); sesUygula(); }
function sesUygula() { if (!AC) return; ana.gain.setTargetAtTime(SEV[ayar.ses], AC.currentTime, 0.1); muz.gain.setTargetAtTime(ayar.muzik ? 0.5 : 0, AC.currentTime, 0.2); }
function nota(f, g, s, tip, v, h) { if (!AC) return; const t = AC.currentTime + g, o = AC.createOscillator(), k = AC.createGain(); o.type = tip; o.frequency.value = f; o.connect(k); k.connect(h || efk); k.gain.setValueAtTime(0.0001, t); k.gain.exponentialRampToValueAtTime(v, t + 0.025); k.gain.exponentialRampToValueAtTime(0.0001, t + s); o.start(t); o.stop(t + s + 0.05); }
function hisir(g, s, v, fr) { if (!AC) return; if (!gur) { gur = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const t = AC.currentTime + g, b = AC.createBufferSource(), f = AC.createBiquadFilter(), k = AC.createGain(); b.buffer = gur; f.type = 'lowpass'; f.frequency.value = fr; b.connect(f); f.connect(k); k.connect(efk); k.gain.setValueAtTime(0.0001, t); k.gain.exponentialRampToValueAtTime(v, t + 0.04); k.gain.exponentialRampToValueAtTime(0.0001, t + s); b.start(t); b.stop(t + s + 0.05); }
const CAL = { say: () => nota(440, 0, 0.25, 'triangle', 0.3), basla: () => { nota(880, 0, 0.6, 'triangle', 0.3); nota(660, 0, 0.6, 'triangle', 0.2); }, altin: () => { nota(988, 0, 0.12, 'sine', 0.13); nota(1319, 0.06, 0.18, 'sine', 0.11); }, nitro: () => { hisir(0, 1.5, 0.22, 1300); nota(180, 0, 1.2, 'triangle', 0.14); }, ok: () => { nota(523, 0, 0.16, 'triangle', 0.14); nota(784, 0.08, 0.22, 'triangle', 0.14); }, duba: () => { hisir(0, 0.16, 0.25, 900); nota(240, 0, 0.12, 'triangle', 0.15); }, duvar: () => hisir(0, 0.3, 0.25, 480), tok: () => hisir(0, 0.18, 0.2, 380), bitti: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * 0.13, 0.3, 'triangle', 0.2)), al: () => [392, 523, 659, 784].forEach((f, i) => nota(f, i * 0.1, 0.3, 'triangle', 0.18)) };
function motorKur(n) { motorSus(); if (!AC) return; for (let i = 0; i < n; i++) { const o = AC.createOscillator(), o2 = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'sawtooth'; o2.type = 'triangle'; f.type = 'lowpass'; f.frequency.value = 340; g.gain.value = 0.0001; o.connect(f); o2.connect(f); f.connect(g); g.connect(efk); o.start(); o2.start(); motor.push({ o, o2, f, g }); } }
function motorSus() { motor.forEach((m) => { try { m.g.gain.setTargetAtTime(0.0001, AC.currentTime, 0.1); m.o.stop(AC.currentTime + 0.5); m.o2.stop(AC.currentTime + 0.5); } catch (e) {} }); motor = []; }
function motorCal() { motor.forEach((m, i) => { const a = oy[i]; if (!a) return; const v = Math.abs(a.v), vit = Math.min(4, Math.floor(v / 9)), d = (v - vit * 9) / 9, t = AC.currentTime, f = 48 + vit * 9 + d * 34; m.o.frequency.setTargetAtTime(f, t, 0.08); m.o2.frequency.setTargetAtTime(f * 1.5, t, 0.08); m.f.frequency.setTargetAtTime(260 + v * 9, t, 0.1); m.g.gain.setTargetAtTime((a.g.gaz > 0 ? 0.075 : 0.045) / motor.length ** 0.5, t, 0.12); }); }
/* müzik: her yarışta başka ezgi, yumuşak ve davulsuz */
let mz = null; function muzikKur(t) { const r = Mk.rnd(t), g = [[0, 2, 4, 7, 9], [0, 2, 4, 5, 7, 9]][r() * 2 | 0]; mz = { k: [262, 294, 330, 349][r() * 4 | 0], g, akor: [0, [5, -3, 7][r() * 3 | 0], [5, 7][r() * 2 | 0], 0, -3, 5, 7, 7], m: Array.from({ length: 32 }, (_, i) => (i % 2 === 0 || r() < 0.35 ? g[r() * g.length | 0] + (r() < 0.3 ? 12 : 0) : null)), i: 0, t: 0, a: 60 / (108 + r() * 16) / 2 }; }
function muzik() { if (!AC || !mz || !ayar.muzik || ekran !== 'oyun' || AC.state !== 'running') return; if (mz.t < AC.currentTime) mz.t = AC.currentTime + 0.05; while (mz.t < AC.currentTime + 0.3) { const g = mz.t - AC.currentTime, ak = mz.akor[(mz.i >> 3) % 8], n = mz.m[mz.i % 32], F = (q) => mz.k * 2 ** (q / 12); if (mz.i % 8 === 0) [0, 4, 7].forEach((q) => nota(F(ak + q), g, mz.a * 7.5, 'sine', 0.05, muz)); if (n !== null) nota(F(n + (ak === 0 ? 0 : 0)), g, mz.a * 1.7, 'triangle', 0.1, muz); mz.t += mz.a; mz.i++; } }

/* ---------- oyuncu panelleri: her oyuncunun kendi joystick'i ve NİTRO düğmesi ---------- */
const PN = [0, 1].map((i) => { const d = $('p' + i); d.innerHTML = '<div class="alan"></div><div class="ust"><div class="sr"><b>1.</b><span>/6</span></div><div class="tr"></div></div><div class="ms"><span></span></div><div class="jb"><b>SÜR</b><i></i></div><div class="hz"><b>0</b> km/s</div><button class="nt" type="button"><i></i><span>NİTRO</span><em><u></u><u></u><u></u></em></button>'; const q = (s) => d.querySelector(s); return { d, alan: q('.alan'), sr: q('.sr b'), srn: q('.sr span'), tr: q('.tr'), ms: q('.ms'), jb: q('.jb'), hz: q('.hz b'), hzk: q('.hz'), nt: q('.nt'), u: d.querySelectorAll('.nt u'), joy: { x: 0, y: 0, p: null, ex: 0, ey: 0 }, son: {} }; });
const klv = {};
PN.forEach((p, i) => {
  const J = p.joy, R = () => p.jb.offsetWidth / 2 || 60, yaz = (x, y) => { p.jb.style.transform = `translate(${J.ex.toFixed(1)}px,${J.ey.toFixed(1)}px)`; p.jb.lastChild.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; };
  p.dinlen = () => { J.p = null; J.x = J.y = 0; p.jb.classList.remove('on'); const r = R(); J.ex = r + (iki ? 22 : 34); J.ey = p.d.clientHeight - r - 34; yaz(0, 0); };
  const git = (e) => { const k = p.d.getBoundingClientRect(), r = R(), X = e.clientX - k.left, Yy = e.clientY - k.top; let dx = X - J.ex, dy = Yy - J.ey; const l = Math.hypot(dx, dy); if (l > r) { J.ex += dx * (1 - r / l); J.ey += dy * (1 - r / l); dx *= r / l; dy *= r / l; } const x = dx / r; J.x = Math.sign(x) * kis((Math.abs(x) - 0.12) / 0.7, 0, 1) ** 1.25; J.y = -dy / r; yaz(dx, dy); };
  p.alan.addEventListener('pointerdown', (e) => { e.preventDefault(); sesAc(); if (J.p !== null) return; const k = p.d.getBoundingClientRect(); try { p.alan.setPointerCapture(e.pointerId); } catch (x) {} J.p = e.pointerId; J.ex = Math.max(R() * 0.7, e.clientX - k.left); J.ey = Math.min(k.height - R() * 0.7, e.clientY - k.top); p.jb.classList.add('on'); git(e); });
  p.alan.addEventListener('pointermove', (e) => { if (e.pointerId === J.p) git(e); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => p.alan.addEventListener(n, (e) => { if (e.pointerId === J.p) p.dinlen(); }));
  p.nt.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); sesAc(); if (oy[i]) oy[i].g.nitro = 1; });
});
const birak = () => { PN.forEach((p) => p.dinlen()); for (const k in klv) delete klv[k]; };
window.addEventListener('keydown', (e) => { if (ekran !== 'oyun') return; klv[e.code] = 1; if (e.code === 'Space' && oy[0]) oy[0].g.nitro = 1; if (e.code === 'KeyQ' && oy[1]) oy[1].g.nitro = 1; if (/Arrow|Space/.test(e.code)) e.preventDefault(); });
window.addEventListener('keyup', (e) => { delete klv[e.code]; });
/* joystick'e dokunmak gaz demektir (yana itince de gider); aşağı çekmek fren ve geri */
function girdi(i) { const a = oy[i], J = PN[i].joy, t = i ? ['KeyW', 'KeyS', 'KeyA', 'KeyD'] : ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']; let g = 0, d = 0; if (J.p !== null) { g = J.y < -0.62 ? -1 : 1; d = -J.x; } if (klv[t[0]]) g = 1; if (klv[t[1]]) g = -1; if (klv[t[2]]) d = 1; if (klv[t[3]]) d = -1; a.g.gaz = g; a.g.dir = d; }

/* ---------- ekranlar ---------- */
function goster(ad) { ekran = ad; document.querySelectorAll('.ekran').forEach((e) => e.classList.toggle('acik', e.id === ad)); const o = ad === 'oyun'; document.body.classList.toggle('oy', o); document.body.classList.toggle('iki', iki); $('hrt').style.display = o ? 'block' : 'none'; PN.forEach((p, i) => { p.d.style.display = o && (i === 0 || iki) ? 'block' : 'none'; }); if (o) requestAnimationFrame(() => birak()); if (ad === 'menu') menuYaz(); if (ad === 'sec') secYaz(); if (ad === 'ayarlar') ayarYaz(); boyut(); }
function menuYaz() { $('mPara').textContent = para(); $('mz').innerHTML = ''; ZOR.forEach((z, i) => { const b = document.createElement('button'); b.textContent = z.ad; b.className = K.zor === i ? 'sc' : ''; b.onclick = () => { K.zor = i; kaydet(); menuYaz(); }; $('mz').appendChild(b); }); }
let secO = 0;
function secYaz() { $('sPara').textContent = para(); const T = $('sTab'); T.innerHTML = ''; T.style.display = iki ? '' : 'none'; $('sBas').textContent = iki ? AD[secO] + ' arabasını seçsin' : 'Arabanı seç'; if (iki) AD.forEach((a, i) => { const b = document.createElement('button'); b.textContent = a + ': ' + Mk.arabaBul(K.sec[i]).ad; b.className = 'o' + i + (secO === i ? ' sc' : ''); b.onclick = () => { secO = i; secYaz(); }; T.appendChild(b); });
  const l = $('sL'), sa = Mk.arabaBul(K.sec[secO]), eskiR = $('sRenk'), kopya = (t) => { t.getContext('2d').drawImage(RES[sa.id], 0, 0, t.width, t.height); }; l.innerHTML = '';
  const rp = ARENK.pano({ ad: sa.ad, kendi: hex(sa.renk), secili: ARENK.al('sehir', sa.id), resim: kopya, sec: (r) => { ARENK.koy('sehir', sa.id, r); sesAc(); CAL.altin(); Object.assign(RES, S.resim([boyali(sa)])); const q = l.querySelector('.kr.sc canvas'); if (q) kopya(q); } });
  rp.id = 'sRenk'; rp.className += ' rnkUst'; if (eskiR) eskiR.remove(); l.parentNode.insertBefore(rp, l); const en = { hiz: [34, 42], ivme: [11, 15.5], tut: [1.55, 1.88] };
  ARABA.forEach((a) => { const v = K.sahip.includes(a.id), b = document.createElement('button'), sc = K.sec[secO] === a.id, ob = iki && K.sec[1 - secO] === a.id, ek = a.fiyat - para(); b.type = 'button'; b.className = 'kr' + (sc ? ' sc o' + secO : '') + (v ? '' : ' kl'); const c = document.createElement('canvas'); c.width = 432; c.height = 240; c.getContext('2d').drawImage(RES[a.id], 0, 0); b.appendChild(c); const cb = (n, d) => { const k = Math.round(1 + 4 * (a[d] - en[d][0]) / (en[d][1] - en[d][0])); return `<div class="cb"><span>${n}</span>${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= k ? 'd' : ''}"></i>`).join('')}</div>`; };
    b.insertAdjacentHTML('beforeend', `<b>${a.ad}</b>${cb('Hız', 'hiz')}${cb('Kalkış', 'ivme')}${cb('Dönüş', 'tut')}<em>${v ? (sc ? 'Seçildi' : ob ? AD[1 - secO] + ' seçti' : 'Seç') : ek > 0 ? `${a.fiyat} altın · ${ek} altın daha topla` : `Al: ${a.fiyat} altın`}</em>`);
    b.onclick = () => { sesAc(); if (!v) { if (ek > 0) return; K.hc += a.fiyat; K.sahip.push(a.id); CAL.al(); } else if (ob) return; K.sec[secO] = a.id; kaydet(); secYaz(); }; if (ob || (!v && ek > 0)) b.setAttribute('aria-disabled', 'true'); l.appendChild(b); }); }
function ayarYaz() { $('aSes').textContent = 'Ses: ' + ['Kapalı', 'Kısık', 'Orta'][ayar.ses]; $('aMuz').textContent = 'Müzik: ' + (ayar.muzik ? 'Açık' : 'Kapalı'); }
function mesaj(i, t, sn = 1.8) { const m = PN[i].ms; m.firstChild.textContent = t; m.style.opacity = 1; PN[i].msT = /^\d$/.test(t) ? sn : Math.max(sn, OKU.sure(t)); }

function basla() {
  sesAc(); if (iki && K.sec[0] === K.sec[1]) { K.sec[1] = K.sahip.find((x) => x !== K.sec[0]); kaydet(); } no++; tohum = (tohum * 48271 + 11) % 2147483647;
  Y = Mk.yarisKur((iki ? [0, 1] : [0]).map((i) => ({ ad: AD[i], araba: K.sec[i] })), iki ? 4 : 5, K.zor, tohum); oy = Y.A.filter((a) => a.no !== undefined).sort((a, b) => a.no - b.no); oy.forEach((a) => { a.yatan = 0; a.odul = 0; }); PN.forEach((p) => { p.son = {}; p.msT = 0; p.ms.style.opacity = 0; });
  oy.forEach((a) => { a.araba = boyali(a.araba); }); sonSn = 0; S.kur(Y); motorKur(oy.length); muzikKur(tohum); harT(); goster('oyun'); oy.forEach((_, i) => mesaj(i, 'Hazır ol!', 1.2));
}
/* toplanan altın hemen kasaya girer: yarıda bırakınca da kaybolmaz */
function kasa() { oy.forEach((a) => { const t = a.altin + a.odul; if (t > a.yatan) { K.kz += t - a.yatan; a.yatan = t; } }); kaydet(); }
const sure = (t) => { const d = Math.floor(t / 60), s = t - d * 60; return d + ':' + (s < 10 ? '0' : '') + s.toFixed(1).replace('.', ','); };
function bitir() { kasa(); K.yaris++; if (oy.some((a) => a.derece === 1)) K.birinci++; kaydet(); motorSus(); const kaz = oy.reduce((t, a) => t + a.altin + a.odul, 0), en = oy.slice().sort((a, b) => a.derece - b.derece)[0];
  $('oBas').textContent = iki ? (en.no ? 'Baba önce geldi!' : 'Tofita-san önce geldi!') : en.derece === 1 ? 'Birinci oldun!' : en.derece <= 3 ? en.derece + '. oldun, kürsüdesin!' : 'Yarış tamam, ' + en.derece + '. oldun!';
  $('oTab').innerHTML = Y.A.slice().sort((a, b) => a.sira - b.sira).map((a) => `<tr class="${a.no === undefined ? '' : 'o' + a.no}"><td>${a.sira}.</td><td>${a.ad}<small>${a.araba.ad}</small></td><td>${a.bitti ? sure(a.bitti) : 'yolda'}</td></tr>`).join('');
  $('oNot').innerHTML = oy.map((a) => `<b>${iki ? a.ad + ': ' : ''}${a.altin} altın topladı${iki ? '' : 'n'} + ${a.odul} ödül</b>`).join('<br>') + `<br>Kasada ${para()} altın var.`; const s = ARABA.find((a) => !K.sahip.includes(a.id)); if (s && kaz && para() >= s.fiyat) $('oNot').innerHTML += `<br>${s.ad} alınabilir!`; goster('sonuc'); }

function olaylar() { for (const o of Y.olay) { const a = o[1], n = a && a.no, ben = n !== undefined; switch (o[0]) {
  case 'say': CAL.say(); S.isik(4 - a); PN.forEach((_, i) => oy[i] && mesaj(i, String(a), 0.95)); break;
  case 'basla': CAL.basla(); S.isik(4); oy.forEach((_, i) => mesaj(i, 'Başla!', 1)); break;
  case 'altin': if (ben) CAL.altin(); break; case 'nitro': case 'ok': case 'duba': case 'duvar': if (ben) CAL[o[0]](); break; case 'tok': if (ben || o[2].no !== undefined) CAL.tok(); break;
  case 'duzelt': if (ben) mesaj(n, 'Araba düzeldi, devam!'); break;
  case 'bitti': if (ben) { a.odul = ODUL[a.derece - 1]; kasa(); CAL.bitti(); mesaj(n, a.derece + '. oldun!' + (iki && oy.some((q) => !q.bitti) ? ' Yarış sürüyor' : ''), 9); } break; } } }

/* ---------- küçük harita ---------- */
const hc = $('hrt').getContext('2d'); let hTab, hf; function harT() { const x = PIST.nk.map((p) => p.x), z = PIST.nk.map((p) => p.z), a = Math.min(...x), b = Math.max(...x), c = Math.min(...z), d = Math.max(...z), o = Math.min(288 / (b - a), 156 / (d - c)); hf = (p) => [16 + (p.x - a) * o, 12 + (p.z - c) * o]; hTab = document.createElement('canvas'); hTab.width = 320; hTab.height = 180; const g = hTab.getContext('2d'); const yol = () => { g.beginPath(); PIST.nk.forEach((p, i) => { if (i % 4 === 0) g.lineTo(...hf(p)); }); g.closePath(); }; g.lineJoin = 'round'; g.lineWidth = 15; g.strokeStyle = 'rgba(24,29,33,.7)'; yol(); g.stroke(); g.lineWidth = 9; g.strokeStyle = '#DAD6C8'; yol(); g.stroke(); const s = hf(PIST.nk[0]); g.fillStyle = '#2F5674'; g.fillRect(s[0] - 2, s[1] - 9, 5, 18); }
function harita() { hc.clearRect(0, 0, 320, 180); hc.drawImage(hTab, 0, 0); Y.A.slice().sort((a, b) => (a.no === undefined ? 0 : 1) - (b.no === undefined ? 0 : 1)).forEach((a) => { const p = hf(a); hc.beginPath(); hc.arc(p[0], p[1], a.no === undefined ? 7 : 11, 0, 7); hc.fillStyle = a.no === 0 ? '#C7452B' : a.no === 1 ? '#2F5FA8' : '#5B666E'; hc.fill(); hc.lineWidth = 3; hc.strokeStyle = '#fff'; hc.stroke(); }); }
function hud(dt) { oy.forEach((a, i) => { const p = PN[i], s = p.son, y = (k, v, f) => { if (s[k] !== v) { s[k] = v; f(v); } }; y('sr', a.sira, (v) => { p.sr.textContent = v + '.'; }); y('n', Y.A.length, (v) => { p.srn.textContent = '/' + v; }); y('tr', a.bitti ? 'Bitti' : 'Tur ' + kis(Math.floor(a.il / PIST.L) + 1, 1, TUR) + '/' + TUR + ' · ' + a.altin + ' altın', (v) => { p.tr.textContent = v; }); y('hz', Math.round(Math.abs(a.v) * 3.6 / 2) * 2, (v) => { p.hz.textContent = v; });
    y('nt', Math.floor(a.nitro), (v) => { p.u.forEach((u, k) => u.classList.toggle('d', k < v)); p.nt.classList.toggle('bos', v < 1); }); y('na', a.nitT > 0, (v) => p.nt.classList.toggle('on', v)); if (a.ters > 1.2 && !(p.msT > 0)) mesaj(i, 'Ters yöndesin, geri dön!', 1); if (Y.bas && Y.t > 2.5 && a.v < 1 && !a.bitti && a.g.gaz === 0 && !(p.msT > 0)) mesaj(i, 'Sürmek için parmağını sol alta koy', 1); if (p.msT > 0) { p.msT -= dt; if (p.msT <= 0) p.ms.style.opacity = 0; } }); }

/* ---------- döngü ---------- */
let kal = 0, hs = 0, dur = false;
function tik(dt) {
  if (ekran === 'oyun' && !dur) { kal = Math.min(kal + dt, 0.1); while (kal >= 1 / 60) { oy.forEach((a, i) => { if (!a.bitti) girdi(i); }); Mk.adim(Y, 1 / 60); olaylar(); kal -= 1 / 60; } if (AC) motorCal(); muzik(); hud(dt); if ((hs = (hs + 1) % 3) === 0) harita(); if (oy.every((a) => a.bitti)) { sonSn += dt; if (sonSn > 3.4) { bitir(); return; } } }
  S.ciz(dur ? 0 : dt, ekran === 'oyun' ? oy : [], ekran !== 'oyun');
}
let on = 0; function kare(t) { requestAnimationFrame(kare); const d = Math.min(0.1, (t - on) / 1000 || 0.016); on = t; if (window.__DUR || dur) return; if (ekran === 'sec') return; tik(d); if (ekran === 'oyun') S.olc(d); }
function boyut() { W = window.innerWidth; H = window.innerHeight; const y = W >= H; document.body.classList.toggle('yan', y); S.boyut(W, H); if (ekran === 'oyun') requestAnimationFrame(birak); }
window.addEventListener('pagehide', () => { if (ekran === 'oyun' && oy.length) kasa(); }); window.addEventListener('resize', boyut); window.addEventListener('orientationchange', () => setTimeout(boyut, 300));
document.addEventListener('touchmove', (e) => { if (ekran === 'oyun' && e.cancelable) e.preventDefault(); }, { passive: false }); document.addEventListener('gesturestart', (e) => e.preventDefault());

$('bTek').onclick = () => { sesAc(); iki = false; secO = 0; goster('sec'); }; $('bIki').onclick = () => { sesAc(); iki = true; secO = 0; if (K.sec[0] === K.sec[1]) K.sec[1] = K.sahip.find((x) => x !== K.sec[0]); goster('sec'); };
$('sGeri').onclick = () => { menuAraba(); goster('menu'); }; $('sBasla').onclick = basla; $('bAyar').onclick = () => goster('ayarlar'); $('aGeri').onclick = () => goster('menu');
$('aSes').onclick = () => { ayar.ses = (ayar.ses + 1) % 3; ayarKaydet(); sesAc(); sesUygula(); ayarYaz(); CAL.altin(); }; $('aMuz').onclick = () => { ayar.muzik = !ayar.muzik; ayarKaydet(); sesUygula(); ayarYaz(); };
$('oYine').onclick = basla; $('oAraba').onclick = () => { secO = 0; goster('sec'); }; $('oMenu').onclick = () => goster('menu');
const birakMenu = () => { dur = false; kasa(); motorSus(); goster('menu'); };
window.MOLA = { oyunda: () => ekran === 'oyun', dur: () => { dur = true; kasa(); birak(); }, devam: () => { dur = false; on = performance.now(); sesAc(); }, ana: birakMenu, not: 'Topladığın altınlar kayıtlı.', ek: [{ ad: '↺ Baştan başla', yap: () => { dur = false; basla(); } }],
  durum: () => ({ d: ekran === 'oyun' ? no : null, b: iki ? 'Baba ile' : 'Tek', bit: !!(oy[0] && oy[0].bitti), il: Y && oy[0] ? kis(Math.round(oy[0].il / PIST.L / TUR * 100), 0, 100) : 0, kz: K.kz, hc: K.hc }) };
/* menünün arkasında başlangıç çizgisinde bekleyen arabalar */
menuAraba(); goster('menu'); $('hazir').remove(); requestAnimationFrame(kare);
window.SEHIR = { tik, durum: () => ({ ekran, Y, oy, K, iki }), S, Mk, basla, goster, iki: (v) => { iki = v; }, PN };
