/* Koşu oyunu: çizimler. Kişilerin yüzü animasyon karelerinden (img/), gövde, sokak, araba ve levhalar kodla çizilir. */
'use strict';
var TAU=Math.PI*2;
var TABELA=window.KOSU_TABELA||['KÂŞİFLER EVİ'];
function kl(v,a,b){return v<a?a:v>b?b:v;}
function kar(a,b,t){return a+(b-a)*t;}
function yum(t){t=kl(t,0,1);return t*t*(3-2*t);}
function rast(s){return function(){s=(s*16807)%2147483647;return s/2147483647;};}
function yr(c,x,y,w,h,r){c.beginPath();if(typeof r==='number')r=[r,r,r,r];c.moveTo(x+r[0],y);c.arcTo(x+w,y,x+w,y+h,r[1]);c.arcTo(x+w,y+h,x,y+h,r[2]);c.arcTo(x,y+h,x,y,r[3]);c.arcTo(x,y,x+w,y,r[0]);c.closePath();}
function cok(c,p){c.beginPath();for(var i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[i],p[i+1]);c.closePath();}
function golge(c,x,y,rx,ry,a){c.save();c.globalAlpha=a;c.translate(x,y);c.scale(1,ry/rx);var g=c.createRadialGradient(0,0,rx*.2,0,0,rx);g.addColorStop(0,'#15181c');g.addColorStop(1,'rgba(21,24,28,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();c.restore();}

/* ---- kişiler ---- */
var KISI={
 cocuk:{bacak:41,baldir:40,bw:[18,15,12],kalca:0,govde:64,gw:[46,46],kol:27,onkol:25,kw:[17,15,12],basK:.40,boyun:[86,190],ayak:23,mont:1,etek:7,
  ust:['#f7cf3e','#e2ad14','#a67806'],alt:['#5f7d6b','#486453','#2c4034'],sort:1,ten:['#f6c9a4','#e3a77c','#b67a52'],kolust:1,el:['#f6c9a4','#e3a77c','#b67a52'],elR:6.5,ayakk:['#5c6063','#34383b','#1b1d1f'],bag:'#f07a22'},
 anne:{bacak:66,baldir:66,bw:[21,15,11],kalca:0,govde:82,gw:[46,50],kol:40,onkol:37,kw:[17,14,11],basK:.375,boyun:[108,222],ayak:27,
  ust:['#d9414a','#b32632','#741320'],alt:['#56708f','#3a5070','#223149'],sort:1,ten:['#f3c8a6','#dca37a','#ab7550'],kolust:1,el:['#f3c8a6','#dca37a','#ab7550'],elR:7.5,ayakk:['#7a5238','#54351f','#2e1b0e'],etek:16,atki:['#e8dcc6','#cdbd9f','#94866b']},
 baba:{bacak:69,baldir:69,bw:[25,18,14],kalca:0,govde:92,gw:[62,50],kol:44,onkol:41,kw:[22,18,14],basK:.365,boyun:[92,234],ayak:31,
  ust:['#4a4d50','#2c2e30','#141516'],alt:['#4d5563','#343b47','#1b2028'],sort:1,ten:['#efc3a0','#d99f78','#a5714d'],kolust:1,el:['#efc3a0','#d99f78','#a5714d'],elR:9.5,ayakk:['#5a5d62','#2c2e32','#131416'],fermuar:'#8b3346'}
};
function uzuv(c,x1,y1,x2,y2,w1,w2,r){
 var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;if(nx>0||(nx===0&&ny>0)){nx=-nx;ny=-ny;}
 var w=Math.max(w1,w2)/2,mx=(x1+x2)/2,my=(y1+y2)/2,g=c.createLinearGradient(mx+nx*w,my+ny*w,mx-nx*w,my-ny*w);
 g.addColorStop(0,r[1]);g.addColorStop(.3,r[0]);g.addColorStop(.62,r[1]);g.addColorStop(1,r[2]);
 var a=Math.atan2(dy,dx);c.fillStyle=g;c.beginPath();c.arc(x1,y1,w1/2,a+Math.PI/2,a-Math.PI/2);c.arc(x2,y2,w2/2,a-Math.PI/2,a+Math.PI/2);c.closePath();c.fill();
}
function ucu(x,y,a,l){return[x+Math.sin(a)*l,y+Math.cos(a)*l];}
function kure(c,x,y,r,k){var g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,k[0]);g.addColorStop(.6,k[1]);g.addColorStop(1,k[2]);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}
function ayakCiz(c,K,x,y,a){var L=K.ayak,h=L*.42;c.save();c.translate(x,y);c.rotate(-a);var g=c.createLinearGradient(0,-h*.6,0,h*.7);g.addColorStop(0,K.ayakk[0]);g.addColorStop(.5,K.ayakk[1]);g.addColorStop(1,K.ayakk[2]);c.fillStyle=g;
 c.beginPath();c.moveTo(-L*.3,-h*.55);c.quadraticCurveTo(-L*.42,h*.2,-L*.34,h*.6);c.lineTo(L*.7,h*.6);c.quadraticCurveTo(L*.78,-h*.05,L*.36,-h*.2);c.quadraticCurveTo(L*.15,-h*.35,L*.12,-h*.6);c.closePath();c.fill();
 if(K.bag){c.strokeStyle=K.bag;c.lineWidth=1.8;c.lineCap='round';c.beginPath();for(var i=0;i<3;i++){c.moveTo(L*(.1+i*.12),-h*(.5-i*.13));c.lineTo(L*(.2+i*.13),-h*(.1-i*.1));}c.moveTo(-L*.3,-h*.6);c.lineTo(-L*.36,-h*.1);c.stroke();}
 c.fillStyle=K.bag?'#6b7073':'#d9d6cd';yr(c,-L*.36,h*.5,L*1.09,h*.22,h*.1);c.fill();c.restore();}
function bacakCiz(c,K,hx,hy,th,kn){
 var d=ucu(hx,hy,th,K.bacak),b=ucu(d[0],d[1],th-kn,K.baldir);
 if(K.sort<1){var s=ucu(hx,hy,th,K.bacak*K.sort);
  uzuv(c,d[0],d[1],b[0],b[1],K.bw[1],K.bw[2],K.ten);uzuv(c,s[0],s[1],d[0],d[1],K.bw[1]+1,K.bw[1],K.ten);
  var k=ucu(d[0],d[1],th-kn,K.baldir*.3);ayakCiz(c,K,b[0],b[1],th-kn);uzuv(c,k[0],k[1],b[0],b[1],K.bw[1]+1.5,K.bw[2]+1,K.corap);
  uzuv(c,hx,hy,s[0],s[1],K.bw[0]+3,K.bw[0]+5,K.alt);
 }else{ayakCiz(c,K,b[0],b[1],th-kn);uzuv(c,d[0],d[1],b[0],b[1],K.bw[1]+1,K.bw[2]+3,K.alt);uzuv(c,hx,hy,d[0],d[1],K.bw[0],K.bw[1]+1,K.alt);}
}
function kolCiz(c,K,x,y,a,dir){
 var d=ucu(x,y,a,K.kol),e=ucu(d[0],d[1],a+dir,K.onkol);
 if(K.kolust<1){uzuv(c,d[0],d[1],e[0],e[1],K.kw[1],K.kw[2],K.ten);var s=ucu(x,y,a,K.kol*.75);uzuv(c,s[0],s[1],d[0],d[1],K.kw[1],K.kw[1],K.ten);uzuv(c,x,y,s[0],s[1],K.kw[0]+1,K.kw[0]+4,K.ust);
  var m=ucu(d[0],d[1],a+dir,K.onkol*.78);uzuv(c,m[0],m[1],e[0],e[1],K.kw[2]+3,K.kw[2]+4,K.el);c.save();c.translate(e[0],e[1]);c.rotate(-(a+dir));kure(c,0,3,K.elR,K.el);uzuv(c,3,2,8,-1,5,4,K.el);c.strokeStyle='rgba(60,64,60,.35)';c.lineWidth=1;c.beginPath();c.moveTo(-3,5);c.lineTo(-3,11);c.moveTo(1,6);c.lineTo(1,12);c.stroke();c.restore();
 }else{kure(c,ucu(e[0],e[1],a+dir,4)[0],ucu(e[0],e[1],a+dir,4)[1],K.elR,K.el);uzuv(c,d[0],d[1],e[0],e[1],K.kw[1],K.kw[2],K.ust);uzuv(c,x,y,d[0],d[1],K.kw[0],K.kw[1],K.ust);
  if(K.mont){/* koldaki gri şerit, manşet */var q=ucu(x,y,a,K.kol*.62),nx=Math.cos(a)*K.kw[0]*.47,ny=-Math.sin(a)*K.kw[0]*.47;c.strokeStyle='#b9bfc3';c.lineWidth=4.5;c.lineCap='butt';c.beginPath();c.moveTo(q[0]-nx,q[1]-ny);c.lineTo(q[0]+nx,q[1]+ny);c.stroke();q=ucu(d[0],d[1],a+dir,K.onkol*.86);nx=Math.cos(a+dir)*K.kw[2]*.52;ny=-Math.sin(a+dir)*K.kw[2]*.52;c.strokeStyle='#b98a0c';c.lineWidth=1.6;c.beginPath();c.moveTo(q[0]-nx,q[1]-ny);c.lineTo(q[0]+nx,q[1]+ny);c.stroke();}}
 return e;
}
/* st: x,y (ayak), s ölçek, ph adım, amp 0-1.2, hava, egim, bas (resim), cevir, tut (el ele), otur, tasi, yuk (havada poz) */
/* sarı mont: önü açık, içinde gri astarlı yeşil kapüşonlu */
function montOn(c,g,w1,w2,et){
 /* montun kapüşonu (arkada) */c.fillStyle='#c99a10';c.beginPath();c.ellipse(-w1*.72,-g*.88,13,10,-.5,0,TAU);c.fill();c.fillStyle='#5a5d61';c.beginPath();c.ellipse(-w1*.62,-g*.93,9.5,6,-.45,0,TAU);c.fill();
 /* yeşil kapüşonlu */c.fillStyle='#4c6857';c.beginPath();c.moveTo(-w1*.12,-g*.98);c.lineTo(w1*.5,-g*.98);c.quadraticCurveTo(w1*.72,-g*.5,w1*.66,et);c.lineTo(w1*.2,et+2);c.quadraticCurveTo(w1*.28,-g*.5,-w1*.12,-g*.98);c.closePath();c.fill();
 c.fillStyle='#b9bdc0';cok(c,[-w1*.3,-g*1.01,w1*.18,-g*.72,w1*.52,-g*1.01]);c.fill();c.fillStyle='#4c9a70';cok(c,[-w1*.02,-g,w1*.17,-g*.84,w1*.34,-g]);c.fill();
 c.strokeStyle='#2f4338';c.lineWidth=1.4;c.beginPath();c.moveTo(w1*.2,-g*.72);c.quadraticCurveTo(w1*.46,-g*.3,w1*.44,et);c.stroke();
 /* montun kenarları, cep */c.strokeStyle='#a67806';c.lineWidth=2;c.beginPath();c.moveTo(-w1*.14,-g*.97);c.quadraticCurveTo(w1*.27,-g*.5,w1*.18,et+3);c.moveTo(w1*.52,-g*.97);c.quadraticCurveTo(w1*.74,-g*.5,w1*.68,et+1);c.stroke();
 c.strokeStyle='rgba(130,92,4,.75)';c.lineWidth=1.5;yr(c,-w2*.66,-g*.3,w2*.62,g*.26,3);c.stroke();c.beginPath();c.moveTo(-w2*.66,-g*.2);c.lineTo(-w2*.04,-g*.2);c.moveTo(-w2*.98,et-3);c.lineTo(w1*.16,et-1);c.stroke();}
function kisi(c,ad,st){
 var K=KISI[ad],amp=st.amp||0,ph=st.ph||0,i,B=[],p;
 for(i=0;i<2;i++){p=ph+i*Math.PI;
  if(st.otur)B.push([1.25-i*.1,1.35]);
  else if(st.zip)B.push(i?[-.25,1.15]:[1.05,1.3]);
  else if(st.comel)B.push(i?[.15,1.75]:[1.45,1.5]);
  else B.push([amp*(.82*Math.sin(p)+.1)+(1-Math.min(1,amp))*(i?-.07:.07),amp*(.22+1.2*Math.max(0,Math.cos(p)))]);}
 var enalt=0;for(i=0;i<2;i++)enalt=Math.max(enalt,Math.cos(B[i][0])*K.bacak+Math.cos(B[i][0]-B[i][1])*K.baldir);
 if(st.otur)enalt=0;
 var hy=-(enalt+K.ayak*.25),eg=(st.egim||0)+amp*.13;
 c.save();c.translate(st.x,st.y-(st.hava||0));c.scale(st.ayna?-st.s:st.s,st.s);if(st.don)c.rotate(st.don);
 var kalcaY=hy,T=function(x,y){var co=Math.cos(eg),si=Math.sin(eg);return[x*co-y*si,x*si+y*co+kalcaY];};
 var om=T(0,-K.govde+K.kw[0]*.55),dg=K.gw[0]*.42;
 function kolA(j){p=ph+j*Math.PI;if(st.tut)return st.tut[j]!=null?[st.tut[j],0]:[-amp*.5*Math.sin(p),.3];
  if(st.sevin)return j?[2.35,.3]:[-2.35,-.3];
  if(st.tasi)return[1.15,1.55];if(st.otur)return[1.15+j*.12,.75];
  if(st.zip)return j?[2.2,.4]:[-.9,.5];if(st.comel)return[.9,.5];
  return[-amp*.95*Math.sin(p)+.03,.22+1.2*Math.min(1,amp)];}
 var a1=kolA(1),a0=kolA(0);
 kolCiz(c,K,om[0]+dg*.35,om[1]+1,a1[0],a1[1]);
 bacakCiz(c,K,2,kalcaY,B[1][0],B[1][1]);
 if(!st.onbacak)bacakCiz(c,K,-2,kalcaY,B[0][0],B[0][1]);
 /* gövde */
 c.save();c.translate(0,kalcaY);c.rotate(eg);var g=K.govde,w1=K.gw[0]/2,w2=K.gw[1]/2,et=K.etek||0,gr=c.createLinearGradient(-w1,-g*.3,w1,0);
 gr.addColorStop(0,K.ust[1]);gr.addColorStop(.3,K.ust[0]);gr.addColorStop(.62,K.ust[1]);gr.addColorStop(1,K.ust[2]);
 if(!et){c.fillStyle=K.alt[1];yr(c,-w2+2,-8,w2*2-4,16,7);c.fill();}
 c.fillStyle=gr;c.beginPath();c.moveTo(-w1*.45,-g);c.quadraticCurveTo(-w1*1.02,-g*.98,-w1,-g*.72);c.quadraticCurveTo(-w2*.86,-g*.35,-w2-et*.35,2+et);c.quadraticCurveTo(0,7+et,w2+et*.35,2+et);c.quadraticCurveTo(w2*.95,-g*.35,w1,-g*.74);c.quadraticCurveTo(w1*1.02,-g*.98,w1*.45,-g);c.closePath();c.fill();
 c.strokeStyle='rgba(0,0,0,.16)';c.lineWidth=1.6;c.beginPath();c.moveTo(-w2*.6,-g*.14);c.quadraticCurveTo(0,-g*.05,w2*.7,-g*.2);c.moveTo(-w1*.5,-g*.5);c.quadraticCurveTo(-w1*.1,-g*.4,w1*.3,-g*.46);c.stroke();
 if(K.fermuar){c.strokeStyle=K.fermuar;c.lineWidth=2;c.beginPath();c.moveTo(w1*.2,-g*.96);c.quadraticCurveTo(w1*.34,-g*.5,w2*.3,2);c.stroke();}
 if(K.mont)montOn(c,g,w1,w2,et);
 else if(et){c.strokeStyle='rgba(60,8,16,.6)';c.lineWidth=1.6;c.beginPath();c.moveTo(w1*.25,-g*.9);c.quadraticCurveTo(w1*.35,-g*.4,w2*.35,et);c.stroke();c.fillStyle='#3c0a12';yr(c,-w2*.93,-g*.34,w2*1.86,6,2);c.fill();}
 c.restore();
 /* baş */
 var im=RES[st.bas];
 function basCiz(){if(!im)return;var n=T(ad==='cocuk'?1.5:2,-K.govde+(ad==='cocuk'?7:9)),k=K.basK;c.save();c.translate(n[0],n[1]);c.rotate(eg*.45+(st.basDon||0));if(st.cevir)c.scale(-1,1);c.scale(k,k);c.drawImage(im,-K.boyun[0],-K.boyun[1]);c.restore();
  if(K.atki){uzuv(c,n[0]-15,n[1]+3,n[0]+15,n[1]+3,11,11,K.atki);uzuv(c,n[0]+9,n[1]+5,n[0]+14+eg*8-amp*20,n[1]+36-amp*12,10,8,K.atki);}}
 if(!st.bassiz)basCiz();
 if(st.onbacak)bacakCiz(c,K,-2,kalcaY,B[0][0],B[0][1]);
 kolCiz(c,K,om[0]-dg*.3,om[1]+2,a0[0],a0[1]);
 c.restore();
 return{omuz:[st.x+om[0]*st.s,st.y-(st.hava||0)+om[1]*st.s],basCiz:function(){c.save();c.translate(st.x,st.y-(st.hava||0));c.scale(st.s,st.s);basCiz();c.restore();}};
}

/* ---- önbellek ---- */
var CZ=1.7,_on={};
function onb(ad,w,h,f){if(!_on[ad]){var k=document.createElement('canvas');k.width=Math.ceil(w*CZ);k.height=Math.ceil(h*CZ);var c=k.getContext('2d');c.scale(CZ,CZ);f(c,w,h);_on[ad]={k:k,w:w,h:h};}return _on[ad];}
function koy(c,o,x,y,s){s=s||1;c.drawImage(o.k,x,y,o.w*s,o.h*s);}

/* ---- arabalar (yandan, sağa bakar) ---- */
var ARABA={
 taksi:{r:['#f2c94c','#dba21c','#8f640b'],tip:'sedan',taksi:1},
 bocek:{r:['#e5545a','#bd2830','#6c0f16'],tip:'bocek'},
 kamyonet:{r:['#f29a4a','#d8731c','#83400a'],tip:'kamyonet'},
 beyaz:{r:['#f0f1f0','#cdd1d3','#878d92'],tip:'hac'},
 lacivert:{r:['#5b6c85','#36465e','#1a2433'],tip:'sedan'},
 yesil:{r:['#7c9a86','#527060','#2b3f35'],tip:'hac'}
};
var GOVDE={
 sedan:{w:226,b:'M8,72 Q4,50 20,46 L58,41 Q80,14 104,12 L138,12 Q158,14 176,40 Q206,43 217,52 Q222,60 219,74 Z',c:'M68,40 Q86,19 106,17 L118,17 L118,40 Z M124,17 L137,17 Q152,19 166,40 L124,40 Z',t:[52,176]},
 hac:{w:206,b:'M8,74 Q3,44 14,36 Q24,12 52,10 L112,10 Q134,12 154,38 Q188,42 197,52 Q202,62 199,76 Z',c:'M26,36 Q34,17 54,16 L78,16 L78,38 L26,38 Z M84,16 L111,16 Q128,18 143,38 L84,38 Z',t:[46,160]},
 bocek:{w:196,b:'M6,74 Q2,48 26,40 Q46,8 92,8 Q128,8 146,38 Q184,42 190,62 L189,76 Z',c:'M44,38 Q58,15 86,14 L88,14 L88,38 Z M94,14 Q120,15 134,38 L94,38 Z',t:[44,152]},
 kamyonet:{w:252,b:'M6,72 L8,38 L94,38 L100,8 L146,6 Q160,8 176,36 L226,42 Q242,46 243,60 L242,76 Z',c:'M106,34 L110,13 L128,12 L128,34 Z M134,12 L145,12 Q154,14 166,34 L134,34 Z',t:[54,196]}
};
function arabaCiz(c,ad,x,y,s,yon,don,fren){
 var A=ARABA[ad],G=GOVDE[A.tip],o=onb('ar_'+ad,G.w+8,100,function(c){c.translate(4,0);var p=new Path2D(G.b),g=c.createLinearGradient(0,8,0,78);g.addColorStop(0,A.r[0]);g.addColorStop(.45,A.r[1]);g.addColorStop(.62,A.r[1]);g.addColorStop(1,A.r[2]);
  c.fillStyle='#14171a';yr(c,14,56,G.w-28,24,8);c.fill();
  c.fillStyle=g;c.fill(p);c.save();c.clip(p);c.fillStyle='rgba(255,255,255,.2)';c.fillRect(0,46,G.w,3);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(0,66,G.w,12);
  if(A.taksi){for(var i=0;i<30;i++){c.fillStyle=i%2?'#2a2c2e':'#d9b040';c.fillRect(i*9,53,9,5);}}c.restore();
  var g2=c.createLinearGradient(0,10,0,40);g2.addColorStop(0,'#8fa3ad');g2.addColorStop(1,'#33434c');c.fillStyle=g2;c.fill(new Path2D(G.c));
  c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.3;var m=G.w*.53;c.beginPath();c.moveTo(m,40);c.lineTo(m-1,70);c.stroke();c.fillStyle='rgba(20,20,20,.6)';yr(c,m-20,46,10,2.6,1);c.fill();yr(c,m+22,46,10,2.6,1);c.fill();
  if(A.tip==='kamyonet'){c.fillStyle='rgba(0,0,0,.3)';c.fillRect(10,38,84,3);c.fillStyle='#26292c';yr(c,G.w-14,58,12,16,4);c.fill();yr(c,2,60,10,14,3);c.fill();}
  if(A.taksi){c.fillStyle='#f4e7b0';yr(c,104,3,30,10,3);c.fill();c.fillStyle='#2a2c2e';c.font='bold 8px sans-serif';c.textAlign='center';c.fillText('TAKSİ',119,11);}
  c.fillStyle='#efe6c8';yr(c,G.w-20,50,13,8,4);c.fill();c.fillStyle='#8d2026';yr(c,7,50,8,9,3);c.fill();
  G.t.forEach(function(t){c.fillStyle='#0f1113';c.beginPath();c.arc(t,74,21,Math.PI,0);c.fill();});});
 golge(c,x,y+1,G.w*.56*s,9*s,.5);
 c.save();c.translate(x,y);c.scale(s*yon,s);c.translate(-G.w/2,-92);c.drawImage(o.k,-4,0,o.w,o.h);
 if(fren){c.fillStyle='#d8434a';yr(c,6,50,9,10,3);c.fill();}
 G.t.forEach(function(t){c.save();c.translate(t,75);c.fillStyle='#1b1d20';c.beginPath();c.arc(0,0,17,0,TAU);c.fill();c.fillStyle='#8d9397';c.beginPath();c.arc(0,0,10.5,0,TAU);c.fill();c.rotate(don);c.strokeStyle='#565c61';c.lineWidth=2.4;c.beginPath();for(var i=0;i<5;i++){c.moveTo(0,0);c.lineTo(Math.cos(i*TAU/5)*10,Math.sin(i*TAU/5)*10);}c.stroke();c.restore();});
 c.restore();
}

/* ---- arka plan ---- */
function agac(c,x,y,h,tur,R){
 c.strokeStyle='#4b423b';c.lineCap='round';
 function dal(x,y,a,l,w,n){var e=[x+Math.cos(a)*l,y+Math.sin(a)*l];c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(e[0],e[1]);c.stroke();if(n>0){var k=n>2?3:2;for(var i=0;i<k;i++)dal(e[0],e[1],a+(i-(k-1)/2)*(.55+R()*.25)+(R()-.5)*.2,l*(.66+R()*.12),w*.62,n-1);}else if(tur==='sonbahar'&&R()<.75){c.fillStyle=['#b58a3c','#a06a30','#c29b4a','#8f7f3f'][R()*4|0];c.globalAlpha=.8;c.beginPath();c.ellipse(e[0],e[1],5+R()*5,4+R()*4,R()*3,0,TAU);c.fill();c.globalAlpha=1;}}
 if(tur==='cam'){c.lineWidth=9;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);c.stroke();for(var i=0;i<9;i++){var yy=y-h*.22-i*h*.09,w=h*.3*(1-i/10);c.fillStyle=['#3a4c3f','#43574a','#334437'][i%3];c.beginPath();c.moveTo(x-w,yy+10);c.quadraticCurveTo(x-w*.4,yy+4,x,yy-h*.13);c.quadraticCurveTo(x+w*.4,yy+4,x+w,yy+10);for(var q=4;q>=-4;q--)c.lineTo(x+w*q/4.6,yy+(q%2?16:8));c.closePath();c.fill();}}
 else dal(x,y,-Math.PI/2,h*.3,12,5);
}
function pencere(c,x,y,w,h,cer){c.fillStyle=cer;c.fillRect(x-3,y-3,w+6,h+6);var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#98a4ab');g.addColorStop(1,'#77848c');c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle=cer;c.lineWidth=2;c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.stroke();}
function uzak(){return onb('uzak',1500,330,function(c,W,H){var R=rast(77),x=0;while(x<W-60){var w=110+R()*110,h=150+R()*165;w=Math.min(w,W-x);var k=['#b9bcbd','#c4bfb4','#a9afb4','#bfb5a6'][R()*4|0];c.fillStyle=k;c.fillRect(x,H-h,w,h);c.fillStyle='rgba(40,48,56,.16)';c.fillRect(x+w-14,H-h,14,h);
 for(var yy=H-h+16;yy<H;yy+=30)for(var xx=x+12;xx<x+w-26;xx+=30){c.fillStyle='#8b959c';c.fillRect(xx,yy,15,17);if((xx*7+yy|0)%5===0){c.fillStyle='#9c8f80';c.fillRect(xx-3,yy+17,21,5);}}x+=w+(R()<.4?26:0);}});}
var BOL={
 parmak:function(i){return onb('pr'+i,620,320,function(c,W,H){var R=rast(31+i*17);
  agac(c,120+R()*60,H-60,230,i%2?'sonbahar':'cam',R);agac(c,430+R()*70,H-60,240,i%3===1?'cam':'sonbahar',R);
  c.fillStyle='#6b7a68';c.fillRect(0,H-112,W,60);c.fillStyle='rgba(40,50,42,.5)';for(var q=0;q<70;q++){c.beginPath();c.arc(R()*W,H-112+R()*20,10+R()*8,0,TAU);c.fill();}
  c.strokeStyle='#3b4145';c.lineWidth=2.6;for(var x=5;x<W;x+=15){c.beginPath();c.moveTo(x,H-58);c.lineTo(x,H-168);c.stroke();cok(c,[x-3.2,H-166,x,H-177,x+3.2,H-166]);c.fillStyle='#23272a';c.fill();}
  c.lineWidth=5;c.beginPath();c.moveTo(0,H-156);c.lineTo(W,H-156);c.moveTo(0,H-72);c.lineTo(W,H-72);c.stroke();c.lineWidth=8;[4,310].forEach(function(x){c.beginPath();c.moveTo(x,H-50);c.lineTo(x,H-172);c.stroke();});
  var g=c.createLinearGradient(0,H-62,0,H);g.addColorStop(0,'#7b7f82');g.addColorStop(.12,'#5d6164');g.addColorStop(1,'#46494c');c.fillStyle=g;c.fillRect(0,H-60,W,60);
  for(q=0;q<40;q++){c.fillStyle='rgba(30,32,34,'+(.05+R()*.08)+')';c.fillRect(R()*W,H-58+R()*40,20+R()*50,2+R()*12);}});},
 tas:function(i){return onb('ts'+i,620,320,function(c,W,H){var R=rast(91+i*13);
  agac(c,170,H-70,240,'sonbahar',R);agac(c,470,H-70,250,i%2?'cam':'sonbahar',R);
  for(var q=0;q<420;q++){c.fillStyle=['#4d6242','#5b7349','#40533a','#6d7f4c','#7d7344'][R()*5|0];c.beginPath();c.ellipse(R()*W,H-118+R()*46+Math.sin(q)*3,6+R()*9,4+R()*6,R()*3,0,TAU);c.fill();}
  c.fillStyle='#7d776e';c.fillRect(0,H-76,W,76);for(var y=0;y<4;y++)for(var x=-20;x<W;){var w=26+R()*34;c.fillStyle=['#8f8980','#9a9287','#7f7b75','#8c7f72','#a09a90'][R()*5|0];yr(c,x+1.5,H-74+y*19,w-3,17,5);c.fill();x+=w;}
  for(q=0;q<60;q++){var xx=R()*W;c.fillStyle=['#566b45','#667d4d'][q%2];c.beginPath();c.ellipse(xx,H-74+R()*R()*40,6,4,R()*3,0,TAU);c.fill();}});},
 apt:function(i){return onb('ap'+i,620,320,function(c,W,H){var kol=[['#cfd0ce','#a5a8a8','#8b6f3a'],['#c9bfae','#a2988a','#f0eee6'],['#b7bdc1','#8f979c','#e9e9e6']][i%3];
  c.fillStyle=kol[0];c.fillRect(0,0,W,H);c.fillStyle=kol[1];c.fillRect(0,H-122,W,8);c.fillStyle='rgba(0,0,0,.08)';c.fillRect(W-22,0,22,H);
  for(var x=36;x<W-70;x+=98){pencere(c,x,26,54,70,kol[2]);pencere(c,x,130,54,56,kol[2]);if((x/98|0)%2){c.fillStyle=kol[1];c.fillRect(x-14,96,82,8);c.strokeStyle='#5a6064';c.lineWidth=2;for(var q=0;q<=8;q++){c.beginPath();c.moveTo(x-12+q*9.8,96);c.lineTo(x-12+q*9.8,68);c.stroke();}c.beginPath();c.moveTo(x-14,68);c.lineTo(x+68,68);c.stroke();}}
  var ad=[['FIRIN','#7d4a2a'],['KIRTASİYE','#2f4f6b'],['MANAV','#3f6143']][i%3];c.fillStyle=ad[1];c.fillRect(60,H-112,250,28);c.fillStyle='#f3ead6';c.font='800 19px sans-serif';c.textAlign='center';c.fillText(ad[0],185,H-91);
  c.fillStyle='#e9d8a8';c.fillRect(66,H-82,160,64);c.fillStyle='rgba(90,60,30,.5)';for(q=0;q<9;q++){c.beginPath();c.arc(80+q*17,H-34,8,0,TAU);c.fill();c.fillRect(72+q*17,H-62,12,14);}c.strokeStyle='#4a4e52';c.lineWidth=4;c.strokeRect(66,H-82,160,64);c.fillStyle='#4c5459';c.fillRect(240,H-82,58,82);c.fillStyle='#93a4ac';c.fillRect(247,H-74,44,44);
  c.fillStyle='#5b4334';c.fillRect(430,H-98,62,98);c.fillStyle='#7b8d95';c.fillRect(440,H-88,42,46);c.fillStyle='#777b7d';c.fillRect(0,H-14,W,14);});},
 beyaz:function(i){return onb('by'+i,620,320,function(c,W,H){var R=rast(61+i*7);
  agac(c,150,H-90,240,'cinar',R);agac(c,480,H-90,235,'cam',R);
  for(var q=0;q<260;q++){c.fillStyle=['#2f4636','#3b5641','#456149','#2a3d31'][R()*4|0];c.beginPath();c.ellipse(R()*W,H-150+R()*70,9+R()*12,6+R()*8,R()*3,0,TAU);c.fill();}
  var g=c.createLinearGradient(0,H-104,0,H);g.addColorStop(0,'#dfdfdb');g.addColorStop(1,'#b9b8b2');c.fillStyle='#c9c9c4';c.fillRect(0,H-104,W,60);c.strokeStyle='#23272a';c.lineWidth=2.4;for(var x=8;x<W;x+=19){c.beginPath();c.moveTo(x,H-40);c.lineTo(x,H-98);c.stroke();cok(c,[x-3,H-97,x,H-107,x+3,H-97]);c.fillStyle='#23272a';c.fill();}c.lineWidth=4;c.beginPath();c.moveTo(0,H-90);c.lineTo(W,H-90);c.stroke();
  c.fillStyle=g;c.fillRect(0,H-46,W,46);c.fillStyle='rgba(90,96,84,.25)';for(q=0;q<18;q++)c.fillRect(R()*W,H-14+R()*6,20+R()*40,8);
  c.fillStyle='#e4e4df';c.fillRect(296,H-128,42,128);c.fillStyle='#26292c';c.fillRect(290,H-134,54,8);c.fillRect(308,H-112,17,17);c.fillRect(308,H-34,17,17);c.fillStyle='#8f9488';c.fillRect(312,H-190,10,56);c.fillStyle='#d9cf9a';c.fillRect(310,H-196,14,18);});},
 sac:function(i){return onb('sc'+i,620,320,function(c,W,H){var R=rast(41+i*7);
  c.fillStyle='#b3ab9d';c.fillRect(60,0,420,H);c.fillStyle='#6d6a66';for(var y=20;y<200;y+=62)for(var x=84;x<440;x+=86)c.fillRect(x,y,56,40);c.fillStyle='#938c80';for(y=8;y<220;y+=62)c.fillRect(60,y,420,8);
  agac(c,540,H-60,240,'cinar',R);
  for(x=0;x<W;x+=10){var g=c.createLinearGradient(x,0,x+10,0);g.addColorStop(0,'#8e979b');g.addColorStop(.5,'#a9b1b4');g.addColorStop(1,'#7f888c');c.fillStyle=g;c.fillRect(x,H-150,10.5,150);}
  c.fillStyle='rgba(50,56,60,.45)';c.fillRect(0,H-122,W,4);c.fillRect(0,H-46,W,4);for(x=0;x<W;x+=124)c.fillRect(x,H-150,3,150);
  [200,420].forEach(function(x){c.fillStyle='#e3e1da';yr(c,x,H-112,96,46,3);c.fill();c.fillStyle='#b04a2c';c.fillRect(x,H-112,96,12);c.fillStyle='#4a5054';c.font='800 13px sans-serif';c.textAlign='center';c.fillText('DİKKAT',x+48,H-84);c.font='600 10px sans-serif';c.fillText('inşaat alanı',x+48,H-72);});});},
 okul:function(i){return onb('ok'+i,620,320,function(c,W,H){var R=rast(51+i*7);
  c.fillStyle='#7d5a45';c.fillRect(0,62,W,22);c.fillStyle='#8a6650';for(var q=0;q<W;q+=8)c.fillRect(q,62,4,20);c.fillStyle='#b9bebf';c.fillRect(0,84,W,110);c.fillStyle='#8d9598';c.fillRect(0,180,W,50);
  for(var x=24;x<W-50;x+=74){var s=i%2===0&&(x/74|0)%4<2;pencere(c,x,98,44,30,s?'#d3a93c':'#bfc5c6');pencere(c,x,144,44,28,s&&(x/74|0)%2?'#d3a93c':'#bfc5c6');}
  c.fillStyle='#7a756f';c.fillRect(0,226,W,H-226);
  agac(c,330,H-60,270,'cinar',R);if(i%2)agac(c,90,H-60,220,'cam',R);
  if(i%2===0){c.fillStyle='#4f5a52';cok(c,[60,H-70,60,H-104,150,H-132,430,H-132,500,H-104,500,H-70]);c.fill();c.fillStyle='#5f6b61';cok(c,[150,H-132,430,H-132,500,H-104,215,H-104]);c.fill();}
  c.strokeStyle='#23272a';c.fillStyle='#5f676b';c.lineWidth=2.6;for(x=5;x<W;x+=20){c.beginPath();c.moveTo(x,H-58);c.lineTo(x,H-168);c.stroke();cok(c,[x-3.2,H-166,x,H-177,x+3.2,H-166]);c.fill();}
  c.lineWidth=5;c.beginPath();c.moveTo(0,H-156);c.lineTo(W,H-156);c.moveTo(0,H-72);c.lineTo(W,H-72);c.stroke();c.lineWidth=8;[4,310].forEach(function(x){c.beginPath();c.moveTo(x,H-50);c.lineTo(x,H-172);c.stroke();});
  var g=c.createLinearGradient(0,H-62,0,H);g.addColorStop(0,'#7b7f82');g.addColorStop(.1,'#5b5f62');g.addColorStop(1,'#494c4f');c.fillStyle=g;c.fillRect(0,H-60,W,60);});},
 kapi:function(){return onb('kapi',1000,320,function(c,W,H){var R=rast(5),D=715,x,q;
  /* bina: iki kat, gri koyu alt kısım, sarı çerçeveli pencereler */
  c.fillStyle='#7d5a45';c.fillRect(70,2,890,12);c.fillStyle='#c3c8c9';c.fillRect(80,12,870,140);c.fillStyle='#dfe2e2';c.fillRect(80,76,870,5);c.fillRect(80,146,870,5);c.fillStyle='#64696c';c.fillRect(80,151,870,70);c.fillStyle='#9a5a42';c.fillRect(80,200,870,24);c.fillStyle='rgba(60,30,20,.3)';for(q=0;q<4;q++)c.fillRect(80,204+q*6,870,1.2);
  [[104,24,74],[232,24,54],[340,24,54],[440,24,54],[800,22,132]].forEach(function(p){pencere(c,p[0],p[1],p[2],42,'#d3a93c');});[[110,94,60],[232,94,54],[340,94,50],[446,94,50],[868,94,56]].forEach(function(p,i){pencere(c,p[0],p[1],p[2],40,i%2?'#e3e5e4':'#d3a93c');});
  pencere(c,D-52,18,104,48,'#e6e8e7');c.fillStyle='#aab1b3';c.fillRect(D-112,14,7,190);
  /* bahçe zemini */
  var g=c.createLinearGradient(0,220,0,H);g.addColorStop(0,'#6f6f6e');g.addColorStop(1,'#7a7774');c.fillStyle=g;c.fillRect(0,222,W,H-222);c.fillStyle='#4e6047';for(q=0;q<46;q++){c.beginPath();c.arc(850+R()*110,206+R()*20,7+R()*7,0,TAU);c.fill();}
  /* camlı beyaz kapı */
  c.fillStyle='#e9ebea';c.fillRect(D-58,112,116,100);c.fillStyle='#4a565d';c.fillRect(D-52,118,34,90);c.fillStyle='#7d8b93';for(q=0;q<2;q++)for(x=0;x<3;x++){c.fillRect(D-11+q*34+x*0,121+x*22,12,17);c.fillRect(D+4+q*34,121+x*22,12,17);}c.strokeStyle='#b9bdbd';c.lineWidth=2;c.strokeRect(D-15,117,34,92);c.strokeRect(D+20,117,34,92);
  /* tabela: yazı tek yerden, TABELA */
  c.fillStyle='#5fae93';c.fillRect(D-134,76,268,36);c.fillStyle='#eef0ec';yr(c,D-127,80,254,28,13);c.fill();c.fillStyle='#2b3533';c.textAlign='center';TABELA.forEach(function(t,i){c.font='800 '+(TABELA.length>1?12.5:20)+'px sans-serif';c.fillText(t,D,TABELA.length>1?92+i*13:101);});
  /* mermer merdiven ve korkuluk */
  for(q=0;q<5;q++){var y=210+q*10,w=84+q*9;c.fillStyle='#cfcdc6';c.fillRect(D-w,y,w*2,4);c.fillStyle='#8f8c86';c.fillRect(D-w,y+4,w*2,6);}
  c.strokeStyle='#a9afb2';c.lineWidth=3;[-1,1].forEach(function(k){c.beginPath();c.moveTo(D+k*70,176);c.lineTo(D+k*84,176);c.lineTo(D+k*122,226);c.stroke();c.lineWidth=2;for(q=0;q<5;q++){c.beginPath();c.moveTo(D+k*(82+q*10),176+q*12.5);c.lineTo(D+k*(82+q*10),212+q*10);c.stroke();}c.lineWidth=3;});
  /* bayrak direği, büst */
  c.fillStyle='#b4babd';c.fillRect(846,0,6,238);c.fillStyle='#b3242c';c.beginPath();c.moveTo(846,10);c.quadraticCurveTo(820,22,794,12);c.lineTo(796,50);c.quadraticCurveTo(820,60,846,48);c.closePath();c.fill();c.fillStyle='#e8e4e0';c.beginPath();c.arc(822,33,9,0,TAU);c.fill();c.fillStyle='#b3242c';c.beginPath();c.arc(819.6,33,7.2,0,TAU);c.fill();yildizD(c,810,33,4.4,'#e8e4e0');
  c.fillStyle='#2b2d2f';c.fillRect(888,186,44,50);c.fillStyle='#8a6f3c';c.beginPath();c.moveTo(888,186);c.quadraticCurveTo(890,168,904,165);c.lineTo(916,165);c.quadraticCurveTo(930,168,932,186);c.closePath();c.fill();c.beginPath();c.ellipse(910,154,8.5,11,0,0,TAU);c.fill();c.fillStyle='rgba(255,236,190,.25)';c.beginPath();c.ellipse(907,151,3.5,6,0,0,TAU);c.fill();
  for(q=0;q<60;q++){c.fillStyle=['#a8783a','#8c6a35','#b8904a'][q%3];c.globalAlpha=.7;c.beginPath();c.ellipse(R()*W,262+R()*54,4,2.4,R()*3,0,TAU);c.fill();}c.globalAlpha=1;
  agac(c,40,H-40,290,'cinar',R);
  function par(a,b){c.strokeStyle='#4c5357';c.fillStyle='#4c5357';for(var x=a+4;x<b;x+=20){c.lineWidth=2.6;c.beginPath();c.moveTo(x,H-58);c.lineTo(x,H-168);c.stroke();cok(c,[x-3,H-166,x,H-177,x+3,H-166]);c.fill();}c.lineWidth=5;c.beginPath();c.moveTo(a,H-156);c.lineTo(b,H-156);c.moveTo(a,H-72);c.lineTo(b,H-72);c.stroke();c.fillStyle='#55595c';c.fillRect(a,H-60,b-a,60);c.fillStyle='#7b7f82';c.fillRect(a,H-62,b-a,7);}
  par(0,370);par(944,W);
  /* açık bahçe kapısının kanatları */
  c.fillStyle='#2c3134';c.fillRect(366,H-186,12,186);c.fillRect(934,H-186,12,186);c.strokeStyle='#363c40';c.lineWidth=3;
  [[378,34],[934,-34]].forEach(function(k){for(var q=0;q<=4;q++){var x=k[0]+k[1]*q/4,d=q*4;c.beginPath();c.moveTo(x,H-168+d);c.lineTo(x,H-6-d);c.stroke();}c.beginPath();c.moveTo(k[0],H-160);c.lineTo(k[0]+k[1],H-146);c.moveTo(k[0],H-20);c.lineTo(k[0]+k[1],H-30);c.stroke();});});},
 /* çıkıştan sonra: kahveci ve park */
 kahve:function(){return onb('kahve',620,320,function(c,W,H){var x,q,y;c.fillStyle='#b9b0a2';c.fillRect(0,0,W,H);c.fillStyle='#a49a8b';c.fillRect(0,112,W,8);for(x=40;x<W-60;x+=108)pencere(c,x,20,60,66,'#d9d5ca');
  c.fillStyle='#5a4335';c.fillRect(70,126,480,H-126);c.fillStyle='#e6dcc6';c.font='800 24px sans-serif';c.textAlign='center';c.fillText('KAHVE EVİ',310,154);
  c.fillStyle='#d8bd84';c.fillRect(92,176,190,112);c.fillRect(392,176,138,112);c.fillStyle='rgba(90,60,34,.55)';for(q=0;q<6;q++){c.beginPath();c.arc(112+q*31,206,9,0,TAU);c.fill();c.fillRect(110+q*31,176,3,24);}c.fillRect(92,252,190,36);c.fillRect(392,246,138,42);
  for(q=0;q<4;q++){c.fillStyle='#eee6d4';yr(c,408+q*30,228,17,17,3);c.fill();}c.fillStyle='#3e2e25';c.fillRect(300,172,74,148);c.fillStyle='#8c8470';c.fillRect(310,182,54,96);
  for(x=70;x<550;x+=40){c.fillStyle=(x/40|0)%2?'#9c4a34':'#d5ccb9';cok(c,[x,162,x+40,162,x+40,180,x+20,188,x,180]);c.fill();}});},
 park:function(i){return onb('park'+i,620,320,function(c,W,H){var R=rast(83+i*9),q;c.fillStyle='#75856c';c.fillRect(0,168,W,152);c.fillStyle='#8a8f7c';c.beginPath();c.ellipse(310,300,330,44,0,0,TAU);c.fill();
  agac(c,70,220,230,'cam',R);agac(c,560,224,240,'sonbahar',R);agac(c,300,196,190,i?'cam':'sonbahar',R);
  for(q=0;q<110;q++){c.fillStyle=['#5c7453','#69815c','#506749'][q%3];c.beginPath();c.ellipse(R()*W,176+R()*26,12+R()*10,7+R()*6,R()*3,0,TAU);c.fill();}
  if(!i){/* kaydırak ve salıncak */c.strokeStyle='#4f6f84';c.lineWidth=7;c.beginPath();c.moveTo(196,286);c.lineTo(196,196);c.lineTo(236,196);c.lineTo(236,286);c.moveTo(196,236);c.lineTo(236,236);c.stroke();c.fillStyle='#a9533c';cok(c,[186,166,216,142,246,166]);c.fill();c.strokeStyle='#c29a3c';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(240,204);c.quadraticCurveTo(296,220,340,284);c.stroke();
   c.strokeStyle='#4f6f84';c.lineWidth=6;c.beginPath();c.moveTo(404,290);c.lineTo(424,184);c.lineTo(524,184);c.lineTo(544,290);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(456,184);c.lineTo(456,252);c.moveTo(488,184);c.lineTo(488,252);c.stroke();c.fillStyle='#a9533c';c.fillRect(450,250,44,7);}
  else{c.fillStyle='#6b5340';c.fillRect(180,262,150,9);c.fillRect(180,240,150,8);c.fillRect(192,271,8,24);c.fillRect(310,271,8,24);}
  c.fillStyle='#7f8385';c.fillRect(0,300,W,20);c.fillStyle='#4c5357';c.fillRect(18,150,12,170);c.fillStyle='#3f6650';yr(c,-2,120,124,36,5);c.fill();c.fillStyle='#e8e6dc';c.font='800 22px sans-serif';c.textAlign='center';c.fillText('PARK',60,146);});},
 /* başlangıç: apartman girişi */
 bina:function(){return onb('bina',620,320,function(c,W,H){var R=rast(9),x,y,q;agac(c,40,H-30,250,'cam',R);agac(c,585,H-30,230,'sonbahar',R);
  c.fillStyle='#cfc6b6';c.fillRect(80,0,470,H);c.fillStyle='#b9ae9c';c.fillRect(80,0,60,H);c.fillRect(490,0,60,H);c.fillStyle='#9d9384';[88,186].forEach(function(y){c.fillRect(80,y,470,6);});
  for(x=160;x<470;x+=108)for(y=0;y<2;y++){pencere(c,x,14+y*98,72,54,'#e4e1d8');c.fillStyle='rgba(150,160,166,.8)';c.fillRect(x-10,48+y*98,92,34);c.strokeStyle='#6d7478';c.lineWidth=3;c.strokeRect(x-10,48+y*98,92,34);}
  c.fillStyle='#8c8274';c.fillRect(80,196,470,H-196);c.fillStyle='#4d555a';c.fillRect(262,206,112,H-206);c.fillStyle='#8fa0a8';c.fillRect(270,214,45,H-220);c.fillRect(321,214,45,H-220);c.fillStyle='#d8cfb8';c.fillRect(312,250,4,24);c.fillRect(320,250,4,24);c.fillStyle='#6a625a';c.fillRect(246,196,144,10);
  c.fillStyle='#a7a39b';c.fillRect(240,H-16,156,8);c.fillRect(228,H-8,180,8);
  for(q=0;q<120;q++){c.fillStyle=['#3f5740','#4d6849','#35492f'][q%3];var a=q%2?90+R()*135:410+R()*135;c.beginPath();c.ellipse(a,H-34+R()*30,9+R()*8,7+R()*6,R()*3,0,TAU);c.fill();}});},
 /* istasyon: karşı peron, sundurma, direkler */
 ist:function(i){return onb('ist'+i,620,320,function(c,W,H){var R=rast(71+i),x,q;agac(c,120+i*60,200,190,'sonbahar',R);agac(c,480,200,200,'cam',R);
  c.fillStyle='#9ba2a5';c.fillRect(0,170,W,150);c.fillStyle='#868d90';for(x=0;x<W;x+=62)c.fillRect(x,170,2,150);
  c.fillStyle='#5b666c';c.fillRect(0,132,W,12);c.fillStyle='#78848a';c.fillRect(0,144,W,6);for(x=50;x<W;x+=155){c.fillStyle='#69747a';c.fillRect(x,144,9,176);}
  c.fillStyle='#2e5d78';c.fillRect(226,186,170,34);c.fillStyle='#e6e8e4';c.font='800 20px sans-serif';c.textAlign='center';c.fillText('İSTASYON',311,210);
  c.fillStyle='#565f64';c.fillRect(430,268,110,9);c.fillRect(438,277,6,30);c.fillRect(526,277,6,30);c.fillRect(430,244,110,8);c.fillStyle='#7c8a91';yr(c,90,196,50,72,4);c.fill();c.fillStyle='#a8b4b9';c.fillRect(96,203,38,40);});}
};
function kaldirim(){return onb('kald',480,170,function(c,W,H){var R=rast(9),y=0,h=20,s=0;c.fillStyle='#5f5d5b';c.fillRect(0,0,W,H);while(y<H){var w=60;for(var x=(s%2?-30:0);x<W;x+=w){var v=108+R()*16|0;c.fillStyle='rgb('+v+','+(v-3)+','+(v-7)+')';c.fillRect(x+1,y+1,w-2,h-2);if(x<0){c.fillRect(x+W+1,y+1,w-2,h-2);}c.fillStyle='rgba(255,255,255,.05)';c.fillRect(x+1,y+1,w-2,2);}y+=h;h*=1.13;s++;}});}
function yolDoku(){return onb('yol',600,160,function(c,W,H){var R=rast(4),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5d5653');g.addColorStop(1,'#4f4947');c.fillStyle=g;c.fillRect(0,0,W,H);for(var i=0;i<1500;i++){c.fillStyle=R()<.5?'rgba(255,255,255,.045)':'rgba(0,0,0,.09)';c.fillRect(R()*W,R()*H,2+R()*3,1.3);}
 for(i=0;i<5;i++){c.fillStyle='rgba(150,163,172,.13)';c.beginPath();c.ellipse(60+R()*480,20+R()*120,40+R()*30,6+R()*5,0,0,TAU);c.fill();}
 c.save();c.translate(410,112);c.scale(1,.36);c.fillStyle='#77736d';c.beginPath();c.arc(0,0,34,0,TAU);c.fill();c.strokeStyle='#4a4744';c.lineWidth=3;[30,20,10].forEach(function(r){c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();});for(i=0;i<12;i++){c.beginPath();c.moveTo(Math.cos(i*TAU/12)*10,Math.sin(i*TAU/12)*10);c.lineTo(Math.cos(i*TAU/12)*30,Math.sin(i*TAU/12)*30);c.stroke();}c.restore();});}
function yaprak(c,x,y,s,r,k){c.save();c.translate(x,y);c.scale(1,.55);c.rotate(r);c.scale(s,s);c.fillStyle=k;c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(-6,-3,-5,-5);c.quadraticCurveTo(-2,-3,0,-5.5);c.quadraticCurveTo(2,-3,5,-4);c.quadraticCurveTo(6,-1,10,0);c.quadraticCurveTo(6,1,5,4);c.quadraticCurveTo(2,3,0,5.5);c.quadraticCurveTo(-2,3,-5,5);c.quadraticCurveTo(-6,3,-9,0);c.fill();c.strokeStyle='rgba(60,35,15,.5)';c.lineWidth=.8;c.beginPath();c.moveTo(-12,0);c.lineTo(8,0);c.stroke();c.restore();}

/* ---- levhalar ve sokak eşyası ---- */
function gecitLevha(c,x,y,s){golge(c,x,y,20*s,5*s,.4);c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#3a3f43';c.fillRect(-3.5,-232,7,232);
 c.fillStyle='#d3dc3a';yr(c,-46,-306,92,104,8);c.fill();c.fillStyle='#2f55a4';yr(c,-39,-299,78,90,5);c.fill();c.fillStyle='#f1f3f2';cok(c,[0,-293,34,-217,-34,-217]);c.fill();
 c.fillStyle='#1c2024';c.strokeStyle='#1c2024';c.lineCap='round';
 [[-7,.92],[8,1]].forEach(function(k){c.save();c.translate(k[0],-226);c.scale(k[1],k[1]);c.beginPath();c.arc(0,-33,4.6,0,TAU);c.fill();c.lineWidth=7;c.beginPath();c.moveTo(0,-25);c.lineTo(-1,-15);c.stroke();c.lineWidth=3.4;c.beginPath();c.moveTo(-1,-14);c.lineTo(6,-1);c.moveTo(-1,-14);c.lineTo(-7,-2);c.moveTo(0,-24);c.lineTo(7,-16);c.moveTo(0,-24);c.lineTo(-7,-17);c.stroke();c.restore();});
 for(var i=-2;i<3;i++)c.fillRect(i*11-3,-224,6,3.4);c.restore();}
function parkLevha(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#3a3f43';c.fillRect(-3,-190,6,190);c.fillStyle='#eceae2';yr(c,-28,-230,56,74,5);c.fill();c.strokeStyle='#b9322f';c.lineWidth=5;c.fillStyle='#eceae2';c.beginPath();c.arc(0,-203,18,0,TAU);c.stroke();c.fillStyle='#23272a';c.font='800 22px sans-serif';c.textAlign='center';c.fillText('P',0,-195);c.beginPath();c.moveTo(-12.5,-215.5);c.lineTo(12.5,-190.5);c.stroke();c.font='700 8.5px sans-serif';c.fillText('PARK',0,-173);c.fillText('YAPILMAZ',0,-163);c.restore();}
function sokakLevha(c,x,y,ad){c.fillStyle='#9d2a2c';yr(c,x-52,y-13,104,26,3);c.fill();c.strokeStyle='#e6dcd2';c.lineWidth=1.5;yr(c,x-49,y-10,98,20,2);c.stroke();c.fillStyle='#f3ece2';c.font='700 12.5px sans-serif';c.textAlign='center';c.fillText(ad,x,y+4.5);}
function duba(c,x,y,s){golge(c,x,y,24*s,6*s,.45);c.save();c.translate(x,y);c.scale(s,s);var g=c.createLinearGradient(-18,-20,16,0);g.addColorStop(0,'#8a8886');g.addColorStop(1,'#4b4a49');c.fillStyle=g;c.beginPath();c.moveTo(-20,1);c.quadraticCurveTo(-16,-22,0,-22);c.quadraticCurveTo(16,-22,20,1);c.closePath();c.fill();c.restore();}
function konteyner(c,x,y,s){golge(c,x,y,64*s,9*s,.45);c.save();c.translate(x,y);c.scale(s,s);var g=c.createLinearGradient(0,-84,0,0);g.addColorStop(0,'#b4babd');g.addColorStop(1,'#7f868a');c.fillStyle=g;cok(c,[-58,-74,58,-74,48,-10,-48,-10]);c.fill();c.fillStyle='#8f979b';yr(c,-62,-86,124,14,6);c.fill();c.strokeStyle='rgba(50,58,62,.35)';c.lineWidth=2;for(var i=-2;i<3;i++){c.beginPath();c.moveTo(i*20,-70);c.lineTo(i*17,-14);c.stroke();}c.fillStyle='#212427';[-38,38].forEach(function(q){c.beginPath();c.arc(q,-6,6.5,0,TAU);c.fill();});c.restore();}
function scooter(c,x,y,s){golge(c,x,y,46*s,6*s,.4);c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.strokeStyle='#b5323a';c.lineWidth=7;c.beginPath();c.moveTo(-30,-10);c.lineTo(24,-10);c.lineTo(34,-88);c.stroke();c.strokeStyle='#24282b';c.lineWidth=5;c.beginPath();c.moveTo(22,-90);c.lineTo(42,-86);c.stroke();c.fillStyle='#1b1d20';[-34,30].forEach(function(q){c.beginPath();c.arc(q,-9,9,0,TAU);c.fill();c.fillStyle='#83898d';c.beginPath();c.arc(q,-9,4,0,TAU);c.fill();c.fillStyle='#1b1d20';});c.restore();}
function engelBariyer(c,x,y,s){golge(c,x,y,62*s,7*s,.4);c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#4d5256';c.fillRect(-52,-74,6,74);c.fillRect(46,-74,6,74);[-72,-44].forEach(function(q){c.save();yr(c,-60,q,120,20,3);c.clip();c.fillStyle='#d8d2c6';c.fillRect(-60,q,120,20);c.fillStyle='#c05a35';for(var i=-3;i<5;i++)cok(c,[i*30,q,i*30+15,q,i*30+3,q+20,i*30-12,q+20]),c.fill();c.restore();});c.restore();}
function cukur(c,x,y,w,s){c.save();c.translate(x,y);var ry=17*s;c.fillStyle='#8b847b';c.beginPath();for(var i=0;i<=22;i++){var a=i/22*TAU,r=1+.09*Math.sin(i*2.7)+.05*Math.cos(i*5);c.lineTo(Math.cos(a)*(w/2+10)*r,Math.sin(a)*(ry+6)*r);}c.closePath();c.fill();
 var g=c.createLinearGradient(0,-ry,0,ry);g.addColorStop(0,'#17181a');g.addColorStop(.7,'#2b2927');g.addColorStop(1,'#4a4541');c.fillStyle=g;c.beginPath();for(i=0;i<=22;i++){a=i/22*TAU;r=1+.06*Math.sin(i*3.1);c.lineTo(Math.cos(a)*w/2*r,Math.sin(a)*ry*r);}c.closePath();c.fill();
 c.fillStyle='rgba(130,148,160,.28)';c.beginPath();c.ellipse(4,ry*.4,w*.3,ry*.3,0,0,TAU);c.fill();
 c.translate(w/2+38*s,6*s);c.rotate(-.12);c.scale(s,s*.42);c.fillStyle='#4c4a48';c.beginPath();c.arc(0,5,27,0,TAU);c.fill();c.fillStyle='#8a857d';c.beginPath();c.arc(0,0,27,0,TAU);c.fill();c.strokeStyle='#55514c';c.lineWidth=3;c.beginPath();c.arc(0,0,21,0,TAU);c.stroke();c.beginPath();c.arc(0,0,11,0,TAU);c.stroke();c.restore();}
function direkCiz(c,x,y,s,on){/* topun asıldığı çelik kapı; on: ön ayak */c.save();c.translate(x,y);c.scale(s,s);function ay(dx,dy){c.fillStyle='#c98f2a';c.fillRect(dx-6,-372+dy,12,372);c.fillStyle='#2b2e31';for(var i=0;i<9;i++)cok(c,[dx-6,-40-i*40+dy,dx+6,-52-i*40+dy,dx+6,-36-i*40+dy,dx-6,-24-i*40+dy]),c.fill();c.fillStyle='#4b4f53';c.fillRect(dx-14,-6+dy,28,8);}
 if(on)ay(-14,30);else{ay(14,-34);c.strokeStyle='#a87522';c.lineWidth=12;c.beginPath();c.moveTo(14,-404);c.lineTo(-14,-342);c.stroke();}c.restore();}
function topYer(z,s){return{y:-74*s+z*46*s-z*z*54*s,s:s*(1+.3*z)};}
function topCiz(c,x,y,s,z){var t=topYer(z,s),r=43*t.s,ty=y+t.y;golge(c,x,y+z*34*s,40*s*(1+.2*z),9*s,.55*(1-Math.abs(z)*.35));
 c.strokeStyle='#5b6167';c.lineWidth=5*s;c.setLineDash([9*s,4*s]);c.beginPath();c.moveTo(x,y-372*s);c.lineTo(x,ty-r);c.stroke();c.setLineDash([]);
 kure(c,x,ty,r,['#a4acb2','#6b737a','#32383d']);c.save();c.beginPath();c.arc(x,ty,r,0,TAU);c.clip();c.strokeStyle='#d2812c';c.lineWidth=11*t.s;c.beginPath();c.ellipse(x,ty-3*t.s,r*1.02,r*.34,0,0,Math.PI);c.stroke();c.restore();c.fillStyle='#454b50';c.fillRect(x-7*t.s,ty-r-6*t.s,14*t.s,10*t.s);}
function balon(c,x,y,s,f){c.save();c.translate(x,y);c.strokeStyle='#b9a56b';c.lineWidth=1.6;c.beginPath();c.moveTo(0,27*s);c.quadraticCurveTo(6*Math.sin(f),48*s,0,72*s);c.stroke();c.scale(1,1.16);kure(c,0,0,24*s,['#ffe9a6','#dcae3c','#94690f']);c.restore();}

function direkLevha(c,x,y,s){golge(c,x,y,26*s,6*s,.4);c.save();c.translate(x,y);c.scale(s,s);var g=c.createLinearGradient(-13,0,13,0);g.addColorStop(0,'#a3a6a4');g.addColorStop(.45,'#8a8e8c');g.addColorStop(.5,'#747876');g.addColorStop(1,'#5b5f5e');c.fillStyle=g;cok(c,[-13,0,-9,-560,9,-560,13,0]);c.fill();c.fillStyle='rgba(38,40,38,.4)';[[-9,-150,9,40],[-3,-230,8,30],[-10,-70,7,34]].forEach(function(q){yr(c,q[0],q[1],q[2],q[3],3);c.fill();});
 c.rotate(.04);c.fillStyle='#d9b32c';yr(c,-27,-268,54,68,4);c.fill();c.strokeStyle='#33302a';c.lineWidth=1.6;yr(c,-24.5,-265.5,49,63,3);c.stroke();c.fillStyle='#26282a';cok(c,[0,-262,17,-232,-17,-232]);c.fill();c.fillStyle='#d9b32c';cok(c,[0,-257,13,-234.5,-13,-234.5]);c.fill();c.fillStyle='#26282a';cok(c,[2,-253,-5,-243,0,-243,-3,-235.5,6,-246,1,-246]);c.fill();c.font='800 9px sans-serif';c.textAlign='center';c.fillText('DOKUNMA',0,-215);c.restore();}
function telefon(c,x,y,s,cal){golge(c,x,y,40*s,8*s,.45);
 /* taş çerçeveli ağaç */c.save();c.translate(x-105*s,y-6*s);c.scale(s,s);c.fillStyle='#3f4143';cok(c,[-52,4,-40,-12,44,-12,54,4]);c.fill();c.fillStyle='#7d7a45';cok(c,[-42,1,-34,-9,38,-9,45,1]);c.fill();var g=c.createLinearGradient(-20,0,24,0);g.addColorStop(0,'#7a6658');g.addColorStop(.5,'#5f4f44');g.addColorStop(1,'#3d322b');c.fillStyle=g;c.beginPath();c.moveTo(-26,-2);c.quadraticCurveTo(-14,-60,-10,-200);c.lineTo(8,-420);c.lineTo(44,-420);c.quadraticCurveTo(24,-160,26,-2);c.closePath();c.fill();c.strokeStyle='rgba(30,22,16,.35)';c.lineWidth=2;[-12,0,12].forEach(function(q){c.beginPath();c.moveTo(q,-8);c.quadraticCurveTo(q+4,-140,q+18,-400);c.stroke();});c.restore();
 c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#24537c';c.fillRect(-19,-122,38,122);c.fillStyle='rgba(255,255,255,.1)';c.fillRect(-19,-122,8,122);
 c.fillStyle='#1d5f66';c.fillRect(-46,-236,92,116);c.fillStyle='#2f6f9f';cok(c,[-56,-250,-44,-250,-44,-104,-56,-122]);c.fill();cok(c,[56,-250,44,-250,44,-104,56,-122]);c.fill();c.fillStyle='#3d8f86';c.fillRect(-62,-268,124,12);c.fillStyle='#2b78b3';c.fillRect(-56,-256,112,30);c.fillStyle='#eef2f2';c.font='800 19px sans-serif';c.textAlign='center';c.fillText('TELEFON',0,-234);
 c.save();if(cal)c.rotate(Math.sin(cal*26)*.012);c.fillStyle='#8b9599';yr(c,-14,-196,38,54,4);c.fill();c.fillStyle='#c2cbc4';c.fillRect(-2,-190,20,10);c.fillStyle='#5d676b';for(var i=0;i<9;i++)c.fillRect(-1+i%3*7,-174+(i/3|0)*8,5,5);c.fillStyle='#1d3f63';yr(c,-22,-196,11,40,5);c.fill();c.strokeStyle='#2b3438';c.lineWidth=2;c.beginPath();c.moveTo(-17,-156);c.bezierCurveTo(-20,-112,2,-104,2,-142);c.stroke();c.restore();
 c.restore();}
/* ---- düşen eşyalar ---- */
var ESYA=[{a:'Kalem',b:'kalem'},{a:'Silgi',b:'silgi'},{a:'Kimlik kartı',b:'kart'},{a:'Matara',b:'su'},{a:'Defter',b:'defter'},{a:'Atkı',b:'atki'}];
function esyaCiz(c,b,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';
 if(b==='kalem'){c.rotate(-.6);c.fillStyle='#dfa52b';c.fillRect(-20,-5,32,10);c.fillStyle='#b97f16';c.fillRect(-20,1,32,4);c.fillStyle='#e8c9a0';cok(c,[12,-5,24,0,12,5]);c.fill();c.fillStyle='#2b2e31';cok(c,[19,-2,24,0,19,2]);c.fill();c.fillStyle='#a9aeb2';c.fillRect(-24,-5,5,10);c.fillStyle='#cf6a72';yr(c,-31,-5,8,10,3);c.fill();}
 else if(b==='silgi'){c.rotate(-.25);c.fillStyle='#f0eeea';yr(c,-18,-10,36,20,5);c.fill();c.fillStyle='#3b6aa3';c.fillRect(-18+12,-10,24-2,20);c.fillStyle='rgba(0,0,0,.14)';c.fillRect(-18,5,36,5);}
 else if(b==='kart'){c.rotate(.12);c.fillStyle='#e7eceb';yr(c,-22,-15,44,30,4);c.fill();c.fillStyle='#4f86a5';yr(c,-22,-15,44,8,[4,4,0,0]);c.fill();c.fillStyle='#d79a6d';c.beginPath();c.arc(-11,-1,4.6,0,TAU);c.fill();c.fillStyle='#e07a2a';yr(c,-18,4,14,8,4);c.fill();c.fillStyle='#8c979b';c.fillRect(1,-2,16,2.6);c.fillRect(1,3,12,2.6);c.fillRect(1,8,14,2.6);}
 else if(b==='su'){var g=c.createLinearGradient(-10,0,10,0);g.addColorStop(0,'#5fa39b');g.addColorStop(1,'#2d6660');c.fillStyle=g;yr(c,-10,-14,20,34,5);c.fill();c.fillStyle='#d8dcdb';c.fillRect(-10,-2,20,6);c.fillStyle='#2b2f31';yr(c,-7,-23,14,10,3);c.fill();}
 else if(b==='defter'){c.rotate(-.1);c.fillStyle='#35507a';yr(c,-15,-20,32,40,3);c.fill();c.fillStyle='#e9e4d6';c.fillRect(-7,-13,18,11);c.fillStyle='#b8bec2';for(var i=0;i<6;i++){c.beginPath();c.arc(-15,-15+i*6,2.3,0,TAU);c.fill();}}
 else{uzuv(c,-15,-6,15,-6,14,14,['#7fa0c4','#54779f','#304c6d']);uzuv(c,-8,-2,-10,17,11,11,['#7fa0c4','#54779f','#304c6d']);uzuv(c,4,-2,8,14,11,11,['#8dadd0','#5d81aa','#38567a']);c.strokeStyle='#d8dee4';c.lineWidth=2;c.beginPath();c.moveTo(-15,12);c.lineTo(-5,13);c.moveTo(3,9);c.lineTo(13,9);c.stroke();}
 c.restore();}

/* ---- çöp adamla anlatım: direğe dokununca ne olur. Geçişler yavaş, yanıp sönme yok. t: saniye ---- */
function copAdam(c,x,y,t){
 var yu=yum(t/1.1),uz=yum((t-1.1)/.6),is=yum((t-1.9)/.5)*(1-yum((t-3.9)/.6)),px=x+92;
 c.save();c.lineCap='round';c.lineJoin='round';
 c.strokeStyle='#8a9092';c.lineWidth=4;c.beginPath();c.moveTo(x-150,y);c.lineTo(x+150,y);c.stroke();
 c.fillStyle='#878c8b';c.fillRect(px-7,y-148,14,148);c.fillStyle='#d9b32c';yr(c,px-17,y-140,34,38,3);c.fill();c.fillStyle='#26282a';cok(c,[px+2,y-136,px-7,y-120,px,y-120,px-4,y-107,px+8,y-123,px+1,y-123]);c.fill();
 var ax=kar(x-112,x+40,yu),tr=is*Math.sin(t*30)*1.6;ax+=tr;var ad=Math.sin(t*9)*(1-yu)*13,by=y-34,oy=y-78,hy=y-98;
 function govde(r,w){c.strokeStyle=r;c.lineWidth=w;c.beginPath();c.moveTo(ax,oy+2);c.lineTo(ax,by);c.lineTo(ax-9-ad,y-2);c.moveTo(ax,by);c.lineTo(ax+9+ad,y-2);c.moveTo(ax,oy+8);c.lineTo(ax-16,oy+30);c.moveTo(ax,oy+8);c.lineTo(kar(ax+15,px-8,uz),kar(oy+30,oy+4,uz));c.stroke();}
 c.globalAlpha=1-is*.85;govde('#2c3033',6);c.fillStyle='#f0c9a4';c.strokeStyle='#2c3033';c.lineWidth=4;c.beginPath();c.arc(ax,hy,17,0,TAU);c.fill();c.stroke();c.strokeStyle='#4a4d50';c.lineWidth=6;c.beginPath();c.arc(ax,hy,11,.35,Math.PI-.35);c.stroke();c.fillStyle='#2c3033';c.beginPath();c.arc(ax-5,hy-3,2,0,TAU);c.arc(ax+6,hy-3,2,0,TAU);c.fill();
 if(is>0){c.globalAlpha=is;/* iskelet: koyu siluet içinde kemikler */govde('#3d454b',19);c.fillStyle='#3d454b';c.beginPath();c.arc(ax,hy,20,0,TAU);c.fill();
  govde('#d9d8cf',4.5);c.strokeStyle='#d9d8cf';c.lineWidth=3;for(var i=0;i<4;i++){c.beginPath();c.moveTo(ax-8+i,oy+8+i*7);c.quadraticCurveTo(ax,oy+12+i*7,ax+8-i,oy+8+i*7);c.stroke();}c.beginPath();c.moveTo(ax-8,by);c.lineTo(ax+8,by);c.stroke();
  c.fillStyle='#d9d8cf';c.beginPath();c.arc(ax,hy-2,14,0,TAU);c.fill();yr(c,ax-8,hy+6,16,10,3);c.fill();c.fillStyle='#3d454b';c.beginPath();c.arc(ax-5,hy-2,4,0,TAU);c.arc(ax+6,hy-2,4,0,TAU);c.fill();for(i=-1;i<2;i++)c.fillRect(ax+i*5-.8,hy+9,1.6,7);
  c.strokeStyle='#c8962a';c.lineWidth=3;[[-34,-84],[30,-108],[-32,-40]].forEach(function(q){c.beginPath();c.moveTo(ax+q[0],y+q[1]);c.lineTo(ax+q[0]*.8,y+q[1]+8);c.lineTo(ax+q[0]*1.05,y+q[1]+10);c.lineTo(ax+q[0]*.85,y+q[1]+20);c.stroke();});}
 if(t>3.9)for(i=0;i<4;i++){var d=((t-3.9)*.4+i/4)%1;c.globalAlpha=Math.sin(d*Math.PI)*.5*yum((t-3.9)/.6);c.fillStyle='#7c8387';c.beginPath();c.arc(ax+Math.sin(t+i*2)*7,hy-18-d*34,4+d*8,0,TAU);c.fill();}
 c.restore();}
function yildizD(c,x,y,r,k){var p=[];for(var i=0;i<10;i++){var a=Math.PI+i*Math.PI/5,q=i%2?r*.42:r;p.push(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.fillStyle=k;cok(c,p);c.fill();}
function yildiz(c,x,y,r){c.save();c.translate(x,y);var p=[];for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p.push(Math.cos(a)*q,Math.sin(a)*q);}var g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#f5d36b');g.addColorStop(1,'#c78f1e');c.fillStyle=g;c.lineJoin='round';cok(c,p);c.fill();c.strokeStyle='#8d6110';c.lineWidth=1.6;c.stroke();c.restore();}

/* ---- istasyon üst geçidi: raylar, tren, merdiven, korkuluk ---- */
function rayZemin(c,x0,x1){/* karşı peron kenarı + iki hat */
 c.fillStyle='#7c7f80';c.fillRect(x0,318,x1-x0,60);c.fillStyle='#b0933a';c.fillRect(x0,366,x1-x0,6);c.fillStyle='#55585a';c.fillRect(x0,378,x1-x0,34);c.fillStyle='#625d57';c.fillRect(x0,412,x1-x0,400);}
function rayHat(c,x0,x1,y,cam){c.fillStyle='#4d4843';for(var x=x0+(((-x0-cam)%34)+34)%34;x<x1;x+=34)c.fillRect(x,y-8,13,20);c.fillStyle='#8b9094';c.fillRect(x0,y-7,x1-x0,3.5);c.fillRect(x0,y+7,x1-x0,3.5);}
function vagon(){return onb('vagon',430,150,function(c,W,H){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#b7bdc0');g.addColorStop(.5,'#a3aaae');g.addColorStop(1,'#7d8488');c.fillStyle='#25282a';c.fillRect(30,126,W-60,16);c.fillStyle=g;yr(c,2,8,W-4,122,8);c.fill();c.fillStyle='#8b9296';c.fillRect(10,3,W-20,7);c.fillStyle='#2f5f86';c.fillRect(2,96,W-4,12);
  for(var i=0;i<4;i++){var x=24+i*102;c.fillStyle='#4b5860';yr(c,x,30,56,42,5);c.fill();c.strokeStyle='#7d868b';c.lineWidth=1.5;if(i<4){c.fillStyle='#8f979b';c.fillRect(x+64,24,30,104);c.strokeRect(x+64,24,15,104);c.strokeRect(x+79,24,15,104);c.fillStyle='#55626a';c.fillRect(x+67,32,9,38);c.fillRect(x+82,32,9,38);}}
  [70,110,320,360].forEach(function(x){c.fillStyle='#17191b';c.beginPath();c.arc(x,136,11,0,TAU);c.fill();});});}
function lokomotif(){return onb('loko',250,150,function(c,W,H){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#b7bdc0');g.addColorStop(.5,'#a3aaae');g.addColorStop(1,'#7d8488');c.fillStyle='#25282a';c.fillRect(20,126,190,16);c.fillStyle=g;c.beginPath();c.moveTo(2,8);c.lineTo(180,8);c.quadraticCurveTo(222,16,242,92);c.lineTo(244,122);c.quadraticCurveTo(240,130,228,130);c.lineTo(2,130);c.closePath();c.fill();c.fillStyle='#3a464e';c.beginPath();c.moveTo(184,22);c.quadraticCurveTo(210,34,224,72);c.lineTo(178,72);c.closePath();c.fill();c.fillStyle='#2f5f86';c.fillRect(2,96,240,12);c.fillStyle='#4b5860';yr(c,20,30,56,42,5);c.fill();yr(c,94,30,56,42,5);c.fill();c.fillStyle='#e3d9ab';yr(c,224,104,14,8,4);c.fill();[60,100,180].forEach(function(x){c.fillStyle='#17191b';c.beginPath();c.arc(x,136,11,0,TAU);c.fill();});});}
function trenCiz(c,x,y,s){/* x: burun; sola doğru uzanır */koy(c,lokomotif(),x-250*s,y-146*s,s);for(var i=0;i<4;i++)koy(c,vagon(),x-(250+(i+1)*434)*s,y-146*s,s);}
/* p: {a,b,c,d,h} merdiven başı, köprü başı, köprü sonu, merdiven sonu; Y zemin; k çizim sırası (0 arka, 1 ön) */
function koprCiz(c,p,Y,cam,k){var a=p.a-cam,b=p.b-cam,e=p.c-cam,d=p.d-cam,T=Y-p.h,i,n=14;
 function tir(x0,y0,x1,y1){c.moveTo(x0,y0);c.lineTo(x1,y1);}
 if(k===0){
  /* ayaklar */[b+40,(b+e)/2,e-40].forEach(function(x){var g=c.createLinearGradient(x-20,0,x+20,0);g.addColorStop(0,'#8c9092');g.addColorStop(1,'#64696c');c.fillStyle=g;c.fillRect(x-20,T+30,40,Y-T+40);});
  /* arka korkuluk */c.strokeStyle='#596a73';c.lineWidth=3;c.beginPath();for(var x=b;x<=e;x+=26)tir(x,T-4,x,T-84);for(i=0;i<=n;i++){var q=i/n;tir(a+(b-a)*q,Y-p.h*q,a+(b-a)*q,Y-p.h*q-84);tir(e+(d-e)*q,T+p.h*q,e+(d-e)*q,T+p.h*q-84);}c.stroke();
  c.lineWidth=6;c.beginPath();c.moveTo(a,Y-86);c.lineTo(b,T-86);c.lineTo(e,T-86);c.lineTo(d,Y-86);c.stroke();
  /* tabliye */c.fillStyle='#7f8486';c.fillRect(b-6,T-12,e-b+12,20);c.fillStyle='#5c6265';c.fillRect(b-6,T+8,e-b+12,30);c.fillStyle='#474c4f';c.fillRect(b-6,T+34,e-b+12,5);
  /* basamaklar */for(i=0;i<n;i++){var w=(b-a)/n,h=p.h*(i+1)/n;c.fillStyle='#73777a';c.fillRect(a+w*i,Y-h+6,w+1,Math.min(h,60)+14);c.fillStyle='#989c9c';c.fillRect(a+w*i,Y-h+2,w+1,6);c.fillStyle='#73777a';c.fillRect(d-w*(i+1),Y-h+6,w+1,Math.min(h,60)+14);c.fillStyle='#989c9c';c.fillRect(d-w*(i+1),Y-h+2,w+1,6);}
 }else{/* ön kenar: alçak bordür, kişiler görünür kalsın */c.fillStyle='#6b7174';c.fillRect(b-6,T+10,e-b+12,8);c.strokeStyle='#6b7174';c.lineWidth=8;c.lineCap='butt';c.beginPath();c.moveTo(a-4,Y+16);c.lineTo(b,T+14);c.moveTo(e,T+14);c.lineTo(d+4,Y+16);c.stroke();}}
/* yerinden çıkmış kaldırım taşı: üstünden atlanır */
function tasCiz(c,x,y,w){c.save();c.translate(x,y);golge(c,0,4,w*.7,9,.45);c.fillStyle='#3b3835';c.beginPath();c.ellipse(-w*.1,1,w*.5,7,0,0,TAU);c.fill();[[-.45,-6,.42,-.16],[-.02,-15,.5,.2],[-.2,-24,.4,-.1]].forEach(function(q,i){c.save();c.translate(q[0]*w+q[2]*w*.5,q[1]);c.rotate(q[3]);c.fillStyle=['#8b857d','#a09a90','#958d83'][i];yr(c,-q[2]*w/2,-7,q[2]*w,14,3);c.fill();c.fillStyle='rgba(40,38,36,.45)';c.fillRect(-q[2]*w/2,3,q[2]*w,4);c.restore();});c.restore();}
/* tavan kutulu beyaz araba (park etmiş) */
function kutuluCiz(c,x,y,s){arabaCiz(c,'beyaz',x,y,s,1,0,false);c.fillStyle='#24282b';yr(c,x-62*s,y-103*s,96*s,19*s,8*s);c.fill();c.fillStyle='rgba(255,255,255,.14)';c.fillRect(x-54*s,y-100*s,80*s,3*s);}

/* ---- uydurma kişiler: sınıftaki çocuklar ve iki veli (yüzleri de kodla çizilir, kimseye benzetilmedi) ---- */
[['#6d8fb3','#47698d','#2a4260'],['#b9716a','#94493f','#5d2822'],['#8fa36f','#6a7f4b','#40502b'],['#a08bb5','#775f90','#483759']].forEach(function(u,i){KISI['ogr'+i]=Object.assign({},KISI.cocuk,{mont:0,etek:0,gw:[42,38],ust:u,alt:['#6b6f74','#494d52','#2b2e32'],bag:0});});
KISI.veli1=Object.assign({},KISI.anne,{etek:0,atki:0,ust:['#6f9a86','#4a7562','#2b483b']});
KISI.veli2=Object.assign({},KISI.anne,{etek:0,atki:0,ust:['#a58bb0','#7d6289','#4d3956'],alt:['#5a5d62','#3a3d42','#222428']});
function yuzYap(w,h,nx,ny,o){var k=document.createElement('canvas');k.width=w;k.height=h;var c=k.getContext('2d'),x=nx,y=ny-92,i;
 if(o.uzun){c.fillStyle=o.sac[1];c.beginPath();c.ellipse(x,y+18,76,92,0,0,TAU);c.fill();}
 uzuv(c,x,ny-34,x,ny+6,34,36,['#f0c4a0','#d9a27a','#a8734e']);kure(c,x-60,y+8,13,['#f3c8a6','#dfa980','#b67a52']);kure(c,x+60,y+8,13,['#f3c8a6','#dfa980','#b67a52']);
 var g=c.createRadialGradient(x-18,y-14,8,x,y,78);g.addColorStop(0,'#f8d3b2');g.addColorStop(.65,'#ecb990');g.addColorStop(1,'#c98f66');c.fillStyle=g;c.beginPath();c.moveTo(x-60,y-14);c.bezierCurveTo(x-62,y+44,x-34,y+70,x,y+70);c.bezierCurveTo(x+34,y+70,x+62,y+44,x+60,y-14);c.bezierCurveTo(x+54,y-72,x-54,y-72,x-60,y-14);c.fill();
 g=c.createLinearGradient(0,y-86,0,y);g.addColorStop(0,o.sac[0]);g.addColorStop(1,o.sac[1]);c.fillStyle=g;c.beginPath();c.moveTo(x-67,y+4);c.bezierCurveTo(x-84,y-96,x+84,y-96,x+67,y+4);c.bezierCurveTo(x+58,y-24,x+48,y-34,x+20,y-38);c.bezierCurveTo(x-10,y-30,x-44,y-34,x-67,y+4);c.fill();
 if(o.top){c.beginPath();c.arc(x,y-84,24,0,TAU);c.fill();}
 [-24,24].forEach(function(d){c.fillStyle='#f4f1ea';c.beginPath();c.ellipse(x+d,y+2,12,11,0,0,TAU);c.fill();c.fillStyle='#4a3323';c.beginPath();c.arc(x+d+1,y+3,7.5,0,TAU);c.fill();c.fillStyle='#17110d';c.beginPath();c.arc(x+d+1,y+3,4,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+d-2,y,2.4,0,TAU);c.fill();c.strokeStyle=o.sac[1];c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x+d-12,y-16);c.quadraticCurveTo(x+d,y-22,x+d+12,y-16);c.stroke();});
 if(o.asagi){/* gözler tablete bakıyor */[-24,24].forEach(function(d){c.fillStyle='#e6b088';c.beginPath();c.moveTo(x+d-14,y+3);c.quadraticCurveTo(x+d,y-22,x+d+14,y+3);c.quadraticCurveTo(x+d,y+8,x+d-14,y+3);c.fill();c.strokeStyle='#4a3323';c.lineWidth=3;c.beginPath();c.moveTo(x+d-13,y+4);c.quadraticCurveTo(x+d,y+9,x+d+13,y+4);c.stroke();});}
 c.fillStyle='rgba(176,104,70,.5)';c.beginPath();c.ellipse(x,y+20,8,6,0,0,TAU);c.fill();c.fillStyle='rgba(214,120,96,.28)';[-38,38].forEach(function(d){c.beginPath();c.arc(x+d,y+26,12,0,TAU);c.fill();});
 if(o.asagi){c.strokeStyle='#8a4a3c';c.lineWidth=4;c.beginPath();c.moveTo(x-13,y+42);c.quadraticCurveTo(x,y+50,x+13,y+42);c.stroke();return k;}
 c.fillStyle='#7a2f2a';c.beginPath();c.moveTo(x-22,y+34);c.quadraticCurveTo(x,y+40,x+22,y+34);c.quadraticCurveTo(x+14,y+56,x,y+56);c.quadraticCurveTo(x-14,y+56,x-22,y+34);c.fill();c.fillStyle='#f1ece2';c.beginPath();c.moveTo(x-19,y+36);c.quadraticCurveTo(x,y+41,x+19,y+36);c.lineTo(x+15,y+43);c.quadraticCurveTo(x,y+47,x-15,y+43);c.fill();return k;}
function yuzler(R){[[['#c99a55','#8f6630'],0,0],[['#6b4632','#432818'],1,0],[['#3f3a36','#24201d'],0,0],[['#a4623a','#6e3c20'],0,1]].forEach(function(q,i){R['y_o'+i]=yuzYap(180,200,86,190,{sac:q[0],uzun:q[1],top:q[2],asagi:1});});R.y_v1=yuzYap(216,232,108,222,{sac:['#7b4a34','#4c2a1c'],uzun:1});R.y_v2=yuzYap(216,232,108,222,{sac:['#4a4744','#2a2826'],top:1});}
/* ---- bekleme sahnesi, üstten: bina içi, kafeterya, bahçe (960 x 660) ---- */
function bahceZemin(){return onb('bahce',1700,1500,function(c,W,H){c.translate(370,420);var q,x,y,R=rast(23);c.fillStyle='#74726f';c.fillRect(-370,-420,W,H);for(q=0;q<500;q++){c.fillStyle=q%2?'rgba(60,60,60,.12)':'rgba(150,150,146,.12)';c.fillRect(R()*W-370,R()*H-420,3+R()*7,2);}
  /* çim ve çalılar */c.fillStyle='#6b7f60';yr(c,20,440,500,250,40);c.fill();for(q=0;q<150;q++){c.strokeStyle=['#5b7152','#7a8f6c'][q%2];c.lineWidth=2;x=40+R()*460;y=462+R()*205;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y-8);c.moveTo(x,y);c.lineTo(x+3,y-7);c.stroke();}
  for(q=0;q<14;q++){x=44+q*35;c.fillStyle=['#50684a','#5a7452'][q%2];c.beginPath();c.arc(x,446+R()*8,20+R()*6,0,TAU);c.fill();}for(q=0;q<14;q++){c.fillStyle=['#b9a24e','#a9685c'][q%2];c.beginPath();c.arc(60+R()*430,520+R()*150,3.5,0,TAU);c.fill();}
  /* bina: çatısı açık */c.fillStyle='#4f5457';c.fillRect(24,64,536,346);c.fillStyle='#a5937a';c.fillRect(38,170,508,226);c.strokeStyle='rgba(80,62,42,.3)';c.lineWidth=1.5;for(y=192;y<396;y+=22){c.beginPath();c.moveTo(38,y);c.lineTo(546,y);c.stroke();}
  c.fillStyle='#a3a9a5';c.fillRect(38,78,508,94);c.fillStyle='#8d9490';c.fillRect(38,162,508,10);[70,180].forEach(function(x){c.fillStyle='#d3a93c';c.fillRect(x-4,88,88,56);c.fillStyle='#8496a0';c.fillRect(x,92,38,48);c.fillRect(x+42,92,38,48);});
  c.fillStyle='rgba(40,36,32,.25)';c.fillRect(424,262,116,12);c.fillStyle='#6f7a80';c.fillRect(420,206,114,60);c.fillStyle='#8b969b';c.fillRect(420,196,114,14);c.fillStyle='#5c666b';c.fillRect(428,214,98,3);
  c.fillStyle='#a5937a';c.fillRect(546,300,14,76);c.fillStyle='#8f8c86';c.fillRect(560,304,26,68);c.fillStyle='#a5a29b';c.fillRect(560,304,12,68);
  /* kafeterya: sağdaki küçük bina */c.fillStyle='#5a4335';c.fillRect(640,64,290,336);c.fillStyle='#b39c7e';c.fillRect(652,160,266,230);c.strokeStyle='rgba(80,62,42,.25)';for(x=652;x<918;x+=38){c.beginPath();c.moveTo(x,160);c.lineTo(x,390);c.stroke();}for(y=160;y<390;y+=38){c.beginPath();c.moveTo(652,y);c.lineTo(918,y);c.stroke();}
  c.fillStyle='#b7ab98';c.fillRect(652,76,266,86);c.fillStyle='#7a4b38';yr(c,700,84,170,28,6);c.fill();c.fillStyle='#ece4d2';c.font='800 17px sans-serif';c.textAlign='center';c.fillText('KAFETERYA',785,104);c.fillStyle='#8c6b4c';c.fillRect(664,136,242,34);c.fillStyle='#6f543b';c.fillRect(664,160,242,14);c.fillStyle='#b9bec0';yr(c,680,116,40,24,4);c.fill();for(q=0;q<5;q++){c.fillStyle='#e6e1d5';yr(c,750+q*28,124,16,14,3);c.fill();}
  c.fillStyle='#b39c7e';c.fillRect(740,390,80,12);});}
function bocekler(c,x,y,t){/* uğur böceği, karınca sırası, salyangoz: yavaş yürürler */
 var u=x+30+Math.sin(t*.35)*26;c.save();c.translate(u,y+4);if(Math.cos(t*.35)<0)c.scale(-1,1);c.strokeStyle='#26282a';c.lineWidth=2;for(var i=-1;i<2;i++){c.beginPath();c.moveTo(i*6,0);c.lineTo(i*7+Math.sin(t*6+i)*2,7);c.stroke();}c.fillStyle='#26282a';c.beginPath();c.arc(12,-3,5.5,0,TAU);c.fill();c.fillStyle='#b23a34';c.beginPath();c.ellipse(0,-3,13,9.5,0,0,TAU);c.fill();c.fillStyle='#26282a';[[-6,-6],[1,-8],[-2,0],[6,-3]].forEach(function(q){c.beginPath();c.arc(q[0],q[1],2.1,0,TAU);c.fill();});c.restore();
 for(i=0;i<6;i++){var a=(t*7+i*22)%190,k=x-40+a,n=y+34+Math.sin(a*.06)*5;c.globalAlpha*=1;c.fillStyle='#33271f';[[-4,3],[0,2.2],[4,2.6]].forEach(function(q){c.beginPath();c.arc(k+q[0],n,q[1],0,TAU);c.fill();});}
 var z=x+118+Math.sin(t*.12)*12;c.fillStyle='#b7a27c';yr(c,z-18,y+14,38,8,4);c.fill();c.fillStyle='#8c6b4c';c.beginPath();c.arc(z-2,y+8,12,0,TAU);c.fill();c.strokeStyle='#5f4631';c.lineWidth=2.4;c.beginPath();for(i=0;i<16;i++){var g=i*.6,r=1+i*.65;c.lineTo(z-2+Math.cos(g)*r,y+8+Math.sin(g)*r);}c.stroke();c.strokeStyle='#b7a27c';c.lineWidth=2;c.beginPath();c.moveTo(z+17,y+15);c.lineTo(z+21,y+4);c.stroke();}
function buyutec(c,x,y){c.strokeStyle='#7a5238';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+13,y+12);c.stroke();c.fillStyle='rgba(190,208,214,.45)';c.beginPath();c.arc(x+25,y+24,16,0,TAU);c.fill();c.strokeStyle='#3b4145';c.lineWidth=4;c.stroke();}
function saatCiz(c,x,y,r,t){c.fillStyle='#4c5357';c.beginPath();c.arc(x,y,r+5,0,TAU);c.fill();c.fillStyle='#dcd9ce';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle='#33393d';c.lineCap='round';c.lineWidth=2;for(var i=0;i<12;i++){var a=i*TAU/12;c.beginPath();c.moveTo(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82);c.lineTo(x+Math.cos(a)*r*.92,y+Math.sin(a)*r*.92);c.stroke();}[[t*TAU*1.5,r*.74,3],[t*TAU/8-1.2,r*.48,5]].forEach(function(q){c.lineWidth=q[2];c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(q[0])*q[1],y-Math.cos(q[0])*q[1]);c.stroke();});}
function masaCiz(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);golge(c,0,2,70,8,.4);c.fillStyle='#4a4e50';c.fillRect(-4,-66,8,66);c.fillRect(-26,-5,52,6);c.fillStyle='#8c6b4c';yr(c,-52,-74,104,10,4);c.fill();[-32,0,32].forEach(function(q,i){c.fillStyle=i===1?'#a9533c':'#dcd6c8';yr(c,q-7,-90,14,16,3);c.fill();});c.restore();}
function sandalye(c,x,y,s,k){c.save();c.translate(x,y);c.scale(s*k,s);c.strokeStyle='#4a4e50';c.lineWidth=5;c.beginPath();c.moveTo(-22,-118);c.lineTo(-18,0);c.moveTo(20,-58);c.lineTo(22,0);c.stroke();c.fillStyle='#8c6b4c';c.fillRect(-24,-62,50,8);yr(c,-28,-120,10,46,4);c.fill();c.restore();}
function bugu(c,x,y,t){c.save();c.strokeStyle='#d8d6cf';c.lineWidth=2.5;c.lineCap='round';for(var i=0;i<2;i++){c.globalAlpha=.4;c.beginPath();for(var k=0;k<8;k++)c.lineTo(x+i*6-3+Math.sin(t*1.6+k*.8+i)*2.5,y-k*4);c.stroke();}c.restore();}

/* 3 boyutlu yazıcı: v 0-1, turuncu arabayı kat kat basar */
function yazici(c,x,y,v,t){c.fillStyle='#33393d';c.fillRect(x-46,y-10,92,12);c.fillRect(x-46,y-100,8,92);c.fillRect(x+38,y-100,8,92);c.fillRect(x-46,y-106,92,10);c.fillStyle='rgba(150,166,174,.35)';c.fillRect(x-38,y-96,76,86);
 c.fillStyle='#c9772e';c.beginPath();c.arc(x+30,y-114,13,0,TAU);c.fill();c.fillStyle='#33393d';c.beginPath();c.arc(x+30,y-114,5,0,TAU);c.fill();
 c.fillStyle='#8b9498';c.fillRect(x-32,y-16,64,6);var h=34*v,n=x+Math.sin(t*1.7)*18*(v<1?1:0);c.save();c.beginPath();c.rect(x-40,y-16-h,80,h);c.clip();c.fillStyle='#d9802f';c.beginPath();c.moveTo(x-27,y-20);c.lineTo(x-27,y-34);c.lineTo(x-15,y-36);c.quadraticCurveTo(x-8,y-49,x+2,y-49);c.quadraticCurveTo(x+13,y-48,x+17,y-35);c.lineTo(x+27,y-32);c.lineTo(x+27,y-20);c.closePath();c.fill();c.save();c.clip();c.strokeStyle='rgba(120,60,10,.35)';c.lineWidth=1;for(var i=0;i<12;i++){c.beginPath();c.moveTo(x-28,y-18-i*3);c.lineTo(x+28,y-18-i*3);c.stroke();}c.restore();[-14,14].forEach(function(d){c.fillStyle='#a85c1b';c.beginPath();c.arc(x+d,y-22,6.5,0,TAU);c.fill();});c.restore();
 var ny=v<1?y-18-h:y-66;c.fillStyle='#5c666b';c.fillRect(x-38,ny-18,76,5);c.fillStyle='#22272a';c.fillRect(n-8,ny-24,16,14);cok(c,[n-5,ny-10,n+5,ny-10,n,ny-1]);c.fill();if(v<1){c.strokeStyle='#c9772e';c.lineWidth=2;c.beginPath();c.moveTo(n,ny-24);c.quadraticCurveTo(n+4,y-104,x+24,y-108);c.stroke();}}
/* sıkmalı oyuncak: k sıkma 0-1 */
function sikma(c,x,y,k){c.save();c.translate(x,y);c.scale(1+k*.28,1-k*.34);kure(c,0,0,13,['#8fd0c4','#4fa396','#2b6a60']);c.fillStyle='#1f3f3a';c.beginPath();c.arc(-4,-2,1.8,0,TAU);c.arc(4,-2,1.8,0,TAU);c.fill();c.strokeStyle='#1f3f3a';c.lineWidth=1.5;c.beginPath();c.arc(0,1,4.5,.3,2.84);c.stroke();c.restore();}

/* ---- yazıcı hayali: konsollar, basılmış anne figürü, ev ---- */
function elKonsol(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#23282b';yr(c,-46,-27,92,54,6);c.fill();c.fillStyle='#5b7f92';c.fillRect(-39,-21,78,42);c.fillStyle='#6b8f78';c.fillRect(-39,8,78,13);c.fillStyle='#d3a93c';c.beginPath();c.arc(12,-6,6,0,TAU);c.fill();c.fillStyle='#d9802f';c.fillRect(-22,-4,12,12);
 c.fillStyle='#3f8fa0';yr(c,-68,-28,23,56,[14,2,2,14]);c.fill();c.fillStyle='#c2574b';yr(c,45,-28,23,56,[2,14,14,2]);c.fill();c.fillStyle='#22272a';[[-57,-12],[57,8]].forEach(function(q){c.beginPath();c.arc(q[0],q[1],6.5,0,TAU);c.fill();});[[-57,6],[57,-14]].forEach(function(q){[[0,-5],[5,0],[0,5],[-5,0]].forEach(function(d){c.beginPath();c.arc(q[0]+d[0],q[1]+d[1],2.1,0,TAU);c.fill();});});c.restore();}
function buyukKonsol(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#24292c';yr(c,-32,-46,24,88,4);c.fill();c.fillStyle='#d8dbdb';c.beginPath();c.moveTo(-41,-52);c.quadraticCurveTo(-30,-46,-29,0);c.quadraticCurveTo(-30,38,-38,46);c.lineTo(-45,46);c.quadraticCurveTo(-40,0,-41,-52);c.fill();c.beginPath();c.moveTo(1,-52);c.quadraticCurveTo(-10,-46,-11,0);c.quadraticCurveTo(-10,38,-2,46);c.lineTo(5,46);c.quadraticCurveTo(0,0,1,-52);c.fill();c.fillStyle='#5b86a8';c.fillRect(-27,-30,2,56);
 c.translate(38,20);c.fillStyle='#d8dbdb';c.beginPath();c.moveTo(-26,-14);c.quadraticCurveTo(0,-20,26,-14);c.quadraticCurveTo(38,14,28,22);c.quadraticCurveTo(20,20,14,8);c.lineTo(-14,8);c.quadraticCurveTo(-20,20,-28,22);c.quadraticCurveTo(-38,14,-26,-14);c.fill();c.fillStyle='#24292c';yr(c,-10,-14,20,11,2);c.fill();[[-9,3],[9,3]].forEach(function(q){c.beginPath();c.arc(q[0],q[1],4.6,0,TAU);c.fill();});c.fillStyle='#8c9396';[[19,-9],[23,-5],[19,-1],[15,-5],[-19,-9],[-23,-5],[-19,-1],[-15,-5]].forEach(function(q){c.beginPath();c.arc(q[0],q[1],1.8,0,TAU);c.fill();});c.restore();}
/* turuncu iplikle basılmış anne: katman çizgili, ayağının altında tabla (160 x 330, ayak y 312) */
function basiliAnne(){return onb('basiliAnne',160,330,function(c,W,H){kisi(c,'anne',{x:78,y:308,s:.98,bas:'anne2',ph:0,amp:0,tut:[.18,-.18]});c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(214,128,52,.66)';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.fillStyle='rgba(110,56,10,.2)';for(var y=0;y<c.canvas.height;y+=6)c.fillRect(0,y,c.canvas.width,2);c.restore();});}
function basiliCiz(c,x,y,s,v){var o=basiliAnne(),h=o.h*v;c.fillStyle='#3a4044';yr(c,x-58*s,y-2*s,116*s,12*s,4*s);c.fill();if(h<2)return;c.drawImage(o.k,0,(o.h-h)*CZ,o.k.width,h*CZ,x-80*s,y-(h-16)*s,o.w*s,h*s);}
function hayalBulut(c,x,y,w,h){c.fillStyle='#e6e2d8';c.beginPath();c.ellipse(x,y,w*.46,h*.42,0,0,TAU);c.fill();for(var i=0;i<10;i++){var a=i*TAU/10;c.beginPath();c.arc(x+Math.cos(a)*w*.38,y+Math.sin(a)*h*.33,h*.2,0,TAU);c.fill();}}
function evZemin(){return onb('ev',1700,1500,function(c,W,H){c.translate(370,420);var x,y,q;c.fillStyle='#a39c8f';c.fillRect(-370,-420,W,900);c.fillStyle='#8a6f54';c.fillRect(-370,480,W,H);c.strokeStyle='rgba(60,42,26,.25)';c.lineWidth=2;for(y=504;y<1080;y+=30){c.beginPath();c.moveTo(-370,y);c.lineTo(W,y);c.stroke();}
  /* mutfak */c.fillStyle='#8f9c98';c.fillRect(-370,-420,712,900);c.fillStyle='#6f7a78';c.fillRect(-370,480,712,700);c.strokeStyle='rgba(50,60,60,.3)';for(x=-360;x<342;x+=54){c.beginPath();c.moveTo(x,480);c.lineTo(x,1080);c.stroke();}for(y=480;y<1080;y+=42){c.beginPath();c.moveTo(-370,y);c.lineTo(342,y);c.stroke();}
  c.fillStyle='#7a5f49';c.fillRect(20,80,220,96);c.fillStyle='#8c6e55';[26,99,172].forEach(function(x){c.fillRect(x,86,64,84);});c.fillStyle='#c9c4b8';[84,106,228].forEach(function(x){c.fillRect(x,124,3,16);});
  c.fillStyle='#b7b2a6';c.fillRect(-370,318,612,14);c.fillStyle='#7a5f49';c.fillRect(-370,332,612,148);c.fillStyle='#8c6e55';for(x=-360;x<230;x+=75)c.fillRect(x,340,66,130);c.fillStyle='#3a4044';c.fillRect(120,342,80,120);c.fillStyle='#59646a';c.fillRect(130,366,60,60);c.fillStyle='#3a4044';c.fillRect(118,310,86,8);c.fillStyle='#8d979b';yr(c,136,282,46,28,4);c.fill();c.fillStyle='#6b7478';c.fillRect(182,290,18,5);
  c.fillStyle='#b9bfc0';yr(c,252,150,84,330,6);c.fill();c.fillStyle='#959c9e';c.fillRect(252,270,84,3);c.fillRect(262,210,4,46);c.fillRect(262,286,4,60);
  c.fillStyle='#d8d2c4';c.fillRect(342,-420,14,900);
  /* oturma odası */c.fillStyle='#6d5140';yr(c,470,300,330,150,26);c.fill();c.fillStyle='#7f604c';yr(c,496,322,138,90,14);c.fill();yr(c,638,322,138,90,14);c.fill();c.fillStyle='#8f6e57';yr(c,484,400,302,46,14);c.fill();c.fillStyle='#6d5140';yr(c,456,356,40,126,16);c.fill();yr(c,776,356,40,126,16);c.fill();c.fillRect(486,440,300,40);
  c.fillStyle='#5f7f86';c.beginPath();c.ellipse(640,590,230,56,0,0,TAU);c.fill();c.fillStyle='#6f9097';c.beginPath();c.ellipse(640,588,180,40,0,0,TAU);c.fill();});}
/* pencere: g 0-1 bir gün (0 sabah, .25 öğle, .5 akşam, .75 gece), renk yumuşak akar */
var GOK=[[150,170,176],[128,160,184],[176,130,98],[52,62,84]],GUN=['Sabah','Öğle','Akşam','Gece'];
function gokPencere(c,x,y,w,h,g){g=((g%1)+1)%1;var i=Math.floor(g*4),f=yum(g*4-i),A=GOK[i],Z=GOK[(i+1)%4],r=A.map(function(v,k){return Math.round(kar(v,Z[k],f));});c.fillStyle='#cfc8b9';c.fillRect(x-8,y-8,w+16,h+16);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='rgb('+r+')';c.fillRect(x,y,w,h);
 function yay(b,rr,k){var t=((g-b+1.5)%1-.25)/.5;/* .5 = tepe */var a=Math.PI*(1-t);c.fillStyle=k;c.beginPath();c.arc(x+w/2+Math.cos(a)*w*.42,y+h*.9-Math.sin(a)*h*.68,rr,0,TAU);c.fill();}
 yay(.25,11,'#d6b14e');yay(.75,9,'#c9cbc6');c.fillStyle='#5a665f';c.beginPath();c.ellipse(x+w*.3,y+h+4,w*.5,18,0,0,TAU);c.ellipse(x+w*.85,y+h+6,w*.4,20,0,0,TAU);c.fill();c.restore();c.fillStyle='#cfc8b9';c.fillRect(x+w/2-3,y,6,h);return GUN[Math.floor(((g+.125)%1)*4)];}
function tvCiz(c,x,y,t,ac){c.fillStyle='#6d5140';c.fillRect(x-60,y,120,60);c.fillStyle='#7f604c';c.fillRect(x-54,y+8,52,44);c.fillRect(x+2,y+8,52,44);c.fillStyle='#1f2426';yr(c,x-72,y-104,144,96,5);c.fill();c.fillRect(x-8,y-8,16,8);c.fillStyle='#343c40';c.fillRect(x-66,y-98,132,84);if(ac>0){c.save();c.globalAlpha*=ac;c.beginPath();c.rect(x-66,y-98,132,84);c.clip();c.fillStyle='#5d8496';c.fillRect(x-66,y-98,132,84);c.fillStyle='#6b8f78';c.fillRect(x-66,y-40,132,30);var b=x-40+((t*16)%84);c.fillStyle='#c2574b';c.beginPath();c.arc(b,y-46-Math.abs(Math.sin(t*2))*20,9,0,TAU);c.fill();c.fillStyle='#d3a93c';c.fillRect(x+22,y-62,20,22);c.fillStyle='rgba(30,34,36,.75)';c.fillRect(x-66,y-24,132,10);c.fillStyle='#d8d5cb';cok(c,[x-60,y-22,x-60,y-16,x-54,y-19]);c.fill();c.fillStyle='#8a8f90';c.fillRect(x-48,y-20,104,3);c.fillStyle='#c2574b';c.fillRect(x-48,y-20,(t*5)%104,3);c.restore();}}
