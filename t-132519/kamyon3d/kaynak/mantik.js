'use strict';
/* t-132519/kamyon/index.html'deki mantığın PR 61 günündeki kopyası (araç listesi 25.12'de 2B ile eşitlendi: 21 araç). 3B sürüş ve bölümler mantik3.js'te; buradan araç listesi, zemin ve kayıt işleri kullanılır. */
/* ====== SAF MANTIK (tarayıcısız da çalışır; testler bunu kullanır) ====== */
var CK = (function(){
  function rng(seed){ var a = seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }

  var KAMYONLAR = [
    {id:'turuncu', ad:'Turuncu Dev', fiyat:0,    tur:'kamyon', renk:'#e8913a', renk2:'#f6c27a', jant:'#f3d35a', desen:'cizgi', hiz:470, ivme:560, donus:6.6, teker:30},
    {id:'mavi',    ad:'Mavi Bulut',  fiyat:120,  tur:'kamyon', renk:'#4a8fd1', renk2:'#a9d1f2', jant:'#ffffff', desen:'bulut', hiz:500, ivme:600, donus:6.4, teker:31},
    {id:'yesil',   ad:'Kurbağa',     fiyat:200,  tur:'kamyon', renk:'#5bb25e', renk2:'#b6e3a0', jant:'#f7e27a', desen:'goz',   hiz:520, ivme:620, donus:7.0, teker:32},
    {id:'kaplan',  ad:'Kaplan',      fiyat:280,  tur:'kamyon', renk:'#f0b23c', renk2:'#3b3b3b', jant:'#3b3b3b', desen:'kaplan',hiz:550, ivme:660, donus:7.2, teker:33},
    {id:'tank1',   ad:'Paşa Tank',   fiyat:360,  tur:'tank',   renk:'#7d8f55', renk2:'#a9b77d', jant:'#55603b', desen:'tank',  hiz:470, ivme:700, donus:5.6, teker:28},
    {id:'mor',     ad:'Mor Roket',   fiyat:450,  tur:'kamyon', renk:'#8d6cc9', renk2:'#d6c5f2', jant:'#f2a6d0', desen:'yildiz',hiz:580, ivme:700, donus:7.6, teker:33},
    {id:'buz',     ad:'Buz Ayısı',   fiyat:550,  tur:'kamyon', renk:'#bcdcf2', renk2:'#5f9fcf', jant:'#ffffff', desen:'ayi',   hiz:600, ivme:720, donus:7.8, teker:35},
    {id:'tank2',   ad:'Çöl Tankı',   fiyat:650, tur:'tank',   renk:'#c9a46a', renk2:'#e7cfa0', jant:'#8a6d3e', desen:'tank',  hiz:540, ivme:760, donus:6.4, teker:29},
    /* Dedektif Madeni taş dükkânından açılanlar (altınla alınmaz) */
    {id:'dozer',   ad:'Buldozer Kamyon', fiyat:0, maden:'k_dozer', altinFiyat:300,    tur:'kamyon', renk:'#f4c430', renk2:'#3b3b3b', jant:'#3b3b3b', desen:'uyari', hiz:560, ivme:700, donus:7.2, teker:34},
    {id:'elmas',   ad:'Elmas Kamyon',    fiyat:0, maden:'k_elmas', altinFiyat:420,    tur:'kamyon', renk:'#7e57c2', renk2:'#e1bee7', jant:'#ffffff', desen:'elmas', hiz:600, ivme:730, donus:7.8, teker:35},
    {id:'lav',     ad:'Lav Kamyonu',     fiyat:0, maden:'k_lav', altinFiyat:520,      tur:'kamyon', renk:'#2b2b2b', renk2:'#ff8f00', jant:'#ff8f00', desen:'lav',   hiz:620, ivme:750, donus:7.9, teker:35},
    {id:'alevtank',ad:'Alevli Siyah Tank',fiyat:0,maden:'k_alevtank', altinFiyat:900, tur:'tank',   renk:'#1d1d1f', renk2:'#3a3a3d', jant:'#ff7043', desen:'alev',  hiz:580, ivme:800, donus:6.8, teker:29},
    {id:'ejder',   ad:'Ejderha Kamyon',  fiyat:0, maden:'k_ejder', altinFiyat:700,    tur:'kamyon', renk:'#2e7d32', renk2:'#a5d6a7', jant:'#f7e27a', desen:'pul',   hiz:640, ivme:770, donus:8.0, teker:36},
    {id:'dedektif',ad:'Dedektif Kamyonu', fiyat:0, maden:'k_dedektif', altinFiyat:600, tur:'kamyon', renk:'#5d4037', renk2:'#ffe082', jant:'#ffe082', desen:'dedektif',   hiz:630, ivme:780, donus:8.0, teker:36},
    /* Arabalar (kamyon değil): oyundaki altınla alınır. Eski kamyonlar ve sıraları aynen kalır. */
    {id:'ari',     ad:'Sarı Arı',       fiyat:150, tur:'araba', renk:'#f2c230', renk2:'#3b3b3b', jant:'#ffffff', desen:'serit',  hiz:560, ivme:640, donus:6.8, teker:24},
    {id:'gece',    ad:'Gece Mavisi',    fiyat:250, tur:'araba', renk:'#2f5d9e', renk2:'#9cc3ee', jant:'#d7e3f0', desen:'yildiz', hiz:590, ivme:660, donus:7.0, teker:24},
    {id:'cekirge', ad:'Çekirge Arazi',  fiyat:350, tur:'araba', renk:'#6fb04a', renk2:'#d6edc3', jant:'#f7e27a', desen:'arazi',  hiz:580, ivme:700, donus:7.4, teker:28},
    {id:'yaris7',  ad:'Yarışçı 7',      fiyat:480, tur:'araba', renk:'#ef8a2b', renk2:'#ffffff', jant:'#3b3b3b', desen:'numara', hiz:640, ivme:720, donus:7.2, teker:24},
    {id:'seker',   ad:'Pembe Şeker',    fiyat:600, tur:'araba', renk:'#ef8fb8', renk2:'#ffffff', jant:'#ffffff', desen:'nokta',  hiz:620, ivme:700, donus:7.6, teker:25},
    {id:'gumus',   ad:'Gümüş Ok',       fiyat:800, tur:'araba', renk:'#b9c3cc', renk2:'#5c6b78', jant:'#5c6b78', desen:'ok',     hiz:670, ivme:760, donus:7.8, teker:25},
    {id:'mamut',   ad:'Mamut Süper Tank', fiyat:950, tur:'tank', ezmeEk:2, renk:'#3f5a73', renk2:'#9fb8cc', jant:'#f2c94c', desen:'super', hiz:620, ivme:860, donus:7.0, teker:34}
  ];
  var TEMALAR = [
    {ad:'Çayır',  gok1:'#bfe2f6', gok2:'#e8f5fb', tepe:'#a9d3a0', zemin:'#8cbf6e', zemin2:'#7aa95f', toz:'#cdbb93'},
    {ad:'Çöl',    gok1:'#f6dcb5', gok2:'#fbf0dc', tepe:'#e8c58f', zemin:'#dcb276', zemin2:'#c99f66', toz:'#e3cfa5'},
    {ad:'Kar',    gok1:'#d4e6f3', gok2:'#f1f7fb', tepe:'#e3edf5', zemin:'#eef4f8', zemin2:'#cfdde8', toz:'#ffffff'},
    {ad:'Sahil',  gok1:'#bde3f0', gok2:'#eef9fc', tepe:'#9fd0de', zemin:'#ecd9a6', zemin2:'#d9c38c', toz:'#efe2bf'},
    {ad:'Taş ocağı', gok1:'#d7dfe6', gok2:'#f0f3f6', tepe:'#b9b2a6', zemin:'#a89f90', zemin2:'#958c7d', toz:'#c8c0b2'}
  ];
  var ODUL = {ezme:3, ezmeTank:4, takla:10, zipla:2, altin:1, bitis:15};
  var G = 1000;

  /* --- Bölüm üretimi (aynı bölüm numarası => aynı yol) --- */
  function bolumUret(no){
    var r = rng(9173 + no*7919);
    var pts = [[-400,0],[0,0],[400,0]];
    var x = 400, h = 0, arabalar = [], altinlar = [], rampalar = 0;
    var uzunluk = 6500 + Math.min(no,10)*450;
    function ekle(dx, dh){ x += dx; h += dh; pts.push([x,h]); }
    function geriCek(){ // yükseklik çok kaçmasın
      if (h > 260) ekle(300 + r()*200, -120 - r()*60);
      if (h < -260) ekle(300 + r()*200, 120 + r()*60);
    }
    function arabaDizisi(n){
      ekle(80, 0);
      for (var i=0;i<n;i++){ arabalar.push({x:x+20+i*86, w:80, h:34, ezik:false, t:0, renk:Math.floor(r()*6)}); }
      ekle(n*86+60, 0);
    }
    function altinYayi(x0, y0, n, yuk){
      for (var i=0;i<n;i++){ var f=i/(n-1||1); altinlar.push({x:x0+f*260, y:y0+Math.sin(f*Math.PI)*yuk, alindi:false}); }
    }
    function rampa(buyuk){
      rampalar++;
      ekle(120, 0);
      var yuk = buyuk ? 150 + r()*40 : 70 + r()*40;
      var boy = buyuk ? 200 : 140;
      var x0 = x, h0 = h;
      ekle(boy, yuk);
      ekle(30, -10);
      // iniş: önce dik düşüş, sonra yumuşak iniş eğimi
      var dus = buyuk ? 120 + r()*60 : 60 + r()*30;
      ekle(70, -yuk + dus*0.2);
      ekle(buyuk ? 420 : 260, -dus);
      altinYayi(x0+boy, h0+yuk+60, buyuk?6:4, buyuk?160:80);
      ekle(100, 0);
    }
    function tepeler(){
      var n = 2 + Math.floor(r()*3);
      for (var i=0;i<n;i++){ var a = 40 + r()*70; ekle(160 + r()*80, a); ekle(160 + r()*80, -a); }
      ekle(60,0);
    }
    function duz(){ ekle(200 + r()*200, 0); }
    var dizi = ['araba','rampa','tepe','araba','buyuk','duz','araba','rampa','tepe','buyuk','araba'];
    var i = 0;
    rampa(false); // her bölüm bir zıplamayla başlar
    while (x < uzunluk){
      var tur = dizi[(i + Math.floor(r()*dizi.length)) % dizi.length]; i++;
      if (tur==='araba') arabaDizisi(3 + Math.floor(r()*Math.min(3, 1+no/2)));
      else if (tur==='rampa') rampa(false);
      else if (tur==='buyuk') rampa(true);
      else if (tur==='tepe') tepeler();
      else duz();
      geriCek();
    }
    arabaDizisi(4);
    ekle(250, 0);
    var bitis = x;
    ekle(1200, 0);
    return {no:no, pts:pts, bitis:bitis, arabalar:arabalar, altinlar:altinlar,
            tema:(no-1)%TEMALAR.length, muzik: 1000 + no*31};
  }

  function zemin(b, x){ // b.pts doğrusal parçalar
    var p = b.pts, lo = 0, hi = p.length-1;
    if (x <= p[0][0]) return p[0][1];
    if (x >= p[hi][0]) return p[hi][1];
    while (hi - lo > 1){ var m = (lo+hi)>>1; if (p[m][0] <= x) lo = m; else hi = m; }
    var a = p[lo], c = p[hi]; return a[1] + (c[1]-a[1])*(x-a[0])/(c[0]-a[0]);
  }
  function arabaYuk(b, x){
    for (var i=0;i<b.arabalar.length;i++){ var c=b.arabalar[i];
      if (x > c.x && x < c.x + c.w){ var kenar = Math.min(x-c.x, c.x+c.w-x); var k = Math.min(1, kenar/14); return (c.ezik?9:c.h)*k; } }
    return 0;
  }

  /* --- Sürüş fiziği. g: {gaz,fren} --- */
  function kamyonYeni(k){ return {x:120, y:k.teker+2, vx:0, vy:0, aci:0, av:0, yerde:true, havaT:0, donus:0, devrik:0, yay:0, yayV:0, tumsek:0}; }
  function adim(b, s, k, g, dt, olay){
    var wb = 55, R = k.teker;
    if (s.devrik > 0){ // yumuşakça doğrulma
      s.devrik -= dt; var gh=(zemin(b,s.x-wb)+zemin(b,s.x+wb))/2;
      var ga = Math.atan2(zemin(b,s.x+wb)-zemin(b,s.x-wb), 2*wb);
      s.aci += (ga - s.aci) * Math.min(1, dt*4); s.y = gh + R; s.vx *= (1 - dt*1.5); s.x += s.vx*dt;
      if (s.devrik <= 0){ s.aci = ga; s.yerde = true; }
      return;
    }
    if (s.yerde){
      var hb = zemin(b, s.x-wb), hf = zemin(b, s.x+wb);
      var ga = Math.atan2(hf-hb, 2*wb);
      if (g.gosteri && !s.ziplaKilit){ s.ziplaKilit = true; s.elle = true; s.yerde = false; s.vy = 430; s.y += 2; s.havaT = 0; s.donus = 0; s.av = 0; s.x += s.vx*dt; if (olay) olay('zipla', {}); return; }
      if (!g.gosteri) s.ziplaKilit = false;
      if (g.gaz) s.vx += k.ivme*dt; else if (g.fren) s.vx -= (s.vx > 0 ? 1100 : 420)*dt;
      else s.vx -= Math.sign(s.vx)*Math.min(Math.abs(s.vx), 140*dt);
      s.vx -= G*Math.sin(ga)*0.33*dt;
      if (s.vx > k.hiz) s.vx = k.hiz; if (s.vx < -220) s.vx = -220;
      var eskiY = s.y;
      s.x += s.vx*dt;
      if (s.x < 60){ s.x = 60; s.vx = 0; }
      var yeniZ = (zemin(b, s.x-wb) + zemin(b, s.x+wb))/2 + R;
      var zeminV = (yeniZ - eskiY)/dt;
      if (zeminV < s.vy - G*dt*1.05 && s.vy > 40){ // yol yerçekiminden hızlı düşüyor: havalan
        s.yerde = false; s.elle = false; s.vy -= G*dt; s.y = eskiY + s.vy*dt; s.havaT = 0; s.donus = 0; s.av = 0;
      } else {
        s.vy = (yeniZ - eskiY)/dt; s.y = yeniZ;
        var hb2 = zemin(b, s.x-wb), hf2 = zemin(b, s.x+wb);
        var ga2 = Math.atan2(hf2-hb2, 2*wb);
        s.aci += (ga2 - s.aci) * Math.min(1, dt*12);
      }
    } else {
      s.havaT += dt;
      s.vy -= G*dt; s.x += s.vx*dt; s.y += s.vy*dt;
      if (g.gosteri && s.havaT > 0.08) s.av += k.donus*dt*4;
      else { var dz = Math.atan2(Math.sin(-s.aci - 0.15), Math.cos(-s.aci - 0.15)); s.av += (dz*3.2 - s.av)*Math.min(1, dt*4); }
      if (s.av > k.donus) s.av = k.donus; if (s.av < -k.donus) s.av = -k.donus;
      s.aci += s.av*dt; s.donus += s.av*dt;
      var gz = (zemin(b, s.x-wb) + zemin(b, s.x+wb))/2 + R;
      if (s.y <= gz){
        var ga3 = Math.atan2(zemin(b,s.x+wb)-zemin(b,s.x-wb), 2*wb);
        var fark = s.aci - ga3; fark = Math.atan2(Math.sin(fark), Math.cos(fark));
        var takla = Math.floor((Math.abs(s.donus) + 0.9) / (2*Math.PI));
        s.yayV = Math.min(260, -s.vy*0.35); // süspansiyon esner
        s.y = gz; s.yerde = true;
        if (Math.abs(fark) < 1.05){
          s.aci = s.aci - fark*0.5;
          s.vy = 0;
          if (olay) olay('inis', {takla:takla, hava:s.elle ? 0 : s.havaT, temiz:Math.abs(fark)<0.35, geri:s.donus>0});
        } else {
          s.devrik = 0.9; s.vx *= 0.6; s.vy = 0;
          if (olay) olay('devrildi', {takla:takla, hava:s.elle ? 0 : s.havaT});
        }
        // açıyı sarmala
        s.aci = Math.atan2(Math.sin(s.aci), Math.cos(s.aci));
        s.donus = 0; s.av = 0;
      }
    }
    // süspansiyon yayı (yalnız görüntü)
    s.yayV += (-s.yay*90 - s.yayV*9)*dt; s.yay += s.yayV*dt;
    // hurda arabalar
    var tum = Math.max(arabaYuk(b, s.x-wb), arabaYuk(b, s.x+wb));
    s.tumsek += (tum - s.tumsek)*Math.min(1, dt*18);
    for (var i=0;i<b.arabalar.length;i++){ var c=b.arabalar[i];
      if (!c.ezik && s.x+wb+R*0.6 > c.x+6 && s.x-wb < c.x+c.w && s.y - zemin(b,c.x+c.w/2) < R + c.h + 20){
        c.ezik = true; c.t = 0; if (olay) olay('ezme', {araba:c});
      }
      if (c.ezik && c.t < 1) c.t = Math.min(1, c.t + dt*2.2);
    }
    for (var j=0;j<b.altinlar.length;j++){ var a=b.altinlar[j];
      if (!a.alindi){ var dx=a.x-s.x, dy=a.y-(s.y+20); if (dx*dx+dy*dy < 70*70){ a.alindi=true; if (olay) olay('altin', {altin:a}); } } }
  }

  /* --- Kayıt: kazanılanlar asla kaybolmaz (birleştirmede büyük olan kalır) --- */
  function kayitBos(){ return {s:1, para:0, kazanilan:0, sahip:['turuncu'], secili:'turuncu', enBolum:1, ezilen:0, takla:0, bolumBitti:0}; }
  function birlestir(a, b){
    a = a || kayitBos(); b = b || kayitBos();
    var o = kayitBos();
    var sahip = {}; (a.sahip||[]).concat(b.sahip||[]).forEach(function(id){ sahip[id]=1; });
    o.sahip = KAMYONLAR.filter(function(k){ return sahip[k.id]; }).map(function(k){ return k.id; });
    if (o.sahip.indexOf('turuncu') < 0) o.sahip.unshift('turuncu');
    ['kazanilan','enBolum','ezilen','takla','bolumBitti'].forEach(function(k){ o[k] = Math.max(+a[k]||0, +b[k]||0); });
    o.enBolum = Math.max(1, o.enBolum);
    // para: harcanan kamyonlar düşüldükten sonra kalan; iki kayıttan hangisi daha çok kazanmışsa onun parası
    o.para = (+a.kazanilan||0) >= (+b.kazanilan||0) ? (+a.para||0) : (+b.para||0);
    o.secili = o.sahip.indexOf(a.secili) >= 0 ? a.secili : (o.sahip.indexOf(b.secili) >= 0 ? b.secili : 'turuncu');
    return o;
  }
  function kodYap(k){ var j = JSON.stringify(k); var b64 = (typeof btoa!=='undefined') ? btoa(unescape(encodeURIComponent(j))) : Buffer.from(j,'utf8').toString('base64'); return 'DT1-' + b64; }
  function kodCoz(t){
    t = String(t||'').trim(); if (t.indexOf('DT1-') !== 0) return null;
    try { var s = t.slice(4); var j = (typeof atob!=='undefined') ? decodeURIComponent(escape(atob(s))) : Buffer.from(s,'base64').toString('utf8'); var o = JSON.parse(j); return o && o.s === 1 ? o : null; } catch(e){ return null; }
  }
  return {rng:rng, KAMYONLAR:KAMYONLAR, TEMALAR:TEMALAR, ODUL:ODUL, bolumUret:bolumUret, zemin:zemin, arabaYuk:arabaYuk,
          kamyonYeni:kamyonYeni, adim:adim, kayitBos:kayitBos, birlestir:birlestir, kodYap:kodYap, kodCoz:kodCoz};
})();
if (typeof module !== 'undefined') module.exports = CK;
