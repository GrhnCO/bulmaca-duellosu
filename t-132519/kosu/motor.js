/* Bölüm: gri scooter'la sahil kasabası turu. Baba sürer, çocuk arkada; ikisi de kasklı. Tek düğme KORNA: selam verir, yoldaki hayvanları uyarır.
   Çarpışma yok: hayvan yoldayken scooter kendiliğinden durur. */
'use strict';
(function(){
if(typeof document==='undefined')return;
var M=null,SON=16700,DON=11300,DIK=[14080,14840],HIZ=330;
var KASK={baba:['#7d858b','#50575d','#24292d','#c9cdcf'],cocuk:['#f29a4a','#d8731c','#83400a','#f0e2bd']};

/* ---- yol ---- */
var TEPE=[[2900,3900,120],[4300,5500,130],[6500,7900,-250],[9300,9900,36],[10000,10600,-36],[12500,13100,44],[13200,13800,-44],[14000,14900,310],[15350,16200,-310]];
function yuks(x){var h=0;TEPE.forEach(function(t){h+=t[2]*yum((x-t[0])/(t[1]-t[0]));});return h;}
function zem(x){return 596-yuks(x);}
function egim(x){return Math.atan2(zem(x+95)-zem(x-95),190);}
function kara(x){return Math.max(1-yum((x-7300)/900),yum((x-13950)/300)*(1-yum((x-15700)/500)));}/* 1 yamaç, 0 deniz kıyısı */

/* yol boyu: ev, ağaç, değirmen, tekne... */
var YOL=[];(function(){var R=rast(41),x=-420,i=0;
 while(x<2900){YOL.push({t:'ev',i:i%4,x:x,w:430});x+=430+(R()<.45?120:16);i++;}
 [3080,3420,4060,4420,5080,5900,6380].forEach(function(q,k){YOL.push({t:k%2?'zeytin':'mandalina',x:q});});
 YOL.push({t:'ev',i:2,x:3560,w:430});[4700,5400,6120].forEach(function(q,k){YOL.push({t:'degirmen',x:q,f:k});});
 YOL.push({t:'ev',i:1,x:6560,w:430},{t:'ev',i:3,x:7060,w:430});
 for(x=8150,i=0;x<13900;x+=390+R()*170,i++)if(Math.abs(x-DON)>330)YOL.push({t:i%3===1?'tekne':'palmiye',x:x,f:i});
 [1080,2360].forEach(function(q){YOL.push({t:'saksi',x:q});});YOL.push({t:'degirmen',x:14980,f:3},{t:'zeytin',x:14330},{t:'mandalina',x:14640},{t:'zeytin',x:15640},{t:'palmiye',x:16350},{t:'palmiye',x:17150});
 [8450,9150,10400,12250,13700,16600].forEach(function(q){YOL.push({t:'fener',x:q});});
})();
var DOST=[{x:760,b:'veli1',y:'y_v1',s:'Kolay gelsin!'},{x:1980,b:'ogr0',y:'y_o0',s:'Merhaba!'},{x:3300,b:'ogr1',y:'y_o1',s:'Selam!'},{x:4980,b:'veli2',y:'y_v2',s:'İyi yolculuklar!'},{x:6900,b:'ogr2',y:'y_o2',s:'Heey!'},{x:8800,b:'veli1',y:'y_v1',s:'Yolunuz açık olsun!'},{x:10050,b:'ogr3',y:'y_o3',s:'Merhaba!'},{x:12700,b:'veli2',y:'y_v2',s:'Güle güle!'},{x:15080,b:'ogr0',y:'y_o0',s:'Yaşasın, çıktınız!'}];
var HAYVAN=[{x:1520,t:'kedi',s:'Miyav!'},{x:5650,t:'keci',s:'Meee!'},{x:9620,t:'ordek',s:'Vak vak vak!'},{x:13450,t:'kedi',s:'Miyav!',r:1}];
var BAL=[1200,2620,3700,3860,5250,6050,7350,7500,7650,8650,9900,10700,12950,13100,14950,15500,15650,15800];

/* ---- çizimler ---- */
function begonvil(c,x,y,r,R){for(var i=0;i<r*1.1;i++){var a=R()*TAU,d=Math.sqrt(R())*r;c.fillStyle=['#a8467c','#93386b','#b75f8f','#7f2f5c','#5f7350'][R()*5|0];c.beginPath();c.ellipse(x+Math.cos(a)*d*1.25,y+Math.sin(a)*d*.8,6+R()*5,5+R()*4,R()*3,0,TAU);c.fill();}}
function evC(i){return onb('m_ev'+i,440,430,function(c,W,H){var R=rast(91+i*13),h=[230,275,215,250][i],y=350-h,mv=['#4c7391','#557d74','#4c7391','#7a6b52'][i],k;
 function duvar(x,y,w,h){var g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#d3d0c8');g.addColorStop(.75,'#cbc8c0');g.addColorStop(1,'#b2b0aa');c.fillStyle=g;c.fillRect(x,y,w,h);c.fillStyle='#bdbab3';c.fillRect(x-4,y-7,w+8,9);}
 duvar(16,y+(i%2?70:0),236,h+80-(i%2?70:0));duvar(236,y+(i%2?0:84),186,h+80-(i%2?0:84));
 function kemer(x,y,w,h,r){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,Math.PI,0);c.lineTo(x+w,y+h);c.closePath();c.fillStyle=r;c.fill();}
 function penc(x,y){c.fillStyle='#8d979c';c.fillRect(x,y,34,46);c.strokeStyle='#e0ddd5';c.lineWidth=3;c.strokeRect(x,y,34,46);c.beginPath();c.moveTo(x+17,y);c.lineTo(x+17,y+46);c.stroke();c.fillStyle=mv;[x-20,x+36].forEach(function(q){c.fillRect(q,y-2,18,50);c.fillStyle='rgba(20,30,40,.22)';for(var j=0;j<6;j++)c.fillRect(q+3,y+4+j*8,12,2);c.fillStyle=mv;});c.fillStyle='#b9b5ab';c.fillRect(x-4,y+48,42,5);}
 var u=y+(i%2?70:0),v=y+(i%2?0:84);penc(66,u+34);if(i!==2)penc(166,u+34);penc(300,v+38);if(i%2)penc(354,v+118);
 c.fillStyle='#b9b5ab';kemer(98,246,66,106,'#b9b5ab');kemer(104,252,54,100,mv);c.fillStyle='rgba(20,30,40,.25)';c.fillRect(130,254,2,98);c.fillStyle='#cfc58f';c.beginPath();c.arc(138,308,3,0,TAU);c.fill();
 c.fillStyle='#d3d0c8';c.fillRect(40,u-38,26,34);c.fillStyle='#8f8b84';c.fillRect(38,u-42,30,6);
 /* merdivenli taş, begonvil */c.strokeStyle='#5d4a3a';c.lineWidth=6;c.beginPath();c.moveTo(228,352);c.quadraticCurveTo(214,270,238,v>u?v+6:u+20);c.stroke();begonvil(c,226,(v>u?v:u)+26,56,R);begonvil(c,190,234,34,R);begonvil(c,262,(v>u?v:u)+70,34,R);
 for(k=0;k<3;k++){c.fillStyle='#a3644a';cok(c,[292+k*40,352,288+k*40,328,314+k*40,328,310+k*40,352]);c.fill();for(var j=0;j<14;j++){c.fillStyle=j%3?'#5f7350':['#b4584f','#c9a04a','#a8467c'][k];c.beginPath();c.arc(301+k*40+(R()-.5)*30,320-R()*20,5,0,TAU);c.fill();}}
 c.fillStyle='rgba(120,112,100,.5)';c.fillRect(12,344,412,8);});}
function agacM(t){return onb('m_'+t,240,280,function(c,W,H){var R=rast(t==='zeytin'?5:9),i;c.strokeStyle='#5f5346';c.lineCap='round';[[120,270,112,190,20],[112,200,80,140,11],[114,196,154,138,11]].forEach(function(q){c.lineWidth=q[4];c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke();});
 for(i=0;i<230;i++){var a=R()*TAU,d=Math.sqrt(R());c.fillStyle=(t==='zeytin'?['#7e8d74','#6a7a62','#93a087','#586852']:['#54703f','#476236','#648049','#3b532e'])[R()*4|0];c.beginPath();c.ellipse(118+Math.cos(a)*d*96,112+Math.sin(a)*d*72,11,7,R()*3,0,TAU);c.fill();}
 if(t==='mandalina')for(i=0;i<20;i++){var b=R()*TAU,e=Math.sqrt(R())*.92;kure(c,118+Math.cos(b)*e*88,114+Math.sin(b)*e*66,8,['#efab55','#d9812a','#9a5210']);}});}
function degirmenG(){return onb('m_deg',220,330,function(c){var g=c.createLinearGradient(40,0,180,0);g.addColorStop(0,'#d2cfc7');g.addColorStop(.6,'#c4c1b9');g.addColorStop(1,'#a3a19b');c.fillStyle=g;cok(c,[48,322,60,120,160,120,172,322]);c.fill();c.fillStyle='#75604b';cok(c,[50,124,110,52,170,124]);c.fill();c.strokeStyle='rgba(50,38,26,.4)';c.lineWidth=2;for(var i=0;i<9;i++){c.beginPath();c.moveTo(110,54);c.lineTo(54+i*14,123);c.stroke();}c.fillStyle='#5c4b3b';yr(c,92,256,38,66,16);c.fill();c.fillStyle='#7f8a90';yr(c,98,166,24,26,4);c.fill();});}
function kanatlar(c,x,y,a){c.save();c.translate(x,y);c.rotate(a);for(var i=0;i<8;i++){c.rotate(TAU/8);c.strokeStyle='#6d5b49';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(0,-104);c.stroke();c.fillStyle='rgba(212,207,194,.9)';cok(c,[2,-30,2,-102,30,-88,24,-34]);c.fill();}c.fillStyle='#5c4b3b';c.beginPath();c.arc(0,0,9,0,TAU);c.fill();c.restore();}
function palmiye(){return onb('m_palm',260,330,function(c){c.strokeStyle='#77654f';c.lineCap='round';for(var i=0;i<22;i++){c.lineWidth=17-i*.3;c.strokeStyle=i%2?'#77654f':'#6a5945';c.beginPath();c.moveTo(130+Math.sin(i/14)*16,322-i*10);c.lineTo(130+Math.sin((i+1)/14)*16,312-i*10);c.stroke();}
 for(i=0;i<11;i++){var a=-2.9+i*.27*1.03,e=[146+Math.cos(a)*108,100+Math.sin(a)*66+34],k=[146+Math.cos(a)*66,100+Math.sin(a)*78-12];c.strokeStyle=['#5b7450','#4c6443','#6a8259'][i%3];for(var j=0;j<=22;j++){var t=j/22,x=(1-t)*(1-t)*146+2*(1-t)*t*k[0]+t*t*e[0],y=(1-t)*(1-t)*100+2*(1-t)*t*k[1]+t*t*e[1];c.lineWidth=3.4;c.beginPath();c.moveTo(x-7*(1-t),y);c.lineTo(x+(e[0]-146)*.09,y+22*(1-t*.6));c.moveTo(x,y);c.lineTo(x-(e[0]-146)*.03,y+20*(1-t*.5));c.stroke();}}});}
function gulet(i){return onb('m_gul'+i,360,300,function(c){c.strokeStyle='#6b533c';c.lineWidth=6;c.beginPath();c.moveTo(130,216);c.lineTo(130,30);c.moveTo(236,212);c.lineTo(236,56);c.stroke();c.fillStyle='#c9c5b9';cok(c,[136,40,136,196,222,196]);c.fill();cok(c,[124,44,124,190,34,206]);c.fill();c.fillStyle='#b9b5a9';cok(c,[242,66,242,192,318,196]);c.fill();
 c.fillStyle=['#7d5a3c','#4e6a80','#7b4640'][i%3];c.beginPath();c.moveTo(14,204);c.quadraticCurveTo(170,226,344,196);c.quadraticCurveTo(318,250,276,256);c.lineTo(70,256);c.quadraticCurveTo(34,244,14,204);c.fill();c.fillStyle='rgba(235,230,218,.75)';c.beginPath();c.moveTo(18,210);c.quadraticCurveTo(170,232,340,203);c.lineTo(337,209);c.quadraticCurveTo(170,239,22,217);c.fill();c.fillStyle='#8b949a';for(var k=0;k<6;k++){c.beginPath();c.arc(90+k*32,238,5,0,TAU);c.fill();}});}
/* karşı kıyıdaki kale: kuleler ve surlar */
function kale(){return onb('m_kale',760,230,function(c){var R=rast(15);function k(x,y,w,h,r){c.fillStyle=r;c.fillRect(x,y,w,h);for(var i=0;i<w-6;i+=16)c.fillRect(x+i,y-9,10,10);}
 c.fillStyle='#7d7f6d';c.beginPath();c.moveTo(0,230);c.quadraticCurveTo(80,176,200,170);c.lineTo(600,168);c.quadraticCurveTo(700,180,760,230);c.fill();
 k(110,140,540,66,'#a79d8a');k(170,64,74,130,'#b0a693');k(300,30,86,160,'#b7ad9a');k(430,56,70,130,'#aba18e');k(560,88,80,110,'#b0a693');
 c.globalCompositeOperation='source-atop';for(var i=0;i<240;i++){c.fillStyle='rgba(80,72,58,'+(.06+R()*.1)+')';c.fillRect(112+R()*532,60+R()*140,9+R()*7,4);}c.globalCompositeOperation='source-over';c.fillStyle='#6f6757';[[198,96],[334,66],[334,110],[458,90],[592,122]].forEach(function(q){yr(c,q[0],q[1],13,24,6);c.fill();});
 c.strokeStyle='#6b6252';c.lineWidth=3;c.beginPath();c.moveTo(343,30);c.lineTo(343,-2);c.stroke();});}
function uzakTepe(){return onb('m_tepe',1700,190,function(c,W,H){var R=rast(63),x,i;c.fillStyle='#93a0a0';c.beginPath();c.moveTo(0,H);for(x=0;x<=W;x+=20)c.lineTo(x,96-Math.sin(x/W*TAU*2)*34-Math.sin(x/W*TAU*5+1)*13);c.lineTo(W,H);c.fill();c.fillStyle='#8b9686';c.beginPath();c.moveTo(0,H);for(x=0;x<=W;x+=20)c.lineTo(x,138-Math.sin(x/W*TAU*3+2)*18);c.lineTo(W,H);c.fill();for(i=0;i<130;i++){var w=13+R()*13;x=R()*(W-30);var y=130+R()*46;c.fillStyle=R()<.5?'#c3c3bd':'#b7b8b3';c.fillRect(x,y,w,11);c.fillStyle='#8b979c';c.fillRect(x+4,y+4,3,4);}});}
/* gri scooter, sağa bakar. Ölçüler gerçek orana göre: 160 piksel = 1 metre. Marka ve yazı yok */
function teker(c,x,don){c.save();c.translate(x,-33);c.fillStyle='#1c1e20';c.beginPath();c.arc(0,0,33,0,TAU);c.fill();c.fillStyle='#33373a';c.beginPath();c.arc(0,0,26,0,TAU);c.fill();c.fillStyle='#8b9195';c.beginPath();c.arc(0,0,20,0,TAU);c.fill();c.fillStyle='#4b5054';c.beginPath();c.arc(0,0,15,0,TAU);c.fill();c.rotate(don);c.strokeStyle='#979da1';c.lineWidth=6;for(var i=0;i<3;i++){c.rotate(TAU/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-18);c.stroke();}c.fillStyle='#777d81';c.beginPath();c.arc(0,0,7,0,TAU);c.fill();c.restore();}
function skuter(c,don){golge(c,0,2,140,13,.5);
 /* motor, amortisör, arka tekerin önü */teker(c,-95,don);c.fillStyle='#2f3336';yr(c,-108,-50,92,26,12);c.fill();c.fillStyle='#555b5f';yr(c,-100,-46,46,18,9);c.fill();c.strokeStyle='#23272a';c.lineWidth=7;c.beginPath();c.moveTo(-99,-46);c.lineTo(-88,-82);c.stroke();
 /* çatal, ön teker, çamurluk */c.strokeStyle='#6f7579';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(95,-33);c.lineTo(74,-84);c.stroke();teker(c,95,don);
 var g=c.createLinearGradient(0,-130,0,-40);g.addColorStop(0,'#a4aaae');g.addColorStop(.45,'#858c91');g.addColorStop(1,'#5a6165');
 c.fillStyle=g;c.beginPath();c.moveTo(56,-46);c.quadraticCurveTo(70,-78,102,-74);c.quadraticCurveTo(130,-66,134,-36);c.quadraticCurveTo(118,-62,94,-62);c.quadraticCurveTo(72,-60,64,-40);c.closePath();c.fill();
 /* direksiyon: krom boru, yuvarlak gösterge, ayna */c.strokeStyle='#b9bec1';c.lineWidth=6;c.beginPath();c.moveTo(64,-126);c.lineTo(56,-150);c.quadraticCurveTo(54,-156,42,-153);c.stroke();c.strokeStyle='#26292b';c.lineWidth=9;c.beginPath();c.moveTo(46,-154);c.lineTo(32,-151);c.stroke();c.strokeStyle='#8f9599';c.lineWidth=3;c.beginPath();c.moveTo(54,-154);c.lineTo(58,-186);c.stroke();c.fillStyle='#2b2f32';c.beginPath();c.ellipse(57,-194,7,12,.15,0,TAU);c.fill();c.fillStyle='#3a3f43';c.beginPath();c.ellipse(64,-152,10,8,-.5,0,TAU);c.fill();
 /* ön göğüs: üstte yuvarlak far, altta sinyal */c.fillStyle=g;c.beginPath();c.moveTo(52,-134);c.quadraticCurveTo(80,-140,88,-122);c.quadraticCurveTo(98,-100,86,-78);c.quadraticCurveTo(76,-56,58,-38);c.lineTo(40,-38);c.quadraticCurveTo(60,-80,52,-134);c.closePath();c.fill();c.fillStyle='#34393c';c.beginPath();c.moveTo(52,-132);c.quadraticCurveTo(58,-80,38,-38);c.lineTo(46,-38);c.quadraticCurveTo(66,-82,60,-134);c.closePath();c.fill();
 c.fillStyle='#c2c7ca';c.beginPath();c.ellipse(85,-114,11,15,-.12,0,TAU);c.fill();c.fillStyle='#e6e0c4';c.beginPath();c.ellipse(88,-114,8,12,-.12,0,TAU);c.fill();c.fillStyle='#cf8a35';c.beginPath();c.ellipse(86,-90,6,7,0,0,TAU);c.fill();
 /* düz ayak yeri */c.fillStyle='#2e3235';yr(c,-14,-50,72,12,5);c.fill();c.fillStyle=g;cok(c,[-20,-40,56,-40,50,-26,-10,-26]);c.fill();
 /* arka gövde */g=c.createLinearGradient(0,-104,0,-38);g.addColorStop(0,'#a9afb3');g.addColorStop(.4,'#868d92');g.addColorStop(1,'#565d61');c.fillStyle=g;c.beginPath();c.moveTo(-4,-46);c.quadraticCurveTo(2,-84,-8,-100);c.lineTo(-112,-104);c.quadraticCurveTo(-142,-104,-138,-88);c.quadraticCurveTo(-120,-70,-86,-68);c.quadraticCurveTo(-52,-64,-38,-38);c.lineTo(-10,-38);c.closePath();c.fill();
 c.strokeStyle='rgba(35,40,44,.4)';c.lineWidth=2;c.beginPath();c.moveTo(-10,-84);c.quadraticCurveTo(-60,-90,-130,-92);c.stroke();c.fillStyle='#a13a36';c.beginPath();c.ellipse(-137,-94,6,9,.2,0,TAU);c.fill();c.fillStyle='#cf8a35';c.beginPath();c.arc(-128,-82,5,0,TAU);c.fill();
 c.fillStyle='#2b2f31';c.beginPath();c.moveTo(-100,-70);c.quadraticCurveTo(-134,-66,-142,-44);c.lineTo(-134,-42);c.quadraticCurveTo(-124,-58,-98,-60);c.fill();
 /* sele, arka demir */c.fillStyle='#26292b';c.beginPath();c.moveTo(-2,-102);c.quadraticCurveTo(-4,-114,-24,-113);c.lineTo(-58,-111);c.quadraticCurveTo(-66,-119,-84,-118);c.lineTo(-112,-117);c.quadraticCurveTo(-120,-112,-116,-102);c.closePath();c.fill();c.strokeStyle='#2b2f31';c.lineWidth=5;c.beginPath();c.moveTo(-108,-104);c.lineTo(-146,-112);c.lineTo(-146,-120);c.stroke();}
function kedi(c,x,y,s,r,yon,yur,t){var k=r?['#8d8f90','#5f6366']:['#d49a58','#a86c30'];c.save();c.translate(x,y);c.scale(s*yon,s);golge(c,0,2,40,6,.35);c.strokeStyle=k[1];c.lineCap='round';c.lineWidth=7;c.beginPath();c.moveTo(-28,-26);c.quadraticCurveTo(-50,-34,-44,-58+Math.sin(t*2)*5);c.stroke();[-22,-14,16,24].forEach(function(q,i){c.lineWidth=7;c.beginPath();c.moveTo(q,-20);c.lineTo(q+(yur?Math.sin(t*9+i*1.7)*8:0),-2);c.stroke();});c.fillStyle=k[0];c.beginPath();c.ellipse(0,-27,32,14,0,0,TAU);c.fill();c.fillStyle=k[1];[-12,0,12].forEach(function(q){c.fillRect(q,-40,4,12);});c.fillStyle=k[0];c.beginPath();c.arc(33,-41,15,0,TAU);c.fill();cok(c,[21,-50,23,-65,32,-55]);c.fill();cok(c,[34,-55,43,-65,45,-50]);c.fill();c.fillStyle='#23282c';c.beginPath();c.arc(33,-43,2.4,0,TAU);c.arc(42,-43,2.4,0,TAU);c.fill();c.fillStyle='#b4685f';c.beginPath();c.arc(39,-37,2,0,TAU);c.fill();c.restore();}
function keci(c,x,y,s,yon,yur,t){c.save();c.translate(x,y);c.scale(s*yon,s);golge(c,0,2,54,7,.35);c.strokeStyle='#8f8575';c.lineWidth=8;c.lineCap='round';[-32,-22,22,32].forEach(function(q,i){c.beginPath();c.moveTo(q,-40);c.lineTo(q+(yur?Math.sin(t*8+i*1.7)*10:0),-2);c.stroke();});c.fillStyle='#c4bba9';c.beginPath();c.ellipse(0,-56,44,23,0,0,TAU);c.fill();c.fillStyle='#8a6f54';c.beginPath();c.ellipse(-12,-62,20,14,.2,0,TAU);c.fill();c.fillStyle='#c4bba9';cok(c,[30,-60,46,-98,62,-92,46,-50]);c.fill();c.beginPath();c.ellipse(60,-94,18,11,.35,0,TAU);c.fill();c.strokeStyle='#6d6252';c.lineWidth=5;c.beginPath();c.moveTo(50,-102);c.quadraticCurveTo(42,-122,28,-118);c.stroke();c.fillStyle='#a99f8c';c.beginPath();c.ellipse(44,-94,12,5,-.5,0,TAU);c.fill();cok(c,[62,-86,70,-84,64,-70]);c.fill();c.fillStyle='#23282c';c.beginPath();c.arc(61,-97,2.6,0,TAU);c.fill();c.restore();}
function ordekC(c,x,y,s,yavru,t){c.save();c.translate(x,y-Math.abs(Math.sin(t*7))*3);c.scale(s,s);var k=yavru?['#e3c565','#b8963a']:['#cfccc2','#a19d92'];c.fillStyle=k[0];c.beginPath();c.moveTo(-34,-30);c.quadraticCurveTo(-10,-34,10,-28);c.quadraticCurveTo(24,-6,0,-6);c.quadraticCurveTo(-24,-6,-34,-30);c.fill();c.beginPath();c.arc(14,-42,12,0,TAU);c.fill();c.fillRect(4,-42,14,18);c.fillStyle=k[1];c.beginPath();c.ellipse(-8,-20,14,7,.1,0,TAU);c.fill();c.fillStyle='#d08a35';cok(c,[24,-44,38,-39,24,-36]);c.fill();c.fillRect(-4,-7,3,8);c.fillRect(5,-7,3,8);c.fillStyle='#23282c';c.beginPath();c.arc(17,-45,2.2,0,TAU);c.fill();c.restore();}
function dondurmaci(c,x,y){c.save();c.translate(x,y);golge(c,0,2,130,12,.4);c.fillStyle='#a5583f';c.fillRect(-104,-128,208,120);c.fillStyle='#8c4733';for(var i=0;i<7;i++)c.fillRect(-104+i*30,-128,3,120);c.fillStyle='#ccc6b8';c.fillRect(-114,-138,228,14);c.strokeStyle='#6d6458';c.lineWidth=7;c.beginPath();c.moveTo(-98,-134);c.lineTo(-98,-262);c.moveTo(98,-134);c.lineTo(98,-262);c.stroke();for(i=0;i<8;i++){c.fillStyle=i%2?'#c4beb0':'#5c8079';c.beginPath();c.moveTo(-128+i*32,-262);c.lineTo(-96+i*32,-262);c.lineTo(-96+i*32,-230);c.arc(-112+i*32,-230,16,0,Math.PI);c.closePath();c.fill();}c.fillStyle='#d8d3c6';yr(c,-84,-112,168,40,8);c.fill();c.fillStyle='#3b3f41';c.font='800 25px system-ui,sans-serif';c.textAlign='center';c.fillText('DONDURMA',0,-83);c.restore();}
var TAT=[['Limon','#dccb6a','#b39f3b'],['Çilek','#cf7f88','#a4525d'],['Çikolata','#80573f','#573823'],['Mandalina','#dc974b','#ad6a20']];
function kulah(c,x,y,s,top){c.save();c.translate(x,y);c.scale(s,s);top.forEach(function(q,i){if(i<3){c.fillStyle=TAT[q][1];c.beginPath();c.arc(0,-40-i*34,27-i*2,0,TAU);c.fill();c.fillStyle=TAT[q][2];c.globalAlpha=.4;c.beginPath();c.arc(9,-34-i*34,16,0,TAU);c.fill();c.globalAlpha=1;}});c.fillStyle='#c4935a';cok(c,[-25,-34,25,-34,0,48]);c.fill();c.strokeStyle='#97693a';c.lineWidth=2.5;c.beginPath();for(var i=0;i<4;i++){c.moveTo(-22+i*11,-33);c.lineTo(-4+i*7,24-Math.abs(i-1)*8);c.moveTo(22-i*11,-33);c.lineTo(4-i*7,24-Math.abs(i-1)*8);}c.stroke();c.restore();}

/* ---- oyun ---- */
function yeni(){M={mod:'bekle',t:0,mt:0,x:140,v:0,don:0,cam:0,cy:0,sel:{},hay:{},bal:{},say:0,by:0,kor:9,ucus:[],balon:null,ip:null,kc:0,top:[],btop:[],kt:0};M.cam=M.x-VW*.36;M.cy=0;window.__motor=M;}
function soz(k,m,s){OKU.konus(M,k,m,s||2);}
function ipucu(m,s){M.ip={m:m,t:Math.max(s||3,OKU.sure(m))};}
function basla(){ORTAK.sesAc();yeni();M.mod='kask';soz('baba','Önce kasklar!',60);}
function surdur(o){basla();if(typeof o.x!=='number')return;M.mod='sur';M.kc=2;M.x=Math.max(140,o.x-80);M.sel=o.sel||{};M.hay=o.hay||{};M.bal=o.bal||{};M.say=o.say||0;M.by=o.by||0;M.dn=o.dn;M.cam=M.x-VW*.36;M.cy=yuks(M.x+80);M.balon=null;ipucu('Kaldığın yerden devam!',3);}
function yarim(){return M&&(M.mod==='sur'||M.mod==='dondurma')&&M.x>400?{x:M.x,sel:M.sel,hay:M.hay,bal:M.bal,say:M.say,by:M.by,dn:M.mod==='sur'?M.dn:0}:null;}
function dostY(q){return zem(q.x)-40;}
function tus(){var g=M;if(!g)return;
 if(g.mod==='kask'){if(g.kc<2&&g.mt>.5){g.kc++;g.mt=0;ORTAK.ses('al');if(g.kc===1)soz('baba','Benimki tamam. Şimdi seninki!',60);else soz('cocuk','Hazırım baba!',2);}return;}
 if(g.mod==='sur'&&dik()){g.gaz=Math.min(1,(g.gaz||0)+.24);ORTAK.ses('mot');return;}
 if(g.mod!=='sur'||g.kor<.5)return;g.kor=0;ORTAK.ses('korna');
 HAYVAN.forEach(function(h,i){if(!g.hay[i]&&h.x-g.x>40&&h.x-g.x<520){g.hay[i]=.001;ORTAK.ses(h.t==='ordek'?'vak':'miy');soz('h'+i,h.s,1.8);}});
 DOST.forEach(function(q,i){if(!g.sel[i]&&Math.abs(q.x-g.x-40)<330){g.sel[i]=g.t||1;g.say++;soz('d'+i,q.s,2);g.ucus.push({t:0,x:q.x,y:dostY(q)-190,n:1});}});}
/* bölümün büyük anı: dik yokuş. GAZ düğmesine bastıkça hızlanır, basmazsa yavaş yavaş yine çıkar; geri kaymaz */
function dik(){return M.x>DIK[0]&&M.x<DIK[1];}
function adim(dt){var g=M;if(!g)return;g.t+=dt;g.mt+=dt;g.kor+=dt;OKU.konusAdim(g,dt);if(g.ip&&(g.ip.t-=dt)<=0)g.ip=null;
 g.ucus=g.ucus.filter(function(u){u.t+=dt/.8;if(u.t>=1){if(!u.n)g.by++;ORTAK.ses('bal');return false;}return true;});
 var hed=0;
 if(g.mod==='kask'){if(g.kc===2&&g.mt>1.1){g.mod='sur';soz('baba','Sıkı tutun, gidiyoruz!',2.4);ipucu('Parmağını ileri it, sür',4);}}
 else if(g.mod==='sur'){hed=Math.max(0,ORTAK.hiz())*HIZ;
  HAYVAN.forEach(function(h,i){var u=h.x-g.x-185;if(g.hay[i]){if(g.hay[i]<1)g.hay[i]=Math.min(1,g.hay[i]+dt/(h.t==='ordek'?3.4:1.5));if(g.hay[i]<(h.t==='ordek'?.9:.6)&&u>-60)hed=Math.min(hed,Math.max(0,u-20)*1.6);}
   else if(u>-60){hed=Math.min(hed,Math.sqrt(Math.max(0,2*200*(u-4))));if(u<330&&!g['hi'+i]){g['hi'+i]=1;ipucu('Yolda biri var! KORNA çal',60);}}
   if(g.hay[i]&&g['hi'+i]===1){g['hi'+i]=2;g.ip=null;}});
  DOST.forEach(function(q,i){if(i<2&&!g.sel[i]&&!g['di'+i]&&q.x-g.x<330){g['di'+i]=1;ipucu('KORNA çal, sana el sallasın',3.4);}});
  if(dik()){g.gaz=Math.max(0,(g.gaz||0)-dt*.5);hed*=.12+.8*g.gaz;if(!g.b1){g.b1=1;ipucu('En dik yokuş! GAZ düğmesine bas bas bas!',60);soz('baba','Bu yokuş çok dik! Yardım et!',2.4);}if(g.x>14500&&!g.b2){g.b2=1;soz('cocuk','Hadi motor, az kaldı!',2.2);}}
  else if(g.b1===1&&g.x>DIK[1]){g.b1=2;g.ip=null;g.yz=1;ORTAK.ses('var');soz('baba','Başardık! En tepedeyiz!',2.4);}
  if(!g.dn&&DON-90-g.x<420)hed=Math.min(hed,Math.sqrt(Math.max(0,2*200*(DON-90-g.x))));
  if(SON-g.x<420)hed=Math.min(hed,Math.sqrt(Math.max(0,2*200*(SON-g.x))));
  g.v+=kl(hed-g.v,-520*dt,210*dt);if(g.v<2&&hed<2)g.v=0;g.x+=g.v*dt;g.don+=g.v*dt/33;
  BAL.forEach(function(b,i){if(!g.bal[i]&&g.x+10>b){g.bal[i]=1;g.ucus.push({t:0,x:b,y:balY(b)});}});
  if(g.v>40&&(g.ms=(g.ms||0)-dt*(.6+g.v/HIZ))<=0){g.ms=.17;ORTAK.ses('mot');}
  if(g.x>6420&&!g.z1){g.z1=1;soz('cocuk','Yaşasın, yokuş aşağı!',2.2);}if(g.x>7900&&!g.z2){g.z2=1;soz('baba','Bak, kale göründü!',2.4);}
  if(!g.dn&&g.x>DON-96){g.mod='dondurma';g.mt=0;g.v=0;g.top=[];g.kt=0;soz('baba','Tatlı molası!',2);}
  if(g.x>SON-6){g.mod='son';g.mt=0;g.v=0;ORTAK.ses('var');soz('cocuk','Güneş batıyor, ne güzel!',2.8);}}
 else if(g.mod==='dondurma'){if(g.top.length===3){g.kt+=dt;if(g.kt>4.4){g.dn=1;g.mod='sur';soz('baba','Kasklar tamam, devam!',2);ipucu('Parmağını ileri it, sür',3);}else if(g.kt>.6&&!g.ks){g.ks=1;soz('cocuk','Mmm, çok güzel!',2);}}}
 else if(g.mod==='son'){if(g.mt>3&&!g.s1){g.s1=1;soz('baba','Yine gezelim mi?',2);}if(g.mt>5.2&&!g.s2){g.s2=1;soz('cocuk','Evet, yarın yine!',2.4);}
  if(g.mt>8&&!g.bitti&&!OKU.konusuyor(g)){g.bitti=1;bolumBitti((g.yz?'En dik yokuşu çıktınız, gün batımına yetiştiniz! <b>':'Gün batımına yetiştiniz! <b>')+g.say+' kişiye</b> selam verdin, <b>'+g.by+' balon</b> topladın.');}}
 var hx=g.x-VW*(.36-.06*g.v/HIZ);g.cam+=kl((hx-g.cam)*Math.min(1,dt*4),-420*dt,(g.v+130)*dt);g.cy+=(yuks(g.x+90)-g.cy)*Math.min(1,dt*2.4);}
function balY(x){return zem(x)-330;}
function dokun(e){var g=M;if(!g)return;var p=ORTAK.nk(e);if(g.mod==='dondurma'){if(g.top.length<3)for(var i=0;i<4;i++){var q=tatYer(i);if(Math.hypot(p.x-q[0],p.y-q[1])<62){g.top.push(i);g.btop.push((i+1)%4);ORTAK.ses('al');break;}}return;}
 if(g.mod==='kask'){tus();return;}if(g.mod==='sur')ORTAK.kol(e,p,tus);}
function tatYer(i){return[VW/2+(i-1.5)*128,250];}

/* ---- sahne ---- */
function ara(x){return x-M.cam;}
function sahne(){var g=M;if(!g)return;var c=X,k=OL*DP,i,x,ak=yum((g.x-13200)/2900),ust=-KY-2,alt=H0+KY+4;c.setTransform(k,0,0,k,0,KY*k);
 function renk(a,b){return 'rgb('+[0,1,2].map(function(i){return Math.round(kar(a[i],b[i],ak));}).join()+')';}
 var uf=332+g.cy*.22,gk=c.createLinearGradient(0,ust,0,uf);gk.addColorStop(0,renk([112,162,196],[126,116,146]));gk.addColorStop(1,renk([192,214,218],[222,166,112]));c.fillStyle=gk;c.fillRect(0,ust,VW,uf-ust+2);
 if(ak>0){var gy=uf-150+ak*118,gx=VW*.66;c.save();c.globalAlpha=ak*.5;var gg=c.createRadialGradient(gx,gy,20,gx,gy,200);gg.addColorStop(0,'#e8b878');gg.addColorStop(1,'rgba(232,184,120,0)');c.fillStyle=gg;c.fillRect(gx-200,gy-200,400,uf-gy+200);c.globalAlpha=ak;c.fillStyle='#e6b472';c.beginPath();c.rect(0,ust,VW,uf-ust);c.save();c.clip();c.beginPath();c.arc(gx,gy,46,0,TAU);c.fill();c.restore();c.restore();}
 c.fillStyle='rgba(222,222,216,.28)';for(i=0;i<5;i++){x=((i*430-g.cam*.03-g.t*4)%2150+2150)%2150-300;c.beginPath();c.ellipse(x,60+i%3*48,150,17,0,0,TAU);c.fill();}
 var u=uzakTepe(),ux=-((g.cam*.06)%u.w+u.w)%u.w;for(;ux<VW;ux+=u.w)koy(c,u,ux,uf-156);
 /* deniz */var dg=c.createLinearGradient(0,uf,0,uf+260);dg.addColorStop(0,renk([92,156,172],[166,130,116]));dg.addColorStop(1,renk([48,116,142],[78,96,118]));c.fillStyle=dg;c.fillRect(0,uf,VW,alt-uf);
 c.strokeStyle='rgba(206,216,212,.16)';c.lineWidth=2;for(i=0;i<26;i++){var dy=uf+8+i*i*.42,h=.08+i*.008;x=((i*311-g.cam*h+Math.sin(g.t*.5+i)*12)%(VW+300)+VW+300)%(VW+300)-150;c.beginPath();c.moveTo(x,dy);c.lineTo(x+40+i*4,dy);c.stroke();}
 var kx=VW*.52-(g.cam-9000)*.13;if(kx>-800&&kx<VW+50&&g.x>5200)koy(c,kale(),kx,uf-208);
 for(i=0;i<5;i++){x=VW*.6+i*620-(g.cam-7600)*.24;if(x>-300&&x<VW+60)koy(c,gulet(i),x,uf-86+Math.sin(g.t*.8+i)*2.5,.46);}
 /* hafif sis */c.fillStyle='rgba(150,164,168,.08)';c.fillRect(0,ust,VW,alt-ust);
 c.save();c.translate(0,g.cy);
 /* yamaç */var a0=g.cam-20,a1=g.cam+VW+20,q;function yol(y,r,y2){c.fillStyle=r;c.beginPath();for(q=a0;q<=a1;q+=20){var v=ara(q);q===a0?c.moveTo(v,zem(q)+(typeof y==='function'?y(q):y)):c.lineTo(v,zem(q)+(typeof y==='function'?y(q):y));}if(y2==null){c.lineTo(VW+20,alt+400);c.lineTo(-20,alt+400);}else for(q=a1;q>=a0-19;q-=20)c.lineTo(ara(q),zem(q)+y2);c.closePath();c.fill();}
 if(kara(a0)>0)yol(function(q){return 6-(60+118*kara(q)+14*Math.sin(q/170))*kara(q);},'#8a9468');
 YOL.forEach(function(o){var w=o.w||400,X0=ara(o.x);if(X0<-w-60||X0>VW+260)return;var y=zem(o.x+(o.w?210:0))-38;
  if(o.t==='ev')koy(c,evC(o.i),X0,y-352);else if(o.t==='zeytin'||o.t==='mandalina')koy(c,agacM(o.t),X0-120,y-268);
  else if(o.t==='degirmen'){koy(c,degirmenG(),X0-110,y-316);kanatlar(c,X0,y-226,g.t*.35+o.f);}
  else if(o.t==='palmiye')koy(c,palmiye(),X0-130,y-318);else if(o.t==='tekne')koy(c,gulet(o.f),X0-180,y-236+Math.sin(g.t*.9+o.f)*4,1);});
 c.fillStyle='rgba(150,156,150,.24)';c.fillRect(0,ust-g.cy,VW,alt-ust);
 /* kaldırım, yol, ön duvar */yol(-46,'#a39d90',-28);yol(-30,'#86817a',-24);yol(-26,'#6b6a69',62);
 for(q=Math.floor(a0/170)*170;q<a1;q+=170){c.fillStyle='rgba(176,170,156,.6)';var z=zem(q),z2=zem(q+70);cok(c,[ara(q),z+20,ara(q+70),z2+20,ara(q+70),z2+24,ara(q),z+24]);c.fill();}
 yol(60,'#8e897f',68);yol(66,'#979184');
 for(q=Math.floor(a0/96)*96;q<a1;q+=96){var zz=zem(q)+68,sr=((q/96)%5+5)%5;c.fillStyle='rgba(96,90,78,.22)';yr(c,ara(q)+4,zz+12,86,26,7);c.fill();yr(c,ara(q)-42,zz+46,86,26,7);c.fill();if(sr===2){c.fillStyle='#6d7f4f';for(i=0;i<7;i++){c.beginPath();c.ellipse(ara(q)+i*9,zz+8-i%3*7,4,12,(i-3)*.18,0,TAU);c.fill();}c.fillStyle=['#a8467c','#c9a04a','#b4584f'][Math.abs(q/96|0)%3];for(i=0;i<4;i++){c.beginPath();c.arc(ara(q)+4+i*15,zz-8-i%2*8,5,0,TAU);c.fill();}}}
 YOL.forEach(function(o){var X0=ara(o.x);if(X0<-80||X0>VW+80)return;var y=zem(o.x)-36;if(o.t==='fener'){c.strokeStyle='#4b5154';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(X0,y);c.lineTo(X0,y-226);c.stroke();c.fillStyle=ak>.4?'#dcb877':'#b9b7ab';yr(c,X0-13,y-256,26,32,8);c.fill();c.fillStyle='#4b5154';cok(c,[X0-18,y-256,X0+18,y-256,X0,y-274]);c.fill();}else if(o.t==='saksi'){c.fillStyle='#a3644a';cok(c,[X0-20,y,X0-25,y-38,X0+25,y-38,X0+20,y]);c.fill();begonvil(c,X0,y-58,27,rast(7));}});
 if(Math.abs(DON-g.cam-VW/2)<VW+300)dondurmaci(c,ara(DON+290),zem(DON)-36);
 DOST.forEach(function(q,i){var X0=ara(q.x);if(X0<-120||X0>VW+120)return;var s=g.sel[i],y=dostY(q);golge(c,X0,y+2,34,6,.4);kisi(c,q.b,{x:X0,y:y,s:.82,ph:0,amp:0,bas:q.y,cevir:q.x>g.x+60,tut:s?[-.12,2.5+Math.sin((g.t-s)*5)*.28]:[-.1,.12]});});
 /* yoldaki hayvanlar: kornayı duyunca karşıya geçer */
 function hayvan(on){HAYVAN.forEach(function(h,i){var X0=ara(h.x);if(X0<-300||X0>VW+200)return;var p=g.hay[i]||0,y=zem(h.x)+kar(10,-40,yum(p)),yur=p>0&&p<1;if((p>.5)===on)return;if(h.t==='kedi')kedi(c,X0+p*60,y,1.05,h.r,p>0?1:-1,yur,g.t);else if(h.t==='keci')keci(c,X0+p*70,y,1,p>0?1:-1,yur,g.t);else for(var j=0;j<5;j++){var pj=kl(p*1.3-j*.075,0,1);ordekC(c,X0+20-j*44+pj*150,zem(h.x)+kar(10,-40,yum(pj)),j?.62:1.05,j>0,yur?g.t+j:0);}});}
 hayvan(false);
 if(ara(14900)>-80&&ara(14900)<VW+80){var fx=ara(14900),fy=zem(14900)-36;c.strokeStyle='#5d4735';c.lineWidth=6;c.beginPath();c.moveTo(fx,fy);c.lineTo(fx,fy-210);c.stroke();c.fillStyle='#2f6b8a';cok(c,[fx,fy-210,fx+74+Math.sin(g.t*2)*4,fy-188,fx,fy-160]);c.fill();yildiz(c,fx+22,fy-186,13);}
 BAL.forEach(function(b,i){if(!g.bal[i]&&ara(b)>-40&&ara(b)<VW+40)balon(c,ara(b),balY(b)+Math.sin(g.t*1.3+i)*5,1,g.t+i);});
 if(g.mod==='son')aksam(c);else suruculer(c);
 hayvan(true);
 if(g.balon)balonCiz(g.balon);
 g.ucus.forEach(function(u){var t=yum(u.t),px=kar(ara(u.x),VW/2+(u.n?-88:54),t),py=kar(u.y,30-KY*.4-g.cy,t);if(u.n)el(c,px,py,kar(1.5,.8,t));else balon(c,px,py,kar(1,.5,t),0);});
 c.restore();
 var yb=8-Math.min(KY,KY*.6);c.fillStyle='rgba(35,40,44,.85)';yr(c,VW/2-120,yb,240,52,14);c.fill();el(c,VW/2-88,yb+27,.8);balon(c,VW/2+44,yb+20,.55,0);c.fillStyle='#f4f1ea';c.font='800 22px system-ui,sans-serif';c.textAlign='left';c.fillText(g.say+' / '+DOST.length,VW/2-64,yb+34);c.fillText(g.by,VW/2+66,yb+34);
 if(g.mod==='dondurma')dondurmaPano(c);else if(g.ip&&g.mod==='sur')ORTAK.serit(g.ip.m,yb+66);
 if(g.mod==='sur'&&dik())ORTAK.kumanda(['GAZ!'],true);else if(g.mod==='sur')ORTAK.kumanda(['KORNA'],HAYVAN.some(function(h,i){return !g.hay[i]&&h.x-g.x>40&&h.x-g.x<520;})||DOST.some(function(q,i){return !g.sel[i]&&Math.abs(q.x-g.x-40)<330;}));
 if(g.mod==='sur'&&dik()){c.fillStyle='rgba(35,40,44,.85)';yr(c,VW-176,H0+KY*.8-206,144,26,13);c.fill();c.fillStyle='#d8923a';yr(c,VW-172,H0+KY*.8-202,Math.max(18,136*(g.gaz||0)),18,9);c.fill();}
 if(g.mod==='kask'&&g.kc<2){c.fillStyle='#c65f12';yr(c,VW-296,H0+KY*.8-112,270,84,20);c.fill();c.fillStyle='#fff';c.textAlign='center';c.font='800 30px system-ui,sans-serif';c.fillText('KASK TAK',VW-161,H0+KY*.8-59);}}
function el(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.rotate(.15);c.fillStyle='#e8b98d';yr(c,-9,-6,19,20,7);c.fill();[-7,-2,3,8].forEach(function(q,i){yr(c,q-2.2,-17+Math.abs(i-1.4)*2.4,4.6,18,2.3);c.fill();});c.save();c.translate(-9,4);c.rotate(-.8);yr(c,-3,-11,5.4,14,2.7);c.fill();c.restore();c.restore();}
function poz(){var g=M,s=Math.sin(g.t*22)*(g.v>10?.7:.25),r=egim(g.x);return{x:ara(g.x),y:zem(g.x)+8+s,r:r};}
function kaskHavada(k,i){return M.kc>i?1:0;}
function suruculer(c){var g=M,p=poz(),yer=g.mod==='dondurma';c.save();c.translate(p.x,p.y);c.rotate(p.r);skuter(c,g.don);
 var ru=g.v/HIZ,kd=function(ad,i){var t=g.kc>i?(g.kc===i+1&&g.mod==='kask'?yum(g.mt/.45):1):0;return t;},kb=kd('baba',0),kc=kd('cocuk',1);
 if(!yer){kisi(c,'babaYol',{x:-24,y:-110,s:1,otur:true,ba:[[1.44,1.7],[1.38,1.66]],bas:g.balon&&g.balon.k==='baba'?'baba2':'baba1',egim:.05+ru*.05,basDon:-p.r*.4,tut:[.98,.92],kask:kb===1?KASK.baba:null,ph:0,amp:0});
  kisi(c,'cocukYol',{x:-80,y:-113,s:1,otur:true,ba:[[1.25,1.35],[1.2,1.3]],bas:g.balon&&g.balon.k==='cocuk'?'c_agiz':ru>.2?'c_q3':'c_on',cevir:ru>.2&&!(g.balon&&g.balon.k==='cocuk'),egim:.06,basDon:-p.r*.4+Math.sin(g.t*3)*.02*ru,tut:[1.3,1.22],kask:kc===1?KASK.cocuk:null,ph:0,amp:0});}
 else{/* kasklar selede bekler */[[-34,'baba',-128],[-88,'cocuk',-132]].forEach(function(q){c.save();c.translate(q[0],q[2]);var K=KISI[q[1]];c.scale(K.basK*.8,K.basK*.8);c.translate(0,K.boyun[1]*.35);kaskCiz(c,K,KASK[q[1]],false);c.restore();});}
 /* takılırken yukarıdan iner */[[kb,'baba',-20,-196],[kc,'cocuk',-76,-170]].forEach(function(q){if(q[0]>0&&q[0]<1){var K=KISI[q[1]];c.save();c.translate(q[2],q[3]-(1-q[0])*110);c.scale(K.basK,K.basK);kaskCiz(c,K,KASK[q[1]],false);c.restore();}});
 c.restore();
 if(yer){var y=p.y-22,ye=g.top.length===3,bx=p.x+190;kisi(c,'babaYol',{x:bx+82,y:y,s:.96,bas:g.kt>1?'baba2':'baba1',ph:0,amp:0,tut:ye?[.05,[.5,1.9]]:[.05,-.05]});kisi(c,'cocukYol',{x:bx,y:y+4,s:.96,bas:g.kt>1&&g.t%1.4<.7?'c_agiz':'c_on',ph:0,amp:0,tut:ye?[.05,[.5,1.9]]:[-.1,1.9]});if(ye){kulah(c,bx+42,y-138,.4,g.top);kulah(c,bx+82+60,y-222,.4,g.btop);}}}
function dondurmaPano(c){var g=M;if(g.top.length===3&&g.kt>1)return;var x=VW/2;c.fillStyle='rgba(238,233,222,.96)';yr(c,x-282,76,564,g.top.length?250:250,20);c.fill();c.fillStyle='#23282c';c.textAlign='center';c.font='800 26px system-ui,sans-serif';c.fillText(g.top.length<3?'Dondurmanı seç: '+(3-g.top.length)+' top':'Afiyet olsun!',x-40,120);
 TAT.forEach(function(q,i){var p=tatYer(i);c.fillStyle='#b9b2a3';c.beginPath();c.arc(p[0],p[1],54,0,TAU);c.fill();c.fillStyle=q[1];c.beginPath();c.arc(p[0],p[1],46,0,TAU);c.fill();c.fillStyle=q[2];c.globalAlpha=.35;c.beginPath();c.arc(p[0]+12,p[1]+10,28,0,TAU);c.fill();c.globalAlpha=1;c.fillStyle='#23282c';c.font='700 18px system-ui,sans-serif';c.fillText(q[0],p[0],p[1]-62+(-4));});kulah(c,x+226,152,.5,g.top);}
/* gün batımı: kask çıkar, ikisi duvarda oturur */
function aksam(c){var g=M,p=poz(),y=p.y-30,x=p.x+190;c.save();c.translate(p.x-40,p.y);skuter(c,g.don);[[-34,'baba',-128],[-88,'cocuk',-132]].forEach(function(q){c.save();c.translate(q[0],q[2]);var K=KISI[q[1]];c.scale(K.basK*.8,K.basK*.8);c.translate(0,K.boyun[1]*.35);kaskCiz(c,K,KASK[q[1]],false);c.restore();});c.restore();
 c.fillStyle='#a39d90';yr(c,x-60,y-62,260,66,6);c.fill();c.fillStyle='#8b857a';c.fillRect(x-60,y-50,260,3);
 var kd=g.balon&&g.balon.k;kisi(c,'babaYol',{x:x+112,y:y-60,s:.96,otur:true,bas:kd==='baba'?'baba2':'baba1',ph:0,amp:0,tut:[-.75,.3],basDon:-.05});kisi(c,'cocukYol',{x:x+26,y:y-60,s:.96,otur:true,bas:kd==='cocuk'?'c_agiz':'c_on',ph:0,amp:0,tut:[.4,.6],basDon:.05+Math.sin(g.t)*.02});M.oc=[x+26,y-215];M.ob=[x+112,y-250];}
function balonCiz(b){var g=M,p=poz(),x,y,i=+b.k.slice(1);if(b.k[0]==='h'){x=ara(HAYVAN[i].x);y=zem(HAYVAN[i].x)-110;}else if(b.k[0]==='d'){x=ara(DOST[i].x);y=dostY(DOST[i])-240;}else if(g.mod==='son'){var o=b.k==='baba'?g.ob:g.oc;if(!o)return;x=o[0];y=o[1];}else if(g.mod==='dondurma'){x=p.x+(b.k==='baba'?272:120);y=p.y-(b.k==='baba'?322:250);if(g.top.length<3)return;}else{x=p.x+(b.k==='baba'?-10:-80);y=p.y-(b.k==='baba'?325:300);}ORTAK.balonYaz(x,Math.max(y,72-g.cy),b.m);}
function resim(c,w,h){var z=h/430;c.scale(z,z);w/=z;var g=c.createLinearGradient(0,0,0,240);g.addColorStop(0,'#8ea8b8');g.addColorStop(1,'#c4cecd');c.fillStyle=g;c.fillRect(0,0,w,240);c.fillStyle='#5b8796';c.fillRect(0,236,w,120);koy(c,kale(),240,60,.9);koy(c,evC(0),-210,0);c.fillStyle='#6b6a69';c.fillRect(0,344,w,90);c.fillStyle='#a39d90';c.fillRect(0,336,w,12);
 c.save();c.translate(350,410);c.scale(1.12,1.12);skuter(c,.4);kisi(c,'babaYol',{x:-24,y:-110,s:1,otur:true,ba:[[1.44,1.7],[1.38,1.66]],bas:'baba1',egim:.06,tut:[.98,.92],kask:KASK.baba,ph:0,amp:0});kisi(c,'cocukYol',{x:-80,y:-113,s:1,otur:true,ba:[[1.25,1.35],[1.2,1.3]],bas:'c_q3',cevir:true,egim:.06,tut:[1.3,1.22],kask:KASK.cocuk,ph:0,amp:0});c.restore();}
bolumEkle({id:'motor',ad:'Motorla sahil turu',alt:'Babanın arkasına bin, korna çal, herkese selam ver.',resim:resim,basla:basla,bosalt:yeni,adim:adim,sahne:sahne,tus:tus,dokun:dokun,yarim:yarim,surdur:surdur,dur:ORTAK.sifirla});
})();
