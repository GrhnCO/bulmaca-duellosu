/* Kısa gösterim sayfasının örnek çizimleri (kendi çizimimiz, gerçek marka yok). CIZ.<ad>(renk) 400x220 SVG içeriği verir. */
(function(){
'use strict';
function ton(h, k){ return '#' + [1,3,5].map(function(i){ var v = parseInt(h.substr(i,2),16); v = Math.round(k < 0 ? v*(1+k) : v+(255-v)*k); return ('0'+v.toString(16)).slice(-2); }).join(''); }
var C = 'stroke="#2f3a44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', CAM = '#a9d3e4', KOYU = '#46525e';
function teker(x, y, r){ return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+KOYU+'" '+C+'/><circle cx="'+x+'" cy="'+y+'" r="'+r*.42+'" fill="#b9c1c8"/>'; }
function yol(d, f){ return '<path d="'+d+'" fill="'+f+'" '+C+'/>'; }
function kutu(x, y, w, h, r, f){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+C+'/>'; }
function cizgi(d, w, r){ return '<path d="'+d+'" fill="none" stroke="'+(r||'#2f3a44')+'" stroke-width="'+(w||4)+'" stroke-linecap="round" stroke-linejoin="round"/>'; }
window.CIZ = {
 ucak:function(r){ var k = ton(r,-.22), a = ton(r,.3); return yol('M286 88 L334 28 L362 28 L350 92 Z', k)
  + yol('M12 116 Q60 98 116 92 L300 84 L372 92 L378 118 L300 136 L110 136 Q50 134 12 116 Z', r)
  + yol('M92 96 Q120 62 164 66 Q190 70 206 90 Z', CAM) + cizgi('M140 67 L144 91', 4)
  + yol('M150 114 L276 108 L332 160 L296 166 Z', a) + yol('M300 112 L352 108 L390 138 L362 142 Z', a)
  + yol('M126 116 L170 116 L176 134 L130 136 Z', KOYU) + kutu(372,94,16,22,4,KOYU) + kutu(196,150,84,11,5.5,'#7d8893') + yol('M196 150 L178 155.5 L196 161 Z', '#c9a24a')
  + cizgi('M112 136 V168 M262 136 V170', 6) + teker(112,176,11) + teker(262,178,12); },
 top:function(r){ var k = ton(r,-.22), a = ton(r,.3); return cizgi('M196 150 L352 186 M196 158 L330 190', 9, KOYU) + kutu(328,178,44,14,5,k)
  + '<g transform="rotate(-24 176 118)">' + kutu(4,107,172,20,6,r) + kutu(-8,102,26,30,6,k) + kutu(96,92,92,14,7,a) + kutu(168,96,56,42,8,k) + '</g>'
  + yol('M132 74 L160 66 L172 160 L124 160 Z', a) + yol('M142 150 L232 150 L222 174 L150 174 Z', r) + teker(180,166,32) + '<circle cx="180" cy="166" r="5" fill="'+KOYU+'"/>'; },
 zirhli:function(r){ var k = ton(r,-.22), a = ton(r,.3); return kutu(156,46,76,34,9,k) + kutu(84,56,78,9,4,KOYU) + kutu(76,53,14,15,4,KOYU) + kutu(192,36,26,12,5,a)
  + yol('M20 122 L74 82 L352 78 L378 98 L374 150 L44 154 Z', r) + yol('M20 122 L74 82 L104 82 L64 124 Z', a) + yol('M84 92 L112 90 L112 106 L74 108 Z', CAM)
  + [140,176,212].map(function(x){ return kutu(x,94,22,14,4,CAM); }).join('') + kutu(262,90,58,52,6,a) + cizgi('M291 90 V142 M306 116 h6', 4) + cizgi('M32 136 H376', 4)
  + [78,150,246,322].map(function(x){ return teker(x,162,25); }).join(''); }
};
})();
