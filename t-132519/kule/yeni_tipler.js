/* Küp Sayma ve Harf Şifresi. soru.js'ten sonra yüklenir (makeRng'nin R'si, choiceQ, W_).
   YTIP.kup(R,L), YTIP.harf(R,L): L 0,1,2 = çocuk kolay, orta, zor; 3 = yetişkin. Aynı R aynı soruyu verir. */
(function(g){
const CSS=`.yt-kup{display:block;margin:0 auto;height:auto}.yt-say{font-size:42px;font-weight:900;line-height:1.1}
.yt-sifre{display:grid;grid-template-columns:auto auto;gap:8px 26px;justify-content:center;align-items:center;background:#fff;border-radius:16px;padding:12px 16px;box-shadow:0 1px 5px rgba(0,0,0,.08)}
.yt-bas{font-size:15px;font-weight:700;text-align:center;color:#6D4C41}
.yt-h{display:flex;gap:4px;justify-content:center}.yt-h i{font-style:normal;font-weight:900;font-size:25px;line-height:36px;width:34px;height:36px;border-radius:8px;text-align:center;background:#FFE3B8;color:#3A2418}
.yt-h.yt-r i{background:#D6E8FA;color:#12385C}
.yt-sor{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;font-size:28px;font-weight:900}
.yt-sec{font-size:28px;font-weight:900;letter-spacing:3px;white-space:nowrap}
.yt-kat{display:flex;flex-wrap:wrap;gap:10px 14px;justify-content:center;margin:8px 0;font-weight:800;font-size:17px;text-align:center}
.yt-orn{max-width:360px;margin:0 auto;text-align:center;font-size:20px;line-height:1.4}.yt-orn p{margin:8px 0;font-weight:700}
.yt-adim{display:flex;flex-direction:column;gap:9px;margin:8px 0 2px}.yt-adim>div{display:flex;flex-wrap:wrap;align-items:center;gap:7px 10px;font-weight:800;font-size:19px}.yt-adim>div>b{flex:none;width:30px;height:30px;line-height:30px;border-radius:50%;background:#E0660F;color:#fff;text-align:center;font-size:17px}.yt-anah{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.yt-ver{display:flex;align-items:center;justify-content:center;gap:8px;font-size:20px;font-weight:900}
@media(max-width:480px){.yt-adim>div{font-size:16px}.yt-sec{font-size:22px;letter-spacing:1px}.yt-sifre{gap:7px 16px;padding:10px}.yt-h{gap:3px}.yt-h i{font-size:21px;line-height:31px;width:28px;height:31px}}`;
if(typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);}

/* ---------- küp sayma ----------
   h[y][x] = o karedeki kule yüksekliği, y büyüdükçe öne gelir. Görünüş sağ ön ve sol ön yüzle üstü gösterir. */
const A=26,B=16,C=26;/* yarım genişlik, yarım derinlik, küp boyu */
const nk=(x,y,z)=>[(x-y)*A,(x+y)*B-z*C];
const RENK=[['#FFD98A','#F0A93B','#C97F1B'],['#A9D6F5','#5BA6DB','#2F78AE'],['#BFE3A6','#7DBB5B','#4F8C36'],['#F5BFA9','#E08663','#B25B3B'],['#D3C3EE','#A48BD3','#7459AB']];
const kose=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const ustY=(x,y,z)=>[nk(x,y,z),nk(x+1,y,z),nk(x+1,y+1,z),nk(x,y+1,z)];
const solY=(x,y,z)=>[nk(x,y+1,z+1),nk(x+1,y+1,z+1),nk(x+1,y+1,z),nk(x,y+1,z)];
const sagY=(x,y,z)=>[nk(x+1,y+1,z+1),nk(x+1,y,z+1),nk(x+1,y,z),nk(x+1,y+1,z)];
/* arkadan öne yüz listesi; [köşeler, yüz no, x, y, z] ; yüz 3 = boş zemin karesi */
function yuzler(h){const N=h.length,M=h[0].length,F=[];for(let y=0;y<N;y++)for(let x=0;x<M;x++)F.push([ustY(x,y,0),3,x,y,-1]);
 for(let t=0;t<N+M-1;t++)for(let y=0;y<N;y++){const x=t-y;if(x<0||x>=M)continue;for(let z=0;z<h[y][x];z++)F.push([solY(x,y,z),1,x,y,z],[sagY(x,y,z),2,x,y,z],[ustY(x,y,z+1),0,x,y,z]);}return F;}
const icinde=(p,q)=>{let s=0;for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4],k=(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]);if(k>0)s++;else if(k<0)s--;}return Math.abs(s)===4;};
/* her yüzün görünen payı: yüze serpilen noktaların kaçı en önde */
const NOK=[];for(let i=0;i<8;i++)for(let j=0;j<8;j++)NOK.push([(i+.43)/8,(j+.59)/8])/* kenar çizgisine denk gelmesin */;
function gorunen(h){const F=yuzler(h);return F.map((f,i)=>{const [p,,,,]=f,a=p[0],b=p[1],d=p[3];let n=0;NOK.forEach(([u,v])=>{const q=[a[0]+(b[0]-a[0])*u+(d[0]-a[0])*v,a[1]+(b[1]-a[1])*u+(d[1]-a[1])*v];for(let k=i+1;k<F.length;k++)if(icinde(F[k][0],q))return;n++;});return [f[1],f[2],f[3],f[4],n/64];});}
/* tek anlamlı mı: her kulenin tepesi ve her boş zemin karesi açıkça görünmeli */
const PAY=[.9,.9,.45,.4];/* küçükler için tepeler neredeyse tam görünür */
function kupOku(h,L){const pay=PAY[L===undefined?3:L];const G=gorunen(h),gor=new Set();let tam=1;G.forEach(([t,x,y,z,p])=>{if(t===3){if(!h[y][x]&&p<pay)tam=0;return;}if(p>.08)gor.add(x+','+y+','+z);if(t===0&&z===h[y][x]-1&&p<pay)tam=0;});return {tam,gorunen:gor.size};}
function kupCiz(h,rk,gen){const N=h.length,M=h[0].length,[u,s,k]=rk,ink='#3A2418';let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const F=yuzler(h);F.forEach(f=>f[0].forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);}));
 const w=x1-x0+8,H=y1-y0+8;let o='';F.forEach(f=>{const t=f[1];o+='<polygon points="'+kose(f[0])+'" fill="'+(t===3?'#F3ECE1':[u,s,k][t])+'" stroke="'+(t===3?'#CDBFAE':ink)+'" stroke-width="'+(t===3?1:1.6)+'" stroke-linejoin="round"/>';});
 return '<svg class="yt-kup" viewBox="'+(x0-4).toFixed(1)+' '+(y0-4).toFixed(1)+' '+w.toFixed(1)+' '+H.toFixed(1)+'" style="width:min('+Math.round(gen||Math.min(320,w*1.55))+'px,'+(gen?'40vw':'82vw')+')" role="img" aria-label="Küplerden yapılmış yapı">'+o+'</svg>';}
const katlar=h=>{const m=Math.max(...h.flat()),L=[];for(let z=0;z<m;z++)L.push(h.flat().filter(v=>v>z).length);return L;};
const katAd=['En alt','2. kat','3. kat','4. kat','5. kat'];
function katCiz(h,rk){return '<div class="yt-kat">'+katlar(h).map((n,z)=>'<span>'+kupCiz(h.map(r=>r.map(v=>v>z?1:0)),rk,h.length>3?96:84)+katAd[z]+': '+n+'</span>').join('')+'</div>';}
/* [satır, sütun, en yüksek, en az, en çok küp, en az gizli] */
const KZ=[[2,2,3,4,8,1],[2,3,3,6,10,1],[3,3,3,9,15,2],[4,4,4,20,32,6]];
function kup(R,L){const z=KZ[L];for(let d=0;d<20000;d++){const [N,M]=R.int(2)?[z[0],z[1]]:[z[1],z[0]];const h=[],tepe=z[2]-R.int(2)*(L?1:0)+.3*R.int(3)-.3;
  for(let y=0;y<N;y++){h.push([]);for(let x=0;x<M;x++){/* arka yüksek, ön alçak; arada sürpriz */const on=(x+y)/(N+M-2);h[y].push(Math.max(0,Math.min(z[2],Math.round((1-on)*tepe+R.int(3)-.7))));}}
  const n=h.flat().reduce((a,b)=>a+b,0);if(n<z[3]||n>z[4]||Math.max(...h.flat())<2)continue;
  if(h.every(r=>r[0]===h[0][0]&&r.every(v=>v===r[0])))continue;/* düz blok olmasın */
  if(h[0].every(v=>!v)||h.every(r=>!r[0]))continue;
  /* ucuz ön eleme: önündeki kule kapatmasın */
  let kapali=0;for(let y=0;y<N;y++)for(let x=0;x<M;x++){const v=h[y][x],c=y+1<N&&x+1<M?h[y+1][x+1]:0;if(c>v||(y+1<N&&x+1<M&&h[y+1][x]>v&&h[y][x+1]>v))kapali=1;}if(kapali)continue;
  const o=kupOku(h,L),giz=n-o.gorunen;if(!o.tam||giz<z[5])continue;
  /* yanlış şıklar: yalnız görüneni sayan ve yakın sayılar; doğru cevap küçükten büyüğe her sıraya eşit düşer */
  const alt=[o.gorunen,n-1,n-2,n-3].filter((v,i,D)=>v>0&&D.indexOf(v)===i),kac=R.int(4);if(alt.length<kac)continue;
  const S=alt.slice(0,kac);for(let i=1;S.length<3;i++)S.push(n+i);
  const rk=R.pick(RENK),K=katlar(h),y=v=>'<div class="yt-say">'+v+'</div>';
  const q=W_(choiceQ(R,'kup',kupCiz(h,rk),y(n),S.map(y)),'Kat kat say: '+K.join(' + ')+' = '+n+'. Görünmeyen küp: '+giz+'.'+katCiz(h,rk));
  q.pr='Bu yapıda kaç küp var? Arkada ve altta saklananları da say!';q.h=h;q.gizli=giz;return q;}
 throw new Error('küp');}

/* ---------- harf şifresi ---------- */
const KEL=[
 'BAL DAL TEK SEL YOL KOL BEL TEL KAR KAZ YAZ BUZ TUZ GÜL KUŞ TAŞ SÜT DUT TOP BEŞ YER YÜZ'.split(' '),
 'PALA MASA KASA YAKA KAYA TEPE LALE NANE PARA TARA BALA ARPA ARKA KARA SODA BORU KUTU KUZU DOLU ORDU'.split(' '),
 'PALA MASA KASA YAKA KAYA TEPE LALE NANE PARA ARPA ARKA KARA KUTU KUZU'.split(' '),
 'BARDAK YAPRAK KAPLAN BAYRAK KARTAL ÇATLAK KELEBEK PATATES PORTAKAL TEKERLEK KALDIRAÇ BASAMAK DOLAP YELPAZE BALKON KARDEŞ'.split(' ')];
/* harf grupları anlamsız olabilir; kaba ya da nahoş çağrışımlılar elenir */
const KOTU=/AM|MAL|LAN|ANA|KAK|KAL.?AK|SEK|SK|PK|GAY|GÖT|BOK|ÖL|KEL|SAL|LEŞ|PİÇ|YAR.?K|ANUS|KAN|KATL|TEK.?ES|ALLA|APT|ÇÜK|DÖL|BÖK|ÇÖ|MEM|OSR|SOK|DOM|TÜK|BET|LUT|PUT|ORO|KOY|ROS|BÜZ|ZÜ|TAP|TA.AK|ALÇ|KAÇ|ÇAK/;
const UNLU=/[AEIİOÖUÜ]/;
const PERM=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
/* bütün eşlemeleri dene: tutarlı anahtarların hepsi */
function anahtarlar(G,S){const O=[];PERM.forEach(p=>{const m={},t={};let ok=1;G.forEach((w,i)=>[...w].forEach((c,j)=>{const r=S[p[i]][j];if((m[c]&&m[c]!==r)||(t[r]&&t[r]!==c))ok=0;m[c]=r;t[r]=c;}));if(ok)O.push(m);});return O;}
const kalip=w=>{const s=[];return [...w].map(c=>{let i=s.indexOf(c);if(i<0){i=s.length;s.push(c);}return i;}).join('');};
/* iki grubun aynı, üçüncünün başka harf taşıdığı ilk yer */
function ipucu(G){for(let j=0;j<G[0].length;j++){const c=G.map(w=>w[j]);for(const x of new Set(c))if(c.filter(v=>v===x).length===2)return {j,c:x};}return null;}
const YER=['İlk','İkinci','Üçüncü','Dördüncü'];
const kutu=(w,r)=>'<div class="yt-h'+(r?' yt-r':'')+'">'+[...w].map(c=>'<i>'+c+'</i>').join('')+'</div>';
/* renkli kutu: aynı harf ve onun rakamı aynı renkte. bul(c) renk sırası, yoksa boyama */
const RK=['#D9C2F5','#BFE8B0','#FFC7B8','#FFE27A','#A9E3EC','#F5BFDD'];
const renkli=(w,r,bul)=>'<div class="yt-h'+(r?' yt-r':'')+'">'+[...w].map(c=>{const i=bul(c);return '<i'+(i>=0?' style="background:'+RK[i]+'"':'')+'>'+c+'</i>';}).join('')+'</div>';
const tablo=(G,S,bh=()=>-1,bs=()=>-1)=>'<div class="yt-sifre"><div class="yt-bas">Harfler</div><div class="yt-bas">Sayılar<br>(sırası karışık!)</div>'+G.map((w,i)=>renkli(w,0,bh)+renkli(S[i],1,bs)).join('')+'</div>';
/* çözüm: 3 kısa adım. x = ilk eşleşen grup, m = anahtar, w = sorulan */
function adimlar(x,m,w,soz){const H=[...new Set(x+w)].concat(Object.keys(m)).filter((c,i,A)=>A.indexOf(c)===i),bh=c=>H.indexOf(c),bs=r=>H.findIndex(c=>m[c]===r),cev=v=>[...v].map(c=>m[c]).join(''),an=c=>'<span class="yt-anah">'+renkli(c,0,bh)+'='+renkli(m[c],1,bs)+'</span>',A=[...new Set(x)],K=H.filter(c=>!A.includes(c));
 return '<div class="yt-adim"><div><b>1</b>'+renkli(x,0,bh)+'↔'+renkli(cev(x),1,bs)+'<span>'+soz+'</span></div><div><b>2</b>'+A.map(an).join('')+(K.length?'<span>Kalan:</span>'+K.map(an).join(''):'')+'</div><div><b>3</b>'+renkli(w,0,bh)+'='+renkli(cev(w),1,bs)+'</div></div>';}
function harf(R,L){for(let d=0;d<20000;d++){const w=R.pick(KEL[L]),H=[...new Set(w)],uz=L===3?4:3;if(L===3&&(H.length<4||H.length>6))continue;if(L<3&&H.length!==3)continue;
  const G=[];for(let t=0;t<200&&G.length<3;t++){let x;
   if(L<2&&!G.length){const [a,b]=R.shuffle(H);x=R.pick([a+a+b,a+b+a,a+b+b]);}/* ipucu grubu: aynı harf iki kez */
   else if(L<3)x=R.shuffle(H).join('');else x=Array.from({length:uz},()=>R.pick(H)).join('');
   if(!UNLU.test(x)||KOTU.test(x)||G.includes(x)||x===w)continue;if(L===3&&new Set(x).size<3)continue;G.push(x);}
  if(G.length<3||H.some(c=>!G.join('').includes(c)))continue;
  const ip=ipucu(G);if(L<2){const o=G.map(kalip);if(o.filter(k=>k===o[0]).length!==1)continue;}else{if(!ip)continue;if(new Set(G.map(kalip)).size!==1)continue;}
  const rk=R.shuffle([1,2,3,4,5,6,7,8,9]),m={};H.forEach((c,i)=>m[c]=String(rk[i]));const cev=x=>[...x].map(c=>m[c]).join('');
  const grup=R.shuffle(G),S=R.shuffle(G.map(cev));if(S.some((s,i)=>s===cev(grup[i])))continue;/* hiçbiri kendi karşısında durmasın */
  if(anahtarlar(grup,S).length!==1)continue;
  const dg=cev(w),ds=[];const ek=s=>{if(s!==dg&&!ds.includes(s)&&ds.length<3)ds.push(s);};
  const cift=R.shuffle(H.flatMap((a,i)=>H.slice(i+1).map(b=>[a,b])));cift.forEach(([a,b])=>ek([...w].map(c=>c===a?m[b]:c===b?m[a]:m[c]).join('')));
  if(ds.length<3)continue;
  const y=s=>'<div class="yt-sec">'+s+'</div>';let neden;
  /* çocukta bir harfin rakamı baştan verilir (rastgele sayı çekilmez, soru ve cevap aynı kalır) */
  let ver='',st;
  if(L<2){const x=G[0];ver=[...x].find((v,i)=>x.indexOf(v)!==i);neden=adimlar(x,m,w,ver+' iki kez, '+m[ver]+' de iki kez!');}
  else{const j=ip.j,x=G.find(v=>v[j]!==ip.c);neden=adimlar(x,m,w,YER[j]+' yere bak: '+ip.c+' iki kez, '+m[ip.c]+' iki kez. Tek kalanlar da eş: '+x[j]+' = '+m[x[j]]+'.');}
  const bh=c=>c===ver?0:-1,bs=r=>ver&&r===m[ver]?0:-1;
  st=tablo(grup,S,bh,bs)+'<div class="yt-sor">'+(ver?'<span class="yt-ver">🔑 '+renkli(ver,0,bh)+'='+renkli(m[ver],1,bs)+'</span>':'')+'<span class="yt-anah">'+renkli(w,0,bh)+'= ?</span></div>';
  const q=W_(choiceQ(R,'harf',st,y(dg),ds.map(y)),neden);
  q.pr='Her harf bir rakamı gizliyor. '+w+' hangi sayı?';q.veri={G:grup,S,w,dg,m};q.why=q.why.replace(/ = /g,'\u00a0=\u00a0');return q;}
 throw new Error('harf');}

const oh=[[2,1],[1,0]];
g.YTIP={kup,harf};
g.YTIP_AD={kup:'Küp Sayma',harf:'Harf Şifresi'};
g.YTIP_ORNEK={
 kup:'<div class="yt-orn">'+kupCiz(oh,RENK[0],150)+'<p>Bu yapıda kaç küp var?</p>'+katCiz(oh,RENK[0])+'<p>Küpler havada durmaz, üsttekinin altında da küp vardır. Alt katta 3, üst katta 1 küp var. <span style="white-space:nowrap">3 + 1 = 4</span> küp!</p></div>',
 harf:(()=>{const m={T:'5',O:'2',P:'7'},bh=c=>c==='T'?0:-1,bs=r=>r==='5'?0:-1;return '<div class="yt-orn"><p>Her harf bir rakamı gizliyor. POT hangi sayı?</p>'+tablo(['TOP','POT','TOT'],['725','525','527'],bh,bs)+adimlar('TOT',m,'POT','T iki kez, 5 iki kez!')+'</div>';})()};
g.YTIP_TEST={kupOku,gorunen,anahtarlar,kupCiz,katCiz,RENK,KEL,KOTU};
})(typeof window!=='undefined'?window:globalThis);
