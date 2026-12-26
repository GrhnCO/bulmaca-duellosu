/* Şehir Yarışı: şehir, yol, kamera, iki görüntü (çocuk + baba). Her şey kodla çizilir.
   Işık kuralı: yanıp sönme, sarsıntı ve ani karanlık yok. Bina gölgesi yola düşmez, yol kenarı tek renk şerittir. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PIST, YG, NEHIR, nokta, yer, rnd, sar, kis, yukseklik, ARABA } from './mantik.js';
import { arabaYap, renkle, birlestirG, M } from './arac.js';

const { nk, N, L, ds } = PIST, V = (x, y, z) => new THREE.Vector3(x, y, z);
const kutu = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const sil = (r1, r2, h, s = 12) => new THREE.CylinderGeometry(r1, r2, h, s);
function doku(w, h, ciz, tekrar) { const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (tekrar) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
const YAZI = '-apple-system,"Segoe UI",Roboto,Arial,sans-serif';

/* dokulu dörtgenleri toplayan kova */
class Kova { constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
  dort(a, b, c, d, uv, renk) { const e1 = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), e2 = V(d[0] - a[0], d[1] - a[1], d[2] - a[2]), n = e1.cross(e2).normalize(), k = new THREE.Color(renk === undefined ? 0xffffff : renk); [[a, 0], [b, 1], [c, 2], [a, 0], [c, 2], [d, 3]].forEach(([q, i]) => { this.p.push(...q); this.n.push(n.x, n.y, n.z); this.u.push(...uv[i]); this.c.push(k.r, k.g, k.b); }); }
  ag(mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); return new THREE.Mesh(g, mat); } }

/* Büyük ağı 120 m'lik karelere böler: kameranın arkasındaki ve sisin içindeki kareler çizilmez, tablet yorulmaz. Görüntü değişmez. */
const KARE = 120;
function parcala(g, mat) {
  if (g.index) g = g.toNonIndexed(); const p = g.attributes.position.array, hucre = new Map(), u = p.length / 9;
  for (let i = 0; i < u; i++) { const j = i * 9, a = Math.floor((p[j] + p[j + 3] + p[j + 6]) / 3 / KARE) + ',' + Math.floor((p[j + 2] + p[j + 5] + p[j + 8]) / 3 / KARE); let l = hucre.get(a); if (!l) hucre.set(a, l = []); l.push(i); }
  const at = Object.entries(g.attributes), cik = []; for (const l of hucre.values()) { const n = new THREE.BufferGeometry(); for (const [ad, q] of at) { const b = q.itemSize * 3, d = new Float32Array(l.length * b); l.forEach((i, k) => { for (let t = 0; t < b; t++) d[k * b + t] = q.array[i * b + t]; }); n.setAttribute(ad, new THREE.BufferAttribute(d, q.itemSize)); } n.computeBoundingSphere(); n.computeBoundingBox(); for (const [ad] of at) n.attributes[ad].onUpload(function () { this.array = null; }); /* ekran belleğine geçince ikinci kopya silinir */ const m = new THREE.Mesh(n, mat); m.matrixAutoUpdate = false; cik.push(m); }
  return cik;
}

/* ---------- pist boyunca uzanan kesit: [[yan,yükseklik],...] çizgisini yol boyunca çeker. yuk 'alt' ise yere iner ---------- */
function serit(kes, renkler, sinir) {
  const p = [], n = [], c = [], I = [], m = kes.length; let say = 0, ters = false;
  for (let j = 0; j < m - 1; j++) { const a = kes[j], b = kes[j + 1], k = new THREE.Color(renkler[j]), ou = b[0] - a[0], hy = (b[1] === 'alt' || a[1] === 'alt') ? null : b[1] - a[1];
    for (let i = 0; i <= N; i++) { const q = nk[i % N], h = q.y, su = Math.abs(q.x - NEHIR.x) < NEHIR.g + 1; const Y = (v) => (v === 'alt' ? (su ? h - 1.3 : Math.min(-0.3, h)) : h + v);
      for (const s of [a, b]) p.push(q.x + q.dz * s[0], Y(s[1]), q.z - q.dx * s[0]); let nl, ny; if (hy === null) { nl = Math.sign(a[0]); ny = 0; } else { const l = Math.hypot(ou, hy); nl = hy / l; ny = -ou / l; if (ny < 0 || (Math.abs(ny) < 1e-6 && nl * sinir < 0)) { nl = -nl; ny = -ny; } }
      for (let t = 0; t < 2; t++) { n.push(q.dz * nl, ny, -q.dx * nl); c.push(k.r, k.g, k.b); }
      if (i === 0) { const r2 = nk[1], A = V(p[say * 3], p[say * 3 + 1], p[say * 3 + 2]), B = V(p[say * 3 + 3], p[say * 3 + 4], p[say * 3 + 5]), T = V(r2.x - q.x, 0, r2.z - q.z); ters = B.sub(A).cross(T).dot(V(q.dz * nl, ny, -q.dx * nl)) < 0; }   /* yüzün önü normalle aynı yöne baksın */
      if (i < N) I.push(...(ters ? [say, say + 2, say + 1, say + 1, say + 2, say + 3] : [say, say + 1, say + 2, say + 1, say + 3, say + 2])); say += 2; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(I); return g;
}
const CEPHE = [0xD9B99A, 0xC99478, 0xD8CBA8, 0x9FB0A0, 0x9DB0BE, 0xC9A15F, 0xBFB6A6, 0xB98272, 0xCFC3B0, 0x8FA3A8];
const DUKKAN = [['FIRIN', '#8A4B2A'], ['KİTAPÇI', '#2F5C7A'], ['OYUNCAKÇI', '#A8482F'], ['MARKET', '#3F7046'], ['ECZANE', '#9A3530'], ['BERBER', '#3C4C63'], ['DONDURMA', '#B3627A'], ['PASTANE', '#8B5A78'], ['ÇİÇEKÇİ', '#4F7A4A'], ['SİNEMA', '#3A3F52']];

/* Bina renkleri aynı parlaklıkta tutulur: hızla geçerken koyu-açık nöbetleşmesi göz yormasın, renk farkı kalsın */
const esit = (renk, h = 0.38) => { const c = new THREE.Color(renk), L = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; c.multiplyScalar(h / L); const m = Math.max(c.r, c.g, c.b); if (m > 0.92) { const g = new THREE.Color(h, h, h), t = (m - 0.92) / (m - h); c.lerp(g, t); } return c.getHex(); };
export function sahneKur(kanvas) {
  const cizer = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'high-performance' });
  cizer.toneMapping = THREE.ACESFilmicToneMapping; cizer.toneMappingExposure = 0.78;
  const sahne = new THREE.Scene(), GOK = 0x96AFBE; sahne.fog = new THREE.Fog(GOK, 130, 560); sahne.background = new THREE.Color(GOK);
  const pm = new THREE.PMREMGenerator(cizer); sahne.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sahne.environmentIntensity = 0.3; pm.dispose();
  sahne.add(new THREE.HemisphereLight(0xE8F0F6, 0xB8B0A0, 2.6)); const gunes = new THREE.DirectionalLight(0xFFE9C8, 0.72); gunes.position.set(-60, 90, 70); sahne.add(gunes);
  const mat = M({ side: THREE.DoubleSide }), duz = [];   /* tek renkli bütün parçalar tek ağda */
  const P = (g, renk) => duz.push(renkle(g, renk));
  const yerles = (g, x, y, z, yon) => g.rotateY(yon).translate(x, y, z);
  const r = rnd(2026);

  /* ---- gökyüzü ---- */
  { const g = new THREE.SphereGeometry(640, 24, 16), p = g.attributes.position, c = [], a = new THREE.Color(0x96AFBE), b = new THREE.Color(0x779AB5), t = new THREE.Color(); for (let i = 0; i < p.count; i++) { t.copy(a).lerp(b, kis((p.getY(i) / 640 - 0.03) * 1.7, 0, 1)); c.push(t.r, t.g, t.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false })); m.renderOrder = -1; m.position.set(60, 0, -120); sahne.add(m); }

  /* ---- zemin, nehir, rıhtım ---- */
  const x0 = NEHIR.x - NEHIR.g, x1 = NEHIR.x + NEHIR.g; [[-700, x0], [x1, 900]].forEach(([a, b]) => sahne.add(new THREE.Mesh(renkle(new THREE.PlaneGeometry(b - a, 1500, 12, 24).rotateX(-Math.PI / 2).translate((a + b) / 2, 0, -120), 0x9A9588), M({ polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 60 }))));   /* yolun altında kalsın diye geriye itilir */
  [x0, x1].forEach((x, i) => { P(kutu(0.8, 4, 1500, x + (i ? 0.4 : -0.4), -1.9, -120), 0x9C968A); P(kutu(0.12, 0.08, 1500, x + (i ? 0.7 : -0.7), 1.0, -120), 0x5F6A70); });
  P(new THREE.PlaneGeometry(NEHIR.g * 2, 1500).rotateX(-Math.PI / 2).translate(NEHIR.x, -2.6, -120), 0x5F8FA0);

  /* ---- yol ---- */
  { const t = doku(512, 512, (c, w, h) => { c.fillStyle = '#74777A'; c.fillRect(0, 0, w, h); const q = rnd(5); for (let i = 0; i < 9000; i++) { const v = 108 + q() * 22 | 0; c.fillStyle = `rgba(${v},${v + 2},${v + 4},.35)`; c.fillRect(q() * w, q() * h, 2, 2); } c.fillStyle = '#A3A6A3'; [0.035, 0.965].forEach((x) => c.fillRect(x * w - 3, 0, 6, h)); [0.27, 0.73].forEach((x) => c.fillRect(x * w - 2, 0, 4, h * 0.55)); c.fillRect(w / 2 - 5, 0, 3, h); c.fillRect(w / 2 + 3, 0, 3, h); }, true);
    const p = [], n = [], u = [], I = [], tk = Math.round(L / 18); for (let i = 0; i <= N; i++) { const q = nk[i % N]; for (const s of [YG, -YG]) { p.push(q.x + q.dz * s, q.y + 0.02, q.z - q.dx * s); n.push(0, 1, 0); u.push(s > 0 ? 0 : 1, i / N * tk); } if (i < N) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(I); sahne.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }))); }
  for (const q of [1, -1]) {
    /* bariyer (beton, mavi kuşaklı), kaldırım, dış duvar */
    duz.push(serit([[q * YG, 0], [q * (YG + 0.12), 0.34], [q * (YG + 0.2), 0.62], [q * (YG + 0.22), 0.9], [q * (YG + 0.5), 0.9], [q * (YG + 0.62), 0.14]], [0x98958B, 0x7590A3, 0x9D9A90, 0x9D9A90, 0x98958B], -q).toNonIndexed());
    duz.push(serit([[q * (YG + 0.6), 0.14], [q * 12.6, 0.14], [q * 12.6, 'alt']], [0x9A9486, 0x989183], q).toNonIndexed());
  }
  /* köprü korkulukları, ayaklar, kuleler */
  const kopru = []; for (let i = 0; i < N; i++) if (nk[i].y > 0.6) kopru.push(i);
  for (const i of kopru) for (const q of [1, -1]) { const a = nk[i], b = nk[(i + 1) % N], o = q * 12.3, A = V(a.x + a.dz * o, a.y + 1.15, a.z - a.dx * o), B = V(b.x + b.dz * o, b.y + 1.15, b.z - b.dx * o); const d = B.clone().sub(A), u = d.length(); P(kutu(u, 0.1, 0.12).rotateZ(Math.asin(d.y / u)).rotateY(Math.atan2(-d.z, d.x)).translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2), 0x5D7480); if (i % 3 === 0) P(kutu(0.1, 1.1, 0.1).translate(A.x, A.y - 0.55, A.z), 0x5D7480); }
  for (const kz of [0, -240]) { for (const kx of [NEHIR.x - 9, NEHIR.x + 9]) P(kutu(2.4, 7, 22, kx, yukseklik(kx) - 4.8, kz), 0xA39C8E);
    if (kz === 0) { const kx = [NEHIR.x - 15, NEHIR.x + 15], ty = 25; for (const x of kx) { for (const q of [1, -1]) P(kutu(1.6, ty + 3, 1.4, x, (ty - 3) / 2, q * 13.4), 0xC8A088); P(kutu(1.2, 1.4, 27, x, ty - 1, 0), 0xC8A088); }
      const hal = (f, a, b, n) => { for (const q of [13.4, -13.4]) { const pt = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; pt.push(V(x, f(x), q)); } P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), 24, 0.16, 6), 0xB08872); pt.forEach((p, i) => { if (i % 2 && i < n) { const y = yukseklik(p.x) + 0.2; if (p.y - y > 0.5) P(sil(0.05, 0.05, p.y - y, 5).translate(p.x, (p.y + y) / 2, q), 0xB08872); } }); } };
      for (const x of [kx[0] - 48, kx[1] + 48]) for (const q of [13.4, -13.4]) P(kutu(2.2, 1.7, 1.3, x, 0.85, q), 0xA39C8E);   /* halatın bağlandığı beton ayak */
      hal((x) => 8.5 + (ty - 9) * ((x - NEHIR.x) / 15) ** 2, kx[0], kx[1], 8); hal((x) => 0.6 + (ty - 1) * ((x - kx[0] + 48) / 48) ** 1.6, kx[0] - 48, kx[0], 10); hal((x) => 0.6 + (ty - 1) * ((kx[1] + 48 - x) / 48) ** 1.6, kx[1], kx[1] + 48, 10);
    } else for (const q of [1, -1]) { const z = kz + q * 13.2, pt = []; for (let i = 0; i <= 12; i++) { const x = NEHIR.x - 24 + 4 * i; pt.push(V(x, 3 + 12 * Math.sin(i / 12 * Math.PI), z)); } P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), 30, 0.55, 8), 0x4F7F82); pt.forEach((p, i) => { if (i > 0 && i < 12) P(sil(0.09, 0.09, p.y - 3.5, 6).translate(p.x, (p.y + 3.5) / 2, z), 0x6C9698); }); } }

  /* ---- yerleştirme: yola, nehre ve birbirine girmesin ---- */
  const uzak = (x, z) => { let m = 1e9; for (let i = 0; i < N; i += 3) { const d = (nk[i].x - x) ** 2 + (nk[i].z - z) ** 2; if (d < m) m = d; } return Math.sqrt(m); };
  const kule = { x: 14, z: -205, r: 26 }, park = { x: 8, z: -92, a: 62, b: 34 }, TREN = -48, dolu = [];
  const kose = (o, pay = 0) => { const c = Math.cos(o.yon), s = Math.sin(o.yon), w = o.w / 2 + pay, d = o.d / 2 + pay; return [[-w, -d], [w, -d], [w, d], [-w, d]].map(([a, b]) => [o.x + a * c + b * s, o.z - a * s + b * c]); };
  const kesis = (A, B) => { for (const Q of [A, B]) for (let i = 0; i < 2; i++) { const ex = Q[i + 1][0] - Q[i][0], ez = Q[i + 1][1] - Q[i][1], f = (K) => K.map((p) => p[0] * ex + p[1] * ez), a = f(A), b = f(B); if (Math.max(...a) <= Math.min(...b) || Math.max(...b) <= Math.min(...a)) return false; } return true; };
  function bos(o, esik) { const K = kose(o); for (let i = 0; i < 4; i++) { const a = K[i], b = K[(i + 1) % 4], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4); for (let k = 0; k < n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n; if (Math.abs(x - NEHIR.x) < NEHIR.g + 5) return false; if (!o.sokak && Math.abs(z - TREN) < 6) return false; if (Math.hypot(x - kule.x, z - kule.z) < kule.r) return false; if (Math.abs(x - park.x) < park.a && Math.abs(z - park.z) < park.b) return false; if (uzak(x, z) < esik) return false; } } return dolu.every((q) => Math.hypot(q.x - o.x, q.z - o.z) > (q.w + q.d + o.w + o.d) / 2 || !kesis(K, q.K)); }
  const ekle = (o) => { o.K = kose(o); dolu.push(o); return o; };

  /* ---- yan sokaklar: asfalt, park etmiş arabalar ---- */
  const parkli = [];
  for (let s = 40, k = 0; s < L; s += 9) { const p = nokta(s); if (Math.abs(p.eg) > 0.002 || p.y > 0.05) continue; const q = k % 2 ? 1 : -1, u = 46, o = { w: 11, d: u, yon: p.yon, sokak: 1 }, m = yer(s, q * (12.8 + u / 2)); o.x = m.x; o.z = m.z; if (!bos(o, 12.4)) continue; ekle(o); k++; s += 62;
    const k2 = kose(o, 0), g = new THREE.PlaneGeometry(o.w - 3, u).rotateX(-Math.PI / 2); P(yerles(g, o.x, 0.03, o.z, p.yon), 0x7B7E80); for (let i = 0; i < 7; i++) P(yerles(new THREE.PlaneGeometry(0.16, 2.6).rotateX(-Math.PI / 2).translate(0, 0, -u / 2 + 4 + i * 6.4), o.x, 0.05, o.z, p.yon), 0xB9BAB4);
    for (let i = 0; i < 5; i++) for (const t of [-1, 1]) if (r() < 0.62) { const l = -u / 2 + 7 + i * 8, c = Math.cos(p.yon), n = Math.sin(p.yon), a = t * 2.9; parkli.push([o.x + a * c + l * n, o.z - a * n + l * c, p.yon + (t > 0 ? 1 : -1) * Math.PI / 2]); } }

  /* ---- binalar ---- */
  const cephe = [0, 1, 2, 3].map(() => new Kova()), dk = new Kova();
  function bina(o, kat, st, renk, dukkan) {
    renk = esit(renk); ekle(o); const K = o.K, zb = dukkan ? 4.2 : 0.6, H = zb + kat * 3.2, bo = [o.w, o.d, o.w, o.d], v0 = 0, v1 = kat / 2;
    /* K sırası: 0-1 = -z yüzü, 1-2 = +x, 2-3 = +z (yola bakan), 3-0 = -x */
    for (let i = 0; i < 4; i++) { const b = K[i], a = K[(i + 1) % 4], nu = Math.max(1, Math.round(bo[i] / 6)); cephe[st].dort([a[0], zb, a[1]], [b[0], zb, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], [[0, v0], [nu, v0], [nu, v1], [0, v1]], renk); }
    const g = (w, h, d, x, y, z, c) => P(yerles(kutu(w, h, d, x, y, z), o.x, 0, o.z, o.yon), c), kr = new THREE.Color(renk), acik = kr.clone().lerp(new THREE.Color(0xC9C2B2), 0.5), kym = kr.clone().multiplyScalar(0.8);
    g(o.w, zb, o.d, 0, zb / 2, 0, dukkan ? 0x979082 : kym); g(o.w + 0.5, 0.35, o.d + 0.5, 0, H + 0.1, 0, acik); if (dukkan) g(o.w + 0.3, 0.25, o.d + 0.3, 0, zb, 0, acik);
    if (st === 0 && kat < 5 && r() < 0.6) { const h = 2.6, s = new THREE.Shape(); s.moveTo(-o.d / 2 - 0.6, 0); s.lineTo(0, h); s.lineTo(o.d / 2 + 0.6, 0); s.closePath(); P(yerles(new THREE.ExtrudeGeometry(s, { depth: o.w + 0.6, bevelEnabled: false }).translate(0, H + 0.25, -o.w / 2 - 0.3).rotateY(Math.PI / 2), o.x, 0, o.z, o.yon), 0xA8613F); }
    else { g(o.w, 0.9, 0.25, 0, H + 0.5, o.d / 2 - 0.1, acik); g(o.w, 0.9, 0.25, 0, H + 0.5, -o.d / 2 + 0.1, acik); g(0.25, 0.9, o.d, o.w / 2 - 0.1, H + 0.5, 0, acik); g(0.25, 0.9, o.d, -o.w / 2 + 0.1, H + 0.5, 0, acik); g(3, 2.4, 3, (r() - 0.5) * o.w * 0.5, H + 1.2, (r() - 0.5) * o.d * 0.4, 0xAFA999); if (r() < 0.5) P(yerles(sil(0.9, 0.9, 1.8, 14).translate((r() - 0.5) * o.w * 0.6, H + 1.4, 0), o.x, 0, o.z, o.yon), 0x8FA0A8); }
    if (dukkan) { const n = Math.floor(o.w / 8), c = Math.cos(o.yon), s = Math.sin(o.yon), T = (a, y, z) => [o.x + a * c + z * s, y, o.z - a * s + z * c]; for (let i = 0; i < n; i++) { const a = -n * 4 + i * 8 + 0.3, b = a + 7.4, z = o.d / 2 + 0.06, k = (dk.no = ((dk.no === undefined ? 3 : dk.no) + 1) % 10), u = (k % 2) / 2, w = 1 - (Math.floor(k / 2) + 1) / 5; dk.dort(T(a, 0.15, z), T(b, 0.15, z), T(b, 3.95, z), T(a, 3.95, z), [[u, w], [u + 0.5, w], [u + 0.5, w + 0.2], [u, w + 0.2]]); g(7.2, 0.1, 1.3, (a + b) / 2, 2.95, o.d / 2 + 0.65, new THREE.Color(DUKKAN[k][1]).lerp(new THREE.Color(0xA8A092), 0.3)); } }
  }
  for (const q of [1, -1]) for (let s = 4; s < L; s += 2) { const p = nokta(s); if (p.y > 0.02) continue; for (const w of [24, 16, 12]) { const d = 12 + Math.floor(r() * 3) * 2, m0 = nokta(s + w / 2), m = yer(s + w / 2, q * (13 + d / 2)), o = { w, d, x: m.x, z: m.z, yon: m0.yon + (q > 0 ? Math.PI : 0) }; /* +z yüzü yola bakar */
    o.yon = m0.yon + (q > 0 ? 0 : Math.PI); if (!bos(o, 12.5)) continue; const st = [0, 0, 1, 3][Math.floor(r() * 4)]; bina(o, 2 + Math.floor(r() * 5), st, CEPHE[Math.floor(r() * CEPHE.length)], true); s += w - 1; break; } }
  for (let x = -330; x < 450; x += 27) for (let z = -375; z < 130; z += 27) { const o = { w: 16 + Math.floor(r() * 3) * 3, d: 16 + Math.floor(r() * 3) * 3, x: x + r() * 5, z: z + r() * 5, yon: 0 }; if (!bos(o, 20)) continue; const u = uzak(o.x, o.z), y = u > 60 ? 6 + Math.floor(r() * 11) : 4 + Math.floor(r() * 6); bina(o, y, y > 9 ? (r() < 0.7 ? 2 : 1) : [0, 1, 3][Math.floor(r() * 3)], y > 9 ? [0x9DB0BE, 0xA8B4B8, 0xB7B09F, 0x8FA3A8][Math.floor(r() * 4)] : CEPHE[Math.floor(r() * CEPHE.length)], false); }
  /* cephe dokuları: 6 m x 2 kat; camlar duvardan yalnız biraz koyu (hızla geçerken göz yormasın) */
  const cam = (c, x, y, w, h, ek) => { c.fillStyle = '#EFECE5'; c.fillRect(x - 6, y - 6, w + 12, h + 12); const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#CBD3D6'); g.addColorStop(1, '#BAC5CA'); c.fillStyle = g; c.fillRect(x, y, w, h); c.fillStyle = '#E4E0D6'; c.fillRect(x + w / 2 - 2, y, 4, h); if (ek) c.fillRect(x, y + h * 0.35, w, 4); c.fillStyle = '#D5CFC2'; c.fillRect(x - 10, y + h + 6, w + 20, 7); };
  const cp = [(c, w) => { c.fillStyle = '#E6E3DC'; c.fillRect(0, 0, w, w); for (const y of [0, 256]) { for (const x of [66, 322]) { cam(c, x, y + 62, 100, 128, 1); c.fillStyle = '#D2CEC2'; c.fillRect(x - 42, y + 58, 32, 136); c.fillRect(x + 110, y + 58, 32, 136); } } },
    (c, w) => { c.fillStyle = '#E8E5DE'; c.fillRect(0, 0, w, w); for (const y of [0, 256]) { c.fillStyle = '#D9D5CB'; c.fillRect(0, y + 236, w, 20); cam(c, 56, y + 50, 150, 176); cam(c, 330, y + 62, 110, 118, 1); c.fillStyle = '#D6D2C8'; c.fillRect(34, y + 168, 196, 66); c.fillStyle = '#BDBBB2'; for (let i = 0; i < 12; i++) c.fillRect(38 + i * 16, y + 174, 4, 58); c.fillRect(30, y + 164, 204, 7); } },
    (c, w) => { c.fillStyle = '#C9CDCD'; c.fillRect(0, 0, w, w); for (const y of [0, 256]) for (let i = 0; i < 4; i++) { const g = c.createLinearGradient(0, y, 0, y + 256); g.addColorStop(0, '#A6B7C0'); g.addColorStop(1, '#B2C0C7'); c.fillStyle = g; c.fillRect(i * 128 + 7, y + 22, 114, 212); } },
    (c, w) => { c.fillStyle = '#DCD6CB'; c.fillRect(0, 0, w, w); for (let y = 0; y < 512; y += 16) for (let x = 0; x < 544; x += 32) { c.fillStyle = (x * 7 + y * 3) % 5 < 2 ? '#D3CCBF' : '#E0DACF'; c.fillRect(x - (y / 16 % 2) * 16, y, 30, 14); } for (const y of [0, 256]) for (const x of [50, 220, 390]) { cam(c, x, y + 66, 76, 124); c.fillStyle = '#EDE9E0'; c.fillRect(x - 10, y + 48, 96, 14); } }];
  const kareler = []; const bolEkle = (m) => parcala(m.geometry, m.material).forEach((q) => { sahne.add(q); kareler.push(q); });
  cephe.forEach((k, i) => bolEkle(k.ag(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: i === 2 ? 0.4 : 0.9, map: doku(512, 512, cp[i], true), side: THREE.DoubleSide }))));
  bolEkle(dk.ag(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, map: doku(1024, 1280, (c) => DUKKAN.forEach(([ad, renk], k) => { const X = (k % 2) * 512, Y = Math.floor(k / 2) * 256; c.fillStyle = '#989083'; c.fillRect(X, Y, 512, 256); renk = '#' + new THREE.Color(renk).lerp(new THREE.Color(0xA8A092), 0.36).getHexString(); c.fillStyle = renk; c.fillRect(X + 8, Y + 6, 496, 60); c.fillStyle = '#E6E1D3'; c.font = '900 44px ' + YAZI; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ad, X + 256, Y + 38, 470); for (const [x, w] of [[16, 196], [300, 196]]) { const g = c.createLinearGradient(X + x, Y + 80, X + x + w, Y + 220); g.addColorStop(0, '#8E9CA3'); g.addColorStop(1, '#84929A'); c.fillStyle = g; c.fillRect(X + x, Y + 80, w, 140); c.fillStyle = renk; c.globalAlpha = 0.3; for (let i = 0; i < 4; i++) c.fillRect(X + x + 14 + i * 46, Y + 176 - (i * 37 + k * 13) % 26, 30, 44 + (i * 37 + k * 13) % 26); c.globalAlpha = 1; } c.fillStyle = '#96826C'; c.fillRect(X + 220, Y + 80, 72, 176); c.fillStyle = '#8E9CA3'; c.fillRect(X + 230, Y + 92, 52, 96); })) })));

  /* ---- ağaç, lamba, seyirci, park, kule, dönme dolap ---- */
  const agac = (x, z, b, y = 0.1) => { P(sil(0.12 * b, 0.17 * b, 2.2 * b, 7).translate(x, y + 1.1 * b, z), 0x8A7358); const t = [0x88A86C, 0x92B073, 0x80A067][Math.floor(r() * 3)]; [[0, 3.3, 0, 1.45], [0.7, 2.8, 0.3, 1.0], [-0.6, 2.9, -0.4, 1.05], [0.1, 2.7, -0.8, 0.9]].forEach(([a, h, c, q]) => P(new THREE.IcosahedronGeometry(q * b, 1).translate(x + a * b, y + h * b, z + c * b), t)); };
  for (let s = 6, i = 0; s < L; s += 21, i++)   /* 21 m: hızlıyken bile saniyede en çok 2 ağaç geçer */ for (const q of [1, -1]) { const p = yer(s + (q > 0 ? 0 : 10), q * 11.4); if (i % 3 === 0) { P(sil(0.08, 0.12, 7, 8).translate(p.x, p.y + 3.6, p.z), 0x86929A); P(yerles(kutu(0.14, 0.12, 2.6, 0, 7.05, q * 1.2), p.x, p.y, p.z, p.yon), 0x86929A); P(yerles(kutu(0.4, 0.12, 0.9, 0, 7.0, q * 2.4), p.x, p.y, p.z, p.yon), 0xE2DCC4); } else if (p.y < 0.03) agac(p.x, p.z, 0.8 + r() * 0.25, 0.14); }
  const GIYSI = [0xB5563F, 0x4C7396, 0xC49A3F, 0x5F8558, 0x8C6A84, 0xC2BBA9, 0x4F5D66], TEN = [0xD9A883, 0xC08D67, 0xE3B996], SAC = [0x5A4334, 0x3F3833, 0x9A7447];
  function kisi(x, y, z, yon, b) { const g = [], a = (q, c) => g.push(renkle(q, c)), gy = '#' + new THREE.Color(GIYSI[Math.floor(r() * 7)]).lerp(new THREE.Color(0x9A9486), 0.3).getHexString(); a(new THREE.CapsuleGeometry(0.17, 0.42, 3, 8).translate(0, 1.12, 0), gy); [-1, 1].forEach((q) => { a(new THREE.CapsuleGeometry(0.075, 0.62, 2, 6).translate(0, 0.42, q * 0.1), 0x7A8490); const u = r() < 0.4; a(new THREE.CapsuleGeometry(0.055, 0.46, 2, 6).translate(0, -0.24, 0).rotateX(q * (u ? -2.6 : -0.2)).translate(0, 1.34, q * 0.22), gy); }); const t = TEN[Math.floor(r() * 3)]; a(new THREE.SphereGeometry(0.13, 10, 8).translate(0, 1.6, 0), t); a(new THREE.SphereGeometry(0.14, 10, 6, 0, 6.3, 0, 1.6).translate(-0.015, 1.63, 0), SAC[Math.floor(r() * 3)]); const m = birlestirG(g); m.scale(b, b, b); duz.push(m.rotateY(yon).translate(x, y, z)); }
  [[-34, 60, 24], [330, 372, 14], [560, 600, 14], [840, 880, 7], [1080, 1110, 12]].forEach(([a, b, n]) => { for (let i = 0; i < n; i++) { const q = r() < 0.5 ? 1 : -1, p = yer(a + (b - a) * r(), q * (9.9 + r() * 1.2)); kisi(p.x, p.y + 0.14, p.z, p.yon + (q > 0 ? -1 : 1) * Math.PI / 2, r() < 0.35 ? 0.72 + r() * 0.1 : 0.96 + r() * 0.1); } });
  P(new THREE.PlaneGeometry(park.a * 2 - 4, park.b * 2 - 4).rotateX(-Math.PI / 2).translate(park.x, 0.05, park.z), 0x7A9163); P(new THREE.CircleGeometry(13, 40).rotateX(-Math.PI / 2).translate(park.x - 34, 0.09, park.z + 4), 0x7FA3AE); P(new THREE.PlaneGeometry(park.a * 2 - 6, 3).rotateX(-Math.PI / 2).translate(park.x, 0.08, park.z + 22), 0xA59C86);
  for (let i = 0; i < 46; i++) { const x = park.x + (r() * 2 - 1) * (park.a - 6), z = park.z + (r() * 2 - 1) * (park.b - 6); if (Math.hypot(x - park.x + 34, z - park.z - 4) < 15 || Math.abs(x - park.x - 14) < 21 && Math.abs(z - park.z) < 8 || Math.abs(z - park.z - 22) < 3) continue; agac(x, z, 1 + r() * 0.5); }
  /* taş kule */
  P(sil(7, 7.8, 34, 28).translate(kule.x, 17, kule.z), 0xBFAE8E); P(sil(8, 7, 2, 28).translate(kule.x, 35, kule.z), 0xAE9C7C); P(sil(6.4, 6.4, 6, 28).translate(kule.x, 39, kule.z), 0xC7B797); P(sil(0.2, 7.6, 13, 28).translate(kule.x, 48.5, kule.z), 0x66808C); P(sil(0.12, 0.12, 4, 6).translate(kule.x, 56, kule.z), 0xC9A24A); for (let k = 0; k < 4; k++) for (let i = 0; i < 10; i++) P(kutu(0.5, 1.9, 1.0, 7.45 - k * 0.12, 0, 0).rotateY(i * Math.PI / 5 + k * 0.3).translate(kule.x, 7 + k * 7.4, kule.z), 0x6F6A5E); for (let i = 0; i < 12; i++) P(kutu(0.3, 2.6, 1.3, 6.35, 0, 0).rotateY(i * Math.PI / 6).translate(kule.x, 39, kule.z), 0x6F6A5E);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; agac(kule.x + Math.cos(a) * 18, kule.z + Math.sin(a) * 18, 1.1); }
  /* dönme dolap */
  const dolap = new THREE.Group(), kab = []; { const g = [], R = 15; [-1.1, 1.1].forEach((z) => { g.push(renkle(new THREE.TorusGeometry(R, 0.2, 6, 48).translate(0, 0, z), 0xAFB4B0)); for (let i = 0; i < 12; i++) g.push(renkle(kutu(R, 0.14, 0.14, R / 2, 0, z).rotateZ(i * Math.PI / 6), 0xB4AEA0)); }); g.push(renkle(sil(0.8, 0.8, 3.4, 16).rotateX(Math.PI / 2), 0xB5563F)); dolap.add(new THREE.Mesh(birlestirG(g), mat)); for (let i = 0; i < 12; i++) { const k = new THREE.Mesh(birlestirG([renkle(sil(1.05, 0.8, 1.2, 12).translate(0, -1.7, 0), GIYSI[i % 5]), renkle(new THREE.ConeGeometry(1.3, 0.7, 12).translate(0, 0, 0), GIYSI[i % 5]), renkle(kutu(0.08, 1.4, 0.08, 0.7, -0.7, 0), 0x8A9298), renkle(kutu(0.08, 1.4, 0.08, -0.7, -0.7, 0), 0x8A9298)]), mat); dolap.add(k); kab.push(k); } dolap.position.set(park.x + 14, 18.5, park.z); sahne.add(dolap); [-1, 1].forEach((q) => [-1, 1].forEach((t) => P(kutu(0.5, 20, 0.5).rotateZ(t * 0.36).translate(park.x + 14 + t * 3.4, 9.3, park.z + q * 2.1), 0x8E9AA0))); }

  /* ---- yolun üstünden geçen tren hattı ---- */
  P(kutu(1100, 1.1, 6.4, 50, 8.4, TREN), 0xA3AAAA); P(new THREE.PlaneGeometry(1100, 6.4).rotateX(Math.PI / 2).translate(50, 7.83, TREN), 0xE6ECEC); [-3.1, 3.1].forEach((z) => P(kutu(1100, 0.8, 0.2, 50, 9.3, TREN + z), 0xA3AAAA)); for (let x = -450; x < 560; x += 14) if (Math.abs(x - NEHIR.x) > NEHIR.g + 3 && uzak(x, TREN) > 11) P(sil(0.9, 0.9, 8, 14).translate(x, 4, TREN), 0xA39C8E);
  const tren = new THREE.Group(); { const g = []; for (let i = 0; i < 4; i++) { const x = -i * 17; g.push(renkle(kutu(16.4, 3.0, 2.9, x, 1.9, 0), 0xD8D3C6), renkle(kutu(16.42, 0.5, 2.94, x, 1.0, 0), 0x3F7D86), renkle(kutu(14.6, 1.05, 2.96, x, 2.4, 0), 0x66757F), renkle(kutu(15.6, 0.3, 2.4, x, 3.5, 0), 0xB5B0A4)); for (const q of [-6, 6]) g.push(renkle(kutu(2.4, 0.5, 2.2, x + q, 0.25, 0), 0x55595D)); } tren.add(new THREE.Mesh(birlestirG(g), mat)); tren.position.set(0, 8.95, TREN); sahne.add(tren); }

  /* ---- başlangıç / bitiş kapısı ve trafik ışığı ---- */
  { const p = nokta(0); for (const q of [1, -1]) P(kutu(0.7, 8, 0.7, p.x, 4, p.z + q * 9.6), 0x8CA7B7); const t = doku(1024, 128, (c, w, h) => { c.fillStyle = '#8CA7B7'; c.fillRect(0, 0, w, h); c.fillStyle = '#48677E'; c.font = '900 84px ' + YAZI; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BAŞLANGIÇ  •  BİTİŞ', w / 2, h / 2 + 5, 960); }), b = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.3, 19.9), [new THREE.MeshStandardMaterial({ map: t }), new THREE.MeshStandardMaterial({ map: t }), ...[0, 0, 0, 0].map(() => new THREE.MeshStandardMaterial({ color: 0x8CA7B7 }))]); b.position.set(p.x, 7.4, p.z); sahne.add(b);
    /* damalı çizgi: gri tonlarda, iki sıra */
    for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) P(new THREE.PlaneGeometry(0.98, 0.98).rotateX(-Math.PI / 2).translate(p.x - 0.5 + j, 0.04, -7.5 + i), (i + j) % 2 ? 0xC4C2BA : 0x6A6D70); }
  const isikM = [0, 1, 2].map(() => new THREE.MeshStandardMaterial({ color: 0x4A4F54, roughness: 0.4 })); { const p = nokta(0); P(kutu(0.5, 0.95, 3.2, p.x - 0.1, 5.7, p.z), 0x33383D); isikM.forEach((m, i) => { const b = new THREE.Mesh(sil(0.36, 0.36, 0.2, 24).rotateZ(Math.PI / 2), m); b.position.set(p.x - 0.38, 5.7, p.z + (i - 1) * 1.0); sahne.add(b); }); }

  /* ---- viraj okları: dönüşün dış tarafında, dönülecek yönü gösterir ---- */
  { const t = [1, -1].map((q) => new THREE.MeshStandardMaterial({ map: doku(256, 128, (c, w, h) => { c.fillStyle = '#7393A8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#BFC7C6'; c.lineWidth = 20; c.lineJoin = 'miter'; for (const x of [58, 128, 198]) { c.beginPath(); c.moveTo(x + q * 18, 24); c.lineTo(x - q * 18, 64); c.lineTo(x + q * 18, 104); c.stroke(); } }), roughness: 0.8 }));   /* q=1: sola ok */
    for (let i = 0; i < N; i++) { const a = nk[i].eg, b = nk[(i + N - 6) % N].eg; if (Math.abs(a) > 0.012 && Math.abs(b) <= 0.012) { let j = i; while (Math.abs(nk[j % N].eg) > 0.012) j++; const q = Math.sign(nk[(i + 6) % N].eg); for (let s = i + 9; s < j + 2; s += 21) { const p = yer(s * ds, -q * 8.95), bk = nokta((s - 24) * ds), m = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.5), t[q > 0 ? 0 : 1]); m.position.set(p.x, p.y + 1.75, p.z); m.lookAt(bk.x, p.y + 1.75, bk.z); sahne.add(m); { const g = yer(s * ds, -q * 9.02), f = nokta(s * ds); P(sil(0.05, 0.05, 1.7, 6).translate(g.x + f.dx * 0.09, p.y + 0.95, g.z + f.dz * 0.09), 0x86929A); } } i = j + 5; } } }
  /* bulutlar */
  for (let i = 0; i < 11; i++) { const a = r() * 6.28, x = 60 + Math.cos(a) * (260 + r() * 160), z = -120 + Math.sin(a) * (260 + r() * 160), y = 130 + r() * 60, g = []; for (let k = 0; k < 5; k++) g.push(renkle(new THREE.IcosahedronGeometry(10 + r() * 9, 2).scale(1.6, 0.5, 1).translate(x + (k - 2) * 15, y + r() * 5, z + r() * 12), 0xC4D0D6)); const m = new THREE.Mesh(birlestirG(g), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: false })); sahne.add(m); }
  /* park etmiş arabalar */
  { const renk = [0xB9BDBE, 0x5F7F96, 0x9C5546, 0x7C8B72, 0xC7B48A], tip = ['hatch', 'sedan', 'klasik'], hz = []; for (let i = 0; i < 5; i++) { const k = arabaYap({ id: 'p', tip: tip[i % 3], renk: renk[i], renk2: renk[i], sade: 1 }), g = []; k.kok.updateMatrixWorld(true); k.kok.traverse((m) => { if (m.isMesh && m.geometry.attributes.color) { g.push(m.geometry.clone().applyMatrix4(m.matrixWorld)); } }); g.forEach((q) => Object.keys(q.attributes).forEach((a) => { if (!['position', 'normal', 'color'].includes(a)) q.deleteAttribute(a); })); hz.push(birlestirG(g)); }
    const L0 = new Map(); parkli.forEach((p, i) => { const t = (i * 7 + 3) % 5, ad = t + ',' + Math.floor(p[0] / KARE) + ',' + Math.floor(p[1] / KARE); if (!L0.has(ad)) L0.set(ad, { t, l: [] }); L0.get(ad).l.push(p); }); L0.forEach(({ t: i, l }) => { const im = new THREE.InstancedMesh(hz[i], M({ roughness: 0.45 }), l.length), m = new THREE.Matrix4(); l.forEach((p, j) => { m.makeRotationY(p[2]).setPosition(p[0], 0.05, p[1]); im.setMatrixAt(j, m); }); im.computeBoundingSphere(); sahne.add(im); }); }
  bolEkle(new THREE.Mesh(birlestirG(duz.map((g) => { Object.keys(g.attributes).forEach((a) => { if (!['position', 'normal', 'color'].includes(a)) g.deleteAttribute(a); }); return g.index ? g.toNonIndexed() : g; })), mat)); duz.length = cephe.length = 0;
  sahne.traverse((o) => { if (o !== dolap && o !== tren && !kab.includes(o)) { o.updateMatrix(); } });

  /* ---------- yarış nesneleri ---------- */
  const golgeT = doku(128, 64, (c, w, h) => { const g = c.createRadialGradient(64, 32, 6, 64, 32, 62); c.save(); g.addColorStop(0, 'rgba(30,34,40,.62)'); g.addColorStop(0.55, 'rgba(30,34,40,.42)'); g.addColorStop(1, 'rgba(30,34,40,0)'); c.translate(0, 16); c.scale(1, 0.5); c.fillStyle = g; c.fillRect(0, -40, w, 160); c.restore(); });
  const golgeM = new THREE.MeshBasicMaterial({ map: golgeT, transparent: true, depthWrite: false, toneMapped: false }), golgeG = new THREE.PlaneGeometry(5.8, 3.6).rotateX(-Math.PI / 2);
  const altinG = birlestirG([renkle(sil(0.62, 0.62, 0.13, 28).rotateX(Math.PI / 2), 0xC99A35), renkle(sil(0.44, 0.44, 0.17, 24).rotateX(Math.PI / 2), 0xD9AE52)]), altinM = M({ roughness: 0.32, metalness: 0.4 });
  const dubaG = birlestirG([renkle(kutu(0.62, 0.06, 0.62, 0, 0.03, 0), 0xB4552F), renkle(sil(0.05, 0.23, 0.72, 14).translate(0, 0.4, 0), 0xCB6536), renkle(sil(0.118, 0.17, 0.2, 14).translate(0, 0.42, 0), 0xDDD6C6)]);
  const okM = new THREE.MeshStandardMaterial({ roughness: 0.8, map: doku(256, 192, (c, w, h) => { c.fillStyle = '#6D949E'; c.fillRect(0, 0, w, h); c.strokeStyle = '#93B4BB'; c.lineWidth = 22; for (const x of [50, 120, 190]) { c.beginPath(); c.moveTo(x - 24, 26); c.lineTo(x + 28, 96); c.lineTo(x - 24, 166); c.stroke(); } }) });
  let grup = null, Y = null, A = [], aIm, dIm, saat = 0, W = 1, H = 1; const kam = [0, 1].map(() => { const k = new THREE.PerspectiveCamera(62, 1, 0.4, 800); k.h = { yon: 0, x: 0, y: 0, z: 0, ilk: true }; return k; });
  const hazirArac = {}; ARABA.forEach((k) => { hazirArac[k.id] = arabaYap(k); });
  /* oyuncunun boyadığı araba (k.gor = kimlik|renk): son birkaçı saklanır, kullanılmayan bellekten silinir */
  const boyaliArac = {};
  function aracAl(k) { return k.gor ? boyaliArac[k.gor] || (boyaliArac[k.gor] = arabaYap(k)) : hazirArac[k.id]; }
  function boyaBuda(en) { const l = Object.keys(boyaliArac).filter((n) => !boyaliArac[n].kok.parent); l.slice(0, Math.max(0, l.length - en)).forEach((n) => { const m = boyaliArac[n]; m.kok.traverse((q) => { if (q.isMesh) q.geometry.dispose(); }); m.alev.children[0].material.dispose(); delete boyaliArac[n]; }); }
  function etiket(ad, renk) { const m = new THREE.SpriteMaterial({ map: doku(256, 64, (c) => { c.font = '900 38px ' + YAZI; const w = Math.min(244, c.measureText(ad).width + 34); c.fillStyle = renk; c.beginPath(); if (c.roundRect) c.roundRect(128 - w / 2, 6, w, 52, 18); else c.rect(128 - w / 2, 6, w, 52); c.fill(); c.fillStyle = '#F6F2E6'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ad, 128, 34, 214); }), depthWrite: false, toneMapped: false, transparent: true }), s = new THREE.Sprite(m); s.scale.set(3.0, 0.75, 1); return s; }
  function temizle() { if (!grup) return; sahne.remove(grup); A.forEach((a) => { a.et.material.map.dispose(); a.et.material.dispose(); }); aIm.dispose(); dIm.dispose(); grup = null; }
  function kur(y) {
    temizle(); Y = y; grup = new THREE.Group(); sahne.add(grup);
    const sayac = {}; A = Y.A.map((a) => { const n = sayac[a.araba.gor || a.araba.id] = (sayac[a.araba.gor || a.araba.id] || 0) + 1, m = n > 1 ? arabaYap(a.araba) : aracAl(a.araba), et = etiket(a.ad, a.no === 0 ? '#A8482F' : a.no === 1 ? '#3F6CA6' : '#6B7A84'), gl = new THREE.Mesh(golgeG, golgeM); m.kok.visible = true; gl.renderOrder = 1; grup.add(m.kok, et, gl); return { a, m, et, gl, yat: 0 }; });
    aIm = new THREE.InstancedMesh(altinG, altinM, Y.esya.altin.length); dIm = new THREE.InstancedMesh(dubaG, mat, Y.esya.duba.length); aIm.frustumCulled = dIm.frustumCulled = false; grup.add(aIm, dIm);
    Y.esya.ok.forEach((o) => { const g = new THREE.PlaneGeometry(o.b, o.g * 2).rotateX(-Math.PI / 2), m = new THREE.Mesh(g, okM); const e = Math.asin(kis((nokta(o.s + 2).y - nokta(o.s - 2).y) / 4)); m.rotation.set(0, o.yon, e, 'YZX'); m.position.set(o.x, o.y + 0.06, o.z); grup.add(m); });
    kam.forEach((k) => { k.h.ilk = true; }); isik(0); boyaBuda(2);
  }
  /* trafik ışığı: sırayla yanar, sonra hepsi yeşil kalır */
  function isik(n) { isikM.forEach((m, i) => { m.color.set(n === 4 ? 0x6FA873 : i < n ? 0xC98A3C : 0x4A4F54); m.emissive.set(n === 4 ? 0x2E5C34 : i < n ? 0x6A4216 : 0); }); }
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), YU = V(0, 1, 0), BIR = V(1, 1, 1), SIF = V(0, 0, 0), eu = new THREE.Euler();
  function guncelle(dt) {
    saat += dt; dolap.rotation.z = saat * 0.05; kab.forEach((k, i) => { const a = i * Math.PI / 6; k.position.set(Math.cos(a) * 15, Math.sin(a) * 15, 0); k.rotation.z = -dolap.rotation.z; }); tren.position.x = -520 + ((saat * 14 + 380) % 1150);
    if (!Y) return;
    for (const o of A) { const a = o.a, m = o.m, eg = Math.atan2(nokta(a.il + 1.3).y - nokta(a.il - 1.3).y, 2.6) * Math.cos(sar(a.yon - nokta(a.il).yon)); m.kok.position.set(a.x, a.y + 0.02, a.z); m.kok.rotation.set(0, a.yon, eg, 'YZX'); o.yat += (kis(a.don * a.v / 40, -1, 1) * 0.05 - o.yat) * Math.min(1, 8 * dt); m.govde.rotation.x = o.yat; m.tk.forEach((t) => { t.rotation.z -= a.v * dt / m.R; }); m.on.forEach((t) => { t.rotation.y = a.dir * 0.42; });
      const n = a.nitT > 0 || a.okT > 0 ? 1 : 0; o.nt = (o.nt || 0) + (n - (o.nt || 0)) * Math.min(1, 5 * dt); m.alev.visible = o.nt > 0.05; m.alev.scale.set(o.nt, 1, 1); o.et.position.set(a.x, a.y + 2.75, a.z); o.gl.position.set(a.x, a.y + 0.05, a.z); o.gl.rotation.set(0, a.yon, eg, 'YZX'); }
    Y.esya.altin.forEach((o, i) => { const g = o.bek > 0 ? kis(1 - (9 - o.bek) * 5, 0, 1) : 1; o.gr = o.bek > 0 && o.bek < 8 ? 0 : g; if (!o.gr) m4.compose(SIF.set(o.x, -9, o.z), q4.identity(), V(0.001, 0.001, 0.001)); else m4.compose(SIF.set(o.x, o.y + 0.95 + (1 - g) * 1.6, o.z), q4.setFromAxisAngle(YU, o.yon + Math.PI / 2 + Math.sin(saat * 1.4) * 0.5), BIR.setScalar(g)); aIm.setMatrixAt(i, m4); }); BIR.setScalar(1); aIm.instanceMatrix.needsUpdate = true;
    Y.esya.duba.forEach((o, i) => { let x = o.x, y = o.y + 0.02, z = o.z, a = 0; if (o.bek > 0) { const t = Math.min(1.1, 12 - o.bek), u = Math.max(0, 5.2 * t - 6 * t * t); x += o.vx * t * 0.55; z += o.vz * t * 0.55; y += u; a = Math.min(1.5, t * 2.6); if (o.bek < 0.4 || t >= 1.1 && 12 - o.bek > 2.6) y = -9; } m4.compose(SIF.set(x, y + (a > 1.4 ? 0.2 : 0), z), q4.setFromEuler(eu.set(0, o.yon, -a)), BIR); dIm.setMatrixAt(i, m4); }); dIm.instanceMatrix.needsUpdate = true;
  }
  /* arkadan izleyen kamera: arabadan biraz geç döner, titremez */
  function kamera(i, a, dt, dar) {
    const k = kam[i], h = k.h, y = a.gidis, uz = dar ? 8.4 : 7.6, yk = dar ? 3.5 : 3.15; if (h.ilk) { h.yon = a.yon; h.y = a.y; h.ilk = false; }
    h.yon = sar(h.yon + sar(y - h.yon) * Math.min(1, 2.7 * dt)); h.y += (a.y - h.y) * Math.min(1, 6 * dt);
    const c = Math.cos(h.yon), s = Math.sin(h.yon), on = nokta(a.il + 12).y; k.position.set(a.x - c * uz, Math.max(h.y, nokta(a.il - uz).y) + yk, a.z + s * uz); k.lookAt(a.x + c * 7, h.y * 0.5 + on * 0.5 + 1.1, a.z - s * 7);
  }
  const KAL = [1.4, 1.2, 1.0, 0.85, 0.7]; let kal = 0, say = 0, top = 0;
  function kalite() { cizer.setPixelRatio(Math.min(window.devicePixelRatio || 1, KAL[kal])); cizer.setSize(W, H, false); }
  function olc(dt) { say++; top += dt; if (say < 90) return; const o = top / say; say = 0; top = 0; if (o > 0.024 && kal < KAL.length - 1) { kal++; kalite(); } }
  function boyut(w, h) { W = w; H = h; kalite(); }
  const sis = (k) => kareler.forEach((m) => { m.visible = m.geometry.boundingBox.distanceToPoint(k.position) < 560; });   /* 560 m ve ötesi tamamen sis */
  function ciz(dt, oy, bekle) {
    guncelle(dt); cizer.setScissorTest(false);
    if (bekle || !Y || !oy.length) { const k = kam[0], a = 0.5 + Math.sin(saat * 0.05) * 0.35; k.aspect = W / H; k.fov = 50; k.updateProjectionMatrix(); const p = nokta(-14); k.position.set(p.x + 16 * Math.cos(a), 4.2, p.z + 6.6 * Math.sin(a) + 1); k.lookAt(p.x - 7, 1.4, p.z); A.forEach((o) => { o.et.visible = false; }); A.forEach((o) => { o.m.kok.visible = o.gl.visible = true; }); cizer.setViewport(0, 0, W, H); sis(k); cizer.render(sahne, k); k.h.ilk = true; return; }
    const iki = oy.length > 1, yan = W >= H; cizer.setScissorTest(iki);
    oy.forEach((a, i) => { const k = kam[i], w = iki && yan ? W / 2 : W, h = iki && !yan ? H / 2 : H, x = iki && yan ? i * W / 2 : 0, y = iki && !yan ? (1 - i) * H / 2 : 0; k.aspect = w / h; k.fov = k.aspect < 1 ? 70 : 60; k.updateProjectionMatrix(); kamera(i, a, dt, iki); A.forEach((o) => { const u = Math.hypot(k.position.x - o.a.x, k.position.z - o.a.z); o.m.kok.visible = o.gl.visible = o.a === a || u > 5.2; /* kameranın dibinden geçen araba çizilmez, göz önünde titreşmesin */ o.et.visible = o.a !== a && u > 11 && u < 75; o.et.material.opacity = kis((u - 11) / 5, 0, 1); }); cizer.setViewport(x, y, w, h); cizer.setScissor(x, y, w, h); sis(k); cizer.render(sahne, k); });
    cizer.setScissorTest(false);
  }
  /* araba kartlarının resimleri */
  let resimS = null;
  function resimSahne() { if (resimS) return resimS; const s = new THREE.Scene(); s.environment = sahne.environment; s.environmentIntensity = 0.55; s.background = new THREE.Color(0xDAD6CA); s.add(new THREE.HemisphereLight(0xffffff, 0xB0A890, 2)); const g = new THREE.DirectionalLight(0xffffff, 2); g.position.set(4, 7, 6); s.add(g); const k = new THREE.PerspectiveCamera(26, 1.8, 0.5, 50); k.position.set(6.6, 3.0, 7.2); k.lookAt(0, 0.6, 0); const gl = new THREE.Mesh(golgeG, golgeM); gl.position.y = 0.01; s.add(gl); return resimS = { s, k }; }
  function resim(l) { const { s, k } = resimSahne(), R = {}; cizer.setPixelRatio(1); cizer.setSize(432, 240, false); cizer.setScissorTest(false); cizer.setViewport(0, 0, 432, 240);
    l.forEach((a) => { const m = aracAl(a), ust = m.kok.parent; s.add(m.kok); m.kok.visible = true; m.kok.position.set(0, 0, 0); m.kok.rotation.set(0, 0, 0); m.govde.rotation.x = 0; m.alev.visible = false; m.on.forEach((t) => { t.rotation.y = 0.3; }); cizer.render(s, k); const c = document.createElement('canvas'); c.width = 432; c.height = 240; c.getContext('2d').drawImage(kanvas, 0, 0); R[a.id] = c; m.on.forEach((t) => { t.rotation.y = 0; }); s.remove(m.kok); if (ust) ust.add(m.kok); }); kalite(); boyaBuda(4); return R; }
  return { kur, ciz, boyut, olc, isik, resimler: () => resim(ARABA), resim, cizer, sahne, kam, bilgi: () => cizer.info.render };
}
