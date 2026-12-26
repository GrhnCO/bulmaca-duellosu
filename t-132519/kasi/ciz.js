/* Kaşı Kaşı: çizimler. Yüzler (img/) aynada görünür; sırt, saç, eller, oda ve kaşıntı cini kodla çizilir.
   Kişinin yerel ölçüsü: (0,0) minderde oturduğu nokta, yukarısı eksi. */
'use strict';
var TAU=Math.PI*2;
function kl(v,a,b){return v<a?a:v>b?b:v;}
function kar(a,b,t){return a+(b-a)*t;}
function rast(s){return function(){s=(s*16807)%2147483647;return s/2147483647;};}
function yr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function dag(c,x0,y0,x1,y1,r){var g=c.createLinearGradient(x0,y0,x1,y1);r.forEach(function(k,i){g.addColorStop(i/(r.length-1),k);});return g;}
function leke(c,x,y,rx,ry,renk,a){c.save();c.globalAlpha=a;c.translate(x,y);c.scale(1,ry/rx);var g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,renk);g.addColorStop(1,renk+'00');c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();c.restore();}
/* iki ucu yuvarlak, yandan ışık alan uzuv */
function uzuv(c,x1,y1,x2,y2,w1,w2,r){var a=Math.atan2(y2-y1,x2-x1),nx=Math.sin(a),ny=-Math.cos(a);if(nx>0){nx=-nx;ny=-ny;}var w=Math.max(w1,w2)/2,mx=(x1+x2)/2,my=(y1+y2)/2;
 c.fillStyle=dag(c,mx+nx*w,my+ny*w,mx-nx*w,my-ny*w,[r[1],r[0],r[1],r[2]]);c.beginPath();c.arc(x1,y1,w1/2,a+Math.PI/2,a-Math.PI/2);c.arc(x2,y2,w2/2,a-Math.PI/2,a+Math.PI/2);c.closePath();c.fill();}

/* sh omuz, ws bel, hp kalça yarı genişliği; h gövde; bas baş merkezi (boyundan yukarı); z ekrandaki büyüklük */
var KISI={
 cocuk:{ad:'Tofita-san',sh:138,ws:116,hp:128,h:322,ny:34,bas:112,z:1.16,boy:600,sb:46,ust:['#c0673f','#a9552f','#7a3a1e'],alt:['#5a6b86','#435370','#2a364c'],ten:['#f4c6a2','#e2a67e','#b87b55'],serit:1,yuz:{w:268,h:486,g:[86,206,178,203],gr:[25,20],a:[136,279],aw:46,t:'#e6a883'}},
 anne:{ad:'Anne',sh:158,ws:122,hp:150,h:372,ny:36,bas:92,z:1.04,boy:640,sb:92,ust:['#c8413f','#ab2f31','#761c22'],alt:['#4f5563','#3a404d','#242933'],ten:['#e6b28c','#cf9068','#a0653f'],yuz:{w:440,h:402,g:[165,189,263,192],gr:[29,17],a:[206,291],aw:42,t:'#cf9270',kirpik:1}},
 baba:{ad:'Baba',sh:200,ws:166,hp:174,h:392,ny:58,bas:96,z:.97,boy:660,sb:46,ust:['#59626a','#444c53','#2b3136'],alt:['#7a6a52','#5f5240','#3f3629'],ten:['#eebf9c','#d79b75','#a66f4c'],yuz:{w:350,h:402,g:[127,185,228,186],gr:[29,20],a:[180,302],aw:42,t:'#cb9071',sakal:1}}
};
/* sırttaki yer: u -1..1 (sol-sağ), v 0..1 (ense-bel) */
function sirtXY(ad,u,v){var K=KISI[ad];return[u*kar(K.sh,K.ws,Math.min(1,v*1.3))*.86,-K.h+K.sb+v*(K.h-40-K.sb)];}
function sirtUV(ad,x,y){var K=KISI[ad],v=(y+K.h-K.sb)/(K.h-40-K.sb);return[x/(kar(K.sh,K.ws,kl(v*1.3,0,1))*.86),v];}
var BOLGE=[null,[-.56,.2],[.56,.2],[0,.5],[-.54,.82],[.54,.82]];

function govdeYolu(c,K){var h=K.h,s=K.sh,w=K.ws,p=K.hp,n=K.ny;c.beginPath();c.moveTo(-n,-h-6);c.bezierCurveTo(-n-10,-h+16,-s*.62,-h+16,-s*.86,-h+34);c.bezierCurveTo(-s*1.06,-h+50,-s*1.05,-h+96,-s*.95,-h+128);c.bezierCurveTo(-w*1.02,-h*.46,-w,-h*.34,-p,-16);c.quadraticCurveTo(-p,6,-p*.8,8);c.quadraticCurveTo(0,20,p*.8,8);c.quadraticCurveTo(p,6,p,-16);c.bezierCurveTo(w,-h*.34,w*1.02,-h*.46,s*.95,-h+128);c.bezierCurveTo(s*1.05,-h+96,s*1.06,-h+50,s*.86,-h+34);c.bezierCurveTo(s*.62,-h+16,n+10,-h+16,n,-h-6);c.quadraticCurveTo(0,-h+16,-n,-h-6);c.closePath();}
function govdeCiz(c,ad){
 var K=KISI[ad],h=K.h,s=K.sh,w=K.ws,p=K.hp,i,j;
 leke(c,0,34,p*2.15,34,'#1c1612',.5);
 /* bağdaş: iki diz yanda */c.fillStyle=K.alt[2];c.beginPath();c.ellipse(0,20,p*1.1,26,0,0,TAU);c.fill();
 [-1,1].forEach(function(q){c.save();c.scale(q,1);c.fillStyle=dag(c,0,-70,0,44,K.alt);c.beginPath();c.moveTo(p*.3,-50);c.bezierCurveTo(p*1.1,-66,p*1.75,-54,p*1.92,-16);c.bezierCurveTo(p*2,16,p*1.72,34,p*1.3,36);c.lineTo(0,38);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=3;c.beginPath();c.moveTo(p*1.06,-40);c.quadraticCurveTo(p*1.36,-18,p*1.4,12);c.moveTo(p*.98,12);c.quadraticCurveTo(p*1.3,20,p*1.62,10);c.stroke();c.restore();});
 /* kollar: dirsekler dışarıda, eller önde */
 [-1,1].forEach(function(q){var ox=q*(s-18),oy=-h+78,dx=q*(s+34),dy=-h*.34,ex=q*(p*.72),ey=-h*.12,k=ad==='baba'?66:ad==='anne'?50:52;
  uzuv(c,dx,dy,ex,ey,k*.82,k*.7,K.serit?['#e6dcc6','#cfc3a8','#a29577']:K.ten);
  if(K.serit){uzuv(c,ox,oy,dx,dy,k*.95,k*.84,['#e6dcc6','#cfc3a8','#a29577']);c.save();c.strokeStyle='#9a6a42';c.lineWidth=5;for(i=.56;i<1;i+=.13){var X=kar(ox,dx,i),Y=kar(oy,dy,i);c.beginPath();c.moveTo(X-23,Y+7*q);c.quadraticCurveTo(X,Y+9,X+23,Y-7*q);c.stroke();}c.restore();}
  else uzuv(c,ox,oy,dx,dy,k*.95,k*.84,K.ten);
  var m=.54;uzuv(c,ox,oy,kar(ox,dx,m),kar(oy,dy,m),k*1.24,k*1.3,K.ust);
  c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=2.5;var mx=kar(ox,dx,m+.12),my=kar(oy,dy,m+.12);c.beginPath();c.moveTo(mx-k*.58,my+7*q);c.quadraticCurveTo(mx,my+k*.16,mx+k*.58,my-7*q);c.stroke();});
 /* boyun */
 uzuv(c,0,-h-40,0,-h+10,K.ny*2-4,K.ny*2+6,K.ten);leke(c,0,-h-14,K.ny*1.1,26,'#5e3218',.4);
 /* tişört */
 govdeYolu(c,K);c.fillStyle=dag(c,-s,0,s,0,[K.ust[2],K.ust[1],K.ust[0],K.ust[0],K.ust[1],K.ust[2]]);c.fill();
 c.save();c.clip();
 var R=rast(ad.length*37+11);
 for(i=0;i<520;i++){c.fillStyle=i%2?'rgba(255,255,255,.035)':'rgba(0,0,0,.04)';c.fillRect((R()-.5)*s*2.1,-R()*h,2+R()*14,1.4);}
 leke(c,-s*.46,-h*.7,s*.42,h*.2,'#ffffff',.10);leke(c,s*.46,-h*.7,s*.42,h*.2,'#ffffff',.10);
 leke(c,-s*.3,-h*.56,s*.3,h*.1,K.ust[2],.55);leke(c,s*.3,-h*.56,s*.3,h*.1,K.ust[2],.55);
 leke(c,0,-h*.5,s*.13,h*.46,K.ust[2],.75);leke(c,0,0,p*1.1,60,'#1a1210',.45);
 c.lineCap='round';c.lineWidth=4;
 [[-.94,-.62,-.6,-.52,-.36,-.56],[.94,-.62,.6,-.5,.4,-.55],[-.8,-.3,-.4,-.2,-.05,-.24],[.8,-.27,.44,-.16,.1,-.2],[-.82,-.13,-.4,-.06,0,-.1],[.84,-.12,.5,-.04,.2,-.07]].forEach(function(q){c.strokeStyle='rgba(20,10,6,.2)';c.beginPath();c.moveTo(q[0]*w,q[1]*h);c.quadraticCurveTo(q[2]*w,q[3]*h,q[4]*w,q[5]*h);c.stroke();c.strokeStyle='rgba(255,255,255,.07)';c.beginPath();c.moveTo(q[0]*w,q[1]*h+5);c.quadraticCurveTo(q[2]*w,q[3]*h+5,q[4]*w,q[5]*h+5);c.stroke();});
 c.restore();
 /* yaka, etek dikişi */
 c.strokeStyle=K.serit?'#ddd2ba':K.ust[2];c.lineWidth=K.serit?6:8;c.beginPath();c.moveTo(-K.ny-2,-h-3);c.quadraticCurveTo(0,-h+20,K.ny+2,-h-3);c.stroke();
 if(K.serit){c.strokeStyle=K.ust[2];c.lineWidth=5;c.beginPath();c.moveTo(-K.ny-7,-h+3);c.quadraticCurveTo(0,-h+28,K.ny+7,-h+3);c.stroke();}
 c.strokeStyle='rgba(0,0,0,.24)';c.lineWidth=2.5;c.setLineDash([9,6]);c.beginPath();c.moveTo(-p*.94,-8);c.quadraticCurveTo(0,5,p*.94,-8);c.stroke();c.setLineDash([]);
}
/* saç lülesi: kökten uca incelen, kıvrık */
function lule(c,x,y,a,l,w,kiv,renk){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=renk;c.beginPath();c.moveTo(-w/2,0);c.bezierCurveTo(-w*.7,l*.4,-w*.2+kiv*.5,l*.8,kiv,l);c.bezierCurveTo(w*.5+kiv*.7,l*.75,w*.75,l*.35,w/2,0);c.closePath();c.fill();c.restore();}
function bukle(c,x,y,a,r,w,renk,parlak){c.save();c.translate(x,y);c.rotate(a);c.lineCap='round';[[w,renk],[w*.34,parlak]].forEach(function(k,i){c.strokeStyle=k[1];c.lineWidth=k[0];c.beginPath();c.moveTo(-r*.9,r*.25-i*w*.12);c.bezierCurveTo(-r*.5,-r*.75-i*w*.12,r*.5,-r*.7-i*w*.12,r*.75,r*.12);c.quadraticCurveTo(r*.8,r*.6,r*.35,r*.5);c.stroke();});c.restore();}
function dalga(c,x,y,l,w,fz,sal,r){var i,n=12,A=[],B=[];for(i=0;i<=n;i++){var t=i/n,ww=w*(1-.72*t*t)/2,xx=x+Math.sin(t*5.2+fz)*sal*(.25+t)+t*sal*.2;A.push([xx-ww,y+l*t]);B.unshift([xx+ww,y+l*t]);}c.fillStyle=dag(c,x-w,0,x+w,0,[r[2],r[0],r[1],r[2]]);c.beginPath();A.concat(B).forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);});c.closePath();c.fill();c.strokeStyle='rgba(20,10,6,.35)';c.lineWidth=1.6;c.beginPath();for(i=0;i<n;i++){t=i/n;xx=x+Math.sin(t*5.2+fz)*sal*(.25+t)+t*sal*.2;i?c.lineTo(xx,y+l*t):c.moveTo(xx,y);}c.stroke();}
function basCiz(c,ad){/* (0,0) boynun dibi */
 var K=KISI[ad],cy=-K.bas,R=rast(91),i;
 function kulak(q,x,y,r,rr){c.save();c.translate(q*x,y);c.scale(q,1);c.fillStyle=dag(c,-r,0,r,0,[K.ten[1],K.ten[0],K.ten[1]]);c.beginPath();c.ellipse(0,0,r,rr,.2,0,TAU);c.fill();c.strokeStyle=K.ten[2];c.lineWidth=3;c.beginPath();c.arc(-2,0,r*.62,-1.7,1.2);c.stroke();c.restore();}
 if(ad==='cocuk'){
  kulak(-1,112,cy+22,20,30);kulak(1,112,cy+22,20,30);
  leke(c,0,cy+84,64,26,K.ten[1],1);c.fillStyle=K.ten[1];c.beginPath();c.ellipse(0,cy+66,72,46,0,0,TAU);c.fill();
  c.fillStyle=dag(c,-110,cy-110,110,cy+80,['#584232','#3b2a1f','#231811']);c.beginPath();c.moveTo(-108,cy+30);c.bezierCurveTo(-134,cy-70,-70,cy-128,0,cy-126);c.bezierCurveTo(70,cy-128,134,cy-70,108,cy+30);c.bezierCurveTo(100,cy+82,60,cy+94,0,cy+96);c.bezierCurveTo(-60,cy+94,-100,cy+82,-108,cy+30);c.fill();
  var rk=['#2c1f16','#4a3527','#5b4433','#382820','#6a5140'];
  var hk=['#33251b','#3b2b20','#443226','#4c392b','#3f2e22'],t,a,rr,x,y,q;
  function tutam(x,y,a,l,w,kv,k){lule(c,x,y,a,l,w,kv,k);c.save();c.translate(x,y);c.rotate(a);c.strokeStyle='rgba(150,116,90,.3)';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(-w*.12,l*.12);c.quadraticCurveTo(-w*.2,l*.5,kv*.62,l*.8);c.moveTo(w*.18,l*.16);c.quadraticCurveTo(w*.2,l*.45,kv*.7,l*.74);c.stroke();c.restore();}
  for(i=0;i<13;i++)tutam(-76+i*12.7,cy+58-Math.abs(i-6)*3,(R()-.5)*.5,34+R()*12,24,(R()-.5)*26,hk[i%5]);
  for(i=0;i<96;i++){t=i/96;rr=(1-t)*96;a=R()*TAU;x=Math.cos(a)*rr;y=cy-24+Math.sin(a)*rr*.94;tutam(x*.86,y,a-Math.PI/2+.75+(R()-.5)*.7,38+R()*18*(1-t*.4),27+R()*9,(R()<.5?-1:1)*(8+R()*14),hk[(R()*5)|0]);}
  leke(c,-34,cy-60,56,34,'#a98560',.26);
 }else if(ad==='baba'){
  kulak(-1,97,cy+16,18,31);kulak(1,97,cy+16,18,31);
  [-1,1].forEach(function(q){c.strokeStyle='#3b3d40';c.lineWidth=4.5;c.beginPath();c.arc(q*98,cy+54,9,0,TAU);c.stroke();c.fillStyle='#9a9891';c.beginPath();c.ellipse(q*66,cy+66,20,34,q*.5,0,TAU);c.fill();});
  c.fillStyle=dag(c,-94,cy-60,94,cy+60,['#f3cbaa','#e6b08a','#c88d67','#a76f4b']);c.beginPath();c.moveTo(-62,cy+100);c.bezierCurveTo(-92,cy+60,-104,cy-20,-88,cy-62);c.bezierCurveTo(-66,cy-122,66,cy-122,88,cy-62);c.bezierCurveTo(104,cy-20,92,cy+60,62,cy+100);c.closePath();c.fill();
  leke(c,0,cy+36,92,62,'#6d5a4d',.3);leke(c,-32,cy-62,44,28,'#fff4e4',.75);
  c.strokeStyle='rgba(140,84,52,.6)';c.lineWidth=4;c.lineCap='round';[[82,38],[94,34]].forEach(function(q){c.beginPath();c.moveTo(-q[1],cy+q[0]);c.quadraticCurveTo(0,cy+q[0]+12,q[1],cy+q[0]);c.stroke();});
 }else{
  var r=['#5a4032','#46301f','#2c1d15'],q,x;
  for(i=0;i<9;i++)dalga(c,-88+i*22,cy-10+Math.abs(i-4)*4,164+(i%2)*16-Math.abs(i-4)*4,46,i*1.7,13,r);
  c.fillStyle=dag(c,-100,cy-100,100,cy+60,['#775542','#533a2c','#2c1d15']);c.beginPath();c.moveTo(-104,cy+60);c.bezierCurveTo(-122,cy-50,-76,cy-116,0,cy-114);c.bezierCurveTo(76,cy-116,122,cy-50,104,cy+60);c.bezierCurveTo(60,cy+96,-60,cy+96,-104,cy+60);c.fill();
  for(i=0;i<13;i++){t=(i-6)/6;c.strokeStyle=i%2?'rgba(24,14,9,.45)':'rgba(170,124,94,.35)';c.lineWidth=3+R()*3;c.beginPath();c.moveTo(12+t*8,cy-112+Math.abs(t)*3);c.bezierCurveTo(t*78,cy-86,t*112,cy-20,t*96,cy+74);c.stroke();}
  function tel(x,yb,ln,w,ds,k){var A=[],B=[],n=18,j;for(j=0;j<=n;j++){var f=j/n,X=x*Math.sin(Math.min(1,f*2.1)*Math.PI/2)*(1+f*.1)+Math.sin(f*7+ds)*12*Math.max(0,f-.25)*1.5,g=w*Math.min(1,.2+f*2.4)*(1-.75*f*f)/2;A.push([X-g,yb+f*ln]);B.unshift([X+g,yb+f*ln]);}c.fillStyle=k;c.beginPath();A.concat(B).forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);});c.fill();c.strokeStyle='rgba(158,118,92,.28)';c.lineWidth=2;c.beginPath();for(j=2;j<n-2;j++){f=j/n;X=x*Math.sin(Math.min(1,f*2.1)*Math.PI/2)*(1+f*.1)+Math.sin(f*7+ds)*12*Math.max(0,f-.25)*1.5-w*.14*Math.min(1,.2+f*2.4);j>2?c.lineTo(X,yb+f*ln):c.moveTo(X,yb+f*ln);}c.stroke();}
  for(i=0;i<26;i++){q=(i*7)%26;t=(q-12.5)/12.5;tel(t*98,cy-112+t*t*4,244+R()*24-Math.abs(t)*20,34+R()*10,q*.55+R()*.5,['#43301f','#4d382a','#3a291e','#563f30'][i%4]);}
  leke(c,-36,cy-58,50,26,'#c79b7c',.3);
 }
}

/* ---- aynadaki yüz: resim + kodla ifade ---- */
function yuzCiz(c,ad,im,f,t){/* resim ölçüsünde */
 var Y=KISI[ad].yuz,g=Y.g,i;c.drawImage(im,0,0,Y.w,Y.h);
 function ten(x,y,rx,ry){c.save();c.translate(x,y);c.scale(1,ry/rx);var q=c.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,Y.t);q.addColorStop(.72,Y.t);q.addColorStop(1,Y.t+'00');c.fillStyle=q;c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();c.restore();}
 c.lineCap='round';c.lineJoin='round';
 var goz=f==='oh'||f==='eri'?'kapali':f==='gul'?'gulen':f==='hayir'?'kisik':'';
 if(goz)for(i=0;i<2;i++){var x=g[i*2],y=g[i*2+1],rx=Y.gr[0],ry=Y.gr[1];
  if(goz==='kisik'&&i===1)continue;
  ten(x,y,rx*1.28,ry*1.3);c.strokeStyle='#3a2318';c.lineWidth=5;c.beginPath();
  if(goz==='gulen'){c.moveTo(x-rx*.8,y+6);c.quadraticCurveTo(x,y-ry*1.15,x+rx*.8,y+6);}else if(goz==='kisik'){c.moveTo(x-rx*.8,y-7);c.lineTo(x+rx*.7,y+1);c.lineTo(x-rx*.7,y+9);}
  else{c.moveTo(x-rx*.8,y);c.quadraticCurveTo(x,y+ry*.95,x+rx*.8,y);}c.stroke();
  if(Y.kirpik&&goz==='kapali'){c.lineWidth=3;c.beginPath();for(var k=-2;k<=2;k++){c.moveTo(x+k*rx*.32,y+ry*.45-Math.abs(k)*2.4);c.lineTo(x+k*rx*.42,y+ry*.45+8-Math.abs(k)*2);}c.stroke();}}
 if(f==='oh'||f==='eri'||f==='gul'){var ya=(g[1]+Y.a[1])/2+4;leke(c,g[0]-14,ya,32,20,'#e0564a',.42);leke(c,g[2]+14,ya,32,20,'#e0564a',.42);}
 var ax=Y.a[0],ay=Y.a[1],w=Y.aw;
 if(f==='not'||f==='merak')return;
 if(!Y.sakal)ten(ax,ay-1,w*1.32,w*.5);
 function acik(ww,hh,dil){c.fillStyle='#5b1a1c';c.beginPath();c.moveTo(ax-ww,ay-hh*.35);c.quadraticCurveTo(ax,ay-hh*.12,ax+ww,ay-hh*.35);c.bezierCurveTo(ax+ww*.9,ay+hh,ax-ww*.9,ay+hh,ax-ww,ay-hh*.35);c.closePath();c.fill();c.save();c.clip();c.fillStyle='#f6efe2';c.fillRect(ax-ww,ay-hh*.5,ww*2,hh*.42);if(dil){c.fillStyle='#c9595b';c.beginPath();c.ellipse(ax,ay+hh*.66,ww*.6,hh*.4,0,0,TAU);c.fill();}c.restore();c.beginPath();c.moveTo(ax-ww,ay-hh*.35);c.quadraticCurveTo(ax,ay-hh*.12,ax+ww,ay-hh*.35);c.bezierCurveTo(ax+ww*.9,ay+hh,ax-ww*.9,ay+hh,ax-ww,ay-hh*.35);c.closePath();c.strokeStyle=Y.sakal?'#4a2b22':'#a34d42';c.lineWidth=4;c.stroke();}
 if(f==='gul')acik(w*.92,w*.95+Math.sin(t*9)*3,1);
 else if(f==='oh'){acik(w*.66,w*.74,1);}
 else if(f==='eri'){c.strokeStyle='#7c3128';c.lineWidth=5;c.beginPath();c.moveTo(ax-w*.9,ay-8);c.quadraticCurveTo(ax,ay+w*.56,ax+w*.9,ay-8);c.stroke();c.fillStyle='#cf6462';c.beginPath();c.ellipse(ax+w*.3,ay+w*.36,11,14,-.2,0,TAU);c.fill();c.stroke();}
 else if(f==='sas'){c.fillStyle='#5b1a1c';c.beginPath();c.ellipse(ax,ay+3,w*.36,w*.44,0,0,TAU);c.fill();c.strokeStyle=Y.sakal?'#4a2b22':'#a34d42';c.lineWidth=4;c.stroke();}
 else if(f==='hayir'){c.strokeStyle='#6d2c24';c.lineWidth=Y.sakal?8:6;c.beginPath();c.moveTo(ax-w*.8,ay+4);c.bezierCurveTo(ax-w*.45,ay-15,ax-w*.25,ay+17,ax+w*.05,ay+1);c.bezierCurveTo(ax+w*.3,ay-13,ax+w*.55,ay+13,ax+w*.8,ay-2);c.stroke();}
}

/* ---- eller ve kaşıma araçları: (0,0) kaşıyan uç, kol aşağı gider ---- */
var ELLER={cocuk:{k:.74,ten:KISI.cocuk.ten,kol:['#e6dcc6','#cfc3a8','#a29577'],serit:1},anne:{k:.92,ten:KISI.anne.ten,oje:'#b3343c'},baba:{k:1.14,ten:KISI.baba.ten,kil:1}};
function elCiz(c,ad,t,oyn){/* parmaklar kaşırken sırayla kıvrılır */
 var E=ELLER[ad],k=E.k,i;c.save();c.scale(k,k);
 var kol=E.kol||E.ten;uzuv(c,8,150,60,620,62,104,kol);
 if(E.serit){c.strokeStyle='#9a6a42';c.lineWidth=7;for(i=0;i<8;i++){var y=196+i*44,x=8+(y-150)*.11,w=32+i*2.6;c.beginPath();c.moveTo(x-w,y+4);c.quadraticCurveTo(x,y+15,x+w,y-4);c.stroke();}c.fillStyle='#cfc3a8';yr(c,-26,150,70,22,9);c.fill();uzuv(c,4,108,7,150,54,52,E.ten);}
 if(E.kil){c.strokeStyle='rgba(70,44,30,.5)';c.lineWidth=2;c.beginPath();for(i=0;i<26;i++){y=190+i*15;x=10+(y-150)*.11+((i*37)%50-25);c.moveTo(x,y);c.lineTo(x+4,y+11);}c.stroke();}
 /* başparmak */uzuv(c,-24,96,-58,58,27,20,E.ten);
 c.fillStyle=dag(c,-46,60,46,120,E.ten);c.beginPath();c.moveTo(-34,142);c.bezierCurveTo(-54,100,-50,58,-34,48);c.quadraticCurveTo(4,34,44,54);c.bezierCurveTo(54,84,44,120,36,142);c.closePath();c.fill();
 [[-33,46,-37,2],[-10,38,-11,-12],[14,40,16,-10],[37,52,41,8]].forEach(function(p,i){var b=oyn?Math.sin(t*22+i*1.1)*7*oyn:0,ox=p[0],oy=p[1],ux=p[2],uy=p[3]+b+7;uzuv(c,ox,oy+12,(ox+ux)/2-1,(oy+uy)/2,23,21,E.ten);uzuv(c,(ox+ux)/2-1,(oy+uy)/2,ux,uy,21,16,E.ten);
  c.strokeStyle='rgba(120,66,40,.45)';c.lineWidth=2;c.beginPath();c.moveTo(ox-7,oy+8);c.quadraticCurveTo(ox,oy+3,ox+7,oy+8);c.stroke();
  c.fillStyle=E.oje||'#f8dcc8';c.beginPath();c.ellipse(ux,uy-3,5.6,7.4,0,0,TAU);c.fill();});
 c.restore();}
function yumrukCiz(c,ad){/* sapı tutan el; (0,0) avuç */var E=ELLER[ad],k=E.k,i;c.save();c.scale(k,k);var kol=E.kol||E.ten;uzuv(c,10,40,62,480,58,100,kol);if(E.serit){c.strokeStyle='#9a6a42';c.lineWidth=7;for(i=0;i<9;i++){var y=80+i*42,x=12+(y-40)*.11,w=30+i*2.6;c.beginPath();c.moveTo(x-w,y+4);c.quadraticCurveTo(x,y+15,x+w,y-4);c.stroke();}}
 c.fillStyle=dag(c,-42,-34,42,40,E.ten);yr(c,-40,-36,82,84,30);c.fill();for(i=0;i<4;i++){uzuv(c,-24,-24+i*19,26,-26+i*19,20,20,E.ten);c.fillStyle=E.oje||'#f8dcc8';c.beginPath();c.ellipse(-28,-24+i*19,5,5.6,0,0,TAU);c.fill();}uzuv(c,34,22,-6,-42,25,20,E.ten);c.restore();}
var ARAC={
 el:{ad:'El',r:1,g:0},
 tahta:{ad:'Tahta kaşıyıcı',g:1,ciz:function(c){uzuv(c,0,60,14,330,17,22,['#dba768','#b9803f','#7f5325']);c.fillStyle=dag(c,-34,0,34,60,['#e2b479','#c08947','#8a5a28']);yr(c,-32,22,64,46,18);c.fill();for(var i=0;i<5;i++)uzuv(c,-25+i*12.5,34,-28+i*14,2+(i===0||i===4?8:0),12,9,['#e2b479','#c08947','#8a5a28']);}},
 firca:{ad:'Saç fırçası',g:2,ciz:function(c){uzuv(c,0,70,14,330,20,25,['#4f8a86','#35696a','#1f4446']);c.strokeStyle='#26282b';c.lineWidth=2.6;c.beginPath();for(var i=-4;i<=4;i++){c.moveTo(i*8,26);c.lineTo(i*8.6,-4+Math.abs(i)*1.4);}c.stroke();c.fillStyle=dag(c,-46,20,46,70,['#5c9b96','#3d7576','#23494b']);c.beginPath();c.ellipse(0,46,46,30,0,0,TAU);c.fill();}},
 tuy:{ad:'Gıdık tüyü',g:3,tuy:1,ciz:function(c,t){c.save();c.rotate(Math.sin(t*5)*.09);uzuv(c,-6,20,14,330,5,8,['#f3ecdc','#cfc5ae','#968a70']);c.fillStyle=dag(c,-40,0,40,160,['#e9a13b','#cf6a35','#8d3b3a']);c.beginPath();c.moveTo(-12,-6);c.bezierCurveTo(-64,50,-44,140,2,176);c.bezierCurveTo(56,140,46,40,-12,-6);c.fill();c.strokeStyle='rgba(255,240,214,.6)';c.lineWidth=2;c.beginPath();c.moveTo(-12,-4);c.quadraticCurveTo(-4,90,3,176);for(var i=0;i<8;i++){c.moveTo(-7+i*1.2,30+i*18);c.lineTo(-34+i,16+i*20);c.moveTo(-7+i*1.2,30+i*18);c.lineTo(26,14+i*20);}c.stroke();c.restore();}},
 dino:{ad:'Dinozor pençesi',g:5,eldiven:1,ciz:function(c,t,o){var r=['#7fa454','#5b7f3a','#3a5524'];uzuv(c,8,120,60,600,84,128,r);c.fillStyle='#46662c';for(var i=0;i<7;i++){c.beginPath();c.ellipse(4+i*7+((i*13)%26-13),190+i*52,15,11,.4,0,TAU);c.fill();}c.fillStyle=dag(c,-60,50,60,140,r);c.beginPath();c.ellipse(4,98,60,56,0,0,TAU);c.fill();[[-40,62,-46,16],[2,48,2,2],[42,62,50,16]].forEach(function(p,i){var b=o?Math.sin(t*22+i*1.4)*7*o:0;uzuv(c,p[0],p[1]+16,p[2],p[3]+b+16,38,30,r);c.fillStyle='#efe4c8';c.beginPath();c.moveTo(p[2]-11,p[3]+b+10);c.quadraticCurveTo(p[2]-4,p[3]+b-16,p[2]+3,p[3]+b-22);c.quadraticCurveTo(p[2]+12,p[3]+b-6,p[2]+11,p[3]+b+10);c.closePath();c.fill();});}},
 robot:{ad:'Robot el',g:7,eldiven:1,ciz:function(c,t,o){var r=['#e4e7e8','#b4bbbf','#767f85'],q=['#e58a3c','#c26a22','#834310'];uzuv(c,8,130,60,600,58,92,r);for(var i=0;i<7;i++){c.fillStyle='rgba(50,58,64,.5)';yr(c,-24+i*6,170+i*48,66+i*4,7,3);c.fill();}uzuv(c,-22,128,38,128,40,40,q);c.fillStyle=dag(c,-46,40,46,120,r);yr(c,-44,46,92,72,20);c.fill();c.fillStyle='#2f6d78';c.beginPath();c.arc(2,82,15,0,TAU);c.fill();c.fillStyle='#8fc7cb';c.beginPath();c.arc(-3,77,5,0,TAU);c.fill();[[-34,50,-42,8],[2,44,2,-4],[38,50,46,8]].forEach(function(p,i){var b=o?Math.sin(t*26+i*2)*8*o:0;uzuv(c,p[0],p[1],p[2]-2,(p[1]+p[3])/2+b,22,20,r);uzuv(c,p[2]-2,(p[1]+p[3])/2+b,p[2],p[3]+b+6,18,11,q);});}}
};
var ARAC_SIRA=['el','tahta','firca','tuy','dino','robot'];
function aracCiz(c,arac,kim,t,oyn){var A=ARAC[arac];if(!A.ciz)return elCiz(c,kim,t,oyn);var k=A.eldiven?Math.max(.8,ELLER[kim].k):1;c.save();c.scale(k,k);A.ciz(c,t,oyn);if(!A.eldiven){c.translate(13,300);c.scale(1/k,1/k);yumrukCiz(c,kim);}c.restore();}

/* ---- kaşıntı cini ---- */
function cinCiz(c,x,y,r,t,mod){c.save();c.translate(x,y);var i,k=mod==='kos'?Math.sin(t*12)*.25:0;
 c.strokeStyle='#3f2f5c';c.lineWidth=r*.14;c.lineCap='round';c.beginPath();c.moveTo(-r*.35,r*.7);c.lineTo(-r*(.4+k),r*1.15);c.lineTo(-r*(.62+k),r*1.15);c.moveTo(r*.35,r*.7);c.lineTo(r*(.4+k),r*1.15);c.lineTo(r*(.62+k),r*1.15);c.stroke();
 c.fillStyle='#5f4a86';c.beginPath();for(i=0;i<=44;i++){var a=i/44*TAU,q=r*(i%2?1.02:.84)+Math.sin(t*4+i)*r*.02;c.lineTo(Math.cos(a)*q,Math.sin(a)*q);}c.fill();
 var g=c.createRadialGradient(-r*.3,-r*.4,0,0,0,r);g.addColorStop(0,'#a48ccb');g.addColorStop(.7,'#7a62a6');g.addColorStop(1,'#5f4a86');c.fillStyle=g;c.beginPath();c.arc(0,0,r*.86,0,TAU);c.fill();
 c.strokeStyle='#3f2f5c';c.lineWidth=r*.09;c.beginPath();c.moveTo(-r*.25,-r*.8);c.quadraticCurveTo(-r*.5,-r*1.3,-r*.72,-r*1.22);c.moveTo(r*.25,-r*.8);c.quadraticCurveTo(r*.5,-r*1.3,r*.72,-r*1.22);c.stroke();
 [-1,1].forEach(function(s){c.fillStyle='#fbf6ea';c.beginPath();c.ellipse(s*r*.3,-r*.14,r*.25,r*.3,0,0,TAU);c.fill();c.fillStyle='#221a33';c.beginPath();c.arc(s*r*.3+Math.sin(t*1.7)*r*.07,-r*.1,r*.12,0,TAU);c.fill();});
 c.fillStyle='#3a1f38';c.beginPath();c.arc(0,r*.24,r*.3,0,Math.PI);c.closePath();c.fill();c.fillStyle='#fbf6ea';c.fillRect(-r*.08,r*.24,r*.15,r*.12);c.restore();}

/* ---- oda ---- */
function odaCiz(c,W,H,yer,ay){/* yer: zeminin başladığı y; ay: aynanın yeri */
 var u=Math.min(W,H)/700,i,x;
 c.fillStyle=dag(c,0,0,W,yer,['#6f8f86','#5f8078','#54736c']);c.fillRect(0,0,W,yer);
 c.fillStyle='rgba(255,255,255,.035)';for(x=0;x<W;x+=56*u)c.fillRect(x,0,28*u,yer);
 /* pencere: akşamüstü */
 var pw=230*u,ph=250*u,px=ay.dik?-60*u:W*.02+20*u,py=ay.dik?yer-ph-150*u:70*u;
 c.fillStyle='#e9dfca';c.fillRect(px-14*u,py-14*u,pw+28*u,ph+28*u);c.fillStyle=dag(c,0,py,0,py+ph,['#8aa3b3','#c7b7a4','#d6a67a']);c.fillRect(px,py,pw,ph);
 c.fillStyle='#6d6f78';var R=rast(5);for(x=0;x<pw;x+=38*u){var h=(50+R()*80)*u;c.fillRect(px+x,py+ph-h,Math.min(34*u,pw-x),h);}c.fillStyle='#e8c98c';for(i=0;i<6;i++)[0,1].forEach(function(j){if((i+j)%2)c.fillRect(px+(i*38+8+j*12)*u,py+ph-(20+j*18+i%3*6)*u,6*u,8*u);});
 c.fillStyle='#e9dfca';c.fillRect(px+pw/2-5*u,py,10*u,ph);c.fillRect(px,py+ph*.42,pw,9*u);
 [-1,1].forEach(function(s){var ex=s<0?px-34*u:px+pw-18*u;c.fillStyle=dag(c,ex,0,ex+54*u,0,['#a8653b','#c98452','#98572f','#bd7846']);c.beginPath();c.moveTo(ex,py-34*u);c.lineTo(ex+54*u,py-34*u);c.quadraticCurveTo(ex+44*u,py+ph*.6,ex+52*u,py+ph+70*u);c.lineTo(ex+2*u,py+ph+70*u);c.closePath();c.fill();});
 c.strokeStyle='#4a3423';c.lineWidth=8*u;c.lineCap='round';c.beginPath();c.moveTo(px-50*u,py-34*u);c.lineTo(px+pw+50*u,py-34*u);c.stroke();
 /* süpürgelik, parke */
 c.fillStyle='#e9dfca';c.fillRect(0,yer-22*u,W,22*u);c.fillStyle='rgba(60,40,24,.3)';c.fillRect(0,yer-3*u,W,3*u);
 c.fillStyle=dag(c,0,yer,0,H,['#8d6343','#a97a54']);c.fillRect(0,yer,W,H-yer);c.strokeStyle='rgba(60,34,18,.35)';c.lineWidth=2*u;for(i=1;i<7;i++){var y=yer+(H-yer)*Math.pow(i/7,1.5);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
 for(i=-8;i<=8;i++){c.beginPath();c.moveTo(W/2+i*W*.07,yer);c.lineTo(W/2+i*W*.17,H);c.stroke();}
}
function haliCiz(c,x,y,rx,ry){[['#7c3b34',1],['#d9b87c',.93],['#8d4740',.88],['#d9b87c',.62],['#35595a',.58]].forEach(function(q){c.fillStyle=q[0];c.beginPath();c.ellipse(x,y,rx*q[1],ry*q[1],0,0,TAU);c.fill();});c.fillStyle='#d9b87c';for(var i=0;i<26;i++){var a=i/26*TAU;c.beginPath();c.ellipse(x+Math.cos(a)*rx*.75,y+Math.sin(a)*ry*.75,rx*.026,ry*.05,0,0,TAU);c.fill();}}
