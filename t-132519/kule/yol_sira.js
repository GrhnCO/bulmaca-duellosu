/* Kuyruk (kısa ipuçlarıyla sıralama) ve Ok Yolu. yeni_tipler.js'ten sonra yüklenir.
   YTIP.sira(R,L), YTIP.yol(R,L): L 0,1,2 = çocuk kolay, orta, zor; 3 = yetişkin. Aynı R aynı soruyu verir. */
(function(g){
const CSS=`.ys-ip{display:flex;flex-direction:column;gap:7px;width:min(400px,100%);margin:0 auto}.ys-ip div{display:flex;align-items:center;gap:12px;background:#fff;border-radius:14px;padding:6px 12px;font-size:20px;font-weight:800;text-align:left;box-shadow:0 1px 4px rgba(0,0,0,.08)}
.ys-ip span{flex:none;min-width:104px;text-align:center;font-size:27px;line-height:36px;background:#FFF1DC;border-radius:10px;padding:0 6px;white-space:nowrap}.ys-ip small{font-size:18px;color:#A07B55;font-weight:900}.ys-ip s{text-decoration:none;color:#C62828;font-weight:900}
.ys-k{display:flex;justify-content:center;gap:3px;align-items:flex-end}.ys-k i{font-style:normal;font-size:29px;line-height:36px;text-align:center}.ys-k b{display:block;font-size:12px;line-height:14px;color:#8A4B12}.ys-tek{font-size:46px;line-height:1.2}
.ys-yol{display:block;margin:0 auto;width:min(330px,78vw);height:auto}@media(max-width:480px){.ys-ip div{font-size:17px;padding:4px 9px}.ys-ip span{min-width:90px;font-size:23px;line-height:32px}.ys-k i{font-size:25px}}`;
if(typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);}
/* ---------- kuyruk ---------- */
const OYUNCAK=[['🧸','Ayı','ayıdan'],['🚗','Araba','arabadan'],['🤖','Robot','robottan'],['⚽','Top','toptan'],['🐰','Tavşan','tavşandan'],['🚀','Roket','roketten'],['🦆','Ördek','ördekten'],['🎈','Balon','balondan']];
const ETKIN=[['⚽','Futbol','futboldan'],['🎨','Resim','resimden'],['🎵','Müzik','müzikten'],['🏊','Yüzme','yüzmeden'],['♟️','Satranç','satrançtan']];
const GUN=['Pazartesi','Salı','Çarşamba','Perşembe'],GK=['Pzt','Sal','Çar','Per'],SAYI=['Birinci','İkinci','Üçüncü','Dördüncü','Beşinci','Altıncı'],ARA=['','bir','iki','üç'];
const permler=n=>{const O=[];(function f(a,k){if(!k.length)return O.push(a);k.forEach((x,i)=>f(a.concat(x),k.filter((_,j)=>j!==i)));})([],[...Array(n).keys()]);return O;};
const PRM={3:permler(3),4:permler(4),6:permler(6)};
/* ipucu [tür, a, b]; p[sıra] = nesne */
const uyar=(c,p)=>{const x=p.indexOf(c[1]),y=p.indexOf(c[2]);return c[0]==='once'?x<y:c[0]==='yan'?y===x+1:c[0]==='yer'?x===c[2]:c[0]==='degil'?x!==c[2]:Math.abs(x-y)===c[3]+1;};
function sira(R,L){const n=[3,4,4,6][L],kac=[2,3,3,5][L],gun=L===2,TUR=[['once','yer'],['once','yer','yan'],['once','yan','degil'],['once','yan','degil','ara']][L],T=PRM[n];
 for(let d=0;d<5000;d++){const N=R.shuffle(gun?ETKIN:OYUNCAK).slice(0,n),p=R.shuffle(T[0]),C=[];let S=T,yer=0;
  for(let t=0;t<40&&S.length>1&&C.length<kac;t++){const tr=R.pick(TUR),i=R.int(n),j=R.int(n);let c;
   if(tr==='once'){if(i>=j)continue;c=['once',p[i],p[j]];}else if(tr==='yan'){if(i+1>=n)continue;c=['yan',p[i],p[i+1]];}
   else if(tr==='yer'){if(yer)continue;c=['yer',p[i],i];}
   else if(tr==='degil'){const u=R.int(2)?0:n-1;if(p[u]===p[i])continue;c=['degil',p[i],u];}
   else{if(j-i<2||j-i>4)continue;c=['ara',p[i],p[j],j-i-1];if(R.int(2))c=['ara',p[j],p[i],j-i-1];}
   const Y=S.filter(x=>uyar(c,x));if(Y.length===S.length)continue;S=Y;C.push(c);if(tr==='yer')yer=1;}
  if(S.length!==1||C.length!==kac)continue;
  if(C.some((_,k)=>T.filter(x=>C.every((c,m)=>m===k||uyar(c,x))).length===1))continue;/* her ipucu gerekli */
  if(L===1&&!C.some(c=>c[0]!=='once'))continue;
  const e=i=>N[i][0],yaz=c=>{const a=N[c[1]],b=N[c[2]],son=c[2]===n-1;let r,m;
   if(c[0]==='once'){r=a[0]+' <small>···</small> '+b[0];m=a[1]+', '+b[2]+' önce';}else if(c[0]==='yan'){r=a[0]+b[0];m=b[1]+', '+a[2]+' hemen sonra';}
   else if(c[0]==='yer'){r='<small>'+(c[2]+1)+'.</small> '+a[0];m=a[1]+(c[2]===0?' en önde':son?' en sonda':' '+SAYI[c[2]].toLocaleLowerCase('tr')+' sırada');}
   else if(c[0]==='degil'){r=a[0]+' <s>✕</s> <small>'+(gun?GK[c[2]]:c[2]?'son':'ön')+'</small>';m=a[1]+(gun?' '+GUN[c[2]].toLocaleLowerCase('tr'):c[2]?' en sonda':' en önde')+' değil';}
   else{r=a[0]+' <small>'+c[3]+'</small> '+b[0];m=a[1]+' ile '+b[1].toLocaleLowerCase('tr')+' arasında '+ARA[c[3]]+' oyuncak var';}
   return '<div><span>'+r+'</span>'+m+'</div>';};
  const kuy=x=>'<div class="ys-k">'+x.map((v,i)=>'<i>'+e(v)+'<b>'+(gun?GK[i]:i+1)+'</b></i>').join('')+'</div>',ip=R.shuffle(C),st='<div class="ys-ip">'+ip.map(yaz).join('')+'</div>';let q;
  const neden='İpuçlarını sırayla dene, uymayanı ele. Hepsine uyan tek sıra bu:'+kuy(p);
  if(L===3){const k=1+R.int(n-2),y=i=>'<div class="ys-tek">'+e(i)+'</div>';const D=R.shuffle(p.filter(x=>x!==p[k])).slice(0,3);q=W_(choiceQ(R,'sira',st,y(p[k]),D.map(y)),neden);q.pr='Kuyrukta '+(k+1)+'. sırada kim var? (1. sıra en önde)';q.veri={C,n,k,cev:e(p[k]),em:N.map(x=>x[0])};}
  else{const say=x=>C.filter(c=>!uyar(c,x)).length;const D=R.shuffle(T.filter(x=>x.join()!==p.join())).sort((a,b)=>say(a)-say(b)).slice(0,L?5:4);
   q=W_(choiceQ(R,'sira',st,kuy(p),R.shuffle(D).slice(0,3).map(kuy)),neden);q.pr=gun?'Hangi gün ne var? İpuçlarına bak.':'Doğru kuyruk hangisi? İpuçlarına bak.';q.veri={C,n,em:N.map(x=>x[0])};}
  return q;}
 throw new Error('sira');}
/* ---------- ok yolu ----------
   G[y][x] = [yön, adım]; yön 0 yukarı, 1 sağ, 2 aşağı, 3 sol. Çıkış yeri ızgaranın bir kare dışıdır. */
const DX=[0,1,0,-1],DY=[-1,0,1,0],ODUL=['🎁','🍓','⭐','🚲','🧁','🪁','🎈','🍉'];
function yuru(G,x,y,sap){const n=G.length,Y=[],g=new Set();let ilk=1;for(;;){if(x<0||y<0||x>=n||y>=n)return {x,y,Y};const k=x+','+y;if(g.has(k))return null;g.add(k);Y.push([x,y]);let [d,a]=G[y][x];if(ilk&&sap!==undefined)d=sap;ilk=0;
  while(a--){x+=DX[d];y+=DY[d];if(x<0||y<0||x>=n||y>=n)break;}}}
function yolCiz(G,b,O,Y){const n=G.length,c=44,W=(n+2)*c,m=(x,y)=>[(x+1.5)*c,(y+1.5)*c],yz=(x,y,t)=>{const p=m(x,y);return '<text x="'+p[0]+'" y="'+(p[1]+11)+'" font-size="31" text-anchor="middle">'+t+'</text>';};let s='';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const p=m(x,y),[d,a]=G[y][x],ic=Y&&Y.some(v=>v[0]===x&&v[1]===y);s+='<rect x="'+(x+1)*c+'" y="'+(y+1)*c+'" width="'+c+'" height="'+c+'" fill="'+(ic?'#FFE08A':'#fff')+'" stroke="#CDBFAE" stroke-width="1.5"/><g transform="translate('+p+') rotate('+d*90+')"><path d="'+(a>1?'M0-17L12-4H5L12 7H4V16H-4V7H-12L-5-4H-12Z':'M0-15L12-1H4.5V15H-4.5V-1H-12Z')+'" fill="'+(a>1?'#E0660F':'#2F78AE')+'"/></g>';}
 if(Y){const P=[[b[0],b[1]]].concat(Y,[[O[0].x,O[0].y]]);s+='<polyline points="'+P.map(v=>m(v[0],v[1])).join(' ')+'" fill="none" stroke="#C62828" stroke-width="4" stroke-opacity=".55" stroke-linejoin="round"/>';}
 return '<svg class="ys-yol" viewBox="0 0 '+W+' '+W+'" role="img" aria-label="Oklu yol">'+s+yz(b[0],b[1],'🤖')+O.map(o=>yz(o.x,o.y,o.e)).join('')+'</svg>';}
function yol(R,L){const [n,a,z,dn]=[[3,3,4,1],[4,5,7,2],[5,8,11,4],[7,14,24,6]][L];
 for(let d=0;d<200000;d++){const G=Array.from({length:n},()=>Array.from({length:n},()=>[R.int(4),L===3&&R.int(4)===0?2:1]));const k=R.int(4),i=R.int(n),bas=[[i,n],[-1,i],[i,-1],[n,i]][k],x0=bas[0]+DX[k],y0=bas[1]+DY[k];
  const r=yuru(G,x0,y0);if(!r||r.Y.length<a||r.Y.length>z||(r.x===bas[0]&&r.y===bas[1]))continue;let don=0;r.Y.forEach((v,t)=>{if(t&&G[v[1]][v[0]][0]!==G[r.Y[t-1][1]][r.Y[t-1][0]][0])don++;});if(don<dn)continue;
  if(L===3&&r.Y.filter(v=>G[v[1]][v[0]][1]===2).length<3)continue;
  /* yanlış ödüller: yolda bir oku yanlış okuyanın çıkacağı yerler, eksik kalırsa kenardan rastgele */
  const dolu=[r.x+','+r.y,bas+''],Q=[];const ek=(x,y)=>{const s=x+','+y;if(Q.length<3&&!dolu.includes(s)){dolu.push(s);Q.push({x,y});}};
  R.shuffle(r.Y).forEach(v=>{const f=yuru(G,v[0],v[1],R.int(4));if(f)ek(f.x,f.y);});for(let t=0;t<200&&Q.length<3;t++){const j=R.int(n);ek(...[[j,-1],[n,j],[j,n],[-1,j]][R.int(4)]);}if(Q.length<3)continue;
  const E=R.shuffle(ODUL),O=[{x:r.x,y:r.y}].concat(Q).map((o,t)=>Object.assign(o,{e:E[t]})),y=o=>'<div class="ys-tek">'+o.e+'</div>';
  const q=W_(choiceQ(R,'yol',yolCiz(G,bas,O),y(O[0]),O.slice(1).map(y)),'Robotla birlikte kare kare git. Her karede okun gösterdiği yere geç:'+yolCiz(G,bas,O,r.Y));
  q.pr='Robot okları izliyor. Neye varır?'+(L===3?' Turuncu ok 2 kare götürür.':'');q.veri={G,bas:[x0,y0],O};return q;}
 throw new Error('yol');}
Object.assign(g.YTIP,{sira,yol});
const oG=[[[1,1],[2,1]],[[0,1],[1,1]]],oO=[{x:2,y:1,e:'🎁'},{x:0,y:-1,e:'🍓'}],ip=(r,m)=>'<div><span>'+r+'</span>'+m+'</div>';
Object.assign(g.YTIP_ORNEK,{
 sira:'<div class="yt-orn"><div class="ys-ip">'+ip('<small>1.</small> 🤖','Robot en önde')+ip('🧸 <small>···</small> 🚗','Ayı, arabadan önce')+'</div><p>Önce robot, sonra ayı, sonra araba:</p><div class="ys-k"><i>🤖<b>1</b></i><i>🧸<b>2</b></i><i>🚗<b>3</b></i></div></div>',
 yol:'<div class="yt-orn">'+yolCiz(oG,[-1,0],oO,[[0,0],[1,0],[1,1]]).replace('ys-yol"','ys-yol" style="width:210px"')+'<p>Oku izle, kare kare git. Robot 🎁 buldu!</p></div>'});
g.YS_TEST={yuru,uyar,permler};
})(typeof window!=='undefined'?window:globalThis);
