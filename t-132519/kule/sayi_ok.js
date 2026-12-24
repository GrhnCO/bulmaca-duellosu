/* Sayı Sırası (gösterilen rakamları sırayla hatırlama) ve Oklarla Yaz (çizili yolu oklara çevirme). yol_sira.js'ten sonra yüklenir.
   L 0,1,2 = çocuk kolay, orta, zor; 3 = yetişkin. Aynı R aynı soruyu verir. */
(function(g){
const CSS=`.so-s{display:flex;justify-content:center;gap:8px}.so-s b{min-width:44px;padding:4px 6px;font-size:40px;line-height:1.2;background:#fff;border-radius:12px;box-shadow:0 1px 4px rgba(0,0,0,.12);text-align:center}.opt .so-s{gap:0;font-size:32px;font-weight:900;letter-spacing:.14em}.so-o{display:flex;flex-wrap:wrap;justify-content:center;gap:2px}.so-o svg{width:27px;height:27px;display:block}.so-y{display:block;margin:0 auto;width:min(300px,72vw);height:auto}@media(max-width:480px){.so-s{gap:5px}.so-s b{min-width:34px;font-size:32px}.opt .so-s{font-size:27px;letter-spacing:.08em}.so-o svg{width:23px;height:23px}}`;
if(typeof document!=='undefined'){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);}
const buyuk=a=>'<div class="so-s">'+a.map(x=>'<b>'+x+'</b>').join('')+'</div>',kucuk=a=>'<div class="so-s">'+a.join('')+'</div>';
function sayi(R,L){const n=[3,4,5,7][L],a=R.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,n),var_=[a.join()],D=[];
 for(let d=0;D.length<3&&d<500;d++){const b=a.slice(),i=R.int(n-1);if(R.int(3)){const j=L<2?i+1:i+1+R.int(Math.min(2,n-1-i));[b[i],b[j]]=[b[j],b[i]];}else b[R.int(n)]=1+R.int(9);if(new Set(b).size<n||var_.includes(b.join()))continue;var_.push(b.join());D.push(b);}
 const q=W_(choiceQ(R,'sayi',buyuk(a),kucuk(a),D.map(kucuk)),'Sayılar bu sıradaydı:'+buyuk(a)+'İkişer ikişer söylemek işe yarar: '+a.reduce((s,x,i)=>s+(i&&i%2===0?' · ':i?'-':'')+x,'')+'.');
 q.peek=[3500,4000,5000,5500][L];q.wt='Sırayla aklında tut! 👀';q.pr='Sayılara sırayla bak!';q.ask='Hangi sıradaydı?';q.veri={a};return q;}
const DX=[0,1,0,-1],DY=[-1,0,1,0],ok=d=>'<svg viewBox="-18 -18 36 36" aria-hidden="true"><path transform="rotate('+d*90+')" d="M0-15L12-1H4.5V15H-4.5V-1H-12Z" fill="#2F78AE"/></svg>',okl=a=>'<div class="so-o">'+a.map(ok).join('')+'</div>';
/* yol çizimi: robot yeşil karede başlar, bayrakta biter */
function ciz(n,P,no){const c=52,m=v=>(v+.5)*c;let s='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)s+='<rect x="'+x*c+'" y="'+y*c+'" width="'+c+'" height="'+c+'" fill="'+(x===P[0][0]&&y===P[0][1]?'#CBE8B5':P.some(p=>p[0]===x&&p[1]===y)?'#FFF1C9':'#fff')+'" stroke="#CDBFAE" stroke-width="1.5"/>';
 s+='<polyline points="'+P.map(p=>m(p[0])+','+m(p[1])).join(' ')+'" fill="none" stroke="#E0660F" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>';const e=P[P.length-1],t=(p,h)=>'<text x="'+m(p[0])+'" y="'+(m(p[1])+12)+'" font-size="34" text-anchor="middle">'+h+'</text>';
 if(no)P.slice(1,-1).forEach((p,i)=>s+='<circle cx="'+m(p[0])+'" cy="'+m(p[1])+'" r="13" fill="#fff" stroke="#E0660F" stroke-width="2"/><text x="'+m(p[0])+'" y="'+(m(p[1])+6)+'" font-size="17" font-weight="800" text-anchor="middle">'+(i+1)+'</text>');
 return '<svg class="so-y" viewBox="-2 -2 '+(n*c+4)+' '+(n*c+4)+'" role="img" aria-label="Çizili yol">'+s+t(P[0],'🤖')+t(e,'🏁')+'</svg>';}
const git=(b,A)=>A.reduce((P,d)=>{const p=P[P.length-1];return P.concat([[p[0]+DX[d],p[1]+DY[d]]]);},[b]);
function okyaz(R,L){const [n,k,dn]=[[3,3,1],[4,5,2],[5,6,3],[6,10,6]][L];
 for(let d=0;d<50000;d++){const A=[],b=[R.int(n),R.int(n)];for(let i=0;i<k;i++)A.push(R.int(4));const P=git(b,A);if(P.some(p=>p[0]<0||p[1]<0||p[0]>=n||p[1]>=n)||new Set(P.map(String)).size!==P.length)continue;if(A.filter((x,i)=>i&&x!==A[i-1]).length<dn)continue;
  const V=[A.join('')],D=[];for(let t=0;D.length<3&&t<400;t++){const B=A.slice(),i=R.int(k);if(R.int(2)&&i<k-1)[B[i],B[i+1]]=[B[i+1],B[i]];else B[i]=(B[i]+(R.int(3)?2:1))%4;if(V.includes(B.join('')))continue;V.push(B.join(''));D.push(B);}if(D.length<3)continue;
  const q=W_(choiceQ(R,'okyaz',ciz(n,P),okl(A),D.map(okl)),'Robotla birlikte yürü, her adımda bir ok yaz:'+ciz(n,P,1)+okl(A));q.pr='Robot bayrağa hangi oklarla gider?';q.veri={A,b,n,D};return q;}
 throw new Error('okyaz');}
Object.assign(g.YTIP,{sayi,okyaz});
Object.assign(g.YTIP_ORNEK,{sayi:'<div class="yt-orn"><p>Önce sayılar görünür:</p>'+buyuk([4,1,7])+'<p>Sonra saklanır. Aynı sırayı bul: <b style="white-space:nowrap">4 1 7</b></p></div>',
 okyaz:'<div class="yt-orn">'+ciz(3,[[0,2],[0,1],[1,1],[2,1]]).replace('class="so-y"','class="so-y" style="width:180px"')+'<p>Bir yukarı, iki sağa:</p>'+okl([0,1,1])+'</div>'});
g.SO_TEST={git};
})(typeof window!=='undefined'?window:globalThis);
