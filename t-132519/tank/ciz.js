/* Tank Ustası: çizimler. Hepsi kodla çizilir, resim dosyası ve emoji yok.
   Işık güvenliği: hiçbir şey yanıp sönmez, namluda parlama yerine duman çıkar. */
(function(kok){
var TAU = Math.PI*2;
function rng(t){ var a = t>>>0; return function(){ a = (a+0x6D2B79F5)|0; var x = Math.imul(a^(a>>>15), 1|a); x = (x+Math.imul(x^(x>>>7), 61|x))^x; return ((x^(x>>>14))>>>0)/4294967296; }; }
function tuval(w, h){ var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function yuv(c, x, y, w, h, r){ r = Math.min(r, w/2, h/2); c.beginPath(); c.moveTo(x+r, y); c.arcTo(x+w, y, x+w, y+h, r); c.arcTo(x+w, y+h, x, y+h, r); c.arcTo(x, y+h, x, y, r); c.arcTo(x, y, x+w, y, r); c.closePath(); }
function cok(c, n){ c.beginPath(); for (var i=0;i<n.length;i+=2) i ? c.lineTo(n[i], n[i+1]) : c.moveTo(n[i], n[i+1]); c.closePath(); }
function dik(c, y0, y1, a){ var g = c.createLinearGradient(0, y0, 0, y1); a.forEach(function(r, i){ g.addColorStop(i/(a.length-1), r); }); return g; }

/* ---- Boyalar: açık, ana, koyu, kamuflaj ---- */
var BOYA = {
  orman:{ad:'Orman yeşili', p:0,   r:['#8FA06A','#5F7142','#37442A','#4A4A2C']},
  kum:  {ad:'Çöl kumu',     p:120, r:['#E3CC9A','#BFA067','#7D6438','#94713F']},
  kar:  {ad:'Kar kaplanı',  p:180, r:['#F4F7F9','#C3CDD4','#7F8D97','#8A979F']},
  deniz:{ad:'Derin mavi',   p:240, r:['#6FA3CF','#33668F','#1B3C58','#234C6E']},
  bakir:{ad:'Bakır zırh',   p:320, r:['#E0A070','#A8623A','#643519','#7C4524']},
  gece: {ad:'Gece siyahı',  p:450, r:['#6B7078','#3A3E45','#1D2024','#2A2D32']},
  altin:{ad:'Altın zırh',   p:900, r:['#F7DF93','#CFA23A','#7F5C14','#A67C22']}
};

/* ---- Gövdeler: her biri bir öncekinden büyük ---- */
var GOVDE = [null,
  {ad:'Minik',  s:.62, L:190, n:4, hh:30, tw:78,  th:36, p:0},
  {ad:'Çevik',  s:.76, L:200, n:5, hh:33, tw:88,  th:38, p:120},
  {ad:'Sağlam', s:.90, L:208, n:5, hh:37, tw:98,  th:41, p:320},
  {ad:'Ağır',   s:1.04,L:216, n:6, hh:41, tw:108, th:44, p:700},
  {ad:'Dev',    s:1.18,L:224, n:6, hh:46, tw:118, th:47, p:1300},
  {ad:'Titan',  s:1.32,L:232, n:7, hh:50, tw:126, th:50, p:2200}];

/* Namlunun döndüğü nokta (tankın zemindeki ortasına göre, ölçekli) */
function mil(gv){ var G = GOVDE[gv]; return {x:(G.tw*.26-6)*G.s, y:-(44+G.hh+G.th*.52)*G.s}; }
function namluBoy(gv, nm){ return (GOVDE[gv].tw*.24 + 58 + nm*4.6)*GOVDE[gv].s; }
function dronYeri(gv, z){ var G = GOVDE[gv]; return {x:-G.L*.30*G.s, y:-(44+G.hh+G.th+62)*G.s - 14 + Math.sin(z*1.6)*5}; }

function teker(c, x, y, r, don){
  c.fillStyle = '#17191c'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  c.fillStyle = dik(c, y-r, y+r, ['#8d949b','#4b5157','#2c3034']); c.beginPath(); c.arc(x, y, r*.78, 0, TAU); c.fill();
  c.fillStyle = '#23272b';
  for (var i=0;i<6;i++){ var a = don + i*TAU/6; c.beginPath(); c.arc(x+Math.cos(a)*r*.5, y+Math.sin(a)*r*.5, r*.13, 0, TAU); c.fill(); }
  c.fillStyle = '#a9b0b6'; c.beginPath(); c.arc(x, y, r*.22, 0, TAU); c.fill();
}

function palet(c, G, yol, dx, golge){
  var L = G.L, h = 46, x = -L/2+dx, r = 15.5;
  cok(c, [x+10,-h, x+L-8,-h, x+L+4,-h+16, x+L-16,0, x+18,0, x-4,-h+18]);
  c.fillStyle = golge ? '#121416' : '#1c1f22'; c.fill();
  if (golge) return;
  c.save(); c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#34393e'; c.stroke();
  c.setLineDash([7,5]); c.lineDashOffset = -yol; c.lineWidth = 7; c.strokeStyle = '#626970'; c.stroke(); c.restore();
  for (var i=0;i<G.n;i++) teker(c, x+24+(L-48)*i/(G.n-1), -r-6, r*(G.n>5?.93:1), yol/r);
}

function kamu(c, R, x, y, w, h, t){ var r = rng(t); c.fillStyle = R[3]; c.globalAlpha = .55;
  for (var i=0;i<9;i++){ c.beginPath(); c.ellipse(x+r()*w, y+r()*h, 9+r()*17, 5+r()*8, r()*3, 0, TAU); c.fill(); } c.globalAlpha = 1; }
function percin(c, x0, x1, y, n){ for (var i=0;i<n;i++){ var x = x0+(x1-x0)*i/(n-1); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(x, y+.8, 1.9, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x-.4, y-.2, 1.1, 0, TAU); c.fill(); } }
function celik(c, y0, y1){ return dik(c, y0, y1, ['#9aa2a9','#5b636a','#2f3439']); }

/* o: {gv,nm,sl:{mk,rk,hv,dr,ry},boya,aci,geri,yol,z} ; (0,0) = paletin ortası, zemin */
function tank(c, o){
  var G = GOVDE[o.gv], R = BOYA[o.boya].r, L = G.L, sl = o.sl||{}, gv = o.gv, nm = o.nm||0, yol = (o.yol||0)/G.s;
  c.save(); c.scale(G.s, G.s); c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 1, L*.56, 8, 0, 0, TAU); c.fill();
  palet(c, G, yol, 9, true);
  var yb = -40, yt = yb-G.hh, on = L/2+6, ar = -L/2-2;
  /* egzoz */
  c.fillStyle = celik(c, yb-26, yb-14); yuv(c, ar-13, yb-25, 26, 10, 4); c.fill();
  if (gv >= 5){ c.fillStyle = '#4b5157'; yuv(c, ar-10, yt-20, 9, 34, 4); c.fill(); yuv(c, ar+4, yt-26, 9, 34, 4); c.fill(); }
  /* gövde */
  c.save(); cok(c, [ar,yb+4, ar-3,yb-G.hh*.55, ar+14,yt, on-52,yt, on+2,yb-G.hh*.38, on-10,yb+4]);
  c.fillStyle = dik(c, yt, yb+4, [R[0],R[1],R[2]]); c.fill(); c.clip(); kamu(c, R, ar, yt, L, G.hh+4, 11+gv);
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(ar, yt, L, 3);
  c.fillStyle = 'rgba(0,0,0,.18)'; cok(c, [on-52,yt, on+2,yb-G.hh*.38, on-10,yb+4, on-40,yb+4]); c.fill(); c.restore();
  c.strokeStyle = 'rgba(15,18,16,.75)'; c.lineWidth = 2; cok(c, [ar,yb+4, ar-3,yb-G.hh*.55, ar+14,yt, on-52,yt, on+2,yb-G.hh*.38, on-10,yb+4]); c.stroke();
  c.beginPath(); c.moveTo(-L*.18, yt+3); c.lineTo(-L*.18, yb); c.moveTo(L*.14, yt+3); c.lineTo(L*.14, yb); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 1.5; c.stroke();
  percin(c, ar+18, on-56, yt+7, 8);
  /* far (sabit) */
  c.fillStyle = '#2b2f33'; c.beginPath(); c.arc(on-22, yb-G.hh*.62, 7, 0, TAU); c.fill(); c.fillStyle = '#e9dfb4'; c.beginPath(); c.arc(on-21, yb-G.hh*.62, 4.6, 0, TAU); c.fill();
  palet(c, G, yol, 0, false);
  /* çamurluk ve yan zırh */
  c.fillStyle = dik(c, yb-4, yb+8, [R[1],R[2]]); cok(c, [ar-6,yb-3, on+4,yb-3, on+13,yb+10, on+5,yb+10, on-4,yb+5, ar-6,yb+5]); c.fill(); c.strokeStyle = 'rgba(15,18,16,.7)'; c.lineWidth = 1.5; c.stroke();
  if (gv >= 2){ var ps = gv+1, pw = (L-24)/ps, ph = gv >= 4 ? 21 : 15;
    for (var i=0;i<ps;i++){ var px = ar+12+i*pw; c.fillStyle = dik(c, yb+3, yb+3+ph, [R[0],R[1],R[2]]); yuv(c, px, yb+3, pw-3, ph, 3); c.fill(); c.strokeStyle = 'rgba(15,18,16,.65)'; c.lineWidth = 1.4; c.stroke(); percin(c, px+5, px+pw-8, yb+8, 2); } }
  if (gv >= 4) for (i=0;i<gv+2;i++){ var bx = ar+20+i*((L-92)/(gv+1)); c.fillStyle = dik(c, yb-20, yb-7, [R[0],R[2]]); yuv(c, bx, yb-21, 15, 13, 2.5); c.fill(); c.strokeStyle = 'rgba(15,18,16,.6)'; c.lineWidth = 1.2; c.stroke(); }
  if (gv >= 6){ c.fillStyle = celik(c, yb-20, -4); cok(c, [on+8,yb-16, on+25,yb-22, on+20,yb+12, on+30,-3, on+12,-6, on+8,yb+8]); c.fill(); c.strokeStyle = '#1b1e21'; c.lineWidth = 2; c.stroke(); }
  /* arka silahlar */
  if (sl.hv){ c.save(); c.translate(-L*.34, yt+2); c.fillStyle = '#2b2f33'; yuv(c, -13, -7, 26, 9, 3); c.fill(); c.rotate(.42); c.fillStyle = celik(c, -40, 0); yuv(c, -8, -44, 16, 42, 4); c.fill(); c.strokeStyle = '#1b1e21'; c.lineWidth = 1.6; c.stroke(); c.fillStyle = '#17191c'; c.beginPath(); c.ellipse(0, -43, 7, 3, 0, 0, TAU); c.fill(); c.restore(); }
  /* kule */
  var tx = -6, tw = G.tw, th = G.th, ty = yt+1;
  var M = {x:tx+tw*.26, y:ty-th*.52};
  if (gv >= 3 || sl.mk){ c.strokeStyle = '#23272b'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(tx-tw*.36, ty-th+4); c.lineTo(tx-tw*.42, ty-th-34-gv*3); c.stroke(); }
  c.fillStyle = '#23272b'; yuv(c, tx-tw*.36, ty-4, tw*.72, 8, 3); c.fill();
  /* namlu */
  c.save(); c.translate(M.x, M.y); c.rotate(o.aci||0); c.translate(-(o.geri||0), 0);
  var bl = namluBoy(gv, nm)/G.s, bk = 9+nm*.85, cift = nm >= 8, kac = cift ? [-bk*.62, bk*.62] : [0]; if (cift) bk *= .82;
  kac.forEach(function(ky){
    c.fillStyle = celik(c, ky-bk/2, ky+bk/2); yuv(c, 0, ky-bk/2, bl, bk, 2.5); c.fill(); c.strokeStyle = '#1b1e21'; c.lineWidth = 1.6; c.stroke();
    if (nm >= 2){ c.fillStyle = dik(c, ky-bk*.7, ky+bk*.7, [R[0],R[1],R[2]]); yuv(c, bl*.36, ky-bk*.68, 24, bk*1.36, 4); c.fill(); c.stroke(); }
    if (nm >= 4){ c.fillStyle = celik(c, ky-bk*.8, ky+bk*.8); yuv(c, bl-17, ky-bk*.78, 18, bk*1.56, 3); c.fill(); c.stroke(); c.fillStyle = '#17191c'; c.fillRect(bl-12, ky-bk*.45, 3, bk*.9); c.fillRect(bl-6, ky-bk*.45, 3, bk*.9); }
    if (sl.ry) for (var q=0;q<4;q++){ c.fillStyle = '#7fc4d6'; yuv(c, bl*.42+26+q*9, ky-bk*.66, 4.5, bk*1.32, 2); c.fill(); }
  });
  c.restore();
  /* kule gövdesi */
  var K = gv <= 2 ? [tx-tw*.46,ty-3, tx-tw*.42,ty-th*.72, tx-tw*.22,ty-th, tx+tw*.2,ty-th, tx+tw*.42,ty-th*.62, tx+tw*.46,ty-3]
        : gv <= 4 ? [tx-tw*.5,ty-6, tx-tw*.52,ty-th*.8, tx-tw*.38,ty-th, tx+tw*.14,ty-th, tx+tw*.5,ty-th*.5, tx+tw*.4,ty-3, tx-tw*.4,ty-3]
        : [tx-tw*.5,ty-10, tx-tw*.6,ty-th*.7, tx-tw*.46,ty-th, tx+tw*.1,ty-th, tx+tw*.54,ty-th*.56, tx+tw*.46,ty-th*.2, tx+tw*.36,ty-3, tx-tw*.4,ty-3];
  c.save(); cok(c, K); c.fillStyle = dik(c, ty-th, ty, [R[0],R[1],R[2]]); c.fill(); c.clip(); kamu(c, R, tx-tw*.5, ty-th, tw, th, 31+gv); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(tx-tw, ty-th, tw*2, 2.6); c.restore();
  cok(c, K); c.strokeStyle = 'rgba(15,18,16,.8)'; c.lineWidth = 2; c.stroke();
  percin(c, tx-tw*.32, tx+tw*.08, ty-th+7, 5);
  /* namlu yatağı */
  c.fillStyle = dik(c, M.y-13, M.y+13, [R[0],R[1],R[2]]); c.beginPath(); c.arc(M.x, M.y, 11+gv*.7, 0, TAU); c.fill(); c.stroke();
  /* kapak ve gövde numarası */
  c.fillStyle = dik(c, ty-th-8, ty-th+2, [R[0],R[2]]); yuv(c, tx-tw*.22, ty-th-7, 28, 9, 4); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.82)'; c.font = '900 '+Math.round(th*.42)+'px "Arial Black",Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('0'+gv, tx-tw*.2, ty-th*.42);
  if (gv >= 5){ c.fillStyle = dik(c, ty-th*.8, ty-th*.2, [R[0],R[2]]); yuv(c, tx-tw*.68, ty-th*.82, 17, th*.56, 4); c.fill(); c.strokeStyle = 'rgba(15,18,16,.8)'; c.stroke(); }
  /* makineli: kulenin üstünde */
  if (sl.mk){ c.save(); c.translate(tx+6, ty-th-9); c.fillStyle = '#2b2f33'; c.fillRect(-3, -2, 6, 12); c.rotate((o.aci||0)*.9); c.fillStyle = celik(c, -6, 6); yuv(c, -14, -6, 24, 11, 3); c.fill(); c.strokeStyle = '#1b1e21'; c.lineWidth = 1.4; c.stroke(); c.fillStyle = '#4b5157'; c.fillRect(10, -4, 27, 3); c.fillRect(10, .5, 27, 3); c.fillStyle = '#23272b'; c.fillRect(35, -5, 5, 10); c.restore(); }
  /* roketatar: kulenin arkasında kutu */
  if (sl.rk){ c.save(); c.translate(tx-tw*.44, ty-th-2); c.fillStyle = '#2b2f33'; c.fillRect(-4, -4, 8, 10); c.translate(0, -12); c.rotate(-.42); c.fillStyle = dik(c, -13, 13, [R[0],R[1],R[2]]); yuv(c, -25, -13, 50, 26, 4); c.fill(); c.strokeStyle = 'rgba(15,18,16,.8)'; c.lineWidth = 1.8; c.stroke(); c.fillStyle = '#17191c'; c.fillRect(19, -11, 6, 22); [-6,5].forEach(function(y){ c.fillStyle = '#b5523a'; cok(c, [22,y-4, 32,y, 22,y+4]); c.fill(); }); c.restore(); }
  c.restore();
  if (sl.dr){ var D = dronYeri(gv, o.z||0); dron(c, D.x, D.y, .8+gv*.06, o.z||0); }
}
function dron(c, x, y, s, z){ c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#2b2f33'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-25,-5); c.lineTo(25,-5); c.stroke();
  [-25,25].forEach(function(k){ c.fillStyle = '#3b4147'; c.fillRect(k-3, -11, 6, 9); c.fillStyle = 'rgba(70,78,86,.42)'; c.beginPath(); c.ellipse(k, -12, 17, 2.8, 0, 0, TAU); c.fill(); });
  c.fillStyle = dik(c, -10, 10, ['#9aa2a9','#4b5157','#2c3034']); yuv(c, -14, -10, 28, 17, 7); c.fill(); c.strokeStyle = '#1b1e21'; c.lineWidth = 1.6; c.stroke(); c.fillStyle = '#7fc4d6'; c.beginPath(); c.arc(7, -1, 4, 0, TAU); c.fill(); c.fillStyle = '#23272b'; c.fillRect(-2, 7, 17, 3.4); c.restore(); }

/* ---- Tahtalar ---- */
var HALKA = {kirmizi:['#B23A30','#F2E8D5'], mavi:['#2F6A9E','#F2E8D5'], sari:['#D9A32B','#5A3A1C'], yesil:['#4C8A4A','#F2E8D5'], altin:['#E2B23C','#FFF3C9']};
var onbellek = {};
function damar(c, x, y, w, h, t, acik){ var r = rng(t), n = Math.max(2, Math.round(h/26)), kh = h/n; c.fillStyle = '#6B4420'; c.fillRect(x, y, w, h);
  for (var i=0;i<n;i++){ var ton = acik ? ['#D9AE72','#CF9F60','#E0B87E'] : ['#B9854C','#A97540','#C29158']; c.fillStyle = ton[Math.floor(r()*3)]; c.fillRect(x, y+i*kh, w, kh-1.6);
    c.strokeStyle = 'rgba(90,55,20,.33)'; c.lineWidth = 1.1; for (var j=0;j<3;j++){ var yy = y+i*kh+3+r()*(kh-8); c.beginPath(); c.moveTo(x, yy); c.bezierCurveTo(x+w*.3, yy+r()*5-2.5, x+w*.6, yy+r()*5-2.5, x+w, yy); c.stroke(); }
    c.fillStyle = 'rgba(70,40,15,.7)'; [x+7, x+w-7].forEach(function(k){ c.beginPath(); c.arc(k, y+i*kh+kh/2, 1.8, 0, TAU); c.fill(); }); }
}
function levha(c, yolu, x, y, w, h, t, acik, kural){ c.save(); yolu(); c.clip(kural||'nonzero'); damar(c, x, y, w, h, t, acik); c.restore(); yolu(); c.stroke(); }
/* sekil: yuvarlak, kare, kalkan ; catlak 0..3 */
function tahta(sekil, r, renk, catlak, no, zirh){
  var k = [sekil, Math.round(r), renk, catlak, no, zirh].join('|'); if (onbellek[k]) return onbellek[k];
  var o = 2, S = r*2+12, T = tuval(S*o, S*o), c = T.getContext('2d'); c.scale(o, o); c.translate(S/2, S/2);
  function yol(q){ if (sekil === 'kare'){ yuv(c, -q, -q, q*2, q*2, 6); } else if (sekil === 'kalkan'){ c.beginPath(); c.moveTo(-q, -q*.9); c.lineTo(0, -q); c.lineTo(q, -q*.9); c.lineTo(q*.94, q*.15); c.quadraticCurveTo(q*.7, q*.75, 0, q); c.quadraticCurveTo(-q*.7, q*.75, -q*.94, q*.15); c.closePath(); } else { c.beginPath(); c.arc(0, 0, q, 0, TAU); } }
  c.save(); yol(r); c.clip(); damar(c, -r, -r, r*2, r*2, 7+Math.round(r)+sekil.length*13, false); c.restore();
  var H = HALKA[renk]; [[.8,0],[.58,1],[.38,0],[.17,1]].forEach(function(a){ c.fillStyle = H[a[1]]; c.globalAlpha = .9; c.beginPath(); c.arc(0, 0, r*a[0], 0, TAU); c.fill(); }); c.globalAlpha = 1;
  c.save(); c.beginPath(); c.arc(0, 0, r*.8, 0, TAU); c.clip(); c.strokeStyle = 'rgba(60,35,15,.22)'; c.lineWidth = 1.4; for (var i=-4;i<5;i++){ c.beginPath(); c.moveTo(-r, i*r*.22+2); c.quadraticCurveTo(0, i*r*.22-3, r, i*r*.22+1); c.stroke(); } c.restore();
  yol(r); c.strokeStyle = zirh ? '#59616a' : '#6B4420'; c.lineWidth = zirh ? 7 : 4; c.stroke();
  if (zirh){ c.strokeStyle = '#a9b0b6'; c.lineWidth = 2; yol(r+1); c.stroke(); for (i=0;i<8;i++){ var a = i*TAU/8+.2, q = sekil === 'yuvarlak' ? r : r*.98; if (sekil === 'yuvarlak'){ c.fillStyle = '#d5dade'; c.beginPath(); c.arc(Math.cos(a)*q, Math.sin(a)*q, 2.4, 0, TAU); c.fill(); } } }
  if (catlak){ var R = rng(5+catlak); c.strokeStyle = 'rgba(35,18,8,.85)'; c.lineWidth = 2.4; for (i=0;i<catlak*2;i++){ var b = R()*TAU, x = 0, y = 0; c.beginPath(); c.moveTo(Math.cos(b)*r*.12, Math.sin(b)*r*.12); for (var j=1;j<5;j++){ b += R()*.9-.45; x += Math.cos(b)*r*.22; y += Math.sin(b)*r*.22; c.lineTo(x, y); } c.stroke(); }
    c.fillStyle = '#2a170b'; for (i=0;i<catlak;i++){ c.beginPath(); c.arc((R()-.5)*r, (R()-.5)*r, r*.07+R()*2, 0, TAU); c.fill(); } }
  if (no != null && no !== ''){ c.fillStyle = '#2a1a10'; c.beginPath(); c.arc(0, 0, r*.5, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.font = '900 '+Math.round(r*.62)+'px Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(no, 0, r*.04); }
  T.olcu = S; return (onbellek[k] = T);
}
function kapak(r){ var k = 'kapak'+Math.round(r); if (onbellek[k]) return onbellek[k]; var S = r*2+12, T = tuval(S*2, S*2), c = T.getContext('2d'); c.scale(2, 2); c.translate(S/2, S/2);
  c.fillStyle = dik(c, -r, r, ['#a9b0b6','#6a727a','#3b4147']); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.strokeStyle = '#23272b'; c.lineWidth = 4; c.stroke(); c.lineWidth = 9; c.strokeStyle = '#4b5157'; c.beginPath(); c.moveTo(-r*.6,-r*.6); c.lineTo(r*.6,r*.6); c.moveTo(r*.6,-r*.6); c.lineTo(-r*.6,r*.6); c.stroke();
  c.fillStyle = '#d5dade'; for (var i=0;i<10;i++){ c.beginPath(); c.arc(Math.cos(i*TAU/10)*r*.86, Math.sin(i*TAU/10)*r*.86, 2.6, 0, TAU); c.fill(); }
  c.fillStyle = '#d9a32b'; yuv(c, -13, -4, 26, 22, 4); c.fill(); c.strokeStyle = '#5b431a'; c.lineWidth = 2; c.stroke(); c.strokeStyle = '#d9a32b'; c.lineWidth = 5; c.beginPath(); c.arc(0, -5, 8, Math.PI, 0); c.stroke(); T.olcu = S; return (onbellek[k] = T); }
function sandik(s){ var k = 'sandik'+s; if (onbellek[k]) return onbellek[k]; var T = tuval(s*2, s*2), c = T.getContext('2d'); c.scale(2, 2); damar(c, 0, 0, s, s, 3, true); c.strokeStyle = '#7A4F26'; c.lineWidth = s*.12; c.strokeRect(s*.06, s*.06, s*.88, s*.88); c.beginPath(); c.moveTo(s*.1, s*.9); c.lineTo(s*.9, s*.1); c.stroke(); T.olcu = s; return (onbellek[k] = T); }

/* ---- Dev tahtalar (bölüm sonu): 380x400, (0,0) sol üst; P = hedef yerleri, son hedef kilitli orta ---- */
var DEV = {
  kale:{ad:'Tahta Kale', P:[[62,96,34],[318,96,34],[70,250,32],[310,250,32],[190,216,52]], ciz:function(c){
    [[14,40,96,360],[270,40,96,360]].forEach(function(k,i){ damar(c, k[0], k[1], k[2], k[3], 20+i, false); c.strokeStyle = '#5b3a1b'; c.lineWidth = 5; c.strokeRect(k[0], k[1], k[2], k[3]); for (var j=0;j<3;j++){ damar(c, k[0]-4+j*38, 14, 28, 30, 30+j, true); c.strokeRect(k[0]-4+j*38, 14, 28, 30); } });
    damar(c, 108, 128, 164, 272, 41, true); c.strokeRect(108, 128, 164, 272); for (var j=0;j<4;j++){ damar(c, 110+j*43, 102, 30, 28, 50+j, false); c.strokeRect(110+j*43, 102, 30, 28); }
    c.fillStyle = '#2f1d0f'; c.beginPath(); c.moveTo(146, 400); c.lineTo(146, 330); c.arc(190, 330, 44, Math.PI, 0); c.lineTo(234, 400); c.fill(); c.strokeStyle = '#59616a'; c.lineWidth = 5; [164,190,216].forEach(function(x){ c.beginPath(); c.moveTo(x, 292); c.lineTo(x, 400); c.stroke(); }); }},
  gemi:{ad:'Tahta Savaş Gemisi', P:[[96,110,34],[286,120,34],[74,300,31],[308,300,31],[190,232,50]], ciz:function(c){
    c.fillStyle = '#5b3a1b'; c.fillRect(90, 10, 12, 260); c.fillRect(280, 24, 12, 250); c.fillRect(184, 0, 12, 270);
    [[34,40,124,140],[226,50,120,140],[140,18,100,130]].forEach(function(k,i){ c.fillStyle = dik(c, k[1], k[1]+k[3], ['#EFE3C8','#CDB98F']); c.beginPath(); c.moveTo(k[0], k[1]); c.lineTo(k[0]+k[2], k[1]); c.quadraticCurveTo(k[0]+k[2]+14, k[1]+k[3]*.5, k[0]+k[2]-4, k[1]+k[3]); c.lineTo(k[0]+4, k[1]+k[3]); c.quadraticCurveTo(k[0]-14, k[1]+k[3]*.5, k[0], k[1]); c.fill(); c.strokeStyle = '#8a7445'; c.lineWidth = 3; c.stroke(); });
    c.strokeStyle = '#4a2e14'; c.lineWidth = 6; levha(c, function(){ cok(c, [4,246, 376,232, 338,392, 52,392]); }, 0, 230, 380, 170, 61, false);
    c.fillStyle = '#2f1d0f'; [128,248].forEach(function(x){ c.fillRect(x-11, 332, 22, 20); }); }},
  ucak:{ad:'Tahta Uçak', asili:true, P:[[60,150,32],[136,214,32],[258,214,32],[330,132,32],[196,140,48]], ciz:function(c){
    c.strokeStyle = '#8a7a5c'; c.lineWidth = 4; c.beginPath(); c.moveTo(110, 0); c.lineTo(120, 110); c.moveTo(280, 0); c.lineTo(272, 110); c.stroke();
    c.strokeStyle = '#4a2e14'; c.lineWidth = 5;
    levha(c, function(){ cok(c, [318,96, 372,40, 377,150, 330,168]); }, 310, 36, 70, 140, 71, true);
    levha(c, function(){ c.beginPath(); c.moveTo(18, 150); c.quadraticCurveTo(40, 96, 120, 92); c.lineTo(300, 98); c.lineTo(376, 130); c.lineTo(300, 184); c.quadraticCurveTo(90, 206, 18, 150); c.closePath(); }, 10, 88, 370, 116, 72, false);
    levha(c, function(){ cok(c, [96,176, 300,176, 288,252, 78,252]); }, 70, 170, 240, 90, 73, true);
    c.fillStyle = '#4b5157'; yuv(c, 4, 66, 12, 170, 6); c.fill(); c.fillStyle = '#23272b'; c.beginPath(); c.arc(12, 150, 13, 0, TAU); c.fill(); }},
  cark:{ad:'Dev Tahta Çark', don:true, P:[[190,46,33],[324,172,33],[190,300,33],[56,172,33],[190,172,46]], ciz:function(c){
    c.strokeStyle = '#4a2e14'; c.lineWidth = 5; levha(c, function(){ c.beginPath(); c.arc(190, 172, 164, 0, TAU); c.moveTo(308, 172); c.arc(190, 172, 118, 0, TAU, true); }, 20, 0, 340, 344, 81, false);
    for (var i=0;i<4;i++){ c.save(); c.translate(190, 172); c.rotate(i*Math.PI/4+Math.PI/8); damar(c, -13, -122, 26, 244, 83+i, true); c.strokeRect(-13, -122, 26, 244); c.restore(); } }},
  robot:{ad:'Tahta Robot', P:[[190,66,34],[52,214,31],[328,214,31],[128,356,30],[252,356,30],[190,218,50]], ciz:function(c){
    c.strokeStyle = '#4a2e14'; c.lineWidth = 5; function K(x,y,w,h,t,a){ damar(c, x, y, w, h, t, a); c.strokeRect(x, y, w, h); }
    K(98,300,58,100,91,false); K(224,300,58,100,92,false); K(22,150,56,128,93,false); K(302,150,56,128,94,false); K(76,170,34,30,95,true); K(270,170,34,30,96,true); K(104,140,172,166,97,true); K(134,14,112,104,98,false); K(170,116,40,26,99,true);
    c.fillStyle = '#59616a'; c.fillRect(184, 0, 12, 14); c.fillRect(120, 46, 14, 34); c.fillRect(246, 46, 14, 34); }}
};
function devResim(tip){ var k = 'dev'+tip; if (onbellek[k]) return onbellek[k]; var T = tuval(760, 800), c = T.getContext('2d'); c.scale(2, 2); c.lineJoin = 'round'; DEV[tip].ciz(c); return (onbellek[k] = T); }

/* ---- Sahneler ---- */
var TEMA = [
  {ad:'Fırtınalı Ova', gok:['#56616d','#8b969e','#c4c3b4'], bulut:'#4a545f', uz:'#6d7a80', or:'#4c5b53', yer:['#6f7a48','#4b5631','#333c24'], yol:'#7c6b4a', agac:'cam'},
  {ad:'Kızıl Kanyon',  gok:['#7a4a44','#c07a55','#ecc08a'], bulut:'#8d5a4c', uz:'#a45f46', or:'#7c4433', yer:['#b9764a','#8d5233','#5f3521'], yol:'#a06a44', agac:'kaya'},
  {ad:'Karlı Geçit',   gok:['#5c7288','#93a8b8','#d5dee3'], bulut:'#71859a', uz:'#8fa3b3', or:'#5f7685', yer:['#e3eaee','#b9c6cf','#8b9ba7'], yol:'#a9b7c1', agac:'karcam'},
  {ad:'Yanardağ',      gok:['#33282c','#6b3f38','#b5684a'], bulut:'#3f3034', uz:'#4a3336', or:'#33262a', yer:['#4d4144','#352c2f','#211b1d'], yol:'#5b4a48', agac:'volkan'},
  {ad:'Gece Üssü',     gok:['#1a2438','#31435f','#5b7089'], bulut:'#2a3850', uz:'#2e3f58', or:'#202d40', yer:['#3f4d4a','#2c3836','#1c2524'], yol:'#4d5654', agac:'us'}
];
/* Uzun, kendini tekrar eden katmanlar: w genişliğinde, zy = zemin yüksekliği */
function sahne(tn, w, h, zy){
  var t = TEMA[tn], r = rng(100+tn), S = {w:w};
  var a = tuval(w, h), c = a.getContext('2d'); c.fillStyle = dik(c, 0, zy, t.gok); c.fillRect(0, 0, w, h);
  if (t.agac === 'us'){ c.fillStyle = 'rgba(220,230,245,.6)'; for (var i=0;i<60;i++){ c.beginPath(); c.arc(r()*w, r()*zy*.6, .8+r()*1.2, 0, TAU); c.fill(); } c.fillStyle = '#cfd8e2'; c.beginPath(); c.arc(w*.74, zy*.22, 34, 0, TAU); c.fill(); c.fillStyle = 'rgba(150,165,185,.6)'; c.beginPath(); c.arc(w*.74-9, zy*.22-6, 8, 0, TAU); c.arc(w*.74+12, zy*.22+9, 5, 0, TAU); c.fill(); }
  for (i=0;i<8;i++){ var bx = r()*w, by = zy*(.06+r()*.34), bs = 60+r()*90; c.fillStyle = t.bulut; c.globalAlpha = .34; for (var j=0;j<6;j++){ c.beginPath(); c.ellipse(bx+(j-2.5)*bs*.42, by+(r()-.5)*bs*.2, bs*(.32+r()*.3), bs*(.16+r()*.14), 0, 0, TAU); c.fill(); } } c.globalAlpha = 1; S.gok = a;
  function sirt(renk, taban, yuk, adim, tohum, keskin){ var q = tuval(w, h), d = q.getContext('2d'), R = rng(tohum), n = Math.round(w/adim), P = []; for (var i=0;i<n;i++) P.push(R()); P.push(P[0]); d.beginPath(); d.moveTo(0, h); for (i=0;i<=n;i++){ var x = i*w/n, y = taban-P[i]*yuk; if (!i || keskin) d.lineTo(x, y); else { var px = (i-1)*w/n, py = taban-P[i-1]*yuk; d.bezierCurveTo((px+x)/2, py, (px+x)/2, y, x, y); } } d.lineTo(w, h); d.fillStyle = dik(d, taban-yuk, taban, [renk, renk]); d.fill(); return {q:q, d:d, R:R}; }
  var U = sirt(t.uz, zy-10, zy*.36, 130, 200+tn, true); S.uz = U.q;
  U.d.globalCompositeOperation = 'source-atop'; U.d.fillStyle = dik(U.d, zy*.55, zy, ['rgba(255,255,255,0)', t.gok[2]]); U.d.globalAlpha = .5; U.d.fillRect(0, 0, w, h); U.d.globalAlpha = 1;
  if (t.agac === 'volkan'){ U.d.globalCompositeOperation = 'source-over'; var vx = w*.4, vy = zy*.42; U.d.fillStyle = '#2b2023'; cok(U.d, [vx-210,zy, vx-42,vy, vx+42,vy, vx+230,zy]); U.d.fill(); U.d.fillStyle = '#c9603a'; cok(U.d, [vx-36,vy, vx+36,vy, vx+20,vy+34, vx+34,vy+110, vx+12,vy+66, vx-6,vy+150, vx-14,vy+50]); U.d.fill(); }
  var O = sirt(t.or, zy+6, zy*.17, 170, 300+tn, false), d = O.d; S.or = O.q;
  for (i=0;i<Math.round(w/70);i++){ var x = 40+O.R()*(w-80), s = .7+O.R()*.7, y = zy+4; d.fillStyle = t.or;
    if (t.agac === 'cam' || t.agac === 'karcam'){ [0,1,2].forEach(function(k){ d.fillStyle = t.agac === 'karcam' && k === 2 ? '#dfe7ec' : t.or; cok(d, [x-(26-k*6)*s,y-(18+k*22)*s, x,y-(62+k*22)*s, x+(26-k*6)*s,y-(18+k*22)*s]); d.fill(); }); d.fillStyle = t.or; d.fillRect(x-3*s, y-20*s, 6*s, 22*s); }
    else if (t.agac === 'kaya' || t.agac === 'volkan'){ cok(d, [x-34*s,y, x-26*s,y-50*s, x-8*s,y-78*s, x+16*s,y-66*s, x+34*s,y]); d.fill(); d.fillStyle = 'rgba(255,220,180,.12)'; cok(d, [x-26*s,y-50*s, x-8*s,y-78*s, x-2*s,y]); d.fill(); }
    else if (i%3 === 0){ d.fillRect(x-34*s, y-46*s, 68*s, 48*s); d.beginPath(); d.arc(x, y-46*s, 34*s, Math.PI, 0); d.fill(); d.fillStyle = '#cdb878'; d.globalAlpha = .55; d.fillRect(x-9*s, y-26*s, 18*s, 12*s); d.globalAlpha = 1; } else { d.fillRect(x-2, y-92*s, 4, 94*s); } }
  var z = tuval(w, h-zy+8), e = z.getContext('2d'), zh = h-zy+8; e.fillStyle = dik(e, 0, zh, t.yer); e.fillRect(0, 6, w, zh); e.fillStyle = t.yol; e.fillRect(0, 6, w, 20); e.fillStyle = 'rgba(0,0,0,.18)'; e.fillRect(0, 24, w, 3); var R = rng(400+tn);
  for (i=0;i<w/9;i++){ x = R()*w; y = 10+R()*zh; e.fillStyle = R()<.5 ? 'rgba(0,0,0,.13)' : 'rgba(255,255,255,.1)'; e.beginPath(); e.ellipse(x, y, 3+R()*11, 1.4+R()*3, 0, 0, TAU); e.fill(); }
  if (t.agac === 'cam') for (i=0;i<w/14;i++){ x = R()*w; e.strokeStyle = t.yer[0]; e.lineWidth = 2; e.beginPath(); e.moveTo(x, 8); e.lineTo(x-3, 0); e.moveTo(x+3, 8); e.lineTo(x+6, 1); e.stroke(); }
  S.yer = z; return S;
}
function katman(c, K, kay, y, W){ var w = K.width, x = -(((kay%w)+w)%w); for (; x < W; x += w) c.drawImage(K, Math.round(x), y); }

kok.CIZ = {tankDron:function(c, x, y, s){ dron(c, x, y, s, 0); }, rng:rng, tuval:tuval, yuv:yuv, cok:cok, dik:dik, BOYA:BOYA, GOVDE:GOVDE, mil:mil, namluBoy:namluBoy, dronYeri:dronYeri, tank:tank, tahta:tahta, kapak:kapak, sandik:sandik, DEV:DEV, devResim:devResim, TEMA:TEMA, sahne:sahne, katman:katman, celik:celik};
})(window);
