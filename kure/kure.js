/* Kar küresi: içinde Baba, Anne ve Tofita-san. Dokununca küre yavaşça ters döner, düzelir, içine kar yağar.
   Çoğu zaman bildiğimiz kar küresidir, içindekiler kıpırdamaz; arada bir komiklik olur (OYUN sırası).
   KURE.kur(yer,{gag,bitti})  küreyi bir kutuya kurar · KURE.ac()  tam ekran açar · KURE.dugme(yer)  küçük küre düğmesi
   Kayıt: bdc_kure = {n} yalnız sıradaki numara, yalnız bu cihazda. Yanıp sönme yok, kar yavaş. */
(function(){
'use strict';
if(typeof document==='undefined')return;
var KOK=(function(){try{return document.currentScript.src.replace(/[^\/]*$/,'');}catch(e){return 'kure/';}})();
var GOM=window.KURE_GOMULU||{};
function res(a){return GOM[a]||KOK+'img/'+a+'.webp?v=1';}
/* '' = normal. İlk çevirişte hep normal; komiklikler arka arkaya gelmez */
var OYUN=['','kartopu','','penguen','','hapsirik','','melek','','','titre','','dus','','','semsiye','','ninja'];
/* y: komiklik listesinin kaçıncı hâli. Liste yenilenince küreyi bilen çocuk ilk dokunuşta yeni komikliği görür (sıra 1) */
var LSUR=2;
function say(){var n=0;try{var k=JSON.parse(localStorage.getItem('bdc_kure')||'null');n=!k?0:k.y===LSUR?k.n||0:1;localStorage.setItem('bdc_kure',JSON.stringify({n:n+1,y:LSUR}));}catch(e){}return n;}
function az(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}}
function sesAcik(){try{return localStorage.getItem('bd_ses')!=='0';}catch(e){return true;}}
var R=262,AC=null;
function sesKur(){var A=window.AudioContext||window.webkitAudioContext;if(!AC&&A)try{AC=new A();}catch(e){}if(AC&&AC.state!=='running')try{var p=AC.resume();if(p&&p.catch)p.catch(function(){});}catch(e){}}
function ton(f,g,s,v,tip){if(!AC||!sesAcik()||AC.state!=='running')return;var t=AC.currentTime+g,o=AC.createOscillator(),k=AC.createGain();o.type=tip||'sine';o.frequency.value=f;k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(v,t+.015);k.gain.exponentialRampToValueAtTime(.0004,t+s);o.connect(k);k.connect(AC.destination);o.start(t);o.stop(t+s+.05);}
/* müzik kutusu gibi kısa, sakin ezgi (kendi bestemiz) */
function ezgi(){[659,784,988,880,784,659,740,784,587].forEach(function(f,i){ton(f,i*.42,1.5,.05);ton(f*2,i*.42,.7,.014);});}

/* ---- çizim ---- */
function bacak(x,h,r,b){return '<path d="M'+x+' '+(-h-6)+'V-8" stroke="'+r+'" stroke-width="22" stroke-linecap="round"/><path d="M'+(x-13)+' 0q-2-17 12-17h5q13 0 13 17z" fill="'+b+'"/>';}
function kol(ad,x,y,u,k,r,g,el,ek){return '<g class="'+ad+'" data-p="'+x+','+y+'"><path d="M'+x+' '+y+'V'+(y+u)+'" stroke="'+r+'" stroke-width="'+k+'" stroke-linecap="round"/>'+(ek||'')+'<path d="M'+(x-k*.2)+' '+(y+4)+'V'+(y+u-4)+'" stroke="'+g+'" stroke-width="'+k*.3+'" stroke-linecap="round" opacity=".5"/><circle cx="'+x+'" cy="'+(y+u+k*.42)+'" r="'+k*.52+'" fill="'+el+'"/></g>';}
function yuz(a,w,h,y){return '<g class="bas" data-p="0,'+(y+h*.86)+'"><image class="y1" href="'+res(a+'1')+'" x="'+(-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'"/><image class="y2" href="'+res(a+'2')+'" x="'+(-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'" style="display:none"/><g class="ustu"></g></g>';}
function baba(){return '<g class="f baba"><ellipse class="gol" rx="52" ry="8" cy="2" fill="#5d7ea6" opacity=".45"/><g class="ic">'+bacak(-19,46,'#3a4150','#2a2320')+bacak(19,46,'#343b49','#2a2320')+
 '<path d="M-44-128Q-40-146 0-148 40-146 44-128L50-44Q0-32-50-44Z" fill="#30353b"/><path d="M-44-128Q-40-146-12-147L-20-39-50-44Z" fill="#3d434b"/><path d="M0-146V-38" stroke="#8c2f3b" stroke-width="3"/><path d="M-36-70l20-4M36-70l-20-4" stroke="#1f2327" stroke-width="3" stroke-linecap="round"/>'+
 yuz('b',99,140,-268)+kol('aL',-46,-122,54,25,'#3a4047','#525a63','#e0ab88')+kol('aR',46,-122,54,25,'#2b3035','#3d434b','#d9a27f')+'<g class="elde"></g></g></g>';}
function anne(){return '<g class="f anne"><ellipse class="gol" rx="46" ry="8" cy="2" fill="#5d7ea6" opacity=".45"/><g class="ic">'+bacak(-14,34,'#3a4150','#6b3f28')+bacak(14,34,'#343b49','#6b3f28')+
 '<path d="M-36-112Q-32-128 0-130 32-128 36-112L50-30Q0-18-50-30Z" fill="#b8433f"/><path d="M-36-112Q-32-128-8-129L-18-24-50-30Z" fill="#cd5a52"/><path d="M0-126V-24" stroke="#8a2c2c" stroke-width="3"/><g fill="#f0dfc0"><circle cx="8" cy="-98" r="3.6"/><circle cx="8" cy="-76" r="3.6"/><circle cx="8" cy="-54" r="3.6"/></g>'+
 yuz('a',113,134,-246)+'<path d="M-27-128Q0-112 27-128L29-113Q0-96-29-113Z" fill="#f0e2c6"/><path d="M10-112l16 38-15 4-13-36z" fill="#e4d2ae"/>'+kol('aL',-38,-106,46,20,'#c24c46','#dc7a70','#e8b896')+kol('aR',38,-106,46,20,'#a93b39','#c4554f','#e0ac8a')+'<g class="elde"></g></g></g>';}
function cizgi(x,y){return [14,24,34].map(function(d){return '<path d="M'+(x-8)+' '+(y+d)+'h16" stroke="#a98e68" stroke-width="3"/>';}).join('');}
function cocuk(){return '<g class="f cocuk"><ellipse class="gol" rx="40" ry="7" cy="2" fill="#5d7ea6" opacity=".45"/><g class="ic">'+bacak(-12,24,'#41607f','#7a3f2a')+bacak(12,24,'#395570','#7a3f2a')+
 '<path d="M-28-76Q-24-90 0-91 24-90 28-76L31-24Q0-16-31-24Z" fill="#c5683f"/><path d="M-28-76Q-24-90-6-91L-12-20-31-24Z" fill="#d87f55"/>'+kol('aL',-29,-70,30,16,'#e2d3b4','#f3e8d0','#eebd9c',cizgi(-29,-70))+kol('aR',29,-70,30,16,'#d6c5a3','#e6d8ba','#e8b391',cizgi(29,-70))+'<g class="mont"></g>'+yuz('c',100,116,-196)+'<g class="elde"></g></g></g>';}
function cam_(x,y,k,r){return '<g transform="translate('+x+' '+y+') scale('+k+')"><path d="M-7 0h14v26h-14z" fill="#5b4636"/><path d="M0-128L36-66H20L48-28H28L58 8H-58L-28-28H-48L-20-66H-36Z" fill="'+r+'"/><path d="M0-128L36-66Q14-78 0-70T-36-66ZM-20-66L-48-28Q-20-42 0-32T48-28L20-66Q8-54-20-66Z" fill="#eaf1f7" opacity=".78"/></g>';}
var ARKA='<defs><radialGradient id="kgok" cx=".5" cy=".62" r=".75"><stop offset="0" stop-color="#8fb0cf"/><stop offset=".55" stop-color="#56799f"/><stop offset="1" stop-color="#2f4d74"/></radialGradient><clipPath id="kcam"><circle r="'+R+'"/></clipPath><linearGradient id="kkar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef4f9"/><stop offset="1" stop-color="#b9cde0"/></linearGradient></defs>'+
 '<g clip-path="url(#kcam)"><circle r="'+R+'" fill="url(#kgok)"/><path d="M-270 90L-190-10-140 40-60-50 20 40 80-10 160 50 210 0 270 80V270H-270Z" fill="#6f90b2"/><path d="M-60-50l34 38-20-4-14 12-16-10-20 8zM-190-10l26 26-16-2-12 10-10-10-14 4z" fill="#dbe7f1"/>'+
 '<path d="M-270 112Q-130 66 0 92T270 104V270H-270Z" fill="#a9c1d8"/>'+cam_(-196,118,.95,'#33604f')+cam_(-150,108,.6,'#3c6b58')+cam_(206,112,1.05,'#2f5a4a')+
 '<g transform="translate(140 74)"><path d="M-44 0V-46H44V0Z" fill="#8a5a3c"/><path d="M-56-42L0-90 56-42Z" fill="#6b4230"/><path d="M-60-40L0-94 60-40 48-38 0-78-48-38Z" fill="#eef4f9"/><rect x="-28" y="-32" width="22" height="20" rx="2" fill="#f2c56b"/><path d="M-17-32v20M-28-22h22" stroke="#6b4230" stroke-width="2.5"/><path d="M10 0V-30h20V0Z" fill="#5a3524"/><path d="M22-78v-20h13v31z" fill="#6b4230"/></g>'+
 '<path d="M-270 150Q-140 104 0 118T270 142V270H-270Z" fill="url(#kkar)"/></g>';
var ON='<g clip-path="url(#kcam)"><path d="M-270 206Q-120 182 10 200T270 196V280H-270Z" fill="#dfeaf3"/></g>'+
 /* cam parlaması */'<circle r="'+(R+3)+'" fill="none" stroke="#dcebf7" stroke-width="7" opacity=".75"/><circle r="'+(R-5)+'" fill="none" stroke="#1f3552" stroke-width="5" opacity=".25"/><path d="M-214-92Q-176-190-84-226-62-232-66-214-150-172-188-84-200-66-214-92Z" fill="#fff" opacity=".38"/><ellipse cx="-206" cy="-40" rx="9" ry="17" transform="rotate(14 -206 -40)" fill="#fff" opacity=".34"/><path d="M212 96Q182 168 112 212" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".22"/>'+
 /* ahşap ayak */'<path d="M-172 214Q0 262 172 214L196 296Q0 344-196 296Z" fill="#7a4a2a"/><path d="M-172 214Q0 262 172 214L176 230Q0 280-176 230Z" fill="#9c6539"/><path d="M-196 296Q0 344 196 296L200 312Q0 362-200 312Z" fill="#5d371f"/><path d="M-66 274Q0 288 66 274L68 304Q0 318-68 304Z" fill="#d9b25c"/><path id="kyz" d="M-60 297Q0 311 60 297" fill="none"/><text font-size="19" font-weight="800" fill="#5a3818" font-family="system-ui,sans-serif"><textPath href="#kyz" startOffset="50%" text-anchor="middle">Bizim küre</textPath></text>';
var KARDAN='<g class="kdn"><circle cy="-34" r="42" fill="#eef4f9"/><circle cy="-34" r="42" fill="#b9cde0" opacity=".35" transform="translate(6 5) scale(.92)"/><circle cy="-34" r="38" fill="#f4f8fb"/><circle cy="-100" r="33" fill="#c4d5e5"/><circle cx="-2" cy="-102" r="31" fill="#f4f8fb"/><circle cx="-11" cy="-108" r="4" fill="#2d3640"/><circle cx="11" cy="-108" r="4" fill="#2d3640"/><g fill="#2d3640"><circle cx="-12" cy="-88" r="2"/><circle cx="-5" cy="-85" r="2"/><circle cx="4" cy="-85" r="2"/><circle cx="12" cy="-88" r="2"/><circle cy="-50" r="4"/><circle cy="-32" r="4"/></g><path d="M-38-52l-30-22M38-52l30-22" stroke="#6b4a30" stroke-width="5" stroke-linecap="round"/></g>';
var HAVUC='<g class="hv"><path d="M0-7Q14-7 36 0 14 7 0 7-5 0 0-7Z" fill="#e07b2a"/><path d="M10-5v5M20 0v4" stroke="#b85c18" stroke-width="2"/></g>';
var SEMSIYE='<g class="sm"><path d="M0 0V-150" stroke="#5a3b26" stroke-width="5"/><path d="M0 0q0 12 10 12t9-10" stroke="#5a3b26" stroke-width="5" fill="none" stroke-linecap="round"/><g class="smU"><path d="M-84-140Q-76-204 0-210 76-204 84-140 70-152 56-140 42-152 28-140 14-152 0-140-14-152-28-140-42-152-56-140-70-152-84-140Z" fill="#c9862f"/><path d="M-28-140Q-26-190 0-210 26-190 28-140 14-152 0-140-14-152-28-140Z" fill="#e6b04f"/></g></g>';
/* çocuğun ninja kıyafeti */
var MONT='<path d="M-33-74L-47-36M33-74L47-36" stroke="#285f74" stroke-width="19" stroke-linecap="round"/><circle cx="-49" cy="-29" r="8" fill="#c4473d"/><circle cx="49" cy="-29" r="8" fill="#ad3b33"/><path d="M-37-78Q-30-96 0-97 30-96 37-78L43-20Q0-8-43-20Z" fill="#2f6f86"/><path d="M-37-78Q-30-96-6-97L-12-13-43-20Z" fill="#3f869e"/><path d="M-39-60Q0-50 39-60M-41-40Q0-29 41-40" stroke="#235668" stroke-width="3" fill="none"/>';
var ATKI='<g class="at"><path d="M-46-137Q0-124 46-137L45-89Q0-66-45-89Z" fill="#c4473d"/><path d="M-46-122Q0-107 46-122M-45-105Q0-87 45-105" stroke="#e9d9b8" stroke-width="4" fill="none"/><path d="M20-86l17 40-17 6-13-40z" fill="#ad3b33"/></g>';
var BERE='<g class="br" transform="translate(0 5)"><path d="M-52-147Q-54-204 0-206 54-204 52-147Q0-162-52-147Z" fill="#c4473d"/><path d="M-54-160Q0-178 54-160L54-141Q0-158-54-141Z" fill="#e9d9b8"/><circle cy="-210" r="12" fill="#e9d9b8"/></g>';

/* penguen: sola bakar */
var BERE2='<path d="M-45-226Q-47-284 0-286 47-284 45-226Q0-240-45-226Z" fill="#4c7a3d"/><path d="M-47-238Q0-253 47-238L47-219Q0-235-47-219Z" fill="#e6c25a"/><circle cy="-289" r="11" fill="#e6c25a"/>';
function penguen(){return '<ellipse rx="26" ry="5" cy="2" fill="#5d7ea6" opacity=".45"/><g class="pi"><path d="M-20-2q-2-9 10-9h7v9zM4-2v-9h7q11 0 9 9z" fill="#e0902c"/><path d="M0-92Q27-92 27-48 27-8 0-8-27-8-27-48-27-92 0-92Z" fill="#27313d"/><path d="M-4-66Q17-66 17-38 17-10-3-10-22-10-22-38-22-66-4-66Z" fill="#f4f7fa"/><path d="M-21-74q-1-11 8-11 7 0 8 7 2-7 8-7 9 0 8 11-2 11-16 14-14-3-16-14z" fill="#f4f7fa"/><circle cx="-12" cy="-76" r="3" fill="#1c232b"/><circle cx="4" cy="-76" r="3" fill="#1c232b"/><path d="M-12-70L-4-73 4-70-4-61z" fill="#e0902c"/><path class="pk" d="M23-60q14 14 9 34-10-3-12-16z" fill="#1d2630"/><path d="M-23-60q-12 14-7 34 8-3 10-16z" fill="#1d2630"/><g class="pb"></g></g>';}
/* karda kalan izler: yukarıdan bakılır */
var IZ='<path d="M0-98Q19-98 20-80 21-70 25-64 47-54 50-34 39-34 29-41 31-18 20-8 24 2 8 2H-8Q-24 2-20-8-31-18-29-41-39-34-50-34-47-54-25-64-21-70-20-80-19-98 0-98Z" fill="#91b1d0"/><path d="M0-57Q17-55 17-34 16-10 0-10-16-10-17-34-17-55 0-57Z" fill="#b9cee1"/><path d="M-7-74L0-64 7-74z" fill="#5f83a8"/><circle cx="-7" cy="-81" r="2.6" fill="#55789c"/><circle cx="7" cy="-81" r="2.6" fill="#55789c"/><path d="M-20-6l-12 9h16zM20-6l12 9h-16z" fill="#7597ba"/>';
var MELEK='<path d="M-10-68Q-46-104-62-78-66-40-34-28-20-26-12-36zM10-68Q46-104 62-78 66-40 34-28 20-26 12-36z" fill="#91b1d0"/><path d="M-22-58q-22-12-32-6M-20-46q-18-2-26 6M22-58q22-12 32-6M20-46q18-2 26 6" stroke="#7597ba" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0-72Q13-70 16-52L34 0Q0 12-34 0L-16-52Q-13-70 0-72Z" fill="#91b1d0"/><circle cy="-83" r="16" fill="#91b1d0"/><ellipse cy="-104" rx="17" ry="5" fill="none" stroke="#91b1d0" stroke-width="4"/><path d="M-13-46L-26-3M0-46V3M13-46L26-3" stroke="#7597ba" stroke-width="3" stroke-linecap="round"/>';
/* üstü kar dolmuş hâl: yalnız gözler görünür. e = göz yüksekliği, w = gövde yarısı, h = boy, res = yüz */
function karli(w,h,e,a,rw,rh,ry,ex){var c='',i,y;c='<ellipse cx="'+(-w-2)+'" cy="'+(-h*.31)+'" rx="20" ry="'+h*.19+'"/><ellipse cx="'+(w+2)+'" cy="'+(-h*.31)+'" rx="20" ry="'+h*.19+'"/>';for(i=0;i<=8;i++){y=-14-i*(h-46)/8;var g=i<5?w:w*.86;c+='<circle cx="'+(-g*.55).toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(g*.52).toFixed(1)+'"/><circle cx="'+(g*.55).toFixed(1)+'" cy="'+(y-3).toFixed(1)+'" r="'+(g*.52).toFixed(1)+'"/>';}
 var id='kgz'+a;return '<clipPath id="'+id+'"><rect x="'+(ex-36)+'" y="'+(e-13)+'" width="72" height="26" rx="13"/></clipPath><g fill="#a9c1d8" stroke="#a9c1d8" stroke-width="7" transform="translate(1 1)">'+c+'<ellipse cy="'+(-h+26)+'" rx="'+w*.8+'" ry="30"/></g><g fill="#f1f6fa">'+c+'<rect x="'+(-w*.6)+'" y="'+(-h+30)+'" width="'+w*1.2+'" height="'+(h-34)+'"/><ellipse cy="'+(-h+24)+'" rx="'+w*.8+'" ry="30"/></g><image href="'+res(a+'1')+'" x="'+(-rw/2)+'" y="'+ry+'" width="'+rw+'" height="'+rh+'" clip-path="url(#'+id+')"/>';}

/* ---- küre ---- */
function kur(yer,o){o=o||{};
 var kok=document.createElement('div');kok.className='kure';kok.innerHTML='<div class="kr"><svg viewBox="-370 -370 740 740">'+ARKA+'<g clip-path="url(#kcam)" class="ks"><g class="ek1"></g>'+anne()+baba()+cocuk()+'<g class="ek2"></g></g></svg><canvas></canvas><svg viewBox="-370 -370 740 740">'+ON+'</svg></div>';yer.appendChild(kok);
 var don=kok.firstChild,cv=don.querySelector('canvas'),cx=cv.getContext('2d'),aci=0,olu=false,mesgul=false,kar=0,akti=[],F={},t0=0,semsiye=null,esas=null,yogun=1,saniye=0,yagdir=false;
 function boy(){var w=kok.clientWidth||300,d=Math.min(2,window.devicePixelRatio||1);cv.width=cv.height=Math.round(w*d);}
 boy();addEventListener('resize',boy);
 var ek1=kok.querySelector('.ek1'),ek2=kok.querySelector('.ek2');
 ['baba','anne','cocuk'].forEach(function(a){var e=kok.querySelector('.'+a),Q=function(q){return e.querySelector(q);};F[a]={e:e,ic:Q('.ic'),bas:Q('.bas'),aL:Q('.aL'),aR:Q('.aR'),y1:Q('.y1'),y2:Q('.y2'),ustu:Q('.ustu'),elde:Q('.elde'),gol:Q('.gol'),mont:Q('.mont')};});
 var ILK={baba:{x:-98,y:172},anne:{x:98,y:172},cocuk:{x:2,y:192}};
 function b0(){F.cocuk.e.parentNode.insertBefore(F.baba.e,F.cocuk.e);}
 function sifir(){Object.keys(F).forEach(function(a){var f=F[a];f.p={x:ILK[a].x,y:ILK[a].y,r:0,sx:1,sy:1,l:a==='baba'?16:12,sg:a==='baba'?-16:-12,b:0,by:0,t:0,go:1};f.ustu.innerHTML=f.elde.innerHTML='';if(f.mont)f.mont.innerHTML='';f.ic.style.opacity='';var k=f.e.querySelector('.kdnY');if(k)k.remove();agiz(f,0);ciz(f);});semsiye=null;ek1.innerHTML=ek2.innerHTML='';}
 function agiz(f,a){f.y1.style.display=a?'none':'';f.y2.style.display=a?'':'none';}
 function don_(e,r){var p=e.getAttribute('data-p').split(',');return 'rotate('+r.toFixed(2)+' '+p[0]+' '+p[1]+')';}
 function yz(e,v){if(e._t!==v){e._t=v;e.setAttribute('transform',v);}}
 function ciz(f){var p=f.p,tx=p.t?Math.sin(saniye*46)*p.t:0;yz(f.e,'translate('+(p.x+tx).toFixed(2)+' '+p.y.toFixed(2)+')');yz(f.ic,'rotate('+p.r.toFixed(2)+') scale('+p.sx.toFixed(3)+' '+p.sy.toFixed(3)+')');
  yz(f.bas,'translate(0 '+p.by.toFixed(2)+') '+don_(f.bas,p.b));yz(f.aL,don_(f.aL,p.l));yz(f.aR,don_(f.aR,p.sg));if(f.go!==p.go){f.go=p.go;f.gol.style.opacity=p.go*.45;}}
 /* canlandırma: nesnenin sayılarını sn içinde hedefe götürür */
 function git(n,h,sn,ez){return new Promise(function(r){var b={},k;for(k in h)b[k]=n[k];akti.push({n:n,b:b,h:h,t:0,s:sn,ez:ez||yum,r:r});});}
 function yum(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
 function dus_(t){return t*t;}
 function zip(t){var c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);}
 function bek(sn){return git({a:0},{a:1},sn);}
 /* kar taneleri kürenin kendi koordinatında; yer çekimi kürenin açısına göre döner */
 var T=[];(function(){for(var i=0;i<230;i++){var x=(Math.random()*2-1)*215;T.push({x:x,y:Math.min(Math.sqrt((R-14)*(R-14)-x*x),yerY(x)+Math.random()*26),vx:0,vy:0,r:1.7+Math.random()*3,h:15+Math.random()*48,z:Math.random()*26,qx:0,qy:0,f:Math.random()*6.3,d:1});}})();
 function yerY(x){return 150+Math.abs(Math.sin(x*.013+1))*20+18;}
 function karAdim(dt){var a=aci*Math.PI/180,gx=Math.sin(a),gy=Math.cos(a),dik=Math.abs(aci%360)<1,hz=dik?1:6.5,ok=false;
  for(var i=0;i<T.length;i++){var p=T[i];if(i>=150*yogun&&dik&&p.d)continue;if(p.d){if(dik)continue;if(gy<.55)p.d=0;else continue;}
   /* düzelirken su karları her yere dağıtır */if(!dik&&aci>200){if(!p.qx){var qa=Math.random()*6.28,qr=Math.sqrt(Math.random())*(R-25);p.qx=Math.cos(qa)*qr;p.qy=Math.sin(qa)*qr*.85-35;}p.vx+=((p.qx-p.x)*2.4-p.vx)*Math.min(1,dt*3);p.vy+=((p.qy-p.y)*2.4-p.vy)*Math.min(1,dt*3);p.x+=p.vx*dt;p.y+=p.vy*dt;ok=true;continue;}p.qx=0;
   ok=true;var u=p.h*hz,sal=dik?Math.sin(saniye*1.1+p.f)*13:Math.sin(saniye*3+p.f)*30,k=Math.min(1,dt*(dik?1.6:3.2));
   p.vx+=(gx*u+gy*sal-p.vx)*k;p.vy+=(gy*u-gx*sal-p.vy)*k;p.x+=p.vx*dt;p.y+=p.vy*dt;
   var m=Math.sqrt(p.x*p.x+p.y*p.y),L=R-9-p.r;if(m>L){p.x*=L/m;p.y*=L/m;var q=(p.vx*p.x+p.vy*p.y)/(L*L);if(q>0){p.vx-=q*p.x;p.vy-=q*p.y;}}
   if(semsiye&&dik){var s=F.baba.p.x+semsiye.x,w=78;if(Math.abs(p.x-s)<w&&p.y>-128+Math.abs(p.x-s)*.45&&p.y<-90){p.vy=0;p.y-=p.vy*dt;p.vx+=(p.x<s?-1:1)*160*dt;p.y=-128+Math.abs(p.x-s)*.45;}}
   if(gy>.7&&p.y>yerY(p.x)+p.z){if(dik){if(yagdir){p.x=(Math.random()*2-1)*200;p.y=-Math.sqrt(R*R-p.x*p.x)+14;}else{p.d=1;p.vx=p.vy=0;}}else p.y=yerY(p.x)+p.z;}}
  return ok;}
 function karCiz(){var w=cv.width,k=w/740;cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,w,w);cx.setTransform(k,0,0,k,w/2,w/2);cx.fillStyle='#f6fafd';cx.globalAlpha=.92;cx.beginPath();for(var i=0;i<T.length;i++){var p=T[i];cx.moveTo(p.x+p.r,p.y);cx.arc(p.x,p.y,p.r,0,6.3);}cx.fill();
  if(serp.length){cx.beginPath();serp.forEach(function(p){cx.moveTo(p.x+p.r,p.y);cx.arc(p.x,p.y,p.r,0,6.3);});cx.fill();}}
 var serp=[];function serpis(x,y,n){for(var i=0;i<n;i++)serp.push({x:x+(Math.random()-.5)*50,y:y+(Math.random()-.5)*90,vx:(Math.random()-.5)*170,vy:-40-Math.random()*70,r:1.6+Math.random()*2.4});}
 var son=0;function kare(t){if(olu)return;if(!kok.isConnected){sil();return;}requestAnimationFrame(kare);var dt=Math.min(.05,son?(t-son)/1000:0);son=t;if(!dt)return;if(window.__kureHiz)dt*=window.__kureHiz;var L=Math.max(1,Math.round(dt/.034));dt/=L;while(L--)adim(dt);}
 function adim(dt){saniye+=dt;
  for(var i=0;i<akti.length;i++){var a=akti[i];a.t+=dt;var v=Math.min(1,a.t/a.s),e=a.ez(v);for(var k in a.h)a.n[k]=a.b[k]+(a.h[k]-a.b[k])*e;if(v>=1){akti.splice(i--,1);a.r();}}
  PR.forEach(function(n){if(n.uc)n.uc();pciz(n);});if(esas)esas(dt);for(var f in F)ciz(F[f]);don.style.transform='rotate('+aci.toFixed(2)+'deg)';
  kar=karAdim(dt);serp=serp.filter(function(p){p.vy+=170*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.y<190;});karCiz();}
 function soz(f,t){var y=f===F.cocuk?-296:f===F.anne?-262:-284,w=t.length*13+30,x=f===F.baba?26:f===F.anne?-26:0;f.elde.insertAdjacentHTML('beforeend','<g class="sz" transform="translate(0 '+y+') scale('+(1/f.p.sx).toFixed(2)+') translate(0 '+-y+')"><rect x="'+(x-w/2)+'" y="'+(y-32)+'" width="'+w+'" height="36" rx="18" fill="#fffdf7"/><path d="M'+(x*.4-7)+' '+(y+2)+'l6 13 9-13z" fill="#fffdf7"/><text x="'+x+'" y="'+(y-7)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#33302b" font-family="system-ui,sans-serif">'+t+'</text></g>');}
 function sus(f){var s=f.elde.querySelector('.sz');if(s)s.remove();}

 /* sahneye konup x,y,r,k sayılarıyla oynatılan parça */
 var PR=[];function parca(yer,html,n){var g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=html;yer.appendChild(g);n.g=g;n.k=n.k===undefined?1:n.k;n.r=n.r||0;PR.push(n);pciz(n);return n;}
 function pciz(n){yz(n.g,'translate('+n.x.toFixed(1)+' '+n.y.toFixed(1)+') rotate('+n.r.toFixed(1)+') scale('+n.k.toFixed(3)+')');if(n.o!==undefined)n.g.style.opacity=n.o;}
 function pat(n){n.g.remove();PR=PR.filter(function(q){return q!==n;});}
 /* yay çizerek uçar */
 function ucur(n,x,y,h,sn){var a={t:0},x0=n.x,y0=n.y;n.uc=function(){n.x=x0+(x-x0)*a.t;n.y=y0+(y-y0)*a.t-4*h*a.t*(1-a.t);n.r+=4;};return git(a,{t:1},sn,duz).then(function(){n.uc=null;n.x=x;n.y=y;});}
 function duz(t){return t;}
 async function gul(L,kac){var S=L.map(function(f){return f.p.sy;});L.forEach(function(f){agiz(f,1);});for(var i=0;i<kac;i++){await Promise.all(L.map(function(f,j){return git(f.p,{sy:S[j]*(i%2?1:.965),r:(i+j)%2?2.5:-2.5},.19);}));}L.forEach(function(f,j){git(f.p,{sy:S[j],r:0},.2);agiz(f,0);});}
 /* penguen paytak paytak yürür */
 async function paytak(n,x,sn){var m=Math.max(2,Math.round(sn/.26)),x0=n.x;for(var i=1;i<=m;i++)await git(n,{x:x0+(x-x0)*i/m,r:i<m?(i%2?7:-7):0},sn/m,duz);}

 /* ---- komiklikler ---- */
 var G={
  /* kartopu cama çarpar, atanın kafasına döner */
  kartopu:async function(){var b=F.baba,p=b.p,A=F.anne,C=F.cocuk;await bek(1.2);await git(p,{sy:.84,sg:14,l:-8},.6);await bek(.45);
   var TOP='<circle r="15" fill="#c3d5e6"/><circle cx="-1.500" cy="-1.500" r="13.500" fill="#f6fafd"/><path d="M-6 3q5 5 11 1" stroke="#c3d5e6" stroke-width="2" fill="none"/>';b.aR.insertAdjacentHTML('beforeend','<g class="tp" transform="translate(46 -46)">'+TOP+'</g>');
   await git(p,{sy:1,sg:-16},.45);soz(b,'Kartopu!');await git(p,{sg:-158,r:-5},.7);await bek(1.2);sus(b);await git(p,{sg:-120,r:5},.16);b.aR.querySelector('.tp').remove();
   var t=parca(ek2,TOP,{x:p.x+108,y:p.y-172});git(p,{sg:-16,r:0},.5);await ucur(t,196,-138,34,.62);cal(880);serpis(196,-120,14);t.g.firstChild.setAttribute('r',16);
   await git(t,{k:.86},.08);t.k=1;git(p,{b:5},.4);await ucur(t,p.x,p.y-276,58,1.25);pat(t);cal(190);serpis(p.x,p.y-250,30);agiz(b,1);p.b=0;
   b.ustu.innerHTML='<path d="M-45-226Q-52-240-40-252-38-272-18-274-4-288 14-277 34-276 38-256 52-244 45-226 34-216 24-226 12-214 0-225-14-213-24-226-36-217-45-226Z" fill="#f6fafd"/><path d="M-30-244q14-14 30-10M8-262q12 0 18 9" stroke="#c3d5e6" stroke-width="4" fill="none" stroke-linecap="round"/>';
   await git(p,{sy:.9,sx:1.04},.12);await git(p,{sy:1,sx:1},.25);await bek(.9);soz(b,'Kim attı onu?');await bek(3.4);sus(b);agiz(b,0);soz(C,'Sen attın!');await gul([A,C],12);await bek(.4);sus(C);
   for(var i=0;i<4;i++){serpis(p.x,p.y-250,9);await git(p,{b:i%2?9:-9},.17);}b.ustu.innerHTML='';await git(p,{b:0},.2);await bek(1);},
  /* penguen bereyi beğenir */
  penguen:async function(){var b=F.baba,p=b.p,A=F.anne,C=F.cocuk;await bek(1.2);soz(b,'Kafam üşüdü!');await bek(2.6);sus(b);git(p,{l:150,sg:-150},.6);await bek(.25);
   var h={x:0,y:-46,o:0},bg;b.ustu.innerHTML='<g class="b2">'+BERE2+'</g>';bg=b.ustu.firstChild;esas=function(){bg.setAttribute('transform','translate(0 '+h.y.toFixed(1)+')');bg.style.opacity=h.o;};git(h,{o:1},.35);await git(h,{y:0},.7);esas=null;cal(520);await git(p,{l:16,sg:-16},.5);await bek(.7);
   var n=parca(ek2,penguen(),{x:276,y:214});await paytak(n,-20,3.4);await bek(.7);agiz(A,1);agiz(C,1);
   /* sıçrar, bereyi kapar */
   await git(n,{y:108,x:-40},.34);bg.remove();b.ustu.innerHTML='';n.g.querySelector('.pb').innerHTML='<g transform="translate(-4 24) scale(.62 .5)">'+BERE2+'</g>';n.g.querySelector('.pb').setAttribute('transform','translate(0 12)');cal(740);await git(n,{y:214,x:-60},.34,dus_);await bek(.8);
   await paytak(n,-262,2.6);pat(n);agiz(b,1);git(p,{l:160,sg:-160},.5);soz(b,'Berem nerede?');await bek(1);await gul([A,C],10);sus(b);
   /* ağacın arkasından bakar */
   var q=parca(ek1,penguen(),{x:-262,y:112,k:.8});q.g.querySelector('.pb').innerHTML='<g transform="translate(-4 36) scale(.62 .5)">'+BERE2+'</g>';agiz(b,0);git(p,{l:16,sg:-16},.6);await git(q,{x:-200,r:6},.9);await bek(2);await git(q,{x:-266,r:0},.8);pat(q);await bek(.5);},
  /* hapşırık bütün karı havalandırır */
  hapsirik:async function(){var b=F.baba,p=b.p,A=F.anne,C=F.cocuk;await bek(2);soz(b,'Haa...');agiz(b,1);await git(p,{b:-7,by:-3,sy:1.02},.7);await bek(.8);sus(b);soz(b,'Haaaa...');await git(p,{b:-12,by:-5,sy:1.04},.7);await bek(1);sus(b);soz(b,'HAPŞUU!');cal(230);yogun=1.5;
   T.forEach(function(q){q.d=0;var u=Math.random();q.vx=(Math.random()-.35)*520;q.vy=-160-u*420;});git(p,{b:15,by:9,sy:.93},.16);
   var L=[[b,karli(52,262,-216,'b',99,140,-268,-1)],[A,karli(50,238,-190,'a',113,134,-246,-4)],[C,karli(46,192,-138,'c',100,116,-196,0)]].map(function(z){var g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','kdnY');g.innerHTML=z[1];g.style.opacity=0;z[0].e.appendChild(g);return {f:z[0],g:g,o:0};});
   esas=function(){L.forEach(function(q){q.g.style.opacity=q.o;});};await bek(.35);sus(b);L.forEach(function(q){git(q,{o:1},1.2);});await git(p,{b:0,by:0,sy:1},.6);agiz(b,0);await bek(1.6);soz(A,'Çok yaşa!');await bek(2.6);sus(A);
   for(var k=2;k>=0;k--){var f=L[k];for(var i=0;i<4;i++){serpis(f.f.p.x,f.f.p.y-110,12);if(i===1)git(f,{o:0},.4);await git(f.f.p,{r:i%2?5:-5},.15);}await git(f.f.p,{r:0},.15);}
   esas=null;soz(b,'Siz de görün!');await bek(1.9);await gul([A,C],8);sus(b);await bek(.8);},
  /* üçü birden kar meleği yapar: yere yatınca küreye yukarıdan bakarız. İki melek, bir penguen */
  melek:async function(){var b=F.baba,A=F.anne,C=F.cocuk,U=[b,A,C];await bek(1.2);soz(b,'Kar meleği yapalım!');await bek(3.4);sus(b);U.forEach(function(f){agiz(f,1);git(f.p,{sy:.94},.3);});await bek(.4);
   var z=parca(ek1,'<rect x="-280" y="-280" width="560" height="560" fill="#cfdde9"/><g class="iz"></g>',{x:0,y:0,o:0}),iz=z.g.querySelector('.iz'),v={k:1,y:0,o:0};
   iz.innerHTML='<g transform="translate(-138 118) scale(2.4)">'+IZ+'</g><g transform="translate(138 118) scale(1.95 2.1)">'+MELEK+'</g><g transform="translate(0 196) scale(1.12 1.25)">'+MELEK+'</g>';
   esas=function(){iz.setAttribute('transform','translate(0 '+v.y.toFixed(1)+') scale('+v.k.toFixed(3)+')');iz.style.opacity=v.o;};esas();
   U.forEach(function(f){f.p.go=0;});git(z,{o:1},1.6);git(b.p,{x:-134,y:124,sy:1},1.4);git(A.p,{x:134,y:124,sy:1},1.4);await git(C.p,{x:0,y:176,sy:1},1.4);git(v,{o:1},3.4);
   for(var i=0;i<8;i++){U.forEach(function(f){serpis(f.p.x+(i%2?-70:70),f.p.y-90,3);});await Promise.all(U.map(function(f){return git(f.p,{l:i%2?48:140,sg:i%2?-48:-140},.42);}));}
   /* kalkıp izlerine bakarlar */
   git(v,{k:.62,y:-66},1.5);[[b,-96],[C,0],[A,96]].forEach(function(q){git(q[0].p,{x:q[1],y:206,sx:.52,sy:.52,l:16,sg:-16},1.5);agiz(q[0],0);});await bek(2.6);
   agiz(C,1);soz(C,'Baba, seninki penguen!');await bek(1.6);await gul([A,C],10);sus(C);agiz(b,1);soz(b,'Paytak melek!');await bek(2.6);sus(b);agiz(b,0);await bek(1);
   git(z,{o:0},1.6);U.forEach(function(f){git(f.p,{x:ILK[f===b?'baba':f===A?'anne':'cocuk'].x,y:f===C?192:172,sx:1,sy:1},1.6);});await bek(1.7);esas=null;pat(z);U.forEach(function(f){f.p.go=1;});await bek(.4);},
  /* Baba üşür, ötekiler kıpırdamaz */
  titre:async function(){var b=F.baba,p=b.p;await bek(2.2);agiz(b,1);await git(p,{l:-62,sg:62,by:7},.6);p.t=1.7;soz(b,'Brrr!');await bek(2.6);sus(b);await bek(1.6);soz(b,'Buz gibi!');await bek(2.8);sus(b);p.t=0;agiz(b,0);await git(p,{l:16,sg:-16,by:0},.6);},
  /* Baba yerinden kopar; küre düzelince kalkar, silkelenir */
  dus:async function(){var b=F.baba,p=b.p;await bek(1.1);await git(p,{y:-36,sy:.9,sx:1.04},.5);await git(p,{x:70,r:-80,y:176,sy:1,sx:1,l:40,sg:-120},.75,dus_);cal(170);serpis(-60,170,26);await git(p,{y:168},.12);await git(p,{y:176},.14);await bek(1);soz(b,'Ooof!');b.elde.querySelector('.sz').setAttribute('transform','rotate(80 0 -200) translate(-40 60)');await bek(1.9);sus(b);
   await git(p,{r:-42,x:0,l:60,sg:-70},.8);await bek(.4);await git(p,{r:6,x:-120,y:170,l:26,sg:-26,sy:.94},.8);await git(p,{r:0,sy:1},.25);p.go=1;await bek(.5);
   for(var i=0;i<6;i++){serpis(p.x,p.y-110,9);await git(p,{r:i%2?7:-7,l:i%2?70:30,sg:i%2?-30:-70,b:i%2?-8:8},.17);}await git(p,{r:0,l:16,sg:-16,b:0},.25);agiz(b,0);await yuru(b,-98,172,1.3);soz(b,'Bir şey olmadı!');await bek(2.6);sus(b);},
  /* Baba şemsiye açar, ötekiler kardan adam olur */
  semsiye:async function(){var b=F.baba,p=b.p,A=F.anne,C=F.cocuk;await bek(1.4);
   b.elde.innerHTML='<g transform="translate(-58 -96)">'+SEMSIYE+'</g>';var u=b.elde.querySelector('.smU'),s={k:.12};var es=function(){u.setAttribute('transform','translate(0 -140) scale('+s.k.toFixed(3)+' '+(.75+.25*s.k).toFixed(3)+') translate(0 140)');};esas=es;es();
   git(p,{l:26},.4);await git(s,{k:1},.7,zip);cal(520);semsiye={x:-58};yagdir=true;await bek(2.4);
   var K=[A,C].map(function(f){var g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','kdnY');g.innerHTML=KARDAN;f.e.appendChild(g);return {f:f,g:g,k:0,m:f===A?1.38:1.12,o:1};});
   esas=function(){es();K.forEach(function(q){q.g.setAttribute('transform','scale('+q.m+' '+(q.m*q.k).toFixed(3)+')');q.f.ic.style.opacity=q.o;});};
   K.forEach(function(q){git(q,{k:1},4.6).then(function(){return git(q,{o:0},.2);});});await bek(5.2);yagdir=false;
   agiz(b,1);soz(b,'Bir şey eksik!');await bek(2.6);sus(b);agiz(b,0);
   /* önce ortadaki, sonra yandaki */
   for(var i=0;i<2;i++){var q=K[1-i],f=q.f,hx=f.p.x-108;b.aR.insertAdjacentHTML('beforeend','<g class="hvE" transform="translate(46 -52) rotate(90)">'+HAVUC+'</g>');one(b);await yuru(b,hx,i?186:196,i?1.5:.9);await git(p,{sg:i?-108:-88},.6);await bek(.3);var h=b.aR.querySelector('.hvE');h.remove();q.g.insertAdjacentHTML('beforeend','<g transform="translate(2 -98)">'+HAVUC+'</g>');cal(660);await git(p,{sg:-16},.4);await bek(.5);}
   await yuru(b,-98,172,2.1);agiz(b,1);soz(b,'Çok güzel oldunuz!');b0();await bek(3.2);sus(b);agiz(b,0);
   K.forEach(function(q){q.o=1;serpis(q.f.p.x,q.f.p.y-90,46);agiz(q.f,1);git(q,{k:0},.45);});cal(300);await bek(.6);[A,C].forEach(function(f){git(f.p,{r:5},.14).then(function(){return git(f.p,{r:-5},.2);}).then(function(){return git(f.p,{r:0},.16);});});await bek(1.6);
   semsiye=null;await git(s,{k:.12},.5);esas=null;b.elde.innerHTML='';agiz(A,0);agiz(C,0);await git(p,{l:16},.4);yogun=1;},
  /* anne ile baba onu sarıp sarmalar: yalnız gözler kalır */
  ninja:async function(){var b=F.baba,A=F.anne,C=F.cocuk;await bek(1.6);agiz(A,1);soz(A,'Üşüme!');await bek(1.9);sus(A);agiz(A,0);
   await Promise.all([yuru(b,-72,180,.7),yuru(A,74,180,.7)]);
   async function giy(yer,html,dx,dy,f,h){yer.insertAdjacentHTML('beforeend','<g class="yeni">'+html+'</g>');var g=yer.lastChild,s={x:dx,y:dy,k:.5};g.classList.remove('yeni');esas=function(){g.setAttribute('transform','translate('+s.x.toFixed(1)+' '+s.y.toFixed(1)+') scale('+s.k.toFixed(3)+')');};esas();git(f.p,h,.45);await git(s,{x:0,y:0,k:1},.95);esas=null;g.removeAttribute('transform');cal(440);C.p.sy=.95;git(C.p,{sy:1},.3);await git(f.p,{l:f===b?16:12,sg:f===b?-16:-12},.4);await bek(.35);}
   await giy(C.mont,MONT,-60,-30,b,{sg:-70});[C.aL,C.aR].forEach(function(e){e.style.display='none';});await giy(C.ustu,ATKI,70,-20,A,{l:74});await giy(C.ustu,BERE,-50,-60,b,{sg:-110});
   await Promise.all([yuru(b,-98,172,.7),yuru(A,98,172,.7)]);await bek(1);
   for(var i=0;i<2;i++){await git(C.p,{b:i?0:9},.35);await bek(.5);await git(C.p,{b:i?0:-9},.35);await bek(.4);}
   soz(C,'Ben ninjayım!');await git(C.p,{y:172},.22);await git(C.p,{y:192},.22,dus_);await bek(3.4);sus(C);await bek(2.5);
   var z={o:1};esas=function(){C.mont.style.opacity=C.ustu.style.opacity=z.o;};await git(z,{o:0},.8);esas=null;C.mont.innerHTML=C.ustu.innerHTML='';C.mont.style.opacity=C.ustu.style.opacity='';[C.aL,C.aR].forEach(function(e){e.style.display='';});}
 };
 function one(f){f.e.parentNode.appendChild(f.e);}
 function cal(f){ton(f,0,.25,.05,'triangle');ton(f*1.5,.05,.25,.03,'triangle');}
 async function yuru(f,x,y,sn){var n=Math.max(2,Math.round(sn/.22)),p=f.p,x0=p.x,y0=p.y;for(var i=1;i<=n;i++)await git(p,{x:x0+(x-x0)*i/n,y:y0+(y-y0)*i/n-(i<n&&i%2?5:0),r:i<n?(i%2?3:-3):0},sn/n,function(t){return t;});p.y=y;}
 /* küreyi yavaşça ters çevir, düzelt */
 async function cevir(gag){if(mesgul||olu)return false;mesgul=true;sesKur();if(gag===undefined)gag=OYUN[say()%OYUN.length];kok.classList.add('don');yogun=gag==='semsiye'?1.6:1;yagdir=false;ezgi();
  if(az()){T.forEach(function(p){p.y=-R*.7+Math.random()*250;p.x*=.7;p.d=0;});if(gag==='dus')gag='';}
  else{var n={a:0},b=F.baba.p,kop=gag==='dus',v={k:0};
   if(kop){/* baş aşağı olunca kafa üstü alttaki cama düşer, yapışır; küre düzelince camda asılı kalır */
    esas=function(){aci=n.a;};one(F.baba);
    git(n,{a:180},2.2);await bek(1.35);agiz(F.baba,1);b.go=0;git(b,{l:158,sg:-158},.5);await git(b,{x:-24,y:12},.75,dus_);cal(150);await git(b,{y:-58,sy:.76,sx:1.14},.13);await git(b,{y:-46,sy:.81,sx:1.1},.25);await bek(1.2);await git(n,{a:360},2.4);}
   else{esas=function(){aci=n.a;};await git(n,{a:180},2);await bek(.8);await git(n,{a:360},2.1);}
   esas=null;aci=0;}
  T.forEach(function(p){if(!p.d){p.vx*=.3;p.vy*=.3;}});kok.classList.remove('don');
  if(gag&&G[gag])await G[gag]();else await bek(2.5);
  yagdir=false;b0();sifir();mesgul=false;if(o.bitti)o.bitti(gag);return true;}
 function sil(){olu=true;removeEventListener('resize',boy);akti=[];if(kok.parentNode)kok.remove();}
 sifir();requestAnimationFrame(kare);
 return {el:kok,cevir:cevir,sil:sil,boy:boy,mesgul:function(){return mesgul;},yagiyor:function(){return !!kar;},adim:adim};
}
/* tam ekran küre */
var E=null;
function ac(gag){if(E)return;sesKur();E=document.createElement('div');E.id='kureP';E.innerHTML='<button class="kapa" type="button">Kapat ✕</button><button class="kcev" type="button" aria-label="Kar küresini nazikçe çevir"></button><p role="status">Dokun, nazikçe çevir</p>';document.body.appendChild(E);var es=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
 var y=E.querySelector('p'),k=kur(E.querySelector('.kcev'),{bitti:function(){if(E)y.style.opacity=1;}});
 E.querySelector('.kcev').onclick=function(){if(k.mesgul())return;y.style.opacity=0;k.cevir(gag);};
 function git(){if(!E)return;k.sil();E.remove();E=null;document.documentElement.style.overflow=es;removeEventListener('keydown',tus);}
 function tus(e){if(e.key==='Escape')git();}addEventListener('keydown',tus);E.querySelector('.kapa').onclick=git;}
/* sayfalardaki küçük küre: durağan resim, dokununca büyüğü açılır */
function kucuk(){return '<button class="kurek" type="button" aria-label="Kar küresi"><svg viewBox="-280 -280 560 640">'+ARKA+[[98,172,anne],[-98,172,baba],[2,192,cocuk]].map(function(a){return '<g transform="translate('+a[0]+' '+a[1]+')">'+a[2]()+'</g>';}).join('')+ON+'</svg></button>';}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.kurek');if(b)ac();});
['a1','a2','b1','b2','c1','c2'].forEach(function(a){new Image().src=res(a);});
window.KURE={kur:kur,ac:ac,kucuk:kucuk,OYUN:OYUN,ses:sesKur};
var s=document.createElement('style');s.textContent='.kure{position:relative;width:100%;aspect-ratio:1/1;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}.kure .kr{position:absolute;inset:0;transform-origin:50% 50%;will-change:transform}.kure svg,.kure canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}'+
'#kureP{position:fixed;inset:0;z-index:9000;background:linear-gradient(#273659,#4a4668 70%,#5b4b62);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-family:system-ui,-apple-system,sans-serif;touch-action:manipulation}#kureP .kcev{border:0;padding:0;background:none;width:min(98vw,84vh,820px);cursor:pointer;border-radius:50%}#kureP p{margin:0;color:#fff;font-size:clamp(20px,2.8vw,28px);font-weight:800;transition:opacity .5s}#kureP .kapa{position:absolute;z-index:2;top:calc(12px + env(safe-area-inset-top));right:14px;border:0;border-radius:22px;min-height:44px;padding:10px 18px;font:800 17px system-ui,sans-serif;background:#e9e7e2;color:#33302b;cursor:pointer}#kureP button:focus-visible{outline:4px solid #f0b23c}'+
'.kurek{border:0;padding:0;background:none;width:84px;height:96px;cursor:pointer;vertical-align:middle;-webkit-tap-highlight-color:transparent}.kurek svg{width:100%;height:100%;display:block}.kurek:focus-visible{outline:4px solid #f0b23c;border-radius:20px}';document.head.appendChild(s);
})();
