/* Canavar Kamyon 3B, 3B deneme. Sürüş ve bölümler mantik3.js'te (eski oyunun mantığı mantik.js'te aynen durur), görüntü sahne.js'te.
   Derleme: npm i three@0.187 esbuild
   npx esbuild kaynak/oyun.js --bundle --minify --format=iife --target=safari15 --outfile=oyun.js
   Işık kuralı: yanıp sönme, flaş, patlama parlaması, kamera sarsıntısı yok. */
import CK from './mantik3.js';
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
  var ARACLAR = CK.ARACLAR, SON = CK.BOLUM_SAYISI;
  function oku(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }
  var kayit = CK.birlestir(oku(ANAHTAR), oku(YEDEK));
  /* İlk üç araç açık, öbürleri altınla alınır */
  CK.HAZIR.forEach(function(id){ if (kayit.sahip.indexOf(id) < 0) kayit.sahip.push(id); });
  if (ARACLAR.indexOf(kayit.secili) < 0) kayit.secili = 'turuncu';
  /* parçalardan önceki kayıtta araba varsa dört parçası hediye: ezebilen araba ezemez olmasın */
  var hediye = CK.eskiyeHediye((oku(ANAHTAR) || oku(YEDEK)) ? kayit : (kayit.parca = {}, kayit));
  function kaydet(){ try { var j = JSON.stringify(kayit); localStorage.setItem(ANAHTAR, j); localStorage.setItem(YEDEK, j); } catch(e){} }
  kaydet();
  /* modifiye: eski takılı parçalar yeni yuvalara geçer, açık parçalar hazırlanır */
  CK.modHazirla(kayit); kaydet();
  /* 25.12: bölüm sayısı 10'dan 20'ye çıktı; eskiden 10'a ulaşmış oyuncuya 11 de açılır */
  if (!(kayit.surum >= 2)){ if (kayit.enBolum >= 10) kayit.enBolum = Math.max(11, kayit.enBolum); kayit.surum = 2; kaydet(); }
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
  /* Korna sesi yalnız buradan değişir. dosya: ses kaydının yolu (varsa o çalar); notalar: [frekans, gecikme, süre, tür, ses] */
  var KORNA = {dosya:null, notalar:[[330, 0, 0.5, 'square', 0.12], [415, 0, 0.5, 'square', 0.1]]};
  var efekt = {
    ezme: function(){ if(!AC) return; var t=AC.currentTime; gurultu(t, 0.35, 0.5, 700); nota(110, t, 0.25, 'triangle', 0.35); },
    altin: function(){ if(!AC) return; var t=AC.currentTime; nota(988, t, 0.12, 'sine', 0.18); nota(1319, t+0.07, 0.18, 'sine', 0.15); },
    inis: function(){ if(!AC) return; var t=AC.currentTime; gurultu(t, 0.25, 0.35, 400); },
    takla: function(){ if(!AC) return; var t=AC.currentTime; [523,659,784,1047].forEach(function(f,i){ nota(f, t+i*0.09, 0.22, 'triangle', 0.2); }); },
    /* tank topu: tok ve kısık, ani patlama sesi değil; alkış: yumuşak hışırtı */
    top: function(){ if(!AC) return; var t=AC.currentTime; gurultu(t, 0.4, 0.4, 320); nota(82, t, 0.3, 'triangle', 0.4); },
    alkis: function(){ if(!AC) return; var t=AC.currentTime; for (var i=0;i<14;i++) gurultu(t+0.15+i*0.085+Math.random()*0.04, 0.09, 0.1+0.06*Math.sin(i/13*Math.PI), 2600); },
    korna: function(){ if(!AC) return;
      if (KORNA.dosya){ var a = new Audio(KORNA.dosya); a.volume = Math.min(1, SES_SEV[ayar.ses]*2); var p = a.play(); if (p && p.catch) p.catch(function(){}); return; }
      var t=AC.currentTime; KORNA.notalar.forEach(function(n){ nota(n[0], t+n[1], n[2], n[3], n[4]); }); },
    nitro: function(){ if(!AC) return; var t=AC.currentTime; gurultu(t, 0.9, 0.22, 900); nota(150, t, 0.7, 'triangle', 0.16); },
    firil: function(){ if(!AC) return; var t=AC.currentTime; [659,784,988].forEach(function(f,i){ nota(f, t+i*0.07, 0.18, 'sine', 0.16); }); },
    satin: function(){ if(!AC) return; var t=AC.currentTime; [392,523,659,784,1047].forEach(function(f,i){ nota(f, t+i*0.1, 0.3, 'triangle', 0.2); }); },
    bitis: function(){ if(!AC) return; var t=AC.currentTime; [523,523,659,784,659,784,1047].forEach(function(f,i){ nota(f, t+i*0.13, 0.25, 'triangle', 0.2); }); }
  };
  var motorO = null, motorG = null;
  function motorBaslat(){ if (!AC || motorO) return; motorO = AC.createOscillator(); motorG = AC.createGain(); var f = AC.createBiquadFilter();
    f.type='lowpass'; f.frequency.value = 300; motorO.type='sawtooth'; motorO.frequency.value = 45; motorO.connect(f); f.connect(motorG); motorG.connect(efektKazanc);
    motorG.gain.value = 0.0001; motorO.start(); }
  function motorDurdur(){ if (motorO){ try{ motorO.stop(); }catch(e){} motorO = null; motorG = null; } }
  function motorGuncelle(hiz, gaz){ if (!motorO) return; var t = AC.currentTime;
    motorO.frequency.setTargetAtTime(40 + Math.min(700, Math.abs(hiz))*0.09 + (gaz?12:0), t, 0.1); motorG.gain.setTargetAtTime(gaz ? 0.07 : 0.035, t, 0.15); }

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

  /* Anlatıcı (Dokuz). Sözler ve sıra numaraları 2B oyunla aynı; ses dosyası ../ses/oyun/kamyon_<tür>_<sıra>.mp3.
     Bir söz, o türün öbür sözleri bitmeden tekrar gelmez; iki söz arasında en az 8 saniye vardır. Sesi olmayan söz yalnız yazıyla çıkar. */
  var CUMLE = {
    basla: ['Motorlar hazır mı? Hadi gidelim!', 'Gösteri başlıyor!', 'Kemerler takıldı, yola çıkıyoruz!', 'Seyirciler seni bekliyor!', 'Bugün çok güzel bir gün, haydi sür!', 'Kemer tamam, kask tamam, kuyruk da tamam! Hadi!', 'Teker teker değil, dev teker dev teker!', 'Bugün çamur bizden korksun!', 'Üç, iki, bir... Gaz!', 'Hurda arabalar titriyor, sen geliyorsun!', 'Hav hav! Yani hadi gidelim!', 'Motor gürlüyor, ben de kuyruk sallıyorum!', 'Bu yolda bizi kimse durduramaz!', 'Seyirciler patlamış mısırlarını hazırladı!', 'Kamyon parlıyor, sürücü hazır, gösteri başlasın!', 'Bak bakalım bu bölümde neler var!', 'Gözlerini yoldan ayırma, ben de ayırmayacağım!'],
    ezme: ['Ezdin!', 'Çatır çatır!', 'Hurda araba dümdüz oldu!', 'Bir tane daha!', 'Krak! Harika!', 'Ezme ustası!', 'Pat! Araba gözleme oldu!', 'Bu arabadan artık tost olur!', 'Kırt kırt kırt!', 'Hurda araba: ah! Kamyon: hah!', 'Dümdüz, tıpkı kâğıt gibi!', 'Bir daha, bir daha!', 'Ezdik geçtik!', 'Ooo, bu sesi çok sevdim!', 'Hurdacı amca çok sevinecek!', 'Araba dedi ki: Bana da mı?', 'Tekerin altında ne vardı öyle?', 'Ezme şampiyonu geliyor!', 'Çıtır çıtır, kurabiye gibi!', 'Bir hurda daha tarihe karıştı!'],
    takla: ['Takla! Muhteşem!', 'Vay, bir tur döndün!', 'Seyirciler alkışlıyor!', 'Bu taklaya bayıldım!', 'Uçan kamyon!', 'Dünya bir döndü, sen bir döndün!', 'Havada pervane gibisin!', 'Benim bile başım döndü!', 'Takla ustası sahnede!', 'Kuyruğumu kovalar gibi döndün!', 'Ters, düz, yine düz! Bravo!', 'Kamyon uçtu, kamyon döndü, kamyon kondu!', 'O ne öyle, kuş mu, uçak mı? Kamyon!', 'Seyirciler ayağa kalktı!', 'Bu takla ders kitabına girer!', 'Yuvarlak yuvarlak, harika!', 'Ooo, tam tur!'],
    ciftTakla: ['İki takla! İnanılmaz!', 'Çift takla! Şampiyon!', 'Bu bir rekor olabilir!', 'İki tur! Başım fırıl fırıl!', 'Çift takla, çifte alkış!', 'Bunu gören bir daha görmek ister!', 'Kamyon değil, sanki topaç!', 'İki kere döndün, iki kere alkışlıyorum!', 'Hav hav hav! Bu inanılmazdı!'],
    zipla: ['Uçtun!', 'Ne güzel zıpladın!', 'Havada süzülüyorsun!', 'Yüksek zıplama!', 'Bulutlara az kaldı!', 'Hop! Havadayız!', 'Kanatların mı var senin?', 'Uçuş başarılı!', 'Yükseklik çok güzel, iniş de güzel olsun!', 'Zıp zıp, kurbağa gibi!', 'Rampa seni sevdi!', 'Bir kuş el salladı sana!', 'Havada biraz bekle, manzaraya bak!', 'Oha, ne kadar yüksek!'],
    devrildi: ['Ups! Sorun yok, kalkıyoruz.', 'Hop! Kamyon hemen doğruldu.', 'Bir daha deneriz!', 'Hop! Kamyon biraz uyudu, şimdi uyandı.', 'Ters döndük ama dert değil!', 'Kamyon yere bir öpücük verdi!', 'Toz toprak, sorun yok, devam!', 'Kalk bakalım dev teker, kalk!', 'Her şampiyon bazen düşer, sonra kalkar!', 'Bu da bir hareket sayılır!', 'Hiç önemli değil, yola devam!'],
    temiz: ['Tertemiz iniş!', 'Mükemmel iniş!', 'Tüy gibi indin!', 'Pamuk gibi iniş!', 'Tam on puan!', 'İniş kusursuz, hav!', 'Sanki yere konan kelebek!', 'Dört teker birden, harika!'],
    bitis: ['Bitiş çizgisi! Süpersin!', 'Bölüm tamam! Çok iyi sürdün!', 'Gösteri bitti, herkes alkışlıyor!', 'Bitiş! Kuyruğum durmadan sallanıyor!', 'Yaptın! Herkes alkışlıyor!', 'Bölüm cepte!', 'Bitiş çizgisi seni bekliyordu!', 'Bu gösteri çok eğlenceliydi!', 'Kupalar, alkışlar, konfeti gibi bir gün!', 'Bir bölüm daha mı? Bence evet!', 'Sürüş harikaydı, kamyon da çok mutlu!'],
    satin: ['Yeni kamyon garajda!', 'Bu kamyon artık senin!', 'Harika seçim!', 'Garaja yeni bir dev geldi!', 'Bunu sürmek için sabırsızlanıyorum!', 'Yeni teker, yeni macera!', 'Ooo, çok havalı!', 'Bu araçla çok eğleneceğiz!', 'Anahtar senin, yol senin!'],
    garaj: ['Garaja hoş geldin!', 'Bugün hangisini süreceğiz?', 'Hepsi parlıyor, seçmesi zor!', 'Bir kamyon seç, yola çıkalım!', 'Garaj kokusu, motor kokusu!', 'Altınlarını say, belki yeni biri gelir!', 'Tank mı, kamyon mu, araba mı?', 'Bu garaj gittikçe kalabalıklaşıyor!']
  };
  var torba = {}, sonSoz = {}, sonKonusma = -99999, sessiz = {}, dokuzSes = null;
  function sozSec(tur){
    var l = CUMLE[tur], t = torba[tur];
    if (!t || !t.length){ t = torba[tur] = l.map(function(c, i){ return i; }); for (var i=t.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)), x = t[i]; t[i] = t[j]; t[j] = x; }
      if (t.length > 1 && t[t.length-1] === sonSoz[tur]) t.unshift(t.pop()); }
    return (sonSoz[tur] = t.pop());
  }
  /* zorla: bölüm başı, bitiş ve yeni araç; bunlar az olduğu için beklemez */
  function anlat(tur, zorla){
    var simdi = performance.now(); if (!CUMLE[tur] || simdi - sonKonusma < (zorla ? 1500 : 8000)) return false;
    sonKonusma = simdi; var i = sozSec(tur); mesajGoster(CUMLE[tur][i]);
    if (ayar.anlat && ayar.ses) dokuzCal('../ses/oyun/kamyon_' + tur + '_' + (i + 1) + '.mp3');
    return true;
  }
  function dokuzCal(dosya){
    if (sessiz[dosya]) return;
    try { if (dokuzSes) dokuzSes.pause(); var a = new Audio(dosya); dokuzSes = a; a.volume = Math.min(1, SES_SEV[ayar.ses]*2.2);
      a.onerror = function(){ sessiz[dosya] = 1; }; var p = a.play(); if (p && p.catch) p.catch(function(){}); } catch(e){}
  }
  var mesajZaman = 0;
  function mesajGoster(t){ var m = $('mesaj'); m.textContent = t; m.style.opacity = 1; mesajZaman = performance.now(); }

  /* --- Oyun durumu --- */
  var ekranAdi = 'menu', bolum = null, s = null, kam = null, girdi = {gaz:false, fren:false, gosteri:false, nitro:false, firil:false, ates:false};
  var sayac = null, bitti = 0, secBolum = Math.min(SON, kayit.enBolum);
  function kamyonBul(id){ return CK.KAMYONLAR.filter(function(k){ return k.id===id; })[0] || CK.KAMYONLAR[0]; }

  /* Parça ekranı ve ATEŞ düğmesi buradan eklenir; sayfa dosyası değişmez */
  document.head.insertAdjacentHTML('beforeend', '<style>#bossCan{position:fixed;top:max(66px,calc(env(safe-area-inset-top) + 58px));left:50%;transform:translateX(-50%);width:min(340px,52vw);z-index:9;opacity:0;transition:opacity .6s ease;pointer-events:none;background:rgba(255,255,255,.85);border-radius:14px;padding:6px 12px 9px;font-size:17px;font-weight:800;color:#2d4a6b;text-align:center;box-sizing:border-box}#bossCan>div{height:12px;border-radius:6px;background:#d9d2c2;overflow:hidden;margin-top:3px}#bossDolu{height:100%;width:100%;background:#c98a4b;transition:width .6s ease}#mesaj{top:max(136px,17%)}@media(max-height:480px){#mesaj{top:112px}}#ates{right:calc(var(--p)*0.85 + 12px);background:#b0704a}#parca{justify-content:flex-start}#parcaResim{position:static;width:min(380px,80vw);height:auto;border-radius:18px}#parcaYuva,#parcaListe{margin-top:12px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:min(900px,96vw)}#parcaYuva button,#parcaListe button{margin:0}#parcaYuva button{position:relative;display:flex;flex-direction:column;align-items:center;min-width:76px;padding:8px 8px;font-size:22px;line-height:1.15}#parcaYuva button span{font-size:15px}#parcaListe{min-height:112px;align-content:flex-start}#parcaListe .sec{position:relative;display:flex;align-items:center;gap:8px;background:#fff;color:#2d3f5c;border:3px solid #cfd8dc;box-shadow:none;font-size:17px;padding:10px 14px;min-height:50px}#parcaListe .takili{border-color:#4c9d50;background:#e6f2e2}#parcaListe .kapali{background:#e8e5dc;color:#75736c}#parcaListe em{width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #9aa}#parca i{position:absolute;top:-8px;right:-6px;background:#b0704a;color:#fff;font-style:normal;font-size:13px;font-weight:800;border-radius:9px;padding:1px 7px}#parcaDurum{margin:2px 0;text-align:center}@media(max-height:480px){#parcaResim{width:150px}#parcaYuva button{min-width:60px;padding:5px}}#sonucParca{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;font-size:19px;font-weight:800;color:#2d4a6b;margin:0 0 6px}#sonucParca:empty{display:none}.kart .guc{font-size:15px;font-weight:800;color:#3a7a44}.kart button.kucuk{font-size:16px;padding:8px 12px}</style>');
  document.body.insertAdjacentHTML('beforeend', '<div id="bossCan"><span id="bossAd"></span><div><div id="bossDolu"></div></div></div><div class="ped ust" id="ates">🎯<br>ATEŞ</div><div class="ekran" id="parca"><h2 id="parcaBaslik"></h2><canvas id="parcaResim" width="380" height="220"></canvas><div id="parcaYuva"></div><div id="parcaListe"></div><p id="parcaDurum"></p><div class="satir"><button class="yesil" id="parcaSur">Bunu sür</button><button class="turuncu" id="parcaKar">🎲 Karıştır</button><button class="mavi" id="parcaSade">🧽 Kendi hâli</button><button class="gri" id="parcaKapat">⬅ Garaj</button></div></div>');
  /* --- Modifiye ekranı: üstte araç, altında yuvalar, onun altında o yuvanın seçenekleri. Her şey parasız. --- */
  var parcaArac = null, yuvaSec = 'boya';
  function yuvalar(k){ return CK.YUVA.filter(function(y){ return CK.modUyar(k, y); }); }
  function parcaAc(id, yuva){ parcaArac = kamyonBul(id); var l = yuvalar(parcaArac).map(function(y){ return y.id; }); if (yuva) yuvaSec = yuva; if (l.indexOf(yuvaSec) < 0) yuvaSec = l[0]; ekranAc('parca'); }
  function modTak(id, yuva, sec){ var m = kayit.mod[id] = kayit.mod[id] || {}; if (sec) m[yuva] = sec; else delete m[yuva]; }
  function parcaYenile(){
    var k = parcaArac, d = CK.donat(k, kayit), takili = kayit.mod[k.id] || {}, y = CK.YUVA.filter(function(q){ return q.id === yuvaSec; })[0], acik = 0, top = 0;
    $('parcaBaslik').textContent = '🔧 ' + k.ad; S3.resim(d, $('parcaResim'));
    var sk = $('parcaYuva'); sk.innerHTML = '';
    yuvalar(k).forEach(function(q){
      var yeni = q.s.some(function(s){ return kayit.yeni[q.id + ':' + s[0]]; }), b = document.createElement('button'); b.className = q.id === yuvaSec ? 'mavi sec' : 'gri'; b.innerHTML = q.im + '<span>' + q.ad + '</span>' + (yeni ? '<i>yeni</i>' : ''); 
      b.onclick = function(){ yuvaSec = q.id; efekt.inis(); parcaYenile(); }; sk.appendChild(b);
    });
    var l = $('parcaListe'); l.innerHTML = '';
    if (y.id === 'boya') l.appendChild(ARENK.pano({kendi:k.renk, secili:takili.boya, sec:function(r){ modTak(k.id, 'boya', r); kaydet(); efekt.inis(); S3.resim(CK.donat(k, kayit), $('parcaResim')); }}));
    else [[null, 'Kendi hâli']].concat(y.s).forEach(function(o){
      var a = y.id + ':' + o[0], ac = !o[0] || CK.modAcik(kayit, a), tak = o[0] ? takili[y.id] === o[0] : !takili[y.id], b = document.createElement('button');
      b.className = 'sec' + (tak ? ' takili' : '') + (ac ? '' : ' kapali'); b.disabled = !ac;
      b.innerHTML = (ac ? '' : '🔒 ') + o[1] + (tak ? ' ✔' : '') + (kayit.yeni[a] ? '<i>yeni</i>' : '');
      b.onclick = function(){ modTak(k.id, y.id, o[0]); kaydet(); if (o[0]) efekt.satin(); else efekt.inis(); parcaYenile(); }; l.appendChild(b);
    });
    y.s.forEach(function(s){ delete kayit.yeni[y.id + ':' + s[0]]; }); kaydet();
    CK.YUVA.forEach(function(q){ q.s.forEach(function(s){ top++; if (CK.modAcik(kayit, q.id + ':' + s[0])) acik++; }); });
    var kuvvet = ['teker','yay','motor','on'], var_ = kuvvet.filter(function(q){ return takili[q]; }).length;
    $('parcaDurum').textContent = (k.tur !== 'araba' ? '' : var_ === 4 ? '💪 Bu araba hurdaları ezer! ' : '🔧 Teker, yay, motor ve ön parça tak, hurdaları ezsin! (' + var_ + '/4) ') + '🎁 ' + acik + '/' + top + (acik < top ? ' parça açık. Bölüm bitir, yenisi gelsin!' : ' parça. Hepsi senin!');
  }
  /* yalnız açık parçalardan rastgele bir süs takımı kurar; kuvvet parçaları takılıysa boş bırakılmaz */
  function parcaKaristir(){
    var k = parcaArac; yuvalar(k).forEach(function(y){ var l = y.s.filter(function(s){ return CK.modAcik(kayit, y.id + ':' + s[0]); }), kv = ['teker','yay','motor','on'].indexOf(y.id) >= 0;
      if (!l.length) return; if (!kv && Math.random() < 0.25) modTak(k.id, y.id, null); else modTak(k.id, y.id, l[Math.floor(Math.random()*l.length)][0]); });
    kaydet(); efekt.firil(); parcaYenile();
  }

  function ekranAc(ad){
    ['menu','bolumler','garaj','parca','ayarlar','durdu','sonuc'].forEach(function(e){ $(e).classList.toggle('acik', e===ad); });
    var oyunda = (ad === 'oyun');
    $('hud').style.display = (oyunda || ad==='durdu') ? 'flex' : 'none';
    ['gaz','fren','gosteri','nitro','firil'].forEach(function(e){ $(e).style.display = oyunda ? 'flex' : 'none'; });
    $('ates').style.display = oyunda && kam && kam.tur === 'tank' ? 'flex' : 'none';
    $('korna').style.display = oyunda ? 'block' : 'none'; if (!oyunda) $('bossCan').style.opacity = 0; else bossCiz();
    ekranAdi = ad;
    if (ad === 'menu') menuYenile();
    if (ad === 'garaj'){ garajYenile(); }
    if (ad === 'parca') parcaYenile();
    if (ad === 'bolumler') bolumYenile();
    if (ad === 'ayarlar') ayarYenile();
  }
  function menuYenile(){ $('menuPara').textContent = '🪙 ' + kayit.para; $('oyna').textContent = 'Bölüm ' + secBolum + ' ▶'; }
  function bolumAd(no){ return CK.TEMALAR[(no-1)%CK.TEMALAR.length].ad + (no > CK.TEMALAR.length ? ' 2' : ''); }
  function gorevSay(t){ return t === 'superz' ? sayac.superz : sayac[t]; }
  function bolumYenile(){
    var l = $('bolumListe'); l.innerHTML = '';
    for (var i=1;i<=SON;i++) (function(no){
      var acik = no <= kayit.enBolum, b = document.createElement('button'); b.className = 'bolumK' + (acik ? (no === secBolum ? ' yesil' : '') : ' gri'); b.disabled = !acik;
      b.innerHTML = '<b>' + no + '</b><span>' + bolumAd(no) + '</span><i>' + (CK.BOSSLAR[no] ? (kayit.kupa[no] ? '🏆' : '🤖 Dev') + ' ' : '') + (!acik ? '🔒' : (kayit.tam[no] ? '⭐' : '✨') + (kayit.gorev[no] ? '🎯' : '')) + '</i>';
      b.onclick = function(){ secBolum = no; bolumBaslat(no); }; l.appendChild(b);
    })(i);
  }

  function bolumBaslat(no){
    sesBaslat(); secBolum = no;
    bolum = CK.bolumUret(no); kam = CK.donat(kamyonBul(kayit.secili), kayit); s = CK.kamyonYeni(kam);
    s.y = CK.zemin(bolum, s.x) + kam.teker;
    sayac = {engel:0, boss:0, superz:0, gorev:0, atla:0, surat:0, vurus:0, hedef:0, carp:0, ezme:0, takla:0, zipla:0, altin:0, temiz:0, firil:0, tam:0}; yatan = 0; bitti = 0;
    S3.bolumKur(bolum, kam, s);
    $('hudBolum').textContent = (W < 520 ? 'B' : 'Bölüm ') + no + (W < 520 ? '' : ' · ' + bolumAd(no));
    hudPara(); nitroYuz = -1; bossCiz();
    ekranAc('oyun');
    muzikBaslat(bolum.muzik); motorBaslat();
    setTimeout(function(){ anlat('basla', true); }, 400);
    /* bölümün görevi ve ilk kez gelen yenilik */
    var gz = CK.gorev(no); setTimeout(function(){ if (ekranAdi === 'oyun' && bolum && bolum.no === no) mesajGoster('🎯 Görev: ' + gz.yazi); }, 5200);
    if (CK.YENI[no]) setTimeout(function(){ if (ekranAdi === 'oyun' && bolum && bolum.no === no) mesajGoster(CK.YENI[no]); }, 7600);
    /* ilk üç sürüşte kısa ipucu */
    var tur = kam.tur === 'tank' ? 'tank' : CK.ezebilir(kam) ? '' : 'araba', say = ayar.ipucu = ayar.ipucu || {};
    if (tur && (say[tur]||0) < 3){ say[tur] = (say[tur]||0) + 1; ayarKaydet(); setTimeout(function(){ if (ekranAdi === 'oyun') mesajGoster(tur === 'tank' ? '🎯 ATEŞ düğmesiyle hedefleri vur!' : '🦘 Köprüde ZIPLA, arabaların üstünden uç!'); }, 3000); }
  }
  function ezmeOdul(){ var o = CK.ODUL; return (kam.tur==='tank'?o.ezmeTank:o.ezme) + (kam.ezmeEk||0); }
  function kazanc(){ var o = CK.ODUL; return sayac.engel*o.engel + sayac.boss*o.boss + sayac.gorev*o.gorev + sayac.atla*o.atla + sayac.surat*o.surat + sayac.vurus*ezmeOdul() + sayac.hedef*o.hedef + sayac.carp*o.carp + sayac.ezme*ezmeOdul() + sayac.takla*o.takla + sayac.zipla*o.zipla + sayac.altin*o.altin + sayac.firil*o.firil + sayac.tam*o.tam; }
  var yatan = 0;
  function kasayaKoy(){ if (!sayac) return; var yeni = kazanc() - yatan; if (yeni > 0){ kayit.para += yeni; kayit.kazanilan += yeni; yatan += yeni; kaydet(); } }
  function hudPara(){ kasayaKoy(); $('hudPara').textContent = '🪙 ' + kayit.para; if (sayac) $('hudAltin').textContent = '✨ ' + sayac.altin + '/' + bolum.altinlar.length; }
  var nitroYuz = -1;
  function nitroCiz(){ var y = Math.round(s.nitro*50)*2; if (y !== nitroYuz){ nitroYuz = y; $('nitroDolu').style.height = y + '%'; } }

  function bossCiz(){ var B = bolum && bolum.boss, k = $('bossCan'), g = B && B.acik && B.can > 0; k.style.opacity = g ? 1 : 0; if (g){ $('bossAd').textContent = '🤖 ' + B.ad; $('bossDolu').style.width = Math.round(B.can/B.tamCan*100) + '%'; } }
  function olay(tur, v){
    if (!sayac) return;
    if (/^(boss|dugme|tampon|lastikGel|boing|yay)/.test(tur)){
      var B = bolum.boss;
      if (tur === 'bossGeldi'){ sonKonusma = performance.now(); mesajGoster('🤖 ' + B.ad + ' yolu kesti! ' + (kam.tur === 'tank' ? 'ATEŞ et!' : CK.ezebilir(kam) ? 'Hızlan, çarp!' : 'Sarı düğmelere bas!')); efekt.nitro(); }
      else if (tur === 'bossIpucu'){ sonKonusma = performance.now(); mesajGoster(kam.tur === 'tank' ? '🎯 ATEŞ düğmesine bas!' : v.geri ? '⬅️ GERİ git, oklu düğmeye bas!' : '➡️ GAZA bas, oklu düğmeye git!'); }
      else if (tur === 'dugme'){ efekt.firil(); mesajGoster('Top fırladı! 🟡'); }
      else if (tur === 'tampon'){ efekt.inis(); if (!CK.ezebilir(kam)) mesajGoster('Sek! Sarı düğmeye bas!'); }
      else if (tur === 'boing'){ efekt.inis(); if (performance.now() - sonKonusma > 2500) mesajGoster('Boing! Sorun yok, devam!'); }
      else if (tur === 'yay') efekt.firil();
      else if (tur === 'bossVur'){ efekt.ezme(); toz(B.x, CK.zemin(bolum, B.x)+90, 6); }
      else if (tur === 'bossBitti'){ sayac.boss = 1; kayit.kupa[bolum.no] = 1; efekt.takla(); efekt.alkis(); toz(B.x, CK.zemin(bolum, B.x)+40, 12); sonKonusma = performance.now(); mesajGoster('🏆 ' + B.ad + ' dağıldı! +' + CK.ODUL.boss); hudPara(); }
      bossCiz(); return;
    }
    if (tur === 'engel'){ sayac.engel++; efekt.altin(); if (performance.now() - sonKonusma > 2500) mesajGoster('Değmeden geçtin! +' + CK.ODUL.engel); hudPara(); gorevBak(); return; }
    if (tur === 'zipla'){ efekt.inis(); if (v.superz){ sayac.superz++; efekt.nitro(); mesajGoster('Süper zıplama!'); gorevBak(); } return; }
    if (tur === 'nitro'){ efekt.nitro(); return; }
    if (tur === 'ates'){ efekt.top(); toz(v.x, v.y - 10, 2); return; }
    if (tur === 'bos'){ toz(v.x, CK.zemin(bolum, v.x), 3); return; }
    if (tur === 'vurus' || tur === 'hedef' || tur === 'carp'){ sayac[tur]++; efekt.ezme(); toz(v.x, CK.zemin(bolum, v.x)+20, 6);
      if (tur !== 'carp'){ if ((sayac.vurus + sayac.hedef) % 3 === 0) efekt.alkis(); if (performance.now() - sonKonusma > 2500) mesajGoster(tur === 'vurus' ? 'Tam isabet!' : v.tur === 'varil' ? 'Variller devrildi!' : 'Hedefi vurdun!'); } }
    else if (tur === 'atla'){ sayac.atla++; efekt.altin(); if (performance.now() - sonKonusma > 2500) mesajGoster('Üstünden uçtun! 🦘'); }
    else if (tur === 'surat'){ sayac.surat++; efekt.firil(); if (performance.now() - sonKonusma > 2500) mesajGoster('Rüzgâr gibi geçtin! 💨'); }
    else if (tur === 'ezme'){ sayac.ezme++; efekt.ezme(); toz(v.araba.x+40, CK.zemin(bolum, v.araba.x+40)+20, 6);
      if (sayac.ezme % 4 === 1) anlat('ezme'); }
    else if (tur === 'altin'){ sayac.altin++; efekt.altin();
      if (sayac.altin === bolum.altinlar.length){ sayac.tam = 1; kayit.tam[bolum.no] = 1; efekt.takla(); mesajGoster('Bütün altınlar senin! ⭐ +' + CK.ODUL.tam); } }
    else if (tur === 'inis' || tur === 'devrildi'){
      efekt.inis(); toz(s.x, CK.zemin(bolum, s.x), tur==='inis'?5:8);
      if (v.firil > 0){ sayac.firil += v.firil; efekt.firil(); if (!v.takla) mesajGoster(v.firil > 1 ? v.firil + ' fırıl!' : 'Fırıl fırıl!'); }
      if (v.takla > 0){ sayac.takla += v.takla; efekt.takla(); if (!anlat(v.takla > 1 ? 'ciftTakla' : 'takla')) mesajGoster(v.takla > 1 ? v.takla + ' takla!' : 'Takla!'); if (v.firil > 0) mesajGoster('Takla + fırıl! Süper hareket!'); else if (v.on) mesajGoster('Ön takla! Harika!'); }
      else if (v.firil > 0){ if (v.hava > 0.55) sayac.zipla++; }
      else if (v.hava > 0.55){ sayac.zipla++; if (tur==='inis') anlat(v.temiz ? 'temiz' : 'zipla'); }
      if (tur === 'devrildi' && v.takla === 0) anlat('devrildi');
      if (tur === 'inis' && v.temiz && v.hava > 0.55) sayac.temiz++;
    }
    hudPara(); gorevBak();
  }
  function gorevBak(){ var g = CK.gorev(bolum.no); if (sayac.gorev || gorevSay(g.tur) < g.n) return; sayac.gorev = 1; kayit.gorev[bolum.no] = 1; efekt.takla(); mesajGoster('🎯 Görev tamam! +' + CK.ODUL.gorev); hudPara(); }
  function toz(x, y, n){ S3.toz(x, y, n, sakinMi()); }

  function bolumBitir(){
    var o = CK.ODUL, k = kazanc() + o.bitis;
    kasayaKoy(); kayit.para += o.bitis; kayit.kazanilan += o.bitis; kayit.ezilen += sayac.ezme + sayac.vurus; kayit.takla += sayac.takla; kayit.bolumBitti++; kayit.enBolum = Math.max(kayit.enBolum, Math.min(SON, bolum.no + 1));
    var yeniP = CK.modAc(kayit, bolum.boss ? 3 : 1); kaydet();
    function satir(ad, n, o){ return n ? '<tr><td>' + ad + ' × ' + n + '</td><td>🪙 ' + n*o + '</td></tr>' : ''; }
    $('sonucTablo').innerHTML =
      (CK.ezebilir(kam) ? '<tr><td>🚗 Ezilen araba × ' + sayac.ezme + '</td><td>🪙 ' + sayac.ezme*ezmeOdul() + '</td></tr>' : '') +
      satir('🦘 Üstünden uçulan araba', sayac.atla, o.atla) + satir('💨 Hızlı geçiş', sayac.surat, o.surat) + satir('🎯 Vurulan araba', sayac.vurus, ezmeOdul()) + satir('🎯 Vurulan hedef', sayac.hedef, o.hedef) + satir('🛢️ Devrilen hedef', sayac.carp, o.carp) +
      '<tr><td>🔄 Takla × ' + sayac.takla + '</td><td>🪙 ' + sayac.takla*o.takla + '</td></tr>' +
      '<tr><td>🌀 Fırıl × ' + sayac.firil + '</td><td>🪙 ' + sayac.firil*o.firil + '</td></tr>' +
      '<tr><td>🦘 Zıplama × ' + sayac.zipla + '</td><td>🪙 ' + sayac.zipla*o.zipla + '</td></tr>' +
      '<tr><td>✨ Altın ' + sayac.altin + '/' + bolum.altinlar.length + '</td><td>🪙 ' + sayac.altin*o.altin + '</td></tr>' +
      satir('🚧 Geçilen engel', sayac.engel, o.engel) + satir('🏆 Yenilen dev', sayac.boss, o.boss) + satir('🎯 Görev', sayac.gorev, o.gorev) +
      (sayac.tam ? '<tr><td>⭐ Bütün altınlar</td><td>🪙 ' + o.tam + '</td></tr>' : '') +
      '<tr><td>🏁 Bitiş ödülü</td><td>🪙 ' + o.bitis + '</td></tr>';
    $('sonucToplam').textContent = '+' + k + ' altın · Toplam 🪙 ' + kayit.para;
    parcaHaber(yeniP);
    $('sonraki').style.display = bolum.no < SON ? '' : 'none';
    sayac = null; muzikDurdur(); motorDurdur();
    ekranAc('sonuc'); efekt.bitis();
  }

  /* bölüm sonunda açılan parçalar ve "hemen tak" düğmesi */
  function parcaHaber(l){
    var e = $('sonucParca'); e.innerHTML = ''; if (!l.length) return;
    var a = l.map(CK.modBul), sp = document.createElement('span'); sp.textContent = '🎁 Yeni parça: ' + a.map(function(q){ return q.yuva.im + ' ' + q.ad; }).join(', '); e.appendChild(sp);
    var uy = a.filter(function(q){ return CK.modUyar(kam, q.yuva); })[0]; if (!uy) return;
    var b = document.createElement('button'), id = kam.id; b.className = 'turuncu'; b.textContent = '🔧 Tak'; b.onclick = function(){ bolum = null; parcaAc(id, uy.yuva.id); }; e.appendChild(b);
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
      if (ekranAdi==='oyun') { motorGuncelle(s.vx, girdi.gaz || s.nitroAcik); nitroCiz(); }
    }
    if (bolum && (ekranAdi === 'oyun' || kirli)){ S3.ciz(dt, s, sakinMi(), ekranAdi === 'oyun'); kirli = ekranAdi === 'oyun'; }
  }
  function adimAt(dt){
    var g = bitti ? {dur:true} : girdi;
    CK.adim(bolum, s, kam, g, dt, olay);
    if (!bitti && s.x >= bolum.bitis){ bitti = 0.001; efekt.bitis(); anlat('bitis', true); }
    if (bitti){ bitti += dt; if (bitti > 1.6) bolumBitir(); }
  }

  /* --- Garaj --- */
  /* araç resimleri tek tek çizilir ki garaj eski iPad'de de hemen açılsın */
  var resimSira = [], resimT = 0;
  function resimSonraki(){ resimT = 0; var r = resimSira.shift(); if (!r || ekranAdi !== 'garaj') { resimSira = []; return; } S3.resim(r[0], r[1]); if (resimSira.length) resimT = setTimeout(resimSonraki, 16); }
  function garajYenile(){
    resimSira = [];
    $('garajPara').textContent = '🪙 ' + kayit.para + ' · 🔧 Modifiye parasız!';
    var l = $('garajListe'); l.innerHTML = '';
    var eskiR = $('renkP'), sk = kamyonBul(kayit.secili), rp = ARENK.pano({ad:sk.ad, kendi:sk.renk, secili:(kayit.mod[sk.id]||{}).boya, resim:function(t){ S3.resim(CK.donat(sk, kayit), t); },
      sec:function(r){ modTak(sk.id, 'boya', r); kaydet(); efekt.inis(); var q = l.querySelector('.secili canvas'); if (q) S3.resim(CK.donat(sk, kayit), q); }});
    rp.id = 'renkP'; rp.className += ' rnkUst'; if (eskiR) eskiR.remove(); l.parentNode.insertBefore(rp, l);
    ARACLAR.map(kamyonBul).forEach(function(k){
      var secili = kayit.secili === k.id;
      var d = document.createElement('div'); d.className = 'kart' + (secili ? ' secili' : '');
      var kc = document.createElement('canvas'); kc.width = 380; kc.height = 220; d.appendChild(kc);
      var sahip = kayit.sahip.indexOf(k.id) >= 0, fiyat = CK.fiyat(k), dn = sahip ? CK.donat(k, kayit) : k; resimSira.push([dn, kc]);
      var ad = document.createElement('div'); ad.className = 'ad'; ad.textContent = (k.tur==='tank'?'🪖 ':k.tur==='araba'?'🏎️ ':'') + k.ad; d.appendChild(ad);
      var bilgi = document.createElement('div'); bilgi.className = 'bilgi';
      bilgi.textContent = ('Hız ' + '★'.repeat(Math.max(1, Math.round((dn.hiz-440)/50)+1)) + ' · Takla ' + '★'.repeat(Math.max(1, Math.round((k.donus-5.6)/0.6)+1)));
      d.appendChild(bilgi);
      var guc = document.createElement('div'); guc.className = 'guc'; guc.textContent = k.tur === 'tank' ? '🎯 Ateş eder, ezer' : CK.ezebilir(dn) ? '💪 Arabaları ezer' : '🦘 Arabaların üstünden uçar'; d.appendChild(guc);
      var bt = document.createElement('button');
      if (secili){ bt.textContent = '✔ Seçili'; bt.className = 'gri'; bt.disabled = true; }
      else if (!sahip){ var yeter = kayit.para >= fiyat;
        bt.textContent = '🪙 ' + fiyat + (yeter ? ' Al' : ''); bt.className = yeter ? 'turuncu' : 'gri'; bt.disabled = !yeter;
        bt.onclick = function(){ if (kayit.para < fiyat || kayit.sahip.indexOf(k.id) >= 0) return; kayit.para -= fiyat; kayit.sahip.push(k.id); kayit.secili = k.id; kaydet(); efekt.satin(); anlat('satin', true); garajYenile(); }; }
      else { bt.textContent = 'Bunu sür'; bt.className = 'yesil'; bt.onclick = function(){ kayit.secili = k.id; kaydet(); garajYenile(); }; }
      d.appendChild(bt);
      if (sahip){ var pb = document.createElement('button'); pb.className = 'kucuk'; pb.textContent = '🔧 Modifiye et'; pb.onclick = function(){ parcaAc(k.id); }; d.appendChild(pb); }
      l.appendChild(d);
    });
    if (!resimT) resimT = setTimeout(resimSonraki, 16);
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
  function sesDegis(){ ayar.ses = (ayar.ses + 1) % 3; ayarKaydet(); sesBaslat(); sesAyarUygula(); ayarYenile(); if (dokuzSes && (!ayar.ses || !ayar.anlat)) dokuzSes.pause(); }
  $('aSes').onclick = sesDegis; $('hudSes').onclick = sesDegis; $('menuSes').onclick = sesDegis;
  $('aMuzik').onclick = function(){ ayar.muzik = !ayar.muzik; ayarKaydet(); sesAyarUygula(); ayarYenile(); };
  $('aAnlat').onclick = function(){ ayar.anlat = !ayar.anlat; ayarKaydet(); ayarYenile(); if (dokuzSes && (!ayar.ses || !ayar.anlat)) dokuzSes.pause(); };
  $('aSakin').onclick = function(){ ayar.sakin = !ayar.sakin; ayarKaydet(); ayarYenile(); };

  /* --- Düğmeler --- */
  $('oyna').onclick = function(){ bolumBaslat(secBolum); };
  $('bolumAc').onclick = function(){ sesBaslat(); ekranAc('bolumler'); };
  $('bolumKapat').onclick = function(){ ekranAc('menu'); };
  $('garajAc').onclick = function(){ sesBaslat(); ekranAc('garaj'); anlat('garaj'); };
  $('garajKapat').onclick = function(){ ekranAc('menu'); };
  $('parcaKar').onclick = parcaKaristir;
  $('parcaSade').onclick = function(){ kayit.mod[parcaArac.id] = {}; kaydet(); efekt.inis(); parcaYenile(); };
  $('sonucToplam').insertAdjacentHTML('afterend', '<div id="sonucParca"></div>');
  $('parcaKapat').onclick = function(){ ekranAc('garaj'); };
  $('parcaSur').onclick = function(){ kayit.secili = parcaArac.id; kaydet(); bolumBaslat(secBolum); };
  $('ayarAc').onclick = function(){ sesBaslat(); ekranAc('ayarlar'); };
  $('ayarKapat').onclick = function(){ ekranAc('menu'); };
  $('menuCik').onclick = $('durduCik').onclick = $('sonucCik').onclick = function(){ location.href = '../'; };
  $('hudDur').onclick = function(){ if (ekranAdi==='oyun'){ for (var g in girdi) girdi[g] = false; ekranAc('durdu'); muzikDurdur(); motorDurdur(); } };
  $('devam').onclick = function(){ ekranAc('oyun'); muzik.aktif = true; muzik.zaman = AC ? AC.currentTime+0.1 : 0; motorBaslat(); };
  $('bastan').onclick = function(){ bolumBaslat(bolum.no); };
  $('anaMenu').onclick = function(){ bolum = null; sayac = null; muzikDurdur(); motorDurdur(); ekranAc('menu'); };
  $('sonraki').onclick = function(){ bolumBaslat(Math.min(SON, bolum.no + 1)); };
  $('tekrar').onclick = function(){ bolumBaslat(bolum.no); };
  $('sonucGaraj').onclick = function(){ bolum = null; ekranAc('garaj'); };
  $('sonucMenu').onclick = function(){ bolum = null; ekranAc('bolumler'); };
  $('korna').addEventListener('pointerdown', function(e){ e.preventDefault(); efekt.korna(); });

  function ped(id, ad){
    var el = $(id), aktif = {};
    function guncelle(){ girdi[ad] = Object.keys(aktif).length > 0; el.classList.toggle('basili', girdi[ad]); }
    el.addEventListener('pointerdown', function(e){ e.preventDefault(); sesBaslat(); aktif[e.pointerId]=1; try{ el.setPointerCapture(e.pointerId); }catch(x){} guncelle(); });
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){ el.addEventListener(t, function(e){ delete aktif[e.pointerId]; guncelle(); }); });
  }
  ped('gaz','gaz'); ped('fren','fren'); ped('gosteri','gosteri'); ped('nitro','nitro'); ped('firil','firil'); ped('ates','ates');
  var TUS = {ArrowRight:'gaz', KeyD:'gaz', ArrowLeft:'fren', KeyA:'fren', ArrowUp:'gosteri', KeyW:'gosteri', ShiftLeft:'nitro', ShiftRight:'nitro', KeyN:'nitro', ArrowDown:'firil', KeyS:'firil', KeyF:'ates', Enter:'ates'};
  window.addEventListener('keydown', function(e){ if (e.target && e.target.closest && e.target.closest('input,textarea,select')) return; /* kutuya yazarken sürüş tuşları karışmasın */
    if (e.code === 'Enter' && ekranAdi !== 'oyun') return;
    if (TUS[e.code]){ girdi[TUS[e.code]] = true; sesBaslat(); e.preventDefault(); } if (e.code==='Space' && ekranAdi==='oyun') efekt.korna(); });
  window.addEventListener('keyup', function(e){ if (TUS[e.code]){ girdi[TUS[e.code]] = false; } });
  document.addEventListener('visibilitychange', function(){ if (document.hidden && ekranAdi==='oyun') $('hudDur').onclick(); });
  document.addEventListener('gesturestart', function(e){ e.preventDefault(); });
  ['touchstart','touchmove'].forEach(function(t){ document.addEventListener(t, function(e){
    if (e.target && e.target.closest && ((e.target.closest('.ekran') && !e.target.closest('.ped')) || e.target.closest('#tgate,input,textarea,select'))) return; // menülerde kaydırma serbest; şifre/kod kutusuna dokunulabilsin (24.12)
    if (e.cancelable) e.preventDefault(); }, {passive:false}); });
  window.addEventListener('pagehide', function(){ kasayaKoy(); kaydet(); });

  window.__DT = {soz:sozSec, cumle:CUMLE, durum:function(){ return {ekran:ekranAdi, s:s, sayac:sayac, kayit:kayit, ayar:ayar, bolum:bolum}; }, sahne:S3, girdi:girdi, CK:CK, basla:bolumBaslat,
    kare:function(dt, ciz){ for (var i=0;i<3 && ekranAdi==='oyun';i++) adimAt(dt/3); if (bolum && ciz) S3.ciz(dt, s, sakinMi(), true); }};
  ayarYenile(); ekranAc('menu');
  $('yukl').style.display = 'none';
  requestAnimationFrame(dongu);
  if (window.DY && DY.molaGoster) DY.molaGoster();
})();
