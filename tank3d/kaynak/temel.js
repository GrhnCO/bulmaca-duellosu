/* Tank Ustası 3B: geometri yardımcıları ve ortak malzemeler */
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

