/* Tank Ustası 3B: dronlar. İki dron var: silah dronu (top + garajda takılan lazer, öne gözcü çıkar) ve bomba dronu.
   Uçuş yayla çekilen kütle gibi hesaplanır: hızlanınca burnunu eğer, dönerken yana yatar, dururken rüzgârda hafifçe salınır.
   Işık güvenliği: lazer sabit ve yumuşak bir ışın (yavaşça belirir, söner), yanıp sönmez; farlar sabit. */
import * as THREE from 'three';
import { V, M, MAT, yk, sil, koy, sadelestir } from './arac.js';

const GOV = M(0x3A4148, { roughness: 0.5, metalness: 0.25 }), GOV2 = M(0x596B45, { roughness: 0.6 }), TURUNCU = M(0xB8612E, { roughness: 0.6 }), CAM = M(0x24333C, { roughness: 0.2, metalness: 0.3 }), LZ = M(0x79B9C4, { roughness: 0.35, emissive: 0x2C6675, emissiveIntensity: 0.6 }), KANAT = new THREE.MeshLambertMaterial({ color: 0x2A2F33 });

/* Burun -z yönünde */
function model(tur, lz) {
  const g = new THREE.Group(), a = new THREE.Group(), perv = [], n = tur === 'bd' ? 6 : 4, R = tur === 'bd' ? 0.86 : 0.7, B = tur === 'bd' ? GOV2 : GOV; let bomba = null;
  koy(a, yk(tur === 'bd' ? 0.62 : 0.42, 0.2, tur === 'bd' ? 0.74 : 0.78, 0.08), B); koy(a, yk(0.26, 0.1, 0.46, 0.04), MAT.celik, 0, 0.13, 0.04); koy(a, yk(0.3, 0.13, 0.16, 0.05), CAM, 0, 0.02, -0.4);
  koy(a, yk(0.05, 0.05, 0.1, 0.01), MAT.stop, 0, 0.06, 0.42); koy(a, sil(0.012, 0.012, 0.3, 6), MAT.siyah, 0.09, 0.28, 0.2);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) * Math.PI * 2 / n, x = Math.sin(t) * R, z = Math.cos(t) * R; koy(a, yk(0.07, 0.06, R, 0.02), i % 2 ? MAT.siyah : B, x / 2, 0.03, z / 2, 0, t, 0); koy(a, sil(0.055, 0.075, 0.16, 12), MAT.celik, x, 0.08, z); koy(a, sil(0.078, 0.078, 0.03, 12), i % 2 ? TURUNCU : MAT.koyu, x, 0.02, z); const p = new THREE.Group(); koy(p, new THREE.CircleGeometry(0.33, 22), MAT.pervane, 0, 0, 0, -Math.PI / 2); koy(p, yk(0.6, 0.012, 0.05, 0.005), KANAT); koy(p, sil(0.03, 0.03, 0.05, 8), MAT.krom); p.position.set(x, 0.19, z); p.userData.y = i % 2 ? 1 : -1; g.add(p); perv.push(p); }
  [-1, 1].forEach((s) => { koy(a, sil(0.018, 0.018, 0.26, 6), MAT.siyah, s * 0.2, -0.2, -0.16, 0, 0, s * 0.3); koy(a, sil(0.018, 0.018, 0.26, 6), MAT.siyah, s * 0.2, -0.2, 0.18, 0, 0, s * 0.3); koy(a, sil(0.02, 0.02, 0.62, 6), MAT.siyah, s * 0.24, -0.33, 0.01, Math.PI / 2); });
  if (tur === 'bd') { koy(a, yk(0.24, 0.1, 0.3, 0.03), MAT.koyu, 0, -0.14, 0); bomba = bombaModel(); bomba.position.set(0, -0.36, 0); bomba.scale.setScalar(0.8); g.add(bomba); }
  else { koy(a, sil(0.035, 0.035, 0.5, 10), MAT.celik, 0.12, -0.13, -0.28, Math.PI / 2); koy(a, yk(0.14, 0.12, 0.26, 0.03), MAT.koyu, 0.12, -0.12, -0.02); koy(a, new THREE.SphereGeometry(0.085, 14, 10), CAM, -0.11, -0.13, -0.3);
    if (lz) { koy(a, yk(0.18, 0.13, 0.34, 0.04), MAT.beyaz, 0, 0.24, -0.1); koy(a, sil(0.045, 0.06, 0.24, 14), MAT.koyu, 0, 0.24, -0.36, -Math.PI / 2); koy(a, sil(0.034, 0.034, 0.03, 12), LZ, 0, 0.24, -0.49, Math.PI / 2); for (let i = 0; i < lz; i++) koy(a, sil(0.075, 0.075, 0.03, 14), LZ, 0, 0.24, -0.28 - i * 0.06, Math.PI / 2); if (lz >= 2) [-1, 1].forEach((s) => koy(a, yk(0.03, 0.16, 0.2, 0.01), MAT.celik, s * 0.12, 0.27, 0)); if (lz >= 3) [-1, 1].forEach((s) => koy(a, yk(0.26, 0.02, 0.18, 0.01), LZ, s * 0.3, 0.1, 0.2, 0, 0, s * 0.25)); } }
  g.add(sadelestir(a)); g.traverse((o) => { if (o.isMesh && o.material !== MAT.pervane) o.castShadow = true; }); return { g, perv, bomba };
}
export function bombaModel() { const g = new THREE.Group(); koy(g, new THREE.SphereGeometry(0.2, 16, 12).scale(1, 1.25, 1), MAT.koyu); koy(g, sil(0.205, 0.205, 0.05, 16), TURUNCU, 0, 0.02, 0); koy(g, sil(0.05, 0.12, 0.16, 10), MAT.celik, 0, 0.27, 0); [0, 1].forEach((i) => koy(g, yk(i ? 0.02 : 0.3, 0.14, i ? 0.3 : 0.02, 0.005), TURUNCU, 0, 0.33, 0)); return sadelestir(g); }

const sin = Math.sin, kis = (x, a) => Math.max(-a, Math.min(a, x));
export function filoKur(sahne) {
  const L = {}, isinM = new THREE.MeshBasicMaterial({ color: 0x9AD3DC, transparent: true, opacity: 0, depthWrite: false }), isin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.075, 1, 10, 1, true).rotateX(Math.PI / 2).translate(0, 0, -0.5), isinM), ic = new THREE.Mesh(isin.geometry, new THREE.MeshBasicMaterial({ color: 0xE4F4F5, transparent: true, opacity: 0, depthWrite: false })); isin.visible = false; ic.scale.set(0.4, 0.4, 1); isin.add(ic); sahne.add(isin);
  const u = V(0, 0, 0), w = V(0, 0, 0);
  /* var olan dronlar: {sl:lazer seviyesi ya da -1, bd:0/1} */
  function kur(sl, bd) { [['sl', sl >= 0, sl], ['bd', !!bd, 0]].forEach(([t, var_, lz]) => { const e = L[t]; if (e && (!var_ || e.lz !== lz)) { e.g.parent && e.g.parent.remove(e.g); e.g.traverse((m) => { if (m.isMesh) m.geometry.dispose(); }); delete L[t]; } if (var_ && !L[t]) { const m = model(t, Math.max(0, lz)); L[t] = Object.assign(m, { t, lz, p: V(0, 0, 0), v: V(0, 0, 0), a: V(0, 0, 0), y: 0, rx: 0, rz: 0, faz: t === 'sl' ? 0 : 2.4 }); if (m.bomba) m.bomba.visible = true; sahne.add(m.g); } }); }
  const bag = (kok) => { Object.values(L).forEach((d) => { if (d.g.parent !== kok) kok.add(d.g); }); };
  function perv(d, dt, z) { d.perv.forEach((p) => { p.rotation.y += p.userData.y * dt * 13; }); }
  /* Garaj ve menü: tankın yanında asılı durur. O: tank ölçüsü */
  function evde(T, z, dt) { bag(T.kok); isin.visible = false; const O = T.olcu; Object.values(L).forEach((d) => { const s = d.t === 'sl' ? -1 : 1; d.g.position.set(s * ((O.dis || O.en) + 0.75), O.tepe * (O.dis ? 0.45 : 0.8) + 0.5 + sin(z * 1.3 + d.faz) * 0.12, d.t === 'sl' ? -0.6 : 0.9); d.g.rotation.set(sin(z * 0.9 + d.faz) * 0.05, s * 0.12 + sin(z * 0.5) * 0.1, sin(z * 1.1 + d.faz) * 0.05); d.g.scale.setScalar(1.05); perv(d, dt || 0.016); }); }
  function birak(d, x, y, z) { d.p.set(x, y, z); d.v.set(0, 0, 0); }
  /* h: gidilecek yer, b: bakılacak yer, hm: en yüksek hız, rz: rüzgâr */
  function uc(d, h, b, hm, dt, z, rz) { bag(sahne); const q = z + d.faz * 3; u.set(h.x + sin(q * 1.1) * 0.22 + sin(q * 2.3) * 0.08 + (rz || 0) * 0.25, h.y + sin(q * 1.7) * 0.14, h.z + sin(q * 0.9 + 1) * 0.2).sub(d.p); const uz = u.length(), k = Math.min(uz * 2.6, hm); u.multiplyScalar(uz > 0.001 ? k / uz : 0).sub(d.v).multiplyScalar(3.4); const g = u.length(); if (g > 16) u.multiplyScalar(16 / g); d.a.lerp(u, 1 - Math.exp(-dt * 9)); d.v.addScaledVector(d.a, dt); d.p.addScaledVector(d.v, dt);
    const yt = Math.atan2(-(b.x - d.p.x), -(b.z - d.p.z)); let f = yt - d.y; f = Math.atan2(sin(f), Math.cos(f)); const dy = f * (1 - Math.exp(-dt * 4)); d.y += dy; const s = sin(d.y), c = Math.cos(d.y), ileri = -(d.a.x * s + d.a.z * c), hz = -(d.v.x * s + d.v.z * c), yana = d.a.x * c - d.a.z * s, hy = d.v.x * c - d.v.z * s;
    d.rx += (kis(-ileri * 0.034 - hz * 0.026, 0.62) - d.rx) * (1 - Math.exp(-dt * 7)); d.rz += (kis(-yana * 0.034 - hy * 0.026 - (rz || 0) * 0.08, 0.6) - d.rz) * (1 - Math.exp(-dt * 7)); d.g.position.copy(d.p); d.g.rotation.set(0, 0, 0); d.g.rotation.order = 'YXZ'; d.g.rotation.set(d.rx, d.y, d.rz); d.g.scale.setScalar(1.15); perv(d, dt); return uz; }
  /* guc 0..1; ışın dronun lazerinden hedefe uzanır */
  function lazer(d, x, y, z, guc) { isin.visible = guc > 0.01; if (!isin.visible) return; w.set(0, 0.27, -0.55).applyEuler(d.g.rotation).add(d.p); isin.position.copy(w); isin.lookAt(w.x * 2 - x, w.y * 2 - y, w.z * 2 - z); const l = Math.hypot(x - w.x, y - w.y, z - w.z), r = 0.8 + (d.lz || 1) * 0.3; isin.scale.set(r, r, l); isinM.opacity = 0.5 * guc; ic.material.opacity = 0.6 * guc; }
  return { L, kur, bag, evde, birak, uc, lazer, lazerKapa: () => { isin.visible = false; }, namlu: (d, v) => v.set(0.12, -0.13, -0.6).applyEuler(d.g.rotation).add(d.p) };
}
