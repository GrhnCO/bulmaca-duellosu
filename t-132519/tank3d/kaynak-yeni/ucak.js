/* Tank Ustası 3B: savaş uçakları. Tank ve helikopterle aynı arayüzü verir; garaj, kutlama ve kart resimleri farkı bilmez.
   Biçimler gerçek türlerden: çevik jet (tek motor, üçgen kanat, önde küçük kanatçık), çift motorlu jet (iki dik kuyruk, büyük hava girişleri), hayalet jet (köşeli gövde, yatık kuyruk).
   x ileri, y yukarı, z yana. İniş takımı yerdeyken açık, havada kapalı. Motor ağzı sabit renktir, yanıp sönmez. */
import * as THREE from 'three';
import { V, M, MAT, yk, sil, koy, sekil, kalin, doku, sadelestir, at } from './temel.js';
import { renk, fuzeCiz } from './kamyon.js';
import { govde } from './heli.js';

const PI = Math.PI, IKI = [-1, 1], CAM = M(0x4F6B78, { roughness: 0.16, metalness: 0.45 }), KOR = M(0xB0592E, { roughness: 0.6, emissive: 0x7A3516, emissiveIntensity: 0.5 });
/* Yatık levha (kanat): noktalar [x, z]; iki yana aynalanır */
function kanat(g, n, kal, m, y, dih = 0, zo = 0) { IKI.forEach((q) => { let p = n.map(([x, z]) => [x, q * z]); if (THREE.ShapeUtils.area(p.map((a) => new THREE.Vector2(a[0], a[1]))) < 0) p = p.reverse(); const e = koy(g, kalin(sekil(p), kal, Math.min(0.03, kal / 3)), m, 0, y, q * zo, PI / 2 - q * dih); e.updateMatrix(); }); }
/* Dik levha (kuyruk): noktalar [x, y]; yatık: dışa eğim */
function kuyruk(g, n, m, z, yatik) { koy(g, kalin(sekil(n), 0.09, 0.025), m, 0, 0, z, yatik); }
function motor(g, x, y, z, r, k) { koy(g, sil(r * 0.86, r, 0.5 + k * 0.1, 22), MAT.koyu, x, y, z, 0, 0, PI / 2); koy(g, sil(r * 0.9, r * 0.9, 0.08, 22), k > 1 ? MAT.pirinc : MAT.celik, x - 0.26 - k * 0.05, y, z, 0, 0, PI / 2); koy(g, sil(r * 0.68, r * 0.68, 0.06, 20), KOR, x - 0.29 - k * 0.05, y, z, 0, 0, PI / 2); }
function kokpit(g, B, x, y, b = 1) { koy(g, govde([[x + 1.25 * b, y - 0.1, 0.1, 0.05], [x + 0.75 * b, y + 0.06, 0.29, 0.24], [x, y + 0.14, 0.36, 0.34], [x - 0.6 * b, y + 0.1, 0.3, 0.28], [x - 1.05 * b, y, 0.12, 0.12]]), CAM); koy(g, new THREE.TorusGeometry(0.36, 0.022, 6, 20, PI), B.koyu, x + 0.35 * b, y + 0.1, 0, 0, PI / 2, 0); }

const TIP = {
  /* çevik: tek motor, üçgen kanat, ön kanatçık */
  av(g, B, m) {
    koy(g, govde([[4.3, 0, 0.03, 0.03], [3.9, 0, 0.14, 0.13], [3.1, 0.02, 0.3, 0.29], [2.2, 0.06, 0.4, 0.4], [1.0, 0.04, 0.5, 0.5, 2.8], [-1.0, 0, 0.55, 0.54, 2.8], [-2.6, 0, 0.5, 0.5], [-3.3, 0, 0.42, 0.42]]), B.ana); koy(g, sil(0.02, 0.03, 0.6, 8), MAT.celik, 4.5, 0, 0, 0, 0, -PI / 2);
    kokpit(g, B, 2.1, 0.34); koy(g, govde([[1.1, 0.42, 0.3, 0.2], [0, 0.42, 0.24, 0.2], [-1.6, 0.36, 0.14, 0.14], [-2.6, 0.3, 0.06, 0.06]]), B.ana);
    IKI.forEach((q) => { koy(g, govde([[1.5, -0.05, 0.16, 0.28, 3.5], [1.3, -0.05, 0.2, 0.32, 3.5], [0, -0.05, 0.2, 0.3, 3], [-1.4, 0, 0.08, 0.12]]).translate(0, 0, q * 0.5), B.acik); koy(g, yk(0.05, 0.46, 0.24, 0.02), MAT.siyah, 1.51, -0.05, q * 0.5); });
    kanat(g, [[0.7, 0.4], [-2.2, 3.05], [-2.75, 3.05], [-2.85, 0.4]], 0.1, B.ana, -0.08); kanat(g, [[-2.38, 1.0], [-2.44, 2.9], [-2.75, 2.98], [-2.85, 1.0]], 0.12, B.acik, -0.08); kanat(g, [[2.15, 0.35], [1.35, 1.3], [1.05, 1.3], [1.25, 0.35]], 0.07, B.koyu, 0.2);
    kuyruk(g, [[-1.5, 0.35], [-2.8, 2.05], [-3.4, 2.05], [-3.25, 0.35]], B.ana, 0, 0); kuyruk(g, [[-2.62, 1.75], [-2.82, 2.06], [-3.41, 2.06], [-3.38, 1.75]], B.acik, 0, 0); motor(g, -3.45, 0, 0, 0.42, m.mo || 0);
    return { L: 8.6, en: 3.05, ust: 2.05, mk: [1.3, -0.12, 0.72], uc: [-2.45, 3.05], fz: [[-1.0, -0.36, 1.35], [-1.6, -0.36, 2.15]], tk: [[2.5, 0], [-1.1, 0.75]], goz: V(2.0, 0.62, 0) };
  },
  /* çift motorlu: iki dik kuyruk, iki büyük giriş */
  cf(g, B, m) {
    koy(g, govde([[4.9, 0.1, 0.03, 0.03], [4.4, 0.1, 0.18, 0.17], [3.5, 0.13, 0.36, 0.36], [2.5, 0.16, 0.44, 0.46], [1.0, 0.1, 0.5, 0.46, 3], [-1.8, 0.05, 0.55, 0.36, 3.5], [-3.2, 0, 0.4, 0.2, 3]]), B.ana); kokpit(g, B, 2.6, 0.5, 1.1); koy(g, govde([[1.5, 0.52, 0.32, 0.22], [0, 0.46, 0.3, 0.18], [-1.8, 0.36, 0.12, 0.08]]), B.ana);
    IKI.forEach((q) => { koy(g, govde([[1.5, -0.02, 0.32, 0.4, 5], [0.2, -0.04, 0.36, 0.42, 4.5], [-1.8, -0.02, 0.42, 0.42, 2.6], [-3.3, 0, 0.4, 0.4]]).translate(0, 0, q * 0.68), B.ana); koy(g, yk(0.06, 0.66, 0.5, 0.03), MAT.siyah, 1.5, -0.02, q * 0.68); koy(g, yk(0.5, 0.07, 0.6, 0.02), B.koyu, 1.65, 0.4, q * 0.68, 0, 0, -0.12); motor(g, -3.5, 0, q * 0.68, 0.4, m.mo || 0);
      kuyruk(g, [[-1.9, 0.3], [-2.9, 2.15], [-3.5, 2.15], [-3.45, 0.3]], B.ana, q * 1.02, q * 0.08); kuyruk(g, [[-2.72, 1.82], [-2.91, 2.16], [-3.51, 2.16], [-3.5, 1.82]], B.acik, q * 1.02, q * 0.08); });
    kanat(g, [[1.0, 0.85], [-1.5, 3.5], [-2.2, 3.5], [-1.9, 0.85]], 0.11, B.ana, 0.08); kanat(g, [[-1.55, 1.3], [-1.75, 3.0], [-2.12, 3.1], [-1.95, 1.3]], 0.13, B.koyu, 0.08); kanat(g, [[-2.5, 0.95], [-3.5, 2.2], [-4.0, 2.2], [-3.9, 0.95]], 0.08, B.acik, 0);
    return { L: 9.4, en: 3.5, ust: 2.2, mk: [1.2, 0.26, 1.06], uc: [-1.85, 3.5], fz: [[-0.6, -0.3, 1.75], [-1.0, -0.3, 2.6]], tk: [[3.0, 0], [-1.0, 0.95]], goz: V(2.5, 0.8, 0) };
  },
  /* hayalet: köşeli gövde, yatık kuyruk, füzeleri gövdenin altında */
  hy(g, B, m) {
    const f = (S) => govde(S, 8);
    koy(g, f([[4.5, 0, 0.03, 0.02, 1.6], [3.6, 0.03, 0.42, 0.22, 1.5], [2.3, 0.08, 0.72, 0.42, 1.5], [0.6, 0.06, 1.12, 0.48, 1.6], [-1.6, 0.04, 1.15, 0.44, 1.6], [-3.1, 0, 0.8, 0.26, 1.7]]), B.ana); kokpit(g, B, 2.2, 0.3, 1.05); koy(g, f([[1.3, 0.38, 0.4, 0.2, 1.6], [-0.6, 0.36, 0.42, 0.18, 1.6], [-2.6, 0.22, 0.2, 0.06, 1.6]]), B.koyu);
    IKI.forEach((q) => { koy(g, kalin(sekil([[1.75, -0.24], [1.3, 0.26], [0.9, 0.26], [1.1, -0.24]]), 0.34, 0.02), MAT.siyah, 0, 0, q * 0.84); koy(g, yk(0.9, 0.05, 0.36, 0.02), B.koyu, 1.05, 0.3, q * 0.84); koy(g, yk(0.5 + (m.mo || 0) * 0.08, 0.34, 0.52, 0.04), MAT.koyu, -3.15, 0, q * 0.36); koy(g, yk(0.05, 0.2, 0.4, 0.02), KOR, -3.42 - (m.mo || 0) * 0.04, 0, q * 0.36); if (m.mo > 1) koy(g, yk(0.08, 0.38, 0.56, 0.03), MAT.pirinc, -3.3, 0, q * 0.36);
      kuyruk(g, [[-1.9, 0.1], [-3.1, 1.75], [-3.8, 1.75], [-3.4, 0.1]], B.ana, q * 0.95, q * 0.5); });
    kanat(g, [[1.3, 0.8], [-1.0, 3.3], [-1.7, 3.3], [-2.3, 2.4], [-2.2, 0.8]], 0.1, B.ana, 0.04); kanat(g, [[-1.75, 1.2], [-1.95, 2.3], [-2.28, 2.36], [-2.2, 1.2]], 0.12, B.acik, 0.04); kanat(g, [[-2.3, 0.7], [-3.6, 2.0], [-4.15, 1.75], [-3.7, 0.6]], 0.07, B.koyu, 0);
    return { L: 8.8, en: 3.3, ust: 1.7, mk: [2.3, -0.1, 0.72], uc: [-1.35, 3.3], fz: [[0.1, -0.52, 0.42], [-0.9, -0.52, 0.85]], tk: [[2.6, 0], [-0.9, 0.9]], goz: V(2.1, 0.58, 0), dip: 1 };
  }
};
const YER = 1.15; /* tekerlekler açıkken gövdenin yerden yüksekliği */
export const UCAKLAR = Object.keys(TIP);
export function ucakYap(C, o) {
  const B = renk(o.hr || 0), m = o.hm || {}, kok = new THREE.Group(), ic = new THREE.Group(), hv = new THREE.Group(), g = new THREE.Group(); ic.rotation.y = PI / 2; kok.add(ic); ic.add(hv); hv.position.y = YER;
  const P = TIP[o.ar](g, B, m), mn = m.mk || 0, kn = m.fz || 0;
  IKI.forEach((q) => { const [mx, my, mz] = P.mk; for (let i = 0; i <= mn; i++) { koy(g, sil(0.035, 0.035, 0.7, 10), MAT.celik, mx + 0.45, my - i * 0.13, q * mz, 0, 0, -PI / 2); koy(g, yk(0.5, 0.11, 0.12, 0.03), i ? MAT.pirinc : MAT.koyu, mx, my - i * 0.13, q * mz); } koy(g, sil(0.05, 0.05, 0.9, 10), kn ? MAT.pirinc : MAT.koyu, P.uc[0], P.dip ? 0.04 : 0, q * P.uc[1], 0, 0, PI / 2); });
  const fz = new THREE.Group(), yer = kn > 1 ? P.fz : [P.fz[0]]; IKI.forEach((q) => yer.forEach(([x, y, z]) => { const a = new THREE.Group(); fuzeCiz(a, B, 0.12, kn ? 1.4 : 1.1); a.position.set(x, y, q * z); fz.add(a); koy(g, yk(0.5, 0.2, 0.06, 0.02), MAT.koyu, x, y + 0.2, q * z); })); const fuze = sadelestir(fz); hv.add(sadelestir(g), fuze);
  /* iniş takımı */
  const tg = new THREE.Group(); P.tk.forEach(([x, z]) => (z ? IKI : [0]).forEach((q) => { const r = z ? 0.26 : 0.2, h = YER - r; koy(tg, sil(0.05, 0.06, h, 10), MAT.celik, x, -h / 2, q * z); koy(tg, sil(r, r, z ? 0.17 : 0.13, 20), MAT.lastik, x, -h, q * z + q * 0.1, PI / 2); koy(tg, sil(r * 0.45, r * 0.45, 0.19, 12), MAT.celik, x, -h, q * z + q * 0.1, PI / 2); })); const teker = sadelestir(tg); hv.add(teker);
  const kule = new THREE.Group(), namlu = new THREE.Group(); kule.add(namlu); ic.add(kule); kule.visible = false;
  let dolu = 1, icte = false, yatX = 0, yatY = 0, irt = YER, ucar = 0; const wv = V(0, 0, 0);
  const T = { kok, kule, namlu, ucak: o.ar, hv, olcu: { L: P.L, yuk: YER + P.ust * 0.8, en: P.en, tepe: YER + P.ust, dis: P.en, prj: 2, bic: 0 }, bic: null, uz: 1, goz: P.goz,
    ucus(a, b, yer_) { ucar = 1; yatX += (a - yatX) * 0.08; yatY += (b - yatY) * 0.08; irt += ((yer_ ? YER : YER + 1.4) - irt) * 0.05; },
    fuzeDolu(h) { dolu = h; fuze.visible = h > 0.04 && !icte; fuze.position.x = -(1 - h) * 0.4; }, tekerAc(v) { teker.visible = v > 0.02; teker.scale.y = Math.max(0.02, v); },
    icGor(v) { icte = !!v; hv.visible = !v; if (!v) T.fuzeDolu(dolu); },
    guncelle() { if (ucar) { hv.rotation.set(yatY, 0, yatX); hv.position.y = irt; } ucar = 0; },
    /* uçuş sahnesinde gövde kendi ortasından döner */
    havada() { hv.position.y = 0; hv.rotation.set(0, 0, 0); },
    mkUcu(v) { T.mkY = -(T.mkY || 1); return hv.localToWorld(v.set(P.mk[0] + 0.85, P.mk[1], T.mkY * P.mk[2])); }, rkUcu(v, i = 0) { return hv.localToWorld(v.set(P.fz[0][0] + 0.6, P.fz[0][1], (i % 2 ? 1 : -1) * P.fz[0][2])); }, kanatUcu(v, q) { return hv.localToWorld(v.set(P.uc[0] - 0.4, 0, q * P.uc[1])); }, egzoz(v) { return hv.localToWorld(v.set(-P.L * 0.45, 0, 0)); },
    ucu(v) { return T.mkUcu(v); }, mili(v) { return hv.getWorldPosition(v); }, hvUcu(v) { return hv.getWorldPosition(v); },
    at() { at(kok); } };
  wv.set(0, 0, 0); return T;
}

/* Pilotsuz robot uçak: içinde kimse yok. Anteni, robot gözleri ve arkasında, yanlarında, karnında halkalı tahtaları var. Burnu -z yönünde. */
const RG = [M(0x6E7F8C, { roughness: 0.55, metalness: 0.25 }), M(0x8A6B45, { roughness: 0.75 }), M(0x5E7560, { roughness: 0.6, metalness: 0.15 })], GOZ = M(0xE0B95A, { roughness: 0.35, emissive: 0x6B4A12, emissiveIntensity: 0.5 }), ron = {};
const KREM = M(0xB8B2A3, { roughness: 0.9 }); /* tahtanın açık halkası: parlak beyaz değil, yakından geçince göz almasın */
function halkali(g, x, y, z, r, ry, rx = 0) { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); g.add(q); [[r, KREM, 0], [r * 0.72, MAT.kirmizi, 0.02], [r * 0.44, KREM, 0.04], [r * 0.2, MAT.kirmizi, 0.06]].forEach(([a, m, d]) => koy(q, sil(a, a, 0.08, 26), m, 0, 0, d, PI / 2)); }
export function robotUcak(tn, guc) { const k = tn + '|' + (guc ? 1 : 0); if (!ron[k]) { const g = new THREE.Group(), q = new THREE.Group(), A = RG[tn % 3]; q.rotation.y = PI / 2; g.add(q);
    koy(q, govde([[1.9, 0, 0.2, 0.2], [1.6, 0, 0.5, 0.48, 3], [0.4, 0.04, 0.62, 0.6, 3.4], [-1.2, 0.04, 0.5, 0.5, 3], [-2.1, 0.06, 0.32, 0.34]]), A); koy(q, yk(0.12, 0.3, 0.8, 0.04), MAT.siyah, 1.72, 0.16, 0); IKI.forEach((s) => { koy(q, sil(0.12, 0.12, 0.1, 16), GOZ, 1.8, 0.18, s * 0.2, 0, 0, PI / 2); koy(q, sil(0.2, 0.24, 1.5, 16), MAT.koyu, -0.5, -0.12, s * 1.25, 0, 0, PI / 2); koy(q, sil(0.17, 0.17, 0.06, 14), MAT.siyah, 0.27, -0.12, s * 1.25, 0, 0, PI / 2); });
    kanat(q, [[0.8, 0.4], [0.1, 2.9], [-0.7, 2.9], [-0.7, 0.4]], 0.12, A, 0.05); kanat(q, [[0.16, 2.5], [0.05, 2.92], [-0.72, 2.92], [-0.72, 2.5]], 0.14, MAT.pirinc, 0.05); kanat(q, [[-1.4, 0.3], [-1.9, 1.2], [-2.3, 1.2], [-2.2, 0.3]], 0.08, MAT.koyu, 0.1); IKI.forEach((s) => kuyruk(q, [[-1.3, 0.35], [-1.9, 1.15], [-2.3, 1.15], [-2.15, 0.35]], A, s * 0.42, s * 0.25));
    koy(q, sil(0.02, 0.02, 0.6, 6), MAT.siyah, 0.3, 0.9, 0); koy(q, new THREE.SphereGeometry(0.08, 10, 8), MAT.kirmizi, 0.3, 1.22, 0); if (guc) { kanat(q, [[0.9, 0.3], [0.7, 1.0], [-0.9, 1.0], [-0.9, 0.3]], 0.2, MAT.celik, 0.16); koy(q, sil(0.3, 0.34, 0.2, 18), MAT.celik, -0.3, 0.7, 0); }
    halkali(g, 0, 0.1, 2.2, 0.85, 0); IKI.forEach((s) => halkali(g, s * 0.66, 0.05, 0.4, 0.42, s * PI / 2)); halkali(g, 0, -0.62, 0.2, 0.42, 0, PI / 2); ron[k] = sadelestir(g); }
  const k_ = new THREE.Group(); k_.add(ron[k].clone()); return k_; }
