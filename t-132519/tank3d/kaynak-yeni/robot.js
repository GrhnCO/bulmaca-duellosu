/* Tank Ustası 3B: tekerlekli tahta-çelik robotlar. Göğsünde hedef tahtası taşır; atıcı olanların omzunda top fırlatan bir kolu var. */
import * as THREE from 'three';
import { M, MAT, yk, sil, koy, sadelestir, kalin, sekil } from './arac.js';

const G = [M(0x6E7F8C, { roughness: 0.55, metalness: 0.25 }), M(0x8A6B45, { roughness: 0.75 }), M(0x5E7560, { roughness: 0.6, metalness: 0.15 })], GOZ = M(0xE0B95A, { roughness: 0.35, emissive: 0x6B4A12, emissiveIntensity: 0.5 });
const on = {};
/* Göğüs yüksekliği 1.55; hedef tahtası bunun önünde durur. Kökte y=0 yerdir, ön yüz +z (tanka bakar) */
function parcalar(tn, atar) { const k = tn + '|' + atar; if (on[k]) return on[k]; const A = G[tn % 3], alt = new THREE.Group(), ust = new THREE.Group(), kol = new THREE.Group();
  [-1, 1].forEach((s) => { koy(alt, yk(0.36, 0.5, 1.7, 0.16), MAT.lastik, s * 0.62, 0.27, 0); [-0.55, 0, 0.55].forEach((z) => { koy(alt, sil(0.19, 0.19, 0.4, 14), A, s * 0.62, 0.27, z, 0, 0, Math.PI / 2); koy(alt, sil(0.07, 0.07, 0.42, 10), MAT.celik, s * 0.62, 0.27, z, 0, 0, Math.PI / 2); }); }); koy(alt, yk(0.95, 0.3, 1.3, 0.06), MAT.koyu, 0, 0.45, 0); koy(alt, sil(0.2, 0.26, 0.3, 14), MAT.celik, 0, 0.7, 0);
  koy(ust, yk(1.35, 1.25, 0.85, 0.1), A, 0, 1.45, -0.55); koy(ust, yk(1.42, 0.12, 0.92, 0.03), MAT.koyu, 0, 2.02, -0.55); koy(ust, yk(1.42, 0.12, 0.92, 0.03), MAT.koyu, 0, 0.92, -0.55); [-1, 1].forEach((s) => { koy(ust, sil(0.2, 0.2, 0.2, 14), MAT.celik, s * 0.78, 1.78, -0.55, 0, 0, Math.PI / 2); koy(ust, sil(0.05, 0.05, 0.6, 8), MAT.koyu, s * 0.42, 1.75, -1.05); });
  koy(ust, sil(0.13, 0.16, 0.18, 12), MAT.celik, 0, 2.15, -0.55); koy(ust, yk(0.86, 0.6, 0.66, 0.1), A, 0, 2.52, -0.52); koy(ust, yk(0.7, 0.24, 0.06, 0.03), MAT.siyah, 0, 2.58, -0.18); [-1, 1].forEach((s) => { koy(ust, sil(0.085, 0.085, 0.05, 16), GOZ, s * 0.18, 2.58, -0.14, Math.PI / 2); koy(ust, yk(0.08, 0.26, 0.26, 0.03), MAT.koyu, s * 0.47, 2.52, -0.52); }); koy(ust, sil(0.018, 0.018, 0.42, 6), MAT.siyah, 0.26, 3.0, -0.6); koy(ust, new THREE.SphereGeometry(0.06, 10, 8), MAT.kirmizi, 0.26, 3.22, -0.6); koy(ust, yk(0.36, 0.05, 0.04, 0.01), MAT.celik, 0, 2.33, -0.18);
  koy(ust, yk(0.2, 0.86, 0.24, 0.05), A, -0.86, 1.38, -0.5); koy(ust, kalin(sekil([[-0.16, 0.1], [0.16, 0.1], [0.2, -0.22], [0.08, -0.12], [-0.08, -0.12], [-0.2, -0.22]]), 0.14, 0.02), MAT.celik, -0.86, 0.86, -0.5);
  if (atar) { koy(kol, yk(0.26, 0.26, 0.5, 0.06), A, 0, 0, 0); koy(kol, sil(0.17, 0.2, 0.9, 16), MAT.celik, 0, 0, 0.6, Math.PI / 2); koy(kol, sil(0.22, 0.22, 0.12, 16), MAT.koyu, 0, 0, 1.0, Math.PI / 2); koy(kol, sil(0.15, 0.15, 0.13, 14), MAT.siyah, 0, 0, 1.0, Math.PI / 2); koy(kol, new THREE.SphereGeometry(0.24, 14, 10), MAT.pirinc, 0, 0.26, 0.05); }
  else { koy(kol, yk(0.2, 0.2, 0.86, 0.05), A, 0, 0, 0.3); koy(kol, sil(0.1, 0.1, 0.24, 12), MAT.celik, 0, 0, 0.78); }
  return (on[k] = { alt: sadelestir(alt), ust: sadelestir(ust), kol: sadelestir(kol) }); }
export function robotYap(tn, atar) { const P = parcalar(tn, atar), g = new THREE.Group(), alt = P.alt.clone(), ust = P.ust.clone(), kol = P.kol.clone(); kol.position.set(0.9, 1.76, -0.55); ust.add(kol); g.add(alt, ust); return { g, alt, ust, kol }; }
/* Yere düşeceği yeri gösteren sabit halka */
export function halkaYap() { const m = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.25, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xC7622B, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; m.renderOrder = 1; return m; }
