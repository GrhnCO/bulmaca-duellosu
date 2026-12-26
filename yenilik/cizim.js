/* Kısa gösterim sayfasının örnek çizimleri (kendi çizimimiz, gerçek marka yok). CIZ.<ad>(renk) 400x220 SVG içeriği verir. */
(function(){
'use strict';
function ton(h, k){ return '#' + [1,3,5].map(function(i){ var v = parseInt(h.substr(i,2),16); v = Math.round(k < 0 ? v*(1+k) : v+(255-v)*k); return ('0'+v.toString(16)).slice(-2); }).join(''); }
var C = 'stroke="#2f3a44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', CAM = '#a9d3e4', KOYU = '#46525e';
function teker(x, y, r){ return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+KOYU+'" '+C+'/><circle cx="'+x+'" cy="'+y+'" r="'+r*.42+'" fill="#b9c1c8"/>'; }
function yol(d, f){ return '<path d="'+d+'" fill="'+f+'" '+C+'/>'; }
function kutu(x, y, w, h, r, f){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+C+'/>'; }
function cizgi(d, w, r){ return '<path d="'+d+'" fill="none" stroke="'+(r||'#2f3a44')+'" stroke-width="'+(w||4)+'" stroke-linecap="round" stroke-linejoin="round"/>'; }
function pervane(x, y, g){ return kutu(x-5, y, 10, 20, 3, KOYU) + kutu(x-g, y-6, g*2, 7, 3.5, '#6b7783') + kutu(x-13, y-9, 26, 12, 5, KOYU); }
function kuyrukPer(x, y){ return '<circle cx="'+x+'" cy="'+y+'" r="21" fill="#dfe5ea" fill-opacity=".7" '+C+'/>'+cizgi('M'+(x-15)+' '+(y-15)+'L'+(x+15)+' '+(y+15)+'M'+(x+15)+' '+(y-15)+'L'+(x-15)+' '+(y+15), 5, '#6b7783')+'<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+KOYU+'"/>'; }
window.CIZ = {
 saldiri:function(r){ var k = ton(r,-.22), a = ton(r,.3); return pervane(176,38,150)
  + yol('M205 84 L352 92 L372 52 L388 52 L380 112 L352 116 L215 134 Z', r) + kuyrukPer(376,66)
  + yol('M34 122 Q40 104 76 96 L128 66 Q176 52 218 68 L236 92 L230 134 Q170 152 84 146 Q42 142 34 122 Z', r)
  + yol('M66 101 L98 82 L116 100 L104 114 L60 114 Z', CAM) + yol('M106 78 L130 66 L152 68 L152 106 L122 106 L120 98 Z', CAM)
  + yol('M150 66 Q188 44 226 70 L222 84 L156 84 Z', k) + yol('M146 116 L216 116 L222 128 L142 128 Z', a)
  + kutu(130,132,70,16,8,KOYU) + kutu(140,150,62,14,7,'#7d8893') + cizgi('M150 128 V134 M192 128 V134', 5)
  + kutu(62,146,16,12,4,KOYU) + cizgi('M62 154 L30 160', 6) + cizgi('M104 146 L98 172 M224 132 L236 172', 6) + teker(98,178,13) + teker(236,178,13); },
 nakliye:function(r){ var k = ton(r,-.22), a = ton(r,.3); return pervane(88,46,80) + pervane(310,30,80)
  + yol('M284 50 L338 48 L356 96 L276 96 Z', k) + yol('M58 66 L112 64 L122 92 L48 92 Z', k)
  + yol('M24 128 Q28 94 62 84 L344 84 Q366 86 362 118 L346 158 Q340 166 326 166 L54 166 Q22 160 24 128 Z', r)
  + yol('M32 116 Q38 98 62 92 L82 92 L82 120 L32 120 Z', CAM) + kutu(94,98,34,60,5,a) + kutu(101,104,20,18,4,CAM)
  + [150,186,222,258,294].map(function(x){ return '<circle cx="'+x+'" cy="112" r="11" fill="'+CAM+'" '+C+'/>'; }).join('')
  + yol('M140 146 L330 146 L322 166 L146 166 Z', k) + teker(78,176,14) + teker(110,176,14) + teker(300,176,14); },
 kesif:function(r){ var k = ton(r,-.22); return pervane(160,44,128) + '<circle cx="160" cy="26" r="11" fill="'+k+'" '+C+'/>'
  + yol('M206 98 L346 88 L352 50 L370 50 L372 106 L350 110 L210 126 Z', r) + kuyrukPer(362,72)
  + yol('M66 124 Q66 66 150 62 Q214 62 222 104 Q222 148 150 152 Q74 152 66 124 Z', r)
  + yol('M72 118 Q78 76 134 70 L134 124 L76 128 Z', CAM) + yol('M146 70 Q184 70 194 94 L194 120 L146 122 Z', CAM)
  + cizgi('M112 150 L104 176 M188 150 L198 176', 6) + cizgi('M66 168 Q70 178 84 178 L236 178', 7, KOYU) + kutu(80,144,24,14,6,KOYU); },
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
  + [78,150,246,322].map(function(x){ return teker(x,162,25); }).join(''); },
 /* asker: boyu tekerleklerle kıyaslanmaz, kendi kutusunda durur. silah: 0 tüfek, 1 makineli, 2 tabanca */
 asker:function(r, s){ var k = ton(r,-.22), a = ton(r,.3), t = '#e9b98f';
  return kutu(170,140,24,52,8,k) + kutu(204,140,24,52,8,k) + kutu(162,186,34,16,6,KOYU) + kutu(202,186,34,16,6,KOYU)
  + kutu(160,82,78,66,14,r) + kutu(172,96,20,18,4,a) + kutu(206,96,20,18,4,a) + kutu(160,130,78,12,4,KOYU)
  + '<circle cx="199" cy="58" r="27" fill="'+t+'" '+C+'/><circle cx="191" cy="60" r="3.4" fill="#2f3a44"/><circle cx="209" cy="60" r="3.4" fill="#2f3a44"/>' + cizgi('M190 71 Q200 79 210 71', 3)
  + yol('M166 52 Q168 20 199 20 Q232 20 234 52 Z', k)
  + (s === 2 ? kutu(98,96,52,17,5,'#dd8a3c') + yol('M132 113 L150 113 L154 136 L138 136 Z', '#8a6248')
   : s === 1 ? kutu(62,98,118,20,6,'#4a8fd1') + kutu(34,103,34,10,4,KOYU) + kutu(100,116,36,28,6,'#c9a24a') + cizgi('M66 116 L54 142 M72 116 L82 142', 5) + yol('M178 100 L206 96 L206 122 L178 118 Z', '#3f5c8f')
   : kutu(40,102,140,13,5,'#6aa84f') + kutu(96,86,40,12,5,KOYU) + kutu(112,114,16,24,4,KOYU) + yol('M178 100 L210 98 L210 124 L178 116 Z', '#8a6248'))
  + yol('M162 92 Q138 96 136 112 L150 122 Q160 112 172 112 Z', r) + '<circle cx="'+(s===2?146:144)+'" cy="118" r="10" fill="'+t+'" '+C+'/>'
  + (s === 2 ? kutu(228,90,20,50,9,r) + '<circle cx="238" cy="144" r="10" fill="'+t+'" '+C+'/>' : yol('M236 90 Q250 122 214 124 L196 122 L196 110 L216 106 Z', r) + '<circle cx="192" cy="117" r="10" fill="'+t+'" '+C+'/>'); }
};
})();
