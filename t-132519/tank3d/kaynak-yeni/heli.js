/* Tank Ustası 3B: helikopterler. Tank ve kamyonla aynı arayüzü verir (kule, namlu, olcu, ucu...).
   Biçimler gerçek türlerden: saldırı (dar gövde, arka arkaya iki koltuk, kısa kanat, burun altı top), nakliye (iki pervane, arka rampa), keşif (yuvarlak cam, kızak, tepede kamera küresi).
   x ileri, y yukarı, z yana. Gövde "hv" grubunda havada durur ve yatar; nişan (kule) yatmaz, dengeli kalır.
   Pervane uçarken soluk ve yavaş dönen bir dairedir: ışık sınırı için, hızlandırma. */
import * as THREE from 'three';
import { V, M, MAT, yk, sil, koy, sekil, kalin, doku, sadelestir, at } from './temel.js';
import { renk, fuzeCiz } from './kamyon.js';

const PI = Math.PI, IKI = [-1, 1], CAM = M(0x4F6B78, { roughness: 0.18, metalness: 0.45 }), HAVA = 1.5;
const DISK = new THREE.MeshBasicMaterial({ color: 0xA3ACB2, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }), SOLUK = new THREE.MeshBasicMaterial({ color: 0x8A949B, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });

/* Kesitlerden yumuşak gövde: [x, orta y, yarı en, yarı yükseklik, köşelilik (2 yuvarlak, 4 kutumsu)] */
export function govde(S, sg = 22) {
  const p = [], uv = [], ix = [], n = sg + 1; S.forEach(([x, y, w, h, k = 2.4]) => { for (let i = 0; i <= sg; i++) { const a = i / sg * PI * 2, c = Math.cos(a), s = Math.sin(a); p.push(x, y + h * Math.sign(s) * Math.abs(s) ** (2 / k), w * Math.sign(c) * Math.abs(c) ** (2 / k)); uv.push(0, 0); } });
  for (let j = 0; j < S.length - 1; j++) for (let i = 0; i < sg; i++) { const a = j * n + i, b = a + n; ix.push(a, a + 1, b, a + 1, b + 1, b); }
  [[0, 1], [S.length - 1, 0]].forEach(([j, t]) => { const o = p.length / 3; p.push(S[j][0], S[j][1], 0); uv.push(0, 0); for (let i = 0; i < sg; i++) t ? ix.push(o, j * n + i + 1, j * n + i) : ix.push(o, j * n + i, j * n + i + 1); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
/* Pervane: duruyorken gerçek kanatlar, uçarken soluk daire */
function pervane(yer, x, y, z, r, n, dik) {
  const k = new THREE.Group(); k.position.set(x, y, z); if (dik) k.rotation.x = PI / 2; yer.add(k); const kt = new THREE.Group(), don = new THREE.Group(), sk = new THREE.Group(), en = dik ? 0.13 : 0.26;
  koy(kt, sil(dik ? 0.09 : 0.17, dik ? 0.09 : 0.2, dik ? 0.1 : 0.2, 14), MAT.celik); const kan = (g, m, kalinlik) => { for (let i = 0; i < n; i++) { const q = new THREE.Group(); q.rotation.y = i * PI * 2 / n; koy(q, yk(r - 0.2, kalinlik, en, 0.01), m, r / 2 + 0.1, 0.02, 0); g.add(q); } }; kan(kt, MAT.koyu, 0.035); kan(sk, SOLUK, 0.01);
  const dur = sadelestir(kt), uc = sadelestir(sk), gb = new THREE.Group(); koy(gb, sil(dik ? 0.09 : 0.17, dik ? 0.09 : 0.2, dik ? 0.1 : 0.2, 14), MAT.celik); const gobek = sadelestir(gb), d = new THREE.Mesh(new THREE.CircleGeometry(r, 40).rotateX(-PI / 2), DISK); d.position.y = 0.01; don.add(dur, uc); k.add(don, gobek, d); d.renderOrder = uc.renderOrder = 2; uc.traverse((m) => { m.renderOrder = 2; });
  return { don, k, uc(v) { dur.visible = !v; uc.visible = gobek.visible = d.visible = v; } };
}

/* ---------- üç çeşit: gövdeyi kurar, ölçülerini ve takma yerlerini döner ---------- */
const TIP = {
  sa(g, B, m) {
    koy(g, govde([[3.35, 1.0, 0.1, 0.1], [3.2, 1.0, 0.3, 0.26], [2.75, 1.03, 0.44, 0.42, 3], [1.9, 1.08, 0.5, 0.52, 3.2], [0.9, 1.15, 0.55, 0.6, 3.2], [-0.4, 1.2, 0.54, 0.56, 3], [-1.3, 1.3, 0.36, 0.38], [-2.4, 1.24, 0.22, 0.25], [-3.7, 1.2, 0.15, 0.18], [-3.95, 1.2, 0.06, 0.1]]), B.ana);
    /* arka arkaya iki koltuk: basamaklı cam */
    koy(g, govde([[2.75, 1.42, 0.12, 0.06], [2.35, 1.5, 0.33, 0.28], [1.75, 1.6, 0.37, 0.36, 3], [1.62, 1.62, 0.3, 0.3]]), CAM); koy(g, govde([[1.68, 1.72, 0.2, 0.2], [1.35, 1.8, 0.38, 0.38, 3], [0.7, 1.84, 0.4, 0.38, 3], [0.4, 1.8, 0.3, 0.28]]), CAM);
    IKI.forEach((q) => { [[2.1, 1.62, 0.5], [1.05, 1.86, 0.5]].forEach(([x, y, w]) => koy(g, yk(0.05, 0.44, 0.03, 0.01), B.koyu, x, y, q * 0.375)); koy(g, yk(2.3, 0.05, 0.05, 0.02), B.koyu, 1.5, 1.42, q * 0.47); });
    koy(g, yk(0.05, 0.05, 0.72, 0.02), B.koyu, 1.68, 1.92, 0);
    /* motorlar, egzoz, mil */
    IKI.forEach((q) => { koy(g, govde([[0.75, 1.72, 0.12, 0.14], [0.6, 1.72, 0.25, 0.26, 3], [-0.6, 1.7, 0.25, 0.26, 3], [-0.85, 1.7, 0.16, 0.18]]).translate(0, 0, q * 0.56), B.acik); koy(g, sil(0.17, 0.17, 0.05, 16), MAT.siyah, 0.75, 1.72, q * 0.56, 0, 0, PI / 2); egzoz(g, m, -0.95, 1.72, q * 0.62); });
    koy(g, govde([[0.75, 2.0, 0.1, 0.05], [0.5, 2.02, 0.26, 0.2], [-0.5, 2.0, 0.26, 0.18], [-1.4, 1.75, 0.08, 0.06]]), B.koyu); koy(g, sil(0.1, 0.16, 0.42, 12), MAT.celik, 0.1, 2.3, 0);
    /* kısa kanat */
    koy(g, yk(0.72, 0.09, 2.9, 0.04), B.koyu, 0.05, 1.18, 0); IKI.forEach((q) => { koy(g, yk(0.76, 0.12, 0.06, 0.03), B.acik, 0.05, 1.18, q * 1.46); [0.86, 1.28].forEach((z) => koy(g, yk(0.42, 0.14, 0.07, 0.02), MAT.koyu, 0.05, 1.07, q * z)); });
    /* kuyruk */
    koy(g, kalin(sekil([[-3.2, 1.25], [-3.95, 1.12], [-4.35, 2.45], [-4.0, 2.5]]), 0.11, 0.03), B.ana); koy(g, kalin(sekil([[-3.96, 2.24], [-4.29, 2.24], [-4.35, 2.45], [-4.01, 2.5]]), 0.12, 0.03), B.acik); koy(g, yk(0.5, 0.06, 1.7, 0.03), B.koyu, -3.75, 1.2, 0);
    /* tekerler: önde iki, kuyrukta bir */
    IKI.forEach((q) => { koy(g, yk(0.1, 0.62, 0.1, 0.03), MAT.koyu, 1.0, 0.48, q * 0.62, q * 0.32, 0, 0.25); koy(g, sil(0.24, 0.24, 0.17, 20), MAT.lastik, 0.92, 0.24, q * 0.76, PI / 2); koy(g, sil(0.11, 0.11, 0.19, 12), MAT.celik, 0.92, 0.24, q * 0.76, PI / 2); }); koy(g, yk(0.09, 0.95, 0.09, 0.02), MAT.koyu, -3.3, 0.62, 0, 0, 0, -0.2); koy(g, sil(0.16, 0.16, 0.12, 16), MAT.lastik, -3.4, 0.16, 0, PI / 2); koy(g, sil(0.22, 0.22, 0.3, 18), MAT.koyu, 3.05, 0.95, 0); koy(g, sil(0.08, 0.08, 0.06, 12), CAM, 3.27, 0.97, 0.09, 0, 0, PI / 2);
    return { r: [[0.1, 2.52, 0, 3.3, 4]], kr: [-4.12, 2.3, 0.16, 0.68], L: 7.4, en: 1.5, bo: 2.6, ust: 2.7, top: [2.35, 0.5], fz: [[0.86, 0.88], [1.28, 0.88]], fx: 0.05, mk: [0.35, 0.72, 0.62], goz: V(-0.7, 1.5, 0), pl: [-1.62, 0.98, 0] };
  },
  na(g, B, m) {
    koy(g, govde([[4.05, 1.0, 0.25, 0.2], [3.9, 1.05, 0.6, 0.5, 3], [3.4, 1.18, 0.84, 0.78, 4], [2.6, 1.28, 0.92, 0.92, 5], [-2.4, 1.28, 0.92, 0.92, 5], [-3.2, 1.38, 0.9, 0.8, 5], [-3.7, 1.55, 0.84, 0.6, 5]]), B.ana);
    /* burun camları */
    koy(g, govde([[3.98, 1.32, 0.5, 0.16, 3], [3.72, 1.52, 0.72, 0.3, 4], [3.3, 1.66, 0.8, 0.36, 4], [3.05, 1.7, 0.78, 0.32, 4]]), CAM); koy(g, yk(0.75, 0.05, 0.07, 0.02), B.koyu, 3.55, 1.88, 0, 0, 0, -0.42); IKI.forEach((q) => koy(g, yk(0.07, 0.56, 0.05, 0.02), B.koyu, 3.42, 1.64, q * 0.82));
    /* pervane kuleleri: ön kısa, arka uzun */
    koy(g, govde([[3.3, 2.1, 0.12, 0.1], [2.9, 2.3, 0.4, 0.3, 3], [2.0, 2.28, 0.4, 0.28, 3], [1.2, 2.14, 0.24, 0.1]]), B.ana); koy(g, govde([[-1.4, 2.18, 0.1, 0.08], [-2.1, 2.5, 0.34, 0.5, 3], [-2.9, 2.75, 0.38, 0.78, 3], [-3.7, 2.7, 0.3, 0.72, 3], [-3.95, 2.7, 0.12, 0.5]]), B.ana); koy(g, yk(3.4, 0.12, 0.36, 0.05), B.koyu, 0.2, 2.2, 0); koy(g, sil(0.1, 0.14, 0.32, 12), MAT.celik, 2.5, 2.66, 0); koy(g, sil(0.1, 0.14, 0.34, 12), MAT.celik, -3.05, 3.62, 0);
    IKI.forEach((q) => { /* motor, yan depo, yuvarlak camlar, tekerler */
      koy(g, govde([[-2.0, 2.3, 0.1, 0.12], [-2.15, 2.3, 0.26, 0.27], [-3.2, 2.3, 0.26, 0.27], [-3.5, 2.3, 0.18, 0.18]]).translate(0, 0, q * 0.72), B.acik); koy(g, sil(0.18, 0.18, 0.05, 16), MAT.siyah, -1.98, 2.3, q * 0.72, 0, 0, PI / 2); egzoz(g, m, -3.55, 2.3, q * 0.74);
      koy(g, govde([[2.1, 0.72, 0.1, 0.16], [1.9, 0.72, 0.26, 0.3, 4], [-2.0, 0.72, 0.26, 0.3, 4], [-2.3, 0.72, 0.1, 0.16]]).translate(0, 0, q * 0.98), B.koyu);
      [1.9, 1.0, 0.1, -0.8, -1.7].forEach((x) => { koy(g, sil(0.2, 0.2, 0.05, 20), B.koyu, x, 1.55, q * 0.915, PI / 2); koy(g, sil(0.155, 0.155, 0.07, 20), CAM, x, 1.55, q * 0.915, PI / 2); });
      [[2.0, 0.3], [-2.0, 0.3]].forEach(([x, r]) => { koy(g, yk(0.12, 0.4, 0.12, 0.03), MAT.koyu, x, 0.42, q * 0.86); koy(g, sil(r, r, 0.2, 22), MAT.lastik, x, r, q * 1.02, PI / 2); koy(g, sil(r * 0.48, r * 0.48, 0.22, 14), MAT.celik, x, r, q * 1.02, PI / 2); });
      koy(g, yk(4.6, 0.05, 0.03, 0.01), B.acik, 0.2, 1.12, q * 0.925); });
    /* arka rampa: arkadan bakınca görünen kapı */
    koy(g, yk(0.06, 0.98, 1.36, 0.05), B.koyu, -3.5, 1.02, 0, 0, 0, 0.62); [-0.45, 0, 0.45].forEach((z) => koy(g, yk(0.06, 0.88, 0.05, 0.01), MAT.celik, -3.54, 1.02, z, 0, 0, 0.62)); koy(g, yk(0.05, 0.42, 1.36, 0.05), MAT.koyu, -3.72, 1.72, 0);
    return { r: [[2.5, 2.84, 0, 2.95, 3], [-3.05, 3.82, 0, 2.95, 3]], s: 0.8, L: 8.2, en: 1.35, bo: 3.4, ust: 3.95, top: [3.3, 0.42], fz: [[1.42, 0.78], [1.42, 0.44]], fx: 0.3, kol: 1.2, mk: [1.5, 1.3, 1.08], goz: V(-0.4, 1.35, 0), pl: [-3.86, 1.3, 0] };
  },
  ke(g, B, m) {
    koy(g, govde([[1.9, 1.0, 0.1, 0.1], [1.65, 1.02, 0.42, 0.36], [1.1, 1.08, 0.62, 0.55], [0.3, 1.16, 0.68, 0.64], [-0.5, 1.22, 0.58, 0.56], [-1.1, 1.36, 0.3, 0.3], [-1.7, 1.46, 0.15, 0.16], [-3.4, 1.56, 0.09, 0.1], [-3.55, 1.56, 0.04, 0.05]]), B.ana);
    koy(g, govde([[1.86, 1.16, 0.18, 0.12], [1.55, 1.3, 0.46, 0.36], [1.0, 1.46, 0.6, 0.46], [0.35, 1.52, 0.62, 0.44], [0.12, 1.5, 0.5, 0.34]]), CAM); koy(g, yk(1.7, 0.05, 0.06, 0.02), B.koyu, 1.0, 1.9, 0, 0, 0, -0.32); IKI.forEach((q) => { koy(g, yk(0.07, 0.8, 0.05, 0.02), B.koyu, 0.62, 1.52, q * 0.62); koy(g, yk(0.18, 0.04, 0.04, 0.01), MAT.krom, 0.3, 1.24, q * 0.68); });
    koy(g, govde([[0.55, 1.96, 0.1, 0.06], [0.3, 2.02, 0.34, 0.2, 3], [-0.6, 1.96, 0.32, 0.2, 3], [-1.0, 1.8, 0.12, 0.1]]), B.acik); koy(g, sil(0.08, 0.12, 0.5, 12), MAT.celik, 0, 2.36, 0); IKI.forEach((q) => egzoz(g, m, -0.72, 2.0, q * 0.3));
    /* tepedeki kamera küresi: keşif türünün işareti */
    koy(g, sil(0.05, 0.07, 0.4, 10), MAT.celik, 0, 2.78, 0); koy(g, new THREE.SphereGeometry(0.27, 20, 14), B.koyu, 0, 3.1, 0); IKI.forEach((q) => koy(g, sil(0.09, 0.09, 0.06, 14), CAM, 0.25, 3.12, q * 0.1, 0, 0, PI / 2));
    /* kuyruk ve kızaklar */
    koy(g, kalin(sekil([[-3.1, 1.6], [-3.45, 1.55], [-3.8, 2.3], [-3.55, 2.32]]), 0.07, 0.02), B.acik); koy(g, kalin(sekil([[-3.2, 1.52], [-3.5, 1.54], [-3.62, 1.05], [-3.45, 1.02]]), 0.06, 0.02), B.acik); koy(g, yk(0.34, 0.05, 1.3, 0.02), B.koyu, -2.6, 1.5, 0); IKI.forEach((q) => { koy(g, yk(0.36, 0.34, 0.04, 0.02), B.acik, -2.6, 1.55, q * 0.66);
      koy(g, sil(0.05, 0.05, 2.7, 10), MAT.koyu, 0.25, 0.06, q * 0.78, 0, 0, PI / 2); koy(g, sil(0.05, 0.05, 0.32, 10), MAT.koyu, 1.68, 0.16, q * 0.78, 0, 0, -0.75); [0.95, -0.35].forEach((x) => koy(g, sil(0.045, 0.045, 0.66, 8), MAT.koyu, x, 0.34, q * 0.62, -q * 0.55)); });
    return { r: [[0, 2.62, 0, 2.6, 4]], kr: [-3.62, 1.66, 0.12, 0.46], L: 5.6, en: 1.15, bo: 2.5, ust: 3.35, top: [1.15, 0.36], fz: [[1.12, 0.86], [1.12, 0.56]], fx: 0.1, kol: 0.95, mk: [0.55, 0.62, 0.66], goz: V(-0.35, 1.25, 0), pl: [-1.45, 1.05, 0] };
  }
};
function egzoz(g, m, x, y, z) { const k = m.mo || 0; koy(g, sil(0.13 + k * 0.03, 0.16 + k * 0.03, 0.3 + k * 0.12, 16), MAT.koyu, x, y, z, 0, 0, PI / 2 - 0.15); koy(g, sil(0.1 + k * 0.03, 0.1 + k * 0.03, 0.31 + k * 0.12, 14), MAT.siyah, x - 0.01, y, z, 0, 0, PI / 2 - 0.15); if (k) koy(g, sil(0.17 + k * 0.03, 0.17 + k * 0.03, 0.07, 16), k > 1 ? MAT.pirinc : MAT.krom, x + 0.02, y, z, 0, 0, PI / 2 - 0.15); }

export function heliYap(C, o) {
  const B = renk(o.hr || 0), m = o.hm || {}, kok = new THREE.Group(), ic = new THREE.Group(), hv = new THREE.Group(), g = new THREE.Group(); ic.rotation.y = PI / 2; kok.add(ic); ic.add(hv); hv.position.y = 0;
  const P = TIP[o.ar](g, B, m), s = P.s || 1, kn = m.fz || 0, mn = m.mk || 0;
  /* kanadı olmayanlara yan kol */
  if (P.kol) koy(g, yk(0.34, 0.08, P.fz[0][0] * 2 + 0.2, 0.03), B.koyu, P.fx, P.fz[0][1] + 0.24, 0);
  IKI.forEach((q) => { if (P.kol) { koy(g, yk(0.5, 0.1, 0.08, 0.02), MAT.koyu, P.fx, P.fz[0][1] + 0.18, q * P.fz[0][0]); if (kn > 1) koy(g, yk(0.12, 0.4, 0.06, 0.02), MAT.koyu, P.fx, P.fz[1][1] + 0.15, q * P.fz[1][0]); } });
  /* yan makineliler */
  const [mx, my, mz] = P.mk; if (mn) IKI.forEach((q) => { koy(g, yk(0.5, 0.2, 0.18, 0.03), MAT.koyu, mx, my, q * (mz + 0.06)); koy(g, yk(0.2, 0.18, 0.14, 0.02), MAT.pirinc, mx - 0.1, my - 0.16, q * (mz + 0.06)); (mn > 1 ? [-0.05, 0.05] : [0]).forEach((z) => koy(g, sil(0.028, 0.028, 0.75, 10), MAT.celik, mx + 0.55, my + 0.02, q * (mz + 0.06) + z, 0, 0, -PI / 2)); if (mn > 1) koy(g, sil(0.09, 0.09, 0.08, 14), MAT.celik, mx + 0.86, my + 0.02, q * (mz + 0.06), 0, 0, -PI / 2); });
  hv.add(sadelestir(g)); ic.scale.setScalar(s);
  /* plaka: kuyruğun altında, arkadan okunur */
  let pM = null; if (o.pl) { const t = doku(320, 84, (c) => { c.fillStyle = '#EDEFF0'; c.fillRect(0, 0, 320, 84); c.strokeStyle = '#22282C'; c.lineWidth = 7; c.strokeRect(4, 4, 312, 76); c.fillStyle = '#22282C'; c.font = '900 56px Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.pl, 160, 45, 296); }); pM = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }); koy(hv, new THREE.PlaneGeometry(0.84, 0.22), pM, P.pl[0], P.pl[1], P.pl[2], 0, -PI / 2, 0); }
  /* füzeler */
  const fz = new THREE.Group(), yer = kn > 1 ? P.fz : [P.fz[0]], fr = P.kol ? 0.13 : 0.15; IKI.forEach((q) => yer.forEach(([z, y]) => { const a = new THREE.Group(); fuzeCiz(a, B, fr, kn ? 1.5 : 1.15); a.position.set(P.fx + 0.1, y, q * z); fz.add(a); })); const fuze = sadelestir(fz); hv.add(fuze);
  const pv = P.r.map((r, i) => pervane(hv, r[0], r[1], r[2], r[3], r[4] + (m.mo > 1 && P.r.length < 2 ? 1 : 0))); if (P.kr) pv.push(pervane(hv, P.kr[0], P.kr[1], P.kr[2], P.kr[3], 4, 1));
  /* burun altındaki top: nişanla döner, gövde yatınca dengede kalır */
  const kule = new THREE.Group(), namlu = new THREE.Group(), tb = V(P.top[0], P.top[1], 0), kq = new THREE.Group(), nq = new THREE.Group(), bl = 1.15; koy(kq, sil(0.2, 0.24, 0.2, 18), MAT.koyu, 0, 0.12, 0); koy(kq, new THREE.SphereGeometry(0.19, 16, 12), B.koyu, 0, 0, 0); kule.add(sadelestir(kq)); koy(nq, yk(0.5, 0.16, 0.18, 0.04), MAT.koyu, 0.1, 0, 0); koy(nq, sil(0.05, 0.06, 0.95, 12), MAT.celik, 0.66, 0, 0, 0, 0, -PI / 2); koy(nq, sil(0.085, 0.085, 0.16, 12), MAT.koyu, 1.08, 0, 0, 0, 0, -PI / 2); const nm = sadelestir(nq); namlu.add(nm); kule.add(namlu); ic.add(kule);
  let dolu = 1, icte = false, t0 = 0, ucar = false, yatY = 0, yatX = 0, irt = HAVA; const e3 = V(0, 0, 0);
  const T = { kok, kule, namlu, heli: o.ar, havada: HAVA, olcu: { L: P.L * s, yuk: (HAVA + P.bo * 0.8) * s, en: P.en * s, tepe: (HAVA + P.ust) * s, dis: P.r[0][3] * s, prj: (HAVA + 0.7) * s, bic: 0 }, bic: null, uz: bl, goz: P.goz,
    /* a: burun eğimi (öne giderken eğilir), b: yana yatış, in: 1 yerde, 0 havada */
    ucus(a, b, yer_, z) { ucar = true; yatX += (a - yatX) * 0.08; yatY += (b - yatY) * 0.08; irt += ((yer_ ? 0.02 : HAVA + Math.sin(z * 1.1) * 0.05) - irt) * 0.05; },
    fuzeDolu(h) { dolu = h; fuze.visible = h > 0.04 && !icte; fuze.position.x = -(1 - h) * 0.5; },
    icGor(v) { icte = !!v; hv.visible = kule.visible = !v; if (!v) T.fuzeDolu(dolu); },
    guncelle(yol, geri, z = 0) { const dt = Math.min(0.05, Math.max(0, z - t0)); t0 = z; hv.rotation.set(yatY, 0, yatX); hv.position.y = ucar ? irt : 0; pv.forEach((p, i) => { p.uc(ucar); p.don.rotation.y += dt * (ucar ? 2 : 0.7) * (i % 2 ? -1 : 1); }); kule.position.copy(e3.copy(tb).applyEuler(hv.rotation)).add(hv.position); nm.position.x = -geri * 0.3; ucar = false; },
    ucu(v) { kok.updateMatrixWorld(true); return namlu.localToWorld(v.set(bl, 0, 0)); }, mili(v) { kok.updateMatrixWorld(true); return namlu.getWorldPosition(v); }, mkUcu(v) { T.mkY = -(T.mkY || 1); return hv.localToWorld(v.set(mx + 0.95, my, T.mkY * (mz + 0.06))); }, rkUcu(v, i = 0) { return hv.localToWorld(v.set(P.fx + 0.9, P.fz[0][1], (i % 2 ? 1 : -1) * P.fz[0][0])); }, hvUcu(v) { return hv.localToWorld(v.set(0, 0.4, 0)); },
    at() { at(kok); if (pM) { pM.map.dispose(); pM.dispose(); } } };
  T.guncelle(0, 0, 0); return T;
}
