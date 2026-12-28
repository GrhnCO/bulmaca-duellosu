/* Sınıftaki tablet: üç kısa soru. Yanlışta ceza yok, o şık solar ve yeniden bakılır; "Geç" her an açık. */
'use strict';
var TABLET=(function(){
if(typeof document==='undefined')return null;
var kut=null,bitti=null,sira=0,sec=[],no=0,bekle=0,resim=false;
function el(ad,sinif,ic){var e=document.createElement(ad);e.className=sinif;if(ic)e.innerHTML=ic;return e;}
function kapat(){if(kut){kut.remove();kut=null;}if(bekle)bekle();bekle=null;}
function son(){var f=bitti;kapat();bitti=null;if(f)f();}
function ciz(){var q=sec[sira],g=kut.firstChild;g.textContent='';
 var us=el('div','tus');us.appendChild(el('b','','Soru '+(sira+1)+' / '+sec.length));var ge=el('button','gec','Geç');ge.onclick=son;us.appendChild(ge);g.appendChild(us);
 g.appendChild(el('h2','',q.b));if(q.s)g.appendChild(el('div','kok',q.s));var l=el('div','sik'),d=el('p','dyn','&nbsp;');
 q.o.forEach(function(o,i){var b=el('button','',o);b.setAttribute('aria-label',(i+1)+'. şık');b.onclick=function(){if(kut.tamam)return;if(i===q.a){kut.tamam=1;if(window.OKU&&!(window.OYUNCU&&OYUNCU.simdi==='baba'))OKU.bitti();b.className='dogru';d.textContent='Doğru, buldun!';ORTAK.ses('gec');if(bekle)bekle();bekle=OKU.bekle('Doğru, buldun!',1100,function(){bekle=null;sira++;if(sira<sec.length){kut.tamam=0;ciz();}else son();});}else{b.className='solan';b.disabled=true;d.textContent='Bu değil. Bir daha bak.';}};l.appendChild(b);});
 g.appendChild(l);g.appendChild(d);if(window.OKU)OKU.bas(q.b);}
return{
 ac:function(f){kapat();if(!resim){resim=true;var s=el('div','');s.style.cssText='position:absolute;width:0;height:0;overflow:hidden';s.innerHTML='<svg width="0" height="0">'+SORU_RESIM+'</svg>';document.body.appendChild(s);}
  bitti=f;sira=0;sec=SORULAR.map(function(g){return g[(no*2+(Math.random()*2|0))%g.length];});no++;kut=el('div','tablet');kut.appendChild(el('div','ekr'));document.body.appendChild(kut);ciz();},
 kapat:function(){bitti=null;kapat();},acik:function(){return !!kut;},gec:son};
})();
