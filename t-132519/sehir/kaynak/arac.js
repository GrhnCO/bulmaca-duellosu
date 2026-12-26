/* Şehir Yarışı: araba modelleri. Hazır model yok, hepsi kodla çizilir. x ileri, y yukarı, z yan. Ölçüler metre ve gerçek boyda. */
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const M = (o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: 0xffffff, vertexColors: true, roughness: 0.85, metalness: 0 }, o));
export function renkle(g, renk) { g = g.index ? g.toNonIndexed() : g; Object.keys(g.attributes).forEach((a) => { if (a !== 'position' && a !== 'normal') g.deleteAttribute(a); }); g.clearGroups(); const c = new THREE.Color(renk), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }
export const birlestirG = mergeGeometries;
const yum = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
let SADE = false; const yk = (w, h, d, r = 0.05) => SADE ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const sil = (r1, r2, h, s = 16) => new THREE.CylinderGeometry(r1, r2, h, s);

const MAT = { boya: M({ roughness: 0.24, metalness: 0.12 }), mat: M({ roughness: 0.7 }), cam: M({ roughness: 0.08, metalness: 0.25 }) };
const CAM = 0x5B707E, KOYU = 0x54585E, GRI = 0x9AA1A7, FAR = 0xF3EFD8, STOP = 0xA8372F, LASTIK = 0x676A6F;

/* yan görünüş çizgisi: [x,y] düz, [kx,ky,x,y] yuvarlak */
function cizgi(s, n) { n.forEach((p) => (p.length === 2 ? s.lineTo(p[0], p[1]) : s.quadraticCurveTo(p[0], p[1], p[2], p[3]))); }
function kalin(s, gen, pah) { return new THREE.ExtrudeGeometry(s, { depth: gen - 2 * pah, bevelEnabled: pah > 0, bevelThickness: pah, bevelSize: pah, bevelOffset: -pah, bevelSegments: SADE ? 1 : 2, curveSegments: SADE ? 5 : 9 }).translate(0, 0, -gen / 2 + pah); }

/* her tip: boy, dingil arası, teker yarıçapı, genişlik; ust: arkadan öne kaporta çizgisi; kabin: arkadan öne cam-tavan; omuz: kabinin oturduğu yükseklik */
const TIP = {
  hatch:  { wb: 2.45, R: 0.34, gen: 1.78, alt: 0.24, b0: -1.98, b1: 1.98, kut: 0.16, ust: [[-2.0, 0.62], [-1.99, 0.95, -1.8, 0.98], [0.75, 0.96], [1.75, 0.86, 1.92, 0.66], [2.02, 0.5, 1.98, 0.3]], kabin: [[-1.9, 0.94], [-1.62, 1.46, -1.25, 1.49], [-0.4, 1.53, 0.12, 1.45], [0.6, 1.3, 1.08, 0.93]], cam: [[-1.48, 1.0], [-1.34, 1.36, -1.12, 1.38], [-0.4, 1.42, 0.06, 1.36], [0.4, 1.24, 0.78, 1.0]], bol: -0.42 },
  sedan:  { wb: 2.75, R: 0.33, gen: 1.8, alt: 0.24, b0: -2.3, b1: 2.25, kut: 0.16, ust: [[-2.32, 0.6], [-2.32, 0.92, -2.15, 0.96], [-1.3, 0.98], [0.8, 0.95], [2.0, 0.86, 2.2, 0.66], [2.29, 0.5, 2.25, 0.3]], kabin: [[-1.62, 0.95], [-1.1, 1.42, -0.8, 1.45], [-0.2, 1.48, 0.22, 1.42], [0.7, 1.26, 1.15, 0.92]], cam: [[-1.22, 1.0], [-0.92, 1.34, -0.7, 1.35], [-0.2, 1.38, 0.16, 1.33], [0.5, 1.22, 0.86, 1.0]], bol: -0.24 },
  jip:    { wb: 2.6, R: 0.42, gen: 1.86, alt: 0.4, b0: -2.05, b1: 2.05, kut: 0.06, ust: [[-2.08, 0.8], [-2.08, 1.12, -2.0, 1.14], [0.75, 1.13], [1.85, 1.08, 1.98, 1.0], [2.1, 0.8, 2.06, 0.5]], kabin: [[-2.0, 1.1], [-1.98, 1.78, -1.86, 1.82], [-0.4, 1.86, 0.28, 1.82], [0.42, 1.78, 0.72, 1.1]], cam: [[-1.8, 1.2], [-1.79, 1.66, -1.72, 1.68], [-0.4, 1.7, 0.2, 1.68], [0.3, 1.6, 0.5, 1.2]], bol: -0.68 },
  spor:   { wb: 2.6, R: 0.34, gen: 1.86, alt: 0.2, b0: -2.12, b1: 2.18, kut: 0.2, ust: [[-2.16, 0.6], [-2.18, 0.9, -1.98, 0.93], [-1.2, 0.9], [0.55, 0.84], [1.8, 0.76, 2.12, 0.54], [2.24, 0.4, 2.18, 0.26]], kabin: [[-1.86, 0.88], [-1.0, 1.24, -0.62, 1.27], [-0.25, 1.29, 0.0, 1.22], [0.5, 1.06, 0.98, 0.8]], cam: [[-1.12, 0.94], [-0.8, 1.15, -0.55, 1.17], [-0.25, 1.19, -0.04, 1.13], [0.3, 1.04, 0.62, 0.88]], bol: 9 },
  klasik: { wb: 2.4, R: 0.35, gen: 1.7, alt: 0.26, b0: -1.95, b1: 1.95, kut: 0.24, ust: [[-2.0, 0.45], [-1.98, 0.9, -1.5, 1.0], [-0.6, 0.98], [0.7, 0.98], [1.55, 1.0, 1.82, 0.72], [2.0, 0.5, 1.95, 0.32]], kabin: [[-1.72, 0.92], [-1.3, 1.44, -0.6, 1.5], [-0.1, 1.53, 0.28, 1.42], [0.5, 1.3, 0.74, 0.94]], cam: [[-1.18, 1.02], [-0.92, 1.34, -0.55, 1.37], [-0.12, 1.4, 0.18, 1.32], [0.34, 1.24, 0.5, 1.02]], bol: -0.36 },
  super:  { wb: 2.7, R: 0.35, gen: 1.96, alt: 0.17, b0: -2.2, b1: 2.28, kut: 0.24, ust: [[-2.24, 0.58], [-2.26, 0.86, -2.1, 0.9], [-1.0, 0.92], [0.5, 0.76], [2.0, 0.6, 2.24, 0.42], [2.34, 0.32, 2.28, 0.22]], kabin: [[-1.9, 0.86], [-0.9, 1.12, -0.42, 1.15], [-0.1, 1.16, 0.16, 1.1], [0.75, 0.94, 1.32, 0.68]], cam: [[-0.8, 0.94], [-0.55, 1.04, -0.36, 1.06], [-0.1, 1.08, 0.12, 1.02], [0.45, 0.94, 0.8, 0.8]], bol: 9 },
};
function teker(R, gen, jant) {
  if (SADE) return mergeGeometries([renkle(sil(R, R, gen, 12).rotateX(Math.PI / 2), LASTIK), renkle(sil(R * 0.6, R * 0.6, gen + 0.03, 10).rotateX(Math.PI / 2), jant)]);
  const l = [renkle(sil(R, R, gen, 28).rotateX(Math.PI / 2), LASTIK), renkle(sil(R * 0.7, R * 0.7, gen + 0.02, 24).rotateX(Math.PI / 2), KOYU)];
  for (const q of [-1, 1]) { l.push(renkle(new THREE.TorusGeometry(R * 0.66, 0.025, 5, 20).translate(0, 0, q * gen * 0.52), jant), renkle(sil(0.07, 0.07, 0.04, 12).rotateX(Math.PI / 2).translate(0, 0, q * (gen / 2 + 0.02)), jant));
    for (let i = 0; i < 5; i++) l.push(renkle(new THREE.BoxGeometry(R * 0.62, 0.065, 0.03).translate(R * 0.34, 0, 0).rotateZ(i * Math.PI * 0.4).translate(0, 0, q * (gen / 2 + 0.012)), jant)); }
  return mergeGeometries(l);
}
export function arabaYap(k) {
  SADE = !!k.sade;
  const b = [], m = [], c = [], kok = new THREE.Group(), on = [], B = (g, r = k.renk) => b.push(renkle(g, r)), D = (g, r = KOYU) => m.push(renkle(g, r)), C = (g) => c.push(renkle(g, CAM));
  let R, wb, iz, tg = 0.23, boy;
  if (k.tip === 'formul') {
    R = 0.36; wb = 3.0; iz = 0.8; tg = 0.36; boy = 2.35;
    const s = new THREE.Shape(); s.moveTo(-1.9, 0.2); s.lineTo(1.5, 0.2); cizgi(s, [[2.1, 0.26, 2.2, 0.34], [1.9, 0.5, 0.75, 0.66], [0.3, 0.7], [-0.35, 0.72], [-0.5, 1.02, -0.75, 1.02], [-1.4, 0.8, -1.95, 0.5]]); s.closePath();
    const g = kalin(s, 0.8, 0.12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) * (1 - 0.6 * yum(0.4, 2.1, x)) * (1 - 0.4 * yum(-1.0, -2, x)) * (1 - 0.35 * yum(0.72, 1.05, p.getY(i)))); } B(toCreasedNormals(g, 0.7));
    [-1, 1].forEach((q) => { B(yk(1.7, 0.36, 0.42, 0.12).translate(-0.55, 0.42, q * 0.52)); D(yk(0.06, 0.24, 0.3, 0.03).translate(0.31, 0.44, q * 0.52)); D(yk(0.05, 0.4, 0.03, 0.01).translate(2.2, 0.3, q * 0.86), k.renk2); D(yk(0.5, 0.42, 0.04, 0.02).translate(-2.02, 0.86, q * 0.56), k.renk2);
      for (const x of [1.5, -1.5]) for (const dx of [-0.22, 0.22]) D(sil(0.025, 0.025, 0.62, 8).rotateX(Math.PI / 2).rotateY(q * dx).translate(x + dx * 0.6, 0.42, q * 0.5), GRI); D(yk(0.12, 0.09, 0.2, 0.03).translate(0.42, 0.82, q * 0.4)); });
    B(yk(0.42, 0.05, 1.78, 0.02).translate(2.16, 0.2, 0), k.renk2); B(yk(0.4, 0.05, 1.14, 0.02).translate(-2.02, 1.02, 0), k.renk2); D(yk(0.12, 0.5, 0.08, 0.02).translate(-1.95, 0.75, 0));
    D(yk(0.78, 0.06, 0.52, 0.03).translate(0.02, 0.71, 0)); D(new THREE.SphereGeometry(0.06, 10, 8).translate(-2.06, 0.42, 0), STOP);
    /* kasklı sürücü */
    B(new THREE.SphereGeometry(0.16, 20, 16).translate(-0.1, 0.92, 0), 0xC9CCC6); C(new THREE.SphereGeometry(0.163, 20, 8, -0.9, 1.8, 1.2, 0.5).rotateY(Math.PI * 0.5).rotateY(Math.PI / 2 * 1).translate(-0.095, 0.92, 0)); D(yk(0.3, 0.24, 0.44, 0.1).translate(-0.16, 0.74, 0), 0x3F6FB0);
  } else {
    const T = TIP[k.tip], w = T.gen; R = T.R; wb = T.wb; iz = w / 2 - 0.13; boy = T.b1; const a = R + 0.07, x1 = wb / 2, dy = T.alt - R, ac = Math.asin(Math.max(-0.95, Math.min(0.95, dy / a))), cx = Math.cos(ac) * a;
    const s = new THREE.Shape(); s.moveTo(T.b0, T.alt); s.lineTo(-x1 - cx, T.alt); s.absarc(-x1, R, a, Math.PI - ac, ac, true); s.lineTo(x1 - cx, T.alt); s.absarc(x1, R, a, Math.PI - ac, ac, true); s.lineTo(T.b1, T.alt); const ust = T.ust.slice().reverse();
    /* kaporta çizgisi önden arkaya */
    const yol = []; let son = null; T.ust.forEach((p) => { yol.push([son, p]); son = p.slice(-2); });
    s.lineTo(...T.ust[T.ust.length - 1].slice(-2)); for (let i = yol.length - 1; i > 0; i--) { const [o, p] = yol[i]; if (p.length === 2) s.lineTo(o[0], o[1]); else s.quadraticCurveTo(p[0], p[1], o[0], o[1]); } s.closePath();
    const om = T.ust[1].slice(-1)[0], ybn = om - 0.12, tav = 1 - (k.tip === 'jip' ? 0.1 : k.tip === 'klasik' ? 0.26 : 0.24);
    const kab = Math.max(...T.kabin.map((p) => p[p.length - 1])), kw = w * (k.tip === 'jip' ? 0.95 : k.tip === 'klasik' ? 0.84 : 0.88);
    const buk = (g, tavan) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); let q = 1 - T.kut * (yum(0.9, T.b1 + 0.1, x) ** 1.3) - T.kut * 0.7 * yum(-1.2, T.b0 - 0.1, x); if (tavan) q = 1 - (1 - tav) * yum(om - 0.1, kab, y) - 0.06 * yum(0.2, 1.3, x) - 0.1 * yum(-1.0, -2, x); else q *= 1 - 0.07 * yum(ybn - 0.2, om + 0.05, y) - 0.05 * yum(0.5, T.alt, y); p.setZ(i, p.getZ(i) * q); } g.computeVertexNormals(); return toCreasedNormals(g, 0.6); };
    B(buk(kalin(s, w, 0.09)));
    D(yk(T.b1 - T.b0 - 0.3, 0.5, w - 0.5, 0.05).translate(0, T.alt + 0.3, 0));   /* teker boşluğunun içi */
    const kb = new THREE.Shape(); kb.moveTo(...T.kabin[0]); cizgi(kb, T.kabin.slice(1)); kb.closePath(); B(buk(kalin(kb, kw, 0.05), true));
    /* yan camlar: kabinle aynı eğimde, 1 cm dışarıda; araya direk */
    const cm = new THREE.Shape(); cm.moveTo(...T.cam[0]); cizgi(cm, T.cam.slice(1)); cm.closePath(); C(buk(kalin(cm, kw + 0.02, 0), true)); if (T.bol < 9) B(buk(new THREE.BoxGeometry(0.07, kab - om - 0.06, kw + 0.03, 1, 4, 1).translate(T.bol, (kab + om) / 2 - 0.02, 0), true));
    /* ön ve arka cam: kabin çizgisinin ilk ve son parçasını izler */
    const cizC = (p0, p1, f0, f1) => { const q = new THREE.QuadraticBezierCurve(new THREE.Vector2(...p0), new THREE.Vector2(p1[0], p1[1]), new THREE.Vector2(p1[2], p1[3])), P = []; for (let i = 0; i <= 8; i++) { const t = f0 + (f1 - f0) * i / 8, u = q.getPoint(t), n = q.getTangent(t); P.push([u.x - n.y * 0.014, u.y + n.x * 0.014, u.x + n.y * 0.03, u.y - n.x * 0.03]); } const h = new THREE.Shape(); P.forEach((p, i) => (i ? h.lineTo(p[0], p[1]) : h.moveTo(p[0], p[1]))); P.reverse().forEach((p) => h.lineTo(p[2], p[3])); h.closePath(); return buk(kalin(h, kw - 0.18, 0), true); };
    const K = T.kabin; C(cizC(K[2].slice(-2), K[3], 0.1, 0.93)); C(cizC(K[0], K[1], 0.12, 0.85));
    /* ön ve arka yüz */
    const yy = om - (k.tip === 'super' || k.tip === 'spor' ? 0.32 : 0.26), ow = w * (1 - T.kut) / 2, aw = w * (1 - T.kut * 0.7) / 2, J = k.tip === 'jip', kl = k.tip === 'klasik', al = k.tip === 'super' || k.tip === 'spor';
    [-1, 1].forEach((q) => {
      if (kl || J) D(sil(0.14, 0.14, 0.1, 20).rotateZ(Math.PI / 2).translate(T.b1 - (kl ? 0.1 : 0.02), J ? 0.86 : 0.7, q * (ow - 0.2)), FAR); else D(yk(0.16, al ? 0.08 : 0.14, 0.38, 0.04).rotateY(q * -0.25).translate(T.b1 - 0.1, al ? yy + 0.02 : yy, q * (ow - 0.22)), FAR);
      D(yk(0.08, al ? 0.08 : 0.16, kl ? 0.14 : 0.36, 0.03).translate(T.b0 - 0.0, om - (kl ? 0.38 : 0.2), q * (aw - 0.24)), STOP);
      B(yk(0.16, 0.13, 0.2, 0.05).translate(T.kabin[3][2] - 0.22, om + 0.09, q * (w / 2 + 0.02))); D(sil(0.045, 0.045, 0.14, 12).rotateZ(Math.PI / 2).translate(T.b0 - 0.03, T.alt + 0.04, q * 0.5), GRI);
      D(yk(0.18, 0.03, 0.03, 0.01).translate(T.bol < 9 ? T.bol - 0.1 : -0.35, om - 0.1, q * (w / 2 - 0.015)), GRI);
    });
    D(yk(0.08, al ? 0.12 : 0.18, w * 0.5, 0.03).translate(T.b1 + 0.0, T.alt + 0.13, 0)); D(yk(0.07, 0.16, w * 0.55, 0.03).translate(T.b0 - 0.01, T.alt + 0.1, 0)); D(yk(wb - 2 * a, 0.09, w - 0.06, 0.03).translate(0, T.alt + 0.01, 0));
    D(yk(0.03, 0.12, 0.5, 0.01).translate(T.b0 - 0.04, T.alt + 0.34, 0), 0xE8E8E2);
    if (k.id === 'taksi') { D(yk(0.24, 0.16, 0.62, 0.04).translate(-0.4, kab + 0.09, 0), 0xF0E3B0); for (let i = 0; i < 14; i++) [-1, 1].forEach((q) => { for (let j = 0; j < 2; j++) if ((i + j) % 2) D(new THREE.BoxGeometry(0.12, 0.075, 0.02).translate(-0.8 + i * 0.12, 0.62 + j * 0.075, q * (w / 2 - 0.002)), KOYU); }); }
    if (J) { D(sil(0.4, 0.4, 0.2, 24).rotateZ(Math.PI / 2).translate(T.b0 - 0.13, 0.95, 0), LASTIK); D(sil(0.24, 0.24, 0.22, 20).rotateZ(Math.PI / 2).translate(T.b0 - 0.13, 0.95, 0), GRI); [-0.6, 0.6].forEach((z) => D(yk(1.7, 0.05, 0.05, 0.02).translate(-0.75, kab + 0.06, z))); [-1.4, -0.75, -0.1].forEach((x) => D(yk(0.05, 0.04, 1.24, 0.015).translate(x, kab + 0.06, 0))); D(yk(0.14, 0.2, w - 0.1, 0.05).translate(T.b1 + 0.05, 0.56, 0)); for (let i = -2; i <= 2; i++) D(yk(0.04, 0.22, 0.05, 0.01).translate(T.b1 - 0.01, 0.86, i * 0.13)); }
    if (k.tip === 'spor' || k.tip === 'super') { const u = kab - (k.tip === 'super' ? -0.06 : 0.02); B(yk(0.34, 0.045, w * 0.86, 0.02).rotateZ(-0.08).translate(T.b0 + 0.26, u, 0), k.tip === 'super' ? k.renk2 : k.renk); [-0.55, 0.55].forEach((z) => D(yk(0.12, u - om + 0.04, 0.05, 0.015).translate(T.b0 + 0.3, (u + om) / 2 - 0.02, z))); }
    /* kaput ve tavan şeridi: yüzeyin eğimini izler */
    if (k.tip === 'spor' || k.tip === 'hatch' || k.tip === 'super') { const cizS = (n, x0, x1, o) => { const P = []; const ls = new THREE.Path(); ls.moveTo(...n[0].slice(-2)); cizgi(ls, n.slice(1)); const pt = ls.getSpacedPoints(80).filter((p) => p.x > x0 && p.x < x1); const h = new THREE.Shape(); pt.forEach((p, i) => (i ? h.lineTo(p.x, p.y + 0.012) : h.moveTo(p.x, p.y + 0.012))); pt.reverse().forEach((p) => h.lineTo(p.x, p.y - 0.04)); h.closePath(); return kalin(h, 0.2, 0).translate(0, 0, o); };
      [-0.17, 0.17].forEach((z) => { B(cizS(T.ust, T.kabin[3][2] - 0.1, T.b1 - 0.16, z), k.renk2); if (k.tip === 'hatch') B(cizS(T.kabin, T.kabin[1][2] + 0.02, T.kabin[2][2] + 0.02, z), k.renk2); }); }
    if (kl) { [-1, 1].forEach((q) => [[-1.2, 0.98, 0.34], [-0.6, 1.3, 0.3], [-1.0, 1.24, 0.05]].forEach(([x, y, z]) => D(new THREE.SphereGeometry(0.13, 14, 10).scale(1, 0.25, 1).rotateZ(x < -0.9 ? 0.75 : 0.2).translate(x, y + (x === -0.6 ? 0.19 : 0.06), q * z), k.renk2))); }
  }
  const G = new THREE.Group(); [[b, MAT.boya], [m, MAT.mat], [c, MAT.cam]].forEach(([l, mt]) => { if (l.length) G.add(new THREE.Mesh(mergeGeometries(l), mt)); });
  kok.add(G);
  const tgeo = teker(R, tg, k.tip === 'klasik' ? 0xE4DDC8 : 0xB9BFC4), tk = []; [1, -1].forEach((q) => [1, -1].forEach((z) => { const yon = new THREE.Group(), t = new THREE.Mesh(tgeo, MAT.mat); yon.position.set(q * wb / 2, R, z * iz); yon.add(t); kok.add(yon); tk.push(t); if (q > 0) on.push(yon); }));
  /* nitro alevi: sabit parlaklıkta, yanıp sönmez */
  const alev = new THREE.Group(), am = new THREE.MeshBasicMaterial({ color: 0x8FB8D8, transparent: true, opacity: 0.75, depthWrite: false }); (k.tip === 'formul' ? [0] : [-0.5, 0.5]).forEach((z) => { const a = new THREE.Mesh(new THREE.ConeGeometry(0.1, 1.0, 12), am); a.rotation.z = Math.PI / 2; a.position.set(-boy - 0.55, 0.32, z); alev.add(a); }); alev.visible = false; kok.add(alev);
  /* yere düşen yumuşak gölge */
  return { kok, govde: G, tk, on, alev, R, boy };
}
