/* Yönetilen final: Baba'nın cihazı adımı başlatır, öbür cihazlar aynı anda açar.
   Durum Baba'nın final kaydındaki yo alanında: a = adım, n = kaçıncı komut, t = ortak başlangıç anı (sunucu saati), p = prova.
   a: -1 kapalı, 0 toplanma, 1 birinci video, 2-4 bölümler, 5 ikinci video ve son kilit, 6 son yarış, 7 bitiş, 8 sonuçtan sonraki video. */
const BOLUM={2:0,3:1,4:2,6:3},VID={1:'sahne1',5:'tepe',8:'devam'},BAS_PAY=7000;
const ADIM=['Toplanma','🎬 1. video','🏁 1. yarış','🏁 2. yarış','🏁 3. yarış','🗝️ Son kilidi aç','🏁 Son yarış','🏆 Bitir'];
let HZR=0,VB={},SON={a:-1,n:0},ELLE=null,SIN=null,GERI=null,GIRDI=0,CIKTI=0,AGYOK=0;
/* geçerli komut: Baba kendi kaydından, öbürleri odadan; sunucu yoksa cihazın kendi elle başlatması */
function odaYo(){if(W==='baba'){const d=yerel('final','baba');return d&&d.yo||null;}const x=HEP.find(y=>y.w==='baba'&&y.m==='final'+SR);return x&&x.yo||null;}
function yo(){const y=odaYo();return ELLE&&(!y||y.a<=ELLE.a)?ELLE:y;}
const yoAcik=()=>{const y=yo();return !!y&&y.a>=0;};
const yonetir=()=>W==='baba'&&yonetici();
/* 3 saniyede bir yalnız Baba'nın kaydına bak */
async function yonBak(){if(yonBak.m)return;yonBak.m=1;const w=W;try{const j=await al('kule'+SR+'_baba');if(W===w&&j){koy('baba',j);AG.tm=simdi();AG.err=0;}}catch(e){AG.err=1;}yonBak.m=0;if(W===w&&w)odaCiz();}
/* video parçaları önceden iner; dosya yoksa null */
async function indir(ad){if(VB[ad]!==undefined)return VB[ad];try{const r=await fetch(ad+'.mp4?v='+(window.KSURUM||''));if(!r.ok||!/video/.test(r.headers.get('content-type')||''))return VB[ad]=null;return VB[ad]=URL.createObjectURL(await r.blob());}catch(e){return null;}}
/* "Hazırım" dokunuşu aynı video öğesini sesli çalmaya açar; Safari sonraki videoları dokunmadan sesli başlatır */
function perde(){if(SIN)return SIN;SIN=document.createElement('div');SIN.className='sinema';SIN.id='perde';SIN.style.display='none';SIN.innerHTML='<video id="pv" playsinline webkit-playsinline preload="auto"></video><div class="yan">Telefonu yan çevirirsen büyük görürsün</div><button class="kpt gec" id="pg">Geç ➡</button><button class="ses" id="ps" style="display:none">🔊 Sesi aç</button>';document.body.appendChild(SIN);return SIN;}
async function hazirOl(){perde();const v=el('pv'),b=el('hzr');v.src='sessiz.mp4';v.play().catch(()=>{});try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{});}catch(e){}
 b.disabled=true;b.textContent='Video hazırlanıyor…';await Promise.race([Promise.all(['sahne1','tepe','devam','fragman'].map(indir)),new Promise(z=>setTimeout(z,25000))]);HZR=1;if(!D)return;D.hzr=1;kayit();salon();esitle(1);}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&HZR)try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{});}catch(e){}});
/* ortak ana kadar geri sayım; geçmiş an için beklemeden başlar */
function geriSay(t,f){geriDur();const o=document.createElement('div');o.className='sayac';o.innerHTML='<b></b>';document.body.appendChild(o);const G2=GERI={o,z:0,f};const don=()=>{if(GERI!==G2)return;const k=t-simdi();if(k<=0){geriDur();return f();}o.firstChild.textContent=k>3000?'Hazır ol!':Math.ceil(k/1000);G2.z=setTimeout(don,Math.min(k,k>3000?k-3000:k%1000||1000));};don();}
function geriDur(){if(!GERI)return;clearTimeout(GERI.z);GERI.o.remove();GERI=null;}
let OYN=null;
/* video: başlangıç anına göre konumlanır, fark büyürse atlar, küçükse hızını biraz değiştirir */
function oynat(url,y,bitti){videoDur();perde();const v=el('pv'),s=el('ps'),g=el('pg'),id=OYN={a:y.a,z:0,at:0},k=()=>{if(OYN!==id)return;videoDur();bitti();};
 const yer=()=>(simdi()-y.t)/1000,uy=()=>{if(OYN!==id||v.paused||y.solo)return;const d=yer()-v.currentTime;window.__fark=d;if(Math.abs(d)>.4&&id.at<6){id.at++;v.currentTime=Math.max(0,yer()+.05);v.playbackRate=1;}else v.playbackRate=Math.abs(d)<.05?1:d>0?1.05:.95;};
 if(v.getAttribute('src')!==url){v.src=url;v.load();}v.muted=false;v.playbackRate=1;v.onended=()=>{if(OYN!==id)return;SIN.classList.add('sonuyor');setTimeout(k,1000);};v.onerror=k;s.style.display='none';SIN.classList.remove('sonuyor');SIN.style.display='';g.style.display=yonetir()||ELLE||y.solo?'':'none';g.onclick=()=>{if(yonetir()&&!y.solo&&!y.p){videoDur();salon();return komut(sonraki(y.a));}k();};
 const bas=()=>{if(OYN!==id)return;try{v.currentTime=y.solo?0:Math.max(0,yer());}catch(e){}v.play().then(()=>{const l=yer();if(OYN===id&&!y.solo&&l>.3)v.currentTime=l+.05;}).catch(()=>{if(OYN!==id)return;v.muted=true;s.style.display='';s.onclick=()=>{s.style.display='none';v.muted=false;v.play().catch(()=>{});uy();};v.play().catch(()=>{});});id.z=setInterval(uy,500);};bas();}
function videoDur(){if(!OYN)return;clearInterval(OYN.z);OYN=null;const v=el('pv');v.onended=v.onerror=null;v.pause();SIN.style.display='none';}
/* komut geldiyse uygula. Soru çözen cihaz bölünmez, bölümü bitince doğru adımdan katılır */
function adim(){const y=yo();if(!D||!W)return;
 if(!y||y.a<0){if(y)GIRDI=CIKTI=0;if(MOD==='final'&&y&&D.faz!=='oyun'){SON={a:-1,n:y.n};geriDur();videoDur();const w=W;modSec('kule');return sec(w,1);}return;}
 if(MOD!=='final'){if(CIKTI||GIRDI===1||!(el('ana')||el('gorev')||el('hz'))||tutuyor||DERSTE)return;GIRDI=1;return finale();}
 if(D.faz==='oyun')return;if(y===ELLE?y.a===SON.a:y.n===SON.n)return;
 const elle=ELLE&&y!==ELLE;if(elle)ELLE=null;SON={a:y.a,n:y===ELLE?SON.n:y.n};geriDur();videoDur();if(y.p)return video('fragman',y);
 if(y.a===0)return bekle();if(y.a>=7&&D.faz!=='bitti')bitis();if(VID[y.a])return video(VID[y.a],y);if(y.a>=7)return D.faz==='bitti'?0:bitis();
 yaz('hasan_'+ODA,1);const k=BOLUM[y.a];if(D.faz==='bitti'||D.kat>k)return bekle();while(D.kat<k)atla();if(k===3)yaz('zirve_'+ODA,1);kayit();salon();geriSay(y.t,katBasla);}
/* geride kalan, atlanan bölümü yıldızsız geçer */
function atla(){const h=P.katlar.slice(0,D.kat+1).reduce((a,k)=>a+k.s.length,0);while(D.res.length<h)D.res.push({y:'-',o:0,t:0});D.kat++;D.faz='kapi';}
const bekle=()=>D.faz==='bitti'?bitis():salon();
async function video(ad,y){const iz='yo_'+ad+'_'+y.n+'_'+ODA+'_'+W,w=W,son=()=>{if(!y.p)yaz('hasan_'+ODA,1);if(!y.p&&y.a===5)yaz('zirve_'+ODA,1);if(W===w&&D)bekle();};if(y.n&&oku(iz,0))return son();bekle();if(VB[ad]===null)delete VB[ad];const u=await Promise.race([indir(ad),new Promise(z=>setTimeout(()=>z(null),Math.max(4000,y.t-simdi()+3000)))]);if(W!==w||SON.a!==y.a||(y.n&&SON.n!==y.n))return;if(!u)return son();
 const g=y.t-simdi()<-10000&&!y.p?Object.assign({solo:1},y):y;geriSay(y.t,()=>{yaz(iz,1);oynat(u,g,son);});}
/* yönetici komutu */
const sonraki=a=>{let b=Math.min(7,a+1);if(b===1&&VB.sahne1===null)b=2;return b;};
function komut(a,p){if(!D||W!=='baba')return;const e=D.yo||{n:0};D.yo={a,n:e.n+1,t:simdi()+(ELLE?300:BAS_PAY)};if(p)D.yo.p=1;if(a>=0)D.ac=Math.max(D.ac||0,1);D.hzr=HZR;kayit();esitle(1);adim();}
/* finali aç: herkes toplanma ekranına gelir */
function finalAc(){const w=W;if(MOD!=='final'){modSec('final');LISTE=HEP.filter(j=>j.m==='final'+SR);const l=oku(anahtar(w),null);D=l&&l.v===SURUM?l:{v:SURUM,tur:1,kat:0,faz:'kapi',res:[]};}CIKTI=0;komut(0);}
function finalKapat(){komut(-1);}
/* toplanma ekranı: çocukta ve telefonda tek cümle, Baba'da düğme */
function salon(){if(!D||MOD!=='final')return;const y=yo()||{a:0};dur();DERSTE=0;if(D.faz!=='bitti')D.faz='kapi';if((D.hzr||0)!==HZR)D.hzr=HZR;kayit();const tepe=y.a>=5&&!!oku('zirve_'+ODA,0),k=tepe?TEPE:null,Y=yonetir(),kac=hasan()&&D.kat===0&&y.a>0,bas=y.a>1&&D.kat>0&&!tepe;
 app.innerHTML='<div class="top"><span class="av">'+OY[W].av()+'</span><span style="flex:1">🌙 Akşam finali</span><button class="x" id="cik" style="width:auto;font-size:18px">🏠 Kule</button></div><div id="salon" data-i="'+salonIz()+'"><div class="kapi salon" style="background:'+(k?k.bg:'#2B2440;color:#FFF3D6')+'">'+(k?'<span class="bekci"><img src="'+k.resim+'" alt=""></span><h2>'+k.ad+'</h2><p>'+k.gir+'</p>':'<div class="em">'+(bas?'🏁':kac?'🐉💨':'🌙')+'</div><h2>'+(bas?D.kat+'. yarış bitti!':kac?'Ejderha topukladı!':'Gizemli Zirve')+'</h2><p>'+(bas?'Su iç, biraz dinlen.':kac?'Bundan sonra adı Topuk Hasan. Kapıyı da açık bırakmış, final başlıyor!':ejd('Ejderhanın bile korktuğu kim?'))+'</p>')+'</div>'+
  (HZR?Y?'':'<div class="acik" style="text-align:center"><b>Hazırsın! 👍</b><br>Baba başlatınca kendiliğinden açılacak.</div>':'<button class="btn big" id="hzr">Hazırım! 💪</button><div class="note" style="text-align:center">Bir kez dokun, sesin açık olsun 🔊</div>')+(Y?panel(y):'')+'<div class="card" style="margin-top:14px"><div id="oda">'+odaHTML()+'</div></div><div id="ely">'+elleHTML()+'</div></div>';
 el('cik').onclick=()=>{CIKTI=1;ana();};if(el('hzr'))el('hzr').onclick=hazirOl;if(Y)panelBagla(y);elleBagla();nabizAc();}
const salonIz=()=>{const y=yo()||{};return [y.a,y.n,HZR,D&&D.kat,yonetir()?Object.keys(OY).map(w=>{const x=durumu(w)||{};return [x.m,x.kat,x.faz,x.hzr,x.tm&&!canli(x)?1:0];}):'',VB.sahne1===null?1:0].join();};
function eksik(y){return Object.keys(OY).filter(w=>w!=='baba').map(w=>{const x=durumu(w);if(!x||x.m!=='final'+SR||!canli(x))return OY[w].n+' burada değil';if(x.faz==='oyun')return OY[w].n+' hâlâ yarışta';return x.hzr?'':OY[w].n+' “Hazırım”a basmadı';}).filter(Boolean);}
function panel(y){const b=sonraki(y.a),e=eksik(y);return '<div class="card yonpan"><div class="lbl">Finali sen yönetiyorsun</div>'+(e.length?'<div class="note">⏳ '+e.join('<br>⏳ ')+'</div>':'<div class="note">✅ Herkes hazır.</div>')+(y.a<7?'<button class="btn big yesil" id="kbas">Herkeste başlat:<br>'+ADIM[b]+'</button>':'<div class="note">Final bitti.</div>')+
 '<details id="kdt"><summary>Atla, yeniden oynat, prova</summary><div class="bol">'+ADIM.map((x,i)=>i&&!(i===1&&VB.sahne1===null)?'<button data-k="'+i+'" class="'+(i===y.a?'on':'')+'">'+(i===y.a?'🔁 ':'')+x+'</button>':'').join('')+'</div>'+(y.a===0?'<button class="btn" id="kpr" style="width:100%;margin-bottom:8px">🧪 Prova: üç cihazda fragmanı oynat</button><button class="btn" id="kkp" style="width:100%">🚪 Finali kapat, günlük kuleye dön</button>':'')+'</details></div>';}
function panelBagla(y){const b=el('kbas');if(b){b.onclick=()=>komut(sonraki(y.a));}app.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{const k=+x.dataset.k;if(k===7&&x.dataset.e!=='1'){x.dataset.e='1';x.textContent='Emin misin? Bir daha dokun';return;}komut(k);});if(el('kpr'))el('kpr').onclick=()=>komut(0,1);if(el('kkp'))el('kkp').onclick=finalKapat;}
/* sunucusuz yedek: Baba 3-2-1 der, herkes kendi ekranında başlatır. Çocukta yalnız bağlantı yokken görünür */
function elleHTML(){const y=yo()||{a:0},b=sonraki(y.a);if(b===y.a||D.faz==='bitti'||(!AG.err&&!ELLE&&OY[W].c))return '';if(!AG.err&&!ELLE)return '<div class="odakod"><a href="#" id="elac">📶 Bağlantı takılırsa elle başlat</a></div>';
 return '<div class="card" style="text-align:center"><b>📶 Bağlantı takıldı</b><div class="note">Baba “üç, iki, bir” desin, hep birlikte basın.</div><button class="btn big" id="elbas">Başlat: '+ADIM[b]+'</button></div>';}
function elleBagla(){if(el('elac'))el('elac').onclick=e=>{e.preventDefault();ELLE=Object.assign({},yo()||{a:0,n:0},{p:0});SON.a=ELLE.a;el('ely').innerHTML=elleHTML();elleBagla();};
 if(el('elbas'))el('elbas').onclick=()=>{const b=sonraki((yo()||{a:0}).a);if(W==='baba'){ELLE=ELLE||{a:0,n:0};return komut(b);}ELLE={a:b,n:0,t:simdi()+300};adim();};}
/* final hiç açılmadan sunucu giderse: büyük şifresiyle bu cihazda aç */
function elleAcHTML(){return AG.err?'<div class="card" style="text-align:center"><b>📶 Bağlantı yok</b><div class="note">Bir büyük şifresini yazıp finali bu cihazda açabilir.</div><input id="esf" class="sfr" type="text" inputmode="numeric" autocomplete="off"><button class="btn" id="eac">Finali aç</button><div class="note" id="ems"></div></div>':'';}
function elleAcBagla(){if(!el('eac'))return;el('eac').onclick=async()=>{const h=await ozet(el('esf').value);if(h!==KIM.anne&&h!==KILIT){el('ems').textContent='Bu şifre uymadı.';return;}ELLE={a:0,n:0,t:0};SON={a:0,n:0};salon();};}
/* her eşitlemede çağrılır: ekran değiştiyse yenile, yeni komut varsa uygula */
/* sonuç ekranı: üçü de bitirince Baba son videoyu herkeste başlatır */
function sonHTML(){if(!D||D.faz!=='bitti'||!yoAcik()||VB.devam===null)return '';const y=yo(),b=(y.a===8?'🔁 Yeniden oynat':'Herkeste başlat:<br>🎬 Bir sürpriz daha');
 if(yonetir()){const e=eksik(y).filter(x=>!/Hazırım/.test(x));return '<div class="card yonpan"><div class="note">'+(e.length?'⏳ '+e.join('<br>⏳ '):'✅ Herkes bitirdi.')+'</div><button class="btn big yesil" id="sbas">'+b+'</button></div>';}
 return AG.err?'<div class="card" style="text-align:center"><b>📶 Bağlantı takıldı</b><div class="note">Baba “üç, iki, bir” desin, hep birlikte basın.</div><button class="btn big" id="sbas">Başlat: 🎬 Bir sürpriz daha</button></div>':'';}
function sonCiz(){const k=el('sonv');if(!k)return;const h=sonHTML();if(k.dataset.h===h)return;k.dataset.h=h;k.innerHTML=h;if(el('sbas'))el('sbas').onclick=()=>{if(yonetir())return komut(8);ELLE={a:8,n:0,t:simdi()+300};SON.a=7;adim();};}
function finalCiz(){adim();sonCiz();if(el('salon')&&D&&MOD==='final'){const k=el('kdt'),a=k&&k.open;if(el('salon').dataset.i!==salonIz()&&!(el('hzr')&&el('hzr').disabled)){salon();if(a&&el('kdt'))el('kdt').open=true;}else if(!el('elbas')!==!(AG.err||ELLE)){el('ely').innerHTML=elleHTML();elleBagla();}}}
