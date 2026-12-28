/* Ana ekranda telsiz: gorev/ sayfasındaki kâğıt işine ikinci giriş yolu (birincisi ortak/vakit.js, süre bitince).
   Tofita-san seçiliyken bir kez kendiliğinden çalar; "Sonra" derse #tlyer'de küçük düğme kalır, bir daha kendiliğinden çıkmaz.
   İş bitince (bdc_gorev.n) ikisi de görünmez; aynı iş süre bitince de yeniden açılmaz. Baba seçiliyken #tlyer yoktur, hiçbiri çıkmaz.
   Başka sahne (giriş, babadan kutu, kar küresi, günün sahnesi) açıkken ya da ekrana dokunulurken bekler.
   Kayıt: bdc_telsiz = 1 (kendiliğinden bir kez çaldı). Yeni iş eklenince IS_SAYISI'nı burada da artır. */
(function(){
'use strict';
if(typeof document==='undefined')return;
var IS_SAYISI=1,SAKIN=4000,ANAH='bdc_telsiz',KOK=(function(){try{return document.currentScript.src.replace(/[^\/]*$/,'');}catch(e){return 'gorev/';}})();
function biten(){try{return (JSON.parse(localStorage.getItem('bdc_gorev')||'null')||{}).n||0;}catch(e){return 0;}}
function caldi(){try{return localStorage.getItem(ANAH)!==null;}catch(e){return true;}}
var RADYO='<svg viewBox="0 0 200 330" aria-hidden="true"><path d="M52 96V14" stroke="#11161d" stroke-width="14" stroke-linecap="round"/><rect x="30" y="86" width="140" height="236" rx="22" fill="#4d5b3c" stroke="#1a2016" stroke-width="7"/><rect x="118" y="66" width="34" height="26" rx="6" fill="#222a1c"/><rect x="50" y="110" width="100" height="50" rx="8" fill="#c7d3a2" stroke="#1a2016" stroke-width="5"/><text x="100" y="146" text-anchor="middle" font-size="24" font-weight="800" fill="#26301a" font-family="system-ui,sans-serif">GARAJ</text><g stroke="#1a2016" stroke-width="8" stroke-linecap="round"><path d="M58 190h84M58 212h84M58 234h84"/></g><circle cx="72" cy="284" r="17" fill="#d8602a" stroke="#1a2016" stroke-width="5"/><circle cx="128" cy="284" r="17" fill="#8a9474" stroke="#1a2016" stroke-width="5"/></svg>';
var YAZI='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
var CSS='.tldug{display:flex;align-items:center;gap:14px;width:100%;margin-top:12px;border:0;border-radius:20px;background:#e3e8d6;color:#26301a;padding:8px 18px;min-height:66px;font:800 19px/1.25 '+YAZI+';text-align:left;cursor:pointer;touch-action:manipulation}.tldug svg{width:32px;height:52px;flex:none}.tldug small{display:block;font-size:15px;font-weight:700}'+
'#telP{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9000;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(18,24,36,.9);color:#fff;font:800 24px/1.25 '+YAZI+';-webkit-user-select:none;user-select:none;touch-action:manipulation;animation:telAc .8s ease-out}@keyframes telAc{from{opacity:0}}'+
'#telP svg{height:min(42vh,80vw);width:auto;overflow:visible;transform-origin:50% 90%;animation:telZil 1.5s ease-in-out infinite}@keyframes telZil{0%,46%,100%{transform:none}8%,24%,40%{transform:rotate(-5deg)}16%,32%{transform:rotate(5deg)}}'+
'#telP b{margin:3vh 0;padding:0 4vw;text-align:center;font-size:clamp(34px,6vw,60px)}#telP button{border:0;font:inherit;cursor:pointer;touch-action:manipulation}#telP .ac{background:#e0660f;color:#fff;border-radius:22px;padding:14px 64px;font-size:clamp(28px,4.4vw,42px);box-shadow:0 6px 0 #a8480a}#telP .so{margin-top:22px;min-height:52px;padding:8px 34px;border-radius:18px;background:rgba(255,255,255,.16);color:#fff}'+
'#telP button:focus-visible,.tldug:focus-visible{outline:4px solid #f0b23c;outline-offset:3px}@media(prefers-reduced-motion:reduce){#telP,#telP svg{animation:none}}';
function bicim(){if(document.getElementById('telC'))return;var s=document.createElement('style');s.id='telC';s.textContent=CSS;document.head.appendChild(s);}
function git(){location.href=KOK+'?ana=1';}
/* ana ekran görünüyor ve üstünde başka sahne yok */
function bos(){var h=document.getElementById('homescr'),o;if(!document.getElementById('tlyer')||!h||document.hidden||document.getElementById('telP')||window.HABER&&HABER.acik())return false;
 o=document.elementFromPoint(innerWidth/2,innerHeight/2);return !!o&&(o===document.body||o===document.documentElement||h.contains(o)||o.contains(h));}
function cal(){var d=document.createElement('div'),t=Date.now();try{localStorage.setItem(ANAH,'1');}catch(e){}
 d.id='telP';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Garajdan arıyorlar!');
 d.innerHTML=RADYO+'<b>Garajdan arıyorlar!</b><button class="ac" type="button">Aç</button><button class="so" type="button">Sonra</button>';
 d.querySelector('.ac').onclick=function(){if(Date.now()-t>500)git();};d.querySelector('.so').onclick=function(){if(Date.now()-t>500)d.remove();};document.body.appendChild(d);}
var sayac=null,sakin=0;
function bekle(){if(sayac)return;sakin=Date.now();sayac=setInterval(function(){
  if(!document.getElementById('tlyer')||caldi()){clearInterval(sayac);sayac=null;return;}
  if(!bos()){sakin=Date.now();return;}
  if(Date.now()-sakin>=SAKIN){clearInterval(sayac);sayac=null;cal();}},500);}
['pointerdown','touchstart','keydown'].forEach(function(e){addEventListener(e,function(){sakin=Date.now();},{capture:true,passive:true});});
function ana(){var y=document.getElementById('tlyer');if(!y||biten()>=IS_SAYISI)return;bicim();
 y.innerHTML='<button class="tldug" type="button">'+RADYO+'<span>Telsiz<small>Garajdan arıyorlar!</small></span></button>';y.firstChild.onclick=git;if(!caldi())bekle();}
window.TELSIZ={ana:ana};
})();
