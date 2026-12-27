/* Dedektif Yıldızı ortak kasası: Bulmaca Düellosu, Dedektif Madeni, Canavar Kamyon ve Akıllı Araba Kupası
   aynı kaydı okur. Kayıt anahtarı 'bd_maden' (BD1 yedek koduna kendiliğinden girer) + 'bd_maden_yedek'.
   Kural: kazanılan hiçbir şey kaybolmaz. Sayaçlar yalnız artar (kazanılan / harcanan ayrı tutulur),
   açılan şeyler yalnız eklenir. İki kayıt birleşince her sayacın büyüğü, her listenin birleşimi alınır. */
(function(root){
'use strict';
var A='bd_maden',AY='bd_maden_yedek';
var GUNLUK_OYUN=12;   /* günde bu kadar oyun yıldız kazandırır */
var MOLA_HER=3;       /* her 3 oyunda bir mola */
var MOLA_DK=10;       /* mola süresi (dakika) */
var DUSUN_SN=3;       /* bu kadar düşünülmüş doğru cevap yıldız kazandırır */
var GOREV_N=2, GOREV_ODUL=3, MOLA_ODUL=2;

var TNAME={penalty:'Penaltı',keeper:'Kaleci',chess:'Satranç',pattern:'Örüntü',matrix:'Tablo',analogy:'İlişki',odd:'Farklı Olan',shadow:'Gölge',rotation:'Döndürme',code:'Şifre',memory:'Hafıza',stroop:'Renk Tuzağı',assoc:'Eşleştir',piece:'Parça',mirror:'Ayna',top:'Kuş Bakışı',fold:'Kâğıt Katlama',scale:'Terazi',count:'Say Bakalım',overlay:'Üst Üste',whole:'Birleştir',group:'Grupla',sym:'Simetri',order:'Sıralama'};

/* Maden alanları: altınla açılır, gün şartı var (her gün yeni bir şey) */
var ALANLAR=[
 {id:'cayir',ad:'Çayır',ik:'🌿',fiyat:0,gun:1,hp:1,deger:1,patron:220,mz:'demir',zemin:'#B7D9A0',zemin2:'#A5CC8C',kaya:'#9E9E9E',fosil:'🦖',fosilAd:'Dinozor'},
 {id:'col',ad:'Çöl',ik:'🏜️',fiyat:600,gun:2,hp:2,deger:2,patron:520,mz:'bakir',zemin:'#EBD7A8',zemin2:'#E0C890',kaya:'#B08A5A',fosil:'🦕',fosilAd:'Uzun Boyunlu'},
 {id:'buz',ad:'Buz Diyarı',ik:'🧊',fiyat:3000,gun:4,hp:3.5,deger:4,patron:1200,mz:'kristal',zemin:'#DDEEF7',zemin2:'#CCE3F0',kaya:'#8FB3C9',fosil:'🦣',fosilAd:'Mamut'},
 {id:'yanardag',ad:'Yanardağ',ik:'🌋',fiyat:8000,gun:6,hp:6,deger:8,patron:2800,mz:'lav',zemin:'#5D4A44',zemin2:'#54423C',kaya:'#3E3330',fosil:'🐉',fosilAd:'Ejderha'}
];
/* Buldozer geliştirmeleri (altınla) */
var GELISTIR={
 guc:{ad:'Bıçak gücü',ik:'💪',acik:'Kayaları daha hızlı kırar',max:12,taban:50},
 kepce:{ad:'Kepçe',ik:'🪣',acik:'Daha çok taş taşır',max:10,taban:60},
 hiz:{ad:'Motor',ik:'⚙️',acik:'Daha hızlı gider',max:8,taban:75},
 depo:{ad:'Yakıt deposu',ik:'⛽',acik:'1 🌟 daha uzun yakıt olur',max:8,taban:100},
 miknatis:{ad:'Mıknatıs',ik:'🧲',acik:'Taşları uzaktan çeker',max:6,taban:90}
};
function gelistirFiyat(k,lv){var g=GELISTIR[k];return Math.round(g.taban*Math.pow(1.7,lv));}
/* Taş (💎) dükkânı: öbür oyunlara katkı. gun = kaçıncı gün açılır. */
var ESYA=[
 {id:'a_nitro1',oyun:'araba',ad:'Nitro Tankı',acik:'Araba yarışına her zaman +1 🚀 nitroyla başla',fiyat:15,gun:1,ik:'🚀'},
 {id:'k_dozer',oyun:'kamyon',ad:'Buldozer Kamyon',acik:'Canavar Kamyon\'da sarı buldozer kamyon',fiyat:25,gun:1,ik:'🚜'},
 {id:'a_kepce',oyun:'araba',ad:'Kepçe Sarısı',acik:'Akıllı Araba Kupası\'nda sarı-siyah araba',fiyat:30,gun:2,ik:'🚗'},
 {id:'m_altin',oyun:'madeni',ad:'Altın Buldozer',acik:'Buldozerin altın rengi olur',fiyat:35,gun:3,ik:'✨'},
 {id:'k_elmas',oyun:'kamyon',ad:'Elmas Kamyon',acik:'Canavar Kamyon\'da mor elmas desenli kamyon',fiyat:40,gun:3,ik:'💎'},
 {id:'a_nitro2',oyun:'araba',ad:'Büyük Nitro Tankı',acik:'Yarışa +2 🚀 nitroyla başla',fiyat:45,gun:4,ik:'🚀',ister:'a_nitro1'},
 {id:'a_buz',oyun:'araba',ad:'Buz Kristali',acik:'Akıllı Araba Kupası\'nda buz mavisi araba',fiyat:45,gun:5,ik:'❄️'},
 {id:'k_lav',oyun:'kamyon',ad:'Lav Kamyonu',acik:'Canavar Kamyon\'da turuncu-siyah kamyon',fiyat:55,gun:6,ik:'🌋'},
 {id:'k_alevtank',oyun:'kamyon',ad:'Alevli Siyah Tank',acik:'Haftanın büyük ödülü! Canavar Kamyon\'da alev desenli siyah tank',fiyat:100,gun:7,ik:'🔥',buyuk:1},
 {id:'m_mega',oyun:'madeni',ad:'Mega Dozer',acik:'Kocaman buldozer: bıçağı daha geniş',fiyat:75,gun:8,ik:'🏗️'},
 {id:'a_elmas',oyun:'araba',ad:'Elmas Araba',acik:'Akıllı Araba Kupası\'nda pırıl pırıl araba',fiyat:75,gun:9,ik:'💠'},
 {id:'k_ejder',oyun:'kamyon',ad:'Ejderha Kamyon',acik:'Canavar Kamyon\'da yeşil pullu kamyon',fiyat:88,gun:10,ik:'🐲'}
,
 /* Yalnız gerçek dünya görevinden gelen 🗝️ anahtarla açılır (tablette kazanılamaz) */
 {id:'m_kristal',oyun:'madeni',ad:'Kristal Buldozer',acik:'Işıl ışıl kristal buldozer. Yalnız gerçek görevle!',anahtar:1,gun:1,ik:'🔷'},
 {id:'k_dedektif',oyun:'kamyon',ad:'Dedektif Kamyonu',acik:'Canavar Kamyon\'da büyüteç desenli kamyon',anahtar:1,gun:1,ik:'🔍'},
 {id:'a_ajan',oyun:'araba',ad:'Gece Ajanı',acik:'Akıllı Araba Kupası\'nda gece mavisi ajan arabası',anahtar:1,gun:1,ik:'🕶️'},
 {id:'m_turbo',oyun:'madeni',ad:'Turbo Bıçak',acik:'Buldozerin bıçağı kalıcı olarak %50 daha güçlü',anahtar:1,gun:1,ik:'⚡'}];

/* Malzemeler: her alanın kendi malzemesi kayalardan çıkar */
var MALZEME={demir:{ad:'Demir',ik:'🔩'},bakir:{ad:'Bakır',ik:'🟠'},kristal:{ad:'Kristal',ik:'🔷'},lav:{ad:'Lav taşı',ik:'🔥'}};
/* Dedektif Atölyesi: kendi makineni parça parça kur. Her parça bir bulmaca türüne bağlı:
   o türde dikkatli doğru cevap sayısı (tc) yetmeden parça takılamaz. 3 kademe: bronz, gümüş, altın. */
var PARCA={
 sasi:{ad:'Şasi',ik:'🧱',tip:'pattern',etki:'guc',acik:'Daha sağlam gövde, bıçak daha güçlü'},
 motor:{ad:'Motor',ik:'⚙️',tip:'rotation',etki:'hiz',acik:'Daha hızlı gider'},
 palet:{ad:'Paletler',ik:'⛓️',tip:'mirror',etki:'hiz',acik:'Kayalara takılmadan döner'},
 kepce:{ad:'Dev Kepçe',ik:'🪣',tip:'fold',etki:'kap',acik:'Çok daha fazla taşır'},
 kabin:{ad:'Kabin',ik:'🪟',tip:'matrix',etki:'yakit',acik:'Yakıtı daha az harcar'},
 isik:{ad:'Farlar',ik:'💡',tip:'shadow',etki:'mik',acik:'Uzaktaki taşları görür, çeker'},
 egzoz:{ad:'Egzoz',ik:'💨',tip:'code',etki:'guc',acik:'Motoru güçlendirir'},
 boya:{ad:'Boya',ik:'🎨',tip:'memory',etki:'boya',acik:'Makinene parlak yarış şeridi takar'}
};
var KADEME=[{ad:'Bronz',renk:'#CD7F32',tc:3,altin:150,mz:[['demir',4]]},{ad:'Gümüş',renk:'#B0BEC5',tc:10,altin:700,mz:[['demir',8],['bakir',6]]},{ad:'Altın',renk:'#FFC107',tc:25,altin:2500,mz:[['bakir',10],['kristal',8],['lav',4]]}];
/* Gerçek dünya görevleri: ebeveyn onaylar, 🗝️ anahtar verir (günde en çok 2) */
var GERCEK=[
 {id:'kagit',ad:'Kâğıt Katlama Dedektifi',ik:'📄',acik:'Bir kâğıdı ikiye katla, makasla küçük bir delik aç. Açmadan önce deliklerin nerede olacağını söyle, sonra aç ve bak!'},
 {id:'esya',ad:'Kayıp Eşya Dedektifi',ik:'🧸',acik:'Masaya 6 eşya dizin. Gözünü kapat, bir büyük birinin yerini değiştirsin. Hangisi değişti, bul!'},
 {id:'golge',ad:'Gölge Dedektifi',ik:'🔦',acik:'El feneriyle bir oyuncağın gölgesini duvara düşür. Oyuncağı çevirmeden önce gölgenin nasıl olacağını tahmin et.'},
 {id:'sira',ad:'Sıra Dedektifi',ik:'🧩',acik:'Bir büyük renkli eşyalarla bir sıra yapsın (kırmızı, mavi, kırmızı, mavi...). Sıradakini sen koy!'},
 {id:'ayna',ad:'Ayna Dedektifi',ik:'🪞',acik:'Aynanın karşısında sağ elini kaldır. Aynadaki çocuk hangi elini kaldırdı? Sonra bir kelime yaz, aynada nasıl görünür?'}
];
var GERCEK_GUN=2;
function pad(n){return (n<10?'0':'')+n;}
function gun(d){d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function gunNo(s){var p=String(s||'').split('-').map(Number);if(p.length!==3||p.some(function(x){return !(x===x);}))return 0;return Math.round(Date.UTC(p[0],p[1]-1,p[2])/864e5);}
function num(x){x=Number(x);return x===x&&isFinite(x)&&x>0?x:0;}
function bos(){return {v:1,ilk:'',y:0,yh:0,fe:0,fu:0,al:0,ah:0,te:0,th:0,lv:{},alan:['cayir'],ac:[],kol:{},kat:{},yuk:{a:0,t:0,n:0},yukT:0,g:{},son:[],rek:{},mz:{},mh:{},tc:{},pr:{},pd:{},gr:[]};}
function bosGun(d){return {d:d,o:0,k:0,s:0,m:0,b:0,gv:null,gn:0,gb:0,ad:null,adV:0};}
function uniq(a){var o=[];(a||[]).forEach(function(x){if(typeof x==='string'&&o.indexOf(x)<0)o.push(x);});return o.sort();}
function maxObj(a,b){var o={};[a||{},b||{}].forEach(function(s){Object.keys(s).forEach(function(k){var v=num(s[k]);if(!(k in o)||v>o[k])o[k]=v;});});var r={};Object.keys(o).sort().forEach(function(k){r[k]=o[k];});return r;}
function birlestir(a,b){
 a=Object.assign(bos(),a||{});b=Object.assign(bos(),b||{});var o=bos();
 ['y','yh','fe','fu','al','ah','te','th'].forEach(function(k){o[k]=Math.max(num(a[k]),num(b[k]));});
 o.ilk=[a.ilk,b.ilk].filter(function(x){return gunNo(x)>0;}).sort(function(x,y){return gunNo(x)-gunNo(y);})[0]||'';
 o.lv=maxObj(a.lv,b.lv);o.kat=maxObj(a.kat,b.kat);o.rek=maxObj(a.rek,b.rek);
 o.mz=maxObj(a.mz,b.mz);o.mh=maxObj(a.mh,b.mh);o.tc=maxObj(a.tc,b.tc);o.pr=maxObj(a.pr,b.pr);o.pd=maxObj(a.pd,b.pd);
 var grm={};[].concat(a.gr||[],b.gr||[]).forEach(function(x){if(x&&x.d&&x.id)grm[x.d+'|'+x.id]={d:x.d,id:x.id};});o.gr=Object.keys(grm).sort().map(function(q){return grm[q];});
 o.alan=uniq(['cayir'].concat(a.alan,b.alan));o.ac=uniq([].concat(a.ac,b.ac));
 o.kol={};[a.kol||{},b.kol||{}].forEach(function(s){Object.keys(s).forEach(function(k){o.kol[k]=(o.kol[k]||[]).concat(s[k]||[]).filter(function(x,i,arr){return typeof x==='number'&&arr.indexOf(x)===i;}).sort();});});
 /* kepçedeki yük: daha yeni kaydın yükü */
 var yb=num(b.yukT)>=num(a.yukT)?b:a;o.yuk={a:num((yb.yuk||{}).a),t:num((yb.yuk||{}).t),n:num((yb.yuk||{}).n)};o.yukT=num(yb.yukT);
 /* günlük: aynı günse büyük değerler, değilse daha yeni gün */
 var ga=a.g&&a.g.d?a.g:null,gb=b.g&&b.g.d?b.g:null;
 if(ga&&gb&&ga.d===gb.d){var g=bosGun(ga.d);['o','k','s','m','b','gn','gb','adV'].forEach(function(k){g[k]=Math.max(num(ga[k]),num(gb[k]));});
  if(num(ga.s)!==num(gb.s)){g.s=num(ga.o)>=num(gb.o)?num(ga.s):num(gb.s);} /* moladan sonraki sayaç: çok oynananınki */
  g.gv=ga.gv||gb.gv;g.ad=ga.ad||gb.ad;o.g=g;}
 else o.g=Object.assign(bosGun(''),(ga&&gb?(gunNo(ga.d)>=gunNo(gb.d)?ga:gb):(ga||gb))||{});
 o.son=[].concat(a.son||[],b.son||[]).filter(function(x){return x&&x.ts;}).sort(function(x,y){return x.ts-y.ts;}).filter(function(x,i,arr){return !i||arr[i-1].ts!==x.ts||arr[i-1].n!==x.n;}).slice(-40);
 return o;
}
/* hesaplar */
function yildiz(k){return Math.max(0,num(k.y)-num(k.yh));}
function yakit(k){return Math.max(0,num(k.fe)-num(k.fu));}
function altin(k){return Math.max(0,num(k.al)-num(k.ah));}
function tas(k){return Math.max(0,num(k.te)-num(k.th));}
function lv(k,n){return num((k.lv||{})[n]);}
function yakitOrani(k){return 10+2*lv(k,'depo');} /* 1 🌟 = kaç saniye sürüş */
function kacinciGun(k,d){if(!k.ilk)return 1;return Math.max(1,gunNo(gun(d))-gunNo(k.ilk)+1);}
function gunHazir(k,d){d=d||new Date();var t=gun(d);if(!k.ilk)k.ilk=t;if(!k.g||k.g.d!==t){var eski=k.g||{};k.g=bosGun(t);/* mola gece yarısını geçerse devam etsin */if(num(eski.m)>d.getTime())k.g.m=eski.m;}return k;}

/* Zayıf tür = altın damar: son kayıtlarda en az 5 kez sorulmuş, doğru oranı en düşük tür.
   Gün içinde değişmez (gün başında bir kez seçilir). log: Bulmaca bd_log[oyuncu] dizisi */
function damarSec(log,ded){
 var s={};(log||[]).slice(-400).forEach(function(r){if(!r||r.sk||!r.ty)return;var x=s[r.ty]=s[r.ty]||[0,0];x[1]++;if(r.ok)x[0]++;});
 (ded||[]).slice(-200).forEach(function(r){if(!r||!r.ty)return;var x=s[r.ty]=s[r.ty]||[0,0];x[1]++;if(r.ok)x[0]++;});
 var en=null;Object.keys(s).forEach(function(t){var x=s[t];if(x[1]<5||!TNAME[t])return;var p=x[0]/x[1];if(p>=0.9)return;if(!en||p<en.p||(p===en.p&&t<en.t))en={t:t,p:p};});
 return en?en.t:null;
}
function damar(k,log,ded,d){gunHazir(k,d);if(!k.g.ad){k.g.ad=damarSec(log,ded);k.g.adV=1;if(k.g.ad)k.g.gv={tip:k.g.ad,n:0};}return k.g.ad;}

/* Doğru cevap ödülü. o={ok,sn,tip,tur:'cevap'|'dedektif'|'tekrar',hafiza} → {n, neden, altin, gorev} */
function cevapOdul(k,o,d){
 d=d||new Date();gunHazir(k,d);var r={n:0,neden:'',damar:false,gorev:0};
 if(!o||!o.ok){r.neden='yanlis';return r;}
 if(num(k.g.m)>d.getTime()){r.neden='mola';return r;}
 if(num(k.g.o)>=GUNLUK_OYUN){r.neden='sinir';return r;}
 if(o.tur==='tekrar')r.n=2;
 else if(o.hafiza||num(o.sn)>=DUSUN_SN)r.n=1;
 else{r.neden='hizli';return r;}
 if(o.tur!=='tekrar'&&k.g.ad&&o.tip===k.g.ad){r.n*=2;r.damar=true;}
 var gv=k.g.gv;if(gv&&o.tip===gv.tip&&!k.g.gb){gv.n=num(gv.n)+1;if(gv.n>=GOREV_N){k.g.gb=1;r.gorev=GOREV_ODUL;}}
 if(o.tip){k.tc=k.tc||{};k.tc[o.tip]=num(k.tc[o.tip])+1;}
 var top=r.n+r.gorev;k.y=num(k.y)+top;k.g.k=num(k.g.k)+top;
 k.son=(k.son||[]).concat([{ts:d.getTime(),n:top,t:o.tip||'',w:o.tur||''}]).slice(-40);
 return r;
}
/* Oyun bitti: günlük sayaç, mola, moladan dönüş hediyesi. → {mola, bonus, sinir, kalan} */
function oyunBitti(k,d){
 d=d||new Date();gunHazir(k,d);var g=k.g,r={mola:false,bonus:0,sinir:false};
 if(g.b&&num(g.m)<=d.getTime()){g.b=0;if(num(g.o)<GUNLUK_OYUN){r.bonus=MOLA_ODUL;k.y=num(k.y)+MOLA_ODUL;g.k=num(g.k)+MOLA_ODUL;}}
 g.o=num(g.o)+1;g.s=num(g.s)+1;
 if(g.s>=MOLA_HER){g.s=0;g.m=d.getTime()+MOLA_DK*60000;g.b=1;r.mola=true;}
 r.sinir=g.o>=GUNLUK_OYUN;r.kalan=Math.max(0,GUNLUK_OYUN-g.o);return r;
}
function molaKalan(k,d){d=d||new Date();var m=num(k.g&&k.g.m);return Math.max(0,m-d.getTime());}
function molaBitir(k){if(k.g)k.g.m=0;}

/* Madende: biriken yıldızları yakıta çevir */
function yakitDoldur(k){var n=yildiz(k);if(!n)return 0;k.fe=num(k.fe)+n*yakitOrani(k);k.yh=num(k.yh)+n;return n;}
function yakitHarca(k,sn){var v=Math.min(yakit(k),num(sn));k.fu=num(k.fu)+v;return v;}
function bosalt(k){var y=k.yuk||{a:0,t:0};var r={a:num(y.a),t:num(y.t)};k.al=num(k.al)+r.a;k.te=num(k.te)+r.t;k.yuk={a:0,t:0,n:0};k.yukT=Date.now();return r;}
function gelistir(k,n,d){var l=lv(k,n);var g=GELISTIR[n];if(!g||l>=g.max)return false;var f=gelistirFiyat(n,l);if(altin(k)<f)return false;k.ah=num(k.ah)+f;k.lv[n]=l+1;return true;}
function alanAcik(k,id){return (k.alan||[]).indexOf(id)>=0;}
function alanDurum(k,a,d){if(alanAcik(k,a.id))return 'acik';var ix=ALANLAR.indexOf(a);if(ix>0&&patronSay(k,ALANLAR[ix-1].id)<1)return 'patron';if(kacinciGun(k,d)<a.gun)return 'gun';if(altin(k)<a.fiyat)return 'altin';return 'alinir';}
function alanAc(k,id,d){var a=ALANLAR.filter(function(x){return x.id===id;})[0];if(!a||alanDurum(k,a,d)!=='alinir')return false;k.ah=num(k.ah)+a.fiyat;k.alan=uniq(k.alan.concat([id]));return true;}
function esyaVar(k,id){return (k.ac||[]).indexOf(id)>=0;}
function esyaDurum(k,e,d){if(esyaVar(k,e.id))return 'var';if(e.anahtar)return anahtar(k)>=1?'alinir':'anahtar';if(kacinciGun(k,d)<e.gun)return 'gun';if(e.ister&&!esyaVar(k,e.ister))return 'ister';if(tas(k)<e.fiyat)return 'tas';return 'alinir';}
function esyaAl(k,id,d){var e=ESYA.filter(function(x){return x.id===id;})[0];if(!e||esyaDurum(k,e,d)!=='alinir')return false;if(!e.anahtar)k.th=num(k.th)+e.fiyat;k.ac=uniq(k.ac.concat([id]));return true;}
function bugunAcilan(k,d){var n=kacinciGun(k,d);return ESYA.filter(function(e){return e.gun===n;}).concat(ALANLAR.filter(function(a){return a.gun===n&&a.gun>1;}));}
function yarinAcilan(k,d){var n=kacinciGun(k,d)+1;return ESYA.filter(function(e){return e.gun===n;}).length+ALANLAR.filter(function(a){return a.gun===n;}).length;}
function fosilEkle(k,alan,parca){var a=(k.kol[alan]||[]);if(a.indexOf(parca)>=0)return false;k.kol[alan]=a.concat([parca]).sort();if(k.kol[alan].length===6){k.te=num(k.te)+15;}return true;}

/* patron kaya: alan başına toplam hasar (pd) yalnız artar; kaçıncı patronda olunduğu ondan hesaplanır */
function patronHp(a,n){return Math.round(a.patron*(1+0.6*n));}
function patronDurum(k,id){var a=ALANLAR.filter(function(x){return x.id===id;})[0];var D=num((k.pd||{})[id]),n=0;while(D>=patronHp(a,n)){D-=patronHp(a,n);n++;if(n>500)break;}return {n:n,hasar:D,hp:patronHp(a,n)};}
function patronSay(k,id){return patronDurum(k,id).n;}
function patronVur(k,id,v){k.pd=k.pd||{};var once=patronSay(k,id);k.pd[id]=num(k.pd[id])+num(v);return patronSay(k,id)-once;}
/* malzeme */
function malzeme(k,m){return Math.max(0,num((k.mz||{})[m])-num((k.mh||{})[m]));}
function malzemeEkle(k,m,n){k.mz=k.mz||{};k.mz[m]=num(k.mz[m])+num(n);}
/* atölye */
function parca(k,s){return num((k.pr||{})[s]);}
function parcaDurum(k,s){var P=PARCA[s],l=parca(k,s);if(l>=KADEME.length)return {d:'tam'};var kd=KADEME[l],r={d:'alinir',kd:kd,l:l,eksik:[]};
 var tc=num((k.tc||{})[P.tip]);if(tc<kd.tc)r.eksik.push({tur:'tc',var:tc,ist:kd.tc});
 if(altin(k)<kd.altin)r.eksik.push({tur:'altin',var:Math.floor(altin(k)),ist:kd.altin});
 kd.mz.forEach(function(x){var v=malzeme(k,x[0]);if(v<x[1])r.eksik.push({tur:'mz',m:x[0],var:v,ist:x[1]});});
 if(r.eksik.length)r.d='eksik';return r;}
function parcaTak(k,s){var r=parcaDurum(k,s);if(r.d!=='alinir')return false;var kd=r.kd;k.ah=num(k.ah)+kd.altin;k.mh=k.mh||{};kd.mz.forEach(function(x){k.mh[x[0]]=num(k.mh[x[0]])+x[1];});k.pr=k.pr||{};k.pr[s]=r.l+1;return true;}
function makine(k){var t={guc:1,hiz:0,kap:0,yakit:1,mik:0};Object.keys(PARCA).forEach(function(s){var l=parca(k,s),e=PARCA[s].etki;if(!l)return;
  if(e==='guc')t.guc*=1+0.25*l;else if(e==='hiz')t.hiz+=12*l;else if(e==='kap')t.kap+=4*l;else if(e==='yakit')t.yakit*=1-0.1*l;else if(e==='mik')t.mik+=12*l;});
 if(esyaVar(k,'m_turbo'))t.guc*=1.5;return t;}
/* gerçek görev ve anahtar */
function anahtar(k){var kul=ESYA.filter(function(e){return e.anahtar&&esyaVar(k,e.id);}).length;return Math.max(0,(k.gr||[]).length-kul);}
function gercekBugun(k,d){var t=gun(d);return (k.gr||[]).filter(function(x){return x.d===t;}).length;}
function gercekEkle(k,id,d){var t=gun(d);if(gercekBugun(k,d)>=GERCEK_GUN)return false;if((k.gr||[]).some(function(x){return x.d===t&&x.id===id;}))return false;k.gr=(k.gr||[]).concat([{d:t,id:id}]);return true;}

/* depolama (tarayıcı) */
/* DY.onek: ana sayfa, seçili oyuncu Baba iken onun kaydını okutur ('baba_'). Oyun sayfalarında bunu ortak/oyuncu.js yapar, burada boş kalır. */
function an(k){return (DY.onek?DY.onek():'')+k;}
function oku(){var a=null,b=null;try{a=JSON.parse(localStorage.getItem(an(A))||'null');}catch(e){}try{b=JSON.parse(localStorage.getItem(an(AY))||'null');}catch(e){}return birlestir(a,b);}
function yaz(k){try{var m=birlestir(oku(),k);/* önce eski kayıtla birleştir: hiçbir şey geri gitmez */
 /* gün içi değerler (mola bitirme, yük) birleştirmede eskiye dönmesin diye k'nin kendisini esas al */
 m.g=k.g;m.yuk=k.yuk;m.yukT=k.yukT;var s=JSON.stringify(m);localStorage.setItem(an(A),s);localStorage.setItem(an(AY),s);return m;}catch(e){return k;}}
function degistir(fn){var k=oku();var r=fn(k);yaz(k);return r;}

var DY={A:A,AY:AY,GUNLUK_OYUN:GUNLUK_OYUN,MOLA_HER:MOLA_HER,MOLA_DK:MOLA_DK,DUSUN_SN:DUSUN_SN,GOREV_N:GOREV_N,GOREV_ODUL:GOREV_ODUL,MOLA_ODUL:MOLA_ODUL,
 TNAME:TNAME,ALANLAR:ALANLAR,GELISTIR:GELISTIR,ESYA:ESYA,gelistirFiyat:gelistirFiyat,gun:gun,gunNo:gunNo,bos:bos,birlestir:birlestir,
 yildiz:yildiz,yakit:yakit,altin:altin,tas:tas,lv:lv,yakitOrani:yakitOrani,kacinciGun:kacinciGun,gunHazir:gunHazir,damarSec:damarSec,damar:damar,
 cevapOdul:cevapOdul,oyunBitti:oyunBitti,molaKalan:molaKalan,molaBitir:molaBitir,yakitDoldur:yakitDoldur,yakitHarca:yakitHarca,bosalt:bosalt,
 gelistir:gelistir,alanAcik:alanAcik,alanDurum:alanDurum,alanAc:alanAc,esyaVar:esyaVar,esyaDurum:esyaDurum,esyaAl:esyaAl,bugunAcilan:bugunAcilan,yarinAcilan:yarinAcilan,fosilEkle:fosilEkle,
 oku:oku,yaz:yaz,degistir:degistir,
 MALZEME:MALZEME,PARCA:PARCA,KADEME:KADEME,GERCEK:GERCEK,GERCEK_GUN:GERCEK_GUN,patronHp:patronHp,patronDurum:patronDurum,patronSay:patronSay,patronVur:patronVur,
 malzeme:malzeme,malzemeEkle:malzemeEkle,parca:parca,parcaDurum:parcaDurum,parcaTak:parcaTak,makine:makine,anahtar:anahtar,gercekBugun:gercekBugun,gercekEkle:gercekEkle};

/* ---- Arayüz: mola ekranı (dört oyunda aynı). Yalnız tarayıcıda. ---- */
if(typeof document!=='undefined'){
 var kok=(function(){try{var s=document.currentScript&&document.currentScript.src;return s?s.replace(/[^\/]*$/,''):'';}catch(e){return '';}})();
 DY.kok=kok;
 DY.molaGoster=function(bitince){
  var k=oku();var kal=molaKalan(k);if(!kal)return false;
  if(document.getElementById('dymola'))return true;
  var o=document.createElement('div');o.id='dymola';
  o.style.cssText='position:fixed;inset:0;z-index:9000;background:#FFF8EC;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,sans-serif;color:#4E342E;text-align:center;padding:16px';
  o.innerHTML='<div style="max-width:440px;width:100%"><img src="'+kok+'dokuz.jpg" alt="Dokuz" style="width:150px;height:150px;object-fit:contain"><div style="font-size:26px;font-weight:800;margin:8px 0">Mola zamanı! 💧</div>'+
   '<div style="font-size:20px;line-height:1.5">Dokuz diyor ki: Hadi biraz su içip gel, kollarını sallayıp gerin. Gözlerin de dinlensin.</div>'+
   '<div id="dymsay" style="font-size:44px;font-weight:900;margin:14px 0;color:#2E7D32"></div>'+
   '<div style="font-size:18px;background:#FFF1C9;border-radius:14px;padding:10px">Moladan sonraki ilk oyunda <b>+'+MOLA_ODUL+' 🌟</b> hediye seni bekliyor!</div>'+
   '<button id="dybuyuk" style="margin-top:22px;font-size:14px;background:none;border:1px solid #BCAAA4;color:#8D6E63;border-radius:10px;padding:6px 12px">Büyükler için: molayı bitir</button><div id="dypin" style="margin-top:8px"></div></div>';
  document.body.appendChild(o);
  function say(){var kk=oku();var m=molaKalan(kk);var el=document.getElementById('dymsay');if(!el)return;if(!m){o.remove();clearInterval(t);if(bitince)bitince();return;}
   var s=Math.ceil(m/1000);el.textContent=Math.floor(s/60)+':'+pad(s%60);}
  var t=setInterval(say,1000);say();
  document.getElementById('dybuyuk').onclick=function(){var pin=null;try{pin=JSON.parse(localStorage.getItem('bd_pin')||'null');}catch(e){}
   var p=document.getElementById('dypin');
   if(!pin){p.innerHTML='<button id="dyev" style="font-size:16px;padding:8px 14px;border-radius:10px;border:0;background:#8D6E63;color:#fff">Evet, ben büyüğüm</button>';document.getElementById('dyev').onclick=function(){degistir(molaBitir);say();};return;}
   p.innerHTML='<input id="dypi" type="password" inputmode="numeric" maxlength="4" placeholder="şifre" style="font-size:18px;width:110px;text-align:center;padding:6px;border-radius:8px;border:1px solid #BCAAA4"> <button id="dypo" style="font-size:16px;padding:7px 12px;border-radius:10px;border:0;background:#8D6E63;color:#fff">Bitir</button>';
   var go=function(){var v=String(document.getElementById('dypi').value).replace(/\D/g,'');if(v===String(pin)){degistir(molaBitir);say();}else document.getElementById('dypi').value='';};
   document.getElementById('dypo').onclick=go;document.getElementById('dypi').onkeydown=function(e){if(e.key==='Enter')go();};};
  return true;
 };
}
root.DY=DY;
if(typeof module!=='undefined'&&module.exports)module.exports=DY;
})(typeof window!=='undefined'?window:globalThis);
