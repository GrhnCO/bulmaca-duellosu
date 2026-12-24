/* Dev Teker Şov, 3B deneme. Sürüş, bölüm ve ödül mantığı eski oyunla aynı (mantik.js), yalnız görüntü 3B (sahne.js).
   Derleme: npm i three@0.187 esbuild
   npx esbuild kaynak/oyun.js --bundle --minify --format=iife --target=safari15 --outfile=oyun.js
   Işık kuralı: yanıp sönme, flaş, patlama parlaması, kamera sarsıntısı yok. */
import CK from './mantik.js';
import { sahneKur } from './sahne.js';

(function(){
  var $ = function(id){ return document.getElementById(id); };
  var W = 0, H = 0, S3 = null;
  try { S3 = sahneKur($('sahne'), CK); } catch(e){ if (window.console) console.warn(e); $('yukl').style.display = 'none'; $('hata').style.display = 'flex'; return; }
  function boyut(){ W = window.innerWidth; H = window.innerHeight; S3.boyut(W, H); }
  window.addEventListener('resize', function(){ boyut(); kirli = true; }); boyut();

  /* --- Kayıt --- */
  /* DENEME: kendi kaydı var. Gerçek oyunun dt_kayit kaydı ne okunur ne yazılır. */
  var ANAHTAR = 'dt3d_kayit', YEDEK = 'dt3d_kayit_yedek';
  var ARACLAR = ['turuncu', 'yesil', 'ari'], BOLUM = 1;
  function oku(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }
  var kayit = CK.birlestir(oku(ANAHTAR), oku(YEDEK));
  /* Denemede üç araç da açık */
  ARACLAR.forEach(function(id){ if (kayit.sahip.indexOf(id) < 0) kayit.sahip.push(id); });
  if (ARACLAR.indexOf(kayit.secili) < 0) kayit.secili = 'turuncu';
  function kaydet(){ try { var j = JSON.stringify(kayit); localStorage.setItem(ANAHTAR, j); localStorage.setItem(YEDEK, j); } catch(e){} }
  kaydet();
  var AYAR_A = 'dt3d_ayar';
  var ayar = Object.assign({ses:1, muzik:true, anlat:true, sakin:true}, oku(AYAR_A)||{});
  var hareketAz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sakinMi(){ return ayar.sakin || hareketAz; }
  function ayarKaydet(){ try { localStorage.setItem(AYAR_A, JSON.stringify(ayar)); } catch(e){} }
  var SES_SEV = [0, 0.18, 0.4]; // kapalı, kısık, orta
  var SES_YAZI = ['🔇 Kapalı', '🔈 Kısık', '🔉 Orta'];

  /* --- Ses: Web Audio (dosya yok) --- */
  var AC = null, ana = null, muzikKazanc = null, efektKazanc = null;
  function sesBaslat(){
    if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return; }
    ana = AC.createGain(); ana.connect(AC.destination);
    muzikKazanc = AC.createGain(); muzikKazanc.connect(ana);
    efektKazanc = AC.createGain(); efektKazanc.connect(ana);
    sesAyarUygula();
  }
  function sesAyarUygula(){
    if (!AC) return;
    ana.gain.setTargetAtTime(SES_SEV[ayar.ses], AC.currentTime, 0.1);
    muzikKazanc.gain.setTargetAtTime(ayar.muzik ? 0.55 : 0, AC.currentTime, 0.2);
    efektKazanc.gain.setTargetAtTime(1, AC.currentTime, 0.05);
  }
  function nota(f, t, sure, tip, vol, hedef){
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = tip; o.frequency.value = f; o.connect(g); g.connect(hedef || efektKazanc);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t+sure); o.start(t); o.stop(t+sure+0.05);
  }
  var gurultuTampon = null;
  function gurultu(t, sure, vol, frek, hedef){
    if (!gurultuTampon){ gurultuTampon = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); var d = gurultuTampon.getChannelData(0); for (var i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
    var s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    s.buffer = gurultuTampon; f.type='lowpass'; f.frequency.value = frek; s.connect(f); f.connect(g); g.connect(hedef || efektKazanc);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t+sure); s.start(t); s.stop(t+sure+0.05);
  }
  var efekt = {
    ezme: function(){ if(!AC) return; var t=AC.currentTime; gurultu(t, 0.35, 0.5, 700); nota(110, t, 0.25, 'triangle', 0.35); },
    altin: function(){ if(!AC) return; var t=AC.currentTime; nota(988, t, 0.12, 'sine', 0.18); nota(1319, t+0.07, 0.18, 'sine', 0.15); },
    inis: function(){ if(!AC) return; var t=AC.currentTime; gurultu(t, 0.25, 0.35, 400); },
    takla: function(){ if(!AC) return; var t=AC.currentTime; [523,659,784,1047].forEach(function(f,i){ nota(f, t+i*0.09, 0.22, 'triangle', 0.2); }); },
    korna: function(){ if(!AC) return; var t=AC.currentTime; nota(330, t, 0.5, 'square', 0.12); nota(415, t, 0.5, 'square', 0.1); },
    satin: function(){ if(!AC) return; var t=AC.currentTime; [392,523,659,784,1047].forEach(function(f,i){ nota(f, t+i*0.1, 0.3, 'triangle', 0.2); }); },
    bitis: function(){ if(!AC) return; var t=AC.currentTime; [523,523,659,784,659,784,1047].forEach(function(f,i){ nota(f, t+i*0.13, 0.25, 'triangle', 0.2); }); }
  };
  var motorO = null, motorG = null;
  function motorBaslat(){ if (!AC || motorO) return; motorO = AC.createOscillator(); motorG = AC.createGain(); var f = AC.createBiquadFilter();
    f.type='lowpass'; f.frequency.value = 300; motorO.type='sawtooth'; motorO.frequency.value = 45; motorO.connect(f); f.connect(motorG); motorG.connect(efektKazanc);
    motorG.gain.value = 0.0001; motorO.start(); }
  function motorDurdur(){ if (motorO){ try{ motorO.stop(); }catch(e){} motorO = null; motorG = null; } }
  function motorGuncelle(hiz, gaz){ if (!motorO) return; var t = AC.currentTime;
    motorO.frequency.setTargetAtTime(40 + Math.abs(hiz)*0.09 + (gaz?12:0), t, 0.1); motorG.gain.setTargetAtTime(gaz ? 0.07 : 0.035, t, 0.15); }

  /* Müzik: her bölüm kendi tohumundan yeni bir parça */
  var muzik = {zaman:0, adim:0, aktif:false, parca:null};
  var GAMLAR = [[0,2,4,7,9],[0,2,4,5,7,9,11],[0,3,5,7,10],[0,2,4,7,9]];
  function parcaUret(tohum){ var r = CK.rng(tohum);
    var kok = [196, 220, 247, 262, 294][Math.floor(r()*5)], gam = GAMLAR[Math.floor(r()*GAMLAR.length)];
    var tempo = 104 + Math.floor(r()*28);
    var akor = [0,3,4,0,5,3,4,4].map(function(){ return [0,3,4,5][Math.floor(r()*4)]; }); akor[0] = 0;
    var mel = []; for (var i=0;i<32;i++) mel.push(r() < 0.62 ? gam[Math.floor(r()*gam.length)] + (r()<0.25?12:0) : null);
    var bateri = Math.floor(r()*3);
    return {kok:kok, gam:gam, tempo:tempo, akor:akor, mel:mel, bateri:bateri, melTip: r()<0.5?'triangle':'square'};
  }
  function muzikBaslat(tohum){ if (!AC) return; muzik.parca = parcaUret(tohum); muzik.adim = 0; muzik.zaman = AC.currentTime + 0.15; muzik.aktif = true; }
  function muzikDurdur(){ muzik.aktif = false; }
  function muzikZamanla(){
    if (!AC || !muzik.aktif || !ayar.muzik) return;
    var p = muzik.parca, sekizlik = 60/p.tempo/2;
    while (muzik.zaman < AC.currentTime + 0.25){
      var t = muzik.zaman, a = muzik.adim, olcu = Math.floor(a/8)%8, ak = p.akor[olcu];
      var kokF = p.kok * Math.pow(2, [0,2,4,5,7,9][ak%6]/12);
      if (a%4 === 0) nota(kokF/2, t, sekizlik*3.5, 'triangle', 0.22, muzikKazanc);
      var m = p.mel[a%32]; if (m !== null && a%2===0 || (m!==null && p.tempo<115)) nota(kokF*Math.pow(2, m/12), t, sekizlik*1.6, p.melTip, p.melTip==='square'?0.05:0.11, muzikKazanc);
      if (p.bateri>0 && a%4===0) gurultu(t, 0.08, 0.12, 200, muzikKazanc);
      if (p.bateri>1 && a%4===2) gurultu(t, 0.05, 0.06, 4000, muzikKazanc);
      muzik.zaman += sekizlik; muzik.adim++;
    }
  }

  /* Anlatıcı: Türkçe konuşma, aynı cümle peş peşe tekrar etmez */
  var CUMLE = {
    basla: ['Motorlar hazır mı? Hadi gidelim!', 'Gösteri başlıyor!', 'Kemerler takıldı, yola çıkıyoruz!', 'Seyirciler seni bekliyor!', 'Bugün çok güzel bir gün, haydi sür!'],
    ezme: ['Ezdin!', 'Çatır çatır!', 'Hurda araba dümdüz oldu!', 'Bir tane daha!', 'Krak! Harika!', 'Ezme ustası!'],
    takla: ['Takla! Muhteşem!', 'Vay, bir tur döndün!', 'Seyirciler alkışlıyor!', 'Bu taklaya bayıldım!', 'Uçan kamyon!'],
    ciftTakla: ['İki takla! İnanılmaz!', 'Çift takla! Şampiyon!', 'Bu bir rekor olabilir!'],
    zipla: ['Uçtun!', 'Ne güzel zıpladın!', 'Havada süzülüyorsun!', 'Yüksek zıplama!'],
    devrildi: ['Ups! Sorun yok, kalkıyoruz.', 'Hop! Kamyon hemen doğruldu.', 'Bir daha deneriz!'],
    temiz: ['Tertemiz iniş!', 'Mükemmel iniş!'],
    bitis: ['Bitiş çizgisi! Süpersin!', 'Bölüm tamam! Çok iyi sürdün!', 'Gösteri bitti, herkes alkışlıyor!'],
    satin: ['Yeni kamyon garajda!', 'Bu kamyon artık senin!', 'Harika seçim!']
  };
  var sonCumleler = [], sonKonusma = 0, sesTR = null;
  function sesSec(){ if (!window.speechSynthesis) return; var v = speechSynthesis.getVoices();
    sesTR = v.filter(function(x){ return /^tr/i.test(x.lang); })[0] || null; }
  if (window.speechSynthesis){ sesSec(); speechSynthesis.onvoiceschanged = sesSec; }
  function anlat(tur, zorla){
    var liste = CUMLE[tur]; if (!liste) return;
    var adaylar = liste.filter(function(c){ return sonCumleler.indexOf(c) < 0; }); if (!adaylar.length) adaylar = liste;
    var c = adaylar[Math.floor(Math.random()*adaylar.length)];
    mesajGoster(c);
    if (!ayar.anlat || !ayar.ses) return;
    var simdi = performance.now(); if (!zorla && simdi - sonKonusma < 2600) return;
    sonKonusma = simdi; sonCumleler.push(c); if (sonCumleler.length > 4) sonCumleler.shift();
    /* Dokuz'un sesi (ElevenLabs kaydı); dosya açılamazsa eski cihaz sesi */
    var dosya = '../ses/oyun/kamyon_' + tur + '_' + (liste.indexOf(c) + 1) + '.mp3';
    dokuzCal(dosya, function(){ cihazSesi(c); });
  }
  var dokuzSes = null;
  function dokuzCal(dosya, yedek){
    try { if (window.speechSynthesis) speechSynthesis.cancel(); if (dokuzSes){ dokuzSes.pause(); dokuzSes.onerror = null; }
      var a = new Audio(dosya); dokuzSes = a; a.volume = Math.min(1, SES_SEV[ayar.ses]*2.2);
      var dustu = false; var dus = function(){ if (dustu || dokuzSes !== a) return; dustu = true; yedek(); };
      a.onerror = dus; var p = a.play(); if (p && p.catch) p.catch(dus);
    } catch(e){ yedek(); }
  }
  function cihazSesi(c){
    if (!window.speechSynthesis) return;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(c); u.lang = 'tr-TR'; if (sesTR) u.voice = sesTR;
      u.rate = 1.02; u.pitch = 1.1; u.volume = Math.min(1, SES_SEV[ayar.ses]*2.2); speechSynthesis.speak(u); } catch(e){}
  }
  var mesajZaman = 0;
  function mesajGoster(t){ var m = $('mesaj'); m.textContent = t; m.style.opacity = 1; mesajZaman = performance.now(); }

  /* --- Oyun durumu --- */
  var ekranAdi = 'menu', bolum = null, s = null, kam = null, girdi = {gaz:false, fren:false, gosteri:false};
  var sayac = null, bitti = 0, secBolum = BOLUM;
  function kamyonBul(id){ return CK.KAMYONLAR.filter(function(k){ return k.id===id; })[0] || CK.KAMYONLAR[0]; }

  function ekranAc(ad){
    ['menu','garaj','ayarlar','durdu','sonuc'].forEach(function(e){ $(e).classList.toggle('acik', e===ad); });
    var oyunda = (ad === 'oyun');
    $('hud').style.display = (oyunda || ad==='durdu') ? 'flex' : 'none';
    ['gaz','fren','gosteri'].forEach(function(e){ $(e).style.display = oyunda ? 'flex' : 'none'; });
    $('korna').style.display = oyunda ? 'block' : 'none';
    ekranAdi = ad;
    if (ad === 'menu') menuYenile();
    if (ad === 'garaj'){ garajYenile(); }
    if (ad === 'ayarlar') ayarYenile();
  }
  function menuYenile(){ $('menuPara').textContent = '🪙 ' + kayit.para; }

  function bolumBaslat(no){
    sesBaslat();
    bolum = CK.bolumUret(no); kam = kamyonBul(kayit.secili); s = CK.kamyonYeni(kam);
    s.y = CK.zemin(bolum, s.x) + kam.teker;
    sayac = {ezme:0, takla:0, zipla:0, altin:0, temiz:0}; yatan = 0; bitti = 0;
    S3.bolumKur(bolum, kam, s);
    $('hudBolum').textContent = (W < 520 ? 'B' : 'Bölüm ') + no + (W < 520 ? '' : ' · ' + CK.TEMALAR[bolum.tema].ad);
    hudPara();
    ekranAc('oyun');
    muzikBaslat(bolum.muzik); motorBaslat();
    setTimeout(function(){ anlat('basla', true); }, 400);
  }
  function kazanc(){ var o = CK.ODUL; return sayac.ezme*(kam.tur==='tank'?o.ezmeTank:o.ezme) + sayac.takla*o.takla + sayac.zipla*o.zipla + sayac.altin*o.altin; }
  var yatan = 0;
  function kasayaKoy(){ if (!sayac) return; var yeni = kazanc() - yatan; if (yeni > 0){ kayit.para += yeni; kayit.kazanilan += yeni; yatan += yeni; kaydet(); } }
  function hudPara(){ kasayaKoy(); $('hudPara').textContent = '🪙 ' + kayit.para; }

  function olay(tur, v){
    if (!sayac) return;
    if (tur === 'zipla'){ efekt.inis(); return; }
    if (tur === 'ezme'){ sayac.ezme++; efekt.ezme(); toz(v.araba.x+40, CK.zemin(bolum, v.araba.x+40)+20, 6);
      if (sayac.ezme % 3 === 1) anlat('ezme'); }
    else if (tur === 'altin'){ sayac.altin++; efekt.altin(); }
    else if (tur === 'inis' || tur === 'devrildi'){
      efekt.inis(); toz(s.x, CK.zemin(bolum, s.x), tur==='inis'?5:8);
      if (v.takla > 0){ sayac.takla += v.takla; efekt.takla(); anlat(v.takla > 1 ? 'ciftTakla' : 'takla', true); }
      else if (v.hava > 0.55){ sayac.zipla++; if (tur==='inis') anlat(v.temiz ? 'temiz' : 'zipla'); }
      if (tur === 'devrildi' && v.takla === 0) anlat('devrildi');
      if (tur === 'inis' && v.temiz && v.hava > 0.55) sayac.temiz++;
    }
    hudPara();
  }
  function toz(x, y, n){ S3.toz(x, y, n, sakinMi()); }

  function bolumBitir(){
    var o = CK.ODUL, k = kazanc() + o.bitis;
    kasayaKoy(); kayit.para += o.bitis; kayit.kazanilan += o.bitis; kayit.ezilen += sayac.ezme; kayit.takla += sayac.takla; kayit.bolumBitti++;
    kaydet();
    var tank = kam.tur==='tank';
    $('sonucTablo').innerHTML =
      '<tr><td>🚗 Ezilen araba × ' + sayac.ezme + '</td><td>🪙 ' + sayac.ezme*(tank?o.ezmeTank:o.ezme) + '</td></tr>' +
      '<tr><td>🔄 Takla × ' + sayac.takla + '</td><td>🪙 ' + sayac.takla*o.takla + '</td></tr>' +
      '<tr><td>🦘 Zıplama × ' + sayac.zipla + '</td><td>🪙 ' + sayac.zipla*o.zipla + '</td></tr>' +
      '<tr><td>✨ Toplanan altın × ' + sayac.altin + '</td><td>🪙 ' + sayac.altin*o.altin + '</td></tr>' +
      '<tr><td>🏁 Bitiş ödülü</td><td>🪙 ' + o.bitis + '</td></tr>';
    $('sonucToplam').textContent = '+' + k + ' altın · Toplam 🪙 ' + kayit.para;
    sayac = null; muzikDurdur(); motorDurdur();
    ekranAc('sonuc'); efekt.bitis();
  }

  /* --- Döngü --- */
  var onceki = 0, kirli = true;
  function dongu(t){
    requestAnimationFrame(dongu);
    var dt = Math.min(0.05, (t - onceki)/1000 || 0.016); onceki = t;
    muzikZamanla();
    if ($('mesaj').style.opacity === '1' && performance.now() - mesajZaman > 1800) $('mesaj').style.opacity = 0;
    if (ekranAdi === 'oyun' && bolum){
      var n = 3; for (var i=0;i<n && ekranAdi==='oyun';i++) adimAt(dt/n);
      if (ekranAdi==='oyun') motorGuncelle(s.vx, girdi.gaz);
    }
    if (bolum && (ekranAdi === 'oyun' || kirli)){ S3.ciz(dt, s, sakinMi(), ekranAdi === 'oyun'); kirli = ekranAdi === 'oyun'; }
  }
  function adimAt(dt){
    var g = bitti ? {gaz:false, fren:true, gosteri:false} : girdi;
    CK.adim(bolum, s, kam, g, dt, olay);
    if (!bitti && s.x >= bolum.bitis){ bitti = 0.001; efekt.bitis(); anlat('bitis', true); }
    if (bitti){ bitti += dt; if (bitti > 1.6) bolumBitir(); }
  }

  /* --- Garaj --- */
  function garajYenile(){
    $('garajPara').textContent = '🪙 ' + kayit.para;
    var l = $('garajListe'); l.innerHTML = '';
    ARACLAR.map(kamyonBul).forEach(function(k){
      var secili = kayit.secili === k.id;
      var d = document.createElement('div'); d.className = 'kart' + (secili ? ' secili' : '');
      var kc = document.createElement('canvas'); kc.width = 380; kc.height = 220; d.appendChild(kc);
      S3.resim(k, kc);
      var ad = document.createElement('div'); ad.className = 'ad'; ad.textContent = (k.tur==='tank'?'🪖 ':k.tur==='araba'?'🏎️ ':'') + k.ad; d.appendChild(ad);
      var bilgi = document.createElement('div'); bilgi.className = 'bilgi';
      bilgi.textContent = ('Hız ' + '★'.repeat(Math.round((k.hiz-440)/40)+1) + ' · Takla ' + '★'.repeat(Math.round((k.donus-5.6)/0.6)+1));
      d.appendChild(bilgi);
      var bt = document.createElement('button');
      if (secili){ bt.textContent = '✔ Seçili'; bt.className = 'gri'; bt.disabled = true; }
      else { bt.textContent = 'Bunu sür'; bt.className = 'yesil'; bt.onclick = function(){ kayit.secili = k.id; kaydet(); garajYenile(); }; }
      d.appendChild(bt); l.appendChild(d);
    });
  }

  /* --- Ayarlar --- */
  function ayarYenile(){
    $('aSes').textContent = SES_YAZI[ayar.ses];
    $('aMuzik').textContent = ayar.muzik ? '🎵 Açık' : '🔕 Kapalı';
    $('aAnlat').textContent = ayar.anlat ? '🗣️ Açık' : '🤐 Kapalı';
    $('aSakin').textContent = sakinMi() ? '🌙 Açık' : 'Kapalı';
    $('sakinNot').textContent = hareketAz ? 'Cihazda "Hareketi azalt" açık, sakin ekran hep açık kalır.' : 'Sakin ekran: daha az toz, daha yumuşak hareket.';
    $('hudSes').textContent = SES_YAZI[ayar.ses].split(' ')[0]; $('menuSes').textContent = SES_YAZI[ayar.ses];
  }
  function sesDegis(){ ayar.ses = (ayar.ses + 1) % 3; ayarKaydet(); sesBaslat(); sesAyarUygula(); ayarYenile(); if (dokuzSes && (!ayar.ses || !ayar.anlat)) dokuzSes.pause(); if (!ayar.ses && window.speechSynthesis) speechSynthesis.cancel(); }
  $('aSes').onclick = sesDegis; $('hudSes').onclick = sesDegis; $('menuSes').onclick = sesDegis;
  $('aMuzik').onclick = function(){ ayar.muzik = !ayar.muzik; ayarKaydet(); sesAyarUygula(); ayarYenile(); };
  $('aAnlat').onclick = function(){ ayar.anlat = !ayar.anlat; ayarKaydet(); ayarYenile(); if (dokuzSes && (!ayar.ses || !ayar.anlat)) dokuzSes.pause(); if (!ayar.anlat && window.speechSynthesis) speechSynthesis.cancel(); };
  $('aSakin').onclick = function(){ ayar.sakin = !ayar.sakin; ayarKaydet(); ayarYenile(); };

  /* --- Düğmeler --- */
  $('oyna').onclick = function(){ bolumBaslat(secBolum); };
  $('garajAc').onclick = function(){ sesBaslat(); ekranAc('garaj'); };
  $('garajKapat').onclick = function(){ ekranAc('menu'); };
  $('ayarAc').onclick = function(){ sesBaslat(); ekranAc('ayarlar'); };
  $('ayarKapat').onclick = function(){ ekranAc('menu'); };
  $('menuCik').onclick = $('durduCik').onclick = $('sonucCik').onclick = function(){ location.href = '../'; };
  $('hudDur').onclick = function(){ if (ekranAdi==='oyun'){ girdi.gaz = girdi.fren = girdi.gosteri = false; ekranAc('durdu'); muzikDurdur(); motorDurdur(); } };
  $('devam').onclick = function(){ ekranAc('oyun'); muzik.aktif = true; muzik.zaman = AC ? AC.currentTime+0.1 : 0; motorBaslat(); };
  $('bastan').onclick = function(){ bolumBaslat(bolum.no); };
  $('anaMenu').onclick = function(){ bolum = null; sayac = null; muzikDurdur(); motorDurdur(); ekranAc('menu'); };
  $('sonraki').onclick = function(){ bolumBaslat(secBolum); };
  $('sonucGaraj').onclick = function(){ bolum = null; ekranAc('garaj'); };
  $('sonucMenu').onclick = function(){ bolum = null; ekranAc('menu'); };
  $('korna').addEventListener('pointerdown', function(e){ e.preventDefault(); efekt.korna(); });

  function ped(id, ad){
    var el = $(id), aktif = {};
    function guncelle(){ girdi[ad] = Object.keys(aktif).length > 0; el.classList.toggle('basili', girdi[ad]); }
    el.addEventListener('pointerdown', function(e){ e.preventDefault(); sesBaslat(); aktif[e.pointerId]=1; try{ el.setPointerCapture(e.pointerId); }catch(x){} guncelle(); });
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){ el.addEventListener(t, function(e){ delete aktif[e.pointerId]; guncelle(); }); });
  }
  ped('gaz','gaz'); ped('fren','fren'); ped('gosteri','gosteri');
  var TUS = {ArrowRight:'gaz', KeyD:'gaz', ArrowLeft:'fren', KeyA:'fren', ArrowUp:'gosteri', KeyW:'gosteri'};
  window.addEventListener('keydown', function(e){ if (TUS[e.code]){ girdi[TUS[e.code]] = true; sesBaslat(); e.preventDefault(); } if (e.code==='Space' && ekranAdi==='oyun') efekt.korna(); });
  window.addEventListener('keyup', function(e){ if (TUS[e.code]){ girdi[TUS[e.code]] = false; } });
  document.addEventListener('visibilitychange', function(){ if (document.hidden && ekranAdi==='oyun') $('hudDur').onclick(); });
  document.addEventListener('gesturestart', function(e){ e.preventDefault(); });
  ['touchstart','touchmove'].forEach(function(t){ document.addEventListener(t, function(e){
    if (e.target && e.target.closest && ((e.target.closest('.ekran') && !e.target.closest('.ped')) || e.target.closest('#tgate,input,textarea,select'))) return; // menülerde kaydırma serbest; şifre/kod kutusuna dokunulabilsin (24.12)
    if (e.cancelable) e.preventDefault(); }, {passive:false}); });
  window.addEventListener('pagehide', function(){ kasayaKoy(); kaydet(); });

  window.__DT = {durum:function(){ return {ekran:ekranAdi, s:s, sayac:sayac, kayit:kayit, ayar:ayar, bolum:bolum}; }, sahne:S3, girdi:girdi};
  ayarYenile(); ekranAc('menu');
  $('yukl').style.display = 'none';
  requestAnimationFrame(dongu);
  if (window.DY && DY.molaGoster) DY.molaGoster();
})();
