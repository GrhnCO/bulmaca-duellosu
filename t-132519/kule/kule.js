/* Çılgın Kule: kat kat zorlaşan yarış. Aynı oda linkini açan tabletler aynı soruları alır; çocuk ve yetişkin aynı türü farklı zorlukta çözer.
   Kayıtlar yalnız kule_ anahtarlarında; ana oyunun anahtar, garaj, rozet kayıtlarına dokunmaz. Ceza yok. */
const SURUM=1;
/* sorular: [tür, çocuk zorluğu, yetişkin zorluğu]; 0-2 = oyundaki Kolay, Orta, Zor; 4-7 = ekstrem.js basamağı 0-3 */
/* yeni soru çeşitleri yeni_tipler.js'ten gelir; dosyada olmayanın yerine eski çeşit kalır */
const YT=window.YTIP||{},YK=YT.kup?['kup',0,3]:['sym',1,2],YH=YT.harf?['harf',0,3]:['stroop',1,2];
TNAME.kup='Küp Sayma';TNAME.harf='Harf Şifresi';
const PLAN={
demo:{em:'👀',ad:'Tepeye İlk Bakış',ne:'Sabah · 10 soru',alt:'3 kat, 10 soru · Her kat daha zor!',katlar:[
 {em:'🐣',ad:'Civciv Katı',zor:'Isınma',bg:'#FFF3B8',gir:YT.kup||YT.harf?'Civcivler ısınıyor! İlk sorular yepyeni. Önce örneğe bak, sonra rahat rahat çöz.':'Civcivler ısınıyor! Rahat rahat başla, her soruya iyice bak.',son:'Civciv Katı tamam! Ama sıradaki kat daha zor…',s:[YK,YH,['matrix',0,2]]},
 {em:'🐯',ad:'Kaplan Katı',zor:'Daha zor!',bg:'#FFD9A0',gir:'Bu kat daha zor! Kaplan gibi dikkatli bak. Acele yok, önce bütün şıkları gör.',son:'Kaplanı da geçtin! Yukarıda gizemli bir kapı var. O ÇOK zor…',s:[['keeper',1,5],['whole',2,5],['fold',2,5]]},
 {em:'🚪',ad:'Gizemli Kapı',zor:'ÇILGIN ZOR!',bg:'#D9C8F2',gir:'Burası kulenin en çılgın kapısı. Büyükler bile zorlanıyor! Gözlerini dört aç, bir tane bile bilsen süpersin.',son:'Gizemli Kapı\'yı gördün!',s:[['rotation',4,7],['mirror',4,7],['memory',4,7],['penalty',4,7]]}]},
kule:{em:'🏰',ad:'Kule',ne:'Gün boyu · 7 kat',alt:'7 kat, 42 soru · İstediğin katta ara ver, kaldığın yerden devam et',katlar:[
 {em:'🐣',ad:'Civciv Katı',zor:'Isınma',bg:'#FFF3B8',gir:'Civcivler ısınıyor! Rahat rahat başla.',son:'Isındın! Yukarıda kurnaz bir tilki bekliyor…',s:[['matrix',0,2],['shadow',0,2],['keeper',0,2]]},
 {em:'🦊',ad:'Tilki Katı',zor:'Kurnaz sorular',bg:'#FFDDBD',gir:'Tilki kurnazdır, şıkları birbirine benzetir. Seç demeden önce bir daha bak!',son:'Tilkiyi kandıramadın, sen onu yakaladın! Sıradaki kat daha zor…',s:[['odd',1,4],['sym',1,4],['code',1,4],['count',1,4]]},
 {em:'🐯',ad:'Kaplan Katı',zor:'Zor!',bg:'#FFD08F',gir:'Bu kat daha zor! Kaplan gibi sessiz ve dikkatli ol.',son:'Bunu da başardın! Kaplan sana saygıyla selam verdi.',mola:1,s:[['pattern',1,4],['whole',2,4],['stroop',1,4],['memory',2,5],['assoc',1,5]]},
 {em:'🦈',ad:'Köpekbalığı Katı',zor:'Çok zor!',bg:'#BFE3F5',gir:'Derin sulardayız! Burada acele eden kaçırır, iyi bakan bulur.',son:'Köpekbalığını da geçtin! Yukarıdan ayak sesleri geliyor… GÜM GÜM!',s:[['rotation',2,5],['scale',2,5],['fold',2,5],['penalty',2,5],['analogy',2,5],['piece',1,5]]},
 {em:'🦖',ad:'T-Rex Katı',zor:'Süper zor!',bg:'#CBE8B5',gir:'T-Rex uyandı! Gözünü dört aç, parmağını yavaş kullan.',son:'T-Rex bile şaşırdı! Sıradaki kat çoğu büyüğü terletir…',mola:1,s:[['mirror',2,6],['overlay',2,5],['order',2,5],['top',4,6],['group',1,5],['keeper',4,6],['matrix',2,6]]},
 {em:'🤖',ad:'Dev Robot Katı',zor:'EKSTREM!',bg:'#D5DCE6',gir:'Dev Robot her şeyi hatırlar. Bakalım sen neler hatırlayacaksın?',son:'Dev Robot: BİP BİP, bu nasıl bir dikkat! Son bir kat kaldı…',s:[['shadow',4,6],['code',4,6],['sym',4,6],['bag',1,6],['overlay',4,6],['rotation',4,6],['stroop',4,6],['memory',4,6]]},
 {em:'🌋',ad:'Yanardağ Katı',zor:'ÇILGIN ZOR!',bg:'#FFC2AE',gir:'Burası çok sıcak! Kulenin en zor katı. Her soru bir macera, rahat rahat düşün.',son:'Yanardağı aştın! Artık gizemli zirveye hazırsın.',s:[['odd',2,6],['fold',4,7],['penalty',4,7],['whole',4,7],['pattern',4,7],['scale',5,7],['mirror',5,7],['order',4,7],['analogy',2,7]]}]},
/* ilk iki kat, sabahki 10 soruyla aynı tür ve aynı zorluk: akşam karşılaştırması bununla yapılır */
final:{em:'🐉',ad:'Ejderha Zirvesi',ne:'Akşam · büyük final',alt:'Akşam hep birlikte! 3 kat, 16 soru',katlar:[
 {em:'🌿',ad:'Gizemli Bahçe',zor:'Tanıdık sorular',bg:'#D3EFC4',gir:'Bu soru çeşitlerini tanıyorsun. Sakin başla, tepeden biri seni izliyor!',son:'Bahçeyi geçtin! Şimdi o çılgın kapıdayız…',s:[YK,YH,['matrix',0,2],['keeper',1,5],['whole',2,5],['fold',2,5]]},
 {em:'🚪',ad:'Gizemli Kapı',zor:'ÇILGIN ZOR!',bg:'#D9C8F2',gir:'İşte sabah gördüğün kapı! O zamandan beri kat kat güçlendin. Hazır mısın?',son:'Kapı açıldı! Tepede kim var acaba?',mola:1,s:[['rotation',4,7],['mirror',4,7],['memory',4,7],['penalty',4,7]]},
 {em:'🐉',ad:'Ejderha Zirvesi',zor:'EN TEPE!',bg:'#FFD166',gir:'Kulenin en tepesi! Buraya kadar gelen herkes kahraman. Son 6 soru, gözlerini dört aç!',son:'Zirvedesin!',s:[['scale',4,7],['order',4,7],['count',4,7],['overlay',4,7],['pattern',4,7],['analogy',4,7]]}]}};
/* tepenin sürprizi: bu tablet son katın kapısına gelene kadar adı ve resmi gizli. SURPRIZ=0 yapılırsa hep açık görünür */
const SURPRIZ=1,TEPE=PLAN.final.katlar[2],gz=x=>SURPRIZ&&(x===TEPE||x===PLAN.final)&&!oku('zirve_'+ODA,0)?Object.assign({},x,{em:'❓',ad:'Gizemli Zirve'}):x;
let MOD='demo',P=PLAN.demo,TOP=10;
function modSec(m){MOD=PLAN[m]?m:'demo';P=PLAN[MOD];TOP=P.katlar.reduce((a,k)=>a+k.s.length,0);LISTE=[];}
const OY={ali:{n:'Tofita-san',av:avAli,c:1},anne:{n:'Anne',av:avArmut,c:0},baba:{n:'Baba',av:avBaba,c:0}};
const SURE=c=>c?90:60; /* her katta aynı: zorluk süreden gelmez */
const app=document.getElementById('app');let G=null,W=null,D=null,ODA='',LISTE=[],zam=null,nabiz=null;
const oku=(k,d)=>{try{const v=localStorage.getItem('kule_'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},yaz=(k,v)=>{try{localStorage.setItem('kule_'+k,JSON.stringify(v));}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),el=i=>document.getElementById(i);

/* ---------- oda (Firestore, oyundaki turnuva ile aynı yer ve kurallar) ---------- */
const FB={k:'AIzaSyCO6dxz_95YUrrKcX0pR0QqX5Mg_Ta36cg',p:'bulmaca-duellosu'};const AG={tm:0,err:0,yaz:0,bek:0};
function odaNorm(v){const s=String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length===10?s.slice(0,5)+'-'+s.slice(5):'';}
function odaYeni(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=new Uint32Array(10);crypto.getRandomValues(r);return odaNorm([...r].map(x=>A[x%32]).join(''));}
async function jeton(){const j=oku('tok',null);if(j&&Date.now()<j.x-60000)return j.t;const u=(a,b,h)=>fetch(a,{method:'POST',headers:{'Content-Type':h},body:b});let r;
 if(j&&j.r){r=await u('https://securetoken.googleapis.com/v1/token?key='+FB.k,'grant_type=refresh_token&refresh_token='+encodeURIComponent(j.r),'application/x-www-form-urlencoded');if(r.ok){const o=await r.json();yaz('tok',{t:o.id_token,r:o.refresh_token,x:Date.now()+(+o.expires_in||3600)*1000});return o.id_token;}}
 r=await u('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+FB.k,'{"returnSecureToken":true}','application/json');if(!r.ok)throw 0;const o=await r.json();yaz('tok',{t:o.idToken,r:o.refreshToken,x:Date.now()+(+o.expiresIn||3600)*1000});return o.idToken;}
async function istek(yol,o){const t=await jeton();const c=new AbortController(),z=setTimeout(()=>c.abort(),8000);try{return await fetch('https://firestore.googleapis.com/v1/projects/'+FB.p+'/databases/(default)/documents/families/'+ODA+yol,Object.assign({signal:c.signal,headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'}},o||{}));}finally{clearTimeout(z);}}
/* kendi durumunu yaz, sonra herkesi oku. İnternet yoksa oyun sürer. */
async function esitle(){if(AG.yaz){AG.bek=1;return;}AG.yaz=1;const mod=MOD;try{
  if(W&&D){const j={m:MOD,w:W,tur:D.tur,kat:D.kat,faz:D.faz,i:D.res.length,s:D.res.filter(r=>r.o).length,ks:katPuan(D),r:D.res.map(r=>[r.y,r.o?1:0,r.t])};
   const r=await istek('/p/'+MOD+'_'+W,{method:'PATCH',body:JSON.stringify({fields:{j:{stringValue:JSON.stringify(j)},u:{timestampValue:new Date().toISOString()},gar:{integerValue:'0'},garp:{integerValue:'0'},t:{integerValue:'0'}}})});if(!r.ok)throw 0;AG.tm=Date.parse((await r.json()).updateTime)||AG.tm;}
  const r=await istek('/p?pageSize=50');if(!r.ok)throw 0;const L=((await r.json()).documents||[]).map(d=>{let j={};try{j=JSON.parse(d.fields.j.stringValue);}catch(e){}j.tm=Date.parse(d.updateTime)||0;return j;}).filter(j=>j.m===mod&&OY[j.w]&&Array.isArray(j.ks));
  if(mod===MOD)LISTE=L;AG.err=0;AG.tm=Math.max(AG.tm,...L.map(x=>x.tm));}catch(e){AG.err=1;}
 AG.yaz=0;odaCiz();if(AG.bek){AG.bek=0;esitle();}}
function katPuan(d){let i=0;return P.katlar.map(k=>{const r=d.res.slice(i,i+k.s.length);i+=k.s.length;return [r.filter(x=>x.o).length,r.length];});}
const canli=x=>AG.tm-x.tm<180000;
const digerleri=()=>LISTE.filter(x=>x.w!==W);
const hazirMi=(x,k)=>x.tur>D.tur||x.faz==='bitti'||x.kat>k||(x.kat===k&&x.faz!=='kapi');
function nabizAc(){clearInterval(nabiz);esitle();nabiz=setInterval(esitle,4000);}
function dur(){clearInterval(nabiz);nabiz=null;clearInterval(zam);zam=null;if(G&&G.b)clearTimeout(G.b);const c=el('cd10');if(c)c.remove();window.scrollTo(0,0);}

function odaHTML(){const L=[];Object.keys(OY).forEach(w=>{const x=w===W&&D?{w,tur:D.tur,kat:D.kat,faz:D.faz,i:D.res.length,s:D.res.filter(r=>r.o).length,ben:1}:LISTE.find(y=>y.w===w);if(!x)return;
  const k=gz(P.katlar[Math.min(x.kat,P.katlar.length-1)]);const eski=!x.ben&&D&&x.tur<D.tur;const t=eski?'Önceki tırmanış ⭐ '+x.s:x.faz==='bitti'?'Tamamladı! ⭐ '+x.s+'/'+TOP:!x.ben&&!canli(x)?k.em+' Ara verdi · ⭐ '+x.s:x.faz==='hazir'?k.em+' Hazır 👍 · ⭐ '+x.s:x.faz==='kapi'?k.em+' Kapıda · ⭐ '+x.s:k.em+' Tırmanıyor · '+x.i+'. soru';
  L.push('<div class="ody"><span class="av" style="margin:0">'+OY[w].av()+'</span>'+OY[w].n+'<span class="d">'+t+'</span></div>');});
 return (L.join('')||'<div class="note">Henüz kimse başlamadı. İlk sen ol! 🌟</div>')+(AG.err?'<div class="note">📶 Öbür tabletler şu an görünmüyor. Oyun yine de çalışır.</div>':'');}
function odaCiz(){const o=el('oda');if(o)o.innerHTML=odaHTML();if(D&&D.faz==='hazir'&&el('bekle')){const b=digerleri().filter(x=>canli(x)&&!hazirMi(x,D.kat));if(!b.length&&!AG.err)return katBasla();el('bekle').textContent=AG.err?'İnternet yok gibi. Beklemeden başlayabilirsin.':b.map(x=>OY[x.w].n).join(' ve ')+' hazır olunca birlikte başlıyoruz…';}}
function kuleHTML(){const n=P.katlar.length;return '<div class="kule">'+P.katlar.map((k,i)=>({k:gz(k),i})).reverse().map(({k,i})=>{const p=D?katPuan(D)[i]:[0,0];return '<div class="'+(D&&D.kat===i&&D.faz!=='bitti'?'ben':'')+'" style="background:'+k.bg+';width:'+(62+34*(n-1-i)/(n-1||1))+'%">'+'<span style="font-size:28px">'+k.em+'</span>'+k.ad+'<span class="sag">'+(p[1]===k.s.length?'⭐ '+p[0]+'/'+p[1]:k.s.length+' soru')+'</span></div>';}).join('')+'</div>';}

function giris(){dur();document.body.classList.remove('kid');D=null;W=null;const l=location.origin+location.pathname+'?oda='+ODA;
 app.innerHTML='<h1>🏰 Çılgın Kule</h1><div class="bol">'+Object.keys(PLAN).map(m=>'<button data-b="'+m+'" class="'+(m===MOD?'on':'')+'"><span>'+gz(PLAN[m]).em+'</span><b>'+gz(PLAN[m]).ad+'</b>'+PLAN[m].ne+'</button>').join('')+'</div><p class="sub">'+P.alt+'</p>'+kuleHTML()+'<div class="card"><div class="lbl">Bu tablette kim oynuyor?</div><div class="who">'+Object.keys(OY).map(w=>'<button class="pl" data-w="'+w+'">'+OY[w].av()+OY[w].n+'</button>').join('')+'</div><div class="note">Herkes kendi tabletinde aynı linki açar. Soru türleri aynı, zorluk oyuncuya göre.</div></div><div class="card"><div class="lbl">Kulede kimler var?</div><div id="oda">'+odaHTML()+'</div></div><div class="odakod">Oda: '+ODA+' · <a href="#" id="pay">Linki paylaş</a></div>';
 app.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{modSec(b.dataset.b);giris();});app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>sec(b.dataset.w));
 el('pay').onclick=async e=>{e.preventDefault();try{if(navigator.share)await navigator.share({title:'Çılgın Kule',url:l});else{await navigator.clipboard.writeText(l);el('pay').textContent='Link kopyalandı ✔';}}catch(x){if(!navigator.share)el('pay').textContent=l;}};nabizAc();}
const anahtar=w=>MOD+'_'+ODA+'_'+w;
function sec(w){dur();W=w;document.body.classList.toggle('kid',!!OY[w].c);const m=oku(anahtar(w),null);const bt=LISTE.filter(x=>x.w!==w&&canli(x)).map(x=>x.tur);
 if(m&&m.v===SURUM){D=m;if(D.faz==='bitti')return bitis();if(!D.res.length&&bt.length)D.tur=Math.max(D.tur,...bt);if(D.faz==='oyun')return katBasla();D.faz='kapi';return kapi();}
 yeni(Math.max(1,...bt));}
function yeni(t){D={v:SURUM,tur:t,kat:0,faz:'kapi',res:[]};kayit();kapi();}
function kayit(){yaz(anahtar(W),D);}
function kapi(){dur();const k=P.katlar[D.kat];if(k===TEPE)yaz('zirve_'+ODA,1);kayit();
 app.innerHTML='<div class="top"><span class="av">'+OY[W].av()+'</span><span style="flex:1">Kat '+(D.kat+1)+' / '+P.katlar.length+'</span><button class="x" id="cik" style="width:auto;font-size:16px">Oyuncu değiştir</button></div><div class="kapi" style="background:'+k.bg+'"><div class="em">'+k.em+'</div><h2>'+k.ad+'</h2><div class="zor">'+k.zor+' · '+k.s.length+' soru</div><p>'+k.gir+'</p></div><button class="btn big" id="hz">Hazırım! 💪</button><div class="card" style="margin-top:14px"><div id="oda">'+odaHTML()+'</div></div>'+kuleHTML();
 el('cik').onclick=giris;el('hz').onclick=()=>{D.faz='hazir';kayit();const b=el('hz');b.outerHTML='<div class="card" style="text-align:center;font-size:20px;font-weight:800"><div id="bekle">Öbür tabletlere bakıyorum…</div><button class="btn" id="bsz" style="margin-top:10px">Beklemeden başla</button></div>';el('bsz').onclick=katBasla;esitle();};nabizAc();}
/* aynı oda + aynı tırmanış + aynı soru = aynı soru; çocuk ve yetişkin ayrı tohum */
function soru(n){let i=n,k=0;while(i>=P.katlar[k].s.length){i-=P.katlar[k].s.length;k++;}const [t,c,y]=P.katlar[k].s[i],L=OY[W].c?c:y;const R=makeRng(['kule1',MOD,ODA,D.tur,n,L].join('|'));const q=YT[t]?YT[t](R,L):L>3?EKS[t](R,L-4):genAlt(t,'',R,L);q.lv=L;return q;}
function katBasla(){dur();D.faz='oyun';kayit();const bas=P.katlar.slice(0,D.kat).reduce((a,k)=>a+k.s.length,0);G={bas,i:D.res.length,qs:[]};if(G.i>=bas+P.katlar[D.kat].s.length)return katSon();for(let i=G.i;i<bas+P.katlar[D.kat].s.length;i++){G.qs[i]=soru(i);if(G.qs[i].pk)pkYukle(G.qs[i].pk);}esitle();sor();}
/* yeni soru çeşidi: ilk kez gelince süresiz bir örnek gösterilir */
function ornek(q){const k='ornek_'+W+'_'+q.type;if(!YT[q.type]||oku(k,0))return false;dur();
 app.innerHTML='<div class="top"><span style="font-size:26px">✨</span><span style="flex:1">Yeni soru çeşidi!</span><span class="chip">'+TNAME[q.type]+'</span></div><div class="acik"><b>Önce örneğe bak 👀</b><br>'+window.YTIP_ORNEK[q.type]+'</div><button class="btn big" id="an">Anladım, başla! 💪</button>';
 el('an').onclick=()=>{yaz(k,1);sor();};return true;}
function sor(){const q=G.qs[G.i],k=P.katlar[D.kat];if(ornek(q))return;dur();G.kilit=0;G.t0=0;const no=G.i-G.bas+1;
 const but=(h,i)=>'<button class="opt" data-o="'+i+'">'+h+'</button>';const ks=q.kind==='choice'?'<div class="stem">'+q.stem+'</div><div class="cnt" id="bk">'+(q.peek?q.wt||'Aklında tut! 👀':'Önce soruya iyi bak 👀')+'</div><div class="opts" id="opts" style="visibility:hidden">'+q.opts.map(but).join('')+'</div>':q.kind==='odd'?'<div class="odd">'+q.items.map(but).join('')+'</div>':'<div class="cnt" id="bk">Bak, aklında tut! 👀</div><div class="mem" style="--g:'+q.g+'">'+Array.from({length:q.g*q.g},(_,i)=>'<button class="mcell" data-m="'+i+'"></button>').join('')+'</div><div style="text-align:center;margin-top:16px"><button class="btn green" id="tm" style="display:none" disabled>Tamam ✔</button></div>';
 app.innerHTML='<div class="top"><span style="font-size:26px">'+k.em+'</span><span style="flex:1">'+k.ad+' · '+no+'/'+k.s.length+'</span><span class="chip">'+TNAME[q.type]+'</span></div><div class="bar"><div id="tb" style="width:100%"></div></div><div class="prompt"><span id="pt">'+(q.pr||PROMPT[q.type])+'</span></div>'+ks+'<div id="son"></div>';
 if(q.type==='order')el('opts').classList.add('uc');sigdir();
 if(q.pk)pkOyna(q);app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>cevap(+b.dataset.o));
 if(q.kind==='odd')return sure();
 if(q.kind==='choice'){G.b=setTimeout(()=>{if(G.qs[G.i]!==q)return;if(q.peek){app.querySelector('.stem').innerHTML='<div class="box" style="width:min(300px,100%);height:100px;font-size:28px;font-weight:800">🙈 Şimdi hatırla!</div>';if(q.ask)el('pt').textContent=q.ask;}el('opts').style.visibility='visible';el('bk').remove();sure();},q.peek||2500);return;}
 const H=app.querySelectorAll('.mcell');q.cells.forEach(i=>H[i].classList.add('show'));G.b=setTimeout(()=>{if(G.qs[G.i]!==q)return;H.forEach(c=>c.classList.remove('show'));el('bk').remove();el('pt').textContent='Mavi kareler neredeydi? '+q.cells.length+' kareye dokun, sonra Tamam.';const S=new Set(),tm=el('tm');tm.style.display='inline-block';
  H.forEach((c,i)=>c.onclick=()=>{if(G.kilit)return;if(S.has(i)){S.delete(i);c.classList.remove('sel');}else if(S.size<q.cells.length){S.add(i);c.classList.add('sel');}tm.disabled=S.size!==q.cells.length;});tm.onclick=()=>cevap(S);sure();},q.show);}
/* şıklar ekranın altında kalıyorsa soruyu ve şıkları birlikte küçült; yazılı soruda sınır daha yüksek */
function sigdir(){const H=innerHeight-6,yazili=G.qs[G.i].type==='order',L=app.querySelectorAll('.stem,.opts,.odd,.mem'),B=app.querySelectorAll('.opt,.mcell'),bk=el('bk');if(bk)bk.style.display='none';
 for(let z=1;z>=(yazili?.8:.6)-.001;z-=.04){L.forEach(e=>e.style.zoom=z);if(Math.max(...[...B].map(b=>b.getBoundingClientRect().bottom))+scrollY<=H)break;}if(bk)bk.style.display='';}
function sure(){G.t0=Date.now();const lim=SURE(OY[W].c)*(/^(bag|harf)$/.test(G.qs[G.i].type)?1.5:1)*1000;zam=setInterval(()=>{const k=lim-(Date.now()-G.t0),t=el('tb');if(t)t.style.width=Math.max(0,k/lim*100)+'%';if(k<=10000&&k>0){let c=el('cd10');if(!c){c=document.createElement('div');c.id='cd10';document.body.appendChild(c);}c.textContent='⏰ '+Math.ceil(k/1000);}if(k<=0)cevap(null);},250);}
const DOGRU=['Bildin! ⭐','Harika bakış! ⭐','İşte bu! ⭐','Süper dikkat! ⭐'],OLSUN=['Çok yaklaştın! Bak nasılmış:','Bu zor bir soruydu. Bak nasılmış:','Olsun! Şimdi nasıl olduğunu gör:'];
function cevap(v){if(G.kilit)return;G.kilit=1;clearInterval(zam);const c=el('cd10');if(c)c.remove();const q=G.qs[G.i],t=G.t0?Math.round((Date.now()-G.t0)/100)/10:0;let o;
 if(q.kind==='memory'){o=v!==null&&q.cells.every(i=>v.has(i));app.querySelectorAll('.mcell').forEach((c,i)=>{c.classList.remove('sel');if(q.cells.includes(i))c.classList.add(v&&v.has(i)?'right':'miss');});el('tm').style.display='none';}
 else{o=v===q.ans;const B=app.querySelectorAll('[data-o]');if(B[q.ans])B[q.ans].classList.add('right');if(v!==null&&!o)B[v].classList.add('picked');}
 D.res.push({y:q.type,o:o?1:0,t});kayit();esitle();const A=o?DOGRU:OLSUN;const son=G.i+1>=G.bas+P.katlar[D.kat].s.length;
 el('son').innerHTML='<div class="acik" style="border:3px solid '+(o?'#2E9E57':'#F2C14E')+'"><b>'+(v===null?'Süre doldu, olsun! Bak nasılmış:':A[G.i%A.length])+'</b><br>'+q.why+'</div><button class="btn big" id="dv">'+(son?'Katı bitir ':'Sıradaki soru ')+'➡</button>';
 el('dv').onclick=()=>{G.i++;if(son)katSon();else sor();};el('dv').scrollIntoView({block:'nearest',behavior:'smooth'});}
function katSon(){dur();const k=P.katlar[D.kat],p=katPuan(D)[D.kat];if(D.kat+1>=P.katlar.length){D.faz='bitti';kayit();return bitis();}
 D.kat++;D.faz='kapi';kayit();const y=gz(P.katlar[D.kat]);
 app.innerHTML='<div class="kapi" style="background:'+k.bg+'"><div class="em">'+k.em+' ✅</div><h2>Bunu da başardın!</h2><div class="zor">⭐ '+p[0]+' yıldız</div><p>'+k.son+'</p></div>'+(k.mola?'<div class="acik" style="text-align:center">🥤 <b>Kahraman molası</b><br>Bir bardak su iç, ayağa kalk, 10 kez zıpla. Kule seni bekler, yıldızların duruyor.</div>':'')+kuleHTML()+'<button class="btn big" id="yk">Yukarı çık: '+y.em+' '+y.ad+' ⬆</button><div class="card" style="margin-top:14px"><div id="oda">'+odaHTML()+'</div></div>';el('yk').onclick=kapi;nabizAc();}
/* bitiş: rekor ve ilk sonuç yalnız bu tablette (kule_ anahtarları). Akşam, sabahki aynı 10 soru türüyle karşılaştırılır; yalnız artış söylenir. */
function bitis(){dur();const p=katPuan(D),s=D.res.filter(r=>r.o).length,z=p[p.length-1][0],rk='rekor_'+MOD+'_'+W,eski=oku(rk,null);
 if(!D.say){D.say=1;D.rek=eski===null?'':s>eski?'🏅 Yeni rekor! Geçen sefer '+eski+', bu sefer '+s+'.':'🏅 Rekorun: '+eski+' yıldız.';if(eski===null||s>eski)yaz(rk,s);if(MOD==='demo'&&oku('ilk_'+ODA+'_'+W,null)===null)yaz('ilk_'+ODA+'_'+W,s);kayit();}
 let m='',bas='',ek='';const sonra={demo:'kule',kule:'final'}[MOD];
 if(MOD==='demo'){bas='👀 Tepeye ilk bakış tamam!';m=(z?'Gizemli Kapı\'da '+z+' soru bildin!':'Gizemli Kapı\'yı gördün!')+' O kapı herkes için çılgın zor. Şimdi kat kat çıkıp güçleneceğiz, akşam bu kapıya geri geleceğiz. 💪';ek='<div class="reklam"><div style="font-size:64px;line-height:1.1">🏰❓</div><h2>Kulenin tamamı seni bekliyor!</h2><p>7 kat: Civciv, Tilki, Kaplan, Köpekbalığı, T-Rex, Dev Robot, Yanardağ.<br>En tepede ne mi var? Sürpriz! Akşam hep birlikte!</p></div>';}
 else if(MOD==='kule'){bas='🏰 7 katın hepsini çıktın!';m='Yanardağı bile aştın. Artık en tepeye hazırsın!';ek='<div class="reklam"><div style="font-size:64px;line-height:1.1">❓</div><h2>Akşam: Gizemli Zirve!</h2><p>Üçünüz birlikte, en tepede.</p></div>';}
 else{bas='🐉 ZİRVEDESİN! 🏆';const i=oku('ilk_'+ODA+'_'+W,null),a=D.res.slice(0,10).filter(r=>r.o).length;m='Kulenin en tepesine çıktın. Yorulduk ama başardık!'+(i!==null&&a>i?'<br>📈 Aynı çeşit 10 soruda sabah '+i+', akşam '+a+' yıldız. Güçlenmişsin!':'');}
 app.innerHTML='<h1>'+bas+'</h1><div class="res">⭐ '+s+'</div>'+kuleHTML()+'<div class="card" style="text-align:center;font-size:21px;font-weight:700;line-height:1.45">'+m+(D.rek?'<br>'+D.rek:'')+'</div>'+ek+(sonra?'<button class="btn big" id="sn">'+gz(PLAN[sonra]).em+' '+gz(PLAN[sonra]).ad+' ➡</button>':'')+'<div class="card" style="margin-top:14px"><div class="lbl">Kulede kimler var?</div><div id="oda">'+odaHTML()+'</div></div><button class="btn'+(sonra?'':' big')+'" id="yn" style="width:100%">Yeni sorularla bir daha tırman 🔄</button><button class="btn" id="cik" style="width:100%;margin-top:10px">Oyuncu değiştir</button>';
 el('yn').onclick=()=>yeni(Math.max(D.tur+1,...digerleri().filter(canli).map(x=>x.tur)));el('cik').onclick=giris;if(sonra)el('sn').onclick=()=>{const w=W;dur();D=null;W=null;modSec(sonra);sec(w);};nabizAc();}
/* oda sırası: linkteki oda, bu tablette son kullanılan, aile kodundan türetilen (aynı ailenin tabletleri ana sayfadan girince de buluşur; kodun kendisi görünmez), yoksa yeni */
async function odaAile(){try{let f=localStorage.getItem('bdc_fam')||'';try{f=JSON.parse(f)||'';}catch(e){}f=odaNorm(f);if(!f)return '';const h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('kule|'+f)));return odaNorm([...h.slice(0,10)].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join(''));}catch(e){return '';}}
async function basla(){const bol=new URLSearchParams(location.search).get('b');ODA=odaNorm(new URLSearchParams(location.search).get('oda'))||oku('oda',null)||await odaAile()||odaYeni();yaz('oda',ODA);try{history.replaceState(null,'',location.pathname+'?oda='+ODA);}catch(e){}const bitti=m=>Object.keys(OY).some(w=>(oku(m+'_'+ODA+'_'+w,null)||{}).faz==='bitti');modSec(bol||(bitti('kule')?'final':bitti('demo')?'kule':'demo'));giris();}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&nabiz)esitle();});basla();
window.__kule={PLAN,G:()=>G,D:()=>D,L:()=>LISTE,AG,soru};
