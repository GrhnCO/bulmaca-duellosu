/* Çok zor sorular: oyundaki soru türlerinin büyütülmüş halleri. e = 0,1 (çocuk ve alıştırma), 2,3 (yetişkin).
   Kural aynı kalır, parça sayısı artar ve yanlış şıklar doğruya çok benzer. soru.js'ten sonra yüklenir. */
const EKS=(function(){
const kanon=c=>[0,1,2,3].map(k=>pkey(rotK(c,k))).sort()[0];
const bbox=c=>{const n=norm(c);return Math.max(...n.map(p=>Math.max(p[0],p[1])))+1;};
function parca(R,n,mx,f){for(let i=0;i<4000;i++){const p=randPoly(R,n);if(bbox(p)<=mx&&(!f||f(p)))return p;}throw new Error('parca');}
const cok=(R,f)=>{for(let i=0;i<600;i++){const q=f(i);if(q)return q;}throw new Error('üretilemedi');};
const say=(n,s)=>'<div style="font-size:'+(s||44)+'px;font-weight:900">'+n+'</div>';
const pr=(q,t)=>{q.pr=t;return q;};
function oddQ(R,type,items,odd,p,why){const a=R.shuffle(items.map(h=>({h,ok:0})).concat([{h:odd,ok:1}]));return {type,kind:'odd',items:a.map(x=>x.h),ans:a.findIndex(x=>x.ok),pr:p,why};}

function rotation(R,e){const n=[6,7,8,9][e];return cok(R,()=>{const p=parca(R,n,5,chiral);const k0=pkey(p),cp=kanon(p),m=mir(p);
 const ks=[1,2,3].filter(k=>pkey(rotK(p,k))!==k0);const dogru=rotK(p,R.pick(ks));
 const ds=[],sn=new Set([pkey(dogru)]);const ek=x=>{const k=pkey(x);if(!sn.has(k)){sn.add(k);ds.push(x);}};
 R.shuffle([0,1,2,3]).slice(0,e?1:2).forEach(k=>ek(rotK(m,k)));
 for(let i=0;i<60&&ds.length<3;i++){const y=moveCell(R,p);if(!y||bbox(y)>5)continue;if(kanon(y)===cp)continue;ek(rotK(y,R.int(4)));}
 if(ds.length<3)return null;const c=COLORS[R.int(5)];
 return pr(W_(choiceQ(R,'rotation','<div class="box big1">'+drawPoly(p,c)+'</div>',drawPoly(dogru,c),ds.map(d=>drawPoly(d,c))),'Doğru şekil yalnız döndürülmüş. Öbürlerinde bir kare yer değiştirmiş ya da şekil ayna gibi ters dönmüş. En uzun kolu bul, sonra çıkıntıları sırayla say.'),'Şekil yalnız döndürülünce hangisi olur? Ters çevirmek yok, kare oynatmak yok!');});}

function shadow(R,e){const n=[8,9,10,11][e];return cok(R,()=>{const p=parca(R,n,5);const sn=new Set([pkey(p)]),ds=[];
 for(let i=0;i<90&&ds.length<3;i++){const y=moveCell(R,p);if(!y||bbox(y)>5||sn.has(pkey(y)))continue;sn.add(pkey(y));ds.push(y);}if(ds.length<3)return null;
 const cl=p.map(()=>COLORS[R.int(5)]);
 return W_(choiceQ(R,'shadow','<div class="box big1">'+drawPoly(p,cl)+'</div>',drawPoly(p,'#222'),ds.map(c=>drawPoly(c,'#222'))),'Yanlış gölgelerin her birinde yalnız bir kare yer değiştirmiş. Satır satır say: her satırda kaç kare var, nerede?');});}

function whole(R,e){const n=[8,9,10,12][e],k=[3,3,4,4][e],PC=['#E53935','#1E88E5','#FBC02D','#43A047'];return cok(R,()=>{const W=parca(R,n,5);const own=W.map(()=>-1);
 R.shuffle(W.map((_,i)=>i)).slice(0,k).forEach((s,j)=>own[s]=j);let g=0;
 while(own.includes(-1)&&g++<600){const i=R.int(W.length);if(own[i]>=0)continue;const nb=W.map((p,j)=>j).filter(j=>own[j]>=0&&Math.abs(W[j][0]-W[i][0])+Math.abs(W[j][1]-W[i][1])===1);if(nb.length)own[i]=own[R.pick(nb)];}
 if(own.includes(-1))return null;const P=[...Array(k)].map((_,j)=>norm(W.filter((_,i)=>own[i]===j)));if(P.some(p=>p.length<2||p.length>4))return null;
 const sn=new Set([pkey(W)]),ds=[];for(let t=0;t<200&&ds.length<3;t++){const m=moveCell(R,W);if(!m||bbox(m)>5)continue;const kk=pkey(m);if(sn.has(kk)||canTile(m,P))continue;sn.add(kk);ds.push(m);}
 if(ds.length<3)return null;
 const st='<div class="ar" style="flex-wrap:wrap;justify-content:center;gap:8px">'+P.map((p,j)=>'<div class="box">'+drawPoly(p,PC[j])+'</div>').join('<b>+</b>')+'<b>=</b><div class="box q">?</div></div>';
 return pr(W_(choiceQ(R,'whole',st,drawPoly(W,'#8D6E63'),ds.map(d=>drawPoly(d,'#8D6E63'))),'Parçaları hiç döndürmeden yerleştir. Önce en büyük parçayı koy, kalan boşluğa öbürlerini dene. Yanlış şekillerde bir kare başka yerde.'),'Parçaları döndürmeden yan yana koy. Hangi şekil olur?');});}

function piece(R,e){const N=[6,7,8,8][e],K=[3,4,4,5][e],hs=e>1?3:2;const cs=R.shuffle(ALLC).slice(0,K);return cok(R,()=>{const a=1+R.int(K-1),b=1+R.int(K-1);const f=(r,c)=>(a*r+b*c)%K;
 const G=[];for(let r=0;r<N;r++){G.push([]);for(let c=0;c<N;c++)G[r].push(f(r,c));}
 const hr=R.int(N-hs+1),hc=R.int(N-hs+1);const al=(d)=>[...Array(hs)].map((_,i)=>[...Array(hs)].map((_,j)=>f(hr+i,hc+j+d)));
 const ans=al(0),key=m=>m.flat().join('');const sn=new Set([key(ans)]),ds=[];const ek=m=>{if(ds.length<3&&!sn.has(key(m))){sn.add(key(m));ds.push(m);}};
 const bir=()=>{const m=ans.map(r=>r.slice());const i=R.int(hs),j=R.int(hs);m[i][j]=(m[i][j]+1+R.int(K-1))%K;return m;};
 const iki=()=>{const m=ans.map(r=>r.slice());const i=R.int(hs),j=R.int(hs-1);[m[i][j],m[i][j+1]]=[m[i][j+1],m[i][j]];return m;};
 ek(al(1));for(let t=0;t<30;t++)ek(t%2?bir():iki());if(ds.length<3)return null;const pc=m=>pGrid(m,hs,null,null,0,cs);
 return W_(choiceQ(R,'piece','<div class="box pbig" style="width:240px;height:240px;padding:8px">'+pGrid(G,N,hr,hc,hs,cs)+'</div>',pc(ans),ds.map(pc)),'Her satırda renkler hep aynı sırayla gider. Boşluğun solundaki ve sağındaki renklerden sırayı bul, boşluğu satır satır doldur.');});}

/* renkli kareler: [x,y,renk] */
function rk(c,PC,N){const w=N||Math.max(...c.map(p=>Math.max(p[0],p[1])))+1,s=92/w;let h='<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="4" fill="#fff" stroke="#bbb"/>';for(let i=1;i<w;i++)h+='<path d="M'+(4+i*s).toFixed(1)+' 4V96M4 '+(4+i*s).toFixed(1)+'H96" stroke="#ddd"/>';
 c.forEach(p=>{h+='<rect x="'+(4+p[0]*s+.8).toFixed(1)+'" y="'+(4+p[1]*s+.8).toFixed(1)+'" width="'+(s-1.6).toFixed(1)+'" height="'+(s-1.6).toFixed(1)+'" rx="2" fill="'+PC[p[2]]+'"/>';});return h+'</svg>';}
const rkey=c=>c.map(p=>p.join(',')).sort().join(';');
function yakin(R,c,N,izin){/* doğruya çok benzeyen yanlış: bir kare kayar ya da iki renk yer değiştirir */
 const m=c.map(p=>p.slice());if(R.int(2)){const i=R.int(m.length);const b=DIRS.map(d=>[m[i][0]+d[0],m[i][1]+d[1]]).filter(p=>p[0]>=0&&p[1]>=0&&p[0]<N&&p[1]<N&&izin(p)&&!m.some(x=>x[0]===p[0]&&x[1]===p[1]));if(!b.length)return null;const y=R.pick(b);m[i]=[y[0],y[1],m[i][2]];return m;}
 const i=R.int(m.length),j=R.int(m.length);if(m[i][2]===m[j][2])return null;const t=m[i][2];m[i][2]=m[j][2];m[j][2]=t;return m;}
const RP=[['#1E88E5','#E53935','#FBC02D'],['#8E24AA','#43A047','#FB8C00'],['#00897B','#EC407A','#FDD835'],['#3949AB','#F4511E','#7CB342']];
function sym(R,e){const N=[6,6,8,8][e],h=N/2,nc=[7,9,10,13][e],PC=R.pick(RP),v=R.int(2)===0,nr=e?3:2;return cok(R,()=>{const H=[];for(let a=0;a<N;a++)for(let b=0;b<h;b++)H.push(v?[b,a]:[a,b]);
 const L=R.shuffle(H).slice(0,nc).map((p,i)=>[p[0],p[1],i%nr]);const es=p=>v?[N-1-p[0],p[1],p[2]]:[p[0],N-1-p[1],p[2]];const diger=p=>v?p[0]>=h:p[1]>=h;
 const M=L.map(es),ans=L.concat(M);const sn=new Set([rkey(ans)]),ds=[];const ek=m=>{if(!m||ds.length>2)return;const c=L.concat(m),k=rkey(c);if(!sn.has(k)){sn.add(k);ds.push(c);}};
 for(let t=0;t<80;t++)ek(yakin(R,M,N,diger));if(ds.length<3)return null;
 const cz=c=>rk(c,PC,N).replace('</svg>',(v?'<path d="M50 1V99"':'<path d="M1 50H99"')+' stroke="#E0660F" stroke-width="3" stroke-dasharray="5 3"/></svg>');
 return pr(W_(choiceQ(R,'sym','<div class="box big1">'+cz(L)+'</div>',cz(ans),ds.map(cz)),'Her kare turuncu çizgiye ne kadar uzaksa öbür tarafta da o kadar uzak olur, rengi de aynı kalır. Yanlış şıklarda bir kare kaymış ya da iki renk yer değiştirmiş.'),'Turuncu çizgi ayna çizgisi. Resmi simetrik tamamla. Hangisi doğru?');});}
function mirror(R,e){const N=[4,4,5,5][e],nc=[7,8,10,12][e],PC=R.pick(RP),side=R.pick(['r','l','t','b']),hor=side==='t'||side==='b';return cok(R,()=>{const H=[];for(let x=0;x<N;x++)for(let y=0;y<N;y++)H.push([x,y]);
 const A=R.shuffle(H).slice(0,nc).map((p,i)=>[p[0],p[1],i%3]);const mx=p=>[N-1-p[0],p[1],p[2]],my=p=>[p[0],N-1-p[1],p[2]];const ans=A.map(hor?my:mx);
 const sn=new Set([rkey(ans)]),ds=[];const ek=c=>{if(!c||ds.length>2||sn.has(rkey(c)))return;sn.add(rkey(c));ds.push(c);};
 if(e<2)ek(A.map(hor?mx:my));for(let t=0;t<80;t++)ek(yakin(R,ans,N,()=>1));if(ds.length<3)return null;
 const o='<div class="box big1">'+rk(A,PC,N)+'</div>',s='<div class="box q">?</div>',b='<div style="background:#90CAF9;border-radius:4px;'+(hor?'width:150px;height:8px':'width:8px;height:150px')+'"></div>';
 const sr=side==='t'||side==='l'?s+b+o:o+b+s;const st='<div style="display:flex;align-items:center;gap:8px;flex-direction:'+(hor?'column':'row')+'">'+sr+'</div>';const WH={r:'sağda',l:'solda',t:'üstte',b:'altta'}[side];
 return pr(W_(choiceQ(R,'mirror',st,rk(ans,PC,N),ds.map(c=>rk(c,PC,N))),'Ayna '+WH+'. '+(hor?'Üst ile alt yer değiştirir, sağ ile sol aynı kalır.':'Sağ ile sol yer değiştirir, üst ile alt aynı kalır.')+' Aynaya en yakın kareler aynada da aynaya en yakındır. Sıra sıra kontrol et.'),'Ayna '+WH+'. Aynada nasıl görünür?');});}

function fold(R,e){const N=[6,6,8,8][e],kat=e>1?3:2,nh=[2,3,2,3][e];return cok(R,()=>{const F=[];let r=[0,0,N,N];/* x,y,w,h */const adim=[r.slice()];
 let yon=R.int(2);for(let i=0;i<kat;i++){const v=(yon+i)%2===0;const ilk=R.int(2);const cz=v?r[0]+r[2]/2:r[1]+r[3]/2;F.push({v,ilk,cz});r=v?[ilk?r[0]:cz,r[1],r[2]/2,r[3]]:[r[0],ilk?r[1]:cz,r[2],r[3]/2];adim.push(r.slice());}
 const H=[];for(let x=r[0];x<r[0]+r[2];x++)for(let y=r[1];y<r[1]+r[3];y++)H.push([x,y]);if(H.length<nh+1)return null;const top=R.shuffle(H).slice(0,nh);
 const U=a=>{const m={};a.forEach(p=>m[p.join()]=p);return Object.values(m);},K=a=>U(a).map(p=>p.join()).sort().join(';');
 const ac=(t,yan)=>{let a=t;for(let i=kat-1;i>=0;i--){const f=F[i],w=adim[i];const kay=yan===i;a=a.concat(a.map(p=>f.v?[kay?p[0]+(f.ilk?1:-1)*w[2]/2:2*f.cz-1-p[0],p[1]]:[p[0],kay?p[1]+(f.ilk?1:-1)*w[3]/2:2*f.cz-1-p[1]]));}return U(a);};
 const ans=ac(top,-1);const sn=new Set([K(ans)]),ds=[];const ek=a=>{if(ds.length<3&&!sn.has(K(a))){sn.add(K(a));ds.push(a);}};
 R.shuffle([...Array(kat).keys()]).slice(0,2).forEach(i=>ek(ac(top,i)));
 for(let t=0;t<30;t++){const bos=H.filter(c=>!top.some(q=>q[0]===c[0]&&q[1]===c[1]));const t2=top.slice();t2[R.int(nh)]=R.pick(bos);ek(ac(t2,-1));}if(ds.length<3)return null;
 const c=88/N,pc=R.pick(['#FB8C00','#42A5F5','#66BB6A','#AB47BC','#EC7FA9','#4DB6AC']);const X=v=>(6+v*c).toFixed(1);
 const del=a=>a.map(p=>'<circle cx="'+X(p[0]+.5)+'" cy="'+X(p[1]+.5)+'" r="'+(c*.32).toFixed(1)+'" fill="#fff" stroke="#333" stroke-width="1.3"/>').join('');
 const kg='<rect x="6" y="6" width="88" height="88" fill="none" stroke="#999" stroke-dasharray="4 3"/>',dk=(w)=>'<rect x="'+X(w[0])+'" y="'+X(w[1])+'" width="'+(w[2]*c).toFixed(1)+'" height="'+(w[3]*c).toFixed(1)+'" fill="'+pc+'" stroke="#333" stroke-width="1.5"/>';
 const sv=b=>'<svg viewBox="0 0 100 100" style="width:min(104px,20vw);height:auto;aspect-ratio:1">'+b+'</svg>';
 const im=F.map((f,i)=>{const w=adim[i],y1=w[1]+w[3]/2,x1=w[0]+w[2]/2;let o;if(f.v){const a=f.ilk?w[0]+w[2]*.78:w[0]+w[2]*.22,b=f.ilk?w[0]+w[2]*.24:w[0]+w[2]*.76;o='<path d="M'+X(f.cz)+' '+X(w[1]-.2)+'V'+X(w[1]+w[3]+.2)+'" stroke="#333" stroke-dasharray="4 3"/>'+ok(+X(a),+X(y1),+X(b),+X(y1));}
  else{const a=f.ilk?w[1]+w[3]*.78:w[1]+w[3]*.22,b=f.ilk?w[1]+w[3]*.24:w[1]+w[3]*.76;o='<path d="M'+X(w[0]-.2)+' '+X(f.cz)+'H'+X(w[0]+w[2]+.2)+'" stroke="#333" stroke-dasharray="4 3"/>'+ok(+X(x1),+X(a),+X(x1),+X(b));}return sv(kg+dk(w)+o);});
 im.push(sv(kg+dk(r)+del(top)));const kagit=a=>'<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="3" fill="'+pc+'" stroke="#333" stroke-width="1.5"/>'+del(a)+'</svg>';
 return pr(W_(choiceQ(R,'fold','<div class="kbox" style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px">'+im.join('<b style="font-size:22px">→</b>')+'</div>',kagit(ans),ds.map(kagit)),'Sondan başa doğru aç. Her açışta delikler katlama çizgisinin öbür yanına ayna gibi geçer. '+nh+' delik, '+kat+' katlama: toplam '+ans.length+' delik.'),'Kâğıt '+(kat===3?'üç':'iki')+' kez katlanıyor, sonra delik açılıyor. Açınca nasıl görünür?');});}
function ok(x1,y1,x2,y2){const a=Math.atan2(y2-y1,x2-x1)*180/Math.PI;return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#222" stroke-width="3"/><polygon points="0,0 -9,-5 -9,5" transform="translate('+x2+' '+y2+') rotate('+a+')" fill="#222"/>';}

function pattern(R,e){return cok(R,()=>{const S=R.shuffle(SHAPES),C=R.shuffle(ALLC),r0=90*R.int(4),d=R.pick([1,-1]);let f,n=6,rel,why;const t=R.pick([['uc','ara'],['ara','hiz','ileri'],['ara2','hizr','ileri2'],['ara2','hizr2','ileri2']][e]);
 if(t==='uc'){f=i=>it({s:S[i%3],c:C[i%2],n:[1,2,3][i%3===0?0:i%3]});rel=['s','c','n'];why='Üç kural var: şekil üçlü döner, renk ikili döner, sayı 1, 2, 3 diye gider.';}
 else if(t==='ara'){f=i=>i%2?it({s:'arrow',c:C[1],r:r0+90*d*((i-1)/2)}):it({s:S[0],c:C[0],n:1+i/2});rel=['n','c','s'];why='İki sıra iç içe: birinciler her seferinde bir çoğalır, ikinciler (oklar) çeyrek tur döner. Sıradaki, çoğalan sıradan.';}
 else if(t==='hiz'){f=i=>it({s:'arrow',c:C[i%2],r:r0+d*45*(i*(i+1)/2)});n=5;rel=['r','c'];why='Okun dönüşü her adımda büyüyor: yarım çeyrek, çeyrek, bir buçuk çeyrek… Renk de bir öyle bir böyle.';}
 else if(t==='ileri'){f=i=>it({s:S[0],c:C[i%3],n:1+(i%2?(i+3)/2:i/2)});rel=['n','c'];why='Sayı iki artıp bir azalıyor: 1, 3, 2, 4, 3, 5… Renkler de üçlü dönüyor.';}
 else if(t==='ara2'){n=7;f=i=>i%2?it({s:'arrow',c:C[((i-1)/2)%2],r:r0+90*d*((i-1)/2),f:((i-1)/2)%2?0:1}):it({s:S[0],c:C[2+(i/2)%2],n:1+i/2});rel=['r','c','f'];why='İki sıra iç içe. Oklar çeyrek tur döner, rengi ve içi de değişir. Öbür sıra çoğalır. Sıradaki bir ok: önce yönü, sonra rengi, sonra içi.';}
 else if(t==='hizr'){n=6;f=i=>it({s:'arrow',c:C[i%3],r:r0+d*45*(i*(i+1)/2),f:i%2?0:1});rel=['r','c','f'];why='Dönüş her adımda yarım çeyrek daha büyüyor. Renk üçlü dönüyor, içi bir dolu bir boş.';}
 else if(t==='hizr2'){n=7;f=i=>it({s:'arrow',c:C[i%3],r:r0+d*45*(i*(i+1)/2),f:i%3===2?0:1});rel=['r','c','f'];why='Dönüş her adımda yarım çeyrek daha büyüyor. Renk ve iç üçlü dönüyor: iki dolu, bir boş.';}
 else{n=7;f=i=>it({s:S[i%3],c:C[i%2],n:1+(i%2?(i+3)/2:i/2),f:i%2?0:1});rel=['n','s','c','f'];why='Sayı iki artıp bir azalıyor: 1, 3, 2, 4, 3… Şekil üçlü, renk ve iç ikili dönüyor. Dördünü ayrı ayrı takip et.';}
 const ans=f(n);if(ans.n>6||ans.n<1)return null;for(let i=0;i<n;i++)if(f(i).n>6)return null;
 const yk=[];rel.forEach(a=>{for(let i=0;i<4;i++){const y=Object.assign({},ans);if(a==='r')y.r=ans.r+[45,-45,90,-90][i];else if(a==='c')y.c=C[(C.indexOf(ans.c)+1+i%2)%5];else if(a==='n')y.n=ans.n+[1,-1,2,-2][i];else if(a==='f')y.f=1-ans.f;else if(a==='s')y.s=S[(S.indexOf(ans.s)+1+i)%3];yk.push(y);}});
 const ds=distract(R,ans,rel.filter(x=>x!=='r'||ans.s==='arrow'),R.shuffle(yk));if(ds.length<3)return null;
 let sq='';for(let i=0;i<n;i++)sq+=box(svgItem(f(i)));sq+='<div class="box q">?</div>';return W_(choiceQ(R,'pattern','<div class="seq">'+sq+'</div>',svgItem(ans),ds.map(svgItem)),why);});}

const carp4=[[0,0,0,0],[0,1,2,3],[0,2,3,1],[0,3,1,2]];
function matrix(R,e){const N=e?4:3,S=R.shuffle(SHAPES),C=R.shuffle(ALLC),n1=R.shuffle([1,2,3,4]);const kk=R.shuffle([1,2,3]);const L=(k,r,c)=>carp4[k][r]^c;
 const h=e===0?(r,c)=>it({s:S[(r+c)%3],c:C[(2*r+c)%3],n:r+1}):(r,c)=>it({s:S[L(kk[0],r,c)],c:C[L(kk[1],r,c)],n:e>1?n1[L(kk[2],r,c)]:1});
 const gizli=new Set();if(e===3)R.shuffle([[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[2,2],[0,2],[3,0]]).slice(0,3).forEach(p=>gizli.add(p.join()));
 let g='<div class="mx" style="grid-template-columns:repeat('+N+','+(N===4?68:86)+'px)">';for(let r=0;r<N;r++)for(let c=0;c<N;c++)g+=r===N-1&&c===N-1?'<div class="box q"'+(N===4?' style="width:68px;height:68px"':'')+'>?</div>':gizli.has(r+','+c)?'<div class="box" style="width:68px;height:68px;background:#EEE;box-shadow:none"></div>':'<div class="box"'+(N===4?' style="width:68px;height:68px"':'')+'>'+svgItem(h(r,c))+'</div>';g+='</div>';
 const ans=h(N-1,N-1),yk=[];[1,2,3].slice(0,N-1).forEach(i=>{const o=h(N-1,N-1-i);yk.push(Object.assign({},ans,{s:o.s}),Object.assign({},ans,{c:o.c}));if(e===0)yk.push(Object.assign({},ans,{n:i===1?2:1}));else if(e>1)yk.push(Object.assign({},ans,{n:o.n}));});
 const ds=distract(R,ans,e===1?['s','c']:['s','c','n'],R.shuffle(yk));
 return W_(choiceQ(R,'matrix',g,svgItem(ans),ds.map(svgItem)),e===0?'Her satırda ve sütunda her şekil ve her renk bir kez var. Sayı ise satırda aynı: 1, 2, 3. Üçünü ayrı ayrı bul.':'Her satırda ve her sütunda her şekil bir kez, her renk bir kez'+(e>1?', her sayı bir kez':'')+' var. Son sütuna bak, eksik olanı tek tek bul.'+(e===3?' Gri kutular boş bırakılmış, onlara gerek yok.':''));}

const YONLU=['arrow','drop','flag','lshape','house','tshape','crown','chevron','rocket'];
function analogy(R,e){return cok(R,()=>{const Y=R.shuffle(YONLU),C=R.shuffle(ALLC),don=R.pick(e?[45,-45,135,-135,90,-90]:[90,-90]),byt=R.int(2);const T=R.shuffle(['fill','color',byt?'size':'count']).slice(0,e>1?3:2).concat(['rot']);
 const A=it({s:Y[0],c:C[0],r:90*R.int(4)}),D=it({s:Y[1],c:C[1],r:(A.r+90*(1+R.int(3)))%360});
 const ap=(x,ts)=>{const y=Object.assign({},x);if(ts.includes('fill'))y.f=0;if(ts.includes('color'))y.c=C[2];if(ts.includes('size'))y.z=.6;if(ts.includes('count'))y.n=2;if(ts.includes('rot'))y.r=x.r+don;return y;};
 const ans=ap(D,T);const yk=T.map(k=>ap(D,T.filter(j=>j!==k))).concat([Object.assign({},ans,{r:D.r-don}),Object.assign({},ans,{r:ans.r+45}),Object.assign({},ans,{r:ans.r-90})]);
 const ds=distract(R,ans,['f','c'],R.shuffle(yk));if(ds.length<3)return null;const b=x=>box(svgItem(x));
 const DN={45:'sağa yarım çeyrek',90:'sağa çeyrek',135:'sağa bir buçuk çeyrek'};const dn=DN[Math.abs(don)].replace('sağa',don>0?'sağa':'sola')+' tur dönüyor';
 const TN={fill:'içi boşalıyor',color:'rengi '+COLN[C[2]]+' oluyor',size:'küçülüyor',count:'iki tane oluyor',rot:dn};
 return W_(choiceQ(R,'analogy','<div class="ar">'+b(A)+'➜'+b(ap(A,T))+'</div><div class="ar">'+b(D)+'➜<div class="box q">?</div></div>',svgItem(ans),ds.map(svgItem)),'Üstte '+T.length+' şey birden değişiyor: '+T.map(k=>TN[k]).join(', ')+'. Hepsini alttakine tek tek uygula.');});}

function odd(R,e){const n=[6,6,7,8][e],c=COLORS[R.int(5)];return cok(R,()=>{const p=parca(R,n,4,chiral);let o=null;if(R.int(2))o=mir(p);else for(let i=0;i<60;i++){const y=moveCell(R,p);if(y&&bbox(y)<=4&&kanon(y)!==kanon(p)&&kanon(y)!==kanon(mir(p))){o=y;break;}}if(!o)return null;
 const ayna=kanon(o)===kanon(mir(p));const ks=R.shuffle([0,1,2,3,0,1,2,3].slice(0,8)).slice(0,5);
 return oddQ(R,'odd',ks.map(k=>drawPoly(rotK(p,k),c)),drawPoly(rotK(o,R.int(4)),c),'Biri hariç hepsi aynı şeklin döndürülmüş hali. Farklı olan hangisi?',ayna?'Farklı olan, aynadaki gibi ters dönmüş. Öbürlerini kafanda çevirince üst üste gelir, o gelmez.':'Farklı olanda bir kare başka yerde. Uzun kolu ve çıkıntıları karşılaştır.');});}

function code(R,e){const K=[5,5,6,7][e],L=[4,5,6,7][e],S=R.shuffle(SHAPES).slice(0,K),C=R.shuffle(ALLC),dg=R.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,K);const ters=R.int(2);
 const sq=Array.from({length:L},()=>R.int(K));const sn=new Set([sq.join()]),ds=[];for(let u=0;u<200&&ds.length<3;u++){const v=sq.slice(),a=R.int(L);if(u%2){const b=(a+1)%L;[v[a],v[b]]=[v[b],v[a]];}else v[a]=R.int(K);if(!sn.has(v.join())){sn.add(v.join());ds.push(v);}}
 const sv=i=>svgItem(it({s:S[i],c:C[i%5]}));const ky='<div class="keys">'+S.map((_,i)=>'<div class="kp">'+sv(i)+'<span>= '+dg[i]+'</span></div>').join('')+'</div><div class="down">⬇</div>';
 const no=v=>'<div class="num" style="font-size:24px;letter-spacing:1px;white-space:nowrap">'+v.map(i=>dg[i]).join(' ')+'</div>',re=v=>'<div class="mini">'+v.map(sv).join('')+'</div>';
 return W_(choiceQ(R,'code',ky+(ters?no(sq).replace('24px','34px'):'<div class="seq">'+sq.map(i=>'<div class="box" style="width:60px;height:60px">'+sv(i)+'</div>').join('')+'</div>'),ters?re(sq):no(sq),ds.map(ters?re:no)),'Doğru sıra: '+sq.map(i=>dg[i]).join(' ')+'. Yanlış şıklarda tek bir yer değişik. Baştan sona teker teker kontrol et, ilk uymayanda o şıkkı ele.');}

function memory(R,e){if(R.int(2)){const g=[4,4,5,5][e];return {type:'memory',kind:'memory',g,cells:R.shuffle(Array.from({length:g*g},(_,i)=>i)).slice(0,[7,8,9,10][e]),show:[4000,4000,5000,5000][e],why:'Kareleri tek tek değil, şekil şekil aklında tut: "üstte bir L, altta iki komşu" gibi.'};}
 const n=e>1?4:3,P=R.shuffle(MEMO),a=P.slice(0,n*n);const sn=new Set([a.join()]),ds=[];for(let t=0;t<90&&ds.length<3;t++){const b=a.slice(),i=R.int(n*n),j=R.int(n*n);if(t%3===2&&e<3)b[i]=P[n*n+R.int(4)];else [b[i],b[j]]=[b[j],b[i]];if(!sn.has(b.join())){sn.add(b.join());ds.push(b);}}
 const g=x=>'<div style="width:min(150px,38vw)">'+grid3(x,n)+'</div>';const q=choiceQ(R,'memory','<div class="box" style="width:270px;height:270px;padding:6px">'+grid3(a,n).replace('width:100%','width:258px')+'</div>',g(a),ds.map(g));q.peek=[5000,4500,9000,8000][e];
 return pr(W_(q,'Her satırdan küçük bir hikâye kur: ilk satır '+a.slice(0,n).join(' ')+'. Yanlış şıklarda iki resim yer değiştirmiş ya da biri başka resim olmuş.'),'Resme iyi bak, aklında tut! Sonra aynısını bul.');}

function keeper(R,e){const N=[5,6,7,7][e],M=[8,10,12,15][e];const D={U:['⬆',0,-1],D:['⬇',0,1],L:['⬅',-1,0],R:['➡',1,0]};return cok(R,()=>{let x=R.int(N),y=R.int(N),l=null;const s=[x,y],ar=[];
 for(let i=0;i<M;i++){const k=R.pick(Object.keys(D).filter(k=>{const d=D[k],a=x+d[1],b=y+d[2];return a>=0&&b>=0&&a<N&&b<N&&!(l&&D[l][1]===-d[1]&&D[l][2]===-d[2]);}));x+=D[k][1];y+=D[k][2];ar.push(k);l=k;}
 const son=[x,y],K=p=>p.join();const cd=DIRS.map(d=>[x+d[0],y+d[1]]).concat([[x+1,y+1],[x-1,y-1],[x+1,y-1],[x-1,y+1]]).filter(p=>p[0]>=0&&p[1]>=0&&p[0]<N&&p[1]<N&&K(p)!==K(s));const ds=R.shuffle(cd).slice(0,3);if(ds.length<3||K(son)===K(s))return null;
 const st='<div class="box big1">'+kGrid(N,s,null,N)+'</div><div class="seq" style="gap:5px;max-width:460px">'+ar.map(k=>'<div class="box" style="width:44px;height:44px;font-size:26px">'+D[k][0]+'</div>').join('')+'</div>';
 return W_(choiceQ(R,'keeper',st,kGrid(N,null,son,N),ds.map(p=>kGrid(N,null,p,N))),'Top '+M+' adım gidiyor ve alttan '+(N-y)+'. sırada, soldan '+(x+1)+'. karede duruyor. Kolay yol: bir sağ ile bir sol birbirini götürür, bir yukarı ile bir aşağı da öyle. Kalanları say.');});}

function stroop(R,e){const P=[0,1,2,3,4],n=[6,6,8,8][e];const cf=R.shuffle(P.flatMap(a=>P.filter(b=>b!==a).map(b=>[a,b])));
 if(e<2){const g=R.int(5);const L=cf.slice(0,n-1);return oddQ(R,'stroop',L.map(p=>word(CUP[p[0]],p[1],24)),word(CUP[g],g,24),'Hangi kelime KENDİ renginde yazılmış? Ona dokun.','Yalnız "'+CUP[g]+'" kendi renginde yazılmış. Öbürlerinde kelime başka, boya başka.');}
 const [w,c]=cf[0];/* yazısı w, boyası c; tuzak: tersi, aynı yazı, aynı boya */const z=[[c,w]].concat(R.shuffle(cf.filter(p=>p[0]===w&&p[1]!==c)).slice(0,3),R.shuffle(cf.filter(p=>p[1]===c&&p[0]!==w)).slice(0,3));
 return oddQ(R,'stroop',z.slice(0,n-1).map(p=>word(CUP[p[0]],p[1],24)),word(CUP[w],c,24),'"'+CUP[w]+'" yazan ama boyası '+COLN[c].toLocaleUpperCase('tr')+' olan hangisi?','İki şeye birden bak: yazı '+CUP[w]+', boya '+COLN[c]+'. "'+CUP[c]+'" yazıp '+COLN[w]+' boyalı olan tam tersi, tuzak oydu.');}

/* X, Y'nin nesiyse Z de ?'nin öyle. [A,B,C,D,[yanlışlar],bağ] */
const BAG=[[
 ['Kuş','Yuva','Arı','Kovan',['Bal','Çiçek','Kanat'],'hayvan ve evi'],['Gece','Ay','Gündüz','Güneş',['Yıldız','Bulut','Sabah'],'zaman ve gökte görünen'],['Kalem','Yazmak','Makas','Kesmek',['Kâğıt','Demir','Keskin'],'alet ve yaptığı iş'],['Kedi','Miyav','Köpek','Hav',['Kemik','Kuyruk','Kulübe'],'hayvan ve sesi'],
 ['El','Eldiven','Ayak','Çorap',['Bacak','Atkı','Yürümek'],'vücut ve giydiği'],['Balık','Yüzmek','Kuş','Uçmak',['Kanat','Yuva','Gökyüzü'],'hayvan ve yaptığı'],['Tavuk','Civciv','Kedi','Yavru kedi',['Köpek','Süt','Tüy'],'anne ve yavrusu'],['Göz','Görmek','Kulak','Duymak',['Küpe','Ses','Baş'],'organ ve görevi'],
 ['Kış','Soğuk','Yaz','Sıcak',['Deniz','Tatil','Bahar'],'mevsim ve havası'],['Tren','Ray','Araba','Yol',['Benzin','Şoför','Tekerlek'],'taşıt ve gittiği yer'],['Üç','Üçgen','Dört','Kare',['Daire','Altıgen','Sayı'],'köşe sayısı ve şekil'],['Ekmek','Fırıncı','Et','Kasap',['İnek','Tencere','Manav'],'yiyecek ve satan kişi'],
 ['Pazartesi','Salı','Mart','Nisan',['Şubat','Ay','Cuma'],'ondan hemen sonra gelen'],['Dün','Bugün','Bugün','Yarın',['Akşam','Hafta','Önceki gün'],'ondan hemen sonra gelen'],['Kitap','Okumak','Şarkı','Dinlemek',['Nota','Gitar','Görmek'],'şey ve onunla yaptığımız'],['Buzdolabı','Soğutmak','Fırın','Pişirmek',['Tabak','Mutfak','Ekmek'],'eşya ve işi']],
 [
 ['Pusula','Yön','Terazi','Ağırlık',['Meyve','Uzunluk','Denge'],'araç ve ölçtüğü/gösterdiği'],['Tohum','Ağaç','Taslak','Eser',['Kalem','Ressam','Müze'],'başlangıç ve son hali'],['Yazar','Roman','Besteci','Beste',['Piyano','Konser','Nota'],'üreten ve ürünü'],['Termometre','Sıcaklık','Barometre','Basınç',['Yükseklik','Nem','Hız'],'araç ve ölçtüğü'],
 ['Ada','Deniz','Vaha','Çöl',['Su','Palmiye','Dağ'],'yer ve onu çevreleyen'],['Nehir','Yatak','Tren','Ray',['Vagon','İstasyon','Makinist'],'giden ve izlediği yol'],['Cömert','Cimri','Cesur','Korkak',['Kahraman','Güçlü','Sakin'],'zıt anlam'],['Harf','Kelime','Kelime','Cümle',['Hece','Ses','Dil'],'parça ve bir büyük bütün'],
 ['Kilometre','Uzunluk','Litre','Hacim',['Su','Şişe','Kilogram'],'birim ve ölçtüğü'],['Susuzluk','Su','Merak','Bilgi',['Soru','Heyecan','Kitap'],'ihtiyaç ve gideren'],['Kaptan','Gemi','Orkestra şefi','Orkestra',['Keman','Konser','Nota'],'yöneten ve yönettiği'],['Kubbe','Cami','Yelken','Yelkenli',['Rüzgâr','Deniz','Liman'],'üst parça ve bütün'],
 ['Parmak','El','Yaprak','Dal',['Orman','Toprak','Yeşil'],'uç parça ve bağlı olduğu'],['Perde','Tiyatro','Bölüm','Dizi',['Oyuncu','Televizyon','Sezon'],'kısım ve ait olduğu eser'],['Kanat','Uçak','Palet','Tank',['Asker','Savaş','Top'],'hareket ettiren parça ve araç'],['Arşiv','Belge','Kiler','Yiyecek',['Mutfak','Ev','Dolap'],'saklama yeri ve sakladığı']].filter(x=>!['Kubbe','Perde','Kanat'].includes(x[0]))];
function assoc(R,e){const x=R.pick(BAG[e>1?1:0]);const k=t=>'<b class="cift">'+t+'</b>';const kb=t=>'<div class="box" style="width:auto;min-width:104px;height:56px;padding:0 12px;font-size:20px;font-weight:800">'+t+'</div>';
 const st='<div class="ar" style="gap:8px">'+kb(x[0])+'→'+kb(x[1])+'</div><div class="ar" style="gap:8px">'+kb(x[2])+'→'+kb('<span style="color:#E0660F">?</span>')+'</div>';
 return pr(W_(choiceQ(R,'assoc',st,k(x[3]),x[4].map(k)),x[0]+' → '+x[1]+': '+x[5]+'. Aynı bağ: '+x[2]+' → '+x[3]+'. Öbürleri de ilgili ama bağı başka.'),'Üstteki iki kelimenin arasındaki bağ, alttakilerde de aynı olsun. Soru işaretine ne gelir?');}

function top(R,e){const k=[6,7,8,8][e],C=R.shuffle(['#E53935','#1E88E5','#43A047','#FBC02D','#8E24AA','#FB8C00','#26C6DA','#6D4C41']).slice(0,k);
 let s='<svg viewBox="0 0 200 '+(k*22+12)+'" style="width:200px;height:auto">';C.forEach((c,i)=>{const w=184-i*(156/k);s+='<rect x="'+(100-w/2)+'" y="'+(k*22+4-(i+1)*22)+'" width="'+w+'" height="21" rx="3" fill="'+c+'" stroke="#333"/>';});s+='</svg>';
 const T=a=>{let h='<svg viewBox="0 0 100 100">';a.forEach((c,i)=>{const r=47-i*(43/k);h+='<rect x="'+(50-r)+'" y="'+(50-r)+'" width="'+2*r+'" height="'+2*r+'" fill="'+c+'" stroke="#333" stroke-width="1"/>';});return h+'</svg>';};
 const ix=R.shuffle([...Array(k-1).keys()]).slice(0,3);const ds=ix.map(i=>{const b=C.slice();[b[i],b[i+1]]=[b[i+1],b[i]];return b;});
 return pr(W_(choiceQ(R,'top','<div class="kbox">'+s+'</div>',T(C),ds.map(T)),'En alttaki en dışta, en üstteki tam ortada görünür. Yanlış şıklarda yan yana iki renk yer değiştirmiş; dıştan içe sırayla oku.'),'Yukarıdan (kuş gibi) bakınca hangisini görürüz?');}

function terazi(L,Rr){const O=(a,x0)=>a.map((o,i)=>{const x=x0+(i-(a.length-1)/2)*42;return typeof o==='number'?'<rect x="'+(x-18)+'" y="12" width="36" height="32" rx="6" fill="#FB8C00" stroke="#7A3E00"/><text x="'+x+'" y="35" font-size="21" font-weight="900" text-anchor="middle" fill="#fff">'+o+'</text>':czT(o,x,40,32);}).join('');
 return '<svg viewBox="0 0 380 92" style="width:300px;height:auto"><polygon points="190,52 178,88 202,88" fill="#546E7A"/><rect x="30" y="48" width="320" height="6" rx="3" fill="#546E7A"/><path d="M10 45 Q95 58 180 45Z M200 45 Q285 58 370 45Z" fill="#B0BEC5" stroke="#546E7A"/>'+O(L,95)+O(Rr,285)+'</svg>';}
function scale(R,e){const F=R.shuffle(SCALEOBJ),A=F[0],B=F[1],Cc=F[2];let l,s,ans,why;const t=R.int(2);
 if(e===0){const a=2+R.int(4),b=1+R.int(4);if(t){l=[[[A],[a]],[[B],[A,b]],[[Cc],[A,B]]];s=[Cc];ans=2*a+b;why=A+' = '+a+', '+B+' = '+a+' + '+b+' = '+(a+b)+', '+Cc+' = '+a+' + '+(a+b)+' = '+ans+'.';}else{l=[[[A,A],[2*a]],[[B],[A,b]]];s=[A,B,B];ans=3*a+2*b;why='2 '+A+' = '+2*a+', demek ki '+A+' = '+a+'. '+B+' = '+(a+b)+'. Hepsi: '+a+' + '+(a+b)+' + '+(a+b)+' = '+ans+'.';}}
 else if(e===1){const a=2+R.int(5),b=1+R.int(6),c=1+R.int(6);l=[[[A,A,A],[3*a]],[[A,B],[a+b]],[[B,Cc],[b+c]]];s=t?[Cc]:[A,Cc];ans=t?c:a+c;why='3 '+A+' = '+3*a+' ise '+A+' = '+a+'. Sonra '+B+' = '+b+', '+Cc+' = '+c+'. '+(t?'':a+' + '+c+' = ')+(t?'':ans+'.');}
 else if(e===2){const b=2+R.int(7),a=b+1+R.int(6);l=[[[A,B],[a+b]],[[A],[B,a-b]]];s=t?[A,A]:[B,B,B];ans=t?2*a:3*b;why=A+' yerine '+B+' + '+(a-b)+' koy: 2 '+B+' + '+(a-b)+' = '+(a+b)+'. Yani '+B+' = '+b+', '+A+' = '+a+'. Cevap '+ans+'.';}
 else{const a=2+R.int(9),b=2+R.int(9),c=2+R.int(9);l=[[[A,B],[a+b]],[[B,Cc],[b+c]],[[A,Cc],[a+c]]];s=t?[A]:[A,B,Cc];ans=t?a:a+b+c;why='Üç teraziyi topla: her birinden ikişer tane var, toplam '+2*(a+b+c)+'. Yarısı '+(a+b+c)+' = '+A+' + '+B+' + '+Cc+'.'+(t?' Bundan '+B+' + '+Cc+' = '+(b+c)+' çıkar: '+a+'.':'');}
 const ds=R.shuffle([-3,-2,-1,1,2,3].map(d=>ans+d).filter(n=>n>0)).slice(0,3);
 return pr(W_(choiceQ(R,'scale','<div class="kbox" style="display:flex;flex-direction:column;align-items:center;gap:4px">'+l.map(x=>terazi(x[0],x[1])).join('')+'<div style="border-top:2px dashed #ccc;width:100%"></div>'+terazi(s,['❓'])+'</div>',say(ans),ds.map(d=>say(d))),why),'Bütün teraziler dengede. Turuncu kutudaki sayı ağırlık. ❓ yerine kaç gelmeli?');}

function count(R,e){const N=[16,20,20,25][e],cw=e>2||e<1?(e?5:4):5,Dd=['r','d','l','u'],cl=['#1E88E5','#E53935','#43A047'].slice(0,e?3:2);const mk=()=>({d:R.pick(Dd),t:R.pick(['t','b']),c:R.pick(cl)});const h=mk();
 const fark=e>1&&R.int(2);const uy=x=>fark?x.d===h.d&&x.t===h.t&&x.c!==h.c:x.d===h.d&&x.t===h.t&&x.c===h.c;const k=3+R.int(4);const L=[];
 while(L.length<k){const x=Object.assign({},h);if(fark)x.c=R.pick(cl.filter(v=>v!==h.c));L.push(x);}
 while(L.length<N){const x=R.int(4)?Object.assign({},h):mk();if(x.d===h.d&&x.t===h.t&&x.c===h.c){const f=R.pick(fark?['d','t']:['d','t','c']);if(f==='d')x.d=R.pick(Dd.filter(v=>v!==h.d));else if(f==='t')x.t=h.t==='t'?'b':'t';else x.c=R.pick(cl.filter(v=>v!==h.c));}if(!uy(x))L.push(x);}
 const g=R.shuffle(L),n=g.filter(uy).length,kc=x=>arrowSVG(x.d,x.t,x.c).replace('width:52px;height:52px','width:46px;height:46px');
 const st='<div style="font-weight:800;font-size:18px">Örnek: <span style="display:inline-block;vertical-align:middle;border:2px solid #333;border-radius:8px;background:#fff">'+arrowSVG(h.d,h.t,h.c)+'</span></div><div style="display:grid;grid-template-columns:repeat('+cw+',50px);gap:2px;background:#fff;padding:6px;border-radius:10px;border:2px solid #333">'+g.map(x=>'<div style="border:1px solid #ddd;display:flex;align-items:center;justify-content:center">'+kc(x)+'</div>').join('')+'</div>';
 const ds=R.shuffle([-2,-1,1,2].map(d=>n+d)).slice(0,3);
 return pr(W_(choiceQ(R,'count',st,say(n),ds.map(d=>say(d))),'Satır satır tara. Önce yönü tutanları bul, sonra sarı noktanın yerine bak, en son renge. Toplam '+n+' tane.'),fark?'Yönü ve sarı noktası örnekle aynı, ama rengi FARKLI kaç tane var?':'Örneğin tıpatıp aynısından tabloda kaç tane var?');}

function overlay(R,e){const G=[3,3,4,4][e],kn=[3,4,3,4][e],per=[2,2,3,3][e];const em=ovPick(R);const T=G*G;return cok(R,()=>{const ps=R.shuffle([...Array(T).keys()]);let p=0;const K=[];for(let c=0;c<kn;c++){const m={};for(let j=0;j<per;j++){m[ps[p]]=em[p];p++;}K.push(m);}if(em.length<p)return null;
 const all=Object.assign({},...K),ks=Object.keys(all).map(Number),bos=ps.slice(p);const ky=m=>Object.keys(m).sort().map(k=>k+m[k]).join();const sn=new Set([ky(all)]),ds=[];
 for(let t=0;t<80&&ds.length<3;t++){const m=Object.assign({},all);if(t%2&&bos.length){const a=R.pick(ks);m[R.pick(bos)]=m[a];delete m[a];}else{const [a,b]=R.shuffle(ks);[m[a],m[b]]=[m[b],m[a]];}if(!sn.has(ky(m))){sn.add(ky(m));ds.push(m);}}if(ds.length<3)return null;
 const b=m=>{const s=96/G;let h='<svg viewBox="0 0 100 100"><rect x="2" y="2" width="96" height="96" rx="5" fill="#fff" stroke="#333" stroke-width="2"/>';for(let i=1;i<G;i++)h+='<path d="M'+(2+i*s)+' 2V98M2 '+(2+i*s)+'H98" stroke="#e2e2e2"/>';Object.keys(m).forEach(i=>{h+=czT(m[i],2+(i%G+.5)*s,2+(Math.floor(i/G)+.5)*s+s*.24,s*.66);});return h+'</svg>';};
 const st='<div class="row" style="justify-content:center;gap:6px">'+K.map((m,i)=>'<div style="text-align:center"><b>'+(i+1)+'</b><div class="box pbig2" style="width:116px;height:116px;padding:2px">'+b(m)+'</div></div>').join('')+'</div>';
 return pr(W_(choiceQ(R,'overlay',st,b(all),ds.map(b)),'Her şekil kendi karesinde kalır. Kart kart git: 1. karttaki şekilleri şıklarda ara, yeri tutmayanı ele, sonra 2. karta geç.'),'Şeffaf kartlar üst üste konunca hangi resim oluşur?');});}

function ic(o,c1,i,c2){return '<svg viewBox="0 0 100 100">'+shapeSVG0(o,50,50,42,COLORS[c1],1,0)+'<circle cx="50" cy="54" r="21" fill="#fff"/>'+shapeSVG0(i,50,54,14,COLORS[c2],1,0)+'</svg>';}
function group(R,e){const lay=(g)=>'<div style="border:3px dashed #8D6E63;border-radius:18px;padding:10px;background:#FFF8E1"><div style="font-weight:800;margin-bottom:6px">📦 Kutu</div><div class="row" style="justify-content:center">'+g.map(h=>'<div class="box" style="width:76px;height:76px">'+h+'</div>').join('')+'</div></div>';let g,a,d,why;const C=R.shuffle(ALLC);
 if(e<2){const S=R.shuffle(SHAPES),n=2+R.int(2),f=R.int(2),v=(s,c,o)=>svgItem(it(Object.assign({s:S[s],c:C[c],n,f},o)));g=[v(0,0),v(1,1),v(2,2)];a=v(3,3);d=[v(0,1,{f:1-f}),v(1,2,{n:n+1}),v(2,0,{n:n===2?4:2,f:1-f})];
  if(e===1){const cc={c:C[0]};g=[v(0,0,cc),v(1,0,cc),v(2,0,cc)];a=v(3,0,cc);d=[v(3,0,{f:1-f,c:C[0]}),v(4,0,{n:n+1,c:C[0]}),v(5,1)];}
  why='Kutudakilerde '+n+' tane şekil var ve '+(f?'içleri dolu':'içleri boş')+(e?', renkleri de aynı ('+COLN[C[0]]+')':'')+'. Doğru şık hepsine uyar; öbürlerinde bir tanesi tutmuyor.';}
 else{const S=R.shuffle(['circle','square','triangle','star','hexagon','heart']),r=R.int(2);if(r){g=[0,1,2].map(i=>ic(S[i],C[i],S[i],C[(i+1)%5]));a=ic(S[3],C[3],S[3],C[4]);d=[ic(S[3],C[3],S[3],C[3]),ic(S[3],C[3],S[4],C[4]),ic(S[4],C[0],S[0],C[0])];why='Kural: içteki şekil dıştakiyle aynı şekil, ama rengi farklı.';}
  else{g=[0,1,2].map(i=>ic(S[i],C[i],S[(i+1)%6],C[i]));a=ic(S[3],C[3],S[4],C[3]);d=[ic(S[3],C[3],S[3],C[3]),ic(S[3],C[3],S[4],C[4]),ic(S[4],C[0],S[4],C[1])];why='Kural: içteki ile dıştaki aynı renkte, ama şekilleri farklı.';}why+=' Yalnız dıştaki şekle ya da yalnız renge bakan yanılır.';}
 return pr(W_(choiceQ(R,'group',lay(g),a,d),why),'Kutudakiler bir kurala göre seçilmiş. Hangisi de bu kutuya girer?');}

function perm(a){return a.length<2?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[x].concat(p)));}
const P4=perm([0,1,2,3]),P5=perm([0,1,2,3,4]);
function order(R,e){const n=e?5:4,PP=e?P5:P4;return cok(R,()=>{const cr=R.shuffle(ORD).slice(0,n),yr=R.shuffle([...Array(n).keys()]);/* yr[i]=i. arabanın sırası */const ad=i=>cr[i][0].toLocaleLowerCase('tr')+' araba',Ad=i=>cr[i][0]+' araba';
 const tip=[['once','once','degil'],['once','once','hemen','degil'],['once','hemen','ara','degil','orta'],['ara','hemen','degil','orta','degil']][e];
 const yap=()=>{const t=R.pick(tip);let [a,b,c]=R.shuffle([...Array(n).keys()]);
  if(t==='once'){if(yr[a]>yr[b])[a,b]=[b,a];return {m:Ad(a)+', '+ad(b)+'dan önce bitirdi.',f:p=>p[a]<p[b]};}
  if(t==='hemen'){const x=yr.findIndex(v=>v===yr[a]+1);if(x<0)return null;return {m:Ad(x)+', '+ad(a)+'nın hemen arkasından geldi.',f:p=>p[x]===p[a]+1};}
  if(t==='ara'){const k=Math.abs(yr[a]-yr[b])-1;if(k<1)return null;return {m:Ad(a)+' ile '+ad(b)+'nın arasında tam '+k+' araba var.',f:p=>Math.abs(p[a]-p[b])===k+1};}
  if(t==='orta'){[a,b,c]=[a,b,c].sort((x,y)=>yr[x]-yr[y]);return {m:Ad(b)+', '+ad(a)+'dan sonra ama '+ad(c)+'dan önce bitirdi.',f:p=>p[a]<p[b]&&p[b]<p[c]};}
  const s=R.pick([...Array(n).keys()].filter(v=>v!==yr[a]));return {m:Ad(a)+' '+(s===0?'birinci':s===n-1?'sonuncu':(s+1)+'.')+' olmadı.',f:p=>p[a]!==s};};
 const sr=R.pick(e>1?[1,2,3]:e?[1,2,4]:[1,2]);let L=[],P=PP;const tek=Q=>new Set(Q.map(p=>p.indexOf(sr))).size===1;
 for(let t=0;t<40&&!tek(P);t++){const y=yap();if(!y)continue;const Q=P.filter(y.f);if(Q.length<P.length&&!L.some(z=>z.m===y.m)){P=Q;L.push(y);}}
 if(!tek(P))return null;for(let i=L.length-1;i>=0;i--){const M=L.filter((_,j)=>j!==i);if(tek(PP.filter(p=>M.every(z=>z.f(p)))))L=M;}
 if(L.length<[3,4,4,4][e]||L.length>5)return null;const d=yr.indexOf(sr);
 const o=R.shuffle(cr.map((c,i)=>({h:carSVG(c[2],c[0]),ok:i===d})));const q={type:'order',kind:'choice',stem:'<div class="kbox" style="font-size:19px;font-weight:700;line-height:1.6;text-align:left">'+R.shuffle(L).map(x=>'🏁 '+x.m).join('<br>')+'</div>',opts:o.map(x=>x.h),ans:o.findIndex(x=>x.ok)};
 return pr(W_(q,'Olabilecek bir sıra: '+[...P[0].keys()].sort((a,b)=>P[0][a]-P[0][b]).map(i=>cr[i][0]).join(', ')+'. '+n+' boş kutu çiz, kesin bildiğin arabayı koy, kalanları dene. '+(sr+1)+'. sırada her durumda '+cr[d][0].toLocaleLowerCase('tr')+' var.'),'Yarışta '+(sr===n-1?'sonuncu':(sr+1)+'.')+' gelen araba hangisi?');});}

const KEL='DEDEKTİF PORTAKAL BİSİKLET SALINCAK ÇİKOLATA ÖĞRETMEN TELESKOP ASTRONOT KARINCALAR DENİZALTI KÜTÜPHANE GÖKKUŞAĞI BUZDOLABI MİKROSKOP BİLGİSAYAR HELİKOPTER KAPLUMBAĞA TELEVİZYON UĞURBÖCEĞİ FOTOĞRAFÇI HAVALİMANI ARKADAŞLIK CUMHURİYET SORUMLULUK MATEMATİKÇİ MÜHENDİSLİK KÜTÜPHANECİ ANSİKLOPEDİ LABORATUVAR BİLGİSAYARCI YARDIMSEVERLİK KARŞILAŞTIRMA DİKDÖRTGENLER ELEKTRİKÇİLER'.split(' ');
const YK={O:'Ö',Ö:'O',U:'Ü',Ü:'U',I:'İ',İ:'I',S:'Ş',Ş:'S',C:'Ç',Ç:'C',G:'Ğ',Ğ:'G'};
function bag(R,e){const [a,b]=[[8,8],[9,10],[10,11],[11,14]][e],w=R.pick(KEL.filter(k=>k.length>=a&&k.length<=b)),H=w.split(''),an=x=>x.slice().sort().join('');const sn=new Set([an(H)]),ds=[];
 for(let t=0;t<300&&ds.length<3;t++){const x=H.slice(),i=R.int(x.length),h=x[i];const y=YK[h]&&R.int(3)?YK[h]:R.pick(H.filter(z=>z!==h));x[i]=y;if(sn.has(an(x)))continue;sn.add(an(x));ds.push({x,h,y});}
 const T=x=>'<span class="torba" style="grid-template-columns:repeat(5,27px)">'+x.map(h=>'<i style="width:27px">'+h+'</i>').join('')+'</span>';const dh=T(R.shuffle(H)),Y=ds.map(d=>({h:T(R.shuffle(d.x)),d}));
 const q=choiceQ(R,'bag','<div class="kel" style="font-size:'+(w.length>10?24:30)+'px">'+w+'</div>',dh,Y.map(y=>y.h));const ek=q.opts.map((h,i)=>{const y=Y.find(z=>z.h===h);return y?(i+1)+'. torbada '+y.d.h+' eksik':'';}).filter(Boolean).join(', ');
 return pr(W_(q,'Yanlış torbalarda tek harf değişmiş: '+ek+'. Noktalı ve noktasız harflere dikkat, iki kez geçen harfi iki kez ara.'),'Bu kelimenin bütün harfleri hangi torbada?');}

const T={rotation,shadow,whole,piece,sym,mirror,fold,pattern,matrix,analogy,odd,code,memory,keeper,stroop,assoc,top,scale,count,overlay,group,order,bag,penalty:(R,e)=>gPenalty(R,4+e)};
const O={};Object.keys(T).forEach(k=>{O[k]=(R,e)=>{varyBegin(R,k);try{if(k==='sym'||k==='mirror'||k==='shadow')SKIN=null;const q=T[k](R,e);q.lv=4+e;return q;}finally{varyEnd();}};});
return O;})();
