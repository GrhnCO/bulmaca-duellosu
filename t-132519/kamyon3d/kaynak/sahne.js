/* Canavar Kamyon 3B: sahne, araçlar, kamera. Hazır model yok, hepsi kodla çizilir.
   Oyun mantığı piksel ölçüsünde çalışır; burada U ile metreye çevrilir. Yol x ekseninde, seyirci (kamera) +z tarafında.
   Işık kuralı: ışıklar sabit, yanıp sönme ve sarsıntı yok; toz donuk ve yavaş. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const U = 1 / 50;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function rnd(s) { let t = s >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const yum = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const M = (renk, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: renk, roughness: 0.6, metalness: 0 }, o));

/* ---------- geometri yardımcıları ---------- */
/* Bir grubu malzemeye göre tek parça ağlara indirir (çizim sayısı azalsın diye) */
function sadelestir(grup) {
  grup.updateMatrixWorld(true);
  const ters = grup.matrixWorld.clone().invert(), kova = new Map();
  grup.traverse((o) => {
    if (!o.isMesh) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    Object.keys(g.attributes).forEach((a) => { if (a !== 'position' && a !== 'normal' && a !== 'uv') g.deleteAttribute(a); });
    g.clearGroups(); g.applyMatrix4(ters.clone().multiply(o.matrixWorld));
    if (!kova.has(o.material)) kova.set(o.material, []);
    kova.get(o.material).push(g);
  });
  const son = new THREE.Group();
  kova.forEach((liste, mat) => { const m = new THREE.Mesh(mergeGeometries(liste), mat); m.castShadow = !mat.transparent; m.receiveShadow = !mat.transparent; if (mat.transparent) m.renderOrder = 2; son.add(m); });
  return son;
}
/* Köşe renkli parçaları tek geometri yapar: [[geometri, renk], ...] */
function renkli(parcalar) {
  return mergeGeometries(parcalar.map(([g, renk]) => {
    g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); g.clearGroups();
    const c = new THREE.Color(renk), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
  }));
}
const parlak = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
const kutuG = (w, h, d, x, y, z, bx = 1, by = 1, bz = 1) => new THREE.BoxGeometry(w, h, d, bx, by, bz).translate(x, y, z);
function koy(grup, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); grup.add(m); return m; }
const yk = (w, h, d, r = 0.05) => new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const sil = (r1, r2, h, s = 16) => new THREE.CylinderGeometry(r1, r2, h, s);
function profil(noktalar) { const s = new THREE.Shape(); noktalar.forEach((p, i) => { if (!i) s.moveTo(p[0], p[1]); else if (p.length === 2) s.lineTo(p[0], p[1]); else s.quadraticCurveTo(p[0], p[1], p[2], p[3]); }); s.closePath(); return s; }
/* yan profili z yönünde kalınlaştırır, kenarları yumuşatır */
function kalin(sekil, gen, pah = 0.06) { const g = new THREE.ExtrudeGeometry(sekil, { depth: gen - 2 * pah, bevelEnabled: pah > 0, bevelThickness: pah, bevelSize: pah, bevelOffset: -pah, bevelSegments: 3, curveSegments: 14 }); return g.translate(0, 0, -gen / 2 + pah); }
function doku(w, h, ciz) { const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

/* çok koyu araç rengi biraz açılır (koyu araç açık yolun önünden geçerken parlaklık çok değişmesin) */
const acikla = (renk, en = 0.3) => { const c = new THREE.Color(renk); let p = parlak(c); if (p >= en) return c; c.multiplyScalar(Math.min(en / p, 0.95 / Math.max(c.r, c.g, c.b))); p = parlak(c); return p < en ? c.lerp(new THREE.Color(1, 1, 1), (en - p) / (1 - p)) : c; };
/* ---------- ortak malzemeler ---------- */
const MAT = {
  lastik: M(0x6C6C70, { roughness: 0.92 }), siyah: M(0x55575C, { roughness: 0.7 }), sasi: M(0x4A4D54, { roughness: 0.5, metalness: 0.4 }),
  krom: M(0xC9CDD3, { roughness: 0.32, metalness: 0.85 }), yay: M(0xD9603B, { roughness: 0.5 }),
  far: M(0xFFF6D8, { roughness: 0.3 }), stop: M(0xC25450, { roughness: 0.4 }),
  cam: M(0x86BAD6, { roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.55, depthWrite: false }),
  ic: M(0x5A5E68, { roughness: 0.9 }), kask: M(0xF4F1E8, { roughness: 0.35 }), vizor: M(0x27405C, { roughness: 0.2, metalness: 0.3 }), tulum: M(0x3F6FB0, { roughness: 0.8 }),
  parca: M(0x9DA2A8, { roughness: 0.75, metalness: 0.15 }),
  beyaz: M(0xFAFAF5, { roughness: 0.35 }), goz: M(0x1E1E22, { roughness: 0.25 }),
};
const jantlar = {};
const jantMat = (r) => jantlar[r] || (jantlar[r] = M(r, { roughness: 0.38, metalness: 0.15 }));

/* ---------- teker ---------- */
const mat_ = {}, mt = (r) => mat_[r] || (mat_[r] = M(r, { roughness: 0.85, metalness: 0.03 }));   /* modifiye parçalarının mat boyaları */
function tekerYap(R, gen, jant, disli, tur) {
  if (tur === 'altin') jant = '#C9A24A';
  const g = new THREE.Group(), w = gen / 2, jr = R * (disli ? 0.52 : 0.62);
  const kesit = [[jr, -w * 0.86], [R * 0.84, -w], [R * 0.95, -w * 0.82], [R * 0.955, w * 0.82], [R * 0.84, w], [jr, w * 0.86]].map((p) => new THREE.Vector2(p[0], p[1]));
  koy(g, new THREE.LatheGeometry(kesit, 24), MAT.lastik, 0, 0, 0, Math.PI / 2);
  if (disli) {
    for (let i = 0; i < 16; i++) [-1, 1].forEach((s) => {
      const a = (i + (s > 0 ? 0.5 : 0)) / 16 * Math.PI * 2, d = new THREE.Group(); d.rotation.z = a; g.add(d);
      koy(d, new THREE.BoxGeometry(R * 0.12, R * 0.17, w * 1.0), MAT.lastik, R * 0.94, 0, s * w * 0.52, s * 0.35);
    });
  }
  const jm = jantMat(jant);
  koy(g, sil(jr, jr, gen * 0.5, 28), MAT.sasi, 0, 0, 0, Math.PI / 2);
  [-1, 1].forEach((s) => {
    koy(g, new THREE.TorusGeometry(jr * 0.95, jr * 0.09, 8, 28), jm, 0, 0, s * w * 0.86);
    koy(g, sil(jr * 0.3, jr * 0.36, 0.1, 16), jm, 0, 0, s * w * 0.72, s * Math.PI / 2);
    for (let i = 0; i < 5; i++) { const d = new THREE.Group(); d.rotation.z = i * Math.PI * 2 / 5; g.add(d); koy(d, yk(jr * 0.72, jr * 0.27, 0.07, 0.03), jm, jr * 0.56, 0, s * w * 0.68); }
    koy(g, sil(jr * 0.15, jr * 0.15, 0.08, 12), MAT.krom, 0, 0, s * w * 0.8, Math.PI / 2);
    if (tur === 'altin') koy(g, sil(jr * 0.34, jr * 0.42, 0.14, 8), mt('#C9A24A'), 0, 0, s * w * 0.92, s * Math.PI / 2);
    if (tur === 'diken') { for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7; koy(g, new THREE.ConeGeometry(R * 0.1, R * 0.36, 8), MAT.parca, Math.cos(a) * R * 0.72, Math.sin(a) * R * 0.72, s * (w + R * 0.12), s * Math.PI / 2); } koy(g, new THREE.ConeGeometry(jr * 0.3, R * 0.5, 10), MAT.parca, 0, 0, s * (w + R * 0.12), s * Math.PI / 2); }
    if (tur === 'cicek') { for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7; koy(g, new THREE.SphereGeometry(jr * 0.34, 12, 8).scale(1.2, 0.8, 0.3).rotateZ(a), mt('#D99AB0'), Math.cos(a) * jr * 0.58, Math.sin(a) * jr * 0.58, s * w * 0.9); } koy(g, new THREE.SphereGeometry(jr * 0.27, 14, 8).scale(1, 1, 0.5), mt('#D9BE62'), 0, 0, s * w * 0.98); }
    if (tur === 'zincir') koy(g, new THREE.TorusGeometry(R * 0.84, 0.035, 6, 28), MAT.parca, 0, 0, s * w * 1.02);
  });
  if (tur === 'zincir') for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; koy(g, yk(0.05, 0.07, gen * 1.02, 0.02), MAT.parca, Math.cos(a) * R * 1.01, Math.sin(a) * R * 1.01, 0, 0, i % 2 ? 0.12 : -0.12, a); }
  return sadelestir(g);
}
function surucu(g, x, y, o = 1) {
  const d = new THREE.Group(); d.position.set(x, y, 0.28); d.scale.setScalar(o); g.add(d);
  koy(d, yk(0.3, 0.42, 0.42, 0.1), MAT.tulum, 0, 0.05, 0);
  koy(d, new THREE.SphereGeometry(0.2, 20, 14), MAT.kask, 0.02, 0.42, 0);
  koy(d, new THREE.SphereGeometry(0.17, 16, 10), MAT.vizor, 0.09, 0.41, 0);
  koy(d, yk(0.1, 0.6, 0.5, 0.04), MAT.ic, -0.24, 0.1, 0);
  koy(d, new THREE.TorusGeometry(0.15, 0.025, 6, 16), MAT.ic, 0.4, 0.1, 0, 0, Math.PI / 2 - 0.3);
}
/* yan süs: 2B oyundaki desenle aynı ölçü (piksel), saydam ince levha */
let susYok = false;   /* modifiye süsü takılıysa aracın kendi yan deseni çizilmez */
function yanSus(g, z, ciz) {
  if (susYok) return;
  const t = doku(1024, 384, (c, w, h) => { c.translate(w / 2, h); c.scale(w / 200, -w / 200); ciz(c); });
  const m = new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const geo = new THREE.PlaneGeometry(4, 1.5);
  koy(g, geo, m, 0, 0.75, z + 0.004); 
  const uv = geo.clone(); for (let i = 0; i < uv.attributes.uv.count; i++) uv.attributes.uv.setX(i, 1 - uv.attributes.uv.getX(i));
  koy(g, uv, m, 0, 0.75, -z - 0.004, 0, Math.PI);
}

const yildizYol = (c, x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
const daire = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
/* nitro: egzozdan çıkan yumuşak mavi iz; titremez, yavaşça büyür ve küçülür */
const ALEV_D = new THREE.MeshBasicMaterial({ color: 0x7FB2DC, transparent: true, opacity: 0.5, depthWrite: false }), ALEV_I = new THREE.MeshBasicMaterial({ color: 0xCFE3F1, transparent: true, opacity: 0.6, depthWrite: false });
function alevYap(kok, x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, 0); g.visible = false;
  [-z, z].forEach((q) => { koy(g, new THREE.ConeGeometry(0.17, 1.3, 14).rotateZ(Math.PI / 2).translate(-0.65, 0, 0), ALEV_D, 0, 0, q); koy(g, new THREE.ConeGeometry(0.09, 0.8, 12).rotateZ(Math.PI / 2).translate(-0.4, 0, 0), ALEV_I, 0, 0, q); });
  kok.add(g); return g;
}

/* ---------- modifiye parçaları: bütün araçlarda aynı çizim, yeri aracın tutunma noktalarından (A) gelir. Hepsi mat, hareketsiz, ışıksız. ---------- */
const kalpYol = (c, x, y, r) => { c.beginPath(); c.moveTo(x, y - r); c.bezierCurveTo(x - r * 1.7, y + r * 0.1, x - r * 0.9, y + r * 1.3, x, y + r * 0.45); c.bezierCurveTo(x + r * 0.9, y + r * 1.3, x + r * 1.7, y + r * 0.1, x, y - r); c.fill(); };
/* süs: yan yüzde ortası (0, y), yarı eni w, yarı boyu h (piksel) */
const SUS = {
  yildiz: (c, w, h, n) => { c.fillStyle = '#EAD9A0'; for (let i = 0; i < n; i++) yildizYol(c, -w + (i + 0.5) * 2 * w / n, i % 2 ? h * 0.25 : -h * 0.2, h * (i % 2 ? 0.5 : 0.75)); },
  simsek: (c, w, h, n) => { c.fillStyle = '#E0C566'; const m = Math.max(1, n - 2); for (let i = 0; i < m; i++) { const x = -w + (i + 0.5) * 2 * w / m, q = h; c.beginPath(); c.moveTo(x + q * 0.35, q); c.lineTo(x - q * 0.65, -q * 0.12); c.lineTo(x - q * 0.05, -q * 0.12); c.lineTo(x - q * 0.4, -q); c.lineTo(x + q * 0.7, q * 0.22); c.lineTo(x + q * 0.08, q * 0.22); c.fill(); } },
  pati: (c, w, h, n) => { c.fillStyle = '#EDE6D6'; for (let i = 0; i < n; i++) { const x = -w + (i + 0.5) * 2 * w / n, y = i % 2 ? h * 0.12 : -h * 0.3, q = h * 0.42; daire(c, x, y, q); [-1.15, -0.4, 0.4, 1.15].forEach((d) => daire(c, x + d * q, y + q * (1.65 - Math.abs(d) * 0.45), q * 0.4)); } },
  dalga: (c, w, h) => { [['#E4EBEC', 0.1], ['#9CBFCB', -0.45]].forEach(([r, o]) => { c.fillStyle = r; c.beginPath(); c.moveTo(-w, -h); for (let i = 0; i <= 48; i++) { const x = -w + i * w / 24; c.lineTo(x, h * o + Math.sin(x / h * 1.5) * h * 0.42); } c.lineTo(w, -h); c.fill(); }); },
  dama: (c, w, h) => { const q = h * 2 / 3; for (let i = 0; i * q < 2 * w - 0.1; i++) for (let j = 0; j < 3; j++) { c.fillStyle = (i + j) % 2 ? '#E6E2D8' : '#5C6068'; c.fillRect(-w + i * q, -h + j * q, Math.min(q, 2 * w - i * q), q); } },
  alev: (c, w, h, n) => { [['#D08A52', 1], ['#E3BE79', 0.55]].forEach(([r, o]) => { c.fillStyle = r; c.beginPath(); c.moveTo(w, -h); c.lineTo(w, h * (o * 1.6 - 0.8)); for (let i = 0; i < n; i++) { const x = w - (i + 0.4) * 2 * w * o / n, d = 2 * w * o / n; c.quadraticCurveTo(x, h * o * (0.9 - i * 0.12), x - d * 0.75, h * o * (i % 2 ? 0.1 : 0.75)); c.quadraticCurveTo(x - d * 0.1, -h * 0.1, x - d * 0.5, -h * 0.55); } c.lineTo(-w * o, -h); c.fill(); }); },
  kalp: (c, w, h, n) => { c.fillStyle = '#E9B9C6'; for (let i = 0; i < n; i++) kalpYol(c, -w + (i + 0.5) * 2 * w / n, i % 2 ? h * 0.12 : -h * 0.14, h * (i % 2 ? 0.45 : 0.65)); },
  bir: (c, w, h) => { c.fillStyle = '#EDE8DA'; c.fillRect(-w, -h * 0.25, 2 * w, h * 0.5); daire(c, 0, 0, h); c.fillStyle = '#4C5A70'; c.save(); c.scale(1, -1); c.font = '900 ' + h * 1.6 + 'px system-ui,-apple-system,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', 0, h * 0.08); c.restore(); },
  gezegen: (c, w, h, n) => { const R3 = ['#D9A86A', '#9CBFCB', '#B9A3D0', '#A9C48F']; for (let i = 0; i < n; i++) { const x = -w + (i + 0.5) * 2 * w / n, y = i % 2 ? h * 0.2 : -h * 0.15, q = h * (i % 2 ? 0.36 : 0.55); c.fillStyle = R3[i % 4]; daire(c, x, y, q); if (!(i % 2)) { c.strokeStyle = '#EDE6D6'; c.lineWidth = h * 0.12; c.beginPath(); c.ellipse(x, y, q * 1.65, q * 0.45, 0.35, 0, 7); c.stroke(); } } },
};
function modEkle(g, k, A, koyu) {
  const m = k.mod; if (!m) return; const P = MAT.parca, w = A.gen, cift = (f) => [-1, 1].forEach(f), altin = mt('#C9A24A'), kemik = mt('#DDD3B8');
  if (m.sus) { susYok = false; yanSus(g, A.susZ, (c) => { c.translate(0, A.sus[0]); SUS[m.sus](c, A.sus[1], A.sus[2], A.sus[3]); }); }
  if (m.motor && A.kaput) {
    const [x, y] = A.kaput; if (m.motor !== 'guc' || !A.alcak) koy(g, yk(0.56, 0.2, 0.6, 0.05), MAT.sasi, x, y + 0.08, 0);
    if (m.motor === 'guc' && !A.alcak) { koy(g, yk(0.44, 0.18, 0.5, 0.05), P, x - 0.04, y + 0.26, 0); [-0.14, 0.14].forEach((z) => koy(g, sil(0.1, 0.08, 0.16, 14), P, x, y + 0.42, z)); }
    if (m.motor === 'boru') cift((q) => { for (let i = 0; i < 4; i++) { koy(g, sil(0.06, 0.05, 0.42, 10), P, x - 0.22 + i * 0.15, y + 0.32, q * 0.24, q * 0.45); koy(g, new THREE.TorusGeometry(0.06, 0.018, 6, 12), altin, x - 0.22 + i * 0.15, y + 0.51, q * 0.33, Math.PI / 2 + q * 0.45); } });
    if (m.motor === 'turbo') cift((q) => { koy(g, new THREE.TorusGeometry(0.15, 0.09, 10, 20), P, x, y + 0.3, q * 0.24); koy(g, sil(0.13, 0.08, 0.24, 14), altin, x + 0.2, y + 0.38, q * 0.24, 0, 0, -Math.PI / 2); koy(g, sil(0.09, 0.09, 0.12, 14), MAT.sasi, x, y + 0.3, q * 0.24, Math.PI / 2); });
  }
  if (m.on) {
    const [x, y] = A.on;
    if (m.on === 'koruma') { [0.1, 0.42].forEach((d) => koy(g, sil(0.055, 0.055, w * 0.95, 10), P, x + 0.2, y + d, 0, Math.PI / 2)); [-0.5, 0, 0.5].forEach((z) => koy(g, sil(0.05, 0.05, 0.62, 10), P, x + 0.2, y + 0.32, z)); koy(g, sil(0.05, 0.05, 1.05, 10), P, x + 0.17, y + 0.63, 0, Math.PI / 2); }
    if (m.on === 'kurek') koy(g, kalin(profil([[0, -0.2], [0.42, -0.3], [0.48, -0.24], [0.2, 0.0], [0.14, 0.28], [0.26, 0.6], [0.16, 0.63], [0.02, 0.3]]), w + 0.35, 0.02), mt('#C7A650'), x + 0.12, y + 0.1, 0);
    if (m.on === 'boynuz') { koy(g, yk(0.18, 0.2, w * 0.8, 0.06), MAT.sasi, x + 0.1, y + 0.4, 0); cift((q) => { koy(g, sil(0.12, 0.16, 0.42, 12), kemik, x + 0.3, y + 0.48, q * 0.5, 0, 0, -1.15); koy(g, new THREE.ConeGeometry(0.12, 0.62, 12), kemik, x + 0.6, y + 0.8, q * 0.5, 0, 0, -0.35); koy(g, new THREE.SphereGeometry(0.125, 12, 8), kemik, x + 0.49, y + 0.55, q * 0.5); }); }
    if (m.on === 'dis') { koy(g, yk(0.16, 0.56, w * 0.8, 0.08), mt('#7D5560'), x + 0.06, y + 0.3, 0); for (let i = 0; i < 6; i++) { const z = (i - 2.5) * w * 0.125; koy(g, new THREE.ConeGeometry(0.08, 0.24, 4), kemik, x + 0.16, y + 0.46, z, Math.PI); koy(g, new THREE.ConeGeometry(0.07, 0.2, 4), kemik, x + 0.16, y + 0.14, z); } }
    if (m.on === 'kanca') { koy(g, sil(0.15, 0.15, 0.7, 16), altin, x + 0.16, y + 0.28, 0, Math.PI / 2); [-0.4, 0.4].forEach((z) => koy(g, sil(0.23, 0.23, 0.08, 18), MAT.sasi, x + 0.16, y + 0.28, z, Math.PI / 2)); koy(g, sil(0.025, 0.025, 0.3, 6), P, x + 0.38, y + 0.2, 0, 0, 0, Math.PI / 2); koy(g, new THREE.TorusGeometry(0.13, 0.04, 8, 16, Math.PI * 1.5), P, x + 0.64, y + 0.16, 0, 0, 0, Math.PI * 0.75); }
    if (m.on !== 'kurek' && m.on !== 'dis') [-0.45, 0.45].forEach((z) => koy(g, yk(0.34, 0.1, 0.1, 0.02), MAT.sasi, x + 0.04, y + 0.2, z));
  }
  if (m.egzoz === 'yan') cift((q) => { const [x, y, z] = A.yan; [0, 0.13].forEach((d) => koy(g, sil(0.055, 0.055, 1.25, 12), P, x, y + d, q * z, 0, 0, Math.PI / 2)); koy(g, sil(0.1, 0.07, 0.34, 12), P, x - 0.72, y + 0.12, q * z, 0, 0, 1.0); });
  if (m.egzoz === 'dik') cift((q) => { const [x, y, z] = A.dik; koy(g, sil(0.085, 0.085, 1.35, 14), P, x, y + 0.62, q * z); koy(g, sil(0.12, 0.12, 0.5, 14), MAT.sasi, x, y + 0.45, q * z); koy(g, sil(0.09, 0.085, 0.26, 14), P, x - 0.07, y + 1.36, q * z, 0, 0, 0.6); });
  if (m.egzoz === 'trompet') cift((q) => { const [x, y] = A.arkaAlt; [0, 1].forEach((i) => { koy(g, sil(0.05, 0.05, 0.4, 10), altin, x + 0.1, y + i * 0.3, q * (0.3 + i * 0.12), 0, 0, 1.35); koy(g, sil(0.19, 0.05, 0.26, 16), altin, x - 0.2, y + 0.07 + i * 0.3, q * (0.3 + i * 0.12), 0, 0, 1.35); }); });
  if (m.tavan) {
    const [x, y] = A.tavan;
    if (m.tavan === 'bayrak') { koy(g, sil(0.025, 0.025, 1.05, 8), MAT.sasi, x - 0.3, y + 0.5, 0); [0, 1, 2, 3, 4, 5].forEach((i) => koy(g, yk(0.17, 0.2, 0.03, 0.01), mt(i % 2 ? '#DCD6C6' : '#6C7684'), x - 0.45 - (i % 3) * 0.17, y + 0.9 - Math.floor(i / 3) * 0.2, Math.sin(i % 3) * 0.05)); }
    if (m.tavan === 'yuzgec') koy(g, kalin(profil([[0.5, 0], [0.1, 0.5, -0.42, 0.78], [-0.3, 0.35, -0.42, 0]]), 0.14, 0.05), mt('#7C93A8'), x, y - 0.03, 0);
    if (m.tavan === 'sapka') { koy(g, new THREE.ConeGeometry(0.36, 0.86, 20), mt('#8E79B8'), x, y + 0.42, 0); [[0.1, 0.32], [0.34, 0.225], [0.56, 0.135]].forEach(([d, r]) => koy(g, new THREE.TorusGeometry(r, 0.035, 6, 20), mt('#D9BE62'), x, y + d, 0, Math.PI / 2)); koy(g, new THREE.SphereGeometry(0.12, 12, 8), mt('#DCD6C6'), x, y + 0.88, 0); }
    if (m.tavan === 'lamba') { koy(g, yk(0.1, 0.08, 1.2, 0.03), MAT.sasi, x + 0.3, y + 0.05, 0); [-0.48, -0.24, 0, 0.24, 0.48].forEach((z) => { koy(g, sil(0.13, 0.1, 0.14, 16), MAT.sasi, x + 0.32, y + 0.2, z, 0, 0, -Math.PI / 2); koy(g, sil(0.105, 0.105, 0.02, 16), mt('#D6CCA6'), x + 0.4, y + 0.2, z, 0, 0, -Math.PI / 2); }); }
    if (m.tavan === 'kulak') cift((q) => { koy(g, new THREE.SphereGeometry(0.2, 14, 10).scale(0.5, 2.3, 0.85), mt('#DCD3C8'), x, y + 0.42, q * 0.28, q * 0.16); koy(g, new THREE.SphereGeometry(0.13, 12, 8).scale(0.5, 2.3, 0.85), mt('#D3A3AE'), x + 0.055, y + 0.42, q * 0.28, q * 0.16); });
    if (m.tavan === 'pervane') { koy(g, sil(0.04, 0.05, 0.4, 10), MAT.sasi, x, y + 0.2, 0); koy(g, new THREE.SphereGeometry(0.09, 12, 8), altin, x, y + 0.42, 0); [0, 1, 2].forEach((i) => { const d = new THREE.Group(); d.position.set(x, y + 0.42, 0); d.rotation.y = 0.5 + i * Math.PI * 2 / 3; g.add(d); koy(d, yk(0.8, 0.03, 0.18, 0.01), mt('#B48A66'), 0.44, 0, 0, 0.2); }); }
    if (m.tavan === 'tac') { koy(g, sil(0.42, 0.36, 0.26, 20), altin, x, y + 0.12, 0); for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7; koy(g, new THREE.ConeGeometry(0.11, 0.32, 8), altin, x + Math.cos(a) * 0.36, y + 0.36, Math.sin(a) * 0.36); koy(g, new THREE.SphereGeometry(0.05, 8, 6), mt(i % 2 ? '#7FA9C6' : '#B9A3D0'), x + Math.cos(a) * 0.41, y + 0.13, Math.sin(a) * 0.41); } }
  }
  if (m.arka) {
    const [x, y] = A.arka, kanat = (h, e) => koy(g, yk(0.42, 0.06, w + e, 0.025), koyu, x - 0.05, y + h, 0, 0, 0, 0.14);
    if (m.arka === 'ruzgar' || m.arka === 'cift') { const h = m.arka === 'cift' ? 0.85 : 0.5; [-0.5, 0.5].forEach((z) => koy(g, yk(0.12, h, 0.06, 0.02), MAT.sasi, x, y + h / 2, z)); kanat(h, 0.1); if (m.arka === 'cift') { kanat(0.45, 0.1); cift((q) => koy(g, yk(0.5, 0.62, 0.05, 0.02), koyu, x - 0.05, y + 0.66, q * (w / 2 + 0.05))); } }
    if (m.arka === 'yedek') { const t = tekerYap(0.44, 0.34, k.jant, true); t.position.set(x - 0.06, y + 0.42, 0); t.rotation.y = Math.PI / 2; g.add(t); koy(g, yk(0.3, 0.14, 0.5, 0.04), MAT.sasi, x + 0.05, y + 0.02, 0); }
    if (m.arka === 'balon') [['#8FB3CC', 1.45, -0.42, 0], ['#D9B46A', 1.75, 0.05, -0.12], ['#C79AB4', 1.4, 0.45, 0.08]].forEach(([r, h, z, d]) => { koy(g, new THREE.SphereGeometry(0.29, 18, 12).scale(1, 1.15, 1), mt(r), x + d, y + h, z); koy(g, new THREE.ConeGeometry(0.06, 0.09, 8), mt(r), x + d, y + h - 0.36, z); koy(g, sil(0.01, 0.01, h - 0.36, 4), P, x + d / 2, y + (h - 0.36) / 2, z * 0.5, z * 0.9, 0, 0); });
    if (m.arka === 'roket') cift((q) => { koy(g, sil(0.17, 0.17, 0.95, 16), mt('#D3CFC4'), x + 0.1, y + 0.3, q * 0.42, 0, 0, Math.PI / 2); koy(g, new THREE.ConeGeometry(0.17, 0.36, 16), mt('#C98B55'), x + 0.75, y + 0.3, q * 0.42, 0, 0, -Math.PI / 2); koy(g, sil(0.1, 0.17, 0.18, 14), MAT.sasi, x - 0.46, y + 0.3, q * 0.42, 0, 0, -Math.PI / 2); [0, 1, 2].forEach((i) => { const d = new THREE.Group(); d.position.set(x - 0.25, y + 0.3, q * 0.42); d.rotation.x = i * Math.PI * 2 / 3; g.add(d); koy(d, yk(0.32, 0.2, 0.04, 0.015), mt('#C98B55'), 0, 0.22, 0, 0, 0, 0.35); }); koy(g, yk(0.5, 0.16, 0.14, 0.03), MAT.sasi, x + 0.1, y + 0.08, q * 0.42); });
    if (m.arka === 'kanat') cift((q) => [[0, '#D8CFBC', 1], [0.05, '#B79C78', 0.72]].forEach(([d, r, o]) => koy(g, kalin(profil([[0.3, 0], [0.1, 0.8], [-0.95, 1.35], [-0.72, 1.02], [-1.0, 0.98], [-0.72, 0.72], [-0.95, 0.62], [-0.6, 0.42], [-0.72, 0.28], [-0.3, 0.02]].map(([a, b]) => [a * o, b * o])), 0.06, 0.015), mt(r), x + 0.45, y - 0.05, q * (w / 2 + d), q * 0.32)));
  }
}
/* yüksek süspansiyon: dingil ile şasi arasına uzun yaylar */
function modYay(g, tur, wb, z0, o) {
  [-wb, wb].forEach((x) => [-1, 1].forEach((q) => (tur === 'cift' ? [-0.13, 0.13] : [0]).forEach((d) => {
    const z = q * z0, r = tur === 'zipzip' ? 0.16 : 0.1, rk = tur === 'cift' ? mt('#5F8FB3') : tur === 'zipzip' ? mt('#C9A24A') : MAT.yay; koy(g, sil(0.04, 0.04, 0.75 * o, 10), MAT.krom, x * 0.93 + d, 0.26 * o, z);
    for (let i = 0; i < 6; i++) koy(g, new THREE.TorusGeometry(r, tur === 'zipzip' ? 0.04 : 0.026, 6, 14), rk, x * 0.93 + d, (0.02 + i * 0.085) * o, z, Math.PI / 2);
  })));
}

/* ---------- canavar kamyon ---------- */
function canavarYap(k) {
  const md = k.mod || {}, dis = new THREE.Group(), kal = md.yay ? 0.2 : 0; susYok = !!md.sus;
  const kok = new THREE.Group(), g = new THREE.Group(), R = k.teker * U, wb = 55 * U, e = (k.teker - 30) * U; g.position.y = kal; dis.add(g);
  const boya = M(acikla(k.renk), { roughness: 0.32, metalness: 0.08 }), koyu = M(acikla(k.renk).multiplyScalar(0.8), { roughness: 0.5 }), acik = M(k.renk2, { roughness: 0.4 });
  /* şasi, dingil, yaylar */
  [-0.42, 0.42].forEach((z) => koy(g, yk(2.9, 0.13, 0.12, 0.03), MAT.sasi, 0, 0.54 + e, z));
  [-0.9, 0, 0.9].forEach((x) => koy(g, yk(0.12, 0.1, 0.9, 0.03), MAT.sasi, x, 0.54 + e, 0));
  [-wb, wb].forEach((x) => {
    [-0.55, 0.55].forEach((z) => {
      const a = new THREE.Group(); a.position.set(x * 0.86, 0.42 + e / 2, z); a.rotation.z = x > 0 ? 0.32 : -0.32; g.add(a);
      koy(a, sil(0.035, 0.035, 0.85, 10), MAT.krom);
      for (let i = 0; i < 6; i++) koy(a, new THREE.TorusGeometry(0.085, 0.022, 6, 14), MAT.yay, 0, -0.26 + i * 0.1, 0, Math.PI / 2);
    });
    const c = koy(g, sil(0.035, 0.035, 0.95, 8), MAT.sasi, x * 0.55, 0.32 + e / 2, 0.36, 0, 0, x > 0 ? 1.0 : -1.0); c.updateMatrix();
  });
  /* gövde: kasa + kaput */
  const y0 = 0.7 + e;
  koy(g, kalin(profil([[-1.64, y0], [1.52, y0], [1.7, y0 + 0.16], [1.68, y0 + 0.5], [1.62, y0 + 0.6, 1.5, y0 + 0.62], [0.95, y0 + 0.7], [-0.4, y0 + 0.7], [-0.42, y0 + 0.66], [-1.66, y0 + 0.66]]), 1.6, 0.07), boya);
  koy(g, yk(1.12, 0.05, 1.28, 0.02), MAT.ic, -1.04, y0 + 0.655, 0);                 /* kasa içi */
  [-1, 1].forEach((s) => koy(g, yk(1.26, 0.13, 0.13, 0.05), boya, -1.02, y0 + 0.68, s * 0.72));
  koy(g, yk(0.12, 0.13, 1.5, 0.05), boya, -1.6, y0 + 0.68, 0);
  koy(g, yk(3.1, 0.12, 1.66, 0.05), koyu, -0.06, y0 + 0.06, 0);                    /* etek */
  [-wb, wb].forEach((x) => [-1, 1].forEach((s) => {                                 /* çamurluk */
    const c = kalin(profil([[-0.62, 0], [-0.5, 0.26], [-0.36, 0.34], [0.36, 0.34], [0.5, 0.26], [0.62, 0], [0.48, 0], [0.32, 0.18], [-0.32, 0.18], [-0.48, 0]]), 0.26, 0.03);
    koy(g, c, koyu, x, y0 - 0.02, s * 0.86);
  }));
  koy(g, yk(0.55, 0.08, 0.72, 0.03), koyu, 1.22, y0 + 0.68, 0, 0, 0, -0.1);          /* kaput hava girişi */
  /* kabin */
  const cy = y0 + 0.66, ch = 0.72;
  koy(g, kalin(profil([[-0.36, cy], [-0.3, cy + ch], [0.56, cy + ch], [1.0, cy]]), 1.34, 0.02), MAT.cam);
  koy(g, yk(1.02, 0.1, 1.46, 0.05), boya, 0.12, cy + ch + 0.02, 0);
  [-1, 1].forEach((s) => {
    koy(g, yk(0.12, ch, 0.1, 0.03), boya, -0.33, cy + ch / 2, s * 0.67, 0, 0, -0.08);
    koy(g, yk(0.09, ch, 0.09, 0.03), boya, 0.24, cy + ch / 2, s * 0.67);
    koy(g, yk(0.1, 0.85, 0.1, 0.03), boya, 0.8, cy + ch / 2, s * 0.67, 0, 0, 0.55);
    koy(g, yk(0.12, 0.16, 0.18, 0.04), koyu, 0.82, cy + 0.12, s * 0.86);
    koy(g, yk(0.16, 0.04, 0.04, 0.015), MAT.krom, 0.02, y0 + 0.5, s * 0.82);
    /* egzoz boruları */
    koy(g, sil(0.055, 0.055, 0.8, 12), MAT.krom, -0.55, y0 + 1.0, s * 0.62);
    koy(g, sil(0.055, 0.055, 0.22, 12), MAT.krom, -0.62, y0 + 1.46, s * 0.62, 0, 0, 0.7);
    /* takla demiri */
    koy(g, sil(0.045, 0.045, 0.95, 10), MAT.siyah, -1.06, y0 + 0.98, s * 0.55, 0, 0, -0.95);
  });
  koy(g, yk(0.07, ch, 1.3, 0.02), boya, -0.35, cy + ch / 2 - 0.2, 0);
  surucu(g, 0.12, cy + 0.02);
  if (!md.tavan && k.desen !== 'goz' && k.desen !== 'dedektif') { koy(g, yk(0.08, 0.06, 1.1, 0.02), MAT.siyah, 0.52, cy + ch + 0.1, 0); [-0.42, -0.14, 0.14, 0.42].forEach((z) => { koy(g, sil(0.1, 0.08, 0.1, 16), MAT.siyah, 0.54, cy + ch + 0.2, z, 0, 0, -Math.PI / 2); koy(g, sil(0.08, 0.08, 0.02, 16), MAT.far, 0.6, cy + ch + 0.2, z, 0, 0, -Math.PI / 2); }); }
  /* ön ve arka */
  koy(g, yk(0.06, 0.26, 0.8, 0.02), MAT.siyah, 1.68, y0 + 0.36, 0);
  for (let i = 0; i < 3; i++) koy(g, yk(0.04, 0.03, 0.76, 0.01), MAT.krom, 1.71, y0 + 0.28 + i * 0.08, 0);
  [-0.57, 0.57].forEach((z) => { koy(g, yk(0.08, 0.2, 0.26, 0.04), MAT.far, 1.68, y0 + 0.38, z); koy(g, yk(0.06, 0.16, 0.2, 0.03), MAT.stop, -1.65, y0 + 0.42, z); });
  koy(g, yk(0.16, 0.16, 1.64, 0.06), MAT.sasi, 1.72, y0 + 0.06, 0); koy(g, yk(0.14, 0.16, 1.5, 0.05), MAT.sasi, -1.7, y0 + 0.06, 0);
  /* desenler */
  if (k.desen === 'cizgi') {
    yanSus(g, 0.8, (c) => { c.fillStyle = k.renk2; c.beginPath(); c.moveTo(-80, 54 + e * 50); c.lineTo(40, 54 + e * 50); c.lineTo(81, 60 + e * 50); c.lineTo(81, 66 + e * 50); c.lineTo(36, 62 + e * 50); c.lineTo(-80, 62 + e * 50); c.fill(); });
    koy(g, yk(0.62, 0.02, 0.2, 0.01), acik, 1.25, y0 + 0.735, 0, 0, 0, -0.1); koy(g, yk(0.9, 0.02, 0.24, 0.01), acik, 0.08, cy + ch + 0.07, 0);
  }
  if (k.desen === 'goz') {
    const b = V(0.72, 0.12, 0.62).normalize();
    [-0.4, 0.4].forEach((z) => {
      const m = V(0.32, cy + ch + 0.24, z);
      koy(g, new THREE.SphereGeometry(0.31, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), boya, m.x - 0.05, m.y - 0.02, m.z, 0, 0, 0.55);
      koy(g, new THREE.SphereGeometry(0.27, 24, 16), MAT.beyaz, m.x, m.y, m.z);
      koy(g, new THREE.SphereGeometry(0.15, 18, 12), MAT.goz, m.x + b.x * 0.155, m.y + b.y * 0.155, m.z + b.z * 0.155);
      koy(g, new THREE.SphereGeometry(0.035, 10, 8), MAT.beyaz, m.x + b.x * 0.29 + 0.02, m.y + 0.1, m.z + b.z * 0.29);
    });
    yanSus(g, 0.8, (c) => {
      const y = e * 50; c.fillStyle = k.renk2; c.beginPath(); c.moveTo(-80, 46 + y); c.quadraticCurveTo(0, 56 + y, 80, 46 + y); c.lineTo(80, 42 + y); c.lineTo(-80, 42 + y); c.fill();
      [[-64, 64, 6], [-46, 58, 4], [-30, 66, 5], [-12, 60, 3.5]].forEach(([a, b2, r]) => { c.beginPath(); c.arc(a, b2 + y, r, 0, 7); c.fill(); });
      c.strokeStyle = '#2f6b33'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.arc(56, 72 + y, 17, Math.PI * 1.08, Math.PI * 1.85); c.stroke();
      c.fillStyle = '#f2a9a0'; c.beginPath(); c.arc(34, 68 + y, 4, 0, 7); c.fill();
    });
  }
  if (k.desen === 'bulut') {
    yanSus(g, 0.8, (c) => { const y = e * 50; c.fillStyle = '#ffffff'; [[-50, 50, 1], [10, 54, 1.15], [58, 48, 0.8]].forEach(([x, h, o]) => { daire(c, x, h + y, 8 * o); daire(c, x - 9 * o, h - 2 + y, 5.5 * o); daire(c, x + 10 * o, h - 1.5 + y, 6 * o); c.fillRect(x - 13 * o, h - 7.5 * o + y, 27 * o, 6 * o); }); });
    [[1.2, 0.24, 0.1], [1.42, -0.2, 0.12]].forEach(([x, z, r]) => koy(g, new THREE.SphereGeometry(r * 1.6, 14, 8).scale(1.3, 0.25, 1), acik, x, y0 + 0.74, z, 0, 0, -0.1));
  }
  if (k.desen === 'kaplan') {
    yanSus(g, 0.8, (c) => { const y = e * 50; c.fillStyle = k.renk2; for (let i = 0; i < 8; i++) { const x = -72 + i * 20, ust = i % 2; c.beginPath(); c.moveTo(x, (ust ? 67 : 41) + y); c.lineTo(x + 9, (ust ? 67 : 41) + y); c.lineTo(x + 7, (ust ? 47 : 60) + y); c.fill(); } });
    [0.98, 1.2, 1.42].forEach((x, i) => koy(g, yk(0.09, 0.02, 0.9 - i * 0.16, 0.01), acik, x, y0 + 0.745 - i * 0.02, 0, 0, 0, -0.1)); [-0.2, 0.1, 0.4].forEach((x) => koy(g, yk(0.1, 0.02, 0.9, 0.01), acik, x, cy + ch + 0.07, 0));
    [-0.5, 0.5].forEach((z) => koy(g, new THREE.ConeGeometry(0.17, 0.32, 4), boya, -0.25, cy + ch + 0.2, z));
  }
  if (k.desen === 'yildiz') {
    yanSus(g, 0.8, (c) => { const y = e * 50; c.fillStyle = k.renk2; [[-60, 54, 9], [-34, 50, 5], [-10, 56, 8], [18, 50, 5], [46, 55, 9], [70, 49, 5]].forEach(([a, h, q]) => yildizYol(c, a, h + y, q)); });
    if (!md.arka) [-1, 1].forEach((q) => { koy(g, sil(0.15, 0.15, 0.9, 16), acik, -1.15, y0 + 0.95, q * 0.3, 0, 0, Math.PI / 2); koy(g, new THREE.ConeGeometry(0.15, 0.3, 16), jantMat(k.jant), -0.55, y0 + 0.95, q * 0.3, 0, 0, -Math.PI / 2); });
  }
  if (k.desen === 'ayi') {
    [-0.48, 0.48].forEach((z) => { koy(g, new THREE.SphereGeometry(0.23, 18, 12), boya, -0.12, cy + ch + 0.2, z); koy(g, new THREE.SphereGeometry(0.13, 14, 10), acik, 0.02, cy + ch + 0.21, z); });
    koy(g, new THREE.SphereGeometry(0.2, 16, 12).scale(0.7, 0.7, 1.1), MAT.goz, 1.74, y0 + 0.6, 0);
    yanSus(g, 0.8, (c) => { const y = e * 50; c.fillStyle = k.renk2; [-52, 0, 50].forEach((x) => { daire(c, x, 49 + y, 6.5); [-7, 0, 7].forEach((d) => daire(c, x + d, 59 + y - Math.abs(d) * 0.3, 2.9)); }); });
  }
  if (k.desen === 'uyari') {                                                         /* buldozer: önde kepçe, arkada kaldırma kolu */
    yanSus(g, 0.8, (c) => { const y = e * 50; c.save(); c.beginPath(); c.rect(-80, 44 + y, 160, 13); c.clip(); c.fillStyle = '#6b6a66'; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(-92 + i * 16, 44 + y); c.lineTo(-84 + i * 16, 44 + y); c.lineTo(-74 + i * 16, 57 + y); c.lineTo(-82 + i * 16, 57 + y); c.fill(); } c.restore(); });
    if (!md.on) koy(g, kalin(profil([[0, -0.3], [0.34, -0.42], [0.42, -0.36], [0.16, -0.18], [0.1, 0.12], [0.24, 0.5], [0.14, 0.54], [-0.02, 0.2]]), 2.3, 0.02), M(0xA98F45, { roughness: 0.85 }), 2.02, y0 - 0.1, 0);
    [-0.6, 0.6].forEach((z) => koy(g, yk(0.7, 0.12, 0.12, 0.03), koyu, 1.75, y0 + 0.02, z)); koy(g, yk(0.5, 0.3, 1.0, 0.06), koyu, -1.1, y0 + 0.84, 0);
  }
  if (k.desen === 'elmas') {
    yanSus(g, 0.8, (c) => { const y = e * 50; c.fillStyle = k.renk2; [-56, -28, 0, 28, 56].forEach((x, i) => { const r = i % 2 ? 7 : 11; c.beginPath(); c.moveTo(x, 54 + r + y); c.lineTo(x + r * 0.8, 54 + y); c.lineTo(x, 54 - r + y); c.lineTo(x - r * 0.8, 54 + y); c.fill(); }); });
    const tas = M(0xB9D3E6, { roughness: 0.3, metalness: 0.15, flatShading: true }); [[-1.05, 0, 0.42], [-1.36, 0.36, 0.26], [-0.8, -0.38, 0.28], [-1.4, -0.3, 0.22]].forEach(([x, z, r]) => koy(g, new THREE.OctahedronGeometry(r, 0).scale(0.75, 1.25, 0.75), tas, x, y0 + 0.72 + r, z)); koy(g, new THREE.OctahedronGeometry(0.17, 0), tas, 1.52, y0 + 0.86, 0);
  }
  if (k.desen === 'lav') {
    yanSus(g, 0.8, (c) => { const y = e * 50; [['#d98a45', 0], ['#e6bb74', 5]].forEach(([r, d]) => { c.fillStyle = r; c.beginPath(); c.moveTo(-80, 42 + y); for (let i = 0; i < 9; i++) c.lineTo(-74 + i * 18, (i % 2 ? 53 : 65) - d * 1.6 + y); c.lineTo(80, 42 + y); c.fill(); }); });
    const tasM = M(0x77716C, { roughness: 0.9, flatShading: true }), akM = M(0xD98A45, { roughness: 0.6 }); koy(g, new THREE.CylinderGeometry(0.2, 0.6, 0.62, 9), tasM, -1.05, y0 + 0.98, 0); koy(g, sil(0.17, 0.2, 0.06, 9), akM, -1.05, y0 + 1.3, 0); [0.4, 2.1, 4.2].forEach((a) => koy(g, yk(0.09, 0.4, 0.1, 0.03), akM, -1.05 + Math.cos(a) * 0.33, y0 + 1.12, Math.sin(a) * 0.33, 0, -a, 0.5));
  }
  if (k.desen === 'pul') {                                                           /* ejderha: boynuz, diken, kuyruk, kanat */
    yanSus(g, 0.8, (c) => { const y = e * 50; c.fillStyle = k.renk2; for (let j = 0; j < 2; j++) for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-72 + i * 18 + j * 9, 62 - j * 10 + y, 7.5, Math.PI, 0); c.fill(); } });
    [-0.36, 0.36].forEach((z) => { koy(g, new THREE.ConeGeometry(0.11, 0.55, 10), MAT.beyaz, -0.02, cy + ch + 0.27, z, 0, 0, 0.55); koy(g, new THREE.SphereGeometry(0.17, 16, 12), MAT.beyaz, 1.28, y0 + 0.82, z * 0.9); koy(g, new THREE.SphereGeometry(0.085, 12, 8), MAT.goz, 1.4, y0 + 0.86, z * 0.9 + 0.05); koy(g, new THREE.ConeGeometry(0.07, 0.2, 8), MAT.beyaz, 1.74, y0 + 0.12, z * 0.7, 0, 0, Math.PI); });
    [[-0.62, 0.3], [-0.95, 0.36], [-1.3, 0.3]].forEach(([x, h]) => koy(g, new THREE.ConeGeometry(0.16, h * 1.5, 4), acik, x, y0 + 0.7 + h * 0.7, 0)); koy(g, new THREE.ConeGeometry(0.2, 1.0, 10), boya, -2.05, y0 + 0.62, 0, 0, 0, 1.1); koy(g, new THREE.ConeGeometry(0.17, 0.3, 4), acik, -2.52, y0 + 0.9, 0, 0, 0, 0.9);
    [-1, 1].forEach((q) => koy(g, kalin(profil([[0, 0], [-0.25, 0.75], [-1.05, 0.95], [-0.8, 0.55], [-0.95, 0.35], [-0.6, 0.25], [-0.62, 0.05]]), 0.05, 0.01), acik, -0.5, y0 + 0.68, q * 0.76, q * 0.35));
  }
  if (k.desen === 'dedektif') {                                                      /* şapka ve büyüteç */
    yanSus(g, 0.8, (c) => { const y = e * 50; c.fillStyle = k.renk2; c.fillRect(-80, 42 + y, 160, 3); c.fillRect(-80, 62 + y, 116, 3); [-58, -22, 14, 50].forEach((x) => { c.beginPath(); c.ellipse(x, 52 + y, 7, 4.6, 0.3, 0, 7); c.fill(); [-7, -2.3, 2.3, 7].forEach((d, i) => daire(c, x + d, 58.6 + y - Math.abs(d) * 0.25, 1.9)); }); });
    const kum = M(0xC2A06E, { roughness: 0.85 }); koy(g, sil(0.62, 0.66, 0.06, 28).scale(1.15, 1, 1), kum, 0.12, cy + ch + 0.1, 0); koy(g, sil(0.36, 0.42, 0.36, 24).scale(1.15, 1, 1), kum, 0.12, cy + ch + 0.3, 0); koy(g, sil(0.425, 0.43, 0.09, 24).scale(1.15, 1, 1), koyu, 0.12, cy + ch + 0.17, 0);
    koy(g, new THREE.TorusGeometry(0.33, 0.055, 8, 28), MAT.krom, -1.1, y0 + 1.3, 0, 0, 0.4); koy(g, sil(0.3, 0.3, 0.03, 24), MAT.cam, -1.1, y0 + 1.3, 0, Math.PI / 2, 0, 0.4); koy(g, sil(0.055, 0.065, 0.5, 10), koyu, -1.1, y0 + 0.8, 0);
  }
  susYok = false;
  modEkle(g, k, { gen: 1.7, on: [1.76, y0 - 0.02], kaput: [1.15, y0 + 0.72], yan: [-0.05, y0 - 0.1, 0.92], dik: [-0.55, y0 + 0.66, 0.62], arkaAlt: [-1.78, y0 + 0.1], tavan: [0.12, cy + ch + 0.07 + ({ goz: 0.42, dedektif: 0.42 }[k.desen] || 0)], arka: [-1.42, y0 + 0.72], sus: [55 + e * 50, 78, 10, 7], susZ: 0.8 }, koyu);
  if (kal) modYay(dis, md.yay, wb, 0.55, 1.05);
  const govde = sadelestir(dis); kok.add(govde);
  /* dingiller gövdeyle esnemez */
  const d = new THREE.Group();
  [-wb, wb].forEach((x) => { koy(d, sil(0.07, 0.07, 1.7, 12), MAT.sasi, x, 0, 0, Math.PI / 2); koy(d, new THREE.SphereGeometry(0.19, 16, 12), MAT.sasi, x, 0, 0); });
  kok.add(sadelestir(d));
  const teker = tekerYap(R, 0.66, k.jant, true, md.teker), tekerler = [];
  [-wb, wb].forEach((x) => [-1, 1].forEach((s) => { const t = teker.clone(); t.position.set(x, 0, s * 0.98); kok.add(t); tekerler.push(t); }));
  return { kok, govde, tekerler, R, kal, alev: alevYap(kok, -1.78, 0.98 + e + kal, 0.42) };
}

/* ---------- tank ---------- */
function tankYap(k) {
  const md = k.mod || {}; susYok = !!md.sus;
  const kok = new THREE.Group(), g = new THREE.Group(), R = k.teker * U, wb = 55 * U, boya = M(acikla(k.renk), { roughness: 0.6, metalness: 0.08 }), acik = M(k.renk2, { roughness: 0.6 }), koyu = M(acikla(k.renk).multiplyScalar(0.8), { roughness: 0.65 });
  const palet = (r) => { const q = new THREE.Shape(); q.moveTo(-wb, -r); q.lineTo(wb, -r); q.absarc(wb, 0, r, -Math.PI / 2, Math.PI / 2, false); q.lineTo(-wb, r); q.absarc(-wb, 0, r, Math.PI / 2, Math.PI * 1.5, false); return q; };
  [-1, 1].forEach((q) => {
    koy(g, kalin(palet(R * 0.97), 0.52, 0.04), MAT.lastik, 0, 0, q * 0.86);
    for (let i = 0; i < 9; i++) [-1, 1].forEach((u) => koy(g, yk(0.12, 0.05, 0.56, 0.015), MAT.sasi, -wb + i * wb / 4, u * R * 0.98, q * 0.86));
    for (let i = 0; i < 5; i++) [0, 1].forEach((j) => { const a = -Math.PI / 2 + (i + 0.5) * Math.PI / 5 + (j ? Math.PI : 0); koy(g, yk(0.05, 0.12, 0.56, 0.015), MAT.sasi, (j ? -wb : wb) + Math.cos(a) * R * 0.98, Math.sin(a) * R * 0.98, q * 0.86, 0, 0, a); });
    koy(g, yk(3.5, 0.07, 0.62, 0.03), koyu, 0, R + 0.08, q * 0.86);
  });
  const y0 = R + 0.04;
  koy(g, kalin(profil([[-1.6, 0.12], [1.35, 0.12], [1.85, 0.42], [1.45, y0 + 0.36], [-1.5, y0 + 0.36], [-1.72, 0.5]]), 1.5, 0.05), boya);
  koy(g, kalin(profil([[-0.95, 0], [0.55, 0], [0.85, 0.2], [0.5, 0.52], [-0.75, 0.52], [-1.05, 0.25]]), 1.24, 0.08), acik, -0.05, y0 + 0.36, 0);
  const cift = k.desen === 'super';
  (cift ? [-0.24, 0.24] : [0]).forEach((z) => { koy(g, sil(0.1, 0.12, 1.7, 16), koyu, 1.55, y0 + 0.64, z, 0, 0, -Math.PI / 2); koy(g, sil(0.15, 0.15, 0.3, 16), koyu, 2.35, y0 + 0.64, z, 0, 0, -Math.PI / 2); });
  if (cift) { yanSus(g, 0.75, (c) => { c.fillStyle = k.jant; for (let i = 0; i < 7; i++) daire(c, -66 + i * 20, y0 * 50 + 10, 2.6); }); [-1, 1].forEach((q) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.1 : 0.21; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); koy(g, new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }).translate(0, 0, -0.02), jantMat(k.jant), -0.2, y0 + 0.62, q * 0.65); koy(g, yk(0.9, 0.26, 0.3, 0.06), koyu, -1.0, R + 0.24, q * 0.9); }); }
  if (k.desen === 'alev') yanSus(g, 0.75, (c) => { [['#cf7a4c', 0], ['#e0b368', 6]].forEach(([r, d]) => { c.fillStyle = r; const y = R * 50 - 14; c.beginPath(); c.moveTo(-84 + d, y); for (let f = 0; f < 5; f++) { const x = -84 + d + f * 32; c.quadraticCurveTo(x + 3, y + 18, x + 14, y + 38 - d * 1.6); c.quadraticCurveTo(x + 16, y + 18, x + 28, y + 14); c.quadraticCurveTo(x + 29, y + 6, x + 32, y); } c.fill(); }); });
  if (k.id === 'tank2') { [-1, 1].forEach((q) => { koy(g, yk(0.55, 0.3, 0.26, 0.05), koyu, -1.2, R + 0.26, q * 0.92); koy(g, sil(0.12, 0.12, 0.4, 14), acik, -0.6, R + 0.24, q * 0.92, 0, 0, Math.PI / 2); }); koy(g, sil(0.16, 0.16, 1.2, 14), M(0xB79A6C, { roughness: 0.9 }), -1.62, y0 + 0.5, 0, Math.PI / 2); } koy(g, yk(0.3, 0.32, 0.5, 0.08), koyu, 0.75, y0 + 0.62, 0);
  koy(g, sil(0.3, 0.33, 0.12, 20), koyu, -0.35, y0 + 0.92, 0); surucu(g, -0.4, y0 + 0.95, 0.85);
  koy(g, sil(0.015, 0.015, 1.1, 6), MAT.siyah, -0.95, y0 + 1.35, -0.4); koy(g, yk(0.34, 0.2, 0.02, 0.005), jantMat('#E39A3B'), -0.78, y0 + 1.78, -0.4);
  [-0.5, 0.5].forEach((z) => { koy(g, yk(0.1, 0.14, 0.2, 0.04), MAT.far, 1.68, 0.62, z); koy(g, sil(0.07, 0.07, 0.3, 12), MAT.krom, -1.72, 0.55, z * 0.7, 0, 0, Math.PI / 2); });
  [[-0.5, 0.28, 0.2], [0.05, 0.2, 0.15], [-0.85, 0.35, 0.12]].forEach(([x, h, r2]) => [-1, 1].forEach((q) => koy(g, new THREE.SphereGeometry(r2, 12, 8).scale(1.3, 0.8, 0.12), koyu, x, y0 + 0.36 + h, q * 0.63)));
  susYok = false;
  modEkle(g, k, { gen: 1.5, on: [1.62, 0.28], yan: [-0.1, R + 0.2, 1.1], dik: [-1.35, y0 + 0.36, 0.5], arkaAlt: [-1.72, 0.45], tavan: [-0.75, y0 + 0.86], arka: [-1.4, y0 + 0.36], sus: [R * 50 + 13, 66, 6.5, 9], susZ: 0.75 }, koyu);
  const govde = sadelestir(g); kok.add(govde);
  const tk = new THREE.Group(), jm = jantMat(k.renk2); koy(tk, sil(0.33, 0.33, 0.1, 22), jm, 0, 0, 0, Math.PI / 2); koy(tk, sil(0.12, 0.12, 0.16, 14), MAT.krom, 0, 0, 0, Math.PI / 2); for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; koy(tk, sil(0.045, 0.045, 0.13, 8), MAT.siyah, Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0, Math.PI / 2); }
  const teker = sadelestir(tk), tekerler = [];
  [-wb, 0, wb].forEach((x) => [-1, 1].forEach((q) => { const t = teker.clone(); t.position.set(x, 0, q * 1.14); kok.add(t); tekerler.push(t); }));
  return { kok, govde, tekerler, R, alev: alevYap(kok, -1.85, 0.55, 0.35) };
}

/* ---------- araba (alçak, spor) ---------- */
function arabaYap(k) {
  const P = k.parca || {}, md = k.mod || {}, dis = new THREE.Group(), kal = (P.yay ? 0.34 : 0) + (P.teker ? 0.1 : 0);   /* kal: gövde ne kadar yükselir */
  const kok = new THREE.Group(), g = new THREE.Group(), R = k.teker * U, wb = 55 * U, a = (P.teker ? Math.max(24, k.teker - 7) * U : R) + 0.09, dy = -0.06; g.position.y = kal; dis.add(g);
  susYok = !!md.sus;
  const boya = M(acikla(k.renk), { roughness: 0.26, metalness: 0.08 }), koyu = M(k.renk2, { roughness: 0.45 });
  const s = new THREE.Shape(), aci = Math.asin(-dy / a), dx = Math.cos(aci) * a;
  s.moveTo(-1.7, dy); s.lineTo(-wb - dx, dy); s.absarc(-wb, 0, a, Math.PI + aci, -aci, true); s.lineTo(wb - dx, dy); s.absarc(wb, 0, a, Math.PI + aci, -aci, true); s.lineTo(1.72, dy);
  s.quadraticCurveTo(1.86, 0.02, 1.84, 0.3); s.quadraticCurveTo(1.82, 0.56, 1.55, 0.64); s.quadraticCurveTo(1.2, 0.78, 0.9, 0.82); s.lineTo(-1.1, 0.88); s.quadraticCurveTo(-1.6, 0.9, -1.76, 0.8); s.quadraticCurveTo(-1.86, 0.5, -1.8, 0.1); s.closePath();
  koy(g, kalin(s, 1.62, 0.08), boya);
  koy(g, yk(3.3, 0.6, 1.0, 0.05), MAT.ic, 0, 0.28, 0);
  koy(g, yk(1.0, 0.12, 1.66, 0.04), koyu, 0, 0.0, 0);
  /* cam ve tavan */
  koy(g, kalin(profil([[-1.12, 0.84], [-0.78, 1.42, -0.2, 1.42], [0.35, 1.42, 0.9, 0.8]]), 1.26, 0.03), MAT.cam);
  const yan = profil([[-1.24, 0.82], [-0.86, 1.5, -0.2, 1.5], [0.42, 1.5, 1.02, 0.78]]);
  const p1 = new THREE.Path(); p1.moveTo(-0.98, 0.9); p1.quadraticCurveTo(-0.7, 1.38, -0.28, 1.39); p1.lineTo(-0.28, 0.9); p1.closePath();
  const p2 = new THREE.Path(); p2.moveTo(-0.17, 0.9); p2.lineTo(-0.17, 1.39); p2.quadraticCurveTo(0.3, 1.36, 0.76, 0.88); p2.closePath(); yan.holes.push(p1, p2);
  [-1, 1].forEach((q) => { const m = koy(g, kalin(yan, 0.1, 0.02), boya, 0, 0, q * 0.62); m.updateMatrix(); });
  koy(g, yk(0.95, 0.08, 1.26, 0.035), boya, -0.24, 1.43, 0);
  surucu(g, -0.12, 0.74, 0.92);
  /* kara şeritler: yan, kaput, tavan */
  if (k.desen === 'serit' || k.desen === 'numara') [-0.2, 0.2].forEach((z) => { koy(g, yk(0.9, 0.02, 0.2, 0.01), koyu, -0.24, 1.475, z); koy(g, yk(0.72, 0.02, 0.2, 0.01), koyu, 1.23, 0.755, z, 0, 0, -0.26); koy(g, yk(0.5, 0.02, 0.2, 0.01), koyu, -1.44, 0.885, z); });
  yanSus(g, 0.81, (c) => {
    c.fillStyle = k.renk2;
    if (k.desen === 'serit') { c.fillRect(-86, 30.5, 170, 4.6); c.fillRect(-86, 25.8, 174, 2.4); }
    if (k.desen === 'yildiz') [[-84, 37, 4.5], [-22, 32, 4], [-8, 21, 6.5], [8, 33, 5], [22, 18, 4], [80, 28, 4]].forEach(([x, y, q]) => yildizYol(c, x, y, q));
    if (k.desen === 'arazi') { c.beginPath(); c.moveTo(-22, 8); c.lineTo(-12, 26); c.lineTo(-5, 18); c.lineTo(6, 34); c.lineTo(22, 8); c.fill(); c.fillRect(-88, 36, 176, 2.6); }
    if (k.desen === 'numara') { c.fillRect(-86, 32, 170, 3); daire(c, 0, 21, 13); c.fillStyle = '#2f3338'; c.save(); c.translate(0, 21); c.scale(1, -1); c.font = '900 21px system-ui,-apple-system,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('7', 0, 1.5); c.restore(); }
    if (k.desen === 'nokta') [[-84, 35], [-20, 14], [-14, 32], [0, 22], [12, 35], [20, 13], [82, 26], [-86, 22], [44, 36], [-44, 38]].forEach(([x, y]) => daire(c, x, y, 3.8));
    if (k.desen === 'ok') { c.fillRect(-86, 28, 128, 4.5); c.beginPath(); c.moveTo(40, 21); c.lineTo(76, 30.2); c.lineTo(40, 39.5); c.fill(); }
  });
  if (!md.arka && (k.desen === 'numara' || k.desen === 'ok')) { koy(g, yk(0.34, 0.05, 1.6, 0.02), koyu, -1.62, 1.22, 0, 0, 0, 0.12); [-0.55, 0.55].forEach((z) => koy(g, yk(0.1, 0.36, 0.05, 0.02), koyu, -1.58, 1.04, z)); }
  if (k.desen === 'arazi' && !md.tavan) {
    [-0.48, 0.48].forEach((z) => koy(g, sil(0.03, 0.03, 1.1, 8), MAT.siyah, -0.24, 1.56, z, 0, 0, Math.PI / 2)); [-0.6, -0.24, 0.12].forEach((x) => koy(g, sil(0.025, 0.025, 1.0, 8), MAT.siyah, x, 1.57, 0, Math.PI / 2));
    koy(g, yk(0.5, 0.24, 0.6, 0.05), koyu, -0.42, 1.7, 0); koy(g, new THREE.TorusGeometry(0.26, 0.1, 10, 22), MAT.lastik, -1.92, 0.62, 0, 0, Math.PI / 2); koy(g, sil(0.05, 0.05, 1.5, 10), MAT.krom, 1.93, 0.42, 0, Math.PI / 2);
  }
  if (k.desen === 'nokta' && !md.tavan) { [-0.16, 0.16].forEach((z) => koy(g, new THREE.SphereGeometry(0.15, 14, 10).scale(0.5, 0.8, 1.1), koyu, 0.02, 1.56, z * 1.3)); koy(g, new THREE.SphereGeometry(0.08, 12, 8), koyu, 0.02, 1.55, 0); }
  /* ön, arka, ayna */
  [-0.52, 0.52].forEach((z) => { koy(g, yk(0.16, 0.16, 0.34, 0.06), MAT.far, 1.74, 0.42, z, 0, 0, 0.15); koy(g, yk(0.08, 0.14, 0.34, 0.03), MAT.stop, -1.8, 0.6, z); koy(g, sil(0.055, 0.055, 0.16, 12), MAT.krom, -1.84, 0.04, z * 0.6, 0, 0, Math.PI / 2); });
  koy(g, yk(0.08, 0.16, 0.7, 0.03), MAT.siyah, 1.83, 0.2, 0);
  [-1, 1].forEach((q) => { koy(g, yk(0.14, 0.13, 0.2, 0.05), boya, 0.68, 0.98, q * 0.78); koy(g, yk(0.16, 0.035, 0.03, 0.01), MAT.krom, -0.26, 0.76, q * 0.82); });
  if (P.yay) modYay(dis, md.yay, wb, 0.42, 1);
  if (kal) { [-0.36, 0.36].forEach((z) => koy(dis, yk(2.6, 0.1, 0.1, 0.03), MAT.sasi, 0, kal - 0.1, z)); }
  if (md.motor === 'guc') {                                                                     /* kaputtan çıkan motor, yanda egzozlar */
    koy(g, yk(0.56, 0.2, 0.56, 0.05), MAT.sasi, 1.16, 0.86, 0); koy(g, yk(0.44, 0.16, 0.46, 0.05), MAT.parca, 1.12, 1.02, 0); [-0.13, 0.13].forEach((z) => koy(g, sil(0.09, 0.07, 0.14, 14), MAT.parca, 1.16, 1.15, z));
    [-1, 1].forEach((q) => { koy(g, sil(0.055, 0.055, 1.3, 12), MAT.parca, -0.1, 0.1, q * 0.86, 0, 0, Math.PI / 2); koy(g, sil(0.055, 0.055, 0.3, 12), MAT.parca, -0.82, 0.2, q * 0.86, 0, 0, 0.8); });
  }
  if (md.on === 'koruma') {                                                                     /* önde koruma demiri, üstte takla demiri */
    [-1, 1].forEach((q) => { koy(g, sil(0.05, 0.05, 0.8, 10), MAT.parca, -1.0, 1.2, q * 0.52, 0, 0, 0.3); koy(g, sil(0.045, 0.045, 0.75, 10), MAT.parca, -1.38, 1.18, q * 0.52, 0, 0, -0.75); }); koy(g, sil(0.05, 0.05, 1.08, 10), MAT.parca, -1.12, 1.57, 0, Math.PI / 2);
  }
  susYok = false;
  modEkle(g, k, { alcak: true, gen: 1.58, on: [1.86, 0], kaput: [1.16, 0.77], yan: [-0.1, 0.1, 0.88], dik: [-1.2, 0.86, 0.48], arkaAlt: [-1.86, 0.16], tavan: [-0.24, 1.47], arka: [-1.52, 0.88], sus: [22, 26, 11, 3], susZ: 0.81 }, koyu);
  const govde = sadelestir(dis); kok.add(govde);
  if (P.teker || P.yay) { const d = new THREE.Group(); [-wb, wb].forEach((x) => { koy(d, sil(0.065, 0.065, 1.7, 12), MAT.sasi, x, 0, 0, Math.PI / 2); koy(d, new THREE.SphereGeometry(0.15, 14, 10), MAT.sasi, x, 0, 0); }); kok.add(sadelestir(d)); }
  const teker = P.teker ? tekerYap(R, 0.56, k.jant, true, md.teker) : tekerYap(R, 0.36, k.jant, false), tekerler = [];
  [-wb, wb].forEach((x) => [-1, 1].forEach((q) => { const t = teker.clone(); t.position.set(x, 0, q * (P.teker ? 1.0 : 0.68)); kok.add(t); tekerler.push(t); }));
  return { kok, govde, tekerler, R, alcak: true, kal, alev: alevYap(kok, -1.9, 0.06 + kal, 0.31) };
}
const depo = {};
/* çok sayıda modifiye denenince bellek dolmasın: en son 6 modifiyeli araç kalır, öbürleri silinir */
const ORTAK = () => new Set([...Object.values(MAT), ...Object.values(jantlar), ...Object.values(mat_), ALEV_D, ALEV_I]);
function depoBuda(koru) { const l = Object.keys(depo).filter((n) => n.includes('|')); if (l.length <= 6) return; const o = ORTAK(); l.slice(0, l.length - 6).forEach((n) => { const a = depo[n]; if (koru.includes(a) || a.kok.parent) return; a.kok.traverse((m) => { if (!m.isMesh) return; m.geometry.dispose(); if (!o.has(m.material)) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); delete depo[n]; }); }
function aracAl(k) { const n = k.gor || k.id; return depo[n] || (depo[n] = k.tur === 'araba' ? arabaYap(k) : k.tur === 'tank' ? tankYap(k) : canavarYap(k)); }

/* ---------- hurda araba: yola yan park etmiş, ezilince basılır (morph) ---------- */
const HURDA_RENK = ['#8FA3B8', '#C08A66', '#7FAE92', '#CDB367', '#A08FC0', '#C48C8C'];
function hurdaGeo(renk, i) {
  const c = new THREE.Color(renk), koyu = c.clone().multiplyScalar(0.72);
  const g = renkli([
    [kutuG(1.5, 0.36, 3.0, 0, 0.37, 0, 5, 2, 8), c], [kutuG(1.54, 0.1, 3.06, 0, 0.2, 0, 4, 1, 6), koyu],
    [new THREE.CylinderGeometry(0.72, 1.0, 0.36, 4, 2).rotateY(Math.PI / 4).scale(1.02, 1, 1.28).translate(0, 0.72, -0.2), '#BFD6E2'],
    [kutuG(1.06, 0.06, 1.34, 0, 0.92, -0.2, 4, 1, 4), c],
    ...[-1, 1].flatMap((s) => [
      [kutuG(0.06, 0.4, 0.08, s * 0.6, 0.73, -0.2), c],
      [kutuG(0.3, 0.14, 0.06, s * 0.52, 0.42, 1.52), '#F5EFD6'], [kutuG(0.26, 0.12, 0.06, s * 0.54, 0.42, -1.52), '#B8605A'],
      ...[-0.95, 0.95].map((z) => [new THREE.CylinderGeometry(0.21, 0.21, 0.2, 14).rotateZ(Math.PI / 2).translate(s * 0.68, 0.21, z), '#3A3A3D']),
    ]),
    [kutuG(0.6, 0.12, 0.06, 0, 0.4, 1.52), '#4A4D52'], [kutuG(1.5, 0.1, 0.12, 0, 0.24, 1.54), '#B9BEC4'], [kutuG(0.36, 0.1, 0.03, 0, 0.26, 1.61), '#F4F4EE'],
  ]);
  const p = g.attributes.position, m = new Float32Array(p.count * 3), v = V();
  const gur = (x, y, z) => Math.sin(x * 7.1 + z * 4.3 + i) * 0.5 + Math.sin(z * 8.7 - x * 3.1 + y * 5 + i * 2) * 0.5;
  for (let j = 0; j < p.count; j++) { v.fromBufferAttribute(p, j); const n = gur(v.x, v.y, v.z); m[j * 3] = v.x * 0.05 + n * 0.03; m[j * 3 + 1] = -v.y * 0.7 + (v.y > 0.3 ? n * 0.045 : 0); m[j * 3 + 2] = v.z * 0.05 + n * 0.05; }
  g.morphAttributes.position = [new THREE.BufferAttribute(m, 3)]; g.morphTargetsRelative = true;
  g.boundingSphere = new THREE.Sphere(V(0, 0.4, 0), 2.1);
  return g;
}

/* ---------- bölüm temaları: hepsi yumuşak, parlaması kısık renkler ---------- */
const TEMA = [
  { gok: ['#8fc6ea', '#c6e4f4', '#e4f1f3'], sis: 0xC2D9E0, yer: ['#86b862', '#6fa350', '#a4c873'], yol: ['#c39a6b', '#a57d52'], dag: ['#9CC3A0', '#A9CBB0', '#8FB99A'], cicek: ['#F6D35E', '#F3F1EA', '#E9A0B4', '#B7A2DA'], toz: 0xC9AE86, bitki: 'cayir' },
  { gok: ['#a9cfe0', '#e8dcc0', '#f0e2c6'], sis: 0xDFD0B4, yer: ['#d3ae77', '#c9a26b', '#d9b782'], yol: ['#c49869', '#b1865a'], dag: ['#D9B48A', '#CFA57C', '#E0C09A'], cicek: ['#E9A05E', '#D98484', '#F3E3B0', '#C9B36A'], toz: 0xD9BC8C, bitki: 'col' },
  { gok: ['#9dbdd6', '#c9dce8', '#dbe6ec'], sis: 0xC4D2DC, yer: ['#bccad5', '#b1c1ce', '#c4d1db'], yol: ['#b7aca0', '#a89d92'], dag: ['#B4C8D8', '#C3D3DF', '#A6BCCE'], cicek: ['#C3D3DF', '#B9CBDA', '#CBD8E2', '#D3DEE6'], toz: 0xCBD6DE, bitki: 'kar' },
  { gok: ['#86c3df', '#c0e2ee', '#e3f0f0'], sis: 0xBFD6DA, yer: ['#cdb988', '#c4ae7d', '#b7ba7f'], yol: ['#c7a67a', '#b89467'], dag: ['#A3C6B4', '#B4D0BE', '#93BAA8'], cicek: ['#F3F1EA', '#E9A0B4', '#F6D35E', '#E9A05E'], toz: 0xDCC79A, bitki: 'sahil' },
  { gok: ['#a3b9c9', '#cbd6dc', '#dde1e0'], sis: 0xC4CBCE, yer: ['#a79d8c', '#9b9182', '#a0a383'], yol: ['#9a8c7c', '#897b6d'], dag: ['#A8A297', '#B7B1A5', '#99948B'], cicek: ['#F6D35E', '#C9B36A', '#E3DCCB', '#B7A2DA'], toz: 0xB9AE9E, kaya: '#9C9283', bitki: 'ocak' },
  /* 25.12: yeni sahneler. yaprak: ağaç renkleri, hava: süzülen yaprak/kar/konfeti renkleri */
  { gok: ['#9fc0d2', '#dcdcc6', '#ecdfc4'], sis: 0xD6CFB8, yer: ['#b3a463', '#a39459', '#bfae70'], yol: ['#b08a60', '#98764f'], dag: ['#C2A57E', '#B79A78', '#CDB48D'], cicek: ['#D9A05E', '#E3C98A', '#C98F6A', '#D9B25E'], toz: 0xC9AE86, bitki: 'cayir', yaprak: ['#C98A4B', '#BC7A44', '#D09A55', '#D6A85E', '#B98348'], hava: ['#C98A4B', '#D6A85E', '#B9764A'] },
  { gok: ['#8c9cc4', '#dcb9ad', '#eecfae'], sis: 0xD2B9AC, yer: ['#8c9a69', '#7f8d60', '#98a573'], yol: ['#a98464', '#957253'], dag: ['#A392AE', '#B09DB4', '#94859F'], cicek: ['#E3B58A', '#D9A0A8', '#E9D3A6', '#B7A2DA'], toz: 0xC9A98E, bitki: 'cayir', yaprak: ['#84945F', '#7A8A58', '#8D9C67', '#95A36D', '#81905C'] },
  { gok: ['#b9c8ea', '#ecd6e4', '#f6e6e4'], sis: 0xE3D3DE, yer: ['#cdb1c6', '#c2a5bc', '#d6bccd'], yol: ['#c49c86', '#b38b76'], dag: ['#D9B3C8', '#C9B0D9', '#E3C3CB'], cicek: ['#F0D28A', '#F0A9BC', '#A9CFE3', '#BBDDB2'], toz: 0xE3C9C0, bitki: 'seker' },
  { gok: ['#5f6f94', '#8894b0', '#a9b0c0'], sis: 0x9AA2B4, yer: ['#a3a5ab', '#96989f', '#adafb4'], yol: ['#8f9199', '#82848c'], dag: ['#8C90A0', '#9A9EAC', '#7F8495'], cicek: ['#A9B4C9', '#B7BAC4', '#C6C8CF', '#9FA8BC'], toz: 0xB4B6BD, kaya: '#9A9CA4', bitki: 'ocak', ay: true },
  { gok: ['#86bfe0', '#c9e2ee', '#f0e6da'], sis: 0xCBDADC, yer: ['#8fb873', '#82aa67', '#9cc37f'], yol: ['#c2a07c', '#b08e6b'], dag: ['#A9C0D0', '#B9CCD9', '#9BB3C5'], cicek: ['#E9A05E', '#D98CA4', '#7FB2D6', '#E9CF72'], toz: 0xCDB595, bitki: 'cayir', yaprak: ['#7DB07A', '#74A671', '#88BB82', '#91C28A', '#79AC76'], hava: ['#D9A05E', '#C98CA4', '#7FA9C6', '#A6BE7A'] },
];
TEMA[2].hava = ['#DDE6ED', '#D3DEE6', '#E3EAEF'];

export function sahneKur(kanvas, CK) {
  const cizer = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'high-performance' });
  cizer.shadowMap.enabled = true; cizer.shadowMap.type = THREE.PCFShadowMap;
  cizer.toneMapping = THREE.ACESFilmicToneMapping; cizer.toneMappingExposure = 0.6;
  const sahne = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(34, 1, 2, 190);
  const pm = new THREE.PMREMGenerator(cizer); const cevre = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  sahne.environment = cevre; sahne.environmentIntensity = 0.38;
  sahne.add(new THREE.HemisphereLight(0xEAF4FF, 0x9A8D72, 1.65));
  const gunes = new THREE.DirectionalLight(0xFFF0D6, 1.4); gunes.castShadow = true; gunes.shadow.mapSize.set(1024, 1024);
  Object.assign(gunes.shadow.camera, { left: -13, right: 13, top: 11, bottom: -11, near: 1, far: 60 }); gunes.shadow.bias = -0.0006; gunes.shadow.normalBias = 0.04;
  sahne.add(gunes, gunes.target);

  let W = 1, H = 1, OLCEK = 1, dunya = null, arac = null, bolum = null, kx = 0, ky = 0, egim = 0, vEski = 0;
  /* ---------- kalite: yavaş cihazda çözünürlük, en sonda gölge iner ---------- */
  const KAL = [1.5, 1.2, 1, 0.8, 0.8]; let kal = 0, say = 0, top = 0;
  function kaliteUygula() { cizer.setPixelRatio(Math.min(window.devicePixelRatio || 1, KAL[kal])); cizer.setSize(W, H, false); gunes.castShadow = kal < 4; }
  function olc(dt) { say++; top += dt; if (say < 90) return; const ort = top / say; say = 0; top = 0; if (ort > 0.025 && kal < KAL.length - 1) { kal++; kaliteUygula(); } }
  function boyut(w, h) { W = w; H = h; OLCEK = Math.max(0.42, Math.min(H / 720, W / 620)); kamera.aspect = W / H; kamera.updateProjectionMatrix(); kaliteUygula(); }

  /* ---------- zemin yüksekliği ---------- */
  let yumusak = null, YX0 = 0; const YAD = 60;
  const yol = (x) => CK.zemin(bolum, x / U) * U;
  function genis(x) { const f = Math.max(0, Math.min(yumusak.length - 1.001, (x / U - YX0) / YAD)), i = Math.floor(f); return yumusak[i] + (yumusak[i + 1] - yumusak[i]) * (f - i); }
  /* rampanın yanında toprak yükselmez, boyalı yan duvar görünür */
  let rampalar = [];
  function taban(x, p) { for (const r of rampalar) if (x > r[0] && x < r[2]) return Math.min(p, r[1] + (r[3] - r[1]) * (x - r[0]) / (r[2] - r[0])); return p; }
  function yuk(x, z) {
    const p = yol(x), a = Math.abs(z); if (a <= 2.45) return p;
    if (z > 0) return taban(x, p) - (z - 2.5) * 0.36 - Math.max(0, z - 9) * 1.2;
    const t = yum(2.5, 13, a), n = Math.sin(x * 0.21 + z * 0.13) * 0.9 + Math.sin(x * 0.083 - z * 0.21 + 2) * 1.3;
    const q = taban(x, p), y = q + (genis(x) - q) * t + n * yum(8, 30, a) + Math.max(0, a - 26) * 0.07;
    return deniz === null ? y : y + (Math.min(y, deniz - 1.5) - y) * yum(15, 30, a);
  }

  let deniz = null, tank = false, hedefT = [];
  function bolumKur(b, kam, s) {
    bolum = b;
    if (!dunya || dunya.userData.no !== b.no) {
      if (dunya) { sahne.remove(dunya); dunya.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); }
      yumusak = []; YX0 = -2200; for (let x = YX0; x < b.bitis + 4200; x += YAD) { let t = 0; for (let i = -12; i <= 12; i++) t += CK.zemin(b, x + i * 75); yumusak.push(t / 25 * U); }
      rampalar = []; for (let i = 1; i < b.pts.length - 2; i++) { const a = b.pts[i - 1], c = b.pts[i], d = b.pts[i + 1], e = b.pts[i + 2]; if (Math.abs(d[0] - c[0] - 30) < 0.5 && Math.abs(d[1] - c[1] + 10) < 0.5) rampalar.push([a[0] * U, a[1] * U, e[0] * U, e[1] * U]); }
      deniz = TEMA[b.tema].bitki === 'sahil' ? Math.min(...yumusak) - 0.6 : null;
      dunya = dunyaKur(b); dunya.userData.no = b.no; sahne.add(dunya);
    }
    /* ezilen arabalar ve altınlar yeni bölüm nesnesine bağlanır */
    b.arabalar.forEach((c, i) => { dunya.userData.hurda[i].userData.c = c; dunya.userData.hurda[i].morphTargetInfluences[0] = 0; });
    b.altinlar.forEach((a) => { a.t3 = 0; }); dunya.userData.altinSay = -1;
    tozlar.forEach((t) => { t.visible = false; });
    dunya.userData.kopru.visible = !CK.ezebilir(kam); dunya.userData.hizli.visible = kam.tur === 'araba'; tank = kam.tur === 'tank'; dunya.userData.varil.visible = dunya.userData.tahta.visible = tank; hedefT = b.hedefler.map(() => 0); hedefCiz(0, true); kutT = b.engeller.map(() => 0); engelCiz(0, true); havaKur(); if (dunya.userData.dev) dunya.userData.dev.p.forEach((o) => { o.userData.t = 0; }); mermiler.forEach((m) => { m.visible = false; });
    if (arac) sahne.remove(arac.kok); arac = aracAl(kam); sahne.add(arac.kok);
    kx = s.x; ky = s.y; egim = 0; vEski = 0; kalk = alevK = uzK = 0; say = top = 0;
  }

  /* ---------- dünya ---------- */
  function dunyaKur(b) {
    const D = new THREE.Group(), R = rnd(77 + b.no), TM = TEMA[b.tema], XA = -34, XB = b.bitis * U + 52;
    const gok = document.createElement('canvas'); gok.width = 4; gok.height = 256; const gg = gok.getContext('2d'), gr = gg.createLinearGradient(0, 0, 0, 256);
    TM.gok.forEach((k, i) => gr.addColorStop([0, 0.55, 1][i], k)); gg.fillStyle = gr; gg.fillRect(0, 0, 4, 256);
    const gt = new THREE.CanvasTexture(gok); gt.colorSpace = THREE.SRGBColorSpace; if (sahne.background) sahne.background.dispose(); sahne.background = gt; sahne.fog = new THREE.Fog(TM.sis, 20, 125); tozlar.forEach((t) => t.material.color.set(TM.toz));

    /* arazi: yol boyunca şeritler, köşe renkli */
    const zs = [16, 9, 6.5, 4.6, 3.4, 2.7, 2.5, 2.4, 1.35, 1.1, 0.6, 0, -0.6, -1.1, -1.35, -2.4, -2.5, -2.7, -3.6, -5.2, -7.5, -11, -16, -24, -36, -56, -90];
    const xs = []; for (let x = XA; x <= XB; x += 0.28) xs.push(x); b.pts.forEach((p) => { const x = p[0] * U; if (x > XA && x < XB) xs.push(x); }); xs.sort((p, q) => p - q);
    const x2 = xs.filter((x, i) => !i || x - xs[i - 1] > 0.02);
    const [cim, cim2, cim3, top1, top2] = [...TM.yer, ...TM.yol].map((k) => new THREE.Color(k)), c = new THREE.Color();
    const nz = zs.length, PAR = 160;
    const zMat = new THREE.MeshLambertMaterial({ vertexColors: true, map: doku(256, 256, (g, w, h) => { const im = g.createImageData(w, h), Q = rnd(5); for (let i = 0; i < w * h; i++) { const v = 222 + Q() * 33; im.data.set([v, v, v, 255], i * 4); } g.putImageData(im, 0, 0); g.globalAlpha = 0.1; for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? '#fff' : '#777'; g.beginPath(); g.ellipse(Q() * w, Q() * h, 2 + Q() * 7, 1 + Q() * 4, Q() * 3, 0, 7); g.fill(); } }) });
    zMat.map.wrapS = zMat.map.wrapT = THREE.RepeatWrapping;
    for (let bas = 0; bas < x2.length - 1; bas += PAR) {
      const son = Math.min(x2.length - 1, bas + PAR), n = son - bas + 1, pos = [], nor = [], uv = [], renk = [], ind = [];
      for (let i = 0; i < n; i++) for (let j = 0; j < nz; j++) {
        const x = x2[bas + i], z = zs[j], y = yuk(x, z); pos.push(x, y, z); uv.push(x / 3, z / 3);
        const e = 0.3, nx = -(yuk(x + e, z) - yuk(x - e, z)) / (2 * e), nzz = -(yuk(x, z + e) - yuk(x, z - e)) / (2 * e), l = Math.hypot(nx, 1, nzz); nor.push(nx / l, 1 / l, nzz / l);
        const a = Math.abs(z), d = Math.sin(x * 0.5 + z * 0.9) * 0.5 + Math.sin(x * 0.17 - z * 0.33) * 0.5;
        if (a < 2.45) c.copy(top1).lerp(top2, a > 0.5 && a < 1.3 ? 0.75 : 0.15 + 0.2 * Math.abs(d)); else c.copy(cim).lerp(d > 0 ? cim3 : cim2, Math.abs(d) * 0.55);
        renk.push(c.r, c.g, c.b);
        if (i < n - 1 && j < nz - 1) { const k = i * nz + j; ind.push(k, k + nz, k + 1, k + 1, k + nz, k + nz + 1); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(renk, 3)); g.setIndex(ind);
      const m = new THREE.Mesh(g, zMat); m.receiveShadow = true; D.add(m);
    }

    const RM = new THREE.MeshLambertMaterial({ vertexColors: true });
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler();
    /* çoklu çizim, yol boyunca parçalara bölünür: görünmeyen parça çizilmez */
    function coklu(geo, mat, liste, golge) {
      const kova = {}; liste.forEach((o) => { const k = Math.floor(o[0] / 34); (kova[k] = kova[k] || []).push(o); });
      Object.values(kova).forEach((l) => {
        const im = new THREE.InstancedMesh(geo, mat, l.length);
        l.forEach(([x, y, z, o = 1, ry = 0, rz = 0, renk, sx = 1], i) => { eu.set(0, ry, rz); q.setFromEuler(eu); m4.compose(V(x, y, z), q, V(o * sx, o, o)); im.setMatrixAt(i, m4); if (renk) im.setColorAt(i, c.set(renk)); });
        im.castShadow = !!golge; im.receiveShadow = !!golge; im.computeBoundingSphere(); D.add(im);
      });
    }

    if (deniz !== null) { const su = new THREE.Mesh(new THREE.PlaneGeometry(XB - XA + 240, 130).rotateX(-Math.PI / 2).translate((XA + XB) / 2, deniz, -82), new THREE.MeshLambertMaterial({ color: 0x93B5B9 })); D.add(su); }
    /* rampalar: yanları boyalı tahta rampa (yolun rampa olan parçaları) */
    const tahta = [], yanlar = [], kenar = [];
    for (let i = 1; i < b.pts.length - 1; i++) {
      const p = b.pts[i - 1], r = b.pts[i], s = b.pts[i + 1], son = b.pts[i + 2];
      if (Math.abs(s[0] - r[0] - 30) > 0.5 || Math.abs(s[1] - r[1] + 10) > 0.5) continue;
      const x0 = p[0] * U, y0 = p[1] * U, x1 = r[0] * U, y1 = r[1] * U, xs2 = s[0] * U, ys = s[1] * U, L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), n = Math.round(L / 0.34);
      for (let k = 0; k < n; k++) { const f = (k + 0.5) / n; const g = new THREE.BoxGeometry(L / n * 0.93, 0.06, 4.98); g.rotateZ(a); g.translate(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f - 0.012, 0); tahta.push([g, k % 2 ? '#c89a62' : '#bf9058']); }
      const sek = profil([[x0, y0 - 0.02], [x1, y1 - 0.05], [xs2, ys - 0.04], [son[0] * U, son[1] * U - 0.03], [son[0] * U, son[1] * U - 0.5], [x0, y0 - 0.5]]);
      [-1, 1].forEach((z) => { yanlar.push([new THREE.ExtrudeGeometry(sek, { depth: 0.12, bevelEnabled: false }).translate(0, 0, z * 2.54 - 0.06), '#5b93bd']);
        const g = new THREE.BoxGeometry(L, 0.16, 0.16); g.rotateZ(a); g.translate((x0 + x1) / 2, (y0 + y1) / 2 + 0.03, z * 2.54); kenar.push([g, '#f3e7cc']); });
    }
    if (tahta.length) { const m = new THREE.Mesh(renkli([...tahta, ...yanlar, ...kenar]), RM); m.receiveShadow = true; m.castShadow = true; D.add(m); }

    /* çit */
    const direk = [], ray = [], AR = 4;
    for (let x = XA + 2; x < XB - 2; x += AR) {
      const y = yuk(x, -3.1), y2 = yuk(x + AR, -3.1), L = Math.hypot(AR, y2 - y), a = Math.atan2(y2 - y, AR);
      direk.push([x, y + 0.32, -3.1]); [0.28, 0.55].forEach((h) => ray.push([x + AR / 2, (y + y2) / 2 + h, -3.1, 1, 0, a, null, L]));
    }
    const cm = new THREE.MeshLambertMaterial({ color: 0xB98F62 });
    coklu(new THREE.BoxGeometry(0.16, 0.95, 0.16), cm, direk); coklu(new THREE.BoxGeometry(1, 0.1, 0.07), cm, ray);

    /* ağaçlar, çalılar, çiçekler, taşlar */
    const cam = renkli([[sil(0.16, 0.24, 1.0, 7).translate(0, 0.5, 0), '#80603F'], ...[0, 1, 2].map((i) => [new THREE.ConeGeometry(1.25 - i * 0.32, 1.5, 9).translate(0, 1.6 + i * 0.85, 0), TM.yaprak ? TM.yaprak[3 + i % 2] || TM.yaprak[0] : i % 2 ? '#5E9A5A' : '#549050'])]);
    const yuvG = (r, x, y, z, k) => [new THREE.IcosahedronGeometry(r, 1).translate(x, y, z), k];
    const agac = renkli([[sil(0.17, 0.26, 1.7, 7).translate(0, 0.85, 0), '#8A6846'], ...[[1.15, 0, 2.4, 0], [0.8, 0.8, 2.05, 0.25], [0.82, -0.75, 2.15, 0.2], [0.7, 0.1, 3.1, -0.1]].map((o, i) => yuvG(...o, (TM.yaprak || ['#78B457', '#6CA84E', '#83BD61', '#8AC468'])[i]))]);
    const cali = renkli([yuvG(0.42, 0, 0.25, 0, '#74AE55'), yuvG(0.32, 0.4, 0.18, 0.1, '#69A34C'), yuvG(0.3, -0.36, 0.17, 0.06, '#80B860')]);
    const cicek = renkli([[sil(0.015, 0.02, 0.26, 4).translate(0, 0.13, 0), '#5E9A48'], [new THREE.IcosahedronGeometry(0.085, 0).scale(1, 0.6, 1).translate(0, 0.28, 0), '#ffffff']]);
    const bosMu = (x) => Math.abs(x - 3) > 9 && Math.abs(x - (b.bitis * U)) > 10;
    const L1 = [], L2 = [], L3 = [], L4 = [], L5 = [];
    for (let x = XA; x < XB; x += 1.15) {
      const uzak = R() < 0.6, z = uzak ? -13 - R() * 34 : -6.2 - R() * 7, X = x + R();
      if (!uzak && (R() < 0.45 || !bosMu(X))) continue;
      (R() < 0.42 ? L1 : L2).push([X, yuk(X, z) - 0.08, z, 0.8 + R() * 0.75, R() * 6]);
    }
    for (let x = XA; x < XB; x += 1.3) { const z = R() < 0.7 ? -3.9 - R() * 4 : 5.2 + R() * 3; if (bosMu(x) || z > 0) L3.push([x, yuk(x, z) - 0.05, z, 0.7 + R() * 0.7, R() * 6]); }
    const cr = TM.cicek;
    for (let x = XA; x < XB; x += 0.4) { const z = R() < 0.5 ? -3.5 - R() * 3 : 3 + R() * 4; L4.push([x, yuk(x, z) - 0.02, z, 0.8 + R() * 0.6, 0, 0, cr[Math.floor(R() * 4)]]); }
    for (let x = XA; x < XB; x += 1.7) { const z = R() < 0.5 ? -2.75 : 2.75 + R(); L5.push([x + R(), yuk(x, z), z, 0.12 + R() * 0.2, R() * 6, R(), null, 1.3]); }
    /* Işık payı: kayan manzara gözü yormasın diye bitki ve kayaların parlaklığı arkalarındaki yere yaklaştırılır, gölgeleri çizilmez */
    const yerP = parlak(cim), yakla = (g) => { const a = g.attributes.color; for (let i = 0; i < a.count; i++) { c.fromBufferAttribute(a, i); const p = parlak(c), k = Math.min(3, (p + (yerP - p) * 0.85) / Math.max(0.02, p)); c.multiplyScalar(k); const m = Math.max(c.r, c.g, c.b); if (m > 1) c.multiplyScalar(1 / m); a.setXYZ(i, c.r, c.g, c.b); } return g; };
    const bitki = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x20241c });
    const Y = TM.bitki, kaya = () => renkli([[new THREE.DodecahedronGeometry(1.1, 0).scale(1.2, 0.8, 1).translate(0, 0.5, 0), TM.kaya || TM.dag[0]], [new THREE.DodecahedronGeometry(0.7, 0).translate(1.1, 0.3, 0.4), TM.kaya || TM.dag[2]]]);
    const kaktus = () => renkli([[new THREE.CapsuleGeometry(0.3, 2.2, 4, 9).translate(0, 1.3, 0), '#7FA873'], ...[-1, 1].flatMap((s) => [[new THREE.CapsuleGeometry(0.17, 0.5, 3, 8).rotateZ(Math.PI / 2).translate(s * 0.5, 1.2 + s * 0.25, 0), '#76A06B'], [new THREE.CapsuleGeometry(0.17, 0.7, 3, 8).translate(s * 0.82, 1.65 + s * 0.25, 0), '#7FA873']])]);
    const karliCam = () => renkli([[sil(0.16, 0.24, 1.0, 7).translate(0, 0.5, 0), '#7A6350'], ...[0, 1, 2].flatMap((i) => [[new THREE.ConeGeometry(1.25 - i * 0.32, 1.5, 9).translate(0, 1.6 + i * 0.85, 0), '#6F9A88'], [new THREE.ConeGeometry(0.85 - i * 0.22, 1.02, 9).translate(0, 1.87 + i * 0.85, 0), '#DCE6EC']])]);
    const palmiye = () => renkli([...[0, 1, 2, 3].map((i) => [sil(0.13, 0.17, 0.95, 7).rotateZ(-0.08 * i).translate(0.03 * i * i, 0.45 + i * 0.88, 0), i % 2 ? '#A98660' : '#9A7853']), ...[0, 1, 2, 3, 4, 5, 6].map((i) => [new THREE.ConeGeometry(0.3, 1.9, 4).scale(1, 1, 0.3).translate(0, 0.95, 0).rotateZ(-1.85).rotateY(i * 0.9).translate(0.3, 3.75, 0), i % 2 ? '#6FA85C' : '#7DB56A'])]);
    const seker = (a, b2) => renkli([[sil(0.09, 0.09, 1.9, 8).translate(0, 0.95, 0), '#EBDDD8'], [sil(0.85, 0.85, 0.28, 24).rotateX(Math.PI / 2).translate(0, 2.5, 0), a], [new THREE.TorusGeometry(0.5, 0.1, 8, 24).translate(0, 2.5, 0.14), b2], [sil(0.2, 0.2, 0.06, 14).rotateX(Math.PI / 2).translate(0, 2.5, 0.15), b2]]);
    const g1 = Y === 'seker' ? seker('#D995AE', '#EBC6D0') : Y === 'col' ? kaktus() : Y === 'kar' ? karliCam() : Y === 'sahil' ? palmiye() : Y === 'ocak' ? kaya() : cam, g2 = Y === 'seker' ? seker('#94B9D0', '#C6DAE5') : Y === 'col' || Y === 'ocak' ? kaya() : Y === 'kar' ? karliCam() : Y === 'sahil' ? palmiye() : agac;
    const az = Y === 'cayir' ? (l) => l : (l) => l.filter((o, i) => i % 5 < 3), kuru = (l) => deniz === null ? l : l.filter((o) => o[2] > -16);
    yakla(g1); if (g2 !== g1) yakla(g2); yakla(cali); coklu(g1, bitki, kuru(az(L1))); coklu(g2, bitki, kuru(az(L2))); if (Y !== 'kar') { coklu(cali, bitki, Y === 'cayir' ? L3 : L3.filter((o, i) => i % 3 === 0)); coklu(cicek, RM, Y === 'cayir' ? L4 : L4.filter((o, i) => i % 3 === 0)); } coklu(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0xA9A59B, flatShading: true }), L5);

    /* uzak dağlar ve bulutlar */
    const dag = [], dr = TM.dag;
    for (let x = XA - 60; x < XB + 60; x += 13) { const h = 9 + R() * 12, z = -88 - R() * 30; dag.push([new THREE.IcosahedronGeometry(1, 2).scale(14 + R() * 12, h, 10).translate(x + R() * 8, genis(x) - 1.5, z), dr[Math.floor(R() * 3)]]); }
    D.add(new THREE.Mesh(renkli(dag), RM));
    const bl = [];
    for (let x = XA - 40; x < XB + 60; x += 24) { const y = genis(Math.max(XA, Math.min(XB, x))) + 15 + R() * 10, z = -105 - R() * 20, o = 1.5 + R() * 1.3; [[0, 0, 3], [3, -0.4, 2.3], [-3, -0.5, 2.2], [1.2, 1.3, 2.2], [5.2, -0.9, 1.5]].forEach(([a, h, r]) => bl.push([new THREE.IcosahedronGeometry(r * o, 2).scale(1.15, 0.72, 0.8).translate(x + a * o, y + h * o, z), '#ffffff'])); }
    if (!TM.ay) D.add(new THREE.Mesh(renkli(bl), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x9DB4C2, emissiveIntensity: 0.55, fog: false })));

    /* tribünler: başta ve bitişte, seyirciler durağan */
    const seyG = renkli([[new THREE.CapsuleGeometry(0.2, 0.26, 3, 8).translate(0, 0.3, 0), '#ffffff']]), basG = new THREE.SphereGeometry(0.17, 10, 8);
    const sr = ['#E8913A', '#4A8FD1', '#5BB25E', '#8D6CC9', '#F0B23C', '#D98484', '#EDE6D6'], ten = ['#F0CDA8', '#DDB08A', '#B98560', '#8E6244'], sl = [], bsl = [], ts = [];
    [[3.2, 'CANAVAR KAMYON', '#2d4a6b'], [b.bitis * U - 0.6, 'BİTİŞ', '#3a7a44']].forEach(([tx, yazi, zr]) => {
      const y = yuk(tx, -6.2) - 0.1, gen = 11;
      for (let k = 0; k < 4; k++) {
        ts.push([kutuG(gen, 0.55 + k * 0.62, 1.0, tx, y + (0.55 + k * 0.62) / 2 - 0.4, -5.2 - k), k % 2 ? '#C9B591' : '#D6C4A2']);
        for (let a = -gen / 2 + 0.5; a < gen / 2 - 0.3; a += 0.68) { if (R() < 0.1) continue; const x = tx + a + (k % 2) * 0.25, h = y + 0.15 + k * 0.62; sl.push([x, h, -5.2 - k, 1, 0, 0, sr[Math.floor(R() * 7)]]); bsl.push([x, h + 0.76, -5.2 - k, 1, 0, 0, ten[Math.floor(R() * 4)]]); }
      }
      [-1, 1].forEach((s) => ts.push([kutuG(0.22, 6.2, 0.22, tx + s * 5.2, y + 2.7, -8.9), '#8A8F96']));
      const pano = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 1.7), new THREE.MeshLambertMaterial({ map: doku(1024, 180, (g, w, h) => { g.fillStyle = zr; g.fillRect(0, 0, w, h); g.strokeStyle = '#f6e7c4'; g.lineWidth = 10; g.strokeRect(9, 9, w - 18, h - 18); g.fillStyle = '#fff4d6'; g.font = '900 104px system-ui,-apple-system,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(yazi, w / 2, h / 2 + 6); }) }));
      pano.position.set(tx, y + 4.9, -8.76); D.add(pano); ts.push([kutuG(9.9, 2.0, 0.16, tx, y + 4.9, -8.88), '#E8DCC0']);
    });
    const tabela = {}; b.isaret.forEach((m) => {
      const yazi = m.tur === 'nitro' ? 'NİTRO' : m.tur === 'super' ? 'NİTRO + ZIPLA' : null; if (!yazi) return;
      const x = (m.x - (m.tur === 'nitro' ? 620 : 330)) * U, y = yuk(x, -3.9);
      tabela[yazi] = tabela[yazi] || new THREE.MeshLambertMaterial({ map: doku(512, 160, (g, w, h) => { g.fillStyle = '#3f6f9c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f3e7cc'; g.lineWidth = 10; g.strokeRect(9, 9, w - 18, h - 18); g.fillStyle = '#fff4d6'; g.font = '900 ' + (yazi.length > 6 ? 58 : 92) + 'px system-ui,-apple-system,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(yazi, w / 2, h / 2 + 4); }) });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1), tabela[yazi]); p.position.set(x, y + 2.1, -3.82); D.add(p);
      ts.push([kutuG(3.36, 1.14, 0.1, x, y + 2.1, -3.9), '#E8DCC0'], [kutuG(0.14, 1.9, 0.14, x - 1.2, y + 0.7, -3.92), '#8A8F96'], [kutuG(0.14, 1.9, 0.14, x + 1.2, y + 0.7, -3.92), '#8A8F96']);
    });
    /* arabalar için: hurdaların üstünde tahta köprü ve HIZLI GEÇ tabelaları (kamyon ve tankta görünmez) */
    const KG = D.userData.kopru = new THREE.Group(), kt = [], ky2 = (x) => (CK.zemin(b, x) + CK.kopruYuk(b, x)) * U; D.add(KG);
    b.siralar.forEach(([x0, x1]) => {
      const A = x0 - CK.KOPRU_EGIM, B = x1 + CK.KOPRU_EGIM, n = Math.round((B - A) / 17);
      for (let k = 0; k < n; k++) { const p = A + (B - A) * k / n, r = A + (B - A) * (k + 1) / n, y = ky2(p), y2 = ky2(r), L = Math.hypot((r - p) * U, y2 - y); kt.push([new THREE.BoxGeometry(L * 0.95, 0.08, 2.3).rotateZ(Math.atan2(y2 - y, (r - p) * U)).translate((p + r) / 2 * U, (y + y2) / 2 - 0.04, 0), k % 2 ? '#c89a62' : '#bf9058']); }
      const say = Math.round((x1 - x0 + 6) / 86); for (let k = 0; k <= say; k++) { const x = x0 - 3 + k * 86, y = CK.zemin(b, x) * U, h = ky2(x) - y; [-1, 1].forEach((z) => kt.push([kutuG(0.1, h, 0.14, x * U, y + h / 2 - 0.06, z * 1.05), '#a97c4b'])); }
    });
    if (kt.length) { const m = new THREE.Mesh(renkli(kt), RM); m.castShadow = m.receiveShadow = true; KG.add(m); }
    const HG = D.userData.hizli = new THREE.Group(); D.add(HG); let hizMat = null; const hd = [];
    b.isaret.forEach((m) => { if (m.tur !== 'duz') return; const x = m.x * U, y = yuk(x, -3.9);
      hizMat = hizMat || new THREE.MeshLambertMaterial({ map: doku(512, 160, (g, w, h) => { g.fillStyle = '#4d8a63'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f3e7cc'; g.lineWidth = 10; g.strokeRect(9, 9, w - 18, h - 18); g.fillStyle = '#fff4d6'; g.font = '900 74px system-ui,-apple-system,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HIZLI GEÇ', w / 2, h / 2 + 4); }) });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1), hizMat); p.position.set(x, y + 2.1, -3.82); HG.add(p); hd.push([kutuG(3.36, 1.14, 0.1, x, y + 2.1, -3.9), '#E8DCC0'], [kutuG(0.14, 1.9, 0.14, x - 1.2, y + 0.7, -3.92), '#8A8F96'], [kutuG(0.14, 1.9, 0.14, x + 1.2, y + 0.7, -3.92), '#8A8F96']); });
    if (hd.length) HG.add(new THREE.Mesh(renkli(hd), RM));
    /* tank hedefleri: varil kuleleri ve tahta hedefler */
    const vG = renkli([[sil(0.27, 0.27, 0.6, 16), '#7C9BB0'], ...[-0.2, 0.2].map((y) => [sil(0.285, 0.285, 0.05, 16).translate(0, y, 0), '#93AEC0'])]);
    const tG = renkli([[kutuG(0.12, 1.3, 0.14, 0, 0.65, 0), '#A97C4B'], [sil(0.75, 0.75, 0.1, 28).rotateZ(Math.PI / 2).translate(0, 1.5, 0), '#D9C6A0'], ...[[0.56, '#C98F6A'], [0.36, '#D9C6A0'], [0.17, '#C98F6A']].map(([r, k], i) => [sil(r, r, 0.12 + i * 0.015, 24).rotateZ(Math.PI / 2).translate(0, 1.5, 0), k])]).rotateY(0.75);
    const vs = b.hedefler.filter((h) => h.tur === 'varil').length, hedMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    D.userData.varil = new THREE.InstancedMesh(vG, hedMat, Math.max(1, vs * 6)); D.userData.tahta = new THREE.InstancedMesh(tG, hedMat, Math.max(1, b.hedefler.length - vs));
    [D.userData.varil, D.userData.tahta].forEach((m) => { m.frustumCulled = false; m.castShadow = m.receiveShadow = true; D.add(m); });
    /* engeller: kütük yığını, zıplayan top; trambolin ve çamur */
    const kG = renkli([[sil(0.3, 0.3, 2.2, 14).rotateX(Math.PI / 2), '#9A7550'], ...[-1, 1].map((s) => [sil(0.24, 0.24, 0.04, 14).rotateX(Math.PI / 2).translate(0, 0, s * 1.11), '#C4A37A'])]), kn = b.engeller.filter((e) => e.tur === 'kutuk').length;
    const tpG = renkli([[new THREE.SphereGeometry(0.78, 24, 16), '#C98B55'], ...[0, Math.PI / 2].map((a) => [new THREE.TorusGeometry(0.775, 0.03, 6, 32).rotateY(a), '#8F6644'])]);
    D.userData.kutuk = new THREE.InstancedMesh(kG, hedMat, Math.max(1, kn * 3)); D.userData.toplar = new THREE.InstancedMesh(tpG, hedMat, Math.max(1, b.engeller.length - kn)); D.userData.toplar.count = b.engeller.length - kn;
    [D.userData.kutuk, D.userData.toplar].forEach((m) => { m.frustumCulled = false; m.castShadow = m.receiveShadow = true; D.add(m); });
    const zm = []; b.yaylar.forEach((x) => { const X = (x + 45) * U, Y0 = yol(X); zm.push([kutuG(1.8, 0.16, 2.6, X, Y0 + 0.12, 0), '#CF9152'], [kutuG(1.5, 0.05, 2.2, X, Y0 + 0.22, 0), '#DDBB80']); [-0.8, 0.8].forEach((a) => [-1.2, 1.2].forEach((z) => zm.push([sil(0.07, 0.07, 0.2, 8).translate(X + a, Y0 + 0.08, z), '#8A8F96']))); });
    b.camur.forEach(([x0, x1]) => { const s = new THREE.Shape(), a = x0 * U, L = (x1 - x0) * U; s.absellipse(0, 0, L / 2, 2.1, 0, Math.PI * 2); zm.push([new THREE.ShapeGeometry(s, 24).rotateX(-Math.PI / 2).translate(a + L / 2, yol(a + L / 2) + 0.03, 0), TM.ay ? '#74767e' : '#86684a']); for (let k = 0; k < 7; k++) zm.push([new THREE.CircleGeometry(0.16 + (k % 3) * 0.08, 14).rotateX(-Math.PI / 2).scale(1.5, 1, 1).translate(a + L * (0.14 + k * 0.12), yol(a + 1) + 0.045, ((k * 5) % 7 - 3) * 0.4), TM.ay ? '#7e8088' : '#93745477'.slice(0, 7)]); });
    if (zm.length) { const m = new THREE.Mesh(renkli(zm), RM); m.receiveShadow = true; D.add(m); }
    D.userData.dev = b.boss ? devKur(b, D) : null;
    /* bitiş kapısı: soluk damalı iki direk ve üst kiriş, yerde çizgi */
    const bx = b.bitis * U, by = yol(bx);
    [-2.75, 2.75].forEach((z) => { for (let k = 0; k < 10; k++) ts.push([kutuG(0.34, 0.5, 0.34, bx, by + 0.2 + k * 0.5, z), k % 2 ? '#6B7178' : '#EFECE2']); });
    for (let k = 0; k < 12; k++) { ts.push([kutuG(0.4, 0.5, 0.5, bx, by + 5.25, -2.75 + k * 0.5), k % 2 ? '#6B7178' : '#EFECE2']); if (k < 9) [0, 1].forEach((j) => ts.push([kutuG(0.45, 0.03, 0.52, bx + j * 0.45, by + 0.012, -2.08 + k * 0.52), (k + j) % 2 ? '#7A7F85' : '#EFECE2'])); }
    const tr = new THREE.Mesh(renkli(ts), RM); tr.castShadow = tr.receiveShadow = true; D.add(tr);
    coklu(seyG, RM, sl); coklu(basG, new THREE.MeshLambertMaterial(), bsl);

    /* hurda arabalar */
    const hg = HURDA_RENK.map(hurdaGeo), hm = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.55, metalness: 0.1 });
    D.userData.hurda = b.arabalar.map((h, i) => { const m = new THREE.Mesh(hg[h.renk], hm); m.position.set((h.x + h.w / 2) * U, CK.zemin(b, h.x + h.w / 2) * U, (R() - 0.5) * 0.25); m.rotation.y = (i % 3 === 1 ? Math.PI : 0) + (R() - 0.5) * 0.05; m.castShadow = m.receiveShadow = true; D.add(m); return m; });

    /* altınlar */
    const ag = mergeGeometries([sil(0.29, 0.29, 0.09, 28).rotateX(Math.PI / 2).toNonIndexed(), ...[-1, 1].flatMap((s) => { const y = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.075 : 0.165; y[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } y.closePath(); return [new THREE.TorusGeometry(0.265, 0.03, 6, 28).translate(0, 0, s * 0.045).toNonIndexed(), new THREE.ExtrudeGeometry(y, { depth: 0.03, bevelEnabled: false }).translate(0, 0, s > 0 ? 0.04 : -0.07)]; })]);
    const al = new THREE.InstancedMesh(ag, M(0xF0BC3E, { roughness: 0.42, metalness: 0.55 }), Math.max(1, b.altinlar.length)); al.frustumCulled = false; al.castShadow = true; D.add(al); D.userData.altin = al;
    D.traverse((o) => { if (o !== D && !o.isLight) { o.updateMatrix(); o.matrixAutoUpdate = false; } }); if (D.userData.dev) { const v = D.userData.dev; [...v.p, ...v.dg, ...v.ls, ...v.tp, v.ok].forEach((o) => { o.matrixAutoUpdate = true; }); }
    return D;
  }

  /* ---------- toz ---------- */
  const tozDoku = doku(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(0.5, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const tozlar = []; for (let i = 0; i < 26; i++) { const t = new THREE.Sprite(new THREE.SpriteMaterial({ map: tozDoku, color: 0xC9AE86, transparent: true, opacity: 0, depthWrite: false })); t.visible = false; t.userData = {}; sahne.add(t); tozlar.push(t); }
  let izT = 0;
  function tozEkle(x, y, z, vx, vy, r, omur) { const t = tozlar.find((o) => !o.visible); if (!t) return; t.visible = true; t.position.set(x, y, z); t.userData = { vx, vy, r, t: 0, omur }; t.material.opacity = 0; }
  function toz(x, y, n, az) { n = az ? Math.ceil(n / 2) : n; for (let i = 0; i < n; i++) tozEkle(x * U + (Math.random() - 0.5) * 2.2, y * U + 0.1 + Math.random() * 0.3, (Math.random() - 0.3) * 2.4, (Math.random() - 0.5) * (az ? 0.8 : 1.4), 0.35 + Math.random() * 0.5, 0.5 + Math.random() * 0.4, az ? 1.6 : 1.3); }

  /* ---------- kare ---------- */
  const KOSE = [[[-1.1, 0], [1.1, 0], [-1.66, 1.36, 0.05], [1.6, 1.3, 0.05], [-0.62, 2.2, 0.05], [0.6, 2.25, 0.05]], [[-1.1, 0], [1.1, 0], [-1.7, 0.85, 0.05], [1.7, 0.65, 0.05], [-0.7, 1.45, 0.05], [0.3, 1.45, 0.05]]];
  /* görüş uzaklığı ve dikey takip: ışık ölçümüyle seçildi (24.12); yakınlaştırmak kayan manzarayı hızlandırır */
  const GOR = { uzak: 1.42, ky: 3 };
  let kalk = 0, alevK = 0, uzK = 0; const nesne = new THREE.Object3D(); let sure = 0;
  function altinGuncelle(dt, az) {
    const kon = arac.kok.position;
    const im = dunya.userData.altin; let n = 0;
    bolum.altinlar.forEach((a, i) => {
      if (a.alindi) a.t3 = Math.min(1, (a.t3 || 0) + dt * 2.2);
      const x = a.x * U; if (a.t3 >= 1 || Math.abs(x - kx * U) > 26) return;
      const k = a.t3 || 0; nesne.position.set(x + (kon.x - x) * k, a.y * U + (kon.y - a.y * U) * k, 0); nesne.rotation.set(0, az ? 0.35 : 0.35 + Math.sin(sure * 1.3 + i * 0.5) * 0.7, 0); nesne.scale.setScalar(1 - k * k); nesne.updateMatrix(); im.setMatrixAt(n++, nesne.matrix);
    });
    im.count = n; im.instanceMatrix.needsUpdate = true;
  }
  /* ---------- dev (boss): parçalardan kurulur, her vuruşta parçaları yere yuvarlanır. Parlama yok. ---------- */
  function devKur(b, D) {
    const B = b.boss, K = new THREE.Group(), p = [], m = (r, o) => M(acikla(r), Object.assign({ roughness: 0.75, metalness: 0.05 }, o)), gri = m('#8C939B'), koyu = m('#6F757D'), teneke = m('#A7ACB0'), pas = m('#B07F5C'), mavi = m('#6F92AD'), sari = m('#CDA95A'), yesil = m('#7FA07A');
    K.position.set(B.x * U, yol(B.x * U), 0); D.add(K);
    /* parca(x, y, z, çizim): düşme sırası dizinin başından */
    const parca = (x, y, z, ciz) => { const g = new THREE.Group(); ciz(g); const s = sadelestir(g); s.position.set(x, y, z); s.userData.ev = V(x, y, z); K.add(s); p.push(s); };
    const kafa = (r, tac) => (g) => { koy(g, yk(1.5, 1.2, 1.5, 0.16), r); [-0.36, 0.36].forEach((z) => { koy(g, new THREE.SphereGeometry(0.27, 18, 12), MAT.beyaz, -0.72, 0.12, z); koy(g, new THREE.SphereGeometry(0.13, 12, 8), MAT.goz, -0.95, 0.1, z); }); koy(g, yk(0.12, 0.16, 0.9, 0.05), koyu, -0.76, -0.36, 0); [-0.8, 0.8].forEach((z) => koy(g, sil(0.18, 0.18, 0.16, 14), sari, 0, 0.05, z, Math.PI / 2));
      if (tac) { koy(g, sil(0.62, 0.56, 0.3, 20), sari, 0, 0.75, 0); for (let i = 0; i < 6; i++) koy(g, new THREE.ConeGeometry(0.14, 0.4, 8), sari, Math.cos(i * Math.PI / 3) * 0.52, 1.05, Math.sin(i * Math.PI / 3) * 0.52); } else { koy(g, sil(0.03, 0.03, 0.5, 6), koyu, 0, 0.8, 0); koy(g, new THREE.SphereGeometry(0.12, 12, 8), pas, 0, 1.08, 0); } };
    const lastikP = (R, w) => (g) => { const t = tekerYap(R, w, '#A9A07C', true); g.add(t); };
    if (B.tur === 'robot' || B.tur === 'kral') {
      const kr = B.tur === 'kral', b1 = kr ? mavi : pas;
      parca(-0.55, 3.1, 1.35, (g) => { koy(g, yk(0.5, 1.7, 0.5, 0.12), gri, 0, -0.5, 0, 0, 0, -0.35); koy(g, yk(0.7, 0.6, 0.7, 0.14), sari, -0.4, -1.45, 0); });
      parca(-0.55, 3.1, -1.35, (g) => { koy(g, yk(0.5, 1.7, 0.5, 0.12), gri, 0, -0.5, 0, 0, 0, -0.35); koy(g, yk(0.7, 0.6, 0.7, 0.14), sari, -0.4, -1.45, 0); });
      if (kr) [-1.1, 1.1].forEach((z) => parca(0.1, 4.05, z, lastikP(0.55, 0.5)));
      parca(0.1, 3.0, 0, (g) => { koy(g, yk(1.5, 1.5, 2.0, 0.16), b1); koy(g, yk(0.08, 0.7, 1.1, 0.03), teneke, -0.76, 0.05, 0); [-0.3, 0, 0.3].forEach((z) => koy(g, sil(0.11, 0.11, 0.08, 12), sari, -0.82, 0.12, z, 0, 0, Math.PI / 2)); });
      parca(0, kr ? 4.75 : 4.4, 0, kafa(kr ? teneke : gri, kr));
      parca(0.1, 1.85, 0, (g) => { koy(g, yk(1.3, 0.8, 1.7, 0.14), koyu); });
      [-0.6, 0.6].forEach((z) => parca(0, 0.75, z, (g) => { koy(g, yk(0.6, 1.3, 0.6, 0.1), gri, 0, 0.1, 0); koy(g, yk(1.3, 0.45, 0.8, 0.12), b1, -0.15, -0.5, 0); }));
    } else if (B.tur === 'kamyon') {
      parca(-0.3, 5.0, 0, (g) => { [-0.5, 0.5].forEach((z) => koy(g, sil(0.12, 0.12, 1.2, 12), teneke, 1.0, -0.1, z)); koy(g, yk(1.6, 0.16, 1.9, 0.06), koyu, 0, 0, 0); });
      parca(0.0, 4.2, 0, (g) => { koy(g, yk(1.8, 1.3, 1.9, 0.18), mavi); [-0.45, 0.45].forEach((z) => { koy(g, new THREE.SphereGeometry(0.34, 18, 12), MAT.beyaz, -0.85, 0.12, z); koy(g, new THREE.SphereGeometry(0.16, 12, 8), MAT.goz, -1.14, 0.1, z); koy(g, yk(0.12, 0.14, 0.6, 0.04), koyu, -0.98, 0.5, z, z * 0.6); }); });
      parca(-0.2, 2.9, 0, (g) => { koy(g, yk(3.4, 1.2, 2.2, 0.2), mavi); koy(g, yk(0.1, 0.5, 1.5, 0.03), teneke, -1.72, 0, 0); for (let i = 0; i < 5; i++) koy(g, new THREE.ConeGeometry(0.12, 0.3, 4), MAT.beyaz, -1.78, 0.02, -0.56 + i * 0.28, 0, 0, Math.PI); });
      parca(0, 1.95, 0, (g) => { koy(g, yk(3.2, 0.3, 1.6, 0.08), koyu); [-1.1, 1.1].forEach((x) => koy(g, sil(0.12, 0.12, 2.3, 12), gri, x, -0.6, 0, Math.PI / 2)); });
      [[-1.25, 1.25], [1.25, 1.25], [-1.25, -1.25], [1.25, -1.25]].forEach(([x, z]) => parca(x, 1.25, z, lastikP(1.22, 0.9)));
    } else {                                                                        /* teneke ejder: lastik boyun, kürek kanat */
      [-1, 1].forEach((q) => parca(0.7, 3.2, q * 1.0, (g) => koy(g, kalin(profil([[0, 0], [0.4, 1.4], [1.9, 1.9], [1.6, 1.1], [2.0, 0.7], [1.2, 0.5], [1.1, 0.05]]), 0.1, 0.02), teneke, 0, 0, 0, q * 0.4)));
      parca(-1.6, 5.3, 0, (g) => { koy(g, yk(1.5, 0.75, 1.2, 0.16), yesil, -0.2, 0, 0); koy(g, yk(1.1, 0.2, 1.0, 0.06), koyu, -0.4, -0.5, 0, 0, 0, 0.18); [-0.36, 0.36].forEach((z) => { koy(g, new THREE.SphereGeometry(0.25, 16, 12), MAT.beyaz, -0.35, 0.42, z); koy(g, new THREE.SphereGeometry(0.12, 12, 8), MAT.goz, -0.55, 0.45, z); koy(g, new THREE.ConeGeometry(0.13, 0.7, 10), sari, 0.45, 0.6, z, 0, 0, -0.6); }); });
      [[-1.35, 4.5], [-1.0, 3.75]].forEach(([x, y]) => parca(x, y, 0, lastikP(0.5, 0.6)));
      parca(0.3, 2.6, 0, (g) => { koy(g, yk(2.8, 1.6, 1.8, 0.3), yesil); for (let i = 0; i < 4; i++) koy(g, new THREE.ConeGeometry(0.22, 0.6, 4), sari, -0.9 + i * 0.6, 1.0, 0); });
      parca(2.4, 2.0, 0, (g) => koy(g, new THREE.ConeGeometry(0.5, 2.2, 12), yesil, 0, 0, 0, 0, 0, -1.9));
      [[-0.7, 0.6], [1.2, 0.6], [-0.7, -0.6], [1.2, -0.6]].forEach(([x, z]) => parca(x, 0.9, z, (g) => { koy(g, yk(0.55, 1.6, 0.55, 0.12), gri); koy(g, yk(0.8, 0.3, 0.7, 0.08), koyu, -0.12, -0.7, 0); }));
    }
    p.forEach((o) => { o.userData.t = 0; });
    const dg = B.dugme.map((d) => { const g = new THREE.Group(), X = d.x * U; koy(g, sil(1.05, 1.15, 0.1, 28), MAT.sasi, 0, 0.05, 0); const k = koy(g, sil(0.82, 0.86, 0.2, 28), sari, 0, 0.16, 0); k.castShadow = false; g.position.set(X, yol(X), 0); D.add(g); return k; });
    const ls = [0, 1, 2, 3].map(() => { const t = tekerYap(0.62, 0.7, '#A9A07C', true); t.visible = false; D.add(t); return t; }), tp = [0, 1, 2].map(() => { const t = new THREE.Mesh(new THREE.SphereGeometry(0.4, 18, 12), sari); t.castShadow = true; t.visible = false; D.add(t); return t; });
    /* yol gösteren ok: mat, yavaşça iner kalkar, yanıp sönmez */
    const ok = new THREE.Group(), om = m('#E8E2D0', { roughness: 1 }), o2 = m('#3F6E9A', { roughness: 1 });
    koy(ok, new THREE.ConeGeometry(0.78, 0.95, 4), o2, 0, 0.48, 0, Math.PI, Math.PI / 4); koy(ok, yk(0.55, 1.1, 0.55, 0.08), o2, 0, 1.45, 0); koy(ok, yk(0.72, 0.16, 0.72, 0.05), om, 0, 2.05, 0);
    ok.visible = false; D.add(ok);
    return { K, p, dg, ls, tp, ok, okB: 0, sal: 0 };
  }
  function devCiz(dt) {
    const B = bolum.boss, D = dunya.userData.dev; if (!D) return;
    const n = D.p.length, dusen = B.can <= 0 ? n : Math.floor((1 - B.can / B.tamCan) * n + 0.001);
    D.sal += dt; const eg = Math.sin(D.sal * 1.1) * 0.025 + Math.sin(Math.PI * B.vurT) * 0.09;
    D.p.forEach((o, i) => {
      const e = o.userData.ev, u = o.userData;
      if (i < dusen) { u.t = Math.min(1.5, u.t + dt); const t = u.t, h = (i % 2 ? 1 : -1) * (0.5 + (i % 3) * 0.35), yer = 0.35; o.position.set(e.x + h * t * 1.3 + (i % 4 - 1.5) * 0.2 * t, Math.max(yer, e.y + 1.4 * t - 4.6 * t * t), e.z - t * (2.6 + (i % 3) * 0.7 + e.z * 0.5)); o.rotation.set(t * 0.9, 0, -h * t * 1.2); }
      else { o.position.set(e.x + Math.sin(eg) * e.y, e.y, e.z); o.rotation.set(0, 0, -eg); }
    });
    const od = B.can > 0 && B.ok >= 0 ? B.dugme[B.ok] : null; if (od && D.okB < 0.02) D.okX = od.x;
    D.okB += ((od && od.x === D.okX ? 1 : 0) - D.okB) * Math.min(1, dt * 4); D.ok.visible = D.okB > 0.02;
    if (D.ok.visible) { const X = D.okX * U; D.ok.position.set(X, yol(X) + 2.9 + Math.sin(D.sal * 3) * 0.28, 0); D.ok.scale.setScalar(D.okB); }
    B.dugme.forEach((d, i) => { const y = d.hazir && B.can > 0 ? 0.16 : 0.04; D.dg[i].position.y += (y - D.dg[i].position.y) * Math.min(1, dt * 8); });
    D.ls.forEach((t, i) => { const l = B.lastik[i]; t.visible = !!l; if (l) { const X = l.x * U, q = l.dt || 0; t.position.set(X, yol(X) + 0.62 + Math.max(0, 2.4 * q - 2.4 * q * q), -q * 3); t.rotation.set(q * 2, 0, -X / 0.62 * -1); } });
    D.tp.forEach((t, i) => { const q = B.top[i]; t.visible = !!q; if (q) { const a = q.x0 * U, z = (B.x - 40) * U, f = q.t; t.position.set(a + (z - a) * f, yol(a) + 0.4 + (3 - 0.4) * f + 4 * f * (1 - f) * 2.2, 0); } });
  }
  /* kütükler devrilince yuvarlanır, top yavaşça zıplar */
  let kutT = []; const KY = [[-0.32, 0.3], [0.32, 0.3], [0, 0.84]];
  function engelCiz(dt, hep) {
    let degisti = hep, n = 0, m = 0; const ik = dunya.userData.kutuk, it = dunya.userData.toplar;
    bolum.engeller.forEach((e, i) => { if (e.tur === 'kutuk' && e.dev && kutT[i] < 1.4) { kutT[i] = Math.min(1.4, kutT[i] + dt); degisti = true; } });
    nesne.scale.setScalar(1);
    if (degisti) { bolum.engeller.forEach((e, i) => { if (e.tur !== 'kutuk') return; const T = kutT[i], k = T * (1.8 - T * 0.64), x = e.x * U; KY.forEach(([a, y], j) => { const h = (0.8 + j * 0.55) * (e.dev || 1), X = x + a + h * k; nesne.position.set(X, Math.max(yol(X) + 0.3, yol(x) + y + (T ? 0.8 * T - 4 * T * T : 0)), -k * (0.4 + j * 0.3)); nesne.rotation.set(0, 0, -h * k / 0.3); nesne.updateMatrix(); ik.setMatrixAt(n++, nesne.matrix); }); }); ik.count = n; ik.instanceMatrix.needsUpdate = true; }
    if (it.count) { bolum.engeller.forEach((e) => { if (e.tur !== 'top') return; const x = e.x * U; nesne.position.set(x, yol(x) + 0.78 + CK.topY(bolum, e) * U, 0); nesne.rotation.set(0, 0.4, 0.3); nesne.updateMatrix(); it.setMatrixAt(m++, nesne.matrix); }); it.instanceMatrix.needsUpdate = true; }
  }
  /* hava: yavaş süzülen az sayıda yaprak, kar ya da konfeti */
  const HAVA_N = 34, havaIm = new THREE.InstancedMesh(new THREE.CircleGeometry(0.09, 6), new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), HAVA_N); havaIm.frustumCulled = false; havaIm.visible = false; sahne.add(havaIm);
  function havaKur() { const h = TEMA[bolum.tema].hava; havaIm.visible = !!h; if (h) { const c = new THREE.Color(); for (let i = 0; i < HAVA_N; i++) havaIm.setColorAt(i, c.set(h[i % h.length])); havaIm.instanceColor.needsUpdate = true; } }
  function havaCiz() { if (!havaIm.visible) return; const G = 34, Y = 20; for (let i = 0; i < HAVA_N; i++) { const z = -9 + (i * 7 % 13), w = ((i * 9.7 + sure * 0.35 + Math.sin(sure * 0.5 + i) * 0.5) - kx * U) % G, x = ((w + G) % G) - G / 2 + kx * U, y = (((i * 5.3 - sure * (0.5 + (i % 4) * 0.12)) - ky * U) % Y + Y) % Y - Y / 2 + ky * U + 3; nesne.position.set(x, y, z); nesne.rotation.set(sure * 0.5 + i, sure * 0.4 + i * 2, 0); nesne.scale.setScalar(1); nesne.updateMatrix(); havaIm.setMatrixAt(i, nesne.matrix); } havaIm.instanceMatrix.needsUpdate = true; }

  /* devrilen hedefler: variller yavaşça yuvarlanır, tahta geriye yatar; parlama yok */
  const VY = [[-0.58, 0.3], [0, 0.3], [0.58, 0.3], [-0.29, 0.9], [0.29, 0.9], [0, 1.5]];
  function hedefCiz(dt, hep) {
    let degisti = hep, v = 0, t = 0; const im = dunya.userData.varil, it = dunya.userData.tahta;
    bolum.hedefler.forEach((h, i) => { if (h.dev && hedefT[i] < 1.6) { hedefT[i] = Math.min(1.6, hedefT[i] + dt); degisti = true; } });
    if (!degisti) return;
    bolum.hedefler.forEach((h, i) => {
      const T = hedefT[i], x = h.x * U, yon = h.dev || 1;
      if (h.tur === 'varil') VY.forEach(([a, y], j) => {
        const hz = (0.7 + ((j * 7 + i * 3) % 5) * 0.28) * yon, yan = (((j * 5 + i) % 4) - 1.5) * 0.45, k = T * (1.6 - T * 0.5) / 1.28, X = x + a + hz * k * 1.1, yer = yol(X) + 0.28;
        nesne.position.set(X, T ? Math.max(yer, yol(x) + y + 1.2 * T - 4.2 * T * T) : yol(x) + y, yan * k); nesne.rotation.set(0, 0, 0); if (T) nesne.rotation.set(Math.min(1, T * 2.2) * Math.PI / 2, 0, -hz * k * 1.5, 'YXZ'); nesne.scale.setScalar(1); nesne.updateMatrix(); im.setMatrixAt(v++, nesne.matrix); });
      else { const f = Math.min(1, T / 0.9); nesne.position.set(x, yol(x), 0); nesne.rotation.set(0, 0, -yon * f * f * (3 - 2 * f) * 1.45); nesne.scale.setScalar(1); nesne.updateMatrix(); it.setMatrixAt(t++, nesne.matrix); }
    });
    im.count = v; it.count = t; im.instanceMatrix.needsUpdate = it.instanceMatrix.needsUpdate = true;
  }
  const mermiler = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), MAT.sasi); m.castShadow = true; m.visible = false; sahne.add(m); return m; });
  function ciz(dt, s, az, oyunda) {
    sure += dt; if (oyunda) olc(dt);
    /* kamera: 2B oyundaki yumuşak takip, sarsıntı yok */
    const DV = bolum.boss, dv = DV && DV.acik && DV.yikT < 2 ? 1 : 0;   /* dev dövüşünde ikisi birden görünsün */
    const hx = dv ? s.x + Math.max(0, Math.min(330, (DV.x - s.x) * 0.5 - 60)) : s.x + Math.max(-60, Math.min(160, s.vx * 0.3)), hy = s.y + 40;
    /* büyük atlamada araç ekrandan çıkmasın: uzaklaştıkça takip yumuşakça hızlanır, görüntü yavaşça geri açılır */
    const fy = Math.abs(hy - ky), yer = Math.max(0, s.y - CK.zemin(bolum, s.x) - 90);
    kx += (hx - kx) * Math.min(1, dt * (dv ? 1.6 : 3)); ky += (hy - ky) * Math.min(1, dt * ((az ? GOR.ky : 3.4) + Math.max(0, fy - 60) * 0.045));
    alevK += ((s.nitroAcik ? 1 : 0) - alevK) * Math.min(1, dt * 4); uzK += (Math.min(0.34, yer / 750) + (az ? 0.05 : 0.1) * alevK + dv * 0.12 - uzK) * Math.min(1, dt * 1.6);
    const gorY = H / OLCEK * U * GOR.uzak * (1 + uzK), uz = gorY / 2 / Math.tan(kamera.fov * Math.PI / 360), KX = kx * U, KY = ky * U, dik = 0.2, yan = 0.2;
    const kayX = gorY * (W / H) * (W < H ? 0.08 : 0.1), kayY = -gorY * 0.02;
    kamera.position.set(KX + kayX + Math.sin(yan) * uz, KY + kayY + Math.sin(dik) * uz, Math.cos(yan) * Math.cos(dik) * uz); kamera.lookAt(KX + kayX, KY + kayY, 0);
    const adim = 26 / 1024, gx = Math.round(KX / adim) * adim, gy = Math.round(KY / adim) * adim;
    gunes.target.position.set(gx + 1, gy, 0); gunes.position.set(gx - 8, gy + 20, 13);
    /* araç */
    const yay = Math.max(-14, Math.min(14, s.yay * 0.08)) * U, ivme = dt > 0 ? (s.vx - vEski) / dt : 0; vEski = s.vx;
    egim += ((s.yerde ? Math.max(-0.05, Math.min(0.05, ivme * 0.00007)) + (s.nitroAcik ? 0.09 : 0) : 0) - egim) * Math.min(1, dt * 5);
    /* devrilirken yere gömülmesin: en alttaki nokta yerin altındaysa araç yalnız görüntüde yükselir */
    let ek = 0; const aci = s.aci + (s.kegim || 0), cs = Math.cos(aci), sn = Math.sin(aci), tb = (s.y + s.tumsek) * U;
    KOSE[arac.alcak ? 1 : 0].forEach(([a, h, r]) => { if (h > 1 && arac.kal) h += arac.kal; const X = s.x * U + a * cs - h * sn; ek = Math.max(ek, yol(X) + (r || arac.R) - (tb + a * sn + h * cs)); });
    kalk += (ek - kalk) * Math.min(1, dt * (ek > kalk ? 22 : 9));
    arac.kok.position.set(s.x * U, tb + kalk, 0); arac.kok.rotation.set(0, s.fir - Math.sin(s.fir) * 0.35, aci, 'ZYX');
    arac.alev.visible = alevK > 0.03; arac.alev.scale.set(Math.max(0.01, alevK), 0.5 + alevK * 0.5, 0.5 + alevK * 0.5); arac.alev.scale.z = 1;
    engelCiz(dt); devCiz(dt); havaCiz();
    if (tank) { hedefCiz(dt); mermiler.forEach((m, i) => { const q = s.mermi[i]; m.visible = !!q; if (q) m.position.set(q.x * U, q.y * U, 0); }); }
    arac.govde.position.x = -0.12 * Math.sin(Math.PI * (s.tepme || 0)); arac.govde.position.y = yay; arac.govde.rotation.z = egim;
    arac.tekerler.forEach((t) => { t.rotation.z = -(s.x * U) / arac.R; });
    dunya.userData.hurda.forEach((m) => { const c = m.userData.c, e = c.ezik ? 1 - (1 - c.t) * (1 - c.t) : 0; m.morphTargetInfluences[0] = e; });
    altinGuncelle(dt, az);
    /* teker tozu */
    izT += dt; if (oyunda && s.yerde && Math.abs(s.vx) > 160 && izT > (az ? 0.26 : 0.16)) { izT = 0; tozEkle((s.x - 60) * U, (s.y) * U - arac.R + 0.15, 0.9 + Math.random() * 0.4, s.vx * U * 0.12, 0.35, 0.34, 1.1); }
    tozlar.forEach((t) => { if (!t.visible) return; const d = t.userData; d.t += dt; if (d.t >= d.omur) { t.visible = false; return; } const f = d.t / d.omur; t.position.x += d.vx * dt; t.position.y += d.vy * dt; t.scale.setScalar(d.r * (1 + f * 1.8)); t.material.opacity = Math.min(1, f * 6) * (1 - f) * 0.4; });
    cizer.render(sahne, kamera);
  }

  /* ---------- garaj resmi: aynı çizerle bir kez çizilir, sonra saklanır ---------- */
  const resimler = {};
  function resim(k, hedef) {
    const kim = k.gor || k.id;
    if (!resimler[kim]) {
      const o = new THREE.Scene(), eski = arac && arac.kok.parent, a = aracAl(k); o.background = new THREE.Color(0xDCEBDD); o.environment = cevre; o.environmentIntensity = 0.5;
      o.add(new THREE.HemisphereLight(0xffffff, 0x9A8A6A, 1.1)); const g = new THREE.DirectionalLight(0xFFF0D6, 2.4); g.position.set(3, 7, 6); g.castShadow = true; g.shadow.mapSize.set(1024, 1024); Object.assign(g.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); g.shadow.normalBias = 0.03; o.add(g);
      const y = new THREE.Mesh(new THREE.CircleGeometry(30, 32), new THREE.MeshLambertMaterial({ color: 0xCDBE9A })); y.rotation.x = -Math.PI / 2; y.position.y = -a.R; y.receiveShadow = true; o.add(y); o.fog = new THREE.Fog(0xDCEBDD, 14, 26);
      a.kok.position.set(0, 0, 0); a.kok.rotation.set(0, 0, 0); a.alev.visible = false; a.govde.position.y = a.govde.position.x = 0; a.govde.rotation.z = 0; o.add(a.kok);
      const c = new THREE.PerspectiveCamera(28, 380 / 220, 0.5, 60); const mk = k.mod || {}, yuk = mk.tavan || mk.egzoz === 'dik' || mk.arka ? (k.tur === 'araba' ? 0.3 : 0.42) : 0; c.position.set(4.4 * (1 + yuk * 0.42), 2.3 + yuk, 6.9 * (1 + yuk * 0.42)); c.lookAt(0, (k.tur === 'araba' ? 0.42 + (a.kal || 0) * 0.6 : 0.78) + yuk * 0.7 + (mk.arka === 'balon' ? 0.2 : 0), 0);
      cizer.setPixelRatio(1); cizer.setSize(380, 220, false); cizer.render(o, c);
      const t = document.createElement('canvas'); t.width = 380; t.height = 220; t.getContext('2d').drawImage(kanvas, 0, 0); resimler[kim] = t; { const l = Object.keys(resimler).filter((n) => n.includes('|')); if (l.length > 24) delete resimler[l[0]]; }
      o.remove(a.kok); g.dispose(); y.geometry.dispose(); if (eski && arac === a) sahne.add(a.kok); kaliteUygula(); depoBuda([a, arac]);
    }
    hedef.getContext('2d').drawImage(resimler[kim], 0, 0);
  }
  kanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); document.getElementById('hata').style.display = 'flex'; });
  return { boyut, bolumKur, ciz, toz, resim, bilgi: () => ({ kal, cagri: cizer.info.render.calls, ucgen: cizer.info.render.triangles, geo: cizer.info.memory.geometries, doku: cizer.info.memory.textures }) };
}
