/* Kaşı Kaşı: konuşmalar ve sesler.
   Aile kendi sesiyle kaydedince: dosyayı ses/<kisi>_<anahtar>.mp3 diye koy, adını SES_VAR'a yaz. Dosyası olmayan söz yalnız yazıyla görünür.
   Her anahtarın İLK sözü, kayda okunan metinle birebir aynıdır; kayıt varsa hep o söz çıkar.
   kisi: baba, anne, cocuk. anahtar: evet hayir yukari asagi saga sola oh gidik kacti sira */
'use strict';
var SES_VAR=[];
/* {k} = kaşıyan kişi */
var SOZ={
 baba:{evet:['Ah evet, tam orası!','Hah, işte orası!','Dur, elini çekme!'],hayir:['Yok, orası değil!','Orası gayet iyi, kaşınmıyor!','Yanlış durak, {k}!'],yukari:['Biraz yukarı... biraz daha...'],asagi:['Biraz aşağı... biraz daha...'],saga:['Azıcık sağa!'],sola:['Azıcık sola!'],oh:['Ohhh be, dünya varmış!'],gidik:['Hahaha, gıdıklama!'],kacti:['Kaşıntı kaçtı, yakala onu!'],sira:['Şimdi sıra bende, dön bakayım!'],
  yakin:['Yaklaştın, yaklaştın!','Isınıyorsun!'],kafa:['O benim kafam! Orada saç bile yok!'],kol:['Kolum değil, sırtım!'],bacak:['Oraya kadar indin mi?'],bosluk:['Havayı kaşıyorsun!'],isim:'Baba'},
 anne:{evet:['Ah evet, tam orası!','Ayy evet, orası!','Dur, sakın bırakma!'],hayir:['Yok yok, orası değil!','Cık, orası değil!','Orada bir şey yok, {k}!'],yukari:['Biraz yukarı... biraz daha...'],asagi:['Biraz aşağı... biraz daha...'],saga:['Azıcık sağa!'],sola:['Azıcık sola!'],oh:['Ohhh, çok iyi geldi!'],gidik:['Hihihi, gıdıklanıyorum!'],kacti:['Dur dur, kaçtı! Kaşıntı kaçtı!'],sira:['Sıra bende, dön bakayım sırtını!'],
  yakin:['Yaklaştın, az kaldı!','Isınıyorsun!'],kafa:['Saçımı bozma!'],kol:['O kolum, sırtım değil!'],bacak:['Çok aşağı indin!'],bosluk:['Orada ben yokum ki!'],isim:'Anne'},
 cocuk:{evet:['Ah evet, tam orası!','Evet evet, orası!','Dur, gitme, orası!'],hayir:['Hayır, orası değil!','Cık, orası değil!','Orası kaşınmıyor ki, {k}!'],yukari:['Yukarı, biraz daha yukarı!'],asagi:['Aşağı, biraz daha aşağı!'],saga:['Biraz sağa!'],sola:['Biraz sola!'],oh:['Ohhh, çok güzel!'],gidik:['Hahaha, gıdıklanıyorum!'],kacti:['Kaşıntı kaçtı, yakala!'],sira:['Sıra bende, dön bakalım!'],
  yakin:['Yaklaştın!','Isınıyorsun!'],kafa:['O kafam!'],kol:['O kolum!'],bacak:['O bacağım!'],bosluk:['Havayı kaşıyorsun!'],isim:'Tofita-san'}
};
var SES=(function(){
 var A=null,ana,hisG,hisF,acik=1,dosya={},cal=null;try{acik=localStorage.getItem('kasi_ses')==='0'?0:1;}catch(e){}
 function ac(){if(A){if(A.state==='suspended')A.resume();return;}var C=window.AudioContext||window.webkitAudioContext;if(!C)return;A=new C();ana=A.createGain();ana.gain.value=acik?.7:0;ana.connect(A.destination);
  var n=A.sampleRate*2,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0),i,z=0;for(i=0;i<n;i++){z=z*.4+(Math.random()*2-1)*.6;d[i]=z*(.55+.45*Math.sin(i/A.sampleRate*TAU*34));}
  var s=A.createBufferSource();s.buffer=b;s.loop=true;hisF=A.createBiquadFilter();hisF.type='bandpass';hisF.frequency.value=2200;hisF.Q.value=.8;hisG=A.createGain();hisG.gain.value=0;s.connect(hisF);hisF.connect(hisG);hisG.connect(ana);s.start();}
 function hisir(v,f){if(!A)return;hisG.gain.setTargetAtTime(Math.min(.34,v*.34),A.currentTime,.03);hisF.frequency.setTargetAtTime(f,A.currentTime,.05);}
 function nota(f,f2,t,s,v,tip){if(!A)return;var o=A.createOscillator(),g=A.createGain(),n=A.currentTime+t;o.type=tip||'triangle';o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+s);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.03);g.gain.exponentialRampToValueAtTime(.0001,n+s);o.connect(g);g.connect(ana);o.start(n);o.stop(n+s+.05);}
 return{ac:ac,hisir:hisir,acik:function(){return acik;},degis:function(){acik=acik?0:1;try{localStorage.setItem('kasi_ses',acik?'1':'0');}catch(e){}if(ana)ana.gain.value=acik?.7:0;if(!acik&&cal)cal.pause();return acik;},
  buldu:function(){[392,494,587,784].forEach(function(f,i){nota(f,f,i*.09,.4,.16);});},degil:function(){nota(190,130,0,.2,.13);},yakin:function(){nota(330,440,0,.16,.09,'sine');},tik:function(){nota(523,659,0,.22,.13);},kac:function(){nota(500,1150,0,.28,.09,'sine');nota(900,620,.24,.2,.07,'sine');},yakala:function(){[523,659,784,1047].forEach(function(f,i){nota(f,f,i*.11,.55,.15);});nota(1200,400,.5,.5,.07,'sine');},
  /* kayıt varsa çalar, true döner */
  soyle:function(kim,k){var ad=kim+'_'+k;if(!acik||SES_VAR.indexOf(ad)<0)return false;var a=dosya[ad]||(dosya[ad]=new Audio('ses/'+ad+'.mp3?v=1'));if(cal&&cal!==a)cal.pause();cal=a;try{a.currentTime=0;}catch(e){}var p=a.play();if(p&&p.catch)p.catch(function(){});return true;},
  konusuyor:function(){return !!(cal&&!cal.paused&&!cal.ended);},
  var_:function(kim,k){return SES_VAR.indexOf(kim+'_'+k)>=0;}};
})();
