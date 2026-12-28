/* Süre dolup oyun bittikten sonra açılan kısa iş: telsiz çalar, sahne oynar, iş kâğıtta yapılır, sonucu burada görülür.
   Açan yer: ortak/vakit.js (yalnız ebeveynin süre hatırlatıcısını açtığı cihazda). Bu sayfa oyun süresinden saymaz.
   Kayıt: bdc_gorev = {n:biten iş sayısı, g:son bitirdiği gün, k:[{sn:süre, y:yanlış yükleme}]} (yalnız bu cihazda).
   Kâğıdın fotoğrafı kaydedilmez ve hiçbir yere gönderilmez; sayfa kapanınca silinir.
   ?ana=1: ana ekrandaki telsizden gelindi (gorev/telsiz.js); telsiz orada açıldığı için sahne hemen başlar, süre bitmediğinden sonda "tableti bırak" denmez.
   ?dene=1: yalnız bakmak için, kayıt tutmaz. ?dn=1: hızlı denemeden gelindi, vakit/ sayfasına döner.
   Yeni iş: ISLER'e ekle ve ortak/vakit.js'teki IS_SAYISI'nı artır. Sözler sesli okunmaz, yalnız mırıltı çalar: kendisi okusun (28.12).
   Işık güvenliği: şimşek yavaşça çizilip yavaşça söner, hiçbir şey yanıp sönmez. */
(function(){
'use strict';
var Q=location.search,DENE=/dene=1/.test(Q),DN=/dn=1/.test(Q),EV=/ana=1/.test(Q),TEST=/\/t-132519\//.test(location.pathname)&&!window.__BD_TEST,ANAH=(TEST?'bdtest_':'')+'bdc_gorev';
/* top: duvarda olması gereken tuğla (6'nın katı), var: dizilmiş olan */
var ISLER=[{top:36,vr:22,film:[
 {k:'patron',y:'sol',s:'Tofita-san! Sen mi geldin?'},
 {k:'kaplan',y:'sag',s:'Boss! Fırtına geliyor!',o:'simsek',kam:[1.35,880,310]},
 {k:'robot',y:'sol',s:'Tank garajının duvarı yarım kaldı!',kam:[1.35,880,440]},
 {k:'kaplan',y:'sag',s:'Yağmur girerse tank ıslanır!',o:'yagmur',kam:[1.3,330,480]},
 {k:'kaplan',y:'sag',s:'Patron, sen de tuğla taşısana!',kam:null},
 {k:'patron',y:'sol',s:'Ben mi? Ben patronum. Patron çalışmaz!'},
 {k:'robot',y:'sol',s:'Boss, emri yalnız sen verebilirsin. Kâğıt kalem al!'}]}];
function oku(){try{return JSON.parse(localStorage.getItem(ANAH)||'null')||{n:0};}catch(e){return {n:0};}}
function gun(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
var KY=oku(),IS=ISLER[Math.min(DENE||DN?0:KY.n,ISLER.length-1)],EKSIK=IS.top-IS.vr,BAS=Date.now(),yanlis=0,foto='',G=document.getElementById('g');
function $(q){return G.querySelector(q);}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;}
function sil(q){[].forEach.call(G.querySelectorAll(q),function(e){e.remove();});}
function sonra(ms,f){setTimeout(f,ms);}

/* ---- ses ---- */
var AC=null;
function sesKur(){var A=window.AudioContext||window.webkitAudioContext;if(!AC&&A)try{AC=new A();}catch(e){}if(AC&&AC.state!=='running')AC.resume().catch(function(){});}
function ton(d,sure,f,tip,g,f2){if(!AC)return;var t=AC.currentTime+.02+d,o=AC.createOscillator(),k=AC.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+sure);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(g,t+.02);k.gain.exponentialRampToValueAtTime(.001,t+sure);o.connect(k);k.connect(AC.destination);o.start(t);o.stop(t+sure+.03);}
function hisir(d,sure,f,g){if(!AC)return;var n=AC.sampleRate*sure|0,b=AC.createBuffer(1,n,AC.sampleRate),v=b.getChannelData(0),i;for(i=0;i<n;i++)v[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);var s=AC.createBufferSource(),z=AC.createBiquadFilter(),k=AC.createGain();s.buffer=b;z.type='lowpass';z.frequency.value=f;k.gain.value=g;s.connect(z);z.connect(k);k.connect(AC.destination);s.start(AC.currentTime+.02+d);}
var MIR={kaplan:120,robot:210,patron:160};
var CAL={kon:function(){ton(0,.13,150,'triangle',.3,70);},motor:function(){hisir(0,2.4,260,.5);},gok:function(){hisir(0,3.2,130,.9);},tamam:function(){[392,494,587,784].forEach(function(f,i){ton(i*.12,.3,f,'triangle',.14);});},cizz:function(){hisir(0,.35,3200,.08);}};

/* ---- çizim ---- */
var TW=84,TH=50,DX=606,DY=600;
function tugla(i){var r=i/6|0,x=DX+(r%2?42:0)+(i%6)*TW,y=DY-(r+1)*TH;return '<g class="tug" data-i="'+i+'"><rect x="'+(x+1.5)+'" y="'+(y+1.5)+'" width="'+(TW-3)+'" height="'+(TH-3)+'" rx="4" fill="'+['#a8573a','#9c4f35','#b06042'][(i*7+r)%3]+'"/><path d="M'+(x+8)+' '+(y+9)+'h'+(TW-22)+'" stroke="#d08a68" stroke-width="3" stroke-linecap="round" opacity=".5"/></g>';}
function sahne(){var t='',i,yg='';for(i=0;i<IS.vr;i++)t+=tugla(i);
 for(i=0;i<46;i++)yg+='<path d="M'+(590+i*67%600)+' '+(30+(i*97)%600)+'l-8 24"/>';
 return '<svg viewBox="0 0 1200 800" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Tank garajı, arka duvarı yarım">'+
 '<defs><linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3648"/><stop offset="1" stop-color="#65707f"/></linearGradient><clipPath id="ac"><path d="M620 70H1150V236H620zM600 300H1156V600H600z"/></clipPath><radialGradient id="lm" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffd58a" stop-opacity=".34"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient></defs>'+
 '<g class="kam"><rect x="-400" y="-300" width="2000" height="920" fill="#4a5566"/>'+Array.from({length:50},function(_,k){return '<path d="M'+(k*40-400)+' -300V610" stroke="#414b5a" stroke-width="5"/>';}).join('')+
 '<g clip-path="url(#ac)"><rect x="590" y="60" width="580" height="550" fill="url(#gk)"/><path d="M590 600V470L690 380 770 440 880 330 990 450 1080 370 1170 440V600z" fill="#333e4f"/>'+
 '<g class="bulut" style="transform:translateX(260px)"><g fill="#232b39"><ellipse cx="700" cy="110" rx="170" ry="52"/><ellipse cx="860" cy="86" rx="190" ry="60"/><ellipse cx="1040" cy="118" rx="180" ry="54"/><ellipse cx="560" cy="90" rx="130" ry="44"/></g><g fill="#364155"><ellipse cx="780" cy="92" rx="110" ry="26"/><ellipse cx="980" cy="84" rx="120" ry="28"/></g></g>'+
 '<path class="bolt" pathLength="1" d="M905 120L870 200 912 212 862 318 896 326 850 430" fill="none" stroke="#c9b98a" stroke-width="7" stroke-linejoin="round"/><g class="yag" stroke="#94a6b8" stroke-width="3" stroke-linecap="round" opacity=".6">'+yg+'</g></g>'+
 '<path d="M620 70H1150V236H620zM796 70V236M973 70V236" fill="none" stroke="#2a323f" stroke-width="12"/><g class="tgl">'+t+'</g><path d="M590 290H1166V304H590z" fill="#2a323f"/>'+
 '<rect x="-400" y="600" width="2000" height="620" fill="#6b6f74"/><path d="M-400 600H1600" stroke="#50545a" stroke-width="8"/><path d="M-400 706H1600M150 800L250 600M640 800L650 600M1130 800L1050 600" stroke="#5d6166" stroke-width="4"/>'+
 '<rect x="150" y="60" width="270" height="250" rx="8" fill="#7d5632"/><rect x="164" y="104" width="242" height="192" fill="#c99b62"/><text x="285" y="94" text-anchor="middle" font-size="30" font-weight="800" fill="#fff3dd" font-family="system-ui,sans-serif">EMİRLER</text><g class="pano"></g>'+
 '<path d="M500 -300V46" stroke="#20262f" stroke-width="6"/><path d="M456 74Q500 18 544 74z" fill="#20262f"/><ellipse cx="500" cy="76" rx="34" ry="8" fill="#ffdf9e"/><path d="M466 78L200 740H800L534 78z" fill="url(#lm)"/>'+
 '<image href="img/tank.webp?v=1" x="50" y="372" width="540" height="336"/></g></svg>';}
var RADYO='<svg viewBox="0 0 200 330" aria-hidden="true"><path d="M52 96V14" stroke="#11161d" stroke-width="14" stroke-linecap="round"/><rect x="30" y="86" width="140" height="236" rx="22" fill="#4d5b3c" stroke="#1a2016" stroke-width="7"/><rect x="118" y="66" width="34" height="26" rx="6" fill="#222a1c"/><rect x="50" y="110" width="100" height="50" rx="8" fill="#c7d3a2" stroke="#1a2016" stroke-width="5"/><text x="100" y="146" text-anchor="middle" font-size="24" font-weight="800" fill="#26301a" font-family="system-ui,sans-serif">GARAJ</text><g stroke="#1a2016" stroke-width="8" stroke-linecap="round"><path d="M58 190h84M58 212h84M58 234h84"/></g><circle cx="72" cy="284" r="17" fill="#d8602a" stroke="#1a2016" stroke-width="5"/><circle cx="128" cy="284" r="17" fill="#8a9474" stroke="#1a2016" stroke-width="5"/></svg>';
/* Kâğıtta ne yazılacağını kalem gösterir. Her adım bir parça: y = çizgiyle yazılan (rakam, imza), m = harfle yazılan, k = kendisinin dolduracağı boş kutu */
var RAK={'0':'M20 4C6 4 4 22 4 32S8 60 20 60 36 44 36 32 34 4 20 4','1':'M10 16L24 4V60','2':'M6 16C8 2 34 0 34 18 34 32 10 46 5 60H37','3':'M6 10C14 0 34 2 33 16 32 28 20 29 16 29 26 29 37 33 36 45 34 62 10 64 4 51','4':'M26 4L4 42H38M28 26V60','5':'M34 5H11L8 29C18 22 36 26 36 42 36 62 10 64 4 52','6':'M30 4C14 12 4 28 4 42 4 66 36 66 36 45 36 28 12 28 5 44','7':'M4 5H36L16 60','8':'M33 13C28 0 6 2 7 16 8 30 35 30 35 46 34 64 5 64 5 46 6 30 32 30 33 13','9':'M35 20C34 38 6 38 5 20 6 0 34 0 35 20 35 36 32 52 24 60'};
function sayi(n,x,y){return String(n).split('').map(function(c,i){return {y:RAK[c],x:x+i*48,t:y};});}
var ADIM=[
 {h:'Bu hesabı kâğıdına yaz.',a:'Boş kutunun sayısını sen bul!',p:function(){return sayi(IS.top,96,22).concat(sayi(IS.vr,96,98),[{y:'M46 130H74',x:0,t:0},{y:'M44 172H196',x:0,t:0},{k:[88,184,104,66]}]);}},
 {h:'Altına emrini yaz.',a:'Kutuya bulduğun sayıyı yaz.',p:function(){return [{k:[30,270,84,60]},{m:'tuğla gelsin!',x:128,t:318,g:236}];}},
 {h:'En alta imzanı at.',a:'Emri veren sensin, boss!',p:function(){return [{m:'İmza:',x:30,t:388,g:92},{y:'M140 384C156 340 170 344 162 376 172 350 188 352 184 378 196 352 212 356 208 378 226 350 236 392 252 366 268 350 262 390 300 362',x:0,t:0}];}}];
function parca(q){if(q.k)return '<rect class="ku" x="'+q.k[0]+'" y="'+q.k[1]+'" width="'+q.k[2]+'" height="'+q.k[3]+'" rx="10" fill="#fff1c9" stroke="#d98a1c" stroke-width="5" stroke-dasharray="12 9"/>';
 if(q.m)return '<text x="'+q.x+'" y="'+q.t+'" font-size="40" font-weight="700" fill="#34435c" font-family="\'Chalkboard SE\',\'Comic Sans MS\',system-ui,sans-serif" textLength="'+q.g+'" lengthAdjust="spacingAndGlyphs">'+q.m+'</text>';
 return '<path transform="translate('+q.x+' '+q.t+')" d="'+q.y+'" fill="none" stroke="#34435c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';}
var KALEM='<g class="kalem"><path d="M0 0l10-30 74-74 20 20-74 74z" fill="#e0a936" stroke="#5a3d10" stroke-width="5" stroke-linejoin="round"/><path d="M0 0l10-30 20 20z" fill="#f2d9b0" stroke="#5a3d10" stroke-width="5" stroke-linejoin="round"/></g>';
/* son: gösterilen adım; öncekiler yazılmış durur. canli: kalem son adımı yazar, bitince bekleyip yeniden yazar */
function kagit(son,canli){var h='';for(var i=0;i<=son;i++)h+='<g'+(canli&&i===son?' class="yaz"':'')+'>'+ADIM[i].p().map(parca).join('')+'</g>';
 return '<svg class="kag" viewBox="0 0 400 420" role="img" aria-label="Kâğıt örneği"><path d="M8 8H392V412H8z" fill="#fff" stroke="#b9c3ce" stroke-width="3"/><path d="M8 258H392M8 338H392" stroke="#c7d8ea" stroke-width="2"/>'+h+(canli?KALEM:'')+'</svg>';}
function yazdir(k,adim){var L=[].slice.call(k.querySelectorAll('.yaz>*')),P=ADIM[adim].p(),kl=k.querySelector('.kalem'),i,e,t0,u;
 function koy(x,y){kl.setAttribute('transform','translate('+x+' '+y+')');}
 function bas(){if(!k.isConnected)return;L.forEach(function(e,j){if(P[j].m)e.style.clipPath='inset(0 100% 0 0)';else if(P[j].y){u=e.getTotalLength();e.style.strokeDasharray=u;e.style.strokeDashoffset=u;}else e.style.opacity=0;});i=0;sira();}
 function sira(){if(!k.isConnected)return;if(i===L.length){koy(330,270);sonra(5000,bas);return;}
  e=L[i];var q=P[i];if(q.k){e.style.transition='opacity .5s';e.style.opacity=1;koy(q.k[0]+q.k[2]+14,q.k[1]+q.k[3]);i++;sonra(700,sira);return;}
  u=q.m?q.g:e.getTotalLength();var ms=Math.max(350,u*(q.m?7:5.5));t0=performance.now();CAL.cizz();
  (function kare(t){if(!k.isConnected)return;var f=Math.min(1,Math.max(0,(t-t0)/ms));if(q.m){e.style.clipPath='inset(0 '+(100-f*100)+'% 0 0)';koy(q.x+f*q.g,q.t-4);}else{var n=e.getPointAtLength(u*f);e.style.strokeDashoffset=u*(1-f);koy(n.x+q.x,n.y+q.t);}
   if(f<1)requestAnimationFrame(kare);else{i++;sonra(160,sira);}})(t0);}
 bas();}
/* masa: tablet ile kâğıt yan yana; kalem kâğıdın üstünde. foto: tablet kâğıdın üstüne kalkar */
function masa(foto){return '<svg class="kag masa" viewBox="0 0 520 300" role="img" aria-label="'+(foto?'Tablet kâğıdın fotoğrafını çekiyor':'Tabletin yanında kâğıt ve kalem')+'"><rect y="20" width="520" height="270" rx="24" fill="#b98a58"/><path d="M0 110H520M0 200H520" stroke="#a87a4a" stroke-width="4"/>'+
 '<g transform="translate('+(foto?170:300)+' 56)"><rect width="170" height="204" fill="#fff" stroke="#b9c3ce" stroke-width="3"/><g transform="scale(.42)">'+(foto?[0,1,2].map(function(i){return ADIM[i].p().map(parca).join('');}).join(''):'')+'</g></g>'+
 (foto?'<g class="cek"><path d="M140 34H384V262H140z" fill="#22303f" fill-opacity=".16" stroke="#20262d" stroke-width="16" stroke-linejoin="round"/><circle cx="262" cy="34" r="4" fill="#8fa3b5"/><circle cx="358" cy="148" r="12" fill="#fff" stroke="#20262d" stroke-width="4"/></g>':
 '<g transform="translate(40 62)"><rect width="210" height="150" rx="14" fill="#20262d"/><rect x="12" y="12" width="186" height="126" rx="4" fill="#4a5566"/><image href="img/tank.webp?v=1" x="18" y="24" width="174" height="108"/></g><g transform="translate(346 170) scale(.9)"><g class="oyna">'+KALEM+'</g></g>')+'</svg>';}
function yigin(n,x,y,w,h){var s='';for(var i=0;i<n;i++)s+='<rect x="'+(x+(i%5)*w)+'" y="'+(y-((i/5|0)+1)*h)+'" width="'+(w-1.5)+'" height="'+(h-1.5)+'" rx="2" fill="#a8573a"/>';return s;}
function palet(x,y){return '<g><path d="M'+x+' '+(y-9)+'h100v4h-100zM'+(x+4)+' '+(y-5)+'h12v5h-12zM'+(x+44)+' '+(y-5)+'h12v5h-12zM'+(x+84)+' '+(y-5)+'h12v5h-12z" fill="#c79a5c"/>'+yigin(10,x,y-9,20,14)+'</g>';}
function kamyon(p,t){var s='',i;for(i=0;i<p;i++)s+=palet(26+(i%2)*106,112-(i>>1)*38);for(i=0;i<t;i++)s+='<rect x="'+(244+(i%3)*28)+'" y="'+(97-(i/3|0)*16)+'" width="26" height="14.500" rx="2" fill="#a8573a"/>';
 return '<svg class="kamyon" viewBox="0 32 470 140" role="img" aria-label="Kamyonda '+(p*10+t)+' tuğla"><path d="M14 112H352V130H14z" fill="#39434f"/>'+s+'<path d="M356 40H416Q428 40 434 54L450 88Q456 92 456 100V130H356z" fill="#4d6b3c" stroke="#1d2716" stroke-width="4"/><path d="M372 54H412L426 86H372z" fill="#b9cad6" stroke="#1d2716" stroke-width="3"/><rect x="446" y="104" width="10" height="12" rx="3" fill="#e9dfb4"/>'+[70,120,398].map(function(x){return '<circle cx="'+x+'" cy="142" r="26" fill="#20262d"/><circle cx="'+x+'" cy="142" r="12" fill="#aeb8c0"/>';}).join('')+'</svg>';}

/* ---- film ---- */
/* k=[büyütme, bakılan x, bakılan y]; ekran dikse kırpılan sol kısım hesaba katılır, garajın dışı görünmez */
function kamera(k){if(!k){$('.kam').style.transform='';return;}var a=innerWidth/innerHeight,vw=Math.min(1200,800*a),vh=Math.min(800,1200/a),ox=1200-vw,oy=(800-vh)/2,z=k[0];
 var x=ox+vw/2-z*k[1],y=oy+vh/2-z*k[2];x=Math.min(ox+400*z,Math.max(1200-1600*z,x));y=Math.min(oy+160*z,y);$('.kam').style.transform='translate('+x+'px,'+y+'px) scale('+z+')';}
function kisi(k,y){var e=$('.kisi[data-k="'+k+'"]');[].forEach.call(G.querySelectorAll('.kisi'),function(o){o.classList.remove('kon');if(o!==e)o.classList.remove('on');});if(!e){e=el('<div class="kisi '+y+'" data-k="'+k+'"><img src="img/'+k+'.webp?v=1" alt=""></div>');G.appendChild(e);void e.offsetWidth;}e.classList.add('on');return e;}
/* söz kelime kelime, yavaş açılır; kendiliğinden geçmez. "Okudum" düğmesi yazı bittikten sonra çıkar, basınca f çağrılır: okuma hızını kendisi belirler (28.12) */
function soyle(x,f){var e=kisi(x.k,x.y),w=x.s.split(' '),ad=650,b;sil('.balon');
 b=el('<div class="balon" role="status"><p>'+w.map(function(s){return '<span>'+s+'</span>';}).join(' ')+'</p><button type="button" class="oku">Okudum ▶</button></div>');G.appendChild(b);var d=b.querySelector('button'),K=b.querySelectorAll('span'),bas=false;
 d.onclick=function(){if(bas||!d.classList.contains('on'))return;bas=true;CAL.kon();f();};
 sonra(350,function(){e.classList.add('kon');w.forEach(function(s,i){sonra(i*ad,function(){if(!b.isConnected)return;K[i].classList.add('on');for(var j=0;j<Math.min(3,Math.ceil(s.length/3));j++)ton(j*.1,.09,MIR[x.k]*(1+.18*((i*3+j*5)%4)/2),x.k==='robot'?'square':'triangle',x.k==='robot'?.035:.13);});});
  sonra(w.length*ad,function(){e.classList.remove('kon');});sonra(w.length*(ad+300)+500,function(){d.classList.add('on');});});}
var OLAY={simsek:function(){$('.bulut').style.transform='none';sonra(900,function(){$('.bolt').classList.add('on');CAL.gok();sonra(2600,function(){$('.bolt').classList.remove('on');});});},yagmur:function(){$('.yag').classList.add('on');}};
function film(i){G.className='film';if(i===IS.film.length){sil('.balon');[].forEach.call(G.querySelectorAll('.kisi'),function(k){k.classList.remove('on');});kamera();G.className='';sonra(500,emir);return;}
 var x=IS.film[i];if('kam' in x)kamera(x.kam);if(x.o)OLAY[x.o]();soyle(x,function(){film(i+1);});}

/* ---- iş ---- */
function kart(h){sil('.kart,.balon,.kisi');var k=el('<div class="kart">'+h+'</div>');G.appendChild(k);return k;}
function bilgi(){return '<div class="bil"><div>Lazım<b>'+IS.top+'</b></div><div>Var<b>'+IS.vr+'</b></div></div>';}
function noktalar(n){return '<div class="nok" aria-label="'+n+'. adım, toplam 5">'+[1,2,3,4,5].map(function(i){return '<i class="'+(i<n?'ok':i===n?'su':'')+'">'+i+'</i>';}).join('')+'</div>';}
/* düğme hemen açılmaz: önce gösterilen yapılsın */
function dugme(k,yazi,ms,f){var b=k.querySelector('.d');b.disabled=true;sonra(ms,function(){b.disabled=false;});b.textContent=yazi;b.onclick=function(){sesKur();CAL.kon();f();};}
function emir(){var k=kart(noktalar(1)+'<p>Kâğıt ve kurşun kalem getir.</p>'+masa()+'<p class="kc">Ekrana değil, kâğıda yazacaksın.</p><button class="d" type="button"></button><button class="ince" type="button">Baştan izle</button>');
 dugme(k,'Getirdim',2500,function(){adim(0);});k.querySelector('.ince').onclick=function(){sil('.kart');film(0);};}
function adim(i){var k=kart(noktalar(i+2)+(i?'':bilgi())+'<p>'+ADIM[i].h+'</p>'+kagit(i,true)+'<p class="kc">'+ADIM[i].a+'</p><button class="d" type="button"></button>');
 dugme(k,i<2?'Yazdım':'İmzaladım',DENE?1500:[9000,6000,4000][i],function(){if(i<2)adim(i+1);else goster();});yazdir(k,i);}
function goster(){var k=kart(noktalar(5)+'<p>Kâğıdının fotoğrafını çek.</p>'+masa(true)+'<p class="kc">Emrini garaja böyle yollarsın.</p><button class="d" type="button">Fotoğraf çek</button><input type="file" accept="image/*" capture="environment" hidden><div class="yed"></div>'),g=k.querySelector('input');
 k.querySelector('.d').onclick=function(){sesKur();g.click();sonra(6000,yedek);};
 function yedek(){var y=k.querySelector('.yed');if(!y||y.firstChild)return;var b=el('<button class="ince" type="button">Fotoğraf çekemedim</button>');b.onclick=yukle;y.appendChild(b);}
 g.onchange=function(){var f=g.files&&g.files[0];if(!f)return yedek();var u=URL.createObjectURL(f),r=new Image();r.onload=function(){var o=Math.min(1,700/Math.max(r.naturalWidth,r.naturalHeight)),c=document.createElement('canvas');c.width=r.naturalWidth*o;c.height=r.naturalHeight*o;c.getContext('2d').drawImage(r,0,0,c.width,c.height);foto=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(u);
   var n=kart('<img class="foto" alt="Senin kâğıdın"><p>Emrin geldi, boss!</p><button class="d" type="button">Kamyonu yükle</button>');n.querySelector('img').src=foto;CAL.tamam();n.querySelector('.d').onclick=yukle;};r.onerror=yedek;r.src=u;};}
/* parmak ilk dokunuşa kadar nereye basılacağını gösterir */
var PARMAK='<svg class="par" viewBox="0 0 60 80" aria-hidden="true"><path d="M22 40V10q0-7 7-7t7 7v24l14 5q7 3 6 11l-3 27H24L7 53q-4-6 1-9t9 1z" fill="#e8b48e" stroke="#6b4024" stroke-width="4" stroke-linejoin="round"/></svg>';
function yukle(){var p=0,t=0,k=kart('<p class="sz">Kâğıdındaki sayı kadar tuğla koy.</p><div class="yer"></div><p class="kc"></p><div class="yuk"><button type="button" class="p">'+PARMAK+'<svg viewBox="0 0 100 40">'+palet(0,39)+'</svg>10 tuğla</button><button type="button" class="t"><svg viewBox="-37 0 100 40"><rect x="0" y="22" width="26" height="14.500" rx="2" fill="#a8573a"/></svg>1 tuğla</button></div><button class="d" type="button">Gönder</button><button class="ince" type="button">Boşalt</button>');
 function ciz(){k.querySelector('.yer').innerHTML=kamyon(p,t);k.querySelector('.kc').textContent='Kamyonda '+(p*10+t)+' tuğla var.';if(p+t){var q=k.querySelector('.par');if(q)q.remove();}k.querySelector('.d').disabled=!(p+t);}
 k.querySelector('.p').onclick=function(){if(p<4){p++;CAL.kon();ciz();}};k.querySelector('.t').onclick=function(){if(t<9){t++;CAL.kon();ciz();}};
 k.querySelector('.ince').onclick=function(){p=t=0;ciz();};
 k.querySelector('.d').onclick=function(){var n=p*10+t;if(n===EKSIK){CAL.motor();sil('.kart');sonra(900,ormek);return;}
  yanlis++;CAL.gok();k.querySelector('.sz').textContent=yanlis>1?'Önce birlikleri, sonra onlukları çıkar. '+IS.top+' eksi '+IS.vr+' kaç?':n<EKSIK?'Bu kadarı yetmez. Kâğıdına bir daha bak!':'Bu kadarı fazla. Kâğıdına bir daha bak!';};
 ciz();}

/* ---- sonuç ---- */
function ormek(){G.className='film';kamera([1.35,880,440]);var T=$('.tgl'),i=IS.vr;
 (function bir(){if(i===IS.top){sonra(900,bitti);return;}T.insertAdjacentHTML('beforeend',tugla(i));var g=T.lastChild;g.style.opacity=0;g.style.transform='translate(-260px,140px)';void g.getBoundingClientRect();g.style.opacity=1;g.style.transform='none';CAL.kon();i++;sonra(380,bir);})();}
function bitti(){if(!DENE&&!DN){KY.n=(KY.n||0)+1;KY.g=gun();(KY.k=KY.k||[]).push({sn:Math.round((Date.now()-BAS)/1000),y:yanlis});try{localStorage.setItem(ANAH,JSON.stringify(KY));}catch(e){}}
 CAL.tamam();$('.pano').innerHTML=foto?'<g transform="rotate(-2 285 200)"><rect x="176" y="110" width="218" height="180" fill="#fff"/><image x="182" y="116" width="206" height="168" preserveAspectRatio="xMidYMid slice"/></g><circle cx="285" cy="112" r="8" fill="#b3402e"/>':'<g transform="rotate(-2 285 200)"><rect x="190" y="116" width="190" height="168" fill="#fff"/><text x="285" y="190" text-anchor="middle" font-size="26" font-weight="800" fill="#33445a" font-family="system-ui,sans-serif">'+EKSIK+' TUĞLA</text><text x="285" y="230" text-anchor="middle" font-size="26" font-weight="800" fill="#33445a" font-family="system-ui,sans-serif">GELSİN!</text></g><circle cx="285" cy="118" r="8" fill="#b3402e"/>';
 if(foto)$('.pano image').setAttribute('href',foto);kamera();
 sonra(1500,function(){soyle({k:'kaplan',y:'sag',s:'Duvar tamam! Tank kupkuru!'},function(){G.className='film bak';kamera([1.6,285,95]);soyle({k:'robot',y:'sag',s:'Emrin panoda, boss!'},function(){G.className='film';kamera();soyle({k:'kaplan',y:'sag',s:EV?'Kâğıdını sakla. Bugünlük bu kadar, boss!':'Kâğıdını sakla. Bugünlük bitti, tableti bırak!'},son);});});});}
function son(){sil('.sonra');var p=$('.perde');p.style.opacity=.78;sonra(1300,function(){sil('.balon,.kisi');var t=el('<div class="telsiz" style="background:none;pointer-events:none"><b>Okudun, hesapladın, yazdın.<br>Güzel gidiyor, boss!</b></div>');G.appendChild(t);var b=el('<button type="button" class="d" style="width:auto;padding:12px 60px;pointer-events:auto">Tamam</button>');b.onclick=cik;t.appendChild(b);});}
function cik(){location.replace(DN?'../vakit/':'../');}

G.appendChild(el('<div class="sahne">'+sahne()+'</div>'));G.appendChild(el('<div class="perde"></div>'));G.className='film';
var sb=el('<button class="sonra" type="button">Sonra</button>');sb.onclick=cik;G.appendChild(sb);
var tb=el('<button class="telsiz" type="button">'+RADYO+'<b>Garajdan arıyorlar!</b><i>Aç</i></button>');tb.onclick=function(){sesKur();CAL.cizz();tb.remove();sonra(400,function(){film(0);});};if(EV){addEventListener('click',sesKur,{capture:true,once:true});sonra(700,function(){film(0);});}else G.insertBefore(tb,sb);
['kaplan','robot','patron'].forEach(function(k){new Image().src='img/'+k+'.webp?v=1';});
})();
