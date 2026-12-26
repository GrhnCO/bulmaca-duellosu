/* Tank Ustası 3B: yeni tankların kendi ayrıntıları ve üç aşamalı parçalar (çelik, güçlendirilmiş, efsane).
   Ölçüler arac.js ile aynı: x ileri, y yukarı, z yana. Durağan her şey gövdeyle birleşir; yalnız dönenler ayrı kalır. */
import * as THREE from 'three';
import { M, MAT, yk, sil, koy, sekil, kalin, sadelestir } from './temel.js';

/* Tankın kendi boyası: garajda "Kendi boyası" seçiliyken kullanılır */
export const TBOYA = { t1: { r: ['#EDF2F5', '#C9D3DA', '#74838E', '#94A3AD'] }, t2: { r: ['#DDBF86', '#B98F55', '#6E5130', '#8E6A3C'] }, t3: { r: ['#6E9A86', '#3F6B5B', '#1F3D36', '#2F5348'] }, t4: { r: ['#7A8793', '#4B5763', '#252D35', '#36424D'] }, t5: { r: ['#8C5A48', '#5E3A31', '#2E1D1A', '#40302D'] } };
/* Kule biçimleri: tw ve e2 oranı */
export const KULE = [null,
  [[-0.62, -0.7], [-0.34, -1.0], [0.1, -0.96], [0.74, -0.16], [0.74, 0.16], [0.1, 0.96], [-0.34, 1.0], [-0.62, 0.7]],
  [[-0.86, -0.6], [-0.52, -0.88], [0.18, -0.92], [0.6, -0.4], [0.6, 0.4], [0.18, 0.92], [-0.52, 0.88], [-0.86, 0.6]],
  [[-0.56, -0.5], [-0.28, -0.98], [0.26, -0.98], [0.56, -0.5], [0.56, 0.5], [0.26, 0.98], [-0.28, 0.98], [-0.56, 0.5]],
  [[-0.8, -0.96], [-0.46, -1.14], [0.3, -0.84], [0.82, -0.2], [0.82, 0.2], [0.3, 0.84], [-0.46, 1.14], [-0.8, 0.96]],
  [[-0.74, -0.98], [-0.4, -1.2], [0.3, -1.2], [0.68, -0.62], [0.68, 0.62], [0.3, 1.2], [-0.4, 1.2], [-0.74, 0.98]]];

const TURUNCU = M(0xB8612E, { roughness: 0.55 }), SARI = M(0xC79A35, { roughness: 0.6 }), CAM = M(0x6E8C99, { roughness: 0.2, metalness: 0.4 }), TAHTA = M(0x8A6238, { roughness: 0.9 }), ALTIN = M(0xCFA23A, { roughness: 0.35, metalness: 0.6 });
const PI = Math.PI, IKI = [-1, 1];
/* c: arac.js'ten gelen ölçü ve gruplar */
export function parcaTak(c, tp, pr) {
  const { eg0, g, q, kule, ic, E, on, ar, yb, yt, hh, tw, th, e2, B, gv } = c, p = pr || {}, don = [], ex = c.ex, S1 = E + 0.06 + ex;
  const far = (G, x, y, z, r, rz = 0) => { koy(G, sil(r, r * 0.8, r * 1.1, 16), MAT.siyah, x, y, z, 0, 0, -PI / 2 + rz); koy(G, sil(r * 0.84, r * 0.84, 0.03, 16), MAT.far, x + r * 0.56 * Math.cos(rz), y + r * 0.56 * Math.sin(rz), z, 0, 0, -PI / 2 + rz); };
  const doner = (kok, x, y, z, kur, hiz, eks) => { const a = new THREE.Group(); kur(a); const s = sadelestir(a); s.position.set(x, y, z); kok.add(s); don.push([s, hiz, eks || 'y']); return s; };
  let tepe = 0;

  /* ---- tankların kendine özgü parçaları ---- */
  if (tp === 1) { /* Kar Leoparı: kayaklar, kar siperi, ısıtıcı, pençe izi */
    IKI.forEach((s) => { if (!p.db) koy(g, kalin(sekil([[0, 0], [0.7, 0], [0.95, 0.12], [1.12, 0.36], [1.06, 0.39], [0.9, 0.18], [0.68, 0.07], [0, 0.07]]), 0.34, 0.02), TURUNCU, on - 0.2, 0.04, s * (E - 0.95)); if (!p.db) koy(g, sil(0.035, 0.035, 0.6, 10), MAT.krom, on + 0.16, 0.34, s * (E - 0.95), 0, 0, 0.5);
      koy(g, yk(1.7, 0.05, 0.12, 0.02), TURUNCU, -0.35, yt + 0.12, s * (E - 0.1)); koy(g, yk(1.7, 0.05, 0.12, 0.02), TURUNCU, -0.35, yt + 0.12, s * (E - 0.26)); [-0.6, 0.6].forEach((x) => koy(g, yk(0.08, 0.16, 0.4, 0.02), MAT.siyah, -0.35 + x, yt + 0.08, s * (E - 0.18)));
      [0, 1, 2].forEach((i) => koy(q, yk(0.3, 0.035, 0.02, 0.005), MAT.siyah, tw * (0.02 + i * 0.05), th * (0.5 + i * 0.12), s * e2 * (0.99 - i * 0.05), s * -0.3, 0, 0.9)); });
    koy(q, kalin(sekil([[0, 0], [0.5, 0], [0.32, 0.26], [0, 0.26]]), e2 * 0.9, 0.03), B.koyu, -tw * 0.08, th - 0.02, e2 * 0.12); koy(q, yk(0.03, 0.14, e2 * 0.72, 0.01), CAM, tw * 0.29, th + 0.13, e2 * 0.12, 0, 0, 0.6);
    [-0.5, 0.5].forEach((z) => koy(g, sil(0.13, 0.13, 0.5, 16), MAT.krom, ar - 0.04, yb + hh * 0.9, z * E * 0.6, PI / 2, 0, 0)); }
  if (tp === 2) { /* Çöl Akrebi: bidonlar, tente, kum etekleri ve kulede kıvrılan nişan kuyruğu */
    IKI.forEach((s) => { for (let i = 0; i < 4; i++) { koy(g, yk(0.34, 0.46, 0.17, 0.04), i % 2 ? TURUNCU : B.acik, ar + 0.6 + i * 0.42, yb + 0.3, s * (S1 + 0.02)); koy(g, sil(0.04, 0.04, 0.07, 8), MAT.siyah, ar + 0.7 + i * 0.42, yb + 0.56, s * (S1 + 0.02)); }
      koy(g, yk(2.4, 0.05, 0.05, 0.01), MAT.koyu, ar + 1.2, yb + 0.3, s * (S1 + 0.13)); koy(g, kalin(sekil([[0, 0], [1.1, 0], [0.9, -0.42], [0.1, -0.42]]), 0.05, 0.01), B.koyu, on - 1.3, yb - 0.02, s * (S1 + 0.05)); });
    let x = -tw * 0.72, y = th * 0.8, a = 2.2; for (let i = 0; i < 6; i++) { const r = 0.17 - i * 0.017, l = 0.34; koy(q, yk(l, r * 2, r * 2.2, 0.05), i % 2 ? B.koyu : B.ana, x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2, 0, 0, 0, a); koy(q, sil(r * 0.95, r * 0.95, r * 2.5, 12), MAT.koyu, x, y, 0, PI / 2); x += Math.cos(a) * l; y += Math.sin(a) * l; a -= 0.46; }
    koy(q, new THREE.ConeGeometry(0.09, 0.34, 12), MAT.krom, x + 0.12, y - 0.06, 0, 0, 0, -PI / 2 - 0.5); koy(q, yk(0.2, 0.16, 0.26, 0.03), MAT.siyah, x - 0.02, y + 0.05, 0); far(q, x + 0.1, y + 0.08, 0, 0.07); tepe = 1.1;
    koy(q, sil(0.15, 0.15, e2 * 1.5, 12), MAT.bez, -tw * 0.9, 0.36, 0, PI / 2); }
  if (tp === 3) { /* Nehir Timsahı: yüzdürücüler, pervaneler, şnorkel, dalga kıran ve dişler */
    IKI.forEach((s) => { koy(g, new THREE.CapsuleGeometry(0.2, 2.9, 6, 16).rotateZ(PI / 2), B.acik, -0.1, yb + 0.3, s * (S1 + 0.02)); [-1.1, 0, 1.1].forEach((x) => koy(g, sil(0.212, 0.212, 0.07, 18), MAT.koyu, -0.1 + x, yb + 0.3, s * (S1 + 0.02), 0, 0, PI / 2));
      koy(g, new THREE.TorusGeometry(0.3, 0.05, 8, 24), MAT.koyu, ar - 0.3, 0.62, s * E * 0.5, 0, PI / 2, 0); koy(g, yk(0.34, 0.07, 0.07, 0.02), MAT.celik, ar - 0.16, 0.62, s * E * 0.5); doner(ic, ar - 0.3, 0.62, s * E * 0.5, (a) => { koy(a, sil(0.06, 0.03, 0.14, 12), MAT.pirinc, -0.02, 0, 0, 0, 0, PI / 2); for (let i = 0; i < 3; i++) { const f = i * 2.0944; koy(a, yk(0.03, 0.24, 0.13, 0.01), MAT.pirinc, 0, Math.cos(f) * 0.14, Math.sin(f) * 0.14, f, 0.5, 0); } }, 1, 'yol');
      for (let i = 0; i < 5; i++) koy(g, new THREE.ConeGeometry(0.06, 0.2, 8), MAT.beyaz, on - 0.02 - i * 0.02, yb - 0.02, s * (0.18 + i * 0.24), 0, 0, PI);
      koy(q, new THREE.SphereGeometry(0.17, 16, 12), B.koyu, tw * 0.36, th * 0.96, s * e2 * 0.5); koy(q, new THREE.SphereGeometry(0.1, 14, 10), SARI, tw * 0.42, th * 1.0, s * e2 * 0.54); });
    koy(g, yk(0.07, 0.62, 2 * E - 0.2, 0.03), B.koyu, on - 0.55, yt + 0.1, 0, 0, 0, 0.42); [-0.5, 0, 0.5].forEach((z) => koy(g, yk(0.05, 0.5, 0.07, 0.01), MAT.koyu, on - 0.49, yt + 0.1, z * E, 0, 0, 0.42));
    koy(q, sil(0.09, 0.09, 1.3, 14), B.koyu, -tw * 0.5, th + 0.5, -e2 * 0.62); koy(q, sil(0.09, 0.09, 0.34, 14), B.koyu, -tw * 0.43, th + 1.14, -e2 * 0.62, 0, 0, PI / 2); koy(q, new THREE.TorusGeometry(0.17, 0.05, 8, 18), TURUNCU, -tw * 0.62, th * 0.5, e2 * 0.7, 0, PI / 2, 0); tepe = 1.2; }
  if (tp === 4) { /* Fırtına Kartalı: kanatlar, yan füze bölmeleri, hava alığı, kokpit camı */
    IKI.forEach((s) => { koy(q, kalin(sekil([[-0.5, 0], [0.5, 0], [0.1, 0.5], [-0.5, 0.62]]), 0.07, 0.02), B.ana, -tw * 0.42, th * 0.8, s * e2 * 1.0, s * 0.5, 0, 0); koy(q, yk(0.5, 0.05, 0.09, 0.01), TURUNCU, -tw * 0.44, th * 0.8 + 0.5, s * (e2 * 1.0 + 0.27), s * 0.5, 0, 0);
      koy(q, yk(0.95, 0.36, 0.34, 0.05), B.koyu, tw * 0.0, th * 0.48, s * (e2 * 1.0 + 0.2)); [-0.08, 0.08].forEach((y) => [-0.08, 0.08].forEach((z) => { koy(q, sil(0.06, 0.06, 0.04, 12), MAT.siyah, tw * 0.0 + 0.49, th * 0.48 + y, s * (e2 * 1.0 + 0.2) + z, 0, 0, PI / 2); koy(q, new THREE.ConeGeometry(0.05, 0.12, 12), TURUNCU, tw * 0.0 + 0.53, th * 0.48 + y, s * (e2 * 1.0 + 0.2) + z, 0, 0, -PI / 2); }));
      koy(g, kalin(sekil([[0, 0], [0.9, 0], [0.55, 0.42], [0, 0.42]]), 0.5, 0.04), B.koyu, ar + 0.15, yt - 0.02, s * E * 0.6); koy(g, yk(0.05, 0.26, 0.38, 0.02), MAT.siyah, ar + 0.88, yt + 0.16, s * E * 0.6, 0, 0, 0.7); });
    koy(q, new THREE.SphereGeometry(0.34, 20, 14, 0, 7, 0, 1.6).scale(1.5, 0.75, 1), CAM, tw * 0.22, th - 0.02, 0); koy(q, yk(0.95, 0.03, 0.05, 0.01), MAT.koyu, tw * 0.22, th + 0.23, 0); [0, 1, 2, 3].forEach((i) => koy(g, yk(0.44, 0.05, 0.16, 0.01), SARI, on - eg0 * 0.5 + 0.03, yb + hh * 0.5, (i - 1.5) * 0.52, 0, 0, -Math.atan2(hh, eg0))); tepe = 0.5; }
  if (tp === 5) { /* Dağ Ejderi: boynuzlar, sırt dikenleri, çene, dört egzoz ve vinç */
    IKI.forEach((s) => { let x = tw * 0.4, y = th * 0.95, a = 2.5; for (let i = 0; i < 5; i++) { const r = 0.12 - i * 0.021; koy(q, sil(r * 0.8, r, 0.28, 14), i > 2 ? ALTIN : MAT.koyu, x + Math.cos(a) * 0.13, y + Math.sin(a) * 0.13, s * e2 * 0.7, 0, 0, a - PI / 2); koy(q, new THREE.SphereGeometry(r * 0.98, 12, 8), i > 2 ? ALTIN : MAT.koyu, x, y, s * e2 * 0.7); x += Math.cos(a) * 0.26; y += Math.sin(a) * 0.26; a -= 0.3; }
      for (let i = 0; i < 3; i++) koy(q, kalin(sekil([[-0.2, 0], [0.22, 0], [-0.16, 0.42 - i * 0.05]]), 0.09, 0.02), ALTIN, -tw * 0.2 - i * 0.36, th * 0.9, s * e2 * 0.8, s * 0.35, 0, 0);
      koy(g, kalin(sekil([[0, 0], [0.75, -0.1], [0.95, 0.16], [0.6, 0.3], [0, 0.42]]), 0.28, 0.05), B.koyu, on - 0.35, yb - 0.32, s * (E - 0.62)); [0.35, 0.6, 0.82].forEach((x, i) => koy(g, new THREE.ConeGeometry(0.065, 0.24, 8), MAT.beyaz, on - 0.35 + x, yb - 0.02 - i * 0.05, s * (E - 0.62))); far(g, on - eg0 * 0.6, yb + hh * 0.72, s * E * 0.44, 0.13, 0.5);
      [0, 0.24].forEach((x) => { koy(g, sil(0.1, 0.1, 0.8, 14), MAT.koyu, ar + 0.26 + x, yt + 0.32, s * (E - 0.2)); koy(g, sil(0.125, 0.125, 0.12, 14), ALTIN, ar + 0.26 + x, yt + 0.68, s * (E - 0.2)); });
      for (let i = 0; i < 4; i++) koy(g, kalin(sekil([[-0.26, 0], [0.26, 0], [0.2, -0.5], [0, -0.66], [-0.2, -0.5]]), 0.08, 0.02), i % 2 ? B.ana : B.koyu, ar + 0.7 + i * 0.95, yb + 0.12, s * (S1 + 0.1)); });
    koy(g, sil(0.08, 0.1, 0.4, 12), SARI, ar + 0.5, yt + 0.2, 0); koy(g, yk(1.0, 0.12, 0.12, 0.02), SARI, ar + 0.1, yt + 0.44, 0, 0, 0, -0.35); koy(g, sil(0.02, 0.02, 0.5, 6), MAT.siyah, ar - 0.34, yt + 0.34, 0); koy(g, new THREE.TorusGeometry(0.08, 0.025, 8, 14, 4.6), MAT.celik, ar - 0.34, yt + 0.06, 0); tepe = 0.7; }

  /* ---- dozer bıçağı ---- */
  let bic = null; if (p.db) { const a = new THREE.Group(), w = 2 * S1 + 0.34, x = on + 0.62 - (on - 0.35), L = p.db; const prof = [[0.1, 0], [0.02, 0.3], [0, 0.55], [0.06, 0.82], [0.14, 0.98], [0.2, 0.96], [0.12, 0.8], [0.07, 0.55], [0.09, 0.3], [0.18, 0.02]];
    koy(a, kalin(sekil(prof.map(([u, v]) => [u + 0.1, v])), w, 0.015), L > 2 ? B.ana : MAT.celik, x, -0.36, 0); koy(a, yk(0.09, 0.1, w, 0.02), MAT.krom, x + 0.22, -0.34, 0); IKI.forEach((s) => { koy(a, yk(x + 0.1, 0.13, 0.13, 0.03), B.koyu, x / 2, -0.06, s * (E - 0.62)); koy(a, sil(0.1, 0.1, 0.2, 14), MAT.koyu, 0, -0.06, s * (E - 0.62), PI / 2); });
    [-0.36, 0, 0.36].forEach((z) => koy(a, yk(0.07, 0.8, 0.09, 0.02), B.koyu, x + 0.08, 0.08, z * w));
    if (L > 1) { IKI.forEach((s) => { koy(a, sil(0.065, 0.065, 0.5, 12), SARI, x * 0.35, 0.18, s * (E - 0.62), 0, 0, -1.1); koy(a, sil(0.038, 0.038, 0.55, 12), MAT.krom, x * 0.66, 0.04, s * (E - 0.62), 0, 0, -1.1); }); const n = 9; for (let i = 0; i < n; i++) koy(a, kalin(sekil([[0, 0], [0.24, -0.06], [0.24, -0.02], [0.02, 0.14]]), 0.13, 0.015), MAT.krom, x + 0.2, -0.34, (i / (n - 1) - 0.5) * (w - 0.2)); for (let i = 0; i < 6; i++) koy(a, yk(0.03, 0.12, w / 12, 0.005), i % 2 ? MAT.siyah : SARI, x + 0.27, 0.56, (i - 2.5) * w / 6); }
    if (L > 2) { IKI.forEach((s) => { koy(a, kalin(sekil(prof.map(([u, v]) => [u + 0.1, v * 1.06])), 0.6, 0.015), B.koyu, x + 0.14, -0.38, s * (w / 2 + 0.22), 0, s * -0.55, 0); far(a, x + 0.16, 0.78, s * w * 0.3, 0.11); koy(a, yk(0.05, 0.05, 0.5, 0.01), ALTIN, x + 0.3, 0.63, s * w * 0.16); koy(a, kalin(sekil([[0, 0], [0.5, -0.05], [0, 0.22]]), 0.12, 0.02), ALTIN, x + 0.2, 0.1, s * w * 0.26); }); koy(a, yk(0.05, 0.3, w * 0.5, 0.01), MAT.koyu, x + 0.2, 0.75, 0); [-2, -1, 0, 1, 2].forEach((i) => koy(a, yk(0.07, 0.22, 0.05, 0.01), MAT.krom, x + 0.21, 0.75, i * w * 0.1)); }
    bic = sadelestir(a); bic.position.set(on - 0.35, 0.5, 0); ic.add(bic); }

  /* ---- ek zırh ---- */
  if (p.zh) { const L = p.zh, y0 = yb + 0.16, n = 7, w = (c.L - 0.9) / n; IKI.forEach((s) => { const z = s * (S1 + (tp === 2 || tp === 3 ? 0.27 : 0.13));
      if (L === 1) { for (let i = 0; i < 4; i++) koy(g, yk(c.L - 0.7, 0.045, 0.045, 0.01), MAT.celik, 0, y0 + i * 0.13, z); for (let i = 0; i < 6; i++) koy(g, yk(0.05, 0.5, 0.06, 0.01), MAT.koyu, ar + 0.5 + i * (c.L - 1) / 5, y0 + 0.2, z - s * 0.03); }
      else for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const x = ar + 0.45 + (i + 0.5) * w; koy(g, yk(w - 0.05, 0.25, 0.13, 0.03), L > 2 && (i + j) % 2 ? B.acik : B.koyu, x, y0 + 0.02 + j * 0.28, z, s * -0.12, 0, 0); if (L > 2) koy(g, yk(w - 0.16, 0.04, 0.03, 0.01), ALTIN, x, y0 + 0.02 + j * 0.28, z + s * 0.07, s * -0.12, 0, 0); else koy(g, sil(0.025, 0.025, 0.03, 8), MAT.celik, x, y0 + 0.02 + j * 0.28, z + s * 0.07, PI / 2); }
      for (let i = 0; i < 2 + L; i++) koy(q, yk(0.28, 0.2, 0.13, 0.03), L > 2 ? B.acik : B.koyu, tw * 0.3 - i * 0.31, th * 0.36, s * (e2 * (tp === 4 ? 0.9 : 0.86 + i * 0.055) + 0.14), 0, s * (i < 1 ? 0.75 : 0), 0); });
    const nz = 5; for (let i = 0; i < nz; i++) koy(g, yk(0.3, 0.11, E * 0.34, 0.03), L > 2 ? B.acik : MAT.koyu, on - eg0 * 0.46 + 0.02, yb + hh * 0.46, (i - 2) * E * 0.37, 0, 0, -Math.atan2(hh, eg0));
    if (L > 1) for (let i = 0; i < 7; i++) koy(g, yk(0.04, hh * 0.75, 0.04, 0.01), MAT.celik, ar - 0.42, yb + hh * 0.5, (i / 6 - 0.5) * E * 1.7); if (L > 1) [0.18, 0.82].forEach((k) => koy(g, yk(0.05, 0.05, E * 1.8, 0.01), MAT.koyu, ar - 0.42, yb + hh * k, 0));
    if (L > 2) { koy(g, kalin(sekil([[0, 0], [0.34, 0.16], [0.24, 0.5], [0, 0.62], [-0.24, 0.5], [-0.34, 0.16]]), 0.09, 0.03), ALTIN, ar - 0.48, yb + hh * 0.2, 0, 0, PI / 2, 0); koy(g, kalin(sekil([[0, 0.06], [0.27, 0.19], [0.19, 0.46], [0, 0.55], [-0.19, 0.46], [-0.27, 0.19]]), 0.1, 0.02), B.ana, ar - 0.5, yb + hh * 0.2, 0, 0, PI / 2, 0); } }

  /* ---- projektör ---- */
  if (p.pj) { const L = p.pj, x = tw * 0.2, y = th + 0.2; if (L < 3) IKI.slice(0, L).forEach((s) => { koy(q, yk(0.12, 0.3, 0.12, 0.02), MAT.koyu, x, y - 0.06, s * e2 * 0.56); far(q, x + 0.06, y + 0.14, s * e2 * 0.56, 0.17); koy(q, yk(0.2, 0.05, 0.4, 0.02), B.koyu, x + 0.04, y + 0.34, s * e2 * 0.56); });
    if (L > 1) { koy(q, yk(0.34, 0.26, 0.34, 0.04), B.koyu, x - 0.02, y + 0.02, 0); koy(q, sil(0.09, 0.09, 0.04, 16), CAM, x + 0.17, y + 0.04, 0.07, 0, 0, PI / 2); koy(q, sil(0.05, 0.05, 0.04, 12), MAT.isin, x + 0.17, y + 0.04, -0.08, 0, 0, PI / 2); }
    if (L > 2) { koy(q, yk(0.12, 0.08, e2 * 1.5, 0.02), MAT.koyu, x, y + 0.3, 0); [-0.62, -0.22, 0.22, 0.62].forEach((z) => { far(q, x + 0.08, y + 0.44, z * e2, 0.15); koy(q, new THREE.TorusGeometry(0.155, 0.022, 8, 20), ALTIN, x + 0.17, y + 0.44, z * e2, 0, PI / 2, 0); }); IKI.forEach((s) => koy(q, yk(0.08, 0.4, 0.08, 0.02), MAT.koyu, x, y + 0.1, s * e2 * 0.66)); } tepe = Math.max(tepe, 0.8); }

  /* ---- motor: kamera arkadan baktığı için en çok bu görünür ---- */
  if (p.mt) { const L = p.mt, y = yb + hh * 0.52; IKI.forEach((s) => { const z = s * E * 0.68; koy(g, sil(0.1, 0.1, 0.62 + L * 0.1, 16), L > 2 ? MAT.krom : MAT.koyu, ar - 0.12, yt + 0.24, z); koy(g, sil(0.13, 0.12, 0.12, 16), L > 2 ? ALTIN : MAT.celik, ar - 0.12, yt + 0.52 + L * 0.05, z); koy(g, sil(0.085, 0.085, 0.13, 14), MAT.siyah, ar - 0.12, yt + 0.525 + L * 0.05, z); koy(g, sil(0.09, 0.09, 0.36, 14), L > 2 ? MAT.krom : MAT.koyu, ar + 0.02, yt - 0.02, z, 0, 0, PI / 2); if (L > 1) for (let i = 0; i < 4; i++) koy(g, sil(0.135, 0.135, 0.025, 16), MAT.celik, ar - 0.12, yt + 0.08 + i * 0.09, z); });
    if (L > 1) (L > 2 ? [-0.36, 0.36] : [0]).forEach((k) => { const z = k * E, r = L > 2 ? 0.27 : 0.32; koy(g, sil(r + 0.07, r + 0.05, 0.3, 24, 1), B.koyu, ar - 0.14, y, z, 0, 0, PI / 2); koy(g, sil(r, r, 0.31, 24), MAT.siyah, ar - 0.15, y, z, 0, 0, PI / 2); koy(g, new THREE.TorusGeometry(r + 0.03, 0.04, 8, 26), L > 2 ? ALTIN : MAT.celik, ar - 0.3, y, z, 0, PI / 2, 0); doner(ic, ar - 0.31, y, z, (a) => { koy(a, sil(0.07, 0.05, 0.08, 12), MAT.celik, 0, 0, 0, 0, 0, PI / 2); for (let i = 0; i < 5; i++) { const f = i * 1.2566; koy(a, yk(0.02, r * 0.8, r * 0.34, 0.008), MAT.koyu, 0, Math.cos(f) * r * 0.52, Math.sin(f) * r * 0.52, f, 0.5, 0); } }, 1.7, 'x'); });
    if (L > 2) { koy(g, yk(0.5, 0.2, E * 0.5, 0.05), MAT.krom, ar + 0.5, yt + 0.12, 0); for (let i = 0; i < 6; i++) koy(g, sil(0.045, 0.045, 0.44, 10), i % 2 ? ALTIN : MAT.krom, ar + 0.5, yt + 0.24, (i - 2.5) * E * 0.17, 0, 0, PI / 2 - 0.5); } }

  /* ---- radar ---- */
  if (p.rd) { const L = p.rd, x = -tw * 0.5, z = e2 * 0.66, y = th + 0.06; koy(q, sil(0.05, 0.08, 0.7 + L * 0.12, 12), MAT.koyu, x, y + 0.3, z); koy(q, sil(0.13, 0.15, 0.12, 16), MAT.celik, x, y + 0.02, z); const yy = y + 0.68 + L * 0.06;
    doner(kule, x, yy, z, (a) => { koy(a, sil(0.09, 0.09, 0.12, 14), MAT.siyah); if (L === 1) { koy(a, yk(0.12, 0.16, 0.8, 0.03), MAT.beyaz, 0.02, 0.12, 0); koy(a, yk(0.02, 0.05, 0.7, 0.005), TURUNCU, 0.09, 0.12, 0); } else { const l = [[0.001, 0], [0.16, 0.02], [0.32, 0.09], [0.44, 0.2], [0.46, 0.19], [0.33, 0.06], [0.17, -0.015], [0.001, -0.03]].map(([u, v]) => new THREE.Vector2(u, v)); koy(a, new THREE.LatheGeometry(l, 24), MAT.beyaz, 0.04, 0.34, 0, 0, 0, -1.2); koy(a, sil(0.018, 0.018, 0.4, 8), MAT.koyu, 0.2, 0.4, 0, 0, 0, -1.2); koy(a, new THREE.SphereGeometry(0.05, 12, 10), TURUNCU, 0.38, 0.47, 0); koy(a, yk(0.1, 0.36, 0.1, 0.02), MAT.koyu, -0.02, 0.16, 0); }
      if (L > 2) { IKI.forEach((s) => { koy(a, yk(0.06, 0.44, 0.26, 0.02), B.koyu, -0.06, 0.3, s * 0.52, 0, s * 0.3, 0); for (let i = 0; i < 3; i++) koy(a, yk(0.02, 0.09, 0.2, 0.01), MAT.isin, -0.02, 0.18 + i * 0.12, s * 0.52, 0, s * 0.3, 0); }); koy(a, new THREE.TorusGeometry(0.45, 0.02, 8, 30), ALTIN, 0.11, 0.4, 0, 0, PI / 2, 0.36); } }, 0.9, 'y');
    if (L > 1) koy(q, yk(0.34, 0.22, 0.3, 0.03), B.koyu, x + 0.1, y + 0.08, z - 0.36); tepe = Math.max(tepe, L > 1 ? 1.2 : 0.95); }

  /* görev donanımı: yalnız o görevde takılı durur */
  const kit = c.kit; if (kit === 'zincir') IKI.forEach((s) => { for (let i = 0; i < 9; i++) koy(g, new THREE.TorusGeometry(0.1, 0.03, 6, 12), i % 2 ? TURUNCU : MAT.krom, ar + 0.3 + i * (c.L - 0.6) / 8, yb + 0.05, s * (S1 + 0.17), i % 2 ? PI / 2 : 0, 0, 0); koy(g, new THREE.TorusGeometry(0.26, 0.05, 8, 18), TURUNCU, ar + 0.5, yt + 0.1, s * E * 0.5, PI / 2, 0, 0); });
  if (kit === 'filtre') IKI.forEach((s) => { koy(g, sil(0.26, 0.26, 0.66, 20), SARI, ar + 0.5, yt + 0.33, s * E * 0.46); for (let i = 0; i < 5; i++) koy(g, sil(0.275, 0.275, 0.05, 20), MAT.koyu, ar + 0.5, yt + 0.1 + i * 0.12, s * E * 0.46); koy(g, sil(0.32, 0.28, 0.12, 20), MAT.celik, ar + 0.5, yt + 0.7, s * E * 0.46); });
  if (kit === 'snorkel') { koy(g, sil(0.12, 0.12, 1.7, 16), TURUNCU, ar + 0.36, yt + 0.85, E * 0.62); koy(g, new THREE.TorusGeometry(0.24, 0.12, 10, 16, PI).rotateY(PI / 2), TURUNCU, ar + 0.36, yt + 1.7, E * 0.62 - 0.24); [0.4, 0.9, 1.4].forEach((y) => koy(g, sil(0.15, 0.15, 0.07, 16), MAT.koyu, ar + 0.36, yt + y, E * 0.62)); IKI.forEach((s) => koy(g, new THREE.TorusGeometry(0.3, 0.1, 8, 20), s > 0 ? MAT.beyaz : TURUNCU, ar - 0.2, yb + hh * 0.85, s * E * 0.62, 0, PI / 2, 0)); tepe = Math.max(tepe, 1.6); }

  return { tepe, bic, adim(yol, z) { don.forEach(([s, h, e]) => { if (e === 'y') s.rotation.y = z * h; else s.rotation.x = e === 'yol' ? yol * 1.6 : z * h; }); } };
}

/* Kar paletinin tırnakları: palet yolunu izleyerek gerçekten döner. N: kapalı yol noktaları */
export function tirnak(N, pw, pz, k, asama) {
  const n = N.length, uz = [0]; let top = 0; for (let i = 0; i < n; i++) { const a = N[i], b = N[(i + 1) % n]; top += Math.hypot(b[0] - a[0], b[1] - a[1]); uz.push(top); }
  const say = Math.round(top / 0.42), g = new THREE.Group(); koy(g, yk(0.09, 0.12, pw * 0.96, 0.02), asama > 1 ? MAT.celik : MAT.lastik, 0, 0.03, 0); if (asama > 1) IKI.forEach((s) => koy(g, kalin(sekil([[-0.06, 0], [0.06, 0], [0, 0.15]]), 0.06, 0.01), MAT.krom, 0, 0.07, s * pw * 0.32)); if (asama > 2) koy(g, yk(0.1, 0.05, pw * 0.3, 0.01), TURUNCU, 0, 0.09, 0);
  const L = sadelestir(g).children.map((m) => { const im = new THREE.InstancedMesh(m.geometry, m.material, say * 2); im.castShadow = false; im.receiveShadow = true; im.frustumCulled = false; return im; });
  const o = new THREE.Object3D(); return { L, adim(yol) { for (let i = 0; i < say; i++) { let s = ((i / say * top - yol) % top + top) % top, j = 0; while (j < n - 1 && uz[j + 1] < s) j++; const a = N[j], b = N[(j + 1) % n], l = uz[j + 1] - uz[j] || 1, t = (s - uz[j]) / l, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l; IKI.forEach((q, e) => { o.position.set(a[0] + dx * t * l + dy * 0.01, a[1] + dy * t * l - dx * 0.01, q * pz); o.rotation.set(0, 0, Math.atan2(dy, dx) + (k ? PI : 0)); o.updateMatrix(); L.forEach((m) => m.setMatrixAt(i * 2 + e, o.matrix)); }); } L.forEach((m) => { m.instanceMatrix.needsUpdate = true; }); } };
}
