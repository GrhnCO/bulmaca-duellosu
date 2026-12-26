/* Şehir Yarışı: pist, araba hareketi, rakipler, yarış kuralları. Çizim yok; node ile de denenir.
   Kurallar bütün arabalara aynı işler: altın, nitro, hız oku, duba ve duvar baba, çocuk ve bilgisayar için aynıdır. */
export const kis = (v, a = -1, b = 1) => Math.max(a, Math.min(b, v));
export const sar = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export function rnd(s) { let t = s >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const yum = (t) => { t = kis(t, 0, 1); return t * t * (3 - 2 * t); };

export const YG = 8;            /* yolun yarı genişliği (m) */
export const TUR = 2;
export const NEHIR = { x: 150, g: 17 };   /* nehrin ortası ve yarı genişliği */
/* ---------- pist: köşeleri yuvarlatılmış kapalı çizgi. x sağa, z aşağı (kuşbakışı) ---------- */
const KOSE = [[-120, 0, 40], [230, 0, 40], [230, -100, 28], [320, -100, 28], [320, -240, 50], [90, -240, 30], [60, -150, 30], [-30, -150, 30], [-60, -250, 35], [-200, -250, 50], [-200, -70, 40]];
export const yukseklik = (x) => 4.6 * yum(1 - (Math.abs(x - NEHIR.x) - 12) / 38);
function pistKur() {
  const n = KOSE.length, ham = [];
  for (let i = 0; i < n; i++) {
    const a = KOSE[(i + n - 1) % n], b = KOSE[i], c = KOSE[(i + 1) % n], r = b[2];
    const u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(...u), lv = Math.hypot(...v);
    u[0] /= lu; u[1] /= lu; v[0] /= lv; v[1] /= lv;
    const cr = u[0] * v[1] - u[1] * v[0], th = Math.acos(kis(u[0] * v[0] + u[1] * v[1])), t = r * Math.tan(th / 2), yon = Math.sign(cr);
    const bx = b[0] - u[0] * t, bz = b[1] - u[1] * t, mx = bx - u[1] * r * yon, mz = bz + u[0] * r * yon, a0 = Math.atan2(bz - mz, bx - mx), adim = Math.max(4, Math.round(r * th));
    for (let k = 0; k <= adim; k++) { const q = a0 + yon * th * k / adim; ham.push([mx + Math.cos(q) * r, mz + Math.sin(q) * r]); }
  }
  /* eşit aralıklı örnekler */
  const uz = [0]; for (let i = 1; i <= ham.length; i++) { const p = ham[i - 1], q = ham[i % ham.length]; uz.push(uz[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); }
  const L = uz[ham.length], N = Math.round(L), ds = L / N; let P = [], j = 0;
  for (let i = 0; i < N; i++) { const s = i * ds; while (uz[j + 1] < s) j++; const f = (s - uz[j]) / (uz[j + 1] - uz[j] || 1), p = ham[j], q = ham[(j + 1) % ham.length]; P.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]); }
  /* başlangıç çizgisi x = -30, z = 0 */
  let en = 0, eu = 1e9; P.forEach((p, i) => { const d = Math.hypot(p[0] + 30, p[1]); if (d < eu) { eu = d; en = i; } }); P = P.slice(en).concat(P.slice(0, en));
  const nk = P.map((p, i) => { const a = P[(i + N - 1) % N], b = P[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return { x: p[0], z: p[1], dx: (b[0] - a[0]) / l, dz: (b[1] - a[1]) / l, y: yukseklik(p[0]) }; });
  nk.forEach((p) => { p.yon = Math.atan2(-p.dz, p.dx); });
  nk.forEach((p, i) => { let t = 0; for (let k = -4; k < 4; k++) t += sar(nk[(i + k + 1 + N) % N].yon - nk[(i + k + N) % N].yon); p.eg = t / (8 * ds); });   /* + sola dönüş */
  return { nk, N, L, ds };
}
export const PIST = pistKur();
const { nk, N, L, ds } = PIST;
export const nokta = (s) => { const f = ((s % L) + L) % L / ds, i = Math.floor(f) % N, j = (i + 1) % N, t = f - Math.floor(f), a = nk[i], b = nk[j]; return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, y: a.y + (b.y - a.y) * t, dx: a.dx, dz: a.dz, yon: a.yon + sar(b.yon - a.yon) * t, eg: a.eg }; };
/* yolun s noktasında, ortadan yan kadar solda (+) ya da sağda (-) */
export const yer = (s, yan) => { const p = nokta(s); return { x: p.x + p.dz * yan, z: p.z - p.dx * yan, y: p.y, yon: p.yon }; };

/* ---------- yoldaki şeyler ---------- */
export function esyaKur() {
  const altin = [], ok = [], duba = [], r = rnd(77);
  for (let s = 70, i = 0; s < L - 30; s += 62, i++) { const bas = [-4.5, 0, 4.5][Math.floor(r() * 3)], egri = (r() - 0.5) * 5; for (let k = 0; k < 4; k++) { const ss = s + k * 12; /* 12 m ara: sık dizilince hızda göz önünde titreşiyordu */ altin.push({ s: ss, yan: kis(bas + egri * Math.sin(k / 3 * Math.PI), -6, 6), bek: 0 }); } }
  [150, 415, 700, 905, 1130, 1330].forEach((s, i) => { if (s < L - 40) ok.push({ s, yan: [3.5, -3.5, 0][i % 3], b: 5, g: 1.7 }); });
  [255, 505, 640, 830, 1010, 1240].forEach((s, i) => { if (s < L - 40) for (let k = 0; k < 3; k++) duba.push({ s: s + k * 1.6, yan: (i % 2 ? 1 : -1) * (6.6 - k * 1.3), bek: 0 }); });
  [...altin, ...ok, ...duba].forEach((o) => Object.assign(o, yer(o.s, o.yan)));
  return { altin, ok, duba };
}

/* ---------- arabalar: hiz m/s, ivme m/s², tut: direksiyon ---------- */
export const ARABA = [
  { id: 'kivilcim', ad: 'Kıvılcım', tip: 'hatch', renk: 0xC8452F, renk2: 0xF0EBDD, fiyat: 0, hiz: 36, ivme: 13, tut: 1.72 },
  { id: 'taksi', ad: 'Sarı Taksi', tip: 'sedan', renk: 0xE0A91E, renk2: 0x34373B, fiyat: 0, hiz: 37, ivme: 12, tut: 1.62 },
  { id: 'keci', ad: 'Dağ Keçisi', tip: 'jip', renk: 0x4F7D4A, renk2: 0xE7E0CC, fiyat: 0, hiz: 35, ivme: 14, tut: 1.66 },
  { id: 'mavi', ad: 'Mavi Ok', tip: 'spor', renk: 0x2F6FB3, renk2: 0xF2F2EC, fiyat: 100, hiz: 38, ivme: 13.5, tut: 1.72 },
  { id: 'ugur', ad: 'Uğur Böceği', tip: 'klasik', renk: 0xB03A3A, renk2: 0x2E3135, fiyat: 180, hiz: 37, ivme: 15, tut: 1.84 },
  { id: 'kartal', ad: 'Kara Kartal', tip: 'super', renk: 0x5E6D7B, renk2: 0xD9612B, fiyat: 300, hiz: 40, ivme: 14, tut: 1.76 },
  { id: 'ruzgar', ad: 'Rüzgâr', tip: 'formul', renk: 0x3F9A94, renk2: 0x8FA9AB, fiyat: 450, hiz: 41, ivme: 15.5, tut: 1.88 },
  { id: 'sahin', ad: 'Altın Şahin', tip: 'super', renk: 0xC99B3A, renk2: 0x3A3D42, fiyat: 600, hiz: 42, ivme: 15.5, tut: 1.84 },
];
export const arabaBul = (id) => ARABA.find((a) => a.id === id) || ARABA[0];
export const RAKIP = ['Mastra Bot', 'Dokuz', 'Mırmır', 'Kaptan', 'Turbo'];
export const ZOR = [{ ad: 'Kolay', k: 0.76 }, { ad: 'Orta', k: 0.86 }, { ad: 'Zor', k: 0.95 }];
export const ODUL = [70, 60, 50, 44, 38, 32];

/* oyuncular: [{ad, araba}] ; rk: rakip sayısı */
export function yarisKur(oyuncular, rk, zor, tohum = 1) {
  const r = rnd(tohum), secili = oyuncular.map((o) => o.araba), bos = ARABA.filter((a) => !secili.includes(a.id)).map((a) => [r(), a]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const liste = [];
  for (let i = 0; i < rk; i++) liste.push({ ad: RAKIP[i], araba: bos[i % bos.length], bot: { serit: 0, hedef: 0, deg: r() * 3, k: ZOR[zor].k * (1.03 - 0.028 * i), fark: r() * 9 } });
  oyuncular.forEach((o, i) => liste.push({ ad: o.ad, araba: arabaBul(o.araba), no: i }));   /* çocuk ve baba arkadan başlar: geçme zevki */
  const A = liste.map((o, i) => { const s = -7 - i * 5.5, yan = i % 2 ? -3 : 3, p = yer(s, yan); return Object.assign(o, { i, x: p.x, y: p.y, z: p.z, yon: p.yon, gidis: p.yon, v: 0, idx: ((Math.round((s + L) / ds) % N) + N) % N, il: s, yan, dir: 0, nitro: 1, nitT: 0, okT: 0, altin: 0, bitti: 0, sira: i + 1, ters: 0, takil: 0, don: 0, g: { gaz: 0, dir: 0, nitro: 0 } }); });
  return { A, esya: esyaKur(), t: 0, son: 3.6, bas: false, bitenler: 0, zor, olay: [] };
}
/* sayım: Y.son sıfıra inince yarış başlar */
export function adim(Y, dt) {
  Y.olay.length = 0;
  if (!Y.bas) { const e = Math.ceil(Y.son); Y.son -= dt; if (Math.ceil(Y.son) !== e && Y.son > 0 && Y.son <= 3) Y.olay.push(['say', Math.ceil(Y.son)]); if (Y.son <= 0) { Y.bas = true; Y.olay.push(['basla']); } return; }
  Y.t += dt;
  const ins = Y.A.filter((a) => a.no !== undefined && !a.bitti), on = ins.length ? Math.max(...ins.map((a) => a.il)) : null, geri = ins.length ? Math.min(...ins.map((a) => a.il)) : null;
  for (const a of Y.A) { if (a.bot || a.bitti) sur(Y, a, dt, on, geri); surus(Y, a, dt); }
  carp(Y); topla(Y, dt);
  const sr = Y.A.slice().sort((p, q) => (p.bitti && q.bitti ? p.bitti - q.bitti : p.bitti ? -1 : q.bitti ? 1 : q.il - p.il)); sr.forEach((a, i) => { a.sira = i + 1; });
}
/* bilgisayar sürücüsü; yarışı bitiren herkes de bununla yavaşça sürmeye devam eder */
function sur(Y, a, dt, on, geri) {
  const b = a.bot || (a.son = a.son || { serit: 0, hedef: 0, deg: 9, k: 0.6, fark: 0 }), g = a.g, s = ((a.il % L) + L) % L;
  b.deg -= dt; if (b.deg <= 0) { b.deg = 2.5 + ((Math.sin(a.il * 1.7 + b.fark) + 1) * 1.6); b.hedef = Math.sin(a.il * 0.37 + b.fark * 7) * 4.6; }
  let hy = b.hedef; const ile = nokta(s + a.v * 1.1); if (Math.abs(ile.eg) > 0.01) hy = Math.sign(ile.eg) * 3.4 + b.hedef * 0.3;   /* virajda iç taraf */
  for (const o of Y.A) if (o !== a) { const f = o.il - a.il; if (f > 0 && f < 13 && Math.abs(o.yan - a.yan) < 2.6 && o.v < a.v + 3) { hy = o.yan + (o.yan > 0 ? -3.6 : 3.6); break; } }
  b.serit += kis(hy - b.serit, -5 * dt, 5 * dt);
  const h = yer(s + 8 + a.v * 0.42, kis(b.serit, -5.8, 5.8)), ist = Math.atan2(-(h.z - a.z), h.x - a.x); g.dir = kis(sar(ist - a.yon) * 2.6);
  let sin = 99; for (let u = 4; u < 46; u += 7) { const e = Math.abs(nokta(s + u).eg); if (e > 0.004) sin = Math.min(sin, Math.sqrt(26 / e + 2 * 13 * Math.max(0, u - 8))); }
  let k = a.bitti && !a.bot ? 0.6 : b.k; if (on !== null && a.bot) { if (a.il > on + 14) k *= 1 - 0.16 * kis((a.il - on - 14) / 60, 0, 1); else if (a.il < geri - 20) k *= 1 + 0.16 * kis((geri - 20 - a.il) / 60, 0, 1); }
  const hd = Math.min(sin, 37.5 * k); g.gaz = a.v < hd - 0.6 ? 1 : a.v > hd + 4 ? -1 : a.v < hd ? 0.6 : 0;
  g.nitro = a.bot && a.nitro >= 1 && a.nitT <= 0 && sin > 40 && Y.t > 6 && on !== null && a.il < on - 6 ? 1 : 0;
}
function surus(Y, a, dt) {
  const k = a.araba, g = a.g;
  if (g.nitro && a.nitro >= 1 && a.nitT <= 0 && !a.bitti) { a.nitro -= 1; a.nitT = 1.7; Y.olay.push(['nitro', a]); }
  g.nitro = 0; a.nitro = Math.min(3, a.nitro + dt * 0.025);
  const it = a.nitT > 0 || a.okT > 0; a.nitT = Math.max(0, a.nitT - dt); a.okT = Math.max(0, a.okT - dt);
  const vm = it ? Math.min(47, k.hiz * 1.24) : k.hiz /* üst sınır ışık için: daha hızlısı kenarları titreştiriyor */, av = Math.abs(a.v), gaz = it ? 1 : g.gaz;
  if (gaz > 0) a.v += (a.v < 0 ? 26 : k.ivme * (it ? 1.7 : 1) * (gaz - (a.v / vm) ** 2)) * dt;
  else if (gaz < 0) a.v = a.v > 0 ? Math.max(a.v > 0.5 ? 0 : -1, a.v - 27 * dt) : Math.max(-8, a.v - 9 * dt);
  else a.v -= Math.sign(a.v) * Math.min(av, (5 + av * 0.12) * dt);
  a.dir += kis(g.dir - a.dir, -6.5 * dt, 6.5 * dt);
  a.v -= Math.abs(a.dir) * a.v * 0.13 * dt;
  const p = nk[a.idx], tf = sar(p.yon - a.yon), dn = k.tut * a.dir * kis(av / 9, 0, 1) * (a.v < 0 ? -1 : 1) * (1 - 0.16 * kis((av - 24) / 24, 0, 1));
  a.don = dn; a.yon = sar(a.yon + dn * dt);
  /* direksiyon bırakılınca araba yola doğru yumuşakça düzelir */
  if (Math.abs(g.dir) < 0.12 && a.v > 4 && Math.abs(tf) < 1.2) a.yon = sar(a.yon + tf * 1.5 * dt);
  a.gidis = sar(a.gidis + sar(a.yon - a.gidis) * Math.min(1, 7.5 * dt));
  a.x += Math.cos(a.gidis) * a.v * dt; a.z -= Math.sin(a.gidis) * a.v * dt;
  konum(Y, a, dt);
  /* ters yön ve takılma: ceza yok, araba kendini düzeltir */
  const son = Math.abs(sar(nk[a.idx].yon - a.yon));
  if (son > 2 && a.v > 2) a.ters += dt; else if (son < 1.3) a.ters = 0;
  if (Math.abs(a.v) < 1.5 && g.gaz > 0.3) a.takil += dt; else a.takil = 0;
  if (a.takil > 1.6 || a.ters > 5) { const q = nk[a.idx]; a.yon = a.gidis = q.yon; a.yan = kis(a.yan, -4, 4); a.x = q.x + q.dz * a.yan; a.z = q.z - q.dx * a.yan; a.v = Math.max(a.v, 4); a.takil = a.ters = 0; Y.olay.push(['duzelt', a]); }
}
function konum(Y, a, dt) {
  let en = a.idx, eu = 1e9; for (let k = -8; k <= 8; k++) { const i = (a.idx + k + N) % N, d = (nk[i].x - a.x) ** 2 + (nk[i].z - a.z) ** 2; if (d < eu) { eu = d; en = i; } }
  const p = nk[en], bx = a.x - p.x, bz = a.z - p.z, boy = bx * p.dx + bz * p.dz; let yan = bx * p.dz - bz * p.dx;
  let s = en * ds + boy, f = s - (((a.il % L) + L) % L); if (f > L / 2) f -= L; if (f < -L / 2) f += L; a.il += f; a.idx = en;
  const SN = YG - 1.05;
  if (Math.abs(yan) > SN) { const t = Math.sign(yan), tas = Math.abs(yan) - SN; a.x -= p.dz * t * tas; a.z += p.dx * t * tas; yan = t * SN;
    const geri = Math.cos(a.gidis - p.yon) < 0, yol = geri ? sar(p.yon + Math.PI) : p.yon, ac = sar(a.gidis - yol), di = Math.sin(ac) * (geri ? -1 : 1) * t * Math.sign(a.v || 1);
    if (di > 0) { if (di * Math.abs(a.v) > 7) Y.olay.push(['duvar', a]); a.v *= 1 - Math.min(0.5, di * 0.75); a.gidis = yol; }
    a.yon = sar(a.yon + sar(yol - a.yon) * Math.min(1, 6 * dt)); }
  a.yan = yan; const q = nokta(a.il); a.y = q.y;
  if (!a.bitti && a.il >= TUR * L) { a.bitti = Y.t; Y.bitenler++; a.derece = Y.bitenler; Y.olay.push(['bitti', a]); }
}
function carp(Y) {
  const A = Y.A; for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) { const a = A[i], b = A[j]; if (Math.abs(a.x - b.x) + Math.abs(a.z - b.z) > 9) continue; let vur = false;
    for (const p of [-1.15, 1.15]) for (const q of [-1.15, 1.15]) { const dx = b.x + Math.cos(b.yon) * q - a.x - Math.cos(a.yon) * p, dz = b.z - Math.sin(b.yon) * q - a.z + Math.sin(a.yon) * p, d = Math.hypot(dx, dz) || 0.01; if (d < 2.1) { const t = (2.1 - d) / 2 / d * 0.5; a.x -= dx * t; a.z -= dz * t; b.x += dx * t; b.z += dz * t; vur = true; } }
    if (vur) { const on = a.il > b.il ? a : b, ar = on === a ? b : a; if (ar.v > on.v) { const f = (ar.v - on.v) * 0.35; ar.v -= f; on.v += f; if (f > 1.2) Y.olay.push(['tok', a, b]); } } }
}
function topla(Y, dt) {
  const E = Y.esya;
  for (const o of E.altin) { if (o.bek > 0) { o.bek -= dt; continue; } for (const a of Y.A) if (!a.bitti && Math.abs(a.x - o.x) < 2 && Math.abs(a.z - o.z) < 2 && Math.hypot(a.x - o.x, a.z - o.z) < 1.9) { o.bek = 9; a.altin++; a.nitro = Math.min(3, a.nitro + 0.13); Y.olay.push(['altin', a, o]); break; } }
  for (const o of E.ok) for (const a of Y.A) if (a.okT <= 0.05 && Math.abs(a.x - o.x) < 5 && Math.abs(a.z - o.z) < 5) { const c = Math.cos(o.yon), s = Math.sin(o.yon), bx = a.x - o.x, bz = a.z - o.z; if (Math.abs(bx * c - bz * s) < o.b / 2 + 0.6 && Math.abs(bx * s + bz * c) < o.g + 0.6 && a.v > 3) { a.okT = 1; Y.olay.push(['ok', a]); } }
  for (const o of E.duba) { if (o.bek > 0) { o.bek -= dt; continue; } for (const a of Y.A) if (Math.hypot(a.x - o.x, a.z - o.z) < 1.35) { o.bek = 12; o.vx = Math.cos(a.gidis) * a.v * 0.5; o.vz = -Math.sin(a.gidis) * a.v * 0.5; a.v *= 0.95; Y.olay.push(['duba', a, o]); break; } }
}
/* ---------- kayıt: birleşme hiçbir şeyi silmez, sayaçlar yalnız artar ---------- */
export const kayitBos = () => ({ s: 1, kz: 0, hc: 0, sahip: ['kivilcim', 'taksi', 'keci'], sec: ['kivilcim', 'taksi'], yaris: 0, birinci: 0, tur: 0, zor: 0 });
export function birlestir(a, b) { const k = kayitBos(); [a, b].forEach((x) => { if (!x) return; ['kz', 'hc', 'yaris', 'birinci'].forEach((n) => { k[n] = Math.max(k[n], +x[n] || 0); }); (x.sahip || []).forEach((i) => { if (!k.sahip.includes(i) && ARABA.some((q) => q.id === i)) k.sahip.push(i); }); if (x.tur) k.tur = k.tur ? Math.min(k.tur, x.tur) : x.tur; }); const s = a || b; if (s) { if (Array.isArray(s.sec)) k.sec = [0, 1].map((i) => (k.sahip.includes(s.sec[i]) ? s.sec[i] : k.sec[i])); k.zor = kis(s.zor | 0, 0, 2); } return k; }
