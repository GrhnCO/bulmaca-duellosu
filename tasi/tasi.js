/* Bütün oyun kayıtlarını Safari'den ana ekran uygulamasına taşır (ikisinin kaydı ayrıdır).
   Safari tarafı yalnız okur. Uygulama tarafı hiçbir kaydı silmez; farklı olanın üstüne ancak düğmeyle, eskisini saklayarak yazar.
   Kod yalnız panoya gider, hiçbir yere gönderilmez. */
(function(root){
'use strict';
/* Taşınmayanlar: deneme kayıtları ve cihaza özel giriş/gönderme sırası (iki yerde olursa aynı şey iki kez gönderilir). */
var CIHAZ={bdc_fam:1,bdc_vakit:1,bdc_vakit_dn:1,bdc_gonder:1,bdc_surek:1,bdc_logz:1,bdc_kutu:1,bdc_haber:1,bdc_kahvalti:1,bdc_gorev:1,bdc_telsiz:1};   /* bdc_ olup taşınanlar: ayarlar, gönderilmiş sayılanlar, açılmış kutu */
function tasinir(k){return !!k&&k.indexOf('bdtest_')!==0&&k.indexOf('ipdeneme')!==0&&(k.indexOf('bdc_')!==0||CIHAZ[k]===1);}
function topla(L){var o={},i,k;for(i=0;i<L.length;i++){k=L.key(i);if(tasinir(k))o[k]=L.getItem(k);}return o;}
function sagla(s){var h=2166136261,i;for(i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
function b64(u){var s='',i;for(i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s);}
function coz64(t){var s=atob(t),u=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;}
function akit(u,T){return new Response(new Blob([u]).stream().pipeThrough(new T('gzip'))).arrayBuffer().then(function(b){return new Uint8Array(b);});}
function kodla(o){
  var u=new TextEncoder().encode(JSON.stringify(o)),z=typeof CompressionStream==='function';
  return (z?akit(u,CompressionStream):Promise.resolve(u)).then(function(v){var g=b64(v);return 'BDT1'+(z?'g':'r')+'.'+g+'.'+sagla(g);});
}
function coz(t){
  t=String(t||'').replace(/\s+/g,'');
  if(!t)return Promise.reject(new Error('Kopyalanmış bir şey yok. Önce Safari\'de kayıtlarını kopyala.'));
  var m=/^BDT1([gr])\.([A-Za-z0-9+\/=]+)\.([a-z0-9]+)$/.exec(t);
  if(!m||sagla(m[2])!==m[3])return Promise.reject(new Error('Bu kod eksik ya da farklı. Safari\'den yeniden kopyala.'));
  var u=coz64(m[2]);
  return (m[1]==='g'?akit(u,DecompressionStream):Promise.resolve(u)).then(function(v){
    var o=JSON.parse(new TextDecoder().decode(v)),r={};
    Object.keys(o).forEach(function(k){if(tasinir(k)&&typeof o[k]==='string')r[k]=o[k];});return r;
  });
}
function kiyas(L,o){var p={eksik:[],ayni:[],fark:[]};Object.keys(o).forEach(function(k){var v=L.getItem(k);p[v===null?'eksik':v===o[k]?'ayni':'fark'].push(k);});return p;}
/* hepsi ya da hiçbiri: yer yetmezse yazılanlar eski hâline döner */
function koy(L,o,ks){
  var es={};
  try{ks.forEach(function(k){es[k]=L.getItem(k);L.setItem(k,o[k]);});}
  catch(e){Object.keys(es).forEach(function(k){if(es[k]===null)L.removeItem(k);});Object.keys(es).forEach(function(k){if(es[k]!==null)try{L.setItem(k,es[k]);}catch(e2){}});throw new Error('Yer yetmedi, hiçbir şey değiştirilmedi.');}
  ks.forEach(function(k){if(L.getItem(k)!==o[k])throw new Error('Bir kayıt doğru yazılmadı: '+k);});
}
/* ekranda karşılaştırılacak sayılar */
function ozet(o){
  function j(k){try{return JSON.parse(o[k]);}catch(e){return null;}}
  var r=[],gar=j('bd_gar')||{},garp=j('bd_garp')||{},ad={},pl=j('bd_players');
  if(Array.isArray(pl))pl.forEach(function(p){if(p&&p.id)ad[p.id]=p.name||p.ad||p.id;});
  Object.keys(Object.assign({},gar,garp)).forEach(function(w){r.push([(ad[w]||w)+' garaj',(+gar[w]||0)+' anahtar, '+(+garp[w]||0)+' parça']);});
  [['tk_kayit','Tank Ustası'],['sy_kayit','Şehir Yarışı'],['dt3d_kayit','Canavar Kamyon 3B'],['bd_maden','Dedektif Madeni']].forEach(function(x){
    var v=j(x[0]);if(!v)return;
    r.push([x[1],typeof v.kz==='number'?Math.max(0,v.kz-(+v.hc||0)).toLocaleString('tr-TR')+' altın':'kayıt var']);
  });
  r.push(['Toplam',Object.keys(o).length+' kayıt']);
  return r;
}
root.TASI={topla:topla,kodla:kodla,coz:coz,kiyas:kiyas,koy:koy,ozet:ozet,tasinir:tasinir,sagla:sagla};
})(typeof window!=='undefined'?window:globalThis);
