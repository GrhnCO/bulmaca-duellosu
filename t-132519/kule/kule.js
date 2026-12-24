/* Çılgın Kule: tek kule, kat kat zorlaşan yarış; akşam aynı sayfada 50 soruluk final. Aynı oda linkini açan tabletler aynı soruları alır; çocuk ve yetişkin aynı türü farklı zorlukta çözer.
   Kayıtlar yalnız kule_ anahtarlarında; ana oyunun anahtar, garaj, rozet kayıtlarına dokunmaz. Ceza yok. */
const SURUM=3,SR='3',EV='FERCB-YVX5D'; /* SR: kayıt adı eki (eski bölümlerin kayıtları yerinde durur); EV: linkte oda yoksa açılan oda */
/* sorular: [tür, çocuk zorluğu, yetişkin zorluğu]; 0-2 = oyundaki Kolay, Orta, Zor; 4-7 = ekstrem.js basamağı 0-3 */
/* yeni soru çeşitleri yeni_tipler.js'ten gelir; dosyada olmayanın yerine eski çeşit kalır */
const YT=window.YTIP||{};
TNAME.kup='Küp Sayma';TNAME.harf='Harf Şifresi';TNAME.sira='Kuyruk';TNAME.yol='Ok Yolu';TNAME.sayi='Sayı Sırası';TNAME.okyaz='Oklarla Yaz';
/* 1: Ejderha korkudan kaçar, 7. katın soruları atlanır, herkes finali bekler */
const KACTI=1;
/* tepedeki bekçi: adı, emojisi ve (varsa) resmi yalnız buradan değişir */
const BEKCI={em:'🐥',ad:'Deli Civciv',resim:'resim/zirve.webp'};
const SORU=t=>t.split(',').map(x=>{const a=x.split(' ');return [a[0],+a[1],+a[2]];});
/* 40 ve 50 soruluk son iki kat: bütün türler karışık, kolaydan zora; zorların arasına rahat türler girer */
const UZUN='shadow pattern sym memory top code whole rotation piece yol scale mirror memory sira shadow pattern top assoc keeper matrix rotation memory kup code fold whole yol analogy mirror count overlay sym harf sayi top sira piece okyaz odd pattern keeper rotation code sayi mirror shadow sira memory okyaz stroop'.split(' ');
function uzun(b){return UZUN.slice(b*23).concat(UZUN.slice(0,b*23)).slice(0,b?50:40).map((t,i)=>{const z=i<10?b:i<30?1:i%3===0?1:2;return [t,t==='harf'?Math.min(z,1):z,YT[t]?3:b?(i<20?6:7):(i<20?5:6)];});}
/* akşam finali, 50 soru: aynı karışım, başka sırayla; dört yarış boyunca kolaydan zora, zorların arasında rahat sorular */
const FINAL='code whole pattern yol analogy mirror odd memory sym harf sayi top shadow piece okyaz odd pattern keeper rotation code group mirror shadow sira memory okyaz stroop assoc count sym memory matrix code whole keeper piece yol scale top memory sira shadow pattern rotation kup keeper matrix code fold memory'.split(' ').map((t,i)=>{const z=i<8?0:i<30||i===49?1:i%3===0?1:2;return [t,t==='harf'?Math.min(z,1):z,YT[t]?3:i<10?4:i<20?5:i<35?6:7];}),bolum=b=>FINAL.slice([0,15,30,40][b],[15,30,40,50][b]);
const PLAN={
kule:{em:'🏰',ad:'Kule',ne:'Gün boyu',katlar:[
 {em:'🦊',ad:'Tilki Katı',resim:'resim/1_tilki.webp',zor:'Isınma',bg:'#FFDDBD',gir:'Tilki kurnazdır ama sen de uyanıksın! Rahat rahat başla.',son:'Tilkiyi kandıramadın, sen onu yakaladın! Yukarıdan bir hırıltı geliyor…',s:SORU('matrix 0 2,shadow 0 2,pattern 0 2,top 0 2,keeper 0 2')},
 {em:'🐯',ad:'Kaplan Katı',resim:'resim/2_kaplan.webp',zor:'Dikkat ister',bg:'#FFD08F',gir:'Kaplan gibi sessiz ve dikkatli ol. Seçmeden önce bir daha bak!',son:'Kaplan sana saygıyla selam verdi. Sıradaki katta ayakların ıslanacak…',s:SORU('odd 1 4,yol 0 3,sym 1 4,rotation 0 4,stroop 0 4,sira 0 3,count 1 4,mirror 0 4,group 1 4,memory 0 4')},
 {em:'🦈',ad:'Köpekbalığı Katı',resim:'resim/3_kopekbaligi.webp',zor:'Zor!',bg:'#BFE3F5',gir:'Derin sulardayız! Burada acele eden kaçırır, iyi bakan bulur.',son:'Köpekbalığını da geçtin! Yukarıdan ayak sesleri geliyor… GÜM GÜM!',s:SORU('pattern 1 4,whole 1 4,yol 1 3,kup 0 3,assoc 1 5,top 1 4,sira 0 3,code 1 4,rotation 1 4,shadow 1 4,piece 1 4,mirror 1 4,keeper 1 5,harf 0 3,memory 1 5')},
 {em:'🦖',ad:'T-Rex Katı',resim:'resim/4_trex.webp',zor:'Çok zor!',bg:'#CBE8B5',gir:'T-Rex uyandı! Gözünü dört aç, parmağını yavaş kullan.',son:'T-Rex bile şaşırdı! Yukarıdan BİP BİP sesleri geliyor…',s:SORU('rotation 1 5,scale 1 5,sira 1 3,odd 2 5,sayi 1 3,yol 1 3,analogy 1 5,fold 1 5,mirror 1 5,overlay 1 5,top 1 5,stroop 1 5,matrix 1 5,kup 1 3,okyaz 1 3,group 1 5,rotation 1 5,count 2 5,sym 1 5,shadow 1 5')},
 {em:'🤖',ad:'Dev Robot Katı',resim:'resim/5_robot.webp',zor:'Süper zor!',bg:'#D5DCE6',gir:'Dev Robot her şeyi hatırlar. Bakalım sen neler hatırlayacaksın?',son:'Dev Robot: BİP BİP, bu nasıl bir dikkat! Yukarısı çok sıcak…',s:SORU('pattern 1 5,top 1 5,yol 1 3,group 2 5,keeper 2 5,rotation 1 5,overlay 2 5,code 2 5,kup 1 3,mirror 1 5,scale 2 6,shadow 2 6,sira 1 3,fold 2 5,odd 2 6,whole 2 6,memory 2 5,matrix 2 6,harf 1 3,top 2 6,assoc 2 6,okyaz 1 3,yol 1 3,piece 2 6,rotation 2 6,analogy 2 6,sym 2 6,sira 1 3,mirror 2 6,sayi 2 3')},
 {em:'🌋',ad:'Yanardağ Katı',resim:'resim/6_yanardag.webp',zor:'EKSTREM!',bg:'#FFC2AE',gir:'Burası çok sıcak! Her soru bir macera, rahat rahat düşün.',son:'Yanardağı aştın! Yukarıdan kanat sesleri geliyor. Son bir kat kaldı…',sade:1,s:uzun(0)},
 {em:'🐉',ad:'Ejderha Katı',resim:'resim/7_ejderha.webp',zor:'ÇILGIN ZOR!',bg:'#D9C8F2',gir:'Ejderha uyandı! Kulenin en zor katı. Büyükler bile zorlanıyor, gözlerini dört aç.',son:'Ejderhayı da aştın! Ama en tepede biri daha var. Kim acaba?',sade:1,s:uzun(1)}]},
/* 50 soru: 15, 15, 10, 10; çocukta süre yok */
final:{em:BEKCI.em,ad:BEKCI.ad+' Zirvesi',ne:'Akşam finali',katlar:[
 {em:'🌿',ad:'Gizemli Bahçe',zor:'1. bölüm',bg:'#D3EFC4',gir:'Büyük final başlıyor! Tepeden biri sizi izliyor…',son:'Bahçeyi geçtiniz! Sis çöküyor…',mola:1,sade:1,s:bolum(0)},
 {em:'🌫️',ad:'Sisli Merdiven',zor:'2. bölüm',bg:'#D5DCE6',gir:'Merdiven sisin içinde. Yukarıdan bir ses geliyor!',son:'Yolun yarısı tamam! Kapı göründü…',mola:1,sade:1,s:bolum(1)},
 {em:'🚪',ad:'Gizemli Kapı',zor:'3. bölüm',bg:'#D9C8F2',gir:'Bu kapının arkasında ne var? Az kaldı!',son:'Kapı açıldı! Tepede kim var acaba?',mola:1,sade:1,s:bolum(2)},
 {em:BEKCI.em,ad:BEKCI.ad+' Zirvesi',resim:BEKCI.resim,zor:'EN TEPE!',bg:'#FFD166',gir:'Sürpriz! Topuk Hasan\'ın bile patronu minicik bir civcivmiş! Çok şeker ama biraz deli. Cik cik! Son 10 soru!',son:'Deli Civciv sana bayıldı!',sade:1,s:bolum(3)}]}};
/* zirvedeki patron için ipuçları, kat sırasıyla: hepsi doğru ama kim olduğunu söylemez */
const IPUCU={kule: ['Merdivende tuhaf ayak izleri var. Her birinde üç parmak!', 'Kaplan dedi ki: “Yukarıdan bir çatırtı geliyor. Çıt… çıt… ÇATIR!”', 'Suyun üstünden kocaman bir gölge geçti. Köpekbalığı hemen dibe daldı!', 'T-Rex fısıldadı: “O benim akrabam. Ailemizin en delisi!”', 'Dev Robot ölçtü: “Korku yüzde sıfır. Delilik yüzde yüz. BİP!”', 'Merdivene parlak, sarı bir şey düştü. Kıvılcım mı, yoksa…?', 'Ejderha dedi ki: “Ben patron değilim. Ben onun kapıcısıyım.” Ejderhanın bile korktuğu kim?'], final: ['Çalılar kıpırdadı. İki parlak göz sana baktı, sonra kayboldu.', 'Kapının arkasında biri ayağını yere vuruyor: tıp, tıp, tıp… Seni bekliyor!', 'Kapının altından küçücük bir gölge geçti. Küçücük mü?!']};
const ipucu=i=>IPUCU[MOD][i]?'<div class="ipucu"><b>🔍 Zirvenin sırrı · '+(i+1)+'. ipucu</b>'+IPUCU[MOD][i]+'</div>':'';
/* Kat arası görevler, biten kata göre sırayla. Metinler yalnız buradan değişir. */
const GOREV=[
 {em:'🔴',ad:'Tilkinin görevi',ne:'Tilki kırmızıyı çok sever. Evde 5 kırmızı şey bul, hepsini göster!'},
 {em:'🧸',ad:'Kaplanın görevi',ne:'4 oyuncağı kuyruğa diz. Büyükler ipucu versin: “Ayı, arabadan önce!”'},
 {em:'🥤',ad:'Köpekbalığının görevi',ne:'Köpekbalığı susadı! Bir bardak su iç, bir şeyler atıştır. Isırırken köpekbalığı gibi ısır.'},
 {em:'🦖',ad:'T-Rex\'in görevi',ne:'T-Rex\'in kolları kısacık. Kollarını küçült, dev adımlarla bütün evi dolaş!'},
 {em:'🤖',ad:'Dev Robot\'un görevi',ne:'Biriniz komut versin, öbürü robot olsun: iki adım ileri, sağa dön, dur! Sonra yer değiştirin. Acıktıysanız robotlar yemek molası da verir.'},
 {em:'🧱',ad:'Yanardağın görevi',ne:'Legodan L yap. Masada çevir, sonra aynaya tut. Aynı mı oldu?'},
 {em:'🖍️',ad:'Ejderhanın görevi',ne:'Tepedeki patron sence nasıl biri? Hayal et ve çiz. Resmini sakla, akşam gerçeğiyle karşılaştıracağız!'}];
/* dışarı molası: kat bittikten sonra kendiliğinden önerilen kapılar (0'dan sayılır). Büyükler başka kapıda da açabilir */
const DISARI={2:{em:'🍂',ad:'Kısa dışarı turu',ne:'Üç farklı yaprak bul. Yolda bir plakada 7 rakamını yakala!',sir:'Sıradaki sır kartı mühürlü. Mührü dışarıdan gelen bir yaprak açar…'},
 5:{em:'🌳',ad:'Büyük gezi',ne:'Uzun bir gezi zamanı! Gördüğün en büyük ağacı bul ve kucakla. Yolda küçük bir hazine seç: bir taş, bir kozalak, ne istersen.',sir:'Yukarıdaki bekçi hazineleri çok sever. Getirdiğini görünce sana bir şey gösterecek…'}};
/* sır kartları: simge ve patronun gölge resminden açılan parçalar (3x3, ortadaki hep ? kalır) */
const SIR=[['👣',[8]],['🔊',[0]],['🌊',[6]],['🦖',[2]],['📏',[3]],['✨',[5]],['🐉',[1,7]]];
/* tepenin sürprizi: bu tablet son katın kapısına gelene kadar adı ve resmi gizli. SURPRIZ=0 yapılırsa hep açık görünür */
const SURPRIZ=1,TEPE=PLAN.final.katlar[3],hasan=()=>!!oku('hasan_'+ODA,0),ejd=t=>hasan()?t.replace(/Ejderhanın/g,'Topuk Hasan\'ın').replace(/Ejderhayı/g,'Topuk Hasan\'ı').replace(/Ejderha/g,'Topuk Hasan'):t,gz=x=>x===PLAN.kule.katlar[6]&&hasan()?Object.assign({},x,{ad:'Topuk Hasan Katı'}):SURPRIZ&&(x===TEPE||x===PLAN.final)&&!oku('zirve_'+ODA,0)?Object.assign({},x,{em:'❓',ad:'Gizemli Zirve'}):x;
const soruSay=p=>p.katlar.reduce((a,k)=>a+k.s.length,0);
let MOD='kule',P=PLAN.kule,TOP=soruSay(P);
function modSec(m){MOD=PLAN[m]?m:'kule';P=PLAN[MOD];TOP=soruSay(P);LISTE=[];}
const OY={ali:{n:'Tofita-san',av:avAli,c:1},anne:{n:'Anne',av:avArmut,c:0},baba:{n:'Baba',av:avBaba,c:0}};
const SURE=c=>c?90:60; /* her katta aynı: zorluk süreden gelmez */
const app=document.getElementById('app');let G=null,W=null,D=null,ODA='',LISTE=[],HEP=[],zam=null,nabiz=null;
const oku=(k,d)=>{try{const v=localStorage.getItem('kule_'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},yaz=(k,v)=>{try{localStorage.setItem('kule_'+k,JSON.stringify(v));}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),el=i=>document.getElementById(i);

/* ---------- oda (Firestore, oyundaki turnuva ile aynı yer ve kurallar) ---------- */
const FB={k:'AIzaSyCO6dxz_95YUrrKcX0pR0QqX5Mg_Ta36cg',p:'bulmaca-duellosu'};const AG={tm:0,err:0,yaz:0,bek:0};
function odaNorm(v){const s=String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length===10?s.slice(0,5)+'-'+s.slice(5):'';}
async function jeton(){const j=oku('tok',null);if(j&&Date.now()<j.x-60000)return j.t;const u=(a,b,h)=>fetch(a,{method:'POST',headers:{'Content-Type':h},body:b});let r;
 if(j&&j.r){r=await u('https://securetoken.googleapis.com/v1/token?key='+FB.k,'grant_type=refresh_token&refresh_token='+encodeURIComponent(j.r),'application/x-www-form-urlencoded');if(r.ok){const o=await r.json();yaz('tok',{t:o.id_token,r:o.refresh_token,x:Date.now()+(+o.expires_in||3600)*1000});return o.id_token;}}
 r=await u('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+FB.k,'{"returnSecureToken":true}','application/json');if(!r.ok)throw 0;const o=await r.json();yaz('tok',{t:o.idToken,r:o.refreshToken,x:Date.now()+(+o.expiresIn||3600)*1000});return o.idToken;}
async function istek(yol,o){const t=await jeton();const c=new AbortController(),z=setTimeout(()=>c.abort(),8000);try{return await fetch('https://firestore.googleapis.com/v1/projects/'+FB.p+'/databases/(default)/documents/families/'+ODA+yol,Object.assign({signal:c.signal,headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'}},o||{}));}finally{clearTimeout(z);}}
/* Eşitleme: oyuncu başına tek kayıt (kule3_<kim>, finali f alanında). Sunucunun günlük okuma ve yazma hakkı sınırlı olduğu için liste hiç okunmaz;
   önce tek tek okunur, okuma hakkı dolmuşsa kaydın yalnız saat alanı yazılır, cevapta kaydın tamamı döner. kisa=1: yalnız kendi durumunu yaz. İnternet yoksa oyun sürer. */
function saat(u,a){const b=Date.now(),s=Date.parse(u);if(!s)return;const S=AG.or=(AG.or||[]).concat([[b-a,s-(a+b)/2]]).slice(-20);AG.fark=S.reduce((x,y)=>y[0]<x[0]?y:x)[1];}
const simdi=()=>Date.now()+(AG.fark||0),ALAN=j=>JSON.stringify({fields:{j:{stringValue:JSON.stringify(j)},u:{timestampValue:new Date().toISOString()},gar:{integerValue:'0'},garp:{integerValue:'0'},t:{integerValue:'0'}}});
async function al(id){const oku_=async r=>{const d=await r.json();let j=null;try{j=JSON.parse(d.fields.j.stringValue);}catch(e){}if(j)j.tm=j.z||Date.parse(d.updateTime)||0;return [j,d];};
 if(Date.now()>(AG.yok||0)){const r=await istek('/p/'+id);if(r.status===404)return null;if(r.ok)return (await oku_(r))[0];if(r.status!==429)throw 0;AG.yok=Date.now()+1200000;}
 const a0=Date.now(),r=await istek('/p/'+id+'?updateMask.fieldPaths=u&currentDocument.exists=true',{method:'PATCH',body:JSON.stringify({fields:{u:{timestampValue:new Date().toISOString()}}})});
 if(/^(400|403|404|409|412)$/.test(r.status))return null;if(!r.ok)throw 0;const [j,d]=await oku_(r);saat(d.updateTime,a0);return j;}
const cevir=x=>({v:SURUM,tur:x.tur,kat:x.kat,faz:x.faz==='hazir'?'kapi':x.faz,ac:x.ac||0,yo:x.yo,sc:x.sc||{},kart:x.kr||0,ders:x.dr||1,res:(x.r||[]).map(r=>({y:r[0],o:r[1],t:r[2]}))});
const ozetle=(d,m,w)=>({m:m+SR,w,kr:d.kart||0,dr:d.ders||1,tur:d.tur,kat:d.kat,faz:d.faz,ac:d.ac||0,yo:d.yo,hzr:d.hzr,sc:d.sc||{},i:d.res.length,s:d.res.filter(r=>r.o).length,ks:katPuan(d,PLAN[m]),r:d.res.map(r=>[r.y,r.o?1:0,r.t])});
const yerel=(m,w)=>{if(m===MOD&&w===W&&D)return D;const x=oku(m+SR+'_'+ODA+'_'+w,null);return x&&x.v===SURUM?x:null;};
/* oda kaydını listeye koy: kule ve (varsa) final ayrı satır */
function koy(w,j){const e=HEP.find(x=>x.w===w&&x.m==='final'+SR&&x.yo);if(e&&j&&(!j.f||!j.f.yo||j.f.yo.n<e.yo.n)&&w!==W)return;HEP=HEP.filter(x=>x.w!==w);if(j&&Array.isArray(j.ks)){HEP.push(j);if(j.f)HEP.push(Object.assign(j.f,{tm:j.tm}));}LISTE=HEP.filter(x=>x.m===MOD+SR);}
async function esitle(kisa){if(AG.yaz){AG.bek=Math.max(AG.bek,kisa?1:2);return;}AG.yaz=1;const w=W;let don=0;try{
  if(!kisa)for(const x of Object.keys(OY)){const j=await al('kule'+SR+'_'+x);if(W!==w)break;if(x!==w){koy(x,j);continue;}
   /* aynı oyuncu başka cihazda ilerlediyse onu al, eskiyle üstüne yazma */
   if(j)for(const [m,y] of [['kule',j],['final',j.f]]){if(!y||!y.r||(!y.r.length&&!y.yo))continue;const o=cevir(y),l=yerel(m,w);if(l&&o.yo&&(!l.yo||l.yo.n<o.yo.n)){l.yo=o.yo;if(l!==D)yaz(m+SR+'_'+ODA+'_'+w,l);}if(l&&!onde(o,l)){if(m==='kule')l.ac=Math.max(l.ac||0,o.ac);continue;}if(m===MOD&&D){D=o;don=1;}yaz(m+SR+'_'+ODA+'_'+w,o);}}
  if(w&&W===w&&D){const k=yerel('kule',w),f=yerel('final',w);if(k){const j=ozetle(k,'kule',w);if(f)j.f=ozetle(f,'final',w);const iz=w+JSON.stringify(j);
    if(iz!==AG.iz||Date.now()-(AG.son||0)>90000){await jeton();j.z=simdi();const a0=Date.now(),r=await istek('/p/kule'+SR+'_'+w,{method:'PATCH',body:ALAN(j)});if(!r.ok)throw 0;saat((await r.json()).updateTime,a0);AG.iz=iz;AG.son=Date.now();}
    j.tm=simdi();koy(w,j);}}
  AG.err=0;AG.tm=simdi();}catch(e){AG.err=1;}
 AG.yaz=0;if(don){AG.bek=0;return ana();}odaCiz();if(AG.bek){const b=AG.bek;AG.bek=0;esitle(b===1);}}
/* a kaydı b'den ileride mi: tırmanış, soru, bekçi dersi, sır kartı */
function onde(a,b){const f=x=>[x.tur,x.res.length,x.ders||1,x.kart||0],A=f(a),B=f(b);for(let i=0;i<4;i++)if(A[i]!==B[i])return A[i]>B[i];return false;}
function katPuan(d,p){let i=0;return (p||P).katlar.map(k=>{const r=d.res.slice(i,i+k.s.length);i+=k.s.length;return [r.filter(x=>x.o).length,r.filter(x=>x.y!=='-').length];});}
const canli=x=>AG.tm-x.tm<180000;
const digerleri=()=>LISTE.filter(x=>x.w!==W);
const hazirMi=(x,k)=>x.tur>D.tur||x.faz==='bitti'||x.kat>k||(x.kat===k&&!/^(kapi|gorev)$/.test(x.faz));
/* bekleme ekranında 10 sn'de bir, aynı ekran 3 dakikadan uzun açıksa 40 sn'de bir; ekran kapalıyken hiç */
function nabizAc(){clearInterval(nabiz);esitle();surumBak();let n=0;if(MOD==='final'&&yoAcik())return nabiz=setInterval(()=>{if(document.hidden)return;n++;if(W==='baba'?n%2===0:n%10===0)esitle();else if(W!=='baba')yonBak();},3000);nabiz=setInterval(()=>{if(document.hidden)return;n++;if(n<18||n%4===0)esitle();if(n%2===0)surumBak();},10000);}
/* yeni sürüm çıktıysa yalnız kapıda, girişte ve bitişte kendiliğinden alınır; oyuncu ve kaldığı yer korunur */
async function surumBak(){try{const r=await fetch('surum.txt?x='+Date.now(),{cache:'no-store'});if(!r.ok)return;const y=(await r.text()).trim();if(!y||y===window.KSURUM||sessionStorage.getItem('kule_yeni')===y||tutuyor||FR||HZR||DERSTE||(el('tpw')&&el('tpw').value)||(D&&!/^(kapi|gorev|bitti)$/.test(D.faz)&&!el('ana')))return;
 sessionStorage.setItem('kule_yeni',y);if(W)sessionStorage.setItem('kule_don',JSON.stringify([MOD,W,el('ana')?1:0]));location.replace(location.pathname+'?oda='+ODA+'&s='+encodeURIComponent(y));}catch(e){}}
/* kat arası kapı: ac = açılan en üst kapı, sc = kapı başına seçilen görev; ikisi de odadan paylaşılır */
let tutuyor=0;const ayni=()=>LISTE.filter(x=>x.tur===D.tur),acik=()=>Math.max(D.ac||0,...ayni().map(x=>x.ac||0));
const gorevli=()=>(MOD==='kule'&&D.kat>0&&(D.kart||0)<D.kat)||(MOD==='final'&&D.kat===0&&!D.res.length&&D.tur===1&&!finalAcik());
function secim(g){let e=null;[D].concat(ayni()).forEach(x=>{const y=(x.sc||{})[g];if(y&&(!e||y[1]>e[1]))e=y;});return e?e[0]:'';}
/* hangi bekçiler tanındı: sıradakiler kapı açılana kadar gölgede */
function tanidik(){if(MOD==='final')return 99;let n=0;Object.keys(OY).forEach(w=>{const m=w===W&&D?D:oku(anahtar(w),null);if(m&&m.v===SURUM)n=Math.max(n,m.faz==='gorev'||(m===D&&D.ust)?m.kat-1:m.kat);});return n;}
function dur(){clearTimeout(dolan);clearInterval(nabiz);nabiz=null;clearInterval(zam);zam=null;if(G&&G.b)clearTimeout(G.b);const c=el('cd10');if(c)c.remove();window.scrollTo(0,0);}

/* oyuncunun son hâli: final başladıysa final, yoksa kule */
function durumu(w){if(w===W&&D)return {w,m:MOD+SR,tur:D.tur,kat:D.kat,faz:D.faz,i:D.res.length,s:D.res.filter(r=>r.o).length,n:D.res.filter(r=>r.y!=='-').length,hzr:D.hzr,ben:1};const A=HEP.filter(x=>x.w===w);return A.find(x=>x.m==='final'+SR)||A.find(x=>x.m==='kule'+SR)||A.filter(x=>(x.r||[]).length>3).map(x=>({w,m:'kule'+SR,tm:x.tm,tur:1,kat:1,faz:'gorev',i:5,n:5,s:x.r.slice(0,5).filter(r=>r[1]).length+(x.r.length<5?1:0)}))[0]||null;}
const finalAcik=()=>yo()?yo().a>=0:HEP.some(x=>x.m==='final'+SR&&x.ac>=1)||(MOD==='final'&&D&&D.ac>=1);
const takim=()=>Object.keys(OY).reduce((a,w)=>{const x=durumu(w);return a+(x?x.s:0);},0);
/* puan orana göre: az soru çözen geride görünmez. Her ekranda 5 yıldız, yüzde yok */
function oran(x){const n=x.n||(x.ks||[]).reduce((a,k)=>a+k[1],0);if(!n)return '';const o=Math.min(1,x.s/n),y=Math.max(1,Math.ceil(o*5-.001));return ' <span class="bes">'+'★'.repeat(y)+'<i>'+'★'.repeat(5-y)+'</i></span>';}
function odaHTML(){return Object.keys(OY).map(w=>{const x=durumu(w);let t='Henüz gelmedi';if(x){const f=x.m[0]==='f',yer=f?'Final '+(x.kat+1)+'. bölüm':(x.kat+1)+'. kat',on=x.ben||canli(x);t=(x.faz==='bitti'?(f?'🏆 Zirvede!':'🏰 Kuleyi bitirdi'):x.faz==='gorev'?(f?'🌙 Final kapısında':'🎯 '+x.kat+'. kat bitti'):x.faz==='oyun'?'🧗 '+yer:f&&yoAcik()?(x.hzr?'👍 Hazır':'🌙 Bekliyor'):x.faz==='hazir'?'👍 '+yer+' hazır':'🚪 '+yer)+oran(x)+(on?'':' 💤');}
  return '<div class="ody'+(w===W?' sen':'')+'"><span class="av" style="margin:0">'+OY[w].av()+'</span>'+'<b class="ad">'+OY[w].n+'</b><span class="d">'+t+'</span></div>';}).join('')+'<div class="takim">Üçünüzün yıldızı: ⭐ '+takim()+'</div>'+(AG.err?'<div class="note">📶 İnternet zayıf, öbür cihazlar görünmüyor. Oyun yine de çalışır.</div>':'');}
function odaCiz(){const o=el('oda');if(o)o.innerHTML=odaHTML();finalCiz();if(el('salon')||GERI||OYN)return;cocukBagla();if(el('ana')&&el('ana').dataset.i!==anaIz())return ana();if(D&&D.faz==='gorev'&&el('gorev')&&!app.querySelector('.skart.don')&&el('gorev').dataset.i!==gorevIz())return gorev();if(D&&D.faz==='hazir'&&el('bekle')){const b=digerleri().filter(x=>canli(x)&&x.kat===D.kat&&!hazirMi(x,D.kat));if(!b.length&&!AG.err)return katBasla();el('bekle').textContent=AG.err?'İnternet yok gibi. Beklemeden başlayabilirsin.':b.map(x=>OY[x.w].n).join(' ve ')+' hazır olunca birlikte başlıyoruz…';}}
function kuleHTML(){const n=P.katlar.length,tn=tanidik();return '<div class="kule">'+P.katlar.map((k,i)=>({k:gz(k),i})).reverse().map(({k,i})=>{const p=D?katPuan(D)[i]:[0,0],gec=D&&(i<D.kat||D.faz==='bitti');return '<div class="'+(D&&D.kat===i&&D.faz!=='bitti'?'ben':'')+'" style="background:'+k.bg+';width:'+(62+34*(n-1-i)/(n-1||1))+'%">'+(i>tn?'<span class="golge" style="font-size:28px">'+k.em+'</span>Kim bu?':'<span style="font-size:28px">'+k.em+'</span>'+k.ad)+'<span class="sag">'+Object.keys(OY).map(w=>{const x=durumu(w);return x&&x.m===MOD+SR&&x.faz!=='bitti'&&x.kat===i?OY[w].av():'';}).join('')+(gec?(p[1]?'⭐ '+p[0]+'/'+p[1]:'🎈 geçildi'):k.s.length+' soru')+'</span></div>';}).join('')+'</div>';}

/* cihazın oyuncusu bir kez seçilir, sonra hatırlanır */
function giris(){const b=oku('ben_'+ODA,'');if(OY[b])return sec(b,1);karsila();}
/* kişisel giriş: şifre kişiyi seçer, cihaz o kişide kalır. Yönetici şifresi kendi cihazında bir kez, başka cihazda her seferinde sorulur */
const KIM={ali:'b7ae1eb6bb8c1db6849b3185c7ea146073f8cde649f67579a7b6e3ace6d1c3e7',anne:'8eac3a4980e76f61d80f6353000a943ec6e75f0f952e34c8987750cc4feed538'};
async function ozet(v){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('bd-test-2026'+String(v).trim()));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
const yonetici=()=>!!oku('yon_'+ODA,0);
function yonet(){dur();DERSTE=1;const b=oku('ben_'+ODA,''),K=MOD==='kule'?[D&&W?durumu(W):null].concat(digerleri()).filter(x=>x&&x.faz==='gorev'&&x.kat>acik()):[];
 app.innerHTML='<div class="top"><button class="ev" id="ev">🏠</button><span style="flex:1">🔧 Yönetici</span></div><div class="card"><div class="lbl">Kapılar</div>'+(K.length?K.map(x=>'<button class="btn" data-ac="'+x.kat+'" style="width:100%;margin-bottom:8px">🗝️ '+OY[x.w].n+': '+(x.kat+1)+'. katın kapısını aç</button>').join(''):'<div class="note">Şu an kapıda bekleyen yok.</div>')+'</div>'+(finalAcik()?'<div class="card"><b>🌙 Final açık.</b>'+(W==='baba'?'<button class="btn big yesil" id="fgr">Yönetim ekranına git</button>':'<div class="note">Yönetim Baba oyuncusunun ekranında.</div>')+'</div>':W!=='baba'?'<div class="card"><div class="lbl">Akşam finali</div><div class="note">Finali Baba, kendi oyuncusuyla açar.</div></div>':'<div class="card"><div class="lbl">Akşam finali</div>'+tutHTML('🌙 Finali herkese aç<small>2 saniye basılı tut</small>')+'<div class="note">Açılınca herkes toplanma ekranına gelir, sen başlatana kadar yarış başlamaz.</div></div>')+'<div class="card"><div class="lbl">Bu cihaz: '+(OY[b]||OY[W]).n+'</div>'+(W!=='baba'?'<button class="btn big" id="ben">▶ Burada Baba olarak oyna</button><div class="note">Cihaz '+(OY[b]||OY[W]).n+' için ayrılmış kalır.</div>':'')+'<div class="lbl" style="margin-top:14px">Cihazın oyuncusunu değiştir</div><div class="who">'+Object.keys(OY).map(w=>'<button class="pl" data-w="'+w+'">'+OY[w].av()+OY[w].n+'</button>').join('')+'</div></div>';
 el('ev').onclick=ana;if(el('ben'))el('ben').onclick=()=>sec('baba',1);app.querySelectorAll('[data-w]').forEach(x=>x.onclick=()=>{yaz('ben_'+ODA,x.dataset.w);if(x.dataset.w!=='baba')yaz('yon_'+ODA,0);sec(x.dataset.w,1);});
 app.querySelectorAll('[data-ac]').forEach(x=>x.onclick=()=>{D.ac=Math.max(D.ac||0,+x.dataset.ac);kayit();esitle();yonet();});
 if(el('tut'))tutBagla(finalAc);if(el('fgr'))el('fgr').onclick=finale;nabizAc();}
function yonSor(){if(yonetici())return yonet();dur();DERSTE=1;app.innerHTML='<div class="top"><button class="ev" id="ev">🏠</button><span style="flex:1">🔧 Yönetici</span></div><div class="card" style="text-align:center"><div class="lbl">Yönetici şifresi</div><input id="tpw" class="sfr" type="text" inputmode="numeric" autocomplete="off"><button class="btn big" id="tgo">Aç</button><div class="note" id="tmsg"></div></div>';
 el('ev').onclick=ana;const g=async()=>{if(await ozet(el('tpw').value)!==KILIT){el('tmsg').textContent='Bu şifre uymadı.';return;}if(oku('ben_'+ODA,'')==='baba')yaz('yon_'+ODA,1);yonet();};el('tgo').onclick=g;el('tpw').onkeydown=e=>{if(e.key==='Enter')g();};}
const anahtar=w=>MOD+SR+'_'+ODA+'_'+w;
/* bugünkü eski kayıt: 1. katı geçen geçmiş sayılır, yıldızları durur (eski kayıt silinmez) */
function eskiden(w){const A=['kule','demo'].map(m=>{const x=oku(m+'_'+ODA+'_'+w,null);return x&&x.v===2?x.res||[]:[];}).concat(HEP.filter(x=>x.w===w&&(x.m==='kule'||x.m==='demo')).map(x=>(x.r||[]).map(r=>({y:r[0],o:r[1],t:r[2]}))));
 const r=A.sort((a,b)=>b.length-a.length)[0]||[];if(r.length<4)return null;const R=r.slice(0,5);while(R.length<5)R.push({y:'hediye',o:1,t:0});return {v:SURUM,tur:1,kat:1,faz:'gorev',ders:1,res:R};}
/* bu cihazda kayıt yoksa ya da oda daha ilerideyse odadaki kayıttan devam edilir */
function odadan(w){const x=LISTE.find(y=>y.w===w);return x&&Array.isArray(x.r)&&x.r.length?cevir(x):null;}
/* ev: doğruysa ana ekran, değilse doğrudan kalınan yer */
async function sec(w,ev){dur();W=null;D=null;if(MOD!=='kule'&&ev)modSec('kule');if(!HEP.length){app.innerHTML='<h1>🏰</h1><p class="sub">Kulede yerini buluyorum…</p>';esitle();for(let i=0;i<60&&(AG.yaz||AG.bek);i++)await new Promise(z=>setTimeout(z,150));}
 W=w;document.body.classList.toggle('kid',!!OY[w].c);let m=oku(anahtar(w),null);if(m&&m.v!==SURUM)m=null;const o=odadan(w);if(o&&(!m||onde(o,m)))m=o;
 if(!m&&MOD==='kule')m=eskiden(w);D=m||{v:SURUM,tur:1,kat:0,faz:'kapi',res:[]};if(D.faz==='hazir')D.faz='kapi';kayit();if(ev)return ana();git();}
const kacar=()=>KACTI&&MOD==='kule'&&D.kat===6&&D.faz!=='bitti';
function kacti(){D.ders=7;D.faz='bitti';kayit();esitle(1);bitis();}
function git(){if(kacar()&&D.faz==='oyun')return kacti();if(D.faz==='bitti')return bitis();if(D.faz==='oyun')return katBasla();return kapi();}
/* ana ekran: tek cümle, tek büyük düğme */
const ileri=()=>D.faz!=='bitti'&&!OY[W].c?LISTE.filter(x=>x.w!==W&&x.tur===D.tur&&x.faz!=='bitti'&&x.kat>D.kat).sort((a,b)=>b.kat-a.kat)[0]:null;
const anaIz=()=>[finalAcik(),D&&D.kat,(ileri()||{}).kat].join();
function ana(){DERSTE=0;dur();if(MOD!=='kule'&&!finalAcik()){const w=W;modSec('kule');return sec(w,1);}
 const n=D.kat+1,k=P.katlar[D.kat],f=finalAcik(),il=ileri();let c,b,x=git;
 if(f&&MOD==='kule'){c='Akşam finali başladı! Hep birlikte zirveye!';b='🌙 Finale gir';x=finale;}
 else if(MOD==='final'){c=D.faz==='bitti'?'Zirveye çıktınız! 🏆':'Final: '+n+'. bölümdesin.';b=D.faz==='bitti'?'🏆 Sonucu gör':'▶ Devam: '+n+'. bölüm';}
 else if(D.faz==='bitti'){c=KACTI?'Sıra finalde! Baba başlatınca kendiliğinden açılacak.':'Kuleyi bitirdin! Akşam finalde buluşuyoruz.';b='🏰 Sonucu gör';}
 else if(kacar()){c='Yukarıdan sesler geliyor… Ejderha nerede?';b='👀 Yukarı bak';}
 else if(D.faz==='oyun'){const i=P.katlar.slice(0,D.kat).reduce((a,y)=>a+y.s.length,0);c=n+'. kattasın. '+(D.res.length-i)+' soru bitti, '+(i+k.s.length-D.res.length)+' soru kaldı.';b='▶ Devam: '+n+'. kat';}
 else if(gorevli()){const dr=(D.ders||1)<D.kat;c=D.kat+'. kat bitti! '+(dr?'Bekçi seni bekliyor: anahtar onda.':'Şimdi bekçinin görevi var, sonra '+n+'. kat açılacak.');b=dr?'🗝️ Bekçiye git':'🎯 Göreve bak';}
 else{c='Sırada '+n+'. kat var: '+k.s.length+' soru.';b='▶ Başla: '+n+'. kat';}
 app.innerHTML='<div id="ana" data-i="'+anaIz()+'"><h1>🏰 Çılgın Kule</h1><div class="card simdi"><div class="kim">'+OY[W].av()+'<b>'+OY[W].n+'</b><span class="yld">⭐ '+D.res.filter(r=>r.o).length+'</span></div><p>'+c+'</p><button class="btn big" id="dvm">'+b+'</button><div id="cck"></div>'+(il?'<button class="btn" id="ktl" style="width:100%;margin-top:10px">⏫ '+OY[il.w].n+' '+(il.kat+1)+(MOD==='final'?'. bölümde':'. katta')+'. Yanına çık</button>':'')+(OY[oku('ben_'+ODA,W)]&&oku('ben_'+ODA,W)!==W?'<button class="btn" id="geri" style="width:100%;margin-top:10px">↩ '+OY[oku('ben_'+ODA,W)].n+' oynasın</button>':'')+'</div><div class="card"><div class="lbl">Kulede kimler var?</div><div id="oda">'+odaHTML()+'</div></div>'+(MOD==='kule'?'<button class="fsatir" id="fnl">🌙 <b>Akşam finali</b><span>'+soruSay(PLAN.final)+' soru · hep birlikte'+(f?' · AÇIK':' 🔒')+'</span></button>':'')+kuleHTML()+'<div class="odakod"><a href="#" id="frg">🎬 Fragmanı izle</a> · <a href="#" id="dgs">🔧 Yönetici</a></div></div>';
 el('dvm').onclick=x;cocukBagla();if(el('fnl'))el('fnl').onclick=finale;if(il)el('ktl').onclick=()=>katil(il.kat);el('frg').onclick=e=>{e.preventDefault();fragman();};el('dgs').onclick=e=>{e.preventDefault();yonSor();};if(el('geri'))el('geri').onclick=()=>sec(oku('ben_'+ODA,W),1);nabizAc();}
function finale(){const w=W;modSec('final');LISTE=HEP.filter(j=>j.m==='final'+SR);sec(w);}
/* geride kalan büyük, öndekinin katına çıkar; atlanan sorular yıldızsız geçer */
function katil(kat){const h=P.katlar.slice(0,kat).reduce((a,k)=>a+k.s.length,0);while(D.res.length<h)D.res.push({y:'-',o:0,t:0});D.kat=kat;D.kart=kat;D.ders=kat;D.faz='kapi';kapi();}
function yeni(t){D={v:SURUM,tur:t,kat:0,faz:'kapi',res:[]};kayit();kapi();}
function kayit(){yaz(anahtar(W),D);}
function kapi(){if(gorevli())return gorev();if(kacar())return kacti();if(MOD==='final'&&yoAcik()){CIKTI=0;SON.n=SON.el=0;salon();return adim();}dur();D.faz='kapi';delete D.ust;const k=P.katlar[D.kat];if(k===TEPE)yaz('zirve_'+ODA,1);kayit();const tepede=k===TEPE;
 app.innerHTML='<div class="top"><span class="av">'+OY[W].av()+'</span><span style="flex:1">'+(MOD==='final'?'Bölüm ':'Kat ')+(D.kat+1)+' / '+P.katlar.length+'</span><button class="x" id="cik" style="width:auto;font-size:18px">🏠 Kule</button></div><div class="kapi" style="background:'+k.bg+'"><div class="em">'+(k.resim?'<span class="bekci"><img src="'+k.resim+'" alt=""></span>':k.em)+'</div><h2>'+k.ad+'</h2><div class="zor">'+k.zor+' · '+k.s.length+' soru</div><p>'+k.gir+'</p></div><button class="btn big" id="hz">Hazırım! 💪</button><div class="card" style="margin-top:14px"><div id="oda">'+odaHTML()+'</div></div>'+(MOD==='final'&&D.kat>=2&&!OY[W].c?'<div class="note" style="text-align:center">Yoruldunuz mu? Zirveyi şimdi de açabilirsiniz.</div>'+tutHTML('🏔️ Bugünlük yeter, zirveye çık<small>Bir büyük 2 saniye basılı tutsun</small>'):'');
 if(el('tut'))tutBagla(()=>{D.ac=9;kayit();esitle();bitis();});if(tepede)sahne('tepe');else if(MOD==='final'&&D.kat===0&&!D.res.length)sahne('sahne1');el('cik').onclick=ana;yavas(el('hz'),3000);el('hz').onclick=()=>{D.faz='hazir';kayit();const b=el('hz');b.outerHTML='<div class="card" style="text-align:center;font-size:20px;font-weight:800"><div id="bekle">Öbür tabletlere bakıyorum…</div><button class="btn" id="bsz" style="margin-top:10px">Beklemeden başla</button></div>';el('bsz').onclick=katBasla;zam=setTimeout(()=>{if(D&&D.faz==='hazir')katBasla();},15000);esitle();};nabizAc();}
/* çocuk ekranında düğme yavaşça dolar, dolunca basılır; erken dokunuş sayılmaz. Süre metnin uzunluğuna göre 3-5 sn */
let dolan=null;
function yavas(b,ms,yazi){if(!b||!W||!OY[W].c)return;clearTimeout(dolan);const son=b.dataset.y||b.innerHTML;b.dataset.y=son;ms=ms||Math.max(3000,Math.min(5000,app.innerText.length*14));if(yazi)b.innerHTML=yazi;b.disabled=true;b.classList.remove('dolu');b.classList.add('dolar');b.style.setProperty('--ms',ms+'ms');void b.offsetWidth;b.classList.add('dolu');
 dolan=setTimeout(()=>{b.disabled=false;b.innerHTML=son;b.classList.remove('dolar','dolu');},ms);}
/* çocuk ekranında çift dokunuşun ikincisi sayılmaz (şıklar ve hafıza kareleri dışında) */
let sonTik=0;document.addEventListener('click',e=>{if(!W||!OY[W].c||(e.target.closest&&e.target.closest('[data-o],.mcell,.odakod')))return;const n=Date.now();if(n-sonTik<600){e.stopPropagation();e.preventDefault();return;}sonTik=n;},true);
/* çocuğun kapısını büyük açar: kendi cihazından tek dokunuşla ya da çocuğun tabletinde şifresiyle */
const cocukKapi=()=>W&&!OY[W].c&&MOD==='kule'&&D?LISTE.find(x=>OY[x.w].c&&x.tur===D.tur&&x.faz==='gorev'&&(x.dr||1)>=x.kat&&(x.kr||0)<x.kat&&x.kat>acik())||null:null;
const cocukHTML=()=>{const x=cocukKapi();return x?'<button class="btn yesil" id="tfk">🗝️ '+OY[x.w].n+' görevi yaptı: kapısını aç</button>':'';};
function cocukBagla(){const c=el('cck'),x=cocukKapi(),i=x?x.w+x.kat:'';if(!c||c.dataset.i===i)return;c.dataset.i=i;c.innerHTML=cocukHTML();if(x)el('tfk').onclick=()=>{D.ac=Math.max(D.ac||0,x.kat);kayit();esitle();cocukBagla();};}
/* ---------- kat arası: bekçinin görevi, basılı tutunca açılan kapı, sır kartı ---------- */
const gorevIz=()=>[D.kat,acik()>=(MOD==='final'?1:D.kat)||D.oz>=D.kat,secim(D.kat)].join();
function sirHTML(n){return '<div class="sirlar">'+SIR.map((x,i)=>'<span class="'+(i<n?'ac':'')+'">'+(i<n?x[0]:'?')+'</span>').join('')+'</div>';}
function resimHTML(n,yeni){const A=SIR.slice(0,n).flatMap(x=>x[1]),Y=yeni?SIR[n-1][1]:[];return '<div class="parca">'+Array.from({length:9},(_,i)=>i===4||A.includes(i)?'<i class="'+(Y.includes(i)?'yeni':'')+'" style="background-position:'+(i%3)*50+'% '+Math.floor(i/3)*50+'%"></i>':'<i class="bos"></i>').join('')+'</div>';}
const kartHTML=()=>'<button class="skart" id="kart"><span class="ic"><span class="on"><em>🔒</em>Sır kartı<small>Dokun ve aç!</small></span><span class="ark"></span></span></button><div id="sir"></div>';
/* kartı aç: yavaşça döner, ipucu ve resmin yeni parçası çıkar */
function kartBagla(n,sonra){const b=el('kart');b.onclick=()=>{b.onclick=null;b.querySelector('.ark').textContent=SIR[n-1][0];b.classList.add('don');setTimeout(()=>{D.kart=n;kayit();b.style.display='none';el('sir').innerHTML='<div class="ipucu"><b>🔍 Zirvenin sırrı · '+n+'. kart</b><div style="font-size:54px;line-height:1.2">'+SIR[n-1][0]+'</div>'+ejd(IPUCU.kule[n-1])+resimHTML(n,1)+(n<SIR.length?'<small>Resmin yeni bir parçası geldi! Kim bu?</small>':'<small>Ortası hâlâ gizli…</small>')+'</div>';const s=el('sirlar');if(s)s.innerHTML=sirHTML(n);sonra();},1500);};}
function tutBagla(ac){const b=el('tut');let z=null;const birak=()=>{clearTimeout(z);z=null;tutuyor=0;b.classList.remove('bas');};b.oncontextmenu=e=>e.preventDefault();
 b.onpointerdown=e=>{e.preventDefault();birak();tutuyor=1;b.classList.add('bas');z=setTimeout(()=>{birak();ac();},2000);};b.onpointerup=b.onpointercancel=b.onpointerleave=birak;}
const tutHTML=t=>'<button class="tut" id="tut"><span>'+t+'</span></button>';
function gorev(){if(el('bsf')&&tutuyor&&D&&acik()<D.kat)return;if(MOD==='kule'&&(D.ders||1)<D.kat)return ders(D.kat,gorev);if(kacar())return kacti();dur();tutuyor=0;D.faz='gorev';kayit();const alt='<div class="card" style="margin-top:14px"><div id="oda">'+odaHTML()+'</div></div>',ust='<div class="top"><span class="av">'+OY[W].av()+'</span><span style="flex:1">💾 Kaldığın yer saklandı</span><button class="x" id="cik" style="width:auto;font-size:18px">🏠 Kule</button></div>';
 if(MOD==='final'){if(finalAcik())return kapi();app.innerHTML=ust+'<div id="gorev" data-i="'+gorevIz()+'"><div class="kapi" style="background:#2B2440;color:#FFF3D6"><div class="em">🌙</div><h2>Gizemli Zirve</h2><p>Kapı bu akşam yemekten sonra açılacak. Hep birlikte!</p>'+resimHTML((oku('kule'+SR+'_'+ODA+'_'+W,null)||{}).kart||0,0)+'<p>'+ejd('Ejderhanın bile korktuğu kim?')+'</p></div>'+(yonetici()?tutHTML('🔑 Hepimiz hazırız!<small>Herkesi toplanma ekranına çağırır. 2 saniye basılı tut</small>'):'<div class="note" style="text-align:center">Bu kapıyı Baba açacak.</div>'+elleAcHTML())+'</div>'+alt;elleAcBagla();
  el('cik').onclick=ana;if(el('tut'))tutBagla(finalAc);nabizAc();return;}
 const g=D.kat,i=g-1,k=P.katlar[i],y=P.katlar[g],p=katPuan(D)[i],ac=acik()>=g||D.oz>=g,sc=secim(g),dis=DISARI[i]||sc==='d',X=DISARI[i]||DISARI[i<3?2:5],E=GOREV[i];
 const krt=(x,t,b)=>'<button class="gkart'+(sc===t?' on':'')+'" data-g="'+t+'"><small>'+b+'</small><span>'+x.em+'</span><b>'+x.ad+'</b>'+x.ne+(x.sir?'<i>🔒 '+x.sir+'</i>':'')+'</button>';
 app.innerHTML=ust+'<div class="kapi" style="background:'+k.bg+';padding:16px"><h2>'+k.em+' Bunu da başardın!</h2><div class="zor">⭐ '+p[0]+' / '+p[1]+'</div><p>'+k.son+'</p></div><div id="gorev" data-i="'+gorevIz()+'">'+(ac?
  '<div class="acik" style="text-align:center"><b>🗝️ Kapı açıldı!</b><br>Bekçi sana kapalı bir kart bıraktı.</div>'+kartHTML()+'<button class="btn big" id="yk" style="display:none">'+y.em+' '+y.ad+' seni bekliyor ⬆</button>':
  '<div class="gorevler">'+(dis?krt(E,'e','🏠 Evde kalalım')+krt(X,'d','🌳 Dışarı çıkalım'):'<div class="gkart on"><small>🎯 Sıradaki kapıyı açan görev</small><span>'+E.em+'</span><b>'+E.ad+'</b>'+E.ne+'</div>')+'</div>'+(OY[W].c?'':'<button class="btn big" id="ozk" style="margin-bottom:12px">▶ Devam et</button>')+(OY[W].c?'<div class="buyuk" id="byk"><b>Görev bitince kapıyı bir büyük açar 🗝️</b><button class="btn" id="bbr">Büyük burada</button></div>':'<div id="cck"></div>')+'<div class="kapi" style="background:#E9E1F5;padding:14px"><span class="golge" style="font-size:80px;line-height:1.2">'+y.em+'</span><p style="margin:4px auto">Kapının arkasında biri var. Kim bu?</p></div>'+(!OY[W].c?'<div class="note">Görev isteğe bağlı. Devam et yalnız senin kapını açar.'+(DISARI[i]?'':' <a href="#" id="dsr">'+(sc==='d'?'🏠 Dışarı molasını kaldır':'🌳 Dışarı molasını burada verelim')+'</a>')+'</div>':''))+'</div><div id="sirlar">'+sirHTML(i)+'</div>'+alt;
 const secY=t=>{D.sc=Object.assign({},D.sc,{[g]:[t,Date.now()]});kayit();gorev();};
 if(el('ozk'))el('ozk').onclick=()=>{D.oz=g;kayit();gorev();};el('cik').onclick=ana;if(el('dsr'))el('dsr').onclick=e=>{e.preventDefault();secY(sc==='d'?'e':'d');};app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>secY(b.dataset.g));
 if(ac){if(acik()>=g)D.ac=Math.max(D.ac||0,g);kayit();kartBagla(g,()=>{el('yk').style.display='';yavas(el('yk'),4000);});el('yk').onclick=kapi;}else{cocukBagla();if(el('bbr'))el('bbr').onclick=()=>{tutuyor=1;el('byk').innerHTML='<b>Büyüğün şifresi</b><input id="bsf" class="sfr" type="text" inputmode="numeric" autocomplete="off"><button class="btn big" id="bgo">Kapıyı aç 🗝️</button><div class="note" id="bms"></div>';el('bgo').onclick=async()=>{const h=await ozet(el('bsf').value);if(h!==KIM.anne&&h!==KILIT){el('bms').textContent='Bu şifre uymadı.';return;}tutuyor=0;D.ac=Math.max(D.ac||0,g);kayit();esitle();gorev();};};}nabizAc();}
/* ---------- kat sonu dersi: bekçi yanlışları anlatır, örnek soru çözülünce anahtarı verir ---------- */
const BEKCILER=['tilki','kaplan','kopekbaligi','trex','robot','yanardag','ejderha'],SOZ={
 "kule_tilki_giris": "Hey, kurnaz Tilki burada! Seni hemen yukarı gönderemem. Tepedeki, hazırlıksız yolcuları hiç sevmez; sonra benim kuyruğumu düğüm yapar! Önce birlikte biraz çalışalım.",
 "kule_tilki_yanlis": "Hadi, kaçırdığın sorulara birlikte bakalım. Tilkiler bir kez görünce unutmaz!",
 "kule_tilki_takil": "Takılmak çok normal. Tilkiler de bazen yolu şaşırır. Bir daha bak, sen bulursun!",
 "kule_tilki_anahtar": "İşte bu! Örnek soruyu çözdün. Al bakalım, sıradaki katın anahtarı senin!",
 "kule_kaplan_giris": "Grrr, ben Kaplan! Yukarıya hazırlıksız birini yollarsam, tepedeki benim çizgilerimi tek tek siler! Önce biraz antrenman yapalım.",
 "kule_kaplan_yanlis": "Şimdi yanlışlara bakalım. Kaplan gibi sessizce, dikkatle.",
 "kule_kaplan_takil": "Kaplanlar da ilk zıplayışta yakalayamaz. Sakin ol, bir daha dene!",
 "kule_kaplan_anahtar": "Grrr, harika! Pençe gibi bir çözüm. Anahtar senin!",
 "kule_kopekbaligi_giris": "Blup blup, ben Köpekbalığı! Seni hazırlıksız yukarı yüzdürürsem, tepedeki beni küçük bir akvaryuma koyar! Önce birlikte dalalım.",
 "kule_kopekbaligi_yanlis": "Derinlere dalıp yanlışlara bakalım. Her birinde gizli bir hazine var.",
 "kule_kopekbaligi_takil": "Dalga geldi diye yüzmeyi bırakmayız! Bir nefes al, tekrar bak.",
 "kule_kopekbaligi_anahtar": "Blup! Tam isabet! Al, bu parlak anahtar senin.",
 "kule_trex_giris": "GÜM GÜM! Ben T-Rex! Kollarım kısa ama sözüm net: hazırlıksız birini yukarı gönderirsem, tepedeki bana bir yıl diş fırçalatır! Önce biraz çalışalım.",
 "kule_trex_yanlis": "Yanlışlara bakalım. Ben de bazen kendi kuyruğuma basarım, olur öyle şeyler!",
 "kule_trex_takil": "Dev adımlar küçük adımlarla başlar. Yavaş yavaş, bir daha dene!",
 "kule_trex_anahtar": "GÜM! Süper çözdün! Kısa kollarımla anahtarı uzatıyorum, al bakalım!",
 "kule_robot_giris": "BİP BİP! Ben Dev Robot. Hesapladım: hazırlıksız birini yukarı gönderirsem, tepedeki beni oyuncak arabaya çevirir! Önce eğitim modu açılıyor.",
 "kule_robot_yanlis": "BİP! Yanlışları ekrana getiriyorum. Birlikte inceleyelim.",
 "kule_robot_takil": "Robotlar da bazen yeniden başlar. Sorun yok, bir daha dene!",
 "kule_robot_anahtar": "BİP BİP! Görev tamam! Anahtar yükleniyor… Hazır, senin!",
 "kule_yanardag_giris": "Fokur fokur! Ben Yanardağ! Hazırlıksız birini yukarı yollarsam, tepedeki üstüme buz koyar, ben de dondurma dağı olurum! Önce biraz ısınalım.",
 "kule_yanardag_yanlis": "Şimdi yanlışlara bakalım. Sıcak sıcak, taze taze öğreneceğiz!",
 "kule_yanardag_takil": "Lav da yavaş akar, acele yok. Bir daha bak, bulacaksın!",
 "kule_yanardag_anahtar": "Fokur! Harika! Bu anahtar sıcacık, dikkatli tut, senin!",
 "kule_ejderha_giris": "Hoş geldin! Ben Ejderha. Ama patron değilim, sadece kapıyı ben bekliyorum. Hazırlıksız birini yukarı gönderirsem, tepedeki kanatlarımı düğüm yapar! Önce son bir antrenman.",
 "kule_ejderha_yanlis": "Son kattayız. Yanlışlara birlikte bakalım, her biri seni daha güçlü yapacak.",
 "kule_ejderha_takil": "Ejderhalar da ilk uçuşta tökezler. Kanatlarını aç, bir daha dene!",
 "kule_ejderha_anahtar": "Muhteşem! Bu son anahtar. Al, yukarıda seni biri bekliyor!"
};
let DERSTE=0;const SESVAR=0;/* kayıtlar ses/ klasörüne gelince 1 yapılır */let ses=null;
function soyle(b,n){if(!SESVAR)return;try{if(ses)ses.pause();ses=new Audio('ses/kule_'+b+'_'+n+'.mp3');ses.play().catch(()=>{});}catch(e){}}
const bekciHTML=(g,n,ek)=>{const k=PLAN.kule.katlar[g-1],b=BEKCILER[g-1];return '<div class="kapi ders" style="background:'+k.bg+'"><span class="bekci"><img src="'+k.resim+'" alt=""></span><p class="soz">'+(ek||SOZ['kule_'+b+'_'+n])+'</p></div>';};
/* kaçırılan sorular: her türden bir tane, önce üstünde çalıştığımız türler */
const ONCE=['sira','yol','rotation','mirror','top'];
function kacan(bas,son,en){const g=new Set(),A=[];for(let i=bas;i<son;i++){const r=D.res[i];if(r&&!r.o&&r.y!=='-'&&r.y!=='hediye'&&!g.has(r.y)){g.add(r.y);A.push(i);}}return A.sort((a,b)=>(ONCE.includes(D.res[b].y)?1:0)-(ONCE.includes(D.res[a].y)?1:0)||a-b).slice(0,en);}
function ders(g,sonra){dur();DERSTE=1;kayit();const b=BEKCILER[g-1],bas=P.katlar.slice(0,g-1).reduce((a,k)=>a+k.s.length,0),K=kacan(bas,bas+P.katlar[g-1].s.length,P.katlar[g-1].sade?5:3),bitir=()=>ornekSoru(g,K,0,()=>{D.ders=g;kayit();DERSTE=0;sonra();});
 app.innerHTML='<div class="top"><button class="ev" id="ev">🏠</button><span style="flex:1">'+g+'. katın bekçisi</span></div>'+bekciHTML(g,'giris')+'<button class="btn big" id="dd">'+(K.length?'Hadi, birlikte bakalım! 🔍':'Hazırım, örnek soruyu ver! 💪')+'</button>';soyle(b,'giris');
 el('ev').onclick=ana;el('dd').onclick=()=>{if(!K.length)return bitir();soyle(b,'yanlis');anlat(K,0,bitir,SOZ['kule_'+b+'_yanlis']);};yavas(el('dd'));nabizAc();}
/* tek tek anlatım: soru, senin seçtiğin ile doğrusu, tek cümle; uzun açıklama isteyene */
function anlat(K,i,sonra,ust){dur();DERSTE=1;const q=soru(K[i]),r=D.res[K[i]],O=q.opts||q.items,c=r.c>=0&&r.c!==q.ans?r.c:-1;let g='';
 if(q.kind==='memory')g='<div class="mem" style="--g:'+q.g+'">'+Array.from({length:q.g*q.g},(_,j)=>'<span class="mcell'+(q.cells.includes(j)?' right':'')+'"></span>').join('')+'</div>';
 else g=(q.kind==='odd'?'<div class="odd kucuk">'+O.map((h,j)=>'<span class="opt'+(j===q.ans?' right':'')+'">'+h+'</span>').join('')+'</div>':'<div class="stem">'+q.stem+'</div>')+'<div class="iki">'+(c>=0?'<div><small>Senin seçtiğin</small><span class="opt">'+O[c]+'</span></div>':'')+'<div><small>Doğrusu ✅</small><span class="opt right">'+O[q.ans]+'</span></div></div>';
 app.innerHTML='<div class="top"><button class="ev" id="ev">🏠</button><span style="flex:1">'+(K.length>1?(i+1)+' / '+K.length:'Birlikte bakalım')+'</span><span class="chip">'+TNAME[q.type]+'</span></div>'+(ust&&!i?'<div class="kisa">'+ust+'</div>':'')+'<div class="prompt"><span>'+(q.pr||PROMPT[q.type])+'</span></div>'+g+'<div class="acik" id="ac">'+(YT[q.type]?q.why:(KISA[q.type]?'<div class="kisa">💡 '+KISA[q.type]+'</div>':'')+(OY[W].c?'<details><summary>🔍 Daha çok anlat</summary>'+q.why+'</details>':q.why))+'</div><button class="btn big" id="dd">'+(i+1<K.length?'Anladım, sıradaki ➡':'Anladım! 👍')+'</button>';
 if(q.pk){pkYukle(q.pk);pkOyna(q);}el('ev').onclick=ana;el('dd').onclick=()=>i+1<K.length?anlat(K,i+1,sonra):sonra();yavas(el('dd'));window.scrollTo(0,0);}
/* örnek soru: süresiz, puansız. Yanlışta ipucu ve daha kolayı gelir; üçüncüden sonra anahtar yine verilir */
function ornekSoru(g,K,den,sonra){dur();DERSTE=1;const b=BEKCILER[g-1],S=P.katlar[g-1].s,A=K.map(i=>D.res[i].y).concat(S.map(x=>x[0])).filter(t=>t!=='memory'&&t!=='penalty'&&t!=='sayi'),t=A[0],[,c,y]=S.find(x=>x[0]===t),L=OY[W].c?Math.max(0,c-den):YT[t]?[3,2,1][den]:Math.max(4,y-den),R=makeRng(['ders',ODA,D.tur,g,W,den].join('|')),q=YT[t]?YT[t](R,L):L>3?EKS[t](R,L-4):genAlt(t,'',R,L),O=q.opts||q.items;
 app.innerHTML='<div class="top"><button class="ev" id="ev">🏠</button><span style="flex:1">🗝️ Anahtar sorusu</span><span class="chip">'+TNAME[t]+'</span></div><div class="prompt"><span>'+(q.pr||PROMPT[t])+'</span></div>'+(den&&KISA[t]?'<div class="kisa">💡 '+KISA[t]+'</div>':'')+(q.kind==='odd'?'<div class="odd">':'<div class="stem">'+q.stem+'</div><div class="opts'+(t==='order'?' uc':'')+'">')+O.map((h,i)=>'<button class="opt" data-o="'+i+'">'+h+'</button>').join('')+'</div><div id="son"></div>';
 el('ev').onclick=ana;let bt=0;app.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{if(bt)return;app.querySelectorAll('[data-o]').forEach(y=>y.classList.toggle('sec',y===x));if(!el('il'))el('son').innerHTML=ILERI;dusun(+x.dataset.o);el('il').onclick=()=>{bt=1;x.classList.remove('sec');const v=+x.dataset.o,o=v===q.ans;x.classList.add(o?'right':'picked');
  if(o||den>=2){soyle(b,'anahtar');el('son').innerHTML=bekciHTML(g,'anahtar',o?'':'Üç kez denedin, hiç pes etmedin! İşte gerçek kahramanlık bu. Anahtar senin!')+'<div style="text-align:center;font-size:84px;line-height:1.1">🗝️</div><button class="btn big" id="dd">Anahtarı al! ➡</button>';el('dd').onclick=sonra;}
  else{soyle(b,'takil');el('son').innerHTML='<div class="acik" style="text-align:center"><div class="kisa">'+SOZ['kule_'+b+'_takil']+'</div></div><button class="btn big" id="dd">Bir daha dene 💪</button>';el('dd').onclick=()=>ornekSoru(g,K,den+1,sonra);}
  yavas(el('dd'),3000);el('dd').scrollIntoView({block:'nearest',behavior:'smooth'});};});G={qs:[q],i:0,bas:0};sigdir();}
/* aynı oda + aynı tırmanış + aynı soru = aynı soru; çocuk ve yetişkin ayrı tohum */
function soru(n){let i=n,k=0;while(i>=P.katlar[k].s.length){i-=P.katlar[k].s.length;k++;}const [t,c,y]=P.katlar[k].s[i],L=OY[W].c?c:y;const R=makeRng(['kule1',MOD,ODA,D.tur,n,L].join('|'));const q=YT[t]?YT[t](R,L):L>3?EKS[t](R,L-4):genAlt(t,'',R,L);q.lv=L;return q;}
function katBasla(){geriDur();dur();D.faz='oyun';kayit();const bas=P.katlar.slice(0,D.kat).reduce((a,k)=>a+k.s.length,0);G={bas,i:D.res.length,qs:[]};if(G.i>=bas+P.katlar[D.kat].s.length)return katSon();for(let i=G.i;i<bas+P.katlar[D.kat].s.length;i++){G.qs[i]=soru(i);if(G.qs[i].pk)pkYukle(G.qs[i].pk);}esitle();sor();}
/* yeni soru çeşidi: ilk kez gelince süresiz bir örnek gösterilir */
function ornek(q){const k='ornek_'+W+'_'+q.type+(q.type==='harf'?'2':'');if(!YT[q.type]||oku(k,0))return false;dur();
 app.innerHTML='<div class="top"><span style="font-size:26px">✨</span><span style="flex:1">Yeni soru çeşidi!</span><span class="chip">'+TNAME[q.type]+'</span></div><div class="acik"><b>Önce örneğe bak 👀</b><br>'+window.YTIP_ORNEK[q.type]+'</div><button class="btn big" id="an">Anladım, başla! 💪</button>';
 el('an').onclick=()=>{yaz(k,1);sor();};yavas(el('an'));return true;}
function sor(){const q=G.qs[G.i],k=P.katlar[D.kat];if(ornek(q))return;dur();G.kilit=0;G.t0=0;const no=G.i-G.bas+1;
 const but=(h,i)=>'<button class="opt" data-o="'+i+'">'+h+'</button>';const ks=q.kind==='choice'?'<div class="stem">'+q.stem+'</div><div class="cnt" id="bk">'+(q.peek?q.wt||'Aklında tut! 👀':'Önce soruya iyi bak 👀')+'</div><div class="opts" id="opts" style="visibility:hidden">'+q.opts.map(but).join('')+'</div>':q.kind==='odd'?'<div class="odd">'+q.items.map(but).join('')+'</div>':'<div class="cnt" id="bk">Bak, aklında tut! 👀</div><div class="mem" style="--g:'+q.g+'">'+Array.from({length:q.g*q.g},(_,i)=>'<button class="mcell" data-m="'+i+'"></button>').join('')+'</div><div style="text-align:center;margin-top:16px"><button class="btn green" id="tm" style="display:none" disabled>Tamam ✔</button></div>';
 app.innerHTML='<div class="top"><button class="ev" id="ev" aria-label="Kuleye dön">🏠</button><span style="flex:1">'+k.ad+' · '+no+'/'+k.s.length+'</span><span class="chip">'+TNAME[q.type]+'</span></div><div class="bar"><div id="tb" style="width:100%"></div></div><div class="prompt"><span id="pt">'+(q.pr||PROMPT[q.type])+'</span></div>'+ks+'<div id="son"></div>';
 el('ev').onclick=ana;if(q.type==='order')el('opts').classList.add('uc');sigdir();
 if(q.pk)pkOyna(q);app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>secili(+b.dataset.o));G.sec=null;
 if(q.kind==='odd'){if(!OY[W].c)return sure();const o=app.querySelector('.odd');o.style.pointerEvents='none';G.b=setTimeout(()=>{o.style.pointerEvents='';sure();},3000);return;}
 if(q.kind==='choice'){G.b=setTimeout(()=>{if(G.qs[G.i]!==q)return;if(q.peek){app.querySelector('.stem').innerHTML='<div class="box" style="width:min(300px,100%);height:100px;font-size:28px;font-weight:800">🙈 Şimdi hatırla!</div>';if(q.ask)el('pt').textContent=q.ask;}el('opts').style.visibility='visible';el('bk').remove();sure();},q.peek||(OY[W].c?(/^(sira|harf|okyaz|yol|order|kup)$/.test(q.type)?5000:3200):2500));return;}
 const H=app.querySelectorAll('.mcell');q.cells.forEach(i=>H[i].classList.add('show'));G.b=setTimeout(()=>{if(G.qs[G.i]!==q)return;H.forEach(c=>c.classList.remove('show'));el('bk').remove();el('pt').textContent='Mavi kareler neredeydi? '+q.cells.length+' kareye dokun, sonra Tamam.';const S=new Set(),tm=el('tm');tm.style.display='inline-block';
  H.forEach((c,i)=>c.onclick=()=>{if(G.kilit)return;if(S.has(i)){S.delete(i);c.classList.remove('sel');}else if(S.size<q.cells.length){S.add(i);c.classList.add('sel');}tm.disabled=S.size!==q.cells.length;});tm.onclick=()=>cevap(S);sure();},q.show);}
/* şıklar ekranın altında kalıyorsa soruyu ve şıkları birlikte küçült; yazılı soruda sınır daha yüksek */
function sigdir(){const H=innerHeight-6-(el('tm')?0:72),yazili=/^(order|sira)$/.test(G.qs[G.i].type),L=app.querySelectorAll('.stem,.opts,.odd,.mem'),B=app.querySelectorAll('.opt,.mcell'),bk=el('bk');if(bk)bk.style.display='none';
 for(let z=1;z>=(yazili?.8:.6)-.001;z-=.04){L.forEach(e=>e.style.zoom=z);if(Math.max(...[...B].map(b=>b.getBoundingClientRect().bottom))+scrollY<=H)break;}if(bk)bk.style.display='';}
function sure(){G.t0=Date.now();if(OY[W].c&&P.katlar[D.kat].sade){el('tb').parentNode.style.visibility='hidden';return;}const lim=SURE(OY[W].c)*(/^(bag|harf|sira|okyaz)$/.test(G.qs[G.i].type)?1.5:1)*1000;zam=setInterval(()=>{const k=lim-(Date.now()-G.t0),t=el('tb');if(t)t.style.width=Math.max(0,k/lim*100)+'%';if(k<=10000&&k>0){let c=el('cd10');if(!c){c=document.createElement('div');c.id='cd10';document.body.appendChild(c);}c.textContent='⏰ '+Math.ceil(k/1000);}if(k<=0)cevap(null);},250);}
const DOGRU=['Bildin! ⭐','Harika bakış! ⭐','İşte bu! ⭐','Süper dikkat! ⭐'],OLSUN=['Olsun, devam! 💪','Bu zordu. Pes etmek yok! 💪','Sorun değil, sıradaki senin! 💪'];
/* dokununca yalnız seçilir; İleri'ye basana kadar değiştirilebilir */
const ILERI='<button class="btn big ileri" id="il">İleri ➡</button>';
function secili(v){if(G.kilit)return;G.sec=v;app.querySelectorAll('[data-o]').forEach((b,i)=>b.classList.toggle('sec',i===v));if(!el('il')){el('son').innerHTML=ILERI;el('il').onclick=()=>cevap(G.sec);}dusun(v);}
function dusun(v){if(!OY[W].c)return;const i=el('il'),r=app.querySelector('[data-o="'+v+'"]').getBoundingClientRect();i.classList.add('yan');i.classList.toggle('sol',r.left+r.width/2>innerWidth/2);const ms=2600;if(G.t0)G.t0=Math.min(Date.now(),G.t0+ms);yavas(i,ms,'Bir daha bak 👀');}
function cevap(v){if(G.kilit)return;const bitti=v===null;if(bitti&&G.sec!=null)v=G.sec;G.kilit=1;app.querySelectorAll('.sec').forEach(b=>b.classList.remove('sec'));clearInterval(zam);const c=el('cd10');if(c)c.remove();const q=G.qs[G.i],t=G.t0?Math.round((Date.now()-G.t0)/100)/10:0;let o;
 if(q.kind==='memory'){o=v!==null&&q.cells.every(i=>v.has(i));app.querySelectorAll('.mcell').forEach((c,i)=>{c.classList.remove('sel');if(o&&q.cells.includes(i))c.classList.add('right');});el('tm').style.display='none';}
 else{o=v===q.ans;const B=app.querySelectorAll('[data-o]');if(o)B[q.ans].classList.add('right');else if(v!==null)B[v].classList.add('picked');}
 D.res.push({y:q.type,o:o?1:0,t,c:typeof v==='number'?v:-1});kayit();esitle(1);const A=o?DOGRU:OLSUN;const son=G.i+1>=G.bas+P.katlar[D.kat].s.length;
 const sonra=()=>{G.i++;if(son)return katSon();if(durakMi(G.i-G.bas,P.katlar[D.kat].s.length))return durak();sor();},sade=P.katlar[D.kat].sade;
 if(sade&&!bitti)return sonra();
 el('son').innerHTML=(bitti?'<button class="btn big" id="dv">'+(son?(MOD==='final'?'Bölümü bitir ':'Katı bitir '):'Sıradaki soru ')+'➡</button>':'')+'<div class="acik" style="text-align:center;border:3px solid '+(o?'#2E9E57':'#F2C14E')+'"><b>'+(o?A[G.i%A.length]:v===null?'Süre doldu, olsun! 💪':A[G.i%A.length])+'</b></div>';
 if(bitti)el('dv').onclick=sonra;else G.b=setTimeout(sonra,1300);el('son').scrollIntoView({block:'nearest',behavior:'smooth'});}
/* çocuğa tek kısa cümle (bekçinin anlatımında) */
const KISA={sayi:'Sayıları ikişer ikişer söyle.',okyaz:'Parmağınla yürü, her kareye bir ok.',sira:'Önce kesin yeri belli olanı koy.',yol:'Parmağınla ok ok ilerle.',harf:'İki kez geçen harfi bul, iki kez geçen rakamla eşle.',kup:'Kat kat say: üsttekinin altı da dolu.',matrix:'Her satırda ne değişiyor? Ona bak.',shadow:'Kenarlara bak: hangisi aynı?',pattern:'Baştan say, sırayı tekrar et.',top:'Yukarıdan bakınca en üstteki görünür.',keeper:'Her ok bir kare. Parmağınla izle.',odd:'Üçü aynı, biri değil. Tek tek bak.',sym:'Ortadan katla: iki yan aynı olsun.',rotation:'Çevir ama ters çevirme!',stroop:'Yazıyı değil, rengi oku.',count:'Sayarken parmağınla dokun.',mirror:'Aynada sağ ile sol yer değiştirir.',group:'Kutudakilerin ortak yanı ne?',memory:'Kareleri bir şekle benzet.',whole:'Parçaları kafanda birleştir.',assoc:'Hangisi onunla işe yarar?',code:'Anahtara dön, tek tek eşle.',piece:'Çizgiler nereden devam ediyor?',scale:'İki yanı eşit yap.',penalty:'Golleri parmağınla say.',analogy:'Üstte ne değiştiyse altta da o.',fold:'Açınca delik karşıya da geçer.',overlay:'Kartları üst üste koy, ikisi de görünür.',bag:'Harfleri tek tek işaretle.'};
/* uzun katlarda mini durak: en çok 9 soruda bir, 40'lık ve 50'likte 10 soruda bir */
function durakMi(i,n){const c=Math.ceil(n/(n>=40?10:9));for(let j=1;j<c;j++)if(i===Math.round(n*j/c))return j;return 0;}
const DURAK=['💧 Bir yudum su iç.','🙆 Ayağa kalk, uzan, esne.','👀 Pencereden uzağa bak, gözlerin dinlensin.','🤸 Kollarını kocaman çevir.'];
function durak(){dur();const k=P.katlar[D.kat],n=k.s.length,i=G.i-G.bas,y=D.res.slice(G.bas).filter(r=>r.o).length;
 app.innerHTML='<div class="kapi" id="durak" style="background:'+k.bg+'"><div class="em">⛺</div><h2>Durak!</h2><div class="zor">'+i+' soru bitti, '+(n-i)+' kaldı</div><p>⭐ '+y+' yıldız topladın.</p><p>'+DURAK[(D.kat+durakMi(i,n))%DURAK.length]+'</p></div><button class="btn big" id="dvd">Devam ▶</button><button class="btn" id="cik" style="width:100%;margin-top:10px">🏠 Sonra devam ederim</button><div class="card" style="margin-top:14px"><div id="oda">'+odaHTML()+'</div></div>';
 el('dvd').onclick=sor;yavas(el('dvd'),3000);el('cik').onclick=ana;nabizAc();}
function katSon(){dur();const k=P.katlar[D.kat],p=katPuan(D)[D.kat];if(D.kat+1>=P.katlar.length){D.faz='bitti';kayit();return bitis();}
 D.kat++;D.faz='kapi';if(gorevli())return gorev();kayit();D.ust=1;const y=gz(P.katlar[D.kat]);
 app.innerHTML='<div class="kapi" style="background:'+k.bg+'"><div class="em">'+k.em+' ✅</div><h2>Bunu da başardın!</h2><div class="zor">⭐ '+p[0]+' / '+p[1]+'</div><p>'+k.son+'</p></div>'+'<div class="acik" style="text-align:center"><b>Üçünüzün yıldızı: ⭐ '+takim()+'</b></div>'+ipucu(D.kat-1)+(k.mola?'<div class="acik" style="text-align:center">🥤 <b>Mola!</b><br>Su iç, biraz dolaş. Kaldığın yer saklandı.</div>':'')+'<button class="btn big" id="yk">'+'Sıradaki bölüm: '+y.em+' '+y.ad+' ⬆'+'</button><div class="card" style="margin-top:14px"><div id="oda">'+odaHTML()+'</div></div>';el('yk').onclick=kapi;if(MOD==='final'&&yoAcik()){el('yk').remove();return salon();}nabizAc();}
/* bitiş: rekor yalnız bu cihazda. Finalde erken zirve seçilirse sürpriz yine gösterilir */
function bitis(){if(MOD==='kule'&&(D.ders||1)<7)return ders(7,bitis);dur();if(MOD==='final'){D.faz='bitti';if(!yoAcik())sahne('tepe');yaz('zirve_'+ODA,1);}D.faz='bitti';const s=D.res.filter(r=>r.o).length,rk='rekor'+SR+'_'+MOD+'_'+W,eski=oku(rk,null),K=MOD==='kule',kc=K&&KACTI&&katPuan(D)[6][1]<P.katlar[6].s.length;
 if(!D.say){D.say=1;D.rek=eski===null?'':s>eski?'🏅 Yeni rekor! Geçen sefer '+eski+', bu sefer '+s+'.':'🏅 Rekorun: '+eski+' yıldız.';if(eski===null||s>eski)yaz(rk,s);}kayit();
 app.innerHTML='<h1>'+(K?(kc?(hasan()?'🐉💨 Topuk Hasan kaçtı!':'👂 Yukarıdan sesler geliyor…'):'🏰 7 katın hepsini çıktın!'):BEKCI.em+' ZİRVEDESİN! 🏆')+'</h1>'+(K?'':'<div class="kapi" style="background:'+TEPE.bg+'"><span class="bekci"><img src="'+BEKCI.resim+'" alt=""></span><p>'+ejd('Ejderhanın bile korktuğu patron: ')+BEKCI.ad+'! '+TEPE.son+'</p></div>')+'<div class="res">⭐ '+s+'</div>'+(K?'':'<div id="sonv"></div>')+'<div class="card" style="text-align:center;font-size:21px;font-weight:700;line-height:1.45">'+(K?(kc?(hasan()?'Kapıyı açık bırakmış. Şimdi sıra finalde!':'ÇIT… ÇATIR… Ejderha kapıda titriyor! Baba başlatınca ne olduğunu hep birlikte göreceğiz.'):'Ejderhayı bile aştın. Akşam finalde buluşuyoruz!'):'Yorulduk ama başardık! Üçünüz birlikte ⭐ '+takim()+' yıldız topladınız.')+(D.rek?'<br>'+D.rek:'')+'</div>'+(K?((D.kart||0)<7?'<div class="acik" style="text-align:center"><b>Son sır kartı!</b></div>'+kartHTML():'<div class="ipucu"><b>🔍 Zirvenin sırrı</b>'+resimHTML(7,0)+'<ol>'+IPUCU.kule.map(x=>'<li>'+ejd(x)+'</li>').join('')+'</ol>Sence tepede kim var?</div>')+'<div class="gorevler"><div class="gkart on"><small>🎯 Akşama kadar</small><span>'+GOREV[6].em+'</span><b>'+GOREV[6].ad+'</b>'+GOREV[6].ne+'</div></div>':'')+'<div class="card" style="margin-top:14px"><div class="lbl">Kulede kimler var?</div><div id="oda">'+odaHTML()+'</div></div>'+(K||s===D.res.length?'':'<button class="btn" id="yan" style="width:100%;margin-bottom:10px">🔍 Kaçırdıklarıma bak</button>')+'<button class="btn big" id="cik">🏠 Kuleye dön</button>';if(el('yan'))el('yan').onclick=()=>anlat(kacan(0,D.res.length,5),0,bitis);
 el('cik').onclick=ana;if(el('kart'))kartBagla(7,()=>{});sonCiz();nabizAc();}
/* ---------- karşılama: fragman herkese açık, kule kapısı kilitli ---------- */
/* şifre bir cihazda girilince oda kaydına (p/kilit_baba) yazılır; aynı linki açan bütün cihazlarda kapı açılır */
const KILIT='2de3589dccfb8f530b30604e39708f335a0f44cab457d734852d2dcbcc2fcdc7';let FR=0;
const kapiAcik=()=>!!oku('kilit_'+ODA,0);
async function kilitBak(){if(kapiAcik())return;try{const j=await al('kilit_baba');if(j&&j.ac){yaz('kilit_'+ODA,1);kapiCiz();}}catch(e){}}
async function kilitYaz(){for(let i=0;i<4;i++){try{const r=await istek('/p/kilit_baba',{method:'PATCH',body:JSON.stringify({fields:{j:{stringValue:'{"m":"kilit","ac":1}'},u:{timestampValue:new Date().toISOString()},gar:{integerValue:'0'},garp:{integerValue:'0'},t:{integerValue:'0'}}})});if(r.ok)return true;}catch(e){}await new Promise(z=>setTimeout(z,1500));}return false;}
function kapiCiz(){const k=el('kkapi');if(!k)return;const A=kapiAcik();
 k.innerHTML='<h2>'+(A?'Şifreni yaz, kuleye gir!':'🔒 Kapıyı Baba açacak!')+'</h2><input id="tpw" class="sfr" type="text" inputmode="numeric" autocomplete="off" placeholder="Şifre"><button class="btn big" id="tgo">'+(A?'Gir ⬆':'🔑 Kapıyı aç')+'</button><div class="note" id="tmsg"></div>';
 const dene=async()=>{const h=await ozet(el('tpw').value),y=h===KILIT,w=y?'baba':Object.keys(KIM).find(x=>KIM[x]===h);if(!w||(!y&&!kapiAcik())){el('tmsg').textContent=w?'Kapı henüz kapalı. Birazdan açılacak!':'Bu şifre uymadı. Bir daha dene.';return;}
  if(!kapiAcik()){el('tmsg').textContent='Kapı açılıyor…';if(!await kilitYaz()){el('tmsg').textContent='📶 İnternet zayıf, bir daha dene.';return;}yaz('kilit_'+ODA,1);}
  if(y)yaz('yon_'+ODA,1);yaz('ben_'+ODA,w);sec(w,1);};
 el('tgo').onclick=dene;el('tpw').onkeydown=e=>{if(e.key==='Enter')dene();};}
/* fragman: tam ekran örtüde oynar. Tarayıcı sesli başlatmazsa sessiz başlar, "Sesi aç" baştan sesli oynatır */
/* final videoları, oyuncu başına bir kez: sahne1 = final kapısı açılınca, tepe = son yarışın kapısı açılınca. Dosya yoksa doğrudan yarış */
async function sahne(ad){const k='sh_'+ad+'_'+ODA+'_'+W,w=W;if(oku(k,0)||FR)return;const f=ad+'.mp4?v='+(window.KSURUM||'');try{const r=await fetch(f,{method:'HEAD'});if(!r.ok||!/video/.test(r.headers.get('content-type')||''))return;}catch(e){return;}if(FR||W!==w||!D||!/^(kapi|bitti)$/.test(D.faz))return;fragman(f,()=>yaz(k,1));}
function fragman(dos,oynadi){if(FR)return;FR=1;if(!dos)yaz('fr_'+ODA,1);const o=document.createElement('div');o.className='sinema';o.innerHTML='<video id="fv" src="'+(dos||'fragman.mp4')+'"'+(dos?'':' poster="fragman.jpg"')+' playsinline webkit-playsinline preload="auto"></video><button class="kpt" id="fk" aria-label="Kapat"'+(dos?' style="width:auto;border-radius:999px;padding:0 20px"':'')+'>'+(dos?'Geç ➡':'✕')+'</button><button class="ses" id="fs" style="display:none">🔊 Sesi aç</button>';document.body.appendChild(o);
 const v=el('fv'),s=el('fs'),kapat=()=>{v.pause();o.remove();FR=0;};el('fk').onclick=kapat;v.onended=kapat;v.onerror=()=>{if(dos)kapat();};if(oynadi)v.onplaying=oynadi;
 const bastan=()=>{s.style.display='none';v.muted=false;v.currentTime=0;v.play().catch(()=>{s.style.display='';});};s.onclick=bastan;
 v.play().catch(()=>{if(!FR||!v.isConnected)return;if(dos){s.textContent='▶ İzle';s.style.display='';return;}v.muted=true;s.textContent='🔊 Sesi aç';s.style.display='';v.play().catch(()=>{s.textContent='▶ Fragmanı izle';});});}
function karsila(){dur();document.body.classList.remove('kid');D=null;W=null;
 app.innerHTML='<div class="karsi"><button class="kapak" id="izle" aria-label="Fragmanı izle"><img src="fragman.jpg" alt="Çılgın Kule"><span>▶ Fragman</span></button><div class="kapi" id="kkapi" style="background:#2B2440;color:#FFF3D6"></div></div>';
 el('izle').onclick=()=>fragman();kapiCiz();if(!HEP.length)esitle();kilitBak();let n=0;nabiz=setInterval(()=>{if(FR||document.hidden)return;kilitBak();if(++n%3===0)surumBak();},8000);if(!oku('fr_'+ODA,0))fragman();}
/* oda: linkteki oda; linkte yoksa hep evin odası, böylece üç cihaz ayrı odaya düşmez */
async function basla(){ODA=odaNorm(new URLSearchParams(location.search).get('oda'))||EV;yaz('oda',ODA);try{history.replaceState(null,'',location.pathname+'?oda='+ODA);}catch(e){}modSec('kule');
 let don=null;try{don=JSON.parse(sessionStorage.getItem('kule_don'));sessionStorage.removeItem('kule_don');}catch(e){}if(don&&PLAN[don[0]]&&OY[don[1]]){if(don[2])return sec(don[1],1);modSec(don[0]);return sec(don[1]);}
 if(kapiAcik()&&OY[oku('ben_'+ODA,'')])giris();else karsila();}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&nabiz){if(el('kkapi'))kilitBak();else esitle();}});basla();
window.__kule={PLAN,G:()=>G,D:()=>D,L:()=>LISTE,H:()=>HEP,git:x=>{D=x;kayit();ana();},AG,soru,ac:()=>{yaz('kilit_'+ODA,1);giris();}};
