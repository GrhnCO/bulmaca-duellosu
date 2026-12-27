/* Tank Ustası 3B: füze kamyonu. Tank ile aynı arayüzü verir (kule, namlu, olcu, ucu...), bu yüzden oyunun geri kalanı farkı bilmez.
   x ileri, y yukarı, z yana. Füze yatağı arkadaki döner tablada: nişan alınca kocaman füze de o yana döner ve kalkar. */
import * as THREE from 'three';
import { V, M, MAT, yk, sil, koy, sekil, kalin, doku, sadelestir, at } from './temel.js';

/* Renkler bedava, hepsi baştan açık */
export const FKRENK = [['Kırmızı', 0xA93A2E], ['Turuncu', 0xC4682A], ['Sarı', 0xC9A033], ['Yeşil', 0x4E7A3A], ['Turkuaz', 0x2F8580], ['Mavi', 0x2F66A3], ['Lacivert', 0x27385F], ['Mor', 0x67468F], ['Pembe', 0xB9587F], ['Beyaz', 0xC9CFD3], ['Gri', 0x6C757C], ['Siyah', 0x2B2F34]];
const CAM = M(0x4F6B78, { roughness: 0.2, metalness: 0.4 }), PI = Math.PI, IKI = [-1, 1], boya = {};
export function renk(i) { if (!boya[i]) { const c = new THREE.Color(FKRENK[i][1]), a = c.clone().lerp(new THREE.Color(0xffffff), 0.28), k = c.clone().multiplyScalar(0.55); boya[i] = { ana: M(c, { roughness: 0.42, metalness: 0.15 }), acik: M(a, { roughness: 0.45 }), koyu: M(k, { roughness: 0.55 }) }; } return boya[i]; }

/* Kocaman füze: burnu +x yönünde, ortası sıfırda */
export function fuzeCiz(g, B, r = 0.34, L = 3.1) {
  koy(g, sil(r, r, L, 28), MAT.beyaz, 0, 0, 0, 0, 0, -PI / 2); [-0.36, 0.2].forEach((u) => koy(g, sil(r * 1.015, r * 1.015, L * 0.085, 28), B.ana, L * u, 0, 0, 0, 0, -PI / 2)); koy(g, sil(r * 1.02, r * 1.02, 0.05, 28), MAT.koyu, L * 0.38, 0, 0, 0, 0, -PI / 2);
  const p = []; for (let i = 0; i <= 14; i++) p.push(new THREE.Vector2(r * Math.cos(i / 14 * PI / 2) ** 0.8, i / 14 * r * 2.9)); koy(g, new THREE.LatheGeometry(p, 28), B.ana, L / 2, 0, 0, 0, 0, -PI / 2);
  koy(g, sil(r * 0.72, r * 0.9, 0.24, 24), MAT.koyu, -L / 2 - 0.1, 0, 0, 0, 0, -PI / 2); koy(g, sil(r * 0.6, r * 0.6, 0.03, 20), MAT.siyah, -L / 2 - 0.22, 0, 0, 0, 0, -PI / 2);
  for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(kalin(sekil([[-L / 2 - 0.12, r * 0.9], [-L / 2 + 0.72, r * 0.9], [-L / 2 + 0.2, r * 2.15], [-L / 2 - 0.12, r * 2.15]]), 0.05, 0.012), B.ana), q = new THREE.Group(); q.rotation.x = i * PI / 2 + PI / 4; q.add(f); g.add(q); }
}

export function kamyonYap(C, o) {
  const B = renk(o.fr || 0), as = o.fs || 0, pr = o.pr || {}, s = 0.92 + (o.gv || 1) * 0.055, kok = new THREE.Group(), ic = new THREE.Group(); ic.rotation.y = PI / 2; ic.scale.setScalar(s); kok.add(ic);
  const g = new THREE.Group(), E = 1.18, R = 0.47, TX = [2.05, 0.82, -1.3, -2.32], TY = R;
  /* şasi ve kasa */
  koy(g, yk(5.7, 0.26, 1.0, 0.04), MAT.koyu, -0.1, 0.8, 0); koy(g, yk(4.2, 0.13, 2 * E, 0.03), B.koyu, -0.92, 1.12, 0); koy(g, yk(4.1, 0.05, 2 * E - 0.24, 0.02), MAT.celik, -0.92, 1.2, 0);
  IKI.forEach((q) => { /* çamurluk, dolap, basamak, denge ayağı */
    [[-1.81, 2.1], [0.82, 1.12]].forEach(([x, w]) => { koy(g, yk(w, 0.07, 0.5, 0.02), B.ana, x, 1.03, q * (E - 0.2)); }); koy(g, yk(0.9, 0.42, 0.34, 0.04), B.ana, -0.22, 0.78, q * (E - 0.16)); koy(g, yk(0.7, 0.05, 0.02, 0.01), MAT.krom, -0.22, 0.86, q * (E + 0.02));
    koy(g, yk(0.18, 0.74, 0.2, 0.03), MAT.koyu, -2.92, 0.78, q * (E - 0.1)); koy(g, sil(0.17, 0.2, 0.08, 14), MAT.celik, -2.92, 0.36, q * (E - 0.1)); koy(g, yk(0.05, 0.14, 0.3, 0.02), MAT.stop, -3.0, 1.12, q * (E - 0.3)); koy(g, yk(4.0, 0.05, 0.03, 0.01), MAT.beyaz, -0.92, 1.12, q * (E + 0.005)); });
  /* kabin */
  koy(g, kalin(sekil([[1.22, 0.62], [2.86, 0.62], [2.98, 0.86], [2.95, 1.28], [2.66, 2.06], [2.5, 2.14], [1.22, 2.14]]), 2 * E - 0.06, 0.06), B.ana); koy(g, yk(1.2, 0.07, 2 * E - 0.3, 0.03), B.acik, 1.86, 2.16, 0);
  koy(g, yk(0.03, 0.74, 2 * E - 0.42, 0.01), CAM, 2.845, 1.67, 0, 0, 0, 0.356); koy(g, yk(0.05, 0.76, 0.06, 0.01), B.koyu, 2.85, 1.67, 0, 0, 0, 0.356); [1.24, 1.12, 1.0].forEach((y) => koy(g, yk(0.05, 0.05, 1.25, 0.015), MAT.koyu, 2.985, y, 0)); koy(g, yk(0.24, 0.26, 2 * E + 0.08, 0.05), MAT.koyu, 2.98, 0.6, 0);
  IKI.forEach((q) => { koy(g, kalin(sekil([[1.62, 1.36], [2.72, 1.36], [2.5, 1.98], [1.62, 1.98]]), 0.03, 0.01), CAM, 0, 0, q * (E - 0.025)); koy(g, yk(0.02, 1.2, 0.02, 0.005), B.koyu, 1.5, 1.4, q * (E - 0.02)); koy(g, yk(0.18, 0.04, 0.03, 0.01), MAT.krom, 1.72, 1.24, q * (E - 0.01)); koy(g, yk(0.6, 0.06, 0.16, 0.02), MAT.celik, 1.55, 0.6, q * (E - 0.04));
    koy(g, sil(0.12, 0.12, 0.06, 18), MAT.far, 2.99, 0.98, q * (E - 0.27), 0, 0, -PI / 2); koy(g, yk(0.05, 0.1, 0.14, 0.02), MAT.pirinc, 2.98, 0.78, q * (E - 0.2)); koy(g, sil(0.02, 0.02, 0.34, 6), MAT.siyah, 2.7, 1.9, q * (E + 0.1), q * 0.9); koy(g, yk(0.07, 0.36, 0.18, 0.03), MAT.siyah, 2.7, 1.72, q * (E + 0.2));
    koy(g, sil(0.07, 0.07, 1.25 + (as > 1 ? 0.3 : 0), 14), MAT.krom, 1.06, 1.8, q * (E - 0.24)); koy(g, sil(0.095, 0.095, 0.55, 14), MAT.koyu, 1.06, 1.6, q * (E - 0.24)); if (as > 1) { koy(g, sil(0.07, 0.07, 1.55, 14), MAT.krom, 0.86, 1.95, q * (E - 0.24)); koy(g, yk(0.3, 0.3, 0.3, 0.05), B.koyu, 0.96, 1.36, q * (E - 0.24)); } });
  [-0.6, -0.3, 0, 0.3, 0.6].forEach((z) => koy(g, yk(0.12, 0.07, 0.14, 0.02), MAT.pirinc, 2.4, 2.21, z));
  /* takılı parçalar kamyonda da görünür */
  if (pr.db) { const L = pr.db; koy(g, kalin(sekil([[0.2, 0], [0.12, 0.32], [0.1, 0.58], [0.16, 0.86], [0.24, 0.84], [0.17, 0.58], [0.19, 0.32], [0.28, 0.02]]), 2 * E + 0.36, 0.015), L > 2 ? B.ana : MAT.celik, 3.2, 0.12, 0); koy(g, yk(0.08, 0.1, 2 * E + 0.36, 0.02), MAT.krom, 3.44, 0.14, 0); IKI.forEach((q) => koy(g, yk(0.6, 0.12, 0.12, 0.02), MAT.koyu, 3.05, 0.46, q * 0.62)); }
  if (o.kit === 'snorkel') { koy(g, sil(0.09, 0.09, 1.7, 14), MAT.koyu, 1.32, 2.4, -E + 0.02); koy(g, sil(0.09, 0.09, 0.3, 12), MAT.koyu, 1.44, 3.22, -E + 0.02, 0, 0, PI / 2); }
  if (o.kit === 'filtre') { koy(g, sil(0.24, 0.24, 0.5, 18), MAT.pirinc, 0.96, 2.35, 0); koy(g, sil(0.28, 0.28, 0.08, 18), MAT.koyu, 0.96, 2.62, 0); }
  if (pr.zh) IKI.forEach((q) => { for (let i = 0; i < 3; i++) koy(g, yk(0.42, 0.44, 0.06, 0.02), pr.zh > 2 ? MAT.pirinc : B.koyu, -2.4 + i * 0.5, 1.4, q * (E - 0.01)); });
  /* arka plaka */
  let pM = null; koy(g, yk(0.05, 0.36, 1.2, 0.02), MAT.siyah, -3.03, 0.9, 0); if (o.pl) { const t = doku(320, 84, (c) => { c.fillStyle = '#EDEFF0'; c.fillRect(0, 0, 320, 84); c.strokeStyle = '#22282C'; c.lineWidth = 7; c.strokeRect(4, 4, 312, 76); c.fillStyle = '#2F5C96'; c.fillRect(8, 8, 26, 68); c.fillStyle = '#22282C'; c.font = '900 54px Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.pl, 176, 45, 268); }); pM = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }); const m = koy(ic, new THREE.PlaneGeometry(1.06, 0.28), pM, -3.065, 0.9, 0, 0, -PI / 2, 0); m.userData.dis = 1; }
  ic.add(sadelestir(g));
  /* tekerler: dört dingil, sekiz lastik */
  const tk = new THREE.Group(); koy(tk, sil(R, R, 0.42, 26), MAT.lastik, 0, 0, 0, PI / 2); koy(tk, sil(R * 0.6, R * 0.6, 0.44, 22), B.acik, 0, 0, 0, PI / 2); koy(tk, sil(R * 0.24, R * 0.28, 0.49, 14), MAT.krom, 0, 0, 0, PI / 2); for (let i = 0; i < 6; i++) koy(tk, sil(R * 0.09, R * 0.09, 0.46, 8), MAT.siyah, Math.cos(i * 1.047) * R * 0.43, Math.sin(i * 1.047) * R * 0.43, 0, PI / 2);
  if (pr.kp || o.kit === 'zincir') { const n = 8; for (let i = 0; i < n; i++) koy(tk, yk(0.06, 0.05, 0.46, 0.01), o.kit === 'zincir' ? MAT.krom : MAT.koyu, Math.cos(i * 2 * PI / n) * R * 1.0, Math.sin(i * 2 * PI / n) * R * 1.0, 0, 0, 0, i * 2 * PI / n + PI / 2); }
  const yer = []; TX.forEach((x) => IKI.forEach((q) => yer.push([x, TY, q * (E - 0.18)]))); const tek = sadelestir(tk).children.slice().map((m) => { const im = new THREE.InstancedMesh(m.geometry, m.material, yer.length); im.receiveShadow = true; im.castShadow = false; ic.add(im); return im; });
  /* döner tabla ve füze yatağı */
  const kule = new THREE.Group(); kule.position.set(-1.95, 1.22, 0); ic.add(kule); const q = new THREE.Group(); koy(q, sil(0.72, 0.8, 0.16, 28), MAT.koyu, 0, 0.06, 0); koy(q, yk(0.9, 0.22, 1.3, 0.04), B.koyu, 0, 0.22, 0); IKI.forEach((z) => { koy(q, kalin(sekil([[-0.38, 0.2], [0.38, 0.2], [0.14, 1.36], [-0.14, 1.36]]), 0.13, 0.03), B.ana, 0, 0, z * 0.56); koy(q, sil(0.13, 0.13, 0.2, 16), MAT.krom, 0, 1.24, z * 0.6, PI / 2); }); kule.add(sadelestir(q));
  const namlu = new THREE.Group(); namlu.position.set(0, 1.24, 0); kule.add(namlu); const y = new THREE.Group(), bl = 2.55; koy(y, yk(3.5, 0.12, 0.62, 0.03), B.koyu, 1.05, -0.06, 0); [-0.3, 0.9, 2.1].forEach((x) => koy(y, kalin(sekil([[-0.42, 0], [0.42, 0], [0.42, 0.34], [0.33, 0.36], [0.2, 0.14], [-0.2, 0.14], [-0.33, 0.36], [-0.42, 0.34]]), 0.12, 0.02), MAT.koyu, x, 0, 0, 0, PI / 2, 0));
  IKI.forEach((z) => { koy(y, sil(0.15, 0.15, 2.3, 18), B.ana, 1.35, 0.02, z * 0.42, 0, 0, -PI / 2); koy(y, sil(0.165, 0.165, 0.14, 18), MAT.koyu, 2.45, 0.02, z * 0.42, 0, 0, -PI / 2); koy(y, sil(0.12, 0.12, 0.02, 16), MAT.siyah, 2.53, 0.02, z * 0.42, 0, 0, -PI / 2); koy(y, sil(0.165, 0.165, 0.1, 18), MAT.koyu, 0.24, 0.02, z * 0.42, 0, 0, -PI / 2); });
  const yatak = sadelestir(y); namlu.add(yatak);
  const fz = new THREE.Group(), FY = 0.5; (as > 2 ? [-0.4, 0.4] : [0]).forEach((z) => { const a = new THREE.Group(); fuzeCiz(a, B, as > 2 ? 0.32 : 0.42, as > 2 ? 3.1 : 3.4); a.position.set(1.15, as > 2 ? FY : FY + 0.08, z); fz.add(a); }); const fuze = sadelestir(fz); namlu.add(fuze);
  if (pr.rd) { const a = new THREE.Group(); koy(a, sil(0.05, 0.06, 0.5, 10), MAT.koyu, 1.5, 2.42, 0.7); koy(a, new THREE.SphereGeometry(0.3, 18, 8, 0, 7, 0, 1.1).rotateZ(-PI / 2), MAT.beyaz, 1.4, 2.76, 0.7); ic.add(sadelestir(a)); }

  /* makineli takılıysa kabinin üstünde görünür, nişanla döner */
  const mk = new THREE.Group(); mk.position.set(1.9, 2.42, -0.5); if ((o.sl || {}).mk) { const a = new THREE.Group(); koy(ic, sil(0.05, 0.08, 0.26, 10), MAT.koyu, 1.9, 2.3, -0.5); koy(a, yk(0.46, 0.2, 0.2, 0.03), MAT.koyu); koy(a, yk(0.2, 0.2, 0.16, 0.02), MAT.pirinc, -0.05, -0.02, 0.18); [-0.05, 0.05].forEach((z) => koy(a, sil(0.026, 0.026, 0.6, 10), MAT.celik, 0.5, 0.02, z, 0, 0, -PI / 2)); mk.add(sadelestir(a)); } ic.add(mk);
  const im4 = new THREE.Matrix4(), qu = new THREE.Quaternion(), zE = V(0, 0, 1), p3 = V(0, 0, 0), s3 = V(1, 1, 1); let dolu = 1;
  /* Kamyonun içinden bakınca camın üstünden füzenin burnu görünür; kameraya bağlıdır, sahnede titremez */
  const icF = new THREE.Group(), icG = new THREE.Group(); (as > 2 ? [-0.42, 0.42] : [0]).forEach((z) => { const a = new THREE.Group(); fuzeCiz(a, B, 0.34, 2.6); a.rotation.y = PI / 2; a.position.set(z, 0, 2.29); icG.add(a); }); const icS = sadelestir(icG); icS.traverse((m) => { m.castShadow = m.receiveShadow = false; }); icF.add(icS);
  const T = { kok, kule, namlu, olcu: { L: 6.1 * s, yuk: 3.0 * s, en: (E + 0.06) * s, tepe: 3.5 * s, bic: pr.db ? 3.5 * s : 0 }, bic: null, uz: bl, kamyon: 1, goz: V(1.0, 1.95, 0),
    /* h: füze yatağa ne kadar oturdu (0 atıldı, 1 hazır) */
    fuzeDolu(h) { dolu = h; if (!icF.parent) fuze.visible = h > 0.04; fuze.position.x = -(1 - h) * 1.1; icS.visible = h > 0.04; icS.position.z = (1 - h) * 1.6; },
    icF,
    icGor(v) { ic.children.forEach((c) => { if (c !== kule) c.visible = !v; }); kule.children.forEach((c) => { if (c !== namlu) c.visible = !v; }); namlu.children.forEach((c) => { c.visible = !v; }); if (!v) T.fuzeDolu(dolu); },
    guncelle(yol, geri) { mk.rotation.set(0, kule.rotation.y, namlu.rotation.z, 'YXZ'); qu.setFromAxisAngle(zE, -yol / s / R); yer.forEach(([x, yy, z], i) => { im4.compose(p3.set(x, yy, z), qu, s3); tek.forEach((t) => t.setMatrixAt(i, im4)); }); tek.forEach((t) => { t.instanceMatrix.needsUpdate = true; }); yatak.position.x = -geri * 0.4; },
    ucu(v) { kok.updateMatrixWorld(true); return namlu.localToWorld(v.set(bl + 0.08, 0, 0)); }, mili(v) { kok.updateMatrixWorld(true); return namlu.getWorldPosition(v); }, mkUcu(v) { return mk.localToWorld(v.set(0.8, 0, 0)); }, rkUcu(v) { return namlu.localToWorld(v.set(1.6, FY, 0)); }, hvUcu(v) { return ic.localToWorld(v.set(-2.4, 2, 0)); },
    at() { at(kok); at(icF); if (pM) { pM.map.dispose(); pM.dispose(); } } };
  T.guncelle(0, 0); return T;
}
/* Uçan füzeler: burnu -z yönünde (mermiKoy böyle ister) */
export const FKMERMI = {}; FKRENK.forEach((_, i) => { [['fz', 0.4, 2.8], ['kf', 0.13, 0.85], ['hf', 0.18, 1.5]].forEach(([ad, r, L]) => { FKMERMI[ad + i] = () => { const g = new THREE.Group(), a = new THREE.Group(); fuzeCiz(a, renk(i), r, L); a.rotation.y = PI / 2; g.add(a); return sadelestir(g); }; }); });
