/* Babanın otobüsünün kornası: "Babadan kutu"dan çıkan korna (kutu/kutu.js) araçlı oyunlarda da çalar. Oradaki ses değişirse burası da değişsin.
   Kullanım: KORNA_CAL(sesBaglami, baglanacakYer, guc). Üst üste basınca önceki ses yumuşakça kesilir, baştan çalar. */
(function(){
'use strict';
var son=null;
/* 28.12.2026 saat 10.00'a (Türkiye) kadar kamyonun eski kornası */
function eski(A,yer){var t=A.currentTime;[[330,.12],[415,.1]].forEach(function(n){var o=A.createOscillator(),g=A.createGain();o.type='square';o.frequency.value=n[0];o.connect(g);g.connect(yer||A.destination);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(n[1],t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.start(t);o.stop(t+.55);});}
window.KORNA_CAL=function(A,yer,guc){
 if(Date.now()<1798441200000){eski(A,yer);return;}
 var t=A.currentTime+.01,g=guc||.1,an=A.createGain(),s=A.createBiquadFilter();
 if(son)try{son.gain.cancelScheduledValues(t);son.gain.setValueAtTime(son.gain.value,t);son.gain.linearRampToValueAtTime(0,t+.03);}catch(e){}
 son=an;s.type='lowpass';s.frequency.value=1500;s.connect(an);an.connect(yer||A.destination);
 [[0,.18],[.26,.55]].forEach(function(v){[233,294].forEach(function(f){var o=A.createOscillator(),k=A.createGain(),b=t+v[0],u=v[1];o.type='sawtooth';o.frequency.value=f;
  k.gain.setValueAtTime(0,b);k.gain.linearRampToValueAtTime(g,b+.03);k.gain.setValueAtTime(g,b+u-.08);k.gain.linearRampToValueAtTime(0,b+u);o.connect(k);k.connect(s);o.start(b);o.stop(b+u+.02);});});};
})();
