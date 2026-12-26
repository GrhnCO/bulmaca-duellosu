/* Tank Ustası 3B: tanktan inen küçük asker. Yüzü -z yönünde (hedeflere) durur. Elindeki boya tabancası yalnız tahtalara ve robotlara kilitlenir. */
import * as THREE from 'three';
import { V, M, MAT, yk, sil, koy, sadelestir } from './temel.js';

export function askerYap(sahne) {
  const TEN = M(0xD9A47C, { roughness: 0.8 }), YES = M(0x5C6F42, { roughness: 0.9 }), KOYU = M(0x3E4C30, { roughness: 0.9 }), TUR = M(0xC7622B, { roughness: 0.6 }), PI = Math.PI;
  const g = new THREE.Group(), gv = new THREE.Group(), top = (r, sx = 1, sy = 1, sz = 1) => new THREE.SphereGeometry(r, 18, 12).scale(sx, sy, sz);
  /* gövde: yelek, kemer, sırt çantası, kask, gözlük */
  const b = new THREE.Group(); koy(b, yk(0.5, 0.62, 0.32, 0.12), YES, 0, 1.18, 0); koy(b, yk(0.54, 0.4, 0.38, 0.1), KOYU, 0, 1.24, 0); koy(b, yk(0.52, 0.09, 0.36, 0.03), MAT.koyu, 0, 0.92, 0); [-0.15, 0, 0.15].forEach((x) => koy(b, yk(0.11, 0.13, 0.07, 0.02), YES, x, 1.08, -0.2)); koy(b, yk(0.4, 0.44, 0.22, 0.08), TUR, 0, 1.26, 0.28); koy(b, sil(0.07, 0.07, 0.44, 12), KOYU, 0, 1.53, 0.28, 0, 0, PI / 2);
  koy(b, sil(0.08, 0.09, 0.12, 12), TEN, 0, 1.52, 0); koy(b, top(0.19, 1, 1.08, 1), TEN, 0, 1.71, -0.01); koy(b, new THREE.SphereGeometry(0.245, 20, 10, 0, PI * 2, 0, PI * 0.54).scale(1, 0.95, 1.06), YES, 0, 1.75, 0.01); koy(b, sil(0.262, 0.268, 0.04, 22), KOYU, 0, 1.74, 0.01); koy(b, yk(0.3, 0.1, 0.06, 0.03), MAT.koyu, 0, 1.83, -0.22, 0.3); koy(b, yk(0.24, 0.06, 0.03, 0.02), MAT.isin, 0, 1.835, -0.253, 0.3);
  [-1, 1].forEach((q) => koy(b, top(0.024), MAT.siyah, q * 0.07, 1.69, -0.185)); koy(b, top(0.03, 0.9, 0.8, 1), TEN, 0, 1.645, -0.2); gv.add(sadelestir(b));
  /* kollar ve tabanca birlikte kalkar */
  const kl = new THREE.Group(); kl.position.set(0, 1.36, 0); const a = new THREE.Group(), kol = (x0, y0, z0, x1, y1, z1, r, m) => { const d = V(x1 - x0, y1 - y0, z1 - z0), h = new THREE.Mesh(new THREE.CapsuleGeometry(r, d.length(), 4, 10), m); h.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); h.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); a.add(h); };
  kol(0.3, 0, 0, 0.3, -0.26, -0.12, 0.085, YES); kol(0.3, -0.26, -0.12, 0.14, -0.1, -0.36, 0.07, YES); koy(a, top(0.075), MAT.koyu, 0.13, -0.09, -0.38); kol(-0.3, 0, 0, -0.26, -0.2, -0.28, 0.085, YES); kol(-0.26, -0.2, -0.28, 0.02, -0.1, -0.62, 0.07, YES); koy(a, top(0.075), MAT.koyu, 0.04, -0.09, -0.64);
/* Üç silah, hepsi oyuncak görünümlü boya silahı: turuncu uçlu. Yalnız seçilen görünür */
  const SIL = {}, UCU = { tf: 1.15, mk: 1.32, tb: 0.86 }; let sec = 'tf'; const sl = (id, f) => { const q = new THREE.Group(); f(q); SIL[id] = sadelestir(q); SIL[id].visible = id === sec; kl.add(SIL[id]); };
  sl('tf', (a) => { koy(a, yk(0.12, 0.17, 0.62, 0.04), MAT.koyu, 0.1, 0.02, -0.46); koy(a, yk(0.13, 0.05, 0.44, 0.02), TUR, 0.1, 0.12, -0.44); koy(a, sil(0.045, 0.045, 0.34, 14), MAT.celik, 0.1, 0.03, -0.92, PI / 2); koy(a, sil(0.065, 0.065, 0.09, 14), TUR, 0.1, 0.03, -1.08, PI / 2); koy(a, sil(0.085, 0.085, 0.22, 14), MAT.isin, 0.1, 0.2, -0.36, PI / 2); });
  sl('mk', (a) => { koy(a, yk(0.17, 0.2, 0.7, 0.04), MAT.koyu, 0.1, 0.02, -0.44); koy(a, sil(0.17, 0.17, 0.14, 20), TUR, 0.1, -0.2, -0.5, 0, 0, PI / 2); koy(a, sil(0.09, 0.09, 0.15, 14), MAT.pirinc, 0.1, -0.2, -0.5, 0, 0, PI / 2); [0, 1, 2].forEach((i) => koy(a, sil(0.03, 0.03, 0.5, 10), MAT.celik, 0.1 + Math.cos(i * 2.1) * 0.05, 0.03 + Math.sin(i * 2.1) * 0.05, -1.0, PI / 2)); koy(a, sil(0.1, 0.1, 0.07, 18), TUR, 0.1, 0.03, -1.24, PI / 2); koy(a, yk(0.05, 0.12, 0.26, 0.02), MAT.celik, 0.1, 0.17, -0.45); });
  sl('tb', (a) => { koy(a, yk(0.1, 0.13, 0.42, 0.03), MAT.koyu, 0.1, 0.02, -0.58); koy(a, yk(0.09, 0.24, 0.12, 0.03), TUR, 0.1, -0.1, -0.42, 0.2); koy(a, sil(0.055, 0.055, 0.08, 14), TUR, 0.1, 0.03, -0.81, PI / 2); koy(a, yk(0.03, 0.03, 0.03, 0.01), TUR, 0.1, 0.1, -0.74); });
  kl.add(sadelestir(a)); gv.add(kl); g.add(gv);
  const bac = [-1, 1].map((q) => { const k = new THREE.Group(), p = new THREE.Group(); k.position.set(q * 0.14, 0.9, 0); koy(p, yk(0.2, 0.62, 0.24, 0.08), YES, 0, -0.32, 0); koy(p, yk(0.17, 0.13, 0.08, 0.03), KOYU, 0, -0.4, -0.12); koy(p, yk(0.22, 0.26, 0.26, 0.06), MAT.siyah, 0, -0.7, 0); koy(p, yk(0.22, 0.13, 0.38, 0.05), MAT.siyah, 0, -0.83, -0.06); k.add(sadelestir(p)); g.add(k); return k; });
  g.scale.setScalar(1.3); g.visible = false; sahne.add(g);
  /* kilit halkası: vurulacak hedefi gösterir, yanıp sönmez */
  const hl = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.24, 40), new THREE.MeshBasicMaterial({ color: 0xE9B93A, transparent: true, opacity: 0.9, depthTest: false })); hl.renderOrder = 8; hl.visible = false; hl.castShadow = false; sahne.add(hl);
  return { g,
    ciz(x, y, z, yon, faz, h, geri, egim) { g.visible = true; const s = Math.sin(faz), u = Math.min(1, h / 3); g.position.set(x, y + Math.abs(Math.cos(faz)) * 0.05 * u, z); g.rotation.y = yon; bac[0].rotation.x = s * 0.75 * u; bac[1].rotation.x = -s * 0.75 * u; gv.rotation.x = -0.1 * u; kl.rotation.x = egim + geri * 0.12; kl.position.z = geri * 0.1; },
    ucu(v) { g.updateMatrixWorld(true); return kl.localToWorld(v.set(0.1, 0.03, -UCU[sec])); },
    silah(id) { sec = SIL[id] ? id : 'tf'; Object.keys(SIL).forEach((k) => { SIL[k].visible = k === sec; }); },
    halka(t, yakin) { hl.visible = !!t; if (t) { hl.position.set(t.x, t.y, t.z + 0.4); hl.scale.setScalar(t.r); hl.material.color.set(yakin ? 0xE9B93A : 0xB9C2C7); } },
    sakla() { g.visible = hl.visible = false; } };
}
