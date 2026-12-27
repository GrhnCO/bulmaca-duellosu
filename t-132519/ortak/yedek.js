/* 5.0 öncesi kopya: 5.0'ın açılan ilk sayfasında, hiçbir kayıt değişmeden önce, bu cihazdaki BÜTÜN oyun kayıtları bir kez kopyalanır.
   Her sayfada ilk betik olarak, bekleterek yüklenir. Okuma hemen yapılır; yazma IndexedDB'ye gider, localStorage'da yer tutmaz.
   Kopya bir kez alınır, üstüne yazılmaz. Alınamazsa oyun etkilenmez, sonraki açılışta yeniden denenir. Hiçbir yere gönderilmez.
   Geri dönüş: gelişim raporu > "Güncelleme öncesi kopya". Dönmeden önce o anki hâl de 'geri_oncesi' adıyla saklanır. */
(function(){
'use strict';
var AD='bd_yedek',DEPO='k',NO='5.0',IZ='bdc_yedek5';
function topla(){var o={},L=localStorage,i,k;for(i=0;i<L.length;i++){k=L.key(i);if(k&&k.indexOf('bdtest_')!==0&&k!==IZ)o[k]=L.getItem(k);}return o;}
function ac(){return new Promise(function(ta,ha){var r=indexedDB.open(AD,1);r.onupgradeneeded=function(){r.result.createObjectStore(DEPO);};r.onsuccess=function(){ta(r.result);};r.onerror=function(){ha(r.error);};r.onblocked=function(){ha(new Error('blocked'));};});}
function yaz(ad,v,ustune){return ac().then(function(d){return new Promise(function(ta,ha){var t=d.transaction(DEPO,'readwrite'),s=t.objectStore(DEPO),q=s.get(ad);q.onsuccess=function(){if(ustune||!q.result)s.put(v,ad);};
 t.oncomplete=function(){d.close();ta();};t.onerror=t.onabort=function(){d.close();ha(t.error);};});});}
function oku(ad){return ac().then(function(d){return new Promise(function(ta,ha){var q=d.transaction(DEPO).objectStore(DEPO).get(ad||NO);q.onsuccess=function(){d.close();ta(q.result||null);};q.onerror=function(){d.close();ha(q.error);};});});}
/* kopyadaki kayıtları yerine koyar. Kopyadan sonra çıkan yeni kayıtlar silinmez; cihaz ayarları (bdc_) duruyorsa dokunulmaz. */
function don(){return oku().then(function(y){if(!y)throw new Error('kopya yok');var L=localStorage,simdi=topla();
 return yaz('geri_oncesi',{t:Date.now(),k:simdi},true).then(function(){var n=0;
  try{Object.keys(y.k).forEach(function(k){if(k.indexOf('bdc_')===0&&L.getItem(k)!==null)return;L.setItem(k,y.k[k]);n++;});}
  catch(e){Object.keys(y.k).forEach(function(k){if(simdi[k]==null)L.removeItem(k);});Object.keys(simdi).forEach(function(k){try{L.setItem(k,simdi[k]);}catch(e2){}});throw e;}
  return n;});});}
window.YEDEK={oku:oku,don:don};
try{if(!localStorage.getItem(IZ)){var k=topla(),n=Object.keys(k).length;
 if(n)yaz(NO,{t:Date.now(),k:k},false).then(function(){try{localStorage.setItem(IZ,'1');}catch(e){}}).catch(function(){});
 else localStorage.setItem(IZ,'bos');}}catch(e){}
})();
