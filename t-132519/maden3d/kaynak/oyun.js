/* Büyük Kazı (3B maden denemesi). Three.js ile. Kayıt: ortak Dedektif Yıldızı kasası (window.DY).
   Işık kuralı: kıvılcım, flaş, ani parlama yok. Hasar çatlakla, kırılma yavaş ufalanmayla gösterilir. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const DY = window.DY;
const $ = (id) => document.getElementById(id);
function lsAl(k, v) { try { const x = localStorage.getItem(k); return x == null ? v : JSON.parse(x); } catch (e) { return v; } }
function lsYaz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function rnd(s) { let t = s >>> 0; return function () { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }

/* ---------------- kayıt ---------------- */
let K = DY.oku();
function kaydet() { K = DY.yaz(K); }
DY.gunHazir(K); kaydet();
const alanId = (() => { const a = lsAl('bd_maden_alan', 'cayir'); return DY.alanAcik(K, a) ? a : 'cayir'; })();
const ALAN = DY.ALANLAR.filter((a) => a.id === alanId)[0] || DY.ALANLAR[0];
const kat = () => (K.kat || {})[ALAN.id] || 0;
const kap = () => 8 + 4 * DY.lv(K, 'kepce');
const yukN = () => (K.yuk && K.yuk.n) || 0;
if (!K.yuk) K.yuk = { a: 0, t: 0, n: 0 };
/* araç seviyesi: bulmacada dikkatle kazanılan toplam yıldız (K.y yalnız artar) */
const SEV_ESIK = [0, 25, 60, 120], SEV_AD = ['Çaylak', 'Usta', 'Şef', 'Efsane'];
const SEV = (() => { const y = Number(K.y) || 0; let v = 1; SEV_ESIK.forEach((e, i) => { if (y >= e) v = i + 1; }); return v; })();
let MOD = lsAl('bd_maden3d_mod', 'oto') === 'manuel' ? 'manuel' : 'oto';
const C = { yu: 0, ya: 0, sol: 0, sag: 0, kir: 0, jx: 0, jy: 0, bom: 0, kol: 0, kep: 0, gov: 0, vur: 0 };
let BAKIM = Math.max(0, Math.min(100, Number(lsAl('bd_maden3d_bakim', 100)) || 0));
if (!K.kat) K.kat = {};

/* ---------------- sahne ---------------- */
const kanvas = $('cv');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  $('hata').style.display = 'flex';
  throw e;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.9;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const sahne = new THREE.Scene();
const gok = { cayir: 0xBFD9E8, col: 0xE9D9B8, buz: 0xD8E8F2, yanardag: 0x8A766E }[ALAN.id] || 0xBFD9E8;
sahne.background = new THREE.Color(gok);
sahne.fog = new THREE.Fog(gok, 45, 90);
const pm = new THREE.PMREMGenerator(renderer);
sahne.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
sahne.environmentIntensity = 0.3;

const kamera = new THREE.PerspectiveCamera(40, 1, 0.5, 200);
const hemi = new THREE.HemisphereLight(0xFFF3E0, 0x6A4E3A, 0.55);
sahne.add(hemi);
const gunes = new THREE.DirectionalLight(0xFFEBD0, 2.1);
gunes.castShadow = true;
gunes.shadow.mapSize.set(2048, 2048);
gunes.shadow.camera.left = -18; gunes.shadow.camera.right = 18; gunes.shadow.camera.top = 18; gunes.shadow.camera.bottom = -18;
gunes.shadow.camera.near = 1; gunes.shadow.camera.far = 70;
gunes.shadow.bias = -0.0004; gunes.shadow.normalBias = 0.03;
gunes.shadow.radius = 4;
sahne.add(gunes); sahne.add(gunes.target);

/* ---------------- dokular (kanvasla çizilir) ---------------- */
function doku(w, h, ciz, tekrar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); ciz(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (tekrar) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(tekrar[0], tekrar[1]); }
  return t;
}
function benek(g, w, h, renkler, n, rmin, rmax, R) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = renkler[Math.floor(R() * renkler.length)];
    const x = R() * w, y = R() * h, r = rmin + R() * (rmax - rmin);
    g.beginPath();
    g.ellipse(x, y, r, r * (0.6 + R() * 0.5), R() * 3, 0, 7);
    g.fill();
  }
}
const ZEMIN = {
  cayir: ['#8E6B4B', '#7A5A3E', '#A5815E', '#644831'],
  col: ['#D9BC86', '#C9A970', '#E6CD9C', '#B8955E'],
  buz: ['#C9D9E2', '#B7CAD6', '#DCE8EE', '#A8BCC9'],
  yanardag: ['#5E4B44', '#4F3E38', '#6E5A52', '#43342F'],
}[ALAN.id] || ['#9C7B5B', '#8A6A4C', '#B08E6C', '#7A5C42'];
const zeminDoku = doku(512, 512, (g, w, h) => {
  g.fillStyle = ZEMIN[0]; g.fillRect(0, 0, w, h);
  const R = rnd(11);
  g.globalAlpha = 0.35; benek(g, w, h, [ZEMIN[1], ZEMIN[2], ZEMIN[3]], 260, 10, 30, R); g.globalAlpha = 1;
  const id = g.getImageData(0, 0, w, h), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const n = (R() - 0.5) * 34; d[i] += n; d[i + 1] += n * 0.9; d[i + 2] += n * 0.8; }
  g.putImageData(id, 0, 0);
  benek(g, w, h, [ZEMIN[3], ZEMIN[1], ZEMIN[2]], 700, 1.5, 4.5, R);
}, [10, 10]);

/* blok türleri */
const TUR = {
  kum: { taban: '#E3C68C', ben: ['#CFAF70', '#F0DDB0', '#C4A262'], hp: 1, ganimet: [['a', 1, 1]] },
  kaya: { taban: '#C47E6A', ben: ['#86503F', '#DE9F8A', '#64392D', '#A86753'], hp: 2, ganimet: [['a', 1, 2]] },
  koyu: { taban: '#3D3E45', ben: ['#9DA2AA', '#55575F', '#C9CCD2'], hp: 3.2, ganimet: [['a', 2, 2]] },
  altin: { taban: '#C47E6A', ben: ['#86503F', '#DE9F8A', '#64392D'], hp: 2.6, ganimet: [['a', 3, 3]], susu: 'altin' },
  mor: { taban: '#6B48A6', ben: ['#4E3283', '#8B6BC4', '#5B3B92'], hp: 3, ganimet: [['t', 1, 0], ['a', 1, 1]], susu: 'mor' },
  yesil: { taban: '#3F8C6C', ben: ['#2D6E52', '#5FAE8C', '#2A5E47'], hp: 3, ganimet: [['t', 1, 0], ['a', 1, 2]], susu: 'yesil' },
};
const blokMat = {};
Object.keys(TUR).forEach((ad, i) => {
  const T = TUR[ad]; blokMat[ad] = [];
  for (let seviye = 0; seviye < 5; seviye++) {
    const t = doku(256, 256, (g, w, h) => {
      g.fillStyle = T.taban; g.fillRect(0, 0, w, h);
      const R = rnd(100 + i);
      benek(g, w, h, T.ben, 260, 2, 9, R);
      g.globalAlpha = 0.18; benek(g, w, h, ['#fff'], 30, 10, 26, R); g.globalAlpha = 1;
      /* kenar gölgesi */
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(1, 'rgba(0,0,0,.12)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      if (seviye > 0) {
        const C = rnd(500 + seviye * 7 + i);
        g.strokeStyle = 'rgba(30,20,16,.75)'; g.lineCap = 'round';
        const n = [0, 2, 4, 7, 11][seviye];
        for (let k = 0; k < n; k++) {
          let x = w / 2 + (C() - 0.5) * 90, y = h / 2 + (C() - 0.5) * 90; g.lineWidth = Math.max(2, 5.5 - k * 0.35);
          g.beginPath(); g.moveTo(x, y);
          const a = C() * 6.28;
          for (let s = 0; s < 6; s++) { x += Math.cos(a + (C() - 0.5) * 1.2) * 22; y += Math.sin(a + (C() - 0.5) * 1.2) * 22; g.lineTo(x, y); }
          g.stroke();
        }
      }
    });
    blokMat[ad].push(new THREE.MeshStandardMaterial({ map: t, roughness: 0.92, metalness: 0 }));
  }
});

/* ---------------- malzemeler ---------------- */
const M = (renk, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: renk, roughness: 0.6, metalness: 0 }, o));
const MAT = {
  sari: M(0xF2B51C, { roughness: 0.45, metalness: 0.15 }),
  sariKoyu: M(0xC98A0C, { roughness: 0.5, metalness: 0.15 }),
  siyah: M(0x2B2B2E, { roughness: 0.75 }),
  gri: M(0x6E7076, { roughness: 0.5, metalness: 0.4 }),
  krom: M(0xD7DADF, { roughness: 0.22, metalness: 0.9 }),
  celik: M(0x8C9096, { roughness: 0.4, metalness: 0.75 }),
  cam: new THREE.MeshPhysicalMaterial({ color: 0x9FC9E6, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.28, depthWrite: false }),
  koltuk: M(0x3A3F4A, { roughness: 0.8 }),
  altin: M(0xF3C64B, { roughness: 0.28, metalness: 1 }),
  mor: M(0x9A63E8, { roughness: 0.15, metalness: 0.05 }),
  yesil: M(0x3FC79A, { roughness: 0.15, metalness: 0.05 }),
  mavi: M(0x2F5FD0, { roughness: 0.35, metalness: 0.3 }),
  lastik: M(0x1F1F22, { roughness: 0.9 }),
  jant: M(0xB9BDC4, { roughness: 0.35, metalness: 0.8 }),
  tahta: M(0x9A6B43, { roughness: 0.85 }),
  turuncu: M(0xF07B2A, { roughness: 0.55 }),
  beyaz: M(0xF5F5F2, { roughness: 0.6 }),
};
const golge = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
/* seviyeye göre boya */
const BOYA = [null, { g: 0xF2B51C, r: 0.55, m: 0.1, k: 0xC98A0C, y: '#2B2B2E' }, { g: 0xF7B500, r: 0.28, m: 0.25, k: 0x2B2B2E, y: '#2B2B2E' }, { g: 0xF07A1A, r: 0.3, m: 0.25, k: 0xF2F2EE, y: '#FFFFFF' }, { g: 0x1F3A6B, r: 0.25, m: 0.4, k: 0xE8B93A, y: '#E8B93A' }][SEV];
MAT.sari.color.setHex(BOYA.g); MAT.sari.roughness = BOYA.r; MAT.sari.metalness = BOYA.m;
MAT.sariKoyu.color.setHex(BOYA.k); if (SEV === 4) { MAT.sariKoyu.metalness = 1; MAT.sariKoyu.roughness = 0.3; }
if (SEV >= 3) MAT.mavi.color.setHex(0xC7352B);
const BOYA0 = MAT.sari.color.clone(), KIR_RENK = new THREE.Color(0x8C7B62);
/* oyuncunun seçtiği renk (ortak/renk.js); seçilmemişse seviyenin boyası durur */
function renkUygula() { const r = window.ARENK.boya('maden3d', 'ex', ''); BOYA0.set(r || BOYA.g); if (SEV === 1) { MAT.sariKoyu.color.set(r || BOYA.k); if (r) MAT.sariKoyu.color.multiplyScalar(0.5); } bakimRenk(); }
function bakimRenk() { MAT.sari.color.copy(BOYA0).lerp(KIR_RENK, (1 - BAKIM / 100) * 0.55); MAT.sari.roughness = BOYA.r + (1 - BAKIM / 100) * 0.4; }
function kutu(w, h, d, mat, r = 0.06) { return golge(new THREE.Mesh(r > 0 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d), mat)); }
function silindir(r1, r2, h, mat, seg = 20) { return golge(new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat)); }
function kure(r, mat, ws = 20, hs = 14) { return golge(new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), mat)); }

/* ---------------- zemin ---------------- */
const zemin = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: zeminDoku, roughness: 0.97 }));
zemin.rotation.x = -Math.PI / 2; zemin.receiveShadow = true; sahne.add(zemin);

/* alan ölçüleri: bloklar x -11..11, z -30..-4 ; açık alan z -4..9 ; yol z 10..14 */
const HUC = 2, SUT = 11, SAT = 13, X0 = -SUT * HUC / 2 + HUC / 2, Z0 = -30 + HUC / 2;
const SINIR = { x0: -12.5, x1: 12.5, z0: -31, z1: 9.2 };

/* ocak kenarları (kırılmaz toprak set) */
const setMat = new THREE.MeshStandardMaterial({ map: zeminDoku.clone(), color: 0xB59A80, roughness: 1 });
setMat.map.repeat.set(3, 1);
[[-14.5, -11, 4, 42], [14.5, -11, 4, 42], [0, -33, 33, 4]].forEach(([x, z, w, d]) => {
  const m = kutu(w, 3.2, d, setMat, 0.4); m.position.set(x, 1.0, z); sahne.add(m);
});
/* yol */
const yolDoku = doku(512, 128, (g, w, h) => {
  g.fillStyle = '#6B6B6E'; g.fillRect(0, 0, w, h); const R = rnd(3);
  benek(g, w, h, ['#77777A', '#5F5F62', '#828285'], 700, 1, 3, R);
  g.fillStyle = '#E8E2CF'; for (let x = 0; x < w; x += 128) g.fillRect(x + 20, h / 2 - 4, 70, 8);
}, [6, 1]);
const yol = new THREE.Mesh(new THREE.PlaneGeometry(120, 5), new THREE.MeshStandardMaterial({ map: yolDoku, roughness: 0.9 }));
yol.rotation.x = -Math.PI / 2; yol.position.set(0, 0.01, 12.5); yol.receiveShadow = true; sahne.add(yol);
/* çit */
for (let x = -30; x <= 30; x += 3) {
  if (Math.abs(x) < 5) continue;
  const d = kutu(0.18, 0.9, 0.18, MAT.tahta, 0.03); d.position.set(x, 0.45, 9.9); sahne.add(d);
}
[[-30, -5], [5, 30]].forEach(([a, b]) => { const r = kutu(b - a, 0.14, 0.1, MAT.tahta, 0.02); r.position.set((a + b) / 2, 0.72, 9.9); sahne.add(r); });

/* çakıl taşları */
(() => {
  const g = new THREE.DodecahedronGeometry(0.22, 0);
  const n = 110, im = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.95 }), n);
  const R = rnd(77), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const x = (R() - 0.5) * 28, z = -3.5 + R() * 13; const s = 0.3 + R() * 0.7;
    e.set(R() * 3, R() * 3, R() * 3); q.setFromEuler(e);
    m4.compose(new THREE.Vector3(x, 0.05 * s, z), q, new THREE.Vector3(s, s * 0.6, s)); im.setMatrixAt(i, m4);
    c.set(ZEMIN[1 + Math.floor(R() * 3)]).multiplyScalar(0.9 + R() * 0.2); im.setColorAt(i, c);
  }
  im.receiveShadow = true; im.castShadow = true; sahne.add(im);
})();

/* ---------------- Tofita-san (sürücü karakter) ---------------- */
function cizgiDoku(a, b) { return doku(64, 64, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let y = 0; y < h; y += 16) g.fillRect(0, y, w, 8); }, [1, 2]); }
function karakterYap() {
  const k = new THREE.Group();
  const ten = M(0xF1C7A5, { roughness: 0.65 }), sac = M(0x3A2418, { roughness: 0.7 }), tisort = M(0xB65A38, { roughness: 0.85 });
  const kol = new THREE.MeshStandardMaterial({ map: cizgiDoku('#EFE4D0', '#CBB596'), roughness: 0.85 });
  const pantolon = M(0x46587A, { roughness: 0.85 }), ayakkabi = M(0x5A3A2A, { roughness: 0.7 });
  /* gövde */
  const govde = golge(new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.22, 6, 16), tisort)); govde.position.y = 0.56; govde.scale.set(1, 1, 0.8); k.add(govde);
  const yaka = golge(new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 20), M(0xEFE4D0))); yaka.rotation.x = Math.PI / 2; yaka.position.y = 0.8; k.add(yaka);
  const boyun = silindir(0.07, 0.07, 0.1, ten); boyun.position.y = 0.82; k.add(boyun);
  /* baş */
  const bas = new THREE.Group(); bas.position.y = 1.08; k.add(bas); k.userData.bas = bas;
  const kafa = kure(0.3, ten, 28, 20); kafa.scale.set(1, 1.02, 0.95); bas.add(kafa);
  [-1, 1].forEach((s) => { const kulak = kure(0.07, ten, 12, 8); kulak.position.set(s * 0.29, -0.02, 0); kulak.scale.set(0.6, 1, 0.8); bas.add(kulak); });
  /* kıvırcık saç: küçük topçuklar */
  const R = rnd(42), sg = new THREE.SphereGeometry(1, 12, 9);
  const kep = golge(new THREE.Mesh(new THREE.SphereGeometry(0.305, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), sac));
  kep.rotation.x = -0.42; kep.position.set(0, 0.015, -0.02); bas.add(kep);
  for (let i = 0; i < 190; i++) {
    const th = R() * Math.PI * 2, ph = Math.acos(1 - R() * 1.25);
    const v = new THREE.Vector3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
    if (v.z > 0.2 && v.y < 0.55) continue; /* yüz açık kalsın */
    if (v.y < -0.15) continue;
    const r = 0.06 + R() * 0.045;
    const top = golge(new THREE.Mesh(sg, sac)); top.scale.setScalar(r); top.position.copy(v.multiplyScalar(0.29 + R() * 0.03)); bas.add(top);
  }
  for (let i = 0; i < 7; i++) { /* alın perçemi */
    const x = -0.17 + i * 0.057, top = golge(new THREE.Mesh(sg, sac)); top.scale.setScalar(0.07 + (i % 2) * 0.015); top.position.set(x, 0.215 + (i % 2) * 0.03, 0.2 - Math.abs(x) * 0.3); bas.add(top);
  }
  /* yüz */
  const beyaz = M(0xFFFFFF, { roughness: 0.3 }), ela = M(0x6B4226, { roughness: 0.3 }), kara = M(0x111111, { roughness: 0.2 });
  [-1, 1].forEach((s) => {
    const g = kure(0.068, beyaz, 16, 12); g.position.set(s * 0.105, 0.03, 0.255); g.scale.set(1, 1.1, 0.5); bas.add(g);
    const ir = kure(0.046, ela, 14, 10); ir.position.set(s * 0.103, 0.025, 0.285); ir.scale.set(1, 1.1, 0.4); bas.add(ir);
    const gb = kure(0.024, kara, 10, 8); gb.position.set(s * 0.103, 0.025, 0.3); gb.scale.set(1, 1.1, 0.4); bas.add(gb);
    const pr = kure(0.011, beyaz, 8, 6); pr.position.set(s * 0.09, 0.045, 0.31); bas.add(pr);
    const kas = kutu(0.1, 0.022, 0.03, sac, 0.01); kas.position.set(s * 0.105, 0.115, 0.275); kas.rotation.z = s * -0.12; bas.add(kas);
    const yanak = kure(0.05, M(0xEDA59A, { roughness: 0.8, transparent: true, opacity: 0.55 }), 12, 8); yanak.position.set(s * 0.18, -0.07, 0.22); yanak.scale.set(1, 0.7, 0.4); bas.add(yanak);
  });
  const burun = kure(0.03, ten, 12, 8); burun.position.set(0, -0.04, 0.29); bas.add(burun);
  const gulus = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.01, 8, 20, Math.PI), M(0x8A3B2E)); gulus.rotation.z = Math.PI; gulus.position.set(0, -0.1, 0.268); gulus.rotation.x = -0.25; bas.add(gulus);
  /* kollar (omuzdan döner) */
  k.userData.kollar = [];
  [-1, 1].forEach((s) => {
    const omuz = new THREE.Group(); omuz.position.set(s * 0.27, 0.74, 0); k.add(omuz);
    const ust = silindir(0.08, 0.075, 0.18, tisort, 14); ust.position.y = -0.08; omuz.add(ust);
    const dirsek = new THREE.Group(); dirsek.position.y = -0.17; omuz.add(dirsek);
    const alt = silindir(0.06, 0.055, 0.24, kol, 14); alt.position.y = -0.12; dirsek.add(alt);
    const el = kure(0.06, ten, 12, 8); el.position.y = -0.26; dirsek.add(el);
    omuz.rotation.x = -0.5; dirsek.rotation.x = -0.9;
    omuz.userData.dirsek = dirsek; k.userData.kollar.push(omuz);
  });
  /* oturmuş bacaklar */
  [-1, 1].forEach((s) => {
    const uyluk = silindir(0.09, 0.085, 0.34, pantolon, 14); uyluk.rotation.x = Math.PI / 2; uyluk.position.set(s * 0.11, 0.33, 0.15); k.add(uyluk);
    const baldir = silindir(0.075, 0.07, 0.32, pantolon, 14); baldir.position.set(s * 0.11, 0.17, 0.33); k.add(baldir);
    const ayak = kutu(0.13, 0.08, 0.22, ayakkabi, 0.035); ayak.position.set(s * 0.11, 0.03, 0.39); k.add(ayak);
  });
  return k;
}

/* ---------------- ekskavatör ---------------- */
const paletDoku = doku(64, 256, (g, w, h) => {
  g.fillStyle = '#26262A'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 32) { g.fillStyle = '#3B3B40'; g.fillRect(0, y, w, 20); g.fillStyle = '#4A4A50'; g.fillRect(0, y, w, 4); }
}, [1, 4]);
function yaziDoku(metin, w, h, renk, zemin, boyut) {
  return doku(w, h, (g) => { if (zemin) { g.fillStyle = zemin; g.fillRect(0, 0, w, h); } g.fillStyle = renk; g.font = '800 ' + boyut + 'px system-ui,-apple-system,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(metin, w / 2, h / 2 + 2); });
}
function ekskavatorYap() {
  const e = new THREE.Group();
  /* paletler */
  e.userData.paletler = [];
  [-1, 1].forEach((s) => {
    const pd = paletDoku.clone(); pd.needsUpdate = true;
    const paletMat = new THREE.MeshStandardMaterial({ map: pd, roughness: 0.85 });
    const p = new THREE.Group(); p.position.x = s * 1.05; e.add(p);
    const bant = kutu(0.72, 0.78, 3.5, paletMat, 0.3); bant.position.y = 0.42; p.add(bant);
    e.userData.paletler.push(bant.material);
    const ic = kutu(0.3, 0.42, 2.7, MAT.siyah, 0.08); ic.position.set(-s * 0.32, 0.45, 0); p.add(ic);
    [-1.25, -0.42, 0.42, 1.25].forEach((z) => { const t = silindir(0.17, 0.17, 0.76, MAT.gri, 14); t.rotation.z = Math.PI / 2; t.position.set(0, 0.24, z); p.add(t); });
  });
  /* üst gövde */
  const ust = new THREE.Group(); ust.position.y = 0.85; e.add(ust); e.userData.ust = ust;
  const doner = silindir(0.95, 0.95, 0.22, MAT.siyah, 28); doner.position.y = 0.11; ust.add(doner);
  const govde = kutu(2.35, 0.82, 2.5, MAT.sari, 0.14); govde.position.set(0, 0.62, 0.25); ust.add(govde);
  const kaput = kutu(1.05, 0.38, 1.55, MAT.sari, 0.12); kaput.position.set(0.62, 1.2, 0.6); ust.add(kaput);
  for (let i = 0; i < 5; i++) { const iz = kutu(0.85, 0.03, 0.08, MAT.siyah, 0); iz.position.set(0.62, 1.4, 0.15 + i * 0.22); ust.add(iz); }
  const egzoz = silindir(0.07, 0.07, 0.6, MAT.krom, 12); egzoz.position.set(0.95, 1.55, 0.05); ust.add(egzoz);
  /* karşı ağırlık, uyarı şeridi */
  const serit = doku(256, 64, (g, w, h) => { g.fillStyle = '#' + BOYA.g.toString(16).padStart(6, '0'); g.fillRect(0, 0, w, h); g.fillStyle = '#2B2B2E'; for (let x = -64; x < w; x += 40) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 20, h); g.lineTo(x + 52, 0); g.lineTo(x + 32, 0); g.fill(); } });
  const agirlik = kutu(2.35, 0.75, 0.55, [MAT.sari, MAT.sari, MAT.sari, MAT.sari, new THREE.MeshStandardMaterial({ map: serit, roughness: 0.5 }), MAT.sari], 0); agirlik.position.set(0, 0.6, 1.6); ust.add(agirlik);
  /* yan yazı: marka Tofita-san */
  const yazi = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.32), new THREE.MeshStandardMaterial({ map: yaziDoku('Tofita-san', 512, 110, BOYA.y, null, 78), transparent: true, roughness: 0.5 }));
  yazi.rotation.y = Math.PI / 2; yazi.position.set(1.185, 0.62, 0.55); ust.add(yazi);
  const yazi2 = yazi.clone(); yazi2.rotation.y = -Math.PI / 2; yazi2.position.x = -1.185; ust.add(yazi2);
  /* kabin: çerçeve + cam, içinde Tofita-san */
  const kabin = new THREE.Group(); kabin.position.set(-0.55, 1.03, -0.4); ust.add(kabin);
  const taban = kutu(1.15, 0.12, 1.25, MAT.siyah, 0.04); taban.position.y = 0.06; kabin.add(taban);
  [[-0.53, -0.58], [0.53, -0.58], [-0.53, 0.58], [0.53, 0.58]].forEach(([x, z]) => { const d = kutu(0.08, 1.35, 0.08, MAT.sariKoyu, 0.02); d.position.set(x, 0.75, z); kabin.add(d); });
  [[0, 1.42, -0.58, 1.14, 0.08, 0.08], [0, 1.42, 0.58, 1.14, 0.08, 0.08], [-0.53, 1.42, 0, 0.08, 0.08, 1.2], [0.53, 1.42, 0, 0.08, 0.08, 1.2]].forEach(([x, y, z, w, h, d]) => { const c = kutu(w, h, d, MAT.sariKoyu, 0.02); c.position.set(x, y, z); kabin.add(c); });
  [[0, 0.75, -0.58, 1.0, 1.3, 0.02], [-0.53, 0.75, 0, 0.02, 1.3, 1.1], [0.53, 0.75, 0, 0.02, 1.3, 1.1], [0, 0.75, 0.58, 1.0, 1.3, 0.02], [0, 1.44, 0, 1.0, 0.02, 1.1]].forEach(([x, y, z, w, h, d]) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MAT.cam); c.position.set(x, y, z); c.renderOrder = 5; kabin.add(c);
  });
  const koltuk = kutu(0.62, 0.18, 0.55, MAT.koltuk, 0.06); koltuk.position.set(0, 0.32, 0.18); kabin.add(koltuk);
  const sirt = kutu(0.62, 0.62, 0.14, MAT.koltuk, 0.06); sirt.position.set(0, 0.68, 0.46); kabin.add(sirt);
  [-0.3, 0.3].forEach((x) => { const ko = silindir(0.025, 0.025, 0.3, MAT.siyah, 8); ko.position.set(x, 0.55, -0.2); kabin.add(ko); const t = kure(0.05, MAT.siyah, 10, 8); t.position.set(x, 0.72, -0.2); kabin.add(t); });
  const surucu = karakterYap(); surucu.scale.setScalar(0.8); surucu.position.set(0, 0.3, 0.12); surucu.rotation.y = Math.PI; kabin.add(surucu);
  e.userData.surucu = surucu;
  /* bom - kol - kepçe (ileri yön -z) */
  const bomPivot = new THREE.Group(); bomPivot.position.set(0.35, 0.95, -0.85); ust.add(bomPivot);
  const BOM = 2.9, KOL = 2.0;
  const bom = kutu(0.36, 0.42, BOM, MAT.sari, 0.08); bom.position.z = -BOM / 2; bomPivot.add(bom);
  const bomUst = kutu(0.3, 0.12, BOM * 0.8, MAT.sariKoyu, 0.04); bomUst.position.set(0, 0.26, -BOM * 0.45); bomPivot.add(bomUst);
  const silBom = silindir(0.08, 0.08, 1.7, MAT.krom, 12); silBom.rotation.x = Math.PI / 2; silBom.position.set(0, -0.32, -1.05); bomPivot.add(silBom);
  const silBom2 = silindir(0.11, 0.11, 0.9, MAT.siyah, 12); silBom2.rotation.x = Math.PI / 2; silBom2.position.set(0, -0.32, -0.35); bomPivot.add(silBom2);
  const kolPivot = new THREE.Group(); kolPivot.position.z = -BOM; bomPivot.add(kolPivot);
  const mafsal = silindir(0.16, 0.16, 0.44, MAT.siyah, 14); mafsal.rotation.z = Math.PI / 2; kolPivot.add(mafsal);
  const kol = kutu(0.3, 0.34, KOL, MAT.sari, 0.07); kol.position.z = -KOL / 2; kolPivot.add(kol);
  const silKol = silindir(0.065, 0.065, 1.3, MAT.krom, 12); silKol.rotation.x = Math.PI / 2; silKol.position.set(0, 0.28, -0.6); kolPivot.add(silKol);
  const kepPivot = new THREE.Group(); kepPivot.position.z = -KOL; kolPivot.add(kepPivot);
  /* kaya kırıcı (hidrolik kırıcı): kolun devamında, uç aşağı bakar */
  const kepce = new THREE.Group(); kepPivot.add(kepce);
  const zx = (m) => { m.rotation.x = Math.PI / 2; return m; };
  const bag = kutu(0.44, 0.34, 0.28, MAT.sariKoyu, 0.04); bag.position.z = -0.1; kepce.add(bag);
  const pim = zx(silindir(0.07, 0.07, 0.5, MAT.krom, 10)); pim.rotation.set(0, 0, Math.PI / 2); pim.position.z = -0.06; kepce.add(pim);
  const govdeK = kutu(0.38, 0.38, 0.5, MAT.sari, 0.06); govdeK.position.z = -0.45; kepce.add(govdeK);
  [-1, 1].forEach((sx) => {
    const yan = kutu(0.03, 0.3, 0.42, MAT.siyah, 0.01); yan.position.set(sx * 0.2, 0, -0.45); kepce.add(yan);
    [-0.3, -0.6].forEach((z) => { const c = silindir(0.03, 0.03, 0.04, MAT.krom, 8); c.rotation.z = Math.PI / 2; c.position.set(sx * 0.225, 0.09, z); kepce.add(c); const c2 = c.clone(); c2.position.y = -0.09; kepce.add(c2); });
  });
  const hor = zx(silindir(0.035, 0.035, 0.7, MAT.siyah, 8)); hor.position.set(0.1, 0.24, 0.15); kepce.add(hor);
  const hor2 = hor.clone(); hor2.position.x = -0.1; kepce.add(hor2);
  const yaka = zx(silindir(0.13, 0.15, 0.12, MAT.siyah, 14)); yaka.position.z = -0.76; kepce.add(yaka);
  const kesici = new THREE.Group(); kesici.position.z = -0.8; kepce.add(kesici);
  const mil = zx(silindir(0.07, 0.07, 0.18, MAT.celik, 12)); mil.position.z = -0.09; kesici.add(mil);
  const sivri = golge(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.12, 12), MAT.celik)); sivri.rotation.x = -Math.PI / 2; sivri.position.z = -0.24; kesici.add(sivri);
  const uc = new THREE.Object3D(); uc.position.set(0, 0, -0.3); kesici.add(uc);
  kepce.scale.setScalar(1.3);
  e.userData.kol = { bomPivot, kolPivot, kepPivot, uc, kesici };
  bomPivot.rotation.x = 1.25; kolPivot.rotation.x = -1.51; kepPivot.rotation.x = -1.38;
  /* seviye parçaları */
  if (SEV >= 2) {
    [-1, 1].forEach((s) => { const b = kutu(0.03, 0.12, 2.2, MAT.sariKoyu, 0.01); b.position.set(s * 1.18, 0.38, 0.25); ust.add(b); });
    [-0.6, 0.6].forEach((x) => { const sap = kutu(0.04, 0.04, 0.3, MAT.siyah, 0.01); sap.position.set(x * 0.95, 1.2, -0.62); kabin.add(sap); const ay = kutu(0.04, 0.2, 0.14, MAT.krom, 0.02); ay.position.set(x * 1.05, 1.2, -0.75); kabin.add(ay); });
    const lm = M(0xFFF4D6, { roughness: 0.2 });
    [-0.3, 0.3].forEach((x) => { const l = kutu(0.18, 0.1, 0.08, MAT.siyah, 0.02); l.position.set(x, 1.5, -0.55); kabin.add(l); const c = kutu(0.14, 0.07, 0.02, lm, 0.01); c.position.set(x, 1.5, -0.6); kabin.add(c); });
  }
  if (SEV >= 3) {
    const eg2 = silindir(0.07, 0.07, 0.6, MAT.krom, 12); eg2.position.set(0.75, 1.55, 0.05); ust.add(eg2);
    const tepe = kure(0.12, M(0xF58A1F, { roughness: 0.25 }), 14, 8); tepe.position.set(0.3, 1.5, 0.3); tepe.scale.y = 0.8; kabin.add(tepe);
    kepce.scale.set(1.5, 1.5, 1.3);
  }
  if (SEV >= 4) { sivri.material = MAT.altin; mil.material = MAT.altin; }
  return e;
}

/* ---------------- kamyon ---------------- */
function kamyonYap() {
  const t = new THREE.Group();
  const kabin = kutu(1.9, 1.7, 2.3, MAT.mavi, 0.28); kabin.position.set(2.6, 1.35, 0); t.add(kabin);
  const kaput = kutu(1.0, 1.0, 2.2, MAT.mavi, 0.22); kaput.position.set(3.7, 1.0, 0); t.add(kaput);
  const cam = kutu(0.06, 0.7, 1.9, M(0x2A3B4C, { roughness: 0.1, metalness: 0.4 }), 0.02); cam.position.set(3.56, 1.75, 0); cam.rotation.z = -0.25; t.add(cam);
  [-1, 1].forEach((s) => { const y = kutu(1.0, 0.6, 0.04, M(0x2A3B4C, { roughness: 0.1, metalness: 0.4 }), 0.02); y.position.set(2.6, 1.7, s * 1.16); t.add(y); });
  const izgara = kutu(0.06, 0.55, 1.5, MAT.krom, 0.02); izgara.position.set(4.22, 0.95, 0); t.add(izgara);
  [-0.8, 0.8].forEach((z) => { const f = kutu(0.06, 0.2, 0.32, M(0xFFF7D6, { roughness: 0.2 }), 0.02); f.position.set(4.23, 0.95, z); t.add(f); });
  const tampon = kutu(0.25, 0.25, 2.3, MAT.gri, 0.06); tampon.position.set(4.25, 0.5, 0); t.add(tampon);
  const sasi = kutu(6.2, 0.3, 1.6, MAT.siyah, 0.04); sasi.position.set(0.9, 0.6, 0); t.add(sasi);
  const kasa = kutu(4.3, 0.22, 2.4, M(0x55585E, { roughness: 0.6, metalness: 0.3 }), 0.04); kasa.position.set(-0.55, 0.85, 0); t.add(kasa);
  [-1, 1].forEach((s) => { const k = kutu(4.3, 0.55, 0.1, M(0x6A6D73, { roughness: 0.55, metalness: 0.3 }), 0.03); k.position.set(-0.55, 1.2, s * 1.17); t.add(k); });
  const arka = kutu(0.1, 0.55, 2.4, M(0x6A6D73, { roughness: 0.55, metalness: 0.3 }), 0.03); arka.position.set(-2.67, 1.2, 0); t.add(arka);
  [3.4, -0.9, -2.0].forEach((x) => [-1, 1].forEach((s) => {
    const w = silindir(0.5, 0.5, 0.38, MAT.lastik, 22); w.rotation.x = Math.PI / 2; w.position.set(x, 0.5, s * 1.05); t.add(w);
    const j = silindir(0.26, 0.26, 0.4, MAT.jant, 16); j.rotation.x = Math.PI / 2; j.position.set(x, 0.5, s * 1.06); t.add(j);
  }));
  t.userData.yuk = new THREE.Group(); t.userData.yuk.position.set(-0.55, 0.96, 0); t.add(t.userData.yuk);
  return t;
}

/* ---------------- ganimet (altın parçası, taş) ---------------- */
const ganGeo = { a: new THREE.IcosahedronGeometry(0.2, 0), t: new THREE.OctahedronGeometry(0.2, 0) };
function ganimetYap(tip, renk) {
  const m = golge(new THREE.Mesh(ganGeo[tip], tip === 'a' ? MAT.altin : MAT[renk] || MAT.mor));
  if (tip === 't') m.scale.set(0.8, 1.5, 0.8); else m.scale.set(1.1, 0.8, 1);
  return m;
}
/* blok üstü süsler */
function susYap(tur, R) {
  const g = new THREE.Group();
  if (tur === 'altin') {
    for (let i = 0; i < 5; i++) { const m = golge(new THREE.Mesh(ganGeo.a, MAT.altin)); m.position.set((R() - 0.5) * 1.3, 0.86, (R() - 0.5) * 1.3); m.scale.set(1 + R(), 0.6 + R() * 0.4, 1 + R()); m.rotation.set(R() * 3, R() * 3, R() * 3); g.add(m); }
  } else {
    const mat = MAT[tur];
    for (let i = 0; i < 6; i++) { const m = golge(new THREE.Mesh(ganGeo.t, mat)); m.position.set((R() - 0.5) * 1.35, 0.95, (R() - 0.5) * 1.35); const s = 0.9 + R() * 1.0; m.scale.set(s * 0.7, s * 1.9, s * 0.7); m.rotation.set((R() - 0.5) * 0.8, R() * 3, (R() - 0.5) * 0.8); g.add(m); }
  }
  return g;
}

/* ---------------- satış alanı + tabela ---------------- */
const SATIS = new THREE.Vector3(0, 0, 7.2);
const halka = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.05, 48), new THREE.MeshBasicMaterial({ color: 0xFFE082, transparent: true, opacity: 0.85 }));
halka.rotation.x = -Math.PI / 2; halka.position.set(SATIS.x, 0.03, SATIS.z); sahne.add(halka);
const satYazi = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.8), new THREE.MeshBasicMaterial({ map: yaziDoku('SAT', 256, 86, '#FFF8E1', null, 72), transparent: true }));
satYazi.rotation.x = -Math.PI / 2; satYazi.position.set(SATIS.x, 0.04, SATIS.z); sahne.add(satYazi);
const kamyon = kamyonYap(); kamyon.position.set(0.4, 0, 12.4); sahne.add(kamyon);
const KAMYON_YER = kamyon.position.clone();

function tabelaYap() {
  const d = ALAN.deger * (1 + 0.1 * kat());
  const tex = doku(640, 400, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#C9CCCF'); gr.addColorStop(1, '#A9ADB2'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#7D8186'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = '#6A6E73'; [[22, 22], [w - 22, 22], [22, h - 22], [w - 22, h - 22]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); });
    g.fillStyle = '#3A2F28'; g.font = '800 40px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('FİYATLAR', w / 2, 62);
    const sat = [['#E8D3A2', 'Kum', Math.round(d) + ' 🪙'], ['#C98C7B', 'Kaya', Math.round(2 * d) + ' 🪙'], ['#3D3E45', 'Kara taş', Math.round(4 * d) + ' 🪙'], ['#F3C64B', 'Altın damar', Math.round(9 * d) + ' 🪙'], ['#9A63E8', 'Mor kristal', '1 💎'], ['#3FC79A', 'Yeşil kristal', '1 💎']];
    g.textAlign = 'left'; g.font = '700 30px system-ui,sans-serif';
    sat.forEach(([r, ad, f], i) => {
      const x = 40 + (i % 2) * 300, y = 120 + Math.floor(i / 2) * 92;
      g.fillStyle = r; g.beginPath(); g.moveTo(x, y + 20); g.lineTo(x + 28, y); g.lineTo(x + 56, y + 20); g.lineTo(x + 28, y + 40); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#3A2F28'; g.fillText(ad, x + 66, y + 14); g.fillStyle = '#5D4037'; g.fillText(f, x + 66, y + 48);
    });
  });
  const t = new THREE.Group();
  const pano = kutu(6.4, 4.0, 0.18, [MAT.gri, MAT.gri, MAT.gri, MAT.gri, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, metalness: 0.2 }), MAT.gri], 0);
  pano.position.y = 2.6; t.add(pano);
  [-2.6, 2.6].forEach((x) => { const d = silindir(0.1, 0.1, 2.6, MAT.gri, 10); d.position.set(x, 1.0, -0.1); t.add(d); });
  t.rotation.x = -0.35; t.scale.setScalar(0.62);
  return t;
}
let tabela = tabelaYap(); tabela.position.set(-7.6, 0, 6.2); tabela.rotation.y = 0.25; sahne.add(tabela);
/* süs: koniler, sandık */
[[5.5, 6.5], [6.6, 7.4], [-4.2, 8.6]].forEach(([x, z]) => {
  const k = silindir(0.03, 0.32, 0.8, MAT.turuncu, 16); k.position.set(x, 0.4, z); sahne.add(k);
  const b = kutu(0.6, 0.06, 0.6, MAT.turuncu, 0.02); b.position.set(x, 0.03, z); sahne.add(b);
  const s = silindir(0.16, 0.24, 0.12, MAT.beyaz, 16); s.position.set(x, 0.45, z); sahne.add(s);
});
[[8.5, 5.5], [9.3, 6.4], [8.8, 6.2, 1]].forEach(([x, z, ust]) => { const s = kutu(0.9, 0.9, 0.9, MAT.tahta, 0.05); s.position.set(x, ust ? 1.35 : 0.45, z); s.rotation.y = 0.3; sahne.add(s); });

/* seviyeye göre maden süsü (ışıklar yanıp sönmez, hepsi durağan) */
(() => {
  if (SEV >= 2) {
    const bez = [0xE53935, 0x1E88E5, 0xFDD835, 0x43A047];
    [[-12.2, -3.2], [12.2, -3.2], [-12.2, -20], [12.2, -20]].forEach(([x, z], i) => {
      const d = silindir(0.06, 0.06, 3.4, MAT.gri, 8); d.position.set(x, 1.7, z); sahne.add(d);
      const b = golge(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.7), M(bez[i % 4], { side: THREE.DoubleSide, roughness: 0.9 }))); b.position.set(x + (x < 0 ? 0.58 : -0.58), 3.0, z); sahne.add(b);
    });
  }
  if (SEV >= 3) {
    const yap = M(0x4C8C3A, { roughness: 0.9 }), gov = M(0x6B4A2E, { roughness: 0.9 });
    const R = rnd(9);
    for (let i = 0; i < 14; i++) {
      const sag = i % 2 ? 1 : -1, x = sag * (17.5 + R() * 4), z = -28 + i * 3 + R();
      const t = silindir(0.18, 0.24, 1.2, gov, 8); t.position.set(x, 0.6, z); sahne.add(t);
      for (let k = 0; k < 3; k++) { const c = golge(new THREE.Mesh(new THREE.ConeGeometry(1.2 - k * 0.3, 1.4, 10), yap)); c.position.set(x, 1.5 + k * 0.7, z); sahne.add(c); }
    }
    const kul = new THREE.Group(); kul.position.set(10.5, 0, 3.5); kul.rotation.y = -0.4; sahne.add(kul);
    const du = kutu(3.2, 2.2, 2.4, M(0xE9E2D0, { roughness: 0.8 }), 0.05); du.position.y = 1.1; kul.add(du);
    const ca = kutu(3.6, 0.25, 2.8, M(0x2F6DB5, { roughness: 0.6 }), 0.05); ca.position.y = 2.3; kul.add(ca);
    const kap_ = kutu(0.7, 1.4, 0.05, MAT.tahta, 0.02); kap_.position.set(-0.6, 0.7, 1.22); kul.add(kap_);
    const pen = kutu(0.9, 0.6, 0.05, M(0x9FC9E6, { roughness: 0.1 }), 0.02); pen.position.set(0.7, 1.3, 1.22); kul.add(pen);
    const lv = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), new THREE.MeshStandardMaterial({ map: yaziDoku('Tofita-san Maden', 512, 106, '#2F6DB5', '#FFFFFF', 64) }));
    lv.position.set(0, 1.95, 1.23); kul.add(lv);
  }
  if (SEV >= 4) {
    gunes.color.setHex(0xFFE2B8); sahne.environmentIntensity = 0.45;
    [-9, -3, 3, 9].forEach((x) => {
      const d = silindir(0.07, 0.09, 2.2, MAT.siyah, 8); d.position.set(x, 1.1, 9.6); sahne.add(d);
      const k = golge(new THREE.Mesh(ganGeo.t, MAT.mor)); k.scale.set(1.2, 2.2, 1.2); k.position.set(x, 2.5, 9.6); sahne.add(k);
    });
  }
})();
/* ---------------- bloklar ---------------- */
let bloklar = [];
const blokGeo = new RoundedBoxGeometry(HUC * 0.98, 1.7, HUC * 0.98, 2, 0.12);
function turSec(R, satir) {
  const derin = 1 - satir / SAT; /* uzak satırlar daha zengin */
  const k = kat(), z = R();
  const mor = 0.05 + 0.1 * derin + 0.01 * k, yesil = k >= 1 ? 0.03 + 0.04 * derin : 0, altin = 0.1 + 0.08 * derin, koyu = 0.12 + 0.12 * derin + 0.02 * k;
  if (z < mor) return 'mor';
  if (z < mor + yesil) return 'yesil';
  if (z < mor + yesil + altin) return 'altin';
  if (z < mor + yesil + altin + koyu) return 'koyu';
  return z < 0.62 ? 'kaya' : 'kum';
}
function alanKur(yukselt) {
  bloklar.forEach((b) => sahne.remove(b.m));
  bloklar = [];
  const R = rnd(1000 + kat() * 31 + ALAN.id.length);
  const carp = ALAN.hp * (1 + 0.15 * kat());
  for (let r = 0; r < SAT; r++) for (let c = 0; c < SUT; c++) {
    if (r === SAT - 1 && R() < 0.45) continue;
    const tur = turSec(R, r), T = TUR[tur];
    if (yukselt && Math.hypot(X0 + c * HUC - O.x, Z0 + r * HUC - O.z) < 3.2) continue; /* ekskavatörün altında blok çıkmasın */
    const m = new THREE.Mesh(blokGeo, blokMat[tur][0]); golge(m);
    const x = X0 + c * HUC, z = Z0 + r * HUC;
    m.position.set(x, 0.85, z); m.rotation.y = (R() - 0.5) * 0.06;
    if (T.susu) m.add(susYap(T.susu, R));
    sahne.add(m);
    const b = { m, x, z, tur, hp: T.hp * carp, hp0: T.hp * carp, yuk: yukselt ? 0 : 1, sars: 0 };
    if (yukselt) m.position.y = -0.9 - R() * 0.6;
    bloklar.push(b);
  }
  O.toplam = bloklar.length;
  sahne.remove(tabela); tabela = tabelaYap(); tabela.position.set(-7.6, 0, 6.2); tabela.rotation.y = 0.25; sahne.add(tabela);
}

/* ---------------- oyun durumu ---------------- */
const ex = ekskavatorYap(); sahne.add(ex);
const O = { x: 0, z: 3, a: 0, hedef: null, hiz: 0, kaz: 0, kazBlok: null, faz: 0, parca: [], gan: [], toz: [], ucan: [], yazi: [], kayit: 0, dur: false, bitti: false, satis: null, kamyonT: 0, toplam: 1, el: 0, gov: 0, vurT: 0, hpB: null };
ex.position.set(O.x, 0, O.z);
alanKur(false);

/* ---------------- HUD ---------------- */
function hud() {
  const y = DY.yakit(K), mx = Math.max(60, DY.yakitOrani(K) * 10);
  $('yb').style.width = Math.min(100, (y / mx) * 100) + '%';
  $('yb').style.background = y < 10 ? '#FFB74D' : '#66BB6A';
  $('ys').textContent = Math.ceil(y) + ' sn';
  $('al').textContent = Math.floor(DY.altin(K));
  $('ts').textContent = DY.tas(K);
  $('yz').textContent = DY.yildiz(K);
  $('kp').textContent = yukN() + '/' + kap();
  $('kp').parentNode.classList.toggle('dolu', yukN() >= kap());
  const yuzde = O.toplam ? (1 - bloklar.length / O.toplam) * 100 : 0;
  $('asb').style.width = yuzde.toFixed(1) + '%';
  $('asy').textContent = '%' + Math.floor(yuzde);
  $('asn').textContent = 'Aşama ' + (kat() + 1);
}
const bHat = window.OKU.hat((t) => { $('bal').textContent = t; $('bal').classList.add('acik'); }, () => $('bal').classList.remove('acik')); setInterval(() => bHat.adim(0.2), 200);
function balon(t, sn) { bHat.yaz(t, sn || 3); }
function panel(html) { $('pi').innerHTML = html; $('pn').style.display = 'flex'; O.dur = true; }
function panelKapat() { $('pn').style.display = 'none'; $('pn').style.background = $('pn').style.alignItems = $('pi').style.maxWidth = ''; O.dur = false; O.son = performance.now(); }
window.__panelKapat = panelKapat;
function yuzenYazi(dunya, metin, renk) {
  const d = document.createElement('div'); d.className = 'yy'; d.textContent = metin; d.style.color = renk || '#FFF8E1'; $('yyk').appendChild(d);
  O.yazi.push({ d, p: dunya.clone(), t: 0 });
}

const isaret = new THREE.Object3D();
/* ---------------- kumanda ---------------- */
const MOD_AD = { oto: '🎮 Otomatik', manuel: '🕹️ Manuel' };
function kumandaKur() {
  Object.keys(C).forEach((x) => { C[x] = 0; });
  const k = $('kum');
  if (MOD === 'oto') {
    k.innerHTML = '<div class="ks dpad"><button data-c="yu" data-v="1" class="u">▲</button><button data-c="sol" data-v="1" class="l">◀</button><button data-c="sag" data-v="1" class="r">▶</button><button data-c="ya" data-v="1" class="d">▼</button></div>' +
      '<div class="kr"><button data-c="kir" data-v="1" class="kir">🔨<b>KIR</b></button></div>';
  } else {
    const T = [['bom', 1, 'Bom', '⬆'], ['bom', -1, 'Bom', '⬇'], ['kol', -1, 'Kol', 'içeri'], ['kol', 1, 'Kol', 'dışarı'], ['kep', 1, 'Kırıcı', '⤵'], ['kep', -1, 'Kırıcı', '⤴'], ['gov', 1, 'Dön', '⟲'], ['gov', -1, 'Dön', '⟳']];
    k.innerHTML = '<div class="ks"><div id="joy" class="joy"><div id="joyb"></div><span class="j1">ileri</span><span class="j2">geri</span></div></div>' +
      '<div class="kr tus4">' + T.map(([c, v, a, b]) => '<button data-c="' + c + '" data-v="' + v + '" class="t-' + c + '"><i>' + a + '</i>' + b + '</button>').join('') + '<button data-c="vur" data-v="1" class="t-vur">🔨 VUR</button></div>';
    const j = $('joy'), jb = $('joyb'); let pid = null;
    const tasi = (e) => { const r = j.getBoundingClientRect(), R = r.width / 2; let dx = (e.clientX - r.left - R) / (R * 0.75), dy = (e.clientY - r.top - R) / (R * 0.75); const u = Math.hypot(dx, dy); if (u > 1) { dx /= u; dy /= u; } C.jx = dx; C.jy = dy; jb.style.transform = 'translate(' + dx * R * 0.6 + 'px,' + dy * R * 0.6 + 'px)'; };
    j.addEventListener('pointerdown', (e) => { pid = e.pointerId; j.setPointerCapture(pid); tasi(e); e.preventDefault(); });
    j.addEventListener('pointermove', (e) => { if (e.pointerId === pid) tasi(e); });
    const birak = (e) => { if (e.pointerId !== pid) return; pid = null; C.jx = 0; C.jy = 0; jb.style.transform = ''; };
    j.addEventListener('pointerup', birak); j.addEventListener('pointercancel', birak); j.addEventListener('lostpointercapture', birak);
  }
  k.querySelectorAll('button[data-c]').forEach((b) => {
    const c = b.dataset.c, v = Number(b.dataset.v);
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); C[c] = v; b.classList.add('bas'); e.preventDefault(); });
    const bit = () => { if (C[c] === v) C[c] = 0; b.classList.remove('bas'); };
    b.addEventListener('pointerup', bit); b.addEventListener('pointercancel', bit); b.addEventListener('lostpointercapture', bit);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
  $('mod').textContent = MOD_AD[MOD];
}
function modDegis() { MOD = MOD === 'oto' ? 'manuel' : 'oto'; lsYaz('bd_maden3d_mod', MOD); kumandaKur(); balon(MOD === 'oto' ? '🎮 Otomatik: yön tuşlarıyla sür, KIR tuşuna basılı tut.' : '🕹️ Manuel: soldaki kolla sür. Bom ve kolla kırıcıyı taşın üstüne getir, VUR tuşuna bas.', 4); }
const TUS = { ArrowUp: ['yu', 1, 'jy', -1], ArrowDown: ['ya', 1, 'jy', 1], ArrowLeft: ['sol', 1, 'jx', -1], ArrowRight: ['sag', 1, 'jx', 1], ' ': ['kir', 1, 'vur', 1], w: [0, 0, 'bom', 1], s: [0, 0, 'bom', -1], q: [0, 0, 'kol', -1], e: [0, 0, 'kol', 1], z: [0, 0, 'kep', -1], x: [0, 0, 'kep', 1], a: [0, 0, 'gov', 1], d: [0, 0, 'gov', -1] };
function tusla(e, bas) { const t = TUS[e.key.length === 1 ? e.key.toLowerCase() : e.key]; if (!t) return; e.preventDefault(); const [c, v] = MOD === 'oto' ? [t[0], t[1]] : [t[2], t[3]]; if (c) C[c] = bas ? v : 0; }
window.addEventListener('keydown', (e) => tusla(e, true)); window.addEventListener('keyup', (e) => tusla(e, false));
window.addEventListener('blur', () => Object.keys(C).forEach((x) => { C[x] = 0; }));
function ucNokta() { ex.updateMatrixWorld(true); const v = new THREE.Vector3(); ex.userData.kol.uc.getWorldPosition(v); return v; }
/* kırıcı ucu taşa vururken kısa ileri-geri gider; taştan küçük kırıntılar ve toz çıkar (kıvılcım yok) */
function dovme(acik, dt, b) {
  const ks = ex.userData.kol.kesici; O.dovT = (O.dovT || 0) + dt;
  ks.position.z = acik ? -0.8 - 0.06 * Math.abs(Math.sin(O.dovT * Math.PI * 6)) : -0.8;
  if (acik && b) { O.kirT = (O.kirT || 0) - dt; if (O.kirT <= 0) { O.kirT = 0.18; const u = ucNokta(); kirinti(b, u, 2); if (Math.random() < 0.5) tozYap(u.x, 1.75, u.z, 1); } }
}
function kirinti(b, u, n) {
  const pm = parcaMat(b.tur);
  for (let i = 0; i < n; i++) {
    const m = golge(new THREE.Mesh(parcaGeo, pm)); const s = 0.25 + Math.random() * 0.3; m.scale.setScalar(s);
    m.position.set(u.x, 1.75, u.z); sahne.add(m);
    const a = Math.random() * 6.28, h = 0.8 + Math.random() * 1.4;
    O.parca.push({ m, vx: Math.cos(a) * h, vy: 1.8 + Math.random() * 1.6, vz: Math.sin(a) * h, t: 0.6, s });
  }
}
const _pmat = {};
function parcaMat(tur) { return _pmat[tur] || (_pmat[tur] = new THREE.MeshStandardMaterial({ color: new THREE.Color(TUR[tur].taban), roughness: 0.9 })); }
function vur(b, guc, uc) {
  b.hp -= guc; b.sars = 1;
  if (uc) { tozYap(uc.x, 1.75, uc.z, 2); kirinti(b, uc, 4); } else tozYap(b.x, 1.7, b.z + 0.6, 2);
  O.hpB = { b, t: 1.6 };
  const oran = b.hp / b.hp0;
  if (b.hp <= 0) kir(b);
  else b.m.material = blokMat[b.tur][oran < 0.2 ? 4 : oran < 0.4 ? 3 : oran < 0.6 ? 2 : oran < 0.85 ? 1 : 0];
}
/* renk kutusu altta açılır, ekskavatör görünür kalır */
function renkAc() {
  if ($('pn').style.display === 'flex') return;
  panel('<div id="pR"></div><button id="pT" style="font:inherit;font-size:20px;font-weight:800;border:0;border-radius:14px;padding:12px 28px;background:#2F7D33;color:#fff">Tamam</button>');
  $('pn').style.background = 'none'; $('pn').style.alignItems = 'flex-end'; $('pi').style.maxWidth = '640px';
  $('pR').replaceWith(window.ARENK.pano({ baslik: 'Ekskavatörünün rengini seç', kendi: '#' + new THREE.Color(BOYA.g).getHexString(), secili: window.ARENK.al('maden3d', 'ex'), sec: (r) => { window.ARENK.koy('maden3d', 'ex', r); renkUygula(); } }));
  $('pT').onclick = panelKapat;
}
function bakimYaz() { const b = $('bak'); b.textContent = '🔧 %' + Math.round(BAKIM); b.classList.toggle('dolu', BAKIM < 50); }
function bakimYap() {
  if (BAKIM >= 95) { balon('🔧 Ekskavatörün tertemiz!'); return; }
  if (DY.yakit(K) < 10) { balon('🔧 Bakım için 10 sn yakıt lazım. Bulmacada 🌟 topla!', 4); return; }
  DY.yakitHarca(K, 10); BAKIM = 100; lsYaz('bd_maden3d_bakim', BAKIM); kaydet(); bakimRenk(); bakimYaz();
  balon('🔧 Bakım tamam! Yağlandı, yıkandı, pırıl pırıl. (10 sn yakıt)', 4); O.el = 2;
}
/* ---------------- yardımcılar ---------------- */
const EX_R = 1.75;
function carpis(nx, nz) {
  /* daire - kare çarpışması */
  for (const b of bloklar) {
    if (b.yuk < 0.9) continue;
    const h = HUC * 0.49;
    const cx = Math.max(b.x - h, Math.min(nx, b.x + h)), cz = Math.max(b.z - h, Math.min(nz, b.z + h));
    const dx = nx - cx, dz = nz - cz, d = Math.hypot(dx, dz);
    if (d < EX_R) { if (d < 1e-4) { nz += EX_R; continue; } nx = cx + (dx / d) * EX_R; nz = cz + (dz / d) * EX_R; }
  }
  nx = Math.max(SINIR.x0 + EX_R * 0.6, Math.min(SINIR.x1 - EX_R * 0.6, nx));
  nz = Math.max(SINIR.z0 + EX_R, Math.min(SINIR.z1, nz));
  return [nx, nz];
}
function ondekiBlok() {
  const fx = -Math.sin(O.a), fz = -Math.cos(O.a);
  const hb = O.hedef && O.hedef.blok;
  if (hb && bloklar.includes(hb)) { /* dokunulan blok erişimdeyse önce o */
    const dx = hb.x - O.x, dz = hb.z - O.z, d = Math.hypot(dx, dz);
    if (d < 3.9) return (dx * fx + dz * fz) / d > 0.9 ? hb : null;
  }
  let en = null, ed = 1e9;
  for (const b of bloklar) {
    if (b.yuk < 0.9) continue;
    const dx = b.x - O.x, dz = b.z - O.z, d = Math.hypot(dx, dz);
    if (d > 3.6 || d < 0.5) continue;
    const on = (dx * fx + dz * fz) / d;
    if (on < 0.72) continue;
    const skor = d - on;
    if (skor < ed) { ed = skor; en = b; }
  }
  return en;
}
function tozYap(x, y, z, n) {
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(tozGeo, new THREE.MeshStandardMaterial({ color: 0xD9C7A8, roughness: 1, transparent: true, opacity: 0.3, depthWrite: false }));
    m.position.set(x + (Math.random() - 0.5) * 0.9, y, z + (Math.random() - 0.5) * 0.9); sahne.add(m);
    O.toz.push({ m, t: 0, vy: 0.3 + Math.random() * 0.3 });
  }
}
const tozGeo = new THREE.SphereGeometry(0.35, 10, 8);
const parcaGeo = new THREE.DodecahedronGeometry(0.22, 0);
const yariGeo = new RoundedBoxGeometry(0.94, 0.82, 0.94, 2, 0.08);
function kir(b) {
  const T = TUR[b.tur], d = ALAN.deger * (1 + 0.1 * kat());
  BAKIM = Math.max(0, BAKIM - 1.5); lsYaz('bd_maden3d_bakim', Math.round(BAKIM * 10) / 10); bakimRenk(); bakimYaz();
  const renk = new THREE.Color(T.taban);
  const pm = new THREE.MeshStandardMaterial({ color: renk, roughness: 0.9 });
  for (let i = 0; i < 8; i++) {
    const m = golge(new THREE.Mesh(parcaGeo, pm)); const s = 0.6 + Math.random() * 0.9; m.scale.setScalar(s);
    m.position.set(b.x + (Math.random() - 0.5) * 1.4, 0.4 + Math.random() * 1.2, b.z + (Math.random() - 0.5) * 1.4); sahne.add(m);
    const a = Math.random() * 6.28, h = 1 + Math.random() * 1.8;
    O.parca.push({ m, vx: Math.cos(a) * h, vy: 1.5 + Math.random() * 2, vz: Math.sin(a) * h, t: 0, s });
  }
  tozYap(b.x, 0.6, b.z, 5);
  /* ganimet */
  T.ganimet.forEach(([tip, adet, deger]) => {
    for (let i = 0; i < adet; i++) {
      const m = ganimetYap(tip, T.susu === 'yesil' ? 'yesil' : 'mor'); sahne.add(m);
      m.position.set(b.x, 1.0, b.z);
      const a = Math.random() * 6.28, h = 0.8 + Math.random() * 1.2;
      O.gan.push({ m, tip, v: tip === 'a' ? deger * d : 1, x: b.x, z: b.z, vx: Math.cos(a) * h, vy: 3 + Math.random(), vz: Math.sin(a) * h, y: 1.0, yerde: false, t: 0, top: false });
    }
  });
  /* blok 8 büyük parçaya ayrılıp yıkılır, parçalar yere düşüp yavaşça küçülür */
  sahne.remove(b.m);
  const sm = blokMat[b.tur][4];
  for (let ix = -1; ix <= 1; ix += 2) for (let iy = 0; iy < 2; iy++) for (let iz = -1; iz <= 1; iz += 2) {
    const m = golge(new THREE.Mesh(yariGeo, sm));
    m.position.set(b.x + ix * 0.49, 0.43 + iy * 0.85, b.z + iz * 0.49); m.rotation.y = b.m.rotation.y; sahne.add(m);
    const h = 0.9 + Math.random() * 1.1;
    O.ucan.push({ m, vx: ix * h + (Math.random() - 0.5) * 0.6, vy: 1 + iy * 1.6 + Math.random(), vz: iz * h + (Math.random() - 0.5) * 0.6, rx: (Math.random() - 0.5) * 4, rz: (Math.random() - 0.5) * 4, t: 0 });
  }
  bloklar = bloklar.filter((x) => x !== b);
  if (!bloklar.length) {
    K.kat[ALAN.id] = kat() + 1; kaydet();
    balon('⬇️ Aşama ' + (kat() + 1) + '! Yeni bloklar geliyor. Taşlar daha değerli.', 4);
    setTimeout(() => alanKur(true), 1600);
  }
}

/* ---------------- satış ---------------- */
function satisBasla() {
  if (O.satis || yukN() <= 0) return;
  const n = Math.min(yukN(), 14);
  O.satis = { kalan: n, t: 0, toplam: yukN() };
}
const yukGeo = new RoundedBoxGeometry(0.5, 0.32, 0.5, 2, 0.05);
const yukMatlar = [new THREE.MeshStandardMaterial({ color: 0xE9C24A, roughness: 0.35, metalness: 0.9 }), new THREE.MeshStandardMaterial({ color: 0xC98C7B, roughness: 0.9 }), new THREE.MeshStandardMaterial({ color: 0x9A63E8, roughness: 0.2 })];
function kasayaKoy() {
  const y = kamyon.userData.yuk, i = y.children.length;
  if (i >= 48) return;
  const m = golge(new THREE.Mesh(yukGeo, yukMatlar[i % 3]));
  const kat_ = Math.floor(i / 24), j = i % 24;
  m.position.set(-1.8 + (j % 8) * 0.52, 0.17 + kat_ * 0.34, -0.8 + Math.floor(j / 8) * 0.8);
  y.add(m);
}

/* ---------------- döngü ---------------- */
let son = performance.now();
function boyut() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); kanvas.style.width = w + 'px'; kanvas.style.height = h + 'px';
  kamera.aspect = w / h; kamera.updateProjectionMatrix();
}
window.addEventListener('resize', boyut); boyut();
const kamHedef = new THREE.Vector3(O.x, 0, O.z - 2);
function kameraAyarla(yumusak) {
  const f = Math.min(1.7, Math.max(1, 0.8 / kamera.aspect));
  /* hedef aracın biraz önünde: araç ekranın alt yarısında kalır, üstteki yazılar kolu kapatmaz */
  const hx = O.x * 0.75, hz = Math.min(6, O.z - 3.8);
  const h = new THREE.Vector3(hx, 0, hz);
  if (yumusak) kamHedef.lerp(h, 0.06); else kamHedef.copy(h);
  O.kamY = O.kamY == null ? (MOD === 'manuel' ? 11.5 : 15.5) : O.kamY + ((MOD === 'manuel' ? 11.5 : 15.5) - O.kamY) * 0.05; /* manuelde kol daha iyi görünsün diye daha yandan */
  kamera.position.set(kamHedef.x, O.kamY * f, kamHedef.z + 13.5 * f);
  kamera.lookAt(kamHedef);
  gunes.position.set(kamHedef.x + 9, 24, kamHedef.z + 6); gunes.target.position.copy(kamHedef);
}
kameraAyarla(false);

function guncelle(dt, now) {
  if (DY.molaKalan(K) > 0) { O.dur = true; kaydet(); DY.molaGoster && DY.molaGoster(() => { O.dur = false; }); return; }
  let yak = DY.yakit(K);
  if (yak <= 0) {
    if (DY.yildiz(K) > 0) { const n = DY.yakitDoldur(K); kaydet(); balon('🌟 ' + n + ' yıldız yakıta dönüştü!'); yak = DY.yakit(K); }
    else if (!O.bitti) { O.bitti = true; O.hedef = null; kaydet(); yakitBitti(); }
  }
  const dolu = yukN() >= kap();
  let hareket = false, kolHareket = false;
  const k = ex.userData.kol;
  const calisir = yak > 0 && !O.satis;
  /* sürüş: iki modda da palet kumandası (ileri/geri + yerinde dönüş) */
  let ileri = 0, don = 0;
  if (calisir) {
    if (MOD === 'manuel') { ileri = -C.jy; don = -C.jx; }
    else { ileri = (C.yu ? 1 : 0) - (C.ya ? 1 : 0); don = (C.sol ? 1 : 0) - (C.sag ? 1 : 0); }
  }
  if (Math.abs(ileri) < 0.12) ileri = 0;
  if (Math.abs(don) < 0.12) don = 0;
  const hiz = 3.6 + 0.45 * DY.lv(K, 'hiz');
  O.hizH = O.hizH || 0; O.hizH += (ileri * hiz - O.hizH) * Math.min(1, dt * 5); /* yumuşak kalkış/duruş */
  O.donH = O.donH || 0; O.donH += (don * 1.6 - O.donH) * Math.min(1, dt * 6);
  O.a += O.donH * dt * (O.hizH < -0.1 ? -1 : 1) * (Math.abs(O.hizH) > 0.1 ? 0.8 : 1);
  if (Math.abs(O.hizH) > 0.02) {
    const ox = O.x, oz = O.z;
    [O.x, O.z] = carpis(O.x - Math.sin(O.a) * O.hizH * dt, O.z - Math.cos(O.a) * O.hizH * dt);
    O.hiz = (Math.hypot(O.x - ox, O.z - oz) / dt) * Math.sign(O.hizH);
  } else O.hiz = 0;
  hareket = Math.abs(O.hizH) > 0.05 || Math.abs(O.donH) > 0.05;
  O.palet = [O.hiz + O.donH * 1.2, O.hiz - O.donH * 1.2];
  const guc = (1 + 0.35 * DY.lv(K, 'guc')) * (1 + 0.1 * (SEV - 1));
  let b = null;
  O.vurT = Math.max(0, (O.vurT || 0) - dt);
  if (MOD !== 'manuel') {
    /* otomatik: KIR basılıyken kol kendisi kaldırıp indirir, öndeki bloğa vurur */
    O.gov += (0 - O.gov) * Math.min(1, dt * 4);
    b = calisir ? ondekiBlok() : null;
    O.kazBlok = b;
    /* döngü: 0-0.3 iner, 0.3-0.8 kırıcı taşa dayanıp döver, 0.8-1 kalkar */
    let dov = false;
    if (C.kir && calisir) {
      const once = O.faz; O.faz += dt / 1.1; kolHareket = true;
      if (O.faz >= 0.3 && O.faz < 0.8 && b) dov = true;
      if (b && once < 0.55 && O.faz >= 0.55) vur(b, guc, ucNokta());
      if (O.faz >= 1) O.faz -= 1;
    } else O.faz = Math.max(0, O.faz - dt * 2);
    const f = C.kir && calisir ? O.faz : 0;
    const inme = f < 0.3 ? Math.sin((f / 0.3) * Math.PI * 0.5) : f < 0.8 ? 1 : Math.cos(((f - 0.8) / 0.2) * Math.PI * 0.5);
    const hedB = 1.25 - 0.15 * inme, hedK = -1.51 - 0.24 * inme, hedC = -1.38 + 0.36 * inme;
    k.bomPivot.rotation.x += (hedB - k.bomPivot.rotation.x) * Math.min(1, dt * 10);
    k.kolPivot.rotation.x += (hedK - k.kolPivot.rotation.x) * Math.min(1, dt * 10);
    k.kepPivot.rotation.x += (hedC - k.kepPivot.rotation.x) * Math.min(1, dt * 10);
    dovme(dov, dt, b);
  } else {
    /* manuel: gerçek ekskavatör gibi bom, kol, kepçe ve üst gövde ayrı ayrı */
    const sinirla = (v, a, z) => Math.max(a, Math.min(z, v));
    if (calisir) {
      const eB = k.bomPivot.rotation.x, eK = k.kolPivot.rotation.x, eC = k.kepPivot.rotation.x;
      k.bomPivot.rotation.x = sinirla(eB + C.bom * 0.8 * dt, -0.3, 1.5);
      k.kolPivot.rotation.x = sinirla(eK + C.kol * 1.0 * dt, -2.3, -0.35);
      k.kepPivot.rotation.x = sinirla(eC + C.kep * 1.6 * dt, -2.2, 0.7);
      O.gov += C.gov * 1.1 * dt;
      kolHareket = C.bom || C.kol || C.kep || C.gov || C.vur;
      /* kepçe ucu bir bloğa değiyor mu? */
      ex.updateMatrixWorld(true);
      const uc = new THREE.Vector3(); k.uc.getWorldPosition(uc);
      O.kazBlok = null;
      for (const bl of bloklar) {
        if (bl.yuk < 0.9) continue;
        if (Math.abs(uc.x - bl.x) < 1.05 && Math.abs(uc.z - bl.z) < 1.05 && uc.y < 1.9) { b = bl; break; }
      }
      if (b) {
        O.kazBlok = b;
        /* blok içine gömülmesin: aşağı inen hareketi geri al */
        if (uc.y < 1.6) { k.bomPivot.rotation.x = Math.max(k.bomPivot.rotation.x, eB); k.kolPivot.rotation.x = eK; k.kepPivot.rotation.x = eC; }
        if (C.vur && O.vurT <= 0) { O.vurT = 0.55; vur(b, guc, uc); }
      }
      dovme(!!(C.vur && b), dt, b);
    }
  }
  ex.userData.ust.rotation.y = O.gov;
  if (hareket || kolHareket) DY.yakitHarca(K, dt);
  /* palet dokusu (iki palet ayrı döner) */
  ex.userData.paletler.forEach((m, i) => { m.map.offset.y = (m.map.offset.y + (O.palet ? O.palet[i] : 0) * dt * 0.25 + 10) % 1; });
  ex.position.set(O.x, 0, O.z); ex.rotation.y = O.a;
  /* sürücü: kollar levyede, satışta el sallar */
  const s = ex.userData.surucu, [sol, sag] = s.userData.kollar;
  O.el = Math.max(0, O.el - dt);
  if (O.el > 0) { sag.rotation.x = -2.6; sag.rotation.z = -0.3; sag.userData.dirsek.rotation.x = -0.4 + Math.sin(now / 160) * 0.35; }
  else { sag.rotation.x = -0.5 + Math.sin(now / 300) * (hareket || kolHareket ? 0.08 : 0); sag.rotation.z = 0; sag.userData.dirsek.rotation.x = -0.9; }
  sol.rotation.x = -0.5 + Math.cos(now / 300) * (hareket || kolHareket ? 0.08 : 0);
  s.userData.bas.rotation.y = Math.sin(now / 2200) * 0.15;
  /* blok sarsılması (çok küçük) ve yükselme */
  bloklar.forEach((bl) => {
    if (bl.yuk < 1) { bl.yuk = Math.min(1, bl.yuk + dt / 1.5); bl.m.position.y = -0.9 + 1.75 * (1 - Math.pow(1 - bl.yuk, 3)); }
    if (bl.sars > 0) { bl.sars = Math.max(0, bl.sars - dt * 4); const q = 1 - 0.03 * Math.sin(bl.sars * Math.PI); bl.m.scale.set(q, 1, q); }
  });
  /* kırılan bloğun ufalanması */
  O.ucan = O.ucan.filter((u) => {
    u.t += dt; const p = u.m.position; u.vy -= 12 * dt; p.x += u.vx * dt; p.y += u.vy * dt; p.z += u.vz * dt;
    if (p.y < 0.42) { p.y = 0.42; u.vy = Math.abs(u.vy) * 0.2; u.vx *= 0.5; u.vz *= 0.5; u.rx *= 0.4; u.rz *= 0.4; }
    u.m.rotation.x += u.rx * dt; u.m.rotation.z += u.rz * dt;
    if (u.t > 1.6) { const q = Math.max(0.001, 1 - (u.t - 1.6) / 0.9); u.m.scale.setScalar(q); p.y = Math.max(0.42 * q, p.y - dt * 0.5); }
    if (u.t > 2.5) { sahne.remove(u.m); return false; } return true;
  });
  /* parçalar */
  O.parca = O.parca.filter((p) => {
    p.t += dt; p.vy -= 12 * dt; p.m.position.x += p.vx * dt; p.m.position.z += p.vz * dt; p.m.position.y += p.vy * dt;
    if (p.m.position.y < 0.12 * p.s) { p.m.position.y = 0.12 * p.s; p.vy = Math.abs(p.vy) * 0.25; p.vx *= 0.6; p.vz *= 0.6; }
    p.m.rotation.x += p.vx * dt; p.m.rotation.z += p.vz * dt;
    if (p.t > 1.8) { const q = Math.max(0, 1 - (p.t - 1.8) / 0.8) * p.s; p.m.scale.setScalar(q); }
    if (p.t > 2.6) { sahne.remove(p.m); return false; }
    return true;
  });
  /* toz */
  O.toz = O.toz.filter((t) => { t.t += dt / 1.2; t.m.position.y += t.vy * dt; t.m.scale.setScalar(0.5 + t.t * 1.4); t.m.material.opacity = 0.3 * (1 - t.t); if (t.t >= 1) { sahne.remove(t.m); t.m.material.dispose(); return false; } return true; });
  /* ganimet: düşer, yerde döner, yakınsa çekilir */
  const mk = 4.5 + 0.6 * DY.lv(K, 'miknatis');
  let yeniDolu = yukN() >= kap();
  O.gan = O.gan.filter((g) => {
    g.t += dt;
    if (g.top) {
      g.c += dt / 0.4; const hx = O.x, hz = O.z, q = Math.min(1, g.c);
      g.m.position.set(g.bx + (hx - g.bx) * q, g.by + Math.sin(q * Math.PI) * 1.2 + (2 - g.by) * q, g.bz + (hz - g.bz) * q); g.m.scale.multiplyScalar(0.985);
      if (q >= 1) { sahne.remove(g.m); return false; }
      return true;
    }
    if (!g.yerde) {
      g.vy -= 12 * dt; g.x += g.vx * dt; g.z += g.vz * dt; g.y += g.vy * dt;
      if (g.y < 0.25) { g.y = 0.25; if (Math.abs(g.vy) < 2) { g.yerde = true; } g.vy = Math.abs(g.vy) * 0.35; g.vx *= 0.5; g.vz *= 0.5; }
    } else g.y = 0.25 + Math.sin(g.t * 2.2) * 0.05;
    g.m.position.set(g.x, g.y, g.z); g.m.rotation.y += dt * 1.2;
    if (g.yerde && !yeniDolu && Math.hypot(g.x - O.x, g.z - O.z) < mk) {
      if (g.tip === 'a') K.yuk.a = (K.yuk.a || 0) + g.v; else K.yuk.t = (K.yuk.t || 0) + 1;
      K.yuk.n = (K.yuk.n || 0) + 1; K.yukT = Date.now();
      g.top = true; g.c = 0; g.bx = g.x; g.by = g.y; g.bz = g.z;
      yeniDolu = yukN() >= kap();
    }
    return true;
  });
  $('ok').style.opacity = yukN() >= kap() && !O.satis ? '1' : '0';
  /* satış: sarı halkaya girince yük kamyona uçar */
  if (!O.satis && yukN() > 0 && Math.hypot(O.x - SATIS.x, O.z - SATIS.z) < 2.3 && O.kamyonT <= 0) satisBasla();
  if (O.satis) {
    const S = O.satis; S.t += dt;
    if (S.kalan > 0 && S.t > 0.12) {
      S.t = 0; S.kalan--;
      const m = golge(new THREE.Mesh(yukGeo, yukMatlar[S.kalan % 3])); sahne.add(m);
      const bas = new THREE.Vector3(O.x, 2, O.z), hed = kamyon.position.clone().add(new THREE.Vector3(-0.6 + (Math.random() - 0.5) * 2.5, 1.3, (Math.random() - 0.5) * 1.4));
      O.ucanYuk = O.ucanYuk || []; O.ucanYuk.push({ m, bas, hed, t: 0 });
    }
    if (S.kalan <= 0 && !(O.ucanYuk || []).length) {
      const r = DY.bosalt(K); K.yuk = { a: 0, t: 0, n: 0 }; kaydet();
      const ad = Math.floor(r.a);
      yuzenYazi(new THREE.Vector3(kamyon.position.x, 3.5, kamyon.position.z), '+' + ad + ' 🪙' + (r.t ? '  +' + r.t + ' 💎' : ''), '#FFF3C4');
      balon('🚚 Kamyona yüklendi! +' + ad + ' 🪙' + (r.t ? ' ve +' + r.t + ' 💎' : ''));
      O.el = 2.2; O.satis = null;
      if (kamyon.userData.yuk.children.length >= 30) { O.kamyonT = 7; }
    }
  }
  if (O.ucanYuk) O.ucanYuk = O.ucanYuk.filter((u) => {
    u.t += dt / 0.55; const q = Math.min(1, u.t);
    u.m.position.lerpVectors(u.bas, u.hed, q); u.m.position.y += Math.sin(q * Math.PI) * 2.2;
    if (q >= 1) { sahne.remove(u.m); kasayaKoy(); return false; } return true;
  });
  /* kamyon dolunca gidip boş döner (yavaş) */
  if (O.kamyonT > 0) {
    O.kamyonT -= dt; const t = 7 - O.kamyonT;
    let x = KAMYON_YER.x;
    if (t < 3) x += Math.pow(t / 3, 2) * 40; else if (t < 4) { x = KAMYON_YER.x - 40; kamyon.userData.yuk.clear(); } else x = KAMYON_YER.x - 40 * Math.pow(1 - (t - 4) / 3, 2);
    kamyon.position.x = x;
    if (O.kamyonT <= 0) kamyon.position.copy(KAMYON_YER);
  }
  /* dayanıklılık çubuğu */
  const hb = $('hpbar');
  if (O.hpB && O.hpB.t > 0 && bloklar.includes(O.hpB.b)) {
    O.hpB.t -= dt; const bb = O.hpB.b, p = new THREE.Vector3(bb.x, 2.6, bb.z).project(kamera);
    hb.style.opacity = '1'; hb.style.transform = 'translate(-50%,-50%) translate(' + ((p.x + 1) / 2) * window.innerWidth + 'px,' + ((1 - p.y) / 2) * window.innerHeight + 'px)';
    hb.firstChild.style.width = Math.max(0, (bb.hp / bb.hp0) * 100) + '%';
  } else hb.style.opacity = '0';
  /* yüzen yazılar */
  O.yazi = O.yazi.filter((y) => {
    y.t += dt / 2; const p = y.p.clone(); p.y += y.t * 1.5; p.project(kamera);
    y.d.style.transform = 'translate(-50%,-50%) translate(' + ((p.x + 1) / 2) * window.innerWidth + 'px,' + ((1 - p.y) / 2) * window.innerHeight + 'px)';
    y.d.style.opacity = String(Math.min(1, (1 - y.t) * 2));
    if (y.t >= 1) { y.d.remove(); return false; } return true;
  });
  /* yön oku: kepçe doluysa satışa */
  O.kayit += dt; if (O.kayit > 3) { O.kayit = 0; kaydet(); }
  hud();
}
function yakitBitti() {
  if (yukN()) { DY.bosalt(K); K.yuk = { a: 0, t: 0, n: 0 }; kaydet(); }
  panel('<div style="font-size:50px">⛽</div><div class="pb">Yakıt bitti!</div><div class="pm">Bulmacada soruları dikkatle bil, 🌟 topla. Her yıldız ekskavatörüne yakıt olur!</div><div class="ps"><button id="pB" class="yesil">🧩 Bulmacaya git</button><button id="pM">⛏️ Madene dön</button></div>');
  $('pB').onclick = () => { kaydet(); location.href = '../'; };
  $('pM').onclick = () => { kaydet(); location.href = '../madeni/'; };
}
function cerceve(now) {
  const dt = Math.min(0.05, (now - son) / 1000); son = now;
  if (!O.dur) guncelle(dt, now);
  kameraAyarla(true);
  renderer.render(sahne, kamera);
  if (!window.__testDur) requestAnimationFrame(cerceve);
}
/* test için: döngüyü durdurup adım adım ilerletme */
window.__oyun = { O, K: () => K, adim: (sn, n, cizme) => { for (let i = 0; i < (n || 1); i++) { if (!O.dur) guncelle(sn || 1 / 30, performance.now()); kameraAyarla(true); } if (!cizme) renderer.render(sahne, kamera); }, bloklar: () => bloklar, C, mod: () => MOD, modDegis, ex, SEV, bakim: () => BAKIM, kamera, THREE, ciz: () => renderer.render(sahne, kamera) };

/* ---------------- başlat ---------------- */
$('ev').onclick = () => { kaydet(); location.href = '../madeni/'; };
$('mod').onclick = modDegis; $('bak').onclick = bakimYap; $('rnkAc').onclick = renkAc;
renkUygula(); bakimYaz(); kumandaKur();
(() => { const sonra = SEV_ESIK[SEV]; $('sev').textContent = '⭐'.repeat(SEV) + ' ' + SEV_AD[SEV - 1]; $('sev').title = sonra ? 'Sonraki seviye için ' + Math.max(0, sonra - (Number(K.y) || 0)) + ' 🌟 daha' : 'En üst seviye'; })();
window.addEventListener('pagehide', kaydet);
document.addEventListener('visibilitychange', () => { if (document.hidden) kaydet(); else son = performance.now(); });
(function basla() {
  const n = DY.yakitDoldur(K); kaydet(); hud();
  if (!lsAl('bd_maden3d_ogren', 0)) {
    panel('<div style="font-size:46px">🚜</div><div class="pb">Büyük Kazı</div><div class="pm" style="text-align:left;line-height:1.6">1️⃣ Soldaki tuşlarla ekskavatörü sür.<br>2️⃣ Bir bloğun önüne gel, sağdaki <b>KIR</b> tuşuna basılı tut.<br>3️⃣ Çıkan altın ve kristalleri topla.<br>4️⃣ Yük dolunca sarı SAT halkasına gel. Kamyon gelir, yükünü alır!<br>🕹️ Usta olunca üstteki düğmeyle <b>Manuel</b> moda geç: bom, kol ve kaya kırıcıyı sen oynat.<br>⛽ Yakıt ve 🔧 bakım bulmacadan gelir. Dikkatle çözdükçe ekskavatörün gelişir!</div><div class="ps"><button id="pT" class="yesil">Hadi kazalım!</button></div>');
    $('pT').onclick = () => { lsYaz('bd_maden3d_ogren', 1); panelKapat(); };
  } else if (SEV > lsAl('bd_maden3d_sev', 1)) {
    const YENI = { 2: 'parlak boya, aynalar ve çalışma lambaları', 3: 'turuncu-beyaz boya, büyük kaya kırıcı, çift egzoz, kırmızı kamyon ve madende ağaçlar', 4: 'gece mavisi ve altın boya, altın uçlu kaya kırıcı ve kristal lambalı maden' }[SEV];
    panel('<div style="font-size:46px">' + '⭐'.repeat(SEV) + '</div><div class="pb">Ekskavatörün gelişti!</div><div class="pm">Bulmacaları dikkatle çözdün. Artık <b>' + SEV_AD[SEV - 1] + '</b> seviyesindesin: ' + YENI + '. Kazma gücü de arttı!</div><div class="ps"><button id="pT" class="yesil">Harika!</button></div>');
    $('pT').onclick = () => { lsYaz('bd_maden3d_sev', SEV); panelKapat(); };
  } else if (n) balon('🌟 ' + n + ' yıldız yakıta dönüştü! ⛽ +' + n * DY.yakitOrani(K) + ' sn');
  else if (DY.yakit(K) <= 0) { O.bitti = true; yakitBitti(); }
  if (DY.molaGoster && DY.molaGoster(() => { O.dur = false; })) O.dur = true;
  requestAnimationFrame(cerceve);
})();
