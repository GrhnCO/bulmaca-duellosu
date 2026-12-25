/* Tank Ustası 3B: ortak geometri yardımcıları ve tank modeli. Hazır model yok, hepsi kodla kurulur.
   Ölçü: 2B oyundaki 50 birim = 1 metre. Tank x yönüne bakacak şekilde kurulur, en dışta -z'ye çevrilir. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const M = (renk, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: renk, roughness: 0.62, metalness: 0 }, o));
export const kutuG = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
export const yk = (w, h, d, r = 0.04) => new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const sil = (r1, r2, h, s = 16) => new THREE.CylinderGeometry(r1, r2, h, s);
export function koy(grup, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); grup.add(m); return m; }
export function sekil(n) { const s = new THREE.Shape(); n.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); s.closePath(); return s; }
export function kalin(sk, gen, pah = 0.05) { return new THREE.ExtrudeGeometry(sk, { depth: gen - 2 * pah, bevelEnabled: pah > 0, bevelThickness: pah, bevelSize: pah, bevelOffset: -pah, bevelSegments: 2, curveSegments: 20 }).translate(0, 0, -gen / 2 + pah); }
export function doku(w, h, ciz, tekrar) { const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (tekrar) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
/* Dokuyu parçanın duruşuna göre üç yönden giydirir; ek yeri ve gerilme olmaz */
export function kutuUv(g, k) { const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const a = Math.abs(n.getX(i)), b = Math.abs(n.getY(i)), c = Math.abs(n.getZ(i)), x = p.getX(i), y = p.getY(i), z = p.getZ(i); let s, t; if (c >= a && c >= b) { s = x; t = y; } else if (b >= a) { s = x; t = z; } else { s = z; t = y; } u[i * 2] = s * k; u[i * 2 + 1] = t * k; }
  g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return g; }
/* Bir grubu malzemeye göre tek parça ağlara indirir (çizim sayısı azalsın) */
export function sadelestir(grup) {
  grup.updateMatrixWorld(true); const ters = grup.matrixWorld.clone().invert(), kova = new Map();
  grup.traverse((o) => { if (!o.isMesh) return; const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); Object.keys(g.attributes).forEach((a) => { if (a !== 'position' && a !== 'normal' && a !== 'uv') g.deleteAttribute(a); }); g.clearGroups(); g.applyMatrix4(ters.clone().multiply(o.matrixWorld)); if (!kova.has(o.material)) kova.set(o.material, []); kova.get(o.material).push(g); o.geometry.dispose(); });
  const son = new THREE.Group();
  kova.forEach((l, mat) => { const g = mergeGeometries(l); if (mat.userData.kutuUv) kutuUv(g, mat.userData.kutuUv); const m = new THREE.Mesh(g, mat); m.castShadow = !mat.transparent; m.receiveShadow = !mat.transparent; son.add(m); });
  return son;
}
export function at(o) { o.traverse((m) => { if (m.isMesh || m.isInstancedMesh) { m.geometry.dispose(); if (m.isInstancedMesh) m.dispose(); } }); if (o.parent) o.parent.remove(o); }

export const MAT = {
  celik: M(0x70787F, { roughness: 0.42, metalness: 0.45 }), koyu: M(0x3B4147, { roughness: 0.6, metalness: 0.25 }), siyah: M(0x1D2023, { roughness: 0.8 }), lastik: M(0x24272A, { roughness: 0.92 }),
  krom: M(0xAEB6BC, { roughness: 0.35, metalness: 0.6 }), pirinc: M(0xCAA14A, { roughness: 0.42, metalness: 0.5 }), isin: M(0x7FC4D6, { roughness: 0.4, emissive: 0x2C6675, emissiveIntensity: 0.6 }), far: M(0xE9DFB4, { roughness: 0.35 }), stop: M(0x9C3B30, { roughness: 0.4 }),
  kirmizi: M(0xB5523A), bez: M(0x7A7049, { roughness: 0.95 }), beyaz: M(0xD5DADE, { roughness: 0.5 }), pervane: new THREE.MeshBasicMaterial({ color: 0x4B535A, transparent: true, opacity: 0.32, depthWrite: false }),
};

const boyaMat = {};
function boyaAl(C, id) {
  if (boyaMat[id]) return boyaMat[id];
  const R = C.BOYA[id].r, r = C.rng(41 + id.length * 7);
  const map = doku(256, 256, (c) => { c.fillStyle = R[1]; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 26; i++) { const x = r() * 256, y = r() * 256, a = 16 + r() * 32, b = 9 + r() * 15, d = r() * 3; c.fillStyle = [R[3], R[2], R[0]][i % 3]; c.globalAlpha = i % 3 === 2 ? 0.45 : 0.6; [-256, 0, 256].forEach((ox) => [-256, 0, 256].forEach((oy) => { c.beginPath(); c.ellipse(x + ox, y + oy, a, b, d, 0, 7); c.fill(); c.beginPath(); c.ellipse(x + ox + a * 0.6, y + oy + b * 0.7, a * 0.6, b * 0.9, d + 1, 0, 7); c.fill(); })); } c.globalAlpha = 1; }, true);
  const o = id === 'altin' ? { roughness: 0.34, metalness: 0.55 } : id === 'bakir' ? { roughness: 0.42, metalness: 0.4 } : id === 'gece' ? { roughness: 0.45, metalness: 0.15 } : { roughness: 0.66 };
  const ana = M(0xffffff, Object.assign({ map }, o)); ana.userData.kutuUv = 0.42;
  return (boyaMat[id] = { ana, koyu: M(new THREE.Color(R[2]).lerp(new THREE.Color(R[1]), 0.35), o), acik: M(R[0], o) });
}

/* Palet bandı: kapalı bir yolu izleyen kalın şerit. Doku u yönünde kayar, palet dönüyor görünür. */
function bantG(N, w, k) {
  const P = [], n = N.length; let top = 0; const uz = [0]; for (let i = 0; i < n; i++) { const a = N[i], b = N[(i + 1) % n]; top += Math.hypot(b[0] - a[0], b[1] - a[1]); uz.push(top); }
  const tam = Math.round(top / 0.62), nor = N.map((p, i) => { const a = N[(i + n - 1) % n], b = N[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dy / l, -dx / l]; });
  const pos = [], uv = [], q = (a, b, c, d, ua, ub, v0, v1) => { [a, b, c, a, c, d].forEach((x) => pos.push(...x)); uv.push(ua, v0, ub, v0, ub, v1, ua, v0, ub, v1, ua, v1); };
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = N[i], b = N[j], A = [a[0] - nor[i][0] * k, a[1] - nor[i][1] * k], B = [b[0] - nor[j][0] * k, b[1] - nor[j][1] * k], u0 = uz[i] / top * tam, u1 = uz[i + 1] / top * tam, h = w / 2;
    q([a[0], a[1], h], [b[0], b[1], h], [b[0], b[1], -h], [a[0], a[1], -h], u0, u1, 0, 1); q([A[0], A[1], -h], [B[0], B[1], -h], [B[0], B[1], h], [A[0], A[1], h], u0, u1, 0, 1);
    q([A[0], A[1], h], [B[0], B[1], h], [b[0], b[1], h], [a[0], a[1], h], u0, u1, 0.0, 0.12); q([a[0], a[1], -h], [b[0], b[1], -h], [B[0], B[1], -h], [A[0], A[1], -h], u0, u1, 0.0, 0.12); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}
function yay(cx, cy, r, a0, a1, n) { const l = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; l.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return l; }
/* Alttan üste daralan köşeli kütle (kule) */
function kutle(alt, ust, y0, y1) { const n = alt.length, pos = [], uc = (a, b, c) => pos.push(...a, ...b, ...c); const A = alt.map((p) => [p[0], y0, p[1]]), B = ust.map((p) => [p[0], y1, p[1]]);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; uc(A[i], B[j], A[j]); uc(A[i], B[i], B[j]); if (i > 0 && i < n - 1) { uc(B[0], B[i + 1], B[i]); uc(A[0], A[i], A[i + 1]); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.computeVertexNormals(); return g; }

const noDoku = {};
export function tankYap(C, o) {
  const G = C.GOVDE[o.gv], gv = o.gv, nm = o.nm || 0, sl = o.sl || {}, B = boyaAl(C, o.boya), k = 1 / 50, L = G.L * k, hh = G.hh * k, tw = G.tw * k, th = G.th * k, E = 1.05 + gv * 0.075; /* E: gövde yarı eni */
  const kok = new THREE.Group(), ic = new THREE.Group(); ic.rotation.y = Math.PI / 2; ic.scale.setScalar(G.s); kok.add(ic);
  const g = new THREE.Group(), yb = 0.78, yt = yb + hh, on = L / 2, ar = -L / 2, pw = 0.5 + gv * 0.02, pz = E - pw / 2 + 0.06;
  /* gövde: önü eğik zırh */
  koy(g, kalin(sekil([[ar + 0.1, 0.34], [on - 0.45, 0.34], [on + 0.05, yb - 0.08], [on - 0.95, yt], [ar + 0.12, yt], [ar - 0.05, yb]]), 2 * (E - pw) + 0.1, 0.03), B.ana);
  koy(g, kalin(sekil([[ar, yb - 0.02], [on - 0.05, yb - 0.02], [on - 0.95, yt], [ar + 0.14, yt]]), 2 * E - 0.12, 0.06), B.ana);
  /* çamurluk */
  [-1, 1].forEach((q) => { koy(g, yk(L + 0.16, 0.06, pw + 0.12, 0.02), B.koyu, 0, yb, q * pz); koy(g, yk(0.34, 0.05, pw + 0.12, 0.02), B.koyu, on + 0.18, yb - 0.09, q * pz, 0, 0, -0.55); koy(g, yk(0.3, 0.05, pw + 0.12, 0.02), B.koyu, ar - 0.17, yb - 0.08, q * pz, 0, 0, 0.55);
    koy(g, sil(0.1, 0.1, 0.08, 14), MAT.siyah, on - 0.28, yb + 0.16, q * (E - 0.26), 0, 0, -Math.PI / 2); koy(g, sil(0.075, 0.075, 0.1, 14), MAT.far, on - 0.26, yb + 0.16, q * (E - 0.26), 0, 0, -Math.PI / 2);
    koy(g, yk(0.06, 0.12, 0.2, 0.02), MAT.stop, ar - 0.03, yb + 0.14, q * (E - 0.22)); koy(g, new THREE.TorusGeometry(0.09, 0.028, 8, 14), MAT.celik, on + 0.02, 0.46, q * (E - pw - 0.16), 0, 0, 0); koy(g, new THREE.TorusGeometry(0.09, 0.028, 8, 14), MAT.celik, ar + 0.02, 0.5, q * (E - pw - 0.16)); });
  /* arka: motor ızgarası, egzoz, yedek palet, bidon (kamera çoğunlukla arkadan bakar) */
  for (let i = 0; i < 5; i++) koy(g, yk(0.05, 0.05, E * 1.15, 0.015), MAT.koyu, ar + 0.03, yb + 0.08 + i * hh * 0.17, 0);
  for (let i = 0; i < 6; i++) koy(g, yk(0.07, 0.04, E * 1.1, 0.015), MAT.koyu, ar + 0.3 + i * 0.12, yt + 0.015, 0);
  const ek = gv >= 3 ? [-0.2, 0.2] : [-0.32]; ek.forEach((z) => { koy(g, sil(0.085, 0.085, 0.36, 14), MAT.koyu, ar - 0.14, yb - 0.1, z * E, 0, 0, Math.PI / 2); koy(g, sil(0.062, 0.062, 0.37, 12), MAT.siyah, ar - 0.145, yb - 0.1, z * E, 0, 0, Math.PI / 2); });
  if (gv >= 2) [-1, 1].forEach((q) => { koy(g, yk(0.42, 0.24, 0.26, 0.04), B.koyu, ar + 0.34, yb + 0.16, q * (E - 0.14)); });
  if (gv >= 3) [-1, 1].forEach((q) => { koy(g, sil(0.17, 0.17, 0.62, 16), B.acik, ar - 0.2, yb + hh * 0.62, q * E * 0.52, Math.PI / 2, 0, 0); [-0.2, 0.2].forEach((z) => koy(g, sil(0.178, 0.178, 0.04, 16), MAT.koyu, ar - 0.2, yb + hh * 0.62, q * E * 0.52 + z, Math.PI / 2, 0, 0)); });
  if (gv >= 5) [-1, 1].forEach((q) => { koy(g, sil(0.09, 0.09, 0.75, 14), MAT.koyu, ar + 0.2, yt + 0.28, q * E * 0.72); koy(g, sil(0.11, 0.11, 0.1, 14), MAT.celik, ar + 0.2, yt + 0.62, q * E * 0.72); koy(g, sil(0.07, 0.07, 0.11, 12), MAT.siyah, ar + 0.2, yt + 0.625, q * E * 0.72); });
  /* kürek, halat */
  koy(g, sil(0.025, 0.025, 0.9, 8), MAT.bez, -0.1, yt + 0.03, E * 0.8, 0, 0, Math.PI / 2); koy(g, yk(0.24, 0.03, 0.17, 0.01), MAT.celik, 0.44, yt + 0.03, E * 0.8); koy(g, sil(0.03, 0.03, 1.3, 8), MAT.koyu, -0.1, yt + 0.03, -E * 0.8, 0, 0, Math.PI / 2);
  /* sürücü kapağı */
  koy(g, sil(0.2, 0.23, 0.08, 16), B.koyu, on - 1.06, yt + 0.03, -E * 0.35); koy(g, yk(0.1, 0.09, 0.26, 0.02), MAT.siyah, on - 0.92, yt + 0.05, -E * 0.35);
  /* yan zırh */
  if (gv >= 2) { const n = gv + 1, w = (L - 0.36) / n, h = gv >= 4 ? 0.44 : 0.32; [-1, 1].forEach((q) => { for (let i = 0; i < n; i++) { const x = ar + 0.18 + (i + 0.5) * w; koy(g, yk(w - 0.05, h, 0.07, 0.025), B.ana, x, yb - h / 2 + 0.02, q * (E + 0.12)); [-1, 1].forEach((s) => koy(g, sil(0.026, 0.026, 0.03, 8), MAT.celik, x + s * (w / 2 - 0.09), yb - 0.06, q * (E + 0.16), Math.PI / 2, 0, 0)); } }); }
  if (gv >= 4) { [-1, 1].forEach((q) => { for (let i = 0; i < gv + 1; i++) koy(g, yk(0.3, 0.2, 0.12, 0.03), B.koyu, ar + 0.75 + i * ((L - 1.9) / gv), yb + 0.2, q * (E + 0.0)); }); for (let i = -2; i <= 2; i++) koy(g, yk(0.26, 0.1, E * 0.3, 0.03), B.koyu, on - 0.5, yb + hh * 0.56, i * E * 0.33, 0, 0, -Math.atan2(hh, 0.95)); }
  if (gv >= 6) { koy(g, kalin(sekil([[0.12, 0.62], [0.3, 0.5], [0.36, 0.16], [0.5, 0.06], [0.3, 0.06], [0.2, 0.2]]), 2 * E + 0.4, 0.02), MAT.celik, on, 0, 0); for (let i = -3; i <= 3; i++) koy(g, kalin(sekil([[0, 0], [0.34, 0], [0, 0.2]]), 0.1, 0.02), MAT.krom, on + 0.42, 0.06, i * E * 0.31); [-1, 1].forEach((q) => koy(g, yk(0.5, 0.1, 0.1, 0.02), MAT.koyu, on - 0.02, 0.5, q * E * 0.5)); }
  /* palet bandı */
  const r = 0.27, bw = 0.09, x1 = on - 0.12, x0 = ar + 0.12, yu = yb - 0.13, N = [...yay(x1 - r - 0.02, yu - r * 0.86, r, Math.PI / 2, -0.7, 6), ...yay(x1 - 0.62, 0.12, 0.12, -0.7, -Math.PI / 2, 2), ...yay(x0 + 0.62, 0.12, 0.12, -Math.PI / 2, -Math.PI + 0.7, 2), ...yay(x0 + r + 0.02, yu - r * 0.86, r, -Math.PI + 0.7, -Math.PI * 1.5, 6)];
  const bant = doku(128, 64, (c) => { /* palet deseni yumuşak: hızla dönerken titreşmesin */ c.fillStyle = '#363b3f'; c.fillRect(0, 0, 128, 64); for (let i = 0; i < 4; i++) { c.fillStyle = '#454b50'; c.fillRect(i * 32 + 4, 0, 22, 64); c.fillStyle = '#4b5156'; c.fillRect(i * 32 + 9, 0, 6, 64); c.fillStyle = '#31363a'; c.fillRect(i * 32 + 4, 18, 22, 4); c.fillRect(i * 32 + 4, 42, 22, 4); } }, true);
  const bantM = M(0xffffff, { map: bant, roughness: 0.75, metalness: 0.2 }), bg = bantG(N.reverse(), pw, bw); const bantlar = mergeGeometries([bg.clone().translate(0, 0, pz), bg.translate(0, 0, -pz)]); const bm = new THREE.Mesh(bantlar, bantM); bm.castShadow = bm.receiveShadow = true; ic.add(bm);
  /* tekerler */
  const tk = new THREE.Group(), R = Math.min(0.3, (L - 1.2) / G.n * 0.52); koy(tk, sil(R, R, pw * 0.86, 20), MAT.lastik, 0, 0, 0, Math.PI / 2); koy(tk, sil(R * 0.78, R * 0.78, pw * 0.9, 20), B.koyu, 0, 0, 0, Math.PI / 2); koy(tk, sil(R * 0.24, R * 0.3, pw * 1.02, 12), MAT.celik, 0, 0, 0, Math.PI / 2); for (let i = 0; i < 6; i++) koy(tk, sil(R * 0.11, R * 0.11, pw * 0.94, 8), MAT.siyah, Math.cos(i * 1.047) * R * 0.53, Math.sin(i * 1.047) * R * 0.53, 0, Math.PI / 2);
  const yerl = []; for (let i = 0; i < G.n; i++) [-1, 1].forEach((q) => yerl.push([x0 + 0.62 + (x1 - x0 - 1.24) * i / (G.n - 1), 0.12 + R * 0.86, q * pz, 1])); [x0 + r + 0.02, x1 - r - 0.02].forEach((x) => [-1, 1].forEach((q) => yerl.push([x, yu - r * 0.86, q * pz, 0.62])));
  const tekerler = sadelestir(tk).children.slice().map((m) => { const im = new THREE.InstancedMesh(m.geometry, m.material, yerl.length); im.castShadow = false; im.receiveShadow = true; ic.add(im); return im; });
  ic.add(sadelestir(g));

  /* kule: x = -6 birimde döner, namlu yatağı önde */
  const kule = new THREE.Group(); kule.position.set(-6 * k, yt, 0); ic.add(kule); const q = new THREE.Group(), e2 = E * (gv <= 2 ? 0.66 : 0.72), kc = tw * 0.02;
  koy(q, sil(tw * 0.36, tw * 0.38, 0.1, 28), MAT.koyu, 0, 0.03, 0);
  const alt = gv <= 2 ? [[-tw * 0.44, -e2 * 0.62], [-tw * 0.2, -e2 * 0.98], [tw * 0.2, -e2 * 0.94], [tw * 0.47, -e2 * 0.42], [tw * 0.47, e2 * 0.42], [tw * 0.2, e2 * 0.94], [-tw * 0.2, e2 * 0.98], [-tw * 0.44, e2 * 0.62]] : gv <= 4 ? [[-tw * 0.6, -e2 * 0.74], [-tw * 0.3, -e2 * 1.04], [tw * 0.2, -e2 * 1.02], [tw * 0.54, -e2 * 0.44], [tw * 0.54, e2 * 0.44], [tw * 0.2, e2 * 1.02], [-tw * 0.3, e2 * 1.04], [-tw * 0.6, e2 * 0.74]] : [[-tw * 0.68, -e2 * 0.86], [-tw * 0.34, -e2 * 1.08], [tw * 0.16, -e2 * 1.12], [tw * 0.62, -e2 * 0.36], [tw * 0.62, e2 * 0.36], [tw * 0.16, e2 * 1.12], [-tw * 0.34, e2 * 1.08], [-tw * 0.68, e2 * 0.86]];
  const ust = alt.map(([x, z]) => [x * 0.8 - kc - tw * 0.05, z * 0.78]), orta = alt.map(([x, z]) => [x * 1.02, z * 1.02]); koy(q, kutle(alt.map(([x, z]) => [x * 0.86, z * 0.86]), orta, 0.05, th * 0.36), B.ana); koy(q, kutle(orta, ust, th * 0.36, th), B.ana);
  /* kapak, periskop, tutamak */
  koy(q, sil(0.25, 0.28, 0.13, 18), B.koyu, -tw * 0.12, th + 0.05, -e2 * 0.34); koy(q, sil(0.2, 0.2, 0.05, 18), B.acik, -tw * 0.12, th + 0.13, -e2 * 0.34); koy(q, yk(0.18, 0.13, 0.2, 0.03), MAT.siyah, tw * 0.12, th + 0.05, e2 * 0.3);
  /* arka sepet ve bez rulo */
  if (gv >= 2) { const sx = -tw * (gv <= 2 ? 0.52 : gv <= 4 ? 0.7 : 0.8); [0.12, 0.3].forEach((y) => koy(q, yk(0.04, 0.04, e2 * 1.5, 0.01), MAT.koyu, sx - 0.12, y + 0.08, 0)); [-1, -0.33, 0.33, 1].forEach((z) => koy(q, yk(0.04, 0.28, 0.04, 0.01), MAT.koyu, sx - 0.12, 0.29, z * e2 * 0.74)); koy(q, sil(0.12, 0.12, e2 * 1.25, 12), MAT.bez, sx + 0.04, 0.3, 0, Math.PI / 2); [-0.4, 0.4].forEach((z) => koy(q, sil(0.127, 0.127, 0.05, 12), MAT.koyu, sx + 0.04, 0.3, z * e2, Math.PI / 2)); }
  if (gv >= 3) [-1, 1].forEach((s) => { for (let i = 0; i < 3; i++) koy(q, sil(0.055, 0.055, 0.24, 10), MAT.koyu, tw * 0.12 + i * 0.13, th * 0.55, s * (e2 * 1.0), s * 0.9, 0, -0.5); });
  if (gv >= 5) [-1, 1].forEach((s) => { for (let i = 0; i < 3; i++) koy(q, yk(0.3, 0.22, 0.12, 0.03), B.koyu, -tw * 0.26 + i * 0.34, th * 0.5, s * e2 * 1.04, s * -0.25, 0, 0); });
  if (gv >= 3 || sl.mk) { koy(q, sil(0.012, 0.022, 1.0 + gv * 0.06, 6), MAT.siyah, -tw * 0.46, th + 0.42, e2 * 0.5, 0, 0, 0.09); koy(q, sil(0.05, 0.06, 0.1, 10), MAT.koyu, -tw * 0.42, th * 0.95, e2 * 0.5); }
  /* numara: iki yanda ve arkada */
  const nd = noDoku[gv] || (noDoku[gv] = doku(128, 96, (c) => { c.fillStyle = 'rgba(244,240,228,.92)'; c.font = '900 84px "Arial Black",Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('0' + gv, 64, 52); }));
  const nM = new THREE.MeshStandardMaterial({ map: nd, transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 });
  const ny = th * 0.66, eg = Math.atan2(e2 * 0.22, th * 0.64); [-1, 1].forEach((s) => { const z = s * (e2 * 1.0 * (1.02 - (ny - th * 0.36) / (th * 0.64) * 0.24) + 0.03); koy(q, new THREE.PlaneGeometry(th * 0.6, th * 0.45), nM, -tw * 0.12, ny, z, s > 0 ? -eg : eg, s > 0 ? 0 : Math.PI, 0); });
  g.clear(); koy(g, yk(0.06, 0.36, 0.56, 0.02), B.koyu, ar - 0.06, yb + hh * 0.5, 0); koy(g, new THREE.PlaneGeometry(0.46, 0.34), nM, ar - 0.096, yb + hh * 0.5, 0, 0, -Math.PI / 2, 0); ic.add(g);
  /* makineli */
  const mk = new THREE.Group(); if (sl.mk) { koy(q, sil(0.05, 0.07, 0.24, 10), MAT.koyu, tw * 0.02, th + 0.1, e2 * 0.02); mk.position.set(tw * 0.02, th + 0.26, e2 * 0.02); const a = new THREE.Group(); koy(a, yk(0.46, 0.2, 0.2, 0.03), MAT.koyu); koy(a, yk(0.2, 0.2, 0.16, 0.02), MAT.pirinc, -0.05, -0.02, 0.18); [-0.05, 0.05].forEach((z) => koy(a, sil(0.026, 0.026, 0.6, 10), MAT.celik, 0.5, 0.02, z, 0, 0, Math.PI / 2)); koy(a, yk(0.09, 0.12, 0.2, 0.02), MAT.siyah, 0.8, 0.02, 0); koy(a, yk(0.05, 0.34, 0.5, 0.02), B.koyu, 0.2, 0.05, 0); mk.add(sadelestir(a)); kule.add(mk); }
  /* roketatar: kulenin arka üstünde kutu */
  if (sl.rk) { const a = new THREE.Group(); koy(a, yk(0.95, 0.5, 0.96, 0.05), B.ana); koy(a, yk(0.06, 0.52, 0.98, 0.02), MAT.siyah, 0.46, 0, 0); koy(a, yk(0.06, 0.52, 0.98, 0.02), B.koyu, -0.46, 0, 0); [-0.12, 0.12].forEach((y) => [-0.24, 0.24].forEach((z) => { koy(a, sil(0.1, 0.1, 0.1, 14), MAT.beyaz, 0.5, y, z, 0, 0, Math.PI / 2); koy(a, new THREE.ConeGeometry(0.1, 0.24, 14), MAT.kirmizi, 0.66, y, z, 0, 0, -Math.PI / 2); koy(a, sil(0.105, 0.105, 0.04, 14), MAT.siyah, -0.48, y, z, 0, 0, Math.PI / 2); })); a.position.set(-tw * 0.42, th + 0.42, 0); a.rotation.z = 0.3; q.add(a); koy(q, yk(0.24, 0.26, 0.3, 0.03), MAT.koyu, -tw * 0.4, th + 0.08, 0); }
  kule.add(sadelestir(q));
  /* havan: gövdenin sol arkasında, yukarı bakar */
  if (sl.hv) { const a = new THREE.Group(); koy(a, yk(0.5, 0.12, 0.5, 0.03), MAT.koyu); koy(a, sil(0.15, 0.17, 0.95, 18), MAT.celik, 0.16, 0.46, 0, 0, 0, -0.35); koy(a, sil(0.185, 0.185, 0.12, 18), MAT.koyu, 0.3, 0.86, 0, 0, 0, -0.35); koy(a, sil(0.115, 0.115, 0.13, 16), MAT.siyah, 0.305, 0.875, 0, 0, 0, -0.35); koy(a, sil(0.03, 0.03, 0.7, 8), MAT.koyu, 0.36, 0.34, 0.12, 0.2, 0, 0.3); koy(a, sil(0.03, 0.03, 0.7, 8), MAT.koyu, 0.36, 0.34, -0.12, -0.2, 0, 0.3); const h = sadelestir(a); h.position.set(ar + 0.42, yt + 0.06, -E * 0.62); ic.add(h); }
  /* namlu */
  const namlu = new THREE.Group(); namlu.position.set(tw * 0.26 + tw * 0.14, th * 0.5, 0); kule.add(namlu); const n2 = new THREE.Group(), bl = (tw * 0.24 + (58 + nm * 4.6) * k), kal = (9 + nm * 0.85) * k, cift = nm >= 8, kk = cift ? kal * 0.4 : kal * 0.5;
  koy(n2, yk(0.34, th * 0.5, cift ? kal * 2.6 : kal * 2.1, 0.06), B.koyu, 0.06, 0, 0);
  (cift ? [-kal * 0.62, kal * 0.62] : [0]).forEach((z) => { koy(n2, sil(kk * 0.86, kk * 1.1, bl, 18), MAT.celik, bl / 2, 0, z, 0, 0, -Math.PI / 2); koy(n2, sil(kk * 0.6, kk * 0.6, 0.02, 14), MAT.siyah, bl + 0.004, 0, z, 0, 0, -Math.PI / 2);
    if (nm >= 2) koy(n2, sil(kk * 1.36, kk * 1.36, 0.46, 18), B.ana, bl * 0.36 + 0.24, 0, z, 0, 0, -Math.PI / 2); if (nm >= 4) { koy(n2, sil(kk * 1.55, kk * 1.55, 0.34, 18), MAT.koyu, bl - 0.16, 0, z, 0, 0, -Math.PI / 2); [-0.24, -0.1].forEach((x) => koy(n2, yk(0.06, kk * 1.2, kk * 3.2, 0.01), MAT.siyah, bl + x, 0, z)); koy(n2, sil(kk * 0.8, kk * 0.8, 0.03, 14), MAT.siyah, bl + 0.01, 0, z, 0, 0, -Math.PI / 2); }
    if (sl.ry) for (let i = 0; i < 4; i++) koy(n2, sil(kk * 1.42, kk * 1.42, 0.08, 18), MAT.isin, bl * 0.36 + 0.6 + i * 0.17, 0, z, 0, 0, -Math.PI / 2); });
  const top = sadelestir(n2); namlu.add(top);
  /* dron */
  let dron = null, perv = []; if (sl.dr) { dron = new THREE.Group(); const a = new THREE.Group(); koy(a, yk(0.62, 0.22, 0.4, 0.09), MAT.koyu); koy(a, yk(0.3, 0.1, 0.26, 0.04), MAT.celik, -0.04, 0.13, 0); koy(a, new THREE.SphereGeometry(0.08, 14, 10), MAT.isin, 0.31, 0, 0); koy(a, sil(0.03, 0.03, 0.42, 8), MAT.siyah, 0.24, -0.15, 0, 0, 0, -Math.PI / 2);
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([x, z]) => { koy(a, yk(0.06, 0.05, 0.62, 0.02), MAT.siyah, x * 0.3, 0.04, z * 0.32, 0, x * z * 0.7, 0); koy(a, sil(0.045, 0.06, 0.13, 10), MAT.celik, x * 0.48, 0.09, z * 0.55); const p = koy(dron, new THREE.CircleGeometry(0.3, 20), MAT.pervane, x * 0.48, 0.17, z * 0.55, -Math.PI / 2); perv.push(p); }); dron.add(sadelestir(a)); dron.scale.setScalar(0.8 + gv * 0.06); const d = new THREE.Group(); d.rotation.y = Math.PI / 2; d.add(dron); kok.add(d); }

  const im4 = new THREE.Matrix4(), qu = new THREE.Quaternion(), zE = V(0, 0, 1), p3 = V(0, 0, 0), s3 = V(1, 1, 1);
  const T = { kok, kule, namlu, dron, olcu: { L: L * G.s, yuk: (yt + th) * G.s, en: (E + 0.15) * G.s, tepe: (yt + th + (sl.rk ? 0.75 : sl.mk ? 0.4 : 0.2)) * G.s }, uz: bl,
    guncelle(yol, geri, z) { bant.offset.x = (yol / G.s / 0.62) % 1; qu.setFromAxisAngle(zE, -yol / G.s / R); yerl.forEach(([x, y, zz, s], i) => { im4.compose(p3.set(x, y, zz), qu, s3.set(s, s, 1)); tekerler.forEach((t) => t.setMatrixAt(i, im4)); }); tekerler.forEach((t) => { t.instanceMatrix.needsUpdate = true; }); top.position.x = -geri; mk.rotation.z = namlu.rotation.z * 0.9; if (dron) { dron.position.set(-L * 0.12 * G.s, (yt + th * 0.9) * G.s + 0.25 + Math.sin(z * 1.6) * 0.1, -E * G.s - 0.75); dron.rotation.x = Math.sin(z * 1.1) * 0.05; } },
    ucu(v) { kok.updateMatrixWorld(true); return namlu.localToWorld(v.set(bl + 0.08, 0, 0)); }, mili(v) { kok.updateMatrixWorld(true); return namlu.getWorldPosition(v); }, mkUcu(v) { return mk.localToWorld(v.set(0.8, 0, 0)); }, rkUcu(v) { return kule.localToWorld(v.set(-tw * 0.3, th + 0.7, 0)); }, hvUcu(v) { return ic.localToWorld(v.set(ar + 0.7, yt + 1, -E * 0.62)); }, drUcu(v) { return dron.localToWorld(v.set(0.4, -0.1, 0)); },
    at() { at(kok); bantM.dispose(); bant.dispose(); nM.dispose(); } };
  T.guncelle(0, 0, 0); return T;
}
